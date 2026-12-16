window.examTitle = "24_순천여고_1학기_중간_고1_유사4";
window.examDisplayTitle = "2024 순천여고 1학기 중간고사 고1 수학 유사4";
window.examMeta = {
  "stem": "24_순천여고_1학기_중간_고1_유사4",
  "sourceArchiveFile": "original/high/h1/1mid/24_순천여고_1학기_중간_고1_기출.js",
  "examFolder": "1mid",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 4,
  "questionCount": 23,
  "totalScore": 100.0,
  "ans_seq": [
    5,
    1,
    4,
    4,
    2,
    4,
    3,
    5,
    3,
    2,
    1,
    5,
    5,
    1,
    3,
    2,
    3,
    4,
    2,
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
    "points": 3.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-01",
    "standardUnit": "다항식의 연산",
    "standardUnitOrder": 1,
    "subUnitKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "category": "다항식의 연산 > 곱셈공식의 전개",
    "tags": [
      "다항식",
      "곱셈공식",
      "계수"
    ],
    "content": "다항식 $(3x-2y+az)^2$의 전개식에서 $xz$의 계수가 $30$일 때, 상수 $a$의 값은? [3.2점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "⑤",
    "solution": "곱셈공식 $(A+B+C)^2=A^2+B^2+C^2+2AB+2BC+2CA$에 의하여 $(3x-2y+az)^2$의 전개식에서 $xz$항은\n$$2(3x)(az)=6axz$$\n$xz$의 계수가 $30$이므로\n$$6a=30 \\implies a=5$$",
    "questionPlan": {
      "reason": "세 항의 제곱 전개식에서 xz의 계수가 30일 때 상수 a를 구하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "전개식에서 xz항 6axz를 찾아 6a=30에서 a=5를 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 항의 제곱 전개식에서 $yz$ 대신 $xz$의 계수가 $30$이 되도록 상수 $a=5$를 역산하게 했다.",
    "primaryMethod": "$(3x-2y+az)^2$에서 $xz$항 $2(3x)(az)=6axz$만 추출한다.",
    "decisiveStep": "$6a=30$을 풀어 $a=5$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-003",
    "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
    "templateKey": "TPL_H1_FORMULA_SYMMETRIC"
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-13",
    "standardUnit": "이차함수의 활용",
    "standardUnitOrder": 13,
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "category": "이차함수의 활용 > 꼭짓점과 계수 결정",
    "tags": [
      "이차함수",
      "꼭짓점",
      "표준형"
    ],
    "content": "이차함수 $y=2x^2+ax+b$의 그래프의 꼭짓점의 좌표가 $(2, -3)$일 때, 상수 $a, b$에 대하여 $a+b$의 값은? [3.3점]",
    "choices": [
      "$-3$",
      "$-2$",
      "$-1$",
      "$2$",
      "$3$"
    ],
    "answer": "①",
    "solution": "꼭짓점의 좌표가 $(2, -3)$이고 $x^2$의 계수가 $2$인 이차함수의 식은\n$$y=2(x-2)^2-3=2(x^2-4x+4)-3=2x^2-8x+5$$\n따라서 $a=-8$, $b=5$이므로\n$$a+b=-8+5=-3$$",
    "questionPlan": {
      "reason": "꼭짓점 좌표가 주어진 이차함수 y=2x^2+ax+b의 계수 합을 구하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "표준형 y=2(x-2)^2-3을 전개하여 a=-8, b=5를 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "최솟값 조건 대신 꼭짓점 $(2, -3)$을 주고 최고차항 계수 $2$인 일반형 계수 $a+b$를 구하게 했다.",
    "primaryMethod": "꼭짓점 $(2, -3)$을 이용해 표준형 $y=2(x-2)^2-3$을 세운다.",
    "decisiveStep": "전개하여 $a=-8, b=5$를 구하고 합 $-3$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-037",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "standardUnit": "이차방정식과 이차함수",
    "standardUnitOrder": 5,
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "이차방정식과 이차함수 > 포물선과 직선의 접함",
    "tags": [
      "이차함수",
      "직선",
      "접선",
      "판별식"
    ],
    "content": "이차함수 $y=x^2-4x+k$의 그래프와 직선 $y=2x-1$이 접할 때, 상수 $k$의 값은? [3.4점]",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "④",
    "solution": "두 그래프가 접하므로 연립방정식 $x^2-4x+k=2x-1$, 즉\n$$x^2-6x+k+1=0$$\n의 판별식 $D=0$이어야 한다.\n$$\\frac{D}{4}=(-3)^2-(k+1)=9-k-1=8-k=0 \\implies k=8$$",
    "questionPlan": {
      "reason": "이차함수와 직선이 접할 때 상수항 k를 구하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "연립방정식 x^2-6x+k+1=0의 판별식 D/4=0에서 k=8을 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "아래로 볼록한 이차함수 $y=x^2-4x+k$와 직선 $y=2x-1$이 접할 때의 상수항 $k=8$을 구하게 했다.",
    "primaryMethod": "두 식을 연립한 $x^2-6x+k+1=0$을 세운다.",
    "decisiveStep": "판별식 $\\frac{D}{4}=8-k=0$에서 $k=8$을 구한다.",
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-036",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 3.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "standardUnit": "나머지정리와 인수분해",
    "standardUnitOrder": 2,
    "subUnitKey": "H15-SA-02-IDENTITY",
    "conceptClusterKey": "H15-SA-02-IDENTITY",
    "category": "나머지정리와 인수분해 > 항등식",
    "tags": [
      "항등식",
      "미정계수법"
    ],
    "content": "임의의 실수 $x$에 대하여 등식 $a(x+1)^2+b(x-2)+c=3x^2+4x+5$가 항상 성립할 때, 상수 $a, b, c$에 대하여 $a+b+c$의 값은? [3.4점]",
    "choices": [
      "$-4$",
      "$-3$",
      "$-2$",
      "$-1$",
      "$0$"
    ],
    "answer": "④",
    "solution": "좌변을 전개하여 $x$에 대하여 정리하면\n$$a(x^2+2x+1)+b(x-2)+c=ax^2+(2a+b)x+(a-2b+c)$$\n이 등식이 $x$에 대한 항등식이므로\n$$a=3, \\quad 2a+b=4, \\quad a-2b+c=5$$\n$a=3$을 대입하면 $6+b=4$에서 $b=-2$이고, $3-2(-2)+c=5$에서 $7+c=5$이므로 $c=-2$이다.\n따라서 $a+b+c=3+(-2)+(-2)=-1$이다.",
    "questionPlan": {
      "reason": "임의의 실수 x에 대해 성립하는 항등식에서 미정계수 a+b+c를 구하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "좌변을 전개해 계수 비교로 a=3, b=-2, c=-2를 구해 합 -1을 얻는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차항 인수를 $(x-2)$로 분리한 항등식 $a(x+1)^2+b(x-2)+c=3x^2+4x+5$로 계수를 연립해 구하게 했다.",
    "primaryMethod": "좌변을 전개하여 $ax^2+(2a+b)x+(a-2b+c)$로 정리한다.",
    "decisiveStep": "계수 비교로 $a=3, b=-2, c=-2$를 구해 $a+b+c=-1$을 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-007",
    "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
    "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "standardUnit": "복소수",
    "standardUnitOrder": 4,
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H15-SA-04-COMPLEX_OPERATION",
    "category": "복소수 > 음수의 제곱근 계산",
    "tags": [
      "복소수",
      "음수의 제곱근",
      "합답형"
    ],
    "content": "다음 &lt;보기&gt;에서 옳은 것만을 있는 대로 고른 것은? (단, $i=\\sqrt{-1}$) [3.5점]<br><br>&lt;보기&gt;<br>ㄱ. $\\sqrt{-3}\\sqrt{-12}=-6$<br>ㄴ. $\\dfrac{\\sqrt{-24}}{\\sqrt{-6}}=2$<br>ㄷ. $\\dfrac{\\sqrt{45}}{\\sqrt{-5}}=3i$<br>ㄹ. $(\\sqrt{-7})^2-\\sqrt{(-7)^2}=0$",
    "choices": [
      "ㄱ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄹ",
      "ㄱ, ㄴ, ㄹ"
    ],
    "answer": "②",
    "solution": "각 보기를 계산하면 다음과 같다.\nㄱ. $\\sqrt{-3}\\sqrt{-12}=\\sqrt{3}i\\cdot 2\\sqrt{3}i=6i^2=-6$이므로 옳다.\nㄴ. $\\dfrac{\\sqrt{-24}}{\\sqrt{-6}}=\\dfrac{2\\sqrt{6}i}{\\sqrt{6}i}=2$이므로 옳다.\nㄷ. $\\dfrac{\\sqrt{45}}{\\sqrt{-5}}=\\dfrac{3\\sqrt{5}}{\\sqrt{5}i}=\\dfrac{3}{i}=-3i$이므로 옳지 않다.\nㄹ. $(\\sqrt{-7})^2-\\sqrt{(-7)^2}=-7-7=-14$이므로 옳지 않다.\n따라서 옳은 것은 ㄱ, ㄴ이다.",
    "questionPlan": {
      "reason": "음수의 제곱근 곱셈과 나눗셈, 제곱근 제곱의 네 계산 중 옳은 것을 고르는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "각 무리수를 허수단위 i로 고쳐 계산하여 ㄱ, ㄴ만 참임을 확인하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근호 안의 수와 부호 연산을 새로 구성해 $\\frac{\\sqrt{45}}{\\sqrt{-5}}=-3i$와 $(\\sqrt{-7})^2-\\sqrt{(-7)^2}=-14$의 부호 오류를 판별하게 했다.",
    "primaryMethod": "각 식의 음수 제곱근을 $\\sqrt{a}i$ ($a>0$) 형태로 바꾸어 계산한다.",
    "decisiveStep": "ㄱ($-6$), ㄴ($2$)만 옳고 ㄷ($-3i$), ㄹ($-14$)은 거짓임을 판별한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-023",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 3.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "standardUnit": "인수분해",
    "standardUnitOrder": 3,
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": "H15-SA-02-REMAINDER_FACTOR",
    "category": "인수분해 > 고차식의 인수분해",
    "tags": [
      "인수분해",
      "인수정리",
      "조립제법"
    ],
    "content": "다항식 $P(x)=x^4-3x^3-3x^2+11x-6$을 인수분해하였을 때, 다음 중 $P(x)$의 인수가 아닌 것은? [3.6점]",
    "choices": [
      "$x-1$",
      "$x-3$",
      "$x+2$",
      "$x+1$",
      "$x^2-2x+1$"
    ],
    "answer": "④",
    "solution": "$P(1)=1-3-3+11-6=0$이고 $P(-2)=16+24-12-22-6=0$이므로 $P(x)$는 $x-1$과 $x+2$를 인수로 갖는다.\n조립제법을 연속으로 적용하면\n$$P(x)=(x-1)(x+2)(x^2-4x+3)=(x-1)(x+2)(x-1)(x-3)=(x-1)^2(x-3)(x+2)$$\n따라서 $x-1$, $x-3$, $x+2$, $(x-1)^2=x^2-2x+1$은 모두 $P(x)$의 인수이고, $P(-1)=1+3-3-11-6=-16\\ne 0$이므로 인수가 아닌 것은 ④ $x+1$이다.",
    "questionPlan": {
      "reason": "사차다항식 P(x)를 인수정리와 조립제법으로 인수분해하여 인수가 아닌 일차식을 찾는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "P(1)=0, P(-2)=0으로 조립제법을 적용해 (x-1)^2(x-3)(x+2)를 얻어 인수 아닌 x+1을 고르는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중근 $(x-1)^2$을 포함한 사차식 $P(x)=(x-1)^2(x-3)(x+2)$를 출제해 이차 인수 $x^2-2x+1$의 판별까지 포함시켰다.",
    "primaryMethod": "인수정리로 $P(1)=0, P(-2)=0$을 찾아 조립제법을 적용한다.",
    "decisiveStep": "$P(x)=(x-1)^2(x-3)(x+2)$로 인수분해하여 인수가 아닌 $x+1$을 고른다.",
    "crossConceptKeys": [
      "CC_FACTOR_THEOREM"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-011",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-06",
    "standardUnit": "이차방정식",
    "standardUnitOrder": 6,
    "subUnitKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "conceptClusterKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "category": "이차방정식 > 두 근을 이용한 이차방정식 작성",
    "tags": [
      "이차방정식",
      "근과 계수의 관계"
    ],
    "content": "이차방정식 $x^2-4x+2=0$의 두 근을 $\\alpha, \\beta$라 할 때, $\\alpha+1$과 $\\beta+1$을 두 근으로 하고 $x^2$의 계수가 $1$인 이차방정식은 $x^2+ax+b=0$이다. 상수 $a, b$에 대하여 $a+b$의 값은? [3.7점]",
    "choices": [
      "$-1$",
      "$0$",
      "$1$",
      "$2$",
      "$3$"
    ],
    "answer": "③",
    "solution": "이차방정식 $x^2-4x+2=0$의 두 근이 $\\alpha, \\beta$이므로 근과 계수의 관계에 의하여\n$$\\alpha+\\beta=4, \\quad \\alpha\\beta=2$$\n새로운 두 근 $\\alpha+1, \\beta+1$의 합과 곱은\n$$(\\alpha+1)+(\\beta+1)=(\\alpha+\\beta)+2=4+2=6$$\n$$(\\alpha+1)(\\beta+1)=\\alpha\\beta+(\\alpha+\\beta)+1=2+4+1=7$$\n따라서 $x^2$의 계수가 $1$인 이차방정식은 $x^2-6x+7=0$이므로 $a=-6, b=7$이다.\n그러므로 $a+b=-6+7=1$이다.",
    "questionPlan": {
      "reason": "두 근이 alpha+1, beta+1인 새 이차방정식의 계수 합 a+b를 구하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "근과 계수의 관계로 새 두 근의 합 6과 곱 7을 구해 a=-6, b=7, 합 1을 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "새 두 근을 역수에서 평행이동형 $\\alpha+1, \\beta+1$로 바꾸어 전개식에서 합과 곱을 구하게 했다.",
    "primaryMethod": "근과 계수의 관계로 $\\alpha+\\beta=4$, $\\alpha\\beta=2$를 구한다.",
    "decisiveStep": "$(\\alpha+1)+(\\beta+1)=6$, $(\\alpha+1)(\\beta+1)=7$에서 $a=-6, b=7$을 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-030",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_VIETA_TRANSFORMED_ROOT"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "standardUnit": "이차방정식과 이차함수",
    "standardUnitOrder": 5,
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "이차방정식과 이차함수 > 그래프의 성질과 넓이",
    "tags": [
      "이차함수",
      "꼭짓점",
      "x절편",
      "삼각형 넓이"
    ],
    "content": "이차함수 $y=x^2-4x-5$에 대한 다음 &lt;보기&gt;의 설명 중 옳은 것만을 있는 대로 고른 것은? [3.7점]<br><br>&lt;보기&gt;<br>ㄱ. 그래프는 아래로 볼록하고 직선 $x=2$에 대하여 대칭이다.<br>ㄴ. $x=2$일 때 최솟값 $-9$를 갖고, 최댓값은 없다.<br>ㄷ. 그래프의 꼭짓점을 $A$, $x$축과의 두 교점을 각각 $B, C$라 할 때, 삼각형 $ABC$의 넓이는 $27$이다.",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "⑤",
    "solution": "주어진 이차함수를 표준형으로 변형하면\n$$y=(x-2)^2-9$$\nㄱ. $x^2$의 계수가 $1>0$이므로 아래로 볼록하고, 대칭축은 직선 $x=2$이다. (참)\nㄴ. $x=2$일 때 최솟값 $-9$를 갖고, 실수 전체에서 위로 한없이 올라가므로 최댓값은 없다. (참)\nㄷ. 꼭짓점 $A$의 좌표는 $(2, -9)$이고, $y=0$을 대입하면 $(x-5)(x+1)=0$에서 $x=-1$ 또는 $x=5$이므로 두 교점은 $(-1, 0), (5, 0)$이다. 따라서 $\\overline{BC}=5-(-1)=6$이고 삼각형 $ABC$의 높이는 $|-9|=9$이므로 넓이는\n$$\\frac{1}{2}\\times 6\\times 9=27$$ (참)\n따라서 옳은 것은 ㄱ, ㄴ, ㄷ이다.",
    "questionPlan": {
      "reason": "이차함수 그래프의 볼록성, 대칭축, 최솟값, x축 교점과 꼭짓점이 이루는 삼각형 넓이를 판별하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "표준형 (x-2)^2-9와 x절편 -1, 5를 구해 세 보기 ㄱ, ㄴ, ㄷ이 모두 참임을 확인하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "아래로 볼록한 이차함수 $y=x^2-4x-5$에서 대칭축, 최솟값, 삼각형 넓이 $27$이 모두 참이 되도록 구성했다.",
    "primaryMethod": "표준형 $y=(x-2)^2-9$와 인수분해 $y=(x-5)(x+1)$을 구한다.",
    "decisiveStep": "꼭짓점 $(2, -9)$와 두 $x$절편 $(-1, 0), (5, 0)$으로 넓이 $\\frac{1}{2}\\cdot 6\\cdot 9=27$을 확인한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-033",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY"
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
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "standardUnit": "복소수",
    "standardUnitOrder": 4,
    "subUnitKey": "H15-SA-04-COMPLEX_BASIC",
    "conceptClusterKey": "H15-SA-04-COMPLEX_BASIC",
    "category": "복소수 > 음수의 제곱근 조건과 복소수 상등",
    "tags": [
      "복소수",
      "음수의 제곱근",
      "복소수 상등"
    ],
    "content": "$0$이 아닌 두 실수 $x, y$가 $\\dfrac{\\sqrt{x}}{\\sqrt{y}}=-\\sqrt{\\dfrac{x}{y}}$를 만족시키고, 등식 $(x^2+2x)+(y+7)i=8+2i$가 성립할 때, $x+y$의 값은? (단, $i=\\sqrt{-1}$) [3.8점]",
    "choices": [
      "$-7$",
      "$-5$",
      "$-3$",
      "$-1$",
      "$3$"
    ],
    "answer": "③",
    "solution": "$0$이 아닌 두 실수 $x, y$에 대하여 $\\dfrac{\\sqrt{x}}{\\sqrt{y}}=-\\sqrt{\\dfrac{x}{y}}$가 성립하므로\n$$x>0, \\quad y<0$$\n복소수가 서로 같을 조건에 의하여\n$$x^2+2x=8, \\quad y+7=2$$\n$x^2+2x-8=(x+4)(x-2)=0$에서 $x>0$이므로 $x=2$이고, $y+7=2$에서 $y=-5$ ($y<0$ 만족)이다.\n따라서 $x+y=2+(-5)=-3$이다.",
    "questionPlan": {
      "reason": "음수의 제곱근 나눗셈 부호 조건과 복소수 상등으로 x, y를 구해 합을 계산하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "x>0, y<0 조건과 x^2+2x=8, y+7=2를 연립해 x=2, y=-5를 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부호 조건을 $\\frac{\\sqrt{x}}{\\sqrt{y}}=-\\sqrt{\\frac{x}{y}}$ ($x>0, y<0$)로 바꾸고 이차방정식에서 양근 $x=2$를 선택하게 했다.",
    "primaryMethod": "$\\frac{\\sqrt{x}}{\\sqrt{y}}=-\\sqrt{\\frac{x}{y}}$에서 $x>0, y<0$을 파악한다.",
    "decisiveStep": "복소수 상등으로 $x^2+2x=8$ ($x=2$)와 $y+7=2$ ($y=-5$)를 풀어 $x+y=-3$을 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-022",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION"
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
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "standardUnit": "복소수",
    "standardUnitOrder": 4,
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H15-SA-04-COMPLEX_OPERATION",
    "category": "복소수 > 켤레복소수의 나눗셈",
    "tags": [
      "복소수",
      "켤레복소수",
      "실수화"
    ],
    "content": "복소수 $z=a+bi$ ($a, b$는 양수, $i=\\sqrt{-1}$)에 대하여 $z+\\overline{z}=4$, $z\\overline{z}=13$일 때, $\\dfrac{\\overline{z}}{z}$의 값은? (단, $\\overline{z}$는 $z$의 켤레복소수이다.) [3.9점]",
    "choices": [
      "$\\dfrac{-5+12i}{13}$",
      "$\\dfrac{-5-12i}{13}$",
      "$\\dfrac{5-12i}{13}$",
      "$\\dfrac{5+12i}{13}$",
      "$\\dfrac{-12-5i}{13}$"
    ],
    "answer": "②",
    "solution": "$z=a+bi$에서 $\\overline{z}=a-bi$이므로\n$$z+\\overline{z}=2a=4 \\implies a=2$$\n$$z\\overline{z}=a^2+b^2=4+b^2=13 \\implies b^2=9$$\n$b>0$이므로 $b=3$이고, 따라서 $z=2+3i$, $\\overline{z}=2-3i$이다.\n구하는 값은\n$$\\frac{\\overline{z}}{z}=\\frac{2-3i}{2+3i}=\\frac{(2-3i)^2}{(2+3i)(2-3i)}=\\frac{4-12i-9}{4+9}=\\frac{-5-12i}{13}$$",
    "questionPlan": {
      "reason": "z+z_bar=4, z*z_bar=13 조건으로 z를 구한 뒤 z_bar/z를 계산하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "a=2, b=3으로 z=2+3i를 구한 뒤 분모 실수화로 (-5-12i)/13을 계산하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "구하는 식을 $\\frac{\\overline{z}}{z}$로 역전시키고 $z+\\overline{z}=4, z\\overline{z}=13$으로 $z=2+3i$를 결정해 실수화하게 했다.",
    "primaryMethod": "$z+\\overline{z}=2a=4$와 $z\\overline{z}=a^2+b^2=13$ ($b>0$)에서 $z=2+3i$를 구한다.",
    "decisiveStep": "$\\frac{2-3i}{2+3i}$의 분모를 실수화해 $\\frac{-5-12i}{13}$을 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-024",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "templateKey": "TPL_H1_COMPLEX_CONJUGATE_NORM"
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
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "standardUnit": "복소수",
    "standardUnitOrder": 4,
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H15-SA-04-COMPLEX_OPERATION",
    "category": "복소수 > i의 거듭제곱과 주기성",
    "tags": [
      "복소수",
      "허수단위",
      "주기성"
    ],
    "content": "자연수 $n$에 대하여 $z_n=i^n+3i^{n+1}$ (단, $i=\\sqrt{-1}$)이라 할 때, $z_1+z_2+z_3+\\cdots+z_{42}$의 값은? [4.0점]",
    "choices": [
      "$-4-2i$",
      "$-4+2i$",
      "$-2-4i$",
      "$4-2i$",
      "$4+2i$"
    ],
    "answer": "①",
    "solution": "$i+i^2+i^3+i^4=i-1-i+1=0$이므로 연속한 $4$개 항의 합은 항상 $0$이다.\n따라서 $z_1+z_2+z_3+z_4=(i+i^2+i^3+i^4)+3(i^2+i^3+i^4+i^5)=0$이므로\n$$z_1+z_2+\\cdots+z_{40}=0$$\n그러므로 남은 두 항만 계산하면\n$$z_{41}+z_{42}=z_1+z_2=(i+3i^2)+(i^2+3i^3)=(i-3)+(-1-3i)=-4-2i$$",
    "questionPlan": {
      "reason": "i의 거듭제곱 주기성으로 z_n=i^n+3i^(n+1)의 42항까지의 합을 구하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "4개 주기 합이 0임을 이용해 z_1+...+z_40=0으로 소거하고 z_1+z_2=-4-2i를 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "계수를 $i^n+3i^{n+1}$, 항 수를 $42$개로 바꾸어 $4$개 주기 소거 후 $z_1+z_2$를 정확히 계산하게 했다.",
    "primaryMethod": "연속한 $4$개 항의 합이 $0$임을 이용해 $z_1+\\cdots+z_{40}=0$으로 묶는다.",
    "decisiveStep": "남은 $z_{41}+z_{42}=z_1+z_2=(-3+i)+(-1-3i)=-4-2i$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-025",
    "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
    "templateKey": "TPL_H1_COMPLEX_I_PERIOD"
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
    "standardUnitKey": "H15-SA-13",
    "standardUnit": "이차함수의 활용",
    "standardUnitOrder": 13,
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "category": "이차함수의 활용 > 최솟값의 최댓값",
    "tags": [
      "이차함수",
      "최솟값",
      "최댓값",
      "표준형"
    ],
    "content": "실수 $k$에 대하여 $x$에 대한 이차함수 $y=x^2+6kx+5k^2-8k+7$의 최솟값을 $f(k)$라 할 때, $f(k)$의 최댓값은? [4.1점]",
    "choices": [
      "$7$",
      "$8$",
      "$9$",
      "$10$",
      "$11$"
    ],
    "answer": "⑤",
    "solution": "주어진 이차함수를 $x$에 대하여 표준형으로 변형하면\n$$y=(x+3k)^2-9k^2+5k^2-8k+7=(x+3k)^2-4k^2-8k+7$$\n따라서 $x=-3k$일 때 최솟값 $f(k)=-4k^2-8k+7$을 갖는다.\n이제 $f(k)$를 $k$에 대하여 표준형으로 변형하면\n$$f(k)=-4(k^2+2k)+7=-4(k+1)^2+4+7=-4(k+1)^2+11$$\n따라서 $k=-1$일 때 $f(k)$의 최댓값은 $11$이다.",
    "questionPlan": {
      "reason": "이차함수 y=x^2+6kx+5k^2-8k+7의 최솟값 f(k)를 구한 뒤 f(k)의 최댓값을 구하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "x에 대한 표준형으로 f(k)=-4k^2-8k+7을 구하고 다시 k에 대한 표준형으로 최댓값 11을 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "계수 $6k, 5k^2-8k+7$을 새로 구성해 $f(k)=-4(k+1)^2+11$의 최댓값 $11$을 구하게 했다.",
    "primaryMethod": "$y=(x+3k)^2-4k^2-8k+7$에서 최솟값 $f(k)=-4k^2-8k+7$을 구한다.",
    "decisiveStep": "$f(k)=-4(k+1)^2+11$에서 최댓값 $11$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-037",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL"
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
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "standardUnit": "나머지정리와 인수분해",
    "standardUnitOrder": 2,
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": "H15-SA-02-REMAINDER_FACTOR",
    "category": "나머지정리와 인수분해 > 합성 다항식의 나머지정리",
    "tags": [
      "나머지정리",
      "항등식"
    ],
    "content": "두 다항식 $f(x), g(x)$가 다음 조건을 만족시킨다.<br><br>(가) 모든 실수 $x$에 대하여 $f(2x+1)=(x-2)g(x)+15$이다.<br>(나) 다항식 $f(x+2)g(x-1)$을 $x-3$으로 나누었을 때의 나머지가 $45$이다.<br><br>다항식 $g(x)+2x^2-5x$를 $x-2$로 나누었을 때의 나머지는? [4.2점]",
    "choices": [
      "$-3$",
      "$-2$",
      "$-1$",
      "$0$",
      "$1$"
    ],
    "answer": "⑤",
    "solution": "조건 (가)의 양변에 $x=2$를 대입하면\n$$f(5)=(2-2)g(2)+15=15$$\n조건 (나)에서 나머지정리에 의하여 $x=3$을 대입하면\n$$f(5)g(2)=45$$\n$f(5)=15$를 대입하면 $15g(2)=45$이므로 $g(2)=3$이다.\n따라서 $g(x)+2x^2-5x$를 $x-2$로 나누었을 때의 나머지는\n$$g(2)+2\\cdot 2^2-5\\cdot 2=3+8-10=1$$",
    "questionPlan": {
      "reason": "항등식 조건과 나머지정리 조건을 결합해 g(2)를 구한 뒤 새 다항식의 나머지를 구하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "(가)에 x=2를 대입해 f(5)=15를 구하고 (나)의 f(5)g(2)=45에서 g(2)=3을 얻어 나머지 1을 계산하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "(가)의 대입점을 $x=2$ ($f(5)=15$)로, (나)의 제수를 $x-3$으로 재구성해 $g(2)=3$과 나머지 $1$을 구하게 했다.",
    "primaryMethod": "(가)에 $x=2$를 대입해 $f(5)=15$를 얻는다.",
    "decisiveStep": "(나)에서 $f(5)g(2)=45$로 $g(2)=3$을 구한 뒤 $g(2)+8-10=1$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-009",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-01",
    "standardUnit": "다항식의 연산",
    "standardUnitOrder": 1,
    "subUnitKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "category": "다항식의 연산 > 곱셈공식의 변형",
    "tags": [
      "곱셈공식",
      "세제곱의 합과 차"
    ],
    "content": "두 실수 $x, y$ ($x>y>0$)에 대하여 $x^3+y^3=72$, $x+y=6$일 때, $x^3-y^3$의 값은? [4.3점]",
    "choices": [
      "$56$",
      "$58$",
      "$60$",
      "$62$",
      "$64$"
    ],
    "answer": "①",
    "solution": "곱셈공식의 변형 $x^3+y^3=(x+y)^3-3xy(x+y)$에 주어진 값을 대입하면\n$$72=6^3-3xy\\cdot 6=216-18xy \\implies 18xy=144 \\implies xy=8$$\n또 $(x-y)^2=(x+y)^2-4xy=36-32=4$이고 $x>y$이므로 $x-y=2$이다.\n따라서\n$$x^3-y^3=(x-y)^3+3xy(x-y)=2^3+3\\cdot 8\\cdot 2=8+48=56$$",
    "questionPlan": {
      "reason": "x^3+y^3과 x+y가 주어졌을 때 곱셈공식 변형으로 x^3-y^3을 구하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "xy=8과 x-y=2를 차례로 구한 뒤 세제곱 차 공식으로 56을 계산하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 조건을 $x^3+y^3=72, x+y=6$으로, 구하는 값을 $x^3-y^3$으로 방향을 반전시켜 곱셈공식 변형을 적용하게 했다.",
    "primaryMethod": "$x^3+y^3=(x+y)^3-3xy(x+y)$에서 $xy=8$을 구한다.",
    "decisiveStep": "$(x-y)^2=(x+y)^2-4xy=4$ ($x>y$)에서 $x-y=2$를 구해 $x^3-y^3=56$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-003",
    "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
    "templateKey": "TPL_H1_FORMULA_SYMMETRIC"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-13",
    "standardUnit": "이차함수의 활용",
    "standardUnitOrder": 13,
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "category": "이차함수의 활용 > 치환을 이용한 사차함수의 최대·최소",
    "tags": [
      "이차함수",
      "치환",
      "제한된 범위",
      "최댓값",
      "최솟값"
    ],
    "content": "$-1\\le x\\le 3$에서 함수 $y=(x^2-2x)^2+2(x^2-2x)+4$의 최댓값을 $M$, 최솟값을 $m$이라 할 때, $M+m$의 값은? [4.4점]",
    "choices": [
      "$18$",
      "$20$",
      "$22$",
      "$24$",
      "$26$"
    ],
    "answer": "③",
    "solution": "$t=x^2-2x$라 하면 $t=(x-1)^2-1$이다.\n$-1\\le x\\le 3$에서 $x=1$일 때 $t$의 최솟값은 $-1$이고, $x=-1$ 또는 $x=3$일 때 $t$의 최댓값은 $3$이므로\n$$-1\\le t\\le 3$$\n주어진 함수는 $y=t^2+2t+4=(t+1)^2+3$이다.\n$-1\\le t\\le 3$에서 $t=-1$일 때 최솟값 $m=3$을 갖고, $t=3$일 때 최댓값 $M=(3+1)^2+3=19$를 갖는다.\n따라서 $M+m=19+3=22$이다.",
    "questionPlan": {
      "reason": "공통부분 x^2-2x를 t로 치환하여 제한된 범위에서의 최댓값과 최솟값 합을 구하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "t=x^2-2x의 범위 -1<=t<=3을 구한 뒤 y=(t+1)^2+3에서 M=19, m=3을 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정의역을 $-1\\le x\\le 3$으로 대칭 이동시키고 치환된 식 $y=t^2+2t+4$에서 $M+m=22$를 구하게 했다.",
    "primaryMethod": "$t=x^2-2x=(x-1)^2-1$로 치환해 $-1\\le t\\le 3$을 구한다.",
    "decisiveStep": "$y=(t+1)^2+3$의 $-1\\le t\\le 3$에서 $m=3, M=19$를 얻어 합 $22$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "SEQUENTIAL",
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
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-13",
    "standardUnit": "이차함수의 활용",
    "standardUnitOrder": 13,
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "category": "이차함수의 활용 > 삼각형 내접 직사각형의 최대 넓이",
    "tags": [
      "이등변삼각형",
      "닮음",
      "직사각형",
      "최댓값"
    ],
    "content": "밑변의 길이가 $10$이고 높이가 $6$인 이등변삼각형 $ABC$에 내접하는 직사각형 $PQRS$에서 변 $QR$이 밑변 $BC$ 위에 놓여 있고, 두 꼭짓점 $P$, $S$는 각각 변 $AB$, $AC$ 위에 있다. 직사각형 $PQRS$의 넓이의 최댓값은? [4.5점]",
    "choices": [
      "$12$",
      "$15$",
      "$18$",
      "$20$",
      "$24$"
    ],
    "answer": "②",
    "solution": "이등변삼각형 $ABC$의 꼭짓점 $A$에서 밑변 $BC$에 내린 수선의 발을 $H$라 하면 $\\overline{BC}=10, \\overline{AH}=6$이다.\n직사각형 $PQRS$의 가로의 길이를 $\\overline{PS}=x$ ($0<x<10$), 세로의 길이를 $\\overline{PQ}=y$라 하자.\n$\\triangle APS \\backsim \\triangle ABC$이므로 높이의 비와 밑변의 비가 같다.\n$$(6-y):6=x:10 \\implies 6-y=\\frac{3}{5}x \\implies y=6-\\frac{3}{5}x$$\n따라서 직사각형 $PQRS$의 넓이를 $S(x)$라 하면\n$$S(x)=xy=x\\left(6-\\frac{3}{5}x\\right)=-\\frac{3}{5}x^2+6x=-\\frac{3}{5}(x-5)^2+15$$\n$0<x<10$에서 $x=5$일 때 넓이 $S(x)$의 최댓값은 $15$이다.",
    "questionPlan": {
      "mode": "EXEMPT",
      "reason": "밑변과 높이 및 네 꼭짓점이 놓이는 변을 모두 명시했다."
    },
    "solutionPlan": {
      "reason": "삼각형 닮음비 (6-y):6=x:10으로 세로 y를 구한 뒤 넓이 S(x)=-(3/5)(x-5)^2+15에서 최댓값 15를 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑변 $10$, 높이 $6$인 이등변삼각형에서 직사각형 넓이의 최댓값 $15$를 직접 구하게 했다.",
    "primaryMethod": "$\\triangle APS \\backsim \\triangle ABC$에서 $(6-y):6=x:10$으로 $y=6-\\frac{3}{5}x$를 구한다.",
    "decisiveStep": "넓이 $S(x)=-\\frac{3}{5}(x-5)^2+15$에서 최댓값 $15$를 구한다.",
    "crossConceptKeys": [
      "CC_PYTHAGORAS_SIMILARITY"
    ],
    "conditionKeys": [
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-038",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_MODEL"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "standardUnit": "나머지정리와 인수분해",
    "standardUnitOrder": 2,
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": "H15-SA-02-REMAINDER_FACTOR",
    "category": "나머지정리와 인수분해 > 삼차식으로 나눈 나머지",
    "tags": [
      "나머지정리",
      "다항식의 나눗셈",
      "삼차식 나머지"
    ],
    "content": "다항식 $f(x)$를 $(x-1)^2$으로 나누었을 때의 나머지가 $2x+3$이고, $x-2$로 나누었을 때의 나머지가 $9$이다. 다항식 $(x+2)f(x)$를 $(x-1)^2(x-2)$로 나누었을 때의 나머지를 $R(x)$라 할 때, $R(0)$의 값은? [4.6점]",
    "choices": [
      "$10$",
      "$12$",
      "$14$",
      "$16$",
      "$18$"
    ],
    "answer": "③",
    "solution": "다항식 $f(x)$를 $(x-1)^2(x-2)$로 나누었을 때의 몫을 $Q(x)$, 나머지를 $R_1(x)$라 하면 $R_1(x)$는 이차 이하의 다항식이고, $(x-1)^2$으로 나누었을 때의 나머지가 $2x+3$이므로\n$$f(x)=(x-1)^2(x-2)Q(x)+a(x-1)^2+2x+3$$\n으로 놓을 수 있다. 이때 $f(2)=9$이므로\n$$a(2-1)^2+2\\cdot 2+3=9 \\implies a+7=9 \\implies a=2$$\n따라서 $R_1(x)=2(x-1)^2+2x+3=2x^2-2x+5$이다.\n이제 양변에 $(x+2)$를 곱하면\n$$(x+2)f(x)=(x-1)^2(x-2)(x+2)Q(x)+(x+2)(2x^2-2x+5)$$\n여기서 $(x+2)(2x^2-2x+5)=2x^3+2x^2+x+10$을 $(x-1)^2(x-2)=x^3-4x^2+5x-2$로 나누면\n$$2x^3+2x^2+x+10=2(x^3-4x^2+5x-2)+(10x^2-9x+14)$$\n이므로 $R(x)=10x^2-9x+14$이다.\n따라서 $R(0)=14$이다.",
    "questionPlan": {
      "reason": "이차식과 일차식 나머지 조건으로 f(x)의 삼차식 나머지를 구한 뒤 (x+2)f(x)의 나머지 R(0)을 구하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "R_1(x)=2x^2-2x+5를 먼저 구하고 (x+2)R_1(x)를 (x-1)^2(x-2)로 나눈 나머지 R(x)=10x^2-9x+14에서 R(0)=14를 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인수 $(x-1)^2(x-2)$와 곱해지는 식 $(x+2)$를 새로 구성해 $(x+2)R_1(x)$의 나눗셈 후 $R(0)=14$를 구하게 했다.",
    "primaryMethod": "$f(x)=(x-1)^2(x-2)Q(x)+a(x-1)^2+2x+3$에서 $f(2)=9$로 $a=2$를 구한다.",
    "decisiveStep": "$(x+2)(2x^2-2x+5)$를 $(x-1)^2(x-2)$로 나눈 나머지 $R(x)=10x^2-9x+14$에서 $R(0)=14$를 얻는다.",
    "crossConceptKeys": [
      "CC_POLYNOMIAL_DIVISION"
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
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "standardUnit": "이차방정식과 이차함수",
    "standardUnitOrder": 5,
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "이차방정식과 이차함수 > 절댓값 이차함수와 직선의 교점",
    "tags": [
      "이차함수",
      "절댓값",
      "직선",
      "교점 개수",
      "판별식"
    ],
    "content": "함수 $f(x)=|x^2-4x-5|$의 그래프와 직선 $y=x+k$가 서로 다른 네 점에서 만나도록 하는 모든 정수 $k$의 값의 합은? [4.7점]",
    "choices": [
      "$24$",
      "$25$",
      "$26$",
      "$27$",
      "$28$"
    ],
    "answer": "④",
    "solution": "$x^2-4x-5=(x+1)(x-5)$이므로 함수 $f(x)$의 그래프는 $x<-1$ 또는 $x>5$에서 $y=x^2-4x-5$, $-1\\le x\\le 5$에서 $y=-x^2+4x+5$이다.\n직선 $y=x+k$가 함수 $y=f(x)$의 그래프와 서로 다른 네 점에서 만나려면 다음 두 경계 사이를 지나야 한다.\n(1) 직선 $y=x+k$가 점 $(-1, 0)$을 지날 때: $0=-1+k \\implies k=1$\n(2) 직선 $y=x+k$가 위로 볼록한 부분 $y=-x^2+4x+5$ ($-1\\le x\\le 5$)에 접할 때:\n$$-x^2+4x+5=x+k \\implies x^2-3x+k-5=0$$\n판별식 $D=(-3)^2-4(k-5)=29-4k=0 \\implies k=\\frac{29}{4}$ (이때 접점 $x=\\frac{3}{2}$은 $-1<x<5$에 속한다.)\n따라서 서로 다른 네 점에서 만나도록 하는 $k$의 범위는 $1<k<\\dfrac{29}{4}$이므로 정수 $k$는 $2, 3, 4, 5, 6, 7$이다.\n모든 정수 $k$의 값의 합은 $2+3+4+5+6+7=27$이다.",
    "questionPlan": {
      "engine": "polynomial-spike-v1",
      "plotType": "2D_FUNCTION_PLOT",
      "domain": [
        -3,
        7
      ],
      "range": [
        -2,
        12
      ],
      "curves": [
        {
          "id": "f",
          "expr": "Math.abs(x*x - 4*x - 5)",
          "color": "#111111",
          "label": "y = |x^2-4x-5|"
        },
        {
          "id": "l",
          "expr": "x + 4",
          "color": "#2563eb",
          "style": "dashed",
          "label": "y = x+k"
        }
      ],
      "points": [
        {
          "x": -1,
          "y": 0,
          "label": "-1"
        },
        {
          "x": 5,
          "y": 0,
          "label": "5"
        }
      ],
      "mode": "OK"
    },
    "solutionPlan": {
      "engine": "piecewise-polynomial-spike-v1",
      "plotType": "2D_FUNCTION_PLOT",
      "domain": [
        -3,
        7
      ],
      "range": [
        -2,
        12
      ],
      "curves": [
        {
          "id": "f_out1",
          "expr": "x*x - 4*x - 5",
          "domain": [
            -3,
            -1
          ],
          "color": "#111111"
        },
        {
          "id": "f_in",
          "expr": "-x*x + 4*x + 5",
          "domain": [
            -1,
            5
          ],
          "color": "#111111"
        },
        {
          "id": "f_out2",
          "expr": "x*x - 4*x - 5",
          "domain": [
            5,
            7
          ],
          "color": "#111111"
        },
        {
          "id": "l_low",
          "expr": "x + 1",
          "color": "#dc2626",
          "style": "dashed",
          "label": "k=1"
        },
        {
          "id": "l_high",
          "expr": "x + 7.25",
          "color": "#2563eb",
          "style": "dashed",
          "label": "k=29/4"
        }
      ],
      "points": [
        {
          "x": -1,
          "y": 0,
          "label": "(-1,0)"
        },
        {
          "x": 5,
          "y": 0,
          "label": "(5,0)"
        },
        {
          "x": 1.5,
          "y": 8.75,
          "label": "접점"
        }
      ],
      "mode": "OK"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값 포물선을 $f(x)=|x^2-4x-5|$로, 직선을 기울기 양수 $y=x+k$로 바꾸어 $1<k<\\frac{29}{4}$에서 정수 $k$의 합 $27$을 구하게 했다.",
    "primaryMethod": "$(-1, 0)$을 지나는 경계 $k=1$과 $y=-x^2+4x+5$에 접하는 경계 $k=\\frac{29}{4}$를 구한다.",
    "decisiveStep": "$1<k<\\frac{29}{4}$인 정수 $2, 3, 4, 5, 6, 7$의 합 $27$을 계산한다.",
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_DISTINCT_REAL_ROOTS"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-035",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 4.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-13",
    "standardUnit": "이차함수의 활용",
    "standardUnitOrder": 13,
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "category": "이차함수의 활용 > 축 위치 분류와 최댓값 조건",
    "tags": [
      "이차함수",
      "대칭축",
      "제한된 범위",
      "최솟값"
    ],
    "content": "$2\\le x\\le 5$에서 이차함수 $y=-(x-a)^2+b$의 최댓값이 $4$일 때, 두 실수 $a, b$에 대하여 $a+b$의 최솟값은? [4.8점]",
    "choices": [
      "$\\dfrac{21}{4}$",
      "$\\dfrac{23}{4}$",
      "$6$",
      "$\\dfrac{25}{4}$",
      "$\\dfrac{27}{4}$"
    ],
    "answer": "②",
    "solution": "이차함수 $y=-(x-a)^2+b$의 그래프는 위로 볼록하고 대칭축은 $x=a$이다.\n$2\\le x\\le 5$에서의 최댓값이 $4$이므로 $a$의 값에 따라 세 경우로 나누어 $b$를 $a$로 나타내면 다음과 같다.\n(1) $a<2$일 때: $x=2$에서 최댓값을 가지므로 $-(2-a)^2+b=4 \\implies b=(a-2)^2+4$\n$$a+b=a^2-3a+8=\\left(a-\\frac{3}{2}\\right)^2+\\frac{23}{4}$$\n$a=\\frac{3}{2}<2$일 때 최솟값 $\\dfrac{23}{4}$를 갖는다.\n(2) $2\\le a\\le 5$일 때: $x=a$에서 최댓값을 가지므로 $b=4$이고 $a+b=a+4\\ge 6$이다.\n(3) $a>5$일 때: $x=5$에서 최댓값을 가지므로 $b=(a-5)^2+4$이고 $a+b=(a-5)^2+a+4>9$이다.\n(1)~(3)에서 $\\dfrac{23}{4}<6<9$이므로 $a+b$의 최솟값은 $\\dfrac{23}{4}$이다.",
    "questionPlan": {
      "reason": "구간 2<=x<=5에서 꼭짓점이 미지수 (a, b)인 위로 볼록한 이차함수의 최댓값이 4일 때 a+b의 최솟값을 구하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "대칭축 a의 구간별(a<2, 2<=a<=5, a>5) 최댓값 조건으로 b를 표현해 a+b의 최솟값 23/4를 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "구간을 $2\\le x\\le 5$, 최댓값을 $4$로 바꾸어 $a<2$ 구간에서 $a=\\frac{3}{2}$일 때 최솟값 $\\frac{23}{4}$이 나오도록 설계했다.",
    "primaryMethod": "대칭축 $a$의 위치를 $a<2$, $2\\le a\\le 5$, $a>5$로 분류해 각각의 $b$를 구한다.",
    "decisiveStep": "$a<2$에서 $a+b=(a-\\frac{3}{2})^2+\\frac{23}{4}$의 최솟값 $\\frac{23}{4}$이 전체 최솟값임을 확인한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "CASE_BRANCH",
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
    "points": 4.9,
    "questionType": "객관식",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "standardUnit": "나머지정리와 인수분해",
    "standardUnitOrder": 2,
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": "H15-SA-02-REMAINDER_FACTOR",
    "category": "나머지정리와 인수분해 > 다항식 추론과 항등식",
    "tags": [
      "다항식",
      "인수정리",
      "항등식"
    ],
    "content": "삼차다항식 $P(x)$와 일차다항식 $Q(x)$가 다음 조건을 만족시킬 때, $P(3)-Q(2)$의 값은? (단, $Q(0)>0$) [4.9점]<br><br><조건><br>(가) $P(x)Q(x)$는 $(x^2-4x+5)(x-2)$로 나누어떨어진다.<br>(나) 모든 실수 $x$에 대하여 $P(x)+\\{Q(x)\\}^2=x^3-2x^2+17x-9$이다.",
    "choices": [
      "$-3$",
      "$-1$",
      "$1$",
      "$3$",
      "$5$"
    ],
    "answer": "①",
    "solution": "조건 (가)에서 $x^2-4x+5$는 실수 범위에서 인수분해되지 않는 이차식이고 $Q(x)$는 일차다항식이므로, $P(x)$는 $x^2-4x+5$로 나누어떨어진다.\n또한 $P(x)Q(x)$가 $x-2$로 나누어떨어지므로 $P(2)=0$ 또는 $Q(2)=0$이다.\n(i) $Q(2)=0$인 경우: $Q(x)=k(x-2)$ ($k\\ne 0$, $Q(0)=-2k>0$이므로 $k<0$)라 하면 조건 (나)에서\n$$P(x)=x^3-2x^2+17x-9-k^2(x-2)^2=x^3-(k^2+2)x^2+(4k^2+17)x-(4k^2+9)$$\n$P(x)$가 $x^2-4x+5$로 나누어떨어지므로 나눗셈을 하면\n$$P(x)=(x^2-4x+5)(x+2-k^2)+20x+k^2-19$$\n모든 실수 $k$에 대하여 $20\\ne 0$이므로 성립하지 않는다.\n(ii) $P(2)=0$인 경우: $P(x)$는 $(x^2-4x+5)(x-2)$로 나누어떨어지고 삼차다항식이므로 최고차항의 계수를 $a$라 하면 조건 (나)의 우변 최고차항 계수가 $1$이고 $\\{Q(x)\\}^2$은 이차식이므로 $a=1$이다.\n따라서\n$$P(x)=(x^2-4x+5)(x-2)=x^3-6x^2+13x-10$$\n이를 조건 (나)에 대입하면\n$$\\{Q(x)\\}^2=(x^3-2x^2+17x-9)-(x^3-6x^2+13x-10)=4x^2+4x+1=(2x+1)^2$$\n$Q(0)>0$이므로 $Q(x)=2x+1$이다.\n따라서 $P(3)=(9-12+5)(3-2)=2$, $Q(2)=5$이므로 $P(3)-Q(2)=2-5=-3$이다.",
    "questionPlan": {
      "reason": "삼차다항식 P(x)와 일차다항식 Q(x)의 나누어떨어짐과 항등식 조건으로 P(3)-Q(2)를 구하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "Q(2)=0인 경우가 모순임을 보이고 P(x)=(x^2-4x+5)(x-2)와 Q(x)=2x+1을 확정해 -3을 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "나누어지는 식 $(x^2-4x+5)(x-2)$와 일차식 $Q(x)=2x+1$을 새로 구성해 $Q(2)=0$의 모순 배제 후 $P(3)-Q(2)=-3$을 구하게 했다.",
    "primaryMethod": "기약이차식 $x^2-4x+5$가 $P(x)$를 나눔을 파악하고 $Q(2)=0$인 경우의 모순을 확인한다.",
    "decisiveStep": "$P(x)=(x^2-4x+5)(x-2)$에서 $\\{Q(x)\\}^2=(2x+1)^2$ ($Q(0)>0$)을 얻어 $P(3)-Q(2)=-3$을 계산한다.",
    "crossConceptKeys": [
      "CC_FACTOR_THEOREM"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-011",
    "problemTypeKey": null,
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
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "standardUnit": "이차방정식과 이차함수",
    "standardUnitOrder": 5,
    "subUnitKey": "H15-SA-05-DISCRIMINANT",
    "conceptClusterKey": "H15-SA-05-DISCRIMINANT",
    "category": "이차방정식과 이차함수 > 중근 조건과 최고차항 계수",
    "tags": [
      "서술형",
      "이차방정식",
      "중근",
      "판별식"
    ],
    "content": "[서술형 1] $x$에 대한 이차방정식 $(m+2)x^2-2(m-1)x+m-3=0$이 중근을 갖도록 하는 실수 $m$의 값과 그때의 중근을 구하는 과정 및 정답을 바르게 서술하시오. [6.0점]",
    "choices": [],
    "answer": "$m=7$, 중근 $x=\\dfrac{2}{3}$",
    "solution": "$x$에 대한 이차방정식이므로 $x^2$의 계수는 $0$이 아니어야 한다.\n$$m+2\\ne 0 \\implies m\\ne -2$$\n이차방정식이 중근을 가지려면 판별식 $D=0$이어야 하므로\n$$\\frac{D}{4}=(m-1)^2-(m+2)(m-3)=0$$\n좌변을 전개하여 정리하면\n$$(m^2-2m+1)-(m^2-m-6)=-m+7=0 \\implies m=7$$\n$m=7$은 $m\\ne -2$를 만족시키며, 이를 원래 방정식에 대입하면\n$$9x^2-12x+4=0 \\implies (3x-2)^2=0$$\n따라서 구하는 실수 $m$의 값은 $7$이고, 그때의 중근은 $x=\\dfrac{2}{3}$이다.",
    "questionPlan": {
      "reason": "x^2의 계수에 미지수 m이 포함된 이차방정식이 중근을 가질 조건으로 m과 중근을 구하는 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "최고차항 계수 m+2!=0 조건과 판별식 D/4=0으로 m=7을 구하고 대입해 중근 x=2/3을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차항 계수 $(m+2)\\ne 0$ 조건과 판별식 $\\frac{D}{4}=0$이 일차방정식 $-m+7=0$으로 정리되어 $m=7$, 중근 $\\frac{2}{3}$을 구하게 했다.",
    "primaryMethod": "이차방정식 조건 $m+2\\ne 0$과 판별식 $\\frac{D}{4}=(m-1)^2-(m+2)(m-3)=0$을 세운다.",
    "decisiveStep": "$m=7$을 방정식에 대입하여 $(3x-2)^2=0$에서 중근 $x=\\frac{2}{3}$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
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
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "standardUnit": "이차방정식과 이차함수",
    "standardUnitOrder": 5,
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "이차방정식과 이차함수 > 두 교점 사이의 거리",
    "tags": [
      "서술형",
      "이차함수",
      "직선",
      "근과 계수의 관계"
    ],
    "content": "[서술형 2] 이차함수 $y=x^2-kx+3$의 그래프와 직선 $y=4x-k$가 서로 다른 두 점에서 만나고, 두 교점의 $x$좌표의 차가 $2\\sqrt{5}$일 때, 모든 실수 $k$의 값을 구하는 과정과 정답을 바르게 서술하시오. [7.0점]",
    "choices": [],
    "answer": "$-2+2\\sqrt{5}, -2-2\\sqrt{5}$",
    "solution": "이차함수 $y=x^2-kx+3$의 그래프와 직선 $y=4x-k$의 교점의 $x$좌표는 연립방정식\n$$x^2-kx+3=4x-k \\implies x^2-(k+4)x+k+3=0$$\n의 실근이다. 두 교점의 $x$좌표를 $\\alpha, \\beta$라 하면 서로 다른 두 점에서 만나므로 판별식 $D>0$이어야 하고, 근과 계수의 관계에 의하여\n$$\\alpha+\\beta=k+4, \\quad \\alpha\\beta=k+3$$\n두 교점의 $x$좌표의 차가 $2\\sqrt{5}$이므로 $|\\alpha-\\beta|=2\\sqrt{5}$이다. 양변을 제곱하면\n$$(\\alpha-\\beta)^2=(\\alpha+\\beta)^2-4\\alpha\\beta=(k+4)^2-4(k+3)=k^2+4k+4=(k+2)^2$$\n이 값이 $(2\\sqrt{5})^2=20$과 같으므로(이때 판별식 $D=(k+2)^2=20>0$이 자동으로 만족된다)\n$$(k+2)^2=20 \\implies k+2=\\pm 2\\sqrt{5} \\implies k=-2\\pm 2\\sqrt{5}$$\n따라서 모든 실수 $k$의 값은 $-2+2\\sqrt{5}$, $-2-2\\sqrt{5}$이다.",
    "questionPlan": {
      "reason": "이차함수와 직선의 두 교점의 x좌표의 차가 2sqrt(5)일 때 실수 k의 값을 구하는 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "연립방정식에서 (alpha-beta)^2=(k+2)^2=20을 세워 판별식 양수 조건 확인 후 k=-2+-2sqrt(5)를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "연립방정식의 판별식이 완전제곱식 $(k+2)^2$이 되도록 계수를 설정해 $k=-2\\pm 2\\sqrt{5}$를 구하게 했다.",
    "primaryMethod": "연립방정식 $x^2-(k+4)x+k+3=0$에서 $(\\alpha-\\beta)^2=(k+4)^2-4(k+3)=(k+2)^2$을 구한다.",
    "decisiveStep": "$(k+2)^2=20$ ($D=20>0$ 만족)을 풀어 $k=-2\\pm 2\\sqrt{5}$를 얻는다.",
    "crossConceptKeys": [
      "CC_ROOT_COEFF",
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_DISTINCT_REAL_ROOTS"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-034",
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
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-06",
    "standardUnit": "이차방정식과 이차함수",
    "standardUnitOrder": 5,
    "subUnitKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "conceptClusterKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "category": "이차방정식과 이차함수 > 대칭성과 방정식의 근",
    "tags": [
      "서술형",
      "이차함수",
      "대칭축",
      "근과 계수의 관계"
    ],
    "content": "[서술형 3] 이차함수 $f(x)$가 다음 조건을 만족시킨다.<br><br>(가) $f(6)=0$<br>(나) 모든 실수 $x$에 대하여 $f(x)\\le f(2)$이다.<br><br>$f(4)=k$라 할 때, $x$에 대한 방정식 $f(x)=kx+4$의 두 실근의 곱이 $-10$일 때, 실수 $k$의 값을 구하는 과정과 정답을 바르게 서술하시오. [7.0점]",
    "choices": [],
    "answer": "$24$",
    "solution": "조건 (나)에서 모든 실수 $x$에 대하여 $f(x)\\le f(2)$이므로 이차함수 $f(x)$는 위로 볼록($a<0$)하고 $x=2$에서 최댓값을 갖는다.\n따라서 $f(x)=a(x-2)^2+q$ ($a<0$)라 놓을 수 있다.\n조건 (가)에서 $f(6)=0$이므로\n$$f(6)=16a+q=0 \\implies q=-16a$$\n즉, $f(x)=a(x-2)^2-16a=ax^2-4ax-12a$이다.\n이때 $f(4)=k$이므로\n$$k=a(4-2)^2-16a=4a-16a=-12a$$\n이제 방정식 $f(x)=kx+4$에 대입하면\n$$ax^2-4ax-12a=kx+4 \\implies ax^2-(4a+k)x-(12a+4)=0$$\n이 방정식의 두 실근의 곱이 $-10$이므로 근과 계수의 관계에 의하여\n$$\\frac{-(12a+4)}{a}=-10 \\implies 12a+4=10a \\implies 2a=-4 \\implies a=-2$$\n$a=-2<0$을 만족시키므로 $k=-12(-2)=24$이다.\n(이때 방정식은 $-2x^2-16x+20=0$, 즉 $x^2+8x-10=0$이고 판별식 $\\frac{D}{4}=16+10=26>0$으로 서로 다른 두 실근을 갖는다.)\n따라서 구하는 실수 $k$의 값은 $24$이다.",
    "questionPlan": {
      "reason": "대칭축 조건과 함숫값 조건으로 이차함수 f(x)를 세우고 방정식 f(x)=kx+4의 두 실근의 곱으로 k를 구하는 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "f(x)=a(x-2)^2-16a와 k=-12a를 구한 뒤 두 실근의 곱 -10 조건에서 a=-2, k=24를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "위로 볼록한 함수 $f(x)\\le f(2)$로 방향을 바꾸고 $f(6)=0$, $f(4)=k$, 두 근의 곱 $-10$으로 $k=24$를 구하게 했다.",
    "primaryMethod": "조건 (가), (나)에서 $f(x)=a(x-2)^2-16a$ ($a<0$)와 $k=-12a$를 세운다.",
    "decisiveStep": "$ax^2-(4a+k)x-(12a+4)=0$의 두 근의 곱 $-10$에서 $a=-2$, $k=24$를 구한다.",
    "crossConceptKeys": [
      "CC_ROOT_COEFF"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-029",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE"
  }
];
