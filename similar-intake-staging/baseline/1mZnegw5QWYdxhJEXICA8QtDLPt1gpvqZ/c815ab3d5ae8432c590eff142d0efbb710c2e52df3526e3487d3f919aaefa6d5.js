/* 2025학년도 효천고 고1 1학기 중간고사 발전형 유사시험지 (유사2) */
window.examTitle = "25_효천고_1학기_중간_고1_유사2";
window.examDisplayTitle = "25_효천고_1학기_중간_고1_유사2";
window.examMeta = {
  "stem": "25_효천고_1학기_중간_고1_유사2",
  "sourceArchiveFile": "original/high/h1/1mid/25_효천고_1학기_중간_고1_기출.js",
  "examFolder": "1mid",
  "grade": "고1",
  "curriculum": "2022",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 23,
  "totalScore": 100,
  "generatedAt": "2026-11-28"
};

window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-01",
    "subUnitKey": "H22-C-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H22-C-01-POLYNOMIAL_BASIC",
    "category": "다항식의 연산 > 다항식의 곱셈",
    "tags": [
      "다항식의 연산",
      "다항식의 곱셈",
      "고차식 전개"
    ],
    "content": "다항식 $(x^2-2x+a)(x^2+bx-1)$의 전개식에서 $x^3$의 계수가 $1$이고 $x^2$의 계수가 $-5$일 때, 두 상수 $a, b$에 대하여 $a^2+b^2$의 값은? [4.0점]",
    "choices": [
      "$5$",
      "$10$",
      "$13$",
      "$17$",
      "$20$"
    ],
    "answer": "③",
    "solution": "주어진 식의 전개식에서 $x^3$ 항과 $x^2$ 항을 구하면\n$x^3$ 항: $(b-2)x^3$\n$x^2$ 항: $(-1-2b+a)x^2$\n$x^3$의 계수가 $1$이므로 $b-2=1\\implies b=3$\n$x^2$의 계수가 $-5$이므로 $-1-2(3)+a=-5\\implies a=2$\n따라서 $a^2+b^2=2^2+3^2=13$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 전개 계수 추출 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "특정 차수 계수 비교만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 이차다항식의 곱에서 $x^3$과 $x^2$ 항만 골라 전개해 미정계수 $a, b$를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$x^3$의 계수 $b-2=1$과 $x^2$의 계수 $-1-2b+a=-5$를 차례로 푼다.",
    "decisiveStep": "$b=3$, $a=2$를 구해 $a^2+b^2=13$을 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 곱셈",
      "l4": "고차식 전개"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
      "templateKey": "TPL_H1_POLY_OPERATION_DIRECT",
      "why": "$x^3$의 계수 $b-2=1$과 $x^2$의 계수 $-1-2b+a=-5$를 차례로 푼다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "25_효천고_1학기_중간_고1_유사2_Q01",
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
            "term": "계수비교",
            "src": "solution",
            "quote": "$x^3$의 계수가 $1$이므로 $b-2=1\\implies b=3$",
            "evidenceType": "IMPLIED",
            "justification": "전개식에서 특정 차수의 계수를 비교해 미정계수를 구함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $(x^2-2x+a)(x^2+bx-1)$의 전개식에서"
          }
        ],
        "condition": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "두 상수 $a, b$에 대하여"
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
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-02",
    "subUnitKey": "H22-C-02-CORE",
    "conceptClusterKey": "H22-C-02-CORE",
    "category": "항등식과 나머지정리 > 나머지정리",
    "tags": [
      "항등식과 나머지정리",
      "나머지정리",
      "일차식으로 나눈 나머지"
    ],
    "content": "다항식 $(x^2-3)f(x)$를 $x-2$로 나누었을 때의 나머지가 $4$일 때, 다항식 $(x+3)f(x)$를 $x-2$로 나누었을 때의 나머지는? [4.0점]",
    "choices": [
      "$12$",
      "$16$",
      "$20$",
      "$24$",
      "$28$"
    ],
    "answer": "③",
    "solution": "나머지정리에 의하여 $(2^2-3)f(2)=4$이므로 $f(2)=4$이다.\n따라서 $(x+3)f(x)$를 $x-2$로 나누었을 때의 나머지는\n$(2+3)f(2)=5\\times 4=20$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "나머지정리 수치대입 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$x=2$ 대입 두 번만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "나머지정리를 역으로 적용해 $f(2)$의 값을 구한 뒤 다른 변형 다항식의 나머지를 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "$(2^2-3)f(2)=4$에서 $f(2)=4$를 구하고 $(2+3)f(2)$를 계산한다.",
    "decisiveStep": "$f(2)=4$를 $(x+3)f(x)$에 대입해 $5\\times 4=20$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "일차식으로 나눈 나머지"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "$(2^2-3)f(2)=4$에서 $f(2)=4$를 구하고 $(2+3)f(2)$를 계산한다."
    },
    "crossConceptKeys": [
      "CC_REMAINDER_THEOREM",
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "25_효천고_1학기_중간_고1_유사2_Q02",
      "format": "객관식",
      "slots": {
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
            "quote": "나머지정리에 의하여 $(2^2-3)f(2)=4$이므로 $f(2)=4$이다.",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $(x^2-3)f(x)$를 $x-2$로 나누었을 때의 나머지가 $4$일 때"
          }
        ],
        "condition": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $(x+3)f(x)$를"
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
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-02",
    "subUnitKey": "H22-C-02-CORE",
    "conceptClusterKey": "H22-C-02-CORE",
    "category": "항등식과 나머지정리 > 항등식",
    "tags": [
      "항등식과 나머지정리",
      "항등식",
      "미정계수법"
    ],
    "content": "임의의 실수 $k$에 대하여 등식 $(a+2b)k+(a-b-6)=3k$가 성립할 때, 두 상수 $a, b$에 대하여 $ab$의 값은? [4.0점]",
    "choices": [
      "$-7$",
      "$-5$",
      "$-3$",
      "$-1$",
      "$1$"
    ],
    "answer": "②",
    "solution": "등식을 $k$에 대하여 정리하면 $(a+2b-3)k+(a-b-6)=0$이다.\n임의의 실수 $k$에 대하여 성립하므로 $k$에 대한 항등식이다.\n따라서 $a+2b-3=0$, $a-b-6=0$이므로 $a+2b=3$, $a-b=6$\n두 식을 빼면 $3b=-3\\implies b=-1$, $a=5$\n따라서 $ab=5\\cdot (-1)=-5$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "일차항등식 계수 비교 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "동류항 정리 후 연립일차방정식 풀이로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$k$에 대한 항등식의 일차항 계수와 상수항을 정리해 연립일차방정식으로 $a, b$를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$(a+2b-3)k+(a-b-6)=0$이 $k$에 대한 항등식이므로 $a+2b=3, a-b=6$을 연립한다.",
    "decisiveStep": "$a=5, b=-1$을 구해 $ab=-5$를 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "항등식",
      "l4": "미정계수법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
      "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE",
      "why": "$(a+2b-3)k+(a-b-6)=0$이 $k$에 대한 항등식이므로 $a+2b=3, a-b=6$을 연립한다."
    },
    "crossConceptKeys": [
      "CC_REMAINDER_THEOREM",
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "25_효천고_1학기_중간_고1_유사2_Q03",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "곱",
            "src": "stem",
            "quote": "$ab$의 값은?"
          }
        ],
        "method": [
          {
            "term": "항등식",
            "src": "solution",
            "quote": "임의의 실수 $k$에 대하여 성립하므로 $k$에 대한 항등식이다.",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "등식",
            "src": "stem",
            "quote": "등식 $(a+2b)k+(a-b-6)=3k$가 성립할 때"
          }
        ],
        "condition": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "두 상수 $a, b$에 대하여"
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
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-03",
    "subUnitKey": "H22-C-03-FACTORIZATION",
    "conceptClusterKey": "H22-C-03-FACTORIZATION",
    "category": "인수분해 > 인수분해 공식",
    "tags": [
      "인수분해",
      "인수분해 공식",
      "제곱식"
    ],
    "content": "다음 중 인수분해가 옳지 않은 것은? [4.0점]",
    "choices": [
      "$a^3+3a^2b+3ab^2+b^3=(a+b)^3$",
      "$x^4+x^2+1=(x^2+x+1)(x^2-x+1)$",
      "$a^2+b^2+4c^2-2ab-4bc+4ca=(a-b+2c)^2$",
      "$a^3-b^3=(a-b)(a^2+ab+b^2)$",
      "$x^3+y^3+z^3-3xyz=(x+y+z)(x^2+y^2+z^2+xy+yz+zx)$"
    ],
    "answer": "⑤",
    "solution": "① $(a+b)^3=a^3+3a^2b+3ab^2+b^3$ (옳다)\n② $(x^2+x+1)(x^2-x+1)=(x^2+1)^2-x^2=x^4+x^2+1$ (옳다)\n③ $(a-b+2c)^2=a^2+b^2+4c^2-2ab-4bc+4ca$ (옳다)\n④ $(a-b)(a^2+ab+b^2)=a^3-b^3$ (옳다)\n⑤ $x^3+y^3+z^3-3xyz=(x+y+z)(x^2+y^2+z^2-xy-yz-zx)$이므로 우변의 $xy, yz, zx$의 부호가 틀렸다.\n따라서 옳지 않은 것은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해 공식 진위 판별 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "공식 대조만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주요 곱셈·인수분해 공식의 항 부호를 대조해 세제곱 합 공식의 교대항 부호 오류를 판별하는 문항이다.",
    "level": "중",
    "primaryMethod": "다섯 개의 인수분해 등식에서 우변의 전개 결과 부호를 일일이 대조한다.",
    "decisiveStep": "⑤의 우변에서 $xy+yz+zx$ 앞 부호가 $-$가 아니라 $+$여서 $-3xyz$와 맞지 않음을 판별한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "제곱식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
      "why": "다섯 개의 인수분해 등식에서 우변의 전개 결과 부호를 일일이 대조한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "25_효천고_1학기_중간_고1_유사2_Q04",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "인수분해",
            "src": "stem",
            "quote": "인수분해가 옳지 않은 것은?"
          }
        ],
        "method": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "우변의 $xy, yz, zx$의 부호가 틀렸다.",
            "evidenceType": "IMPLIED",
            "justification": "인수분해 공식을 전개해 좌변과 비교하여 오류를 판별함"
          }
        ],
        "given": [
          {
            "term": "인수분해",
            "src": "stem",
            "quote": "다음 중 인수분해가"
          }
        ],
        "condition": [
          {
            "term": "인수분해",
            "src": "stem",
            "quote": "옳지 않은 것은?"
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
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-04",
    "subUnitKey": "H22-C-04-COMPLEX_BASIC",
    "conceptClusterKey": "H22-C-04-COMPLEX_BASIC",
    "category": "복소수 > 복소수의 뜻",
    "tags": [
      "복소수",
      "복소수의 뜻",
      "실수부·허수부"
    ],
    "content": "복소수 $z=(2a-1)+(a+4)i$의 실수부분과 허수부분의 합이 $9$일 때, $z\\bar{z}$의 값은? (단, $a$는 실수, $i=\\sqrt{-1}$이고 $\\bar{z}$는 $z$의 켤레복소수이다.) [4.0점]",
    "choices": [
      "$45$",
      "$48$",
      "$51$",
      "$54$",
      "$57$"
    ],
    "answer": "①",
    "solution": "$a$가 실수이므로 $z$의 실수부분은 $2a-1$, 허수부분은 $a+4$이다.\n$(2a-1)+(a+4)=9\\implies 3a+3=9\\implies a=2$\n따라서 $z=3+6i$, $\\bar{z}=3-6i$이므로\n$z\\bar{z}=(3+6i)(3-6i)=3^2+6^2=9+36=45$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 실수부·허수부와 켤레복소수 곱 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "일차방정식과 켤레복소수 곱 계산으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "미정계수 $a$를 포함한 복소수의 실수부분과 허수부분의 합 조건으로 $a$를 역산한 뒤 $z\\bar{z}$를 구한다.",
    "level": "중",
    "primaryMethod": "$(2a-1)+(a+4)=9$에서 $a=2$를 구하고 $z=3+6i$의 켤레곱 $z\\bar{z}$를 계산한다.",
    "decisiveStep": "$z\\bar{z}=3^2+6^2=45$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 뜻",
      "l4": "실수부·허수부"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION",
      "why": "$(2a-1)+(a+4)=9$에서 $a=2$를 구하고 $z=3+6i$의 켤레곱 $z\\bar{z}$를 계산한다."
    },
    "crossConceptKeys": [
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "25_효천고_1학기_중간_고1_유사2_Q05",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "곱",
            "src": "stem",
            "quote": "$z\\bar{z}$의 값은?"
          }
        ],
        "method": [
          {
            "term": "켤레복소수",
            "src": "solution",
            "quote": "$z\\bar{z}=(3+6i)(3-6i)=3^2+6^2=9+36=45$",
            "evidenceType": "IMPLIED",
            "justification": "z와 켤레복소수의 곱을 실수부 제곱+허수부 제곱으로 계산함"
          }
        ],
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "복소수 $z=(2a-1)+(a+4)i$의"
          }
        ],
        "condition": [
          {
            "term": "실수부분",
            "src": "stem",
            "quote": "실수부분과 허수부분의 합이 $9$일 때"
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
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-04",
    "subUnitKey": "H22-C-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H22-C-04-COMPLEX_OPERATION",
    "category": "복소수 > 복소수의 연산",
    "tags": [
      "복소수",
      "복소수의 연산",
      "켤레복소수"
    ],
    "content": "복소수 $z=3-4i$에 대하여 $(z+\\bar{z})i+(z-\\bar{z})$를 간단히 하면? (단, $i=\\sqrt{-1}$이고, $\\bar{z}$는 $z$의 켤레복소수이다.) [4.0점]",
    "choices": [
      "$-6i$",
      "$-2i$",
      "$2i$",
      "$6i$",
      "$14i$"
    ],
    "answer": "②",
    "solution": "$z=3-4i$의 켤레복소수는 $\\bar{z}=3+4i$이다.\n$z+\\bar{z}=(3-4i)+(3+4i)=6$\n$z-\\bar{z}=(3-4i)-(3+4i)=-8i$\n따라서 $(z+\\bar{z})i+(z-\\bar{z})=6i+(-8i)=-2i$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "켤레복소수 사칙연산 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "합과 차 계산만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복소수 $z$와 켤레복소수 $\\bar{z}$의 합·차를 구해 허수단위 $i$를 결합한 식을 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "$z+\\bar{z}=6$과 $z-\\bar{z}=-8i$를 각각 구해 $(z+\\bar{z})i+(z-\\bar{z})$에 대입한다.",
    "decisiveStep": "$6i+(-8i)=-2i$를 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 연산",
      "l4": "켤레복소수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_CONJUGATE_NORM",
      "why": "$z+\\bar{z}=6$과 $z-\\bar{z}=-8i$를 각각 구해 $(z+\\bar{z})i+(z-\\bar{z})$에 대입한다."
    },
    "crossConceptKeys": [
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "25_효천고_1학기_중간_고1_유사2_Q06",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$(z+\\bar{z})i+(z-\\bar{z})$를 간단히 하면?"
          }
        ],
        "method": [
          {
            "term": "켤레복소수",
            "src": "solution",
            "quote": "$z=3-4i$의 켤레복소수는 $\\bar{z}=3+4i$이다.",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "복소수 $z=3-4i$에 대하여"
          }
        ],
        "condition": [
          {
            "term": "켤레복소수",
            "src": "stem",
            "quote": "$\\bar{z}$는 $z$의 켤레복소수이다."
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
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-01",
    "subUnitKey": "H22-C-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H22-C-01-POLYNOMIAL_BASIC",
    "category": "다항식의 연산 > 다항식의 곱셈",
    "tags": [
      "다항식의 연산",
      "다항식의 곱셈",
      "곱셈공식"
    ],
    "content": "오른쪽 직육면체에서 모든 모서리의 길이의 합이 $44$이고 겉넓이가 $72$일 때, 이 직육면체의 대각선의 길이는? [4.0점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "⑤",
    "solution": "직육면체의 가로, 세로, 높이를 각각 $a, b, c$라 하자.\n모든 모서리의 길이의 합이 $44$이므로 $4(a+b+c)=44\\implies a+b+c=11$\n겉넓이가 $72$이므로 $2(ab+bc+ca)=72$\n구하는 대각선의 길이는 $\\sqrt{a^2+b^2+c^2}$이므로\n$a^2+b^2+c^2=(a+b+c)^2-2(ab+bc+ca)=11^2-72=121-72=49$\n따라서 대각선의 길이는 $\\sqrt{49}=7$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "3차원 직육면체 겨냥도와 내부 대각선 도형은 2D 함수 플롯 엔진 미지원 영역이므로 작도 명세를 기술한다.",
      "spec": "가로 a, 세로 b, 높이 c인 직육면체 겨냥도(보이는 모서리 실선, 가려진 모서리 점선, 면 채움 없음)를 그리고 왼쪽 아래 앞 꼭짓점에서 오른쪽 위 뒤 꼭짓점을 잇는 대각선을 빨간색 실선으로 표시한다. 각 모서리 옆에 a, b, c 라벨을 붙인다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈 공식 변형 계산만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직육면체의 모서리 합과 겉넓이 조건에서 곱셈 공식 변형으로 대각선의 길이를 역산하는 문항이다.",
    "level": "중",
    "primaryMethod": "$a+b+c=11$과 $2(ab+bc+ca)=72$를 이용해 $\\sqrt{a^2+b^2+c^2}=\\sqrt{(a+b+c)^2-2(ab+bc+ca)}$를 구한다.",
    "decisiveStep": "$\\sqrt{121-72}=\\sqrt{49}=7$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
      "templateKey": "TPL_H1_FORMULA_SYMMETRIC",
      "why": "$a+b+c=11$과 $2(ab+bc+ca)=72$를 이용해 $\\sqrt{a^2+b^2+c^2}=\\sqrt{(a+b+c)^2-2(ab+bc+ca)}$를 구한다."
    },
    "crossConceptKeys": [
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "25_효천고_1학기_중간_고1_유사2_Q07",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "대각선",
            "src": "stem",
            "quote": "이 직육면체의 대각선의 길이는?"
          }
        ],
        "method": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "$a^2+b^2+c^2=(a+b+c)^2-2(ab+bc+ca)=11^2-72=121-72=49$",
            "evidenceType": "IMPLIED",
            "justification": "세 변 제곱합 곱셈 공식을 변형해 대각선 길이 제곱을 계산함"
          }
        ],
        "given": [
          {
            "term": "직육면체",
            "src": "stem",
            "quote": "직육면체에서 모든 모서리의 길이의 합이 $44$이고 겉넓이가 $72$일 때"
          }
        ],
        "condition": [
          {
            "term": "겉넓이",
            "src": "stem",
            "quote": "겉넓이가 $72$일 때"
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
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-02",
    "subUnitKey": "H22-C-02-CORE",
    "conceptClusterKey": "H22-C-02-CORE",
    "category": "항등식과 나머지정리 > 인수정리",
    "tags": [
      "항등식과 나머지정리",
      "인수정리",
      "미정계수 결정"
    ],
    "content": "다항식 $f(x)=x^3+ax^2+bx+4$가 $(x-1)^2$으로 나누어떨어질 때, $f(x)$를 $x+2$로 나누었을 때의 나머지는? (단, $a, b$는 상수) [4.0점]",
    "choices": [
      "$12$",
      "$15$",
      "$18$",
      "$21$",
      "$24$"
    ],
    "answer": "③",
    "solution": "$f(x)$는 최고차항의 계수가 $1$인 삼차다항식이고 $(x-1)^2$으로 나누어떨어지므로\n$f(x)=(x-1)^2(x+c)$ ($c$는 상수)로 놓을 수 있다.\n상수항을 비교하면 $(-1)^2\\cdot c=4\\implies c=4$이다.\n따라서 $f(x)=(x-1)^2(x+4)$이므로 $x+2$로 나누었을 때의 나머지는\n$f(-2)=(-2-1)^2(-2+4)=9\\times 2=18$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "인수정리와 계수 비교 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수 형태 설정 후 상수항 비교만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차다항식이 $(x-1)^2$을 인수로 가질 때 상수항 비교로 남은 일차인수 $(x+4)$를 바로 결정해 나머지를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$f(x)=(x-1)^2(x+c)$로 놓고 상수항 $c=4$를 구한 뒤 $f(-2)$를 계산한다.",
    "decisiveStep": "$f(x)=(x-1)^2(x+4)$에 $x=-2$를 대입해 $9\\times 2=18$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "인수정리",
      "l4": "미정계수 결정"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "$f(x)=(x-1)^2(x+c)$로 놓고 상수항 $c=4$를 구한 뒤 $f(-2)$를 계산한다."
    },
    "crossConceptKeys": [
      "CC_REMAINDER_THEOREM",
      "CC_FACTOR_THEOREM",
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "25_효천고_1학기_중간_고1_유사2_Q08",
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
            "term": "인수정리",
            "src": "solution",
            "quote": "$f(x)=(x-1)^2(x+c)$ ($c$는 상수)로 놓을 수 있다.",
            "evidenceType": "IMPLIED",
            "justification": "인수정리를 이용해 삼차식을 완전제곱식과 일차식의 곱으로 설정함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $f(x)=x^3+ax^2+bx+4$가"
          }
        ],
        "condition": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "$a, b$는 상수"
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
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-03",
    "subUnitKey": "H22-C-03-FACTORIZATION",
    "conceptClusterKey": "H22-C-03-FACTORIZATION",
    "category": "인수분해 > 인수분해의 활용",
    "tags": [
      "인수분해",
      "인수분해의 활용",
      "조건식"
    ],
    "content": "삼각형의 세 변의 길이 $a, b, c$에 대하여 $a^2+b^2+c^2-ab-bc-ca=0$이 성립하고 이 삼각형의 넓이가 $9\\sqrt{3}$일 때, 이 삼각형의 둘레의 길이는? [4.0점]",
    "choices": [
      "$9$",
      "$12$",
      "$15$",
      "$18$",
      "$21$"
    ],
    "answer": "④",
    "solution": "주어진 식을 변형하면\n$\\dfrac{1}{2}\\{(a-b)^2+(b-c)^2+(c-a)^2\\}=0$\n$a, b, c$는 실수이므로 $a-b=0, b-c=0, c-a=0$, 즉 $a=b=c$인 정삼각형이다.\n한 변의 길이가 $a$인 정삼각형의 넓이는 $\\dfrac{\\sqrt{3}}{4}a^2$이므로\n$\\dfrac{\\sqrt{3}}{4}a^2=9\\sqrt{3}\\implies a^2=36\\implies a=6$ ($a>0$)\n따라서 이 삼각형의 둘레의 길이는 $3a=18$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각형 변 조건식과 정삼각형 넓이 결합 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "완전제곱식 변형과 정삼각형 넓이 공식만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각형 변의 조건식 $a^2+b^2+c^2-ab-bc-ca=0$을 완전제곱식 합으로 변형해 정삼각형임을 보이고 넓이에서 둘레를 역산한다.",
    "level": "중",
    "primaryMethod": "$\\frac{1}{2}\\{(a-b)^2+(b-c)^2+(c-a)^2\\}=0\\implies a=b=c$를 얻고 $\\frac{\\sqrt{3}}{4}a^2=9\\sqrt{3}$을 푼다.",
    "decisiveStep": "$a=6$을 구해 둘레 $3a=18$을 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해의 활용",
      "l4": "조건식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_APPLICATION",
      "why": "$\\frac{1}{2}\\{(a-b)^2+(b-c)^2+(c-a)^2\\}=0\\implies a=b=c$를 얻고 $\\frac{\\sqrt{3}}{4}a^2=9\\sqrt{3}$을 푼다."
    },
    "crossConceptKeys": [
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "25_효천고_1학기_중간_고1_유사2_Q09",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "둘레",
            "src": "stem",
            "quote": "이 삼각형의 둘레의 길이는?"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "$\\dfrac{1}{2}\\{(a-b)^2+(b-c)^2+(c-a)^2\\}=0$",
            "evidenceType": "IMPLIED",
            "justification": "세 완전제곱식의 합으로 변형해 정삼각형 조건을 도출함"
          }
        ],
        "given": [
          {
            "term": "삼각형",
            "src": "stem",
            "quote": "삼각형의 세 변의 길이 $a, b, c$에 대하여"
          }
        ],
        "condition": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "이 삼각형의 넓이가 $9\\sqrt{3}$일 때"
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
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-03",
    "subUnitKey": "H22-C-03-FACTORIZATION",
    "conceptClusterKey": "H22-C-03-FACTORIZATION",
    "category": "인수분해 > 인수분해 공식",
    "tags": [
      "인수분해",
      "인수분해 공식",
      "이차식"
    ],
    "content": "다항식 $x^2-xy-2y^2+x+7y-6$이 $(x+ay+b)(x+cy+d)$로 인수분해될 때, 네 상수 $a, b, c, d$에 대하여 $a+b+c+d$의 값은? [4.0점]",
    "choices": [
      "$-3$",
      "$-2$",
      "$-1$",
      "$0$",
      "$1$"
    ],
    "answer": "④",
    "solution": "주어진 식을 $x$에 대하여 내림차순으로 정리하면\n$x^2-(y-1)x-(2y^2-7y+6)$\n$=x^2-(y-1)x-(2y-3)(y-2)$\n$=(x-2y+3)(x+y-2)$\n따라서 $\\{(a, b), (c, d)\\}=\\{(-2, 3), (1, -2)\\}$이므로\n$a+b+c+d=(-2)+3+1+(-2)=0$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이변수 이차다항식 인수분해 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "내림차순 정리 및 크로스 인수분해로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이변수 이차다항식을 한 문자에 대해 내림차순 정리해 두 일차식의 곱으로 인수분해한 뒤 계수의 합을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$x$에 대해 내림차순 정리 $x^2-(y-1)x-(2y^2-7y+6)$을 인수분해한다.",
    "decisiveStep": "$(x-2y+3)(x+y-2)$를 얻어 $a+b+c+d=-2+3+1-2=0$을 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "이차식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
      "why": "$x$에 대해 내림차순 정리 $x^2-(y-1)x-(2y^2-7y+6)$을 인수분해한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "25_효천고_1학기_중간_고1_유사2_Q10",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$a+b+c+d$의 값은?"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "$=(x-2y+3)(x+y-2)$",
            "evidenceType": "IMPLIED",
            "justification": "x에 대한 내림차순 정리 후 상수항을 인수분해하여 전체를 인수분해함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $x^2-xy-2y^2+x+7y-6$이"
          }
        ],
        "condition": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "네 상수 $a, b, c, d$에 대하여"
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
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-04",
    "subUnitKey": "H22-C-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H22-C-04-COMPLEX_OPERATION",
    "category": "복소수 > 복소수의 연산",
    "tags": [
      "복소수",
      "복소수의 연산",
      "사칙연산"
    ],
    "content": "복소수 $z=\\dfrac{a+3i}{1-2i}$의 실수부분과 허수부분이 서로 같을 때, 실수 $a$의 값은? (단, $i=\\sqrt{-1}$) [4.0점]",
    "choices": [
      "$-9$",
      "$-7$",
      "$-5$",
      "$-3$",
      "$-1$"
    ],
    "answer": "①",
    "solution": "분모와 분자에 $1+2i$를 곱하여 실수화하면\n$z=\\dfrac{(a+3i)(1+2i)}{(1-2i)(1+2i)}=\\dfrac{(a-6)+(2a+3)i}{5}$\n실수부분과 허수부분이 서로 같으므로\n$\\dfrac{a-6}{5}=\\dfrac{2a+3}{5}\\implies a-6=2a+3\\implies a=-9$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 분모 실수화 및 실수부·허수부 비교 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "켤레복소수 곱셈 후 일차방정식 풀이로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분수 꼴 복소수의 분모를 실수화한 뒤 실수부분과 허수부분이 서로 같다는 조건으로 $a$를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "분모·분자에 $1+2i$를 곱해 $\\frac{(a-6)+(2a+3)i}{5}$로 정리하고 $a-6=2a+3$을 푼다.",
    "decisiveStep": "$a-6=2a+3\\implies a=-9$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 연산",
      "l4": "사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION",
      "why": "분모·분자에 $1+2i$를 곱해 $\\frac{(a-6)+(2a+3)i}{5}$로 정리하고 $a-6=2a+3$을 푼다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "25_효천고_1학기_중간_고1_유사2_Q11",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 $a$의 값은?"
          }
        ],
        "method": [
          {
            "term": "켤레복소수",
            "src": "solution",
            "quote": "분모와 분자에 $1+2i$를 곱하여 실수화하면",
            "evidenceType": "IMPLIED",
            "justification": "분모의 켤레복소수를 곱해 실수부분과 허수부분을 분리함"
          }
        ],
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "복소수 $z=\\dfrac{a+3i}{1-2i}$의"
          }
        ],
        "condition": [
          {
            "term": "실수부분",
            "src": "stem",
            "quote": "실수부분과 허수부분이 서로 같을 때"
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
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-04",
    "subUnitKey": "H22-C-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H22-C-04-COMPLEX_OPERATION",
    "category": "복소수 > i의 거듭제곱",
    "tags": [
      "복소수",
      "i의 거듭제곱",
      "주기성"
    ],
    "content": "$\\left(\\dfrac{1+i}{\\sqrt{2}}\\right)^{10}+\\left(\\dfrac{\\sqrt{2}}{1+i}\\right)^{14}$의 값은? (단, $i=\\sqrt{-1}$) [4.0점]",
    "choices": [
      "$0$",
      "$2i$",
      "$-2i$",
      "$2$",
      "$-2$"
    ],
    "answer": "②",
    "solution": "$\\left(\\dfrac{1+i}{\\sqrt{2}}\\right)^2=\\dfrac{1+2i+i^2}{2}=i$이고,\n$\\dfrac{\\sqrt{2}}{1+i}=\\dfrac{\\sqrt{2}(1-i)}{2}=\\dfrac{1-i}{\\sqrt{2}}$이므로 $\\left(\\dfrac{\\sqrt{2}}{1+i}\\right)^2=\\dfrac{1-2i+i^2}{2}=-i$이다.\n따라서 구하는 값은\n$i^5+(-i)^7=i-i^7=i-(-i)=2i$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 거듭제곱의 주기성 계산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "제곱값 계산 후 $i$의 주기성 적용으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\left(\\frac{1+i}{\\sqrt{2}}\\right)^2=i$와 역수의 성질을 이용해 서로 다른 짝수 차수의 거듭제곱 합을 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "$z^2=i$, $\\frac{\\sqrt{2}}{1+i}=\\bar{z}$이므로 $(\\bar{z})^2=-i$임을 이용해 각각 $10$제곱과 $14$제곱을 계산한다.",
    "decisiveStep": "$i^5+(-i)^7=i+i=2i$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "주기성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
      "templateKey": "TPL_H1_COMPLEX_I_PERIOD",
      "why": "$z^2=i$, $\\frac{\\sqrt{2}}{1+i}=\\bar{z}$이므로 $(\\bar{z})^2=-i$임을 이용해 각각 $10$제곱과 $14$제곱을 계산한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "25_효천고_1학기_중간_고1_유사2_Q12",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$\\left(\\dfrac{1+i}{\\sqrt{2}}\\right)^{10}+\\left(\\dfrac{\\sqrt{2}}{1+i}\\right)^{14}$의 값은?"
          }
        ],
        "method": [
          {
            "term": "주기",
            "src": "solution",
            "quote": "$i^5+(-i)^7=i-i^7=i-(-i)=2i$",
            "evidenceType": "IMPLIED",
            "justification": "제곱이 i, -i임을 이용해 4주기로 차수를 낮춤"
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
            "term": "거듭제곱",
            "src": "stem",
            "quote": "$\\left(\\dfrac{1+i}{\\sqrt{2}}\\right)^{10}+\\left(\\dfrac{\\sqrt{2}}{1+i}\\right)^{14}$"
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
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_EQUATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_EQUATION",
    "category": "이차방정식 > 근과 계수의 관계",
    "tags": [
      "이차방정식",
      "근과 계수의 관계",
      "근으로 방정식 구성"
    ],
    "content": "이차방정식 $2x^2-4x+3=0$의 두 근을 $\\alpha, \\beta$라 하자. 두 수 $\\dfrac{1}{\\alpha}, \\dfrac{1}{\\beta}$을 두 근으로 하고 $x^2$의 계수가 $3$인 이차방정식이 $3x^2+ax+b=0$일 때, $a+b$의 값은? (단, $a, b$는 실수) [4.0점]",
    "choices": [
      "$-8$",
      "$-6$",
      "$-4$",
      "$-2$",
      "$0$"
    ],
    "answer": "④",
    "solution": "근과 계수의 관계에 의하여 $\\alpha+\\beta=2$, $\\alpha\\beta=\\dfrac{3}{2}$이다.\n두 수 $\\dfrac{1}{\\alpha}, \\dfrac{1}{\\beta}$의 합과 곱은\n$\\dfrac{1}{\\alpha}+\\dfrac{1}{\\beta}=\\dfrac{\\alpha+\\beta}{\\alpha\\beta}=\\dfrac{2}{\\frac{3}{2}}=\\dfrac{4}{3}$, $\\dfrac{1}{\\alpha}\\cdot\\dfrac{1}{\\beta}=\\dfrac{2}{3}$\n$x^2$의 계수가 $3$인 이차방정식은\n$3\\left(x^2-\\dfrac{4}{3}x+\\dfrac{2}{3}\\right)=3x^2-4x+2=0$\n따라서 $a=-4$, $b=2$이므로 $a+b=-2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계를 이용한 이차방정식 작성 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "합과 곱 계산만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 이차방정식의 두 근의 역수를 두 근으로 하는 새 이차방정식을 근과 계수의 관계로 구성하는 문항이다.",
    "level": "중",
    "primaryMethod": "$\\alpha+\\beta=2, \\alpha\\beta=\\frac{3}{2}$에서 $\\frac{1}{\\alpha}+\\frac{1}{\\beta}=\\frac{4}{3}$, $\\frac{1}{\\alpha\\beta}=\\frac{2}{3}$을 구해 최고차항 계수 $3$을 곱한다.",
    "decisiveStep": "$3x^2-4x+2=0$에서 $a=-4, b=2$를 구해 $a+b=-2$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근으로 방정식 구성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_TRANSFORMED_ROOT",
      "why": "$\\alpha+\\beta=2, \\alpha\\beta=\\frac{3}{2}$에서 $\\frac{1}{\\alpha}+\\frac{1}{\\beta}=\\frac{4}{3}$, $\\frac{1}{\\alpha\\beta}=\\frac{2}{3}$을 구해 최고차항 계수 $3$을 곱한다."
    },
    "crossConceptKeys": [
      "CC_VIETA_FORMULAS_QUADRATIC"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "25_효천고_1학기_중간_고1_유사2_Q13",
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
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계에 의하여 $\\alpha+\\beta=2$, $\\alpha\\beta=\\dfrac{3}{2}$이다.",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $2x^2-4x+3=0$의 두 근을 $\\alpha, \\beta$라 하자."
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "$a, b$는 실수"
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
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_EQUATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_EQUATION",
    "category": "이차방정식 > 근과 계수의 관계",
    "tags": [
      "이차방정식",
      "근과 계수의 관계",
      "근의 합·곱"
    ],
    "content": "$x$에 대한 이차방정식 $x^2-kx+k+3=0$의 두 근의 차가 $2$가 되도록 하는 모든 실수 $k$의 값의 합은? [4.0점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "①",
    "solution": "두 근을 $\\alpha, \\beta$라 하면 근과 계수의 관계에 의하여 $\\alpha+\\beta=k$, $\\alpha\\beta=k+3$이다.\n두 근의 차가 $2$이므로 $|\\alpha-\\beta|=2$, 즉 $(\\alpha-\\beta)^2=4$이다.\n$(\\alpha+\\beta)^2-4\\alpha\\beta=k^2-4(k+3)=4\\implies k^2-4k-16=0$\n$k$에 대한 이차방정식의 판별식 $\\dfrac{D}{4}=(-2)^2-(-16)=20>0$이므로 서로 다른 두 실수 $k$가 존재한다.\n이때 실수 $k$에 대해 원래 방정식의 판별식은 $k^2-4(k+3)=4>0$이므로 두 근 $\\alpha, \\beta$는 모두 실수이다.\n따라서 근과 계수의 관계에 의하여 모든 실수 $k$의 값의 합은 $4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식 두 근의 차와 근과 계수의 관계 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대칭식 변형과 이차방정식 근과 계수의 관계로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식의 두 근의 차 조건을 근과 계수의 관계와 곱셈 공식 변형으로 $k$에 대한 이차방정식으로 전환해 합을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$(\\alpha-\\beta)^2=(\\alpha+\\beta)^2-4\\alpha\\beta=k^2-4(k+3)=4$를 세우고 판별식을 확인한다.",
    "decisiveStep": "$k^2-4k-16=0$의 판별식이 양수임을 확인한 뒤 두 실근의 합 $4$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근의 합·곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE",
      "why": "$(\\alpha-\\beta)^2=(\\alpha+\\beta)^2-4\\alpha\\beta=k^2-4(k+3)=4$를 세우고 판별식을 확인한다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_VIETA_FORMULAS_QUADRATIC"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "25_효천고_1학기_중간_고1_유사2_Q14",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "모든 실수 $k$의 값의 합은?"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계에 의하여 $\\alpha+\\beta=k$, $\\alpha\\beta=k+3$이다.",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "$x$에 대한 이차방정식 $x^2-kx+k+3=0$의"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "모든 실수 $k$의 값의 합은?"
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
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-02",
    "subUnitKey": "H22-C-02-CORE",
    "conceptClusterKey": "H22-C-02-CORE",
    "category": "항등식과 나머지정리 > 나머지정리",
    "tags": [
      "항등식과 나머지정리",
      "나머지정리",
      "일차식으로 나눈 나머지"
    ],
    "content": "다항식 $x^{2026}-x+3$을 $x-1$로 나누었을 때의 몫을 $Q(x)$, 나머지를 $R$이라 하자. $Q(-1)+R$의 값은? [4.0점]",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "③",
    "solution": "나눗셈 항등식을 세우면\n$x^{2026}-x+3=(x-1)Q(x)+R$\n양변에 $x=1$을 대입하면 $1-1+3=R\\implies R=3$\n양변에 $x=-1$을 대입하면 $(-1)^{2026}-(-1)+3=(-1-1)Q(-1)+3$\n$5=-2Q(-1)+3\\implies 2Q(-1)=-2\\implies Q(-1)=-1$\n따라서 $Q(-1)+R=-1+3=2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "고차식 나눗셈 항등식 수치대입 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$x=1, -1$ 대입만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "고차다항식 나눗셈 항등식에 $x=1$과 $x=-1$을 차례로 대입해 나머지 $R$과 몫의 함숫값 $Q(-1)$을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$x^{2026}-x+3=(x-1)Q(x)+R$에 $x=1$을 대입해 $R=3$을 구하고, $x=-1$을 대입해 $Q(-1)$을 구한다.",
    "decisiveStep": "$5=-2Q(-1)+3\\implies Q(-1)=-1$을 구해 $Q(-1)+R=2$를 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "일차식으로 나눈 나머지"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "$x^{2026}-x+3=(x-1)Q(x)+R$에 $x=1$을 대입해 $R=3$을 구하고, $x=-1$을 대입해 $Q(-1)$을 구한다."
    },
    "crossConceptKeys": [
      "CC_REMAINDER_THEOREM",
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "25_효천고_1학기_중간_고1_유사2_Q15",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$Q(-1)+R$의 값은?"
          }
        ],
        "method": [
          {
            "term": "수치대입법",
            "src": "solution",
            "quote": "양변에 $x=1$을 대입하면 $1-1+3=R\\implies R=3$",
            "evidenceType": "IMPLIED",
            "justification": "항등식에 x=1과 x=-1을 대입하여 R과 Q(-1)을 구함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $x^{2026}-x+3$을 $x-1$로 나누었을 때의"
          }
        ],
        "condition": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "몫을 $Q(x)$, 나머지를 $R$이라 하자."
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
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_EQUATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_EQUATION",
    "category": "이차방정식 > 복소수 근",
    "tags": [
      "이차방정식",
      "복소수 근",
      "허근"
    ],
    "content": "계수가 실수인 이차방정식 $x^2+ax+b=0$의 한 근이 $3-2i$일 때, 이차방정식 $x^2-2ax+b+k=0$이 서로 다른 두 실근을 갖도록 하는 짝수인 자연수 $k$의 개수는? (단, $i=\\sqrt{-1}$) [4.0점]",
    "choices": [
      "$11$",
      "$12$",
      "$13$",
      "$14$",
      "$15$"
    ],
    "answer": "①",
    "solution": "계수가 실수인 이차방정식의 한 근이 $3-2i$이므로 다른 한 근은 $3+2i$이다.\n근과 계수의 관계에 의하여\n$-a=(3-2i)+(3+2i)=6\\implies a=-6$\n$b=(3-2i)(3+2i)=9+4=13$\n이를 두 번째 이차방정식에 대입하면 $x^2+12x+13+k=0$이다.\n서로 다른 두 실근을 가지려면 판별식 $\\dfrac{D}{4}>0$이어야 하므로\n$\\dfrac{D}{4}=6^2-(13+k)=23-k>0\\implies k<23$\n$23$보다 작은 짝수인 자연수 $k$는 $2, 4, 6, \\dots, 22$로 총 $11$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "켤레근과 이차방정식 판별식 결합 문항이다."
    },
    "solutionPlan": {
      "kind": "polynomial-spike-v1",
      "title": "짝수 판별식 D/4 = 23 - k > 0의 범위",
      "width": 360,
      "height": 220,
      "domain": [
        0,
        26
      ],
      "range": [
        -5,
        25
      ],
      "functions": [
        {
          "expr": "23 - x",
          "label": "D/4 = 23 - k",
          "color": "#2563eb"
        }
      ],
      "points": [
        {
          "x": 23,
          "y": 0,
          "label": "k = 23 (경계)"
        }
      ],
      "axes": true,
      "grid": true
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실계수 이차방정식의 켤레근으로 $a, b$를 구한 뒤 새 이차방정식의 판별식 부등식에서 짝수 자연수 개수를 세는 문항이다.",
    "level": "중",
    "primaryMethod": "두 근 $3\\mp 2i$로 $a=-6, b=13$을 구하고 $x^2+12x+13+k=0$의 판별식 $\\frac{D}{4}>0$을 푼다.",
    "decisiveStep": "$23-k>0\\implies k<23$을 만족하는 짝수 자연수 $k$가 $2, 4, \\dots, 22$로 $11$개임을 센다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "복소수 근",
      "l4": "허근"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
      "templateKey": "TPL_H1_COMPLEX_CONJUGATE_ROOT_EQUATION",
      "why": "두 근 $3\\mp 2i$로 $a=-6, b=13$을 구하고 $x^2+12x+13+k=0$의 판별식 $\\frac{D}{4}>0$을 푼다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_VIETA_FORMULAS_QUADRATIC",
      "CC_CUBIC_OMEGA_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_DISTINCT_REAL_ROOTS",
      "COND_NATURAL_NUMBER",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "25_효천고_1학기_중간_고1_유사2_Q16",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "개수",
            "src": "stem",
            "quote": "짝수인 자연수 $k$의 개수는?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $\\dfrac{D}{4}>0$이어야 하므로",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "계수가 실수인 이차방정식 $x^2+ax+b=0$의 한 근이 $3-2i$일 때"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "짝수인 자연수 $k$의 개수는?"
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
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-01",
    "subUnitKey": "H22-C-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H22-C-01-POLYNOMIAL_BASIC",
    "category": "다항식의 연산 > 다항식의 곱셈",
    "tags": [
      "다항식의 연산",
      "다항식의 곱셈",
      "고차식 전개"
    ],
    "content": "$4$ 이상의 자연수 $n$에 대하여 다항식 $\\{(n-2)x^n+x^{n-3}-2\\}^2$의 전개식에서 서로 다른 항의 개수가 $5$일 때, 이 다항식의 상수항을 포함한 모든 계수의 합은? [4.0점]",
    "choices": [
      "$4$",
      "$9$",
      "$16$",
      "$25$",
      "$36$"
    ],
    "answer": "②",
    "solution": "$\\{(n-2)x^n+x^{n-3}-2\\}^2$을 전개하면 항의 차수 후보는\n$2n$, $2n-3$, $2n-6$, $n$, $n-3$, $0$의 $6$가지이다.\n$n \\ge 4$이므로 $2n > 2n-3 > n > n-3 > 0$이고 $2n-3 > 2n-6$이다.\n따라서 서로 다른 항의 개수가 $5$가 되려면 $2n-6$이 다른 차수와 같아야 하고, 가능한 경우는 $2n-6=n$뿐이므로 $n=6$이다.\n($n=6$일 때 차수는 $12, 9, 6, 3, 0$으로 서로 다른 $5$개 항이 나온다.)\n$n=6$을 대입한 다항식 $(4x^6+x^3-2)^2$의 모든 계수의 합은 $x=1$을 대입한 값이므로\n$(4\\cdot 1^6+1^3-2)^2=3^2=9$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 전개 항의 개수와 차수 추론 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "차수 대소 비교 후 $x=1$ 대입만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "미지의 자연수 $n$에 대하여 전개식에서 서로 다른 항의 개수가 $5$가 되도록 차수 일치 조건($2n-6=n$)으로 $n=6$을 결정하고 계수의 합을 구하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "전개 시 나타나는 6개 항의 차수 중 $n\\ge 4$일 때 동류항이 될 수 있는 쌍 $2n-6=n$을 찾아 $n=6$을 확정한다.",
    "decisiveStep": "$n=6$일 때 $(4x^6+x^3-2)^2$에 $x=1$을 대입해 모든 계수의 합 $9$를 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 곱셈",
      "l4": "고차식 전개"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
      "templateKey": "TPL_H1_POLY_OPERATION_DIRECT",
      "why": "전개 시 나타나는 6개 항의 차수 중 $n\\ge 4$일 때 동류항이 될 수 있는 쌍 $2n-6=n$을 찾아 $n=6$을 확정한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "25_효천고_1학기_중간_고1_유사2_Q17",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "모든 계수의 합은?"
          }
        ],
        "method": [
          {
            "term": "수치대입법",
            "src": "solution",
            "quote": "모든 계수의 합은 $x=1$을 대입한 값이므로",
            "evidenceType": "IMPLIED",
            "justification": "모든 계수의 합을 구하기 위해 x=1을 대입함"
          }
        ],
        "given": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "$4$ 이상의 자연수 $n$에 대하여"
          }
        ],
        "condition": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "서로 다른 항의 개수가 $5$일 때"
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
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-04",
    "subUnitKey": "H22-C-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H22-C-04-COMPLEX_OPERATION",
    "category": "복소수 > 복소수의 연산",
    "tags": [
      "복소수",
      "복소수의 연산",
      "켤레복소수"
    ],
    "content": "두 자연수 $a, b$에 대하여 복소수 $z=a+bi$가 $(z-1)(\\bar{z}-1)=25$를 만족시킬 때, $(z+2i)(\\bar{z}-2i)$의 최댓값은? (단, $i=\\sqrt{-1}$이고, $\\bar{z}$는 $z$의 켤레복소수이다.) [4.0점]",
    "choices": [
      "$48$",
      "$49$",
      "$50$",
      "$51$",
      "$52$"
    ],
    "answer": "⑤",
    "solution": "$z-1=(a-1)+bi$, $\\bar{z}-1=(a-1)-bi$이므로\n$(z-1)(\\bar{z}-1)=(a-1)^2+b^2=25$\n$a, b$가 자연수이므로 $a-1 \\ge 0, b \\ge 1$인 정수쌍 $(a-1, b)$는 $(0, 5), (3, 4), (4, 3)$뿐이다.\n즉 $(a, b)$는 $(1, 5), (4, 4), (5, 3)$이다.\n한편 $(z+2i)(\\bar{z}-2i)=a^2+(b+2)^2$이므로 각 경우의 값을 구하면\n$(1, 5)$일 때: $1^2+7^2=50$\n$(4, 4)$일 때: $4^2+6^2=52$\n$(5, 3)$일 때: $5^2+5^2=50$\n따라서 최댓값은 $52$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 켤레곱과 자연수 부정방정식 최댓값 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "자연수 제곱합 순서쌍 열거 후 비교만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복소수 켤레곱 등식 $(a-1)^2+b^2=25$를 만족하는 자연수 순서쌍을 모두 나열한 뒤 목표 식 $a^2+(b+2)^2$의 최댓값을 판정하는 문항이다.",
    "level": "중",
    "primaryMethod": "$(a-1)^2+b^2=25$에서 자연수해 $(1,5), (4,4), (5,3)$을 찾고 $a^2+(b+2)^2$에 대입해 비교한다.",
    "decisiveStep": "$(4, 4)$일 때 $4^2+6^2=52$가 최대임을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 연산",
      "l4": "켤레복소수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_CONJUGATE_NORM",
      "why": "$(a-1)^2+b^2=25$에서 자연수해 $(1,5), (4,4), (5,3)$을 찾고 $a^2+(b+2)^2$에 대입해 비교한다."
    },
    "crossConceptKeys": [
      "CC_COMPLEX_CONJUGATE_PROPERTIES",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_INTEGER",
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "25_효천고_1학기_중간_고1_유사2_Q18",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "$(z+2i)(\\bar{z}-2i)$의 최댓값은?"
          }
        ],
        "method": [
          {
            "term": "켤레복소수",
            "src": "solution",
            "quote": "$(z-1)(\\bar{z}-1)=(a-1)^2+b^2=25$",
            "evidenceType": "IMPLIED",
            "justification": "복소수와 켤레복소수의 곱을 실수부·허수부 제곱합으로 변환함"
          }
        ],
        "given": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "두 자연수 $a, b$에 대하여"
          }
        ],
        "condition": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "$(z-1)(\\bar{z}-1)=25$를 만족시킬 때"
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
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-02",
    "subUnitKey": "H22-C-02-CORE",
    "conceptClusterKey": "H22-C-02-CORE",
    "category": "항등식과 나머지정리 > 나머지정리",
    "tags": [
      "항등식과 나머지정리",
      "나머지정리",
      "고차식 조건"
    ],
    "content": "최고차항의 계수가 $1$인 삼차다항식 $f(x)$에 대하여 $f(1)=1$, $f(2)=4$, $f(3)=9$가 성립할 때, $f(x)$를 $x-4$로 나누었을 때의 나머지는? [4.0점]",
    "choices": [
      "$14$",
      "$16$",
      "$18$",
      "$20$",
      "$22$"
    ],
    "answer": "⑤",
    "solution": "다항식 $g(x)=f(x)-x^2$이라 하면 $g(x)$는 최고차항의 계수가 $1$인 삼차다항식이다.\n조건에 의하여 $g(1)=f(1)-1^2=0$, $g(2)=f(2)-2^2=0$, $g(3)=f(3)-3^2=0$이므로\n인수정리에 의하여 $g(x)=(x-1)(x-2)(x-3)$이다.\n따라서 $f(x)=(x-1)(x-2)(x-3)+x^2$이므로 $x-4$로 나누었을 때의 나머지는\n$f(4)=(4-1)(4-2)(4-3)+4^2=6+16=22$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "보조다항식 설정과 인수정리 추론 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수정리 적용 후 $x=4$ 대입만으로 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차다항식의 세 함숫값 규칙 $f(1)=1^2, f(2)=2^2, f(3)=3^2$으로부터 보조다항식 $f(x)-x^2$에 인수정리를 적용해 $f(x)$를 결정하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "$g(x)=f(x)-x^2$이 $x=1, 2, 3$을 근으로 가지므로 $f(x)=(x-1)(x-2)(x-3)+x^2$임을 도출한다.",
    "decisiveStep": "$f(4)=3\\cdot 2\\cdot 1+4^2=22$를 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "고차식 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "$g(x)=f(x)-x^2$이 $x=1, 2, 3$을 근으로 가지므로 $f(x)=(x-1)(x-2)(x-3)+x^2$임을 도출한다."
    },
    "crossConceptKeys": [
      "CC_REMAINDER_THEOREM",
      "CC_FACTOR_THEOREM",
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "questionUid": "25_효천고_1학기_중간_고1_유사2_Q19",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "$x-4$로 나누었을 때의 나머지는?"
          }
        ],
        "method": [
          {
            "term": "인수정리",
            "src": "solution",
            "quote": "인수정리에 의하여 $g(x)=(x-1)(x-2)(x-3)$이다.",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "최고차항의 계수가 $1$인 삼차다항식 $f(x)$에 대하여"
          }
        ],
        "condition": [
          {
            "term": "함숫값",
            "src": "stem",
            "quote": "$f(1)=1$, $f(2)=4$, $f(3)=9$가 성립할 때"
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
    "points": 5.0,
    "questionType": "서술형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_EQUATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_EQUATION",
    "category": "이차방정식 > 이차방정식의 근",
    "tags": [
      "이차방정식",
      "이차방정식의 근",
      "판별식"
    ],
    "content": "[서술형 1] $x$에 대한 이차방정식 $(k-3)x^2+4x+2=0$이 실근을 갖도록 하는 정수 $k$의 최댓값을 구하고 그 과정을 서술하시오. [5.0점]",
    "choices": [],
    "answer": "$5$",
    "solution": "$x$에 대한 이차방정식이므로 이차항의 계수 $k-3\\ne 0$, 즉 $k\\ne 3$이어야 한다.\n실근을 가지려면 판별식 $\\dfrac{D}{4}\\ge 0$이어야 하므로\n$\\dfrac{D}{4}=2^2-(k-3)\\cdot 2=4-2k+6=10-2k\\ge 0$\n$2k\\le 10\\implies k\\le 5$\n$k\\le 5$이고 $k\\ne 3$을 만족하는 정수 $k$의 최댓값은 $5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식 실근 조건과 최고차항 조건 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "이차항 계수 조건과 판별식 부등식 풀이로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "최고차항 계수에 미지수 $k$가 포함된 이차방정식이 실근을 가질 조건을 판별식 $D\\ge 0$과 $k\\ne 3$ 조건을 함께 체크해 구하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "이차항 계수 $k-3\\ne 0$을 먼저 확인하고 짝수 판별식 $\\frac{D}{4}=4-2(k-3)\\ge 0$을 푼다.",
    "decisiveStep": "$k\\le 5$이고 $k\\ne 3$이므로 정수 $k$의 최댓값이 $5$임을 확정한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 근",
      "l4": "판별식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
      "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE",
      "why": "이차항 계수 $k-3\\ne 0$을 먼저 확인하고 짝수 판별식 $\\frac{D}{4}=4-2(k-3)\\ge 0$을 푼다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_REAL_ROOTS",
      "COND_INTEGER"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "25_효천고_1학기_중간_고1_유사2_Q20",
      "format": "서술형",
      "slots": {
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "정수 $k$의 최댓값을 구하고"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "실근을 가지려면 판별식 $\\dfrac{D}{4}\\ge 0$이어야 하므로",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "$x$에 대한 이차방정식 $(k-3)x^2+4x+2=0$이"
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
    "hold": ""
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 5.0,
    "questionType": "서술형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_EQUATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_EQUATION",
    "category": "이차방정식 > 근과 계수의 관계",
    "tags": [
      "이차방정식",
      "근과 계수의 관계",
      "근의 합·곱"
    ],
    "content": "[서술형 2] 이차방정식 $x^2+ax+b=0$의 서로 다른 두 근을 $\\alpha, \\beta$라 하자. $x^2$의 계수가 $2$인 이차다항식 $f(x)$에 대하여 $f(\\alpha)=\\alpha-1$, $f(\\beta)=\\beta-1$이고 $f(0)=-5$, $f(1)=4$일 때, $a^2+b^2$의 값을 구하고 그 과정을 서술하시오. (단, $a, b$는 실수이다.) [5.0점]",
    "choices": [],
    "answer": "$13$",
    "solution": "$f(\\alpha)-(\\alpha-1)=0$, $f(\\beta)-(\\beta-1)=0$이므로 이차다항식 $f(x)-(x-1)$은 $\\alpha, \\beta$를 두 근으로 갖는다.\n$f(x)$의 $x^2$의 계수가 $2$이므로\n$f(x)-(x-1)=2(x^2+ax+b)\\implies f(x)=2x^2+(2a+1)x+(2b-1)$\n$f(0)=-5$이므로 $2b-1=-5\\implies b=-2$\n$f(1)=4$이므로 $2+(2a+1)+(2b-1)=2a+2b+2=4\\implies 2a-4+2=4\\implies a=3$\n이때 $x^2+3x-2=0$의 판별식은 $3^2-4(-2)=17>0$이므로 서로 다른 두 실근이 존재한다.\n따라서 $a^2+b^2=3^2+(-2)^2=13$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식 두 근과 이차식 작성 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "보조식 작성 후 두 값 대입으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식의 두 근 $\\alpha, \\beta$에서 $f(\\alpha)=\\alpha-1, f(\\beta)=\\beta-1$을 만족하는 이차다항식 $f(x)$를 인수정리로 세워 $a, b$를 역산하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$f(x)-(x-1)=2(x^2+ax+b)$로 식을 세우고 $f(0)=-5, f(1)=4$를 대입해 $a, b$를 구한다.",
    "decisiveStep": "$b=-2, a=3$을 얻고 판별식 $9+8>0$ 확인 후 $a^2+b^2=13$을 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근의 합·곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE",
      "why": "$f(x)-(x-1)=2(x^2+ax+b)$로 식을 세우고 $f(0)=-5, f(1)=4$를 대입해 $a, b$를 구한다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_VIETA_FORMULAS_QUADRATIC"
    ],
    "conditionKeys": [
      "COND_DISTINCT_REAL_ROOTS",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "questionUid": "25_효천고_1학기_중간_고1_유사2_Q21",
      "format": "서술형",
      "slots": {
        "goal": [
          {
            "term": "제곱합",
            "src": "stem",
            "quote": "$a^2+b^2$의 값을 구하고"
          }
        ],
        "method": [
          {
            "term": "인수정리",
            "src": "solution",
            "quote": "이차다항식 $f(x)-(x-1)$은 $\\alpha, \\beta$를 두 근으로 갖는다.",
            "evidenceType": "IMPLIED",
            "justification": "f(x)-(x-1)이 두 근 α, β를 가짐을 이용해 2(x^2+ax+b)로 식을 세움"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2+ax+b=0$의 서로 다른 두 근을 $\\alpha, \\beta$라 하자."
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "$a, b$는 실수이다."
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
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-04",
    "subUnitKey": "H22-C-04-COMPLEX_ROOT",
    "conceptClusterKey": "H22-C-04-COMPLEX_ROOT",
    "category": "복소수 > i의 거듭제곱",
    "tags": [
      "복소수",
      "i의 거듭제곱",
      "주기성"
    ],
    "content": "[서술형 3] 복소수 $z=\\dfrac{-1+\\sqrt{3}i}{2}$에 대하여 등식 $z-2z^2+3z^3-4z^4+\\cdots+29z^{29}-30z^{30}=a+bi$가 성립할 때, $a^2+b^2$의 값을 구하고 그 과정을 서술하시오. (단, $a, b$는 실수이고, $i=\\sqrt{-1}$이다.) [7.0점]",
    "choices": [],
    "answer": "$900$",
    "solution": "$2z+1=\\sqrt{3}i$의 양변을 제곱하면 $4z^2+4z+1=-3\\implies z^2+z+1=0$이다.\n양변에 $z-1$을 곱하면 $z^3-1=0\\implies z^3=1$이다.\n$z^3=1$이고 부호가 교대로 바뀌므로 연속한 $6$개 항을 묶어 계산하면 $k=0, 1, 2, 3, 4$에 대하여\n$(6k+1)z^{6k+1}-(6k+2)z^{6k+2}+(6k+3)z^{6k+3}-(6k+4)z^{6k+4}+(6k+5)z^{6k+5}-(6k+6)z^{6k+6}$\n$=(6k+1)z-(6k+2)z^2+(6k+3)-(6k+4)z+(6k+5)z^2-(6k+6)$\n$=-3z+3z^2-3$\n한편 $z^2=\\dfrac{-1-\\sqrt{3}i}{2}$이므로 $z^2-z=-\\sqrt{3}i$이고,\n$-3z+3z^2-3=3(z^2-z-1)=3(-1-\\sqrt{3}i)=-3-3\\sqrt{3}i$\n전체 $30$개의 항은 이와 같은 $6$개 항의 묶음이 $5$개 있으므로\n$5(-3-3\\sqrt{3}i)=-15-15\\sqrt{3}i=a+bi$\n$a, b$가 실수이므로 $a=-15$, $b=-15\\sqrt{3}$이다.\n따라서 $a^2+b^2=(-15)^2+(-15\\sqrt{3})^2=225+675=900$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차방정식 허근 $z$의 거듭제곱 교대 급수 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "6항 주기 묶음 정리와 복소수 제곱합 계산만으로 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$z^3=1$인 단위근에 교대 부호가 결합되어 주기가 $6$으로 확장되고, 6개 항 묶음의 합이 $k$에 무관한 상수로 일정함을 이용해 30항 급수를 계산하는 최고난도 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "$z^3=1, z^2+z+1=0$을 이용해 연속한 $6$개 항의 합이 $-3z+3z^2-3$으로 일정함을 보인다.",
    "decisiveStep": "$5(-3-3\\sqrt{3}i)=-15-15\\sqrt{3}i$에서 $a=-15, b=-15\\sqrt{3}$을 구해 $a^2+b^2=900$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "주기성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
      "templateKey": "TPL_H1_COMPLEX_ROOT_OF_UNITY_PERIOD",
      "why": "$z^3=1, z^2+z+1=0$을 이용해 연속한 $6$개 항의 합이 $-3z+3z^2-3$으로 일정함을 보인다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "25_효천고_1학기_중간_고1_유사2_Q22",
      "format": "서술형",
      "slots": {
        "goal": [
          {
            "term": "제곱합",
            "src": "stem",
            "quote": "$a^2+b^2$의 값을 구하고"
          }
        ],
        "method": [
          {
            "term": "단위근",
            "src": "solution",
            "quote": "양변에 $z-1$을 곱하면 $z^3-1=0\\implies z^3=1$이다.",
            "evidenceType": "IMPLIED",
            "justification": "z^3=1과 부호 교대 성질을 이용해 6개 항씩 묶어 합을 구함"
          }
        ],
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "복소수 $z=\\dfrac{-1+\\sqrt{3}i}{2}$에 대하여"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "$a, b$는 실수이고"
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
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 7.0,
    "questionType": "서술형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-03",
    "subUnitKey": "H22-C-03-FACTORIZATION",
    "conceptClusterKey": "H22-C-03-FACTORIZATION",
    "category": "인수분해 > 인수분해 공식",
    "tags": [
      "인수분해",
      "인수분해 공식",
      "이차식"
    ],
    "content": "[서술형 4] 자연수 $n$에 대하여 $n^4+2n^3+3n^2+2n-3$이 소수일 때, 다항식 $f(x)=x^2-3x+5$를 $x-n$으로 나누었을 때의 나머지를 구하고 그 과정을 서술하시오. [7.0점]",
    "choices": [],
    "answer": "$3$",
    "solution": "주어진 식을 완전제곱식의 차로 변형하여 인수분해하면\n$n^4+2n^3+3n^2+2n-3=(n^2+n+1)^2-4=(n^2+n-1)(n^2+n+3)$\n$n$이 자연수이므로 $n^2+n-1 \\ge 1$이고 $n^2+n+3 \\ge 5$이며 $n^2+n-1 < n^2+n+3$이다.\n두 자연수의 곱 $(n^2+n-1)(n^2+n+3)$이 소수가 되려면 작은 인수가 $1$이어야 하므로\n$n^2+n-1=1\\implies n^2+n-2=0\\implies (n+2)(n-1)=0$\n$n$은 자연수이므로 $n=1$이다.\n($n=1$일 때 주어진 식의 값은 $1\\times 5=5$로 소수이다.)\n따라서 $f(x)=x^2-3x+5$를 $x-1$로 나누었을 때의 나머지는\n$f(1)=1^2-3\\cdot 1+5=3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "사차식 인수분해와 소수 성질 결합 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "합차 공식 인수분해와 자연수 인수의 소수 판정으로 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사차식을 완전제곱식의 차 $(n^2+n+1)^2-4$로 변형해 두 다항식의 곱으로 인수분해하고 소수 정의로 유일한 자연수 $n$을 결정하는 최고난도 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "$n^4+2n^3+3n^2+2n-3=(n^2+n+1)^2-4=(n^2+n-1)(n^2+n+3)$으로 인수분해한다.",
    "decisiveStep": "소수 조건에 의해 작은 인수 $n^2+n-1=1$이어야 하므로 $n=1$을 얻고 $f(1)=3$을 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "이차식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
      "why": "$n^4+2n^3+3n^2+2n-3=(n^2+n+1)^2-4=(n^2+n-1)(n^2+n+3)$으로 인수분해한다."
    },
    "crossConceptKeys": [
      "CC_COMPLETE_SQUARE"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "25_효천고_1학기_중간_고1_유사2_Q23",
      "format": "서술형",
      "slots": {
        "goal": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "$x-n$으로 나누었을 때의 나머지를 구하고"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "주어진 식을 완전제곱식의 차로 변형하여 인수분해하면",
            "evidenceType": "IMPLIED",
            "justification": "사차식을 (n^2+n+1)^2-4로 변형하여 합차 공식으로 인수분해함"
          }
        ],
        "given": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "자연수 $n$에 대하여"
          }
        ],
        "condition": [
          {
            "term": "소수",
            "src": "stem",
            "quote": "$n^4+2n^3+3n^2+2n-3$이 소수일 때"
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
