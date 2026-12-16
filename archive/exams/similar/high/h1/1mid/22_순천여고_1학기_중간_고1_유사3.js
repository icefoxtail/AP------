window.examTitle = "22_순천여고_1학기_중간_고1_유사3";
window.examDisplayTitle = "2022 순천여고 1학기 중간고사 고1 수학 유사3";
window.examMeta = {
  "stem": "22_순천여고_1학기_중간_고1_유사3",
  "sourceArchiveFile": "original/high/h1/1mid/22_순천여고_1학기_중간_고1_기출.js",
  "examFolder": "1mid",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 3,
  "questionCount": 23,
  "totalScore": 100.0,
  "ans_seq": [
    2,
    2,
    1,
    4,
    5,
    2,
    2,
    3,
    4,
    1,
    4,
    3,
    1,
    1,
    3,
    5,
    5,
    3,
    4,
    5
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
    "wide": false,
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
      "연립다항식",
      "계수"
    ],
    "content": "두 다항식 $A$, $B$에 대하여 $A+2B=3x^2-4xy+5y^2$, $2A-B=-4x^2+7xy-5y^2$일 때, $A-B=ax^2+bxy+cy^2$을 만족시키는 상수 $a$, $b$, $c$에 대하여 $a+2b-c$의 값은? [3.6점]",
    "choices": [
      "$15$",
      "$11$",
      "$7$",
      "$3$",
      "$-5$"
    ],
    "answer": "②",
    "solution": "$A+2B=3x^2-4xy+5y^2$ $\\cdots$ ㉠, $2A-B=-4x^2+7xy-5y^2$ $\\cdots$ ㉡이라 하자.\n㉠$+2\\times$㉡을 계산하면\n$5A=(3-8)x^2+(-4+14)xy+(5-10)y^2=-5x^2+10xy-5y^2$\n$A=-x^2+2xy-y^2$\n이를 ㉡에 대입하면\n$B=2A-(-4x^2+7xy-5y^2)=(-2x^2+4xy-2y^2)+(4x^2-7xy+5y^2)=2x^2-3xy+3y^2$\n따라서 $A-B=(-x^2+2xy-y^2)-(2x^2-3xy+3y^2)=-3x^2+5xy-4y^2$이므로 $a=-3$, $b=5$, $c=-4$이다.\n$a+2b-c=-3+10-(-4)=11$",
    "questionPlan": {
      "reason": "순수 다항식 연립 연산 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "동류항 정리만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 다항식 관계식을 연립해 A와 B를 먼저 구한 뒤 A-B의 계수 조합을 계산하는 2단계 기본 연산 문항이다.",
    "primaryMethod": "A+2B와 2A-B를 가감법으로 연립하여 A=-x^2+2xy-y^2, B=2x^2-3xy+3y^2를 구한다.",
    "decisiveStep": "5A=-5x^2+10xy-5y^2에서 A를 먼저 분리해 B와 A-B를 차례로 구하는 단계",
    "crossConceptKeys": [
      "CC_SYSTEM_ELIMINATION"
    ],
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
      "나머지정리",
      "인수정리"
    ],
    "content": "다항식 $P(x)=x^3+ax^2+bx-4$가 $x-1$로 나누어떨어지고, $x+2$로 나누었을 때의 나머지가 $-12$일 때, 두 상수 $a$, $b$에 대하여 $2a+3b$의 값은? [3.6점]",
    "choices": [
      "$6$",
      "$8$",
      "$10$",
      "$12$",
      "$14$"
    ],
    "answer": "②",
    "solution": "인수정리에 의하여 $P(1)=0$이므로\n$1+a+b-4=0 \\implies a+b=3$ $\\cdots$ ㉠\n나머지정리에 의하여 $P(-2)=-12$이므로\n$-8+4a-2b-4=-12 \\implies 4a-2b=0 \\implies b=2a$ $\\cdots$ ㉡\n㉡을 ㉠에 대입하면 $3a=3$이므로 $a=1$, $b=2$이다.\n따라서 $2a+3b=2(1)+3(2)=8$",
    "questionPlan": {
      "reason": "수식만으로 완결되는 나머지정리 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "대입 연립만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인수정리와 나머지정리로 미정계수 두 개를 연립해 구하는 2조건 기본 문항이다.",
    "primaryMethod": "P(1)=0과 P(-2)=-12를 세워 a, b에 대한 일차연립방정식을 푼다.",
    "decisiveStep": "P(-2)=-12에서 4a-2b=0, 즉 b=2a를 도출하는 단계",
    "crossConceptKeys": [
      "CC_SYSTEM_ELIMINATION"
    ],
    "conditionKeys": [
      "COND_DIVISIBLE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-012",
    "problemTypeKey": null,
    "templateKey": null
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
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-IDENTITY",
    "conceptClusterKey": "H15-SA-02-IDENTITY",
    "category": "항등식과 나머지정리 > 항등식",
    "tags": [
      "항등식",
      "계수비교법"
    ],
    "content": "등식 $2x^2+a(x-1)^2+b(x+2)=5x^2-4x+c$가 $x$에 대한 항등식이 되도록 하는 세 상수 $a$, $b$, $c$에 대하여 $a+b+c$의 값은? [3.7점]",
    "choices": [
      "$12$",
      "$14$",
      "$16$",
      "$18$",
      "$20$"
    ],
    "answer": "①",
    "solution": "좌변을 전개하여 $x$에 대하여 내림차순으로 정리하면\n$2x^2+a(x^2-2x+1)+b(x+2)=(2+a)x^2+(-2a+b)x+(a+2b)$\n우변 $5x^2-4x+c$와 각 항의 계수를 비교하면\n$2+a=5 \\implies a=3$\n$-2a+b=-4 \\implies -6+b=-4 \\implies b=2$\n$c=a+2b=3+4=7$\n따라서 $a+b+c=3+2+7=12$",
    "questionPlan": {
      "reason": "순수 항등식 계수비교 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "전개 후 계수비교만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차 항등식을 전개해 이차항·일차항·상수항 계수를 순차 비교하는 기본 문항이다.",
    "primaryMethod": "좌변을 내림차순으로 전개하여 우변 5x^2-4x+c와 계수비교법을 적용한다.",
    "decisiveStep": "2+a=5에서 a=3을 확정한 뒤 일차항과 상수항을 차례로 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_IDENTITY"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-007",
    "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
    "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 3.7,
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
    "category": "복소수 > 복소수의 사칙연산",
    "tags": [
      "복소수",
      "켤레복소수",
      "복소수가 서로 같을 조건"
    ],
    "content": "복소수 $z=x+yi$ ($x$, $y$는 실수)와 그 켤레복소수 $\\overline{z}$에 대하여 $z(2-i)+\\overline{z}(1+i)=10-i$가 성립할 때, $x^2+y^2$의 값은? (단, $i=\\sqrt{-1}$) [3.7점]",
    "choices": [
      "$10$",
      "$13$",
      "$15$",
      "$17$",
      "$20$"
    ],
    "answer": "④",
    "solution": "$z=x+yi$, $\\overline{z}=x-yi$를 좌변에 대입하여 정리하면\n$(x+yi)(2-i)+(x-yi)(1+i)$\n$=(2x+y)+(2y-x)i+(x+y)+(x-y)i$\n$=(3x+2y)+yi$\n복소수가 서로 같을 조건에 의하여\n$y=-1$, $3x+2y=10$\n$y=-1$을 대입하면 $3x-2=10 \\implies x=4$\n따라서 $x^2+y^2=4^2+(-1)^2=17$",
    "questionPlan": {
      "reason": "복소수 실수부분·허수부분 비교 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "복소수 전개와 상등 조건만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "z와 z바를 x+yi, x-yi로 치환해 실수부분과 허수부분을 비교하는 기본 문항이다.",
    "primaryMethod": "z=x+yi, z바=x-yi를 대입해 실수부분 3x+2y=10과 허수부분 y=-1을 얻는다.",
    "decisiveStep": "허수부분의 x항이 소거되어 y=-1이 바로 결정되는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_COMPLEX_EQUALITY"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-024",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "templateKey": "TPL_H1_COMPLEX_CONJUGATE_NORM"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-06",
    "subUnitKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "conceptClusterKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "category": "이차방정식 > 근과 계수의 관계",
    "tags": [
      "근과 계수의 관계",
      "차수 낮추기"
    ],
    "content": "이차방정식 $x^2-3x+1=0$의 두 근을 $\\alpha$, $\\beta$라 할 때, $(\\alpha^2-2\\alpha+3)(\\beta^2-2\\beta+3)$의 값은? [3.8점]",
    "choices": [
      "$3$",
      "$5$",
      "$7$",
      "$9$",
      "$11$"
    ],
    "answer": "⑤",
    "solution": "$\\alpha$, $\\beta$가 이차방정식 $x^2-3x+1=0$의 두 근이므로 $\\alpha^2=3\\alpha-1$, $\\beta^2=3\\beta-1$이다.\n따라서 $\\alpha^2-2\\alpha+3=(3\\alpha-1)-2\\alpha+3=\\alpha+2$, 마찬가지로 $\\beta^2-2\\beta+3=\\beta+2$이다.\n근과 계수의 관계에 의하여 $\\alpha+\\beta=3$, $\\alpha\\beta=1$이므로\n$(\\alpha^2-2\\alpha+3)(\\beta^2-2\\beta+3)=(\\alpha+2)(\\beta+2)=\\alpha\\beta+2(\\alpha+\\beta)+4=1+2(3)+4=11$",
    "questionPlan": {
      "reason": "이차방정식의 근과 계수의 관계 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "차수 낮추기와 근과 계수의 관계만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식의 근 대입으로 이차식을 일차식으로 차수 낮춤한 뒤 근과 계수의 관계를 쓰는 문항이다.",
    "primaryMethod": "α^2=3α-1을 대입해 α^2-2α+3=α+2로 차수를 낮춘 뒤 (α+2)(β+2)를 계산한다.",
    "decisiveStep": "이차식을 일차식 (α+2)(β+2)로 변형하여 대칭식으로 만드는 단계",
    "crossConceptKeys": [
      "CC_DEGREE_REDUCTION"
    ],
    "conditionKeys": [
      "COND_ROOT_OF_EQ"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-029",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE"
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
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-03",
    "subUnitKey": "H15-SA-03-FACTORIZATION",
    "conceptClusterKey": "H15-SA-03-FACTORIZATION",
    "category": "인수분해 > 치환을 이용한 인수분해",
    "tags": [
      "인수분해",
      "치환",
      "완전제곱식"
    ],
    "content": "다항식 $(x-1)(x+1)(x+3)(x+5)+k$가 $(x^2+ax+b)^2$으로 인수분해될 때, 세 상수 $a$, $b$, $k$에 대하여 $a+b+k$의 값은? [3.8점]",
    "choices": [
      "$18$",
      "$19$",
      "$20$",
      "$21$",
      "$22$"
    ],
    "answer": "②",
    "solution": "일차항의 계수가 같아지도록 두 개씩 짝지어 전개하면\n$\\{(x-1)(x+5)\\}\\{(x+1)(x+3)\\}+k=(x^2+4x-5)(x^2+4x+3)+k$\n$x^2+4x=t$로 치환하면\n$(t-5)(t+3)+k=t^2-2t-15+k$\n이 식이 $t$에 대한 완전제곱식이 되려면 $-15+k=(-1)^2=1$이어야 하므로 $k=16$이다.\n이때 식은 $(t-1)^2=(x^2+4x-1)^2$이므로 $a=4$, $b=-1$이다.\n따라서 $a+b+k=4+(-1)+16=19$",
    "questionPlan": {
      "reason": "치환을 이용한 사차식 인수분해 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "공통부분 치환과 완전제곱 조건만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "네 일차식의 곱을 2개씩 짝지어 치환한 뒤 완전제곱 조건과 계수 a, b, k 합까지 구하는 문항이다.",
    "primaryMethod": "(x-1)(x+5)와 (x+1)(x+3)을 묶어 x^2+4x=t로 치환하고 완전제곱식 조건을 쓴다.",
    "decisiveStep": "t^2-2t-15+k=(t-1)^2에서 k=16과 a=4, b=-1을 동시에 확정하는 단계",
    "crossConceptKeys": [
      "CC_SUBSTITUTION"
    ],
    "conditionKeys": [
      "COND_PERFECT_SQUARE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-015",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_STANDARD"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "list",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H15-SA-04-COMPLEX_OPERATION",
    "category": "복소수 > 켤레복소수의 성질",
    "tags": [
      "복소수",
      "켤레복소수",
      "진위 판정"
    ],
    "content": "$0$이 아닌 복소수 $z$와 그 켤레복소수 $\\overline{z}$에 대하여 &lt;보기&gt;에서 옳은 것만을 있는 대로 고른 것은? [3.9점]<br><br>&lt;보기&gt;<br>ㄱ. $z+\\overline{z}=0$이면 $z^2$은 음의 실수이다.<br>ㄴ. $z^2+\\overline{z}^2=0$이면 $z$는 실수이거나 순허수이다.<br>ㄷ. $z\\overline{z}=1$이면 $\\dfrac{z}{\\overline{z}}+\\dfrac{\\overline{z}}{z}=z^2+\\overline{z}^2$이다.",
    "choices": [
      "ㄱ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "②",
    "solution": "$z=a+bi$ ($a$, $b$는 실수, $a^2+b^2\\neq 0$)라 하자.\nㄱ. $z+\\overline{z}=2a=0$이므로 $a=0$이고 $z\\neq 0$에서 $b\\neq 0$이다. 따라서 $z=bi$이고 $z^2=-b^2<0$이므로 음의 실수이다. (참)\nㄴ. [반례] $z=1+i$이면 $z^2=2i$, $\\overline{z}^2=-2i$이므로 $z^2+\\overline{z}^2=0$이지만 $z$는 실수도 순허수도 아니다. (거짓)\nㄷ. $z\\overline{z}=1$에서 $\\dfrac{1}{\\overline{z}}=z$, $\\dfrac{1}{z}=\\overline{z}$이므로 $\\dfrac{z}{\\overline{z}}+\\dfrac{\\overline{z}}{z}=z^2+\\overline{z}^2$이 성립한다. (참)\n따라서 옳은 것은 ㄱ, ㄷ이다.",
    "questionPlan": {
      "reason": "복소수와 켤레복소수 성질 진위 판정 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "대수적 전개와 반례 제시만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "켤레복소수의 합, 제곱의 합, 역수 관계를 실수부와 허수부 및 반례로 판별하는 개념 확인 문항이다.",
    "primaryMethod": "z=a+bi 설정으로 ㄱ을 증명하고 반례 z=1+i로 ㄴ을 배제하며 z·z바=1의 역수 관계로 ㄷ을 확인한다.",
    "decisiveStep": "z^2+z바^2=0이 a^2-b^2=0을 뜻하므로 z=1+i 같은 반례가 존재함을 잡는 단계",
    "crossConceptKeys": [
      "CC_COUNTEREXAMPLE"
    ],
    "conditionKeys": [
      "COND_NONZERO_COMPLEX"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-026",
    "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
    "templateKey": "TPL_H1_COMPLEX_REAL_IMAG_CONSTRAINT"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "이차방정식과 이차함수 > 이차함수의 그래프와 직선의 위치 관계",
    "tags": [
      "이차함수",
      "직선",
      "접선",
      "판별식"
    ],
    "content": "이차함수 $y=x^2-kx+k+2$의 그래프와 직선 $y=x+1$이 접하도록 하는 모든 실수 $k$의 값을 $k_1$, $k_2$라 할 때, $k_1^2+k_2^2$의 값은? [3.9점]",
    "choices": [
      "$6$",
      "$8$",
      "$10$",
      "$12$",
      "$14$"
    ],
    "answer": "③",
    "solution": "이차함수와 직선이 접하므로 방정식 $x^2-kx+k+2=x+1$, 즉\n$x^2-(k+1)x+(k+1)=0$\n이 중근을 가져야 한다. 판별식을 $D$라 하면\n$D=(k+1)^2-4(k+1)=(k+1)(k-3)=0$\n따라서 $k=-1$ 또는 $k=3$이다.\n$k_1^2+k_2^2=(-1)^2+3^2=10$",
    "questionPlan": {
      "reason": "포물선과 직선의 접함 조건 계산 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "판별식 D=0 계산만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "포물선과 직선을 연립한 이차방정식의 판별식 D=0으로 k를 구한 뒤 제곱의 합을 계산하는 기본 문항이다.",
    "primaryMethod": "x^2-(k+1)x+k+1=0의 판별식 D=(k+1)(k-3)=0에서 k=-1, 3을 구한다.",
    "decisiveStep": "판별식을 전개하지 않고 (k+1)로 묶어 k=-1, 3을 바로 얻는 단계",
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_TANGENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-036",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-SYSTEM_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-SYSTEM_INEQUALITY",
    "category": "여러 가지 부등식 > 연립일차부등식",
    "tags": [
      "연립일차부등식",
      "정수해의 개수"
    ],
    "content": "연립부등식 $\\begin{cases} 3x-2<5x+3 \\\\ x-a\\le 1 \\end{cases}$을 만족시키는 정수 $x$의 개수가 $6$개일 때, 정수 $a$의 값은? [4점]",
    "choices": [
      "$-1$",
      "$0$",
      "$1$",
      "$2$",
      "$3$"
    ],
    "answer": "④",
    "solution": "첫째 부등식 $3x-2<5x+3$을 풀면 $-2x<5$이므로 $x>-\\dfrac{5}{2}$이다.\n둘째 부등식 $x-a\\le 1$을 풀면 $x\\le a+1$이다.\n따라서 연립부등식의 해는 $-\\dfrac{5}{2}<x\\le a+1$이다.\n이 범위에서 가장 작은 정수부터 $6$개의 정수를 나열하면 $-2$, $-1$, $0$, $1$, $2$, $3$이므로\n$3\\le a+1<4 \\implies 2\\le a<3$\n따라서 정수 $a$의 값은 $2$이다.",
    "questionPlan": {
      "reason": "정수해의 개수로 미정계수 범위를 정하는 연립부등식 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "부등호 등호 경계 판정만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "하한이 분수(-5/2)인 연립부등식에서 정수해 6개가 포함되도록 상한 a+1의 등호 포함 경계를 정하는 문항이다.",
    "primaryMethod": "-5/2 < x <= a+1에 정수 -2부터 3까지 6개가 들어가도록 3 <= a+1 < 4를 세운다.",
    "decisiveStep": "상한 a+1에 등호가 있으므로 3 <= a+1 < 4로 경계의 등호 유무를 정확히 구분하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER_COUNT"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-046",
    "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
    "templateKey": "TPL_H1_LINEAR_INEQUALITY_PARAMETER_INTEGER"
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
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-03",
    "subUnitKey": "H15-SA-03-FACTORIZATION",
    "conceptClusterKey": "H15-SA-03-FACTORIZATION",
    "category": "인수분해 > 삼각형의 세 변의 길이와 인수분해",
    "tags": [
      "인수분해",
      "직각삼각형",
      "넓이"
    ],
    "content": "삼각형 $\\mathrm{ABC}$의 세 변의 길이 $a$, $b$, $c$ ($a\\neq b$) 사이에 등식 $a^3-a^2b+ab^2-b^3-ac^2+bc^2=0$이 성립한다. $a=5$, $b=12$일 때, 삼각형 $\\mathrm{ABC}$의 넓이는? [4점]",
    "choices": [
      "$30$",
      "$32.5$",
      "$36$",
      "$48$",
      "$60$"
    ],
    "answer": "①",
    "solution": "주어진 식을 $c$에 대하여 내림차순으로 정리하여 인수분해하면\n$(a^3-a^2b)+(ab^2-b^3)-(a-b)c^2=0$\n$a^2(a-b)+b^2(a-b)-c^2(a-b)=0$\n$(a-b)(a^2+b^2-c^2)=0$\n$a\\neq b$이므로 $a^2+b^2=c^2$이다.\n즉, 삼각형 $\\mathrm{ABC}$는 $\\angle\\mathrm{C}=90^\\circ$인 직각삼각형이므로 넓이는\n$\\dfrac{1}{2}ab=\\dfrac{1}{2}\\times 5\\times 12=30$",
    "questionPlan": {
      "reason": "삼각형 변 관계식 인수분해 후 넓이를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "인수분해와 직각삼각형 넓이 계산만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 변의 관계식을 인수분해해 직각삼각형임을 밝힌 뒤 a≠b 조건으로 분기를 확정하고 넓이를 구하는 문항이다.",
    "primaryMethod": "(a-b)(a^2+b^2-c^2)=0으로 인수분해하고 a≠b 조건으로 빗변이 c인 직각삼각형을 확정한다.",
    "decisiveStep": "c에 대한 내림차순 정리로 공통인수 (a-b)를 묶어내어 a^2+b^2=c^2을 얻는 단계",
    "crossConceptKeys": [
      "CC_RIGHT_TRIANGLE"
    ],
    "conditionKeys": [
      "COND_TRIANGLE_SIDES"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-020",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_APPLICATION"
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
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "이차방정식과 이차함수 > 제한된 범위에서 이차함수의 최대·최소",
    "tags": [
      "이차함수",
      "최댓값",
      "미정 구간"
    ],
    "content": "$-1\\le x\\le a$ ($a>1$)에서 이차함수 $y=x^2-2x+5$의 최댓값이 $13$일 때, 상수 $a$의 값은? [4점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "④",
    "solution": "$y=x^2-2x+5=(x-1)^2+4$이므로 축의 방정식은 $x=1$이고 아래로 볼록하다.\n$-1\\le x\\le a$에서 $x=-1$일 때 함숫값은 $(-1-1)^2+4=8$이다.\n최댓값이 $13>8$이므로 최댓값은 $x=a$에서 나온다.\n$a^2-2a+5=13 \\implies a^2-2a-8=0 \\implies (a-4)(a+2)=0$\n$a>1$이므로 $a=4$이다.",
    "questionPlan": {
      "reason": "제한된 범위의 이차함수 최댓값 역추론 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "대칭축과 양 끝값 비교만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "축 x=1과 왼쪽 끝값 8을 비교해 최댓값 13이 오른쪽 끝 x=a에서 나옴을 판정하는 역추론 기본 문항이다.",
    "primaryMethod": "표준형 (x-1)^2+4에서 x=-1일 때 함숫값이 8임을 확인하고 x=a에서 최댓값 13을 대입한다.",
    "decisiveStep": "왼쪽 끝점 함숫값 8과 최댓값 13을 비교해 최댓값 위치를 x=a로 확정하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_BOUNDED_DOMAIN"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-033",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY"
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
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-HIGHER_EQUATION",
    "conceptClusterKey": "H15-SA-07-HIGHER_EQUATION",
    "category": "여러 가지 방정식 > 삼차방정식의 켤레근",
    "tags": [
      "삼차방정식",
      "켤레근",
      "근과 계수의 관계"
    ],
    "content": "삼차방정식 $x^3+ax^2+bx+c=0$의 한 근이 $1+\\sqrt{3}i$이고 세 근의 합이 $5$일 때, 세 실수 $a$, $b$, $c$에 대하여 $a+b+c$의 값은? (단, $i=\\sqrt{-1}$) [4점]",
    "choices": [
      "$-17$",
      "$-12$",
      "$-7$",
      "$3$",
      "$7$"
    ],
    "answer": "③",
    "solution": "계수가 모두 실수이므로 한 근이 $1+\\sqrt{3}i$이면 다른 한 근은 $1-\\sqrt{3}i$이다.\n나머지 한 실근을 $\\alpha$라 하면 세 근의 합이 $5$이므로\n$(1+\\sqrt{3}i)+(1-\\sqrt{3}i)+\\alpha=5 \\implies \\alpha=3$\n두 허근 $1\\pm\\sqrt{3}i$를 근으로 갖는 이차방정식은 $(x-1)^2+3=0$, 즉 $x^2-2x+4=0$이다.\n따라서 주어진 삼차방정식은 $(x-3)(x^2-2x+4)=0$, 즉 $x^3-5x^2+10x-12=0$이다.\n$a=-5$, $b=10$, $c=-12$이므로 $a+b+c=-5+10-12=-7$",
    "questionPlan": {
      "reason": "삼차방정식 실계수 켤레근과 근과 계수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "인수 전개만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실계수 켤레근 성질과 세 근의 합 조건으로 나머지 실근 3을 찾은 뒤 삼차식 계수를 복원하는 문항이다.",
    "primaryMethod": "켤레근 1-√3i와 세 근의 합 5로 실근 3을 구한 뒤 (x-3)(x^2-2x+4)를 전개한다.",
    "decisiveStep": "세 근의 합에서 나머지 한 근 α=3을 먼저 확정한 뒤 계수를 복원하는 단계",
    "crossConceptKeys": [
      "CC_CONJUGATE_ROOT"
    ],
    "conditionKeys": [
      "COND_REAL_COEFF"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-039",
    "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
    "templateKey": "TPL_H1_HIGHER_FACTOR_ROOT"
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.1,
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
    "category": "복소수 > i의 거듭제곱과 주기성",
    "tags": [
      "복소수",
      "거듭제곱",
      "주기성"
    ],
    "content": "복소수 $z=\\dfrac{1-i}{1+i}$와 그 켤레복소수 $\\overline{z}$에 대하여 $f(n)=z^n+\\overline{z}^{n+2}$이라 할 때, $f(1)+f(2)+f(3)+\\cdots+f(50)$의 값은? (단, $n$은 자연수, $i=\\sqrt{-1}$) [4.1점]",
    "choices": [
      "$-2i$",
      "$-2$",
      "$0$",
      "$2i$",
      "$2-2i$"
    ],
    "answer": "①",
    "solution": "$z=\\dfrac{1-i}{1+i}=\\dfrac{(1-i)^2}{(1+i)(1-i)}=\\dfrac{-2i}{2}=-i$이므로 $\\overline{z}=i$이다.\n먼저 $\\sum_{n=1}^{50}(-i)^n$은 연속한 $4$개 항의 합이 $(-i)+(-1)+i+1=0$이므로 $48$항까지 소거되고\n$(-i)^{49}+(-i)^{50}=-i-1$만 남는다.\n또한 $\\sum_{n=1}^{50}i^{n+2}$도 연속한 $4$개 항의 합이 $0$이므로 $48$항까지 소거되고\n$i^{51}+i^{52}=-i+1$만 남는다.\n따라서 구하는 합은 $(-1-i)+(1-i)=-2i$이다.",
    "questionPlan": {
      "reason": "복소수 z=-i의 거듭제곱 주기 합 계산 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "분모의 실수화와 4주기 소거만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "(1-i)/(1+i)=-i로 간단히 한 뒤 z와 z바의 4주기 거듭제곱 합에서 48항을 소거하는 문항이다.",
    "primaryMethod": "z=-i, z바=i로 단순화한 뒤 4의 배수 주기 합이 0임을 이용해 49, 50번째 항만 더한다.",
    "decisiveStep": "분모의 실수화로 z=-i를 구하고 49, 50항만 남기는 단계",
    "crossConceptKeys": [
      "CC_PERIODICITY"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-025",
    "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
    "templateKey": "TPL_H1_COMPLEX_I_PERIOD"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-HIGHER_EQUATION",
    "conceptClusterKey": "H15-SA-07-HIGHER_EQUATION",
    "category": "여러 가지 방정식 > 삼차방정식의 허근의 성질",
    "tags": [
      "삼차방정식",
      "허근",
      "켤레근"
    ],
    "content": "삼차방정식 $x^3+x+2=0$의 한 허근을 $\\omega$라 할 때, $(\\omega^3+3\\omega+4)(\\overline{\\omega}^3+3\\overline{\\omega}+4)$의 값은? (단, $\\overline{\\omega}$는 $\\omega$의 켤레복소수이다.) [4.1점]",
    "choices": [
      "$16$",
      "$12$",
      "$8$",
      "$4$",
      "$0$"
    ],
    "answer": "①",
    "solution": "$x^3+x+2=(x+1)(x^2-x+2)=0$이고 $\\omega$가 허근이므로 $\\omega^2-\\omega+2=0$, $\\omega^3=-\\omega-2$이다.\n또 $\\omega$, $\\overline{\\omega}$는 $x^2-x+2=0$의 두 근이므로 $\\omega+\\overline{\\omega}=1$, $\\omega\\overline{\\omega}=2$이다.\n$\\omega^3+3\\omega+4=(-\\omega-2)+3\\omega+4=2(\\omega+1)$이고, 마찬가지로 $\\overline{\\omega}^3+3\\overline{\\omega}+4=2(\\overline{\\omega}+1)$이다.\n따라서 구하는 식의 값은\n$4(\\omega+1)(\\overline{\\omega}+1)=4\\{\\omega\\overline{\\omega}+(\\omega+\\overline{\\omega})+1\\}=4(2+1+1)=16$",
    "questionPlan": {
      "reason": "삼차방정식 허근의 차수 낮추기 및 켤레근 곱 계산 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "인수정리 인수분해와 근과 계수의 관계만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "x=-1 인수로 허근이 만족하는 이차방정식 x^2-x+2=0을 분리한 뒤 3차식을 일차식으로 내려 계산하는 문항이다.",
    "primaryMethod": "x^3+x+2=(x+1)(x^2-x+2)에서 ω^3=-ω-2를 대입해 2(ω+1)로 줄이고 근과 계수를 적용한다.",
    "decisiveStep": "허근 ω가 실근 -1이 아닌 x^2-x+2=0의 근임을 분리하는 단계",
    "crossConceptKeys": [
      "CC_DEGREE_REDUCTION"
    ],
    "conditionKeys": [
      "COND_IMAGINARY_ROOT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-039",
    "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
    "templateKey": "TPL_H1_HIGHER_FACTOR_ROOT"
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
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_ROOT",
    "conceptClusterKey": "H15-SA-04-COMPLEX_ROOT",
    "category": "복소수 > 음수의 제곱근의 성질",
    "tags": [
      "음수의 제곱근",
      "근과 계수의 관계",
      "역추론"
    ],
    "content": "이차방정식 $x^2+kx+16=0$ ($k>8$)의 두 근을 $\\alpha$, $\\beta$라 할 때, $(\\sqrt{\\alpha}-\\sqrt{\\beta})^2=-4$가 되도록 하는 실수 $k$의 값은? [4.2점]",
    "choices": [
      "$9$",
      "$10$",
      "$12$",
      "$14$",
      "$16$"
    ],
    "answer": "③",
    "solution": "판별식 $D=k^2-64>0$이고 근과 계수의 관계에 의하여 $\\alpha+\\beta=-k<0$, $\\alpha\\beta=16>0$이므로 $\\alpha<0$, $\\beta<0$이다.\n따라서 $\\sqrt{\\alpha}\\sqrt{\\beta}=-\\sqrt{\\alpha\\beta}=-\\sqrt{16}=-4$이다.\n$(\\sqrt{\\alpha}-\\sqrt{\\beta})^2=\\alpha+\\beta-2\\sqrt{\\alpha}\\sqrt{\\beta}=-k-2(-4)=-k+8$\n$-k+8=-4$이므로 $k=12$이다.",
    "questionPlan": {
      "reason": "음수의 제곱근 곱셈 부호와 근과 계수 역추론 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "두 근의 부호 판정과 대수식 정리만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "k>8 조건으로 두 근이 모두 음실수임을 판정하고 √α√β=-√(αβ) 부호 규칙을 역으로 적용해 k를 구하는 문항이다.",
    "primaryMethod": "α<0, β<0을 판별식과 합·곱 부호로 확인한 뒤 √α√β=-4를 대입해 -k+8=-4를 푼다.",
    "decisiveStep": "α<0, β<0이므로 √α√β=-√(αβ)=-4로 부호가 반전되는 단계",
    "crossConceptKeys": [
      "CC_NEGATIVE_SQRT"
    ],
    "conditionKeys": [
      "COND_NEGATIVE_ROOTS"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-031",
    "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
    "templateKey": "TPL_H1_COMPLEX_CONJUGATE_ROOT_EQUATION"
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
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-EQUATION_APPLICATION",
    "conceptClusterKey": "H15-SA-07-EQUATION_APPLICATION",
    "category": "여러 가지 방정식 > 연립이차방정식의 활용",
    "tags": [
      "연립방정식",
      "곱셈 공식의 변형",
      "직사각형"
    ],
    "content": "그림과 같이 반지름의 길이가 $5$인 원에 넓이가 $48$인 직사각형이 내접할 때, 이 직사각형의 둘레의 길이는? [4.2점]<br><svg viewBox=\"0 0 240 200\" width=\"240\" height=\"200\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:10px auto;background:#fff;\"><circle cx=\"120\" cy=\"100\" r=\"75\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"2\"/><rect x=\"60\" y=\"55\" width=\"120\" height=\"90\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\"/><line x1=\"60\" y1=\"145\" x2=\"180\" y2=\"55\" stroke=\"#dc2626\" stroke-width=\"1.5\" stroke-dasharray=\"4 3\"/><circle cx=\"120\" cy=\"100\" r=\"2.5\" fill=\"#1e293b\"/><text x=\"124\" y=\"114\" font-size=\"12\" fill=\"#1e293b\">O</text><text x=\"120\" y=\"162\" font-size=\"12\" text-anchor=\"middle\" fill=\"#2563eb\">x</text><text x=\"190\" y=\"104\" font-size=\"12\" fill=\"#2563eb\">y</text><text x=\"112\" y=\"92\" font-size=\"12\" fill=\"#dc2626\">10</text></svg>",
    "choices": [
      "$20$",
      "$22$",
      "$24$",
      "$26$",
      "$28$"
    ],
    "answer": "⑤",
    "solution": "직사각형의 가로와 세로의 길이를 각각 $x$, $y$라 하자.\n원에 내접하는 직사각형의 대각선은 원의 지름과 같으므로 대각선의 길이는 $2\\times 5=10$이다.\n따라서 $x^2+y^2=10^2=100$, $xy=48$이다.\n$(x+y)^2=x^2+y^2+2xy=100+2\\times 48=196$\n$x+y>0$이므로 $x+y=14$이고, 직사각형의 둘레의 길이는 $2(x+y)=28$이다.",
    "questionPlan": {
      "reason": "반지름 5인 원에 내접하는 직사각형과 대각선 지름 10, 가로 x, 세로 y가 표시된 도형이 필요하다.",
      "constructionSpec": {
        "figureType": "circle_inscribed_rectangle",
        "circleCenter": [
          0,
          0
        ],
        "radius": 5,
        "rectangleVertices": [
          [
            -4,
            3
          ],
          [
            4,
            3
          ],
          [
            4,
            -3
          ],
          [
            -4,
            -3
          ]
        ],
        "annotations": [
          "center O",
          "diagonal 10",
          "sides x, y"
        ],
        "style": "clean line-art without fill"
      },
      "mode": "INLINE"
    },
    "solutionPlan": {
      "reason": "곱셈 공식의 변형 계산만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원의 지름 10을 대각선으로 연결해 x^2+y^2=100과 넓이 xy=48로 둘레 2(x+y)를 역산하는 문항이다.",
    "primaryMethod": "지름 10으로 x^2+y^2=100을 세우고 xy=48과 곱셈 공식을 이용해 x+y=14를 구한다.",
    "decisiveStep": "(x+y)^2=100+96=196에서 x+y=14를 도출해 둘레 28을 구하는 단계",
    "crossConceptKeys": [
      "CC_PYTHAGOREAN",
      "CC_SYMMETRIC_POLY"
    ],
    "conditionKeys": [
      "COND_INSCRIBED_RECT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-044",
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
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": "H15-SA-02-REMAINDER_FACTOR",
    "category": "항등식과 나머지정리 > 인수정리와 나머지정리",
    "tags": [
      "인수정리",
      "나머지정리",
      "경우 나누기"
    ],
    "content": "다항식 $f(x)=x^3+ax^2-3x+a-2$에 대하여 다항식 $f(x-1)f(x-2)$가 $x-1$로 나누어떨어질 때, 다항식 $f(x)$를 $x-2$로 나누었을 때의 나머지의 최댓값은? (단, $a$는 상수이다.) [4.3점]",
    "choices": [
      "$0$",
      "$4$",
      "$6$",
      "$8$",
      "$10$"
    ],
    "answer": "⑤",
    "solution": "인수정리에 의하여 $f(x-1)f(x-2)$가 $x-1$로 나누어떨어지므로 $f(0)f(-1)=0$이다.\n(i) $f(0)=0$일 때: $a-2=0 \\implies a=2$\n(ii) $f(-1)=0$일 때: $-1+a+3+a-2=2a=0 \\implies a=0$\n$f(x)$를 $x-2$로 나누었을 때의 나머지는 $f(2)=8+4a-6+a-2=5a$이다.\n$a=2$일 때 $5a=10$, $a=0$일 때 $5a=0$이므로 구하는 최댓값은 $10$이다.",
    "questionPlan": {
      "reason": "다항식 곱의 인수정리 분기 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "f(0)=0 또는 f(-1)=0 분기 계산만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 다항식의 곱이 x-1로 나누어떨어질 조건을 f(0)=0 또는 f(-1)=0의 두 경우로 분기해 최댓값을 구하는 문항이다.",
    "primaryMethod": "f(0)f(-1)=0에서 a=2 또는 a=0을 구한 뒤 나머지 f(2)=5a의 최댓값을 찾는다.",
    "decisiveStep": "곱이 0이 되는 두 갈래(a=2, a=0)를 빠짐없이 모두 구해 비교하는 단계",
    "crossConceptKeys": [
      "CC_CASE_SPLIT"
    ],
    "conditionKeys": [
      "COND_DIVISIBLE"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-011",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "category": "이차방정식과 이차함수 > 이차함수의 최대·최소의 활용",
    "tags": [
      "이차함수",
      "도형 넓이 최댓값",
      "닮음비"
    ],
    "content": "그림과 같이 $\\angle\\mathrm{A}=90^\\circ$, $\\overline{\\mathrm{AB}}=6$, $\\overline{\\mathrm{AC}}=8$인 직각삼각형 $\\mathrm{ABC}$가 있다. 변 $\\mathrm{AB}$ 위의 한 점 $\\mathrm{P}$에서 변 $\\mathrm{BC}$에 내린 수선의 발을 $\\mathrm{Q}$라 하고, 점 $\\mathrm{P}$를 지나고 변 $\\mathrm{BC}$와 평행한 직선이 변 $\\mathrm{AC}$와 만나는 점을 $\\mathrm{R}$라 하자. 사각형 $\\mathrm{PQCR}$의 넓이의 최댓값은? (단, 점 $\\mathrm{P}$는 꼭짓점 $\\mathrm{A}$, $\\mathrm{B}$가 아니다.) [4.3점]",
    "choices": [
      "$\\dfrac{240}{17}$",
      "$\\dfrac{270}{17}$",
      "$\\dfrac{300}{17}$",
      "$18$",
      "$\\dfrac{320}{17}$"
    ],
    "answer": "③",
    "solution": "피타고라스 정리에 의하여 $\\overline{\\mathrm{BC}}=\\sqrt{6^2+8^2}=10$이다.\n$\\overline{\\mathrm{BP}}=x$ ($0<x<6$)라 하면 $\\triangle\\mathrm{BPQ}\\sim\\triangle\\mathrm{BCA}$이므로\n$\\overline{\\mathrm{PQ}}=\\dfrac{4}{5}x$, $\\overline{\\mathrm{BQ}}=\\dfrac{3}{5}x$이고, $\\overline{\\mathrm{QC}}=10-\\dfrac{3}{5}x$이다.\n또 $\\overline{\\mathrm{PR}}\\parallel\\overline{\\mathrm{BC}}$이므로 $\\triangle\\mathrm{APR}\\sim\\triangle\\mathrm{ABC}$에서\n$\\overline{\\mathrm{PR}}=10\\times\\dfrac{6-x}{6}=10-\\dfrac{5}{3}x$\n사다리꼴 $\\mathrm{PQCR}$의 넓이를 $S(x)$라 하면\n$S(x)=\\dfrac{1}{2}(\\overline{\\mathrm{PR}}+\\overline{\\mathrm{QC}})\\cdot\\overline{\\mathrm{PQ}}=\\dfrac{1}{2}\\left(20-\\dfrac{34}{15}x\\right)\\cdot\\dfrac{4}{5}x=-\\dfrac{68}{75}x^2+8x$\n$S(x)=-\\dfrac{68}{75}\\left(x-\\dfrac{75}{17}\\right)^2+\\dfrac{300}{17}$이고 $0<\\dfrac{75}{17}<6$이므로\n구하는 넓이의 최댓값은 $\\dfrac{300}{17}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_순천여고_1학기_중간_고1_유사3_plans/q18-problem.plan.json"
    },
    "solutionPlan": {
      "reason": "삼각형 닮음비와 이차함수 표준형 변환만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 개의 닮음(BPQ~BCA, APR~ABC)으로 사다리꼴의 두 밑변과 높이를 한 변수 x로 나타내고 표준형 최댓값을 구하는 심화 문항이다.",
    "primaryMethod": "BP=x로 두고 두 닮음비로 PQ, QC, PR을 표현해 사다리꼴 넓이 이차함수를 표준형으로 바꾼다.",
    "decisiveStep": "BPQ~BCA와 APR~ABC 두 닮음을 연결해 밑변과 높이를 모두 x의 일차식으로 통일하는 단계",
    "crossConceptKeys": [
      "CC_SIMILARITY",
      "CC_QUADRATIC_MAX_MIN"
    ],
    "conditionKeys": [
      "COND_PARALLEL",
      "COND_DOMAIN_CHECK"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "hold": false,
    "image": "assets/images/22_순천여고_1학기_중간_고1_유사3/q18-problem.svg",
    "rpmPrimaryRecordId": "H1-RPM-038",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_MODEL"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "이차방정식과 이차함수 > 이차함수의 그래프와 직선, 도형의 넓이",
    "tags": [
      "이차함수",
      "넓이비",
      "근과 계수의 관계"
    ],
    "content": "이차함수 $y=\\dfrac{1}{2}x^2$의 그래프와 직선 $y=ax+6$이 만나는 두 점을 각각 $\\mathrm{A}$, $\\mathrm{B}$라 하고, 점 $\\mathrm{A}$와 $\\mathrm{B}$에서 $x$축에 내린 수선의 발을 각각 $\\mathrm{C}$, $\\mathrm{D}$라 하자. 삼각형 $\\mathrm{AOC}$의 넓이를 $S_1$, 삼각형 $\\mathrm{DOB}$의 넓이를 $S_2$라 할 때, $S_1:S_2=27:1$을 만족시키는 양수 $a$의 값은? (단, $\\mathrm{O}$는 원점이고, 두 점 $\\mathrm{A}$, $\\mathrm{B}$는 각각 제$1$사분면과 제$2$사분면 위에 있다.) [4.4점]",
    "choices": [
      "$1$",
      "$\\dfrac{3}{2}$",
      "$\\dfrac{7}{4}$",
      "$2$",
      "$3$"
    ],
    "answer": "④",
    "solution": "두 교점 $\\mathrm{A}$, $\\mathrm{B}$의 $x$좌표를 각각 $\\alpha$, $\\beta$ ($\\alpha>0$, $\\beta<0$)라 하면\n$\\alpha$, $\\beta$는 방정식 $\\dfrac{1}{2}x^2=ax+6$, 즉 $x^2-2ax-12=0$의 두 근이다.\n$S_1=\\dfrac{1}{2}\\cdot\\alpha\\cdot\\dfrac{1}{2}\\alpha^2=\\dfrac{1}{4}\\alpha^3$, $S_2=\\dfrac{1}{2}\\cdot(-\\beta)\\cdot\\dfrac{1}{2}\\beta^2=-\\dfrac{1}{4}\\beta^3$\n$S_1:S_2=27:1$이므로 $\\left(\\dfrac{\\alpha}{-\\beta}\\right)^3=27 \\implies \\alpha=-3\\beta$이다.\n근과 계수의 관계에 의하여 $\\alpha\\beta=-12$이므로 $(-3\\beta)\\beta=-12 \\implies \\beta^2=4$이고, $\\beta<0$에서 $\\beta=-2$, $\\alpha=6$이다.\n따라서 $\\alpha+\\beta=2a$에서 $6+(-2)=2a$이므로 $a=2$이다.",
    "questionPlan": {
      "mode": "EXEMPT",
      "reason": "두 교점의 사분면과 수선의 발을 모두 발문에 명시하였다."
    },
    "solutionPlan": {
      "reason": "삼각형 넓이비의 세제곱 관계와 근과 계수의 관계만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "포물선 y=(1/2)x^2 위의 점에서 만든 두 직각삼각형의 넓이비가 x좌표 비율의 세제곱임을 포착해 근과 계수로 연결하는 심화 문항이다.",
    "primaryMethod": "S1:S2=α^3:(-β)^3=27:1에서 α=-3β를 얻고 근과 계수 αβ=-12로 두 근을 확정한 뒤 a를 구한다.",
    "decisiveStep": "넓이비 27:1이 길이비의 제곱이 아니라 포물선 y좌표 때문에 세제곱비 (α/(-β))^3=27이 됨을 잡는 단계",
    "crossConceptKeys": [
      "CC_ROOT_COEFF",
      "CC_SIMILARITY"
    ],
    "conditionKeys": [
      "COND_QUADRANT_SIGN"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-035",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 4.4,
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
    "category": "이차방정식과 이차함수 > 이차함수의 최대·최소의 활용",
    "tags": [
      "이차함수",
      "최대 이익",
      "표 해석"
    ],
    "content": "원가가 $400$원인 어느 간식의 가격과 예상 판매량은 다음 표와 같다. 가격이 $50$원 오를 때마다 예상 판매량이 $100$개씩 감소할 때, 이 간식을 팔아 얻을 수 있는 이익이 최대가 될 때의 예상 판매량은? [4.4점]<br>$\\begin{array}{c|rrrr}\\text{가격(원)}&600&650&700&750\\\\\\hline\\text{예상 판매량(개)}&1200&1100&1000&900\\end{array}$",
    "choices": [
      "$400$개",
      "$500$개",
      "$600$개",
      "$700$개",
      "$800$개"
    ],
    "answer": "⑤",
    "solution": "가격을 $600$원에서 $50x$원 인상한 $(600+50x)$원이라 하면 개당 이익은 $(600+50x)-400=200+50x$원이고, 예상 판매량은 $(1200-100x)$개이다.\n전체 이익을 $y$원이라 하면\n$y=(200+50x)(1200-100x)=5000(x+4)(12-x)=-5000(x^2-8x-48)=-5000(x-4)^2+320000$\n따라서 $x=4$일 때 이익이 최댓값 $320000$을 가지며, 이때의 예상 판매량은 $1200-100\\times 4=800$(개)이다.",
    "questionPlan": {
      "reason": "가격-예상 판매량 표가 텍스트 표로 주어진 이차함수 활용 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "이차함수 표준형 변환만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "가격과 판매량의 선형 변화를 변수 x로 세워 이익의 이차함수를 만들고 최대 이익 시점의 판매량을 구하는 문항이다.",
    "primaryMethod": "가격 인상 횟수 x로 개당 이익 200+50x와 판매량 1200-100x를 세워 표준형으로 최댓값 위치 x=4를 찾는다.",
    "decisiveStep": "x=4에서 최대 이익임을 구한 뒤 가격이 아니라 예상 판매량 1200-100x를 최종 답으로 내는 단계",
    "crossConceptKeys": [
      "CC_QUADRATIC_MAX_MIN"
    ],
    "conditionKeys": [
      "COND_TABLE_RELATION"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-038",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_MODEL"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 6.0,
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
    "category": "이차방정식과 이차함수 > 이차함수의 식 구하기",
    "tags": [
      "이차함수",
      "서술형",
      "x절편"
    ],
    "content": "이차함수 $y=f(x)$의 그래프가 그림과 같이 $x$축과 두 점 $(-2, 0)$, $(4, 0)$에서 만나고 이 이차함수의 최솟값이 $-18$일 때, $f(5)$의 값을 구하시오. [6점]<br><svg viewBox=\"0 0 260 210\" width=\"260\" height=\"210\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:10px auto;background:#fff;\"><line x1=\"20\" y1=\"80\" x2=\"240\" y2=\"80\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"100\" y1=\"15\" x2=\"100\" y2=\"195\" stroke=\"#64748b\" stroke-width=\"1.2\"/><path d=\"M 45 20 Q 125 250 205 20\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.2\"/><circle cx=\"66\" cy=\"80\" r=\"3\" fill=\"#dc2626\"/><circle cx=\"184\" cy=\"80\" r=\"3\" fill=\"#dc2626\"/><circle cx=\"125\" cy=\"135\" r=\"3\" fill=\"#1e293b\"/><text x=\"56\" y=\"72\" font-size=\"12\" fill=\"#1e293b\">-2</text><text x=\"186\" y=\"72\" font-size=\"12\" fill=\"#1e293b\">4</text><text x=\"106\" y=\"94\" font-size=\"12\" fill=\"#64748b\">O</text><text x=\"125\" y=\"152\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1e293b\">(1, -18)</text></svg>",
    "choices": [],
    "answer": "$14$",
    "solution": "$x$축과 두 점 $(-2, 0)$, $(4, 0)$에서 만나므로 최고차항의 계수를 $a$ ($a>0$)라 하면\n$f(x)=a(x+2)(x-4)$\n축의 방정식은 $x=\\dfrac{-2+4}{2}=1$이므로 $x=1$에서 최솟값 $-18$을 갖는다.\n$f(1)=a(3)(-3)=-9a=-18 \\implies a=2$\n따라서 $f(x)=2(x+2)(x-4)$이므로 $f(5)=2(5+2)(5-4)=14$이다.",
    "questionPlan": {
      "reason": "x축과 (-2,0), (4,0)에서 만나고 최솟값이 -18인 아래로 볼록한 포물선 그래프가 필요하다.",
      "constructionSpec": {
        "figureType": "parabola_x_intercepts",
        "function": "y = 2(x + 2)(x - 4)",
        "xIntercepts": [
          -2,
          4
        ],
        "vertex": [
          1,
          -18
        ],
        "style": "clean coordinate axes with parabola and labeled x-intercepts -2 and 4"
      },
      "mode": "INLINE"
    },
    "solutionPlan": {
      "reason": "인수분해형 이차함수 식 설정과 대입만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "x축과의 두 교점으로 f(x)=a(x+2)(x-4)를 세우고 꼭짓점 x=1에서의 최솟값 -18로 a를 결정하는 서술형 문항이다.",
    "primaryMethod": "f(x)=a(x+2)(x-4)로 두고 축 x=1에서 f(1)=-18을 이용해 a=2를 구한다.",
    "decisiveStep": "두 x절편의 중점 x=1이 최솟값 위치임을 이용해 a=2를 확정하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_X_INTERCEPTS"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-033",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY"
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
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "이차방정식과 이차함수 > 이차함수의 그래프와 직선의 교점",
    "tags": [
      "이차함수",
      "교점",
      "중점",
      "서술형"
    ],
    "content": "이차함수 $y=x^2-2ax+3$의 그래프와 직선 $y=2x-a^2+6$이 서로 다른 두 점 $\\mathrm{P}$, $\\mathrm{Q}$에서 만나고, 선분 $\\mathrm{PQ}$의 중점의 $x$좌표가 $3$일 때, 상수 $a$의 값과 두 점 $\\mathrm{P}$, $\\mathrm{Q}$의 $x$좌표의 곱 $k$를 각각 구하시오. [7점]",
    "choices": [],
    "answer": "$a=2$, $k=1$",
    "solution": "두 교점의 $x$좌표를 $\\alpha$, $\\beta$라 하면 $\\alpha$, $\\beta$는 방정식 $x^2-2ax+3=2x-a^2+6$, 즉\n$x^2-2(a+1)x+(a^2-3)=0$\n의 서로 다른 두 실근이다.\n선분 $\\mathrm{PQ}$의 중점의 $x$좌표가 $3$이므로 $\\dfrac{\\alpha+\\beta}{2}=3 \\implies \\alpha+\\beta=6$이다.\n근과 계수의 관계에 의하여 $2(a+1)=6$이므로 $a=2$이다.\n(판별식 확인: $a=2$일 때 $x^2-6x+1=0$의 $D/4=9-1=8>0$이므로 서로 다른 두 점에서 만난다.)\n따라서 두 교점의 $x$좌표의 곱은 $k=a^2-3=2^2-3=1$이다.",
    "questionPlan": {
      "reason": "포물선과 직선의 교점 중점 조건 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "근과 계수의 관계와 판별식 확인만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "선분 PQ 중점의 x좌표가 (α+β)/2임을 이용해 a를 구하고 서로 다른 두 실근 조건(D>0)을 점검한 뒤 곱 k를 구하는 서술형 문항이다.",
    "primaryMethod": "연립방정식 x^2-2(a+1)x+a^2-3=0에서 중점 x좌표 a+1=3으로 a=2를 구하고 D>0 확인 후 k=a^2-3을 계산한다.",
    "decisiveStep": "중점의 x좌표가 두 근의 평균임을 포착해 a+1=3을 세우는 단계",
    "crossConceptKeys": [
      "CC_ROOT_COEFF",
      "CC_MIDPOINT"
    ],
    "conditionKeys": [
      "COND_TWO_DISTINCT_INTERSECTIONS"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-035",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY"
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 7.0,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": "H15-SA-02-REMAINDER_FACTOR",
    "category": "항등식과 나머지정리 > 다항식의 나눗셈과 차수 추론",
    "tags": [
      "다항식 나눗셈",
      "차수 추론",
      "나머지정리",
      "서술형"
    ],
    "content": "최고차항의 계수가 양수인 두 다항식 $f(x)$, $g(x)$가 다음 조건을 만족시킬 때, $f(1)$의 값을 구하시오. (단, $f(x)$와 $g(x)$의 계수는 모두 실수이다.) [7점]<br><br>(가) $f(x)$를 $x^2+g(x)$로 나눈 몫은 $x+2$이고 나머지는 $x^2-\\{g(x)\\}^2$이다.<br>(나) $f(x)$를 $g(x)$로 나눈 나머지는 $-16$이다.",
    "choices": [],
    "answer": "$-6$",
    "solution": "조건 (가)에서 나눗셈의 나머지의 차수는 나누는 식 $x^2+g(x)$의 차수보다 작아야 한다.\n$g(x)$의 차수를 $n$이라 하자. $n\\ge 2$이면 $\\{g(x)\\}^2$의 차수는 $2n$이 되어 $x^2-\\{g(x)\\}^2$의 차수($2n$)가 $x^2+g(x)$의 차수($n$)보다 크거나 같으므로 모순이다.\n$n=0$, 즉 $g(x)$가 $0$이 아닌 상수이면 조건 (나)에 모순이므로 $g(x)$는 일차식이다.\n$g(x)=ax+b$ ($a>0$)라 하면 $x^2+g(x)$는 이차식이므로 $x^2-\\{g(x)\\}^2=(1-a^2)x^2-2abx-b^2$의 차수가 $1$ 이하가 되려면 $1-a^2=0$, 즉 $a=1$이어야 한다.\n따라서 $g(x)=x+b$이고\n$f(x)=\\{x^2+(x+b)\\}(x+2)+x^2-(x+b)^2$\n조건 (나)에서 $f(-b)=-16$이므로 $x=-b$를 대입하면\n$f(-b)=(-b)^2(-b+2)+(-b)^2-0=b^2(3-b)=-16$\n$b^3-3b^2-16=0 \\implies (b-4)(b^2+b+4)=0$\n모든 실수 $b$에 대하여 $b^2+b+4=\\left(b+\\dfrac{1}{2}\\right)^2+\\dfrac{15}{4}>0$이므로 유일한 실수해는 $b=4$이다.\n따라서 $f(x)=(x^2+x+4)(x+2)+x^2-(x+4)^2=x^3+3x^2-2x-8$이고, $f(1)=1+3-2-8=-6$이다.",
    "questionPlan": {
      "reason": "다항식의 나눗셈 차수 추론과 나머지정리 결합 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "차수 모순 제거와 삼차방정식 실근 판정만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "나머지의 차수 조건으로 g(x)의 차수와 최고차항 계수 a=1을 추론한 뒤 나머지정리 삼차방정식에서 유일 실수 b=4를 확정하는 최고난도 서술형 문항이다.",
    "primaryMethod": "나머지 차수 조건으로 g(x)=x+b를 확정한 뒤 f(-b)=-16에서 (b-4)(b^2+b+4)=0을 풀어 b=4를 구한다.",
    "decisiveStep": "x^2-{g(x)}^2의 차수가 x^2+g(x)보다 작아야 함을 이용해 g(x)=x+b(a=1)를 결정하는 단계",
    "crossConceptKeys": [
      "CC_DEGREE_ANALYSIS",
      "CC_HIGHER_EQ"
    ],
    "conditionKeys": [
      "COND_POSITIVE_LEADING",
      "COND_REAL_COEFF"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-010",
    "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
    "templateKey": null
  }
];
