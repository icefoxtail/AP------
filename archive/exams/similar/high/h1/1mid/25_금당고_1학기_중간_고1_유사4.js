window.examTitle = "25_금당고_1학기_중간_고1_유사4";
window.examDisplayTitle = "2025 금당고 1학기 중간고사 고1 수학 유사4";
window.examMeta = {
  "stem": "25_금당고_1학기_중간_고1_유사4",
  "sourceArchiveFile": "original/high/h1/1mid/25_금당고_1학기_중간_고1_기출.js",
  "examFolder": "1mid",
  "grade": "고1",
  "curriculum": "2022",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 4,
  "questionCount": 22,
  "totalScore": 100.0,
  "ans_seq": [
    4,
    3,
    1,
    3,
    2,
    4,
    3,
    2,
    5,
    4,
    1,
    1,
    5,
    1,
    3,
    2,
    5,
    2,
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
    "standardUnitKey": "H22-C-04",
    "subUnitKey": "H22-C-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H22-C-04-COMPLEX_OPERATION",
    "category": "복소수의 덧셈과 뺄셈",
    "tags": [
      "켤레복소수",
      "복소수의 상등"
    ],
    "content": "복소수 $z=a+(b-2)i$에 대하여 $z+\\overline{z}=8$, $z-\\overline{z}=6i$일 때, 실수 $a, b$에 대하여 $a+b$의 값은? (단, $i=\\sqrt{-1}$이고, $\\overline{z}$는 $z$의 켤레복소수이다.) [3.5점]",
    "choices": [
      "$3$",
      "$5$",
      "$7$",
      "$9$",
      "$11$"
    ],
    "answer": "④",
    "solution": "$\\overline{z}=a-(b-2)i$이므로\n$$z+\\overline{z}=2a=8 \\implies a=4$$\n$$z-\\overline{z}=2(b-2)i=6i \\implies b-2=3 \\implies b=5$$\n따라서 $a+b=4+5=9$이다.",
    "questionPlan": {
      "reason": "복소수 z와 켤레복소수의 합과 차 조건으로 실수부·허수부 미지수를 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$z+\\overline{z}=2a$, $z-\\overline{z}=2(b-2)i$를 비교하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "켤레복소수 구하기 대신 $z+\\overline{z}=8, z-\\overline{z}=6i$ 조건으로 $a+b=9$를 구하게 했다.",
    "primaryMethod": "$z+\\overline{z}=2a=8$과 $z-\\overline{z}=2(b-2)i=6i$를 세운다.",
    "decisiveStep": "$a=4, b=5$를 구해 $a+b=9$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_NUMBER"
    ],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-157",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "templateKey": "TPL_H1_COMPLEX_CONJUGATE_NORM"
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
    "category": "곱셈 공식",
    "tags": [
      "다항식의 전개",
      "세제곱의 합"
    ],
    "content": "다항식 $(3x+2)(ax^2+bx+4)$를 전개한 식이 $27x^3+c$일 때, 상수 $a, b, c$에 대하여 $a+b+c$의 값은? [3.5점]",
    "choices": [
      "$7$",
      "$9$",
      "$11$",
      "$13$",
      "$15$"
    ],
    "answer": "③",
    "solution": "곱셈 공식 $(A+B)(A^2-AB+B^2)=A^3+B^3$에서 $A=3x, B=2$라 하면\n$$(3x+2)(9x^2-6x+4)=(3x)^3+2^3=27x^3+8$$\n따라서 $a=9, b=-6, c=8$이므로\n$$a+b+c=9+(-6)+8=11$$",
    "questionPlan": {
      "reason": "세제곱의 합 곱셈 공식을 역으로 이용해 미정계수 a, b, c의 합을 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$(3x+2)(9x^2-6x+4)=27x^3+8$과 계수를 비교하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$(3x+2)(ax^2+bx+4)=27x^3+c$에서 세 계수 $a, b, c$를 역산해 합 $11$을 구하게 했다.",
    "primaryMethod": "곱셈 공식 $(3x+2)(9x^2-6x+4)=27x^3+8$을 적용한다.",
    "decisiveStep": "$a=9, b=-6, c=8$에서 $a+b+c=11$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-137",
    "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
    "templateKey": "TPL_H1_POLY_OPERATION_DIRECT"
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
    "standardUnitKey": "H22-C-01",
    "subUnitKey": "H22-C-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H22-C-01-POLYNOMIAL_BASIC",
    "category": "다항식의 덧셈과 뺄셈",
    "tags": [
      "다항식의 연산",
      "계수의 곱"
    ],
    "content": "두 다항식 $A=x^2-2xy+3y^2$, $B=2x^2+xy-y^2$에 대하여 등식 $2A-X=B+A$를 만족시키는 다항식 $X$에서 $xy$의 계수와 $y^2$의 계수의 곱은? [3.5점]",
    "choices": [
      "$-12$",
      "$-8$",
      "$-4$",
      "$4$",
      "$12$"
    ],
    "answer": "①",
    "solution": "주어진 등식을 정리하면 $X=A-B$이므로\n$$X=(x^2-2xy+3y^2)-(2x^2+xy-y^2)=-x^2-3xy+4y^2$$\n따라서 $xy$의 계수는 $-3$, $y^2$의 계수는 $4$이므로 두 수의 곱은 $(-3)\\cdot 4=-12$이다.",
    "questionPlan": {
      "reason": "등식 2A-X=B+A를 만족시키는 다항식 X를 구한 뒤 특정 항의 계수 곱을 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$X=A-B=-x^2-3xy+4y^2$을 구해 계수 $-3$과 $4$를 곱하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차등식 $2A-X=B+A$에서 $X$를 구한 뒤 $xy$ 계수와 $y^2$ 계수의 곱 $-12$를 묻도록 했다.",
    "primaryMethod": "$2A-X=B+A$를 정리해 $X=A-B$를 구한다.",
    "decisiveStep": "$X=-x^2-3xy+4y^2$에서 $(-3)\\cdot 4=-12$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-135",
    "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
    "templateKey": "TPL_H1_POLY_OPERATION_DIRECT"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 3.5,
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
    "category": "복소수의 사칙연산",
    "tags": [
      "복소수의 곱셈",
      "복소수의 정리"
    ],
    "content": "$(1+2i)(2-i)+i(3+4i)=a+bi$일 때, 실수 $a, b$에 대하여 $a-b$의 값은? (단, $i=\\sqrt{-1}$) [3.5점]",
    "choices": [
      "$-10$",
      "$-8$",
      "$-6$",
      "$6$",
      "$8$"
    ],
    "answer": "③",
    "solution": "좌변을 전개하여 정리하면\n$$(1+2i)(2-i)=2-i+4i-2i^2=2+3i+2=4+3i$$\n$$i(3+4i)=3i+4i^2=-4+3i$$\n따라서 $(4+3i)+(-4+3i)=6i$이므로 $a=0, b=6$이다.\n그러므로 $a-b=0-6=-6$이다.",
    "questionPlan": {
      "reason": "복소수의 곱셈과 덧셈을 계산해 실수부와 허수부의 차를 구하는 기본 연산 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$(1+2i)(2-i)=4+3i$와 $i(3+4i)=-4+3i$를 더해 $a=0, b=6$을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 뺄셈 대신 복소수 곱셈 두 항의 합을 정리해 $a-b=-6$을 구하게 했다.",
    "primaryMethod": "$(1+2i)(2-i)=4+3i$와 $i(3+4i)=-4+3i$를 각각 전개한다.",
    "decisiveStep": "합 $6i$에서 $a=0, b=6$을 얻어 $a-b=-6$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_NUMBER"
    ],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-156",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION"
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
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "category": "이차함수와 직선의 위치 관계",
    "tags": [
      "이차함수와 직선",
      "접선 조건"
    ],
    "content": "이차함수 $y=2x^2-5x+k$의 그래프가 직선 $y=x-2$와 한 점에서 만날 때, 상수 $k$의 값은? [3.7점]",
    "choices": [
      "$2$",
      "$\\dfrac{5}{2}$",
      "$3$",
      "$\\dfrac{7}{2}$",
      "$4$"
    ],
    "answer": "②",
    "solution": "이차함수 $y=2x^2-5x+k$의 그래프와 직선 $y=x-2$가 한 점에서 만나려면 방정식\n$$2x^2-5x+k=x-2 \\implies 2x^2-6x+k+2=0$$\n이 중근을 가져야 한다. 따라서 판별식 $D=0$이므로\n$$\\dfrac{D}{4}=(-3)^2-2(k+2)=9-2k-4=5-2k=0 \\implies k=\\dfrac{5}{2}$$",
    "questionPlan": {
      "reason": "이차함수와 직선이 한 점에서 만날 조건을 판별식 D=0으로 푸는 기본 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "연립방정식 $2x^2-6x+k+2=0$의 판별식 $D/4=5-2k=0$을 푸는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "교점 개수 묻기 대신 한 점에서 만날 조건 $D=0$으로 미정계수 $k=\\frac{5}{2}$를 구하게 했다.",
    "primaryMethod": "$2x^2-6x+k+2=0$이 중근을 가질 조건을 세운다.",
    "decisiveStep": "판별식 $D/4=5-2k=0$에서 $k=\\frac{5}{2}$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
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
    "points": 3.7,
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
      "인수정리"
    ],
    "content": "다항식 $P(x)=2x^3+ax^2+bx-4$가 $x-1$로 나누어떨어지고, $x+1$로 나누었을 때의 나머지가 $-10$일 때, $P(x)$를 $x-2$로 나누었을 때의 나머지는? (단, $a, b$는 상수) [3.7점]",
    "choices": [
      "$8$",
      "$10$",
      "$12$",
      "$14$",
      "$16$"
    ],
    "answer": "④",
    "solution": "인수정리와 나머지정리에 의하여 $P(1)=0$, $P(-1)=-10$이다.\n$$P(1)=2+a+b-4=0 \\implies a+b=2$$\n$$P(-1)=-2+a-b-4=-10 \\implies a-b=-4$$\n두 식을 연립하여 풀면 $a=-1, b=3$이므로 $P(x)=2x^3-x^2+3x-4$이다.\n따라서 $P(x)$를 $x-2$로 나누었을 때의 나머지는\n$$P(2)=2\\cdot 2^3-2^2+3\\cdot 2-4=16-4+6-4=14$$",
    "questionPlan": {
      "reason": "두 일차식 조건으로 삼차식의 미정계수 a, b를 연립해 구한 뒤 P(2)를 계산하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$P(1)=0, P(-1)=-10$ 연립으로 $a=-1, b=3$을 구해 $P(2)=14$를 계산하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "미정계수를 두 개($a, b$)로 늘려 $P(1)=0, P(-1)=-10$ 연립 후 $P(2)=14$를 구하게 했다.",
    "primaryMethod": "$P(1)=0, P(-1)=-10$을 연립해 $a=-1, b=3$을 구한다.",
    "decisiveStep": "$P(2)=16-4+6-4=14$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-142",
    "problemTypeKey": null,
    "templateKey": null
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
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-01",
    "subUnitKey": "H22-C-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H22-C-01-POLYNOMIAL_BASIC",
    "category": "다항식의 곱셈",
    "tags": [
      "다항식의 전개",
      "특정 항의 계수"
    ],
    "content": "다항식 $(x^2+ax+2)(2x^2-3x+b)$의 전개식에서 $x^3$의 계수가 $5$, $x$의 계수가 $-2$일 때, 상수 $a, b$에 대하여 $a^2+b^2$의 값은? [3.8점]",
    "choices": [
      "$10$",
      "$13$",
      "$17$",
      "$20$",
      "$25$"
    ],
    "answer": "③",
    "solution": "주어진 식의 전개식에서\n$x^3$의 계수는 $1\\cdot(-3)+a\\cdot 2=2a-3=5 \\implies 2a=8 \\implies a=4$\n$x$의 계수는 $a\\cdot b+2\\cdot(-3)=ab-6=-2 \\implies 4b=4 \\implies b=1$\n따라서 $a^2+b^2=4^2+1^2=16+1=17$이다.",
    "questionPlan": {
      "reason": "두 이차식의 곱 전개식에서 x^3과 x의 계수 조건으로 두 상수 a, b를 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$x^3$ 계수 $2a-3=5$와 $x$ 계수 $ab-6=-2$를 차례로 푸는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 이차식의 곱에서 $x^3$ 계수와 $x$ 계수 조건으로 $a=4, b=1$을 결정해 $a^2+b^2=17$을 구하게 했다.",
    "primaryMethod": "$x^3$의 계수 $2a-3=5$에서 $a=4$를 구한다.",
    "decisiveStep": "$x$의 계수 $4b-6=-2$에서 $b=1$을 얻어 $a^2+b^2=17$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-137",
    "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
    "templateKey": "TPL_H1_POLY_OPERATION_DIRECT"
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
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-02",
    "subUnitKey": "H22-C-02-CORE",
    "conceptClusterKey": "H22-C-02-CORE",
    "category": "항등식과 계수의 합",
    "tags": [
      "항등식",
      "계수의 합"
    ],
    "content": "다항식 $(2x^3-3x^2+x+1)(x^2-2x+4)$의 전개식에서 상수항과 $x^5$의 계수를 제외한 모든 항의 계수의 합은? [3.8점]",
    "choices": [
      "$-5$",
      "$-3$",
      "$-1$",
      "$1$",
      "$3$"
    ],
    "answer": "②",
    "solution": "$(2x^3-3x^2+x+1)(x^2-2x+4)=a_5x^5+a_4x^4+a_3x^3+a_2x^2+a_1x+a_0$이라 하자.\n양변에 $x=1$을 대입하면 모든 항의 계수의 합은\n$$a_5+a_4+a_3+a_2+a_1+a_0=(2-3+1+1)(1-2+4)=1\\cdot 3=3$$\n상수항은 $a_0=1\\cdot 4=4$이고, $x^5$의 계수는 $a_5=2\\cdot 1=2$이다.\n따라서 상수항과 $x^5$의 계수를 제외한 모든 항의 계수의 합은\n$$a_4+a_3+a_2+a_1=3-4-2=-3$$",
    "questionPlan": {
      "reason": "전개식에서 x=1 대입으로 전체 계수 합을 구한 뒤 상수항과 최고차항 계수를 빼는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$x=1$ 대입 값 $3$에서 상수항 $4$와 $x^5$ 계수 $2$를 빼는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수항뿐 아니라 최고차항 $x^5$의 계수까지 제외한 계수 합 $-3$을 구하게 했다.",
    "primaryMethod": "$x=1$을 대입해 전체 계수의 합 $3$을 구한다.",
    "decisiveStep": "상수항 $4$와 $x^5$ 계수 $2$를 빼어 $-3$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-141",
    "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
    "templateKey": "TPL_H1_IDENTITY_SPECIAL_VALUE"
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
    "standardUnitKey": "H22-C-03",
    "subUnitKey": "H22-C-03-FACTORIZATION",
    "conceptClusterKey": "H22-C-03-FACTORIZATION",
    "category": "인수분해의 활용",
    "tags": [
      "고차식 인수분해",
      "약수의 개수"
    ],
    "content": "$N=19^3-3\\times 19^2-10\\times 19+24$일 때, 자연수 $N$의 양의 약수의 개수는? [4.0점]",
    "choices": [
      "$12$",
      "$16$",
      "$20$",
      "$24$",
      "$32$"
    ],
    "answer": "⑤",
    "solution": "$f(x)=x^3-3x^2-10x+24$라 하면 $f(2)=8-12-20+24=0$이므로 인수정리와 조립제법에 의하여\n$$f(x)=(x-2)(x^2-x-12)=(x-2)(x-4)(x+3)$$\n$x=19$를 대입하면\n$$N=(19-2)(19-4)(19+3)=17\\times 15\\times 22=2\\times 3\\times 5\\times 11\\times 17$$\n따라서 자연수 $N$의 양의 약수의 개수는\n$$(1+1)(1+1)(1+1)(1+1)(1+1)=2^5=32$$",
    "questionPlan": {
      "reason": "삼차식의 인수정리 인수분해를 이용해 큰 자연수 N을 소인수분해하고 약수의 개수를 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$f(x)=(x-2)(x-4)(x+3)$에 $x=19$를 대입해 $2\\times 3\\times 5\\times 11\\times 17$의 약수 개수 $32$를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기준 수 $19$와 상수항 $+24$의 삼차식으로 서로 다른 $5$개의 소인수 곱 $N$을 만들어 약수 $32$개를 구하게 했다.",
    "primaryMethod": "$f(x)=x^3-3x^2-10x+24=(x-2)(x-4)(x+3)$으로 인수분해한다.",
    "decisiveStep": "$N=17\\times 15\\times 22=2\\cdot 3\\cdot 5\\cdot 11\\cdot 17$에서 약수의 개수 $2^5=32$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-147",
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
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-04",
    "subUnitKey": "H22-C-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H22-C-04-COMPLEX_OPERATION",
    "category": "복소수의 나눗셈",
    "tags": [
      "분모의 실수화",
      "켤레복소수"
    ],
    "content": "복소수 $z=\\dfrac{a+3i}{1-2i}$에 대하여 $z+\\overline{z}=2$일 때, 실수 $a$의 값은? (단, $i=\\sqrt{-1}$이고, $\\overline{z}$는 $z$의 켤레복소수이다.) [4.0점]",
    "choices": [
      "$5$",
      "$7$",
      "$9$",
      "$11$",
      "$13$"
    ],
    "answer": "④",
    "solution": "분모를 실수화하면\n$$z=\\dfrac{(a+3i)(1+2i)}{(1-2i)(1+2i)}=\\dfrac{(a-6)+(2a+3)i}{1+4}=\\dfrac{a-6}{5}+\\dfrac{2a+3}{5}i$$\n따라서 $z+\\overline{z}=2\\cdot\\dfrac{a-6}{5}=2$이므로\n$$a-6=5 \\implies a=11$$",
    "questionPlan": {
      "reason": "분수 꼴 복소수를 실수화한 뒤 z+z_bar=2 조건으로 실수부 미지수 a를 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$z=\\frac{a-6}{5}+\\frac{2a+3}{5}i$에서 $z+\\overline{z}=\\frac{2(a-6)}{5}=2$를 푸는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실수부·허수부 합/차 조건 대신 $z+\\overline{z}=2$ 조건으로 실수화 후 $a=11$을 구하게 했다.",
    "primaryMethod": "분모 실수화로 $z$의 실수부분 $\\frac{a-6}{5}$를 구한다.",
    "decisiveStep": "$z+\\overline{z}=\\frac{2(a-6)}{5}=2$에서 $a=11$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-157",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "templateKey": "TPL_H1_COMPLEX_CONJUGATE_NORM"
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
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_EQUATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_EQUATION",
    "category": "판별식과 항등식",
    "tags": [
      "중근 조건",
      "항등식"
    ],
    "content": "$x$에 대한 이차방정식 $x^2-2(k-a)x+k^2+6k+b=0$이 실수 $k$의 값에 관계없이 항상 중근을 가질 때, 두 실수 $a, b$에 대하여 $a^2+b$의 값은? [4.0점]",
    "choices": [
      "$18$",
      "$12$",
      "$6$",
      "$0$",
      "$-6$"
    ],
    "answer": "①",
    "solution": "주어진 이차방정식이 항상 중근을 가지므로 판별식 $D=0$이어야 한다.\n$$\\dfrac{D}{4}=(k-a)^2-(k^2+6k+b)=k^2-2ak+a^2-k^2-6k-b=(-2a-6)k+(a^2-b)=0$$\n이 식이 실수 $k$의 값에 관계없이 항상 성립하므로\n$$-2a-6=0, \\quad a^2-b=0$$\n따라서 $a=-3$, $b=(-3)^2=9$이므로\n$$a^2+b=9+9=18$$",
    "questionPlan": {
      "reason": "판별식 D=0이 k에 대한 항등식임을 이용해 두 실수 a, b를 결정하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$D/4=(-2a-6)k+(a^2-b)=0$의 계수를 $0$으로 두어 $a=-3, b=9$를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중근 조건과 $k$ 항등식 결합 후 $a=-3, b=9$에서 $a^2+b=18$을 구하게 했다.",
    "primaryMethod": "판별식 $D/4=(-2a-6)k+(a^2-b)=0$을 $k$에 대해 정리한다.",
    "decisiveStep": "$-2a-6=0, a^2-b=0$에서 $a=-3, b=9$를 구해 $a^2+b=18$을 계산한다.",
    "crossConceptKeys": [
      "CC_IDENTITY"
    ],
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
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-02",
    "subUnitKey": "H22-C-02-CORE",
    "conceptClusterKey": "H22-C-02-CORE",
    "category": "삼차식으로 나눈 나머지",
    "tags": [
      "나머지정리",
      "삼차식으로 나눈 나머지"
    ],
    "content": "다항식 $f(x)$를 $x^2-4x+3$으로 나누었을 때의 나머지가 $2x+1$이고, $x+1$로 나누었을 때의 나머지가 $15$이다. $f(x)$를 $(x-1)(x-3)(x+1)$로 나누었을 때의 나머지를 $R(x)$라 할 때, $R(2)$의 값은? [4.0점]",
    "choices": [
      "$3$",
      "$5$",
      "$7$",
      "$9$",
      "$11$"
    ],
    "answer": "①",
    "solution": "$x^2-4x+3=(x-1)(x-3)$이므로 $f(x)$를 $(x-1)(x-3)(x+1)$로 나누었을 때의 몫을 $Q(x)$라 하면, 나머지 $R(x)$는 이차 이하의 다항식이므로\n$$f(x)=(x-1)(x-3)(x+1)Q(x)+a(x-1)(x-3)+2x+1$$\n($a$는 상수)라 둘 수 있다.\n$f(x)$를 $x+1$로 나누었을 때의 나머지가 $15$이므로 $f(-1)=15$에서\n$$a(-2)(-4)+2(-1)+1=8a-1=15 \\implies 8a=16 \\implies a=2$$\n따라서 $R(x)=2(x-1)(x-3)+2x+1$이므로\n$$R(2)=2(2-1)(2-3)+2\\cdot 2+1=-2+4+1=3$$",
    "questionPlan": {
      "reason": "이차식과 일차식으로 나눈 나머지를 이용해 삼차식으로 나눈 나머지 R(x)를 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$R(x)=a(x-1)(x-3)+2x+1$로 두고 $f(-1)=15$에서 $a=2$를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인수분해되는 이차식 $x^2-4x+3$과 $x+1$ 조건으로 $R(x)$를 구한 뒤 $R(2)=3$을 계산하게 했다.",
    "primaryMethod": "$R(x)=a(x-1)(x-3)+2x+1$로 설정한다.",
    "decisiveStep": "$f(-1)=8a-1=15$에서 $a=2$를 구해 $R(2)=3$을 계산한다.",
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
    "points": 4.2,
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
    "category": "허수단위 i의 주기성",
    "tags": [
      "복소수의 거듭제곱",
      "주기성"
    ],
    "content": "복소수 $z=\\dfrac{1+i}{\\sqrt{2}}$에 대하여 $z^2+\\dfrac{1}{z^2}+z^4+\\dfrac{1}{z^4}+z^6+\\dfrac{1}{z^6}+\\cdots+z^{44}+\\dfrac{1}{z^{44}}$의 값은? (단, $i=\\sqrt{-1}$) [4.2점]",
    "choices": [
      "$2$",
      "$1$",
      "$0$",
      "$-1$",
      "$-2$"
    ],
    "answer": "⑤",
    "solution": "$z^2=\\left(\\dfrac{1+i}{\\sqrt{2}}\\right)^2=\\dfrac{2i}{2}=i$이므로 주어진 식은 $k=1, 2, \\dots, 22$에 대하여 $\\sum \\left(i^k+\\dfrac{1}{i^k}\\right)$와 같다.\n$k=1, 2, 3, 4$일 때 각 항의 값을 구하면\n$k=1$: $i+\\dfrac{1}{i}=i-i=0$\n$k=2$: $i^2+\\dfrac{1}{i^2}=-1-1=-2$\n$k=3$: $i^3+\\dfrac{1}{i^3}=-i+i=0$\n$k=4$: $i^4+\\dfrac{1}{i^4}=1+1=2$\n따라서 연속한 $4$개 묶음의 합은 $0+(-2)+0+2=0$이다.\n$22=4\\times 5+2$이므로 처음 $20$개 묶음의 합은 $0$이고 남는 두 묶음($k=21, 22$)의 합은\n$$\\left(i+\\dfrac{1}{i}\\right)+\\left(i^2+\\dfrac{1}{i^2}\\right)=0+(-2)=-2$$",
    "questionPlan": {
      "reason": "z=(1+i)/sqrt(2)의 제곱이 i임을 이용해 짝수 제곱과 역수의 합을 4주기로 계산하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$z^2=i$로 치환해 $k=1..22$ 중 $4$주기 소거 후 남은 두 항의 합 $-2$를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$z=\\frac{1\\pm i}{1\\mp i}$ 대신 $z=\\frac{1+i}{\\sqrt{2}}$의 짝수 제곱 합 $z^2+\\cdots+z^{44}$로 한 단계 전환했다.",
    "primaryMethod": "$z^2=i$임을 확인하고 $4$주기 합이 $0$임을 보인다.",
    "decisiveStep": "$22=4\\times 5+2$에서 남는 $k=21, 22$ 항의 합 $-2$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-158",
    "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
    "templateKey": "TPL_H1_COMPLEX_I_PERIOD"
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
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-HIGHER_INEQUALITY",
    "conceptClusterKey": "H22-C-06-HIGHER_INEQUALITY",
    "category": "이차방정식의 근의 위치",
    "tags": [
      "근의 분리",
      "판별식"
    ],
    "content": "이차방정식 $x^2-2kx+3k-2=0$의 두 근이 모두 $1$보다 크도록 하는 실수 $k$의 최솟값은? [4.2점]",
    "choices": [
      "$2$",
      "$1$",
      "$0$",
      "$-1$",
      "$-2$"
    ],
    "answer": "①",
    "solution": "$f(x)=x^2-2kx+3k-2$라 할 때, $f(x)=0$의 두 근이 모두 $1$보다 크려면 다음 세 조건을 모두 만족시켜야 한다.\n(1) 판별식 $D\\ge 0$: $\\dfrac{D}{4}=k^2-(3k-2)=(k-1)(k-2)\\ge 0 \\implies k\\le 1$ 또는 $k\\ge 2$\n(2) 축의 위치: $k>1$\n(3) 함숫값: $f(1)=1-2k+3k-2=k-1>0 \\implies k>1$\n(1), (2), (3)의 공통범위는 $k\\ge 2$이므로 실수 $k$의 최솟값은 $2$이다.",
    "questionPlan": {
      "reason": "이차방정식의 두 근이 모두 1보다 클 조건을 판별식, 축, 경계 함숫값으로 푸는 근의 분리 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$D/4\\ge 0$, 축 $k>1$, $f(1)>0$을 연립해 $k\\ge 2$를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 근 사이에 $3$이 있는 단순 부호 판별에서 두 근이 모두 $1$보다 클 $3$조건 연립으로 발전시켰다.",
    "primaryMethod": "판별식 $(k-1)(k-2)\\ge 0$, 축 $k>1$, $f(1)=k-1>0$을 모두 세운다.",
    "decisiveStep": "세 조건의 공통범위 $k\\ge 2$에서 최솟값 $2$를 구한다.",
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_REAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-181",
    "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
    "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL"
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
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-02",
    "subUnitKey": "H22-C-02-CORE",
    "conceptClusterKey": "H22-C-02-CORE",
    "category": "다항식의 항등식 추론",
    "tags": [
      "함수방정식형 다항식",
      "보기 진위 판별"
    ],
    "content": "다항식 $f(x)$가 모든 실수 $x$에 대하여 등식 $4f(x)f(-x)=f(x^2)$을 만족시킬 때, &lt;보기&gt;에서 옳은 것만을 있는 대로 고른 것은? [4.3점]<br>&lt;보기&gt;<br>ㄱ. $f(0)=0$ 또는 $f(0)=\\dfrac{1}{4}$<br>ㄴ. $f(1)\\neq 0$이면 $f(-1)=\\dfrac{1}{4}$이다.<br>ㄷ. 차수가 $2$이고 최고차항의 계수가 $\\dfrac{1}{4}$인 다항식 $f(x)$는 $2$개이다.",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "③",
    "solution": "ㄱ. 주어진 등식에 $x=0$을 대입하면 $4\\{f(0)\\}^2=f(0) \\implies f(0)\\{4f(0)-1\\}=0$이므로 $f(0)=0$ 또는 $f(0)=\\dfrac{1}{4}$이다. (참)\nㄴ. $x=1$을 대입하면 $4f(1)f(-1)=f(1)$이다. $f(1)\\neq 0$이므로 양변을 $f(1)$로 나누면 $f(-1)=\\dfrac{1}{4}$이다. (참)\nㄷ. $f(x)=\\dfrac{1}{4}x^2+ax+b$라 하면\n$$4f(x)f(-x)=4\\left(\\dfrac{1}{4}x^2+ax+b\\right)\\left(\\dfrac{1}{4}x^2-ax+b\\right)=\\dfrac{1}{4}x^4+(2b-4a^2)x^2+4b^2$$\n이고, $f(x^2)=\\dfrac{1}{4}x^4+ax^2+b$이다. 계수를 비교하면 $4b^2=b$에서 $b=0$ 또는 $b=\\dfrac{1}{4}$이다.\n(1) $b=0$일 때: $-4a^2=a \\implies a=0, -\\dfrac{1}{4}$ ($2$개)\n(2) $b=\\dfrac{1}{4}$일 때: $\\dfrac{1}{2}-4a^2=a \\implies 8a^2+2a-1=(4a-1)(2a+1)=0 \\implies a=\\dfrac{1}{4}, -\\dfrac{1}{2}$ ($2$개)\n따라서 조건을 만족시키는 이차다항식 $f(x)$는 총 $4$개이므로 ㄷ은 거짓이다.\n그러므로 옳은 것은 ㄱ, ㄴ이다.",
    "questionPlan": {
      "reason": "4f(x)f(-x)=f(x^2) 항등식을 만족시키는 다항식의 함숫값과 이차식 개수를 판별하는 고난도 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$x=0, 1$ 대입으로 ㄱ, ㄴ이 참임을 보이고 이차식 계수 비교로 $4$개임을 구해 ㄷ이 거짓임을 보이는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "등식을 $4f(x)f(-x)=f(x^2)$로 바꾸고 ㄴ·ㄷ 명제 구조를 재편해 ㄱ, ㄴ만 참이 되게 했다.",
    "primaryMethod": "$x=0, 1$ 대입으로 ㄱ, ㄴ의 참을 확인한다.",
    "decisiveStep": "$f(x)=\\frac{1}{4}x^2+ax+b$의 계수 비교로 $4$개가 존재함을 보여 ㄷ이 거짓임을 판별한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_NUMBER"
    ],
    "integrationPattern": "CASEWORK",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-140",
    "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
    "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE"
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
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_EQUATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_EQUATION",
    "category": "근과 계수의 관계와 이차방정식 작성",
    "tags": [
      "근과 계수의 관계",
      "이차방정식의 작성"
    ],
    "content": "$x$에 대한 이차방정식 $x^2-2ax+a+6=0$의 두 근 $\\alpha, \\beta$가 다음 조건을 만족시킬 때, $a+b+c$의 값은? (단, $a, b, c$는 상수) [4.3점]<br>(가) $\\alpha^2\\beta+\\alpha\\beta^2=32$, $\\alpha\\beta>0$<br>(나) 두 수 $\\alpha+\\beta$, $\\alpha\\beta$를 두 근으로 하고 $x^2$의 계수가 $1$인 이차방정식은 $x^2+bx+c=0$이다.",
    "choices": [
      "$18$",
      "$22$",
      "$26$",
      "$30$",
      "$34$"
    ],
    "answer": "②",
    "solution": "근과 계수의 관계에 의하여 $\\alpha+\\beta=2a$, $\\alpha\\beta=a+6$이다.\n조건 (가)에서\n$$\\alpha^2\\beta+\\alpha\\beta^2=\\alpha\\beta(\\alpha+\\beta)=2a(a+6)=32 \\implies a^2+6a-16=0 \\implies (a+8)(a-2)=0$$\n이때 $\\alpha\\beta=a+6>0$이므로 $a>-6$에서 $a=2$이다.\n따라서 $\\alpha+\\beta=4$, $\\alpha\\beta=8$이다.\n조건 (나)에서 $4$와 $8$을 두 근으로 하는 이차방정식은\n$$(x-4)(x-8)=x^2-12x+32=0$$\n이므로 $b=-12, c=32$이다. 그러므로 $a+b+c=2+(-12)+32=22$이다.",
    "questionPlan": {
      "reason": "근과 계수의 관계로 a를 결정한 뒤 합과 곱을 두 근으로 하는 이차방정식을 작성하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$2a(a+6)=32$와 $a+6>0$에서 $a=2$를 구하고 $4, 8$을 두 근으로 하는 방정식을 세우는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "조건 (나)의 두 근을 $a\\pm 2$ 대신 $\\alpha+\\beta, \\alpha\\beta$로 연결해 $a+b+c=22$를 구하게 했다.",
    "primaryMethod": "$2a(a+6)=32$와 $\\alpha\\beta=a+6>0$에서 $a=2$를 구한다.",
    "decisiveStep": "$\u0007lpha+\beta=4, \u0007lpha\beta=8$을 두 근으로 하는 $x^2-12x+32=0$에서 $a+b+c=22$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-163",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_VIETA_TRANSFORMED_ROOT"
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
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-01",
    "subUnitKey": "H22-C-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H22-C-01-POLYNOMIAL_BASIC",
    "category": "곱셈 공식의 변형",
    "tags": [
      "곱셈 공식의 변형",
      "역수의 거듭제곱"
    ],
    "content": "$0$이 아닌 실수 $x$에 대하여 $x^2-5x+1=0$일 때, $x^4+\\dfrac{1}{x^4}$의 값은? [4.5점]",
    "choices": [
      "$523$",
      "$524$",
      "$525$",
      "$526$",
      "$527$"
    ],
    "answer": "⑤",
    "solution": "$x\\neq 0$이므로 $x^2-5x+1=0$의 양변을 $x$로 나누면\n$$x-5+\\dfrac{1}{x}=0 \\implies x+\\dfrac{1}{x}=5$$\n따라서\n$$x^2+\\dfrac{1}{x^2}=\\left(x+\\dfrac{1}{x}\\right)^2-2=5^2-2=23$$\n$$x^4+\\dfrac{1}{x^4}=\\left(x^2+\\dfrac{1}{x^2}\\right)^2-2=23^2-2=529-2=527$$",
    "questionPlan": {
      "reason": "이차방정식을 x로 나누어 x+1/x=5를 구한 뒤 4제곱의 합을 단계적으로 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$x+\\frac{1}{x}=5$에서 $x^2+\\frac{1}{x^2}=23$, $x^4+\\frac{1}{x^4}=527$을 계산하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x+\\frac{1}{x}=5$에서 제곱을 두 번 적용해 $x^4+\\frac{1}{x^4}=527$을 구하게 했다.",
    "primaryMethod": "양변을 $x$로 나누어 $x+\\frac{1}{x}=5$를 구한다.",
    "decisiveStep": "$x^2+\\frac{1}{x^2}=23$을 거쳐 $x^4+\\frac{1}{x^4}=23^2-2=527$을 계산한다.",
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
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4.5,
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
      "복소수의 거듭제곱",
      "주기성"
    ],
    "content": "등식 $\\left(\\dfrac{1-i}{\\sqrt{2}}\\right)^n+\\left(\\dfrac{-1+\\sqrt{3}i}{2}\\right)^n=0$을 만족시키는 자연수 $n$의 최솟값은? (단, $i=\\sqrt{-1}$) [4.5점]",
    "choices": [
      "$6$",
      "$12$",
      "$18$",
      "$24$",
      "$36$"
    ],
    "answer": "②",
    "solution": "$\\alpha=\\dfrac{1-i}{\\sqrt{2}}$, $\\omega=\\dfrac{-1+\\sqrt{3}i}{2}$라 하자.\n$\\alpha^2=-i$, $\\alpha^4=-1$, $\\alpha^8=1$이므로 $\\alpha^n$은 주기 $8$로 순환한다.\n한편 $2\\omega+1=\\sqrt{3}i$의 양변을 제곱하면 $4\\omega^2+4\\omega+4=0 \\implies \\omega^2+\\omega+1=0$이므로 $\\omega^3=1$이고 $\\omega^n$은 주기 $3$으로 순환한다.\n$\\alpha^n+\\omega^n=0$, 즉 $\\alpha^n=-\\omega^n$을 만족시키려면\n(i) $n=3m$일 때 $\\omega^n=1$이므로 $\\alpha^{3m}=-1$이어야 한다. $\\alpha^k=-1$이 되는 자연수 $k$는 $k=4, 12, 20, \\dots$ ($8$로 나눈 나머지가 $4$)이므로 $3$의 배수 중 가장 작은 값은 $n=12$이다.\n(ii) $n=3m+1, 3m+2$일 때 $\\omega^n$은 허수 $\\frac{-1\\pm\\sqrt{3}i}{2}$이고 $\\alpha^n$은 $\\pm 1, \\pm i, \\frac{\\pm 1\\pm i}{\\sqrt{2}}$ 중 하나이므로 $\\alpha^n=-\\omega^n$이 성립할 수 없다.\n따라서 자연수 $n$의 최솟값은 $12$이다.",
    "questionPlan": {
      "reason": "주기가 각각 8과 3인 두 복소수 거듭제곱의 합이 0이 되는 최소 자연수 n을 구하는 고난도 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$\\alpha^4=-1, \\alpha^8=1$과 $\\omega^3=1$의 주기를 대조해 $\\alpha^{12}=-1, \\omega^{12}=1$에서 최솟값 $12$를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 복소수의 부호를 모두 변형해 $n=12$에서 $\\alpha^{12}=-1, \\omega^{12}=1$로 소거되게 했다.",
    "primaryMethod": "$\\alpha^4=-1, \\alpha^8=1$의 주기 $8$과 $\\omega^3=1$의 주기 $3$을 확인한다.",
    "decisiveStep": "$\\alpha^n=-\\omega^n$이 성립하는 최소 자연수 $n=12$를 구한다.",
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
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 4.5,
    "questionType": "단답형",
    "layoutTag": "single",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-02",
    "subUnitKey": "H22-C-02-CORE",
    "conceptClusterKey": "H22-C-02-CORE",
    "category": "인수정리와 다항식 추론",
    "tags": [
      "단답형",
      "인수정리",
      "다항식 결정"
    ],
    "content": "[단답형 1] 다음 조건을 만족시키는 모든 이차다항식 $P(x)$의 합을 $T(x)$라 할 때, $T(x)$를 $x-2$로 나누었을 때의 나머지를 구하시오. [4.5점]<br>(가) $P(2)P(-2)=0$<br>(나) 사차다항식 $P(x)\\{P(x)-1\\}$은 $x(x-1)$로 나누어떨어진다.",
    "choices": [],
    "answer": "$\\dfrac{4}{3}$",
    "solution": "조건 (나)에서 $P(0)\\{P(0)-1\\}=0$, $P(1)\\{P(1)-1\\}=0$이므로 $P(0)\\in\\{0, 1\\}$, $P(1)\\in\\{0, 1\\}$이다.\n또한 $P(x)$는 이차다항식이므로 최고차항의 계수는 $0$이 아니다.\n(1) $P(0)=0, P(1)=0$일 때: $P(x)=ax(x-1)$ ($a\\neq 0$)인데 $P(2)=0$ 또는 $P(-2)=0$을 만족시키면 $a=0$이 되어 모순이다.\n(2) $P(0)=1, P(1)=1$일 때: $P(x)=ax(x-1)+1$ ($a\\neq 0$)이라 두면\n- $P(2)=2a+1=0 \\implies a=-\\dfrac{1}{2}$이므로 $P_1(x)=-\\dfrac{1}{2}x(x-1)+1$\n- $P(-2)=6a+1=0 \\implies a=-\\dfrac{1}{6}$이므로 $P_2(x)=-\\dfrac{1}{6}x(x-1)+1$\n(3) $P(0)=0, P(1)=1$일 때: $P(x)=ax^2+(1-a)x$ ($a\\neq 0$)이라 두면\n- $P(2)=4a+2(1-a)=0 \\implies a=-1$이므로 $P_3(x)=-x^2+2x$\n- $P(-2)=4a-2(1-a)=0 \\implies a=\\dfrac{1}{3}$이므로 $P_4(x)=\\dfrac{1}{3}x^2+\\dfrac{2}{3}x$\n(4) $P(0)=1, P(1)=0$일 때: $P(x)=(x-1)(ax-1)$ ($a\\neq 0$)이라 두면\n- $P(2)=2a-1=0 \\implies a=\\dfrac{1}{2}$이므로 $P_5(x)=(x-1)\\left(\\dfrac{1}{2}x-1\\right)$\n- $P(-2)=(-3)(-2a-1)=0 \\implies a=-\\dfrac{1}{2}$이므로 $P_6(x)=(x-1)\\left(-\\dfrac{1}{2}x-1\\right)$\n구하는 나머지는 $T(2)=P_1(2)+P_2(2)+P_3(2)+P_4(2)+P_5(2)+P_6(2)$이므로\n$$T(2)=0+\\dfrac{2}{3}+0+\\dfrac{8}{3}+0+(-2)=\\dfrac{10}{3}-2=\\dfrac{4}{3}$$",
    "questionPlan": {
      "reason": "P(0), P(1)이 0 또는 1인 4가지 경우를 분류해 조건을 만족하는 6개 이차다항식의 합 T(2)를 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$(P(0), P(1))$의 4가지 경우를 분류하여 6개 이차다항식을 구한 뒤 $T(2)=\\frac{4}{3}$을 계산하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인수정리 경계값을 $x(x-1)$과 $P(2)P(-2)=0$으로 재설계하고 $T(2)=\\frac{4}{3}$을 구하게 했다.",
    "primaryMethod": "$P(0), P(1)\\in\\{0, 1\\}$의 4가지 경우에서 $P(2)=0$ 또는 $P(-2)=0$인 이차다항식 $6$개를 구한다.",
    "decisiveStep": "$T(2)=0+\\frac{2}{3}+0+\\frac{8}{3}+0-2=\\frac{4}{3}$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASEWORK",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-145",
    "problemTypeKey": null,
    "templateKey": null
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
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_APPLICATION",
    "category": "이차함수와 직선의 최대·최소",
    "tags": [
      "이차함수의 최대·최소",
      "이차함수와 직선"
    ],
    "content": "$k>0$을 만족시키는 실수 $k$에 대하여 이차함수 $f(x)=-x^2+6x+k$의 그래프와 직선 $y=2x+1$이 서로 다른 두 점 $(\\alpha, f(\\alpha))$, $(\\beta, f(\\beta))$ ($\\alpha<\\beta$)에서 만난다. $\\alpha<x<\\beta$에서 함수 $f(x)$의 최댓값이 $12$일 때, $\\alpha\\le x\\le\\beta$에서 함수 $f(x)$의 최솟값은? [4.5점]",
    "choices": [
      "$1-2\\sqrt{6}$",
      "$3-2\\sqrt{6}$",
      "$4-2\\sqrt{6}$",
      "$5-2\\sqrt{6}$",
      "$5+2\\sqrt{6}$"
    ],
    "answer": "④",
    "solution": "$f(x)=-(x-3)^2+k+9$이므로 그래프의 축은 $x=3$이다.\n$f(x)=2x+1$에서 $x^2-4x+1-k=0$이므로 두 교점의 $x$좌표 $\\alpha, \\beta$에 대하여 $\\alpha+\\beta=4$, $\\alpha\\beta=1-k$이다.\n$x=3$에서의 함숫값 비교에서 $f(3)=k+9>2\\cdot 3+1=7$ ($\\because k>0$)이므로 $\\alpha<3<\\beta$이다.\n따라서 $\\alpha<x<\\beta$에서 $f(x)$의 최댓값은 $f(3)=k+9=12$이므로 $k=3$이다.\n$x^2-4x-2=0$을 풀면 $\\alpha=2-\\sqrt{6}$, $\\beta=2+\\sqrt{6}$이다.\n축 $x=3$으로부터 더 멀리 떨어진 쪽은 $x=\\alpha$이므로 $\\alpha\\le x\\le\\beta$에서 $f(x)$의 최솟값은\n$$f(\\alpha)=2\\alpha+1=2(2-\\sqrt{6})+1=5-2\\sqrt{6}$$",
    "questionPlan": {
      "reason": "이차함수와 직선의 두 교점 사이 구간에서 최댓값으로 k를 구한 뒤 구간의 최솟값을 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$f(3)=k+9=12$에서 $k=3$을 구한 뒤 직선 $y=2x+1$을 이용해 $f(\\alpha)=2\\alpha+1=5-2\\sqrt{6}$을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "계수와 직선을 $f(x)=-x^2+6x+k, y=2x+1$로 바꾸고 구간 내 최솟값 $5-2\\sqrt{6}$을 구하게 했다.",
    "primaryMethod": "$f(3)=k+9=12$에서 $k=3$을 구해 교점 $\\alpha=2-\\sqrt{6}, \\beta=2+\\sqrt{6}$을 찾는다.",
    "decisiveStep": "축 $x=3$에서 더 먼 $x=\\alpha$에서의 함숫값 $2\\alpha+1=5-2\\sqrt{6}$을 구한다.",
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
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 8.0,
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
    "category": "인수정리와 항등식",
    "tags": [
      "서술형",
      "인수정리",
      "완전제곱식 나눗셈"
    ],
    "content": "[서·논술형 1] 다항식 $f(x)=x^3+ax^2+bx+9$가 $(x+3)^2$으로 나누어떨어질 때, 상수 $a, b$의 값을 구하고 $f(x)$를 $x-2$로 나누었을 때의 나머지를 풀이과정과 함께 서술하시오. [8.0점]",
    "choices": [],
    "answer": "$a=7$, $b=15$, 나머지: $75$",
    "solution": "$f(x)=x^3+ax^2+bx+9$가 $(x+3)^2$으로 나누어떨어지므로 인수정리에 의하여 $f(-3)=0$이다.\n$$f(-3)=-27+9a-3b+9=0 \\implies 9a-3b=18 \\implies b=3a-6$$\n이를 $f(x)$에 대입하여 인수분해하면\n$$f(x)=x^3+ax^2+(3a-6)x+9=(x+3)\\{x^2+(a-3)x+3\\}$$\n$f(x)$가 $(x+3)^2$으로 나누어떨어지려면 $x^2+(a-3)x+3$도 $x+3$을 인수로 가져야 하므로 $x=-3$을 대입하면\n$$9-3(a-3)+3=0 \\implies 21-3a=0 \\implies a=7$$\n따라서 $b=3\\cdot 7-6=15$이고, $f(x)=x^3+7x^2+15x+9=(x+3)^2(x+1)$이다.\n그러므로 $f(x)$를 $x-2$로 나누었을 때의 나머지는\n$$f(2)=(2+3)^2(2+1)=25\\cdot 3=75$$",
    "questionPlan": {
      "reason": "삼차다항식이 (x+3)^2으로 나누어떨어질 조건으로 a, b와 f(2)를 구하는 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$f(-3)=0$으로 $b=3a-6$을 소거해 인수분해한 뒤 $x=-3$을 다시 대입해 $a=7, b=15$를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "미정계수 $a, b$를 $x^2, x$ 항에 배치하고 $(x+3)^2$ 나눗셈 조건으로 $a=7, b=15, f(2)=75$를 서술하게 했다.",
    "primaryMethod": "$f(-3)=0$에서 $b=3a-6$을 얻어 $(x+3)\\{x^2+(a-3)x+3\\}$로 분해한다.",
    "decisiveStep": "$x=-3$을 다시 대입해 $a=7, b=15$를 구하고 $f(2)=75$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-145",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 12.0,
    "questionType": "서술형",
    "layoutTag": "single",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_APPLICATION",
    "category": "제한된 범위에서 이차함수의 최대·최소",
    "tags": [
      "서술형",
      "축의 위치 분류",
      "이차함수의 최대·최소"
    ],
    "content": "[서·논술형 2] $0\\le x\\le 4$에서 정의된 이차함수 $f(x)=x^2-2ax+2a^2-3$의 최솟값이 $15$일 때, 함수 $f(x)$의 최댓값을 풀이과정과 함께 서술하시오. (단, $a$는 양수이며, $a$의 값의 범위에 따라 경우를 나누어 서술하시오.) [12.0점]",
    "choices": [],
    "answer": "$15+8\\sqrt{5}$",
    "solution": "$f(x)=(x-a)^2+a^2-3$의 그래프는 아래로 볼록하고 축은 $x=a$ ($a>0$)이다.\n(i) $0<a\\le 4$일 때:\n구간 $0\\le x\\le 4$에 축 $x=a$가 포함되므로 최솟값은 $f(a)=a^2-3$이다.\n$a^2-3=15 \\implies a^2=18 \\implies a=3\\sqrt{2}$ ($\\because a>0$)\n그런데 $3\\sqrt{2}>4$이므로 $0<a\\le 4$를 만족시키는 $a$는 존재하지 않는다.\n(ii) $a>4$일 때:\n구간 $0\\le x\\le 4$에서 $f(x)$는 감소하므로 최솟값은 $f(4)$이고 최댓값은 $f(0)$이다.\n$$f(4)=16-8a+2a^2-3=2a^2-8a+13=15 \\implies a^2-4a-1=0$$\n근의 공식에 의하여 $a=2\\pm\\sqrt{5}$이고, $a>4$이므로 $a=2+\\sqrt{5}$이다.\n이때 $a^2=4a+1=4(2+\\sqrt{5})+1=9+4\\sqrt{5}$이므로 최댓값은\n$$f(0)=2a^2-3=2(9+4\\sqrt{5})-3=15+8\\sqrt{5}$$",
    "questionPlan": {
      "reason": "구간 [0, 4]와 축 x=a의 위치 관계를 나누어 최솟값 15가 되는 a를 찾고 최댓값을 구하는 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$0<a\\le 4$에서 모순을 확인하고 $a>4$에서 $a=2+\\sqrt{5}$를 구해 $f(0)=15+8\\sqrt{5}$를 도출하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "구간 $[0, 4]$에서 $0<a\\le 4$가 탈락하고 $a>4$에서만 $a=2+\\sqrt{5}$가 성립하도록 설계해 최댓값 $15+8\\sqrt{5}$를 서술하게 했다.",
    "primaryMethod": "$0<a\\le 4$일 때 $a=3\\sqrt{2}>4$로 모순임을 확인하고 $a>4$인 경우를 푼다.",
    "decisiveStep": "$f(4)=2a^2-8a+13=15$에서 $a=2+\\sqrt{5}$를 구해 최댓값 $f(0)=15+8\\sqrt{5}$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "CASEWORK",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-170",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL"
  }
];
