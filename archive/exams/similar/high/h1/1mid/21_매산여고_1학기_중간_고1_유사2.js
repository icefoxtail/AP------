window.examTitle = "21_매산여고_1학기_중간_고1_유사2";
window.examDisplayTitle = "21_매산여고_1학기_중간_고1_유사2";

window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 3.9,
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
    "content": "다항식 $2x^3+x^2-5x+4$를 $x^2-x+1$로 나누었을 때의 몫을 $Q(x)$, 나머지를 $R(x)$라 할 때, $Q(2)+R(1)$의 값은? [3.9점]",
    "choices": [
      "$-2$",
      "$0$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "⑤",
    "solution": "$2x^3+x^2-5x+4=(x^2-x+1)(2x+3)+(-4x+1)$이므로\n$Q(x)=2x+3$, $R(x)=-4x+1$이다.\n따라서 $Q(2)+R(1)=(4+3)+(-4+1)=7-3=4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식의 나눗셈 기본 연산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "몫과 나머지 계산만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차다항식을 이차다항식으로 나눈 몫과 나머지를 구해 지정된 함숫값의 합을 계산하는 문항이다.",
    "level": "하",
    "primaryMethod": "다항식 직접 나눗셈으로 몫 $Q(x)$와 나머지 $R(x)$를 구한 뒤 $Q(2)+R(1)$을 계산한다.",
    "decisiveStep": "$Q(x)=2x+3$, $R(x)=-4x+1$을 구해 $Q(2)+R(1)=7+(-3)=4$를 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 나눗셈",
      "l4": "몫과 나머지"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_DIVISION",
      "templateKey": "TPL_H1_POLY_DIVISION_EXECUTION",
      "why": "다항식 직접 나눗셈으로 몫 $Q(x)$와 나머지 $R(x)$를 구한 뒤 $Q(2)+R(1)$을 계산한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_매산여고_1학기_중간_고1_유사2_Q01",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $2x^3+x^2-5x+4$를 $x^2-x+1$로"
          }
        ],
        "goal": [
          {
            "term": "함숫값",
            "src": "stem",
            "quote": "$Q(2)+R(1)$의 값은?"
          }
        ],
        "method": [
          {
            "term": "항등식",
            "src": "solution",
            "quote": "$2x^3+x^2-5x+4=(x^2-x+1)(2x+3)+(-4x+1)$이므로",
            "evidenceType": "IMPLIED",
            "justification": "나눗셈 항등식 형태로 몫과 나머지를 구함"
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
    "hold": "",
    "problemTypeKey": "PT_H1_POLY_DIVISION",
    "templateKey": "TPL_H1_POLY_DIVISION_EXECUTION",
    "rpmPrimaryRecordId": "H1-RPM-006",
    "subUnit": "다항식의 나눗셈",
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
    "points": 3.9,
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
    "content": "등식 $x^3+2x^2+3x+5=a(x+1)^3+b(x+1)^2+c(x+1)+d$가 $x$의 값에 관계없이 항상 성립할 때, 상수 $a$, $b$, $c$, $d$에 대하여 $a-b+c-d$의 값은? [3.9점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "①",
    "solution": "주어진 등식이 $x$에 대한 항등식이므로 양변에 $x=-2$를 대입하면\n$(-2)^3+2(-2)^2+3(-2)+5=a(-1)^3+b(-1)^2+c(-1)+d$\n$-8+8-6+5=-a+b-c+d \\implies -1=-(a-b+c-d)$이다.\n따라서 $a-b+c-d=1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수치대입법을 활용하는 순수 항등식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수치 대입만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$(x+1)$의 거듭제곱 전개 항등식에서 수치대입법으로 계수의 교대합을 바로 구하는 문항이다.",
    "level": "하",
    "primaryMethod": "항등식의 양변에 $x=-2$를 대입해 $-a+b-c+d$의 값을 구한다.",
    "decisiveStep": "$x=-2$를 대입하면 $-1=-(a-b+c-d)$가 되어 $a-b+c-d=1$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "항등식",
      "l4": "수치대입법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
      "templateKey": "TPL_H1_IDENTITY_SPECIAL_VALUE",
      "why": "항등식의 양변에 $x=-2$를 대입해 $-a+b-c+d$의 값을 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_매산여고_1학기_중간_고1_유사2_Q02",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "항등식",
            "src": "stem",
            "quote": "가 $x$의 값에 관계없이 항상 성립할 때,"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$a-b+c-d$의 값은?"
          }
        ],
        "method": [
          {
            "term": "수치대입법",
            "src": "solution",
            "quote": "양변에 $x=-2$를 대입하면",
            "evidenceType": "IMPLIED",
            "justification": "x+1=-1이 되는 x=-2를 대입해 교대합을 바로 구함"
          }
        ],
        "condition": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "상수 $a$, $b$, $c$, $d$에 대하여"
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
    "rpmPrimaryRecordId": "H1-RPM-008",
    "subUnit": "항등식과 계수비교",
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
    "points": 5,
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
    "content": "$x$에 대한 다항식 $f(x)$를 $x-2$로 나누었을 때의 나머지는 $19$이고, $(x+1)^2$으로 나누었을 때의 나머지는 $2x-3$이다. $f(x)$를 $(x+1)^2(x-2)$로 나누었을 때의 나머지를 $R(x)$라 할 때, $R(-2)$의 값은? [5.0점]",
    "choices": [
      "$-5$",
      "$-3$",
      "$-1$",
      "$1$",
      "$3$"
    ],
    "answer": "①",
    "solution": "$f(x)$를 $(x+1)^2(x-2)$로 나눈 몫을 $Q(x)$라 하면 나머지 $R(x)$는 이차 이하이므로\n$R(x)=a(x+1)^2+2x-3$으로 놓을 수 있다.\n$f(2)=R(2)=9a+4-3=9a+1=19$에서 $9a=18 \\implies a=2$이다.\n따라서 $R(x)=2(x+1)^2+2x-3$이므로 $R(-2)=2(-1)^2+2(-2)-3=2-4-3=-5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차식 나눗셈의 나머지정리 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "나머지 꼴 설정과 수치대입으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차식의 제곱과 일차식의 곱으로 나눈 나머지를 미정계수 1개 꼴로 설정해 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$R(x)=a(x+1)^2+2x-3$으로 놓고 $R(2)=19$를 이용해 $a$를 구한다.",
    "decisiveStep": "$9a+1=19 \\implies a=2$를 구해 $R(-2)=2(-1)^2-4-3=-5$를 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "고차식 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "$R(x)=a(x+1)^2+2x-3$으로 놓고 $R(2)=19$를 이용해 $a$를 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "21_매산여고_1학기_중간_고1_유사2_Q03",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "$x$에 대한 다항식 $f(x)$를 $x-2$로 나누었을 때의"
          }
        ],
        "goal": [
          {
            "term": "함숫값",
            "src": "stem",
            "quote": "$R(-2)$의 값은?"
          }
        ],
        "method": [
          {
            "term": "나머지정리",
            "src": "solution",
            "quote": "$f(2)=R(2)=9a+4-3=9a+1=19$에서",
            "evidenceType": "IMPLIED",
            "justification": "x-2로 나눈 나머지가 f(2)임을 적용함"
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
    "hold": "",
    "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
    "templateKey": "TPL_H1_REMAINDER_COMPOSITE_DIVISOR",
    "rpmPrimaryRecordId": "H1-RPM-010",
    "subUnit": "나머지정리와 인수정리",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "항등식과 나머지정리",
    "standardUnitOrder": 2
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 4.3,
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
    "content": "다음 중 다항식 $(x-1)(x-2)(x-3)(x-6)-3x^2$의 인수인 것은? [4.3점]",
    "choices": [
      "$x^2-2x+6$",
      "$x^2-3x+6$",
      "$x^2-6x+6$",
      "$x^2-8x+6$",
      "$x^2-12x+6$"
    ],
    "answer": "④",
    "solution": "$\\{(x-1)(x-6)\\}\\{(x-2)(x-3)\\}-3x^2=(x^2-7x+6)(x^2-5x+6)-3x^2$이다.\n$x^2+6=t$로 치환하면\n$(t-7x)(t-5x)-3x^2=t^2-12xt+32x^2=(t-8x)(t-4x)$이다.\n$t=x^2+6$을 대입하면 $(x^2-8x+6)(x^2-4x+6)$이므로 인수인 것은 $x^2-8x+6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "공통부분 치환을 이용한 사차식 인수분해 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "치환과 이차식 인수분해로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "네 일차식의 곱을 상수항의 곱이 같도록 두 쌍씩 묶어 치환한 뒤 인수분해하는 문항이다.",
    "level": "중",
    "primaryMethod": "$(x-1)(x-6)$과 $(x-2)(x-3)$으로 짝지어 $x^2+6=t$로 치환한다.",
    "decisiveStep": "$(t-7x)(t-5x)-3x^2=t^2-12xt+32x^2=(t-8x)(t-4x)$로 인수분해한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "공통인수",
      "l4": "단계적 인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
      "why": "$(x-1)(x-6)$과 $(x-2)(x-3)$으로 짝지어 $x^2+6=t$로 치환한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_매산여고_1학기_중간_고1_유사2_Q04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $(x-1)(x-2)(x-3)(x-6)-3x^2$의"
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
            "term": "치환",
            "src": "solution",
            "quote": "$x^2+6=t$로 치환하면",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "=(t-8x)(t-4x)$이다.",
            "evidenceType": "IMPLIED",
            "justification": "t에 대한 이차식을 인수분해함"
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
    "rpmPrimaryRecordId": "H1-RPM-014",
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
    "points": 3.6,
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
    "content": "실수부분과 허수부분이 모두 $0$이 아닌 복소수 $z$에 대하여 다음 <보기> 중 항상 실수인 것의 개수는? (단, $\\overline{z}$는 $z$의 켤레복소수이다.) [3.6점]\n<보기>\nㄱ. $z+\\overline{z}$\nㄴ. $z\\overline{z}$\nㄷ. $(z-\\overline{z})^2$\nㄹ. $\\dfrac{z}{\\overline{z}}+\\dfrac{\\overline{z}}{z}$\nㅁ. $z^2-\\overline{z}^2$",
    "choices": [
      "$4$",
      "$3$",
      "$2$",
      "$1$",
      "$0$"
    ],
    "answer": "①",
    "solution": "$z=a+bi$ ($a$, $b$는 $0$이 아닌 실수)라 하면 $\\overline{z}=a-bi$이다.\nㄱ. $z+\\overline{z}=2a$ (실수)\nㄴ. $z\\overline{z}=a^2+b^2$ (실수)\nㄷ. $(z-\\overline{z})^2=(2bi)^2=-4b^2$ (실수)\nㄹ. $w=\\dfrac{z}{\\overline{z}}+\\dfrac{\\overline{z}}{z}$라 하면 $\\overline{w}=\\dfrac{\\overline{z}}{z}+\\dfrac{z}{\\overline{z}}=w$이므로 실수이다.\nㅁ. $z^2-\\overline{z}^2=(z+\\overline{z})(z-\\overline{z})=4abi$ ($ab\\ne 0$이므로 실수가 아니다.)\n따라서 항상 실수인 것은 ㄱ, ㄴ, ㄷ, ㄹ의 $4$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "켤레복소수 연산의 실수 판별 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "켤레복소수 대입과 성질로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복소수와 그 켤레복소수의 사칙연산 결과가 항상 실수인지 판별해 개수를 구하는 문항이다.",
    "level": "하",
    "primaryMethod": "$z=a+bi$ ($a, b$는 $0$이 아닌 실수) 또는 켤레복소수 성질 $\\overline{w}=w$로 실수 여부를 판별한다.",
    "decisiveStep": "ㄱ, ㄴ, ㄷ, ㄹ은 모두 실수이고 ㅁ은 $4abi$로 순허수이므로 실수인 것은 $4$개이다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 연산",
      "l4": "켤레복소수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_CONJUGATE_NORM",
      "why": "$z=a+bi$ ($a, b$는 $0$이 아닌 실수) 또는 켤레복소수 성질 $\\overline{w}=w$로 실수 여부를 판별한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONZERO"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_매산여고_1학기_중간_고1_유사2_Q05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "복소수 $z$에 대하여"
          }
        ],
        "goal": [
          {
            "term": "판정",
            "src": "stem",
            "quote": "항상 실수인 것의 개수는?"
          }
        ],
        "method": [
          {
            "term": "켤레복소수",
            "src": "stem",
            "quote": "$\\overline{z}$는 $z$의 켤레복소수이다.)",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "허수부분",
            "src": "stem",
            "quote": "실수부분과 허수부분이 모두 $0$이 아닌"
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
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 5.1,
    "questionType": "객관식",
    "layoutTag": "stack",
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
      "복소수 조건"
    ],
    "content": "$0$이 아닌 두 실수 $x$, $y$에 대하여 다음 <보기> 중 옳은 것만을 있는 대로 고른 것은? (단, $i=\\sqrt{-1}$) [5.1점]\n<보기>\nㄱ. $\\sqrt{x}\\sqrt{y}=-\\sqrt{xy}$이면 $x<0$, $y<0$이다.\nㄴ. $x<0<y$일 때, $\\dfrac{\\sqrt{x-y}}{\\sqrt{y-x}}+\\dfrac{\\sqrt{x}}{\\sqrt{-x}}=2i$이다.\nㄷ. $\\dfrac{\\sqrt{y}}{\\sqrt{x}}=-\\sqrt{\\dfrac{y}{x}}$이면 $\\sqrt{x}\\sqrt{x}+\\sqrt{y}$의 켤레복소수는 $x+\\sqrt{y}$이다.",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "⑤",
    "solution": "ㄱ. $x\\ne 0$, $y\\ne 0$이고 $\\sqrt{x}\\sqrt{y}=-\\sqrt{xy}$가 성립하려면 $x<0$, $y<0$이어야 하므로 참이다.\nㄴ. $x<0<y$이므로 $x-y<0$, $y-x>0$, $-x>0$이다.\n$\\dfrac{\\sqrt{x-y}}{\\sqrt{y-x}}+\\dfrac{\\sqrt{x}}{\\sqrt{-x}}=\\dfrac{\\sqrt{y-x}\\,i}{\\sqrt{y-x}}+\\dfrac{\\sqrt{-x}\\,i}{\\sqrt{-x}}=i+i=2i$이므로 참이다.\nㄷ. $\\dfrac{\\sqrt{y}}{\\sqrt{x}}=-\\sqrt{\\dfrac{y}{x}}$이고 $x, y\\ne 0$이므로 $x<0$, $y>0$이다.\n이때 $\\sqrt{x}=\\sqrt{-x}\\,i$이므로 $\\sqrt{x}\\sqrt{x}=(\\sqrt{-x}\\,i)^2=-(-x)=x$이고, $\\sqrt{y}$는 실수이다.\n따라서 $\\sqrt{x}\\sqrt{x}+\\sqrt{y}=x+\\sqrt{y}$는 실수이므로 그 켤레복소수는 $x+\\sqrt{y}$이다. (참)\n그러므로 옳은 것은 ㄱ, ㄴ, ㄷ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "음수의 제곱근과 켤레복소수 진위 판별 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "부호 조건과 근호 계산으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수의 제곱근 연산 조건과 복소수 근호 식의 켤레복소수를 정밀하게 판별하는 문항이다.",
    "level": "상",
    "primaryMethod": "$\\sqrt{x}\\sqrt{y}=-\\sqrt{xy}$와 $\\dfrac{\\sqrt{y}}{\\sqrt{x}}=-\\sqrt{\\dfrac{y}{x}}$의 부호 조건을 적용해 각 보기를 계산한다.",
    "decisiveStep": "ㄷ에서 $x<0$, $y>0$일 때 $\\sqrt{x}\\sqrt{x}=x$이고 $\\sqrt{y}$가 양의 실수이므로 켤레복소수는 자기 자신 $x+\\sqrt{y}$이다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "복소수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
      "templateKey": "TPL_H1_COMPLEX_REAL_IMAG_CONSTRAINT",
      "why": "$\\sqrt{x}\\sqrt{y}=-\\sqrt{xy}$와 $\\dfrac{\\sqrt{y}}{\\sqrt{x}}=-\\sqrt{\\dfrac{y}{x}}$의 부호 조건을 적용해 각 보기를 계산한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONZERO"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "21_매산여고_1학기_중간_고1_유사2_Q06",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "$0$이 아닌 두 실수 $x$, $y$에 대하여"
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
            "term": "허수단위",
            "src": "solution",
            "quote": "$\\sqrt{x}=\\sqrt{-x}\\,i$이므로",
            "evidenceType": "IMPLIED",
            "justification": "음수의 제곱근을 허수단위 i로 바꿔 계산함"
          }
        ],
        "condition": [
          {
            "term": "켤레복소수",
            "src": "stem",
            "quote": "켤레복소수는 $x+\\sqrt{y}$이다."
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
    "templateKey": "TPL_H1_COMPLEX_CONDITION_EQUATION_SIGN",
    "rpmPrimaryRecordId": "H1-RPM-026",
    "subUnit": "복소수의 계산",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "복소수",
    "standardUnitOrder": 4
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
    "content": "$x$에 대한 이차식 $a(x^2+1)+2cx+b(x^2-1)$이 완전제곱식일 때, $a$, $b$, $c$를 세 변의 길이로 하는 삼각형의 넓이는? (단, $a$, $b$, $c$는 양수이다.) [4.2점]",
    "choices": [
      "$\\dfrac{1}{2}ab$",
      "$\\dfrac{1}{2}ac$",
      "$bc$",
      "$ab$",
      "$\\dfrac{1}{2}bc$"
    ],
    "answer": "⑤",
    "solution": "주어진 식을 $x$에 대하여 내림차순으로 정리하면 $(a+b)x^2+2cx+(a-b)$이다.\n완전제곱식이므로 이차방정식 $(a+b)x^2+2cx+(a-b)=0$의 판별식 $\\dfrac{D}{4}=c^2-(a+b)(a-b)=0$이다.\n즉 $c^2-a^2+b^2=0 \\implies a^2=b^2+c^2$이므로 빗변의 길이가 $a$인 직각삼각형이다.\n따라서 삼각형의 넓이는 $\\dfrac{1}{2}bc$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "완전제곱식 조건과 직각삼각형 넓이를 결합한 순수 대수 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식과 피타고라스 정리로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "문자가 포함된 이차식의 완전제곱식 조건에서 피타고라스 정리를 도출해 삼각형 넓이를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$x$에 대해 내림차순 정리한 $(a+b)x^2+2cx+(a-b)$의 판별식 $D/4=0$을 세운다.",
    "decisiveStep": "$c^2-(a^2-b^2)=0 \\implies a^2=b^2+c^2$이므로 $a$가 빗변인 직각삼각형의 넓이는 $\\dfrac{1}{2}bc$이다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 근",
      "l4": "판별식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
      "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE",
      "why": "$x$에 대해 내림차순 정리한 $(a+b)x^2+2cx+(a-b)$의 판별식 $D/4=0$을 세운다."
    },
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "21_매산여고_1학기_중간_고1_유사2_Q07",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차식",
            "src": "stem",
            "quote": "$x$에 대한 이차식 $a(x^2+1)+2cx+b(x^2-1)$이"
          }
        ],
        "goal": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "삼각형의 넓이는?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $\\dfrac{D}{4}=c^2-(a+b)(a-b)=0$이다.",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "직각삼각형",
            "src": "solution",
            "quote": "빗변의 길이가 $a$인 직각삼각형이다.",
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
    "rpmPrimaryRecordId": "H1-RPM-028",
    "subUnit": "판별식과 근의 조건",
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
    "points": 3.7,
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
    "content": "이차방정식 $x^2+5x-2=0$의 두 근을 $\\alpha$, $\\beta$라 할 때, $(\\alpha-1)(\\beta-1)$의 값은? [3.7점]",
    "choices": [
      "$2$",
      "$4$",
      "$6$",
      "$8$",
      "$10$"
    ],
    "answer": "②",
    "solution": "근과 계수의 관계에 의해 $\\alpha+\\beta=-5$, $\\alpha\\beta=-2$이다.\n따라서 $(\\alpha-1)(\\beta-1)=\\alpha\\beta-(\\alpha+\\beta)+1=-2-(-5)+1=4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "전개와 대입만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식의 근과 계수의 관계를 이용해 대칭식 $(\\alpha-1)(\\beta-1)$의 값을 구하는 문항이다.",
    "level": "하",
    "primaryMethod": "$\\alpha+\\beta=-5$, $\\alpha\\beta=-2$를 전개식 $\\alpha\\beta-(\\alpha+\\beta)+1$에 대입한다.",
    "decisiveStep": "$-2-(-5)+1=4$를 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근의 합·곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE",
      "why": "$\\alpha+\\beta=-5$, $\\alpha\\beta=-2$를 전개식 $\\alpha\\beta-(\\alpha+\\beta)+1$에 대입한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_매산여고_1학기_중간_고1_유사2_Q08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2+5x-2=0$의 두 근을 $\\alpha$, $\\beta$라 할 때,"
          }
        ],
        "goal": [
          {
            "term": "곱",
            "src": "stem",
            "quote": "$(\\alpha-1)(\\beta-1)$의 값은?"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계에 의해 $\\alpha+\\beta=-5$, $\\alpha\\beta=-2$이다.",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "합",
            "src": "solution",
            "quote": "$(\\alpha-1)(\\beta-1)=\\alpha\\beta-(\\alpha+\\beta)+1",
            "evidenceType": "IMPLIED",
            "justification": "전개하여 두 근의 곱과 합으로 표현함"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE",
    "rpmPrimaryRecordId": "H1-RPM-029",
    "subUnit": "근과 계수의 관계",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "이차방정식의 근과 계수",
    "standardUnitOrder": 6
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
    "content": "이차방정식 $x^2-4x+3k-2=0$이 서로 다른 두 실근을 갖도록 하는 자연수 $k$의 개수를 $M$, 이차방정식 $2x^2-2x+k-3=0$이 서로 다른 두 허근을 갖도록 하는 정수 $k$의 최솟값을 $m$이라 할 때, $Mm$의 값은? [4.9점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "②",
    "solution": "$x^2-4x+3k-2=0$이 서로 다른 두 실근을 가지므로 $\\dfrac{D_1}{4}=(-2)^2-(3k-2)=6-3k>0 \\implies k<2$이다.\n자연수 $k$는 $1$뿐이므로 $M=1$이다.\n$2x^2-2x+k-3=0$이 서로 다른 두 허근을 가지므로 $\\dfrac{D_2}{4}=(-1)^2-2(k-3)=7-2k<0 \\implies k>\\dfrac{7}{2}$이다.\n정수 $k$의 최솟값은 $m=4$이다.\n따라서 $Mm=1\\cdot 4=4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 이차방정식의 판별식 부등식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 부등식 풀이로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 이차방정식의 실근·허근 판별식 부등식을 풀어 자연수 개수와 최소 정수를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "첫 방정식의 $D/4>0$에서 자연수 $k$의 개수 $M$을, 둘째 방정식의 $D/4<0$에서 최소 정수 $m$을 구한다.",
    "decisiveStep": "$k<2$에서 $M=1$, $k>\\dfrac{7}{2}$에서 $m=4$이므로 $Mm=4$이다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 근",
      "l4": "판별식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
      "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE",
      "why": "첫 방정식의 $D/4>0$에서 자연수 $k$의 개수 $M$을, 둘째 방정식의 $D/4<0$에서 최소 정수 $m$을 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER",
      "COND_INTEGER"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "21_매산여고_1학기_중간_고1_유사2_Q09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2-4x+3k-2=0$이"
          }
        ],
        "goal": [
          {
            "term": "곱",
            "src": "stem",
            "quote": "$Mm$의 값은?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "$\\dfrac{D_1}{4}=(-2)^2-(3k-2)=6-3k>0",
            "evidenceType": "IMPLIED",
            "justification": "서로 다른 두 실근과 허근 조건에 판별식을 각각 적용함"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "자연수 $k$의 개수를 $M$,"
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
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.1,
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
    "content": "이차방정식 $x^2+ax+12=0$의 두 근의 차가 $4$이고 두 근이 모두 양수일 때, 실수 $a$의 값은? [4.1점]",
    "choices": [
      "$-12$",
      "$-10$",
      "$-9$",
      "$-8$",
      "$8$"
    ],
    "answer": "④",
    "solution": "두 근을 $\\alpha$, $\\beta$라 하면 $\\alpha+\\beta=-a$, $\\alpha\\beta=12$이고 $|\\alpha-\\beta|=4$이다.\n$(\\alpha+\\beta)^2=(\\alpha-\\beta)^2+4\\alpha\\beta=4^2+4\\cdot 12=64$이다.\n두 근이 모두 양수이므로 $\\alpha+\\beta>0$, 즉 $-a=8$에서 $a=-8$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계와 곱셈공식 변형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형과 부호 판별로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 근의 차와 부호 조건을 곱셈공식 변형에 적용해 미정계수의 부호까지 결정하는 문항이다.",
    "level": "중",
    "primaryMethod": "$(\\alpha+\\beta)^2=(\\alpha-\\beta)^2+4\\alpha\\beta$로 두 근의 합을 구하고 두 근이 모두 양수인 조건으로 부호를 정한다.",
    "decisiveStep": "$(\\alpha+\\beta)^2=16+48=64$이고 $\\alpha+\\beta>0$이므로 $-a=8 \\implies a=-8$이다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근의 합·곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE",
      "why": "$(\\alpha+\\beta)^2=(\\alpha-\\beta)^2+4\\alpha\\beta$로 두 근의 합을 구하고 두 근이 모두 양수인 조건으로 부호를 정한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_매산여고_1학기_중간_고1_유사2_Q10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2+ax+12=0$의"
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
            "term": "곱셈공식",
            "src": "solution",
            "quote": "$(\\alpha+\\beta)^2=(\\alpha-\\beta)^2+4\\alpha\\beta=4^2+4\\cdot 12=64$이다.",
            "evidenceType": "IMPLIED",
            "justification": "두 근의 합과 차의 제곱 관계식을 적용함"
          }
        ],
        "condition": [
          {
            "term": "차",
            "src": "stem",
            "quote": "두 근의 차가 $4$이고"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE",
    "rpmPrimaryRecordId": "H1-RPM-029",
    "subUnit": "근과 계수의 관계",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "이차방정식의 근과 계수",
    "standardUnitOrder": 6
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 3.4,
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
    "content": "이차함수 $y=x^2-4x+k+1$의 그래프가 $x$축과 만나지 않도록 하는 상수 $k$의 값의 범위는? [3.4점]",
    "choices": [
      "$k<3$",
      "$k\\le 3$",
      "$k>3$",
      "$k\\ge 3$",
      "$k=3$"
    ],
    "answer": "③",
    "solution": "이차방정식 $x^2-4x+k+1=0$이 실근을 갖지 않아야 하므로\n판별식 $\\dfrac{D}{4}=(-2)^2-(k+1)=3-k<0 \\implies k>3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수와 $x$축의 위치관계 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 부등식으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수의 그래프가 $x$축과 만나지 않을 조건을 판별식으로 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$x^2-4x+k+1=0$의 판별식 $D/4<0$을 푼다.",
    "decisiveStep": "$4-(k+1)<0 \\implies k>3$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "그래프와 근",
      "l4": "x축과의 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY",
      "why": "$x^2-4x+k+1=0$의 판별식 $D/4<0$을 푼다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_매산여고_1학기_중간_고1_유사2_Q11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2-4x+k+1$의 그래프가"
          }
        ],
        "goal": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "상수 $k$의 값의 범위는?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $\\dfrac{D}{4}=(-2)^2-(k+1)=3-k<0",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "상수 $k$의"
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
    "rpmPrimaryRecordId": "H1-RPM-033",
    "subUnit": "이차방정식과 이차함수의 관계",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "이차방정식",
    "standardUnitOrder": 5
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
    "standardUnitKey": "H15-SA-03",
    "subUnitKey": "H15-SA-03-FACTORIZATION",
    "conceptClusterKey": "H15-SA-03-FACTORIZATION",
    "category": "인수분해 > 인수분해의 활용",
    "tags": [
      "인수분해",
      "인수분해의 활용",
      "조건식"
    ],
    "content": "삼각형의 세 변의 길이 $a$, $b$, $c$에 대하여 $a^3-a^2b+ac^2-bc^2=0$이 성립할 때, 이 삼각형은 어떤 삼각형인가? [4.4점]",
    "choices": [
      "정삼각형",
      "$a=c$인 이등변삼각형",
      "$a=b$인 이등변삼각형",
      "빗변의 길이가 $a$인 직각삼각형",
      "빗변의 길이가 $c$인 직각삼각형"
    ],
    "answer": "③",
    "solution": "주어진 식을 인수분해하면 $a^2(a-b)+c^2(a-b)=(a-b)(a^2+c^2)=0$이다.\n$a$, $c$는 삼각형의 변의 길이로 양수이므로 $a^2+c^2>0$이다.\n따라서 $a-b=0 \\implies a=b$인 이등변삼각형이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 인수분해를 이용한 삼각형 판별 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "공통인수 묶기로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각형의 세 변 관계식을 인수분해해 삼각형의 모양을 판별하는 문항이다.",
    "level": "중",
    "primaryMethod": "주어진 식을 공통인수 $(a-b)$로 묶어 $(a-b)(a^2+c^2)=0$으로 인수분해한다.",
    "decisiveStep": "$a^2+c^2>0$이므로 $a=b$인 이등변삼각형임을 판정한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해의 활용",
      "l4": "조건식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_APPLICATION",
      "why": "주어진 식을 공통인수 $(a-b)$로 묶어 $(a-b)(a^2+c^2)=0$으로 인수분해한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_매산여고_1학기_중간_고1_유사2_Q12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "등식",
            "src": "stem",
            "quote": "$a^3-a^2b+ac^2-bc^2=0$이 성립할 때,"
          }
        ],
        "goal": [
          {
            "term": "판정",
            "src": "stem",
            "quote": "이 삼각형은 어떤 삼각형인가?"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "주어진 식을 인수분해하면 $a^2(a-b)+c^2(a-b)=(a-b)(a^2+c^2)=0$이다.",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "인수",
            "src": "solution",
            "quote": "=(a-b)(a^2+c^2)=0$이다.",
            "evidenceType": "IMPLIED",
            "justification": "공통인수 (a-b)로 묶어 양수 조건과 결합함"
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
    "rpmPrimaryRecordId": "H1-RPM-020",
    "subUnit": "인수분해",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "인수분해",
    "standardUnitOrder": 3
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
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "이차방정식과 이차함수 > 직선과 포물선",
    "tags": [
      "이차방정식과 이차함수",
      "직선과 포물선",
      "교점 개수"
    ],
    "content": "실수 $a$, $b$, $c$에 대하여 이차함수 $y=x^2+ax+1$의 그래프와 직선 $y=bx+c$가 만나는 두 점을 $P$, $Q$라 하자. 직선 $y=bx+c$가 두 점 $(0, 3)$, $(2, 7)$을 지나고 두 점 $P$, $Q$의 $x$좌표의 합이 $5$일 때, $a+b+c$의 값은? [4.2점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "②",
    "solution": "직선 $y=bx+c$가 두 점 $(0, 3)$, $(2, 7)$을 지나므로 $c=3$, $b=\\dfrac{7-3}{2-0}=2$이다.\n포물선과 직선의 교점의 $x$좌표는 $x^2+ax+1=2x+3 \\implies x^2+(a-2)x-2=0$의 두 근이다.\n근과 계수의 관계에 의해 두 교점의 $x$좌표의 합은 $-(a-2)=5$이므로 $a=-3$이다.\n따라서 $a+b+c=-3+2+3=2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "직선 방정식과 포물선 교점의 근과 계수의 관계 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "기울기 계산과 근과 계수의 관계로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 점을 지나는 직선의 방정식을 먼저 세운 뒤 포물선과의 교점 $x$좌표 합으로 미정계수를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "두 점 $(0, 3)$, $(2, 7)$로 $b=2$, $c=3$을 구한 뒤 $x^2+(a-2)x-2=0$에서 근과 계수의 관계를 쓴다.",
    "decisiveStep": "$2-a=5 \\implies a=-3$을 구해 $a+b+c=-3+2+3=2$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "교점 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "두 점 $(0, 3)$, $(2, 7)$로 $b=2$, $c=3$을 구한 뒤 $x^2+(a-2)x-2=0$에서 근과 계수의 관계를 쓴다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "21_매산여고_1학기_중간_고1_유사2_Q13",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2+ax+1$의 그래프와 직선 $y=bx+c$가"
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
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계에 의해 두 교점의 $x$좌표의 합은 $-(a-2)=5$이므로",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "교점",
            "src": "solution",
            "quote": "포물선과 직선의 교점의 $x$좌표는",
            "evidenceType": "IMPLIED",
            "justification": "직선과 포물선의 연립방정식 두 근이 교점의 x좌표임"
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
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "category": "이차방정식과 이차함수 > 최대·최소",
    "tags": [
      "이차방정식과 이차함수",
      "최대·최소",
      "조건식 활용"
    ],
    "content": "길이가 $8\\text{ cm}$인 막대 $12$개를 빈틈없이 연결하여 만들 수 있는 직사각형의 넓이의 최댓값은? (단, 막대의 모양은 변형할 수 없고, 막대의 두께는 생각하지 않는다.) [4.1점]",
    "choices": [
      "$384\\text{ cm}^2$",
      "$448\\text{ cm}^2$",
      "$512\\text{ cm}^2$",
      "$576\\text{ cm}^2$",
      "$640\\text{ cm}^2$"
    ],
    "answer": "④",
    "solution": "가로의 막대 개수를 $m$, 세로의 막대 개수를 $n$ ($m$, $n$은 자연수)이라 하면 $2(m+n)=12 \\implies m+n=6$이다.\n직사각형의 넓이 $S$는\n$S=(8m)(8n)=64m(6-m)=-64m^2+384m=-64(m-3)^2+576$이다.\n$m=3$, $n=3$일 때 자연수 조건을 만족하므로 넓이의 최댓값은 $576\\text{ cm}^2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "막대 개수로 직사각형 넓이 최댓값을 구하는 순수 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수 완전제곱식 정리로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일정한 길이의 막대 개수로 만든 직사각형의 넓이 최댓값을 이차함수로 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "가로와 세로의 막대 개수를 $m$, $n$으로 두어 $m+n=6$일 때 $64mn$의 최댓값을 구한다.",
    "decisiveStep": "$S=64m(6-m)=-64(m-3)^2+576$에서 $m=3$일 때 최댓값 $576$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "조건식 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_MODEL",
      "why": "가로와 세로의 막대 개수를 $m$, $n$으로 두어 $m+n=6$일 때 $64mn$의 최댓값을 구한다."
    },
    "crossConceptKeys": [
      "CC_COMPLETE_SQUARE"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "21_매산여고_1학기_중간_고1_유사2_Q14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "직사각형",
            "src": "stem",
            "quote": "만들 수 있는 직사각형의 넓이의 최댓값은?"
          }
        ],
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "직사각형의 넓이의 최댓값은?"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "=-64(m-3)^2+576$이다.",
            "evidenceType": "IMPLIED",
            "justification": "넓이를 m에 대한 이차함수로 나타내 완전제곱식으로 변형함"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "solution",
            "quote": "($m$, $n$은 자연수)이라 하면",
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
    "rpmPrimaryRecordId": "H1-RPM-038",
    "subUnit": "이차함수의 활용",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "이차함수",
    "standardUnitOrder": 13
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
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H15-SA-07-HIGHER_EQUATION",
    "category": "여러 가지 방정식 > 삼차·사차방정식",
    "tags": [
      "여러 가지 방정식",
      "삼차·사차방정식",
      "치환형"
    ],
    "content": "방정식 $x^2-x+1=0$의 한 허근을 $\\omega$라 할 때, $1+2\\omega+3\\omega^2+4\\omega^3+5\\omega^4+6\\omega^5+7\\omega^6=a+b\\omega$를 만족시키는 두 실수 $a$, $b$에 대하여 $a+b$의 값은? [4.9점]",
    "choices": [
      "$-1$",
      "$0$",
      "$1$",
      "$2$",
      "$3$"
    ],
    "answer": "③",
    "solution": "$\\omega^2-\\omega+1=0$의 양변에 $\\omega+1$을 곱하면 $\\omega^3+1=0 \\implies \\omega^3=-1$이다.\n따라서 $\\omega^4=-\\omega$, $\\omega^5=-\\omega^2$, $\\omega^6=1$이고 $\\omega^2=\\omega-1$이다.\n주어진 식은\n$1+2\\omega+3\\omega^2-4-5\\omega-6\\omega^2+7=4-3\\omega-3\\omega^2=4-3\\omega-3(\\omega-1)=7-6\\omega$이다.\n두 실수 $a$, $b$에 대하여 $a=7$, $b=-6$이므로 $a+b=7+(-6)=1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "허근 $\\omega$의 성질을 이용한 다항식 차수 내림 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "주기성과 이차관계식 대입으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x^2-x+1=0$의 허근 $\\omega$의 부호 교대 주기 $\\omega^3=-1$을 이용해 다항식을 일차식으로 정리하는 문항이다.",
    "level": "상",
    "primaryMethod": "$\\omega^3=-1$, $\\omega^2=\\omega-1$을 대입해 $1+2\\omega+\\cdots+7\\omega^6$을 $a+b\\omega$ 꼴로 줄인다.",
    "decisiveStep": "$4-3\\omega-3\\omega^2=4-3\\omega-3(\\omega-1)=7-6\\omega$에서 $a+b=1$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차·사차방정식",
      "l4": "치환형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
      "templateKey": "TPL_H1_HIGHER_SUBSTITUTION_REDUCTION",
      "why": "$\\omega^3=-1$, $\\omega^2=\\omega-1$을 대입해 $1+2\\omega+\\cdots+7\\omega^6$을 $a+b\\omega$ 꼴로 줄인다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "21_매산여고_1학기_중간_고1_유사2_Q15",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "허근",
            "src": "stem",
            "quote": "방정식 $x^2-x+1=0$의 한 허근을 $\\omega$라 할 때,"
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
            "quote": "$\\omega^3+1=0",
            "evidenceType": "IMPLIED",
            "justification": "세제곱이 -1인 성질로 3차 이상의 항을 줄임"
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
    "templateKey": "TPL_H1_COMPLEX_ROOT_OF_UNITY_PERIOD",
    "rpmPrimaryRecordId": "H1-RPM-025",
    "subUnit": "복소수의 계산",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "복소수",
    "standardUnitOrder": 4
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 3.7,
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
    "content": "$-1\\le x\\le 3$일 때, 이차함수 $f(x)=x^2-2x+k$의 최댓값과 최솟값의 합이 $10$이다. 이때 실수 $k$의 값은? [3.7점]",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "⑤",
    "solution": "$f(x)=(x-1)^2+k-1$이고 대칭축 $x=1$이 구간 $-1\\le x\\le 3$에 포함된다.\n따라서 $x=1$일 때 최솟값 $k-1$, $x=-1$ 또는 $x=3$일 때 최댓값 $k+3$을 갖는다.\n최댓값과 최솟값의 합이 $10$이므로 $(k+3)+(k-1)=2k+2=10 \\implies k=4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제한 구간 이차함수의 최대·최소 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "표준형 정리와 경계 비교로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제한된 구간에서 아래로 볼록한 이차함수의 최댓값과 최솟값의 합 조건으로 상수를 구하는 문항이다.",
    "level": "하",
    "primaryMethod": "$f(x)=(x-1)^2+k-1$에서 꼭짓점 $x=1$과 양 끝점 $x=-1, 3$의 값을 구한다.",
    "decisiveStep": "$(k+3)+(k-1)=10 \\implies 2k+2=10$에서 $k=4$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "$f(x)=(x-1)^2+k-1$에서 꼭짓점 $x=1$과 양 끝점 $x=-1, 3$의 값을 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_매산여고_1학기_중간_고1_유사2_Q16",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $f(x)=x^2-2x+k$의"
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
            "term": "완전제곱식",
            "src": "solution",
            "quote": "$f(x)=(x-1)^2+k-1$이고",
            "evidenceType": "IMPLIED",
            "justification": "완전제곱식으로 변형해 꼭짓점 위치를 확인함"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "$-1\\le x\\le 3$일 때,"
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
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.3,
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
    "content": "사차방정식 $x^4-3x^2-14x-12=0$은 두 개의 실근과 두 개의 허근을 갖는다. 두 실근의 곱을 $a$, 두 허근의 합을 $b$라 할 때, $a+b$의 값은? [4.3점]",
    "choices": [
      "$-7$",
      "$-6$",
      "$-5$",
      "$-4$",
      "$-3$"
    ],
    "answer": "③",
    "solution": "$P(x)=x^4-3x^2-14x-12$라 하면 $P(-1)=1-3+14-12=0$, $P(3)=81-27-42-12=0$이다.\n조립제법으로 인수분해하면 $(x+1)(x-3)(x^2+2x+4)=(x^2-2x-3)(x^2+2x+4)=0$이다.\n$x^2-2x-3=0$은 판별식 $D_1/4=1+3=4>0$이므로 두 실근을 갖고 그 곱은 $a=-3$이다.\n$x^2+2x+4=0$은 판별식 $D_2/4=1-4=-3<0$이므로 두 허근을 갖고 그 합은 $b=-2$이다.\n따라서 $a+b=-3+(-2)=-5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "사차방정식의 인수분해와 근과 계수의 관계 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "조립제법과 판별식 확인으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사차방정식을 조립제법으로 인수분해한 뒤 실근의 곱과 허근의 합을 각각 구하는 문항이다.",
    "level": "상",
    "primaryMethod": "상수항의 약수를 대입해 $x=-1$, $x=3$이 근임을 찾고 조립제법으로 이차 인수를 구한다.",
    "decisiveStep": "$(x^2-2x-3)(x^2+2x+4)=0$에서 실근의 곱 $a=-3$, 허근의 합 $b=-2$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차·사차방정식",
      "l4": "인수분해형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
      "templateKey": "TPL_H1_HIGHER_FACTOR_ROOT",
      "why": "상수항의 약수를 대입해 $x=-1$, $x=3$이 근임을 찾고 조립제법으로 이차 인수를 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "21_매산여고_1학기_중간_고1_유사2_Q17",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "사차방정식",
            "src": "stem",
            "quote": "사차방정식 $x^4-3x^2-14x-12=0$은"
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
            "quote": "조립제법으로 인수분해하면 $(x+1)(x-3)(x^2+2x+4)=(x^2-2x-3)(x^2+2x+4)=0$이다.",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "그 곱은 $a=-3$이다.",
            "evidenceType": "IMPLIED",
            "justification": "이차방정식의 근과 계수의 관계로 실근의 곱과 허근의 합을 구함"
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
    "rpmPrimaryRecordId": "H1-RPM-039",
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
    "points": 4,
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
    "content": "$\\left(\\dfrac{1-i}{1+i}\\right)^{2022}+\\left(\\dfrac{1+i}{1-i}\\right)^{2023}$을 간단히 하고, 그 과정을 서술하시오. (단, $i=\\sqrt{-1}$) [4점]",
    "choices": [],
    "answer": "$-1-i$",
    "solution": "$\\dfrac{1-i}{1+i}=\\dfrac{(1-i)^2}{2}=-i$, $\\dfrac{1+i}{1-i}=\\dfrac{(1+i)^2}{2}=i$이다.\n$2022=4\\times 505+2$, $2023=4\\times 505+3$이므로\n$(-i)^{2022}+i^{2023}=(-i)^2+i^3=-1-i$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "허수단위의 주기성을 적용하는 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "실수화와 주기 계산으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복소수 분수식을 실수화한 뒤 $i$의 거듭제곱 주기를 적용해 두 항의 합을 구하는 서술형 문항이다.",
    "level": "하",
    "primaryMethod": "$\\dfrac{1-i}{1+i}=-i$, $\\dfrac{1+i}{1-i}=i$로 고친 뒤 지수를 $4$로 나눈 나머지를 구한다.",
    "decisiveStep": "$(-i)^{2022}+i^{2023}=i^2+i^3=-1-i$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "주기성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
      "templateKey": "TPL_H1_COMPLEX_I_PERIOD",
      "why": "$\\dfrac{1-i}{1+i}=-i$, $\\dfrac{1+i}{1-i}=i$로 고친 뒤 지수를 $4$로 나눈 나머지를 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "21_매산여고_1학기_중간_고1_유사2_Q18",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "$\\left(\\dfrac{1-i}{1+i}\\right)^{2022}+\\left(\\dfrac{1+i}{1-i}\\right)^{2023}$을"
          }
        ],
        "goal": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "간단히 하고,"
          }
        ],
        "method": [
          {
            "term": "켤레복소수",
            "src": "solution",
            "quote": "$\\dfrac{1-i}{1+i}=\\dfrac{(1-i)^2}{2}=-i$,",
            "evidenceType": "IMPLIED",
            "justification": "분모의 켤레복소수를 곱해 분모를 실수화함"
          }
        ],
        "condition": [
          {
            "term": "주기",
            "src": "solution",
            "quote": "$2022=4\\times 505+2$,",
            "evidenceType": "IMPLIED",
            "justification": "i의 거듭제곱 주기 4를 적용함"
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
    "rpmPrimaryRecordId": "H1-RPM-025",
    "subUnit": "복소수의 계산",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "복소수",
    "standardUnitOrder": 4
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 4,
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
    "content": "$\\dfrac{(2024+\\sqrt{2022})^3+(2024-\\sqrt{2022})^3}{2024}$의 값을 $N$이라 할 때, 자연수 $N$의 일의 자리 숫자를 구하고, 그 과정을 서술하시오. [4점]",
    "choices": [],
    "answer": "$4$",
    "solution": "$a=2024$, $b=\\sqrt{2022}$라 하면\n$(a+b)^3+(a-b)^3=(a^3+3a^2b+3ab^2+b^3)+(a^3-3a^2b+3ab^2-b^3)=2a^3+6ab^2=2a(a^2+3b^2)$이다.\n따라서 $N=\\dfrac{2a(a^2+3b^2)}{a}=2(a^2+3b^2)=2(2024^2+3\\cdot 2022)$이다.\n$2024^2$의 일의 자리 숫자는 $4^2=16$에서 $6$이고, $3\\cdot 2022$의 일의 자리 숫자는 $3\\cdot 2=6$이다.\n그러므로 $2\\times(6+6)=24$에서 자연수 $N$의 일의 자리 숫자는 $4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈공식을 활용한 수의 계산 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "치환과 일의 자리 계산으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "큰 수의 세제곱 합을 문자 치환과 곱셈공식으로 정리한 뒤 일의 자리 숫자를 구하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$a=2024$, $b=\\sqrt{2022}$로 치환해 $\\dfrac{(a+b)^3+(a-b)^3}{a}=2(a^2+3b^2)$로 정리한다.",
    "decisiveStep": "$2(2024^2+3\\cdot 2022)$의 일의 자리 숫자가 $2(6+6)=24$의 일의 자리인 $4$임을 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
      "templateKey": "TPL_H1_FORMULA_SYMMETRIC",
      "why": "$a=2024$, $b=\\sqrt{2022}$로 치환해 $\\dfrac{(a+b)^3+(a-b)^3}{a}=2(a^2+3b^2)$로 정리한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "21_매산여고_1학기_중간_고1_유사2_Q19",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "자연수 $N$의 일의 자리 숫자를 구하고,"
          }
        ],
        "goal": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "자연수 $N$의 일의 자리 숫자를 구하고,"
          }
        ],
        "method": [
          {
            "term": "치환",
            "src": "solution",
            "quote": "$a=2024$, $b=\\sqrt{2022}$라 하면",
            "evidenceType": "IMPLIED",
            "justification": "큰 수를 문자로 치환해 세제곱 합의 공식을 적용함"
          }
        ],
        "condition": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "=2a^3+6ab^2=2a(a^2+3b^2)$이다.",
            "evidenceType": "IMPLIED",
            "justification": "세제곱의 합 전개 공식으로 홀수차 항을 소거함"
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
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 7,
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
    "content": "$x=\\sqrt{5}+2$, $y=\\sqrt{5}-2$일 때, 다음 식의 값을 구하고 풀이 과정을 서술하시오. [7점]\n(1) $x^2+y^2$\n(2) $x^3+y^3$",
    "choices": [],
    "answer": "(1) $18$, (2) $34\\sqrt{5}$",
    "solution": "$x+y=(\\sqrt{5}+2)+(\\sqrt{5}-2)=2\\sqrt{5}$, $xy=(\\sqrt{5}+2)(\\sqrt{5}-2)=5-4=1$이다.\n(1) $x^2+y^2=(x+y)^2-2xy=(2\\sqrt{5})^2-2\\cdot 1=20-2=18$이다.\n(2) $x^3+y^3=(x+y)^3-3xy(x+y)=(2\\sqrt{5})^3-3\\cdot 1\\cdot 2\\sqrt{5}=40\\sqrt{5}-6\\sqrt{5}=34\\sqrt{5}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈공식의 변형 기본 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "합과 곱 대입만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "켤레 무리수의 합과 곱을 먼저 구해 곱셈공식의 변형으로 제곱합과 세제곱합을 구하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$x+y=2\\sqrt{5}$, $xy=1$을 구한 뒤 곱셈공식의 변형에 대입한다.",
    "decisiveStep": "(1) $x^2+y^2=18$, (2) $x^3+y^3=34\\sqrt{5}$를 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
      "templateKey": "TPL_H1_FORMULA_SYMMETRIC",
      "why": "$x+y=2\\sqrt{5}$, $xy=1$을 구한 뒤 곱셈공식의 변형에 대입한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "21_매산여고_1학기_중간_고1_유사2_Q20",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "합",
            "src": "solution",
            "quote": "$x+y=(\\sqrt{5}+2)+(\\sqrt{5}-2)=2\\sqrt{5}$,",
            "evidenceType": "IMPLIED",
            "justification": "두 무리수의 합을 먼저 구함"
          }
        ],
        "goal": [
          {
            "term": "제곱합",
            "src": "stem",
            "quote": "(1) $x^2+y^2$"
          }
        ],
        "method": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "$x^2+y^2=(x+y)^2-2xy=(2\\sqrt{5})^2-2\\cdot 1=20-2=18$이다.",
            "evidenceType": "IMPLIED",
            "justification": "곱셈공식의 변형을 적용함"
          }
        ],
        "condition": [
          {
            "term": "곱",
            "src": "solution",
            "quote": "$xy=(\\sqrt{5}+2)(\\sqrt{5}-2)=5-4=1$이다.",
            "evidenceType": "IMPLIED",
            "justification": "두 무리수의 곱이 1임을 구함"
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
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 7,
    "questionType": "서술형",
    "layoutTag": "stack",
    "wide": true,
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
      "허근"
    ],
    "content": "복소수 $z=(n-5+3i)^2$에 대하여 $z^2$이 음의 실수가 되도록 하는 모든 자연수 $n$의 값을 구하고, 그중 가장 큰 $n$에 대하여 $z$를 한 근으로 갖는 실계수 이차방정식 $x^2+ax+b=0$의 상수 $a$, $b$의 값을 구하시오. (단, $i=\\sqrt{-1}$) [7점]",
    "choices": [],
    "answer": "$n=2, 8$, $a=0$, $b=324$",
    "solution": "$z=(n-5)^2-9+6(n-5)i$이다.\n$z^2$이 음의 실수가 되려면 $z$가 순허수여야 하므로 실수부분이 $0$이고 허수부분은 $0$이 아니어야 한다.\n$(n-5)^2-9=0$에서 $n-5=\\pm 3 \\implies n=8$ 또는 $n=2$이다.\n두 값 모두 $6(n-5)\\ne 0$을 만족시키며 자연수이므로 조건을 만족하는 자연수 $n$은 $2$, $8$이다.\n가장 큰 $n=8$일 때 $z=6(8-5)i=18i$이다.\n계수가 실수이므로 다른 한 근은 $-18i$이고, 근과 계수의 관계에 의해 $a=-(18i-18i)=0$, $b=(18i)(-18i)=324$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순허수 조건과 실계수 이차방정식의 켤레근을 결합한 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 전개와 켤레근 계산으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$z^2<0$ 조건이 $z$가 순허수임을 이용해 자연수 $n$을 구하고, 최댓값일 때 실계수 이차방정식을 결정하는 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "$z$의 실수부분이 $0$이고 허수부분이 $0$이 아님을 이용해 $n$을 구한 뒤 $n=8$일 때 $z=18i$의 켤레근으로 $a, b$를 구한다.",
    "decisiveStep": "$(n-5)^2=9$에서 자연수 $n=2, 8$을 얻고, $n=8$일 때 $z=18i$이므로 $a=0$, $b=324$이다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "복소수 근",
      "l4": "허근"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
      "templateKey": "TPL_H1_COMPLEX_CONJUGATE_ROOT_EQUATION",
      "why": "$z$의 실수부분이 $0$이고 허수부분이 $0$이 아님을 이용해 $n$을 구한 뒤 $n=8$일 때 $z=18i$의 켤레근으로 $a, b$를 구한다."
    },
    "crossConceptKeys": [
      "CC_ROOTS_COEFFICIENTS"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "21_매산여고_1학기_중간_고1_유사2_Q21",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "복소수 $z=(n-5+3i)^2$에 대하여"
          }
        ],
        "goal": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "모든 자연수 $n$의 값을 구하고,"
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
            "term": "켤레복소수",
            "src": "solution",
            "quote": "계수가 실수이므로 다른 한 근은 $-18i$이고,",
            "evidenceType": "IMPLIED",
            "justification": "실계수 방정식의 켤레근 성질을 적용함"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
    "templateKey": "TPL_H1_COMPLEX_CONJUGATE_ROOT_EQUATION",
    "rpmPrimaryRecordId": "H1-RPM-031",
    "subUnit": "복소수와 이차방정식",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "복소수",
    "standardUnitOrder": 4
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 7,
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
      "구간 최대·최소"
    ],
    "content": "이차함수 $y=x^2-6x+5$의 그래프가 $x$축과 만나는 두 점을 $A$, $B$, $y$축과 만나는 점을 $C$라 하자. 점 $P(x, y)$가 점 $A$에서 점 $C$까지 이 그래프 위를 움직일 때, $2x+y+4$의 최댓값과 최솟값의 합을 구하고, 그 과정을 서술하시오. (단, 점 $A$의 $x$좌표는 점 $B$의 $x$좌표보다 작다.) [7점]",
    "choices": [],
    "answer": "$15$",
    "solution": "$y=x^2-6x+5=(x-1)(x-5)$이므로 $x$축과 만나는 두 점은 $A(1, 0)$, $B(5, 0)$이고, $y$축과 만나는 점은 $C(0, 5)$이다.\n점 $P(x, y)$가 점 $A$에서 점 $C$까지 그래프 위를 움직이므로 $0\\le x\\le 1$이고 $y=x^2-6x+5$를 만족시킨다.\n따라서 $2x+y+4=2x+(x^2-6x+5)+4=x^2-4x+9=(x-2)^2+5$이다.\n$0\\le x\\le 1$에서 대칭축 $x=2$가 구간 오른쪽에 있으므로\n$x=0$일 때 최댓값 $9$, $x=1$일 때 최솟값 $6$을 갖는다.\n그러므로 최댓값과 최솟값의 합은 $9+6=15$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "capability": "PARABOLA_INTERCEPTS_PATH_V1",
      "reason": "이차함수 y=x^2-6x+5의 그래프와 x축 교점 A(1,0), B(5,0), y축 교점 C(0,5) 및 호 AC 위의 동점 P(x,y)를 좌표평면에 표시해야 한다.",
      "constructionSpec": "좌표평면에 아래로 볼록한 포물선 y=x^2-6x+5 (꼭짓점 (3,-4), x절편 A(1,0)과 B(5,0), y절편 C(0,5))를 그리고, 점 A와 C 사이의 곡선 위에 점 P(x,y)를 표시한다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "좌표 범위 설정과 이차함수의 최대·최소로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수의 $x$절편과 $y$절편 사이를 움직이는 점의 좌표 범위에서 일차결합식의 최댓값과 최솟값의 합을 구하는 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "점 $A(1, 0)$, $C(0, 5)$로부터 $0\\le x\\le 1$을 구하고 $2x+y+4$를 $x$만의 이차함수로 정리한다.",
    "decisiveStep": "$(x-2)^2+5$ ($0\\le x\\le 1$)에서 $x=0$일 때 최댓값 $9$, $x=1$일 때 최솟값 $6$을 얻어 합은 $15$이다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "점 $A(1, 0)$, $C(0, 5)$로부터 $0\\le x\\le 1$을 구하고 $2x+y+4$를 $x$만의 이차함수로 정리한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "21_매산여고_1학기_중간_고1_유사2_Q22",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2-6x+5$의 그래프가"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$2x+y+4$의 최댓값과 최솟값의 합을 구하고,"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "=x^2-4x+9=(x-2)^2+5$이다.",
            "evidenceType": "IMPLIED",
            "justification": "y를 x의 식으로 대입한 뒤 완전제곱식으로 변형함"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "solution",
            "quote": "$0\\le x\\le 1$에서",
            "evidenceType": "IMPLIED",
            "justification": "점 P가 A(1,0)에서 C(0,5)까지 움직이므로 x의 범위가 [0,1]임"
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
  }
];
