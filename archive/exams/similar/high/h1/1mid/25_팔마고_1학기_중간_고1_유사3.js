window.examTitle = "25_팔마고_1학기_중간_고1_유사3";
window.examDisplayTitle = "2025 팔마고 1학기 중간고사 고1 수학 유사3";
window.examMeta = {
  "stem": "25_팔마고_1학기_중간_고1_유사3",
  "sourceArchiveFile": "original/high/h1/1mid/25_팔마고_1학기_중간_고1_기출.js",
  "examFolder": "1mid",
  "grade": "고1",
  "curriculum": "2022",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 3,
  "questionCount": 23,
  "totalScore": 100.0,
  "ans_seq": [
    3,
    5,
    4,
    1,
    2,
    1,
    3,
    4,
    1,
    3,
    2,
    2,
    5,
    5,
    3,
    2,
    1,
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
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-02",
    "subUnitKey": "H22-C-02-CORE",
    "conceptClusterKey": "H22-C-02-CORE",
    "category": "인수정리와 나머지정리",
    "tags": [
      "나머지정리",
      "인수정리"
    ],
    "content": "다항식 $P(x)=x^3+ax^2+bx+6$이 $x+1$과 $x-2$로 모두 나누어떨어질 때, $P(x)$를 $x-4$로 나누었을 때의 나머지는? (단, $a, b$는 상수) [3.5점]",
    "choices": [
      "$6$",
      "$8$",
      "$10$",
      "$12$",
      "$14$"
    ],
    "answer": "③",
    "solution": "인수정리에 의하여 $P(-1)=0$, $P(2)=0$이므로\n$P(-1)=-1+a-b+6=0 \\implies a-b=-5$\n$P(2)=8+4a+2b+6=0 \\implies 2a+b=-7$\n두 식을 더하면 $3a=-12 \\implies a=-4$, $b=1$이다.\n따라서 $P(x)=x^3-4x^2+x+6$이므로 $x-4$로 나누었을 때의 나머지는\n$$P(4)=4^3-4\\cdot 4^2+4+6=10$$",
    "questionPlan": {
      "reason": "두 일차식으로 나누어떨어질 조건으로 a, b를 구한 뒤 P(4)를 계산하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "P(-1)=0, P(2)=0을 연립해 a=-4, b=1을 구하고 P(4)=10을 계산하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 인수로 나누어떨어짐을 연립해 $a=-4, b=1$을 구한 뒤 $P(4)=10$을 구하게 했다.",
    "primaryMethod": "$P(-1)=0$과 $P(2)=0$을 연립해 $a=-4, b=1$을 구한다.",
    "decisiveStep": "$P(4)=64-64+4+6=10$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-144",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-01",
    "subUnitKey": "H22-C-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H22-C-01-POLYNOMIAL_BASIC",
    "category": "곱셈 공식의 변형",
    "tags": [
      "곱셈 공식의 변형",
      "세 변수 대칭식"
    ],
    "content": "세 실수 $x, y, z$에 대하여 $x+y+z=5$, $xy+yz+zx=4$일 때, $(x-y)^2+(y-z)^2+(z-x)^2$의 값은? [3.5점]",
    "choices": [
      "$18$",
      "$20$",
      "$22$",
      "$24$",
      "$26$"
    ],
    "answer": "⑤",
    "solution": "$(x-y)^2+(y-z)^2+(z-x)^2=2(x^2+y^2+z^2-xy-yz-zx)$이다.\n한편 $x^2+y^2+z^2=(x+y+z)^2-2(xy+yz+zx)=5^2-2\\cdot 4=17$이므로\n$$2(17-4)=2\\cdot 13=26$$",
    "questionPlan": {
      "reason": "세 변수 합과 둘씩 곱의 합으로 차의 제곱합을 구하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "x^2+y^2+z^2=17을 구한 뒤 2(17-4)=26을 계산하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "구하는 식을 $(x-y)^2+(y-z)^2+(z-x)^2$으로 바꾸어 $26$을 계산하게 했다.",
    "primaryMethod": "$(x-y)^2+(y-z)^2+(z-x)^2=2(x^2+y^2+z^2-xy-yz-zx)$로 변형한다.",
    "decisiveStep": "$x^2+y^2+z^2=25-8=17$을 대입해 $26$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_NUMBER"
    ],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-136",
    "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
    "templateKey": "TPL_H1_FORMULA_SYMMETRIC"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_EQUATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_EQUATION",
    "category": "이차방정식의 판별식",
    "tags": [
      "이차방정식",
      "판별식",
      "허근"
    ],
    "content": "이차방정식 $x^2-4x+3k-5=0$이 서로 다른 두 허근을 갖도록 하는 자연수 $k$의 최솟값은? [3.5점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "④",
    "solution": "이차방정식 $x^2-4x+3k-5=0$이 서로 다른 두 허근을 가지므로 판별식을 $D$라 하면\n$$\\dfrac{D}{4}=(-2)^2-(3k-5)=9-3k<0 \\implies k>3$$\n따라서 조건을 만족시키는 자연수 $k$의 최솟값은 $4$이다.",
    "questionPlan": {
      "reason": "서로 다른 두 허근 조건 D/4<0에서 자연수 k의 최솟값을 구하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "D/4=9-3k<0에서 k>3을 얻어 최솟값 4를 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "서로 다른 두 허근 조건 $9-3k<0$에서 자연수 최솟값 $4$를 구하게 했다.",
    "primaryMethod": "짝수 판별식 $\\dfrac{D}{4}=4-(3k-5)<0$을 세운다.",
    "decisiveStep": "$k>3$을 만족시키는 가장 작은 자연수 $4$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-161",
    "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
    "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE"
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
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-01",
    "subUnitKey": "H22-C-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H22-C-01-POLYNOMIAL_BASIC",
    "category": "다항식의 나눗셈과 항등식",
    "tags": [
      "다항식의 나눗셈",
      "나머지정리"
    ],
    "content": "다항식 $P(x)$를 $x^2+x-1$로 나누었을 때의 몫이 $2x-3$이고 나머지가 $4x-5$일 때, $P(x)$를 $x+2$로 나누었을 때의 나머지는? [3.7점]",
    "choices": [
      "$-20$",
      "$-18$",
      "$-16$",
      "$-14$",
      "$-12$"
    ],
    "answer": "①",
    "solution": "다항식의 나눗셈 관계식에서\n$$P(x)=(x^2+x-1)(2x-3)+4x-5$$\n$P(x)$를 $x+2$로 나누었을 때의 나머지는 $P(-2)$이므로\n$$P(-2)=\\{(-2)^2+(-2)-1\\}\\{2(-2)-3\\}+4(-2)-5=1\\cdot(-7)-13=-20$$",
    "questionPlan": {
      "reason": "나눗셈 항등식으로 P(x)를 세운 뒤 나머지정리 P(-2)를 구하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "P(x)=(x^2+x-1)(2x-3)+4x-5에 x=-2를 대입해 -20을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "몫 $2x-3$, 나머지 $4x-5$를 대입해 $P(-2)=-20$을 구하게 했다.",
    "primaryMethod": "$P(x)=(x^2+x-1)(2x-3)+4x-5$로 식을 세운다.",
    "decisiveStep": "$x=-2$를 대입해 $P(-2)=-7-13=-20$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-139",
    "problemTypeKey": "PT_H1_POLY_DIVISION",
    "templateKey": "TPL_H1_POLY_DIVISION_EXECUTION"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-04",
    "subUnitKey": "H22-C-04-COMPLEX_BASIC",
    "conceptClusterKey": "H22-C-04-COMPLEX_BASIC",
    "category": "복소수의 상등",
    "tags": [
      "복소수",
      "켤레복소수"
    ],
    "content": "복소수 $z=a+bi$ ($a, b$는 실수)에 대하여 $(3-i)z+(1+2i)\\overline{z}=5$가 성립할 때, $a^2+b^2$의 값은? (단, $i=\\sqrt{-1}$이고, $\\overline{z}$는 $z$의 켤레복소수이다.) [3.7점]",
    "choices": [
      "$2$",
      "$5$",
      "$8$",
      "$10$",
      "$13$"
    ],
    "answer": "②",
    "solution": "$z=a+bi$에서 $\\overline{z}=a-bi$이므로 주어진 식의 좌변을 정리하면\n$$(3-i)(a+bi)+(1+2i)(a-bi)=(3a+b)+(3b-a)i+(a+2b)+(2a-b)i$$\n$$=(4a+3b)+(a+2b)i$$\n이 식이 $5=5+0i$와 같고 $a, b$가 실수이므로\n$4a+3b=5$, $a+2b=0$\n$a=-2b$를 첫째 식에 대입하면 $-8b+3b=-5b=5 \\implies b=-1$, $a=2$이다.\n따라서 $a^2+b^2=2^2+(-1)^2=5$이다.",
    "questionPlan": {
      "reason": "z와 켤레복소수 z바의 일차결합 등식에서 실수부와 허수부 비교로 a, b를 구하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "좌변을 (4a+3b)+(a+2b)i로 정리해 a=2, b=-1을 구하고 a^2+b^2=5를 계산하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "우변이 실수 $5$인 복소수 항등식에서 $a=2, b=-1$을 구해 $a^2+b^2=5$를 계산하게 했다.",
    "primaryMethod": "$z=a+bi, \\overline{z}=a-bi$를 대입해 $(4a+3b)+(a+2b)i=5$로 정리한다.",
    "decisiveStep": "$4a+3b=5, a+2b=0$에서 $a=2, b=-1$을 구해 $a^2+b^2=5$를 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-155",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_EQUATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_EQUATION",
    "category": "근과 계수의 관계",
    "tags": [
      "이차방정식",
      "근과 계수의 관계"
    ],
    "content": "이차방정식 $x^2-5x+3=0$의 두 근을 $\\alpha, \\beta$라 할 때, $\\dfrac{\\alpha}{\\beta+1}+\\dfrac{\\beta}{\\alpha+1}$의 값은? [3.7점]",
    "choices": [
      "$\\dfrac{8}{3}$",
      "$3$",
      "$\\dfrac{10}{3}$",
      "$\\dfrac{11}{3}$",
      "$4$"
    ],
    "answer": "①",
    "solution": "근과 계수의 관계에 의하여 $\\alpha+\\beta=5$, $\\alpha\\beta=3$이다.\n주어진 식을 통분하여 정리하면\n$$\\dfrac{\\alpha}{\\beta+1}+\\dfrac{\\beta}{\\alpha+1}=\\dfrac{\\alpha(\\alpha+1)+\\beta(\\beta+1)}{(\\alpha+1)(\\beta+1)}=\\dfrac{(\\alpha^2+\\beta^2)+(\\alpha+\\beta)}{\\alpha\\beta+(\\alpha+\\beta)+1}$$\n여기서 $\\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta=5^2-2\\cdot 3=19$이므로\n$$\\dfrac{19+5}{3+5+1}=\\dfrac{24}{9}=\\dfrac{8}{3}$$",
    "questionPlan": {
      "reason": "두 근을 이용한 분수식의 합을 통분과 근과 계수의 관계로 계산하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "통분 후 알파+베타=5, 알파베타=3, 제곱합=19를 대입해 8/3을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분모에 $+1$을 포함한 분수식 $\\frac{\\alpha}{\\beta+1}+\\frac{\\beta}{\\alpha+1}$의 값 $\\frac{8}{3}$을 구하게 했다.",
    "primaryMethod": "두 분수식을 통분해 $\\dfrac{(\\alpha^2+\\beta^2)+(\\alpha+\\beta)}{\\alpha\\beta+(\\alpha+\\beta)+1}$로 정리한다.",
    "decisiveStep": "$\\alpha+\\beta=5, \\alpha\\beta=3$과 $\\alpha^2+\\beta^2=19$를 대입해 $\\dfrac{8}{3}$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-162",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-03",
    "subUnitKey": "H22-C-03-FACTORIZATION",
    "conceptClusterKey": "H22-C-03-FACTORIZATION",
    "category": "치환을 이용한 인수분해",
    "tags": [
      "인수분해",
      "치환"
    ],
    "content": "다항식 $(x^2+3x-1)(x^2+3x-3)-15$가 $(x+a)(x+b)(x^2+3x+c)$로 인수분해될 때, 세 정수 $a, b, c$에 대하여 $a+b+c$의 값은? [4.0점]",
    "choices": [
      "$-7$",
      "$-5$",
      "$-3$",
      "$-1$",
      "$1$"
    ],
    "answer": "③",
    "solution": "$t=x^2+3x$로 치환하면\n$$(t-1)(t-3)-15=t^2-4t-12=(t+2)(t-6)$$\n원래 식으로 돌아가면\n$$(x^2+3x+2)(x^2+3x-6)=(x+1)(x+2)(x^2+3x-6)$$\n$x^2+3x-6$의 판별식은 $33$으로 완전제곱수가 아니므로 이 식은 정수 계수의 두 일차식으로 인수분해되지 않는다. 따라서 $\\{a, b\\}=\\{1, 2\\}$, $c=-6$이므로 $a+b+c=1+2+(-6)=-3$이다.",
    "questionPlan": {
      "reason": "공통부분 x^2+3x를 치환해 사차다항식을 인수분해하고 계수 합을 구하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "t=x^2+3x 치환으로 (t+2)(t-6)을 구해 (x+1)(x+2)(x^2+3x-6)에서 합 -3을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "치환 후 한 이차식이 $(x+1)(x+2)$로 한 번 더 분해되도록 설계해 $a+b+c=-3$을 구하게 했다.",
    "primaryMethod": "$t=x^2+3x$로 치환해 $(t+2)(t-6)$으로 인수분해한다.",
    "decisiveStep": "$x^2+3x+2=(x+1)(x+2)$로 추가 분해해 $a+b+c=1+2-6=-3$을 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-147",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_STANDARD"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "category": "이차함수와 직선의 교점",
    "tags": [
      "이차함수와 직선",
      "근과 계수의 관계"
    ],
    "content": "이차함수 $y=2x^2-5x+1$의 그래프와 직선 $y=3x-2$가 만나는 서로 다른 두 점의 $x$좌표를 각각 $\\alpha, \\beta$라 할 때, $\\alpha^2+\\beta^2$의 값은? [4.0점]",
    "choices": [
      "$10$",
      "$11$",
      "$12$",
      "$13$",
      "$14$"
    ],
    "answer": "④",
    "solution": "두 교점의 $x$좌표 $\\alpha, \\beta$는 이차방정식 $2x^2-5x+1=3x-2$, 즉\n$$2x^2-8x+3=0$$\n의 두 실근이다.\n근과 계수의 관계에 의하여 $\\alpha+\\beta=4$, $\\alpha\\beta=\\dfrac{3}{2}$이므로\n$$\\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta=4^2-2\\cdot\\dfrac{3}{2}=16-3=13$$",
    "questionPlan": {
      "reason": "이차함수와 직선의 연립방정식에서 교점 x좌표의 제곱합을 구하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "2x^2-8x+3=0에서 합 4, 곱 3/2를 이용해 제곱합 13을 계산하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "연립식 $2x^2-8x+3=0$의 두 근의 제곱합 $13$을 근과 계수의 관계로 구하게 했다.",
    "primaryMethod": "$2x^2-5x+1=3x-2$를 정리해 $2x^2-8x+3=0$을 얻는다.",
    "decisiveStep": "$\\alpha+\\beta=4, \\alpha\\beta=\\dfrac{3}{2}$에서 $\\alpha^2+\\beta^2=13$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-168",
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
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-02",
    "subUnitKey": "H22-C-02-CORE",
    "conceptClusterKey": "H22-C-02-CORE",
    "category": "조건부 항등식",
    "tags": [
      "항등식",
      "이차식"
    ],
    "content": "등식 $2x-y=k$를 만족시키는 모든 실수 $x, y$에 대하여 등식 $2x^2+axy+by^2-9x+9=0$이 항상 성립할 때, 세 정수 $a, b, k$에 대하여 $a+b+k$의 값은? [4.0점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "①",
    "solution": "$2x-y=k$에서 $y=2x-k$를 등식 $2x^2+axy+by^2-9x+9=0$에 대입하면\n$$2x^2+ax(2x-k)+b(2x-k)^2-9x+9=0$$\n$x$에 대하여 정리하면\n$$(2+2a+4b)x^2-(ak+4bk+9)x+(bk^2+9)=0$$\n이 등식이 모든 실수 $x$에 대하여 성립하므로 $x$에 대한 항등식이다.\n따라서 $2+2a+4b=0$, $ak+4bk+9=0$, $bk^2+9=0$이다.\n$a=-1-2b$를 $ak+4bk+9=0$에 대입하면 $(2b-1)k=-9$이다.\n여기에 $k$를 곱하고 $bk^2=-9$를 대입하면 $2(-9)-k^2=-9k \\implies k^2-9k+18=(k-3)(k-6)=0$이다.\n$k=6$이면 $b=-\\dfrac{1}{4}$이 되어 정수가 아니므로 $k=3$이다.\n따라서 $b=-1$, $a=1$이므로 $a+b+k=1+(-1)+3=3$이다.",
    "questionPlan": {
      "reason": "등식 2x-y=k를 대입해 x에 대한 항등식을 만들고 정수 a, b, k를 구하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "k^2-9k+18=0에서 정수 조건으로 k=3, b=-1, a=1을 결정해 합 3을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정수 조건을 결합해 $k^2-9k+18=0$의 두 해 중 유일한 정수해 $(a,b,k)=(1,-1,3)$을 찾게 했다.",
    "primaryMethod": "$y=2x-k$를 대입한 식이 $x$에 대한 항등식임을 이용해 계수를 모두 $0$으로 둔다.",
    "decisiveStep": "$k^2-9k+18=0$에서 정수 조건을 만족시키는 $k=3, b=-1, a=1$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_NUMBER",
      "COND_INTEGER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-140",
    "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
    "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_EQUATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_EQUATION",
    "category": "매개변수 이차방정식의 중근",
    "tags": [
      "이차방정식",
      "판별식",
      "중근"
    ],
    "content": "$x$에 대한 이차방정식 $(x^2+4x+5)k+x^2-2x-3=0$이 중근을 갖도록 하는 모든 실수 $k$의 값의 합은? [4.3점]",
    "choices": [
      "$-10$",
      "$-8$",
      "$-6$",
      "$-4$",
      "$-2$"
    ],
    "answer": "③",
    "solution": "주어진 식을 $x$에 대하여 내림차순으로 정리하면\n$$(k+1)x^2+2(2k-1)x+(5k-3)=0$$\n이차방정식이므로 $k\\neq -1$이고, 중근을 가지므로 판별식을 $D$라 하면\n$$\\dfrac{D}{4}=(2k-1)^2-(k+1)(5k-3)=0$$\n$$(4k^2-4k+1)-(5k^2+2k-3)=-k^2-6k+4=0 \\implies k^2+6k-4=0$$\n이 이차방정식의 판별식은 $3^2-(-4)=13>0$이고 $k=-1$은 근이 아니므로($1-6-4\\neq 0$), 두 근은 모두 조건을 만족시키는 실수이다.\n따라서 근과 계수의 관계에 의하여 모든 실수 $k$의 값의 합은 $-6$이다.",
    "questionPlan": {
      "reason": "k를 포함한 이차방정식이 중근을 가질 조건 D/4=0에서 모든 실수 k의 합을 구하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "D/4=0을 정리한 k^2+6k-4=0의 두 실근 합 -6을 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차항 계수 $k+1\\neq 0$ 확인과 판별식 $k^2+6k-4=0$의 합 $-6$을 구하게 했다.",
    "primaryMethod": "$x$에 대한 내림차순으로 정리하고 $k\\neq -1$ 조건에서 $\\dfrac{D}{4}=0$을 세운다.",
    "decisiveStep": "$k^2+6k-4=0$이 서로 다른 두 실근을 가짐을 확인하고 합 $-6$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-161",
    "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
    "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-04",
    "subUnitKey": "H22-C-04-COMPLEX_ROOT",
    "conceptClusterKey": "H22-C-04-COMPLEX_ROOT",
    "category": "삼차방정식의 허근 성질",
    "tags": [
      "복소수",
      "삼차방정식의 허근",
      "켤레복소수"
    ],
    "content": "삼차방정식 $x^3=1$의 한 허근을 $\\omega$라 할 때, $\\dfrac{\\omega}{1+\\omega^2}+\\dfrac{\\overline{\\omega}}{1+\\overline{\\omega}^2}+\\omega^{20}+\\overline{\\omega}^{20}$의 값은? (단, $\\overline{\\omega}$는 $\\omega$의 켤레복소수이다.) [4.3점]",
    "choices": [
      "$-4$",
      "$-3$",
      "$-2$",
      "$-1$",
      "$0$"
    ],
    "answer": "②",
    "solution": "$x^3-1=(x-1)(x^2+x+1)=0$의 한 허근이 $\\omega$이므로 $\\overline{\\omega}$도 $x^2+x+1=0$의 근이다.\n따라서 $\\omega^3=1$, $\\omega^2+\\omega+1=0$, $\\overline{\\omega}^2+\\overline{\\omega}+1=0$이고,\n근과 계수의 관계에 의하여 $\\omega+\\overline{\\omega}=-1$, $\\omega\\overline{\\omega}=1$이다.\n$1+\\omega^2=-\\omega$, $1+\\overline{\\omega}^2=-\\overline{\\omega}$이므로\n$$\\dfrac{\\omega}{1+\\omega^2}+\\dfrac{\\overline{\\omega}}{1+\\overline{\\omega}^2}=\\dfrac{\\omega}{-\\omega}+\\dfrac{\\overline{\\omega}}{-\\overline{\\omega}}=-1+(-1)=-2$$\n또한 $\\omega^{20}=(\\omega^3)^6\\omega^2=\\omega^2$, $\\overline{\\omega}^{20}=\\overline{\\omega}^2$이므로\n$$\\omega^{20}+\\overline{\\omega}^{20}=\\omega^2+\\overline{\\omega}^2=(\\omega+\\overline{\\omega})^2-2\\omega\\overline{\\omega}=(-1)^2-2\\cdot 1=-1$$\n따라서 구하는 값은 $-2+(-1)=-3$이다.",
    "questionPlan": {
      "reason": "x^3=1의 허근 오메가와 켤레오메가의 항등식을 이용해 식의 값을 구하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "1+w^2=-w와 w^20=w^2을 이용해 -2+(-1)=-3을 계산하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x^3=1$의 허근 $\\omega$에 대해 분수식과 $20$제곱 합을 결합해 $-3$을 계산하게 했다.",
    "primaryMethod": "$1+\\omega^2=-\\omega$와 $1+\\overline{\\omega}^2=-\\overline{\\omega}$를 대입해 앞 두 항의 합 $-2$를 구한다.",
    "decisiveStep": "$\\omega^{20}+\\overline{\\omega}^{20}=\\omega^2+\\overline{\\omega}^2=-1$을 더해 $-3$을 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-301",
    "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
    "templateKey": "TPL_H1_COMPLEX_ROOT_OF_UNITY_PERIOD"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-SYSTEM_OF_EQUATIONS",
    "conceptClusterKey": "H22-C-06-SYSTEM_OF_EQUATIONS",
    "category": "대칭식 연립이차방정식",
    "tags": [
      "연립방정식",
      "대칭식"
    ],
    "content": "연립방정식 $\\begin{cases} x+y+xy=1 \\\\ x^2+y^2=13 \\end{cases}$을 만족시키는 두 실수 $x, y$에 대하여 $|x-y|$의 최댓값은? [4.3점]",
    "choices": [
      "$1$",
      "$\\sqrt{17}$",
      "$5$",
      "$\\sqrt{29}$",
      "$6$"
    ],
    "answer": "②",
    "solution": "$u=x+y$, $v=xy$라 하면 주어진 연립방정식은\n$u+v=1$, $u^2-2v=13$\n$v=1-u$를 둘째 식에 대입하면\n$$u^2-2(1-u)=13 \\implies u^2+2u-15=0 \\implies (u-3)(u+5)=0$$\n(i) $u=3, v=-2$일 때: $x, y$는 $t^2-3t-2=0$의 두 근이며 판별식 $9+8=17>0$이므로 실수이다.\n이때 $(x-y)^2=(x+y)^2-4xy=3^2-4(-2)=17$이므로 $|x-y|=\\sqrt{17}$이다.\n(ii) $u=-5, v=6$일 때: $x, y$는 $t^2+5t+6=0$의 두 근이며 판별식 $25-24=1>0$이므로 실수이다.\n이때 $(x-y)^2=(-5)^2-4\\cdot 6=1$이므로 $|x-y|=1$이다.\n따라서 $|x-y|$의 최댓값은 $\\sqrt{17}$이다.",
    "questionPlan": {
      "reason": "대칭식 연립방정식을 x+y=u, xy=v로 치환해 풀고 실수해 조건 확인 후 |x-y| 최댓값을 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "(u,v)=(3,-2), (-5,6) 모두 실수해를 가짐을 판별식으로 확인하고 |x-y|의 최댓값 sqrt(17)을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 대칭해 쌍 모두 실근을 갖도록 설계해 $|x-y|$의 최댓값 $\\sqrt{17}$을 비교 선택하게 했다.",
    "primaryMethod": "$x+y=u, xy=v$로 치환해 $(u, v)=(3, -2), (-5, 6)$을 구한다.",
    "decisiveStep": "두 경우 모두 실수 $x, y$가 존재함을 확인하고 $|x-y|$ 중 큰 값 $\\sqrt{17}$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_NUMBER"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-175",
    "problemTypeKey": "PT_H1_SYSTEM_EQUATION",
    "templateKey": "TPL_H1_SYSTEM_BRANCH_COMMON_ROOT"
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-02",
    "subUnitKey": "H22-C-02-CORE",
    "conceptClusterKey": "H22-C-02-CORE",
    "category": "몫의 나눗셈과 다항식 결정",
    "tags": [
      "나머지정리",
      "다항식의 나눗셈"
    ],
    "content": "최고차항의 계수가 $1$인 삼차다항식 $P(x)$가 다음 조건을 모두 만족시킬 때, $P(3)$의 값은? [4.5점]<br>(가) $P(x)$를 $x-2$로 나누었을 때의 몫은 $Q(x)$이고 나머지는 $5$이다.<br>(나) $Q(x)$를 $x^2+x+1$로 나누었을 때의 나머지는 $-2$이다.",
    "choices": [
      "$8$",
      "$10$",
      "$12$",
      "$14$",
      "$16$"
    ],
    "answer": "⑤",
    "solution": "$P(x)$가 최고차항의 계수가 $1$인 삼차다항식이므로 $x-2$로 나누었을 때의 몫 $Q(x)$는 최고차항의 계수가 $1$인 이차다항식이다.\n조건 (나)에서 $Q(x)$를 $x^2+x+1$로 나누었을 때의 몫은 $1$이고 나머지가 $-2$이므로\n$$Q(x)=(x^2+x+1)-2=x^2+x-1$$\n조건 (가)에 의하여\n$$P(x)=(x-2)(x^2+x-1)+5$$\n따라서 $P(3)=(3-2)(3^2+3-1)+5=1\\cdot 11+5=16$이다.",
    "questionPlan": {
      "reason": "최고차항 계수가 1인 삼차다항식의 몫 Q(x)를 조건 (나)로 결정해 P(3)을 구하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "Q(x)=x^2+x-1을 구해 P(x)=(x-2)(x^2+x-1)+5에서 P(3)=16을 계산하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "몫 $Q(x)$가 최고차항 계수 $1$인 이차식임을 이용해 $Q(x)=x^2+x-1$과 $P(3)=16$을 구하게 했다.",
    "primaryMethod": "$Q(x)$가 최고차항의 계수가 $1$인 이차식임을 이용해 $Q(x)=(x^2+x+1)-2$를 구한다.",
    "decisiveStep": "$P(x)=(x-2)(x^2+x-1)+5$에 $x=3$을 대입해 $16$을 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_LEADING_COEFF_1"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-143",
    "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
    "templateKey": null
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-04",
    "subUnitKey": "H22-C-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H22-C-04-COMPLEX_OPERATION",
    "category": "복소수 거듭제곱의 합",
    "tags": [
      "복소수",
      "허수단위 i의 거듭제곱"
    ],
    "content": "복소수 $z=\\dfrac{1+i}{\\sqrt{2}}$에 대하여 $z^2+2z^4+3z^6+\\cdots+16z^{32}=a+bi$일 때, 두 실수 $a, b$에 대하여 $a+b$의 값은? (단, $i=\\sqrt{-1}$) [4.5점]",
    "choices": [
      "$-16$",
      "$-8$",
      "$-4$",
      "$-2$",
      "$0$"
    ],
    "answer": "⑤",
    "solution": "$z=\\dfrac{1+i}{\\sqrt{2}}$에서 $z^2=\\dfrac{(1+i)^2}{2}=\\dfrac{2i}{2}=i$이다.\n따라서 주어진 식은\n$$i+2i^2+3i^3+4i^4+\\cdots+16i^{16}$$\n연속한 $4$개 항씩 묶으면 정수 $m\\ge 0$에 대하여\n$$(4m+1)i+(4m+2)i^2+(4m+3)i^3+(4m+4)i^4=2-2i$$\n$16=4\\times 4$이므로 $2-2i$가 $4$번 더해져\n$$a+bi=4(2-2i)=8-8i$$\n따라서 $a=8, b=-8$이므로 $a+b=8+(-8)=0$이다.",
    "questionPlan": {
      "reason": "z=(1+i)/sqrt(2)의 제곱이 i임을 이용해 16항의 합을 구하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "z^2=i를 대입해 4개 항씩 묶은 4(2-2i)=8-8i에서 a+b=0을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$z^2=i$로 전환한 뒤 $16$항 합이 $8-8i$로 $a+b=0$이 되도록 구성했다.",
    "primaryMethod": "$z^2=\\dfrac{(1+i)^2}{2}=i$를 구해 주어진 식을 $i$의 거듭제곱 합으로 바꾼다.",
    "decisiveStep": "연속한 $4$개 항의 합 $2-2i$를 $4$번 더해 $a=8, b=-8$의 합 $0$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-158",
    "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
    "templateKey": "TPL_H1_COMPLEX_I_PERIOD"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_EQUATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_EQUATION",
    "category": "켤레근과 이차함수의 접선",
    "tags": [
      "이차방정식",
      "켤레근",
      "이차함수와 x축"
    ],
    "content": "계수가 실수인 이차방정식 $x^2+ax+b=0$의 한 근이 $\\dfrac{10}{3+i}$일 때, 이차함수 $y=x^2-bx+a+k$의 그래프가 $x$축과 접하도록 하는 실수 $k$의 값은? (단, $i=\\sqrt{-1}$) [4.5점]",
    "choices": [
      "$27$",
      "$29$",
      "$31$",
      "$33$",
      "$35$"
    ],
    "answer": "③",
    "solution": "분모의 실수화를 이용하면\n$$\\dfrac{10}{3+i}=\\dfrac{10(3-i)}{(3+i)(3-i)}=\\dfrac{10(3-i)}{10}=3-i$$\n계수가 실수인 이차방정식의 한 근이 $3-i$이므로 다른 한 근은 $3+i$이다.\n근과 계수의 관계에 의하여\n$a=-\\{(3-i)+(3+i)\\}=-6$, $b=(3-i)(3+i)=9+1=10$\n이차함수 $y=x^2-10x-6+k$의 그래프가 $x$축과 접하므로 이차방정식 $x^2-10x-6+k=0$의 판별식 $D$에 대하여\n$$\\dfrac{D}{4}=(-5)^2-(-6+k)=25+6-k=31-k=0 \\implies k=31$$",
    "questionPlan": {
      "reason": "실수 계수 이차방정식의 켤레근 성질로 a, b를 구한 뒤 이차함수가 x축에 접할 조건으로 k를 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "3-i와 3+i에서 a=-6, b=10을 구하고 x^2-10x-6+k=0의 판별식 D/4=31-k=0으로 k=31을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "한 근 $\\frac{10}{3+i}=3-i$에서 $a=-6, b=10$을 구하고 $x$축과 접할 $k=31$을 구하게 했다.",
    "primaryMethod": "한 근을 $3-i$로 정리하고 켤레근 $3+i$를 이용해 $a=-6, b=10$을 구한다.",
    "decisiveStep": "$x^2-10x-6+k=0$의 판별식 $\\dfrac{D}{4}=31-k=0$에서 $k=31$을 구한다.",
    "crossConceptKeys": [
      "CC_QF_X_INTERCEPT"
    ],
    "conditionKeys": [
      "COND_REAL_COEFF"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-164",
    "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
    "templateKey": "TPL_H1_COMPLEX_CONJUGATE_ROOT_EQUATION"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_EQUATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_EQUATION",
    "category": "판별식 연립과 정수 순서쌍",
    "tags": [
      "이차방정식",
      "판별식",
      "순서쌍"
    ],
    "content": "$-20\\le m\\le 20$, $-20\\le n\\le 20$인 두 정수 $m, n$에 대하여 다음 조건을 모두 만족시키는 순서쌍 $(m, n)$의 개수는? [4.8점]<br>(가) 이차방정식 $x^2+2mx+n=0$은 중근을 갖는다.<br>(나) 이차방정식 $x^2+2nx+m+6=0$은 서로 다른 두 실근을 갖는다.",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "②",
    "solution": "조건 (가)에서 $x^2+2mx+n=0$이 중근을 가지므로\n$$\\dfrac{D_1}{4}=m^2-n=0 \\implies n=m^2$$\n$-20\\le n\\le 20$이므로 $m^2\\le 20$을 만족시키는 정수 $m$은 $-4, -3, -2, -1, 0, 1, 2, 3, 4$이다.\n조건 (나)에서 $x^2+2nx+m+6=0$이 서로 다른 두 실근을 가지므로\n$$\\dfrac{D_2}{4}=n^2-(m+6)>0 \\implies m^4>m+6$$\n각 정수 $m$에 대하여 확인하면\n- $m=0$: $0>6$ (거짓)\n- $m=1$: $1>7$ (거짓)\n- $m=-1$: $1>5$ (거짓)\n- $m=\\pm 2$: $16>8, 16>4$ (모두 참)\n- $m=\\pm 3$: $81>9, 81>3$ (모두 참)\n- $m=\\pm 4$: $256>10, 256>2$ (모두 참)\n따라서 조건을 만족시키는 순서쌍 $(m, n)$은 $m=\\pm 2, \\pm 3, \\pm 4$일 때의 $6$개이다.",
    "questionPlan": {
      "reason": "중근 n=m^2과 서로 다른 두 실근 m^4>m+6 조건을 만족하는 정수 순서쌍 개수를 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "m^2<=20인 9개 정수 중 m^4>m+6을 만족하는 +-2, +-3, +-4의 6개를 찾는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부등식 $m^4>m+6$의 경계에서 $m=0, \\pm 1$이 탈락해 순서쌍 $6$개를 찾게 했다.",
    "primaryMethod": "조건 (가)에서 $n=m^2$을 얻고 $-20\\le m^2\\le 20$으로 후보 $m\\in\\{0,\\pm 1,\\pm 2,\\pm 3,\\pm 4\\}$를 좁힌다.",
    "decisiveStep": "조건 (나)의 $m^4>m+6$을 만족시키는 $m=\\pm 2, \\pm 3, \\pm 4$의 $6$쌍을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-161",
    "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
    "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_APPLICATION",
    "category": "이등변삼각형 내접 직사각형",
    "tags": [
      "이차함수",
      "최댓값",
      "도형의 닮음"
    ],
    "content": "밑변의 길이 $\\overline{BC}=10$이고 높이가 $8$인 이등변삼각형 $ABC$ ($\\overline{AB}=\\overline{AC}$) 내부에 한 변이 선분 $BC$ 위에 놓이도록 직사각형 $PQRS$를 내접시키려고 한다. 직사각형 $PQRS$의 넓이가 최대일 때, 이 직사각형의 둘레의 길이는? [4.8점] ",
    "choices": [
      "$18$",
      "$20$",
      "$22$",
      "$24$",
      "$26$"
    ],
    "answer": "①",
    "solution": "직사각형 $PQRS$의 가로의 길이를 $\\overline{QR}=x$, 세로의 길이를 $\\overline{PQ}=y$ ($0<x<10, 0<y<8$)라 하자.\n$\\triangle APS \\sim \\triangle ABC$이므로 높이와 밑변의 비로부터\n$$(8-y):8=x:10 \\implies 8x=10(8-y) \\implies y=8-\\dfrac{4}{5}x$$\n직사각형 $PQRS$의 넓이 $S$는\n$$S=xy=x\\left(8-\\dfrac{4}{5}x\\right)=-\\dfrac{4}{5}x^2+8x=-\\dfrac{4}{5}(x-5)^2+20$$\n따라서 $x=5$일 때 넓이 $S$가 최대이고, 이때 $y=8-\\dfrac{4}{5}\\cdot 5=4$이다.\n그러므로 구하는 직사각형의 둘레의 길이는 $2(x+y)=2(5+4)=18$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_팔마고_1학기_중간_고1_유사3_plans/q17-problem.plan.json"
    },
    "solutionPlan": {
      "reason": "닮음 (8-y):8=x:10으로 넓이 S=-4/5(x-5)^2+20의 최대일 때 x=5, y=4에서 둘레 18을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑변 $10$, 높이 $8$의 이등변삼각형과 내접 직사각형 SVG를 제시하고 넓이 최대 시 둘레 $18$을 구하게 했다.",
    "primaryMethod": "삼각형의 닮음으로 $y=8-\\dfrac{4}{5}x$를 구해 넓이 $S=-\\dfrac{4}{5}(x-5)^2+20$을 세운다.",
    "decisiveStep": "넓이가 최대일 때 $x=5, y=4$에서 둘레의 길이 $18$을 구한다.",
    "crossConceptKeys": [
      "CC_SIMILARITY"
    ],
    "conditionKeys": [
      "COND_GEOMETRIC_LENGTH"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "image": "assets/images/25_팔마고_1학기_중간_고1_유사3/q17-problem.svg",
    "rpmPrimaryRecordId": "H1-RPM-171",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_MODEL"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 5.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-02",
    "subUnitKey": "H22-C-02-CORE",
    "conceptClusterKey": "H22-C-02-CORE",
    "category": "항등식과 제곱합 실수 조건",
    "tags": [
      "항등식",
      "나머지정리",
      "인수정리"
    ],
    "content": "최고차항의 계수가 $1$인 이차다항식 $Q(x)$와 다항식 $P(x)$가 모든 실수 $x$에 대하여 $\\{Q(x)\\}^2+\\{Q(x+2)\\}^2=(x+1)P(x)$를 만족시킨다. $P(x)$를 $Q(x)$로 나누었을 때의 나머지를 $R(x)$라 할 때, $R(2)$의 값은? (단, $P(x)$와 $Q(x)$의 모든 계수는 실수이다.) [5.2점]",
    "choices": [
      "$36$",
      "$40$",
      "$44$",
      "$48$",
      "$52$"
    ],
    "answer": "④",
    "solution": "주어진 항등식의 양변에 $x=-1$을 대입하면\n$$\\{Q(-1)\\}^2+\\{Q(1)\\}^2=0$$\n$Q(x)$의 모든 계수가 실수이므로 $Q(-1)$과 $Q(1)$은 모두 실수이다.\n따라서 $Q(-1)=0$이고 $Q(1)=0$이다.\n$Q(x)$는 최고차항의 계수가 $1$인 이차다항식이므로\n$$Q(x)=(x+1)(x-1)=x^2-1$$\n그러면 $Q(x+2)=(x+3)(x+1)$이므로\n$$\\{Q(x)\\}^2+\\{Q(x+2)\\}^2=(x+1)^2\\{(x-1)^2+(x+3)^2\\}=(x+1)^2(2x^2+4x+10)$$\n우변 $(x+1)P(x)$와 비교하면\n$$P(x)=(x+1)(2x^2+4x+10)=2x^3+6x^2+14x+10$$\n$P(x)$를 $Q(x)=x^2-1$로 나누었을 때의 나머지 $R(x)$는 일차 이하의 다항식이므로 $x^2=1$을 대입해 구할 수 있다.\n$$R(x)=2x(1)+6(1)+14x+10=16x+16$$\n따라서 $R(2)=16\\cdot 2+16=48$이다.",
    "questionPlan": {
      "reason": "x=-1 대입 후 실수 제곱합=0 성질로 Q(x)를 결정하고 P(x)를 Q(x)로 나눈 나머지를 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "Q(-1)=Q(1)=0에서 Q(x)=x^2-1, P(x)=2x^3+6x^2+14x+10을 구해 R(x)=16x+16, R(2)=48을 계산하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인수 $(x+1)$을 이용해 $Q(x)=x^2-1$을 결정하고 $R(2)=48$을 구하게 했다.",
    "primaryMethod": "$x=-1$을 대입해 $\\{Q(-1)\\}^2+\\{Q(1)\\}^2=0$에서 $Q(x)=x^2-1$을 구한다.",
    "decisiveStep": "$P(x)=2x^3+6x^2+14x+10$을 $x^2-1$로 나눈 나머지 $R(x)=16x+16$에서 $R(2)=48$을 얻는다.",
    "crossConceptKeys": [
      "CC_REAL_SQ_ZERO"
    ],
    "conditionKeys": [
      "COND_LEADING_COEFF_1",
      "COND_REAL_COEFF"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-143",
    "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
    "templateKey": null
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 5.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-04",
    "subUnitKey": "H22-C-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H22-C-04-COMPLEX_OPERATION",
    "category": "복소수 거듭제곱과 크기",
    "tags": [
      "복소수",
      "켤레복소수",
      "거듭제곱"
    ],
    "content": "$1\\le n\\le 60$인 자연수 $n$에 대하여 복소수 $z=\\dfrac{1+\\sqrt{3}i}{4}$일 때, $z^n$이 양의 실수가 되도록 하는 $n$의 개수를 $a$, $z^n$이 실수가 되도록 하는 $n$ 중 $2^{-50}<z^n\\overline{z^n}<2^{-10}$을 만족시키는 $n$의 개수를 $b$라 하자. $a+b$의 값은? (단, $i=\\sqrt{-1}$이고, $\\overline{z}$는 $z$의 켤레복소수이다.) [5.2점]",
    "choices": [
      "$13$",
      "$14$",
      "$15$",
      "$16$",
      "$17$"
    ],
    "answer": "⑤",
    "solution": "$w=\\dfrac{1+\\sqrt{3}i}{2}$라 하면 $z=\\dfrac{w}{2}$이다.\n$w^2=\\dfrac{-2+2\\sqrt{3}i}{4}=\\dfrac{-1+\\sqrt{3}i}{2}$, $w^3=w^2\\cdot w=\\dfrac{(-1+\\sqrt{3}i)(1+\\sqrt{3}i)}{4}=\\dfrac{-1-3}{4}=-1$이므로 $w^6=1$이다.\n따라서 $z^n=\\dfrac{w^n}{2^n}$이 양의 실수가 되려면 $w^n=1$이어야 하므로 $n$은 $6$의 배수이다.\n$1\\le n\\le 60$에서 $6$의 배수는 $6, 12, \\dots, 60$의 $a=10$개다.\n한편 $z^n$이 실수가 되려면 $w^n$이 실수여야 하므로 $n$은 $3$의 배수이다.\n또한 $z\\overline{z}=\\dfrac{1+3}{16}=\\dfrac{1}{4}=2^{-2}$이므로 $z^n\\overline{z^n}=(z\\overline{z})^n=2^{-2n}$이다.\n$2^{-50}<2^{-2n}<2^{-10} \\iff 10<2n<50 \\iff 5<n<25$\n$6\\le n\\le 24$인 자연수 중 $3$의 배수는 $6, 9, 12, 15, 18, 21, 24$의 $b=7$개다.\n그러므로 $a+b=10+7=17$이다.",
    "questionPlan": {
      "reason": "z=(1+sqrt(3)i)/4의 거듭제곱이 양의 실수 또는 실수가 될 조건과 z^n*z^n바의 범위를 결합한 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "w^3=-1, w^6=1과 z*z바=2^-2을 이용해 a=10, b=7을 구하고 합 17을 계산하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$z=\\frac{1+\\sqrt{3}i}{4}$에서 주기 $6$과 크기 조건 $2^{-2n}$을 결합해 $a+b=17$을 구하게 했다.",
    "primaryMethod": "$w=2z=\\dfrac{1+\\sqrt{3}i}{2}$에서 $w^3=-1, w^6=1$임을 보여 $a=10$을 구한다.",
    "decisiveStep": "$z^n\\overline{z^n}=2^{-2n}$으로 $5<n<25$의 $3$의 배수 $b=7$개를 찾아 $a+b=17$을 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-158",
    "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
    "templateKey": "TPL_H1_COMPLEX_I_PERIOD"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 4.0,
    "questionType": "서술형",
    "layoutTag": "single",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-02",
    "subUnitKey": "H22-C-02-CORE",
    "conceptClusterKey": "H22-C-02-CORE",
    "category": "이차식으로 나눈 나머지",
    "tags": [
      "서술형",
      "나머지정리"
    ],
    "content": "[서답형(서술형) 1] 다항식 $P(x)$를 $x-1$로 나누었을 때의 나머지는 $3$이고, $x+2$로 나누었을 때의 나머지는 $-6$이다. 다항식 $(x+3)P(x)$를 $(x-1)(x+2)$로 나누었을 때의 나머지 $R(x)$를 구하는 과정을 풀이과정과 함께 서술하시오. [4.0점]",
    "choices": [],
    "answer": "$6x+6$",
    "solution": "나머지정리에 의하여 $P(1)=3$, $P(-2)=-6$이다.\n다항식 $(x+3)P(x)$를 이차식 $(x-1)(x+2)$로 나누었을 때의 몫을 $Q(x)$, 나머지를 $R(x)=ax+b$ ($a, b$는 상수)라 하면\n$$(x+3)P(x)=(x-1)(x+2)Q(x)+ax+b$$\n양변에 $x=1$을 대입하면\n$$4P(1)=a+b \\implies a+b=12$$\n양변에 $x=-2$를 대입하면\n$$1\\cdot P(-2)=-2a+b \\implies -2a+b=-6$$\n두 식을 연립하면 $3a=18 \\implies a=6$, $b=6$이다.\n따라서 구하는 나머지는 $R(x)=6x+6$이다.",
    "questionPlan": {
      "reason": "나머지정리를 이용해 (x+3)P(x)를 (x-1)(x+2)로 나눈 나머지 R(x)를 구하는 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "R(1)=4P(1)=12, R(-2)=P(-2)=-6을 연립해 R(x)=6x+6을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "곱해진 일차식 $(x+3)$과 $P(1)=3, P(-2)=-6$을 결합해 $R(x)=6x+6$을 서술하게 했다.",
    "primaryMethod": "$(x+3)P(x)=(x-1)(x+2)Q(x)+ax+b$로 두고 $x=1, -2$를 대입한다.",
    "decisiveStep": "$a+b=12, -2a+b=-6$을 연립해 $R(x)=6x+6$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-143",
    "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
    "templateKey": null
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 5.0,
    "questionType": "서술형",
    "layoutTag": "single",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_APPLICATION",
    "category": "이차함수의 실생활 활용",
    "tags": [
      "서술형",
      "이차함수",
      "최댓값과 최솟값"
    ],
    "content": "[서답형(서술형) 2] 지면으로부터 $25\\text{m}$ 높이의 건물 옥상에서 수직 위로 쏘아 올린 물체의 $t$초 후의 지면으로부터의 높이 $h(t)\\text{m}$가 $h(t)=-5t^2+20t+25$ ($t\\ge 0$)라 할 때, 다음 물음에 답하시오. (단, 물체의 크기는 생각하지 않는다.) [총 5.0점]<br>(1) 이 물체가 지면에 떨어지는 것은 쏘아 올린 지 몇 초 후인지 구하시오. [1.0점]<br>(2) $0\\le t\\le 5$에서 이 물체의 지면으로부터의 최대 높이와 최소 높이를 각각 구하시오. [2.0점]<br>(3) 이 물체의 높이가 지면으로부터 $40\\text{m}$ 이상인 시간은 총 몇 초 동안인지 구하시오. [2.0점]",
    "choices": [],
    "answer": "(1) $5$초 후 (2) 최대 높이: $45\\text{m}$, 최소 높이: $0\\text{m}$ (3) $2$초",
    "solution": "(1) 지면에 떨어질 때 높이 $h(t)=0$이므로\n$$-5t^2+20t+25=-5(t^2-4t-5)=-5(t-5)(t+1)=0$$\n$t\\ge 0$이므로 $t=5$, 즉 $5$초 후이다.\n(2) $h(t)=-5(t-2)^2+45$의 그래프는 위로 볼록하고 축이 $t=2$이다.\n$0\\le t\\le 5$에서 $t=2$일 때 최대 높이는 $45\\text{m}$이고,\n축에서 가장 먼 $t=5$일 때 최소 높이는 $h(5)=0\\text{m}$이다.\n(3) 높이가 $40\\text{m}$ 이상이므로\n$$-5t^2+20t+25\\ge 40 \\implies t^2-4t+3\\le 0 \\implies (t-1)(t-3)\\le 0$$\n따라서 $1\\le t\\le 3$이므로 구하는 시간은 $3-1=2$초 동안이다.",
    "questionPlan": {
      "reason": "이차함수 높이 식 h(t)=-5t^2+20t+25에 대한 착지 시각, 최대·최소 높이, 특정 높이 이상 체공 시간을 구하는 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "(1) h(t)=0에서 t=5, (2) 표준형에서 최대 45m, 최소 0m, (3) 1<=t<=3에서 2초를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "초기 높이 $25\\text{m}$, $40\\text{m}$ 이상 체공 시간 $2$초로 구성해 $3$단계 소문항을 서술하게 했다.",
    "primaryMethod": "$h(t)=0$과 표준형 $h(t)=-5(t-2)^2+45$로 착지 시각과 최대·최소 높이를 구한다.",
    "decisiveStep": "$-5t^2+20t+25\\ge 40$을 풀어 $1\\le t\\le 3$에서 $2$초를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-170",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 5.0,
    "questionType": "서술형",
    "layoutTag": "single",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-03",
    "subUnitKey": "H22-C-03-FACTORIZATION",
    "conceptClusterKey": "H22-C-03-FACTORIZATION",
    "category": "인수정리와 복소수 범위 인수분해",
    "tags": [
      "서술형",
      "인수정리",
      "복소수 범위 인수분해"
    ],
    "content": "[서답형(서술형) 3] 삼차다항식 $f(x)=x^3-ax^2+10x-8$이 $x-2$로 나누어떨어질 때, 다음 물음에 답하시오. [총 5.0점]<br>(1) 상수 $a$의 값을 구하시오. [1.0점]<br>(2) 다항식 $f(x)$를 계수가 유리수인 범위에서 인수분해하시오. [2.0점]<br>(3) 다항식 $f(x)$를 복소수 범위에서 인수분해하시오. [2.0점]",
    "choices": [],
    "answer": "(1) $a=5$ (2) $(x-2)(x^2-3x+4)$ (3) $(x-2)\\left(x-\\dfrac{3+\\sqrt{7}i}{2}\\right)\\left(x-\\dfrac{3-\\sqrt{7}i}{2}\\right)$",
    "solution": "(1) $f(x)$가 $x-2$로 나누어떨어지므로 인수정리에 의하여 $f(2)=0$이다.\n$$f(2)=8-4a+20-8=20-4a=0 \\implies a=5$$\n(2) $f(x)=x^3-5x^2+10x-8$을 조립제법을 이용하여 $x-2$로 나누면\n$$f(x)=(x-2)(x^2-3x+4)$$\n이차식 $x^2-3x+4$는 판별식 $D=(-3)^2-16=-7<0$이므로 유리수 범위에서 더 이상 인수분해되지 않는다.\n(3) 이차방정식 $x^2-3x+4=0$의 근을 구하면 $x=\\dfrac{3\\pm\\sqrt{7}i}{2}$이므로\n복소수 범위에서 인수분해한 결과는 다음과 같다.\n$$(x-2)\\left(x-\\dfrac{3+\\sqrt{7}i}{2}\\right)\\left(x-\\dfrac{3-\\sqrt{7}i}{2}\\right)$$",
    "questionPlan": {
      "reason": "삼차다항식의 미정계수 a를 구한 뒤 유리수 범위와 복소수 범위에서 단계적으로 인수분해하는 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "f(2)=0에서 a=5를 구하고 (x-2)(x^2-3x+4)를 근의 공식으로 복소수 범위 인수분해하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "유리수 범위 인수 $(x-2)(x^2-3x+4)$와 복소수 근 $\\frac{3\\pm\\sqrt{7}i}{2}$로 3단계 인수분해를 서술하게 했다.",
    "primaryMethod": "$f(2)=0$에서 $a=5$를 구하고 조립제법으로 $(x-2)(x^2-3x+4)$를 얻는다.",
    "decisiveStep": "근의 공식으로 $x^2-3x+4=0$의 두 허근을 구해 복소수 범위에서 인수분해한다.",
    "crossConceptKeys": [
      "CC_COMPLEX_ROOTS"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-147",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_STANDARD"
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 6.0,
    "questionType": "서술형",
    "layoutTag": "single",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-SYSTEM_OF_EQUATIONS",
    "conceptClusterKey": "H22-C-06-SYSTEM_OF_EQUATIONS",
    "category": "연립이차방정식의 해의 개수",
    "tags": [
      "서술형",
      "연립방정식",
      "판별식"
    ],
    "content": "[서답형(서술형) 4] 연립방정식 $\\begin{cases} x^2-y^2+2x-2y=0 \\\\ x^2+4y^2=k^2 \\end{cases}$이 정확히 세 쌍의 실수해 $(x, y)$를 갖도록 하는 모든 양수 $k$의 값을 구하는 과정을 풀이과정과 함께 서술하시오. [6.0점]",
    "choices": [],
    "answer": "$\\sqrt{5}, \\dfrac{4\\sqrt{5}}{5}$",
    "solution": "첫째 방정식의 좌변을 인수분해하면\n$$(x-y)(x+y)+2(x-y)=(x-y)(x+y+2)=0$$\n따라서 $y=x$ 또는 $y=-x-2$이다.\n(i) $y=x$를 둘째 방정식에 대입하면\n$$x^2+4x^2=k^2 \\implies 5x^2=k^2$$\n$k>0$이므로 $x=\\pm\\dfrac{k}{\\sqrt{5}}$로 서로 다른 두 실근이 항상 존재한다.\n(ii) $y=-x-2$를 둘째 방정식에 대입하면\n$$x^2+4(x+2)^2=k^2 \\implies 5x^2+16x+16-k^2=0$$\n이 이차방정식의 판별식을 $D$라 하면\n$$\\dfrac{D}{4}=8^2-5(16-k^2)=5k^2-16$$\n한편 두 직선 $y=x$와 $y=-x-2$의 교점은 $(-1, -1)$이다.\n전체 연립방정식이 정확히 세 쌍의 실수해를 가지려면 다음 두 경우 중 하나여야 한다.\n1) 두 직선의 교점 $(-1, -1)$을 지나고 두 직선 모두와 다른 점에서도 만나는 경우:\n$(-1)^2+4(-1)^2=k^2 \\implies k^2=5 \\implies k=\\sqrt{5}$ ($k>0$)\n이때 $y=x$에서 $(-1, -1), (1, 1)$이고 $y=-x-2$에서 $(-1, -1), \\left(-\\dfrac{11}{5}, \\dfrac{1}{5}\\right)$이므로 서로 다른 해는 정확히 $3$쌍이다.\n2) $y=-x-2$가 중근을 갖고 그 점이 $(-1, -1)$과 다른 경우:\n$D/4=5k^2-16=0 \\implies k^2=\\dfrac{16}{5} \\implies k=\\dfrac{4\\sqrt{5}}{5}$ ($k>0$)\n이때 중근 $x=-\\dfrac{8}{5}\\neq -1$이므로 서로 다른 해는 정확히 $3$쌍이다.\n이상에서 구하는 모든 양수 $k$의 값은 $\\sqrt{5}, \\dfrac{4\\sqrt{5}}{5}$이다.",
    "questionPlan": {
      "reason": "인수분해되는 이차식과 타원형 식의 연립방정식이 정확히 세 쌍의 실수해를 가질 조건을 교점과 접선으로 분류해 푸는 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "두 직선 y=x, y=-x-2의 교점 (-1,-1)을 지나는 k=sqrt(5)와 y=-x-2의 판별식 D=0인 k=4sqrt(5)/5를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인수분해 두 직선의 교점 $(-1, -1)$과 한 직선 접선 조건을 모두 분류해 $k=\\sqrt{5}, \\frac{4\\sqrt{5}}{5}$를 구하게 했다.",
    "primaryMethod": "첫째 식을 $(x-y)(x+y+2)=0$으로 인수분해해 두 직선 $y=x$, $y=-x-2$를 얻는다.",
    "decisiveStep": "두 직선의 교점 $(-1, -1)$을 지나는 $k=\\sqrt{5}$와 접선 조건 $5k^2-16=0$의 $k=\\dfrac{4\\sqrt{5}}{5}$를 구한다.",
    "crossConceptKeys": [
      "CC_DISC_TANGENT"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-174",
    "problemTypeKey": "PT_H1_SYSTEM_EQUATION",
    "templateKey": "TPL_H1_SYSTEM_DIRECT"
  }
];
