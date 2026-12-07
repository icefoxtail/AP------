window.examTitle = "22_금당고_1학기_중간_고1_유사2";
window.examDisplayTitle = "22_금당고_1학기_중간_고1_유사2";

window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 3.8,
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
      "차수·계수 정리"
    ],
    "content": "다항식 $(2x-3y+4)(3x+2y-5)$의 전개식에서 $xy$의 계수와 $y^2$의 계수의 합은? [3.8점]",
    "choices": [
      "$-11$",
      "$-7$",
      "$-5$",
      "$5$",
      "$11$"
    ],
    "answer": "①",
    "solution": "전개식에서 $xy$항은 $(2x)(2y)+(-3y)(3x)=4xy-9xy=-5xy$이므로 $xy$의 계수는 $-5$이다.\n$y^2$항은 $(-3y)(2y)=-6y^2$이므로 $y^2$의 계수는 $-6$이다.\n따라서 구하는 합은 $-5+(-6)=-11$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 전개에서 특정 두 항의 계수를 구하는 순수 계산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "필요한 항의 곱과 덧셈만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다항식의 전개식에서 필요한 $xy$항과 $y^2$항의 계수만 선택해 더하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "전개식에서 $xy$항과 $y^2$항이 나오는 곱만 골라 계수를 구한 뒤 더한다.",
    "decisiveStep": "$xy$의 계수 $-5$와 $y^2$의 계수 $-6$을 더해 $-11$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 덧셈과 뺄셈",
      "l4": "차수·계수 정리"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
      "templateKey": "TPL_H1_POLY_OPERATION_DIRECT",
      "why": "전개식에서 $xy$항과 $y^2$항이 나오는 곱만 골라 계수를 구한 뒤 더한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_금당고_1학기_중간_고1_유사2_Q01",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $(2x-3y+4)(3x+2y-5)$의"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$xy$의 계수와 $y^2$의 계수의 합은?"
          }
        ],
        "method": [
          {
            "term": "전개",
            "src": "stem",
            "quote": "전개식에서",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "계수",
            "src": "stem",
            "quote": "$xy$의 계수와 $y^2$의 계수의"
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
    "rpmPrimaryRecordId": "H1-RPM-001",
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
    "content": "다항식 $P(x)=x^3+ax^2-4x+5$를 $x+1$로 나누었을 때의 나머지가 $10$일 때, $P(x)$를 $x-2$로 나누었을 때의 나머지는? (단, $a$는 상수이다.) [3.8점]",
    "choices": [
      "$5$",
      "$7$",
      "$9$",
      "$11$",
      "$13$"
    ],
    "answer": "⑤",
    "solution": "나머지정리에 의해 $P(-1)=10$이므로\n$-1+a+4+5=10 \\implies a=2$이다.\n따라서 $P(x)=x^3+2x^2-4x+5$이고, $x-2$로 나누었을 때의 나머지는\n$P(2)=2^3+2\\cdot 2^2-4\\cdot 2+5=8+8-8+5=13$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "나머지정리를 연속 적용하는 순수 계산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대입 계산만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "나머지정리를 두 번 적용해 미정계수를 구한 뒤 다른 일차식으로 나눈 나머지를 계산하는 문항이다.",
    "level": "하",
    "primaryMethod": "$P(-1)=10$으로 상수 $a$를 결정한 뒤 $P(2)$를 계산한다.",
    "decisiveStep": "$a=2$를 구하고 $P(2)=8+8-8+5=13$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "고차식 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "$P(-1)=10$으로 상수 $a$를 결정한 뒤 $P(2)$를 계산한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_금당고_1학기_중간_고1_유사2_Q02",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $P(x)=x^3+ax^2-4x+5$를"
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
    "points": 3.8,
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
    "content": "복소수 $z=(1+i)(3-2i)$일 때, 그 켤레복소수 $\\overline{z}$는? (단, $i=\\sqrt{-1}$) [3.8점]",
    "choices": [
      "$-5-i$",
      "$1-i$",
      "$5-i$",
      "$5+i$",
      "$1+5i$"
    ],
    "answer": "③",
    "solution": "$z=(1+i)(3-2i)=3-2i+3i-2i^2=5+i$이다.\n따라서 켤레복소수는 허수부분의 부호를 바꾸어 $\\overline{z}=5-i$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 곱셈과 켤레복소수 정의를 적용하는 순수 계산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "전개와 부호 반전만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복소수의 곱셈을 정리한 뒤 켤레복소수를 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$(1+i)(3-2i)$를 $a+bi$ 꼴로 정리한 후 허수부분의 부호를 바꾼다.",
    "decisiveStep": "$z=5+i$에서 $\\overline{z}=5-i$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 연산",
      "l4": "켤레복소수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_CONJUGATE_NORM",
      "why": "$(1+i)(3-2i)$를 $a+bi$ 꼴로 정리한 후 허수부분의 부호를 바꾼다."
    },
    "crossConceptKeys": [
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_금당고_1학기_중간_고1_유사2_Q03",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "복소수 $z=(1+i)(3-2i)$일 때,"
          }
        ],
        "goal": [
          {
            "term": "켤레복소수",
            "src": "stem",
            "quote": "그 켤레복소수 $\\overline{z}$는?"
          }
        ],
        "method": [
          {
            "term": "허수부분",
            "src": "solution",
            "quote": "허수부분의 부호를 바꾸어",
            "evidenceType": "IMPLIED",
            "justification": "켤레복소수의 정의에 따라 허수부분의 부호를 반전함"
          }
        ],
        "condition": [
          {
            "term": "허수단위",
            "src": "stem",
            "quote": "(단, $i=\\sqrt{-1}$)"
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
    "content": "이차함수 $y=-2x^2+8x-3$은 $x=a$에서 최댓값 $b$를 갖는다. 이때 $a+b$의 값은? [4.0점]",
    "choices": [
      "$3$",
      "$5$",
      "$7$",
      "$9$",
      "$11$"
    ],
    "answer": "③",
    "solution": "$y=-2x^2+8x-3=-2(x^2-4x+4)+8-3=-2(x-2)^2+5$이다.\n이차항의 계수가 음수이므로 $x=2$일 때 최댓값 $5$를 갖는다.\n따라서 $a=2$, $b=5$이므로 $a+b=7$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수의 최댓값을 구하는 순수 계산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "완전제곱식 변형만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수를 표준형으로 변형해 최댓값과 그때의 $x$좌표를 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "이차함수를 완전제곱식으로 변형해 꼭짓점의 좌표를 읽는다.",
    "decisiveStep": "$y=-2(x-2)^2+5$에서 $a=2$, $b=5$를 구해 합 $7$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "이차함수를 완전제곱식으로 변형해 꼭짓점의 좌표를 읽는다."
    },
    "crossConceptKeys": [
      "CC_COMPLETE_SQUARE"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_금당고_1학기_중간_고1_유사2_Q04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=-2x^2+8x-3$은"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "이때 $a+b$의 값은?"
          }
        ],
        "method": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=-2x^2+8x-3$은",
            "evidenceType": "IMPLIED",
            "justification": "표준형으로 변형해 꼭짓점에서 최댓값을 찾음"
          }
        ],
        "condition": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "최댓값 $b$를 갖는다."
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
    "standardUnitKey": "H15-SA-01",
    "subUnitKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "category": "다항식의 연산 > 다항식의 곱셈",
    "tags": [
      "다항식의 연산",
      "다항식의 곱셈",
      "곱셈공식"
    ],
    "content": "$x+y=4$, $x^2+y^2=10$일 때, $x^3+y^3$의 값은? [4.0점]",
    "choices": [
      "$28$",
      "$32$",
      "$36$",
      "$40$",
      "$44$"
    ],
    "answer": "①",
    "solution": "$(x+y)^2=x^2+y^2+2xy$에 주어진 값을 대입하면 $16=10+2xy$이므로 $xy=3$이다.\n따라서 $x^3+y^3=(x+y)^3-3xy(x+y)=4^3-3\\cdot 3\\cdot 4=64-36=28$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈공식의 변형을 이용한 순수 대수 계산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "공식 대입만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "곱셈공식의 변형을 두 번 적용해 $xy$를 먼저 구한 뒤 $x^3+y^3$을 계산하는 문항이다.",
    "level": "하",
    "primaryMethod": "$(x+y)^2=x^2+y^2+2xy$로 $xy$를 구한 뒤 세제곱 합 공식을 적용한다.",
    "decisiveStep": "$xy=3$을 구해 $x^3+y^3=4^3-3\\cdot 3\\cdot 4=28$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
      "templateKey": "TPL_H1_FORMULA_SYMMETRIC",
      "why": "$(x+y)^2=x^2+y^2+2xy$로 $xy$를 구한 뒤 세제곱 합 공식을 적용한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_금당고_1학기_중간_고1_유사2_Q05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$x+y=4$,"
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
            "term": "공식",
            "src": "solution",
            "quote": "에 주어진 값을 대입하면",
            "evidenceType": "IMPLIED",
            "justification": "곱셈공식의 변형을 이용해 $xy$와 $x^3+y^3$을 순차 계산함"
          }
        ],
        "condition": [
          {
            "term": "제곱합",
            "src": "stem",
            "quote": "$x^2+y^2=10$일 때,"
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
    "points": 4,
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
    "content": "이차방정식 $x^2-2(k+1)x+k^2+5=0$이 중근 $\\alpha$를 가질 때, $k+\\alpha$의 값은? (단, $k$는 상수이다.) [4.0점]",
    "choices": [
      "$3$",
      "$5$",
      "$7$",
      "$9$",
      "$11$"
    ],
    "answer": "②",
    "solution": "이차방정식이 중근을 가지므로 판별식 $\\dfrac{D}{4}=0$이다.\n$(k+1)^2-(k^2+5)=2k-4=0 \\implies k=2$이다.\n$k=2$를 원래 방정식에 대입하면 $x^2-6x+9=(x-3)^2=0$이므로 $\\alpha=3$이다.\n따라서 $k+\\alpha=2+3=5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식의 판별식과 중근을 구하는 순수 계산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 계산과 대입만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중근 조건으로 상수 $k$를 구한 뒤 실제 중근 $\\alpha$까지 구해 더하는 문항이다.",
    "level": "하",
    "primaryMethod": "판별식 $D/4=0$에서 $k$를 구하고, 방정식에 대입해 중근 $\\alpha$를 구한다.",
    "decisiveStep": "$k=2$일 때 $(x-3)^2=0$이므로 $\\alpha=3$, $k+\\alpha=5$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 근",
      "l4": "판별식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
      "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE",
      "why": "판별식 $D/4=0$에서 $k$를 구하고, 방정식에 대입해 중근 $\\alpha$를 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_금당고_1학기_중간_고1_유사2_Q06",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2-2(k+1)x+k^2+5=0$이"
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
            "quote": "판별식 $\\dfrac{D}{4}=0$이다.",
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
    "content": "$-1\\le x\\le 4$에서 이차함수 $y=-x^2+4x+k$의 최솟값이 $-2$일 때, 이 구간에서의 최댓값은? (단, $k$는 상수이다.) [4.0점]",
    "choices": [
      "$5$",
      "$7$",
      "$9$",
      "$11$",
      "$13$"
    ],
    "answer": "②",
    "solution": "$y=-x^2+4x+k=-(x-2)^2+k+4$이다.\n구간 $-1\\le x\\le 4$에서 축 $x=2$는 구간 안에 있고, 축에서 가장 먼 경계는 $x=-1$이다.\n따라서 최솟값은 $x=-1$일 때 $-(-1-2)^2+k+4=k-5=-2 \\implies k=3$이다.\n최댓값은 꼭짓점 $x=2$일 때 $k+4=3+4=7$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제한된 구간에서의 이차함수 최대·최소 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "표준형 변환과 대칭성 비교만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제한된 구간에서 위로 볼록한 이차함수의 최솟값으로 미지수를 결정하고 최댓값을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "표준형 변환 후 축 $x=2$에서 가장 먼 $x=-1$에서 최솟값을 구해 $k$를 찾는다.",
    "decisiveStep": "$k-5=-2$에서 $k=3$을 구하고, 꼭짓점에서의 최댓값 $k+4=7$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "표준형 변환 후 축 $x=2$에서 가장 먼 $x=-1$에서 최솟값을 구해 $k$를 찾는다."
    },
    "crossConceptKeys": [
      "CC_COMPLETE_SQUARE"
    ],
    "conditionKeys": [
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "22_금당고_1학기_중간_고1_유사2_Q07",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=-x^2+4x+k$의"
          }
        ],
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "이 구간에서의 최댓값은?"
          }
        ],
        "method": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=-x^2+4x+k$의",
            "evidenceType": "IMPLIED",
            "justification": "표준형으로 변환하고 축으로부터의 거리를 비교함"
          }
        ],
        "condition": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "최솟값이 $-2$일 때,"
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
    "category": "항등식과 나머지정리 > 나머지정리",
    "tags": [
      "항등식과 나머지정리",
      "나머지정리",
      "고차식 조건"
    ],
    "content": "다항식 $P(x)$를 $x-1$로 나누었을 때의 나머지가 $5$이고, $x+3$으로 나누었을 때의 나머지가 $-7$이다. 다항식 $P(x)$를 $x^2+2x-3$으로 나누었을 때의 나머지를 $R(x)$라 할 때, $R(-1)+R(2)$의 값은? [4.2점]",
    "choices": [
      "$1$",
      "$3$",
      "$5$",
      "$7$",
      "$9$"
    ],
    "answer": "④",
    "solution": "$x^2+2x-3=(x-1)(x+3)$이므로 몫을 $Q(x)$, 나머지를 $R(x)=ax+b$ ($a, b$는 상수)라 하자.\n$P(x)=(x-1)(x+3)Q(x)+ax+b$에서 나머지정리에 의해 $P(1)=a+b=5$, $P(-3)=-3a+b=-7$이다.\n두 식을 빼면 $4a=12 \\implies a=3$, $b=2$이므로 $R(x)=3x+2$이다.\n따라서 $R(-1)+R(2)=(-1)+8=7$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차식으로 나눈 나머지를 나머지정리로 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "항등식 설정과 연립방정식 풀이만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 일차식으로 나눈 나머지로 이차식으로 나눈 나머지 $R(x)$를 결정하고 함숫값의 합을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$R(x)=ax+b$로 두고 $P(1)=5$, $P(-3)=-7$을 연립해 $a, b$를 구한다.",
    "decisiveStep": "$R(x)=3x+2$를 구해 $R(-1)+R(2)=-1+8=7$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "고차식 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "$R(x)=ax+b$로 두고 $P(1)=5$, $P(-3)=-7$을 연립해 $a, b$를 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_금당고_1학기_중간_고1_유사2_Q08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $P(x)$를 $x-1$로 나누었을 때의 나머지가 $5$이고,"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$R(-1)+R(2)$의 값은?"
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
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.2,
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
      "미정계수법"
    ],
    "content": "모든 실수 $x$에 대하여 등식 $(x-1)(x+1)(x+3)(x+5)+k=(x^2+ax+b)^2$이 성립할 때, $a+b+k$의 값은? (단, $a$, $b$, $k$는 상수이고 $a>0$이다.) [4.2점]",
    "choices": [
      "$13$",
      "$15$",
      "$17$",
      "$19$",
      "$21$"
    ],
    "answer": "④",
    "solution": "좌변을 짝지어 전개하면\n$\\{(x-1)(x+5)\\}\\{(x+1)(x+3)\\}+k=(x^2+4x-5)(x^2+4x+3)+k$이다.\n$t=x^2+4x$라 놓으면 $(t-5)(t+3)+k=t^2-2t-15+k=(t-1)^2-16+k$이다.\n이 식이 완전제곱식 $(x^2+ax+b)^2$과 같으려면 $k=16$이고, $(x^2+4x-1)^2=(x^2+ax+b)^2$이다.\n$a>0$이므로 $a=4$, $b=-1$이고 $a+b+k=4-1+16=19$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "항등식과 치환을 이용한 완전제곱식 계수비교 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "공통부분 치환과 계수비교만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "네 일차식의 곱을 짝지어 치환하고 완전제곱식 조건에서 계수를 비교하는 문항이다.",
    "level": "중",
    "primaryMethod": "상수항의 합이 같도록 짝지어 전개하고 $t=x^2+4x$로 치환해 완전제곱식이 되는 $k$를 구한다.",
    "decisiveStep": "$(t-5)(t+3)+k=(t-1)^2-16+k$에서 $k=16$, $a=4$, $b=-1$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "항등식",
      "l4": "미정계수법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
      "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE",
      "why": "상수항의 합이 같도록 짝지어 전개하고 $t=x^2+4x$로 치환해 완전제곱식이 되는 $k$를 구한다."
    },
    "crossConceptKeys": [
      "CC_COMPLETE_SQUARE"
    ],
    "conditionKeys": [
      "COND_UNIVERSAL_INPUTS",
      "COND_POSITIVE"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "22_금당고_1학기_중간_고1_유사2_Q09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "항등식",
            "src": "stem",
            "quote": "모든 실수 $x$에 대하여 등식 $(x-1)(x+1)(x+3)(x+5)+k=(x^2+ax+b)^2$이 성립할 때,"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$a+b+k$의 값은?"
          }
        ],
        "method": [
          {
            "term": "치환",
            "src": "solution",
            "quote": "라 놓으면",
            "evidenceType": "IMPLIED",
            "justification": "공통인 이차식 $x^2+4x$를 치환해 완전제곱식으로 정리함"
          }
        ],
        "condition": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "완전제곱식 $(x^2+ax+b)^2$과",
            "evidenceType": "IMPLIED",
            "justification": "등식이 완전제곱식이 되도록 상수 $k$를 결정함"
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
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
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
      "접선 조건"
    ],
    "content": "이차함수 $y=x^2+2ax+b$의 그래프는 $x$축에 접하고, 직선 $y=4x-2$와 만나지 않을 때, 정수 $a$의 최솟값은? (단, $b$는 상수이다.) [4.2점]",
    "choices": [
      "$-3$",
      "$-2$",
      "$-1$",
      "$0$",
      "$1$"
    ],
    "answer": "⑤",
    "solution": "그래프가 $x$축에 접하므로 방정식 $x^2+2ax+b=0$의 판별식 $\\dfrac{D_1}{4}=a^2-b=0$에서 $b=a^2$이다.\n또한 직선 $y=4x-2$와 만나지 않으므로 방정식 $x^2+2ax+a^2=4x-2$, 즉 $x^2+(2a-4)x+a^2+2=0$은 실근을 갖지 않는다.\n판별식 $\\dfrac{D_2}{4}=(a-2)^2-(a^2+2)=-4a+2<0$이므로 $a>\\dfrac{1}{2}$이다.\n따라서 정수 $a$의 최솟값은 $1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "포물선과 $x$축·직선의 위치 관계를 판별식으로 푸는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 연립만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수의 $x$축 접선 조건과 직선과의 비교점 조건을 판별식으로 연립하는 문항이다.",
    "level": "중",
    "primaryMethod": "$x$축에 접하는 조건에서 $b=a^2$을 얻고, 직선 $y=4x-2$와 만나지 않는 조건 $D/4<0$을 푼다.",
    "decisiveStep": "$-4a+2<0$에서 $a>\\dfrac{1}{2}$을 얻어 정수 최솟값 $1$을 찾는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "접선 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "$x$축에 접하는 조건에서 $b=a^2$을 얻고, 직선 $y=4x-2$와 만나지 않는 조건 $D/4<0$을 푼다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "22_금당고_1학기_중간_고1_유사2_Q10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2+2ax+b$의 그래프는"
          }
        ],
        "goal": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "정수 $a$의 최솟값은?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $\\dfrac{D_1}{4}=a^2-b=0$에서",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "접함",
            "src": "stem",
            "quote": "$x$축에 접하고,"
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
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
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
    "category": "이차방정식과 이차함수 > 그래프와 근",
    "tags": [
      "이차방정식과 이차함수",
      "그래프와 근",
      "x축과의 교점"
    ],
    "content": "이차함수 $y=x^2-2ax+4a-7$의 그래프는 실수 $a$의 값에 관계없이 항상 점 $P$를 지난다. 점 $P$가 이 이차함수 그래프의 꼭짓점일 때, 이 그래프가 $x$축과 만나는 두 점의 $x$좌표를 $\\alpha$, $\\beta$라 하자. 이때 $\\alpha^2+\\beta^2$의 값은? [4.2점]",
    "choices": [
      "$6$",
      "$8$",
      "$10$",
      "$12$",
      "$14$"
    ],
    "answer": "⑤",
    "solution": "식을 $a$에 대하여 정리하면 $y=x^2-7+a(-2x+4)$이므로 $a$의 값에 관계없이 항상 지나는 점은 $P(2, -3)$이다.\n점 $P$가 꼭짓점이므로 축의 방정식 $x=a=2$이고, 함수는 $y=x^2-4x+1$이다.\n$x$축과의 교점 $\\alpha, \\beta$는 $x^2-4x+1=0$의 두 실근($\\frac{D}{4}=3>0$)이므로 근과 계수의 관계로 $\\alpha+\\beta=4$, $\\alpha\\beta=1$이다.\n따라서 $\\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta=16-2=14$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "정점과 꼭짓점 조건, 근과 계수의 관계를 결합한 대수 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "항등식 정리와 근과 계수의 관계만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정점 조건과 꼭짓점 조건을 결합해 이차함수를 확정한 뒤 $x$축 교점의 제곱의 합을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$a$에 대한 항등식으로 정점 $P(2,-3)$을 찾고 축 $x=a=2$를 이용해 함수를 확정한다.",
    "decisiveStep": "$x^2-4x+1=0$의 두 근 $\\alpha, \\beta$에 대해 $\\alpha^2+\\beta^2=4^2-2=14$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "그래프와 근",
      "l4": "x축과의 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY",
      "why": "$a$에 대한 항등식으로 정점 $P(2,-3)$을 찾고 축 $x=a=2$를 이용해 함수를 확정한다."
    },
    "crossConceptKeys": [
      "CC_VIETA_FORMULAS_QUADRATIC",
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [
      "COND_UNIVERSAL_INPUTS"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "22_금당고_1학기_중간_고1_유사2_Q11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2-2ax+4a-7$의 그래프는"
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
            "term": "항등식",
            "src": "solution",
            "quote": "$a$의 값에 관계없이 항상 지나는 점은",
            "evidenceType": "IMPLIED",
            "justification": "$a$에 대한 항등식으로 정점 $P$를 찾고 근과 계수의 관계를 적용함"
          }
        ],
        "condition": [
          {
            "term": "꼭짓점",
            "src": "stem",
            "quote": "점 $P$가 이 이차함수 그래프의 꼭짓점일 때,"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_QUADRATIC_RECONSTRUCTION",
    "templateKey": "TPL_H1_QUADRATIC_RECONSTRUCT_ROOT_VERTEX",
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
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-HIGHER_EQUATION",
    "conceptClusterKey": "H15-SA-07-HIGHER_EQUATION",
    "category": "여러 가지 방정식 > 삼차·사차방정식",
    "tags": [
      "여러 가지 방정식",
      "삼차·사차방정식",
      "치환형"
    ],
    "content": "사차방정식 $(x-1)(x-2)(x-4)(x-5)-10=0$의 서로 다른 두 허근을 $\\alpha$, $\\beta$라 할 때, $\\alpha^2+\\beta^2$의 값은? [4.4점]",
    "choices": [
      "$16$",
      "$18$",
      "$20$",
      "$22$",
      "$24$"
    ],
    "answer": "①",
    "solution": "$\\{(x-1)(x-5)\\}\\{(x-2)(x-4)\\}-10=(x^2-6x+5)(x^2-6x+8)-10=0$에서 $t=x^2-6x$로 치환하면\n$t^2+13t+30=(t+3)(t+10)=0$이므로 $x^2-6x+3=0$ 또는 $x^2-6x+10=0$이다.\n$x^2-6x+3=0$은 $\\frac{D}{4}=9-3=6>0$으로 실근을 갖고, $x^2-6x+10=0$은 $\\frac{D}{4}=9-10=-1<0$으로 두 허근 $\\alpha, \\beta$를 갖는다.\n근과 계수의 관계로 $\\alpha+\\beta=6$, $\\alpha\\beta=10$이므로 $\\alpha^2+\\beta^2=36-20=16$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "사차방정식의 치환 풀이와 허근 판별 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "치환과 판별식, 근과 계수의 관계만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사차방정식을 치환해 인수분해한 뒤 실근·허근 인수를 판별해 두 허근의 제곱의 합을 구하는 문항이다.",
    "level": "상",
    "primaryMethod": "$t=x^2-6x$로 치환해 $(t+3)(t+10)=0$으로 분해한 뒤 판별식으로 허근 방정식을 가려낸다.",
    "decisiveStep": "허근을 갖는 $x^2-6x+10=0$에서 $\\alpha^2+\\beta^2=6^2-2\\cdot 10=16$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차·사차방정식",
      "l4": "치환형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
      "templateKey": "TPL_H1_HIGHER_SUBSTITUTION_REDUCTION",
      "why": "$t=x^2-6x$로 치환해 $(t+3)(t+10)=0$으로 분해한 뒤 판별식으로 허근 방정식을 가려낸다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_VIETA_FORMULAS_QUADRATIC"
    ],
    "conditionKeys": [],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "questionUid": "22_금당고_1학기_중간_고1_유사2_Q12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "사차방정식",
            "src": "stem",
            "quote": "사차방정식 $(x-1)(x-2)(x-4)(x-5)-10=0$의"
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
            "term": "치환",
            "src": "solution",
            "quote": "로 치환하면",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "허근",
            "src": "stem",
            "quote": "서로 다른 두 허근을 $\\alpha$, $\\beta$라 할 때,"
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
    "rpmPrimaryRecordId": "H1-RPM-040",
    "subUnit": "고차방정식의 풀이",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "여러 가지 방정식",
    "standardUnitOrder": 7
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.4,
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
      "미정계수법"
    ],
    "content": "최고차항의 계수가 $1$인 두 다항식 $f(x)$, $g(x)$가 모든 실수 $x$에 대하여 다음 조건을 만족시킬 때, $g(2)$의 값은?\n(가) $g(x)=\\{f(x)\\}^2$\n(나) $g(x)+(2x-1)f(x)=x^4+4x^3-2x^2-9x+6$ [4.4점]",
    "choices": [
      "$4$",
      "$9$",
      "$16$",
      "$25$",
      "$36$"
    ],
    "answer": "③",
    "solution": "(가)에서 $g(x)=\\{f(x)\\}^2$이고 (나)의 우변이 $4$차식이므로 $f(x)$는 이차식이다.\n$f(x)=x^2+px+q$라 하면 좌변은 $f(x)\\{f(x)+2x-1\\}=(x^2+px+q)\\{x^2+(p+2)x+(q-1)\\}$이다.\n$x^3$의 계수를 비교하면 $p+(p+2)=4 \\implies p=1$이다.\n$x^2$의 계수를 비교하면 $(q-1)+1\\cdot 3+q=-2 \\implies 2q+2=-2 \\implies q=-2$이다.\n상수항과 일차항도 $q(q-1)=6$, $p(q-1)+q(p+2)=-3-6=-9$로 일치하므로 $f(x)=x^2+x-2$이다.\n따라서 $g(2)=\\{f(2)\\}^2=(4+2-2)^2=16$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식의 차수 추론과 계수비교 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "미정계수 설정과 계수비교만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다항식의 차수를 추론하고 항등식의 계수비교로 $f(x)$를 결정한 뒤 $g(2)$를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$g=f^2$으로부터 $f(x)$가 최고차항 계수가 $1$인 이차식임을 파악하고 계수를 비교한다.",
    "decisiveStep": "$f(x)=x^2+x-2$를 결정해 $g(2)=\\{f(2)\\}^2=4^2=16$을 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "항등식",
      "l4": "미정계수법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
      "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE",
      "why": "$g=f^2$으로부터 $f(x)$가 최고차항 계수가 $1$인 이차식임을 파악하고 계수를 비교한다."
    },
    "crossConceptKeys": [
      "CC_COEFFICIENT_COMPARISON"
    ],
    "conditionKeys": [
      "COND_UNIVERSAL_INPUTS"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "22_금당고_1학기_중간_고1_유사2_Q13",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "최고차항의 계수가 $1$인 두 다항식 $f(x)$, $g(x)$가"
          }
        ],
        "goal": [
          {
            "term": "함숫값",
            "src": "stem",
            "quote": "$g(2)$의 값은?"
          }
        ],
        "method": [
          {
            "term": "계수비교",
            "src": "solution",
            "quote": "의 계수를 비교하면",
            "evidenceType": "IMPLIED",
            "justification": "차수 결정 후 동류항의 계수를 비교해 $p, q$를 구함"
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
    "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
    "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE",
    "rpmPrimaryRecordId": "H1-RPM-007",
    "subUnit": "항등식과 계수비교",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "항등식과 나머지정리",
    "standardUnitOrder": 2
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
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
    "conceptClusterKey": "H15-SA-04-COMPLEX_OPERATION",
    "category": "복소수 > i의 거듭제곱",
    "tags": [
      "복소수",
      "i의 거듭제곱",
      "주기성"
    ],
    "content": "자연수 $n$에 대하여 $f(n)=\\left(\\dfrac{1+i}{1-i}\\right)^n$, $g(n)=\\left(\\dfrac{1-i}{1+i}\\right)^n$이라 하자. $6$ 이하의 서로 다른 두 자연수 $a$, $b$에 대하여 $f(a)=g(b)$를 만족시키는 순서쌍 $(a, b)$의 개수는? (단, $i=\\sqrt{-1}$) [4.4점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "⑤",
    "solution": "$\\dfrac{1+i}{1-i}=i$, $\\dfrac{1-i}{1+i}=-i$이므로 $f(n)=i^n$, $g(n)=(-i)^n$이다.\n$1\\le a, b\\le 6$에 대하여 값을 나열하면\n$f(a)$: $i, -1, -i, 1, i, -1$ ($a=1,2,3,4,5,6$)\n$g(b)$: $-i, -1, i, 1, -i, -1$ ($b=1,2,3,4,5,6$)\n$a\\ne b$이고 $f(a)=g(b)$인 경우는\n값이 $i$일 때 $(1,3), (5,3)$,\n값이 $-i$일 때 $(3,1), (3,5)$,\n값이 $-1$일 때 $(2,6), (6,2)$,\n값이 $1$일 때는 $a=b=4$뿐이므로 조건에 맞지 않는다.\n따라서 순서쌍 $(a, b)$의 개수는 $6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "$i$의 거듭제곱 주기성을 이용해 순서쌍 개수를 세는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "주기 나열과 경우분류만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복소수의 거듭제곱 주기성과 서로 다른 두 자연수 조건을 결합해 순서쌍 개수를 세는 문항이다.",
    "level": "중",
    "primaryMethod": "$f(n)=i^n$, $g(n)=(-i)^n$의 값을 주기 $4$로 나열한 뒤 $f(a)=g(b)$ ($a\\ne b$)를 센다.",
    "decisiveStep": "값 $i, -i, -1$에서 각각 $2$쌍씩 나와 총 $6$개를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "주기성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
      "templateKey": "TPL_H1_COMPLEX_I_PERIOD",
      "why": "$f(n)=i^n$, $g(n)=(-i)^n$의 값을 주기 $4$로 나열한 뒤 $f(a)=g(b)$ ($a\\ne b$)를 센다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "22_금당고_1학기_중간_고1_유사2_Q14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "f(n)=\\left(\\dfrac{1+i}{1-i}\\right)^n$,"
          }
        ],
        "goal": [
          {
            "term": "개수",
            "src": "stem",
            "quote": "순서쌍 $(a, b)$의 개수는?"
          }
        ],
        "method": [
          {
            "term": "주기",
            "src": "solution",
            "quote": "값을 나열하면",
            "evidenceType": "IMPLIED",
            "justification": "$i$와 $-i$의 거듭제곱 주기성을 이용해 값을 비교함"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "$6$ 이하의 서로 다른 두 자연수 $a$, $b$에 대하여"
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
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.4,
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
    "content": "이차방정식 $x^2-ax-2a=0$이 서로 다른 두 실근 $\\alpha$, $\\beta$를 갖고, 두 수 $|\\alpha|+|\\beta|$, $|\\alpha||\\beta|$를 두 근으로 하는 이차방정식이 $x^2-6ax+8a^2=0$일 때, 양수 $a$의 값은? [4.4점]",
    "choices": [
      "$\\dfrac{1}{3}$",
      "$\\dfrac{2}{5}$",
      "$\\dfrac{7}{15}$",
      "$\\dfrac{8}{15}$",
      "$\\dfrac{3}{5}$"
    ],
    "answer": "④",
    "solution": "근과 계수의 관계에 의해 $\\alpha+\\beta=a$, $\\alpha\\beta=-2a$이다.\n$a>0$이므로 $\\alpha\\beta<0$이고, $|\\alpha||\\beta|=|\\alpha\\beta|=2a$이다.\n한편 $x^2-6ax+8a^2=(x-2a)(x-4a)=0$의 두 근은 $2a$, $4a$이므로 $|\\alpha|+|\\beta|=4a$이다.\n양변을 제곱하면 $(|\\alpha|+|\\beta|)^2=(\\alpha+\\beta)^2-2\\alpha\\beta+2|\\alpha\\beta|=a^2+4a+4a=a^2+8a$이다.\n즉 $a^2+8a=16a^2 \\implies 15a^2=8a$이고 $a>0$이므로 $a=\\dfrac{8}{15}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계와 절댓값 항등식을 활용하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "부호 판정과 제곱 전개만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 근의 절댓값의 합과 곱을 근으로 갖는 이차방정식으로부터 미지수를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "근과 계수의 관계로 두 근의 부호가 반대임을 파악하고 $(|\\alpha|+|\\beta|)^2$을 계산한다.",
    "decisiveStep": "$15a^2=8a$에서 양수 $a=\\dfrac{8}{15}$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근의 합·곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE",
      "why": "근과 계수의 관계로 두 근의 부호가 반대임을 파악하고 $(|\\alpha|+|\\beta|)^2$을 계산한다."
    },
    "crossConceptKeys": [
      "CC_VARIABLE_SIGN"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_금당고_1학기_중간_고1_유사2_Q15",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2-ax-2a=0$이"
          }
        ],
        "goal": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "양수 $a$의 값은?"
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
            "term": "실근",
            "src": "stem",
            "quote": "서로 다른 두 실근 $\\alpha$, $\\beta$를 갖고,"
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
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.6,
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
    "content": "삼차방정식 $x^3-3x^2-kx+3k=0$의 세 근을 $\\alpha$, $\\beta$, $\\gamma$라 하자. $\\alpha$, $\\beta$ 중 실근은 하나뿐이고 $\\alpha^2=-4\\beta$일 때, $\\alpha^2+\\beta^2+\\gamma^2$의 값은? (단, $k$는 $0$이 아닌 실수이다.) [4.6점]",
    "choices": [
      "$-21$",
      "$-19$",
      "$-17$",
      "$-15$",
      "$-13$"
    ],
    "answer": "④",
    "solution": "좌변을 인수분해하면 $(x-3)(x^2-k)=0$이므로 세 근은 $3$과 $x^2=k$의 두 근이다.\n만약 $\\alpha=3$이고 $\\beta$가 허근이면 $\\alpha^2=-4\\beta$에서 $\\beta=-\\dfrac{9}{4}$가 되어 $\\beta$가 허근이라는 조건에 모순이다.\n따라서 $\\beta=3$이고 $\\alpha$가 허근이며, 나머지 한 근 $\\gamma$는 $\\alpha$와 켤레관계인 허근($k<0$)이다.\n이때 $\\alpha^2=\\gamma^2=k=-4\\beta=-12$이므로 $\\alpha^2+\\beta^2+\\gamma^2=(-12)+3^2+(-12)=-15$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차방정식의 근의 성질과 경우분류 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해와 모순 제거만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차방정식을 인수분해한 뒤 실근·허근 조건을 경우분류해 모순을 제거하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "$(x-3)(x^2-k)=0$에서 $\\alpha, \\beta$ 중 어느 것이 실근 $3$인지 경우를 나누어 판별한다.",
    "decisiveStep": "$\\beta=3$, $\\alpha^2=k=-12$만 성립함을 확인해 $\\alpha^2+\\beta^2+\\gamma^2=-15$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차·사차방정식",
      "l4": "인수분해형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
      "templateKey": "TPL_H1_HIGHER_FACTOR_ROOT",
      "why": "$(x-3)(x^2-k)=0$에서 $\\alpha, \\beta$ 중 어느 것이 실근 $3$인지 경우를 나누어 판별한다."
    },
    "crossConceptKeys": [
      "CC_FACTORIZATION"
    ],
    "conditionKeys": [
      "COND_NONZERO"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "22_금당고_1학기_중간_고1_유사2_Q16",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "삼차방정식",
            "src": "stem",
            "quote": "삼차방정식 $x^3-3x^2-kx+3k=0$의"
          }
        ],
        "goal": [
          {
            "term": "제곱합",
            "src": "stem",
            "quote": "$\\alpha^2+\\beta^2+\\gamma^2$의 값은?"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "좌변을 인수분해하면",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "허근",
            "src": "solution",
            "quote": "$\\beta$가 허근이면",
            "evidenceType": "IMPLIED",
            "justification": "실근·허근 경우분류로 $\\beta=3$임을 확정함"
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
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.6,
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
    "category": "항등식과 나머지정리 > 나머지정리",
    "tags": [
      "항등식과 나머지정리",
      "나머지정리",
      "고차식 조건"
    ],
    "content": "두 삼차다항식 $f(x)$, $g(x)$가 다음 조건을 만족시킨다.\n(가) 방정식 $f(x)=g(x)$의 서로 다른 실근은 $1$, $3$뿐이다.\n(나) $f(x)$, $g(x)$를 $x$로 나누었을 때의 나머지는 각각 $2$, $-4$이다.\n이때 $|f(4)-g(4)|$의 최솟값은? [4.6점]",
    "choices": [
      "$1$",
      "$2$",
      "$4$",
      "$6$",
      "$8$"
    ],
    "answer": "②",
    "solution": "$h(x)=f(x)-g(x)$라 하면 $h(x)$는 $3$차 이하의 다항식이고, (나)에서 $h(0)=f(0)-g(0)=2-(-4)=6$이다.\n(가)에서 $h(x)=0$의 서로 다른 실근이 $1$, $3$뿐이므로 세 가지 경우가 가능하다.\n(i) $h(x)=a(x-1)(x-3)$일 때, $h(0)=3a=6 \\implies a=2$이므로 $|h(4)|=|2\\cdot 3\\cdot 1|=6$이다.\n(ii) $h(x)=a(x-1)^2(x-3)$일 때, $h(0)=-3a=6 \\implies a=-2$이므로 $|h(4)|=|-2\\cdot 9\\cdot 1|=18$이다.\n(iii) $h(x)=a(x-1)(x-3)^2$일 때, $h(0)=-9a=6 \\implies a=-\\dfrac{2}{3}$이므로 $|h(4)|=\\left|-\\dfrac{2}{3}\\cdot 3\\cdot 1\\right|=2$이다.\n따라서 $|f(4)-g(4)|$의 최솟값은 $2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식의 차 $h(x)$의 차수와 중근 여부를 경우분류하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "경우분류와 함숫값 비교만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 삼차다항식의 차 $h(x)$가 이차식인 경우와 삼차식(중근 포함)인 경우를 모두 비교해야 하는 문항이다.",
    "level": "상",
    "primaryMethod": "$h(x)=f(x)-g(x)$의 차수가 $2$ 또는 $3$인 세 가지 경우로 나누어 $|h(4)|$를 모두 계산한다.",
    "decisiveStep": "$h(x)=a(x-1)(x-3)^2$일 때 $a=-\\dfrac{2}{3}$이고 최솟값 $|h(4)|=2$를 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "고차식 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "$h(x)=f(x)-g(x)$의 차수가 $2$ 또는 $3$인 세 가지 경우로 나누어 $|h(4)|$를 모두 계산한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "22_금당고_1학기_중간_고1_유사2_Q17",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "두 삼차다항식 $f(x)$, $g(x)$가"
          }
        ],
        "goal": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "$|f(4)-g(4)|$의 최솟값은?"
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "세 가지 경우가 가능하다.",
            "evidenceType": "IMPLIED",
            "justification": "차수의 소거 여부와 중근 위치에 따라 세 경우로 나누어 비교함"
          }
        ],
        "condition": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "서로 다른 실근은 $1$, $3$뿐이다."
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
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4,
    "questionType": "단답형",
    "layoutTag": "grid",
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
    "content": "이차방정식 $x^2+ax+b=0$의 한 근이 $\\dfrac{10}{1+3i}$일 때, 실수 $a$, $b$에 대하여 $b-a$의 값을 구하시오. (단, $i=\\sqrt{-1}$) [4.0점]",
    "choices": [],
    "answer": "$12$",
    "solution": "주어진 근의 분모를 실수화하면 $\\dfrac{10}{1+3i}=\\dfrac{10(1-3i)}{(1+3i)(1-3i)}=1-3i$이다.\n계수가 실수인 이차방정식이므로 다른 한 근은 켤레복소수 $1+3i$이다.\n근과 계수의 관계에 의해 $-a=(1-3i)+(1+3i)=2 \\implies a=-2$,\n$b=(1-3i)(1+3i)=1+9=10$이다.\n따라서 $b-a=10-(-2)=12$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "켤레근 성질과 근과 계수의 관계를 적용하는 순수 계산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "실수화와 합·곱 계산만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복소수 근을 분모의 실수화로 정리한 뒤 켤레근 성질과 근과 계수의 관계를 적용하는 단답형 문항이다.",
    "level": "중",
    "primaryMethod": "$\\dfrac{10}{1+3i}=1-3i$로 정리하고 다른 한 근 $1+3i$와 근과 계수의 관계를 쓴다.",
    "decisiveStep": "$a=-2$, $b=10$을 구해 $b-a=12$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "복소수 근",
      "l4": "허근"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
      "templateKey": "TPL_H1_COMPLEX_CONJUGATE_ROOT_EQUATION",
      "why": "$\\dfrac{10}{1+3i}=1-3i$로 정리하고 다른 한 근 $1+3i$와 근과 계수의 관계를 쓴다."
    },
    "crossConceptKeys": [
      "CC_VIETA_FORMULAS_QUADRATIC",
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "22_금당고_1학기_중간_고1_유사2_Q18",
      "format": "단답형",
      "slots": {
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2+ax+b=0$의 한 근이 $\\dfrac{10}{1+3i}$일 때,"
          }
        ],
        "goal": [
          {
            "term": "차",
            "src": "stem",
            "quote": "$b-a$의 값을 구하시오."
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
            "term": "켤레복소수",
            "src": "solution",
            "quote": "다른 한 근은 켤레복소수 $1+3i$이다.",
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
    "points": 5,
    "questionType": "단답형",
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
    "content": "$10$ 이상의 자연수 $n$에 대하여 다항식 $P_n(x)=(1+x)(1+x^2)(1+x^3)\\cdots(1+x^n)-256$이 $x^2+x+1$을 인수로 가질 때, 이를 만족시키는 모든 자연수 $n$의 값의 합을 구하시오. [5.0점]",
    "choices": [],
    "answer": "$50$",
    "solution": "$x^2+x+1=0$의 한 근을 $\\omega$라 하면 $\\omega^3=1$, $\\omega^2+\\omega+1=0$이다.\n$P_n(x)$가 $x^2+x+1$을 인수로 가지므로 $P_n(\\omega)=0$, 즉 $\\prod_{k=1}^{n}(1+\\omega^k)=256$이어야 한다.\n세 항씩 묶으면 $(1+\\omega)(1+\\omega^2)(1+\\omega^3)=(-\\omega^2)(-\\omega)(2)=2\\omega^3=2$이다.\n$n=3m+r$ ($r\\in\\{0,1,2\\}$)로 나누면\n$r=0$일 때 $2^m=256=2^8 \\implies m=8 \\implies n=24$,\n$r=1$일 때 $2^m(1+\\omega)=-2^m\\omega^2\\neq 256$,\n$r=2$일 때 $2^m(1+\\omega)(1+\\omega^2)=2^m=256 \\implies m=8 \\implies n=26$이다.\n따라서 구하는 모든 자연수 $n$의 값의 합은 $24+26=50$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "허근 $\\omega$의 주기성과 인수정리를 결합한 대수 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "주기 묶음과 나머지 경우분류만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\omega^3=1$의 주기성을 이용해 3개 항의 곱이 $2$임을 파악하고 $n$을 분류하는 고난도 단답형 문항이다.",
    "level": "상",
    "primaryMethod": "$P_n(\\omega)=0$ 조건을 3개 묶음 곱 $(1+\\omega)(1+\\omega^2)(1+\\omega^3)=2$로 정리하고 나머지로 경우를 나눈다.",
    "decisiveStep": "$2^8=256$에서 $n=24$와 $n=26$을 모두 찾아 합 $50$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "주기성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
      "templateKey": "TPL_H1_COMPLEX_I_PERIOD",
      "why": "$P_n(\\omega)=0$ 조건을 3개 묶음 곱 $(1+\\omega)(1+\\omega^2)(1+\\omega^3)=2$로 정리하고 나머지로 경우를 나눈다."
    },
    "crossConceptKeys": [
      "CC_CUBIC_OMEGA_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "22_금당고_1학기_중간_고1_유사2_Q19",
      "format": "단답형",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $P_n(x)=(1+x)(1+x^2)(1+x^3)\\cdots(1+x^n)-256$이"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "모든 자연수 $n$의 값의 합을 구하시오."
          }
        ],
        "method": [
          {
            "term": "인수정리",
            "src": "solution",
            "quote": "을 인수로 가지므로 $P_n(\\omega)=0$,",
            "evidenceType": "IMPLIED",
            "justification": "인수정리로 $P_n(\\omega)=0$ 조건을 세우고 $\\omega^3=1$의 주기를 적용함"
          }
        ],
        "condition": [
          {
            "term": "인수",
            "src": "stem",
            "quote": "$x^2+x+1$을 인수로 가질 때,"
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
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": "H15-SA-02-REMAINDER_FACTOR",
    "category": "항등식과 나머지정리 > 나머지정리",
    "tags": [
      "항등식과 나머지정리",
      "나머지정리",
      "고차식 조건"
    ],
    "content": "삼차다항식 $f(x)$가 다음 조건을 만족시킨다.\n(가) $f(n)=kn+1$ ($n=1, 2, 3$) (단, $k$는 상수이다.)\n(나) $f(x)$를 $x$로 나누었을 때의 나머지는 $-5$이고, $x-1$로 나누었을 때의 나머지는 $4$이다.\n이때 $f(x)$를 $(x-1)(x-2)^2$으로 나누었을 때의 나머지를 $R(x)$라 할 때, $R(0)$의 값을 구하시오. [10.0점]",
    "choices": [],
    "answer": "$-1$",
    "solution": "조건 (나)와 나머지정리에 의해 $f(0)=-5$, $f(1)=4$이다.\n조건 (가)에서 $f(1)=k+1=4$이므로 $k=3$이고, $f(n)=3n+1$ ($n=1, 2, 3$)이다.\n따라서 $f(x)-(3x+1)=a(x-1)(x-2)(x-3)$ ($a\\neq 0$)이라 놓을 수 있다.\n여기에 $x=0$을 대입하면 $-5-1=-6a \\implies a=1$이다.\n그러므로 $f(x)=(x-1)(x-2)(x-3)+3x+1$이고, $x-3=(x-2)-1$로 변형하면\n$f(x)=(x-1)(x-2)^2-(x-1)(x-2)+3x+1$이다.\n뒤의 식 $-(x-1)(x-2)+3x+1=-x^2+6x-1$은 이차식이므로 $R(x)=-x^2+6x-1$이다.\n따라서 $R(0)=-1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "인수정리와 다항식 나눗셈을 결합한 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 설정과 항등식 변형만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차다항식의 함수값 패턴과 나머지정리를 결합해 식을 세운 뒤 이차 이상 제수로 나눈 나머지를 구하는 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "$f(n)=3n+1$ ($n=1,2,3$)으로 $f(x)-(3x+1)=a(x-1)(x-2)(x-3)$을 세운 뒤 $f(0)=-5$로 $a$를 구한다.",
    "decisiveStep": "$f(x)=(x-1)(x-2)^2-(x-1)(x-2)+3x+1$에서 $R(x)=-x^2+6x-1$을 구해 $R(0)=-1$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "고차식 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "$f(n)=3n+1$ ($n=1,2,3$)으로 $f(x)-(3x+1)=a(x-1)(x-2)(x-3)$을 세운 뒤 $f(0)=-5$로 $a$를 구한다."
    },
    "crossConceptKeys": [
      "CC_FACTOR_THEOREM"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_금당고_1학기_중간_고1_유사2_Q20",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "삼차다항식 $f(x)$가 다음 조건을 만족시킨다."
          }
        ],
        "goal": [
          {
            "term": "함숫값",
            "src": "stem",
            "quote": "$R(0)$의 값을 구하시오."
          }
        ],
        "method": [
          {
            "term": "나머지정리",
            "src": "solution",
            "quote": "나머지정리에 의해 $f(0)=-5$,",
            "evidenceType": "NAMED"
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
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 10,
    "questionType": "서술형",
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
    "content": "두 이차함수 $f(x)=(x-a)^2-a^2$, $g(x)=-(x-3a)^2+9a^2+b$가 다음 조건을 만족시킬 때, $ab$의 값을 구하고 서술하시오. (단, $a$, $b$는 상수이다.)\n(가) 방정식 $f(x)=g(x)$는 서로 다른 두 실근 $\\alpha$, $\\beta$ ($\\alpha<\\beta$)를 갖는다.\n(나) $\\beta-\\alpha=6$\n(다) $f(\\beta)-g(\\alpha)\\le g(3a)-f(a)$\n(라) $g(\\beta)=f(\\alpha)+10a^2+b$ [10.0점]",
    "choices": [],
    "answer": "$-162$",
    "solution": "두 식을 전개하면 $f(x)=x^2-2ax$, $g(x)=-x^2+6ax+b$이다.\n교점의 $x$좌표 $\\alpha, \\beta$는 $2x^2-8ax-b=0$의 두 근이므로 $\\alpha+\\beta=4a$, $\\alpha\\beta=-\\dfrac{b}{2}$이다.\n(나)의 $\\beta-\\alpha=6$과 연립하면 $\\alpha=2a-3$, $\\beta=2a+3$이고,\n$(\\beta-\\alpha)^2=(\\alpha+\\beta)^2-4\\alpha\\beta$에서 $36=16a^2+2b \\implies b=18-8a^2$이다.\n한편 $f(\\alpha)=g(\\alpha)$, $f(\\beta)=g(\\beta)$이므로\n$g(\\beta)-f(\\alpha)=f(\\beta)-f(\\alpha)=(\\beta^2-2a\\beta)-(\\alpha^2-2a\\alpha)=(\\beta-\\alpha)(\\alpha+\\beta-2a)=6(2a)=12a$이다.\n(다)에서 $g(3a)-f(a)=(9a^2+b)-(-a^2)=10a^2+b$이므로 (라)의 $g(\\beta)-f(\\alpha)=10a^2+b$와 비교하면\n$12a=10a^2+b=10a^2+(18-8a^2)=2a^2+18$이다.\n정리하면 $2(a-3)^2=0$이므로 $a=3$이고, $b=18-8\\cdot 9=-54$이다.\n따라서 $ab=3\\cdot(-54)=-162$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 이차함수의 교점과 최댓값·최솟값 차를 결합한 최고난도 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계와 연립방정식 정리만으로 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 이차함수의 교점 거리와 함숫값 차 조건을 연립해 중근으로 상수 $a, b$를 유일하게 결정하는 최고난도 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "$f(x)=g(x)$에서 $\\alpha+\\beta=4a$, $\\beta-\\alpha=6$으로 $\\alpha, \\beta$를 $a$로 나타낸 뒤 $g(\\beta)-f(\\alpha)=12a$를 조건 (라)와 등치한다.",
    "decisiveStep": "$2(a-3)^2=0$에서 $a=3$, $b=-54$를 구해 $ab=-162$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "조건식 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_MODEL",
      "why": "$f(x)=g(x)$에서 $\\alpha+\\beta=4a$, $\\beta-\\alpha=6$으로 $\\alpha, \\beta$를 $a$로 나타낸 뒤 $g(\\beta)-f(\\alpha)=12a$를 조건 (라)와 등치한다."
    },
    "crossConceptKeys": [
      "CC_VIETA_FORMULAS_QUADRATIC",
      "CC_SIMULTANEOUS_EQUATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "questionUid": "22_금당고_1학기_중간_고1_유사2_Q21",
      "format": "서술형",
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
            "term": "곱",
            "src": "stem",
            "quote": "$ab$의 값을 구하고 서술하시오."
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "의 두 근이므로",
            "evidenceType": "IMPLIED",
            "justification": "교점 방정식의 근과 계수의 관계로 $\\alpha, \\beta$를 $a$로 표현함"
          }
        ],
        "condition": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "서로 다른 두 실근 $\\alpha$, $\\beta$ ($\\alpha<\\beta$)를 갖는다."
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
  }
];
