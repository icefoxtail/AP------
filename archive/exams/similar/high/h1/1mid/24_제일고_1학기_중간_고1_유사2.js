/* 2024학년도 제일고 고1 1학기 중간고사 발전형 유사시험지 (유사2) */
window.examTitle = "24_제일고_1학기_중간_고1_유사2";
window.examDisplayTitle = "24_제일고_1학기_중간_고1_유사2";
window.examMeta = {
  "stem": "24_제일고_1학기_중간_고1_유사2",
  "sourceArchiveFile": "original/high/h1/1mid/24_제일고_1학기_중간_고1_기출.js",
  "examFolder": "1mid",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 22,
  "totalScore": 100.0,
  "generatedAt": "2026-11-28"
};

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
    "subUnitKey": "H15-SA-04-COMPLEX_BASIC",
    "conceptClusterKey": "H15-SA-04-COMPLEX_BASIC",
    "category": "복소수 > 복소수의 뜻",
    "tags": [
      "복소수",
      "복소수의 뜻",
      "서로 같은 복소수"
    ],
    "content": "두 실수 $x$, $y$에 대하여 복소수 $z=(2x-1)+(y+3)i$의 켤레복소수 $\\bar{z}$가 $5-7i$와 같을 때, $x+y$의 값은? (단, $i=\\sqrt{-1}$) [3.6점]",
    "choices": [
      "$-1$",
      "$1$",
      "$5$",
      "$7$",
      "$11$"
    ],
    "answer": "④",
    "solution": "$\\bar{z}=(2x-1)-(y+3)i=5-7i$이므로 복소수가 서로 같을 조건에 의하여\n$2x-1=5 \\implies x=3$\n$-(y+3)=-7 \\implies y=4$\n따라서 $x+y=3+4=7$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "켤레복소수 상등 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "실수부분과 허수부분 비교만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "켤레복소수가 주어진 복소수의 상등 조건으로부터 두 실수 미지수의 합을 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$\\bar{z}=(2x-1)-(y+3)i$와 $5-7i$의 실수부분·허수부분을 비교한다.",
    "decisiveStep": "$2x-1=5$에서 $x=3$, $-(y+3)=-7$에서 $y=4$를 구해 $x+y=7$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 뜻",
      "l4": "서로 같은 복소수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION",
      "why": "$\\bar{z}=(2x-1)-(y+3)i$와 $5-7i$의 실수부분·허수부분을 비교한다."
    },
    "crossConceptKeys": [
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_제일고_1학기_중간_고1_유사2_Q01",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$x+y$의 값은?"
          }
        ],
        "method": [
          {
            "term": "켤레복소수",
            "src": "stem",
            "quote": "켤레복소수 $\\bar{z}$가 $5-7i$와 같을 때",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "복소수 $z=(2x-1)+(y+3)i$의"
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
    "hold": ""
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
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": "H15-SA-02-REMAINDER_FACTOR",
    "category": "항등식과 나머지정리 > 나머지정리",
    "tags": [
      "항등식과 나머지정리",
      "나머지정리",
      "일차식으로 나눈 나머지"
    ],
    "content": "다항식 $P(x)=x^3-ax^2+4x+5$를 $x+2$로 나누었을 때의 나머지가 $-7$일 때, 상수 $a$의 값은? [3.7점]",
    "choices": [
      "$-5$",
      "$-4$",
      "$-3$",
      "$-2$",
      "$-1$"
    ],
    "answer": "⑤",
    "solution": "나머지정리에 의하여 $P(-2)=-7$이므로\n$(-2)^3-a(-2)^2+4(-2)+5=-7$\n$-8-4a-8+5=-7 \\implies -4a-11=-7 \\implies -4a=4 \\implies a=-1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "나머지정리 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수치 대입만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차다항식을 일차식으로 나눈 나머지가 주어졌을 때 나머지정리로 미정계수를 역산하는 문항이다.",
    "level": "하",
    "primaryMethod": "나머지정리에 의해 $P(-2)=-7$을 세워 $a$를 구한다.",
    "decisiveStep": "$-8-4a-8+5=-7$에서 $-4a=4$, $a=-1$을 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "일차식으로 나눈 나머지"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "나머지정리에 의해 $P(-2)=-7$을 세워 $a$를 구한다."
    },
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_제일고_1학기_중간_고1_유사2_Q02",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "계수",
            "src": "stem",
            "quote": "상수 $a$의 값은?",
            "evidenceType": "IMPLIED",
            "justification": "다항식의 미정계수 a를 구함"
          }
        ],
        "method": [
          {
            "term": "나머지정리",
            "src": "solution",
            "quote": "나머지정리에 의하여 $P(-2)=-7$이므로",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $P(x)=x^3-ax^2+4x+5$를"
          }
        ],
        "condition": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "나머지가 $-7$일 때"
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
    "content": "$x+y=4$, $x^3+y^3=28$일 때, $x^2+y^2$의 값은? [3.8점]",
    "choices": [
      "$8$",
      "$10$",
      "$12$",
      "$14$",
      "$16$"
    ],
    "answer": "②",
    "solution": "$x^3+y^3=(x+y)^3-3xy(x+y)$이므로\n$28=4^3-3xy\\cdot 4 \\implies 28=64-12xy \\implies 12xy=36 \\implies xy=3$\n따라서 $x^2+y^2=(x+y)^2-2xy=4^2-2\\cdot 3=16-6=10$이다.",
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
    "difficultyReason": "두 수의 합과 세제곱의 합 조건으로부터 곱을 역산해 제곱의 합을 구하는 문항이다.",
    "level": "하",
    "primaryMethod": "$x^3+y^3=(x+y)^3-3xy(x+y)$에서 $xy=3$을 구한 뒤 $(x+y)^2-2xy$를 계산한다.",
    "decisiveStep": "$28=64-12xy$에서 $xy=3$을 구해 $x^2+y^2=16-6=10$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
      "templateKey": "TPL_H1_FORMULA_SYMMETRIC",
      "why": "$x^3+y^3=(x+y)^3-3xy(x+y)$에서 $xy=3$을 구한 뒤 $(x+y)^2-2xy$를 계산한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_제일고_1학기_중간_고1_유사2_Q03",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "제곱합",
            "src": "stem",
            "quote": "$x^2+y^2$의 값은?"
          }
        ],
        "method": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "$x^3+y^3=(x+y)^3-3xy(x+y)$이므로",
            "evidenceType": "IMPLIED",
            "justification": "세제곱의 합 공식을 변형해 곱 xy를 구함"
          }
        ],
        "given": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$x+y=4$, $x^3+y^3=28$일 때"
          }
        ],
        "condition": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$x+y=4$, $x^3+y^3=28$일 때"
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
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H15-SA-04-COMPLEX_OPERATION",
    "category": "복소수 > i의 거듭제곱",
    "tags": [
      "복소수",
      "i의 거듭제곱",
      "주기성"
    ],
    "content": "$1+2i+3i^2+4i^3+\\cdots+25i^{24}=a+bi$일 때, 두 실수 $a$, $b$에 대하여 $a+b$의 값은? (단, $i=\\sqrt{-1}$) [3.8점]",
    "choices": [
      "$-24$",
      "$-12$",
      "$-1$",
      "$0$",
      "$1$"
    ],
    "answer": "⑤",
    "solution": "연속한 $4$개의 항을 묶어 계산하면\n$1+2i+3i^2+4i^3=(1-3)+(2-4)i=-2-2i$\n$5i^4+6i^5+7i^6+8i^7=(5-7)+(6-8)i=-2-2i$\n이와 같이 $4$개씩 묶은 $6$개 묶음의 합은 모두 $-2-2i$이므로\n$1+2i+3i^2+\\cdots+25i^{24}=6(-2-2i)+25i^{24}=-12-12i+25=13-12i$\n따라서 $a=13$, $b=-12$이므로 $a+b=13+(-12)=1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "허수단위 거듭제곱의 주기성 응용 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "4개 단위 묶음 합산만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "계수가 등차로 증가하는 허수단위 $i$의 거듭제곱 합을 4개 주기 단위로 묶어 실수부분과 허수부분의 합을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "연속한 $4$개 항의 합이 모두 $-2-2i$임을 이용해 $24$개 항을 묶고 마지막 항 $25i^{24}=25$를 더한다.",
    "decisiveStep": "$6(-2-2i)+25=13-12i$에서 $a+b=1$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "주기성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
      "templateKey": "TPL_H1_COMPLEX_I_PERIOD",
      "why": "연속한 $4$개 항의 합이 모두 $-2-2i$임을 이용해 $24$개 항을 묶고 마지막 항 $25i^{24}=25$를 더한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_제일고_1학기_중간_고1_유사2_Q04",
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
            "term": "거듭제곱",
            "src": "solution",
            "quote": "이와 같이 $4$개씩 묶은 $6$개 묶음의 합은 모두 $-2-2i$이므로",
            "evidenceType": "IMPLIED",
            "justification": "i의 거듭제곱의 4주기를 이용해 규칙적 합을 구함"
          }
        ],
        "given": [
          {
            "term": "허수단위",
            "src": "stem",
            "quote": "$i=\\sqrt{-1}$"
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
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "wide",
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
      "실수부·허수부"
    ],
    "content": "$0$이 아닌 복소수 $z$에 대하여 다음 <보기> 중 옳은 것의 개수는? (단, $\\bar{z}$는 $z$의 켤레복소수이다.) [3.9점]\n<보기>\n가) $z+\\bar{z}=0$이면 $z$는 순허수이다.\n나) $z\\bar{z}$는 항상 양의 실수이다.\n다) $z^2<0$이면 $z$는 순허수이다.\n라) $\\bar{z}=z$이면 $z$는 실수이다.\n마) $z^2$이 실수이면 $z$는 실수이다.",
    "choices": [
      "$1$개",
      "$2$개",
      "$3$개",
      "$4$개",
      "$5$개"
    ],
    "answer": "④",
    "solution": "$z=a+bi$ ($a, b$는 실수, $a^2+b^2\\ne 0$)라 하자.\n가) $z+\\bar{z}=2a=0 \\implies a=0$이고 $z\\ne 0$이므로 $b\\ne 0$이다. 즉 $z$는 순허수이다. (참)\n나) $z\\bar{z}=a^2+b^2>0$이므로 항상 양의 실수이다. (참)\n다) $z^2=(a^2-b^2)+2abi<0$이면 허수부분 $2ab=0$이고 $a^2-b^2<0$이므로 $a=0, b\\ne 0$이다. 즉 $z$는 순허수이다. (참)\n라) $\\bar{z}=z \\implies a-bi=a+bi \\implies b=0$이므로 $z$는 실수이다. (참)\n마) $z=i$이면 $z^2=-1$로 실수이지만 $z$는 허수이다. (거짓)\n따라서 옳은 것은 가, 나, 다, 라로 $4$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 성질 명제 판별 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "a+bi 대입과 반례 확인만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$0$이 아닌 복소수와 켤레복소수의 합·곱·제곱 조건에 대한 참·거짓 명제 개수를 판별하는 문항이다.",
    "level": "중",
    "primaryMethod": "$z=a+bi$ ($a, b$는 실수, $a^2+b^2\\ne 0$)로 두고 각 명제의 반례 또는 성립 여부를 판별한다.",
    "decisiveStep": "가, 나, 다, 라가 참이고 마는 $z=i$가 반례이므로 옳은 것은 $4$개임을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 뜻",
      "l4": "실수부·허수부"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION",
      "why": "$z=a+bi$ ($a, b$는 실수, $a^2+b^2\\ne 0$)로 두고 각 명제의 반례 또는 성립 여부를 판별한다."
    },
    "crossConceptKeys": [
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_제일고_1학기_중간_고1_유사2_Q05",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "개수",
            "src": "stem",
            "quote": "옳은 것의 개수는?"
          }
        ],
        "method": [
          {
            "term": "켤레복소수",
            "src": "stem",
            "quote": "$\\bar{z}$는 $z$의 켤레복소수이다.",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "$0$이 아닌 복소수 $z$에 대하여"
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
    "hold": ""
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
    "content": "복소수 $z=2-i$에 대하여 $\\dfrac{\\bar{z}}{z}+\\dfrac{z}{\\bar{z}}$의 값은? (단, $\\bar{z}$는 $z$의 켤레복소수이고 $i=\\sqrt{-1}$이다.) [3.9점]",
    "choices": [
      "$\\dfrac{4}{5}$",
      "$\\dfrac{6}{5}$",
      "$\\dfrac{8}{5}$",
      "$2$",
      "$\\dfrac{12}{5}$"
    ],
    "answer": "②",
    "solution": "$z=2-i$, $\\bar{z}=2+i$이므로 $z+\\bar{z}=4$, $z\\bar{z}=2^2+1^2=5$이다.\n따라서\n$\\dfrac{\\bar{z}}{z}+\\dfrac{z}{\\bar{z}}=\\dfrac{z^2+\\bar{z}^2}{z\\bar{z}}=\\dfrac{(z+\\bar{z})^2-2z\\bar{z}}{z\\bar{z}}=\\dfrac{4^2-2\\cdot 5}{5}=\\dfrac{6}{5}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "켤레복소수 분수식 대칭 변형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "합과 곱 대입만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복소수와 그 켤레복소수의 비의 합 $\\frac{\\bar{z}}{z}+\\frac{z}{\\bar{z}}$를 대칭식 변형으로 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "통분한 $\\frac{z^2+\\bar{z}^2}{z\\bar{z}}=\\frac{(z+\\bar{z})^2-2z\\bar{z}}{z\\bar{z}}$에 $z+\\bar{z}=4, z\\bar{z}=5$를 대입한다.",
    "decisiveStep": "$\\dfrac{16-10}{5}=\\dfrac{6}{5}$를 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 연산",
      "l4": "켤레복소수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_CONJUGATE_NORM",
      "why": "통분한 $\\frac{z^2+\\bar{z}^2}{z\\bar{z}}=\\frac{(z+\\bar{z})^2-2z\\bar{z}}{z\\bar{z}}$에 $z+\\bar{z}=4, z\\bar{z}=5$를 대입한다."
    },
    "crossConceptKeys": [
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_제일고_1학기_중간_고1_유사2_Q06",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$\\dfrac{\\bar{z}}{z}+\\dfrac{z}{\\bar{z}}$의 값은?"
          }
        ],
        "method": [
          {
            "term": "대칭식",
            "src": "solution",
            "quote": "$z+\\bar{z}=4$",
            "evidenceType": "IMPLIED",
            "justification": "통분 후 z와 켤레복소수의 합과 곱으로 변형함"
          }
        ],
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "복소수 $z=2-i$에 대하여"
          }
        ],
        "condition": [
          {
            "term": "켤레복소수",
            "src": "stem",
            "quote": "$\\bar{z}$는 $z$의 켤레복소수이고"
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
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 4.0,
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
    "content": "$x^4+4=(x^2+ax+b)(x^2+cx+d)$가 $x$에 대한 항등식일 때, 네 정수 $a, b, c, d$에 대하여 $a^2+b^2+c^2+d^2$의 값은? [4점]",
    "choices": [
      "$12$",
      "$16$",
      "$20$",
      "$24$",
      "$28$"
    ],
    "answer": "②",
    "solution": "$x^4+4=(x^4+4x^2+4)-4x^2=(x^2+2)^2-(2x)^2=(x^2+2x+2)(x^2-2x+2)$\n따라서 네 정수 $a, b, c, d$는 $(2, 2, -2, 2)$ 또는 $(-2, 2, 2, 2)$이므로\n$a^2+b^2+c^2+d^2=2^2+2^2+(-2)^2+2^2=16$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복이차식 인수분해 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "합차 공식 변형만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복이차식 $x^4+4$를 완전제곱식의 차로 변형해 정수 계수 이차식의 곱으로 인수분해하는 문항이다.",
    "level": "중",
    "primaryMethod": "$x^4+4=(x^2+2)^2-(2x)^2=(x^2+2x+2)(x^2-2x+2)$로 인수분해한다.",
    "decisiveStep": "계수의 제곱합 $2^2+2^2+(-2)^2+2^2=16$을 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "이차식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
      "why": "$x^4+4=(x^2+2)^2-(2x)^2=(x^2+2x+2)(x^2-2x+2)$로 인수분해한다."
    },
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_제일고_1학기_중간_고1_유사2_Q07",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "제곱합",
            "src": "stem",
            "quote": "$a^2+b^2+c^2+d^2$의 값은?"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "$x^4+4=(x^4+4x^2+4)-4x^2=(x^2+2)^2-(2x)^2=(x^2+2x+2)(x^2-2x+2)$",
            "evidenceType": "IMPLIED",
            "justification": "완전제곱식의 차 형태로 변형해 인수분해함"
          }
        ],
        "given": [
          {
            "term": "항등식",
            "src": "stem",
            "quote": "$x$에 대한 항등식일 때"
          }
        ],
        "condition": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "네 정수 $a, b, c, d$에 대하여"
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
    "points": 4.1,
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
    "content": "삼차다항식 $P(x)$가 $x-2$로 나누어떨어지고, $(x-1)^2$으로 나누었을 때의 몫과 나머지가 같다. $P(0)=-4$일 때, $P(3)$의 값은? [4.1점]",
    "choices": [
      "$1$",
      "$3$",
      "$5$",
      "$7$",
      "$9$"
    ],
    "answer": "③",
    "solution": "$P(x)$를 $(x-1)^2$으로 나누었을 때의 몫이 일차식 $ax+b$ ($a\\ne 0$)이면 나머지도 $ax+b$이므로\n$P(x)=(x-1)^2(ax+b)+(ax+b)=(ax+b)\\{(x-1)^2+1\\}$\n$P(x)$가 $x-2$로 나누어떨어지므로 $P(2)=(2a+b)(1+1)=0 \\implies b=-2a$\n즉 $P(x)=a(x-2)(x^2-2x+2)$이다.\n$P(0)=a(-2)(2)=-4a=-4$이므로 $a=1$이다.\n따라서 $P(x)=(x-2)(x^2-2x+2)$이므로 $P(3)=(3-2)(9-6+2)=5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차다항식 나눗셈 항등식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "몫과 나머지 식 설정 및 대입만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차다항식을 $(x-1)^2$으로 나눈 몫과 나머지가 같다는 조건과 인수정리를 결합해 다항식을 결정하는 문항이다.",
    "level": "중",
    "primaryMethod": "$P(x)=(x-1)^2(ax+b)+(ax+b)=(ax+b)\\{(x-1)^2+1\\}$에서 $P(2)=0, P(0)=-4$를 대입한다.",
    "decisiveStep": "$b=-2a$, $-4a=-4$에서 $a=1, b=-2$를 구해 $P(3)=5$를 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "고차식 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "$P(x)=(x-1)^2(ax+b)+(ax+b)=(ax+b)\\{(x-1)^2+1\\}$에서 $P(2)=0, P(0)=-4$를 대입한다."
    },
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_제일고_1학기_중간_고1_유사2_Q08",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$P(3)$의 값은?"
          }
        ],
        "method": [
          {
            "term": "인수정리",
            "src": "solution",
            "quote": "$P(x)$가 $x-2$로 나누어떨어지므로",
            "evidenceType": "IMPLIED",
            "justification": "인수정리로 P(2)=0 조건을 적용함"
          }
        ],
        "given": [
          {
            "term": "삼차식",
            "src": "stem",
            "quote": "삼차다항식 $P(x)$가"
          }
        ],
        "condition": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "몫과 나머지가 같다."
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
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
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
    "content": "다항식 $P(x)$를 $x^2-x+2$로 나누었을 때의 몫이 $x^2+x+1$이고 나머지가 $2x-3$일 때, $P(x)$를 $x+1$로 나누었을 때의 나머지는? [4.1점]",
    "choices": [
      "$-5$",
      "$-3$",
      "$-1$",
      "$1$",
      "$3$"
    ],
    "answer": "③",
    "solution": "나눗셈의 관계식에 의하여\n$P(x)=(x^2-x+2)(x^2+x+1)+2x-3$\n$P(x)$를 $x+1$로 나누었을 때의 나머지는 나머지정리에 의하여 $P(-1)$이므로\n$P(-1)=(1+1+2)(1-1+1)+2(-1)-3=4\\cdot 1-5=-1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식의 나눗셈과 나머지정리 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "나눗셈 항등식 대입만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다항식의 나눗셈 항등식으로부터 다른 일차식으로 나눈 나머지를 나머지정리로 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$P(x)=(x^2-x+2)(x^2+x+1)+2x-3$을 세우고 $x=-1$을 대입한다.",
    "decisiveStep": "$P(-1)=4\\cdot 1-5=-1$을 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 나눗셈",
      "l4": "몫과 나머지"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_DIVISION",
      "templateKey": "TPL_H1_POLY_DIVISION_EXECUTION",
      "why": "$P(x)=(x^2-x+2)(x^2+x+1)+2x-3$을 세우고 $x=-1$을 대입한다."
    },
    "crossConceptKeys": [
      "CC_REMAINDER_THEOREM"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_제일고_1학기_중간_고1_유사2_Q09",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "$x+1$로 나누었을 때의 나머지는?"
          }
        ],
        "method": [
          {
            "term": "나머지정리",
            "src": "solution",
            "quote": "나머지정리에 의하여 $P(-1)$이므로",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $P(x)$를 $x^2-x+2$로 나누었을 때의"
          }
        ],
        "condition": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "나머지가 $2x-3$일 때"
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
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-COORDINATE_METRIC",
    "conceptClusterKey": "H15-SA-09-COORDINATE_METRIC",
    "category": "평면좌표 > 두 점 사이의 거리",
    "tags": [
      "평면좌표",
      "두 점 사이의 거리",
      "거리 공식"
    ],
    "content": "좌표평면 위의 두 점 $A(a, -1)$, $B(2, 5)$ 사이의 거리가 $2\\sqrt{13}$일 때, 모든 실수 $a$의 값의 합은? [4.2점]",
    "choices": [
      "$4$",
      "$2$",
      "$0$",
      "$-2$",
      "$-4$"
    ],
    "answer": "①",
    "solution": "두 점 $A, B$ 사이의 거리가 $2\\sqrt{13}$이므로\n$\\sqrt{(a-2)^2+(-1-5)^2}=2\\sqrt{13}$\n양변을 제곱하면 $(a-2)^2+36=52 \\implies (a-2)^2=16$\n$a-2=\\pm 4$이므로 $a=6$ 또는 $a=-2$이다.\n따라서 모든 실수 $a$의 값의 합은 $6+(-2)=4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 점 사이의 거리 공식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "거리 공식 제곱 풀이만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 점 사이의 거리가 주어졌을 때 미지의 $x$좌표를 이차방정식으로 구해 가능한 모든 값의 합을 구하는 문항이다.",
    "level": "하",
    "primaryMethod": "$\\sqrt{(a-2)^2+(-1-5)^2}=2\\sqrt{13}$을 제곱하여 $(a-2)^2=16$을 푼다.",
    "decisiveStep": "$a=6$ 또는 $a=-2$를 구해 합 $4$를 얻는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "두 점 사이의 거리",
      "l4": "거리 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COORD_DISTANCE",
      "templateKey": "TPL_COORD_DISTANCE_DIRECT",
      "why": "$\\sqrt{(a-2)^2+(-1-5)^2}=2\\sqrt{13}$을 제곱하여 $(a-2)^2=16$을 푼다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_제일고_1학기_중간_고1_유사2_Q10",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "모든 실수 $a$의 값의 합은?"
          }
        ],
        "method": [
          {
            "term": "거리",
            "src": "stem",
            "quote": "두 점 $A(a, -1)$, $B(2, 5)$ 사이의 거리가 $2\\sqrt{13}$일 때",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "좌표",
            "src": "stem",
            "quote": "좌표평면 위의 두 점 $A(a, -1)$, $B(2, 5)$ 사이의"
          }
        ],
        "condition": [
          {
            "term": "거리",
            "src": "stem",
            "quote": "거리가 $2\\sqrt{13}$일 때"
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
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-GEOMETRY_APPLICATION",
    "conceptClusterKey": "H15-SA-09-GEOMETRY_APPLICATION",
    "category": "평면좌표 > 선분의 내분·외분",
    "tags": [
      "평면좌표",
      "선분의 내분·외분",
      "내분점"
    ],
    "content": "두 점 $A(a, 7)$, $B(-3, b)$를 이은 선분 $AB$를 $2:1$로 내분하는 점의 좌표가 $(1, 3)$일 때, $a+b$의 값은? [4.2점]",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "⑤",
    "solution": "선분 $AB$를 $2:1$로 내분하는 점의 좌표는\n$\\left(\\dfrac{2(-3)+1\\cdot a}{2+1}, \\dfrac{2\\cdot b+1\\cdot 7}{2+1}\\right)=\\left(\\dfrac{a-6}{3}, \\dfrac{2b+7}{3}\\right)=(1, 3)$\n$\\dfrac{a-6}{3}=1 \\implies a=9$, $\\quad \\dfrac{2b+7}{3}=3 \\implies 2b=2 \\implies b=1$\n따라서 $a+b=9+1=10$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "선분의 내분점 공식 역산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "내분점 좌표 공식 적용만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "선분의 내분점 좌표가 주어졌을 때 양 끝점의 미지 좌표를 역산하는 문항이다.",
    "level": "중",
    "primaryMethod": "$2:1$ 내분점 공식 $\\left(\\frac{2(-3)+a}{3}, \\frac{2b+7}{3}\\right)=(1, 3)$을 푼다.",
    "decisiveStep": "$a=9$, $b=1$을 구해 $a+b=10$을 얻는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "선분의 내분·외분",
      "l4": "내분점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COORD_SECTION",
      "templateKey": "TPL_SECTION_INTERNAL",
      "why": "$2:1$ 내분점 공식 $\\left(\\frac{2(-3)+a}{3}, \\frac{2b+7}{3}\\right)=(1, 3)$을 푼다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_제일고_1학기_중간_고1_유사2_Q11",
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
            "term": "내분",
            "src": "stem",
            "quote": "$2:1$로 내분하는 점의 좌표가",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "선분",
            "src": "stem",
            "quote": "선분 $AB$를"
          }
        ],
        "condition": [
          {
            "term": "내분",
            "src": "stem",
            "quote": "$2:1$로 내분하는 점의 좌표가 $(1, 3)$일 때"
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
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-GEOMETRY_APPLICATION",
    "conceptClusterKey": "H15-SA-09-GEOMETRY_APPLICATION",
    "category": "평면좌표 > 선분의 내분·외분",
    "tags": [
      "평면좌표",
      "선분의 내분·외분",
      "외분점"
    ],
    "content": "선분 $AB$를 $5$등분하는 점을 $A$에서 가까운 순서대로 $C, D, E, F$라 할 때, 다음 중 옳은 것은? [4.3점]",
    "choices": [
      "선분 $CD$를 $1:2$로 내분하는 점은 $E$이다.",
      "선분 $CE$를 $1:3$으로 외분하는 점은 $B$이다.",
      "선분 $DF$를 $2:1$로 외분하는 점은 $C$이다.",
      "선분 $AC$를 $1:4$로 내분하는 점은 $D$이다.",
      "선분 $DE$를 $2:3$으로 외분하는 점은 $A$이다."
    ],
    "answer": "⑤",
    "solution": "선분 $AB$ 위의 점 $A, C, D, E, F, B$의 위치를 수직선 위의 좌표 $0, 1, 2, 3, 4, 5$로 대응시키자.\n① 선분 $CD$의 내분점은 $1$과 $2$ 사이에 있으므로 $E(3)$이 아니다.\n② 선분 $CE$를 $1:3$으로 외분하는 점은 $\\dfrac{1\\cdot 3-3\\cdot 1}{1-3}=0$, 즉 $A$이다.\n③ 선분 $DF$를 $2:1$로 외분하는 점은 $\\dfrac{2\\cdot 4-1\\cdot 2}{2-1}=6$이므로 $C(1)$이 아니다.\n④ 선분 $AC$의 내분점은 $0$과 $1$ 사이에 있으므로 $D(2)$가 아니다.\n⑤ 선분 $DE$를 $2:3$으로 외분하는 점은 $\\dfrac{2\\cdot 3-3\\cdot 2}{2-3}=0$, 즉 $A$이다. (옳다)\n따라서 옳은 것은 ⑤이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "선분 AB를 5등분하는 점 C, D, E, F가 표시된 선분 도형은 2D 함수 플롯 엔진 미지원 영역이므로 작도 명세를 기술한다.",
      "spec": "수평 선분 AB(검정 실선)를 5등분하여 왼쪽부터 순서대로 점 A, C, D, E, F, B(검정 점 및 하단 라벨)를 등간격으로 배치하고, 각 소구간 AC, CD, DE, EF, FB에 등분 호 표식을 그린다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수직선 좌표 대응 계산만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "선분의 5등분점 그림에서 내분점과 외분점의 비 및 방향을 정확히 판별하는 문항이다.",
    "level": "중",
    "primaryMethod": "등분점 $A, C, D, E, F, B$를 수직선 위 좌표 $0, 1, 2, 3, 4, 5$에 대응시켜 각 선지의 내분·외분점을 판정한다.",
    "decisiveStep": "선분 $DE$를 $2:3$으로 외분하는 점은 $\\frac{2(3)-3(2)}{2-3}=0$, 즉 점 $A$임을 확인한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "선분의 내분·외분",
      "l4": "외분점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COORD_SECTION",
      "templateKey": "TPL_SECTION_EXTERNAL",
      "why": "등분점 $A, C, D, E, F, B$를 수직선 위 좌표 $0, 1, 2, 3, 4, 5$에 대응시켜 각 선지의 내분·외분점을 판정한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_제일고_1학기_중간_고1_유사2_Q12",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "외분",
            "src": "solution",
            "quote": "선분 $DE$를 $2:3$으로 외분하는 점은",
            "evidenceType": "NAMED"
          }
        ],
        "method": [
          {
            "term": "좌표",
            "src": "solution",
            "quote": "수직선 위의 좌표 $0, 1, 2, 3, 4, 5$로 대응시키자.",
            "evidenceType": "IMPLIED",
            "justification": "등분점을 수직선 좌표에 대응시켜 내분·외분점을 판별함"
          }
        ],
        "given": [
          {
            "term": "선분",
            "src": "stem",
            "quote": "선분 $AB$를 $5$등분하는 점을"
          }
        ],
        "condition": [
          {
            "term": "선분",
            "src": "stem",
            "quote": "선분 $AB$를 $5$등분하는 점을"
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
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-REFLECTION",
    "conceptClusterKey": "H15-SA-12-REFLECTION",
    "category": "도형의 이동 > 대칭이동",
    "tags": [
      "도형의 이동",
      "대칭이동",
      "x축·y축·원점 대칭"
    ],
    "content": "좌표평면 위의 두 점 $A(-1, 2)$, $B(5, 6)$과 $x$축 위의 점 $P(a, 0)$에 대하여 $\\overline{AP}+\\overline{BP}$의 최솟값은? [4.4점]",
    "choices": [
      "$8$",
      "$9$",
      "$10$",
      "$11$",
      "$12$"
    ],
    "answer": "③",
    "solution": "점 $A(-1, 2)$를 $x$축에 대하여 대칭이동한 점을 $A'$이라 하면 $A'(-1, -2)$이다.\n$x$축 위의 임의의 점 $P$에 대하여 $\\overline{AP}=\\overline{A'P}$이므로\n$\\overline{AP}+\\overline{BP}=\\overline{A'P}+\\overline{BP}\\ge \\overline{A'B}$\n따라서 구하는 최솟값은\n$\\overline{A'B}=\\sqrt{(5-(-1))^2+(6-(-2))^2}=\\sqrt{6^2+8^2}=\\sqrt{100}=10$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "대칭이동을 이용한 최단거리 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "x축 대칭이동 후 거리 계산만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x$축 위의 움직이는 점에 대하여 두 정점까지의 거리 합의 최솟값을 대칭이동으로 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "점 $A(-1, 2)$를 $x$축에 대하여 대칭이동한 점 $A'(-1, -2)$와 $B(5, 6)$ 사이의 거리를 구한다.",
    "decisiveStep": "$\\overline{A'B}=\\sqrt{(5+1)^2+(6+2)^2}=10$을 계산한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "도형의 이동",
      "l3": "대칭이동",
      "l4": "x축·y축·원점 대칭"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_MOVE_POINT_REFLECTION",
      "templateKey": "TT_POINT_REFLECTION_BASIC",
      "why": "점 $A(-1, 2)$를 $x$축에 대하여 대칭이동한 점 $A'(-1, -2)$와 $B(5, 6)$ 사이의 거리를 구한다."
    },
    "crossConceptKeys": [
      "CC_COMPLEX_CONJUGATE_PROPERTIES",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "24_제일고_1학기_중간_고1_유사2_Q13",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "$\\overline{AP}+\\overline{BP}$의 최솟값은?"
          }
        ],
        "method": [
          {
            "term": "대칭이동",
            "src": "solution",
            "quote": "점 $A(-1, 2)$를 $x$축에 대하여 대칭이동한 점을 $A'$이라 하면",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "좌표",
            "src": "stem",
            "quote": "좌표평면 위의 두 점 $A(-1, 2)$, $B(5, 6)$과"
          }
        ],
        "condition": [
          {
            "term": "거리",
            "src": "solution",
            "quote": "따라서 구하는 최솟값은",
            "evidenceType": "IMPLIED",
            "justification": "삼각부등식을 이용해 두 점 사이 거리로 최솟값을 구함"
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
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "conceptClusterKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "category": "직선의 방정식 > 두 직선의 위치 관계",
    "tags": [
      "직선의 방정식",
      "두 직선의 위치 관계",
      "평행"
    ],
    "content": "직선 $(k-1)x+(k+2)y-3k-3=0$에 대한 설명으로 옳은 것만을 <보기>에서 있는 대로 고른 것은? [4.5점]\n<보기>\nㄱ. $k=1$이면 $x$축에 평행한 직선이다.\nㄴ. $k=-2$이면 직선 $y=2x+1$과 평행하다.\nㄷ. 실수 $k$의 값에 관계없이 항상 점 $(1, 2)$를 지난다.\nㄹ. $k=0$이면 직선 $2x+y-5=0$과 수직이다.",
    "choices": [
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄹ",
      "ㄱ, ㄷ, ㄹ",
      "ㄱ, ㄴ, ㄷ, ㄹ"
    ],
    "answer": "④",
    "solution": "ㄱ. $k=1$을 대입하면 $3y-6=0 \\implies y=2$이므로 $x$축에 평행한 직선이다. (참)\nㄴ. $k=-2$를 대입하면 $-3x+3=0 \\implies x=1$이므로 $y$축에 평행한 직선이다. (거짓)\nㄷ. 주어진 식을 $k$에 대하여 정리하면 $k(x+y-3)+(-x+2y-3)=0$이다. $x+y-3=0$과 $-x+2y-3=0$을 연립하면 $x=1, y=2$이므로 항상 점 $(1, 2)$를 지난다. (참)\nㄹ. $k=0$을 대입하면 $-x+2y-3=0$ (기울기 $\\dfrac{1}{2}$)이고, 직선 $2x+y-5=0$의 기울기는 $-2$이므로 두 기울기의 곱이 $-1$로 서로 수직이다. (참)\n따라서 옳은 것은 ㄱ, ㄷ, ㄹ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "정점을 지나는 직선의 성질 판별 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "k값 대입 및 항등식 정리만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "매개변수 $k$를 포함한 직선의 정점과 $k$값에 따른 평행·수직 조건을 보기별로 판별하는 문항이다.",
    "level": "중",
    "primaryMethod": "$k(x+y-3)+(-x+2y-3)=0$으로 묶어 정점 $(1, 2)$를 찾고 각 $k$값을 대입해 기울기를 확인한다.",
    "decisiveStep": "ㄱ, ㄷ, ㄹ이 참이고 ㄴ은 $k=-2$일 때 $x=1$($y$축 평행)이므로 거짓임을 확인한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "두 직선의 위치 관계",
      "l4": "평행"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LINE_RELATION",
      "templateKey": "TPL_RELATION_PARALLEL_PARAMETER",
      "why": "$k(x+y-3)+(-x+2y-3)=0$으로 묶어 정점 $(1, 2)$를 찾고 각 $k$값을 대입해 기울기를 확인한다."
    },
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER",
      "CC_SIMULTANEOUS_EQUATION"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "24_제일고_1학기_중간_고1_유사2_Q14",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $(k-1)x+(k+2)y-3k-3=0$에 대한 설명으로"
          }
        ],
        "method": [
          {
            "term": "기울기",
            "src": "solution",
            "quote": "두 기울기의 곱이 $-1$로 서로 수직이다.",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $(k-1)x+(k+2)y-3k-3=0$에 대한"
          }
        ],
        "condition": [
          {
            "term": "평행",
            "src": "stem",
            "quote": "$x$축에 평행한 직선이다."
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
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "conceptClusterKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "category": "직선의 방정식 > 두 직선의 위치 관계",
    "tags": [
      "직선의 방정식",
      "두 직선의 위치 관계",
      "수직"
    ],
    "content": "직선 $2x+ay-3=0$이 직선 $bx-4y+1=0$과 평행하고, 직선 $3x+(b-2)y+5=0$과는 수직일 때, 상수 $a$, $b$에 대하여 $a^2+b^2$의 값은? [4.5점]",
    "choices": [
      "$65$",
      "$50$",
      "$37$",
      "$26$",
      "$17$"
    ],
    "answer": "①",
    "solution": "직선 $2x+ay-3=0$과 $bx-4y+1=0$이 평행하므로\n$\\dfrac{2}{b}=\\dfrac{a}{-4}\\ne \\dfrac{-3}{1} \\implies ab=-8$\n또, 직선 $2x+ay-3=0$과 $3x+(b-2)y+5=0$이 수직이므로\n$2\\cdot 3+a(b-2)=0 \\implies 6+ab-2a=0$\n여기에 $ab=-8$을 대입하면 $6-8-2a=0 \\implies a=-1$이고 $b=8$이다. (일치 제외 조건 만족)\n따라서 $a^2+b^2=(-1)^2+8^2=1+64=65$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 직선의 평행과 수직 조건 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "계수 비 및 수직 조건 연립만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "한 직선이 다른 두 직선과 각각 평행·수직인 조건을 연립해 두 미정계수의 제곱합을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "평행 조건 $2(-4)-ab=0$과 수직 조건 $2\\cdot 3+a(b-2)=0$을 연립한다.",
    "decisiveStep": "$ab=-8$을 수직 조건에 대입해 $a=-1, b=8$을 구하고 $a^2+b^2=65$를 얻는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "두 직선의 위치 관계",
      "l4": "수직"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LINE_RELATION",
      "templateKey": "TPL_RELATION_PERPENDICULAR_PARAMETER",
      "why": "평행 조건 $2(-4)-ab=0$과 수직 조건 $2\\cdot 3+a(b-2)=0$을 연립한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_제일고_1학기_중간_고1_유사2_Q15",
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
            "term": "직각",
            "src": "stem",
            "quote": "수직일 때",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $2x+ay-3=0$이"
          }
        ],
        "condition": [
          {
            "term": "평행",
            "src": "stem",
            "quote": "직선 $bx-4y+1=0$과 평행하고"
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
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "conceptClusterKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "category": "직선의 방정식 > 두 직선의 위치 관계",
    "tags": [
      "직선의 방정식",
      "두 직선의 위치 관계",
      "교점"
    ],
    "content": "두 직선 $x+2y-5=0$, $2x-y-5=0$의 교점을 지나는 직선 중에서 점 $P(-1, 3)$과의 거리가 최대인 직선을 $l$이라 할 때, 직선 $l$의 $y$절편은? [4.6점]",
    "choices": [
      "$-5$",
      "$-3$",
      "$-1$",
      "$3$",
      "$5$"
    ],
    "answer": "①",
    "solution": "두 직선 $x+2y-5=0$과 $2x-y-5=0$을 연립하여 풀면 교점은 $Q(3, 1)$이다.\n점 $Q(3, 1)$을 지나는 직선 중에서 점 $P(-1, 3)$과의 거리가 최대인 직선 $l$은 직선 $PQ$에 수직인 직선이다.\n직선 $PQ$의 기울기는 $\\dfrac{1-3}{3-(-1)}=-\\dfrac{1}{2}$이므로 직선 $l$의 기울기는 $2$이다.\n점 $Q(3, 1)$을 지나고 기울기가 $2$인 직선 $l$의 방정식은\n$y-1=2(x-3) \\implies y=2x-5$\n따라서 직선 $l$의 $y$절편은 $-5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "교점을 지나는 직선 중 최대 거리 직선 심화 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "교점 계산과 수직 기울기 판정만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 직선의 교점을 지나는 직선 무리 중에서 특정 정점과의 거리가 최대인 직선이 교점과 정점을 잇는 선분에 수직임을 이용하는 심화 문항이다.",
    "level": "상",
    "primaryMethod": "교점 $Q(3, 1)$을 구하고, 선분 $PQ$에 수직이며 $Q$를 지나는 직선 $l$의 방정식을 세운다.",
    "decisiveStep": "$PQ$의 기울기 $-\\frac{1}{2}$에 수직인 기울기 $2$로 $y-1=2(x-3)$을 구해 $y$절편 $-5$를 얻는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "두 직선의 위치 관계",
      "l4": "교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LINE_RELATION",
      "templateKey": "TPL_RELATION_MULTIPLE_POSITION",
      "why": "교점 $Q(3, 1)$을 구하고, 선분 $PQ$에 수직이며 $Q$를 지나는 직선 $l$의 방정식을 세운다."
    },
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM",
      "CC_SIMULTANEOUS_EQUATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "questionUid": "24_제일고_1학기_중간_고1_유사2_Q16",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "y절편",
            "src": "stem",
            "quote": "직선 $l$의 $y$절편은?"
          }
        ],
        "method": [
          {
            "term": "직각",
            "src": "solution",
            "quote": "직선 $PQ$에 수직인 직선이다.",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "교점",
            "src": "stem",
            "quote": "두 직선 $x+2y-5=0$, $2x-y-5=0$의 교점을 지나는"
          }
        ],
        "condition": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "거리가 최대인 직선을 $l$이라 할 때",
            "evidenceType": "IMPLIED",
            "justification": "정점으로부터의 거리가 최대가 되는 직선 조건"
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
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-LINE_EQUATION",
    "conceptClusterKey": "H15-SA-10-LINE_EQUATION",
    "category": "직선의 방정식 > 직선의 방정식",
    "tags": [
      "직선의 방정식",
      "직선의 방정식",
      "두 점을 지나는 직선"
    ],
    "content": "두 점 $A(1, 4)$, $B(4, 2)$를 이은 선분 $AB$와 직선 $m(x+1)-(y-1)=0$이 만나도록 하는 실수 $m$의 값의 범위가 $\\alpha\\le m\\le \\beta$일 때, $\\beta-\\alpha$의 값은? [4.6점]",
    "choices": [
      "$\\dfrac{9}{10}$",
      "$\\dfrac{11}{10}$",
      "$\\dfrac{6}{5}$",
      "$\\dfrac{13}{10}$",
      "$\\dfrac{7}{5}$"
    ],
    "answer": "④",
    "solution": "직선 $m(x+1)-(y-1)=0$, 즉 $y-1=m(x+1)$은 실수 $m$의 값에 관계없이 항상 정점 $P(-1, 1)$을 지나고 기울기가 $m$인 직선이다.\n점 $A(1, 4)$를 지날 때의 기울기는 $\\dfrac{4-1}{1-(-1)}=\\dfrac{3}{2}$\n점 $B(4, 2)$를 지날 때의 기울기는 $\\dfrac{2-1}{4-(-1)}=\\dfrac{1}{5}$\n선분 $AB$와 만나기 위한 $m$의 값의 범위는 $\\dfrac{1}{5}\\le m\\le \\dfrac{3}{2}$이므로 $\\alpha=\\dfrac{1}{5}$, $\\beta=\\dfrac{3}{2}$이다.\n따라서 $\\beta-\\alpha=\\dfrac{3}{2}-\\dfrac{1}{5}=\\dfrac{13}{10}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "정점을 지나는 직선과 선분의 교점 범위 심화 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "양 끝점 기울기 비교만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "매개변수 $m$으로 표현된 직선의 정점을 찾아 선분 $AB$의 양 끝점을 지날 때의 기울기 범위를 구하는 심화 문항이다.",
    "level": "상",
    "primaryMethod": "직선 $y-1=m(x+1)$의 정점 $P(-1, 1)$을 찾고 기울기 $m_{PB}$와 $m_{PA}$를 구한다.",
    "decisiveStep": "$\\dfrac{1}{5}\\le m\\le \\dfrac{3}{2}$에서 $\\beta-\\alpha=\\dfrac{3}{2}-\\dfrac{1}{5}=\\dfrac{13}{10}$을 계산한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "직선의 방정식",
      "l4": "두 점을 지나는 직선"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LINE_EQUATION",
      "templateKey": "TPL_LINE_TWO_POINTS",
      "why": "직선 $y-1=m(x+1)$의 정점 $P(-1, 1)$을 찾고 기울기 $m_{PB}$와 $m_{PA}$를 구한다."
    },
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT",
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_제일고_1학기_중간_고1_유사2_Q17",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "차",
            "src": "stem",
            "quote": "$\\beta-\\alpha$의 값은?"
          }
        ],
        "method": [
          {
            "term": "기울기",
            "src": "solution",
            "quote": "기울기가 $m$인 직선이다.",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "선분",
            "src": "stem",
            "quote": "선분 $AB$와"
          }
        ],
        "condition": [
          {
            "term": "교점",
            "src": "stem",
            "quote": "만나도록 하는 실수 $m$의 값의 범위가",
            "evidenceType": "IMPLIED",
            "justification": "직선과 선분이 만나는 기울기 범위 조건"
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
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4.8,
    "questionType": "객관식",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-TRIANGLE_CENTROID_AREA",
    "conceptClusterKey": "H15-SA-09-TRIANGLE_CENTROID_AREA",
    "category": "평면좌표 > 삼각형의 무게중심",
    "tags": [
      "평면좌표",
      "삼각형의 무게중심",
      "좌표로 무게중심"
    ],
    "content": "$\\overline{AB}=6$, $\\overline{AC}=12$, $\\angle A=90^\\circ$인 직각삼각형 $ABC$의 내부의 점 $P$에 대하여 $\\overline{AP}^2+\\overline{BP}^2+\\overline{CP}^2$이 최소가 될 때, $\\overline{AP}^2$의 값은? [4.8점]",
    "choices": [
      "$16$",
      "$20$",
      "$24$",
      "$28$",
      "$32$"
    ],
    "answer": "②",
    "solution": "점 $A$를 원점 $(0, 0)$, 변 $AB$를 $x$축 위, 변 $AC$를 $y$축 위에 놓으면 $B(6, 0)$, $C(0, 12)$이다.\n점 $P(x, y)$라 하면\n$\\overline{AP}^2+\\overline{BP}^2+\\overline{CP}^2=(x^2+y^2)+\\{(x-6)^2+y^2\\}+\\{x^2+(y-12)^2\\}$\n$=3x^2-12x+3y^2-24y+180=3(x-2)^2+3(y-4)^2+120$\n따라서 $x=2, y=4$일 때, 즉 점 $P$가 삼각형 $ABC$의 무게중심 $(2, 4)$일 때 최소가 된다.\n그러므로 $\\overline{AP}^2=2^2+4^2=4+16=20$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "직각삼각형 ABC 내부에 임의의 점 P와 세 선분 AP, BP, CP가 연결된 도형은 2D 함수 플롯 엔진 미지원 영역이므로 작도 명세를 기술한다.",
      "spec": "꼭짓점 A에 직각 표식이 있는 직각삼각형 ABC(검정 실선, 면 채움 없음)에서 AB=6, AC=12 라벨을 표기하고, 내부 점 P와 세 선분 AP, BP, CP(파란색 점선)를 그린다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "좌표 설정 후 완전제곱식 변형만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직각삼각형 내부의 점에 대한 세 꼭짓점 거리 제곱합이 최소가 되는 점이 무게중심임을 도출하고 그 점까지의 거리 제곱 $\\overline{AP}^2$를 구하는 심화 문항이다.",
    "level": "상",
    "primaryMethod": "$A(0,0), B(6,0), C(0,12)$로 좌표평면에 놓아 최소점 $P$가 무게중심 $G(2, 4)$임을 보인다.",
    "decisiveStep": "$\\overline{AP}^2=2^2+4^2=20$을 계산한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "삼각형의 무게중심",
      "l4": "좌표로 무게중심"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COORD_CENTROID",
      "templateKey": "TPL_CENTROID_DIRECT",
      "why": "$A(0,0), B(6,0), C(0,12)$로 좌표평면에 놓아 최소점 $P$가 무게중심 $G(2, 4)$임을 보인다."
    },
    "crossConceptKeys": [
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_제일고_1학기_중간_고1_유사2_Q18",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "거리",
            "src": "stem",
            "quote": "$\\overline{AP}^2$의 값은?"
          }
        ],
        "method": [
          {
            "term": "무게중심",
            "src": "solution",
            "quote": "점 $P$가 삼각형 $ABC$의 무게중심 $(2, 4)$일 때 최소가 된다.",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "직각삼각형",
            "src": "stem",
            "quote": "직각삼각형 $ABC$의"
          }
        ],
        "condition": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "$\\overline{AP}^2+\\overline{BP}^2+\\overline{CP}^2$이 최소가 될 때",
            "evidenceType": "IMPLIED",
            "justification": "세 꼭짓점까지 거리의 제곱합이 최소가 되는 조건"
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
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 5.0,
    "questionType": "서술형",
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
      "다항식을 일차식으로 나누기"
    ],
    "content": "조립제법을 이용하여 다항식 $4x^3-4x^2+5x-3$을 $2x-1$로 나누었을 때의 몫과 나머지를 구하는 과정과 정답을 서술하시오. [5점]",
    "choices": [],
    "answer": "몫: $2x^2-x+2$, 나머지: $-1$",
    "solution": "$2x-1=2\\left(x-\\dfrac12\\right)$이므로 먼저 $x-\\dfrac12$로 나누는 조립제법을 시행한다.\n차수가 높은 항부터 계수는 $4,-4,5,-3$이고, 조립제법에 넣을 수는 $\\dfrac12$이다.\n맨 앞의 계수 $4$를 그대로 내려 쓴다.\n다음 값은 $-4+\\dfrac12\\cdot4=-2$이다.\n그다음 값은 $5+\\dfrac12\\cdot(-2)=4$이다.\n마지막 값은 $-3+\\dfrac12\\cdot4=-1$이다.\n따라서 $x-\\dfrac12$로 나눈 몫은 $4x^2-2x+4$, 나머지는 $-1$이다.\n$4x^3-4x^2+5x-3=\\left(x-\\dfrac12\\right)(4x^2-2x+4)-1$이다.\n$2x-1$로 나누려면 몫을 $2$로 나누어야 하므로\n$4x^3-4x^2+5x-3=(2x-1)(2x^2-x+2)-1$이다.\n따라서 구하는 몫은 $2x^2-x+2$, 나머지는 $-1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조립제법 변형 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "조립제법 항등식 변형만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차항의 계수가 $1$이 아닌 일차식 $2x-1$로 나눌 때 조립제법의 몫을 $2$로 나누어 보정하는 과정을 서술하는 문항이다.",
    "level": "중",
    "primaryMethod": "$x-\\frac{1}{2}$로 조립제법한 몫 $4x^2-2x+4$를 $2$로 나누어 $2x-1$로 나눈 몫 $2x^2-x+2$를 구한다.",
    "decisiveStep": "$4x^3-4x^2+5x-3=(2x-1)(2x^2-x+2)-1$로 정리해 몫과 나머지를 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 나눗셈",
      "l4": "다항식을 일차식으로 나누기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_DIVISION",
      "templateKey": "TPL_H1_POLY_DIVISION_EXECUTION",
      "why": "$x-\\frac{1}{2}$로 조립제법한 몫 $4x^2-2x+4$를 $2$로 나누어 $2x-1$로 나눈 몫 $2x^2-x+2$를 구한다."
    },
    "crossConceptKeys": [
      "CC_FACTORIZATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_제일고_1학기_중간_고1_유사2_Q19",
      "format": "서술형",
      "slots": {
        "goal": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "몫과 나머지를 구하는"
          }
        ],
        "method": [
          {
            "term": "조립제법",
            "src": "stem",
            "quote": "조립제법을 이용하여",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $4x^3-4x^2+5x-3$을"
          }
        ],
        "condition": [
          {
            "term": "다항식의나눗셈",
            "src": "stem",
            "quote": "$2x-1$로 나누었을 때의",
            "evidenceType": "IMPLIED",
            "justification": "일차식으로 다항식을 나누는 조건"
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
    "points": 6.0,
    "questionType": "서술형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-DISTANCE_ANGLE",
    "conceptClusterKey": "H15-SA-10-DISTANCE_ANGLE",
    "category": "직선의 방정식 > 점과 직선 사이의 거리",
    "tags": [
      "직선의 방정식",
      "점과 직선 사이의 거리",
      "도형의 넓이·최소거리"
    ],
    "content": "세 점 $O(0, 0)$, $A(4, 6)$, $B(8, 0)$을 꼭짓점으로 하는 삼각형 $OAB$의 넓이가 직선 $y=x-k$ ($k>0$)에 의하여 이등분될 때, 상수 $k$의 값을 구하는 과정과 정답을 서술하시오. [6점]",
    "choices": [],
    "answer": "$8-2\\sqrt{10}$",
    "solution": "삼각형 $OAB$의 넓이는 $\\dfrac{1}{2}\\times 8\\times 6=24$이므로 이등분된 넓이는 $12$이다.\n직선 $AB$는 두 점 $(4, 6), (8, 0)$을 지나므로 방정식은 $y=-\\dfrac{3}{2}x+12$이다.\n직선 $y=x-k$의 $x$절편은 $C(k, 0)$이고, $k>0$이므로 $0<k<8$에서 선분 $OB$ 및 선분 $AB$와 만난다.\n두 직선 $y=x-k$와 $y=-\\dfrac{3}{2}x+12$의 교점을 $Q$라 하면 $x=y+k$를 대입해\n$y=-\\dfrac{3}{2}(y+k)+12 \\implies \\dfrac{5}{2}y=12-\\dfrac{3}{2}k \\implies y=\\dfrac{24-3k}{5}$\n삼각형 $CBQ$의 넓이가 $12$이므로\n$\\dfrac{1}{2}(8-k)\\cdot \\dfrac{24-3k}{5}=12 \\implies \\dfrac{3}{10}(8-k)^2=12 \\implies (8-k)^2=40$\n$0<k<8$이므로 $8-k=2\\sqrt{10}$, 따라서 $k=8-2\\sqrt{10}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각형 넓이 이등분 직선 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "교점 좌표와 넓이 방정식 풀이만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각형의 넓이를 이등분하는 직선의 교점 좌표를 미지수로 표현해 넓이 방정식을 세워 푸는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "직선 $AB$의 방정식 $y=-\\frac{3}{2}x+12$와 $y=x-k$의 교점 $y$좌표 $\\frac{24-3k}{5}$를 구해 오른쪽 삼각형 넓이가 $12$가 되도록 한다.",
    "decisiveStep": "$\\dfrac{1}{2}(8-k)\\cdot\\dfrac{24-3k}{5}=12$에서 $(8-k)^2=40$을 풀어 $k=8-2\\sqrt{10}$을 얻는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "점과 직선 사이의 거리",
      "l4": "도형의 넓이·최소거리"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_POINT_LINE_DISTANCE",
      "templateKey": "TPL_DISTANCE_AREA_APPLICATION",
      "why": "직선 $AB$의 방정식 $y=-\\frac{3}{2}x+12$와 $y=x-k$의 교점 $y$좌표 $\\frac{24-3k}{5}$를 구해 오른쪽 삼각형 넓이가 $12$가 되도록 한다."
    },
    "crossConceptKeys": [
      "CC_COMPLETE_SQUARE",
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "24_제일고_1학기_중간_고1_유사2_Q20",
      "format": "서술형",
      "slots": {
        "goal": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "삼각형 $OAB$의 넓이가 직선 $y=x-k$ ($k>0$)에 의하여 이등분될 때, 상수 $k$의 값을 구하는"
          }
        ],
        "method": [
          {
            "term": "교점",
            "src": "solution",
            "quote": "두 직선 $y=x-k$와 $y=-\\dfrac{3}{2}x+12$의 교점을 $Q$라 하면",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "삼각형",
            "src": "stem",
            "quote": "삼각형 $OAB$의"
          }
        ],
        "condition": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "넓이가 직선 $y=x-k$ ($k>0$)에 의하여 이등분될 때"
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
    "points": 7.0,
    "questionType": "서술형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-DISTANCE_ANGLE",
    "conceptClusterKey": "H15-SA-10-DISTANCE_ANGLE",
    "category": "직선의 방정식 > 점과 직선 사이의 거리",
    "tags": [
      "직선의 방정식",
      "점과 직선 사이의 거리",
      "거리 공식"
    ],
    "content": "점 $(2, -1)$에서 직선 $4ax-3ay+a^2+4=0$ ($a\\ne 0$)에 이르는 거리가 $1$일 때, 모든 실수 $a$의 값을 구하는 과정과 정답을 서술하시오. [7점]",
    "choices": [],
    "answer": "$-8\\pm 2\\sqrt{15}$, $-3\\pm\\sqrt{5}$",
    "solution": "점 $(2, -1)$과 직선 $4ax-3ay+a^2+4=0$ 사이의 거리가 $1$이므로\n$\\dfrac{|8a+3a+a^2+4|}{\\sqrt{(4a)^2+(-3a)^2}}=1 \\implies |a^2+11a+4|=5|a|$\n1) $a>0$일 때: $a^2+11a+4=5a \\implies a^2+6a+4=0$에서 $a=-3\\pm\\sqrt{5}$인데 모두 음수이므로 부적합하다.\n2) $a<0$일 때: $|a^2+11a+4|=-5a$이므로\n(i) $a^2+11a+4=-5a \\implies a^2+16a+4=0 \\implies a=-8\\pm 2\\sqrt{15}$ (모두 음수)\n(ii) $a^2+11a+4=5a \\implies a^2+6a+4=0 \\implies a=-3\\pm\\sqrt{5}$ (모두 음수)\n따라서 모든 실수 $a$의 값은 $-8\\pm 2\\sqrt{15}$, $-3\\pm\\sqrt{5}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "점과 직선 사이의 거리 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "부호 분류 및 이차방정식 근의 공식으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점과 직선 사이의 거리 공식에서 절댓값과 부호($a>0, a<0$)를 모두 분류해 근을 빠짐없이 구하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "거리 공식 $\\frac{|a^2+11a+4|}{5|a|}=1$에서 $a>0$과 $a<0$으로 나누어 이차방정식을 푼다.",
    "decisiveStep": "$a<0$일 때 $a^2+16a+4=0$과 $a^2+6a+4=0$의 네 근이 모두 음수임을 확인한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "점과 직선 사이의 거리",
      "l4": "거리 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_POINT_LINE_DISTANCE",
      "templateKey": "TPL_POINT_LINE_DISTANCE_DIRECT",
      "why": "거리 공식 $\\frac{|a^2+11a+4|}{5|a|}=1$에서 $a>0$과 $a<0$으로 나누어 이차방정식을 푼다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_NEGATIVE",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "24_제일고_1학기_중간_고1_유사2_Q21",
      "format": "서술형",
      "slots": {
        "goal": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "모든 실수 $a$의 값을 구하는"
          }
        ],
        "method": [
          {
            "term": "절댓값",
            "src": "solution",
            "quote": "거리가 $1$이므로",
            "evidenceType": "IMPLIED",
            "justification": "점과 직선 사이의 거리 공식에서 절댓값 방정식을 풀어냄"
          }
        ],
        "given": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $4ax-3ay+a^2+4=0$ ($a\\ne 0$)에"
          }
        ],
        "condition": [
          {
            "term": "거리",
            "src": "stem",
            "quote": "이르는 거리가 $1$일 때"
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
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 7.0,
    "questionType": "서술형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "ADVANCED",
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
    "content": "다항식 $A(x)=x^4+ax^2+b$가 최고차항의 계수가 $1$이고 계수가 모두 정수인 두 이차다항식 $B(x), C(x)$의 곱 $A(x)=B(x)C(x)$로 인수분해된다. $B(x)$를 $C(x)$로 나누었을 때의 나머지가 $2$이고 $A(2)=48$이며, $A(x)$가 실수 범위에서 일차식의 인수를 갖지 않을 때, $a+b$의 값을 구하는 과정과 정답을 서술하시오. [7점]",
    "choices": [],
    "answer": "$14$",
    "solution": "$B(x), C(x)$는 모두 최고차항의 계수가 $1$인 이차다항식이므로 $B(x)$를 $C(x)$로 나눈 몫은 $1$이고, 나머지가 $2$이므로 $B(x)=C(x)+2$이다.\n$C(x)=x^2+px+q$ ($p, q$는 정수)라 하면 $B(x)=x^2+px+q+2$이다.\n$A(x)=B(x)C(x)$에서 $x^3$의 계수가 $2p=0$이므로 $p=0$이다.\n따라서 $C(x)=x^2+q$, $B(x)=x^2+q+2$이다.\n$A(2)=(4+q)(6+q)=48 \\implies q^2+10q-24=(q+12)(q-2)=0 \\implies q=2$ 또는 $q=-12$\n만약 $q=-12$이면 $C(x)=x^2-12$가 실수 범위에서 일차식의 인수를 가지므로 조건에 모순이다.\n따라서 $q=2$이고 $A(x)=(x^2+2)(x^2+4)=x^4+6x^2+8$이다.\n그러므로 $a=6$, $b=8$이므로 $a+b=14$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복이차식 인수분해 추론 고난도 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "나눗셈 관계식과 정수 조건 추론만으로 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복이차식의 정수 계수 인수분해와 나눗셈 나머지 조건, 실수 범위 일차인수 부재 조건을 종합해 다항식을 유일하게 결정하는 고난도 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "$B(x)=C(x)+2$와 $A(x)$가 짝수차항만 가짐을 이용해 $C(x)=x^2+q$로 두고 $A(2)=48$을 푼다.",
    "decisiveStep": "$(4+q)(6+q)=48$에서 $q=2$ 또는 $q=-12$ 중 일차인수가 없는 $q=2$를 택해 $a+b=14$를 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "이차식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
      "why": "$B(x)=C(x)+2$와 $A(x)$가 짝수차항만 가짐을 이용해 $C(x)=x^2+q$로 두고 $A(2)=48$을 푼다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER",
      "COND_REAL_COEFFICIENT",
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_제일고_1학기_중간_고1_유사2_Q22",
      "format": "서술형",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$a+b$의 값을 구하는"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "stem",
            "quote": "곱 $A(x)=B(x)C(x)$로 인수분해된다.",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $A(x)=x^4+ax^2+b$가"
          }
        ],
        "condition": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "$B(x)$를 $C(x)$로 나누었을 때의 나머지가 $2$이고"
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
