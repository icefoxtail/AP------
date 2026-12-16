window.examTitle = "20_순천여고_1학기_중간_고1_유사3";
window.examDisplayTitle = "2020 순천여고 1학기 중간고사 고1 수학 유사3";
window.examMeta = {
  "stem": "20_순천여고_1학기_중간_고1_유사3",
  "sourceArchiveFile": "original/high/h1/1mid/20_순천여고_1학기_중간_고1_기출.js",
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
    1,
    5,
    5,
    4,
    1,
    5,
    2,
    2,
    5,
    4,
    1,
    3,
    4,
    4,
    3,
    3,
    1,
    3,
    2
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
      "다항식의 연산",
      "연립식"
    ],
    "content": "두 다항식 $A$, $B$에 대하여 $A-B=x^2-3x+2$, $A+2B=4x^2+3x-4$일 때, $A+3B$를 계산하면? [3.6점]",
    "choices": [
      "$5x^2+3x-6$",
      "$5x^2+5x-6$",
      "$5x^2-5x-6$",
      "$3x^2+5x-6$",
      "$5x^2+5x+6$"
    ],
    "answer": "②",
    "solution": "$(A+2B)-(A-B)=3B=(4x^2+3x-4)-(x^2-3x+2)=3x^2+6x-6$이므로 $B=x^2+2x-2$이다.\n따라서 $A=(x^2-3x+2)+(x^2+2x-2)=2x^2-x$이다.\n그러므로 $A+3B=(2x^2-x)+3(x^2+2x-2)=5x^2+5x-6$이다.",
    "questionPlan": {
      "reason": "다항식의 덧셈과 뺄셈 연립 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "동류항 정리만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 다항식의 차와 선형결합으로부터 $A$, $B$를 각각 구해 $A+3B$를 계산하는 기초 문항이다.",
    "primaryMethod": "$(A+2B)-(A-B)=3B$로 $B=x^2+2x-2$와 $A=2x^2-x$를 구해 $A+3B$를 계산한다.",
    "decisiveStep": "$A+3B=(2x^2-x)+3(x^2+2x-2)=5x^2+5x-6$을 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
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
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_BASIC",
    "conceptClusterKey": "H15-SA-04-COMPLEX_BASIC",
    "category": "복소수와 이차방정식 > 복소수가 서로 같을 조건",
    "tags": [
      "복소수 상등",
      "켤레복소수"
    ],
    "content": "두 실수 $a$, $b$와 복소수 $z=a+bi$에 대하여 $(2-i)z+(1+i)\\overline{z}=13+2i$가 성립할 때, $ab$의 값은? (단, $i=\\sqrt{-1}$이고 $\\overline{z}$는 $z$의 켤레복소수이다.) [3.6점]",
    "choices": [
      "$6$",
      "$8$",
      "$10$",
      "$12$",
      "$14$"
    ],
    "answer": "①",
    "solution": "$z=a+bi$, $\\overline{z}=a-bi$를 대입하면\n$(2-i)(a+bi)+(1+i)(a-bi)=(2a+b)+(-a+2b)i+(a+b)+(a-b)i=(3a+2b)+bi=13+2i$이다.\n$a$, $b$가 실수이므로 $b=2$, $3a+2b=13$에서 $3a+4=13$, 즉 $a=3$이다.\n따라서 $ab=3\\times 2=6$이다.",
    "questionPlan": {
      "reason": "복소수 상등과 켤레복소수 기본 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "실수부분과 허수부분 비교만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복소수 $z$와 켤레복소수 $\\overline{z}$를 $a\\pm bi$로 대입해 정리한 뒤 복소수 상등으로 $a, b$를 구하는 문항이다.",
    "primaryMethod": "$(2-i)(a+bi)+(1+i)(a-bi)=(3a+2b)+bi=13+2i$에서 $b=2, a=3$을 구한다.",
    "decisiveStep": "$ab=3\\times 2=6$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-022",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION"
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
    "standardUnitKey": "H15-SA-01",
    "subUnitKey": "H15-SA-01-POLYNOMIAL_DIVISION",
    "conceptClusterKey": "H15-SA-01-POLYNOMIAL_DIVISION",
    "category": "다항식의 연산 > 다항식의 나눗셈 변형",
    "tags": [
      "다항식의 나눗셈",
      "항등식"
    ],
    "content": "다항식 $P(x)$를 $3x-1$로 나누었을 때의 몫이 $Q(x)$, 나머지가 $R$일 때, 다항식 $(x+1)P(x)$를 $x-\\dfrac{1}{3}$로 나누었을 때의 몫과 나머지를 바르게 나타낸 것은? [3.6점]",
    "choices": [
      "몫: $3(x+1)Q(x)$, 나머지: $\\dfrac{4}{3}R$",
      "몫: $(x+1)Q(x)+R$, 나머지: $\\dfrac{4}{3}R$",
      "몫: $3(x+1)Q(x)+R$, 나머지: $R$",
      "몫: $\\dfrac{1}{3}(x+1)Q(x)+R$, 나머지: $\\dfrac{4}{3}R$",
      "몫: $3(x+1)Q(x)+R$, 나머지: $\\dfrac{4}{3}R$"
    ],
    "answer": "⑤",
    "solution": "$P(x)=(3x-1)Q(x)+R=3\\left(x-\\dfrac{1}{3}\\right)Q(x)+R$이므로\n$(x+1)P(x)=3(x+1)\\left(x-\\dfrac{1}{3}\\right)Q(x)+R(x+1)$\n$=3(x+1)\\left(x-\\dfrac{1}{3}\\right)Q(x)+R\\left(x-\\dfrac{1}{3}+\\dfrac{4}{3}\\right)$\n$=\\left(x-\\dfrac{1}{3}\\right)\\{3(x+1)Q(x)+R\\}+\\dfrac{4}{3}R$이다.\n따라서 몫은 $3(x+1)Q(x)+R$, 나머지는 $\\dfrac{4}{3}R$이다.",
    "questionPlan": {
      "reason": "다항식의 나눗셈 항등식 변형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "식 변형만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "나누는 식이 $3x-1$에서 $x-\\frac{1}{3}$로 바뀌고 피제식에 $(x+1)$이 곱해진 경우의 몫과 상수 나머지를 정확히 분리하는 문항이다.",
    "primaryMethod": "$P(x)=3(x-\\frac{1}{3})Q(x)+R$ 양변에 $(x+1)$을 곱한 뒤 $R(x+1)$을 $(x-\\frac{1}{3})$으로 나눈다.",
    "decisiveStep": "$R(x+1)=R(x-\\frac{1}{3})+\\frac{4}{3}R$에서 몫 $3(x+1)Q(x)+R$, 나머지 $\\frac{4}{3}R$을 얻는다.",
    "crossConceptKeys": [
      "CC_IDENTITY"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-006",
    "problemTypeKey": "PT_H1_POLY_DIVISION",
    "templateKey": "TPL_H1_POLY_DIVISION_EXECUTION"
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
      "근과 계수의 관계",
      "대칭식"
    ],
    "content": "이차방정식 $x^2-3x-2=0$의 두 근을 $\\alpha$, $\\beta$라 할 때, $\\dfrac{\\alpha+1}{\\beta}+\\dfrac{\\beta+1}{\\alpha}$의 값은? [3.6점]",
    "choices": [
      "$-4$",
      "$-5$",
      "$-6$",
      "$-7$",
      "$-8$"
    ],
    "answer": "⑤",
    "solution": "근과 계수의 관계에 의해 $\\alpha+\\beta=3$, $\\alpha\\beta=-2$이다.\n따라서\n$\\dfrac{\\alpha+1}{\\beta}+\\dfrac{\\beta+1}{\\alpha}=\\dfrac{\\alpha(\\alpha+1)+\\beta(\\beta+1)}{\\alpha\\beta}=\\dfrac{(\\alpha+\\beta)^2-2\\alpha\\beta+(\\alpha+\\beta)}{\\alpha\\beta}=\\dfrac{3^2-2(-2)+3}{-2}=\\dfrac{16}{-2}=-8$이다.",
    "questionPlan": {
      "reason": "근과 계수의 관계 분수식 기본 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "통분과 대칭식 변형만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 근의 합과 곱을 통분한 분수 대칭식 $\\frac{\\alpha^2+\\beta^2+\\alpha+\\beta}{\\alpha\\beta}$에 대입해 값을 구하는 문항이다.",
    "primaryMethod": "통분 후 $\\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta$를 적용해 $\\alpha+\\beta=3, \\alpha\\beta=-2$를 대입한다.",
    "decisiveStep": "$\\frac{9+4+3}{-2}=-8$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-029",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE"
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
    "standardUnitKey": "H15-SA-03",
    "subUnitKey": "H15-SA-03-FACTORIZATION",
    "conceptClusterKey": "H15-SA-03-FACTORIZATION",
    "category": "나머지정리와 인수분해 > 치환을 이용한 인수분해",
    "tags": [
      "인수분해",
      "치환"
    ],
    "content": "다항식 $(2x+y+3)(2x+y-1)-5$가 $(2x+y+a)(2x+y+b)$로 인수분해될 때, 두 상수 $a$, $b$에 대하여 $|a-b|$의 값은? [3.6점]",
    "choices": [
      "$2$",
      "$4$",
      "$5$",
      "$6$",
      "$8$"
    ],
    "answer": "④",
    "solution": "$2x+y=t$로 치환하면\n$(t+3)(t-1)-5=t^2+2t-8=(t+4)(t-2)$이다.\n따라서 $(2x+y+4)(2x+y-2)$이므로 $\\{a, b\\}=\\{4, -2\\}$이고 $|a-b|=|4-(-2)|=6$이다.",
    "questionPlan": {
      "reason": "공통부분 치환 인수분해 기본 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "치환과 이차식 인수분해로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공통부분 $2x+y$를 치환해 전개 후 재인수분해하여 두 상수의 차 $|a-b|$를 구하는 문항이다.",
    "primaryMethod": "$2x+y=t$로 치환해 $(t+3)(t-1)-5=t^2+2t-8=(t+4)(t-2)$로 인수분해한다.",
    "decisiveStep": "$\\{a, b\\}=\\{4, -2\\}$에서 $|a-b|=6$을 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-017",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_STANDARD"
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
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "category": "이차방정식과 이차함수 > 제한된 범위에서 이차함수의 최대·최소",
    "tags": [
      "이차함수의 최대최소",
      "제한된 범위"
    ],
    "content": "$-1\\le x\\le 4$에서 이차함수 $f(x)=x^2-2x+k$의 최댓값이 $11$일 때, 이 범위에서 $f(x)$의 최솟값은? (단, $k$는 상수이다.) [3.8점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "①",
    "solution": "$f(x)=x^2-2x+k=(x-1)^2+k-1$이다.\n축 $x=1$이 범위 $-1\\le x\\le 4$에 포함되고 아래로 볼록하므로\n최댓값은 축에서 가장 먼 $x=4$일 때 $f(4)=9+k-1=k+8=11$, 즉 $k=3$이다.\n따라서 최솟값은 $x=1$일 때 $f(1)=k-1=3-1=2$이다.",
    "questionPlan": {
      "reason": "제한된 범위의 이차함수 최대·최소 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "완전제곱식 변형만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "아래로 볼록한 이차함수의 제한 범위 내 최댓값으로부터 미정계수 $k$를 정한 뒤 꼭짓점에서 최솟값을 구하는 문항이다.",
    "primaryMethod": "$f(x)=(x-1)^2+k-1$에서 최댓값 $f(4)=k+8=11$로 $k=3$을 구한다.",
    "decisiveStep": "꼭짓점 $x=1$에서 최솟값 $f(1)=k-1=2$를 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_BOUNDED_DOMAIN"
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
    "points": 3.8,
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
    "category": "복소수와 이차방정식 > 복소수의 거듭제곱",
    "tags": [
      "복소수",
      "거듭제곱의 주기성"
    ],
    "content": "$(1+i)^n-(1-i)^n=0$을 만족시키는 $100$ 이하의 자연수 $n$의 개수는? (단, $i=\\sqrt{-1}$이다.) [3.8점]",
    "choices": [
      "$12$",
      "$15$",
      "$20$",
      "$24$",
      "$25$"
    ],
    "answer": "⑤",
    "solution": "$(1-i)^n\\ne 0$이므로 양변을 $(1-i)^n$으로 나누면 $\\left(\\dfrac{1+i}{1-i}\\right)^n=1$이다.\n$\\dfrac{1+i}{1-i}=\\dfrac{(1+i)^2}{1^2-i^2}=\\dfrac{2i}{2}=i$이므로 $i^n=1$이다.\n따라서 $n$은 $4$의 배수여야 하므로 $100$ 이하의 자연수 $n$은 $4, 8, 12, \\dots, 100$의 $25$개이다.",
    "questionPlan": {
      "reason": "복소수 거듭제곱 주기성 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "나눗셈과 4주기 판별만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$(1+i)^n=(1-i)^n$을 $\\left(\\frac{1+i}{1-i}\\right)^n=1$, 즉 $i^n=1$로 변환하여 $4$의 배수의 개수를 세는 문항이다.",
    "primaryMethod": "양변을 $(1-i)^n$으로 나누어 $i^n=1$을 도출한다.",
    "decisiveStep": "$n$이 $4$의 배수이므로 $100$ 이하에서 $25$개임을 구한다.",
    "crossConceptKeys": [],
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
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "이차방정식과 이차함수 > 이차함수와 직선의 접선",
    "tags": [
      "이차함수",
      "직선",
      "수직"
    ],
    "content": "이차함수 $y=x^2-4x+7$의 그래프에 접하고 직선 $x+2y-3=0$에 수직인 직선의 $y$절편은? [3.8점]",
    "choices": [
      "$-4$",
      "$-2$",
      "$0$",
      "$2$",
      "$4$"
    ],
    "answer": "②",
    "solution": "직선 $x+2y-3=0$, 즉 $y=-\\dfrac{1}{2}x+\\dfrac{3}{2}$의 기울기가 $-\\dfrac{1}{2}$이므로 이에 수직인 직선의 기울기는 $2$이다.\n구하는 직선의 방정식을 $y=2x+k$라 하면 이차함수 $y=x^2-4x+7$과 접하므로\n방정식 $x^2-4x+7=2x+k$, 즉 $x^2-6x+7-k=0$의 판별식 $D$에 대하여\n$\\dfrac{D}{4}=(-3)^2-(7-k)=2+k=0$이다.\n따라서 $k=-2$이므로 구하는 $y$절편은 $-2$이다.",
    "questionPlan": {
      "reason": "수직 직선 조건과 이차함수 접선 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "기울기 결정과 판별식 $D=0$으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일반형 직선 $x+2y-3=0$에 수직인 기울기 $2$를 먼저 구한 뒤 이차함수와 접하는 $y$절편을 판별식으로 구하는 문항이다.",
    "primaryMethod": "수직 조건으로 직선 $y=2x+k$를 세우고 $x^2-6x+7-k=0$의 $D/4=0$을 푼다.",
    "decisiveStep": "$2+k=0$에서 $y$절편 $k=-2$를 얻는다.",
    "crossConceptKeys": [
      "CC_LINE_PERPENDICULAR"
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
    "points": 4,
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
    "category": "나머지정리와 인수분해 > 나머지정리 응용",
    "tags": [
      "나머지정리",
      "이차식으로 나눈 나머지"
    ],
    "content": "다항식 $P(x)$를 $x-1$로 나누었을 때의 나머지가 $3$이고, $x+3$으로 나누었을 때의 나머지가 $-5$이다. 다항식 $xP(x)-2$를 $(x-1)(x+3)$으로 나누었을 때의 나머지를 $R(x)$라 할 때, $R(2)$의 값은? [4점]",
    "choices": [
      "$-4$",
      "$-2$",
      "$0$",
      "$2$",
      "$4$"
    ],
    "answer": "②",
    "solution": "나머지정리에 의해 $P(1)=3$, $P(-3)=-5$이다.\n$xP(x)-2=(x-1)(x+3)Q(x)+ax+b$ ($a$, $b$는 상수)라 하면\n$x=1$을 대입하여 $1\\cdot P(1)-2=a+b$, 즉 $a+b=1$,\n$x=-3$을 대입하여 $(-3)P(-3)-2=-3a+b$, 즉 $-3a+b=13$이다.\n두 식을 연립하면 $4a=-12$에서 $a=-3$, $b=4$이므로 $R(x)=-3x+4$이다.\n따라서 $R(2)=-3(2)+4=-2$이다.",
    "questionPlan": {
      "reason": "변형된 다항식의 이차식 나눗셈 나머지정리 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "수치대입과 연립으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차식이 곱해진 $xP(x)-2$를 이차식 $(x-1)(x+3)$으로 나눈 나머지 $R(x)$를 구해 $R(2)$를 계산하는 문항이다.",
    "primaryMethod": "$P(1)=3, P(-3)=-5$를 $xP(x)-2=(x-1)(x+3)Q(x)+ax+b$에 대입해 연립한다.",
    "decisiveStep": "$R(x)=-3x+4$를 얻어 $R(2)=-2$를 계산한다.",
    "crossConceptKeys": [
      "CC_LINEAR_SYSTEM"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-010",
    "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
    "templateKey": null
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
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_ROOT",
    "conceptClusterKey": "H15-SA-04-COMPLEX_ROOT",
    "category": "복소수와 이차방정식 > 음수의 제곱근 성질",
    "tags": [
      "음수의 제곱근",
      "절댓값"
    ],
    "content": "$0$이 아닌 두 실수 $a$, $b$가 $\\sqrt{a}\\sqrt{b}=-\\sqrt{ab}$를 만족시킬 때, $\\sqrt{(a+b)^2}+|a|-2\\sqrt{b^2}$을 간단히 하면? [4점]",
    "choices": [
      "$2a-b$",
      "$b$",
      "$-3b$",
      "$2a+b$",
      "$-2a+b$"
    ],
    "answer": "⑤",
    "solution": "$0$이 아닌 두 실수 $a$, $b$에 대하여 $\\sqrt{a}\\sqrt{b}=-\\sqrt{ab}$가 성립하므로 $a<0$, $b<0$이다.\n따라서 $a+b<0$이므로\n$\\sqrt{(a+b)^2}=|a+b|=-(a+b)$,\n$|a|=-a$,\n$\\sqrt{b^2}=|b|=-b$이다.\n그러므로 $\\sqrt{(a+b)^2}+|a|-2\\sqrt{b^2}=-(a+b)+(-a)-2(-b)=-2a+b$이다.",
    "questionPlan": {
      "reason": "음수의 제곱근 부호 판별과 근호·절댓값 식 정리 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "부호 판정만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\sqrt{a}\\sqrt{b}=-\\sqrt{ab}$에서 $a<0, b<0$을 도출하고 이를 바탕으로 제곱근과 절댓값 식을 간단히 하는 문항이다.",
    "primaryMethod": "$a<0, b<0$을 판별해 $\\sqrt{(a+b)^2}=-(a+b), |a|=-a, \\sqrt{b^2}=-b$로 정리한다.",
    "decisiveStep": "$-(a+b)-a+2b=-2a+b$를 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NEGATIVE_SQRT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-031",
    "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
    "templateKey": "TPL_H1_COMPLEX_CONJUGATE_ROOT_EQUATION"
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
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "이차방정식과 이차함수 > 이차함수의 표준형과 최대·최소",
    "tags": [
      "이차함수",
      "최솟값"
    ],
    "content": "이차함수 $y=3x^2+ax+b$의 그래프가 점 $(-1, 5)$를 지나고, $x=1$일 때 최솟값 $M$을 가진다. 이때 $a+b+M$의 값은? (단, $a$, $b$는 상수이다.) [4점]",
    "choices": [
      "$-23$",
      "$-21$",
      "$-19$",
      "$-17$",
      "$-15$"
    ],
    "answer": "④",
    "solution": "$x=1$일 때 최솟값 $M$을 가지고 $x^2$의 계수가 $3$이므로\n$y=3(x-1)^2+M=3x^2-6x+3+M$이다.\n이 그래프가 점 $(-1, 5)$를 지나므로 $5=3(-1-1)^2+M=12+M$, 즉 $M=-7$이다.\n따라서 $a=-6$, $b=3+M=-4$이므로\n$a+b+M=-6+(-4)+(-7)=-17$이다.",
    "questionPlan": {
      "reason": "꼭짓점과 지나는 한 점으로 이차함수 식 결정 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "표준형 작성과 대입만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "최솟값 $M$의 위치 $x=1$로 표준형을 세운 뒤 지나는 점 $(-1, 5)$를 대입해 $a, b, M$을 모두 구하는 문항이다.",
    "primaryMethod": "$y=3(x-1)^2+M$에 $(-1, 5)$를 대입해 $M=-7$을 구한 뒤 전개해 $a, b$를 찾는다.",
    "decisiveStep": "$a=-6, b=-4, M=-7$을 더해 $-17$을 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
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
    "points": 4,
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
    "category": "이차방정식과 이차함수 > 이차함수와 직선의 교점과 켤레근",
    "tags": [
      "이차함수",
      "켤레근",
      "선분의 길이"
    ],
    "content": "유리수 $a$, $b$에 대하여 이차함수 $y=x^2+ax+b$의 그래프와 직선 $y=-2x+3$이 서로 다른 두 점 $P$, $Q$에서 만난다. 점 $P$의 $x$좌표가 $2-\\sqrt{3}$일 때, $\\overline{PQ}^2$의 값은? [4점]",
    "choices": [
      "$60$",
      "$56$",
      "$52$",
      "$48$",
      "$44$"
    ],
    "answer": "①",
    "solution": "방정식 $x^2+ax+b=-2x+3$, 즉 $x^2+(a+2)x+(b-3)=0$은 계수가 모두 유리수이므로 한 근이 $2-\\sqrt{3}$이면 다른 한 근, 즉 점 $Q$의 $x$좌표는 $2+\\sqrt{3}$이다.\n두 점 $P$, $Q$는 직선 $y=-2x+3$ 위의 점이므로\n$x$좌표의 차는 $(2+\\sqrt{3})-(2-\\sqrt{3})=2\\sqrt{3}$이고,\n$y$좌표의 차의 절댓값은 $|-2\\cdot 2\\sqrt{3}|=4\\sqrt{3}$이다.\n따라서 $\\overline{PQ}^2=(2\\sqrt{3})^2+(4\\sqrt{3})^2=12+48=60$이다.",
    "questionPlan": {
      "reason": "유리계수 켤레근과 두 점 사이의 거리 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "켤레근과 피타고라스 정리로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "유리수 계수 방정식의 켤레근 성질로 다른 교점의 $x$좌표 $2+\\sqrt{3}$을 구한 뒤 직선의 기울기를 이용해 $\\overline{PQ}^2$을 구하는 문항이다.",
    "primaryMethod": "다른 한 근이 $2+\\sqrt{3}$임을 이용해 $x$좌표 차 $2\\sqrt{3}$과 직선 기울기 $-2$로 $y$좌표 차를 구한다.",
    "decisiveStep": "$(2\\sqrt{3})^2+(4\\sqrt{3})^2=60$을 계산한다.",
    "crossConceptKeys": [
      "CC_DISTANCE_FORMULA"
    ],
    "conditionKeys": [
      "COND_RATIONAL_COEFF"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-035",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY"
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
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-HIGHER_EQUATION",
    "conceptClusterKey": "H15-SA-07-HIGHER_EQUATION",
    "category": "여러 가지 방정식 > 삼차방정식의 허근",
    "tags": [
      "삼차방정식",
      "허근",
      "근과 계수의 관계"
    ],
    "content": "삼차방정식 $x^3-x^2+2=0$의 두 허근을 $\\alpha$, $\\beta$라 할 때, $\\dfrac{\\alpha^2}{\\beta}+\\dfrac{\\beta^2}{\\alpha}$의 값은? [4점]",
    "choices": [
      "$-6$",
      "$-4$",
      "$-2$",
      "$2$",
      "$4$"
    ],
    "answer": "③",
    "solution": "$P(x)=x^3-x^2+2$라 하면 $P(-1)=-1-1+2=0$이므로 조립제법으로 인수분해하면\n$(x+1)(x^2-2x+2)=0$이다.\n두 허근 $\\alpha$, $\\beta$는 이차방정식 $x^2-2x+2=0$의 두 근이므로 근과 계수의 관계에 의해 $\\alpha+\\beta=2$, $\\alpha\\beta=2$이다.\n따라서 $\\alpha^3+\\beta^3=(\\alpha+\\beta)^3-3\\alpha\\beta(\\alpha+\\beta)=2^3-3(2)(2)=-4$이므로\n$\\dfrac{\\alpha^2}{\\beta}+\\dfrac{\\beta^2}{\\alpha}=\\dfrac{\\alpha^3+\\beta^3}{\\alpha\\beta}=\\dfrac{-4}{2}=-2$이다.",
    "questionPlan": {
      "reason": "삼차방정식 인수분해와 허근 대칭식 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "인수정리와 대칭식 변형만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차방정식을 인수정리로 인수분해하여 두 허근의 이차방정식 $x^2-2x+2=0$을 분리한 뒤 분수 대칭식의 값을 구하는 심화 문항이다.",
    "primaryMethod": "$x=-1$로 인수분해해 $x^2-2x+2=0$을 얻고 통분한 $\\frac{\\alpha^3+\\beta^3}{\\alpha\\beta}$를 계산한다.",
    "decisiveStep": "$\\alpha^3+\\beta^3=-4$와 $\\alpha\\beta=2$에서 $-2$를 얻는다.",
    "crossConceptKeys": [
      "CC_FACTOR_THEOREM",
      "CC_ROOT_COEFF"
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
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "이차방정식과 이차함수 > 판별식과 항등식",
    "tags": [
      "이차함수",
      "접선",
      "항등식"
    ],
    "content": "이차함수 $y=x^2+2(k-2)x+k^2+ak+b$의 그래프가 실수 $k$의 값에 관계없이 항상 직선 $y=-2x+4k$에 접할 때, 두 실수 $a$, $b$에 대하여 $a^2+b^2$의 값은? [4.2점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "④",
    "solution": "방정식 $x^2+2(k-2)x+k^2+ak+b=-2x+4k$, 즉 $x^2+2(k-1)x+k^2+(a-4)k+b=0$이 모든 실수 $k$에 대하여 중근을 가져야 하므로 판별식 $D$에 대하여\n$\\dfrac{D}{4}=(k-1)^2-\\{k^2+(a-4)k+b\\}=(2-a)k+(1-b)=0$이다.\n이 식이 모든 실수 $k$에 대하여 성립하므로 $2-a=0$, $1-b=0$, 즉 $a=2$, $b=1$이다.\n따라서 $a^2+b^2=2^2+1^2=5$이다.",
    "questionPlan": {
      "reason": "동직선 접선 조건과 항등식 결합 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "판별식과 계수 비교만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "매개변수 $k$가 포함된 이차함수와 직선이 $k$에 관계없이 항상 접할 조건을 판별식과 $k$ 항등식으로 푸는 문항이다.",
    "primaryMethod": "$x^2+2(k-1)x+k^2+(a-4)k+b=0$의 $D/4=(2-a)k+(1-b)=0$을 $k$의 항등식으로 푼다.",
    "decisiveStep": "$a=2, b=1$을 얻어 $a^2+b^2=5$를 계산한다.",
    "crossConceptKeys": [
      "CC_IDENTITY"
    ],
    "conditionKeys": [
      "COND_TANGENT",
      "COND_IDENTITY_ALL_REAL"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-036",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY"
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
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-SUBSTITUTION_SYSTEM",
    "conceptClusterKey": "H15-SA-07-SUBSTITUTION_SYSTEM",
    "category": "여러 가지 방정식 > 연립이차방정식의 실근 조건",
    "tags": [
      "연립이차방정식",
      "실근 조건"
    ],
    "content": "연립방정식 $\\begin{cases}x+y=6\\\\x^2+y^2=3k-4\\end{cases}$을 만족시키는 실수 $x$, $y$가 존재하지 않도록 하는 자연수 $k$의 개수는? [4.2점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "④",
    "solution": "$y=6-x$를 둘째 식에 대입하면\n$x^2+(6-x)^2=3k-4$, 즉 $2x^2-12x+40-3k=0$이다.\n이 이차방정식이 실근을 갖지 않아야 하므로 판별식 $D$에 대하여\n$\\dfrac{D}{4}=(-6)^2-2(40-3k)=6k-44<0$이다.\n따라서 $k<\\dfrac{22}{3}$이므로 자연수 $k$는 $1, 2, \\dots, 7$의 $7$개이다.",
    "questionPlan": {
      "reason": "연립이차방정식의 실수 해 비존재 조건 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "대입 소거와 판별식 부등식으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차식을 이차식에 대입한 방정식이 실근을 갖지 않을 판별식 조건 $D/4<0$으로 자연수 $k$의 개수를 구하는 문항이다.",
    "primaryMethod": "$y=6-x$를 대입해 얻은 $2x^2-12x+40-3k=0$의 판별식 $D/4=6k-44<0$을 푼다.",
    "decisiveStep": "$k<\\frac{22}{3}$에서 자연수 $k$가 $7$개임을 구한다.",
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_REAL_NUMBER",
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-042",
    "problemTypeKey": "PT_H1_SYSTEM_EQUATION",
    "templateKey": "TPL_H1_SYSTEM_BRANCH_COMMON_ROOT"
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
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-SYSTEM_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-SYSTEM_INEQUALITY",
    "category": "여러 가지 부등식 > 연립일차부등식의 정수해",
    "tags": [
      "연립일차부등식",
      "정수해"
    ],
    "content": "연립부등식 $3x-5\\le 4x-1<2x+a$를 만족시키는 정수 $x$가 정확히 $4$개가 되도록 하는 정수 $a$의 최댓값은? [4.2점]",
    "choices": [
      "$-3$",
      "$-2$",
      "$-1$",
      "$0$",
      "$1$"
    ],
    "answer": "③",
    "solution": "$3x-5\\le 4x-1$에서 $x\\ge -4$이고 $4x-1<2x+a$에서 $x<\\dfrac{a+1}{2}$이다.\n따라서 정수 $x$가 $-4,-3,-2,-1$의 $4$개가 되려면\n$$-1<\\dfrac{a+1}{2}\\le 0\\quad\\Longleftrightarrow\\quad -3<a\\le -1$$\n이므로 정수 $a$의 최댓값은 $-1$이다.",
    "questionPlan": {
      "reason": "정수해 개수 조건을 만족하는 연립부등식 미정계수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "수직선 경계 등호 판별만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "연립부등식 해 $4\\le x<\\frac{a+1}{2}$에 정수 $4, 5, 6, 7$만 들어가도록 경계 $7<\\frac{a+1}{2}\\le 8$의 등호를 판별해 $a$의 최댓값을 구하는 문항이다.",
    "primaryMethod": "$4\\le x<\\frac{a+1}{2}$에서 정수해가 $4$개가 되도록 $7<\\frac{a+1}{2}\\le 8$을 세운다.",
    "decisiveStep": "$-3<a\\le -1$에서 정수 $a$의 최댓값은 $-1$이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-046",
    "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
    "templateKey": "TPL_H1_LINEAR_INEQUALITY_PARAMETER_INTEGER"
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
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-ABSOLUTE_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-ABSOLUTE_INEQUALITY",
    "category": "여러 가지 부등식 > 절댓값 기호를 포함한 일차부등식",
    "tags": [
      "절댓값 부등식",
      "미정계수"
    ],
    "content": "부등식 $|ax-2|\\le 6$의 해가 $-1\\le x\\le b$일 때, 두 실수 $a$, $b$에 대하여 $ab$의 값은? (단, $a<0$이다.) [4.5점]",
    "choices": [
      "$-8$",
      "$-6$",
      "$-4$",
      "$4$",
      "$8$"
    ],
    "answer": "③",
    "solution": "$|ax-2|\\le 6$에서 $-6\\le ax-2\\le 6$, 즉 $-4\\le ax\\le 8$이다.\n$a<0$이므로 양변을 $a$로 나누면 부등호의 방향이 바뀌어 $\\dfrac{8}{a}\\le x\\le -\\dfrac{4}{a}$이다.\n이 해가 $-1\\le x\\le b$와 같으므로\n$\\dfrac{8}{a}=-1$에서 $a=-8$,\n$b=-\\dfrac{4}{a}=-\\dfrac{4}{-8}=\\dfrac{1}{2}$이다.\n따라서 $ab=(-8)\\cdot\\dfrac{1}{2}=-4$이다.",
    "questionPlan": {
      "reason": "음수 계수 절댓값 부등식 해 비교 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "부등호 방향 전환과 비교만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수 $a<0$으로 나눌 때 부등호 방향이 바뀌는 성질을 적용해 절댓값 부등식의 해와 $-1\\le x\\le b$를 비교하는 문항이다.",
    "primaryMethod": "$-4\\le ax\\le 8$을 $a<0$으로 나누어 $\\frac{8}{a}\\le x\\le -\\frac{4}{a}$를 얻고 $-1\\le x\\le b$와 비교한다.",
    "decisiveStep": "$a=-8, b=\\frac{1}{2}$에서 $ab=-4$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NEGATIVE_COEFF"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-049",
    "problemTypeKey": "PT_ABSOLUTE_INEQUALITY_EXTREMUM",
    "templateKey": "TPL_AMGM_MINIMUM"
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
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "category": "이차방정식과 이차함수 > 이차함수의 도형 최대·최소 활용",
    "tags": [
      "이차함수의 최대최소",
      "삼각형 내접 직사각형"
    ],
    "content": "다음 그림과 같이 밑변 $BC$의 길이가 $10$이고 높이가 $6$인 삼각형 $ABC$에 내접하는 직사각형 $PQRS$가 있다. 직사각형 $PQRS$의 넓이가 최대일 때, 삼각형 $APS$의 넓이는? (단, 두 점 $Q$, $R$은 변 $BC$ 위에 있고, 두 점 $P$, $S$는 각각 변 $AB$, $AC$ 위에 있다.) [4.5점]",
    "choices": [
      "$\\dfrac{15}{2}$",
      "$\\dfrac{13}{2}$",
      "$6$",
      "$5$",
      "$4$"
    ],
    "answer": "①",
    "solution": "$\\overline{PS}=x$, $\\overline{PQ}=y$ ($0<y<6$)라 하면 $\\triangle APS\\sim\\triangle ABC$이므로\n$x:10=(6-y):6$에서 $x=10-\\dfrac{5}{3}y$이다.\n직사각형 $PQRS$의 넓이는 $xy=y\\left(10-\\dfrac{5}{3}y\\right)=-\\dfrac{5}{3}(y-3)^2+15$이므로 $y=3$일 때 최대이고, 이때 $\\overline{PS}=x=5$이다.\n삼각형 $APS$의 밑변은 $\\overline{PS}=5$, 높이는 $6-y=3$이므로 구하는 넓이는 $\\dfrac{1}{2}\\times 5\\times 3=\\dfrac{15}{2}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "20_순천여고_1학기_중간_고1_유사3_plans/q18-problem.plan.json"
    },
    "solutionPlan": {
      "reason": "삼각형 닮음과 이차함수 최댓값 계산만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "내접 직사각형의 최대 넓이 조건에서 세로 $y=3$과 가로 $x=5$를 구한 뒤 위쪽 닮은 삼각형 $APS$의 넓이를 구하는 문항이다.",
    "primaryMethod": "$\\triangle APS\\sim\\triangle ABC$로 $x=10-\\frac{5}{3}y$를 세워 $xy$가 최대인 $y=3, x=5$를 구한다.",
    "decisiveStep": "삼각형 $APS$의 밑변 $5$, 높이 $3$에서 넓이 $\\frac{15}{2}$를 계산한다.",
    "crossConceptKeys": [
      "CC_SIMILARITY"
    ],
    "conditionKeys": [
      "COND_POSITIVE_LENGTH"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "image": "assets/images/20_순천여고_1학기_중간_고1_유사3/q18-problem.svg",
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
    "points": 4.5,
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
    "category": "이차방정식과 이차함수 > 조건식이 주어진 이차식의 최대·최소",
    "tags": [
      "이차함수의 최대최소",
      "숨은 범위"
    ],
    "content": "실수 $x$, $y$가 $2x+y^2=4$를 만족시킬 때, $x^2+3y^2-5$의 최솟값은? [4.5점]",
    "choices": [
      "$-3$",
      "$-2$",
      "$-1$",
      "$1$",
      "$2$"
    ],
    "answer": "③",
    "solution": "$y^2=4-2x$이고 $y$가 실수이므로 $y^2=4-2x\\ge 0$, 즉 $x\\le 2$이다.\n주어진 식에 $y^2=4-2x$를 대입하면\n$x^2+3(4-2x)-5=x^2-6x+7=(x-3)^2-2$이다.\n축 $x=3$이 범위 $x\\le 2$의 오른쪽 바깥에 있으므로 $x\\le 2$에서 이 식은 $x=2$일 때 최소이다.\n따라서 최솟값은 $(2-3)^2-2=-1$이다.",
    "questionPlan": {
      "reason": "실수 제곱 비음 조건과 경계 최솟값 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "문자 소거와 구간 판별만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실수 조건 $y^2=4-2x\\ge 0$에서 도출된 $x\\le 2$ 범위 바깥에 꼭짓점 $x=3$이 위치해 경계 $x=2$에서 최솟값을 갖는 함정형 문항이다.",
    "primaryMethod": "$y^2=4-2x\\ge 0$에서 $x\\le 2$를 얻고 $x^2-6x+7=(x-3)^2-2$에 경계 $x=2$를 대입한다.",
    "decisiveStep": "꼭짓점 $x=3$이 $x\\le 2$ 밖이므로 $x=2$에서 최솟값 $-1$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_NUMBER",
      "COND_BOUNDED_DOMAIN"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-038",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_MODEL"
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
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": "H15-SA-02-REMAINDER_FACTOR",
    "category": "나머지정리와 인수분해 > 완전제곱식으로 나눈 나머지",
    "tags": [
      "나머지정리",
      "인수정리",
      "완전제곱식"
    ],
    "content": "자연수 $n$에 대하여 다항식 $x^n(x^2+ax+b)$를 $(x-3)^2$으로 나누었을 때의 나머지가 $3^n(x-3)$일 때, 두 상수 $a$, $b$에 대하여 $a^2+b^2$의 값은? [4.5점]",
    "choices": [
      "$53$",
      "$61$",
      "$65$",
      "$68$",
      "$73$"
    ],
    "answer": "②",
    "solution": "몫을 $Q(x)$라 하면 $x^n(x^2+ax+b)=(x-3)^2Q(x)+3^n(x-3)$이다.\n양변에 $x=3$을 대입하면 $3^n(9+3a+b)=0$이고 $3^n\\ne 0$이므로 $b=-3a-9$이다.\n따라서 $x^2+ax+b=x^2+ax-3a-9=(x-3)(x+a+3)$이므로\n$x^n(x-3)(x+a+3)=(x-3)^2Q(x)+3^n(x-3)$이다.\n양변을 $x-3$으로 나누면 $x^n(x+a+3)=(x-3)Q(x)+3^n$이다.\n다시 $x=3$을 대입하면 $3^n(a+6)=3^n$에서 $a+6=1$, 즉 $a=-5$이고 $b=-3(-5)-9=6$이다.\n그러므로 $a^2+b^2=(-5)^2+6^2=61$이다.",
    "questionPlan": {
      "reason": "완전제곱식으로 나눈 나머지정리 심화 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "인수정리와 약분 후 재대입으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$(x-3)^2$으로 나눈 나머지 식에서 $x=3$ 대입으로 $b$를 $a$로 소거하고 $x-3$을 약분한 뒤 다시 $x=3$을 대입해 $a, b$를 구하는 심화 문항이다.",
    "primaryMethod": "$x=3$ 대입으로 $b=-3a-9$를 얻어 $(x-3)$을 인수분해 약분한 뒤 다시 $x=3$을 대입한다.",
    "decisiveStep": "$3^n(a+6)=3^n$에서 $a=-5, b=6$을 얻어 $a^2+b^2=61$을 계산한다.",
    "crossConceptKeys": [
      "CC_FACTORIZATION"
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
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 6,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-DISCRIMINANT",
    "conceptClusterKey": "H15-SA-05-DISCRIMINANT",
    "category": "복소수와 이차방정식 > 판별식과 근호·절댓값 정리",
    "tags": [
      "판별식",
      "허근",
      "절댓값"
    ],
    "content": "이차방정식 $x^2-2(a-1)x+a^2-5a+9=0$이 허근을 가질 때, $\\sqrt{(a-4)^2}+|a-3|$을 간단히 하고 그 과정을 서술하시오. [6점]",
    "choices": [],
    "answer": "$7-2a$",
    "solution": "이차방정식이 허근을 가지므로 판별식 $D$에 대하여\n$\\dfrac{D}{4}=(a-1)^2-(a^2-5a+9)=3a-8<0$이다.\n따라서 $a<\\dfrac{8}{3}$이므로 $a-4<0$, $a-3<0$이다.\n그러므로\n$\\sqrt{(a-4)^2}+|a-3|=|a-4|+|a-3|=-(a-4)-(a-3)=7-2a$이다.",
    "questionPlan": {
      "reason": "허근 판별식과 제곱근·절댓값 부호 정리 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "판별식 부등식과 부호 판정만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "허근 조건 $D/4<0$에서 구한 범위 $a<\\frac{8}{3}$을 바탕으로 두 절댓값 내부 식의 음수 부호를 판정해 간단히 하는 서술형 문항이다.",
    "primaryMethod": "$D/4=3a-8<0$에서 $a<\\frac{8}{3}$을 구해 $a-4<0, a-3<0$을 판정한다.",
    "decisiveStep": "$-(a-4)-(a-3)=7-2a$로 정리한다.",
    "crossConceptKeys": [
      "CC_ABSOLUTE_VALUE"
    ],
    "conditionKeys": [
      "COND_IMAGINARY_ROOT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-028",
    "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
    "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 7,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "이차방정식과 이차함수 > 이차함수의 그래프와 삼각형의 넓이",
    "tags": [
      "이차함수",
      "대칭축",
      "삼각형의 넓이"
    ],
    "content": "이차함수 $y=f(x)$의 그래프가 $x$축과 만나는 두 점이 왼쪽부터 차례로 $A$, $B$이고, $y$축과 만나는 점이 $C(0, -6)$이다. 축의 방정식이 $x=-1$이고 삼각형 $ACB$의 넓이가 $18$일 때, 다음을 구하시오. [7점]<br><br>(1) 두 점 $A$, $B$의 좌표를 구하시오. [4점]<br>(2) 이차함수 $y=f(x)$의 식을 구하시오. [3점]",
    "choices": [],
    "answer": "(1) $A(-4, 0)$, $B(2, 0)$  (2) $f(x)=\\dfrac{3}{4}x^2+\\dfrac{3}{2}x-6$",
    "solution": "(1) 점 $C(0, -6)$에서 삼각형 $ACB$의 높이가 $6$이고 넓이가 $18$이므로\n$\\dfrac{1}{2}\\times\\overline{AB}\\times 6=18$에서 $\\overline{AB}=6$이다.\n두 점 $A$, $B$는 대칭축 $x=-1$에 대하여 대칭이므로\n$A(-1-3, 0)=A(-4, 0)$, $B(-1+3, 0)=B(2, 0)$이다.\n(2) $f(x)=a(x+4)(x-2)$라 하면 그래프가 점 $C(0, -6)$을 지나므로\n$f(0)=-8a=-6$에서 $a=\\dfrac{3}{4}$이다.\n따라서 $f(x)=\\dfrac{3}{4}(x+4)(x-2)=\\dfrac{3}{4}x^2+\\dfrac{3}{2}x-6$이다.",
    "questionPlan": {
      "mode": "EXEMPT",
      "reason": "두 교점의 순서를 발문에서 명시하고 함수식이 표시되는 그림은 해설에 배치하였다."
    },
    "solutionPlan": {
      "mode": "ENGINE",
      "capability": "polynomial-spike-v1",
      "planPath": "20_순천여고_1학기_중간_고1_유사3_plans/q22-problem.plan.json"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대칭축 $x=-1$과 삼각형 $ACB$의 넓이 $18$로부터 두 $x$절편을 구한 뒤 $y$절편 $(0, -6)$을 대입해 분수 최고차항 계수 이차함수를 구하는 서술형 문항이다.",
    "primaryMethod": "넓이 $18$과 높이 $6$으로 $\\overline{AB}=6$을 구하고 대칭축 $x=-1$에서 $A(-4, 0), B(2, 0)$을 정한다.",
    "decisiveStep": "$f(x)=a(x+4)(x-2)$에 $f(0)=-6$을 대입해 $a=\\frac{3}{4}$을 얻는다.",
    "crossConceptKeys": [
      "CC_TRIANGLE_AREA"
    ],
    "conditionKeys": [
      "COND_SYMMETRY"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "solutionImage": "assets/images/20_순천여고_1학기_중간_고1_유사3/q22-problem.svg",
    "rpmPrimaryRecordId": "H1-RPM-033",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY"
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 7,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "category": "이차방정식과 이차함수 > 움직이는 구간에서 이차함수의 최대·최소",
    "tags": [
      "이차함수의 최대최소",
      "움직이는 구간"
    ],
    "content": "이차함수 $f(x)$가 다음 조건을 만족시킬 때, $f(x)$를 구하고 그 과정을 서술하시오. [7점]<br><br>(가) $f(5)=0$<br>(나) 모든 실수 $x$에 대하여 $f(2)\\le f(x)$이다.<br>(다) 실수 $p$에 대하여 $p\\le x\\le p+2$에서 함수 $f(x)$의 최댓값을 $g(p)$라 할 때, 함수 $g(p)$의 최솟값이 $-16$이다.",
    "choices": [],
    "answer": "$f(x)=2(x-2)^2-18$",
    "solution": "조건 (나)에 의해 $f(x)$는 $x=2$에서 최솟값을 가지므로 최고차항의 계수를 $a$ ($a>0$)라 하면\n$f(x)=a(x-2)^2+q$ ($q$는 상수)라 둘 수 있다.\n조건 (가)에서 $f(5)=9a+q=0$이므로 $q=-9a$, 즉 $f(x)=a(x-2)^2-9a$이다.\n$a>0$이므로 구간 $[p, p+2]$에서의 최댓값 $g(p)$는 구간의 양 끝점 중 축 $x=2$에서 더 먼 쪽의 함숫값이다.\n따라서 구간의 중점 $p+1$이 축 $x=2$와 일치할 때, 즉 $p=1$일 때 $g(p)$가 최소가 되므로\n$g(1)=f(1)=f(3)=a-9a=-8a=-16$, 즉 $a=2$이다.\n그러므로 $q=-18$이고 구하는 이차함수는 $f(x)=2(x-2)^2-18$이다.",
    "questionPlan": {
      "reason": "움직이는 구간에서의 최댓값 함수 $g(p)$ 최솟값 최고난도 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "축 대칭성과 구간 중점 판별만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "아래로 볼록한 이차함수의 길이 $2$ 구간 최댓값 $g(p)$가 구간 중점이 축 $x=2$에 놓일 때 최소가 됨을 이용해 최고차항 계수 $a$를 결정하는 최고난도 서술형 문항이다.",
    "primaryMethod": "$f(x)=a(x-2)^2-9a$ ($a>0$)에서 구간 $[p, p+2]$의 중점 $p+1=2$일 때 $g(p)$가 최소임을 이용한다.",
    "decisiveStep": "$g(1)=f(1)=-8a=-16$에서 $a=2, q=-18$을 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_BOUNDED_DOMAIN",
      "COND_SYMMETRY"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-037",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL"
  }
];
