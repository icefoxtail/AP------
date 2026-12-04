/* 2022학년도 매산여고 고1 1학기 중간고사 발전형 유사시험지 (유사2) */
window.examTitle = "22_매산여고_1학기_중간_고1_유사2";
window.examDisplayTitle = "22_매산여고_1학기_중간_고1_유사2";
window.examMeta = {
  "stem": "22_매산여고_1학기_중간_고1_유사2",
  "sourceArchiveFile": "original/high/h1/1mid/22_매산여고_1학기_중간_고1_기출.js",
  "examFolder": "1mid",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 22,
  "totalScore": 102.8,
  "generatedAt": "2026-12-02"
};

window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 3.4,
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
      "차수·계수 정리"
    ],
    "content": "다항식 $(3x^2-x+2)(2x^3-x^2+4x-3)$의 전개식에서 $x^3$의 계수와 $x$의 계수의 합은? [3.4점]",
    "choices": [
      "$24$",
      "$28$",
      "$32$",
      "$36$",
      "$40$"
    ],
    "answer": "②",
    "solution": "전개식에서 $x^3$항은 $(3x^2)(4x)+(-x)(-x^2)+2(2x^3)=12x^3+x^3+4x^3=17x^3$이므로 $x^3$의 계수는 $17$이다.\n$x$항은 $(-x)(-3)+2(4x)=3x+8x=11x$이므로 $x$의 계수는 $11$이다.\n따라서 두 계수의 합은 $17+11=28$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 전개에서 특정 항의 계수를 구하는 순수 계산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "필요한 항의 곱과 덧셈만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다항식의 곱셈 전개식에서 $x^3$과 $x$ 두 항의 계수를 각각 구해 더하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "전개식에서 $x^3$항과 $x$항이 만들어지는 항의 곱만 선택해 계수를 구한다.",
    "decisiveStep": "$x^3$의 계수 $17$과 $x$의 계수 $11$을 더해 $28$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 덧셈과 뺄셈",
      "l4": "차수·계수 정리"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
      "templateKey": "TPL_H1_POLY_OPERATION_DIRECT",
      "why": "전개식에서 $x^3$항과 $x$항이 만들어지는 항의 곱만 선택해 계수를 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산여고_1학기_중간_고1_유사2_Q01",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $(3x^2-x+2)(2x^3-x^2+4x-3)$의"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$x^3$의 계수와 $x$의 계수의 합은?"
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
            "quote": "$x^3$의 계수와 $x$의 계수의"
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
    "points": 3.6,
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
      "몫과 나머지"
    ],
    "content": "다음은 조립제법을 이용하여 $(2x^3-5x^2+8x-1)\\div(2x-1)$의 몫과 나머지를 구하는 과정이다. 두 다항식 $P(x)$, $Q(x)$와 네 실수 $a$, $b$, $c$, $d$에 대하여 $P(1)+Q(1)+a+bc-d$의 값은? (단, 조립제법에서 $2x-1=2\\left(x-\\dfrac{1}{2}\\right)$이므로 $2x^3-5x^2+8x-1=\\left(x-\\dfrac{1}{2}\\right)P(x)+a=(2x-1)Q(x)+a$이고, 구하는 몫은 $Q(x)$, 나머지는 $a$이다.) [3.6점]",
    "choices": [
      "$1$",
      "$3$",
      "$5$",
      "$7$",
      "$9$"
    ],
    "answer": "③",
    "solution": "조립제법에서 제수 $x-\\dfrac{1}{2}$에 대응하는 값은 $b=\\dfrac{1}{2}$이다.\n최고차항의 계수 $2$를 내리면 $d=2\\times\\dfrac{1}{2}=1$, $c=-5+1=-4$이다.\n이어서 $(-4)\\times\\dfrac{1}{2}=-2$, $8-2=6$, $6\\times\\dfrac{1}{2}=3$, $a=-1+3=2$이다.\n따라서 $P(x)=2x^2-4x+6$, $Q(x)=\\dfrac{1}{2}P(x)=x^2-2x+3$이다.\n$P(1)=2-4+6=4$, $Q(1)=1-2+3=2$이므로\n$P(1)+Q(1)+a+bc-d=4+2+2+\\dfrac{1}{2}(-4)-1=5$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "조립제법 표 안에 미지수 b, c, d, a가 배치된 도식 작도가 필요하다.",
      "constructionSpec": {
        "figureType": "synthetic_division_table",
        "divisorLabel": "b",
        "row1Coefficients": [
          "2",
          "-5",
          "8",
          "-1"
        ],
        "row2Products": [
          "",
          "d",
          "-2",
          "3"
        ],
        "row3Results": [
          "2",
          "c",
          "6",
          "a"
        ],
        "style": "standard Korean synthetic division L-bracket layout"
      }
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "조립제법 수치 계산만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차항의 계수가 $1$이 아닌 일차식으로 나눈 조립제법의 빈칸과 몫 변환 원리를 묻는 문항이다.",
    "level": "하",
    "primaryMethod": "$2x-1=2\\left(x-\\dfrac{1}{2}\\right)$이므로 $b=\\dfrac{1}{2}$로 조립제법을 완성하고 $Q(x)=\\dfrac{1}{2}P(x)$를 구한다.",
    "decisiveStep": "$P(1)=4, Q(1)=2, a=2, b=\\dfrac{1}{2}, c=-4, d=1$을 대입해 $5$를 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 나눗셈",
      "l4": "몫과 나머지"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_DIVISION",
      "templateKey": "TPL_H1_POLY_DIVISION_EXECUTION",
      "why": "$2x-1=2\\left(x-\\dfrac{1}{2}\\right)$이므로 $b=\\dfrac{1}{2}$로 조립제법을 완성하고 $Q(x)=\\dfrac{1}{2}P(x)$를 구한다."
    },
    "crossConceptKeys": [
      "CC_FACTORIZATION"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_매산여고_1학기_중간_고1_유사2_Q02",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "조립제법",
            "src": "stem",
            "quote": "다음은 조립제법을 이용하여"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$P(1)+Q(1)+a+bc-d$의 값은?"
          }
        ],
        "method": [
          {
            "term": "조립제법",
            "src": "stem",
            "quote": "다음은 조립제법을 이용하여",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "나머지는 $a$이다.)"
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
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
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
    "content": "실수 $a$, $b$에 대하여 이차방정식 $ax^2+bx+28=0$의 한 근이 $3-\\sqrt{5}i$일 때, $b-2a$의 값은? (단, $i=\\sqrt{-1}$이다.) [3.7점]",
    "choices": [
      "$-20$",
      "$-16$",
      "$-12$",
      "$12$",
      "$16$"
    ],
    "answer": "②",
    "solution": "$a, b$가 실수이므로 한 근이 $3-\\sqrt{5}i$이면 다른 한 근은 켤레복소수 $3+\\sqrt{5}i$이다.\n근과 계수의 관계에 의해 두 근의 곱은 $(3-\\sqrt{5}i)(3+\\sqrt{5}i)=9+5=14=\\dfrac{28}{a}$이므로 $a=2$이다.\n두 근의 합은 $(3-\\sqrt{5}i)+(3+\\sqrt{5}i)=6=-\\dfrac{b}{a}=-\\dfrac{b}{2}$이므로 $b=-12$이다.\n따라서 $b-2a=-12-2\\cdot 2=-16$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "실계수 이차방정식의 켤레근 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실계수 이차방정식의 켤레근 성질과 근과 계수의 관계를 이용해 두 계수를 구하는 문항이다.",
    "level": "하",
    "primaryMethod": "다른 한 근이 $3+\\sqrt{5}i$임을 이용해 두 근의 곱과 합으로 $a, b$를 구한다.",
    "decisiveStep": "곱 $14=\\dfrac{28}{a}$에서 $a=2$, 합 $6=-\\dfrac{b}{2}$에서 $b=-12$를 구해 $b-2a=-16$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "복소수 근",
      "l4": "허근"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
      "templateKey": "TPL_H1_COMPLEX_CONJUGATE_ROOT_EQUATION",
      "why": "다른 한 근이 $3+\\sqrt{5}i$임을 이용해 두 근의 곱과 합으로 $a, b$를 구한다."
    },
    "crossConceptKeys": [
      "CC_VIETA_FORMULAS_QUADRATIC",
      "CC_COMPLEX_CONJUGATE_PROPERTIES",
      "CC_CUBIC_OMEGA_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "22_매산여고_1학기_중간_고1_유사2_Q03",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $ax^2+bx+28=0$의 한 근이 $3-\\sqrt{5}i$일 때,"
          }
        ],
        "goal": [
          {
            "term": "차",
            "src": "stem",
            "quote": "$b-2a$의 값은?"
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
            "quote": "다른 한 근은 켤레복소수 $3+\\sqrt{5}i$이다.",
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
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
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
    "category": "인수분해 > 인수분해 공식",
    "tags": [
      "인수분해",
      "인수분해 공식",
      "이차식"
    ],
    "content": "$x$, $y$에 대한 이차식 $x^2+4xy+4y^2-5x-10y+6$을 인수분해하면? [4.2점]",
    "choices": [
      "$(x+2y+2)(x+2y+3)$",
      "$(x-2y-2)(x-2y-3)$",
      "$(x+2y-2)(x+2y-3)$",
      "$(x+2y-1)(x+2y-6)$",
      "$(x-2y+2)(x+2y-3)$"
    ],
    "answer": "③",
    "solution": "$x^2+4xy+4y^2-5x-10y+6=(x+2y)^2-5(x+2y)+6$이다.\n$t=x+2y$라 하면 $t^2-5t+6=(t-2)(t-3)=(x+2y-2)(x+2y-3)$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다변수 이차식의 인수분해 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "공통부분 치환만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차항이 $(x+2y)^2$ 꼴로 묶이는 다변수 이차식을 치환해 인수분해하는 문항이다.",
    "level": "하",
    "primaryMethod": "$x^2+4xy+4y^2=(x+2y)^2$으로 묶고 $t=x+2y$로 치환해 인수분해한다.",
    "decisiveStep": "$t^2-5t+6=(t-2)(t-3)$으로 분해한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "이차식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
      "why": "$x^2+4xy+4y^2=(x+2y)^2$으로 묶고 $t=x+2y$로 치환해 인수분해한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산여고_1학기_중간_고1_유사2_Q04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차식",
            "src": "stem",
            "quote": "$x$, $y$에 대한 이차식 $x^2+4xy+4y^2-5x-10y+6$을"
          }
        ],
        "goal": [
          {
            "term": "인수분해",
            "src": "stem",
            "quote": "인수분해하면?"
          }
        ],
        "method": [
          {
            "term": "치환",
            "src": "solution",
            "quote": "라 하면",
            "evidenceType": "IMPLIED",
            "justification": "공통부분 $x+2y$를 치환해 이차식을 인수분해함"
          }
        ],
        "condition": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "=(x+2y)^2-5(x+2y)+6$이다.",
            "evidenceType": "IMPLIED",
            "justification": "앞의 세 항을 완전제곱식으로 묶음"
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
    "category": "인수분해 > 인수분해의 활용",
    "tags": [
      "인수분해",
      "인수분해의 활용",
      "식의 값"
    ],
    "content": "세 양수 $a$, $b$, $c$가 $a^3+b^3+c^3=3abc$를 만족시킬 때, $\\dfrac{3a+b}{2c}+\\dfrac{4b-c}{3a}+\\dfrac{5c+2a}{7b}$의 값은? [4.2점]",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "⑤",
    "solution": "$a^3+b^3+c^3-3abc=\\dfrac{1}{2}(a+b+c)\\{(a-b)^2+(b-c)^2+(c-a)^2\\}=0$이다.\n$a, b, c$가 양수이므로 $a+b+c>0$이고, 따라서 $a=b=c$이다.\n주어진 식에 $b=a$, $c=a$를 대입하면 $\\dfrac{4a}{2a}+\\dfrac{3a}{3a}+\\dfrac{7a}{7a}=2+1+1=4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "세제곱 인수분해 공식을 활용한 식의 값 계산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해 공식 적용만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a^3+b^3+c^3=3abc$의 인수분해와 양수 조건으로부터 $a=b=c$를 유도해 분수식 값을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$a^3+b^3+c^3-3abc=0$을 인수분해하고 $a+b+c>0$이므로 $a=b=c$임을 보인다.",
    "decisiveStep": "$a=b=c$를 대입해 $2+1+1=4$를 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해의 활용",
      "l4": "식의 값"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_APPLICATION",
      "why": "$a^3+b^3+c^3-3abc=0$을 인수분해하고 $a+b+c>0$이므로 $a=b=c$임을 보인다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE_REAL"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산여고_1학기_중간_고1_유사2_Q05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "등식",
            "src": "stem",
            "quote": "$a^3+b^3+c^3=3abc$를 만족시킬 때,"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$\\dfrac{3a+b}{2c}+\\dfrac{4b-c}{3a}+\\dfrac{5c+2a}{7b}$의 값은?"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "\\{(a-b)^2+(b-c)^2+(c-a)^2\\}=0$이다.",
            "evidenceType": "IMPLIED",
            "justification": "세제곱 합 인수분해 공식으로 $a=b=c$를 유도함"
          }
        ],
        "condition": [
          {
            "term": "양수",
            "src": "stem",
            "quote": "세 양수 $a$, $b$, $c$가"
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
    "points": 4.3,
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
    "content": "$x$에 대한 이차방정식 $(k+2)x^2-2(k+2)x+k+5=0$이 실근을 가질 때, 다음 중 실수 $k$의 값이 될 수 있는 것은? [4.3점]",
    "choices": [
      "$-2$",
      "$-3$",
      "$-1$",
      "$0$",
      "$1$"
    ],
    "answer": "②",
    "solution": "이차방정식이므로 $k+2\\neq 0$, 즉 $k\\neq -2$이다.\n실근을 가지므로 판별식 $\\dfrac{D}{4}=(k+2)^2-(k+2)(k+5)=-3(k+2)\\ge 0$에서 $k\\le -2$이다.\n$k\\neq -2$와 합하면 $k<-2$이므로 선지 중 가능한 값은 $-3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식의 판별식과 최고차항 계수 조건 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 부등식 풀이만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차항 계수 $k+2\\neq 0$과 판별식 $D\\ge 0$을 결합해 가능한 $k$값을 가려내는 문항이다.",
    "level": "중",
    "primaryMethod": "$k+2\\neq 0$과 $\\frac{D}{4}=-3(k+2)\\ge 0$을 연립해 $k<-2$를 구한다.",
    "decisiveStep": "선지 중 $-3$만 $k<-2$를 만족함을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 근",
      "l4": "판별식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
      "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE",
      "why": "$k+2\\neq 0$과 $\\frac{D}{4}=-3(k+2)\\ge 0$을 연립해 $k<-2$를 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_ROOTS",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산여고_1학기_중간_고1_유사2_Q06",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "$x$에 대한 이차방정식 $(k+2)x^2-2(k+2)x+k+5=0$이"
          }
        ],
        "goal": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 $k$의 값이 될 수 있는 것은?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $\\dfrac{D}{4}=(k+2)^2-(k+2)(k+5)",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "실근을 가질 때,"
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
    "points": 4.5,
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
    "content": "이차함수 $y=-x^2+3x+2$의 그래프와 직선 $y=-x+m$이 만나지 않도록 하는 자연수 $m$의 최솟값은? [4.5점]",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "③",
    "solution": "$-x^2+3x+2=-x+m$을 정리하면 $x^2-4x+m-2=0$이다.\n두 그래프가 만나지 않으므로 판별식 $\\dfrac{D}{4}=(-2)^2-(m-2)=6-m<0$에서 $m>6$이다.\n따라서 자연수 $m$의 최솟값은 $7$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수와 직선의 위치 관계 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "연립과 판별식 계산만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "위로 볼록한 이차함수와 직선이 만나지 않는 조건을 판별식으로 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$-x^2+3x+2=-x+m$을 정리해 판별식 $D/4<0$을 푼다.",
    "decisiveStep": "$6-m<0$에서 $m>6$이므로 자연수 최솟값 $7$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "교점 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "$-x^2+3x+2=-x+m$을 정리해 판별식 $D/4<0$을 푼다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "22_매산여고_1학기_중간_고1_유사2_Q07",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=-x^2+3x+2$의 그래프와"
          }
        ],
        "goal": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "자연수 $m$의 최솟값은?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $\\dfrac{D}{4}=(-2)^2-(m-2)=6-m<0$에서",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $y=-x+m$이 만나지 않도록 하는"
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
    "points": 4.4,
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
    "content": "연립방정식 $\\begin{cases} x^2-y^2=0 \\\\ x^2+xy+2x=24 \\end{cases}$의 해를 $x=\\alpha$, $y=\\beta$라 할 때, $\\alpha-\\beta$의 최댓값은? [4.4점]",
    "choices": [
      "$12$",
      "$24$",
      "$0$",
      "$8$",
      "$16$"
    ],
    "answer": "②",
    "solution": "첫째 식은 $(x-y)(x+y)=0$이므로 $x=y$ 또는 $x=-y$이다.\n(i) $x=y$일 때, $2x^2+2x-24=0 \\implies (x+4)(x-3)=0$이므로 해는 $(3,3), (-4,-4)$이고 $\\alpha-\\beta=0$이다.\n(ii) $x=-y$일 때, $x^2-x^2+2x=24 \\implies x=12, y=-12$이므로 $\\alpha-\\beta=12-(-12)=24$이다.\n따라서 $\\alpha-\\beta$의 최댓값은 $24$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차 연립방정식의 풀이와 해 비교 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해 후 경우분류만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차 연립방정식에서 $x=y$와 $x=-y$ 두 경우를 나누어 $\\alpha-\\beta$의 최댓값을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$x^2-y^2=0$에서 $x=y$와 $x=-y$를 각각 둘째 식에 대입해 해를 구한다.",
    "decisiveStep": "$x=-y$일 때 $(12, -12)$에서 $\\alpha-\\beta=24$가 최댓값임을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "연립방정식",
      "l4": "이차식이 포함된 연립방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_SYSTEM_EQUATION",
      "templateKey": "TPL_H1_SYSTEM_DIRECT",
      "why": "$x^2-y^2=0$에서 $x=y$와 $x=-y$를 각각 둘째 식에 대입해 해를 구한다."
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "22_매산여고_1학기_중간_고1_유사2_Q08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "연립방정식",
            "src": "stem",
            "quote": "연립방정식 $\\begin{cases} x^2-y^2=0 \\\\ x^2+xy+2x=24 \\end{cases}$의"
          }
        ],
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "$\\alpha-\\beta$의 최댓값은?"
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "이므로 $x=y$ 또는 $x=-y$이다.",
            "evidenceType": "IMPLIED",
            "justification": "인수분해 결과에 따라 $x=y$와 $x=-y$ 두 경우로 나누어 풀이함"
          }
        ],
        "condition": [
          {
            "term": "차",
            "src": "stem",
            "quote": "$\\alpha-\\beta$의 최댓값은?"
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
    "points": 4.4,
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
    "content": "복소수 $z=(1+i)x^2-(5+3i)x+4+2i$에 대하여 $z$가 $0$이 아닌 실수일 때, 실수 $x$의 값은? (단, $i=\\sqrt{-1}$) [4.4점]",
    "choices": [
      "$2$",
      "$1$",
      "$3$",
      "$4$",
      "$-1$"
    ],
    "answer": "①",
    "solution": "$z=(x^2-5x+4)+(x^2-3x+2)i$이다.\n$z$가 $0$이 아닌 실수가 되려면 허수부분은 $0$이고 실수부분은 $0$이 아니어야 한다.\n$x^2-3x+2=(x-1)(x-2)=0$에서 $x=1$ 또는 $x=2$이고,\n$x^2-5x+4=(x-1)(x-4)\\neq 0$에서 $x\\neq 1$, $x\\neq 4$이다.\n따라서 $x=2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수의 실수 조건을 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "실수부분과 허수부분 분리만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복소수가 $0$이 아닌 실수가 될 조건(허수부분 $=0$, 실수부분 $\\neq 0$)을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$z$를 실수부분과 허수부분으로 분리해 허수부분 $=0$, 실수부분 $\\neq 0$인 $x$를 찾는다.",
    "decisiveStep": "$(x-1)(x-2)=0$ 중 $(x-1)(x-4)\\neq 0$을 만족시키는 $x=2$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 뜻",
      "l4": "서로 같은 복소수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION",
      "why": "$z$를 실수부분과 허수부분으로 분리해 허수부분 $=0$, 실수부분 $\\neq 0$인 $x$를 찾는다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산여고_1학기_중간_고1_유사2_Q09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "복소수 $z=(1+i)x^2-(5+3i)x+4+2i$에 대하여"
          }
        ],
        "goal": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 $x$의 값은?"
          }
        ],
        "method": [
          {
            "term": "허수부분",
            "src": "solution",
            "quote": "허수부분은 $0$이고",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "실수부분",
            "src": "solution",
            "quote": "실수부분은 $0$이 아니어야 한다.",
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
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.4,
    "questionType": "객관식",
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
    "content": "방정식 $x^3=-1$의 한 허근을 $\\omega$라 할 때, <보기>에서 옳은 것만을 있는 대로 고른 것은? (단, $\\overline{\\omega}$는 $\\omega$의 켤레복소수이다.)\n<보기>\nㄱ. $\\omega^2-\\omega+1=0$\nㄴ. $\\omega^5+\\overline{\\omega}^5=-1$\nㄷ. $\\dfrac{1}{1+\\omega}+\\dfrac{1}{1+\\overline{\\omega}}=2$ [4.4점]",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄷ",
      "ㄱ, ㄴ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "①",
    "solution": "$x^3+1=(x+1)(x^2-x+1)=0$이므로 $\\omega, \\overline{\\omega}$는 $x^2-x+1=0$의 두 허근이다.\n따라서 $\\omega^2-\\omega+1=0$, $\\omega^3=-1$, $\\omega+\\overline{\\omega}=1$, $\\omega\\overline{\\omega}=1$이다.\nㄱ. $\\omega^2-\\omega+1=0$이므로 참이다.\nㄴ. $\\omega^5=-\\omega^2=1-\\omega$, $\\overline{\\omega}^5=1-\\overline{\\omega}$이므로 $\\omega^5+\\overline{\\omega}^5=2-(\\omega+\\overline{\\omega})=2-1=1\\neq -1$이다. (거짓)\nㄷ. $\\dfrac{1}{1+\\omega}+\\dfrac{1}{1+\\overline{\\omega}}=\\dfrac{2+(\\omega+\\overline{\\omega})}{1+(\\omega+\\overline{\\omega})+\\omega\\overline{\\omega}}=\\dfrac{2+1}{1+1+1}=1\\neq 2$이다. (거짓)\n따라서 옳은 것은 ㄱ뿐이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차방정식 허근 $\\omega$의 성질을 판별하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계 대입만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x^3=-1$의 허근 $\\omega$와 켤레근의 고차 거듭제곱 및 분수식 합을 판별하는 <보기> 문항이다.",
    "level": "중",
    "primaryMethod": "$\\omega^2-\\omega+1=0$, $\\omega^3=-1$, $\\omega+\\overline{\\omega}=1$, $\\omega\\overline{\\omega}=1$로 ㄱ, ㄴ, ㄷ을 검증한다.",
    "decisiveStep": "ㄴ은 $1$, ㄷ은 $1$이 되어 ㄱ만 참임을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "복소수 근",
      "l4": "허근"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
      "templateKey": "TPL_H1_COMPLEX_CONJUGATE_ROOT_EQUATION",
      "why": "$\\omega^2-\\omega+1=0$, $\\omega^3=-1$, $\\omega+\\overline{\\omega}=1$, $\\omega\\overline{\\omega}=1$로 ㄱ, ㄴ, ㄷ을 검증한다."
    },
    "crossConceptKeys": [
      "CC_COMPLEX_CONJUGATE_PROPERTIES",
      "CC_CUBIC_OMEGA_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "22_매산여고_1학기_중간_고1_유사2_Q10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "삼차방정식",
            "src": "stem",
            "quote": "방정식 $x^3=-1$의 한 허근을 $\\omega$라 할 때,"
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
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "이므로 $\\omega, \\overline{\\omega}$는 $x^2-x+1=0$의 두 허근이다.",
            "evidenceType": "IMPLIED",
            "justification": "이차방정식의 근과 계수의 관계로 $\\omega+\\overline{\\omega}, \\omega\\overline{\\omega}$를 구함"
          }
        ],
        "condition": [
          {
            "term": "허근",
            "src": "stem",
            "quote": "한 허근을 $\\omega$라 할 때,"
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
    "content": "이차함수 $f(x)=x^2-5x+2$와 서로 다른 두 실수 $a$, $b$ ($a<b$)가 $f(a)=b$, $f(b)=a$를 만족시킬 때, 이차함수 $y=(x-a)(x-b)$의 최솟값은? [4.5점]",
    "choices": [
      "$-12$",
      "$-10$",
      "$-8$",
      "$-6$",
      "$-4$"
    ],
    "answer": "④",
    "solution": "$a^2-5a+2=b$, $b^2-5b+2=a$이다.\n두 식을 빼면 $(a^2-b^2)-5(a-b)=b-a \\implies (a-b)(a+b-4)=0$이고 $a\\neq b$이므로 $a+b=4$이다.\n두 식을 더하면 $(a+b)^2-2ab-5(a+b)+4=a+b$이므로 $16-2ab-24+4=0 \\implies ab=-2$이다.\n따라서 $y=(x-a)(x-b)=x^2-(a+b)x+ab=x^2-4x-2=(x-2)^2-6$이므로 최솟값은 $-6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "대칭 관계식과 이차함수 최솟값을 결합한 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 식의 차와 합 정리만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대칭 조건식 $f(a)=b, f(b)=a$에서 $a+b, ab$를 구한 뒤 $y=(x-a)(x-b)$의 최솟값을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "두 식을 빼고 더해 $a+b=4$, $ab=-2$를 구한 뒤 이차함수를 표준형으로 바꾼다.",
    "decisiveStep": "$y=x^2-4x-2=(x-2)^2-6$에서 최솟값 $-6$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "두 식을 빼고 더해 $a+b=4$, $ab=-2$를 구한 뒤 이차함수를 표준형으로 바꾼다."
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_매산여고_1학기_중간_고1_유사2_Q11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $f(x)=x^2-5x+2$와"
          }
        ],
        "goal": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "이차함수 $y=(x-a)(x-b)$의 최솟값은?"
          }
        ],
        "method": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "(a+b)^2-2ab",
            "evidenceType": "IMPLIED",
            "justification": "두 식의 차와 합에 곱셈공식의 변형을 적용해 $a+b, ab$를 구함"
          }
        ],
        "condition": [
          {
            "term": "등식",
            "src": "stem",
            "quote": "$f(a)=b$, $f(b)=a$를 만족시킬 때,"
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
    "points": 4.6,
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
    "content": "$0\\le x\\le 3$에서 함수 $y=(x^2-2x)^2-4(x^2-2x)+1$의 최댓값을 $M$, 최솟값을 $m$이라 할 때, $M+m$의 값은? [4.6점]",
    "choices": [
      "$3$",
      "$5$",
      "$7$",
      "$9$",
      "$11$"
    ],
    "answer": "①",
    "solution": "$t=x^2-2x=(x-1)^2-1$이라 하자.\n$0\\le x\\le 3$에서 $x=1$일 때 최솟값 $-1$, $x=3$일 때 최댓값 $3$을 가지므로 $-1\\le t\\le 3$이다.\n$y=t^2-4t+1=(t-2)^2-3$ ($-1\\le t\\le 3$)에서 $t=2$일 때 최솟값 $m=-3$, $t=-1$일 때 최댓값 $M=(-3)^2-3=6$이다.\n따라서 $M+m=6+(-3)=3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "치환을 이용한 사차함수의 구간 최대·최소 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "이중 표준형 변환만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "치환한 이차식의 범위 $-1\\le t\\le 3$을 구해 사차함수의 최댓값과 최솟값의 합을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$t=x^2-2x$의 범위를 $0\\le x\\le 3$에서 구한 뒤 $y=(t-2)^2-3$의 최대·최소를 구한다.",
    "decisiveStep": "$M=6$, $m=-3$을 구해 $M+m=3$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "$t=x^2-2x$의 범위를 $0\\le x\\le 3$에서 구한 뒤 $y=(t-2)^2-3$의 최대·최소를 구한다."
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_매산여고_1학기_중간_고1_유사2_Q12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "$0\\le x\\le 3$에서"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$M+m$의 값은?"
          }
        ],
        "method": [
          {
            "term": "치환",
            "src": "solution",
            "quote": "이라 하자.",
            "evidenceType": "IMPLIED",
            "justification": "$t=x^2-2x$로 치환해 범위를 구한 뒤 최대·최소를 구함"
          }
        ],
        "condition": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "최댓값을 $M$, 최솟값을 $m$이라 할 때,"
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
    "points": 4.6,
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
    "category": "인수분해 > 인수분해의 활용",
    "tags": [
      "인수분해",
      "인수분해의 활용",
      "식의 값"
    ],
    "content": "$0$이 아닌 세 실수 $a$, $b$, $c$가 $a+b+c=6$, $\\dfrac{1}{a}+\\dfrac{1}{b}+\\dfrac{1}{c}=\\dfrac{1}{6}$을 만족시킬 때, $\\dfrac{1}{a^3}+\\dfrac{1}{b^3}+\\dfrac{1}{c^3}$의 값은? [4.6점]",
    "choices": [
      "$\\dfrac{1}{6}$",
      "$\\dfrac{1}{12}$",
      "$\\dfrac{1}{36}$",
      "$\\dfrac{1}{108}$",
      "$\\dfrac{1}{216}$"
    ],
    "answer": "⑤",
    "solution": "$\\dfrac{ab+bc+ca}{abc}=\\dfrac{1}{6}$에서 $6(ab+bc+ca)=abc$이다.\n$a+b+c=6$이므로 $(a+b+c)(ab+bc+ca)-abc=(a+b)(b+c)(c+a)=0$이다.\n따라서 두 수의 합이 $0$이고 나머지 한 수는 $6$이므로 역수의 세제곱 합에서 두 항은 상쇄되고 $\\dfrac{1}{a^3}+\\dfrac{1}{b^3}+\\dfrac{1}{c^3}=\\dfrac{1}{6^3}=\\dfrac{1}{216}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "대칭식의 인수분해를 이용해 역수의 세제곱 합을 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "항등식 인수분해만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대칭 항등식 $(a+b)(b+c)(c+a)=0$을 유도해 역수의 세제곱 합을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$6(ab+bc+ca)=abc$를 $(a+b)(b+c)(c+a)=0$으로 인수분해해 두 수의 합이 $0$임을 보인다.",
    "decisiveStep": "나머지 한 수가 $6$이므로 $\\dfrac{1}{a^3}+\\dfrac{1}{b^3}+\\dfrac{1}{c^3}=\\dfrac{1}{6^3}=\\dfrac{1}{216}$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해의 활용",
      "l4": "식의 값"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_APPLICATION",
      "why": "$6(ab+bc+ca)=abc$를 $(a+b)(b+c)(c+a)=0$으로 인수분해해 두 수의 합이 $0$임을 보인다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산여고_1학기_중간_고1_유사2_Q13",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "등식",
            "src": "stem",
            "quote": "$a+b+c=6$, $\\dfrac{1}{a}+\\dfrac{1}{b}+\\dfrac{1}{c}=\\dfrac{1}{6}$을 만족시킬 때,"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$\\dfrac{1}{a^3}+\\dfrac{1}{b^3}+\\dfrac{1}{c^3}$의 값은?"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "=(a+b)(b+c)(c+a)=0$이다.",
            "evidenceType": "IMPLIED",
            "justification": "대칭 항등식을 인수분해해 두 수의 합이 0임을 보임"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "$0$이 아닌 세 실수 $a$, $b$, $c$가"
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
    "points": 4.7,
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
      "허근"
    ],
    "content": "사차방정식 $(25x^2+5x+1)(25x^2-5x+1)=0$의 서로 다른 네 근을 $\\alpha$, $\\beta$, $\\gamma$, $\\delta$라 할 때, $\\dfrac{1}{\\alpha^6}+\\dfrac{1}{\\beta^6}+\\dfrac{1}{\\gamma^6}+\\dfrac{1}{\\delta^6}$의 값은? [4.7점]",
    "choices": [
      "$2\\times 5^5$",
      "$2^2\\times 5^5$",
      "$2\\times 5^6$",
      "$2^2\\times 5^6$",
      "$2^3\\times 5^6$"
    ],
    "answer": "④",
    "solution": "$x\\neq 0$이므로 $t=\\dfrac{1}{x}$로 치환하면 주어진 방정식은 $(t^2+5t+25)(t^2-5t+25)=0$이다.\n$t^2+5t+25=0$의 근은 $t^3=125=5^3$을 만족시키고, $t^2-5t+25=0$의 근은 $t^3=-125=-5^3$을 만족시킨다.\n따라서 네 근의 역수 모두 $t^6=(t^3)^2=5^6$이므로 구하는 합은 $4\\times 5^6=2^2\\times 5^6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "사차방정식 역수 근의 거듭제곱 합을 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "역수 치환과 세제곱 공식만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "역수 치환 $t=\\dfrac{1}{x}$를 통해 네 근의 역수가 $t^3=\\pm 125$를 만족함을 이끌어내는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "$t=\\dfrac{1}{x}$로 치환한 $(t^2+5t+25)(t^2-5t+25)=0$에서 네 근 모두 $t^6=5^6$임을 보인다.",
    "decisiveStep": "$4\\times 5^6=2^2\\times 5^6$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "복소수 근",
      "l4": "허근"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
      "templateKey": "TPL_H1_COMPLEX_CONJUGATE_ROOT_EQUATION",
      "why": "$t=\\dfrac{1}{x}$로 치환한 $(t^2+5t+25)(t^2-5t+25)=0$에서 네 근 모두 $t^6=5^6$임을 보인다."
    },
    "crossConceptKeys": [
      "CC_CUBIC_OMEGA_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_매산여고_1학기_중간_고1_유사2_Q14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "사차방정식",
            "src": "stem",
            "quote": "사차방정식 $(25x^2+5x+1)(25x^2-5x+1)=0$의"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$\\dfrac{1}{\\alpha^6}+\\dfrac{1}{\\beta^6}+\\dfrac{1}{\\gamma^6}+\\dfrac{1}{\\delta^6}$의 값은?"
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
            "quote": "서로 다른 네 근을 $\\alpha$, $\\beta$, $\\gamma$, $\\delta$라 할 때,"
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
    "points": 4.9,
    "questionType": "객관식",
    "layoutTag": "grid",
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
      "판별식과 위치"
    ],
    "content": "두 이차함수 $f(x)=(x-a)^2-a^2$, $g(x)=-(x-2a)^2+4a^2-b$에서 방정식 $f(x)=g(x)$는 서로 다른 두 실근 $\\alpha$, $\\beta$ ($\\alpha<\\beta$)를 갖고 두 근의 차가 $6$이다. <보기>에서 옳은 것만을 있는 대로 고른 것은? (단, $a$, $b$는 상수이다.)\n<보기>\nㄱ. $b<5a^2$이다.\nㄴ. $f(\\alpha)-g(\\beta)\\le g(2a)-f(a)$\nㄷ. $g(\\beta)=f(\\alpha)+5a^2-b$이면 $b=144$이다. [4.9점]",
    "choices": [
      "ㄴ",
      "ㄷ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "⑤",
    "solution": "$f(x)=x^2-2ax$, $g(x)=-x^2+4ax-b$이므로 교점 방정식은 $2x^2-6ax+b=0$이다.\n$\\alpha+\\beta=3a$, $\\alpha\\beta=\\dfrac{b}{2}$이고 $(\\beta-\\alpha)^2=9a^2-2b=36$에서 $b=\\dfrac{9a^2-36}{2}$이다.\nㄱ. $5a^2-b=\\dfrac{a^2+36}{2}>0$이므로 $b<5a^2$은 참이다.\nㄴ. $f(\\alpha)=g(\\alpha)\\le g(2a)$이고 $g(\\beta)=f(\\beta)\\ge f(a)$이므로 $f(\\alpha)-g(\\beta)\\le g(2a)-f(a)$는 참이다.\nㄷ. $\\alpha=\\dfrac{3a-6}{2}$, $\\beta=\\dfrac{3a+6}{2}$에서 $g(\\beta)-f(\\alpha)=f(\\beta)-f(\\alpha)=(\\beta-\\alpha)(\\alpha+\\beta-2a)=6a$이다.\n$6a=5a^2-b=\\dfrac{a^2+36}{2}$에서 $a^2-12a+36=(a-6)^2=0 \\implies a=6$이고 $b=\\dfrac{9\\cdot 36-36}{2}=144$이다. (참)\n따라서 옳은 것은 ㄱ, ㄴ, ㄷ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 이차함수의 교점과 극값 관계를 판별하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계 및 부등식 정리만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 이차함수의 교점 간격과 함숫값 부등식, 중근 조건으로 결정되는 상수 $b$를 판별하는 고난도 <보기> 문항이다.",
    "level": "상",
    "primaryMethod": "$2x^2-6ax+b=0$에서 $b=\\dfrac{9a^2-36}{2}$를 얻고 $\\alpha=\\dfrac{3a-6}{2}$, $\\beta=\\dfrac{3a+6}{2}$로 ㄱ, ㄴ, ㄷ을 검증한다.",
    "decisiveStep": "ㄷ에서 $(a-6)^2=0$이 되어 $a=6$, $b=144$임을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "그래프와 근",
      "l4": "판별식과 위치"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY",
      "why": "$2x^2-6ax+b=0$에서 $b=\\dfrac{9a^2-36}{2}$를 얻고 $\\alpha=\\dfrac{3a-6}{2}$, $\\beta=\\dfrac{3a+6}{2}$로 ㄱ, ㄴ, ㄷ을 검증한다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_VIETA_FORMULAS_QUADRATIC"
    ],
    "conditionKeys": [
      "COND_DISTINCT_REAL_ROOTS"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "questionUid": "22_매산여고_1학기_중간_고1_유사2_Q15",
      "format": "객관식",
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
            "term": "판정",
            "src": "stem",
            "quote": "옳은 것만을 있는 대로 고른 것은?"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "에서 $b=\\dfrac{9a^2-36}{2}$이다.",
            "evidenceType": "IMPLIED",
            "justification": "교점 방정식의 근과 계수의 관계로 $\\alpha+\\beta, \\alpha\\beta$를 구함"
          }
        ],
        "condition": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "서로 다른 두 실근 $\\alpha$, $\\beta$ ($\\alpha<\\beta$)를 갖고"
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
    "content": "점 $(1, a)$를 지나고 이차함수 $y=x^2-2x+5$의 그래프에 접하는 두 직선의 기울기의 곱이 $-12$일 때, 실수 $a$의 값은? [4.6점]",
    "choices": [
      "$-2$",
      "$-1$",
      "$0$",
      "$1$",
      "$2$"
    ],
    "answer": "④",
    "solution": "점 $(1, a)$를 지나고 기울기가 $m$인 직선은 $y=m(x-1)+a$이다.\n이차함수와 연립하면 $x^2-2x+5=mx-m+a \\implies x^2-(m+2)x+m+5-a=0$이다.\n접하므로 판별식 $D=(m+2)^2-4(m+5-a)=m^2+4a-16=0$이다.\n이 $m$에 대한 이차방정식의 두 근이 두 접선의 기울기이므로 곱은 $4a-16=-12$이다.\n따라서 $4a=4 \\implies a=1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "포물선 밖의 점에서 그은 접선의 기울기 곱 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식과 근과 계수의 관계만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "곡선 밖의 한 점 $(1, a)$에서 그은 두 접선의 기울기 곱을 판별식 방정식의 근과 계수의 관계로 구하는 문항이다.",
    "level": "상",
    "primaryMethod": "접선 $y=m(x-1)+a$를 포물선에 대입한 식의 판별식 $D=0$을 $m$에 대한 이차방정식으로 본다.",
    "decisiveStep": "$m^2+4a-16=0$에서 두 기울기의 곱 $4a-16=-12$를 풀어 $a=1$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "접선 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "접선 $y=m(x-1)+a$를 포물선에 대입한 식의 판별식 $D=0$을 $m$에 대한 이차방정식으로 본다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_SIMULTANEOUS_EQUATION"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "questionUid": "22_매산여고_1학기_중간_고1_유사2_Q16",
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
            "term": "실수",
            "src": "stem",
            "quote": "실수 $a$의 값은?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "접하므로 판별식 $D=(m+2)^2-4(m+5-a)=m^2+4a-16=0$이다.",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "접선",
            "src": "solution",
            "quote": "두 접선의 기울기이므로",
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
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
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
    "content": "$-1\\le x\\le 3$에서 함수 $f(x)=-x^2+2ax-a+2$의 최댓값과 최솟값의 합이 $0$이 되도록 하는 모든 실수 $a$의 값의 합은? [4.8점]",
    "choices": [
      "$4$",
      "$0$",
      "$1$",
      "$2$",
      "$3$"
    ],
    "answer": "①",
    "solution": "$f(x)=-(x-a)^2+a^2-a+2$이고 $f(-1)=-3a+1$, $f(3)=5a-7$, $f(a)=a^2-a+2$이다.\n(i) $a<-1$일 때: 최댓값 $f(-1)=-3a+1$, 최솟값 $f(3)=5a-7$. 합 $2a-6=0 \\implies a=3$ (범위 밖).\n(ii) $-1\\le a<1$일 때: 최댓값 $f(a)=a^2-a+2$, 최솟값 $f(3)=5a-7$. 합 $a^2+4a-5=(a+5)(a-1)=0$ (범위 내 해 없음).\n(iii) $1\\le a\\le 3$일 때: 최댓값 $f(a)=a^2-a+2$, 최솟값 $f(-1)=-3a+1$. 합 $a^2-4a+3=(a-1)(a-3)=0 \\implies a=1, 3$ (모두 성립).\n(iv) $a>3$일 때: 최댓값 $f(3)=5a-7$, 최솟값 $f(-1)=-3a+1$. 합 $2a-6=0 \\implies a=3$ (범위 밖).\n따라서 모든 실수 $a$의 값의 합은 $1+3=4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "축의 위치에 따른 구간 최대·최소 경우분류 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "4구간 경우분류만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "축 $x=a$의 위치에 따라 구간 $[-1, 3]$에서의 최댓값과 최솟값을 $4$가지 경우로 분류하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "$a<-1$, $-1\\le a<1$, $1\\le a\\le 3$, $a>3$으로 나누어 $M+m=0$을 만족시키는 $a$를 찾는다.",
    "decisiveStep": "$a=1$과 $a=3$만 범위 조건을 만족시킴을 확인해 합 $4$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "$a<-1$, $-1\\le a<1$, $1\\le a\\le 3$, $a>3$으로 나누어 $M+m=0$을 만족시키는 $a$를 찾는다."
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_REAL_COEFFICIENT",
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "22_매산여고_1학기_중간_고1_유사2_Q17",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "$-1\\le x\\le 3$에서"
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
            "term": "경우분류",
            "src": "solution",
            "quote": "일 때: 최댓값 $f(-1)=-3a+1$,",
            "evidenceType": "IMPLIED",
            "justification": "축 $x=a$의 위치에 따라 4개 구간으로 나누어 최대·최소를 구함"
          }
        ],
        "condition": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "최댓값과 최솟값의 합이 $0$이 되도록 하는"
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
    "content": "복소수 $z=\\dfrac{1-i}{1+i}$에 대하여 $f(n)=z^n$이라 할 때, $f(1)+f(2)+f(3)+\\cdots+f(n)=-1-i$인 $60$ 이하의 자연수 $n$의 개수를 구하시오. (단, $i=\\sqrt{-1}$이다.) [4.0점]",
    "choices": [],
    "answer": "$15$",
    "solution": "$z=\\dfrac{1-i}{1+i}=\\dfrac{(1-i)^2}{2}=-i$이므로 $f(n)=(-i)^n$이다.\n$f(1)=-i$, $f(1)+f(2)=-i-1$, $f(1)+f(2)+f(3)=-1$, $f(1)+f(2)+f(3)+f(4)=0$이고 이후 주기 $4$로 반복된다.\n따라서 합이 $-1-i$가 되려면 $n=4k-2$ ($k$는 자연수) 꼴이어야 한다.\n$4k-2\\le 60 \\implies k\\le 15.5$이므로 구하는 자연수 $n$의 개수는 $15$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "허수단위 거듭제곱 합의 주기성을 이용하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "주기 나열과 개수 계산만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$z=-i$의 거듭제곱 합이 주기 $4$로 순환함을 이용해 조건을 만족하는 자연수 개수를 세는 단답형 문항이다.",
    "level": "상",
    "primaryMethod": "$z=-i$의 거듭제곱 합 $f(1)+\\cdots+f(n)$이 $-i, -1-i, -1, 0$을 주기로 반복됨을 파악한다.",
    "decisiveStep": "$n\\equiv 2\\pmod 4$인 $60$ 이하 자연수가 $15$개임을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "주기성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
      "templateKey": "TPL_H1_COMPLEX_I_PERIOD",
      "why": "$z=-i$의 거듭제곱 합 $f(1)+\\cdots+f(n)$이 $-i, -1-i, -1, 0$을 주기로 반복됨을 파악한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산여고_1학기_중간_고1_유사2_Q18",
      "format": "단답형",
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
            "term": "개수",
            "src": "stem",
            "quote": "$60$ 이하의 자연수 $n$의 개수를 구하시오."
          }
        ],
        "method": [
          {
            "term": "주기",
            "src": "solution",
            "quote": "이고 이후 주기 $4$로 반복된다.",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "$60$ 이하의 자연수 $n$의 개수를 구하시오."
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
    "questionType": "단답형",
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
      "수치대입법"
    ],
    "content": "모든 실수 $x$에 대하여 등식 $(x^2-2x+2)^4=a_8x^8+a_7x^7+\\cdots+a_1x+a_0$이 성립할 때, $a_1+a_3+a_5+a_7$의 값을 구하시오. (단, $a_0$, $a_1$, $\\cdots$, $a_8$은 상수이다.) [4.0점]",
    "choices": [],
    "answer": "$-312$",
    "solution": "주어진 항등식에 $x=1$을 대입하면\n$(1-2+2)^4=1=a_0+a_1+a_2+\\cdots+a_8$이다.\n$x=-1$을 대입하면\n$(1+2+2)^4=625=a_0-a_1+a_2-\\cdots+a_8$이다.\n첫째 식에서 둘째 식을 빼면 $2(a_1+a_3+a_5+a_7)=1-625=-624$이므로\n$a_1+a_3+a_5+a_7=-312$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "항등식의 수치대입법을 이용한 계수의 합 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$x=1, -1$ 대입과 뺄셈만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "항등식에 $x=1$과 $x=-1$을 대입해 홀수 차수 계수의 합을 구하는 단답형 문항이다.",
    "level": "상",
    "primaryMethod": "주어진 항등식에 $x=1$과 $x=-1$을 대입한 뒤 두 식을 빼서 $2$로 나눈다.",
    "decisiveStep": "$\\dfrac{1-625}{2}=-312$를 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "항등식",
      "l4": "수치대입법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
      "templateKey": "TPL_H1_IDENTITY_SPECIAL_VALUE",
      "why": "주어진 항등식에 $x=1$과 $x=-1$을 대입한 뒤 두 식을 빼서 $2$로 나눈다."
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
      "questionUid": "22_매산여고_1학기_중간_고1_유사2_Q19",
      "format": "단답형",
      "slots": {
        "given": [
          {
            "term": "항등식",
            "src": "stem",
            "quote": "모든 실수 $x$에 대하여 등식 $(x^2-2x+2)^4=a_8x^8+a_7x^7+\\cdots+a_1x+a_0$이 성립할 때,"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$a_1+a_3+a_5+a_7$의 값을 구하시오."
          }
        ],
        "method": [
          {
            "term": "수치대입법",
            "src": "solution",
            "quote": "을 대입하면",
            "evidenceType": "IMPLIED",
            "justification": "$x=1$과 $x=-1$을 대입해 홀수차 계수의 합을 분리함"
          }
        ],
        "condition": [
          {
            "term": "계수",
            "src": "stem",
            "quote": "은 상수이다.)"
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
    "points": 7.0,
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
    "content": "다항식 $f(x)$는 $x$로 나누어떨어지고, $x-2$로 나누었을 때의 나머지가 $12$, $x+2$로 나누었을 때의 나머지가 $4$이다. $f(x)$를 $x^3-4x$로 나누었을 때의 나머지를 구하는 과정을 서술하시오. [7.0점]",
    "choices": [],
    "answer": "$2x^2+2x$",
    "solution": "$x^3-4x=x(x-2)(x+2)$로 나눈 몫을 $Q(x)$, 나머지를 $R(x)=ax^2+bx+c$ ($a,b,c$는 상수)라 하자.\n$f(x)=x(x-2)(x+2)Q(x)+ax^2+bx+c$에서 나머지정리에 의해\n$f(0)=c=0$, $f(2)=4a+2b=12 \\implies 2a+b=6$, $f(-2)=4a-2b=4 \\implies 2a-b=2$이다.\n두 식을 더하면 $4a=8 \\implies a=2$, $b=2$이다.\n따라서 구하는 나머지는 $2x^2+2x$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차식으로 나눈 나머지를 나머지정리로 구하는 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "이차 이하 나머지 설정과 연립방정식만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차식 $x^3-4x=x(x-2)(x+2)$로 나눈 나머지를 세 함숫값 조건으로 구하는 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "나머지를 $R(x)=ax^2+bx+c$로 두고 $f(0)=0, f(2)=12, f(-2)=4$를 연립한다.",
    "decisiveStep": "$c=0, a=2, b=2$를 구해 $R(x)=2x^2+2x$를 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "고차식 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "나머지를 $R(x)=ax^2+bx+c$로 두고 $f(0)=0, f(2)=12, f(-2)=4$를 연립한다."
    },
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_매산여고_1학기_중간_고1_유사2_Q20",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $f(x)$는 $x$로 나누어떨어지고,"
          }
        ],
        "goal": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "나머지를 구하는 과정을 서술하시오."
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
            "term": "인수",
            "src": "solution",
            "quote": "$x^3-4x=x(x-2)(x+2)$로 나눈 몫을",
            "evidenceType": "IMPLIED",
            "justification": "제수를 세 일차식의 곱으로 인수분해해 나머지정리를 적용함"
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
    "content": "이차함수 $f(x)$는 모든 실수 $x$에 대하여 $f(1-x)=f(1+x)$를 만족시킨다. $f(x)$의 최솟값은 $-2$이고, 그래프가 점 $(0, -1)$을 지날 때, 다음 물음에 답하시오. [7.0점]\n(1) $f(x)$를 구하는 과정을 서술하시오. [3점]\n(2) $0\\le x\\le 3$에서 함수 $y=\\{f(x)\\}^2-2f(x)+4$의 최댓값과 최솟값을 구하는 과정을 서술하시오. [4점]",
    "choices": [],
    "answer": "(1) $x^2-2x-1$; (2) 최댓값 $12$, 최솟값 $3$",
    "solution": "(1) $f(1-x)=f(1+x)$이므로 그래프의 대칭축은 $x=1$이고 최솟값이 $-2$이므로 $f(x)=a(x-1)^2-2$ ($a>0$)라 놓을 수 있다.\n점 $(0, -1)$을 지나므로 $a(0-1)^2-2=-1 \\implies a=1$이다.\n따라서 $f(x)=(x-1)^2-2=x^2-2x-1$이다.\n(2) $0\\le x\\le 3$에서 $t=f(x)=(x-1)^2-2$라 하면 $x=1$일 때 최솟값 $-2$, $x=3$일 때 최댓값 $2$이므로 $-2\\le t\\le 2$이다.\n$y=t^2-2t+4=(t-1)^2+3$ ($-2\\le t\\le 2$)에서 $t=1$일 때 최솟값은 $3$, $t=-2$일 때 최댓값은 $(-2-1)^2+3=12$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수의 대칭성과 합성함수 최대·최소를 묻는 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "표준형 설정과 치환만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대칭축 $x=1$과 최솟값 조건으로 이차함수를 구한 뒤 합성된 이차식의 최대·최소를 구하는 단계형 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "$f(1-x)=f(1+x)$로 축이 $x=1$임을 파악해 $f(x)=a(x-1)^2-2$를 세우고, $t=f(x)$의 범위를 구한다.",
    "decisiveStep": "$-2\\le t\\le 2$에서 $y=(t-1)^2+3$의 최댓값 $12$, 최솟값 $3$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "$f(1-x)=f(1+x)$로 축이 $x=1$임을 파악해 $f(x)=a(x-1)^2-2$를 세우고, $t=f(x)$의 범위를 구한다."
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_REAL_COEFFICIENT",
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_매산여고_1학기_중간_고1_유사2_Q21",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $f(x)$는 모든 실수 $x$에 대하여 $f(1-x)=f(1+x)$를 만족시킨다."
          }
        ],
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "최댓값과 최솟값을 구하는 과정을 서술하시오."
          }
        ],
        "method": [
          {
            "term": "대칭성",
            "src": "solution",
            "quote": "이므로 그래프의 대칭축은 $x=1$이고",
            "evidenceType": "IMPLIED",
            "justification": "함수의 대칭 조건에서 축의 방정식을 도출함"
          }
        ],
        "condition": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "$f(x)$의 최솟값은 $-2$이고,"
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
    "layoutTag": "grid",
    "wide": true,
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
      "조건식"
    ],
    "content": "세 변의 길이가 $a$, $b$, $c$인 삼각형 $\\mathrm{ABC}$가 다음 조건을 만족시킨다.\n(가) $a^3-a^2c+ab^2-b^2c+ac^2-c^3=0$\n(나) $a+c=34$\n(다) $17b=16a$\n삼각형 $\\mathrm{ABC}$의 넓이를 구하는 과정을 서술하시오. [7.0점]",
    "choices": [],
    "answer": "$120$",
    "solution": "조건 (가)의 좌변을 인수분해하면\n$a^2(a-c)+b^2(a-c)+c^2(a-c)=(a-c)(a^2+b^2+c^2)=0$이다.\n$a, b, c$는 삼각형의 세 변의 길이이므로 $a^2+b^2+c^2>0$이고, 따라서 $a=c$이다.\n(나)에서 $a+c=2a=34 \\implies a=c=17$이다.\n(다)에서 $17b=16\\cdot 17 \\implies b=16$이다.\n$a=c=17$, $b=16$인 이등변삼각형에서 밑변 $b=16$에 내린 수선의 발은 밑변을 이등분하므로 높이는 $\\sqrt{17^2-8^2}=\\sqrt{289-64}=\\sqrt{225}=15$이다.\n따라서 삼각형 $\\mathrm{ABC}$의 넓이는 $\\dfrac{1}{2}\\times 16\\times 15=120$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각형의 변 길이 다항식 인수분해와 넓이 계산 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해와 피타고라스 정리 계산만으로 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차 다변수 인수분해로 $a=c$인 이등변삼각형을 판별한 뒤 세 변의 길이를 구해 넓이를 계산하는 최고난도 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "조건 (가)를 $(a-c)(a^2+b^2+c^2)=0$으로 인수분해해 $a=c$를 얻고 (나), (다)와 연립한다.",
    "decisiveStep": "$a=c=17$, $b=16$에서 높이 $h=\\sqrt{17^2-8^2}=15$를 구해 넓이 $120$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해의 활용",
      "l4": "조건식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_APPLICATION",
      "why": "조건 (가)를 $(a-c)(a^2+b^2+c^2)=0$으로 인수분해해 $a=c$를 얻고 (나), (다)와 연립한다."
    },
    "crossConceptKeys": [
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_매산여고_1학기_중간_고1_유사2_Q22",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "삼각형",
            "src": "stem",
            "quote": "세 변의 길이가 $a$, $b$, $c$인 삼각형 $\\mathrm{ABC}$가"
          }
        ],
        "goal": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "삼각형 $\\mathrm{ABC}$의 넓이를 구하는 과정을 서술하시오."
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "조건 (가)의 좌변을 인수분해하면",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "이등변삼각형",
            "src": "solution",
            "quote": "인 이등변삼각형에서",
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
