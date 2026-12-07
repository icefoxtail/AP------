window.examTitle = "24_한영고_1학기_중간_고1_유사3";
window.examDisplayTitle = "24 한영고 1학기 중간 고1 유사3";

window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 4,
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
    "content": "두 다항식 $A$, $B$에 대하여 $A+B=2x^2+3xy-y^2$, $A-2B=-x^2-3xy+5y^2$일 때, 다항식 $2A-B=ax^2+bxy+cy^2$이다. 세 상수 $a$, $b$, $c$에 대하여 $a+b+c$의 값은? [4.0점]",
    "choices": [
      "$1$",
      "$3$",
      "$5$",
      "$7$",
      "$9$"
    ],
    "answer": "③",
    "solution": "$(A+B)-(A-2B)=3B=3x^2+6xy-6y^2 \\implies B=x^2+2xy-2y^2$\n$A=(2x^2+3xy-y^2)-(x^2+2xy-2y^2)=x^2+xy+y^2$\n따라서 $2A-B=2(x^2+xy+y^2)-(x^2+2xy-2y^2)=x^2+4y^2$이므로\n$a=1$, $b=0$, $c=4$이고 $a+b+c=1+0+4=5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식의 덧셈과 뺄셈 연립 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "연립 소거 및 동류항 정리만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 다항식의 일차결합 조건식을 연립하여 $A, B$를 구한 뒤 $2A-B$의 계수 합을 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$(A+B)-(A-2B)=3B$에서 $B=x^2+2xy-2y^2$과 $A=x^2+xy+y^2$을 구한다.",
    "decisiveStep": "$2A-B=x^2+4y^2$에서 $a=1, b=0, c=4$를 구해 $a+b+c=5$를 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 덧셈과 뺄셈",
      "l4": "다항식의 덧셈·뺄셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
      "templateKey": "TPL_H1_POLY_OPERATION_DIRECT",
      "why": "$(A+B)-(A-2B)=3B$에서 $B=x^2+2xy-2y^2$과 $A=x^2+xy+y^2$을 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_한영고_1학기_중간_고1_유사3_Q01",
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
            "term": "다항식",
            "src": "stem",
            "quote": "두 다항식 $A$, $B$에 대하여",
            "evidenceType": "IMPLIED",
            "justification": "두 다항식 식을 연립해 A, B를 각각 구함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "두 다항식 $A$, $B$에 대하여"
          }
        ],
        "condition": [
          {
            "term": "계수",
            "src": "solution",
            "quote": "$a=1$, $b=0$, $c=4$이고",
            "evidenceType": "IMPLIED",
            "justification": "정리된 다항식의 각 항의 계수를 비교함"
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
    "points": 4,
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
    "content": "$x-y=3$, $xy=4$일 때, $x^3-y^3$의 값은? [4.0점]",
    "choices": [
      "$39$",
      "$45$",
      "$54$",
      "$63$",
      "$72$"
    ],
    "answer": "④",
    "solution": "$x^3-y^3=(x-y)^3+3xy(x-y)=3^3+3\\cdot 4\\cdot 3=27+36=63$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈공식 변형 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈공식 변형 대입만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 수의 차와 곱이 주어졌을 때 세제곱의 차를 곱셈공식 변형으로 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$x^3-y^3=(x-y)^3+3xy(x-y)$에 $x-y=3, xy=4$를 대입한다.",
    "decisiveStep": "$27+3\\cdot 4\\cdot 3=63$을 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
      "templateKey": "TPL_H1_FORMULA_SYMMETRIC",
      "why": "$x^3-y^3=(x-y)^3+3xy(x-y)$에 $x-y=3, xy=4$를 대입한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_한영고_1학기_중간_고1_유사3_Q02",
      "format": "객관식",
      "slots": {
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
            "quote": "$x^3-y^3=(x-y)^3+3xy(x-y)=3^3+3\\cdot 4\\cdot 3=27+36=63$이다.",
            "evidenceType": "IMPLIED",
            "justification": "세제곱의 차 공식을 변형해 값을 구함"
          }
        ],
        "given": [
          {
            "term": "차",
            "src": "stem",
            "quote": "$x-y=3$, $xy=4$일 때"
          }
        ],
        "condition": [
          {
            "term": "곱",
            "src": "stem",
            "quote": "$x-y=3$, $xy=4$일 때",
            "evidenceType": "IMPLIED",
            "justification": "두 수의 곱 xy=4 조건이 주어짐"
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
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 4,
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
    "content": "복소수 $\\dfrac{(2+i)^2}{1-i}$의 허수부분은? (단, $i=\\sqrt{-1}$이다.) [4.0점]",
    "choices": [
      "$\\dfrac{7}{2}$",
      "$\\dfrac{5}{2}$",
      "$\\dfrac{3}{2}$",
      "$\\dfrac{1}{2}$",
      "$-\\dfrac{1}{2}$"
    ],
    "answer": "①",
    "solution": "$\\dfrac{(2+i)^2}{1-i}=\\dfrac{3+4i}{1-i}=\\dfrac{(3+4i)(1+i)}{(1-i)(1+i)}=\\dfrac{3+7i-4}{2}=-\\dfrac{1}{2}+\\dfrac{7}{2}i$\n따라서 구하는 허수부분은 $\\dfrac{7}{2}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 나눗셈 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "분모 실수화 계산만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복소수의 거듭제곱과 나눗셈을 계산한 뒤 허수부분을 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "분자 $(2+i)^2=3+4i$를 전개하고 분모 $1-i$를 실수화한다.",
    "decisiveStep": "$\\dfrac{-1+7i}{2}$에서 허수부분 $\\dfrac{7}{2}$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 연산",
      "l4": "사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION",
      "why": "분자 $(2+i)^2=3+4i$를 전개하고 분모 $1-i$를 실수화한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_한영고_1학기_중간_고1_유사3_Q03",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "허수부분",
            "src": "stem",
            "quote": "허수부분은?"
          }
        ],
        "method": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "복소수 $\\dfrac{(2+i)^2}{1-i}$의",
            "evidenceType": "IMPLIED",
            "justification": "분자를 전개하고 분모를 실수화하여 a+bi 꼴로 정리함"
          }
        ],
        "given": [
          {
            "term": "허수단위",
            "src": "stem",
            "quote": "$i=\\sqrt{-1}$이다."
          }
        ],
        "condition": [
          {
            "term": "허수부분",
            "src": "stem",
            "quote": "허수부분은?"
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
    "rpmPrimaryRecordId": "H1-RPM-023",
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
    "points": 4,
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
    "content": "등식 $ax(x-2)+b(x-1)(x-2)+cx(x-1)=3x^2-5x+4$가 $x$에 대한 항등식일 때, 세 상수 $a$, $b$, $c$에 대하여 $a+b+c$의 값은? [4.0점]",
    "choices": [
      "$-1$",
      "$1$",
      "$2$",
      "$3$",
      "$5$"
    ],
    "answer": "④",
    "solution": "주어진 항등식의 양변에\n$x=0$을 대입하면 $b(-1)(-2)=4 \\implies 2b=4 \\implies b=2$\n$x=1$을 대입하면 $a(1)(-1)=3-5+4 \\implies -a=2 \\implies a=-2$\n$x=2$를 대입하면 $c(2)(1)=12-10+4 \\implies 2c=6 \\implies c=3$\n따라서 $a+b+c=-2+2+3=3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수치대입법 항등식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "x=0, 1, 2 대입만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "항등식에 $x=0, 1, 2$를 차례로 대입하는 수치대입법으로 세 미정계수의 합을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$x=0, 1, 2$를 대입해 두 항씩 소거하며 $b=2, a=-2, c=3$을 구한다.",
    "decisiveStep": "$a+b+c=-2+2+3=3$을 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "항등식",
      "l4": "수치대입법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
      "templateKey": "TPL_H1_IDENTITY_SPECIAL_VALUE",
      "why": "$x=0, 1, 2$를 대입해 두 항씩 소거하며 $b=2, a=-2, c=3$을 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_한영고_1학기_중간_고1_유사3_Q04",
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
            "term": "수치대입법",
            "src": "solution",
            "quote": "주어진 항등식의 양변에",
            "evidenceType": "IMPLIED",
            "justification": "인수가 0이 되는 x=0, 1, 2를 차례로 대입함"
          }
        ],
        "given": [
          {
            "term": "등식",
            "src": "stem",
            "quote": "등식 $ax(x-2)+b(x-1)(x-2)+cx(x-1)=3x^2-5x+4$가"
          }
        ],
        "condition": [
          {
            "term": "항등식",
            "src": "stem",
            "quote": "$x$에 대한 항등식일 때"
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
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 4,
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
    "content": "다항식 $x^2+xy-6y^2+x+13y-6$이 $(x+ay-2)(x+by+c)$로 인수분해될 때, 세 상수 $a$, $b$, $c$에 대하여 $a-b+c$의 값은? [4.0점]",
    "choices": [
      "$2$",
      "$4$",
      "$6$",
      "$8$",
      "$10$"
    ],
    "answer": "④",
    "solution": "$x$에 대하여 내림차순으로 정리하면\n$x^2+(y+1)x-(6y^2-13y+6)=x^2+(y+1)x-(2y-3)(3y-2)$\n$=(x+3y-2)(x-2y+3)$\n따라서 $a=3$, $b=-2$, $c=3$이므로 $a-b+c=3-(-2)+3=8$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이변수 이차식 인수분해 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "내림차순 정리 및 크로스 인수분해만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이변수 이차식을 한 문자에 대하여 내림차순 정리한 뒤 두 일차식의 곱으로 인수분해해 계수를 결정하는 문항이다.",
    "level": "중",
    "primaryMethod": "$x^2+(y+1)x-(2y-3)(3y-2)=(x+3y-2)(x-2y+3)$으로 인수분해한다.",
    "decisiveStep": "$a=3, b=-2, c=3$을 구해 $a-b+c=8$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "이차식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
      "why": "$x^2+(y+1)x-(2y-3)(3y-2)=(x+3y-2)(x-2y+3)$으로 인수분해한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_한영고_1학기_중간_고1_유사3_Q05",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$a-b+c$의 값은?"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "stem",
            "quote": "$(x+ay-2)(x+by+c)$로 인수분해될 때",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $x^2+xy-6y^2+x+13y-6$이"
          }
        ],
        "condition": [
          {
            "term": "인수분해",
            "src": "stem",
            "quote": "$(x+ay-2)(x+by+c)$로 인수분해될 때"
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
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "이차방정식과 이차함수 > 직선과 포물선",
    "tags": [
      "이차방정식과 이차함수",
      "직선과 포물선",
      "접선 조건"
    ],
    "content": "점 $(1, -2)$를 지나고 이차함수 $y=x^2-2x+3$의 그래프에 접하는 두 직선의 기울기의 곱은? [4.2점]",
    "choices": [
      "$16$",
      "$-4$",
      "$-8$",
      "$-12$",
      "$-16$"
    ],
    "answer": "⑤",
    "solution": "점 $(1, -2)$를 지나고 기울기가 $m$인 직선의 방정식은 $y=m(x-1)-2$이다.\n이차함수의 그래프와 접하므로 방정식\n$x^2-2x+3=mx-m-2 \\implies x^2-(m+2)x+(m+5)=0$\n의 판별식 $D=0$이어야 한다.\n$D=(m+2)^2-4(m+5)=m^2-16=0 \\implies m=\\pm 4$\n따라서 두 직선의 기울기의 곱은 $4\\cdot(-4)=-16$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "포물선 밖의 점에서 그은 접선 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 D=0 계산만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "포물선 밖의 한 점을 지나고 포물선에 접하는 두 직선의 기울기의 곱을 판별식으로 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "접선을 $y=m(x-1)-2$로 두고 $x^2-2x+3=mx-m-2$의 판별식 $D=0$을 푼다.",
    "decisiveStep": "$m^2-16=0$에서 두 기울기 $4, -4$를 구해 곱 $-16$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "접선 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "접선을 $y=m(x-1)-2$로 두고 $x^2-2x+3=mx-m-2$의 판별식 $D=0$을 푼다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_한영고_1학기_중간_고1_유사3_Q06",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "곱",
            "src": "stem",
            "quote": "두 직선의 기울기의 곱은?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D=0$이어야 한다.",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2-2x+3$의 그래프에"
          }
        ],
        "condition": [
          {
            "term": "접함",
            "src": "stem",
            "quote": "접하는 두 직선의"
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
    "subUnit": "이차방정식과 이차함수의 관계",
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
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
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
    "content": "연립방정식 $\\begin{cases} x^2-xy-2y^2=0 \\\\ x^2+y^2=25 \\end{cases}$를 만족시키는 두 실수 $x$, $y$에 대하여 $2x-y$의 최댓값은? [4.2점]",
    "choices": [
      "$\\dfrac{15\\sqrt{2}}{2}$",
      "$10$",
      "$5\\sqrt{2}$",
      "$3\\sqrt{5}$",
      "$\\dfrac{5\\sqrt{2}}{2}$"
    ],
    "answer": "①",
    "solution": "$x^2-xy-2y^2=(x-2y)(x+y)=0$이므로 $x=2y$ 또는 $x=-y$이다.\n1) $x=2y$일 때: $4y^2+y^2=25 \\implies y=\\pm\\sqrt{5}$\n이때 $2x-y=3y=\\pm 3\\sqrt{5}$이다.\n2) $x=-y$일 때: $y^2+y^2=25 \\implies y=\\pm\\dfrac{5\\sqrt{2}}{2}$\n이때 $2x-y=-3y=\\mp\\dfrac{15\\sqrt{2}}{2}$이다.\n$(3\\sqrt{5})^2=45<\\left(\\dfrac{15\\sqrt{2}}{2}\\right)^2=\\dfrac{225}{2}$이므로 최댓값은 $\\dfrac{15\\sqrt{2}}{2}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연립이차방정식과 최댓값 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해 후 대입 비교만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인수분해되는 이차식과 원의 방정식 꼴의 연립이차방정식을 풀어 일차식 $2x-y$의 최댓값을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$x^2-xy-2y^2=(x-2y)(x+y)=0$에서 $x=2y$ 또는 $x=-y$를 $x^2+y^2=25$에 대입한다.",
    "decisiveStep": "$x=-y$일 때 $2x-y$의 값 $\\pm\\frac{15\\sqrt{2}}{2}$와 $x=2y$일 때 $\\pm 3\\sqrt{5}$를 비교해 최댓값을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "연립방정식",
      "l4": "이차식이 포함된 연립방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_SYSTEM_EQUATION",
      "templateKey": "TPL_H1_SYSTEM_DIRECT",
      "why": "$x^2-xy-2y^2=(x-2y)(x+y)=0$에서 $x=2y$ 또는 $x=-y$를 $x^2+y^2=25$에 대입한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_한영고_1학기_중간_고1_유사3_Q07",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "$2x-y$의 최댓값은?"
          }
        ],
        "method": [
          {
            "term": "연립방정식",
            "src": "stem",
            "quote": "연립방정식",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "두 실수 $x$, $y$에 대하여"
          }
        ],
        "condition": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "$x^2-xy-2y^2=(x-2y)(x+y)=0$이므로",
            "evidenceType": "IMPLIED",
            "justification": "첫 번째 이차식을 두 일차식의 곱으로 인수분해함"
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
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4.2,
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
      "고차식 조건"
    ],
    "content": "다항식 $f(x)$를 $x-1$로 나누었을 때의 몫이 $Q(x)$, 나머지가 $5$이고, $Q(x)$를 $x+2$로 나누었을 때의 나머지가 $-3$이다. $f(x)$를 $(x-1)(x+2)$로 나누었을 때의 나머지를 $R(x)$라 할 때, $R(-1)$의 값은? [4.2점]",
    "choices": [
      "$8$",
      "$11$",
      "$13$",
      "$14$",
      "$17$"
    ],
    "answer": "②",
    "solution": "$f(x)=(x-1)Q(x)+5$이고, $Q(x)=(x+2)Q_1(x)-3$이므로\n$f(x)=(x-1)\\{(x+2)Q_1(x)-3\\}+5=(x-1)(x+2)Q_1(x)-3x+8$\n따라서 $R(x)=-3x+8$이므로 $R(-1)=-3(-1)+8=11$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "몫의 나머지정리 연쇄 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "항등식 연쇄 대입만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다항식 나눗셈의 몫 $Q(x)$에 대한 나머지 조건을 연쇄 대입하여 이차식으로 나눈 나머지를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$f(x)=(x-1)Q(x)+5$에 $Q(x)=(x+2)Q_1(x)-3$을 대입한다.",
    "decisiveStep": "$R(x)=-3(x-1)+5=-3x+8$에서 $R(-1)=11$을 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "고차식 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "$f(x)=(x-1)Q(x)+5$에 $Q(x)=(x+2)Q_1(x)-3$을 대입한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_한영고_1학기_중간_고1_유사3_Q08",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "나머지를 $R(x)$라 할 때, $R(-1)$의 값은?"
          }
        ],
        "method": [
          {
            "term": "나머지정리",
            "src": "stem",
            "quote": "$Q(x)$를 $x+2$로 나누었을 때의 나머지가 $-3$이다.",
            "evidenceType": "IMPLIED",
            "justification": "몫 Q(x)의 나눗셈 관계식을 f(x) 식에 연쇄 대입함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $f(x)$를 $x-1$로 나누었을 때의"
          }
        ],
        "condition": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "나머지가 $5$이고"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
    "templateKey": "TPL_H1_REMAINDER_NESTED_DIVISION",
    "rpmPrimaryRecordId": "H1-RPM-010",
    "subUnit": "나머지정리와 인수정리",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "항등식과 나머지정리",
    "standardUnitOrder": 2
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
    "standardUnitKey": "H15-SA-06",
    "subUnitKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "conceptClusterKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "category": "이차방정식 > 근과 계수의 관계",
    "tags": [
      "이차방정식",
      "근과 계수의 관계",
      "근으로 방정식 구성"
    ],
    "content": "이차방정식 $x^2-3x+4=0$의 두 근을 $\\alpha$, $\\beta$라 할 때, $f(\\alpha)=\\alpha+2$, $f(\\beta)=\\beta+2$를 만족시키는 최고차항의 계수가 $1$인 이차식 $f(x)$에 대하여 $f(3)$의 값은? [4.2점]",
    "choices": [
      "$7$",
      "$9$",
      "$11$",
      "$13$",
      "$15$"
    ],
    "answer": "②",
    "solution": "$f(\\alpha)-(\\alpha+2)=0$, $f(\\beta)-(\\beta+2)=0$이므로 이차방정식 $f(x)-(x+2)=0$의 두 근은 $\\alpha, \\beta$이다.\n$f(x)$의 최고차항의 계수가 $1$이므로\n$f(x)-(x+2)=x^2-3x+4 \\implies f(x)=x^2-2x+6$\n따라서 $f(3)=3^2-2\\cdot 3+6=9$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "인수정리를 이용한 이차식 구성 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "차 다항식 설정만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식의 두 근에서 일차식 함숫값이 같은 조건을 이용해 인수정리로 이차식 $f(x)$를 결정하는 문항이다.",
    "level": "중",
    "primaryMethod": "$f(x)-(x+2)=0$의 두 근이 $\\alpha, \\beta$이므로 $f(x)-(x+2)=x^2-3x+4$로 식을 세운다.",
    "decisiveStep": "$f(x)=x^2-2x+6$에서 $f(3)=9$를 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근으로 방정식 구성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_TRANSFORMED_ROOT",
      "why": "$f(x)-(x+2)=0$의 두 근이 $\\alpha, \\beta$이므로 $f(x)-(x+2)=x^2-3x+4$로 식을 세운다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_한영고_1학기_중간_고1_유사3_Q09",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$f(3)$의 값은?"
          }
        ],
        "method": [
          {
            "term": "이차방정식",
            "src": "solution",
            "quote": "이차방정식 $f(x)-(x+2)=0$의 두 근은 $\\alpha, \\beta$이다.",
            "evidenceType": "IMPLIED",
            "justification": "두 근이 같은 이차방정식을 인수정리로 구성함"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2-3x+4=0$의 두 근을 $\\alpha$, $\\beta$라 할 때"
          }
        ],
        "condition": [
          {
            "term": "이차식",
            "src": "stem",
            "quote": "최고차항의 계수가 $1$인 이차식 $f(x)$에 대하여"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_VIETA_TRANSFORMED_ROOT",
    "rpmPrimaryRecordId": "H1-RPM-030",
    "subUnit": "근과 계수의 관계",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "이차방정식의 근과 계수",
    "standardUnitOrder": 6
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "ADVANCED",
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
    "content": "이차식 $f(x)$가 다음 <조건>을 만족시킬 때, $f(3)$의 값은? [4.2점]\n<조건>\n(가) $f(x)$의 최고차항의 계수는 $1$이다.\n(나) $f(x)$는 $x-1$로 나누어떨어진다.\n(다) $f(x^2)$을 $f(x)$로 나누었을 때의 나머지는 $60x-60$이다.",
    "choices": [
      "$-10$",
      "$-8$",
      "$-6$",
      "$-4$",
      "$-2$"
    ],
    "answer": "⑤",
    "solution": "조건 (가), (나)에 의하여 $f(x)=(x-1)(x-k)$ ($k$는 상수)라 둘 수 있다.\n조건 (다)에서 $f(x^2)=f(x)Q(x)+60x-60$이므로 양변에 $x=k$를 대입하면 $f(k)=0$에서\n$f(k^2)=60(k-1)$\n$(k^2-1)(k^2-k)=60(k-1) \\implies k(k-1)^2(k+1)=60(k-1)$\n만약 $k=1$이면 $f(x^2)=(x^2-1)^2$이 $f(x)=(x-1)^2$으로 나누어떨어져 나머지가 $0$이므로 모순이다.\n따라서 $k\\ne 1$이므로 $(k-1)k(k+1)=60$, 즉 $k^3-k-60=(k-4)(k^2+4k+15)=0$\n$k^2+4k+15=0$은 허근을 가지므로 $k=4$이다.\n그러므로 $f(x)=(x-1)(x-4)$이고 $f(3)=(3-1)(3-4)=-2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "합성 다항식 나머지정리 심화 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수정리 대입 및 삼차방정식 풀이만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차식 $f(x)$로 $f(x^2)$을 나눈 나머지 조건에 인수정리를 적용해 연속한 세 정수의 곱 방정식으로 미지수를 유일하게 확정하는 심화 문항이다.",
    "level": "상",
    "primaryMethod": "$f(x)=(x-1)(x-k)$로 두고 $f(k^2)=60(k-1)$을 세워 $(k-1)k(k+1)=60$을 푼다.",
    "decisiveStep": "$k=4$가 유일한 실근임을 확인하고 $f(3)=(3-1)(3-4)=-2$를 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "고차식 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "$f(x)=(x-1)(x-k)$로 두고 $f(k^2)=60(k-1)$을 세워 $(k-1)k(k+1)=60$을 푼다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_한영고_1학기_중간_고1_유사3_Q10",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$f(3)$의 값은?"
          }
        ],
        "method": [
          {
            "term": "나머지정리",
            "src": "solution",
            "quote": "$f(x^2)=f(x)Q(x)+60x-60$이므로 양변에 $x=k$를 대입하면",
            "evidenceType": "IMPLIED",
            "justification": "나머지정리에 f(k)=0을 대입해 k에 대한 방정식을 세움"
          }
        ],
        "given": [
          {
            "term": "이차식",
            "src": "stem",
            "quote": "이차식 $f(x)$가"
          }
        ],
        "condition": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "나머지는 $60x-60$이다."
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
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.5,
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
    "content": "두 이차함수 $f(x)=x^2+ax+b$, $g(x)=-x^2+cx+d$의 그래프가 $x$축과 만나는 점의 $x$좌표가 각각 $1,4$와 $-2,4$일 때, 방정식 $2f(x)=g(x)$의 두 근을 $\\alpha$, $\\beta$ ($\\alpha>\\beta$)라 하자. $\\alpha-\\beta$의 값은? (단, $a, b, c, d$는 실수이다.) [4.5점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "②",
    "solution": "주어진 조건에서 $f(x)$는 아래로 볼록하고 $x$축과 두 점 $(1, 0), (4, 0)$에서 만나므로 $f(x)=(x-1)(x-4)$이다.\n$g(x)$는 위로 볼록하고 $x$축과 두 점 $(-2, 0), (4, 0)$에서 만나므로 $g(x)=-(x+2)(x-4)$이다.\n방정식 $2f(x)=g(x)$에서\n$2(x-1)(x-4)=-(x+2)(x-4) \\implies (x-4)\\{2(x-1)+(x+2)\\}=0 \\implies 3x(x-4)=0$\n따라서 두 근은 $0$과 $4$이고 $\\alpha>\\beta$이므로 $\\alpha=4$, $\\beta=0$이다.\n그러므로 $\\alpha-\\beta=4-0=4$이다.",
    "questionPlan": {
      "status": "OK",
      "engine": "polynomial-spike-v1",
      "plotType": "2D_FUNCTION_PLOT",
      "domain": [
        -4,
        6
      ],
      "range": [
        -4,
        11
      ],
      "curves": [
        {
          "id": "f",
          "expr": "(x - 1)*(x - 4)",
          "color": "#111111",
          "label": "y = f(x)"
        },
        {
          "id": "g",
          "expr": "-(x + 2)*(x - 4)",
          "color": "#2563eb",
          "label": "y = g(x)"
        }
      ],
      "points": [
        {
          "x": -2,
          "y": 0,
          "label": "-2"
        },
        {
          "x": 1,
          "y": 0,
          "label": "1"
        },
        {
          "x": 4,
          "y": 0,
          "label": "4"
        }
      ]
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "x절편으로 식 결정 후 방정식 풀이만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 이차함수의 그래프에서 $x$절편을 읽어 식을 세운 뒤 연립방정식 $2f(x)=g(x)$의 두 근의 차를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "그래프의 $x$절편에서 $f(x)=(x-1)(x-4)$, $g(x)=-(x+2)(x-4)$를 구해 $2f(x)=g(x)$를 푼다.",
    "decisiveStep": "$(x-4)(3x)=0$에서 두 근 $4, 0$을 구해 $\\alpha-\\beta=4$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "그래프와 근",
      "l4": "x축과의 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY",
      "why": "그래프의 $x$절편에서 $f(x)=(x-1)(x-4)$, $g(x)=-(x+2)(x-4)$를 구해 $2f(x)=g(x)$를 푼다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_한영고_1학기_중간_고1_유사3_Q11",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "차",
            "src": "stem",
            "quote": "$\\alpha-\\beta$의 값은?"
          }
        ],
        "method": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "방정식 $2f(x)=g(x)$의 두 근을",
            "evidenceType": "IMPLIED",
            "justification": "그래프에서 두 이차함수 식을 세워 방정식을 풀어냄"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "두 이차함수 $f(x)=x^2+ax+b$, $g(x)=-x^2+cx+d$의 그래프가"
          }
        ],
        "condition": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "방정식 $2f(x)=g(x)$의 두 근을 $\\alpha$, $\\beta$ ($\\alpha>\\beta$)라 하자."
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
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-01",
    "subUnitKey": "H15-SA-01-POLYNOMIAL_DIVISION",
    "conceptClusterKey": "H15-SA-02-IDENTITY",
    "category": "항등식과 나머지정리 > 항등식",
    "tags": [
      "항등식과 나머지정리",
      "항등식",
      "수치대입법"
    ],
    "content": "등식 $2x^3+3x^2-2x+1=a(x+1)^3+b(x+1)^2+c(x+1)+d$가 $x$에 대한 항등식일 때, $ac+bd$의 값은? [4.5점]",
    "choices": [
      "$-16$",
      "$-12$",
      "$-8$",
      "$8$",
      "$16$"
    ],
    "answer": "①",
    "solution": "$2x^3+3x^2-2x+1$을 $x+1$로 연속하여 조립제법을 시행하면\n첫 번째 나눗셈: 몫 $2x^2+x-3$, 나머지 $d=4$\n두 번째 나눗셈: 몫 $2x-1$, 나머지 $c=-2$\n세 번째 나눗셈: 몫 $a=2$, 나머지 $b=-3$\n따라서 $ac+bd=2\\cdot(-2)+(-3)\\cdot 4=-4-12=-16$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연조립제법 항등식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "연조립제법 계산만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차다항식을 $(x+1)$의 내림차순 거듭제곱 형태로 전개할 때 연조립제법으로 모든 계수를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$2x^3+3x^2-2x+1$에 대해 $x=-1$로 연조립제법을 3회 시행한다.",
    "decisiveStep": "$a=2, b=-3, c=-2, d=4$를 구해 $ac+bd=-4-12=-16$을 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "항등식",
      "l4": "수치대입법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
      "templateKey": "TPL_H1_IDENTITY_SPECIAL_VALUE",
      "why": "$2x^3+3x^2-2x+1$에 대해 $x=-1$로 연조립제법을 3회 시행한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_한영고_1학기_중간_고1_유사3_Q12",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$ac+bd$의 값은?"
          }
        ],
        "method": [
          {
            "term": "조립제법",
            "src": "solution",
            "quote": "연속하여 조립제법을 시행하면",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "등식",
            "src": "stem",
            "quote": "등식 $2x^3+3x^2-2x+1=a(x+1)^3+b(x+1)^2+c(x+1)+d$가"
          }
        ],
        "condition": [
          {
            "term": "항등식",
            "src": "stem",
            "quote": "$x$에 대한 항등식일 때"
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
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 5,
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
    "content": "두 복소수 $z_1$, $z_2$에 대하여 $\\overline{z_1+z_2}=3-2i$, $\\overline{z_1z_2}=-1+4i$일 때, $(2z_1+1)(2z_2+1)=a+bi$이다. 두 실수 $a$, $b$에 대하여 $a+b$의 값은? (단, $\\bar{z}$는 $z$의 켤레복소수이고 $i=\\sqrt{-1}$이다.) [5.0점]",
    "choices": [
      "$9$",
      "$3$",
      "$-3$",
      "$-6$",
      "$-9$"
    ],
    "answer": "⑤",
    "solution": "$\\overline{z_1+z_2}=3-2i$이므로 $z_1+z_2=3+2i$이고,\n$\\overline{z_1z_2}=-1+4i$이므로 $z_1z_2=-1-4i$이다.\n따라서\n$(2z_1+1)(2z_2+1)=4z_1z_2+2(z_1+z_2)+1=4(-1-4i)+2(3+2i)+1=3-12i$\n이므로 $a=3$, $b=-12$이다.\n그러므로 $a+b=3+(-12)=-9$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "켤레복소수 성질과 식의 전개 심화 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "합과 곱 변환 후 전개 계산만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 복소수의 합과 곱의 켤레복소수 조건으로부터 $(2z_1+1)(2z_2+1)$을 전개해 실수부분과 허수부분의 합을 구하는 심화 문항이다.",
    "level": "상",
    "primaryMethod": "$z_1+z_2=3+2i$, $z_1z_2=-1-4i$를 구한 뒤 $(2z_1+1)(2z_2+1)=4z_1z_2+2(z_1+z_2)+1$에 대입한다.",
    "decisiveStep": "$3-12i$에서 $a=3, b=-12$를 구해 $a+b=-9$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 연산",
      "l4": "켤레복소수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_CONJUGATE_NORM",
      "why": "$z_1+z_2=3+2i$, $z_1z_2=-1-4i$를 구한 뒤 $(2z_1+1)(2z_2+1)=4z_1z_2+2(z_1+z_2)+1$에 대입한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_한영고_1학기_중간_고1_유사3_Q13",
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
            "term": "켤레복소수",
            "src": "stem",
            "quote": "$\\bar{z}$는 $z$의 켤레복소수이고",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "두 복소수 $z_1$, $z_2$에 대하여"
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
    "templateKey": "TPL_H1_COMPLEX_CONJUGATE_NORM",
    "rpmPrimaryRecordId": "H1-RPM-024",
    "subUnit": "복소수의 계산",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "복소수",
    "standardUnitOrder": 4
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 5,
    "questionType": "객관식",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H15-SA-07-EQUATION_APPLICATION",
    "category": "여러 가지 방정식 > 방정식의 활용",
    "tags": [
      "여러 가지 방정식",
      "방정식의 활용",
      "근의 조건"
    ],
    "content": "방정식 $x+\\dfrac{1}{x}=1$의 한 허근을 $\\omega$라 할 때, <보기>에서 옳은 것만을 있는 대로 고른 것은? (단, $\\bar{\\omega}$는 $\\omega$의 켤레복소수이다.) [5.0점]\n<보기>\nㄱ. $\\omega+\\bar{\\omega}=1$이고 $\\omega\\bar{\\omega}=1$이다.\nㄴ. $(\\omega+1)(\\bar{\\omega}+1)=3$이다.\nㄷ. $\\omega^{2n}+\\bar{\\omega}^{2n}=2$를 만족시키는 $30$ 이하의 자연수 $n$의 개수는 $5$이다.",
    "choices": [
      "ㄱ",
      "ㄷ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "③",
    "solution": "$x+\\dfrac{1}{x}=1$의 양변에 $x$를 곱하면 $x^2-x+1=0$이다.\nㄱ. 이차방정식 $x^2-x+1=0$의 두 근이 $\\omega, \\bar{\\omega}$이므로 $\\omega+\\bar{\\omega}=1$, $\\omega\\bar{\\omega}=1$이다. (참)\nㄴ. $(\\omega+1)(\\bar{\\omega}+1)=\\omega\\bar{\\omega}+(\\omega+\\bar{\\omega})+1=1+1+1=3$이다. (참)\nㄷ. $\\omega^3=-1$, $\\omega^6=1$이고 $\\omega^2+\\bar{\\omega}^2=(\\omega+\\bar{\\omega})^2-2\\omega\\bar{\\omega}=1-2=-1$, $\\omega^4+\\bar{\\omega}^4=-(\\omega+\\bar{\\omega})=-1$, $\\omega^6+\\bar{\\omega}^6=1+1=2$이다.\n따라서 $\\omega^{2n}+\\bar{\\omega}^{2n}=2$는 $n$이 $3$의 배수일 때 성립하므로 $30$ 이하의 자연수 $n$의 개수는 $10$이다. (거짓)\n그러므로 옳은 것은 ㄱ, ㄴ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차방정식 허근과 주기성 판별 고난도 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계 및 3주기 판정만으로 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "방정식 $x+\\frac{1}{x}=1$의 허근 $\\omega$와 켤레근의 주기($\\omega^3=-1, \\omega^6=1$)를 이용해 거듭제곱 합 조건의 자연수 개수를 판별하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "$\\omega^2-\\omega+1=0$, $\\omega^3=-1$을 이용해 ㄱ, ㄴ의 성립과 ㄷ의 주기가 $3$임을 판정한다.",
    "decisiveStep": "$\\omega^{2n}+\\bar{\\omega}^{2n}=2$는 $n$이 $3$의 배수일 때 성립하므로 $30$ 이하 자연수는 $10$개(ㄷ 거짓)임을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "방정식의 활용",
      "l4": "근의 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "$\\omega^2-\\omega+1=0$, $\\omega^3=-1$을 이용해 ㄱ, ㄴ의 성립과 ㄷ의 주기가 $3$임을 판정한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_한영고_1학기_중간_고1_유사3_Q14",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "허근",
            "src": "stem",
            "quote": "한 허근을 $\\omega$라 할 때"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "이차방정식 $x^2-x+1=0$의 두 근이 $\\omega, \\bar{\\omega}$이므로",
            "evidenceType": "IMPLIED",
            "justification": "켤레 허근에 근과 계수의 관계를 적용함"
          }
        ],
        "given": [
          {
            "term": "방정식",
            "src": "stem",
            "quote": "방정식 $x+\\dfrac{1}{x}=1$의"
          }
        ],
        "condition": [
          {
            "term": "켤레복소수",
            "src": "stem",
            "quote": "$\\bar{\\omega}$는 $\\omega$의 켤레복소수이다."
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
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 5,
    "questionType": "단답형",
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
    "content": "다음은 다항식 $3x^3-x^2-7x+4$를 $x^2-2x-1$로 나눈 몫과 나머지를 구하는 과정이다. (가), (나), (다)에 알맞은 식을 구하여 $(\\text{가})+(\\text{나})+(\\text{다})$를 구하시오. [5.0점]\n몫: $3x+(\\text{가})$\n$3x^3-x^2-7x+4$에서 $3x(x^2-2x-1)=3x^3-6x^2-3x$를 빼면 $5x^2+(\\text{나})+4$이고,\n여기서 $(\\text{가})\\cdot(x^2-2x-1)=5x^2-10x-5$를 빼면 나머지 $(\\text{다})$를 얻는다.",
    "choices": [],
    "answer": "$2x+14$",
    "solution": "$(3x^3-x^2-7x+4)-(3x^3-6x^2-3x)=5x^2-4x+4$이므로 $(\\text{나})=-4x$이다.\n$5x^2$항을 소거하기 위해 몫의 상수항은 $(\\text{가})=5$이다.\n$(5x^2-4x+4)-5(x^2-2x-1)=6x+9$이므로 $(\\text{다})=6x+9$이다.\n따라서 $(\\text{가})+(\\text{나})+(\\text{다})=5+(-4x)+(6x+9)=2x+14$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 직접 나눗셈 과정 추론 단답형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "단계별 뺄셈 연산만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차다항식을 이차식으로 직접 나누는 세로셈 과정에서 빈칸에 해당하는 항과 나머지를 추론하는 단답형 문항이다.",
    "level": "중",
    "primaryMethod": "$3x(x^2-2x-1)=3x^3-6x^2-3x$를 빼서 (가), (나), (다)를 차례로 구한다.",
    "decisiveStep": "(가)=$5$, (나)=$-4x$, (다)=$6x+9$를 구해 합 $2x+14$를 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 나눗셈",
      "l4": "몫과 나머지"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_DIVISION",
      "templateKey": "TPL_H1_POLY_DIVISION_EXECUTION",
      "why": "$3x(x^2-2x-1)=3x^3-6x^2-3x$를 빼서 (가), (나), (다)를 차례로 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_한영고_1학기_중간_고1_유사3_Q15",
      "format": "단답형",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "solution",
            "quote": "따라서 $(\\text{가})+(\\text{나})+(\\text{다})=5+(-4x)+(6x+9)=2x+14$이다."
          }
        ],
        "method": [
          {
            "term": "다항식의나눗셈",
            "src": "stem",
            "quote": "$x^2-2x-1$로 나눈 몫과 나머지를 구하는 과정이다.",
            "evidenceType": "IMPLIED",
            "justification": "다항식 직접 나눗셈의 단계별 뺄셈을 수행함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $3x^3-x^2-7x+4$를"
          }
        ],
        "condition": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "나머지 $(\\text{다})$를 얻는다."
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
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 5,
    "questionType": "단답형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-SYSTEM_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-SYSTEM_INEQUALITY",
    "category": "여러 가지 부등식 > 연립일차부등식",
    "tags": [
      "여러 가지 부등식",
      "연립일차부등식",
      "정수해"
    ],
    "content": "연립부등식 $\\begin{cases} 5x-a\\le 2x+5 \\\\ 3x-5<5x-1 \\end{cases}$을 만족시키는 정수 $x$의 개수가 $3$이 되도록 하는 모든 정수 $a$의 값의 합을 구하시오. [5.0점]",
    "choices": [],
    "answer": "$-3$",
    "solution": "$5x-a\\le 2x+5 \\implies 3x\\le a+5 \\implies x\\le\\dfrac{a+5}{3}$\n$3x-5<5x-1 \\implies -2x<4 \\implies x>-2$\n따라서 연립부등식의 해는 $-2<x\\le\\dfrac{a+5}{3}$이다.\n정수 $x$의 개수가 $3$이 되려면 정수해는 $-1, 0, 1$이어야 하므로\n$1\\le\\dfrac{a+5}{3}<2 \\implies 3\\le a+5<6 \\implies -2\\le a<1$\n따라서 정수 $a$는 $-2, -1, 0$이므로 그 합은 $-2+(-1)+0=-3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연립일차부등식 정수해 개수 단답형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "부등식 해 범위 및 경계 부등식 풀이만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "연립일차부등식을 만족시키는 정수해의 개수가 $3$이 되도록 미지수 경계의 범위를 정해 정수 값의 합을 구하는 단답형 문항이다.",
    "level": "중",
    "primaryMethod": "$-2<x\\le\\frac{a+5}{3}$에서 정수해가 $-1, 0, 1$이 되도록 $1\\le\\frac{a+5}{3}<2$를 푼다.",
    "decisiveStep": "$-2\\le a<1$에서 정수 $a=-2, -1, 0$의 합 $-3$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "연립일차부등식",
      "l4": "정수해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
      "templateKey": "TPL_H1_LINEAR_INEQUALITY_PARAMETER_INTEGER",
      "why": "$-2<x\\le\\frac{a+5}{3}$에서 정수해가 $-1, 0, 1$이 되도록 $1\\le\\frac{a+5}{3}<2$를 푼다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_한영고_1학기_중간_고1_유사3_Q16",
      "format": "단답형",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "모든 정수 $a$의 값의 합을 구하시오."
          }
        ],
        "method": [
          {
            "term": "연립부등식",
            "src": "stem",
            "quote": "연립부등식",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "정수 $x$의 개수가 $3$이 되도록 하는"
          }
        ],
        "condition": [
          {
            "term": "부등식",
            "src": "solution",
            "quote": "연립부등식의 해는 $-2<x\\le\\dfrac{a+5}{3}$이다."
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
    "templateKey": "TPL_H1_LINEAR_INEQUALITY_PARAMETER_INTEGER",
    "rpmPrimaryRecordId": "H1-RPM-046",
    "subUnit": "연립부등식",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "여러 가지 부등식",
    "standardUnitOrder": 8
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 5,
    "questionType": "단답형",
    "layoutTag": "wide",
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
    "content": "이차방정식 $x^2-2(k+2)x+k^2+6k-1=0$이 서로 다른 두 실근을 갖도록 하는 실수 $k$의 값의 범위를 구하시오. [5.0점]",
    "choices": [],
    "answer": "$k<\\dfrac{5}{2}$",
    "solution": "서로 다른 두 실근을 가지려면 판별식 $D>0$이어야 하므로\n$\\dfrac{D}{4}=(k+2)^2-(k^2+6k-1)>0$\n$k^2+4k+4-k^2-6k+1>0 \\implies -2k+5>0 \\implies k<\\dfrac{5}{2}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식 판별식 단답형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "일차부등식 계산만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식이 서로 다른 두 실근을 가질 조건을 짝수 판별식으로 세워 실수 $k$의 범위를 구하는 단답형 문항이다.",
    "level": "중",
    "primaryMethod": "짝수 판별식 $\\frac{D}{4}=(k+2)^2-(k^2+6k-1)>0$을 푼다.",
    "decisiveStep": "$-2k+5>0$에서 $k<\\frac{5}{2}$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 근",
      "l4": "판별식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
      "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE",
      "why": "짝수 판별식 $\\frac{D}{4}=(k+2)^2-(k^2+6k-1)>0$을 푼다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_한영고_1학기_중간_고1_유사3_Q17",
      "format": "단답형",
      "slots": {
        "goal": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 $k$의 값의 범위를 구하시오."
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D>0$이어야 하므로",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2-2(k+2)x+k^2+6k-1=0$이"
          }
        ],
        "condition": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "서로 다른 두 실근을 갖도록 하는"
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
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 5,
    "questionType": "단답형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-HIGHER_EQUATION",
    "conceptClusterKey": "H15-SA-07-EQUATION_APPLICATION",
    "category": "여러 가지 방정식 > 방정식의 활용",
    "tags": [
      "여러 가지 방정식",
      "방정식의 활용",
      "근의 조건"
    ],
    "content": "계수가 실수인 삼차방정식 $x^3+ax^2+17x+b=0$의 한 근이 $2+i$이다. 나머지 두 근을 $c$, $d$라 할 때, $a+b+c+d$의 값을 구하시오. (단, $i=\\sqrt{-1}$이다.) [5.0점]",
    "choices": [],
    "answer": "$-17-i$",
    "solution": "계수가 모두 실수이므로 $2+i$가 근이면 $2-i$도 근이다.\n나머지 한 실근을 $\\gamma$라 하면 삼차방정식의 근과 계수의 관계에 의하여\n$(2+i)(2-i)+(2+i)\\gamma+(2-i)\\gamma=17 \\implies 5+4\\gamma=17 \\implies \\gamma=3$\n따라서 세 근은 $2+i, 2-i, 3$이다.\n$a=-\\{(2+i)+(2-i)+3\\}=-7$, $b=-(2+i)(2-i)\\cdot 3=-15$\n나머지 두 근의 합은 $c+d=(2-i)+3=5-i$이므로\n$a+b+c+d=-7+(-15)+(5-i)=-17-i$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차방정식 켤레근과 근과 계수의 관계 단답형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "삼차방정식 근과 계수의 관계 계산만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실계수 삼차방정식의 한 허근으로부터 켤레근을 찾고 삼차방정식의 근과 계수의 관계로 나머지 실근과 계수를 모두 구하는 단답형 문항이다.",
    "level": "중",
    "primaryMethod": "세 근 $2+i, 2-i, \\gamma$에 대해 두 근씩의 곱의 합 $5+4\\gamma=17$에서 $\\gamma=3$을 구한다.",
    "decisiveStep": "$a=-7, b=-15, c+d=5-i$를 구해 $a+b+c+d=-17-i$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "방정식의 활용",
      "l4": "근의 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "세 근 $2+i, 2-i, \\gamma$에 대해 두 근씩의 곱의 합 $5+4\\gamma=17$에서 $\\gamma=3$을 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_한영고_1학기_중간_고1_유사3_Q18",
      "format": "단답형",
      "slots": {
        "goal": [
          {
            "term": "복소수",
            "src": "solution",
            "quote": "$a+b+c+d=-7+(-15)+(5-i)=-17-i$이다."
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "삼차방정식의 근과 계수의 관계에 의하여",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "삼차방정식",
            "src": "stem",
            "quote": "삼차방정식 $x^3+ax^2+17x+b=0$의"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "계수가 실수인"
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
    "rpmPrimaryRecordId": "H1-RPM-039",
    "subUnit": "고차방정식의 풀이",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "여러 가지 방정식",
    "standardUnitOrder": 7
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 6,
    "questionType": "단답형",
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
      "근의 합·곱"
    ],
    "content": "방정식 $x^2+5x+1=0$의 서로 다른 두 근을 $\\alpha$, $\\beta$라 하자. $k=\\sqrt{\\alpha}-\\sqrt{\\beta}+\\dfrac{1}{\\sqrt{\\alpha}}-\\dfrac{1}{\\sqrt{\\beta}}$이라 할 때, 다음을 풀이과정과 함께 구하시오. [6.0점]\n(1) $\\alpha+\\beta$와 $\\alpha\\beta$의 값을 각각 구하시오. [2점]\n(2) $k^2$의 값을 구하시오. [4점]",
    "choices": [],
    "answer": "(1) $-5$, $1$ (2) $-12$",
    "solution": "(1) 근과 계수의 관계에 의하여 $\\alpha+\\beta=-5$, $\\alpha\\beta=1$이다.\n(2) $\\alpha+\\beta=-5<0$이고 $\\alpha\\beta=1>0$이므로 $\\alpha<0$, $\\beta<0$이다.\n따라서 $\\sqrt{\\alpha}\\sqrt{\\beta}=-\\sqrt{\\alpha\\beta}=-1$이므로 $\\dfrac{1}{\\sqrt{\\alpha}}=-\\sqrt{\\beta}$, $\\dfrac{1}{\\sqrt{\\beta}}=-\\sqrt{\\alpha}$이다.\n$k=\\sqrt{\\alpha}-\\sqrt{\\beta}-\\sqrt{\\beta}+\\sqrt{\\alpha}=2(\\sqrt{\\alpha}-\\sqrt{\\beta})$\n$k^2=4(\\alpha+\\beta-2\\sqrt{\\alpha}\\sqrt{\\beta})=4\\{-5-2(-1)\\}=4(-3)=-12$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계와 음수의 제곱근 결합 단답형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "부호 판정 후 제곱 계산만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 근이 모두 음수인 이차방정식에서 음수의 제곱근 성질 $\\sqrt{\\alpha}\\sqrt{\\beta}=-\\sqrt{\\alpha\\beta}$를 정확히 적용해 식의 값을 구하는 단답형 문항이다.",
    "level": "중",
    "primaryMethod": "$\\alpha+\\beta=-5<0, \\alpha\\beta=1>0$에서 $\\alpha<0, \\beta<0$임을 밝히고 $\\frac{1}{\\sqrt{\\alpha}}=-\\sqrt{\\beta}$를 이용한다.",
    "decisiveStep": "$k=2(\\sqrt{\\alpha}-\\sqrt{\\beta})$에서 $k^2=4\\{(\\alpha+\\beta)-2(-\\sqrt{\\alpha\\beta})\\}=-12$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근의 합·곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE",
      "why": "$\\alpha+\\beta=-5<0, \\alpha\\beta=1>0$에서 $\\alpha<0, \\beta<0$임을 밝히고 $\\frac{1}{\\sqrt{\\alpha}}=-\\sqrt{\\beta}$를 이용한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_한영고_1학기_중간_고1_유사3_Q19",
      "format": "단답형",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$k^2$의 값을 구하시오."
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계에 의하여 $\\alpha+\\beta=-5$, $\\alpha\\beta=1$이다.",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "방정식",
            "src": "stem",
            "quote": "방정식 $x^2+5x+1=0$의"
          }
        ],
        "condition": [
          {
            "term": "실근",
            "src": "solution",
            "quote": "$\\alpha<0$, $\\beta<0$이다.",
            "evidenceType": "IMPLIED",
            "justification": "합이 음수이고 곱이 양수이므로 두 근이 모두 음의 실근임"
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
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 6,
    "questionType": "서술형",
    "layoutTag": "wide",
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
    "content": "$\\overline{BC}=14$이고 넓이가 $42$인 삼각형 $ABC$에 대하여 두 점 $P, S$는 변 $BC$ 위에 있고, 두 점 $R, Q$가 각각 두 변 $AB, AC$ 위에 있다. 네 점 $P, Q, R, S$를 꼭짓점으로 하는 직사각형 $PQRS$의 넓이가 최대가 될 때의 선분 $RQ$의 길이와 직사각형 $PQRS$의 넓이를 풀이과정과 함께 구하시오. [6.0점]",
    "choices": [],
    "answer": "$\\overline{RQ}=7$, 넓이 $=21$",
    "solution": "삼각형 $ABC$의 높이를 $h$라 하면 $\\dfrac{1}{2}\\cdot 14\\cdot h=42 \\implies h=6$이다.\n$\\overline{RQ}=x$, $\\overline{PQ}=y$ ($0<x<14, 0<y<6$)라 하면 $\\triangle ARQ\\sim\\triangle ABC$이므로\n$(6-y):6=x:14 \\implies 6-y=\\dfrac{3}{7}x \\implies y=6-\\dfrac{3}{7}x$\n직사각형 $PQRS$의 넓이는\n$S=xy=x\\left(6-\\dfrac{3}{7}x\\right)=-\\dfrac{3}{7}x^2+6x=-\\dfrac{3}{7}(x-7)^2+21$\n따라서 $\\overline{RQ}=7$일 때 직사각형 $PQRS$의 넓이의 최댓값은 $21$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "삼각형 ABC 내부에 변 BC 위에 한 변 PS가 놓인 내접 직사각형 PQRS 도형은 2D 함수 플롯 엔진 미지원 영역이므로 작도 명세를 기술한다.",
      "spec": "밑변 BC의 길이가 14인 삼각형 ABC(검정 실선, 면 채움 없음) 내부에 변 PS가 BC 위에 있고 꼭짓점 R, Q가 각각 변 AB, AC 위에 있는 내접 직사각형 PQRS(파란색 실선, 면 채움 없음)를 그린다. 각 꼭짓점 라벨과 밑변 '14'를 표기한다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "닮음비와 이차함수 표준형 변형만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각형의 밑변과 넓이로부터 높이를 구한 뒤 내접 직사각형의 넓이를 닮음비와 이차함수로 최대화하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "높이 $h=6$을 구하고 닮음비 $(6-y):6=x:14$로 $y=6-\\frac{3}{7}x$를 세워 넓이의 최댓값을 구한다.",
    "decisiveStep": "$S=-\\frac{3}{7}(x-7)^2+21$에서 $\\overline{RQ}=7$일 때 넓이 $21$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "조건식 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_MODEL",
      "why": "높이 $h=6$을 구하고 닮음비 $(6-y):6=x:14$로 $y=6-\\frac{3}{7}x$를 세워 넓이의 최댓값을 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_한영고_1학기_중간_고1_유사3_Q20",
      "format": "서술형",
      "slots": {
        "goal": [
          {
            "term": "최댓값",
            "src": "solution",
            "quote": "넓이의 최댓값은 $21$이다."
          }
        ],
        "method": [
          {
            "term": "닮음",
            "src": "solution",
            "quote": "$\\triangle ARQ\\sim\\triangle ABC$이므로",
            "evidenceType": "IMPLIED",
            "justification": "삼각형의 닮음비를 이용해 직사각형의 가로와 세로 관계식을 세움"
          }
        ],
        "given": [
          {
            "term": "삼각형",
            "src": "stem",
            "quote": "삼각형 $ABC$에 대하여"
          }
        ],
        "condition": [
          {
            "term": "직사각형",
            "src": "stem",
            "quote": "직사각형 $PQRS$의 넓이가 최대가 될 때의"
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
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 8,
    "questionType": "서술형",
    "layoutTag": "wide",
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
    "content": "복소수 $z=\\dfrac{\\sqrt{3}+i}{2}$와 자연수 $n$에 대하여\n$f(n)=\\left(z^3+2z^6+3z^9+\\cdots+nz^{3n}\\right)-\\left(\\dfrac{1}{z^3}+\\dfrac{2}{z^6}+\\dfrac{3}{z^9}+\\cdots+\\dfrac{n}{z^{3n}}\\right)$\n이라 할 때, 다음을 풀이과정과 함께 구하시오. (단, $i=\\sqrt{-1}$이다.) [8.0점]\n(1) $z^m=1$을 만족시키는 최소의 자연수 $m$을 구하시오. [3점]\n(2) $f(k)f(k+2)=168$이 성립하도록 하는 자연수 $k$의 값을 구하시오. [5점]",
    "choices": [],
    "answer": "(1) $12$ (2) $11$ 또는 $12$",
    "solution": "(1) $z^2=\\dfrac{1+\\sqrt3i}{2}$, $z^3=i$이므로 $z^{12}=1$이다. $z^m=1$이면 $i^m=(z^3)^m=(z^m)^3=1$이므로 $m$은 $4$의 배수이다. $z^4=\\dfrac{-1+\\sqrt3i}{2}$이고 $z^8=\\dfrac{-1-\\sqrt3i}{2}$는 각각 $1$이 아니다. 따라서 최소의 자연수 $m$은 $12$이다.\n(2) $z^{3j}=i^j$이고 $z^{-3j}=(-i)^j$이다. 두 항의 차는 $j$가 짝수면 $0$, $j=2t-1$이면 $2i(-1)^{t-1}$이다.\n그러므로 $f(2r-1)=f(2r)=2i\\{1-3+5-\\cdots+(-1)^{r-1}(2r-1)\\}=2i(-1)^{r-1}r$이다. 마지막 등식은 교대로 이웃한 두 항을 묶어 계산하면 얻는다.\n$k=2r-1$과 $k=2r$ 모두 $f(k)f(k+2)=4r(r+1)$이다. $4r(r+1)=168$에서 $r(r+1)=42$이므로 $r=6$이다. 따라서 $k=11$ 또는 $12$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 거듭제곱의 주기와 수열의 합 고난도 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "z^3=i 판별 및 4주기 경우 분류만으로 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복소수 $z=\\frac{\\sqrt{3}+i}{2}$의 거듭제곱 주기가 $12$($z^3=i$)임을 파악한 뒤 복소수열 차의 합 $f(k)f(k+2)=168$을 만족하는 자연수 $k$를 구하는 고난도 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "$z^3=i$를 확인해 $m=12$를 구하고, $n$을 $4$로 나눈 나머지에 따라 $f(n)$을 분류한다.",
    "decisiveStep": "$k=4q+3$일 때 $f(k)f(k+2)=(4q+4)(4q+6)=168$에서 $q=2, k=11$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "복소수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
      "templateKey": "TPL_H1_COMPLEX_REAL_IMAG_CONSTRAINT",
      "why": "$z^3=i$를 확인해 $m=12$를 구하고, $n$을 $4$로 나눈 나머지에 따라 $f(n)$을 분류한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_한영고_1학기_중간_고1_유사3_Q21",
      "format": "서술형",
      "slots": {
        "goal": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "자연수 $k$의 값을 구하시오."
          }
        ],
        "method": [
          {
            "term": "거듭제곱",
            "src": "solution",
            "quote": "$z^3=i$이므로 $z^{12}=(z^3)^4=i^4=1$이고",
            "evidenceType": "IMPLIED",
            "justification": "z^3=i를 구해 12주기 및 4주기 규칙을 적용함"
          }
        ],
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "복소수 $z=\\dfrac{\\sqrt{3}+i}{2}$와"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "최소의 자연수 $m$을 구하시오."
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
  }
];
