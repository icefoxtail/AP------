window.examTitle = "26_금당고_1학기_중간_고1_유사4";
window.examDisplayTitle = "2026 금당고 1학기 중간고사 고1 수학 유사4";
window.examMeta = {
  "stem": "26_금당고_1학기_중간_고1_유사4",
  "sourceArchiveFile": "original/high/h1/1mid/26_금당고_1학기_중간_고1_기출_c.js",
  "examFolder": "1mid",
  "grade": "고1",
  "curriculum": "2022",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 4,
  "questionCount": 20,
  "totalScore": 100.0,
  "ans_seq": [
    2,
    3,
    5,
    2,
    1,
    3,
    1,
    1,
    3,
    3,
    4,
    5,
    4,
    2,
    4,
    2,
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
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-01",
    "subUnitKey": "H22-C-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H22-C-01-POLYNOMIAL_BASIC",
    "category": "다항식의 연산",
    "tags": [
      "다항식의 덧셈과 뺄셈",
      "세 다항식 계산"
    ],
    "content": "세 다항식 $A=x^2-2x+3$, $B=2x^2+x-1$, $C=-x^2+3x+2$에 대하여 $2(A-B)+C$를 간단히 하면? [3.6점]",
    "choices": [
      "$-3x^2-3x+6$",
      "$-3x^2-3x+10$",
      "$-3x^2+3x+10$",
      "$-x^2-3x+10$",
      "$3x^2-3x+10$"
    ],
    "answer": "②",
    "solution": "먼저 $A-B$를 구하면\n$$A-B=(x^2-2x+3)-(2x^2+x-1)=-x^2-3x+4$$\n따라서\n$$2(A-B)+C=2(-x^2-3x+4)+(-x^2+3x+2)$$\n$$=-2x^2-6x+8-x^2+3x+2=-3x^2-3x+10$$",
    "questionPlan": {
      "reason": "세 다항식의 덧셈·뺄셈 혼합식을 동류항끼리 정리하는 순수 다항식 연산 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "괄호 안 A-B를 먼저 정리한 뒤 상수배와 덧셈을 계산하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 다항식 $A, B, C$에 대한 $2(A-B)+C$ 연산으로 확장했다.",
    "primaryMethod": "$A-B=-x^2-3x+4$를 먼저 구한 뒤 $2(A-B)+C$를 계산한다.",
    "decisiveStep": "동류항끼리 모아 $-3x^2-3x+10$을 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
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
    "points": 3.8,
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
    "category": "곱셈 공식",
    "tags": [
      "곱셈 공식의 변형",
      "세제곱의 차"
    ],
    "content": "$x-y=3$, $x^3-y^3=36$일 때, $(x+y)^2$의 값은? [3.8점]",
    "choices": [
      "$9$",
      "$11$",
      "$13$",
      "$15$",
      "$17$"
    ],
    "answer": "③",
    "solution": "곱셈 공식의 변형에 의하여\n$$x^3-y^3=(x-y)^3+3xy(x-y)$$\n여기에 $x-y=3$, $x^3-y^3=36$을 대입하면\n$$36=3^3+3xy\\cdot 3 \\implies 36=27+9xy \\implies xy=1$$\n따라서\n$$(x+y)^2=(x-y)^2+4xy=3^2+4\\cdot 1=13$$",
    "questionPlan": {
      "reason": "차와 세제곱의 차에서 곱 xy를 구한 뒤 합의 제곱을 구하는 순수 곱셈공식 변형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$x^3-y^3$ 변형식으로 $xy=1$을 구하고 $(x+y)^2=(x-y)^2+4xy$를 계산하는 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x-y$와 $x^3-y^3$에서 $xy$를 거쳐 $(x+y)^2=13$을 구하도록 역설계했다.",
    "primaryMethod": "$x^3-y^3=(x-y)^3+3xy(x-y)$에 대입해 $xy=1$을 구한다.",
    "decisiveStep": "$(x+y)^2=(x-y)^2+4xy=9+4=13$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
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
    "points": 3.8,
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
    "category": "다항식의 곱셈",
    "tags": [
      "전개식의 계수",
      "완전제곱식"
    ],
    "content": "다항식 $(2x-ay+3)^2$의 전개식에서 $xy$의 계수와 $y$의 계수의 합이 $-20$일 때, 상수 $a$의 값은? [3.8점]",
    "choices": [
      "$-2$",
      "$-1$",
      "$0$",
      "$1$",
      "$2$"
    ],
    "answer": "⑤",
    "solution": "$(2x-ay+3)^2=4x^2+a^2y^2+9-4axy-6ay+12x$이므로\n$xy$의 계수는 $-4a$, $y$의 계수는 $-6a$이다.\n두 계수의 합이 $-20$이므로\n$$-4a+(-6a)=-20 \\implies -10a=-20 \\implies a=2$$",
    "questionPlan": {
      "reason": "세 항의 완전제곱식 전개에서 특정 두 항의 계수 합 조건으로 미정계수를 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "전개 공식으로 $xy$ 계수 $-4a$와 $y$ 계수 $-6a$를 구해 합이 $-20$임을 푸는 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단일 계수 비교 대신 $xy$ 계수와 $y$ 계수의 합 조건 $-10a=-20$으로 $a=2$를 구하게 했다.",
    "primaryMethod": "$(2x-ay+3)^2$ 전개식에서 $xy$ 계수 $-4a$와 $y$ 계수 $-6a$를 찾는다.",
    "decisiveStep": "$-4a-6a=-20$에서 $a=2$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-136",
    "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
    "templateKey": "TPL_H1_FORMULA_SYMMETRIC"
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
    "subUnitKey": "H22-C-05-QUADRATIC_EQUATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_EQUATION",
    "category": "이차방정식",
    "tags": [
      "판별식",
      "이차방정식의 근의 판별"
    ],
    "content": "다음 $x$에 대한 이차방정식 중에서 서로 다른 두 허근을 갖는 것은? [3.8점]",
    "choices": [
      "$x^2-4x+4=0$",
      "$2x^2-3x+2=0$",
      "$x^2+5x-1=0$",
      "$3x^2-6x+2=0$",
      "$x^2-2\\sqrt{3}x+3=0$"
    ],
    "answer": "②",
    "solution": "각 이차방정식의 판별식을 $D$라 하면\n① $\\dfrac{D}{4}=(-2)^2-4=0$ (중근)\n② $D=(-3)^2-4\\cdot 2\\cdot 2=9-16=-7<0$ (서로 다른 두 허근)\n③ $D=5^2-4\\cdot 1\\cdot(-1)=29>0$ (서로 다른 두 실근)\n④ $\\dfrac{D}{4}=(-3)^2-3\\cdot 2=3>0$ (서로 다른 두 실근)\n⑤ $\\dfrac{D}{4}=(-\\sqrt{3})^2-3=0$ (중근)\n따라서 서로 다른 두 허근을 갖는 것은 ②이다.",
    "questionPlan": {
      "reason": "다섯 개의 이차방정식의 판별식을 계산해 D<0인 것을 판별하는 순수 근의 판별 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "각 선택지의 판별식 부호를 직접 계산해 비교하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "무리수 계수 중근 선지($x^2-2\\sqrt{3}x+3=0$)를 포함해 판별식 $D<0$ 선지 ②를 고르게 했다.",
    "primaryMethod": "다섯 이차방정식의 판별식 $D$의 부호를 각각 조사한다.",
    "decisiveStep": "②의 판별식이 $D=-7<0$임을 확인한다.",
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-161",
    "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
    "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE"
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
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_EQUATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_EQUATION",
    "category": "이차방정식",
    "tags": [
      "근과 계수의 관계",
      "상수항 결정"
    ],
    "content": "$x$에 대한 이차방정식 $2x^2-6x+k=0$의 두 근의 합을 $p$, 두 근의 곱을 $q$라 하자. $p+2q=9$일 때, 상수 $k$의 값은? [3.6점]",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "①",
    "solution": "이차방정식 $2x^2-6x+k=0$에서 근과 계수의 관계에 의하여\n$$p=\\dfrac{6}{2}=3, \\quad q=\\dfrac{k}{2}$$\n$p+2q=9$이므로\n$$3+2\\cdot\\dfrac{k}{2}=9 \\implies 3+k=9 \\implies k=6$$",
    "questionPlan": {
      "reason": "이차방정식의 두 근의 합과 곱의 관계식으로 미정 상수항 k를 구하는 순수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "근과 계수의 관계 $p=3, q=k/2$를 조건식 $p+2q=9$에 대입하는 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합과 곱을 구해 더하는 대신 합과 곱의 관계식 $p+2q=9$로부터 상수 $k=6$을 역산하게 했다.",
    "primaryMethod": "근과 계수의 관계로 $p=3$, $q=\\dfrac{k}{2}$를 구한다.",
    "decisiveStep": "$3+k=9$에서 $k=6$을 구한다.",
    "crossConceptKeys": [
      "CC_ROOT_COEFFICIENT"
    ],
    "conditionKeys": [],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-162",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 4.0,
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
      "제한된 범위의 최대·최소",
      "상수항 결정"
    ],
    "content": "$-1\\le x\\le 4$에서 이차함수 $y=x^2-4x+k$의 최솟값이 $3$일 때, 이 구간에서의 최댓값은? [4점]",
    "choices": [
      "$10$",
      "$11$",
      "$12$",
      "$13$",
      "$14$"
    ],
    "answer": "③",
    "solution": "$y=x^2-4x+k=(x-2)^2+k-4$이므로 그래프는 아래로 볼록하고 꼭짓점의 $x$좌표는 $2$이다.\n구간 $-1\\le x\\le 4$에 $x=2$가 포함되므로 최솟값은 $x=2$일 때 $k-4$이다.\n즉, $k-4=3$이므로 $k=7$이다.\n구간에서 축 $x=2$로부터 가장 먼 값은 $x=-1$이므로 최댓값은\n$$(-1-2)^2+7-4=9+3=12$$",
    "questionPlan": {
      "reason": "제한된 구간에서 최솟값이 주어졌을 때 상수항을 구하고 최댓값을 구하는 순수 이차함수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "완전제곱식 변형 후 꼭짓점에서 $k=7$을 구하고 경계 $x=-1$의 함숫값을 구하는 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "최솟값 $3$으로 $k=7$을 먼저 결정한 뒤 축에서 먼 끝점 $x=-1$의 최댓값 $12$를 구하게 했다.",
    "primaryMethod": "꼭짓점 $x=2$가 구간에 포함되므로 최솟값 $k-4=3$에서 $k=7$을 구한다.",
    "decisiveStep": "축에서 가장 먼 끝점 $x=-1$에서 최댓값 $12$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-170",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL"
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
    "standardUnitKey": "H22-C-02",
    "subUnitKey": "H22-C-02-CORE",
    "conceptClusterKey": "H22-C-02-CORE",
    "category": "항등식",
    "tags": [
      "항등식",
      "수치대입법"
    ],
    "content": "등식 $3x^2+x+4=a(x+1)(x-2)+bx(x-2)+cx(x+1)$이 $x$에 대한 항등식일 때, 세 상수 $a, b, c$에 대하여 $a+b+c$의 값은? [4점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "①",
    "solution": "주어진 등식이 $x$에 대한 항등식이므로 양변에 적당한 수를 대입한다.\n$x=0$을 대입하면 $4=-2a \\implies a=-2$\n$x=-1$을 대입하면 $3-1+4=b(-1)(-3) \\implies 6=3b \\implies b=2$\n$x=2$를 대입하면 $12+2+4=c(2)(3) \\implies 18=6c \\implies c=3$\n따라서 $a+b+c=-2+2+3=3$이다.",
    "questionPlan": {
      "reason": "항등식의 양변에 x=0, -1, 2를 대입하는 수치대입법으로 세 미정계수를 구하는 순수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "세 일차인수가 0이 되는 값을 차례로 대입하여 $a, b, c$를 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 인수의 곱 $a(x+1)(x-2)+bx(x-2)+cx(x+1)$ 꼴의 수치대입법 항등식으로 발전시켰다.",
    "primaryMethod": "인수가 $0$이 되는 $x=0, -1, 2$를 양변에 차례로 대입한다.",
    "decisiveStep": "$a=-2, b=2, c=3$을 구하여 $a+b+c=3$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "PARALLEL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-140",
    "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
    "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 3.6,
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
    "category": "복소수",
    "tags": [
      "복소수가 서로 같을 조건",
      "연립일차방정식"
    ],
    "content": "등식 $(a+2b)+(3a-b)i=8+3i$를 만족시키는 두 실수 $a, b$에 대하여 $a^2+b^2$의 값은? (단, $i=\\sqrt{-1}$) [3.6점]",
    "choices": [
      "$13$",
      "$17$",
      "$20$",
      "$25$",
      "$29$"
    ],
    "answer": "①",
    "solution": "$a, b$가 실수이므로 복소수가 서로 같을 조건에 의하여\n$$a+2b=8, \\quad 3a-b=3$$\n둘째 식에서 $b=3a-3$을 첫째 식에 대입하면\n$$a+2(3a-3)=8 \\implies 7a=14 \\implies a=2$$\n따라서 $b=3\\cdot 2-3=3$이므로 $a^2+b^2=2^2+3^2=13$이다.",
    "questionPlan": {
      "reason": "복소수 상등 조건으로 연립일차방정식을 세워 두 실수의 제곱합을 구하는 순수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "실수부분과 허수부분을 각각 비교하여 연립방정식을 푸는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "연립방정식 해 $a=2, b=3$으로부터 $a^2+b^2=13$을 구하도록 구성했다.",
    "primaryMethod": "복소수가 서로 같을 조건으로 $a+2b=8$, $3a-b=3$을 세운다.",
    "decisiveStep": "연립방정식을 풀어 $a=2, b=3$을 구하고 $a^2+b^2=13$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_NUMBER"
    ],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-155",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION"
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
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "category": "이차함수",
    "tags": [
      "이차함수와 직선의 위치 관계",
      "판별식"
    ],
    "content": "이차함수 $y=x^2+4x+k$의 그래프와 직선 $y=2x+3$이 서로 다른 두 점에서 만나도록 하는 자연수 $k$의 최댓값은? [4점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "③",
    "solution": "이차함수 $y=x^2+4x+k$의 그래프와 직선 $y=2x+3$이 서로 다른 두 점에서 만나려면 이차방정식\n$$x^2+4x+k=2x+3 \\implies x^2+2x+k-3=0$$\n이 서로 다른 두 실근을 가져야 한다.\n판별식을 $D$라 하면\n$$\\dfrac{D}{4}=1^2-(k-3)>0 \\implies 4-k>0 \\implies k<4$$\n따라서 자연수 $k$의 최댓값은 $3$이다.",
    "questionPlan": {
      "reason": "이차함수와 직선이 서로 다른 두 점에서 만날 조건을 판별식 부등식으로 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "연립이차방정식의 판별식 $D/4>0$을 풀어 자연수 최댓값을 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "접점 조건 대신 직선 $y=2x+3$과 서로 다른 두 점에서 만나는 자연수 $k$의 최댓값을 묻는다.",
    "primaryMethod": "$x^2+2x+k-3=0$의 판별식 $D/4>0$을 세운다.",
    "decisiveStep": "$k<4$에서 자연수 최댓값 $3$을 구한다.",
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-167",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.2,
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
    "category": "이차방정식",
    "tags": [
      "근과 계수의 관계",
      "차수 낮추기"
    ],
    "content": "이차방정식 $x^2-2x+3=0$의 두 근을 $\\alpha, \\beta$라 할 때, 두 수 $\\alpha^2-\\beta$, $\\beta^2-\\alpha$를 두 근으로 하고 $x^2$의 계수가 $1$인 이차방정식은? [4.2점]",
    "choices": [
      "$x^2-4x+22=0$",
      "$x^2+4x-22=0$",
      "$x^2+4x+22=0$",
      "$x^2-4x-22=0$",
      "$x^2+4x+12=0$"
    ],
    "answer": "③",
    "solution": "이차방정식 $x^2-2x+3=0$의 두 근이 $\\alpha, \\beta$이므로 근과 계수의 관계에 의하여 $\\alpha+\\beta=2$, $\\alpha\\beta=3$이고\n$$\\alpha^2=2\\alpha-3, \\quad \\beta^2=2\\beta-3$$\n따라서 두 수 $\\alpha^2-\\beta$, $\\beta^2-\\alpha$를 차수를 낮추어 정리하면\n$$\\alpha^2-\\beta=2\\alpha-3-\\beta=2\\alpha-3-(2-\\alpha)=3\\alpha-5$$\n$$\\beta^2-\\alpha=3\\beta-5$$\n두 근의 합은\n$$(3\\alpha-5)+(3\\beta-5)=3(\\alpha+\\beta)-10=3\\cdot 2-10=-4$$\n두 근의 곱은\n$$(3\\alpha-5)(3\\beta-5)=9\\alpha\\beta-15(\\alpha+\\beta)+25=9\\cdot 3-15\\cdot 2+25=22$$\n그러므로 구하는 이차방정식은 $x^2+4x+22=0$이다.",
    "questionPlan": {
      "reason": "근의 성질을 이용해 이차항을 일차식으로 낮춘 뒤 새로운 이차방정식을 작성하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$\\alpha^2=2\\alpha-3$으로 차수를 낮춰 $3\\alpha-5, 3\\beta-5$의 합과 곱을 계산하는 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "차수 낮추기로 $\\alpha^2-\\beta=3\\alpha-5$ 꼴로 바꾼 뒤 새로운 이차방정식 $x^2+4x+22=0$을 작성하게 했다.",
    "primaryMethod": "$\\alpha^2=2\\alpha-3$과 $\\beta=2-\\alpha$를 대입해 $\\alpha^2-\\beta=3\\alpha-5$로 단순화한다.",
    "decisiveStep": "두 근 $3\\alpha-5, 3\\beta-5$의 합 $-4$와 곱 $22$로 $x^2+4x+22=0$을 세운다.",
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
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-03",
    "subUnitKey": "H22-C-03-FACTORIZATION",
    "conceptClusterKey": "H22-C-03-FACTORIZATION",
    "category": "인수분해",
    "tags": [
      "항등식",
      "완전제곱식 인수"
    ],
    "content": "일차식 $f(x)$에 대하여 다항식 $x^3-64-f(x)$가 $(x-4)(x+a)^2$으로 인수분해될 때, $f(5)$의 값은? (단, $a$는 상수이다.) [4.4점]",
    "choices": [
      "$-12$",
      "$0$",
      "$6$",
      "$12$",
      "$24$"
    ],
    "answer": "④",
    "solution": "주어진 조건에 의하여\n$$x^3-64-f(x)=(x-4)(x+a)^2$$\n우변을 전개하면\n$$(x-4)(x^2+2ax+a^2)=x^3+(2a-4)x^2+(a^2-8a)x-4a^2$$\n좌변에서 $f(x)$는 일차식이므로 $x^2$의 계수는 $0$이어야 한다. 따라서\n$$2a-4=0 \\implies a=2$$\n$a=2$를 우변에 대입하면\n$$x^3-64-f(x)=x^3-12x-16$$\n따라서 $f(x)=12x-48$이므로 $f(5)=12\\cdot 5-48=12$이다.",
    "questionPlan": {
      "reason": "삼차식과 일차식의 차가 완전제곱 인수를 갖도록 계수비교로 일차식을 결정하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "우변 전개식에서 $x^2$ 계수가 $0$임을 이용해 $a=2$를 구하고 $f(x)$를 결정하는 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수항 $-64$와 인수 $(x-4)(x+a)^2$을 설정해 $a=2$ 및 $f(5)=12$를 구하게 했다.",
    "primaryMethod": "$(x-4)(x+a)^2$의 전개식에서 $x^2$ 계수 $2a-4=0$이므로 $a=2$를 구한다.",
    "decisiveStep": "$x^3-64-f(x)=x^3-12x-16$에서 $f(x)=12x-48$을 구해 $f(5)=12$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-147",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_STANDARD"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.4,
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
      "이차식으로 나눈 나머지",
      "몫의 나머지"
    ],
    "content": "다항식 $f(x)$를 $x+2$로 나누었을 때의 몫은 $Q(x)$, 나머지는 $3$이고, $Q(x)$를 $x-1$로 나누었을 때의 나머지는 $-2$이다. $f(x)$를 $(x+2)(x-1)$로 나누었을 때의 나머지를 $R(x)$라 할 때, $R(4)$의 값은? [4.4점]",
    "choices": [
      "$-1$",
      "$-3$",
      "$-5$",
      "$-7$",
      "$-9$"
    ],
    "answer": "⑤",
    "solution": "조건에 의하여 $f(x)=(x+2)Q(x)+3$이고, $Q(x)$를 $x-1$로 나누었을 때의 몫을 $P(x)$라 하면 $Q(x)=(x-1)P(x)-2$이다.\n이를 앞 식에 대입하면\n$$f(x)=(x+2)\\{(x-1)P(x)-2\\}+3$$\n$$=(x+2)(x-1)P(x)-2(x+2)+3=(x+2)(x-1)P(x)-2x-1$$\n따라서 $f(x)$를 $(x+2)(x-1)$로 나누었을 때의 나머지는 $R(x)=-2x-1$이므로\n$$R(4)=-2\\cdot 4-1=-9$$",
    "questionPlan": {
      "reason": "몫 다항식 Q(x)에 대한 나머지 조건을 연쇄 대입해 이차식 나눗셈의 나머지를 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$Q(x)=(x-1)P(x)-2$를 $f(x)=(x+2)Q(x)+3$에 대입해 $R(x)$를 구하는 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "몫 $Q(x)$의 나머지 조건을 대입해 일차 나머지 $R(x)=-2x-1$과 $R(4)=-9$를 구하게 했다.",
    "primaryMethod": "$Q(x)=(x-1)P(x)-2$를 $f(x)=(x+2)Q(x)+3$에 대입한다.",
    "decisiveStep": "나머지 $R(x)=-2x-1$을 구해 $R(4)=-9$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-143",
    "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
    "templateKey": null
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
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "category": "이차함수",
    "tags": [
      "판별식",
      "항등식과 접선"
    ],
    "content": "이차함수 $y=kx^2+2(k-2)x+k+5$의 그래프와 직선 $y=ax+b$가 $0$이 아닌 실수 $k$의 값에 관계없이 항상 접할 때, $ab$의 값은? (단, $a, b$는 상수이다.) [4.6점]",
    "choices": [
      "$-32$",
      "$-28$",
      "$-24$",
      "$-20$",
      "$-16$"
    ],
    "answer": "④",
    "solution": "이차함수 $y=kx^2+2(k-2)x+k+5$의 그래프와 직선 $y=ax+b$가 접하므로 이차방정식\n$$kx^2+\\{2k-(a+4)\\}x+(k+5-b)=0$$\n의 판별식을 $D$라 하면 $D=0$이어야 한다.\n$$D=\\{2k-(a+4)\\}^2-4k(k+5-b)=0$$\n$$4k^2-4(a+4)k+(a+4)^2-4k^2-4(5-b)k=0$$\n$$\\{-4(a+4)-4(5-b)\\}k+(a+4)^2=0$$\n이 등식이 $0$이 아닌 모든 실수 $k$에 대하여 성립하므로 $k$에 대한 항등식의 성질에 의하여\n$$(a+4)^2=0 \\implies a=-4$$\n$$-4(a+4)-4(5-b)=0 \\implies -4(0)-4(5-b)=0 \\implies b=5$$\n따라서 $ab=(-4)\\cdot 5=-20$이다.",
    "questionPlan": {
      "reason": "매개변수 k를 포함한 이차함수가 k와 무관하게 직선 y=ax+b에 접할 조건을 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "판별식 $D=0$을 $k$에 대한 내림차순으로 정리해 계수비교를 적용하는 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선 $y=ax+b$가 $k$에 관계없이 항상 접할 조건으로 $ab=-20$을 구하게 했다.",
    "primaryMethod": "$D=0$을 $k$에 대한 일차식 형태로 정리한다.",
    "decisiveStep": "$k$의 계수와 상수항을 모두 $0$으로 두어 $a=-4, b=5$를 구한다.",
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-169",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY"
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
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_APPLICATION",
    "category": "이차함수의 활용",
    "tags": [
      "이차함수의 최대·최소 활용",
      "포물선 내접 직사각형"
    ],
    "content": "아래 그림과 같이 밑변의 폭이 $6$이고 높이가 $9$인 포물선 모양의 도형 안에, 한 변이 밑변 위에 있고 윗변의 두 꼭짓점이 포물선 위에 있는 직사각형을 그리려고 한다. 이 직사각형의 둘레의 길이가 최대일 때, 그 최댓값은? [4.8점]<div class=\"q-figure\" style=\"margin:12px 0;text-align:center;\"><svg viewBox=\"0 0 260 220\" width=\"260\" height=\"220\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"20\" y1=\"190\" x2=\"240\" y2=\"190\" stroke=\"#334155\" stroke-width=\"1.6\"/><path d=\"M 40 190 Q 130 -120 220 190\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.2\"/><rect x=\"100\" y=\"54\" width=\"60\" height=\"136\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"1.8\"/><line x1=\"130\" y1=\"35\" x2=\"130\" y2=\"190\" stroke=\"#64748b\" stroke-width=\"1.2\" stroke-dasharray=\"4,3\"/><text x=\"135\" y=\"115\" font-size=\"11\" fill=\"#475569\">9</text><text x=\"125\" y=\"207\" font-size=\"11\" fill=\"#334155\">6</text><line x1=\"40\" y1=\"196\" x2=\"220\" y2=\"196\" stroke=\"#64748b\" stroke-width=\"1\"/></svg></div>",
    "choices": [
      "$18$",
      "$20$",
      "$22$",
      "$24$",
      "$26$"
    ],
    "answer": "②",
    "solution": "포물선의 밑변의 중점을 원점 $(0, 0)$, 대칭축을 $y$축으로 잡으면 포물선의 꼭짓점은 $(0, 9)$이고 밑변의 양 끝점은 $(-3, 0)$, $(3, 0)$이므로 포물선의 방정식은\n$$y=9-x^2$$\n직사각형의 오른쪽 아래 꼭짓점의 좌표를 $(t, 0)$ ($0<t<3$)이라 하면 오른쪽 위 꼭짓점의 좌표는 $(t, 9-t^2)$이다.\n따라서 직사각형의 가로는 $2t$, 세로는 $9-t^2$이므로 둘레의 길이 $L(t)$는\n$$L(t)=2\\{2t+(9-t^2)\\}=-2t^2+4t+18=-2(t-1)^2+20$$\n$0<t<3$에 $t=1$이 포함되므로 둘레의 길이의 최댓값은 $t=1$일 때 $20$이다.",
    "questionPlan": {
      "reason": "폭 6, 높이 9인 포물선과 내접 직사각형을 SVG 도형으로 제시하고 둘레 최댓값을 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "좌표평면에 포물선 $y=9-x^2$을 설정해 둘레 이차함수의 꼭짓점에서 최댓값 $20$을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "폭 $6$, 높이 $9$의 포물선 도형과 SVG 그림을 새로 제작해 둘레 최댓값 $20$을 구하게 했다.",
    "primaryMethod": "대칭축을 $y$축으로 잡아 포물선 식 $y=9-x^2$과 가로 $2t$, 세로 $9-t^2$을 세운다.",
    "decisiveStep": "둘레 $L(t)=-2(t-1)^2+20$에서 $t=1$일 때 최댓값 $20$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-170",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 5.0,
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
    "category": "복소수",
    "tags": [
      "복소수의 거듭제곱",
      "주기성"
    ],
    "content": "실수 $a$에 대하여 복소수 $z=(a^2-16)+(a+4)i$라 하자. $z^2$이 음의 실수일 때,<br>$$\\left(\\dfrac{1+\\sqrt{3}i}{2}\\right)^n=\\dfrac{(z-\\bar{z})i}{16}$$<br>를 만족시키는 $100$ 이하의 자연수 $n$의 개수는? (단, $\\bar{z}$는 $z$의 켤레복소수이고, $i=\\sqrt{-1}$이다.) [5점]",
    "choices": [
      "$14$",
      "$15$",
      "$16$",
      "$17$",
      "$18$"
    ],
    "answer": "④",
    "solution": "$z^2$이 음의 실수가 되려면 $z$가 $0$이 아닌 순허수이어야 하므로\n$$a^2-16=0 \\text{ 이고 } a+4\\neq 0$$\n따라서 $a=4$이고 $z=8i$, $\\bar{z}=-8i$이다.\n그러므로 우변은\n$$\\dfrac{(z-\\bar{z})i}{16}=\\dfrac{(8i-(-8i))i}{16}=\\dfrac{16i^2}{16}=-1$$\n한편 $\\omega=\\dfrac{1+\\sqrt{3}i}{2}$라 하면 $2\\omega-1=\\sqrt{3}i$이므로 양변을 제곱하면\n$$4\\omega^2-4\\omega+1=-3 \\implies \\omega^2-\\omega+1=0$$\n양변에 $\\omega+1$을 곱하면 $\\omega^3+1=0$, 즉 $\\omega^3=-1$이고 $\\omega^6=1$이다.\n따라서 $\\omega^n=-1$이 되려면 $n=6k-3$ ($k$는 자연수) 꼴이어야 한다.\n$6k-3\\le 100 \\implies 6k\\le 103 \\implies k\\le 17$이므로 구하는 자연수 $n$의 개수는 $17$이다.",
    "questionPlan": {
      "reason": "z^2<0 조건으로 z를 결정한 뒤 6주기 복소수 거듭제곱이 -1이 되는 자연수 개수를 구하는 고난도 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$a=4$로 우변 $-1$을 구한 뒤 $\\omega^3=-1$의 6주기 성질로 $n\\equiv 3\\pmod 6$을 세는 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주기 $6$인 복소수 $\\frac{1+\\sqrt{3}i}{2}$의 거듭제곱이 $-1$이 되는 $100$ 이하 자연수 개수를 묻도록 심화했다.",
    "primaryMethod": "$z^2<0$에서 $a=4, z=8i$를 구하여 우변의 값이 $-1$임을 계산한다.",
    "decisiveStep": "$\\omega=\\frac{1+\\sqrt{3}i}{2}$가 $\\omega^3=-1, \\omega^6=1$임을 이용해 $n=6k-3\\le 100$인 $17$개를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_PURE_IMAGINARY",
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-158",
    "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
    "templateKey": "TPL_H1_COMPLEX_I_PERIOD"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 5.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_APPLICATION",
    "category": "이차함수와 직선",
    "tags": [
      "이차함수와 직선의 교점",
      "최댓값"
    ],
    "content": "$x^2$의 계수가 $1$인 이차함수 $y=f(x)$의 그래프와 직선 $y=4x+k$가 서로 다른 두 점에서 만난다. 두 교점의 $x$좌표를 각각 $\\alpha, \\beta$ ($\\alpha<\\beta$)라 할 때, $\\beta-\\alpha=4$이고 $f(2)=5$이다. 이때 상수 $k$의 최댓값은? [5.2점]",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "②",
    "solution": "방정식 $f(x)-(4x+k)=0$의 두 근이 $\\alpha, \\beta$이고 $f(x)$의 $x^2$의 계수가 $1$이므로\n$$f(x)-(4x+k)=(x-\\alpha)(x-\\beta)$$\n두 근의 평균을 $m=\\dfrac{\\alpha+\\beta}{2}$이라 하면 $\\beta-\\alpha=4$이므로 $\\alpha=m-2$, $\\beta=m+2$이다.\n따라서\n$$f(x)=(x-m+2)(x-m-2)+4x+k=(x-m)^2-4+4x+k$$\n여기에 $f(2)=5$를 대입하면\n$$(2-m)^2-4+8+k=5 \\implies (m-2)^2+k=1 \\implies k=-(m-2)^2+1$$\n$m$은 실수이므로 $-(m-2)^2\\le 0$이고, 따라서 상수 $k$의 최댓값은 $m=2$일 때 $1$이다.",
    "questionPlan": {
      "reason": "이차함수와 직선의 두 교점의 차가 일정할 때 한 점 함숫값 조건으로 절편 k의 최댓값을 구하는 고난도 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "두 교점을 $m-2, m+2$로 매개화하여 $f(2)=5$에서 $k$를 $m$의 이차식으로 표현하는 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "비율 $\\alpha:\\beta$ 조건 대신 두 교점 차 $\\beta-\\alpha=4$를 주고 $k=-(m-2)^2+1$의 최댓값 $1$을 구하게 했다.",
    "primaryMethod": "$\\alpha=m-2, \\beta=m+2$로 두고 $f(x)=(x-m)^2-4+4x+k$를 세운다.",
    "decisiveStep": "$f(2)=5$를 대입해 얻은 $k=-(m-2)^2+1$에서 최댓값 $1$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-170",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 5.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "category": "이차함수의 그래프",
    "tags": [
      "구간별 함수",
      "그래프의 교점 개수"
    ],
    "content": "함수 $f(x)=\\begin{cases} -x^2 & (x<0) \\\\ x^2-4x & (x\\ge 0) \\end{cases}$이고, 양수 $a$에 대하여 함수 $g(x)$를<br>$$g(x)=\\begin{cases} ax+2a & (x<-2) \\\\ 0 & (-2\\le x<2) \\\\ ax-2a & (x\\ge 2) \\end{cases}$$<br>라 하자. 두 함수 $y=f(x)$와 $y=g(x)$의 그래프가 서로 다른 세 점에서 만나도록 하는 양수 $a$의 최댓값은? [5.2점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "⑤",
    "solution": "각 구간별로 두 그래프의 교점의 개수를 조사하자.\n(i) $-2\\le x<2$일 때: $g(x)=0$이므로 $x<0$에서 $-x^2=0$은 해가 없고, $0\\le x<2$에서 $x^2-4x=0$의 해는 $x=0$뿐이다. 따라서 교점은 $1$개이다.\n(ii) $x\\ge 2$일 때: 방정식 $x^2-4x=ax-2a$, 즉 $h(x)=x^2-(4+a)x+2a=0$에서 $h(2)=4-8-2a+2a=-4<0$이고 아래로 볼록하므로 $x>2$에서 항상 $1$개의 실근을 갖는다.\n(iii) $x<-2$일 때: 방정식 $-x^2=ax+2a$, 즉 $x^2+ax+2a=0$이 $x<-2$에서 실근을 가져야 한다.\n$p(x)=x^2+ax+2a$라 하면 $p(-2)=4>0$이고 축은 $x=-\\dfrac{a}{2}$이다.\n판별식 $D=a^2-8a=a(a-8)\\ge 0$이고 $-\\dfrac{a}{2}<-2$ ($a>4$)이어야 하므로:\n$a>8$이면 $x<-2$에서 서로 다른 $2$개의 교점이 생겨 전체 교점이 $4$개가 되고,\n$a=8$이면 $x=-4$에서 접하여 $x<-2$에서 $1$개의 교점이 생겨 전체 교점이 $1+1+1=3$개가 되며,\n$0<a<8$이면 $x<-2$에서 교점이 $0$개이므로 전체 교점이 $2$개가 된다.\n따라서 서로 다른 세 점에서 만나도록 하는 양수 $a$의 최댓값은 $8$이다.",
    "questionPlan": {
      "reason": "구간별로 정의된 이차함수와 꺾인 직선 그래프의 교점이 3개가 되는 기울기 a를 판별하는 고난도 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "세 구간 $[-2,2)$, $[2,\\infty)$, $(-\\infty,-2)$으로 나누어 교점 개수를 합산하는 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "구간 경계 $\\pm 2$와 $x^2-4x$로 식을 재구성해 $x<-2$에서 접할 때($a=8$) 교점 $3$개가 됨을 판정하게 했다.",
    "primaryMethod": "구간 $[-2,2)$와 $[2,\\infty)$에서 항상 교점이 각각 $1$개씩 생김을 보인다.",
    "decisiveStep": "$x<-2$에서 $x^2+ax+2a=0$이 접하는 $a=8$일 때만 총 교점이 $3$개가 된다.",
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "CASEWORK",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-168",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "서·논술형 1",
    "displayNo": "서·논술형 1",
    "sourceOrdinal": 18,
    "points": 8.0,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-01",
    "subUnitKey": "H22-C-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H22-C-01-POLYNOMIAL_BASIC",
    "category": "조립제법과 나머지정리",
    "tags": [
      "서술형",
      "조립제법",
      "나머지정리"
    ],
    "content": "[서·논술형 1] 다음은 삼차다항식 $P(x)=ax^3+bx^2+cx+13$을 $x-2$로 나누었을 때의 몫과 나머지를 조립제법을 이용하여 구하는 과정의 일부를 나타낸 것이다.<br><div class=\"question-table-wrap\"><table class=\"question-table\" style=\"width:230px;max-width:230px;margin:8px auto;border-collapse:collapse;table-layout:fixed;font-size:9pt;text-align:center;\"><tr><td style=\"border:none;border-right:1px solid #000;width:34px;padding:3px 5px;\">$2$</td><td style=\"border:none;padding:3px 5px;\">$a$</td><td style=\"border:none;padding:3px 5px;\">$b$</td><td style=\"border:none;padding:3px 5px;\">$c$</td><td style=\"border:none;padding:3px 5px;\">$13$</td></tr><tr><td style=\"border:none;border-right:1px solid #000;padding:3px 5px;\"></td><td style=\"border:none;padding:3px 5px;\"></td><td style=\"border:none;padding:3px 5px;\">$4$</td><td style=\"border:none;padding:3px 5px;\">$-2$</td><td style=\"border:none;padding:3px 5px;\">$-6$</td></tr><tr><td style=\"border:none;border-right:1px solid #000;border-top:1px solid #000;padding:3px 5px;\"></td><td style=\"border:none;border-top:1px solid #000;padding:3px 5px;\">$2$</td><td style=\"border:none;border-top:1px solid #000;padding:3px 5px;\">$-1$</td><td style=\"border:none;border-top:1px solid #000;padding:3px 5px;\">$-3$</td><td style=\"border:none;border-top:1px solid #000;padding:3px 5px;\">$7$</td></tr></table></div>$P(x)$를 $x-4$로 나누었을 때의 나머지를 구하는 과정을 풀이와 함께 상세하게 서술하시오. [8점]",
    "choices": [],
    "answer": "$57$",
    "solution": "조립제법의 과정으로부터 각 계수를 차례로 구하면\n$a=2$\n$b+4=-1 \\implies b=-5$\n$c+(-2)=-3 \\implies c=-1$\n나머지도 $13+(-6)=7$로 주어진 값과 같다.\n따라서 삼차다항식 $P(x)$는\n$$P(x)=2x^3-5x^2-x+13$$\n나머지정리에 의하여 $P(x)$를 $x-4$로 나누었을 때의 나머지는 $P(4)$이므로\n$$P(4)=2\\cdot 4^3-5\\cdot 4^2-4+13=128-80-4+13=57$$",
    "questionPlan": {
      "reason": "조립제법 표의 빈 계수 a, b, c를 역산해 삼차다항식을 복원하고 나머지정리를 적용하는 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "조립제법 표에서 $a, b, c$를 구해 $P(x)$를 결정하고 $P(4)$를 계산하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "조립제법 표의 나누는 수 $2$와 계수들을 새로 구성해 $P(4)=57$을 구하게 했다.",
    "primaryMethod": "조립제법 표에서 $a=2, b=-5, c=-1$을 구해 $P(x)=2x^3-5x^2-x+13$을 복원한다.",
    "decisiveStep": "나머지정리로 $P(4)=128-80-4+13=57$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-139",
    "problemTypeKey": "PT_H1_POLY_DIVISION",
    "templateKey": "TPL_H1_POLY_DIVISION_EXECUTION"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "서·논술형 2",
    "displayNo": "서·논술형 2",
    "sourceOrdinal": 19,
    "points": 8.0,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-01",
    "subUnitKey": "H22-C-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H22-C-01-POLYNOMIAL_BASIC",
    "category": "곱셈 공식의 활용",
    "tags": [
      "서술형",
      "구의 겉넓이와 부피",
      "곱셈 공식의 변형"
    ],
    "content": "[서·논술형 2] 다음 그림과 같이 반지름의 길이가 각각 $r_1, r_2$인 두 구가 서로 외접하고 있다. 두 구의 중심 사이의 거리가 $9$이고 두 구의 겉넓이의 합이 $180\\pi$일 때, 두 구의 부피의 합을 $a\\pi$라 하자. $a$의 값을 구하는 과정을 풀이와 함께 상세하게 서술하시오. [8점]<div class=\"q-figure\" style=\"margin:12px 0;text-align:center;\"><svg viewBox=\"0 0 280 170\" width=\"280\" height=\"170\" xmlns=\"http://www.w3.org/2000/svg\"><circle cx=\"95\" cy=\"85\" r=\"60\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\"/><ellipse cx=\"95\" cy=\"85\" rx=\"60\" ry=\"18\" fill=\"none\" stroke=\"#93c5fd\" stroke-width=\"1.2\" stroke-dasharray=\"4,3\"/><circle cx=\"195\" cy=\"85\" r=\"40\" fill=\"none\" stroke=\"#059669\" stroke-width=\"2\"/><ellipse cx=\"195\" cy=\"85\" rx=\"40\" ry=\"13\" fill=\"none\" stroke=\"#6ee7b7\" stroke-width=\"1.2\" stroke-dasharray=\"4,3\"/><line x1=\"95\" y1=\"85\" x2=\"195\" y2=\"85\" stroke=\"#334155\" stroke-width=\"1.4\"/><circle cx=\"95\" cy=\"85\" r=\"2.8\" fill=\"#0f172a\"/><circle cx=\"195\" cy=\"85\" r=\"2.8\" fill=\"#0f172a\"/><text x=\"120\" y=\"77\" font-size=\"11\" fill=\"#2563eb\">r₁</text><text x=\"170\" y=\"77\" font-size=\"11\" fill=\"#059669\">r₂</text></svg></div>",
    "choices": [],
    "answer": "$324$",
    "solution": "두 구가 외접하므로 중심 사이의 거리는 두 반지름의 길이의 합과 같다.\n$$r_1+r_2=9$$\n두 구의 겉넓이의 합이 $180\\pi$이므로\n$$4\\pi r_1^2+4\\pi r_2^2=180\\pi \\implies r_1^2+r_2^2=45$$\n곱셈 공식의 변형에 의하여\n$$(r_1+r_2)^2=r_1^2+r_2^2+2r_1r_2$$\n$$9^2=45+2r_1r_2 \\implies 2r_1r_2=36 \\implies r_1r_2=18$$\n한편 두 구의 부피의 합은\n$$\\dfrac{4}{3}\\pi r_1^3+\\dfrac{4}{3}\\pi r_2^3=\\dfrac{4}{3}\\pi(r_1^3+r_2^3)$$\n여기서\n$$r_1^3+r_2^3=(r_1+r_2)^3-3r_1r_2(r_1+r_2)=9^3-3\\cdot 18\\cdot 9=729-486=243$$\n이므로 두 구의 부피의 합은\n$$\\dfrac{4}{3}\\pi\\cdot 243=324\\pi$$\n따라서 $a=324$이다.",
    "questionPlan": {
      "reason": "외접하는 두 구의 SVG 도형과 중심거리·겉넓이 합으로 부피 합을 구하는 곱셈공식 활용 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "중심거리 $r_1+r_2=9$와 겉넓이 합으로 $r_1r_2=18$을 구한 뒤 세제곱 합 공식을 적용하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중심거리 $9$, 겉넓이 합 $180\\pi$ 조건과 외접 두 구 SVG 도형을 제시해 부피 합 $324\\pi$를 구하게 했다.",
    "primaryMethod": "$r_1+r_2=9$와 $r_1^2+r_2^2=45$로부터 $r_1r_2=18$을 구한다.",
    "decisiveStep": "$r_1^3+r_2^3=243$을 구해 부피 합 $\\frac{4}{3}\\pi\\cdot 243=324\\pi$, 즉 $a=324$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-136",
    "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
    "templateKey": "TPL_H1_FORMULA_SYMMETRIC"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "서·논술형 3",
    "displayNo": "서·논술형 3",
    "sourceOrdinal": 20,
    "points": 12.0,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_APPLICATION",
    "category": "이차함수의 최대·최소",
    "tags": [
      "서술형",
      "이동 구간의 최대·최소 차",
      "방정식의 실근 개수"
    ],
    "content": "[서·논술형 3] 실수 $t$에 대하여 $t\\le x\\le t+2$에서 이차함수 $f(x)=x^2-8x+19$의 최댓값과 최솟값의 차를 $g(t)$라 하자. $t$에 대한 방정식 $g(t)=\\dfrac{1}{2}$, $g(t)=1$, $g(t)=3$의 서로 다른 실근의 개수를 각각 $a, b, c$라 할 때, $a+b+c$의 값을 풀이 과정과 함께 상세하게 서술하시오. [12점]",
    "choices": [],
    "answer": "$3$",
    "solution": "$f(x)=(x-4)^2+3$의 축은 $x=4$이고, 구간 $[t, t+2]$의 중점은 $x=t+1$이다. $t$의 범위에 따라 최댓값과 최솟값의 차 $g(t)$를 구하면 다음과 같다.\n(i) $t+2<4$, 즉 $t<2$일 때: 구간에서 $f(x)$는 감소하므로\n$$g(t)=f(t)-f(t+2)=(t-4)^2-(t-2)^2=-4t+12$$\n(ii) $2\\le t<3$일 때: $t+1<4\\le t+2$이므로 최솟값은 $f(4)=3$, 최댓값은 $f(t)=(t-4)^2+3$이다.\n$$g(t)=f(t)-f(4)=(t-4)^2$$\n(iii) $3\\le t\\le 4$일 때: $t\\le 4\\le t+1$이므로 최솟값은 $f(4)=3$, 최댓값은 $f(t+2)=(t-2)^2+3$이다.\n$$g(t)=f(t+2)-f(4)=(t-2)^2$$\n(iv) $t>4$일 때: 구간에서 $f(x)$는 증가하므로\n$$g(t)=f(t+2)-f(t)=(t-2)^2-(t-4)^2=4t-12$$\n따라서 함수 $y=g(t)$는 $t<3$에서 감소하고 $t>3$에서 증가하며, 최솟값은 $g(3)=1$이다.\n그러므로 각 방정식의 서로 다른 실근의 개수는\n- $g(t)=\\dfrac{1}{2}$: $1$보다 작으므로 실근이 없다. ($a=0$)\n- $g(t)=1$: $t=3$ 하나뿐이다. ($b=1$)\n- $g(t)=3$: $1$보다 크므로 서로 다른 실근이 $2$개이다. ($c=2$)\n따라서 $a+b+c=0+1+2=3$이다.",
    "questionPlan": {
      "reason": "구간 [t, t+2]에서 이차함수의 최대·최소 차 함수 g(t)를 구간 분할로 구하고 실근 개수를 판별하는 최고난도 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "축 $x=4$와 구간 중점 $t+1$을 기준으로 4구간으로 나누어 $g(t)$ 최솟값 $1$을 구하는 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "축 $x=4$ 기준으로 $g(t)$를 4구간으로 분할해 최솟값 $g(3)=1$ 경계에서의 실근 개수 $0, 1, 2$를 모두 묻도록 구성했다.",
    "primaryMethod": "축 $x=4$와 구간 중점 $t+1$의 위치 관계로 $g(t)$를 4개 구간으로 나누어 구한다.",
    "decisiveStep": "$g(t)$의 최솟값이 $g(3)=1$임을 밝혀 $a=0, b=1, c=2$로부터 $a+b+c=3$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASEWORK",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-170",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL"
  }
];
