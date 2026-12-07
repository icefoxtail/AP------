/* 2019학년도 강남여고 고1 1학기 중간고사 발전형 유사시험지 (유사2) */
window.examTitle = "19_강남여고_1학기_중간_고1_유사2";
window.examDisplayTitle = "19_강남여고_1학기_중간_고1_유사2";
window.examMeta = {
  "stem": "19_강남여고_1학기_중간_고1_유사2",
  "sourceArchiveFile": "original/high/h1/1mid/19_강남여고_1학기_중간_고1_기출.js",
  "examFolder": "1mid",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 26,
  "totalScore": 100.0,
  "generatedAt": "2026-12-03"
};

window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 2.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-IDENTITY",
    "conceptClusterKey": "H15-SA-02-IDENTITY",
    "category": "항등식과 나머지정리",
    "tags": [
      "항등식",
      "곱셈공식"
    ],
    "content": "등식 $(x+1)^2+ax+b=x(x+5)-3$이 $x$에 대한 항등식일 때, 두 상수 $a$, $b$에 대하여 $ab$의 값은? [2.5점]",
    "choices": [
      "$-12$",
      "$-6$",
      "$-1$",
      "$6$",
      "$12$"
    ],
    "answer": "①",
    "solution": "좌변과 우변을 각각 내림차순으로 정리하면\n$$x^2+(a+2)x+(b+1)=x^2+5x-3$$\n$x$에 대한 항등식이므로 양변의 동류항의 계수를 비교하면\n$$a+2=5,\\quad b+1=-3$$\n따라서 $a=3$, $b=-4$이므로 $ab=3\\cdot(-4)=-12$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 항등식의 계수 비교로 두 상수를 구해 곱을 계산하는 순수 대수 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "전개와 계수 비교만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "완전제곱식이 포함된 항등식을 전개해 계수 비교로 미정 상수의 곱을 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "양변을 내림차순 정리해 $(a+2)x+(b+1)$과 $5x-3$의 계수를 비교하여 $a, b$의 곱을 구한다.",
    "decisiveStep": "$(x+1)^2$을 전개할 때 일차항 $2x$가 더해짐을 빠뜨리지 않고 계수를 비교한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "항등식",
      "l4": "미정계수법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
      "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE",
      "why": "high1.json H1-RPM-007(DIRECT_ACTIVE): 항등식 전개 후 계수 비교로 두 상수의 곱 계산"
    },
    "crossConceptKeys": [
      "CC_COEFFICIENT_COMPARISON"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "항등식",
            "src": "stem",
            "quote": "$x$에 대한 항등식일 때"
          }
        ],
        "method": [
          {
            "term": "동류항",
            "src": "solution",
            "quote": "양변의 동류항의 계수를 비교하면",
            "evidenceType": "EXPLICIT",
            "justification": "전개 후 동류항의 계수를 비교함"
          }
        ],
        "given": [
          {
            "term": "항등식",
            "src": "stem",
            "quote": "등식 $(x+1)^2+ax+b=x(x+5)-3$이 $x$에 대한 항등식일 때"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "양변을 전개하여 내림차순 동류항 계수를 비교해 a, b를 구함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE",
    "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
    "rpmPrimaryRecordId": "H1-RPM-007"
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 2.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-03",
    "subUnitKey": "H15-SA-03-FACTORIZATION",
    "conceptClusterKey": "H15-SA-03-FACTORIZATION",
    "category": "인수분해",
    "tags": [
      "인수분해",
      "곱셈공식"
    ],
    "content": "다항식 $8x^3+27$이 $(2x+a)(bx^2-6x+c)$로 인수분해될 때, 세 상수 $a$, $b$, $c$에 대하여 $a+b+c$의 값은? [2.5점]",
    "choices": [
      "$10$",
      "$12$",
      "$14$",
      "$16$",
      "$18$"
    ],
    "answer": "④",
    "solution": "$8x^3+27=(2x)^3+3^3$이므로 세제곱의 합 인수분해 공식에 의하여\n$$8x^3+27=(2x+3)(4x^2-6x+9)$$\n따라서 $a=3$, $b=4$, $c=9$이므로\n$$a+b+c=3+4+9=16$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "세제곱의 합 인수분해 공식을 적용하여 계수 합을 구하는 순수 대수 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "세제곱의 합 인수분해 공식 적용만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세제곱의 차에서 계수가 붙은 세제곱의 합 $(2x)^3+3^3$으로 전환한 기본 인수분해 문항이다.",
    "level": "하",
    "primaryMethod": "$8x^3+27=(2x)^3+3^3$에 세제곱의 합 인수분해 공식을 적용해 $a, b, c$를 구한다.",
    "decisiveStep": "$(2x)^2=4x^2$과 $3^2=9$의 계수를 정확히 대응시킨다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "합과 차"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
      "why": "high1.json H1-RPM-016(DIRECT_ACTIVE): A^3+B^3 인수분해 공식 적용 및 계수 합 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "인수분해",
            "src": "stem",
            "quote": "(2x+a)(bx^2-6x+c)$로 인수분해될 때"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "세제곱의 합 인수분해 공식에 의하여",
            "evidenceType": "EXPLICIT",
            "justification": "A^3+B^3 인수분해 공식을 적용함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $8x^3+27$이"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "세제곱의 합 인수분해 공식을 적용해 세 상수의 합을 구함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "rpmPrimaryRecordId": "H1-RPM-016"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 2.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "최솟값"
    ],
    "content": "이차함수 $y=2x^2-4ax+b+3$이 $x=-1$일 때 최솟값 $7$을 갖는다. 두 상수 $a$, $b$에 대하여 $a+b$의 값은? [2.5점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "⑤",
    "solution": "$y=2x^2-4ax+b+3=2(x-a)^2-2a^2+b+3$이므로 $x=a$일 때 최솟값 $-2a^2+b+3$을 가진다.\n$x=-1$일 때 최솟값 $7$을 가지므로\n$$a=-1,\\quad -2(-1)^2+b+3=7$$\n따라서 $b+1=7$에서 $b=6$이고, $a+b=-1+6=5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "최고차항 계수가 2인 이차함수의 최솟값 조건으로 두 상수를 구하는 순수 대수 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "표준형 변환과 대입 계산만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "위로 볼록·최댓값 조건을 아래로 볼록·최솟값 조건으로 전환한 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$y=2(x-a)^2-2a^2+b+3$에서 $a=-1$과 최솟값 $7$ 조건을 연립해 $b=6$을 구한다.",
    "decisiveStep": "이차항 계수 $2$를 묶어내어 축이 $x=a$임을 정확히 찾는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "high1.json H1-RPM-037(DIRECT_ACTIVE): 최솟값 지점과 값으로 이차함수 계수 결정"
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "$x=-1$일 때 최솟값 $7$을 갖는다."
          }
        ],
        "method": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=2x^2-4ax+b+3$이"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=2x^2-4ax+b+3$이"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "표준형으로 바꾸어 축과 최솟값 조건으로 a, b를 구함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_QUADRATIC_RECONSTRUCT_ROOT_VERTEX",
    "problemTypeKey": "PT_H1_QUADRATIC_RECONSTRUCTION",
    "rpmPrimaryRecordId": "H1-RPM-037"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 2.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-HIGHER_EQUATION",
    "conceptClusterKey": "H15-SA-07-HIGHER_EQUATION",
    "category": "여러 가지 방정식",
    "tags": [
      "삼차방정식",
      "인수분해"
    ],
    "content": "삼차방정식 $x^3-2x^2+ax-6=0$의 한 근이 $3$일 때, 나머지 두 근의 곱은? (단, $a$는 상수) [2.5점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$6$"
    ],
    "answer": "②",
    "solution": "한 근이 $3$이므로 $x=3$을 대입하면\n$$3^3-2\\cdot 3^2+3a-6=0 \\implies 27-18+3a-6=0 \\implies 3a+3=0 \\implies a=-1$$\n따라서 방정식은 $x^3-2x^2-x-6=0$이고 조립제법으로 인수분해하면\n$$(x-3)(x^2+x+2)=0$$\n나머지 두 근은 이차방정식 $x^2+x+2=0$의 두 근이므로 근과 계수의 관계에 의하여 그 곱은 $2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차방정식의 한 근으로 상수를 구한 뒤 인수분해하여 나머지 두 근의 곱을 구하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대입과 조립제법, 근과 계수의 관계만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "계수 $a$ 결정에서 한 단계 더 나아가 인수분해 후 나머지 두 근의 곱을 구하도록 목표를 확장한 문항이다.",
    "level": "중하",
    "primaryMethod": "$x=3$을 대입해 $a=-1$을 구한 뒤 조립제법으로 $(x-3)(x^2+x+2)=0$을 얻어 나머지 두 근의 곱을 구한다.",
    "decisiveStep": "상수 $a$만 구하고 멈추지 않고 이차인수 $x^2+x+2=0$의 두 근의 곱까지 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차·사차방정식",
      "l4": "인수분해형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
      "templateKey": "TPL_H1_HIGHER_FACTOR_ROOT",
      "why": "high1.json H1-RPM-039(DIRECT_ACTIVE): 한 근 조건으로 삼차방정식 계수 결정 후 나머지 두 근의 곱 계산"
    },
    "crossConceptKeys": [
      "CC_FACTORIZATION",
      "CC_VIETA_FORMULAS_QUADRATIC"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "이차방정식",
            "src": "solution",
            "quote": "나머지 두 근은 이차방정식 $x^2+x+2=0$의 두 근이므로",
            "evidenceType": "IMPLIED",
            "justification": "삼차방정식을 인수분해해 얻은 이차방정식에서 두 근의 곱을 구함"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "조립제법으로 인수분해하면",
            "evidenceType": "EXPLICIT",
            "justification": "x-3으로 조립제법해 이차인수를 분리함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "solution",
            "quote": "따라서 방정식은 $x^3-2x^2-x-6=0$이고",
            "evidenceType": "IMPLIED",
            "justification": "x=3 대입으로 구한 삼차방정식을 사용함"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "한 근 x=3을 대입해 a를 구하고 조립제법으로 이차인수를 분리해 두 근의 곱을 구함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_HIGHER_FACTOR_ROOT",
    "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
    "rpmPrimaryRecordId": "H1-RPM-039"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-01",
    "subUnitKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "category": "다항식의 연산",
    "tags": [
      "곱셈공식"
    ],
    "content": "$x=\\dfrac{1}{2-\\sqrt{3}}$, $y=\\dfrac{1}{2+\\sqrt{3}}$일 때, $x^3+y^3-2xy$의 값을 구하면? [3점]",
    "choices": [
      "$48$",
      "$50$",
      "$52$",
      "$54$",
      "$62$"
    ],
    "answer": "②",
    "solution": "분모를 유리화하면\n$$x=\\dfrac{2+\\sqrt{3}}{(2-\\sqrt{3})(2+\\sqrt{3})}=2+\\sqrt{3},\\quad y=\\dfrac{2-\\sqrt{3}}{(2+\\sqrt{3})(2-\\sqrt{3})}=2-\\sqrt{3}$$\n따라서 $x+y=4$, $xy=(2+\\sqrt{3})(2-\\sqrt{3})=4-3=1$이다.\n곱셈 공식의 변형에 의하여\n$$x^3+y^3-2xy=(x+y)^3-3xy(x+y)-2xy=4^3-3\\cdot 1\\cdot 4-2\\cdot 1=64-12-2=50$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "분모 유리화 후 두 수의 합과 곱을 구해 대칭식의 값을 계산하는 순수 대수 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "분모 유리화와 곱셈 공식 변형만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분모 유리화를 선행 단계로 추가하고 대칭식을 $x^3+y^3-2xy$로 변형한 문항이다.",
    "level": "중하",
    "primaryMethod": "$x, y$를 유리화하여 $x+y=4, xy=1$을 구한 뒤 $x^3+y^3-2xy$에 대입한다.",
    "decisiveStep": "유리화 결과 두 수가 켤레 무리수이므로 합과 곱이 정수로 간단해짐을 이용한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
      "templateKey": "TPL_H1_FORMULA_SYMMETRIC",
      "why": "high1.json H1-RPM-003(DIRECT_ACTIVE): 분모 유리화 후 대칭식 x^3+y^3-2xy 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "곱셈 공식의 변형에 의하여",
            "evidenceType": "EXPLICIT",
            "justification": "합과 곱으로 세제곱의 합을 변형해 계산함"
          }
        ],
        "method": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "(x+y)^3-3xy(x+y)-2xy",
            "evidenceType": "IMPLIED",
            "justification": "대칭식 곱셈공식 변형에 x+y와 xy를 대입함"
          }
        ],
        "given": [
          {
            "term": "실수",
            "src": "solution",
            "quote": "분모를 유리화하면",
            "evidenceType": "IMPLIED",
            "justification": "주어진 무리수 분수의 분모를 유리화해 간단히 함"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "분모를 유리화하여 합과 곱을 구한 뒤 곱셈공식 변형으로 값을 계산함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_FORMULA_SYMMETRIC",
    "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
    "rpmPrimaryRecordId": "H1-RPM-003"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-03",
    "subUnitKey": "H15-SA-03-FACTORIZATION",
    "conceptClusterKey": "H15-SA-03-FACTORIZATION",
    "category": "인수분해",
    "tags": [
      "다항식",
      "인수분해",
      "인수"
    ],
    "content": "다항식 $x^2-xy-2x+3y-3$이 $x$의 계수가 각각 $1$인 두 일차식의 곱으로 인수분해될 때, 두 일차인수의 합은? [3점]",
    "choices": [
      "$2x+y-2$",
      "$2x-y+2$",
      "$2x-y-2$",
      "$x-y-2$",
      "$2x-y-4$"
    ],
    "answer": "③",
    "solution": "차수가 가장 낮은 문자 $y$에 대하여 내림차순으로 정리하면\n$$(-x+3)y+(x^2-2x-3)=-(x-3)y+(x-3)(x+1)=(x-3)(x-y+1)$$\n따라서 두 일차인수는 $x-3$과 $x-y+1$이고, 그 합은\n$$(x-3)+(x-y+1)=2x-y-2$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 문자를 포함한 이차식을 차수가 낮은 문자로 내림차순 정리해 인수분해하는 순수 대수 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "내림차순 정리와 공통인수 묶기만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인수 하나를 고르는 대신 두 일차인수를 모두 구해 합을 계산하도록 목표를 전환한 문항이다.",
    "level": "중하",
    "primaryMethod": "$y$의 차수가 $1$차이므로 $y$에 대해 내림차순 정리하여 공통인수 $(x-3)$을 묶어낸다.",
    "decisiveStep": "$x^2-2x-3=(x-3)(x+1)$과 $-(x-3)y$에서 공통인수 $(x-3)$을 추출한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "공통인수",
      "l4": "공통인수 묶기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
      "why": "high1.json H1-RPM-013(DIRECT_ACTIVE): 낮은 차수 문자 기준 내림차순 정리 인수분해 후 두 인수 합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "인수",
            "src": "stem",
            "quote": "두 일차인수의 합은?"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "stem",
            "quote": "두 일차식의 곱으로 인수분해될 때"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $x^2-xy-2x+3y-3$이"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "차수가 낮은 y에 대해 내림차순 정리 후 공통인수로 묶어 두 일차인수의 합을 구함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "rpmPrimaryRecordId": "H1-RPM-013"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "판별식"
    ],
    "content": "이차함수 $y=x^2-3x+7$의 그래프와 직선 $y=x+k$가 만나지 않도록 하는 정수 $k$의 최댓값을 구하면? [3점]",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "③",
    "solution": "이차함수와 직선의 방정식을 연립하면\n$$x^2-3x+7=x+k \\implies x^2-4x+7-k=0$$\n두 그래프가 만나지 않으려면 판별식 $D<0$이어야 한다.\n$$\\dfrac{D}{4}=(-2)^2-(7-k)=4-7+k=k-3<0 \\implies k<3$$\n따라서 정수 $k$의 최댓값은 $2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "포물선과 직선이 만나지 않을 조건을 판별식 D<0으로 풀어 정수 최댓값을 구하는 순수 대수 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "연립방정식 작성과 짝수 판별식 부등식 풀이만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "서로 다른 두 점 조건을 만나지 않을 조건($D<0$)으로 반전시키고 정수 최댓값을 묻는 문항이다.",
    "level": "하",
    "primaryMethod": "연립방정식 $x^2-4x+7-k=0$의 판별식 $\\dfrac{D}{4}=k-3<0$을 풀어 정수 $k$의 최댓값을 구한다.",
    "decisiveStep": "$k<3$에서 등호가 제외되므로 최댓값이 $3$이 아닌 $2$임을 판정한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "교점 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "high1.json H1-RPM-035(DIRECT_ACTIVE): 포물선과 직선이 만나지 않을 조건 D<0 정수 최댓값"
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_SIMULTANEOUS_EQUATION",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "정수 $k$의 최댓값을 구하면?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D<0$이어야 한다.",
            "evidenceType": "EXPLICIT",
            "justification": "두 그래프가 만나지 않으므로 연립방정식 판별식 D<0을 적용함"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2-3x+7$의 그래프와"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "연립방정식의 판별식 D/4<0을 풀어 정수 k의 최댓값을 구함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "rpmPrimaryRecordId": "H1-RPM-035"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "최댓값",
      "최솟값"
    ],
    "content": "$a\\le x\\le 4$ ($a<2$)에서 이차함수 $y=x^2-4x+1$의 최댓값이 $13$, 최솟값이 $b$일 때, 두 상수 $a$, $b$에 대하여 $a+b$의 값은? [3점]",
    "choices": [
      "$-7$",
      "$-5$",
      "$-3$",
      "$1$",
      "$3$"
    ],
    "answer": "②",
    "solution": "$y=x^2-4x+1=(x-2)^2-3$에서 축은 $x=2$이다.\n$a<2<4$이므로 축 $x=2$가 구간에 포함되고, 최솟값은 $x=2$일 때 $b=-3$이다.\n경계값 $x=4$에서 $y=4^2-4\\cdot 4+1=1<13$이므로 최댓값 $13$은 $x=a$에서 나타난다.\n따라서 $(a-2)^2-3=13 \\implies (a-2)^2=16$이고 $a<2$이므로 $a-2=-4$, 즉 $a=-2$이다.\n그러므로 $a+b=-2+(-3)=-5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "왼쪽 경계가 미지수인 구간에서 이차함수의 최대·최소 조건으로 경계값과 최솟값을 구하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "표준형 변환과 경계값 대입 방정식 풀이만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "오른쪽 경계 미지수를 왼쪽 경계 미지수 $a$ ($a<2$)로 바꾼 제한 구간 최대·최소 문항이다.",
    "level": "중하",
    "primaryMethod": "$y=(x-2)^2-3$에서 $a<2<4$이므로 최솟값 $b=-3$을 먼저 구하고, $x=a$에서 최댓값 $13$임을 이용해 $a$를 구한다.",
    "decisiveStep": "$a<2$ 조건으로부터 $(a-2)^2=16$에서 $a-2=-4$를 선택한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "high1.json H1-RPM-037(DIRECT_ACTIVE): 미지 왼쪽 경계 구간 이차함수의 최대·최소 결정"
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "최댓값이 $13$, 최솟값이 $b$일 때"
          }
        ],
        "method": [
          {
            "term": "축",
            "src": "solution",
            "quote": "축은 $x=2$이다.",
            "evidenceType": "EXPLICIT",
            "justification": "대칭축이 구간 안에 포함됨을 확인해 최솟값과 최댓값 위치를 판정함"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2-4x+1$의"
          }
        ],
        "condition": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "최댓값이 $13$, 최솟값이 $b$일 때"
          }
        ]
      },
      "reasons": {
        "method": "대칭축 포함 여부로 최솟값 b를 구하고 최댓값 13에서 왼쪽 경계 a를 역산함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "rpmPrimaryRecordId": "H1-RPM-037"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": "H15-SA-02-REMAINDER_FACTOR",
    "category": "항등식과 나머지정리",
    "tags": [
      "다항식",
      "나머지정리",
      "인수분해"
    ],
    "content": "다항식 $x^3+ax^2+bx+2$가 $(x+1)^2$으로 나누어떨어질 때, 두 상수 $a$, $b$에 대하여 $a^2+b^2$의 값은? [3.5점]",
    "choices": [
      "$45$",
      "$41$",
      "$34$",
      "$25$",
      "$9$"
    ],
    "answer": "②",
    "solution": "$x^3+ax^2+bx+2$가 $x+1$로 나누어떨어지므로 $x=-1$을 대입하면\n$$-1+a-b+2=0 \\implies b=a+1$$\n이를 대입해 $x+1$로 묶어내면\n$$x^3+ax^2+(a+1)x+2=(x+1)\\{x^2+(a-1)x+2\\}$$\n주어진 다항식이 $(x+1)^2$으로 나누어떨어지므로 $x^2+(a-1)x+2$도 $x+1$을 인수로 가진다.\n$x=-1$을 대입하면\n$$1-(a-1)+2=0 \\implies a=4$$\n따라서 $b=4+1=5$이므로 $a^2+b^2=4^2+5^2=16+25=41$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차다항식이 (x+1)^2으로 나누어떨어질 조건을 두 번의 인수정리로 풀어 계수 제곱의 합을 구하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수정리와 조립제법 몫의 재인수분해만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$(x-1)^2$ 대신 $(x+1)^2$ 인수와 상수항 고정을 결합해 $a^2+b^2$을 구하게 한 문항이다.",
    "level": "중",
    "primaryMethod": "$x=-1$ 대입으로 $b=a+1$을 얻어 $(x+1)$로 나눈 몫 $x^2+(a-1)x+2$에 다시 $x=-1$을 대입한다.",
    "decisiveStep": "두 번째 조건을 $x+1$로 나눈 몫에 대한 인수정리로 연결해 미지수를 확정한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "인수정리",
      "l4": "미정계수 결정"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "high1.json H1-RPM-012(DIRECT_ACTIVE): 완전제곱식 (x+1)^2 인수정리 연속 적용"
    },
    "crossConceptKeys": [
      "CC_FACTORIZATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $x^3+ax^2+bx+2$가"
          }
        ],
        "method": [
          {
            "term": "인수",
            "src": "solution",
            "quote": "$x^2+(a-1)x+2$도 $x+1$을 인수로 가진다.",
            "evidenceType": "EXPLICIT",
            "justification": "완전제곱식으로 나누어떨어지므로 몫 역시 x+1을 인수로 가짐을 이용함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $x^3+ax^2+bx+2$가 $(x+1)^2$으로 나누어떨어질 때"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "인수정리를 두 번 적용해 a, b를 차례로 결정하고 제곱의 합을 구함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_FACTOR_THEOREM_REPEATED",
    "problemTypeKey": "PT_H1_FACTOR_THEOREM",
    "rpmPrimaryRecordId": "H1-RPM-012"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-DISCRIMINANT",
    "conceptClusterKey": "H15-SA-05-DISCRIMINANT",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "판별식",
      "실근"
    ],
    "content": "$x$에 대한 이차방정식 $x^2-6x+2k-3=0$이 서로 다른 두 실근을 갖도록 하는 모든 자연수 $k$의 합을 구하면? [3.5점]",
    "choices": [
      "$10$",
      "$12$",
      "$15$",
      "$18$",
      "$21$"
    ],
    "answer": "③",
    "solution": "이차방정식이 서로 다른 두 실근을 가지려면 판별식 $D>0$이어야 한다.\n$$\\dfrac{D}{4}=(-3)^2-(2k-3)=9-2k+3=12-2k>0$$\n따라서 $k<6$이므로 자연수 $k$는 $1, 2, 3, 4, 5$이다.\n그러므로 구하는 모든 자연수 $k$의 합은 $1+2+3+4+5=15$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "서로 다른 두 실근 조건의 판별식 부등식에서 자연수 해의 합을 구하는 순수 대수 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "짝수 판별식 부등식 풀이만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실근 조건 개수에서 서로 다른 두 실근 조건($D>0$)의 자연수 합으로 전환한 기본 문항이다.",
    "level": "하",
    "primaryMethod": "서로 다른 두 실근 조건 $\\dfrac{D}{4}=12-2k>0$에서 $k<6$을 구하고 자연수 $1$부터 $5$까지의 합을 구한다.",
    "decisiveStep": "서로 다른 두 실근이므로 $D\\ge 0$이 아니라 $D>0$을 적용하여 $k=6$을 제외한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 근",
      "l4": "판별식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
      "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE",
      "why": "high1.json H1-RPM-028(DIRECT_ACTIVE): 서로 다른 두 실근 판별식 D>0 자연수 합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_DISTINCT_REAL_ROOTS",
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "서로 다른 두 실근을 갖도록 하는"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D>0$이어야 한다.",
            "evidenceType": "EXPLICIT",
            "justification": "서로 다른 두 실근 조건으로 D>0을 사용함"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "$x$에 대한 이차방정식"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "짝수 판별식 D/4>0으로 자연수 k의 범위를 구하고 총합을 계산함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE",
    "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
    "rpmPrimaryRecordId": "H1-RPM-028"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-06",
    "subUnitKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "conceptClusterKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "category": "이차방정식의 근과 계수",
    "tags": [
      "이차방정식"
    ],
    "content": "이차방정식 $x^2-8x+k=0$의 두 근의 비가 $1:3$일 때, 상수 $k$의 값을 구하면? [3.5점]",
    "choices": [
      "$4$",
      "$6$",
      "$8$",
      "$10$",
      "$12$"
    ],
    "answer": "⑤",
    "solution": "두 근의 비가 $1:3$이므로 두 근을 $\\alpha$, $3\\alpha$ ($\\alpha\\ne 0$)라 하자.\n근과 계수의 관계에 의하여 두 근의 합은\n$$\\alpha+3\\alpha=4\\alpha=8 \\implies \\alpha=2$$\n따라서 두 근은 $2$, $6$이고, 두 근의 곱은\n$$k=2\\cdot 6=12$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 근의 비 조건을 미지수로 설정하여 근과 계수의 관계로 상수를 구하는 순수 대수 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "근의 비 설정과 합·곱 공식 적용만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 근의 차 조건을 두 근의 비 $1:3$ 조건으로 바꾼 근과 계수의 관계 문항이다.",
    "level": "하",
    "primaryMethod": "두 근을 $\\alpha, 3\\alpha$로 놓고 합 $4\\alpha=8$에서 $\\alpha=2$를 구한 뒤 곱으로 $k=12$를 구한다.",
    "decisiveStep": "두 근의 비 $1:3$을 $\\alpha, 3\\alpha$로 두어 일차식으로 바로 근을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근의 합·곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE",
      "why": "high1.json H1-RPM-029(DIRECT_ACTIVE): 두 근의 비 1:3 조건과 근과 계수의 관계"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2-8x+k=0$의 두 근의 비가"
          }
        ],
        "method": [
          {
            "term": "이차방정식",
            "src": "solution",
            "quote": "근과 계수의 관계에 의하여",
            "evidenceType": "IMPLIED",
            "justification": "근과 계수의 관계로 두 근의 합과 곱을 구함"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2-8x+k=0$의"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "두 근을 α, 3α로 두고 합과 곱의 관계로 k를 구함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_ROOT_COEFFICIENT_RELATION_EQUATION",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "rpmPrimaryRecordId": "H1-RPM-029"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-SUBSTITUTION_SYSTEM",
    "conceptClusterKey": "H15-SA-07-SUBSTITUTION_SYSTEM",
    "category": "여러 가지 방정식",
    "tags": [
      "연립방정식",
      "판별식",
      "정수"
    ],
    "content": "연립방정식 $\\begin{cases}x-y=k\\\\x^2+2x-y=5\\end{cases}$가 서로 다른 두 쌍의 실수해를 갖도록 하는 정수 $k$의 최댓값을 구하면? [3.5점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "⑤",
    "solution": "$x-y=k$에서 $y=x-k$를 두 번째 식에 대입하면\n$$x^2+2x-(x-k)=5 \\implies x^2+x+k-5=0$$\n연립방정식이 서로 다른 두 쌍의 실수해를 가지려면 이 이차방정식이 서로 다른 두 실근을 가져야 하므로 판별식 $D>0$이어야 한다.\n$$D=1^2-4(k-5)=21-4k>0 \\implies k<\\dfrac{21}{4}=5.25$$\n따라서 정수 $k$의 최댓값은 $5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연립방정식이 서로 다른 두 쌍의 실수해를 가질 조건을 판별식 D>0으로 풀어 정수 최댓값을 구하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대입 소거와 판별식 부등식 풀이만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "오직 한 쌍의 해 조건($D=0$)을 서로 다른 두 쌍의 해 조건($D>0$)의 정수 최댓값으로 발전시킨 문항이다.",
    "level": "중",
    "primaryMethod": "$y=x-k$를 대입한 $x^2+x+k-5=0$의 판별식 $D=21-4k>0$에서 정수 $k$의 최댓값 $5$를 구한다.",
    "decisiveStep": "서로 다른 두 쌍의 실수해 조건이 이차방정식의 $D>0$과 동치임을 연결한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "연립방정식",
      "l4": "이차식이 포함된 연립방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_SYSTEM_EQUATION",
      "templateKey": "TPL_H1_SYSTEM_DIRECT",
      "why": "high1.json H1-RPM-041(DIRECT_ACTIVE): 연립이차방정식의 두 실수해 조건 D>0 정수 최댓값"
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_DISTINCT_REAL_ROOTS",
      "COND_INTEGER",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "정수 $k$의 최댓값을 구하면?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D>0$이어야 한다.",
            "evidenceType": "EXPLICIT",
            "justification": "서로 다른 두 실근 조건으로 판별식 D>0을 적용함"
          }
        ],
        "given": [
          {
            "term": "연립방정식",
            "src": "stem",
            "quote": "연립방정식 $\\begin{cases}x-y=k\\\\x^2+2x-y=5\\end{cases}$가"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "대입 소거 후 이차방정식 판별식 D>0을 풀어 정수 최댓값을 구함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_SYSTEM_DIRECT",
    "problemTypeKey": "PT_H1_SYSTEM_EQUATION",
    "rpmPrimaryRecordId": "H1-RPM-041"
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-01",
    "subUnitKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "category": "다항식의 연산",
    "tags": [
      "곱셈공식"
    ],
    "content": "$a=2+\\sqrt{5}$, $b=2-\\sqrt{5}$일 때, $\\dfrac{b^2}{a}+\\dfrac{a^2}{b}$의 값을 구하면? [4점]",
    "choices": [
      "$-76$",
      "$-52$",
      "$-40$",
      "$52$",
      "$76$"
    ],
    "answer": "①",
    "solution": "$a+b=(2+\\sqrt{5})+(2-\\sqrt{5})=4$, $ab=(2+\\sqrt{5})(2-\\sqrt{5})=4-5=-1$이다.\n주어진 식을 통분하면\n$$\\dfrac{b^2}{a}+\\dfrac{a^2}{b}=\\dfrac{a^3+b^3}{ab}=\\dfrac{(a+b)^3-3ab(a+b)}{ab}$$\n합과 곱을 대입하면\n$$\\dfrac{4^3-3\\cdot(-1)\\cdot 4}{-1}=\\dfrac{64+12}{-1}=-76$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "켤레 무리수 두 수에 대해 분수 대칭식을 통분한 뒤 곱셈 공식 변형으로 계산하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "통분과 세제곱의 합 공식 대입만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 $m+n$ 계산에서 분수 대칭식 $\\frac{b^2}{a}+\\frac{a^2}{b}$ 통분 및 음수 곱 부호 처리로 발전시킨 문항이다.",
    "level": "중",
    "primaryMethod": "분수식을 $\\dfrac{a^3+b^3}{ab}$로 통분하고 $a+b=4$, $ab=-1$을 세제곱의 합 공식에 대입한다.",
    "decisiveStep": "분모 $ab=-1$의 음수 부호와 $-3ab(a+b)$ 항의 부호 전환을 정확히 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
      "templateKey": "TPL_H1_FORMULA_SYMMETRIC",
      "why": "high1.json H1-RPM-003(DIRECT_ACTIVE): 통분 후 세제곱의 합 곱셈공식 변형 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "\\dfrac{(a+b)^3-3ab(a+b)}{ab}",
            "evidenceType": "IMPLIED",
            "justification": "세제곱의 합 곱셈공식 변형을 적용해 분자를 계산함"
          }
        ],
        "method": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "\\dfrac{a^3+b^3}{ab}",
            "evidenceType": "IMPLIED",
            "justification": "통분 후 대칭식 공식으로 변환함"
          }
        ],
        "given": [
          {
            "term": "실수",
            "src": "solution",
            "quote": "주어진 식을 통분하면",
            "evidenceType": "IMPLIED",
            "justification": "주어진 두 실수 a, b의 분수 합을 통분함"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "두 무리수의 합과 곱을 구하고 통분된 분수식에 세제곱 합 공식을 적용함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_FORMULA_SYMMETRIC",
    "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
    "rpmPrimaryRecordId": "H1-RPM-003"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-03",
    "subUnitKey": "H15-SA-03-FACTORIZATION",
    "conceptClusterKey": "H15-SA-03-FACTORIZATION",
    "category": "인수분해",
    "tags": [
      "다항식",
      "인수분해",
      "인수"
    ],
    "content": "다항식 $x^4-7x^2+9$가 계수가 정수이고 최고차항의 계수가 각각 $1$인 두 이차식의 곱으로 인수분해될 때, 두 이차인수의 합은? [4점]",
    "choices": [
      "$2x^2-4$",
      "$2x^2-2$",
      "$2x^2+6$",
      "$2x^2-6$",
      "$2x^2-x-6$"
    ],
    "answer": "④",
    "solution": "상수항 $9=3^2$을 기준으로 완전제곱식에서 제곱수를 빼는 꼴로 변형하면\n$$x^4-7x^2+9=(x^4-6x^2+9)-x^2=(x^2-3)^2-x^2$$\n합차 공식을 적용하면\n$$(x^2-3-x)(x^2-3+x)=(x^2-x-3)(x^2+x-3)$$\n따라서 두 이차인수는 $x^2-x-3$과 $x^2+x-3$이고, 그 합은\n$$(x^2-x-3)+(x^2+x-3)=2x^2-6$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복이차식을 A^2-B^2 형태로 변형해 인수분해한 뒤 두 이차인수의 합을 구하는 순수 대수 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "완전제곱식 변형과 합차 공식만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복이차식 인수분해에서 두 이차인수를 모두 찾아 합을 구하도록 목표를 전환한 문항이다.",
    "level": "중",
    "primaryMethod": "$x^4-7x^2+9=(x^2-3)^2-x^2$으로 변형해 합차 공식으로 인수분해한 뒤 두 인수를 더한다.",
    "decisiveStep": "$(x^2+3)^2-13x^2$이 아니라 $(x^2-3)^2-x^2$이 제곱의 차가 되는 조합을 선택한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "이차식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
      "why": "high1.json H1-RPM-017(DIRECT_ACTIVE): 복이차식 A^2-B^2 변형 인수분해 및 두 이차인수 합"
    },
    "crossConceptKeys": [
      "CC_COMPLETE_SQUARE"
    ],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "인수",
            "src": "stem",
            "quote": "두 이차인수의 합은?"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "stem",
            "quote": "두 이차식의 곱으로 인수분해될 때"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $x^4-7x^2+9$가"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "복이차식을 완전제곱식의 차로 변형해 인수분해한 뒤 두 인수를 더함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "rpmPrimaryRecordId": "H1-RPM-017"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H15-SA-04-COMPLEX_OPERATION",
    "category": "복소수",
    "tags": [
      "복소수",
      "켤레복소수"
    ],
    "content": "복소수 $z=\\dfrac{1+i}{1-i}$에 대하여 $\\omega=z^3+2z+1$이라 할 때, $\\omega\\overline{\\omega}$의 값을 구하면? (단, $i=\\sqrt{-1}$이고 $\\overline{\\omega}$는 $\\omega$의 켤레복소수이다.) [4점]",
    "choices": [
      "$1$",
      "$2$",
      "$4$",
      "$5$",
      "$10$"
    ],
    "answer": "②",
    "solution": "$z$의 분모를 실수화하면\n$$z=\\dfrac{(1+i)^2}{(1-i)(1+i)}=\\dfrac{2i}{2}=i$$\n따라서\n$$\\omega=i^3+2i+1=-i+2i+1=1+i$$\n그러므로 $\\overline{\\omega}=1-i$이고,\n$$\\omega\\overline{\\omega}=(1+i)(1-i)=1^2-i^2=1+1=2$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 분수식을 실수화하여 다항식에 대입한 뒤 켤레복소수와의 곱을 구하는 순수 대수 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "분모 실수화와 켤레복소수 곱셈만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 분수식 대신 $z=i$의 거듭제곱 다항식 $\\omega$를 구성해 $\\omega\\overline{\\omega}$를 구하는 문항이다.",
    "level": "중하",
    "primaryMethod": "$z=i$임을 먼저 구해 $\\omega=1+i$로 정리한 뒤 $\\omega\\overline{\\omega}=1^2+1^2$을 계산한다.",
    "decisiveStep": "$i^3=-i$를 정확히 대입해 $\\omega$의 실수부와 허수부를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 연산",
      "l4": "켤레복소수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_CONJUGATE_NORM",
      "why": "high1.json H1-RPM-024(DIRECT_ACTIVE): 분모 실수화 및 켤레복소수 곱 계산"
    },
    "crossConceptKeys": [
      "CC_COMPLEX_CONJUGATE_PROPERTIES",
      "CC_CUBIC_OMEGA_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "켤레복소수",
            "src": "stem",
            "quote": "\\overline{\\omega}$는 $\\omega$의 켤레복소수이다."
          }
        ],
        "method": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "복소수 $z=\\dfrac{1+i}{1-i}$에 대하여"
          }
        ],
        "given": [
          {
            "term": "거듭제곱",
            "src": "solution",
            "quote": "\\omega=i^3+2i+1=-i+2i+1=1+i",
            "evidenceType": "IMPLIED",
            "justification": "z=i를 세제곱식에 대입해 정리함"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "z를 실수화해 i를 얻은 뒤 ω와 그 켤레복소수의 곱을 구함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_COMPLEX_CONJUGATE_NORM",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "rpmPrimaryRecordId": "H1-RPM-024"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "판별식",
      "정수"
    ],
    "content": "모든 실수 $x$에 대하여 이차함수 $y=x^2-2(a-1)x+a^2-3a+4$의 그래프가 $x$축보다 항상 위쪽에 있도록 하는 정수 $a$의 최댓값을 구하면? [4점]",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "③",
    "solution": "아래로 볼록한 이차함수의 그래프가 $x$축보다 항상 위쪽에 있으려면 $x$축과 만나지 않아야 하므로 판별식 $D<0$이어야 한다.\n$$\\dfrac{D}{4}=(a-1)^2-(a^2-3a+4)=a^2-2a+1-a^2+3a-4=a-3<0$$\n따라서 $a<3$이므로 정수 $a$의 최댓값은 $2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "포물선이 x축보다 항상 위쪽에 있을 조건을 판별식 D<0으로 풀어 정수 최댓값을 구하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "짝수 판별식 부등식 풀이만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x$축과 만날 조건($D\\ge 0$)을 $x$축보다 항상 위쪽에 있을 조건($D<0$)으로 바꾼 문항이다.",
    "level": "중",
    "primaryMethod": "그래프가 $x$축보다 항상 위쪽에 있을 조건인 판별식 $\\dfrac{D}{4}<0$에서 $a<3$을 구한다.",
    "decisiveStep": "만나지 않을 조건이므로 $D\\le 0$이 아니라 $D<0$을 적용해 $a=3$을 제외한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "그래프와 근",
      "l4": "판별식과 위치"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY",
      "why": "high1.json H1-RPM-034(DIRECT_ACTIVE): 포물선이 x축 위쪽에 있을 조건 D<0"
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_INTEGER",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "정수 $a$의 최댓값을 구하면?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D<0$이어야 한다.",
            "evidenceType": "EXPLICIT",
            "justification": "x축과 만나지 않을 조건 D<0을 적용함"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2-2(a-1)x+a^2-3a+4$의 그래프가"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "이차함수 그래프가 x축보다 위쪽에 있을 조건 D/4<0을 풀어 정수 최댓값을 구함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_GLOBAL_PARAMETER",
    "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
    "rpmPrimaryRecordId": "H1-RPM-034"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": "H15-SA-02-REMAINDER_FACTOR",
    "category": "항등식과 나머지정리",
    "tags": [
      "다항식",
      "나머지정리",
      "나머지"
    ],
    "content": "다음 조건을 만족시키는 다항식 $f(x)$를 $x^2-x-6$으로 나눈 나머지를 $R(x)$라 할 때, $R(5)$의 값은? [4.5점]\n(가) $(x+1)f(x-2)$를 $x-5$로 나눈 나머지는 $18$이다.\n(나) $(x-1)f(x+3)$을 $x+5$로 나눈 나머지는 $12$이다.",
    "choices": [
      "$1$",
      "$3$",
      "$5$",
      "$7$",
      "$9$"
    ],
    "answer": "③",
    "solution": "조건 (가)에서 $x=5$를 대입하면\n$$(5+1)f(5-2)=18 \\implies 6f(3)=18 \\implies f(3)=3$$\n조건 (나)에서 $x=-5$를 대입하면\n$$(-5-1)f(-5+3)=12 \\implies -6f(-2)=12 \\implies f(-2)=-2$$\n$x^2-x-6=(x-3)(x+2)$이므로 몫을 $Q(x)$, 나머지를 $R(x)=ax+b$ ($a, b$는 상수)라 하면\n$$f(x)=(x-3)(x+2)Q(x)+ax+b$$\n$x=3$과 $x=-2$를 각각 대입하면\n$$3a+b=3,\\quad -2a+b=-2$$\n두 식을 빼면 $5a=5$이므로 $a=1$, $b=0$이다.\n따라서 $R(x)=x$이고, $R(5)=5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "평행이동된 다항식 곱의 나머지정리 조건에서 f(3), f(-2)를 추출해 이차식 나눗셈 나머지를 구하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "나머지정리와 연립일차방정식 풀이만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "조건식 두 개가 각각 평행이동과 일차식 곱을 포함해 $f(3), f(-2)$를 정확히 해독해야 하는 심화 문항이다.",
    "level": "중상",
    "primaryMethod": "조건 (가), (나)에 $x=5, x=-5$를 대입해 $f(3)=3, f(-2)=-2$를 얻은 뒤 $(x-3)(x+2)$ 나눗셈 나머지를 구한다.",
    "decisiveStep": "인수 안의 식 $x-2$, $x+3$에 각각 $5, -5$를 대입할 때 앞의 일차식 인수의 부호를 정확히 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "고차식 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "high1.json H1-RPM-010(DIRECT_ACTIVE): 합성 표현 다항식 나머지정리 조건 추출 후 이차식 나머지 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "나눈 나머지를 $R(x)$라 할 때"
          }
        ],
        "method": [
          {
            "term": "나머지정리",
            "src": "solution",
            "quote": "조건 (가)에서 $x=5$를 대입하면",
            "evidenceType": "IMPLIED",
            "justification": "일차식으로 나눈 나머지정리를 각 조건에 적용함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $f(x)$를 $x^2-x-6$으로"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "두 나머지정리 조건에서 f(3)과 f(-2)를 추출해 R(x)를 결정함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_REMAINDER_COMPOSITE_DIVISOR",
    "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
    "rpmPrimaryRecordId": "H1-RPM-010"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": "H15-SA-02-REMAINDER_FACTOR",
    "category": "항등식과 나머지정리",
    "tags": [
      "다항식",
      "인수정리",
      "나머지정리"
    ],
    "content": "최고차항의 계수가 각각 $1$, $2$이고 $f(2)=g(2)=0$인 두 이차다항식 $f(x)$, $g(x)$가 있다. $f(x)-g(x)$를 $x-1$로 나눈 나머지가 $5$이고, $f(x)+g(x)$를 $x+1$로 나눈 나머지가 $9$일 때, $f(3)+g(3)$의 값은? [4.5점]",
    "choices": [
      "$9$",
      "$8$",
      "$7$",
      "$5$",
      "$1$"
    ],
    "answer": "①",
    "solution": "$f(2)=g(2)=0$이므로 두 이차다항식을\n$$f(x)=(x-2)(x-a),\\quad g(x)=2(x-2)(x-b)$$\n($a, b$는 상수)라 하자.\n$f(x)-g(x)$를 $x-1$로 나눈 나머지가 $5$이므로\n$$f(1)-g(1)=(-1)(1-a)-2(-1)(1-b)=(a-1)+(2-2b)=a-2b+1=5 \\implies a-2b=4$$\n$f(x)+g(x)$를 $x+1$로 나눈 나머지가 $9$이므로\n$$f(-1)+g(-1)=(-3)(-1-a)+2(-3)(-1-b)=3(a+1)+6(b+1)=3a+6b+9=9 \\implies a+2b=0$$\n두 식을 더하면 $2a=4$이므로 $a=2$, $b=-1$이다.\n따라서 $f(x)=(x-2)^2$, $g(x)=2(x-2)(x+1)$이고,\n$$f(3)+g(3)=(3-2)^2+2(3-2)(3+1)=1+8=9$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "공통 근 조건으로 두 이차다항식을 설정한 뒤 합과 차의 나머지 조건을 연립해 계수를 확정하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수정리 식 설정과 연립일차방정식 풀이만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 다항식의 최고차항 계수를 $1, 2$로 달리하고 합과 차의 나머지 조건 두 개를 연립하게 한 문항이다.",
    "level": "중상",
    "primaryMethod": "$f(x)=(x-2)(x-a)$, $g(x)=2(x-2)(x-b)$로 두고 $x=1, -1$의 나머지 조건을 연립해 $a, b$를 구한다.",
    "decisiveStep": "$g(x)$의 최고차항 계수가 $2$임을 놓치지 않고 식을 세운다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "인수정리",
      "l4": "미정계수 결정"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "high1.json H1-RPM-012(DIRECT_ACTIVE): 최고차항 계수가 다른 두 이차다항식의 공통인수와 나머지정리 연립"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "두 이차다항식 $f(x)$, $g(x)$가 있다."
          }
        ],
        "method": [
          {
            "term": "나머지정리",
            "src": "solution",
            "quote": "$f(x)-g(x)$를 $x-1$로 나눈 나머지가 $5$이므로",
            "evidenceType": "IMPLIED",
            "justification": "나머지정리로 x=1, -1에서의 식 값을 구함"
          }
        ],
        "given": [
          {
            "term": "인수",
            "src": "solution",
            "quote": "f(x)=(x-2)(x-a)",
            "evidenceType": "IMPLIED",
            "justification": "f(2)=g(2)=0에서 공통인수 x-2를 설정함"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "인수정리로 두 이차다항식을 세우고 두 나머지 조건을 연립해 f(3)+g(3)을 구함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_FACTOR_THEOREM_RESTORE",
    "problemTypeKey": "PT_H1_FACTOR_THEOREM",
    "rpmPrimaryRecordId": "H1-RPM-012"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "축",
      "최댓값"
    ],
    "content": "이차함수 $f(x)=-x^2+ax+b$에서 $f(-1)=f(5)$가 성립할 때, <보기>에서 옳은 것만을 있는 대로 고른 것은? (단, $a$, $b$는 상수) [4.5점]\n<보기>\nㄱ. $f(x)$의 최댓값은 $f(2)$이다.\nㄴ. $-1\\le x\\le 4$에서 $f(x)$의 최솟값은 $f(-1)$이다.\nㄷ. $b<-4$이면 모든 실수 $x$에 대하여 $f(x)<0$이다.",
    "choices": [
      "ㄱ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄱ, ㄴ, ㄷ",
      "ㄴ, ㄷ"
    ],
    "answer": "④",
    "solution": "$f(-1)=f(5)$이므로 이차함수 $y=f(x)$의 그래프의 대칭축은 $x=\\dfrac{-1+5}{2}=2$이다.\n따라서 $\\dfrac{a}{2}=2$에서 $a=4$이므로 $f(x)=-x^2+4x+b=-(x-2)^2+b+4$이다.\nㄱ. 위로 볼록하고 축이 $x=2$이므로 최댓값은 $f(2)$이다. (참)\nㄴ. $-1\\le x\\le 4$에서 축 $x=2$로부터 $x=-1$까지의 거리는 $3$, $x=4$까지의 거리는 $2$이므로 최솟값은 $f(-1)$이다. (참)\nㄷ. $f(x)$의 최댓값이 $f(2)=b+4$이므로 $b<-4$이면 최댓값 $b+4<0$이 되어 모든 실수 $x$에 대하여 $f(x)<0$이다. (참)\n따라서 옳은 것은 ㄱ, ㄴ, ㄷ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "함숫값 대칭 조건으로 축을 구한 뒤 위로 볼록 포물선의 최대·최소·부호를 판정하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대칭축 판별과 표준형 부등식 검증만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "위로 볼록한 이차함수로 부호를 반전시켜 대칭축·구간 최솟값·음수 부등식 조건을 모두 판별하게 한 문항이다.",
    "level": "중상",
    "primaryMethod": "$f(-1)=f(5)$에서 대칭축 $x=2$ ($a=4$)를 구하고, 표준형 $-(x-2)^2+b+4$로 ㄱ, ㄴ, ㄷ을 차례로 판정한다.",
    "decisiveStep": "위로 볼록한 포물선이므로 최댓값이 $b+4<0$일 때 모든 실수 $x$에서 $f(x)<0$이 성립한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "high1.json H1-RPM-037(DIRECT_ACTIVE): 대칭 함숫값 조건으로 축 결정 후 최대·최소·부호 합답형 판정"
    },
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_REAL_COEFFICIENT",
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $f(x)=-x^2+ax+b$에서"
          }
        ],
        "method": [
          {
            "term": "축",
            "src": "solution",
            "quote": "그래프의 대칭축은 $x=\\dfrac{-1+5}{2}=2$이다.",
            "evidenceType": "EXPLICIT",
            "justification": "f(-1)=f(5) 대칭 조건으로 축의 방정식을 구함"
          }
        ],
        "given": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "ㄱ. $f(x)$의 최댓값은 $f(2)$이다."
          }
        ],
        "condition": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "ㄴ. $-1\\le x\\le 4$에서 $f(x)$의 최솟값은 $f(-1)$이다."
          }
        ]
      },
      "reasons": {
        "method": "대칭축 x=2를 구하고 표준형으로 최댓값, 구간 최솟값, 부호 조건을 판정함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "rpmPrimaryRecordId": "H1-RPM-037"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-HIGHER_EQUATION",
    "conceptClusterKey": "H15-SA-07-HIGHER_EQUATION",
    "category": "여러 가지 방정식",
    "tags": [
      "삼차방정식",
      "실근"
    ],
    "content": "삼차방정식 $f(x)=x^3-ax^2+bx-c=0$의 세 근이 $\\alpha$, $\\beta$, $\\gamma$일 때, <보기>에서 옳은 것만을 있는 대로 고른 것은? [4.5점]\n<보기>\nㄱ. 방정식 $f(x-1)=0$의 세 근은 $\\alpha+1$, $\\beta+1$, $\\gamma+1$이다.\nㄴ. 방정식 $f(3x)=0$의 세 근의 합이 $2$이면 $a=6$이다.\nㄷ. $\\alpha=2$이고 방정식 $f(2x+1)=0$의 세 근의 곱이 $0$이면 $c=0$이다.",
    "choices": [
      "ㄱ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "④",
    "solution": "$f(x)=0$의 세 근이 $\\alpha, \\beta, \\gamma$이므로 삼차방정식의 근과 계수의 관계에 의하여 $\\alpha+\\beta+\\gamma=a$, $\\alpha\\beta\\gamma=c$이다.\nㄱ. $f(x-1)=0$에서 $x-1=\\alpha, \\beta, \\gamma$이므로 세 근은 $\\alpha+1, \\beta+1, \\gamma+1$이다. (참)\nㄴ. $f(3x)=0$의 세 근은 $\\dfrac{\\alpha}{3}, \\dfrac{\\beta}{3}, \\dfrac{\\gamma}{3}$이므로 세 근의 합은 $\\dfrac{\\alpha+\\beta+\\gamma}{3}=\\dfrac{a}{3}=2$에서 $a=6$이다. (참)\nㄷ. $f(2x+1)=0$의 세 근은 $\\dfrac{\\alpha-1}{2}, \\dfrac{\\beta-1}{2}, \\dfrac{\\gamma-1}{2}$이고 $\\alpha=2$이므로 $\\dfrac{\\alpha-1}{2}=\\dfrac{1}{2}\\ne 0$이다. 세 근의 곱이 $0$이려면 $\\beta=1$ 또는 $\\gamma=1$이어야 하며, 이때 $\\alpha\\beta\\gamma=c$가 반드시 $0$일 필요는 없다. (거짓)\n따라서 옳은 것은 ㄱ, ㄴ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차방정식 f(px+q)=0의 근 변환과 근과 계수의 관계의 진위를 판정하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "치환 근 변환과 반례 검증만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근 변환 $f(x-1)=0$, $f(3x)=0$, $f(2x+1)=0$의 구조에서 함정 조건을 정교하게 가려내는 심화 문항이다.",
    "level": "상",
    "primaryMethod": "$f(px+q)=0$의 근이 $px+q=\\alpha, \\beta, \\gamma$의 해임을 이용해 각 보기의 참·거짓을 판정한다.",
    "decisiveStep": "보기 ㄷ에서 $f(2x+1)=0$의 근이 $0$이라는 것은 $\\alpha, \\beta, \\gamma$ 중 하나가 $0$이 아니라 $1$임을 뜻하므로 $c=0$이 아님을 간파한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차·사차방정식",
      "l4": "인수분해형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
      "templateKey": "TPL_H1_HIGHER_FACTOR_ROOT",
      "why": "high1.json H1-RPM-039(DIRECT_ACTIVE): 삼차방정식 근 변환 f(px+q)=0 합답형 진위 판별"
    },
    "crossConceptKeys": [
      "CC_VIETA_FORMULAS_QUADRATIC"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "인수",
            "src": "solution",
            "quote": "f(x)=0$의 세 근이 $\\alpha, \\beta, \\gamma$이므로",
            "evidenceType": "IMPLIED",
            "justification": "근의 변환을 이용해 방정식 해의 조건을 판정함"
          }
        ],
        "method": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "삼차방정식 $f(x)=x^3-ax^2+bx-c=0$의"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "삼차방정식 $f(x)=x^3-ax^2+bx-c=0$의"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "f(px+q)=0의 근 변환식을 세워 각 보기의 합·곱 조건의 참·거짓을 판정함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_HIGHER_DEGREE_EQUATION_TRANSFORM",
    "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
    "rpmPrimaryRecordId": "H1-RPM-039"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-01",
    "subUnitKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "category": "다항식의 연산",
    "tags": [
      "직사각형",
      "곱셈공식"
    ],
    "content": "한 변의 길이가 $12$인 정사각형 $ABCD$에 내접하는 원이 있다. 원 위의 점 $P$에서 선분 $AB$에 내린 수선의 발을 $Q$, 선분 $BC$에 내린 수선의 발을 $R$라 하자. 직사각형 $PQBR$의 둘레의 길이가 $32$, 넓이가 $50$일 때, 선분 $PD$의 길이를 구하면? [5점]",
    "choices": [
      "$6$",
      "$4\\sqrt{3}$",
      "$2\\sqrt{13}$",
      "$2\\sqrt{14}$",
      "$2\\sqrt{15}$"
    ],
    "answer": "⑤",
    "solution": "직사각형 $PQBR$에서 $\\overline{BR}=x$, $\\overline{BQ}=y$라 하자.\n둘레의 길이가 $32$이므로 $2(x+y)=32$, 즉 $x+y=16$이고, 넓이가 $50$이므로 $xy=50$이다.\n(정사각형의 중심에서 점 $P$까지의 거리는 반지름 $6$이고 $(x-6)^2+(y-6)^2=(x+y)^2-2xy-12(x+y)+72=256-100-192+72=36=6^2$을 만족시킨다.)\n점 $B$를 기준으로 가로·세로 길이를 보면 점 $P$에서 두 변 $AD, CD$까지의 거리는 각각 $12-y$, $12-x$이므로\n$$\\overline{PD}^2=(12-x)^2+(12-y)^2=288-24(x+y)+(x^2+y^2)$$\n여기서 $x^2+y^2=(x+y)^2-2xy=16^2-2\\cdot 50=256-100=156$이므로\n$$\\overline{PD}^2=288-24\\cdot 16+156=288-384+156=60$$\n따라서 $\\overline{PD}=\\sqrt{60}=2\\sqrt{15}$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "한 변의 길이가 12인 정사각형 ABCD에 내접하는 원과 원 위의 점 P에서 변 AB, BC에 내린 수선의 발 Q, R, 그리고 선분 PD가 표시된 평면기하 도형이 필요함",
      "constructionSpec": {
        "kind": "square_inscribed_circle_rectangle",
        "square": {
          "A": [
            0,
            12
          ],
          "B": [
            0,
            0
          ],
          "C": [
            12,
            0
          ],
          "D": [
            12,
            12
          ],
          "sideLabel": "12"
        },
        "inscribedCircle": {
          "center": [
            6,
            6
          ],
          "radius": 6
        },
        "pointP": {
          "x": 11.74,
          "y": 4.26,
          "label": "P"
        },
        "projections": {
          "Q": [
            0,
            4.26
          ],
          "R": [
            11.74,
            0
          ]
        },
        "rightAngles": [
          "Q",
          "R"
        ],
        "segments": [
          {
            "from": "P",
            "to": "D",
            "style": "solid_accent"
          }
        ],
        "fill": "none"
      }
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수선의 발 길이의 합과 곱으로부터 대칭식 변형과 피타고라스 정리로 선분 길이를 구하는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "도형 조건에서 대칭식 $x+y=16, xy=50$을 추출하고 곱셈 공식 변형으로 선분 $PD$의 길이를 구하는 기하·대수 통합 심화 문항이다.",
    "level": "상",
    "primaryMethod": "$\\overline{BR}=x, \\overline{BQ}=y$로 두어 $x+y=16, xy=50$을 얻고, $\\overline{PD}^2=(12-x)^2+(12-y)^2$을 대칭식으로 계산한다.",
    "decisiveStep": "점 $P$의 좌표를 직접 구하지 않고 $x+y$와 $xy$의 대칭식만으로 $\\overline{PD}^2$을 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
      "templateKey": "TPL_H1_FORMULA_SYMMETRIC",
      "why": "high1.json H1-RPM-003(DIRECT_ACTIVE): 정사각형 내접원 위 점의 수선의 발 대칭식으로 대각거리 계산"
    },
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM",
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA",
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "정사각형",
            "src": "stem",
            "quote": "정사각형 $ABCD$에 내접하는 원이 있다."
          }
        ],
        "method": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "x^2+y^2=(x+y)^2-2xy",
            "evidenceType": "IMPLIED",
            "justification": "대칭식의 제곱의 합을 곱셈공식 변형으로 계산함"
          }
        ],
        "given": [
          {
            "term": "직사각형",
            "src": "stem",
            "quote": "직사각형 $PQBR$의 둘레의 길이가 $32$, 넓이가 $50$일 때"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "수선의 발 길이를 x, y로 두고 합과 곱의 대칭식으로 선분 PD의 길이를 구함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_FORMULA_SYMMETRIC",
    "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
    "rpmPrimaryRecordId": "H1-RPM-003"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-06",
    "subUnitKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "conceptClusterKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "category": "이차방정식의 근과 계수",
    "tags": [
      "이차방정식",
      "실근",
      "판별식"
    ],
    "content": "다음 조건을 만족시키는 실수 $a$, $b$의 순서쌍 $(a, b)$의 개수는? [5점]\n이차방정식 $x^2-ax+b=0$의 서로 다른 두 실근은 $\\alpha$, $\\beta$이고, 이차방정식 $x^2-4ax+3b^2=0$의 서로 다른 두 실근은 $\\alpha^3$, $\\beta^3$이다.",
    "choices": [
      "$4$개",
      "$3$개",
      "$2$개",
      "$1$개",
      "$0$개"
    ],
    "answer": "①",
    "solution": "근과 계수의 관계에 의하여 $\\alpha+\\beta=a$, $\\alpha\\beta=b$이고,\n$\\alpha^3+\\beta^3=4a$, $\\alpha^3\\beta^3=3b^2$이다.\n먼저 곱의 관계에서 $b^3=3b^2 \\implies b^2(b-3)=0$이므로 $b=0$ 또는 $b=3$이다.\n또한 $x^2-ax+b=0$이 서로 다른 두 실근을 가져야 하므로 판별식 $D=a^2-4b>0$이어야 한다.\n(i) $b=0$일 때: $D=a^2>0$에서 $a\\ne 0$이다. 합의 관계에서 $\\alpha^3+\\beta^3=a^3-3ab=a^3=4a$이므로 $a(a^2-4)=0$. $a\\ne 0$이므로 $a=2$ 또는 $a=-2$이다. (이때 $x^2-4ax=0$도 서로 다른 두 실근 $0, \\pm 8$을 가진다.) $\\rightarrow 2$개\n(ii) $b=3$일 때: $D=a^2-12>0$이다. 합의 관계에서 $a^3-9a=4a \\implies a(a^2-13)=0$. $a=0$은 $a^2-12>0$을 만족시키지 못하므로 제외되고, $a=\\sqrt{13}$ 또는 $a=-\\sqrt{13}$은 $13-12>0$을 만족시킨다. (이때 $\\alpha^3\\ne\\beta^3$도 성립한다.) $\\rightarrow 2$개\n따라서 조건을 만족시키는 순서쌍 $(a, b)$는 모두 $4$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "세제곱을 근으로 갖는 두 이차방정식의 근과 계수의 관계 및 서로 다른 두 실근 판별식 조건을 경우 분류하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "경우 분류와 판별식 검증만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "계수 조건을 바꾸어 $b=0, 3$ 경우 분류 후 판별식으로 무연근 $a=0$을 걸러내야 하는 심화 문항이다.",
    "level": "상",
    "primaryMethod": "곱 조건 $b^3=3b^2$에서 $b=0, 3$으로 경우를 나눈 뒤 합 조건과 서로 다른 두 실근 판별식 $a^2-4b>0$을 모두 검증한다.",
    "decisiveStep": "$a^3-9a=4a$에서 나온 $a=0$이 판별식 $a^2-12>0$을 위배하므로 반드시 걸러내야 한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근으로 방정식 구성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_TRANSFORMED_ROOT",
      "why": "high1.json H1-RPM-030(DIRECT_ACTIVE): 세제곱 근 이차방정식 계수 경우 분류 및 판별식 검증"
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_DISTINCT_REAL_ROOTS",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "서로 다른 두 실근은 $\\alpha$, $\\beta$이고"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D=a^2-4b>0$이어야 한다.",
            "evidenceType": "EXPLICIT",
            "justification": "서로 다른 두 실근 조건을 판별식으로 검증함"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2-ax+b=0$의"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "곱 조건으로 b의 값을 나눈 뒤 합 조건과 판별식 D>0으로 유효한 순서쌍 개수를 셈"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_VIETA_TRANSFORMED_ROOT",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "rpmPrimaryRecordId": "H1-RPM-030"
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 5,
    "questionType": "서술형",
    "layoutTag": "subjective",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": "H15-SA-02-REMAINDER_FACTOR",
    "category": "항등식과 나머지정리",
    "tags": [
      "다항식",
      "나머지정리",
      "나머지"
    ],
    "content": "서술형1) 다항식 $f(x)$를 $x-2$로 나누었을 때의 나머지가 $3$, $x+2$로 나누었을 때의 나머지가 $-1$일 때, 다항식 $(x^2-x+1)f(x)$를 $x^2-4$로 나누었을 때의 나머지를 구하시오. [5점] (단, 풀이과정을 자세히 쓰시오)",
    "choices": [],
    "answer": "$4x+1$",
    "solution": "나머지정리에 의하여 $f(2)=3$, $f(-2)=-1$이다.\n다항식 $(x^2-x+1)f(x)$를 이차식 $x^2-4=(x-2)(x+2)$로 나누었을 때의 몫을 $Q(x)$, 나머지를 $R(x)=ax+b$ ($a, b$는 상수)라 하면\n$$(x^2-x+1)f(x)=(x-2)(x+2)Q(x)+ax+b$$\n양변에 $x=2$를 대입하면 $(4-2+1)f(2)=2a+b \\implies 2a+b=9$\n양변에 $x=-2$를 대입하면 $(4+2+1)f(-2)=-2a+b \\implies -2a+b=-7$\n두 식을 더하면 $2b=2$이므로 $b=1$이고, $2a+1=9$에서 $a=4$이다.\n따라서 구하는 나머지는 $4x+1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "나머지정리 조건과 이차 다항식이 곱해진 식의 이차식 나눗셈 나머지를 구하는 순수 대수 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "나머지정리와 연립일차방정식 풀이만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제수를 $x^2-4$로, 앞의 이차식을 $x^2-x+1$로 바꾸어 수치대입 연립을 수행하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$f(2)=3, f(-2)=-1$을 구한 뒤 $(x^2-x+1)f(x)=(x-2)(x+2)Q(x)+ax+b$에 $x=2, -2$를 대입한다.",
    "decisiveStep": "나누어지는 식의 앞 인수 $x^2-x+1$에 $x=2, -2$를 대입한 값 $3, 7$을 각각 곱해 연립식을 세운다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "일차식으로 나눈 나머지"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "high1.json H1-RPM-009(DIRECT_ACTIVE): 나머지정리 조건을 (x^2-x+1)f(x)의 이차식 나눗셈에 적용"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "나누었을 때의 나머지를 구하시오."
          }
        ],
        "method": [
          {
            "term": "나머지정리",
            "src": "solution",
            "quote": "나머지정리에 의하여 $f(2)=3$, $f(-2)=-1$이다.",
            "evidenceType": "EXPLICIT",
            "justification": "일차식으로 나눈 나머지 조건에서 나머지정리를 적용함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $f(x)$를 $x-2$로 나누었을 때의"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "나머지정리로 f(2), f(-2)를 구한 뒤 (x^2-x+1)f(x) 항등식에 수치대입함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_REMAINDER_COMPOSITE_DIVISOR",
    "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
    "rpmPrimaryRecordId": "H1-RPM-009"
  },
  {
    "id": 24,
    "sourceQid": "24",
    "sourceQuestionNo": "24",
    "displayNo": "24",
    "sourceOrdinal": 24,
    "points": 5,
    "questionType": "서술형",
    "layoutTag": "subjective",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H15-SA-04-COMPLEX_OPERATION",
    "category": "복소수",
    "tags": [
      "복소수",
      "거듭제곱"
    ],
    "content": "서술형2) 복소수 $z=\\dfrac{1-i}{1+i}$에 대하여 $1+z+z^2+\\cdots+z^{98}$의 값을 구하시오. (단, $i=\\sqrt{-1}$이고 풀이과정을 자세히 쓰시오) [5점]",
    "choices": [],
    "answer": "$-i$",
    "solution": "분모를 실수화하면\n$$z=\\dfrac{(1-i)^2}{(1+i)(1-i)}=\\dfrac{-2i}{2}=-i$$\n따라서 $z^2=(-i)^2=-1$, $z^3=(-i)^3=i$, $z^4=(-i)^4=1$이므로\n연속한 $4$개의 항의 합은 $1+z+z^2+z^3=1-i-1+i=0$이다.\n$1$부터 $z^{98}$까지는 총 $99$개의 항이고 $99=4\\times 24+3$이므로\n$$1+z+z^2+\\cdots+z^{98}=(1+z+z^2)+z^3(1+z+z^2+z^3)+\\cdots+z^{95}(1+z+z^2+z^3)$$\n$$=1+z+z^2=1-i-1=-i$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수의 분모 실수화와 i의 거듭제곱 주기 4를 이용해 99개 항의 합을 구하는 순수 대수 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "실수화와 주기 4 묶기만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "항의 개수가 $4k+3$개인 $99$항의 합에서 주기 $4$ 소거 후 $3$항이 남도록 설계한 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$z=-i$임을 구하고 연속한 $4$개 항의 합이 $0$임을 이용해 $99=4\\times 24+3$으로 남은 $3$개 항만 더한다.",
    "decisiveStep": "항의 개수가 $98$개가 아니라 $1(=z^0)$을 포함한 $99$개임을 정확히 센다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "주기성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
      "templateKey": "TPL_H1_COMPLEX_I_PERIOD",
      "why": "high1.json H1-RPM-025(DIRECT_ACTIVE): z=-i의 주기 4 합 소거를 이용한 거듭제곱 급수 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "거듭제곱",
            "src": "solution",
            "quote": "연속한 $4$개의 항의 합은 $1+z+z^2+z^3=1-i-1+i=0$이다.",
            "evidenceType": "IMPLIED",
            "justification": "z=-i의 거듭제곱이 주기 4로 합이 0이 됨을 이용함"
          }
        ],
        "method": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "복소수 $z=\\dfrac{1-i}{1+i}$에 대하여"
          }
        ],
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "(단, $i=\\sqrt{-1}$이고"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "분모를 실수화해 z=-i를 구하고 99개 항을 4개씩 묶어 소거함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_COMPLEX_I_PERIOD",
    "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
    "rpmPrimaryRecordId": "H1-RPM-025"
  },
  {
    "id": 25,
    "sourceQid": "25",
    "sourceQuestionNo": "25",
    "displayNo": "25",
    "sourceOrdinal": 25,
    "points": 5,
    "questionType": "서술형",
    "layoutTag": "subjective",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-06",
    "subUnitKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "conceptClusterKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "category": "이차방정식의 근과 계수",
    "tags": [
      "이차방정식",
      "인수정리"
    ],
    "content": "서술형3) 이차방정식 $(x-1)(x-2)+(x-2)(x-3)+(x-3)(x-1)=0$의 두 근을 $\\alpha$, $\\beta$라 할 때, $\\dfrac{1}{(\\alpha-1)(\\beta-1)}+\\dfrac{2}{(\\alpha-2)(\\beta-2)}+\\dfrac{3}{(\\alpha-3)(\\beta-3)}$의 값을 구하시오. [5점] (단, 풀이과정을 자세히 쓰시오)",
    "choices": [],
    "answer": "$0$",
    "solution": "$f(x)=(x-1)(x-2)+(x-2)(x-3)+(x-3)(x-1)$이라 하면 $f(x)=3x^2-12x+11$이다.\n방정식 $f(x)=0$의 두 근이 $\\alpha, \\beta$이고 최고차항 계수가 $3$이므로\n$$f(x)=3(x-\\alpha)(x-\\beta)$$\n양변에 $x=1, 2, 3$을 각각 대입하면\n$f(1)=(-1)(-2)=2=3(1-\\alpha)(1-\\beta) \\implies (\\alpha-1)(\\beta-1)=\\dfrac{2}{3}$\n$f(2)=(1)(-1)=-1=3(2-\\alpha)(2-\\beta) \\implies (\\alpha-2)(\\beta-2)=-\\dfrac{1}{3}$\n$f(3)=(2)(1)=2=3(3-\\alpha)(3-\\beta) \\implies (\\alpha-3)(\\beta-3)=\\dfrac{2}{3}$\n따라서 구하는 식의 값은\n$$\\dfrac{1}{\\frac{2}{3}}+\\dfrac{2}{-\\frac{1}{3}}+\\dfrac{3}{\\frac{2}{3}}=\\dfrac{3}{2}-6+\\dfrac{9}{2}=6-6=0$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차식의 인수분해 항등식 f(x)=3(x-α)(x-β)에 x=1,2,3을 대입해 분모를 일괄 계산하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "항등식 수치대입과 분수 합산만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기준점을 $0, 1, 2$에서 $1, 2, 3$으로 평행이동시켜 $f(x)=3(x-\\alpha)(x-\\beta)$ 구조를 활용하게 한 서술형 문항이다.",
    "level": "중상",
    "primaryMethod": "$f(x)=3(x-\\alpha)(x-\\beta)$ 항등식에 $x=1, 2, 3$을 대입하여 세 분모의 값을 직접 구한 뒤 합산한다.",
    "decisiveStep": "두 근을 일일이 전개해 구하지 않고 $f(x)=3(x-\\alpha)(x-\\beta)$에 $1, 2, 3$을 대입하는 구조를 포착한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근의 합·곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE",
      "why": "high1.json H1-RPM-029(DIRECT_ACTIVE): 이차방정식 인수형 항등식 수치대입을 이용한 분수합 계산"
    },
    "crossConceptKeys": [
      "CC_FACTOR_THEOREM"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $(x-1)(x-2)+(x-2)(x-3)+(x-3)(x-1)=0$의 두 근을"
          }
        ],
        "method": [
          {
            "term": "항등식",
            "src": "solution",
            "quote": "f(x)=3(x-\\alpha)(x-\\beta)",
            "evidenceType": "IMPLIED",
            "justification": "이차식의 인수형 항등식에 x=1, 2, 3을 대입해 분모 값을 구함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "solution",
            "quote": "f(x)=(x-1)(x-2)+(x-2)(x-3)+(x-3)(x-1)$이라 하면",
            "evidenceType": "IMPLIED",
            "justification": "좌변 다항식을 f(x)로 정의함"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "좌변을 3(x-α)(x-β)로 두고 x=1, 2, 3을 대입해 세 분모를 구함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "rpmPrimaryRecordId": "H1-RPM-029"
  },
  {
    "id": 26,
    "sourceQid": "26",
    "sourceQuestionNo": "26",
    "displayNo": "26",
    "sourceOrdinal": 26,
    "points": 5,
    "questionType": "서술형",
    "layoutTag": "subjective",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-HIGHER_EQUATION",
    "conceptClusterKey": "H15-SA-07-HIGHER_EQUATION",
    "category": "여러 가지 방정식",
    "tags": [
      "사차방정식",
      "인수분해"
    ],
    "content": "서술형4) 사차방정식 $3x^4+ax^3+bx^2-2x+a=0$의 두 근이 $1$, $-1$일 때, 나머지 두 근의 합을 구하시오. (단, $a$, $b$는 상수이고 풀이과정을 자세히 쓰시오) [5점]",
    "choices": [],
    "answer": "$-\\dfrac{2}{3}$",
    "solution": "두 근이 $1$, $-1$이므로 $x=1$과 $x=-1$을 각각 대입하면\n$x=1$: $3+a+b-2+a=0 \\implies 2a+b+1=0$\n$x=-1$: $3-a+b+2+a=0 \\implies b+5=0 \\implies b=-5$\n$b=-5$를 $2a+b+1=0$에 대입하면 $2a-4=0$이므로 $a=2$이다.\n따라서 주어진 사차방정식은 $3x^4+2x^3-5x^2-2x+2=0$이다.\n이 식은 $(x-1)(x+1)=x^2-1$을 인수로 가지므로 나누면\n$$(x^2-1)(3x^2+2x-2)=0$$\n나머지 두 근은 이차방정식 $3x^2+2x-2=0$의 두 근이므로 근과 계수의 관계에 의하여 그 합은 $-\\dfrac{2}{3}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "사차방정식의 두 근을 대입해 계수를 결정한 뒤 인수분해로 얻은 이차방정식에서 나머지 두 근의 합을 구하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수치대입 연립과 다항식 나눗셈, 근과 계수의 관계만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "최고차항 계수를 $3$으로, 두 근을 $1, -1$로 바꾸고 나머지 두 근의 합을 구하도록 목표를 전환한 서술형 심화 문항이다.",
    "level": "상",
    "primaryMethod": "$x=1, -1$을 대입해 $a=2, b=-5$를 구한 뒤 $(x^2-1)$로 나누어 얻은 $3x^2+2x-2=0$에서 두 근의 합을 구한다.",
    "decisiveStep": "$x=-1$을 대입할 때 $-a$와 $+a$가 소거되어 $b=-5$가 즉시 구해지는 구조를 활용한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차·사차방정식",
      "l4": "인수분해형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
      "templateKey": "TPL_H1_HIGHER_FACTOR_ROOT",
      "why": "high1.json H1-RPM-039(DIRECT_ACTIVE): 사차방정식 두 근 대입 후 인수분해를 통한 나머지 두 근의 합 계산"
    },
    "crossConceptKeys": [
      "CC_FACTORIZATION",
      "CC_VIETA_FORMULAS_QUADRATIC"
    ],
    "conditionKeys": [],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "이차방정식",
            "src": "solution",
            "quote": "나머지 두 근은 이차방정식 $3x^2+2x-2=0$의 두 근이므로",
            "evidenceType": "IMPLIED",
            "justification": "사차식을 인수분해해 얻은 이차방정식에 근과 계수의 관계를 적용함"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "(x^2-1)(3x^2+2x-2)=0",
            "evidenceType": "IMPLIED",
            "justification": "두 근 1, -1에 대응하는 인수 x^2-1로 사차식을 인수분해함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "solution",
            "quote": "주어진 사차방정식은 $3x^4+2x^3-5x^2-2x+2=0$이다.",
            "evidenceType": "IMPLIED",
            "justification": "대입으로 구한 계수를 적용한 사차방정식을 사용함"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "두 근 1, -1 대입으로 a, b를 구하고 x^2-1로 나누어 나머지 두 근의 합을 계산함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_HIGHER_FACTOR_ROOT",
    "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
    "rpmPrimaryRecordId": "H1-RPM-039"
  }
];
