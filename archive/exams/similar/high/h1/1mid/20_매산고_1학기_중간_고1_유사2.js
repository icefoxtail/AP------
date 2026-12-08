/* 2020학년도 매산고 고1 1학기 중간고사 발전형 유사시험지 (유사2) */
window.examTitle = "20_매산고_1학기_중간_고1_유사2";
window.examDisplayTitle = "20_매산고_1학기_중간_고1_유사2";
window.examMeta = {
  "stem": "20_매산고_1학기_중간_고1_유사2",
  "sourceArchiveFile": "original/high/h1/1mid/20_매산고_1학기_중간_고1_기출.js",
  "examFolder": "1mid",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 20,
  "totalScore": 100.0,
  "generatedAt": "2026-12-03"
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
      "다항식의 덧셈과 뺄셈",
      "다항식의 덧셈·뺄셈"
    ],
    "content": "세 다항식 $A=x^3-2x^2+3x-1$, $B=2x^3+x^2-x+4$, $C=-x^3+3x^2+2x-5$에 대하여 $2A-B+C$의 전개식에서 $x^2$의 계수와 상수항의 합은? [3.8점]",
    "choices": [
      "$-17$",
      "$-16$",
      "$-15$",
      "$-14$",
      "$-13$"
    ],
    "answer": "⑤",
    "solution": "$2A-B+C$에서 $x^2$의 계수는 $2(-2)-1+3=-2$이고,\n상수항은 $2(-1)-4+(-5)=-11$이다.\n따라서 구하는 합은 $-2+(-11)=-13$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식의 덧셈·뺄셈과 계수 추출 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "동류항 계수 합산만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 삼차다항식의 일차결합에서 $x^2$의 계수와 상수항을 각각 추출해 더하는 기본 문항이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
    "templateKey": "TPL_H1_POLY_OPERATION_DIRECT",
    "rpmPrimaryRecordId": "H1-RPM-002"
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
    "category": "항등식과 나머지정리 > 나머지정리",
    "tags": [
      "항등식과 나머지정리",
      "나머지정리",
      "일차식으로 나눈 나머지"
    ],
    "content": "다항식 $P(x)=x^4-2x^2+kx+3$을 $x+1$로 나누었을 때의 나머지가 $6$일 때, $P(x)$를 $x-1$로 나누었을 때의 나머지는? (단, $k$는 상수이다.) [3.9점]",
    "choices": [
      "$-6$",
      "$-5$",
      "$-4$",
      "$-3$",
      "$-2$"
    ],
    "answer": "⑤",
    "solution": "나머지정리에 의해 $P(-1)=1-2-k+3=2-k=6 \\implies k=-4$이다.\n따라서 $P(x)=x^4-2x^2-4x+3$이므로 $x-1$로 나눈 나머지는 $P(1)=1-2-4+3=-2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "나머지정리 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수치 대입만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "나머지정리로 미정계수를 구한 뒤 다른 일차식으로 나눈 나머지를 구하는 문항이다.",
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
    "templateKey": "TPL_H1_REMAINDER_DIRECT_SUBSTITUTION",
    "rpmPrimaryRecordId": "H1-RPM-009"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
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
    "category": "이차방정식과 이차함수 > 그래프와 근",
    "tags": [
      "이차방정식과 이차함수",
      "그래프와 근",
      "x축과의 교점"
    ],
    "content": "이차함수 $y=x^2+ax-10$의 그래프와 $x$축의 두 교점의 $x$좌표가 $-2$, $b$일 때, 두 상수 $a$, $b$에 대하여 $a-b$의 값은? [4.0점]",
    "choices": [
      "$-8$",
      "$-6$",
      "$-4$",
      "$2$",
      "$8$"
    ],
    "answer": "①",
    "solution": "이차방정식 $x^2+ax-10=0$의 두 근이 $-2$, $b$이므로 근과 계수의 관계에 의해\n$(-2)\\cdot b=-10 \\implies b=5$, $-2+5=-a \\implies a=-3$이다.\n따라서 $a-b=-3-5=-8$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수의 $x$절편과 근과 계수의 관계 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수 그래프와 $x$축의 교점 $x$좌표를 이차방정식의 두 근으로 해석해 계수의 차를 구하는 문항이다.",
    "crossConceptKeys": [
      "CC_VIETA_FORMULAS_QUADRATIC"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY",
    "rpmPrimaryRecordId": "H1-RPM-033"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "stack",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-03",
    "subUnitKey": "H15-SA-03-FACTORIZATION",
    "conceptClusterKey": "H15-SA-03-FACTORIZATION",
    "category": "인수분해 > 인수분해 공식",
    "tags": [
      "인수분해",
      "인수분해 공식",
      "제곱식"
    ],
    "content": "다음 중 다항식의 인수분해가 옳지 않은 것은? [4.1점]",
    "choices": [
      "$x^3+3x^2y+3xy^2+y^3=(x+y)^3$",
      "$8x^3-27=(2x-3)(4x^2-6x+9)$",
      "$a^2-4b^2+4b-1=(a+2b-1)(a-2b+1)$",
      "$(x+1)(x+2)(x+3)(x+4)+1=(x^2+5x+5)^2$",
      "$x^4+x^2+1=(x^2+x+1)(x^2-x+1)$"
    ],
    "answer": "②",
    "solution": "① $(x+y)^3$ (옳음)\n② $8x^3-27=(2x)^3-3^3=(2x-3)(4x^2+6x+9)$이다. 따라서 ②는 옳지 않다.\n③ $a^2-(2b-1)^2=(a+2b-1)(a-2b+1)$ (옳음)\n④ $(x^2+5x+4)(x^2+5x+6)+1=(x^2+5x+5)^2-1+1=(x^2+5x+5)^2$ (옳음)\n⑤ $(x^2+1)^2-x^2=(x^2+x+1)(x^2-x+1)$ (옳음)",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 인수분해 공식 판별 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "공식 확인만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다항식의 인수분해 공식과 치환 인수분해에서 부호·계수 오류를 판별하는 문항이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
    "rpmPrimaryRecordId": "H1-RPM-015"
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
      "다항식의 나눗셈",
      "몫과 나머지"
    ],
    "content": "다항식 $2x^4+3x^2-4$를 $x-1$로 나누었을 때의 몫과 나머지를 각각 $Q(x)$, $R$이라 할 때, 다항식 $2x^4+3x^2-4$를 $3x-3$으로 나누었을 때의 몫과 나머지를 차례대로 나열한 것은? [4.2점]",
    "choices": [
      "$\\dfrac{1}{3}Q(x)$, $R$",
      "$3Q(x)$, $R$",
      "$\\dfrac{1}{3}Q(x)$, $3R$",
      "$Q(x)$, $\\dfrac{1}{3}R$",
      "$3Q(x)$, $\\dfrac{1}{3}R$"
    ],
    "answer": "①",
    "solution": "$2x^4+3x^2-4=(x-1)Q(x)+R=\\dfrac{1}{3}(3x-3)Q(x)+R=(3x-3)\\cdot\\dfrac{1}{3}Q(x)+R$이다.\n따라서 $3x-3$으로 나누었을 때의 몫은 $\\dfrac{1}{3}Q(x)$, 나머지는 $R$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 나눗셈 항등식 변형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "상수배 변형만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "나눗셈 항등식에서 나누는 일차식이 $3$배 될 때 몫과 나머지의 변화를 구하는 문항이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "problemTypeKey": "PT_H1_POLY_DIVISION",
    "templateKey": "TPL_H1_POLY_DIVISION_EXECUTION",
    "rpmPrimaryRecordId": "H1-RPM-006"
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
    "category": "이차방정식과 이차함수 > 직선과 포물선",
    "tags": [
      "이차방정식과 이차함수",
      "직선과 포물선",
      "접선 조건"
    ],
    "content": "이차함수 $y=x^2+(2k+a-2)x+k^2-b$의 그래프가 실수 $k$의 값에 관계없이 항상 직선 $y=-2x+3$과 접할 때, 두 상수 $a$, $b$에 대하여 $a+b$의 값은? [4.3점]",
    "choices": [
      "$-5$",
      "$-4$",
      "$-3$",
      "$-2$",
      "$-1$"
    ],
    "answer": "③",
    "solution": "$x^2+(2k+a-2)x+k^2-b=-2x+3$에서 $x^2+(2k+a)x+k^2-b-3=0$이다.\n항상 접하므로 판별식 $D=(2k+a)^2-4(k^2-b-3)=4ak+a^2+4b+12=0$이 $k$에 대한 항등식이다.\n따라서 $4a=0 \\implies a=0$이고, $a^2+4b+12=0 \\implies b=-3$이다.\n그러므로 $a+b=0+(-3)=-3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "접선 판별식과 항등식을 결합한 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 전개와 항등식 계수 비교로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "포물선이 $k$의 값에 관계없이 항상 직선에 접할 조건을 판별식 항등식으로 푸는 문항이다.",
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [
      "COND_DOUBLE_ROOT",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
    "rpmPrimaryRecordId": "H1-RPM-036"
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
    "category": "이차방정식 > 근과 계수의 관계",
    "tags": [
      "이차방정식",
      "근과 계수의 관계",
      "근으로 방정식 구성"
    ],
    "content": "이차방정식 $x^2-4x+a=0$의 두 근이 $\\alpha$, $\\beta$이고, 이차방정식 $x^2+bx-12=0$의 두 근이 $\\alpha+\\beta$, $\\alpha\\beta$일 때, 두 실수 $a$, $b$에 대하여 $a+b$의 값은? [4.3점]",
    "choices": [
      "$-5$",
      "$-4$",
      "$-3$",
      "$-2$",
      "$-1$"
    ],
    "answer": "②",
    "solution": "$x^2-4x+a=0$에서 $\\alpha+\\beta=4$, $\\alpha\\beta=a$이다.\n$x^2+bx-12=0$의 두 근이 $4$, $a$이므로 근과 계수의 관계에 의해\n$4\\cdot a=-12 \\implies a=-3$, $4+(-3)=-b \\implies b=-1$이다.\n따라서 $a+b=-3+(-1)=-4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 이차방정식의 근과 계수의 관계 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계 연속 적용으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "한 이차방정식의 두 근의 합과 곱을 근으로 갖는 다른 이차방정식에서 미정계수를 연쇄 결정하는 문항이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "NONE",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_VIETA_TRANSFORMED_ROOT",
    "rpmPrimaryRecordId": "H1-RPM-030"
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
    "category": "다항식의 연산 > 다항식의 나눗셈",
    "tags": [
      "다항식의 연산",
      "다항식의 나눗셈",
      "다항식을 일차식으로 나누기"
    ],
    "content": "다항식 $P(x)=2x^3-x^2+4x+3$을 $2x-1$로 나누었을 때의 몫을 $Q(x)$, 나머지를 $R$이라 할 때, $Q(3)+R$의 값은? [4.5점]",
    "choices": [
      "$12$",
      "$14$",
      "$16$",
      "$18$",
      "$20$"
    ],
    "answer": "③",
    "solution": "$x-\\dfrac{1}{2}$에 대해 조립제법을 시행하면 $P(x)=\\left(x-\\dfrac{1}{2}\\right)(2x^2+4)+5=(2x-1)(x^2+2)+5$이다.\n따라서 $Q(x)=x^2+2$, $R=5$이므로 $Q(3)+R=(3^2+2)+5=16$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조립제법 몫 보정 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "조립제법과 계수 보정만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차항 계수가 $2$인 일차식 $2x-1$로 나눈 몫과 나머지를 조립제법 몫 보정으로 구하는 문항이다.",
    "crossConceptKeys": [
      "CC_FACTORIZATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "problemTypeKey": "PT_H1_POLY_DIVISION",
    "templateKey": "TPL_H1_POLY_DIVISION_EXECUTION",
    "rpmPrimaryRecordId": "H1-RPM-005"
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
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H15-SA-04-COMPLEX_OPERATION",
    "category": "복소수 > 복소수의 연산",
    "tags": [
      "복소수",
      "복소수의 연산",
      "켤레복소수"
    ],
    "content": "등식 $z^2=3+4\\sqrt{2}i$를 만족시키는 복소수 $z$에 대하여 $(z\\overline{z})^2$의 값은? (단, $i=\\sqrt{-1}$이고, $\\overline{z}$는 $z$의 켤레복소수이다.) [4.4점]",
    "choices": [
      "$41$",
      "$39$",
      "$37$",
      "$25$",
      "$17$"
    ],
    "answer": "①",
    "solution": "$z^2=3+4\\sqrt{2}i$의 양변에 켤레복소수를 취하면 $\\overline{z}^2=\\overline{z^2}=3-4\\sqrt{2}i$이다.\n따라서 $(z\\overline{z})^2=z^2\\overline{z}^2=(3+4\\sqrt{2}i)(3-4\\sqrt{2}i)=9+32=41$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "켤레복소수의 성질을 활용하는 순수 복소수 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "켤레복소수 곱셈만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복소수의 제곱과 켤레복소수의 성질 $(z\\overline{z})^2=z^2\\overline{z^2}$을 이용해 값을 구하는 문항이다.",
    "crossConceptKeys": [
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "templateKey": "TPL_H1_COMPLEX_CONJUGATE_NORM",
    "rpmPrimaryRecordId": "H1-RPM-024"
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
    "category": "여러 가지 방정식 > 삼차·사차방정식",
    "tags": [
      "여러 가지 방정식",
      "삼차·사차방정식",
      "치환형"
    ],
    "content": "삼차방정식 $x^3-5x+7=0$의 세 근을 $\\alpha$, $\\beta$, $\\gamma$라 할 때, $(\\alpha+\\beta)^3+(\\beta+\\gamma)^3+(\\gamma+\\alpha)^3$의 값은? [4.4점]",
    "choices": [
      "$-21$",
      "$-7$",
      "$14$",
      "$21$",
      "$35$"
    ],
    "answer": "④",
    "solution": "삼차방정식의 근과 계수의 관계에서 $\\alpha+\\beta+\\gamma=0$, $\\alpha\\beta\\gamma=-7$이다.\n따라서 $\\alpha+\\beta=-\\gamma$, $\\beta+\\gamma=-\\alpha$, $\\gamma+\\alpha=-\\beta$이다.\n$(\\alpha+\\beta)^3+(\\beta+\\gamma)^3+(\\gamma+\\alpha)^3=-(\\alpha^3+\\beta^3+\\gamma^3)$이고,\n$\\alpha+\\beta+\\gamma=0$일 때 $\\alpha^3+\\beta^3+\\gamma^3=3\\alpha\\beta\\gamma$이므로 구하는 값은 $-3\\alpha\\beta\\gamma=-3\\cdot(-7)=21$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차방정식의 근과 계수의 관계와 세제곱 항등식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "근의 합 0 조건과 세제곱 항등식으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차방정식의 세 근의 합이 $0$임을 이용해 $(\\alpha+\\beta)^3+(\\beta+\\gamma)^3+(\\gamma+\\alpha)^3$을 세 근의 곱으로 계산하는 문항이다.",
    "crossConceptKeys": [
      "CC_VIETA_FORMULAS_QUADRATIC"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
    "templateKey": "TPL_H1_FORMULA_SYMMETRIC",
    "rpmPrimaryRecordId": "H1-RPM-040"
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
    "category": "인수분해 > 인수분해의 활용",
    "tags": [
      "인수분해",
      "인수분해의 활용",
      "조건식"
    ],
    "content": "넓이가 $18$인 직각이등변삼각형 $ABC$의 세 변의 길이 $a$, $b$, $c$가 등식 $(a+b-c)(a-b+c)=(b+c-a)(a+b+c)$를 만족시킬 때, $\\dfrac{ab}{c}$의 값은? [4.5점]",
    "choices": [
      "$3\\sqrt{2}$",
      "$4\\sqrt{2}$",
      "$6$",
      "$8$",
      "$6\\sqrt{2}$"
    ],
    "answer": "⑤",
    "solution": "주어진 등식을 합차 공식으로 정리하면\n$a^2-(b-c)^2=(b+c)^2-a^2 \\implies a^2-b^2+2bc-c^2=b^2+2bc+c^2-a^2$이다.\n따라서 $2a^2=2(b^2+c^2) \\implies a^2=b^2+c^2$이므로 빗변의 길이가 $a$이고 다른 두 변이 $b$, $c$인 직각삼각형이다.\n직각이등변삼각형이고 넓이가 $18$이므로 $b=c$, $\\dfrac{1}{2}bc=\\dfrac{1}{2}b^2=18 \\implies b=c=6$, $a=6\\sqrt{2}$이다.\n그러므로 $\\dfrac{ab}{c}=\\dfrac{6\\sqrt{2}\\cdot 6}{6}=6\\sqrt{2}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 등식 정리와 직각이등변삼각형 넓이를 결합한 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "합차 공식 전개와 피타고라스 정리로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각형의 세 변 관계식을 합차 공식으로 정리해 빗변을 판별하고, 넓이 조건으로 직각이등변삼각형의 변 길이를 구하는 문항이다.",
    "crossConceptKeys": [
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_APPLICATION",
    "rpmPrimaryRecordId": "H1-RPM-020"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "stack",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H15-SA-04-COMPLEX_OPERATION",
    "category": "복소수 > 복소수의 연산",
    "tags": [
      "복소수",
      "복소수의 연산",
      "켤레복소수"
    ],
    "content": "복소수 $z=a+bi$ ($a$, $b$는 $0$이 아닌 실수)에 대하여 $z^2-4z$가 실수일 때, <보기>에서 옳은 것만을 있는 대로 고른 것은? (단, $i=\\sqrt{-1}$이고, $\\overline{z}$는 $z$의 켤레복소수이다.) [4.6점]\n<보기>\nㄱ. $\\overline{z}^2-4\\overline{z}$는 실수이다.\nㄴ. $z+\\overline{z}=4$\nㄷ. $z\\overline{z}<4$",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄷ",
      "ㄱ, ㄴ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "④",
    "solution": "$z^2-4z=(a+bi)^2-4(a+bi)=(a^2-b^2-4a)+2b(a-2)i$이다.\n$z^2-4z$가 실수이고 $b\\ne 0$이므로 $2b(a-2)=0 \\implies a=2$이다.\nㄱ. $z^2-4z$가 실수이므로 그 켤레복소수 $\\overline{z^2-4z}=\\overline{z}^2-4\\overline{z}$도 실수이다. (참)\nㄴ. $z+\\overline{z}=2a=4$ (참)\nㄷ. $z\\overline{z}=a^2+b^2=4+b^2>4$ ($b\\ne 0$)이므로 거짓이다.\n따라서 옳은 것은 ㄱ, ㄴ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 실수 조건과 켤레복소수 성질 판별 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "허수부분 0 조건과 켤레복소수 계산으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$z^2-4z$가 실수인 조건으로 복소수의 실수부분을 구한 뒤 켤레복소수 성질 명제를 판별하는 문항이다.",
    "crossConceptKeys": [
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
    "templateKey": "TPL_H1_COMPLEX_REAL_IMAG_CONSTRAINT",
    "rpmPrimaryRecordId": "H1-RPM-024"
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
    "category": "이차방정식과 이차함수 > 그래프와 근",
    "tags": [
      "이차방정식과 이차함수",
      "그래프와 근",
      "판별식과 위치"
    ],
    "content": "이차함수 $y=x^2-2kx+4k+5$의 그래프는 $x$축과 한 점에서 만나고, 이차함수 $y=-x^2+2x+k-2$의 그래프는 $x$축과 서로 다른 두 점에서 만나도록 하는 실수 $k$의 값은? [4.6점]",
    "choices": [
      "$-1$",
      "$1$",
      "$3$",
      "$5$",
      "$7$"
    ],
    "answer": "④",
    "solution": "첫째 이차함수가 $x$축과 한 점에서 만나므로 $\\dfrac{D_1}{4}=(-k)^2-(4k+5)=k^2-4k-5=(k-5)(k+1)=0 \\implies k=-1$ 또는 $k=5$이다.\n둘째 이차함수가 $x$축과 서로 다른 두 점에서 만나므로 $\\dfrac{D_2}{4}=1^2-(-1)(k-2)=k-1>0 \\implies k>1$이다.\n따라서 두 조건을 모두 만족하는 실수 $k$의 값은 $5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 이차함수의 $x$축 교점 조건 연립 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 판별식 조건 연립으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 이차함수의 $x$축과의 교점 개수 조건을 판별식 연립으로 풀어 유일한 실수 $k$를 구하는 문항이다.",
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY",
    "rpmPrimaryRecordId": "H1-RPM-034"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "stack",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-03",
    "subUnitKey": "H15-SA-03-FACTORIZATION",
    "conceptClusterKey": "H15-SA-03-FACTORIZATION",
    "category": "인수분해 > 인수분해의 활용",
    "tags": [
      "인수분해",
      "인수분해의 활용",
      "조건식"
    ],
    "content": "세 자연수 $a$, $b$, $c$가 등식 $(a^2-9b^2-c^2)c^2=a^2(c^2-a^2+9b^2)$을 만족시킬 때, <보기>에서 옳은 것만을 있는 대로 고른 것은? [4.7점]\n<보기>\nㄱ. $3b+c>a$\nㄴ. $a+3b>c^2$\nㄷ. $a=b+c=10$이면 $bc=16$이다.",
    "choices": [
      "ㄱ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "②",
    "solution": "주어진 식을 전개하여 이항하면\n$a^4-c^4-9b^2(a^2+c^2)=(a^2+c^2)(a^2-c^2-9b^2)=0$이다.\n$a, c$가 자연수이므로 $a^2+c^2>0$이고, 따라서 $a^2=(3b)^2+c^2$이다.\n즉, 세 변의 길이가 $a$, $3b$, $c$이고 빗변이 $a$인 직각삼각형이다.\nㄱ. 삼각형의 결정조건에 의해 $3b+c>a$이다. (참)\nㄴ. $a=5$, $b=1$, $c=4$이면 $5^2=3^2+4^2$을 만족하지만 $a+3b=8<16=c^2$이므로 거짓이다.\nㄷ. $a=10$, $c=10-b$를 대입하면 $100=9b^2+(10-b)^2 \\implies 10b(b-2)=0$이다.\n$b$는 자연수이므로 $b=2$, $c=8$이고 $bc=16$이다. (참)\n따라서 옳은 것은 ㄱ, ㄷ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "사차 다항식 등식 인수분해와 자연수 조건 합답형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해와 반례·방정식 풀이로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사차 등식을 인수분해해 피타고라스 관계식 $a^2=(3b)^2+c^2$을 도출하고 자연수 조건으로 세 보기를 판별하는 문항이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "NONE",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_APPLICATION",
    "rpmPrimaryRecordId": "H1-RPM-020"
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
    "category": "복소수 > 복소수의 뜻",
    "tags": [
      "복소수",
      "복소수의 뜻",
      "서로 같은 복소수"
    ],
    "content": "이차방정식 $x^2+x+1=0$의 두 근 $\\alpha$, $\\beta$에 대하여 이차함수 $f(x)=x^2+px+q$가 $f(\\alpha^2)=3\\alpha$, $f(\\beta^2)=3\\beta$를 만족시킬 때, 두 실수 $p$, $q$에 대하여 $p^2+q^2$의 값은? [4.7점]",
    "choices": [
      "$4$",
      "$5$",
      "$8$",
      "$10$",
      "$13$"
    ],
    "answer": "③",
    "solution": "$\\alpha^2+\\alpha+1=0$이므로 $\\alpha^2=-1-\\alpha$, $\\alpha^3=1$, $\\alpha^4=\\alpha$이다.\n$f(\\alpha^2)=\\alpha^4+p\\alpha^2+q=\\alpha+p(-1-\\alpha)+q=(1-p)\\alpha+(q-p)=3\\alpha$이다.\n따라서 $(p+2)\\alpha+(p-q)=0$이다.\n$\\alpha$는 허수이고 $p$, $q$는 실수이므로 $p+2=0$, $p-q=0$에서 $p=-2$, $q=-2$이다.\n그러므로 $p^2+q^2=(-2)^2+(-2)^2=8$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "허근의 차수 낮추기와 복소수 상등을 결합한 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "차수 축소와 실수·허수 계수 비교로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x^2+x+1=0$의 허근 $\\alpha$의 거듭제곱 차수 축소를 이용해 복소수 상등 조건으로 이차함수의 계수를 구하는 문항이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "NONE",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION",
    "rpmPrimaryRecordId": "H1-RPM-022"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 5,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-DISCRIMINANT",
    "conceptClusterKey": "H15-SA-05-DISCRIMINANT",
    "category": "이차방정식 > 이차방정식의 근",
    "tags": [
      "이차방정식",
      "이차방정식의 근",
      "판별식"
    ],
    "content": "이차부등식 $3x^2+(a-2)x+a-2\\le 0$이 해를 갖지 않도록 하는 정수 $a$의 최댓값을 구하시오. [5점]",
    "choices": [],
    "answer": "$13$",
    "solution": "모든 실수 $x$에 대하여 $3x^2+(a-2)x+a-2>0$이 성립해야 한다.\n아래로 볼록하므로 판별식 $D=(a-2)^2-12(a-2)=(a-2)(a-14)<0 \\implies 2<a<14$이다.\n따라서 정수 $a$의 최댓값은 $13$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "절대이차부등식 조건을 판별식으로 푸는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 부등식 풀이로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "아래로 볼록한 이차부등식 $f(x)\\le 0$이 해를 갖지 않을 조건을 판별식 $D<0$으로 푸는 단답형 문항이다.",
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_INTEGER",
      "COND_INEQUALITY_CONSTRAINT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
    "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE",
    "rpmPrimaryRecordId": "H1-RPM-028"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 5,
    "questionType": "서술형",
    "layoutTag": "stack",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-IDENTITY",
    "conceptClusterKey": "H15-SA-02-IDENTITY",
    "category": "항등식과 나머지정리 > 항등식",
    "tags": [
      "항등식과 나머지정리",
      "항등식",
      "미정계수법"
    ],
    "content": "최고차항의 계수가 $2$인 삼차다항식 $f(x)$와 최고차항의 계수가 $3$인 이차다항식 $g(x)$가 다음 조건을 만족시킨다.\n(가) 모든 실수 $x$에 대하여 $f(x)+f(-x)=0$이다.\n(나) 모든 실수 $x$에 대하여 $g(x)-g(-x)=0$이다.\n(다) 다항식 $f(x)+g(x)$는 $x-1$로 나누어떨어진다.\n$f(2)+2g(3)$의 값을 구하시오. [5점]",
    "choices": [],
    "answer": "$60$",
    "solution": "조건 (가)에서 $f(-x)=-f(x)$이므로 $f(x)$는 홀수차 항만 존재해 $f(x)=2x^3+ax$라 놓을 수 있다.\n조건 (나)에서 $g(-x)=g(x)$이므로 $g(x)$는 짝수차 항과 상수항만 존재해 $g(x)=3x^2+b$라 놓을 수 있다.\n조건 (다)에서 $f(1)+g(1)=0$이므로 $(2+a)+(3+b)=0 \\implies a+b=-5$이다.\n따라서 $f(2)+2g(3)=(16+2a)+2(27+b)=70+2(a+b)=70+2(-5)=60$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식의 대칭성과 나머지정리를 결합한 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "계수 소거와 대입으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기함수·우함수 항등 조건으로 다항식의 차수 항을 제한하고 나머지정리로 함숫값의 일차결합을 구하는 문항이다.",
    "crossConceptKeys": [
      "CC_REMAINDER_THEOREM"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
    "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE",
    "rpmPrimaryRecordId": "H1-RPM-007"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 5,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "이차방정식과 이차함수 > 직선과 포물선",
    "tags": [
      "이차방정식과 이차함수",
      "직선과 포물선",
      "접선 조건"
    ],
    "content": "이차함수 $y=\\dfrac{1}{4k}(x-k)^2$의 그래프는 $0$이 아닌 실수 $k$의 값에 관계없이 항상 서로 다른 두 직선 $l$, $m$과 접한다. 두 직선 $l$, $m$과 직선 $x=6$으로 둘러싸인 부분의 넓이를 구하시오. [5점]",
    "choices": [],
    "answer": "$18$",
    "solution": "접하는 직선을 $y=mx+n$이라 놓고 연립하면 $(x-k)^2=4k(mx+n)$,\n즉 $x^2-2k(1+2m)x+k^2-4kn=0$이 중근을 가진다.\n판별식 $\\dfrac{D}{4}=k^2(1+2m)^2-(k^2-4kn)=\\{(1+2m)^2-1\\}k^2+4nk=0$이 $0$이 아닌 모든 실수 $k$에 대해 성립한다.\n따라서 $4n=0 \\implies n=0$이고 $(1+2m)^2=1 \\implies m=0$ 또는 $m=-1$이다.\n즉, 두 직선은 $y=0$과 $y=-x$이다.\n두 직선 $y=0$, $y=-x$와 직선 $x=6$은 세 꼭짓점이 $(0,0)$, $(6,0)$, $(6,-6)$인 직각삼각형을 이루므로 넓이는 $\\dfrac{1}{2}\\times 6\\times 6=18$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "포물선족의 공통접선과 둘러싸인 도형 넓이 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 항등식과 삼각형 넓이 공식으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "매개변수 $k$가 포함된 이차함수족이 항상 접하는 두 공통접선을 판별식 항등식으로 구해 둘러싸인 넓이를 구하는 문항이다.",
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_COMPLETE_SQUARE",
      "CC_IDENTITY_IN_PARAMETER",
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_DOUBLE_ROOT",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
    "rpmPrimaryRecordId": "H1-RPM-036"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 10,
    "questionType": "서술형",
    "layoutTag": "stack",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": "H15-SA-02-REMAINDER_FACTOR",
    "category": "항등식과 나머지정리 > 인수정리",
    "tags": [
      "항등식과 나머지정리",
      "인수정리",
      "인수 판정"
    ],
    "content": "다항식 $f(x)=x^4+2x^3-9x^2-2x+8$을 $x+a$로 나누었을 때의 몫을 $Q(x)$라 하자. 실수 $a$에 대하여 다항식 $f(x)$가 $x+a$로 나누어떨어질 때, $Q(2a)$의 최댓값과 최솟값의 합을 구하고 그 과정을 서술하시오. [10점]",
    "choices": [],
    "answer": "$378$",
    "solution": "$f(x)$를 인수분해하면 $(x-1)(x+1)(x-2)(x+4)$이다. $x+a$로 나누어떨어지려면 $f(-a)=0$이어야 하므로 $a$는 $-2,-1,1,4$ 중 하나이다.\n\n$f(x)=(x+a)Q(x)$에 $x=2a$를 대입하면 $Q(2a)=\\dfrac{f(2a)}{3a}$이다. $a=-2$이면 $f(-4)=0$, $a=-1$이면 $f(-2)=-24$, $a=1$이면 $f(2)=0$, $a=4$이면 $f(8)=4536$이다. 따라서 $Q(2a)$는 각각 $0,8,0,378$이고, 최댓값과 최솟값의 합은 $378$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "사차다항식 인수분해와 몫의 함숫값 비교 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해와 4개 후보 계산으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사차다항식을 인수분해해 나누어떨어지게 하는 실수 $a$를 모두 찾고 각 몫의 함숫값 $Q(2a)$의 최대·최소를 구하는 서술형 문항이다.",
    "crossConceptKeys": [
      "CC_FACTORIZATION",
      "CC_IDENTITY_IN_PARAMETER",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "problemTypeKey": "PT_H1_FACTOR_THEOREM",
    "templateKey": "TPL_H1_FACTOR_THEOREM_QUOTIENT_VALUE",
    "rpmPrimaryRecordId": "H1-RPM-011"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 10,
    "questionType": "서술형",
    "layoutTag": "stack",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-EQUATION_APPLICATION",
    "conceptClusterKey": "H15-SA-07-EQUATION_APPLICATION",
    "category": "여러 가지 방정식 > 방정식의 활용",
    "tags": [
      "여러 가지 방정식",
      "방정식의 활용",
      "근의 조건"
    ],
    "content": "$x$에 대한 삼차방정식 $x^3+3kpx^2+32k^3=0$의 중근을 $\\alpha$, 나머지 한 근을 $\\beta$ ($\\alpha>\\beta$)라 하자. $\\alpha^2+\\beta^2=20$일 때, 다음 물음에 답하고 그 과정을 서술하시오. [총 10점]\n1) $\\alpha$, $\\beta$의 값을 구하시오. [2점]\n2) 두 실수 $k$, $p$의 값을 구하시오. [2점]\n3) 연립부등식 $\\begin{cases}kp(x-\\alpha)(x-\\beta)>0\\\\x^2-2(n+1)x+n^2+2n\\ge 0\\end{cases}$을 만족시키는 정수 $x$가 $4$개가 되도록 하는 모든 정수 $n$의 값의 합을 구하시오. [6점]",
    "choices": [],
    "answer": "1) $\\alpha=4, \\beta=-2$; 2) $k=1, p=-2$; 3) $0$",
    "solution": "1) 삼차방정식 $x^3+3kpx^2+32k^3=0$의 세 근이 $\\alpha$, $\\alpha$, $\\beta$이므로 근과 계수의 관계에서\n$2\\alpha+\\beta=-3kp$, $\\alpha^2+2\\alpha\\beta=0$, $\\alpha^2\\beta=-32k^3$이다.\n만약 $\\alpha=0$이면 $\\alpha^2+\\beta^2=20$에서 $\\beta=\\pm 2\\sqrt{5}$이지만 $k\\ne 0$ (그렇지 않으면 $\\alpha=\\beta=0$)이므로 $\\alpha\\ne 0$이다.\n따라서 $\\alpha+2\\beta=0 \\implies \\alpha=-2\\beta$이고, $\\alpha^2+\\beta^2=5\\beta^2=20 \\implies \\beta=\\pm 2$이다.\n$\\alpha>\\beta$이므로 $\\alpha=4$, $\\beta=-2$이다.\n2) $\\alpha^2\\beta=16\\cdot(-2)=-32=-32k^3 \\implies k^3=1 \\implies k=1$ ($k$는 실수)이다.\n$2\\alpha+\\beta=8-2=6=-3kp=-3p \\implies p=-2$이다.\n3) $kp=-2<0$이므로 첫째 부등식은 $-2(x-4)(x+2)>0 \\implies -2<x<4$이다.\n이 범위의 정수는 $-1, 0, 1, 2, 3$의 $5$개이다.\n둘째 부등식은 $(x-n)(x-n-2)\\ge 0 \\implies x\\le n$ 또는 $x\\ge n+2$이다.\n연립부등식을 만족시키는 정수가 $4$개이려면 $-2<x<4$의 정수 $5$개 중 $n<x<n+2$에 속하는 정수 $x=n+1$이 정확히 $1$개 포함되어야 한다.\n따라서 $n+1\\in\\{-1, 0, 1, 2, 3\\} \\implies n\\in\\{-2, -1, 0, 1, 2\\}$이고, 모든 정수 $n$의 값의 합은 $-2-1+0+1+2=0$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차방정식 중근과 연립이차부등식 정수해 조건을 결합한 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계와 부등식 정수해 개수로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차방정식의 중근 조건으로 근과 계수를 결정한 뒤 연립이차부등식의 정수해 개수 조건으로 매개 정수의 합을 구하는 서술형 문항이다.",
    "crossConceptKeys": [
      "CC_VIETA_FORMULAS_QUADRATIC",
      "CC_SIMULTANEOUS_EQUATION"
    ],
    "conditionKeys": [
      "COND_DOUBLE_ROOT",
      "COND_INTEGER",
      "COND_REAL_COEFFICIENT",
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "problemTypeKey": "PT_H1_SYSTEM_EQUATION",
    "templateKey": "TPL_H1_SYSTEM_DIRECT",
    "rpmPrimaryRecordId": "H1-RPM-043"
  }
];
