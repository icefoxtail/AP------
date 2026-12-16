window.examTitle = "21_효천고_1학기_중간_고1_유사3";
window.examDisplayTitle = "2021 효천고 1학기 중간고사 고1 수학 유사3";
window.examMeta = {
  "stem": "21_효천고_1학기_중간_고1_유사3",
  "sourceArchiveFile": "original/high/h1/1mid/21_효천고_1학기_중간_고1_기출.js",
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
    5,
    2,
    4,
    4,
    1,
    2,
    3,
    2,
    4,
    5,
    4,
    3,
    3,
    1,
    5,
    3,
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
    "points": 5.1,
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
      "다항식의 덧셈과 뺄셈"
    ],
    "content": "다항식 $3(x^3-2x^2+x+2)-(3x^3-4x^2+5x-1)$을 계산한 식에서 $x^2$의 계수와 상수항의 합은? [5.1점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "⑤",
    "solution": "주어진 식을 동류항끼리 정리하면\n$$3(x^3-2x^2+x+2)-(3x^3-4x^2+5x-1)=(3-3)x^3+(-6+4)x^2+(3-5)x+(6+1)=-2x^2-2x+7$$\n이다. 따라서 $x^2$의 계수는 $-2$, 상수항은 $7$이므로 그 합은 $-2+7=5$이다.",
    "questionPlan": {
      "reason": "다항식의 실수배와 뺄셈 계산 기본 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "동류항 정리만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차다항식의 실수배와 뺄셈을 전개해 특정 항의 계수와 상수항을 합산하는 기초 문항이다.",
    "primaryMethod": "분배법칙으로 괄호를 풀고 동류항끼리 묶어 $-2x^2-2x+7$의 $x^2$ 계수와 상수항을 구한다.",
    "decisiveStep": "정리된 식 $-2x^2-2x+7$에서 $-2+7=5$를 구한다.",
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
    "points": 4.9,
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
    "category": "다항식의 연산 > 곱셈 공식의 변형",
    "tags": [
      "다항식의 연산",
      "곱셈 공식의 변형"
    ],
    "content": "$x+y=4$, $x^2+y^2=10$일 때, $x^3+y^3$의 값은? [4.9점]",
    "choices": [
      "$20$",
      "$22$",
      "$24$",
      "$26$",
      "$28$"
    ],
    "answer": "⑤",
    "solution": "$(x+y)^2=x^2+y^2+2xy$에 주어진 값을 대입하면 $16=10+2xy$이므로 $xy=3$이다.\n따라서\n$$x^3+y^3=(x+y)^3-3xy(x+y)=4^3-3\\times 3\\times 4=64-36=28$$",
    "questionPlan": {
      "reason": "곱셈 공식의 변형 기본 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "대수 변형 공식으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합과 제곱의 합으로부터 두 수의 곱을 먼저 구한 뒤 세제곱의 합을 계산하는 기본 문항이다.",
    "primaryMethod": "$(x+y)^2=x^2+y^2+2xy$로 $xy=3$을 구해 $x^3+y^3=(x+y)^3-3xy(x+y)$에 대입한다.",
    "decisiveStep": "$xy=3$을 구한 뒤 $64-36=28$을 산출한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-003",
    "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
    "templateKey": "TPL_H1_FORMULA_SYMMETRIC"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 5.2,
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
      "나머지정리",
      "인수정리"
    ],
    "content": "최고차항의 계수가 $1$인 삼차다항식 $f(x)$가 $f(-1)=f(1)=f(3)=2$를 만족시킬 때, $f(0)$의 값은? [5.2점]",
    "choices": [
      "$3$",
      "$5$",
      "$7$",
      "$9$",
      "$11$"
    ],
    "answer": "②",
    "solution": "$f(-1)=f(1)=f(3)=2$이므로 삼차다항식 $f(x)-2$는 $x+1$, $x-1$, $x-3$을 모두 인수로 갖는다.\n최고차항의 계수가 $1$이므로\n$$f(x)-2=(x+1)(x-1)(x-3) \\implies f(x)=(x+1)(x-1)(x-3)+2$$\n이다. 따라서 $f(0)=1\\times(-1)\\times(-3)+2=3+2=5$이다.",
    "questionPlan": {
      "reason": "인수정리를 이용한 삼차다항식 작성 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "식 작성 후 대입으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 점의 함숫값이 같은 조건을 $f(x)-2$의 인수로 전환해 식을 세우는 표준 문항이다.",
    "primaryMethod": "$f(x)-2=(x+1)(x-1)(x-3)$으로 삼차다항식을 구성한 뒤 $x=0$을 대입한다.",
    "decisiveStep": "$f(0)=(1)(-1)(-3)+2=5$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_EQUAL_VALUES"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-011",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 4.8,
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
      "다항식의 나눗셈"
    ],
    "content": "다항식 $f(x)$를 $x+\\dfrac{2}{3}$로 나누었을 때의 몫을 $Q(x)$, 나머지를 $R$이라 할 때, $f(x)$를 $3x+2$로 나누었을 때의 몫과 나머지를 차례대로 나열한 것은? [4.8점]",
    "choices": [
      "$Q(x)$, $R$",
      "$3Q(x)$, $R$",
      "$3Q(x)$, $3R$",
      "$\\dfrac{1}{3}Q(x)$, $R$",
      "$\\dfrac{1}{3}Q(x)$, $\\dfrac{1}{3}R$"
    ],
    "answer": "④",
    "solution": "나눗셈의 항등식에 의해\n$$f(x)=\\left(x+\\dfrac{2}{3}\\right)Q(x)+R$$\n이다. $x+\\dfrac{2}{3}=\\dfrac{1}{3}(3x+2)$이므로 식을 변형하면\n$$f(x)=(3x+2)\\cdot\\dfrac{1}{3}Q(x)+R$$\n이 된다. 따라서 $3x+2$로 나누었을 때의 몫은 $\\dfrac{1}{3}Q(x)$, 나머지는 $R$이다.",
    "questionPlan": {
      "reason": "다항식 나눗셈 항등식 변형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "항등식 조작만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차식의 실수배로 나눌 때 몫은 역수배가 되고 상수 나머지는 변하지 않음을 묻는 문항이다.",
    "primaryMethod": "$f(x)=\\left(x+\\frac{2}{3}\\right)Q(x)+R$을 $(3x+2)\\cdot\\frac{1}{3}Q(x)+R$로 고쳐 몫과 나머지를 읽는다.",
    "decisiveStep": "나누는 식이 $3$배가 되면 몫은 $\\frac{1}{3}$배가 되고 나머지는 그대로 $R$이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-006",
    "problemTypeKey": "PT_H1_POLY_DIVISION",
    "templateKey": "TPL_H1_POLY_DIVISION_EXECUTION"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 5.1,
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
    "category": "나머지정리와 인수분해 > 인수분해",
    "tags": [
      "인수분해",
      "치환을 이용한 인수분해"
    ],
    "content": "다항식 $(2x+y+1)(2x+y-5)+9$를 인수분해한 것은? [5.1점]",
    "choices": [
      "$(2x+y+2)^2$",
      "$(2x+y-4)^2$",
      "$(2x+y-1)^2$",
      "$(2x+y-2)^2$",
      "$(2x+y-2)(2x+y+2)$"
    ],
    "answer": "④",
    "solution": "공통부분 $2x+y=t$로 치환하면\n$$(t+1)(t-5)+9=t^2-4t-5+9=t^2-4t+4=(t-2)^2$$\n이다. $t=2x+y$를 다시 대입하면 $(2x+y-2)^2$이다.",
    "questionPlan": {
      "reason": "공통부분 치환 인수분해 기본 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "치환 후 완전제곱식 정리로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공통 일차식 $2x+y$를 치환해 이차 완전제곱식으로 인수분해하는 표준 문항이다.",
    "primaryMethod": "$2x+y=t$로 치환하여 전개한 뒤 $t^2-4t+4=(t-2)^2$로 인수분해한다.",
    "decisiveStep": "$(t+1)(t-5)+9=(t-2)^2$임을 확인한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-015",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_STANDARD"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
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
    "category": "복소수와 이차방정식 > 복소수의 뜻과 사칙연산",
    "tags": [
      "복소수",
      "복소수의 나눗셈"
    ],
    "content": "복소수 $z=\\dfrac{1+3i}{1+i}$를 $a+bi$ 꼴로 나타낼 때, 두 실수 $a$, $b$에 대하여 $a-b$의 값은? (단, $i=\\sqrt{-1}$) [4.9점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "①",
    "solution": "분모와 분자에 $1-i$를 곱하면\n$$z=\\dfrac{(1+3i)(1-i)}{(1+i)(1-i)}=\\dfrac{1-i+3i+3}{2}=\\dfrac{4+2i}{2}=2+i$$\n이다. 따라서 $a=2$, $b=1$이므로 $a-b=2-1=1$이다.",
    "questionPlan": {
      "reason": "복소수의 나눗셈 기본 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "분모의 실수화만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분모의 켤레복소수를 곱해 표준형 $a+bi$로 정리한 뒤 $a-b$를 구하는 기초 문항이다.",
    "primaryMethod": "분모와 분자에 $1-i$를 곱해 $z=2+i$로 정리하고 실수부분과 허수부분을 비교한다.",
    "decisiveStep": "$z=2+i$에서 $a=2, b=1$을 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-023",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 5.2,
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
    "category": "복소수와 이차방정식 > 이차방정식의 판별식",
    "tags": [
      "이차방정식",
      "판별식"
    ],
    "content": "$x$에 대한 이차방정식 $x^2-2(k+1)x+k^2+5k-2=0$이 서로 다른 두 실근을 가질 때, 실수 $k$의 값의 범위는? [5.2점]",
    "choices": [
      "$k<-1$",
      "$k<1$",
      "$k>1$",
      "$k\\le 1$",
      "$k\\ge 1$"
    ],
    "answer": "②",
    "solution": "이차방정식이 서로 다른 두 실근을 가지므로 판별식 $D>0$이어야 한다.\n$$\\dfrac{D}{4}=(k+1)^2-(k^2+5k-2)=k^2+2k+1-k^2-5k+2=-3k+3>0$$\n따라서 $3k<3$이므로 $k<1$이다.",
    "questionPlan": {
      "reason": "이차방정식 판별식 부등식 기본 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "판별식 계산만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차항 소거형 판별식 부등식 $D/4>0$을 풀어 미정계수의 범위를 구하는 기초 문항이다.",
    "primaryMethod": "짝수 판별식 $D/4=(k+1)^2-(k^2+5k-2)>0$을 정리해 일차부등식을 푼다.",
    "decisiveStep": "$-3k+3>0$에서 $k<1$을 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_DISTINCT_REAL_ROOTS"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-028",
    "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
    "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4.8,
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
    "category": "복소수와 이차방정식 > 이차방정식의 근과 계수의 관계",
    "tags": [
      "이차방정식",
      "근과 계수의 관계"
    ],
    "content": "$2+i$, $2-i$를 두 근으로 하고 $x^2$의 계수가 $3$인 이차방정식은? (단, $i=\\sqrt{-1}$) [4.8점]",
    "choices": [
      "$3x^2+12x+15=0$",
      "$3x^2-12x-15=0$",
      "$3x^2-12x+15=0$",
      "$3x^2-6x+15=0$",
      "$3x^2-12x+9=0$"
    ],
    "answer": "③",
    "solution": "두 근의 합은 $(2+i)+(2-i)=4$, 두 근의 곱은 $(2+i)(2-i)=4-i^2=5$이다.\n$x^2$의 계수가 $3$인 이차방정식은 $3(x^2-4x+5)=0$이므로 전개하면 $3x^2-12x+15=0$이다.",
    "questionPlan": {
      "reason": "두 복소수 근으로 이차방정식을 세우는 기본 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "합과 곱 계산만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "켤레복소수 두 근의 합과 곱을 구해 최고차항 계수가 $3$인 이차방정식을 작성하는 기초 문항이다.",
    "primaryMethod": "두 근의 합 $4$와 곱 $5$를 구해 $3(x^2-4x+5)=0$을 전개한다.",
    "decisiveStep": "$3(x^2-4x+5)=3x^2-12x+15=0$을 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-030",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_VIETA_TRANSFORMED_ROOT"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 5.1,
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
    "category": "이차방정식과 이차함수 > 이차함수의 그래프와 직선의 위치 관계",
    "tags": [
      "이차함수",
      "직선",
      "접선"
    ],
    "content": "이차함수 $y=x^2-3x+5$의 그래프와 직선 $y=3x+k$가 한 점에서 만날 때, 실수 $k$의 값은? [5.1점]",
    "choices": [
      "$-5$",
      "$-4$",
      "$-3$",
      "$-2$",
      "$-1$"
    ],
    "answer": "②",
    "solution": "이차방정식 $x^2-3x+5=3x+k$, 즉 $x^2-6x+(5-k)=0$이 중근을 가져야 한다.\n판별식 $\\dfrac{D}{4}=(-3)^2-(5-k)=4+k=0$이므로 $k=-4$이다.",
    "questionPlan": {
      "reason": "포물선과 직선의 접선 조건 기본 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "연립 후 판별식 $D=0$만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수와 직선이 한 점에서 만나는 조건을 연립방정식의 중근 판별식으로 해결하는 기초 문항이다.",
    "primaryMethod": "$x^2-6x+(5-k)=0$의 판별식 $D/4=0$을 풀어 $k$를 결정한다.",
    "decisiveStep": "$9-(5-k)=0$에서 $k=-4$를 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_TANGENT"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-036",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.9,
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
    "category": "이차방정식과 이차함수 > 이차함수의 최대·최소의 활용",
    "tags": [
      "이차함수",
      "최댓값",
      "실생활 활용"
    ],
    "content": "어느 드론을 지면에서 높이 $2$ m인 지점에서 수직 위로 띄웠을 때, $x$초 후 지면으로부터 드론의 높이 $y\\text{ m}$는 $y=-3x^2+12x+2$로 나타낼 수 있다고 한다. 이 드론이 가장 높이 올라갔을 때의 높이는? [4.9점]",
    "choices": [
      "$11\\text{ m}$",
      "$12\\text{ m}$",
      "$13\\text{ m}$",
      "$14\\text{ m}$",
      "$15\\text{ m}$"
    ],
    "answer": "④",
    "solution": "$y=-3x^2+12x+2=-3(x^2-4x+4)+14=-3(x-2)^2+14$이다.\n$x=2$일 때 최댓값이 $14$이므로 가장 높이 올라갔을 때의 높이는 $14\\text{ m}$이다.",
    "questionPlan": {
      "reason": "이차함수 최댓값 실생활 기본 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "표준형 변형만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "위로 볼록한 이차함수를 완전제곱 표준형으로 변형해 꼭짓점의 $y$좌표를 읽는 기초 문항이다.",
    "primaryMethod": "$y=-3(x-2)^2+14$로 변형하여 $x=2$에서의 최댓값 $14$를 구한다.",
    "decisiveStep": "$-3(x-2)^2+14$의 최댓값이 $14$임을 확인한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-037",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 3.9,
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
    "category": "다항식의 연산 > 곱셈 공식의 변형",
    "tags": [
      "무리수",
      "곱셈 공식의 변형"
    ],
    "content": "$x=\\sqrt{5}+1$, $y=\\sqrt{5}-1$일 때, $x^3-y^3$의 값은? [3.9점]",
    "choices": [
      "$24$",
      "$26$",
      "$28$",
      "$30$",
      "$32$"
    ],
    "answer": "⑤",
    "solution": "$x-y=(\\sqrt{5}+1)-(\\sqrt{5}-1)=2$이고, $xy=(\\sqrt{5}+1)(\\sqrt{5}-1)=5-1=4$이다.\n따라서\n$$x^3-y^3=(x-y)^3+3xy(x-y)=2^3+3\\times 4\\times 2=8+24=32$$",
    "questionPlan": {
      "reason": "무리수 대칭식과 세제곱 차 변형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "차와 곱 계산 후 공식 대입으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "켤레 무리수의 차와 곱이 유리수로 간단해짐을 이용해 세제곱의 차를 구하는 문항이다.",
    "primaryMethod": "$x-y=2$, $xy=4$를 구해 $x^3-y^3=(x-y)^3+3xy(x-y)$에 대입한다.",
    "decisiveStep": "$8+24=32$를 산출한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-003",
    "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
    "templateKey": "TPL_H1_FORMULA_SYMMETRIC"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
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
    "category": "나머지정리와 인수분해 > 인수정리를 이용한 인수분해",
    "tags": [
      "인수분해",
      "원기둥",
      "겉넓이"
    ],
    "content": "부피가 $(x^3+7x^2+15x+9)\\pi$인 원기둥의 밑면의 반지름의 길이와 높이가 각각 $x$의 계수가 $1$인 일차식이다. 이 원기둥의 겉넓이가 $2\\pi(x+a)(bx+4)$일 때, 두 상수 $a$, $b$에 대하여 $ab$의 값은? (단, $x>0$) [4.2점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$8$"
    ],
    "answer": "④",
    "solution": "$P(x)=x^3+7x^2+15x+9$라 하면 $P(-1)=-1+7-15+9=0$이므로 $x+1$을 인수로 갖는다.\n조립제법으로 인수분해하면\n$$x^3+7x^2+15x+9=(x+1)(x^2+6x+9)=(x+1)(x+3)^2$$\n이다. 원기둥의 부피가 $\\pi r^2 h$이므로 밑면의 반지름의 길이는 $r=x+3$, 높이는 $h=x+1$이다.\n따라서 원기둥의 겉넓이는\n$$2\\pi r^2+2\\pi rh=2\\pi r(r+h)=2\\pi(x+3)(2x+4)$$\n이므로 $a=3$, $b=2$이고 $ab=6$이다.",
    "questionPlan": {
      "reason": "삼차다항식 인수분해와 원기둥 겉넓이 결합 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "인수분해 후 겉넓이 공식 대입으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부피의 삼차식을 $(x+r)^2(x+h)$ 꼴로 인수분해해 반지름과 높이를 분리한 뒤 겉넓이를 구하는 문항이다.",
    "primaryMethod": "조립제법으로 $(x+1)(x+3)^2$을 얻어 $r=x+3, h=x+1$을 정하고 $2\\pi r(r+h)$에 대입한다.",
    "decisiveStep": "$2\\pi(x+3)(2x+4)$에서 $a=3, b=2$를 찾는다.",
    "crossConceptKeys": [
      "CC_GEOM_SOLID"
    ],
    "conditionKeys": [
      "COND_POSITIVE_VAR"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-011",
    "problemTypeKey": null,
    "templateKey": null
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
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H15-SA-04-COMPLEX_OPERATION",
    "category": "복소수와 이차방정식 > 복소수의 뜻과 사칙연산",
    "tags": [
      "복소수",
      "순허수"
    ],
    "content": "등식 $\\left(\\dfrac{4x}{1+\\sqrt{-3}}+\\dfrac{4y}{1-\\sqrt{-3}}\\right)^2=-12$를 만족시키는 두 실수 $x$, $y$ ($x<y$)에 대하여 $x+2y$의 값은? [4.1점]",
    "choices": [
      "$-1$",
      "$0$",
      "$1$",
      "$2$",
      "$3$"
    ],
    "answer": "③",
    "solution": "$\\sqrt{-3}=\\sqrt{3}i$이므로 분모를 실수화하면\n$$\\dfrac{4x}{1+\\sqrt{3}i}=\\dfrac{4x(1-\\sqrt{3}i)}{4}=x(1-\\sqrt{3}i),\\quad \\dfrac{4y}{1-\\sqrt{3}i}=\\dfrac{4y(1+\\sqrt{3}i)}{4}=y(1+\\sqrt{3}i)$$\n이다. 두 항을 더하면 $(x+y)+\\sqrt{3}(y-x)i$이고, 이 복소수의 제곱이 음의 실수 $-12$이므로 순허수여야 한다. 따라서 $x+y=0$이고\n$$\\{\\sqrt{3}(y-x)i\\}^2=-3(y-x)^2=-12 \\implies (y-x)^2=4$$\n$x<y$이므로 $y-x=2$이다. $y=-x$를 대입하면 $-2x=2$에서 $x=-1$, $y=1$이므로 $x+2y=-1+2=1$이다.",
    "questionPlan": {
      "reason": "복소수 실수화와 제곱이 음수인 조건을 결합한 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "순허수 조건 도출과 일차연립으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱해서 음의 실수가 되는 복소수가 순허수임을 이용해 두 실수의 연립방정식을 세우는 문항이다.",
    "primaryMethod": "분모를 실수화해 $(x+y)+\\sqrt{3}(y-x)i$를 얻고, 제곱이 $-12$이므로 $x+y=0$과 $y-x=2$를 연립한다.",
    "decisiveStep": "$x+y=0$과 $(y-x)^2=4$ ($x<y$)에서 $x=-1, y=1$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_ORDER_RELATION"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-026",
    "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
    "templateKey": "TPL_H1_COMPLEX_REAL_IMAG_CONSTRAINT"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 3.8,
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
    "category": "여러 가지 방정식 > 방정식과 그래프의 활용",
    "tags": [
      "절댓값",
      "이차함수",
      "실근의 개수"
    ],
    "content": "일차함수 $y=f(x)$의 그래프는 점 $(5,\\;0)$을 지나고, 이차함수 $y=g(x)$의 그래프는 직선 $x=5$를 축으로 한다. 두 함수 $y=f(x)$와 $y=g(x)$의 그래프가 만나는 서로 다른 두 점의 $x$좌표가 각각 $1$, $11$일 때, 방정식 $f(x)+|g(x)|=0$의 서로 다른 실근의 개수는? (단, 두 함수 $f(x)$, $g(x)$의 최고차항의 계수는 양수이다.) [3.8점]<br>(그림은 조건을 만족하는 한 예이다.)",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "③",
    "solution": "$f(5)=0$이고 직선의 기울기가 양수이므로 $f(x)+|g(x)|=0$이면 $x\\le 5$이다.\n이 범위에서는 $-f(x)\\ge 0$이므로 $|g(x)|=-f(x)$는 $g(x)=f(x)$ 또는 $g(x)=-f(x)$와 같다.\n$g(x)=f(x)$의 해 $1$, $11$ 중 $x\\le5$인 것은 $1$이다.\n$g(10-x)=g(x)$이고 $f(10-x)=-f(x)$이므로 $g(x)=-f(x)$의 해는 $10-1=9$, $10-11=-1$이다. 이 중 $x\\le5$인 것은 $-1$이다.\n따라서 서로 다른 실근은 $1$, $-1$의 $2$개이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "piecewise-polynomial-spike-v1",
      "planPath": "21_효천고_1학기_중간_고1_유사3_plans/q14-problem.plan.json"
    },
    "solutionPlan": {
      "reason": "해설 단계에서 $y=|g(x)|$와 $y=-f(x)$의 구간별 교점을 논증한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선과 포물선의 교점 및 대칭축 위치로부터 절댓값 방정식 $|g(x)|=-f(x)$의 실근 개수를 구간별로 추적하는 고난도 문항이다.",
    "primaryMethod": "방정식을 $|g(x)|=-f(x)$로 고친 뒤 $x\\ge 5$, $r_1\\le x<5$, $x<r_1$의 세 구간에서 교점 존재 여부를 판별한다.",
    "decisiveStep": "$x<5$ 구간에서만 $x=1$과 $x<r_1$의 교점 $1$개가 추가로 생겨 총 $2$개임을 보인다.",
    "crossConceptKeys": [
      "CC_GRAPH_SYMMETRY",
      "CC_ABSOLUTE_VALUE"
    ],
    "conditionKeys": [
      "COND_LEADING_POSITIVE"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "image": "assets/images/21_효천고_1학기_중간_고1_유사3/q14-problem.svg",
    "rpmPrimaryRecordId": "H1-RPM-044",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 3.5,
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
    "category": "나머지정리와 인수분해 > 나머지정리",
    "tags": [
      "나머지정리",
      "차수 낮추기"
    ],
    "content": "$x$에 대한 다항식 $ax^8+bx^7+1$이 $x^2-x-1$로 나누어떨어지도록 하는 두 정수 $a$, $b$에 대하여 $a+b$의 값은? [3.5점]",
    "choices": [
      "$8$",
      "$5$",
      "$3$",
      "$-8$",
      "$-13$"
    ],
    "answer": "①",
    "solution": "$x^2-x-1=0$이라 하면 $x^2=x+1$이므로 거듭제곱의 차수를 차례로 낮추면 다음과 같다.\n$$x^3=x(x+1)=x^2+x=2x+1$$\n$$x^4=2x^2+x=2(x+1)+x=3x+2$$\n$$x^5=3x^2+2x=5x+3,\\quad x^6=8x+5,\\quad x^7=13x+8,\\quad x^8=21x+13$$\n주어진 식에 대입하면\n$$a(21x+13)+b(13x+8)+1=(21a+13b)x+(13a+8b+1)$$\n이 $x^2-x-1$로 나누어떨어지므로 $21a+13b=0$, $13a+8b+1=0$이어야 한다.\n첫째 식에 $8$, 둘째 식에 $13$을 곱하여 빼면 $-a=13$에서 $a=-13$이고, $b=21$이다.\n따라서 $a+b=-13+21=8$이다.",
    "questionPlan": {
      "reason": "차수 내림을 이용한 고차다항식 나눗셈 조건 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "피보나치 계수 점화식 대입으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x^2=x+1$ 관계식으로 8차·7차 항을 일차식으로 차수 내림한 뒤 항등식 계수비교로 두 정수를 구하는 고난도 문항이다.",
    "primaryMethod": "$x^2=x+1$을 반복 적용해 $x^7=13x+8$, $x^8=21x+13$을 구한 뒤 일차항과 상수항을 각각 $0$으로 연립한다.",
    "decisiveStep": "$21a+13b=0$과 $13a+8b=-1$에서 $a=-13, b=21$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_DIVISIBLE"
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
    "points": 3.5,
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
    "category": "나머지정리와 인수분해 > 나머지정리와 인수정리",
    "tags": [
      "나머지정리",
      "인수정리"
    ],
    "content": "삼차다항식 $f(x)$는 $x^2-1$로 나누어떨어지고, $f(x^3+1)$을 $x^2-1$로 나누었을 때의 나머지는 $5x+7$이다. $f(3)$의 값은? [3.5점]",
    "choices": [
      "$40$",
      "$44$",
      "$48$",
      "$52$",
      "$56$"
    ],
    "answer": "⑤",
    "solution": "삼차다항식 $f(x)$가 $x^2-1$로 나누어떨어지므로 일차식 $ax+b$에 대하여\n$$f(x)=(x^2-1)(ax+b)$$\n로 놓을 수 있다. 또 $f(x^3+1)=(x^2-1)Q(x)+5x+7$의 양변에 $x=1$, $x=-1$을 각각 대입하면\n$$f(2)=12,\\quad f(0)=2$$\n이다. $f(0)=-b=2$에서 $b=-2$이고, $f(2)=3(2a-2)=12$에서 $2a-2=4$, 즉 $a=3$이다.\n따라서 $f(x)=(x^2-1)(3x-2)$이므로 $f(3)=(9-1)(9-2)=8\\times 7=56$이다.",
    "questionPlan": {
      "reason": "인수정리와 합성식 나머지정리 결합 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "수치대입만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인수정리로 삼차식의 형태를 먼저 잡은 뒤 합성 다항식 조건에 $x=\\pm 1$을 대입해 미정계수를 구하는 문항이다.",
    "primaryMethod": "$f(x)=(x^2-1)(ax+b)$로 두고 $f(x^3+1)$ 나머지 조건에서 $f(2)=12$, $f(0)=2$를 추출한다.",
    "decisiveStep": "$f(0)=-b=2$와 $f(2)=3(2a-2)=12$에서 $a=3, b=-2$를 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_DIVISIBLE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-010",
    "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
    "templateKey": null
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 3.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-SUBSTITUTION_SYSTEM",
    "conceptClusterKey": "H15-SA-07-SUBSTITUTION_SYSTEM",
    "category": "여러 가지 방정식 > 부정방정식",
    "tags": [
      "부정방정식",
      "자연수 조건"
    ],
    "content": "$xyz=288$이고 $\\dfrac{1}{x}+\\dfrac{1}{z}=\\dfrac{2}{y}$를 만족시키는 세 자연수 $x$, $y$, $z$에 대하여 $x+y+z$의 값은? (단, $x>y>z$) [3.1점]",
    "choices": [
      "$18$",
      "$20$",
      "$22$",
      "$24$",
      "$26$"
    ],
    "answer": "③",
    "solution": "$\\dfrac{1}{x}+\\dfrac{1}{z}=\\dfrac{2}{y}$의 양변에 $xyz$를 곱하면 $y(x+z)=2xz$이다.\n또 $xyz=288$에서 $xz=\\dfrac{288}{y}$이므로 이를 대입하면\n$$y(x+z)=\\dfrac{576}{y} \\implies y^2(x+z)=576=2^6\\times 3^2$$\n이다. 여기서 $y^2$은 $576$의 약수인 제곱수이다. $x\\ne z$에서 $(x+z)^2>4xz$이므로 $y^2=\\dfrac{4x^2z^2}{(x+z)^2}<xz$이다. 따라서 $y^3 < xyz = 288 < 7^3$에서 $y\\le 6$이다.\n$y\\in\\{1, 2, 3, 4, 6\\}$ 중 $x+z$가 자연수이고 $x+z>2z$를 만족하는 경우를 확인하면:\n· $y=6$일 때: $xz=48$, $x+z=16$. 두 근이 $x, z$인 이차방정식 $t^2-16t+48=(t-4)(t-12)=0$에서 $x=12, z=4$ ($12>6>4$ 성립).\n· $y=4$일 때: $xz=72$, $x+z=36$, $t^2-36t+72=0$의 근은 정수가 아니다.\n· $y=3$일 때: $xz=96$, $x+z=64$, $t^2-64t+96=0$의 근은 정수가 아니다.\n· $y=2$일 때: $xz=144$, $x+z=144$, 근이 정수가 아니다.\n· $y=1$일 때: $x>y>z$인 자연수 $z$가 존재하지 않는다.\n따라서 유일한 해는 $(x, y, z)=(12, 6, 4)$이므로 $x+y+z=12+6+4=22$이다.",
    "questionPlan": {
      "reason": "자연수 조건의 부정방정식 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "약수 제곱수 분류와 이차방정식 정수근 판별로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "조화평균 관계식과 세 자연수의 곱 조건을 결합해 $y^2\\mid 576$ 범위로 후보를 좁혀 유일해를 찾는 고난도 부정방정식 문항이다.",
    "primaryMethod": "$y^2(x+z)=576$과 $y^3<288$에서 $y$의 후보를 $6$ 이하 약수로 좁힌 뒤 $xz$와 $x+z$의 정수근 존재를 판별한다.",
    "decisiveStep": "$y=6$일 때 $x+z=16, xz=48$에서 유일한 자연수 해 $(12, 6, 4)$를 찾는다.",
    "crossConceptKeys": [
      "CC_NUMBER_THEORY"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER",
      "COND_ORDER_RELATION"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-042",
    "problemTypeKey": "PT_H1_SYSTEM_EQUATION",
    "templateKey": "TPL_H1_SYSTEM_BRANCH_COMMON_ROOT"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-HIGHER_EQUATION",
    "conceptClusterKey": "H15-SA-07-HIGHER_EQUATION",
    "category": "여러 가지 방정식 > 삼차방정식의 근과 계수의 관계",
    "tags": [
      "삼차방정식",
      "근과 계수의 관계"
    ],
    "content": "삼차다항식 $P(x)=x^3-4x^2+2x+1$을 복소수의 범위에서 인수분해하면 $(x-p)(x-q)(x-r)$일 때, $\\dfrac{1}{p+q}+\\dfrac{1}{q+r}+\\dfrac{1}{r+p}$의 값은? [3.9점]",
    "choices": [
      "$2$",
      "$\\dfrac{3}{2}$",
      "$1$",
      "$\\dfrac{1}{2}$",
      "$0$"
    ],
    "answer": "①",
    "solution": "삼차방정식 $P(x)=x^3-4x^2+2x+1=0$의 세 근이 $p, q, r$이므로 근과 계수의 관계에 의해\n$$p+q+r=4,\\quad pq+qr+rp=2,\\quad pqr=-1$$\n이다. 따라서 $p+q=4-r$, $q+r=4-p$, $r+p=4-q$이므로 구하는 식을 통분하면\n$$\\dfrac{1}{4-r}+\\dfrac{1}{4-p}+\\dfrac{1}{4-q}=\\dfrac{(4-p)(4-q)+(4-q)(4-r)+(4-r)(4-p)}{(4-p)(4-q)(4-r)}$$\n분모는 $P(4)=4^3-4\\cdot 4^2+2\\cdot 4+1=9$이고, 분자는 전개하여 정리하면\n$$48-8(p+q+r)+(pq+qr+rp)=48-8\\times 4+2=18$$\n이다. 따라서 구하는 식의 값은 $\\dfrac{18}{9}=2$이다.",
    "questionPlan": {
      "reason": "삼차방정식 근과 계수의 관계 대칭식 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "통분 후 $P(4)$ 대입으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 근의 합을 $4-r$ 꼴로 치환해 분모를 $P(4)$로 한 번에 계산하는 대칭식 응용 고난도 문항이다.",
    "primaryMethod": "$p+q=4-r$ 등으로 바꾼 뒤 통분하여 분모를 $P(4)=9$로, 분자를 기본대칭식으로 계산한다.",
    "decisiveStep": "분모 $(4-p)(4-q)(4-r)=P(4)=9$와 분자 $18$을 얻어 $\\frac{18}{9}=2$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-039",
    "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
    "templateKey": "TPL_H1_HIGHER_FACTOR_ROOT"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 5.0,
    "questionType": "서술형",
    "layoutTag": "default",
    "wide": false,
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
      "수치대입법"
    ],
    "content": "다음 등식이 $x$에 대한 항등식이 되도록 세 상수 $a$, $b$, $c$의 값을 구하고, 그 과정을 서술하시오. [5점]<br><br>$$3x^2-5x+4=a(x-2)(x+1)+b(x-2)+c$$",
    "choices": [],
    "answer": "$a=3$, $b=-2$, $c=6$",
    "solution": "주어진 등식은 $x$에 대한 항등식이므로 양변에 적당한 수를 대입하거나 계수를 비교한다.\n양변에 $x=2$를 대입하면 $12-10+4=c$이므로 $c=6$이다.\n양변에 $x=-1$을 대입하면 $3+5+4=-3b+6$이므로 $-3b=6$, 즉 $b=-2$이다.\n마지막으로 양변의 $x^2$의 계수를 비교하면 $a=3$이다.\n따라서 $a=3$, $b=-2$, $c=6$이다.",
    "questionPlan": {
      "reason": "이차 항등식 미정계수 결정 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "수치대입법과 계수비교법 서술로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "수치대입법으로 $c, b$를 차례로 구하고 최고차항 계수 비교로 $a$를 확정하는 기초 서술형이다.",
    "primaryMethod": "$x=2$와 $x=-1$을 대입해 $c, b$를 구하고 $x^2$의 계수를 비교해 $a$를 구한다.",
    "decisiveStep": "$x=2 \\implies c=6$, $x=-1 \\implies b=-2$, $x^2$ 계수 $\\implies a=3$을 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-007",
    "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
    "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 5.0,
    "questionType": "서술형",
    "layoutTag": "default",
    "wide": false,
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
      "거듭제곱식 나눗셈"
    ],
    "content": "삼차다항식 $f(x)$가 다음 조건을 만족시킨다.<br><br>(가) $f(3)=4$<br>(나) $f(x)$를 $(x-3)^2$으로 나누었을 때의 몫과 나머지가 같다.<br><br>$f(x)$를 $(x-3)^3$으로 나누었을 때의 나머지를 $R(x)$라 하자. $R(0)=R(4)$일 때, $R(x)$를 구하고 그 과정을 서술하시오. [5점]",
    "choices": [],
    "answer": "$R(x)=4x^2-16x+16$",
    "solution": "삼차다항식 $f(x)$를 이차식 $(x-3)^2$으로 나누었으므로 몫과 나머지는 모두 일차 이하의 다항식이다.\n조건 (나)에 의해 몫과 나머지를 $ax+b$라 두면\n$$f(x)=(x-3)^2(ax+b)+ax+b$$\n이다. 조건 (가)에서 $f(3)=3a+b=4$이므로 $b=4-3a$이다.\n이를 대입하면 $ax+b=a(x-3)+4$이므로\n$$f(x)=(x-3)^2\\{a(x-3)+4\\}+ax+b=a(x-3)^3+4(x-3)^2+ax+b$$\n이다. 여기서 $4(x-3)^2+ax+b$는 이차식이므로 $(x-3)^3$으로 나눈 나머지 $R(x)$와 같다.\n즉 $R(x)=4(x-3)^2+ax+4-3a$이고, $R(0)=R(4)$에서\n$$36+4-3a=4+4a+4-3a \\implies 40-3a=8+a \\implies 4a=32 \\implies a=8$$\n이다. 따라서 $b=4-24=-20$이므로\n$$R(x)=4(x-3)^2+8x-20=4x^2-16x+16$$",
    "questionPlan": {
      "reason": "거듭제곱식 나눗셈의 나머지 구조 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "항등식 전개와 대칭 조건 대입으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차식 제수의 몫과 나머지가 같다는 조건을 $(x-3)^3$의 나눗셈 꼴로 재구성하는 대표 서술형이다.",
    "primaryMethod": "$f(x)=(x-3)^2(ax+b)+ax+b$에 $3a+b=4$를 대입해 $a(x-3)^3$ 항을 분리하고 $R(0)=R(4)$로 $a$를 정한다.",
    "decisiveStep": "$R(x)=4(x-3)^2+ax+b$를 분리한 뒤 $R(0)=R(4)$에서 $a=8$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_EQUAL_VALUES"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-010",
    "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
    "templateKey": null
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 4.0,
    "questionType": "서술형",
    "layoutTag": "default",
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
      "절댓값 그래프",
      "직선",
      "교점의 개수"
    ],
    "content": "함수 $f(x)=|x^2-4x-5|$의 그래프와 직선 $y=2x+k$가 서로 다른 세 점에서 만나도록 하는 모든 실수 $k$의 값의 합을 구하고, 그 과정을 서술하시오. [4점]",
    "choices": [],
    "answer": "$8$",
    "solution": "$x^2-4x-5=(x+1)(x-5)$이므로 $y=f(x)$의 그래프는 $-1<x<5$ 구간에서 $y=-x^2+4x+5$, 그 외의 구간에서 $y=x^2-4x-5$이다.\n직선 $y=2x+k$의 기울기가 $2>0$이므로 서로 다른 세 점에서 만나는 경우는 다음 두 가지뿐이다.\n(ⅰ) 직선이 점 $(-1,\\;0)$을 지날 때: $0=-2+k$에서 $k=2$이다. 이때 $x^2-4x-5=2x+2$에서 $x=-1, 7$이고, $-x^2+4x+5=2x+2$에서 $x=3\\in(-1,5)$이므로 서로 다른 세 점 $(-1,0)$, $(3,8)$, $(7,16)$에서 만난다.\n(ⅱ) 직선이 구간 $-1<x<5$의 포물선 $y=-x^2+4x+5$에 접할 때: $-x^2+4x+5=2x+k$, 즉 $x^2-2x+(k-5)=0$의 판별식 $D/4=1-(k-5)=0$에서 $k=6$이다. 이때 접점 $x=1\\in(-1,5)$과 바깥쪽 두 교점 $x=3\\pm 2\\sqrt{5}$을 포함해 서로 다른 세 점에서 만난다.\n(참고로 점 $(5,\\;0)$을 지나는 $k=-10$일 때는 교점이 $(5,\\;0)$ 한 개뿐이다.)\n따라서 구하는 모든 실수 $k$의 값의 합은 $2+6=8$이다.",
    "questionPlan": {
      "reason": "절댓값 이차함수와 직선의 교점 개수 조건 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "경계점 통과와 접선 판별식 서술로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "접힌 이차함수 그래프와 양의 기울기 직선이 세 점에서 만나는 두 경계($(-1,0)$ 통과, 위로 볼록 구간 접선)를 찾아야 하는 서술형이다.",
    "primaryMethod": "기울기 $2$인 직선이 $(-1,0)$을 지날 때($k=2$)와 $-x^2+4x+5$에 접할 때($k=6$)의 두 경우로 나누어 판별한다.",
    "decisiveStep": "$k=2$와 $k=6$에서만 교점이 $3$개임을 확인하고 $2+6=8$을 구한다.",
    "crossConceptKeys": [
      "CC_ABSOLUTE_VALUE"
    ],
    "conditionKeys": [
      "COND_THREE_INTERSECTIONS"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-035",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 6.0,
    "questionType": "서술형",
    "layoutTag": "default",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": "H15-SA-02-REMAINDER_FACTOR",
    "category": "나머지정리와 인수분해 > 다항식의 나눗셈과 복소수",
    "tags": [
      "다항식의 나눗셈",
      "복소수"
    ],
    "content": "$x^2$의 계수가 $a$인 이차다항식 $f(x)$를 $x+1$로 나누었을 때의 몫이 $Q_1(x)$, 나머지가 $a$이고, $x^2$의 계수가 $b$인 이차다항식 $g(x)$를 $x+2$로 나누었을 때의 몫이 $Q_2(x)$, 나머지가 $b$이다. $x^2=-1$의 한 근 $w$에 대하여 $Q_1(w^3+2w^2+w)=3$, $Q_2(w^3+w^2+w)=3$일 때, $xf(x)+xg(x)$를 $x^2+3x+2$로 나누었을 때의 몫과 나머지를 구하고, 그 과정을 서술하시오. [6점]",
    "choices": [],
    "answer": "몫: $(a+b)x+6$, 나머지: $(a+b-9)x-12$",
    "solution": "$w^2=-1$이므로 $w^3=-w$이다. 따라서\n$$w^3+2w^2+w=-w-2+w=-2,\\quad w^3+w^2+w=-w-1+w=-1$$\n이므로 $Q_1(-2)=3$, $Q_2(-1)=3$이다.\n$f(x)$와 $g(x)$의 $x^2$의 계수가 각각 $a, b$이므로 일차식 $Q_1(x), Q_2(x)$의 $x$의 계수도 각각 $a, b$이다.\n따라서 $Q_1(x)=a(x+2)+3$, $Q_2(x)=b(x+1)+3$이고 이를 대입하면\n$$f(x)=(x+1)\\{a(x+2)+3\\}+a=a(x+1)(x+2)+3(x+1)+a$$\n$$g(x)=(x+2)\\{b(x+1)+3\\}+b=b(x+1)(x+2)+3(x+2)+b$$\n이다. $x^2+3x+2=(x+1)(x+2)$이므로 $xf(x)+xg(x)$를 전개해 정리하면\n$$xf(x)+xg(x)=(a+b)x(x^2+3x+2)+6x^2+(a+b+9)x$$\n이다. 여기서 $6x^2+(a+b+9)x=6(x^2+3x+2)+(a+b-9)x-12$이므로\n$$xf(x)+xg(x)=\\{(a+b)x+6\\}(x^2+3x+2)+(a+b-9)x-12$$\n이다. 그러므로 몫은 $(a+b)x+6$, 나머지는 $(a+b-9)x-12$이다.",
    "questionPlan": {
      "reason": "복소수 차수 축소와 다항식 나눗셈 항등식 결합 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "대입값 실수화 후 항등식 변형으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$w^2=-1$ 조건으로 몫의 대입값을 정수로 환원한 뒤 두 이차다항식을 구성해 $(x+1)(x+2)$로 나눈 몫과 나머지를 구하는 복합 서술형이다.",
    "primaryMethod": "$w^3+2w^2+w=-2$, $w^3+w^2+w=-1$을 구해 $Q_1(x), Q_2(x)$를 결정하고 $xf(x)+xg(x)$를 $x^2+3x+2$로 묶는다.",
    "decisiveStep": "$6x^2+(a+b+9)x=6(x^2+3x+2)+(a+b-9)x-12$로 몫의 상수항 $6$과 나머지를 분리한다.",
    "crossConceptKeys": [
      "CC_COMPLEX_NUMBERS"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-010",
    "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
    "templateKey": null
  }
];
