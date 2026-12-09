/* 2020학년도 금당고 고1 1학기 중간고사 발전형 유사시험지 (유사2) */
window.examTitle = "20_금당고_1학기_중간_고1_유사2";
window.examDisplayTitle = "20_금당고_1학기_중간_고1_유사2";
window.examMeta = {
  "stem": "20_금당고_1학기_중간_고1_유사2",
  "sourceArchiveFile": "original/high/h1/1mid/20_금당고_1학기_중간_고1_기출.js",
  "examFolder": "1mid",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 22,
  "totalScore": 101.5,
  "generatedAt": "2026-12-03"
};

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
    "content": "두 다항식 $A=2x^2-3xy+4y^2$, $B=x^2+2xy-y^2$에 대하여 $2A-B=ax^2+bxy+cy^2$일 때, $a-b+c$의 값은? (단, $a$, $b$, $c$는 상수이다.) [3.8점]",
    "choices": [
      "$4$",
      "$12$",
      "$20$",
      "$22$",
      "$24$"
    ],
    "answer": "③",
    "solution": "$2A-B=2(2x^2-3xy+4y^2)-(x^2+2xy-y^2)=3x^2-8xy+9y^2$이다.\n따라서 $a=3$, $b=-8$, $c=9$이므로 $a-b+c=3-(-8)+9=20$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식의 덧셈·뺄셈 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "동류항 정리만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 이변수 다항식의 뺄셈과 실수배를 정리해 계수의 교대합을 구하는 기본 문항이다.",
    "primaryMethod": "$2A-B$를 동류항 정리한 뒤 $a-b+c$를 계산한다.",
    "decisiveStep": "$2A-B=3x^2-8xy+9y^2$에서 $a=3$, $b=-8$, $c=9$를 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 덧셈과 뺄셈",
      "l4": "다항식의 덧셈·뺄셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
      "templateKey": "TPL_H1_POLY_OPERATION_DIRECT",
      "why": "$2A-B$를 동류항 정리한 뒤 $a-b+c$를 계산한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "20_금당고_1학기_중간_고1_유사2_Q01",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "두 다항식 $A=2x^2-3xy+4y^2$, $B=x^2+2xy-y^2$에 대하여"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$a-b+c$의 값은?"
          }
        ],
        "method": [
          {
            "term": "차",
            "src": "solution",
            "quote": "$2A-B=2(2x^2-3xy+4y^2)-(x^2+2xy-y^2)=3x^2-8xy+9y^2$이다.",
            "evidenceType": "IMPLIED",
            "justification": "2A에서 B를 빼 동류항의 계수를 정리함"
          }
        ],
        "condition": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "(단, $a$, $b$, $c$는 상수이다.)"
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
    "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
    "templateKey": "TPL_H1_REMAINDER_DIRECT_SUBSTITUTION",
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
      "일차식으로 나눈 나머지"
    ],
    "content": "$x$에 대한 다항식 $P(x)=x^4+ax-7$이 $x-1$로 나누어떨어질 때, $P(x)$를 $x+1$로 나누었을 때의 나머지는? (단, $a$는 상수이다.) [3.8점]",
    "choices": [
      "$-16$",
      "$-14$",
      "$-13$",
      "$-12$",
      "$-10$"
    ],
    "answer": "④",
    "solution": "$P(1)=1+a-7=0$이므로 $a=6$이다.\n따라서 $P(x)=x^4+6x-7$이고 $x+1$로 나눈 나머지는 $P(-1)=1-6-7=-12$이다.",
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
    "difficultyReason": "인수정리로 사차다항식의 미정계수를 정한 뒤 다른 일차식으로 나눈 나머지를 구하는 문항이다.",
    "primaryMethod": "$P(1)=0$으로 $a=6$을 구한 뒤 $P(-1)$을 계산한다.",
    "decisiveStep": "$1+a-7=0 \\implies a=6$이고 $P(-1)=1-6-7=-12$이다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "일차식으로 나눈 나머지"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "$P(1)=0$으로 $a=6$을 구한 뒤 $P(-1)$을 계산한다."
    },
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "20_금당고_1학기_중간_고1_유사2_Q02",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "$x$에 대한 다항식 $P(x)=x^4+ax-7$이"
          }
        ],
        "goal": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "$x+1$로 나누었을 때의 나머지는?"
          }
        ],
        "method": [
          {
            "term": "인수정리",
            "src": "solution",
            "quote": "$P(1)=1+a-7=0$이므로",
            "evidenceType": "IMPLIED",
            "justification": "x-1로 나누어떨어진다는 조건에 P(1)=0을 적용함"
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
    "hold": ""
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
    "content": "등식 $(x+2i)(2-i)=8+yi$를 만족시키는 두 실수 $x$, $y$에 대하여 $x+y$의 값은? (단, $i=\\sqrt{-1}$) [3.8점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "①",
    "solution": "좌변을 전개하면 $(2x+2)+(4-x)i=8+yi$이다.\n$x$, $y$가 실수이므로 $2x+2=8 \\implies x=3$, $y=4-x=1$이다.\n따라서 $x+y=3+1=4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 상등 조건 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "전개와 계수 비교로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복소수 곱셈을 전개한 뒤 복소수가 서로 같을 조건으로 두 실수의 합을 구하는 기본 문항이다.",
    "primaryMethod": "좌변을 전개해 실수부분과 허수부분을 우변과 비교한다.",
    "decisiveStep": "$(2x+2)+(4-x)i=8+yi$에서 $x=3$, $y=1$을 구해 $x+y=4$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 뜻",
      "l4": "서로 같은 복소수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION",
      "why": "좌변을 전개해 실수부분과 허수부분을 우변과 비교한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "20_금당고_1학기_중간_고1_유사2_Q03",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "등식",
            "src": "stem",
            "quote": "등식 $(x+2i)(2-i)=8+yi$를 만족시키는"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$x+y$의 값은?"
          }
        ],
        "method": [
          {
            "term": "계수비교",
            "src": "solution",
            "quote": "좌변을 전개하면 $(2x+2)+(4-x)i=8+yi$이다.",
            "evidenceType": "IMPLIED",
            "justification": "양변의 실수부분과 허수부분을 비교함"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "두 실수 $x$, $y$에 대하여"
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
    "rpmPrimaryRecordId": "H1-RPM-022"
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
    "subUnitKey": "H15-SA-05-DISCRIMINANT",
    "conceptClusterKey": "H15-SA-05-DISCRIMINANT",
    "category": "이차방정식 > 이차방정식의 근",
    "tags": [
      "이차방정식",
      "이차방정식의 근",
      "판별식"
    ],
    "content": "이차방정식 $x^2-2(k+1)x+k^2+3k-2=0$이 중근을 가질 때, 실수 $k$의 값은? [3.8점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "②",
    "solution": "중근을 가지므로 판별식 $\\dfrac{D}{4}=(k+1)^2-(k^2+3k-2)=-k+3=0 \\implies k=3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식의 중근 조건 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 계산만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식의 중근 조건을 판별식 $D=0$으로 푸는 기본 문항이다.",
    "primaryMethod": "판별식 $D/4=(k+1)^2-(k^2+3k-2)=0$을 푼다.",
    "decisiveStep": "$-k+3=0 \\implies k=3$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 근",
      "l4": "판별식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
      "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE",
      "why": "판별식 $D/4=(k+1)^2-(k^2+3k-2)=0$을 푼다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_DOUBLE_ROOT",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "20_금당고_1학기_중간_고1_유사2_Q04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2-2(k+1)x+k^2+3k-2=0$이"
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
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $\\dfrac{D}{4}=(k+1)^2-(k^2+3k-2)=-k+3=0",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "중근",
            "src": "stem",
            "quote": "중근을 가질 때,"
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
    "id": 5,
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE",
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 3.8,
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
    "content": "두 수 $2-3i$, $2+3i$를 근으로 하는 이차방정식이 $x^2+ax+b=0$일 때, 두 실수 $a$, $b$에 대하여 $b-a$의 값은? (단, $i=\\sqrt{-1}$) [3.8점]",
    "choices": [
      "$17$",
      "$15$",
      "$13$",
      "$9$",
      "$7$"
    ],
    "answer": "①",
    "solution": "근과 계수의 관계에 의해 $(2-3i)+(2+3i)=4=-a \\implies a=-4$,\n$(2-3i)(2+3i)=4+9=13=b$이다.\n따라서 $b-a=13-(-4)=17$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 복소수 근과 계수의 관계 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "합과 곱 계산만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 켤레복소수를 근으로 하는 이차방정식의 계수를 근과 계수의 관계로 구해 차를 계산하는 문항이다.",
    "primaryMethod": "두 근의 합 $4=-a$, 곱 $13=b$를 구해 $b-a$를 계산한다.",
    "decisiveStep": "$a=-4$, $b=13$이므로 $b-a=13-(-4)=17$이다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근으로 방정식 구성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_TRANSFORMED_ROOT",
      "why": "두 근의 합 $4=-a$, 곱 $13=b$를 구해 $b-a$를 계산한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "20_금당고_1학기_중간_고1_유사2_Q05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "두 수 $2-3i$, $2+3i$를 근으로 하는",
            "evidenceType": "IMPLIED",
            "justification": "두 켤레복소수 근이 주어짐"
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
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계에 의해",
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
    "hold": ""
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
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
    "category": "이차방정식과 이차함수 > 그래프와 근",
    "tags": [
      "이차방정식과 이차함수",
      "그래프와 근",
      "x축과의 교점"
    ],
    "content": "이차함수 $y=x^2-6x+k+2$의 그래프가 $x$축과 서로 다른 두 점에서 만나도록 하는 자연수 $k$의 개수는? [3.8점]",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "②",
    "solution": "이차방정식 $x^2-6x+k+2=0$이 서로 다른 두 실근을 가져야 하므로\n판별식 $\\dfrac{D}{4}=(-3)^2-(k+2)=7-k>0 \\implies k<7$이다.\n따라서 자연수 $k$는 $1, 2, 3, 4, 5, 6$의 $6$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수와 $x$축의 교점 조건 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 부등식 풀이로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수가 $x$축과 서로 다른 두 점에서 만나도록 하는 자연수 상수의 개수를 세는 문항이다.",
    "primaryMethod": "판별식 $D/4=9-(k+2)>0$을 풀어 자연수 $k$의 개수를 센다.",
    "decisiveStep": "$k<7$을 만족하는 자연수 $k$는 $1, 2, 3, 4, 5, 6$의 $6$개이다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "그래프와 근",
      "l4": "x축과의 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY",
      "why": "판별식 $D/4=9-(k+2)>0$을 풀어 자연수 $k$의 개수를 센다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_DISTINCT_REAL_ROOTS",
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "20_금당고_1학기_중간_고1_유사2_Q06",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2-6x+k+2$의 그래프가"
          }
        ],
        "goal": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "자연수 $k$의 개수는?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $\\dfrac{D}{4}=(-3)^2-(k+2)=7-k>0",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "교점",
            "src": "stem",
            "quote": "$x$축과 서로 다른 두 점에서 만나도록 하는",
            "evidenceType": "IMPLIED",
            "justification": "x축과의 두 교점 조건을 판별식 D>0으로 해석함"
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
    "rpmPrimaryRecordId": "H1-RPM-033"
  },
  {
    "id": 7,
    "problemTypeKey": "PT_H1_FACTOR_THEOREM",
    "templateKey": "TPL_H1_FACTOR_THEOREM_FACTOR",
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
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
    "category": "항등식과 나머지정리 > 인수정리",
    "tags": [
      "항등식과 나머지정리",
      "인수정리",
      "인수 판정"
    ],
    "content": "$x$에 대한 다항식 $2x^4-5x^3-5x^2+5x+3$의 인수가 아닌 것은? [3.8점]",
    "choices": [
      "$x-1$",
      "$x+1$",
      "$2x+1$",
      "$2x-1$",
      "$x-3$"
    ],
    "answer": "④",
    "solution": "$P(x)=2x^4-5x^3-5x^2+5x+3$이라 하면 $P(1)=0$, $P(-1)=0$이다.\n조립제법으로 인수분해하면\n$P(x)=(x-1)(x+1)(2x^2-5x-3)=(x-1)(x+1)(2x+1)(x-3)$이다.\n따라서 인수가 아닌 것은 $2x-1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "고차다항식의 인수정리·인수분해 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "조립제법 인수분해로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사차다항식을 인수정리와 조립제법으로 인수분해해 인수가 아닌 일차식을 판별하는 문항이다.",
    "primaryMethod": "$x=1, -1$을 대입해 인수를 찾고 조립제법으로 나머지 이차식을 분해한다.",
    "decisiveStep": "$(x-1)(x+1)(2x+1)(x-3)$이므로 $2x-1$은 인수가 아니다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "인수정리",
      "l4": "인수 판정"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "$x=1, -1$을 대입해 인수를 찾고 조립제법으로 나머지 이차식을 분해한다."
    },
    "crossConceptKeys": [
      "CC_FACTORIZATION",
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "20_금당고_1학기_중간_고1_유사2_Q07",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "$x$에 대한 다항식 $2x^4-5x^3-5x^2+5x+3$의"
          }
        ],
        "goal": [
          {
            "term": "인수",
            "src": "stem",
            "quote": "인수가 아닌 것은?"
          }
        ],
        "method": [
          {
            "term": "조립제법",
            "src": "solution",
            "quote": "조립제법으로 인수분해하면",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "인수정리",
            "src": "solution",
            "quote": "$P(1)=0$, $P(-1)=0$이다.",
            "evidenceType": "IMPLIED",
            "justification": "수치 대입으로 일차 인수 x-1, x+1을 찾음"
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
    "content": "$0\\le x\\le 4$일 때, 이차함수 $y=x^2-6x+11$의 최댓값과 최솟값의 합은? [3.8점]",
    "choices": [
      "$9$",
      "$10$",
      "$11$",
      "$12$",
      "$13$"
    ],
    "answer": "⑤",
    "solution": "$y=x^2-6x+11=(x-3)^2+2$이고 대칭축 $x=3$이 구간 $0\\le x\\le 4$에 포함된다.\n따라서 $x=3$일 때 최솟값 $2$, 축에서 가장 먼 $x=0$일 때 최댓값 $11$을 갖는다.\n그러므로 최댓값과 최솟값의 합은 $11+2=13$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제한 구간 이차함수의 최대·최소 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "표준형 정리와 경계 비교로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제한된 구간에서 아래로 볼록한 이차함수의 최댓값과 최솟값의 합을 구하는 기본 문항이다.",
    "primaryMethod": "$y=(x-3)^2+2$에서 꼭짓점 $x=3$과 가장 먼 경계 $x=0$의 값을 비교한다.",
    "decisiveStep": "최솟값 $2$, 최댓값 $11$이므로 합은 $13$이다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "$y=(x-3)^2+2$에서 꼭짓점 $x=3$과 가장 먼 경계 $x=0$의 값을 비교한다."
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "20_금당고_1학기_중간_고1_유사2_Q08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2-6x+11$의"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "최댓값과 최솟값의 합은?"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "$y=x^2-6x+11=(x-3)^2+2$이고",
            "evidenceType": "IMPLIED",
            "justification": "표준형으로 변형해 꼭짓점과 양 끝점을 비교함"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "$0\\le x\\le 4$일 때,"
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
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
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
      "주기성"
    ],
    "content": "복소수 $z=\\dfrac{1-i}{1+i}$에 대하여 $f(n)=z^n$이라 하자. $f(1)+f(2)+f(3)+\\cdots+f(n)=-1$을 만족시키는 $100$ 이하의 자연수 $n$의 개수는? (단, $i=\\sqrt{-1}$) [3.8점]",
    "choices": [
      "$21$",
      "$22$",
      "$23$",
      "$24$",
      "$25$"
    ],
    "answer": "⑤",
    "solution": "$z=\\dfrac{(1-i)^2}{(1+i)(1-i)}=-i$이므로 $f(1)=-i$, $f(2)=-1$, $f(3)=i$, $f(4)=1$이고 주기는 $4$이다.\n연속한 $4$개 항의 합이 $0$이므로 $S_n=f(1)+f(2)+\\cdots+f(n)$은 $n$을 $4$로 나눈 나머지에 따라\n$n=4k+1 \\implies S_n=-i$, $n=4k+2 \\implies S_n=-1-i$,\n$n=4k+3 \\implies S_n=-1$, $n=4k \\implies S_n=0$이다.\n따라서 $S_n=-1$이 되려면 $n=4k+3$ ($k\\ge 0$인 정수)이어야 하므로 $100$ 이하의 자연수 $n$은 $3, 7, 11, \\cdots, 99$의 $25$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 주기성과 누적합 조건을 결합한 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "4주기 나머지 분류로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복소수 $z=-i$의 $4$주기 성질을 이용해 $f(1)+\\cdots+f(n)=-1$이 되는 $100$ 이하 자연수의 개수를 세는 문항이다.",
    "primaryMethod": "$z=-i$를 구한 뒤 $n$을 $4$로 나눈 나머지에 따라 누적합의 값을 분류한다.",
    "decisiveStep": "$n\\equiv 3\\pmod 4$일 때만 합이 $-1$이 되므로 $3, 7, \\dots, 99$의 $25$개이다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "주기성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
      "templateKey": "TPL_H1_COMPLEX_I_PERIOD",
      "why": "$z=-i$를 구한 뒤 $n$을 $4$로 나눈 나머지에 따라 누적합의 값을 분류한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_EXACT_INT_COUNT",
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "20_금당고_1학기_중간_고1_유사2_Q09",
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
            "term": "자연수",
            "src": "stem",
            "quote": "$100$ 이하의 자연수 $n$의 개수는?"
          }
        ],
        "method": [
          {
            "term": "주기",
            "src": "solution",
            "quote": "이고 주기는 $4$이다.",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "켤레복소수",
            "src": "solution",
            "quote": "$z=\\dfrac{(1-i)^2}{(1+i)(1-i)}=-i$이므로",
            "evidenceType": "IMPLIED",
            "justification": "분모의 켤레복소수를 곱해 z=-i로 정리함"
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
    "rpmPrimaryRecordId": "H1-RPM-025"
  },
  {
    "id": 10,
    "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
    "templateKey": "TPL_H1_REMAINDER_NESTED_DIVISION",
    "rpmPrimaryRecordId": "H1-RPM-010",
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
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": "H15-SA-02-REMAINDER_FACTOR",
    "category": "항등식과 나머지정리 > 나머지정리",
    "tags": [
      "항등식과 나머지정리",
      "나머지정리",
      "일차식으로 나눈 나머지"
    ],
    "content": "다항식 $P(x)=x^4-3x^2+2x+a$를 $x-2$로 나누었을 때의 몫이 $Q(x)$, 나머지가 $12$이다. $Q(x)$를 $x-a$로 나누었을 때의 나머지는? (단, $a$는 상수이다.) [4점]",
    "choices": [
      "$104$",
      "$100$",
      "$96$",
      "$92$",
      "$88$"
    ],
    "answer": "①",
    "solution": "나머지정리에 의해 $P(2)=16-12+4+a=8+a=12 \\implies a=4$이다.\n$x-2$에 대해 조립제법을 시행하면 $x^4-3x^2+2x+4=(x-2)(x^3+2x^2+x+4)+12$이므로\n$Q(x)=x^3+2x^2+x+4$이다.\n따라서 $Q(x)$를 $x-4$로 나눈 나머지는 $Q(4)=4^3+2\\cdot 4^2+4+4=64+32+8=104$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "나머지정리와 조립제법을 연속 적용하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "조립제법과 함숫값 계산으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "나머지정리로 미정계수를 먼저 구한 뒤 몫 $Q(x)$를 구해 다시 나머지정리를 적용하는 문항이다.",
    "primaryMethod": "$P(2)=12$로 $a=4$를 구하고, 조립제법으로 $Q(x)$를 구해 $Q(4)$를 계산한다.",
    "decisiveStep": "$Q(x)=x^3+2x^2+x+4$를 얻어 $Q(4)=64+32+4+4=104$를 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "일차식으로 나눈 나머지"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "$P(2)=12$로 $a=4$를 구하고, 조립제법으로 $Q(x)$를 구해 $Q(4)$를 계산한다."
    },
    "crossConceptKeys": [
      "CC_FACTORIZATION",
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "20_금당고_1학기_중간_고1_유사2_Q10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $P(x)=x^4-3x^2+2x+a$를 $x-2$로"
          }
        ],
        "goal": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "$Q(x)$를 $x-a$로 나누었을 때의 나머지는?"
          }
        ],
        "method": [
          {
            "term": "나머지정리",
            "src": "solution",
            "quote": "나머지정리에 의해 $P(2)=16-12+4+a=8+a=12",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "조립제법",
            "src": "solution",
            "quote": "조립제법을 시행하면",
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
      "복소수 조건"
    ],
    "content": "$0$이 아닌 세 실수 $x$, $y$, $z$가 $\\sqrt{x}\\sqrt{y}=-\\sqrt{xy}$, $\\dfrac{\\sqrt{z}}{\\sqrt{x}}=-\\sqrt{\\dfrac{z}{x}}$, $x<y$를 만족시킬 때, $|x-y|-|y-z|+\\sqrt{(x-y-z)^2}$을 간단히 하면? [4점] (단, $a>0$일 때 $\\sqrt{-a}=i\\sqrt a$이다.)",
    "choices": [
      "$2x-3y$",
      "$-2x+y$",
      "$y$",
      "$-2x+3y-2z$",
      "$-2x+3y$"
    ],
    "answer": "⑤",
    "solution": "먼저 $\\sqrt x\\sqrt y=-\\sqrt{xy}$에서 $x,y$의 부호를 확인한다.\n둘 다 양수이면 왼쪽은 양수, 오른쪽은 음수이므로 성립하지 않는다.\n부호가 다르면 왼쪽은 $i\\sqrt{|xy|}$, 오른쪽은 $-i\\sqrt{|xy|}$이므로 성립하지 않는다.\n둘 다 음수이면 $\\sqrt x\\sqrt y=i^2\\sqrt{-x}\\sqrt{-y}=-\\sqrt{xy}$이므로 성립한다.\n따라서 $x<0$, $y<0$이다.\n\n이제 $\\sqrt z/\\sqrt x=-\\sqrt{z/x}$를 살펴본다.\n$z<0$이면 두 순허수의 몫인 왼쪽은 양의 실수이고 오른쪽은 음의 실수이므로 성립하지 않는다.\n$z>0$이면\n$\\dfrac{\\sqrt z}{\\sqrt x}=\\dfrac{\\sqrt z}{i\\sqrt{-x}}=-i\\sqrt{\\dfrac z{-x}}=-\\sqrt{\\dfrac zx}$이므로 성립한다.\n따라서 $z>0$이다.\n주어진 $x<y$와 합치면 $x<y<0<z$이다.\n그러므로 $x-y<0$, $y-z<0$, $x-y-z<0$이다.\n구하는 식은\n$(y-x)-(z-y)+(-x+y+z)=-2x+3y$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "음수의 제곱근 부호 조건과 절댓값 정리 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "부호 판정만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수의 제곱근 곱·나눗셈 조건으로부터 세 실수의 부호를 판정해 절댓값과 제곱근 식을 간단히 하는 문항이다.",
    "primaryMethod": "$x<y<0<z$ 부호를 판별한 뒤 $x-y<0$, $y-z<0$, $x-y-z<0$을 적용한다.",
    "decisiveStep": "$(y-x)-(z-y)+(-x+y+z)=-2x+3y$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "복소수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
      "templateKey": "TPL_H1_COMPLEX_REAL_IMAG_CONSTRAINT",
      "why": "$x<y<0<z$ 부호를 판별한 뒤 $x-y<0$, $y-z<0$, $x-y-z<0$을 적용한다."
    },
    "crossConceptKeys": [
      "CC_VARIABLE_SIGN"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "20_금당고_1학기_중간_고1_유사2_Q11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "$0$이 아닌 세 실수 $x$, $y$, $z$가"
          }
        ],
        "goal": [
          {
            "term": "다항식",
            "src": "solution",
            "quote": "=y-x-z+y-x+y+z=-2x+3y$이다.",
            "evidenceType": "IMPLIED",
            "justification": "절댓값과 제곱근을 벗겨 일차식으로 정리함"
          }
        ],
        "method": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "$x<0$, $y<0$이고,",
            "evidenceType": "IMPLIED",
            "justification": "음수의 제곱근 성질로부터 x, y, z의 부호를 판별함"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "solution",
            "quote": "$x<y<0<z$이므로",
            "evidenceType": "IMPLIED",
            "justification": "x<y와 부호 조건을 결합해 대소 관계를 확정함"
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
    "rpmPrimaryRecordId": "H1-RPM-026"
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
    "standardUnitKey": "H15-SA-03",
    "subUnitKey": "H15-SA-03-FACTORIZATION",
    "conceptClusterKey": "H15-SA-03-FACTORIZATION",
    "category": "인수분해 > 인수분해 공식",
    "tags": [
      "인수분해",
      "인수분해 공식",
      "합과 차"
    ],
    "content": "한 변의 길이가 $a+2$인 정육면체 모양의 큐브에서 한 변의 길이가 $a$인 정육면체 모양의 큐브를 제거하였다. 남아 있는 입체도형의 부피가 $k(3a^2+6a+4)$일 때, 상수 $k$의 값은? (단, $a>0$) [4점]",
    "choices": [
      "$1$",
      "$\\dfrac{3}{2}$",
      "$2$",
      "$3$",
      "$6$"
    ],
    "answer": "③",
    "solution": "남아 있는 입체도형의 부피는 $(a+2)^3-a^3$이다.\n세제곱의 차 공식으로 인수분해하면\n$(a+2)^3-a^3=\\{(a+2)-a\\}\\{(a+2)^2+(a+2)a+a^2\\}=2(3a^2+6a+4)$이다.\n따라서 $k=2$이다.",
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "세제곱의 차 인수분해 공식으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 정육면체의 부피 차를 인수분해 공식으로 정리해 상수 배수를 구하는 문항이다.",
    "primaryMethod": "$(a+2)^3-a^3$을 세제곱의 차 공식으로 인수분해한다.",
    "decisiveStep": "$(a+2-a)\\{(a+2)^2+a(a+2)+a^2\\}=2(3a^2+6a+4)$에서 $k=2$를 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "합과 차"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
      "why": "$(a+2)^3-a^3$을 세제곱의 차 공식으로 인수분해한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "20_금당고_1학기_중간_고1_유사2_Q12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "차",
            "src": "solution",
            "quote": "남아 있는 입체도형의 부피는 $(a+2)^3-a^3$이다.",
            "evidenceType": "IMPLIED",
            "justification": "큰 정육면체 부피에서 작은 정육면체 부피를 뺌"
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
            "term": "인수분해",
            "src": "solution",
            "quote": "세제곱의 차 공식으로 인수분해하면",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "=2(3a^2+6a+4)$이다.",
            "evidenceType": "IMPLIED",
            "justification": "인수분해 후 이차 인수를 전개해 계수를 비교함"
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
    "rpmPrimaryRecordId": "H1-RPM-016"
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "stack",
    "wide": true,
    "variationType": "ADVANCED",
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
    "content": "이차함수 $f(x)$의 한 실근은 $18$이고 모든 실수 $x$에 대하여 $f(x)\\ge f(5)$이다. 다음 <보기>에서 옳은 것만을 있는 대로 고른 것은? [4점]\n<보기>\nㄱ. 방정식 $f(x)=0$의 다른 한 실근은 $-8$이다.\nㄴ. $f(4)<f(7)<f(2)$\nㄷ. $f(0)=k$라 할 때, $x$에 대한 방정식 $f(x)=kx$의 두 근의 합은 $134$이다.",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "③",
    "solution": "모든 실수 $x$에 대하여 $f(x)\\ge f(5)$이므로 $f(x)$는 아래로 볼록($a>0$)하고 대칭축은 $x=5$이다.\nㄱ. 한 실근이 $18$이고 축 $x=5$에 대해 대칭이므로 다른 한 실근은 $2\\cdot 5-18=-8$이다. (참)\nㄴ. 아래로 볼록하므로 축 $x=5$에서 멀어질수록 함숫값이 크다. $|4-5|=1<|7-5|=2<|2-5|=3$이므로 $f(4)<f(7)<f(2)$이다. (참)\nㄷ. $f(x)=a(x+8)(x-18)=a(x^2-10x-144)$이므로 $k=f(0)=-144a$이다.\n$f(x)=kx \\implies a(x^2-10x-144)=-144ax \\implies x^2+134x-144=0$ ($a\\ne 0$)이므로 두 근의 합은 $-134$이다. (거짓)\n따라서 옳은 것은 ㄱ, ㄴ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수의 대칭성과 근의 성질을 판별하는 합답형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대칭축 분석과 근과 계수의 관계로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수의 최솟값 위치와 한 실근으로부터 대칭성과 함숫값 대소, 방정식 두 근의 합을 모두 판별하는 문항이다.",
    "primaryMethod": "$f(x)\\ge f(5)$에서 대칭축이 $x=5$이고 아래로 볼록함을 파악한 뒤 $f(x)=a(x+8)(x-18)$을 세운다.",
    "decisiveStep": "ㄱ, ㄴ은 참이고 ㄷ에서 $f(x)=kx$의 두 근의 합은 $-134$이므로 ㄷ은 거짓이다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "그래프와 근",
      "l4": "x축과의 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY",
      "why": "$f(x)\\ge f(5)$에서 대칭축이 $x=5$이고 아래로 볼록함을 파악한 뒤 $f(x)=a(x+8)(x-18)$을 세운다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_REAL_ROOTS",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "20_금당고_1학기_중간_고1_유사2_Q13",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $f(x)$의 한 실근은 $18$이고"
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
            "term": "대칭성",
            "src": "solution",
            "quote": "축 $x=5$에 대해 대칭이므로",
            "evidenceType": "IMPLIED",
            "justification": "f(x)>=f(5)로부터 대칭축 x=5를 도출해 근과 대소를 판별함"
          }
        ],
        "condition": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "이므로 두 근의 합은 $-134$이다.",
            "evidenceType": "IMPLIED",
            "justification": "f(x)=kx 방정식에서 근과 계수의 관계를 적용함"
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
    "rpmPrimaryRecordId": "H1-RPM-033"
  },
  {
    "id": 14,
    "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
    "templateKey": "TPL_H1_REMAINDER_COMPOSITE_DIVISOR",
    "rpmPrimaryRecordId": "H1-RPM-010",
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
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": "H15-SA-02-REMAINDER_FACTOR",
    "category": "항등식과 나머지정리 > 나머지정리",
    "tags": [
      "항등식과 나머지정리",
      "나머지정리",
      "일차식으로 나눈 나머지"
    ],
    "content": "$x$에 대한 삼차다항식 $P(x)=(ax+2)(x^2-x-b)+4$에 대하여 $P(x+1)$을 $x^2-1$로 나누었을 때의 나머지가 $4$일 때, $|10a+b|$의 값은? (단, $a$, $b$는 상수이다.) [4점]",
    "choices": [
      "$4$",
      "$6$",
      "$8$",
      "$10$",
      "$12$"
    ],
    "answer": "④",
    "solution": "$P(x+1)=(x^2-1)Q(x)+4$에 $x=1$, $x=-1$을 대입하면 $P(2)=4$, $P(0)=4$이다.\n$P(0)=2(-b)+4=4 \\implies b=0$이다.\n$P(2)=(2a+2)(4-2-0)+4=4a+8=4 \\implies a=-1$이다.\n따라서 $|10a+b|=|-10+0|=10$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "합성식 나머지정리와 미정계수 결정 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수치 대입만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동된 다항식 $P(x+1)$을 $x^2-1$로 나눈 나머지 조건으로 두 함숫값을 얻어 미정계수를 구하는 문항이다.",
    "primaryMethod": "$x=1, -1$을 대입해 $P(2)=4$, $P(0)=4$를 구한 뒤 $P(x)$ 식에 대입한다.",
    "decisiveStep": "$b=0$, $a=-1$을 구해 $|10a+b|=|-10|=10$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "일차식으로 나눈 나머지"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "$x=1, -1$을 대입해 $P(2)=4$, $P(0)=4$를 구한 뒤 $P(x)$ 식에 대입한다."
    },
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER",
      "CC_VARIABLE_SIGN"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "20_금당고_1학기_중간_고1_유사2_Q14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "$x$에 대한 삼차다항식 $P(x)=(ax+2)(x^2-x-b)+4$에 대하여"
          }
        ],
        "goal": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "$|10a+b|$의 값은?"
          }
        ],
        "method": [
          {
            "term": "나머지정리",
            "src": "solution",
            "quote": "$P(x+1)=(x^2-1)Q(x)+4$에 $x=1$, $x=-1$을 대입하면",
            "evidenceType": "IMPLIED",
            "justification": "x^2-1의 두 근을 대입해 P(2)와 P(0) 값을 구함"
          }
        ],
        "condition": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "나누었을 때의 나머지가 $4$일 때,"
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
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_VIETA_TRANSFORMED_ROOT",
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "stack",
    "wide": true,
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
    "content": "이차방정식 $x^2-6x+2=0$의 두 실근을 $\\alpha$, $\\beta$ ($\\alpha<\\beta$)라 하자. $\\overline{AB}=\\alpha$, $\\overline{BC}=\\beta$인 직각삼각형 $ABC$ ($\\angle B=90^\\circ$)에 내접하는 정사각형의 한 변의 길이와 넓이를 두 근으로 하는 이차방정식이 $27x^2+mx+n=0$일 때, $|m+n|$의 값은? (단, 정사각형의 두 변은 선분 $AB$와 선분 $BC$ 위에 있다.) [4.2점]",
    "choices": [
      "$7$",
      "$8$",
      "$9$",
      "$10$",
      "$11$"
    ],
    "answer": "⑤",
    "solution": "근과 계수의 관계에서 $\\alpha+\\beta=6$, $\\alpha\\beta=2$이다.\n내접하는 정사각형의 한 변의 길이를 $s$라 하면 닮음비에 의해 $(\\alpha-s):s=\\alpha:\\beta \\implies \\alpha s=\\alpha\\beta-\\beta s \\implies s=\\dfrac{\\alpha\\beta}{\\alpha+\\beta}=\\dfrac{2}{6}=\\dfrac{1}{3}$이다.\n따라서 정사각형의 한 변의 길이는 $\\dfrac{1}{3}$, 넓이는 $\\left(\\dfrac{1}{3}\\right)^2=\\dfrac{1}{9}$이다.\n두 근의 합은 $\\dfrac{1}{3}+\\dfrac{1}{9}=\\dfrac{4}{9}$, 곱은 $\\dfrac{1}{3}\\cdot\\dfrac{1}{9}=\\dfrac{1}{27}$이므로\n$27x^2+mx+n=0$에서 $-\\dfrac{m}{27}=\\dfrac{4}{9} \\implies m=-12$, $\\dfrac{n}{27}=\\dfrac{1}{27} \\implies n=1$이다.\n그러므로 $|m+n|=|-12+1|=11$이다.",
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "삼각형 닮음과 근과 계수의 관계로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직각삼각형에 내접하는 정사각형의 한 변의 길이를 닮음으로 구하고, 그 길이와 넓이를 두 근으로 하는 이차방정식을 세우는 문항이다.",
    "primaryMethod": "닮음비로 한 변의 길이 $s=\\dfrac{\\alpha\\beta}{\\alpha+\\beta}=\\dfrac{1}{3}$을 구한 뒤 $s$와 $s^2$의 합·곱으로 방정식을 세운다.",
    "decisiveStep": "$27x^2-12x+1=0$에서 $m=-12$, $n=1$을 구해 $|m+n|=11$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근으로 방정식 구성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_TRANSFORMED_ROOT",
      "why": "닮음비로 한 변의 길이 $s=\\dfrac{\\alpha\\beta}{\\alpha+\\beta}=\\dfrac{1}{3}$을 구한 뒤 $s$와 $s^2$의 합·곱으로 방정식을 세운다."
    },
    "crossConceptKeys": [
      "CC_VARIABLE_SIGN",
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA",
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_REAL_ROOTS"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "questionUid": "20_금당고_1학기_중간_고1_유사2_Q15",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "직각삼각형",
            "src": "stem",
            "quote": "직각삼각형 $ABC$ ($\\angle B=90^\\circ$)에 내접하는"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$|m+n|$의 값은?"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계에서 $\\alpha+\\beta=6$, $\\alpha\\beta=2$이다.",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "비",
            "src": "solution",
            "quote": "닮음비에 의해",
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
    "id": 16,
    "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
    "templateKey": "TPL_H1_REMAINDER_NESTED_DIVISION",
    "rpmPrimaryRecordId": "H1-RPM-010",
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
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
    "category": "항등식과 나머지정리 > 나머지정리",
    "tags": [
      "항등식과 나머지정리",
      "나머지정리",
      "고차식 조건"
    ],
    "content": "삼차다항식 $f(x)$는 $x^2-9$로 나누어떨어지고, $f(x^3+1)$을 $x^2-1$로 나누었을 때의 나머지는 $-8x-17$이다. $f(4)$의 값은? [3.5점]",
    "choices": [
      "$54$",
      "$63$",
      "$72$",
      "$81$",
      "$90$"
    ],
    "answer": "②",
    "solution": "$f(x)=(x^2-9)(ax+b)$ ($a\\ne 0$)라 하자.\n$f(x^3+1)=(x^2-1)Q(x)-8x-17$에 $x=1$, $x=-1$을 각각 대입하면\n$f(2)=-25$, $f(0)=-9$이다.\n$f(0)=-9b=-9 \\implies b=1$이고, $f(2)=(4-9)(2a+1)=-25 \\implies 2a+1=5 \\implies a=2$이다.\n따라서 $f(x)=(x^2-9)(2x+1)$이므로 $f(4)=(16-9)(8+1)=7\\cdot 9=63$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "인수정리와 합성식 나머지정리 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수치 대입과 미정계수 결정으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차다항식의 인수정리 조건과 합성식 $f(x^3+1)$의 나머지정리를 결합해 다항식을 결정하는 문항이다.",
    "primaryMethod": "$f(x)=(x^2-9)(ax+b)$로 놓고 $f(x^3+1)$에 $x=1, -1$을 대입해 $f(2)=-25$, $f(0)=-9$를 얻는다.",
    "decisiveStep": "$b=1$, $a=2$를 구해 $f(4)=(16-9)(8+1)=63$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "고차식 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "$f(x)=(x^2-9)(ax+b)$로 놓고 $f(x^3+1)$에 $x=1, -1$을 대입해 $f(2)=-25$, $f(0)=-9$를 얻는다."
    },
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "20_금당고_1학기_중간_고1_유사2_Q16",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "삼차다항식 $f(x)$는 $x^2-9$로 나누어떨어지고,"
          }
        ],
        "goal": [
          {
            "term": "함숫값",
            "src": "stem",
            "quote": "$f(4)$의 값은?"
          }
        ],
        "method": [
          {
            "term": "나머지정리",
            "src": "solution",
            "quote": "$x=1$, $x=-1$을 각각 대입하면",
            "evidenceType": "IMPLIED",
            "justification": "x^2-1의 두 근을 대입해 f(2)와 f(0)의 값을 구함"
          }
        ],
        "condition": [
          {
            "term": "인수",
            "src": "solution",
            "quote": "$f(x)=(x^2-9)(ax+b)$",
            "evidenceType": "IMPLIED",
            "justification": "x^2-9로 나누어떨어짐을 이용해 f(x)의 식을 세움"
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
    "content": "연립방정식 $\\begin{cases}x+y=6\\\\x^2+y^2=a+2\\end{cases}$의 해가 오직 한 쌍 $x=b$, $y=c$뿐일 때, $a+b+c$의 값은? (단, $a$는 상수이다.) [4.3점]",
    "choices": [
      "$22$",
      "$20$",
      "$18$",
      "$16$",
      "$14$"
    ],
    "answer": "①",
    "solution": "$y=6-x$를 $x^2+y^2=a+2$에 대입하면 $x^2+(6-x)^2=a+2 \\implies 2x^2-12x+34-a=0$이다.\n오직 한 쌍의 해를 가지므로 이 이차방정식이 중근을 가져야 한다.\n판별식 $\\dfrac{D}{4}=(-6)^2-2(34-a)=2a-32=0 \\implies a=16$이다.\n$a=16$을 대입하면 $2(x-3)^2=0$에서 $b=x=3$, $c=y=6-3=3$이다.\n따라서 $a+b+c=16+3+3=22$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연립이차방정식의 중근 조건 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대입 소거와 판별식으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차식과 이차식의 연립방정식이 오직 한 쌍의 해를 가질 조건으로 상수와 해를 구하는 문항이다.",
    "primaryMethod": "$y=6-x$를 $x^2+y^2=a+2$에 대입한 이차방정식의 판별식 $D/4=0$을 푼다.",
    "decisiveStep": "$2x^2-12x+34-a=0$의 판별식 $36-2(34-a)=0$에서 $a=16$, $b=c=3$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "연립방정식",
      "l4": "이차식이 포함된 연립방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_SYSTEM_EQUATION",
      "templateKey": "TPL_H1_SYSTEM_DIRECT",
      "why": "$y=6-x$를 $x^2+y^2=a+2$에 대입한 이차방정식의 판별식 $D/4=0$을 푼다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_DOUBLE_ROOT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "20_금당고_1학기_중간_고1_유사2_Q17",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "연립방정식",
            "src": "stem",
            "quote": "연립방정식 $\\begin{cases}x+y=6\\\\x^2+y^2=a+2\\end{cases}$의 해가"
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
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $\\dfrac{D}{4}=(-6)^2-2(34-a)=2a-32=0",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "중근",
            "src": "solution",
            "quote": "이 이차방정식이 중근을 가져야 한다.",
            "evidenceType": "NAMED"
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
    "rpmPrimaryRecordId": "H1-RPM-041"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 5.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "ADVANCED",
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
    "content": "$x$에 대한 등식 $(x^3-2x^2+x)^4=a_0+a_1x+a_2x^2+\\cdots+a_{12}x^{12}$이 모든 실수 $x$에 대하여 성립할 때, $a_4+a_6+a_8+a_{10}+a_{12}$의 값은? (단, $a_0$, $a_1$, $\\cdots$, $a_{12}$는 상수이다.) [5.1점]",
    "choices": [
      "$32$",
      "$64$",
      "$96$",
      "$128$",
      "$256$"
    ],
    "answer": "④",
    "solution": "$(x^3-2x^2+x)^4=x^4(x-1)^8$이므로 $x^3$ 이하의 항이 존재하지 않아 $a_0=a_1=a_2=a_3=0$이다.\n양변에 $x=1$을 대입하면 $0=a_4+a_5+a_6+\\cdots+a_{12}$이고,\n$x=-1$을 대입하면 $(-1-2-1)^4=(-4)^4=256=a_4-a_5+a_6-\\cdots+a_{12}$이다.\n두 식을 변끼리 더하면 $2(a_4+a_6+a_8+a_{10}+a_{12})=256$이므로 구하는 값은 $128$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "항등식 수치대입법과 최저차수 판별 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수 분리와 x=1, -1 대입으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다항식 거듭제곱 전개식에서 최저차항 차수를 먼저 판정한 뒤 수치대입법으로 짝수차 계수 합을 구하는 문항이다.",
    "primaryMethod": "$x^4$ 인수로 $a_0=a_1=a_2=a_3=0$임을 밝히고 $x=1$, $x=-1$을 대입해 짝수차 계수 합만 남긴다.",
    "decisiveStep": "$x=1$일 때 $0$, $x=-1$일 때 $256$이므로 $a_4+a_6+a_8+a_{10}+a_{12}=\\dfrac{0+256}{2}=128$이다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "항등식",
      "l4": "수치대입법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
      "templateKey": "TPL_H1_IDENTITY_SPECIAL_VALUE",
      "why": "$x^4$ 인수로 $a_0=a_1=a_2=a_3=0$임을 밝히고 $x=1$, $x=-1$을 대입해 짝수차 계수 합만 남긴다."
    },
    "crossConceptKeys": [
      "CC_REMAINDER_THEOREM"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "20_금당고_1학기_중간_고1_유사2_Q18",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "항등식",
            "src": "stem",
            "quote": "모든 실수 $x$에 대하여 성립할 때,",
            "evidenceType": "IMPLIED",
            "justification": "모든 실수 x에 성립하는 항등식 조건이 주어짐"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$a_4+a_6+a_8+a_{10}+a_{12}$의 값은?"
          }
        ],
        "method": [
          {
            "term": "수치대입법",
            "src": "solution",
            "quote": "양변에 $x=1$을 대입하면",
            "evidenceType": "IMPLIED",
            "justification": "x=1과 x=-1을 대입한 두 식을 더해 짝수차 계수 합을 구함"
          }
        ],
        "condition": [
          {
            "term": "인수",
            "src": "solution",
            "quote": "=x^4(x-1)^8$이므로",
            "evidenceType": "IMPLIED",
            "justification": "x^4 인수를 묶어내 a_0=a_2=0임을 확인함"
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
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 5.2,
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
    "content": "한 개당 $1500$원의 이익을 남기고 팔면 하루에 $20$개를 팔 수 있는 쿠키가 있다. 한 개당 이익금을 $100$원씩 줄일 때마다 하루 판매량이 $4$개씩 늘어난다고 할 때, 하루의 총 이익금이 최대일 때 하루에 팔리는 쿠키의 개수는? [5.2점]",
    "choices": [
      "$36$개",
      "$40$개",
      "$44$개",
      "$48$개",
      "$52$개"
    ],
    "answer": "②",
    "solution": "한 개당 이익금을 $100x$원 줄이면 하루 판매량은 $(20+4x)$개이다.\n하루의 총 이익금을 $P(x)$라 하면\n$P(x)=(1500-100x)(20+4x)=400(15-x)(5+x)=-400(x^2-10x-75)=-400(x-5)^2+40000$이다.\n따라서 $x=5$일 때 총 이익금이 최대이고, 이때 하루에 팔리는 쿠키의 개수는 $20+4\\cdot 5=40$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수의 최댓값을 활용한 실생활 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 작성과 완전제곱식 정리로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이익금 인하 횟수를 변수로 두고 총 이익금을 이차함수로 모델링해 최대 이익 시점의 판매량을 구하는 문항이다.",
    "primaryMethod": "$100x$원 인하 시 판매량 $20+4x$개로 총 이익금 $400(15-x)(5+x)$를 세운다.",
    "decisiveStep": "$P(x)=-400(x-5)^2+40000$에서 $x=5$일 때 최대이므로 판매량은 $20+20=40$개이다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "조건식 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_MODEL",
      "why": "$100x$원 인하 시 판매량 $20+4x$개로 총 이익금 $400(15-x)(5+x)$를 세운다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "20_금당고_1학기_중간_고1_유사2_Q19",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "solution",
            "quote": "=-400(x-5)^2+40000$이다.",
            "evidenceType": "IMPLIED",
            "justification": "총 이익금을 x에 대한 이차함수로 나타냄"
          }
        ],
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "총 이익금이 최대일 때"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "=-400(x-5)^2+40000$이다.",
            "evidenceType": "IMPLIED",
            "justification": "완전제곱식으로 변형해 최대 이익 시점 x=5를 구함"
          }
        ],
        "condition": [
          {
            "term": "곱",
            "src": "solution",
            "quote": "$P(x)=(1500-100x)(20+4x)",
            "evidenceType": "IMPLIED",
            "justification": "개당 이익금과 판매량의 곱으로 총 이익금을 세움"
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
    "id": 20,
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_VIETA_TRANSFORMED_ROOT",
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 5,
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
    "content": "이차방정식 $x^2-3x+1=0$의 두 근을 $\\alpha$, $\\beta$라 할 때, 다음 조건을 만족시키는 이차식 $f(x)$에 대하여 방정식 $f(x)=0$의 두 근을 $p$, $q$라 하자. $p+q$의 값은? [5점]\n(가) $f(\\beta)=\\alpha$\n(나) $f(\\alpha)=\\beta$\n(다) $f(0)=1$",
    "choices": [
      "$\\dfrac{3}{2}$",
      "$2$",
      "$\\dfrac{5}{2}$",
      "$3$",
      "$\\dfrac{7}{2}$"
    ],
    "answer": "③",
    "solution": "근과 계수의 관계에서 $\\alpha+\\beta=3$이므로 $\\alpha=3-\\beta$, $\\beta=3-\\alpha$이다.\n조건 (가), (나)에서 $f(\\beta)+\\beta-3=0$, $f(\\alpha)+\\alpha-3=0$이므로\n이차식 $f(x)+x-3=a(x^2-3x+1)$ ($a\\ne 0$)라 놓을 수 있다.\n조건 (다)에서 $f(0)=1$이므로 $1+0-3=a \\implies a=-2$이다.\n따라서 $f(x)=-2(x^2-3x+1)-x+3=-2x^2+5x+1$이다.\n$f(x)=0$의 두 근 $p$, $q$에 대하여 판별식 $D=25+8=33>0$이고 두 근의 합은 $p+q=\\dfrac{5}{2}$이다.",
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
    "difficultyReason": "근과 계수의 관계로 $f(\\beta)=\\alpha$ 조건을 $f(x)+x-3=0$ 형태로 바꾸어 이차식을 결정하는 문항이다.",
    "primaryMethod": "$\\alpha+\\beta=3$을 이용해 $f(x)+x-3=a(x^2-3x+1)$을 세우고 $f(0)=1$로 $a$를 구한다.",
    "decisiveStep": "$a=-2$에서 $f(x)=-2x^2+5x+1$을 구해 두 근의 합 $p+q=\\dfrac{5}{2}$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근으로 방정식 구성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_TRANSFORMED_ROOT",
      "why": "$\\alpha+\\beta=3$을 이용해 $f(x)+x-3=a(x^2-3x+1)$을 세우고 $f(0)=1$로 $a$를 구한다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "20_금당고_1학기_중간_고1_유사2_Q20",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2-3x+1=0$의 두 근을 $\\alpha$, $\\beta$라 할 때,"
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
            "term": "인수정리",
            "src": "solution",
            "quote": "이차식 $f(x)+x-3=a(x^2-3x+1)$",
            "evidenceType": "IMPLIED",
            "justification": "f(x)+x-3=0의 두 근이 α, β임을 이용해 식을 세움"
          }
        ],
        "condition": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계에서 $\\alpha+\\beta=3$이므로",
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
    "category": "인수분해 > 인수분해 공식",
    "tags": [
      "인수분해",
      "인수분해 공식",
      "제곱식"
    ],
    "content": "최고차항의 계수가 $1$인 사차식 $f(x)$가 $f(1)=f(-1)=16$, $f(3)=f(-3)=16$을 만족시킨다. 다음 물음에 답하시오. [총 10점]\n(1) $f(x)$를 구하시오. [5점]\n(2) $k\\ne\\pm 2$인 정수 $k$에 대하여 $f(k)$가 소수가 아님을 설명하시오. [5점]",
    "choices": [],
    "answer": "(1) $f(x)=x^4-10x^2+25$; (2) $f(k)=(k^2-5)^2$이고 $k\\ne\\pm 2$인 정수에 대해 $|k^2-5|\\ge 2$인 정수의 제곱이므로 소수가 아니다.",
    "solution": "(1) $f(x)-16$은 최고차항의 계수가 $1$인 사차식이고 $\\pm 1, \\pm 3$을 근으로 가지므로\n$f(x)-16=(x-1)(x+1)(x-3)(x+3)=(x^2-1)(x^2-9)=x^4-10x^2+9$이다.\n따라서 $f(x)=x^4-10x^2+25=(x^2-5)^2$이다.\n(2) $f(k)=(k^2-5)^2$이다.\n$k^2-5=0$을 만족하는 정수 $k$는 없으며, $|k^2-5|=1$이 되는 정수는 $k^2=6$(불가) 또는 $k^2=4 \\implies k=\\pm 2$뿐이다.\n따라서 $k\\ne\\pm 2$인 모든 정수 $k$에 대하여 $|k^2-5|\\ge 2$인 정수이므로 $f(k)=(k^2-5)^2$은 $2$ 이상의 정수의 제곱, 즉 합성수가 되어 소수가 아니다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "사차식 결정과 제곱수 성질 증명을 결합한 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수정리와 완전제곱식 판별로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사차식의 네 함숫값 조건으로 다항식을 결정한 뒤 완전제곱식 꼴을 이용해 특정 정수를 제외한 함숫값이 합성수임을 증명하는 서술형 문항이다.",
    "primaryMethod": "$f(x)-16=(x^2-1)(x^2-9)$로 $f(x)=(x^2-5)^2$을 구하고 $|k^2-5|\\ge 2$ 여부를 판정한다.",
    "decisiveStep": "$f(k)=(k^2-5)^2$에서 $k^2-5=\\pm 1$인 $k=\\pm 2$를 제외하면 $|k^2-5|\\ge 2$인 정수의 제곱이므로 합성수이다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "제곱식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
      "why": "$f(x)-16=(x^2-1)(x^2-9)$로 $f(x)=(x^2-5)^2$을 구하고 $|k^2-5|\\ge 2$ 여부를 판정한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "20_금당고_1학기_중간_고1_유사2_Q21",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "최고차항의 계수가 $1$인 사차식 $f(x)$가"
          }
        ],
        "goal": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "따라서 $f(x)=x^4-10x^2+25=(x^2-5)^2$이다.",
            "evidenceType": "IMPLIED",
            "justification": "사차식을 완전제곱식 형태로 구함"
          }
        ],
        "method": [
          {
            "term": "인수정리",
            "src": "solution",
            "quote": "$\\pm 1, \\pm 3$을 근으로 가지므로",
            "evidenceType": "IMPLIED",
            "justification": "f(x)-16=0의 네 근을 이용해 식을 세움"
          }
        ],
        "condition": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "$k\\ne\\pm 2$인 정수 $k$에 대하여"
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
    "rpmPrimaryRecordId": "H1-RPM-015"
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
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "이차방정식과 이차함수 > 직선과 포물선",
    "tags": [
      "이차방정식과 이차함수",
      "직선과 포물선",
      "접선 조건"
    ],
    "content": "이차함수 $f(x)=x^2-2ax-b^2+6b+3$이 $f(0)=f(4)$를 만족시키고, 이 이차함수의 그래프가 직선 $y=cx+12$와 한 점에서 만날 때, 세 실수 $a$, $b$, $c$에 대하여 $abc$의 값을 구하고 그 과정을 서술하시오. [10점]",
    "choices": [],
    "answer": "$-24$",
    "solution": "$f(0)=f(4)$이므로 $-b^2+6b+3=16-8a-b^2+6b+3 \\implies 8a=16 \\implies a=2$이다.\n따라서 $f(x)=x^2-4x-b^2+6b+3$이다.\n직선 $y=cx+12$와 한 점에서 만나므로 방정식 $x^2-4x-b^2+6b+3=cx+12$,\n즉 $x^2-(4+c)x-(b^2-6b+9)=0$이 중근을 갖는다.\n판별식 $D=(4+c)^2+4(b-3)^2=0$이다.\n$b$, $c$가 실수이므로 $(4+c)^2\\ge 0$, $(b-3)^2\\ge 0$에서 $c+4=0$, $b-3=0$이다.\n따라서 $b=3$, $c=-4$이므로 $abc=2\\cdot 3\\cdot(-4)=-24$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수 대칭성과 접선 판별식 부정방정식을 결합한 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대칭 조건과 제곱합=0 성질로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수의 대칭성 조건으로 계수 $a$를 구한 뒤, 직선과의 접선 판별식 $D=0$이 실수 제곱합 $=0$ 꼴이 됨을 이용해 $b, c$를 동시에 결정하는 서술형 문항이다.",
    "primaryMethod": "$f(0)=f(4)$에서 대칭축 $x=2$를 구해 $a=2$를 얻고, 접선 판별식 $(c+4)^2+4(b-3)^2=0$을 푼다.",
    "decisiveStep": "$b, c$가 실수이므로 $c=-4$, $b=3$이 유일하게 결정되어 $abc=-24$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "접선 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "$f(0)=f(4)$에서 대칭축 $x=2$를 구해 $a=2$를 얻고, 접선 판별식 $(c+4)^2+4(b-3)^2=0$을 푼다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_DOUBLE_ROOT",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "20_금당고_1학기_중간_고1_유사2_Q22",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $f(x)=x^2-2ax-b^2+6b+3$이"
          }
        ],
        "goal": [
          {
            "term": "곱",
            "src": "stem",
            "quote": "$abc$의 값을 구하고"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D=(4+c)^2+4(b-3)^2=0$이다.",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "solution",
            "quote": "$b$, $c$가 실수이므로 $(4+c)^2\\ge 0$, $(b-3)^2\\ge 0$에서",
            "evidenceType": "IMPLIED",
            "justification": "실수의 제곱합이 0이면 각각이 0임을 적용함"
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
  }
];
