/* 2023학년도 제일고 고1 1학기 중간고사 발전형 유사시험지 (유사2) */
window.examTitle = "23_제일고_1학기_중간_고1_유사2";
window.examDisplayTitle = "23_제일고_1학기_중간_고1_유사2";
window.examMeta = {
  "stem": "23_제일고_1학기_중간_고1_유사2",
  "sourceArchiveFile": "original/high/h1/1mid/23_제일고_1학기_중간_고1_기출.js",
  "examFolder": "1mid",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 22,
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
    "points": 4.0,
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
    "category": "항등식과 나머지정리 > 인수정리",
    "tags": [
      "항등식과 나머지정리",
      "인수정리",
      "미정계수 결정"
    ],
    "content": "다항식 $P(x)=x^3+2x^2-3x+a$를 $x+2$로 나누었을 때의 나머지가 $5$일 때, 상수 $a$의 값은? [4.0점]",
    "choices": [
      "$-4$",
      "$-3$",
      "$-2$",
      "$-1$",
      "$1$"
    ],
    "answer": "④",
    "solution": "나머지정리에 의하여 $P(-2)=(-2)^3+2(-2)^2-3(-2)+a=6+a=5$이므로 $a=-1$이다.",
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
    "difficultyReason": "일차식 $x+2$로 나눈 나머지가 $5$일 때 나머지정리로 미정계수 $a$를 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$P(-2)=5$를 대입해 일차방정식을 푼다.",
    "decisiveStep": "$-8+8+6+a=5$에서 $a=-1$을 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "인수정리",
      "l4": "미정계수 결정"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "$P(-2)=5$를 대입해 일차방정식을 푼다."
    },
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_제일고_1학기_중간_고1_유사2_Q01",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $P(x)=x^3+2x^2-3x+a$를"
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
            "quote": "나머지정리에 의하여",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "나머지가 $5$일 때"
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
      "다항식을 일차식으로 나누기"
    ],
    "content": "다음은 다항식 $2x^3+ax^2-x+3$을 $x-2$로 나누었을 때의 몫과 나머지를 조립제법을 이용하여 구하는 과정이다. 세 상수 $a$, $b$, $c$에 대하여 $a+b+c$의 값은? [4.1점]\n$2$ | $2 \\quad a \\quad -1 \\quad 3$\n$\\underline{\\quad\\quad 4 \\quad\\ 6 \\quad\\ b}$\n$\\quad\\ 2 \\quad 3 \\quad\\ 5 \\quad\\ c$",
    "choices": [
      "$20$",
      "$22$",
      "$24$",
      "$26$",
      "$28$"
    ],
    "answer": "②",
    "solution": "조립제법의 과정에서 $a+4=3 \\implies a=-1$이다.\n또한 $b=2\\cdot 5=10$이고 $c=3+b=3+10=13$이다.\n따라서 $a+b+c=-1+10+13=22$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조립제법 빈칸 역추적 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "조립제법 계산만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "조립제법 표의 각 열 덧셈과 곱셈 관계를 역추적하여 계수 $a$와 중간 항 $b$, 나머지 $c$의 합을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$a+4=3$, $b=2\\cdot 5$, $c=3+b$ 관계를 차례로 적용한다.",
    "decisiveStep": "$a=-1, b=10, c=13$을 구해 $a+b+c=22$를 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 나눗셈",
      "l4": "다항식을 일차식으로 나누기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_DIVISION",
      "templateKey": "TPL_H1_POLY_DIVISION_EXECUTION",
      "why": "$a+4=3$, $b=2\\cdot 5$, $c=3+b$ 관계를 차례로 적용한다."
    },
    "crossConceptKeys": [
      "CC_FACTORIZATION",
      "CC_VARIABLE_SIGN"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "23_제일고_1학기_중간_고1_유사2_Q02",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $2x^3+ax^2-x+3$을"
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
            "term": "조립제법",
            "src": "stem",
            "quote": "조립제법을 이용하여",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "몫과 나머지를"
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
    "points": 4.2,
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
    "content": "<보기>에서 옳은 것만을 있는 대로 고른 것은? (단, $i=\\sqrt{-1}$) [4.2점]\n<보기>\nㄱ. $\\overline{3-4i}=3+4i$\nㄴ. $\\sqrt{-2}\\sqrt{-8}=-4$\nㄷ. $\\dfrac{\\sqrt{12}}{\\sqrt{-3}}=2i$\nㄹ. $i^{10}=-1$",
    "choices": [
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄹ",
      "ㄱ, ㄷ, ㄹ",
      "ㄴ, ㄷ, ㄹ"
    ],
    "answer": "③",
    "solution": "ㄱ. $\\overline{3-4i}=3+4i$ (참)\nㄴ. $\\sqrt{-2}\\sqrt{-8}=(\\sqrt{2}i)(2\\sqrt{2}i)=4i^2=-4$ (참)\nㄷ. $\\dfrac{\\sqrt{12}}{\\sqrt{-3}}=\\dfrac{2\\sqrt{3}}{\\sqrt{3}i}=\\dfrac{2}{i}=-2i\\neq 2i$ (거짓)\nㄹ. $i^{10}=(i^4)^2\\cdot i^2=-1$ (참)\n따라서 옳은 것은 ㄱ, ㄴ, ㄹ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 기본 성질 보기 판정 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 계산만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "켤레복소수, 음수의 제곱근, 허수단위 거듭제곱 성질을 종합하여 참인 보기만 골라내는 문항이다.",
    "level": "하",
    "primaryMethod": "음수의 제곱근을 $i$로 고쳐 각 보기의 좌변과 우변을 비교한다.",
    "decisiveStep": "ㄷ에서 $\\frac{\\sqrt{12}}{\\sqrt{-3}}=\\frac{2\\sqrt{3}}{\\sqrt{3}i}=-2i\\neq 2i$임을 밝혀 거짓으로 판정한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "주기성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
      "templateKey": "TPL_H1_COMPLEX_I_PERIOD",
      "why": "음수의 제곱근을 $i$로 고쳐 각 보기의 좌변과 우변을 비교한다."
    },
    "crossConceptKeys": [
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_제일고_1학기_중간_고1_유사2_Q03",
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
            "term": "판정",
            "src": "stem",
            "quote": "옳은 것만을 있는 대로 고른 것은?"
          }
        ],
        "method": [
          {
            "term": "복소수",
            "src": "solution",
            "quote": "$\\overline{3-4i}=3+4i$",
            "evidenceType": "IMPLIED",
            "justification": "켤레복소수, 음수의 제곱근, i의 거듭제곱 성질로 각 보기를 검증함"
          }
        ],
        "condition": [
          {
            "term": "거듭제곱",
            "src": "solution",
            "quote": "$i^{10}=(i^4)^2\\cdot i^2=-1$"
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
    "points": 4.4,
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
    "content": "$x-y=4$, $xy=-2$일 때, $x^2+y^2$의 값은? [4.4점]",
    "choices": [
      "$4$",
      "$6$",
      "$8$",
      "$10$",
      "$12$"
    ],
    "answer": "⑤",
    "solution": "$x^2+y^2=(x-y)^2+2xy=4^2+2(-2)=16-4=12$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈 공식 변형 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "공식 대입만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 수의 차 $x-y$와 곱 $xy$가 주어졌을 때 곱셈공식 변형으로 $x^2+y^2$을 구하는 문항이다.",
    "level": "하",
    "primaryMethod": "$x^2+y^2=(x-y)^2+2xy$에 주어진 값을 대입한다.",
    "decisiveStep": "$4^2+2(-2)=16-4=12$를 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
      "templateKey": "TPL_H1_FORMULA_SYMMETRIC",
      "why": "$x^2+y^2=(x-y)^2+2xy$에 주어진 값을 대입한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_제일고_1학기_중간_고1_유사2_Q04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "대칭식",
            "src": "stem",
            "quote": "$x-y=4$, $xy=-2$일 때"
          }
        ],
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$x^2+y^2$의 값은?"
          }
        ],
        "method": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "$x^2+y^2=(x-y)^2+2xy=",
            "evidenceType": "IMPLIED",
            "justification": "차와 곱으로 제곱의 합을 나타내는 곱셈공식 변형을 적용함"
          }
        ],
        "condition": [
          {
            "term": "차",
            "src": "stem",
            "quote": "$x-y=4$"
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
    "points": 4.4,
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
    "content": "$i+2i^2+3i^3+\\cdots+22i^{22}=a+bi$일 때, 두 실수 $a$, $b$에 대하여 $a+b$의 값은? (단, $i=\\sqrt{-1}$) [4.4점]",
    "choices": [
      "$-5$",
      "$-3$",
      "$-1$",
      "$1$",
      "$3$"
    ],
    "answer": "③",
    "solution": "$i+2i^2+3i^3+4i^4=i-2-3i+4=2-2i$이고 연속된 $4$개 항의 합은 항상 $2-2i$이다.\n따라서 처음 $20$개 항의 합은 $5(2-2i)=10-10i$이고, 남은 두 항은 $21i^{21}+22i^{22}=21i-22$이다.\n그러므로 $(10-10i)+(-22+21i)=-12+11i$이므로 $a=-12$, $b=11$이고 $a+b=-1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "허수단위 거듭제곱 급수 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "4주기 묶음 계산만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$22$항까지 이어진 허수단위 거듭제곱 급수를 $4$개씩 묶어 규칙성을 적용한 뒤 실수부와 허수부의 합을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "연속된 4항의 합이 $2-2i$임을 이용해 5묶음과 남은 2항 $21i-22$를 더한다.",
    "decisiveStep": "$5(2-2i)+(-22+21i)=-12+11i$에서 $a+b=-1$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "주기성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
      "templateKey": "TPL_H1_COMPLEX_I_PERIOD",
      "why": "연속된 4항의 합이 $2-2i$임을 이용해 5묶음과 남은 2항 $21i-22$를 더한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_제일고_1학기_중간_고1_유사2_Q05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "$i+2i^2+3i^3+\\cdots+22i^{22}=a+bi$일 때"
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
            "term": "주기",
            "src": "solution",
            "quote": "연속된 $4$개 항의 합은 항상 $2-2i$이다.",
            "evidenceType": "IMPLIED",
            "justification": "i의 주기 4를 이용해 20항까지 5묶음으로 합산함"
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
    "points": 4.5,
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
    "content": "복소수 $z=(x^2-3x-4)+(x-4)i$에 대하여 $z^2$이 순허수가 되도록 하는 모든 실수 $x$의 값의 합은? (단, $i=\\sqrt{-1}$) [4.5점]",
    "choices": [
      "$-2$",
      "$0$",
      "$2$",
      "$4$",
      "$6$"
    ],
    "answer": "①",
    "solution": "$z=a+bi$ ($a, b$는 실수)에서 $z^2=(a^2-b^2)+2abi$가 순허수가 되려면 $a^2-b^2=0$이고 $ab\\neq 0$, 즉 $|a|=|b|\\neq 0$이어야 한다.\n(i) $x^2-3x-4=x-4 \\implies x^2-4x=0 \\implies x=0$ 또는 $x=4$\n(ii) $x^2-3x-4=-(x-4) \\implies x^2-2x-8=(x-4)(x+2)=0 \\implies x=4$ 또는 $x=-2$\n이때 $x=4$이면 $z=0$이 되어 제외하므로 만족하는 실수 $x$는 $0, -2$이고 그 합은 $-2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 제곱의 순허수 조건 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식 풀이와 0 제외만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$z^2$이 순허수가 되려면 실수부분과 허수부분의 절댓값이 같고 $0$이 아니어야 함을 이용하는 문항이다.",
    "level": "중",
    "primaryMethod": "$x^2-3x-4=\\pm(x-4)$를 풀어 구한 $x$ 중 $z=0$이 되는 $x=4$를 제외한다.",
    "decisiveStep": "$x=0$과 $x=-2$만 유효함을 확인해 합 $-2$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 뜻",
      "l4": "실수부·허수부"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION",
      "why": "$x^2-3x-4=\\pm(x-4)$를 풀어 구한 $x$ 중 $z=0$이 되는 $x=4$를 제외한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "23_제일고_1학기_중간_고1_유사2_Q06",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "복소수 $z=(x^2-3x-4)+(x-4)i$에 대하여"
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
            "term": "순허수",
            "src": "stem",
            "quote": "$z^2$이 순허수가 되도록 하는",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "모든 실수 $x$의 값의 합은?"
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
    "points": 4.6,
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
    "category": "항등식과 나머지정리 > 인수정리",
    "tags": [
      "항등식과 나머지정리",
      "인수정리",
      "미정계수 결정"
    ],
    "content": "다항식 $P(x)=x^3+kx^2-ax+kb+1$을 $x-2$로 나누었을 때의 나머지가 실수 $k$의 값에 관계없이 항상 $3$일 때, 상수 $a$, $b$에 대하여 $a+b$의 값은? [4.6점]",
    "choices": [
      "$-1$",
      "$0$",
      "$1$",
      "$2$",
      "$3$"
    ],
    "answer": "①",
    "solution": "나머지정리에 의하여 $P(2)=8+4k-2a+kb+1=(4+b)k+(9-2a)=3$이다.\n이 등식이 실수 $k$의 값에 관계없이 항상 성립하므로 $k$에 대한 항등식이다.\n따라서 $4+b=0 \\implies b=-4$, $9-2a=3 \\implies a=3$이므로 $a+b=3+(-4)=-1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "나머지정리와 항등식 결합 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수치대입과 계수비교만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "나머지정리 $P(2)=3$을 실수 $k$에 대한 항등식으로 해석하여 두 미정계수 $a, b$를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$P(2)=(4+b)k+(9-2a)=3$에서 $k$의 계수를 $0$, 상수항을 $3$으로 둔다.",
    "decisiveStep": "$4+b=0$, $9-2a=3$에서 $a=3, b=-4$를 구해 $a+b=-1$을 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "인수정리",
      "l4": "미정계수 결정"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "$P(2)=(4+b)k+(9-2a)=3$에서 $k$의 계수를 $0$, 상수항을 $3$으로 둔다."
    },
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_제일고_1학기_중간_고1_유사2_Q07",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $P(x)=x^3+kx^2-ax+kb+1$을"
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
            "term": "나머지정리",
            "src": "solution",
            "quote": "나머지정리에 의하여",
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
    "hold": ""
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4.7,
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
    "category": "인수분해 > 인수분해의 활용",
    "tags": [
      "인수분해",
      "인수분해의 활용",
      "수의 계산"
    ],
    "content": "다항식 $x^4-4x^3+5x^2-4x+1$이 두 이차다항식의 곱으로 인수분해될 때, 두 이차다항식의 합은? [4.7점]",
    "choices": [
      "$2x^2-2x+2$",
      "$2x^2-4x+2$",
      "$2x^2-4x-2$",
      "$2x^2+4x+2$",
      "$x^2-4x+2$"
    ],
    "answer": "②",
    "solution": "$x^4-4x^3+5x^2-4x+1=x^2\\left\\{\\left(x^2+\\dfrac{1}{x^2}\\right)-4\\left(x+\\dfrac{1}{x}\\right)+5\\right\\}$이다.\n$x+\\dfrac{1}{x}=t$라 하면 $x^2+\\dfrac{1}{x^2}=t^2-2$이므로\n$x^2(t^2-4t+3)=x^2(t-1)(t-3)=x\\left(x+\\dfrac{1}{x}-1\\right)\\cdot x\\left(x+\\dfrac{1}{x}-3\\right)=(x^2-x+1)(x^2-3x+1)$\n따라서 두 이차다항식의 합은 $(x^2-x+1)+(x^2-3x+1)=2x^2-4x+2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "상반다항식 치환 인수분해 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "치환 인수분해만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대칭형 상반다항식 $x^4-4x^3+5x^2-4x+1$을 $x+\\frac{1}{x}=t$로 치환하여 두 이차식의 곱으로 인수분해한 뒤 두 식의 합을 구하는 문항이다.",
    "level": "상",
    "primaryMethod": "$x^2$으로 묶고 $x+\\frac{1}{x}=t$로 치환해 $(t-1)(t-3)$으로 인수분해한다.",
    "decisiveStep": "$(x^2-x+1)(x^2-3x+1)$을 얻어 두 이차다항식의 합 $2x^2-4x+2$를 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해의 활용",
      "l4": "수의 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_APPLICATION",
      "why": "$x^2$으로 묶고 $x+\\frac{1}{x}=t$로 치환해 $(t-1)(t-3)$으로 인수분해한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_제일고_1학기_중간_고1_유사2_Q08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $x^4-4x^3+5x^2-4x+1$이"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "두 이차다항식의 합은?"
          }
        ],
        "method": [
          {
            "term": "치환",
            "src": "solution",
            "quote": "$x+\\dfrac{1}{x}=t$라 하면",
            "evidenceType": "IMPLIED",
            "justification": "상반식 구조를 t로 치환하여 이차식으로 인수분해함"
          },
          {
            "term": "인수분해",
            "src": "stem",
            "quote": "인수분해될 때,",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "두 이차다항식의 곱으로"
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
    "points": 4.8,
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
      "미정계수 결정"
    ],
    "content": "$x^2+x-1=0$을 만족시키는 실수 $x$에 대하여 $\\dfrac{x^4-x^3-8x^2+2}{x-1}$의 값은? [4.8점]",
    "choices": [
      "$-3$",
      "$-1$",
      "$1$",
      "$3$",
      "$5$"
    ],
    "answer": "④",
    "solution": "$x^2+x-1=0$에서 $x^2=1-x$ ($x\\neq 1$)이다.\n$x^3=x(1-x)=x-x^2=x-(1-x)=2x-1$\n$x^4=(1-x)^2=x^2-2x+1=(1-x)-2x+1=2-3x$\n분자에 대입하면\n$x^4-x^3-8x^2+2=(2-3x)-(2x-1)-8(1-x)+2=3x-3=3(x-1)$\n따라서 $\\dfrac{x^4-x^3-8x^2+2}{x-1}=\\dfrac{3(x-1)}{x-1}=3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "고차식 차수 낮추기 유리식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "차수 낮추기와 약분만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식 $x^2+x-1=0$을 이용해 사차식의 차수를 일차 이하로 낮춘 뒤 분모 $x-1$을 약분하여 식의 값을 구하는 문항이다.",
    "level": "상",
    "primaryMethod": "$x^2=1-x$를 이용해 $x^3=2x-1$, $x^4=2-3x$로 차수를 낮추어 분자를 $3(x-1)$로 정리한다.",
    "decisiveStep": "$x^4-x^3-8x^2+2=3(x-1)$임을 보이고 $x\\neq 1$이므로 약분해 $3$을 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "인수정리",
      "l4": "미정계수 결정"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "$x^2=1-x$를 이용해 $x^3=2x-1$, $x^4=2-3x$로 차수를 낮추어 분자를 $3(x-1)$로 정리한다."
    },
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_제일고_1학기_중간_고1_유사2_Q09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "$x^2+x-1=0$을 만족시키는 실수 $x$에 대하여"
          }
        ],
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$\\dfrac{x^4-x^3-8x^2+2}{x-1}$의 값은?"
          }
        ],
        "method": [
          {
            "term": "치환",
            "src": "solution",
            "quote": "분자에 대입하면",
            "evidenceType": "IMPLIED",
            "justification": "x^2=1-x 관계를 반복 대입해 분자의 차수를 일차로 낮춤"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 $x$에 대하여"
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
    "points": 4.1,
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
    "content": "좌표평면 위의 두 점 $A(2, -1)$, $B(a, 4)$ 사이의 거리가 $5\\sqrt{2}$일 때, 모든 실수 $a$의 값의 합은? [4.1점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "①",
    "solution": "두 점 사이의 거리 공식에 의하여 $\\sqrt{(a-2)^2+(4+1)^2}=5\\sqrt{2}$이다.\n양변을 제곱하면 $(a-2)^2+25=50 \\implies (a-2)^2=25$이므로 $a=7$ 또는 $a=-3$이다.\n따라서 모든 실수 $a$의 값의 합은 $7+(-3)=4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 점 사이의 거리 역산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "거리 공식 대입만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 점 사이의 거리가 $5\\sqrt{2}$로 주어졌을 때 거리 공식을 역산해 가능한 모든 실수 $a$의 합을 구하는 문항이다.",
    "level": "하",
    "primaryMethod": "$(a-2)^2+(4-(-1))^2=(5\\sqrt{2})^2$을 풀어 두 $a$값의 합을 구한다.",
    "decisiveStep": "$(a-2)^2=25$에서 $a=7$ 또는 $a=-3$을 얻어 합 $4$를 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "두 점 사이의 거리",
      "l4": "거리 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COORD_DISTANCE",
      "templateKey": "TPL_COORD_DISTANCE_DIRECT",
      "why": "$(a-2)^2+(4-(-1))^2=(5\\sqrt{2})^2$을 풀어 두 $a$값의 합을 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_제일고_1학기_중간_고1_유사2_Q10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "점",
            "src": "stem",
            "quote": "두 점 $A(2, -1)$, $B(a, 4)$ 사이의 거리가 $5\\sqrt{2}$일 때"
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
            "term": "거리",
            "src": "solution",
            "quote": "두 점 사이의 거리 공식에 의하여",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "모든 실수 $a$의 값의 합은?"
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
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "conceptClusterKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "category": "직선의 방정식 > 두 직선의 위치 관계",
    "tags": [
      "직선의 방정식",
      "두 직선의 위치 관계",
      "수직"
    ],
    "content": "다음 중 직선 $3x+2y-5=0$에 수직인 직선의 방정식은? [4.2점]",
    "choices": [
      "$3x+2y+1=0$",
      "$3x-2y+4=0$",
      "$2x+3y-1=0$",
      "$4x-6y+3=0$",
      "$6x+4y-7=0$"
    ],
    "answer": "④",
    "solution": "직선 $3x+2y-5=0$, 즉 $y=-\\dfrac{3}{2}x+\\dfrac{5}{2}$의 기울기는 $-\\dfrac{3}{2}$이므로 이에 수직인 직선의 기울기는 $\\dfrac{2}{3}$이다.\n④ $4x-6y+3=0$은 $y=\\dfrac{2}{3}x+\\dfrac{1}{2}$로 기울기가 $\\dfrac{2}{3}$이므로 수직이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 직선의 수직 조건 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "기울기 비교만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 직선 $3x+2y-5=0$의 기울기를 구해 수직 조건($m_1m_2=-1$)을 만족하는 직선을 찾는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "기울기 $-\\frac{3}{2}$에 수직인 기울기 $\\frac{2}{3}$를 갖는 직선을 선택지 중 찾는다.",
    "decisiveStep": "$4x-6y+3=0$의 기울기가 $\\frac{4}{6}=\\frac{2}{3}$임을 확인한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "두 직선의 위치 관계",
      "l4": "수직"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LINE_RELATION",
      "templateKey": "TPL_RELATION_PERPENDICULAR_PARAMETER",
      "why": "기울기 $-\\frac{3}{2}$에 수직인 기울기 $\\frac{2}{3}$를 갖는 직선을 선택지 중 찾는다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_제일고_1학기_중간_고1_유사2_Q11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $3x+2y-5=0$에 수직인 직선의 방정식은?"
          }
        ],
        "goal": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "수직인 직선의 방정식은?"
          }
        ],
        "method": [
          {
            "term": "기울기",
            "src": "solution",
            "quote": "수직인 직선의 기울기는 $\\dfrac{2}{3}$이다.",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "직각",
            "src": "stem",
            "quote": "수직인 직선의 방정식은?",
            "evidenceType": "IMPLIED",
            "justification": "두 직선의 기울기 곱이 -1인 수직 조건"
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
    "content": "좌표평면 위의 두 점 $A(-2, 1)$, $B(6, 5)$에 대하여 선분 $AB$를 $3:1$로 내분하는 점을 $P$, $1:3$으로 외분하는 점을 $Q$라 할 때, 선분 $PQ$의 길이는? [4.3점]",
    "choices": [
      "$2\\sqrt{5}$",
      "$3\\sqrt{5}$",
      "$4\\sqrt{5}$",
      "$5\\sqrt{5}$",
      "$6\\sqrt{5}$"
    ],
    "answer": "④",
    "solution": "선분 $AB$를 $3:1$로 내분하는 점 $P$는 $P\\left(\\dfrac{3\\cdot 6+1(-2)}{3+1}, \\dfrac{3\\cdot 5+1\\cdot 1}{3+1}\\right)=(4, 4)$이다.\n선분 $AB$를 $1:3$으로 외분하는 점 $Q$는 $Q\\left(\\dfrac{1\\cdot 6-3(-2)}{1-3}, \\dfrac{1\\cdot 5-3\\cdot 1}{1-3}\\right)=(-6, -1)$이다.\n따라서 $\\overline{PQ}=\\sqrt{(4+6)^2+(4+1)^2}=\\sqrt{100+25}=5\\sqrt{5}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "좌표평면 내분·외분점 거리 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "내분·외분 공식과 거리 공식만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "좌표평면 위 두 점의 $3:1$ 내분점 $P$와 $1:3$ 외분점 $Q$의 좌표를 각각 구한 뒤 두 점 사이의 거리를 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "내분 공식으로 $P(4, 4)$, 외분 공식으로 $Q(-6, -1)$을 구하고 거리를 구한다.",
    "decisiveStep": "$\\overline{PQ}=\\sqrt{(4-(-6))^2+(4-(-1))^2}=5\\sqrt{5}$를 계산한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "선분의 내분·외분",
      "l4": "내분점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COORD_SECTION",
      "templateKey": "TPL_SECTION_INTERNAL",
      "why": "내분 공식으로 $P(4, 4)$, 외분 공식으로 $Q(-6, -1)$을 구하고 거리를 구한다."
    },
    "crossConceptKeys": [
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_제일고_1학기_중간_고1_유사2_Q12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "선분",
            "src": "stem",
            "quote": "선분 $AB$를 $3:1$로 내분하는 점을 $P$"
          }
        ],
        "goal": [
          {
            "term": "거리",
            "src": "stem",
            "quote": "선분 $PQ$의 길이는?"
          }
        ],
        "method": [
          {
            "term": "내분",
            "src": "stem",
            "quote": "$3:1$로 내분하는 점을 $P$",
            "evidenceType": "NAMED"
          },
          {
            "term": "외분",
            "src": "stem",
            "quote": "$1:3$으로 외분하는 점을 $Q$라 할 때",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "좌표",
            "src": "stem",
            "quote": "좌표평면 위의 두 점 $A(-2, 1)$, $B(6, 5)$에 대하여"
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
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "conceptClusterKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "category": "직선의 방정식 > 두 직선의 위치 관계",
    "tags": [
      "직선의 방정식",
      "두 직선의 위치 관계",
      "교점"
    ],
    "content": "두 직선 $l: 2x-y-1=0$, $m: x+y-5=0$의 교점을 $C$라 하자. 점 $C$를 지나고 직선 $x+3y-4=0$에 수직인 직선의 방정식은? [4.4점]",
    "choices": [
      "$3x-y-3=0$",
      "$3x-y+3=0$",
      "$3x+y-9=0$",
      "$x-3y+7=0$",
      "$x+3y-11=0$"
    ],
    "answer": "①",
    "solution": "두 식 $2x-y-1=0$과 $x+y-5=0$을 더하면 $3x-6=0 \\implies x=2$, $y=3$이므로 교점은 $C(2, 3)$이다.\n직선 $x+3y-4=0$의 기울기가 $-\\dfrac{1}{3}$이므로 이에 수직인 직선의 기울기는 $3$이다.\n따라서 점 $(2, 3)$을 지나고 기울기가 $3$인 직선은 $y-3=3(x-2)$, 즉 $3x-y-3=0$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 직선의 교점과 수직 직선 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "연립일차방정식과 직선의 방정식 작성만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 직선의 교점 $C$를 연립으로 구하고 주어진 직선에 수직인 직선의 방정식을 세우는 문항이다.",
    "level": "중",
    "primaryMethod": "$2x-y-1=0$과 $x+y-5=0$을 연립해 $C(2, 3)$을 구하고 기울기 $3$인 직선을 구한다.",
    "decisiveStep": "$y-3=3(x-2)$를 정리해 $3x-y-3=0$을 얻는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "두 직선의 위치 관계",
      "l4": "교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LINE_RELATION",
      "templateKey": "TPL_RELATION_MULTIPLE_POSITION",
      "why": "$2x-y-1=0$과 $x+y-5=0$을 연립해 $C(2, 3)$을 구하고 기울기 $3$인 직선을 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_제일고_1학기_중간_고1_유사2_Q13",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "두 직선 $l: 2x-y-1=0$, $m: x+y-5=0$의 교점을 $C$라 하자."
          }
        ],
        "goal": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "수직인 직선의 방정식은?"
          }
        ],
        "method": [
          {
            "term": "기울기",
            "src": "solution",
            "quote": "수직인 직선의 기울기는 $3$이다.",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "교점",
            "src": "stem",
            "quote": "교점을 $C$라 하자."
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
    "content": "두 점 $A(-3, 2)$, $B(5, 6)$을 이은 선분 $AB$의 수직이등분선의 방정식은? [4.5점]",
    "choices": [
      "$x+2y-9=0$",
      "$2x-y+2=0$",
      "$2x+y-2=0$",
      "$2x+y+6=0$",
      "$2x+y-6=0$"
    ],
    "answer": "⑤",
    "solution": "선분 $AB$의 중점은 $\\left(\\dfrac{-3+5}{2}, \\dfrac{2+6}{2}\\right)=(1, 4)$이고, 직선 $AB$의 기울기는 $\\dfrac{6-2}{5-(-3)}=\\dfrac{1}{2}$이다.\n따라서 수직이등분선의 기울기는 $-2$이고 점 $(1, 4)$를 지나므로 $y-4=-2(x-1)$, 즉 $2x+y-6=0$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수직이등분선 방정식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "중점과 수직 기울기 계산만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 점 $A, B$의 중점과 수직 기울기를 모두 구하여 선분 $AB$의 수직이등분선의 방정식을 작성하는 문항이다.",
    "level": "중",
    "primaryMethod": "중점 $(1, 4)$와 수직 기울기 $-2$를 이용해 직선의 방정식을 세운다.",
    "decisiveStep": "$y-4=-2(x-1)$을 정리해 $2x+y-6=0$을 얻는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "두 직선의 위치 관계",
      "l4": "수직"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LINE_RELATION",
      "templateKey": "TPL_RELATION_PERPENDICULAR_PARAMETER",
      "why": "중점 $(1, 4)$와 수직 기울기 $-2$를 이용해 직선의 방정식을 세운다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_제일고_1학기_중간_고1_유사2_Q14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "선분",
            "src": "stem",
            "quote": "선분 $AB$의 수직이등분선의 방정식은?"
          }
        ],
        "goal": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "수직이등분선의 방정식은?"
          }
        ],
        "method": [
          {
            "term": "중점",
            "src": "solution",
            "quote": "선분 $AB$의 중점은",
            "evidenceType": "NAMED"
          },
          {
            "term": "기울기",
            "src": "solution",
            "quote": "수직이등분선의 기울기는 $-2$이고",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "직각",
            "src": "stem",
            "quote": "수직이등분선의 방정식은?",
            "evidenceType": "IMPLIED",
            "justification": "선분 AB와 수직이고 중점을 지나는 조건"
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
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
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
    "content": "평행한 두 직선 $4x-3y+2=0$, $4x-3y+k=0$ 사이의 거리가 $2$일 때, 모든 실수 $k$의 값의 곱은? [4.6점]",
    "choices": [
      "$-120$",
      "$-108$",
      "$-96$",
      "$-64$",
      "$4$"
    ],
    "answer": "③",
    "solution": "평행한 두 직선 사이의 거리 공식에 의하여 $\\dfrac{|k-2|}{\\sqrt{4^2+(-3)^2}}=\\dfrac{|k-2|}{5}=2$이다.\n따라서 $|k-2|=10$이므로 $k=12$ 또는 $k=-8$이고, 모든 실수 $k$의 값의 곱은 $12\\cdot(-8)=-96$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "평행한 두 직선 거리 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "거리 공식 대입만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행한 두 직선 사이의 거리 공식을 이용해 가능한 두 상수 $k$를 모두 구한 뒤 그 곱을 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "거리 공식 $\\frac{|k-2|}{\\sqrt{4^2+(-3)^2}}=2$에서 $k=12, -8$을 구한다.",
    "decisiveStep": "$|k-2|=10$을 풀어 $k=12$와 $k=-8$의 곱 $-96$을 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "점과 직선 사이의 거리",
      "l4": "거리 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_POINT_LINE_DISTANCE",
      "templateKey": "TPL_POINT_LINE_DISTANCE_DIRECT",
      "why": "거리 공식 $\\frac{|k-2|}{\\sqrt{4^2+(-3)^2}}=2$에서 $k=12, -8$을 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_제일고_1학기_중간_고1_유사2_Q15",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "평행한 두 직선 $4x-3y+2=0$, $4x-3y+k=0$ 사이의 거리가 $2$일 때"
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
            "term": "거리",
            "src": "solution",
            "quote": "평행한 두 직선 사이의 거리 공식에 의하여",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "평행",
            "src": "stem",
            "quote": "평행한 두 직선"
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
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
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
    "content": "좌표평면 위의 두 점 $A(4, 3)$, $B(8, -6)$에 대하여 $\\angle AOB$의 이등분선과 선분 $AB$의 교점의 좌표는? (단, $O$는 원점이다.) [4.7점]",
    "choices": [
      "$(5, 0)$",
      "$\\left(\\dfrac{14}{3}, 0\\right)$",
      "$\\left(\\dfrac{17}{3}, 0\\right)$",
      "$\\left(\\dfrac{16}{3}, 1\\right)$",
      "$\\left(\\dfrac{16}{3}, 0\\right)$"
    ],
    "answer": "⑤",
    "solution": "$\\overline{OA}=\\sqrt{4^2+3^2}=5$, $\\overline{OB}=\\sqrt{8^2+(-6)^2}=10$이므로 삼각형의 각의 이등분선 성질에 의하여 교점은 선분 $AB$를 $\\overline{OA}:\\overline{OB}=5:10=1:2$로 내분하는 점이다.\n따라서 구하는 점의 좌표는 $\\left(\\dfrac{1\\cdot 8+2\\cdot 4}{1+2}, \\dfrac{1\\cdot(-6)+2\\cdot 3}{1+2}\\right)=\\left(\\dfrac{16}{3}, 0\\right)$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "각의 이등분선과 내분점 결합 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "거리 비와 내분 공식만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각형의 내각의 이등분선 정리를 이용해 선분 $AB$의 내분비를 구한 뒤 교점의 좌표를 계산하는 문항이다.",
    "level": "상",
    "primaryMethod": "$\\overline{OA}=5$, $\\overline{OB}=10$에서 교점이 $AB$를 $1:2$로 내분함을 이용한다.",
    "decisiveStep": "$1:2$ 내분 공식으로 $\\left(\\frac{1\\cdot 8+2\\cdot 4}{3}, \\frac{1(-6)+2\\cdot 3}{3}\\right)=\\left(\\frac{16}{3}, 0\\right)$을 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "선분의 내분·외분",
      "l4": "내분점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COORD_SECTION",
      "templateKey": "TPL_SECTION_INTERNAL",
      "why": "$\\overline{OA}=5$, $\\overline{OB}=10$에서 교점이 $AB$를 $1:2$로 내분함을 이용한다."
    },
    "crossConceptKeys": [
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_제일고_1학기_중간_고1_유사2_Q16",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "점",
            "src": "stem",
            "quote": "두 점 $A(4, 3)$, $B(8, -6)$에 대하여"
          }
        ],
        "goal": [
          {
            "term": "교점",
            "src": "stem",
            "quote": "교점의 좌표는?"
          }
        ],
        "method": [
          {
            "term": "내분",
            "src": "solution",
            "quote": "5:10=1:2$로 내분하는 점이다.",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "이등분선",
            "src": "stem",
            "quote": "$\\angle AOB$의 이등분선과"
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
    "points": 4.7,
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
    "content": "두 점 $A(2k, 6)$, $B(2, k)$에 대하여 선분 $AB$의 길이가 최소가 되도록 하는 실수 $k$와 그때의 선분 $AB$의 길이를 순서쌍으로 나타낸 것은? [4.7점]",
    "choices": [
      "$(1, 2\\sqrt{5})$",
      "$(2, 2\\sqrt{5})$",
      "$(2, \\sqrt{10})$",
      "$(3, 2\\sqrt{5})$",
      "$(2, 5)$"
    ],
    "answer": "②",
    "solution": "$\\overline{AB}^2=(2k-2)^2+(6-k)^2=4k^2-8k+4+k^2-12k+36=5k^2-20k+40=5(k-2)^2+20$이다.\n따라서 $k=2$일 때 $\\overline{AB}^2$의 최솟값이 $20$이므로 선분 $AB$의 길이의 최솟값은 $\\sqrt{20}=2\\sqrt{5}$이다.\n그러므로 구하는 순서쌍은 $(2, 2\\sqrt{5})$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "동점 거리 최솟값 이차함수 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "거리 제곱식의 완전제곱식 변환만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "매개변수 $k$를 포함한 두 점 사이의 거리의 제곱을 $k$에 대한 이차식으로 정리해 최소가 되는 $k$와 최솟값을 함께 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$\\overline{AB}^2=(2k-2)^2+(k-6)^2=5(k-2)^2+20$으로 표준형 변환한다.",
    "decisiveStep": "$k=2$일 때 최솟값 $\\sqrt{20}=2\\sqrt{5}$를 구해 순서쌍 $(2, 2\\sqrt{5})$를 얻는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "두 점 사이의 거리",
      "l4": "거리 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COORD_DISTANCE",
      "templateKey": "TPL_COORD_DISTANCE_DIRECT",
      "why": "$\\overline{AB}^2=(2k-2)^2+(k-6)^2=5(k-2)^2+20$으로 표준형 변환한다."
    },
    "crossConceptKeys": [
      "CC_COMPLEX_CONJUGATE_PROPERTIES",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "23_제일고_1학기_중간_고1_유사2_Q17",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "선분",
            "src": "stem",
            "quote": "두 점 $A(2k, 6)$, $B(2, k)$에 대하여 선분 $AB$의 길이가"
          }
        ],
        "goal": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "길이가 최소가 되도록 하는 실수 $k$와"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "=5(k-2)^2+20$이다.",
            "evidenceType": "IMPLIED",
            "justification": "거리의 제곱을 완전제곱식으로 변형해 최솟값을 구함"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 $k$와"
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
    "layoutTag": "grid",
    "wide": false,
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
    "content": "두 직선 $2x+y-1=0$, $x-2y+4=0$이 이루는 각을 이등분하는 두 직선 중 기울기가 양수인 직선의 방정식은? [4.8점]",
    "choices": [
      "$x+3y-5=0$",
      "$3x-y+3=0$",
      "$3x-y-3=0$",
      "$x-3y+5=0$",
      "$3x+y+3=0$"
    ],
    "answer": "②",
    "solution": "각의 이등분선 위의 임의의 점을 $(x, y)$라 하면 두 직선까지의 거리가 같으므로\n$\\dfrac{|2x+y-1|}{\\sqrt{2^2+1^2}}=\\dfrac{|x-2y+4|}{\\sqrt{1^2+(-2)^2}} \\implies |2x+y-1|=|x-2y+4|$\n(i) $2x+y-1=x-2y+4 \\implies x+3y-5=0$ (기울기 $-\\dfrac{1}{3}$)\n(ii) $2x+y-1=-(x-2y+4) \\implies 3x-y+3=0$ (기울기 $3$)\n따라서 기울기가 양수인 직선의 방정식은 $3x-y+3=0$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 직선의 각의 이등분선 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "점과 직선 사이의 거리 공식만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 직선으로부터 같은 거리에 있는 점의 자취 방정식을 세워 두 각의 이등분선 중 기울기가 양수인 직선만 선택하는 문항이다.",
    "level": "중",
    "primaryMethod": "$\\frac{|2x+y-1|}{\\sqrt{5}}=\\frac{|x-2y+4|}{\\sqrt{5}}$에서 두 직선을 구해 기울기가 양수인 직선을 택한다.",
    "decisiveStep": "$2x+y-1=-(x-2y+4)$에서 기울기가 $3$인 직선 $3x-y+3=0$을 선택한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "점과 직선 사이의 거리",
      "l4": "거리 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_POINT_LINE_DISTANCE",
      "templateKey": "TPL_POINT_LINE_DISTANCE_DIRECT",
      "why": "$\\frac{|2x+y-1|}{\\sqrt{5}}=\\frac{|x-2y+4|}{\\sqrt{5}}$에서 두 직선을 구해 기울기가 양수인 직선을 택한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE_REAL"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "23_제일고_1학기_중간_고1_유사2_Q18",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "두 직선 $2x+y-1=0$, $x-2y+4=0$이"
          }
        ],
        "goal": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "기울기가 양수인 직선의 방정식은?"
          }
        ],
        "method": [
          {
            "term": "거리",
            "src": "solution",
            "quote": "두 직선까지의 거리가 같으므로",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "양수",
            "src": "stem",
            "quote": "기울기가 양수인"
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
    "content": "다항식 $2x^3-5x^2-4x+3$을 인수분해하는 과정을 서술하시오. [4.0점]",
    "choices": [],
    "answer": "$(x+1)(2x-1)(x-3)$",
    "solution": "$P(x)=2x^3-5x^2-4x+3$이라 하면 $P(-1)=-2-5+4+3=0$이므로 $x+1$을 인수로 갖는다.\n조립제법을 이용해 $P(x)$를 $x+1$로 나누면 몫이 $2x^2-7x+3$이므로\n$P(x)=(x+1)(2x^2-7x+3)=(x+1)(2x-1)(x-3)$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차식 인수분해 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수정리와 조립제법만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "최고차항의 계수가 $2$인 삼차다항식에 인수정리와 조립제법을 적용해 완전 인수분해하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$P(-1)=0$을 찾아 조립제법으로 $2x^2-7x+3$을 얻은 뒤 $(2x-1)(x-3)$으로 인수분해한다.",
    "decisiveStep": "$(x+1)(2x-1)(x-3)$으로 완전 인수분해한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "공통인수",
      "l4": "단계적 인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
      "why": "$P(-1)=0$을 찾아 조립제법으로 $2x^2-7x+3$을 얻은 뒤 $(2x-1)(x-3)$으로 인수분해한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_제일고_1학기_중간_고1_유사2_Q19",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $2x^3-5x^2-4x+3$을"
          }
        ],
        "goal": [
          {
            "term": "인수분해",
            "src": "stem",
            "quote": "인수분해하는 과정을 서술하시오."
          }
        ],
        "method": [
          {
            "term": "조립제법",
            "src": "solution",
            "quote": "조립제법을 이용해 $P(x)$를 $x+1$로 나누면",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "인수",
            "src": "solution",
            "quote": "$x+1$을 인수로 갖는다."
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
    "layoutTag": "essay",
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
    "content": "다항식 $P(x)=x^3+ax^2+bx-2$를 $x-2$로 나누었을 때의 나머지가 $8$, $x+1$로 나누었을 때의 나머지가 $-4$이다. 이때 $P(x)$를 $(x-2)(x+1)$로 나누었을 때의 나머지 $R(x)$를 구하는 과정을 서술하시오. [5.0점]",
    "choices": [],
    "answer": "$R(x)=4x$",
    "solution": "나머지정리에 의하여 $P(2)=8$, $P(-1)=-4$이다.\n$P(x)$를 이차식 $(x-2)(x+1)$로 나눈 나머지 $R(x)$는 일차 이하의 다항식이므로 $R(x)=mx+n$ ($m, n$은 상수)라 하면\n$P(2)=R(2)=2m+n=8$, $P(-1)=R(-1)=-m+n=-4$이다.\n두 식을 빼면 $3m=12 \\implies m=4$, $n=0$이므로 $R(x)=4x$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "나머지정리 연립 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수치대입과 연립일차방정식만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "나머지정리 두 조건으로부터 이차식 $(x-2)(x+1)$로 나눈 일차 이하 나머지 $R(x)$를 연립해 구하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$R(x)=mx+n$으로 두고 $R(2)=8$, $R(-1)=-4$를 연립한다.",
    "decisiveStep": "$2m+n=8$, $-m+n=-4$를 풀어 $m=4, n=0$, 즉 $R(x)=4x$를 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "고차식 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "$R(x)=mx+n$으로 두고 $R(2)=8$, $R(-1)=-4$를 연립한다."
    },
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_제일고_1학기_중간_고1_유사2_Q20",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $P(x)=x^3+ax^2+bx-2$를"
          }
        ],
        "goal": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "나머지 $R(x)$를 구하는 과정을 서술하시오."
          }
        ],
        "method": [
          {
            "term": "나머지정리",
            "src": "solution",
            "quote": "나머지정리에 의하여 $P(2)=8$, $P(-1)=-4$이다.",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "다항식의나눗셈",
            "src": "stem",
            "quote": "$(x-2)(x+1)$로 나누었을 때의"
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
    "layoutTag": "essay",
    "wide": false,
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
    "content": "두 직선 $l: 3x-2y+6=0$, $m: ax+3y-12=0$이 서로 수직일 때, 두 직선 $l$, $m$의 교점을 지나고 두 직선과 $y$축이 이루는 삼각형의 넓이를 이등분하는 직선의 방정식을 구하는 과정을 서술하시오. [5.0점]",
    "choices": [],
    "answer": "$5x-12y+42=0$",
    "solution": "두 직선 $l, m$이 수직이므로 $3a+(-2)\\cdot 3=0 \\implies a=2$이다.\n$3x-2y+6=0$과 $2x+3y-12=0$을 연립하면 교점은 $C\\left(\\dfrac{6}{13}, \\dfrac{48}{13}\\right)$이다.\n두 직선 $l, m$의 $y$절편은 각각 $A(0, 3)$, $B(0, 4)$이므로 삼각형 $CAB$의 넓이를 이등분하면서 점 $C$를 지나는 직선은 선분 $AB$의 중점 $M\\left(0, \\dfrac{7}{2}\\right)$을 지난다.\n두 점 $C, M$을 지나는 직선의 기울기는 $\\dfrac{\\frac{48}{13}-\\frac{7}{2}}{\\frac{6}{13}-0}=\\dfrac{5}{12}$이므로 구하는 직선은 $y=\\dfrac{5}{12}x+\\dfrac{7}{2}$, 즉 $5x-12y+42=0$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수직 직선과 삼각형 넓이 이등분 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "교점, 중점, 직선의 방정식 계산만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 직선의 수직 조건으로 $a$를 정하고 교점과 $y$축 위 두 절편의 중점을 지나는 넓이 이등분 직선을 구하는 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "수직 조건으로 $a=2$를 구하고, 교점 $\\left(\\frac{6}{13}, \\frac{48}{13}\\right)$과 $y$절편 중점 $\\left(0, \\frac{7}{2}\\right)$을 잇는다.",
    "decisiveStep": "기울기 $\\frac{5}{12}$와 $y$절편 $\\frac{7}{2}$로 $5x-12y+42=0$을 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "점과 직선 사이의 거리",
      "l4": "도형의 넓이·최소거리"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_POINT_LINE_DISTANCE",
      "templateKey": "TPL_DISTANCE_AREA_APPLICATION",
      "why": "수직 조건으로 $a=2$를 구하고, 교점 $\\left(\\frac{6}{13}, \\frac{48}{13}\\right)$과 $y$절편 중점 $\\left(0, \\frac{7}{2}\\right)$을 잇는다."
    },
    "crossConceptKeys": [
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA",
      "CC_SIMULTANEOUS_EQUATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "questionUid": "23_제일고_1학기_중간_고1_유사2_Q21",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "두 직선 $l: 3x-2y+6=0$, $m: ax+3y-12=0$이"
          }
        ],
        "goal": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "넓이를 이등분하는 직선의 방정식을 구하는 과정을"
          }
        ],
        "method": [
          {
            "term": "중점",
            "src": "solution",
            "quote": "선분 $AB$의 중점 $M\\left(0, \\dfrac{7}{2}\\right)$을 지난다.",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "직각",
            "src": "stem",
            "quote": "서로 수직일 때",
            "evidenceType": "IMPLIED",
            "justification": "두 직선의 수직 조건 3a-6=0을 이용함"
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
    "points": 6.0,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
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
    "content": "$\\overline{AB}=\\overline{AC}$인 삼각형 $ABC$의 무게중심 $G$에 대하여 $\\overline{AG}=\\dfrac{4\\sqrt{2}}{3}$이다. 선분 $AB$를 $2:1$로 외분하는 점을 $D(1, 5)$, 선분 $AC$를 $2:1$로 외분하는 점을 $E(5, 1)$이라 할 때, 점 $A$의 좌표를 구하는 과정을 서술하시오. (단, 점 $A$는 제$1$사분면 위의 점이다.) [6.0점]",
    "choices": [],
    "answer": "$(7, 7)$",
    "solution": "$D$가 선분 $AB$를 $2:1$로 외분하므로 $B$는 선분 $AD$의 중점이고, 마찬가지로 $C$는 선분 $AE$의 중점이다.\n이등변삼각형 $ABC$에서 $\\overline{BC}$의 중점을 $M$, $\\overline{DE}$의 중점을 $M'$이라 하면 $\\overline{AM}=\\dfrac{3}{2}\\overline{AG}=2\\sqrt{2}$이고 $\\overline{AM'}=2\\overline{AM}=4\\sqrt{2}$이다.\n$M'(3, 3)$이고 직선 $DE$의 기울기가 $-1$이므로 $\\overline{AD}=\\overline{AE}$인 점 $A$는 $M'(3, 3)$을 지나고 기울기가 $1$인 직선 $y=x$ 위에 있다.\n따라서 $A(a, a)$ ($a>0$)라 하면 $\\sqrt{(a-3)^2+(a-3)^2}=4\\sqrt{2} \\implies |a-3|=4$이고, $A$가 제$1$사분면 위의 점이므로 $a=7$, 즉 $A(7, 7)$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "외분점과 무게중심 기하 추론 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "중점 성질과 거리 계산만으로 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$2:1$ 외분점의 기하적 의미(중점)와 이등변삼각형 무게중심 거리를 결합하여 수직이등분선 위의 제1사분면 꼭짓점 $A$를 구하는 고난도 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "$B, C$가 각각 $AD, AE$의 중점임을 이용해 $A$에서 $DE$까지의 거리가 $4\\sqrt{2}$임을 보이고 $DE$의 수직이등분선과 연립한다.",
    "decisiveStep": "$M'(3, 3)$에서 수직이등분선 $y=x$ 위로 $4\\sqrt{2}$만큼 이동한 제1사분면 점 $A(7, 7)$을 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "삼각형의 무게중심",
      "l4": "좌표로 무게중심"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COORD_CENTROID",
      "templateKey": "TPL_CENTROID_DIRECT",
      "why": "$B, C$가 각각 $AD, AE$의 중점임을 이용해 $A$에서 $DE$까지의 거리가 $4\\sqrt{2}$임을 보이고 $DE$의 수직이등분선과 연립한다."
    },
    "crossConceptKeys": [
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_제일고_1학기_중간_고1_유사2_Q22",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "삼각형",
            "src": "stem",
            "quote": "삼각형 $ABC$의 무게중심 $G$에 대하여"
          }
        ],
        "goal": [
          {
            "term": "좌표",
            "src": "stem",
            "quote": "점 $A$의 좌표를 구하는 과정을 서술하시오."
          }
        ],
        "method": [
          {
            "term": "외분",
            "src": "stem",
            "quote": "$2:1$로 외분하는 점을 $D(1, 5)$",
            "evidenceType": "NAMED"
          },
          {
            "term": "무게중심",
            "src": "stem",
            "quote": "무게중심 $G$에 대하여",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "중점",
            "src": "solution",
            "quote": "$B$는 선분 $AD$의 중점이고",
            "evidenceType": "NAMED"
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
