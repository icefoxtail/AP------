/* 2024학년도 한영고 고1 1학기 중간고사 유사시험지 */
window.examTitle = "24_한영고_1학기_중간_고1_유사2";
window.examDisplayTitle = "24_한영고_1학기_중간_고1_유사2";
window.examMeta = {
  "stem": "24_한영고_1학기_중간_고1_유사2",
  "sourceArchiveFile": "original/high/h1/1mid/24_한영고_1학기_중간_고1_기출.js",
  "examFolder": "1mid",
  "grade": "고1",
  "subject": "수학(상)",
  "curriculum": "2015",
  "questionCount": 21,
  "totalScore": 100.0,
  "generatedAt": "2026-11-18"
};

window.questionBank = [
  {
    "id": 1,
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 4,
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
      "다항식의 덧셈·뺄셈"
    ],
    "content": "두 다항식 $A$, $B$에 대하여 $$2A+B=4x^2-3xy+2y^2, \\quad A-B=-x^2+6xy-5y^2$$ 일 때, $A+2B=ax^2+bxy+cy^2$이다. 세 상수 $a$, $b$, $c$에 대하여 $a+b+c$의 값을 구하시오.",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "③",
    "solution": "주어진 두 식을 변끼리 더하면 $$3A=(4x^2-3xy+2y^2)+(-x^2+6xy-5y^2)=3x^2+3xy-3y^2$$ 이므로 $A=x^2+xy-y^2$이다. 이를 $A-B=-x^2+6xy-5y^2$에 대입하면 $$B=A-(-x^2+6xy-5y^2)=2x^2-5xy+4y^2$$ 따라서 $$A+2B=(x^2+xy-y^2)+2(2x^2-5xy+4y^2)=5x^2-9xy+7y^2$$ 이므로 $a=5$, $b=-9$, $c=7$이고, $a+b+c=5-9+7=3$이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식의 덧셈과 뺄셈 대수·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 이변수 이차다항식의 연립 일차결합으로 A, B를 구해 계수 합을 계산하는 1단계 기초 문항이다.",
    "level": "하",
    "primaryMethod": "2A+B와 A-B를 연립해 A, B를 각각 구한 뒤 A+2B의 계수 합을 계산한다.",
    "decisiveStep": "두 식을 더해 3A=3x^2+3xy-3y^2에서 A를 구하고 B를 도출한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 덧셈과 뺄셈",
      "l4": "다항식의 덧셈·뺄셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
      "templateKey": "TPL_H1_POLY_OPERATION_DIRECT",
      "why": "high1.json H1-RPM-002(DIRECT_ACTIVE): 다항식의 덧셈과 뺄셈/다항식의 덧셈·뺄셈"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_한영고_1학기_중간_고1_유사_Q01",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식일차결합연립식",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "계수합구하기",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "다항식의덧셈과뺄셈",
            "src": "solution"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
    "templateKey": "TPL_H1_POLY_OPERATION_DIRECT"
  },
  {
    "id": 2,
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 4,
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
    "content": "$x+y=5$, $xy=3$일 때, $x^3+y^3$의 값을 구하시오.",
    "choices": [
      "$80$",
      "$85$",
      "$90$",
      "$95$",
      "$100$"
    ],
    "answer": "①",
    "solution": "곱셈 공식의 변형에 의하여 $$x^3+y^3=(x+y)^3-3xy(x+y)=5^3-3(3)(5)=125-45=80$$ 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식의 곱셈 대수·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기본 대칭식 x+y, xy를 세제곱 합 변형 공식에 직접 대입하는 1단계 기초 문항이다.",
    "level": "하",
    "primaryMethod": "곱셈 공식의 변형 x^3+y^3=(x+y)^3-3xy(x+y)에 x+y=5, xy=3을 대입한다.",
    "decisiveStep": "125-45=80을 계산한다.",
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
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_한영고_1학기_중간_고1_유사_Q02",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "두수의합과곱",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "세제곱합구하기",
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
    "hold": "",
    "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
    "templateKey": "TPL_H1_FORMULA_SYMMETRIC"
  },
  {
    "id": 3,
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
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
    "content": "복소수 $(2-3i)(1-2i)$의 실수부분을 구하시오. (단, $i=\\sqrt{-1}$)",
    "choices": [
      "$-7$",
      "$-6$",
      "$-5$",
      "$-4$",
      "$-3$"
    ],
    "answer": "④",
    "solution": "$$(2-3i)(1-2i)=2-4i-3i+6i^2=2-7i-6=-4-7i$$ 따라서 실수부분은 $-4$이고, 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수의 뜻 대수·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복소수 곱셈 전개 후 실수부분을 바로 읽는 1단계 기초 문항이다.",
    "level": "하",
    "primaryMethod": "두 복소수를 전개하고 i^2=-1을 적용해 실수부분을 읽는다.",
    "decisiveStep": "(2-3i)(1-2i)=-4-7i에서 실수부분 -4를 구한다.",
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
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_한영고_1학기_중간_고1_유사_Q03",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "두복소수의곱",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "실수부분구하기",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "복소수의사칙연산",
            "src": "solution"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION"
  },
  {
    "id": 4,
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 4,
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
    "content": "$x$에 대한 항등식 $$a(x-1)(x+1)+bx(x-1)+cx(x+1)=3x^2-2x+5$$ 가 성립할 때, 상수 $a$, $b$, $c$에 대하여 $2a+b+c$의 값을 구하시오.",
    "choices": [
      "$-4$",
      "$-2$",
      "$0$",
      "$2$",
      "$4$"
    ],
    "answer": "②",
    "solution": "주어진 항등식의 양변에 $x=0$, $x=1$, $x=-1$을 차례로 대입하면\n\n\n* $x=0$일 때: $-a=5 \\implies a=-5$\n* $x=1$일 때: $2c=3-2+5=6 \\implies c=3$\n* $x=-1$일 때: $2b=3+2+5=10 \\implies b=5$\n\n\n따라서 $2a+b+c=2(-5)+5+3=-2$이고, 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "항등식 대수·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "적절한 수치 0, 1, -1을 대입해 세 미정계수를 구하는 2단계 항등식 문항이다.",
    "level": "중",
    "primaryMethod": "항등식 수치대입법으로 x=0, 1, -1을 대입해 a, b, c를 결정한다.",
    "decisiveStep": "a=-5, b=5, c=3을 구해 2a+b+c=-2를 계산한다.",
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
      "questionUid": "24_한영고_1학기_중간_고1_유사_Q04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "일차인수결합항등식",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "미정계수식계산",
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
    "hold": "",
    "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
    "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE"
  },
  {
    "id": 5,
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 4,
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
      "수의 계산"
    ],
    "content": "다항식 $x^2+xy-2y^2+x+8y-6$이 $(x+ay-2)(x+by+c)$로 인수분해될 때, 세 상수 $a$, $b$, $c$에 대하여 $a+2b-c$의 값을 구하시오.",
    "choices": [
      "$-7$",
      "$-6$",
      "$-5$",
      "$-4$",
      "$-3$"
    ],
    "answer": "⑤",
    "solution": "$(x+ay-2)(x+by+c)$를 전개하면 $$x^2+(a+b)xy+aby^2+(c-2)x+(ac-2b)y-2c$$ 주어진 다항식과 계수를 비교하면 $$c-2=1 \\implies c=3$$ $$a+b=1, \\quad ab=-2, \\quad 3a-2b=8$$ $a+b=1$에서 $b=1-a$를 $3a-2b=8$에 대입하면 $5a=10 \\implies a=2$, $b=-1$이고 $ab=-2$도 성립한다. 따라서 $a+2b-c=2+2(-1)-3=-3$이고, 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해의 활용 대수·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이변수 이차식의 두 일차식 인수분해 항등식에서 계수비교로 미정계수를 구하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "(x+ay-2)(x+by+c)를 전개해 x, y, xy 계수를 비교하여 a, b, c를 구한다.",
    "decisiveStep": "c=3과 a+b=1, 3a-2b=8을 연립해 a=2, b=-1을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해의 활용",
      "l4": "수의 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_APPLICATION",
      "why": "high1.json H1-RPM-018(DIRECT_ACTIVE): 인수분해의 활용/수의 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_한영고_1학기_중간_고1_유사_Q05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "인수분해꼴항등식",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "미정계수식계산",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "이변수이차식인수분해",
            "src": "solution"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_POLY_FACTORIZATION_COEFFICIENT"
  },
  {
    "id": 6,
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-10-LINE_EQUATION",
    "category": "직선의 방정식 > 직선의 방정식",
    "tags": [
      "도형의 방정식",
      "직선의 방정식",
      "한 점과 기울기"
    ],
    "content": "점 $(-1, 4)$에서 이차함수 $y=-x^2+4x+1$의 그래프에 그은 두 접선의 기울기를 각각 $m_1$, $m_2$라 할 때, $m_1+m_2$의 값을 구하시오.",
    "choices": [
      "$8$",
      "$10$",
      "$12$",
      "$14$",
      "$16$"
    ],
    "answer": "③",
    "solution": "점 $(-1, 4)$를 지나고 기울기가 $m$인 직선의 방정식은 $$y=m(x+1)+4$$ 이 직선이 이차함수 $y=-x^2+4x+1$의 그래프에 접하므로 연립방정식 $$-x^2+4x+1=mx+m+4 \\implies x^2+(m-4)x+(m+3)=0$$ 이 중근을 가져야 한다. 판별식 $D=0$에서 $$D=(m-4)^2-4(m+3)=m^2-12m+4=0$$ 이 이차방정식의 판별식은 $D/4=36-4=32>0$이므로 서로 다른 두 실근 $m_1$, $m_2$를 갖는다. 근과 계수의 관계에 의하여 $m_1+m_2=12$이고, 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "발문에 필요한 조건이 완결되고, 계산된 접점이나 교점은 문제 그림으로 노출하지 않는다."
    },
    "solutionPlan": {
      "status": "ATTACHED",
      "reason": "공식 렌더를 해설 그림에 연결."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "곡선 밖의 점에서 그은 접선 조건을 판별식 D=0으로 전환한 뒤 m에 대한 근과 계수의 관계를 적용하는 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "(-1,4)를 지나는 직선 y=m(x+1)+4와 포물선을 연립해 D=0인 m의 이차방정식에서 근과 계수의 관계를 쓴다.",
    "decisiveStep": "m^2-12m+4=0에서 두 실근의 합 m_1+m_2=12를 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "직선의 방정식",
      "l4": "한 점과 기울기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LINE_EQUATION",
      "templateKey": "TPL_LINE_POINT_SLOPE",
      "why": "high1.json H1-RPM-059(DIRECT_ACTIVE): 직선의 방정식/한 점과 기울기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_한영고_1학기_중간_고1_유사_Q06",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "포물선밖의점과접선",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "기울기합구하기",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "이차함수와직선의접선",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "접선조건",
            "src": "stem"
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
    "solutionPlanRef": "archive/tools/geometry-equation/production/plans/24_한영고_1학기_중간_고1_유사2/q06-solution.plan.json",
    "solutionImage": "assets/images/24_한영고_1학기_중간_고1_유사2/q06-solution.svg"
  },
  {
    "id": 7,
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 4.2,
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
    "category": "인수분해 > 인수분해 공식",
    "tags": [
      "다항식",
      "인수분해",
      "인수분해 공식",
      "이차식"
    ],
    "content": "연립방정식 $$\\begin{cases} 3x^2-2xy-y^2=0 \\\\ x^2+y^2=10 \\end{cases}$$ 을 만족시키는 실수 $x$, $y$에 대하여 $2x+y$의 최댓값을 구하시오.",
    "choices": [
      "$3\\sqrt{5}$",
      "$2\\sqrt{5}$",
      "$3$",
      "$\\sqrt{5}$",
      "$1$"
    ],
    "answer": "①",
    "solution": "첫째 식을 인수분해하면 $(3x+y)(x-y)=0$이므로 $y=-3x$ 또는 $y=x$이다.\n\n\n1. $y=-3x$일 때: $x^2+9x^2=10 \\implies x^2=1 \\implies x=\\pm 1$. 해는 $(1, -3)$, $(-1, 3)$이고 $2x+y$의 값은 각각 $-1$, $1$이다.\n2. $y=x$일 때: $2x^2=10 \\implies x^2=5 \\implies x=\\pm\\sqrt{5}$. 해는 $(\\sqrt{5}, \\sqrt{5})$, $(-\\sqrt{5}, -\\sqrt{5})$이고 $2x+y$의 값은 각각 $3\\sqrt{5}$, $-3\\sqrt{5}$이다.\n\n\n따라서 $2x+y$의 최댓값은 $3\\sqrt{5}$이고, 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해 공식 대수·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인수분해 가능한 연립이차방정식의 두 분기를 모두 풀어 일차식 최댓값을 비교하는 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "동차이차식 3x^2-2xy-y^2=0을 인수분해해 두 일차식 경우로 나눈 뒤 x^2+y^2=10에 대입해 2x+y 최댓값을 비교한다.",
    "decisiveStep": "y=x일 때 (sqrt(5), sqrt(5))에서 2x+y=3sqrt(5)가 최댓값임을 확인한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "이차식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
      "why": "high1.json H1-RPM-017(DIRECT_ACTIVE): 인수분해 공식/이차식"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "24_한영고_1학기_중간_고1_유사_Q07",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "동차식포함연립이차방정식",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "일차식최댓값구하기",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "연립이차방정식",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "실수조건",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_APPLICATION"
  },
  {
    "id": 8,
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4.2,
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
    "content": "다항식 $f(x)$를 $x-2$로 나누었을 때의 몫을 $Q(x)$, 나머지를 $3$이라 하자. $Q(-1)=4$일 때, $f(x)$를 $x^2-x-2$로 나누었을 때의 나머지를 $R(x)$라 하면 $R(3)$의 값을 구하시오.",
    "choices": [
      "$5$",
      "$7$",
      "$9$",
      "$11$",
      "$13$"
    ],
    "answer": "②",
    "solution": "나눗셈 관계식에 의하여 $f(x)=(x-2)Q(x)+3$이다. 여기서 $$f(2)=3, \\quad f(-1)=(-1-2)Q(-1)+3=(-3)(4)+3=-9$$ $x^2-x-2=(x-2)(x+1)$이므로 $f(x)$를 $x^2-x-2$로 나누었을 때의 나머지를 $R(x)=ax+b$ ($a$, $b$는 상수)라 하면 $$R(2)=2a+b=3, \\quad R(-1)=-a+b=-9$$ 두 식을 빼면 $3a=12 \\implies a=4$이고, $b=-5$이다. 따라서 $R(x)=4x-5$이므로 $R(3)=4(3)-5=7$이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "나머지정리 대수·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "몫의 함숫값 Q(-1)로부터 f(-1)을 이끌어내 이차식 나눗셈 나머지를 결정하는 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "f(x)=(x-2)Q(x)+3에서 f(2)=3과 f(-1)=-9를 구한 뒤 이차식 나머지 R(x)=ax+b를 연립한다.",
    "decisiveStep": "Q(-1)=4를 이용해 f(-1)=-9를 도출하고 R(x)=4x-5를 결정한다.",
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
      "questionUid": "24_한영고_1학기_중간_고1_유사_Q08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "몫의값과일차나머지",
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
    "hold": "RPM_ONLY",
    "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
    "templateKey": "TPL_H1_REMAINDER_COMPOSITE_DIVISOR"
  },
  {
    "id": 9,
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.2,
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
    "category": "항등식과 나머지정리 > 인수정리",
    "tags": [
      "다항식",
      "항등식과 나머지정리",
      "인수정리",
      "인수 판정"
    ],
    "content": "이차방정식 $x^2-4x+7=0$의 두 근을 $\\alpha$, $\\beta$라 하자. $x^2$의 계수가 $1$인 이차식 $f(x)$가 $f(\\alpha)=f(\\beta)=2$를 만족시킬 때, $f(5)$의 값을 구하시오.",
    "choices": [
      "$8$",
      "$10$",
      "$12$",
      "$14$",
      "$16$"
    ],
    "answer": "④",
    "solution": "$f(\\alpha)-2=0$, $f(\\beta)-2=0$이고 $f(x)-2$는 최고차항의 계수가 $1$인 이차식이므로 $\\alpha$, $\\beta$를 두 근으로 하는 이차식 $x^2-4x+7$과 같다. 즉, $$f(x)-2=x^2-4x+7 \\implies f(x)=x^2-4x+9$$ 따라서 $f(5)=5^2-4(5)+9=25-20+9=14$이고, 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "인수정리 대수·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인수정리를 확장해 f(x)-2를 두 근의 이차식으로 작성하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "f(x)-2가 alpha, beta를 두 근으로 갖는 최고차항 계수 1인 이차식임을 이용해 f(x)=x^2-4x+9를 작성한다.",
    "decisiveStep": "f(x)-2=x^2-4x+7로 바로 식을 세워 f(5)=14를 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "인수정리",
      "l4": "인수 판정"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json H1-RPM-011(RPM_ONLY): 인수정리/인수 판정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_한영고_1학기_중간_고1_유사_Q09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "두근대입동일값조건",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "함숫값구하기",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "인수정리와이차방정식",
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
    "hold": "RPM_ONLY",
    "problemTypeKey": "PT_H1_FACTOR_THEOREM",
    "templateKey": "TPL_H1_FACTOR_THEOREM_ROOT_RECONSTRUCT"
  },
  {
    "id": 10,
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.2,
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
    "content": "$x^2$의 계수가 $1$인 이차식 $f(x)$가 다음 조건을 만족시킨다. (가) $f(-1)=0$ (나) $f(x^2)$을 $f(x)$로 나눈 나머지는 $88x+80$이다. $f(3)$의 값을 구하시오.",
    "choices": [
      "$8$",
      "$4$",
      "$0$",
      "$-4$",
      "$-8$"
    ],
    "answer": "⑤",
    "solution": "조건 (가)에 의하여 $f(x)=(x+1)(x-k)$ ($k$는 상수)라 둘 수 있다. 조건 (나)에서 $f(x^2)=(x^2+1)(x^2-k)$를 $(x+1)(x-k)$로 나눈 몫을 $Q(x)$라 하면 $$(x^2+1)(x^2-k)=(x+1)(x-k)Q(x)+88x+80$$ 양변에 $x=-1$을 대입하면 $$2(1-k)=-88+80=-8 \\implies 1-k=-4 \\implies k=5$$ $x=5$를 대입하여 확인하면 $(5^2+1)(5^2-5)=26\\times 20=520$이고 $88(5)+80=520$이므로 조건을 만족시킨다. 따라서 $f(x)=(x+1)(x-5)$이고, $f(3)=(3+1)(3-5)=-8$이다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "나머지정리 대수·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인수정리로 이차식을 설정한 뒤 합성식 f(x^2)의 나머지정리에 대입해 미정근을 확정하는 3단계 문항이다.",
    "level": "상",
    "primaryMethod": "f(x)=(x+1)(x-k)로 두고 f(x^2)을 f(x)로 나눈 나머지에 x=-1과 x=k를 대입해 k를 구한다.",
    "decisiveStep": "x=-1 대입으로 2(1-k)=-8을 얻어 k=5를 확정하고 x=5 대입으로 검산한다.",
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
      "questionUid": "24_한영고_1학기_중간_고1_유사_Q10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "합성식나눗셈나머지",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "이차식함숫값구하기",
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
    "hold": "RPM_ONLY",
    "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
    "templateKey": "TPL_H1_REMAINDER_NESTED_DIVISION"
  },
  {
    "id": 11,
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.5,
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
    "category": "이차방정식과 이차함수 > 그래프와 근",
    "tags": [
      "방정식과 부등식",
      "이차방정식과 이차함수",
      "그래프와 근",
      "x축과의 교점"
    ],
    "content": "최고차항의 계수가 $1$인 이차함수 $y=f(x)$의 그래프는 $x$축과 두 점 $(-2, 0)$, $(3, 0)$에서 만나고, 이차항의 계수가 $-1$인 이차함수 $y=g(x)$의 그래프는 $x$축과 두 점 $(-5, 0)$, $(3, 0)$에서 만난다. 방정식 $f(x)=2g(x)$의 두 실근을 $\\alpha$, $\\beta$ ($\\alpha > \\beta$)라 할 때, $\\alpha-\\beta$의 값을 구하시오.",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "②",
    "solution": "주어진 $x$절편과 최고차항의 계수로부터 $$f(x)=(x+2)(x-3), \\quad g(x)=-(x+5)(x-3)$$ 방정식 $f(x)=2g(x)$에 대입하면 $$(x+2)(x-3)=-2(x+5)(x-3)$$ $$(x-3)\\bigl[(x+2)+2(x+5)\\bigr]=0 \\implies (x-3)(3x+12)=0$$ 따라서 두 실근은 $x=3$, $x=-4$이고, $\\alpha>\\beta$이므로 $\\alpha=3$, $\\beta=-4$이다. 그러므로 $\\alpha-\\beta=3-(-4)=7$이고, 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "발문에 필요한 조건이 완결되고, 계산된 접점이나 교점은 문제 그림으로 노출하지 않는다."
    },
    "solutionPlan": {
      "status": "ATTACHED",
      "reason": "공식 렌더를 해설 그림에 연결."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "텍스트로 주어진 x절편 조건에서 두 이차함수를 세우고 공통인수로 묶어 방정식의 두 근 차를 구하는 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "x축과의 교점 좌표로 f(x), g(x)의 식을 세운 뒤 f(x)=2g(x)를 공통인수 (x-3)으로 묶어 푼다.",
    "decisiveStep": "(x-3)(3x+12)=0에서 두 근 3, -4를 구해 차 7을 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "그래프와 근",
      "l4": "x축과의 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY",
      "why": "high1.json H1-RPM-033(DIRECT_ACTIVE): 그래프와 근/x축과의 교점"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_한영고_1학기_중간_고1_유사_Q11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "두이차함수의x절편",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "두실근의차구하기",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "이차함수의식작성",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "실근크기비교",
            "src": "stem"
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
    "solutionPlanRef": "archive/tools/geometry-equation/production/plans/24_한영고_1학기_중간_고1_유사2/q11-solution.plan.json",
    "solutionImage": "assets/images/24_한영고_1학기_중간_고1_유사2/q11-solution.svg"
  },
  {
    "id": 12,
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.5,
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
      "몫과 나머지"
    ],
    "content": "$x$에 대한 항등식 $$x^3-5x^2+4x+2=a(x-1)^3+b(x-1)^2+c(x-1)+d$$ 가 성립할 때, 네 상수 $a$, $b$, $c$, $d$에 대하여 $ab+cd$의 값을 구하시오.",
    "choices": [
      "$-8$",
      "$-6$",
      "$-4$",
      "$-2$",
      "$0$"
    ],
    "answer": "①",
    "solution": "$x^3-5x^2+4x+2$를 $x-1$에 대하여 연속 조립제법을 시행하면 다음과 같다.\n\n\n* $1$로 1차 조립제법: 계수 $1, -5, 4, 2 \\implies$ 몫 $x^2-4x$, 나머지 $d=2$\n* $1$로 2차 조립제법: 계수 $1, -4, 0 \\implies$ 몫 $x-3$, 나머지 $c=-3$\n* $1$로 3차 조립제법: 계수 $1, -3 \\implies$ 몫 $a=1$, 나머지 $b=-2$\n\n\n따라서 $a=1$, $b=-2$, $c=-3$, $d=2$이므로 $$ab+cd=(1)(-2)+(-3)(2)=-2-6=-8$$ 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식의 나눗셈 대수·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "연속 조립제법을 이용해 삼차식을 (x-1)의 거듭제곱 꼴로 전개하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "x-1을 이용한 연속 조립제법으로 (x-1)의 내림차순 전개 계수 a, b, c, d를 차례로 구한다.",
    "decisiveStep": "연속 조립제법의 나머지로부터 d=2, c=-3, b=-2, a=1을 얻어 ab+cd=-8을 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 나눗셈",
      "l4": "몫과 나머지"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_DIVISION",
      "templateKey": "TPL_H1_POLY_DIVISION_EXECUTION",
      "why": "high1.json H1-RPM-006(DIRECT_ACTIVE): 다항식의 나눗셈/몫과 나머지"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_한영고_1학기_중간_고1_유사_Q12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "삼차다항식과거듭제곱항등식",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "거듭제곱계수계산",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "조립제법과항등식",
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
    "hold": "",
    "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
    "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE"
  },
  {
    "id": 13,
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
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
    "content": "두 복소수 $z_1$, $z_2$에 대하여 $$\\overline{z_1+z_2}=3-4i, \\quad \\overline{z_1z_2}=-2+5i$$ 일 때, $(2z_1-1)(2z_2-1)=a+bi$이다. 두 실수 $a$, $b$에 대하여 $a+b$의 값을 구하시오. (단, $i=\\sqrt{-1}$이고, $\\bar{z}$는 $z$의 켤레복소수이다.)",
    "choices": [
      "$-45$",
      "$-43$",
      "$-41$",
      "$-39$",
      "$-37$"
    ],
    "answer": "③",
    "solution": "켤레복소수의 성질에 의하여 $$z_1+z_2=\\overline{3-4i}=3+4i, \\quad z_1z_2=\\overline{-2+5i}=-2-5i$$ 따라서 $$(2z_1-1)(2z_2-1)=4z_1z_2-2(z_1+z_2)+1=4(-2-5i)-2(3+4i)+1=-13-28i$$ 이므로 $a=-13$, $b=-28$이고, $a+b=-13+(-28)=-41$이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수의 뜻 대수·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "켤레복소수 조건에서 합과 곱을 복원해 복소수 다항식을 전개·계산하는 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "주어진 켤레복소수 값에 다시 켤레를 취해 z_1+z_2와 z_1z_2를 구한 뒤 전개식에 대입한다.",
    "decisiveStep": "z_1+z_2=3+4i, z_1z_2=-2-5i를 4z_1z_2-2(z_1+z_2)+1에 대입해 -13-28i를 얻는다.",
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
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_한영고_1학기_중간_고1_유사_Q13",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "두복소수합곱의켤레값",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "실수부허수부합구하기",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "켤레복소수의성질",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "실수조건",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION"
  },
  {
    "id": 14,
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 5,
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
    "content": "방정식 $x+\\dfrac{1}{x}=1$의 한 허근을 $\\omega$라 할 때, <보기>에서 옳은 것만을 있는 대로 고른 것은? (단, $\\bar{\\omega}$는 $\\omega$의 켤레복소수이다.) <보기> ㄱ. $\\bar{\\omega}-\\bar{\\omega}^2=\\omega-\\omega^2$ ㄴ. $(1-\\bar{\\omega})(1-\\bar{\\omega}^2)(1-\\bar{\\omega}^4)(1-\\bar{\\omega}^8)=1$ ㄷ. $(\\bar{\\omega}-1)^{2n}=\\left(\\dfrac{\\bar{\\omega}}{\\bar{\\omega}+\\omega}\\right)^{3n}$을 만족시키는 $50$ 이하의 자연수 $n$의 개수는 $8$이다.",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "④",
    "solution": "$x+\\dfrac{1}{x}=1$의 양변에 $x$를 곱해 정리하면 $x^2-x+1=0$이다. 허근 $\\omega$와 $\\bar{\\omega}$는 모두 이 방정식의 근이므로 $$\\omega^2-\\omega+1=0, \\quad \\bar{\\omega}^2-\\bar{\\omega}+1=0, \\quad \\omega^3=\\bar{\\omega}^3=-1, \\quad \\omega^6=\\bar{\\omega}^6=1, \\quad \\omega+\\bar{\\omega}=1$$\n\n\nㄱ. $\\omega-\\omega^2=1$이고 $\\bar{\\omega}-\\bar{\\omega}^2=1$이므로 $\\bar{\\omega}-\\bar{\\omega}^2=\\omega-\\omega^2$이다. (참) ㄴ. $\\bar{\\omega}^3=-1$이므로 $\\bar{\\omega}^4=-\\bar{\\omega}$, $\\bar{\\omega}^8=-\\bar{\\omega}^2$이다. 또한 $1-\\bar{\\omega}=-\\bar{\\omega}^2$, $1+\\bar{\\omega}^2=\\bar{\\omega}$이므로 $$(1-\\bar{\\omega})(1+\\bar{\\omega}^2)=(-\\bar{\\omega}^2)\\bar{\\omega}=-\\bar{\\omega}^3=1$$ 한편 $(1-\\bar{\\omega}^2)(1+\\bar{\\omega})=1+\\bar{\\omega}-\\bar{\\omega}^2-\\bar{\\omega}^3=1+1+1=3$이므로 주어진 곱은 $1\\times 3=3\\ne 1$이다. (거짓) ㄷ. $\\bar{\\omega}-1=\\bar{\\omega}^2$이고 $\\bar{\\omega}+\\omega=1$이므로 주어진 식은 $$(\\bar{\\omega}^2)^{2n}=\\bar{\\omega}^{3n} \\implies \\bar{\\omega}^{4n}=\\bar{\\omega}^{3n} \\implies \\bar{\\omega}^n=1$$ $\\bar{\\omega}^k=1$을 만족하는 최소의 자연수는 $6$이므로 $n$은 $6$의 배수여야 한다. $50$ 이하의 자연수 중 $6$의 배수는 $8$개이다. (참)\n\n\n따라서 옳은 것은 ㄱ, ㄷ이므로 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "i의 거듭제곱 대수·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단위근 omega의 켤레 성질, 고차식 곱 축약, 지수 주기 방정식을 종합해 합답형 선지를 판별하는 5단계 최고난도 문항이다.",
    "level": "상",
    "primaryMethod": "x^2-x+1=0의 허근 omega와 bar(omega)의 차수 내림 및 주기 6을 이용해 ㄱ, ㄴ, ㄷ의 참·거짓을 판별한다.",
    "decisiveStep": "ㄴ의 곱이 3임을 계산으로 반증하고 ㄷ의 (bar(omega)^2)^{2n}=bar(omega)^{3n}을 bar(omega)^n=1로 환원해 6의 배수를 센다.",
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
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "questionUid": "24_한영고_1학기_중간_고1_유사_Q14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "역수합방정식허근omega",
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
            "term": "삼차방정식의허근",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "자연수범위",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
    "templateKey": "TPL_H1_COMPLEX_ROOT_OF_UNITY_PERIOD"
  },
  {
    "id": 15,
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 5,
    "questionType": "단답형",
    "layoutTag": "essay",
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
      "몫과 나머지"
    ],
    "content": "다음은 다항식 $3x^3-5x^2+4$를 $x^2-2x-1$로 나누는 세로셈 과정의 일부이다. (가), (나), (다)에 알맞은 식을 각각 구하여 $(가)+(나)+(다)$를 구하시오.\n\n\n* 몫의 첫째 항은 $3x$, 둘째 항은 (가)이다.\n* $3x^3-5x^2+4$에서 $3x(x^2-2x-1)=3x^3-6x^2-3x$를 뺀 식은 $x^2+$ (나) $+4$이다.\n* 이어서 $x^2+$ (나) $+4$에서 (가)$\\times(x^2-2x-1)$을 뺀 최종 나머지는 (다)이다.",
    "choices": [],
    "answer": "$8x+6$",
    "solution": "$(3x^3-5x^2+4)-(3x^3-6x^2-3x)=x^2+3x+4$이므로 $(나)=3x$이다. $x^2+3x+4$를 $x^2-2x-1$로 나눈 몫의 다음 항은 $1$이므로 $(가)=1$이다. $$(x^2+3x+4)-1\\cdot(x^2-2x-1)=5x+5$$ 이므로 최종 나머지는 $(다)=5x+5$이다. 따라서 $(가)+(나)+(다)=1+3x+(5x+5)=8x+6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식의 나눗셈 대수·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다항식 나눗셈 세로셈의 중간 단계 항을 채워 합산하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "다항식 세로셈의 각 뺄셈 단계를 직접 수행하여 빈칸 (가), (나), (다)를 채운 뒤 합산한다.",
    "decisiveStep": "(나)=3x, (가)=1, (다)=5x+5를 구해 8x+6을 도출한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 나눗셈",
      "l4": "몫과 나머지"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_DIVISION",
      "templateKey": "TPL_H1_POLY_DIVISION_EXECUTION",
      "why": "high1.json H1-RPM-006(DIRECT_ACTIVE): 다항식의 나눗셈/몫과 나머지"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_한영고_1학기_중간_고1_유사_Q15",
      "format": "단답형",
      "slots": {
        "given": [
          {
            "term": "삼차식이차식세로셈단계",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "나눗셈과정빈칸합",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "다항식의나눗셈",
            "src": "solution"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_POLY_DIVISION",
    "templateKey": "TPL_H1_POLY_DIVISION_EXECUTION"
  },
  {
    "id": 16,
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 5,
    "questionType": "단답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-SYSTEM_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-SYSTEM_INEQUALITY",
    "category": "여러 가지 부등식 > 연립일차부등식",
    "tags": [
      "방정식과 부등식",
      "여러 가지 부등식",
      "연립일차부등식",
      "정수해"
    ],
    "content": "연립일차부등식 $$\\begin{cases} 2x-a \\ge 5x+1 \\\\ 5-x < 3x-3 \\end{cases}$$ 를 만족시키는 정수 $x$가 $2$개뿐일 때, 모든 정수 $a$의 값의 합을 구하시오.",
    "choices": [],
    "answer": "$-42$",
    "solution": "둘째 부등식을 풀면 $8<4x \\implies x>2$이다. 첫째 부등식을 풀면 $-3x \\ge a+1 \\implies x \\le -\\dfrac{a+1}{3}$이다. 연립부등식의 해 $2 < x \\le -\\dfrac{a+1}{3}$을 만족시키는 정수 $x$가 $2$개뿐이려면 그 정수는 $3$, $4$이어야 하므로 $$4 \\le -\\dfrac{a+1}{3} < 5$$ 각 변에 $-3$을 곱하면 $-15 < a+1 \\le -12 \\implies -16 < a \\le -13$이다. 따라서 정수 $a$는 $-15$, $-14$, $-13$이고, 그 합은 $(-15)+(-14)+(-13)=-42$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연립일차부등식 대수·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "연립일차부등식의 정수해 개수 조건에서 경계값 등호 포함 여부를 정확히 판정하는 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "x>2와 x<=-(a+1)/3의 공통범위에 정수 3, 4만 포함되도록 경계 부등식 4<=-(a+1)/3<5를 푼다.",
    "decisiveStep": "등호 포함 여부를 정확히 판별해 -16<a<=-13에서 정수 a=-15, -14, -13을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "연립일차부등식",
      "l4": "정수해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
      "templateKey": "TPL_H1_LINEAR_INEQUALITY_PARAMETER_INTEGER",
      "why": "high1.json H1-RPM-046(DIRECT_ACTIVE): 연립일차부등식/정수해"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_한영고_1학기_중간_고1_유사_Q16",
      "format": "단답형",
      "slots": {
        "given": [
          {
            "term": "연립일차부등식",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "매개변수정수합구하기",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "연립일차부등식",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "정수해2개조건",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
    "templateKey": "TPL_H1_LINEAR_INEQUALITY_PARAMETER_INTEGER"
  },
  {
    "id": 17,
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 5,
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
    "content": "$x$에 대한 이차방정식 $x^2+2(2-k)x+k^2-1=0$이 실근을 갖도록 하는 실수 $k$의 값의 범위를 구하시오.",
    "choices": [],
    "answer": "$k \\le \\dfrac{5}{4}$",
    "solution": "이차방정식이 실근을 가지려면 판별식 $D \\ge 0$이어야 하므로 $$\\dfrac{D}{4}=(2-k)^2-(k^2-1) \\ge 0$$ $$4-4k+k^2-k^2+1 \\ge 0 \\implies 5-4k \\ge 0 \\implies k \\le \\dfrac{5}{4}$$",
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
    "difficultyReason": "짝수 판별식 조건 D/4>=0을 세워 k^2이 소거된 일차부등식을 푸는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "짝수 판별식 D/4=(2-k)^2-(k^2-1)>=0을 정리해 일차부등식을 푼다.",
    "decisiveStep": "5-4k>=0에서 k<=5/4를 구한다.",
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
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_한영고_1학기_중간_고1_유사_Q17",
      "format": "단답형",
      "slots": {
        "given": [
          {
            "term": "매개변수이차방정식",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "실수범위구하기",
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
            "term": "실근조건",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
    "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE"
  },
  {
    "id": 18,
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 5,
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
      "근의 합·곱"
    ],
    "content": "실수 $a$, $b$에 대하여 삼차방정식 $x^3+ax^2+13x+b=0$의 한 근이 $2+i$이고, 나머지 두 근을 $c$, $d$라 할 때, $a+b+c+d$의 값을 구하시오. (단, $i=\\sqrt{-1}$)",
    "choices": [],
    "answer": "$-12-i$",
    "solution": "$a$, $b$가 실수이므로 한 허근이 $2+i$이면 그 켤레복소수 $2-i$도 근이다. 남은 한 실근을 $r$이라 하면 삼차방정식의 근과 계수의 관계에 의하여 $$(2+i)(2-i)+r(2+i)+r(2-i)=13 \\implies 5+4r=13 \\implies r=2$$ 따라서 나머지 두 근 $c$, $d$는 $2-i$와 $2$이므로 $c+d=4-i$이다. 또한 근과 계수의 관계에 의하여 $$a=-\\{(2+i)+(2-i)+2\\}=-6, \\quad b=-(2+i)(2-i)\\cdot 2=-5\\cdot 2=-10$$ 그러므로 $a+b+c+d=-6+(-10)+(4-i)=-12-i$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계 대수·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차방정식의 켤레근 성질과 세 근의 근과 계수의 관계를 연결해 계수와 근의 합을 구하는 3단계 문항이다.",
    "level": "상",
    "primaryMethod": "실계수 삼차방정식의 켤레근 2-i와 남은 실근 r을 설정해 x계수 13으로부터 r=2를 구한 뒤 a, b를 계산한다.",
    "decisiveStep": "(2+i)(2-i)+4r=13에서 r=2를 얻어 a=-6, b=-10, c+d=4-i를 합산한다.",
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
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_한영고_1학기_중간_고1_유사_Q18",
      "format": "단답형",
      "slots": {
        "given": [
          {
            "term": "실계수삼차방정식과한허근",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "계수와근의합구하기",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "삼차방정식의근과계수",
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
    "hold": "BINDING_GAP",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_ROOT_COEFFICIENT_RELATION_EQUATION"
  },
  {
    "id": 19,
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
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
    "content": "이차방정식 $x^2+6x+1=0$의 두 근을 $\\alpha$, $\\beta$라 할 때, $k=\\sqrt{\\alpha}-\\sqrt{\\beta}+\\dfrac{1}{\\sqrt{\\alpha}}-\\dfrac{1}{\\sqrt{\\beta}}$에 대하여 다음 물음에 답하시오. (1) $\\alpha+\\beta$와 $\\alpha\\beta$의 값을 각각 구하시오. (2) $k^2$의 값을 구하시오.",
    "choices": [],
    "answer": "(1) $\\alpha+\\beta=-6$, $\\alpha\\beta=1$ (2) $-16$",
    "solution": "(1) 근과 계수의 관계에 의하여 $\\alpha+\\beta=-6$, $\\alpha\\beta=1$이다. (2) $x^2+6x+1=0$의 판별식은 $36-4=32>0$이고 $\\alpha+\\beta=-6<0$, $\\alpha\\beta=1>0$이므로 두 근 $\\alpha$, $\\beta$는 모두 음수이다. 따라서 음수의 제곱근 성질에 의하여 $\\sqrt{\\alpha}\\sqrt{\\beta}=-\\sqrt{\\alpha\\beta}=-1$이다. 이를 이용해 $k$를 정리하면 $$k=(\\sqrt{\\alpha}-\\sqrt{\\beta})+\\dfrac{\\sqrt{\\beta}-\\sqrt{\\alpha}}{\\sqrt{\\alpha}\\sqrt{\\beta}}=(\\sqrt{\\alpha}-\\sqrt{\\beta})\\left(1-\\dfrac{1}{-1}\\right)=2(\\sqrt{\\alpha}-\\sqrt{\\beta})$$ 양변을 제곱하면 $$k^2=4(\\alpha+\\beta-2\\sqrt{\\alpha}\\sqrt{\\beta})=4\\bigl[-6-2(-1)\\bigr]=4(-4)=-16$$",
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
    "difficultyReason": "이차방정식 두 근의 부호 판별과 음수의 제곱근 곱셈 부호 규칙을 결합해 k^2을 구하는 4단계 문항이다.",
    "level": "중",
    "primaryMethod": "두 근이 모두 음수임을 확인해 sqrt(alpha)sqrt(beta)=-1을 적용한 뒤 k=2(sqrt(alpha)-sqrt(beta))로 정리해 제곱한다.",
    "decisiveStep": "alpha<0, beta<0에서 sqrt(alpha)sqrt(beta)=-sqrt(alpha*beta)=-1임을 적용해 k^2=-16을 얻는다.",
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
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "24_한영고_1학기_중간_고1_유사_Q19",
      "format": "단답형",
      "slots": {
        "given": [
          {
            "term": "두음수근이차방정식",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "제곱값구하기",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "음수의제곱근과근과계수",
            "src": "solution"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "BINDING_GAP",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE"
  },
  {
    "id": 20,
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 6,
    "questionType": "서술형",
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
    "content": "밑변 $\\overline{BC}$의 길이가 $12$, 넓이가 $48$인 삼각형 $ABC$가 있다. 점 $A$에서 직선 $BC$에 내린 수선의 발은 선분 $BC$ 위에 있다. 이 삼각형에 변 $BC$ 위에 두 꼭짓점 $P$, $S$가 있고, 변 $AB$, $AC$ 위에 각각 꼭짓점 $Q$, $R$이 있는 직사각형 $PQRS$를 내접시키려고 한다. 직사각형 $PQRS$의 넓이가 최대가 될 때의 선분 $QR$의 길이와 그때의 직사각형의 넓이를 구하는 과정을 서술하시오.",
    "choices": [],
    "answer": "$\\overline{QR}=6$, 최댓값 $24$",
    "solution": "삼각형 $ABC$의 높이를 $h$라 하면 $\\dfrac{1}{2}\\times 12\\times h=48$이므로 $h=8$이다. $\\overline{QR}=x$ ($0<x<12$), $\\overline{PQ}=y$ ($0<y<8$)라 하면 $\\triangle AQR \\sim \\triangle ABC$이므로 닮음비에 의하여 $$\\dfrac{8-y}{8}=\\dfrac{x}{12} \\implies y=8-\\dfrac{2}{3}x$$ 직사각형 $PQRS$의 넓이 $S(x)$는 $$S(x)=xy=x\\left(8-\\dfrac{2}{3}x\\right)=-\\dfrac{2}{3}x^2+8x=-\\dfrac{2}{3}(x-6)^2+24$$ $0<x<12$의 범위에서 $x=6$일 때 넓이가 최대이므로, 넓이가 최대가 될 때 $\\overline{QR}=6$이고 그때의 직사각형의 넓이는 $24$이다.",
    "questionPlan": {
      "status": "ATTACHED",
      "reason": "공식 렌더를 문제 그림에 연결."
    },
    "solutionPlan": {
      "status": "ATTACHED",
      "reason": "공식 렌더를 해설 그림에 연결."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각형 닮음에서 변 관계식을 세우고 이차함수 표준형으로 최대 넓이와 변의 길이를 구하는 3단계 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "삼각형 높이 h=8과 닮음비 (8-y)/8=x/12를 이용해 넓이 이차함수 S(x)=-2/3(x-6)^2+24의 최댓값을 구한다.",
    "decisiveStep": "닮음식 y=8-(2/3)x를 세워 표준형으로 최댓값 24와 변 길이 6을 구한다.",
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
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_한영고_1학기_중간_고1_유사_Q20",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "삼각형내접직사각형",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "도형최대넓이서술",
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
            "term": "넓이최대",
            "src": "stem"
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
    "problemPlanRef": "archive/tools/geometry-equation/production/plans/24_한영고_1학기_중간_고1_유사2/q20-problem.plan.json",
    "imageSizeOverride": "tall",
    "imageScale": 100,
    "layoutForce": "subjective-2up",
    "image": "assets/images/24_한영고_1학기_중간_고1_유사2/q20-problem.svg",
    "solutionPlanRef": "archive/tools/geometry-equation/production/plans/24_한영고_1학기_중간_고1_유사2/q20-solution.plan.json",
    "solutionImage": "assets/images/24_한영고_1학기_중간_고1_유사2/q20-solution.svg"
  },
  {
    "id": 21,
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 8,
    "questionType": "서술형",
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
    "content": "복소수 $z=\\dfrac{-1-\\sqrt{3}i}{2i}$에 대하여 자연수 $n$에 관한 식 $f(n)$을 $$f(n)=(z^3-z^{-3})+2(z^6-z^{-6})+3(z^9-z^{-9})+\\cdots+n(z^{3n}-z^{-3n})$$ 이라 할 때, 다음 물음에 답하시오. (단, $i=\\sqrt{-1}$) (1) $z^m=1$을 만족시키는 최소의 자연수 $m$의 값을 구하시오. (2) $f(k)f(k+2)=224$를 만족시키는 모든 자연수 $k$의 값의 합을 구하시오.",
    "choices": [],
    "answer": "(1) $12$ (2) $27$",
    "solution": "(1) 분모·분자에 $-i$를 곱하면 $$z=\\dfrac{(-1-\\sqrt{3}i)(-i)}{2}=\\dfrac{-\\sqrt{3}+i}{2}$$ 거듭제곱을 계산하면 $$z^2=\\dfrac{3-2\\sqrt{3}i-1}{4}=\\dfrac{1-\\sqrt{3}i}{2}$$ $$z^3=z\\cdot z^2=\\dfrac{(-\\sqrt{3}+i)(1-\\sqrt{3}i)}{4}=\\dfrac{-\\sqrt{3}+3i+i+\\sqrt{3}}{4}=i$$ 따라서 $z^6=i^2=-1$, $z^9=-i$, $z^{12}=1$이고, $z^m=1$이면 $i^m=1$이므로 $m$은 $4$의 배수이다. $z^4=\\dfrac{-1-\\sqrt3 i}{2}$, $z^8=\\dfrac{-1+\\sqrt3 i}{2}$는 모두 $1$이 아니므로 최소의 자연수 $m$은 $12$이다.\n\n\n(2) $z^3=i$, $z^{-3}=-i$이므로 $j=1, 2, 3, 4$에 대하여 $z^{3j}-z^{-3j}=i^j-(-i)^j$의 값은 차례로 $2i$, $0$, $-2i$, $0$이 주기로 반복된다. 따라서 연속한 $4$개 항 $(4t+1)$번째부터 $(4t+4)$번째까지의 합은 $$(4t+1)(2i)+(4t+3)(-2i)=-4i$$ 로 일정하다. 음이 아닌 정수 $q$에 대하여 $n$을 $4$로 나눈 나머지에 따라 $f(n)$을 구하면 다음과 같다.\n\n\n* $n=4q$: $f(4q)=-4qi$\n* $n=4q+1$: $f(4q+1)=-4qi+(4q+1)(2i)=(4q+2)i$\n* $n=4q+2$: $f(4q+2)=(4q+2)i$\n* $n=4q+3$: $f(4q+3)=(4q+2)i+(4q+3)(-2i)=(-4q-4)i$\n\n\n이제 $k$를 $4$로 나눈 나머지에 따라 $f(k)f(k+2)=224$를 풀자.\n\n\n1. $k=4q$ ($q\\ge 1$): $f(4q)f(4q+2)=(-4qi)(4q+2)i=8q(2q+1)=224 \\implies q(2q+1)=28$. $q=3$일 때 $21$, $q=4$일 때 $36$이므로 자연수 해가 없다.\n2. $k=4q+1$ ($q\\ge 0$): $f(4q+1)f(4q+3)=(4q+2)i(-4q-4)i=8(2q+1)(q+1)=224 \\implies (2q+1)(q+1)=28$. $q=3$일 때 $7\\times 4=28$이므로 $k=13$이다.\n3. $k=4q+2$ ($q\\ge 0$): $f(4q+2)f(4q+4)=(4q+2)i(-4q-4)i=8(2q+1)(q+1)=224 \\implies q=3$이므로 $k=14$이다.\n4. $k=4q+3$ ($q\\ge 0$): $f(4q+3)f(4q+5)=(-4q-4)i(4q+6)i=8(q+1)(2q+3)=224 \\implies (q+1)(2q+3)=28$. $q=2$일 때 $3\\times 7=21$, $q=3$일 때 $4\\times 9=36$이므로 자연수 해가 없다.\n\n\n따라서 조건을 만족시키는 모든 자연수 $k$는 $13$, $14$이고, 그 합은 $13+14=27$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "i의 거듭제곱 대수·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복소수 거듭제곱 주기성, 4항 묶음 급수 합, 나머지 분류 방정식 풀이를 결합한 5단계 최고난도 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "z^3=i를 구해 주기 12를 찾고, 4항 주기 합 -4i를 이용해 n mod 4별로 f(n)을 구한 뒤 f(k)f(k+2)=224를 푼다.",
    "decisiveStep": "z^3=i에서 4항 블록 합이 -4i임을 도출하고 k mod 4 4가지 경우를 모두 검증해 k=13, 14를 구한다.",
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
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "questionUid": "24_한영고_1학기_중간_고1_유사_Q21",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "복소수z와교대급수f(n)",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "주기와자연수합구하기",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "복소수의거듭제곱과급수",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "자연수조건",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
    "templateKey": "TPL_H1_COMPLEX_ROOT_OF_UNITY_PERIOD"
  }
];
