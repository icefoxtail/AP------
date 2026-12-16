window.examTitle = "21_금당고_1학기_중간_고1_유사3";
window.examDisplayTitle = "2021 금당고 1학기 중간고사 고1 수학 유사3";
window.examMeta = {
  "stem": "21_금당고_1학기_중간_고1_유사3",
  "sourceArchiveFile": "original/high/h1/1mid/21_금당고_1학기_중간_고1_기출.js",
  "examFolder": "1mid",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 3,
  "questionCount": 22,
  "totalScore": 100.0,
  "ans_seq": [
    5,
    2,
    1,
    5,
    5,
    2,
    5,
    3,
    4,
    2,
    3,
    4,
    3,
    4,
    4,
    2,
    1,
    3,
    1,
    1
  ]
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
      "다항식",
      "연립",
      "사칙연산"
    ],
    "content": "두 다항식 $A$, $B$에 대하여 $2A+B=4x^2-3xy+5y^2$, $A-2B=-3x^2-4xy+5y^2$일 때, $A+B$는? [3.6점]",
    "choices": [
      "$x^2-xy+2y^2$",
      "$3x^2+xy+2y^2$",
      "$3x^2-xy-2y^2$",
      "$x^2-3xy+4y^2$",
      "$3x^2-xy+2y^2$"
    ],
    "answer": "⑤",
    "solution": "$2A+B=4x^2-3xy+5y^2$의 양변에 $2$를 곱하여 $A-2B=-3x^2-4xy+5y^2$과 더하면\n$5A=(8x^2-6xy+10y^2)+(-3x^2-4xy+5y^2)=5x^2-10xy+15y^2$\n이므로 $A=x^2-2xy+3y^2$이다.\n$B=(4x^2-3xy+5y^2)-2(x^2-2xy+3y^2)=2x^2+xy-y^2$이다.\n따라서 $A+B=(x^2-2xy+3y^2)+(2x^2+xy-y^2)=3x^2-xy+2y^2$이다.",
    "questionPlan": {
      "reason": "두 다항식의 연립일차식 계산 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "소거법으로 A, B를 각각 구해 더하면 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "2A+B와 A-2B를 연립해 A, B를 각각 구한 뒤 A+B를 계산하는 기본 문항이다.",
    "primaryMethod": "첫째 식의 2배와 둘째 식을 더해 5A를 구한 뒤 A, B를 차례로 구한다.",
    "decisiveStep": "2(2A+B)+(A-2B)=5A로 B를 먼저 소거하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONE"
    ],
    "integrationPattern": "SEQUENTIAL",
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
    "points": 3.6,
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
    "category": "나머지정리와 인수분해 > 항등식",
    "tags": [
      "항등식",
      "계수비교법",
      "수치대입법"
    ],
    "content": "등식 $a(x+1)^2+b(x+1)+c=3x^2+4x-2$가 $x$에 대한 항등식일 때, 상수 $a$, $b$, $c$에 대하여 $a-b+c$의 값은? [3.6점]",
    "choices": [
      "$0$",
      "$2$",
      "$4$",
      "$6$",
      "$8$"
    ],
    "answer": "②",
    "solution": "양변에 $x=-1$을 대입하면 $c=3(-1)^2+4(-1)-2=-3$이다.\n$x^2$의 계수를 비교하면 $a=3$이다.\n양변에 $x=0$을 대입하면 $a+b+c=-2$이므로 $3+b-3=-2 \\implies b=-2$이다.\n따라서 $a-b+c=3-(-2)+(-3)=2$이다.",
    "questionPlan": {
      "reason": "(x+1) 내림차순 항등식의 미정계수를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "x=-1, x=0 대입과 최고차항 계수 비교로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "수치대입법과 계수비교법을 병행해 a, b, c를 구하는 기본 문항이다.",
    "primaryMethod": "x=-1 대입으로 c=-3, 최고차항 계수로 a=3, x=0 대입으로 b=-2를 구한다.",
    "decisiveStep": "x=-1을 대입해 c=-3을 바로 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_IDENTITY"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-008",
    "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
    "templateKey": "TPL_H1_IDENTITY_SPECIAL_VALUE"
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
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": "H15-SA-02-REMAINDER_FACTOR",
    "category": "나머지정리와 인수분해 > 나머지정리",
    "tags": [
      "나머지정리",
      "연립일차방정식"
    ],
    "content": "다항식 $P(x)=2x^3+ax^2+bx-4$를 $x-1$로 나누었을 때의 나머지가 $3$이고, $x+1$로 나누었을 때의 나머지가 $-5$일 때, $P(x)$를 $x-2$로 나누었을 때의 나머지는? (단, $a$, $b$는 상수이다.) [3.6점]",
    "choices": [
      "$28$",
      "$26$",
      "$24$",
      "$22$",
      "$20$"
    ],
    "answer": "①",
    "solution": "나머지정리에 의하여 $P(1)=3$, $P(-1)=-5$이다.\n$P(1)=2+a+b-4=3 \\implies a+b=5$\n$P(-1)=-2+a-b-4=-5 \\implies a-b=1$\n두 식을 연립하면 $a=3$, $b=2$이므로 $P(x)=2x^3+3x^2+2x-4$이다.\n따라서 구하는 나머지는 $P(2)=2(8)+3(4)+2(2)-4=28$이다.",
    "questionPlan": {
      "reason": "두 일차식 나머지 조건으로 미정계수를 구한 뒤 P(2)를 계산하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "P(1)=3, P(-1)=-5를 연립해 a, b를 구하고 P(2)를 계산해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "나머지정리 두 식을 연립해 다항식을 확정한 뒤 P(2)를 구하는 기본 문항이다.",
    "primaryMethod": "P(1)=3, P(-1)=-5에서 a+b=5, a-b=1을 연립해 a=3, b=2를 구한다.",
    "decisiveStep": "P(1)=3과 P(-1)=-5로 연립방정식을 세우는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-012",
    "problemTypeKey": null,
    "templateKey": null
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
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H15-SA-04-COMPLEX_OPERATION",
    "category": "복소수 > 복소수의 나눗셈과 실수·허수부분",
    "tags": [
      "복소수",
      "실수부분",
      "허수부분"
    ],
    "content": "복소수 $z=\\dfrac{a-4i}{2+i}$의 실수부분과 허수부분의 합이 $0$일 때, 실수 $a$의 값은? (단, $i=\\sqrt{-1}$) [3.6점]",
    "choices": [
      "$-12$",
      "$-4$",
      "$4$",
      "$8$",
      "$12$"
    ],
    "answer": "⑤",
    "solution": "분모와 분자에 $2-i$를 곱하면\n$z=\\dfrac{(a-4i)(2-i)}{(2+i)(2-i)}=\\dfrac{(2a-4)-(a+8)i}{5}=\\dfrac{2a-4}{5}-\\dfrac{a+8}{5}i$\n실수부분과 허수부분의 합이 $0$이므로 $\\dfrac{2a-4}{5}-\\dfrac{a+8}{5}=0$이다.\n따라서 $a-12=0$이므로 $a=12$이다.",
    "questionPlan": {
      "reason": "복소수 분수식의 실수부분과 허수부분의 합 조건을 푸는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "분모 실수화 후 실수부분+허수부분=0을 풀어 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분모의 켤레복소수 2-i를 곱해 실수부분과 허수부분을 분리하는 기본 문항이다.",
    "primaryMethod": "분자·분모에 2-i를 곱해 실수부와 허수부를 나눈 뒤 그 합이 0이 되게 한다.",
    "decisiveStep": "(2a-4)/5 - (a+8)/5 = 0에서 부호 실수 없이 a=12를 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-023",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION"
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
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-DISCRIMINANT",
    "conceptClusterKey": "H15-SA-05-DISCRIMINANT",
    "category": "이차방정식 > 판별식과 중근",
    "tags": [
      "이차방정식",
      "판별식",
      "중근"
    ],
    "content": "$x$에 대한 이차방정식 $x^2-2(k+2)x+k^2+5k-2=0$이 중근 $\\alpha$를 가질 때, $k\\alpha$의 값은? (단, $k$는 상수이다.) [3.6점]",
    "choices": [
      "$24$",
      "$30$",
      "$36$",
      "$42$",
      "$48$"
    ],
    "answer": "⑤",
    "solution": "중근을 가지므로 판별식 $D=0$이다.\n$\\dfrac{D}{4}=(k+2)^2-(k^2+5k-2)=k^2+4k+4-k^2-5k+2=-k+6=0 \\implies k=6$\n$k=6$을 방정식에 대입하면 $x^2-16x+64=(x-8)^2=0$이므로 중근은 $\\alpha=8$이다.\n따라서 $k\\alpha=6\\times 8=48$이다.",
    "questionPlan": {
      "reason": "중근 조건 D=0으로 k와 중근 α를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "짝수 판별식에서 k=6을 구한 뒤 대입하여 중근 α=8을 구해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "D/4=0으로 k=6을 먼저 구한 뒤 방정식에 대입해 중근 α=8을 찾는 기본 문항이다.",
    "primaryMethod": "D/4=(k+2)^2-(k^2+5k-2)=0에서 k=6을 구하고 중근 α=k+2=8을 구한다.",
    "decisiveStep": "짝수 판별식에서 k^2 항이 소거되어 k=6이 즉시 결정되는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_DOUBLE_ROOT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-028",
    "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
    "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 3.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "category": "이차방정식과 이차함수 > 이차함수의 최대·최소",
    "tags": [
      "이차함수",
      "최솟값"
    ],
    "content": "이차함수 $f(x)=3x^2-12x+k$의 최솟값이 $-5$일 때, $k+f(3)$의 값은? (단, $k$는 상수이다.) [3.6점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "②",
    "solution": "$f(x)=3(x-2)^2+k-12$이므로 최솟값은 $k-12=-5 \\implies k=7$이다.\n$f(x)=3(x-2)^2-5$에서 $f(3)=3(3-2)^2-5=-2$이다.\n따라서 $k+f(3)=7+(-2)=5$이다.",
    "questionPlan": {
      "reason": "이차함수의 최솟값 조건으로 상수항 k를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "표준형 변환 후 최솟값 k-12=-5에서 k=7을 구해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "표준형 3(x-2)^2+k-12의 꼭짓점 y좌표가 최솟값 -5임을 이용해 k와 f(3)을 구하는 기본 문항이다.",
    "primaryMethod": "3(x-2)^2+k-12로 고쳐 k-12=-5에서 k=7을 구한다.",
    "decisiveStep": "표준형 변환 시 -12를 정확히 빼서 k-12=-5를 세우는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-037",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 3.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-HIGHER_EQUATION",
    "conceptClusterKey": "H15-SA-07-HIGHER_EQUATION",
    "category": "방정식 > 삼차방정식의 근",
    "tags": [
      "삼차방정식",
      "조립제법",
      "근과 계수의 관계"
    ],
    "content": "$x$에 대한 삼차방정식 $x^3+ax^2-(a+5)x+6=0$의 한 근이 $-1$일 때, 나머지 두 근을 $\\alpha$, $\\beta$라 하자. $\\alpha^2+\\beta^2$의 값은? (단, $a$는 상수이다.) [3.6점]",
    "choices": [
      "$8$",
      "$12$",
      "$16$",
      "$20$",
      "$24$"
    ],
    "answer": "⑤",
    "solution": "$x=-1$을 대입하면 $-1+a+(a+5)+6=0 \\implies 2a=-10 \\implies a=-5$이다.\n방정식 $x^3-5x^2+6=0$의 좌변을 인수분해하면 $(x+1)(x^2-6x+6)=0$이다.\n나머지 두 근 $\\alpha$, $\\beta$는 $x^2-6x+6=0$의 두 근이므로 $\\alpha+\\beta=6$, $\\alpha\\beta=6$이다.\n따라서 $\\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta=6^2-2(6)=24$이다.",
    "questionPlan": {
      "reason": "삼차방정식의 한 근이 주어졌을 때 나머지 두 근의 제곱합을 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "x=-1 대입으로 a=-5를 구하고 인수분해 후 근과 계수의 관계로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "한 근 x=-1을 대입해 a를 결정한 뒤 인수정리·조립제법으로 이차방정식을 끌어내어 α^2+β^2을 구하는 문항이다.",
    "primaryMethod": "x=-1 대입으로 a=-5를 구한 뒤 (x+1)(x^2-6x+6)=0으로 분해한다.",
    "decisiveStep": "a=-5를 대입한 x^3-5x^2+6=0을 (x+1)(x^2-6x+6)=0으로 인수분해하는 단계",
    "crossConceptKeys": [
      "CC_ROOT_COEFF"
    ],
    "conditionKeys": [
      "COND_NONE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-039",
    "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
    "templateKey": "TPL_H1_HIGHER_FACTOR_ROOT"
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
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_ROOT",
    "conceptClusterKey": "H15-SA-04-COMPLEX_ROOT",
    "category": "이차방정식 > 이차방정식의 켤레근",
    "tags": [
      "이차방정식",
      "켤레근",
      "복소수"
    ],
    "content": "계수가 모두 실수인 이차방정식 $x^2+ax+b=0$의 한 근이 $\\dfrac{10}{1-3i}$일 때, 두 실수 $a$, $b$에 대하여 $b-a$의 값은? (단, $i=\\sqrt{-1}$) [3.8점]",
    "choices": [
      "$8$",
      "$10$",
      "$12$",
      "$14$",
      "$16$"
    ],
    "answer": "③",
    "solution": "$\\dfrac{10}{1-3i}=\\dfrac{10(1+3i)}{(1-3i)(1+3i)}=\\dfrac{10(1+3i)}{10}=1+3i$이다.\n계수가 모두 실수이므로 다른 한 근은 $1-3i$이다.\n근과 계수의 관계에 의하여 $(1+3i)+(1-3i)=-a \\implies a=-2$,\n$(1+3i)(1-3i)=b \\implies b=1+9=10$이다.\n따라서 $b-a=10-(-2)=12$이다.",
    "questionPlan": {
      "reason": "분수 복소수를 실수화한 뒤 실계수 이차방정식의 켤레근 성질을 쓰는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "1+3i와 1-3i의 합과 곱으로 a, b를 구해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "10/(1-3i)=1+3i로 간단히 한 뒤 실계수 조건으로 켤레근 1-3i를 적용하는 문항이다.",
    "primaryMethod": "분모를 실수화해 한 근 1+3i를 구하고 켤레근 1-3i와 함께 근과 계수의 관계를 쓴다.",
    "decisiveStep": "실수 계수 조건으로부터 다른 한 근이 1-3i임을 확정하는 단계",
    "crossConceptKeys": [
      "CC_ROOT_COEFF"
    ],
    "conditionKeys": [
      "COND_REAL_COEFF"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-032",
    "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
    "templateKey": null
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 3.8,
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
    "category": "나머지정리와 인수분해 > 이차식의 인수분해 조건",
    "tags": [
      "인수분해",
      "이변수 이차식"
    ],
    "content": "$x$, $y$에 대한 이차식 $x^2+2xy-3y^2+2x+ky-3$이 $x$, $y$에 대한 두 일차식의 곱으로 인수분해될 때, 모든 상수 $k$의 값의 곱은? [3.8점]",
    "choices": [
      "$-36$",
      "$-48$",
      "$-54$",
      "$-60$",
      "$-64$"
    ],
    "answer": "④",
    "solution": "$x^2+2xy-3y^2=(x+3y)(x-y)$이므로 주어진 식을 $(x+3y+a)(x-y+b)$로 놓자.\n전개하면 $x^2+2xy-3y^2+(a+b)x+(3b-a)y+ab$이므로\n$a+b=2$, $ab=-3$, $k=3b-a$이다.\n$a+b=2$, $ab=-3$을 만족시키는 $(a, b)$는 $(3, -1)$ 또는 $(-1, 3)$이다.\n$(a, b)=(3, -1)$일 때 $k=-3-3=-6$, $(a, b)=(-1, 3)$일 때 $k=9-(-1)=10$이다.\n따라서 모든 $k$의 값의 곱은 $(-6)\\times 10=-60$이다.",
    "questionPlan": {
      "reason": "이변수 이차식이 두 일차식의 곱으로 인수분해될 조건을 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "(x+3y+a)(x-y+b) 전개 후 두 쌍의 (a, b)로부터 k 값을 모두 구해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "a+b=2, ab=-3을 만족하는 두 순서쌍 (3,-1), (-1,3)이 서로 다른 k를 만든다는 점을 모두 구해야 하는 문항이다.",
    "primaryMethod": "(x+3y+a)(x-y+b)를 전개해 a+b=2, ab=-3의 두 해로부터 k=-6, 10을 구한다.",
    "decisiveStep": "a, b의 대칭성에도 불구하고 k=3b-a는 비대칭이므로 두 순서쌍에서 서로 다른 k가 나옴을 확인하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONE"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-017",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_STANDARD"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.0,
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
    "category": "이차방정식과 이차함수 > 포물선과 직선의 접함 조건",
    "tags": [
      "이차함수",
      "직선",
      "판별식",
      "항등식"
    ],
    "content": "실수 $k$의 값에 관계없이 이차함수 $y=x^2+(2k-a)x+k^2+k+b$의 그래프가 직선 $y=-2x+3k$에 항상 접할 때, 두 실수 $a$, $b$에 대하여 $2a+b$의 값은? [4점]",
    "choices": [
      "$8$",
      "$9$",
      "$10$",
      "$11$",
      "$12$"
    ],
    "answer": "②",
    "solution": "$x^2+(2k-a)x+k^2+k+b=-2x+3k$, 즉 $x^2+(2k-a+2)x+k^2-2k+b=0$이 중근을 가져야 하므로\n$D=(2k-a+2)^2-4(k^2-2k+b)=0$\n$4k^2+4(2-a)k+(2-a)^2-4k^2+8k-4b=0$\n$4(4-a)k+(2-a)^2-4b=0$\n이 식이 $k$의 값에 관계없이 항상 성립하므로 $4-a=0$, $(2-a)^2-4b=0$이다.\n따라서 $a=4$, $b=1$이므로 $2a+b=2(4)+1=9$이다.",
    "questionPlan": {
      "reason": "k값에 관계없이 포물선과 직선이 항상 접할 조건을 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "판별식 D=0을 k에 대한 항등식으로 정리해 a, b를 구하면 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "접할 조건 D=0을 세운 뒤 k에 대한 내림차순 항등식으로 계수 비교를 수행하는 문항이다.",
    "primaryMethod": "연립방정식의 판별식 D=0에서 k^2 항을 소거하고 k의 계수와 상수항을 모두 0으로 둔다.",
    "decisiveStep": "D=0 식을 k에 관한 항등식 4(4-a)k+(2-a)^2-4b=0으로 정리하는 단계",
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_IDENTITY"
    ],
    "conditionKeys": [
      "COND_TANGENT",
      "COND_IDENTITY"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-036",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.0,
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
    "category": "나머지정리와 인수분해 > 인수정리",
    "tags": [
      "다항식",
      "인수정리"
    ],
    "content": "이차다항식 $P(x)$와 일차다항식 $Q(x)$가 다음 조건을 만족시킨다.<br>(가) 모든 실수 $x$에 대하여 $P(x)Q(x)$는 $x^2-4$와 $x-1$로 각각 나누어떨어진다.<br>(나) $P(1)=3$이고 $Q(0)=4$이다.<br>이때 $P(4)+Q(3)$의 값은? [4점]",
    "choices": [
      "$-28$",
      "$-24$",
      "$-20$",
      "$-16$",
      "$-12$"
    ],
    "answer": "③",
    "solution": "$P(x)Q(x)$가 $(x-2)(x+2)$와 $x-1$로 나누어떨어지므로 $P(1)Q(1)=0$이다.\n$P(1)=3\\neq 0$이므로 $Q(1)=0$이어야 하고, 일차다항식 $Q(x)$는 $Q(x)=m(x-1)$ 꼴이다.\n$Q(0)=-m=4$이므로 $m=-4$, 즉 $Q(x)=-4x+4$이다.\n또 $P(x)$는 $x^2-4$를 인수로 갖는 이차다항식이므로 $P(x)=a(x^2-4)$라 하면\n$P(1)=-3a=3 \\implies a=-1$이므로 $P(x)=-(x^2-4)$이다.\n따라서 $P(4)+Q(3)=-(16-4)+(-12+4)=-12-8=-20$이다.",
    "questionPlan": {
      "reason": "두 다항식의 곱의 인수 배분 조건으로 P(x), Q(x)를 결정하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "P(1)≠0에서 Q(1)=0을 확정하고 나머지 인수를 P(x)에 배정해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "P(1)=3≠0으로부터 일차식 Q(x)가 x-1을 인수 가짐을 먼저 결정하고 이차식 P(x)를 x^2-4의 상수배로 확정하는 문항이다.",
    "primaryMethod": "P(1)≠0에서 Q(1)=0을 얻어 Q(x)=-4(x-1)을 구하고 P(x)=a(x^2-4)를 P(1)=3으로 결정한다.",
    "decisiveStep": "P(1)=3이므로 인수 x-1이 P(x)가 아니라 Q(x)에 속함을 확정하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_DIVISIBLE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-011",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.0,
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
    "category": "이차방정식과 이차함수 > 이차함수의 최대·최소 활용",
    "tags": [
      "이차함수",
      "최댓값",
      "넓이",
      "도형 활용"
    ],
    "content": "한쪽은 기존의 긴 벽을 이용하고, 나머지 세 면과 내부 칸막이 $3$개를 길이가 $240\\text{ m}$인 철망으로 둘러싸서 그림과 같이 합동인 $4$개의 직사각형 모양의 꽃밭을 나란히 만들려고 한다. 꽃밭 전체 넓이의 최댓값은? (단, 벽의 길이는 충분하며 철망의 두께는 생각하지 않는다.) [4점]",
    "choices": [
      "$2400\\text{ m}^2$",
      "$2560\\text{ m}^2$",
      "$2720\\text{ m}^2$",
      "$2880\\text{ m}^2$",
      "$3200\\text{ m}^2$"
    ],
    "answer": "④",
    "solution": "벽에 수직인 변의 길이를 $h\\text{ m}$, 벽과 평행한 전체 가로 길이를 $w\\text{ m}$라 하면 세로 변이 양 끝 $2$개와 내부 칸막이 $3$개로 총 $5$개이므로\n$w+5h=240 \\implies w=240-5h$ (단, $0<h<48$)\n꽃밭 전체 넓이 $S$는\n$S=wh=(240-5h)h=-5h^2+240h=-5(h-24)^2+2880$\n따라서 $h=24$일 때 꽃밭 전체 넓이의 최댓값은 $2880\\text{ m}^2$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_금당고_1학기_중간_고1_유사3_plans/q12-problem.plan.json"
    },
    "solutionPlan": {
      "reason": "둘레 조건식 w+5h=240을 대입한 이차함수의 최댓값 계산만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "벽면을 제외한 가로 1개와 세로 5개(외벽 2개+칸막이 3개)의 합이 240임을 식에 반영해 넓이의 최댓값을 구하는 문항이다.",
    "primaryMethod": "w+5h=240에서 w=240-5h를 대입해 S=-5(h-24)^2+2880의 최댓값을 구한다.",
    "decisiveStep": "세로 철망이 양쪽 외벽 2개와 내부 칸막이 3개를 합쳐 총 5개(5h)임을 정확히 세는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE_LENGTH"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "image": "assets/images/21_금당고_1학기_중간_고1_유사3/q12-problem.svg",
    "rpmPrimaryRecordId": "H1-RPM-038",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_MODEL"
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.2,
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
    "category": "방정식 > 삼차방정식의 허근의 성질",
    "tags": [
      "삼차방정식",
      "허근",
      "분모의 실수화"
    ],
    "content": "방정식 $x^3=1$의 한 허근을 $\\omega$라 할 때, $\\dfrac{1}{\\omega^5+3\\omega^2+2\\omega+5}=a\\omega+b$를 만족시키는 두 실수 $a$, $b$에 대하여 $a+b$의 값은? [4.2점]",
    "choices": [
      "$\\dfrac{1}{7}$",
      "$\\dfrac{3}{7}$",
      "$\\dfrac{5}{7}$",
      "$1$",
      "$\\dfrac{9}{7}$"
    ],
    "answer": "③",
    "solution": "$\\omega^3=1$, $\\omega^2+\\omega+1=0$이므로 분모는\n$\\omega^5+3\\omega^2+2\\omega+5=\\omega^2+3\\omega^2+2\\omega+5=4\\omega^2+2\\omega+5=4(-\\omega-1)+2\\omega+5=1-2\\omega$\n또 $\\omega$와 $\\omega^2$은 $x^2+x+1=0$의 두 근이므로 $\\omega+\\omega^2=-1$, $\\omega^3=1$이다.\n$\\dfrac{1}{1-2\\omega}=\\dfrac{1-2\\omega^2}{(1-2\\omega)(1-2\\omega^2)}=\\dfrac{1-2(-\\omega-1)}{1-2(\\omega+\\omega^2)+4\\omega^3}=\\dfrac{2\\omega+3}{1+2+4}=\\dfrac{2}{7}\\omega+\\dfrac{3}{7}$\n따라서 $a=\\dfrac{2}{7}$, $b=\\dfrac{3}{7}$이므로 $a+b=\\dfrac{5}{7}$이다.",
    "questionPlan": {
      "reason": "삼차방정식의 허근 ω의 차수를 낮추고 역수를 aω+b 꼴로 정리하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "분모를 1-2ω로 줄인 뒤 분모·분자에 1-2ω^2을 곱해 실수화하면 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "ω^5=ω^2으로 차수를 낮춰 분모를 1-2ω로 만든 뒤 켤레근 1-2ω^2을 곱해 분모를 실수화하는 문항이다.",
    "primaryMethod": "분모를 1-2ω로 정리하고 분모·분자에 1-2ω^2을 곱한 뒤 ω+ω^2=-1, ω^3=1을 대입한다.",
    "decisiveStep": "1/(1-2ω)의 분모·분자에 켤레식 1-2ω^2을 곱해 분모를 정수 7로 만드는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-031",
    "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
    "templateKey": "TPL_H1_COMPLEX_CONJUGATE_ROOT_EQUATION"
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
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-06",
    "subUnitKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "conceptClusterKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "category": "이차방정식 > 근과 계수의 관계와 이차방정식 작성",
    "tags": [
      "이차방정식",
      "근과 계수의 관계",
      "차수 낮추기"
    ],
    "content": "이차방정식 $x^2-5x+3=0$의 두 근을 $\\alpha$, $\\beta$라 할 때, $\\dfrac{1}{\\alpha^2-4\\alpha+1}$과 $\\dfrac{1}{\\beta^2-4\\beta+1}$을 두 근으로 하고 $x^2$의 계수가 $1$인 이차방정식을 $x^2+px+q=0$이라 하자. $p+q$의 값은? [4.2점]",
    "choices": [
      "$-1$",
      "$-\\dfrac{2}{3}$",
      "$-\\dfrac{1}{3}$",
      "$0$",
      "$\\dfrac{1}{3}$"
    ],
    "answer": "④",
    "solution": "$\\alpha^2-5\\alpha+3=0$이므로 $\\alpha^2-4\\alpha+1=\\alpha-2$이고, 마찬가지로 $\\beta^2-4\\beta+1=\\beta-2$이다.\n근과 계수의 관계에 의하여 $\\alpha+\\beta=5$, $\\alpha\\beta=3$이다.\n두 근 $\\dfrac{1}{\\alpha-2}$, $\\dfrac{1}{\\beta-2}$의 합은\n$\\dfrac{1}{\\alpha-2}+\\dfrac{1}{\\beta-2}=\\dfrac{(\\alpha+\\beta)-4}{\\alpha\\beta-2(\\alpha+\\beta)+4}=\\dfrac{5-4}{3-10+4}=-\\dfrac{1}{3}$\n두 근의 곱은 $\\dfrac{1}{(\\alpha-2)(\\beta-2)}=-\\dfrac{1}{3}$이다.\n따라서 $p=\\dfrac{1}{3}$, $q=-\\dfrac{1}{3}$이므로 $p+q=0$이다.",
    "questionPlan": {
      "reason": "이차방정식의 차수를 낮춘 뒤 역수꼴 두 근을 갖는 이차방정식을 세우는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "α^2-4α+1=α-2로 차수를 낮추고 합과 곱을 계산해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차항을 일차식 α-2로 축소한 뒤 1/(α-2), 1/(β-2)의 합과 곱으로 p, q를 구하는 문항이다.",
    "primaryMethod": "α^2-5α+3=0을 이용해 α^2-4α+1=α-2로 고친 뒤 합과 곱을 계산한다.",
    "decisiveStep": "분모 α^2-4α+1을 α-2로 차수 낮추기하여 통분을 단순화하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-030",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_VIETA_TRANSFORMED_ROOT"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.3,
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
    "category": "나머지정리와 인수분해 > 삼차식으로 나눈 나머지",
    "tags": [
      "나머지정리",
      "삼차식으로 나눈 나머지"
    ],
    "content": "다항식 $f(x)$를 $x^2-x+1$로 나누었을 때의 나머지가 $3x+k$이고, $x+1$로 나누었을 때의 나머지가 $8$이다. $f(x)$를 $x^3+1$로 나누었을 때의 나머지를 $R(x)$라 할 때, $R(1)=10$이 되도록 하는 상수 $k$의 값은? [4.3점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "④",
    "solution": "$x^3+1=(x+1)(x^2-x+1)$이고 $R(x)$는 이차 이하의 다항식이며 $f(x)$를 $x^2-x+1$로 나눈 나머지가 $3x+k$이므로\n$R(x)=a(x^2-x+1)+3x+k$라 할 수 있다.\n$f(-1)=R(-1)=3a-3+k=8 \\implies 3a+k=11$\n또 $R(1)=a(1-1+1)+3+k=10 \\implies a+k=7$\n두 식을 빼면 $2a=4 \\implies a=2$이고, 따라서 $k=5$이다.",
    "questionPlan": {
      "reason": "삼차식 x^3+1로 나눈 나머지 R(x)에서 R(1)=10 조건으로 미정계수 k를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "R(x)=a(x^2-x+1)+3x+k에 x=-1, 1을 대입해 연립하면 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차식 나머지를 a(x^2-x+1)+3x+k로 설정하고 R(-1)=8과 R(1)=10을 연립해 k를 역산하는 문항이다.",
    "primaryMethod": "R(x)=a(x^2-x+1)+3x+k에 x=-1과 x=1을 대입해 3a+k=11, a+k=7을 연립한다.",
    "decisiveStep": "R(x)를 a(x^2-x+1)+3x+k로 두고 두 조건식을 연립해 k=5를 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-010",
    "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
    "templateKey": null
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-EQUATION_APPLICATION",
    "conceptClusterKey": "H15-SA-07-EQUATION_APPLICATION",
    "category": "방정식 > 삼차방정식의 자연수 근",
    "tags": [
      "삼차방정식",
      "자연수 근",
      "인수정리"
    ],
    "content": "삼차방정식 $x^3-8x^2+(m+15)x-3m=0$의 세 근 $\\alpha$, $\\beta$, $\\gamma$가 모두 서로 다른 자연수일 때, $\\alpha^2+\\beta^2+\\gamma^2+m$의 값은? (단, $m$은 상수이다.) [4.3점]",
    "choices": [
      "$28$",
      "$30$",
      "$32$",
      "$34$",
      "$36$"
    ],
    "answer": "②",
    "solution": "주어진 식에 $x=3$을 대입하면 $27-72+3(m+15)-3m=0$이므로 $x-3$을 인수로 갖는다.\n조립제법으로 인수분해하면 $(x-3)(x^2-5x+m)=0$이다.\n세 근이 모두 서로 다른 자연수이므로 $x^2-5x+m=0$의 두 근은 $3$이 아닌 서로 다른 두 자연수이고 합이 $5$이다.\n합이 $5$인 두 자연수 쌍 $(1, 4)$, $(2, 3)$ 중 $3$을 포함하지 않는 것은 $(1, 4)$뿐이므로 세 근은 $1, 3, 4$이고 $m=1\\times 4=4$이다.\n따라서 $\\alpha^2+\\beta^2+\\gamma^2+m=1^2+3^2+4^2+4=1+9+16+4=30$이다.",
    "questionPlan": {
      "reason": "삼차방정식의 정수 근 조건을 인수정리와 자연수 분할로 푸는 발전 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "x=3 인수를 분리한 뒤 x^2-5x+m=0의 두 근이 1, 4로 유일함을 보여 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "미정계수 m이 소거되는 x=3을 찾아 (x-3)(x^2-5x+m)=0으로 인수분해하고 서로 다른 자연수 조건으로 (2,3)을 배제하는 발전 문항이다.",
    "primaryMethod": "x=3을 찾아 (x-3)(x^2-5x+m)=0으로 분해한 뒤 합이 5인 서로 다른 자연수 중 3이 아닌 1, 4를 고른다.",
    "decisiveStep": "합이 5인 자연수 쌍 (1, 4)와 (2, 3) 중 세 근이 모두 달라야 하므로 (2, 3)을 제외하는 단계",
    "crossConceptKeys": [
      "CC_FACTOR_THEOREM"
    ],
    "conditionKeys": [
      "COND_DISTINCT_NATURAL_ROOTS"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-043",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.3,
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
    "category": "다항식의 연산 > 곱셈 공식의 변형과 인수분해",
    "tags": [
      "다항식",
      "곱셈 공식의 변형",
      "인수분해"
    ],
    "content": "모든 실수 $x$에 대하여 두 이차다항식 $P(x)$, $Q(x)$가 다음 조건을 만족시킨다.<br>(가) $P(x)+Q(x)=2$<br>(나) $\\{P(x)\\}^3+\\{Q(x)\\}^3=6x^4+12x^3+6x^2+2$<br>$P(x)$의 최고차항의 계수가 양수일 때, $P(2)+Q(1)$의 값은? [4.3점]",
    "choices": [
      "$6$",
      "$5$",
      "$4$",
      "$3$",
      "$2$"
    ],
    "answer": "①",
    "solution": "$P(x)+Q(x)=2$이므로 $\\{P(x)\\}^3+\\{Q(x)\\}^3=\\{P(x)+Q(x)\\}^3-3P(x)Q(x)\\{P(x)+Q(x)\\}=8-6P(x)Q(x)$이다.\n$8-6P(x)Q(x)=6x^4+12x^3+6x^2+2$에서 $6P(x)Q(x)=6-6x^2(x+1)^2$이므로\n$P(x)Q(x)=1-\\{x(x+1)\\}^2=(x^2+x+1)(-x^2-x+1)$\n$P(x)+Q(x)=2$이고 $P(x)$의 최고차항의 계수가 양수이므로 $P(x)=x^2+x+1$, $Q(x)=-x^2-x+1$이다.\n따라서 $P(2)+Q(1)=(4+2+1)+(-1-1+1)=7+(-1)=6$이다.",
    "questionPlan": {
      "reason": "두 다항식의 합과 세제곱 합으로 곱 P(x)Q(x)를 역산해 각 다항식을 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "P(x)Q(x)=1-{x(x+1)}^2을 합차 공식으로 인수분해해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세제곱 합 변형식으로 P(x)Q(x)=1-x^2(x+1)^2을 유도한 뒤 합차 공식으로 두 이차다항식을 결정하는 문항이다.",
    "primaryMethod": "8-6P(x)Q(x)=6x^4+12x^3+6x^2+2에서 P(x)Q(x)=1-{x(x+1)}^2을 얻어 인수분해한다.",
    "decisiveStep": "1-x^2(x+1)^2을 합차 공식으로 (x^2+x+1)(-x^2-x+1)로 인수분해하는 단계",
    "crossConceptKeys": [
      "CC_FACTORIZATION"
    ],
    "conditionKeys": [
      "COND_POSITIVE_LEADING_COEFF"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-003",
    "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
    "templateKey": "TPL_H1_FORMULA_SYMMETRIC"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4.4,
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
    "category": "이차방정식과 이차함수 > 치환을 이용한 이차함수의 최대·최소",
    "tags": [
      "이차함수",
      "치환",
      "최댓값",
      "최솟값"
    ],
    "content": "함수 $f(x)=\\begin{cases}-x^2-2x+4 & (x<0)\\\\x^2-4x+5 & (x\\ge 0)\\end{cases}$에 대하여 $g(x)=\\{f(x)\\}^2-8f(x)+10$이라 하자. $-2\\le x\\le 3$에서 $g(x)$의 최댓값을 $M$, 최솟값을 $m$이라 할 때, $M-m$의 값은? [4.4점]",
    "choices": [
      "$5$",
      "$7$",
      "$9$",
      "$11$",
      "$13$"
    ],
    "answer": "③",
    "solution": "$f(x)=t$로 치환하면 $-2\\le x<0$에서 $f(x)=-(x+1)^2+5$이므로 $4\\le t\\le 5$이다.\n$0\\le x\\le 3$에서 $f(x)=(x-2)^2+1$이므로 $x=2$일 때 최솟값 $1$, $x=0$일 때 최댓값 $5$로 $1\\le t\\le 5$이다.\n따라서 $-2\\le x\\le 3$에서 $t$의 값의 범위는 $1\\le t\\le 5$이다.\n$g(x)=t^2-8t+10=(t-4)^2-6$이므로 $1\\le t\\le 5$에서\n$t=4$일 때 최솟값 $m=-6$, $t=1$일 때 최댓값 $M=(1-4)^2-6=3$이다.\n그러므로 $M-m=3-(-6)=9$이다.",
    "questionPlan": {
      "reason": "구간별 이차함수의 치역을 구한 뒤 합성 이차함수의 최대·최소를 구하는 발전 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "t=f(x)의 범위 1<=t<=5를 구하고 (t-4)^2-6의 최대·최소를 구해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "구간별 정의된 f(x)의 치역 1<=t<=5를 먼저 정확히 구한 뒤 t에 대한 이차함수의 최대·최소를 구하는 발전 문항이다.",
    "primaryMethod": "두 구간에서 f(x)의 치역 합집합 1<=t<=5를 구하고 (t-4)^2-6의 최댓값 3, 최솟값 -6을 구한다.",
    "decisiveStep": "x<0과 x>=0 두 구간에서의 치역 [4, 5]와 [1, 5]를 합쳐 t의 범위 [1, 5]를 확정하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_PIECEWISE",
      "COND_CLOSED_INTERVAL"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-037",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 4.7,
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
    "category": "이차방정식과 이차함수 > 접하는 이차함수의 최대·최소",
    "tags": [
      "이차함수",
      "판별식",
      "최댓값"
    ],
    "content": "두 양수 $p$, $q$에 대하여 이차함수 $f(x)=x^2-2px+q$의 그래프가 $x$축에 접하고, $-2p\\le x\\le p$에서 $f(x)$의 최댓값이 $81$일 때, $p+q$의 값은? [4.7점]",
    "choices": [
      "$12$",
      "$9$",
      "$6$",
      "$3$",
      "$0$"
    ],
    "answer": "①",
    "solution": "$y=f(x)$의 그래프가 $x$축에 접하므로 방정식 $x^2-2px+q=0$의 판별식 $\\dfrac{D}{4}=p^2-q=0 \\implies q=p^2$이다.\n따라서 $f(x)=(x-p)^2$이고, $-2p\\le x\\le p$에서 $p>0$이므로 대칭축 $x=p$로부터 가장 먼 $x=-2p$일 때 최댓값을 갖는다.\n$f(-2p)=(-2p-p)^2=9p^2=81 \\implies p^2=9$\n$p>0$이므로 $p=3$, $q=p^2=9$이다.\n따라서 $p+q=3+9=12$이다.",
    "questionPlan": {
      "reason": "x축에 접하는 이차함수의 문자 구간 최댓값 조건으로 미지수를 구하는 발전 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "q=p^2을 구해 f(x)=(x-p)^2으로 고치고 x=-2p에서의 최댓값으로 p를 구해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "x축 접함 조건으로 f(x)=(x-p)^2을 얻고 문자 구간 [-2p, p]에서 최댓값이 x=-2p에서 발생함을 판단하는 발전 문항이다.",
    "primaryMethod": "D/4=0에서 q=p^2을 얻어 f(x)=(x-p)^2에 x=-2p를 대입해 9p^2=81을 푼다.",
    "decisiveStep": "구간 [-2p, p]에서 대칭축 x=p로부터 가장 먼 점이 x=-2p임을 확인하는 단계",
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_TANGENT",
      "COND_CLOSED_INTERVAL"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-037",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 4.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": "H15-SA-02-REMAINDER_FACTOR",
    "category": "나머지정리와 인수분해 > 상반다항식의 인수분해",
    "tags": [
      "인수분해",
      "상반다항식",
      "치환"
    ],
    "content": "$2$보다 큰 자연수 $k$에 대하여 다항식 $P(x)=x^4+(n-2)x^3+(2n-6)x^2+(n-2)x+1$이 $x^2+kx+1$을 인수로 가질 때의 자연수 $n$을 $f(k)$라 하자. 이때 $f(5)-f(3)$의 값은? [4.8점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "①",
    "solution": "$P(x)$가 $x^2+kx+1$을 인수로 가지므로 $x^2+kx+1=0$의 근에 대하여 $x\\neq 0$이고 $x+\\dfrac{1}{x}=-k$이다.\n$P(x)=0$의 양변을 $x^2$으로 나누고 $t=x+\\dfrac{1}{x}$로 치환하면\n$\\left(x^2+\\dfrac{1}{x^2}\\right)+(n-2)\\left(x+\\dfrac{1}{x}\\right)+2n-6=(t^2-2)+(n-2)t+2n-6=t^2+(n-2)t+2n-8=0$\n$t=-k$를 대입하면 $k^2-(n-2)k+2n-8=0 \\implies n(k-2)=k^2+2k-8=(k-2)(k+4)$이다.\n$k>2$이므로 $n=f(k)=k+4$이다.\n따라서 $f(5)-f(3)=9-7=2$이다.",
    "questionPlan": {
      "reason": "상반다항식이 x^2+kx+1을 인수로 가질 조건을 치환으로 푸는 발전 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "x+1/x=-k를 대입해 n(k-2)=(k-2)(k+4)에서 f(k)=k+4를 구해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상반다항식을 x^2으로 나누어 x+1/x=t로 치환한 뒤 t=-k를 대입해 (k-2)를 약분하여 f(k)를 구하는 고난도 문항이다.",
    "primaryMethod": "x+1/x=t로 치환한 식에 t=-k를 대입해 n(k-2)=(k-2)(k+4)로부터 f(k)=k+4를 얻는다.",
    "decisiveStep": "상반다항식을 t=x+1/x로 변환한 뒤 t=-k를 대입해 k-2로 약분하는 단계",
    "crossConceptKeys": [
      "CC_RECIPROCAL_POLY"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-011",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 10.0,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "이차방정식과 이차함수 > 위치 관계와 사차함수의 최대·최소",
    "tags": [
      "이차함수",
      "직선",
      "판별식",
      "치환",
      "서술형"
    ],
    "content": "직선 $y=2kx+2$는 이차함수 $y=-x^2+(2k+4)x-2k+3$의 그래프와 서로 다른 두 점에서 만나고, 이차함수 $y=x^2+4kx+k^2+2k+3$의 그래프와는 만나지 않는다.<br>(1) 이를 만족시키는 실수 $k$의 값의 범위를 구하고, 그 과정을 서술하시오. [4점]<br>(2) (1)에서 구한 범위의 자연수 $k$ 중 최댓값에 대하여, $0\\le x\\le 3$에서 함수 $y=-(x^2-2kx)^2+4k(x^2-2kx)+3$의 최댓값과 최솟값의 합을 구하고, 그 과정을 서술하시오. [6점]",
    "choices": [],
    "answer": "(1) $-\\dfrac{1}{2}<k<\\dfrac{5}{2}$ (2) $-42$",
    "solution": "(1) $y=2kx+2$와 $y=-x^2+(2k+4)x-2k+3$을 연립하면 $x^2-4x+2k-1=0$이다.\n서로 다른 두 점에서 만나므로 판별식 $\\dfrac{D_1}{4}=(-2)^2-(2k-1)=5-2k>0 \\implies k<\\dfrac{5}{2}$이다.\n또 $y=2kx+2$와 $y=x^2+4kx+k^2+2k+3$을 연립하면 $x^2+2kx+k^2+2k+1=0$이다.\n만나지 않으므로 판별식 $\\dfrac{D_2}{4}=k^2-(k^2+2k+1)=-2k-1<0 \\implies k>-\\dfrac{1}{2}$이다.\n따라서 구하는 범위는 $-\\dfrac{1}{2}<k<\\dfrac{5}{2}$이다.\n(2) 범위 안의 자연수 $k$는 $1, 2$이므로 최댓값은 $k=2$이다.\n$t=x^2-4x=(x-2)^2-4$라 하면 $0\\le x\\le 3$에서 $-4\\le t\\le 0$이다.\n$k=2$를 대입하면 $y=-t^2+8t+3=-(t-4)^2+19$이고, $-4\\le t\\le 0$에서 증가하므로\n$t=0$일 때 최댓값 $3$, $t=-4$일 때 최솟값 $-16-32+3=-45$이다.\n따라서 최댓값과 최솟값의 합은 $3+(-45)=-42$이다.",
    "questionPlan": {
      "reason": "포물선과 직선의 위치 관계 조건과 치환 이차함수의 최대·최소를 결합한 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "두 판별식으로 k의 범위를 구하고 t=x^2-4x 치환 후 최대·최소를 계산해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 위치 관계 조건으로 k의 범위를 정하고 k=2일 때 t=x^2-4x의 치역 [-4, 0]에서 y=-t^2+8t+3의 최대·최소를 구하는 복합 서술형 문항이다.",
    "primaryMethod": "두 판별식 D1>0, D2<0으로 -1/2<k<5/2를 구한 뒤 k=2를 대입해 t=x^2-4x로 치환한다.",
    "decisiveStep": "k=2를 대입한 4k=8과 t=x^2-4x의 범위 [-4, 0]을 정확히 연결하는 단계",
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_CLOSED_INTERVAL",
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-034",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 10.0,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-01",
    "subUnitKey": "H15-SA-01-POLYNOMIAL_DIVISION",
    "conceptClusterKey": "H15-SA-01-POLYNOMIAL_DIVISION",
    "category": "다항식의 연산 > 다항식의 나눗셈과 차수 추론",
    "tags": [
      "다항식의 나눗셈",
      "차수 추론",
      "나머지정리",
      "서술형"
    ],
    "content": "최고차항의 계수가 $1$인 다항식 $f(x)$가 다음 조건을 만족시킨다.<br>(가) $f(x)$를 다항식 $g(x)$로 나누었을 때의 몫은 $g(x)-x^2$이고, 나머지는 $g(x)-x^2-2x$이다.<br>(나) $f(x)$를 $x-1$로 나누었을 때의 나머지는 $-3$이다.<br>$f(3)$의 값을 구하고, 그 과정을 서술하시오. [10점]",
    "choices": [],
    "answer": "$5$",
    "solution": "$f(x)=g(x)\\{g(x)-x^2\\}+g(x)-x^2-2x$이다.\n만약 $g(x)$의 차수가 $3$ 이상이거나 $1$ 이하이면 나머지 $g(x)-x^2-2x$의 차수가 $g(x)$의 차수보다 작다는 조건에 모순이다.\n따라서 $g(x)$는 이차식이고, 나머지 $g(x)-x^2-2x$의 차수가 $1$ 이하가 되려면 $g(x)$의 $x^2$의 계수는 $1$이어야 한다.\n$g(x)=x^2+ax+b$라 하면 몫은 $ax+b$, 나머지는 $(a-2)x+b$이다.\n$f(x)=(x^2+ax+b)(ax+b)+(a-2)x+b$이다. 만약 $a=0$이면 $f(1)=b^2+2b-2=-3$에서 $b=-1$이다. 이때 $f(x)$의 최고차항의 계수는 $-1$이므로 조건에 맞지 않는다. 따라서 $a\\ne 0$이고 $f(x)$의 최고차항 $ax^3$의 계수가 $1$이므로 $a=1$이다.\n따라서 $f(x)=(x^2+x+b)(x+b)-x+b$이고, 조건 (나)에 의하여 $f(1)=-3$이므로\n$(2+b)(1+b)-1+b=b^2+4b+1=-3 \\implies b^2+4b+4=(b+2)^2=0 \\implies b=-2$이다.\n그러므로 $f(x)=(x^2+x-2)(x-2)-x-2$이고 $f(3)=(9+3-2)(3-2)-3-2=5$이다.",
    "questionPlan": {
      "reason": "다항식의 나눗셈 차수 조건으로 g(x)의 차수와 계수를 추론하는 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "나머지 차수 조건으로 g(x)=x^2+ax+b를 확정하고 f(1)=-3으로 b=-2를 구해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "나머지의 차수가 제수 g(x)의 차수보다 작아야 한다는 조건으로 g(x)=x^2+ax+b임을 추론해 f(x)를 결정하는 고난도 서술형 문항이다.",
    "primaryMethod": "나머지 차수 조건으로 g(x)=x^2+ax+b임을 밝히고 최고차항 계수 1로 a=1, f(1)=-3으로 b=-2를 구한다.",
    "decisiveStep": "나머지 g(x)-x^2-2x의 차수가 g(x)보다 작으려면 g(x)가 x^2+ax+b 꼴이어야 함을 추론하는 단계",
    "crossConceptKeys": [
      "CC_REMAINDER_DEGREE"
    ],
    "conditionKeys": [
      "COND_MONIC_POLYNOMIAL"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-006",
    "problemTypeKey": "PT_H1_POLY_DIVISION",
    "templateKey": "TPL_H1_POLY_DIVISION_EXECUTION"
  }
];
