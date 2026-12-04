/* 2025학년도 팔마고 고1 1학기 중간고사 발전형 유사시험지 (유사2) */
window.examTitle = "25_팔마고_1학기_중간_고1_유사2";
window.examDisplayTitle = "25_팔마고_1학기_중간_고1_유사2";
window.examMeta = {
  "stem": "25_팔마고_1학기_중간_고1_유사2",
  "sourceArchiveFile": "original/high/h1/1mid/25_팔마고_1학기_중간_고1_기출.js",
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
    "points": 3.5,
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
    "content": "다항식 $P(x)=x^3+ax^2-5x+b$가 $x-1$과 $x+2$로 모두 나누어떨어질 때, $P(x)$를 $x-4$로 나누었을 때의 나머지는? (단, $a, b$는 상수) [3.5점]",
    "choices": [
      "$18$",
      "$20$",
      "$22$",
      "$24$",
      "$26$"
    ],
    "answer": "①",
    "solution": "인수정리에 의하여 $P(1)=0$, $P(-2)=0$이다.\n$P(1)=1+a-5+b=0\\implies a+b=4$\n$P(-2)=-8+4a+10+b=0\\implies 4a+b=-2$\n두 식을 빼면 $3a=-6\\implies a=-2$, $b=6$이다.\n따라서 $P(x)=x^3-2x^2-5x+6$이므로 $x-4$로 나누었을 때의 나머지는\n$P(4)=4^3-2\\cdot 4^2-5\\cdot 4+6=64-32-20+6=18$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "인수정리와 나머지정리를 적용하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수치대입과 연립일차방정식 풀이만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 일차식 인수로 미정계수 $a, b$를 연립해 결정한 뒤 다른 일차식으로 나눈 나머지를 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "인수정리로 $P(1)=0$, $P(-2)=0$을 세워 $a=-2, b=6$을 구한 뒤 $P(4)$를 계산한다.",
    "decisiveStep": "$P(4)=64-32-20+6=18$을 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "인수정리",
      "l4": "미정계수 결정"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "인수정리로 $P(1)=0$, $P(-2)=0$을 세워 $a=-2, b=6$을 구한 뒤 $P(4)$를 계산한다."
    },
    "crossConceptKeys": [
      "CC_REMAINDER_THEOREM",
      "CC_FACTOR_THEOREM",
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "25_팔마고_1학기_중간_고1_유사2_Q01",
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
            "quote": "인수정리에 의하여 $P(1)=0$, $P(-2)=0$이다.",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $P(x)=x^3+ax^2-5x+b$"
          }
        ],
        "condition": [
          {
            "term": "인수정리",
            "src": "stem",
            "quote": "$x-1$과 $x+2$로 모두 나누어떨어질 때"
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
    "points": 3.5,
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
    "content": "세 실수 $x, y, z$에 대하여 $x+y+z=4$, $xy+yz+zx=3$일 때, $(x+y)^2+(y+z)^2+(z+x)^2-(x^2+y^2+z^2)$의 값은? [3.5점]",
    "choices": [
      "$16$",
      "$18$",
      "$20$",
      "$22$",
      "$24$"
    ],
    "answer": "①",
    "solution": "주어진 식을 전개하여 정리하면\n$(x+y)^2+(y+z)^2+(z+x)^2-(x^2+y^2+z^2)$\n$=2(x^2+y^2+z^2)+2(xy+yz+zx)-(x^2+y^2+z^2)$\n$=x^2+y^2+z^2+2(xy+yz+zx)$\n$=(x+y+z)^2=4^2=16$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈 공식 변형 계산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "전개 및 완전제곱식 정리만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 문자 합의 제곱 공식을 변형해 주어진 합과 두 항 곱의 합만으로 식의 값을 구하는 문항이다.",
    "level": "하",
    "primaryMethod": "식을 전개해 $x^2+y^2+z^2+2(xy+yz+zx)=(x+y+z)^2$으로 정리한다.",
    "decisiveStep": "$(x+y+z)^2=4^2=16$임을 바로 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
      "templateKey": "TPL_H1_FORMULA_SYMMETRIC",
      "why": "식을 전개해 $x^2+y^2+z^2+2(xy+yz+zx)=(x+y+z)^2$으로 정리한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "25_팔마고_1학기_중간_고1_유사2_Q02",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$(x+y)^2+(y+z)^2+(z+x)^2-(x^2+y^2+z^2)$의 값은?"
          }
        ],
        "method": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "$=(x+y+z)^2=4^2=16$",
            "evidenceType": "IMPLIED",
            "justification": "완전제곱식 전개 결과를 (x+y+z)^2으로 환원함"
          }
        ],
        "given": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "세 실수 $x, y, z$에 대하여"
          }
        ],
        "condition": [
          {
            "term": "등식",
            "src": "stem",
            "quote": "$x+y+z=4$, $xy+yz+zx=3$일 때"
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
    "points": 3.5,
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
    "category": "이차방정식 > 이차방정식의 근",
    "tags": [
      "이차방정식",
      "이차방정식의 근",
      "판별식"
    ],
    "content": "이차방정식 $x^2-6x+2k-1=0$이 서로 다른 두 실근을 갖도록 하는 자연수 $k$의 개수는? [3.5점]",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "⑤",
    "solution": "이차방정식 $x^2-6x+2k-1=0$이 서로 다른 두 실근을 가지려면 판별식 $D>0$이어야 한다.\n$\\dfrac{D}{4}=(-3)^2-(2k-1)=10-2k>0$\n$2k<10\\implies k<5$\n따라서 이를 만족하는 자연수 $k$는 $1, 2, 3, 4$의 $4$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식 판별식 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "일차부등식 풀이와 자연수 계수 카운트로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식이 서로 다른 두 실근을 가질 조건을 판별식으로 세워 자연수 개수를 세는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "짝수 판별식 $\\frac{D}{4}=9-(2k-1)>0$을 풀어 $k<5$를 얻는다.",
    "decisiveStep": "부등호 $k<5$를 만족하는 자연수 $k$가 $1, 2, 3, 4$로 $4$개임을 판정한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 근",
      "l4": "판별식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
      "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE",
      "why": "짝수 판별식 $\\frac{D}{4}=9-(2k-1)>0$을 풀어 $k<5$를 얻는다."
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
      "questionUid": "25_팔마고_1학기_중간_고1_유사2_Q03",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "개수",
            "src": "stem",
            "quote": "자연수 $k$의 개수는?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D>0$이어야 한다.",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2-6x+2k-1=0$이"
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
    "hold": ""
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 3.7,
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
    "category": "다항식의 연산 > 다항식의 나눗셈",
    "tags": [
      "다항식의 연산",
      "다항식의 나눗셈",
      "몫과 나머지"
    ],
    "content": "다항식 $P(x)$를 $x^2-2x+3$으로 나누었을 때의 몫이 $3x+1$이고 나머지가 $-2x+5$일 때, $P(x)$를 $x-1$로 나누었을 때의 나머지는? [3.7점]",
    "choices": [
      "$9$",
      "$11$",
      "$13$",
      "$15$",
      "$17$"
    ],
    "answer": "②",
    "solution": "다항식의 나눗셈 관계식에 의하여\n$P(x)=(x^2-2x+3)(3x+1)-2x+5$\n$P(x)$를 $x-1$로 나누었을 때의 나머지는 $P(1)$이므로\n$P(1)=(1^2-2\\cdot 1+3)(3\\cdot 1+1)-2\\cdot 1+5=2\\times 4+3=11$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 나눗셈 항등식과 수치대입 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "항등식 작성 후 $x=1$ 대입만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "나눗셈 항등식으로 $P(x)$를 표현한 뒤 전개 없이 $x=1$을 대입해 일차식으로 나눈 나머지를 구한다.",
    "level": "하",
    "primaryMethod": "$P(x)=(x^2-2x+3)(3x+1)-2x+5$를 세우고 $P(1)$을 계산한다.",
    "decisiveStep": "$P(1)=(1-2+3)(3+1)-2+5=11$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 나눗셈",
      "l4": "몫과 나머지"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_DIVISION",
      "templateKey": "TPL_H1_POLY_DIVISION_EXECUTION",
      "why": "$P(x)=(x^2-2x+3)(3x+1)-2x+5$를 세우고 $P(1)$을 계산한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "25_팔마고_1학기_중간_고1_유사2_Q04",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "$x-1$로 나누었을 때의 나머지는?"
          }
        ],
        "method": [
          {
            "term": "나머지정리",
            "src": "solution",
            "quote": "$P(x)$를 $x-1$로 나누었을 때의 나머지는 $P(1)$이므로",
            "evidenceType": "IMPLIED",
            "justification": "일차식으로 나눈 나머지를 P(1)로 계산함"
          }
        ],
        "given": [
          {
            "term": "다항식의나눗셈",
            "src": "stem",
            "quote": "몫이 $3x+1$이고 나머지가 $-2x+5$일 때"
          }
        ],
        "condition": [
          {
            "term": "다항식의나눗셈",
            "src": "stem",
            "quote": "$x^2-2x+3$으로 나누었을 때의"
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
    "points": 3.7,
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
      "서로 같은 복소수"
    ],
    "content": "복소수 $z=a+bi$ ($a, b$는 실수)에 대하여 $(2+i)z+(1-i)\\bar{z}=10-2i$가 성립할 때, $a^2+b^2$의 값은? (단, $i=\\sqrt{-1}$이고, $\\bar{z}$는 $z$의 켤레복소수이다.) [3.7점]",
    "choices": [
      "$2$",
      "$4$",
      "$6$",
      "$8$",
      "$10$"
    ],
    "answer": "④",
    "solution": "$z=a+bi$이므로 $\\bar{z}=a-bi$이다. 주어진 등식의 좌변에 대입하여 정리하면\n$(2+i)(a+bi)+(1-i)(a-bi)$\n$=(2a-b)+(a+2b)i+(a-b)+(-a-b)i$\n$=(3a-2b)+bi=10-2i$\n$a, b$가 실수이므로 복소수가 서로 같을 조건에 의하여\n$b=-2$, $3a-2b=10$\n$3a-2(-2)=10\\implies 3a=6\\implies a=2$\n따라서 $a^2+b^2=2^2+(-2)^2=8$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 상등과 켤레복소수 연산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "실수부분·허수부분 비교만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복소수와 그 켤레복소수가 섞인 등식을 전개하여 복소수 상등 조건으로 실수부·허수부를 결정하는 문항이다.",
    "level": "하",
    "primaryMethod": "$z=a+bi, \\bar{z}=a-bi$를 대입해 $(3a-2b)+bi=10-2i$로 정리한다.",
    "decisiveStep": "허수부분 비교로 $b=-2$를 얻고 실수부분 $3a+4=10$에서 $a=2$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 뜻",
      "l4": "서로 같은 복소수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION",
      "why": "$z=a+bi, \\bar{z}=a-bi$를 대입해 $(3a-2b)+bi=10-2i$로 정리한다."
    },
    "crossConceptKeys": [
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "25_팔마고_1학기_중간_고1_유사2_Q05",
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
            "term": "상등",
            "src": "solution",
            "quote": "복소수가 서로 같을 조건에 의하여",
            "evidenceType": "IMPLIED",
            "justification": "실수부분과 허수부분을 각각 비교하여 연립방정식을 품"
          }
        ],
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "복소수 $z=a+bi$ ($a, b$는 실수)에 대하여"
          }
        ],
        "condition": [
          {
            "term": "켤레복소수",
            "src": "stem",
            "quote": "$(2+i)z+(1-i)\\bar{z}=10-2i$가 성립할 때"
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
    "points": 3.7,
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
    "content": "이차방정식 $x^2-4x+2=0$의 두 근을 $\\alpha, \\beta$라 할 때, $\\dfrac{\\beta}{\\alpha}+\\dfrac{\\alpha}{\\beta}+\\alpha\\beta$의 값은? [3.7점]",
    "choices": [
      "$6$",
      "$8$",
      "$10$",
      "$12$",
      "$14$"
    ],
    "answer": "②",
    "solution": "이차방정식의 근과 계수의 관계에 의하여 $\\alpha+\\beta=4$, $\\alpha\\beta=2$이다.\n$\\dfrac{\\beta}{\\alpha}+\\dfrac{\\alpha}{\\beta}+\\alpha\\beta=\\dfrac{\\alpha^2+\\beta^2}{\\alpha\\beta}+\\alpha\\beta=\\dfrac{(\\alpha+\\beta)^2-2\\alpha\\beta}{\\alpha\\beta}+\\alpha\\beta$\n$=\\dfrac{4^2-2\\cdot 2}{2}+2=\\dfrac{12}{2}+2=6+2=8$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계와 대칭식 변형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "합과 곱 대입만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근과 계수의 관계로 두 근의 합과 곱을 구한 뒤 분수 대칭식을 변형해 계산하는 문항이다.",
    "level": "하",
    "primaryMethod": "$\\alpha+\\beta=4, \\alpha\\beta=2$를 구하고 $\\frac{\\beta}{\\alpha}+\\frac{\\alpha}{\\beta}=\\frac{(\\alpha+\\beta)^2-2\\alpha\\beta}{\\alpha\\beta}$로 변형한다.",
    "decisiveStep": "$\\frac{16-4}{2}+2=8$을 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근의 합·곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE",
      "why": "$\\alpha+\\beta=4, \\alpha\\beta=2$를 구하고 $\\frac{\\beta}{\\alpha}+\\frac{\\alpha}{\\beta}=\\frac{(\\alpha+\\beta)^2-2\\alpha\\beta}{\\alpha\\beta}$로 변형한다."
    },
    "crossConceptKeys": [
      "CC_VIETA_FORMULAS_QUADRATIC"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "25_팔마고_1학기_중간_고1_유사2_Q06",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$\\dfrac{\\beta}{\\alpha}+\\dfrac{\\alpha}{\\beta}+\\alpha\\beta$의 값은?"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "이차방정식의 근과 계수의 관계에 의하여 $\\alpha+\\beta=4$, $\\alpha\\beta=2$이다.",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2-4x+2=0$의 두 근을 $\\alpha, \\beta$라 할 때"
          }
        ],
        "condition": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "두 근을 $\\alpha, \\beta$라 할 때"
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
    "standardUnitKey": "H22-C-03",
    "subUnitKey": "H22-C-03-FACTORIZATION",
    "conceptClusterKey": "H22-C-03-FACTORIZATION",
    "category": "인수분해 > 공통인수",
    "tags": [
      "인수분해",
      "공통인수",
      "단계적 인수분해"
    ],
    "content": "다항식 $(x^2-3x-2)(x^2-3x+2)-12$가 $(x+a)(x+b)(x^2-3x+c)$로 인수분해될 때, 세 상수 $a, b, c$에 대하여 $a+b+c$의 값은? [4.0점]",
    "choices": [
      "$-7$",
      "$-5$",
      "$-3$",
      "$-1$",
      "$1$"
    ],
    "answer": "⑤",
    "solution": "$x^2-3x=t$로 놓으면\n$(t-2)(t+2)-12=t^2-4-12=t^2-16=(t-4)(t+4)$\n$t=x^2-3x$를 다시 대입하면\n$(x^2-3x-4)(x^2-3x+4)=(x-4)(x+1)(x^2-3x+4)$\n따라서 $\\{a, b\\}=\\{-4, 1\\}$, $c=4$이므로 $a+b+c=(-4+1)+4=1$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "치환을 이용한 다항식 인수분해 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "치환 및 2단계 인수분해만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공통부분 $x^2-3x$를 치환해 합차 공식으로 인수분해한 뒤 다시 일차식까지 인수분해해 계수 합을 구한다.",
    "level": "중",
    "primaryMethod": "$t=x^2-3x$로 치환해 $(t-2)(t+2)-12=(t-4)(t+4)$를 얻고 $x^2-3x-4=(x-4)(x+1)$로 분해한다.",
    "decisiveStep": "$a+b=-3, c=4$에서 $a+b+c=1$을 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "공통인수",
      "l4": "단계적 인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
      "why": "$t=x^2-3x$로 치환해 $(t-2)(t+2)-12=(t-4)(t+4)$를 얻고 $x^2-3x-4=(x-4)(x+1)$로 분해한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "25_팔마고_1학기_중간_고1_유사2_Q07",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$a+b+c$의 값은?"
          }
        ],
        "method": [
          {
            "term": "치환",
            "src": "solution",
            "quote": "$x^2-3x=t$로 놓으면",
            "evidenceType": "IMPLIED",
            "justification": "공통부분 x^2-3x를 하나의 문자로 치환하여 인수분해함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $(x^2-3x-2)(x^2-3x+2)-12$가"
          }
        ],
        "condition": [
          {
            "term": "인수분해",
            "src": "stem",
            "quote": "$(x+a)(x+b)(x^2-3x+c)$로 인수분해될 때"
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
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "category": "이차방정식과 이차함수 > 직선과 포물선",
    "tags": [
      "이차방정식과 이차함수",
      "직선과 포물선",
      "교점 개수"
    ],
    "content": "이차함수 $y=2x^2-3x+1$의 그래프와 직선 $y=5x-3$이 만나는 서로 다른 두 점의 $x$좌표를 각각 $\\alpha, \\beta$라 할 때, $\\alpha^2+\\beta^2$의 값은? [4.0점]",
    "choices": [
      "$4$",
      "$6$",
      "$8$",
      "$10$",
      "$12$"
    ],
    "answer": "⑤",
    "solution": "두 그래프의 교점의 $x$좌표는 방정식 $2x^2-3x+1=5x-3$의 실근이다.\n정리하면 $2x^2-8x+4=0\\implies x^2-4x+2=0$\n이 방정식의 판별식 $\\dfrac{D}{4}=4-2=2>0$이므로 서로 다른 두 실근 $\\alpha, \\beta$가 존재한다.\n근과 계수의 관계에 의하여 $\\alpha+\\beta=4$, $\\alpha\\beta=2$이므로\n$\\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta=4^2-2\\cdot 2=12$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수와 직선의 교점을 방정식으로 푸는 문항이다."
    },
    "solutionPlan": {
      "kind": "polynomial-spike-v1",
      "title": "이차함수 y=2x²-3x+1과 직선 y=5x-3의 교점",
      "width": 380,
      "height": 260,
      "domain": [
        -1,
        5
      ],
      "range": [
        -3,
        18
      ],
      "functions": [
        {
          "expr": "2*x^2 - 3*x + 1",
          "label": "y=2x²-3x+1",
          "color": "#2563eb"
        },
        {
          "expr": "5*x - 3",
          "label": "y=5x-3",
          "color": "#dc2626"
        }
      ],
      "points": [
        {
          "x": 0.586,
          "y": -0.071,
          "label": "α"
        },
        {
          "x": 3.414,
          "y": 14.071,
          "label": "β"
        }
      ],
      "axes": true,
      "grid": true
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "포물선과 직선의 교점 $x$좌표를 연립이차방정식의 두 근으로 해석하여 제곱합을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$2x^2-3x+1=5x-3$을 $x^2-4x+2=0$으로 정리하고 근과 계수의 관계를 적용한다.",
    "decisiveStep": "$\\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta=16-4=12$를 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "교점 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "$2x^2-3x+1=5x-3$을 $x^2-4x+2=0$으로 정리하고 근과 계수의 관계를 적용한다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_VIETA_FORMULAS_QUADRATIC"
    ],
    "conditionKeys": [
      "COND_DISTINCT_REAL_ROOTS"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "25_팔마고_1학기_중간_고1_유사2_Q08",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "제곱합",
            "src": "stem",
            "quote": "$\\alpha^2+\\beta^2$의 값은?"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계에 의하여 $\\alpha+\\beta=4$, $\\alpha\\beta=2$이므로",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=2x^2-3x+1$의 그래프와 직선 $y=5x-3$이"
          }
        ],
        "condition": [
          {
            "term": "교점",
            "src": "stem",
            "quote": "만나는 서로 다른 두 점의 $x$좌표를 각각 $\\alpha, \\beta$라 할 때"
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
    "standardUnitKey": "H22-C-02",
    "subUnitKey": "H22-C-02-CORE",
    "conceptClusterKey": "H22-C-02-CORE",
    "category": "항등식과 나머지정리 > 항등식",
    "tags": [
      "항등식과 나머지정리",
      "항등식",
      "미정계수법"
    ],
    "content": "등식 $x-2y=k$를 만족시키는 모든 실수 $x, y$에 대하여 등식 $x^2+axy+by^2-4x+4=0$이 항상 성립할 때, 상수 $a, b, k$에 대하여 $a+b+k$의 값은? [4.0점]",
    "choices": [
      "$-4$",
      "$-2$",
      "$0$",
      "$2$",
      "$4$"
    ],
    "answer": "②",
    "solution": "$x=2y+k$를 등식 $x^2+axy+by^2-4x+4=0$에 대입하면\n$(2y+k)^2+a(2y+k)y+by^2-4(2y+k)+4=0$\n$y$에 대하여 내림차순으로 정리하면\n$(4+2a+b)y^2+(4k+ak-8)y+(k^2-4k+4)=0$\n이 등식이 모든 실수 $y$에 대하여 성립하므로\n$k^2-4k+4=(k-2)^2=0\\implies k=2$\n$4k+ak-8=8+2a-8=2a=0\\implies a=0$\n$4+2a+b=4+b=0\\implies b=-4$\n따라서 $a+b+k=0+(-4)+2=-2$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조건부 항등식의 미정계수 결정 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "한 문자 소거 후 계수 비교만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 일차 관계식 $x-2y=k$를 소거 대입해 한 문자에 대한 항등식으로 바꾼 뒤 미정계수를 결정한다.",
    "level": "중",
    "primaryMethod": "$x=2y+k$를 대입해 $y$에 대한 항등식으로 정리한 뒤 상수항 $(k-2)^2=0$부터 푼다.",
    "decisiveStep": "$k=2$를 구한 뒤 $y$항 계수 $4k+ak-8=0$과 $y^2$항 계수 $4+2a+b=0$에서 $a=0, b=-4$를 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "항등식",
      "l4": "미정계수법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
      "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE",
      "why": "$x=2y+k$를 대입해 $y$에 대한 항등식으로 정리한 뒤 상수항 $(k-2)^2=0$부터 푼다."
    },
    "crossConceptKeys": [
      "CC_REMAINDER_THEOREM",
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "25_팔마고_1학기_중간_고1_유사2_Q09",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$a+b+k$의 값은?"
          }
        ],
        "method": [
          {
            "term": "계수비교",
            "src": "solution",
            "quote": "$y$에 대하여 내림차순으로 정리하면",
            "evidenceType": "IMPLIED",
            "justification": "한 문자로 정리한 뒤 모든 계수를 0으로 놓아 연립함"
          }
        ],
        "given": [
          {
            "term": "항등식",
            "src": "stem",
            "quote": "모든 실수 $x, y$에 대하여 등식 $x^2+axy+by^2-4x+4=0$이 항상 성립할 때"
          }
        ],
        "condition": [
          {
            "term": "관계",
            "src": "stem",
            "quote": "등식 $x-2y=k$를 만족시키는"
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
    "points": 4.3,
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
    "category": "이차방정식 > 이차방정식의 근",
    "tags": [
      "이차방정식",
      "이차방정식의 근",
      "판별식"
    ],
    "content": "$x$에 대한 이차방정식 $(x^2-2x+2)k+2x^2+4x+5=0$이 중근을 갖도록 하는 모든 실수 $k$의 값의 곱은? [4.3점]",
    "choices": [
      "$4$",
      "$6$",
      "$8$",
      "$10$",
      "$12$"
    ],
    "answer": "②",
    "solution": "주어진 식을 $x$에 대하여 내림차순으로 정리하면\n$(k+2)x^2-2(k-2)x+(2k+5)=0$\n이차방정식이므로 $k+2\\ne 0$, 즉 $k\\ne -2$이고, 중근을 가지므로 $\\dfrac{D}{4}=0$이다.\n$\\dfrac{D}{4}=(k-2)^2-(k+2)(2k+5)=(k^2-4k+4)-(2k^2+9k+10)=-k^2-13k-6=0$\n$k^2+13k+6=0$\n$k$에 대한 이차방정식의 판별식이 $13^2-4\\cdot 1\\cdot 6=145>0$이고 $k=-2$를 대입하면 $4-26+6\\ne 0$이므로 두 실근 모두 $k\\ne -2$를 만족한다.\n따라서 근과 계수의 관계에 의하여 모든 실수 $k$의 값의 곱은 $6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "매개변수 포함 이차방정식의 중근 조건 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 전개 후 근과 계수의 관계 적용으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "매개변수 $k$가 최고차항에 포함된 이차방정식이 중근을 가질 조건을 판별식으로 구하고 근과 계수의 관계를 적용한다.",
    "level": "중",
    "primaryMethod": "$x$에 대해 내림차순 정리 후 $\\frac{D}{4}=(k-2)^2-(k+2)(2k+5)=0$을 세워 $k^2+13k+6=0$을 얻는다.",
    "decisiveStep": "판별식이 $145>0$이고 $k=-2$가 근이 아님을 확인한 뒤 두 근의 곱 $6$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 근",
      "l4": "판별식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
      "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE",
      "why": "$x$에 대해 내림차순 정리 후 $\\frac{D}{4}=(k-2)^2-(k+2)(2k+5)=0$을 세워 $k^2+13k+6=0$을 얻는다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_VIETA_FORMULAS_QUADRATIC"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_REAL_ROOTS",
      "COND_DOUBLE_ROOT",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "25_팔마고_1학기_중간_고1_유사2_Q10",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "곱",
            "src": "stem",
            "quote": "모든 실수 $k$의 값의 곱은?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "중근을 가지므로 $\\dfrac{D}{4}=0$이다.",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "$x$에 대한 이차방정식 $(x^2-2x+2)k+2x^2+4x+5=0$이"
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
    "hold": ""
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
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
    "content": "삼차방정식 $x^3=-1$의 한 허근을 $\\omega$라 할 때, $\\dfrac{\\omega^2}{1-\\omega}+\\dfrac{\\bar{\\omega}^2}{1-\\bar{\\omega}}+\\omega^{10}+\\bar{\\omega}^{10}$의 값은? (단, $\\bar{\\omega}$는 $\\omega$의 켤레복소수이다.) [4.3점]",
    "choices": [
      "$-5$",
      "$-4$",
      "$-3$",
      "$-2$",
      "$-1$"
    ],
    "answer": "③",
    "solution": "$x^3+1=(x+1)(x^2-x+1)=0$의 한 허근이 $\\omega$이므로 $\\bar{\\omega}$도 $x^2-x+1=0$의 근이다.\n따라서 $\\omega^3=-1$, $\\omega^2-\\omega+1=0$, $\\bar{\\omega}^2-\\bar{\\omega}+1=0$, $\\omega+\\bar{\\omega}=1$이다.\n$1-\\omega=-\\omega^2$, $1-\\bar{\\omega}=-\\bar{\\omega}^2$이므로\n$\\dfrac{\\omega^2}{1-\\omega}+\\dfrac{\\bar{\\omega}^2}{1-\\bar{\\omega}}=\\dfrac{\\omega^2}{-\\omega^2}+\\dfrac{\\bar{\\omega}^2}{-\\bar{\\omega}^2}=-1+(-1)=-2$\n또한 $\\omega^{10}=(\\omega^3)^3\\omega=-\\omega$, $\\bar{\\omega}^{10}=-\\bar{\\omega}$이므로\n$\\omega^{10}+\\bar{\\omega}^{10}=-(\\omega+\\bar{\\omega})=-1$\n따라서 구하는 식의 값은 $-2+(-1)=-3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차방정식 허근 $\\omega$의 성질 계산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "차수 축약과 켤레근 성질 적용만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x^3=-1$의 한 허근 $\\omega$의 성질($\\omega^2-\\omega+1=0$, $\\omega^3=-1$, $\\omega+\\bar{\\omega}=1$)을 결합해 분수식과 고차항을 동시 축약한다.",
    "level": "중",
    "primaryMethod": "$1-\\omega=-\\omega^2$을 이용해 분수 항을 $-1$로 약분하고 $\\omega^{10}=-\\omega$로 차수를 낮춘다.",
    "decisiveStep": "$-1+(-1)-(\\omega+\\bar{\\omega})=-2-1=-3$을 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "주기성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
      "templateKey": "TPL_H1_COMPLEX_ROOT_OF_UNITY_PERIOD",
      "why": "$1-\\omega=-\\omega^2$을 이용해 분수 항을 $-1$로 약분하고 $\\omega^{10}=-\\omega$로 차수를 낮춘다."
    },
    "crossConceptKeys": [
      "CC_COMPLEX_CONJUGATE_PROPERTIES",
      "CC_CUBIC_OMEGA_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "25_팔마고_1학기_중간_고1_유사2_Q11",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$\\dfrac{\\omega^2}{1-\\omega}+\\dfrac{\\bar{\\omega}^2}{1-\\bar{\\omega}}+\\omega^{10}+\\bar{\\omega}^{10}$의 값은?"
          }
        ],
        "method": [
          {
            "term": "켤레복소수",
            "src": "solution",
            "quote": "$\\bar{\\omega}$도 $x^2-x+1=0$의 근이다.",
            "evidenceType": "IMPLIED",
            "justification": "이차방정식의 두 허근이 서로 켤레복소수임을 이용함"
          }
        ],
        "given": [
          {
            "term": "허근",
            "src": "stem",
            "quote": "삼차방정식 $x^3=-1$의 한 허근을 $\\omega$라 할 때"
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
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-SYSTEM_OF_EQUATIONS",
    "conceptClusterKey": "H22-C-06-SYSTEM_OF_EQUATIONS",
    "category": "여러 가지 방정식 > 연립방정식",
    "tags": [
      "여러 가지 방정식",
      "연립방정식",
      "대칭식 활용"
    ],
    "content": "연립방정식 $\\begin{cases} x+y-xy=1 \\\\ x^2+y^2=10 \\end{cases}$을 만족시키는 두 실수 $x, y$에 대하여 $|x-y|$의 최댓값은? [4.3점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "③",
    "solution": "$x+y=u$, $xy=v$로 놓으면 첫째 식에서 $v=u-1$이다.\n둘째 식은 $(x+y)^2-2xy=10$이므로 $u^2-2(u-1)=10$\n$u^2-2u-8=0\\implies (u-4)(u+2)=0\\implies u=4$ 또는 $u=-2$\n(i) $u=4, v=3$일 때: $t^2-4t+3=0$의 판별식이 $16-12=4>0$이므로 실근 $x, y$가 존재하고 $|x-y|=\\sqrt{u^2-4v}=\\sqrt{16-12}=2$\n(ii) $u=-2, v=-3$일 때: $t^2+2t-3=0$의 판별식이 $4+12=16>0$이므로 실근 $x, y$가 존재하고 $|x-y|=\\sqrt{(-2)^2-4(-3)}=\\sqrt{16}=4$\n따라서 $|x-y|$의 최댓값은 $4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "대칭식 연립이차방정식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "합·곱 치환 후 판별식 및 차의 절댓값 계산으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대칭형 연립이차방정식을 합과 곱 $u=x+y, v=xy$로 치환하여 풀고 실근 존재 확인 후 $|x-y|$의 최댓값을 구한다.",
    "level": "중",
    "primaryMethod": "$u=x+y, v=xy$로 치환해 $u^2-2u-8=0$에서 $(u, v)=(4, 3), (-2, -3)$을 구한다.",
    "decisiveStep": "각 경우 $|x-y|=\\sqrt{u^2-4v}$를 계산해 $\\sqrt{4}=2$와 $\\sqrt{16}=4$ 중 최댓값 $4$를 택한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "연립방정식",
      "l4": "대칭식 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_SYSTEM_EQUATION",
      "templateKey": "TPL_H1_SYSTEM_BRANCH_COMMON_ROOT",
      "why": "$u=x+y, v=xy$로 치환해 $u^2-2u-8=0$에서 $(u, v)=(4, 3), (-2, -3)$을 구한다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_SYMMETRIC_POLYNOMIAL_REDUCTION",
      "CC_VARIABLE_SIGN",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_REAL_ROOTS",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "25_팔마고_1학기_중간_고1_유사2_Q12",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "$|x-y|$의 최댓값은?"
          }
        ],
        "method": [
          {
            "term": "대칭식",
            "src": "solution",
            "quote": "$x+y=u$, $xy=v$로 놓으면",
            "evidenceType": "IMPLIED",
            "justification": "x+y와 xy로 대칭식을 치환하여 연립방정식을 품"
          }
        ],
        "given": [
          {
            "term": "연립방정식",
            "src": "stem",
            "quote": "연립방정식 $\\begin{cases} x+y-xy=1 \\\\ x^2+y^2=10 \\end{cases}$을 만족시키는"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "두 실수 $x, y$에 대하여"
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
    "points": 4.5,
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
      "고차식 조건"
    ],
    "content": "최고차항의 계수가 $1$인 삼차다항식 $P(x)$가 다음 조건을 모두 만족시킬 때, $P(2)$의 값은? [4.5점]<br><div class='box'><br>(가) $P(x)$를 $x+1$로 나누었을 때의 몫은 $Q(x)$이고 나머지는 $4$이다.<br>(나) $Q(x)$를 $x^2-x+1$로 나누었을 때의 나머지는 $3$이다.<br></div>",
    "choices": [
      "$22$",
      "$24$",
      "$26$",
      "$28$",
      "$30$"
    ],
    "answer": "①",
    "solution": "조건 (가)에 의하여 $P(x)=(x+1)Q(x)+4$이다.\n$P(x)$가 최고차항의 계수가 $1$인 삼차다항식이므로 몫 $Q(x)$는 최고차항의 계수가 $1$인 이차다항식이다.\n조건 (나)에서 $Q(x)$를 이차식 $x^2-x+1$로 나누었을 때의 몫은 상수항 $1$이어야 하므로\n$Q(x)=(x^2-x+1)\\cdot 1+3=x^2-x+4$\n따라서 $P(x)=(x+1)(x^2-x+4)+4$이므로\n$P(2)=(2+1)(2^2-2+4)+4=3\\times 6+4=22$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차다항식 나눗셈 조건 해석 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "차수·최고차항 계수 추론과 수치대입만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차식의 최고차항 계수 조건과 몫 $Q(x)$에 대한 이차식 나눗셈 나머지 조건을 결합해 $P(x)$를 완전히 결정한다.",
    "level": "상",
    "primaryMethod": "$P(x)=(x+1)Q(x)+4$에서 $Q(x)$가 최고차항 계수 $1$인 이차식임을 이용해 $Q(x)=(x^2-x+1)+3$으로 결정한다.",
    "decisiveStep": "$P(x)=(x+1)(x^2-x+4)+4$에 $x=2$를 대입해 $P(2)=22$를 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "고차식 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "$P(x)=(x+1)Q(x)+4$에서 $Q(x)$가 최고차항 계수 $1$인 이차식임을 이용해 $Q(x)=(x^2-x+1)+3$으로 결정한다."
    },
    "crossConceptKeys": [
      "CC_REMAINDER_THEOREM",
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "25_팔마고_1학기_중간_고1_유사2_Q13",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "함숫값",
            "src": "stem",
            "quote": "$P(2)$의 값은?"
          }
        ],
        "method": [
          {
            "term": "나머지정리",
            "src": "solution",
            "quote": "조건 (가)에 의하여 $P(x)=(x+1)Q(x)+4$이다.",
            "evidenceType": "IMPLIED",
            "justification": "나눗셈 항등식을 세워 Q(x)의 차수와 최고차항 계수를 결정함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "최고차항의 계수가 $1$인 삼차다항식 $P(x)$가"
          }
        ],
        "condition": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "나머지는 $3$이다."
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
    "content": "복소수 $z=\\dfrac{1-i}{\\sqrt{2}}$에 대하여 $z^2+2z^4+3z^6+\\cdots+12z^{24}=a+bi$일 때, 두 실수 $a, b$에 대하여 $a+b$의 값은? (단, $i=\\sqrt{-1}$) [4.5점]",
    "choices": [
      "$12$",
      "$14$",
      "$16$",
      "$18$",
      "$20$"
    ],
    "answer": "①",
    "solution": "$z^2=\\left(\\dfrac{1-i}{\\sqrt{2}}\\right)^2=\\dfrac{1-2i+i^2}{2}=-i$이다.\n따라서 주어진 식은 $w=-i$라 할 때 $w+2w^2+3w^3+\\cdots+12w^{12}$이다.\n$k=0, 1, 2$에 대하여 연속한 $4$개 항의 합을 구하면\n$(4k+1)(-i)+(4k+2)(-1)+(4k+3)i+(4k+4)(1)=2+2i$\n전체 $12$개 항은 $3$개의 묶음이므로\n$z^2+2z^4+\\cdots+12z^{24}=3(2+2i)=6+6i$\n$a, b$가 실수이므로 $a=6, b=6$이고 $a+b=12$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 거듭제곱의 주기성과 급수 합 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "제곱 계산 후 4항 주기 묶음 계산만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복소수 $z=\\frac{1-i}{\\sqrt{2}}$의 제곱 $z^2=-i$의 주기 $4$와 계수가 $1$씩 증가하는 급수의 $4$항 묶음 규칙을 결합한 문항이다.",
    "level": "중",
    "primaryMethod": "$z^2=-i$임을 구해 $w=-i$로 놓고 연속한 $4$개 항 $(4k+1)w+(4k+2)w^2+(4k+3)w^3+(4k+4)w^4=2+2i$임을 이용한다.",
    "decisiveStep": "$12$개 항이 $3$묶음이므로 $3(2+2i)=6+6i$에서 $a+b=12$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "주기성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
      "templateKey": "TPL_H1_COMPLEX_I_PERIOD",
      "why": "$z^2=-i$임을 구해 $w=-i$로 놓고 연속한 $4$개 항 $(4k+1)w+(4k+2)w^2+(4k+3)w^3+(4k+4)w^4=2+2i$임을 이용한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "25_팔마고_1학기_중간_고1_유사2_Q14",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$a+b$의 값은?"
          }
        ],
        "method": [
          {
            "term": "주기",
            "src": "solution",
            "quote": "연속한 $4$개 항의 합을 구하면",
            "evidenceType": "IMPLIED",
            "justification": "(-i)의 4주기 성질을 이용해 4개 항씩 묶어 합을 구함"
          }
        ],
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "복소수 $z=\\dfrac{1-i}{\\sqrt{2}}$에 대하여"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "두 실수 $a, b$에 대하여"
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
    "content": "계수가 실수인 이차방정식 $x^2+ax+b=0$의 한 근이 $\\dfrac{5}{2-i}$일 때, 이차함수 $y=x^2-bx+a+k$의 그래프가 $x$축과 서로 다른 두 점에서 만나도록 하는 정수 $k$의 최댓값은? (단, $i=\\sqrt{-1}$) [4.5점]",
    "choices": [
      "$7$",
      "$8$",
      "$9$",
      "$10$",
      "$11$"
    ],
    "answer": "④",
    "solution": "$\\dfrac{5}{2-i}=\\dfrac{5(2+i)}{(2-i)(2+i)}=\\dfrac{5(2+i)}{5}=2+i$\n계수가 실수인 이차방정식의 한 근이 $2+i$이므로 다른 한 근은 $2-i$이다.\n근과 계수의 관계에 의하여\n$-a=(2+i)+(2-i)=4\\implies a=-4$\n$b=(2+i)(2-i)=4+1=5$\n따라서 이차함수는 $y=x^2-5x-4+k$이다.\n이 그래프가 $x$축과 서로 다른 두 점에서 만나려면 이차방정식 $x^2-5x-4+k=0$의 판별식 $D>0$이어야 한다.\n$D=(-5)^2-4(-4+k)=41-4k>0\\implies k<\\dfrac{41}{4}=10.25$\n따라서 정수 $k$의 최댓값은 $10$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "켤레근 성질과 이차함수 판별식 결합 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "실수화·근과 계수의 관계·판별식 부등식 풀이로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분수 꼴 복소수를 실수화해 실계수 이차방정식의 켤레근을 구하고, 계수가 뒤바뀐 이차함수의 $x$축 교점 조건을 판정한다.",
    "level": "중",
    "primaryMethod": "$\\frac{5}{2-i}=2+i$와 켤레근 $2-i$로 $a=-4, b=5$를 구한 뒤 $y=x^2-5x-4+k$의 판별식 $D>0$을 푼다.",
    "decisiveStep": "$41-4k>0\\implies k<10.25$에서 정수 $k$의 최댓값 $10$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "복소수 근",
      "l4": "허근"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
      "templateKey": "TPL_H1_COMPLEX_CONJUGATE_ROOT_EQUATION",
      "why": "$\\frac{5}{2-i}=2+i$와 켤레근 $2-i$로 $a=-4, b=5$를 구한 뒤 $y=x^2-5x-4+k$의 판별식 $D>0$을 푼다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_VIETA_FORMULAS_QUADRATIC",
      "CC_CUBIC_OMEGA_PROPERTIES",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_INTEGER",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "25_팔마고_1학기_중간_고1_유사2_Q15",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "정수 $k$의 최댓값은?"
          }
        ],
        "method": [
          {
            "term": "켤레복소수",
            "src": "solution",
            "quote": "계수가 실수인 이차방정식의 한 근이 $2+i$이므로 다른 한 근은 $2-i$이다.",
            "evidenceType": "IMPLIED",
            "justification": "실계수 이차방정식의 켤레복소수 근 성질을 적용함"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "계수가 실수인 이차방정식 $x^2+ax+b=0$의 한 근이"
          }
        ],
        "condition": [
          {
            "term": "교점",
            "src": "stem",
            "quote": "$x$축과 서로 다른 두 점에서 만나도록 하는"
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
    "points": 4.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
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
    "content": "$-20 \\le m \\le 20$, $-20 \\le n \\le 20$인 두 정수 $m, n$에 대하여 다음 조건을 모두 만족시키는 순서쌍 $(m, n)$의 개수는? [4.8점]<br><div class='box'><br>(가) 이차방정식 $x^2+2mx+n=0$은 중근을 갖는다.<br>(나) 이차방정식 $x^2+2nx+m+12=0$은 서로 다른 두 실근을 갖는다.<br></div>",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "④",
    "solution": "조건 (가)에서 이차방정식 $x^2+2mx+n=0$이 중근을 가지므로 판별식 $\\dfrac{D_1}{4}=m^2-n=0\\implies n=m^2$이다.\n$-20 \\le n \\le 20$이므로 $0 \\le m^2 \\le 20$에서 가능한 정수 $m$은 $-4, -3, -2, -1, 0, 1, 2, 3, 4$이다.\n조건 (나)에서 이차방정식 $x^2+2nx+m+12=0$이 서로 다른 두 실근을 가지므로\n$\\dfrac{D_2}{4}=n^2-(m+12)=m^4-m-12>0$\n각 $m$에 대하여 $m^4-m-12$의 부호를 확인하면\n$m=-4$: $256+4-12=248>0$ (성립)\n$m=-3$: $81+3-12=72>0$ (성립)\n$m=-2$: $16+2-12=6>0$ (성립)\n$m=-1$: $1+1-12=-10<0$ (불성립)\n$m=0$: $-12<0$ (불성립)\n$m=1$: $1-1-12=-12<0$ (불성립)\n$m=2$: $16-2-12=2>0$ (성립)\n$m=3$: $81-3-12=66>0$ (성립)\n$m=4$: $256-4-12=240>0$ (성립)\n따라서 조건을 만족시키는 $m$은 $-4, -3, -2, 2, 3, 4$로, 순서쌍 $(m, n)$의 개수는 $6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "정수 조건과 두 이차방정식 판별식 교차 판정 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "정수 후보 대입 표 판정만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 이차방정식의 중근 조건($n=m^2$)과 서로 다른 두 실근 조건($m^4-m-12>0$)을 정수 범위 내에서 동시에 판정해 순서쌍을 세는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "조건 (가)에서 $n=m^2$과 $-20\\le n\\le 20$으로 $|m|\\le 4$를 얻고, 조건 (나)의 $m^4-m-12>0$을 대입해 필터링한다.",
    "decisiveStep": "$m\\in\\{-4,-3,-2,-1,0,1,2,3,4\\}$ 중 $m=-1, 0, 1$을 제외해 $6$개를 확정한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 근",
      "l4": "판별식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
      "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE",
      "why": "조건 (가)에서 $n=m^2$과 $-20\\le n\\le 20$으로 $|m|\\le 4$를 얻고, 조건 (나)의 $m^4-m-12>0$을 대입해 필터링한다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_DISTINCT_REAL_ROOTS",
      "COND_DOUBLE_ROOT",
      "COND_EXACT_INT_COUNT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "25_팔마고_1학기_중간_고1_유사2_Q16",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "개수",
            "src": "stem",
            "quote": "순서쌍 $(m, n)$의 개수는?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $\\dfrac{D_1}{4}=m^2-n=0\\implies n=m^2$이다.",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "$-20 \\le m \\le 20$, $-20 \\le n \\le 20$인 두 정수 $m, n$에 대하여"
          }
        ],
        "condition": [
          {
            "term": "중근",
            "src": "stem",
            "quote": "중근을 갖는다."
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
    "points": 4.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_APPLICATION",
    "category": "이차방정식과 이차함수 > 최대·최소",
    "tags": [
      "이차방정식과 이차함수",
      "최대·최소",
      "조건식 활용"
    ],
    "content": "밑변의 길이 $\\overline{BC}=8$이고 높이가 $6$인 이등변삼각형 $ABC$ ($\\overline{AB}=\\overline{AC}$) 내부에 한 변이 선분 $BC$ 위에 놓이도록 직사각형 $PQRS$를 내접시키려고 한다. 직사각형 $PQRS$의 넓이가 최대일 때, 이 직사각형의 둘레의 길이는? [4.8점]",
    "choices": [
      "$10$",
      "$12$",
      "$14$",
      "$16$",
      "$18$"
    ],
    "answer": "③",
    "solution": "직사각형 $PQRS$에서 선분 $QR$이 선분 $BC$ 위에 놓이고, 두 점 $P, S$가 각각 변 $AB, AC$ 위에 있다고 하자.\n$\\overline{PS}=x$ ($0<x<8$), $\\overline{PQ}=y$ ($0<y<6$)이라 하면, 삼각형 $APS$와 삼각형 $ABC$가 닮음이므로\n$\\dfrac{6-y}{6}=\\dfrac{x}{8}\\implies y=6-\\dfrac{3}{4}x$\n직사각형의 넓이 $S(x)$는\n$S(x)=xy=x\\left(6-\\dfrac{3}{4}x\\right)=-\\dfrac{3}{4}x^2+6x=-\\dfrac{3}{4}(x-4)^2+12$\n따라서 $0<x<8$에서 $x=4$일 때 넓이가 최대가 되고, 이때 $y=6-\\dfrac{3}{4}\\cdot 4=3$이다.\n구하는 직사각형의 둘레의 길이는 $2(x+y)=2(4+3)=14$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "이등변삼각형 내부에 내접하는 직사각형 도형은 기본 함수 플롯 엔진 미지원 영역이므로 구체적 작도 명세를 기술한다.",
      "spec": "꼭짓점 A(4, 6), B(0, 0), C(8, 0)인 이등변삼각형 ABC(면 채움 없음, 검정 실선)를 그리고, 꼭짓점 A에서 밑변 BC에 내린 수선의 발 H(4, 0)를 점선 보조선과 직각 기호로 표시하며 높이 치수선 '6'과 밑변 치수선 '8'을 표기한다. 변 AB, AC 위의 점 P, S와 밑변 BC 위의 점 Q, R로 이루어진 내접 직사각형 PQRS(파란색 실선, 면 채움 없음)를 그리고 가로 길이 x, 세로 길이 y 라벨을 붙인다."
    },
    "solutionPlan": {
      "kind": "polynomial-spike-v1",
      "title": "내접 직사각형의 넓이 S(x) = -3/4(x-4)² + 12",
      "width": 380,
      "height": 260,
      "domain": [
        0,
        8
      ],
      "range": [
        0,
        15
      ],
      "functions": [
        {
          "expr": "-0.75*(x-4)^2 + 12",
          "label": "S(x)",
          "color": "#2563eb"
        }
      ],
      "points": [
        {
          "x": 4,
          "y": 12,
          "label": "(4, 12) 최대"
        }
      ],
      "axes": true,
      "grid": true
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이등변삼각형에 내접하는 직사각형의 넓이를 닮음비를 이용해 이차함수로 모델링한 뒤 넓이가 최대일 때의 둘레를 구한다.",
    "level": "상",
    "primaryMethod": "직사각형 가로 $x$, 세로 $y$에 대해 닮음비 $\\frac{6-y}{6}=\\frac{x}{8}$을 세워 $S(x)=-\\frac{3}{4}(x-4)^2+12$를 구한다.",
    "decisiveStep": "넓이 최대 조건 $x=4$에서 $y=3$을 구해 둘레 $2(4+3)=14$를 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "조건식 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_MODEL",
      "why": "직사각형 가로 $x$, 세로 $y$에 대해 닮음비 $\\frac{6-y}{6}=\\frac{x}{8}$을 세워 $S(x)=-\\frac{3}{4}(x-4)^2+12$를 구한다."
    },
    "crossConceptKeys": [
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA",
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "questionUid": "25_팔마고_1학기_중간_고1_유사2_Q17",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "둘레",
            "src": "stem",
            "quote": "이 직사각형의 둘레의 길이는?"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "$S(x)=xy=x\\left(6-\\dfrac{3}{4}x\\right)=-\\dfrac{3}{4}x^2+6x=-\\dfrac{3}{4}(x-4)^2+12$",
            "evidenceType": "IMPLIED",
            "justification": "넓이 식을 이차함수 표준형으로 변형해 최댓값일 때의 x를 구함"
          }
        ],
        "given": [
          {
            "term": "이등변삼각형",
            "src": "stem",
            "quote": "밑변의 길이 $\\overline{BC}=8$이고 높이가 $6$인 이등변삼각형 $ABC$"
          }
        ],
        "condition": [
          {
            "term": "내접",
            "src": "stem",
            "quote": "직사각형 $PQRS$를 내접시키려고 한다."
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
    "points": 5.2,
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
    "content": "최고차항의 계수가 $1$인 이차다항식 $Q(x)$와 다항식 $P(x)$가 모든 실수 $x$에 대하여 $\\{Q(x)\\}^2+\\{Q(x+2)\\}^2=(x-1)P(x)$를 만족시킨다. $P(x)$를 $Q(x)$로 나누었을 때의 나머지를 $R(x)$라 할 때, $R(3)$의 값은? (단, $P(x)$와 $Q(x)$의 모든 계수는 실수이다.) [5.2점]",
    "choices": [
      "$8$",
      "$16$",
      "$20$",
      "$24$",
      "$32$"
    ],
    "answer": "⑤",
    "solution": "주어진 항등식의 양변에 $x=1$을 대입하면 $\\{Q(1)\\}^2+\\{Q(3)\\}^2=0$이다.\n$Q(x)$의 계수가 모두 실수이므로 $Q(1), Q(3)$은 실수이고, 따라서 $Q(1)=0$, $Q(3)=0$이다.\n$Q(x)$는 최고차항의 계수가 $1$인 이차다항식이므로 $Q(x)=(x-1)(x-3)$이다.\n이를 항등식에 대입하면\n$(x-1)^2(x-3)^2+(x+1)^2(x-1)^2=(x-1)P(x)$\n$(x-1)^2\\{(x-3)^2+(x+1)^2\\}=(x-1)P(x)$\n$(x-1)^2(2x^2-4x+10)=(x-1)P(x)$\n따라서 $P(x)=2(x-1)(x^2-2x+5)$이다.\n$x^2-2x+5=(x-3)(x+1)+8$이므로\n$P(x)=2(x-1)(x-3)(x+1)+16(x-1)=Q(x)(2x+2)+16(x-1)$\n나머지 $R(x)=16(x-1)$이므로 $R(3)=16(3-1)=32$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 항등식과 실수 제곱합 조건을 결합한 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수치대입과 다항식 나눗셈 변형만으로 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱의 합 항등식에 $x=1$을 대입해 실계수 조건으로 $Q(x)$의 두 근을 확정하고, 이를 통해 $P(x)$와 나머지 $R(x)$를 구하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "$x=1$ 대입으로 $\\{Q(1)\\}^2+\\{Q(3)\\}^2=0\\implies Q(x)=(x-1)(x-3)$을 확정한다.",
    "decisiveStep": "$P(x)=2(x-1)(x^2-2x+5)$를 $Q(x)=(x-1)(x-3)$으로 나누어 $R(x)=16(x-1)$을 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "고차식 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "$x=1$ 대입으로 $\\{Q(1)\\}^2+\\{Q(3)\\}^2=0\\implies Q(x)=(x-1)(x-3)$을 확정한다."
    },
    "crossConceptKeys": [
      "CC_REMAINDER_THEOREM",
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "questionUid": "25_팔마고_1학기_중간_고1_유사2_Q18",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "함숫값",
            "src": "stem",
            "quote": "$R(3)$의 값은?"
          }
        ],
        "method": [
          {
            "term": "수치대입법",
            "src": "solution",
            "quote": "주어진 항등식의 양변에 $x=1$을 대입하면",
            "evidenceType": "IMPLIED",
            "justification": "우변이 0이 되는 x=1을 대입하여 Q(1)=Q(3)=0을 도출함"
          }
        ],
        "given": [
          {
            "term": "항등식",
            "src": "stem",
            "quote": "모든 실수 $x$에 대하여 $\\{Q(x)\\}^2+\\{Q(x+2)\\}^2=(x-1)P(x)$를 만족시킨다."
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "$P(x)$와 $Q(x)$의 모든 계수는 실수이다."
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
    "points": 5.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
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
      "복소수 조건"
    ],
    "content": "$5 \\le n \\le 60$인 자연수 $n$에 대하여 복소수 $z=\\dfrac{\\sqrt{3}+i}{4}$일 때, $z^n$이 음의 실수가 되도록 하는 $n$의 개수를 $a$, $z^n$이 실수가 되도록 하는 $n$ 중 $2^{-40} < z^n\\overline{z^n} < 2^{-10}$을 만족시키는 $n$의 개수를 $b$라 하자. $a+b$의 값은? (단, $i=\\sqrt{-1}$이고, $\\bar{z}$는 $z$의 켤레복소수이다.) [5.2점]",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "④",
    "solution": "$w=\\dfrac{\\sqrt{3}+i}{2}$라 하면 $z=\\dfrac{1}{2}w$이다.\n$w^2=\\dfrac{2+2\\sqrt{3}i}{4}=\\dfrac{1+\\sqrt{3}i}{2}$, $w^3=w^2\\cdot w=\\dfrac{4i}{4}=i$이므로 $w^6=-1$, $w^{12}=1$이다.\n(1) $z^n=2^{-n}w^n$이 음의 실수가 되려면 $w^n$이 음의 실수여야 하므로 $n=12k+6$ ($k$는 음이 아닌 정수)이다.\n$5 \\le 12k+6 \\le 60$을 만족하는 $n$은 $6, 18, 30, 42, 54$이므로 $a=5$이다.\n(2) $z^n$이 실수가 되려면 $n$은 $6$의 배수여야 한다.\n한편 $z\\bar{z}=\\dfrac{3+1}{16}=\\dfrac{1}{4}=2^{-2}$이므로 $z^n\\overline{z^n}=(z\\bar{z})^n=2^{-2n}$이다.\n$2^{-40} < 2^{-2n} < 2^{-10}$에서 $10 < 2n < 40\\implies 5 < n < 20$\n이 범위에서 $6$의 배수는 $6, 12, 18$이므로 $b=3$이다.\n따라서 $a+b=5+3=8$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 거듭제곱의 부호·주기성과 크기 부등식 결합 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "거듭제곱 주기 판정과 지수 부등식 풀이만으로 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값이 $1$이 아닌 복소수 $z=\\frac{\\sqrt{3}+i}{4}$의 거듭제곱에서 음의 실수 주기 조건과 노름 부등식 조건을 독립적으로 교차 계수하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "$w=\\frac{\\sqrt{3}+i}{2}$의 주기 $w^6=-1, w^{12}=1$과 $z^n\\bar{z}^n=2^{-2n}$을 분리해 $a$와 $b$를 각각 구한다.",
    "decisiveStep": "$n\\equiv 6\\pmod{12}$에서 $a=5$, $10<2n<40$과 $6\\mid n$에서 $n\\in\\{6,12,18\\}$로 $b=3$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "복소수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
      "templateKey": "TPL_H1_COMPLEX_REAL_IMAG_CONSTRAINT",
      "why": "$w=\\frac{\\sqrt{3}+i}{2}$의 주기 $w^6=-1, w^{12}=1$과 $z^n\\bar{z}^n=2^{-2n}$을 분리해 $a$와 $b$를 각각 구한다."
    },
    "crossConceptKeys": [
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_EXACT_INT_COUNT",
      "COND_NATURAL_NUMBER",
      "COND_REAL_COEFFICIENT",
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "25_팔마고_1학기_중간_고1_유사2_Q19",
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
            "term": "주기",
            "src": "solution",
            "quote": "$w^3=w^2\\cdot w=\\dfrac{4i}{4}=i$이므로 $w^6=-1$, $w^{12}=1$이다.",
            "evidenceType": "IMPLIED",
            "justification": "단위복소수 인수의 거듭제곱 주기를 구해 실수 및 음의 실수 조건을 분류함"
          }
        ],
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "복소수 $z=\\dfrac{\\sqrt{3}+i}{4}$일 때"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "$z^n$이 음의 실수가 되도록 하는"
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
    "points": 4.0,
    "questionType": "서술형",
    "layoutTag": "wide",
    "wide": true,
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
    "content": "[서답형(서술형) 1] 다항식 $P(x)$를 $x-2$로 나누었을 때의 나머지는 $5$이고, $x+3$으로 나누었을 때의 나머지는 $-10$이다. 다항식 $(x+1)P(x)$를 $(x-2)(x+3)$으로 나누었을 때의 나머지 $R(x)$를 구하는 과정을 풀이과정과 함께 서술하시오. [4.0점]",
    "choices": [],
    "answer": "$-x+17$",
    "solution": "나머지정리에 의하여 $P(2)=5$, $P(-3)=-10$이다.\n$(x+1)P(x)$를 이차식 $(x-2)(x+3)$으로 나누었을 때의 몫을 $Q(x)$, 나머지를 $R(x)=ax+b$ ($a, b$는 상수)라 하면\n$(x+1)P(x)=(x-2)(x+3)Q(x)+ax+b$\n양변에 $x=2$를 대입하면 $(2+1)P(2)=3\\cdot 5=15=2a+b$\n양변에 $x=-3$을 대입하면 $(-3+1)P(-3)=-2(-10)=20=-3a+b$\n두 식을 빼면 $5a=-5\\implies a=-1$, $b=15-2(-1)=17$\n따라서 구하는 나머지 $R(x)=-x+17$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "나머지정리를 이용한 이차식 나눗셈 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "항등식 설정 후 두 값 대입과 연립풀이만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다항식 $P(x)$에 $(x+1)$을 곱한 새 다항식을 이차식으로 나눈 나머지를 나머지정리와 연립방정식으로 구하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$(x+1)P(x)=(x-2)(x+3)Q(x)+ax+b$에 $x=2, -3$을 대입해 연립한다.",
    "decisiveStep": "$2a+b=15$, $-3a+b=20$에서 $a=-1, b=17$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "일차식으로 나눈 나머지"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "$(x+1)P(x)=(x-2)(x+3)Q(x)+ax+b$에 $x=2, -3$을 대입해 연립한다."
    },
    "crossConceptKeys": [
      "CC_REMAINDER_THEOREM",
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "25_팔마고_1학기_중간_고1_유사2_Q20",
      "format": "서술형",
      "slots": {
        "goal": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "나머지 $R(x)$를 구하는 과정을"
          }
        ],
        "method": [
          {
            "term": "나머지정리",
            "src": "solution",
            "quote": "나머지정리에 의하여 $P(2)=5$, $P(-3)=-10$이다.",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $P(x)$를 $x-2$로 나누었을 때의 나머지는 $5$이고"
          }
        ],
        "condition": [
          {
            "term": "다항식의나눗셈",
            "src": "stem",
            "quote": "$(x+1)P(x)$를 $(x-2)(x+3)$으로 나누었을 때의"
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
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_APPLICATION",
    "category": "이차방정식과 이차함수 > 최대·최소",
    "tags": [
      "이차방정식과 이차함수",
      "최대·최소",
      "구간 최대·최소"
    ],
    "content": "[서답형(서술형) 2] 지면으로부터 $15\\text{m}$ 높이의 옥상에서 수직 위로 던진 공의 $t$초 후의 지면으로부터의 높이 $h(t)\\text{m}$가 $h(t)=-5t^2+10t+15$ ($t \\ge 0$)라 할 때, 다음 물음에 답하시오. (단, 공의 크기는 생각하지 않는다.) [총 5.0점]<br><br>(1) 이 공이 지면에 떨어지는 것은 던진 지 몇 초 후인지 구하시오. [1.0점]<br>(2) $0 \\le t \\le 3$에서 이 공의 지면으로부터의 최대 높이와 최소 높이를 각각 구하시오. [2.0점]<br>(3) 이 공의 높이가 지면으로부터 $15\\text{m}$ 이상인 시간은 총 몇 초 동안인지 구하시오. [2.0점]",
    "choices": [],
    "answer": "(1) $3$초 (2) 최대 높이: $20\\text{m}$, 최소 높이: $0\\text{m}$ (3) $2$초",
    "solution": "(1) 지면에 떨어질 때 $h(t)=0$이므로\n$-5t^2+10t+15=-5(t^2-2t-3)=-5(t-3)(t+1)=0$\n$t \\ge 0$이므로 $t=3$초 후이다.\n(2) $h(t)=-5(t-1)^2+20$에서 $0 \\le t \\le 3$에 꼭짓점 $t=1$이 포함된다.\n$t=1$일 때 최댓값은 $20\\text{m}$이고, 양 끝점 $h(0)=15$, $h(3)=0$이므로 최솟값은 $0\\text{m}$이다.\n(3) $-5t^2+10t+15 \\ge 15$에서 $-5t(t-2) \\ge 0\\implies 0 \\le t \\le 2$\n따라서 높이가 $15\\text{m}$ 이상인 시간은 총 $2$초 동안이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수의 실생활 활용 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해, 완전제곱식 변형, 이차부등식 풀이로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수로 모델링된 공의 높이 식에서 지면 도달 시각, 제한 구간 내 최대·최소 높이, 특정 높이 이상 체공 시간을 종합 서술하는 문항이다.",
    "level": "중",
    "primaryMethod": "$h(t)=-5(t-1)^2+20$으로 변형해 꼭짓점과 양 끝점 값을 비교하고 $h(t)=0$, $h(t)\\ge 15$를 푼다.",
    "decisiveStep": "(1) $t=3$초, (2) 최댓값 $20\\text{m}$, 최솟값 $0\\text{m}$, (3) $0\\le t\\le 2$에서 $2$초 동안임을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "$h(t)=-5(t-1)^2+20$으로 변형해 꼭짓점과 양 끝점 값을 비교하고 $h(t)=0$, $h(t)\\ge 15$를 푼다."
    },
    "crossConceptKeys": [
      "CC_COMPLETE_SQUARE",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "25_팔마고_1학기_중간_고1_유사2_Q21",
      "format": "서술형",
      "slots": {
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "최대 높이와 최소 높이를 각각 구하시오."
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "$h(t)=-5(t-1)^2+20$에서 $0 \\le t \\le 3$에 꼭짓점 $t=1$이 포함된다.",
            "evidenceType": "IMPLIED",
            "justification": "이차함수를 표준형으로 변형해 제한 구간 최대·최소를 판정함"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "높이 $h(t)\\text{m}$가 $h(t)=-5t^2+10t+15$ ($t \\ge 0$)라 할 때"
          }
        ],
        "condition": [
          {
            "term": "정의역제한",
            "src": "stem",
            "quote": "$0 \\le t \\le 3$에서"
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
    "points": 5.0,
    "questionType": "서술형",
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
      "이차식"
    ],
    "content": "[서답형(서술형) 3] 삼차다항식 $f(x)=x^3-ax^2+7x-6$이 $x-2$로 나누어떨어질 때, 다음 물음에 답하시오. [총 5.0점]<br><br>(1) 상수 $a$의 값을 구하시오. [1.0점]<br>(2) 다항식 $f(x)$를 계수가 유리수인 범위에서 인수분해하시오. [2.0점]<br>(3) 다항식 $f(x)$를 복소수 범위에서 인수분해하시오. [2.0점]",
    "choices": [],
    "answer": "(1) $a=4$ (2) $(x-2)(x^2-2x+3)$ (3) $(x-2)(x-1-\\sqrt{2}i)(x-1+\\sqrt{2}i)$",
    "solution": "(1) $f(x)$가 $x-2$로 나누어떨어지므로 인수정리에 의하여 $f(2)=0$이다.\n$8-4a+14-6=16-4a=0\\implies a=4$\n(2) $f(x)=x^3-4x^2+7x-6$을 $x-2$로 나누어 조립제법을 적용하면\n$f(x)=(x-2)(x^2-2x+3)$\n$x^2-2x+3=0$의 판별식이 $1-3=-2<0$이므로 유리수 범위에서는 더 이상 인수분해되지 않는다.\n(3) 이차방정식 $x^2-2x+3=0$의 근은 $x=1\\pm\\sqrt{2}i$이므로 복소수 범위에서 인수분해하면\n$f(x)=(x-2)(x-1-\\sqrt{2}i)(x-1+\\sqrt{2}i)$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "유리수 및 복소수 범위 인수분해 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "조립제법과 근의 공식 적용만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인수정리로 미정계수 $a$를 먼저 확정한 뒤 유리수 범위 및 복소수 범위까지 단계적으로 인수분해하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$f(2)=0$에서 $a=4$를 구하고, $f(x)=(x-2)(x^2-2x+3)$을 얻은 뒤 근의 공식으로 복소수 일차식까지 분해한다.",
    "decisiveStep": "$x^2-2x+3=0$의 두 허근 $1\\pm\\sqrt{2}i$를 구해 $(x-2)(x-1-\\sqrt{2}i)(x-1+\\sqrt{2}i)$로 인수분해한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "이차식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
      "why": "$f(2)=0$에서 $a=4$를 구하고, $f(x)=(x-2)(x^2-2x+3)$을 얻은 뒤 근의 공식으로 복소수 일차식까지 분해한다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_FACTOR_THEOREM"
    ],
    "conditionKeys": [
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "25_팔마고_1학기_중간_고1_유사2_Q22",
      "format": "서술형",
      "slots": {
        "goal": [
          {
            "term": "인수분해",
            "src": "stem",
            "quote": "복소수 범위에서 인수분해하시오."
          }
        ],
        "method": [
          {
            "term": "근의공식",
            "src": "solution",
            "quote": "이차방정식 $x^2-2x+3=0$의 근은 $x=1\\pm\\sqrt{2}i$이므로",
            "evidenceType": "IMPLIED",
            "justification": "이차식의 근의 공식을 이용해 복소수 범위 일차식으로 분해함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "삼차다항식 $f(x)=x^3-ax^2+7x-6$이"
          }
        ],
        "condition": [
          {
            "term": "인수정리",
            "src": "stem",
            "quote": "$x-2$로 나누어떨어질 때"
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
    "points": 6.0,
    "questionType": "서술형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-SYSTEM_OF_EQUATIONS",
    "conceptClusterKey": "H22-C-06-SYSTEM_OF_EQUATIONS",
    "category": "여러 가지 방정식 > 연립방정식",
    "tags": [
      "여러 가지 방정식",
      "연립방정식",
      "이차식이 포함된 연립방정식"
    ],
    "content": "[서답형(서술형) 4] 연립방정식 $\\begin{cases} x^2-y^2-3x+3y=0 \\\\ x^2+2y^2=k^2 \\end{cases}$이 정확히 세 쌍의 실수해 $(x, y)$를 갖도록 하는 모든 양수 $k$의 값을 구하는 과정을 풀이과정과 함께 서술하시오. [6.0점]",
    "choices": [],
    "answer": "$\\sqrt{6}, \\dfrac{3\\sqrt{3}}{2}$",
    "solution": "첫째 식의 좌변을 인수분해하면\n$(x-y)(x+y)-3(x-y)=(x-y)(x+y-3)=0$\n따라서 $x=y$ 또는 $x+y=3$이다.\n(i) $x=y$를 둘째 식에 대입하면 $3y^2=k^2\\implies y=\\pm\\dfrac{k}{\\sqrt{3}}$이므로, 양수 $k$에 대하여 항상 서로 다른 두 쌍의 실수해 $\\left(\\dfrac{k}{\\sqrt{3}}, \\dfrac{k}{\\sqrt{3}}\\right), \\left(-\\dfrac{k}{\\sqrt{3}}, -\\dfrac{k}{\\sqrt{3}}\\right)$가 존재한다.\n(ii) $x=3-y$를 둘째 식에 대입하면\n$(3-y)^2+2y^2=k^2\\implies 3y^2-6y+9-k^2=0$\n이 이차방정식의 판별식 $\\dfrac{D}{4}=9-3(9-k^2)=3(k^2-6)$이다.\n전체 실수해가 정확히 세 쌍이 되려면 다음 두 가지 경우가 가능하다.\n첫째, $3y^2-6y+9-k^2=0$이 중근을 갖고 그 해가 $x=y$의 해와 다를 때이다.\n$D=0$에서 $k^2=6\\implies k=\\sqrt{6}$이고, 이때 $y=1, x=2$이므로 $(2, 1)$은 $x=y$를 만족하지 않아 총 $2+1=3$쌍의 해를 갖는다.\n둘째, $3y^2-6y+9-k^2=0$이 서로 다른 두 실근을 갖지만, 그중 한 쌍이 (i)의 해와 일치할 때이다.\n$x=y$와 $x+y=3$의 교점은 $\\left(\\dfrac{3}{2}, \\dfrac{3}{2}\\right)$이므로 이를 둘째 식에 대입하면\n$\\left(\\dfrac{3}{2}\\right)^2+2\\left(\\dfrac{3}{2}\\right)^2=\\dfrac{27}{4}=k^2\\implies k=\\dfrac{3\\sqrt{3}}{2}$\n이때 $k^2=\\dfrac{27}{4}>6$이므로 $D>0$이고 두 쌍의 해 $\\left(\\dfrac{3}{2}, \\dfrac{3}{2}\\right), \\left(\\dfrac{5}{2}, \\dfrac{1}{2}\\right)$ 중 $\\left(\\dfrac{3}{2}, \\dfrac{3}{2}\\right)$가 (i)과 겹쳐 총 $2+2-1=3$쌍의 해를 갖는다.\n따라서 구하는 모든 양수 $k$의 값은 $\\sqrt{6}$, $\\dfrac{3\\sqrt{3}}{2}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연립이차방정식의 실수해 개수 조건 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해 후 경우 분류와 판별식·교점 대입만으로 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "첫째 식을 두 일차식의 곱으로 인수분해한 뒤, 둘째 이차식과 만나는 해가 정확히 세 쌍이 되도록 접하는 경우와 두 직선의 교점이 둘째 곡선 위에 놓여 해가 겹치는 경우를 모두 빠짐없이 구해야 하는 최고난도 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "첫째 식을 $(x-y)(x+y-3)=0$으로 인수분해하고 $x=y$와 $x=3-y$를 $x^2+2y^2=k^2$에 대입한다.",
    "decisiveStep": "접하는 경우 $D/4=3(k^2-6)=0\\implies k=\\sqrt{6}$과 교점 $(\\frac{3}{2},\\frac{3}{2})$가 겹치는 경우 $k=\\frac{3\\sqrt{3}}{2}$를 모두 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "연립방정식",
      "l4": "이차식이 포함된 연립방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_SYSTEM_EQUATION",
      "templateKey": "TPL_H1_SYSTEM_DIRECT",
      "why": "첫째 식을 $(x-y)(x+y-3)=0$으로 인수분해하고 $x=y$와 $x=3-y$를 $x^2+2y^2=k^2$에 대입한다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_FACTORIZATION"
    ],
    "conditionKeys": [
      "COND_DISTINCT_REAL_ROOTS",
      "COND_DOUBLE_ROOT",
      "COND_POSITIVE_REAL",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "25_팔마고_1학기_중간_고1_유사2_Q23",
      "format": "서술형",
      "slots": {
        "goal": [
          {
            "term": "양수",
            "src": "stem",
            "quote": "모든 양수 $k$의 값을 구하는 과정을"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "첫째 식의 좌변을 인수분해하면",
            "evidenceType": "IMPLIED",
            "justification": "이차식을 두 일차식의 곱으로 인수분해해 경우를 나눔"
          }
        ],
        "given": [
          {
            "term": "연립방정식",
            "src": "stem",
            "quote": "연립방정식 $\\begin{cases} x^2-y^2-3x+3y=0 \\\\ x^2+2y^2=k^2 \\end{cases}$이"
          }
        ],
        "condition": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "정확히 세 쌍의 실수해 $(x, y)$를 갖도록 하는"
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
