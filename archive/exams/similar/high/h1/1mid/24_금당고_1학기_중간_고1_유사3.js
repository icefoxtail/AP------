window.examTitle = "24_금당고_1학기_중간_고1_유사3";
window.examDisplayTitle = "2024 금당고 1학기 중간고사 고1 수학 유사3";
window.examMeta = {
  "stem": "24_금당고_1학기_중간_고1_유사3",
  "sourceArchiveFile": "original/high/h1/1mid/24_금당고_1학기_중간_고1_기출.js",
  "examFolder": "1mid",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 3,
  "questionCount": 19,
  "totalScore": 100.0,
  "ans_seq": [
    2,
    5,
    5,
    4,
    1,
    3,
    2,
    1,
    2,
    1,
    4,
    4,
    3,
    2,
    5,
    3
  ]
};
window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-01",
    "standardUnit": "다항식의 연산",
    "standardUnitOrder": 1,
    "subUnitKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "category": "다항식의 덧셈과 뺄셈",
    "tags": [
      "다항식의 연산",
      "동류항",
      "계수"
    ],
    "content": "두 다항식 $A=4x^2-2xy+6y^2$, $B=x^2+3xy-5y^2$에 대하여 등식 $X-A=2B-X$를 만족시키는 다항식 $X$에서 $x^2$의 계수와 $y^2$의 계수의 곱은? [4.0점]",
    "choices": [
      "$-8$",
      "$-6$",
      "$-4$",
      "$4$",
      "$6$"
    ],
    "answer": "②",
    "solution": "등식 $X-A=2B-X$를 $X$에 대하여 정리하면 $2X=A+2B$이다.\n$A+2B=(4x^2-2xy+6y^2)+2(x^2+3xy-5y^2)$\n동류항끼리 정리하면 $(4+2)x^2+(-2+6)xy+(6-10)y^2=6x^2+4xy-4y^2$이므로\n$$X=3x^2+2xy-2y^2$$\n따라서 $x^2$의 계수는 $3$, $y^2$의 계수는 $-2$이므로 두 수의 곱은 $3\\times(-2)=-6$이다.",
    "questionPlan": {
      "reason": "등식 X-A=2B-X에서 다항식 X를 구하고 두 계수의 곱을 계산하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "2X=A+2B에서 X=3x^2+2xy-2y^2을 구해 계수의 곱 -6을 계산하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 합차 대신 등식 $X-A=2B-X$에서 $X$를 정리하고 두 계수의 곱 $-6$을 구하게 했다.",
    "primaryMethod": "$2X=A+2B$로 정리한 뒤 동류항을 계산해 $X=3x^2+2xy-2y^2$을 구한다.",
    "decisiveStep": "$x^2$의 계수 $3$과 $y^2$의 계수 $-2$를 곱해 $-6$을 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-002",
    "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
    "templateKey": "TPL_H1_POLY_OPERATION_DIRECT"
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "standardUnit": "나머지정리와 인수분해",
    "standardUnitOrder": 2,
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": "H15-SA-02-REMAINDER_FACTOR",
    "category": "나머지정리",
    "tags": [
      "나머지정리",
      "미정계수",
      "연립일차방정식"
    ],
    "content": "다항식 $P(x)=x^3+ax^2+bx-4$를 $x-1$로 나누었을 때의 나머지와 $x+1$로 나누었을 때의 나머지가 모두 $2$일 때, $P(x)$를 $x-2$로 나누었을 때의 나머지는? (단, $a, b$는 상수) [4.0점]",
    "choices": [
      "$18$",
      "$20$",
      "$22$",
      "$24$",
      "$26$"
    ],
    "answer": "⑤",
    "solution": "나머지정리에 의하여 $P(1)=2$, $P(-1)=2$이므로\n$$1+a+b-4=2 \\implies a+b=5$$\n$$-1+a-b-4=2 \\implies a-b=7$$\n두 식을 더하면 $2a=12$에서 $a=6$이고, $b=-1$이다.\n따라서 $P(x)=x^3+6x^2-x-4$이므로 $x-2$로 나누었을 때의 나머지는\n$$P(2)=2^3+6\\cdot 2^2-2-4=8+24-2-4=26$$",
    "questionPlan": {
      "reason": "나머지정리로 두 미정계수 a, b를 연립해 구하고 P(2)를 계산하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "P(1)=2, P(-1)=2를 연립해 a=6, b=-1을 구하고 P(2)=26을 계산하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단일 나머지 대입 대신 두 조건 $P(1)=2, P(-1)=2$로 $a, b$를 연립해 $P(2)=26$을 구하게 했다.",
    "primaryMethod": "$P(1)=2$와 $P(-1)=2$에서 연립방정식 $a+b=5, a-b=7$을 푼다.",
    "decisiveStep": "$P(x)=x^3+6x^2-x-4$에 $x=2$를 대입해 나머지 $26$을 구한다.",
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-009",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-06",
    "standardUnit": "이차방정식",
    "standardUnitOrder": 6,
    "subUnitKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "conceptClusterKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "category": "근과 계수의 관계",
    "tags": [
      "이차방정식",
      "근과 계수의 관계",
      "대칭식"
    ],
    "content": "이차방정식 $x^2-4x+k=0$의 두 근을 $\\alpha, \\beta$라 하자. $\\alpha^2+\\beta^2=10$일 때, $\\dfrac{1}{\\alpha}+\\dfrac{1}{\\beta}$의 값은? (단, $k$는 상수) [4.0점]",
    "choices": [
      "$\\dfrac{1}{3}$",
      "$\\dfrac{2}{3}$",
      "$1$",
      "$\\dfrac{5}{4}$",
      "$\\dfrac{4}{3}$"
    ],
    "answer": "⑤",
    "solution": "이차방정식의 근과 계수의 관계에 의하여\n$$\\alpha+\\beta=4, \\quad \\alpha\\beta=k$$\n$\\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta=16-2k=10$이므로 $2k=6 \\implies k=3$이다.\n따라서 $\\alpha\\beta=3$이므로\n$$\\dfrac{1}{\\alpha}+\\dfrac{1}{\\beta}=\\dfrac{\\alpha+\\beta}{\\alpha\\beta}=\\dfrac{4}{3}$$",
    "questionPlan": {
      "reason": "근과 계수의 관계와 제곱의 합 조건에서 상수 k를 역산해 역수합을 구하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "α+β=4, αβ=k와 α^2+β^2=10에서 k=3을 구해 (α+β)/(αβ)=4/3을 계산하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직접 근을 구하는 대신 $\\alpha^2+\\beta^2=10$에서 $\\alpha\\beta=3$을 역산해 역수합 $\\dfrac{4}{3}$를 구하게 했다.",
    "primaryMethod": "$\\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta=10$에 $\\alpha+\\beta=4$를 대입해 $k=3$을 구한다.",
    "decisiveStep": "$\\dfrac{1}{\\alpha}+\\dfrac{1}{\\beta}=\\dfrac{\\alpha+\\beta}{\\alpha\\beta}=\\dfrac{4}{3}$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-029",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-13",
    "standardUnit": "이차함수의 활용",
    "standardUnitOrder": 13,
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "category": "이차함수의 최대·최소",
    "tags": [
      "이차함수",
      "최솟값",
      "표준형"
    ],
    "content": "이차함수 $y=x^2-6x+k$의 최솟값이 $-2$일 때, 상수 $k$의 값은? [4.0점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "④",
    "solution": "주어진 이차함수를 표준형으로 변형하면\n$$y=(x-3)^2+k-9$$\n최고차항의 계수가 양수이므로 $x=3$일 때 최솟값 $k-9$를 갖는다.\n최솟값이 $-2$이므로 $k-9=-2 \\implies k=7$이다.",
    "questionPlan": {
      "reason": "이차함수의 최솟값 조건으로부터 상수항 k를 역산하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "y=(x-3)^2+k-9의 꼭짓점 y좌표 k-9=-2에서 k=7을 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 최솟값 계산 대신 최솟값이 $-2$일 때 상수항 $k=7$을 역산하게 했다.",
    "primaryMethod": "$y=(x-3)^2+k-9$로 고쳐 최솟값 $k-9$를 찾는다.",
    "decisiveStep": "$k-9=-2$를 풀어 $k=7$을 구한다.",
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-038",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_MODEL"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "standardUnit": "복소수",
    "standardUnitOrder": 4,
    "subUnitKey": "H15-SA-04-COMPLEX_BASIC",
    "conceptClusterKey": "H15-SA-04-COMPLEX_BASIC",
    "category": "복소수의 뜻과 성질",
    "tags": [
      "복소수",
      "켤레복소수",
      "순허수"
    ],
    "content": "다음 중 옳지 않은 것은? (단, $i=\\sqrt{-1}$) [4.2점]",
    "choices": [
      "$\\overline{z}=-z$이면 복소수 $z$는 항상 순허수이다.",
      "$z=3-4i$일 때, $z\\overline{z}=25$이다.",
      "$(1+i)^2=2i$이다.",
      "두 복소수 $z_1, z_2$에 대하여 $\\overline{z_1+z_2}=\\overline{z_1}+\\overline{z_2}$이다.",
      "$\\dfrac{1-i}{1+i}=-i$이다."
    ],
    "answer": "①",
    "solution": "① $z=0$일 때도 $\\overline{z}=0=-z$가 성립하지만 $0$은 순허수가 아닌 실수이므로 거짓이다.\n② $z\\overline{z}=(3-4i)(3+4i)=3^2+4^2=25$이므로 옳다.\n③ $(1+i)^2=1+2i+i^2=2i$이므로 옳다.\n④ 켤레복소수의 덧셈 성질에 의하여 항상 성립한다.\n⑤ $\\dfrac{1-i}{1+i}=\\dfrac{(1-i)^2}{(1+i)(1-i)}=\\dfrac{-2i}{2}=-i$이므로 옳다.",
    "questionPlan": {
      "reason": "복소수와 켤레복소수의 기본 성질 참·거짓을 판별하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "z=0 반례로 ①의 거짓을 밝히고 ②~⑤의 복소수 연산 성질을 확인하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 사칙계산 대신 $\\overline{z}=-z$ 조건의 $z=0$ 반례를 포함한 복소수 성질 판별로 구성했다.",
    "primaryMethod": "각 선지의 복소수 연산과 켤레복소수 성질을 확인하고 $z=0$ 경계 반례를 점검한다.",
    "decisiveStep": "$z=0$일 때 $\\overline{z}=-z$이지만 순허수가 아니므로 ①이 옳지 않음을 판정한다.",
    "crossConceptKeys": [
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-021",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "standardUnit": "복소수",
    "standardUnitOrder": 4,
    "subUnitKey": "H15-SA-04-COMPLEX_ROOT",
    "conceptClusterKey": "H15-SA-04-COMPLEX_ROOT",
    "category": "이차방정식의 켤레근",
    "tags": [
      "이차방정식",
      "켤레근",
      "실수 계수"
    ],
    "content": "계수가 실수인 이차방정식 $x^2+ax+b=0$의 한 근이 $\\dfrac{5}{1+2i}$일 때, $a+b$의 값은? (단, $i=\\sqrt{-1}$) [4.2점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "③",
    "solution": "주어진 한 근의 분모를 실수화하면\n$$\\dfrac{5}{1+2i}=\\dfrac{5(1-2i)}{(1+2i)(1-2i)}=\\dfrac{5(1-2i)}{5}=1-2i$$\n계수가 모두 실수이므로 다른 한 근은 켤레복소수 $1+2i$이다.\n근과 계수의 관계에 의하여\n$$(1-2i)+(1+2i)=2=-a \\implies a=-2$$\n$$(1-2i)(1+2i)=1^2+2^2=5=b$$\n따라서 $a+b=-2+5=3$이다.",
    "questionPlan": {
      "reason": "분수 꼴 허근을 실수화한 뒤 켤레근과 근과 계수의 관계로 계수 합을 구하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "5/(1+2i)=1-2i와 켤레근 1+2i로부터 a=-2, b=5를 구해 a+b=3을 계산하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직접 허근을 주는 대신 $\\dfrac{5}{1+2i}$를 실수화해 켤레근을 찾고 $a+b=3$을 구하게 했다.",
    "primaryMethod": "분모의 실수화로 한 근 $1-2i$를 구하고 켤레근 $1+2i$를 확정한다.",
    "decisiveStep": "근과 계수의 관계로 $a=-2, b=5$를 구해 $a+b=3$을 계산한다.",
    "crossConceptKeys": [
      "CC_VIETA_FORMULAS_QUADRATIC",
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-031",
    "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
    "templateKey": "TPL_H1_COMPLEX_CONJUGATE_ROOT_EQUATION"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "standardUnit": "나머지정리와 인수분해",
    "standardUnitOrder": 2,
    "subUnitKey": "H15-SA-02-IDENTITY",
    "conceptClusterKey": "H15-SA-02-IDENTITY",
    "category": "항등식과 계수비교",
    "tags": [
      "항등식",
      "계수비교",
      "미정계수"
    ],
    "content": "임의의 실수 $x$에 대하여 등식 $(x^2-2x+a)(x+b)=x^3+3x^2-7x+15$가 성립할 때, 두 상수 $a, b$에 대하여 $a-b$의 값은? [4.2점]",
    "choices": [
      "$-4$",
      "$-2$",
      "$0$",
      "$2$",
      "$4$"
    ],
    "answer": "②",
    "solution": "좌변을 전개하여 내림차순으로 정리하면\n$$(x^2-2x+a)(x+b)=x^3+(b-2)x^2+(a-2b)x+ab$$\n$x$에 대한 항등식이므로 양변의 같은 차수 항의 계수를 비교하면\n$$b-2=3 \\implies b=5$$\n$$ab=15 \\implies a=3$$\n일차항의 계수도 $a-2b=3-10=-7$로 일치한다.\n따라서 $a-b=3-5=-2$이다.",
    "questionPlan": {
      "reason": "삼차 항등식의 좌변을 전개해 계수비교로 a, b를 구하고 a-b를 계산하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "좌변 전개 후 이차항과 상수항 계수를 비교해 b=5, a=3을 구하고 a-b=-2를 계산하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인수분해된 우변 전개 대신 양쪽 식에 미정계수 $a, b$를 분산 배치해 계수를 비교하게 했다.",
    "primaryMethod": "$(x^2-2x+a)(x+b)=x^3+(b-2)x^2+(a-2b)x+ab$로 전개한다.",
    "decisiveStep": "이차항·상수항 계수 비교로 $b=5, a=3$을 구해 $a-b=-2$를 얻는다.",
    "crossConceptKeys": [
      "CC_COEFFICIENT_COMPARISON"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-007",
    "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
    "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE"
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
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "standardUnit": "나머지정리와 인수분해",
    "standardUnitOrder": 2,
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": "H15-SA-02-REMAINDER_FACTOR",
    "category": "나머지정리와 이차식 나눗셈",
    "tags": [
      "나머지정리",
      "일차식 나머지",
      "연립방정식"
    ],
    "content": "다항식 $f(x)$를 $x^2-1$로 나누었을 때의 나머지가 $x+4$이고, $x^2-5x+6$으로 나누었을 때의 나머지가 $4x-1$이다. $f(x)$를 $x^2-2x-3$으로 나누었을 때의 나머지를 $R(x)$라 할 때, $R(4)$의 값은? [4.4점]",
    "choices": [
      "$13$",
      "$14$",
      "$15$",
      "$16$",
      "$17$"
    ],
    "answer": "①",
    "solution": "나눗셈 관계식과 나머지정리에 의하여\n$f(x)=(x-1)(x+1)Q_1(x)+x+4$에서 $f(-1)=-1+4=3$,\n$f(x)=(x-2)(x-3)Q_2(x)+4x-1$에서 $f(3)=12-1=11$이다.\n$x^2-2x-3=(x+1)(x-3)$으로 나누었을 때의 나머지 $R(x)$를 $ax+b$라 두면\n$$f(x)=(x+1)(x-3)Q_3(x)+ax+b$$\n$x=-1$과 $x=3$을 대입하면\n$$-a+b=3, \\quad 3a+b=11$$\n두 식을 빼면 $4a=8 \\implies a=2$이고, $b=5$이므로 $R(x)=2x+5$이다.\n따라서 $R(4)=2\\cdot 4+5=13$이다.",
    "questionPlan": {
      "reason": "두 이차식 나눗셈 조건에서 f(-1)과 f(3)을 추출해 새로운 이차식 나머지 R(4)를 구하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "f(-1)=3, f(3)=11로부터 R(x)=2x+5를 결정하고 R(4)=13을 계산하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인수분해되는 두 이차식의 나머지에서 $f(-1)=3, f(3)=11$을 뽑아 $R(4)=13$을 구하게 했다.",
    "primaryMethod": "$f(-1)=3$과 $f(3)=11$을 구해 $R(x)=ax+b$에 대입한다.",
    "decisiveStep": "연립하여 $R(x)=2x+5$를 구한 뒤 $R(4)=13$을 계산한다.",
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-010",
    "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
    "templateKey": null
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
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "standardUnit": "복소수",
    "standardUnitOrder": 4,
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H15-SA-04-COMPLEX_OPERATION",
    "category": "음수의 제곱근",
    "tags": [
      "음수의 제곱근",
      "복소수",
      "복소수의 연산"
    ],
    "content": "두 실수 $a, b$에 대하여 등식 $\\sqrt{-2}\\sqrt{-8}+\\dfrac{\\sqrt{-24}}{\\sqrt{6}}+\\dfrac{\\sqrt{27}}{\\sqrt{-3}}-\\sqrt{(-4)^2}=a+bi$가 성립할 때, $a+b$의 값은? (단, $i=\\sqrt{-1}$) [4.4점]",
    "choices": [
      "$-11$",
      "$-9$",
      "$-7$",
      "$-5$",
      "$-3$"
    ],
    "answer": "②",
    "solution": "음수의 제곱근의 성질에 따라 각 항을 정리하면\n$$\\sqrt{-2}\\sqrt{-8}=-\\sqrt{2\\cdot 8}=-\\sqrt{16}=-4$$\n$$\\dfrac{\\sqrt{-24}}{\\sqrt{6}}=\\dfrac{2\\sqrt{6}i}{\\sqrt{6}}=2i$$\n$$\\dfrac{\\sqrt{27}}{\\sqrt{-3}}=-\\sqrt{\\dfrac{27}{-3}}=-\\sqrt{-9}=-3i$$\n$$\\sqrt{(-4)^2}=|-4|=4$$\n주어진 식에 대입하면 $(-4)+2i+(-3i)-4=-8-i$이다.\n따라서 $a=-8$, $b=-1$이므로 $a+b=-8+(-1)=-9$이다.",
    "questionPlan": {
      "reason": "음수의 제곱근 곱셈과 나눗셈 부호 규칙을 적용해 복소수 a+bi의 계수 합을 구하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "각 항을 -4, 2i, -3i, -4로 정리해 -8-i를 얻고 a+b=-9를 계산하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 식 계산을 $a+bi$ 항등 조건으로 바꾸고 음수 제곱근의 곱·나눗셈 부호 판별을 모두 포함했다.",
    "primaryMethod": "$\\sqrt{-2}\\sqrt{-8}=-4$, $\\dfrac{\\sqrt{27}}{\\sqrt{-3}}=-3i$ 등 음수의 제곱근 부호 규칙을 정확히 적용한다.",
    "decisiveStep": "실수부분 $-8$과 허수부분 $-1$을 분리해 $a+b=-9$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-023",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION"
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
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "standardUnit": "나머지정리와 인수분해",
    "standardUnitOrder": 2,
    "subUnitKey": "H15-SA-02-IDENTITY",
    "conceptClusterKey": "H15-SA-02-IDENTITY",
    "category": "조건이 있는 항등식",
    "tags": [
      "항등식",
      "계수비교",
      "이차식"
    ],
    "content": "$x+y=2$를 만족시키는 모든 실수 $x, y$에 대하여 등식 $ax^2+bxy+cy^2=4$가 항상 성립할 때, 세 상수 $a, b, c$에 대하여 $a+b+c$의 값은? [4.4점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "①",
    "solution": "$x+y=2$에서 $y=2-x$를 주어진 등식에 대입하면\n$$ax^2+bx(2-x)+c(2-x)^2=4$$\n이를 $x$에 대하여 내림차순으로 정리하면\n$$(a-b+c)x^2+(2b-4c)x+4c=4$$\n모든 실수 $x$에 대하여 성립하는 $x$에 대한 항등식이므로\n$$4c=4 \\implies c=1$$\n$$2b-4c=0 \\implies 2b=4 \\implies b=2$$\n$$a-b+c=0 \\implies a-2+1=0 \\implies a=1$$\n따라서 $a+b+c=1+2+1=4$이다.",
    "questionPlan": {
      "reason": "일차 관계식 x+y=2를 이차 등식에 대입해 한 문자의 항등식으로 정리하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "y=2-x를 대입해 이차항·일차항·상수항 계수 비교로 a=1, b=2, c=1을 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차식 항등식 대신 이차동차식 $ax^2+bxy+cy^2=4$에 $y=2-x$를 대입해 계수를 정하게 했다.",
    "primaryMethod": "$y=2-x$를 대입해 $(a-b+c)x^2+(2b-4c)x+4c=4$로 정리한다.",
    "decisiveStep": "모든 실수 $x$에 대한 항등식 조건으로 $c=1, b=2, a=1$을 구해 $a+b+c=4$를 얻는다.",
    "crossConceptKeys": [
      "CC_COEFFICIENT_COMPARISON"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-007",
    "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
    "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "standardUnit": "나머지정리와 인수분해",
    "standardUnitOrder": 2,
    "subUnitKey": "H15-SA-02-IDENTITY",
    "conceptClusterKey": "H15-SA-02-IDENTITY",
    "category": "항등식과 계수의 합",
    "tags": [
      "항등식",
      "수치대입법",
      "계수의 합"
    ],
    "content": "모든 실수 $x$에 대하여 등식 $(2x^2-x+1)^4=a_0+a_1x+a_2x^2+\\cdots+a_8x^8$이 성립할 때, $a_1+a_3+a_5+a_7$의 값은? (단, $a_0, a_1, \\dots, a_8$은 상수이다.) [4.4점]",
    "choices": [
      "$-240$",
      "$-160$",
      "$-136$",
      "$-120$",
      "$120$"
    ],
    "answer": "④",
    "solution": "주어진 항등식의 양변에 $x=1$을 대입하면\n$$(2-1+1)^4=2^4=16=a_0+a_1+a_2+\\cdots+a_8$$\n또, $x=-1$을 대입하면\n$$(2+1+1)^4=4^4=256=a_0-a_1+a_2-\\cdots+a_8$$\n첫째 식에서 둘째 식을 빼면\n$$2(a_1+a_3+a_5+a_7)=16-256=-240$$\n따라서 $a_1+a_3+a_5+a_7=-120$이다.",
    "questionPlan": {
      "reason": "이차식의 네제곱 전개식에서 x=1과 x=-1을 대입해 홀수차 계수의 합을 구하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "x=1일 때 16, x=-1일 때 256을 빼서 2으로 나누어 홀수차 계수 합 -120을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "거듭제곱 $(x-c)^k$ 꼴에서 $(2x^2-x+1)^4$의 일반 전개식 계수 합 구조로 전환했다.",
    "primaryMethod": "$x=1$과 $x=-1$을 각각 대입해 계수의 합과 교대합을 구한다.",
    "decisiveStep": "두 식의 차 $16-256=-240$을 $2$로 나누어 $-120$을 얻는다.",
    "crossConceptKeys": [
      "CC_REMAINDER_THEOREM"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-008",
    "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
    "templateKey": "TPL_H1_IDENTITY_SPECIAL_VALUE"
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
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "standardUnit": "복소수",
    "standardUnitOrder": 4,
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H15-SA-04-COMPLEX_OPERATION",
    "category": "복소수의 거듭제곱과 주기성",
    "tags": [
      "복소수",
      "거듭제곱",
      "주기성"
    ],
    "content": "복소수 $z=\\dfrac{1+i}{\\sqrt{2}}$에 대하여 $z^2+z^4+z^6+\\cdots+z^{20}$의 값은? (단, $i=\\sqrt{-1}$) [4.6점]",
    "choices": [
      "$-1-i$",
      "$1-i$",
      "$0$",
      "$-1+i$",
      "$1+i$"
    ],
    "answer": "④",
    "solution": "먼저 $z^2$을 계산하면\n$$z^2=\\left(\\dfrac{1+i}{\\sqrt{2}}\\right)^2=\\dfrac{1+2i+i^2}{2}=\\dfrac{2i}{2}=i$$\n따라서 구하는 식은\n$$z^2+z^4+z^6+\\cdots+z^{20}=i+i^2+i^3+\\cdots+i^{10}$$\n$i+i^2+i^3+i^4=i-1-i+1=0$이므로 연속한 $4$개 항의 합은 $0$이다.\n앞의 $8$개 항의 합은 $0$이고 남는 두 항은\n$$i^9+i^{10}=i+i^2=i-1=-1+i$$",
    "questionPlan": {
      "reason": "z=(1+i)/sqrt(2)의 제곱이 i임을 이용해 짝수 거듭제곱의 합을 구하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "z^2=i로 치환해 i+i^2+...+i^10의 4주기 소거 후 i^9+i^10=-1+i를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 $i$의 거듭제곱 합 대신 $z=\\dfrac{1+i}{\\sqrt{2}}$에서 $z^2=i$를 먼저 찾아 합을 계산하게 했다.",
    "primaryMethod": "$z^2=i$임을 확인해 짝수 거듭제곱 합을 $i+i^2+\\cdots+i^{10}$으로 바꾼다.",
    "decisiveStep": "$4$개 주기 합이 $0$임을 이용해 마지막 두 항 $i^9+i^{10}=-1+i$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-025",
    "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
    "templateKey": "TPL_H1_COMPLEX_I_PERIOD"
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
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "standardUnit": "이차방정식과 이차함수",
    "standardUnitOrder": 5,
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "이차함수의 그래프와 직선",
    "tags": [
      "이차함수",
      "직선",
      "최솟값",
      "교점"
    ],
    "content": "최고차항의 계수가 $1$인 이차함수 $y=f(x)$의 그래프와 직선 $y=g(x)$가 만나는 두 점의 $x$좌표는 $-a+2$와 $3a+4$이다. $h(x)=f(x)-g(x)$라 할 때, 함수 $y=h(x)$의 최솟값이 $-16$이 되도록 하는 양수 $a$의 값은? [4.6점]",
    "choices": [
      "$\\dfrac{1}{2}$",
      "$1$",
      "$\\dfrac{3}{2}$",
      "$2$",
      "$\\dfrac{5}{2}$"
    ],
    "answer": "③",
    "solution": "그림에서 $y=f(x)$와 $y=g(x)$의 두 교점의 $x$좌표가 $-a+2$와 $3a+4$이고 $f(x)$의 최고차항의 계수가 $1$이므로\n$$h(x)=f(x)-g(x)=\\{x-(-a+2)\\}\\{x-(3a+4)\\}$$\n$a>0$이므로 두 근의 차는 $(3a+4)-(-a+2)=4a+2$이다.\n$y=h(x)$의 축은 두 근의 중점 $x=a+3$이고 최솟값은 두 근의 거리의 절반의 제곱에 음의 부호를 붙인 값과 같으므로\n$$h(a+3)=-\\left(\\dfrac{4a+2}{2}\\right)^2=-(2a+1)^2=-16$$\n$(2a+1)^2=16$에서 $a>0$이므로 $2a+1=4 \\implies a=\\dfrac{3}{2}$이다.",
    "questionPlan": {
      "mode": "EXEMPT",
      "reason": "두 교점의 가로 좌표가 모두 주어져 차함수를 직접 인수분해한다."
    },
    "solutionPlan": {
      "reason": "차함수 h(x)의 두 근의 차 4a+2로부터 최솟값 -(2a+1)^2=-16을 세워 양수 a=3/2을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "위로 볼록 최댓값 구하기 대신 아래로 볼록 포물선의 최솟값 $-16$ 조건에서 양수 $a=\\dfrac{3}{2}$을 역산하게 했다.",
    "primaryMethod": "$h(x)=\\{x-(-a+2)\\}\\{x-(3a+4)\\}$의 최솟값이 $-\\left(\\dfrac{4a+2}{2}\\right)^2$임을 이용한다.",
    "decisiveStep": "$-(2a+1)^2=-16$과 $a>0$에서 $a=\\dfrac{3}{2}$을 구한다.",
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_POSITIVE_REAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-033",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-01",
    "standardUnit": "다항식의 연산",
    "standardUnitOrder": 1,
    "subUnitKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "category": "곱셈 공식의 변형",
    "tags": [
      "곱셈 공식의 변형",
      "완전제곱식",
      "실수 조건"
    ],
    "content": "세 실수 $a, b, c$가 $a^2+b^2+c^2=12$, $ab+bc+ca=12$를 만족시키고 $a+b+c>0$일 때, $abc$의 값은? [4.8점]",
    "choices": [
      "$4$",
      "$8$",
      "$12$",
      "$16$",
      "$24$"
    ],
    "answer": "②",
    "solution": "주어진 두 식을 빼면\n$$a^2+b^2+c^2-ab-bc-ca=12-12=0$$\n양변에 $2$를 곱하여 완전제곱식의 합으로 변형하면\n$$(a-b)^2+(b-c)^2+(c-a)^2=0$$\n$a, b, c$가 모두 실수이므로 $a=b=c$이다.\n이를 $a^2+b^2+c^2=12$에 대입하면 $3a^2=12 \\implies a^2=4$이고,\n$a+b+c=3a>0$이므로 $a=b=c=2$이다.\n따라서 $abc=2\\cdot 2\\cdot 2=8$이다.",
    "questionPlan": {
      "reason": "a^2+b^2+c^2=ab+bc+ca 조건으로부터 a=b=c를 유도해 abc를 구하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "(a-b)^2+(b-c)^2+(c-a)^2=0에서 a=b=c=2를 구해 abc=8을 계산하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a+b+c$와 제곱합 대신 $a^2+b^2+c^2=ab+bc+ca=12$와 부호 조건으로 $a=b=c=2$를 유도하게 했다.",
    "primaryMethod": "$a^2+b^2+c^2-ab-bc-ca=0$을 $\\frac{1}{2}\\{(a-b)^2+(b-c)^2+(c-a)^2\\}=0$으로 바꾼다.",
    "decisiveStep": "실수 조건과 $a+b+c>0$에서 $a=b=c=2$를 확정해 $abc=8$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT",
      "COND_POSITIVE_REAL"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-003",
    "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
    "templateKey": "TPL_H1_FORMULA_SYMMETRIC"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.8,
    "questionType": "객관식",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "standardUnit": "이차방정식과 이차함수",
    "standardUnitOrder": 5,
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "이차방정식과 이차함수의 판별",
    "tags": [
      "이차함수",
      "판별식",
      "합답형"
    ],
    "content": "$a, b$가 서로 다른 실수일 때, 두 이차함수 $f(x)=x^2-2ax+b^2$과 $g(x)=x^2-2bx+a^2$에 대하여 &lt;보기&gt;에서 옳은 것만을 있는 대로 고른 것은? [4.8점]<br><div class='box'><br>&lt;보기&gt;<br>ㄱ. 방정식 $f(x)=g(x)$는 실근 $x=-\\dfrac{a+b}{2}$를 갖는다.<br>ㄴ. 두 방정식 $f(x)=0, g(x)=0$의 판별식을 각각 $D_1, D_2$라 할 때, $D_1+D_2=0$이다.<br>ㄷ. 방정식 $f(x)+g(x)=0$은 서로 다른 두 허근을 갖는다.<br></div>",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "⑤",
    "solution": "ㄱ. $f(x)=g(x)$에서 $x^2-2ax+b^2=x^2-2bx+a^2$이므로\n$2(b-a)x=a^2-b^2=-(b-a)(a+b)$이다.\n$a\\ne b$이므로 양변을 $2(b-a)$로 나누면 $x=-\\dfrac{a+b}{2}$이다. (참)\nㄴ. $\\dfrac{D_1}{4}=a^2-b^2$, $\\dfrac{D_2}{4}=b^2-a^2$이므로\n$D_1+D_2=4(a^2-b^2)+4(b^2-a^2)=0$이다. (참)\nㄷ. $f(x)+g(x)=2x^2-2(a+b)x+a^2+b^2=0$의 판별식을 $D_3$라 하면\n$\\dfrac{D_3}{4}=(a+b)^2-2(a^2+b^2)=-(a-b)^2$이다.\n$a\\ne b$인 실수이므로 $-(a-b)^2<0$이 되어 서로 다른 두 허근을 갖는다. (참)\n따라서 옳은 것은 ㄱ, ㄴ, ㄷ이다.",
    "questionPlan": {
      "reason": "대칭 꼴 두 이차함수의 교점, 판별식 합, 합 방정식의 허근 여부를 판별하는 합답형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "ㄱ의 교점 x=(a+b)/2, ㄴ의 D1+D2=0, ㄷ의 D3/4=-(a-b)^2<0을 모두 검증하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차항 부호를 반전하고 ㄴ을 두 판별식의 합 $D_1+D_2=0$ 성질로, ㄷ을 허근 판별로 구성했다.",
    "primaryMethod": "교점 방정식 $f(x)=g(x)$와 판별식 $D_1, D_2, D_3$를 각각 계산해 부호를 판정한다.",
    "decisiveStep": "$a\\ne b$ 조건에서 $-(a-b)^2<0$임을 확인해 ㄱ, ㄴ, ㄷ 모두 참임을 판단한다.",
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_DISTINCT_REAL_ROOTS",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-034",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-13",
    "standardUnit": "이차함수의 활용",
    "standardUnitOrder": 13,
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "category": "제한된 범위에서 이차함수의 최대·최소",
    "tags": [
      "이차함수",
      "동적 구간",
      "최댓값",
      "최솟값"
    ],
    "content": "이차함수 $f(x)$가 다음 조건을 만족시킬 때, $f(3)$의 값은? [5.0점]<br><div class='box'><br>(가) $f(7)=0$<br>(나) 모든 실수 $x$에 대하여 $f(x)\\le f(3)$이다.<br>(다) 실수 $p$에 대하여 $p\\le x\\le p+4$에서 함수 $f(x)$의 최솟값을 $g(p)$라 할 때, 함수 $g(p)$의 최댓값은 $6$이다.<br></div>",
    "choices": [
      "$4$",
      "$6$",
      "$8$",
      "$10$",
      "$12$"
    ],
    "answer": "③",
    "solution": "조건 (나)에서 모든 실수 $x$에 대하여 $f(x)\\le f(3)$이므로 $f(x)$는 위로 볼록하고 축이 $x=3$이다.\n따라서 $f(x)=a(x-3)^2+q$ ($a<0$)라 둘 수 있다.\n조건 (가)에서 $f(7)=16a+q=0 \\implies q=-16a$이다.\n이제 구간 $[p, p+4]$에서 $f(x)$의 최솟값 $g(p)$를 구하자.\n구간의 중점은 $p+2$이므로 축 $x=3$과의 위치에 따라\n(1) $p+2\\le 3$ (즉, $p\\le 1$)이면 $x=p$가 축에서 더 멀므로 $g(p)=f(p)$이다.\n(2) $p+2>3$ (즉, $p>1$)이면 $x=p+4$가 축에서 더 멀므로 $g(p)=f(p+4)$이다.\n$p\\le 1$에서 $f(p)$는 증가하고 $p>1$에서 $f(p+4)$는 감소하므로, $g(p)$의 최댓값은 $p=1$일 때\n$$g(1)=f(1)=4a+q$$\n$q=-16a$를 대입하면 $4a-16a=-12a=6 \\implies a=-\\dfrac{1}{2}$이고, $q=8$이다.\n따라서 $f(3)=q=8$이다.",
    "questionPlan": {
      "reason": "구간 길이가 4인 동적 구간 [p, p+4]에서 최솟값 함수 g(p)의 최댓값으로 이차함수 꼭짓점을 역산하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "축 x=3과 구간 중점 p+2를 비교해 p=1에서 g(p)가 최대임을 밝히고 a=-1/2, q=8을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "구간 길이를 $4$로 바꾸어 중점 $p+2$와 축 $x=3$의 비교로 $g(1)=f(1)=6$에서 $f(3)=8$을 구하게 했다.",
    "primaryMethod": "구간 $[p, p+4]$의 중점 $p+2$와 축 $x=3$을 비교해 $g(p)$의 최댓값이 $p=1$에서 발생함을 파악한다.",
    "decisiveStep": "$g(1)=4a+q=6$과 $16a+q=0$을 연립해 $f(3)=q=8$을 구한다.",
    "crossConceptKeys": [
      "CC_SIMULTANEOUS_EQUATION",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_REAL_COEFFICIENT",
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-037",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 6,
    "questionType": "서술형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "standardUnit": "나머지정리와 인수분해",
    "standardUnitOrder": 2,
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": "H15-SA-02-REMAINDER_FACTOR",
    "category": "삼차식으로 나눈 나머지",
    "tags": [
      "서술형",
      "나머지정리",
      "삼차식 나눗셈"
    ],
    "content": "[서술형 1] 다항식 $f(x)$를 $x^2+2$로 나누었을 때의 나머지가 $3x-1$이고, $x-2$로 나누었을 때의 나머지가 $17$이다. $f(x)$를 $(x^2+2)(x-2)$로 나누었을 때의 나머지를 $R(x)$라 할 때, $R(-1)$의 값을 구하는 과정을 서술하시오. [6.0점]",
    "choices": [],
    "answer": "$2$",
    "solution": "다항식 $f(x)$를 $(x^2+2)(x-2)$로 나누었을 때의 몫을 $Q(x)$, 나머지 $R(x)$를 $ax^2+bx+c$ ($a, b, c$는 상수)라 하면\n$$f(x)=(x^2+2)(x-2)Q(x)+R(x)$$\n$f(x)$를 $x^2+2$로 나누었을 때의 나머지가 $3x-1$이므로, $R(x)$를 $x^2+2$로 나누었을 때의 나머지도 $3x-1$이어야 한다.\n따라서 $R(x)=a(x^2+2)+3x-1$로 놓을 수 있다.\n한편 $f(x)$를 $x-2$로 나누었을 때의 나머지가 $17$이므로 나머지정리에 의하여\n$$f(2)=R(2)=a(2^2+2)+3\\cdot 2-1=6a+5=17$$\n$6a=12$에서 $a=2$이다.\n따라서 $R(x)=2(x^2+2)+3x-1=2x^2+3x+3$이므로\n$$R(-1)=2(-1)^2+3(-1)+3=2-3+3=2$$",
    "questionPlan": {
      "reason": "이차식 x^2+2와 일차식 x-2 나눗셈 조건을 결합해 삼차식 나머지 R(x)와 R(-1)을 구하는 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "R(x)=a(x^2+2)+3x-1로 두고 f(2)=17에서 a=2를 구해 R(-1)=2를 도출하는 서술형 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제수를 $(x^2+2)(x-2)$로 바꾸고 $R(-1)=2$의 함숫값까지 구하게 했다.",
    "primaryMethod": "$R(x)=a(x^2+2)+3x-1$로 설정해 미지수를 $a$ 하나로 줄인다.",
    "decisiveStep": "$R(2)=6a+5=17$에서 $a=2$를 구해 $R(-1)=2$를 계산한다.",
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-010",
    "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
    "templateKey": null
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 12,
    "questionType": "서술형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "standardUnit": "나머지정리와 인수분해",
    "standardUnitOrder": 2,
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": "H15-SA-02-REMAINDER_FACTOR",
    "category": "완전제곱식으로 나눈 나머지",
    "tags": [
      "서술형",
      "나머지정리",
      "인수정리",
      "완전제곱식"
    ],
    "content": "[서술형 2] 모든 자연수 $n$에 대하여 다항식 $x^n(x^2+ax+b)$를 $(x-3)^2$으로 나누었을 때의 나머지가 $3^n(x-3)$일 때, $b-a$의 값을 구하는 과정을 서술하시오. (단, $a, b$는 상수) [12.0점]",
    "choices": [],
    "answer": "$11$",
    "solution": "다항식 $x^n(x^2+ax+b)$를 $(x-3)^2$으로 나누었을 때의 몫을 $Q(x)$라 하면\n$$x^n(x^2+ax+b)=(x-3)^2Q(x)+3^n(x-3)$$\n양변에 $x=3$을 대입하면 $3^n(9+3a+b)=0$이고 $3^n\\ne 0$이므로\n$$9+3a+b=0 \\implies b=-3a-9$$\n이를 $x^2+ax+b$에 대입해 인수분해하면\n$$x^2+ax-3a-9=(x-3)(x+a+3)$$\n따라서 주어진 항등식은\n$$x^n(x-3)(x+a+3)=(x-3)^2Q(x)+3^n(x-3)$$\n양변을 $x-3$으로 나누면 항등식\n$$x^n(x+a+3)=(x-3)Q(x)+3^n$$\n이 식에 다시 $x=3$을 대입하면 $3^n(a+6)=3^n$이므로\n$$a+6=1 \\implies a=-5$$\n$b=-3(-5)-9=6$이므로 구하는 값은\n$$b-a=6-(-5)=11$$",
    "questionPlan": {
      "reason": "인수정리로 x-3 인수를 약분한 뒤 다시 x=3을 대입해 계수 a, b를 구하는 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "b=-3a-9 대입 후 x-3 약분, x=3 재대입으로 a=-5, b=6을 구해 b-a=11을 계산하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제수를 $(x-3)^2$으로, 구하는 식을 $b-a=11$로 바꾸어 인수 약분과 재대입 과정을 서술하게 했다.",
    "primaryMethod": "$x=3$ 대입으로 $x^2+ax+b=(x-3)(x+a+3)$임을 보인 뒤 양변을 $x-3$으로 나눈다.",
    "decisiveStep": "약분한 식에 $x=3$을 다시 대입해 $a=-5, b=6$을 구하고 $b-a=11$을 계산한다.",
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-010",
    "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
    "templateKey": null
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 12,
    "questionType": "서술형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "standardUnit": "이차방정식과 이차함수",
    "standardUnitOrder": 5,
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "이차함수와 직선의 접점 및 두 곡선의 교점",
    "tags": [
      "서술형",
      "이차함수",
      "접선",
      "근과 계수의 관계"
    ],
    "content": "[서술형 3] 두 이차함수 $y=f(x), y=g(x)$와 일차함수 $y=h(x)$에 대하여 두 함수 $y=f(x), y=h(x)$의 그래프가 접하는 점의 $x$좌표를 $\\alpha$, 두 함수 $y=g(x), y=h(x)$의 그래프가 접하는 점의 $x$좌표를 $\\beta$라 할 때, 다음 조건을 만족시킨다. [12.0점]<br><br>(가) 두 함수 $y=f(x)$와 $y=g(x)$의 최고차항의 계수는 각각 $5$와 $1$이다.<br>(나) 두 양수 $\\alpha, \\beta$에 대하여 $\\alpha : \\beta = 1 : 3$이다.<br><br>두 이차함수 $y=f(x)$와 $y=g(x)$의 그래프가 만나는 점의 $x$좌표를 $p, q$라 할 때, $\\dfrac{|p-q|}{\\alpha}$의 값을 구하는 과정을 서술하시오.",
    "choices": [],
    "answer": "$\\sqrt{5}$",
    "solution": "$y=f(x)$와 $y=h(x)$가 $x=\\alpha$에서 접하고 $f(x)$의 최고차항의 계수가 $5$이므로\n$$f(x)-h(x)=5(x-\\alpha)^2$$\n같은 방법으로 $g(x)$의 최고차항의 계수가 $1$이고 $x=\\beta$에서 $y=h(x)$와 접하므로\n$$g(x)-h(x)=(x-\\beta)^2$$\n조건 (나)에서 $\\beta=3\\alpha$이다.\n두 이차함수 $y=f(x)$와 $y=g(x)$의 그래프의 교점의 $x$좌표 $p, q$는 방정식 $f(x)=g(x)$, 즉 $f(x)-h(x)=g(x)-h(x)$의 두 실근이므로\n$$5(x-\\alpha)^2=(x-3\\alpha)^2$$\n전개하여 정리하면\n$$5x^2-10\\alpha x+5\\alpha^2=x^2-6\\alpha x+9\\alpha^2$$\n$$4x^2-4\\alpha x-4\\alpha^2=0 \\implies x^2-\\alpha x-\\alpha^2=0$$\n이 이차방정식의 두 근이 $p, q$이므로 근과 계수의 관계에 의하여 $p+q=\\alpha$, $pq=-\\alpha^2$이다.\n따라서 $(p-q)^2=(p+q)^2-4pq=\\alpha^2-4(-\\alpha^2)=5\\alpha^2$이고 $\\alpha>0$이므로\n$$|p-q|=\\sqrt{5}\\alpha \\implies \\dfrac{|p-q|}{\\alpha}=\\sqrt{5}$$",
    "questionPlan": {
      "reason": "공통 접선 h(x)를 소거해 두 포물선의 교점 x좌표 차 |p-q|와 α의 비를 구하는 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "f-h=5(x-α)^2, g-h=(x-3α)^2에서 x^2-αx-α^2=0을 얻고 근과 계수의 관계로 √5를 도출하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "최고차항 계수를 $5$와 $1$로 설정해 이차방정식 $x^2-\\alpha x-\\alpha^2=0$과 무리수 비 $\\sqrt{5}$를 유도하게 했다.",
    "primaryMethod": "$f(x)-h(x)=5(x-\\alpha)^2$과 $g(x)-h(x)=(x-3\\alpha)^2$을 연립해 $h(x)$를 소거한다.",
    "decisiveStep": "$x^2-\\alpha x-\\alpha^2=0$에서 근과 계수의 관계로 $|p-q|=\\sqrt{5}\\alpha$를 구한다.",
    "crossConceptKeys": [
      "CC_VIETA_FORMULAS_QUADRATIC"
    ],
    "conditionKeys": [
      "COND_POSITIVE_REAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-036",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY"
  }
];
