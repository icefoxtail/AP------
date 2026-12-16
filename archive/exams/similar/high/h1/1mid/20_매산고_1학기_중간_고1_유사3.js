window.examTitle = "20_매산고_1학기_중간_고1_유사3";
window.examDisplayTitle = "2020 매산고 1학기 중간고사 고1 수학 유사3";
window.examMeta = {
  "stem": "20_매산고_1학기_중간_고1_유사3",
  "sourceArchiveFile": "original/high/h1/1mid/20_매산고_1학기_중간_고1_기출.js",
  "examFolder": "1mid",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 3,
  "questionCount": 20,
  "totalScore": 100.0,
  "ans_seq": [
    4,
    1,
    3,
    4,
    5,
    1,
    5,
    2,
    5,
    1,
    3,
    4,
    3,
    2,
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
    "points": 3.8,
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
    "content": "세 다항식 $A=2x^3+x^2-4x+3$, $B=x^3-3x^2+2x-1$, $C=-x^3+2x^2+3x+2$에 대하여 $A-2B+3C$의 전개식에서 $x^2$의 계수에서 $x$의 계수를 뺀 값은? [3.8점]",
    "choices": [
      "$6$",
      "$8$",
      "$10$",
      "$12$",
      "$14$"
    ],
    "answer": "④",
    "solution": "$A-2B+3C$에서 $x^2$의 계수는 $1-2(-3)+3(2)=1+6+6=13$이고, $x$의 계수는 $-4-2(2)+3(3)=-4-4+9=1$이다.\n따라서 구하는 값은 $13-1=12$이다.",
    "questionPlan": {
      "reason": "다항식의 덧셈·뺄셈과 계수 추출 기본 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "필요한 항의 계수만 모아 계산해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 삼차다항식의 선형결합에서 $x^2$과 $x$ 항의 계수만 추출하여 차를 구하는 기초 문항이다.",
    "primaryMethod": "$A-2B+3C$에서 $x^2$의 계수 $13$과 $x$의 계수 $1$을 각각 구해 뺀다.",
    "decisiveStep": "$x^2$의 계수 $13$과 $x$의 계수 $1$의 차가 $12$임을 확인한다.",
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
      "나머지정리"
    ],
    "content": "다항식 $P(x)=x^4-3x^2+kx+5$를 $x-1$로 나누었을 때의 나머지가 $8$일 때, $P(x)$를 $x+1$로 나누었을 때의 나머지는? (단, $k$는 상수이다.) [3.9점]",
    "choices": [
      "$-2$",
      "$0$",
      "$2$",
      "$4$",
      "$6$"
    ],
    "answer": "①",
    "solution": "나머지정리에 의해 $P(1)=1-3+k+5=8$이므로 $k=5$이다.\n따라서 $P(x)$를 $x+1$로 나누었을 때의 나머지는 $P(-1)=1-3-5+5=-2$이다.",
    "questionPlan": {
      "reason": "나머지정리 기본 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "수치대입만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "나머지정리로 미정계수 $k$를 정한 뒤 부호가 반대인 일차식으로 나눈 나머지를 구하는 기초 문항이다.",
    "primaryMethod": "$P(1)=8$에서 $k=5$를 구하고 $P(-1)$을 계산한다.",
    "decisiveStep": "$P(1)=3+k=8$에서 $k=5$를 얻어 $P(-1)=-2$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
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
    "points": 4.0,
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
    "category": "이차방정식과 이차함수 > 이차함수의 그래프와 x축의 교점",
    "tags": [
      "이차함수",
      "근과 계수의 관계"
    ],
    "content": "이차함수 $y=x^2+ax-12$의 그래프와 $x$축의 두 교점의 $x$좌표가 $3$, $b$일 때, 두 상수 $a$, $b$에 대하여 $a+b$의 값은? [4.0점]",
    "choices": [
      "$-7$",
      "$-5$",
      "$-3$",
      "$-1$",
      "$1$"
    ],
    "answer": "③",
    "solution": "이차방정식 $x^2+ax-12=0$의 두 근이 $3$, $b$이므로 근과 계수의 관계에 의해\n$$3b=-12 \\implies b=-4,\\quad -a=3+b=-1 \\implies a=1$$\n따라서 $a+b=1+(-4)=-3$이다.",
    "questionPlan": {
      "reason": "이차함수의 $x$절편과 근과 계수의 관계 기본 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "근과 계수의 관계만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수 그래프와 $x$축 교점을 이차방정식의 두 근으로 해석해 상수를 구하는 기초 문항이다.",
    "primaryMethod": "두 근의 곱 $3b=-12$에서 $b=-4$를 구하고, 두 근의 합 $3+b=-a$에서 $a=1$을 구한다.",
    "decisiveStep": "$b=-4, a=1$에서 $a+b=-3$을 얻는다.",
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
    "points": 4.1,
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
      "인수분해 공식"
    ],
    "content": "다음 중 다항식의 인수분해가 옳지 않은 것은? [4.1점]",
    "choices": [
      "$27x^3-1=(3x-1)(9x^2+3x+1)$",
      "$(x+y)^2-4z^2=(x+y+2z)(x+y-2z)$",
      "$x^3-6x^2y+12xy^2-8y^3=(x-2y)^3$",
      "$x^4+4=(x^2+2x+2)(x^2+2x-2)$",
      "$x^2-y^2+6y-9=(x+y-3)(x-y+3)$"
    ],
    "answer": "④",
    "solution": "① $a^3-b^3=(a-b)(a^2+ab+b^2)$에 의해 옳다.\n② 합차 공식에 의해 옳다.\n③ $(x-2y)^3=x^3-6x^2y+12xy^2-8y^3$이므로 옳다.\n④ $x^4+4=(x^2+2)^2-(2x)^2=(x^2+2x+2)(x^2-2x+2)$이므로 옳지 않다.\n⑤ $x^2-(y-3)^2=(x+y-3)(x-y+3)$이므로 옳다.\n따라서 옳지 않은 것은 ④이다.",
    "questionPlan": {
      "reason": "다항식 인수분해 공식 판별 기본 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "각 선택지 공식 확인으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세제곱·합차·보기차식 완전제곱 변형 인수분해 공식의 부호를 정확히 판별하는 기초 문항이다.",
    "primaryMethod": "보기차식 $x^4+4=(x^2+2)^2-(2x)^2$에 합차 공식을 적용해 ④의 부호 오류를 찾는다.",
    "decisiveStep": "$(x^2+2)^2-4x^2=(x^2+2x+2)(x^2-2x+2)$임을 확인한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-014",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_STANDARD"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-01",
    "subUnitKey": "H15-SA-01-POLYNOMIAL_DIVISION",
    "conceptClusterKey": "H15-SA-01-POLYNOMIAL_DIVISION",
    "category": "다항식의 연산 > 다항식의 나눗셈",
    "tags": [
      "다항식의 연산",
      "다항식의 나눗셈"
    ],
    "content": "다항식 $5x^4-2x^2+3$을 $x-3$으로 나누었을 때의 몫과 나머지를 각각 $Q(x)$, $R$이라 할 때, 다항식 $5x^4-2x^2+3$을 $4x-12$로 나누었을 때의 몫과 나머지를 차례대로 나열한 것은? [4.2점]",
    "choices": [
      "$Q(x)$, $R$",
      "$4Q(x)$, $R$",
      "$4Q(x)$, $4R$",
      "$\\dfrac{1}{4}Q(x)$, $4R$",
      "$\\dfrac{1}{4}Q(x)$, $R$"
    ],
    "answer": "⑤",
    "solution": "$5x^4-2x^2+3=(x-3)Q(x)+R=(4x-12)\\cdot\\dfrac{1}{4}Q(x)+R$이다.\n따라서 $4x-12$로 나누었을 때의 몫은 $\\dfrac{1}{4}Q(x)$, 나머지는 $R$이다.",
    "questionPlan": {
      "reason": "다항식 나눗셈 항등식 변형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "항등식 계수 조정만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차 제수가 $4$배가 될 때 몫은 $\\frac{1}{4}$배가 되고 나머지는 그대로임을 확인하는 문항이다.",
    "primaryMethod": "$(x-3)Q(x)+R$을 $(4x-12)\\cdot\\frac{1}{4}Q(x)+R$로 고쳐 몫과 나머지를 읽는다.",
    "decisiveStep": "제수가 $4$배이므로 몫이 $\\frac{1}{4}Q(x)$, 나머지가 $R$임을 확인한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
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
    "points": 4.3,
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
    "category": "이차방정식과 이차함수 > 이차함수의 그래프와 직선의 위치 관계",
    "tags": [
      "이차함수",
      "접선",
      "항등식"
    ],
    "content": "이차함수 $y=x^2+(2k+a+3)x+k^2-b$의 그래프가 실수 $k$의 값에 관계없이 항상 직선 $y=4x-2$와 접할 때, 두 상수 $a$, $b$에 대하여 $a+b$의 값은? [4.3점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "①",
    "solution": "이차함수의 그래프와 직선 $y=4x-2$가 접하므로 방정식\n$$x^2+(2k+a+3)x+k^2-b=4x-2 \\iff x^2+(2k+a-1)x+(k^2-b+2)=0$$\n의 판별식 $D=0$이어야 한다.\n$$D=(2k+a-1)^2-4(k^2-b+2)=4(a-1)k+(a-1)^2+4b-8=0$$\n이 등식이 실수 $k$에 대한 항등식이므로 $4(a-1)=0$, $(a-1)^2+4b-8=0$에서 $a=1$, $b=2$이다.\n따라서 $a+b=1+2=3$이다.",
    "questionPlan": {
      "reason": "접선 판별식과 항등식 결합 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "판별식 $D=0$ 후 $k$ 항등식 정리로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수와 직선의 접선 조건($D=0$)을 세운 뒤 매개변수 $k$에 대한 항등식으로 $a, b$를 구하는 문항이다.",
    "primaryMethod": "연립방정식의 판별식 $D=4(a-1)k+(a-1)^2+4b-8=0$을 $k$에 관한 항등식으로 푼다.",
    "decisiveStep": "$a-1=0$과 $4b-8=0$에서 $a=1, b=2$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_TANGENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-036",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY"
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
    "content": "이차방정식 $x^2-5x+a=0$의 두 근이 $\\alpha$, $\\beta$이고, 이차방정식 $x^2+bx+30=0$의 두 근이 $\\alpha+\\beta$, $\\alpha\\beta$일 때, 두 실수 $a$, $b$에 대하여 $a+b$의 값은? [4.3점]",
    "choices": [
      "$-9$",
      "$-8$",
      "$-7$",
      "$-6$",
      "$-5$"
    ],
    "answer": "⑤",
    "solution": "이차방정식 $x^2-5x+a=0$에서 근과 계수의 관계에 의해 $\\alpha+\\beta=5$, $\\alpha\\beta=a$이다.\n이차방정식 $x^2+bx+30=0$의 두 근이 $5$, $a$이므로 근과 계수의 관계에 의해\n$$5a=30 \\implies a=6,\\quad 5+a=-b \\implies b=-11$$\n따라서 $a+b=6+(-11)=-5$이다.",
    "questionPlan": {
      "reason": "두 이차방정식의 근과 계수의 관계 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "근과 계수의 관계 두 번 적용으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "첫째 방정식의 두 근의 합과 곱이 둘째 방정식의 두 근이 되는 연쇄 근과 계수의 관계 문항이다.",
    "primaryMethod": "$\\alpha+\\beta=5, \\alpha\\beta=a$를 둘째 방정식의 근으로 대입해 $5a=30$과 $5+a=-b$를 푼다.",
    "decisiveStep": "$a=6, b=-11$에서 $a+b=-5$를 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-029",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE"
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
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-01",
    "subUnitKey": "H15-SA-01-POLYNOMIAL_DIVISION",
    "conceptClusterKey": "H15-SA-01-POLYNOMIAL_DIVISION",
    "category": "다항식의 연산 > 조립제법",
    "tags": [
      "조립제법",
      "다항식의 나눗셈"
    ],
    "content": "다항식 $P(x)=3x^3-4x^2+5x+11$을 $3x+2$로 나누었을 때의 몫을 $Q(x)$, 나머지를 $R$이라 할 때, $Q(2)+R$의 값은? [4.5점]",
    "choices": [
      "$6$",
      "$8$",
      "$10$",
      "$12$",
      "$14$"
    ],
    "answer": "②",
    "solution": "$P(x)=3x^3-4x^2+5x+11$을 $x+\\dfrac{2}{3}$로 조립제법을 이용하여 나누면\n$$P(x)=\\left(x+\\dfrac{2}{3}\\right)(3x^2-6x+9)+5=(3x+2)(x^2-2x+3)+5$$\n이다. 따라서 $Q(x)=x^2-2x+3$, $R=5$이므로 $Q(2)=4-4+3=3$이고 $Q(2)+R=3+5=8$이다.",
    "questionPlan": {
      "reason": "조립제법 몫 보정 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "조립제법 후 몫을 $3$으로 나누어 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차항 계수가 $3$인 일차식으로 나눌 때 조립제법의 몫을 $3$으로 보정하는 핵심 문항이다.",
    "primaryMethod": "$x+\\frac{2}{3}$로 조립제법을 실행한 뒤 몫 $3x^2-6x+9$를 $3$으로 나누어 $Q(x)=x^2-2x+3$을 얻는다.",
    "decisiveStep": "$Q(x)=x^2-2x+3, R=5$에서 $Q(2)+R=8$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-005",
    "problemTypeKey": "PT_H1_POLY_DIVISION",
    "templateKey": "TPL_H1_POLY_DIVISION_EXECUTION"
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
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H15-SA-04-COMPLEX_OPERATION",
    "category": "복소수와 이차방정식 > 켤레복소수의 성질",
    "tags": [
      "복소수",
      "켤레복소수"
    ],
    "content": "등식 $z^2=5+2\\sqrt{6}i$를 만족시키는 복소수 $z$에 대하여 $(z\\overline{z})^2$의 값은? (단, $i=\\sqrt{-1}$이고, $\\overline{z}$는 $z$의 켤레복소수이다.) [4.4점]",
    "choices": [
      "$25$",
      "$31$",
      "$36$",
      "$42$",
      "$49$"
    ],
    "answer": "⑤",
    "solution": "$z^2=5+2\\sqrt{6}i$의 양변에 켤레복소수를 취하면 $\\overline{z}^2=5-2\\sqrt{6}i$이다.\n따라서\n$$(z\\overline{z})^2=z^2\\overline{z}^2=(5+2\\sqrt{6}i)(5-2\\sqrt{6}i)=25-(2\\sqrt{6}i)^2=25+24=49$$",
    "questionPlan": {
      "reason": "켤레복소수 성질을 활용하는 순수 복소수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "켤레복소수 곱셈만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$z$를 직접 구하지 않고 $(z\\overline{z})^2=z^2\\overline{z^2}$ 성질로 바로 값을 계산하는 문항이다.",
    "primaryMethod": "$(z\\overline{z})^2=z^2\\overline{z}^2$에 $5+2\\sqrt{6}i$와 그 켤레복소수 $5-2\\sqrt{6}i$를 대입해 곱한다.",
    "decisiveStep": "$25+24=49$를 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-024",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "templateKey": "TPL_H1_COMPLEX_CONJUGATE_NORM"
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
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-HIGHER_EQUATION",
    "conceptClusterKey": "H15-SA-07-HIGHER_EQUATION",
    "category": "여러 가지 방정식 > 삼차방정식의 근과 계수의 관계",
    "tags": [
      "삼차방정식",
      "근과 계수의 관계",
      "곱셈 공식"
    ],
    "content": "삼차방정식 $x^3-7x+5=0$의 세 근을 $\\alpha$, $\\beta$, $\\gamma$라 할 때, $(\\alpha+\\beta)^3+(\\beta+\\gamma)^3+(\\gamma+\\alpha)^3$의 값은? [4.4점]",
    "choices": [
      "$15$",
      "$10$",
      "$5$",
      "$-5$",
      "$-15$"
    ],
    "answer": "①",
    "solution": "삼차방정식의 근과 계수의 관계에 의해 $\\alpha+\\beta+\\gamma=0$, $\\alpha\\beta\\gamma=-5$이다.\n따라서 $\\alpha+\\beta=-\\gamma$, $\\beta+\\gamma=-\\alpha$, $\\gamma+\\alpha=-\\beta$이므로\n$$(\\alpha+\\beta)^3+(\\beta+\\gamma)^3+(\\gamma+\\alpha)^3=-(\\alpha^3+\\beta^3+\\gamma^3)$$\n이다. 이때 $\\alpha+\\beta+\\gamma=0$이므로 $\\alpha^3+\\beta^3+\\gamma^3=3\\alpha\\beta\\gamma$가 성립한다.\n그러므로 구하는 식의 값은 $-3\\alpha\\beta\\gamma=-3\\times(-5)=15$이다.",
    "questionPlan": {
      "reason": "삼차방정식 근과 계수의 관계와 세제곱 항등식 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$\\alpha+\\beta+\\gamma=0$ 조건 항등식으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\alpha+\\beta+\\gamma=0$을 이용해 두 근의 합의 세제곱 합을 $-3\\alpha\\beta\\gamma$로 즉시 축약하는 고난도 문항이다.",
    "primaryMethod": "$\\alpha+\\beta=-\\gamma$로 치환하고 $\\alpha+\\beta+\\gamma=0 \\implies \\alpha^3+\\beta^3+\\gamma^3=3\\alpha\\beta\\gamma$를 적용한다.",
    "decisiveStep": "$-3\\alpha\\beta\\gamma=-3(-5)=15$를 얻는다.",
    "crossConceptKeys": [
      "CC_CUBE_IDENTITY"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-039",
    "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
    "templateKey": "TPL_H1_HIGHER_FACTOR_ROOT"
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
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-03",
    "subUnitKey": "H15-SA-03-FACTORIZATION",
    "conceptClusterKey": "H15-SA-03-FACTORIZATION",
    "category": "나머지정리와 인수분해 > 인수분해의 활용",
    "tags": [
      "인수분해",
      "직각이등변삼각형"
    ],
    "content": "넓이가 $32$인 직각이등변삼각형 $ABC$의 세 변의 길이 $a$, $b$, $c$가 등식 $(a+b-c)(a-b+c)=(b+c-a)(a+b+c)$를 만족시킬 때, $\\dfrac{ab}{c}$의 값은? [4.5점]",
    "choices": [
      "$4\\sqrt{2}$",
      "$8$",
      "$8\\sqrt{2}$",
      "$16$",
      "$16\\sqrt{2}$"
    ],
    "answer": "③",
    "solution": "주어진 등식의 양변을 합차 공식으로 전개하면\n$$a^2-(b-c)^2=(b+c)^2-a^2 \\implies 2a^2=2(b^2+c^2) \\implies a^2=b^2+c^2$$\n이다. 따라서 빗변의 길이가 $a$인 직각이등변삼각형이므로 $b=c$이다.\n넓이가 $\\dfrac{1}{2}bc=\\dfrac{1}{2}b^2=32$이므로 $b=c=8$이고, $a=8\\sqrt{2}$이다.\n그러므로 $\\dfrac{ab}{c}=a=8\\sqrt{2}$이다.",
    "questionPlan": {
      "reason": "다항식 등식 정리와 직각이등변삼각형 넓이 결합 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "합차 전개로 빗변을 특정한 뒤 넓이로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "등식을 합차 공식으로 정리해 빗변이 $a$인 직각이등변삼각형임을 밝히고 넓이로부터 $\\frac{ab}{c}$를 구하는 문항이다.",
    "primaryMethod": "$a^2-(b-c)^2=(b+c)^2-a^2$에서 $a^2=b^2+c^2$($b=c$)을 얻어 넓이 $32$로 세 변을 구한다.",
    "decisiveStep": "$b=c=8$, $a=8\\sqrt{2}$에서 $\\frac{ab}{c}=8\\sqrt{2}$를 얻는다.",
    "crossConceptKeys": [
      "CC_GEOM_TRIANGLE"
    ],
    "conditionKeys": [
      "COND_POSITIVE_VAR"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-020",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_APPLICATION"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.6,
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
      "켤레복소수",
      "합답형"
    ],
    "content": "복소수 $z=a+bi$ ($a$, $b$는 $0$이 아닌 실수)에 대하여 $z^2-6z$가 실수일 때, &lt;보기&gt;에서 옳은 것만을 있는 대로 고른 것은? (단, $i=\\sqrt{-1}$이고, $\\overline{z}$는 $z$의 켤레복소수이다.) [4.6점]<br><br>&lt;보기&gt;<br>ㄱ. $\\overline{z}^2-6\\overline{z}$는 실수이다.<br>ㄴ. $z+\\overline{z}=6$<br>ㄷ. $z\\overline{z}\\le 9$",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄷ",
      "ㄱ, ㄴ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "④",
    "solution": "$z=a+bi$를 대입하면 $z^2-6z=(a^2-b^2-6a)+b(2a-6)i$이다.\n$z^2-6z$가 실수이고 $b\\neq 0$이므로 $2a-6=0$, 즉 $a=3$이다.\nㄱ. $\\overline{z}^2-6\\overline{z}=\\overline{z^2-6z}$이고 $z^2-6z$가 실수이므로 참이다.\nㄴ. $z+\\overline{z}=2a=6$이므로 참이다.\nㄷ. $z\\overline{z}=a^2+b^2=9+b^2$인데 $b\\neq 0$인 실수이므로 $z\\overline{z}>9$이다. 따라서 거짓이다.\n그러므로 옳은 것은 ㄱ, ㄴ이다.",
    "questionPlan": {
      "reason": "복소수 실수 조건과 켤레복소수 성질 판별 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "허수부 소거로 $a=3$을 확정해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$z^2-6z$의 허수부분이 $0$임을 이용해 $a=3$을 구하고 $b\\neq 0$ 조건으로 $z\\overline{z}$의 하한을 판별하는 합답형 문항이다.",
    "primaryMethod": "$z^2-6z$의 허수부분 $b(2a-6)=0$에서 $a=3$을 구해 각 보기를 판별한다.",
    "decisiveStep": "$b\\neq 0$이므로 $z\\overline{z}=9+b^2>9$가 되어 ㄷ이 거짓임을 확인한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONZERO_REAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-026",
    "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
    "templateKey": "TPL_H1_COMPLEX_REAL_IMAG_CONSTRAINT"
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
    "content": "이차함수 $y=x^2-2kx+2k+8$의 그래프는 $x$축과 한 점에서 만나고, 이차함수 $y=-x^2+4x+k-5$의 그래프는 $x$축과 서로 다른 두 점에서 만나도록 하는 실수 $k$의 값은? [4.6점]",
    "choices": [
      "$-2$",
      "$1$",
      "$4$",
      "$6$",
      "$8$"
    ],
    "answer": "③",
    "solution": "첫째 그래프가 $x$축과 한 점에서 만나므로 판별식 $\\dfrac{D_1}{4}=k^2-(2k+8)=k^2-2k-8=(k-4)(k+2)=0$에서 $k=4$ 또는 $k=-2$이다.\n둘째 그래프가 $x$축과 서로 다른 두 점에서 만나므로 판별식 $\\dfrac{D_2}{4}=2^2-(-1)(k-5)=k-1>0$, 즉 $k>1$이다.\n따라서 두 조건을 모두 만족시키는 실수 $k$의 값은 $4$이다.",
    "questionPlan": {
      "reason": "두 이차함수의 $x$축 교점 조건 연립 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "두 판별식 조건 연립으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "접점 조건($D_1=0$)에서 나온 두 후보 중 두 교점 조건($D_2>0$)을 만족하는 $k$를 고르는 문항이다.",
    "primaryMethod": "$D_1/4=0$에서 $k=-2, 4$를 얻고 $D_2/4=k-1>0$으로 $k=4$를 선택한다.",
    "decisiveStep": "$k>1$ 조건에 의해 $k=-2$가 제외되고 $k=4$만 남는다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_TANGENT",
      "COND_DISTINCT_REAL_ROOTS"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-034",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY"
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
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-03",
    "subUnitKey": "H15-SA-03-FACTORIZATION",
    "conceptClusterKey": "H15-SA-03-FACTORIZATION",
    "category": "나머지정리와 인수분해 > 고차식의 인수분해",
    "tags": [
      "인수분해",
      "자연수 조건",
      "합답형"
    ],
    "content": "세 자연수 $a$, $b$, $c$가 등식 $(a^2-16b^2-c^2)c^2=a^2(c^2-a^2+16b^2)$을 만족시킬 때, &lt;보기&gt;에서 옳은 것만을 있는 대로 고른 것은? [4.7점]<br><br>&lt;보기&gt;<br>ㄱ. $4b+c>a$<br>ㄴ. $a+4b>c^2$<br>ㄷ. $a=10$, $b+c=8$이면 $bc=12$이다.",
    "choices": [
      "ㄱ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "②",
    "solution": "주어진 등식을 전개하여 한쪽으로 이항하면\n$$a^2c^2-16b^2c^2-c^4=a^2c^2-a^4+16a^2b^2 \\iff a^4-c^4-16b^2(a^2+c^2)=0$$\n$$(a^2+c^2)(a^2-c^2-16b^2)=0$$\n$a, c$는 자연수이므로 $a^2+c^2>0$이고, 따라서 $a^2=(4b)^2+c^2$이다.\nㄱ. 세 양수 $a, 4b, c$가 직각삼각형의 세 변을 이루므로 삼각부등식에 의해 $4b+c>a$이다. (참)\nㄴ. 반례로 $a=5, b=1, c=3$은 $5^2=4^2+3^2$을 만족하지만 $a+4b=9=c^2$이므로 $a+4b>c^2$은 거짓이다.\nㄷ. $a=10, b+c=8$이면 $c=8-b$를 $100=16b^2+c^2$에 대입해 $17b^2-16b-36=(b-2)(17b+18)=0$이므로 자연수 $b=2, c=6$이고 $bc=12$이다. (참)\n따라서 옳은 것은 ㄱ, ㄷ이다.",
    "questionPlan": {
      "reason": "사차 다항식 등식 인수분해와 자연수 조건 합답형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "인수분해 후 직각삼각형·반례·이차방정식 판별로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복잡한 사차 등식을 $(a^2+c^2)(a^2-c^2-16b^2)=0$으로 인수분해해 피타고라스 관계식을 도출하고 세 명제를 검증하는 고난도 합답형이다.",
    "primaryMethod": "$a^2c^2$을 소거한 뒤 $(a^2+c^2)(a^2-c^2-16b^2)=0$으로 인수분해해 $a^2=(4b)^2+c^2$을 얻는다.",
    "decisiveStep": "$a^2=(4b)^2+c^2$을 도출해 ㄱ 참, $(5,1,3)$ 반례로 ㄴ 거짓, $b=2, c=6$으로 ㄷ 참을 보인다.",
    "crossConceptKeys": [
      "CC_NUMBER_THEORY"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-020",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_APPLICATION"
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
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_BASIC",
    "conceptClusterKey": "H15-SA-04-COMPLEX_BASIC",
    "category": "복소수와 이차방정식 > 허근과 복소수의 상등",
    "tags": [
      "허근",
      "복소수 상등",
      "이차함수"
    ],
    "content": "이차방정식 $x^2+x+1=0$의 두 근 $\\alpha$, $\\beta$에 대하여 이차함수 $f(x)=x^2+px+q$가 $f(\\alpha^2)=2\\alpha$, $f(\\beta^2)=2\\beta$를 만족시킬 때, 두 실수 $p$, $q$에 대하여 $p^2+q^2$의 값은? [4.7점]",
    "choices": [
      "$1$",
      "$2$",
      "$4$",
      "$5$",
      "$8$"
    ],
    "answer": "②",
    "solution": "$\\alpha$는 $x^2+x+1=0$의 허근이므로 $\\alpha^2+\\alpha+1=0$, $\\alpha^3=1$이다.\n따라서 $\\alpha^4=\\alpha$이고 $\\alpha^2=-1-\\alpha$이므로 $f(\\alpha^2)=2\\alpha$에 대입하면\n$$\\alpha^4+p\\alpha^2+q=\\alpha+p(-1-\\alpha)+q=(1-p)\\alpha+(q-p)=2\\alpha$$\n즉 $(1+p)\\alpha+(p-q)=0$이다.\n$p, q$는 실수이고 $\\alpha$는 허수이므로 복소수가 서로 같을 조건에 의해 $1+p=0$, $p-q=0$이다.\n따라서 $p=-1$, $q=-1$이므로 $p^2+q^2=(-1)^2+(-1)^2=2$이다.",
    "questionPlan": {
      "reason": "허근의 차수 낮추기와 복소수 상등 결합 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$\\alpha^3=1$ 차수 축소와 허수 항등식으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\alpha^3=1$과 $\\alpha^2=-1-\\alpha$로 $f(\\alpha^2)$를 $\\alpha$의 일차식으로 낮춘 뒤 허수 $\\alpha$의 실계수 상등 조건을 적용하는 고난도 문항이다.",
    "primaryMethod": "$\\alpha^4=\\alpha, \\alpha^2=-1-\\alpha$를 대입해 $(1+p)\\alpha+(p-q)=0$을 얻고 실계수 조건으로 $p, q$를 구한다.",
    "decisiveStep": "$(1+p)\\alpha+(p-q)=0$에서 $p=-1, q=-1$을 얻어 $p^2+q^2=2$를 구한다.",
    "crossConceptKeys": [
      "CC_COMPLEX_OMEGA"
    ],
    "conditionKeys": [
      "COND_REAL_NUMBERS"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-022",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 5.0,
    "questionType": "단답형",
    "layoutTag": "default",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-DISCRIMINANT",
    "conceptClusterKey": "H15-SA-05-DISCRIMINANT",
    "category": "이차방정식과 이차함수 > 이차부등식과 판별식",
    "tags": [
      "이차부등식",
      "판별식"
    ],
    "content": "이차부등식 $4x^2+(a-3)x+a-3\\le 0$이 해를 갖지 않도록 하는 정수 $a$의 최댓값을 구하시오. [5점]",
    "choices": [],
    "answer": "$18$",
    "solution": "모든 실수 $x$에 대하여 $4x^2+(a-3)x+a-3>0$이 성립해야 하므로 판별식 $D<0$이어야 한다.\n$$D=(a-3)^2-16(a-3)=(a-3)(a-19)<0 \\implies 3<a<19$$\n따라서 정수 $a$의 최댓값은 $18$이다.",
    "questionPlan": {
      "reason": "절대이차부등식 조건을 판별식으로 푸는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "판별식 부등식 풀이만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차부등식이 해를 갖지 않을 조건을 반대 부등호가 항상 성립할 판별식 $D<0$으로 전환하는 단답형이다.",
    "primaryMethod": "$4x^2+(a-3)x+a-3>0$이 항상 성립하도록 $D=(a-3)(a-19)<0$을 푼다.",
    "decisiveStep": "$3<a<19$에서 정수 $a$의 최댓값이 $18$임을 확인한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER_VAR"
    ],
    "integrationPattern": "NONE",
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
    "points": 5.0,
    "questionType": "단답형",
    "layoutTag": "default",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-IDENTITY",
    "conceptClusterKey": "H15-SA-02-IDENTITY",
    "category": "나머지정리와 인수분해 > 다항식의 대칭성과 나머지정리",
    "tags": [
      "항등식",
      "나머지정리"
    ],
    "content": "최고차항의 계수가 $4$인 삼차다항식 $f(x)$와 최고차항의 계수가 $1$인 이차다항식 $g(x)$가 다음 조건을 만족시킨다.<br><br>(가) 모든 실수 $x$에 대하여 $f(x)+f(-x)=0$이다.<br>(나) 모든 실수 $x$에 대하여 $g(x)-g(-x)=0$이다.<br>(다) 다항식 $f(x)+g(x)$는 $x-1$로 나누어떨어진다.<br><br>$f(3)+3g(2)$의 값을 구하시오. [5점]",
    "choices": [],
    "answer": "$105$",
    "solution": "조건 (가)에서 $f(-x)=-f(x)$이므로 $f(x)$는 홀수 차수 항으로만 이루어진 $f(x)=4x^3+ax$ 꼴이다.\n조건 (나)에서 $g(-x)=g(x)$이므로 $g(x)$는 짝수 차수 항과 상수항으로만 이루어진 $g(x)=x^2+b$ 꼴이다.\n조건 (다)에서 $f(1)+g(1)=0$이므로 $(4+a)+(1+b)=0$, 즉 $a+b=-5$이다.\n따라서 $f(3)+3g(2)=(108+3a)+3(4+b)=120+3(a+b)=120+3(-5)=105$이다.",
    "questionPlan": {
      "reason": "다항식의 기함수·우함수 대칭성과 나머지정리 결합 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "기우성 차수 소거 후 $a+b$ 묶음 대입으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기함수·우함수 항등식 조건으로 미정계수를 각 1개로 줄인 뒤 $a+b$의 값만으로 목표식을 구하는 단답형이다.",
    "primaryMethod": "$f(x)=4x^3+ax$, $g(x)=x^2+b$로 두고 $f(1)+g(1)=0$에서 $a+b=-5$를 얻어 $f(3)+3g(2)$에 대입한다.",
    "decisiveStep": "$f(3)+3g(2)=120+3(a+b)$에 $a+b=-5$를 대입해 $105$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_DIVISIBLE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-007",
    "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
    "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 5.0,
    "questionType": "단답형",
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
      "접선",
      "넓이"
    ],
    "content": "이차함수 $y=\\dfrac{1}{4k}(x+2k)^2$의 그래프는 $0$이 아닌 실수 $k$의 값에 관계없이 항상 서로 다른 두 직선 $l$, $m$과 접한다. 두 직선 $l$, $m$과 직선 $x=5$로 둘러싸인 부분의 넓이를 구하시오. [5점]",
    "choices": [],
    "answer": "$25$",
    "solution": "접하는 직선을 $y=ax+b$라 하고 연립하면\n$$(x+2k)^2=4k(ax+b) \\iff x^2+4(1-a)kx+4k(k-b)=0$$\n접하므로 판별식 $\\dfrac{D}{4}=4(1-a)^2k^2-4k(k-b)=4\\{(1-a)^2-1\\}k^2+4bk=0$이다.\n이 식이 $0$이 아닌 모든 실수 $k$에 대하여 성립하므로 $(1-a)^2=1$, $b=0$에서 $a=0$ 또는 $a=2$이다.\n즉 두 직선은 $y=0$과 $y=2x$이고, 직선 $x=5$와 만나는 점은 각각 $(5,\\;0)$, $(5,\\;10)$이므로 둘러싸인 삼각형의 넓이는 $\\dfrac{1}{2}\\times 5\\times 10=25$이다.",
    "questionPlan": {
      "reason": "포물선족의 공통접선과 둘러싸인 도형 넓이 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "접선 방정식 두 개 결정 후 삼각형 넓이로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "매개변수 $k$가 변하는 포물선족에 항상 접하는 두 직선을 판별식 항등식으로 구해 삼각형 넓이를 구하는 문항이다.",
    "primaryMethod": "$\\frac{1}{4k}(x+2k)^2=ax+b$의 판별식 $D/4=0$을 $k$에 대한 항등식으로 풀어 $y=0, y=2x$를 구한다.",
    "decisiveStep": "두 직선 $y=0, y=2x$와 $x=5$가 만드는 삼각형의 넓이 $\\frac{1}{2}\\times 5\\times 10=25$를 구한다.",
    "crossConceptKeys": [
      "CC_GEOM_AREA"
    ],
    "conditionKeys": [
      "COND_NONZERO_REAL",
      "COND_TANGENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-036",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 10.0,
    "questionType": "서술형",
    "layoutTag": "default",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": "H15-SA-02-REMAINDER_FACTOR",
    "category": "나머지정리와 인수분해 > 인수정리와 인수분해",
    "tags": [
      "인수정리",
      "인수분해",
      "최댓값과 최솟값"
    ],
    "content": "다항식 $f(x)=x^4-x^3-7x^2+x+6$을 $x+a$로 나누었을 때의 몫을 $Q(x)$라 하자. 실수 $a$에 대하여 다항식 $f(x)$가 $x+a$로 나누어떨어질 때, $Q(2a)$의 최댓값과 최솟값의 합을 구하고 그 과정을 서술하시오. [10점]",
    "choices": [],
    "answer": "$-125$",
    "solution": "$f(1)=1-1-7+1+6=0$, $f(-1)=1+1-7-1+6=0$이므로 조립제법으로 인수분해하면\n$$f(x)=(x-1)(x+1)(x^2-x-6)=(x-1)(x+1)(x-3)(x+2)$$\n이다. $f(x)$가 $x+a$로 나누어떨어지므로 $-a\\in\\{-2, -1, 1, 3\\}$, 즉 $a\\in\\{-3, -1, 1, 2\\}$이다.\n각 경우에 대하여 $Q(2a)$를 계산하면:\n· $a=-3$ ($x-3$으로 나눔): $Q(x)=(x-1)(x+1)(x+2)$이므로 $Q(-6)=(-7)(-5)(-4)=-140$\n· $a=-1$ ($x-1$로 나눔): $Q(x)=(x+1)(x-3)(x+2)$이므로 $Q(-2)=0$\n· $a=1$ ($x+1$로 나눔): $Q(x)=(x-1)(x-3)(x+2)$이므로 $Q(2)=1\\cdot(-1)\\cdot 4=-4$\n· $a=2$ ($x+2$로 나눔): $Q(x)=(x-1)(x+1)(x-3)$이므로 $Q(4)=3\\cdot 5\\cdot 1=15$\n따라서 $Q(2a)$의 최댓값은 $15$, 최솟값은 $-140$이므로 그 합은 $15+(-140)=-125$이다.",
    "questionPlan": {
      "reason": "사차다항식 인수분해와 몫의 함숫값 비교 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "네 일차 인수로 분해한 뒤 4가지 경우 대입으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사차다항식을 네 일차식의 곱으로 인수분해한 뒤 가능한 네 $a$ 값에 대한 몫 $Q(2a)$를 모두 구해 최대·최소를 합산하는 서술형이다.",
    "primaryMethod": "$f(x)=(x-1)(x+1)(x-3)(x+2)$로 인수분해해 $a\\in\\{-3,-1,1,2\\}$별 $Q(2a)$를 계산한다.",
    "decisiveStep": "네 값 $-140, 0, -4, 15$ 중 최댓값 $15$와 최솟값 $-140$을 더해 $-125$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_DIVISIBLE"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-011",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 10.0,
    "questionType": "서술형",
    "layoutTag": "default",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-EQUATION_APPLICATION",
    "conceptClusterKey": "H15-SA-07-EQUATION_APPLICATION",
    "category": "여러 가지 방정식 > 삼차방정식과 연립부등식",
    "tags": [
      "삼차방정식",
      "중근",
      "연립이차부등식"
    ],
    "content": "$x$에 대한 삼차방정식 $x^3+3kpx^2+4k^3=0$의 중근을 $\\alpha$, 나머지 한 근을 $\\beta$ ($\\alpha>\\beta$)라 하자. $\\alpha^2+\\beta^2=45$일 때, 다음 물음에 답하고 그 과정을 서술하시오. [총 10점]<br><br>1) $\\alpha$, $\\beta$의 값을 구하시오. [2점]<br>2) 두 실수 $k$, $p$의 값을 구하시오. [2점]<br>3) 연립부등식 $\\begin{cases}kp(x-\\alpha)(x-\\beta)>0\\\\x^2-(2n+5)x+n^2+5n\\ge 0\\end{cases}$을 만족시키는 정수 $x$가 $4$개가 되도록 하는 모든 정수 $n$의 값의 합을 구하시오. [6점]",
    "choices": [],
    "answer": "1) $\\alpha=6$, $\\beta=-3$; 2) $k=3$, $p=-1$; 3) $-5$",
    "solution": "1) 중근이 $\\alpha$, 나머지 한 근이 $\\beta$이므로 삼차방정식은 $(x-\\alpha)^2(x-\\beta)=0$, 즉\n$$x^3-(2\\alpha+\\beta)x^2+(\\alpha^2+2\\alpha\\beta)x-\\alpha^2\\beta=0$$\n이다. $x$의 계수가 $0$이므로 $\\alpha(\\alpha+2\\beta)=0$이고, $\\alpha=0$이면 $\\beta=\\pm 3\\sqrt{5}$인데 $\\alpha>\\beta$에서 $0>-3\\sqrt{5}$이지만 상수항 $-\\alpha^2\\beta=0\\implies k=0$이 되어 중근이 아닌 삼중근이 된다. 따라서 $\\alpha=-2\\beta$이다.\n$\\alpha^2+\\beta^2=5\\beta^2=45$에서 $\\beta^2=9$이고 $\\alpha>\\beta$이므로 $\\beta=-3$, $\\alpha=6$이다.\n2) 계수를 비교하면 $4k^3=-\\alpha^2\\beta=-36\\times(-3)=108$이므로 $k^3=27$, 즉 $k=3$이다.\n또 $3kp=-(2\\alpha+\\beta)=-(12-3)=-9$이므로 $9p=-9$, 즉 $p=-1$이다.\n3) $kp=-3<0$이므로 첫째 부등식은 $(x-6)(x+3)<0$, 즉 $-3<x<6$이고 이 범위의 정수는 $\\{-2, -1, 0, 1, 2, 3, 4, 5\\}$의 $8$개이다.\n둘째 부등식은 $(x-n)(x-n-5)\\ge 0$, 즉 $x\\le n$ 또는 $x\\ge n+5$이므로 정수 $x$ 중 $\\{n+1, n+2, n+3, n+4\\}$의 $4$개만 제외한다.\n따라서 전체 $8$개의 정수 중 정확히 $4$개가 남으려면 제외되는 $4$개의 정수가 모두 $\\{-2, -1, 0, 1, 2, 3, 4, 5\\}$ 안에 포함되어야 하므로\n$$-2\\le n+1 \\quad\\text{이고}\\quad n+4\\le 5 \\implies -3\\le n\\le 1$$\n이다. 정수 $n$은 $-3, -2, -1, 0, 1$이므로 그 합은 $-3-2-1+0+1=-5$이다.",
    "questionPlan": {
      "reason": "삼차방정식 중근과 연립이차부등식 정수해 조건 결합 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "근과 계수 비교 후 정수해 집합 차집합 개수로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차방정식의 일차항 계수 $0$ 조건으로 $\\alpha=-2\\beta$를 유도하고, 연립이차부등식의 해 중 정수해가 정확히 $4$개 남도록 매개변수 $n$의 범위를 정하는 최고난도 서술형이다.",
    "primaryMethod": "$\\alpha^2+2\\alpha\\beta=0$에서 $\\alpha=-2\\beta$를 얻어 $\\alpha=6, \\beta=-3, k=3, p=-1$을 구한 뒤 제외되는 $4$개 연속 정수가 $(-3,6)$ 안에 들어가도록 $n$ 범위를 잡는다.",
    "decisiveStep": "$-2\\le n+1$과 $n+4\\le 5$에서 $-3\\le n\\le 1$을 얻어 합 $-5$를 구한다.",
    "crossConceptKeys": [
      "CC_INEQUALITY_SYSTEM"
    ],
    "conditionKeys": [
      "COND_DOUBLE_ROOT",
      "COND_INTEGER_VAR"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-043",
    "problemTypeKey": null,
    "templateKey": null
  }
];
