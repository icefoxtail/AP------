/* 2024학년도 효천고 고1 1학기 중간고사 유사시험지 */
window.examTitle = "24_효천고_1학기_중간_고1_유사";
window.examDisplayTitle = "24_효천고_1학기_중간_고1_유사";
window.examMeta = {
  "stem": "24_효천고_1학기_중간_고1_유사",
  "sourceArchiveFile": "original/high/h1/1mid/24_효천고_1학기_중간_고1_기출.js",
  "examFolder": "1mid",
  "grade": "고1",
  "subject": "수학(상)",
  "curriculum": "2015",
  "questionCount": 23,
  "totalScore": 100.0,
  "generatedAt": "2026-11-18"
};

window.questionBank = [
  {
    "id": 1,
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 3.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-06",
    "subUnitKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "conceptClusterKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "category": "이차방정식 > 근과 계수의 관계",
    "tags": [
      "방정식과 부등식",
      "이차방정식",
      "근과 계수의 관계",
      "근으로 방정식 구성"
    ],
    "content": "이차방정식 $x^2-4x+5=0$의 두 근을 $\\alpha$, $\\beta$라 할 때, $\\alpha^2+\\beta^2$의 값을 구하시오.",
    "choices": [
      "$4$",
      "$6$",
      "$8$",
      "$10$",
      "$12$"
    ],
    "answer": "②",
    "solution": "이차방정식 $x^2-4x+5=0$에서 근과 계수의 관계에 의하여 $$\\alpha+\\beta=4, \\quad \\alpha\\beta=5$$ 따라서 $$\\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta=4^2-2(5)=16-10=6$$ 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계 대수·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근과 계수의 관계와 제곱합 곱셈 공식 변형을 순차 적용하는 2단계 문항이다.",
    "level": "하",
    "primaryMethod": "근과 계수의 관계로 합 4와 곱 5를 구한 뒤 대칭식 (alpha+beta)^2-2alpha*beta에 대입한다.",
    "decisiveStep": "4^2-2(5)=6을 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근으로 방정식 구성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_TRANSFORMED_ROOT",
      "why": "high1.json H1-RPM-030(DIRECT_BINDING_GAP): 근과 계수의 관계/근으로 방정식 구성"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_효천고_1학기_중간_고1_유사_Q01",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차방정식과두근",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "제곱합구하기",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "BINDING_GAP"
  },
  {
    "id": 2,
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-01",
    "subUnitKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "category": "다항식의 연산 > 다항식의 덧셈과 뺄셈",
    "tags": [
      "다항식",
      "다항식의 연산",
      "다항식의 덧셈과 뺄셈",
      "차수·계수 정리"
    ],
    "content": "$(3x-1)^3(x+2)$를 전개한 식에서 $x^3$의 계수를 구하시오.",
    "choices": [
      "$-27$",
      "$-9$",
      "$9$",
      "$27$",
      "$54$"
    ],
    "answer": "④",
    "solution": "$(3x-1)^3=27x^3-27x^2+9x-1$이므로 $(3x-1)^3(x+2)$를 전개할 때 $x^3$항은 $$27x^3\\cdot 2+(-27x^2)\\cdot x=54x^3-27x^3=27x^3$$ 따라서 $x^3$의 계수는 $27$이고, 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식의 덧셈과 뺄셈 대수·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세제곱 전개식과 일차식의 곱에서 특정 차수 항의 계수만 추려 합산하는 2단계 문항이다.",
    "level": "하",
    "primaryMethod": "(3x-1)^3을 전개한 뒤 (x+2)와 곱했을 때 x^3항이 되는 항쌍만 골라 계수를 합산한다.",
    "decisiveStep": "27*2+(-27)*1=27을 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 덧셈과 뺄셈",
      "l4": "차수·계수 정리"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
      "templateKey": "TPL_H1_POLY_OPERATION_DIRECT",
      "why": "high1.json H1-RPM-001(DIRECT_ACTIVE): 다항식의 덧셈과 뺄셈/차수·계수 정리"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_효천고_1학기_중간_고1_유사_Q02",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "삼차식과일차식의곱",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "계수구하기",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "다항식의전개",
            "src": "solution"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 3,
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-01",
    "subUnitKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "category": "다항식의 연산 > 다항식의 곱셈",
    "tags": [
      "다항식",
      "다항식의 연산",
      "다항식의 곱셈",
      "곱셈공식"
    ],
    "content": "$a+b=5$, $a^3+b^3=65$일 때, $ab$의 값을 구하시오.",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "①",
    "solution": "곱셈 공식의 변형에 의하여 $a^3+b^3=(a+b)^3-3ab(a+b)$이므로 $$65=5^3-3ab\\cdot 5=125-15ab$$ $$15ab=60 \\implies ab=4$$ 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식의 곱셈 대수·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세제곱 합 공식을 역으로 변형해 두 수의 곱 ab를 구하는 2단계 문항이다.",
    "level": "하",
    "primaryMethod": "세제곱 합 변형 공식 a^3+b^3=(a+b)^3-3ab(a+b)에 a+b=5, a^3+b^3=65를 대입해 ab를 역산한다.",
    "decisiveStep": "15ab=125-65=60에서 ab=4를 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
      "templateKey": "TPL_H1_FORMULA_SYMMETRIC",
      "why": "high1.json H1-RPM-003(DIRECT_ACTIVE): 다항식의 곱셈/곱셈공식"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "REINTERPRETATION",
    "item4slot": {
      "questionUid": "24_효천고_1학기_중간_고1_유사_Q03",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "합과세제곱합",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "두수의곱구하기",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "곱셈공식의변형",
            "src": "solution"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 4,
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 3.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-DISCRIMINANT",
    "conceptClusterKey": "H15-SA-05-DISCRIMINANT",
    "category": "이차방정식 > 이차방정식의 근",
    "tags": [
      "방정식과 부등식",
      "이차방정식",
      "이차방정식의 근",
      "판별식"
    ],
    "content": "$x$에 대한 이차방정식 $x^2-(k-2)x+9=0$이 중근을 가질 때, 음의 정수 $k$의 값을 구하시오.",
    "choices": [
      "$-8$",
      "$-7$",
      "$-6$",
      "$-5$",
      "$-4$"
    ],
    "answer": "⑤",
    "solution": "이차방정식이 중근을 가지므로 판별식 $D=0$이어야 한다. $$D=(k-2)^2-4\\cdot 1\\cdot 9=0 \\implies (k-2)^2=36$$ 따라서 $k-2=6$ 또는 $k-2=-6$이므로 $k=8$ 또는 $k=-4$이다. 이 중 음의 정수는 $k=-4$이므로 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식의 근 대수·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "판별식 D=0을 푼 뒤 음의 정수 조건으로 해를 걸러내는 2단계 문항이다.",
    "level": "하",
    "primaryMethod": "중근 조건 D=(k-2)^2-36=0을 풀어 두 k 중 음의 정수 조건에 맞는 값을 선택한다.",
    "decisiveStep": "k=8, -4 가운데 음의 정수 k=-4를 고른다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 근",
      "l4": "판별식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
      "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE",
      "why": "high1.json H1-RPM-028(DIRECT_ACTIVE): 이차방정식의 근/판별식"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER",
      "COND_NEGATIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_효천고_1학기_중간_고1_유사_Q04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "중근조건이차방정식",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "매개변수구하기",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "이차방정식의판별식",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "음의정수조건",
            "src": "stem"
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
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 3.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-IDENTITY",
    "conceptClusterKey": "H15-SA-02-IDENTITY",
    "category": "항등식과 나머지정리 > 항등식",
    "tags": [
      "다항식",
      "항등식과 나머지정리",
      "항등식",
      "수치대입법"
    ],
    "content": "다항식 $x^5+ax^3+2x+b$를 $x^2-1$로 나누었을 때의 몫을 $Q(x)$, 나머지를 $4x-1$이라 하자. $Q(x)$를 $x-2$로 나누었을 때의 나머지를 구하시오.",
    "choices": [
      "$8$",
      "$10$",
      "$12$",
      "$14$",
      "$16$"
    ],
    "answer": "③",
    "solution": "나눗셈 관계식은 다음과 같다. $$x^5+ax^3+2x+b=(x^2-1)Q(x)+4x-1$$ 양변에 $x=1$, $x=-1$을 각각 대입하면\n\n\n* $x=1$: $1+a+2+b=3 \\implies a+b=0$\n* $x=-1$: $-1-a-2+b=-5 \\implies -a+b=-2$\n\n\n두 식을 더하면 $2b=-2 \\implies b=-1$이고, $a=1$이다. 이제 $x=2$를 대입하면 $$2^5+2^3+2(2)-1=(2^2-1)Q(2)+4(2)-1 \\implies 43=3Q(2)+7 \\implies 3Q(2)=36 \\implies Q(2)=12$$ $Q(x)$를 $x-2$로 나누었을 때의 나머지는 $Q(2)=12$이므로 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "항등식 대수·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "수치대입으로 다항식 미정계수를 먼저 구한 뒤 몫 다항식의 나머지정리 Q(2)로 이어지는 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "x=1, -1을 대입해 a, b를 구한 뒤 x=2를 나눗셈 항등식에 대입해 몫의 값 Q(2)를 계산한다.",
    "decisiveStep": "a=1, b=-1을 확정한 뒤 x=2 대입으로 43=3Q(2)+7에서 Q(2)=12를 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "항등식",
      "l4": "수치대입법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
      "templateKey": "TPL_H1_IDENTITY_SPECIAL_VALUE",
      "why": "high1.json H1-RPM-008(DIRECT_ACTIVE): 항등식/수치대입법"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_효천고_1학기_중간_고1_유사_Q05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "나눗셈항등식과몫",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "몫의나머지구하기",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "나머지정리",
            "src": "solution"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 6,
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 3.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-IDENTITY",
    "conceptClusterKey": "H15-SA-02-IDENTITY",
    "category": "항등식과 나머지정리 > 항등식",
    "tags": [
      "다항식",
      "항등식과 나머지정리",
      "항등식",
      "수치대입법"
    ],
    "content": "모든 실수 $x$에 대하여 등식 $(2x-1)^6=a_6x^6+a_5x^5+\\cdots+a_1x+a_0$이 성립할 때, $a_0+a_2+a_4+a_6$의 값을 구하시오.",
    "choices": [
      "$365$",
      "$364$",
      "$363$",
      "$362$",
      "$361$"
    ],
    "answer": "①",
    "solution": "$P(x)=(2x-1)^6$이라 하자. 주어진 항등식에 $x=1$과 $x=-1$을 각각 대입하면 $$P(1)=1^6=1=a_6+a_5+a_4+a_3+a_2+a_1+a_0$$ $$P(-1)=(-3)^6=729=a_6-a_5+a_4-a_3+a_2-a_1+a_0$$ 두 식을 변끼리 더하면 $$730=2(a_6+a_4+a_2+a_0) \\implies a_0+a_2+a_4+a_6=365$$ 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "항등식 대수·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "항등식의 수치대입 대칭성(x=1, -1)을 결합해 짝수항 계수 합을 구하는 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "항등식에 x=1과 x=-1을 대입한 두 식을 더해 짝수 차수 계수의 합을 구한다.",
    "decisiveStep": "(P(1)+P(-1))/2=(1+729)/2=365를 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "항등식",
      "l4": "수치대입법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
      "templateKey": "TPL_H1_IDENTITY_SPECIAL_VALUE",
      "why": "high1.json H1-RPM-008(DIRECT_ACTIVE): 항등식/수치대입법"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_IDENTITY"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_효천고_1학기_중간_고1_유사_Q06",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "거듭제곱다항식항등식",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "짝수차수계수합",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "항등식",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "항등식조건",
            "src": "stem"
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
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 3.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H15-SA-04-COMPLEX_OPERATION",
    "category": "복소수 > i의 거듭제곱",
    "tags": [
      "방정식과 부등식",
      "복소수",
      "i의 거듭제곱",
      "복소수 조건"
    ],
    "content": "등식 $\\sqrt{x-5}\\sqrt{x+2}=-\\sqrt{x^2-3x-10}$을 만족시키는 $x\\ne 5$인 모든 실수 $x$에 대하여 $|x-7|+|x+2|=ax+b$가 성립한다. 두 실수 $a$, $b$에 대하여 $b-a$의 값을 구하시오.",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$7$",
      "$9$"
    ],
    "answer": "④",
    "solution": "$x\\ne 5$인 실수 $x$에 대하여 $\\sqrt{x-5}\\sqrt{x+2}=-\\sqrt{(x-5)(x+2)}$가 성립하려면 두 인수가 모두 $0$ 이하이거나 $(x-5)<0$, $(x+2)\\le 0$이어야 한다. 따라서 $x \\le -2$이다. $x \\le -2$의 범위에서 $x-7 < 0$이고 $x+2 \\le 0$이므로 $$|x-7|+|x+2|=(7-x)+(-x-2)=-2x+5$$ 그러므로 $a=-2$, $b=5$이고, $b-a=5-(-2)=7$이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "i의 거듭제곱 대수·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "medium",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수의 제곱근 성립 범위(x=-2 포함, x!=5) 판별과 절댓값 식 단순화를 결합한 4단계 문항이다.",
    "level": "중",
    "primaryMethod": "음수의 제곱근 곱셈 부호 조건에서 x<=-2를 구한 뒤 해당 구간에서 절댓값 두 개를 풀어 a, b를 비교한다.",
    "decisiveStep": "x<=-2에서 |x-7|+|x+2|=(7-x)+(-x-2)=-2x+5를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "복소수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
      "templateKey": "TPL_H1_COMPLEX_REAL_IMAG_CONSTRAINT",
      "why": "high1.json H1-RPM-026(DIRECT_ACTIVE): i의 거듭제곱/복소수 조건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RANGE",
      "COND_NONZERO"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "24_효천고_1학기_중간_고1_유사_Q07",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "제곱근부호등식과절댓값식",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "계수차구하기",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "음수의제곱근과절댓값",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "실수범위조건",
            "src": "stem"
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
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "category": "이차방정식과 이차함수 > 최대·최소",
    "tags": [
      "방정식과 부등식",
      "이차방정식과 이차함수",
      "최대·최소",
      "구간 최대·최소"
    ],
    "content": "두 실수 $x$, $y$에 대하여 $-2 \\le x \\le 4$이고 $2x-y=8$일 때, $xy$의 최댓값을 $M$, 최솟값을 $m$이라 하자. $M-m$의 값을 구하시오.",
    "choices": [
      "$28$",
      "$32$",
      "$36$",
      "$40$",
      "$44$"
    ],
    "answer": "②",
    "solution": "$2x-y=8$에서 $y=2x-8$이므로 $$xy=x(2x-8)=2x^2-8x=2(x-2)^2-8$$ $-2 \\le x \\le 4$에서 꼭짓점 $x=2$가 구간에 포함되므로 최솟값은 $m=-8$이다. 양 끝점에서 함숫값을 비교하면 $x=-2$일 때 $2(-2-2)^2-8=24$, $x=4$일 때 $2(4-2)^2-8=0$이므로 최댓값은 $M=24$이다. 따라서 $M-m=24-(-8)=32$이고, 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "최대·최소 대수·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차 관계식으로 이변수 곱을 일변수 이차함수로 환원하고 닫힌구간 최대·최소를 구하는 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "y=2x-8을 xy에 대입해 이차함수 2(x-2)^2-8로 바꾼 뒤 [-2, 4]에서 최댓값과 최솟값을 구한다.",
    "decisiveStep": "x=2에서 최솟값 -8, x=-2에서 최댓값 24를 구해 차 32를 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "high1.json H1-RPM-037(DIRECT_ACTIVE): 최대·최소/구간 최대·최소"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RANGE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_효천고_1학기_중간_고1_유사_Q08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "일차관계식과닫힌구간",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "최댓값최솟값차",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "이차함수의최대최소",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "범위조건",
            "src": "stem"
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
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-03",
    "subUnitKey": "H15-SA-03-FACTORIZATION",
    "conceptClusterKey": "H15-SA-03-FACTORIZATION",
    "category": "인수분해 > 인수분해의 활용",
    "tags": [
      "다항식",
      "인수분해",
      "인수분해의 활용",
      "식의 값"
    ],
    "content": "다항식 $x^2+xy-2y^2+kx+7y-6$이 $x$, $y$에 대한 두 일차식의 곱으로 인수분해되도록 하는 정수 $k$의 값을 구하시오.",
    "choices": [
      "$-3$",
      "$-2$",
      "$-1$",
      "$1$",
      "$2$"
    ],
    "answer": "③",
    "solution": "주어진 식을 $x$에 대한 내림차순으로 정리하면 $$x^2+(y+k)x-(2y^2-7y+6)$$ $x$에 대한 판별식을 $D_x$라 하면 $$D_x=(y+k)^2+4(2y^2-7y+6)=9y^2+(2k-28)y+(k^2+24)$$ 두 일차식의 곱으로 인수분해되려면 $D_x$가 $y$에 대한 완전제곱식이어야 하므로 $D_x=0$의 판별식이 $0$이어야 한다. $$(k-14)^2-9(k^2+24)=0 \\implies -8k^2-28k-20=0 \\implies 2k^2+7k+5=0$$ $$(2k+5)(k+1)=0$$ $k$는 정수이므로 $k=-1$이다. (실제로 $(x+2y-3)(x-y+2)$로 인수분해된다.) 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해의 활용 대수·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "medium",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이변수 이차식의 두 일차식 인수분해 조건을 판별식의 판별식 D=0으로 풀어내는 4단계 문항이다.",
    "level": "상",
    "primaryMethod": "x에 대한 이차식으로 정리해 판별식 D_x가 y의 완전제곱식이 되도록 하는 이중 판별식 조건을 푼다.",
    "decisiveStep": "(2k+5)(k+1)=0에서 정수 조건으로 k=-1을 확정한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해의 활용",
      "l4": "식의 값"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_APPLICATION",
      "why": "high1.json H1-RPM-019(DIRECT_ACTIVE): 인수분해의 활용/식의 값"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_효천고_1학기_중간_고1_유사_Q09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이변수이차식",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "매개변수구하기",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "이변수이차식인수분해",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "정수조건",
            "src": "stem"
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
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-LINE_EQUATION",
    "conceptClusterKey": "H15-SA-10-LINE_EQUATION",
    "category": "직선의 방정식 > 직선의 방정식",
    "tags": [
      "도형의 방정식",
      "직선의 방정식",
      "두 점을 지나는 직선"
    ],
    "content": "이차함수 $y=x^2+ax-3a$의 그래프는 실수 $a$의 값에 관계없이 항상 점 $P$를 지난다. 점 $P$가 이 이차함수 그래프의 꼭짓점일 때, 이 이차함수의 그래프가 $y$축과 만나는 점의 $y$좌표를 구하시오.",
    "choices": [
      "$6$",
      "$9$",
      "$12$",
      "$15$",
      "$18$"
    ],
    "answer": "⑤",
    "solution": "주어진 식을 $a$에 대하여 정리하면 $y=x^2+a(x-3)$이다. $a$의 값에 관계없이 항상 지나는 점 $P$는 $x-3=0$일 때 정해지므로 $P(3, 9)$이다. 점 $P(3, 9)$가 이차함수 그래프의 꼭짓점이므로 대칭축의 방정식은 $$x=-\\dfrac{a}{2}=3 \\implies a=-6$$ 따라서 이차함수는 $y=x^2-6x+18$이고, $y$축과 만나는 점의 $y$좌표는 $x=0$을 대입한 $18$이다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "이차함수 y=x^2+ax-3a의 그래프가 정점 P를 지나며 꼭짓점이 P인 포물선 개형 그래프가 필요하다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q10"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 시각적 위치·영역 설명은 발문 도형/도식과 연동된다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q10"
      }
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "매개변수 항등식의 정점 해석과 이차함수 꼭짓점의 대칭축 공식을 연결하는 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "a에 대한 항등식으로 정점 P(3, 9)를 구한 뒤 P가 꼭짓점임을 이용해 축 x=-a/2=3으로 a를 확정한다.",
    "decisiveStep": "a=-6을 구해 상수항 -3a=18이 y절편임을 도출한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "직선의 방정식",
      "l4": "두 점을 지나는 직선"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LINE_EQUATION",
      "templateKey": "TPL_LINE_TWO_POINTS",
      "why": "high1.json H1-RPM-060(DIRECT_ACTIVE): 직선의 방정식/두 점을 지나는 직선"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "REINTERPRETATION",
    "item4slot": {
      "questionUid": "24_효천고_1학기_중간_고1_유사_Q10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "정점을꼭짓점으로하는이차함수",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "y절편구하기",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "이차함수의그래프",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "항등식조건",
            "src": "stem"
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
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "CONDITION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-DISCRIMINANT",
    "conceptClusterKey": "H15-SA-05-DISCRIMINANT",
    "category": "이차방정식 > 이차방정식의 근",
    "tags": [
      "방정식과 부등식",
      "이차방정식",
      "이차방정식의 근",
      "판별식"
    ],
    "content": "정원사가 다음 <조건>에 맞는 직사각형 모양의 화단을 만들 수 없다고 하였다. 정원사가 이 화단을 만들 수 있도록 조건을 바꾸는 방법 중 옳지 않은 것을 고르시오. <조건>\n\n\n* 화단의 모양은 직사각형이어야 합니다.\n* 화단의 둘레의 길이는 $80\\text{m}$이어야 합니다.\n* 화단의 넓이는 $500\\text{m}^2$이어야 합니다.",
    "choices": [
      "넓이는 그대로 두고, 둘레의 길이를 $88\\text{m}$ 이상으로 한다.",
      "둘레의 길이는 그대로 두고, 넓이를 $400\\text{m}^2$으로 한다.",
      "둘레의 길이를 $100\\text{m}$로 하고, 넓이를 $600\\text{m}^2$ 이하로 한다.",
      "넓이를 $250\\text{m}^2$로 하고, 둘레의 길이를 $64\\text{m}$ 이상으로 한다.",
      "둘레의 길이를 $96\\text{m}$로 하고, 넓이를 $550\\text{m}^2$ 이하로 한다."
    ],
    "answer": "①",
    "solution": "직사각형의 둘레를 $P$, 넓이를 $S$라 하고 두 변의 길이를 $x, y>0$이라 하면 $x+y=\\dfrac{P}{2}$, $xy=S$이다. $x$, $y$를 두 근으로 하는 이차방정식 $t^2-\\dfrac{P}{2}t+S=0$이 양의 실근을 가질 필요충분조건은 판별식 $D \\ge 0$이므로 $$\\left(\\dfrac{P}{2}\\right)^2-4S \\ge 0 \\implies S \\le \\left(\\dfrac{P}{4}\\right)^2$$ 각 선지를 확인하면 다음과 같다.\n\n\n* ① $P=88$일 때 가능한 최대 넓이는 $\\left(\\dfrac{88}{4}\\right)^2=22^2=484<500$이므로 넓이 $500\\text{m}^2$인 화단을 만들 수 없다. (거짓)\n* ② $P=80$일 때 $\\left(\\dfrac{80}{4}\\right)^2=400 \\ge 400$ (가능)\n* ③ $P=100$일 때 $\\left(\\dfrac{100}{4}\\right)^2=625 \\ge 600$ (가능)\n* ④ $P\\ge 64$일 때 $\\left(\\dfrac{64}{4}\\right)^2=256 \\ge 250$ (가능)\n* ⑤ $P=96$일 때 $\\left(\\dfrac{96}{4}\\right)^2=576 \\ge 550$ (가능)\n\n\n따라서 옳지 않은 것은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식의 근 대수·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실생활 직사각형 조건을 이차방정식 실근 존재 조건 S<=(P/4)^2으로 변환해 5개 대안을 검증하는 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "직사각형 존재 조건 S<=(P/4)^2을 도출해 5개 선지의 둘레와 넓이 쌍을 각각 검증한다.",
    "decisiveStep": "P=88일 때 최대 넓이 22^2=484<500임을 확인해 ①이 불가능함을 판정한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 근",
      "l4": "판별식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
      "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE",
      "why": "high1.json H1-RPM-028(DIRECT_ACTIVE): 이차방정식의 근/판별식"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "REINTERPRETATION",
    "item4slot": {
      "questionUid": "24_효천고_1학기_중간_고1_유사_Q11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "직사각형둘레넓이조건",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "불가능조건판별",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "이차함수의활용",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "양의실근존재",
            "src": "stem"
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
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONDITION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_BASIC",
    "conceptClusterKey": "H15-SA-04-COMPLEX_BASIC",
    "category": "복소수 > 복소수의 뜻",
    "tags": [
      "방정식과 부등식",
      "복소수",
      "복소수의 뜻",
      "실수부·허수부"
    ],
    "content": "임의의 두 복소수 $\\alpha$, $\\beta$에 대하여 <보기>에서 옳은 것만을 있는 대로 고른 것은? (단, $\\bar{\\alpha}$, $\\bar{\\beta}$는 각각 $\\alpha$, $\\beta$의 켤레복소수이다.) <보기> ㄱ. $\\alpha+\\bar{\\alpha}=0$이면 $\\alpha$는 순허수이다. ㄴ. $\\alpha\\bar{\\alpha}+\\beta\\bar{\\beta}=0$이면 $\\alpha=\\beta=0$이다. ㄷ. $\\alpha\\bar{\\alpha}-\\alpha\\beta+\\beta\\bar{\\alpha}+\\beta\\bar{\\beta}=0$이면 $\\alpha=-\\beta$이다.",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "③",
    "solution": "ㄱ. $\\alpha=0$이면 $\\alpha+\\bar{\\alpha}=0$이지만 $0$은 실수이므로 순허수가 아니다. (거짓) ㄴ. $\\alpha=a+bi$, $\\beta=c+di$ ($a, b, c, d$는 실수)라 하면 $\\alpha\\bar{\\alpha}+\\beta\\bar{\\beta}=a^2+b^2+c^2+d^2=0$이므로 $a=b=c=d=0$, 즉 $\\alpha=\\beta=0$이다. (참) ㄷ. $\\alpha=a+bi$, $\\beta=c+di$ ($a, b, c, d$는 실수)라 하면 $$\\alpha\\bar{\\alpha}-\\alpha\\beta+\\beta\\bar{\\alpha}+\\beta\\bar{\\beta}=(a^2+b^2)+(c^2+d^2)+\\beta(\\bar{\\alpha}-\\alpha)$$ 이때 $\\beta(\\bar{\\alpha}-\\alpha)=(c+di)(-2bi)=2bd-2bci$이므로 주어진 식을 실수부분과 허수부분으로 나누면 $${a^2+c^2+(b+d)^2}-2bci=0$$ $a, b, c, d$가 실수이므로 $a=0$, $c=0$, $b+d=0 \\implies d=-b$이다. 따라서 $\\alpha=bi$, $\\beta=-bi$이므로 $\\alpha=-\\beta$이다. (참)\n\n\n그러므로 옳은 것은 ㄴ, ㄷ이고, 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수의 뜻 대수·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "medium",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복소수 영 반례 판별과 이변수 복소수 항등식의 실수부·허수부 분해 증명을 포함한 4단계 문항이다.",
    "level": "중",
    "primaryMethod": "복소수 0 반례, 제곱합 성질, alpha=a+bi·beta=c+di 대입으로 세 명제의 참·거짓을 판별한다.",
    "decisiveStep": "ㄱ의 alpha=0 반례를 찾고 ㄷ을 실수부 a^2+c^2+(b+d)^2=0으로 정리해 alpha=-beta를 증명한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 뜻",
      "l4": "실수부·허수부"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION",
      "why": "high1.json H1-RPM-021(DIRECT_ACTIVE): 복소수의 뜻/실수부·허수부"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "24_효천고_1학기_중간_고1_유사_Q12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "두복소수켤레관계식",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "옳은보기고르기",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "복소수와켤레복소수",
            "src": "solution"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 13,
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "category": "이차방정식과 이차함수 > 최대·최소",
    "tags": [
      "방정식과 부등식",
      "이차방정식과 이차함수",
      "최대·최소",
      "구간 최대·최소"
    ],
    "content": "$-1 \\le x \\le 2$에서 함수 $y=(x^2-2x+2)^2-2(4x^2-8x)$의 최댓값을 $M$, 최솟값을 $m$이라 할 때, $M+m$의 값을 구하시오.",
    "choices": [
      "$5$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "④",
    "solution": "$t=x^2-2x=(x-1)^2-1$이라 치환하면 $-1 \\le x \\le 2$에서 $0 \\le (x-1)^2 \\le 4$이므로 $-1 \\le t \\le 3$이다. 주어진 함수를 $t$에 대하여 나타내면 $$y=(t+2)^2-8t=t^2-4t+4=(t-2)^2$$ $-1 \\le t \\le 3$에서 꼭짓점 $t=2$가 구간에 포함되므로 최솟값은 $m=0$이다. 양 끝점에서 $t=-1$일 때 $y=(-1-2)^2=9$, $t=3$일 때 $y=(3-2)^2=1$이므로 최댓값은 $M=9$이다. 따라서 $M+m=9+0=9$이고, 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "최대·최소 대수·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사차함수를 공통부분 치환으로 이차함수로 바꾸고 치환 변수의 치역 제한 [-1, 3]에서 최대·최소를 구하는 4단계 문항이다.",
    "level": "상",
    "primaryMethod": "t=x^2-2x로 치환해 [-1, 2]에서의 t 범위 [-1, 3]을 구한 뒤 y=(t-2)^2의 최대·최소를 구한다.",
    "decisiveStep": "-1<=t<=3에서 꼭짓점 t=2의 최솟값 0과 t=-1의 최댓값 9를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "high1.json H1-RPM-037(DIRECT_ACTIVE): 최대·최소/구간 최대·최소"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RANGE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_효천고_1학기_중간_고1_유사_Q13",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "닫힌구간사차함수",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "최댓값최솟값합",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "치환을이용한이차함수최대최소",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "범위조건",
            "src": "stem"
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
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-06",
    "subUnitKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "conceptClusterKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "category": "이차방정식 > 근과 계수의 관계",
    "tags": [
      "방정식과 부등식",
      "이차방정식",
      "근과 계수의 관계",
      "근의 합·곱"
    ],
    "content": "이차방정식 $x^2-6x+4=0$의 두 근을 $\\alpha$, $\\beta$라 할 때, 이차식 $f(x)$가 $$f(\\alpha)=-12(6-\\beta), \\quad f(\\beta)=-12(6-\\alpha), \\quad f(1)=-4$$ 을 만족시킨다. 이차방정식 $f(x)=0$의 두 근의 곱을 구하시오.",
    "choices": [
      "$2$",
      "$4$",
      "$6$",
      "$8$",
      "$10$"
    ],
    "answer": "②",
    "solution": "$x^2-6x+4=0$의 두 근이 $\\alpha$, $\\beta$이므로 근과 계수의 관계에 의하여 $\\alpha+\\beta=6$이다. 따라서 $6-\\beta=\\alpha$, $6-\\alpha=\\beta$이므로 주어진 조건은 $$f(\\alpha)=-12\\alpha, \\quad f(\\beta)=-12\\beta$$ 이차식 $g(x)=f(x)+12x$라 두면 $g(\\alpha)=g(\\beta)=0$이므로 상수 $k$ ($k\\ne 0$)에 대하여 $$g(x)=k(x^2-6x+4)$$ $x=1$을 대입하면 $g(1)=f(1)+12=-4+12=8$이고 $1^2-6+4=-1$이므로 $8=-k \\implies k=-8$이다. 따라서 $f(x)=-8(x^2-6x+4)-12x=-8x^2+36x-32$이고, 방정식 $f(x)=0$의 두 근의 곱은 $\\dfrac{-32}{-8}=4$이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계 대수·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근과 계수의 합으로 대칭 문자를 통일한 뒤 인수정리로 이차식을 복원하는 4단계 문항이다.",
    "level": "상",
    "primaryMethod": "alpha+beta=6으로 변수를 통일해 f(x)+12x=k(x^2-6x+4)를 세우고 f(1)=-4로 k를 결정한다.",
    "decisiveStep": "6-beta=alpha를 이용해 단일 변수 식 g(x)=f(x)+12x를 도출한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근의 합·곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE",
      "why": "high1.json H1-RPM-029(DIRECT_BINDING_GAP): 근과 계수의 관계/근의 합·곱"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "REINTERPRETATION",
    "item4slot": {
      "questionUid": "24_효천고_1학기_중간_고1_유사_Q14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "두근대칭조건이차식",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "두근의곱구하기",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "이차방정식의작성",
            "src": "solution"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "BINDING_GAP"
  },
  {
    "id": 15,
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-IDENTITY",
    "conceptClusterKey": "H15-SA-02-IDENTITY",
    "category": "항등식과 나머지정리 > 항등식",
    "tags": [
      "다항식",
      "항등식과 나머지정리",
      "항등식",
      "미정계수법"
    ],
    "content": "모든 실수 $x$에 대하여 등식 $$8x^3-6x+3=a(2x+1)^3+b(2x+1)^2+c(2x+1)+d$$ 가 성립할 때, $4a+3b+2c+d$의 값을 구하시오.",
    "choices": [
      "$-4$",
      "$-3$",
      "$-2$",
      "$-1$",
      "$0$"
    ],
    "answer": "⑤",
    "solution": "$u=2x+1$이라 치환하면 $2x=u-1$이므로 좌변을 $u$로 나타내면 $$(2x)^3-3(2x)+3=(u-1)^3-3(u-1)+3=(u^3-3u^2+3u-1)-3u+6=u^3-3u^2+5$$ 따라서 $a=1$, $b=-3$, $c=0$, $d=5$이므로 $$4a+3b+2c+d=4(1)+3(-3)+2(0)+5=0$$ 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "항등식 대수·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차식 치환 u=2x+1을 통해 삼차 항등식의 계수를 한 번에 구하는 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "u=2x+1로 치환해 좌변을 u의 다항식으로 전개한 뒤 계수비교로 a, b, c, d를 구한다.",
    "decisiveStep": "(u-1)^3-3(u-1)+3=u^3-3u^2+5에서 a=1, b=-3, c=0, d=5를 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "항등식",
      "l4": "미정계수법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
      "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE",
      "why": "high1.json H1-RPM-007(DIRECT_ACTIVE): 항등식/미정계수법"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_IDENTITY"
    ],
    "integrationPattern": "REINTERPRETATION",
    "item4slot": {
      "questionUid": "24_효천고_1학기_중간_고1_유사_Q15",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "삼차일차식거듭제곱항등식",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "계수선형결합구하기",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "항등식과치환",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "항등식조건",
            "src": "stem"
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
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "이차방정식과 이차함수 > 직선과 포물선",
    "tags": [
      "방정식과 부등식",
      "이차방정식과 이차함수",
      "직선과 포물선",
      "교점 개수"
    ],
    "content": "직선 $y=m(x-t)+3t$가 실수 $m$의 값에 관계없이 이차함수 $y=x^2+7x-5$의 그래프와 항상 만나도록 하는 실수 $t$의 값의 범위를 구하시오.",
    "choices": [
      "$-5 \\le t \\le 1$",
      "$-1 \\le t \\le 5$",
      "$-4 \\le t \\le 2$",
      "$-3 \\le t \\le 3$",
      "$1 \\le t \\le 5$"
    ],
    "answer": "①",
    "solution": "직선과 포물선의 교점의 $x$좌표는 이차방정식 $$x^2+(7-m)x+(mt-3t-5)=0$$ 의 실근이다. 모든 실수 $m$에 대하여 실근이 존재하려면 판별식 $D(m) \\ge 0$이 모든 $m$에 대하여 성립해야 한다. $$D(m)=(7-m)^2-4(mt-3t-5)=m^2-(4t+14)m+(12t+69)$$ $$={m-(2t+7)}^2-(2t+7)^2+12t+69={m-(2t+7)}^2-4(t^2+4t-5)$$ 모든 실수 $m$에 대하여 $D(m) \\ge 0$이려면 최솟값 $-4(t^2+4t-5) \\ge 0$이어야 하므로 $$t^2+4t-5 \\le 0 \\implies (t+5)(t-1) \\le 0 \\implies -5 \\le t \\le 1$$ 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "정점 (t, 3t)를 지나는 직선 y=m(x-t)+3t와 이차함수 y=x^2+7x-5의 그래프 위치 관계 그림이 필요하다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q16"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 시각적 위치·영역 설명은 발문 도형/도식과 연동된다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q16"
      }
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "medium",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "항상 만남 조건을 모든 m에 대한 판별식 절대부등식으로 재해석하는 4단계 문항이다.",
    "level": "중",
    "primaryMethod": "연립방정식의 판별식 D(m)>=0이 모든 m에 대해 성립할 조건을 m에 관한 이차식의 최솟값>=0으로 풀어낸다.",
    "decisiveStep": "D(m)의 최솟값 -4(t^2+4t-5)>=0에서 -5<=t<=1을 도출한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "교점 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "high1.json H1-RPM-035(DIRECT_ACTIVE): 직선과 포물선/교점 개수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RANGE"
    ],
    "integrationPattern": "REINTERPRETATION",
    "item4slot": {
      "questionUid": "24_효천고_1학기_중간_고1_유사_Q16",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "정점지나는직선과이차함수",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "매개변수범위구하기",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "이차함수와직선의위치관계",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "항상만남",
            "src": "stem"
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
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": "H15-SA-02-REMAINDER_FACTOR",
    "category": "항등식과 나머지정리 > 나머지정리",
    "tags": [
      "다항식",
      "항등식과 나머지정리",
      "나머지정리",
      "일차식으로 나눈 나머지"
    ],
    "content": "다항식 $P(x)$와 최고차항의 계수가 $1$인 이차식 $Q(x)$가 모든 실수 $x$에 대하여 $${Q(x)}^2+{Q(x+1)}^2=(x-2)P(x)$$ 를 만족시킨다. $P(x)$를 $Q(x)$로 나누었을 때의 나머지를 $R(x)$라 할 때, $R(5)$의 값을 구하시오.",
    "choices": [
      "$4$",
      "$8$",
      "$12$",
      "$16$",
      "$20$"
    ],
    "answer": "③",
    "solution": "주어진 항등식에 $x=2$를 대입하면 ${Q(2)}^2+{Q(3)}^2=0$이다. $Q(x)$는 실계수 다항식이므로 $Q(2)=0$, $Q(3)=0$이고, 최고차항의 계수가 $1$인 이차식이므로 $$Q(x)=(x-2)(x-3)$$ 이를 항등식에 대입하면 $$(x-2)^2(x-3)^2+(x-1)^2(x-2)^2=(x-2)P(x)$$ 이므로 $P(x)=(x-2){(x-3)^2+(x-1)^2}$이다. 따라서 $P(2)=0$, $P(3)=(3-2)(0+2^2)=4$이다. $P(x)$를 이차식 $Q(x)=(x-2)(x-3)$으로 나눈 나머지를 $R(x)=ax+b$ ($a$, $b$는 상수)라 하면 $$R(2)=2a+b=0, \\quad R(3)=3a+b=4$$ 두 식을 연립하면 $a=4$, $b=-8$이므로 $R(x)=4x-8$이고, $R(5)=4(5)-8=12$이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "나머지정리 대수·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱합 0 성질로 Q(x)의 두 근을 먼저 찾고 P(x)의 나눗셈 나머지로 연결하는 4단계 문항이다.",
    "level": "상",
    "primaryMethod": "x=2 대입으로 Q(2)=Q(3)=0을 얻어 Q(x)와 P(x)를 차례로 구한 뒤 P(x)를 Q(x)로 나눈 나머지를 계산한다.",
    "decisiveStep": "제곱합=0 성질로 Q(x)=(x-2)(x-3)을 확정하고 R(2)=0, R(3)=4를 연립한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "일차식으로 나눈 나머지"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json H1-RPM-009(RPM_ONLY): 나머지정리/일차식으로 나눈 나머지"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_효천고_1학기_중간_고1_유사_Q17",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "제곱합항등식",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "나머지함숫값구하기",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "나머지정리와인수정리",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "최고차항계수1",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "RPM_ONLY"
  },
  {
    "id": 18,
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-01",
    "subUnitKey": "H15-SA-01-POLYNOMIAL_DIVISION",
    "conceptClusterKey": "H15-SA-01-POLYNOMIAL_DIVISION",
    "category": "다항식의 연산 > 다항식의 나눗셈",
    "tags": [
      "다항식",
      "다항식의 연산",
      "다항식의 나눗셈",
      "다항식을 일차식으로 나누기"
    ],
    "content": "다항식 $3x^{36}+4x^{35}+5x^{34}+5x^{33}+5x^{32}+3x^{31}+2x+1$을 $x^4+x^3+x^2+x+1$로 나누었을 때의 나머지를 $R(x)$라 할 때, $R(4)$의 값을 구하시오.",
    "choices": [
      "$3$",
      "$6$",
      "$9$",
      "$12$",
      "$15$"
    ],
    "answer": "④",
    "solution": "$D(x)=x^4+x^3+x^2+x+1$이라 하자. $(x-1)D(x)=x^5-1$이므로 $x^5-1$은 $D(x)$로 나누어떨어진다. 따라서 $D(x)$로 나눈 나머지를 구할 때 $x^5$을 $1$로 치환할 수 있으므로 $$x^{36}=(x^5)^7 x \\equiv x, \\quad x^{35}=(x^5)^7 \\equiv 1, \\quad x^{34} \\equiv x^4, \\quad x^{33} \\equiv x^3, \\quad x^{32} \\equiv x^2, \\quad x^{31} \\equiv x$$ 주어진 다항식을 정리하면 $D(x)$로 나눈 나머지는 다음 다항식을 $D(x)$로 나눈 나머지와 같다. $$5x^4+5x^3+5x^2+8x+5$$ 여기서 $5D(x)=5x^4+5x^3+5x^2+5x+5$를 빼면 $R(x)=3x$이다. 따라서 $R(4)=3\\times 4=12$이고, 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식의 나눗셈 대수·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "x^5-1의 인수분해를 이용한 고차 다항식 차수 축약과 나머지 정리를 결합한 4단계 문항이다.",
    "level": "상",
    "primaryMethod": "x^5-1=(x-1)(x^4+x^3+x^2+x+1)을 이용해 고차항의 차수를 mod 5로 줄인 뒤 D(x)로 나눈 나머지를 구한다.",
    "decisiveStep": "5x^4+5x^3+5x^2+8x+5에서 5D(x)를 빼 R(x)=3x를 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 나눗셈",
      "l4": "다항식을 일차식으로 나누기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_DIVISION",
      "templateKey": "TPL_H1_POLY_DIVISION_EXECUTION",
      "why": "high1.json H1-RPM-005(DIRECT_ACTIVE): 다항식의 나눗셈/다항식을 일차식으로 나누기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_효천고_1학기_중간_고1_유사_Q18",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "고차다항식과사차제수",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "나머지함숫값구하기",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "고차다항식의나눗셈",
            "src": "solution"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 19,
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 5.4,
    "questionType": "단답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-DISCRIMINANT",
    "conceptClusterKey": "H15-SA-05-DISCRIMINANT",
    "category": "이차방정식 > 이차방정식의 근",
    "tags": [
      "방정식과 부등식",
      "이차방정식",
      "이차방정식의 근",
      "판별식"
    ],
    "content": "이차방정식 $x^2+4x+a=0$의 서로 다른 두 실근이 모두 $1$보다 작을 때, 정수 $a$의 개수를 구하시오.",
    "choices": [],
    "answer": "$8$",
    "solution": "$f(x)=x^2+4x+a$라 하자. 서로 다른 두 실근이 모두 $1$보다 작으려면 다음 세 조건을 만족해야 한다.\n\n\n1. 판별식 $\\dfrac{D}{4}=4-a>0 \\implies a<4$\n2. 대칭축 $x=-2<1$ (항상 성립)\n3. 경곗값 $f(1)=1+4+a=5+a>0 \\implies a>-5$\n\n\n따라서 $-5<a<4$이고, 이를 만족시키는 정수 $a$는 $-4, -3, -2, -1, 0, 1, 2, 3$의 $8$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식의 근 대수·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식 근의 분리(두 근이 모두 1보다 작음) 3조건을 연립해 정수 개수를 세는 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "근의 분리 조건(판별식 D>0, 대칭축 위치 -2<1, 경계 함숫값 f(1)>0)을 연립해 정수 a를 센다.",
    "decisiveStep": "-5<a<4에서 정수 8개를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 근",
      "l4": "판별식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
      "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE",
      "why": "high1.json H1-RPM-028(DIRECT_ACTIVE): 이차방정식의 근/판별식"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER",
      "COND_RANGE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_효천고_1학기_중간_고1_유사_Q19",
      "format": "단답형",
      "slots": {
        "given": [
          {
            "term": "두실근모두특정수미만",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "정수개수구하기",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "이차방정식근의분리",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "정수조건",
            "src": "stem"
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
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 5.6,
    "questionType": "단답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "CONDITION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-03",
    "subUnitKey": "H15-SA-03-FACTORIZATION",
    "conceptClusterKey": "H15-SA-03-FACTORIZATION",
    "category": "인수분해 > 인수분해의 활용",
    "tags": [
      "다항식",
      "인수분해",
      "인수분해의 활용",
      "식의 값"
    ],
    "content": "삼각형의 세 변의 길이 $a$, $b$, $c$가 $$a^4b-a^3bc+a^2b^3-a^2bc^2-ab^3c+abc^3=0$$ 을 만족시킬 때, 이 삼각형은 어떤 삼각형인지 구하시오.",
    "choices": [],
    "answer": "$a=c$인 이등변삼각형 또는 $a^2+b^2=c^2$인 직각삼각형",
    "solution": "주어진 식의 공통인수 $ab$를 묶고 괄호 안을 $(a-c)$로 인수분해하면 $$ab(a^3-a^2c+ab^2-ac^2-b^2c+c^3)=0$$ $$ab{a^2(a-c)+b^2(a-c)-c^2(a-c)}=0$$ $$ab(a-c)(a^2+b^2-c^2)=0$$ 삼각형의 세 변의 길이는 양수이므로 $ab \\ne 0$이다. 따라서 $a-c=0$ 또는 $a^2+b^2-c^2=0$이므로 $a=c$인 이등변삼각형 또는 $a^2+b^2=c^2$인 직각삼각형이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해의 활용 대수·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "여러 문자가 섞인 고차식을 공통인수·내림차순으로 인수분해해 삼각형의 종류 두 가지를 판별하는 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "공통인수 ab를 묶어낸 뒤 괄호 안을 (a-c)로 묶어 ab(a-c)(a^2+b^2-c^2)=0으로 인수분해한다.",
    "decisiveStep": "ab!=0 조건을 적용해 a=c 또는 a^2+b^2=c^2 두 경우를 도출한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해의 활용",
      "l4": "식의 값"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_APPLICATION",
      "why": "high1.json H1-RPM-019(DIRECT_ACTIVE): 인수분해의 활용/식의 값"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "24_효천고_1학기_중간_고1_유사_Q20",
      "format": "단답형",
      "slots": {
        "given": [
          {
            "term": "삼각형세변고차등식",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "삼각형모양판별",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "인수분해와삼각형",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "양수변조건",
            "src": "stem"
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
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 6,
    "questionType": "단답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-06",
    "subUnitKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "conceptClusterKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "category": "이차방정식 > 근과 계수의 관계",
    "tags": [
      "방정식과 부등식",
      "이차방정식",
      "근과 계수의 관계",
      "근으로 방정식 구성"
    ],
    "content": "이차방정식 $x^2+(a+4)x-a=0$이 두 정수근을 가질 때, 가능한 모든 $a$의 값의 합을 구하시오.",
    "choices": [],
    "answer": "$-12$",
    "solution": "두 정수근을 $r$, $s$라 하면 근과 계수의 관계에 의하여 $$r+s=-(a+4), \\quad rs=-a$$ $a=-rs$를 첫째 식에 대입하면 $$r+s=rs-4 \\implies rs-r-s=4 \\implies (r-1)(s-1)=5$$ $r-1$, $s-1$은 정수이므로 $(r-1, s-1)$은 $(1, 5)$, $(5, 1)$, $(-1, -5)$, $(-5, -1)$이다. 따라서 $(r, s)$는 $(2, 6)$, $(6, 2)$, $(0, -4)$, $(-4, 0)$이고, $a=-rs$의 값은 $-12$, $0$이다. 그러므로 가능한 모든 $a$의 값의 합은 $-12+0=-12$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계 대수·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "매개변수 소거 후 일차식의 곱=상수 부정방정식 인수분해로 정수근을 모두 구하는 4단계 문항이다.",
    "level": "상",
    "primaryMethod": "근과 계수로 매개변수 a를 소거해 부정방정식 (r-1)(s-1)=5를 만든 뒤 정수 순서쌍을 구한다.",
    "decisiveStep": "(r-1)(s-1)=5에서 가능한 a=-rs=-12, 0을 모두 구해 합산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근으로 방정식 구성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_TRANSFORMED_ROOT",
      "why": "high1.json H1-RPM-030(DIRECT_BINDING_GAP): 근과 계수의 관계/근으로 방정식 구성"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "24_효천고_1학기_중간_고1_유사_Q21",
      "format": "단답형",
      "slots": {
        "given": [
          {
            "term": "정수근이차방정식",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "매개변수합구하기",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "이차방정식의정수근",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "정수근조건",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "BINDING_GAP"
  },
  {
    "id": 22,
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 6.2,
    "questionType": "단답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "category": "이차방정식과 이차함수 > 최대·최소",
    "tags": [
      "방정식과 부등식",
      "이차방정식과 이차함수",
      "최대·최소",
      "구간 최대·최소"
    ],
    "content": "$0 \\le x \\le 2$에서 이차함수 $f(x)=-x^2+2ax+3a$의 최댓값을 $M$, 최솟값을 $m$이라 하자. $M-m=3$을 만족시키는 모든 실수 $a$의 값의 합을 구하시오.",
    "choices": [],
    "answer": "$2$",
    "solution": "$f(x)=-(x-a)^2+a^2+3a$는 위로 볼록하고 축이 $x=a$이다. $a$의 범위에 따라 나누어 생각하자.\n\n\n1. $a \\le 0$일 때: $[0, 2]$에서 감소하므로 $M=f(0)=3a$, $m=f(2)=-4+7a$. $M-m=4-4a=3 \\implies a=\\dfrac{1}{4}$이나 $a \\le 0$에 맞지 않는다.\n2. $0 < a \\le 1$일 때: $M=f(a)=a^2+3a$, $m=f(2)=-4+7a$. $M-m=a^2-4a+4=(a-2)^2=3 \\implies a=2-\\sqrt{3}$ 또는 $a=2+\\sqrt{3}$. 이 중 범위에 속하는 값은 $a=2-\\sqrt{3}$이다.\n3. $1 < a < 2$일 때: $M=f(a)=a^2+3a$, $m=f(0)=3a$. $M-m=a^2=3 \\implies a=\\sqrt{3}$ (범위 만족).\n4. $a \\ge 2$일 때: $[0, 2]$에서 증가하므로 $M=f(2)=-4+7a$, $m=f(0)=3a$. $M-m=4a-4=3 \\implies a=\\dfrac{7}{4}$이나 $a \\ge 2$에 맞지 않는다.\n\n\n따라서 가능한 모든 실수 $a$는 $2-\\sqrt{3}$과 $\\sqrt{3}$이므로 그 합은 $(2-\\sqrt{3})+\\sqrt{3}=2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "최대·최소 대수·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "축 이동 이차함수의 닫힌구간 최대·최소 차를 4가지 경우로 분류해 해를 거르는 4단계 문항이다.",
    "level": "상",
    "primaryMethod": "대칭축 x=a의 위치에 따라 구간 [0, 2]를 4구간으로 나누어 M-m=3을 풀고 범위 적합성을 검산한다.",
    "decisiveStep": "0<a<=1에서 2-sqrt(3), 1<a<2에서 sqrt(3)만 범위에 적합함을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "high1.json H1-RPM-037(DIRECT_ACTIVE): 최대·최소/구간 최대·최소"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RANGE"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "24_효천고_1학기_중간_고1_유사_Q22",
      "format": "단답형",
      "slots": {
        "given": [
          {
            "term": "축이동이차함수와고정구간",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "매개변수합구하기",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "이차함수의최대최소",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "최대최소차조건",
            "src": "stem"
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
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 6.2,
    "questionType": "단답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H15-SA-04-COMPLEX_OPERATION",
    "category": "복소수 > i의 거듭제곱",
    "tags": [
      "방정식과 부등식",
      "복소수",
      "i의 거듭제곱",
      "복소수 조건"
    ],
    "content": "실계수 이차방정식의 두 근 $\\alpha$, $\\beta$에 대하여 $\\alpha$는 허수이고 $\\alpha^2$이 음의 실수일 때, $\\left(\\dfrac{3\\beta}{\\alpha}\\right)^4$의 값을 구하시오.",
    "choices": [],
    "answer": "$81$",
    "solution": "$\\alpha$가 허수이고 $\\alpha^2$이 음의 실수이므로 $\\alpha$는 순허수이다. 실계수 이차방정식의 두 근이므로 $\\beta=\\bar{\\alpha}$이고, 순허수 $\\alpha$에 대하여 $\\bar{\\alpha}=-\\alpha$이므로 $\\beta=-\\alpha$이다. 따라서 $$\\left(\\dfrac{3\\beta}{\\alpha}\\right)^4=\\left(\\dfrac{-3\\alpha}{\\alpha}\\right)^4=(-3)^4=81$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "i의 거듭제곱 대수·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱이 음의 실수인 복소수의 순허수 판별과 실계수 이차방정식 켤레근 성질을 결합한 4단계 문항이다.",
    "level": "상",
    "primaryMethod": "alpha^2<0에서 alpha가 순허수임을 찾고 실계수 켤레근 성질 beta=bar(alpha)=-alpha를 대입한다.",
    "decisiveStep": "beta=-alpha를 대입해 (-3)^4=81을 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "복소수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
      "templateKey": "TPL_H1_COMPLEX_REAL_IMAG_CONSTRAINT",
      "why": "high1.json H1-RPM-026(DIRECT_ACTIVE): i의 거듭제곱/복소수 조건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_효천고_1학기_중간_고1_유사_Q23",
      "format": "단답형",
      "slots": {
        "given": [
          {
            "term": "제곱이음수인허근",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "거듭제곱식계산",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "복소수와켤레근",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "실수계수",
            "src": "stem"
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
