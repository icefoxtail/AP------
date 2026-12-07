window.examTitle = "23_순천여고_1학기_중간_고1_유사2";
window.examDisplayTitle = "23_순천여고_1학기_중간_고1_유사2";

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
    "content": "$\\left(1+\\dfrac{1}{i}+\\dfrac{1}{i^2}+\\cdots+\\dfrac{1}{i^9}\\right)-i^{11}$의 값은? (단, $i=\\sqrt{-1}$) [3.6점]",
    "choices": [
      "$-1$",
      "$0$",
      "$1$",
      "$2$",
      "$3$"
    ],
    "answer": "③",
    "solution": "$\\dfrac{1}{i}=-i$, $\\dfrac{1}{i^2}=-1$, $\\dfrac{1}{i^3}=i$, $\\dfrac{1}{i^4}=1$이므로 연속된 네 항의 합은 $0$이다.\n따라서 $1+\\dfrac{1}{i}+\\dfrac{1}{i^2}+\\cdots+\\dfrac{1}{i^9}=(1-i-1+i)+(1-i-1+i)+1-i=1-i$\n또한 $i^{11}=(i^4)^2\\cdot i^3=-i$이므로 $(1-i)-(-i)=1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "허수단위 거듭제곱 주기성 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "주기성 소거만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "역수 형태의 허수단위 거듭제곱 합에 주기성을 적용해 연속된 네 항의 합이 0임을 이용하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$\\frac{1}{i}=-i$와 $(-i)$의 4주기 합이 $0$임을 이용해 남은 항과 $-i^{11}$을 계산한다.",
    "decisiveStep": "$1-i-(-i)=1$로 정리한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "주기성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
      "templateKey": "TPL_H1_COMPLEX_I_PERIOD",
      "why": "$\\frac{1}{i}=-i$와 $(-i)$의 4주기 합이 $0$임을 이용해 남은 항과 $-i^{11}$을 계산한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천여고_1학기_중간_고1_유사2_Q01",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "허수단위",
            "src": "stem",
            "quote": "$i=\\sqrt{-1}$"
          }
        ],
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$\\left(1+\\dfrac{1}{i}+\\dfrac{1}{i^2}+\\cdots+\\dfrac{1}{i^9}\\right)-i^{11}$의 값은?"
          }
        ],
        "method": [
          {
            "term": "주기",
            "src": "solution",
            "quote": "연속된 네 항의 합은 $0$이다.",
            "evidenceType": "IMPLIED",
            "justification": "i의 거듭제곱 주기 4를 이용해 8개 항을 소거함"
          }
        ],
        "condition": [
          {
            "term": "거듭제곱",
            "src": "solution",
            "quote": "$i^{11}=(i^4)^2\\cdot i^3=-i$이므로",
            "evidenceType": "IMPLIED",
            "justification": "지수 법칙으로 고차 거듭제곱을 간단히 함"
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
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3.7,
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
      "켤레복소수"
    ],
    "content": "복소수 $z$와 그 켤레복소수 $\\overline{z}$에 대하여 $(2+i)z+(1-i)\\overline{z}=7+4i$가 성립할 때, $z\\overline{z}$의 값은? (단, $i=\\sqrt{-1}$) [3.7점]",
    "choices": [
      "$29$",
      "$34$",
      "$37$",
      "$41$",
      "$45$"
    ],
    "answer": "④",
    "solution": "$z=a+bi$ ($a, b$는 실수)라 하면 $\\overline{z}=a-bi$이다.\n$(2+i)(a+bi)+(1-i)(a-bi)=(2a-b)+(a+2b)i+(a-b)-(a+b)i=(3a-2b)+bi$\n복소수가 서로 같을 조건에 의하여 $3a-2b=7$, $b=4$이므로 $3a-8=7 \\implies a=5$이다.\n따라서 $z=5+4i$이므로 $z\\overline{z}=5^2+4^2=41$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 상등 및 켤레복소수 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "실수부·허수부 비교만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복소수 $z$와 그 켤레복소수 $\\overline{z}$가 함께 포함된 일차방정식에서 $z=a+bi$를 대입해 계수를 구한 뒤 $z\\overline{z}$를 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "$z=a+bi$, $\\overline{z}=a-bi$를 대입해 실수부분과 허수부분을 비교하여 $a=5, b=4$를 구한다.",
    "decisiveStep": "$(3a-2b)+bi=7+4i$에서 $b=4, a=5$를 얻어 $z\\overline{z}=41$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 연산",
      "l4": "켤레복소수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_CONJUGATE_NORM",
      "why": "$z=a+bi$, $\\overline{z}=a-bi$를 대입해 실수부분과 허수부분을 비교하여 $a=5, b=4$를 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천여고_1학기_중간_고1_유사2_Q02",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "복소수 $z$와 그 켤레복소수 $\\overline{z}$에 대하여"
          }
        ],
        "goal": [
          {
            "term": "곱",
            "src": "stem",
            "quote": "$z\\overline{z}$의 값은?"
          }
        ],
        "method": [
          {
            "term": "켤레복소수",
            "src": "solution",
            "quote": "$\\overline{z}=a-bi$이다.",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "solution",
            "quote": "$a, b$는 실수",
            "evidenceType": "IMPLIED",
            "justification": "복소수 상등 조건 적용을 위해 실수부·허수부를 실수로 설정"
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
    "rpmPrimaryRecordId": "H1-RPM-022",
    "subUnit": "복소수의 계산",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "복소수",
    "standardUnitOrder": 4
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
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
    "content": "이차방정식 $x^2-4x+2=0$의 두 근을 $\\alpha$, $\\beta$라 할 때, $\\dfrac{\\beta}{\\alpha}+\\dfrac{\\alpha}{\\beta}$의 값은? [3.7점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "⑤",
    "solution": "근과 계수의 관계에 의하여 $\\alpha+\\beta=4$, $\\alpha\\beta=2$이다.\n$\\dfrac{\\beta}{\\alpha}+\\dfrac{\\alpha}{\\beta}=\\dfrac{\\alpha^2+\\beta^2}{\\alpha\\beta}=\\dfrac{(\\alpha+\\beta)^2-2\\alpha\\beta}{\\alpha\\beta}=\\dfrac{4^2-2\\cdot 2}{2}=\\dfrac{12}{2}=6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계 대칭식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "통분과 대칭식 변형만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근과 계수의 관계로 두 근의 합과 곱을 구한 뒤 분수식 $\\frac{\\beta}{\\alpha}+\\frac{\\alpha}{\\beta}$를 통분하여 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "통분한 식 $\\frac{\\alpha^2+\\beta^2}{\\alpha\\beta}$에 $\\alpha+\\beta=4, \\alpha\\beta=2$를 대입한다.",
    "decisiveStep": "$\\frac{4^2-2\\cdot 2}{2}=6$을 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근의 합·곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE",
      "why": "통분한 식 $\\frac{\\alpha^2+\\beta^2}{\\alpha\\beta}$에 $\\alpha+\\beta=4, \\alpha\\beta=2$를 대입한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천여고_1학기_중간_고1_유사2_Q03",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2-4x+2=0$의 두 근을"
          }
        ],
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$\\dfrac{\\beta}{\\alpha}+\\dfrac{\\alpha}{\\beta}$의 값은?"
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
            "term": "대칭식",
            "src": "solution",
            "quote": "=\\dfrac{(\\alpha+\\beta)^2-2\\alpha\\beta}{\\alpha\\beta}=",
            "evidenceType": "IMPLIED",
            "justification": "분자를 두 근의 합과 곱의 대칭식으로 변형함"
          }
        ],
        "condition": [
          {
            "term": "합",
            "src": "solution",
            "quote": "$\\alpha+\\beta=4$"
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
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 3.8,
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
    "content": "이차함수 $y=x^2+ax+4$의 그래프와 직선 $y=3x+a$가 접할 때, 모든 실수 $a$의 값의 합은? [3.8점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "②",
    "solution": "두 식을 연립하면 $x^2+ax+4=3x+a \\implies x^2+(a-3)x+(4-a)=0$이다.\n접하므로 판별식 $D=(a-3)^2-4(4-a)=a^2-2a-7=0$이어야 한다.\n이 $a$에 대한 이차방정식의 판별식은 $\\dfrac{D_a}{4}=1+7=8>0$이므로 서로 다른 두 실근이 존재한다.\n따라서 근과 계수의 관계에 의하여 모든 실수 $a$의 값의 합은 $2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "포물선과 직선의 접선 조건 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식과 근과 계수의 관계만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "포물선과 직선 모두에 미지수 $a$가 포함되어 접선 조건 $D=0$이 $a$에 대한 이차방정식이 되는 문항이다.",
    "level": "중",
    "primaryMethod": "연립방정식 $x^2+(a-3)x+(4-a)=0$의 판별식 $D=0$에서 근과 계수의 관계로 모든 $a$의 합을 구한다.",
    "decisiveStep": "$a^2-2a-7=0$의 판별식이 양수임을 확인하고 두 실근의 합 $2$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "접선 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "연립방정식 $x^2+(a-3)x+(4-a)=0$의 판별식 $D=0$에서 근과 계수의 관계로 모든 $a$의 합을 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천여고_1학기_중간_고1_유사2_Q04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2+ax+4$의 그래프와"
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
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D=(a-3)^2-4(4-a)=a^2-2a-7=0$이어야 한다.",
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
            "quote": "직선 $y=3x+a$가 접할 때"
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
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 3.8,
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
    "content": "삼차방정식 $x^3+ax^2+bx+2=0$의 한 근이 $1+\\sqrt{2}$일 때, 유리수 $a$, $b$에 대하여 $a-b$의 값은? [3.8점]",
    "choices": [
      "$-7$",
      "$-5$",
      "$-1$",
      "$1$",
      "$7$"
    ],
    "answer": "①",
    "solution": "$a, b$가 유리수이고 한 근이 $1+\\sqrt{2}$이므로 $1-\\sqrt{2}$도 근이다. 나머지 한 근을 $\\gamma$라 하면\n세 근의 곱에서 $(1+\\sqrt{2})(1-\\sqrt{2})\\gamma=-2 \\implies -\\gamma=-2 \\implies \\gamma=2$이다.\n따라서 세 근이 $1+\\sqrt{2}, 1-\\sqrt{2}, 2$이므로\n$a=-(1+\\sqrt{2}+1-\\sqrt{2}+2)=-4$\n$b=(1+\\sqrt{2})(1-\\sqrt{2})+2(1+\\sqrt{2}+1-\\sqrt{2})=-1+4=3$\n그러므로 $a-b=-4-3=-7$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차방정식 켤레근 성질 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "켤레근과 근과 계수의 관계만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "유리수 계수 삼차방정식의 무리수 켤레근 성질과 세 근의 곱 조건으로 나머지 한 근을 구해 계수를 결정하는 문항이다.",
    "level": "중",
    "primaryMethod": "켤레근 $1-\\sqrt{2}$와 세 근의 곱 $-2$를 이용해 나머지 한 근 $2$를 찾고 $a, b$를 구한다.",
    "decisiveStep": "$a=-4$, $b=3$을 구해 $a-b=-7$을 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차·사차방정식",
      "l4": "인수분해형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
      "templateKey": "TPL_H1_HIGHER_FACTOR_ROOT",
      "why": "켤레근 $1-\\sqrt{2}$와 세 근의 곱 $-2$를 이용해 나머지 한 근 $2$를 찾고 $a, b$를 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천여고_1학기_중간_고1_유사2_Q05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "삼차방정식",
            "src": "stem",
            "quote": "삼차방정식 $x^3+ax^2+bx+2=0$의 한 근이"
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
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "세 근의 곱에서",
            "evidenceType": "IMPLIED",
            "justification": "삼차방정식의 세 근의 합·곱 관계로 계수를 구함"
          }
        ],
        "condition": [
          {
            "term": "유리수",
            "src": "stem",
            "quote": "유리수 $a$, $b$에 대하여"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
    "templateKey": "TPL_H1_HIGHER_DEGREE_EQUATION_ROOT",
    "rpmPrimaryRecordId": "H1-RPM-039",
    "subUnit": "고차방정식의 풀이",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "여러 가지 방정식",
    "standardUnitOrder": 7
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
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
    "content": "복소수 $z$와 그 켤레복소수 $\\overline{z}$에 대하여 다음 설명 중 옳지 않은 것은? (단, $i=\\sqrt{-1}$) [3.9점]",
    "choices": [
      "$z+\\overline{z}$는 항상 실수이다.",
      "$z^2+\\overline{z}^2=0$이면 $z=0$이다.",
      "$(z-\\overline{z})i$는 항상 실수이다.",
      "$z\\overline{z}=0$이면 $z=0$이다.",
      "$\\overline{z^2}=(\\overline{z})^2$이다."
    ],
    "answer": "②",
    "solution": "$z=a+bi$ ($a, b$는 실수)라 하면 $\\overline{z}=a-bi$이다.\n① $z+\\overline{z}=2a$이므로 항상 실수이다.\n② $z=1+i$이면 $z^2=2i$, $\\overline{z}^2=-2i$이므로 $z^2+\\overline{z}^2=0$이지만 $z\\neq 0$이다. 따라서 옳지 않다.\n③ $(z-\\overline{z})i=2bi\\cdot i=-2b$이므로 항상 실수이다.\n④ $z\\overline{z}=a^2+b^2=0$이면 $a=b=0$이므로 $z=0$이다.\n⑤ $\\overline{z^2}=a^2-b^2-2abi=(a-bi)^2=(\\overline{z})^2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "켤레복소수 성질 진위 판정 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수적 전개와 반례 제시만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "켤레복소수 성질 명제의 참·거짓을 판별하면서 $z^2+\\overline{z}^2=0$이 순허수·실수 이외의 복소수에서도 성립함을 찾아내는 문항이다.",
    "level": "중",
    "primaryMethod": "각 선택지에 $z=a+bi$를 대입해 검증하고 ②에서 반례 $z=1+i$를 확인한다.",
    "decisiveStep": "$z=1+i$일 때 $z^2+\\overline{z}^2=2i+(-2i)=0$이지만 $z\\neq 0$임을 보인다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 연산",
      "l4": "켤레복소수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_CONJUGATE_NORM",
      "why": "각 선택지에 $z=a+bi$를 대입해 검증하고 ②에서 반례 $z=1+i$를 확인한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천여고_1학기_중간_고1_유사2_Q06",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "복소수 $z$와 그 켤레복소수 $\\overline{z}$에 대하여"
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
            "term": "켤레복소수",
            "src": "solution",
            "quote": "$\\overline{z}=a-bi$이다.",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "solution",
            "quote": "$a, b$는 실수",
            "evidenceType": "IMPLIED",
            "justification": "복소수 성질 확인을 위해 실수부·허수부를 실수로 둠"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "templateKey": "TPL_H1_COMPLEX_OPERATION_AUDIT",
    "rpmPrimaryRecordId": "H1-RPM-024",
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
    "points": 3.9,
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
    "content": "절댓값 부등식 $|2x-a|<b$의 해가 $-1<x<5$일 때, 두 상수 $a$, $b$에 대하여 $a+b$의 값은? [3.9점]",
    "choices": [
      "$4$",
      "$6$",
      "$8$",
      "$10$",
      "$12$"
    ],
    "answer": "④",
    "solution": "$|2x-a|<b$가 해를 가지므로 $b>0$이고 $-b<2x-a<b$, 즉 $\\dfrac{a-b}{2}<x<\\dfrac{a+b}{2}$이다.\n해가 $-1<x<5$이므로 $\\dfrac{a-b}{2}=-1$, $\\dfrac{a+b}{2}=5$에서 $a+b=10$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "절댓값 일차부등식 계수 결정 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "부등식 변형과 양 끝값 비교만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x$의 계수가 $2$인 절댓값 일차부등식의 해가 주어졌을 때 양 끝값을 연립해 두 미지수의 합을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$-b<2x-a<b$를 $x$의 범위로 정리한 뒤 양 끝값을 $-1, 5$와 비교한다.",
    "decisiveStep": "$\\frac{a-b}{2}=-1$, $\\frac{a+b}{2}=5$에서 $a+b=10$을 바로 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "연립일차부등식",
      "l4": "해의 범위"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
      "templateKey": "TPL_H1_LINEAR_INEQUALITY_INTERVAL",
      "why": "$-b<2x-a<b$를 $x$의 범위로 정리한 뒤 양 끝값을 $-1, 5$와 비교한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천여고_1학기_중간_고1_유사2_Q07",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "절댓값",
            "src": "stem",
            "quote": "절댓값 부등식 $|2x-a|<b$의 해가"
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
            "term": "부등식",
            "src": "stem",
            "quote": "절댓값 부등식 $|2x-a|<b$의 해가",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "$-1<x<5$일 때"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_ABSOLUTE_VALUE_EQUATION_INEQUALITY",
    "templateKey": "TPL_H1_ABSOLUTE_DIRECT_INTERVAL",
    "rpmPrimaryRecordId": "H1-RPM-045",
    "subUnit": "절댓값 부등식",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "여러 가지 부등식",
    "standardUnitOrder": 8
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4,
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
      "대칭식 활용"
    ],
    "content": "연립방정식 $\\begin{cases}x+y=6\\\\x^2+xy+y^2=31\\end{cases}$을 만족시키는 실수 $x$, $y$에 대하여 $|x-y|$의 값은? [4.0점]",
    "choices": [
      "$\\sqrt{2}$",
      "$2$",
      "$\\sqrt{6}$",
      "$3$",
      "$4$"
    ],
    "answer": "⑤",
    "solution": "$x^2+xy+y^2=(x+y)^2-xy=31$에 $x+y=6$을 대입하면 $36-xy=31 \\implies xy=5$이다.\n따라서 $(x-y)^2=(x+y)^2-4xy=36-20=16$이므로 $|x-y|=4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "대칭식 연립방정식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈 공식 변형만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대칭형 이차연립방정식에서 $x+y$와 $x^2+xy+y^2$으로부터 $xy$를 구한 뒤 $|x-y|$를 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "$(x+y)^2-xy=31$에서 $xy=5$를 구하고 $(x-y)^2=(x+y)^2-4xy$를 계산한다.",
    "decisiveStep": "$(x-y)^2=36-20=16$에서 $|x-y|=4$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "연립방정식",
      "l4": "대칭식 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_SYSTEM_EQUATION",
      "templateKey": "TPL_H1_SYSTEM_BRANCH_COMMON_ROOT",
      "why": "$(x+y)^2-xy=31$에서 $xy=5$를 구하고 $(x-y)^2=(x+y)^2-4xy$를 계산한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천여고_1학기_중간_고1_유사2_Q08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "연립방정식",
            "src": "stem",
            "quote": "연립방정식 $\\begin{cases}x+y=6\\\\x^2+xy+y^2=31\\end{cases}$을"
          }
        ],
        "goal": [
          {
            "term": "차",
            "src": "stem",
            "quote": "$|x-y|$의 값은?"
          }
        ],
        "method": [
          {
            "term": "대칭식",
            "src": "solution",
            "quote": "$x^2+xy+y^2=(x+y)^2-xy=31$",
            "evidenceType": "IMPLIED",
            "justification": "합과 곱의 대칭식으로 식을 변형함"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 $x$, $y$에 대하여"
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
    "rpmPrimaryRecordId": "H1-RPM-042",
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
    "points": 4,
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
    "content": "이차함수 $y=x^2-kx+3$의 그래프와 직선 $y=x+1$이 서로 다른 두 점 $A$, $B$에서 만나고, 두 점 $A$, $B$의 $x$좌표의 차가 $3$일 때, 모든 실수 $k$의 값의 곱은? [4.0점]",
    "choices": [
      "$-8$",
      "$-9$",
      "$-12$",
      "$-15$",
      "$-16$"
    ],
    "answer": "⑤",
    "solution": "두 식을 연립하면 $x^2-kx+3=x+1 \\implies x^2-(k+1)x+2=0$이다.\n두 교점의 $x$좌표를 $\\alpha, \\beta$라 하면 $\\alpha+\\beta=k+1$, $\\alpha\\beta=2$이고 $|\\alpha-\\beta|=3$이므로\n$(\\alpha-\\beta)^2=(\\alpha+\\beta)^2-4\\alpha\\beta=(k+1)^2-8=9$\n따라서 $k^2+2k-16=0$이고 판별식 $\\dfrac{D_k}{4}=1+16=17>0$이므로 두 실근의 곱은 $-16$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "포물선과 직선 교점 거리 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "연립방정식과 근과 계수의 관계만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수와 직선의 두 교점의 $x$좌표 차가 주어졌을 때 근과 계수의 관계로 모든 $k$의 값의 곱을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$x^2-(k+1)x+2=0$의 두 근 $\\alpha, \\beta$에 대해 $(\\alpha-\\beta)^2=(\\alpha+\\beta)^2-4\\alpha\\beta=9$를 세운다.",
    "decisiveStep": "$(k+1)^2-8=9 \\implies k^2+2k-16=0$에서 모든 실수 $k$의 곱 $-16$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "그래프와 근",
      "l4": "x축과의 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY",
      "why": "$x^2-(k+1)x+2=0$의 두 근 $\\alpha, \\beta$에 대해 $(\\alpha-\\beta)^2=(\\alpha+\\beta)^2-4\\alpha\\beta=9$를 세운다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천여고_1학기_중간_고1_유사2_Q09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2-kx+3$의 그래프와"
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
            "quote": "$\\alpha+\\beta=k+1$, $\\alpha\\beta=2$이고",
            "evidenceType": "IMPLIED",
            "justification": "연립방정식의 두 근의 합과 곱을 이용함"
          }
        ],
        "condition": [
          {
            "term": "차",
            "src": "stem",
            "quote": "$x$좌표의 차가 $3$일 때"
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
    "id": 10,
    "sourceQid": "10",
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
    "subUnitKey": "H15-SA-08-SYSTEM_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-SYSTEM_INEQUALITY",
    "category": "여러 가지 부등식 > 연립일차부등식",
    "tags": [
      "여러 가지 부등식",
      "연립일차부등식",
      "해의 범위"
    ],
    "content": "연립부등식 $\\begin{cases}3x-2<x+k\\\\2(x-1)\\ge x+3\\end{cases}$의 해가 존재하지 않도록 하는 정수 $k$의 최댓값은? [4.0점]",
    "choices": [
      "$8$",
      "$9$",
      "$10$",
      "$11$",
      "$12$"
    ],
    "answer": "①",
    "solution": "첫째 부등식에서 $2x<k+2 \\implies x<\\dfrac{k+2}{2}$이고,\n둘째 부등식에서 $2x-2\\ge x+3 \\implies x\\ge 5$이다.\n두 범위의 공통부분이 존재하지 않으려면 $\\dfrac{k+2}{2}\\le 5$이어야 하므로 $k+2\\le 10$, 즉 $k\\le 8$이다.\n따라서 정수 $k$의 최댓값은 $8$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연립일차부등식 해 없음 조건 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "일차부등식 경계 비교만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "연립일차부등식의 해가 존재하지 않도록 등호 경계를 포함해 정수 $k$의 최댓값을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$x<\\frac{k+2}{2}$와 $x \\ge 5$의 공통부분이 없도록 $\\frac{k+2}{2} \\le 5$를 푼다.",
    "decisiveStep": "등호 포함 여부($k=8$일 때 $x<5$와 $x \\ge 5$의 교집합이 공집합)를 확인해 최댓값 $8$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "연립일차부등식",
      "l4": "해의 범위"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
      "templateKey": "TPL_H1_LINEAR_INEQUALITY_INTERVAL",
      "why": "$x<\\frac{k+2}{2}$와 $x \\ge 5$의 공통부분이 없도록 $\\frac{k+2}{2} \\le 5$를 푼다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천여고_1학기_중간_고1_유사2_Q10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "부등식",
            "src": "stem",
            "quote": "연립부등식 $\\begin{cases}3x-2<x+k\\\\2(x-1)\\ge x+3\\end{cases}$의"
          }
        ],
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "정수 $k$의 최댓값은?"
          }
        ],
        "method": [
          {
            "term": "부등식",
            "src": "solution",
            "quote": "두 범위의 공통부분이 존재하지 않으려면",
            "evidenceType": "IMPLIED",
            "justification": "두 일차부등식 해의 교집합이 공집합일 조건을 세움"
          }
        ],
        "condition": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "정수 $k$의 최댓값은?"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
    "templateKey": "TPL_H1_LINEAR_INEQUALITY_INTERVAL",
    "rpmPrimaryRecordId": "H1-RPM-045",
    "subUnit": "연립부등식",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "여러 가지 부등식",
    "standardUnitOrder": 8
  },
  {
    "id": 11,
    "sourceQid": "11",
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
    "standardUnitKey": "H15-SA-01",
    "subUnitKey": "H15-SA-01-POLYNOMIAL_DIVISION",
    "conceptClusterKey": "H15-SA-02-REMAINDER_FACTOR",
    "category": "항등식과 나머지정리 > 인수정리",
    "tags": [
      "항등식과 나머지정리",
      "인수정리",
      "미정계수 결정"
    ],
    "content": "$x$에 대한 다항식 $x^3+5x^2+ax+b$를 $(x+1)^2$으로 나누었을 때의 몫을 $Q(x)$, 나머지를 $2x+3$이라 할 때, $a+b+Q(2)$의 값은? (단, $a$, $b$는 상수이다.) [4.0점]",
    "choices": [
      "$16$",
      "$18$",
      "$20$",
      "$22$",
      "$24$"
    ],
    "answer": "③",
    "solution": "$x^3$의 계수가 $1$이므로 $Q(x)=x+c$ ($c$는 상수)라 하면\n$x^3+5x^2+ax+b=(x+1)^2(x+c)+2x+3=x^3+(c+2)x^2+(2c+3)x+(c+3)$\n양변의 계수를 비교하면 $c+2=5 \\implies c=3$이므로 $Q(x)=x+3$이다.\n따라서 $a=2\\cdot 3+3=9$, $b=3+3=6$, $Q(2)=2+3=5$이므로 $a+b+Q(2)=9+6+5=20$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식의 나눗셈 항등식 계수 비교 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "몫 설정과 계수비교만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차다항식을 이차식으로 나눈 나머지가 주어졌을 때 일차 몫 $Q(x)=x+c$를 설정해 계수와 몫을 동시에 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$x^3+5x^2+ax+b=(x+1)^2(x+c)+2x+3$의 양변 계수를 비교해 $c=3, a=9, b=6$을 구한다.",
    "decisiveStep": "$Q(x)=x+3$에서 $Q(2)=5$를 구해 $a+b+Q(2)=20$을 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "인수정리",
      "l4": "미정계수 결정"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "$x^3+5x^2+ax+b=(x+1)^2(x+c)+2x+3$의 양변 계수를 비교해 $c=3, a=9, b=6$을 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천여고_1학기_중간_고1_유사2_Q11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $x^3+5x^2+ax+b$를"
          }
        ],
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$a+b+Q(2)$의 값은?"
          }
        ],
        "method": [
          {
            "term": "계수비교",
            "src": "solution",
            "quote": "양변의 계수를 비교하면",
            "evidenceType": "IMPLIED",
            "justification": "항등식을 전개해 동류항 계수를 비교함"
          }
        ],
        "condition": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "나머지를 $2x+3$이라 할 때"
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
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "category": "여러 가지 부등식 > 이차부등식",
    "tags": [
      "여러 가지 부등식",
      "이차부등식",
      "그래프를 이용한 해"
    ],
    "content": "$0\\le x\\le4$에서 이차부등식 $x^2-2ax+a+6\\ge0$이 항상 성립하도록 하는 실수 $a$의 최댓값은? [4.0점]",
    "choices": [
      "$-2$",
      "$0$",
      "$1$",
      "$2$",
      "$3$"
    ],
    "answer": "⑤",
    "solution": "$f(x)=x^2-2ax+a+6=(x-a)^2-a^2+a+6$이라 하자.\n(i) $a\\le 0$일 때: 최솟값 $f(0)=a+6\\ge 0 \\implies -6\\le a\\le 0$\n(ii) $0<a<4$일 때: 최솟값 $f(a)=-a^2+a+6\\ge 0 \\implies (a-3)(a+2)\\le 0 \\implies 0<a\\le 3$\n(iii) $a\\ge 4$일 때: 최솟값 $f(4)=22-7a\\ge 0 \\implies a\\le \\dfrac{22}{7}$이므로 모순이다.\n따라서 $-6\\le a\\le 3$이므로 실수 $a$의 최댓값은 $3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제한 구간 이차부등식 절대 성립 조건 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "축의 위치 분류와 최솟값 부등식으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제한된 구간에서 축 $x=a$의 위치에 따라 구간을 나누어 이차부등식이 항상 성립할 $a$의 최댓값을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "축 $x=a$의 위치($a \\le 0$, $0<a<4$, $a \\ge 4$)로 나누어 각 구간의 최솟값이 $0$ 이상일 조건을 푼다.",
    "decisiveStep": "$0<a<4$에서 $-a^2+a+6 \\ge 0 \\implies a \\le 3$이고 $a \\ge 4$에서는 해가 없음을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "이차부등식",
      "l4": "그래프를 이용한 해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
      "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL",
      "why": "축 $x=a$의 위치($a \\le 0$, $0<a<4$, $a \\ge 4$)로 나누어 각 구간의 최솟값이 $0$ 이상일 조건을 푼다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천여고_1학기_중간_고1_유사2_Q12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "부등식",
            "src": "stem",
            "quote": "이차부등식 $x^2-2ax+a+6\\ge0$이"
          }
        ],
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "실수 $a$의 최댓값은?"
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "(i) $a\\le 0$일 때:",
            "evidenceType": "IMPLIED",
            "justification": "대칭축 x=a의 위치에 따라 최솟값 지점을 분류함"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "$0\\le x\\le4$에서"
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
    "points": 4.1,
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
    "content": "$x$에 대한 이차방정식 $x^2+2(a+b)x+2a^2+3b^2-4b+4=0$이 실수 $a$, $b$에 대하여 중근을 가질 때, $a+b$의 값은? [4.1점]",
    "choices": [
      "$2$",
      "$4$",
      "$6$",
      "$8$",
      "$10$"
    ],
    "answer": "②",
    "solution": "중근을 가지므로 판별식 $D=0$이어야 한다.\n$\\dfrac{D}{4}=(a+b)^2-(2a^2+3b^2-4b+4)=-a^2+2ab-2b^2+4b-4=-(a-b)^2-(b-2)^2=0$\n$a, b$가 실수이므로 $a-b=0$, $b-2=0$에서 $a=2$, $b=2$이다.\n따라서 $a+b=4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "중근 판별식과 실수 부정방정식 결합 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "완전제곱식 변형만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식의 중근 조건 $D/4=0$을 두 완전제곱식의 합으로 변형해 실수 부정방정식의 해를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$D/4=(a+b)^2-(2a^2+3b^2-4b+4)=-(a-b)^2-(b-2)^2=0$으로 정리한다.",
    "decisiveStep": "실수 제곱의 합이 $0$이므로 $a=b=2$를 얻어 $a+b=4$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 근",
      "l4": "판별식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
      "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE",
      "why": "$D/4=(a+b)^2-(2a^2+3b^2-4b+4)=-(a-b)^2-(b-2)^2=0$으로 정리한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천여고_1학기_중간_고1_유사2_Q13",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2+2(a+b)x+2a^2+3b^2-4b+4=0$이"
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
            "quote": "판별식 $D=0$이어야 한다.",
            "evidenceType": "NAMED"
          },
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "=-(a-b)^2-(b-2)^2=0$",
            "evidenceType": "IMPLIED",
            "justification": "음의 완전제곱식의 합으로 변형해 실수해를 결정함"
          }
        ],
        "condition": [
          {
            "term": "중근",
            "src": "stem",
            "quote": "중근을 가질 때"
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
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.1,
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
    "content": "삼차방정식 $x^3+x^2+3x-5=0$의 한 허근을 $\\omega$라 하고 $z=\\dfrac{\\omega+1}{\\omega-1}$이라 할 때, $z\\overline{z}$의 값은? (단, $\\overline{z}$는 $z$의 켤레복소수이다.) [4.1점]",
    "choices": [
      "$\\dfrac{1}{4}$",
      "$\\dfrac{1}{3}$",
      "$\\dfrac{1}{2}$",
      "$1$",
      "$2$"
    ],
    "answer": "③",
    "solution": "$x^3+x^2+3x-5=(x-1)(x^2+2x+5)=0$이고 $\\omega$는 허근이므로 $\\omega, \\overline{\\omega}$는 $x^2+2x+5=0$의 두 근이다.\n근과 계수의 관계에 의하여 $\\omega+\\overline{\\omega}=-2$, $\\omega\\overline{\\omega}=5$이다.\n따라서\n$z\\overline{z}=\\dfrac{\\omega+1}{\\omega-1}\\cdot\\dfrac{\\overline{\\omega}+1}{\\overline{\\omega}-1}=\\dfrac{\\omega\\overline{\\omega}+(\\omega+\\overline{\\omega})+1}{\\omega\\overline{\\omega}-(\\omega+\\overline{\\omega})+1}=\\dfrac{5-2+1}{5+2+1}=\\dfrac{4}{8}=\\dfrac{1}{2}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차방정식 허근과 켤레복소수 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해와 근과 계수의 관계만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차방정식을 인수분해하여 허근 $\\omega$가 만족하는 이차방정식을 찾고 $z\\overline{z}$를 근과 계수의 관계로 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$(x-1)(x^2+2x+5)=0$에서 $\\omega+\\overline{\\omega}=-2, \\omega\\overline{\\omega}=5$를 구해 $z\\overline{z}$에 대입한다.",
    "decisiveStep": "$z\\overline{z}=\\frac{\\omega\\overline{\\omega}+(\\omega+\\overline{\\omega})+1}{\\omega\\overline{\\omega}-(\\omega+\\overline{\\omega})+1}=\\frac{4}{8}=\\frac{1}{2}$을 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차·사차방정식",
      "l4": "인수분해형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
      "templateKey": "TPL_H1_HIGHER_FACTOR_ROOT",
      "why": "$(x-1)(x^2+2x+5)=0$에서 $\\omega+\\overline{\\omega}=-2, \\omega\\overline{\\omega}=5$를 구해 $z\\overline{z}$에 대입한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천여고_1학기_중간_고1_유사2_Q14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "삼차방정식",
            "src": "stem",
            "quote": "삼차방정식 $x^3+x^2+3x-5=0$의 한 허근을"
          }
        ],
        "goal": [
          {
            "term": "곱",
            "src": "stem",
            "quote": "$z\\overline{z}$의 값은?"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "=(x-1)(x^2+2x+5)=0$이고",
            "evidenceType": "IMPLIED",
            "justification": "조립제법으로 삼차식을 일차식과 이차식의 곱으로 분해함"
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
            "term": "허근",
            "src": "stem",
            "quote": "한 허근을 $\\omega$라 하고"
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
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "category": "여러 가지 부등식 > 이차부등식",
    "tags": [
      "여러 가지 부등식",
      "이차부등식",
      "그래프를 이용한 해"
    ],
    "content": "부등식 $(a-1)x^2-2(a-1)x-4<0$이 모든 실수 $x$에 대하여 성립하도록 하는 정수 $a$의 개수는? [4.1점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "④",
    "solution": "(i) $a=1$일 때: $-4<0$이므로 모든 실수 $x$에 대하여 성립한다.\n(ii) $a\\neq 1$일 때: 이차부등식이 항상 성립하려면 $a-1<0$이고 판별식 $\\dfrac{D}{4}=(a-1)^2+4(a-1)<0$이어야 한다.\n$(a-1)(a+3)<0$에서 $-3<a<1$이다.\n(i), (ii)에 의하여 $-3<a\\le 1$이므로 정수 $a$는 $-2, -1, 0, 1$의 $4$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "미지수 계수 이차부등식 절대 성립 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "이차항 계수 0 분기와 판별식만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차항 계수 $a-1$이 $0$인 경우를 빠뜨리지 않고 확인해 절대부등식이 성립하는 정수 $a$의 개수를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$a=1$일 때 $-4<0$이 성립함을 먼저 확인하고, $a<1$일 때 $D/4<0$을 푼다.",
    "decisiveStep": "$-3<a<1$과 $a=1$을 합쳐 정수 $a \\in \\{-2, -1, 0, 1\\}$의 개수 $4$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "이차부등식",
      "l4": "그래프를 이용한 해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
      "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL",
      "why": "$a=1$일 때 $-4<0$이 성립함을 먼저 확인하고, $a<1$일 때 $D/4<0$을 푼다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천여고_1학기_중간_고1_유사2_Q15",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "부등식",
            "src": "stem",
            "quote": "부등식 $(a-1)x^2-2(a-1)x-4<0$이"
          }
        ],
        "goal": [
          {
            "term": "개수",
            "src": "stem",
            "quote": "정수 $a$의 개수는?"
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "(i) $a=1$일 때:",
            "evidenceType": "IMPLIED",
            "justification": "이차항 계수가 0인 경우와 0이 아닌 경우로 나눔"
          },
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $\\dfrac{D}{4}=(a-1)^2+4(a-1)<0$이어야 한다.",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "항상성립",
            "src": "stem",
            "quote": "모든 실수 $x$에 대하여 성립하도록 하는"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
    "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_GLOBAL_PARAMETER",
    "rpmPrimaryRecordId": "H1-RPM-047",
    "subUnit": "이차부등식",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "여러 가지 부등식",
    "standardUnitOrder": 8
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-06",
    "subUnitKey": "H15-SA-06-ROOT_CONDITION",
    "conceptClusterKey": "H15-SA-07-EQUATION_APPLICATION",
    "category": "여러 가지 방정식 > 방정식의 활용",
    "tags": [
      "여러 가지 방정식",
      "방정식의 활용",
      "근의 조건"
    ],
    "content": "이차방정식 $x^2-(a+1)x+2a+2=0$의 두 근이 모두 자연수가 되도록 하는 모든 실수 $a$의 값의 합은? [4.1점]",
    "choices": [
      "$15$",
      "$13$",
      "$11$",
      "$9$",
      "$7$"
    ],
    "answer": "①",
    "solution": "두 근을 자연수 $\\alpha, \\beta$라 하면 근과 계수의 관계에 의하여 $\\alpha+\\beta=a+1$, $\\alpha\\beta=2a+2=2(a+1)$이다.\n따라서 $\\alpha\\beta=2(\\alpha+\\beta) \\implies (\\alpha-2)(\\beta-2)=4$이다.\n$\\alpha, \\beta$가 자연수이므로 $\\alpha-2\\ge -1, \\beta-2\\ge -1$이고, 곱이 $4$인 순서쌍 $(\\alpha-2, \\beta-2)$는 $(1, 4), (4, 1), (2, 2)$뿐이다.\n(i) $(\\alpha, \\beta)=(3, 6)$일 때 $a+1=9 \\implies a=8$\n(ii) $(\\alpha, \\beta)=(4, 4)$일 때 $a+1=8 \\implies a=7$\n따라서 모든 실수 $a$의 값의 합은 $8+7=15$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식 자연수 근 부정방정식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "부정방정식 인수분해만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근과 계수의 관계에서 $a$를 소거해 자연수 부정방정식 $(\\alpha-2)(\\beta-2)=4$를 세우고 자연수 근 조건을 거르는 문항이다.",
    "level": "상",
    "primaryMethod": "$\\alpha+\\beta=a+1$, $\\alpha\\beta=2(a+1)$에서 $a+1$을 소거해 $(\\alpha-2)(\\beta-2)=4$를 푼다.",
    "decisiveStep": "자연수 해 $(\\alpha, \\beta)=(3, 6), (4, 4)$만 유효함을 확인해 $a=8, 7$의 합 $15$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "방정식의 활용",
      "l4": "근의 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "$\\alpha+\\beta=a+1$, $\\alpha\\beta=2(a+1)$에서 $a+1$을 소거해 $(\\alpha-2)(\\beta-2)=4$를 푼다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천여고_1학기_중간_고1_유사2_Q16",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2-(a+1)x+2a+2=0$의"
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
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계에 의하여",
            "evidenceType": "NAMED"
          },
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "(\\alpha-2)(\\beta-2)=4$이다.",
            "evidenceType": "IMPLIED",
            "justification": "부정방정식을 일차식의 곱 형태로 변형함"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "두 근이 모두 자연수가 되도록 하는"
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
    "rpmPrimaryRecordId": "H1-RPM-029",
    "subUnit": "근과 계수의 조건",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "이차방정식의 근과 계수",
    "standardUnitOrder": 6
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.2,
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
    "content": "모든 실수 $x$에 대하여 부등식 $|x+2|+|x-1|+|x-4|\\ge k$가 항상 성립하도록 하는 실수 $k$의 최댓값은? [4.2점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "③",
    "solution": "$f(x)=|x+2|+|x-1|+|x-4|$라 하면\n$x<-2$일 때 $f(x)=-3x+1$ (감소), $-2\\le x<1$일 때 $f(x)=-x+7$ (감소),\n$1\\le x<4$일 때 $f(x)=x+5$ (증가), $x\\ge 4$일 때 $f(x)=3x-1$ (증가)이다.\n따라서 $f(x)$는 $x=1$에서 최솟값 $f(1)=3+0+3=6$을 가지므로 $k\\le 6$이고, 실수 $k$의 최댓값은 $6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다중 절댓값 부등식 최솟값 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "구간별 일차식 증감 분석만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 절댓값의 합 $f(x)=|x+2|+|x-1|+|x-4|$의 최솟값이 중앙 기준점 $x=1$에서 나타남을 이용하는 문항이다.",
    "level": "중",
    "primaryMethod": "구간별 기울기를 분석하거나 중앙값 $x=1$에서 최솟값 $f(1)=6$을 구한다.",
    "decisiveStep": "모든 실수 $x$에 대하여 $f(x) \\ge f(1)=6$이므로 최댓값 $k=6$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "연립일차부등식",
      "l4": "해의 범위"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
      "templateKey": "TPL_H1_LINEAR_INEQUALITY_INTERVAL",
      "why": "구간별 기울기를 분석하거나 중앙값 $x=1$에서 최솟값 $f(1)=6$을 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천여고_1학기_중간_고1_유사2_Q17",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "절댓값",
            "src": "stem",
            "quote": "부등식 $|x+2|+|x-1|+|x-4|\\ge k$가"
          }
        ],
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "실수 $k$의 최댓값은?"
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "$x<-2$일 때",
            "evidenceType": "IMPLIED",
            "justification": "세 절댓값 기준점 -2, 1, 4로 구간을 나누어 최솟값을 찾음"
          }
        ],
        "condition": [
          {
            "term": "항상성립",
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
    "problemTypeKey": "PT_H1_ABSOLUTE_VALUE_EQUATION_INEQUALITY",
    "templateKey": "TPL_H1_ABSOLUTE_PIECEWISE_CASE",
    "rpmPrimaryRecordId": "H1-RPM-051",
    "subUnit": "절댓값 부등식",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "여러 가지 부등식",
    "standardUnitOrder": 8
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "category": "여러 가지 부등식 > 이차부등식",
    "tags": [
      "여러 가지 부등식",
      "이차부등식",
      "그래프를 이용한 해"
    ],
    "content": "다음 그림과 같이 $\\angle C=90^\\circ$이고 $\\overline{AC}=8$, $\\overline{BC}=12$인 직각삼각형 $ABC$가 있다. 빗변 $AB$ 위의 점 $P$에서 변 $BC$와 변 $AC$에 내린 수선의 발을 각각 $Q$, $R$라 할 때, 직사각형 $PQCR$의 넓이는 두 삼각형 $APR$과 $PBQ$의 넓이의 합의 $\\dfrac{3}{5}$보다 크다. $\\overline{QC}=a$라 할 때 이를 만족시키는 실수 $a$의 값의 범위가 $m<a<n$이면, $mn$의 값은? [4.3점]",
    "choices": [
      "$18$",
      "$27$",
      "$32$",
      "$36$",
      "$45$"
    ],
    "answer": "②",
    "solution": "$\\overline{QC}=a$ ($0<a<12$)라 하면 $\\overline{BQ}=12-a$이다. $\\triangle PBQ \\sim \\triangle ABC$이므로 $\\overline{PQ}:(12-a)=8:12 \\implies \\overline{PQ}=\\dfrac{2}{3}(12-a)$이다.\n직사각형 $PQCR$의 넓이 $S=\\dfrac{2}{3}a(12-a)$이고, $\\triangle ABC$의 넓이는 $\\dfrac{1}{2}\\cdot 8\\cdot 12=48$이므로 두 삼각형 $APR$과 $PBQ$의 넓이의 합은 $48-S$이다.\n조건에 의하여 $S>\\dfrac{3}{5}(48-S) \\implies \\dfrac{8}{5}S>\\dfrac{144}{5} \\implies S>18$이다.\n따라서 $\\dfrac{2}{3}a(12-a)>18 \\implies a^2-12a+27=(a-3)(a-9)<0$이므로 $3<a<9$이다.\n그러므로 $m=3, n=9$이고 $mn=27$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "직각삼각형 ABC(AC=8, BC=12)와 빗변 위 점 P에서 내린 수선의 발 Q, R로 이루어진 내접 직사각형 PQCR 도형이 필요하다.",
      "constructionSpec": {
        "kind": "PLANE_FIGURE_v1",
        "points": {
          "C": [
            0,
            0
          ],
          "B": [
            12,
            0
          ],
          "A": [
            0,
            8
          ],
          "P": [
            6,
            4
          ],
          "Q": [
            6,
            0
          ],
          "R": [
            0,
            4
          ]
        },
        "segments": [
          "AB",
          "BC",
          "CA",
          "PQ",
          "PR"
        ],
        "rightAngles": [
          "ACB",
          "PQC",
          "PRC"
        ],
        "dimensions": {
          "AC": "8",
          "BC": "12",
          "QC": "a"
        }
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 닮음비와 직사각형·삼각형 넓이 관계는 직각삼각형 내접 도형과 연동된다.",
      "constructionSpec": {
        "kind": "PLANE_FIGURE_v1",
        "highlightRegions": [
          "PQCR"
        ]
      }
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "medium",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직각삼각형에 내접하는 직사각형과 나머지 두 직각삼각형의 넓이 합 사이의 비례 부등식을 이차부등식으로 풀어 곱을 구하는 문항이다.",
    "level": "상",
    "primaryMethod": "닮음으로 $\\overline{PQ}=\\frac{2}{3}(12-a)$를 구하고 $S_{PQCR}>\\frac{3}{5}(48-S_{PQCR})$에서 $a^2-12a+27<0$을 푼다.",
    "decisiveStep": "$3<a<9$를 구해 $mn=27$을 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "이차부등식",
      "l4": "그래프를 이용한 해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
      "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL",
      "why": "닮음으로 $\\overline{PQ}=\\frac{2}{3}(12-a)$를 구하고 $S_{PQCR}>\\frac{3}{5}(48-S_{PQCR})$에서 $a^2-12a+27<0$을 푼다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천여고_1학기_중간_고1_유사2_Q18",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "직각삼각형",
            "src": "stem",
            "quote": "직각삼각형 $ABC$가 있다."
          },
          {
            "term": "직사각형",
            "src": "stem",
            "quote": "직사각형 $PQCR$의 넓이는"
          }
        ],
        "goal": [
          {
            "term": "곱",
            "src": "stem",
            "quote": "$mn$의 값은?"
          }
        ],
        "method": [
          {
            "term": "닮음",
            "src": "solution",
            "quote": "$\\triangle PBQ \\sim \\triangle ABC$이므로",
            "evidenceType": "IMPLIED",
            "justification": "두 직각삼각형의 닮음비로 선분 PQ의 길이를 구함"
          },
          {
            "term": "부등식",
            "src": "solution",
            "quote": "$S>\\dfrac{3}{5}(48-S) \\implies",
            "evidenceType": "IMPLIED",
            "justification": "넓이 조건을 이차부등식으로 변환함"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "실수 $a$의 값의 범위가 $m<a<n$이면"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
    "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL",
    "rpmPrimaryRecordId": "H1-RPM-047",
    "subUnit": "이차부등식",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "여러 가지 부등식",
    "standardUnitOrder": 8
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "ADVANCED",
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
    "content": "다항식 $f(x)$, $g(x)$가 다음 조건을 만족시킬 때, $g(1)$의 값은? [4.3점]\n(가) $f(x)$를 $g(x)$로 나누었을 때의 몫과 나머지가 모두 $g(x)-x^3$이다.\n(나) $g(x)$를 $g(x)-x^3$으로 나누었을 때의 몫은 이차식이다.\n(다) $f(0)+g(0)=-1$\n(라) $f(x)$의 최고차항의 계수는 $4$이다.",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "④",
    "solution": "(가)에서 $f(x)=g(x)\\{g(x)-x^3\\}+g(x)-x^3$이고 나머지의 차수는 $g(x)$의 차수보다 작으므로 $g(x)$는 최고차항이 $x^3$인 삼차식이다.\n(나)에서 삼차식 $g(x)$를 $g(x)-x^3$으로 나눈 몫이 이차식이므로 $g(x)-x^3$은 일차식이다.\n따라서 $g(x)=x^3+bx+c$ ($b\\neq 0$)라 놓을 수 있고, $f(x)$의 최고차항은 $x^3\\cdot bx=bx^4$이므로 (라)에서 $b=4$이다.\n$g(0)=c$, $f(0)=c^2+c$이므로 (다)에서 $(c^2+c)+c=(c+1)^2=0 \\implies c=-1$이다.\n따라서 $g(x)=x^3+4x-1$이므로 $g(1)=1+4-1=4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 나눗셈 차수 추론 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "차수 추론과 계수 결정만으로 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "medium",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "나눗셈 항등식과 차수 조건을 결합해 $g(x)$가 일차항만 남은 삼차식임을 추론하고 상수항 조건으로 $g(1)$을 결정하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "(가),(나)에서 $g(x)-x^3=bx+c$임을 추론하고 (라)로 $b=4$, (다)로 $c=-1$을 구한다.",
    "decisiveStep": "$c^2+2c+1=0$에서 $c=-1$을 유일하게 확정해 $g(1)=4$를 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 나눗셈",
      "l4": "다항식을 일차식으로 나누기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_DIVISION",
      "templateKey": "TPL_H1_POLY_DIVISION_EXECUTION",
      "why": "(가),(나)에서 $g(x)-x^3=bx+c$임을 추론하고 (라)로 $b=4$, (다)로 $c=-1$을 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천여고_1학기_중간_고1_유사2_Q19",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $f(x)$, $g(x)$가"
          }
        ],
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$g(1)$의 값은?"
          }
        ],
        "method": [
          {
            "term": "항등식",
            "src": "solution",
            "quote": "$f(x)=g(x)\\{g(x)-x^3\\}+g(x)-x^3$이고",
            "evidenceType": "IMPLIED",
            "justification": "나눗셈 항등식과 차수 조건으로 g(x)의 차수를 확정함"
          }
        ],
        "condition": [
          {
            "term": "최고차항",
            "src": "stem",
            "quote": "$f(x)$의 최고차항의 계수는 $4$이다."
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
    "points": 4.4,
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
      "구간 최대·최소"
    ],
    "content": "$0\\le x\\le2$에서 실수 $t$에 대하여 이차함수 $y=x^2-2tx+3t-1$의 최솟값을 $g(t)$라 할 때, 방정식 $g(t)=1$을 만족시키는 모든 실수 $t$의 값의 합은? [4.4점]",
    "choices": [
      "$3$",
      "$\\dfrac{5}{2}$",
      "$2$",
      "$\\dfrac{3}{2}$",
      "$1$"
    ],
    "answer": "①",
    "solution": "$y=(x-t)^2-t^2+3t-1$의 축은 $x=t$이다.\n(i) $t<0$일 때: $g(t)=3t-1=1 \\implies t=\\dfrac{2}{3}$ ($t<0$ 모순)\n(ii) $0\\le t\\le 2$일 때: $g(t)=-t^2+3t-1=1 \\implies t^2-3t+2=(t-1)(t-2)=0 \\implies t=1$ 또는 $t=2$ (모두 범위 만족)\n(iii) $t>2$일 때: $g(t)=4-4t+3t-1=3-t=1 \\implies t=2$ ($t>2$ 모순)\n따라서 모든 실수 $t$의 값은 $1, 2$이므로 그 합은 $1+2=3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "매개변수 이차함수 구간 최솟값 방정식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "축 위치 분류와 이차방정식 풀이만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "매개변수 $t$가 대칭축인 이차함수의 구간 최솟값 함수 $g(t)$를 구간별로 구한 뒤 방정식 $g(t)=1$의 모든 실근을 찾는 문항이다.",
    "level": "상",
    "primaryMethod": "$t<0$, $0 \\le t \\le 2$, $t>2$로 나누어 최솟값 $g(t)$를 구하고 각 구간에서 $g(t)=1$을 푼다.",
    "decisiveStep": "$0 \\le t \\le 2$에서 $-t^2+3t-1=1$을 풀어 $t=1, 2$를 얻고 다른 구간의 무효 해를 제외한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "$t<0$, $0 \\le t \\le 2$, $t>2$로 나누어 최솟값 $g(t)$를 구하고 각 구간에서 $g(t)=1$을 푼다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천여고_1학기_중간_고1_유사2_Q20",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2-2tx+3t-1$의"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "모든 실수 $t$의 값의 합은?"
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "(i) $t<0$일 때:",
            "evidenceType": "IMPLIED",
            "justification": "대칭축 t의 위치에 따라 최솟값 함수를 구간별로 정의함"
          }
        ],
        "condition": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "최솟값을 $g(t)$라 할 때"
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
    "id": 21,
    "sourceQid": "21",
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
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": "H15-SA-02-REMAINDER_FACTOR",
    "category": "항등식과 나머지정리 > 인수정리",
    "tags": [
      "항등식과 나머지정리",
      "인수정리",
      "미정계수 결정"
    ],
    "content": "$x^2$의 계수가 $1$인 두 이차다항식 $P(x)$, $Q(x)$가 모든 실수 $x$에 대하여 다음 조건을 만족시킬 때, $P(2)-Q(1)$의 값을 구하시오. [6.0점]\n(가) $(x+1)P(x)=(x-3)Q(x)$\n(나) $P(x)Q(x)=x^4-6x^3+9x^2+4x-12$",
    "choices": [],
    "answer": "$2$",
    "solution": "(가)에 $x=3$을 대입하면 $4P(3)=0 \\implies P(3)=0$, $x=-1$을 대입하면 $-4Q(-1)=0 \\implies Q(-1)=0$이다.\n$P(x), Q(x)$는 $x^2$의 계수가 $1$인 이차다항식이므로 $P(x)=(x-3)(x-k)$, $Q(x)=(x+1)(x-k)$라 놓을 수 있다.\n(나)에서 $x^4-6x^3+9x^2+4x-12=(x-3)(x+1)(x^2-4x+4)=(x-3)(x+1)(x-2)^2$이므로 $k=2$이다.\n따라서 $P(x)=(x-3)(x-2)$, $Q(x)=(x+1)(x-2)$이므로 $P(2)-Q(1)=0-(-2)=2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "항등식과 사차식 인수분해 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수정리와 인수분해만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "항등식 $(x+1)P(x)=(x-3)Q(x)$로부터 $P(x), Q(x)$의 인수를 찾고 곱의 사차식을 인수분해해 두 다항식을 확정하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$P(3)=0$, $Q(-1)=0$으로 $P(x)=(x-3)(x-k)$, $Q(x)=(x+1)(x-k)$를 세우고 사차식을 인수분해해 $k=2$를 구한다.",
    "decisiveStep": "$P(2)-Q(1)=0-(-2)=2$를 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "인수정리",
      "l4": "미정계수 결정"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "$P(3)=0$, $Q(-1)=0$으로 $P(x)=(x-3)(x-k)$, $Q(x)=(x+1)(x-k)$를 세우고 사차식을 인수분해해 $k=2$를 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천여고_1학기_중간_고1_유사2_Q21",
      "format": "서술형",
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
            "term": "식의값",
            "src": "stem",
            "quote": "$P(2)-Q(1)$의 값을 구하시오."
          }
        ],
        "method": [
          {
            "term": "인수정리",
            "src": "solution",
            "quote": "P(3)=0$,",
            "evidenceType": "IMPLIED",
            "justification": "항등식 양변에 x=3, -1을 대입해 일차인수를 찾음"
          },
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "=(x-3)(x+1)(x-2)^2$이므로",
            "evidenceType": "IMPLIED",
            "justification": "사차식을 인수분해하여 공통인수 x-k를 확정함"
          }
        ],
        "condition": [
          {
            "term": "계수",
            "src": "stem",
            "quote": "$x^2$의 계수가 $1$인"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_FACTOR_THEOREM",
    "templateKey": "TPL_H1_FACTOR_THEOREM_FACTOR",
    "rpmPrimaryRecordId": "H1-RPM-012",
    "subUnit": "나머지정리와 인수정리",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "항등식과 나머지정리",
    "standardUnitOrder": 2
  },
  {
    "id": 22,
    "sourceQid": "22",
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
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "category": "여러 가지 부등식 > 이차부등식",
    "tags": [
      "여러 가지 부등식",
      "이차부등식",
      "그래프를 이용한 해"
    ],
    "content": "이차함수 $y=f(x)$의 그래프와 기울기가 $-2$인 직선 $y=g(x)$가 다음 그림과 같다. 부등식 $f(x)\\le g(x)$의 해가 $0\\le x\\le 2$일 때, $f(x)$와 $g(x)$를 각각 구하는 과정을 상세히 서술하시오. (단, $f(-1)=f(4)=0$) [7.0점]",
    "choices": [],
    "answer": "$f(x)=2x^2-6x-8$, $g(x)=-2x-8$",
    "solution": "$f(-1)=f(4)=0$이고 그래프가 아래로 볼록하므로 $f(x)=a(x+1)(x-4)=a(x^2-3x-4)$ ($a>0$)라 하자.\n직선 $g(x)$의 기울기가 $-2$이므로 $g(x)=-2x+k$라 하면\n$f(x)-g(x)=ax^2-(3a-2)x-(4a+k)$이다.\n부등식 $f(x)\\le g(x)$의 해가 $0\\le x\\le 2$이므로 $f(x)-g(x)=ax(x-2)=ax^2-2ax$이다.\n계수를 비교하면 $3a-2=2a \\implies a=2$이고, $-(4a+k)=0 \\implies k=-8$이다.\n따라서 $f(x)=2x^2-6x-8$, $g(x)=-2x-8$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "아래로 볼록한 포물선 y=f(x) (x절편 -1, 4)와 기울기 -2인 직선 y=g(x)가 x=0, x=2에서 만나는 좌표평면 그래프가 필요하다.",
      "constructionSpec": {
        "kind": "COORDINATE_CURVE_v1",
        "xRange": [
          -2,
          5
        ],
        "yRange": [
          -15,
          5
        ],
        "curves": [
          "y=2(x+1)(x-4)",
          "y=-2x-8"
        ],
        "markedPoints": [
          [
            -1,
            0
          ],
          [
            4,
            0
          ],
          [
            0,
            -8
          ],
          [
            2,
            -12
          ]
        ]
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 f(x)<=g(x) 구간 [0, 2] 해석은 발문 그래프와 연동된다.",
      "constructionSpec": {
        "kind": "COORDINATE_CURVE_v1",
        "highlightInterval": [
          0,
          2
        ]
      }
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "포물선과 직선의 교점 부등식 해로부터 $f(x)-g(x)=ax(x-2)$를 세우고 $x$절편 조건과 기울기 조건을 연립해 두 식을 구하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$f(x)=a(x+1)(x-4)$와 $g(x)=-2x+k$의 차가 $ax(x-2)$임에서 $a=2, k=-8$을 구한다.",
    "decisiveStep": "일차항 계수 비교 $3a-2=2a \\implies a=2$를 구하고 $f(x), g(x)$를 완성한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "이차부등식",
      "l4": "그래프를 이용한 해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
      "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL",
      "why": "$f(x)=a(x+1)(x-4)$와 $g(x)=-2x+k$의 차가 $ax(x-2)$임에서 $a=2, k=-8$을 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천여고_1학기_중간_고1_유사2_Q22",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=f(x)$의 그래프와"
          },
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $y=g(x)$가"
          }
        ],
        "goal": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "$f(x)$와 $g(x)$를 각각 구하는 과정을",
            "evidenceType": "IMPLIED",
            "justification": "두 함수의 식을 구체적으로 결정함"
          }
        ],
        "method": [
          {
            "term": "계수비교",
            "src": "solution",
            "quote": "계수를 비교하면",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "해가 $0\\le x\\le 2$일 때"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
    "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL",
    "rpmPrimaryRecordId": "H1-RPM-047",
    "subUnit": "이차부등식",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "여러 가지 부등식",
    "standardUnitOrder": 8
  },
  {
    "id": 23,
    "sourceQid": "23",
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
    "content": "다음 그림에서 직사각형 $ABCD$의 두 꼭짓점 $A$, $D$는 $x$축 위에 있고, 두 꼭짓점 $B$, $C$는 이차함수 $y=-x^2+6x$의 그래프 위에 있다. (단, 점 $D$의 좌표는 $(t, 0)$이고 $3<t<6$이다.) [7.0점]\n(1) 직사각형 $ABCD$의 둘레의 길이 $L(t)$를 구하는 과정을 서술하시오. [4.0점]\n(2) 함수 $L(t)$의 최댓값을 구하는 과정을 서술하시오. [3.0점]",
    "choices": [],
    "answer": "(1) $L(t)=-2t^2+16t-12$  (2) $20$",
    "solution": "(1) 포물선 $y=-x^2+6x=-(x-3)^2+9$의 축이 $x=3$이므로 점 $D(t, 0)$과 대칭인 점 $A$의 $x$좌표는 $6-t$이다.\n따라서 $\\overline{AD}=t-(6-t)=2t-6$이고, $\\overline{CD}=-t^2+6t$이다.\n그러므로 $L(t)=2\\{(2t-6)+(-t^2+6t)\\}=-2t^2+16t-12$이다.\n(2) $L(t)=-2(t^2-8t)-12=-2(t-4)^2+20$이고 $3<4<6$이므로 $t=4$일 때 $L(t)$의 최댓값은 $20$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "이차함수 y=-x^2+6x와 x축으로 둘러싸인 영역에 내접하는 직사각형 ABCD 좌표평면 도형이 필요하다.",
      "constructionSpec": {
        "kind": "COORDINATE_CURVE_v1",
        "xRange": [
          -1,
          7
        ],
        "yRange": [
          -1,
          10
        ],
        "curves": [
          "y=-x^2+6x"
        ],
        "inscribedRectangle": {
          "A": [
            2,
            0
          ],
          "B": [
            2,
            8
          ],
          "C": [
            4,
            8
          ],
          "D": [
            4,
            0
          ]
        }
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 대칭축 x=3 기준 가로 길이 2(t-3) 유도는 내접 직사각형 도형과 연동된다.",
      "constructionSpec": {
        "kind": "COORDINATE_CURVE_v1",
        "axisOfSymmetry": "x=3"
      }
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대칭축이 $x=3$인 포물선 $y=-x^2+6x$에 내접하는 직사각형의 둘레 길이 $L(t)$를 세우고 최댓값을 구하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "대칭축 $x=3$으로부터 가로 길이 $2(t-3)$, 세로 길이 $-t^2+6t$를 구해 $L(t)$를 완전제곱식으로 변형한다.",
    "decisiveStep": "$L(t)=-2(t-4)^2+20$에서 $t=4$일 때 최댓값 $20$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "조건식 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_MODEL",
      "why": "대칭축 $x=3$으로부터 가로 길이 $2(t-3)$, 세로 길이 $-t^2+6t$를 구해 $L(t)$를 완전제곱식으로 변형한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천여고_1학기_중간_고1_유사2_Q23",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "직사각형",
            "src": "stem",
            "quote": "직사각형 $ABCD$의"
          },
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=-x^2+6x$의 그래프 위에 있다."
          }
        ],
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "함수 $L(t)$의 최댓값을 구하는 과정을"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "=-2(t-4)^2+20$이고",
            "evidenceType": "IMPLIED",
            "justification": "둘레 길이 이차함수를 표준형으로 변형해 최댓값을 구함"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "$3<t<6$이다."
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
