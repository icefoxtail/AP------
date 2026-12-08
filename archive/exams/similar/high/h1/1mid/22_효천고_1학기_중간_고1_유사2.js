/* 2022학년도 효천고 고1 1학기 중간고사 발전형 유사시험지 (유사2) */
window.examTitle = "22_효천고_1학기_중간_고1_유사2";
window.examDisplayTitle = "22_효천고_1학기_중간_고1_유사2";
window.examMeta = {
  "stem": "22_효천고_1학기_중간_고1_유사2",
  "sourceArchiveFile": "original/high/h1/1mid/22_효천고_1학기_중간_고1_기출.js",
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
    "points": 3.6,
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
    "content": "$x+y=-3$, $x^2+y^2=13$일 때, $x^3+y^3$의 값은? [3.6점]",
    "choices": [
      "$-45$",
      "$-42$",
      "$-39$",
      "$-36$",
      "$-33$"
    ],
    "answer": "①",
    "solution": "$(x+y)^2=x^2+y^2+2xy$에서 $(-3)^2=13+2xy \\implies 2xy=-4 \\implies xy=-2$이다.\n따라서 $x^3+y^3=(x+y)^3-3xy(x+y)=(-3)^3-3(-2)(-3)=-27-18=-45$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈공식의 변형을 이용한 순수 계산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "공식 대입만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "곱셈공식의 변형을 두 단계로 적용해 $xy$를 구한 뒤 $x^3+y^3$을 계산하는 문항이다.",
    "primaryMethod": "$(x+y)^2=x^2+y^2+2xy$로 $xy=-2$를 구하고 세제곱 합 공식을 적용한다.",
    "decisiveStep": "$x^3+y^3=(-3)^3-3(-2)(-3)=-27-18=-45$를 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
      "templateKey": "TPL_H1_FORMULA_SYMMETRIC",
      "why": "$(x+y)^2=x^2+y^2+2xy$로 $xy=-2$를 구하고 세제곱 합 공식을 적용한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_1학기_중간_고1_유사2_Q01",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$x+y=-3$,"
          }
        ],
        "goal": [
          {
            "term": "거듭제곱합",
            "src": "stem",
            "quote": "$x^3+y^3$의 값은?"
          }
        ],
        "method": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "$(x+y)^2=x^2+y^2+2xy$에서",
            "evidenceType": "IMPLIED",
            "justification": "곱셈공식의 변형을 연속 적용해 $xy$와 $x^3+y^3$을 구함"
          }
        ],
        "condition": [
          {
            "term": "제곱합",
            "src": "stem",
            "quote": "$x^2+y^2=13$일 때,"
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
    "rpmPrimaryRecordId": "H1-RPM-003"
  },
  {
    "id": 2,
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_ROOT_COEFFICIENT_RELATION_EQUATION",
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3.7,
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
    "content": "$-\\dfrac{1}{2}$과 $\\dfrac{3}{2}$을 두 근으로 하고 $x^2$의 계수가 $4$인 이차방정식은? [3.7점]",
    "choices": [
      "$4x^2+4x-3=0$",
      "$4x^2-4x+3=0$",
      "$4x^2-4x-3=0$",
      "$4x^2+4x+3=0$",
      "$x^2-x-\\dfrac{3}{4}=0$"
    ],
    "answer": "③",
    "solution": "$4\\left(x+\\dfrac{1}{2}\\right)\\left(x-\\dfrac{3}{2}\\right)=(2x+1)(2x-3)=4x^2-4x-3=0$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 근으로 이차방정식을 구성하는 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "일차식 곱 전개만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분수 형태의 두 근과 최고차항 계수가 주어졌을 때 이차방정식을 세우는 문항이다.",
    "primaryMethod": "$4\\left(x+\\dfrac{1}{2}\\right)\\left(x-\\dfrac{3}{2}\\right)=0$을 전개해 정수 계수로 정리한다.",
    "decisiveStep": "$(2x+1)(2x-3)=4x^2-4x-3=0$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근으로 방정식 구성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_TRANSFORMED_ROOT",
      "why": "$4\\left(x+\\dfrac{1}{2}\\right)\\left(x-\\dfrac{3}{2}\\right)=0$을 전개해 정수 계수로 정리한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_1학기_중간_고1_유사2_Q02",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "$-\\dfrac{1}{2}$과 $\\dfrac{3}{2}$을 두 근으로 하고"
          }
        ],
        "goal": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식은?"
          }
        ],
        "method": [
          {
            "term": "전개",
            "src": "solution",
            "quote": "(2x+1)(2x-3)=4x^2-4x-3=0$이다.",
            "evidenceType": "IMPLIED",
            "justification": "인수분해형 이차방정식을 전개함"
          }
        ],
        "condition": [
          {
            "term": "계수",
            "src": "stem",
            "quote": "$x^2$의 계수가 $4$인"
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
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE",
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
    "standardUnitKey": "H15-SA-06",
    "subUnitKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "conceptClusterKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "category": "이차방정식 > 근과 계수의 관계",
    "tags": [
      "이차방정식",
      "근과 계수의 관계",
      "근의 합·곱"
    ],
    "content": "이차방정식 $x^2-6x-3=0$의 두 근을 $\\alpha$, $\\beta$라 할 때, $\\dfrac{\\beta^2}{\\alpha}+\\dfrac{\\alpha^2}{\\beta}$의 값은? [3.8점]",
    "choices": [
      "$-78$",
      "$-82$",
      "$-86$",
      "$-90$",
      "$-94$"
    ],
    "answer": "④",
    "solution": "근과 계수의 관계에 의해 $\\alpha+\\beta=6$, $\\alpha\\beta=-3$이다.\n$\\dfrac{\\beta^2}{\\alpha}+\\dfrac{\\alpha^2}{\\beta}=\\dfrac{\\alpha^3+\\beta^3}{\\alpha\\beta}=\\dfrac{(\\alpha+\\beta)^3-3\\alpha\\beta(\\alpha+\\beta)}{\\alpha\\beta}=\\dfrac{6^3-3(-3)(6)}{-3}=\\dfrac{216+54}{-3}=-90$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계를 이용한 대칭식 계산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "통분과 세제곱 합 공식만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "통분한 세제곱 합 식에 근과 계수의 관계를 대입해 값을 구하는 문항이다.",
    "primaryMethod": "$\\dfrac{\\alpha^3+\\beta^3}{\\alpha\\beta}$로 통분한 뒤 $\\alpha+\\beta=6, \\alpha\\beta=-3$을 대입한다.",
    "decisiveStep": "$\\dfrac{6^3-3(-3)(6)}{-3}=-72-18=-90$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근의 합·곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE",
      "why": "$\\dfrac{\\alpha^3+\\beta^3}{\\alpha\\beta}$로 통분한 뒤 $\\alpha+\\beta=6, \\alpha\\beta=-3$을 대입한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_1학기_중간_고1_유사2_Q03",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2-6x-3=0$의 두 근을 $\\alpha$, $\\beta$라 할 때,"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$\\dfrac{\\beta^2}{\\alpha}+\\dfrac{\\alpha^2}{\\beta}$의 값은?"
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
            "quote": "두 근을 $\\alpha$, $\\beta$라 할 때,"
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
    "problemTypeKey": "PT_H1_FACTOR_THEOREM",
    "templateKey": "TPL_H1_FACTOR_THEOREM_ROOT",
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 3.9,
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
    "content": "다항식 $P(x)=3x^3+ax^2+bx-6$이 $x^2+x-2$로 나누어떨어질 때, 상수 $a$, $b$에 대하여 $a-2b$의 값은? [3.9점]",
    "choices": [
      "$12$",
      "$9$",
      "$6$",
      "$3$",
      "$0$"
    ],
    "answer": "①",
    "solution": "$x^2+x-2=(x-1)(x+2)$이므로 인수정리에 의해 $P(1)=0$, $P(-2)=0$이다.\n$P(1)=3+a+b-6=0 \\implies a+b=3$,\n$P(-2)=-24+4a-2b-6=0 \\implies 2a-b=15$이다.\n두 식을 더하면 $3a=18 \\implies a=6$, $b=-3$이므로 $a-2b=6-2(-3)=12$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "인수정리를 이용한 삼차다항식 미정계수 결정 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수치 대입과 연립방정식 풀이만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차식으로 나누어떨어지는 조건에 인수정리를 적용해 두 미정계수를 연립하는 문항이다.",
    "primaryMethod": "$x^2+x-2=(x-1)(x+2)$이므로 $P(1)=0$과 $P(-2)=0$을 연립한다.",
    "decisiveStep": "$a=6, b=-3$을 구해 $a-2b=12$를 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "고차식 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "$x^2+x-2=(x-1)(x+2)$이므로 $P(1)=0$과 $P(-2)=0$을 연립한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_1학기_중간_고1_유사2_Q04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $P(x)=3x^3+ax^2+bx-6$이"
          }
        ],
        "goal": [
          {
            "term": "차",
            "src": "stem",
            "quote": "$a-2b$의 값은?"
          }
        ],
        "method": [
          {
            "term": "인수정리",
            "src": "solution",
            "quote": "인수정리에 의해 $P(1)=0$, $P(-2)=0$이다.",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "상수 $a$, $b$에 대하여"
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
    "content": "$x$에 대한 이차식 $x^2-2(a+2)x+3a+10$이 완전제곱식이 되도록 하는 모든 실수 $a$의 값의 곱은? [4점]",
    "choices": [
      "$-8$",
      "$-6$",
      "$-4$",
      "$4$",
      "$6$"
    ],
    "answer": "②",
    "solution": "이차식이 완전제곱식이 되려면 방정식 $x^2-2(a+2)x+3a+10=0$의 판별식 $\\dfrac{D}{4}=0$이어야 한다.\n$(a+2)^2-(3a+10)=a^2+a-6=(a+3)(a-2)=0$이므로 $a=-3$ 또는 $a=2$이다.\n따라서 모든 실수 $a$의 값의 곱은 $(-3)\\times 2=-6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차식의 완전제곱식 조건을 판별식으로 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 방정식 풀이만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차식이 완전제곱식이 될 조건을 판별식 $D/4=0$으로 세워 모든 $a$의 곱을 구하는 문항이다.",
    "primaryMethod": "판별식 $\\dfrac{D}{4}=(a+2)^2-(3a+10)=0$을 정리해 인수분해한다.",
    "decisiveStep": "$(a+3)(a-2)=0$에서 두 실수 $a=-3, 2$의 곱 $-6$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 근",
      "l4": "판별식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
      "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE",
      "why": "판별식 $\\dfrac{D}{4}=(a+2)^2-(3a+10)=0$을 정리해 인수분해한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_1학기_중간_고1_유사2_Q05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차식",
            "src": "stem",
            "quote": "$x$에 대한 이차식 $x^2-2(a+2)x+3a+10$이"
          }
        ],
        "goal": [
          {
            "term": "곱",
            "src": "stem",
            "quote": "모든 실수 $a$의 값의 곱은?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $\\dfrac{D}{4}=0$이어야 한다.",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "완전제곱식",
            "src": "stem",
            "quote": "완전제곱식이 되도록 하는"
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
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 4.1,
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
      "곱셈공식"
    ],
    "content": "곱셈공식을 이용하여 $99^3-(100-1)(10000+100+1)$의 값을 구하면? [4.1점]",
    "choices": [
      "$-30300$",
      "$-30000$",
      "$-29700$",
      "$29700$",
      "$30300$"
    ],
    "answer": "③",
    "solution": "$x=100$이라 하면 주어진 식은\n$(x-1)^3-(x-1)(x^2+x+1)=(x^3-3x^2+3x-1)-(x^3-1)=-3x^2+3x$이다.\n$x=100$을 대입하면 $-3(10000)+3(100)=-30000+300=-29700$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈공식을 이용한 수의 계산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "치환 전개와 대입만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복잡한 수의 계산을 $x=100$ 치환과 세제곱 차 곱셈공식으로 단순화하는 문항이다.",
    "primaryMethod": "$x=100$으로 놓아 $(x-1)^3-(x-1)(x^2+x+1)$을 전개·소거한다.",
    "decisiveStep": "$-3x^2+3x=-30000+300=-29700$을 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
      "templateKey": "TPL_H1_FORMULA_SYMMETRIC",
      "why": "$x=100$으로 놓아 $(x-1)^3-(x-1)(x^2+x+1)$을 전개·소거한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_1학기_중간_고1_유사2_Q06",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "곱셈공식",
            "src": "stem",
            "quote": "곱셈공식을 이용하여"
          }
        ],
        "goal": [
          {
            "term": "차",
            "src": "stem",
            "quote": "$99^3-(100-1)(10000+100+1)$의 값을 구하면?"
          }
        ],
        "method": [
          {
            "term": "치환",
            "src": "solution",
            "quote": "$x=100$이라 하면",
            "evidenceType": "IMPLIED",
            "justification": "$100$을 문자 $x$로 치환해 세제곱 공식을 적용함"
          }
        ],
        "condition": [
          {
            "term": "공식",
            "src": "stem",
            "quote": "곱셈공식을 이용하여"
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
    "rpmPrimaryRecordId": "H1-RPM-003"
  },
  {
    "id": 7,
    "problemTypeKey": "PT_H1_POLY_DIVISION",
    "templateKey": "TPL_H1_POLY_DIVISION_IDENTITY",
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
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
    "content": "다항식 $P(x)=(x^2+2x+3)(x-4)+5x-7$에 대한 설명으로 옳은 것만을 <보기>에서 있는 대로 고른 것은? [4.2점]\n<보기>\nㄱ. $P(4)$는 $P(x)$를 $x-4$로 나눈 나머지이다.\nㄴ. $P(x)$를 $x^2+2x+3$으로 나눈 나머지는 $5x-7$이다.\nㄷ. $P(x)$를 $x-4$로 나눈 나머지는 $5x-7$이다.",
    "choices": [
      "ㄱ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "②",
    "solution": "ㄱ. 나머지정리에 의해 $P(x)$를 $x-4$로 나눈 나머지는 $P(4)$이다. (참)\nㄴ. $5x-7$은 제수 $x^2+2x+3$보다 차수가 낮으므로 나머지는 $5x-7$이다. (참)\nㄷ. 일차식 $x-4$로 나눈 나머지는 상수 $P(4)=20-7=13$이므로 거짓이다.\n따라서 옳은 것은 ㄱ, ㄴ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "나머지정리와 나머지의 차수 조건 판별 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "차수 비교와 나머지정리 대입만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차식으로 나눈 나머지와 일차식으로 나눈 나머지의 차수 조건을 정확히 구분하는 <보기> 문항이다.",
    "primaryMethod": "일차식 $x-4$로 나눈 나머지는 상수 $P(4)=13$이고, 이차식 $x^2+2x+3$으로 나눈 나머지는 일차식 $5x-7$임을 확인한다.",
    "decisiveStep": "ㄷ이 일차식 $5x-7$을 나머지라 하여 거짓임을 확인한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "고차식 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "일차식 $x-4$로 나눈 나머지는 상수 $P(4)=13$이고, 이차식 $x^2+2x+3$으로 나눈 나머지는 일차식 $5x-7$임을 확인한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_1학기_중간_고1_유사2_Q07",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $P(x)=(x^2+2x+3)(x-4)+5x-7$에 대한"
          }
        ],
        "goal": [
          {
            "term": "판정",
            "src": "stem",
            "quote": "옳은 것만을 <보기>에서 있는 대로 고른 것은?"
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
            "quote": "나눈 나머지는 $5x-7$이다."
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
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-IDENTITY",
    "conceptClusterKey": "H15-SA-02-IDENTITY",
    "category": "항등식과 나머지정리 > 항등식",
    "tags": [
      "항등식과 나머지정리",
      "항등식",
      "미정계수법"
    ],
    "content": "등식 $a(2x+y)+b(x-y)+c=5x-2y+4$가 $x$, $y$에 대한 항등식일 때, 상수 $a$, $b$, $c$의 곱 $abc$의 값은? [4.3점]",
    "choices": [
      "$6$",
      "$8$",
      "$12$",
      "$16$",
      "$24$"
    ],
    "answer": "③",
    "solution": "좌변을 정리하면 $(2a+b)x+(a-b)y+c=5x-2y+4$이다.\n$x, y$에 대한 항등식이므로 $2a+b=5$, $a-b=-2$, $c=4$이다.\n두 식을 더하면 $3a=3 \\implies a=1$, $b=3$이므로 $abc=1\\cdot 3\\cdot 4=12$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이변수 항등식의 계수비교법 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "동류항 정리와 연립방정식 풀이만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 변수 $x, y$에 대한 항등식을 내림차순으로 정리해 계수비교법으로 미지수를 구하는 문항이다.",
    "primaryMethod": "좌변을 $(2a+b)x+(a-b)y+c$로 정리해 우변과 계수를 비교한다.",
    "decisiveStep": "$a=1, b=3, c=4$를 구해 $abc=12$를 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "항등식",
      "l4": "미정계수법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
      "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE",
      "why": "좌변을 $(2a+b)x+(a-b)y+c$로 정리해 우변과 계수를 비교한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_1학기_중간_고1_유사2_Q08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "항등식",
            "src": "stem",
            "quote": "$x$, $y$에 대한 항등식일 때,"
          }
        ],
        "goal": [
          {
            "term": "곱",
            "src": "stem",
            "quote": "곱 $abc$의 값은?"
          }
        ],
        "method": [
          {
            "term": "계수비교",
            "src": "solution",
            "quote": "에 대한 항등식이므로 $2a+b=5$,",
            "evidenceType": "IMPLIED",
            "justification": "동류항 정리 후 양변의 계수를 비교함"
          }
        ],
        "condition": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "상수 $a$, $b$, $c$의"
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
    "id": 9,
    "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
    "templateKey": "TPL_H1_REMAINDER_COMPOSITE_DIVISOR",
    "rpmPrimaryRecordId": "H1-RPM-010",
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
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": "H15-SA-02-REMAINDER_FACTOR",
    "category": "항등식과 나머지정리 > 나머지정리",
    "tags": [
      "항등식과 나머지정리",
      "나머지정리",
      "고차식 조건"
    ],
    "content": "다항식 $P(x)$를 $x+1$로 나누었을 때의 나머지가 $-3$이고 $x-3$으로 나누었을 때의 나머지가 $9$이다. $P(x)$를 $(x+1)(x-3)$으로 나누었을 때의 나머지가 $mx+n$일 때, $2m-n$의 값은? (단, $m$, $n$은 상수이다.) [4.4점]",
    "choices": [
      "$3$",
      "$6$",
      "$9$",
      "$12$",
      "$15$"
    ],
    "answer": "②",
    "solution": "나머지정리에 의해 $P(-1)=-m+n=-3$, $P(3)=3m+n=9$이다.\n두 식을 빼면 $4m=12 \\implies m=3$, $n=0$이다.\n따라서 $2m-n=2\\cdot 3-0=6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "나머지정리를 이용해 일차식 나머지를 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "연립방정식 풀이만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "나머지정리로 일차식 $R(x)=mx+n$의 계수를 연립해 구한 뒤 $2m-n$을 계산하는 문항이다.",
    "primaryMethod": "$P(-1)=-3, P(3)=9$를 $mx+n$에 대입해 $m, n$을 구한다.",
    "decisiveStep": "$m=3, n=0$을 구해 $2m-n=6$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "고차식 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "$P(-1)=-3, P(3)=9$를 $mx+n$에 대입해 $m, n$을 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_1학기_중간_고1_유사2_Q09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $P(x)$를 $x+1$로 나누었을 때의 나머지가 $-3$이고"
          }
        ],
        "goal": [
          {
            "term": "차",
            "src": "stem",
            "quote": "$2m-n$의 값은?"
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
            "quote": "나머지가 $mx+n$일 때,"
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
    "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
    "templateKey": "TPL_H1_REMAINDER_COMPOSITE_DIVISOR",
    "rpmPrimaryRecordId": "H1-RPM-010",
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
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
    "content": "다항식 $f(x)$를 $x^2+1$로 나누었을 때의 나머지가 $2x-3$이고 $x+2$로 나누었을 때의 나머지는 $8$이다. 이때 다항식 $f(x)$를 $(x^2+1)(x+2)$로 나누었을 때의 나머지는? [4.5점]",
    "choices": [
      "$3x^2-2x$",
      "$3x^2+2x+3$",
      "$2x^2+3x$",
      "$3x^2-2x+6$",
      "$3x^2+2x$"
    ],
    "answer": "⑤",
    "solution": "$f(x)=(x^2+1)(x+2)Q(x)+R(x)$에서 $f(x)$를 $x^2+1$로 나눈 나머지가 $2x-3$이므로 $R(x)=a(x^2+1)+2x-3$ ($a$는 상수)이라 놓을 수 있다.\n나머지정리에 의해 $f(-2)=R(-2)=5a-4-3=5a-7=8 \\implies a=3$이다.\n따라서 구하는 나머지는 $3(x^2+1)+2x-3=3x^2+2x$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차식으로 나눈 이차식 나머지 정형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "나머지 식 설정과 대입만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차식으로 나눈 이차식 나머지를 $a(x^2+1)+2x-3$으로 설정해 미지수 $a$를 결정하는 문항이다.",
    "primaryMethod": "나머지를 $a(x^2+1)+2x-3$으로 놓고 $f(-2)=8$을 대입해 $a$를 구한다.",
    "decisiveStep": "$5a-7=8$에서 $a=3$을 구해 나머지 $3x^2+2x$를 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "고차식 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "나머지를 $a(x^2+1)+2x-3$으로 놓고 $f(-2)=8$을 대입해 $a$를 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_1학기_중간_고1_유사2_Q10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $f(x)$를 $x^2+1$로 나누었을 때의 나머지가 $2x-3$이고"
          }
        ],
        "goal": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "$(x^2+1)(x+2)$로 나누었을 때의 나머지는?"
          }
        ],
        "method": [
          {
            "term": "나머지정리",
            "src": "solution",
            "quote": "나머지정리에 의해 $f(-2)=R(-2)=5a-4-3=5a-7=8",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "상수",
            "src": "solution",
            "quote": "($a$는 상수)이라 놓을 수 있다.",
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
    "points": 4.6,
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
      "수치대입법"
    ],
    "content": "모든 실수 $x$에 대하여 $x^9-1=a_9(x-1)^9+a_8(x-1)^8+\\cdots+a_1(x-1)+a_0$이 성립할 때, $a_1+a_3+a_5+a_7+a_9$의 값은? (단, $a_0, a_1, \\cdots, a_9$는 상수이다.) [4.6점]",
    "choices": [
      "$128$",
      "$254$",
      "$255$",
      "$256$",
      "$512$"
    ],
    "answer": "④",
    "solution": "주어진 항등식에 $x=2$를 대입하면 $2^9-1=a_0+a_1+a_2+\\cdots+a_9$이고,\n$x=0$을 대입하면 $-1=a_0-a_1+a_2-\\cdots-a_9$이다.\n첫째 식에서 둘째 식을 빼면 $2(a_1+a_3+a_5+a_7+a_9)=(2^9-1)-(-1)=2^9$이다.\n따라서 $a_1+a_3+a_5+a_7+a_9=2^8=256$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수치대입법을 이용한 계수의 합 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$x=2, 0$ 대입과 뺄셈만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$(x-1)$의 거듭제곱 전개 항등식에 $x=2$와 $x=0$을 대입해 홀수 차수 계수의 합을 구하는 문항이다.",
    "primaryMethod": "$x-1=1$ ($x=2$)과 $x-1=-1$ ($x=0$)을 대입한 뒤 두 식을 빼서 $2$로 나눈다.",
    "decisiveStep": "$2(a_1+a_3+a_5+a_7+a_9)=(2^9-1)-(-1)=2^9$에서 $256$을 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "항등식",
      "l4": "수치대입법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
      "templateKey": "TPL_H1_IDENTITY_SPECIAL_VALUE",
      "why": "$x-1=1$ ($x=2$)과 $x-1=-1$ ($x=0$)을 대입한 뒤 두 식을 빼서 $2$로 나눈다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_1학기_중간_고1_유사2_Q11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "항등식",
            "src": "stem",
            "quote": "모든 실수 $x$에 대하여 $x^9-1=a_9(x-1)^9+a_8(x-1)^8+\\cdots+a_1(x-1)+a_0$이 성립할 때,"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$a_1+a_3+a_5+a_7+a_9$의 값은?"
          }
        ],
        "method": [
          {
            "term": "수치대입법",
            "src": "solution",
            "quote": "주어진 항등식에 $x=2$를 대입하면",
            "evidenceType": "IMPLIED",
            "justification": "$x-1=\\pm 1$이 되는 $x=2, 0$을 대입해 홀수차 계수의 합을 구함"
          }
        ],
        "condition": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "는 상수이다.)"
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
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.7,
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
    "content": "$x$에 대한 방정식 $(a^2-1)x+a^2-3a+2=0$의 해가 존재하지 않을 때, 상수 $a$의 값은? [4.7점]",
    "choices": [
      "$1$",
      "$2$",
      "$1, -1$",
      "$-2$",
      "$-1$"
    ],
    "answer": "⑤",
    "solution": "$(a-1)(a+1)x=-(a-1)(a-2)$에서 해가 존재하지 않으려면 $x$의 계수는 $0$이고 우변은 $0$이 아니어야 한다.\n$a=1$일 때는 $0\\cdot x=0$으로 해가 무수히 많고,\n$a=-1$일 때는 $0\\cdot x=-(-2)(-3)=-6$으로 해가 존재하지 않는다.\n따라서 $a=-1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "미지수 계수 일차방정식의 불능 조건 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해와 불능·부정 판별만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차방정식 $(a^2-1)x+a^2-3a+2=0$에서 해가 무수히 많은 경우($a=1$)를 제외하고 해가 없는 $a$를 찾는 문항이다.",
    "primaryMethod": "$(a-1)(a+1)x=-(a-1)(a-2)$로 정리해 $x$의 계수가 $0$이고 상수항이 $0$이 아닌 $a$를 찾는다.",
    "decisiveStep": "$a=1$은 $0\\cdot x=0$으로 부정이고 $a=-1$은 $0\\cdot x=-6$으로 불능임을 확인한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "항등식",
      "l4": "미정계수법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
      "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE",
      "why": "$(a-1)(a+1)x=-(a-1)(a-2)$로 정리해 $x$의 계수가 $0$이고 상수항이 $0$이 아닌 $a$를 찾는다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_1학기_중간_고1_유사2_Q12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "방정식",
            "src": "stem",
            "quote": "$x$에 대한 방정식 $(a^2-1)x+a^2-3a+2=0$의"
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
            "term": "계수",
            "src": "solution",
            "quote": "$x$의 계수는 $0$이고 우변은 $0$이 아니어야 한다.",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "해가 존재하지 않을 때,"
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
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.9,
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
    "content": "자연수 $n$에 대하여 $g(n)=\\left(\\dfrac{1+i}{\\sqrt{2}}\\right)^{2n}+\\left(\\dfrac{1-i}{\\sqrt{2}}\\right)^{2n}$이라 할 때, $g(1)+g(2)+g(3)+\\cdots+g(50)$의 값은? (단, $i=\\sqrt{-1}$) [4.9점]",
    "choices": [
      "$-2$",
      "$-1$",
      "$0$",
      "$1$",
      "$2$"
    ],
    "answer": "①",
    "solution": "$\\left(\\dfrac{1+i}{\\sqrt{2}}\\right)^2=i$, $\\left(\\dfrac{1-i}{\\sqrt{2}}\\right)^2=-i$이므로 $g(n)=i^n+(-i)^n$이다.\n$g(1)=i-i=0$, $g(2)=-1-1=-2$, $g(3)=-i+i=0$, $g(4)=1+1=2$이므로 $g(1)+g(2)+g(3)+g(4)=0$이고 주기 $4$로 반복된다.\n$50=4\\times 12+2$이므로 구하는 합은 $g(1)+g(2)=0+(-2)=-2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 거듭제곱의 주기 합 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "제곱 간소화와 4항 주기 소거만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\left(\\dfrac{1\\pm i}{\\sqrt{2}}\\right)^2=\\pm i$를 이용해 $g(n)=i^n+(-i)^n$의 주기 합을 구하는 문항이다.",
    "primaryMethod": "$g(n)=i^n+(-i)^n$의 $n=1,2,3,4$ 값을 구해 주기 $4$의 합이 $0$임을 이용한다.",
    "decisiveStep": "$50=4\\times 12+2$이므로 $g(1)+g(2)=0+(-2)=-2$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "주기성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
      "templateKey": "TPL_H1_COMPLEX_I_PERIOD",
      "why": "$g(n)=i^n+(-i)^n$의 $n=1,2,3,4$ 값을 구해 주기 $4$의 합이 $0$임을 이용한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_1학기_중간_고1_유사2_Q13",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "$g(n)=\\left(\\dfrac{1+i}{\\sqrt{2}}\\right)^{2n}+\\left(\\dfrac{1-i}{\\sqrt{2}}\\right)^{2n}$이라 할 때,"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$g(1)+g(2)+g(3)+\\cdots+g(50)$의 값은?"
          }
        ],
        "method": [
          {
            "term": "주기",
            "src": "solution",
            "quote": "이고 주기 $4$로 반복된다.",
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
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 5,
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
    "content": "다음 두 조건을 만족시키는 정수 $x$, $y$의 개수를 각각 $m$, $n$이라 할 때, $m+n$의 값은? (단, 음수 $t$에 대해 $\\sqrt t=i\\sqrt{-t}$로 정하고 $i^2=-1$이다.) [5점]\n(가) $\\dfrac{\\sqrt{x+3}}{\\sqrt{x-1}}=-\\sqrt{\\dfrac{x+3}{x-1}}$\n(나) $\\sqrt{1-y}\\sqrt{y-5}=-\\sqrt{-y^2+6y-5}$",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "⑤",
    "solution": "(가) $x=1$이면 분모가 $0$이므로 제외한다. $x=-3$이면 양변이 $0$이다. $-3<x<1$이면 분자는 양의 실수이고 분모는 양의 실수와 $i$의 곱이다. $1/i=-i$이므로 두 변이 같은 음의 허수부를 가지며 식이 성립한다. $x<-3$ 또는 $x>1$이면 좌변은 양의 실수, 우변은 음의 실수라서 성립하지 않는다. 따라서 $m=4$이다.\n(나) $y=1,5$에서는 양변이 $0$이다. $1<y<5$이면 두 제곱근이 각각 양의 실수와 $i$의 곱이고, 곱에서 $i^2=-1$이 되어 등식이 성립한다. 구간 밖에서는 좌변은 양의 허수부를, 우변은 음의 허수부를 가지므로 성립하지 않는다. 따라서 $n=5$이고 $m+n=9$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "음수의 제곱근 부호 조건과 정수 개수 계산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "부호 조건 부등식과 정수 세기만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수의 제곱근 나눗셈·곱셈 성질에서 등호 조건과 분모 $0$ 제외 경계를 판별해 정수 개수를 세는 문항이다.",
    "primaryMethod": "(가)에서 $x+3\\ge 0, x-1<0$을, (나)에서 $1-y\\le 0, y-5\\le 0$을 푼다.",
    "decisiveStep": "$-3\\le x<1$ ($m=4$)과 $1\\le y\\le 5$ ($n=5$)를 구해 $m+n=9$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "복소수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
      "templateKey": "TPL_H1_COMPLEX_REAL_IMAG_CONSTRAINT",
      "why": "(가)에서 $x+3\\ge 0, x-1<0$을, (나)에서 $1-y\\le 0, y-5\\le 0$을 푼다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_1학기_중간_고1_유사2_Q14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "제곱근",
            "src": "stem",
            "quote": "$\\dfrac{\\sqrt{x+3}}{\\sqrt{x-1}}=-\\sqrt{\\dfrac{x+3}{x-1}}$"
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
            "term": "부호",
            "src": "solution",
            "quote": "분자는 $0$ 이상, 분모는 음수이어야 하므로",
            "evidenceType": "IMPLIED",
            "justification": "음수의 제곱근 나눗셈과 곱셈의 부호 조건을 적용함"
          }
        ],
        "condition": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "만족시키는 정수 $x$, $y$의 개수를"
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
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 5.1,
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
    "content": "등식 $\\left(\\dfrac{1+i}{\\sqrt{2}}\\right)^n-\\left(\\dfrac{1-\\sqrt{3}i}{2}\\right)^n=-2$를 만족시키는 자연수 $n$의 최솟값은? (단, $i=\\sqrt{-1}$) [5.1점]",
    "choices": [
      "$12$",
      "$18$",
      "$24$",
      "$36$",
      "$48$"
    ],
    "answer": "①",
    "solution": "$z_1=\\dfrac{1+i}{\\sqrt{2}}$, $z_2=\\dfrac{1-\\sqrt{3}i}{2}$라 하면 $z_1^2=i$, $z_1^4=-1$, $z_1^8=1$이고,\n$z_2^2=\\dfrac{-1-\\sqrt{3}i}{2}$, $z_2^3=-1$, $z_2^6=1$이다.\n$|z_1|=|z_2|=1$이므로 $z_1^n-z_2^n=-2$가 성립하려면 $z_1^n=-1$이고 동시에 $z_2^n=1$이어야 한다.\n$z_1^n=-1$인 자연수는 $n=4, 12, 20, \\cdots$이고 $z_2^n=1$인 자연수는 $n=6, 12, 18, \\cdots$이므로 만족시키는 최소의 자연수 $n$은 $12$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 복소수 거듭제곱 주기의 교집합을 구하는 고난도 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "주기 나열과 최소 공배 조건 탐색만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "서로 다른 주기($8$과 $6$)를 갖는 두 복소수 거듭제곱의 차가 $-2$가 되는 최소 자연수 $n$을 합동 조건으로 찾는 고난도 문항이다.",
    "primaryMethod": "$z_1^4=-1$ ($n\\equiv 4\\pmod 8$)과 $z_2^3=-1, z_2^6=1$ ($n\\equiv 0\\pmod 6$)을 동시에 만족하는 최소 자연수를 구한다.",
    "decisiveStep": "$z_1^n=-1$이면서 $z_2^n=1$인 최소 자연수 $n=12$를 찾는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "주기성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
      "templateKey": "TPL_H1_COMPLEX_I_PERIOD",
      "why": "$z_1^4=-1$ ($n\\equiv 4\\pmod 8$)과 $z_2^3=-1, z_2^6=1$ ($n\\equiv 0\\pmod 6$)을 동시에 만족하는 최소 자연수를 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_1학기_중간_고1_유사2_Q15",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "등식",
            "src": "stem",
            "quote": "등식 $\\left(\\dfrac{1+i}{\\sqrt{2}}\\right)^n-\\left(\\dfrac{1-\\sqrt{3}i}{2}\\right)^n=-2$를 만족시키는"
          }
        ],
        "goal": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "자연수 $n$의 최솟값은?"
          }
        ],
        "method": [
          {
            "term": "주기",
            "src": "solution",
            "quote": "$z_1^8=1$이고,",
            "evidenceType": "IMPLIED",
            "justification": "두 복소수의 거듭제곱 주기를 구해 $z_1^n=-1, z_2^n=1$의 공통 최솟값을 구함"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "자연수 $n$의 최솟값은?"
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
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 5.2,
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
    "content": "$n=\\dfrac{x^3+5x^2+18x+24}{x^2+5x+6}$이 자연수가 되도록 하는 모든 자연수 $x$의 값의 합은? [5.2점]",
    "choices": [
      "$9$",
      "$10$",
      "$12$",
      "$13$",
      "$16$"
    ],
    "answer": "④",
    "solution": "$x^3+5x^2+18x+24=x(x^2+5x+6)+12(x+2)$이고 $x^2+5x+6=(x+2)(x+3)$이므로\n$n=x+\\dfrac{12(x+2)}{(x+2)(x+3)}=x+\\dfrac{12}{x+3}$이다.\n$x$가 자연수일 때 $n$이 자연수가 되려면 $x+3$이 $4$ 이상인 $12$의 약수이어야 하므로 $x+3\\in\\{4, 6, 12\\}$이다.\n따라서 $x=1, 3, 9$이고 모든 자연수 $x$의 값의 합은 $1+3+9=13$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 나눗셈과 약수 조건을 결합한 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "나눗셈 분리와 약수 나열만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차식을 이차식으로 나눈 몫과 나머지를 구해 분수식이 자연수가 되도록 하는 약수 조건을 푸는 문항이다.",
    "primaryMethod": "분자를 분모로 나눈 뒤 공통인수 $(x+2)$를 약분해 $x+\\dfrac{12}{x+3}$ 꼴로 바꾼다.",
    "decisiveStep": "$x+3$이 $4$ 이상의 $12$의 양의 약수 $4, 6, 12$이므로 $x=1, 3, 9$의 합 $13$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 나눗셈",
      "l4": "몫과 나머지"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_DIVISION",
      "templateKey": "TPL_H1_POLY_DIVISION_EXECUTION",
      "why": "분자를 분모로 나눈 뒤 공통인수 $(x+2)$를 약분해 $x+\\dfrac{12}{x+3}$ 꼴로 바꾼다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_1학기_중간_고1_유사2_Q16",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "$n=\\dfrac{x^3+5x^2+18x+24}{x^2+5x+6}$이"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "모든 자연수 $x$의 값의 합은?"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "이고 $x^2+5x+6=(x+2)(x+3)$이므로",
            "evidenceType": "IMPLIED",
            "justification": "분자를 나눗셈으로 분리하고 분모와 약분해 약수 조건을 세움"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "자연수가 되도록 하는"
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
    "rpmPrimaryRecordId": "H1-RPM-006"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4,
    "questionType": "서술형",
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
    "content": "세 다항식 $A$, $B$, $C$가 $A=2x^2+xy-y^2$, $B=x^2-2xy$, $C=x^2+y^2$일 때, 다음 식을 계산하여 $x$에 대한 내림차순으로 나타내고 그 과정을 서술하시오. [각 2점]\n(1) $3(A-B)+2B$\n(2) $(A-C)B$",
    "choices": [],
    "answer": "(1) $5x^2+5xy-3y^2$, (2) $x^4-x^3y-4x^2y^2+4xy^3$",
    "solution": "(1) $3(A-B)+2B=3A-B=3(2x^2+xy-y^2)-(x^2-2xy)=5x^2+5xy-3y^2$이다.\n(2) $A-C=(2x^2+xy-y^2)-(x^2+y^2)=x^2+xy-2y^2$이므로\n$(A-C)B=(x^2+xy-2y^2)(x^2-2xy)=x^4-2x^3y+x^3y-2x^2y^2-2x^2y^2+4xy^3=x^4-x^3y-4x^2y^2+4xy^3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식의 사칙연산과 내림차순 정리 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "전개와 동류항 정리만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 다항식의 덧셈·뺄셈과 곱셈을 $x$에 대한 내림차순으로 정리해 서술하는 문항이다.",
    "primaryMethod": "주어진 식을 각각 동류항과 분배법칙으로 전개해 $x$의 차수가 높은 항부터 쓴다.",
    "decisiveStep": "$3A-B=5x^2+5xy-3y^2$과 $(A-C)B=x^4-x^3y-4x^2y^2+4xy^3$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 덧셈과 뺄셈",
      "l4": "다항식의 덧셈·뺄셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
      "templateKey": "TPL_H1_POLY_OPERATION_DIRECT",
      "why": "주어진 식을 각각 동류항과 분배법칙으로 전개해 $x$의 차수가 높은 항부터 쓴다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_1학기_중간_고1_유사2_Q17",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "세 다항식 $A$, $B$, $C$가"
          }
        ],
        "goal": [
          {
            "term": "내림차순",
            "src": "stem",
            "quote": "$x$에 대한 내림차순으로 나타내고"
          }
        ],
        "method": [
          {
            "term": "전개",
            "src": "solution",
            "quote": "=x^4-2x^3y+x^3y-2x^2y^2-2x^2y^2+4xy^3",
            "evidenceType": "IMPLIED",
            "justification": "분배법칙으로 전개 후 동류항을 정리함"
          }
        ],
        "condition": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다음 식을 계산하여"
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
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4,
    "questionType": "서술형",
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
    "content": "허수 $z$에 대하여 $2z+\\dfrac{18}{z}$이 실수일 때, $z\\overline{z}$의 값을 구하고 그 과정을 서술하시오. (단, $\\overline{z}$는 $z$의 켤레복소수이다.) [4점]",
    "choices": [],
    "answer": "$9$",
    "solution": "$2z+\\dfrac{18}{z}$이 실수이므로 그 켤레복소수와 같다. 즉 $2z+\\dfrac{18}{z}=2\\overline{z}+\\dfrac{18}{\\overline{z}}$이다.\n이항하여 정리하면 $2(z-\\overline{z})-\\dfrac{18(z-\\overline{z})}{z\\overline{z}}=(z-\\overline{z})\\left(2-\\dfrac{18}{z\\overline{z}}\\right)=0$이다.\n$z$가 허수이므로 $z\\neq\\overline{z}$이고, 따라서 $2-\\dfrac{18}{z\\overline{z}}=0 \\implies z\\overline{z}=9$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "켤레복소수의 실수 판정 성질을 이용한 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "켤레 등식과 인수분해만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복소수가 실수일 때 켤레복소수와 같음을 이용해 $z\\overline{z}$를 구하는 서술형 문항이다.",
    "primaryMethod": "$2z+\\dfrac{18}{z}=2\\overline{z}+\\dfrac{18}{\\overline{z}}$를 인수분해하고 $z\\neq\\overline{z}$임을 이용한다.",
    "decisiveStep": "$(z-\\overline{z})\\left(2-\\dfrac{18}{z\\overline{z}}\\right)=0$에서 $z\\overline{z}=9$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 연산",
      "l4": "켤레복소수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_CONJUGATE_NORM",
      "why": "$2z+\\dfrac{18}{z}=2\\overline{z}+\\dfrac{18}{\\overline{z}}$를 인수분해하고 $z\\neq\\overline{z}$임을 이용한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_1학기_중간_고1_유사2_Q18",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "허수 $z$에 대하여 $2z+\\dfrac{18}{z}$이 실수일 때,"
          }
        ],
        "goal": [
          {
            "term": "곱",
            "src": "stem",
            "quote": "$z\\overline{z}$의 값을 구하고 그 과정을 서술하시오."
          }
        ],
        "method": [
          {
            "term": "켤레복소수",
            "src": "solution",
            "quote": "그 켤레복소수와 같다.",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "이 실수일 때,"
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
    "rpmPrimaryRecordId": "H1-RPM-024"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 5,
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
      "식의 값"
    ],
    "content": "$0$이 아닌 세 실수 $a$, $b$, $c$에 대하여 $a^3+b^3+c^3=3abc$일 때, 가능한 $\\dfrac{4a^2}{b^2+c^2-a^2}+\\dfrac{4b^2}{c^2+a^2-b^2}+\\dfrac{4c^2}{a^2+b^2-c^2}$의 모든 값의 합을 구하고 그 과정을 서술하시오. (단, 필요하다면 아래의 <공식>을 증명 없이 사용할 수 있다.)\n<공식> $a^3+b^3+c^3-3abc=(a+b+c)(a^2+b^2+c^2-ab-bc-ca)$ [5점]",
    "choices": [],
    "answer": "$6$",
    "solution": "<공식>에서 $(a+b+c)\\cdot\\dfrac{1}{2}\\{(a-b)^2+(b-c)^2+(c-a)^2\\}=0$이므로 $a+b+c=0$ 또는 $a=b=c$이다.\n(i) $a+b+c=0$일 때, $b+c=-a$이므로 $b^2+c^2-a^2=(b+c)^2-2bc-a^2=-2bc$이다.\n마찬가지로 $c^2+a^2-b^2=-2ca$, $a^2+b^2-c^2=-2ab$이므로\n주어진 식 $=\\dfrac{4a^2}{-2bc}+\\dfrac{4b^2}{-2ca}+\\dfrac{4c^2}{-2ab}=-\\dfrac{2(a^3+b^3+c^3)}{abc}=-\\dfrac{2(3abc)}{abc}=-6$이다.\n(ii) $a=b=c$일 때, 주어진 식 $=\\dfrac{4a^2}{a^2}+\\dfrac{4b^2}{b^2}+\\dfrac{4c^2}{c^2}=4+4+4=12$이다.\n따라서 가능한 모든 값의 합은 $-6+12=6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "세제곱 인수분해 공식의 두 경우분류 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 경우 계산과 합산만으로 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a^3+b^3+c^3=3abc$에서 $a+b+c=0$인 경우와 $a=b=c$인 경우를 모두 풀어 합산하는 고난도 서술형 문항이다.",
    "primaryMethod": "주어진 공식으로 $a+b+c=0$ 또는 $a=b=c$를 얻어 두 경우의 식의 값을 각각 구한다.",
    "decisiveStep": "$a+b+c=0$일 때 $-6$, $a=b=c$일 때 $12$를 구해 합 $6$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해의 활용",
      "l4": "식의 값"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_APPLICATION",
      "why": "주어진 공식으로 $a+b+c=0$ 또는 $a=b=c$를 얻어 두 경우의 식의 값을 각각 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_1학기_중간_고1_유사2_Q19",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "등식",
            "src": "stem",
            "quote": "$a^3+b^3+c^3=3abc$일 때,"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "모든 값의 합을 구하고 그 과정을 서술하시오."
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "이므로 $a+b+c=0$ 또는 $a=b=c$이다.",
            "evidenceType": "IMPLIED",
            "justification": "공식의 두 인수에 따라 $a+b+c=0$과 $a=b=c$ 경우로 나누어 계산함"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "$0$이 아닌 세 실수 $a$, $b$, $c$에 대하여"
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
    "rpmPrimaryRecordId": "H1-RPM-019"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 5,
    "questionType": "서술형",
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
      "몫과 나머지"
    ],
    "content": "$x$에 대한 사차다항식 $16x^4+48x^3+60x^2+32x+9$를 $a(2x+2)^4+b(2x+2)^3+c(2x+2)^2+d(2x+2)+e$로 나타낼 때, $ac+bd+e$의 값을 구하고 그 과정을 서술하시오. (단, $a, b, c, d, e$는 상수이다.) [5점]",
    "choices": [],
    "answer": "$16$",
    "solution": "$2x+2=2(x+1)$이므로 주어진 식을 $x+1$에 대하여 연조립제법으로 정리하자.\n$x=-1$로 연속하여 나누면\n$16x^4+48x^3+60x^2+32x+9=16(x+1)^4-16(x+1)^3+12(x+1)^2-8(x+1)+5$이다.\n$x+1=\\dfrac{2x+2}{2}$를 대입하면\n$(2x+2)^4-2(2x+2)^3+3(2x+2)^2-4(2x+2)+5$이므로\n$a=1, b=-2, c=3, d=-4, e=5$이다.\n따라서 $ac+bd+e=1\\cdot 3+(-2)\\cdot(-4)+5=3+8+5=16$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연조립제법과 치환 계수 환산 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "연조립제법 계산만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "연조립제법으로 $(x+1)$의 내림차순 전개를 구한 뒤 $2x+2=2(x+1)$로 계수를 환산하는 서술형 문항이다.",
    "primaryMethod": "$x=-1$로 연조립제법을 수행해 $(x+1)$의 거듭제곱 계수를 구한 뒤 $2^k$으로 나눈다.",
    "decisiveStep": "$a=1, b=-2, c=3, d=-4, e=5$를 구해 $ac+bd+e=16$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 나눗셈",
      "l4": "몫과 나머지"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_DIVISION",
      "templateKey": "TPL_H1_POLY_DIVISION_EXECUTION",
      "why": "$x=-1$로 연조립제법을 수행해 $(x+1)$의 거듭제곱 계수를 구한 뒤 $2^k$으로 나눈다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_1학기_중간_고1_유사2_Q20",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "$x$에 대한 사차다항식 $16x^4+48x^3+60x^2+32x+9$를"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$ac+bd+e$의 값을 구하고 그 과정을 서술하시오."
          }
        ],
        "method": [
          {
            "term": "조립제법",
            "src": "solution",
            "quote": "연조립제법으로 정리하자.",
            "evidenceType": "IMPLIED",
            "justification": "$x=-1$로 연조립제법을 반복 수행해 계수를 구함"
          }
        ],
        "condition": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "는 상수이다.)"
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
    "rpmPrimaryRecordId": "H1-RPM-006"
  },
  {
    "id": 21,
    "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
    "templateKey": "TPL_H1_REMAINDER_THEOREM_REDUCE",
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 6,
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
    "content": "다항식 $f(x)=x^{2023}+x^{2022}+x^{2021}+x^3+4$에 대하여 $f(2)$를 $15$로 나눈 나머지를 구하고 그 과정을 서술하시오. [6점]",
    "choices": [],
    "answer": "$11$",
    "solution": "$f(x)=(x^4-1)Q(x)+R(x)$에서 $x^4=1$을 대입하는 원리로 $x^4-1$로 나눈 나머지를 구하면\n$2023=4\\times 505+3$이므로 $R(x)=x^3+x^2+x+x^3+4=2x^3+x^2+x+4$이다.\n양변에 $x=2$를 대입하면 $f(2)=(2^4-1)Q(2)+R(2)=15Q(2)+26$이다.\n$26=15\\times 1+11$이므로 $f(2)=15\\{Q(2)+1\\}+11$이다.\n따라서 $f(2)$를 $15$로 나눈 나머지는 $11$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 나눗셈을 이용한 수의 나머지 계산 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$x^4-1$ 나눗셈과 $x=2$ 대입만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다항식의 나눗셈 항등식과 $x^4-1=0$ 치환 원리를 이용해 큰 수 $f(2)$를 $15$로 나눈 나머지를 구하는 문항이다.",
    "primaryMethod": "$f(x)$를 $x^4-1$로 나눈 나머지를 $x^4=1$ 대입으로 구하고 $x=2$를 대입한 뒤 $15$로 나눈 나머지를 구한다.",
    "decisiveStep": "$2x^3+x^2+x+4$에 $x=2$를 대입한 $26$을 $15$로 나눈 나머지 $11$을 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "고차식 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "$f(x)$를 $x^4-1$로 나눈 나머지를 $x^4=1$ 대입으로 구하고 $x=2$를 대입한 뒤 $15$로 나눈 나머지를 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_1학기_중간_고1_유사2_Q21",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $f(x)=x^{2023}+x^{2022}+x^{2021}+x^3+4$에 대하여"
          }
        ],
        "goal": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "$f(2)$를 $15$로 나눈 나머지를 구하고 그 과정을 서술하시오."
          }
        ],
        "method": [
          {
            "term": "나머지정리",
            "src": "solution",
            "quote": "로 나눈 나머지를 구하면",
            "evidenceType": "IMPLIED",
            "justification": "다항식 나눗셈 항등식에서 $x^4=1$ 대입 후 $x=2$를 대입해 정수의 나머지를 구함"
          }
        ],
        "condition": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "나눈 나머지를 구하고"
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
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_VIETA_TRANSFORMED_ROOT",
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 6,
    "questionType": "서술형",
    "layoutTag": "grid",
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
      "근의 합·곱"
    ],
    "content": "$x$에 대한 이차방정식 $x^2+px+q=0$이 부호가 다른 두 실근 $\\alpha$, $\\beta$를 갖는다. $|\\alpha|$, $|\\beta|$가 이차방정식 $x^2-(p-2q)x+p+3q=0$의 두 근일 때, 상수 $p$, $q$에 대하여 $p^2+q^2$의 값을 구하고 그 과정을 서술하시오. [6점]",
    "choices": [],
    "answer": "$\\dfrac{17}{25}$",
    "solution": "두 실근 $\\alpha, \\beta$의 부호가 다르므로 $\\alpha\\beta=q<0$이고 $\\alpha+\\beta=-p$이다.\n$|\\alpha|$, $|\\beta|$가 $x^2-(p-2q)x+p+3q=0$의 두 근이므로 근과 계수의 관계에 의해\n$|\\alpha||\\beta|=-\\alpha\\beta=-q=p+3q \\implies p=-4q$이다.\n또한 $|\\alpha|+|\\beta|=p-2q=-4q-2q=-6q$이다.\n양변을 제곱하면 $(|\\alpha|+|\\beta|)^2=(\\alpha-\\beta)^2=(\\alpha+\\beta)^2-4\\alpha\\beta=p^2-4q$이므로\n$(-6q)^2=(-4q)^2-4q \\implies 36q^2=16q^2-4q \\implies 20q^2+4q=0$이다.\n$q<0$이므로 $q=-\\dfrac{1}{5}$이고 $p=-4q=\\dfrac{4}{5}$이다.\n따라서 $p^2+q^2=\\left(\\dfrac{4}{5}\\right)^2+\\left(-\\dfrac{1}{5}\\right)^2=\\dfrac{16}{25}+\\dfrac{1}{25}=\\dfrac{17}{25}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "절댓값 근과 계수의 관계 연립 최고난도 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "부호 판정과 근과 계수의 관계 연립만으로 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부호가 다른 두 실근의 절댓값을 근으로 하는 새 이차방정식과 근과 계수의 관계를 연립하는 최고난도 서술형 문항이다.",
    "primaryMethod": "$\\alpha\\beta=q<0$으로부터 $|\\alpha||\\beta|=-q=p+3q$를 얻어 $p=-4q$를 유도하고 $(|\\alpha|+|\\beta|)^2=(\\alpha-\\beta)^2$에 대입한다.",
    "decisiveStep": "$20q^2+4q=0$에서 $q<0$이므로 $q=-\\dfrac{1}{5}, p=\\dfrac{4}{5}$를 구해 $p^2+q^2=\\dfrac{17}{25}$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근의 합·곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE",
      "why": "$\\alpha\\beta=q<0$으로부터 $|\\alpha||\\beta|=-q=p+3q$를 얻어 $p=-4q$를 유도하고 $(|\\alpha|+|\\beta|)^2=(\\alpha-\\beta)^2$에 대입한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_1학기_중간_고1_유사2_Q22",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "$x$에 대한 이차방정식 $x^2+px+q=0$이"
          }
        ],
        "goal": [
          {
            "term": "제곱합",
            "src": "stem",
            "quote": "$p^2+q^2$의 값을 구하고 그 과정을 서술하시오."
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
            "quote": "부호가 다른 두 실근 $\\alpha$, $\\beta$를 갖는다."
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
