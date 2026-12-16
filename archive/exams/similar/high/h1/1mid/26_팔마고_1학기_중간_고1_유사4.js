window.examTitle = "26_팔마고_1학기_중간_고1_유사4";
window.examDisplayTitle = "2026 팔마고 1학기 중간고사 고1 수학 유사4";
window.examMeta = {
  "stem": "26_팔마고_1학기_중간_고1_유사4",
  "sourceArchiveFile": "original/high/h1/1mid/26_팔마고_1학기_중간_고1_기출_c.js",
  "examFolder": "1mid",
  "grade": "고1",
  "curriculum": "2022",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 4,
  "questionCount": 22,
  "totalScore": 100.0,
  "ans_seq": [
    5,
    5,
    3,
    3,
    2,
    3,
    1,
    3,
    4,
    5,
    1,
    2,
    4,
    2,
    1,
    5,
    1,
    4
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
    "standardUnitKey": "H22-C-01",
    "subUnitKey": "H22-C-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H22-C-01-POLYNOMIAL_BASIC",
    "category": "다항식의 연산",
    "tags": [
      "다항식의 덧셈",
      "계수 비교"
    ],
    "content": "등식 $(ax^2-3x+2)+2(x^2+bx-4)=5x^2+x+c$가 $x$에 대한 항등식일 때, $abc$의 값은? (단, $a, b, c$는 실수) [3.5점]",
    "choices": [
      "$-48$",
      "$-42$",
      "$-40$",
      "$-38$",
      "$-36$"
    ],
    "answer": "⑤",
    "solution": "좌변을 정리하면\n$$(a+2)x^2+(-3+2b)x+(2-8)=(a+2)x^2+(2b-3)x-6$$\n우변 $5x^2+x+c$와 계수를 비교하면\n$$a+2=5 \\implies a=3, \\quad 2b-3=1 \\implies b=2, \\quad c=-6$$\n따라서 $abc=3\\cdot 2\\cdot(-6)=-36$이다.",
    "questionPlan": {
      "reason": "다항식의 동류항 정리와 계수 비교로 세 미정계수의 곱을 구하는 순수 연산 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "좌변 동류항 정리 후 우변 계수와 비교해 a, b, c를 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "좌우변에 미정계수를 나누어 배치하고 $abc=-36$을 구하게 했다.",
    "primaryMethod": "좌변을 동류항끼리 정리해 우변 $5x^2+x+c$와 계수를 비교한다.",
    "decisiveStep": "$a=3, b=2, c=-6$을 구해 $abc=-36$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_NUMBER"
    ],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-135",
    "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
    "templateKey": "TPL_H1_POLY_OPERATION_DIRECT"
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 4.0,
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
    "category": "음수의 제곱근",
    "tags": [
      "음수의 제곱근 연산",
      "허수단위 i"
    ],
    "content": "$(\\sqrt{-2}\\times\\sqrt{18})-\\left(\\dfrac{\\sqrt{108}}{\\sqrt{-3}}\\right)+(\\sqrt{-5}\\times\\sqrt{-20})\\times i$의 값은? (단, $i=\\sqrt{-1}$) [4.0점]",
    "choices": [
      "$-2i$",
      "$-i$",
      "$0$",
      "$i$",
      "$2i$"
    ],
    "answer": "⑤",
    "solution": "각 항을 $i$를 사용하여 나타내면\n$$\\sqrt{-2}\\times\\sqrt{18}=\\sqrt{2}i\\times 3\\sqrt{2}=6i$$\n$$\\dfrac{\\sqrt{108}}{\\sqrt{-3}}=\\dfrac{6\\sqrt{3}}{\\sqrt{3}i}=\\dfrac{6}{i}=-6i$$\n$$\\sqrt{-5}\\times\\sqrt{-20}=\\sqrt{5}i\\times 2\\sqrt{5}i=10i^2=-10$$\n따라서 구하는 식의 값은\n$$6i-(-6i)+(-10)i=12i-10i=2i$$",
    "questionPlan": {
      "reason": "음수의 제곱근 곱셈과 나눗셈 성질을 이용해 복소수 식의 값을 계산하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "세 항을 $i$로 변환한 뒤 사칙연산으로 $2i$를 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 음수의 제곱근 항의 숫자를 새롭게 구성해 계산 결과 $2i$를 구하게 했다.",
    "primaryMethod": "음수의 제곱근을 $i$로 고쳐 $6i$, $-6i$, $-10$을 구한다.",
    "decisiveStep": "$6i-(-6i)+(-10)i=2i$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-156",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION"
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
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_EQUATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_EQUATION",
    "category": "근과 계수의 관계",
    "tags": [
      "두 근의 차",
      "미정계수"
    ],
    "content": "이차방정식 $x^2-kx+6=0$의 두 근을 $\\alpha, \\beta$라 할 때, $(\\alpha-\\beta)^2=25$를 만족시키는 모든 실수 $k$의 값의 곱은? [3.8점]",
    "choices": [
      "$-25$",
      "$-36$",
      "$-49$",
      "$-64$",
      "$-81$"
    ],
    "answer": "③",
    "solution": "이차방정식 $x^2-kx+6=0$에서 근과 계수의 관계에 의하여\n$$\\alpha+\\beta=k, \\quad \\alpha\\beta=6$$\n따라서\n$$(\\alpha-\\beta)^2=(\\alpha+\\beta)^2-4\\alpha\\beta=k^2-24=25$$\n$$k^2=49 \\implies k=\\pm 7$$\n$k=\\pm 7$일 때 판별식 $D=k^2-24=25>0$이므로 두 근은 실근이다.\n그러므로 모든 실수 $k$의 값의 곱은 $7\\cdot(-7)=-49$이다.",
    "questionPlan": {
      "reason": "두 근의 차의 제곱 조건으로부터 일차항 계수 k의 값의 곱을 역산하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$(\\alpha-\\beta)^2=k^2-24=25$에서 $k=\\pm 7$을 구해 곱 $-49$를 계산하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수항 대신 $x$의 계수 $-k$를 미지수로 두고 모든 실수 $k$의 곱 $-49$를 구하게 했다.",
    "primaryMethod": "근과 계수의 관계로 $(\\alpha-\\beta)^2=k^2-24=25$를 세운다.",
    "decisiveStep": "$k=\\pm 7$을 구해 곱 $-49$를 계산한다.",
    "crossConceptKeys": [
      "CC_ROOT_COEFFICIENT"
    ],
    "conditionKeys": [
      "COND_REAL_NUMBER"
    ],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-162",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE"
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
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "category": "이차함수와 x축",
    "tags": [
      "이차함수의 그래프와 x축",
      "판별식"
    ],
    "content": "$x$에 대한 이차함수 $y=x^2-8x+3k+1$의 그래프가 $x$축과 만나도록 하는 자연수 $k$의 최댓값은? [3.8점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "③",
    "solution": "이차함수 $y=x^2-8x+3k+1$의 그래프가 $x$축과 만나려면 이차방정식 $x^2-8x+3k+1=0$의 판별식 $D \\ge 0$이어야 한다.\n$$\\dfrac{D}{4}=(-4)^2-(3k+1)=15-3k \\ge 0 \\implies 3k \\le 15 \\implies k \\le 5$$\n따라서 자연수 $k$의 최댓값은 $5$이다.",
    "questionPlan": {
      "reason": "이차함수의 그래프가 x축과 만날 조건을 판별식으로 풀어 자연수 최댓값을 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "판별식 $D/4=15-3k\\ge 0$에서 $k\\le 5$를 얻는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "서로 다른 두 점이나 만나지 않을 조건 대신 $x$축과 만나는($D\\ge 0$) 조건으로 자연수 최댓값 $5$를 구하게 했다.",
    "primaryMethod": "판별식 $D/4=16-(3k+1)\\ge 0$을 세운다.",
    "decisiveStep": "$k\\le 5$에서 자연수 $k$의 최댓값 $5$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-166",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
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
    "category": "이차함수와 직선",
    "tags": [
      "이차함수와 직선의 접선",
      "기울기의 합"
    ],
    "content": "이차함수 $y=x^2+4x+7$의 그래프와 직선 $y=mx+3$이 한 점에서 만나도록 하는 모든 실수 $m$의 값의 합은? [4.0점]",
    "choices": [
      "$6$",
      "$8$",
      "$10$",
      "$12$",
      "$14$"
    ],
    "answer": "②",
    "solution": "이차함수 $y=x^2+4x+7$의 그래프와 직선 $y=mx+3$이 한 점에서 만나므로 이차방정식 $x^2+4x+7=mx+3$, 즉 $x^2+(4-m)x+4=0$이 중근을 가져야 한다.\n따라서 판별식 $D=0$이므로\n$$D=(4-m)^2-16=0 \\implies m^2-8m=0 \\implies m(m-8)=0$$\n그러므로 $m=0$ 또는 $m=8$이고, 모든 실수 $m$의 값의 합은 $0+8=8$이다.",
    "questionPlan": {
      "reason": "이차함수와 기울기가 미지수인 직선이 접할 조건으로 기울기의 합을 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "판별식 $(4-m)^2-16=0$에서 $m=0, 8$을 구해 합 $8$을 계산하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선의 기울기 $m$을 미지수로 두고 접할 조건의 두 $m$값의 합 $8$을 구하게 했다.",
    "primaryMethod": "연립방정식 $x^2+(4-m)x+4=0$의 판별식 $D=0$을 세운다.",
    "decisiveStep": "$m^2-8m=0$에서 두 실수 $m$의 합 $8$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_NUMBER"
    ],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-169",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY"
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
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-03",
    "subUnitKey": "H22-C-03-FACTORIZATION",
    "conceptClusterKey": "H22-C-03-FACTORIZATION",
    "category": "고차식의 인수분해",
    "tags": [
      "인수정리",
      "사차식 인수분해"
    ],
    "content": "다항식 $3x^4+5x^3-17x^2-13x+6$을 인수분해하면 $3(x+a)(x+b)(x+c)(x+d)$이다. 이때, $abcd$의 값은? (단, $a, b, c, d$는 실수) [4.2점]",
    "choices": [
      "$-2$",
      "$-1$",
      "$2$",
      "$3$",
      "$6$"
    ],
    "answer": "③",
    "solution": "$P(x)=3x^4+5x^3-17x^2-13x+6$이라 하면\n$P(-1)=3-5-17+13+6=0$, $P(2)=48+40-68-26+6=0$이므로 $P(x)$는 $(x+1)(x-2)=x^2-x-2$를 인수로 갖는다.\n다항식의 나눗셈을 하면\n$$3x^4+5x^3-17x^2-13x+6=(x+1)(x-2)(3x^2+8x-3)$$\n$$=(x+1)(x-2)(x+3)(3x-1)=3(x+1)(x-2)(x+3)\\left(x-\\dfrac{1}{3}\\right)$$\n따라서 $a, b, c, d$는 $1, -2, 3, -\\dfrac{1}{3}$을 순서 없이 나타낸 것이므로\n$$abcd=1\\cdot(-2)\\cdot 3\\cdot\\left(-\\dfrac{1}{3}\\right)=2$$",
    "questionPlan": {
      "reason": "인수정리와 조립제법으로 사차다항식을 네 일차식의 곱으로 인수분해하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$P(-1)=0, P(2)=0$으로 인수를 찾은 뒤 네 상수항의 곱 $abcd=2$를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "새로운 사차다항식을 $3(x+a)(x+b)(x+c)(x+d)$로 인수분해해 $abcd=2$를 구하게 했다.",
    "primaryMethod": "인수정리로 $x=-1, x=2$를 찾아 $(x+1)(x-2)(3x^2+8x-3)$으로 인수분해한다.",
    "decisiveStep": "$3(x+1)(x-2)(x+3)(x-\\frac{1}{3})$에서 $abcd=2$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-147",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_STANDARD"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 4.4,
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
      "변형된 근의 이차방정식",
      "근과 계수의 관계"
    ],
    "content": "이차방정식 $x^2-5x+2=0$의 두 근을 $\\alpha, \\beta$라 할 때, $x^2$의 계수가 $2$이고 두 수 $\\dfrac{\\beta-2}{\\alpha}$, $\\dfrac{\\alpha-2}{\\beta}$를 두 근으로 하는 이차방정식을 $2x^2+px+q=0$이라 하자. $p+q$의 값은? (단, $p, q$는 상수) [4.4점]",
    "choices": [
      "$-15$",
      "$-13$",
      "$-11$",
      "$-9$",
      "$-7$"
    ],
    "answer": "①",
    "solution": "이차방정식 $x^2-5x+2=0$에서 근과 계수의 관계에 의하여\n$$\\alpha+\\beta=5, \\quad \\alpha\\beta=2$$\n두 수 $\\dfrac{\\beta-2}{\\alpha}, \\dfrac{\\alpha-2}{\\beta}$의 합과 곱을 구하면\n$$\\dfrac{\\beta-2}{\\alpha}+\\dfrac{\\alpha-2}{\\beta}=\\dfrac{\\alpha^2+\\beta^2-2(\\alpha+\\beta)}{\\alpha\\beta}=\\dfrac{(\\alpha+\\beta)^2-2\\alpha\\beta-2(\\alpha+\\beta)}{\\alpha\\beta}=\\dfrac{25-4-10}{2}=\\dfrac{11}{2}$$\n$$\\dfrac{\\beta-2}{\\alpha}\\cdot\\dfrac{\\alpha-2}{\\beta}=\\dfrac{\\alpha\\beta-2(\\alpha+\\beta)+4}{\\alpha\\beta}=\\dfrac{2-10+4}{2}=-2$$\n따라서 $x^2$의 계수가 $2$인 이차방정식은\n$$2\\left(x^2-\\dfrac{11}{2}x-2\\right)=0 \\implies 2x^2-11x-4=0$$\n이므로 $p=-11, q=-4$이고 $p+q=-15$이다.",
    "questionPlan": {
      "reason": "주어진 이차방정식의 두 근으로 만든 분수식을 두 근으로 하는 이차방정식을 작성하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "근과 계수의 관계로 새 두 근의 합 $\\frac{11}{2}$와 곱 $-2$를 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x^2$ 계수가 $2$인 이차방정식 $2x^2+px+q=0$을 작성해 $p+q=-15$를 구하게 했다.",
    "primaryMethod": "$\\alpha+\\beta=5, \\alpha\\beta=2$로 새 두 근의 합 $\\frac{11}{2}$와 곱 $-2$를 구한다.",
    "decisiveStep": "$2x^2-11x-4=0$에서 $p=-11, q=-4$를 얻어 $p+q=-15$를 계산한다.",
    "crossConceptKeys": [
      "CC_ROOT_COEFFICIENT"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-163",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_VIETA_TRANSFORMED_ROOT"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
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
    "category": "항등식과 완전제곱식",
    "tags": [
      "항등식",
      "완전제곱식"
    ],
    "content": "최고차항의 계수가 양수인 다항식 $P(x)$가 모든 실수 $x$에 대하여 $4\\{P(x)\\}^2=12P(x)+16x^4-16x^3+28x^2-12x$를 만족시킬 때, $P(2)$의 값은? [4.5점]",
    "choices": [
      "$5$",
      "$7$",
      "$9$",
      "$11$",
      "$13$"
    ],
    "answer": "③",
    "solution": "주어진 등식을 이항한 뒤 양변에 $9$를 더하면\n$$4\\{P(x)\\}^2-12P(x)+9=16x^4-16x^3+28x^2-12x+9$$\n$$\\{2P(x)-3\\}^2=(4x^2-2x+3)^2$$\n따라서 $2P(x)-3=4x^2-2x+3$ 또는 $2P(x)-3=-(4x^2-2x+3)$이다.\n$P(x)$의 최고차항의 계수가 양수이므로\n$$2P(x)-3=4x^2-2x+3 \\implies 2P(x)=4x^2-2x+6 \\implies P(x)=2x^2-x+3$$\n그러므로 $P(2)=2\\cdot 2^2-2+3=9$이다.",
    "questionPlan": {
      "reason": "다항식 P(x)에 관한 이차관계식을 완전제곱식으로 변형해 P(x)를 결정하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "양변에 9를 더해 $\\{2P(x)-3\\}^2=(4x^2-2x+3)^2$으로 정리하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "양변에 $9$를 더해 $\\{2P(x)-3\\}^2=(4x^2-2x+3)^2$을 끌어내어 $P(2)=9$를 구하게 했다.",
    "primaryMethod": "양변에 $9$를 더해 $\\{2P(x)-3\\}^2=(4x^2-2x+3)^2$으로 만든다.",
    "decisiveStep": "최고차항 계수가 양수이므로 $P(x)=2x^2-x+3$을 구하고 $P(2)=9$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_NUMBER",
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-140",
    "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
    "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.5,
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
    "category": "이차함수의 최대·최소 활용",
    "tags": [
      "이차함수와 도형",
      "둘레의 최댓값"
    ],
    "content": "그림과 같이 변 $AB$가 $x$축과 평행한 직사각형 $ABCD$의 두 꼭짓점 $A, B$는 이차함수 $y=-\\dfrac{1}{2}x^2+8$의 그래프 위에 있고, 두 꼭짓점 $C, D$는 이차함수 $y=\\dfrac{1}{2}x^2-10$의 그래프 위에 있다. 이때 직사각형 $ABCD$의 둘레의 길이의 최댓값은? (단, 점 $A$는 제$1$사분면, 점 $D$는 제$4$사분면 위의 점이다.) [4.5점]<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 260 220\" width=\"260\" height=\"220\" style=\"display:block;margin:8px 0;max-width:100%;height:auto;\"><line x1=\"20\" y1=\"110\" x2=\"240\" y2=\"110\" stroke=\"#444\" stroke-width=\"1.2\"/><line x1=\"130\" y1=\"15\" x2=\"130\" y2=\"205\" stroke=\"#444\" stroke-width=\"1.2\"/><path d=\"M 45 170 Q 130 10 215 170\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.6\"/><path d=\"M 45 50 Q 130 210 215 50\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.6\"/><rect x=\"85\" y=\"72\" width=\"90\" height=\"76\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><circle cx=\"175\" cy=\"72\" r=\"2.6\" fill=\"#2563eb\"/><circle cx=\"85\" cy=\"72\" r=\"2.6\" fill=\"#2563eb\"/><circle cx=\"85\" cy=\"148\" r=\"2.6\" fill=\"#2563eb\"/><circle cx=\"175\" cy=\"148\" r=\"2.6\" fill=\"#2563eb\"/><text x=\"236\" y=\"104\" font-size=\"13\" font-family=\"serif\" font-style=\"italic\">x</text><text x=\"135\" y=\"24\" font-size=\"13\" font-family=\"serif\" font-style=\"italic\">y</text><text x=\"118\" y=\"124\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">O</text><text x=\"180\" y=\"70\" font-size=\"13\" font-family=\"serif\" font-style=\"italic\">A</text><text x=\"72\" y=\"70\" font-size=\"13\" font-family=\"serif\" font-style=\"italic\">B</text><text x=\"72\" y=\"160\" font-size=\"13\" font-family=\"serif\" font-style=\"italic\">C</text><text x=\"180\" y=\"160\" font-size=\"13\" font-family=\"serif\" font-style=\"italic\">D</text></svg>",
    "choices": [
      "$32$",
      "$34$",
      "$36$",
      "$38$",
      "$40$"
    ],
    "answer": "④",
    "solution": "점 $A$의 $x$좌표를 $t$ ($t>0$)라 하면 대칭성에 의하여 네 꼭짓점의 좌표는\n$A\\left(t, -\\dfrac{1}{2}t^2+8\\right)$, $B\\left(-t, -\\dfrac{1}{2}t^2+8\\right)$, $C\\left(-t, \\dfrac{1}{2}t^2-10\\right)$, $D\\left(t, \\dfrac{1}{2}t^2-10\\right)$이다.\n점 $A$가 제$1$사분면, 점 $D$가 제$4$사분면 위의 점이므로 $-\\dfrac{1}{2}t^2+8>0$이고 $\\dfrac{1}{2}t^2-10<0$, 즉 $0<t<4$이다.\n따라서 $\\overline{AB}=2t$, $\\overline{AD}=\\left(-\\dfrac{1}{2}t^2+8\\right)-\\left(\\dfrac{1}{2}t^2-10\\right)=18-t^2$이므로\n직사각형 $ABCD$의 둘레의 길이 $L(t)$는\n$$L(t)=2(2t+18-t^2)=-2t^2+4t+36=-2(t-1)^2+38$$\n$0<t<4$에서 $t=1$일 때 최댓값 $38$을 갖는다.",
    "questionPlan": {
      "diagramType": "TWO_PARABOLAS_INSCRIBED_RECT",
      "upperParabola": "-0.5*x^2 + 8",
      "lowerParabola": "0.5*x^2 - 10",
      "rectVertices": [
        "A",
        "B",
        "C",
        "D"
      ],
      "mode": "READY"
    },
    "solutionPlan": {
      "reason": "제1사분면 점 A(t, y)를 잡아 둘레 함수 $L(t)=-2(t-1)^2+38$의 최댓값을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 포물선 $y=-\\frac{1}{2}x^2+8$과 $y=\\frac{1}{2}x^2-10$ 사이에 내접하는 직사각형 둘레 최댓값 $38$을 구하게 했다.",
    "primaryMethod": "대칭성으로 $\\overline{AB}=2t$, $\\overline{AD}=18-t^2$을 세워 $L(t)=-2(t-1)^2+38$을 얻는다.",
    "decisiveStep": "$0<t<4$에서 $t=1$일 때 최댓값 $38$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-170",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL"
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
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-HIGHER_EQUATION",
    "conceptClusterKey": "H22-C-06-HIGHER_EQUATION",
    "category": "사차방정식의 풀이",
    "tags": [
      "치환을 이용한 사차방정식",
      "실근의 차"
    ],
    "content": "사차방정식 $(x^2-2x)(x^2-2x-3)-18=0$의 서로 다른 두 실근을 $\\alpha, \\beta$라 할 때, $|\\alpha-\\beta|$의 값은? [4.4점]",
    "choices": [
      "$\\sqrt{7}$",
      "$2\\sqrt{5}$",
      "$\\sqrt{22}$",
      "$2\\sqrt{6}$",
      "$2\\sqrt{7}$"
    ],
    "answer": "⑤",
    "solution": "$t=x^2-2x$라 두면 주어진 사차방정식은\n$$t(t-3)-18=0 \\implies t^2-3t-18=0 \\implies (t-6)(t+3)=0$$\n따라서 $x^2-2x-6=0$ 또는 $x^2-2x+3=0$이다.\n$x^2-2x+3=0$은 판별식 $\\dfrac{D_1}{4}=(-1)^2-3=-2<0$이므로 허근을 갖고,\n$x^2-2x-6=0$은 판별식 $\\dfrac{D_2}{4}=(-1)^2-(-6)=7>0$이므로 서로 다른 두 실근 $\\alpha, \\beta$를 갖는다.\n근과 계수의 관계에 의하여 $\\alpha+\\beta=2, \\alpha\\beta=-6$이므로\n$$|\\alpha-\\beta|=\\sqrt{(\\alpha+\\beta)^2-4\\alpha\\beta}=\\sqrt{4+24}=\\sqrt{28}=2\\sqrt{7}$$",
    "questionPlan": {
      "reason": "공통부분 치환으로 사차방정식을 푼 뒤 실근을 갖는 이차방정식에서 두 실근의 차를 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$x^2-2x=t$ 치환 후 판별식으로 실근 방정식 $x^2-2x-6=0$을 골라 $|\\alpha-\\beta|$를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 이차방정식 중 실근을 갖는 쪽을 판별한 뒤 $|\\alpha-\\beta|=2\\sqrt{7}$을 구하도록 목표를 전환했다.",
    "primaryMethod": "$t=x^2-2x$로 치환해 $(t-6)(t+3)=0$을 얻고 $x^2-2x+3=0$의 판별식이 음수임을 확인한다.",
    "decisiveStep": "$x^2-2x-6=0$에서 근과 계수의 관계로 $|\\alpha-\\beta|=2\\sqrt{7}$을 계산한다.",
    "crossConceptKeys": [
      "CC_QUADRATIC_DISCRIMINANT",
      "CC_ROOT_COEFFICIENT"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-173",
    "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
    "templateKey": "TPL_H1_HIGHER_SUBSTITUTION_REDUCTION"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.7,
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
    "category": "다항식의 나눗셈",
    "tags": [
      "다항식의 나눗셈",
      "항등식 계수 비교"
    ],
    "content": "다항식 $f(x)$를 $x^4+2x^3-x+1$로 나누었을 때의 나머지는 $x^3+x^2-3x+5$이고, $x^2+2x+1$로 나누었을 때의 몫은 $x^3-2x^2+2$이다. 이때, $f(2)$의 값은? [4.7점]",
    "choices": [
      "$11$",
      "$13$",
      "$15$",
      "$17$",
      "$19$"
    ],
    "answer": "①",
    "solution": "$f(x)$를 이차식 $x^2+2x+1$로 나누었을 때의 몫이 삼차식 $x^3-2x^2+2$이므로 $f(x)$는 오차다항식이다.\n따라서 $f(x)$를 사차식 $x^4+2x^3-x+1$로 나누었을 때의 몫을 $ax+b$ ($a \\neq 0$)라 하면\n$$f(x)=(x^4+2x^3-x+1)(ax+b)+(x^3+x^2-3x+5)$$\n한편 $f(x)=(x^2+2x+1)(x^3-2x^2+2)+R(x)$ ($R(x)$는 일차 이하의 다항식)로 나타낼 수 있다.\n양변의 $x^5$의 계수와 $x^4$의 계수를 비교하면\n$x^5$의 계수: $a=1$\n$x^4$의 계수: $b+2a=(2-2)=0 \\implies b+2=0 \\implies b=-2$\n그러므로 $f(x)=(x^4+2x^3-x+1)(x-2)+(x^3+x^2-3x+5)$이고,\n$$f(2)=(16+16-2+1)(2-2)+(8+4-6+5)=11$$",
    "questionPlan": {
      "reason": "두 나눗셈 조건에서 다항식 f(x)의 차수와 몫 ax+b를 결정해 함숫값을 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$x^5, x^4$ 계수 비교로 $a=1, b=-2$를 구한 뒤 $f(2)=11$을 계산하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사차식과 이차식 나눗셈 조건에서 $f(1)$ 대신 $f(2)=11$을 구하도록 구조를 변형했다.",
    "primaryMethod": "$f(x)$가 $5$차식임을 파악해 몫 $ax+b$를 두고 $x^5, x^4$ 계수를 비교한다.",
    "decisiveStep": "$a=1, b=-2$를 구해 $f(2)=11$을 계산한다.",
    "crossConceptKeys": [
      "CC_IDENTITY"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-139",
    "problemTypeKey": "PT_H1_POLY_DIVISION",
    "templateKey": "TPL_H1_POLY_DIVISION_EXECUTION"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.7,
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
    "category": "나머지정리",
    "tags": [
      "나머지정리",
      "최솟값"
    ],
    "content": "두 다항식 $f(x), g(x)$가 다음 조건을 만족시킨다. [4.7점]<div class=\"question-table-wrap\"><table class=\"question-table\"><tr><td style=\"text-align:left;\">(가) 모든 실수 $x$에 대하여 $f(x)=(x-1)g(x)$이다.</td></tr><tr><td style=\"text-align:left;\">(나) 다항식 $f(x)g(x)$를 $2x+1$로 나눈 나머지는 $-\\dfrac{3}{2}$이다.</td></tr></table></div>다항식 $(4x^2+1)f(x-1)$을 $2x-1$로 나눈 나머지의 최솟값은?",
    "choices": [
      "$-5$",
      "$-3$",
      "$-1$",
      "$1$",
      "$3$"
    ],
    "answer": "②",
    "solution": "조건 (나)에서 $f(x)g(x)$를 $2x+1$로 나눈 나머지가 $-\\dfrac{3}{2}$이므로\n$$f\\left(-\\dfrac{1}{2}\\right)g\\left(-\\dfrac{1}{2}\\right)=-\\dfrac{3}{2}$$\n조건 (가)에 $x=-\\dfrac{1}{2}$을 대입하면 $f\\left(-\\dfrac{1}{2}\\right)=-\\dfrac{3}{2}g\\left(-\\dfrac{1}{2}\\right)$이므로\n$$-\\dfrac{3}{2}\\left\\{g\\left(-\\dfrac{1}{2}\\right)\\right\\}^2=-\\dfrac{3}{2} \\implies \\left\\{g\\left(-\\dfrac{1}{2}\\right)\\right\\}^2=1 \\implies g\\left(-\\dfrac{1}{2}\\right)=\\pm 1$$\n따라서 $f\\left(-\\dfrac{1}{2}\\right)=\\mp\\dfrac{3}{2}$이다.\n이제 $(4x^2+1)f(x-1)$을 $2x-1$로 나눈 나머지는 $x=\\dfrac{1}{2}$을 대입한 값이므로\n$$\\left(4\\cdot\\dfrac{1}{4}+1\\right)f\\left(-\\dfrac{1}{2}\\right)=2f\\left(-\\dfrac{1}{2}\\right)=\\pm 3$$\n그러므로 나머지의 최솟값은 $-3$이다.",
    "questionPlan": {
      "reason": "두 다항식의 관계식과 나머지정리로부터 평행이동된 다항식 나머지 최솟값을 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$g(-1/2)=\\pm 1$을 구해 $2f(-1/2)=\\pm 3$에서 최솟값 $-3$을 얻는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "관계식 $f(x)=(x-1)g(x)$와 $f(x-1)$의 $2x-1$ 나머지를 연결해 최솟값 $-3$을 구하게 했다.",
    "primaryMethod": "$x=-\\frac{1}{2}$ 대입으로 $\\{g(-\\frac{1}{2})\\}^2=1$, $f(-\\frac{1}{2})=\\pm\\frac{3}{2}$를 구한다.",
    "decisiveStep": "구하는 나머지 $2f(-\\frac{1}{2})=\\pm 3$에서 최솟값 $-3$을 찾는다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-142",
    "problemTypeKey": null,
    "templateKey": null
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
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-SYSTEM_OF_EQUATIONS",
    "conceptClusterKey": "H22-C-06-SYSTEM_OF_EQUATIONS",
    "category": "연립이차방정식의 활용",
    "tags": [
      "연립이차방정식",
      "도형 넓이"
    ],
    "content": "길이가 $68\\text{cm}$인 철사를 남김없이 잘라서 한 변의 길이가 각각 $a\\text{cm}$, $b\\text{cm}$ ($a>b$)인 두 개의 정사각형을 만들었다. 이 두 정사각형의 넓이의 합이 $149\\text{cm}^2$일 때, 두 정사각형의 넓이의 차는? [4.7점]",
    "choices": [
      "$45\\text{cm}^2$",
      "$47\\text{cm}^2$",
      "$49\\text{cm}^2$",
      "$51\\text{cm}^2$",
      "$53\\text{cm}^2$"
    ],
    "answer": "④",
    "solution": "철사의 총 길이가 $68\\text{cm}$이므로 $4a+4b=68 \\implies a+b=17$이다.\n두 정사각형의 넓이의 합이 $149\\text{cm}^2$이므로 $a^2+b^2=149$이다.\n$$(a-b)^2=2(a^2+b^2)-(a+b)^2=2\\cdot 149-17^2=298-289=9$$\n$a>b$이므로 $a-b=3$이다.\n따라서 두 정사각형의 넓이의 차는\n$$a^2-b^2=(a+b)(a-b)=17\\cdot 3=51\\text{cm}^2$$",
    "questionPlan": {
      "reason": "두 정사각형의 둘레 합과 넓이 합으로부터 넓이의 차를 구하는 연립이차방정식 활용 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$a+b=17, a^2+b^2=149$에서 $a-b=3$을 구해 $a^2-b^2=51$을 계산하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "철사 길이 $68\\text{cm}$와 넓이 합 $149\\text{cm}^2$로 두 정사각형 넓이의 차 $51\\text{cm}^2$를 구하게 했다.",
    "primaryMethod": "$a+b=17, a^2+b^2=149$에서 $(a-b)^2=2(a^2+b^2)-(a+b)^2=9$를 구한다.",
    "decisiveStep": "$a-b=3$으로 $a^2-b^2=(a+b)(a-b)=51$을 계산한다.",
    "crossConceptKeys": [
      "CC_MULTIPLICATION_FORMULA"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-174",
    "problemTypeKey": "PT_H1_SYSTEM_EQUATION",
    "templateKey": "TPL_H1_SYSTEM_DIRECT"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.7,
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
    "category": "삼차방정식의 허근의 성질",
    "tags": [
      "x^3=-1의 허근",
      "주기성"
    ],
    "content": "삼차방정식 $x^3=-1$의 한 허근을 $\\omega$라 할 때, $\\omega+2\\omega^2+3\\omega^3+4\\omega^4+\\cdots+15\\omega^{15}=a+b\\omega$를 만족시키는 두 실수 $a, b$에 대하여 $a+b$의 값은? [4.7점]",
    "choices": [
      "$-4$",
      "$-2$",
      "$0$",
      "$2$",
      "$4$"
    ],
    "answer": "②",
    "solution": "$\\omega$는 $x^3=-1$의 한 허근이므로 $\\omega^3=-1$, $\\omega^2-\\omega+1=0$, $\\omega^6=1$이다.\n연속한 $6$개 항의 합을 구하면\n$$\\omega+2\\omega^2+3\\omega^3+4\\omega^4+5\\omega^5+6\\omega^6=(\\omega-4\\omega)+(2\\omega^2-5\\omega^2)+(-3+6)=3-3\\omega-3\\omega^2$$\n여기에 $\\omega^2=\\omega-1$을 대입하면\n$$3-3\\omega-3(\\omega-1)=6-6\\omega$$\n마찬가지로 $k=0, 1$에 대하여 $(6k+1)\\omega^{6k+1}+\\cdots+(6k+6)\\omega^{6k+6}$을 정리하면\n$$6k(\\omega+\\omega^2-1-\\omega-\\omega^2+1)+(6-6\\omega)=6-6\\omega$$\n이므로 처음 $12$개 항의 합은 $2(6-6\\omega)=12-12\\omega$이다.\n남은 세 항 $13\\omega^{13}+14\\omega^{14}+15\\omega^{15}$은 $\\omega^{12}=1$이므로\n$$13\\omega+14\\omega^2-15=13\\omega+14(\\omega-1)-15=27\\omega-29$$\n따라서 전체 합은\n$$(12-12\\omega)+(27\\omega-29)=-17+15\\omega$$\n$a, b$가 실수이므로 $a=-17, b=15$이고 $a+b=-2$이다.",
    "questionPlan": {
      "reason": "x^3=-1의 허근의 6주기와 이차관계식으로 15개 항의 일차결합을 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "6개씩 묶어 일정 합 $6-6\\omega$가 됨을 보이고 나머지 3항을 더해 $-17+15\\omega$를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x^3=-1$의 허근 $\\omega$에 대해 $15$항 합을 $6$주기 블록으로 정리해 $a+b=-2$를 구하게 했다.",
    "primaryMethod": "$\\omega^3=-1, \\omega^2=\\omega-1$로 $6$항 블록의 합이 $6-6\\omega$임을 확인한다.",
    "decisiveStep": "앞 $12$항 합 $12-12\\omega$와 뒤 $3$항 $27\\omega-29$를 더해 $a=-17, b=15$를 구한다.",
    "crossConceptKeys": [
      "CC_COMPLEX_CONJUGATE"
    ],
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
    "points": 4.6,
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
    "category": "이차함수의 최대·최소",
    "tags": [
      "이차함수의 식 작성",
      "제한 범위 최대·최소"
    ],
    "content": "최고차항의 계수가 양수인 이차함수 $f(x)$가 다음 조건을 만족시킬 때, $f(-3)$의 값은? [4.6점]<div class=\"question-table-wrap\"><table class=\"question-table\"><tr><td style=\"text-align:left;\">(가) 함수 $y=f(x)$의 그래프와 직선 $y=3$이 만나는 두 점의 $x$좌표는 각각 $-2, 4$이다.</td></tr><tr><td style=\"text-align:left;\">(나) $-1 \\le x \\le 5$에서 이차함수 $f(x)$의 최댓값은 $24$이다.</td></tr></table></div>",
    "choices": [
      "$24$",
      "$26$",
      "$28$",
      "$30$",
      "$32$"
    ],
    "answer": "①",
    "solution": "조건 (가)에 의하여 이차방정식 $f(x)-3=0$의 두 근이 $-2, 4$이므로 최고차항의 계수를 $a$ ($a>0$)라 하면\n$$f(x)=a(x+2)(x-4)+3$$\n이 이차함수의 축은 $x=\\dfrac{-2+4}{2}=1$이고 $a>0$이므로 그래프는 아래로 볼록하다.\n구간 $-1 \\le x \\le 5$에서 축 $x=1$로부터 가장 먼 $x$는 $x=5$ (또는 $x=-1$도 같은 거리 $2$? 아니, $|5-1|=4$, $|-1-1|=2$이므로 $x=5$가 가장 멀다).\n따라서 최댓값은 $f(5)=a(5+2)(5-4)+3=7a+3=24 \\implies 7a=21 \\implies a=3$이다.\n그러므로 $f(x)=3(x+2)(x-4)+3$이고,\n$$f(-3)=3(-3+2)(-3-4)+3=3\\cdot(-1)\\cdot(-7)+3=24$$",
    "questionPlan": {
      "reason": "직선 y=3과의 교점으로 이차함수 식을 세우고 구간 최댓값으로 최고차항 계수를 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$f(x)=a(x+2)(x-4)+3$의 축 $x=1$에서 가장 먼 $x=5$로 $a=3$을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선 $y=3$과의 교점 $-2, 4$와 구간 $[-1, 5]$ 최댓값 $24$로 $f(-3)=24$를 구하게 했다.",
    "primaryMethod": "$f(x)=a(x+2)(x-4)+3$의 축이 $x=1$이므로 $[-1, 5]$에서 최댓값은 $f(5)$이다.",
    "decisiveStep": "$7a+3=24$에서 $a=3$을 구해 $f(-3)=24$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-170",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL"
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
    "standardUnitKey": "H22-C-04",
    "subUnitKey": "H22-C-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H22-C-04-COMPLEX_OPERATION",
    "category": "복소수의 거듭제곱",
    "tags": [
      "복소수의 주기성",
      "부정방정식"
    ],
    "content": "$\\left\\{\\left(\\dfrac{1-i}{\\sqrt{2}}\\right)^m+(-i)^n\\right\\}^2=2i$를 만족시키는 $75$ 이하의 두 자연수 $m, n$에 대하여 $m+n$의 최댓값은? (단, $i=\\sqrt{-1}$) [4.8점]",
    "choices": [
      "$144$",
      "$145$",
      "$146$",
      "$147$",
      "$148$"
    ],
    "answer": "⑤",
    "solution": "$(1+i)^2=2i$이므로 주어진 등식을 만족시키려면\n$$\\left(\\dfrac{1-i}{\\sqrt{2}}\\right)^m+(-i)^n=\\pm(1+i)$$\n이어야 한다. 여기서 $u=\\left(\\dfrac{1-i}{\\sqrt{2}}\\right)^m$, $v=(-i)^n$이라 두면\n$u$는 $m$에 따라 $8$주기로 $\\left\\{\\dfrac{1-i}{\\sqrt{2}}, -i, \\dfrac{-1-i}{\\sqrt{2}}, -1, \\dfrac{-1+i}{\\sqrt{2}}, i, \\dfrac{1+i}{\\sqrt{2}}, 1\\right\\}$의 값을 갖고,\n$v$는 $n$에 따라 $4$주기로 $\\{-i, -1, i, 1\\}$의 값을 갖는다.\n$u+v=1+i$ 또는 $u+v=-1-i$가 되려면 $(u, v)$는 다음 중 하나여야 한다.\n(i) $u+v=1+i$일 때: $(u, v)=(1, i)$ ($m$은 $8$의 배수, $n=4k+3$) $\\implies$ 최댓값 $m=72, n=75$ ($m+n=147$), 또는 $(u, v)=(i, 1)$ ($m=8j+6, n=4k$) $\\implies$ 최댓값 $m=70, n=72$ ($m+n=142$)\n(ii) $u+v=-1-i$일 때: $(u, v)=(-1, -i)$ ($m=8j+4, n=4k+1$) $\\implies$ 최댓값 $m=68, n=73$ ($m+n=141$), 또는 $(u, v)=(-i, -1)$ ($m=8j+2, n=4k+2$) $\\implies$ 최댓값 $m=74, n=74$ ($m+n=148$)\n따라서 $m+n$의 최댓값은 $74+74=148$이다.",
    "questionPlan": {
      "reason": "두 주기 복소수 거듭제곱의 합의 제곱이 2i가 되는 75 이하 자연수 m+n의 최댓값을 구하는 고난도 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$u+v=\\pm(1+i)$가 되는 4가지 $(u,v)$ 순서쌍별 75 이하 최대 $m, n$을 비교하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상한 $75$와 우변 $2i$ 설정으로 $(u, v)=(-i, -1)$에서 $m=74, n=74$가 최댓값 $148$이 되도록 설계했다.",
    "primaryMethod": "$u+v=\\pm(1+i)$를 만족시키는 4가지 $(u, v)$ 쌍으로 경우를 나눈다.",
    "decisiveStep": "각 경우의 $75$ 이하 최대 $m, n$을 구해 $m=74, n=74$일 때 최댓값 $148$을 찾는다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "CASEWORK",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-158",
    "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
    "templateKey": "TPL_H1_COMPLEX_I_PERIOD"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.9,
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
    "category": "다항식의 항등식과 인수",
    "tags": [
      "다항식의 인수정리",
      "항등식"
    ],
    "content": "계수가 각각 실수인 삼차다항식 $P(x)$와 일차다항식 $Q(x)$가 다음 조건을 만족시킬 때, $\\dfrac{P(0)\\times Q(1)}{a}$의 값은? (단, $a$는 실수) [4.9점]<br>(가) $P(x)Q(x)$는 $(x^2-4x+8)(x-1)$로 나누어떨어진다.<br>(나) 모든 실수 $x$에 대하여 $x^3-x^2+ax+1=P(x)+\\{Q(x)\\}^2$이다.<br>(다) $Q(1)>Q(0)>0$, $P(0)<0$, $P(1)=0$이다.",
    "choices": [
      "$-\\dfrac{5}{3}$",
      "$-\\dfrac{4}{3}$",
      "$-1$",
      "$-\\dfrac{2}{3}$",
      "$-\\dfrac{1}{3}$"
    ],
    "answer": "①",
    "solution": "조건 (나)에서 $Q(x)$는 일차식, $P(x)$는 삼차식이므로 $P(x)$의 최고차항의 계수는 $x^3$의 계수와 같은 $1$이다.\n조건 (가)에서 $P(x)Q(x)$가 $(x^2-4x+8)(x-1)$로 나누어떨어지는데, $x^2-4x+8=(x-2)^2+4>0$이므로 실계수 일차식 $Q(x)$는 $x^2-4x+8$과 서로소이고 따라서 $P(x)$가 $x^2-4x+8$로 나누어떨어진다.\n또 조건 (다)에서 $P(1)=0$이므로 $P(x)$는 $x-1$도 인수로 갖는다.\n$P(x)$가 최고차항 계수 $1$인 삼차다항식이므로\n$$P(x)=(x^2-4x+8)(x-1)=x^3-5x^2+12x-8$$\n($P(0)=-8<0$을 만족한다.)\n이를 조건 (나)에 대입하면\n$$\\{Q(x)\\}^2=(x^3-x^2+ax+1)-(x^3-5x^2+12x-8)=4x^2+(a-12)x+9$$\n$Q(x)$는 일차다항식이고 $Q(1)>Q(0)>0$이므로 $Q(x)$의 최고차항의 계수는 양수인 $2$이고 상수항은 $3$이다. 즉, $Q(x)=2x+3$이다.\n따라서 $\\{Q(x)\\}^2=(2x+3)^2=4x^2+12x+9$이므로 $a-12=12 \\implies a=24$이다.\n그러므로 $P(0)=-8$, $Q(1)=5$, $a=24$이므로 $\\dfrac{P(0)\\times Q(1)}{a}=\\dfrac{(-8)\\cdot 5}{24}=-\\dfrac{5}{3}$이다.",
    "questionPlan": {
      "reason": "이차식 x^2-4x+8의 비인수분해 성질로 삼차다항식 P(x)를 결정하고 Q(x)를 구하는 고난도 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$P(x)=(x^2-4x+8)(x-1)$을 대입해 $\\{Q(x)\\}^2=4x^2+(a-12)x+9$를 푸는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$Q(1)>Q(0)>0$과 $b=1$ 조건을 결합해 $Q(x)=2x+3$을 유일하게 결정하도록 설계했다.",
    "primaryMethod": "$x^2-4x+8$이 실수 범위에서 인수분해되지 않으므로 $P(x)=(x^2-4x+8)(x-1)$임을 결정한다.",
    "decisiveStep": "$\\{Q(x)\\}^2=4x^2+(a-12)x+9$와 $Q(1)>Q(0)>0$에서 $Q(x)=2x+3, a=24$를 구한다.",
    "crossConceptKeys": [
      "CC_QUADRATIC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_REAL_NUMBER"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-145",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 5.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-HIGHER_EQUATION",
    "conceptClusterKey": "H22-C-06-HIGHER_EQUATION",
    "category": "복이차방정식의 네 실근",
    "tags": [
      "복이차방정식",
      "근과 계수의 관계"
    ],
    "content": "$x$에 대한 사차방정식 $x^4-(2m+7)x^2+m^2+15=0$이 서로 다른 네 실근 $a, b, c, d$ ($a<b<c<d$)를 갖고, $ad+bc=-13$이 성립할 때, 양수 $m$의 값은? [5.0점]",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "④",
    "solution": "$t=x^2$이라 두면 $t^2-(2m+7)t+m^2+15=0$이 서로 다른 두 양의 실근 $\\alpha^2, \\beta^2$ ($0<\\alpha<\\beta$)를 가져야 한다.\n그러면 사차방정식의 서로 다른 네 실근은 크기 순서대로\n$$a=-\\beta, \\quad b=-\\alpha, \\quad c=\\alpha, \\quad d=\\beta$$\n따라서\n$$ad+bc=(-\\beta)\\beta+(-\\alpha)\\alpha=-(\\alpha^2+\\beta^2)=-13 \\implies \\alpha^2+\\beta^2=13$$\n근과 계수의 관계에 의하여 $\\alpha^2+\\beta^2=2m+7$이므로\n$$2m+7=13 \\implies 2m=6 \\implies m=3$$\n$m=3$일 때 $t^2-13t+24=0$은 $D=169-96=73>0$, 두 근의 합 $13>0$, 곱 $24>0$이므로 서로 다른 두 양의 실근을 갖는다.\n따라서 양수 $m$의 값은 $3$이다.",
    "questionPlan": {
      "reason": "복이차방정식의 대칭 실근 구조와 근과 계수의 관계로 미지수 m을 구하는 고난도 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "네 실근을 $-\\beta<-\\alpha<\\alpha<\\beta$로 두어 $ad+bc=-(\\alpha^2+\\beta^2)$을 이용하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수항 $m^2+15$와 대칭근 관계 $ad+bc=-13$으로 양수 $m=3$을 구하고 두 양근 조건을 검증하게 했다.",
    "primaryMethod": "네 실근을 $-\\beta<-\\alpha<\\alpha<\\beta$로 놓아 $ad+bc=-(\\alpha^2+\\beta^2)=-13$을 세운다.",
    "decisiveStep": "근과 계수의 관계 $2m+7=13$에서 $m=3$을 구하고 양의 두 실근 조건을 확인한다.",
    "crossConceptKeys": [
      "CC_ROOT_COEFFICIENT",
      "CC_QUADRATIC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-173",
    "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
    "templateKey": "TPL_H1_HIGHER_SUBSTITUTION_REDUCTION"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 4.8,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-03",
    "subUnitKey": "H22-C-03-FACTORIZATION",
    "conceptClusterKey": "H22-C-03-FACTORIZATION",
    "category": "인수분해와 삼각형의 모양",
    "tags": [
      "서술형",
      "삼각형 판별",
      "인수분해"
    ],
    "content": "[서술형 1] 삼각형 $ABC$의 세 변의 길이 $a, b, c$가 등식 $a^3-a^2b+ab^2-b^3-ac^2+bc^2=0$을 만족시킬 때, 삼각형 $ABC$는 어떤 삼각형인지 풀이과정과 함께 정확하게 쓰시오. [4.8점, 부분점수 있음]",
    "choices": [],
    "answer": "$a=b$인 이등변삼각형 또는 $c$가 빗변인 직각삼각형($\\angle C=90^\\circ$)",
    "solution": "주어진 등식의 좌변을 $a-b$가 드러나도록 묶어 인수분해하면\n$$a^2(a-b)+b^2(a-b)-c^2(a-b)=0$$\n$$(a-b)(a^2+b^2-c^2)=0$$\n따라서 $a-b=0$ 또는 $a^2+b^2-c^2=0$이다.\n즉, $a=b$이거나 $a^2+b^2=c^2$이므로\n삼각형 $ABC$는 $a=b$인 이등변삼각형 또는 빗변의 길이가 $c$인 직각삼각형($\\angle C=90^\\circ$)이다.",
    "questionPlan": {
      "reason": "세 변의 길이 관계식을 인수분해해 가능한 삼각형의 모양을 모두 판별하는 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "공통인수 $(a-b)$로 묶어 $(a-b)(a^2+b^2-c^2)=0$을 도출하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$(a-b)(a^2+b^2-c^2)=0$으로 인수분해되어 이등변삼각형 또는 직각삼각형 두 가지가 모두 답이 되도록 변형했다.",
    "primaryMethod": "좌변을 공통인수 $a-b$로 묶어 $(a-b)(a^2+b^2-c^2)=0$으로 인수분해한다.",
    "decisiveStep": "$a=b$인 이등변삼각형 또는 $c$가 빗변인 직각삼각형임을 서술한다.",
    "crossConceptKeys": [
      "CC_PYTHAGORAS"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-146",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_STANDARD"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 5.0,
    "questionType": "서술형",
    "layoutTag": "essay",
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
      "서술형",
      "곱셈 공식의 변형",
      "세제곱과 여섯제곱"
    ],
    "content": "[서술형 2] 실수 $x, y$에 대하여 $x>y$이고 $x+y=6$, $xy=3$일 때, 다음 물음에 답하시오. [5.0점, 부분점수 있음]<br>(1) $x-y$의 값을 구하시오.<br>(2) $x^3-y^3$의 값을 구하시오.<br>(3) $x^6-y^6$의 값을 구하시오.",
    "choices": [],
    "answer": "(1) $2\\sqrt{6}$ (2) $66\\sqrt{6}$ (3) $10692\\sqrt{6}$",
    "solution": "(1) $(x-y)^2=(x+y)^2-4xy=6^2-4\\cdot 3=36-12=24$\n$x>y$이므로 $x-y=\\sqrt{24}=2\\sqrt{6}$이다.\n(2) $x^3-y^3=(x-y)^3+3xy(x-y)=(2\\sqrt{6})^3+3\\cdot 3\\cdot 2\\sqrt{6}=48\\sqrt{6}+18\\sqrt{6}=66\\sqrt{6}$이다.\n(3) $x^3+y^3=(x+y)^3-3xy(x+y)=6^3-3\\cdot 3\\cdot 6=216-54=162$이므로\n$$x^6-y^6=(x^3-y^3)(x^3+y^3)=66\\sqrt{6}\\cdot 162=10692\\sqrt{6}$$",
    "questionPlan": {
      "reason": "합과 곱으로부터 차, 세제곱의 차, 여섯제곱의 차를 단계적으로 구하는 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "곱셈 공식의 변형과 합차 공식을 차례로 적용해 3소문항을 푸는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x+y=6, xy=3$ 조건으로 $x-y$, $x^3-y^3$, $x^6-y^6$을 단계별로 구하게 했다.",
    "primaryMethod": "$(x-y)^2=24$에서 $x-y=2\\sqrt{6}$을 구한 뒤 세제곱 공식에 대입한다.",
    "decisiveStep": "$x^3+y^3=162$를 구해 $x^6-y^6=(x^3-y^3)(x^3+y^3)=10692\\sqrt{6}$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-136",
    "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
    "templateKey": "TPL_H1_FORMULA_SYMMETRIC"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 5.0,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-SYSTEM_OF_EQUATIONS",
    "conceptClusterKey": "H22-C-06-SYSTEM_OF_EQUATIONS",
    "category": "연립이차방정식",
    "tags": [
      "서술형",
      "일차식과 이차식 연립"
    ],
    "content": "[서술형 3] 연립방정식 $\\begin{cases} 2x-y=5 \\\\ x^2+y^2=25 \\end{cases}$의 해를 $x=\\alpha, y=\\beta$라 할 때, 다음 물음에 답하시오. [5.0점, 부분점수 있음]<br>(1) $\\alpha, \\beta$의 값을 모두 구하시오.<br>(2) $\\alpha\\beta$의 최댓값을 구하시오.",
    "choices": [],
    "answer": "(1) $(0, -5), (4, 3)$ (2) $12$",
    "solution": "(1) $2x-y=5$에서 $y=2x-5$를 $x^2+y^2=25$에 대입하면\n$$x^2+(2x-5)^2=25 \\implies 5x^2-20x+25=25 \\implies 5x(x-4)=0$$\n따라서 $x=0$ 또는 $x=4$이다.\n$x=0$일 때 $y=-5$, $x=4$일 때 $y=3$이므로\n$(\\alpha, \\beta)=(0, -5)$ 또는 $(4, 3)$이다.\n(2) $(\\alpha, \\beta)=(0, -5)$일 때 $\\alpha\\beta=0$, $(\\alpha, \\beta)=(4, 3)$일 때 $\\alpha\\beta=12$이므로\n$\\alpha\\beta$의 최댓값은 $12$이다.",
    "questionPlan": {
      "reason": "일차식을 이차식에 대입해 연립이차방정식의 두 해를 구하고 곱의 최댓값을 찾는 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$y=2x-5$ 대입으로 $5x(x-4)=0$을 풀어 두 해와 $\\alpha\\beta$ 최댓값을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차식 $2x-y=5$와 원 $x^2+y^2=25$의 교점 $(0, -5), (4, 3)$에서 $\\alpha\\beta$의 최댓값 $12$를 구하게 했다.",
    "primaryMethod": "$y=2x-5$를 $x^2+y^2=25$에 대입해 $(0, -5), (4, 3)$을 구한다.",
    "decisiveStep": "두 해의 곱 $0$과 $12$를 비교해 최댓값 $12$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-174",
    "problemTypeKey": "PT_H1_SYSTEM_EQUATION",
    "templateKey": "TPL_H1_SYSTEM_DIRECT"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 6.0,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "category": "이차함수 구간별 그래프와 직선",
    "tags": [
      "서술형",
      "조각함수",
      "직선과의 교점 개수"
    ],
    "content": "[서술형 4] 두 이차함수 $f(x)=(x-3)^2$, $g(x)=-(x-3)^2+2$에 대하여 함수 $h(x)$를<br>$h(x)=\\begin{cases} f(x) & (x\\le 2 \\text{ 또는 } x\\ge 4) \\\\ g(x) & (2<x<4) \\end{cases}$<br>이라 하자. 직선 $y=mx+2$와 함수 $y=h(x)$의 그래프가 서로 다른 세 점에서 만나도록 하는 모든 실수 $m$의 값의 합을 $S$라 할 때, $64S^2$의 값을 풀이과정과 함께 구하시오. [6.0점, 부분점수 있음]<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 280 200\" width=\"280\" height=\"200\" style=\"display:block;margin:8px 0;max-width:100%;height:auto;\"><line x1=\"20\" y1=\"150\" x2=\"260\" y2=\"150\" stroke=\"#444\" stroke-width=\"1.2\"/><line x1=\"50\" y1=\"20\" x2=\"50\" y2=\"185\" stroke=\"#444\" stroke-width=\"1.2\"/><path d=\"M 62 30 Q 86 96 110 120\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.7\"/><path d=\"M 110 120 Q 150 60 190 120\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.7\"/><path d=\"M 190 120 Q 214 96 238 30\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.7\"/><line x1=\"30\" y1=\"88\" x2=\"250\" y2=\"122\" stroke=\"#2563eb\" stroke-width=\"1.4\" stroke-dasharray=\"4,3\"/><circle cx=\"110\" cy=\"120\" r=\"2.6\" fill=\"#111\"/><circle cx=\"190\" cy=\"120\" r=\"2.6\" fill=\"#111\"/><circle cx=\"150\" cy=\"90\" r=\"2.6\" fill=\"#111\"/><text x=\"256\" y=\"144\" font-size=\"13\" font-family=\"serif\" font-style=\"italic\">x</text><text x=\"55\" y=\"26\" font-size=\"13\" font-family=\"serif\" font-style=\"italic\">y</text><text x=\"38\" y=\"164\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">O</text><text x=\"106\" y=\"164\" font-size=\"12\" font-family=\"serif\">2</text><text x=\"146\" y=\"164\" font-size=\"12\" font-family=\"serif\">3</text><text x=\"186\" y=\"164\" font-size=\"12\" font-family=\"serif\">4</text><text x=\"36\" y=\"94\" font-size=\"12\" font-family=\"serif\">2</text></svg>",
    "choices": [],
    "answer": "$4$",
    "solution": "직선 $y=mx+2$는 $m$의 값에 관계없이 항상 점 $(0, 2)$를 지난다.\n함수 $y=h(x)$는 $x=2$에서 $f(2)=g(2)=1$, $x=4$에서 $f(4)=g(4)=1$로 연속이다.\n(i) 직선 $y=mx+2$가 $y=f(x)$에 접할 때: $(x-3)^2=mx+2 \\implies x^2-(6+m)x+7=0$의 판별식 $D=(6+m)^2-28=0$에서 $m=-6\\pm 2\\sqrt{7}$이다. $m=-6+2\\sqrt{7}$일 때 접점 $x=\\sqrt{7}\\in(2, 4)$는 $f(x)$의 정의역이 아니고, $m=-6-2\\sqrt{7}$일 때 접점 $x=-\\sqrt{7}\\le 2$에서는 교점이 $1$개뿐이다.\n(ii) 직선 $y=mx+2$가 $y=g(x)$에 접할 때: $-(x-3)^2+2=mx+2 \\implies x^2+(m-6)x+9=0$의 판별식 $D=(m-6)^2-36=0$에서 $m=0$ 또는 $m=12$이다.\n$m=0$일 때 직선 $y=2$는 $g(x)$와 꼭짓점 $(3, 2)$에서 접하고 $f(x)$와 $x=3\\pm\\sqrt{2}$ ($3-\\sqrt{2}<2, 3+\\sqrt{2}>4$)에서 만나므로 서로 다른 세 점에서 만난다.\n($m=12$일 때는 접점 $x=-3$이 구간 $(2, 4)$에 속하지 않는다.)\n(iii) 직선 $y=mx+2$가 경계점 $(2, 1)$ 또는 $(4, 1)$을 지날 때:\n- 점 $(2, 1)$을 지날 때: $2m+2=1 \\implies m=-\\dfrac{1}{2}$. 이때 $y=-\\dfrac{1}{2}x+2$는 $h(x)$와 $x=2$ 한 점에서만 만난다.\n- 점 $(4, 1)$을 지날 때: $4m+2=1 \\implies m=-\\dfrac{1}{4}$. 이때 $y=-\\dfrac{1}{4}x+2$는 $x<2$에서 $f(x)$와 $1$점, $2<x<4$에서 $g(x)$와 $x=\\dfrac{9}{4}$에서 $1$점, 그리고 $x=4$에서 $1$점으로 총 서로 다른 세 점에서 만난다.\n(참고: $-\\dfrac{1}{4}<m<0$에서는 $4$점, $m>0$ 또는 $-\\dfrac{1}{2}<m<-\\dfrac{1}{4}$에서는 $2$점이다.)\n따라서 구하는 모든 실수 $m$의 값은 $0$과 $-\\dfrac{1}{4}$이므로 $S=-\\dfrac{1}{4}$이고 $64S^2=64\\cdot\\dfrac{1}{16}=4$이다.",
    "questionPlan": {
      "mode": "EXEMPT",
      "reason": "구간별 함수식과 직선의 방정식이 제시되어 있다."
    },
    "solutionPlan": {
      "reason": "접선 조건과 경계점 (2,1), (4,1) 통과 기울기를 분류해 3교점 조건 m=0, -1/4을 찾는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "조각함수 $h(x)$와 $(0, 2)$를 지나는 직선 $y=mx+2$가 서로 다른 세 점에서 만나는 조건으로 $64S^2=4$를 구하게 했다.",
    "primaryMethod": "직선이 $g(x)$에 접할 때($m=0$)와 경계점 $(4, 1)$을 지날 때($m=-\\frac{1}{4}$) 교점 수를 판정한다.",
    "decisiveStep": "$m=0, -\\frac{1}{4}$만 $3$교점 조건을 만족하므로 $S=-\\frac{1}{4}$, $64S^2=4$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASEWORK",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-168",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY"
  }
];
