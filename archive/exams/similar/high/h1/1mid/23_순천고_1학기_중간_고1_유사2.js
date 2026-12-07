window.examTitle = "23_순천고_1학기_중간_고1_유사2";
window.examDisplayTitle = "23_순천고_1학기_중간_고1_유사2";

window.questionBank = [
  {
    "id": 1,
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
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
      "일차식으로 나눈 나머지"
    ],
    "content": "다항식 $P(x)=x^3+ax^2-3x+4$를 $x-2$로 나누었을 때의 나머지가 $10$일 때, 상수 $a$의 값은? [4.2점]",
    "choices": [
      "$-1$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "②",
    "solution": "나머지정리에 의하여 $P(x)$를 $x-2$로 나누었을 때의 나머지는 $P(2)$이다.\n$P(2)=2^3+a\\cdot 2^2-3\\cdot 2+4=4a+6=10$\n따라서 $4a=4$이므로 $a=1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "나머지정리 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수치 대입과 일차방정식 풀이만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차식으로 나눈 나머지 조건이 주어졌을 때 나머지정리를 역적용해 다항식의 미정계수를 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "나머지정리에 의하여 $P(2)=10$임을 이용해 $a$에 대한 일차방정식을 푼다.",
    "decisiveStep": "$P(2)=8+4a-6+4=10$에서 $a=1$을 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "일차식으로 나눈 나머지"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "나머지정리에 의하여 $P(2)=10$임을 이용해 $a$에 대한 일차방정식을 푼다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천고_1학기_중간_고1_유사2_Q01",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $P(x)=x^3+ax^2-3x+4$를"
          }
        ],
        "goal": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "상수 $a$의 값은?"
          }
        ],
        "method": [
          {
            "term": "나머지정리",
            "src": "solution",
            "quote": "나머지정리에 의하여 $P(x)$를",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "나머지가 $10$일 때"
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
    "id": 2,
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3.2,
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
      "미정계수법"
    ],
    "content": "등식 $(2x^2-x+3)(x^2+ax-2)=2x^4+bx^3-4x^2+cx-6$이 $x$에 대한 항등식일 때, 상수 $a$, $b$, $c$에 대하여 $a+b+c$의 값은? [3.2점]",
    "choices": [
      "$11$",
      "$13$",
      "$15$",
      "$17$",
      "$19$"
    ],
    "answer": "⑤",
    "solution": "좌변을 전개하여 정리하면\n$(2x^2-x+3)(x^2+ax-2)=2x^4+(2a-1)x^3+(-a-1)x^2+(3a+2)x-6$\n양변의 계수를 비교하면 $-a-1=-4$이므로 $a=3$이다.\n따라서 $b=2a-1=5$, $c=3a+2=11$이므로 $a+b+c=3+5+11=19$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 전개 및 항등식 계수비교 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "전개와 계수비교만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 이차식의 곱을 전개한 항등식에서 $x^2$항의 계수 조건으로 $a$를 먼저 정한 뒤 나머지 계수를 구하는 문항이다.",
    "level": "하",
    "primaryMethod": "좌변을 전개해 $x^2$항의 계수 $-a-1=-4$에서 $a=3$을 구하고 $b, c$를 결정한다.",
    "decisiveStep": "$a=3$, $b=5$, $c=11$을 구해 $a+b+c=19$를 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "항등식",
      "l4": "미정계수법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
      "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE",
      "why": "좌변을 전개해 $x^2$항의 계수 $-a-1=-4$에서 $a=3$을 구하고 $b, c$를 결정한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천고_1학기_중간_고1_유사2_Q02",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "등식",
            "src": "stem",
            "quote": "등식 $(2x^2-x+3)(x^2+ax-2)=2x^4+bx^3-4x^2+cx-6$이"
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
            "quote": "양변의 계수를 비교하면",
            "evidenceType": "IMPLIED",
            "justification": "전개식과 우변의 동류항 계수를 비교하여 미정계수를 구함"
          }
        ],
        "condition": [
          {
            "term": "항등식",
            "src": "stem",
            "quote": "$x$에 대한 항등식일 때",
            "evidenceType": "NAMED"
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
    "id": 3,
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3.3,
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
    "content": "다항식 $P(x)$를 $2x-3$으로 나누었을 때의 몫이 $Q(x)$, 나머지가 $R$일 때, 다항식 $xP(x)$를 $x-\\dfrac{3}{2}$로 나누었을 때의 몫과 나머지를 바르게 나타낸 것은? [3.3점]",
    "choices": [
      "몫: $2xQ(x)$, 나머지: $\\dfrac{3}{2}R$",
      "몫: $2xQ(x)+R$, 나머지: $\\dfrac{3}{2}R$",
      "몫: $xQ(x)+R$, 나머지: $\\dfrac{3}{2}R$",
      "몫: $2xQ(x)+\\dfrac{1}{2}R$, 나머지: $R$",
      "몫: $\\dfrac{1}{2}xQ(x)+R$, 나머지: $\\dfrac{3}{2}R$"
    ],
    "answer": "②",
    "solution": "나눗셈 항등식에 의하여 $P(x)=(2x-3)Q(x)+R=2\\left(x-\\dfrac{3}{2}\\right)Q(x)+R$이다.\n양변에 $x$를 곱하면\n$xP(x)=2x\\left(x-\\dfrac{3}{2}\\right)Q(x)+Rx$\n$=\\left(x-\\dfrac{3}{2}\\right)\\cdot 2xQ(x)+R\\left(x-\\dfrac{3}{2}\\right)+\\dfrac{3}{2}R$\n$=\\left(x-\\dfrac{3}{2}\\right)\\{2xQ(x)+R\\}+\\dfrac{3}{2}R$\n따라서 몫은 $2xQ(x)+R$, 나머지는 $\\dfrac{3}{2}R$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식의 나눗셈 항등식 변형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "항등식 변형만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "나눗셈 항등식에서 피제수에 $x$를 곱하고 제수의 계수를 변형해 몫과 나머지를 재구성해야 하는 문항이다.",
    "level": "중",
    "primaryMethod": "$P(x)=(2x-3)Q(x)+R$ 양변에 $x$를 곱한 뒤 $x-\\frac{3}{2}$로 묶어 몫과 나머지를 분리한다.",
    "decisiveStep": "$Rx=R\\left(x-\\frac{3}{2}\\right)+\\frac{3}{2}R$로 변형해 몫 $2xQ(x)+R$과 나머지 $\\frac{3}{2}R$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 나눗셈",
      "l4": "다항식을 일차식으로 나누기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_DIVISION",
      "templateKey": "TPL_H1_POLY_DIVISION_EXECUTION",
      "why": "$P(x)=(2x-3)Q(x)+R$ 양변에 $x$를 곱한 뒤 $x-\\frac{3}{2}$로 묶어 몫과 나머지를 분리한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천고_1학기_중간_고1_유사2_Q03",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $P(x)$를 $2x-3$으로 나누었을 때의"
          }
        ],
        "goal": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "몫과 나머지를 바르게 나타낸 것은?"
          }
        ],
        "method": [
          {
            "term": "항등식",
            "src": "solution",
            "quote": "나눗셈 항등식에 의하여",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "다항식의나눗셈",
            "src": "stem",
            "quote": "$xP(x)$를 $x-\\dfrac{3}{2}$로 나누었을 때의"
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
    "id": 4,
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
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H15-SA-04-COMPLEX_OPERATION",
    "category": "복소수 > i의 거듭제곱",
    "tags": [
      "복소수",
      "i의 거듭제곱",
      "주기성"
    ],
    "content": "$\\dfrac{\\sqrt{-12}}{\\sqrt{3}}+\\sqrt{-5}\\sqrt{-20}-\\dfrac{\\sqrt{32}}{\\sqrt{-2}}=a+bi$를 만족시키는 두 실수 $a$, $b$에 대하여 $a-b$의 값은? (단, $i=\\sqrt{-1}$) [3.4점]",
    "choices": [
      "$-18$",
      "$-16$",
      "$-4$",
      "$4$",
      "$16$"
    ],
    "answer": "②",
    "solution": "허수단위 $i$를 사용하여 각 항을 정리하면 다음과 같다.\n$\\dfrac{\\sqrt{-12}}{\\sqrt{3}}=\\dfrac{2\\sqrt{3}i}{\\sqrt{3}}=2i$\n$\\sqrt{-5}\\sqrt{-20}=(\\sqrt{5}i)(2\\sqrt{5}i)=10i^2=-10$\n$\\dfrac{\\sqrt{32}}{\\sqrt{-2}}=\\dfrac{4\\sqrt{2}}{\\sqrt{2}i}=\\dfrac{4}{i}=\\dfrac{4i}{i^2}=-4i$\n따라서 $2i+(-10)-(-4i)=-10+6i$이므로 $a=-10$, $b=6$이고 $a-b=-16$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "음수의 제곱근 계산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 사칙연산만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수의 제곱근의 곱셈과 나눗셈을 허수단위 $i$로 변환하여 실수부분과 허수부분을 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "각 근호를 $i$를 이용해 정리한 뒤 분모의 허수를 실수화하여 $a, b$를 구한다.",
    "decisiveStep": "$2i-10-(-4i)=-10+6i$에서 $a=-10, b=6$을 얻어 $a-b=-16$을 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "주기성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
      "templateKey": "TPL_H1_COMPLEX_I_PERIOD",
      "why": "각 근호를 $i$를 이용해 정리한 뒤 분모의 허수를 실수화하여 $a, b$를 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천고_1학기_중간_고1_유사2_Q04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "근호",
            "src": "stem",
            "quote": "$\\dfrac{\\sqrt{-12}}{\\sqrt{3}}+\\sqrt{-5}\\sqrt{-20}-\\dfrac{\\sqrt{32}}{\\sqrt{-2}}=a+bi$를"
          }
        ],
        "goal": [
          {
            "term": "차",
            "src": "stem",
            "quote": "$a-b$의 값은?"
          }
        ],
        "method": [
          {
            "term": "허수단위",
            "src": "solution",
            "quote": "허수단위 $i$를 사용하여",
            "evidenceType": "NAMED"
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
    "templateKey": "TPL_H1_COMPLEX_OPERATION_NEGATIVE_ROOT",
    "rpmPrimaryRecordId": "H1-RPM-023",
    "subUnit": "복소수의 계산",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "복소수",
    "standardUnitOrder": 4
  },
  {
    "id": 5,
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 3.5,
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
    "content": "이차방정식 $ax^2+bx+c=0$의 두 근이 $-2$, $4$일 때, 이차방정식 $cx^2-bx+a=0$의 두 근의 합은? (단, $a$, $b$, $c$는 $0$이 아닌 실수이다.) [3.5점]",
    "choices": [
      "$-\\dfrac{1}{2}$",
      "$-\\dfrac{1}{4}$",
      "$\\dfrac{1}{8}$",
      "$\\dfrac{1}{4}$",
      "$\\dfrac{1}{2}$"
    ],
    "answer": "④",
    "solution": "근과 계수의 관계에 의하여\n$-2+4=-\\dfrac{b}{a} \\implies b=-2a$\n$(-2)\\cdot 4=\\dfrac{c}{a} \\implies c=-8a$\n이를 $cx^2-bx+a=0$에 대입하면 $-8ax^2+2ax+a=0$이다.\n$a\\neq 0$이므로 양변을 $-a$로 나누면 $8x^2-2x-1=0$이므로 두 근의 합은 $\\dfrac{2}{8}=\\dfrac{1}{4}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계 기본 변형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수적 대입과 근과 계수의 관계만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근과 계수의 관계로 계수를 한 문자로 표현한 뒤 계수 순서가 바뀐 이차방정식의 두 근의 합을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$b=-2a$, $c=-8a$를 $cx^2-bx+a=0$에 대입해 두 근의 합을 구한다.",
    "decisiveStep": "$-8ax^2+2ax+a=0$에서 $8x^2-2x-1=0$을 얻어 두 근의 합 $\\frac{1}{4}$을 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근으로 방정식 구성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_TRANSFORMED_ROOT",
      "why": "$b=-2a$, $c=-8a$를 $cx^2-bx+a=0$에 대입해 두 근의 합을 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONZERO"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천고_1학기_중간_고1_유사2_Q05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $ax^2+bx+c=0$의 두 근이 $-2$, $4$일 때"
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
            "quote": "근과 계수의 관계에 의하여",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "$a$, $b$, $c$는 $0$이 아닌 실수이다."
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
    "id": 6,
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
    "standardUnitKey": "H15-SA-01",
    "subUnitKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "category": "다항식의 연산 > 다항식의 곱셈",
    "tags": [
      "다항식의 연산",
      "다항식의 곱셈",
      "곱셈공식"
    ],
    "content": "$a+b=3$, $a^2+b^2=13$일 때, $a^3+b^3$의 값은? [3.6점]",
    "choices": [
      "$45$",
      "$36$",
      "$27$",
      "$18$",
      "$9$"
    ],
    "answer": "①",
    "solution": "$a^2+b^2=(a+b)^2-2ab$이므로 $13=3^2-2ab$에서 $2ab=-4$, 즉 $ab=-2$이다.\n따라서 곱셈 공식의 변형에 의하여\n$a^3+b^3=(a+b)^3-3ab(a+b)=3^3-3(-2)\\cdot 3=27+18=45$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈 공식 변형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대칭식 변형 공식 적용만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a+b$와 $a^2+b^2$이 주어졌을 때 먼저 $ab$를 구한 뒤 $a^3+b^3$을 계산하는 2단계 곱셈공식 변형 문항이다.",
    "level": "중",
    "primaryMethod": "$(a+b)^2-2ab=a^2+b^2$에서 $ab=-2$를 구한 뒤 세제곱 합 공식을 적용한다.",
    "decisiveStep": "$a^3+b^3=(a+b)^3-3ab(a+b)=27-3(-2)(3)=45$를 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
      "templateKey": "TPL_H1_FORMULA_SYMMETRIC",
      "why": "$(a+b)^2-2ab=a^2+b^2$에서 $ab=-2$를 구한 뒤 세제곱 합 공식을 적용한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천고_1학기_중간_고1_유사2_Q06",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "대칭식",
            "src": "stem",
            "quote": "$a+b=3$, $a^2+b^2=13$일 때"
          }
        ],
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$a^3+b^3$의 값은?"
          }
        ],
        "method": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "곱셈 공식의 변형에 의하여",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$a+b=3$"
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
    "id": 7,
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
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
    "content": "복소수 $z=(1+i)x^2-3x-4-i$에 대하여 $z^2$이 실수가 되도록 하는 서로 다른 모든 실수 $x$의 값의 합은? (단, $i=\\sqrt{-1}$) [3.7점]",
    "choices": [
      "$4$",
      "$3$",
      "$2$",
      "$0$",
      "$-1$"
    ],
    "answer": "①",
    "solution": "$z$를 실수부분과 허수부분으로 정리하면 $z=(x^2-3x-4)+(x^2-1)i$이다.\n$z^2$이 실수가 되려면 $z$가 실수이거나 순허수($0$ 포함)여야 하므로\n(i) 허수부분이 $0$일 때: $x^2-1=0 \\implies x=-1$ 또는 $x=1$\n(ii) 실수부분이 $0$일 때: $x^2-3x-4=(x-4)(x+1)=0 \\implies x=-1$ 또는 $x=4$\n따라서 서로 다른 모든 실수 $x$는 $-1$, $1$, $4$이므로 그 합은 $-1+1+4=4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 제곱의 실수 조건 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "실수부분·허수부분 분리 및 이차방정식 풀이로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$z^2$이 실수가 될 조건을 $z$가 실수이거나 순허수(0 포함)인 경우로 나누어 모두 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$z=(x^2-3x-4)+(x^2-1)i$로 정리해 허수부분이 $0$인 경우와 실수부분이 $0$인 경우를 합집합한다.",
    "decisiveStep": "$x \\in \\{-1, 1, 4\\}$를 구해 모든 실수 $x$의 값의 합 $4$를 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 뜻",
      "l4": "실수부·허수부"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION",
      "why": "$z=(x^2-3x-4)+(x^2-1)i$로 정리해 허수부분이 $0$인 경우와 실수부분이 $0$인 경우를 합집합한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "23_순천고_1학기_중간_고1_유사2_Q07",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "복소수 $z=(1+i)x^2-3x-4-i$에 대하여"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "모든 실수 $x$의 값의 합은?"
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "(i) 허수부분이 $0$일 때:",
            "evidenceType": "IMPLIED",
            "justification": "z가 실수인 경우와 순허수인 경우로 나누어 해를 구함"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "$z^2$이 실수가 되도록 하는"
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
    "id": 8,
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
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-LINE_EQUATION",
    "conceptClusterKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "category": "직선의 방정식 > 두 직선의 위치 관계",
    "tags": [
      "직선의 방정식",
      "두 직선의 위치 관계",
      "교점"
    ],
    "content": "직선 $(k+2)x+(2k-1)y-5k=0$이 실수 $k$의 값에 관계없이 항상 점 $P(a, b)$를 지날 때, $a^2+b^2$의 값은? [3.8점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "⑤",
    "solution": "주어진 식을 $k$에 대하여 정리하면 $k(x+2y-5)+(2x-y)=0$이다.\n실수 $k$의 값에 관계없이 항상 성립하려면 $x+2y-5=0$이고 $2x-y=0$이어야 한다.\n$y=2x$를 앞 식에 대입하면 $5x-5=0$에서 $x=1$, $y=2$이다.\n따라서 $a=1$, $b=2$이므로 $a^2+b^2=1^2+2^2=5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "정점을 지나는 직선 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "항등식 계수 비교와 연립일차방정식으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일반형 직선 방정식을 $k$에 관한 항등식으로 정리하여 정점 $(1, 2)$를 찾고 $a^2+b^2$을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$k(x+2y-5)+(2x-y)=0$으로 정리한 뒤 두 일차식을 연립한다.",
    "decisiveStep": "$x=1, y=2$를 구해 $a^2+b^2=5$를 계산한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "두 직선의 위치 관계",
      "l4": "교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LINE_RELATION",
      "templateKey": "TPL_RELATION_MULTIPLE_POSITION",
      "why": "$k(x+2y-5)+(2x-y)=0$으로 정리한 뒤 두 일차식을 연립한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_UNIVERSAL_INPUTS"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천고_1학기_중간_고1_유사2_Q08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $(k+2)x+(2k-1)y-5k=0$이"
          }
        ],
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$a^2+b^2$의 값은?"
          }
        ],
        "method": [
          {
            "term": "항등식",
            "src": "solution",
            "quote": "실수 $k$의 값에 관계없이 항상 성립하려면",
            "evidenceType": "IMPLIED",
            "justification": "k에 대한 항등식 성질로 두 일차식의 교점을 구함"
          }
        ],
        "condition": [
          {
            "term": "항상성립",
            "src": "stem",
            "quote": "실수 $k$의 값에 관계없이 항상"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_LINE_FAMILY_COMMON_POINT",
    "templateKey": "TPL_LINE_FAMILY_COMMON_POINT_APPLICATION",
    "rpmPrimaryRecordId": "H1-RPM-063",
    "subUnit": "직선의 방정식",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "직선의 방정식",
    "standardUnitOrder": 10
  },
  {
    "id": 9,
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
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
    "category": "복소수 > i의 거듭제곱",
    "tags": [
      "복소수",
      "i의 거듭제곱",
      "주기성"
    ],
    "content": "$0$이 아닌 세 실수 $a$, $b$, $c$에 대하여 $\\dfrac{\\sqrt{a}}{\\sqrt{b}}=-\\sqrt{\\dfrac{a}{b}}$, $\\sqrt{b}\\sqrt{c}=-\\sqrt{bc}$일 때, 복소수 $z=\\sqrt{a}-2\\sqrt{b}+\\sqrt{c}$의 켤레복소수 $\\overline{z}$를 바르게 나타낸 것은? [3.9점]",
    "choices": [
      "$-\\sqrt{a}-2\\sqrt{b}+\\sqrt{c}$",
      "$-\\sqrt{a}+2\\sqrt{b}-\\sqrt{c}$",
      "$\\sqrt{a}+2\\sqrt{b}-\\sqrt{c}$",
      "$\\sqrt{a}-2\\sqrt{b}-\\sqrt{c}$",
      "$\\sqrt{a}+2\\sqrt{b}+\\sqrt{c}$"
    ],
    "answer": "③",
    "solution": "$a, b, c$가 $0$이 아닌 실수일 때, $\\dfrac{\\sqrt{a}}{\\sqrt{b}}=-\\sqrt{\\dfrac{a}{b}}$에서 $a>0$, $b<0$이고, $\\sqrt{b}\\sqrt{c}=-\\sqrt{bc}$에서 $b<0$, $c<0$이다.\n따라서 $\\sqrt{a}$는 실수이고, $\\sqrt{b}=\\sqrt{-b}\\,i$, $\\sqrt{c}=\\sqrt{-c}\\,i$는 순허수이다.\n$z=\\sqrt{a}+(-2\\sqrt{-b}+\\sqrt{-c})i$의 켤레복소수는 허수부분의 부호를 바꾸므로\n$\\overline{z}=\\sqrt{a}-(-2\\sqrt{-b}+\\sqrt{-c})i=\\sqrt{a}+2\\sqrt{b}-\\sqrt{c}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "음수의 제곱근 부호 판정 및 켤레복소수 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "부호 판정과 켤레복소수 변환만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수 제곱근의 성질로부터 세 문자의 부호($a>0, b<0, c<0$)를 판정한 뒤 켤레복소수를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$\\frac{\\sqrt{a}}{\\sqrt{b}}=-\\sqrt{\\frac{a}{b}}$에서 $a>0, b<0$을, $\\sqrt{b}\\sqrt{c}=-\\sqrt{bc}$에서 $c<0$을 판정한다.",
    "decisiveStep": "$\\sqrt{a}$는 실수, $\\sqrt{b}, \\sqrt{c}$는 순허수임을 밝혀 $\\overline{z}=\\sqrt{a}+2\\sqrt{b}-\\sqrt{c}$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "주기성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
      "templateKey": "TPL_H1_COMPLEX_I_PERIOD",
      "why": "$\\frac{\\sqrt{a}}{\\sqrt{b}}=-\\sqrt{\\frac{a}{b}}$에서 $a>0, b<0$을, $\\sqrt{b}\\sqrt{c}=-\\sqrt{bc}$에서 $c<0$을 판정한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONZERO"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천고_1학기_중간_고1_유사2_Q09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "복소수 $z=\\sqrt{a}-2\\sqrt{b}+\\sqrt{c}$의"
          }
        ],
        "goal": [
          {
            "term": "켤레복소수",
            "src": "stem",
            "quote": "켤레복소수 $\\overline{z}$를 바르게 나타낸 것은?"
          }
        ],
        "method": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "허수부분의 부호를 바꾸므로",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "순허수",
            "src": "solution",
            "quote": "$\\sqrt{c}=\\sqrt{-c}\\,i$는 순허수이다.",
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
    "templateKey": "TPL_H1_COMPLEX_CONDITION_EQUATION_SIGN",
    "rpmPrimaryRecordId": "H1-RPM-026",
    "subUnit": "복소수의 계산",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "복소수",
    "standardUnitOrder": 4
  },
  {
    "id": 10,
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-ABSOLUTE_INEQUALITY",
    "conceptClusterKey": "H15-SA-05-DISCRIMINANT",
    "category": "이차방정식 > 이차방정식의 근",
    "tags": [
      "이차방정식",
      "이차방정식의 근",
      "판별식"
    ],
    "content": "이차방정식 $x^2-4x+a=0$이 서로 다른 두 실근을 가질 때, 방정식 $\\sqrt{(a-5)^2}+|a-1|=10$을 만족시키는 실수 $a$의 값은? [4.0점]",
    "choices": [
      "$a=8$",
      "$a=4$",
      "$a=2$",
      "$a=-2$",
      "$a=-4$"
    ],
    "answer": "④",
    "solution": "이차방정식 $x^2-4x+a=0$이 서로 다른 두 실근을 가지므로 판별식 $\\dfrac{D}{4}=(-2)^2-a=4-a>0$에서 $a<4$이다.\n$a<4$이므로 $a-5<0$이고, 방정식은 $(5-a)+|a-1|=10$이 된다.\n(i) $1 \\le a < 4$일 때: $(5-a)+(a-1)=4 \\neq 10$이므로 해가 없다.\n(ii) $a < 1$일 때: $(5-a)+(1-a)=6-2a=10 \\implies a=-2$이다. 이는 $a<1$을 만족한다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "판별식과 절댓값 방정식 결합 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 범위와 구간 분류로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "서로 다른 두 실근 조건으로 $a<4$를 구한 뒤 절댓값 방정식을 구간별로 풀어 해를 찾는 문항이다.",
    "level": "중",
    "primaryMethod": "판별식 $D/4=4-a>0$에서 $a<4$를 얻고 $a<1$과 $1 \\le a < 4$로 나누어 푼다.",
    "decisiveStep": "$1 \\le a < 4$에서는 모순이 되고 $a<1$에서 $6-2a=10 \\implies a=-2$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 근",
      "l4": "판별식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
      "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE",
      "why": "판별식 $D/4=4-a>0$에서 $a<4$를 얻고 $a<1$과 $1 \\le a < 4$로 나누어 푼다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "23_순천고_1학기_중간_고1_유사2_Q10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2-4x+a=0$이"
          }
        ],
        "goal": [
          {
            "term": "해",
            "src": "stem",
            "quote": "만족시키는 실수 $a$의 값은?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $\\dfrac{D}{4}=(-2)^2-a=4-a>0$에서",
            "evidenceType": "NAMED"
          },
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "(i) $1 \\le a < 4$일 때:",
            "evidenceType": "IMPLIED",
            "justification": "절댓값 안의 부호가 바뀌는 a=1을 기준으로 범위를 나눔"
          }
        ],
        "condition": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "서로 다른 두 실근을 가질 때"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_ABSOLUTE_VALUE_EQUATION_INEQUALITY",
    "templateKey": "TPL_H1_ABSOLUTE_PIECEWISE_CASE",
    "subUnit": "절댓값 부등식",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "여러 가지 부등식",
    "standardUnitOrder": 8
  },
  {
    "id": 11,
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-ABSOLUTE_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-SYSTEM_INEQUALITY",
    "category": "여러 가지 부등식 > 연립일차부등식",
    "tags": [
      "여러 가지 부등식",
      "연립일차부등식",
      "해의 범위"
    ],
    "content": "방정식 $|x+1|=m(x-3)+2$가 서로 다른 두 실근을 갖도록 하는 실수 $m$의 값의 범위는? [4.0점]",
    "choices": [
      "$-1 \\le m < \\dfrac{1}{2}$",
      "$-1 < m \\le \\dfrac{1}{2}$",
      "$-1 < m < \\dfrac{1}{2}$",
      "$\\dfrac{1}{2} < m < 1$",
      "$-\\dfrac{1}{2} < m < 1$"
    ],
    "answer": "③",
    "solution": "$x=-1$을 기준으로 경우를 나눈다.\n(i) $x \\ge -1$일 때: $x+1=m(x-3)+2 \\implies (1-m)x=1-3m$\n$m=1$이면 $0=-2$로 해가 없다. $m<1$이면 $x=\\dfrac{1-3m}{1-m} \\ge -1$에서 $1-3m \\ge -1+m \\implies m \\le \\dfrac{1}{2}$이고, $m>1$이면 $m \\ge \\dfrac{1}{2}$로 항상 성립한다.\n(ii) $x < -1$일 때: $-x-1=m(x-3)+2 \\implies (m+1)x=3m-3$\n$m=-1$이면 $0=-6$으로 해가 없다. $m>-1$이면 $x=\\dfrac{3m-3}{m+1} < -1$에서 $3m-3 < -m-1 \\implies m < \\dfrac{1}{2}$이고, $m<-1$이면 $m > \\dfrac{1}{2}$이 되어 모순이다.\n서로 다른 두 실근을 가지려면 $x=-1$에서 겹치지 않으면서 두 구간에 각각 해가 존재해야 하므로 $-1 < m < \\dfrac{1}{2}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "절댓값 일차방정식의 실근 개수 조건 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수적 구간 분류와 부등식 풀이로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값 방정식이 서로 다른 두 실근을 갖도록 구간별 일차방정식의 해가 해당 구간에 속할 $m$의 범위를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$x \\ge -1$과 $x < -1$로 나누어 각 구간의 해가 조건을 만족하는 $m$의 범위의 교집합을 구한다.",
    "decisiveStep": "두 구간 모두에서 해가 존재할 조건 $m < \\frac{1}{2}$와 $m > -1$의 교집합 $-1 < m < \\frac{1}{2}$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "연립일차부등식",
      "l4": "해의 범위"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
      "templateKey": "TPL_H1_LINEAR_INEQUALITY_INTERVAL",
      "why": "$x \\ge -1$과 $x < -1$로 나누어 각 구간의 해가 조건을 만족하는 $m$의 범위의 교집합을 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "23_순천고_1학기_중간_고1_유사2_Q11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "절댓값",
            "src": "stem",
            "quote": "방정식 $|x+1|=m(x-3)+2$가"
          }
        ],
        "goal": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "실수 $m$의 값의 범위는?"
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "$x=-1$을 기준으로 경우를 나눈다.",
            "evidenceType": "IMPLIED",
            "justification": "절댓값 기호를 풀기 위해 x>=-1과 x<-1로 나눔"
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
    "problemTypeKey": "PT_H1_ABSOLUTE_VALUE_EQUATION_INEQUALITY",
    "templateKey": "TPL_H1_ABSOLUTE_PIECEWISE_CASE",
    "subUnit": "절댓값 부등식",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "여러 가지 부등식",
    "standardUnitOrder": 8
  },
  {
    "id": 12,
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.1,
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
    "content": "아래로 볼록인 이차함수 $y=ax^2+bx+c$의 그래프가 $x$축과 서로 다른 두 점 $A$, $B$에서 만날 때, 이 그래프의 꼭짓점 $C$와 두 점 $A$, $B$를 꼭짓점으로 하는 삼각형 $ABC$의 넓이는? (단, $D=b^2-4ac$) [4.1점]",
    "choices": [
      "$\\dfrac{\\sqrt{D}}{2a}$",
      "$\\dfrac{D\\sqrt{D}}{4a^2}$",
      "$\\dfrac{D\\sqrt{D}}{8a^2}$",
      "$-\\dfrac{D\\sqrt{D}}{8a^2}$",
      "$\\dfrac{D^2}{8a^2}$"
    ],
    "answer": "③",
    "solution": "그래프가 아래로 볼록하므로 $a>0$이고, 서로 다른 두 점에서 만나므로 $D=b^2-4ac>0$이다.\n두 교점 $A$, $B$의 $x$좌표를 $\\alpha, \\beta$라 하면 근과 계수의 관계 또는 근의 공식에 의하여\n$\\overline{AB}=|\\alpha-\\beta|=\\dfrac{\\sqrt{D}}{|a|}=\\dfrac{\\sqrt{D}}{a}$\n꼭짓점 $C$의 $y$좌표는 $-\\dfrac{b^2-4ac}{4a}=-\\dfrac{D}{4a}$이므로 삼각형 $ABC$의 높이는 $\\dfrac{D}{4a}$이다.\n따라서 삼각형 $ABC$의 넓이는 $\\dfrac{1}{2}\\cdot\\dfrac{\\sqrt{D}}{a}\\cdot\\dfrac{D}{4a}=\\dfrac{D\\sqrt{D}}{8a^2}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "문자 계수 이차함수 기하량 표현 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "x절편 거리와 꼭짓점 높이 계산만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수의 $x$축 두 교점과 꼭짓점이 이루는 삼각형의 넓이를 판별식 $D$와 최고차항 계수 $a$로 표현하는 문항이다.",
    "level": "중",
    "primaryMethod": "밑변 $\\overline{AB}=\\frac{\\sqrt{D}}{a}$와 높이 $|y_{\\text{꼭짓점}}|=\\frac{D}{4a}$를 곱해 넓이를 구한다.",
    "decisiveStep": "아래로 볼록 조건 $a>0$을 적용해 넓이 $\\frac{1}{2}\\cdot\\frac{\\sqrt{D}}{a}\\cdot\\frac{D}{4a}=\\frac{D\\sqrt{D}}{8a^2}$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "그래프와 근",
      "l4": "x축과의 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY",
      "why": "밑변 $\\overline{AB}=\\frac{\\sqrt{D}}{a}$와 높이 $|y_{\\text{꼭짓점}}|=\\frac{D}{4a}$를 곱해 넓이를 구한다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_TRIANGLE_AREA"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천고_1학기_중간_고1_유사2_Q12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=ax^2+bx+c$의 그래프가"
          }
        ],
        "goal": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "삼각형 $ABC$의 넓이는?"
          }
        ],
        "method": [
          {
            "term": "근의공식",
            "src": "solution",
            "quote": "근의 공식에 의하여",
            "evidenceType": "NAMED"
          },
          {
            "term": "판별식",
            "src": "stem",
            "quote": "$D=b^2-4ac$",
            "evidenceType": "IMPLIED",
            "justification": "두 교점 거리와 꼭짓점 y좌표를 D로 표현함"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "그래프가 아래로 볼록하므로 $a>0$이고",
            "evidenceType": "IMPLIED",
            "justification": "최고차항 계수 a의 부호를 확정함"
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
    "id": 13,
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.2,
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
      "접선 조건"
    ],
    "content": "점 $(1, k)$를 지나고, 이차함수 $y=x^2-2x+5$의 그래프에 접하는 두 직선이 서로 수직일 때, 상수 $k$의 값은? [4.2점]",
    "choices": [
      "$\\dfrac{7}{4}$",
      "$\\dfrac{9}{4}$",
      "$\\dfrac{11}{4}$",
      "$\\dfrac{13}{4}$",
      "$\\dfrac{15}{4}$"
    ],
    "answer": "⑤",
    "solution": "점 $(1, k)$를 지나고 기울기가 $m$인 직선 $y=m(x-1)+k$가 $y=x^2-2x+5$에 접하려면\n$x^2-2x+5=mx-m+k \\implies x^2-(m+2)x+m+5-k=0$\n이 이차방정식이 중근을 가져야 하므로 판별식 $D=0$이어야 한다.\n$D=(m+2)^2-4(m+5-k)=m^2+4k-16=0$\n두 접선이 서로 수직이므로 두 기울기 $m_1, m_2$의 곱은 $m_1m_2=-1$이다.\n근과 계수의 관계에 의하여 $4k-16=-1$이므로 $4k=15$, 즉 $k=\\dfrac{15}{4}$이다. (이때 $m^2-1=0$으로 서로 다른 두 실근이 존재한다.)",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "외부 점 접선과 수직 조건 결합 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식과 근과 계수의 관계만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "외부 점 $(1, k)$에서 이차함수에 그은 두 접선이 서로 수직일 조건($m_1 m_2 = -1$)을 판별식 방정식에 결합해야 한다.",
    "level": "상",
    "primaryMethod": "$y=m(x-1)+k$와 포물선을 연립해 $D=0$으로 $m$의 이차방정식을 만들고 두 근의 곱이 $-1$임을 이용한다.",
    "decisiveStep": "$m^2+4k-16=0$에서 $4k-16=-1$을 풀어 $k=\\frac{15}{4}$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "접선 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "$y=m(x-1)+k$와 포물선을 연립해 $D=0$으로 $m$의 이차방정식을 만들고 두 근의 곱이 $-1$임을 이용한다."
    },
    "crossConceptKeys": [
      "CC_PERPENDICULAR_SLOPE"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천고_1학기_중간_고1_유사2_Q13",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2-2x+5$의 그래프에"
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
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D=0$이어야 한다.",
            "evidenceType": "NAMED"
          },
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계에 의하여",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "접함",
            "src": "stem",
            "quote": "그래프에 접하는"
          },
          {
            "term": "직각",
            "src": "stem",
            "quote": "서로 수직일 때",
            "evidenceType": "IMPLIED",
            "justification": "두 접선의 기울기 곱이 -1인 수직 조건"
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
    "id": 14,
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.3,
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
    "content": "다항식 $P(x)$를 $(x-2)^2$으로 나누었을 때의 나머지가 $x+3$이고, $x-1$로 나누었을 때의 나머지가 $7$이다. $P(x)$를 $(x-2)^2(x-1)$로 나누었을 때의 나머지를 $R(x)$라 할 때, $R(3)$의 값은? [4.3점]",
    "choices": [
      "$5$",
      "$7$",
      "$9$",
      "$11$",
      "$13$"
    ],
    "answer": "③",
    "solution": "$P(x)$를 삼차식 $(x-2)^2(x-1)$로 나눈 나머지 $R(x)$는 이차 이하의 다항식이고, $(x-2)^2$으로 나눈 나머지가 $x+3$이므로\n$R(x)=a(x-2)^2+x+3$ ($a$는 상수)라 놓을 수 있다.\n나머지정리에 의하여 $P(1)=R(1)=7$이므로 $a(1-2)^2+1+3=a+4=7$에서 $a=3$이다.\n따라서 $R(x)=3(x-2)^2+x+3$이므로 $R(3)=3(3-2)^2+3+3=9$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "합성 제수 나머지정리 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "나머지 꼴 설정과 수치대입만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차식으로 나눈 나머지 $R(x)$를 $a(x-2)^2+x+3$으로 설정해 미정계수를 구한 뒤 함숫값 $R(3)$을 계산하는 문항이다.",
    "level": "상",
    "primaryMethod": "$R(x)=a(x-2)^2+x+3$에 $R(1)=7$을 대입해 $a=3$을 구하고 $R(3)$을 계산한다.",
    "decisiveStep": "$R(1)=a+4=7 \\implies a=3$을 구해 $R(3)=3(3-2)^2+3+3=9$를 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "고차식 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "$R(x)=a(x-2)^2+x+3$에 $R(1)=7$을 대입해 $a=3$을 구하고 $R(3)$을 계산한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천고_1학기_중간_고1_유사2_Q14",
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
            "term": "식의값",
            "src": "stem",
            "quote": "$R(3)$의 값은?"
          }
        ],
        "method": [
          {
            "term": "나머지정리",
            "src": "solution",
            "quote": "나머지정리에 의하여 $P(1)=R(1)=7$이므로",
            "evidenceType": "NAMED"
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
    "templateKey": "TPL_H1_REMAINDER_COMPOSITE_DIVISOR",
    "rpmPrimaryRecordId": "H1-RPM-010",
    "subUnit": "나머지정리와 인수정리",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "항등식과 나머지정리",
    "standardUnitOrder": 2
  },
  {
    "id": 15,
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
    "standardUnitKey": "H15-SA-06",
    "subUnitKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "conceptClusterKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "category": "이차방정식 > 근과 계수의 관계",
    "tags": [
      "이차방정식",
      "근과 계수의 관계",
      "근의 합·곱"
    ],
    "content": "이차방정식 $x^2-2x+3=0$의 두 근을 $\\alpha$, $\\beta$라 할 때, $\\dfrac{\\beta}{\\alpha^2-3\\alpha+4}+\\dfrac{\\alpha}{\\beta^2-3\\beta+4}$의 값은? [4.4점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "②",
    "solution": "$\\alpha, \\beta$가 $x^2-2x+3=0$의 근이므로 $\\alpha^2=2\\alpha-3$, $\\beta^2=2\\beta-3$이다.\n따라서 $\\alpha^2-3\\alpha+4=(2\\alpha-3)-3\\alpha+4=1-\\alpha$, $\\beta^2-3\\beta+4=1-\\beta$이다.\n근과 계수의 관계에 의하여 $\\alpha+\\beta=2$, $\\alpha\\beta=3$이고 $\\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta=4-6=-2$이다.\n주어진 식을 통분하면\n$\\dfrac{\\beta}{1-\\alpha}+\\dfrac{\\alpha}{1-\\beta}=\\dfrac{\\beta(1-\\beta)+\\alpha(1-\\alpha)}{(1-\\alpha)(1-\\beta)}=\\dfrac{(\\alpha+\\beta)-(\\alpha^2+\\beta^2)}{1-(\\alpha+\\beta)+\\alpha\\beta}=\\dfrac{2-(-2)}{1-2+3}=\\dfrac{4}{2}=2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "근의 성질 차수 낮추기 및 대칭식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "차수 낮추기와 통분 계산만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분모 차수 낮추기 후 분자가 서로 다른 근 $\\beta, \\alpha$인 비대칭 분수식을 통분하여 대칭식으로 계산하는 문항이다.",
    "level": "상",
    "primaryMethod": "$\\alpha^2=2\\alpha-3$으로 분모를 일차식으로 낮춘 뒤 통분하여 $\\alpha+\\beta, \\alpha\\beta$를 대입한다.",
    "decisiveStep": "$\\frac{\\beta}{1-\\alpha}+\\frac{\\alpha}{1-\\beta}=\\frac{(\\alpha+\\beta)-(\\alpha^2+\\beta^2)}{1-(\\alpha+\\beta)+\\alpha\\beta}=\\frac{4}{2}=2$를 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근의 합·곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE",
      "why": "$\\alpha^2=2\\alpha-3$으로 분모를 일차식으로 낮춘 뒤 통분하여 $\\alpha+\\beta, \\alpha\\beta$를 대입한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천고_1학기_중간_고1_유사2_Q15",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2-2x+3=0$의 두 근을"
          }
        ],
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$\\dfrac{\\beta}{\\alpha^2-3\\alpha+4}+\\dfrac{\\alpha}{\\beta^2-3\\beta+4}$의 값은?"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계에 의하여",
            "evidenceType": "NAMED"
          },
          {
            "term": "통분",
            "src": "solution",
            "quote": "주어진 식을 통분하면",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "대칭식",
            "src": "solution",
            "quote": "\\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta=4-6=-2$",
            "evidenceType": "IMPLIED",
            "justification": "합과 곱으로 대칭식의 값을 구함"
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
    "id": 16,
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
    "standardUnitKey": "H15-SA-03",
    "subUnitKey": "H15-SA-03-FACTORIZATION",
    "conceptClusterKey": "H15-SA-03-FACTORIZATION",
    "category": "인수분해 > 공통인수",
    "tags": [
      "인수분해",
      "공통인수",
      "단계적 인수분해"
    ],
    "content": "자연수 $n$에 대하여 가로의 길이가 $n^2+4n+3$, 세로의 길이가 $n^3+4n^2+2n-3$, 높이가 $2n^3+7n^2+2n-3$인 직육면체 모양의 상자에 서로 크기가 같은 정육면체 상자를 모서리 방향을 맞추어 빈틈없이 채워 넣으려고 한다. 이때 넣을 수 있는 정육면체의 한 모서리 길이 중 가장 큰 값을 $f(n)$, 필요한 정육면체의 개수를 $g(n)$이라 하자. 다항식 $g(n)$을 다항식 $f(n)-5$로 나누었을 때의 나머지는? (단, 상자의 두께는 생각하지 않고, $f(n)$은 일차식이다.) [4.5점]",
    "choices": [
      "$135$",
      "$145$",
      "$155$",
      "$165$",
      "$175$"
    ],
    "answer": "①",
    "solution": "세 모서리의 길이를 각각 인수분해한다.\n$n^2+4n+3=(n+1)(n+3)$\n$n^3+4n^2+2n-3=(n+3)(n^2+n-1)$\n$2n^3+7n^2+2n-3=(n+3)(2n^2+n-1)=(n+3)(2n-1)(n+1)$\n$n^2+n-1=n(n+1)-1$이므로 $n+1$과 $n^2+n-1$은 서로소이다. 세 모서리 길이의 최대공약수는 $n+3$이므로 $f(n)=n+3$이다.\n따라서 $g(n)=\\dfrac{(n+1)(n+3)\\cdot(n+3)(n^2+n-1)\\cdot(n+3)(2n-1)(n+1)}{(n+3)^3}=(n+1)^2(n^2+n-1)(2n-1)$이다.\n$f(n)-5=n-2$이므로 $g(n)$을 $n-2$로 나누었을 때의 나머지는 나머지정리에 의하여\n$g(2)=(2+1)^2(2^2+2-1)(2\\cdot 2-1)=9\\cdot 5\\cdot 3=135$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 인수분해와 나머지정리 응용 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해와 수치대입만으로 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "medium",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 다항식을 각각 인수분해해 최대 공통 일차인수 $f(n)=n+3$을 찾고, 정육면체 개수 $g(n)$에 나머지정리를 적용하는 문항이다.",
    "level": "상",
    "primaryMethod": "세 모서리 식을 인수분해하여 공통인수 $n+3$을 찾고 $g(n)=(n+1)^2(n^2+n-1)(2n-1)$에 $n=2$를 대입한다.",
    "decisiveStep": "$f(n)=n+3$을 확정하고 $g(2)=9\\cdot 5\\cdot 3=135$를 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "공통인수",
      "l4": "단계적 인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
      "why": "세 모서리 식을 인수분해하여 공통인수 $n+3$을 찾고 $g(n)=(n+1)^2(n^2+n-1)(2n-1)$에 $n=2$를 대입한다."
    },
    "crossConceptKeys": [
      "CC_REMAINDER_THEOREM"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천고_1학기_중간_고1_유사2_Q16",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "직육면체",
            "src": "stem",
            "quote": "직육면체 모양의 상자에"
          }
        ],
        "goal": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "나누었을 때의 나머지는?"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "각각 인수분해한다.",
            "evidenceType": "NAMED"
          },
          {
            "term": "공통인수",
            "src": "solution",
            "quote": "공통인 일차인수는 $n+3$뿐이므로",
            "evidenceType": "IMPLIED",
            "justification": "세 다항식의 최대 공통 일차인수로 정육면체 모서리를 정함"
          },
          {
            "term": "나머지정리",
            "src": "solution",
            "quote": "나머지정리에 의하여",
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
    "id": 17,
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.6,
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
    "content": "자연수 $m$에 대하여 복소수 $z_m=\\left(\\dfrac{1+i}{\\sqrt{2}}\\right)^{2m}+\\left(\\dfrac{1-i}{\\sqrt{2}}\\right)^{2m}$일 때, <보기>에서 옳은 것만을 있는 대로 고른 것은? (단, $\\overline{z_m}$은 $z_m$의 켤레복소수이고 $i=\\sqrt{-1}$이다.) [4.6점]\n<보기>\nㄱ. $z_m=-2$를 만족시키는 자연수 $m$이 존재한다.\nㄴ. $z_{102}+z_{104}=0$\nㄷ. 모든 자연수 $m$에 대하여 $z_m=\\overline{z_m}$이다.",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄷ",
      "ㄱ, ㄴ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "⑤",
    "solution": "$\\left(\\dfrac{1+i}{\\sqrt{2}}\\right)^2=\\dfrac{2i}{2}=i$, $\\left(\\dfrac{1-i}{\\sqrt{2}}\\right)^2=\\dfrac{-2i}{2}=-i$이므로 $z_m=i^m+(-i)^m$이다.\n(i) $m$이 홀수일 때: $(-i)^m=-i^m$이므로 $z_m=0$이다.\n(ii) $m$이 짝수일 때: $m=2k$ ($k$는 자연수)라 하면 $z_{2k}=2i^{2k}=2(-1)^k$이다.\nㄱ. $m=2$일 때 $z_2=2(-1)^1=-2$이므로 참이다.\nㄴ. $z_{102}=2(-1)^{51}=-2$, $z_{104}=2(-1)^{52}=2$이므로 $z_{102}+z_{104}=0$이다. 참이다.\nㄷ. 모든 자연수 $m$에 대하여 $z_m$은 $-2, 0, 2$ 중 하나의 실수이므로 $z_m=\\overline{z_m}$이다. 참이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 거듭제곱 주기성 보기 판정 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "거듭제곱 정리와 홀짝 분류만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\left(\\frac{1\\pm i}{\\sqrt{2}}\\right)^2=\\pm i$를 먼저 정리한 뒤 $m$의 홀짝성과 $4$의 주기로 보기를 판정하는 문항이다.",
    "level": "중",
    "primaryMethod": "$z_m=i^m+(-i)^m$으로 변환하고 $m$의 홀짝성과 $4$로 나눈 나머지에 따라 값을 분류한다.",
    "decisiveStep": "$m$이 홀수면 $0$, $m\\equiv 2\\pmod 4$면 $-2$, $m\\equiv 0\\pmod 4$면 $2$임을 밝힌다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "주기성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
      "templateKey": "TPL_H1_COMPLEX_I_PERIOD",
      "why": "$z_m=i^m+(-i)^m$으로 변환하고 $m$의 홀짝성과 $4$로 나눈 나머지에 따라 값을 분류한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "23_순천고_1학기_중간_고1_유사2_Q17",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "복소수 $z_m=\\left(\\dfrac{1+i}{\\sqrt{2}}\\right)^{2m}+\\left(\\dfrac{1-i}{\\sqrt{2}}\\right)^{2m}$일 때"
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
            "term": "경우분류",
            "src": "solution",
            "quote": "(i) $m$이 홀수일 때:",
            "evidenceType": "IMPLIED",
            "justification": "m의 홀짝성으로 경우를 나누어 계산함"
          },
          {
            "term": "주기",
            "src": "solution",
            "quote": "$z_{2k}=2i^{2k}=2(-1)^k$이다.",
            "evidenceType": "IMPLIED",
            "justification": "i^2=-1과 주기성을 이용해 짝수 항의 부호를 구함"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "자연수 $m$에 대하여"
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
    "id": 18,
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4.7,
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
    "content": "실수 $x$, $y$가 $2x^2+y^2=18$을 만족시킬 때, $y^2-4x$의 최댓값과 최솟값의 차는? [4.7점]",
    "choices": [
      "$32$",
      "$28$",
      "$24$",
      "$20$",
      "$8$"
    ],
    "answer": "①",
    "solution": "$y$가 실수이므로 $y^2=18-2x^2 \\ge 0$에서 $x^2 \\le 9$, 즉 $-3 \\le x \\le 3$이다.\n$y^2=18-2x^2$을 대입하면\n$y^2-4x=-2x^2-4x+18=-2(x+1)^2+20$\n$-3 \\le x \\le 3$에서 축 $x=-1$이 구간 안에 있으므로 $x=-1$일 때 최댓값은 $20$이고,\n축에서 가장 먼 $x=3$일 때 최솟값은 $-2(3+1)^2+20=-12$이다.\n따라서 최댓값과 최솟값의 차는 $20-(-12)=32$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "실수 조건이 포함된 이차식 최대·최소 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "제한 범위 추출과 완전제곱식 변환으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실수 조건 $2x^2+y^2=18$에서 $x$의 제한 범위 $-3 \\le x \\le 3$을 추출해 이차식의 최댓값과 최솟값의 차를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$y^2=18-2x^2 \\ge 0$에서 $-3 \\le x \\le 3$을 구하고 $y^2-4x=-2(x+1)^2+20$의 최대·최소를 구한다.",
    "decisiveStep": "최댓값 $20$($x=-1$)과 최솟값 $-12$($x=3$)의 차 $32$를 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "$y^2=18-2x^2 \\ge 0$에서 $-3 \\le x \\le 3$을 구하고 $y^2-4x=-2(x+1)^2+20$의 최대·최소를 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천고_1학기_중간_고1_유사2_Q18",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "등식",
            "src": "stem",
            "quote": "$2x^2+y^2=18$을 만족시킬 때"
          }
        ],
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "최댓값과 최솟값의 차는?"
          },
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "최댓값과 최솟값의 차는?"
          }
        ],
        "method": [
          {
            "term": "치환",
            "src": "solution",
            "quote": "$y^2=18-2x^2$을 대입하면",
            "evidenceType": "IMPLIED",
            "justification": "y^2을 소거해 x에 대한 이차식으로 만듦"
          },
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "=-2(x+1)^2+20",
            "evidenceType": "IMPLIED",
            "justification": "표준형으로 변형해 꼭짓점에서 최댓값을 찾음"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "solution",
            "quote": "$-3 \\le x \\le 3$이다.",
            "evidenceType": "IMPLIED",
            "justification": "실수 제곱 조건으로 x의 범위를 확정함"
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
    "id": 19,
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 4.8,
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
    "content": "다음 그림과 같이 선분 $AB$를 지름으로 하는 반원 위에 점 $C$가 있고, 점 $C$에서 선분 $AB$에 내린 수선의 발을 $D$라 하자. $\\overline{AB}=a$, $\\overline{CD}=b$일 때, $\\overline{AC}^2$과 $\\overline{BC}^2$을 두 근으로 하는 이차방정식은? [4.8점]",
    "choices": [
      "$x^2-ax+ab=0$",
      "$x^2-a^2x+ab=0$",
      "$x^2+a^2x+a^2b^2=0$",
      "$x^2-a^2x+a^2b^2=0$",
      "$x^2-a^2x+b^2=0$"
    ],
    "answer": "④",
    "solution": "선분 $AB$가 반원의 지름이므로 원주각의 성질에 의하여 $\\angle ACB=90^\\circ$이다.\n직각삼각형 $ACB$에서 피타고라스 정리에 의하여 $\\overline{AC}^2+\\overline{BC}^2=\\overline{AB}^2=a^2$이다.\n또한 삼각형 $ACB$의 넓이에서 $\\dfrac{1}{2}\\overline{AC}\\cdot\\overline{BC}=\\dfrac{1}{2}\\overline{AB}\\cdot\\overline{CD}$이므로 $\\overline{AC}\\cdot\\overline{BC}=ab$, 즉 $\\overline{AC}^2\\cdot\\overline{BC}^2=a^2b^2$이다.\n따라서 $\\overline{AC}^2$과 $\\overline{BC}^2$을 두 근으로 하는 이차방정식은 $x^2-a^2x+a^2b^2=0$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "반원 지름 AB, 원주 위 점 C, 수선의 발 D와 길이 치수(a, b) 및 직각 표기가 포함된 평면기하 도형이 필요하다.",
      "constructionSpec": {
        "kind": "PLANE_FIGURE_v1",
        "points": {
          "O": [
            0,
            0
          ],
          "A": [
            -5,
            0
          ],
          "B": [
            5,
            0
          ],
          "C": [
            -3,
            4
          ],
          "D": [
            -3,
            0
          ]
        },
        "semicircle": {
          "center": "O",
          "radius": 5,
          "from": "A",
          "to": "B"
        },
        "segments": [
          "AB",
          "AC",
          "BC",
          "CD(dashed)"
        ],
        "rightAngles": [
          "ACB",
          "CDB"
        ],
        "labels": {
          "AB": "a",
          "CD": "b"
        }
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 원주각 직각 및 넓이 관계 설명은 발문 반원 도형과 연동된다.",
      "constructionSpec": {
        "kind": "PLANE_FIGURE_v1",
        "highlightSegments": [
          "AC",
          "BC",
          "CD"
        ],
        "rightAngles": [
          "ACB",
          "CDB"
        ]
      }
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "medium",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반원 지름 원주각 $90^\\circ$와 피타고라스 정리, 넓이 등식을 결합해 $\\overline{AC}^2$과 $\\overline{BC}^2$을 두 근으로 하는 이차방정식을 세우는 문항이다.",
    "level": "상",
    "primaryMethod": "$\\overline{AC}^2+\\overline{BC}^2=a^2$과 $\\overline{AC}\\cdot\\overline{BC}=ab$로부터 합과 곱을 구한다.",
    "decisiveStep": "두 근의 합 $a^2$과 곱 $a^2b^2$으로 $x^2-a^2x+a^2b^2=0$을 작성한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근으로 방정식 구성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_TRANSFORMED_ROOT",
      "why": "$\\overline{AC}^2+\\overline{BC}^2=a^2$과 $\\overline{AC}\\cdot\\overline{BC}=ab$로부터 합과 곱을 구한다."
    },
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM",
      "CC_TRIANGLE_AREA"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천고_1학기_중간_고1_유사2_Q19",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "원",
            "src": "stem",
            "quote": "선분 $AB$를 지름으로 하는 반원"
          },
          {
            "term": "선분",
            "src": "stem",
            "quote": "수선의 발을 $D$라 하자."
          }
        ],
        "goal": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식은?"
          }
        ],
        "method": [
          {
            "term": "원주각",
            "src": "solution",
            "quote": "원주각의 성질에 의하여 $\\angle ACB=90^\\circ$이다.",
            "evidenceType": "NAMED"
          },
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "$\\overline{AC}^2$과 $\\overline{BC}^2$을 두 근으로 하는 이차방정식은",
            "evidenceType": "IMPLIED",
            "justification": "두 수의 합과 곱을 이차방정식 계수에 반영함"
          }
        ],
        "condition": [
          {
            "term": "직각",
            "src": "solution",
            "quote": "$\\angle ACB=90^\\circ$이다.",
            "evidenceType": "IMPLIED",
            "justification": "반원의 원주각이 90도인 직각삼각형 조건"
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
    "id": 20,
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 4.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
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
      "조건식 활용"
    ],
    "content": "직사각형 $ABCD$에서 $BC=20$, $AB=12$이다. 대각선 $AC$의 두 끝점 사이에 점 $E$를 잡고, $E$를 지나며 변 $BC$에 평행한 직선이 변 $AB$, $CD$와 만나는 점을 각각 $G$, $I$라 한다. 두 삼각형 $AGE$와 $EIC$의 넓이의 합을 $T$라 할 때, $T$의 최솟값은? [4.9점]",
    "choices": [
      "$30$",
      "$40$",
      "$50$",
      "$60$",
      "$120$"
    ],
    "answer": "④",
    "solution": "점 $B$를 원점 $(0, 0)$으로 하는 좌표평면 위에 직사각형을 놓으면 $C(20, 0)$, $A(0, 12)$, $D(20, 12)$이다.\n대각선 $AC$의 방정식은 $y=-\\dfrac{3}{5}x+12$이므로 점 $E$의 $x$좌표를 $x$ ($0 < x < 20$)라 하면 $E\\left(x, 12-\\dfrac{3}{5}x\\right)$이다.\n삼각형 $AGE$의 밑변은 $GE=x$, 높이는 $AG=12-\\left(12-\\dfrac{3}{5}x\\right)=\\dfrac{3}{5}x$이므로 넓이는 $\\dfrac{3}{10}x^2$이다.\n삼각형 $EIC$의 밑변은 $EI=20-x$, 높이는 $IC=12-\\dfrac{3}{5}x=\\dfrac{3}{5}(20-x)$이므로 넓이는 $\\dfrac{3}{10}(20-x)^2$이다.\n따라서 $T=\\dfrac{3}{10}x^2+\\dfrac{3}{10}(20-x)^2=\\dfrac{3}{5}(x^2-20x+200)=\\dfrac{3}{5}(x-10)^2+60$이므로\n$0<x<20$에서 $x=10$일 때 $T$의 최솟값은 $60$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "가로 20, 세로 12인 직사각형 ABCD와 대각선 AC 위 점 E, 분할 직선 GI·HF 및 두 음영 삼각형 AGE·EIC 도형이 필요하다.",
      "constructionSpec": {
        "kind": "PLANE_FIGURE_v1",
        "points": {
          "A": [
            0,
            12
          ],
          "B": [
            0,
            0
          ],
          "C": [
            20,
            0
          ],
          "D": [
            20,
            12
          ],
          "E": [
            7,
            7.8
          ],
          "F": [
            7,
            0
          ],
          "G": [
            0,
            7.8
          ],
          "H": [
            7,
            12
          ],
          "I": [
            20,
            7.8
          ]
        },
        "segments": [
          "AB",
          "BC",
          "CD",
          "DA",
          "AC",
          "GI",
          "HF"
        ],
        "shadedPolygons": [
          [
            "A",
            "G",
            "E"
          ],
          [
            "E",
            "I",
            "C"
          ]
        ],
        "dimensions": {
          "BC": "20",
          "AB": "12"
        }
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 좌표 설정과 두 삼각형 넓이 계산은 직사각형 도형과 연동된다.",
      "constructionSpec": {
        "kind": "PLANE_FIGURE_v1",
        "axes": true,
        "origin": "B",
        "shadedPolygons": [
          [
            "A",
            "G",
            "E"
          ],
          [
            "E",
            "I",
            "C"
          ]
        ]
      }
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "medium",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직사각형 대각선 위 동점 $E$의 좌표를 설정해 분할된 두 직각삼각형 $\\triangle AGE$와 $\\triangle EIC$의 넓이 합의 최솟값을 구하는 문항이다.",
    "level": "상",
    "primaryMethod": "점 $B(0,0)$을 원점으로 두어 $E(x, 12-\\frac{3}{5}x)$를 잡고 $T=\\frac{3}{10}x^2+\\frac{3}{10}(20-x)^2$의 최솟값을 구한다.",
    "decisiveStep": "$T=\\frac{3}{5}(x-10)^2+60$에서 $x=10$일 때 최솟값 $60$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "조건식 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_MODEL",
      "why": "점 $B(0,0)$을 원점으로 두어 $E(x, 12-\\frac{3}{5}x)$를 잡고 $T=\\frac{3}{10}x^2+\\frac{3}{10}(20-x)^2$의 최솟값을 구한다."
    },
    "crossConceptKeys": [
      "CC_TRIANGLE_AREA"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천고_1학기_중간_고1_유사2_Q20",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "직사각형",
            "src": "stem",
            "quote": "직사각형 $ABCD$에서"
          },
          {
            "term": "대각선",
            "src": "stem",
            "quote": "점 $E$는 대각선 $AC$ 위의 점이고"
          }
        ],
        "goal": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "$T$의 최솟값은?"
          },
          {
            "term": "넓이",
            "src": "stem",
            "quote": "넓이의 합을 $T$라 할 때"
          }
        ],
        "method": [
          {
            "term": "좌표",
            "src": "solution",
            "quote": "좌표평면 위에 직사각형을 놓으면",
            "evidenceType": "IMPLIED",
            "justification": "꼭짓점과 동점 E를 좌표로 매개화함"
          },
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "=\\dfrac{3}{5}(x-10)^2+60$이므로",
            "evidenceType": "IMPLIED",
            "justification": "표준형으로 변환해 꼭짓점에서 최솟값을 구함"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "solution",
            "quote": "$0<x<20$에서",
            "evidenceType": "IMPLIED",
            "justification": "대각선 위 동점의 x좌표 범위"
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
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 6,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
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
    "content": "다항식 $P(x)=x^4+ax^3-13x^2+bx+12$가 $(x-1)(x+2)$로 나누어떨어질 때, 상수 $a$, $b$의 값을 구하고 $P(x)$를 인수분해하시오. [6.0점]",
    "choices": [],
    "answer": "$a=-4$, $b=4$, $P(x)=(x-1)(x+1)(x+2)(x-6)$",
    "solution": "$P(x)$가 $(x-1)(x+2)$로 나누어떨어지므로 인수정리에 의하여 $P(1)=0$, $P(-2)=0$이다.\n$P(1)=1+a-13+b+12=a+b=0 \\implies b=-a$\n$P(-2)=16-8a-52-2b+12=-8a-2b-24=0 \\implies 4a+b=-12$\n$b=-a$를 대입하면 $3a=-12$이므로 $a=-4$, $b=4$이다.\n따라서 $P(x)=x^4-4x^3-13x^2+4x+12$이고, $x-1$과 $x+2$로 차례로 조립제법을 쓰면 몫은 $x^2-5x-6=(x+1)(x-6)$이다.\n그러므로 $P(x)=(x-1)(x+1)(x+2)(x-6)$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "사차식 인수정리 및 인수분해 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "연립방정식과 조립제법만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인수정리로 두 미정계수 $a, b$를 연립해 구한 뒤 조립제법으로 사차식을 완전 인수분해하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$P(1)=0$, $P(-2)=0$을 연립해 $a=-4, b=4$를 구하고 조립제법으로 몫을 분해한다.",
    "decisiveStep": "몫 $x^2-5x-6=(x+1)(x-6)$을 인수분해하여 네 일차식의 곱을 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "공통인수",
      "l4": "단계적 인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
      "why": "$P(1)=0$, $P(-2)=0$을 연립해 $a=-4, b=4$를 구하고 조립제법으로 몫을 분해한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천고_1학기_중간_고1_유사2_Q21",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $P(x)=x^4+ax^3-13x^2+bx+12$가"
          }
        ],
        "goal": [
          {
            "term": "인수분해",
            "src": "stem",
            "quote": "$P(x)$를 인수분해하시오."
          }
        ],
        "method": [
          {
            "term": "인수정리",
            "src": "solution",
            "quote": "인수정리에 의하여 $P(1)=0$, $P(-2)=0$이다.",
            "evidenceType": "NAMED"
          },
          {
            "term": "조립제법",
            "src": "solution",
            "quote": "조립제법을 쓰면",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "인수",
            "src": "stem",
            "quote": "$(x-1)(x+2)$로 나누어떨어질 때",
            "evidenceType": "IMPLIED",
            "justification": "두 일차식을 인수로 갖는 조건"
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
    "id": 22,
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 7,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-DISCRIMINANT",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "이차방정식과 이차함수 > 직선과 포물선",
    "tags": [
      "이차방정식과 이차함수",
      "직선과 포물선",
      "접선 조건"
    ],
    "content": "$x$에 대한 이차방정식 $x^2+2(k+a)x+k^2-6k+b=0$이 실수 $k$의 값에 관계없이 항상 중근을 가질 때, 실수 $a$, $b$의 값을 구하는 과정을 상세히 서술하시오. [7.0점]",
    "choices": [],
    "answer": "$a=-3$, $b=9$",
    "solution": "주어진 이차방정식이 중근을 가지므로 판별식 $D=0$이어야 한다.\n$\\dfrac{D}{4}=(k+a)^2-(k^2-6k+b)=k^2+2ak+a^2-k^2+6k-b=(2a+6)k+(a^2-b)=0$\n이 등식이 실수 $k$의 값에 관계없이 항상 성립해야 하므로 $k$에 대한 항등식이다.\n따라서 $2a+6=0$, $a^2-b=0$이므로 $a=-3$, $b=(-3)^2=9$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "중근 조건과 항등식 결합 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식과 계수비교만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식의 중근 조건 $D/4=0$을 $k$에 관한 항등식으로 정리해 두 실수 $a, b$를 구하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$D/4=(k+a)^2-(k^2-6k+b)=0$을 $k$에 대하여 내림차순 정리한 뒤 계수비교법을 적용한다.",
    "decisiveStep": "$(2a+6)k+(a^2-b)=0$에서 $2a+6=0$, $a^2-b=0$을 풀어 $a=-3, b=9$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "접선 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "$D/4=(k+a)^2-(k^2-6k+b)=0$을 $k$에 대하여 내림차순 정리한 뒤 계수비교법을 적용한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_UNIVERSAL_INPUTS"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천고_1학기_중간_고1_유사2_Q22",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2+2(k+a)x+k^2-6k+b=0$이"
          }
        ],
        "goal": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 $a$, $b$의 값을 구하는 과정을"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D=0$이어야 한다.",
            "evidenceType": "NAMED"
          },
          {
            "term": "항등식",
            "src": "solution",
            "quote": "$k$에 대한 항등식이다.",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "중근",
            "src": "stem",
            "quote": "항상 중근을 가질 때"
          },
          {
            "term": "항상성립",
            "src": "stem",
            "quote": "실수 $k$의 값에 관계없이 항상"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
    "templateKey": "TPL_H1_DISCRIMINANT_PARAMETER_IDENTITY",
    "rpmPrimaryRecordId": "H1-RPM-028",
    "subUnit": "판별식과 근의 조건",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "이차방정식",
    "standardUnitOrder": 5
  },
  {
    "id": 23,
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 7,
    "questionType": "서술형",
    "layoutTag": "essay",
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
    "content": "어느 지역 농협에서 매달 특산물을 $x$톤 판매할 때, 운송비를 제외하면 $1$톤당 $\\left(80-\\dfrac{x}{4}\\right)$천 원의 이익이 생기고, 운송비는 기본 요금 $30$만 원과 $1$톤당 $2$만 원의 추가 요금이 발생한다고 한다. 매월 순이익금이 최대가 되려면 매달 몇 톤을 판매해야 하는지 구하고, 그때의 최대 순이익금을 구하는 과정을 상세히 서술하시오. [7.0점]",
    "choices": [],
    "answer": "$120$톤, 최대 순이익금 $330$만 원",
    "solution": "금액의 단위를 천 원으로 통일하면 운송비를 제외한 이익은 $x\\left(80-\\dfrac{x}{4}\\right)$천 원이고, 총 운송비는 $300+20x$천 원이다.\n매월 순이익금을 $P(x)$천 원이라 하면\n$P(x)=x\\left(80-\\dfrac{x}{4}\\right)-(300+20x)=-\\dfrac{1}{4}x^2+60x-300=-\\dfrac{1}{4}(x-120)^2+3300$\n$x>0$에서 이차함수 $P(x)$는 $x=120$일 때 최댓값 $3300$(천 원), 즉 $330$만 원을 갖는다.\n따라서 매달 $120$톤을 판매해야 하며, 이때의 최대 순이익금은 $330$만 원이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수 수익 모델링 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "단위 통일과 완전제곱식 변환만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "만 원과 천 원 단위를 통일하여 순이익 이차함수 $P(x)$를 모델링하고 최대 판매량과 최대 순이익금을 모두 구하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "단위를 천 원으로 통일해 $P(x)=-\\frac{1}{4}x^2+60x-300$을 세우고 완전제곱식으로 최댓값을 구한다.",
    "decisiveStep": "$P(x)=-\\frac{1}{4}(x-120)^2+3300$에서 $x=120$톤, 최대 순이익금 $330$만 원을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "조건식 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_MODEL",
      "why": "단위를 천 원으로 통일해 $P(x)=-\\frac{1}{4}x^2+60x-300$을 세우고 완전제곱식으로 최댓값을 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천고_1학기_중간_고1_유사2_Q23",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "solution",
            "quote": "이차함수 $P(x)$는"
          }
        ],
        "goal": [
          {
            "term": "최댓값",
            "src": "solution",
            "quote": "최댓값 $3300$(천 원)"
          }
        ],
        "method": [
          {
            "term": "모델링",
            "src": "solution",
            "quote": "매월 순이익금을 $P(x)$천 원이라 하면",
            "evidenceType": "IMPLIED",
            "justification": "단위를 통일해 수익과 비용의 차로 이차함수를 세움"
          },
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "=-\\dfrac{1}{4}(x-120)^2+3300",
            "evidenceType": "IMPLIED",
            "justification": "표준형 변환으로 꼭짓점에서 최댓값을 구함"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "solution",
            "quote": "$x>0$에서",
            "evidenceType": "IMPLIED",
            "justification": "판매량 양수 조건"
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
  }
];
