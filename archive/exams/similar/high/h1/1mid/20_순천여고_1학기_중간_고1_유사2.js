/* 2020학년도 순천여고 고1 1학기 중간고사 발전형 유사시험지 (유사2) */
window.examTitle = "20_순천여고_1학기_중간_고1_유사2";
window.examDisplayTitle = "20_순천여고_1학기_중간_고1_유사2";
window.examMeta = {
  "stem": "20_순천여고_1학기_중간_고1_유사2",
  "sourceArchiveFile": "original/high/h1/1mid/20_순천여고_1학기_중간_고1_기출.js",
  "examFolder": "1mid",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 23,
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
    "points": 3.6,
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
      "다항식",
      "동류항"
    ],
    "content": "두 다항식 $A$, $B$에 대하여 $A+B=3x^2-2x+5$, $2A-B=3x^2+5x-2$일 때, $3A-(A+2B)$를 계산하면? [3.6점]",
    "choices": [
      "$2x^2-4x-6$",
      "$4x^2+8x-6$",
      "$2x^2+8x+10$",
      "$2x^2+2x-6$",
      "$2x^2+8x-6$"
    ],
    "answer": "⑤",
    "solution": "주어진 두 식을 변끼리 더하면 $3A=6x^2+3x+3$이므로 $A=2x^2+x+1$이다.\n이를 $A+B=3x^2-2x+5$에 대입하면 $B=(3x^2-2x+5)-(2x^2+x+1)=x^2-3x+4$이다.\n한편 $3A-(A+2B)=2A-2B=2(A-B)$이므로\n$$2(A-B)=2\\{(2x^2+x+1)-(x^2-3x+4)\\}=2(x^2+4x-3)=2x^2+8x-6$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식의 연립 합·차 관계에서 각 다항식을 구한 뒤 식을 간단히 하여 계산하는 순수 대수 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "다항식의 소거와 동류항 정리만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다항식의 연립과 괄호 풀기·동류항 정리를 결합한 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$A+B$와 $2A-B$를 더해 $A, B$를 구한 뒤 $3A-(A+2B)=2(A-B)$에 대입해 동류항을 정리한다.",
    "decisiveStep": "$3A-(A+2B)$를 먼저 $2(A-B)$로 줄여 계산 실수를 방지한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 덧셈과 뺄셈",
      "l4": "다항식의 덧셈·뺄셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
      "templateKey": "TPL_H1_POLY_OPERATION_DIRECT",
      "why": "high1.json H1-RPM-002(DIRECT_ACTIVE): 다항식 연립 후 3A-(A+2B) 동류항 정리"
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
            "quote": "두 다항식 $A$, $B$에 대하여"
          }
        ],
        "method": [
          {
            "term": "동류항",
            "src": "solution",
            "quote": "2(x^2+4x-3)=2x^2+8x-6",
            "evidenceType": "IMPLIED",
            "justification": "식의 정리 후 차수별 동류항을 계산함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "$A+B=3x^2-2x+5$"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "연립 덧셈으로 A, B를 구하고 2(A-B)의 동류항을 정리함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_POLY_OPERATION_DIRECT",
    "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
    "rpmPrimaryRecordId": "H1-RPM-002"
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
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_BASIC",
    "conceptClusterKey": "H15-SA-04-COMPLEX_BASIC",
    "category": "복소수",
    "tags": [
      "복소수",
      "켤레복소수"
    ],
    "content": "두 실수 $a$, $b$와 복소수 $z=a+bi$에 대하여 $(1+i)z+2\\overline{z}=8+2i$가 성립할 때, $a^2+b^2$의 값은? (단, $i=\\sqrt{-1}$이고 $\\overline{z}$는 $z$의 켤레복소수이다.) [3.6점]",
    "choices": [
      "$6$",
      "$8$",
      "$9$",
      "$10$",
      "$14$"
    ],
    "answer": "④",
    "solution": "$z=a+bi$, $\\overline{z}=a-bi$를 대입하여 좌변을 정리하면\n$$(1+i)(a+bi)+2(a-bi)=(a-b)+(a+b)i+2a-2bi=(3a-b)+(a-b)i$$\n따라서 $(3a-b)+(a-b)i=8+2i$이고 $a, b$가 실수이므로\n$$3a-b=8,\\quad a-b=2$$\n두 식을 빼면 $2a=6$이므로 $a=3$, $b=1$이다.\n그러므로 $a^2+b^2=3^2+1^2=10$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수와 켤레복소수가 포함된 등식에서 실수부와 허수부를 비교해 미지수를 구하는 순수 대수 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 상등 조건과 연립방정식 풀이만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복소수 $z$와 $\\overline{z}$가 함께 등장하는 등식에 복소수 상등 조건을 적용하는 문항이다.",
    "level": "중하",
    "primaryMethod": "$z=a+bi$, $\\overline{z}=a-bi$를 대입해 $(3a-b)+(a-b)i=8+2i$로 정리한 뒤 실수부와 허수부를 비교한다.",
    "decisiveStep": "실수부와 허수부 비교로 $3a-b=8$, $a-b=2$를 연립해 $a, b$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 뜻",
      "l4": "서로 같은 복소수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION",
      "why": "high1.json H1-RPM-022(DIRECT_ACTIVE): 켤레복소수 포함 등식에서 실수부·허수부 비교"
    },
    "crossConceptKeys": [
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "두 실수 $a$, $b$와"
          }
        ],
        "method": [
          {
            "term": "켤레복소수",
            "src": "stem",
            "quote": "\\overline{z}$는 $z$의 켤레복소수이다."
          }
        ],
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "복소수 $z=a+bi$에 대하여"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "solution",
            "quote": "$a, b$가 실수이므로",
            "evidenceType": "EXPLICIT",
            "justification": "실수 조건에 의해 실수부와 허수부가 각각 같음을 적용함"
          }
        ]
      },
      "reasons": {
        "method": "z와 켤레복소수를 대입해 정리한 뒤 실수부·허수부 상등 조건으로 연립함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "rpmPrimaryRecordId": "H1-RPM-022"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-01",
    "subUnitKey": "H15-SA-01-POLYNOMIAL_DIVISION",
    "conceptClusterKey": "H15-SA-01-POLYNOMIAL_DIVISION",
    "category": "다항식의 연산",
    "tags": [
      "다항식",
      "나머지"
    ],
    "content": "다항식 $P(x)$를 $2x+1$로 나누었을 때의 몫이 $Q(x)$, 나머지가 $R$일 때, 다항식 $xP(x)$를 $x+\\dfrac{1}{2}$로 나누었을 때의 몫과 나머지를 바르게 나타낸 것은? [3.6점]",
    "choices": [
      "몫: $2xQ(x)+R$, 나머지: $-\\dfrac{1}{2}R$",
      "몫: $2xQ(x)$, 나머지: $R$",
      "몫: $2xQ(x)+R$, 나머지: $\\dfrac{1}{2}R$",
      "몫: $xQ(x)+R$, 나머지: $-\\dfrac{1}{2}R$",
      "몫: $2xQ(x)-R$, 나머지: $\\dfrac{1}{2}R$"
    ],
    "answer": "①",
    "solution": "나눗셈의 검산식에 의하여\n$$P(x)=(2x+1)Q(x)+R=2\\left(x+\\dfrac{1}{2}\\right)Q(x)+R$$\n양변에 $x$를 곱하면\n$$xP(x)=2x\\left(x+\\dfrac{1}{2}\\right)Q(x)+Rx$$\n여기서 $Rx=R\\left(x+\\dfrac{1}{2}\\right)-\\dfrac{1}{2}R$이므로\n$$xP(x)=\\left(x+\\dfrac{1}{2}\\right)\\{2xQ(x)+R\\}-\\dfrac{1}{2}R$$\n따라서 몫은 $2xQ(x)+R$, 나머지는 $-\\dfrac{1}{2}R$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "나눗셈 항등식의 양변에 x를 곱한 뒤 일차식 제수로 다시 묶어 몫과 나머지를 구하는 순수 대수 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "나눗셈 항등식 변형만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$xP(x)$에서 생기는 일차항 $Rx$를 제수 $x+\\frac{1}{2}$로 한 번 더 나누어 몫과 나머지를 정확히 분리하는 문항이다.",
    "level": "중",
    "primaryMethod": "검산식 $P(x)=2\\left(x+\\dfrac{1}{2}\\right)Q(x)+R$의 양변에 $x$를 곱하고, $Rx$를 $x+\\dfrac{1}{2}$로 나누어 몫에 편입시킨다.",
    "decisiveStep": "나머지 $Rx$가 일차식 $x+\\dfrac{1}{2}$보다 차수가 작지 않으므로 한 번 더 나누어 상수 나머지 $-\\dfrac{1}{2}R$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 나눗셈",
      "l4": "몫과 나머지"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_DIVISION",
      "templateKey": "TPL_H1_POLY_DIVISION_EXECUTION",
      "why": "high1.json H1-RPM-006(DIRECT_ACTIVE): xP(x)를 변형 제수로 나눈 몫과 나머지 도출"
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
            "quote": "나누었을 때의 몫과 나머지를"
          }
        ],
        "method": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $xP(x)$를 $x+\\dfrac{1}{2}$로 나누었을 때의"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $P(x)$를 $2x+1$로 나누었을 때의"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "나눗셈 항등식에 x를 곱한 뒤 Rx를 제수로 한 번 더 묶어 몫과 나머지를 분리함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_POLY_DIVISION_IDENTITY",
    "problemTypeKey": "PT_H1_POLY_DIVISION",
    "rpmPrimaryRecordId": "H1-RPM-006"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 3.6,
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
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "실근"
    ],
    "content": "이차방정식 $x^2-4x+2=0$의 두 근을 $\\alpha$, $\\beta$라 할 때, $\\dfrac{\\alpha}{\\beta-1}+\\dfrac{\\beta}{\\alpha-1}$의 값을 구하면? [3.6점]",
    "choices": [
      "$4$",
      "$-2$",
      "$-4$",
      "$-8$",
      "$-12$"
    ],
    "answer": "④",
    "solution": "근과 계수의 관계에 의하여 $\\alpha+\\beta=4$, $\\alpha\\beta=2$이다.\n통분하면\n$$\\dfrac{\\alpha}{\\beta-1}+\\dfrac{\\beta}{\\alpha-1}=\\dfrac{\\alpha(\\alpha-1)+\\beta(\\beta-1)}{(\\alpha-1)(\\beta-1)}=\\dfrac{(\\alpha^2+\\beta^2)-(\\alpha+\\beta)}{\\alpha\\beta-(\\alpha+\\beta)+1}$$\n여기서 $\\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta=4^2-2\\cdot 2=12$이므로\n$$\\dfrac{12-4}{2-4+1}=\\dfrac{8}{-1}=-8$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식의 두 근을 통분한 분수 대칭식에 근과 계수의 관계를 적용해 계산하는 순수 대수 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "통분과 대칭식 변형만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분수 형태의 대칭식을 통분해 근의 합과 곱으로 값을 구하는 문항이다.",
    "level": "중하",
    "primaryMethod": "분수식을 통분해 분자 $(\\alpha^2+\\beta^2)-(\\alpha+\\beta)$와 분모 $\\alpha\\beta-(\\alpha+\\beta)+1$에 합과 곱을 대입한다.",
    "decisiveStep": "분모 $(\\alpha-1)(\\beta-1)=2-4+1=-1$의 음수 부호를 정확히 처리한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근의 합·곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE",
      "why": "high1.json H1-RPM-029(DIRECT_ACTIVE): 분수 대칭식 통분 후 근과 계수의 관계 적용"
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
            "quote": "이차방정식 $x^2-4x+2=0$의 두 근을"
          }
        ],
        "method": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "\\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta",
            "evidenceType": "IMPLIED",
            "justification": "두 근의 제곱의 합을 합의 제곱 공식으로 변형함"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2-4x+2=0$의"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "분수식을 통분하고 근과 계수의 관계와 곱셈공식 변형으로 값을 계산함"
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
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 3.6,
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
      "인수분해"
    ],
    "content": "다항식 $(x-2y+1)(x-2y-5)+8$이 $(x-2y+a)(x-2y+b)$로 인수분해될 때, 두 상수 $a$, $b$에 대하여 $a^2+b^2$의 값은? [3.6점]",
    "choices": [
      "$2$",
      "$5$",
      "$10$",
      "$13$",
      "$17$"
    ],
    "answer": "③",
    "solution": "$t=x-2y$로 치환하면\n$$(t+1)(t-5)+8=t^2-4t-5+8=t^2-4t+3=(t-1)(t-3)$$\n따라서 원래 식은 $(x-2y-1)(x-2y-3)$으로 인수분해되므로\n$a, b$는 $-1, -3$이다.\n그러므로 $a^2+b^2=(-1)^2+(-3)^2=1+9=10$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "공통부분을 치환하여 이차식을 인수분해한 뒤 상수항의 제곱의 합을 구하는 순수 대수 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "치환과 이차식 인수분해만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "치환 인수분해 결과를 대칭 값 $a^2+b^2$으로 연결해 확인하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$t=x-2y$로 치환해 $t^2-4t+3$을 인수분해한 뒤 두 상수 $a, b$의 제곱의 합을 구한다.",
    "decisiveStep": "치환 후 전개한 $t^2-4t+3=(t-1)(t-3)$에서 $a, b$의 부호를 정확히 읽는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "이차식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
      "why": "high1.json H1-RPM-017(DIRECT_ACTIVE): 공통부분 치환을 이용한 이차식 인수분해"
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
            "quote": "(x-2y+a)(x-2y+b)$로 인수분해될 때"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "(t-1)(t-3)",
            "evidenceType": "IMPLIED",
            "justification": "공통부분을 t로 치환해 이차식을 인수분해함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $(x-2y+1)(x-2y-5)+8$이"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "x-2y를 치환해 전개·인수분해한 뒤 상수 제곱의 합을 계산함"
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
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 3.8,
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
    "content": "$0\\le x\\le 5$에서 이차함수 $f(x)=-x^2+6x+k$의 최댓값과 최솟값의 곱이 $36$일 때, 양수 $k$의 값을 구하면? [3.8점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$6$"
    ],
    "answer": "③",
    "solution": "$f(x)=-(x-3)^2+k+9$에서 축 $x=3$이 구간 $0\\le x\\le 5$에 속한다.\n위로 볼록한 그래프이므로 $x=3$일 때 최댓값은 $k+9$이고,\n축에서 더 멀리 떨어진 $x=0$일 때 최솟값은 $f(0)=k$이다.\n최댓값과 최솟값의 곱이 $36$이므로\n$$k(k+9)=36 \\implies k^2+9k-36=0 \\implies (k+12)(k-3)=0$$\n$k>0$이므로 $k=3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제한 구간에서 이차함수의 최댓값과 최솟값을 구한 뒤 곱 조건으로 양수 계수를 역산하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "표준형 변환과 이차방정식 풀이만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제한 구간에서 최댓값과 최솟값의 곱으로부터 미정 상수를 역산하는 문항이다.",
    "level": "중하",
    "primaryMethod": "$f(x)=-(x-3)^2+k+9$의 구간 $[0, 5]$ 내 최댓값 $k+9$와 최솟값 $k$의 곱이 $36$임을 푼다.",
    "decisiveStep": "$k>0$ 조건을 적용해 이차방정식 $(k+12)(k-3)=0$에서 $k=3$을 선택한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "high1.json H1-RPM-037(DIRECT_ACTIVE): 제한 구간 최대·최소 곱 조건으로 상수항 역산"
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_POSITIVE_REAL",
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
            "quote": "최댓값과 최솟값의 곱이 $36$일 때"
          }
        ],
        "method": [
          {
            "term": "축",
            "src": "solution",
            "quote": "축 $x=3$이 구간 $0\\le x\\le 5$에 속한다.",
            "evidenceType": "EXPLICIT",
            "justification": "대칭축의 위치와 양 끝점 거리로 최대·최소를 판정함"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $f(x)=-x^2+6x+k$의"
          }
        ],
        "condition": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "최댓값과 최솟값의 곱이 $36$일 때"
          }
        ]
      },
      "reasons": {
        "method": "표준형으로 최대·최소를 구해 곱 방정식을 풀고 양수 k를 선택함"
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
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 3.8,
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
      "거듭제곱"
    ],
    "content": "$(1+i)^n+(1-i)^n=0$을 만족시키는 $50$ 이하의 자연수 $n$의 개수를 구하면? (단, $i=\\sqrt{-1}$) [3.8점]",
    "choices": [
      "$12$",
      "$13$",
      "$14$",
      "$25$",
      "$26$"
    ],
    "answer": "②",
    "solution": "$(1+i)^2=2i$, $(1-i)^2=-2i$이다.\n(i) $n=2k$ (짝수)일 때:\n$$(1+i)^{2k}+(1-i)^{2k}=(2i)^k+(-2i)^k=2^k\\{i^k+(-i)^k\\}$$\n$k$가 홀수이면 $i^k+(-i)^k=0$이므로 성립하고, $k$가 짝수이면 $2^k\\cdot 2(\\pm 1)\\ne 0$이다.\n즉 $n=4m-2$ ($m$은 자연수) 꼴일 때 성립한다.\n(ii) $n=2k+1$ (홀수)일 때:\n$$(1+i)^{2k+1}+(1-i)^{2k+1}=2^k\\{i^k(1+i)+(-i)^k(1-i)\\}$$\n$k$가 짝수이면 $\\pm 2^{k+1}\\ne 0$, $k$가 홀수이면 $\\pm 2^{k+1}\\ne 0$이므로 성립하지 않는다.\n따라서 $1\\le 4m-2\\le 50$에서 $1\\le m\\le 13$이므로 자연수 $n$의 개수는 $13$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 1+i, 1-i의 거듭제곱 합이 0이 되는 자연수 지수의 조건과 개수를 구하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "지수의 짝수·홀수 분류와 i의 거듭제곱 주기성만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 대입 계산을 넘어 $(1+i)^n+(1-i)^n=0$이 성립하는 자연수 지수의 주기를 찾아 개수를 세는 문항이다.",
    "level": "중",
    "primaryMethod": "$(1+i)^2=2i, (1-i)^2=-2i$를 이용해 $n$의 기우성별로 식을 정리하고 $n\\equiv 2\\pmod 4$ 조건을 찾는다.",
    "decisiveStep": "짝수 지수 $n=2k$ 중 $k$가 홀수일 때만 $i^k+(-i)^k=0$이 됨을 판별한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "주기성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
      "templateKey": "TPL_H1_COMPLEX_I_PERIOD",
      "why": "high1.json H1-RPM-025(DIRECT_ACTIVE): (1+i)^n+(1-i)^n=0이 되는 자연수 n의 개수 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "거듭제곱",
            "src": "stem",
            "quote": "(1+i)^n+(1-i)^n=0"
          }
        ],
        "method": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "(단, $i=\\sqrt{-1}$)"
          }
        ],
        "given": [
          {
            "term": "거듭제곱",
            "src": "solution",
            "quote": "(1+i)^2=2i$, $(1-i)^2=-2i$이다.",
            "evidenceType": "IMPLIED",
            "justification": "제곱 계산으로 지수 주기성을 파악함"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "1+i와 1-i의 제곱을 이용해 n의 기우성과 주기 4를 판별하여 개수를 셈"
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
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 3.8,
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
    "content": "이차함수 $y=x^2-4x+5$의 그래프에 접하고 직선 $y=2x-1$과 평행한 직선의 $y$절편을 구하면? [3.8점]",
    "choices": [
      "$4$",
      "$2$",
      "$1$",
      "$-2$",
      "$-4$"
    ],
    "answer": "⑤",
    "solution": "직선 $y=2x-1$과 평행한 직선의 방정식을 $y=2x+k$라 하자.\n이차함수와 직선의 방정식을 연립하면\n$$x^2-4x+5=2x+k \\implies x^2-6x+5-k=0$$\n접하므로 판별식 $D=0$이어야 한다.\n$$\\dfrac{D}{4}=(-3)^2-(5-k)=9-5+k=4+k=0$$\n따라서 구하는 $y$절편은 $k=-4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "주어진 직선과 평행하고 포물선에 접하는 접선의 y절편을 판별식으로 구하는 순수 대수 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "평행선 기울기 설정과 짝수 판별식 계산만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선의 기울기를 평행 조건으로 간접 제시한 뒤 접선의 $y$절편을 구하게 하는 문항이다.",
    "level": "중하",
    "primaryMethod": "평행한 직선을 $y=2x+k$로 놓고 포물선과 연립한 이차방정식의 판별식 $D=0$을 풀어 $k$를 구한다.",
    "decisiveStep": "평행 조건으로부터 직선의 기울기가 $2$임을 먼저 확정한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "접선 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "high1.json H1-RPM-036(DIRECT_ACTIVE): 평행 조건과 포물선 접선 판별식 결합"
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_SIMULTANEOUS_EQUATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2-4x+5$의 그래프에 접하고"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D=0$이어야 한다.",
            "evidenceType": "EXPLICIT",
            "justification": "포물선과 직선이 접하므로 연립방정식의 판별식을 0으로 둠"
          }
        ],
        "given": [
          {
            "term": "그래프",
            "src": "stem",
            "quote": "그래프에 접하고 직선 $y=2x-1$과 평행한"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "평행 조건으로 기울기를 정하고 연립방정식 판별식 D=0으로 y절편을 구함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "rpmPrimaryRecordId": "H1-RPM-036"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4,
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
      "나머지"
    ],
    "content": "다항식 $P(x)$를 $x+1$로 나누었을 때의 나머지가 $-2$이고, $x-2$로 나누었을 때의 나머지가 $7$이다. 다항식 $P(x)+3x$를 $(x+1)(x-2)$로 나누었을 때의 나머지를 $R(x)$라 할 때, $R(3)$의 값은? [4점]",
    "choices": [
      "$19$",
      "$17$",
      "$15$",
      "$13$",
      "$10$"
    ],
    "answer": "①",
    "solution": "나머지정리에 의하여 $P(-1)=-2$, $P(2)=7$이다.\n$P(x)+3x$를 이차식 $(x+1)(x-2)$로 나누었을 때의 몫을 $Q(x)$, 나머지를 $R(x)=ax+b$ ($a, b$는 상수)라 하면\n$$P(x)+3x=(x+1)(x-2)Q(x)+ax+b$$\n양변에 $x=-1$을 대입하면 $P(-1)-3=-a+b \\implies -a+b=-5$\n양변에 $x=2$를 대입하면 $P(2)+6=2a+b \\implies 2a+b=13$\n두 식을 빼면 $3a=18$이므로 $a=6$, $b=1$이다.\n따라서 $R(x)=6x+1$이므로 $R(3)=6\\cdot 3+1=19$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "나머지정리 조건을 변형 다항식 P(x)+3x의 나눗셈 항등식에 적용해 나머지를 구하는 순수 대수 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "나머지정리와 수치대입 연립방정식만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "피제다항식이 $P(x)+3x$로 변형되어 수치대입 시 일차항의 영향을 반영해야 하는 문항이다.",
    "level": "중",
    "primaryMethod": "$P(-1)=-2, P(2)=7$을 구한 뒤 $P(x)+3x=(x+1)(x-2)Q(x)+ax+b$에 $x=-1, 2$를 대입해 $R(x)$를 구한다.",
    "decisiveStep": "나누어지는 식이 $P(x)+3x$이므로 수치대입 시 $+3x$ 항의 값을 함께 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "일차식으로 나눈 나머지"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "high1.json H1-RPM-009(DIRECT_ACTIVE): 나머지정리를 변형 다항식 P(x)+3x의 이차식 나눗셈에 적용"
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
            "quote": "나누었을 때의 나머지를 $R(x)$라 할 때"
          }
        ],
        "method": [
          {
            "term": "나머지정리",
            "src": "solution",
            "quote": "나머지정리에 의하여 $P(-1)=-2$, $P(2)=7$이다.",
            "evidenceType": "EXPLICIT",
            "justification": "일차식으로 나눈 나머지 조건에 나머지정리를 적용함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $P(x)+3x$를"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "나머지정리로 P(-1), P(2)를 구한 뒤 P(x)+3x 항등식에 수치대입함"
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
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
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
      "실수",
      "음수의 제곱근"
    ],
    "content": "$0$이 아닌 두 실수 $a$, $b$가 $\\dfrac{\\sqrt{b}}{\\sqrt{a}}=-\\sqrt{\\dfrac{b}{a}}$를 만족시킬 때, $\\sqrt{a^2}+\\sqrt{(a-b)^2}-|2b|$를 간단히 하면? [4점]",
    "choices": [
      "$-2a+b$",
      "$-2a-b$",
      "$2a-b$",
      "$b$",
      "$-3b$"
    ],
    "answer": "②",
    "solution": "$0$이 아닌 두 실수 $a, b$에 대하여 $\\dfrac{\\sqrt{b}}{\\sqrt{a}}=-\\sqrt{\\dfrac{b}{a}}$가 성립하므로\n$$a<0,\\quad b>0$$\n따라서 $a-b<0$이다.\n각 항의 부호를 판정하여 절댓값을 풀면\n$$\\sqrt{a^2}=|a|=-a,\\quad \\sqrt{(a-b)^2}=|a-b|=-(a-b)=-a+b,\\quad |2b|=2b$$\n그러므로\n$$\\sqrt{a^2}+\\sqrt{(a-b)^2}-|2b|=-a+(-a+b)-2b=-2a-b$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "음수의 제곱근 나눗셈 조건으로부터 두 실수의 부호를 판별하고 절댓값·제곱근 식을 간단히 하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "부호 판정과 절댓값 정리만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱근 나눗셈의 음수 부호 조건으로 $a<0, b>0$을 판정해 절댓값 식을 정리하는 문항이다.",
    "level": "중",
    "primaryMethod": "$\\dfrac{\\sqrt{b}}{\\sqrt{a}}=-\\sqrt{\\dfrac{b}{a}}$에서 $a<0, b>0$을 이끌어낸 뒤 각 제곱근을 절댓값으로 바꾸어 부호를 정리한다.",
    "decisiveStep": "분모가 음수, 분자가 양수일 때만 나눗셈에서 음의 부호가 생김을 정확히 판정한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "복소수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
      "templateKey": "TPL_H1_COMPLEX_REAL_IMAG_CONSTRAINT",
      "why": "high1.json H1-RPM-026(DIRECT_ACTIVE): 음수 제곱근 나눗셈 조건으로 부호 판정 및 식 간단히 하기"
    },
    "crossConceptKeys": [
      "CC_VARIABLE_SIGN"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "$0$이 아닌 두 실수 $a$, $b$가"
          }
        ],
        "method": [
          {
            "term": "절댓값",
            "src": "solution",
            "quote": "각 항의 부호를 판정하여 절댓값을 풀면",
            "evidenceType": "EXPLICIT",
            "justification": "근호 안의 제곱을 절댓값으로 바꾼 뒤 부호에 따라 전개함"
          }
        ],
        "given": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "$0$이 아닌 두 실수 $a$, $b$가"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "음수의 제곱근 나눗셈 성질로 부호를 정하고 절댓값을 풀어 식을 간단히 함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_COMPLEX_CONDITION_EQUATION_SIGN",
    "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
    "rpmPrimaryRecordId": "H1-RPM-026"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4,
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
      "축"
    ],
    "content": "이차함수 $y=-2x^2+ax+b$의 그래프가 점 $(1, 3)$을 지나고, $x=2$일 때 최댓값 $M$을 가진다. 이때 $a+b+M$의 값을 구하면? (단, $a$, $b$는 상수) [4점]",
    "choices": [
      "$6$",
      "$10$",
      "$12$",
      "$14$",
      "$16$"
    ],
    "answer": "②",
    "solution": "이차함수 $y=-2x^2+ax+b$가 $x=2$에서 최댓값을 가지므로 축의 방정식은 $x=\\dfrac{a}{4}=2$이다.\n따라서 $a=8$이다.\n그래프가 점 $(1, 3)$을 지나므로 대입하면\n$$3=-2(1)^2+8(1)+b \\implies b=-3$$\n그러므로 $y=-2x^2+8x-3=-2(x-2)^2+5$이고, 최댓값은 $M=5$이다.\n따라서 $a+b+M=8+(-3)+5=10$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "최댓값을 갖는 x좌표와 지나는 한 점의 좌표로부터 이차함수의 계수와 최댓값을 구하는 순수 대수 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "축의 방정식과 점 대입만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "최솟값이 주어진 기존 형태에서 축과 한 점의 좌표로 최댓값 $M$까지 함께 구하는 문항이다.",
    "level": "중하",
    "primaryMethod": "축 $x=\\dfrac{a}{4}=2$에서 $a=8$을 구하고, 점 $(1, 3)$을 대입해 $b$와 최댓값 $M$을 순서대로 구한다.",
    "decisiveStep": "축의 방정식으로부터 $a$를 먼저 확정하면 $b$와 $M$이 연쇄적으로 결정된다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "high1.json H1-RPM-037(DIRECT_ACTIVE): 축과 지나는 점 조건으로 이차함수 계수 및 최댓값 결정"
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
            "term": "최댓값",
            "src": "stem",
            "quote": "$x=2$일 때 최댓값 $M$을 가진다."
          }
        ],
        "method": [
          {
            "term": "축",
            "src": "solution",
            "quote": "축의 방정식은 $x=\\dfrac{a}{4}=2$이다.",
            "evidenceType": "EXPLICIT",
            "justification": "이차함수가 최대가 되는 x좌표가 대칭축임을 이용함"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=-2x^2+ax+b$의 그래프가"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "최대 지점으로 대칭축 a를 구하고 점 대입으로 b와 최댓값 M을 계산함"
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
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4,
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
      "교점",
      "유리수"
    ],
    "content": "유리수 $a$, $b$에 대하여 이차함수 $y=x^2+ax+b$의 그래프와 직선 $y=2x-1$이 서로 다른 두 점 $P$, $Q$에서 만난다. 점 $P$의 $x$좌표가 $1+\\sqrt{5}$일 때, 선분 $PQ$의 길이를 구하면? [4점]",
    "choices": [
      "$2\\sqrt{5}$",
      "$4\\sqrt{5}$",
      "$10$",
      "$12$",
      "$100$"
    ],
    "answer": "③",
    "solution": "이차함수와 직선의 교점의 $x$좌표는 방정식\n$$x^2+ax+b=2x-1 \\implies x^2+(a-2)x+(b+1)=0$$\n의 두 실근이다.\n계수가 모두 유리수이므로 한 근이 $1+\\sqrt{5}$이면 다른 한 근(점 $Q$의 $x$좌표)은 $1-\\sqrt{5}$이다.\n따라서 두 점 $P$, $Q$는 직선 $y=2x-1$ 위의 점이므로\n$x_P-x_Q=(1+\\sqrt{5})-(1-\\sqrt{5})=2\\sqrt{5}$,\n$y_P-y_Q=2(x_P-x_Q)=4\\sqrt{5}$이다.\n그러므로 선분 $PQ$의 길이는\n$$\\overline{PQ}=\\sqrt{(2\\sqrt{5})^2+(4\\sqrt{5})^2}=\\sqrt{20+80}=\\sqrt{100}=10$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "유리계수 이차방정식의 켤레근 성질로 두 교점의 좌표를 구하고 두 점 사이의 거리를 계산하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "켤레근 성질과 두 점 사이의 거리 공식만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "계수 합 $a+b$ 대신 두 교점 사이의 선분 길이 $\\overline{PQ}$를 구하도록 목표를 전환한 문항이다.",
    "level": "중",
    "primaryMethod": "유리계수 연립방정식의 켤레근 성질로 점 $Q$의 $x$좌표 $1-\\sqrt{5}$를 구한 뒤 직선 위 두 점의 거리를 계산한다.",
    "decisiveStep": "두 교점이 기울기 $2$인 직선 위에 있으므로 $\\Delta y=2\\Delta x$를 이용해 $\\overline{PQ}$를 바로 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "교점 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "high1.json H1-RPM-035(DIRECT_ACTIVE): 유리계수 켤레근 성질과 교점 간 거리 계산"
    },
    "crossConceptKeys": [
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_REAL_ROOTS"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "교점",
            "src": "solution",
            "quote": "이차함수와 직선의 교점의 $x$좌표는",
            "evidenceType": "IMPLIED",
            "justification": "두 교점의 x좌표를 연립방정식의 두 근으로 구함"
          }
        ],
        "method": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2+ax+b$의 그래프와"
          }
        ],
        "given": [
          {
            "term": "그래프",
            "src": "stem",
            "quote": "직선 $y=2x-1$이 서로 다른 두 점 $P$, $Q$에서 만난다."
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "유리계수 켤레근으로 다른 교점의 x좌표를 구하고 직선 위 두 점의 거리를 계산함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "rpmPrimaryRecordId": "H1-RPM-035"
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
      "인수정리"
    ],
    "content": "삼차방정식 $x^3-4x^2+7x-4=0$의 두 허근을 $\\alpha$, $\\beta$라 할 때, $\\alpha^3+\\beta^3+\\alpha\\beta$의 값을 구하면? [4점]",
    "choices": [
      "$-5$",
      "$-1$",
      "$3$",
      "$7$",
      "$31$"
    ],
    "answer": "①",
    "solution": "$f(x)=x^3-4x^2+7x-4$라 하면 $f(1)=1-4+7-4=0$이므로 $x-1$을 인수로 가진다.\n조립제법으로 인수분해하면\n$$(x-1)(x^2-3x+4)=0$$\n$x^2-3x+4=0$의 판별식은 $D=(-3)^2-4\\cdot 1\\cdot 4=-7<0$이므로 두 허근 $\\alpha, \\beta$는 이차방정식 $x^2-3x+4=0$의 두 근이다.\n근과 계수의 관계에 의하여 $\\alpha+\\beta=3$, $\\alpha\\beta=4$이므로\n$$\\alpha^3+\\beta^3+\\alpha\\beta=(\\alpha+\\beta)^3-3\\alpha\\beta(\\alpha+\\beta)+\\alpha\\beta=3^3-3\\cdot 4\\cdot 3+4=27-36+4=-5$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차방정식을 인수정리로 인수분해하여 허근을 갖는 이차방정식을 분리하고 대칭식의 값을 구하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해와 근과 계수의 관계만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인수정리로 실근을 분리하고 허근을 갖는 이차인수에 근과 계수의 관계 및 세제곱 합 공식을 결합하는 문항이다.",
    "level": "중상",
    "primaryMethod": "$x=1$을 대입해 $(x-1)(x^2-3x+4)=0$으로 인수분해하고, $x^2-3x+4=0$에 근과 계수의 관계를 적용한다.",
    "decisiveStep": "삼차방정식 전체의 근과 계수가 아니라 허근을 만드는 이차인수 $x^2-3x+4=0$에서 합과 곱을 읽는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차·사차방정식",
      "l4": "인수분해형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
      "templateKey": "TPL_H1_HIGHER_FACTOR_ROOT",
      "why": "high1.json H1-RPM-039(DIRECT_ACTIVE): 삼차방정식 인수분해 후 허근 이차인수의 대칭식 계산"
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_FACTORIZATION",
      "CC_VIETA_FORMULAS_QUADRATIC",
      "CC_FACTOR_THEOREM"
    ],
    "conditionKeys": [],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "(\\alpha+\\beta)^3-3\\alpha\\beta(\\alpha+\\beta)+\\alpha\\beta",
            "evidenceType": "IMPLIED",
            "justification": "세제곱의 합을 곱셈공식 변형으로 전개함"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "조립제법으로 인수분해하면",
            "evidenceType": "EXPLICIT",
            "justification": "인수정리와 조립제법으로 이차인수를 분리함"
          }
        ],
        "given": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식은 $D=(-3)^2-4\\cdot 1\\cdot 4=-7<0$이므로",
            "evidenceType": "EXPLICIT",
            "justification": "이차인수의 두 근이 허근임을 판별식으로 확인함"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "인수정리로 실근 x=1을 분리하고 허근 이차방정식에 근과 계수의 관계를 적용함"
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
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.2,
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
      "판별식",
      "항등식"
    ],
    "content": "이차함수 $y=x^2-2(k+a)x+k^2+b$의 그래프가 실수 $k$의 값에 관계없이 항상 직선 $y=4x-2k$에 접할 때, 두 실수 $a$, $b$에 대하여 $ab$의 값을 구하면? [4.2점]",
    "choices": [
      "$-1$",
      "$-2$",
      "$-4$",
      "$-5$",
      "$-9$"
    ],
    "answer": "①",
    "solution": "이차함수와 직선의 방정식을 연립하면\n$$x^2-2(k+a)x+k^2+b=4x-2k \\implies x^2-2(k+a+2)x+k^2+2k+b=0$$\n항상 접하므로 판별식 $D=0$이어야 한다.\n$$\\dfrac{D}{4}=(k+a+2)^2-(k^2+2k+b)=2(a+1)k+\\{(a+2)^2-b\\}=0$$\n이 등식이 실수 $k$의 값에 관계없이 항상 성립하므로\n$$a+1=0,\\quad (a+2)^2-b=0$$\n따라서 $a=-1$, $b=(-1+2)^2=1$이므로 $ab=(-1)\\cdot 1=-1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "포물선과 매개변수 포함 직선의 접선 조건을 k에 대한 항등식으로 풀어 두 상수의 곱을 구하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "연립방정식 판별식과 항등식 계수 비교만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x$축 접선에서 매개변수 포함 직선과의 항상 접할 조건으로 발전시킨 문항이다.",
    "level": "중",
    "primaryMethod": "포물선과 직선을 연립한 뒤 판별식 $\\dfrac{D}{4}=0$을 $k$에 대해 정리하여 항등식 조건으로 $a, b$를 구한다.",
    "decisiveStep": "$x$축이 아닌 직선 $y=4x-2k$와 연립할 때 우변의 $-2k$ 항까지 빠짐없이 이항해 판별식을 세운다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "접선 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "high1.json H1-RPM-036(DIRECT_ACTIVE): 매개변수 k 포함 직선과 포물선의 항상 접할 조건"
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_IDENTITY_IN_PARAMETER",
      "CC_SIMULTANEOUS_EQUATION"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_DOUBLE_ROOT",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2-2(k+a)x+k^2+b$의 그래프가"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D=0$이어야 한다.",
            "evidenceType": "EXPLICIT",
            "justification": "항상 접하므로 연립방정식의 판별식을 0으로 둠"
          }
        ],
        "given": [
          {
            "term": "그래프",
            "src": "stem",
            "quote": "항상 직선 $y=4x-2k$에 접할 때"
          }
        ],
        "condition": [
          {
            "term": "항등식",
            "src": "solution",
            "quote": "실수 $k$의 값에 관계없이 항상 성립하므로",
            "evidenceType": "IMPLIED",
            "justification": "k에 대한 항등식으로 계수와 상수항을 0으로 놓음"
          }
        ]
      },
      "reasons": {
        "method": "직선과 연립한 뒤 판별식 D/4=0을 k의 항등식으로 풀어 a, b를 구함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_DISCRIMINANT_PARAMETER_IDENTITY",
    "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
    "rpmPrimaryRecordId": "H1-RPM-036"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.2,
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
      "실수",
      "판별식"
    ],
    "content": "연립방정식 $\\begin{cases}x-y=4\\\\x^2+y^2=2k+2\\end{cases}$를 만족시키는 실수 $x$, $y$가 존재하지 않도록 하는 자연수 $k$의 개수를 구하면? [4.2점]",
    "choices": [
      "$5$",
      "$4$",
      "$3$",
      "$2$",
      "$1$"
    ],
    "answer": "④",
    "solution": "$x-y=4$에서 $x=y+4$를 두 번째 식에 대입하면\n$$(y+4)^2+y^2=2k+2 \\implies 2y^2+8y+14-2k=0 \\implies y^2+4y+7-k=0$$\n이 $y$에 대한 이차방정식이 실근을 갖지 않아야 실수 $x, y$가 존재하지 않으므로 판별식 $D<0$이어야 한다.\n$$\\dfrac{D}{4}=2^2-(7-k)=k-3<0 \\implies k<3$$\n따라서 자연수 $k$는 $1, 2$의 $2$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연립방정식의 실수해가 존재하지 않을 조건을 이차방정식의 판별식 D<0으로 바꾸어 자연수 개수를 구하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대입 소거와 판별식 부등식 풀이만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실수해 존재 조건을 부재 조건($D<0$)으로 반전시키고 자연수 개수를 묻는 문항이다.",
    "level": "중",
    "primaryMethod": "$x=y+4$를 대입해 얻은 이차방정식 $y^2+4y+7-k=0$의 판별식 $D<0$에서 자연수 $k$를 센다.",
    "decisiveStep": "실수해가 존재하지 않을 조건이므로 $D\\ge 0$이 아니라 $D<0$을 적용한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "연립방정식",
      "l4": "이차식이 포함된 연립방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_SYSTEM_EQUATION",
      "templateKey": "TPL_H1_SYSTEM_DIRECT",
      "why": "high1.json H1-RPM-041(DIRECT_ACTIVE): 연립이차방정식의 실수해 부재 조건 D<0"
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_REAL_ROOTS",
      "COND_NATURAL_NUMBER",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "만족시키는 실수 $x$, $y$가 존재하지 않도록"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D<0$이어야 한다.",
            "evidenceType": "EXPLICIT",
            "justification": "실근이 없어야 하므로 짝수 판별식 D/4<0을 적용함"
          }
        ],
        "given": [
          {
            "term": "연립방정식",
            "src": "stem",
            "quote": "연립방정식 $\\begin{cases}x-y=4\\\\x^2+y^2=2k+2\\end{cases}$를"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "대입 소거 후 이차방정식의 허근 조건 D/4<0을 풀어 자연수 개수를 셈"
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
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-SYSTEM_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-SYSTEM_INEQUALITY",
    "category": "여러 가지 부등식",
    "tags": [
      "연립부등식",
      "정수"
    ],
    "content": "연립부등식 $x+2\\le 2x-1<x+a$를 만족시키는 정수 $x$가 정확히 $3$개가 되도록 하는 정수 $a$의 값을 구하면? [4.2점]",
    "choices": [
      "$6$",
      "$5$",
      "$4$",
      "$3$",
      "$2$"
    ],
    "answer": "②",
    "solution": "주어진 연립부등식은 두 부등식 $x+2\\le 2x-1$과 $2x-1<x+a$의 공통 범위이다.\n첫 번째 부등식에서 $x\\ge 3$이고, 두 번째 부등식에서 $x<a+1$이다.\n따라서 해는 $3\\le x<a+1$이다.\n이 범위에 속하는 정수 $x$가 정확히 $3$개이려면 $x=3, 4, 5$만 포함되어야 하므로\n$$5<a+1\\le 6 \\implies 4<a\\le 5$$\n따라서 정수 $a$의 값은 $5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연립일차부등식의 해 구간에 포함되는 정수해 개수가 3개가 되도록 미정 상수의 경계를 정하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "부등식 풀이와 경계 등호 판정만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "해 부재 조건 대신 정수해가 정확히 $3$개가 되는 미정 상수 $a$의 경계 등호를 판정하는 문항이다.",
    "level": "중",
    "primaryMethod": "연립부등식을 $3\\le x<a+1$로 정리한 뒤 정수 $3, 4, 5$만 들어가도록 $5<a+1\\le 6$을 세운다.",
    "decisiveStep": "오른쪽 경계가 열린 부등식 $x<a+1$이므로 $a+1=6$일 때 $5$까지 포함되고 $6$은 제외됨을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "연립일차부등식",
      "l4": "정수해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
      "templateKey": "TPL_H1_LINEAR_INEQUALITY_PARAMETER_INTEGER",
      "why": "high1.json H1-RPM-046(DIRECT_ACTIVE): 연립일차부등식 정수해 3개 조건 경계 판정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER",
      "COND_RESTRICTED_INTERVAL",
      "COND_INEQUALITY_CONSTRAINT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "정수 $x$가 정확히 $3$개가 되도록"
          }
        ],
        "method": [
          {
            "term": "연립부등식",
            "src": "stem",
            "quote": "연립부등식 $x+2\\le 2x-1<x+a$를"
          }
        ],
        "given": [
          {
            "term": "정수",
            "src": "solution",
            "quote": "정수 $x$가 정확히 $3$개이려면 $x=3, 4, 5$만 포함되어야 하므로",
            "evidenceType": "EXPLICIT",
            "justification": "3<=x<a+1에서 3부터 연속한 3개의 정수 범위를 설정함"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "연립부등식 해 3<=x<a+1에서 정수해가 3, 4, 5만 되도록 경계 부등식을 세움"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_LINEAR_INEQUALITY_PARAMETER_INTEGER",
    "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
    "rpmPrimaryRecordId": "H1-RPM-046"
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
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-ABSOLUTE_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-SYSTEM_INEQUALITY",
    "category": "여러 가지 부등식",
    "tags": [
      "절댓값",
      "부등식",
      "해"
    ],
    "content": "부등식 $|ax+2|\\ge 4$의 해가 $x\\le -1$ 또는 $x\\ge b$일 때, 두 실수 $a$, $b$에 대하여 $a+b$의 값을 구하면? (단, $a<0$) [4.5점]",
    "choices": [
      "$-6$",
      "$-5$",
      "$-2$",
      "$-1$",
      "$1$"
    ],
    "answer": "⑤",
    "solution": "$|ax+2|\\ge 4$에서 $ax+2\\le -4$ 또는 $ax+2\\ge 4$이므로 $ax\\le -6$ 또는 $ax\\ge 2$이다.\n$a<0$이므로 양변을 $a$로 나누면 부등호의 방향이 바뀌어\n$$x\\le \\dfrac{2}{a} \\text{ 또는 } x\\ge -\\dfrac{6}{a}$$\n주어진 해가 $x\\le -1$ 또는 $x\\ge b$이므로\n$$\\dfrac{2}{a}=-1 \\implies a=-2$$\n따라서 $b=-\\dfrac{6}{a}=-\\dfrac{6}{-2}=3$이다.\n그러므로 $a+b=-2+3=1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "음수 계수를 포함한 절댓값 바깥쪽 부등식의 해 경계값으로부터 두 실수를 구하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "절댓값 부등식 풀이와 음수 나눗셈 부등호 전환만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부등호 방향을 반전시키고 음수 나눗셈에 따른 좌우 경계 교차까지 판별하는 문항이다.",
    "level": "중",
    "primaryMethod": "$ax\\le -6$ 또는 $ax\\ge 2$를 음수 $a$로 나누어 부등호 방향을 바꾼 뒤 경계값 $-1$과 $b$에 대응시킨다.",
    "decisiveStep": "$a<0$으로 나눌 때 $ax\\ge 2$가 $x\\le \\dfrac{2}{a}$로 바뀌어 왼쪽 경계 $-1$에 대응됨을 놓치지 않는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "연립일차부등식",
      "l4": "해의 범위"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
      "templateKey": "TPL_H1_LINEAR_INEQUALITY_INTERVAL",
      "why": "high1.json H1-RPM-045(DIRECT_ACTIVE): 음수 계수 절댓값 부등식(|ax+2|>=4) 해 경계 비교"
    },
    "crossConceptKeys": [
      "CC_VARIABLE_SIGN"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT",
      "COND_INEQUALITY_CONSTRAINT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "해",
            "src": "stem",
            "quote": "해가 $x\\le -1$ 또는 $x\\ge b$일 때"
          }
        ],
        "method": [
          {
            "term": "절댓값",
            "src": "stem",
            "quote": "부등식 $|ax+2|\\ge 4$의"
          }
        ],
        "given": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "두 실수 $a$, $b$에 대하여"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "절댓값 바깥 범위 부등식을 풀고 음수 a로 나눌 때 부등호 방향 전환을 적용함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_ABSOLUTE_DIRECT_INTERVAL",
    "problemTypeKey": "PT_H1_ABSOLUTE_VALUE_EQUATION_INEQUALITY",
    "rpmPrimaryRecordId": "H1-RPM-045"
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
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "최댓값"
    ],
    "content": "밑변 $BC$의 길이가 $8$이고 높이가 $6$인 삼각형 $ABC$에 내접하는 직사각형 $PQRS$가 있다. 직사각형 $PQRS$의 넓이가 최대일 때, 이 직사각형의 둘레의 길이를 구하면? (단, 두 점 $Q$, $R$은 변 $BC$ 위에 있고, 두 점 $P$, $S$는 각각 변 $AB$, $AC$ 위에 있다.) [4.5점]",
    "choices": [
      "$4$",
      "$7$",
      "$10$",
      "$12$",
      "$14$"
    ],
    "answer": "⑤",
    "solution": "$\\overline{QR}=\\overline{PS}=x$, $\\overline{PQ}=\\overline{SR}=y$라 하면 $\\triangle APS\\sim\\triangle ABC$이므로\n$$x:8=(6-y):6 \\implies 6x=48-8y \\implies y=6-\\dfrac{3}{4}x$$\n($0<x<8$, $0<y<6$)\n직사각형 $PQRS$의 넓이를 $S$라 하면\n$$S=xy=x\\left(6-\\dfrac{3}{4}x\\right)=-\\dfrac{3}{4}x^2+6x=-\\dfrac{3}{4}(x-4)^2+12$$\n따라서 $0<x<8$에서 넓이 $S$는 $x=4$일 때 최댓값 $12$를 가진다.\n이때 $y=6-\\dfrac{3}{4}\\cdot 4=3$이므로 직사각형 $PQRS$의 둘레의 길이는\n$$2(x+y)=2(4+3)=14$$",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "삼각형 ABC(밑변 8, 높이 6)와 그 내부에 내접하는 직사각형 PQRS 및 높이 수선 치수선이 포함된 기하 도형이 필요함",
      "constructionSpec": {
        "kind": "triangle_inscribed_rectangle",
        "triangle": {
          "A": [
            3.2,
            6
          ],
          "B": [
            0,
            0
          ],
          "C": [
            8,
            0
          ]
        },
        "inscribedRect": {
          "P": [
            1.6,
            3
          ],
          "Q": [
            1.6,
            0
          ],
          "R": [
            5.6,
            0
          ],
          "S": [
            5.6,
            3
          ]
        },
        "altitude": {
          "from": [
            3.2,
            6
          ],
          "to": [
            3.2,
            0
          ],
          "style": "dashed",
          "rightAngle": true,
          "label": "6"
        },
        "baseLabel": {
          "segment": "BC",
          "label": "8"
        },
        "fill": "none"
      }
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "닮음비로 두 변의 관계식을 세운 뒤 이차함수 최댓값 지점의 둘레를 구하는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "빈칸 추론 형식을 직접 서술·계산형으로 바꾸고 넓이 최대 순간의 둘레를 구하도록 목표를 전환한 문항이다.",
    "level": "중",
    "primaryMethod": "$\\triangle APS\\sim\\triangle ABC$의 닮음비로 $y=6-\\dfrac{3}{4}x$를 세우고, 넓이 $xy$가 최대가 되는 $x, y$에서 둘레를 구한다.",
    "decisiveStep": "넓이 최댓값 $12$ 자체가 아니라 그 순간의 직사각형 둘레 $2(x+y)$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "조건식 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_MODEL",
      "why": "high1.json H1-RPM-038(DIRECT_ACTIVE): 삼각형 내접 직사각형 넓이 최대 조건의 둘레 계산"
    },
    "crossConceptKeys": [
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA",
      "CC_COMPLEX_CONJUGATE_PROPERTIES",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "이차함수",
            "src": "solution",
            "quote": "S=xy=x\\left(6-\\dfrac{3}{4}x\\right)=-\\dfrac{3}{4}x^2+6x=-\\dfrac{3}{4}(x-4)^2+12",
            "evidenceType": "IMPLIED",
            "justification": "넓이를 x에 대한 이차함수로 표현해 최대 지점을 찾음"
          }
        ],
        "method": [
          {
            "term": "최댓값",
            "src": "solution",
            "quote": "$x=4$일 때 최댓값 $12$를 가진다.",
            "evidenceType": "EXPLICIT",
            "justification": "완전제곱식 변형으로 넓이 최댓값이 되는 x를 구함"
          }
        ],
        "given": [
          {
            "term": "삼각형",
            "src": "stem",
            "quote": "삼각형 $ABC$에 내접하는 직사각형 $PQRS$가 있다."
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "닮음비로 y를 x로 나타낸 뒤 이차함수 최대가 되는 x, y로 둘레를 계산함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_MODEL",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "rpmPrimaryRecordId": "H1-RPM-038"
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
      "최솟값",
      "실수"
    ],
    "content": "실수 $x$, $y$가 $x+y^2=3$을 만족시킬 때, $x^2+4y^2-4x+5$의 최솟값을 구하면? [4.5점]",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$4$",
      "$5$"
    ],
    "answer": "③",
    "solution": "$x+y^2=3$에서 $y^2=3-x$이고, $y$가 실수이므로 $y^2=3-x\\ge 0$, 즉 $x\\le 3$이다.\n주어진 식에 $y^2=3-x$를 대입하면\n$$x^2+4(3-x)-4x+5=x^2-8x+17=(x-4)^2+1$$\n이 이차함수의 축은 $x=4$이지만 정의역이 $x\\le 3$이므로, $x\\le 3$에서 이 함수는 감소한다.\n따라서 $x=3$일 때 최솟값 $(3-4)^2+1=2$를 가진다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "실수 제곱의 비음수 조건으로 x의 상한을 구한 뒤 축이 구간 밖에 있는 이차함수의 최솟값을 구하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "변수 소거와 제한 범위 이차함수 최솟값 판정만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "축 $x=4$를 숨은 범위 $x\\le 3$ 바깥에 배치해 경계 $x=3$에서 최솟값이 나오도록 설계한 문항이다.",
    "level": "중",
    "primaryMethod": "$y^2=3-x\\ge 0$에서 $x\\le 3$을 구한 뒤, $(x-4)^2+1$의 축 $x=4$가 범위 밖에 있으므로 $x=3$에서 최솟값을 구한다.",
    "decisiveStep": "축 $x=4$가 $x\\le 3$에 포함되지 않으므로 꼭짓점 값 $1$이 최솟값이 아님을 판정한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "조건식 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_MODEL",
      "why": "high1.json H1-RPM-038(DIRECT_ACTIVE): y^2>=0 숨은 범위와 축 이탈 이차함수 최솟값"
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "최솟값을 구하면?"
          }
        ],
        "method": [
          {
            "term": "축",
            "src": "solution",
            "quote": "이 이차함수의 축은 $x=4$이지만",
            "evidenceType": "EXPLICIT",
            "justification": "축 x=4와 제한 범위 x<=3의 위치 관계를 비교해 최솟값을 구함"
          }
        ],
        "given": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 $x$, $y$가 $x+y^2=3$을 만족시킬 때"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "y^2>=0에서 x<=3을 도출하고 축이 범위 밖임을 확인해 경계에서 최솟값을 구함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_MODEL",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "rpmPrimaryRecordId": "H1-RPM-038"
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
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": "H15-SA-02-REMAINDER_FACTOR",
    "category": "항등식과 나머지정리",
    "tags": [
      "다항식",
      "나머지정리",
      "인수분해"
    ],
    "content": "자연수 $n$에 대하여 다항식 $x^n(x^2+ax+b)$를 $(x-2)^2$으로 나누었을 때의 나머지가 $2^n(x-2)$일 때, 상수 $a$, $b$에 대하여 $ab$의 값을 구하면? [4.5점]",
    "choices": [
      "$6$",
      "$3$",
      "$-3$",
      "$-6$",
      "$-9$"
    ],
    "answer": "④",
    "solution": "나눗셈의 몫을 $Q(x)$라 하면\n$$x^n(x^2+ax+b)=(x-2)^2Q(x)+2^n(x-2)$$\n양변에 $x=2$를 대입하면 $2^n(4+2a+b)=0$이므로 $b=-2a-4$이다.\n이를 대입하면 $x^2+ax+b=x^2+ax-2a-4=(x-2)(x+a+2)$이므로\n$$x^n(x-2)(x+a+2)=(x-2)^2Q(x)+2^n(x-2)$$\n양변을 $x-2$로 나누면\n$$x^n(x+a+2)=(x-2)Q(x)+2^n$$\n다시 양변에 $x=2$를 대입하면 $2^n(a+4)=2^n$이므로 $a+4=1$, 즉 $a=-3$이다.\n따라서 $b=-2(-3)-4=2$이므로 $ab=(-3)\\cdot 2=-6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "완전제곱식으로 나눈 나머지 조건에서 인수정리로 x-2를 약분한 뒤 다시 대입해 두 계수를 구하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해와 약분 후 재대입만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "나머지 계수를 $2^{n+1}$에서 $2^n$으로 변화시키고 두 상수의 곱 $ab$를 구하도록 설계한 심화 문항이다.",
    "level": "상",
    "primaryMethod": "$x=2$를 대입해 $x^2+ax+b=(x-2)(x+a+2)$로 인수분해하고, 양변에서 $x-2$를 약분한 뒤 다시 $x=2$를 대입한다.",
    "decisiveStep": "나머지가 $2^n(x-2)$이므로 $x-2$로 약분한 우변의 상수항이 $2^{n+1}$이 아니라 $2^n$임에 주의한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "고차식 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "high1.json H1-RPM-010(DIRECT_ACTIVE): 완전제곱식 나눗셈에서 인수정리 약분 후 계수 결정"
    },
    "crossConceptKeys": [
      "CC_FACTORIZATION"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "나누었을 때의 나머지가 $2^n(x-2)$일 때"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "x^2+ax-2a-4=(x-2)(x+a+2)",
            "evidenceType": "IMPLIED",
            "justification": "x=2 대입 조건으로 이차식을 인수분해하여 약분함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $x^n(x^2+ax+b)$를"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "x=2 대입으로 x-2 인수를 뽑아 약분한 뒤 x=2를 재대입해 a, b를 구함"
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
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 6,
    "questionType": "서술형",
    "layoutTag": "subjective",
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
      "절댓값"
    ],
    "content": "실수 $a$에 대하여 이차방정식 $x^2-2ax+a^2+a-6=0$이 허근을 가질 때, $|a-2|+\\sqrt{(a-6)^2}$을 간단히 하시오. [6점]",
    "choices": [],
    "answer": "$2a-8$",
    "solution": "이차방정식 $x^2-2ax+a^2+a-6=0$이 허근을 가지므로 판별식 $D<0$이어야 한다.\n$$\\dfrac{D}{4}=(-a)^2-(a^2+a-6)=6-a<0 \\implies a>6$$\n$a>6$이므로 $a-2>0$, $a-6>0$이다.\n따라서 $\\sqrt{(a-6)^2}=|a-6|=a-6$이고 $|a-2|=a-2$이므로\n$$|a-2|+\\sqrt{(a-6)^2}=(a-2)+(a-6)=2a-8$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식의 허근 조건으로 미지수의 범위를 구한 뒤 절댓값과 제곱근 식을 간단히 하는 순수 대수 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "짝수 판별식과 절댓값 부호 판정만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "허근 조건 판별식으로 매개변수 범위를 정하고 절댓값·제곱근 식을 간단히 하도록 정교화한 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "허근 조건 $\\dfrac{D}{4}=6-a<0$에서 $a>6$을 구한 뒤 두 식의 부호가 모두 양수임을 확인해 간단히 한다.",
    "decisiveStep": "$\\sqrt{(a-6)^2}=|a-6|$의 부호를 $a>6$ 조건으로 정확히 판정한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 근",
      "l4": "판별식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
      "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE",
      "why": "high1.json H1-RPM-028(DIRECT_ACTIVE): 허근 판별식 범위 도출 후 절댓값·제곱근 정리"
    },
    "crossConceptKeys": [
      "CC_VARIABLE_SIGN",
      "CC_CUBIC_OMEGA_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "절댓값",
            "src": "solution",
            "quote": "\\sqrt{(a-6)^2}=|a-6|=a-6",
            "evidenceType": "IMPLIED",
            "justification": "판별식 범위로 절댓값 안의 부호를 판정함"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D<0$이어야 한다.",
            "evidenceType": "EXPLICIT",
            "justification": "허근 조건에서 판별식 D<0을 적용함"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2-2ax+a^2+a-6=0$이 허근을 가질 때"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "허근 판별식으로 a>6을 구하고 절댓값과 제곱근을 양수 부호로 정리함"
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
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 7,
    "questionType": "서술형",
    "layoutTag": "subjective",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "축",
      "삼각형"
    ],
    "content": "이차함수 $y=f(x)$의 그래프가 $x$축과 만나는 두 점이 각각 $A$, $B$이고, $y$축과 만나는 점이 $C(0, 5)$이다. 점 $A$의 $x$좌표는 점 $B$의 $x$좌표보다 작다. 축의 방정식이 $x=2$이고 삼각형 $ACB$의 넓이가 $15$일 때, 다음을 구하시오. [7점]\n(1) 두 점 $A$, $B$의 좌표를 구하시오. [4점]\n(2) 이차함수 $y=f(x)$의 식을 구하시오. [3점]",
    "choices": [],
    "answer": "(1) $A(-1, 0)$, $B(5, 0)$  (2) $f(x)=-x^2+4x+5$",
    "solution": "(1) 점 $C(0, 5)$에서 $\\triangle ACB$의 높이는 $5$이므로\n$$\\dfrac{1}{2}\\times \\overline{AB}\\times 5=15 \\implies \\overline{AB}=6$$\n이차함수 그래프의 축이 $x=2$이고 두 점 $A, B$는 축에 대하여 대칭이므로\n$x$좌표는 각각 $2-\\dfrac{6}{2}=-1$, $2+\\dfrac{6}{2}=5$이다.\n따라서 $A(-1, 0)$, $B(5, 0)$이다.\n(2) $x$축과의 교점이 $(-1, 0), (5, 0)$이므로 $f(x)=a(x+1)(x-5)$ ($a\\ne 0$)라 하자.\n그래프가 점 $C(0, 5)$를 지나므로\n$$f(0)=a(1)(-5)=-5a=5 \\implies a=-1$$\n따라서 $f(x)=-(x+1)(x-5)=-x^2+4x+5$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "위로 볼록한 포물선 y=f(x)와 대칭축 x=2, x절편 A(-1,0), B(5,0), y절편 C(0,5), 삼각형 ACB가 함께 표시된 좌표평면 도식이 필요함",
      "constructionSpec": {
        "kind": "parabola_triangle_area",
        "xRange": [
          -3,
          7
        ],
        "yRange": [
          -2,
          11
        ],
        "curve": {
          "expr": "-x^2 + 4*x + 5",
          "label": "y = f(x)"
        },
        "axisLine": {
          "x": 2,
          "style": "dashed",
          "label": "x=2"
        },
        "triangle": {
          "A": [
            -1,
            0
          ],
          "B": [
            5,
            0
          ],
          "C": [
            0,
            5
          ],
          "fill": "none"
        },
        "points": [
          {
            "x": -1,
            "y": 0,
            "label": "A"
          },
          {
            "x": 5,
            "y": 0,
            "label": "B"
          },
          {
            "x": 0,
            "y": 5,
            "label": "C(0,5)"
          }
        ],
        "fill": "none"
      }
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "삼각형 넓이로부터 밑변 길이를 구하고 축 대칭으로 x절편과 이차함수를 결정하는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "위로 볼록한 포물선과 양수 $y$절편 상황에서 축 대칭과 삼각형 넓이로 이차함수를 결정하는 서술형 심화 문항이다.",
    "level": "상",
    "primaryMethod": "삼각형 넓이에서 $\\overline{AB}=6$을 구하고 축 $x=2$ 대칭으로 $A, B$를 확정한 뒤 $C(0, 5)$ 대입으로 최고차항 계수를 구한다.",
    "decisiveStep": "축 $x=2$에 대한 대칭성과 넓이 조건 $\\overline{AB}=6$을 결합해 $A, B$의 좌표를 동시에 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "그래프와 근",
      "l4": "x축과의 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY",
      "why": "high1.json H1-RPM-033(DIRECT_ACTIVE): 포물선 x절편 삼각형 넓이와 축 대칭으로 이차함수 결정"
    },
    "crossConceptKeys": [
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
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=f(x)$의 식을 구하시오."
          }
        ],
        "method": [
          {
            "term": "축",
            "src": "stem",
            "quote": "축의 방정식이 $x=2$이고"
          }
        ],
        "given": [
          {
            "term": "삼각형",
            "src": "stem",
            "quote": "삼각형 $ACB$의 넓이가 $15$일 때"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "삼각형 넓이와 대칭축 x=2로 x절편 A, B를 구하고 y절편을 대입해 f(x)를 확정함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "rpmPrimaryRecordId": "H1-RPM-033"
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 7,
    "questionType": "서술형",
    "layoutTag": "subjective",
    "wide": false,
    "variationType": "ADVANCED",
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
    "content": "이차함수 $f(x)$가 다음 조건을 만족시킬 때, $f(x)$를 구하시오. [7점]\n(가) $f(4)=0$\n(나) 모든 실수 $x$에 대하여 $f(x)\\le f(1)$이다.\n(다) 실수 $p$에 대하여 $p\\le x\\le p+2$에서 함수 $f(x)$의 최솟값을 $g(p)$라 할 때, 함수 $g(p)$의 최댓값이 $16$이다.",
    "choices": [],
    "answer": "$f(x)=-2(x-1)^2+18$",
    "solution": "조건 (나)에 의하여 이차함수 $f(x)$는 $x=1$에서 최댓값을 가지므로 위로 볼록하고,\n$$f(x)=a(x-1)^2+q\\quad (a<0)$$\n로 놓을 수 있다.\n조건 (가)에서 $f(4)=0$이므로 $9a+q=0$, 즉 $q=-9a$이다.\n따라서 $f(x)=a(x-1)^2-9a$이다.\n구간 $p\\le x\\le p+2$의 길이는 $2$이고 중점은 $p+1$이다. 위로 볼록한 그래프에서 최솟값 $g(p)$는 구간의 두 끝점 중 축 $x=1$로부터 더 먼 곳에서 나타난다.\n(i) $p+1\\le 1$, 즉 $p\\le 0$일 때: $g(p)=f(p)$ ($p$가 커질수록 증가)\n(ii) $p+1>1$, 즉 $p>0$일 때: $g(p)=f(p+2)$ ($p$가 커질수록 감소)\n따라서 $g(p)$는 $p=0$일 때 최댓값 $g(0)=f(0)=f(2)$를 가진다.\n조건 (다)에 의하여\n$$g(0)=f(0)=a(0-1)^2-9a=-8a=16 \\implies a=-2$$\n그러므로 $q=-9(-2)=18$이고, 구하는 이차함수는 $f(x)=-2(x-1)^2+18$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "최대 함숫값 조건으로 위로 볼록성과 축을 확정한 뒤 이동 구간의 최솟값 함수 g(p)의 최댓값으로 계수를 구하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "구간 중점과 축의 위치 비교 및 계수 결정만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기존 아래로 볼록·최댓값의 최솟값 구조를 위로 볼록·최솟값의 최댓값 구조로 반전시킨 서술형 심화 문항이다.",
    "level": "상",
    "primaryMethod": "조건 (나)에서 $f(x)=a(x-1)^2+q$ ($a<0$)를 세우고, 구간 $[p, p+2]$의 중점 $p+1$과 축 $x=1$을 비교해 $g(p)$의 최댓값이 $g(0)$임을 구한다.",
    "decisiveStep": "위로 볼록한 포물선의 이동 구간 최솟값 $g(p)$는 구간의 두 끝점이 축에서 같은 거리에 있는 $p=0$에서 최대가 됨을 밝힌다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "high1.json H1-RPM-037(DIRECT_ACTIVE): 위로 볼록 이차함수의 이동 구간 최솟값 함수 g(p) 최댓값"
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
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $f(x)$가 다음 조건을 만족시킬 때"
          }
        ],
        "method": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "함수 $f(x)$의 최솟값을 $g(p)$라 할 때"
          }
        ],
        "given": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "함수 $g(p)$의 최댓값이 $16$이다."
          }
        ],
        "condition": [
          {
            "term": "축",
            "src": "solution",
            "quote": "구간의 두 끝점 중 축 $x=1$로부터 더 먼 곳에서 나타난다.",
            "evidenceType": "EXPLICIT",
            "justification": "대칭축과 이동 구간 중점의 위치 관계로 g(p)의 최댓값 지점을 판정함"
          }
        ]
      },
      "reasons": {
        "method": "위로 볼록과 대칭축 조건을 세운 뒤 이동 구간의 최솟값 g(p)의 최댓값 지점에서 계수를 구함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_QUADRATIC_RECONSTRUCT_MULTI_CONDITION",
    "problemTypeKey": "PT_H1_QUADRATIC_RECONSTRUCTION",
    "rpmPrimaryRecordId": "H1-RPM-037"
  }
];
