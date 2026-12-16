window.examTitle = "19_강남여고_1학기_중간_고1_유사3";
window.examDisplayTitle = "2019 강남여고 1학기 중간고사 고1 수학 유사3";
window.examMeta = {
  "stem": "19_강남여고_1학기_중간_고1_유사3",
  "sourceArchiveFile": "original/high/h1/1mid/19_강남여고_1학기_중간_고1_기출.js",
  "examFolder": "1mid",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 3,
  "questionCount": 26,
  "totalScore": 100.0,
  "ans_seq": [
    1,
    3,
    1,
    1,
    5,
    5,
    2,
    5,
    4,
    2,
    2,
    5,
    1,
    4,
    3,
    3,
    2,
    4,
    1,
    2,
    4,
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
    "points": 2.5,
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
      "계수비교법"
    ],
    "content": "등식 $(x-2)^2+ax+b=x(x-1)+3$이 $x$에 대한 항등식일 때, 두 상수 $a$, $b$에 대하여 $a-b$의 값은? [2.5점]",
    "choices": [
      "$4$",
      "$2$",
      "$0$",
      "$-2$",
      "$-4$"
    ],
    "answer": "①",
    "solution": "좌변을 전개하면 $x^2+(a-4)x+b+4=x^2-x+3$이다.\n$x$에 대한 항등식이므로 계수를 비교하면 $a-4=-1$에서 $a=3$, $b+4=3$에서 $b=-1$이다.\n따라서 $a-b=3-(-1)=4$이다.",
    "questionPlan": {
      "reason": "항등식 계수 비교 기본 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "전개와 계수 비교만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차식의 항등식 양변을 전개해 일차항과 상수항 계수를 비교하는 기초 문항이다.",
    "primaryMethod": "좌변을 $x^2+(a-4)x+b+4$로 전개해 우변과 계수를 비교한다.",
    "decisiveStep": "$a=3, b=-1$에서 $a-b=4$를 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_IDENTITY_ALL_REAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-007",
    "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
    "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE"
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 2.5,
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
    "category": "나머지정리와 인수분해 > 인수분해 공식",
    "tags": [
      "인수분해",
      "세제곱의 차"
    ],
    "content": "다항식 $27x^3-8$이 $(3x-a)(bx^2+6x+c)$로 인수분해될 때, 세 상수 $a$, $b$, $c$에 대하여 $a+b+c$의 값은? [2.5점]",
    "choices": [
      "$11$",
      "$13$",
      "$15$",
      "$17$",
      "$19$"
    ],
    "answer": "③",
    "solution": "$27x^3-8=(3x)^3-2^3=(3x-2)(9x^2+6x+4)$이다.\n따라서 $a=2$, $b=9$, $c=4$이므로 $a+b+c=2+9+4=15$이다.",
    "questionPlan": {
      "reason": "세제곱의 차 인수분해 공식 기본 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "공식 적용만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세제곱의 차 $27x^3-8$을 인수분해 공식으로 전개해 세 상수를 비교하는 기초 문항이다.",
    "primaryMethod": "$(3x)^3-2^3=(3x-2)(9x^2+6x+4)$ 공식을 적용한다.",
    "decisiveStep": "$a=2, b=9, c=4$에서 $a+b+c=15$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-014",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_STANDARD"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 2.5,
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
    "category": "이차방정식과 이차함수 > 이차함수의 최댓값",
    "tags": [
      "이차함수",
      "최댓값"
    ],
    "content": "이차함수 $y=-2x^2+4ax+b-5$가 $x=2$일 때 최댓값 $3$을 갖는다. 두 상수 $a$, $b$에 대하여 $a+b$의 값은? [2.5점]",
    "choices": [
      "$2$",
      "$4$",
      "$6$",
      "$8$",
      "$10$"
    ],
    "answer": "①",
    "solution": "$x=2$일 때 최댓값 $3$을 가지므로 $y=-2(x-2)^2+3=-2x^2+8x-5$이다.\n따라서 $4a=8$에서 $a=2$, $b-5=-5$에서 $b=0$이므로 $a+b=2+0=2$이다.",
    "questionPlan": {
      "reason": "이차함수 꼭짓점과 계수 비교 기본 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "표준형 전개만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "최댓값과 축의 $x$좌표로부터 표준형 $-2(x-2)^2+3$을 세워 일반형 계수를 비교하는 기초 문항이다.",
    "primaryMethod": "$y=-2(x-2)^2+3$을 전개해 $-2x^2+4ax+b-5$와 계수를 비교한다.",
    "decisiveStep": "$a=2, b=0$을 얻어 $a+b=2$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-033",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 2.5,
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
    "category": "여러 가지 방정식 > 삼차방정식의 근과 계수의 관계",
    "tags": [
      "삼차방정식",
      "근과 계수의 관계"
    ],
    "content": "삼차방정식 $x^3+ax^2-4x+6=0$의 한 근이 $-1$일 때, 나머지 두 근의 합은? (단, $a$는 상수이다.) [2.5점]",
    "choices": [
      "$10$",
      "$8$",
      "$6$",
      "$-8$",
      "$-10$"
    ],
    "answer": "①",
    "solution": "$x=-1$을 대입하면 $-1+a+4+6=0$이므로 $a=-9$이다.\n따라서 삼차방정식은 $x^3-9x^2-4x+6=0$이고 세 근의 합이 $9$이므로 나머지 두 근의 합은 $9-(-1)=10$이다.",
    "questionPlan": {
      "reason": "삼차방정식의 근 대입과 세 근의 합 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "근 대입과 합 공식만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "한 근 $-1$을 대입해 계수 $a$를 정한 뒤 삼차방정식의 세 근의 합에서 $-1$을 빼서 나머지 두 근의 합을 구하는 문항이다.",
    "primaryMethod": "$x=-1$ 대입으로 $a=-9$를 구하고 세 근의 합 $9$에서 $-1$을 뺀다.",
    "decisiveStep": "나머지 두 근의 합이 $9-(-1)=10$임을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-039",
    "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
    "templateKey": "TPL_H1_HIGHER_FACTOR_ROOT"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 3,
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
      "곱셈 공식의 변형",
      "무리수 대칭식"
    ],
    "content": "$x=\\dfrac{1}{\\sqrt{5}-2}$, $y=\\dfrac{1}{\\sqrt{5}+2}$일 때, $x^3-y^3+3xy$의 값을 구하면? [3점]",
    "choices": [
      "$67$",
      "$70$",
      "$73$",
      "$76$",
      "$79$"
    ],
    "answer": "⑤",
    "solution": "분모를 유리화하면 $x=\\sqrt{5}+2$, $y=\\sqrt{5}-2$이므로 $x-y=4$, $xy=5-4=1$이다.\n따라서 $x^3-y^3+3xy=(x-y)^3+3xy(x-y)+3xy=4^3+3(1)(4)+3(1)=64+12+3=79$이다.",
    "questionPlan": {
      "reason": "유리화와 세제곱의 차 변형 공식 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "유리화와 공식 대입으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분모 유리화 후 $x-y=4$와 $xy=1$을 구해 $x^3-y^3+3xy$의 값을 계산하는 문항이다.",
    "primaryMethod": "$x=\\sqrt{5}+2, y=\\sqrt{5}-2$에서 $x-y=4, xy=1$을 구해 세제곱 공식을 적용한다.",
    "decisiveStep": "$4^3+3(1)(4)+3(1)=79$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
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
    "points": 3,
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
    "category": "나머지정리와 인수분해 > 복잡한 식의 인수분해",
    "tags": [
      "인수분해",
      "내림차순 정리"
    ],
    "content": "다항식 $x^2+xy-3x-2y+2$가 $x$의 계수가 각각 $1$인 두 일차식의 곱으로 인수분해될 때, 두 일차인수의 합은? [3점]",
    "choices": [
      "$2x-y-3$",
      "$2x+y-1$",
      "$x+y-3$",
      "$2x+y+3$",
      "$2x+y-3$"
    ],
    "answer": "⑤",
    "solution": "$x$에 대하여 내림차순으로 정리하면\n$x^2+(y-3)x-2(y-1)=(x-2)(x+y-1)$이다.\n따라서 두 일차인수의 합은 $(x-2)+(x+y-1)=2x+y-3$이다.",
    "questionPlan": {
      "reason": "이변수 이차식 내림차순 인수분해 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "내림차순 정리와 인수분해로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이변수 이차식을 $x$에 대한 내림차순으로 정리해 두 일차식의 곱으로 인수분해하고 두 인수의 합을 구하는 문항이다.",
    "primaryMethod": "$x^2+(y-3)x-2(y-1)$을 $(x-2)(x+y-1)$로 인수분해한다.",
    "decisiveStep": "$(x-2)+(x+y-1)=2x+y-3$을 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-017",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_STANDARD"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 3,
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
    "category": "이차방정식과 이차함수 > 이차함수와 직선의 위치 관계",
    "tags": [
      "이차함수",
      "직선",
      "판별식"
    ],
    "content": "이차함수 $y=x^2-5x+8$의 그래프와 직선 $y=-x+k$가 적어도 한 점에서 만나도록 하는 정수 $k$의 최솟값은? [3점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "②",
    "solution": "이차방정식 $x^2-5x+8=-x+k$, 즉 $x^2-4x+8-k=0$이 실근을 가져야 하므로 판별식 $D$에 대하여\n$\\dfrac{D}{4}=(-2)^2-(8-k)=k-4\\ge 0$, 즉 $k\\ge 4$이다.\n따라서 정수 $k$의 최솟값은 $4$이다.",
    "questionPlan": {
      "reason": "이차함수와 직선의 교점 존재 조건 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "판별식 부등식만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수와 직선이 적어도 한 점에서 만날 조건 $D/4\\ge 0$을 풀어 정수 $k$의 최솟값을 구하는 문항이다.",
    "primaryMethod": "$x^2-4x+8-k=0$의 판별식 $D/4=k-4\\ge 0$을 푼다.",
    "decisiveStep": "$k\\ge 4$에서 최소 정수 $4$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-034",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 3,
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
      "미지수 경계"
    ],
    "content": "$0\\le x\\le a$ ($a>3$)에서 이차함수 $y=x^2-6x+4$의 최댓값이 $11$, 최솟값이 $b$일 때, 두 상수 $a$, $b$에 대하여 $a+b$의 값은? [3점]",
    "choices": [
      "$-2$",
      "$-1$",
      "$0$",
      "$1$",
      "$2$"
    ],
    "answer": "⑤",
    "solution": "$y=x^2-6x+4=(x-3)^2-5$이다.\n$a>3$이므로 축 $x=3$이 범위 $0\\le x\\le a$에 포함되어 최솟값은 $x=3$일 때 $b=-5$이다.\n또한 $x=0$일 때 $y=4$이므로 최댓값 $11$은 $x=a$일 때의 함숫값이다.\n따라서 $(a-3)^2-5=11$, 즉 $(a-3)^2=16$이고 $a>3$이므로 $a-3=4$, $a=7$이다.\n그러므로 $a+b=7+(-5)=2$이다.",
    "questionPlan": {
      "reason": "미지수 경계 구간의 이차함수 최대·최소 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "완전제곱식과 끝점 비교만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "구간 끝점 $a$가 미지수일 때 최댓값 $11$이 $x=a$에서 나옴을 판정해 $a=7$과 최솟값 $b=-5$를 구하는 문항이다.",
    "primaryMethod": "$y=(x-3)^2-5$에서 $b=-5$를 구하고 $y(0)=4<11$이므로 $y(a)=11$을 풀어 $a=7$을 구한다.",
    "decisiveStep": "$(a-3)^2=16$ ($a>3$)에서 $a=7$을 얻어 $a+b=2$를 계산한다.",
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
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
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
    "category": "나머지정리와 인수분해 > 완전제곱식으로 나누어떨어질 조건",
    "tags": [
      "인수정리",
      "조립제법"
    ],
    "content": "다항식 $x^3+ax^2+bx+8$이 $(x-2)^2$으로 나누어떨어질 때, 두 상수 $a$, $b$에 대하여 $a^2+b^2$의 값은? [3.5점]",
    "choices": [
      "$10$",
      "$13$",
      "$17$",
      "$20$",
      "$25$"
    ],
    "answer": "④",
    "solution": "$P(x)=x^3+ax^2+bx+8$이라 하면 $P(2)=0$이므로 $8+4a+2b+8=0$, 즉 $b=-2a-8$이다.\n이를 대입하면\n$P(x)=x^3+ax^2-(2a+8)x+8=(x-2)\\{x^2+(a+2)x-4\\}$이다.\n$P(x)$가 $(x-2)^2$으로 나누어떨어지므로 $x^2+(a+2)x-4$도 $x-2$로 나누어떨어진다.\n$x=2$를 대입하면 $4+2(a+2)-4=0$에서 $a=-2$이고 $b=-2(-2)-8=-4$이다.\n따라서 $a^2+b^2=(-2)^2+(-4)^2=20$이다.",
    "questionPlan": {
      "reason": "완전제곱식 인수정리 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "이중 인수정리 적용만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차식이 $(x-2)^2$으로 나누어떨어지는 조건을 $P(2)=0$ 소거 후 몫의 인수정리 재적용으로 푸는 문항이다.",
    "primaryMethod": "$P(2)=0$으로 $b=-2a-8$을 대입해 $(x-2)$로 묶은 뒤 몫에 $x=2$를 다시 대입한다.",
    "decisiveStep": "$a=-2, b=-4$를 얻어 $a^2+b^2=20$을 구한다.",
    "crossConceptKeys": [
      "CC_FACTORIZATION"
    ],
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
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 3.5,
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
      "판별식",
      "허근"
    ],
    "content": "$x$에 대한 이차방정식 $x^2+4x+3k-5=0$이 실근을 갖지 않도록 하는 $10$ 이하의 자연수 $k$의 개수는? [3.5점]",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "②",
    "solution": "이차방정식이 실근을 갖지 않으므로 판별식 $D$에 대하여\n$\\dfrac{D}{4}=2^2-(3k-5)=9-3k<0$, 즉 $k>3$이다.\n따라서 $10$ 이하의 자연수 $k$는 $4, 5, 6, 7, 8, 9, 10$의 $7$개이다.",
    "questionPlan": {
      "reason": "실근 비존재 판별식 기본 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "판별식 부등식만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "판별식 $D/4<0$을 만족하는 $10$ 이하 자연수 $k$의 개수를 세는 문항이다.",
    "primaryMethod": "$D/4=9-3k<0$에서 $k>3$을 구한다.",
    "decisiveStep": "$4$부터 $10$까지 자연수 $7$개를 센다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_IMAGINARY_ROOT",
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-028",
    "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
    "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 3.5,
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
      "두 근의 차"
    ],
    "content": "이차방정식 $x^2-6x+k=0$의 두 근의 차가 $4$일 때, 상수 $k$의 값은? [3.5점]",
    "choices": [
      "$3$",
      "$5$",
      "$7$",
      "$9$",
      "$11$"
    ],
    "answer": "②",
    "solution": "두 근을 $\\alpha$, $\\beta$라 하면 $\\alpha+\\beta=6$, $\\alpha\\beta=k$이다.\n$|\\alpha-\\beta|=4$에서 $(\\alpha-\\beta)^2=(\\alpha+\\beta)^2-4\\alpha\\beta=36-4k=16$이므로 $4k=20$, 즉 $k=5$이다.",
    "questionPlan": {
      "reason": "두 근의 차와 근과 계수의 관계 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "곱셈 공식 변형만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 근의 차의 제곱 공식 $(\\alpha+\\beta)^2-4\\alpha\\beta=16$을 이용해 상수항 $k$를 구하는 문항이다.",
    "primaryMethod": "$(\\alpha-\\beta)^2=36-4k=16$을 푼다.",
    "decisiveStep": "$4k=20$에서 $k=5$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_ROOT_DIFFERENCE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-029",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 3.5,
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
    "category": "여러 가지 방정식 > 연립이차방정식의 해의 개수",
    "tags": [
      "연립이차방정식",
      "판별식"
    ],
    "content": "연립방정식 $\\begin{cases}x+y=k\\\\x^2+3x-y=4\\end{cases}$가 오직 한 쌍의 실수해를 갖도록 하는 실수 $k$의 값은? [3.5점]",
    "choices": [
      "$8$",
      "$4$",
      "$-4$",
      "$-6$",
      "$-8$"
    ],
    "answer": "⑤",
    "solution": "$y=k-x$를 둘째 식에 대입하면 $x^2+3x-(k-x)=4$, 즉 $x^2+4x-(k+4)=0$이다.\n오직 한 쌍의 실수해를 가지려면 이 이차방정식이 중근을 가져야 하므로 판별식 $D$에 대하여\n$\\dfrac{D}{4}=2^2+(k+4)=k+8=0$에서 $k=-8$이다.",
    "questionPlan": {
      "reason": "연립이차방정식의 중근 조건 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "소거와 판별식 $D=0$으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차식을 이차식에 대입한 방정식이 중근을 가질 조건으로 오직 한 쌍의 해를 만드는 실수 $k$를 구하는 문항이다.",
    "primaryMethod": "$y=k-x$를 대입해 얻은 $x^2+4x-(k+4)=0$의 판별식 $D/4=0$을 푼다.",
    "decisiveStep": "$k+8=0$에서 $k=-8$을 얻는다.",
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_DOUBLE_ROOT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-041",
    "problemTypeKey": "PT_H1_SYSTEM_EQUATION",
    "templateKey": "TPL_H1_SYSTEM_DIRECT"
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
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-01",
    "subUnitKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "category": "다항식의 연산 > 곱셈 공식의 변형",
    "tags": [
      "대칭식",
      "고차식"
    ],
    "content": "$a=2+\\sqrt{3}$, $b=2-\\sqrt{3}$일 때, $\\dfrac{a^3}{b}+\\dfrac{b^3}{a}$의 값은? [4점]",
    "choices": [
      "$194$",
      "$192$",
      "$190$",
      "$188$",
      "$186$"
    ],
    "answer": "①",
    "solution": "$a+b=4$, $ab=4-3=1$이다.\n$a^2+b^2=(a+b)^2-2ab=16-2=14$이므로\n$a^4+b^4=(a^2+b^2)^2-2(ab)^2=14^2-2(1)^2=196-2=194$이다.\n따라서 $\\dfrac{a^3}{b}+\\dfrac{b^3}{a}=\\dfrac{a^4+b^4}{ab}=194$이다.",
    "questionPlan": {
      "reason": "사제곱 합 대칭식 계산 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "제곱의 합 반복 적용으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "켤레 무리수 $a, b$의 합 $4$와 곱 $1$을 통분한 사제곱 합 $\\frac{a^4+b^4}{ab}$에 단계적으로 대입하는 문항이다.",
    "primaryMethod": "$a^2+b^2=14$를 구한 뒤 $(a^2+b^2)^2-2(ab)^2$으로 $a^4+b^4=194$를 구한다.",
    "decisiveStep": "$\\frac{a^4+b^4}{ab}=\\frac{194}{1}=194$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-003",
    "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
    "templateKey": "TPL_H1_FORMULA_SYMMETRIC"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4,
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
    "category": "나머지정리와 인수분해 > 복이차식의 인수분해",
    "tags": [
      "복이차식",
      "인수분해"
    ],
    "content": "다항식 $x^4-11x^2+25$가 최고차항의 계수가 각각 $1$이고 모든 계수가 정수인 두 이차식의 곱으로 인수분해될 때, 두 이차인수의 합은? [4점]",
    "choices": [
      "$2x^2-6$",
      "$2x^2-8$",
      "$2x^2+10$",
      "$2x^2-10$",
      "$2x^2-2x-10$"
    ],
    "answer": "④",
    "solution": "$x^4-11x^2+25=(x^4-10x^2+25)-x^2=(x^2-5)^2-x^2=(x^2+x-5)(x^2-x-5)$이다.\n따라서 두 이차인수의 합은 $(x^2+x-5)+(x^2-x-5)=2x^2-10$이다.",
    "questionPlan": {
      "reason": "합차 변형 복이차식 인수분해 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "완전제곱식 변형만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복이차식 $x^4-11x^2+25$를 $(x^2-5)^2-x^2$ 꼴의 합차 공식으로 인수분해해 두 이차인수의 합을 구하는 문항이다.",
    "primaryMethod": "$x^4-11x^2+25=(x^2-5)^2-x^2$으로 변형해 $(x^2+x-5)(x^2-x-5)$로 인수분해한다.",
    "decisiveStep": "두 이차인수의 합 $2x^2-10$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-016",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_STANDARD"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4,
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
    "category": "복소수와 이차방정식 > 복소수의 연산과 켤레복소수",
    "tags": [
      "복소수",
      "켤레복소수"
    ],
    "content": "복소수 $z=\\dfrac{1-i}{1+i}$에 대하여 $\\omega=z^2+3z-2$라 할 때, $\\omega\\overline{\\omega}$의 값은? (단, $i=\\sqrt{-1}$이고 $\\overline{\\omega}$는 $\\omega$의 켤레복소수이다.) [4점]",
    "choices": [
      "$9$",
      "$13$",
      "$18$",
      "$20$",
      "$25$"
    ],
    "answer": "③",
    "solution": "$z=\\dfrac{1-i}{1+i}=\\dfrac{(1-i)^2}{1^2-i^2}=\\dfrac{-2i}{2}=-i$이므로\n$\\omega=(-i)^2+3(-i)-2=-1-3i-2=-3-3i$이다.\n따라서 $\\overline{\\omega}=-3+3i$이므로 $\\omega\\overline{\\omega}=(-3)^2+(-3)^2=18$이다.",
    "questionPlan": {
      "reason": "복소수 계산과 켤레복소수 곱 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "실수화와 켤레곱 계산으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분수 복소수 $z=-i$를 이차식 $\\omega=z^2+3z-2$에 대입해 정리한 뒤 $\\omega\\overline{\\omega}$를 구하는 문항이다.",
    "primaryMethod": "$z=-i$를 대입해 $\\omega=-3-3i$를 구하고 $(-3)^2+(-3)^2$을 계산한다.",
    "decisiveStep": "$\\omega\\overline{\\omega}=9+9=18$을 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-024",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "templateKey": "TPL_H1_COMPLEX_CONJUGATE_NORM"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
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
    "category": "이차방정식과 이차함수 > 이차함수의 그래프와 x축",
    "tags": [
      "이차함수",
      "판별식",
      "절대부등식"
    ],
    "content": "모든 실수 $x$에 대하여 이차함수 $y=-x^2+2(a+1)x-a^2-4a+1$의 그래프가 $x$축보다 항상 아래쪽에 있도록 하는 정수 $a$의 최솟값은? [4점]",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "③",
    "solution": "그래프가 위로 볼록하므로 모든 실수 $x$에 대하여 $x$축보다 항상 아래쪽에 있으려면 판별식 $D<0$이어야 한다.\n$\\dfrac{D}{4}=(a+1)^2-(-1)(-a^2-4a+1)=(a^2+2a+1)-(a^2+4a-1)=-2a+2<0$이므로 $a>1$이다.\n따라서 정수 $a$의 최솟값은 $2$이다.",
    "questionPlan": {
      "reason": "이차함수가 항상 x축 아래 있을 조건 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "판별식 부등식만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "위로 볼록한 이차함수가 항상 $x$축 아래에 있을 판별식 조건 $D/4<0$에서 $a^2$이 소거되는 일차부등식을 푸는 문항이다.",
    "primaryMethod": "$D/4=(a+1)^2-(a^2+4a-1)=-2a+2<0$을 풀어 $a>1$을 구한다.",
    "decisiveStep": "$a>1$을 만족하는 최소 정수 $2$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-034",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY"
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
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": "H15-SA-02-REMAINDER_FACTOR",
    "category": "나머지정리와 인수분해 > 나머지정리 활용",
    "tags": [
      "나머지정리",
      "이차식으로 나눈 나머지"
    ],
    "content": "다음 조건을 만족시키는 다항식 $f(x)$를 $x^2-4$로 나눈 나머지를 $R(x)$라 할 때, $R(5)$의 값은? [4.5점]<br><br>(가) $(x+2)f(x-1)$을 $x-3$으로 나눈 나머지는 $15$이다.<br>(나) $(x-1)f(x+1)$을 $x+3$으로 나눈 나머지는 $20$이다.",
    "choices": [
      "$7$",
      "$9$",
      "$11$",
      "$13$",
      "$15$"
    ],
    "answer": "②",
    "solution": "조건 (가)에 $x=3$을 대입하면 $5f(2)=15$, 즉 $f(2)=3$이다.\n조건 (나)에 $x=-3$을 대입하면 $(-4)f(-2)=20$, 즉 $f(-2)=-5$이다.\n$f(x)=(x^2-4)Q(x)+ax+b$ ($a$, $b$는 상수)라 하면\n$f(2)=2a+b=3$, $f(-2)=-2a+b=-5$이다.\n두 식을 연립하면 $4a=8$에서 $a=2$, $b=-1$이므로 $R(x)=2x-1$이다.\n따라서 $R(5)=2(5)-1=9$이다.",
    "questionPlan": {
      "reason": "합성된 나머지 조건으로 이차식 나머지를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "수치대입과 연립방정식으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동된 식에 수치대입하여 $f(2)$와 $f(-2)$를 먼저 구한 뒤 $x^2-4$로 나눈 나머지 $R(x)$를 결정하는 문항이다.",
    "primaryMethod": "(가)에 $x=3$, (나)에 $x=-3$을 대입해 $f(2)=3, f(-2)=-5$를 얻고 $R(x)=ax+b$를 연립한다.",
    "decisiveStep": "$R(x)=2x-1$에서 $R(5)=9$를 구한다.",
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
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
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
    "category": "나머지정리와 인수분해 > 인수정리와 나머지정리",
    "tags": [
      "인수정리",
      "나머지정리"
    ],
    "content": "최고차항의 계수가 각각 $1$, $2$이고 $f(1)=g(1)=0$인 두 이차다항식 $f(x)$, $g(x)$가 있다. $f(x)+g(x)$를 $x-2$로 나눈 나머지가 $1$이고, $f(x)-g(x)$를 $x+1$로 나눈 나머지가 $8$일 때, $f(3)+g(3)$의 값은? [4.5점]",
    "choices": [
      "$2$",
      "$4$",
      "$6$",
      "$8$",
      "$10$"
    ],
    "answer": "④",
    "solution": "$f(1)=g(1)=0$이고 최고차항의 계수가 각각 $1$, $2$이므로\n$f(x)=(x-1)(x-a)$, $g(x)=2(x-1)(x-b)$ ($a$, $b$는 상수)라 둘 수 있다.\n$f(2)+g(2)=1$에서 $(2-a)+2(2-b)=1$, 즉 $a+2b=5$이고,\n$f(-1)-g(-1)=8$에서 $(-2)(-1-a)-2(-2)(-1-b)=8$, 즉 $2a+2-4b-4=8$, $a-2b=5$이다.\n두 식을 연립하면 $2a=10$에서 $a=5$, $b=0$이다.\n따라서 $f(x)=(x-1)(x-5)$, $g(x)=2x(x-1)$이므로\n$f(3)+g(3)=2(-2)+2(3)(2)=-4+12=8$이다.",
    "questionPlan": {
      "reason": "공통 인수를 가진 두 이차다항식 결정 심화 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "인수정리 식 작성과 연립으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공통 근 $x=1$을 이용해 두 이차식을 $a, b$로 설정하고 서로 다른 두 일차식 나머지 조건으로 $a, b$를 연립해 구하는 심화 문항이다.",
    "primaryMethod": "$f(x)=(x-1)(x-a), g(x)=2(x-1)(x-b)$로 두고 $x=2, x=-1$ 조건을 연립한다.",
    "decisiveStep": "$a=5, b=0$을 얻어 $f(3)+g(3)=-4+12=8$을 계산한다.",
    "crossConceptKeys": [
      "CC_LINEAR_SYSTEM"
    ],
    "conditionKeys": [
      "COND_LEADING_COEFF"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-011",
    "problemTypeKey": null,
    "templateKey": null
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
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "이차방정식과 이차함수 > 이차함수의 대칭성과 최대·최소",
    "tags": [
      "이차함수",
      "대칭성",
      "합답형"
    ],
    "content": "이차함수 $f(x)=x^2+ax+b$에서 $f(-2)=f(6)$이 성립할 때, &lt;보기&gt;에서 옳은 것만을 있는 대로 고른 것은? (단, $a$, $b$는 상수이다.) [4.5점]<br><br>&lt;보기&gt;<br>ㄱ. $f(x)$의 최솟값은 $f(2)$이다.<br>ㄴ. $-1\\le x\\le 4$에서 $f(x)$의 최댓값은 $f(4)$이다.<br>ㄷ. $b>4$이면 모든 실수 $x$에 대하여 $f(x)>0$이다.",
    "choices": [
      "ㄱ, ㄷ",
      "ㄱ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "①",
    "solution": "$f(-2)=f(6)$이므로 이차함수 $y=f(x)$의 그래프의 축은 $x=\\dfrac{-2+6}{2}=2$이고, $a=-4$이다.\n따라서 $f(x)=x^2-4x+b=(x-2)^2+b-4$이다.\nㄱ. 아래로 볼록하므로 최솟값은 $f(2)$이다. (참)\nㄴ. 축 $x=2$로부터의 거리는 $|-1-2|=3$, $|4-2|=2$이므로 $-1\\le x\\le 4$에서 최댓값은 $f(-1)$이다. (거짓)\nㄷ. $f(x)$의 최솟값이 $f(2)=b-4$이므로 $b>4$이면 모든 실수 $x$에 대하여 $f(x)\\ge b-4>0$이다. (참)\n따라서 옳은 것은 ㄱ, ㄷ이다.",
    "questionPlan": {
      "reason": "이차함수 대칭축 성질 합답형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "축 계산과 거리 비교만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "함숫값 등식 $f(-2)=f(6)$에서 대칭축 $x=2$를 구해 최솟값, 구간 최댓값 위치, 양수 조건을 판별하는 합답형 문항이다.",
    "primaryMethod": "$f(-2)=f(6)$에서 대칭축 $x=2$와 $f(x)=(x-2)^2+b-4$를 구해 각 보기를 판별한다.",
    "decisiveStep": "$-1$이 $4$보다 축 $x=2$에서 더 멀어 ㄴ이 거짓이고 ㄱ, ㄷ만 참임을 밝힌다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_SYMMETRY"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-033",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY"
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
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-HIGHER_EQUATION",
    "conceptClusterKey": "H15-SA-07-HIGHER_EQUATION",
    "category": "여러 가지 방정식 > 삼차방정식의 근의 변환",
    "tags": [
      "삼차방정식",
      "근의 변환",
      "합답형"
    ],
    "content": "삼차방정식 $f(x)=x^3-ax^2+bx-c=0$의 세 근이 $\\alpha$, $\\beta$, $\\gamma$일 때, &lt;보기&gt;에서 옳은 것만을 있는 대로 고른 것은? [4.5점]<br><br>&lt;보기&gt;<br>ㄱ. 방정식 $f(x+2)=0$의 세 근은 $\\alpha-2$, $\\beta-2$, $\\gamma-2$이다.<br>ㄴ. 방정식 $f(2x)=0$의 세 근의 합이 $3$이면 $a=6$이다.<br>ㄷ. $\\alpha=1$이고 방정식 $f(3x-1)=0$의 세 근의 곱이 $0$이면 $c=0$이다.",
    "choices": [
      "ㄱ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "②",
    "solution": "ㄱ. $f(x+2)=0$에서 $x+2=\\alpha, \\beta, \\gamma$이므로 세 근은 $\\alpha-2, \\beta-2, \\gamma-2$이다. (참)\nㄴ. $f(2x)=0$의 세 근은 $\\dfrac{\\alpha}{2}, \\dfrac{\\beta}{2}, \\dfrac{\\gamma}{2}$이므로 합이 $\\dfrac{\\alpha+\\beta+\\gamma}{2}=\\dfrac{a}{2}=3$에서 $a=6$이다. (참)\nㄷ. $f(3x-1)=0$의 세 근은 $\\dfrac{\\alpha+1}{3}, \\dfrac{\\beta+1}{3}, \\dfrac{\\gamma+1}{3}$이다. 세 근의 곱이 $0$이고 $\\alpha=1$이므로 $\\beta=-1$ 또는 $\\gamma=-1$이다. 예를 들어 $\\alpha=1, \\beta=-1, \\gamma=2$이면 $c=\\alpha\\beta\\gamma=-2\\ne 0$이므로 $c=0$이 항상 성립하지는 않는다. (거짓)\n따라서 옳은 것은 ㄱ, ㄴ이다.",
    "questionPlan": {
      "reason": "방정식 f(px+q)=0의 근 변환 합답형 심화 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "합성 근 변환과 반례 제시로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차식 치환 방정식 $f(3x-1)=0$의 근의 곱이 $0$일 때 $0$이 되는 근이 원래 방정식의 근 $-1$에 대응함을 구분하는 심화 합답형 문항이다.",
    "primaryMethod": "$f(px+q)=0$의 근을 $\\frac{t-q}{p}$로 구해 ㄱ, ㄴ을 증명하고 ㄷ의 반례 $(\\alpha,\\beta,\\gamma)=(1,-1,2)$를 든다.",
    "decisiveStep": "$\\frac{\\beta+1}{3}=0$에서 $\\beta=-1$일 수 있으므로 $c=\\alpha\\beta\\gamma$가 $0$이 아님을 확인한다.",
    "crossConceptKeys": [
      "CC_ROOT_COEFF"
    ],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-040",
    "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
    "templateKey": "TPL_H1_HIGHER_SUBSTITUTION_REDUCTION"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-GEOMETRY_APPLICATION",
    "conceptClusterKey": "H15-SA-09-GEOMETRY_APPLICATION",
    "category": "도형의 방정식 > 정사각형 내접원과 두 점 사이의 거리",
    "tags": [
      "정사각형 내접원",
      "직사각형",
      "두 점 사이의 거리"
    ],
    "content": "그림과 같이 한 변의 길이가 $14$인 정사각형 $ABCD$에 내접하는 원이 있다. 원 위의 점 $P$에서 선분 $AB$에 내린 수선의 발을 $Q$, 선분 $BC$에 내린 수선의 발을 $R$라 하자. 직사각형 $PQBR$의 둘레의 길이가 $34$, 넓이가 $50$일 때, 선분 $PD$의 길이는? [5점]",
    "choices": [
      "$\\sqrt{95}$",
      "$10$",
      "$\\sqrt{101}$",
      "$\\sqrt{105}$",
      "$\\sqrt{115}$"
    ],
    "answer": "④",
    "solution": "꼭짓점 $B$를 원점 $(0, 0)$, 변 $BC$를 $x$축, 변 $BA$를 $y$축 위에 놓으면 $D(14, 14)$이고 내접원의 방정식은 $(x-7)^2+(y-7)^2=49$이다.\n원 위의 점 $P(x, y)$에 대하여 직사각형 $PQBR$의 둘레가 $2(x+y)=34$이므로 $x+y=17$이고, 넓이가 $xy=50$이다.\n따라서 $x^2+y^2=(x+y)^2-2xy=17^2-2(50)=289-100=189$이다.\n그러므로 $\\overline{PD}^2=(14-x)^2+(14-y)^2=392-28(x+y)+(x^2+y^2)=392-28(17)+189=105$이므로 $\\overline{PD}=\\sqrt{105}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "19_강남여고_1학기_중간_고1_유사3_plans/q21-problem.plan.json"
    },
    "solutionPlan": {
      "reason": "좌표 설정과 대칭식 계산만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정사각형과 내접원을 좌표평면에 올려 직사각형 둘레·넓이 조건을 $x+y, xy$ 대칭식으로 변환하고 선분 $PD$의 길이를 구하는 최고난도 문항이다.",
    "primaryMethod": "$B(0,0), D(14,14)$로 좌표화해 $x+y=17, xy=50$으로부터 $x^2+y^2=189$를 구해 $\\overline{PD}^2$에 대입한다.",
    "decisiveStep": "$\\overline{PD}^2=392-28(17)+189=105$에서 $\\overline{PD}=\\sqrt{105}$를 얻는다.",
    "crossConceptKeys": [
      "CC_SYMMETRIC_POLYNOMIAL",
      "CC_DISTANCE_FORMULA"
    ],
    "conditionKeys": [
      "COND_POSITIVE_LENGTH"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "image": "assets/images/19_강남여고_1학기_중간_고1_유사3/q21-problem.svg",
    "rpmPrimaryRecordId": "H1-RPM-055",
    "problemTypeKey": "PT_COORD_SECTION",
    "templateKey": "TPL_SECTION_INTERNAL"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-06",
    "subUnitKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "conceptClusterKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "category": "복소수와 이차방정식 > 근과 계수의 관계와 실근 조건",
    "tags": [
      "근과 계수의 관계",
      "판별식",
      "순서쌍"
    ],
    "content": "다음 조건을 만족시키는 실수 $a$, $b$의 순서쌍 $(a, b)$의 개수는? [5점]<br><br>이차방정식 $x^2-ax+b=0$의 서로 다른 두 실근은 $\\alpha$, $\\beta$이고, 이차방정식 $x^2-3ax+4b^2=0$의 서로 다른 두 실근은 $\\alpha^3$, $\\beta^3$이다.",
    "choices": [
      "$0$개",
      "$1$개",
      "$2$개",
      "$3$개",
      "$4$개"
    ],
    "answer": "③",
    "solution": "근과 계수의 관계에 의해 $\\alpha+\\beta=a$, $\\alpha\\beta=b$이고, $\\alpha^3+\\beta^3=3a$, $\\alpha^3\\beta^3=4b^2$이다.\n먼저 $b^3=4b^2$에서 $b^2(b-4)=0$이므로 $b=0$ 또는 $b=4$이다.\n또한 $\\alpha$, $\\beta$가 서로 다른 두 실근이므로 판별식 $D=a^2-4b>0$이어야 한다.\n(1) $b=0$일 때: $a^2>0$이고 $\\alpha^3+\\beta^3=a^3=3a$에서 $a(a^2-3)=0$이므로 $a=\\pm\\sqrt{3}$이다. (이때 $\\alpha^3, \\beta^3$도 서로 다른 실근이므로 $(\\sqrt{3}, 0)$, $(-\\sqrt{3}, 0)$의 $2$개이다.)\n(2) $b=4$일 때: $\\alpha^3+\\beta^3=a^3-3ab=a^3-12a=3a$에서 $a(a^2-15)=0$이므로 $a=0$ 또는 $a=\\pm\\sqrt{15}$이다. 그러나 $D=a^2-16>0$을 만족하는 값이 없다.\n따라서 구하는 순서쌍 $(a, b)$의 개수는 $2$개이다.",
    "questionPlan": {
      "reason": "세제곱근 근과 계수의 관계 및 판별식 검증 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "경우 분류와 판별식 검증만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세제곱 근의 합·곱으로 얻은 후보 중 $b=4$인 경우 판별식 $a^2-16>0$을 위배해 탈락시킴을 확인해야 하는 최고난도 문항이다.",
    "primaryMethod": "$b^3=4b^2$에서 $b=0, 4$로 나누어 $a^3-3ab=3a$를 푼 뒤 $a^2-4b>0$을 검증한다.",
    "decisiveStep": "$b=4$일 때 $a^2=15<16$으로 실근 조건에 모순되어 $b=0$인 $2$개만 남음을 확인한다.",
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_TWO_REAL_ROOTS"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-029",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE"
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 5,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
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
    "content": "다항식 $f(x)$를 $x-1$로 나누었을 때의 나머지가 $3$, $x+1$로 나누었을 때의 나머지가 $-1$일 때, 다항식 $(x^2-2x+3)f(x)$를 $x^2-1$로 나누었을 때의 나머지를 구하시오. (단, 풀이과정을 자세히 쓰시오) [5점]",
    "choices": [],
    "answer": "$6x$",
    "solution": "나머지정리에 의해 $f(1)=3$, $f(-1)=-1$이다.\n$(x^2-2x+3)f(x)$를 $x^2-1=(x-1)(x+1)$로 나누었을 때의 몫을 $Q(x)$, 나머지를 $ax+b$ ($a$, $b$는 상수)라 하면\n$(x^2-2x+3)f(x)=(x-1)(x+1)Q(x)+ax+b$이다.\n$x=1$을 대입하면 $(1-2+3)f(1)=a+b$, 즉 $2\\times 3=6=a+b$이고,\n$x=-1$을 대입하면 $(1+2+3)f(-1)=-a+b$, 즉 $6\\times(-1)=-6=-a+b$이다.\n두 식을 연립하면 $2b=0$에서 $b=0$, $a=6$이므로 구하는 나머지는 $6x$이다.",
    "questionPlan": {
      "reason": "곱해진 다항식의 이차식 나눗셈 나머지정리 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "수치대입과 연립만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차식이 곱해진 $(x^2-2x+3)f(x)$를 $x^2-1$로 나눈 일차 나머지를 수치대입과 연립으로 구하는 서술형 문항이다.",
    "primaryMethod": "$f(1)=3, f(-1)=-1$을 $(x^2-2x+3)f(x)=(x-1)(x+1)Q(x)+ax+b$에 대입해 연립한다.",
    "decisiveStep": "$a+b=6$과 $-a+b=-6$에서 $6x$를 얻는다.",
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
    "id": 24,
    "sourceQid": "24",
    "sourceQuestionNo": "24",
    "displayNo": "24",
    "sourceOrdinal": 24,
    "points": 5,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H15-SA-04-COMPLEX_OPERATION",
    "category": "복소수와 이차방정식 > 허수단위의 거듭제곱의 합",
    "tags": [
      "복소수",
      "i의 거듭제곱"
    ],
    "content": "복소수 $z=\\dfrac{1+i}{1-i}$에 대하여 $1+z+z^2+\\cdots+z^{102}$의 값을 구하시오. (단, $i=\\sqrt{-1}$이고 풀이과정을 자세히 쓰시오) [5점]",
    "choices": [],
    "answer": "$i$",
    "solution": "$z=\\dfrac{1+i}{1-i}=\\dfrac{(1+i)^2}{1^2-i^2}=\\dfrac{2i}{2}=i$이다.\n$1+i+i^2+i^3=1+i-1-i=0$이므로 연속한 $4$개 항의 합이 $0$이다.\n$1+z+z^2+\\cdots+z^{102}$은 총 $103$개의 항으로 이루어져 있고 $103=4\\times 25+3$이므로\n$1+i+i^2+\\cdots+i^{102}=1+i+i^2=1+i-1=i$이다.",
    "questionPlan": {
      "reason": "i의 거듭제곱 주기성 합 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "4개씩 묶어 소거하면 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분수 복소수 $z=i$의 $1$부터 $102$제곱까지 $103$개 항의 합을 $4$주기 소거로 구하는 서술형 문항이다.",
    "primaryMethod": "$z=i$임을 보이고 $1+i+i^2+i^3=0$의 $4$주기 성질로 $103=4\\times 25+3$개의 항을 줄인다.",
    "decisiveStep": "남은 세 항 $1+i+i^2=i$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-025",
    "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
    "templateKey": "TPL_H1_COMPLEX_I_PERIOD"
  },
  {
    "id": 25,
    "sourceQid": "25",
    "sourceQuestionNo": "25",
    "displayNo": "25",
    "sourceOrdinal": 25,
    "points": 5,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-06",
    "subUnitKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "conceptClusterKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "category": "복소수와 이차방정식 > 이차식의 인수분해와 대칭식",
    "tags": [
      "근과 계수의 관계",
      "항등식"
    ],
    "content": "이차방정식 $(x+1)(x-1)+(x-1)(x-3)+(x-3)(x+1)=0$의 두 근을 $\\alpha$, $\\beta$라 할 때, $\\dfrac{1}{(\\alpha+1)(\\beta+1)}+\\dfrac{1}{(\\alpha-1)(\\beta-1)}+\\dfrac{1}{(\\alpha-3)(\\beta-3)}$의 값을 구하시오. (단, 풀이과정을 자세히 쓰시오) [5점]",
    "choices": [],
    "answer": "$0$",
    "solution": "$f(x)=(x+1)(x-1)+(x-1)(x-3)+(x-3)(x+1)$이라 하면 $f(x)$는 $x^2$의 계수가 $3$인 이차식이고 두 근이 $\\alpha$, $\\beta$이므로\n$f(x)=3(x-\\alpha)(x-\\beta)$이다.\n양변에 $x=-1$, $x=1$, $x=3$을 각각 대입하면\n$f(-1)=(-2)(-4)=8=3(-1-\\alpha)(-1-\\beta)=3(\\alpha+1)(\\beta+1)$이므로 $\\dfrac{1}{(\\alpha+1)(\\beta+1)}=\\dfrac{3}{8}$,\n$f(1)=(2)(-2)=-4=3(1-\\alpha)(1-\\beta)=3(\\alpha-1)(\\beta-1)$이므로 $\\dfrac{1}{(\\alpha-1)(\\beta-1)}=-\\dfrac{3}{4}$,\n$f(3)=(4)(2)=8=3(3-\\alpha)(3-\\beta)=3(\\alpha-3)(\\beta-3)$이므로 $\\dfrac{1}{(\\alpha-3)(\\beta-3)}=\\dfrac{3}{8}$이다.\n따라서 구하는 값은 $\\dfrac{3}{8}-\\dfrac{3}{4}+\\dfrac{3}{8}=0$이다.",
    "questionPlan": {
      "reason": "인수정리 항등식을 활용한 분수 대칭식 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "수치대입만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 이차식을 $3(x-\\alpha)(x-\\beta)$로 두고 세 점 $-1, 1, 3$을 대입하여 세 분수항의 역수를 즉시 구하는 심화 서술형 문항이다.",
    "primaryMethod": "$f(x)=3(x-\\alpha)(x-\\beta)$에 $x=-1, 1, 3$을 대입해 각 분모의 값을 구한다.",
    "decisiveStep": "$\\frac{3}{8}-\\frac{3}{4}+\\frac{3}{8}=0$을 도출한다.",
    "crossConceptKeys": [
      "CC_IDENTITY"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-029",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE"
  },
  {
    "id": 26,
    "sourceQid": "26",
    "sourceQuestionNo": "26",
    "displayNo": "26",
    "sourceOrdinal": 26,
    "points": 5,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-HIGHER_EQUATION",
    "conceptClusterKey": "H15-SA-07-HIGHER_EQUATION",
    "category": "여러 가지 방정식 > 사차방정식의 근과 계수의 관계",
    "tags": [
      "사차방정식",
      "근의 대입"
    ],
    "content": "사차방정식 $2x^4+ax^3+bx^2+3x+a=0$의 두 근이 $1$, $-1$일 때, 나머지 두 근의 곱을 구하시오. (단, $a$, $b$는 상수이고 풀이과정을 자세히 쓰시오) [5점]",
    "choices": [],
    "answer": "$\\dfrac{3}{2}$",
    "solution": "두 근 $x=1$, $x=-1$을 사차방정식에 각각 대입하면\n$2+a+b+3+a=0$에서 $2a+b=-5$,\n$2-a+b-3+a=0$에서 $b=1$이다.\n따라서 $2a+1=-5$이므로 $a=-3$이다.\n사차방정식은 $2x^4-3x^3+x^2+3x-3=0$이고, $(x-1)(x+1)=x^2-1$로 나누면\n$(x^2-1)(2x^2-3x+3)=0$이다.\n따라서 나머지 두 근은 $2x^2-3x+3=0$의 두 근이므로 근과 계수의 관계에 의해 나머지 두 근의 곱은 $\\dfrac{3}{2}$이다.",
    "questionPlan": {
      "reason": "사차방정식의 미정계수 결정과 나머지 두 근의 곱 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "근 대입과 나눗셈으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사차방정식에 두 근 $1, -1$을 대입해 $a, b$를 구한 뒤 $(x^2-1)$로 나누어 나머지 이차방정식에서 두 근의 곱을 구하는 서술형 문항이다.",
    "primaryMethod": "$x=1, -1$ 대입으로 $a=-3, b=1$을 구하고 $(x^2-1)$로 나누어 $2x^2-3x+3=0$을 얻는다.",
    "decisiveStep": "나머지 두 근의 곱이 $\\frac{3}{2}$임을 구한다.",
    "crossConceptKeys": [
      "CC_ROOT_COEFF"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-039",
    "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
    "templateKey": "TPL_H1_HIGHER_FACTOR_ROOT"
  }
];
