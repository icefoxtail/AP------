/* 2021학년도 매산고 고1 1학기 중간고사 발전형 유사시험지 (유사2) */
window.examTitle = "21_매산고_1학기_중간_고1_유사2";
window.examDisplayTitle = "21_매산고_1학기_중간_고1_유사2";
window.examMeta = {
  "stem": "21_매산고_1학기_중간_고1_유사2",
  "sourceArchiveFile": "original/high/h1/1mid/21_매산고_1학기_중간_고1_기출.js",
  "examFolder": "1mid",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 20,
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
    "points": 3.9,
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
    "content": "두 다항식 $A=2x^2-3x+5$, $B=x^2+x-2$에 대하여 $A-2B=ax^2+bx+c$일 때, $a-b+c$의 값은? (단, $a$, $b$, $c$는 상수이다.) [3.9점]",
    "choices": [
      "$-4$",
      "$4$",
      "$10$",
      "$12$",
      "$14$"
    ],
    "answer": "⑤",
    "solution": "$A-2B=(2x^2-3x+5)-2(x^2+x-2)=(2-2)x^2+(-3-2)x+(5+4)=-5x+9$이다.\n따라서 $a=0$, $b=-5$, $c=9$이므로 $a-b+c=0-(-5)+9=14$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식의 뺄셈과 실수배 기본 연산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "동류항 정리만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 이차다항식의 차 $A-2B$를 동류항끼리 정리해 계수의 교대합을 구하는 문항이다.",
    "primaryMethod": "$A-2B$를 계산해 $a$, $b$, $c$를 구하고 $a-b+c$를 계산한다.",
    "decisiveStep": "$A-2B=-5x+9$에서 $a=0$, $b=-5$, $c=9$를 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 덧셈과 뺄셈",
      "l4": "다항식의 덧셈·뺄셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
      "templateKey": "TPL_H1_POLY_OPERATION_DIRECT",
      "why": "$A-2B$를 계산해 $a$, $b$, $c$를 구하고 $a-b+c$를 계산한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_매산고_1학기_중간_고1_유사2_Q01",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "두 다항식 $A=2x^2-3x+5$, $B=x^2+x-2$에 대하여"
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
            "quote": "$A-2B=(2x^2-3x+5)-2(x^2+x-2)",
            "evidenceType": "IMPLIED",
            "justification": "다항식 A에서 2B를 빼 동류항의 계수를 정리함"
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
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3.9,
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
      "합과 차"
    ],
    "content": "$x^3+27=(x+a)(x^2-bx+9)$가 $x$에 대한 항등식일 때, 두 상수 $a$, $b$에 대하여 $a+b$의 값은? [3.9점]",
    "choices": [
      "$0$",
      "$2$",
      "$4$",
      "$6$",
      "$8$"
    ],
    "answer": "④",
    "solution": "$x^3+27=x^3+3^3=(x+3)(x^2-3x+9)$이므로 $a=3$, $b=3$이다.\n따라서 $a+b=3+3=6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "세제곱의 합 인수분해 공식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "공식 적용만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세제곱의 합 인수분해 공식에서 두 미정계수를 구하는 기본 문항이다.",
    "primaryMethod": "$x^3+3^3=(x+3)(x^2-3x+9)$ 공식과 계수를 비교한다.",
    "decisiveStep": "$a=3$, $b=3$을 구해 $a+b=6$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "합과 차"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
      "why": "$x^3+3^3=(x+3)(x^2-3x+9)$ 공식과 계수를 비교한다."
    },
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "21_매산고_1학기_중간_고1_유사2_Q02",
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
            "quote": "$a+b$의 값은?"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "$x^3+27=x^3+3^3=(x+3)(x^2-3x+9)$이므로",
            "evidenceType": "IMPLIED",
            "justification": "세제곱의 합 인수분해 공식을 적용함"
          }
        ],
        "condition": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "두 상수 $a$, $b$에 대하여"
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
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 4.1,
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
    "content": "이차함수 $y=x^2-4x+3$의 그래프와 직선 $y=2x+k$가 서로 다른 두 점에서 만나도록 하는 정수 $k$의 최솟값은? [4.1점]",
    "choices": [
      "$-8$",
      "$-7$",
      "$-6$",
      "$-5$",
      "$-4$"
    ],
    "answer": "④",
    "solution": "$x^2-4x+3=2x+k$에서 $x^2-6x+3-k=0$이다.\n서로 다른 두 점에서 만나므로 판별식 $\\dfrac{D}{4}=(-3)^2-(3-k)=6+k>0 \\implies k>-6$이다.\n따라서 정수 $k$의 최솟값은 $-5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "포물선과 직선의 교점 조건을 판별식으로 푸는 순수 대수 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 부등식 풀이로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수와 직선이 서로 다른 두 점에서 만나도록 하는 정수 상수의 최솟값을 구하는 문항이다.",
    "primaryMethod": "두 식을 연립한 이차방정식의 판별식 $D/4>0$을 푼다.",
    "decisiveStep": "$k>-6$을 만족하는 정수 $k$의 최솟값은 $-5$이다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "교점 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "두 식을 연립한 이차방정식의 판별식 $D/4>0$을 푼다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "21_매산고_1학기_중간_고1_유사2_Q03",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2-4x+3$의 그래프와"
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
            "quote": "판별식 $\\dfrac{D}{4}=(-3)^2-(3-k)=6+k>0",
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
    "rpmPrimaryRecordId": "H1-RPM-035"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "stack",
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
    "content": "다음 <보기>의 $x$에 대한 이차방정식 중 서로 다른 두 실근을 가지는 것만을 있는 대로 고른 것은? [4.1점]\n<보기>\nㄱ. $x^2-4x+5=0$\nㄴ. $2x^2+5x-1=0$\nㄷ. $x^2-6x+9=0$\nㄹ. $3x^2-7x+4=0$",
    "choices": [
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄷ, ㄹ",
      "ㄴ, ㄹ"
    ],
    "answer": "⑤",
    "solution": "ㄱ. $\\dfrac{D}{4}=(-2)^2-5=-1<0$ (서로 다른 두 허근)\nㄴ. $D=5^2-4\\cdot 2\\cdot(-1)=33>0$ (서로 다른 두 실근)\nㄷ. $\\dfrac{D}{4}=(-3)^2-9=0$ (중근)\nㄹ. $D=(-7)^2-4\\cdot 3\\cdot 4=49-48=1>0$ (서로 다른 두 실근)\n따라서 서로 다른 두 실근을 가지는 것은 ㄴ, ㄹ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식의 근의 판별 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 부호 계산으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "여러 이차방정식의 판별식 부호를 계산해 서로 다른 두 실근을 가지는 방정식을 고르는 문항이다.",
    "primaryMethod": "각 방정식의 판별식 $D>0$ 여부를 확인한다.",
    "decisiveStep": "ㄴ($D=33>0$)과 ㄹ($D=1>0$)만 서로 다른 두 실근을 가진다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 근",
      "l4": "판별식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
      "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE",
      "why": "각 방정식의 판별식 $D>0$ 여부를 확인한다."
    },
    "crossConceptKeys": [
      "CC_CUBIC_OMEGA_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_DISTINCT_REAL_ROOTS",
      "COND_DOUBLE_ROOT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "21_매산고_1학기_중간_고1_유사2_Q04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "$x$에 대한 이차방정식 중"
          }
        ],
        "goal": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "서로 다른 두 실근을 가지는 것만을"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "ㄴ. $D=5^2-4\\cdot 2\\cdot(-1)=33>0$",
            "evidenceType": "IMPLIED",
            "justification": "각 이차방정식의 판별식 부호를 계산해 근의 종류를 판정함"
          }
        ],
        "condition": [
          {
            "term": "중근",
            "src": "solution",
            "quote": "(중근)",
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
    "rpmPrimaryRecordId": "H1-RPM-028"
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
    "standardUnitKey": "H15-SA-03",
    "subUnitKey": "H15-SA-03-FACTORIZATION",
    "conceptClusterKey": "H15-SA-03-FACTORIZATION",
    "category": "인수분해 > 공통인수",
    "tags": [
      "인수분해",
      "공통인수",
      "단계적 인수분해"
    ],
    "content": "다항식 $P(x)=(x^2-2x+2)(x^2-2x-4)+5$를 $(x^2-2x+a)(x-b)^2$의 꼴로 인수분해할 때, 두 상수 $a$, $b$에 대하여 $a+b$의 값은? [4.2점]",
    "choices": [
      "$-4$",
      "$-2$",
      "$0$",
      "$2$",
      "$4$"
    ],
    "answer": "②",
    "solution": "$t=x^2-2x$로 치환하면\n$P(x)=(t+2)(t-4)+5=t^2-2t-3=(t-3)(t+1)$이다.\n다시 $t=x^2-2x$를 대입하면\n$P(x)=(x^2-2x-3)(x^2-2x+1)=(x^2-2x-3)(x-1)^2$이다.\n따라서 $a=-3$, $b=1$이므로 $a+b=-3+1=-2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "치환을 이용한 사차식 인수분해 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "치환 후 이차식 인수분해로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공통부분을 치환해 인수분해한 뒤 완전제곱식 인수를 포함한 형태로 정리해 계수를 구하는 문항이다.",
    "primaryMethod": "$t=x^2-2x$로 치환해 $(t-3)(t+1)$로 인수분해한 뒤 다시 $x$에 대해 인수분해한다.",
    "decisiveStep": "$P(x)=(x^2-2x-3)(x-1)^2$에서 $a=-3$, $b=1$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "공통인수",
      "l4": "단계적 인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
      "why": "$t=x^2-2x$로 치환해 $(t-3)(t+1)$로 인수분해한 뒤 다시 $x$에 대해 인수분해한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_매산고_1학기_중간_고1_유사2_Q05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $P(x)=(x^2-2x+2)(x^2-2x-4)+5$를"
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
            "term": "치환",
            "src": "solution",
            "quote": "$t=x^2-2x$로 치환하면",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "=(x^2-2x-3)(x-1)^2$이다.",
            "evidenceType": "IMPLIED",
            "justification": "x^2-2x+1을 완전제곱식 (x-1)^2으로 인수분해함"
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
    "rpmPrimaryRecordId": "H1-RPM-014"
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
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-IDENTITY",
    "conceptClusterKey": "H15-SA-02-IDENTITY",
    "category": "항등식과 나머지정리 > 항등식",
    "tags": [
      "항등식과 나머지정리",
      "항등식",
      "미정계수법"
    ],
    "content": "$2x^4+3x^3-10x^2-2x+3=(ax-1)(x+b)(x^2+cx-1)$이 $x$에 대한 항등식일 때, 세 실수 $a$, $b$, $c$에 대하여 $a+b+c$의 값은? [4.3점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "④",
    "solution": "우변의 $x^4$의 계수는 $a$이므로 $a=2$이고, 상수항은 $(-1)\\cdot b\\cdot(-1)=b$이므로 $b=3$이다.\n$(2x-1)(x+3)=2x^2+5x-3$이므로 우변을 전개하면\n$(2x^2+5x-3)(x^2+cx-1)=2x^4+(2c+5)x^3+(5c-5)x^2-(3c+5)x+3$이다.\n$x^3$의 계수에서 $2c+5=3 \\implies c=-1$이다.\n(나머지 계수 확인: $5(-1)-5=-10$, $-(3(-1)+5)=-2$로 모두 일치한다.)\n따라서 $a+b+c=2+3+(-1)=4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "사차 항등식의 계수비교법 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "전개와 계수 비교로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사차 항등식의 최고차항·상수항 및 일차·삼차 계수를 비교해 세 미정계수를 결정하는 문항이다.",
    "primaryMethod": "최고차항과 상수항으로 $a$, $b$를 먼저 정한 뒤 $x^3$의 계수를 비교해 $c$를 구한다.",
    "decisiveStep": "$a=2$, $b=3$, $c=-1$을 구해 $a+b+c=4$를 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "항등식",
      "l4": "미정계수법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
      "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE",
      "why": "최고차항과 상수항으로 $a$, $b$를 먼저 정한 뒤 $x^3$의 계수를 비교해 $c$를 구한다."
    },
    "crossConceptKeys": [
      "CC_REMAINDER_THEOREM"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "21_매산고_1학기_중간_고1_유사2_Q06",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "항등식",
            "src": "stem",
            "quote": "이 $x$에 대한 항등식일 때,"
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
            "quote": "$x^3$의 계수에서 $2c+5=3",
            "evidenceType": "IMPLIED",
            "justification": "양변의 동류항 계수를 비교해 a, b, c를 결정함"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "세 실수 $a$, $b$, $c$에 대하여"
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
    "rpmPrimaryRecordId": "H1-RPM-007"
  },
  {
    "id": 7,
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_VIETA_TRANSFORMED_ROOT",
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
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
      "근으로 방정식 구성"
    ],
    "content": "실수 $q$의 값에 관계없이 이차방정식 $x^2-3x+(p-2)q+p+1=0$의 두 근의 곱이 일정할 때, 이 이차방정식의 두 근 $\\alpha$, $\\beta$에 대하여 $\\alpha+\\beta$와 $\\dfrac{1}{\\alpha}+\\dfrac{1}{\\beta}$를 두 근으로 하고 $x^2$의 계수가 $3$인 이차방정식을 $ax^2+bx+c=0$이라 하자. $a+b+c$의 값은? (단, $a$, $b$, $c$, $p$는 실수이다.) [4.4점]",
    "choices": [
      "$-2$",
      "$-1$",
      "$0$",
      "$1$",
      "$2$"
    ],
    "answer": "③",
    "solution": "두 근의 곱 $(p-2)q+p+1$이 $q$의 값에 관계없이 일정하므로 $p-2=0 \\implies p=2$이다.\n주어진 방정식은 $x^2-3x+3=0$이므로 $\\alpha+\\beta=3$, $\\alpha\\beta=3$이다.\n새로운 두 근은 $\\alpha+\\beta=3$과 $\\dfrac{1}{\\alpha}+\\dfrac{1}{\\beta}=\\dfrac{\\alpha+\\beta}{\\alpha\\beta}=\\dfrac{3}{3}=1$이다.\n$3$과 $1$을 두 근으로 하고 $x^2$의 계수가 $3$인 이차방정식은 $3(x-3)(x-1)=3x^2-12x+9=0$이다.\n따라서 $a=3$, $b=-12$, $c=9$이므로 $a+b+c=3-12+9=0$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "항등식 조건과 근과 계수의 관계를 결합한 순수 대수 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수항이 $q$에 관계없이 일정할 조건으로 방정식을 확정한 뒤 두 근의 합과 역수의 합으로 새 이차방정식을 세우는 문항이다.",
    "primaryMethod": "$q$에 대한 항등식 조건으로 $p=2$를 구하고, 근과 계수의 관계로 새로운 두 근 $3$, $1$을 구한다.",
    "decisiveStep": "$3(x-3)(x-1)=3x^2-12x+9=0$에서 $a+b+c=0$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근으로 방정식 구성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_TRANSFORMED_ROOT",
      "why": "$q$에 대한 항등식 조건으로 $p=2$를 구하고, 근과 계수의 관계로 새로운 두 근 $3$, $1$을 구한다."
    },
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "21_매산고_1학기_중간_고1_유사2_Q07",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2-3x+(p-2)q+p+1=0$의"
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
            "quote": "두 근의 곱 $(p-2)q+p+1$이",
            "evidenceType": "IMPLIED",
            "justification": "근과 계수의 관계로 두 근의 곱과 합을 구함"
          }
        ],
        "condition": [
          {
            "term": "항등식",
            "src": "stem",
            "quote": "실수 $q$의 값에 관계없이",
            "evidenceType": "IMPLIED",
            "justification": "q에 관계없이 성립하는 항등식 조건으로 p를 결정함"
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
    "content": "연립방정식 $\\begin{cases}ax-y=4\\\\2x+y=5\\end{cases}$의 해가 연립방정식 $\\begin{cases}x-y=b\\\\x^2+y^2=10\\end{cases}$을 만족시킬 때, 두 실수 $a$, $b$에 대하여 $ab$의 값은? (단, $b>0$) [4.3점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "①",
    "solution": "$2x+y=5$에서 $y=5-2x$를 $x^2+y^2=10$에 대입하면\n$x^2+(5-2x)^2=10 \\implies 5x^2-20x+15=0 \\implies (x-1)(x-3)=0$이다.\n$x=1$이면 $y=3$이므로 $b=1-3=-2$가 되어 $b>0$에 모순이다.\n$x=3$이면 $y=-1$이므로 $b=3-(-1)=4>0$이다.\n$(x, y)=(3, -1)$을 $ax-y=4$에 대입하면 $3a+1=4 \\implies a=1$이다.\n따라서 $ab=1\\cdot 4=4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "일차·이차 연립방정식의 공통해 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대입 소거와 범위 판별로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공통해를 갖는 두 연립방정식에서 미정계수가 없는 식들을 먼저 연립해 해를 구하는 문항이다.",
    "primaryMethod": "$2x+y=5$와 $x^2+y^2=10$을 연립해 $b>0$을 만족하는 해 $(3,-1)$을 찾는다.",
    "decisiveStep": "$(3,-1)$을 $ax-y=4$에 대입해 $a=1$, $b=4$, $ab=4$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "연립방정식",
      "l4": "이차식이 포함된 연립방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_SYSTEM_EQUATION",
      "templateKey": "TPL_H1_SYSTEM_DIRECT",
      "why": "$2x+y=5$와 $x^2+y^2=10$을 연립해 $b>0$을 만족하는 해 $(3,-1)$을 찾는다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_매산고_1학기_중간_고1_유사2_Q08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "연립방정식",
            "src": "stem",
            "quote": "연립방정식 $\\begin{cases}ax-y=4\\\\2x+y=5\\end{cases}$의 해가"
          }
        ],
        "goal": [
          {
            "term": "곱",
            "src": "stem",
            "quote": "$ab$의 값은?"
          }
        ],
        "method": [
          {
            "term": "소거",
            "src": "solution",
            "quote": "$y=5-2x$를 $x^2+y^2=10$에 대입하면",
            "evidenceType": "IMPLIED",
            "justification": "일차식을 이차식에 대입해 y를 소거함"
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
    "problemTypeKey": "PT_H1_SYSTEM_EQUATION",
    "templateKey": "TPL_H1_SYSTEM_DIRECT",
    "rpmPrimaryRecordId": "H1-RPM-041"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.4,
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
    "category": "복소수 > i의 거듭제곱",
    "tags": [
      "복소수",
      "i의 거듭제곱",
      "복소수 조건"
    ],
    "content": "$0$이 아닌 두 실수 $x$, $y$와 복소수 $z$에 대하여 다음 <보기> 중 옳은 것의 개수는? [4.4점]\n<보기>\nㄱ. $\\sqrt{x}\\sqrt{y}=\\sqrt{xy}$이면 $x>0$, $y>0$이다.\nㄴ. $x<0<y$일 때, $\\sqrt{x^2}+\\sqrt{(x-y)^2}=-2x+y$이다.\nㄷ. $\\sqrt{x}\\sqrt{y}=-\\sqrt{xy}$이면 $x+y<0$이다.\nㄹ. $z+\\overline{z}=0$이면 $z$는 순허수이다.",
    "choices": [
      "$4$",
      "$3$",
      "$2$",
      "$1$",
      "$0$"
    ],
    "answer": "③",
    "solution": "ㄱ. $x=-1$, $y=4$이면 $\\sqrt{-1}\\sqrt{4}=2i=\\sqrt{-4}$로 등식이 성립하지만 $x<0$이므로 거짓이다.\nㄴ. $x<0<y$이므로 $x<0$, $x-y<0$이다. 따라서 $\\sqrt{x^2}+\\sqrt{(x-y)^2}=-x-(x-y)=-2x+y$이므로 참이다.\nㄷ. $x\\ne 0$, $y\\ne 0$이고 $\\sqrt{x}\\sqrt{y}=-\\sqrt{xy}$이면 $x<0$, $y<0$이므로 $x+y<0$은 참이다.\nㄹ. $z=0$이면 $z+\\overline{z}=0$이지만 $0$은 실수이므로 순허수가 아니다. (거짓)\n따라서 옳은 것은 ㄴ, ㄷ의 $2$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "음수의 제곱근과 복소수 개념 참·거짓 판별 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "성질 증명과 반례 제시로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수의 제곱근 연산 조건과 복소수의 순허수 조건의 참·거짓을 반례를 통해 판별하는 문항이다.",
    "primaryMethod": "ㄱ의 $x<0, y>0$ 반례와 ㄹ의 $z=0$ 반례를 확인하고 ㄴ, ㄷ의 참임을 증명한다.",
    "decisiveStep": "옳은 것은 ㄴ, ㄷ의 $2$개이다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "복소수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
      "templateKey": "TPL_H1_COMPLEX_REAL_IMAG_CONSTRAINT",
      "why": "ㄱ의 $x<0, y>0$ 반례와 ㄹ의 $z=0$ 반례를 확인하고 ㄴ, ㄷ의 참임을 증명한다."
    },
    "crossConceptKeys": [
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "21_매산고_1학기_중간_고1_유사2_Q09",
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
            "quote": "옳은 것의 개수는?"
          }
        ],
        "method": [
          {
            "term": "켤레복소수",
            "src": "stem",
            "quote": "$z+\\overline{z}=0$이면",
            "evidenceType": "IMPLIED",
            "justification": "z+bar(z)=0 조건에서 z=0인 반례를 판정함"
          }
        ],
        "condition": [
          {
            "term": "순허수",
            "src": "stem",
            "quote": "$z$는 순허수이다."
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
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.3,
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
    "content": "양수 $a_1$, $a_2$, $a_3$, $\\cdots$, $a_{2022}$에 대하여 $a_1a_2a_3\\cdots a_{2022}=900$일 때, $\\sqrt{-a_1}\\sqrt{-a_2}\\sqrt{-a_3}\\cdots\\sqrt{-a_{2022}}$의 값은? [4.3점]",
    "choices": [
      "$-30$",
      "$-30i$",
      "$30$",
      "$30i$",
      "$-900$"
    ],
    "answer": "①",
    "solution": "각 $a_k>0$에 대하여 $\\sqrt{-a_k}=\\sqrt{a_k}i$이므로\n$\\sqrt{-a_1}\\sqrt{-a_2}\\cdots\\sqrt{-a_{2022}}=\\sqrt{a_1a_2\\cdots a_{2022}}\\cdot i^{2022}$이다.\n$2022=4\\times 505+2$이므로 $i^{2022}=i^2=-1$이고, $\\sqrt{900}=30$이다.\n따라서 구하는 값은 $30\\times(-1)=-30$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "음수의 제곱근과 $i$의 거듭제곱 주기 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "주기성 계산으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수의 제곱근 $2022$개의 곱을 허수단위 $i$의 거듭제곱 주기로 계산하는 문항이다.",
    "primaryMethod": "$\\sqrt{-a_k}=\\sqrt{a_k}i$로 변환해 $\\sqrt{a_1a_2\\cdots a_{2022}}\\cdot i^{2022}$를 계산한다.",
    "decisiveStep": "$2022=4\\times 505+2$이므로 $i^{2022}=-1$이고, $\\sqrt{900}=30$을 곱해 $-30$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "주기성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
      "templateKey": "TPL_H1_COMPLEX_I_PERIOD",
      "why": "$\\sqrt{-a_k}=\\sqrt{a_k}i$로 변환해 $\\sqrt{a_1a_2\\cdots a_{2022}}\\cdot i^{2022}$를 계산한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE_REAL"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_매산고_1학기_중간_고1_유사2_Q10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "곱",
            "src": "stem",
            "quote": "$a_1a_2a_3\\cdots a_{2022}=900$일 때,"
          }
        ],
        "goal": [
          {
            "term": "곱",
            "src": "stem",
            "quote": "$\\sqrt{-a_1}\\sqrt{-a_2}\\sqrt{-a_3}\\cdots\\sqrt{-a_{2022}}$의 값은?"
          }
        ],
        "method": [
          {
            "term": "허수단위",
            "src": "solution",
            "quote": "$\\sqrt{-a_k}=\\sqrt{a_k}i$이므로",
            "evidenceType": "IMPLIED",
            "justification": "음수의 제곱근을 허수단위 i를 이용해 표현함"
          }
        ],
        "condition": [
          {
            "term": "주기",
            "src": "solution",
            "quote": "$2022=4\\times 505+2$이므로 $i^{2022}=i^2=-1$이고,",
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
    "rpmPrimaryRecordId": "H1-RPM-025"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.6,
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
      "주기성"
    ],
    "content": "자연수 $n$에 대하여 $f(n)=\\left(\\dfrac{1+i}{1-i}\\right)^n+\\left(\\dfrac{1-i}{1+i}\\right)^{n+1}$이라 할 때, 다음 <보기> 중 옳은 것의 개수는? (단, $i=\\sqrt{-1}$) [4.6점]\n<보기>\nㄱ. $f(2021)=i-1$\nㄴ. $f(1)+f(2)+f(3)+\\cdots+f(98)=-2+2i$\nㄷ. 모든 자연수 $n$에 대하여 $f(n)+f(n+2)=0$이다.\nㄹ. $f(1)f(3)+f(2)f(4)=4i$\nㅁ. 모든 자연수 $n$에 대하여 $\\{f(n)\\}^2=-2i$이다.",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "⑤",
    "solution": "$\\dfrac{1+i}{1-i}=i$, $\\dfrac{1-i}{1+i}=-i$이므로 $f(n)=i^n+(-i)^{n+1}$이다.\n$f(1)=i+(-i)^2=i-1$, $f(2)=i^2+(-i)^3=-1+i$,\n$f(3)=i^3+(-i)^4=-i+1$, $f(4)=i^4+(-i)^5=1-i$이고 주기는 $4$이다.\nㄱ. $2021=4\\times 505+1$이므로 $f(2021)=f(1)=i-1$이다. (참)\nㄴ. $f(1)+f(2)+f(3)+f(4)=0$이고 $98=4\\times 24+2$이므로 합은 $f(1)+f(2)=(i-1)+(-1+i)=-2+2i$이다. (참)\nㄷ. $f(3)=-f(1)$, $f(4)=-f(2)$이므로 모든 자연수 $n$에 대하여 $f(n)+f(n+2)=0$이다. (참)\nㄹ. $f(1)f(3)=(i-1)(1-i)=-(i-1)^2=2i$, $f(2)f(4)=(-1+i)(1-i)=2i$이므로 $f(1)f(3)+f(2)f(4)=4i$이다. (참)\nㅁ. $(i-1)^2=(-1+i)^2=(1-i)^2=(-i+1)^2=-2i$이므로 모든 자연수 $n$에 대하여 $\\{f(n)\\}^2=-2i$이다. (참)\n따라서 옳은 것은 ㄱ, ㄴ, ㄷ, ㄹ, ㅁ의 $5$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 주기성을 이용한 다중 보기 판별 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "4주기 계산과 대수 확인으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$f(n)=i^n+(-i)^{n+1}$의 $4$주기 규칙을 도출해 다섯 보기의 합·곱·거듭제곱 성질을 판정하는 문항이다.",
    "primaryMethod": "$\\dfrac{1+i}{1-i}=i$, $\\dfrac{1-i}{1+i}=-i$로 단순화한 뒤 $n=1, 2, 3, 4$의 값을 나열한다.",
    "decisiveStep": "$f(1)=i-1$, $f(2)=-1+i$, $f(3)=1-i$, $f(4)=1-i$? 아니 $f(3)=-i+1$, $f(4)=1-i$임을 확인해 다섯 보기 모두 참임을 보인다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "주기성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
      "templateKey": "TPL_H1_COMPLEX_I_PERIOD",
      "why": "$\\dfrac{1+i}{1-i}=i$, $\\dfrac{1-i}{1+i}=-i$로 단순화한 뒤 $n=1, 2, 3, 4$의 값을 나열한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_매산고_1학기_중간_고1_유사2_Q11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "$f(n)=\\left(\\dfrac{1+i}{1-i}\\right)^n+\\left(\\dfrac{1-i}{1+i}\\right)^{n+1}$이라 할 때,"
          }
        ],
        "goal": [
          {
            "term": "판정",
            "src": "stem",
            "quote": "옳은 것의 개수는?"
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
    "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
    "templateKey": "TPL_H1_COMPLEX_I_PERIOD",
    "rpmPrimaryRecordId": "H1-RPM-025"
  },
  {
    "id": 12,
    "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
    "templateKey": "TPL_H1_REMAINDER_COMPOSITE_DIVISOR",
    "rpmPrimaryRecordId": "H1-RPM-010",
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.6,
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
    "category": "항등식과 나머지정리 > 나머지정리",
    "tags": [
      "항등식과 나머지정리",
      "나머지정리",
      "고차식 조건"
    ],
    "content": "다항식 $P(x)$를 $x-1$로 나누었을 때의 나머지는 $3$이고, $x+3$으로 나누었을 때의 나머지는 $-5$이다. $(x^2+1)P(x)$를 $x^2+2x-3$으로 나누었을 때의 나머지를 $R(x)$라 할 때, $R(2)$의 값을 $m$이라 하자. 다항식 $Q(x)=x^3+nx^2-5x+6$에 대하여 $Q(x-1)$이 $x-3$으로 나누어떨어질 때, $m+n$의 값은? (단, $n$은 상수이다.) [4.6점]",
    "choices": [
      "$15$",
      "$17$",
      "$19$",
      "$21$",
      "$23$"
    ],
    "answer": "③",
    "solution": "$P(1)=3$, $P(-3)=-5$이다.\n$x^2+2x-3=(x-1)(x+3)$이므로 $R(x)=ax+b$라 놓으면\n$R(1)=(1^2+1)P(1)=2\\cdot 3=6 \\implies a+b=6$,\n$R(-3)=(9+1)P(-3)=10\\cdot(-5)=-50 \\implies -3a+b=-50$이다.\n두 식을 빼면 $4a=56 \\implies a=14$, $b=-8$이므로 $R(x)=14x-8$이다.\n따라서 $m=R(2)=28-8=20$이다.\n한편 $Q(x-1)$이 $x-3$으로 나누어떨어지므로 $x=3$을 대입하면 $Q(2)=0$이다.\n$8+4n-10+6=4n+4=0 \\implies n=-1$이다.\n그러므로 $m+n=20+(-1)=19$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "나머지정리와 인수정리를 결합한 순수 대수 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수치 대입과 연립방정식으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "곱해진 다항식 $(x^2+1)P(x)$의 나머지와 평행이동된 다항식 $Q(x-1)$의 인수정리를 결합한 문항이다.",
    "primaryMethod": "$R(1)=2P(1)=6$, $R(-3)=10P(-3)=-50$으로 $R(x)$를 구하고 $Q(2)=0$으로 $n$을 구한다.",
    "decisiveStep": "$R(x)=14x-8$에서 $m=R(2)=20$, $Q(2)=4n+4=0$에서 $n=-1$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "고차식 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "$R(1)=2P(1)=6$, $R(-3)=10P(-3)=-50$으로 $R(x)$를 구하고 $Q(2)=0$으로 $n$을 구한다."
    },
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "21_매산고_1학기_중간_고1_유사2_Q12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $P(x)$를 $x-1$로 나누었을 때의"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$m+n$의 값은?"
          }
        ],
        "method": [
          {
            "term": "나머지정리",
            "src": "solution",
            "quote": "$R(1)=(1^2+1)P(1)=2\\cdot 3=6",
            "evidenceType": "IMPLIED",
            "justification": "x^2+2x-3의 두 근 x=1, -3을 대입해 나머지 R(x)를 구함"
          }
        ],
        "condition": [
          {
            "term": "인수정리",
            "src": "solution",
            "quote": "$Q(x-1)$이 $x-3$으로 나누어떨어지므로 $x=3$을 대입하면 $Q(2)=0$이다.",
            "evidenceType": "IMPLIED",
            "justification": "x-3으로 나누어떨어진다는 조건에서 Q(2)=0을 도출함"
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
    "id": 13,
    "problemTypeKey": "PT_H1_FACTOR_THEOREM",
    "templateKey": "TPL_H1_FACTOR_THEOREM_ROOT_RECONSTRUCT",
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.7,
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
    "content": "다항식 $f(x)$가 모든 실수 $x$에 대하여 $f(x^2)=x^3f(x+1)-2x^4+2x^2$을 만족시킬 때, $f(4)$의 값은? [4.7점]",
    "choices": [
      "$12$",
      "$16$",
      "$18$",
      "$20$",
      "$24$"
    ],
    "answer": "⑤",
    "solution": "$x=0$을 대입하면 $f(0)=0$,\n$x=-1$을 대입하면 $f(1)=-f(0)-2+2=0$,\n$x=1$을 대입하면 $f(1)=f(2)-2+2 \\implies f(2)=0$이다.\n따라서 $f(x)=ax(x-1)(x-2)=a(x^3-3x^2+2x)$ ($a\\ne 0$)로 둘 수 있다.\n주어진 등식의 양변의 $x^4$의 계수를 비교하면 좌변은 $-3a$, 우변은 $x^3\\cdot a\\{(x+1)^3-3(x+1)^2+2(x+1)\\}-2x^4+2x^2=ax^6-(a+2)x^4+2x^2$에서 $-(a+2)$이다.\n$-3a=-a-2 \\implies a=1$이므로 $f(x)=x(x-1)(x-2)$이고, $f(4)=4\\cdot 3\\cdot 2=24$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 함수방정식의 차수 및 인수 결정 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "차수 비교와 수치대입·계수비교로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다항식 항등식에서 차수 비교로 삼차식임을 밝히고 세 근과 최고차항 계수를 역추적하는 문항이다.",
    "primaryMethod": "$2n=n+3$으로 $f(x)$가 삼차식임을 구한 뒤 $x=0, 1, -1$을 대입해 세 근 $0, 1, 2$를 찾는다.",
    "decisiveStep": "$f(x)=ax(x-1)(x-2)$를 대입해 $x^4$ 계수 비교 $-3a=-a-2$에서 $a=1$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "인수정리",
      "l4": "미정계수 결정"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "$2n=n+3$으로 $f(x)$가 삼차식임을 구한 뒤 $x=0, 1, -1$을 대입해 세 근 $0, 1, 2$를 찾는다."
    },
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER",
      "CC_COEFFICIENT_COMPARISON"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "questionUid": "21_매산고_1학기_중간_고1_유사2_Q13",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $f(x)$가 모든 실수 $x$에 대하여"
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
            "term": "수치대입법",
            "src": "solution",
            "quote": "$x=0$을 대입하면 $f(0)=0$,",
            "evidenceType": "IMPLIED",
            "justification": "x=0, -1, 1을 차례로 대입해 f(x)의 세 근을 찾음"
          }
        ],
        "condition": [
          {
            "term": "계수비교",
            "src": "solution",
            "quote": "양변의 $x^4$의 계수를 비교하면",
            "evidenceType": "IMPLIED",
            "justification": "x^4의 계수를 비교해 최고차항 계수 a를 결정함"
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
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.6,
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
    "content": "모든 실수 $x$에 대하여 등식 $(x^2+4x-1)^6=a_{12}(x+2)^{12}+a_{11}(x+2)^{11}+\\cdots+a_1(x+2)+a_0$이 성립할 때, $3^6a_{12}+3^5a_{10}+3^4a_8+3^3a_6+3^2a_4+3a_2+a_0$의 값은? (단, $a_0$, $a_1$, $\\cdots$, $a_{12}$는 상수이다.) [4.6점]",
    "choices": [
      "$16$",
      "$32$",
      "$64$",
      "$128$",
      "$256$"
    ],
    "answer": "③",
    "solution": "$x+2=t$로 치환하면 $x^2+4x-1=(x+2)^2-5=t^2-5$이다.\n따라서 $(t^2-5)^6=a_{12}t^{12}+a_{11}t^{11}+\\cdots+a_1t+a_0$이다.\n좌변을 전개하면 $t$의 짝수차 항만 존재하므로 홀수차 계수 $a_{11}=a_9=\\cdots=a_1=0$이다.\n양변에 $t=\\sqrt{3}$을 대입하면\n$(3-5)^6=3^6a_{12}+3^5a_{10}+3^4a_8+3^3a_6+3^2a_4+3a_2+a_0$이다.\n따라서 구하는 값은 $(-2)^6=64$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "치환과 수치대입을 이용한 이항전개식 계수합 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "치환 후 대입만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x+2=t$ 치환으로 짝수차식 구조로 바꾼 뒤 $t=\\sqrt{3}$을 대입해 가중 짝수차 계수합을 구하는 문항이다.",
    "primaryMethod": "$t=x+2$로 치환해 $(t^2-5)^6$의 전개식에서 홀수차 계수가 $0$임을 이용하고 $t=\\sqrt{3}$을 대입한다.",
    "decisiveStep": "$t=\\sqrt{3}$을 대입하면 $(3-5)^6=(-2)^6=64$가 구하는 가중 계수합과 같아진다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "항등식",
      "l4": "수치대입법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
      "templateKey": "TPL_H1_IDENTITY_SPECIAL_VALUE",
      "why": "$t=x+2$로 치환해 $(t^2-5)^6$의 전개식에서 홀수차 계수가 $0$임을 이용하고 $t=\\sqrt{3}$을 대입한다."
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
      "questionUid": "21_매산고_1학기_중간_고1_유사2_Q14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "등식",
            "src": "stem",
            "quote": "모든 실수 $x$에 대하여 등식 $(x^2+4x-1)^6=a_{12}(x+2)^{12}+a_{11}(x+2)^{11}+\\cdots+a_1(x+2)+a_0$이"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$3^6a_{12}+3^5a_{10}+3^4a_8+3^3a_6+3^2a_4+3a_2+a_0$의 값은?"
          }
        ],
        "method": [
          {
            "term": "치환",
            "src": "solution",
            "quote": "$x+2=t$로 치환하면",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "수치대입법",
            "src": "solution",
            "quote": "양변에 $t=\\sqrt{3}$을 대입하면",
            "evidenceType": "IMPLIED",
            "justification": "t=sqrt(3)을 대입해 3의 거듭제곱 가중합을 한 번에 계산함"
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
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.6,
    "questionType": "객관식",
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
    "content": "다음 두 조건을 모두 만족시키는 세 실수 $x$, $y$, $z$에 대하여 $x^2+y^2+z^2$의 최솟값은? [4.6점]\n<보기>\n조건 1) $x+y+z=3$\n조건 2) $2x+3y+z=8$",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "②",
    "solution": "조건 1)에서 $z=3-x-y$를 조건 2)에 대입하면\n$2x+3y+(3-x-y)=8 \\implies x+2y=5 \\implies x=5-2y$이다.\n이를 다시 대입하면 $z=3-(5-2y)-y=y-2$이다.\n따라서 $x^2+y^2+z^2=(5-2y)^2+y^2+(y-2)^2=6y^2-24y+29=6(y-2)^2+5$이다.\n실수 $y$에 대하여 최솟값은 $y=2$일 때 $5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조건부 제곱합의 최솟값을 이차함수로 구하는 순수 대수 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "문자 소거와 완전제곱식 정리로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 일차방정식 조건으로부터 세 변수를 한 문자로 표현해 제곱합의 최솟값을 구하는 문항이다.",
    "primaryMethod": "$x$, $z$를 $y$에 대한 일차식으로 나타낸 뒤 $x^2+y^2+z^2$을 $y$의 이차함수로 정리한다.",
    "decisiveStep": "$6y^2-24y+29=6(y-2)^2+5$에서 최솟값 $5$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "조건식 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_MODEL",
      "why": "$x$, $z$를 $y$에 대한 일차식으로 나타낸 뒤 $x^2+y^2+z^2$을 $y$의 이차함수로 정리한다."
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "21_매산고_1학기_중간_고1_유사2_Q15",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "세 실수 $x$, $y$, $z$에 대하여"
          }
        ],
        "goal": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "$x^2+y^2+z^2$의 최솟값은?"
          }
        ],
        "method": [
          {
            "term": "소거",
            "src": "solution",
            "quote": "조건 1)에서 $z=3-x-y$를 조건 2)에 대입하면",
            "evidenceType": "IMPLIED",
            "justification": "한 문자를 소거해 x, z를 y의 일차식으로 나타냄"
          }
        ],
        "condition": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "=6(y-2)^2+5$이다.",
            "evidenceType": "IMPLIED",
            "justification": "이차식을 완전제곱식으로 변형해 최솟값을 구함"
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
    "id": 16,
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE",
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4,
    "questionType": "서술형",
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
    "content": "이차방정식 $3x^2-6x+5=0$의 두 근을 $\\alpha$, $\\beta$라 할 때, $(\\alpha-2)(\\beta-2)$의 값을 구하고, 그 과정을 서술하시오. [4점]",
    "choices": [],
    "answer": "$\\dfrac{5}{3}$",
    "solution": "근과 계수의 관계에 의해 $\\alpha+\\beta=2$, $\\alpha\\beta=\\dfrac{5}{3}$이다.\n따라서 $(\\alpha-2)(\\beta-2)=\\alpha\\beta-2(\\alpha+\\beta)+4=\\dfrac{5}{3}-2\\cdot 2+4=\\dfrac{5}{3}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계 기본 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "전개 후 대입만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식의 근과 계수의 관계를 이용해 대칭식 $(\\alpha-2)(\\beta-2)$의 값을 구하는 서술형 문항이다.",
    "primaryMethod": "$\\alpha+\\beta=2$, $\\alpha\\beta=\\dfrac{5}{3}$를 전개식에 대입한다.",
    "decisiveStep": "$\\alpha\\beta-2(\\alpha+\\beta)+4=\\dfrac{5}{3}-4+4=\\dfrac{5}{3}$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근의 합·곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE",
      "why": "$\\alpha+\\beta=2$, $\\alpha\\beta=\\dfrac{5}{3}$를 전개식에 대입한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_매산고_1학기_중간_고1_유사2_Q16",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $3x^2-6x+5=0$의 두 근을 $\\alpha$, $\\beta$라 할 때,"
          }
        ],
        "goal": [
          {
            "term": "곱",
            "src": "stem",
            "quote": "$(\\alpha-2)(\\beta-2)$의 값을 구하고,"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계에 의해 $\\alpha+\\beta=2$, $\\alpha\\beta=\\dfrac{5}{3}$이다.",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "합",
            "src": "solution",
            "quote": "$\\alpha+\\beta=2$,",
            "evidenceType": "IMPLIED",
            "justification": "근과 계수의 관계로 두 근의 합과 곱을 구함"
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
    "points": 5,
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
    "content": "이차함수 $f(x)$가 모든 실수 $x$에 대하여 $f(x+1)+2f(-x)=3x^2+4x+2$를 만족시킨다. $0\\le x\\le 3$에서 함수 $f(x)$의 최댓값과 최솟값의 합을 구하고, 그 과정을 서술하시오. [5점]",
    "choices": [],
    "answer": "$4$",
    "solution": "$f(x)=ax^2+bx+c$ ($a\\ne 0$)라 하면\n$f(x+1)=a(x+1)^2+b(x+1)+c=ax^2+(2a+b)x+(a+b+c)$,\n$2f(-x)=2ax^2-2bx+2c$이다.\n두 식을 더하면 $3ax^2+(2a-b)x+(a+b+3c)=3x^2+4x+2$이다.\n계수를 비교하면 $3a=3 \\implies a=1$, $2a-b=4 \\implies b=-2$, $a+b+3c=2 \\implies c=1$이다.\n따라서 $f(x)=x^2-2x+1=(x-1)^2$이다.\n$0\\le x\\le 3$에서 꼭짓점 $x=1$이 구간 안에 있으므로 $x=1$일 때 최솟값 $0$, $x=3$일 때 최댓값 $4$를 갖는다.\n그러므로 최댓값과 최솟값의 합은 $4+0=4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수 항등식 결정과 제한 구간 최대·최소 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "계수비교와 표준형 정리로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "항등식 계수비교로 이차함수 $f(x)$를 결정한 뒤 제한 범위에서 최댓값과 최솟값의 합을 구하는 서술형 문항이다.",
    "primaryMethod": "$f(x)=ax^2+bx+c$로 놓고 항등식 계수비교로 $f(x)=(x-1)^2$을 구한다.",
    "decisiveStep": "$0\\le x\\le 3$에서 $x=1$일 때 최솟값 $0$, $x=3$일 때 최댓값 $4$를 구해 합 $4$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "$f(x)=ax^2+bx+c$로 놓고 항등식 계수비교로 $f(x)=(x-1)^2$을 구한다."
    },
    "crossConceptKeys": [
      "CC_COMPLETE_SQUARE",
      "CC_COEFFICIENT_COMPARISON",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_REAL_COEFFICIENT",
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "21_매산고_1학기_중간_고1_유사2_Q17",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $f(x)$가 모든 실수 $x$에 대하여"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "최댓값과 최솟값의 합을 구하고,"
          }
        ],
        "method": [
          {
            "term": "계수비교",
            "src": "solution",
            "quote": "계수를 비교하면 $3a=3",
            "evidenceType": "IMPLIED",
            "justification": "이차함수 일반형을 대입해 양변의 계수를 비교함"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "$0\\le x\\le 3$에서"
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
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 6,
    "questionType": "서술형",
    "layoutTag": "stack",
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
    "content": "다항식 $f(x)=1+x+x^2+x^3+\\cdots+x^{1000}$에 대하여 $f\\left(\\dfrac{1+\\sqrt{3}i}{2}\\right)$의 값을 유리수 $a$, $b$, $c$, $d$에 대하여 $a+b\\sqrt{3}+i(c+d\\sqrt{3})$의 꼴로 나타낼 때, $16(a^2+b^2+c^2+d^2)$의 값을 구하고, 그 과정을 서술하시오. (단, $i=\\sqrt{-1}$) [6점]",
    "choices": [],
    "answer": "$8$",
    "solution": "$z=\\dfrac{1+\\sqrt{3}i}{2}$이라 하면 $2z-1=\\sqrt{3}i$에서 $(2z-1)^2=-3 \\implies z^2-z+1=0$이다.\n양변에 $z+1$을 곱하면 $z^3+1=0 \\implies z^3=-1$, $z^6=1$이다.\n또한 $1+z+z^2+z^3+z^4+z^5=(1+z+z^2)(1+z^3)=0$이다.\n$1001=6\\times 166+5$이므로 앞에서부터 $6$개씩 묶으면 모두 $0$이 되고 마지막 $5$개 항(또는 첫 $5$개 항)만 남는다.\n따라서 $f(z)=1+z+z^2+z^3+z^4=-z^5=-(-z^2)=z^2=\\dfrac{-1+\\sqrt{3}i}{2}=-\\dfrac{1}{2}+\\dfrac{\\sqrt{3}}{2}i$이다.\n$a$, $b$, $c$, $d$가 유리수이므로 $a=-\\dfrac{1}{2}$, $b=0$, $c=0$, $d=\\dfrac{1}{2}$이다.\n그러므로 $16(a^2+b^2+c^2+d^2)=16\\left(\\dfrac{1}{4}+0+0+\\dfrac{1}{4}\\right)=8$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 6주기 거듭제곱의 합을 구하는 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "주기 성질과 항 소거로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복소수 $z=\\dfrac{1+\\sqrt{3}i}{2}$의 $6$주기 성질로 $1001$개 항의 합을 구하고 유리수 계수 표현을 정리하는 서술형 문항이다.",
    "primaryMethod": "$z^3=-1$, $z^6=1$과 연속된 $6$개 항의 합이 $0$임을 이용해 $f(z)=-z^5=z^2$으로 줄인다.",
    "decisiveStep": "$z^2=-\\dfrac{1}{2}+\\dfrac{\\sqrt{3}}{2}i$에서 $a=-\\dfrac{1}{2}$, $b=c=0$, $d=\\dfrac{1}{2}$을 구해 $16(a^2+d^2)=8$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "주기성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
      "templateKey": "TPL_H1_COMPLEX_I_PERIOD",
      "why": "$z^3=-1$, $z^6=1$과 연속된 $6$개 항의 합이 $0$임을 이용해 $f(z)=-z^5=z^2$으로 줄인다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_매산고_1학기_중간_고1_유사2_Q18",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $f(x)=1+x+x^2+x^3+\\cdots+x^{1000}$에 대하여"
          }
        ],
        "goal": [
          {
            "term": "제곱합",
            "src": "stem",
            "quote": "$16(a^2+b^2+c^2+d^2)$의 값을 구하고,"
          }
        ],
        "method": [
          {
            "term": "주기",
            "src": "solution",
            "quote": "z^3=-1$, $z^6=1$이다.",
            "evidenceType": "IMPLIED",
            "justification": "z^6=1 및 연속 6항의 합이 0인 주기를 이용해 항을 축소함"
          }
        ],
        "condition": [
          {
            "term": "유리수",
            "src": "stem",
            "quote": "유리수 $a$, $b$, $c$, $d$에 대하여"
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
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 10,
    "questionType": "서술형",
    "layoutTag": "stack",
    "wide": true,
    "variationType": "CONFIRMATION",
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
      "도형·함수 결합"
    ],
    "content": "제1사분면 위의 두 점 $A$, $D$가 이차함수 $y=-x^2+8x$의 그래프 위에 놓여 있고 변 $BC$가 $x$축 위에 놓여 있는 직사각형 $ABCD$의 둘레의 길이가 최대일 때, 점 $P(a, 0)$은 변 $BC$ 위를 움직이고 있다. $a+b=6$을 만족시키는 실수 $a$, $b$에 대하여 $2a^2+b^2$의 최솟값을 구하고, 그 과정을 서술하시오. [10점]",
    "choices": [],
    "answer": "$27$",
    "solution": "이차함수 $y=-x^2+8x=-(x-4)^2+16$의 대칭축이 $x=4$이므로\n두 점 $B(4-t, 0)$, $C(4+t, 0)$ ($0<t<4$)라 놓으면 세로 길이는 $-(4-t)^2+8(4-t)=16-t^2$이다.\n직사각형 $ABCD$의 둘레의 길이 $L(t)$는\n$L(t)=2\\{2t+(16-t^2)\\}=-2t^2+4t+32=-2(t-1)^2+34$이다.\n따라서 $t=1$일 때 둘레의 길이가 최대이고, 이때 $B(3, 0)$, $C(5, 0)$이므로 $3\\le a\\le 5$이다.\n$b=6-a$를 대입하면\n$2a^2+b^2=2a^2+(6-a)^2=3a^2-12a+36=3(a-2)^2+24$이다.\n$3\\le a\\le 5$에서 꼭짓점 $a=2$는 구간 왼쪽에 있으므로 $a=3$일 때 최솟값 $3(3-2)^2+24=27$을 갖는다.",
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "포물선 대칭축과 이차함수의 제한 구간 최솟값으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "포물선에 내접하는 직사각형의 최대 둘레 조건으로 선분의 범위를 구하고, 제한 구간에서 이차식의 최솟값을 구하는 서술형 문항이다.",
    "primaryMethod": "대칭축 $x=4$를 기준으로 직사각형 둘레 $L(t)=-2t^2+4t+32$의 최댓값 위치 $t=1$을 구해 $3\\le a\\le 5$를 얻는다.",
    "decisiveStep": "$2a^2+(6-a)^2=3(a-2)^2+24$가 $3\\le a\\le 5$에서 $a=3$일 때 최솟값 $27$을 갖는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "방정식의 활용",
      "l4": "도형·함수 결합"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "대칭축 $x=4$를 기준으로 직사각형 둘레 $L(t)=-2t^2+4t+32$의 최댓값 위치 $t=1$을 구해 $3\\le a\\le 5$를 얻는다."
    },
    "crossConceptKeys": [
      "CC_COMPLETE_SQUARE",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "21_매산고_1학기_중간_고1_유사2_Q19",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "직사각형",
            "src": "stem",
            "quote": "직사각형 $ABCD$의 둘레의 길이가 최대일 때,"
          }
        ],
        "goal": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "$2a^2+b^2$의 최솟값을 구하고,"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "$L(t)=2\\{2t+(16-t^2)\\}=-2t^2+4t+32=-2(t-1)^2+34$이다.",
            "evidenceType": "IMPLIED",
            "justification": "둘레의 길이를 완전제곱식으로 정리해 최대가 되는 변 BC의 위치를 구함"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "solution",
            "quote": "이므로 $3\\le a\\le 5$이다.",
            "evidenceType": "IMPLIED",
            "justification": "점 P가 변 BC 위에 있으므로 a의 범위가 [3,5]로 제한됨"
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
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 10,
    "questionType": "서술형",
    "layoutTag": "stack",
    "wide": true,
    "variationType": "CONFIRMATION",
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
      "도형·함수 결합"
    ],
    "content": "함수 $f(x)=-x+k$와 다음 함수 $g(x)$를 생각하자.\n\n$$g(x)=\\begin{cases}-x^2+7x-10 & (2\\le x\\le 5)\\\\x^2-7x+10 & (x<2\\text{ 또는 }x>5)\\end{cases}$$\n\n$y=f(x)$와 $y=g(x)$의 그래프가 서로 다른 세 점에서 만날 때, 세 교점을 $x$좌표가 작은 것부터 차례로 $A$, $B$, $C$라 하고, $y=g(x)$의 그래프가 $x$축과 만나는 두 점을 $x$좌표가 작은 것부터 차례로 $P$, $Q$라 하자. 삼각형 $ABP$의 넓이가 최대가 되도록 하는 $k$의 값과 그때의 삼각형 $ABP$의 넓이의 합을 구하고, 그 과정을 서술하시오. [10점]",
    "choices": [],
    "answer": "$8+2\\sqrt{5}$",
    "solution": "$y=g(x)$가 $x$축과 만나는 두 점은 $x^2-7x+10=(x-2)(x-5)=0$에서 $P(2, 0)$, $Q(5, 0)$이다.\n교점의 개수는 $g(x)+x=k$의 실근 개수이다. 바깥 구간에서는 $g(x)+x=(x-3)^2+1$이므로 $x<2$에서는 $k>2$일 때 한 개, $x>5$에서는 $k>5$일 때 한 개이다. 안쪽 구간에서는 $g(x)+x=6-(x-4)^2$이므로 $2\\le k<5$에서 한 개, $5\\le k<6$에서 두 개, $k=6$에서 한 개이다. 이를 합하면 서로 다른 세 점에서 만나는 경우는 $k=5,6$뿐이다.\n(i) 직선이 점 $Q(5, 0)$을 지날 때: $0=-5+k \\implies k=5$.\n$x<2$에서 $x^2-7x+10=-x+5 \\implies (x-1)(x-5)=0$이므로 $A(1, 4)$,\n$2\\le x\\le 5$에서 $-x^2+7x-10=-x+5 \\implies (x-3)(x-5)=0$이므로 $B(3, 2)$, $C(5, 0)$이다.\n선분 $AB$의 길이는 $\\sqrt{(3-1)^2+(2-4)^2}=2\\sqrt{2}$이고, $P(2, 0)$에서 직선 $x+y-5=0$까지의 거리는 $\\dfrac{|2-5|}{\\sqrt{2}}=\\dfrac{3}{\\sqrt{2}}$이므로 넓이는 $\\dfrac{1}{2}\\cdot 2\\sqrt{2}\\cdot\\dfrac{3}{\\sqrt{2}}=3$이다.\n(ii) 직선이 $2\\le x\\le 5$의 위로 볼록한 그래프 $y=-x^2+7x-10$에 접할 때:\n$-x^2+7x-10=-x+k \\implies x^2-8x+10+k=0$의 판별식 $\\dfrac{D}{4}=16-(10+k)=0 \\implies k=6$이다.\n이때 접점은 $B(4, 2)$이고, $x^2-7x+10=-x+6 \\implies x^2-6x+4=0$에서 $A(3-\\sqrt{5}, 3+\\sqrt{5})$, $C(3+\\sqrt{5}, 3-\\sqrt{5})$이다.\n선분 $AB$의 길이는 $\\sqrt{(1+\\sqrt{5})^2+(1+\\sqrt{5})^2}=(1+\\sqrt{5})\\sqrt{2}$이고, $P(2, 0)$에서 직선 $x+y-6=0$까지의 거리는 $\\dfrac{|2-6|}{\\sqrt{2}}=2\\sqrt{2}$이므로 넓이는 $\\dfrac{1}{2}(1+\\sqrt{5})\\sqrt{2}\\cdot 2\\sqrt{2}=2+2\\sqrt{5}$이다.\n$2+2\\sqrt{5}>3$이므로 넓이가 최대일 때는 $k=6$, 최댓값은 $2+2\\sqrt{5}$이다.\n따라서 구하는 합은 $6+(2+2\\sqrt{5})=8+2\\sqrt{5}$이다.",
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "경우 나누기와 접선 판별식, 삼각형 넓이 비교로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "구간별로 정의된 이차함수와 기울기 $-1$인 직선이 서로 다른 세 점에서 만나는 경우를 나누어 삼각형 넓이의 최댓값을 구하는 서술형 문항이다.",
    "primaryMethod": "직선이 $(5, 0)$을 지날 때($k=5$)와 위로 볼록한 이차함수에 접할 때($k=6$)로 나누어 $\\triangle ABP$의 넓이를 비교한다.",
    "decisiveStep": "$k=6$일 때 $A(3-\\sqrt{5}, 3+\\sqrt{5})$, $B(4, 2)$이고 넓이 $2+2\\sqrt{5}$가 최대이므로 합은 $8+2\\sqrt{5}$이다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "방정식의 활용",
      "l4": "도형·함수 결합"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "직선이 $(5, 0)$을 지날 때($k=5$)와 위로 볼록한 이차함수에 접할 때($k=6$)로 나누어 $\\triangle ABP$의 넓이를 비교한다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_PYTHAGOREAN_THEOREM",
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_DOUBLE_ROOT",
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "21_매산고_1학기_중간_고1_유사2_Q20",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "두 함수 $f(x)=-x+k$, $g(x)=\\begin{cases}-x^2+7x-10 & (2\\le x\\le 5)\\\\x^2-7x+10 & (x<2\\text{ 또는 }x>5)\\end{cases}$에 대하여"
          }
        ],
        "goal": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "삼각형 $ABP$의 넓이가 최대가 되도록 하는 $k$의 값과 그때의 삼각형 $ABP$의 넓이의 합을 구하고,"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "의 판별식 $\\dfrac{D}{4}=16-(10+k)=0",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "교점",
            "src": "stem",
            "quote": "세 교점을 $x$좌표가 작은 것부터 차례로 $A$, $B$, $C$라 하고,"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  }
];
