window.examTitle = "24_효천고_1학기_중간_고1_유사2";
window.examDisplayTitle = "24_효천고_1학기_중간_고1_유사2";

window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 3.2,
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
    "content": "이차방정식 $x^2-4x+2=0$의 두 근을 $\\alpha$, $\\beta$라 할 때, $\\dfrac{1}{\\alpha^2}+\\dfrac{1}{\\beta^2}$의 값은? [3.2점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$6$"
    ],
    "answer": "③",
    "solution": "근과 계수의 관계에 의하여 $\\alpha+\\beta=4$, $\\alpha\\beta=2$이다.\n$\\dfrac{1}{\\alpha^2}+\\dfrac{1}{\\beta^2}=\\dfrac{\\alpha^2+\\beta^2}{(\\alpha\\beta)^2}=\\dfrac{(\\alpha+\\beta)^2-2\\alpha\\beta}{(\\alpha\\beta)^2}=\\dfrac{4^2-2\\cdot 2}{2^2}=\\dfrac{12}{4}=3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "통분 및 대칭식 변형만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식의 두 근의 역수 제곱합을 근과 계수의 관계로 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "근과 계수의 관계로 $\\alpha+\\beta=4, \\alpha\\beta=2$를 구한 뒤 통분한다.",
    "decisiveStep": "$\\dfrac{\\alpha^2+\\beta^2}{(\\alpha\\beta)^2}=\\dfrac{16-4}{4}=3$을 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근의 합·곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE",
      "why": "근과 계수의 관계로 $\\alpha+\\beta=4, \\alpha\\beta=2$를 구한 뒤 통분한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_효천고_1학기_중간_고1_유사2_Q01",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$\\dfrac{1}{\\alpha^2}+\\dfrac{1}{\\beta^2}$의 값은?"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계에 의하여 $\\alpha+\\beta=4$, $\\alpha\\beta=2$이다.",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2-4x+2=0$의"
          }
        ],
        "condition": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "두 근을 $\\alpha$, $\\beta$라 할 때",
            "evidenceType": "IMPLIED",
            "justification": "이차방정식의 두 근이 주어짐"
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
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3.3,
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
      "고차식 전개"
    ],
    "content": "다항식 $(x-2)^3(2x+a)$의 전개식에서 $x^3$의 계수가 $-7$일 때, 상수 $a$의 값은? [3.3점]",
    "choices": [
      "$-5$",
      "$-1$",
      "$1$",
      "$3$",
      "$5$"
    ],
    "answer": "⑤",
    "solution": "$(x-2)^3=x^3-6x^2+12x-8$이므로 $(x-2)^3(2x+a)$의 전개식에서 $x^3$항은\n$x^3\\cdot a+(-6x^2)\\cdot 2x=(a-12)x^3$\n$x^3$의 계수가 $-7$이므로 $a-12=-7 \\implies a=5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 전개 계수 역산 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "선택 전개 및 계수 비교만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다항식의 곱 $(x-2)^3(2x+a)$의 전개식에서 $x^3$의 계수 조건으로 상수 $a$를 역산하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$(x-2)^3=x^3-6x^2+12x-8$에서 $x^3$항의 계수 $a-12$를 $-7$과 비교한다.",
    "decisiveStep": "$a-12=-7$에서 $a=5$를 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 곱셈",
      "l4": "고차식 전개"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
      "templateKey": "TPL_H1_POLY_OPERATION_DIRECT",
      "why": "$(x-2)^3=x^3-6x^2+12x-8$에서 $x^3$항의 계수 $a-12$를 $-7$과 비교한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_효천고_1학기_중간_고1_유사2_Q02",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "계수",
            "src": "stem",
            "quote": "$x^3$의 계수가 $-7$일 때, 상수 $a$의 값은?"
          }
        ],
        "method": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "$(x-2)^3=x^3-6x^2+12x-8$이므로",
            "evidenceType": "IMPLIED",
            "justification": "세제곱 공식을 전개해 x^3항만 추출함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $(x-2)^3(2x+a)$의 전개식에서"
          }
        ],
        "condition": [
          {
            "term": "계수",
            "src": "stem",
            "quote": "$x^3$의 계수가 $-7$일 때"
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
    "rpmPrimaryRecordId": "H1-RPM-004",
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
    "points": 3.3,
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
    "content": "$a-b=3$, $a^3-b^3=45$일 때, $a^2+b^2$의 값은? [3.3점]",
    "choices": [
      "$7$",
      "$9$",
      "$11$",
      "$13$",
      "$15$"
    ],
    "answer": "④",
    "solution": "$a^3-b^3=(a-b)^3+3ab(a-b)$이므로\n$45=3^3+3ab\\cdot 3 \\implies 45=27+9ab \\implies 9ab=18 \\implies ab=2$\n따라서 $a^2+b^2=(a-b)^2+2ab=3^2+2\\cdot 2=9+4=13$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈공식 변형 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈공식 변형만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 수의 차와 세제곱의 차로부터 곱을 구해 제곱의 합을 계산하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$a^3-b^3=(a-b)^3+3ab(a-b)$에서 $ab=2$를 구한 뒤 $(a-b)^2+2ab$를 계산한다.",
    "decisiveStep": "$45=27+9ab$에서 $ab=2$를 구해 $a^2+b^2=9+4=13$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
      "templateKey": "TPL_H1_FORMULA_SYMMETRIC",
      "why": "$a^3-b^3=(a-b)^3+3ab(a-b)$에서 $ab=2$를 구한 뒤 $(a-b)^2+2ab$를 계산한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_효천고_1학기_중간_고1_유사2_Q03",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "제곱합",
            "src": "stem",
            "quote": "$a^2+b^2$의 값은?"
          }
        ],
        "method": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "$a^3-b^3=(a-b)^3+3ab(a-b)$이므로",
            "evidenceType": "IMPLIED",
            "justification": "세제곱의 차 공식을 변형해 곱 ab를 구함"
          }
        ],
        "given": [
          {
            "term": "차",
            "src": "stem",
            "quote": "$a-b=3$, $a^3-b^3=45$일 때"
          }
        ],
        "condition": [
          {
            "term": "차",
            "src": "stem",
            "quote": "$a-b=3$, $a^3-b^3=45$일 때"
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
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 3.4,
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
    "content": "$x$에 대한 이차방정식 $x^2+2(k-1)x+k+5=0$이 중근을 갖도록 하는 양의 정수 $k$의 값은? [3.4점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "①",
    "solution": "중근을 가지려면 판별식 $D=0$이어야 하므로\n$\\dfrac{D}{4}=(k-1)^2-(k+5)=k^2-3k-4=(k-4)(k+1)=0$\n따라서 $k=4$ 또는 $k=-1$이고, 양의 정수 $k$의 값은 $4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식 중근 판별식 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 인수분해만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식이 중근을 가질 조건을 판별식으로 세워 양의 정수 매개변수를 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "짝수 판별식 $\\frac{D}{4}=(k-1)^2-(k+5)=0$을 푼다.",
    "decisiveStep": "$(k-4)(k+1)=0$에서 양의 정수 $k=4$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 근",
      "l4": "판별식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
      "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE",
      "why": "짝수 판별식 $\\frac{D}{4}=(k-1)^2-(k+5)=0$을 푼다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_효천고_1학기_중간_고1_유사2_Q04",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "양의 정수 $k$의 값은?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D=0$이어야 하므로",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2+2(k-1)x+k+5=0$이"
          }
        ],
        "condition": [
          {
            "term": "중근",
            "src": "stem",
            "quote": "중근을 갖도록 하는"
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
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 3.4,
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
    "content": "다항식 $x^4+ax^2+bx-1$을 $x^2-1$로 나누었을 때의 몫이 $Q(x)$이고 나머지가 $2x+3$이다. 이때 $Q(x)$를 $x+2$로 나누었을 때의 나머지는? [3.4점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "⑤",
    "solution": "$x^4+ax^2+bx-1=(x^2-1)Q(x)+2x+3$\n양변에 $x=1$을 대입하면 $1+a+b-1=5 \\implies a+b=5$\n$x=-1$을 대입하면 $1+a-b-1=1 \\implies a-b=1$\n두 식을 연립하면 $a=3$, $b=2$이다.\n$Q(x)$를 $x+2$로 나눈 나머지는 $Q(-2)$이므로 $x=-2$를 대입하면\n$(-2)^4+3(-2)^2+2(-2)-1=((-2)^2-1)Q(-2)+2(-2)+3$\n$16+12-4-1=3Q(-2)-1 \\implies 24=3Q(-2) \\implies Q(-2)=8$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "나머지정리와 몫의 함숫값 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수치 대입만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다항식의 나눗셈 항등식에서 미정계수를 먼저 구한 뒤 몫 $Q(x)$를 일차식으로 나눈 나머지를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$x=\\pm 1$을 대입해 $a=3, b=2$를 구한 뒤 $x=-2$를 대입해 $Q(-2)$를 계산한다.",
    "decisiveStep": "$23=3Q(-2)-1$에서 $Q(-2)=8$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "고차식 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "$x=\\pm 1$을 대입해 $a=3, b=2$를 구한 뒤 $x=-2$를 대입해 $Q(-2)$를 계산한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_효천고_1학기_중간_고1_유사2_Q05",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "$x+2$로 나누었을 때의 나머지는?"
          }
        ],
        "method": [
          {
            "term": "수치대입법",
            "src": "solution",
            "quote": "양변에 $x=1$을 대입하면",
            "evidenceType": "IMPLIED",
            "justification": "항등식에 x=1, -1, -2를 차례로 대입함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $x^4+ax^2+bx-1$을"
          }
        ],
        "condition": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "나머지가 $2x+3$이다."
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
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 3.5,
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
    "content": "등식 $(2x-1)^7=a_7x^7+a_6x^6+\\cdots+a_1x+a_0$이 모든 실수 $x$에 대하여 성립할 때, $a_1+a_3+a_5+a_7$의 값은? [3.5점]",
    "choices": [
      "$1094$",
      "$1095$",
      "$1096$",
      "$1097$",
      "$1098$"
    ],
    "answer": "①",
    "solution": "주어진 항등식에 $x=1$을 대입하면\n$a_7+a_6+\\cdots+a_1+a_0=(2-1)^7=1$\n$x=-1$을 대입하면\n$-a_7+a_6-\\cdots-a_1+a_0=(-2-1)^7=-2187$\n첫 번째 식에서 두 번째 식을 빼면\n$2(a_1+a_3+a_5+a_7)=1-(-2187)=2188$\n따라서 $a_1+a_3+a_5+a_7=1094$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "항등식의 계수 합 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "x=1, -1 대입 후 뺄셈만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "칠차식의 항등식 전개에서 $x=1$과 $x=-1$을 대입해 홀수 차수 항의 계수 합을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$x=1$과 $x=-1$을 대입한 두 식을 빼서 $2(a_1+a_3+a_5+a_7)$을 구한다.",
    "decisiveStep": "$2(a_1+a_3+a_5+a_7)=1-(-2187)=2188$에서 $1094$를 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "항등식",
      "l4": "수치대입법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
      "templateKey": "TPL_H1_IDENTITY_SPECIAL_VALUE",
      "why": "$x=1$과 $x=-1$을 대입한 두 식을 빼서 $2(a_1+a_3+a_5+a_7)$을 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_효천고_1학기_중간_고1_유사2_Q06",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$a_1+a_3+a_5+a_7$의 값은?"
          }
        ],
        "method": [
          {
            "term": "수치대입법",
            "src": "solution",
            "quote": "주어진 항등식에 $x=1$을 대입하면",
            "evidenceType": "IMPLIED",
            "justification": "x=1과 x=-1을 대입해 홀수 차수 계수의 합을 구함"
          }
        ],
        "given": [
          {
            "term": "등식",
            "src": "stem",
            "quote": "등식 $(2x-1)^7=a_7x^7+a_6x^6+\\cdots+a_1x+a_0$이"
          }
        ],
        "condition": [
          {
            "term": "항등식",
            "src": "stem",
            "quote": "모든 실수 $x$에 대하여 성립할 때",
            "evidenceType": "IMPLIED",
            "justification": "모든 실수 x에 대해 성립하는 항등식 조건"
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
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H15-SA-04-COMPLEX_OPERATION",
    "category": "복소수 > 복소수의 연산",
    "tags": [
      "복소수",
      "복소수의 연산",
      "사칙연산"
    ],
    "content": "등식 $\\dfrac{\\sqrt{x+2}}{\\sqrt{x-5}}=-\\sqrt{\\dfrac{x+2}{x-5}}$를 만족시키는 $x\\ne -2$인 모든 실수 $x$에 대하여 $|x+2|-|x-7|=ax+b$가 성립한다. 두 실수 $a$, $b$에 대하여 $a+b$의 값은? [3.6점]",
    "choices": [
      "$-7$",
      "$-3$",
      "$0$",
      "$3$",
      "$7$"
    ],
    "answer": "②",
    "solution": "$x\\ne -2$이고 $\\dfrac{\\sqrt{x+2}}{\\sqrt{x-5}}=-\\sqrt{\\dfrac{x+2}{x-5}}$이므로 $x+2>0$이고 $x-5<0$, 즉 $-2<x<5$이다.\n이 범위에서 $x+2>0$, $x-7<0$이므로\n$|x+2|-|x-7|=(x+2)-\\{-(x-7)\\}=2x-5=ax+b$\n따라서 $a=2$, $b=-5$이므로 $a+b=2+(-5)=-3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "음수의 제곱근과 절댓값 식 정리 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "부호 판정 및 절댓값 해제만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수의 제곱근 나눗셈 성질로 $x$의 범위를 결정한 뒤 절댓값 기호를 풀어 일차식의 계수를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$x+2>0$과 $x-5<0$에서 $-2<x<5$를 구하고 $|x+2|-|x-7|$을 간단히 한다.",
    "decisiveStep": "$(x+2)+(x-7)=2x-5$에서 $a=2, b=-5$를 구해 $a+b=-3$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 연산",
      "l4": "사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION",
      "why": "$x+2>0$과 $x-5<0$에서 $-2<x<5$를 구하고 $|x+2|-|x-7|$을 간단히 한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_효천고_1학기_중간_고1_유사2_Q07",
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
            "term": "절댓값",
            "src": "stem",
            "quote": "$|x+2|-|x-7|=ax+b$가 성립한다.",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "등식",
            "src": "stem",
            "quote": "등식 $\\dfrac{\\sqrt{x+2}}{\\sqrt{x-5}}=-\\sqrt{\\dfrac{x+2}{x-5}}$를 만족시키는"
          }
        ],
        "condition": [
          {
            "term": "실수",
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
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "templateKey": "TPL_H1_COMPLEX_OPERATION_NEGATIVE_ROOT",
    "rpmPrimaryRecordId": "H1-RPM-023",
    "subUnit": "복소수의 계산",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "복소수",
    "standardUnitOrder": 4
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
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "category": "이차방정식과 이차함수 > 최대·최소",
    "tags": [
      "이차방정식과 이차함수",
      "최대·최소",
      "조건식 활용"
    ],
    "content": "두 실수 $x$, $y$에 대하여 $-2\\le x\\le 4$이고 $x+2y=6$일 때, $xy$의 최댓값을 $M$, 최솟값을 $m$이라 하자. $M+m$의 값은? [3.7점]",
    "choices": [
      "$-\\dfrac{7}{2}$",
      "$-\\dfrac{5}{2}$",
      "$\\dfrac{5}{2}$",
      "$\\dfrac{7}{2}$",
      "$\\dfrac{25}{2}$"
    ],
    "answer": "①",
    "solution": "$x+2y=6$에서 $y=3-\\dfrac{1}{2}x$이므로\n$xy=x\\left(3-\\dfrac{1}{2}x\\right)=-\\dfrac{1}{2}x^2+3x=-\\dfrac{1}{2}(x-3)^2+\\dfrac{9}{2}$\n$-2\\le x\\le 4$에서 $x=3$일 때 최댓값 $M=\\dfrac{9}{2}$이고,\n$x=-2$일 때 최솟값 $m=-2(3+1)=-8$이다.\n따라서 $M+m=\\dfrac{9}{2}+(-8)=-\\dfrac{7}{2}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조건식이 있는 이차함수 최대·최소 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "한 문자 소거 및 표준형 변형만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차관계식이 주어진 두 변수의 곱을 한 문자의 이차함수로 나타내어 제한 구간에서 최댓값과 최솟값의 합을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$y=3-\\frac{1}{2}x$를 대입해 $xy=-\\frac{1}{2}(x-3)^2+\\frac{9}{2}$의 최대·최소를 구한다.",
    "decisiveStep": "$M=\\frac{9}{2}$, $m=-8$을 구해 $M+m=-\\frac{7}{2}$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "조건식 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_MODEL",
      "why": "$y=3-\\frac{1}{2}x$를 대입해 $xy=-\\frac{1}{2}(x-3)^2+\\frac{9}{2}$의 최대·최소를 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_효천고_1학기_중간_고1_유사2_Q08",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$M+m$의 값은?"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "$xy=x\\left(3-\\dfrac{1}{2}x\\right)=-\\dfrac{1}{2}x^2+3x=-\\dfrac{1}{2}(x-3)^2+\\dfrac{9}{2}$",
            "evidenceType": "IMPLIED",
            "justification": "한 문자로 정리한 이차식을 완전제곱식으로 변형함"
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
            "term": "최댓값",
            "src": "stem",
            "quote": "$xy$의 최댓값을 $M$, 최솟값을 $m$이라 하자."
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
    "content": "다항식 $x^2+2xy-3y^2-2x+10y+k$가 $x$, $y$에 대한 두 일차식의 곱으로 인수분해되도록 하는 상수 $k$의 값은? [3.8점]",
    "choices": [
      "$-12$",
      "$-10$",
      "$-9$",
      "$-8$",
      "$-6$"
    ],
    "answer": "④",
    "solution": "$x^2+2xy-3y^2=(x+3y)(x-y)$이므로 주어진 다항식이 $(x+3y+a)(x-y+b)$로 인수분해된다고 하자.\n전개하면 $x^2+2xy-3y^2+(a+b)x+(3b-a)y+ab$이므로\n$a+b=-2$, $3b-a=10$\n두 식을 더하면 $4b=8 \\implies b=2$, $a=-4$이다.\n따라서 $k=ab=(-4)\\cdot 2=-8$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이변수 이차식 인수분해 계수 결정 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "계수 비교 연립방정식 풀이만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이변수 이차식이 두 일차식의 곱으로 인수분해될 때 이차항의 인수분해를 이용해 상수항을 결정하는 문항이다.",
    "level": "중",
    "primaryMethod": "$(x+3y+a)(x-y+b)$를 전개해 $x, y$의 계수를 비교한다.",
    "decisiveStep": "$a+b=-2, 3b-a=10$에서 $a=-4, b=2$를 구해 $k=ab=-8$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "이차식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
      "why": "$(x+3y+a)(x-y+b)$를 전개해 $x, y$의 계수를 비교한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_효천고_1학기_중간_고1_유사2_Q09",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "계수",
            "src": "stem",
            "quote": "상수 $k$의 값은?",
            "evidenceType": "IMPLIED",
            "justification": "인수분해 조건을 만족하는 상수항 k를 구함"
          }
        ],
        "method": [
          {
            "term": "계수비교",
            "src": "solution",
            "quote": "$a+b=-2$, $3b-a=10$",
            "evidenceType": "IMPLIED",
            "justification": "두 일차식의 곱을 전개해 x와 y의 계수를 비교함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $x^2+2xy-3y^2-2x+10y+k$가"
          }
        ],
        "condition": [
          {
            "term": "인수분해",
            "src": "stem",
            "quote": "두 일차식의 곱으로 인수분해되도록 하는",
            "evidenceType": "IMPLIED",
            "justification": "두 일차식의 곱으로 분해되는 조건"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_POLY_FACTORIZATION_COEFFICIENT",
    "rpmPrimaryRecordId": "H1-RPM-017",
    "subUnit": "인수분해",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "인수분해",
    "standardUnitOrder": 3
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 3.9,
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
    "content": "이차함수 $y=x^2+2ax-4a-13$의 그래프는 실수 $a$의 값에 관계없이 항상 점 $P$를 지난다. 점 $P$가 이 이차함수 그래프의 꼭짓점일 때, 이 이차함수의 그래프와 $x$축이 만나는 두 점 사이의 거리는? [3.9점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "⑤",
    "solution": "주어진 식을 $a$에 대하여 정리하면 $a(2x-4)+(x^2-13-y)=0$이다.\n$a$의 값에 관계없이 성립하므로 $2x-4=0 \\implies x=2$, $y=2^2-13=-9$, 즉 정점은 $P(2, -9)$이다.\n점 $P(2, -9)$가 꼭짓점이므로 이차함수는 $y=(x-2)^2-9$이다.\n$y=0$이라 하면 $(x-2)^2=9 \\implies x-2=\\pm 3 \\implies x=5$ 또는 $x=-1$이다.\n따라서 $x$축과 만나는 두 점 사이의 거리는 $5-(-1)=6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "정점과 꼭짓점 조건 이차함수 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "항등식 정점 추출 후 x절편 계산만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "매개변수 $a$에 관계없이 지나는 정점이 꼭짓점이 되도록 이차함수를 결정한 뒤 $x$축과의 두 교점 사이 거리를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$a(2x-4)+(x^2-13-y)=0$에서 정점 $P(2, -9)$를 구하고 꼭짓점 조건 $x=-a=2$로 $a=-2$를 확정한다.",
    "decisiveStep": "$(x-2)^2-9=0$의 두 근 $5, -1$ 사이의 거리 $6$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "그래프와 근",
      "l4": "x축과의 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY",
      "why": "$a(2x-4)+(x^2-13-y)=0$에서 정점 $P(2, -9)$를 구하고 꼭짓점 조건 $x=-a=2$로 $a=-2$를 확정한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_효천고_1학기_중간_고1_유사2_Q10",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "거리",
            "src": "stem",
            "quote": "$x$축이 만나는 두 점 사이의 거리는?"
          }
        ],
        "method": [
          {
            "term": "꼭짓점",
            "src": "stem",
            "quote": "점 $P$가 이 이차함수 그래프의 꼭짓점일 때",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2+2ax-4a-13$의 그래프는"
          }
        ],
        "condition": [
          {
            "term": "항등식",
            "src": "stem",
            "quote": "실수 $a$의 값에 관계없이",
            "evidenceType": "IMPLIED",
            "justification": "매개변수 a에 대한 항등식 정점 조건"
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
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-DISCRIMINANT",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "이차방정식과 이차함수 > 그래프와 근",
    "tags": [
      "이차방정식과 이차함수",
      "그래프와 근",
      "판별식과 위치"
    ],
    "content": "어느 디자이너가 아래 <조건>에 맞는 직사각형 모양의 정원을 만들 수 없다고 하였다. 정원을 만들 수 있도록 조건을 수정하는 방법으로 옳지 않은 것은? [4.0점]\n<조건>\n- 정원의 둘레의 길이는 $80\\text{m}$이어야 한다.\n- 정원의 넓이는 $500\\text{m}^2$이어야 한다.",
    "choices": [
      "둘레의 길이는 그대로 두고, 넓이를 $400\\text{m}^2$ 이하로 한다.",
      "넓이는 그대로 두고, 둘레의 길이를 $90\\text{m}$ 이상으로 한다.",
      "둘레의 길이를 $100\\text{m}$로 하고, 넓이를 $625\\text{m}^2$ 이하로 한다.",
      "넓이를 $250\\text{m}^2$로 하고, 둘레의 길이를 $60\\text{m}$ 이하로 한다.",
      "둘레의 길이를 $88\\text{m}$로 하고, 넓이를 $480\\text{m}^2$ 이하로 한다."
    ],
    "answer": "④",
    "solution": "둘레의 길이를 $P$, 넓이를 $S$, 가로와 세로의 길이를 각각 $x, y$ ($x>0, y>0$)라 하면 $x+y=\\dfrac{P}{2}$, $xy=S$이다.\n$x, y$를 두 근으로 하는 이차방정식 $t^2-\\dfrac{P}{2}t+S=0$이 양의 실근을 가지려면 판별식 $D=\\left(\\dfrac{P}{2}\\right)^2-4S\\ge 0$, 즉 $P^2\\ge 16S$이어야 한다.\n① $80^2=6400\\ge 16\\cdot 400=6400$ (가능)\n② $90^2=8100\\ge 16\\cdot 500=8000$ (가능)\n③ $100^2=10000\\ge 16\\cdot 625=10000$ (가능)\n④ $60^2=3600<16\\cdot 250=4000$ (불가능)\n⑤ $88^2=7744\\ge 16\\cdot 480=7680$ (가능)\n따라서 옳지 않은 것은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "실생활 이차방정식 실근 판별식 활용 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 부등식 대조만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직사각형의 둘레와 넓이 조건을 이차방정식의 실근 존재 조건($P^2\\ge 16S$)으로 해석해 실현 불가능한 수정안을 가려내는 문항이다.",
    "level": "중",
    "primaryMethod": "가로 $x$, 세로 $y$에 대해 $x+y=\\frac{P}{2}, xy=S$의 판별식 조건 $P^2\\ge 16S$를 각 선지에 적용한다.",
    "decisiveStep": "④에서 $60^2=3600<16\\times 250=4000$이므로 실현 불가능함을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "그래프와 근",
      "l4": "판별식과 위치"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY",
      "why": "가로 $x$, 세로 $y$에 대해 $x+y=\\frac{P}{2}, xy=S$의 판별식 조건 $P^2\\ge 16S$를 각 선지에 적용한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_효천고_1학기_중간_고1_유사2_Q11",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "직사각형",
            "src": "stem",
            "quote": "직사각형 모양의 정원을 만들 수 없다고 하였다."
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D=\\left(\\dfrac{P}{2}\\right)^2-4S\\ge 0$",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "둘레",
            "src": "stem",
            "quote": "정원의 둘레의 길이는 $80\\text{m}$이어야 한다."
          }
        ],
        "condition": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "정원의 넓이는 $500\\text{m}^2$이어야 한다."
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
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "wide",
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
    "content": "임의의 두 복소수 $\\alpha$, $\\beta$에 대하여 <보기>에서 옳은 것만을 있는 대로 고른 것은? (단, $\\bar{\\alpha}$, $\\bar{\\beta}$는 각각 $\\alpha$, $\\beta$의 켤레복소수이다.) [4.1점]\n<보기>\nㄱ. $\\alpha+\\bar{\\beta}=0$이면 $\\alpha+\\beta$는 순허수이다.\nㄴ. $\\alpha\\bar{\\alpha}+\\beta\\bar{\\beta}=0$이면 $\\alpha=\\beta=0$이다.\nㄷ. $\\alpha^2+\\beta^2=0$이면 $\\alpha=\\beta=0$이다.",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄷ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ"
    ],
    "answer": "②",
    "solution": "ㄱ. $\\alpha=\\beta=0$이면 $\\alpha+\\bar{\\beta}=0$이지만 $\\alpha+\\beta=0$은 실수이므로 순허수가 아니다. (거짓)\nㄴ. $\\alpha=a+bi, \\beta=c+di$ ($a, b, c, d$는 실수)라 하면 $\\alpha\\bar{\\alpha}+\\beta\\bar{\\beta}=a^2+b^2+c^2+d^2=0$이므로 $a=b=c=d=0$, 즉 $\\alpha=\\beta=0$이다. (참)\nㄷ. $\\alpha=1, \\beta=i$이면 $\\alpha^2+\\beta^2=1-1=0$이지만 $\\alpha\\ne 0, \\beta\\ne 0$이다. (거짓)\n따라서 옳은 것은 ㄴ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수와 켤레복소수 명제 판별 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "성분 대입과 반례 제시만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "임의의 두 복소수와 켤레복소수에 관한 명제의 참·거짓을 반례와 절댓값 성질로 판별하는 문항이다.",
    "level": "중",
    "primaryMethod": "$\\alpha=a+bi, \\beta=c+di$로 두고 0 반례(ㄱ)와 허수 반례(ㄷ)를 확인한다.",
    "decisiveStep": "ㄴ은 $(a^2+b^2)+(c^2+d^2)=0$에서 $\\alpha=\\beta=0$이 성립하므로 ㄴ만 참임을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 연산",
      "l4": "켤레복소수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_CONJUGATE_NORM",
      "why": "$\\alpha=a+bi, \\beta=c+di$로 두고 0 반례(ㄱ)와 허수 반례(ㄷ)를 확인한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_효천고_1학기_중간_고1_유사2_Q12",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "임의의 두 복소수 $\\alpha$, $\\beta$에 대하여"
          }
        ],
        "method": [
          {
            "term": "켤레복소수",
            "src": "stem",
            "quote": "$\\bar{\\alpha}$, $\\bar{\\beta}$는 각각 $\\alpha$, $\\beta$의 켤레복소수이다.",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "임의의 두 복소수 $\\alpha$, $\\beta$에 대하여"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "solution",
            "quote": "($a, b, c, d$는 실수)라 하면"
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
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "category": "이차방정식과 이차함수 > 최대·최소",
    "tags": [
      "이차방정식과 이차함수",
      "최대·최소",
      "구간 최대·최소"
    ],
    "content": "$-1\\le x\\le 2$에서 함수 $y=(x^2-2x-1)^2-4(x^2-2x)+3$의 최댓값을 $M$, 최솟값을 $m$이라 할 때, $M-m$의 값은? [4.2점]",
    "choices": [
      "$12$",
      "$16$",
      "$18$",
      "$20$",
      "$24$"
    ],
    "answer": "②",
    "solution": "$t=x^2-2x=(x-1)^2-1$이라 하면 $-1\\le x\\le 2$에서\n$x=1$일 때 최솟값 $-1$, $x=-1$일 때 최댓값 $(-1)^2-2(-1)=3$을 가지므로 $-1\\le t\\le 3$이다.\n$y=(t-1)^2-4t+3=t^2-6t+4=(t-3)^2-5$\n$-1\\le t\\le 3$에서 $t=3$일 때 최솟값 $m=-5$, $t=-1$일 때 최댓값 $M=(-1-3)^2-5=11$이다.\n따라서 $M-m=11-(-5)=16$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "치환을 이용한 사차함수 최대·최소 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "치환 범위 산정 후 이차함수 최대·최소 계산으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제한된 구간에서 공통부분을 치환하여 사차함수의 최댓값과 최솟값의 차를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$t=x^2-2x$로 치환하여 $-1\\le x\\le 2$에서 $-1\\le t\\le 3$을 구하고 $y=(t-3)^2-5$의 최대·최소를 구한다.",
    "decisiveStep": "$M=11$, $m=-5$를 구해 $M-m=16$을 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "$t=x^2-2x$로 치환하여 $-1\\le x\\le 2$에서 $-1\\le t\\le 3$을 구하고 $y=(t-3)^2-5$의 최대·최소를 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_효천고_1학기_중간_고1_유사2_Q13",
      "format": "객관식",
      "slots": {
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
            "quote": "$t=x^2-2x=(x-1)^2-1$이라 하면",
            "evidenceType": "IMPLIED",
            "justification": "공통 이차식을 t로 치환해 범위를 구함"
          }
        ],
        "given": [
          {
            "term": "함수",
            "src": "stem",
            "quote": "함수 $y=(x^2-2x-1)^2-4(x^2-2x)+3$의"
          }
        ],
        "condition": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "최댓값을 $M$, 최솟값을 $m$이라 할 때"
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
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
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
    "content": "이차방정식 $x^2-4x+2=0$의 두 근을 $\\alpha$, $\\beta$라 할 때, $f(\\alpha)=3\\beta$, $f(\\beta)=3\\alpha$, $f(0)=10$을 만족시키는 이차식 $f(x)$에 대하여 이차방정식 $f(x)=0$의 두 근의 합은? [4.3점]",
    "choices": [
      "$-4$",
      "$-1$",
      "$0$",
      "$1$",
      "$4$"
    ],
    "answer": "④",
    "solution": "이차방정식 $x^2-4x+2=0$에서 근과 계수의 관계에 의하여 $\\alpha+\\beta=4$이므로 $\\beta=4-\\alpha$, $\\alpha=4-\\beta$이다.\n따라서 $f(\\alpha)=3(4-\\alpha)=12-3\\alpha$, $f(\\beta)=12-3\\beta$이므로\n방정식 $f(x)-(12-3x)=0$의 두 근이 $\\alpha, \\beta$이다.\n$f(x)-12+3x=a(x^2-4x+2)$ ($a\\ne 0$)라 두면 $f(0)=10$이므로\n$10-12=2a \\implies a=-1$\n그러므로 $f(x)=-(x^2-4x+2)+12-3x=-x^2+x+10$이다.\n따라서 이차방정식 $-x^2+x+10=0$의 두 근의 합은 $-\\dfrac{1}{-1}=1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 근과 대칭 함숫값 조건 이차식 구성 심화 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계 치환 후 인수정리 식 작성만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "서로 다른 두 근이 엇갈린 함숫값 조건 $f(\\alpha)=3\\beta, f(\\beta)=3\\alpha$를 두 근의 합 $\\alpha+\\beta=4$로 단일 문자 식으로 통일해 이차식을 결정하는 심화 문항이다.",
    "level": "상",
    "primaryMethod": "$\\beta=4-\\alpha$를 대입해 $f(x)-(12-3x)=a(x^2-4x+2)$를 세우고 $f(0)=10$으로 $a=-1$을 구한다.",
    "decisiveStep": "$f(x)=-x^2+x+10$을 구해 $f(x)=0$의 두 근의 합 $1$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근으로 방정식 구성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_TRANSFORMED_ROOT",
      "why": "$\\beta=4-\\alpha$를 대입해 $f(x)-(12-3x)=a(x^2-4x+2)$를 세우고 $f(0)=10$으로 $a=-1$을 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_효천고_1학기_중간_고1_유사2_Q14",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "이차방정식 $f(x)=0$의 두 근의 합은?"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계에 의하여 $\\alpha+\\beta=4$이므로",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2-4x+2=0$의 두 근을 $\\alpha$, $\\beta$라 할 때"
          }
        ],
        "condition": [
          {
            "term": "이차식",
            "src": "stem",
            "quote": "만족시키는 이차식 $f(x)$에 대하여"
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
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.4,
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
    "content": "모든 실수 $x$에 대하여 등식 $8x^3-4x+3=a(2x+1)^3+b(2x+1)^2+c(2x+1)+d$가 성립할 때, $a+2b+3c+4d$의 값은? [4.4점]",
    "choices": [
      "$10$",
      "$14$",
      "$18$",
      "$22$",
      "$26$"
    ],
    "answer": "②",
    "solution": "$t=2x+1$이라 하면 $2x=t-1$이므로\n$8x^3-4x+3=(2x)^3-2(2x)+3=(t-1)^3-2(t-1)+3$\n$=(t^3-3t^2+3t-1)-2t+2+3=t^3-3t^2+t+4$\n따라서 $a=1$, $b=-3$, $c=1$, $d=4$이므로\n$a+2b+3c+4d=1+2(-3)+3(1)+4(4)=1-6+3+16=14$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "치환을 이용한 항등식 계수 결정 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "치환 전개 후 계수 비교만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$2x+1$을 치환해 삼차항등식의 계수를 한 번에 구한 뒤 계수의 가중합을 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "$t=2x+1$로 치환하여 $8x^3-4x+3=(t-1)^3-2(t-1)+3$을 전개한다.",
    "decisiveStep": "$a=1, b=-3, c=1, d=4$를 구해 $a+2b+3c+4d=14$를 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "항등식",
      "l4": "수치대입법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
      "templateKey": "TPL_H1_IDENTITY_SPECIAL_VALUE",
      "why": "$t=2x+1$로 치환하여 $8x^3-4x+3=(t-1)^3-2(t-1)+3$을 전개한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_효천고_1학기_중간_고1_유사2_Q15",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$a+2b+3c+4d$의 값은?"
          }
        ],
        "method": [
          {
            "term": "치환",
            "src": "solution",
            "quote": "$t=2x+1$이라 하면",
            "evidenceType": "IMPLIED",
            "justification": "2x+1을 t로 치환하여 좌변을 t의 다항식으로 전개함"
          }
        ],
        "given": [
          {
            "term": "등식",
            "src": "stem",
            "quote": "등식 $8x^3-4x+3=a(2x+1)^3+b(2x+1)^2+c(2x+1)+d$가"
          }
        ],
        "condition": [
          {
            "term": "항등식",
            "src": "stem",
            "quote": "모든 실수 $x$에 대하여",
            "evidenceType": "IMPLIED",
            "justification": "모든 실수 x에 대해 성립하는 항등식 조건"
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
    "rpmPrimaryRecordId": "H1-RPM-007",
    "subUnit": "항등식과 계수비교",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "항등식과 나머지정리",
    "standardUnitOrder": 2
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.5,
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
      "교점 개수"
    ],
    "content": "직선 $y=m(x-t)-2t+10$이 실수 $m$의 값에 관계없이 항상 이차함수 $y=x^2-6x+5$의 그래프와 만나도록 하는 실수 $t$의 값의 범위는? [4.5점]",
    "choices": [
      "$-5\\le t\\le 1$",
      "$-2\\le t\\le 4$",
      "$-1\\le t\\le 5$",
      "$1\\le t\\le 5$",
      "$-1\\le t\\le 6$"
    ],
    "answer": "③",
    "solution": "직선 $y=m(x-t)-2t+10$은 실수 $m$의 값에 관계없이 항상 점 $(t, -2t+10)$을 지난다.\n이 직선이 기울기 $m$의 값에 관계없이 아래로 볼록한 포물선 $y=x^2-6x+5$와 항상 만나려면 정점 $(t, -2t+10)$이 포물선 위 또는 내부에 있어야 한다.\n즉, $-2t+10\\ge t^2-6t+5 \\implies t^2-4t-5\\le 0 \\implies (t+1)(t-5)\\le 0$\n따라서 $-1\\le t\\le 5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "정점을 지나는 직선과 포물선의 교점 조건 심화 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "정점 위치 부등식 풀이만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "매개변수 $m$의 값에 관계없이 항상 포물선과 만나기 위한 정점의 위치 조건 또는 이중 판별식 조건을 적용하는 심화 문항이다.",
    "level": "상",
    "primaryMethod": "직선이 항상 지나는 정점 $(t, -2t+10)$이 포물선 $y=x^2-6x+5$ 위쪽 또는 경계에 있어야 함을 이용한다.",
    "decisiveStep": "$-2t+10\\ge t^2-6t+5$에서 $t^2-4t-5\\le 0$을 풀어 $-1\\le t\\le 5$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "교점 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "직선이 항상 지나는 정점 $(t, -2t+10)$이 포물선 $y=x^2-6x+5$ 위쪽 또는 경계에 있어야 함을 이용한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_효천고_1학기_중간_고1_유사2_Q16",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 $t$의 값의 범위는?"
          }
        ],
        "method": [
          {
            "term": "부등식",
            "src": "solution",
            "quote": "정점 $(t, -2t+10)$이 포물선 위 또는 내부에 있어야 한다.",
            "evidenceType": "IMPLIED",
            "justification": "정점이 포물선 내부에 있을 부등식 조건을 세움"
          }
        ],
        "given": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $y=m(x-t)-2t+10$이"
          }
        ],
        "condition": [
          {
            "term": "교점",
            "src": "stem",
            "quote": "그래프와 만나도록 하는",
            "evidenceType": "IMPLIED",
            "justification": "직선과 이차함수 그래프가 항상 만나는 조건"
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
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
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
      "인수 판정"
    ],
    "content": "다항식 $P(x)$와 계수가 실수이고 최고차항의 계수가 $1$인 이차식 $Q(x)$가 모든 실수 $x$에 대하여 $\\{Q(x)\\}^2+\\{Q(x+1)\\}^2=(x-2)P(x)$를 만족시킨다. $P(x)$를 $Q(x)$로 나누었을 때의 나머지를 $R(x)$라 할 때, $R(3)$의 값은? [4.7점]",
    "choices": [
      "$0$",
      "$2$",
      "$4$",
      "$6$",
      "$8$"
    ],
    "answer": "③",
    "solution": "주어진 항등식에 $x=2$를 대입하면 $\\{Q(2)\\}^2+\\{Q(3)\\}^2=0$이다.\n$Q(x)$의 계수가 실수이므로 $Q(2), Q(3)$은 실수이고, 따라서 $Q(2)=0, Q(3)=0$이다.\n$Q(x)$는 최고차항의 계수가 $1$인 이차식이므로 $Q(x)=(x-2)(x-3)$이다.\n이를 항등식에 대입하면\n$(x-2)^2(x-3)^2+(x-1)^2(x-2)^2=(x-2)P(x)$\n$P(x)=(x-2)\\{(x-3)^2+(x-1)^2\\}=2(x-2)(x^2-4x+5)$\n$x^2-4x+5=(x-3)(x-1)+2$이므로\n$P(x)=2(x-1)(x-2)(x-3)+4(x-2)=2(x-1)Q(x)+4x-8$\n따라서 $R(x)=4x-8$이므로 $R(3)=4\\cdot 3-8=4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "실수 제곱합 항등식과 나머지정리 고난도 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수정리와 항등식 나눗셈만으로 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱의 합 항등식 $\\{Q(x)\\}^2+\\{Q(x+1)\\}^2=(x-2)P(x)$에서 실계수 조건을 이용해 $Q(x)$의 두 근을 확정하고 $P(x)$를 $Q(x)$로 나눈 나머지를 구하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "$x=2$를 대입한 $\\{Q(2)\\}^2+\\{Q(3)\\}^2=0$에서 $Q(2)=Q(3)=0$을 도출해 $Q(x)=(x-2)(x-3)$을 확정한다.",
    "decisiveStep": "$P(x)=2(x-2)(x^2-4x+5)=2(x-1)(x-2)(x-3)+4(x-2)$에서 $R(3)=4$를 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "인수정리",
      "l4": "인수 판정"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "$x=2$를 대입한 $\\{Q(2)\\}^2+\\{Q(3)\\}^2=0$에서 $Q(2)=Q(3)=0$을 도출해 $Q(x)=(x-2)(x-3)$을 확정한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_효천고_1학기_중간_고1_유사2_Q17",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "나머지를 $R(x)$라 할 때, $R(3)$의 값은?"
          }
        ],
        "method": [
          {
            "term": "인수정리",
            "src": "solution",
            "quote": "$Q(2)=0, Q(3)=0$이다.",
            "evidenceType": "IMPLIED",
            "justification": "실수 제곱의 합이 0인 성질과 인수정리로 Q(x)를 확정함"
          }
        ],
        "given": [
          {
            "term": "이차식",
            "src": "stem",
            "quote": "이차식 $Q(x)$가"
          }
        ],
        "condition": [
          {
            "term": "항등식",
            "src": "stem",
            "quote": "모든 실수 $x$에 대하여",
            "evidenceType": "IMPLIED",
            "justification": "모든 실수 x에 대해 성립하는 항등식 조건"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_FACTOR_THEOREM",
    "templateKey": "TPL_H1_FACTOR_THEOREM_RESTORE",
    "rpmPrimaryRecordId": "H1-RPM-011",
    "subUnit": "나머지정리와 인수정리",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "항등식과 나머지정리",
    "standardUnitOrder": 2
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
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
    "content": "다항식 $3x^{34}+2x^{33}+4x^{32}+5x^{31}+3x^{30}+2x+1$을 $x^4+x^3+x^2+x+1$로 나누었을 때의 나머지를 $R(x)$라 할 때, $R(2)$의 값은? [4.7점]",
    "choices": [
      "$5$",
      "$7$",
      "$9$",
      "$11$",
      "$13$"
    ],
    "answer": "①",
    "solution": "$x^5-1=(x-1)(x^4+x^3+x^2+x+1)$이므로 $x^5-1$은 $x^4+x^3+x^2+x+1$로 나누어떨어진다.\n$x^{30}=(x^5)^6=(x^5-1)A(x)+1$ 꼴이므로, 주어진 다항식을 $x^4+x^3+x^2+x+1$로 나눈 나머지는\n$3x^4+2x^3+4x^2+5x+3+2x+1=3x^4+2x^3+4x^2+7x+4$\n를 $x^4+x^3+x^2+x+1$로 나눈 나머지와 같다.\n$3x^4+2x^3+4x^2+7x+4=3(x^4+x^3+x^2+x+1)+(-x^3+x^2+4x+1)$\n따라서 $R(x)=-x^3+x^2+4x+1$이므로 $R(2)=-8+4+8+1=5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "고차 다항식의 나눗셈과 주기성 심화 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "x^5-1 인수 성질로 차수 축소 후 나눗셈만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x^5-1=(x-1)(x^4+x^3+x^2+x+1)$의 주기성을 이용해 34차 다항식을 4차 다항식으로 나눈 나머지를 구하는 심화 문항이다.",
    "level": "상",
    "primaryMethod": "$x^5$을 $1$로 치환하는 합동 원리로 $34$차식을 $4$차식으로 낮춘 뒤 $3(x^4+x^3+x^2+x+1)$을 뺀다.",
    "decisiveStep": "$R(x)=-x^3+x^2+4x+1$을 구해 $R(2)=5$를 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "고차식 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "$x^5$을 $1$로 치환하는 합동 원리로 $34$차식을 $4$차식으로 낮춘 뒤 $3(x^4+x^3+x^2+x+1)$을 뺀다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_효천고_1학기_중간_고1_유사2_Q18",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "나머지를 $R(x)$라 할 때, $R(2)$의 값은?"
          }
        ],
        "method": [
          {
            "term": "다항식의나눗셈",
            "src": "stem",
            "quote": "$x^4+x^3+x^2+x+1$로 나누었을 때의 나머지를",
            "evidenceType": "IMPLIED",
            "justification": "x^5-1의 인수를 이용해 고차식의 차수를 낮추어 나머지를 구함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $3x^{34}+2x^{33}+4x^{32}+5x^{31}+3x^{30}+2x+1$을"
          }
        ],
        "condition": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "나머지를 $R(x)$라 할 때"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
    "templateKey": "TPL_H1_REMAINDER_THEOREM_REDUCE",
    "rpmPrimaryRecordId": "H1-RPM-010",
    "subUnit": "나머지정리와 인수정리",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "항등식과 나머지정리",
    "standardUnitOrder": 2
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 5,
    "questionType": "단답형",
    "layoutTag": "wide",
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
    "content": "이차방정식 $x^2-6x+a=0$의 서로 다른 두 실근이 모두 $1$보다 클 때, 정수 $a$의 개수를 구하시오. [5.0점]",
    "choices": [],
    "answer": "$3$",
    "solution": "$f(x)=x^2-6x+a$라 하면 그래프의 축은 $x=3>1$이다.\n서로 다른 두 실근이 모두 $1$보다 크려면\n1) 판별식: $\\dfrac{D}{4}=9-a>0 \\implies a<9$\n2) 경계값: $f(1)=1-6+a>0 \\implies a>5$\n따라서 $5<a<9$이므로 정수 $a$는 $6, 7, 8$로 $3$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식 근의 분리 단답형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식과 경계값 부등식만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식의 서로 다른 두 실근이 모두 $1$보다 클 조건을 판별식, 축, 경계값으로 구해 정수 개수를 세는 단답형 문항이다.",
    "level": "중",
    "primaryMethod": "$\\frac{D}{4}=9-a>0$, 축 $x=3>1$, $f(1)=a-5>0$을 연립해 $5<a<9$를 구한다.",
    "decisiveStep": "$5<a<9$를 만족시키는 정수 $a=6, 7, 8$의 개수 $3$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "그래프와 근",
      "l4": "판별식과 위치"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY",
      "why": "$\\frac{D}{4}=9-a>0$, 축 $x=3>1$, $f(1)=a-5>0$을 연립해 $5<a<9$를 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_효천고_1학기_중간_고1_유사2_Q19",
      "format": "단답형",
      "slots": {
        "goal": [
          {
            "term": "개수",
            "src": "stem",
            "quote": "정수 $a$의 개수를 구하시오."
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "1) 판별식:",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2-6x+a=0$의"
          }
        ],
        "condition": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "서로 다른 두 실근이 모두 $1$보다 클 때"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_GRAPH_INTERSECTION_ROOT_LOCATION",
    "rpmPrimaryRecordId": "H1-RPM-034",
    "subUnit": "이차방정식과 이차함수의 관계",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "이차방정식",
    "standardUnitOrder": 5
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 6,
    "questionType": "단답형",
    "layoutTag": "wide",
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
    "content": "삼각형의 세 변의 길이 $a$, $b$, $c$가 $a^3+a^2b-ab^2-b^3-ac^2+bc^2=0$을 만족시킬 때, 이 삼각형은 어떤 삼각형인지 구하시오. [6.0점]",
    "choices": [],
    "answer": "$a=b$인 이등변삼각형",
    "solution": "주어진 식을 인수분해하면\n$a^2(a+b)-b^2(a+b)-c^2(a-b)=(a+b)(a^2-b^2)-c^2(a-b)$\n$=(a-b)\\{(a+b)^2-c^2\\}=(a-b)(a+b+c)(a+b-c)=0$\n삼각형의 세 변의 길이이므로 $a+b+c>0$이고 $a+b>c$, 즉 $a+b-c>0$이다.\n따라서 $a-b=0 \\implies a=b$인 이등변삼각형이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각형 세 변 인수분해 판별 단답형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해 및 삼각형 결정조건 적용만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각형의 세 변의 길이에 관한 삼차식을 인수분해하고 삼각형 결정조건 $a+b>c$를 적용해 삼각형의 종류를 판별하는 단답형 문항이다.",
    "level": "중",
    "primaryMethod": "$a-b$로 묶어 $(a-b)\\{(a+b)^2-c^2\\}=0$으로 인수분해한다.",
    "decisiveStep": "삼각형 변의 조건 $a+b>c$에 의해 $(a+b)^2-c^2>0$이므로 $a=b$인 이등변삼각형임을 확정한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해의 활용",
      "l4": "조건식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_APPLICATION",
      "why": "$a-b$로 묶어 $(a-b)\\{(a+b)^2-c^2\\}=0$으로 인수분해한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_효천고_1학기_중간_고1_유사2_Q20",
      "format": "단답형",
      "slots": {
        "goal": [
          {
            "term": "이등변삼각형",
            "src": "solution",
            "quote": "이등변삼각형이다."
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "주어진 식을 인수분해하면",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "삼각형",
            "src": "stem",
            "quote": "삼각형의 세 변의 길이 $a$, $b$, $c$가"
          }
        ],
        "condition": [
          {
            "term": "삼각형의결정조건",
            "src": "solution",
            "quote": "삼각형의 세 변의 길이이므로 $a+b+c>0$이고 $a+b>c$",
            "evidenceType": "IMPLIED",
            "justification": "삼각형의 두 변의 합이 나머지 한 변보다 크다는 결정조건을 적용함"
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
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 6,
    "questionType": "단답형",
    "layoutTag": "wide",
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
    "content": "이차방정식 $x^2+(a-1)x+a+2=0$이 두 정수근을 갖도록 하는 모든 정수 $a$의 값의 합을 구하시오. [6.0점]",
    "choices": [],
    "answer": "$12$",
    "solution": "두 정수근을 $\\alpha, \\beta$라 하면 근과 계수의 관계에 의하여 $\\alpha+\\beta=1-a$, $\\alpha\\beta=a+2$이다.\n두 식을 더하여 $a$를 소거하면\n$\\alpha+\\beta+\\alpha\\beta=3 \\implies (\\alpha+1)(\\beta+1)=4$\n$\\alpha+1, \\beta+1$이 모두 정수이므로 $(\\alpha+1, \\beta+1)$은\n$(1, 4), (4, 1), (2, 2), (-1, -4), (-4, -1), (-2, -2)$이다.\n따라서 $(\\alpha, \\beta)$는 $(0, 3), (3, 0), (1, 1), (-2, -5), (-5, -2), (-3, -3)$이고,\n각 경우에 $a=1-(\\alpha+\\beta)$를 구하면 $a=-2, -1, 8, 7$이다.\n그러므로 모든 정수 $a$의 값의 합은 $-2+(-1)+8+7=12$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "정수근 조건 부정방정식 단답형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계 소거 및 약수 분해만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식이 두 정수근을 가질 조건에서 근과 계수의 관계로 $a$를 소거해 정수 부정방정식을 푸는 단답형 문항이다.",
    "level": "상",
    "primaryMethod": "$\\alpha+\\beta=1-a, \\alpha\\beta=a+2$에서 $a$를 소거해 $(\\alpha+1)(\\beta+1)=4$를 푼다.",
    "decisiveStep": "가능한 정수 $a=-2, -1, 8, 7$을 모두 구해 합 $12$를 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 근",
      "l4": "인수분해·근의 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "$\\alpha+\\beta=1-a, \\alpha\\beta=a+2$에서 $a$를 소거해 $(\\alpha+1)(\\beta+1)=4$를 푼다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_효천고_1학기_중간_고1_유사2_Q21",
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
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계에 의하여 $\\alpha+\\beta=1-a$, $\\alpha\\beta=a+2$이다.",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2+(a-1)x+a+2=0$이"
          }
        ],
        "condition": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "두 정수근을 갖도록 하는"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_ROOT_COEFFICIENT_RELATION_EQUATION",
    "rpmPrimaryRecordId": "H1-RPM-027",
    "subUnit": "이차방정식의 풀이",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "이차방정식",
    "standardUnitOrder": 5
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 6,
    "questionType": "단답형",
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
      "구간 최대·최소"
    ],
    "content": "$0\\le x\\le 4$에서 이차함수 $f(x)=x^2-2ax+a$의 최댓값을 $M$, 최솟값을 $m$이라 할 때, $M-m=24$를 만족시키는 모든 실수 $a$의 값의 합을 구하시오. [6.0점]",
    "choices": [],
    "answer": "$4$",
    "solution": "$f(x)=(x-a)^2-a^2+a$의 축은 $x=a$이고 구간 $[0, 4]$의 중점은 $x=2$이다.\n1) $a<0$일 때: $M=f(4)=16-7a$, $m=f(0)=a$이므로 $M-m=16-8a=24 \\implies a=-1$ (적합)\n2) $0\\le a\\le 2$일 때: $M=f(4)=16-7a$, $m=f(a)=-a^2+a$이므로 $M-m=(a-4)^2=24 \\implies a=4\\pm 2\\sqrt{6}$ (범위 밖)\n3) $2<a\\le 4$일 때: $M=f(0)=a$, $m=f(a)=-a^2+a$이므로 $M-m=a^2=24 \\implies a=\\pm 2\\sqrt{6}$ (범위 밖)\n4) $a>4$일 때: $M=f(0)=a$, $m=f(4)=16-7a$이므로 $M-m=8a-16=24 \\implies a=5$ (적합)\n따라서 모든 실수 $a$의 값의 합은 $-1+5=4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "동적 축 이차함수 최대·최소 차 단답형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "네 구간 경우 분류 계산만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "고정된 구간 $[0, 4]$와 움직이는 축 $x=a$의 위치 관계를 분류하여 최댓값과 최솟값의 차가 $24$가 되는 모든 실수 $a$의 합을 구하는 단답형 문항이다.",
    "level": "상",
    "primaryMethod": "$a<0$, $0\\le a\\le 2$, $2<a\\le 4$, $a>4$로 나누어 $M-m=24$를 풀고 범위 조건을 확인한다.",
    "decisiveStep": "$a<0$에서 $a=-1$, $a>4$에서 $a=5$만 적합함을 확인해 합 $4$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "$a<0$, $0\\le a\\le 2$, $2<a\\le 4$, $a>4$로 나누어 $M-m=24$를 풀고 범위 조건을 확인한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_효천고_1학기_중간_고1_유사2_Q22",
      "format": "단답형",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "모든 실수 $a$의 값의 합을 구하시오."
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "1) $a<0$일 때",
            "evidenceType": "IMPLIED",
            "justification": "축 x=a와 구간 [0, 4]의 위치 관계로 4가지 경우를 분류함"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $f(x)=x^2-2ax+a$의"
          }
        ],
        "condition": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "최댓값을 $M$, 최솟값을 $m$이라 할 때"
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
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 7,
    "questionType": "단답형",
    "layoutTag": "wide",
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
    "content": "계수가 실수인 이차방정식의 두 근 $\\alpha$, $\\beta$에 대하여 $\\alpha$는 허수이고 $\\alpha^3$이 실수일 때, $\\left(\\dfrac{2\\beta}{\\alpha}\\right)^3$의 값을 구하시오. [7.0점]",
    "choices": [],
    "answer": "$8$",
    "solution": "계수가 실수인 이차방정식의 한 허근이 $\\alpha$이므로 다른 한 근은 $\\beta=\\bar{\\alpha}$이다.\n$\\alpha=p+qi$ ($p, q$는 실수, $q\\ne 0$)라 하면\n$\\alpha^3=(p^3-3pq^2)+(3p^2q-q^3)i$\n$\\alpha^3$이 실수이므로 $q(3p^2-q^2)=0$이고, $q\\ne 0$이므로 $q^2=3p^2$, 즉 $q=\\pm\\sqrt{3}p$ ($p\\ne 0$)이다.\n따라서\n$\\dfrac{\\beta}{\\alpha}=\\dfrac{p\\mp\\sqrt{3}pi}{p\\pm\\sqrt{3}pi}=\\dfrac{1\\mp\\sqrt{3}i}{1\\pm\\sqrt{3}i}=\\dfrac{(1\\mp\\sqrt{3}i)^2}{4}=\\dfrac{-1\\mp\\sqrt{3}i}{2}$\n이 수는 $x^2+x+1=0$의 허근이므로 $\\left(\\dfrac{\\beta}{\\alpha}\\right)^3=1$이다.\n그러므로 $\\left(\\dfrac{2\\beta}{\\alpha}\\right)^3=8\\left(\\dfrac{\\beta}{\\alpha}\\right)^3=8$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "실계수 이차방정식 허근의 거듭제곱 조건 단답형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "켤레근 및 세제곱 허수부 소거 계산만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실계수 이차방정식의 허근 $\\alpha$에 대하여 $\\alpha^3$이 실수인 조건으로부터 $\\frac{\\beta}{\\alpha}$가 $x^2+x+1=0$의 허근임을 도출하는 단답형 문항이다.",
    "level": "상",
    "primaryMethod": "$\\alpha=p+qi$ ($q\\ne 0$)의 세제곱 허수부분 $q(3p^2-q^2)=0$에서 $q=\\pm\\sqrt{3}p$를 구해 $\\frac{\\beta}{\\alpha}$를 계산한다.",
    "decisiveStep": "$\\dfrac{\\beta}{\\alpha}=\\dfrac{-1\\mp\\sqrt{3}i}{2}$의 세제곱이 $1$임을 이용해 $\\left(\\dfrac{2\\beta}{\\alpha}\\right)^3=8$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "복소수 근",
      "l4": "허근"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
      "templateKey": "TPL_H1_COMPLEX_CONJUGATE_ROOT_EQUATION",
      "why": "$\\alpha=p+qi$ ($q\\ne 0$)의 세제곱 허수부분 $q(3p^2-q^2)=0$에서 $q=\\pm\\sqrt{3}p$를 구해 $\\frac{\\beta}{\\alpha}$를 계산한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_효천고_1학기_중간_고1_유사2_Q23",
      "format": "단답형",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$\\left(\\dfrac{2\\beta}{\\alpha}\\right)^3$의 값을 구하시오."
          }
        ],
        "method": [
          {
            "term": "켤레복소수",
            "src": "solution",
            "quote": "다른 한 근은 $\\beta=\\bar{\\alpha}$이다.",
            "evidenceType": "IMPLIED",
            "justification": "실계수 이차방정식의 켤레근 성질을 이용함"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "계수가 실수인 이차방정식의 두 근 $\\alpha$, $\\beta$에 대하여"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "$\\alpha^3$이 실수일 때"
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
  }
];
