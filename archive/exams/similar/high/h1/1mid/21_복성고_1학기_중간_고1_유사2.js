window.examTitle = "21_복성고_1학기_중간_고1_유사2";
window.examDisplayTitle = "21_복성고_1학기_중간_고1_유사2";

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
    "content": "다항식 $2x^3-3x^2+x+5$를 $x-2$로 나누었을 때의 몫을 $Q(x)$, 나머지를 $R$이라 할 때, $Q(1)+R$의 값은? [3.5점]",
    "choices": [
      "$17$",
      "$15$",
      "$13$",
      "$11$",
      "$9$"
    ],
    "answer": "①",
    "solution": "조립제법을 이용해 $2x^3-3x^2+x+5$를 $x-2$로 나누면\n$2x^3-3x^2+x+5=(x-2)(2x^2+x+3)+11$이다.\n따라서 $Q(x)=2x^2+x+3$, $R=11$이므로 $Q(1)+R=(2+1+3)+11=17$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식을 일차식으로 나누는 기본 연산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "조립제법 계산만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차다항식을 일차식으로 나눈 몫 $Q(x)$와 나머지 $R$을 조립제법으로 구해 합산하는 문항이다.",
    "level": "하",
    "primaryMethod": "$x-2$에 대해 조립제법을 시행해 몫 $Q(x)$와 나머지 $R$을 구한다.",
    "decisiveStep": "$Q(x)=2x^2+x+3$, $R=11$을 구해 $Q(1)+R=6+11=17$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 나눗셈",
      "l4": "다항식을 일차식으로 나누기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_DIVISION",
      "templateKey": "TPL_H1_POLY_DIVISION_EXECUTION",
      "why": "$x-2$에 대해 조립제법을 시행해 몫 $Q(x)$와 나머지 $R$을 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_복성고_1학기_중간_고1_유사2_Q01",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $2x^3-3x^2+x+5$를 $x-2$로"
          }
        ],
        "goal": [
          {
            "term": "함숫값",
            "src": "stem",
            "quote": "$Q(1)+R$의 값은?"
          }
        ],
        "method": [
          {
            "term": "조립제법",
            "src": "solution",
            "quote": "조립제법을 이용해 $2x^3-3x^2+x+5$를 $x-2$로 나누면",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "나머지를 $R$이라 할 때,"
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
    "rpmPrimaryRecordId": "H1-RPM-005",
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
    "category": "항등식과 나머지정리 > 인수정리",
    "tags": [
      "항등식과 나머지정리",
      "인수정리",
      "미정계수 결정"
    ],
    "content": "다항식 $P(x)=x^3-ax^2+2x+4$가 $x+2$로 나누어떨어질 때, $P(x)$를 $x-1$로 나누었을 때의 나머지는? (단, $a$는 상수이다.) [3.5점]",
    "choices": [
      "$7$",
      "$9$",
      "$11$",
      "$13$",
      "$15$"
    ],
    "answer": "②",
    "solution": "인수정리에 의해 $P(-2)=-8-4a-4+4=0 \\implies 4a=-8 \\implies a=-2$이다.\n따라서 $P(x)=x^3+2x^2+2x+4$이므로 $x-1$로 나눈 나머지는 $P(1)=1+2+2+4=9$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "인수정리와 나머지정리 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수치 대입만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인수정리로 미정계수를 구한 뒤 다른 일차식으로 나눈 나머지를 구하는 문항이다.",
    "level": "하",
    "primaryMethod": "$P(-2)=0$으로 $a$를 정한 뒤 $P(1)$을 계산한다.",
    "decisiveStep": "$a=-2$를 구해 $P(1)=1+2+2+4=9$를 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "인수정리",
      "l4": "미정계수 결정"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "$P(-2)=0$으로 $a$를 정한 뒤 $P(1)$을 계산한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "21_복성고_1학기_중간_고1_유사2_Q02",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $P(x)=x^3-ax^2+2x+4$가"
          }
        ],
        "goal": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "$x-1$로 나누었을 때의 나머지는?"
          }
        ],
        "method": [
          {
            "term": "인수정리",
            "src": "solution",
            "quote": "인수정리에 의해 $P(-2)=-8-4a-4+4=0",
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
    "problemTypeKey": "PT_H1_FACTOR_THEOREM",
    "templateKey": "TPL_H1_FACTOR_THEOREM_FACTOR",
    "rpmPrimaryRecordId": "H1-RPM-012",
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
    "points": 3.5,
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
    "content": "복소수 $(2-i)(a+3i)$가 순허수가 되도록 하는 실수 $a$의 값은? (단, $i=\\sqrt{-1}$) [3.5점]",
    "choices": [
      "$-3$",
      "$-\\dfrac{3}{2}$",
      "$0$",
      "$\\dfrac{3}{2}$",
      "$3$"
    ],
    "answer": "②",
    "solution": "$(2-i)(a+3i)=(2a+3)+(6-a)i$이다.\n순허수가 되려면 실수부분이 $0$이고 허수부분이 $0$이 아니어야 하므로\n$2a+3=0 \\implies a=-\\dfrac{3}{2}$이고, 이때 허수부분은 $6-\\left(-\\dfrac{3}{2}\\right)=\\dfrac{15}{2}\\ne 0$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 곱셈과 순허수 조건 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "전개 후 실수부분 0 조건으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복소수의 곱이 순허수가 되도록 하는 실수 계수를 결정하는 문항이다.",
    "level": "하",
    "primaryMethod": "곱을 전개해 실수부분이 $0$, 허수부분이 $0$이 아닌 조건을 세운다.",
    "decisiveStep": "$2a+3=0$에서 $a=-\\dfrac{3}{2}$을 얻고 허수부분 $6-a\\ne 0$을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 연산",
      "l4": "사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION",
      "why": "곱을 전개해 실수부분이 $0$, 허수부분이 $0$이 아닌 조건을 세운다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_복성고_1학기_중간_고1_유사2_Q03",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "복소수 $(2-i)(a+3i)$가"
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
            "term": "순허수",
            "src": "stem",
            "quote": "순허수가 되도록 하는"
          }
        ],
        "condition": [
          {
            "term": "허수부분",
            "src": "solution",
            "quote": "실수부분이 $0$이고 허수부분이 $0$이 아니어야 하므로",
            "evidenceType": "IMPLIED",
            "justification": "순허수 조건에 의해 실수부분=0, 허수부분≠0을 적용함"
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
    "points": 3.5,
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
    "content": "이차방정식 $x^2-4x+m-1=0$이 실근을 갖도록 하는 자연수 $m$의 개수는? [3.5점]",
    "choices": [
      "$5$",
      "$4$",
      "$3$",
      "$2$",
      "$1$"
    ],
    "answer": "①",
    "solution": "이차방정식이 실근을 가지므로 판별식 $\\dfrac{D}{4}=(-2)^2-(m-1)=5-m\\ge 0 \\implies m\\le 5$이다.\n따라서 자연수 $m$은 $1, 2, 3, 4, 5$의 $5$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "판별식을 이용한 실근 조건 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 부등식 풀이로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식이 실근을 갖도록 하는 자연수 상수의 개수를 세는 문항이다.",
    "level": "하",
    "primaryMethod": "판별식 $D/4\\ge 0$ 부등식을 풀어 자연수 $m$의 개수를 센다.",
    "decisiveStep": "$4-(m-1)=5-m\\ge 0 \\implies m\\le 5$이므로 자연수 $m$은 $5$개이다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 근",
      "l4": "판별식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
      "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE",
      "why": "판별식 $D/4\\ge 0$ 부등식을 풀어 자연수 $m$의 개수를 센다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_복성고_1학기_중간_고1_유사2_Q04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2-4x+m-1=0$이"
          }
        ],
        "goal": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "자연수 $m$의 개수는?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $\\dfrac{D}{4}=(-2)^2-(m-1)=5-m\\ge 0",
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
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 3.5,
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
    "content": "$-2$와 $3$을 두 근으로 하고 $x^2$의 계수가 $2$인 이차방정식은? [3.5점]",
    "choices": [
      "$2x^2+2x-12=0$",
      "$2x^2-2x+12=0$",
      "$2x^2+2x+12=0$",
      "$2x^2-2x-12=0$",
      "$2x^2-x-6=0$"
    ],
    "answer": "④",
    "solution": "$-2$와 $3$을 두 근으로 하고 $x^2$의 계수가 $2$인 이차방정식은\n$2(x+2)(x-3)=2(x^2-x-6)=2x^2-2x-12=0$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 근으로 이차방정식을 세우는 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수 꼴 전개만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 두 수와 최고차항의 계수로 이차방정식을 작성하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$2(x+2)(x-3)=0$을 전개한다.",
    "decisiveStep": "$2(x^2-x-6)=2x^2-2x-12=0$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근으로 방정식 구성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_TRANSFORMED_ROOT",
      "why": "$2(x+2)(x-3)=0$을 전개한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_복성고_1학기_중간_고1_유사2_Q05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "$-2$와 $3$을 두 근으로 하고 $x^2$의 계수가 $2$인 이차방정식은?"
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
            "quote": "$2(x+2)(x-3)=2(x^2-x-6)=2x^2-2x-12=0$이다.",
            "evidenceType": "IMPLIED",
            "justification": "두 근 -2, 3에 대응하는 일차식의 곱에 최고차항 계수 2를 곱함"
          }
        ],
        "condition": [
          {
            "term": "인수",
            "src": "solution",
            "quote": "$2(x+2)(x-3)=2(x^2-x-6)=2x^2-2x-12=0$이다.",
            "evidenceType": "IMPLIED",
            "justification": "(x+2)와 (x-3)을 인수로 가짐"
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
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "이차방정식과 이차함수 > 그래프와 근",
    "tags": [
      "이차방정식과 이차함수",
      "그래프와 근",
      "판별식과 위치"
    ],
    "content": "이차함수 $y=2x^2-4x+k$의 그래프가 $x$축과 만나지 않도록 하는 정수 $k$의 최솟값은? [3.5점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "③",
    "solution": "이차방정식 $2x^2-4x+k=0$이 실근을 갖지 않아야 하므로\n판별식 $\\dfrac{D}{4}=(-2)^2-2k=4-2k<0 \\implies k>2$이다.\n따라서 정수 $k$의 최솟값은 $3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수와 $x$축의 위치관계 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 부등식 풀이로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수가 $x$축과 만나지 않을 조건에서 정수 상수의 최솟값을 구하는 문항이다.",
    "level": "하",
    "primaryMethod": "$2x^2-4x+k=0$의 판별식 $D/4<0$을 푼다.",
    "decisiveStep": "$4-2k<0 \\implies k>2$이므로 정수 $k$의 최솟값은 $3$이다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "그래프와 근",
      "l4": "판별식과 위치"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY",
      "why": "$2x^2-4x+k=0$의 판별식 $D/4<0$을 푼다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_복성고_1학기_중간_고1_유사2_Q06",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=2x^2-4x+k$의 그래프가"
          }
        ],
        "goal": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "정수 $k$의 최솟값은?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $\\dfrac{D}{4}=(-2)^2-2k=4-2k<0",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "정수 $k$의"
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
    "rpmPrimaryRecordId": "H1-RPM-034",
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
    "points": 3.5,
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
    "content": "이차함수 $y=-x^2+6x+k$의 최댓값이 $10$일 때, 상수 $k$의 값은? [3.5점]",
    "choices": [
      "$-3$",
      "$-2$",
      "$-1$",
      "$0$",
      "$1$"
    ],
    "answer": "⑤",
    "solution": "$y=-x^2+6x+k=-(x-3)^2+k+9$이므로 $x=3$에서 최댓값 $k+9$를 갖는다.\n$k+9=10$이므로 $k=1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수의 최댓값 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "완전제곱식 정리만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "위로 볼록한 이차함수의 최댓값 조건으로부터 미정계수를 구하는 문항이다.",
    "level": "하",
    "primaryMethod": "표준형 $y=-(x-3)^2+k+9$에서 최댓값 $k+9=10$을 푼다.",
    "decisiveStep": "$k+9=10 \\implies k=1$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "표준형 $y=-(x-3)^2+k+9$에서 최댓값 $k+9=10$을 푼다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_복성고_1학기_중간_고1_유사2_Q07",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=-x^2+6x+k$의"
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
            "term": "완전제곱식",
            "src": "solution",
            "quote": "=-(x-3)^2+k+9$이므로",
            "evidenceType": "IMPLIED",
            "justification": "이차식을 완전제곱식으로 변형해 최댓값을 구함"
          }
        ],
        "condition": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "최댓값이 $10$일 때,"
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
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4,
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
      "고차식 전개"
    ],
    "content": "다항식 $(x+a)(x+b)(x-1)$의 전개식에서 $x^2$의 계수가 $4$이고, $x$의 계수가 $-1$일 때, $a^2+b^2$의 값은? (단, $a$, $b$는 상수이다.) [4점]",
    "choices": [
      "$11$",
      "$13$",
      "$15$",
      "$17$",
      "$19$"
    ],
    "answer": "④",
    "solution": "$(x+a)(x+b)(x-1)=\\{x^2+(a+b)x+ab\\}(x-1)=x^3+(a+b-1)x^2+(ab-a-b)x-ab$이다.\n계수를 비교하면 $a+b-1=4 \\implies a+b=5$이고, $ab-(a+b)=-1 \\implies ab=4$이다.\n따라서 $a^2+b^2=(a+b)^2-2ab=5^2-2\\cdot 4=17$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 전개와 곱셈공식 변형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "계수비교와 곱셈공식 변형으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차 다항식 전개식의 두 계수 조건으로 $a+b$와 $ab$를 구한 뒤 제곱합을 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "$(x^2+(a+b)x+ab)(x-1)$을 전개해 $x^2$, $x$의 계수를 비교한다.",
    "decisiveStep": "$a+b=5$, $ab=4$를 구해 $a^2+b^2=25-8=17$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 곱셈",
      "l4": "고차식 전개"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
      "templateKey": "TPL_H1_POLY_OPERATION_DIRECT",
      "why": "$(x^2+(a+b)x+ab)(x-1)$을 전개해 $x^2$, $x$의 계수를 비교한다."
    },
    "crossConceptKeys": [
      "CC_ROOTS_COEFFICIENTS"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "21_복성고_1학기_중간_고1_유사2_Q08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $(x+a)(x+b)(x-1)$의 전개식에서"
          }
        ],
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
            "quote": "$a^2+b^2=(a+b)^2-2ab=5^2-2\\cdot 4=17$이다.",
            "evidenceType": "IMPLIED",
            "justification": "합과 곱으로 제곱합을 구하는 곱셈공식 변형을 적용함"
          }
        ],
        "condition": [
          {
            "term": "계수비교",
            "src": "solution",
            "quote": "계수를 비교하면 $a+b-1=4",
            "evidenceType": "IMPLIED",
            "justification": "전개식의 x^2, x 계수를 각각 비교해 a+b와 ab를 구함"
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
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4,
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
    "content": "다항식 $P(x)$를 $x^2-4$로 나누었을 때의 나머지가 $3x+1$이고, $x^2-9$로 나누었을 때의 나머지가 $x-5$이다. $P(x)$를 $x^2+x-6$으로 나누었을 때의 나머지는? [4점]",
    "choices": [
      "$3x-1$",
      "$3x$",
      "$2x+3$",
      "$3x+1$",
      "$3x+2$"
    ],
    "answer": "④",
    "solution": "$P(x)$를 $x^2-4=(x+2)(x-2)$로 나눈 나머지가 $3x+1$이므로 $P(2)=3\\cdot 2+1=7$이다.\n$P(x)$를 $x^2-9=(x+3)(x-3)$으로 나눈 나머지가 $x-5$이므로 $P(-3)=-3-5=-8$이다.\n$x^2+x-6=(x+3)(x-2)$로 나눈 나머지를 $ax+b$라 하면\n$P(2)=2a+b=7$, $P(-3)=-3a+b=-8$이다.\n두 식을 빼면 $5a=15 \\implies a=3$, $b=1$이므로 구하는 나머지는 $3x+1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "나머지정리를 연속 적용하는 순수 대수 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수치 대입과 연립방정식으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 이차식으로 나눈 나머지 조건에서 필요한 일차식 함숫값을 추출해 새로운 이차식 나눗셈 나머지를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$P(2)=7$, $P(-3)=-8$을 구해 $x^2+x-6=(x+3)(x-2)$로 나눈 나머지 $ax+b$를 정한다.",
    "decisiveStep": "$2a+b=7$, $-3a+b=-8$에서 $a=3$, $b=1$을 구해 $3x+1$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "고차식 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "$P(2)=7$, $P(-3)=-8$을 구해 $x^2+x-6=(x+3)(x-2)$로 나눈 나머지 $ax+b$를 정한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "21_복성고_1학기_중간_고1_유사2_Q09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $P(x)$를 $x^2-4$로 나누었을 때의"
          }
        ],
        "goal": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "$x^2+x-6$으로 나누었을 때의 나머지는?"
          }
        ],
        "method": [
          {
            "term": "나머지정리",
            "src": "solution",
            "quote": "$P(2)=3\\cdot 2+1=7$이다.",
            "evidenceType": "IMPLIED",
            "justification": "인수분해된 제수의 근을 대입해 나머지 식의 미정계수를 구함"
          }
        ],
        "condition": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "$x^2+x-6=(x+3)(x-2)$로 나눈 나머지를",
            "evidenceType": "IMPLIED",
            "justification": "나누는 이차식을 두 일차식의 곱으로 인수분해함"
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
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "stack",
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
      "제곱식"
    ],
    "content": "다음 중 다항식의 인수분해가 옳지 않은 것은? [4점]",
    "choices": [
      "$x^3-8y^3=(x-2y)(x^2+2xy+4y^2)$",
      "$x^3+6x^2+12x+8=(x+2)^3$",
      "$(x+1)^2-9y^2=(x+3y+1)(x-3y+1)$",
      "$x^2-y^2+4y-4=(x+y-2)(x-y+2)$",
      "$x^4+x^2+1=(x^2+x+1)^2$"
    ],
    "answer": "⑤",
    "solution": "① $x^3-(2y)^3=(x-2y)(x^2+2xy+4y^2)$ (옳음)\n② $x^3+3\\cdot x^2\\cdot 2+3\\cdot x\\cdot 2^2+2^3=(x+2)^3$ (옳음)\n③ $(x+1)^2-(3y)^2=(x+3y+1)(x-3y+1)$ (옳음)\n④ $x^2-(y-2)^2=(x+y-2)(x-y+2)$ (옳음)\n⑤ $x^4+x^2+1=(x^2+1)^2-x^2=(x^2+x+1)(x^2-x+1)$이다. 따라서 ⑤는 옳지 않다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 인수분해 공식 판별 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "공식 확인과 복이차식 변형으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세제곱·합차·치환·복이차식 등 다양한 인수분해 공식 적용의 정오를 판별하는 문항이다.",
    "level": "중",
    "primaryMethod": "각 선택지의 우변을 전개하거나 좌변을 인수분해해 부호·계수 오류를 찾는다.",
    "decisiveStep": "$x^4+x^2+1=(x^2+x+1)(x^2-x+1)$이므로 ⑤번의 $(x^2+x+1)^2$은 틀리다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "제곱식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
      "why": "각 선택지의 우변을 전개하거나 좌변을 인수분해해 부호·계수 오류를 찾는다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_복성고_1학기_중간_고1_유사2_Q10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식의 인수분해가"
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
            "term": "인수분해",
            "src": "stem",
            "quote": "다항식의 인수분해가"
          }
        ],
        "condition": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "=(x^2+1)^2-x^2=(x^2+x+1)(x^2-x+1)$이다.",
            "evidenceType": "IMPLIED",
            "justification": "A^2-B^2 꼴로 변형해 복이차식을 인수분해함"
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
    "rpmPrimaryRecordId": "H1-RPM-015",
    "subUnit": "인수분해",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "인수분해",
    "standardUnitOrder": 3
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
    "content": "복소수 $z=\\dfrac{1-i}{1+i}$에 대하여 $z+z^2+z^3+\\cdots+z^{2022}$의 값은? (단, $i=\\sqrt{-1}$) [4점]",
    "choices": [
      "$0$",
      "$-1$",
      "$-1-i$",
      "$-1+i$",
      "$-i$"
    ],
    "answer": "③",
    "solution": "$z=\\dfrac{(1-i)^2}{(1+i)(1-i)}=\\dfrac{-2i}{2}=-i$이다.\n$z+z^2+z^3+z^4=-i+(-1)+i+1=0$이고 주기가 $4$이다.\n$2022=4\\times 505+2$이므로 구하는 합은 $z+z^2=-i+(-1)=-1-i$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 거듭제곱의 4주기 합 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "실수화와 주기 계산으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복소수 $z=\\dfrac{1-i}{1+i}=-i$의 $4$주기 거듭제곱 합을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$z=-i$임을 구한 뒤 연속한 $4$개 항의 합이 $0$임을 적용한다.",
    "decisiveStep": "$2022=4\\times 505+2$이므로 $z+z^2=-i-1=-1-i$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "주기성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
      "templateKey": "TPL_H1_COMPLEX_I_PERIOD",
      "why": "$z=-i$임을 구한 뒤 연속한 $4$개 항의 합이 $0$임을 적용한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "21_복성고_1학기_중간_고1_유사2_Q11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "복소수 $z=\\dfrac{1-i}{1+i}$에 대하여"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$z+z^2+z^3+\\cdots+z^{2022}$의 값은?"
          }
        ],
        "method": [
          {
            "term": "주기",
            "src": "solution",
            "quote": "이고 주기가 $4$이다.",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "켤레복소수",
            "src": "solution",
            "quote": "$z=\\dfrac{(1-i)^2}{(1+i)(1-i)}=\\dfrac{-2i}{2}=-i$이다.",
            "evidenceType": "IMPLIED",
            "justification": "분모의 켤레복소수를 곱해 분모를 실수화함"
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
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "ADVANCED",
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
    "content": "이차방정식 $3x^2-ax+4b=0$이 중근을 가질 때, $a$의 값이 최소가 되게 하는 자연수 $b$와 그때의 $a$에 대하여 $a+b$의 값은? (단, $a$, $b$는 자연수이다.) [4점]",
    "choices": [
      "$15$",
      "$16$",
      "$17$",
      "$18$",
      "$19$"
    ],
    "answer": "①",
    "solution": "이차방정식이 중근을 가지므로 판별식 $D=a^2-48b=0$, 즉 $a^2=2^4\\cdot 3\\cdot b$이다.\n$a$, $b$가 자연수이므로 $a^2$이 제곱수가 되려면 $b$는 $3\\times(\\text{자연수})^2$ 꼴이어야 한다.\n$a$가 최소가 되려면 $b$가 최소여야 하므로 $b=3$이고, 이때 $a^2=2^4\\cdot 3^2 \\implies a=12$이다.\n따라서 $a+b=12+3=15$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "중근 판별식과 소인수분해 자연수 조건을 결합한 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식과 제곱수 조건으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중근 조건 판별식과 자연수 조건을 결합해 소인수분해로 최소 자연수를 찾는 문항이다.",
    "level": "중",
    "primaryMethod": "판별식 $a^2-48b=0$에서 $48=2^4\\cdot 3$임을 이용해 $a$가 최소가 되는 자연수 $b$를 구한다.",
    "decisiveStep": "$b=3$, $a=12$가 최소이므로 $a+b=15$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 근",
      "l4": "판별식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
      "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE",
      "why": "판별식 $a^2-48b=0$에서 $48=2^4\\cdot 3$임을 이용해 $a$가 최소가 되는 자연수 $b$를 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "21_복성고_1학기_중간_고1_유사2_Q12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $3x^2-ax+4b=0$이"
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
            "quote": "판별식 $D=a^2-48b=0$,",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "자연수 $b$와"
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
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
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
      "교점 개수"
    ],
    "content": "이차함수 $y=x^2+ax+3$의 그래프와 직선 $y=3x+b$의 두 교점의 $x$좌표가 $-2$, $1$일 때, 두 실수 $a$, $b$에 대하여 $a+b$의 값은? [4점]",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "⑤",
    "solution": "$x^2+ax+3=3x+b$에서 $x^2+(a-3)x+3-b=0$의 두 근이 $-2$, $1$이다.\n근과 계수의 관계에 의해\n$-2+1=-(a-3) \\implies a=4$, $(-2)\\cdot 1=3-b \\implies b=5$이다.\n따라서 $a+b=4+5=9$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "포물선과 직선의 교점 조건 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "포물선과 직선의 교점 $x$좌표로부터 연립이차방정식의 두 근을 세워 미정계수를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$x^2+(a-3)x+3-b=0$의 두 근이 $-2$, $1$임을 이용해 근과 계수의 관계를 적용한다.",
    "decisiveStep": "$3-a=-1 \\implies a=4$, $3-b=-2 \\implies b=5$이므로 $a+b=9$이다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "교점 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "$x^2+(a-3)x+3-b=0$의 두 근이 $-2$, $1$임을 이용해 근과 계수의 관계를 적용한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "21_복성고_1학기_중간_고1_유사2_Q13",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2+ax+3$의 그래프와 직선 $y=3x+b$의"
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
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계에 의해",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "교점",
            "src": "stem",
            "quote": "두 교점의 $x$좌표가 $-2$, $1$일 때,"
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
      "구간 최대·최소"
    ],
    "content": "$1\\le x\\le 4$일 때, 이차함수 $y=-x^2+6x+k$의 최댓값은 $12$이다. 이 범위에서 이 이차함수의 최솟값은? (단, $k$는 상수이다.) [4점]",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "④",
    "solution": "$y=-(x-3)^2+k+9$이고 대칭축 $x=3$이 구간 $1\\le x\\le 4$에 포함된다.\n따라서 $x=3$일 때 최댓값 $k+9=12 \\implies k=3$이다.\n축에서 가장 먼 경계는 $x=1$이므로 최솟값은 $-(1-3)^2+12=-4+12=8$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제한 구간 이차함수의 최대·최소 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "완전제곱식 정리와 경계 비교로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제한된 구간에서 위로 볼록한 이차함수의 최댓값으로 상수를 구한 뒤 같은 구간의 최솟값을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "표준형 $-(x-3)^2+k+9$에서 $x=3$일 때 최댓값 $12$를 이용해 $k=3$을 구한다.",
    "decisiveStep": "$x=1$에서 최솟값 $-(1-3)^2+12=8$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "표준형 $-(x-3)^2+k+9$에서 $x=3$일 때 최댓값 $12$를 이용해 $k=3$을 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "21_복성고_1학기_중간_고1_유사2_Q14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=-x^2+6x+k$의"
          }
        ],
        "goal": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "이차함수의 최솟값은?"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "$y=-(x-3)^2+k+9$이고",
            "evidenceType": "IMPLIED",
            "justification": "표준형으로 변형해 꼭짓점과 구간 경계를 비교함"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "$1\\le x\\le 4$일 때,"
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
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.5,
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
    "category": "인수분해 > 인수분해의 활용",
    "tags": [
      "인수분해",
      "인수분해의 활용",
      "수의 계산"
    ],
    "content": "$\\dfrac{97\\times 10309+27}{10000}$의 값은? [4.5점]",
    "choices": [
      "$100$",
      "$101$",
      "$102$",
      "$103$",
      "$104$"
    ],
    "answer": "①",
    "solution": "$a=100$이라 하면 $97=a-3$, $10309=100^2+3\\cdot 100+9=a^2+3a+9$이다.\n따라서 분자는 $(a-3)(a^2+3a+9)+27=(a^3-27)+27=a^3=100^3$이다.\n그러므로 구하는 값은 $\\dfrac{100^3}{100^2}=100$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈공식을 활용한 수의 계산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "치환과 세제곱의 차 공식으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "큰 수의 곱셈을 $100=a$로 치환해 세제곱의 차 인수분해 공식으로 간단히 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "$100=a$로 치환해 $(a-3)(a^2+3a+9)+27=a^3$으로 정리한다.",
    "decisiveStep": "$\\dfrac{100^3}{10000}=100$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해의 활용",
      "l4": "수의 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_APPLICATION",
      "why": "$100=a$로 치환해 $(a-3)(a^2+3a+9)+27=a^3$으로 정리한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "21_복성고_1학기_중간_고1_유사2_Q15",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "치환",
            "src": "solution",
            "quote": "$a=100$이라 하면",
            "evidenceType": "IMPLIED",
            "justification": "100을 문자 a로 치환해 수식을 정리함"
          }
        ],
        "goal": [
          {
            "term": "나머지",
            "src": "solution",
            "quote": "분자는 $(a-3)(a^2+3a+9)+27=(a^3-27)+27=a^3=100^3$이다.",
            "evidenceType": "IMPLIED",
            "justification": "세제곱의 차 공식으로 분자를 정리함"
          }
        ],
        "method": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "(a-3)(a^2+3a+9)+27=(a^3-27)+27=a^3=100^3$이다.",
            "evidenceType": "IMPLIED",
            "justification": "세제곱의 차 인수분해 공식을 역적용함"
          }
        ],
        "condition": [
          {
            "term": "치환",
            "src": "solution",
            "quote": "10309=100^2+3\\cdot 100+9=a^2+3a+9$이다.",
            "evidenceType": "IMPLIED",
            "justification": "10309를 a의 이차식으로 표현함"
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
    "rpmPrimaryRecordId": "H1-RPM-018",
    "subUnit": "인수분해",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "인수분해",
    "standardUnitOrder": 3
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
    "content": "$x$에 대한 다항식 $f(x)$를 $x+2$로 나누었을 때의 나머지는 $17$이고, $(x-1)^2$으로 나누었을 때의 나머지는 $2x+3$이다. $f(x)$를 $(x-1)^2(x+2)$로 나누었을 때의 나머지를 $R(x)$라 할 때, $R(3)$의 값은? [4.5점]",
    "choices": [
      "$15$",
      "$17$",
      "$19$",
      "$21$",
      "$23$"
    ],
    "answer": "②",
    "solution": "$R(x)$는 이차 이하이므로 $(x-1)^2$으로 나눈 나머지가 $2x+3$이라는 조건에서\n$R(x)=a(x-1)^2+2x+3$으로 놓을 수 있다.\n$f(-2)=R(-2)=9a-4+3=9a-1=17$에서 $9a=18 \\implies a=2$이다.\n따라서 $R(x)=2(x-1)^2+2x+3$이므로 $R(3)=2(3-1)^2+2\\cdot 3+3=8+6+3=17$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차식 나눗셈의 나머지정리 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "나머지 꼴 설정과 수치 대입으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$(x-1)^2(x+2)$로 나눈 나머지를 미정계수 1개로 설정하고 나머지정리로 결정하는 문항이다.",
    "level": "중",
    "primaryMethod": "$R(x)=a(x-1)^2+2x+3$으로 놓고 $R(-2)=17$을 이용해 $a$를 구한다.",
    "decisiveStep": "$9a-1=17 \\implies a=2$를 구해 $R(3)=2(2)^2+6+3=17$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "고차식 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "$R(x)=a(x-1)^2+2x+3$으로 놓고 $R(-2)=17$을 이용해 $a$를 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "21_복성고_1학기_중간_고1_유사2_Q16",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "$x$에 대한 다항식 $f(x)$를 $x+2$로 나누었을 때의"
          }
        ],
        "goal": [
          {
            "term": "함숫값",
            "src": "stem",
            "quote": "$R(3)$의 값은?"
          }
        ],
        "method": [
          {
            "term": "나머지정리",
            "src": "solution",
            "quote": "$f(-2)=R(-2)=9a-4+3=9a-1=17$에서",
            "evidenceType": "IMPLIED",
            "justification": "x+2로 나눈 나머지가 f(-2)임을 적용함"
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
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-DISCRIMINANT",
    "conceptClusterKey": "H15-SA-04-COMPLEX_ROOT",
    "category": "이차방정식 > 복소수 근",
    "tags": [
      "이차방정식",
      "복소수 근",
      "계수 조건"
    ],
    "content": "방정식 $(x^2+2x+a)(x^2+2x+8-a)=0$의 근 중 서로 다른 허근의 개수가 $2$개이기 위한 $50$ 이하의 자연수 $a$의 개수는? [4.5점]",
    "choices": [
      "$44$",
      "$45$",
      "$46$",
      "$47$",
      "$48$"
    ],
    "answer": "③",
    "solution": "$x^2+2x+a=0$의 판별식은 $\\dfrac{D_1}{4}=1-a$, $x^2+2x+8-a=0$의 판별식은 $\\dfrac{D_2}{4}=1-(8-a)=a-7$이다.\n(i) $a=1$일 때: $D_1=0$(실근), $D_2<0$(서로 다른 허근 $2$개)이므로 조건을 만족한다.\n(ii) $2\\le a\\le 6$일 때: $D_1<0$, $D_2<0$이므로 두 이차식이 서로 다르면 허근이 $4$개이다.\n단, $a=8-a \\implies a=4$일 때는 두 이차식이 같아져 서로 다른 허근이 $2$개이므로 조건을 만족한다.\n(iii) $7\\le a\\le 50$일 때: $D_1<0$(허근 $2$개), $D_2\\ge 0$(실근)이므로 서로 다른 허근이 $2$개이다.\n따라서 $50$ 이하의 자연수 중 $a=2, 3, 5, 6$의 $4$개를 제외한 $46$개가 조건을 만족한다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "사차방정식의 서로 다른 허근 개수 조건 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 부호와 중복 식 확인으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 이차방정식의 곱으로 이루어진 사차방정식이 서로 다른 허근 $2$개를 가질 조건을 중근·중복 포함 경우로 나누어 세는 문항이다.",
    "level": "상",
    "primaryMethod": "두 이차식의 판별식 $D_1/4=1-a$, $D_2/4=a-7$의 부호와 두 이차식이 일치하는 경우($a=4$)를 모두 판별한다.",
    "decisiveStep": "$2\\le a\\le 6$에서 $a=4$만 허근 $2$개를 가지므로 $50$개 중 $a=2,3,5,6$을 제외한 $46$개이다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "복소수 근",
      "l4": "계수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
      "templateKey": null,
      "why": "두 이차식의 판별식 $D_1/4=1-a$, $D_2/4=a-7$의 부호와 두 이차식이 일치하는 경우($a=4$)를 모두 판별한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER",
      "COND_UPPER_BOUND"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "21_복성고_1학기_중간_고1_유사2_Q17",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차방정식",
            "src": "solution",
            "quote": "두 이차식이 같아져",
            "evidenceType": "IMPLIED",
            "justification": "두 이차방정식의 곱으로 이루어진 사차방정식을 분석함"
          }
        ],
        "goal": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "$50$ 이하의 자연수 $a$의 개수는?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "$x^2+2x+a=0$의 판별식은 $\\dfrac{D_1}{4}=1-a$,",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "허근",
            "src": "stem",
            "quote": "서로 다른 허근의 개수가 $2$개이기 위한"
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
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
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
      "계수 조건"
    ],
    "content": "정수 $n$에 대하여 이차방정식 $x^2+nx+10=0$의 한 근이 $a+bi$일 때, 가능한 모든 정수 $n$의 개수는? (단, $a$, $b$는 정수이고 $i=\\sqrt{-1}$이다.) [4.5점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "⑤",
    "solution": "(i) $b=0$일 때: 근 $x=a$는 정수이고 $a(a+n)=-10$이므로 $a$는 $10$의 약수 $\\pm 1, \\pm 2, \\pm 5, \\pm 10$이다.\n근과 계수의 관계에서 $n=-\\left(a+\\dfrac{10}{a}\\right)$이므로 가능한 $n$은 $\\pm 11, \\pm 7$의 $4$개이다.\n(ii) $b\\ne 0$일 때: 계수가 실수이므로 다른 한 근은 $a-bi$이고, 두 근의 곱은 $(a+bi)(a-bi)=a^2+b^2=10$이다.\n$a, b$가 정수이므로 $(|a|, |b|)=(1, 3)$ 또는 $(3, 1)$이다.\n두 근의 합은 $2a=-n \\implies n=-2a$이므로 가능한 $n$은 $\\pm 2, \\pm 6$의 $4$개이다.\n(i), (ii)에서 중복이 없으므로 가능한 정수 $n$은 모두 $8$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "정수 계수 이차방정식의 복소수 근 조건 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "정수근 약수와 켤레근 곱 조건으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정수 계수 이차방정식의 해 $a+bi$ ($a, b$는 정수)가 실수인 경우와 허수인 경우로 나누어 가능한 계수 개수를 세는 문항이다.",
    "level": "상",
    "primaryMethod": "$b=0$일 때 정수근 약수 조건과 $b\\ne 0$일 때 켤레근의 곱 $a^2+b^2=10$을 각각 푼다.",
    "decisiveStep": "$b=0$에서 $n=\\pm 11, \\pm 7$ ($4$개), $b\\ne 0$에서 $n=\\pm 2, \\pm 6$ ($4$개)이므로 총 $8$개이다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "복소수 근",
      "l4": "계수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
      "templateKey": null,
      "why": "$b=0$일 때 정수근 약수 조건과 $b\\ne 0$일 때 켤레근의 곱 $a^2+b^2=10$을 각각 푼다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "21_복성고_1학기_중간_고1_유사2_Q18",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2+nx+10=0$의"
          }
        ],
        "goal": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "가능한 모든 정수 $n$의 개수는?"
          }
        ],
        "method": [
          {
            "term": "켤레복소수",
            "src": "solution",
            "quote": "계수가 실수이므로 다른 한 근은 $a-bi$이고,",
            "evidenceType": "IMPLIED",
            "justification": "실계수 방정식의 켤레근 성질로 a^2+b^2=10을 유도함"
          }
        ],
        "condition": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계에서 $n=-\\left(a+\\dfrac{10}{a}\\right)$이므로",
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
    "templateKey": "TPL_H1_COMPLEX_CONJUGATE_ROOT_EQUATION",
    "rpmPrimaryRecordId": "H1-RPM-032",
    "subUnit": "복소수와 이차방정식",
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
    "content": "최고차항의 계수가 $a$ ($a>0$)인 이차함수 $f(x)$의 그래프와 직선 $y=ax+5$가 만나는 두 교점의 $x$좌표가 $-2$와 $2$이다. $1\\le x\\le 3$에서 $f(x)$의 최솟값이 $4$일 때, $10a$의 값은? [4.5점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "③",
    "solution": "$f(x)-(ax+5)=a(x+2)(x-2)$이므로 $f(x)=a(x^2-4)+ax+5=ax^2+ax-4a+5$이다.\n$a>0$이고 이차함수 $f(x)$의 대칭축이 $x=-\\dfrac{1}{2}$이므로 $1\\le x\\le 3$에서 $x=1$일 때 최솟값을 갖는다.\n$f(1)=a+a-4a+5=-2a+5=4$에서 $2a=1 \\implies a=\\dfrac{1}{2}$이다.\n따라서 $10a=10\\times\\dfrac{1}{2}=5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "교점 식 설정과 제한 구간 최솟값을 결합한 함수 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수 정리식과 대칭축 위치 비교로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "포물선과 직선의 교점 정보로 $f(x)$를 작성하고 제한된 구간에서의 최솟값 조건으로 최고차항 계수를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$f(x)=a(x+2)(x-2)+ax+5$로 식을 세우고 $[1, 3]$에서의 최솟값 $f(1)=4$를 푼다.",
    "decisiveStep": "$f(1)=-2a+5=4 \\implies a=\\dfrac{1}{2}$을 얻어 $10a=5$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "$f(x)=a(x+2)(x-2)+ax+5$로 식을 세우고 $[1, 3]$에서의 최솟값 $f(1)=4$를 푼다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE",
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "21_복성고_1학기_중간_고1_유사2_Q19",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $f(x)$의 그래프와 직선 $y=ax+5$가"
          }
        ],
        "goal": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "$10a$의 값은?"
          }
        ],
        "method": [
          {
            "term": "인수",
            "src": "solution",
            "quote": "$f(x)-(ax+5)=a(x+2)(x-2)$이므로",
            "evidenceType": "IMPLIED",
            "justification": "교점 x좌표 -2, 2를 이용해 차함수를 인수분해 꼴로 작성함"
          }
        ],
        "condition": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "$f(x)$의 최솟값이 $4$일 때,"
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
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 5,
    "questionType": "객관식",
    "layoutTag": "stack",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "category": "이차방정식 > 근과 계수의 관계",
    "tags": [
      "이차방정식",
      "근과 계수의 관계",
      "근으로 방정식 구성"
    ],
    "content": "이차방정식 $x^2+4x+2=0$의 두 근을 $\\alpha$, $\\beta$라 할 때, 다음 조건을 만족시키는 이차식 $f(x)$에 대하여 이차방정식 $f(x)=0$의 두 근을 $p$, $q$라 하자. $|p-q|$의 값은? [5점]\n(가) $f(\\beta)=\\alpha$\n(나) $f(\\alpha)=\\beta$\n(다) $f(0)=-2$",
    "choices": [
      "$\\sqrt{13}$",
      "$\\sqrt{17}$",
      "$\\sqrt{19}$",
      "$\\sqrt{21}$",
      "$5$"
    ],
    "answer": "②",
    "solution": "근과 계수의 관계에서 $\\alpha+\\beta=-4$이므로 $\\alpha=-\\beta-4$, $\\beta=-\\alpha-4$이다.\n조건 (가), (나)에서 $f(\\beta)+\\beta+4=0$, $f(\\alpha)+\\alpha+4=0$이므로\n이차식 $f(x)+x+4$는 $x^2+4x+2$를 인수로 갖는다.\n따라서 $f(x)+x+4=a(x^2+4x+2)$ ($a\\ne 0$)라 놓을 수 있다.\n조건 (다)에서 $f(0)=-2$이므로 $-2+0+4=2a \\implies a=1$이다.\n즉, $f(x)=x^2+4x+2-x-4=x^2+3x-2$이다.\n$f(x)=0$의 두 근 $p$, $q$에 대하여 $p+q=-3$, $pq=-2$이므로\n$|p-q|=\\sqrt{(p+q)^2-4pq}=\\sqrt{(-3)^2-4(-2)}=\\sqrt{17}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식의 두 근과 인수정리를 이용한 다항식 결정 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "근의 합 대입과 근과 계수의 관계로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근과 계수의 관계를 이용해 $f(\\beta)=\\alpha$ 조건을 $f(x)+x+4=0$ 형태로 변환하여 이차식을 결정하는 문항이다.",
    "level": "상",
    "primaryMethod": "$\\alpha+\\beta=-4$를 이용해 $f(\\alpha)+\\alpha+4=0$, $f(\\beta)+\\beta+4=0$으로 인수정리 형태를 만든다.",
    "decisiveStep": "$f(x)+x+4=a(x^2+4x+2)$에 $f(0)=-2$를 대입해 $a=1$, $f(x)=x^2+3x-2$를 구해 $|p-q|=\\sqrt{17}$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근으로 방정식 구성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_TRANSFORMED_ROOT",
      "why": "$\\alpha+\\beta=-4$를 이용해 $f(\\alpha)+\\alpha+4=0$, $f(\\beta)+\\beta+4=0$으로 인수정리 형태를 만든다."
    },
    "crossConceptKeys": [
      "CC_ROOTS_COEFFICIENTS"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "21_복성고_1학기_중간_고1_유사2_Q20",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2+4x+2=0$의 두 근을 $\\alpha$, $\\beta$라 할 때,"
          }
        ],
        "goal": [
          {
            "term": "차",
            "src": "stem",
            "quote": "$|p-q|$의 값은?"
          }
        ],
        "method": [
          {
            "term": "인수정리",
            "src": "solution",
            "quote": "이차식 $f(x)+x+4$는 $x^2+4x+2$를 인수로 갖는다.",
            "evidenceType": "IMPLIED",
            "justification": "f(x)+x+4=0의 두 근이 α, β임을 이용해 식을 세움"
          }
        ],
        "condition": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계에서 $\\alpha+\\beta=-4$이므로",
            "evidenceType": "NAMED"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_FACTOR_THEOREM",
    "templateKey": "TPL_H1_FACTOR_THEOREM_ROOT_RECONSTRUCT",
    "rpmPrimaryRecordId": "H1-RPM-012",
    "subUnit": "나머지정리와 인수정리",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "항등식과 나머지정리",
    "standardUnitOrder": 2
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
    "standardUnitKey": "H15-SA-03",
    "subUnitKey": "H15-SA-03-FACTORIZATION",
    "conceptClusterKey": "H15-SA-03-FACTORIZATION",
    "category": "인수분해 > 인수분해의 활용",
    "tags": [
      "인수분해",
      "인수분해의 활용",
      "조건식"
    ],
    "content": "세 변의 길이가 $a$, $b$, $c$인 삼각형 $ABC$가 다음 조건을 만족시킨다.\n(가) $(b-c)a^2+(b^2+bc-2c^2)a+2bc(b-c)=0$\n(나) $3a-b-c=0$\n(다) 삼각형 $ABC$에서 길이가 $a$인 변을 밑변으로 할 때의 높이는 $4\\sqrt{2}$이다.\n다음 물음에 답하시오.\n1) (가)의 좌변을 인수분해하시오. [3점]\n2) 1)의 결과와 (나)를 이용하여 삼각형 $ABC$는 어떤 삼각형인지 구하시오. [3점]\n3) 2)의 결과와 (다)를 이용하여 삼각형 $ABC$의 둘레의 길이를 구하시오. [4점]",
    "choices": [],
    "answer": "1) $(b-c)(a+b)(a+2c)$; 2) $b=c$인 이등변삼각형; 3) $16$",
    "solution": "1) $b^2+bc-2c^2=(b-c)(b+2c)$이므로 (가)의 좌변을 $(b-c)$로 묶으면\n$(b-c)\\{a^2+(b+2c)a+2bc\\}=(b-c)(a+b)(a+2c)$이다.\n2) $a, b, c>0$이므로 $a+b>0$, $a+2c>0$이다. 따라서 $b-c=0 \\implies b=c$이다.\n(나)에서 $3a=b+c=2b$이므로 $a=\\dfrac{2}{3}b$이고 $a\\ne b$이다. 그러므로 $b=c$인 이등변삼각형이다.\n3) $a=2k$ ($k>0$)라 하면 $b=c=3k$이다.\n밑변 $a$에 내린 수선은 밑변을 이등분하므로 피타고라스 정리에 의해 높이는 $\\sqrt{(3k)^2-k^2}=2\\sqrt{2}k=4\\sqrt{2}$이다.\n따라서 $k=2$이고 세 변의 길이는 $4, 6, 6$이므로 삼각형 $ABC$의 둘레의 길이는 $4+6+6=16$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 인수분해와 이등변삼각형의 둘레를 구하는 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해와 피타고라스 정리로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각형의 세 변 관계식을 인수분해해 이등변삼각형임을 밝히고 비례식과 피타고라스 정리로 둘레를 구하는 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "(가)를 $a$에 대해 내림차순 정리해 인수분해하고, (나)의 $3a-b-c=0$과 결합해 세 변의 비를 구한다.",
    "decisiveStep": "$(b-c)(a+b)(a+2c)=0$에서 $b=c$를 얻고, $a:b:c=2:3:3$과 높이 $4\\sqrt{2}$로 둘레 $16$을 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해의 활용",
      "l4": "조건식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_APPLICATION",
      "why": "(가)를 $a$에 대해 내림차순 정리해 인수분해하고, (나)의 $3a-b-c=0$과 결합해 세 변의 비를 구한다."
    },
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "21_복성고_1학기_중간_고1_유사2_Q21",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "등식",
            "src": "stem",
            "quote": "$(b-c)a^2+(b^2+bc-2c^2)a+2bc(b-c)=0$"
          }
        ],
        "goal": [
          {
            "term": "판정",
            "src": "stem",
            "quote": "삼각형 $ABC$는 어떤 삼각형인지 구하시오."
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "stem",
            "quote": "(가)의 좌변을 인수분해하시오."
          }
        ],
        "condition": [
          {
            "term": "비",
            "src": "solution",
            "quote": "$a=2k$ ($k>0$)라 하면 $b=c=3k$이다.",
            "evidenceType": "IMPLIED",
            "justification": "세 변의 길이의 비를 k로 두고 피타고라스 정리를 적용함"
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
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "category": "이차방정식과 이차함수 > 최대·최소",
    "tags": [
      "이차방정식과 이차함수",
      "최대·최소",
      "조건식 활용"
    ],
    "content": "한 변의 길이가 $12$인 정사각형 $ABCD$의 변 $AB,BC,CD,DA$의 내부에 각각 점 $E,F,G,H$가 있다. 네 점을 차례로 이은 정사각형 $EFGH$의 넓이의 최솟값을 구하고, 그 과정을 서술하시오. [총 10점]\n1) 정사각형 $EFGH$의 넓이를 한 변 위의 선분의 길이를 문자로 두어 식으로 나타내시오. [5점]\n2) 1)에서 구한 식을 이용하여 넓이의 최솟값을 구하는 과정을 서술하시오. [5점]",
    "choices": [],
    "answer": "$72$",
    "solution": "1) 정사각형 $ABCD$의 각 변 위에 점 $E, F, G, H$가 있고 $\\triangle AEH \\equiv \\triangle BFE \\equiv \\triangle CGF \\equiv \\triangle DHG$ (ASA 합동)이다.\n$\\overline{AE}=x$ ($0<x<12$)라 하면 $\\overline{AH}=12-x$이므로 직각삼각형 $AEH$에서\n정사각형 $EFGH$의 넓이 $S$는 $S=\\overline{EH}^2=x^2+(12-x)^2=2x^2-24x+144$이다.\n2) $S=2(x^2-12x)+144=2(x-6)^2+72$ ($0<x<12$)이다.\n따라서 $x=6$일 때 정사각형 $EFGH$의 넓이의 최솟값은 $72$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "capability": "INSCRIBED_SQUARE_IN_SQUARE_V1",
      "reason": "한 변의 길이가 12인 정사각형 ABCD의 네 변 위에 꼭짓점 E, F, G, H가 놓인 내접 정사각형 EFGH 도식이 필요하다.",
      "constructionSpec": "한 변의 길이가 12인 정사각형 ABCD 내부에 네 변 AB, BC, CD, DA 위의 점 E, F, G, H를 잇는 내접 정사각형 EFGH를 그리고, 네 귀퉁이 직각삼각형의 직각 표시와 변 AB의 길이 12, AE=x 표기를 추가한다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "합동과 피타고라스 정리, 이차함수의 최솟값으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "한 변의 길이가 $12$인 정사각형에 내접하는 정사각형의 넓이를 이차함수로 나타내 최솟값을 구하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "네 귀퉁이 직각삼각형의 합동 성질로 내접 정사각형의 한 변 제곱 $x^2+(12-x)^2$을 세운다.",
    "decisiveStep": "$S=2(x-6)^2+72$ ($0<x<12$)에서 $x=6$일 때 최솟값 $72$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "조건식 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_MODEL",
      "why": "네 귀퉁이 직각삼각형의 합동 성질로 내접 정사각형의 한 변 제곱 $x^2+(12-x)^2$을 세운다."
    },
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM",
      "CC_COMPLETE_SQUARE"
    ],
    "conditionKeys": [
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "21_복성고_1학기_중간_고1_유사2_Q22",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "직각삼각형",
            "src": "solution",
            "quote": "직각삼각형 $AEH$에서",
            "evidenceType": "NAMED"
          }
        ],
        "goal": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "넓이의 최솟값을 구하고,"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "$S=2(x^2-12x)+144=2(x-6)^2+72$",
            "evidenceType": "IMPLIED",
            "justification": "넓이를 이차함수의 완전제곱식으로 변형해 최솟값을 구함"
          }
        ],
        "condition": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "정사각형 $EFGH$의 넓이의 최솟값을"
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
