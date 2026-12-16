window.examTitle = "24_매산고_1학기_중간_고1_유사4";
window.examDisplayTitle = "2024 매산고 1학기 중간고사 고1 수학 유사4";
window.examMeta = {
  "stem": "24_매산고_1학기_중간_고1_유사4",
  "sourceArchiveFile": "original/high/h1/1mid/24_매산고_1학기_중간_고1_기출.js",
  "examFolder": "1mid",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 4,
  "questionCount": 20,
  "totalScore": 100.0,
  "ans_seq": [
    1,
    5,
    2,
    1,
    4,
    5,
    3,
    4,
    2,
    1,
    4,
    3,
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
    "points": 3.7,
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
    "category": "다항식의 덧셈과 뺄셈",
    "tags": [
      "다항식의 연산",
      "동류항",
      "계수의 합"
    ],
    "content": "두 다항식 $A=2x^2+3xy-2y^2$, $B=2x^2-3xy+y^2$에 대하여 등식 $2(X-A)=B-X$를 만족시키는 다항식 $X$의 모든 항의 계수의 합은? [3.7점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "①",
    "solution": "등식 $2(X-A)=B-X$를 정리하면 $3X=2A+B$이다.\n$2A+B=2(2x^2+3xy-2y^2)+(2x^2-3xy+y^2)$\n동류항끼리 정리하면 $(4+2)x^2+(6-3)xy+(-4+1)y^2=6x^2+3xy-3y^2$이므로\n$$X=2x^2+xy-y^2$$\n따라서 $X$의 모든 항의 계수의 합은 $2+1+(-1)=2$이다.",
    "questionPlan": {
      "reason": "일차 등식 2(X-A)=B-X에서 다항식 X를 구하고 계수의 합을 계산하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "3X=2A+B에서 X=2x^2+xy-y^2을 구해 계수의 합 2를 계산하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 $X$ 구하기 대신 등식 $2(X-A)=B-X$에서 $X$의 모든 계수의 합 $2$를 구하게 했다.",
    "primaryMethod": "$3X=2A+B$로 정리해 $X=2x^2+xy-y^2$을 구한다.",
    "decisiveStep": "$x^2, xy, y^2$의 계수 $2, 1, -1$을 모두 더해 $2$를 얻는다.",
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
    "points": 3.8,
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
    "category": "나머지정리",
    "tags": [
      "나머지정리",
      "연립일차방정식"
    ],
    "content": "다항식 $P(x)=x^2+ax+b$를 $x-1$로 나누었을 때의 나머지가 $3$이고, $x+2$로 나누었을 때의 나머지가 $9$일 때, $P(x)$를 $x-3$으로 나누었을 때의 나머지는? (단, $a, b$는 상수) [3.8점]",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "⑤",
    "solution": "나머지정리에 의하여 $P(1)=3$, $P(-2)=9$이므로\n$$1+a+b=3 \\implies a+b=2$$\n$$4-2a+b=9 \\implies -2a+b=5$$\n첫째 식에서 둘째 식을 빼면 $3a=-3 \\implies a=-1$이고, $b=3$이다.\n따라서 $P(x)=x^2-x+3$이므로 $x-3$으로 나누었을 때의 나머지는\n$$P(3)=3^2-3+3=9$$",
    "questionPlan": {
      "reason": "나머지정리 두 조건으로 이차식 P(x)를 결정하고 P(3)을 구하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "P(1)=3, P(-2)=9에서 a=-1, b=3을 구해 P(3)=9를 계산하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "나머지의 합 조건 대신 두 일차식 나눗셈 조건으로 $P(x)$를 구해 $P(3)=9$를 묻게 했다.",
    "primaryMethod": "$P(1)=3, P(-2)=9$를 연립해 $a=-1, b=3$을 구한다.",
    "decisiveStep": "$P(x)=x^2-x+3$에 $x=3$을 대입해 나머지 $9$를 구한다.",
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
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
    "category": "복소수의 상등",
    "tags": [
      "복소수",
      "켤레복소수",
      "복소수의 상등"
    ],
    "content": "등식 $(1+i)z+2\\overline{z}=5-i$를 만족시키는 복소수 $z=a+bi$에 대하여 $a^2+b^2$의 값은? (단, $a, b$는 실수이고 $i=\\sqrt{-1}$이다.) [3.9점]",
    "choices": [
      "$17$",
      "$25$",
      "$29$",
      "$34$",
      "$41$"
    ],
    "answer": "②",
    "solution": "$z=a+bi$ ($a, b$는 실수)라 하면 $\\overline{z}=a-bi$이므로 주어진 등식에 대입하면\n$$(1+i)(a+bi)+2(a-bi)=5-i$$\n좌변을 전개하여 실수부분과 허수부분으로 정리하면\n$$(a-b+2a)+(a+b-2b)i=(3a-b)+(a-b)i=5-i$$\n복소수가 서로 같을 조건에 의하여\n$$3a-b=5, \\quad a-b=-1$$\n두 식을 빼면 $2a=6 \\implies a=3$이고, $b=4$이다.\n따라서 $a^2+b^2=3^2+4^2=25$이다.",
    "questionPlan": {
      "reason": "z와 켤레복소수가 포함된 복소수 일차방정식에서 z=a+bi를 구하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "z=a+bi 대입 후 복소수 상등 조건으로 a=3, b=4를 구해 a^2+b^2=25를 계산하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 복소수 나눗셈 실수화 대신 $z$와 $\\overline{z}$가 함께 들어간 복소수 방정식을 풀게 했다.",
    "primaryMethod": "$z=a+bi$, $\\overline{z}=a-bi$를 대입해 실수부분과 허수부분을 비교한다.",
    "decisiveStep": "$3a-b=5, a-b=-1$에서 $a=3, b=4$를 구해 $a^2+b^2=25$를 계산한다.",
    "crossConceptKeys": [
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-024",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "templateKey": "TPL_H1_COMPLEX_CONJUGATE_NORM"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 4,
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
    "category": "근과 계수의 관계",
    "tags": [
      "이차방정식",
      "근과 계수의 관계",
      "분수식"
    ],
    "content": "이차방정식 $x^2-3x+1=0$의 서로 다른 두 근을 $\\alpha, \\beta$라 할 때, $\\dfrac{\\beta}{\\alpha-1}+\\dfrac{\\alpha}{\\beta-1}$의 값은? [4.0점]",
    "choices": [
      "$-4$",
      "$-2$",
      "$2$",
      "$4$",
      "$6$"
    ],
    "answer": "①",
    "solution": "이차방정식의 근과 계수의 관계에 의하여\n$$\\alpha+\\beta=3, \\quad \\alpha\\beta=1$$\n구하는 식을 통분하여 정리하면\n$$\\dfrac{\\beta}{\\alpha-1}+\\dfrac{\\alpha}{\\beta-1}=\\dfrac{\\beta(\\beta-1)+\\alpha(\\alpha-1)}{(\\alpha-1)(\\beta-1)}=\\dfrac{(\\alpha^2+\\beta^2)-(\\alpha+\\beta)}{\\alpha\\beta-(\\alpha+\\beta)+1}$$\n여기서 $\\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta=3^2-2\\cdot 1=7$이므로\n$$\\dfrac{7-3}{1-3+1}=\\dfrac{4}{-1}=-4$$",
    "questionPlan": {
      "reason": "근과 계수의 관계를 이용해 대칭 분수식 β/(α-1)+α/(β-1)의 값을 구하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "통분 후 α+β=3, αβ=1, α^2+β^2=7을 대입해 -4를 계산하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 거듭제곱 합 대신 통분이 필요한 분수 대칭식 $\\dfrac{\\beta}{\\alpha-1}+\\dfrac{\\alpha}{\\beta-1}=-4$를 묻게 했다.",
    "primaryMethod": "주어진 식을 통분해 $(\\alpha^2+\\beta^2)-(\\alpha+\\beta)$와 $\\alpha\\beta-(\\alpha+\\beta)+1$로 나타낸다.",
    "decisiveStep": "$\\alpha+\\beta=3, \\alpha\\beta=1$을 대입해 $\\dfrac{4}{-1}=-4$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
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
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "standardUnit": "여러 가지 방정식",
    "standardUnitOrder": 7,
    "subUnitKey": "H15-SA-07-HIGHER_EQUATION",
    "conceptClusterKey": "H15-SA-07-HIGHER_EQUATION",
    "category": "상반방정식",
    "tags": [
      "고차방정식",
      "상반방정식",
      "치환"
    ],
    "content": "사차방정식 $x^4-7x^3+14x^2-7x+1=0$의 가장 큰 근을 $\\alpha$, 가장 작은 근을 $\\beta$라 할 때, $\\dfrac{\\alpha}{\\beta}$의 값은? [4.1점]",
    "choices": [
      "$5+2\\sqrt{3}$",
      "$7+2\\sqrt{3}$",
      "$6+3\\sqrt{3}$",
      "$7+4\\sqrt{3}$",
      "$8+4\\sqrt{3}$"
    ],
    "answer": "④",
    "solution": "$x=0$은 해가 아니므로 양변을 $x^2$으로 나누어 정리하면\n$$\\left(x^2+\\dfrac{1}{x^2}\\right)-7\\left(x+\\dfrac{1}{x}\\right)+14=0$$\n$x+\\dfrac{1}{x}=t$라 하면 $x^2+\\dfrac{1}{x^2}=t^2-2$이므로\n$$t^2-7t+12=0 \\implies (t-3)(t-4)=0$$\n따라서 $t=3$ 또는 $t=4$이다.\n(1) $x+\\dfrac{1}{x}=3$에서 $x^2-3x+1=0 \\implies x=\\dfrac{3\\pm\\sqrt{5}}{2}$\n(2) $x+\\dfrac{1}{x}=4$에서 $x^2-4x+1=0 \\implies x=2\\pm\\sqrt{3}$\n대소를 비교하면 $2-\\sqrt{3}<\\dfrac{3-\\sqrt{5}}{2}<\\dfrac{3+\\sqrt{5}}{2}<2+\\sqrt{3}$이므로\n$\\alpha=2+\\sqrt{3}$, $\\beta=2-\\sqrt{3}$이다.\n따라서 구하는 값은 $\\dfrac{\\alpha}{\\beta}=\\dfrac{2+\\sqrt{3}}{2-\\sqrt{3}}=(2+\\sqrt{3})^2=7+4\\sqrt{3}$이다.",
    "questionPlan": {
      "reason": "상반방정식의 네 실근 중 최대근과 최소근의 비 α/β를 구하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "x+1/x=t 치환으로 t=3, 4를 구해 네 근의 대소를 비교하고 α/β=7+4√3을 계산하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 무리근의 대소 비교를 통해 최대근·최소근을 판별하고 분모의 유리화로 $\\dfrac{\\alpha}{\\beta}=7+4\\sqrt{3}$을 구하게 했다.",
    "primaryMethod": "$x+\\dfrac{1}{x}=t$로 치환해 $(t-3)(t-4)=0$에서 네 실근을 구한다.",
    "decisiveStep": "네 근의 대소를 비교해 $\\alpha=2+\\sqrt{3}, \\beta=2-\\sqrt{3}$을 확정하고 $\\dfrac{\\alpha}{\\beta}=7+4\\sqrt{3}$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-040",
    "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
    "templateKey": "TPL_H1_HIGHER_SUBSTITUTION_REDUCTION"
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
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "standardUnit": "이차방정식과 이차함수",
    "standardUnitOrder": 5,
    "subUnitKey": "H15-SA-05-DISCRIMINANT",
    "conceptClusterKey": "H15-SA-05-DISCRIMINANT",
    "category": "이차방정식의 판별식",
    "tags": [
      "이차방정식",
      "중근",
      "판별식",
      "최고차항 계수"
    ],
    "content": "이차방정식 $(p-1)x^2+2(p-1)x+3p-7=0$이 중근을 갖도록 하는 실수 $p$의 값은? [4.2점]",
    "choices": [
      "$-1$",
      "$0$",
      "$1$",
      "$2$",
      "$3$"
    ],
    "answer": "⑤",
    "solution": "주어진 방정식이 $x$에 대한 이차방정식이므로 최고차항의 계수 $p-1\\ne 0$, 즉 $p\\ne 1$이어야 한다.\n이차방정식이 중근을 가지므로 판별식을 $D$라 하면\n$$\\dfrac{D}{4}=(p-1)^2-(p-1)(3p-7)=0$$\n$$(p-1)\\{(p-1)-(3p-7)\\}=(p-1)(-2p+6)=0$$\n따라서 $p=1$ 또는 $p=3$인데, $p\\ne 1$이므로 구하는 실수 $p$의 값은 $3$이다.",
    "questionPlan": {
      "reason": "이차방정식의 정의(최고차항 계수≠0)와 중근 판별식 조건을 결합한 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "D/4=(p-1)(-2p+6)=0에서 p=1을 제외하고 p=3만 채택하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 $p$의 합·곱 대신 최고차항 계수 $p-1\\ne 0$ 조건으로 $p=1$을 걸러내게 했다.",
    "primaryMethod": "이차방정식 조건에서 $p\\ne 1$을 먼저 확인하고 판별식 $D/4=0$을 세운다.",
    "decisiveStep": "$(p-1)(-2p+6)=0$의 해 중 $p\\ne 1$인 $p=3$만 선택한다.",
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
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
    "points": 4.3,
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
    "category": "항등식과 계수비교",
    "tags": [
      "항등식",
      "계수비교",
      "미정계수"
    ],
    "content": "모든 실수 $x$에 대하여 등식 $x^2+ax+b=c(x-2)^2+3(x-1)+4$가 항상 성립할 때, 세 상수 $a, b, c$에 대하여 $a+b+c$의 값은? [4.3점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "③",
    "solution": "우변을 전개하여 $x$에 대하여 내림차순으로 정리하면\n$$c(x^2-4x+4)+3x-3+4=cx^2+(-4c+3)x+(4c+1)$$\n모든 실수 $x$에 대하여 성립하는 항등식이므로 양변의 계수를 비교하면\n$$c=1$$\n$$a=-4c+3=-4\\cdot 1+3=-1$$\n$$b=4c+1=4\\cdot 1+1=5$$\n따라서 $a+b+c=-1+5+1=5$이다.",
    "questionPlan": {
      "reason": "이차 항등식의 우변을 전개해 계수비교로 세 상수 a, b, c를 구하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "우변을 cx^2+(-4c+3)x+(4c+1)로 정리해 c=1, a=-1, b=5를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 미정계수 $a, b$ 구조에서 세 상수 $a, b, c$를 계수비교로 순차 결정하게 했다.",
    "primaryMethod": "우변을 $cx^2+(-4c+3)x+(4c+1)$로 전개한다.",
    "decisiveStep": "계수비교로 $c=1, a=-1, b=5$를 구해 $a+b+c=5$를 계산한다.",
    "crossConceptKeys": [
      "CC_COEFFICIENT_COMPARISON"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-007",
    "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
    "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "standardUnit": "여러 가지 방정식",
    "standardUnitOrder": 7,
    "subUnitKey": "H15-SA-07-SUBSTITUTION_SYSTEM",
    "conceptClusterKey": "H15-SA-07-SUBSTITUTION_SYSTEM",
    "category": "연립이차방정식",
    "tags": [
      "연립이차방정식",
      "대칭식",
      "공통해"
    ],
    "content": "$x, y$에 대한 연립방정식 $\\begin{cases} x+y=3 \\\\ ax^2-(a+1)xy+y^2=25 \\end{cases}$의 해가 연립방정식 $\\begin{cases} xy=b \\\\ x^2+y^2=17 \\end{cases}$을 만족시킬 때, 두 실수 $a, b$에 대하여 $a+b$의 값은? (단, $x>y$) [4.3점]",
    "choices": [
      "$-6$",
      "$-5$",
      "$-4$",
      "$-3$",
      "$-2$"
    ],
    "answer": "④",
    "solution": "$x+y=3$과 $x^2+y^2=17$을 연립하면\n$$(x+y)^2-2xy=9-2xy=17 \\implies xy=-4$$\n따라서 $b=xy=-4$이다.\n$x, y$는 이차방정식 $t^2-3t-4=0$의 두 근이므로 $(t-4)(t+1)=0$에서 $x>y$이므로 $x=4, y=-1$이다.\n이를 $ax^2-(a+1)xy+y^2=25$에 대입하면\n$$16a-(a+1)(-4)+1=25 \\implies 20a+5=25 \\implies a=1$$\n따라서 $a+b=1+(-4)=-3$이다.",
    "questionPlan": {
      "reason": "두 연립이차방정식의 공통해 조건에서 대칭식으로 해를 구한 뒤 계수 a, b를 구하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "x+y=3, x^2+y^2=17에서 xy=-4=b와 x=4, y=-1을 구하고 a=1을 계산하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 번째 연립방정식의 조건을 $xy=b$로 전환해 대칭식 해를 구하고 $a+b=-3$을 묻게 했다.",
    "primaryMethod": "$x+y=3$과 $x^2+y^2=17$에서 $b=xy=-4$를 구해 $x=4, y=-1$을 찾는다.",
    "decisiveStep": "$(4, -1)$을 두 번째 식에 대입해 $a=1$을 구하고 $a+b=-3$을 계산한다.",
    "crossConceptKeys": [
      "CC_SIMULTANEOUS_EQUATION",
      "CC_VIETA_FORMULAS_QUADRATIC"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-041",
    "problemTypeKey": "PT_H1_SYSTEM_EQUATION",
    "templateKey": "TPL_H1_SYSTEM_DIRECT"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.4,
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
    "category": "인수정리와 나머지정리",
    "tags": [
      "인수정리",
      "나머지정리",
      "삼차다항식"
    ],
    "content": "다항식 $P(x)=x^3+ax^2+bx+6$이 $x^2-x-2$로 나누어떨어질 때, $P(x)$를 $x-4$로 나누었을 때의 나머지는? (단, $a, b$는 실수) [4.4점]",
    "choices": [
      "$8$",
      "$10$",
      "$12$",
      "$14$",
      "$16$"
    ],
    "answer": "②",
    "solution": "$x^2-x-2=(x-2)(x+1)$이고 $P(x)$가 이로 나누어떨어지므로 인수정리에 의하여 $P(2)=0$, $P(-1)=0$이다.\n$$P(2)=8+4a+2b+6=0 \\implies 2a+b=-7$$\n$$P(-1)=-1+a-b+6=0 \\implies a-b=-5$$\n두 식을 더하면 $3a=-12 \\implies a=-4$이고, $b=1$이다.\n따라서 $P(x)=x^3-4x^2+x+6$이므로 $x-4$로 나누었을 때의 나머지는\n$$P(4)=4^3-4\\cdot 4^2+4+6=64-64+4+6=10$$",
    "questionPlan": {
      "reason": "이차식 나누어떨어짐 조건으로 P(x)를 결정한 뒤 일차식 나눗셈 나머지 P(4)를 구하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "P(2)=0, P(-1)=0에서 a=-4, b=1을 구하고 P(4)=10을 계산하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 $a, b$ 합차에서 한 단계 발전시켜 $P(x)$를 완성한 뒤 $P(4)=10$을 구하게 했다.",
    "primaryMethod": "$P(2)=0, P(-1)=0$을 연립해 $a=-4, b=1$을 구한다.",
    "decisiveStep": "$P(x)=x^3-4x^2+x+6$에 $x=4$를 대입해 나머지 $10$을 구한다.",
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-012",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.5,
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
    "category": "방정식 x^3=1의 허근의 성질",
    "tags": [
      "삼차방정식의 허근",
      "오메가",
      "합답형"
    ],
    "content": "삼차방정식 $x^3=1$의 한 허근을 $\\omega$라 할 때, &lt;보기&gt;에서 옳은 것만을 있는 대로 고른 것은? (단, $\\overline{\\omega}$는 $\\omega$의 켤레복소수이다.) [4.5점]<br><div class='box'><br>&lt;보기&gt;<br>ㄱ. $\\omega+\\dfrac{1}{\\omega}=-1$<br>ㄴ. $\\omega^2+\\overline{\\omega}^2=-1$<br>ㄷ. $(1-\\omega)(1-\\omega^2)(1-\\omega^4)(1-\\omega^5)=9$<br></div>",
    "choices": [
      "ㄱ, ㄴ, ㄷ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ"
    ],
    "answer": "①",
    "solution": "$\\omega$는 $x^3-1=(x-1)(x^2+x+1)=0$의 허근이므로 $\\omega^3=1$, $\\omega^2+\\omega+1=0$이고, 근과 계수의 관계에 의하여 $\\omega+\\overline{\\omega}=-1$, $\\omega\\overline{\\omega}=1$이다.\nㄱ. $\\omega^2+\\omega+1=0$의 양변을 $\\omega$로 나누면 $\\omega+1+\\dfrac{1}{\\omega}=0 \\implies \\omega+\\dfrac{1}{\\omega}=-1$이다. (참)\nㄴ. $\\overline{\\omega}=\\omega^2$이고 $\\omega^3=1$이므로 $\\omega^2+\\overline{\\omega}^2=\\omega^2+\\omega^4=\\omega^2+\\omega=-1$이다. (참)\nㄷ. $\\omega^4=\\omega$, $\\omega^5=\\omega^2$이므로 주어진 식은 $\\{(1-\\omega)(1-\\omega^2)\\}^2$이다.\n$(1-\\omega)(1-\\omega^2)=1-(\\omega+\\omega^2)+\\omega^3=1-(-1)+1=3$이므로 $3^2=9$이다. (참)\n따라서 옳은 것은 ㄱ, ㄴ, ㄷ이다.",
    "questionPlan": {
      "reason": "x^3=1의 한 허근 ω의 역수, 켤레제곱합, 다항식 곱 성질을 판별하는 합답형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "ω^3=1과 ω^2+ω+1=0을 이용해 ㄱ, ㄴ, ㄷ의 좌변을 각각 -1, -1, 9로 계산하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "역수합 $\\omega+\\frac{1}{\\omega}$, 켤레제곱합 $\\omega^2+\\overline{\\omega}^2$, 4인수 곱셈을 결합한 새로운 $\\omega$ 합답형으로 구성했다.",
    "primaryMethod": "$\\omega^3=1$과 $\\omega^2+\\omega+1=0$, $\\overline{\\omega}=\\omega^2$을 이용해 ㄱ, ㄴ, ㄷ을 순차 검증한다.",
    "decisiveStep": "$(1-\\omega)(1-\\omega^2)=3$을 두 번 곱해 ㄷ이 $9$임을 확인한다.",
    "crossConceptKeys": [
      "CC_CUBIC_OMEGA_PROPERTIES",
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-025",
    "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
    "templateKey": "TPL_H1_COMPLEX_I_PERIOD"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.6,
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
    "category": "이차함수의 그래프와 x축",
    "tags": [
      "이차함수",
      "x절편",
      "근과 계수의 관계"
    ],
    "content": "이차함수 $y=x^2-(a^2-2a-3)x+3a-3$의 그래프가 $x$축과 서로 다른 두 점에서 만나고, 그 두 교점의 $x$좌표의 합이 $0$일 때, 두 교점 사이의 거리는? (단, $a$는 상수) [4.6점]",
    "choices": [
      "$\\sqrt{6}$",
      "$2\\sqrt{3}$",
      "$4$",
      "$2\\sqrt{6}$",
      "$6$"
    ],
    "answer": "④",
    "solution": "두 교점의 $x$좌표는 이차방정식 $x^2-(a^2-2a-3)x+3a-3=0$의 두 실근이다.\n두 근의 합이 $0$이므로\n$$a^2-2a-3=(a-3)(a+1)=0 \\implies a=3 \\text{ 또는 } a=-1$$\n서로 다른 두 점에서 만나야 하므로 판별식 $D>0$, 즉 상수항 $3a-3<0$이어야 한다.\n$a=3$이면 $y=x^2+6$이 되어 $x$축과 만나지 않고, $a=-1$이면 $y=x^2-6$이 되어 $x=\\pm\\sqrt{6}$에서 만난다.\n따라서 두 교점 $(-\\sqrt{6}, 0)$과 $(\\sqrt{6}, 0)$ 사이의 거리는 $\\sqrt{6}-(-\\sqrt{6})=2\\sqrt{6}$이다.",
    "questionPlan": {
      "reason": "x축 두 교점의 합이 0인 조건에서 서로 다른 두 점 판별로 a를 정하고 교점 거리를 구하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "일차항 계수=0에서 a=3을 버리고 a=-1만 선택해 y=x^2-6의 두 절편 거리 2√6을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a$의 값 자체 대신 판별 조건으로 $a=-1$을 추려낸 뒤 두 교점 사이의 거리 $2\\sqrt{6}$을 묻게 했다.",
    "primaryMethod": "두 근의 합 $=0$에서 $a=3$ 또는 $a=-1$을 구한 뒤 $3a-3<0$ 조건으로 $a=-1$을 확정한다.",
    "decisiveStep": "$y=x^2-6$의 $x$절편 $\\pm\\sqrt{6}$ 사이의 거리 $2\\sqrt{6}$을 구한다.",
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_VIETA_FORMULAS_QUADRATIC"
    ],
    "conditionKeys": [
      "COND_DISTINCT_REAL_ROOTS"
    ],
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
    "points": 4.7,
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
    "category": "이차함수의 그래프와 x축의 접점",
    "tags": [
      "이차함수",
      "판별식",
      "자연수 조건"
    ],
    "content": "자연수 $m$에 대하여 이차함수 $y=x^2-2(m+k)x+4(m-k)^2$의 그래프가 $x$축과 한 점에서 만나도록 하는 양의 실수 $k$의 최솟값은? [4.7점]",
    "choices": [
      "$\\dfrac{1}{6}$",
      "$\\dfrac{1}{4}$",
      "$\\dfrac{1}{3}$",
      "$\\dfrac{1}{2}$",
      "$1$"
    ],
    "answer": "③",
    "solution": "이차함수 $y=x^2-2(m+k)x+4(m-k)^2$의 그래프가 $x$축과 한 점에서 만나려면 이차방정식 $x^2-2(m+k)x+4(m-k)^2=0$의 판별식 $D=0$이어야 한다.\n$$\\dfrac{D}{4}=(m+k)^2-4(m-k)^2=0$$\n합차 공식을 이용하면\n$$\\{(m+k)-2(m-k)\\}\\{(m+k)+2(m-k)\\}=(3k-m)(3m-k)=0$$\n따라서 $k=\\dfrac{m}{3}$ 또는 $k=3m$이다.\n$m$이 자연수이므로 $k$의 최솟값은 $m=1$일 때 $k=\\dfrac{1}{3}$이다.",
    "questionPlan": {
      "reason": "x축과 접할 조건 D/4=0을 합차로 인수분해해 자연수 m에 따른 양수 k의 최솟값을 구하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "(3k-m)(3m-k)=0에서 k=m/3 또는 3m을 구하고 m=1일 때 최솟값 1/3을 찾는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차항 부호를 반전하고 상수항 계수를 $4(m-k)^2$으로 설정해 $k=\\dfrac{m}{3}$에서 최솟값 $\\dfrac{1}{3}$을 찾게 했다.",
    "primaryMethod": "$D/4=(m+k)^2-4(m-k)^2=0$을 합차로 인수분해한다.",
    "decisiveStep": "$k=\\dfrac{m}{3}$ 또는 $k=3m$ 중 자연수 $m=1$일 때 최솟값 $\\dfrac{1}{3}$을 구한다.",
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER",
      "COND_POSITIVE_REAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-034",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY"
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.8,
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
    "category": "몫과 나머지가 같은 다항식 나눗셈",
    "tags": [
      "나머지정리",
      "항등식",
      "삼차다항식"
    ],
    "content": "삼차다항식 $f(x)$가 다음 조건을 모두 만족시킬 때, $f(3)$의 값은? [4.8점]<br><div class='box'><br>(가) 다항식 $f(x)$를 $(x-2)(x+1)$로 나누었을 때의 몫과 나머지가 서로 같다.<br>(나) 다항식 $f(2x-1)$을 $(x-1)^2$으로 나누었을 때의 나머지는 $-16x+22$이다.<br></div>",
    "choices": [
      "$-18$",
      "$-16$",
      "$-14$",
      "$-12$",
      "$-10$"
    ],
    "answer": "⑤",
    "solution": "조건 (가)에서 $f(x)$는 삼차다항식이고 나누는 식이 이차식이므로 몫과 나머지는 모두 일차식 $ax+b$ ($a\\ne 0$)이다.\n$$f(x)=(x-2)(x+1)(ax+b)+(ax+b)=(ax+b)(x^2-x-1)$$\n조건 (나)에서 $x-1=t$라 하면 $x=t+1$, $2x-1=2t+1$이고, $-16x+22=-16(t+1)+22=-16t+6$이다.\n$f(2x-1)=\\{2a(t+1)-a+b\\}\\{(2t+1)^2-(2t+1)-1\\}=(2at+a+b)(4t^2+2t-1)$을 $t^2$으로 나누었을 때의 나머지는 일차 이하의 항이므로\n$$(a+b)(2t-1)+2at(-1)=\\{2(a+b)-2a\\}t-(a+b)=2bt-(a+b)$$\n(잠깐 검산: $2(a+b)-2a=2b$이므로 $2bt-(a+b)=-16t+6$에서 $b=-8$, $a+b=-6 \\implies a=2$이다.)\n따라서 $f(x)=(2x-8)(x^2-x-1)$이므로\n$$f(3)=(2\\cdot 3-8)(3^2-3-1)=(-2)\\cdot 5=-10$$",
    "questionPlan": {
      "reason": "삼차식 f(x)의 몫과 나머지가 같은 조건과 치환 나머지 일차식 조건을 결합한 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "f(x)=(ax+b)(x^2-x-1)로 묶은 뒤 x-1=t 치환 전개로 b=-8, a=2를 구해 f(3)=-10을 계산하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "조건 (나)의 나머지를 상수 대신 일차식 $-16x+22$로 주어 $t^2$ 나눗셈의 일차항까지 비교하게 했다.",
    "primaryMethod": "$f(x)=(ax+b)(x^2-x-1)$로 묶고 $x-1=t$로 치환해 $t^2$ 미만 항의 계수를 비교한다.",
    "decisiveStep": "$2b=-16, -(a+b)=6$에서 $a=2, b=-8$을 구해 $f(3)=-10$을 계산한다.",
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-010",
    "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
    "templateKey": null
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.8,
    "questionType": "객관식",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "standardUnit": "여러 가지 방정식",
    "standardUnitOrder": 7,
    "subUnitKey": "H15-SA-07-SUBSTITUTION_SYSTEM",
    "conceptClusterKey": "H15-SA-07-SUBSTITUTION_SYSTEM",
    "category": "삼차방정식의 근과 계수의 관계",
    "tags": [
      "삼차방정식",
      "근과 계수의 관계",
      "곱셈 공식"
    ],
    "content": "서로 다른 세 실수 $\\alpha, \\beta, \\gamma$가 다음 조건을 모두 만족시킬 때, $\\alpha^2+\\beta^2+\\gamma^2+|(\\alpha-\\beta)(\\beta-\\gamma)(\\gamma-\\alpha)|$의 값은? [4.8점]<br><div class='box'><br>(가) $\\alpha+\\beta+\\gamma-(\\alpha\\beta+\\beta\\gamma+\\gamma\\alpha)=3$<br>(나) $\\alpha\\beta+\\beta\\gamma+\\gamma\\alpha-\\alpha\\beta\\gamma=7$<br>(다) $\\alpha+\\beta+\\gamma+\\alpha\\beta\\gamma=-2$<br></div>",
    "choices": [
      "$22$",
      "$24$",
      "$26$",
      "$28$",
      "$30$"
    ],
    "answer": "③",
    "solution": "$S_1=\\alpha+\\beta+\\gamma$, $S_2=\\alpha\\beta+\\beta\\gamma+\\gamma\\alpha$, $S_3=\\alpha\\beta\\gamma$라 하자.\n조건 (가)+(나)에서 $S_1-S_3=10$이고, 조건 (다)에서 $S_1+S_3=-2$이므로\n두 식을 더하면 $2S_1=8 \\implies S_1=4$, $S_3=-6$이고, (가)에서 $S_2=1$이다.\n따라서 $\\alpha, \\beta, \\gamma$는 삼차방정식 $t^3-4t^2+t+6=0$의 세 실근이다.\n$t=-1$을 대입하면 $-1-4-1+6=0$이므로 인수분해하면\n$$(t+1)(t^2-5t+6)=(t+1)(t-2)(t-3)=0$$\n세 실근은 $-1, 2, 3$이다.\n그러므로 $\\alpha^2+\\beta^2+\\gamma^2=(-1)^2+2^2+3^2=14$이고,\n$|(\\alpha-\\beta)(\\beta-\\gamma)(\\gamma-\\alpha)|=|(-1-2)(2-3)(3-(-1))|=|(-3)(-1)(4)|=12$이다.\n따라서 구하는 값은 $14+12=26$이다.",
    "questionPlan": {
      "reason": "대칭식 S1, S2, S3의 세 선형결합에서 삼차방정식을 세워 세 실근을 구하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "S1=4, S2=1, S3=-6으로부터 t^3-4t^2+t+6=0의 세 근 -1, 2, 3을 구해 14+12=26을 계산하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 근 $-1, 2, 3$에 해당하는 새로운 대칭식 조합을 구성해 삼차방정식을 역추적하게 했다.",
    "primaryMethod": "$S_1, S_2, S_3$에 대한 연립방정식을 풀어 $t^3-4t^2+t+6=0$을 세운다.",
    "decisiveStep": "세 근 $-1, 2, 3$을 구해 제곱합 $14$와 차의 곱 절댓값 $12$를 더한 $26$을 얻는다.",
    "crossConceptKeys": [
      "CC_SIMULTANEOUS_EQUATION"
    ],
    "conditionKeys": [
      "COND_DISTINCT_REAL_ROOTS"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-042",
    "problemTypeKey": "PT_H1_SYSTEM_EQUATION",
    "templateKey": "TPL_H1_SYSTEM_BRANCH_COMMON_ROOT"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.9,
    "questionType": "객관식",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "standardUnit": "이차함수의 활용",
    "standardUnitOrder": 13,
    "subUnitKey": "H15-SA-08-INEQUALITY_APPLICATION",
    "conceptClusterKey": "H15-SA-08-INEQUALITY_APPLICATION",
    "category": "두 이차함수의 선형결합과 최대·최소",
    "tags": [
      "이차함수",
      "사다리꼴 넓이",
      "최댓값",
      "최솟값"
    ],
    "content": "오른쪽 그림과 같이 양수 $a$에 대하여 꼭짓점이 $A(-3, -a)$이고 점 $B(1, 0)$을 지나는 이차함수 $y=f(x)$의 그래프와 꼭짓점이 $C(1, 3a)$인 이차함수 $y=g(x)$의 그래프가 있다. 점 $A$에서 $x$축에 내린 수선의 발을 $D$라 할 때, 사각형 $ABCD$의 넓이는 $16$이다. 이차함수 $y=g(x)$의 그래프가 $y$축과 만나는 점이 선분 $CD$ 위에 있을 때, $-2\\le t\\le 3$을 만족시키는 실수 $t$에 대하여 $8f(t)-2g(t)$의 최댓값과 최솟값의 합은? [4.9점]",
    "choices": [
      "$2$",
      "$4$",
      "$6$",
      "$8$",
      "$10$"
    ],
    "answer": "②",
    "solution": "그림에서 $D(-3, 0)$이므로 사각형 $ABCD$는 $AD\\parallel BC$인 사다리꼴이다.\n$AD=a$, $BC=3a$, 높이 $BD=1-(-3)=4$이므로 사각형 $ABCD$의 넓이는\n$$\\dfrac{1}{2}(a+3a)\\cdot 4=8a=16 \\implies a=2$$\n따라서 $A(-3, -2)$, $B(1, 0)$, $C(1, 6)$, $D(-3, 0)$이다.\n$f(x)=p(x+3)^2-2$가 $B(1, 0)$을 지나므로 $16p-2=0 \\implies p=\\dfrac{1}{8}$이고,\n$$8f(x)=(x+3)^2-16=x^2+6x-7$$\n한편 직선 $CD$는 $D(-3, 0)$과 $C(1, 6)$을 지나므로 $y=\\dfrac{3}{2}(x+3)$이고, $y$축과의 교점은 $\\left(0, \\dfrac{9}{2}\\right)$이다.\n$g(x)=q(x-1)^2+6$이 $\\left(0, \\dfrac{9}{2}\\right)$를 지나므로 $q+6=\\dfrac{9}{2} \\implies q=-\\dfrac{3}{2}$이고,\n$$2g(x)=-3(x-1)^2+12=-3x^2+6x+9$$\n그러므로 $8f(t)-2g(t)=(t^2+6t-7)-(-3t^2+6t+9)=4t^2-16$이다.\n$-2\\le t\\le 3$에서 최솟값은 $t=0$일 때 $-16$, 최댓값은 $t=3$일 때 $4\\cdot 9-16=20$이므로\n최댓값과 최솟값의 합은 $20+(-16)=4$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "multi-curve-figure-v1",
      "planPath": "24_매산고_1학기_중간_고1_유사4_plans/q15-problem.plan.json"
    },
    "solutionPlan": {
      "reason": "사다리꼴 넓이 8a=16에서 a=2를 구해 f, g를 결정하고 8f(t)-2g(t)=4t^2-16의 최대·최소 합 4를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "좌표와 넓이 조건을 새로 설계해 $8f(t)-2g(t)=4t^2-16$의 일차항이 소거되도록 구성했다.",
    "primaryMethod": "사다리꼴 $ABCD$의 넓이 $8a=16$에서 $a=2$를 구해 $f(x), g(x)$를 완전히 결정한다.",
    "decisiveStep": "$8f(t)-2g(t)=4t^2-16$의 $-2\\le t\\le 3$에서의 최댓값 $20$과 최솟값 $-16$을 더한다.",
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_POSITIVE_REAL",
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "image": "assets/images/24_매산고_1학기_중간_고1_유사4/q15-problem.svg",
    "rpmPrimaryRecordId": "H1-RPM-051",
    "problemTypeKey": "PT_ABSOLUTE_INEQUALITY_EXTREMUM",
    "templateKey": null
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4,
    "questionType": "단답형",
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
    "category": "이차방정식의 판별식",
    "tags": [
      "단답형",
      "판별식",
      "허근",
      "자연수 조건"
    ],
    "content": "[단답형 1] $x$에 대한 이차방정식 $x^2-2(k-3)x+k^2-4k-1=0$이 허근을 갖도록 하는 가장 작은 자연수 $k$의 값을 구하시오. [4.0점]",
    "choices": [],
    "answer": "$6$",
    "solution": "이차방정식이 허근을 가지므로 판별식을 $D$라 하면 $D<0$이어야 한다.\n$$\\dfrac{D}{4}=(k-3)^2-(k^2-4k-1)=k^2-6k+9-k^2+4k+1=-2k+10<0$$\n따라서 $2k>10 \\implies k>5$이므로 가장 작은 자연수 $k$의 값은 $6$이다.",
    "questionPlan": {
      "reason": "이차방정식의 허근 조건 D/4<0으로부터 자연수 k의 최솟값을 구하는 단답형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "D/4=-2k+10<0에서 k>5를 얻어 최소 자연수 6을 구하는 단답형 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실근 합 조건에서 부등호 방향을 반전해 허근을 갖도록 하는 최소 자연수 $k=6$을 묻게 했다.",
    "primaryMethod": "판별식 $D/4=(k-3)^2-(k^2-4k-1)<0$을 세운다.",
    "decisiveStep": "$-2k+10<0 \\implies k>5$에서 가장 작은 자연수 $6$을 구한다.",
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-028",
    "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
    "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 5,
    "questionType": "단답형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "standardUnit": "여러 가지 방정식",
    "standardUnitOrder": 7,
    "subUnitKey": "H15-SA-07-HIGHER_EQUATION",
    "conceptClusterKey": "H15-SA-07-HIGHER_EQUATION",
    "category": "삼차방정식의 근의 개수",
    "tags": [
      "단답형",
      "삼차방정식",
      "중근",
      "인수정리"
    ],
    "content": "[단답형 2] 삼차방정식 $x^3+(a-9)x-3a=0$의 서로 다른 실근의 개수가 $2$가 되도록 하는 실수 $a$의 값을 모두 구하시오. [5.0점]",
    "choices": [],
    "answer": "$-18, \\dfrac{9}{4}$",
    "solution": "주어진 삼차방정식의 좌변에 $x=3$을 대입하면 $27+3(a-9)-3a=0$이므로 $x-3$을 인수로 갖는다.\n조립제법으로 인수분해하면\n$$(x-3)(x^2+3x+a)=0$$\n서로 다른 실근의 개수가 $2$가 되는 경우는 다음 두 가지이다.\n(1) 이차방정식 $x^2+3x+a=0$이 $x=3$을 근으로 갖고 다른 한 근이 $3$이 아닌 경우:\n$3^2+3\\cdot 3+a=0 \\implies a=-18$ (이때 다른 한 근은 $-6\\ne 3$이므로 성립)\n(2) 이차방정식 $x^2+3x+a=0$이 $3$이 아닌 중근을 갖는 경우:\n판별식 $D=3^2-4a=0 \\implies a=\\dfrac{9}{4}$ (이때 중근은 $-\\dfrac{3}{2}\\ne 3$이므로 성립)\n따라서 구하는 실수 $a$의 값은 $-18, \\dfrac{9}{4}$이다.",
    "questionPlan": {
      "reason": "삼차방정식을 (x-3)(x^2+3x+a)=0으로 인수분해해 실근 2개 조건을 두 경우로 나누어 푸는 단답형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "x=3 대입과 중근 판별 D=0 두 경우를 나누어 a=-18, 9/4를 구하는 단답형 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인수를 $x-3$으로 바꾸어 $x^2+3x+a=0$의 $3$ 대입과 판별식 $D=0$ 두 분기를 모두 검증하게 했다.",
    "primaryMethod": "$x=3$을 인수로 뽑아 $(x-3)(x^2+3x+a)=0$으로 인수분해한다.",
    "decisiveStep": "$x=3$을 근으로 갖는 경우($a=-18$)와 $3$이 아닌 중근을 갖는 경우($a=\\frac{9}{4}$)를 각각 구한다.",
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-039",
    "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
    "templateKey": "TPL_H1_HIGHER_FACTOR_ROOT"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 6,
    "questionType": "단답형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "standardUnit": "복소수",
    "standardUnitOrder": 4,
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H15-SA-04-COMPLEX_OPERATION",
    "category": "복소수와 켤레복소수의 대칭 합",
    "tags": [
      "단답형",
      "복소수",
      "켤레복소수",
      "세제곱근"
    ],
    "content": "[단답형 3] 복소수 $z=a+bi$ ($a\\ne 0, b>0$)에 대하여 $z^2-\\overline{z}=0$일 때, $\\dfrac{1}{z^2+1}+\\dfrac{1}{z^4+1}+\\cdots+\\dfrac{1}{z^{28}+1}+\\dfrac{1}{\\overline{z}^2+1}+\\dfrac{1}{\\overline{z}^4+1}+\\cdots+\\dfrac{1}{\\overline{z}^{28}+1}$의 값을 구하시오. (단, $i=\\sqrt{-1}$이고, $\\overline{z}$는 $z$의 켤레복소수이다.) [6.0점]",
    "choices": [],
    "answer": "$14$",
    "solution": "$z^2=\\overline{z}$의 양변에 절댓값을 취하면 $|z|^2=|\\overline{z}|=|z|$이고 $a\\ne 0$이므로 $|z|=1$, 즉 $z\\overline{z}=1$이다.\n따라서 $\\overline{z}=\\dfrac{1}{z}$이고 $z^3=z\\cdot z^2=z\\overline{z}=1$이므로 모든 자연수 $k$에 대하여 $z^{2k}\\ne -1$이다.\n각 자연수 $k$ ($1\\le k\\le 14$)에 대하여 $\\overline{z}^{2k}=\\dfrac{1}{z^{2k}}$을 대입하면\n$$\\dfrac{1}{z^{2k}+1}+\\dfrac{1}{\\overline{z}^{2k}+1}=\\dfrac{1}{z^{2k}+1}+\\dfrac{1}{\\frac{1}{z^{2k}}+1}=\\dfrac{1}{z^{2k}+1}+\\dfrac{z^{2k}}{z^{2k}+1}=1$$\n$k=1$부터 $14$까지 총 $14$쌍의 합이므로 구하는 값은 $14\\times 1=14$이다.",
    "questionPlan": {
      "reason": "z^2=z바 조건에서 z바=1/z임을 유도해 짝수 거듭제곱 14쌍의 분수 합을 구하는 단답형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "z^2k와 z바^2k의 분수 합이 항상 1임을 이용해 14쌍의 합 14를 구하는 단답형 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수를 짝수 거듭제곱 $2, 4, \\dots, 28$로 바꾸어 켤레짝 항등식의 $14$쌍 합을 구하게 했다.",
    "primaryMethod": "$z^2=\\overline{z}$에서 $|z|=1$, 즉 $\\overline{z}=\\dfrac{1}{z}$임을 유도한다.",
    "decisiveStep": "$\\dfrac{1}{z^{2k}+1}+\\dfrac{1}{\\overline{z}^{2k}+1}=1$을 이용해 $k=1\\sim 14$의 합 $14$를 구한다.",
    "crossConceptKeys": [
      "CC_COMPLEX_CONJUGATE_PROPERTIES",
      "CC_CUBIC_OMEGA_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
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
    "points": 10,
    "questionType": "서술형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "standardUnit": "나머지정리와 인수분해",
    "standardUnitOrder": 2,
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": "H15-SA-02-REMAINDER_FACTOR",
    "category": "삼차·사차식 나눗셈의 나머지",
    "tags": [
      "서술형",
      "나머지정리",
      "나눗셈 관계식"
    ],
    "content": "[서술형 1] 다항식 $f(x)$를 $x^2+x+1$로 나누었을 때의 몫을 $g(x)$라 하면 $f(x)$와 $g(x)$는 다음 조건을 만족시킨다. 아래 물음에 답하시오. [총 10.0점]<br><br>(가) 다항식 $f(x)$를 $x^2+x+1$로 나누었을 때의 나머지는 $4x-1$이고, $f(x)$를 $x+1$로 나누었을 때의 나머지는 $-8$이다.<br>(나) $g(1)=3$<br><br>(1) $f(x)$를 $x^3-1$로 나누었을 때의 나머지를 구하는 과정을 서술하시오. [4.0점]<br>(2) $f(x)$를 $(x^2+x+1)(x^2-1)$로 나누었을 때의 나머지를 구하는 과정을 서술하시오. [6.0점]",
    "choices": [],
    "answer": "(1) $3x^2+7x+2$ (2) $3x^3+3x^2+7x-1$",
    "solution": "(1) 조건 (가)에서 $f(x)=(x^2+x+1)g(x)+4x-1$이고, 조건 (나)에서 $g(1)=3$이므로 $g(x)=(x-1)Q(x)+3$으로 놓을 수 있다.\n이를 대입해 정리하면\n$$f(x)=(x^2+x+1)\\{(x-1)Q(x)+3\\}+4x-1=(x^3-1)Q(x)+3(x^2+x+1)+4x-1$$\n$$=(x^3-1)Q(x)+3x^2+7x+2$$\n따라서 $f(x)$를 $x^3-1$로 나누었을 때의 나머지는 $3x^2+7x+2$이다.\n(2) $Q(x)$를 $x+1$로 나누었을 때의 몫을 $P(x)$, 나머지를 $k$라 하면 $Q(x)=(x+1)P(x)+k$이므로\n$$f(x)=(x^3-1)\\{(x+1)P(x)+k\\}+3x^2+7x+2=(x^2+x+1)(x^2-1)P(x)+k(x^3-1)+3x^2+7x+2$$\n조건 (가)에서 $f(-1)=-8$이므로 양변에 $x=-1$을 대입하면\n$$k(-1-1)+3(-1)^2+7(-1)+2=-8 \\implies -2k-2=-8 \\implies k=3$$\n따라서 구하는 나머지는 $3(x^3-1)+3x^2+7x+2=3x^3+3x^2+7x-1$이다.",
    "questionPlan": {
      "reason": "이차식 나눗셈의 몫 g(x) 조건을 이용해 x^3-1과 사차식의 나머지를 단계별로 구하는 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "g(x)=(x-1)Q(x)+3 대입으로 (1) 3x^2+7x+2를 구하고, f(-1)=-8로 (2) 3x^3+3x^2+7x-1을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "나눗셈의 몫과 나머지 조건을 새로 설계해 $x^3-1$ 및 사차식 나머지를 단계적으로 도출하게 했다.",
    "primaryMethod": "$g(x)=(x-1)Q(x)+3$을 대입해 $x^3-1$로 나눈 나머지 $3x^2+7x+2$를 구한다.",
    "decisiveStep": "$Q(x)=(x+1)P(x)+k$를 대입하고 $f(-1)=-8$에서 $k=3$을 구해 사차식 나머지를 완성한다.",
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-010",
    "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
    "templateKey": null
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 10,
    "questionType": "서술형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-13",
    "standardUnit": "이차방정식과 이차함수",
    "standardUnitOrder": 5,
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "category": "제한된 범위에서 이차함수와 직선의 위치 관계",
    "tags": [
      "서술형",
      "이차함수",
      "직선",
      "접선",
      "교점 개수"
    ],
    "content": "[서술형 2] 이차함수 $f(x)=x^2+ax+b$의 그래프가 두 점 $A(-1, 4)$, $B(2, 1)$을 지난다. 아래 물음에 답하시오. [총 10.0점]<br><br>(1) 두 상수 $a, b$의 값을 구하는 과정을 서술하시오. [4.0점]<br>(2) $0\\le x\\le 3$에서 이차함수 $y=f(x)$의 그래프가 실수 $n$의 값에 관계없이 점 $(0, -1)$을 지나는 직선 $y=nx-1$과 서로 다른 두 점에서 만나도록 하는 실수 $n$의 값의 범위를 구하는 과정을 서술하시오. [6.0점]",
    "choices": [],
    "answer": "(1) $a=-2, b=1$ (2) $-2+2\\sqrt{2}<n\\le \\dfrac{5}{3}$",
    "solution": "(1) $y=f(x)$가 두 점 $A(-1, 4)$, $B(2, 1)$을 지나므로\n$$f(-1)=1-a+b=4 \\implies -a+b=3$$\n$$f(2)=4+2a+b=1 \\implies 2a+b=-3$$\n둘째 식에서 첫째 식을 빼면 $3a=-6 \\implies a=-2$이고, $b=1$이다.\n따라서 $f(x)=x^2-2x+1=(x-1)^2$이다.\n(2) 방정식 $x^2-2x+1=nx-1$, 즉 $h(x)=x^2-(n+2)x+2=0$이 구간 $0\\le x\\le 3$에서 서로 다른 두 실근을 가져야 한다.\n1) 판별식 $D=(n+2)^2-8>0$에서 $n+2>2\\sqrt{2}$ 또는 $n+2<-2\\sqrt{2}$, 즉 $n>-2+2\\sqrt{2}$ 또는 $n<-2-2\\sqrt{2}$이다.\n2) 대칭축의 위치: $0<\\dfrac{n+2}{2}<3 \\implies -2<n<4$이다.\n3) 구간 양 끝점에서의 함숫값 조건: $h(0)=2>0$이고,\n$h(3)=9-3(n+2)+2=5-3n\\ge 0 \\implies n\\le \\dfrac{5}{3}$이다.\n1), 2), 3)의 공통 범위를 구하면 $-2+2\\sqrt{2}<n\\le \\dfrac{5}{3}$이다.",
    "questionPlan": {
      "reason": "두 점을 지나는 이차함수를 결정한 뒤 제한된 구간 [0, 3]에서 직선과 두 점에서 만날 조건을 구하는 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "(1) a=-2, b=1을 구하고 (2) h(x)=x^2-(n+2)x+2=0의 근의 분리(판별식·축·경계값)로 범위를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "구간을 $0\\le x\\le 3$으로, 정점을 포물선 아래의 $(0, -1)$로 바꾸어 근의 분리 3조건을 모두 검증하게 했다.",
    "primaryMethod": "$f(-1)=4, f(2)=1$에서 $f(x)=x^2-2x+1$을 구한 뒤 $h(x)=x^2-(n+2)x+2=0$을 세운다.",
    "decisiveStep": "판별식 $D>0$, 축 $0<\\frac{n+2}{2}<3$, 경계값 $h(0)>0, h(3)\\ge 0$의 교집합을 구한다.",
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_SIMULTANEOUS_EQUATION"
    ],
    "conditionKeys": [
      "COND_DISTINCT_REAL_ROOTS",
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-037",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL"
  }
];
