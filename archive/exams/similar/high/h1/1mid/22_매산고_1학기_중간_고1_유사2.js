window.examTitle = "22_매산고_1학기_중간_고1_유사2";
window.examDisplayTitle = "22_매산고_1학기_중간_고1_유사2";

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
    "content": "두 다항식 $A=2x^3-3x^2+3x+2$, $B=2x^3+4x^2-6x+4$에 대하여 $2A-3X=B-X$를 만족시키는 다항식 $X$의 $x^2$의 계수와 $x$의 계수의 합은? [3.6점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "①",
    "solution": "$2A-3X=B-X$를 정리하면 $2X=2A-B$이다.\n$2A-B=(4x^3-6x^2+6x+4)-(2x^3+4x^2-6x+4)=2x^3-10x^2+12x$이므로\n$X=x^3-5x^2+6x$이다.\n따라서 $x^2$의 계수는 $-5$, $x$의 계수는 $6$이므로 두 계수의 합은 $-5+6=1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식의 덧셈과 뺄셈 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "동류항 정리만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다항식의 일차방정식을 정리해 $X$를 구한 뒤 두 항의 계수의 합을 계산하는 문항이다.",
    "level": "하",
    "primaryMethod": "$2A-3X=B-X$를 $2X=2A-B$로 정리해 $X$를 구하고 $x^2$과 $x$의 계수를 더한다.",
    "decisiveStep": "$X=x^3-5x^2+6x$에서 계수 $-5$와 $6$의 합 $1$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 덧셈과 뺄셈",
      "l4": "다항식의 덧셈·뺄셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
      "templateKey": "TPL_H1_POLY_OPERATION_DIRECT",
      "why": "$2A-3X=B-X$를 $2X=2A-B$로 정리해 $X$를 구하고 $x^2$과 $x$의 계수를 더한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산고_1학기_중간_고1_유사2_Q01",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "두 다항식 $A=2x^3-3x^2+3x+2$,"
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
            "term": "계수",
            "src": "stem",
            "quote": "$x^2$의 계수와",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $X$의"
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
    "rpmPrimaryRecordId": "H1-RPM-002",
    "subUnit": "다항식의 기본 연산",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "다항식의 연산",
    "standardUnitOrder": 1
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
    "content": "다항식 $f(x)=x^3+ax^2-3x+4$를 $x-1$로 나누었을 때의 나머지가 $6$일 때, $f(x)$를 $x+2$로 나누었을 때의 나머지는? (단, $a$는 상수이다.) [3.8점]",
    "choices": [
      "$18$",
      "$16$",
      "$14$",
      "$12$",
      "$10$"
    ],
    "answer": "①",
    "solution": "나머지정리에 의해 $f(1)=1+a-3+4=a+2=6$이므로 $a=4$이다.\n따라서 $f(x)=x^3+4x^2-3x+4$이고, $x+2$로 나누었을 때의 나머지는\n$f(-2)=(-2)^3+4(-2)^2-3(-2)+4=-8+16+6+4=18$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "나머지정리를 적용하는 순수 계산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수치 대입만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "나머지정리를 연속 적용해 미정계수를 구하고 다른 일차식으로 나눈 나머지를 구하는 문항이다.",
    "level": "하",
    "primaryMethod": "$f(1)=6$으로 상수 $a$를 결정한 뒤 $f(-2)$를 계산한다.",
    "decisiveStep": "$a=4$를 구해 $f(-2)=-8+16+6+4=18$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "고차식 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "$f(1)=6$으로 상수 $a$를 결정한 뒤 $f(-2)$를 계산한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_매산고_1학기_중간_고1_유사2_Q02",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $f(x)=x^3+ax^2-3x+4$를"
          }
        ],
        "goal": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "$x+2$로 나누었을 때의 나머지는?"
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
    "hold": "",
    "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
    "templateKey": "TPL_H1_REMAINDER_DIRECT_SUBSTITUTION",
    "rpmPrimaryRecordId": "H1-RPM-009",
    "subUnit": "나머지정리와 인수정리",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "항등식과 나머지정리",
    "standardUnitOrder": 2
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3.9,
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
    "content": "복소수 $z=3-4i$에 대하여 $z\\overline{z}-(z+\\overline{z})$의 값은? (단, $\\overline{z}$는 $z$의 켤레복소수이고, $i=\\sqrt{-1}$이다.) [3.9점]",
    "choices": [
      "$13$",
      "$16$",
      "$19$",
      "$22$",
      "$25$"
    ],
    "answer": "③",
    "solution": "$z=3-4i$의 켤레복소수는 $\\overline{z}=3+4i$이다.\n$z\\overline{z}=(3-4i)(3+4i)=9+16=25$, $z+\\overline{z}=(3-4i)+(3+4i)=6$이다.\n따라서 $z\\overline{z}-(z+\\overline{z})=25-6=19$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "켤레복소수의 사칙연산 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "켤레복소수 대입과 계산만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복소수와 켤레복소수의 곱과 합을 계산해 차를 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$\\overline{z}=3+4i$를 구하고 $z\\overline{z}$와 $z+\\overline{z}$를 각각 계산한다.",
    "decisiveStep": "$25-6=19$를 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 연산",
      "l4": "켤레복소수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_CONJUGATE_NORM",
      "why": "$\\overline{z}=3+4i$를 구하고 $z\\overline{z}$와 $z+\\overline{z}$를 각각 계산한다."
    },
    "crossConceptKeys": [
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_매산고_1학기_중간_고1_유사2_Q03",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "복소수 $z=3-4i$에 대하여"
          }
        ],
        "goal": [
          {
            "term": "차",
            "src": "stem",
            "quote": "$z\\overline{z}-(z+\\overline{z})$의 값은?"
          }
        ],
        "method": [
          {
            "term": "켤레복소수",
            "src": "stem",
            "quote": "의 켤레복소수이고,",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "허수단위",
            "src": "stem",
            "quote": "$i=\\sqrt{-1}$이다.)"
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
    "rpmPrimaryRecordId": "H1-RPM-024",
    "subUnit": "복소수의 계산",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "복소수",
    "standardUnitOrder": 4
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
    "content": "다항식 $4x^2-4xy+y^2-8x+4y+3$이 $(ax+by+c)(ax+by+d)$로 인수분해될 때, 두 상수 $c$, $d$에 대하여 $c^2+d^2$의 값은? (단, $a$, $b$는 상수이고 $a>0$이다.) [4.2점]",
    "choices": [
      "$2$",
      "$4$",
      "$6$",
      "$8$",
      "$10$"
    ],
    "answer": "⑤",
    "solution": "$4x^2-4xy+y^2-8x+4y+3=(2x-y)^2-4(2x-y)+3$이다.\n$t=2x-y$라 하면 $t^2-4t+3=(t-1)(t-3)=(2x-y-1)(2x-y-3)$이다.\n따라서 $c, d$는 $-1, -3$이므로 $c^2+d^2=(-1)^2+(-3)^2=1+9=10$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다변수 이차식의 치환 인수분해 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "완전제곱식 묶기와 인수분해만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공통부분이 있는 이차식을 치환해 인수분해한 뒤 두 상수항의 제곱합을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$4x^2-4xy+y^2=(2x-y)^2$으로 묶어 치환한 뒤 인수분해한다.",
    "decisiveStep": "$(2x-y-1)(2x-y-3)$에서 $c^2+d^2=(-1)^2+(-3)^2=10$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "이차식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
      "why": "$4x^2-4xy+y^2=(2x-y)^2$으로 묶어 치환한 뒤 인수분해한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산고_1학기_중간_고1_유사2_Q04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $4x^2-4xy+y^2-8x+4y+3$이"
          }
        ],
        "goal": [
          {
            "term": "제곱합",
            "src": "stem",
            "quote": "$c^2+d^2$의 값은?"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "stem",
            "quote": "로 인수분해될 때,",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "두 상수 $c$, $d$에 대하여"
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
    "rpmPrimaryRecordId": "H1-RPM-017",
    "subUnit": "인수분해",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "인수분해",
    "standardUnitOrder": 3
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-01",
    "subUnitKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H15-SA-03-FACTORIZATION",
    "category": "인수분해 > 인수분해의 활용",
    "tags": [
      "인수분해",
      "인수분해의 활용",
      "식의 값"
    ],
    "content": "세 양수 $a$, $b$, $c$가 $a^2+b^2+c^2=ab+bc+ca$를 만족시킬 때, $\\dfrac{a+2b}{c}+\\dfrac{b+2c}{a}+\\dfrac{c+2a}{b}$의 값은? [4.2점]",
    "choices": [
      "$9$",
      "$12$",
      "$15$",
      "$18$",
      "$21$"
    ],
    "answer": "①",
    "solution": "$a^2+b^2+c^2-ab-bc-ca=\\dfrac{1}{2}\\{(a-b)^2+(b-c)^2+(c-a)^2\\}=0$이다.\n$a, b, c$가 실수이므로 $a-b=0$, $b-c=0$, $c-a=0$, 즉 $a=b=c$이다.\n따라서 $\\dfrac{a+2b}{c}+\\dfrac{b+2c}{a}+\\dfrac{c+2a}{b}=\\dfrac{3a}{a}+\\dfrac{3b}{b}+\\dfrac{3c}{c}=3+3+3=9$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈공식의 변형을 이용한 식의 값 계산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "완전제곱식 합 변형만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a^2+b^2+c^2-ab-bc-ca=0$의 변형 공식을 이용해 $a=b=c$를 이끌어내는 문항이다.",
    "level": "중",
    "primaryMethod": "$(a-b)^2+(b-c)^2+(c-a)^2=0$으로부터 $a=b=c$임을 얻어 대입한다.",
    "decisiveStep": "$a=b=c$를 대입해 $3+3+3=9$를 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해의 활용",
      "l4": "식의 값"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_APPLICATION",
      "why": "$(a-b)^2+(b-c)^2+(c-a)^2=0$으로부터 $a=b=c$임을 얻어 대입한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산고_1학기_중간_고1_유사2_Q05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "등식",
            "src": "stem",
            "quote": "$a^2+b^2+c^2=ab+bc+ca$를 만족시킬 때,"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$\\dfrac{a+2b}{c}+\\dfrac{b+2c}{a}+\\dfrac{c+2a}{b}$의 값은?"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "=\\dfrac{1}{2}\\{(a-b)^2+(b-c)^2+(c-a)^2\\}=0$이다.",
            "evidenceType": "IMPLIED",
            "justification": "제곱의 합이 0이면 각 항이 0임을 이용함"
          }
        ],
        "condition": [
          {
            "term": "양수",
            "src": "stem",
            "quote": "세 양수 $a$, $b$, $c$가"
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
    "rpmPrimaryRecordId": "H1-RPM-003",
    "subUnit": "다항식의 기본 연산",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "다항식의 연산",
    "standardUnitOrder": 1
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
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
    "content": "$x$에 대한 이차방정식 $(k-3)x^2-2(k-3)x+k-1=0$이 실근을 갖도록 하는 자연수 $k$의 개수는? [4.3점]",
    "choices": [
      "$6$",
      "$5$",
      "$4$",
      "$3$",
      "$2$"
    ],
    "answer": "⑤",
    "solution": "이차방정식이므로 최고차항의 계수 $k-3\\neq 0$, 즉 $k\\neq 3$이다.\n실근을 가지므로 판별식 $\\dfrac{D}{4}=(k-3)^2-(k-3)(k-1)=(k-3)\\{(k-3)-(k-1)\\}=-2(k-3)\\ge 0$에서 $k\\le 3$이다.\n$k\\neq 3$과 합하면 $k<3$이므로 자연수 $k$는 $1, 2$로 $2$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식의 판별식과 최고차항 계수 조건 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "부등식 풀이와 자연수 계수 확인만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차항의 계수가 문자인 이차방정식에서 $k\\neq 3$ 조건과 판별식 $D\\ge 0$을 함께 챙겨야 하는 문항이다.",
    "level": "중",
    "primaryMethod": "이차방정식 조건 $k-3\\neq 0$과 실근 조건 $\\frac{D}{4}\\ge 0$을 연립한다.",
    "decisiveStep": "$k<3$을 얻어 자연수 $k$가 $1, 2$로 $2$개임을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 근",
      "l4": "판별식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
      "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE",
      "why": "이차방정식 조건 $k-3\\neq 0$과 실근 조건 $\\frac{D}{4}\\ge 0$을 연립한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산고_1학기_중간_고1_유사2_Q06",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "$x$에 대한 이차방정식 $(k-3)x^2-2(k-3)x+k-1=0$이"
          }
        ],
        "goal": [
          {
            "term": "개수",
            "src": "stem",
            "quote": "자연수 $k$의 개수는?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $\\dfrac{D}{4}=(k-3)^2-(k-3)(k-1)",
            "evidenceType": "NAMED"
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
    "hold": "",
    "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
    "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE",
    "rpmPrimaryRecordId": "H1-RPM-028",
    "subUnit": "판별식과 근의 조건",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "이차방정식",
    "standardUnitOrder": 5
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
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "이차방정식과 이차함수 > 직선과 포물선",
    "tags": [
      "이차방정식과 이차함수",
      "직선과 포물선",
      "교점 개수"
    ],
    "content": "이차함수 $y=x^2-3x+5$의 그래프와 직선 $y=x+m$이 서로 다른 두 점에서 만나도록 하는 정수 $m$의 최솟값은? [4.5점]",
    "choices": [
      "$-2$",
      "$-1$",
      "$0$",
      "$1$",
      "$2$"
    ],
    "answer": "⑤",
    "solution": "두 그래프의 교점의 $x$좌표는 방정식 $x^2-3x+5=x+m$, 즉 $x^2-4x+5-m=0$의 실근이다.\n서로 다른 두 점에서 만나므로 판별식 $\\dfrac{D}{4}=(-2)^2-(5-m)=m-1>0$에서 $m>1$이다.\n따라서 정수 $m$의 최솟값은 $2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "포물선과 직선의 교점 조건을 판별식으로 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "연립방정식과 판별식 부등식만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수와 직선이 서로 다른 두 점에서 만나는 조건을 판별식으로 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "두 식을 연립한 이차방정식의 판별식 $D/4>0$을 풀어 정수 최솟값을 구한다.",
    "decisiveStep": "$m-1>0$에서 $m>1$이므로 정수 최솟값 $2$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "교점 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "두 식을 연립한 이차방정식의 판별식 $D/4>0$을 풀어 정수 최솟값을 구한다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "22_매산고_1학기_중간_고1_유사2_Q07",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2-3x+5$의 그래프와"
          }
        ],
        "goal": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "정수 $m$의 최솟값은?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $\\dfrac{D}{4}=(-2)^2-(5-m)=m-1>0$에서",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "교점",
            "src": "solution",
            "quote": "두 그래프의 교점의 $x$좌표는",
            "evidenceType": "IMPLIED",
            "justification": "서로 다른 두 교점 조건을 이차방정식의 판별식으로 해석함"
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
    "rpmPrimaryRecordId": "H1-RPM-035",
    "subUnit": "이차방정식과 이차함수의 관계",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "이차방정식",
    "standardUnitOrder": 5
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "CONFIRMATION",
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
      "이차식이 포함된 연립방정식"
    ],
    "content": "연립방정식 $\\begin{cases} x^2-4y^2=0 \\\\ x^2+2xy+4y^2=48 \\end{cases}$의 해를 $x=\\alpha$, $y=\\beta$라 할 때, $\\alpha+\\beta$의 최댓값은? [4.4점]",
    "choices": [
      "$2\\sqrt{3}$",
      "$4$",
      "$5$",
      "$6$",
      "$8$"
    ],
    "answer": "④",
    "solution": "첫째 식은 $(x-2y)(x+2y)=0$이므로 $x=2y$ 또는 $x=-2y$이다.\n(i) $x=2y$일 때, $4y^2+4y^2+4y^2=12y^2=48 \\implies y=\\pm 2$이므로 해는 $(4, 2)$, $(-4, -2)$이다. 이때 $\\alpha+\\beta$는 $6$ 또는 $-6$이다.\n(ii) $x=-2y$일 때, $4y^2-4y^2+4y^2=4y^2=48 \\implies y=\\pm 2\\sqrt{3}$이므로 $\\alpha+\\beta=-y=\\mp 2\\sqrt{3}$이다.\n$2\\sqrt{3}<4<6$이므로 $\\alpha+\\beta$의 최댓값은 $6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차 연립방정식의 풀이와 해 비교 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해 후 경우분류만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인수분해되는 이차 연립방정식에서 두 경우를 모두 풀어 $\\alpha+\\beta$의 최댓값을 비교하는 문항이다.",
    "level": "중",
    "primaryMethod": "$x^2-4y^2=0$에서 $x=2y$ 또는 $x=-2y$로 나누어 둘째 식에 대입한다.",
    "decisiveStep": "$x=2y$에서 $(4,2)$일 때 $\\alpha+\\beta=6$이 최댓값임을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "연립방정식",
      "l4": "이차식이 포함된 연립방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_SYSTEM_EQUATION",
      "templateKey": "TPL_H1_SYSTEM_DIRECT",
      "why": "$x^2-4y^2=0$에서 $x=2y$ 또는 $x=-2y$로 나누어 둘째 식에 대입한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "22_매산고_1학기_중간_고1_유사2_Q08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "연립방정식",
            "src": "stem",
            "quote": "연립방정식 $\\begin{cases} x^2-4y^2=0 \\\\ x^2+2xy+4y^2=48 \\end{cases}$의"
          }
        ],
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "$\\alpha+\\beta$의 최댓값은?"
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "이므로 $x=2y$ 또는 $x=-2y$이다.",
            "evidenceType": "IMPLIED",
            "justification": "인수분해된 두 일차식 경우로 나누어 대입함"
          }
        ],
        "condition": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$\\alpha+\\beta$의 최댓값은?"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_SYSTEM_EQUATION",
    "templateKey": "TPL_H1_SYSTEM_DIRECT",
    "rpmPrimaryRecordId": "H1-RPM-041",
    "subUnit": "치환과 연립방정식",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "여러 가지 방정식",
    "standardUnitOrder": 7
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.4,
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
    "content": "복소수 $z=(1+i)x^2-(3+4i)x+2+3i$에 대하여 $z^2$이 음의 실수일 때, 실수 $x$의 값은? (단, $i=\\sqrt{-1}$) [4.4점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "②",
    "solution": "$z=(x^2-3x+2)+(x^2-4x+3)i$이다.\n$z^2$이 음의 실수가 되려면 $z$가 순허수이어야 하므로 실수부분은 $0$이고 허수부분은 $0$이 아니어야 한다.\n$x^2-3x+2=(x-1)(x-2)=0$에서 $x=1$ 또는 $x=2$이고,\n$x^2-4x+3=(x-1)(x-3)\\neq 0$에서 $x\\neq 1$, $x\\neq 3$이다.\n따라서 $x=2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수의 순허수 조건을 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "실수부분과 허수부분 분리만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$z^2$이 음의 실수가 될 조건을 순허수 조건(실수부분 $=0$, 허수부분 $\\neq 0$)으로 해석하는 문항이다.",
    "level": "중",
    "primaryMethod": "$z$를 실수부분과 허수부분으로 정리해 실수부분 $=0$, 허수부분 $\\neq 0$인 $x$를 찾는다.",
    "decisiveStep": "$(x-1)(x-2)=0$ 중 허수부분 $(x-1)(x-3)\\neq 0$을 만족시키는 $x=2$를 선택한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 뜻",
      "l4": "서로 같은 복소수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION",
      "why": "$z$를 실수부분과 허수부분으로 정리해 실수부분 $=0$, 허수부분 $\\neq 0$인 $x$를 찾는다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산고_1학기_중간_고1_유사2_Q09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "복소수 $z=(1+i)x^2-(3+4i)x+2+3i$에 대하여"
          }
        ],
        "goal": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 $x$의 값은?"
          }
        ],
        "method": [
          {
            "term": "순허수",
            "src": "solution",
            "quote": "$z$가 순허수이어야 하므로",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "허수부분",
            "src": "solution",
            "quote": "허수부분은 $0$이 아니어야 한다.",
            "evidenceType": "NAMED"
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
    "rpmPrimaryRecordId": "H1-RPM-026",
    "subUnit": "복소수의 뜻과 표현",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "복소수",
    "standardUnitOrder": 4
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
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
    "conceptClusterKey": "H15-SA-04-COMPLEX_ROOT",
    "category": "이차방정식 > 복소수 근",
    "tags": [
      "이차방정식",
      "복소수 근",
      "허근"
    ],
    "content": "삼차방정식 $x^3=1$의 한 허근을 $\\omega$라 할 때, <보기>에서 옳은 것만을 있는 대로 고른 것은? (단, $\\overline{\\omega}$는 $\\omega$의 켤레복소수이다.)\n<보기>\nㄱ. $\\omega+\\overline{\\omega}=1$\nㄴ. $\\omega^2=\\overline{\\omega}$\nㄷ. $\\omega^{10}+\\dfrac{1}{\\omega^{10}}=-1$ [4.4점]",
    "choices": [
      "ㄱ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "④",
    "solution": "$x^3-1=(x-1)(x^2+x+1)=0$이므로 $\\omega, \\overline{\\omega}$는 $x^2+x+1=0$의 두 허근이다.\n따라서 $\\omega^2+\\omega+1=0$, $\\omega^3=1$, $\\omega+\\overline{\\omega}=-1$, $\\omega\\overline{\\omega}=1$이다.\nㄱ. $\\omega+\\overline{\\omega}=-1\\neq 1$이므로 거짓이다.\nㄴ. $\\omega\\overline{\\omega}=1$이고 $\\omega^3=1$이므로 $\\overline{\\omega}=\\dfrac{1}{\\omega}=\\omega^2$이다. (참)\nㄷ. $\\omega^{10}=(\\omega^3)^3\\omega=\\omega$이므로 $\\omega^{10}+\\dfrac{1}{\\omega^{10}}=\\omega+\\dfrac{1}{\\omega}=\\omega+\\omega^2=-1$이다. (참)\n따라서 옳은 것은 ㄴ, ㄷ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차방정식 허근 $\\omega$의 성질을 판별하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계 및 주기 대입만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x^3=1$의 허근 $\\omega$의 성질과 켤레근, 고차 거듭제곱을 종합 판별하는 <보기> 문항이다.",
    "level": "중",
    "primaryMethod": "$\\omega^2+\\omega+1=0$, $\\omega^3=1$, $\\omega+\\overline{\\omega}=-1$, $\\omega\\overline{\\omega}=1$로 ㄱ, ㄴ, ㄷ을 판정한다.",
    "decisiveStep": "ㄱ은 거짓이고 ㄴ, ㄷ만 참임을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "복소수 근",
      "l4": "허근"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
      "templateKey": "TPL_H1_COMPLEX_CONJUGATE_ROOT_EQUATION",
      "why": "$\\omega^2+\\omega+1=0$, $\\omega^3=1$, $\\omega+\\overline{\\omega}=-1$, $\\omega\\overline{\\omega}=1$로 ㄱ, ㄴ, ㄷ을 판정한다."
    },
    "crossConceptKeys": [
      "CC_COMPLEX_CONJUGATE_PROPERTIES",
      "CC_CUBIC_OMEGA_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "22_매산고_1학기_중간_고1_유사2_Q10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "삼차방정식",
            "src": "stem",
            "quote": "삼차방정식 $x^3=1$의 한 허근을 $\\omega$라 할 때,"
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
            "quote": "한 허근을 $\\omega$라 할 때,"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
    "templateKey": "TPL_H1_COMPLEX_ROOT_OF_UNITY_PERIOD",
    "rpmPrimaryRecordId": "H1-RPM-025",
    "subUnit": "복소수의 계산",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "복소수",
    "standardUnitOrder": 4
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.5,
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
    "content": "이차함수 $f(x)=x^2-3x-6$과 서로 다른 두 실수 $a$, $b$가 $f(a)=b$, $f(b)=a$를 만족시킬 때, 이차함수 $y=(x+a)(x+b)$의 최솟값은? [4.5점]",
    "choices": [
      "$-15$",
      "$-13$",
      "$-11$",
      "$-9$",
      "$-7$"
    ],
    "answer": "④",
    "solution": "$a^2-3a-6=b$, $b^2-3b-6=a$이다.\n두 식을 빼면 $(a^2-b^2)-3(a-b)=b-a \\implies (a-b)(a+b-2)=0$이고, $a\\neq b$이므로 $a+b=2$이다.\n두 식을 더하면 $(a+b)^2-2ab-3(a+b)-12=a+b$이므로 $4-2ab-8-12=0 \\implies ab=-8$이다.\n($t^2-2t-8=0$의 판별식이 양수이므로 서로 다른 두 실수 $a, b$가 존재한다.)\n따라서 $y=(x+a)(x+b)=x^2+(a+b)x+ab=x^2+2x-8=(x+1)^2-9$이므로 최솟값은 $-9$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "대칭 관계식과 이차함수 최솟값을 결합한 대수 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 식의 차와 합 정리만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대칭 조건식 $f(a)=b, f(b)=a$를 연립해 $a+b, ab$를 구한 뒤 새 이차함수의 최솟값을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "두 식 $f(a)=b, f(b)=a$를 빼고 더해서 $a+b=2$, $ab=-8$을 구한다.",
    "decisiveStep": "$y=x^2+2x-8=(x+1)^2-9$에서 최솟값 $-9$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "두 식 $f(a)=b, f(b)=a$를 빼고 더해서 $a+b=2$, $ab=-8$을 구한다."
    },
    "crossConceptKeys": [
      "CC_VIETA_FORMULAS_QUADRATIC",
      "CC_COMPLETE_SQUARE"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "22_매산고_1학기_중간_고1_유사2_Q11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $f(x)=x^2-3x-6$과"
          }
        ],
        "goal": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "이차함수 $y=(x+a)(x+b)$의 최솟값은?"
          }
        ],
        "method": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "(a+b)^2-2ab",
            "evidenceType": "IMPLIED",
            "justification": "두 식의 차와 합에 곱셈공식의 변형을 적용해 $a+b, ab$를 구함"
          }
        ],
        "condition": [
          {
            "term": "등식",
            "src": "stem",
            "quote": "$f(a)=b$, $f(b)=a$를 만족시킬 때,"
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
    "rpmPrimaryRecordId": "H1-RPM-037",
    "subUnit": "이차함수의 활용",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "이차함수",
    "standardUnitOrder": 13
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
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "category": "이차방정식과 이차함수 > 최대·최소",
    "tags": [
      "이차방정식과 이차함수",
      "최대·최소",
      "구간 최대·최소"
    ],
    "content": "$-2\\le x\\le 1$에서 함수 $y=(x^2+2x)^2-2(x^2+2x)-3$의 최댓값을 $M$, 최솟값을 $m$이라 할 때, $M-m$의 값은? [4.6점]",
    "choices": [
      "$2$",
      "$4$",
      "$6$",
      "$8$",
      "$10$"
    ],
    "answer": "②",
    "solution": "$t=x^2+2x=(x+1)^2-1$이라 하자.\n$-2\\le x\\le 1$에서 $x=-1$일 때 최솟값 $-1$, $x=1$일 때 최댓값 $3$을 가지므로 $-1\\le t\\le 3$이다.\n이제 $y=t^2-2t-3=(t-1)^2-4$ ($-1\\le t\\le 3$)에서\n$t=1$일 때 최솟값 $m=-4$, $t=-1$ 또는 $t=3$일 때 최댓값 $M=0$이다.\n따라서 $M-m=0-(-4)=4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "치환을 이용한 사차함수의 구간 최대·최소 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "이중 표준형 변환만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "치환한 이차식의 범위 $-1\\le t\\le 3$을 먼저 구한 뒤 사차함수의 최대·최소를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$t=x^2+2x$의 범위를 $-2\\le x\\le 1$에서 구한 후 $y=(t-1)^2-4$의 최대·최소를 구한다.",
    "decisiveStep": "$M=0$, $m=-4$를 구해 $M-m=4$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "$t=x^2+2x$의 범위를 $-2\\le x\\le 1$에서 구한 후 $y=(t-1)^2-4$의 최대·최소를 구한다."
    },
    "crossConceptKeys": [
      "CC_COMPLETE_SQUARE"
    ],
    "conditionKeys": [
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_매산고_1학기_중간_고1_유사2_Q12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "$-2\\le x\\le 1$에서"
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
            "quote": "이라 하자.",
            "evidenceType": "IMPLIED",
            "justification": "$t=x^2+2x$로 치환해 범위를 구한 뒤 이차함수의 최대·최소를 구함"
          }
        ],
        "condition": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "최댓값을 $M$, 최솟값을 $m$이라 할 때,"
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
    "rpmPrimaryRecordId": "H1-RPM-037",
    "subUnit": "이차함수의 활용",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "이차함수",
    "standardUnitOrder": 13
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-01",
    "subUnitKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "category": "이차방정식 > 근과 계수의 관계",
    "tags": [
      "이차방정식",
      "근과 계수의 관계",
      "근의 합·곱"
    ],
    "content": "$0$이 아닌 세 실수 $a$, $b$, $c$가 $a+b+c=4$, $\\dfrac{1}{a}+\\dfrac{1}{b}+\\dfrac{1}{c}=\\dfrac{1}{4}$을 만족시킬 때, $a^5+b^5+c^5$의 값은? [4.6점]",
    "choices": [
      "$512$",
      "$1024$",
      "$2048$",
      "$4096$",
      "$8192$"
    ],
    "answer": "②",
    "solution": "$\\dfrac{1}{a}+\\dfrac{1}{b}+\\dfrac{1}{c}=\\dfrac{ab+bc+ca}{abc}=\\dfrac{1}{4}$에서 $4(ab+bc+ca)=abc$이다.\n$a+b+c=4$이므로 $(a+b+c)(ab+bc+ca)-abc=(a+b)(b+c)(c+a)=0$이다.\n따라서 $a+b=0$, $b+c=0$, $c+a=0$ 중 적어도 하나가 성립한다.\n어느 경우든 두 수의 합이 $0$이면 나머지 한 수는 $4$이고, 홀수 제곱의 합은 상쇄되므로 $a^5+b^5+c^5=4^5=1024$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "대칭식의 인수분해를 이용해 거듭제곱합을 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "항등식 인수분해만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 수의 합과 역수의 합이 역수 관계일 때 $(a+b)(b+c)(c+a)=0$ 항등식을 유도해 거듭제곱합을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$4(ab+bc+ca)=abc$를 $(a+b+c)(ab+bc+ca)-abc=(a+b)(b+c)(c+a)=0$으로 인수분해한다.",
    "decisiveStep": "셋 중 두 수의 합이 $0$이고 나머지 한 수가 $4$이므로 $a^5+b^5+c^5=4^5=1024$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근의 합·곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE",
      "why": "$4(ab+bc+ca)=abc$를 $(a+b+c)(ab+bc+ca)-abc=(a+b)(b+c)(c+a)=0$으로 인수분해한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONZERO"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "22_매산고_1학기_중간_고1_유사2_Q13",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "등식",
            "src": "stem",
            "quote": "$a+b+c=4$, $\\dfrac{1}{a}+\\dfrac{1}{b}+\\dfrac{1}{c}=\\dfrac{1}{4}$을 만족시킬 때,"
          }
        ],
        "goal": [
          {
            "term": "거듭제곱합",
            "src": "stem",
            "quote": "$a^5+b^5+c^5$의 값은?"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "=(a+b)(b+c)(c+a)=0$이다.",
            "evidenceType": "IMPLIED",
            "justification": "대칭 항등식을 인수분해해 두 수의 합이 0임을 보임"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "$0$이 아닌 세 실수 $a$, $b$, $c$가"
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
    "rpmPrimaryRecordId": "H1-RPM-003",
    "subUnit": "다항식의 기본 연산",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "다항식의 연산",
    "standardUnitOrder": 1
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.7,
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
      "치환형"
    ],
    "content": "사차방정식 $(x^2+2x+4)(x^2-2x+4)=0$의 서로 다른 네 근을 $\\alpha$, $\\beta$, $\\gamma$, $\\delta$라 할 때, $\\alpha^6+\\beta^6+\\gamma^6+\\delta^6$의 값은? [4.7점]",
    "choices": [
      "$64$",
      "$128$",
      "$256$",
      "$512$",
      "$1024$"
    ],
    "answer": "③",
    "solution": "$x^2+2x+4=0$의 양변에 $x-2$를 곱하면 $x^3-8=0$이므로 그 두 근은 $x^3=8$을 만족시킨다.\n$x^2-2x+4=0$의 양변에 $x+2$를 곱하면 $x^3+8=0$이므로 그 두 근은 $x^3=-8$을 만족시킨다.\n따라서 네 근 $\\alpha, \\beta, \\gamma, \\delta$는 모두 $x^6=(x^3)^2=(\\pm 8)^2=64$를 만족시킨다.\n그러므로 $\\alpha^6+\\beta^6+\\gamma^6+\\delta^6=64+64+64+64=256$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "사차방정식 허근의 고차 거듭제곱 합을 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "세제곱 공식 확장만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사차방정식의 두 이차 인수가 각각 $x^3=8$과 $x^3=-8$의 허근임을 이용해 여섯제곱의 합을 구하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "각 인수에 $(x-2)$, $(x+2)$를 곱해 네 근 모두 $x^6=64$를 만족함을 보인다.",
    "decisiveStep": "$\\alpha^6=\\beta^6=\\gamma^6=\\delta^6=64$에서 합 $4\\times 64=256$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차·사차방정식",
      "l4": "치환형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
      "templateKey": "TPL_H1_HIGHER_SUBSTITUTION_REDUCTION",
      "why": "각 인수에 $(x-2)$, $(x+2)$를 곱해 네 근 모두 $x^6=64$를 만족함을 보인다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산고_1학기_중간_고1_유사2_Q14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "사차방정식",
            "src": "stem",
            "quote": "사차방정식 $(x^2+2x+4)(x^2-2x+4)=0$의"
          }
        ],
        "goal": [
          {
            "term": "거듭제곱합",
            "src": "stem",
            "quote": "$\\alpha^6+\\beta^6+\\gamma^6+\\delta^6$의 값은?"
          }
        ],
        "method": [
          {
            "term": "공식",
            "src": "solution",
            "quote": "양변에 $x-2$를 곱하면 $x^3-8=0$이므로",
            "evidenceType": "IMPLIED",
            "justification": "세제곱 차·합 공식을 이용해 $x^3=\\pm 8$을 유도함"
          }
        ],
        "condition": [
          {
            "term": "허근",
            "src": "stem",
            "quote": "서로 다른 네 근을 $\\alpha$, $\\beta$, $\\gamma$, $\\delta$라 할 때,"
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
    "rpmPrimaryRecordId": "H1-RPM-043",
    "subUnit": "고차방정식의 풀이",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "여러 가지 방정식",
    "standardUnitOrder": 7
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "category": "이차방정식과 이차함수 > 최대·최소",
    "tags": [
      "이차방정식과 이차함수",
      "최대·최소",
      "조건식 활용"
    ],
    "content": "두 이차함수 $f(x)=(x-a)^2-a^2$, $g(x)=-(x-3a)^2+9a^2-b$에서 방정식 $f(x)=g(x)$는 서로 다른 두 실근 $\\alpha$, $\\beta$ ($\\alpha<\\beta$)를 갖고 두 근의 차가 $4$이다. <보기>에서 옳은 것만을 있는 대로 고른 것은? (단, $a$, $b$는 상수이다.)\n<보기>\nㄱ. $9a^2<b$이다.\nㄴ. $f(\\alpha)-g(\\beta)\\le g(3a)-f(a)$\nㄷ. $g(\\beta)=f(\\alpha)+10a^2-b$이면 $b=24$이다. [4.9점]",
    "choices": [
      "ㄴ",
      "ㄷ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "④",
    "solution": "$f(x)=x^2-2ax$, $g(x)=-x^2+6ax-b$이므로 $f(x)=g(x)$는 $2x^2-8ax+b=0$이다.\n근과 계수의 관계로 $\\alpha+\\beta=4a$, $\\alpha\\beta=\\dfrac{b}{2}$이고, $(\\beta-\\alpha)^2=16a^2-2b=16$에서 $b=8a^2-8$이다.\nㄱ. $b=8a^2-8<9a^2$이므로 $9a^2<b$는 거짓이다.\nㄴ. $f(\\alpha)=g(\\alpha)\\le g(3a)$이고 $g(\\beta)=f(\\beta)\\ge f(a)$이므로 $f(\\alpha)-g(\\beta)\\le g(3a)-f(a)$는 항상 참이다.\nㄷ. $\\alpha+\\beta=4a$, $\\beta-\\alpha=4$에서 $\\alpha=2a-2$, $\\beta=2a+2$이다.\n$g(\\beta)-f(\\alpha)=f(\\beta)-f(\\alpha)=(\\beta-\\alpha)(\\alpha+\\beta-2a)=4(2a)=8a$이다.\n따라서 $8a=10a^2-b=10a^2-(8a^2-8)=2a^2+8 \\implies 2(a-2)^2=0$이므로 $a=2$이고 $b=8\\cdot 4-8=24$이다. (참)\n따라서 옳은 것은 ㄴ, ㄷ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 이차함수의 교점과 극값 관계를 판별하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계 및 부등식 정리만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 이차함수의 교점 거리와 최댓값·최솟값 부등식, 함숫값 등식을 종합 판별하는 고난도 <보기> 문항이다.",
    "level": "상",
    "primaryMethod": "교점 방정식 $2x^2-8ax+b=0$에서 $b=8a^2-8$을 구하고, $\\alpha=2a-2, \\beta=2a+2$를 이용해 ㄱ, ㄴ, ㄷ을 검증한다.",
    "decisiveStep": "ㄷ에서 $8a=10a^2-(8a^2-8)$이 $2(a-2)^2=0$으로 정리되어 $a=2$, $b=24$가 유일하게 결정됨을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "조건식 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_MODEL",
      "why": "교점 방정식 $2x^2-8ax+b=0$에서 $b=8a^2-8$을 구하고, $\\alpha=2a-2, \\beta=2a+2$를 이용해 ㄱ, ㄴ, ㄷ을 검증한다."
    },
    "crossConceptKeys": [
      "CC_VIETA_FORMULAS_QUADRATIC"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_매산고_1학기_중간_고1_유사2_Q15",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "두 이차함수 $f(x)=(x-a)^2-a^2$,"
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
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계로",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "서로 다른 두 실근 $\\alpha$, $\\beta$ ($\\alpha<\\beta$)를 갖고"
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
    "rpmPrimaryRecordId": "H1-RPM-035",
    "subUnit": "이차방정식과 이차함수의 관계",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "이차방정식",
    "standardUnitOrder": 5
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4,
    "questionType": "단답형",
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
    "content": "두 다항식 $f(x)$, $g(x)$가 다음 조건을 만족시킨다.\n(가) 모든 실수 $x$에 대하여 $f(2x)=g(x+1)(x-1)+5$이다.\n(나) $g(x)-2x$를 $x-3$으로 나누었을 때의 나머지는 $1$이다.\n$f(x+1)g(x)$를 $x-3$으로 나누었을 때의 나머지를 구하시오. [4.0점]",
    "choices": [],
    "answer": "$84$",
    "solution": "조건 (나)에서 나머지정리에 의해 $g(3)-6=1$이므로 $g(3)=7$이다.\n조건 (가)에 $x=2$를 대입하면 $f(4)=g(3)(2-1)+5=7+5=12$이다.\n따라서 $f(x+1)g(x)$를 $x-3$으로 나누었을 때의 나머지는 $f(4)g(3)=12\\times 7=84$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "항등식 대입과 나머지정리를 결합한 순수 계산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수치 대입만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "항등식 형태의 조건식과 나머지정리를 결합해 두 다항식의 특정 함숫값 곱을 구하는 단답형 문항이다.",
    "level": "중",
    "primaryMethod": "조건 (나)로 $g(3)=7$을 구한 뒤 조건 (가)에 $x=2$를 대입해 $f(4)$를 구한다.",
    "decisiveStep": "$f(4)=12$, $g(3)=7$을 구해 $f(4)g(3)=84$를 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "고차식 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "조건 (나)로 $g(3)=7$을 구한 뒤 조건 (가)에 $x=2$를 대입해 $f(4)$를 구한다."
    },
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [
      "COND_UNIVERSAL_INPUTS"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_매산고_1학기_중간_고1_유사2_Q16",
      "format": "단답형",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "두 다항식 $f(x)$, $g(x)$가 다음 조건을 만족시킨다."
          }
        ],
        "goal": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "$x-3$으로 나누었을 때의 나머지를 구하시오."
          }
        ],
        "method": [
          {
            "term": "나머지정리",
            "src": "solution",
            "quote": "나머지정리에 의해 $g(3)-6=1$이므로",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "항등식",
            "src": "stem",
            "quote": "모든 실수 $x$에 대하여"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
    "templateKey": "TPL_H1_REMAINDER_DIRECT_SUBSTITUTION",
    "rpmPrimaryRecordId": "H1-RPM-009",
    "subUnit": "나머지정리와 인수정리",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "항등식과 나머지정리",
    "standardUnitOrder": 2
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 5,
    "questionType": "단답형",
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
    "content": "삼차방정식 $x^3-7x^2+(a+10)x-2a=0$의 세 실근 중 어떤 한 근이 다른 한 근의 $2$배일 때, 이를 만족시키는 모든 상수 $a$의 값의 합을 $S$라 하자. 이때 $9S$의 값을 구하시오. [5.0점]",
    "choices": [],
    "answer": "$86$",
    "solution": "$x=2$를 대입하면 $8-28+2a+20-2a=0$이므로 좌변은 $(x-2)(x^2-5x+a)=0$으로 인수분해된다.\n$x^2-5x+a=0$이 실근 $\\alpha, \\beta$를 가지므로 $\\alpha+\\beta=5$, $\\alpha\\beta=a$, 판별식 $D=25-4a\\ge 0 \\implies a\\le \\dfrac{25}{4}$이다.\n(i) 세 근 중 $2$가 다른 한 근의 $2$배이거나 다른 한 근이 $2$의 $2$배일 때, 즉 $\\alpha=1$ 또는 $\\alpha=4$일 때 두 근은 $1, 4$이므로 $a=1\\cdot 4=4$이다.\n(ii) $\\beta=2\\alpha$일 때 $\\alpha+2\\alpha=5$에서 $\\alpha=\\dfrac{5}{3}$, $\\beta=\\dfrac{10}{3}$이므로 $a=\\dfrac{50}{9}$이다.\n두 값 모두 $a\\le \\dfrac{25}{4}$를 만족시키므로 $S=4+\\dfrac{50}{9}=\\dfrac{86}{9}$, 따라서 $9S=86$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차방정식의 인수분해와 근의 비율 조건을 푸는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "경우분류와 근과 계수의 관계만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차방정식을 인수정리로 인수분해한 뒤 세 실근 중 두 근이 $2$배 관계가 되는 모든 경우를 찾는 단답형 문항이다.",
    "level": "중",
    "primaryMethod": "$x=2$가 근임을 이용해 $(x-2)(x^2-5x+a)=0$으로 분해하고, $2$와 한 근이 $2$배인 경우와 나머지 두 근이 $2$배인 경우를 나눈다.",
    "decisiveStep": "$a=4$와 $a=\\dfrac{50}{9}$를 모두 찾아 $9S=9\\left(4+\\dfrac{50}{9}\\right)=86$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차·사차방정식",
      "l4": "인수분해형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
      "templateKey": "TPL_H1_HIGHER_FACTOR_ROOT",
      "why": "$x=2$가 근임을 이용해 $(x-2)(x^2-5x+a)=0$으로 분해하고, $2$와 한 근이 $2$배인 경우와 나머지 두 근이 $2$배인 경우를 나눈다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_FACTORIZATION",
      "CC_VIETA_FORMULAS_QUADRATIC"
    ],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "22_매산고_1학기_중간_고1_유사2_Q17",
      "format": "단답형",
      "slots": {
        "given": [
          {
            "term": "삼차방정식",
            "src": "stem",
            "quote": "삼차방정식 $x^3-7x^2+(a+10)x-2a=0$의"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$9S$의 값을 구하시오."
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "으로 인수분해된다.",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "세 실근 중 어떤 한 근이 다른 한 근의 $2$배일 때,"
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
    "rpmPrimaryRecordId": "H1-RPM-043",
    "subUnit": "고차방정식의 풀이",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "여러 가지 방정식",
    "standardUnitOrder": 7
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 6,
    "questionType": "단답형",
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
    "content": "$\\triangle\\mathrm{ABC}$의 변 $\\mathrm{AB}$ 위를 움직이는 점 $\\mathrm{P}$에 대하여 선분 $\\mathrm{BP}$를 $1:2$로 내분하는 점을 $\\mathrm{Q}$라 하자. 또, 두 점 $\\mathrm{P}$, $\\mathrm{Q}$에서 각각 변 $\\mathrm{BC}$에 평행한 직선을 그어 변 $\\mathrm{AC}$와 만나는 점을 각각 $\\mathrm{S}$, $\\mathrm{R}$라 하자. $\\triangle\\mathrm{ABC}$의 넓이가 $18$일 때, 사각형 $\\mathrm{PQRS}$의 넓이의 최댓값을 구하시오. (단, $\\overline{\\mathrm{BQ}}:\\overline{\\mathrm{QP}}=1:2$) [6.0점]",
    "choices": [],
    "answer": "$9$",
    "solution": "$\\overline{\\mathrm{AP}}:\\overline{\\mathrm{AB}}=t$ ($0<t<1$)라 하면 $\\overline{\\mathrm{BP}}=(1-t)\\overline{\\mathrm{AB}}$이다.\n$\\overline{\\mathrm{BQ}}:\\overline{\\mathrm{QP}}=1:2$이므로 $\\overline{\\mathrm{BQ}}=\\dfrac{1}{3}(1-t)\\overline{\\mathrm{AB}}$이고,\n$\\overline{\\mathrm{AQ}}=\\overline{\\mathrm{AB}}-\\overline{\\mathrm{BQ}}=\\dfrac{2+t}{3}\\overline{\\mathrm{AB}}$이다.\n$\\mathrm{PS}\\parallel\\mathrm{QR}\\parallel\\mathrm{BC}$이므로 $\\triangle\\mathrm{APS}\\sim\\triangle\\mathrm{AQR}\\sim\\triangle\\mathrm{ABC}$이다.\n넓이의 비는 닮음비의 제곱이므로 $\\triangle\\mathrm{APS}$의 넓이는 $18t^2$, $\\triangle\\mathrm{AQR}$의 넓이는 $18\\left(\\dfrac{2+t}{3}\\right)^2=2(t+2)^2$이다.\n따라서 사각형 $\\mathrm{PQRS}$의 넓이는\n$2(t+2)^2-18t^2=-16t^2+8t+8=-16\\left(t-\\dfrac{1}{4}\\right)^2+9$이다.\n$0<t<1$에서 $t=\\dfrac{1}{4}$일 때 최댓값은 $9$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "삼각형 ABC 내부에 평행선분 PS, QR 및 선분 BP의 1:2 내분점 Q를 포함한 도형 작도가 필요하다.",
      "constructionSpec": {
        "figureType": "triangle_parallel_trapezoid",
        "vertices": {
          "A": [
            4,
            6
          ],
          "B": [
            1,
            1
          ],
          "C": [
            7,
            1
          ]
        },
        "pointsOnAB": {
          "P": "t=0.4 from A to B",
          "Q": "divides BP in 1:2 (closer to B)"
        },
        "parallelSegments": [
          "P-S parallel to BC (S on AC)",
          "Q-R parallel to BC (R on AC)"
        ],
        "labels": [
          "A",
          "B",
          "C",
          "P",
          "Q",
          "R",
          "S"
        ],
        "marks": [
          "parallel arrows on PS, QR, BC",
          "no fill inside PQRS"
        ],
        "style": "line-art only, no shading"
      }
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "닮음비와 이차함수 표준형 계산만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각형의 닮음비와 내분점 조건($1:2$)을 결합해 사각형 넓이의 이차함수를 세우고 최댓값을 구하는 도형 문항이다.",
    "level": "중",
    "primaryMethod": "$\\overline{\\mathrm{AP}}:\\overline{\\mathrm{AB}}=t$로 두고 $\\mathrm{Q}$가 $\\overline{\\mathrm{BP}}$의 $1:2$ 내분점임을 이용해 $\\overline{\\mathrm{AQ}}:\\overline{\\mathrm{AB}}=\\dfrac{2+t}{3}$를 구한다.",
    "decisiveStep": "$[\\mathrm{PQRS}]=18\\left(\\dfrac{2+t}{3}\\right)^2-18t^2=-16\\left(t-\\dfrac{1}{4}\\right)^2+9$에서 최댓값 $9$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "조건식 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_MODEL",
      "why": "$\\overline{\\mathrm{AP}}:\\overline{\\mathrm{AB}}=t$로 두고 $\\mathrm{Q}$가 $\\overline{\\mathrm{BP}}$의 $1:2$ 내분점임을 이용해 $\\overline{\\mathrm{AQ}}:\\overline{\\mathrm{AB}}=\\dfrac{2+t}{3}$를 구한다."
    },
    "crossConceptKeys": [
      "CC_TRIANGLE_SIMILARITY",
      "CC_TRIANGLE_AREA"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "22_매산고_1학기_중간_고1_유사2_Q18",
      "format": "단답형",
      "slots": {
        "given": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "$\\triangle\\mathrm{ABC}$의 넓이가 $18$일 때,"
          }
        ],
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "사각형 $\\mathrm{PQRS}$의 넓이의 최댓값을 구하시오."
          }
        ],
        "method": [
          {
            "term": "닮음",
            "src": "solution",
            "quote": "이므로 $\\triangle\\mathrm{APS}\\sim\\triangle\\mathrm{AQR}\\sim\\triangle\\mathrm{ABC}$이다.",
            "evidenceType": "IMPLIED",
            "justification": "평행선 닮음비로 넓이를 $t$의 이차식으로 표현함"
          }
        ],
        "condition": [
          {
            "term": "내분",
            "src": "stem",
            "quote": "선분 $\\mathrm{BP}$를 $1:2$로 내분하는 점을 $\\mathrm{Q}$라 하자."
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
    "rpmPrimaryRecordId": "H1-RPM-038",
    "subUnit": "이차함수의 활용",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "이차함수",
    "standardUnitOrder": 13
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 10,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-01",
    "subUnitKey": "H15-SA-01-POLYNOMIAL_DIVISION",
    "conceptClusterKey": "H15-SA-02-REMAINDER_FACTOR",
    "category": "항등식과 나머지정리 > 나머지정리",
    "tags": [
      "항등식과 나머지정리",
      "나머지정리",
      "고차식 조건"
    ],
    "content": "두 다항식 $f(x)$, $g(x)$에 대하여 $f(x)+2g(x)$는 $x^2-3x+1$로 나누어떨어지고, $2f(-x)-g(-x)$를 $x^2+3x+1$로 나누었을 때의 나머지가 $10$이다. $f(x)$를 $x^2-3x+1$로 나누었을 때의 나머지를 $a$, $g(x)$를 $x^2-3x+1$로 나누었을 때의 나머지를 $b$, 다항식 $f(x)+kg(x)$가 $x^2-3x+1$로 나누어떨어지도록 하는 상수 $k$의 값을 $c$라 할 때, $a+b+c$의 값을 구하는 과정을 서술하시오. [10.0점]",
    "choices": [],
    "answer": "$4$",
    "solution": "$f(x)$, $g(x)$를 $x^2-3x+1$로 나누었을 때의 몫을 각각 $Q_1(x), Q_2(x)$, 나머지를 각각 $R_1(x), R_2(x)$라 하자.\n$f(x)+2g(x)$가 $x^2-3x+1$로 나누어떨어지므로 $R_1(x)+2R_2(x)=0$이다.\n한편 $2f(-x)-g(-x)=(x^2+3x+1)Q(x)+10$의 양변에 $x$ 대신 $-x$를 대입하면\n$2f(x)-g(x)=(x^2-3x+1)Q(-x)+10$이므로 $2R_1(x)-R_2(x)=10$이다.\n$R_1(x)=-2R_2(x)$를 대입하면 $-5R_2(x)=10 \\implies R_2(x)=-2$, $R_1(x)=4$이다.\n즉 $a=4$, $b=-2$이다.\n또한 $f(x)+kg(x)$를 $x^2-3x+1$로 나눈 나머지는 $R_1(x)+kR_2(x)=4-2k=0$이므로 $k=2$, 즉 $c=2$이다.\n따라서 $a+b+c=4+(-2)+2=4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 나눗셈의 치환($x\\mapsto -x$)과 나머지 연립 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "나머지 항등식 설정과 연립방정식만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x$에 $-x$를 대입해 두 식의 제수 $x^2+3x+1$과 $x^2-3x+1$을 일치시킨 뒤 나머지를 연립하는 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "둘째 조건의 $x$에 $-x$를 대입해 $2f(x)-g(x)$를 $x^2-3x+1$로 나눈 나머지가 $10$임을 구한다.",
    "decisiveStep": "$R_1+2R_2=0$과 $2R_1-R_2=10$을 연립해 $a=4, b=-2, c=2$를 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "고차식 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "둘째 조건의 $x$에 $-x$를 대입해 $2f(x)-g(x)$를 $x^2-3x+1$로 나눈 나머지가 $10$임을 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_매산고_1학기_중간_고1_유사2_Q19",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "두 다항식 $f(x)$, $g(x)$에 대하여"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$a+b+c$의 값을 구하는 과정을 서술하시오."
          }
        ],
        "method": [
          {
            "term": "항등식",
            "src": "solution",
            "quote": "의 양변에 $x$ 대신 $-x$를 대입하면",
            "evidenceType": "IMPLIED",
            "justification": "나눗셈 항등식에 $-x$를 대입해 제수를 일치시켜 나머지를 연립함"
          }
        ],
        "condition": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "나머지가 $10$이다."
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_POLY_DIVISION",
    "templateKey": "TPL_H1_POLY_DIVISION_IDENTITY",
    "rpmPrimaryRecordId": "H1-RPM-006",
    "subUnit": "다항식의 나눗셈",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "다항식의 연산",
    "standardUnitOrder": 1
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 10,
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
    "category": "이차방정식과 이차함수 > 그래프와 근",
    "tags": [
      "이차방정식과 이차함수",
      "그래프와 근",
      "판별식과 위치"
    ],
    "content": "최고차항의 계수가 $3$인 이차함수 $f(x)$와 최고차항의 계수가 $1$인 이차함수 $g(x)$가 있다. 방정식 $\\{f(x)-4\\}\\{g(x)-4\\}=0$의 모든 실근이 $\\alpha$, $\\beta$이고, 방정식 $f(x)=g(x)$의 모든 실근은 $\\alpha$, $\\beta+4$이다. 상수 $k$에 대하여 방정식 $\\{f(x)-k\\}\\{g(x)-k\\}=0$의 서로 다른 실근의 개수가 $3$이고 이 세 실근의 합이 $17$일 때, $\\alpha+\\beta+k$의 값을 구하는 과정을 서술하시오. (단, $\\alpha<\\beta$) [10.0점]",
    "choices": [],
    "answer": "$170$",
    "solution": "$\\alpha$에서 $f(\\alpha)=g(\\alpha)$이고 둘 중 하나가 $4$이므로 둘 다 $4$이다. 따라서 $f(x)-4=3(x-\\alpha)(x-u)$, $g(x)-4=(x-\\alpha)(x-v)$로 놓을 수 있고, $u,v\\in\\{\\alpha,\\beta\\}$이다. $\\beta$도 두 식 중 적어도 하나의 근이므로 $u,v$ 중 적어도 하나는 $\\beta$이다.\n둘 다 $\\beta$이면 $f(x)=g(x)$의 다른 근이 $\\beta$라서 모순이다. $u=\\alpha$, $v=\\beta$이면 $f(x)-g(x)=(x-\\alpha)(2x-3\\alpha+\\beta)$의 다른 근이 $\\dfrac{3\\alpha-\\beta}{2}<\\alpha$이므로 모순이다.\n따라서 $f(x)-4=3(x-\\alpha)(x-\\beta)$, $g(x)-4=(x-\\alpha)^2$이다.\n$f(x)-g(x)=(x-\\alpha)(2x+\\alpha-3\\beta)=0$의 다른 한 근 $\\dfrac{3\\beta-\\alpha}{2}=\\beta+4$에서 $\\beta-\\alpha=8$이다.\n$k<4$이면 $g(x)=k$에 근이 없어 두 식의 실근은 최대 두 개이고, $k=4$이면 실근은 $\\alpha,\\beta$뿐이다. 이제 $\\{f(x)-k\\}\\{g(x)-k\\}=0$의 서로 다른 실근이 $3$개이려면 $k>4$이고 $f(x)=g(x)=k$를 만족시키는 공통근이 $x=\\beta+4$이어야 한다.\n따라서 $k=g(\\beta+4)=(\\beta+4-\\alpha)^2+4=12^2+4=148$이다.\n$f(x)=k$의 두 근의 합은 $\\alpha+\\beta$, $g(x)=k$의 두 근의 합은 $2\\alpha$이므로 세 실근의 합은\n$(\\alpha+\\beta)+2\\alpha-(\\beta+4)=3\\alpha-4=17 \\implies \\alpha=7$이다.\n그러므로 $\\beta=7+8=15$이고, $\\alpha+\\beta+k=7+15+148=170$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 이차함수의 방정식 실근 구조 추론 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "경우분류와 근과 계수의 관계만으로 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 이차함수의 곱 방정식 실근 조건으로 식의 구조를 특정한 뒤 세 실근 합 조건으로 미지수를 결정하는 최고난도 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "$\\{f(x)-4\\}\\{g(x)-4\\}=0$과 $f(x)=g(x)$의 실근 비교로 $f(x)=3(x-\\alpha)(x-\\beta)+4$, $g(x)=(x-\\alpha)^2+4$를 확정한다.",
    "decisiveStep": "$\\beta-\\alpha=8$과 공통근 $x=\\beta+4$에서 $3\\alpha-4=17$을 얻어 $\\alpha=7, \\beta=15, k=148$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "그래프와 근",
      "l4": "판별식과 위치"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY",
      "why": "$\\{f(x)-4\\}\\{g(x)-4\\}=0$과 $f(x)=g(x)$의 실근 비교로 $f(x)=3(x-\\alpha)(x-\\beta)+4$, $g(x)=(x-\\alpha)^2+4$를 확정한다."
    },
    "crossConceptKeys": [
      "CC_VIETA_FORMULAS_QUADRATIC"
    ],
    "conditionKeys": [
      "COND_EXACT_INTERSECTION_COUNT"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "questionUid": "22_매산고_1학기_중간_고1_유사2_Q20",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "최고차항의 계수가 $3$인 이차함수 $f(x)$와"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$\\alpha+\\beta+k$의 값을 구하는 과정을 서술하시오."
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "이므로 모순이다.",
            "evidenceType": "IMPLIED",
            "justification": "이차식의 실근 배치를 경우분류해 두 이차함수를 확정함"
          }
        ],
        "condition": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "서로 다른 실근의 개수가 $3$이고"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_QUADRATIC_RECONSTRUCTION",
    "templateKey": "TPL_H1_QUADRATIC_RECONSTRUCT_MULTI_CONDITION",
    "subUnit": "이차방정식과 이차함수의 관계",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "이차방정식",
    "standardUnitOrder": 5
  }
];
