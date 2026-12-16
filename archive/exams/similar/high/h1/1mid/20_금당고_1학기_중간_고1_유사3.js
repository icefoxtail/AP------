window.examTitle = "20_금당고_1학기_중간_고1_유사3";
window.examDisplayTitle = "2020 금당고 1학기 중간고사 고1 수학 유사3";
window.examMeta = {
  "stem": "20_금당고_1학기_중간_고1_유사3",
  "sourceArchiveFile": "original/high/h1/1mid/20_금당고_1학기_중간_고1_기출.js",
  "examFolder": "1mid",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 3,
  "questionCount": 22,
  "totalScore": 100,
  "ans_seq": [
    4,
    3,
    5,
    4,
    5,
    1,
    5,
    2,
    2,
    3,
    5,
    1,
    4,
    4,
    2,
    1,
    3,
    2,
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
    "points": 3.7,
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
    "content": "두 다항식 $A=x^2+2xy-3y^2$, $B=2x^2-xy+y^2$에 대하여 $3A-2B=ax^2+bxy+cy^2$일 때, $a+b-c$의 값은? (단, $a$, $b$, $c$는 상수이다.) [3.7점]",
    "choices": [
      "$12$",
      "$14$",
      "$16$",
      "$18$",
      "$20$"
    ],
    "answer": "④",
    "solution": "$3A-2B=3(x^2+2xy-3y^2)-2(2x^2-xy+y^2)=(3-4)x^2+(6+2)xy+(-9-2)y^2=-x^2+8xy-11y^2$이다.\n따라서 $a=-1$, $b=8$, $c=-11$이므로 $a+b-c=-1+8-(-11)=18$이다.",
    "questionPlan": {
      "reason": "다항식의 덧셈·뺄셈 기본 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "동류항 정리만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 이변수 이차다항식의 실수배 차를 동류항 정리하여 계수의 합차를 구하는 기초 문항이다.",
    "primaryMethod": "$3A-2B$를 동류항별로 정리해 $a=-1, b=8, c=-11$을 구한 뒤 $a+b-c$를 계산한다.",
    "decisiveStep": "$-x^2+8xy-11y^2$에서 $-1+8+11=18$을 얻는다.",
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
    "points": 3.7,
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
    "content": "$x$에 대한 다항식 $P(x)=x^4+ax-10$이 $x+2$로 나누어떨어질 때, $P(x)$를 $x-1$로 나누었을 때의 나머지는? (단, $a$는 상수이다.) [3.7점]",
    "choices": [
      "$-10$",
      "$-8$",
      "$-6$",
      "$-4$",
      "$-2$"
    ],
    "answer": "③",
    "solution": "인수정리에 의해 $P(-2)=0$이므로 $16-2a-10=0$, 즉 $2a=6$에서 $a=3$이다.\n따라서 $P(x)=x^4+3x-10$이고, $x-1$로 나누었을 때의 나머지는 $P(1)=1+3-10=-6$이다.",
    "questionPlan": {
      "reason": "인수정리와 나머지정리 기본 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "수치대입만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인수정리로 상수 $a$를 결정한 뒤 나머지정리로 $P(1)$을 구하는 기초 문항이다.",
    "primaryMethod": "$P(-2)=0$에서 $a=3$을 구하고 $P(1)$을 계산한다.",
    "decisiveStep": "$16-2a-10=0$에서 $a=3$을 얻어 $P(1)=-6$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_DIVISIBLE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-009",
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
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_BASIC",
    "conceptClusterKey": "H15-SA-04-COMPLEX_BASIC",
    "category": "복소수와 이차방정식 > 복소수의 뜻과 사칙연산",
    "tags": [
      "복소수",
      "복소수가 서로 같을 조건"
    ],
    "content": "등식 $(x-2i)(3+i)=11+yi$를 만족시키는 두 실수 $x$, $y$에 대하여 $x-y$의 값은? (단, $i=\\sqrt{-1}$) [3.7점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "⑤",
    "solution": "좌변을 전개하면 $(x-2i)(3+i)=(3x+2)+(x-6)i$이다.\n복소수가 서로 같을 조건에 의해 $3x+2=11$, $x-6=y$이므로 $x=3$, $y=-3$이다.\n따라서 $x-y=3-(-3)=6$이다.",
    "questionPlan": {
      "reason": "복소수 상등 조건 기본 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "복소수 전개 후 계수 비교로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복소수 곱셈을 전개하여 실수부분과 허수부분을 각각 비교하는 기초 문항이다.",
    "primaryMethod": "좌변을 $a+bi$ 꼴로 정리한 뒤 $3x+2=11$, $x-6=y$를 푼다.",
    "decisiveStep": "$x=3, y=-3$을 구해 $x-y=6$을 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-022",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION"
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
      "중근",
      "판별식"
    ],
    "content": "이차방정식 $x^2-2(k-1)x+k^2-4k+7=0$이 중근을 가질 때, 실수 $k$의 값은? [3.7점]",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "④",
    "solution": "이차방정식이 중근을 가지므로 판별식 $D=0$이다.\n$$\\dfrac{D}{4}=(k-1)^2-(k^2-4k+7)=k^2-2k+1-k^2+4k-7=2k-6=0$$\n따라서 $k=3$이다.",
    "questionPlan": {
      "reason": "이차방정식의 중근 조건 기본 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "짝수 판별식 $D/4=0$으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차항이 소거되는 짝수 판별식 $D/4=0$을 풀어 중근 조건을 구하는 기초 문항이다.",
    "primaryMethod": "$(k-1)^2-(k^2-4k+7)=0$을 정리해 일차방정식을 푼다.",
    "decisiveStep": "$2k-6=0$에서 $k=3$을 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_DOUBLE_ROOT"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-028",
    "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
    "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE"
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
    "content": "두 수 $4-i$, $4+i$를 근으로 하는 이차방정식이 $x^2+ax+b=0$일 때, 두 실수 $a$, $b$에 대하여 $a+b$의 값은? (단, $i=\\sqrt{-1}$) [3.7점]",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "⑤",
    "solution": "근과 계수의 관계에 의해\n$$a=-\\{(4-i)+(4+i)\\}=-8,\\quad b=(4-i)(4+i)=16-i^2=17$$\n이다. 따라서 $a+b=-8+17=9$이다.",
    "questionPlan": {
      "reason": "두 복소수 근과 계수의 관계 기본 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "합과 곱 계산만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "켤레복소수 두 근의 합과 곱을 근과 계수의 관계에 대입해 계수를 구하는 기초 문항이다.",
    "primaryMethod": "$a=-(\\text{두 근의 합})$, $b=(\\text{두 근의 곱})$으로 계산해 합산한다.",
    "decisiveStep": "$a=-8$, $b=17$에서 $a+b=9$를 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-030",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_VIETA_TRANSFORMED_ROOT"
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
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "이차방정식과 이차함수 > 이차함수의 그래프와 x축의 위치 관계",
    "tags": [
      "이차함수",
      "판별식"
    ],
    "content": "이차함수 $y=x^2-8x+k+4$의 그래프가 $x$축과 서로 다른 두 점에서 만나도록 하는 자연수 $k$의 개수는? [3.8점]",
    "choices": [
      "$11$",
      "$12$",
      "$13$",
      "$14$",
      "$15$"
    ],
    "answer": "①",
    "solution": "이차방정식 $x^2-8x+k+4=0$이 서로 다른 두 실근을 가져야 하므로\n$$\\dfrac{D}{4}=(-4)^2-(k+4)=12-k>0 \\implies k<12$$\n이다. 이를 만족하는 자연수 $k$는 $1, 2, \\dots, 11$의 $11$개이다.",
    "questionPlan": {
      "reason": "이차함수와 $x$축 교점 조건 기본 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "판별식 부등식과 자연수 개수로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "포물선과 $x$축의 두 교점 조건을 판별식 $D/4>0$으로 바꾸어 자연수 개수를 세는 기초 문항이다.",
    "primaryMethod": "$16-(k+4)>0$에서 $k<12$를 구해 자연수 개수를 센다.",
    "decisiveStep": "$k<12$인 자연수가 $11$개임을 확인한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-033",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY"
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
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": "H15-SA-02-REMAINDER_FACTOR",
    "category": "나머지정리와 인수분해 > 인수정리를 이용한 인수분해",
    "tags": [
      "인수분해",
      "인수정리"
    ],
    "content": "$x$에 대한 다항식 $2x^4+x^3-8x^2-x+6$의 인수가 아닌 것은? [3.8점]",
    "choices": [
      "$x-1$",
      "$x+1$",
      "$x+2$",
      "$2x-3$",
      "$2x+3$"
    ],
    "answer": "⑤",
    "solution": "$P(x)=2x^4+x^3-8x^2-x+6$이라 하면 $P(1)=2+1-8-1+6=0$, $P(-1)=2-1-8+1+6=0$이므로 $x-1$과 $x+1$을 인수로 갖는다.\n조립제법을 연속 적용하면\n$$P(x)=(x-1)(x+1)(2x^2+x-6)=(x-1)(x+1)(2x-3)(x+2)$$\n이다. 따라서 인수가 아닌 것은 $2x+3$이다.",
    "questionPlan": {
      "reason": "고차다항식의 인수정리·인수분해 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "조립제법과 이차식 인수분해로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사차다항식에서 두 일차 인수를 인수정리로 찾아 조립제법으로 완전 인수분해하는 문항이다.",
    "primaryMethod": "$P(1)=P(-1)=0$으로 $(x-1)(x+1)$을 분리한 뒤 남은 이차식 $2x^2+x-6$을 인수분해한다.",
    "decisiveStep": "$(x-1)(x+1)(2x-3)(x+2)$로 분해해 $2x+3$이 인수가 아님을 확인한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-011",
    "problemTypeKey": null,
    "templateKey": null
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
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "category": "이차방정식과 이차함수 > 이차함수의 최대, 최소",
    "tags": [
      "이차함수",
      "최댓값",
      "최솟값"
    ],
    "content": "$-1\\le x\\le 3$일 때, 이차함수 $y=x^2-4x+7$의 최댓값과 최솟값의 합은? [3.8점]",
    "choices": [
      "$13$",
      "$15$",
      "$17$",
      "$19$",
      "$21$"
    ],
    "answer": "②",
    "solution": "$y=x^2-4x+7=(x-2)^2+3$이고 꼭짓점의 $x$좌표 $2$는 $-1\\le x\\le 3$에 포함된다.\n따라서 $x=2$일 때 최솟값은 $3$, 축에서 가장 먼 $x=-1$일 때 최댓값은 $(-1-2)^2+3=12$이다.\n그러므로 최댓값과 최솟값의 합은 $12+3=15$이다.",
    "questionPlan": {
      "reason": "제한 구간 이차함수의 최대·최소 기본 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "표준형 변형과 양 끝점 비교로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "닫힌구간에 꼭짓점이 포함될 때 최솟값과 양 끝점 중 먼 쪽의 최댓값을 합산하는 기초 문항이다.",
    "primaryMethod": "$(x-2)^2+3$으로 고쳐 $x=2$에서 최솟값 $3$, $x=-1$에서 최댓값 $12$를 구한다.",
    "decisiveStep": "$12+3=15$를 산출한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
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
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H15-SA-04-COMPLEX_OPERATION",
    "category": "복소수와 이차방정식 > 허수단위 i의 거듭제곱",
    "tags": [
      "복소수",
      "거듭제곱",
      "주기성"
    ],
    "content": "복소수 $z=\\dfrac{1+i}{1-i}$에 대하여 $f(n)=z^n$이라 하자. $f(2)+f(3)+f(4)+\\cdots+f(n)=-1$을 만족시키는 $100$ 이하의 자연수 $n$의 개수는? (단, $n\\ge 2$, $i=\\sqrt{-1}$) [3.8점]",
    "choices": [
      "$24$",
      "$25$",
      "$26$",
      "$27$",
      "$28$"
    ],
    "answer": "②",
    "solution": "$z=\\dfrac{(1+i)^2}{(1-i)(1+i)}=\\dfrac{2i}{2}=i$이다.\n$f(2)=i^2=-1$, $f(3)=i^3=-i$, $f(4)=i^4=1$, $f(5)=i^5=i$이고 연속한 $4$개 항의 합은 $-1-i+1+i=0$이다.\n따라서 $S(n)=f(2)+\\cdots+f(n)$의 값은 $n$을 $4$로 나눈 나머지에 따라 다음과 같다.\n· $n=4k-2$ ($k\\ge 1$): $S(n)=-1$\n· $n=4k-1$: $S(n)=-1-i$\n· $n=4k$: $S(n)=-i$\n· $n=4k+1$: $S(n)=0$\n그러므로 $S(n)=-1$인 $n$은 $n=4k-2$ 꼴이며, $2\\le 4k-2\\le 100$에서 $1\\le k\\le 25$이므로 개수는 $25$개이다.",
    "questionPlan": {
      "reason": "복소수 주기성과 누적합 조건을 결합한 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "4주기 합 0 성질과 나머지 분류로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$z=i$임을 먼저 구한 뒤 $f(2)$부터 시작하는 부분합이 $-1$이 되는 $n\\equiv 2\\pmod 4$의 개수를 세는 고난도 문항이다.",
    "primaryMethod": "$z=i$로 정리하고 $4$개 연속항의 합이 $0$임을 이용해 $n\\pmod 4$별로 누적합을 판별한다.",
    "decisiveStep": "$n=4k-2$ ($1\\le k\\le 25$)일 때만 합이 $-1$이 되어 $25$개임을 확인한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-025",
    "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
    "templateKey": "TPL_H1_COMPLEX_I_PERIOD"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 3.9,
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
    "category": "나머지정리와 인수분해 > 나머지정리와 조립제법",
    "tags": [
      "나머지정리",
      "조립제법"
    ],
    "content": "다항식 $P(x)=x^4-4x^2+3x+a$를 $x-2$로 나누었을 때의 몫이 $Q(x)$, 나머지가 $10$이다. $Q(x)$를 $x-a$로 나누었을 때의 나머지는? (단, $a$는 상수이다.) [3.9점]",
    "choices": [
      "$95$",
      "$97$",
      "$99$",
      "$101$",
      "$103$"
    ],
    "answer": "③",
    "solution": "나머지정리에 의해 $P(2)=16-16+6+a=10$이므로 $a=4$이다.\n$P(x)=x^4-4x^2+3x+4$를 조립제법으로 $x-2$로 나누면\n$$x^4-4x^2+3x+4=(x-2)(x^3+2x^2+3)+10$$\n이므로 $Q(x)=x^3+2x^2+3$이다.\n따라서 $Q(x)$를 $x-4$로 나눈 나머지는 $Q(4)=64+32+3=99$이다.",
    "questionPlan": {
      "reason": "나머지정리와 조립제법 연속 적용 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "조립제법으로 몫 $Q(x)$를 구한 뒤 대입해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "나머지정리로 상수 $a$를 정한 다음 조립제법으로 몫 $Q(x)$를 구해 다시 나머지정리를 적용하는 문항이다.",
    "primaryMethod": "$P(2)=10$에서 $a=4$를 구하고 조립제법으로 $Q(x)=x^3+2x^2+3$을 구해 $Q(4)$를 계산한다.",
    "decisiveStep": "$Q(x)=x^3+2x^2+3$을 구해 $Q(4)=99$를 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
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
    "points": 3.9,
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
    "category": "복소수와 이차방정식 > 음수의 제곱근",
    "tags": [
      "음수의 제곱근",
      "절댓값"
    ],
    "content": "$0$이 아닌 세 실수 $x$, $y$, $z$가 $\\sqrt{x}\\sqrt{y}=-\\sqrt{xy}$, $\\dfrac{\\sqrt{z}}{\\sqrt{x}}=-\\sqrt{\\dfrac{z}{x}}$, $x<y$를 만족시킬 때, $|x-y|+|y-z|-\\sqrt{(x+y-z)^2}$을 간단히 하면? [3.9점]",
    "choices": [
      "$-y$",
      "$x$",
      "$-x$",
      "$2z-y$",
      "$y$"
    ],
    "answer": "⑤",
    "solution": "$\\sqrt{x}\\sqrt{y}=-\\sqrt{xy}$이고 세 수가 $0$이 아니므로 $x<0$, $y<0$이다.\n또 $\\dfrac{\\sqrt{z}}{\\sqrt{x}}=-\\sqrt{\\dfrac{z}{x}}$이므로 분자 $z>0$, 분모 $x<0$이다.\n따라서 $x<y<0<z$가 성립하므로 $x-y<0$, $y-z<0$, $x+y-z<0$이다.\n그러므로\n$$|x-y|+|y-z|-\\sqrt{(x+y-z)^2}=-(x-y)-(y-z)-\\{-(x+y-z)\\}=-x+y-y+z+x+y-z=y$$",
    "questionPlan": {
      "reason": "음수의 제곱근 부호 조건과 절댓값 정리 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "부호 판정 후 절댓값 소거로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수의 제곱근 성질로 세 문자의 부호와 대소를 확정한 뒤 세 항의 절댓값을 동시에 풀어내는 문항이다.",
    "primaryMethod": "$x<0, y<0, z>0$을 이끌어낸 뒤 $x-y, y-z, x+y-z$가 모두 음수임을 이용해 절댓값을 벗긴다.",
    "decisiveStep": "$(-x+y)+(-y+z)+(x+y-z)=y$로 정리한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONZERO_REAL",
      "COND_ORDER_RELATION"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-023",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 3.9,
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
    "category": "나머지정리와 인수분해 > 인수분해 공식의 활용",
    "tags": [
      "인수분해",
      "정육면체",
      "부피"
    ],
    "content": "한 변의 길이가 $a+4$인 정육면체 모양의 큐브에서 한 변의 길이가 $a$인 정육면체 모양의 큐브를 제거하였다. 남아 있는 입체도형의 부피가 $k(3a^2+12a+16)$일 때, 상수 $k$의 값은? (단, $a>0$) [3.9점]<br>(그림은 원래의 정육면체와 제거한 정육면체를 차례로 나타낸 것이다.)",
    "choices": [
      "$4$",
      "$8$",
      "$12$",
      "$16$",
      "$20$"
    ],
    "answer": "①",
    "solution": "남아 있는 입체도형의 부피는 $(a+4)^3-a^3$이므로 인수분해 공식 $A^3-B^3=(A-B)(A^2+AB+B^2)$을 적용하면\n$$(a+4)^3-a^3=\\{(a+4)-a\\}\\{(a+4)^2+a(a+4)+a^2\\}=4(3a^2+12a+16)$$\n이다. 따라서 상수 $k$의 값은 $4$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "20_금당고_1학기_중간_고1_유사3_plans/q12-problem.plan.json"
    },
    "solutionPlan": {
      "reason": "세제곱의 차 인수분해 공식만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정육면체 부피의 차를 $A^3-B^3$ 인수분해 공식으로 정리해 인수의 계수를 읽는 도형 연계 문항이다.",
    "primaryMethod": "$(a+4)^3-a^3$을 $A^3-B^3$ 공식으로 인수분해하여 $4(3a^2+12a+16)$을 얻는다.",
    "decisiveStep": "$(a+4)-a=4$에서 $k=4$임을 확인한다.",
    "crossConceptKeys": [
      "CC_GEOM_SOLID"
    ],
    "conditionKeys": [
      "COND_POSITIVE_VAR"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/20_금당고_1학기_중간_고1_유사3/q12-problem.svg",
    "rpmPrimaryRecordId": "H1-RPM-016",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_STANDARD"
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "이차방정식과 이차함수 > 이차함수의 대칭성과 방정식",
    "tags": [
      "이차함수",
      "대칭축",
      "합답형"
    ],
    "content": "이차함수 $f(x)$에 대하여 방정식 $f(x)=0$의 한 실근은 $16$이고 모든 실수 $x$에 대하여 $f(x)\\ge f(4)$이다. 다음 &lt;보기&gt;에서 옳은 것만을 있는 대로 고른 것은? [3.9점]<br><br>&lt;보기&gt;<br>ㄱ. 방정식 $f(x)=0$의 다른 한 실근은 $-8$이다.<br>ㄴ. $f(3)\\lt f(6)\\lt f(0)$<br>ㄷ. $f(0)=k$라 할 때, $x$에 대한 방정식 $f(x)=kx$의 두 근의 합은 $8$이다.",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄷ",
      "ㄱ, ㄴ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "④",
    "solution": "모든 실수 $x$에 대하여 $f(x)\\ge f(4)$이므로 $f(x)$는 아래로 볼록(최고차항 계수 $a>0$)이고 축이 $x=4$이다.\nㄱ. 한 실근이 $16$이므로 축 $x=4$에 대한 대칭에 의해 다른 한 실근은 $4-(16-4)=-8$이다. (참)\nㄴ. 아래로 볼록한 포물선은 축 $x=4$에서 멀수록 함숫값이 크다. $|3-4|=1<|6-4|=2<|0-4|=4$이므로 $f(3)<f(6)<f(0)$이다. (참)\nㄷ. $f(x)=a(x-16)(x+8)=a(x^2-8x-128)$이므로 $k=f(0)=-128a$이다. 방정식 $f(x)=kx$는 $a(x^2-8x-128)=-128ax \\iff x^2+120x-128=0$이므로 두 근의 합은 $-120$이다. (거짓)\n따라서 옳은 것은 ㄱ, ㄴ이다.",
    "questionPlan": {
      "reason": "이차함수의 대칭성과 근의 성질을 판별하는 합답형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "축의 방정식과 거리 비교 및 근과 계수의 관계로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$f(x)\\ge f(4)$로부터 볼록 방향과 축을 동시에 추론하고, 대칭 근·거리별 함숫값·변형 방정식의 근의 합을 판별하는 고난도 합답형이다.",
    "primaryMethod": "$f(x)=a(x-16)(x+8)$ ($a>0$)을 세워 대칭근, 축으로부터의 거리 대소, $f(x)=kx$의 근의 합을 차례로 검증한다.",
    "decisiveStep": "$k=f(0)=-128a$를 대입한 $x^2+120x-128=0$의 두 근의 합이 $-120$임을 확인한다.",
    "crossConceptKeys": [
      "CC_GRAPH_SYMMETRY"
    ],
    "conditionKeys": [
      "COND_GLOBAL_MIN"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-033",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 3.9,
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
      "합성 다항식"
    ],
    "content": "$x$에 대한 삼차다항식 $P(x)=(ax+3)(x^2-x-b)+5$에 대하여 $P(x+1)$을 $x^2-1$로 나누었을 때의 나머지가 $5$일 때, $|8a+b|$의 값은? (단, $a$, $b$는 상수이다.) [3.9점]",
    "choices": [
      "$6$",
      "$8$",
      "$10$",
      "$12$",
      "$14$"
    ],
    "answer": "④",
    "solution": "$P(x+1)=(x^2-1)Q(x)+5$의 양변에 $x=1$과 $x=-1$을 각각 대입하면 $P(2)=5$, $P(0)=5$이다.\n$P(0)=3(-b)+5=5$에서 $b=0$이고,\n$P(2)=(2a+3)(4-2-0)+5=2(2a+3)+5=5$에서 $2a+3=0$, 즉 $a=-\\dfrac{3}{2}$이다.\n따라서 $|8a+b|=\\left|8\\left(-\\dfrac{3}{2}\\right)+0\\right|=12$이다.",
    "questionPlan": {
      "reason": "합성식 나머지정리와 미정계수 결정 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "수치대입 두 번으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$P(x+1)$을 $x^2-1$로 나눈 나머지 조건에서 $P(2)=P(0)=5$를 이끌어내어 계수를 결정하는 문항이다.",
    "primaryMethod": "$x=\\pm 1$을 대입해 $P(2)=5$, $P(0)=5$를 얻고 $P(x)$에 대입해 $a, b$를 연립한다.",
    "decisiveStep": "$P(0)=5 \\implies b=0$, $P(2)=5 \\implies a=-\\frac{3}{2}$을 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-010",
    "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
    "templateKey": null
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.1,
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
    "category": "복소수와 이차방정식 > 이차방정식의 근과 계수의 관계",
    "tags": [
      "근과 계수의 관계",
      "직각삼각형",
      "내접 정사각형"
    ],
    "content": "이차방정식 $x^2-8x+4=0$의 두 실근을 $\\alpha$, $\\beta$ ($\\alpha<\\beta$)라 하자. 그림과 같이 $\\overline{AB}=\\alpha$, $\\overline{BC}=\\beta$인 직각삼각형 $ABC$ ($\\angle B=90^\\circ$)에 내접하는 정사각형의 한 변의 길이와 넓이를 두 근으로 하는 이차방정식이 $8x^2+mx+n=0$일 때, $|m+n|$의 값은? (단, 정사각형의 두 변은 선분 $AB$와 선분 $BC$ 위에 있다.) [4.1점]",
    "choices": [
      "$3$",
      "$5$",
      "$7$",
      "$9$",
      "$11$"
    ],
    "answer": "②",
    "solution": "근과 계수의 관계에 의해 $\\alpha+\\beta=8$, $\\alpha\\beta=4$이다.\n내접하는 정사각형의 한 변의 길이를 $s$라 하면 직각삼각형의 닮음에 의해 $\\dfrac{\\alpha-s}{\\alpha}=\\dfrac{s}{\\beta}$이므로 $\\beta(\\alpha-s)=\\alpha s \\implies s=\\dfrac{\\alpha\\beta}{\\alpha+\\beta}=\\dfrac{4}{8}=\\dfrac{1}{2}$이다.\n정사각형의 넓이는 $s^2=\\dfrac{1}{4}$이므로 두 근은 $\\dfrac{1}{2}$과 $\\dfrac{1}{4}$이다.\n방정식 $8x^2+mx+n=0$에서 근과 계수의 관계에 의해\n$$-\\dfrac{m}{8}=\\dfrac{1}{2}+\\dfrac{1}{4}=\\dfrac{3}{4} \\implies m=-6,\\quad \\dfrac{n}{8}=\\dfrac{1}{2}\\times\\dfrac{1}{4}=\\dfrac{1}{8} \\implies n=1$$\n이다. 따라서 $|m+n|=|-6+1|=5$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "20_금당고_1학기_중간_고1_유사3_plans/q15-problem.plan.json"
    },
    "solutionPlan": {
      "reason": "삼각형 닮음 비례식과 근과 계수의 관계로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직각삼각형 내접 정사각형의 한 변을 닮음으로 $\\frac{\\alpha\\beta}{\\alpha+\\beta}$로 표현해 근과 계수의 관계를 이중 적용하는 고난도 문항이다.",
    "primaryMethod": "닮음 비례식 $\\frac{\\alpha-s}{\\alpha}=\\frac{s}{\\beta}$로 $s=\\frac{\\alpha\\beta}{\\alpha+\\beta}=\\frac{1}{2}$을 구하고 $s, s^2$을 근으로 하는 방정식 계수를 정한다.",
    "decisiveStep": "$s=\\frac{1}{2}, s^2=\\frac{1}{4}$에서 $m=-6, n=1$을 구한다.",
    "crossConceptKeys": [
      "CC_GEOM_SIMILARITY"
    ],
    "conditionKeys": [
      "COND_ORDER_RELATION"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "image": "assets/images/20_금당고_1학기_중간_고1_유사3/q15-problem.svg",
    "rpmPrimaryRecordId": "H1-RPM-030",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_VIETA_TRANSFORMED_ROOT"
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
    "content": "삼차다항식 $f(x)$는 $x^2-16$으로 나누어떨어지고, $f(x^3+1)$을 $x^2-1$로 나누었을 때의 나머지는 $-28x+4$이다. $f(5)$의 값은? [3.5점]",
    "choices": [
      "$72$",
      "$64$",
      "$56$",
      "$48$",
      "$40$"
    ],
    "answer": "①",
    "solution": "$f(x)$가 $x^2-16$으로 나누어떨어지는 삼차다항식이므로 일차식 $ax+b$에 대하여 $f(x)=(x^2-16)(ax+b)$이다.\n$f(x^3+1)=(x^2-1)Q(x)-28x+4$에 $x=1, -1$을 각각 대입하면 $f(2)=-24$, $f(0)=32$이다.\n$f(0)=-16b=32$에서 $b=-2$이고, $f(2)=(4-16)(2a-2)=-24$에서 $2a-2=2$, 즉 $a=2$이다.\n따라서 $f(x)=(x^2-16)(2x-2)$이므로 $f(5)=(25-16)(10-2)=9\\times 8=72$이다.",
    "questionPlan": {
      "reason": "인수정리와 합성식 나머지정리 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "수치대입 후 일차인수 결정으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차 인수를 먼저 고정한 뒤 합성식 나머지정리에서 얻은 두 함숫값으로 남은 일차식을 구하는 문항이다.",
    "primaryMethod": "$f(x)=(x^2-16)(ax+b)$에 $f(0)=32, f(2)=-24$를 대입해 $a=2, b=-2$를 구한다.",
    "decisiveStep": "$f(x)=(x^2-16)(2x-2)$를 결정해 $f(5)=72$를 얻는다.",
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
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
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
    "category": "여러 가지 방정식 > 연립이차방정식",
    "tags": [
      "연립방정식",
      "판별식"
    ],
    "content": "연립방정식 $\\begin{cases}x+y=-4\\\\x^2+y^2=a+3\\end{cases}$의 해가 오직 한 쌍 $x=b$, $y=c$뿐일 때, $a+b+c$의 값은? (단, $a$는 상수이다.) [4.2점]",
    "choices": [
      "$-1$",
      "$0$",
      "$1$",
      "$2$",
      "$3$"
    ],
    "answer": "③",
    "solution": "$y=-4-x$를 두 번째 식에 대입하면\n$$x^2+(-4-x)^2=a+3 \\iff 2x^2+8x+(13-a)=0$$\n해가 오직 한 쌍뿐이므로 이 이차방정식이 중근을 가져야 한다.\n$$\\dfrac{D}{4}=4^2-2(13-a)=0 \\implies 16-26+2a=0 \\implies a=5$$\n이때 방정식은 $2(x+2)^2=0$이므로 $b=-2$, $c=-4-(-2)=-2$이다.\n따라서 $a+b+c=5-2-2=1$이다.",
    "questionPlan": {
      "reason": "연립이차방정식의 중근 조건 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "일차식 소거 후 판별식 $D=0$으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차·이차 연립방정식의 유일해 조건을 대입 소거 후 이차방정식 중근 조건으로 푸는 문항이다.",
    "primaryMethod": "$y=-4-x$를 대입한 $2x^2+8x+(13-a)=0$의 판별식 $D/4=0$으로 $a=5$와 중근을 구한다.",
    "decisiveStep": "$a=5$, $b=c=-2$에서 $a+b+c=1$을 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_UNIQUE_SOLUTION"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-041",
    "problemTypeKey": "PT_H1_SYSTEM_EQUATION",
    "templateKey": "TPL_H1_SYSTEM_DIRECT"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-IDENTITY",
    "conceptClusterKey": "H15-SA-02-IDENTITY",
    "category": "나머지정리와 인수분해 > 항등식",
    "tags": [
      "항등식",
      "수치대입법",
      "계수의 합"
    ],
    "content": "$x$에 대한 등식 $(x^3+x^2-3x)^4=a_0+a_1x+a_2x^2+\\cdots+a_{12}x^{12}$이 모든 실수 $x$에 대하여 성립할 때, $a_5+a_7+a_9+a_{11}$의 값은? (단, $a_0$, $a_1$, $\\cdots$, $a_{12}$는 상수이다.) [5.0점]",
    "choices": [
      "$-42$",
      "$-40$",
      "$-38$",
      "$40$",
      "$42$"
    ],
    "answer": "②",
    "solution": "좌변을 인수분해하면 $(x^3+x^2-3x)^4=x^4(x^2+x-3)^4$이므로 최저차항의 차수가 $4$이다.\n따라서 $a_0=a_1=a_2=a_3=0$이다.\n주어진 항등식에 $x=1$을 대입하면 $(1+1-3)^4=1=a_0+a_1+a_2+\\cdots+a_{12}$이고,\n$x=-1$을 대입하면 $(-1+1+3)^4=81=a_0-a_1+a_2-\\cdots+a_{12}$이다.\n두 식을 변끼리 빼면\n$$1-81=2(a_1+a_3+a_5+a_7+a_9+a_{11})$$\n이고 $a_1=a_3=0$이므로 $a_5+a_7+a_9+a_{11}=-40$이다.",
    "questionPlan": {
      "reason": "항등식 수치대입법과 최저차수 판별 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$x=\\pm 1$ 대입과 최저차수 확인으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "전개식의 최저차수가 $4$임을 간파해 $a_1=a_3=0$을 소거한 뒤 $x=\\pm 1$ 수치대입으로 홀수 차수 계수 합을 구하는 고난도 문항이다.",
    "primaryMethod": "$x^4$ 인수로 $a_1=a_3=0$을 확인하고 $x=1, -1$을 대입한 두 식의 차를 $2$로 나눈다.",
    "decisiveStep": "$(1-81)/2=-40$에서 $a_5+a_7+a_9+a_{11}=-40$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-008",
    "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
    "templateKey": "TPL_H1_IDENTITY_SPECIAL_VALUE"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 5.1,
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
    "content": "한 개당 $1200$원의 이익을 남기고 팔면 하루에 $24$개를 팔 수 있는 머핀이 있다. 한 개당 이익금을 $100$원씩 줄일 때마다 하루 판매량이 $4$개씩 늘어난다고 할 때, 하루의 총 이익금이 최대일 때 하루에 팔리는 머핀의 개수는? [5.1점]",
    "choices": [
      "$28$개",
      "$32$개",
      "$36$개",
      "$40$개",
      "$44$개"
    ],
    "answer": "③",
    "solution": "개당 이익금을 $100x$원 줄였다고 하면($0\\le x<12$) 하루 총 이익금 $y$원은\n$$y=(1200-100x)(24+4x)=400(12-x)(6+x)=-400(x^2-6x-72)=-400(x-3)^2+32400$$\n이다. 따라서 $x=3$일 때 하루 총 이익금이 최대가 되고, 이때 하루에 팔리는 머핀의 개수는 $24+4\\times 3=36$개이다.",
    "questionPlan": {
      "reason": "이차함수의 최댓값을 활용한 실생활 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "이차함수 식 세우기 및 꼭짓점 찾기로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "가격 인하 횟수 $x$로 총 이익금을 이차함수로 세워 최댓값이 되는 $x$에서의 판매량을 구하는 활용 문항이다.",
    "primaryMethod": "$y=(1200-100x)(24+4x)$의 대칭축 $x=3$을 구해 $24+4x$에 대입한다.",
    "decisiveStep": "$x=3$일 때 최대이며 판매량은 $24+12=36$개임을 확인한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_MAXIMIZE"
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
    "points": 4.9,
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
      "이차식 작성"
    ],
    "content": "이차방정식 $x^2-4x+2=0$의 두 근을 $\\alpha$, $\\beta$라 할 때, 다음 조건을 만족시키는 이차식 $f(x)$에 대하여 방정식 $f(x)=0$의 두 근을 $p$, $q$라 하자. $p+q$의 값은? [4.9점]<br><br>(가) $f(\\beta)=\\alpha$<br>(나) $f(\\alpha)=\\beta$<br>(다) $f(0)=2$",
    "choices": [
      "$3$",
      "$\\dfrac{7}{2}$",
      "$4$",
      "$\\dfrac{9}{2}$",
      "$5$"
    ],
    "answer": "①",
    "solution": "$x^2-4x+2=0$의 두 근이 $\\alpha, \\beta$이므로 근과 계수의 관계에 의해 $\\alpha+\\beta=4$, $\\alpha\\beta=2$이다.\n조건 (가), (나)에서 $\\alpha=4-\\beta$, $\\beta=4-\\alpha$이므로 $f(\\beta)=4-\\beta$, $f(\\alpha)=4-\\alpha$이다.\n즉 $f(x)-(4-x)=0$의 두 근이 $\\alpha, \\beta$이므로 상수 $a$에 대하여\n$$f(x)-(4-x)=a(x^2-4x+2) \\implies f(x)=a(x^2-4x+2)+4-x$$\n이다. 조건 (다)에서 $f(0)=2a+4=2$이므로 $a=-1$이다.\n따라서 $f(x)=-(x^2-4x+2)+4-x=-x^2+3x+2$이고, $f(x)=0$의 두 근의 합 $p+q=3$이다.",
    "questionPlan": {
      "reason": "근과 계수의 관계와 인수정리를 이용한 다항식 결정 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "한 문자로 통일한 항등식 구성으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$f(\\beta)=\\alpha$를 두 근의 합 $\\alpha+\\beta=4$로 변형해 $f(x)+x-4=a(x^2-4x+2)$를 세우는 문항이다.",
    "primaryMethod": "$\\alpha+\\beta=4$로 $f(x)-(4-x)=a(x^2-4x+2)$를 작성한 뒤 $f(0)=2$로 $a=-1$을 구한다.",
    "decisiveStep": "$f(x)=-x^2+3x+2$를 구해 두 근의 합 $p+q=3$을 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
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
    "points": 10.0,
    "questionType": "서술형",
    "layoutTag": "default",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-03",
    "subUnitKey": "H15-SA-03-FACTORIZATION",
    "conceptClusterKey": "H15-SA-03-FACTORIZATION",
    "category": "나머지정리와 인수분해 > 인수정리와 인수분해",
    "tags": [
      "인수정리",
      "사차식",
      "소수와 합성수"
    ],
    "content": "최고차항의 계수가 $1$인 사차식 $f(x)$가 $f(2)=f(-2)=36$, $f(4)=f(-4)=36$을 만족시킨다. 다음 물음에 답하시오. [총 10점]<br><br>(1) $f(x)$를 구하시오. [5점]<br>(2) $k\\neq \\pm 3$인 정수 $k$에 대하여 $f(k)$가 소수가 아님을 설명하시오. [5점]",
    "choices": [],
    "answer": "(1) $f(x)=x^4-20x^2+100$; (2) $f(k)=(k^2-10)^2$이고 $k\\neq\\pm 3$인 정수에 대해 $|k^2-10|\\ge 2$인 정수의 제곱이므로 소수가 아니다.",
    "solution": "(1) $f(2)=f(-2)=f(4)=f(-4)=36$이므로 사차식 $f(x)-36$은 $x-2$, $x+2$, $x-4$, $x+4$를 모두 인수로 갖는다.\n최고차항의 계수가 $1$이므로\n$$f(x)-36=(x^2-4)(x^2-16)=x^4-20x^2+64$$\n따라서 $f(x)=x^4-20x^2+100$이다.\n(2) $f(x)=(x^2-10)^2$이므로 임의의 정수 $k$에 대하여 $f(k)=(k^2-10)^2$이다.\n이때 $k^2-10$은 정수이고, $|k^2-10|=1$이 되는 경우는 $k^2=9$($k=\\pm 3$) 또는 $k^2=11$(정수해 없음)뿐이다.\n또한 $k^2-10=0$이 되는 정수 $k$도 존재하지 않는다.\n따라서 $k\\neq\\pm 3$인 모든 정수 $k$에 대하여 $|k^2-10|\\ge 2$이므로, $f(k)=(k^2-10)^2$은 $2$ 이상의 정수의 제곱인 합성수여서 소수가 아니다.",
    "questionPlan": {
      "reason": "사차식 결정과 제곱수 성질 증명 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "인수정리와 완전제곱식 인수분해 서술로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "동일 함숫값 조건으로 사차식을 세운 뒤 $(x^2-10)^2$으로 인수분해해 소수가 아님을 정수의 제곱 성질로 증명하는 서술형이다.",
    "primaryMethod": "$f(x)-36=(x^2-4)(x^2-16)$을 전개한 $x^4-20x^2+100=(x^2-10)^2$에서 $|k^2-10|\\ge 2$임을 논증한다.",
    "decisiveStep": "$f(k)=(k^2-10)^2$이 $k\\neq\\pm 3$에서 $2$ 이상 정수의 제곱임을 보인다.",
    "crossConceptKeys": [
      "CC_NUMBER_THEORY"
    ],
    "conditionKeys": [
      "COND_INTEGER_VAR",
      "COND_EQUAL_VALUES"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-014",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_STANDARD"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 10.0,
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
      "이차함수",
      "대칭축",
      "부정방정식"
    ],
    "content": "이차함수 $f(x)=x^2-2ax-b^2+4b+8$이 $f(0)=f(6)$을 만족시키고, 이 이차함수의 그래프가 직선 $y=cx+12$와 한 점에서 만날 때, 세 실수 $a$, $b$, $c$에 대하여 $abc$의 값을 구하고 그 과정을 서술하시오. [10점]",
    "choices": [],
    "answer": "$-36$",
    "solution": "$f(0)=f(6)$이므로 이차함수 $y=f(x)$의 그래프의 대칭축은 $x=\\dfrac{0+6}{2}=3$이다.\n$f(x)=(x-a)^2-a^2-b^2+4b+8$에서 축의 방정식은 $x=a$이므로 $a=3$이다.\n따라서 $f(x)=x^2-6x-b^2+4b+8$이고, 이 그래프가 직선 $y=cx+12$와 한 점에서 만나므로 방정식\n$$x^2-6x-b^2+4b+8=cx+12 \\iff x^2-(c+6)x-(b^2-4b+4)=0$$\n즉 $x^2-(c+6)x-(b-2)^2=0$이 중근을 가져야 한다.\n판별식 $D=(c+6)^2+4(b-2)^2=0$에서 $b, c$는 실수이므로\n$$c+6=0,\\quad b-2=0 \\implies b=2,\\quad c=-6$$\n이다. 따라서 $abc=3\\times 2\\times(-6)=-36$이다.",
    "questionPlan": {
      "reason": "이차함수 대칭성과 접선 판별식 부정방정식 결합 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "축 결정과 실수 제곱합 $=0$ 부정방정식으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "함숫값 대칭으로 축 $a=3$을 먼저 정하고, 접선 판별식이 두 실수 제곱의 합이 됨을 이용해 $b, c$를 동시에 확정하는 서술형이다.",
    "primaryMethod": "$f(0)=f(6)$에서 $a=3$을 얻고, $f(x)=cx+12$의 판별식 $(c+6)^2+4(b-2)^2=0$을 풀어 $b=2, c=-6$을 구한다.",
    "decisiveStep": "판별식이 $(c+6)^2+4(b-2)^2=0$으로 정리되어 실수 조건으로 $b=2, c=-6$이 결정된다.",
    "crossConceptKeys": [
      "CC_REAL_SQUARE_SUM"
    ],
    "conditionKeys": [
      "COND_TANGENT",
      "COND_REAL_NUMBERS"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-036",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY"
  }
];
