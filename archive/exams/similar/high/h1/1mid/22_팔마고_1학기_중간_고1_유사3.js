window.examTitle = "22_팔마고_1학기_중간_고1_유사3";
window.examDisplayTitle = "2022 팔마고 1학기 중간고사 고1 수학 유사3";
window.examMeta = {
  "stem": "22_팔마고_1학기_중간_고1_유사3",
  "sourceArchiveFile": "original/high/h1/1mid/22_팔마고_1학기_중간_고1_기출.js",
  "examFolder": "1mid",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 3,
  "questionCount": 22,
  "totalScore": 100.0,
  "ans_seq": [
    1,
    4,
    3,
    5,
    3,
    2,
    2,
    1,
    2,
    3,
    5,
    2,
    4,
    5,
    4,
    4,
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
    "points": 3.8,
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
    "category": "복소수 > 복소수가 서로 같을 조건",
    "tags": [
      "복소수",
      "상등 조건",
      "연립일차방정식"
    ],
    "content": "실수 $x$, $y$에 대하여 등식 $(x+yi)(1+i)+(2x-y)=11+2i$가 성립할 때, $x^2+y^2$의 값은? (단, $i=\\sqrt{-1}$) [3.8점]",
    "choices": [
      "$10$",
      "$13$",
      "$17$",
      "$20$",
      "$25$"
    ],
    "answer": "①",
    "solution": "좌변을 전개하여 실수부분과 허수부분으로 정리하면\n$(x-y)+(x+y)i+(2x-y)=(3x-2y)+(x+y)i$\n복소수가 서로 같을 조건에 의하여 $3x-2y=11$, $x+y=2$이다.\n두 식을 연립하면 $5x=15 \\implies x=3$, $y=-1$이다.\n따라서 $x^2+y^2=3^2+(-1)^2=10$이다.",
    "questionPlan": {
      "reason": "복소수 상등 조건 계산 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "전개 후 실수부·허수부 비교만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복소수 곱셈을 전개해 실수부분과 허수부분을 비교하는 기본 문항이다.",
    "primaryMethod": "좌변을 (3x-2y)+(x+y)i로 정리해 3x-2y=11, x+y=2를 연립한다.",
    "decisiveStep": "실수부분과 허수부분을 분리해 일차연립방정식을 세우는 단계",
    "crossConceptKeys": [
      "CC_SYSTEM_ELIMINATION"
    ],
    "conditionKeys": [
      "COND_COMPLEX_EQUALITY"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-023",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION"
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3.8,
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
      "덧셈과 뺄셈"
    ],
    "content": "두 다항식 $A=x^3-2x^2+x-3$, $B=2x^3+x^2-3x+1$에 대하여 $3A-2B+X=A-B$를 만족시키는 다항식 $X$는? [3.8점]",
    "choices": [
      "$5x^2-x+7$",
      "$5x^2-5x-5$",
      "$3x^2-5x+7$",
      "$5x^2-5x+7$",
      "$4x^3+5x^2-5x+7$"
    ],
    "answer": "④",
    "solution": "주어진 등식을 $X$에 대하여 정리하면 $X=-2A+B$이다.\n$X=-2(x^3-2x^2+x-3)+(2x^3+x^2-3x+1)$\n$=(-2x^3+4x^2-2x+6)+(2x^3+x^2-3x+1)=5x^2-5x+7$",
    "questionPlan": {
      "reason": "다항식의 덧셈과 뺄셈 기본 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "식 정리 후 대입만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차식 3A-2B+X=A-B를 먼저 X=-2A+B로 정리한 뒤 다항식을 대입하는 기본 문항이다.",
    "primaryMethod": "등식을 X=-2A+B로 먼저 정리한 뒤 A, B를 대입하여 x^3항이 소거됨을 확인한다.",
    "decisiveStep": "X=-2A+B로 정리해 바로 대입하여 계산 실수를 줄이는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-002",
    "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
    "templateKey": "TPL_H1_POLY_OPERATION_DIRECT"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3.8,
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
    "category": "항등식과 나머지정리 > 인수정리를 이용한 다항식 작성",
    "tags": [
      "삼차다항식",
      "인수정리",
      "규칙성"
    ],
    "content": "최고차항의 계수가 $1$인 삼차다항식 $f(x)$가 $f(1)=3$, $f(2)=5$, $f(3)=7$을 만족시킬 때, $f(4)$의 값은? [3.8점]",
    "choices": [
      "$9$",
      "$12$",
      "$15$",
      "$16$",
      "$18$"
    ],
    "answer": "③",
    "solution": "$g(x)=f(x)-(2x+1)$이라 하면 $g(1)=g(2)=g(3)=0$이다.\n$f(x)$의 최고차항의 계수가 $1$인 삼차다항식이므로 $g(x)=(x-1)(x-2)(x-3)$이다.\n따라서 $f(x)=(x-1)(x-2)(x-3)+2x+1$이므로\n$f(4)=3\\times 2\\times 1+2(4)+1=15$이다.",
    "questionPlan": {
      "reason": "인수정리로 삼차다항식을 세우는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "f(x)-(2x+1) 보조 다항식 설정만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "함숫값 (1,3), (2,5), (3,7)이 직선 y=2x+1 위에 있음을 포착해 f(x)-(2x+1)로 인수분해하는 문항이다.",
    "primaryMethod": "f(k)=2k+1 규칙을 발견해 f(x)-(2x+1)=(x-1)(x-2)(x-3)을 세운다.",
    "decisiveStep": "f(1)=3, f(2)=5, f(3)=7에서 일차식 2x+1을 빼면 1, 2, 3이 근이 됨을 잡는 단계",
    "crossConceptKeys": [
      "CC_FACTOR_THEOREM"
    ],
    "conditionKeys": [
      "COND_LEADING_ONE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-010",
    "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
    "templateKey": null
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 3.8,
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
    "category": "항등식과 나머지정리 > 항등식과 계수의 합",
    "tags": [
      "항등식",
      "수치대입법",
      "짝수차항 계수 합"
    ],
    "content": "모든 실수 $x$에 대하여 등식 $(1-2x+3x^2)^3=a_0+a_1x+a_2x^2+\\cdots+a_6x^6$이 성립할 때, $a_0+a_2+a_4+a_6$의 값은? (단, $a_0$, $a_1$, $\\cdots$, $a_6$은 상수이다.) [3.8점]",
    "choices": [
      "$104$",
      "$106$",
      "$108$",
      "$110$",
      "$112$"
    ],
    "answer": "⑤",
    "solution": "주어진 항등식의 양변에 $x=1$을 대입하면\n$a_0+a_1+a_2+a_3+a_4+a_5+a_6=(1-2+3)^3=8$\n양변에 $x=-1$을 대입하면\n$a_0-a_1+a_2-a_3+a_4-a_5+a_6=(1+2+3)^3=216$\n두 식을 변끼리 더하여 $2$로 나누면\n$a_0+a_2+a_4+a_6=\\dfrac{8+216}{2}=112$이다.",
    "questionPlan": {
      "reason": "수치대입법으로 짝수차 계수의 합을 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "x=1, x=-1 대입 연립만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "항등식에 x=1과 x=-1을 대입한 두 식을 더해 짝수차항 계수의 합을 구하는 기본 문항이다.",
    "primaryMethod": "x=1과 x=-1을 대입한 값 8과 216의 평균 (8+216)/2를 구한다.",
    "decisiveStep": "홀수차항을 소거하기 위해 x=1 식과 x=-1 식을 더하는 단계",
    "crossConceptKeys": [
      "CC_NUMERICAL_SUBSTITUTION"
    ],
    "conditionKeys": [
      "COND_IDENTITY"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-008",
    "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
    "templateKey": "TPL_H1_IDENTITY_SPECIAL_VALUE"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 4.1,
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
    "category": "다항식의 연산 > 곱셈 공식의 변형",
    "tags": [
      "곱셈 공식의 변형",
      "역수식"
    ],
    "content": "양수 $x$에 대하여 $\\left(x+\\dfrac{3}{x}\\right)^2+\\left(3x-\\dfrac{1}{x}\\right)^2=70$일 때, $x^3+\\dfrac{1}{x^3}$의 값은? [4.1점]",
    "choices": [
      "$9$",
      "$12$",
      "$18$",
      "$24$",
      "$27$"
    ],
    "answer": "③",
    "solution": "주어진 식을 전개하면\n$\\left(x^2+6+\\dfrac{9}{x^2}\\right)+\\left(9x^2-6+\\dfrac{1}{x^2}\\right)=10\\left(x^2+\\dfrac{1}{x^2}\\right)=70$\n이므로 $x^2+\\dfrac{1}{x^2}=7$이다.\n$\\left(x+\\dfrac{1}{x}\\right)^2=x^2+\\dfrac{1}{x^2}+2=9$이고 $x>0$이므로 $x+\\dfrac{1}{x}=3$이다.\n따라서 $x^3+\\dfrac{1}{x^3}=\\left(x+\\dfrac{1}{x}\\right)^3-3\\left(x+\\dfrac{1}{x}\\right)=3^3-3(3)=18$이다.",
    "questionPlan": {
      "reason": "곱셈 공식의 변형 연쇄 계산 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "전개 후 제곱·세제곱 변형만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수항 +6과 -6이 소거됨을 이용해 x^2+1/x^2=7을 구한 뒤 x+1/x를 거쳐 세제곱 합까지 연결하는 문항이다.",
    "primaryMethod": "주어진 식을 전개해 10(x^2+1/x^2)=70에서 x+1/x=3을 구하고 세제곱 변형 공식에 넣는다.",
    "decisiveStep": "전개 시 +6과 -6이 상쇄되어 x^2+1/x^2=7이 바로 도출되는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE_X"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-003",
    "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
    "templateKey": "TPL_H1_FORMULA_SYMMETRIC"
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
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-DISCRIMINANT",
    "conceptClusterKey": "H15-SA-05-DISCRIMINANT",
    "category": "이차방정식 > 이차방정식의 판별식",
    "tags": [
      "방정식",
      "실근",
      "판별식",
      "일차방정식 경우"
    ],
    "content": "방정식 $ax^2+2(a+1)x+a+3=0$이 실근을 갖도록 하는 $-3$ 이상의 정수 $a$의 개수는? [3.8점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "②",
    "solution": "(i) $a=0$일 때: $2x+3=0$이므로 실근 $x=-\\dfrac{3}{2}$을 갖는다. (적합)\n(ii) $a\\neq 0$일 때: 이차방정식이 실근을 가지려면 판별식 $D\\ge 0$이어야 하므로\n$D/4=(a+1)^2-a(a+3)=1-a\\ge 0 \\implies a\\le 1$\n(i), (ii)에 의하여 실근을 갖기 위한 조건은 $a\\le 1$이다.\n$-3\\le a\\le 1$인 정수 $a$는 $-3$, $-2$, $-1$, $0$, $1$의 $5$개이다.",
    "questionPlan": {
      "reason": "최고차항 계수가 미지수인 방정식의 실근 조건 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "a=0 일차방정식 경우와 D>=0 분리만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식이란 말이 없으므로 a=0인 일차방정식도 실근을 가짐을 확인해야 하는 문항이다.",
    "primaryMethod": "a=0일 때 일차방정식 2x+3=0이 실근을 가짐을 확인하고 a≠0일 때 D/4=1-a>=0을 푼다.",
    "decisiveStep": "발문이 '이차방정식'이 아니라 '방정식'이므로 a=0을 제외하지 않는 단계",
    "crossConceptKeys": [
      "CC_CASE_SPLIT",
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_REAL_ROOT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-028",
    "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
    "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 4.1,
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
    "category": "복소수 > 음수의 제곱근의 성질",
    "tags": [
      "음수의 제곱근",
      "부호 판정"
    ],
    "content": "$a<0$, $b<0$일 때, &lt;보기&gt;에서 옳은 것만을 있는 대로 고른 것은? [4.1점]<br><br>&lt;보기&gt;<br>ㄱ. $\\sqrt{a}\\sqrt{b}=-\\sqrt{ab}$<br>ㄴ. $\\dfrac{\\sqrt{a}}{\\sqrt{b}}=-\\sqrt{\\dfrac{a}{b}}$<br>ㄷ. $\\sqrt{-a}\\sqrt{b}=\\sqrt{-ab}$",
    "choices": [
      "ㄱ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "②",
    "solution": "양수 $p$, $q$에 대하여 $a=-p$, $b=-q$라 하자.\nㄱ. $\\sqrt{a}\\sqrt{b}=\\sqrt{p}i\\cdot\\sqrt{q}i=-\\sqrt{pq}=-\\sqrt{ab}$ (참)\nㄴ. $\\dfrac{\\sqrt{a}}{\\sqrt{b}}=\\dfrac{\\sqrt{p}i}{\\sqrt{q}i}=\\sqrt{\\dfrac{p}{q}}=\\sqrt{\\dfrac{a}{b}}$ (거짓)\nㄷ. $-a=p>0$, $b=-q<0$이므로 $\\sqrt{-a}\\sqrt{b}=\\sqrt{p}\\cdot\\sqrt{q}i=\\sqrt{pq}i=\\sqrt{-ab}$ (참)\n따라서 옳은 것은 ㄱ, ㄷ이다.",
    "questionPlan": {
      "reason": "음수의 제곱근 곱셈과 나눗셈 부호 판정 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "양수 p, q 치환 확인만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "a<0, b<0 조건에서 두 제곱근의 곱·나눗셈 및 -a>0인 경우의 부호를 정확히 판별하는 문항이다.",
    "primaryMethod": "a=-p, b=-q(p,q>0)로 치환하여 허수단위 i의 출현과 약분 여부를 확인한다.",
    "decisiveStep": "-a>0이므로 ㄷ에서 마이너스 부호가 붙지 않음을 구분하는 단계",
    "crossConceptKeys": [
      "CC_NEGATIVE_SQRT"
    ],
    "conditionKeys": [
      "COND_NEGATIVE_PARAMS"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-023",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4.2,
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
    "category": "이차방정식 > 근과 계수의 관계와 차수 낮추기",
    "tags": [
      "이차방정식",
      "차수 낮추기",
      "근과 계수의 관계"
    ],
    "content": "이차방정식 $x^2-2x+3=0$의 두 근을 $\\alpha$, $\\beta$라 할 때, $\\dfrac{1}{\\alpha^2-\\alpha+1}+\\dfrac{1}{\\beta^2-\\beta+1}$의 값은? [4.2점]",
    "choices": [
      "$-\\dfrac{2}{3}$",
      "$-\\dfrac{1}{3}$",
      "$\\dfrac{1}{3}$",
      "$\\dfrac{2}{3}$",
      "$2$"
    ],
    "answer": "①",
    "solution": "$\\alpha$, $\\beta$가 $x^2-2x+3=0$의 두 근이므로 $\\alpha^2=2\\alpha-3$, $\\beta^2=2\\beta-3$이다.\n따라서 $\\alpha^2-\\alpha+1=(2\\alpha-3)-\\alpha+1=\\alpha-2$, $\\beta^2-\\beta+1=\\beta-2$이다.\n근과 계수의 관계에 의하여 $\\alpha+\\beta=2$, $\\alpha\\beta=3$이므로\n$\\dfrac{1}{\\alpha-2}+\\dfrac{1}{\\beta-2}=\\dfrac{\\alpha+\\beta-4}{\\alpha\\beta-2(\\alpha+\\beta)+4}=\\dfrac{2-4}{3-4+4}=-\\dfrac{2}{3}$이다.",
    "questionPlan": {
      "reason": "이차방정식 근의 대입으로 차수를 낮추어 분수식을 계산하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "차수 낮추기 후 통분만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분모의 이차식을 일차식 α-2, β-2로 낮춘 뒤 통분해 근과 계수의 관계를 적용하는 문항이다.",
    "primaryMethod": "α^2=2α-3으로 분모를 α-2, β-2로 바꾼 뒤 통분해 α+β=2, αβ=3을 대입한다.",
    "decisiveStep": "분모의 이차항을 바로 통분하지 않고 일차식으로 먼저 줄이는 단계",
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
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.2,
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
    "category": "인수분해 > 합차 공식과 치환을 이용한 인수분해",
    "tags": [
      "인수분해",
      "치환",
      "합차 공식"
    ],
    "content": "다음 중 다항식 $(x^2+3x+4)(x^2+5x+4)-8x^2$의 인수인 것은? [4.2점]",
    "choices": [
      "$x^2-x+4$",
      "$x^2+x+4$",
      "$x^2+2x+4$",
      "$x^2+6x+4$",
      "$x^2+8x+4$"
    ],
    "answer": "②",
    "solution": "$x^2+4x+4=t$로 치환하면 주어진 식은\n$(t-x)(t+x)-8x^2=t^2-9x^2=(t-3x)(t+3x)$\n$t=x^2+4x+4$를 다시 대입하면\n$(x^2+x+4)(x^2+7x+4)$이므로 인수는 $x^2+x+4$이다.",
    "questionPlan": {
      "reason": "대칭 치환을 이용한 사차식 인수분해 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "합차 공식 적용만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "가운데 식 x^2+4x+4를 t로 놓아 (t-x)(t+x)-8x^2을 합차 공식으로 인수분해하는 문항이다.",
    "primaryMethod": "x^2+4x+4=t로 치환하여 t^2-9x^2=(t-3x)(t+3x)로 인수분해한다.",
    "decisiveStep": "3x와 5x의 평균인 4x를 기준으로 t=x^2+4x+4를 잡는 단계",
    "crossConceptKeys": [
      "CC_SUBSTITUTION"
    ],
    "conditionKeys": [
      "COND_NONE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-014",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_STANDARD"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.1,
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
    "category": "항등식과 나머지정리 > 이차식으로 나눈 나머지",
    "tags": [
      "나머지정리",
      "연립일차방정식"
    ],
    "content": "다항식 $2f(x)-1$을 $x-2$로 나누었을 때의 나머지가 $5$이고, $f(x)+3$을 $2x+1$로 나누었을 때의 나머지가 $1$이다. $f(x)$를 $(x-2)(2x+1)$로 나누었을 때의 나머지를 $R(x)$라 할 때, $R(0)$의 값은? [4.1점]",
    "choices": [
      "$-3$",
      "$-2$",
      "$-1$",
      "$1$",
      "$3$"
    ],
    "answer": "③",
    "solution": "나머지정리에 의하여 $2f(2)-1=5 \\implies f(2)=3$, $f\\left(-\\dfrac{1}{2}\\right)+3=1 \\implies f\\left(-\\dfrac{1}{2}\\right)=-2$이다.\n$f(x)$를 이차식 $(x-2)(2x+1)$로 나눈 몫을 $Q(x)$, 나머지를 $R(x)=ax+b$라 하면\n$f(x)=(x-2)(2x+1)Q(x)+ax+b$\n$f(2)=2a+b=3$, $f\\left(-\\dfrac{1}{2}\\right)=-\\dfrac{1}{2}a+b=-2$\n두 식을 빼면 $\\dfrac{5}{2}a=5 \\implies a=2$, $b=-1$이다.\n따라서 $R(x)=2x-1$이므로 $R(0)=-1$이다.",
    "questionPlan": {
      "reason": "이차식으로 나눈 나머지정리 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "수치대입과 일차연립만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "변형된 다항식의 나머지 조건에서 f(2)와 f(-1/2)를 뽑아 일차 나머지 R(x)=ax+b를 구하는 문항이다.",
    "primaryMethod": "f(2)=3과 f(-1/2)=-2를 R(x)=ax+b에 대입해 연립한다.",
    "decisiveStep": "2f(2)-1=5와 f(-1/2)+3=1에서 f(2)=3, f(-1/2)=-2를 먼저 추출하는 단계",
    "crossConceptKeys": [
      "CC_SYSTEM_ELIMINATION"
    ],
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
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-DISCRIMINANT",
    "conceptClusterKey": "H15-SA-05-DISCRIMINANT",
    "category": "이차방정식과 이차함수 > 이차함수의 그래프와 x축의 위치 관계",
    "tags": [
      "이차함수",
      "x축",
      "판별식"
    ],
    "content": "이차함수 $y=x^2-4x+2a-3$의 그래프가 $x$축과 만나지 않도록 하는 실수 $a$의 값의 범위는? [3.8점]",
    "choices": [
      "$a<\\dfrac{7}{2}$",
      "$a\\le \\dfrac{7}{2}$",
      "$a\\ge \\dfrac{7}{2}$",
      "$a>\\dfrac{5}{2}$",
      "$a>\\dfrac{7}{2}$"
    ],
    "answer": "⑤",
    "solution": "이차함수의 그래프가 $x$축과 만나지 않으려면 이차방정식 $x^2-4x+2a-3=0$의 판별식 $D<0$이어야 한다.\n$D/4=(-2)^2-(2a-3)=7-2a<0$\n따라서 $a>\\dfrac{7}{2}$이다.",
    "questionPlan": {
      "reason": "이차함수 그래프와 x축이 만나지 않을 조건 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "판별식 D<0 계산만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "x축과 만나지 않을 조건이 판별식 D<0임을 바로 적용하는 기본 문항이다.",
    "primaryMethod": "x^2-4x+2a-3=0의 짝수 판별식 D/4=7-2a<0을 푼다.",
    "decisiveStep": "만나지 않음이 D<0(등호 제외)임을 정확히 적용하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NO_X_INTERCEPT"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-028",
    "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
    "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.1,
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
    "category": "항등식과 나머지정리 > k에 대한 항등식과 이차방정식의 근",
    "tags": [
      "항등식",
      "이차방정식의 근"
    ],
    "content": "$x$에 대한 이차방정식 $x^2+(k-3)x+(k+2)p-2q+1=0$이 $k$의 값에 관계없이 항상 $x=2$를 근으로 가질 때, 상수 $p$, $q$에 대하여 $2pq$의 값은? [4.1점]",
    "choices": [
      "$12$",
      "$10$",
      "$5$",
      "$-5$",
      "$-10$"
    ],
    "answer": "②",
    "solution": "$x=2$를 대입하면\n$4+2(k-3)+(k+2)p-2q+1=0$\n$k$에 대하여 내림차순으로 정리하면 $(2+p)k+(2p-2q-1)=0$\n$k$의 값에 관계없이 항상 성립하므로 $2+p=0$, $2p-2q-1=0$이다.\n따라서 $p=-2$, $-4-2q-1=0 \\implies q=-\\dfrac{5}{2}$이므로 $2pq=2(-2)\\left(-\\dfrac{5}{2}\\right)=10$이다.",
    "questionPlan": {
      "reason": "항상 특정 근을 갖는 k에 대한 항등식 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "근 대입 후 k에 대한 항등식 정리만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "x=2를 먼저 대입한 뒤 k에 대해 내림차순으로 묶어 두 계수를 0으로 놓는 문항이다.",
    "primaryMethod": "x=2를 대입하고 k에 대한 항등식 (2+p)k+(2p-2q-1)=0으로 정리한다.",
    "decisiveStep": "x=2를 먼저 대입한 뒤 x가 아닌 k에 대하여 정리하는 단계",
    "crossConceptKeys": [
      "CC_IDENTITY_GROUPING"
    ],
    "conditionKeys": [
      "COND_IDENTITY",
      "COND_ROOT_OF_EQ"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-007",
    "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
    "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE"
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": "H15-SA-02-REMAINDER_FACTOR",
    "category": "항등식과 나머지정리 > 다항식의 배수 조건과 약수",
    "tags": [
      "인수분해",
      "정수론적 배수",
      "약수의 개수"
    ],
    "content": "$x^4+x^2-2$가 $(x-1)(x-2)$의 배수가 되도록 하는 $3$ 이상의 자연수 $x$의 개수는? [4.7점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$8$"
    ],
    "answer": "④",
    "solution": "$x^4+x^2-2=(x^2-1)(x^2+2)=(x-1)(x+1)(x^2+2)$이다.\n$x\\ge 3$인 자연수에 대하여 $\\dfrac{x^4+x^2-2}{(x-1)(x-2)}=\\dfrac{(x+1)(x^2+2)}{x-2}$가 정수여야 한다.\n$x-2=t$ ($t\\ge 1$인 자연수)로 치환하면 $x=t+2$이므로\n$(t+3)\\{(t+2)^2+2\\}=(t+3)(t^2+4t+6)=t^3+7t^2+18t+18$\n따라서 $\\dfrac{t^3+7t^2+18t+18}{t}=t^2+7t+18+\\dfrac{18}{t}$가 정수여야 하므로 $t$는 $18$의 양의 약수이다.\n$18=2\\times 3^2$의 양의 약수의 개수는 $(1+1)(2+1)=6$개이다.",
    "questionPlan": {
      "reason": "다항식 나눗셈의 정수 배수 조건 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "인수분해 후 t=x-2 치환과 약수 개수 계산만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사차식을 인수분해해 (x-1)을 약분한 뒤 분수식 (x+1)(x^2+2)/(x-2)의 정수 조건을 x-2=t 치환으로 18의 약수 문제로 바꾸는 심화 문항이다.",
    "primaryMethod": "x^4+x^2-2=(x-1)(x+1)(x^2+2)에서 x-1을 약분하고 x-2=t 치환으로 18/t 정수 조건을 구한다.",
    "decisiveStep": "다항식 배수 조건을 (x+1)(x^2+2)를 x-2로 나눈 나머지 18의 양의 약수 개수로 환원하는 단계",
    "crossConceptKeys": [
      "CC_DIVISOR_COUNT",
      "CC_SUBSTITUTION"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER",
      "COND_DIVISIBLE"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-011",
    "problemTypeKey": null,
    "templateKey": null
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
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "이차방정식과 이차함수 > 이차함수의 그래프와 직선의 위치 관계",
    "tags": [
      "이차함수",
      "판별식",
      "직선"
    ],
    "content": "이차함수 $y=x^2+ax+b$의 그래프가 $x$축에 접하고 직선 $y=4x-3$과 만나지 않을 때, 정수 $a$의 최솟값은? [4.1점]",
    "choices": [
      "$-3$",
      "$-2$",
      "$-1$",
      "$0$",
      "$1$"
    ],
    "answer": "⑤",
    "solution": "$x$축에 접하므로 $x^2+ax+b=0$의 판별식 $a^2-4b=0 \\implies b=\\dfrac{a^2}{4}$이다.\n또 직선 $y=4x-3$과 만나지 않으므로 $x^2+ax+b=4x-3$, 즉 $x^2+(a-4)x+\\dfrac{a^2}{4}+3=0$의 판별식 $D<0$이어야 한다.\n$D=(a-4)^2-4\\left(\\dfrac{a^2}{4}+3\\right)=a^2-8a+16-a^2-12=4-8a<0$\n$a>\\dfrac{1}{2}$이므로 정수 $a$의 최솟값은 $1$이다.",
    "questionPlan": {
      "reason": "두 판별식 조건을 연립하는 이차함수 위치 관계 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "b=a^2/4 대입 후 D<0 부등식 풀이만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "x축 접함에서 b=a^2/4를 소거하고 직선과의 비접촉 조건에서 a^2이 상쇄되어 일차부등식을 푸는 문항이다.",
    "primaryMethod": "x축 접함으로 b=a^2/4를 구하고 y=4x-3과 연립한 식의 판별식 D=4-8a<0을 푼다.",
    "decisiveStep": "두 번째 판별식에서 a^2항이 소거되어 4-8a<0이 바로 나오는 단계",
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_TANGENT",
      "COND_NO_INTERSECTION"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-034",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY"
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
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "category": "이차방정식과 이차함수 > 제한된 범위에서 이차함수의 최대·최소",
    "tags": [
      "이차함수",
      "최솟값",
      "경우 나누기"
    ],
    "content": "양수 $a$에 대하여 $0\\le x\\le a$에서 이차함수 $y=(x-2)^2+a$의 최솟값이 $3$이 되도록 하는 모든 실수 $a$의 값의 합은? [4.2점]",
    "choices": [
      "$\\dfrac{7-\\sqrt{5}}{2}$",
      "$\\dfrac{5}{2}$",
      "$3$",
      "$\\dfrac{9-\\sqrt{5}}{2}$",
      "$\\dfrac{9+\\sqrt{5}}{2}$"
    ],
    "answer": "④",
    "solution": "축이 $x=2$이고 아래로 볼록하므로 구간 $[0, a]$에 $2$가 포함되는지 여부에 따라 나눈다.\n(i) $0<a<2$일 때: $x=a$에서 최솟값을 가지므로 $(a-2)^2+a=3$, 즉 $a^2-3a+1=0$이다.\n$a=\\dfrac{3\\pm\\sqrt{5}}{2}$ 중 $0<a<2$를 만족하는 것은 $a=\\dfrac{3-\\sqrt{5}}{2}$뿐이다.\n(ii) $a\\ge 2$일 때: $x=2$에서 최솟값을 가지므로 $a=3$이다. ($3\\ge 2$ 만족)\n따라서 모든 실수 $a$의 값의 합은 $\\dfrac{3-\\sqrt{5}}{2}+3=\\dfrac{9-\\sqrt{5}}{2}$이다.",
    "questionPlan": {
      "reason": "구간 끝점 미지수 a와 축 x=2 비교 분류 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "0<a<2와 a>=2 두 경우 분류만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "구간 오른쪽 끝 a가 축 2보다 작을 때와 크거나 같을 때로 나누고 근의 범위 적합성을 판별하는 심화 문항이다.",
    "primaryMethod": "0<a<2이면 x=a에서, a>=2이면 x=2에서 최솟값 3임을 세워 범위 내 해만 합한다.",
    "decisiveStep": "0<a<2에서 나온 두 근 (3±√5)/2 중 (3+√5)/2 > 2를 제외하는 단계",
    "crossConceptKeys": [
      "CC_CASE_SPLIT",
      "CC_DOMAIN_CHECK"
    ],
    "conditionKeys": [
      "COND_BOUNDED_DOMAIN"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-037",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.7,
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
    "category": "항등식과 나머지정리 > (x-1)^2으로 나눈 나머지",
    "tags": [
      "나머지정리",
      "인수분해 공식"
    ],
    "content": "자연수 $n$에 대하여 등식 $x^n-1=(x-1)(x^{n-1}+x^{n-2}+\\cdots+x+1)$이 성립할 때, 다항식 $x^{15}+2x^5-3$을 $(x-1)^2$으로 나누었을 때의 나머지를 $R(x)$라 하자. $R(3)$의 값은? [4.7점]",
    "choices": [
      "$25$",
      "$30$",
      "$40$",
      "$50$",
      "$75$"
    ],
    "answer": "④",
    "solution": "$x^{15}+2x^5-3=(x^{15}-1)+2(x^5-1)$\n$=(x-1)\\{(x^{14}+x^{13}+\\cdots+x+1)+2(x^4+x^3+x^2+x+1)\\}$\n중괄호 안의 다항식을 $P(x)$라 하면 $P(1)=15+2(5)=25$이므로\n$P(x)=(x-1)Q(x)+25$로 쓸 수 있다.\n따라서 $x^{15}+2x^5-3=(x-1)^2Q(x)+25(x-1)$이므로 $R(x)=25(x-1)$이고, $R(3)=25(3-1)=50$이다.",
    "questionPlan": {
      "reason": "x^n-1 인수분해 항등식을 이용한 (x-1)^2 나눗셈 나머지 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "x-1로 묶은 뒤 나머지정리 적용만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수 -3을 -1과 -2로 쪼개 x-1 인수를 먼저 뽑아낸 뒤 남은 다항식에 x=1을 대입하는 문항이다.",
    "primaryMethod": "(x^15-1)+2(x^5-1)=(x-1)P(x)로 묶고 P(1)=25를 구해 나머지 25(x-1)을 얻는다.",
    "decisiveStep": "-3을 -1-2로 분리해 (x-1) 공통인수를 먼저 추출하는 단계",
    "crossConceptKeys": [
      "CC_FACTOR_THEOREM"
    ],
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
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "list",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "category": "이차방정식과 이차함수 > 이차함수의 대칭성·볼록성과 최대·최소",
    "tags": [
      "이차함수",
      "대칭성",
      "볼록성",
      "고난도"
    ],
    "content": "이차함수 $y=f(x)$가 다음 조건을 만족시킬 때, &lt;보기&gt;에서 옳은 것만을 있는 대로 고른 것은? [4.7점]<br><br>(가) $f(0)=0$<br>(나) 모든 실수 $x$에 대하여 $f(x)\\ge f(3)$이다.<br><br>&lt;보기&gt;<br>ㄱ. $f(2)\\lt f(5)\\lt f(-1)$<br>ㄴ. $0\\lt p<1$, $4\\lt q<6$인 실수 $p$, $q$에 대하여 $\\dfrac{f(p)+f(q)}{2}>f\\left(\\dfrac{p+q}{2}\\right)$<br>ㄷ. 실수 $k$에 대하여 $k\\le x\\le k+2$에서 함수 $y=f(x)$의 최댓값을 $g(k)$라 할 때, 함수 $g(k)$의 최솟값이 $-2$이면 $f(3)=-\\dfrac{9}{4}$이다.",
    "choices": [
      "ㄱ, ㄴ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ"
    ],
    "answer": "①",
    "solution": "조건 (나)에서 $x=3$일 때 최솟값을 가지므로 아래로 볼록($a>0$)이고 축은 $x=3$이다.\n조건 (가) $f(0)=0$이므로 $f(x)=ax(x-6)=a(x-3)^2-9a$ ($a>0$)이다.\nㄱ. 축 $x=3$으로부터의 거리는 $|2-3|=1$, $|5-3|=2$, $|-1-3|=4$이므로 $a>0$에서 $f(2)\\lt f(5)\\lt f(-1)$이다. (참)\nㄴ. $a>0$인 아래로 볼록 함수이므로 서로 다른 두 실수 $p$, $q$에 대하여 중점의 함숫값보다 두 함숫값의 평균이 항상 크다. (참)\nㄷ. 길이 $2$인 구간 $[k, k+2]$에서 아래로 볼록한 이차함수의 최댓값 $g(k)=\\max\\{f(k), f(k+2)\\}$는 구간이 축 $x=3$에 대칭일 때($k=2$) 최소가 된다.\n따라서 $g(2)=f(2)=f(4)=-8a=-2 \\implies a=\\dfrac{1}{4}$이고, $f(3)=-9a=-\\dfrac{9}{4}$이다. (참)\n따라서 옳은 것은 ㄱ, ㄴ, ㄷ이다.",
    "questionPlan": {
      "reason": "이차함수의 대칭성, 볼록성, 이동구간 최댓값의 최솟값을 종합 판별하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "식 설정 f(x)=ax(x-6) 후 ㄱ, ㄴ, ㄷ 논증만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "축 대칭성(ㄱ), 아래로 볼록 부등식(ㄴ), 길이 2인 이동 구간의 최댓값 함수 g(k)의 최솟값(ㄷ)을 통합 판정하는 최고난도 문항이다.",
    "primaryMethod": "f(x)=ax(x-6)(a>0)으로 두고 축 거리 비교(ㄱ), 아래로 볼록성(ㄴ), k=2 대칭위치 최솟값(ㄷ)을 판별한다.",
    "decisiveStep": "이동 구간 [k, k+2]의 최댓값 g(k)가 구간 중점 k+1=3일 때 최소가 됨을 포착하는 단계",
    "crossConceptKeys": [
      "CC_SYMMETRY",
      "CC_CONVEXITY",
      "CC_MOVING_INTERVAL"
    ],
    "conditionKeys": [
      "COND_GLOBAL_MIN"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-038",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_MODEL"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 5.0,
    "questionType": "단답형",
    "layoutTag": "grid",
    "wide": true,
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
      "주기성",
      "단답형"
    ],
    "content": "실수 $a$, $b$에 대하여 $\\dfrac{1}{i^3}+\\dfrac{1}{i^6}+\\dfrac{1}{i^9}+\\cdots+\\dfrac{1}{i^{303}}=a+bi$일 때, $a+b$의 값을 구하시오. (단, $i=\\sqrt{-1}$) [5점]",
    "choices": [],
    "answer": "$1$",
    "solution": "$\\dfrac{1}{i^3}=i$, $\\dfrac{1}{i^6}=-1$, $\\dfrac{1}{i^9}=-i$, $\\dfrac{1}{i^{12}}=1$이므로 연속한 $4$개 항의 합은 $i-1-i+1=0$이다.\n$3$부터 $303$까지 $3$의 배수는 총 $101$개이고, $101=4\\times 25+1$이므로 앞의 $100$개 항($\\dfrac{1}{i^3}$부터 $\\dfrac{1}{i^{300}}$까지)의 합은 $0$이다.\n따라서 남은 마지막 항은 $\\dfrac{1}{i^{303}}=\\dfrac{1}{i^3}=i$이므로 $a=0$, $b=1$이고 $a+b=1$이다.",
    "questionPlan": {
      "reason": "지수가 3씩 커지는 허수단위 역수의 합 단답형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "항 개수 계산과 4주기 소거만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수가 3의 배수로 진행하는 101개 항에서 4주기 소거를 적용해 마지막 1개 항만 남기는 단답형 문항이다.",
    "primaryMethod": "4개 항 합이 0임을 확인하고 항의 개수 101=4×25+1로 마지막 항 1/i^303=i만 남긴다.",
    "decisiveStep": "3부터 303까지 3의 배수 개수가 101개임을 정확히 세는 단계",
    "crossConceptKeys": [
      "CC_PERIODICITY"
    ],
    "conditionKeys": [
      "COND_COMPLEX_EQUALITY"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-025",
    "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
    "templateKey": "TPL_H1_COMPLEX_I_PERIOD"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 5.0,
    "questionType": "단답형",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "category": "이차방정식과 이차함수 > 함수 방정식과 최대·최소",
    "tags": [
      "이차함수",
      "계수비교",
      "단답형"
    ],
    "content": "이차함수 $f(x)$가 다음 조건을 만족시킬 때, $-2\\le x\\le 1$에서 함수 $f(x)$의 최댓값과 최솟값의 합을 구하시오. [5점]<br><br>(가) $f(0)=2$<br>(나) 모든 실수 $x$에 대하여 $f(x+1)-f(x)=4x+2$이다.",
    "choices": [],
    "answer": "$12$",
    "solution": "$f(0)=2$이므로 $f(x)=ax^2+bx+2$ ($a\\neq 0$)라 하자.\n$f(x+1)-f(x)=a\\{(x+1)^2-x^2\\}+b\\{(x+1)-x\\}=2ax+(a+b)$\n조건 (나)에 의하여 $2ax+(a+b)=4x+2$가 $x$에 대한 항등식이므로 $2a=4$, $a+b=2$이다.\n따라서 $a=2$, $b=0$이고 $f(x)=2x^2+2$이다.\n$-2\\le x\\le 1$에서 $x=0$일 때 최솟값 $2$, $x=-2$일 때 최댓값 $2(-2)^2+2=10$을 가지므로 합은 $2+10=12$이다.",
    "questionPlan": {
      "reason": "f(x+1)-f(x) 항등식으로 이차함수를 결정하는 단답형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "계수비교 후 제한구간 최대·최소 계산만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "f(x+1)-f(x)=4x+2 항등식으로 f(x)의 계수를 구한 뒤 [-2, 1]에서 최댓값과 최솟값의 합을 구하는 단답형 문항이다.",
    "primaryMethod": "f(x)=ax^2+bx+2를 대입해 2ax+(a+b)=4x+2로 f(x)=2x^2+2를 찾는다.",
    "decisiveStep": "f(x+1)-f(x)를 전개해 일차항·상수항 계수를 비교하는 단계",
    "crossConceptKeys": [
      "CC_IDENTITY_GROUPING"
    ],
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
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 6.0,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-06",
    "subUnitKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "conceptClusterKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "category": "이차방정식 > 이차방정식의 켤레근",
    "tags": [
      "이차방정식",
      "켤레근",
      "서술형"
    ],
    "content": "실수 $a$, $b$에 대하여 이차방정식 $3x^2+ax+b=0$의 한 근이 $\\dfrac{10}{1+3i}$일 때, $a+b$의 값을 구하는 과정을 서술하시오. (단, $i=\\sqrt{-1}$) [6점]",
    "choices": [],
    "answer": "$24$",
    "solution": "주어진 근의 분모를 실수화하면\n$\\dfrac{10}{1+3i}=\\dfrac{10(1-3i)}{(1+3i)(1-3i)}=\\dfrac{10(1-3i)}{10}=1-3i$\n$a$, $b$가 실수이므로 이차방정식 $3x^2+ax+b=0$의 다른 한 근은 켤레복소수인 $1+3i$이다.\n근과 계수의 관계에 의하여\n두 근의 합: $(1-3i)+(1+3i)=2=-\\dfrac{a}{3} \\implies a=-6$\n두 근의 곱: $(1-3i)(1+3i)=10=\\dfrac{b}{3} \\implies b=30$\n따라서 $a+b=-6+30=24$이다.",
    "questionPlan": {
      "reason": "실수화 후 실계수 이차방정식의 켤레근과 근과 계수를 쓰는 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "분모 실수화 및 근과 계수 계산만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복소수 근의 분모를 실수화해 1-3i를 얻고 실계수 조건으로 켤레근 1+3i를 잡아 a, b를 구하는 서술형 문항이다.",
    "primaryMethod": "10/(1+3i)=1-3i로 실수화한 뒤 켤레근 1+3i와 근과 계수의 관계를 적용한다.",
    "decisiveStep": "a, b가 실수라는 조건으로 켤레복소수 1+3i가 나머지 한 근임을 명시하는 단계",
    "crossConceptKeys": [
      "CC_CONJUGATE_ROOT"
    ],
    "conditionKeys": [
      "COND_REAL_COEFF"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-029",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 7.0,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": true,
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
      "넓이",
      "서술형"
    ],
    "content": "삼각형 $\\mathrm{ABC}$의 세 변의 길이 $a$, $b$, $c$ ($a\\neq b$)에 대하여 $a^3-a^2b+ab^2-b^3-ac^2+bc^2=0$이 성립한다. $a=7$, $c=25$일 때, 삼각형 $\\mathrm{ABC}$의 넓이를 구하시오. [7점]",
    "choices": [],
    "answer": "$84$",
    "solution": "주어진 식을 $c$에 대하여 내림차순으로 정리하여 인수분해하면\n$a^2(a-b)+b^2(a-b)-c^2(a-b)=0$\n$(a-b)(a^2+b^2-c^2)=0$\n$a\\neq b$이므로 $a^2+b^2=c^2$이다.\n따라서 삼각형 $\\mathrm{ABC}$는 $\\angle\\mathrm{C}=90^\\circ$인 직각삼각형이다.\n$a=7$, $c=25$이므로 $b=\\sqrt{25^2-7^2}=\\sqrt{576}=24$이고,\n구하는 넓이는 $\\dfrac{1}{2}ab=\\dfrac{1}{2}\\times 7\\times 24=84$이다.",
    "questionPlan": {
      "reason": "삼각형 세 변의 관계식 인수분해 후 넓이를 구하는 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "인수분해와 피타고라스 정리 계산만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 변의 관계식을 (a-b)(a^2+b^2-c^2)=0으로 인수분해해 직각삼각형을 밝힌 뒤 빗변 25와 한 변 7로 넓이를 구하는 서술형 문항이다.",
    "primaryMethod": "(a-b)(a^2+b^2-c^2)=0으로 인수분해하고 a≠b 조건으로 빗변 c=25인 직각삼각형의 넓이를 구한다.",
    "decisiveStep": "a≠b 조건으로 a-b≠0임을 밝혀 a^2+b^2=c^2만 남기는 단계",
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
    "category": "이차방정식과 이차함수 > 두 교점의 좌표식과 최솟값",
    "tags": [
      "이차함수",
      "직선",
      "근과 계수의 관계",
      "판별식",
      "서술형"
    ],
    "content": "이차함수 $y=x^2+2mx-3$의 그래프와 직선 $y=4x-m^2$의 그래프가 서로 다른 두 점에서 만날 때, 두 교점의 $x$좌표를 각각 $\\alpha$, $\\beta$라 하자. $(\\alpha+1)(\\beta+1)$의 최솟값을 구하시오. (단, $m$은 실수이다.) [7점]",
    "choices": [],
    "answer": "$1$",
    "solution": "$x^2+2mx-3=4x-m^2$, 즉 $x^2+2(m-2)x+(m^2-3)=0$이 서로 다른 두 실근 $\\alpha$, $\\beta$를 가져야 하므로 판별식 $D>0$이다.\n$D/4=(m-2)^2-(m^2-3)=-4m+7>0 \\implies m<\\dfrac{7}{4}$\n근과 계수의 관계에 의하여 $\\alpha+\\beta=-2(m-2)$, $\\alpha\\beta=m^2-3$이므로\n$(\\alpha+1)(\\beta+1)=\\alpha\\beta+(\\alpha+\\beta)+1=(m^2-3)-2(m-2)+1=m^2-2m+2=(m-1)^2+1$\n$m=1$은 $m<\\dfrac{7}{4}$의 범위에 속하므로 구하는 최솟값은 $1$이다.",
    "questionPlan": {
      "reason": "포물선과 직선의 교점 조건하에서 대칭식의 최솟값을 구하는 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "판별식 D>0 범위 확인과 이차식 표준형 변환만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "서로 다른 두 점 조건(D>0)으로 m의 범위 m<7/4를 먼저 구한 뒤 (α+1)(β+1)을 m의 이차식으로 정리해 범위 내 최솟값을 구하는 서술형 문항이다.",
    "primaryMethod": "D/4=-4m+7>0으로 m<7/4를 구하고 (α+1)(β+1)=(m-1)^2+1의 꼭짓점 m=1이 범위 안에 있음을 확인한다.",
    "decisiveStep": "최솟값을 구하기 전에 서로 다른 두 교점 조건 D>0에서 m<7/4의 범위를 반드시 확인하는 단계",
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_ROOT_COEFF"
    ],
    "conditionKeys": [
      "COND_TWO_DISTINCT_INTERSECTIONS"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-035",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY"
  }
];
