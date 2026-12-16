window.examTitle = "25_순천여고_1학기_중간_고1_유사3";
window.examDisplayTitle = "2025 순천여고 1학기 중간고사 고1 수학 유사3";
window.examMeta = {
  "stem": "25_순천여고_1학기_중간_고1_유사3",
  "sourceArchiveFile": "original/high/h1/1mid/25_순천여고_1학기_중간_고1_기출.js",
  "examFolder": "1mid",
  "grade": "고1",
  "curriculum": "2022",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 3,
  "questionCount": 21,
  "totalScore": 100.0,
  "ans_seq": [
    3,
    4,
    5,
    1,
    5,
    4,
    3,
    1,
    2,
    1,
    4,
    4,
    5,
    2,
    1,
    5,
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
    "category": "항등식과 미정계수",
    "tags": [
      "항등식",
      "계수비교법"
    ],
    "content": "등식 $(2a-1)x^2+(b+3)x+c-2=3x^2-2x+5$가 $x$에 대한 항등식이 되도록 하는 상수 $a, b, c$에 대하여 $a+b+c$의 값은? [4.0점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "③",
    "solution": "주어진 등식이 $x$에 대한 항등식이므로 양변의 동류항의 계수와 상수항이 각각 같다.\n$2a-1=3 \\implies a=2$\n$b+3=-2 \\implies b=-5$\n$c-2=5 \\implies c=7$\n따라서 $a+b+c=2+(-5)+7=4$이다.",
    "questionPlan": {
      "reason": "이차항, 일차항, 상수항의 계수비교로 a, b, c를 구하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "양변 계수비교로 a=2, b=-5, c=7을 구해 합 4를 계산하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차항까지 확장된 항등식에서 세 상수 $a, b, c$의 합 $4$를 구하게 했다.",
    "primaryMethod": "항등식의 양변에서 $x^2$, $x$의 계수와 상수항을 각각 비교한다.",
    "decisiveStep": "$a=2, b=-5, c=7$을 구해 $a+b+c=4$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-140",
    "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
    "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE"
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
    "standardUnitKey": "H22-C-03",
    "subUnitKey": "H22-C-03-FACTORIZATION",
    "conceptClusterKey": "H22-C-03-FACTORIZATION",
    "category": "다항식의 인수분해",
    "tags": [
      "인수분해",
      "곱셈공식"
    ],
    "content": "다항식 $64x^3-48x^2+12x-1$을 인수분해하면 $(ax+b)^3$일 때, 상수 $a, b$에 대하여 $a^2+b^2$의 값은? [4.0점]",
    "choices": [
      "$10$",
      "$13$",
      "$15$",
      "$17$",
      "$20$"
    ],
    "answer": "④",
    "solution": "$64x^3-48x^2+12x-1=(4x)^3-3\\cdot(4x)^2\\cdot 1+3\\cdot(4x)\\cdot 1^2-1^3=(4x-1)^3$이다.\n따라서 $a=4, b=-1$이므로\n$$a^2+b^2=4^2+(-1)^2=16+1=17$$",
    "questionPlan": {
      "reason": "삼차완전세제곱식 64x^3-48x^2+12x-1을 인수분해하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "곱셈공식으로 (4x-1)^3을 구하고 a^2+b^2=17을 계산하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "계수를 $64, -48, 12, -1$로 바꾸어 $(4x-1)^3$에서 $a^2+b^2=17$을 구하게 했다.",
    "primaryMethod": "세제곱 공식을 적용해 $64x^3-48x^2+12x-1=(4x-1)^3$으로 인수분해한다.",
    "decisiveStep": "$a=4, b=-1$을 대입해 $a^2+b^2=17$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-147",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_STANDARD"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 4.1,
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
      "계수"
    ],
    "content": "세 다항식 $A=2x^2-3xy+y^2$, $B=x^2+2xy-3y^2$, $C=3x^2-xy+2y^2$에 대하여 $A+2B-C$를 계산한 식에서 $x^2$의 계수와 $y^2$의 계수의 합은? [4.1점]",
    "choices": [
      "$-10$",
      "$-9$",
      "$-8$",
      "$-7$",
      "$-6$"
    ],
    "answer": "⑤",
    "solution": "주어진 다항식을 대입하여 정리하면\n$$A+2B-C=(2x^2-3xy+y^2)+2(x^2+2xy-3y^2)-(3x^2-xy+2y^2)$$\n$$=(2+2-3)x^2+(-3+4+1)xy+(1-6-2)y^2=x^2+2xy-7y^2$$\n따라서 $x^2$의 계수는 $1$, $y^2$의 계수는 $-7$이므로 구하는 합은 $1+(-7)=-6$이다.",
    "questionPlan": {
      "reason": "세 이차다항식의 일차결합 A+2B-C를 정리하여 두 계수의 합을 구하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "동류항을 정리해 x^2+2xy-7y^2을 얻고 1+(-7)=-6을 계산하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차결합 $A+2B-C$에서 $x^2$과 $y^2$의 계수 합 $-6$을 구하게 했다.",
    "primaryMethod": "$A+2B-C$를 동류항끼리 모아서 전개·정리한다.",
    "decisiveStep": "$x^2$의 계수 $1$과 $y^2$의 계수 $-7$을 더해 $-6$을 얻는다.",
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
    "points": 4.2,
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
      "미정계수"
    ],
    "content": "다항식 $P(x)=x^7-5x^4+ax+3$을 $x+1$로 나누었을 때의 나머지가 $5$일 때, $P(x)$를 $x-1$로 나누었을 때의 나머지는? (단, $a$는 상수) [4.2점]",
    "choices": [
      "$-9$",
      "$-7$",
      "$-5$",
      "$-3$",
      "$-1$"
    ],
    "answer": "①",
    "solution": "나머지정리에 의하여 $P(-1)=5$이므로\n$$(-1)^7-5(-1)^4+a(-1)+3=-1-5-a+3=-3-a=5 \\implies a=-8$$\n따라서 $P(x)=x^7-5x^4-8x+3$을 $x-1$로 나누었을 때의 나머지는\n$$P(1)=1^7-5\\cdot 1^4-8\\cdot 1+3=1-5-8+3=-9$$",
    "questionPlan": {
      "reason": "나머지정리 P(-1)=5로 a를 정하고 P(1)을 구하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "P(-1)=-3-a=5에서 a=-8을 구하고 P(1)=-9를 계산하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "차수를 $7$차로 바꾸고 $P(-1)=5$에서 $a=-8$, $P(1)=-9$를 연쇄적으로 구하게 했다.",
    "primaryMethod": "$P(-1)=5$를 이용해 미정계수 $a=-8$을 구한다.",
    "decisiveStep": "$P(1)=1-5-8+3=-9$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-142",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 4.3,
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
      "이차함수",
      "최댓값과 최솟값"
    ],
    "content": "$1 \\le x \\le 4$에서 이차함수 $y=-2x^2+8x+k$의 최댓값과 최솟값의 합이 $12$일 때, 상수 $k$의 값은? [4.3점]",
    "choices": [
      "$-2$",
      "$-1$",
      "$0$",
      "$1$",
      "$2$"
    ],
    "answer": "⑤",
    "solution": "$y=-2x^2+8x+k=-2(x-2)^2+k+8$이다.\n$1 \\le x \\le 4$에서 꼭짓점의 $x$좌표 $2$가 구간에 포함되고 위로 볼록하므로\n$x=2$일 때 최댓값은 $k+8$,\n꼭짓점에서 가장 먼 $x=4$일 때 최솟값은 $-2(4-2)^2+k+8=k$이다.\n최댓값과 최솟값의 합이 $12$이므로\n$$(k+8)+k=2k+8=12 \\implies 2k=4 \\implies k=2$$",
    "questionPlan": {
      "reason": "제한 범위 [1,4]에서 이차함수의 최댓값과 최솟값 합으로 k를 구하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "표준형 y=-2(x-2)^2+k+8에서 최대 k+8, 최소 k를 구해 k=2를 얻는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "미정 상수 $k$가 포함된 이차함수의 최대·최소 합 조건 $2k+8=12$에서 $k=2$를 역산하게 했다.",
    "primaryMethod": "표준형 $-2(x-2)^2+k+8$로 고쳐 $1\\le x\\le 4$에서의 최댓값과 최솟값을 $k$로 나타낸다.",
    "decisiveStep": "$(k+8)+k=12$를 풀어 $k=2$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-170",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 4.3,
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
      "몫과 나머지"
    ],
    "content": "다음은 다항식 $6x^2-7x+5$를 $2x-1$로 나누는 과정을 나타낸 것이다. 이때 상수 $a, b, c$에 대하여 $a+b+c$의 값은? [4.3점]<br><div class=\"question-table-wrap\"><table class=\"question-table\"><tr><td></td><td>$ax+b$</td></tr><tr><td>$2x-1)$</td><td>$6x^2-7x+5$</td></tr><tr><td></td><td>$6x^2-3x$</td></tr><tr><td></td><td>$-4x+5$</td></tr><tr><td></td><td>$-4x+2$</td></tr><tr><td></td><td>$c$</td></tr></table></div>",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "④",
    "solution": "나눗셈의 첫 단계에서 $2x \\cdot ax = 6x^2$이므로 $a=3$이다.\n둘째 단계에서 $2x \\cdot b = -4x$이므로 $b=-2$이다.\n마지막으로 $(-4x+5)-(-4x+2)=3$이므로 나머지 $c=3$이다.\n따라서 $a+b+c=3+(-2)+3=4$이다.",
    "questionPlan": {
      "reason": "다항식의 세로 나눗셈 표에서 몫과 나머지의 미정계수를 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "세로 나눗셈의 각 단계 계수 비교로 a=3, b=-2, c=3을 구해 합 4를 얻는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차항 계수가 $2$인 $2x-1$로 나누는 표를 제시해 $a=3, b=-2, c=3$에서 $4$를 구하게 했다.",
    "primaryMethod": "나눗셈의 각 단계에서 최고차항의 계수를 비교해 $a=3, b=-2$를 구한다.",
    "decisiveStep": "나머지 $c=5-2=3$을 구해 $a+b+c=4$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-138",
    "problemTypeKey": "PT_H1_POLY_DIVISION",
    "templateKey": "TPL_H1_POLY_DIVISION_EXECUTION"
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
    "standardUnitKey": "H22-C-02",
    "subUnitKey": "H22-C-02-CORE",
    "conceptClusterKey": "H22-C-02-CORE",
    "category": "이차식으로 나눈 나머지",
    "tags": [
      "나머지정리",
      "연립일차방정식"
    ],
    "content": "다항식 $P(x)$를 $x-2$로 나누었을 때의 나머지는 $9$, $x+1$로 나누었을 때의 나머지는 $-3$이다. $P(x)$를 $x^2-x-2$로 나누었을 때의 나머지를 $R(x)$라 할 때, $R(5)$의 값은? [4.4점]",
    "choices": [
      "$17$",
      "$19$",
      "$21$",
      "$23$",
      "$25$"
    ],
    "answer": "③",
    "solution": "$P(x)$를 $x^2-x-2=(x-2)(x+1)$로 나누었을 때의 몫을 $Q(x)$, 나머지를 $R(x)=ax+b$ ($a, b$는 상수)라 하면\n$$P(x)=(x-2)(x+1)Q(x)+ax+b$$\n나머지정리에 의하여 $P(2)=9$, $P(-1)=-3$이므로\n$2a+b=9$, $-a+b=-3$\n두 식을 연립하여 풀면 $3a=12 \\implies a=4$, $b=1$이다.\n따라서 $R(x)=4x+1$이므로 $R(5)=4\\cdot 5+1=21$이다.",
    "questionPlan": {
      "reason": "두 일차식 나머지를 이용해 이차식 x^2-x-2로 나눈 나머지 R(x)를 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "R(x)=ax+b에 x=2, -1을 대입해 R(x)=4x+1을 구하고 R(5)=21을 계산하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "나누는 이차식을 $x^2-x-2$로 설정해 $R(x)=4x+1$과 $R(5)=21$을 구하게 했다.",
    "primaryMethod": "$P(x)=(x-2)(x+1)Q(x)+ax+b$로 두고 $P(2)=9, P(-1)=-3$을 대입한다.",
    "decisiveStep": "연립방정식에서 $a=4, b=1$을 얻어 $R(5)=21$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-143",
    "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
    "templateKey": null
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4.4,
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
      "세제곱의 차"
    ],
    "content": "실수 $x, y$에 대하여 $x-y=4$, $x^2+y^2=20$일 때, $x^3-y^3$의 값은? [4.4점]",
    "choices": [
      "$88$",
      "$92$",
      "$96$",
      "$100$",
      "$104$"
    ],
    "answer": "①",
    "solution": "$(x-y)^2=x^2+y^2-2xy$이므로\n$4^2=20-2xy \\implies 2xy=4 \\implies xy=2$\n따라서 곱셈 공식의 변형에 의하여\n$$x^3-y^3=(x-y)^3+3xy(x-y)=4^3+3\\cdot 2\\cdot 4=64+24=88$$",
    "questionPlan": {
      "reason": "x-y와 x^2+y^2이 주어졌을 때 xy를 거쳐 x^3-y^3을 구하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "xy=2를 구한 뒤 (x-y)^3+3xy(x-y)=88을 계산하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "차 조건 $x-y=4$에서 $xy=2$를 거쳐 세제곱의 차 $x^3-y^3=88$을 구하게 했다.",
    "primaryMethod": "$(x-y)^2=x^2+y^2-2xy$에서 $xy=2$를 구한다.",
    "decisiveStep": "$x^3-y^3=(x-y)^3+3xy(x-y)=88$을 계산한다.",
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
    "standardUnitKey": "H22-C-09",
    "subUnitKey": "H22-C-09-MATRIX_BASIC",
    "conceptClusterKey": "H22-C-09-MATRIX_BASIC",
    "category": "행렬의 성분",
    "tags": [
      "행렬",
      "행렬의 성분"
    ],
    "content": "이차 정사각행렬 $A$의 $(i, j)$ 성분 $a_{ij}$가<br>$$a_{ij}=\\begin{cases} i^2+j & (i=j) \\\\ 2i-j & (i\\neq j) \\end{cases}$$<br>일 때, &lt;보기&gt;에서 옳은 것만을 있는 대로 고른 것은? [4.5점]<br>&lt;보기&gt;<br>ㄱ. 제$1$행의 모든 성분의 합은 $2$이다.<br>ㄴ. 제$2$열의 모든 성분의 합은 $5$이다.<br>ㄷ. $a_{11}+a_{21}=a_{22}-1$이다.",
    "choices": [
      "ㄱ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "②",
    "solution": "주어진 규칙에 따라 행렬 $A$의 각 성분을 구하면\n$a_{11}=1^2+1=2$, $a_{12}=2\\cdot 1-2=0$,\n$a_{21}=2\\cdot 2-1=3$, $a_{22}=2^2+2=6$\n이므로 $A=\\begin{pmatrix} 2 & 0 \\\\ 3 & 6 \\end{pmatrix}$이다.\nㄱ. 제$1$행의 모든 성분의 합은 $a_{11}+a_{12}=2+0=2$이므로 옳다.\nㄴ. 제$2$열의 모든 성분의 합은 $a_{12}+a_{22}=0+6=6\\neq 5$이므로 거짓이다.\nㄷ. $a_{11}+a_{21}=2+3=5$이고 $a_{22}-1=6-1=5$이므로 $a_{11}+a_{21}=a_{22}-1$은 옳다.\n따라서 옳은 것은 ㄱ, ㄷ이다.",
    "questionPlan": {
      "reason": "행렬 성분의 조건부 정의로부터 2x2 행렬을 구하고 보기 명제의 참 거짓을 판별하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "각 성분 a11=2, a12=0, a21=3, a22=6을 구해 ㄱ, ㄴ, ㄷ을 판정하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "행렬 성분 정의를 $i^2+j$, $2i-j$로 새롭게 설정해 ㄱ, ㄷ이 참이 되도록 구성했다.",
    "primaryMethod": "규칙에 따라 $a_{11}=2, a_{12}=0, a_{21}=3, a_{22}=6$을 구해 행렬 $A$를 완성한다.",
    "decisiveStep": "ㄱ($2$), ㄴ($6\\neq 5$), ㄷ($5=5$)을 차례로 확인해 ㄱ, ㄷ을 고른다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-198",
    "problemTypeKey": "PT_H1_MATRIX_BASIC_OPERATION",
    "templateKey": "TPL_H1_MATRIX_BASIC_DIRECT"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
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
    "category": "이차방정식의 판별식",
    "tags": [
      "이차방정식",
      "판별식",
      "허근"
    ],
    "content": "이차방정식 $x^2-2(k-2)x+k^2-7k+19=0$이 허근을 갖도록 하는 자연수 $k$의 개수는? [4.5점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "①",
    "solution": "이차방정식 $x^2-2(k-2)x+k^2-7k+19=0$이 허근을 가지므로 판별식을 $D$라 할 때\n$$\\dfrac{D}{4}=(k-2)^2-(k^2-7k+19)<0$$\n$$k^2-4k+4-k^2+7k-19=3k-15<0 \\implies k<5$$\n따라서 조건을 만족시키는 자연수 $k$는 $1, 2, 3, 4$의 $4$개이다.",
    "questionPlan": {
      "reason": "이차방정식이 허근을 가질 조건 D/4<0을 만족하는 자연수 k의 개수를 구하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "D/4=3k-15<0에서 k<5를 얻어 자연수 4개를 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "허근 조건 $D/4<0$으로 전환해 $k<5$인 자연수 $4$개를 찾게 했다.",
    "primaryMethod": "짝수 판별식 $\\dfrac{D}{4}=(k-2)^2-(k^2-7k+19)<0$을 세운다.",
    "decisiveStep": "$3k-15<0$에서 $k<5$인 자연수 $1, 2, 3, 4$의 개수 $4$를 구한다.",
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
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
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
    "category": "허수단위의 거듭제곱",
    "tags": [
      "복소수",
      "허수단위 i의 거듭제곱"
    ],
    "content": "실수 $a, b$에 대하여 등식 $\\dfrac{1}{i}+\\dfrac{2}{i^2}+\\dfrac{3}{i^3}+\\dfrac{4}{i^4}+\\dfrac{5}{i^5}+\\dfrac{6}{i^6}=a+bi$가 성립할 때, $a-b$의 값은? (단, $i=\\sqrt{-1}$) [4.5점]",
    "choices": [
      "$-7$",
      "$-5$",
      "$-3$",
      "$-1$",
      "$1$"
    ],
    "answer": "④",
    "solution": "$\\dfrac{1}{i}=-i$, $\\dfrac{1}{i^2}=-1$, $\\dfrac{1}{i^3}=i$, $\\dfrac{1}{i^4}=1$이고 주기가 $4$이므로\n$$\\dfrac{1}{i}+\\dfrac{2}{i^2}+\\dfrac{3}{i^3}+\\dfrac{4}{i^4}+\\dfrac{5}{i^5}+\\dfrac{6}{i^6}=-i-2+3i+4-5i-6=-4-3i$$\n따라서 $a=-4, b=-3$이므로 $a-b=(-4)-(-3)=-1$이다.",
    "questionPlan": {
      "reason": "1/i의 거듭제곱 6개 항의 합을 정리하여 a+bi 꼴로 나타내는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "각 항을 -i, -2, 3i, 4, -5i, -6으로 고쳐 -4-3i를 얻고 a-b=-1을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$6$개 항으로 확장하고 $a-b=-1$을 구하게 해 주기성 계산을 점검했다.",
    "primaryMethod": "$\\dfrac{1}{i}=-i, \\dfrac{1}{i^2}=-1, \\dfrac{1}{i^3}=i, \\dfrac{1}{i^4}=1$의 주기 $4$를 적용한다.",
    "decisiveStep": "실수부분 $a=-4$와 허수부분 $b=-3$을 구해 $a-b=-1$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_NUMBER"
    ],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-158",
    "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
    "templateKey": "TPL_H1_COMPLEX_I_PERIOD"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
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
    "category": "켤레복소수의 성질",
    "tags": [
      "복소수",
      "켤레복소수"
    ],
    "content": "복소수 $z=\\dfrac{3+i}{1-i}$에 대하여 $z^2+\\overline{z}^2$의 값은? (단, $\\overline{z}$는 $z$의 켤레복소수이고, $i=\\sqrt{-1}$이다.) [4.5점]",
    "choices": [
      "$-12$",
      "$-10$",
      "$-8$",
      "$-6$",
      "$-4$"
    ],
    "answer": "④",
    "solution": "분모의 실수화를 이용하면\n$$z=\\dfrac{(3+i)(1+i)}{(1-i)(1+i)}=\\dfrac{3+4i+i^2}{1-i^2}=\\dfrac{2+4i}{2}=1+2i$$\n따라서 $\\overline{z}=1-2i$이므로 $z+\\overline{z}=2$, $z\\overline{z}=1^2+2^2=5$이다.\n그러므로\n$$z^2+\\overline{z}^2=(z+\\overline{z})^2-2z\\overline{z}=2^2-2\\cdot 5=4-10=-6$$",
    "questionPlan": {
      "reason": "분수 꼴 복소수 z를 정리한 뒤 z^2+z바^2의 값을 구하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "z=1+2i를 구하고 z+z바=2, z*z바=5를 이용해 z^2+z바^2=-6을 계산하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "구하는 식을 $z^2+\\overline{z}^2$으로 변형해 합 $2$와 곱 $5$로부터 $-6$을 구하게 했다.",
    "primaryMethod": "분자·분모에 $1+i$를 곱해 $z=1+2i$로 정리한다.",
    "decisiveStep": "$z+\\overline{z}=2$, $z\\overline{z}=5$를 대입해 $(z+\\overline{z})^2-2z\\overline{z}=-6$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-157",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "templateKey": "TPL_H1_COMPLEX_CONJUGATE_NORM"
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
    "standardUnitKey": "H22-C-01",
    "subUnitKey": "H22-C-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H22-C-01-POLYNOMIAL_BASIC",
    "category": "다항식의 전개",
    "tags": [
      "다항식의 전개",
      "치환"
    ],
    "content": "다항식 $(x-4)(x-1)(x+2)(x+5)$를 전개한 식에서 $x^3$의 계수를 $a$, $x^2$의 계수를 $b$라 할 때, $a+b$의 값은? [4.6점]",
    "choices": [
      "$-27$",
      "$-25$",
      "$-23$",
      "$-21$",
      "$-19$"
    ],
    "answer": "⑤",
    "solution": "상수항의 합이 같도록 두 식씩 짝지어 전개하면\n$$(x-4)(x+5)(x-1)(x+2)=(x^2+x-20)(x^2+x-2)$$\n$t=x^2+x$라 하면\n$$(t-20)(t-2)=t^2-22t+40=(x^2+x)^2-22(x^2+x)+40$$\n$$=x^4+2x^3+x^2-22x^2-22x+40=x^4+2x^3-21x^2-22x+40$$\n따라서 $a=2, b=-21$이므로 $a+b=2+(-21)=-19$이다.",
    "questionPlan": {
      "reason": "네 일차식의 곱을 공통부분 x^2+x가 생기도록 짝지어 전개하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "t=x^2+x 치환 전개로 2x^3-21x^2 항을 구해 a+b=-19를 계산하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수항의 합이 $1$로 같은 두 쌍을 묶어 $x^3$, $x^2$ 계수의 합 $-19$를 구하게 했다.",
    "primaryMethod": "$(x-4)(x+5)$와 $(x-1)(x+2)$를 짝지어 공통부분 $x^2+x$를 만든다.",
    "decisiveStep": "치환 전개로 $x^3$ 계수 $2$, $x^2$ 계수 $-21$을 구해 합 $-19$를 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-137",
    "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
    "templateKey": "TPL_H1_POLY_OPERATION_DIRECT"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.6,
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
    "content": "이차방정식 $x^2-4x+1=0$의 두 근을 $\\alpha, \\beta$라 할 때, $\\dfrac{\\alpha+2}{3}, \\dfrac{\\beta+2}{3}$을 두 근으로 하는 이차방정식 $x^2+ax+b=0$에 대하여 $a+b$의 값은? (단, $a, b$는 상수) [4.6점]",
    "choices": [
      "$-\\dfrac{13}{9}$",
      "$-\\dfrac{11}{9}$",
      "$-1$",
      "$-\\dfrac{7}{9}$",
      "$-\\dfrac{5}{9}$"
    ],
    "answer": "②",
    "solution": "이차방정식 $x^2-4x+1=0$에서 근과 계수의 관계에 의하여 $\\alpha+\\beta=4$, $\\alpha\\beta=1$이다.\n새로운 두 근의 합과 곱을 구하면\n$$\\dfrac{\\alpha+2}{3}+\\dfrac{\\beta+2}{3}=\\dfrac{(\\alpha+\\beta)+4}{3}=\\dfrac{4+4}{3}=\\dfrac{8}{3}$$\n$$\\dfrac{\\alpha+2}{3}\\cdot\\dfrac{\\beta+2}{3}=\\dfrac{\\alpha\\beta+2(\\alpha+\\beta)+4}{9}=\\dfrac{1+8+4}{9}=\\dfrac{13}{9}$$\n따라서 $a=-\\dfrac{8}{3}$, $b=\\dfrac{13}{9}$이므로\n$$a+b=-\\dfrac{24}{9}+\\dfrac{13}{9}=-\\dfrac{11}{9}$$",
    "questionPlan": {
      "reason": "근과 계수의 관계를 이용해 선형 변환된 두 근을 갖는 이차방정식을 구하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "새 두 근의 합 8/3, 곱 13/9에서 a=-8/3, b=13/9를 구해 합 -11/9를 얻는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근 변환을 $\\frac{\\alpha+2}{3}$ 형태로 바꾸어 유리수 계수 합 $-\\frac{11}{9}$를 계산하게 했다.",
    "primaryMethod": "$\\alpha+\\beta=4, \\alpha\\beta=1$로부터 $\\dfrac{\\alpha+2}{3}, \\dfrac{\\beta+2}{3}$의 합과 곱을 구한다.",
    "decisiveStep": "$a=-\\dfrac{8}{3}, b=\\dfrac{13}{9}$를 더해 $-\\dfrac{11}{9}$를 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-163",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_VIETA_TRANSFORMED_ROOT"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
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
    "category": "고차식의 값",
    "tags": [
      "다항식의 나눗셈",
      "식의 값"
    ],
    "content": "$x^2+3x-2=0$일 때, $x^4+3x^3-4x^2-6x+11$의 값은? [4.7점]",
    "choices": [
      "$7$",
      "$8$",
      "$9$",
      "$10$",
      "$11$"
    ],
    "answer": "①",
    "solution": "$x^2+3x-2=0$을 이용하여 주어진 식의 차수를 낮추어 정리하면\n$$x^4+3x^3-4x^2-6x+11=x^2(x^2+3x-2)-2x^2-6x+11$$\n$$=x^2(x^2+3x-2)-2(x^2+3x-2)-4+11$$\n$x^2+3x-2=0$이므로 구하는 값은 $-4+11=7$이다.",
    "questionPlan": {
      "reason": "이차식 x^2+3x-2=0을 이용해 사차다항식의 값을 구하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "주어진 사차식을 x^2+3x-2로 묶어 -4+11=7을 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "조건식을 $x^2+3x-2=0$으로 설정해 두 번 묶어 내림차순 소거로 $7$을 구하게 했다.",
    "primaryMethod": "사차식의 앞부분을 $x^2(x^2+3x-2)$로 묶어 차수를 낮춘다.",
    "decisiveStep": "남은 $-2x^2-6x+11$을 $-2(x^2+3x-2)+7$로 정리해 $7$을 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-136",
    "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
    "templateKey": "TPL_H1_FORMULA_SYMMETRIC"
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
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_APPLICATION",
    "category": "이차함수의 활용",
    "tags": [
      "이차함수",
      "직육면체의 겉넓이"
    ],
    "content": "$x>1$인 실수 $x$에 대하여 세 모서리의 길이가 각각 $x-1$, $x+2$, $x+3$인 직육면체의 겉넓이를 $S$라 할 때, $S$의 값이 될 수 없는 가장 큰 자연수는? [4.7점]",
    "choices": [
      "$20$",
      "$21$",
      "$22$",
      "$23$",
      "$24$"
    ],
    "answer": "⑤",
    "solution": "직육면체의 겉넓이 $S$는\n$$S=2\\{(x-1)(x+2)+(x+2)(x+3)+(x+3)(x-1)\\}$$\n$$=2\\{(x^2+x-2)+(x^2+5x+6)+(x^2+2x-3)\\}$$\n$$=2(3x^2+8x+1)=6x^2+16x+2$$\n$S=6\\left(x+\\dfrac{4}{3}\\right)^2-\\dfrac{26}{3}$의 그래프는 아래로 볼록하고 축이 $x=-\\dfrac{4}{3}$이므로 $x>1$에서 $x$가 커질수록 $S$의 값도 계속 커진다.\n$x=1$일 때 $6\\cdot 1^2+16\\cdot 1+2=24$이므로 $x>1$에서 $S>24$이다.\n따라서 $S$의 값이 될 수 없는 가장 큰 자연수는 $24$이다.",
    "questionPlan": {
      "reason": "직육면체 겉넓이를 x의 이차함수로 세우고 x>1에서의 치역을 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "S=6x^2+16x+2가 x>1에서 S>24임을 보여 최댓값 24를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 모서리를 $x-1, x+2, x+3$으로 설정해 $x>1$에서 $S>24$의 경계 자연수 $24$를 묻게 했다.",
    "primaryMethod": "직육면체 겉넓이 식을 전개해 $S=6x^2+16x+2$를 구한다.",
    "decisiveStep": "$x>1$에서 증가하므로 $S>24$임을 확인하고 경계값 $24$를 고른다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-171",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_MODEL"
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
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-09",
    "subUnitKey": "H22-C-09-MATRIX_BASIC",
    "conceptClusterKey": "H22-C-09-MATRIX_BASIC",
    "category": "행렬의 상등과 정수론",
    "tags": [
      "행렬의 상등",
      "소수",
      "부정방정식"
    ],
    "content": "소수 $p$와 $20$ 이하의 자연수 $x, y$에 대하여 두 행렬 $A=\\begin{pmatrix} xy-2p & 0 \\\\ 0 & x-y \\end{pmatrix}$, $B=\\begin{pmatrix} 2x+2y-4 & 0 \\\\ 0 & p-2 \\end{pmatrix}$가 $A=B$일 때, $10$보다 큰 소수 $p$의 모든 값의 합은? [4.8점]",
    "choices": [
      "$31$",
      "$37$",
      "$41$",
      "$43$",
      "$47$"
    ],
    "answer": "③",
    "solution": "두 행렬 $A=B$이므로 대응하는 성분이 같다.\n$xy-2p=2x+2y-4 \\implies xy-2x-2y+4=2p \\implies (x-2)(y-2)=2p$\n또한 $x-y=p-2$이다.\n$p>10$인 소수이므로 $x-y=p-2>8>0$에서 $x-2>y-2$이다.\n만약 $y-2\\le 0$이면 $2p>0$이므로 $x-2<0$, 즉 $x=1$이어야 하는데 그러면 $y-2=-2p \\implies y=2-2p<0$이 되어 자연수 조건에 모순이다.\n따라서 $x-2>y-2>0$이고, 홀수 소수 $p$에 대하여 $2p$의 양의 약수 쌍 $(x-2, y-2)$는 $(2p, 1)$ 또는 $(p, 2)$뿐이다.\n(i) $x-2=2p, y-2=1$이면 $x-y=2p-1\\neq p-2$이므로 성립하지 않는다.\n(ii) $x-2=p, y-2=2$이면 $x-y=p-2$가 성립하고 $x=p+2, y=4$이다.\n$x\\le 20$에서 $p+2\\le 20 \\implies p\\le 18$이므로 $10<p\\le 18$인 소수는 $11, 13, 17$이다.\n따라서 구하는 합은 $11+13+17=41$이다.",
    "questionPlan": {
      "reason": "행렬 상등 조건을 (x-2)(y-2)=2p와 x-y=p-2의 부정방정식으로 풀어 소수 p의 합을 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "(x-2)(y-2)=2p에서 p>10 조건과 x<=20 조건을 결합해 p=11,13,17의 합 41을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "행렬 상등을 $(x-2)(y-2)=2p$로 변형해 약수 쌍 판별 후 소수 $p\\in\\{11,13,17\\}$의 합 $41$을 구하게 했다.",
    "primaryMethod": "$xy-2p=2x+2y-4$를 $(x-2)(y-2)=2p$로 인수분해한다.",
    "decisiveStep": "$x-y=p-2$를 만족하는 쌍 $(p, 2)$에서 $p+2\\le 20$인 소수 $11, 13, 17$의 합 $41$을 구한다.",
    "crossConceptKeys": [
      "CC_DIOPHANTINE"
    ],
    "conditionKeys": [
      "COND_PRIME",
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-199",
    "problemTypeKey": "PT_H1_MATRIX_BASIC_OPERATION",
    "templateKey": "TPL_H1_MATRIX_BASIC_EQUALITY"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-03",
    "subUnitKey": "H22-C-03-FACTORIZATION",
    "conceptClusterKey": "H22-C-03-FACTORIZATION",
    "category": "인수분해와 다항식 추론",
    "tags": [
      "인수분해",
      "나머지정리",
      "다항식 추론"
    ],
    "content": "모든 실수 $x$에 대하여 최고차항의 계수가 $1$인 두 이차다항식 $P(x), Q(x)$가 다음 조건을 만족시킨다. [4.9점]<br>(가) $P(x)-Q(x)=2$<br>(나) $40-Q(x)$는 $x+2$로 나누어떨어진다.<br>(다) $P(x)Q(x)=0$의 근은 연속하는 네 자연수이다.<br>다항식 $P(x)Q(x)+k$가 실수 $a, b$에 대하여 $(x^2+ax+b)^2$으로 인수분해될 때, 상수 $k, a, b$에 대하여 $k+a+b$의 값은?",
    "choices": [
      "$9$",
      "$11$",
      "$13$",
      "$15$",
      "$17$"
    ],
    "answer": "②",
    "solution": "조건 (다)에서 연속하는 네 자연수를 $n, n+1, n+2, n+3$ ($n$은 자연수)이라 하자.\n이 네 수를 근으로 하는 두 이차식의 곱은\n$$(x-n)(x-n-3)(x-n-1)(x-n-2)=\\{x^2-(2n+3)x+n^2+3n\\}\\{x^2-(2n+3)x+n^2+3n+2\\}$$\n조건 (가)에서 $P(x)-Q(x)=2$이므로 두 이차식의 일차항 계수가 같고, 두 근의 합도 같다. 따라서 가장 작은 근과 가장 큰 근이 한 쌍이고 나머지 두 근이 다른 한 쌍이다. 상수항이 더 큰 쪽이 $P(x)$이므로\n$P(x)=x^2-(2n+3)x+n^2+3n+2$, $Q(x)=x^2-(2n+3)x+n^2+3n=(x-n)(x-n-3)$이다.\n조건 (나)에 의하여 $40-Q(-2)=0$, 즉 $Q(-2)=40$이므로\n$$(-2-n)(-5-n)=(n+2)(n+5)=40$$\n$n$이 자연수이므로 $(n+2)(n+5)$는 $n$에 따라 증가하며, $n=3$일 때 $5\\cdot 8=40$으로 유일하다.\n따라서 $P(x)=x^2-9x+20$, $Q(x)=x^2-9x+18$이므로\n$$P(x)Q(x)+k=(x^2-9x+20)(x^2-9x+18)+k=(x^2-9x+19)^2-1+k$$\n이 식이 $(x^2+ax+b)^2$과 같으려면 $k=1, a=-9, b=19$이어야 한다.\n그러므로 $k+a+b=1+(-9)+19=11$이다.",
    "questionPlan": {
      "reason": "연속 네 자연수 근 조건과 P-Q=2, Q(-2)=40을 이용해 다항식을 결정하고 완전제곱꼴 k를 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "n=3을 결정해 P(x)Q(x)+k=(x^2-9x+19)^2-1+k를 얻고 k+a+b=11을 계산하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "연속 네 자연수 근을 $3,4,5,6$으로 유도하고 치환 완전제곱꼴에서 $k+a+b=11$을 구하게 했다.",
    "primaryMethod": "연속 네 자연수 $n, n+1, n+2, n+3$과 $P(x)-Q(x)=2$로 $Q(x)=(x-n)(x-n-3)$을 세운다.",
    "decisiveStep": "$Q(-2)=40$에서 $n=3$을 찾고 $(x^2-9x+19)^2-1+k$에서 $k+a+b=11$을 구한다.",
    "crossConceptKeys": [
      "CC_REMAINDER_THM"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER",
      "COND_LEADING_COEFF_1"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-148",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_STANDARD"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 6.0,
    "questionType": "서술형",
    "layoutTag": "single",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_EQUATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_EQUATION",
    "category": "항등식과 복소수 범위 인수분해",
    "tags": [
      "서술형",
      "중근",
      "복소수 범위 인수분해"
    ],
    "content": "[서술형 1] $x$에 대한 이차방정식 $x^2-2(k+1)x+k^2+ak+b-3=0$이 실수 $k$의 값에 관계없이 항상 중근을 가질 때, 상수 $a, b$에 대하여 다항식 $x^3-x^2+ax+b$를 복소수 범위에서 인수분해하고 그 풀이 과정을 서술하시오. [6.0점]",
    "choices": [],
    "answer": "$a=2, b=4$; $(x+1)(x-1-\\sqrt{3}i)(x-1+\\sqrt{3}i)$",
    "solution": "주어진 $x$에 대한 이차방정식이 항상 중근을 가지므로 판별식을 $D$라 하면\n$$\\dfrac{D}{4}=(k+1)^2-(k^2+ak+b-3)=0$$\n정리하면 $(2-a)k+(4-b)=0$이다.\n이 등식이 실수 $k$의 값에 관계없이 항상 성립하므로 $k$에 대한 항등식이다.\n따라서 $2-a=0, 4-b=0$에서 $a=2, b=4$이다.\n이제 다항식 $f(x)=x^3-x^2+2x+4$를 인수분해하자.\n$f(-1)=-1-1-2+4=0$이므로 인수정리에 의하여 $x+1$을 인수로 가진다.\n조립제법을 이용해 인수분해하면\n$$x^3-x^2+2x+4=(x+1)(x^2-2x+4)$$\n이차방정식 $x^2-2x+4=0$의 근을 구하면 $x=1\\pm\\sqrt{1-4}=1\\pm\\sqrt{3}i$이므로\n복소수 범위에서 인수분해한 결과는 다음과 같다.\n$$(x+1)(x-1-\\sqrt{3}i)(x-1+\\sqrt{3}i)$$",
    "questionPlan": {
      "reason": "k 항등식과 중근 조건으로 a, b를 구한 뒤 삼차다항식을 복소수 범위에서 인수분해하는 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "D/4=(2-a)k+(4-b)=0에서 a=2, b=4를 구하고 (x+1)(x^2-2x+4)를 복소수 근으로 분해하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수 $a=2, b=4$가 되도록 설계해 삼차식 $x^3-x^2+2x+4$를 복소수 범위에서 인수분해하게 했다.",
    "primaryMethod": "중근 조건 $D/4=0$을 $k$에 대한 항등식으로 풀어 $a=2, b=4$를 구한다.",
    "decisiveStep": "인수정리로 $(x+1)(x^2-2x+4)$를 구한 뒤 근의 공식으로 복소수 범위에서 인수분해한다.",
    "crossConceptKeys": [
      "CC_IDENTITY",
      "CC_FACTORIZATION"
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
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 6.0,
    "questionType": "서술형",
    "layoutTag": "single",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_EQUATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_EQUATION",
    "category": "이차방정식의 작성과 원의 성질",
    "tags": [
      "서술형",
      "근과 계수의 관계",
      "원의 현"
    ],
    "content": "[서술형 2] 다음 그림과 같이 반지름의 길이가 $9$인 원 $O$의 지름 $AB$와 현 $CD$가 만나는 점 $P$에 대하여 $\\overline{CP}=8, \\overline{DP}=5$이다. 선분 $AP$와 선분 $BP$의 길이를 두 근으로 하고, $x^2$의 계수가 $1$인 이차방정식을 구하고 그 풀이 과정을 서술하시오.  [6.0점]",
    "choices": [],
    "answer": "$x^2-18x+40=0$",
    "solution": "원 $O$의 반지름의 길이가 $9$이므로 지름 $AB$의 길이는 $\\overline{AB}=2\\times 9=18$이다.\n점 $P$가 지름 $AB$ 위에 있으므로\n$$\\overline{AP}+\\overline{BP}=\\overline{AB}=18$$\n한편 두 삼각형 $APC$와 $DPB$에서 $\\angle APC=\\angle DPB$ (맞꼭지각)이고, 같은 호 $BC$에 대한 원주각이므로 $\\angle CAP=\\angle BDP$이다.\n따라서 $\\triangle APC \\sim \\triangle DPB$ (AA 닮음)이므로\n$$\\overline{AP}:\\overline{DP}=\\overline{CP}:\\overline{BP} \\implies \\overline{AP}\\cdot\\overline{BP}=\\overline{CP}\\cdot\\overline{DP}=8\\times 5=40$$\n그러므로 $\\overline{AP}, \\overline{BP}$를 두 근으로 하고 $x^2$의 계수가 $1$인 이차방정식은\n$$x^2-(\\overline{AP}+\\overline{BP})x+\\overline{AP}\\cdot\\overline{BP}=0$$\n즉, $x^2-18x+40=0$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_순천여고_1학기_중간_고1_유사3_plans/q20-problem.plan.json"
    },
    "solutionPlan": {
      "reason": "닮음으로 AP*BP=CP*DP=40과 AP+BP=18을 구해 이차방정식 x^2-18x+40=0을 세우는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반지름 $9$, $\\overline{CP}=8, \\overline{DP}=5$ 도형 SVG를 함께 제시해 합 $18$, 곱 $40$으로 이차방정식을 작성하게 했다.",
    "primaryMethod": "지름 $\\overline{AB}=18$에서 두 근의 합 $\\overline{AP}+\\overline{BP}=18$을 구한다.",
    "decisiveStep": "삼각형 닮음에서 $\\overline{AP}\\cdot\\overline{BP}=8\\times 5=40$을 구해 $x^2-18x+40=0$을 세운다.",
    "crossConceptKeys": [
      "CC_CIRCLE_CHORD"
    ],
    "conditionKeys": [
      "COND_GEOMETRIC_LENGTH"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "image": "assets/images/25_순천여고_1학기_중간_고1_유사3/q20-problem.svg",
    "rpmPrimaryRecordId": "H1-RPM-163",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_VIETA_TRANSFORMED_ROOT"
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
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_APPLICATION",
    "category": "치환과 이차함수의 최대·최소",
    "tags": [
      "서술형",
      "이차함수",
      "치환",
      "범위 나누기"
    ],
    "content": "[서술형 3] $0 \\le x \\le 4$에서 함수 $y=(x^2-4x+5)^2-2a(x^2-4x+5)+a^2+2$의 최솟값이 $6$일 때, 모든 실수 $a$의 값을 구하는 풀이 과정을 서술하시오. [8.0점]",
    "choices": [],
    "answer": "$-1, 7$",
    "solution": "$t=x^2-4x+5$로 치환하면 $t=(x-2)^2+1$이다.\n$0 \\le x \\le 4$에서 $x=2$일 때 $t$의 최솟값은 $1$, $x=0$ 또는 $x=4$일 때 $t$의 최댓값은 $5$이므로 $t$의 값의 범위는 $1 \\le t \\le 5$이다.\n주어진 함수를 $t$에 대하여 나타내면\n$$y=t^2-2at+a^2+2=(t-a)^2+2$$\n축 $t=a$의 위치에 따라 최솟값을 구하면 다음과 같다.\n(i) $a<1$일 때: $t=1$에서 최솟값을 가지므로\n$$(1-a)^2+2=6 \\implies (1-a)^2=4$$\n$a<1$이므로 $1-a=2 \\implies a=-1$이다.\n(ii) $1 \\le a \\le 5$일 때: $t=a$에서 최솟값 $2$를 가지므로 최솟값이 $6$이 될 수 없다.\n(iii) $a>5$일 때: $t=5$에서 최솟값을 가지므로\n$$(5-a)^2+2=6 \\implies (a-5)^2=4$$\n$a>5$이므로 $a-5=2 \\implies a=7$이다.\n이상에서 구하는 모든 실수 $a$의 값은 $-1, 7$이다.",
    "questionPlan": {
      "reason": "t=x^2-4x+5 치환 범위 [1,5]에서 축 t=a의 위치에 따른 최솟값 조건을 푸는 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "1<=t<=5에서 a<1, 1<=a<=5, a>5 세 구간으로 나누어 a=-1, 7을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "치환 식을 $x^2-4x+5$로 바꾸어 구간 $[1, 5]$에서 축 위치 분류로 $a=-1, 7$을 서술하게 했다.",
    "primaryMethod": "$t=(x-2)^2+1$의 범위 $1\\le t\\le 5$를 구한다.",
    "decisiveStep": "$(t-a)^2+2$의 축 위치 $a<1$, $1\\le a\\le 5$, $a>5$로 나누어 $a=-1, 7$을 구한다.",
    "crossConceptKeys": [
      "CC_CASE_SPLIT"
    ],
    "conditionKeys": [
      "COND_REAL_NUMBER"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-170",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL"
  }
];
