window.examTitle = "24_매산여고_1학기_중간_고1_유사4";
window.examDisplayTitle = "2024 매산여고 1학기 중간고사 고1 수학 유사4";
window.examMeta = {
  "stem": "24_매산여고_1학기_중간_고1_유사4",
  "sourceArchiveFile": "original/high/h1/1mid/24_매산여고_1학기_중간_고1_기출.js",
  "examFolder": "1mid",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 4,
  "questionCount": 23,
  "totalScore": 100.0,
  "ans_seq": [
    1,
    3,
    5,
    1,
    2,
    1,
    2,
    4,
    1,
    3,
    5,
    5,
    3,
    2,
    2,
    4,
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
    "points": 3.5,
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
      "동류항"
    ],
    "content": "두 다항식 $A=3x^3-2x^2+5x-1$, $B=2x^3+x^2-x+2$에 대하여 등식 $A-X=2B-2X$를 만족시키는 다항식 $X$는? [3.5점]",
    "choices": [
      "$x^3+4x^2-7x+5$",
      "$x^3+4x^2-3x+5$",
      "$x^3-7x+5$",
      "$x^3+4x^2-7x+3$",
      "$x^3+2x^2-7x+5$"
    ],
    "answer": "①",
    "solution": "등식 $A-X=2B-2X$를 $X$에 대하여 정리하면 $X=2B-A$이다.\n$2B-A=2(2x^3+x^2-x+2)-(3x^3-2x^2+5x-1)$\n동류항끼리 정리하면 $(4-3)x^3+(2+2)x^2+(-2-5)x+(4+1)=x^3+4x^2-7x+5$이다.",
    "questionPlan": {
      "reason": "등식 A-X=2B-2X를 정리해 다항식 X를 구하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "X=2B-A로 정리한 뒤 동류항을 계산해 x^3+4x^2-7x+5를 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직접 $A-2B$ 계산 대신 등식 $A-X=2B-2X$를 정리해 $X=2B-A$를 구하게 했다.",
    "primaryMethod": "등식 $A-X=2B-2X$에서 $X=2B-A$로 이항 정리한다.",
    "decisiveStep": "동류항끼리 계산해 $x^3+4x^2-7x+5$를 구한다.",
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
    "points": 3.6,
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
      "미정계수"
    ],
    "content": "다항식 $P(x)=x^3+ax^2+bx+1$을 $x-1$로 나누었을 때의 나머지가 $4$이고, $x+1$로 나누었을 때의 나머지가 $6$일 때, $P(x)$를 $x-2$로 나누었을 때의 나머지는? (단, $a, b$는 상수) [3.6점]",
    "choices": [
      "$17$",
      "$19$",
      "$21$",
      "$23$",
      "$25$"
    ],
    "answer": "③",
    "solution": "나머지정리에 의하여 $P(1)=4$, $P(-1)=6$이므로\n$$1+a+b+1=4 \\implies a+b=2$$\n$$-1+a-b+1=6 \\implies a-b=6$$\n두 식을 더하면 $2a=8 \\implies a=4$이고, $b=-2$이다.\n따라서 $P(x)=x^3+4x^2-2x+1$이므로 $x-2$로 나누었을 때의 나머지는\n$$P(2)=2^3+4\\cdot 2^2-2\\cdot 2+1=8+16-4+1=21$$",
    "questionPlan": {
      "reason": "나머지정리 두 조건으로 a, b를 연립해 구하고 P(2)를 계산하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "P(1)=4, P(-1)=6에서 a=4, b=-2를 구해 P(2)=21을 계산하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단일 상수 $k$ 대신 두 미정계수 $a, b$를 $P(1)=4, P(-1)=6$으로 연립해 $P(2)=21$을 구하게 했다.",
    "primaryMethod": "$P(1)=4, P(-1)=6$을 연립해 $a=4, b=-2$를 구한다.",
    "decisiveStep": "$P(x)=x^3+4x^2-2x+1$에 $x=2$를 대입해 $21$을 얻는다.",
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
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-03",
    "standardUnit": "인수분해",
    "standardUnitOrder": 3,
    "subUnitKey": "H15-SA-03-FACTORIZATION",
    "conceptClusterKey": "H15-SA-03-FACTORIZATION",
    "category": "인수분해 공식과 치환",
    "tags": [
      "인수분해",
      "치환",
      "합답형"
    ],
    "content": "&lt;보기&gt;에서 인수분해가 바른 것만을 있는 대로 고른 것은? [3.7점]<br><div class='box'><br>&lt;보기&gt;<br>ㄱ. $(x+3y-2)(x+3y+4)+5=(x+3y+3)(x+3y-1)$<br>ㄴ. $8x^3+27=(2x+3)(4x^2-6x+9)$<br>ㄷ. $x^3+3x^2-x-3=(x+3)(x-1)(x+1)$<br></div>",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "⑤",
    "solution": "ㄱ. $x+3y=t$라 하면 $(t-2)(t+4)+5=t^2+2t-3=(t+3)(t-1)=(x+3y+3)(x+3y-1)$이므로 옳다.\nㄴ. $8x^3+27=(2x)^3+3^3=(2x+3)(4x^2-6x+9)$이므로 옳다.\nㄷ. $x^3+3x^2-x-3=x^2(x+3)-(x+3)=(x+3)(x^2-1)=(x+3)(x-1)(x+1)$이므로 옳다.\n따라서 바른 것은 ㄱ, ㄴ, ㄷ이다.",
    "questionPlan": {
      "reason": "치환 인수분해, 세제곱 합 공식, 항 묶기 인수분해의 참·거짓을 판별하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "ㄱ의 치환 인수분해, ㄴ의 세제곱 합 공식, ㄷ의 공통인수 묶기를 모두 검증하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 가지 서로 다른 인수분해 유형을 모두 참인 새로운 식 구성으로 재설계했다.",
    "primaryMethod": "ㄱ은 공통부분 치환, ㄴ은 세제곱 합 공식, ㄷ은 두 항씩 묶기 인수분해를 적용한다.",
    "decisiveStep": "세 등식 모두 좌변과 우변이 일치함을 확인한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-014",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_STANDARD"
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
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "standardUnit": "인수분해",
    "standardUnitOrder": 3,
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": "H15-SA-02-REMAINDER_FACTOR",
    "category": "인수정리를 이용한 고차식의 인수분해",
    "tags": [
      "인수분해",
      "인수정리",
      "조립제법"
    ],
    "content": "다음 중 다항식 $x^4+x^3-7x^2-x+6$의 인수가 아닌 것은? [3.7점]",
    "choices": [
      "$x+2$",
      "$x-1$",
      "$x+1$",
      "$x-2$",
      "$x+3$"
    ],
    "answer": "①",
    "solution": "$P(x)=x^4+x^3-7x^2-x+6$이라 하면\n$P(1)=1+1-7-1+6=0$, $P(-1)=1-1-7+1+6=0$이므로 $x-1$과 $x+1$을 인수로 갖는다.\n조립제법을 연속으로 적용하면\n$$P(x)=(x-1)(x+1)(x^2+x-6)=(x-1)(x+1)(x-2)(x+3)$$\n따라서 $x+2$는 $P(x)$의 인수가 아니다.",
    "questionPlan": {
      "reason": "인수정리와 조립제법으로 사차다항식을 인수분해해 인수가 아닌 일차식을 찾는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "P(1)=0, P(-1)=0으로 (x-1)(x+1)(x-2)(x+3)을 얻어 x+2가 인수가 아님을 보이는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "새로운 사차다항식 $x^4+x^3-7x^2-x+6$의 네 일차인수를 구해 인수가 아닌 $x+2$를 찾게 했다.",
    "primaryMethod": "$P(1)=0, P(-1)=0$으로 인수를 찾고 조립제법으로 몫을 인수분해한다.",
    "decisiveStep": "$(x-1)(x+1)(x-2)(x+3)$에 포함되지 않는 $x+2$를 고른다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-011",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 3.9,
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
    "subUnitKey": "H15-SA-01-POLYNOMIAL_DIVISION",
    "conceptClusterKey": "H15-SA-01-POLYNOMIAL_DIVISION",
    "category": "다항식의 나눗셈과 항등식",
    "tags": [
      "다항식의 나눗셈",
      "조립제법",
      "항등식"
    ],
    "content": "다음 등식이 $x$에 대한 항등식일 때, $f(1)+g(0)$의 값은? [3.9점]<br><div class='box'><br>$6x^3-x^2+6x+6=\\left(x+\\dfrac{1}{2}\\right)f(x)+2=(2x+1)g(x)+2$<br></div>",
    "choices": [
      "$12$",
      "$14$",
      "$16$",
      "$18$",
      "$20$"
    ],
    "answer": "②",
    "solution": "$6x^3-x^2+6x+6-2=6x^3-x^2+6x+4$를 조립제법 또는 직접 나눗셈으로 $2x+1$로 나누면\n$$6x^3-x^2+6x+4=(2x+1)(3x^2-2x+4)$$\n따라서 $g(x)=3x^2-2x+4$이고,\n$$(2x+1)g(x)=2\\left(x+\\dfrac{1}{2}\\right)g(x)=\\left(x+\\dfrac{1}{2}\\right)\\cdot 2g(x)$$\n이므로 $f(x)=2g(x)=6x^2-4x+8$이다.\n그러므로 $f(1)=6-4+8=10$, $g(0)=4$이므로 $f(1)+g(0)=10+4=14$이다.",
    "questionPlan": {
      "reason": "일차식의 상수배 차이에 따른 두 몫 f(x), g(x)의 관계를 이용해 함숫값 합을 구하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "6x^3-x^2+6x+4=(2x+1)(3x^2-2x+4)에서 g(x)와 f(x)=2g(x)를 구해 f(1)+g(0)=14를 계산하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "나누는 식을 $2x+1$과 $x+\\frac{1}{2}$로 바꾸고 $f(x)=2g(x)$ 관계로 $f(1)+g(0)=14$를 구하게 했다.",
    "primaryMethod": "$6x^3-x^2+6x+4$를 $2x+1$로 나누어 $g(x)=3x^2-2x+4$를 구한다.",
    "decisiveStep": "$f(x)=2g(x)$임을 이용해 $f(1)+g(0)=10+4=14$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-006",
    "problemTypeKey": "PT_H1_POLY_DIVISION",
    "templateKey": "TPL_H1_POLY_DIVISION_EXECUTION"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-01",
    "standardUnit": "이차방정식",
    "standardUnitOrder": 6,
    "subUnitKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "category": "곱셈 공식의 변형과 이차방정식",
    "tags": [
      "이차방정식",
      "곱셈 공식의 변형",
      "무리수 연산"
    ],
    "content": "다음에서 $A+B$의 값은? [4.0점]<br><div class='box'><br>(가) $x^2-4x-1=0$일 때, 식 $x^2+\\dfrac{1}{x^2}$의 값은 $A$이다.<br>(나) $x=1-\\sqrt{2}$, $y=1+\\sqrt{2}$일 때, 식 $x^3-y^3$의 값은 $B$이다.<br></div>",
    "choices": [
      "$18-10\\sqrt{2}$",
      "$16-10\\sqrt{2}$",
      "$18-12\\sqrt{2}$",
      "$14-10\\sqrt{2}$",
      "$18-8\\sqrt{2}$"
    ],
    "answer": "①",
    "solution": "(가) $x=0$은 해가 아니므로 $x^2-4x-1=0$의 양변을 $x$로 나누면 $x-\\dfrac{1}{x}=4$이다.\n따라서 $A=x^2+\\dfrac{1}{x^2}=\\left(x-\\dfrac{1}{x}\\right)^2+2=4^2+2=18$이다.\n(나) $x-y=(1-\\sqrt{2})-(1+\\sqrt{2})=-2\\sqrt{2}$이고, $xy=(1-\\sqrt{2})(1+\\sqrt{2})=-1$이므로\n$$B=x^3-y^3=(x-y)^3+3xy(x-y)=(-2\\sqrt{2})^3+3(-1)(-2\\sqrt{2})=-16\\sqrt{2}+6\\sqrt{2}=-10\\sqrt{2}$$\n따라서 $A+B=18-10\\sqrt{2}$이다.",
    "questionPlan": {
      "reason": "이차방정식에서 x-1/x를 구하는 변형과 무리수 세제곱의 차 계산을 결합한 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "(가)에서 A=18, (나)에서 B=-10√2를 구해 A+B=18-10√2를 계산하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수항 $-1$인 방정식에서 $x-\\frac{1}{x}=4$를 유도하고 $1\\pm\\sqrt{2}$의 세제곱 차와 결합했다.",
    "primaryMethod": "$x-\\dfrac{1}{x}=4$에서 $A=4^2+2=18$을 구한다.",
    "decisiveStep": "$x-y=-2\\sqrt{2}, xy=-1$로 $B=-10\\sqrt{2}$를 구해 $A+B$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-003",
    "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
    "templateKey": "TPL_H1_FORMULA_SYMMETRIC"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 3.5,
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
    "category": "복소수가 실수·순허수가 될 조건",
    "tags": [
      "복소수",
      "실수",
      "순허수"
    ],
    "content": "복소수 $z=(x^2-5x+6)+(x^2-4)i$가 실수가 되도록 하는 모든 실수 $x$의 값의 합을 $a$, 순허수가 되도록 하는 실수 $x$의 값을 $b$라 할 때, $a-b$의 값은? (단, $i=\\sqrt{-1}$) [3.5점]",
    "choices": [
      "$-5$",
      "$-3$",
      "$-1$",
      "$1$",
      "$3$"
    ],
    "answer": "②",
    "solution": "복소수 $z$가 실수가 되려면 허수부분이 $0$이어야 하므로\n$$x^2-4=0 \\implies x=2 \\text{ 또는 } x=-2$$\n따라서 모든 실수 $x$의 값의 합은 $a=2+(-2)=0$이다.\n복소수 $z$가 순허수가 되려면 실수부분이 $0$이고 허수부분이 $0$이 아니어야 하므로\n$$x^2-5x+6=(x-2)(x-3)=0 \\quad \\text{이고} \\quad x^2-4\\ne 0$$\n$x=2$이면 허수부분이 $0$이 되어 순허수가 아니므로 $b=3$이다.\n따라서 $a-b=0-3=-3$이다.",
    "questionPlan": {
      "reason": "복소수가 실수 또는 순허수가 될 조건을 이용해 x의 합과 값을 구하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "허수부분=0에서 a=0, 실수부분=0 및 허수부분≠0에서 x=2를 제외해 b=3을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실수부분과 허수부분의 공통근 $x=2$를 순허수 조건에서 배제하도록 설계하고 $a-b=-3$을 묻게 했다.",
    "primaryMethod": "실수 조건($x^2-4=0$)에서 $a=0$을, 순허수 조건($x^2-5x+6=0, x^2-4\\ne 0$)에서 $b=3$을 구한다.",
    "decisiveStep": "$x=2$ 제외에 주의해 $a-b=0-3=-3$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-021",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION"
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
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "standardUnit": "복소수",
    "standardUnitOrder": 4,
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H15-SA-04-COMPLEX_OPERATION",
    "category": "켤레복소수의 연산",
    "tags": [
      "복소수",
      "켤레복소수",
      "복소수의 곱셈"
    ],
    "content": "두 복소수 $\\alpha=3-2i$, $\\beta=1+4i$에 대하여 $(\\alpha-\\overline{\\beta})(\\overline{\\alpha}-\\beta)$의 값은? (단, $i=\\sqrt{-1}$이고, $\\overline{\\alpha}, \\overline{\\beta}$는 각각 $\\alpha, \\beta$의 켤레복소수이다.) [3.8점]",
    "choices": [
      "$2$",
      "$4$",
      "$6$",
      "$8$",
      "$10$"
    ],
    "answer": "④",
    "solution": "$\\overline{\\alpha}=3+2i$, $\\overline{\\beta}=1-4i$이므로\n$$\\alpha-\\overline{\\beta}=(3-2i)-(1-4i)=2+2i$$\n$$\\overline{\\alpha}-\\beta=(3+2i)-(1+4i)=2-2i$$\n따라서 구하는 값은\n$$(\\alpha-\\overline{\\beta})(\\overline{\\alpha}-\\beta)=(2+2i)(2-2i)=2^2+2^2=8$$",
    "questionPlan": {
      "reason": "두 복소수와 그 켤레복소수의 차의 곱을 계산하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "α-β바=2+2i, α바-β=2-2i를 구해 합차 곱셈으로 8을 계산하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합의 켤레곱 대신 차의 켤레곱 $(\\alpha-\\overline{\\beta})(\\overline{\\alpha}-\\beta)=8$을 계산하게 했다.",
    "primaryMethod": "$\\alpha-\\overline{\\beta}=2+2i$와 그 켤레복소수 $\\overline{\\alpha}-\\beta=2-2i$를 구한다.",
    "decisiveStep": "$(2+2i)(2-2i)=4+4=8$을 계산한다.",
    "crossConceptKeys": [
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-024",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "templateKey": "TPL_H1_COMPLEX_CONJUGATE_NORM"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4,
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
    "category": "항등식과 나눗셈",
    "tags": [
      "항등식",
      "인수정리",
      "조립제법"
    ],
    "content": "이차식 $f(x)$가 모든 실수 $x$에 대하여 $(x-1)^2f(x)=x^4+x^3-7x^2+px+q$를 만족시킬 때, 두 상수 $p, q$에 대하여 $p+q+f(3)$의 값은? [4.0점]",
    "choices": [
      "$21$",
      "$22$",
      "$23$",
      "$24$",
      "$25$"
    ],
    "answer": "①",
    "solution": "주어진 등식은 $x$에 대한 항등식이므로 $x=1$을 대입하면\n$$0=1+1-7+p+q \\implies p+q=5$$\n$q=5-p$를 우변에 대입하여 인수분해하면\n$$x^4+x^3-7x^2+px+5-p=(x-1)(x^3+2x^2-5x+p-5)$$\n좌변이 $(x-1)^2$을 인수로 가지므로 $x^3+2x^2-5x+p-5$도 $x-1$을 인수로 가져야 한다.\n$x=1$을 대입하면 $1+2-5+p-5=0 \\implies p=7$이고, $q=5-7=-2$이다.\n따라서 $(x-1)f(x)=x^3+2x^2-5x+2=(x-1)(x^2+3x-2)$이므로 $f(x)=x^2+3x-2$이다.\n그러므로 $f(3)=3^2+3\\cdot 3-2=16$이고, $p+q+f(3)=7+(-2)+16=21$이다.",
    "questionPlan": {
      "reason": "완전제곱식 (x-1)^2을 인수로 갖는 사차 항등식에서 p, q와 몫 f(x)를 구하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "x=1 두 번의 인수 약분으로 p=7, q=-2, f(x)=x^2+3x-2를 구해 p+q+f(3)=21을 계산하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$(x-1)^2$으로 인수 약분되는 사차 항등식을 새로 구성하고 $p+q+f(3)=21$을 구하게 했다.",
    "primaryMethod": "$x=1$을 대입해 $p+q=5$를 얻고 $x-1$로 나눈 몫이 다시 $x-1$을 인수로 가짐을 이용한다.",
    "decisiveStep": "$p=7, q=-2$, $f(x)=x^2+3x-2$를 구해 $p+q+f(3)=21$을 계산한다.",
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-007",
    "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
    "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 3.6,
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
    "category": "이차함수의 그래프와 직선의 위치 관계",
    "tags": [
      "이차함수",
      "판별식",
      "직선의 위치 관계"
    ],
    "content": "이차함수 $y=x^2-4x+k$의 그래프가 $x$축과 만나지 않고, 직선 $y=2x-1$과는 서로 다른 두 점에서 만나도록 하는 모든 정수 $k$의 값의 합은? [3.6점]",
    "choices": [
      "$12$",
      "$15$",
      "$18$",
      "$21$",
      "$24$"
    ],
    "answer": "③",
    "solution": "이차함수 $y=x^2-4x+k$의 그래프가 $x$축과 만나지 않으므로 이차방정식 $x^2-4x+k=0$의 판별식 $D_1<0$이어야 한다.\n$$\\dfrac{D_1}{4}=(-2)^2-k=4-k<0 \\implies k>4$$\n또 직선 $y=2x-1$과 서로 다른 두 점에서 만나므로 방정식 $x^2-4x+k=2x-1$, 즉 $x^2-6x+k+1=0$의 판별식 $D_2>0$이어야 한다.\n$$\\dfrac{D_2}{4}=(-3)^2-(k+1)=8-k>0 \\implies k<8$$\n따라서 $4<k<8$을 만족시키는 정수 $k$는 $5, 6, 7$이므로 그 합은 $5+6+7=18$이다.",
    "questionPlan": {
      "reason": "x축과 만나지 않을 조건과 직선과 두 점에서 만날 조건을 연립해 정수 k의 합을 구하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "D1/4=4-k<0과 D2/4=8-k>0의 공통범위 4<k<8에서 정수 5, 6, 7의 합 18을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "새로운 포물선·직선 쌍으로 $4<k<8$ 범위를 만들어 정수 $5, 6, 7$의 합 $18$을 구하게 했다.",
    "primaryMethod": "$x^2-4x+k=0$의 $D_1<0$과 $x^2-6x+k+1=0$의 $D_2>0$을 연립한다.",
    "decisiveStep": "$4<k<8$인 정수 $5, 6, 7$을 더해 $18$을 얻는다.",
    "crossConceptKeys": [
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
    "standardUnitKey": "H15-SA-13",
    "standardUnit": "이차함수의 활용",
    "standardUnitOrder": 13,
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "category": "제한된 범위에서 이차함수의 최대·최소",
    "tags": [
      "이차함수",
      "최댓값",
      "최솟값"
    ],
    "content": "$-2\\le x\\le 3$에서 이차함수 $y=-x^2+4x+k$의 최솟값이 $-7$일 때, 이 범위에서 이차함수의 최댓값은? (단, $k$는 상수) [4.0점]",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "⑤",
    "solution": "$y=-x^2+4x+k=-(x-2)^2+k+4$는 위로 볼록하고 축이 $x=2$이다.\n제한된 범위 $-2\\le x\\le 3$에서 축 $x=2$로부터 가장 멀리 떨어진 값은 $x=-2$이므로 $x=-2$일 때 최솟값을 갖는다.\n$$-(-2-2)^2+k+4=-16+k+4=k-12=-7 \\implies k=5$$\n최댓값은 꼭짓점 $x=2$에서 가지므로 최댓값은 $k+4=5+4=9$이다.",
    "questionPlan": {
      "reason": "제한된 구간에서 위로 볼록 이차함수의 최솟값 조건으로 k를 구하고 최댓값을 계산하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "x=-2에서 최솟값 k-12=-7을 이용해 k=5를 구하고 x=2에서 최댓값 9를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "구간 $[-2, 3]$과 축 $x=2$ 설정에서 최솟값 $-7$로부터 $k=5$를 구해 최댓값 $9$를 묻게 했다.",
    "primaryMethod": "$y=-(x-2)^2+k+4$에서 축 $x=2$와 먼 끝점 $x=-2$가 최솟값임을 파악한다.",
    "decisiveStep": "$k-12=-7$에서 $k=5$를 구해 최댓값 $k+4=9$를 계산한다.",
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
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
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.2,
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
    "category": "치환과 곱셈 공식의 변형",
    "tags": [
      "곱셈 공식의 변형",
      "치환",
      "복소수"
    ],
    "content": "두 복소수 $a, b$가 $(a+1)^2+(b+4)^2=10$, $a+b=\\sqrt{10}$을 만족시킬 때, $(a+1)(b+4)=m+n\\sqrt{10}$이라 하자. 두 유리수 $m, n$에 대하여 $m+n$의 값은? [4.2점]",
    "choices": [
      "$\\dfrac{25}{2}$",
      "$15$",
      "$\\dfrac{31}{2}$",
      "$17$",
      "$\\dfrac{35}{2}$"
    ],
    "answer": "⑤",
    "solution": "$a+1=u$, $b+4=v$라 하면\n$$u+v=(a+1)+(b+4)=a+b+5=5+\\sqrt{10}$$\n이고 $u^2+v^2=10$이다.\n곱셈 공식의 변형에 의하여\n$$uv=\\dfrac{(u+v)^2-(u^2+v^2)}{2}=\\dfrac{(5+\\sqrt{10})^2-10}{2}=\\dfrac{25+10\\sqrt{10}+10-10}{2}=\\dfrac{25}{2}+5\\sqrt{10}$$\n$m, n$이 유리수이므로 $m=\\dfrac{25}{2}$, $n=5$이다.\n따라서 $m+n=\\dfrac{25}{2}+5=\\dfrac{35}{2}$이다.",
    "questionPlan": {
      "reason": "평행이동 치환 u=a+1, v=b+4를 통해 곱셈 공식 변형으로 uv를 구하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "u+v=5+√10, u^2+v^2=10에서 uv=25/2+5√10을 구해 m+n=35/2를 계산하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수와 제곱합 수치를 $1, 4, 10$으로 새로 설정해 유리수 $m=\\frac{25}{2}, n=5$를 구하게 했다.",
    "primaryMethod": "$u=a+1, v=b+4$로 치환해 $u+v=5+\\sqrt{10}$을 구한다.",
    "decisiveStep": "$uv=\\dfrac{(u+v)^2-(u^2+v^2)}{2}=\\dfrac{25}{2}+5\\sqrt{10}$에서 $m+n=\\dfrac{35}{2}$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-003",
    "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
    "templateKey": "TPL_H1_FORMULA_SYMMETRIC"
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
    "standardUnitKey": "H15-SA-06",
    "standardUnit": "이차방정식",
    "standardUnitOrder": 6,
    "subUnitKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "conceptClusterKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "category": "이차방정식의 근과 계수의 관계",
    "tags": [
      "이차방정식",
      "근과 계수의 관계",
      "연립방정식"
    ],
    "content": "이차방정식 $x^2+mx+n=0$의 두 근을 $\\alpha, \\beta$ ($\\alpha>\\beta$)라 하면 이차방정식 $2x^2+mx-1=0$의 두 근은 $\\alpha-2$, $-\\dfrac{1}{\\beta}$이다. 두 실수 $m, n$에 대하여 $m-n$의 값은? [4.2점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "③",
    "solution": "$x^2+mx+n=0$에서 근과 계수의 관계에 의하여 $\\alpha+\\beta=-m$, $\\alpha\\beta=n$이다.\n또 $2x^2+mx-1=0$의 두 근이 $\\alpha-2$, $-\\dfrac{1}{\\beta}$이므로\n두 근의 곱에서 $(\\alpha-2)\\left(-\\dfrac{1}{\\beta}\\right)=-\\dfrac{1}{2} \\implies \\beta=2\\alpha-4$이다.\n두 근의 합에서 $\\alpha-2-\\dfrac{1}{\\beta}=-\\dfrac{m}{2}=\\dfrac{\\alpha+\\beta}{2}$이므로 양변에 $2$를 곱하면\n$$2\\alpha-4-\\dfrac{2}{\\beta}=\\alpha+\\beta \\implies \\alpha-4-\\beta=\\dfrac{2}{\\beta}$$\n여기에 $\\beta=2\\alpha-4$를 대입하면 $\\alpha-4-(2\\alpha-4)=\\dfrac{2}{\\beta}$, 즉 $-\\alpha=\\dfrac{2}{\\beta}$이므로 $\\alpha\\beta=-2$이다.\n따라서 $\\alpha(2\\alpha-4)=-2 \\implies 2\\alpha^2-4\\alpha+2=2(\\alpha-1)^2=0$에서 $\\alpha=1$이고 $\\beta=-2$이다.\n($\\alpha>\\beta$ 조건을 만족한다.)\n그러므로 $m=-(\\alpha+\\beta)=-(1-2)=1$, $n=\\alpha\\beta=-2$이므로 $m-n=1-(-2)=3$이다.",
    "questionPlan": {
      "reason": "두 이차방정식의 근과 계수의 관계를 연립해 α, β와 계수 m, n을 구하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "β=2α-4와 αβ=-2를 연립해 (α-1)^2=0에서 α=1, β=-2를 구하고 m-n=3을 계산하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근의 조건을 $\\alpha-2$와 대소 $\\alpha>\\beta$로 반전해 유일한 정수근 $\\alpha=1, \\beta=-2$를 구하게 했다.",
    "primaryMethod": "두 이차방정식의 합과 곱 관계로 $\\beta=2\\alpha-4$와 $\\alpha\\beta=-2$를 유도한다.",
    "decisiveStep": "$(\\alpha-1)^2=0$에서 $\\alpha=1, \\beta=-2$를 구해 $m=1, n=-2$를 계산한다.",
    "crossConceptKeys": [
      "CC_VIETA_FORMULAS_QUADRATIC"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-029",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE"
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
    "standardUnitKey": "H15-SA-02",
    "standardUnit": "나머지정리와 인수분해",
    "standardUnitOrder": 2,
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": "H15-SA-02-REMAINDER_FACTOR",
    "category": "연쇄 나눗셈과 나머지정리",
    "tags": [
      "나머지정리",
      "다항식의 나눗셈",
      "삼차식 나머지"
    ],
    "content": "다항식 $f(x)$를 $x^2+x+1$로 나누었을 때의 몫이 $Q_1(x)$, 나머지가 $2x+1$이고, $Q_1(x)$를 $x^2-x+1$로 나누었을 때의 몫이 $(x-1)Q_2(x)$, 나머지가 $3x-2$이다. $f(x)$를 $x^3-1$로 나누었을 때의 나머지를 $R(x)$라 할 때, $R(-3)$의 값은? [4.3점]",
    "choices": [
      "$0$",
      "$2$",
      "$4$",
      "$6$",
      "$8$"
    ],
    "answer": "②",
    "solution": "주어진 나눗셈 조건에 의하여\n$$f(x)=(x^2+x+1)Q_1(x)+2x+1$$\n$$Q_1(x)=(x^2-x+1)(x-1)Q_2(x)+3x-2$$\n둘째 식을 첫째 식에 대입하면 $(x^2+x+1)(x-1)=x^3-1$이므로\n$$f(x)=(x^3-1)(x^2-x+1)Q_2(x)+(x^2+x+1)(3x-2)+2x+1$$\n여기서 $(x^2+x+1)(3x-2)+2x+1=3x^3+x^2+x-2+2x+1=3x^3+x^2+3x-1$이다.\n이를 $x^3-1$로 나누어 정리하면\n$$3x^3+x^2+3x-1=3(x^3-1)+x^2+3x+2$$\n따라서 $R(x)=x^2+3x+2$이므로 $R(-3)=(-3)^2+3(-3)+2=9-9+2=2$이다.",
    "questionPlan": {
      "reason": "연쇄 나눗셈 관계식을 대입해 x^3-1로 나눈 나머지 R(x)와 R(-3)을 구하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "Q1(x)를 대입해 x^3-1 묶음을 분리하고 3x^3+x^2+3x-1을 x^3-1로 나눈 나머지 x^2+3x+2를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "몫 $Q_1(x)$의 나눗셈 식을 대입해 $x^3-1$의 나머지 $R(x)=x^2+3x+2$를 구하고 $R(-3)=2$를 묻게 했다.",
    "primaryMethod": "$Q_1(x)$ 식을 $f(x)$에 대입해 $(x^3-1)$ 인수를 분리한다.",
    "decisiveStep": "$3x^3+x^2+3x-1=3(x^3-1)+x^2+3x+2$에서 $R(-3)=2$를 구한다.",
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
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.1,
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
    "category": "합성 이차함수의 최대·최소",
    "tags": [
      "이차함수",
      "치환",
      "최댓값",
      "최솟값"
    ],
    "content": "함수 $f(x)=\\begin{cases} -x^2-4x+1 & (-3\\le x\\le 0) \\\\ -x^2+4x+1 & (0<x\\le 3) \\end{cases}$에 대하여 함수 $y=\\{f(x)\\}^2-6f(x)+4$의 최댓값과 최솟값의 합은? [4.1점]",
    "choices": [
      "$-8$",
      "$-6$",
      "$-4$",
      "$-2$",
      "$0$"
    ],
    "answer": "②",
    "solution": "$-3\\le x\\le 0$에서 $f(x)=-(x+2)^2+5$이므로 $x=-2$일 때 최댓값 $5$, $x=0$일 때 최솟값 $1$을 갖는다.\n$0<x\\le 3$에서 $f(x)=-(x-2)^2+5$이므로 $x=2$일 때 최댓값 $5$이고 $1<f(x)\\le 5$이다.\n따라서 $f(x)=t$라 하면 $t$의 범위는 $1\\le t\\le 5$이다.\n주어진 함수는 $y=t^2-6t+4=(t-3)^2-5$ ($1\\le t\\le 5$)이므로\n$t=3$일 때 최솟값 $-5$, $t=1$ 또는 $t=5$일 때 최댓값 $(5-3)^2-5=-1$을 갖는다.\n그러므로 최댓값과 최솟값의 합은 $-1+(-5)=-6$이다.",
    "questionPlan": {
      "reason": "구간별 위로 볼록 함수 f(x)의 치역을 구한 뒤 치환으로 합성 이차함수의 최대·최소 합을 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "1<=f(x)<=5를 구하고 y=(t-3)^2-5의 최댓값 -1, 최솟값 -5의 합 -6을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "속함수 $f(x)$를 위로 볼록 구간 함수로 바꾸어 치역 $[1, 5]$에서 합성함수 최대·최소를 구하게 했다.",
    "primaryMethod": "$-3\\le x\\le 3$에서 $f(x)=t$의 치역 $1\\le t\\le 5$를 구한다.",
    "decisiveStep": "$y=(t-3)^2-5$ ($1\\le t\\le 5$)의 최댓값 $-1$과 최솟값 $-5$를 더한다.",
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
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
    "points": 4,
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
    "category": "복이차방정식의 실근의 개수",
    "tags": [
      "사차방정식",
      "복이차방정식",
      "실근의 개수"
    ],
    "content": "$x$에 대한 사차방정식 $x^4-(2a+5)x^2+a^2+5a-6=0$의 서로 다른 실근의 개수를 $f(a)$라 할 때, $f(-7)+f(0)+f(2)$의 값은? [4.0점]",
    "choices": [
      "$2$",
      "$4$",
      "$5$",
      "$6$",
      "$8$"
    ],
    "answer": "④",
    "solution": "상수항을 인수분해하면 $a^2+5a-6=(a+6)(a-1)$이므로 주어진 사차방정식은\n$$\\{x^2-(a+6)\\}\\{x^2-(a-1)\\}=0$$\n따라서 $x^2=a+6$ 또는 $x^2=a-1$이다.\n(1) $a=-7$일 때: $x^2=-1$ 또는 $x^2=-8$이므로 실근이 없다. 즉, $f(-7)=0$이다.\n(2) $a=0$일 때: $x^2=6$ 또는 $x^2=-1$이므로 실근은 $\\pm\\sqrt{6}$의 $2$개이다. 즉, $f(0)=2$이다.\n(3) $a=2$일 때: $x^2=8$ 또는 $x^2=1$이므로 실근은 $\\pm 2\\sqrt{2}, \\pm 1$의 $4$개이다. 즉, $f(2)=4$이다.\n따라서 $f(-7)+f(0)+f(2)=0+2+4=6$이다.",
    "questionPlan": {
      "reason": "복이차방정식을 두 이차인수로 분해해 매개변수 a별 실근 개수 합을 구하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "x^2=a+6 또는 x^2=a-1에서 a=-7, 0, 2일 때 실근 개수 0, 2, 4를 구해 합 6을 얻는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "새로운 복이차식 계수로 $f(-7)=0, f(0)=2, f(2)=4$의 세 구간을 판정하게 했다.",
    "primaryMethod": "상수항을 $(a+6)(a-1)$로 인수분해해 $x^2=a+6$ 또는 $x^2=a-1$로 분리한다.",
    "decisiveStep": "$a=-7, 0, 2$일 때 양수·음수 여부를 판정해 실근 개수 $0+2+4=6$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-040",
    "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
    "templateKey": "TPL_H1_HIGHER_SUBSTITUTION_REDUCTION"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.4,
    "questionType": "객관식",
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
    "category": "복소수와 켤레복소수의 실수 조건",
    "tags": [
      "복소수",
      "켤레복소수",
      "합답형"
    ],
    "content": "실수가 아닌 복소수 $z$에 대하여 $z+\\dfrac{1}{z}$과 $\\dfrac{z^2}{z+2}$가 모두 실수일 때, &lt;보기&gt;에서 옳은 것만을 있는 대로 고른 것은? (단, $\\overline{z}$는 $z$의 켤레복소수이다.) [4.4점]<br><div class='box'><br>&lt;보기&gt;<br>ㄱ. $z\\overline{z}=1$<br>ㄴ. $z+\\overline{z}=-2$<br>ㄷ. $\\dfrac{z^2}{z+2}=-\\dfrac{1}{2}$<br></div>",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "④",
    "solution": "$z$가 실수가 아니므로 $z\\ne \\overline{z}$이다.\nㄱ. $z+\\dfrac{1}{z}$이 실수이므로 $z+\\dfrac{1}{z}=\\overline{z}+\\dfrac{1}{\\overline{z}}$이다.\n정리하면 $(z-\\overline{z})-\\dfrac{z-\\overline{z}}{z\\overline{z}}=(z-\\overline{z})\\left(1-\\dfrac{1}{z\\overline{z}}\\right)=0$이고 $z\\ne \\overline{z}$이므로 $z\\overline{z}=1$이다. (참)\nㄴ. $\\dfrac{z^2}{z+2}$가 실수이므로 $\\dfrac{z^2}{z+2}=\\dfrac{\\overline{z}^2}{\\overline{z}+2}$이다.\n크로스 곱셈 후 정리하면 $z\\overline{z}(z-\\overline{z})+2(z^2-\\overline{z}^2)=(z-\\overline{z})\\{z\\overline{z}+2(z+\\overline{z})\\}=0$이다.\n$z\\ne \\overline{z}$이고 $z\\overline{z}=1$이므로 $1+2(z+\\overline{z})=0 \\implies z+\\overline{z}=-\\dfrac{1}{2}$이다. (거짓)\nㄷ. $z$와 $\\overline{z}$를 두 근으로 하는 이차방정식은 $t^2+\\dfrac{1}{2}t+1=0$이므로 $z^2+\\dfrac{1}{2}z+1=0$, 즉 $z^2=-\\dfrac{1}{2}(z+2)$이다.\n따라서 $\\dfrac{z^2}{z+2}=-\\dfrac{1}{2}$이다. (참)\n그러므로 옳은 것은 ㄱ, ㄷ이다.",
    "questionPlan": {
      "reason": "두 복소수 식이 실수일 조건 z=z바를 연립해 z*z바=1과 z+z바=-1/2, 식의 값을 판별하는 합답형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "ㄱ에서 z*z바=1, ㄴ에서 z+z바=-1/2(거짓 판정), ㄷ에서 z^2/(z+2)=-1/2을 유도하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 번째 조건을 $\\frac{z^2}{z+2}$로 바꾸어 $z+\\overline{z}=-\\frac{1}{2}$을 구하고 ㄴ을 거짓 함정으로 설계했다.",
    "primaryMethod": "$z+\\frac{1}{z}=\\overline{z}+\\frac{1}{\\overline{z}}$에서 $z\\overline{z}=1$을, $\\frac{z^2}{z+2}=\\frac{\\overline{z}^2}{\\overline{z}+2}$에서 $z+\\overline{z}=-\\frac{1}{2}$을 구한다.",
    "decisiveStep": "$z^2=-\\frac{1}{2}(z+2)$임을 이용해 ㄱ, ㄷ만 참임을 판별한다.",
    "crossConceptKeys": [
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-026",
    "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
    "templateKey": "TPL_H1_COMPLEX_REAL_IMAG_CONSTRAINT"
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
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-13",
    "standardUnit": "이차함수의 활용",
    "standardUnitOrder": 13,
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "category": "축의 위치에 따른 이차함수의 최대·최소",
    "tags": [
      "이차함수",
      "최솟값",
      "대칭축"
    ],
    "content": "$-1\\le x\\le 1$에서 이차함수 $y=-x^2+6ax$의 최솟값이 $-5$일 때, 모든 실수 $a$의 값의 곱은? [4.5점]",
    "choices": [
      "$-\\dfrac{1}{9}$",
      "$-\\dfrac{2}{9}$",
      "$-\\dfrac{4}{9}$",
      "$-\\dfrac{5}{9}$",
      "$-\\dfrac{8}{9}$"
    ],
    "answer": "③",
    "solution": "$y=-x^2+6ax=-(x-3a)^2+9a^2$은 위로 볼록하고 축이 $x=3a$이다.\n구간 $[-1, 1]$의 중점이 $x=0$이므로 최솟값은 양 끝점 중 축 $x=3a$에서 더 먼 점에서 발생한다.\n(1) $3a\\ge 0$ (즉, $a\\ge 0$)일 때: $x=-1$에서 최솟값을 가지므로\n$$-(-1)^2+6a(-1)=-1-6a=-5 \\implies 6a=4 \\implies a=\\dfrac{2}{3} \\quad (a\\ge 0 \\text{ 만족})$$\n(2) $3a<0$ (즉, $a<0$)일 때: $x=1$에서 최솟값을 가지므로\n$$-1^2+6a(1)=-1+6a=-5 \\implies 6a=-4 \\implies a=-\\dfrac{2}{3} \\quad (a<0 \\text{ 만족})$$\n따라서 모든 실수 $a$의 값의 곱은 $\\dfrac{2}{3}\\times\\left(-\\dfrac{2}{3}\\right)=-\\dfrac{4}{9}$이다.",
    "questionPlan": {
      "reason": "위로 볼록 이차함수의 축 3a의 부호에 따라 구간 끝점 최솟값으로 a를 구하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "a>=0일 때 x=-1에서 a=2/3, a<0일 때 x=1에서 a=-2/3을 구해 곱 -4/9를 계산하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "최솟값 조건을 $-5$로 설정해 대칭 구간 $[-1, 1]$의 두 끝점에서 $a=\\pm\\frac{2}{3}$을 도출하게 했다.",
    "primaryMethod": "축 $x=3a$와 구간 중점 $0$을 비교해 $a\\ge 0$과 $a<0$의 두 경우로 나눈다.",
    "decisiveStep": "각 끝점의 최솟값 $-5$에서 $a=\\pm\\dfrac{2}{3}$을 구해 곱 $-\\dfrac{4}{9}$를 계산한다.",
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_RESTRICTED_INTERVAL",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-037",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 4,
    "questionType": "단답형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "standardUnit": "여러 가지 방정식",
    "standardUnitOrder": 7,
    "subUnitKey": "H15-SA-07-EQUATION_APPLICATION",
    "conceptClusterKey": "H15-SA-07-EQUATION_APPLICATION",
    "category": "삼차방정식이 중근을 가질 조건",
    "tags": [
      "단답형",
      "삼차방정식",
      "중근",
      "판별식"
    ],
    "content": "[단답형 1] 삼차방정식 $x^3+(3a-1)x^2-ax-2a=0$이 중근과 다른 한 실근을 갖도록 하는 모든 실수 $a$의 값의 합을 구하시오. [4.0점]",
    "choices": [],
    "answer": "$\\dfrac{31}{45}$",
    "solution": "주어진 삼차방정식의 좌변에 $x=1$을 대입하면 $1+3a-1-a-2a=0$이므로 $x-1$을 인수로 갖는다.\n조립제법으로 인수분해하면\n$$(x-1)(x^2+3ax+2a)=0$$\n이 방정식이 중근과 다른 한 실근을 갖는 경우는 다음 두 가지이다.\n(1) $x^2+3ax+2a=0$이 $x=1$을 근으로 갖고 다른 한 근이 $1$이 아닌 경우:\n$1+3a+2a=0 \\implies a=-\\dfrac{1}{5}$ (이때 다른 한 근은 $-\\dfrac{2}{5}\\ne 1$이므로 성립)\n(2) $x^2+3ax+2a=0$이 $1$이 아닌 중근을 갖는 경우:\n판별식 $D=(3a)^2-8a=a(9a-8)=0 \\implies a=0$ 또는 $a=\\dfrac{8}{9}$\n($a=0$일 때 중근 $x=0\\ne 1$, $a=\\dfrac{8}{9}$일 때 중근 $x=-\\dfrac{4}{3}\\ne 1$이므로 모두 성립)\n따라서 모든 실수 $a$의 값의 합은 $-\\dfrac{1}{5}+0+\\dfrac{8}{9}=\\dfrac{-9+40}{45}=\\dfrac{31}{45}$이다.",
    "questionPlan": {
      "reason": "삼차방정식 (x-1)(x^2+3ax+2a)=0이 중근과 다른 한 실근을 가질 조건을 구하는 단답형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "x=1 대입과 판별식 D=0 두 경우에서 a=-1/5, 0, 8/9를 모두 검증해 합 31/45를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차인수의 계수를 $3a, 2a$로 바꾸어 삼중근 여부를 점검하고 세 값의 합 $\\frac{31}{45}$을 구하게 했다.",
    "primaryMethod": "$x=1$을 인수로 뽑아 $(x-1)(x^2+3ax+2a)=0$으로 인수분해한다.",
    "decisiveStep": "$x=1$을 근으로 갖는 경우($a=-\\frac{1}{5}$)와 $D=0$($a=0, \\frac{8}{9}$)을 모두 합산한다.",
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-043",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 4,
    "questionType": "단답형",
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
    "category": "복소수의 거듭제곱과 주기성",
    "tags": [
      "단답형",
      "복소수",
      "거듭제곱",
      "배수 조건"
    ],
    "content": "[단답형 2] 두 복소수 $z_1=\\dfrac{-1+\\sqrt{3}i}{2}$, $z_2=\\dfrac{1-i}{\\sqrt{2}}$에 대하여 $z_1^n=1$이고 $z_2^n=-1$을 만족시키는 $300$ 이하의 자연수 $n$의 개수를 구하시오. (단, $i=\\sqrt{-1}$) [4.0점]",
    "choices": [],
    "answer": "$13$",
    "solution": "$z_1=\\dfrac{-1+\\sqrt{3}i}{2}$은 $z_1^2+z_1+1=0$의 근이므로 $z_1^3=1$이다. 따라서 $z_1^n=1$을 만족시키는 자연수 $n$은 $3$의 배수이다.\n한편 $z_2=\\dfrac{1-i}{\\sqrt{2}}$에 대하여 $z_2^2=-i$, $z_2^4=-1$, $z_2^8=1$이므로 $z_2^n=-1$을 만족시키는 자연수 $n$은 $n=8k+4$ ($k=0, 1, 2, \\dots$) 꼴이다.\n$8k+4$가 $3$의 배수이려면 $8k+4=6k+3+(2k+1)$에서 $2k+1$이 $3$의 배수여야 하므로 $k=3m+1$ ($m=0, 1, 2, \\dots$)이다.\n즉, $n=8(3m+1)+4=24m+12$이다.\n$24m+12\\le 300 \\implies 24m\\le 288 \\implies m\\le 12$이므로 $m=0, 1, \\dots, 12$의 총 $13$개이다.",
    "questionPlan": {
      "reason": "주기 3과 주기 8인 두 복소수의 거듭제곱 조건을 동시에 만족하는 300 이하 자연수 개수를 구하는 단답형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "z1^3=1에서 n은 3의 배수, z2^4=-1에서 n=8k+4를 연립해 n=24m+12<=300의 개수 13을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상한을 $300$으로 조정하고 $z_2=\\frac{1-i}{\\sqrt{2}}$로 바꾸어 $n=24m+12$ 개수를 찾게 했다.",
    "primaryMethod": "$z_1^3=1$에서 $n$이 $3$의 배수이고 $z_2^4=-1$에서 $n=8k+4$임을 구한다.",
    "decisiveStep": "두 조건을 만족하는 $n=24m+12\\le 300$의 개수 $13$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-025",
    "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
    "templateKey": "TPL_H1_COMPLEX_I_PERIOD"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 7,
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
    "category": "이차식으로 나눈 나머지",
    "tags": [
      "서술형",
      "나머지정리",
      "연립일차방정식"
    ],
    "content": "[서술형 1] 다항식 $P(x)$를 $x-3$으로 나누었을 때의 나머지가 $14$이고, $x+2$로 나누었을 때의 나머지가 $-1$이다. $P(x)$를 $(x-3)(x+2)$로 나누었을 때의 몫을 $Q(x)$, 나머지를 $R(x)$라 할 때, $R(-1)$의 값을 구하는 과정을 서술하시오. [7.0점]",
    "choices": [],
    "answer": "$2$",
    "solution": "다항식 $P(x)$를 이차식 $(x-3)(x+2)$로 나누었을 때의 나머지 $R(x)$는 일차 이하의 다항식이므로 $R(x)=ax+b$ ($a, b$는 상수)라 놓을 수 있다.\n$$P(x)=(x-3)(x+2)Q(x)+ax+b$$\n나머지정리에 의하여 $P(3)=14$, $P(-2)=-1$이므로\n$$3a+b=14, \\quad -2a+b=-1$$\n첫째 식에서 둘째 식을 빼면 $5a=15 \\implies a=3$이고, $b=5$이다.\n따라서 $R(x)=3x+5$이므로 $R(-1)=3(-1)+5=2$이다.",
    "questionPlan": {
      "reason": "두 일차식 나눗셈 나머지 조건으로 이차식 나눗셈의 나머지 R(x)와 R(-1)을 구하는 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "R(x)=ax+b로 두고 P(3)=14, P(-2)=-1을 연립해 R(x)=3x+5, R(-1)=2를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제수를 $(x-3)(x+2)$로 바꾸고 $R(-1)=2$의 함숫값을 구하게 했다.",
    "primaryMethod": "$R(x)=ax+b$로 놓고 $P(3)=14, P(-2)=-1$을 대입해 연립한다.",
    "decisiveStep": "$R(x)=3x+5$를 구한 뒤 $R(-1)=2$를 계산한다.",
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
    "category": "항등식과 이차함수의 그래프",
    "tags": [
      "서술형",
      "항등식",
      "이차함수",
      "x절편"
    ],
    "content": "[서술형 2] 이차함수 $y=x^2+ax+3a-13$의 그래프는 실수 $a$의 값에 관계없이 항상 점 $P$를 지난다. 다음 물음에 답하시오. [7.0점]<br><br>(1) 점 $P$의 좌표를 구하는 과정을 서술하시오.<br>(2) 점 $P$가 이 이차함수의 꼭짓점일 때, 이 이차함수의 그래프의 $x$절편을 모두 구하는 과정을 서술하시오.",
    "choices": [],
    "answer": "(1) $(-3, -4)$ (2) $-5, -1$",
    "solution": "(1) 주어진 식을 실수 $a$에 대하여 정리하면\n$$(x+3)a+(x^2-y-13)=0$$\n이 등식이 $a$의 값에 관계없이 항상 성립하므로\n$$x+3=0, \\quad x^2-y-13=0$$\n따라서 $x=-3$, $y=(-3)^2-13=-4$이므로 점 $P$의 좌표는 $(-3, -4)$이다.\n(2) 점 $P(-3, -4)$가 이 이차함수의 꼭짓점이고 최고차항의 계수가 $1$이므로\n$$y=(x+3)^2-4$$\n이 그래프의 $x$절편을 구하기 위해 $y=0$을 대입하면\n$$(x+3)^2-4=0 \\implies (x+3)^2=4 \\implies x+3=\\pm 2$$\n따라서 $x$절편은 $-5, -1$이다.",
    "questionPlan": {
      "reason": "매개변수 a에 대한 항등식으로 정점 P를 구하고 P가 꼭짓점일 때 x절편을 구하는 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "a에 대한 항등식으로 P(-3, -4)를 구하고 y=(x+3)^2-4=0에서 x절편 -5, -1을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정점을 $P(-3, -4)$로 새로 설정해 $x$절편 $-5, -1$을 구하게 했다.",
    "primaryMethod": "$a$에 대한 내림차순 정리 $(x+3)a+(x^2-y-13)=0$으로 정점 $P(-3, -4)$를 구한다.",
    "decisiveStep": "$y=(x+3)^2-4=0$을 풀어 $x$절편 $-5, -1$을 구한다.",
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-033",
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
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "standardUnit": "이차방정식과 이차함수",
    "standardUnitOrder": 5,
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "구간별 이차함수와 직선의 교점 개수",
    "tags": [
      "서술형",
      "이차함수",
      "직선",
      "교점 개수",
      "판별식"
    ],
    "content": "[서술형 3] 함수 $f(x)=\\begin{cases} x^2-2x & (x\\le 1) \\\\ -x^2+6x-5 & (x>1) \\end{cases}$의 그래프와 직선 $y=mx-1$이 서로 다른 세 점에서 만나도록 하는 상수 $m$의 값의 범위를 구하는 과정을 서술하시오. [7.0점]",
    "choices": [],
    "answer": "$m<-4$ 또는 $1<m<2$",
    "solution": "직선 $y=mx-1$은 기울기가 $m$이고 점 $(0, -1)$을 지난다. 두 영역 $x\\le 1$과 $x>1$에서의 교점 개수를 나누어 조사하자.\n(1) $x\\le 1$인 영역: $x^2-2x=mx-1 \\implies h_1(x)=x^2-(m+2)x+1=0$\n- $m>0$일 때: $h_1(1)=-m<0$이므로 $x\\le 1$에서 항상 $1$개의 실근을 갖는다.\n- $m=0$일 때: $x^2-2x+1=(x-1)^2=0$에서 $x=1$ ($1$개).\n- $m<0$일 때: $h_1(1)=-m>0$이고 대칭축 $\\dfrac{m+2}{2}<1$이므로, 판별식 $D_1=(m+2)^2-4=m(m+4)>0$인 $m<-4$일 때 $2$개의 실근을 갖고, $m=-4$일 때 $1$개, $-4<m<0$일 때 $0$개를 갖는다.\n(2) $x>1$인 영역: $-x^2+6x-5=mx-1 \\implies h_2(x)=x^2+(m-6)x+4=0$\n- $m<1$일 때: $h_2(1)=m-1<0$이므로 $x>1$에서 항상 $1$개의 실근을 갖는다.\n- $m=1$일 때: $x^2-5x+4=(x-1)(x-4)=0$에서 $x>1$인 근은 $x=4$ ($1$개).\n- $m>1$일 때: $h_2(1)=m-1>0$이므로 $x>1$에서 서로 다른 두 실근을 가지려면 판별식 $D_2=(m-6)^2-16=(m-2)(m-10)>0$과 대칭축 $\\dfrac{6-m}{2}>1 \\implies m<4$를 동시에 만족해야 하므로 $1<m<2$일 때 $2$개, $m=2$일 때 $1$개, $m>2$일 때 $0$개이다.\n(1)과 (2)를 종합하면 전체 교점이 $3$개가 되는 경우는\n- $x\\le 1$에서 $2$개, $x>1$에서 $1$개인 경우: $m<-4$\n- $x\\le 1$에서 $1$개, $x>1$에서 $2$개인 경우: $1<m<2$\n따라서 구하는 상수 $m$의 값의 범위는 $m<-4$ 또는 $1<m<2$이다.",
    "questionPlan": {
      "reason": "구간 경계 x=1에서 나누어진 두 이차함수와 정점 (0, -1) 직선의 교점 개수가 3개가 될 m의 범위를 구하는 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "x<=1과 x>1 두 구간 각각에서 근의 분리로 교점 개수 0, 1, 2개를 구해 합이 3이 되는 m<-4 또는 1<m<2를 찾는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "경계를 $x=1$, 정점을 $(0, -1)$로 새로 구성해 양쪽 구간의 2+1, 1+2 분기를 깔끔하게 분석하게 했다.",
    "primaryMethod": "$x\\le 1$과 $x>1$ 두 영역에서 경계값 $h_1(1), h_2(1)$ 부호와 판별식·축 조건으로 교점 개수를 분류한다.",
    "decisiveStep": "교점이 $(2+1)$개일 때 $m<-4$, $(1+2)$개일 때 $1<m<2$임을 종합한다.",
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_DISTINCT_REAL_ROOTS",
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-035",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY"
  }
];
