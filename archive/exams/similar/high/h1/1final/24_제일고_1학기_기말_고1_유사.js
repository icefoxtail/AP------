window.examTitle = "24_제일고_1학기_기말_고1_유사";
window.examDisplayTitle = "24_제일고_1학기_기말_고1_유사";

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
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-DISCRIMINANT",
    "conceptClusterKey": "H15-SA-05-QUADRATIC_SOLVING",
    "category": "이차방정식과 이차함수 > 이차함수의 그래프와 x축의 위치 관계",
    "tags": [
      "방정식과 부등식",
      "이차방정식과 이차함수",
      "이차함수의 그래프와 x축의 위치 관계",
      "포물선이 x축에 접할 조건"
    ],
    "content": "이차함수 $y=x^2-6x+k$의 그래프가 $x$축에 접할 때, 실수 $k$의 값은? [4.0점]",
    "choices": [
      "$8$",
      "$9$",
      "$10$",
      "$11$",
      "$12$"
    ],
    "answer": "②",
    "solution": "이차방정식 $x^2-6x+k=0$이 중근을 가져야 하므로 $\\dfrac{D}{4}=(-3)^2-k=9-k=0$이다. 따라서 $k=9$이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수의 그래프와 x축의 위치 관계 대수·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수적 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "판별식 $D=0$을 한 번 적용해 상수를 구하는 1단계 문항이다.",
    "level": "하",
    "primaryMethod": "이차함수 그래프가 $x$축에 접할 조건을 판별식 $D=0$으로 세워 푼다.",
    "decisiveStep": "$\\frac{D}{4}=9-k=0$에서 $k=9$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "이차함수의 그래프와 x축의 위치 관계",
      "l4": "포물선이 x축에 접할 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_PARABOLA_TANGENT_X_AXIS",
      "templateKey": "TPL_H1_DISCR_ZERO_PARAM",
      "why": "high1.json(2015 수학(상) 이차방정식과 이차함수) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_제일고_1학기_기말_고1_유사_Q01",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "\\dfrac{D}{4}=(-3)^2-k=9-k=0",
            "evidenceType": "IMPLIED",
            "justification": "이차방정식 판별식 적용"
          }
        ],
        "goal": [
          {
            "term": "이차방정식",
            "src": "solution",
            "quote": "x^2-6x+k=0"
          }
        ],
        "method": [
          {
            "term": "중근",
            "src": "solution",
            "quote": "중근을 가져야",
            "evidenceType": "NAMED",
            "justification": "중근 조건 D=0 풀이"
          }
        ],
        "condition": [
          {
            "term": "계수",
            "src": "solution",
            "quote": "(-3)^2-k"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
    "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE",
    "rpmPrimaryRecordId": "H1-RPM-028",
    "subUnit": "판별식과 근의 조건",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "이차방정식",
    "standardUnitOrder": 5
  },
  {
    "id": 2,
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "이차방정식과 이차함수 > 이차함수의 그래프와 직선의 위치 관계",
    "tags": [
      "방정식과 부등식",
      "이차방정식과 이차함수",
      "이차함수의 그래프와 직선의 위치 관계",
      "포물선과 직선이 접할 조건"
    ],
    "content": "이차함수 $y=x^2-3x+8$의 그래프와 직선 $y=-x+k$가 한 점에서 만날 때, 실수 $k$의 값은? [4.1점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "④",
    "solution": "두 식을 연립하면 $x^2-3x+8=-x+k$, 즉 $x^2-2x+8-k=0$이다. 한 점에서 만나므로 $\\dfrac{D}{4}=(-1)^2-(8-k)=k-7=0$이다. 따라서 $k=7$이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수의 그래프와 직선의 위치 관계 대수·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수적 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "연립 후 판별식 $D=0$을 적용해 $k$를 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "포물선과 직선 식을 연립해 얻은 이차방정식의 판별식 $D=0$을 푼다.",
    "decisiveStep": "$x^2-2x+8-k=0$에서 $\\frac{D}{4}=k-7=0$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "이차함수의 그래프와 직선의 위치 관계",
      "l4": "포물선과 직선이 접할 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_PARABOLA_LINE_TANGENT",
      "templateKey": "TPL_H1_EQUATE_THEN_DISCR0",
      "why": "high1.json(2015 수학(상) 이차방정식과 이차함수) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_제일고_1학기_기말_고1_유사_Q02",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "연립방정식",
            "src": "solution",
            "quote": "두 식을 연립하면"
          }
        ],
        "goal": [
          {
            "term": "이차방정식",
            "src": "solution",
            "quote": "x^2-2x+8-k=0"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "\\dfrac{D}{4}=(-1)^2-(8-k)=k-7=0",
            "evidenceType": "IMPLIED",
            "justification": "접선 판별식 D=0"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "8-k"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
    "rpmPrimaryRecordId": "H1-RPM-036",
    "subUnit": "이차방정식과 이차함수의 관계",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "이차방정식",
    "standardUnitOrder": 5
  },
  {
    "id": 3,
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-06",
    "subUnitKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "conceptClusterKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "category": "이차방정식 > 이차방정식의 근과 계수의 관계",
    "tags": [
      "방정식과 부등식",
      "이차방정식",
      "이차방정식의 근과 계수의 관계",
      "근과 계수의 관계를 이용한 식의 값"
    ],
    "content": "$x^2+5x+9=(x-\\alpha)(x-\\beta)$일 때, $\\alpha^2+\\beta^2$의 값은? [4.2점]",
    "choices": [
      "$11$",
      "$10$",
      "$9$",
      "$8$",
      "$7$"
    ],
    "answer": "⑤",
    "solution": "$(x-\\alpha)(x-\\beta)=x^2-(\\alpha+\\beta)x+\\alpha\\beta$와 계수를 비교하면 $\\alpha+\\beta=-5, \\alpha\\beta=9$이다. 따라서 $\\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta=(-5)^2-2\\times 9=25-18=7$이다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식의 근과 계수의 관계 대수·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수적 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합·곱을 읽어 기본 곱셈공식 변형에 바로 대입하는 문항이다.",
    "level": "중",
    "primaryMethod": "인수정리 전개식과 계수비교로 합과 곱을 구한 뒤 대칭식 변형으로 제곱합을 계산한다.",
    "decisiveStep": "$\\alpha+\\beta=-5, \\alpha\\beta=9$를 $(\\alpha+\\beta)^2-2\\alpha\\beta$에 대입해 $7$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 근과 계수의 관계",
      "l4": "근과 계수의 관계를 이용한 식의 값"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFF_SQ_SUM",
      "templateKey": "TPL_H1_VIETA_SYM_SUM_SQ",
      "why": "high1.json(2015 수학(상) 근과 계수의 관계) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_제일고_1학기_기말_고1_유사_Q03",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "대칭식",
            "src": "solution",
            "quote": "(\\alpha+\\beta)^2-2\\alpha\\beta"
          }
        ],
        "goal": [
          {
            "term": "제곱합",
            "src": "stem",
            "quote": "\\alpha^2+\\beta^2"
          }
        ],
        "method": [
          {
            "term": "계수비교",
            "src": "solution",
            "quote": "계수를 비교하면",
            "evidenceType": "NAMED",
            "justification": "전개식 계수비교"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "\\alpha+\\beta=-5"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE",
    "rpmPrimaryRecordId": "H1-RPM-029",
    "subUnit": "근과 계수의 관계",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "이차방정식의 근과 계수",
    "standardUnitOrder": 6
  },
  {
    "id": 4,
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-HIGHER_EQUATION",
    "conceptClusterKey": "H15-SA-07-HIGHER_EQUATION",
    "category": "여러 가지 방정식 > 삼차방정식의 근과 계수의 관계",
    "tags": [
      "방정식과 부등식",
      "여러 가지 방정식",
      "삼차방정식의 근과 계수의 관계",
      "삼차방정식의 켤레근"
    ],
    "content": "삼차방정식 $x^3+ax^2+bx-10=0$의 한 근이 $1+2i$일 때, $a+b$의 값은? (단, $a, b$는 실수) [4.4점]",
    "choices": [
      "$5$",
      "$4$",
      "$3$",
      "$2$",
      "$1$"
    ],
    "answer": "①",
    "solution": "계수가 모두 실수이므로 $1+2i$가 근이면 켤레복소수 $1-2i$도 근이다. 나머지 한 실근을 $t$라 하자. 세 근의 곱이 $(1+2i)(1-2i)t=5t=10$이므로 $t=2$이다. 세 근의 합은 $(1+2i)+(1-2i)+2=4=-a$이므로 $a=-4$이다. 두 근씩 곱한 합은 $(1+2i)(1-2i)+2(1+2i)+2(1-2i)=5+4=9=b$이다. 따라서 $a+b=-4+9=5$이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차방정식의 근과 계수의 관계 대수·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수적 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "켤레근 설정 후 세 근의 곱·합·쌍곱을 순차 적용하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "실수계수 삼차방정식의 켤레근 성질과 근과 계수의 관계를 결합해 $a, b$를 구한다.",
    "decisiveStep": "$(1+2i)(1-2i)t=10$에서 실근 $t=2$를 찾고 합·곱으로 $a=-4, b=9$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차방정식의 근과 계수의 관계",
      "l4": "삼차방정식의 켤레근"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_CUBIC_CONJUGATE_ROOT_COEFF",
      "templateKey": "TPL_H1_COMPLEX_PAIR_PLUS_REAL_VIETA",
      "why": "high1.json(2015 수학(상) 여러 가지 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_제일고_1학기_기말_고1_유사_Q04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "삼차방정식",
            "src": "stem",
            "quote": "삼차방정식"
          }
        ],
        "goal": [
          {
            "term": "복소수",
            "src": "solution",
            "quote": "1-2i"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "세 근의 곱이",
            "evidenceType": "IMPLIED",
            "justification": "삼차방정식 근과 계수의 관계 적용"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "4=-a"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
    "templateKey": "TPL_H1_COMPLEX_CONJUGATE_ROOT_EQUATION",
    "rpmPrimaryRecordId": "H1-RPM-039",
    "subUnit": "고차방정식의 풀이",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "여러 가지 방정식",
    "standardUnitOrder": 7
  },
  {
    "id": 5,
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-HIGHER_EQUATION",
    "conceptClusterKey": "H15-SA-07-HIGHER_EQUATION",
    "category": "여러 가지 방정식 > 삼차방정식과 사차방정식",
    "tags": [
      "방정식과 부등식",
      "여러 가지 방정식",
      "삼차방정식과 사차방정식",
      "고차방정식의 허근"
    ],
    "content": "사차방정식 $x^4-6x^3+11x^2+2x-16=0$의 두 허근을 $\\alpha, \\beta$라 할 때, $\\alpha+\\beta$의 값은? [4.4점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "④",
    "solution": "$x=-1$과 $x=2$를 대입하면 모두 $0$이 되므로 조립제법으로 인수분해하면 $x^4-6x^3+11x^2+2x-16=(x+1)(x-2)(x^2-5x+8)=0$이다. $x^2-5x+8=0$의 판별식은 $D=(-5)^2-4\\times 8=-7<0$이므로 두 허근 $\\alpha, \\beta$는 이 이차방정식의 근이다. 근과 계수의 관계에 의해 $\\alpha+\\beta=5$이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차방정식과 사차방정식 대수·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수적 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 일차인수를 찾아 조립제법 후 이차식의 근과 계수의 관계를 적용하는 문항이다.",
    "level": "중",
    "primaryMethod": "인수정리로 사차식을 인수분해한 뒤 판별식 $D<0$인 이차인수에서 두 허근의 합을 읽는다.",
    "decisiveStep": "$(x+1)(x-2)(x^2-5x+8)=0$에서 허근을 갖는 $x^2-5x+8=0$의 두 근의 합 $5$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차방정식과 사차방정식",
      "l4": "고차방정식의 허근"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUARTIC_IMAG_ROOTS_SUM",
      "templateKey": "TPL_H1_FACTOR_2LIN_1QUAD_D_LT0",
      "why": "high1.json(2015 수학(상) 여러 가지 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_제일고_1학기_기말_고1_유사_Q05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "허근",
            "src": "stem",
            "quote": "두 허근을 $\\alpha, \\beta$"
          }
        ],
        "goal": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "D=(-5)^2-4\\times 8=-7<0"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "인수분해하면",
            "evidenceType": "NAMED",
            "justification": "인수정리·조립제법 인수분해"
          }
        ],
        "condition": [
          {
            "term": "합",
            "src": "solution",
            "quote": "\\alpha+\\beta=5"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
    "templateKey": "TPL_H1_HIGHER_FACTOR_ROOT",
    "rpmPrimaryRecordId": "H1-RPM-039",
    "subUnit": "고차방정식의 풀이",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "여러 가지 방정식",
    "standardUnitOrder": 7
  },
  {
    "id": 6,
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-03",
    "subUnitKey": "H15-SA-03-FACTORIZATION",
    "conceptClusterKey": "H15-SA-07-EQUATION_APPLICATION",
    "category": "여러 가지 방정식 > 부정방정식",
    "tags": [
      "방정식과 부등식",
      "여러 가지 방정식",
      "부정방정식",
      "자연수 조건의 부정방정식"
    ],
    "content": "방정식 $xy-2x-3y+3=0$을 만족시키는 자연수 $x, y$에 대하여 $x+y$의 값은? [4.5점]",
    "choices": [
      "$8$",
      "$9$",
      "$10$",
      "$11$",
      "$12$"
    ],
    "answer": "②",
    "solution": "$x(y-2)-3(y-2)-3=0 \\implies (x-3)(y-2)=3$이다. $x, y$가 자연수이므로 $x-3\\ge -2, y-2\\ge -1$인 정수이고 곱이 $3$이 되는 순서쌍은 $(x-3, y-2)=(1,3)$ 또는 $(3,1)$이다. 따라서 $(x,y)=(4,5)$ 또는 $(6,3)$이며 두 경우 모두 $x+y=9$이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "부정방정식 대수·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수적 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "강제 인수분해 변형과 자연수 범위 약수 필터링이 필요한 표준 부정방정식 문항이다.",
    "level": "중",
    "primaryMethod": "부정방정식을 $(x-3)(y-2)=3$ 꼴로 변형한 뒤 자연수 조건으로 약수 쌍을 찾는다.",
    "decisiveStep": "$(x-3)(y-2)=3$과 자연수 조건에서 $(4,5), (6,3)$을 찾아 합 $9$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "부정방정식",
      "l4": "자연수 조건의 부정방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_DIOPHANTINE_FACTOR_NAT_SUM",
      "templateKey": "TPL_H1_XY_AX_BY_CONST_DIVISOR",
      "why": "high1.json(2015 수학(상) 여러 가지 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "24_제일고_1학기_기말_고1_유사_Q06",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "자연수 $x, y$"
          }
        ],
        "goal": [
          {
            "term": "정수",
            "src": "solution",
            "quote": "정수이고"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "(x-3)(y-2)=3",
            "evidenceType": "IMPLIED",
            "justification": "부정방정식 강제 인수분해"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "x-3\\ge -2, y-2\\ge -1"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_APPLICATION",
    "rpmPrimaryRecordId": "H1-RPM-020",
    "subUnit": "인수분해",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "인수분해",
    "standardUnitOrder": 3
  },
  {
    "id": 7,
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H15-SA-04-COMPLEX_OPERATION",
    "category": "복소수 > 허근의 성질",
    "tags": [
      "방정식과 부등식",
      "복소수",
      "허근의 성질",
      "x^2-x+1=0의 허근과 켤레복소수"
    ],
    "content": "이차방정식 $x^2-x+1=0$의 한 근을 $\\omega$라 할 때, $\\omega^6-\\omega^2+3\\omega-\\overline{\\omega}^3-2\\overline{\\omega}^4$의 값은? [4.6점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "③",
    "solution": "$\\omega^2-\\omega+1=0$에서 $\\omega^2=\\omega-1$, $\\omega^3=-1, \\omega^6=1$이고 켤레복소수 $\\overline{\\omega}$도 같은 방정식의 근이므로 $\\overline{\\omega}^3=-1, \\overline{\\omega}^4=-\\overline{\\omega}$이며 $\\omega+\\overline{\\omega}=1$이다. 따라서 $\\omega^6-\\omega^2+3\\omega-\\overline{\\omega}^3-2\\overline{\\omega}^4=1-(\\omega-1)+3\\omega-(-1)-2(-\\overline{\\omega})=3+2(\\omega+\\overline{\\omega})=3+2(1)=5$이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "허근의 성질 대수·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수적 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "거듭제곱 차수 축소와 켤레근 합 성질을 동시에 적용하는 3단계 문항이다.",
    "level": "상",
    "primaryMethod": "$\\omega^3=-1, \\omega^2=\\omega-1$ 및 켤레근 성질 $\\omega+\\overline{\\omega}=1$로 고차항을 1차로 낮춘다.",
    "decisiveStep": "$3+2(\\omega+\\overline{\\omega})=3+2=5$를 도출한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "허근의 성질",
      "l4": "x^2-x+1=0의 허근과 켤레복소수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_OMEGA_CONJ_POWER_REDUCE",
      "templateKey": "TPL_H1_X2_X_1_CUBE_MINUS1",
      "why": "high1.json(2015 수학(상) 복소수) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_제일고_1학기_기말_고1_유사_Q07",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "복소수",
            "src": "solution",
            "quote": "켤레복소수"
          }
        ],
        "goal": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "\\omega+\\overline{\\omega}=1"
          }
        ],
        "method": [
          {
            "term": "거듭제곱",
            "src": "solution",
            "quote": "\\omega^3=-1, \\omega^6=1",
            "evidenceType": "IMPLIED",
            "justification": "세제곱 -1 순환 차수 축소"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "-(\\omega-1)"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
    "templateKey": "TPL_H1_COMPLEX_ROOT_OF_UNITY_PERIOD",
    "rpmPrimaryRecordId": "H1-RPM-025",
    "subUnit": "복소수의 계산",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "복소수",
    "standardUnitOrder": 4
  },
  {
    "id": 8,
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-SUBSTITUTION_SYSTEM",
    "conceptClusterKey": "H15-SA-07-SUBSTITUTION_SYSTEM",
    "category": "여러 가지 방정식 > 연립이차방정식",
    "tags": [
      "방정식과 부등식",
      "여러 가지 방정식",
      "연립이차방정식",
      "대칭식 연립이차방정식과 실근 조건"
    ],
    "content": "연립방정식 $\\begin{cases}xy+x+y=11\\\\ x^2+y^2=26\\end{cases}$의 실근 $x=\\alpha, y=\\beta$에 대하여 $|\\alpha-\\beta|$의 값은? [4.7점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "④",
    "solution": "$x+y=a, xy=b$라 하면 $a+b=11$이고 $a^2-2b=26$이다. $b=11-a$를 대입하면 $a^2-2(11-a)=26 \\implies a^2+2a-48=(a+8)(a-6)=0$이다. $a=-8, b=19$이면 $t^2+8t+19=0$의 판별식이 $64-76<0$으로 실근이 아니다. $a=6, b=5$이면 $t^2-6t+5=0$에서 $t=1, 5$이므로 $|\\alpha-\\beta|=|1-5|=4$이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연립이차방정식 대수·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수적 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합·곱 치환 후 이차방정식 판별식으로 허근 쌍을 걸러내는 3단계 문항이다.",
    "level": "상",
    "primaryMethod": "$x+y=a, xy=b$로 치환해 연립방정식을 푼 뒤 실근 판별식으로 유효한 해만 선택한다.",
    "decisiveStep": "$a=-8, b=19$는 허근임을 제외하고 $a=6, b=5$에서 두 실근 $1, 5$의 차 $4$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "연립이차방정식",
      "l4": "대칭식 연립이차방정식과 실근 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_SYMMETRIC_SYSTEM_REAL_DIFF",
      "templateKey": "TPL_H1_SUM_PROD_SUBST_DISCR_GE0",
      "why": "high1.json(2015 수학(상) 연립이차방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "24_제일고_1학기_기말_고1_유사_Q08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "대칭식",
            "src": "solution",
            "quote": "x+y=a, xy=b"
          }
        ],
        "goal": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "실근 $x=\\alpha, y=\\beta$"
          }
        ],
        "method": [
          {
            "term": "치환",
            "src": "solution",
            "quote": "b=11-a$를 대입",
            "evidenceType": "IMPLIED",
            "justification": "대칭식 합·곱 치환 소거"
          }
        ],
        "condition": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식이 $64-76<0$"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_H1_SYSTEM_EQUATION",
    "templateKey": "TPL_H1_SYSTEM_DIRECT",
    "rpmPrimaryRecordId": "H1-RPM-042",
    "subUnit": "치환과 연립방정식",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "여러 가지 방정식",
    "standardUnitOrder": 7
  },
  {
    "id": 9,
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-HIGHER_EQUATION",
    "conceptClusterKey": "H15-SA-07-HIGHER_EQUATION",
    "category": "여러 가지 방정식 > 삼차방정식과 사차방정식",
    "tags": [
      "방정식과 부등식",
      "여러 가지 방정식",
      "삼차방정식과 사차방정식",
      "사차방정식이 중근을 가질 조건"
    ],
    "content": "사차방정식 $x^4-6x^3-(k-5)x^2+(2k+12)x+3k=0$이 중근을 갖도록 하는 실수 $k$의 값들의 합은? [4.8점]",
    "choices": [
      "$-4$",
      "$-3$",
      "$-2$",
      "$-1$",
      "$0$"
    ],
    "answer": "③",
    "solution": "$k$에 대해 정리하면 $(x^4-6x^3+5x^2+12x)+k(-x^2+2x+3)=0$이다. $x^4-6x^3+5x^2+12x=x(x-3)(x+1)(x-4)$이고 $-x^2+2x+3=-(x-3)(x+1)$이므로 $(x-3)(x+1){x(x-4)-k}=(x-3)(x+1)(x^2-4x-k)=0$이다. 중근을 갖는 경우는: (i) $x^2-4x-k=0$이 $x=3$을 근으로 가질 때: $9-12-k=0 \\implies k=-3$ (ii) $x^2-4x-k=0$이 $x=-1$을 근으로 가질 때: $1+4-k=0 \\implies k=5$ (iii) $x^2-4x-k=0$이 중근을 가질 때: $\\dfrac{D}{4}=4+k=0 \\implies k=-4$ 따라서 모든 $k$의 값의 합은 $-3+5+(-4)=-2$이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차방정식과 사차방정식 대수·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수적 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "파라미터 기준 공통인수 추출과 3가지 중근 케이스 분기가 필요한 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "$k$에 대한 내림차순으로 공통인수를 묶어 인수분해한 뒤 3가지 중근 발생 조건을 조사한다.",
    "decisiveStep": "$(x-3)(x+1)(x^2-4x-k)=0$에서 $x=3, x=-1$ 대입과 $\\frac{D}{4}=0$으로 $k=-3, 5, -4$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차방정식과 사차방정식",
      "l4": "사차방정식이 중근을 가질 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUARTIC_DOUBLE_ROOT_PARAM_SUM",
      "templateKey": "TPL_H1_FACTOR_PARAM_3CASES_SUM",
      "why": "high1.json(2015 수학(상) 여러 가지 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "24_제일고_1학기_기말_고1_유사_Q09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "중근",
            "src": "stem",
            "quote": "중근을 갖도록"
          }
        ],
        "goal": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "중근을 갖는 경우는"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "(x-3)(x+1)(x^2-4x-k)=0",
            "evidenceType": "IMPLIED",
            "justification": "k 기준 공통인수 인수분해"
          }
        ],
        "condition": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "\\dfrac{D}{4}=4+k=0"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
    "templateKey": "TPL_H1_HIGHER_DEGREE_EQUATION_ROOT",
    "rpmPrimaryRecordId": "H1-RPM-043",
    "subUnit": "고차방정식의 풀이",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "여러 가지 방정식",
    "standardUnitOrder": 7
  },
  {
    "id": 10,
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-CIRCLE_EQUATION",
    "conceptClusterKey": "H15-SA-11-CIRCLE_EQUATION",
    "category": "원의 방정식 > 원의 방정식",
    "tags": [
      "도형의 방정식",
      "원의 방정식",
      "일반형에서 중심과 반지름"
    ],
    "content": "원 $x^2+y^2-6x+4y+4=0$의 중심의 좌표가 $(a,b)$이고 반지름이 $c$일 때, $a+b+c$의 값은? [4.1점]",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "⑤",
    "solution": "$x^2-6x+y^2+4y+4=0$을 완전제곱식으로 정리하면 $(x-3)^2+(y+2)^2=9$이다. 중심은 $(3,-2)$, 반지름은 $3$이므로 $a=3, b=-2, c=3$이고 $a+b+c=3-2+3=4$이다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원의 방정식 대수·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수적 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일반형을 표준형으로 고쳐 중심과 반지름을 읽어 더하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "원의 일반형을 완전제곱식 표준형으로 변형해 중심 좌표와 반지름을 읽는다.",
    "decisiveStep": "$(x-3)^2+(y+2)^2=9$에서 $a=3, b=-2, c=3$을 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 방정식",
      "l4": "일반형에서 중심과 반지름"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_CIRCLE_GEN_TO_STD_SUM",
      "templateKey": "TPL_H1_COMPLETE_SQ_CENTER_RAD",
      "why": "high1.json(2015 수학(상) 원의 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_제일고_1학기_기말_고1_유사_Q10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "원의방정식",
            "src": "stem",
            "quote": "원 $x^2+y^2-6x+4y+4=0$"
          }
        ],
        "goal": [
          {
            "term": "반지름",
            "src": "stem",
            "quote": "반지름이 $c$"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "완전제곱식으로 정리하면",
            "evidenceType": "NAMED",
            "justification": "표준형 완전제곱 변형"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "a=3, b=-2"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_CIRCLE_EQUATION",
    "templateKey": "TM_CIRCLE_CENTER_RADIUS",
    "rpmPrimaryRecordId": "H1-RPM-067",
    "subUnit": "원의 방정식",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "원의 방정식",
    "standardUnitOrder": 11
  },
  {
    "id": 11,
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-TRANSLATION",
    "conceptClusterKey": "H15-SA-12-TRANSLATION",
    "category": "도형의 이동 > 평행이동",
    "tags": [
      "도형의 방정식",
      "도형의 이동",
      "평행이동",
      "점의 평행이동 역추적"
    ],
    "content": "평행이동 $(x,y)\\to(x+4, y-3)$에 의하여 점 $(2,5)$로 옮겨지는 점의 좌표는? [4.2점]",
    "choices": [
      "$(6,2)$",
      "$(-2,8)$",
      "$(2,8)$",
      "$(-2,2)$",
      "$(6,8)$"
    ],
    "answer": "②",
    "solution": "이동 전 점의 좌표를 $(x,y)$라 하면 $x+4=2, y-3=5$이므로 $x=-2, y=8$이다. 따라서 이동 전 점의 좌표는 $(-2,8)$이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "평행이동 대수·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수적 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점의 평행이동 규칙을 역산하는 1단계 문항이다.",
    "level": "하",
    "primaryMethod": "평행이동 후 좌표를 이용해 이동 전 좌표를 역산한다.",
    "decisiveStep": "$x+4=2, y-3=5$를 풀어 $(-2,8)$을 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "도형의 이동",
      "l3": "평행이동",
      "l4": "점의 평행이동 역추적"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POINT_TRANSLATE_PREIMAGE",
      "templateKey": "TPL_H1_SOLVE_PREIMAGE_XY",
      "why": "high1.json(2015 수학(상) 도형의 이동) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_제일고_1학기_기말_고1_유사_Q11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "평행이동",
            "src": "stem",
            "quote": "평행이동"
          }
        ],
        "goal": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "(-2,8)"
          }
        ],
        "method": [
          {
            "term": "이항",
            "src": "solution",
            "quote": "x+4=2, y-3=5",
            "evidenceType": "IMPLIED",
            "justification": "이동 후 좌표 역산 방정식"
          }
        ],
        "condition": [
          {
            "term": "조건",
            "src": "stem",
            "quote": "옮겨지는 점"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_MOVE_POINT_TRANSLATION",
    "templateKey": "TT_POINT_TRANSLATION_INVERSE",
    "rpmPrimaryRecordId": "H1-RPM-074",
    "subUnit": "평행이동",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "도형의 이동",
    "standardUnitOrder": 12
  },
  {
    "id": 12,
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-INTERSECTION",
    "conceptClusterKey": "H15-SA-11-INTERSECTION",
    "category": "원의 방정식 > 두 원의 위치 관계",
    "tags": [
      "도형의 방정식",
      "원의 방정식",
      "두 원의 위치 관계",
      "두 원의 교점을 지나는 원"
    ],
    "content": "두 원 $x^2+y^2-2x-4y-11=0$, $x^2+y^2+6x+8y-11=0$의 교점과 점 $(1,2)$를 지나는 원의 넓이는? [4.3점]",
    "choices": [
      "$9\\pi$",
      "$10\\pi$",
      "$11\\pi$",
      "$12\\pi$",
      "$13\\pi$"
    ],
    "answer": "⑤",
    "solution": "두 원의 교점을 지나는 원의 방정식을 $(x^2+y^2-2x-4y-11)+t(x^2+y^2+6x+8y-11)=0$이라 하자. 점 $(1,2)$를 대입하면 $(1+4-2-8-11)+t(1+4+6+16-11)=0 \\implies -16+16t=0 \\implies t=1$이다. $t=1$을 대입해 정리하면 $2x^2+2y^2+4x+4y-22=0 \\implies x^2+y^2+2x+2y-11=0$이므로 $(x+1)^2+(y+1)^2=13$이다. 따라서 반지름의 제곱이 $13$이므로 원의 넓이는 $13\\pi$이다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 원의 위치 관계 대수·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수적 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 원의 교점을 지나는 원의 방정식 공식에 대입 후 표준형으로 넓이를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "두 원의 교점을 지나는 원다발 $F_1+tF_2=0$에 지나는 점을 대입해 $t$를 구하고 넓이를 계산한다.",
    "decisiveStep": "$-16+16t=0$에서 $t=1$을 구해 $(x+1)^2+(y+1)^2=13$의 넓이 $13\\pi$를 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "두 원의 위치 관계",
      "l4": "두 원의 교점을 지나는 원"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_CIRCLE_PENCIL_AREA",
      "templateKey": "TPL_H1_F1_PLUS_TF2_POINT_AREA",
      "why": "high1.json(2015 수학(상) 원의 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_제일고_1학기_기말_고1_유사_Q12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "원의방정식",
            "src": "solution",
            "quote": "원의 방정식"
          }
        ],
        "goal": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "원의 넓이"
          }
        ],
        "method": [
          {
            "term": "대입",
            "src": "solution",
            "quote": "점 $(1,2)$를 대입",
            "evidenceType": "NAMED",
            "justification": "원다발에 지나는 점 대입"
          }
        ],
        "condition": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "(x+1)^2+(y+1)^2=13"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_TWO_CIRCLES",
    "templateKey": "TM_TWO_CIRCLES_THROUGH_INTERSECTIONS",
    "rpmPrimaryRecordId": "H1-RPM-073",
    "subUnit": "원과 직선·원의 교점",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "원의 방정식",
    "standardUnitOrder": 11
  },
  {
    "id": 13,
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-TANGENT",
    "conceptClusterKey": "H15-SA-11-TANGENT",
    "category": "원의 방정식 > 원의 접선의 방정식",
    "tags": [
      "도형의 방정식",
      "원의 방정식",
      "원의 접선의 방정식",
      "원 밖의 점에서 그은 접선의 기울기 합"
    ],
    "content": "점 $(2,-5)$를 지나는 직선이 중심이 $(4,1)$이고 점 $(1,2)$를 지나는 원에 접할 때, 접선의 기울기의 합은? [4.4점]",
    "choices": [
      "$-4$",
      "$-2$",
      "$0$",
      "$2$",
      "$4$"
    ],
    "answer": "①",
    "solution": "원의 반지름은 $r=\\sqrt{(1-4)^2+(2-1)^2}=\\sqrt{10}$이다. 점 $(2,-5)$를 지나는 직선 $y+5=m(x-2)$, 즉 $mx-y-2m-5=0$이 원에 접하려면 중심 $(4,1)$까지의 거리가 $\\sqrt{10}$이어야 한다. $\\dfrac{|4m-1-2m-5|}{\\sqrt{m^2+1}}=\\sqrt{10} \\implies (2m-6)^2=10(m^2+1) \\implies 6m^2+24m-26=0 \\implies 3m^2+12m-13=0$이다. 근과 계수의 관계에 의해 두 접선의 기울기의 합은 $-\\dfrac{12}{3}=-4$이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원의 접선의 방정식 대수·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수적 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반지름 산출, 접선 거리 방정식, 근과 계수의 관계를 연결하는 3단계 문항이다.",
    "level": "상",
    "primaryMethod": "중심과 원 위 점으로 반지름을 구한 뒤 중심-접선 거리=반지름 식에서 기울기 합을 구한다.",
    "decisiveStep": "$3m^2+12m-13=0$에서 근과 계수의 관계로 합 $-4$를 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 접선의 방정식",
      "l4": "원 밖의 점에서 그은 접선의 기울기 합"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_EXT_TANGENT_SLOPE_SUM",
      "templateKey": "TPL_H1_RAD_FROM_PT_THEN_VIETA_SUM",
      "why": "high1.json(2015 수학(상) 원과 접선) 기준 후보 매핑"
    },
    "crossConceptKeys": [
      "CC_POINT_LINE_DISTANCE",
      "CC_VIETAS_FORMULAS"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_제일고_1학기_기말_고1_유사_Q13",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "접선",
            "src": "stem",
            "quote": "접할 때"
          }
        ],
        "goal": [
          {
            "term": "점과직선사이의거리",
            "src": "solution",
            "quote": "중심 $(4,1)$까지의 거리"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계",
            "evidenceType": "NAMED",
            "justification": "기울기 이차방정식 근과 계수의 관계"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "-\\dfrac{12}{3}=-4"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_TWO_SLOPES",
    "subUnit": "원과 접선",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "원의 방정식",
    "standardUnitOrder": 11
  },
  {
    "id": 14,
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-REFLECTION",
    "conceptClusterKey": "H15-SA-10-LINE_EQUATION",
    "category": "직선의 방정식 > 직선의 대칭이동",
    "tags": [
      "도형의 방정식",
      "직선의 방정식",
      "직선의 대칭이동",
      "네 직선으로 둘러싸인 마름모의 넓이"
    ],
    "content": "직선 $4x-3y+12=0$과 이 직선을 $x$축, $y$축, 원점에 대하여 각각 대칭이동한 직선들로 둘러싸인 도형의 넓이는? [4.5점]",
    "choices": [
      "$12$",
      "$18$",
      "$24$",
      "$30$",
      "$48$"
    ],
    "answer": "③",
    "solution": "주어진 직선 $4x-3y=-12$를 $x$축, $y$축, 원점에 대하여 대칭이동한 직선은 각각 $4x+3y=-12$, $4x+3y=12$, $4x-3y=12$이다. 네 직선으로 둘러싸인 도형은 네 꼭짓점이 $(\\pm 3, 0), (0, \\pm 4)$인 마름모이다. 두 대각선의 길이가 각각 $6, 8$이므로 넓이는 $\\dfrac{1}{2}\\times 6\\times 8=24$이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "직선 4x-3y+12=0과 x축, y축, 원점 대칭이동 직선들로 둘러싸인 마름모꼴 도형의 좌표평면 그림이 필요하다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q14"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 기하적 위치 관계 및 보조요소 설명은 발문 도형과 연동된다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q14"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대칭이동으로 만든 마름모의 절편을 구해 넓이를 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "세 가지 대칭이동으로 얻은 네 직선의 $x, y$절편으로 마름모의 두 대각선 길이를 구한다.",
    "decisiveStep": "꼭짓점 $(\\pm 3,0), (0,\\pm 4)$인 마름모의 넓이 $\\frac{1}{2}\\times 6\\times 8=24$를 계산한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "직선의 대칭이동",
      "l4": "네 직선으로 둘러싸인 마름모의 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_4LINES_SYMMETRY_RHOMBUS_AREA",
      "templateKey": "TPL_H1_AX_BY_C_RHOMBUS_DIAG",
      "why": "high1.json(2015 수학(상) 직선·도형의 이동) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_제일고_1학기_기말_고1_유사_Q14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "대칭이동",
            "src": "stem",
            "quote": "대칭이동"
          }
        ],
        "goal": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "도형의 넓이"
          }
        ],
        "method": [
          {
            "term": "절편",
            "src": "solution",
            "quote": "(\\pm 3, 0), (0, \\pm 4)",
            "evidenceType": "IMPLIED",
            "justification": "대칭 직선들의 좌표축 절편 산출"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "4x+3y=-12"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_MOVE_LINE_REFLECTION",
    "templateKey": "TT_LINE_REFLECTION_EQUATION",
    "rpmPrimaryRecordId": "H1-RPM-076",
    "subUnit": "대칭이동",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "도형의 이동",
    "standardUnitOrder": 12
  },
  {
    "id": 15,
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-INTERSECTION",
    "conceptClusterKey": "H15-SA-11-INTERSECTION",
    "category": "원의 방정식 > 원과 직선의 위치 관계",
    "tags": [
      "도형의 방정식",
      "원의 방정식",
      "원과 직선의 위치 관계",
      "평행이동한 직선이 두 원과 모두 만날 조건"
    ],
    "content": "직선 $y=2x$를 $x$축의 방향으로 $m$만큼 평행이동하여 두 원 $x^2+y^2-6x-2y+6=0$, $x^2+y^2-12x-4y+36=0$과 모두 만나도록 하는 실수 $m$의 값의 범위가 $a\\le m\\le b$일 때, $a+b$의 값은? [4.6점]",
    "choices": [
      "$6$",
      "$\\dfrac{13}{2}$",
      "$7$",
      "$\\dfrac{15}{2}$",
      "$8$"
    ],
    "answer": "④",
    "solution": "두 원은 각각 $(x-3)^2+(y-1)^2=4$ (중심 $(3,1)$, 반지름 $2$)와 $(x-6)^2+(y-2)^2=4$ (중심 $(6,2)$, 반지름 $2$)이다. 평행이동한 직선 $2x-y-2m=0$이 첫 번째 원과 만나려면 $\\dfrac{|6-1-2m|}{\\sqrt{5}}\\le 2 \\implies |5-2m|\\le 2\\sqrt{5} \\implies \\dfrac{5-2\\sqrt{5}}{2}\\le m\\le \\dfrac{5+2\\sqrt{5}}{2}$이다. 두 번째 원과 만나려면 $\\dfrac{|12-2-2m|}{\\sqrt{5}}\\le 2 \\implies |10-2m|\\le 2\\sqrt{5} \\implies 5-\\sqrt{5}\\le m\\le 5+\\sqrt{5}$이다. 공통 범위는 $5-\\sqrt{5}\\le m\\le \\dfrac{5+2\\sqrt{5}}{2}$이므로 $a+b=5-\\sqrt{5}+\\dfrac{5+2\\sqrt{5}}{2}=\\dfrac{15}{2}$이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원과 직선의 위치 관계 대수·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수적 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 원의 거리 부등식을 각각 풀고 무리수 경계의 대소를 비교해 교집합을 구하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "평행이동한 직선과 두 원 중심 사이의 거리가 각각 반지름 이하인 연립부등식을 푼다.",
    "decisiveStep": "$\\frac{5-2\\sqrt{5}}{2}\\le m\\le \\frac{5+2\\sqrt{5}}{2}$와 $5-\\sqrt{5}\\le m\\le 5+\\sqrt{5}$의 교집합 양 끝점을 더한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원과 직선의 위치 관계",
      "l4": "평행이동한 직선이 두 원과 모두 만날 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_LINE_SHIFT_MEETS_TWO_CIRCLES",
      "templateKey": "TPL_H1_TWO_DIST_LE_R_INTERSECT",
      "why": "high1.json(2015 수학(상) 원과 직선) 기준 후보 매핑"
    },
    "crossConceptKeys": [
      "CC_POINT_LINE_DISTANCE"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_제일고_1학기_기말_고1_유사_Q15",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "평행이동",
            "src": "stem",
            "quote": "평행이동"
          }
        ],
        "goal": [
          {
            "term": "점과직선사이의거리",
            "src": "solution",
            "quote": "|6-1-2m|"
          }
        ],
        "method": [
          {
            "term": "교집합",
            "src": "solution",
            "quote": "공통 범위는",
            "evidenceType": "IMPLIED",
            "justification": "두 닫힌구간 교집합 산출"
          }
        ],
        "condition": [
          {
            "term": "등호조건",
            "src": "solution",
            "quote": "5-\\sqrt{5}\\le m\\le \\dfrac{5+2\\sqrt{5}}{2}"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_INTERSECTION_COUNT",
    "rpmPrimaryRecordId": "H1-RPM-068",
    "subUnit": "원과 직선·원의 교점",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "원의 방정식",
    "standardUnitOrder": 11
  },
  {
    "id": 16,
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-COMPOSITE_TRANSFORMATION",
    "conceptClusterKey": "H15-SA-12-TRANSLATION",
    "category": "도형의 이동 > 평행이동과 대칭이동",
    "tags": [
      "도형의 방정식",
      "도형의 이동",
      "평행이동과 대칭이동",
      "이동된 두 원 위의 점 사이 거리의 최대·최소"
    ],
    "content": "원 $C: x^2+y^2-4x+2y-2=0$을 $x$축의 방향으로 $4$만큼, $y$축의 방향으로 $-3$만큼 평행이동한 원을 $C_1$, 원 $C$를 직선 $y=x$에 대하여 대칭이동한 원을 $C_2$라 하자. 원 $C_1$ 위의 점 $P$와 원 $C_2$ 위의 점 $Q$에 대하여 선분 $PQ$의 길이의 최댓값을 $M$, 최솟값을 $m$이라 할 때, $Mm$의 값은? [4.7점]",
    "choices": [
      "$55$",
      "$57$",
      "$59$",
      "$61$",
      "$63$"
    ],
    "answer": "②",
    "solution": "원 $C$는 $(x-2)^2+(y+1)^2=7$이므로 중심 $(2,-1)$, 반지름 $\\sqrt{7}$이다. $C_1$의 중심은 $(2+4,-1-3)=(6,-4)$, $C_2$의 중심은 $(-1,2)$이고 두 원의 반지름은 모두 $\\sqrt{7}$이다. 두 중심 사이의 거리는 $d=\\sqrt{(6+1)^2+(-4-2)^2}=\\sqrt{49+36}=\\sqrt{85}>2\\sqrt{7}$이다. 따라서 $M=d+2\\sqrt{7}, m=d-2\\sqrt{7}$이므로 $Mm=d^2-28=85-28=57$이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "평행이동과 대칭이동 대수·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수적 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 가지 도형 이동으로 중심을 구하고 두 원 거리 최대·최소 공식을 결합하는 문항이다.",
    "level": "상",
    "primaryMethod": "평행이동과 대칭이동으로 두 원의 중심을 각각 구한 뒤 중심거리 $d\\pm 2r$을 곱한다.",
    "decisiveStep": "$C_1(6,-4), C_2(-1,2)$ 사이 거리 $\\sqrt{85}$에서 $Mm=85-28=57$을 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "도형의 이동",
      "l3": "평행이동과 대칭이동",
      "l4": "이동된 두 원 위의 점 사이 거리의 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_TWO_MOVED_CIRCLES_DIST_PROD",
      "templateKey": "TPL_H1_D2_MINUS_4R2",
      "why": "high1.json(2015 수학(상) 도형의 이동) 기준 후보 매핑"
    },
    "crossConceptKeys": [
      "CC_DISTANCE_TWO_POINTS"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_제일고_1학기_기말_고1_유사_Q16",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "대칭이동",
            "src": "stem",
            "quote": "대칭이동"
          }
        ],
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "최댓값을 $M$"
          }
        ],
        "method": [
          {
            "term": "합차공식",
            "src": "solution",
            "quote": "Mm=d^2-28=85-28=57",
            "evidenceType": "IMPLIED",
            "justification": "(d+2r)(d-2r)=d^2-4r^2 전개"
          }
        ],
        "condition": [
          {
            "term": "거리",
            "src": "solution",
            "quote": "\\sqrt{85}>2\\sqrt{7}"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_MOVE_COMPOSITE",
    "templateKey": "TT_COMPOSITE_CIRCLE",
    "rpmPrimaryRecordId": "H1-RPM-078",
    "subUnit": "합성 변환",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "도형의 이동",
    "standardUnitOrder": 12
  },
  {
    "id": 17,
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-INTERSECTION",
    "conceptClusterKey": "H15-SA-11-INTERSECTION",
    "category": "원의 방정식 > 두 원의 위치 관계",
    "tags": [
      "도형의 방정식",
      "원의 방정식",
      "두 원의 위치 관계",
      "공통현과 원 위 점 삼각형의 최대 넓이"
    ],
    "content": "두 원 $x^2+y^2-6x+2y-10=0$, $x^2+y^2-8x+6y=0$의 교점을 $A, B$라 하자. 원 $x^2+y^2-8x+6y=0$ 위의 점 $P$에 대하여 삼각형 $ABP$의 넓이의 최댓값은? [4.7점]",
    "choices": [
      "$5+5\\sqrt{5}$",
      "$10+5\\sqrt{5}$",
      "$5+10\\sqrt{5}$",
      "$10+10\\sqrt{5}$",
      "$15+10\\sqrt{5}$"
    ],
    "answer": "④",
    "solution": "두 원의 방정식을 빼면 공통현 $AB$의 직선은 $2x-4y-10=0$, 즉 $x-2y-5=0$이다. 두 번째 원 $(x-4)^2+(y+3)^2=25$는 중심 $(4,-3)$, 반지름 $5$이다. 중심 $(4,-3)$에서 $x-2y-5=0$까지의 거리는 $d=\\dfrac{|4+6-5|}{\\sqrt{5}}=\\sqrt{5}$이므로 $\\overline{AB}=2\\sqrt{5^2-(\\sqrt{5})^2}=4\\sqrt{5}$이다. 높이의 최댓값은 $d+r=\\sqrt{5}+5$이므로 넓이의 최댓값은 $\\dfrac{1}{2}\\cdot 4\\sqrt{5}(\\sqrt{5}+5)=10+10\\sqrt{5}$이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "두 원의 교점 A, B와 원 위 점 P로 이루어진 삼각형 PAB의 넓이 최댓값 도형이 필요하다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q17"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 기하적 위치 관계 및 보조요소 설명은 발문 도형과 연동된다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q17"
      }
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공통현 유도, 피타고라스 현 길이, 원 위 최대 높이 계산을 아우르는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "두 원의 차로 공통현 직선을 구한 뒤 현의 길이와 최대 높이 $d+r$로 삼각형 최대 넓이를 구한다.",
    "decisiveStep": "$\\overline{AB}=4\\sqrt{5}$와 최대 높이 $\\sqrt{5}+5$를 곱해 최대 넓이 $10+10\\sqrt{5}$를 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "두 원의 위치 관계",
      "l4": "공통현과 원 위 점 삼각형의 최대 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMMON_CHORD_TRI_MAX_AREA",
      "templateKey": "TPL_H1_CHORD_LEN_TIMES_D_PLUS_R",
      "why": "high1.json(2015 수학(상) 원과 직선) 기준 후보 매핑"
    },
    "crossConceptKeys": [
      "CC_POINT_LINE_DISTANCE",
      "CC_TRIANGLE_AREA"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_제일고_1학기_기말_고1_유사_Q17",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "넓이의 최댓값"
          }
        ],
        "goal": [
          {
            "term": "최댓값",
            "src": "solution",
            "quote": "높이의 최댓값은 $d+r"
          }
        ],
        "method": [
          {
            "term": "점과직선사이의거리",
            "src": "solution",
            "quote": "\\dfrac{|4+6-5|}{\\sqrt{5}}=\\sqrt{5}",
            "evidenceType": "IMPLIED",
            "justification": "공통현까지 중심거리 계산"
          }
        ],
        "condition": [
          {
            "term": "반지름",
            "src": "solution",
            "quote": "반지름 $5$"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_TWO_CIRCLES",
    "templateKey": "TM_TWO_CIRCLES_COMMON_CHORD_LENGTH",
    "rpmPrimaryRecordId": "H1-RPM-073",
    "subUnit": "원과 직선·원의 교점",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "원의 방정식",
    "standardUnitOrder": 11
  },
  {
    "id": 18,
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-REFLECTION",
    "conceptClusterKey": "H15-SA-12-COMPOSITE_TRANSFORMATION",
    "category": "도형의 이동 > 대칭이동을 이용한 최단거리",
    "tags": [
      "도형의 방정식",
      "도형의 이동",
      "대칭이동을 이용한 최단거리",
      "다중 반사 경로의 최단거리"
    ],
    "content": "좌표평면 위의 두 점 $A(-5,4), B(-3,-4)$와 $y$축 위를 움직이는 두 점 $P, Q$, 그리고 직선 $x=-1$ 위를 움직이는 점 $R$에 대하여 $\\overline{AP}+\\overline{PR}+\\overline{RQ}+\\overline{QB}$의 최솟값은? [4.8점]",
    "choices": [
      "$\\sqrt{41}$",
      "$2\\sqrt{41}$",
      "$14$",
      "$10\\sqrt{2}$",
      "$4\\sqrt{13}$"
    ],
    "answer": "②",
    "solution": "$A(-5,4)$를 $y$축에 대하여 대칭이동한 점은 $A'(5,4)$이고, $B(-3,-4)$를 $y$축에 대하여 대칭이동한 점은 $B'(3,-4)$이다. 다시 $B'(3,-4)$를 직선 $x=-1$에 대하여 대칭이동한 점은 $B''(-5,-4)$이다. 따라서 $\\overline{AP}+\\overline{PR}+\\overline{RQ}+\\overline{QB}\\ge \\overline{A'R}+\\overline{RB'}=\\overline{A'R}+\\overline{RB''}\\ge \\overline{A'B''}$이다. 선분 $A'B''$는 $P(0,0)$과 $R\\left(-1,-\\dfrac45\\right)$을 이 순서로 지나고, 선분 $RB'$는 $Q\\left(0,-\\dfrac85\\right)$을 지난다. 이 점들을 택하면 두 부등식에서 모두 등호가 성립한다. 그러므로 최솟값은 $\\overline{A'B''}=\\sqrt{(5-(-5))^2+(4-(-4))^2}=\\sqrt{100+64}=\\sqrt{164}=2\\sqrt{41}$이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "두 정점 A(-5,4), B(-3,-4)와 y축 위 동점 P, Q 및 직선 x=-1 위 동점 R을 잇는 최단거리 꺾인 경로 도형이 필요하다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q18"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 기하적 위치 관계 및 보조요소 설명은 발문 도형과 연동된다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q18"
      }
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 축에 대한 연속 대칭이동으로 4구간 꺾인 선분 합을 펴는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "꺾이는 직선($y$축과 $x=-1$)에 대해 두 정점을 차례로 대칭이동시켜 일직선 최단거리를 구한다.",
    "decisiveStep": "$A'(5,4)$와 $B''(-5,-4)$ 사이의 거리 $\\sqrt{10^2+8^2}=2\\sqrt{41}$을 계산한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "도형의 이동",
      "l3": "대칭이동을 이용한 최단거리",
      "l4": "다중 반사 경로의 최단거리"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_MULTI_REFLECT_SHORTEST_PATH",
      "templateKey": "TPL_H1_Y_AXIS_AND_X_CONST_REFLECT",
      "why": "high1.json(2015 수학(상) 도형의 이동) 기준 후보 매핑"
    },
    "crossConceptKeys": [
      "CC_DISTANCE_TWO_POINTS"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_제일고_1학기_기말_고1_유사_Q18",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "대칭이동",
            "src": "solution",
            "quote": "대칭이동한 점"
          }
        ],
        "goal": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "최솟값"
          }
        ],
        "method": [
          {
            "term": "최단거리",
            "src": "solution",
            "quote": "\\overline{A'B''}",
            "evidenceType": "IMPLIED",
            "justification": "연속 대칭이동 직선화 최단거리"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "B''(-5,-4)"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_MOVE_POINT_REFLECTION",
    "templateKey": "TT_POINT_REFLECTION_DISTANCE",
    "rpmPrimaryRecordId": "H1-RPM-077",
    "subUnit": "대칭이동",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "도형의 이동",
    "standardUnitOrder": 12
  },
  {
    "id": 19,
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 4,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-SYSTEM_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-SYSTEM_INEQUALITY",
    "category": "여러 가지 부등식 > 연립일차부등식",
    "tags": [
      "방정식과 부등식",
      "여러 가지 부등식",
      "연립일차부등식",
      "A<B<C 꼴의 연립일차부등식"
    ],
    "content": "<서술형 1> 연립부등식 $2\\lt 3x-1\\lt 2x+3$을 풀이하는 과정을 서술하시오. [4점]",
    "choices": [],
    "answer": "$1\\lt x\\lt 4$",
    "solution": "1. $2<3x-1 \\implies 3<3x \\implies x>1$\n2. $3x-1<2x+3 \\implies x<4$ 두 조건을 동시에 만족시키는 $x$의 값의 범위는 $1<x<4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연립일차부등식 대수·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수적 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 일차부등식을 분리해 풀어 교집합을 적는 기본 서술형이다.",
    "level": "하",
    "primaryMethod": "$A<B<C$ 꼴의 연립일차부등식을 두 부등식으로 분리해 공통 범위를 구한다.",
    "decisiveStep": "$x>1$과 $x<4$의 공통부분 $1<x<4$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "연립일차부등식",
      "l4": "A<B<C 꼴의 연립일차부등식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_CHAIN_LINEAR_INEQ_SOLVE",
      "templateKey": "TPL_H1_SPLIT_A_LT_B_LT_C",
      "why": "high1.json(2015 수학(상) 연립부등식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_제일고_1학기_기말_고1_유사_Q19",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "연립부등식",
            "src": "stem",
            "quote": "연립부등식"
          }
        ],
        "goal": [
          {
            "term": "범위",
            "src": "solution",
            "quote": "1<x<4"
          }
        ],
        "method": [
          {
            "term": "교집합",
            "src": "solution",
            "quote": "두 조건을 동시에 만족시키는",
            "evidenceType": "IMPLIED",
            "justification": "연립부등식 분리 교집합"
          }
        ],
        "condition": [
          {
            "term": "이항",
            "src": "solution",
            "quote": "3<3x"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
    "templateKey": "TPL_H1_LINEAR_INEQUALITY_INTERVAL",
    "rpmPrimaryRecordId": "H1-RPM-045",
    "subUnit": "연립부등식",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "여러 가지 부등식",
    "standardUnitOrder": 8
  },
  {
    "id": 20,
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 5,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "이차방정식과 이차함수 > 이차함수의 최대, 최소",
    "tags": [
      "방정식과 부등식",
      "이차방정식과 이차함수",
      "이차함수의 최대, 최소",
      "매개변수 이차함수의 최솟값의 최댓값"
    ],
    "content": "<서술형 2> 이차함수 $f(x)=x^2+2kx-k^2+8k+1$의 최솟값을 $g(k)$라 한다. 함수 $g(k)$는 $k=t$에서 최댓값 $M$을 갖는다고 할 때, $t+M$의 값을 구하는 과정을 서술하시오. [5점]",
    "choices": [],
    "answer": "$11$",
    "solution": "$f(x)=(x+k)^2-2k^2+8k+1$이므로 $x=-k$일 때 최솟값 $g(k)=-2k^2+8k+1$이다. $g(k)=-2(k-2)^2+9$이므로 $k=2$에서 최댓값 $9$를 갖는다. 따라서 $t=2, M=9$이므로 $t+M=11$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수의 최대, 최소 대수·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수적 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이중 완전제곱 변형을 두 변수 $x, k$에 순서대로 적용하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$x$에 대해 완전제곱식으로 $g(k)$를 구한 뒤 다시 $k$에 대해 완전제곱해 최댓값을 구한다.",
    "decisiveStep": "$g(k)=-2k^2+8k+1=-2(k-2)^2+9$에서 $t=2, M=9$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "이차함수의 최대, 최소",
      "l4": "매개변수 이차함수의 최솟값의 최댓값"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_NESTED_QUAD_MIN_OF_MAX",
      "templateKey": "TPL_H1_DOUBLE_COMPLETE_SQUARE",
      "why": "high1.json(2015 수학(상) 이차방정식과 이차함수) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_제일고_1학기_기말_고1_유사_Q20",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "최솟값을 $g(k)$"
          }
        ],
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "최댓값 $M$"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "f(x)=(x+k)^2-2k^2+8k+1",
            "evidenceType": "IMPLIED",
            "justification": "이중 완전제곱식 변형"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "-2(k-2)^2+9"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
    "rpmPrimaryRecordId": "H1-RPM-037",
    "subUnit": "이차함수의 활용",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "이차함수",
    "standardUnitOrder": 13
  },
  {
    "id": 21,
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 5,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-TANGENT",
    "conceptClusterKey": "H15-SA-11-TANGENT",
    "category": "원의 방정식 > 원의 접선의 방정식",
    "tags": [
      "도형의 방정식",
      "원의 방정식",
      "원의 접선의 방정식",
      "원 밖의 한 점에서 원에 그은 접선"
    ],
    "content": "<서술형 3> 점 $(-2,0)$에서 원 $x^2+y^2-4x-4y-2=0$에 그은 접선의 방정식을 구하는 과정을 서술하시오. [5점]",
    "choices": [],
    "answer": "$y=3x+6,\\ y=-\\dfrac{1}{3}x-\\dfrac{2}{3}$",
    "solution": "원의 방정식은 $(x-2)^2+(y-2)^2=10$이므로 중심은 $(2,2)$, 반지름은 $\\sqrt{10}$이다. 점 $(-2,0)$을 지나는 접선을 $y=m(x+2)$, 즉 $mx-y+2m=0$이라 하면 중심 $(2,2)$까지의 거리가 $\\sqrt{10}$이어야 한다. $\\dfrac{|2m-2+2m|}{\\sqrt{m^2+1}}=\\sqrt{10} \\implies (4m-2)^2=10(m^2+1) \\implies 6m^2-16m-6=0 \\implies (3m+1)(m-3)=0$ 따라서 $m=3$ 또는 $m=-\\dfrac{1}{3}$이므로 접선의 방정식은 $y=3x+6$, $y=-\\dfrac{1}{3}x-\\dfrac{2}{3}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원의 접선의 방정식 대수·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수적 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "표준형 변환 후 거리=반지름 이차방정식을 인수분해해 두 접선을 구하는 서술형이다.",
    "level": "중",
    "primaryMethod": "원 밖의 점을 지나는 직선 식을 기울기 $m$으로 두고 중심-직선 거리=반지름 방정식을 푼다.",
    "decisiveStep": "$(4m-2)^2=10(m^2+1)$을 인수분해해 $m=3, -\\frac{1}{3}$을 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 접선의 방정식",
      "l4": "원 밖의 한 점에서 원에 그은 접선"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_EXT_POINT_TWO_TANGENTS",
      "templateKey": "TPL_H1_DIST_EQ_R_SOLVE_M",
      "why": "high1.json(2015 수학(상) 원과 접선) 기준 후보 매핑"
    },
    "crossConceptKeys": [
      "CC_POINT_LINE_DISTANCE"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_제일고_1학기_기말_고1_유사_Q21",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "접선",
            "src": "stem",
            "quote": "접선의 방정식"
          }
        ],
        "goal": [
          {
            "term": "점과직선사이의거리",
            "src": "solution",
            "quote": "중심 $(2,2)$까지의 거리"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "(3m+1)(m-3)=0",
            "evidenceType": "IMPLIED",
            "justification": "기울기 이차방정식 인수분해"
          }
        ],
        "condition": [
          {
            "term": "절댓값",
            "src": "solution",
            "quote": "|2m-2+2m|"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_FROM_EXTERNAL_POINT",
    "subUnit": "원과 접선",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "원의 방정식",
    "standardUnitOrder": 11
  },
  {
    "id": 22,
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 6,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-INTERSECTION",
    "conceptClusterKey": "H15-SA-11-INTERSECTION",
    "category": "원의 방정식 > 원과 직선의 위치 관계",
    "tags": [
      "도형의 방정식",
      "원의 방정식",
      "원과 직선의 위치 관계",
      "현을 밑변으로 하는 원 위 점의 넓이 조건"
    ],
    "content": "<서술형 4> 원 $x^2+y^2-8x-8y+16=0$이 직선 $y=2$와 만나는 두 점을 각각 $A, B$라 할 때, 원 위의 점 $C$에 대하여 삼각형 $ABC$의 넓이가 $4\\sqrt{3}$이 되도록 하는 점 $C$가 $3$개 있다. 이 $3$개의 점을 $C_1, C_2, C_3$이라 할 때, 삼각형 $C_1C_2C_3$의 넓이를 구하는 과정을 서술하시오. [6점]",
    "choices": [],
    "answer": "$16$",
    "solution": "원의 방정식은 $(x-4)^2+(y-4)^2=16$이므로 중심은 $(4,4)$, 반지름은 $4$이다. $y=2$를 대입하면 $(x-4)^2+4=16 \\implies x=4\\pm 2\\sqrt{3}$이므로 $\\overline{AB}=4\\sqrt{3}$이다. 원 위의 점 $C(x,y)$에 대하여 $\\triangle ABC$의 넓이가 $\\dfrac{1}{2}\\cdot 4\\sqrt{3}\\cdot |y-2|=2\\sqrt{3}|y-2|=4\\sqrt{3}$이므로 $|y-2|=2$, 즉 $y=0$ 또는 $y=4$이다. $y=0$일 때 $(x-4)^2=0$이므로 $C_3(4,0)$이고, $y=4$일 때 $(x-4)^2=16$이므로 $C_1(0,4), C_2(8,4)$이다. 따라서 $\\triangle C_1C_2C_3$의 밑변 $\\overline{C_1C_2}=8$, 높이 $4$이므로 넓이는 $\\dfrac{1}{2}\\times 8\\times 4=16$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "원 x^2+y^2-8x-8y+16=0과 직선 y=2의 교점 A, B 및 원 위 점 C로 이루어진 삼각형 ABC 도형이 필요하다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q22"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 기하적 위치 관계 및 보조요소 설명은 발문 도형과 연동된다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q22"
      }
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "넓이 조건을 두 수평선으로 환원하고 접점 1개·교점 2개로 3점 구성을 밝히는 고난도 서술형이다.",
    "level": "상",
    "primaryMethod": "현 $AB$의 길이를 구한 뒤 삼각형 넓이 조건 $|y-2|=2$가 만드는 두 수평선 $y=0, 4$와 원의 교점을 찾는다.",
    "decisiveStep": "$y=0$에서 접점 $C_3(4,0)$, $y=4$에서 두 점 $C_1(0,4), C_2(8,4)$를 찾아 넓이 $16$을 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원과 직선의 위치 관계",
      "l4": "현을 밑변으로 하는 원 위 점의 넓이 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_CHORD_BASE_3_POINTS_AREA",
      "templateKey": "TPL_H1_HORIZ_CHORD_ABS_Y_3PTS",
      "why": "high1.json(2015 수학(상) 원과 직선) 기준 후보 매핑"
    },
    "crossConceptKeys": [
      "CC_TRIANGLE_AREA"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_제일고_1학기_기말_고1_유사_Q22",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "삼각형 $ABC$의 넓이"
          }
        ],
        "goal": [
          {
            "term": "교점",
            "src": "solution",
            "quote": "y=4$일 때"
          }
        ],
        "method": [
          {
            "term": "절댓값",
            "src": "solution",
            "quote": "|y-2|=2",
            "evidenceType": "IMPLIED",
            "justification": "수평 현 기준 높이 절댓값 방정식"
          }
        ],
        "condition": [
          {
            "term": "중근",
            "src": "solution",
            "quote": "(x-4)^2=0"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_POINT_LINE_DISTANCE",
    "subUnit": "원과 직선·원의 교점",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "원의 방정식",
    "standardUnitOrder": 11
  }
];
