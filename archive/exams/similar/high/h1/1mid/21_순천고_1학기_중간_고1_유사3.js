window.examTitle = "21_순천고_1학기_중간_고1_유사3";
window.examDisplayTitle = "2021 순천고 1학기 중간고사 고1 수학 유사3";
window.examMeta = {
  "stem": "21_순천고_1학기_중간_고1_유사3",
  "sourceArchiveFile": "original/high/h1/1mid/21_순천고_1학기_중간_고1_기출.js",
  "examFolder": "1mid",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 3,
  "questionCount": 22,
  "totalScore": 100.0,
  "ans_seq": [
    2,
    5,
    3,
    5,
    2,
    1,
    3,
    4,
    3,
    5,
    1,
    3,
    2,
    2,
    5,
    4,
    4,
    1,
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
    "points": 3.9,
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
    "category": "복소수의 연산",
    "tags": [
      "복소수",
      "켤레복소수",
      "대칭식"
    ],
    "content": "$x=3+i$, $y=3-i$일 때, $\\dfrac{1}{x^2}+\\dfrac{1}{y^2}$의 값은? (단, $i=\\sqrt{-1}$) [3.9점]",
    "choices": [
      "$\\dfrac{2}{25}$",
      "$\\dfrac{4}{25}$",
      "$\\dfrac{6}{25}$",
      "$\\dfrac{8}{25}$",
      "$\\dfrac{14}{25}$"
    ],
    "answer": "②",
    "solution": "$x+y=(3+i)+(3-i)=6$, $xy=(3+i)(3-i)=9-i^2=10$이다.\n따라서\n$\\dfrac{1}{x^2}+\\dfrac{1}{y^2}=\\dfrac{x^2+y^2}{(xy)^2}=\\dfrac{(x+y)^2-2xy}{(xy)^2}=\\dfrac{6^2-2\\times 10}{10^2}=\\dfrac{16}{100}=\\dfrac{4}{25}$이다.",
    "questionPlan": {
      "reason": "순수 복소수 대칭식 계산 문항으로 도형이 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "합과 곱을 구해 통분 및 대칭식 변형으로 계산한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "켤레복소수 x, y의 합 6과 곱 10을 먼저 구한 뒤 통분하여 (x+y)^2-2xy를 계산하는 기본 문항이다.",
    "primaryMethod": "x+y=6, xy=10을 구해 1/x^2+1/y^2=((x+y)^2-2xy)/(xy)^2에 대입한다.",
    "decisiveStep": "분수를 통분해 x+y와 xy만으로 표현하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_CONJUGATE_PAIR"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-024",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "templateKey": "TPL_H1_COMPLEX_CONJUGATE_NORM"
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
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": "H15-SA-02-REMAINDER_FACTOR",
    "category": "인수정리와 인수분해",
    "tags": [
      "인수정리",
      "인수분해",
      "삼차식"
    ],
    "content": "다항식 $x^3+kx^2-4x-12$가 $x+3$을 인수로 가질 때, 이 다항식을 바르게 인수분해한 것은? (단, $k$는 상수이다.) [3.3점]",
    "choices": [
      "$(x-2)(x+2)(x-3)$",
      "$(x-1)(x+4)(x+3)$",
      "$(x-2)^2(x+3)$",
      "$(x+2)^2(x-3)$",
      "$(x-2)(x+2)(x+3)$"
    ],
    "answer": "⑤",
    "solution": "$P(x)=x^3+kx^2-4x-12$라 하면 $x+3$을 인수로 가지므로 인수정리에 의하여\n$P(-3)=-27+9k+12-12=9k-27=0$에서 $k=3$이다.\n따라서\n$P(x)=x^3+3x^2-4x-12=x^2(x+3)-4(x+3)=(x+3)(x^2-4)=(x-2)(x+2)(x+3)$이다.",
    "questionPlan": {
      "reason": "순수 인수정리 및 삼차식 인수분해 문항으로 도형이 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "P(-3)=0으로 k를 구한 뒤 공통인수로 인수분해한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인수정리 P(-3)=0으로 k=3을 정한 뒤 삼차식을 세 일차식의 곱으로 인수분해하는 기본 문항이다.",
    "primaryMethod": "P(-3)=0에서 k=3을 구하고 x^2(x+3)-4(x+3)으로 묶어 인수분해한다.",
    "decisiveStep": "인수정리로 k=3을 먼저 확정한 뒤 (x+3)(x^2-4)를 합차 공식으로 마저 분해하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_FACTOR_THEOREM"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-011",
    "problemTypeKey": null,
    "templateKey": null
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
    "standardUnitKey": "H15-SA-01",
    "subUnitKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "category": "다항식의 덧셈과 뺄셈",
    "tags": [
      "다항식",
      "덧셈과 뺄셈"
    ],
    "content": "두 다항식 $A=x^3+2x^2-x+3$, $B=2x^3-x^2+4x-1$에 대하여 등식 $2A-X=3B-A$를 만족시키는 다항식 $X$는? [3.4점]",
    "choices": [
      "$-3x^3+9x^2-15x-12$",
      "$-3x^3+3x^2-15x+12$",
      "$-3x^3+9x^2-15x+12$",
      "$3x^3-9x^2+15x-12$",
      "$-3x^3+9x^2+15x+12$"
    ],
    "answer": "③",
    "solution": "$2A-X=3B-A$에서 $X=3A-3B=3(A-B)$이다.\n$A-B=(x^3+2x^2-x+3)-(2x^3-x^2+4x-1)=-x^3+3x^2-5x+4$\n따라서\n$X=3(-x^3+3x^2-5x+4)=-3x^3+9x^2-15x+12$이다.",
    "questionPlan": {
      "reason": "순수 다항식 사칙연산 문항으로 도형이 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "X에 대하여 식을 정리한 뒤 다항식을 대입해 계산한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차방정식 꼴 2A-X=3B-A를 X=3(A-B)로 정리한 뒤 동류항을 계산하는 기본 문항이다.",
    "primaryMethod": "등식을 X=3(A-B)로 정리한 후 A-B를 구해 3배한다.",
    "decisiveStep": "미지 다항식 X를 이항하여 3(A-B)로 먼저 간단히 하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-002",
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
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-03",
    "subUnitKey": "H15-SA-03-FACTORIZATION",
    "conceptClusterKey": "H15-SA-03-FACTORIZATION",
    "category": "완전제곱식",
    "tags": [
      "완전제곱식",
      "이차식"
    ],
    "content": "$x$에 대한 이차식 $x^2-2(k-2)x+k^2-3k+7$이 완전제곱식이 되도록 하는 실수 $k$의 값은? [3.5점]",
    "choices": [
      "$3$",
      "$1$",
      "$-1$",
      "$-2$",
      "$-3$"
    ],
    "answer": "⑤",
    "solution": "$x$에 대한 이차식 $x^2-2(k-2)x+k^2-3k+7$이 완전제곱식이 되려면 상수항이 일차항 계수의 반의 제곱과 같아야 하므로\n$(k-2)^2=k^2-3k+7$\n$k^2-4k+4=k^2-3k+7$\n따라서 $k=-3$이다.",
    "questionPlan": {
      "reason": "순수 완전제곱식 조건 문항으로 도형이 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "(일차항 계수/2)^2=상수항 관계식으로 k를 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차식이 완전제곱식이 될 조건 (k-2)^2=k^2-3k+7에서 k^2 항이 소거되어 k를 구하는 기본 문항이다.",
    "primaryMethod": "완전제곱식 조건 (k-2)^2=k^2-3k+7을 전개해 일차방정식을 푼다.",
    "decisiveStep": "일차항 계수의 절반 제곱이 상수항과 같음을 세우는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_PERFECT_SQUARE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-015",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_STANDARD"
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
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-DISCRIMINANT",
    "conceptClusterKey": "H15-SA-05-DISCRIMINANT",
    "category": "판별식",
    "tags": [
      "판별식",
      "허근 조건"
    ],
    "content": "이차방정식 $2x^2-5x+k+2=0$이 서로 다른 두 허근을 갖도록 하는 가장 작은 정수 $k$의 값은? [3.6점]",
    "choices": [
      "$3$",
      "$2$",
      "$1$",
      "$0$",
      "$-1$"
    ],
    "answer": "②",
    "solution": "이차방정식 $2x^2-5x+k+2=0$이 서로 다른 두 허근을 가지므로 판별식 $D$에 대하여\n$D=(-5)^2-4\\cdot 2(k+2)=25-8k-16=9-8k<0$\n따라서 $k>\\dfrac{9}{8}$이므로 가장 작은 정수 $k$의 값은 $2$이다.",
    "questionPlan": {
      "reason": "순수 판별식 부등식 문항으로 도형이 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "D<0 부등식을 풀어 최소 정수를 찾는다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "허근 조건 D<0에서 얻은 분수 경계 k>9/8로부터 가장 작은 정수 2를 구하는 기본 문항이다.",
    "primaryMethod": "D=25-8(k+2)<0을 풀어 k>9/8을 얻고 최소 정수를 구한다.",
    "decisiveStep": "9/8=1.125보다 큰 가장 작은 정수가 2임을 정확히 판정하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_DISCRIMINANT_IMAGINARY"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-028",
    "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
    "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE"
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
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-SYSTEM_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-SYSTEM_INEQUALITY",
    "category": "연립일차부등식",
    "tags": [
      "연립부등식",
      "정수해"
    ],
    "content": "연립부등식 $2x-3\\le 4x+5<3x+9$를 만족시키는 모든 정수 $x$의 값의 합은? [3.8점]",
    "choices": [
      "$-4$",
      "$-3$",
      "$0$",
      "$4$",
      "$7$"
    ],
    "answer": "①",
    "solution": "주어진 연립부등식을 두 부등식으로 나누어 풀면\n(i) $2x-3\\le 4x+5$에서 $-2x\\le 8$, 즉 $x\\ge -4$\n(ii) $4x+5<3x+9$에서 $x<4$\n따라서 공통부분은 $-4\\le x<4$이므로 이를 만족시키는 정수 $x$는 $-4, -3, -2, -1, 0, 1, 2, 3$이다.\n그러므로 모든 정수 $x$의 값의 합은 $-4$이다.",
    "questionPlan": {
      "reason": "순수 연립일차부등식 풀이 문항으로 도형이 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "A≤B<C 꼴을 두 부등식으로 분리해 공통 정수해를 더한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "등호 포함(≤)과 미포함(<) 경계가 섞인 연립일차부등식 -4≤x<4의 정수해를 모두 구해 합산하는 기본 문항이다.",
    "primaryMethod": "2x-3≤4x+5와 4x+5<3x+9를 각각 풀어 -4≤x<4의 정수해를 더한다.",
    "decisiveStep": "왼쪽 경계 -4는 포함되고 오른쪽 경계 4는 제외됨을 구분하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INEQUALITY_BOUND"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-046",
    "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
    "templateKey": "TPL_H1_LINEAR_INEQUALITY_PARAMETER_INTEGER"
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
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-HIGHER_EQUATION",
    "conceptClusterKey": "H15-SA-07-HIGHER_EQUATION",
    "category": "사차방정식",
    "tags": [
      "사차방정식",
      "인수정리",
      "조립제법"
    ],
    "content": "사차방정식 $x^4-x^3-7x^2+x+6=0$의 가장 큰 근을 $\\alpha$, 가장 작은 근을 $\\beta$라 할 때, $\\alpha^2+\\beta^2$의 값은? [3.7점]",
    "choices": [
      "$5$",
      "$10$",
      "$13$",
      "$15$",
      "$17$"
    ],
    "answer": "③",
    "solution": "$P(x)=x^4-x^3-7x^2+x+6$이라 하면 $P(1)=1-1-7+1+6=0$, $P(-1)=1+1-7-1+6=0$이므로 $x-1$과 $x+1$을 인수로 갖는다.\n조립제법으로 인수분해하면\n$x^4-x^3-7x^2+x+6=(x-1)(x+1)(x^2-x-6)=(x-1)(x+1)(x-3)(x+2)=0$\n따라서 네 근은 $-2, -1, 1, 3$이므로 가장 큰 근은 $\\alpha=3$, 가장 작은 근은 $\\beta=-2$이다.\n그러므로 $\\alpha^2+\\beta^2=3^2+(-2)^2=13$이다.",
    "questionPlan": {
      "reason": "순수 사차방정식 풀이 문항으로 도형이 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "인수정리와 조립제법으로 네 실근을 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인수정리로 x±1 인수를 찾아 사차방정식의 네 근을 모두 구한 뒤 최댓근과 최솟근의 제곱 합을 구하는 문항이다.",
    "primaryMethod": "x=1, -1을 대입해 (x-1)(x+1)(x^2-x-6)=0으로 인수분해해 네 근을 구한다.",
    "decisiveStep": "사차식을 네 일차식의 곱으로 완전히 인수분해하여 α=3, β=-2를 확정하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_FACTOR_THEOREM"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-039",
    "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
    "templateKey": "TPL_H1_HIGHER_FACTOR_ROOT"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-01",
    "subUnitKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "category": "곱셈 공식의 변형",
    "tags": [
      "곱셈 공식의 변형",
      "세 수의 대칭식"
    ],
    "content": "세 복소수 $x$, $y$, $z$에 대하여 $x+y+z=4$, $xy+yz+zx=3$, $(x+y)(y+z)(z+x)=18$일 때, $xyz$의 값은? [4.7점]",
    "choices": [
      "$12$",
      "$6$",
      "$0$",
      "$-6$",
      "$-9$"
    ],
    "answer": "④",
    "solution": "$x+y+z=4$이므로 $x+y=4-z$, $y+z=4-x$, $z+x=4-y$이다.\n따라서\n$(x+y)(y+z)(z+x)=(4-x)(4-y)(4-z)$\n$=4^3-(x+y+z)\\cdot 4^2+(xy+yz+zx)\\cdot 4-xyz$\n$=64-4\\times 16+3\\times 4-xyz$\n$=12-xyz$\n주어진 조건에서 $12-xyz=18$이므로 $xyz=-6$이다.",
    "questionPlan": {
      "reason": "순수 3변수 대칭식 역산 문항으로 도형이 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "(4-x)(4-y)(4-z) 항등식 전개로 xyz를 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "(x+y)(y+z)(z+x)=(x+y+z)(xy+yz+zx)-xyz 항등식을 역으로 적용해 xyz를 구하는 문항이다.",
    "primaryMethod": "x+y=4-z 치환으로 (4-x)(4-y)(4-z)=12-xyz=18을 세워 xyz를 구한다.",
    "decisiveStep": "(4-x)(4-y)(4-z) 전개에서 앞 두 항 64-64가 소거되어 12-xyz만 남음을 이용하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_SYMMETRIC_POLYNOMIAL"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-003",
    "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
    "templateKey": "TPL_H1_FORMULA_SYMMETRIC"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-03",
    "subUnitKey": "H15-SA-03-FACTORIZATION",
    "conceptClusterKey": "H15-SA-03-FACTORIZATION",
    "category": "인수분해와 정수 조건",
    "tags": [
      "인수분해",
      "정수 조건",
      "계수"
    ],
    "content": "$2000$개의 이차식 $2000x^2-5x-1$, $1999x^2-5x-1$, $\\cdots$, $x^2-5x-1$ 중에서 $x$의 계수와 상수항이 정수인 두 일차식의 곱으로 인수분해되는 것의 개수는? [4.9점]",
    "choices": [
      "$40$",
      "$41$",
      "$42$",
      "$43$",
      "$44$"
    ],
    "answer": "③",
    "solution": "$kx^2-5x-1$ ($1\\le k\\le 2000$인 자연수)가 $x$의 계수와 상수항이 정수인 두 일차식의 곱으로 인수분해되려면 상수항이 $-1$이므로\n$kx^2-5x-1=(ax+1)(bx-1)=abx^2+(b-a)x-1$\n꼴이어야 한다. (단, $a$, $b$는 정수)\n$ab=k>0$이므로 $a$, $b$의 부호는 같고, 부호를 모두 바꾸면 $(-ax-1)(-bx+1)=(ax+1)(bx-1)$이므로 $a>0$, $b>0$으로 놓아도 무방하다.\n이때 $b-a=-5$에서 $a=b+5$이므로 $k=b(b+5)$이다.\n$1\\le b(b+5)\\le 2000$을 만족시키는 자연수 $b$에 대하여\n$b=42$일 때 $42\\times 47=1974\\le 2000$, $b=43$일 때 $43\\times 48=2064>2000$이다.\n따라서 가능한 자연수 $b$는 $1, 2, \\cdots, 42$로 총 $42$개이다.",
    "questionPlan": {
      "reason": "정수 계수 일차식 인수분해 개수 카운팅 문항으로 도형이 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "(ax+1)(bx-1) 전개를 통해 k=b(b+5)≤2000을 만족하는 자연수 b의 개수를 센다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수항 -1 조건으로부터 정수 계수 인수분해 꼴 (ax+1)(bx-1)을 세워 k=b(b+5)≤2000을 만족시키는 자연수 b의 최댓값 42를 찾는 고난도 문항이다.",
    "primaryMethod": "kx^2-5x-1=(ax+1)(bx-1)로 놓고 a=b+5, k=b(b+5)≤2000을 만족하는 자연수 b를 센다.",
    "decisiveStep": "상수항 -1과 k>0 조건으로부터 양의 정수 a, b에 대해 k=b(b+5) 꼴로 환원하는 단계이다.",
    "crossConceptKeys": [
      "CC_FACTOR_INTEGER_COUNT"
    ],
    "conditionKeys": [
      "COND_INTEGER_CONSTRAINT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-017",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_STANDARD"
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
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H15-SA-04-COMPLEX_OPERATION",
    "category": "복소수의 거듭제곱",
    "tags": [
      "복소수",
      "거듭제곱",
      "주기성"
    ],
    "content": "복소수 $z=\\dfrac{1+i}{\\sqrt{2}}$일 때, $z^{2021}+z^{2023}+z^{2025}$의 값은? (단, $i=\\sqrt{-1}$) [4.2점]",
    "choices": [
      "$0$",
      "$\\dfrac{1+i}{\\sqrt{2}}$",
      "$-\\dfrac{1+i}{\\sqrt{2}}$",
      "$-\\dfrac{1-i}{\\sqrt{2}}$",
      "$\\dfrac{1-i}{\\sqrt{2}}$"
    ],
    "answer": "⑤",
    "solution": "$z^2=\\left(\\dfrac{1+i}{\\sqrt{2}}\\right)^2=\\dfrac{2i}{2}=i$이므로 $z^4=-1$, $z^8=1$이다.\n$2021=8\\times 252+5$, $2023=8\\times 252+7$, $2025=8\\times 253+1$이므로\n$z^{2021}=z^5=z^4\\cdot z=-z$\n$z^{2023}=z^7=z^4\\cdot z^2\\cdot z=-iz$\n$z^{2025}=z$\n따라서\n$z^{2021}+z^{2023}+z^{2025}=-z-iz+z=-iz=-i\\cdot\\dfrac{1+i}{\\sqrt{2}}=\\dfrac{-i-i^2}{\\sqrt{2}}=\\dfrac{1-i}{\\sqrt{2}}$이다.",
    "questionPlan": {
      "reason": "순수 복소수 거듭제곱 계산 문항으로 도형이 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "z^2=i, z^8=1 주기를 이용해 세 항을 간단히 합산한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "z^2=i에서 주기 8을 찾아 세 홀수 차수 거듭제곱을 줄인 뒤 -z와 +z가 소거되어 -iz를 계산하는 문항이다.",
    "primaryMethod": "z^2=i, z^4=-1, z^8=1을 이용해 지수를 8로 나눈 나머지로 줄여 합산한다.",
    "decisiveStep": "z^2021+z^2025=-z+z=0으로 소거한 뒤 -iz만 계산하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_IMAGINARY_UNIT_CYCLE"
    ],
    "integrationPattern": "SEQUENTIAL",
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
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": "H15-SA-02-REMAINDER_FACTOR",
    "category": "나머지정리",
    "tags": [
      "나머지정리",
      "이차식으로 나눈 나머지"
    ],
    "content": "다항식 $P(x)$를 $x-3$으로 나누었을 때의 나머지는 $5$이고, $x+2$로 나누었을 때의 나머지는 $-10$이다. $P(x)$를 $x^2-x-6$으로 나누었을 때의 나머지를 $R(x)$라 할 때, $R(-1)$의 값은? [4.1점]",
    "choices": [
      "$-7$",
      "$-4$",
      "$-1$",
      "$2$",
      "$5$"
    ],
    "answer": "①",
    "solution": "나머지정리에 의하여 $P(3)=5$, $P(-2)=-10$이다.\n$P(x)$를 $x^2-x-6=(x-3)(x+2)$로 나누었을 때의 몫을 $Q(x)$, 나머지를 $R(x)=ax+b$ ($a$, $b$는 상수)라 하면\n$P(x)=(x-3)(x+2)Q(x)+ax+b$\n$3a+b=5$, $-2a+b=-10$을 연립하여 빼면 $5a=15$이므로 $a=3$, $b=-4$이다.\n따라서 $R(x)=3x-4$이므로 $R(-1)=-3-4=-7$이다.",
    "questionPlan": {
      "reason": "순수 나머지정리 문항으로 도형이 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "P(3)=5와 P(-2)=-10을 연립해 R(x)를 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 일차식으로 나눈 나머지로부터 이차식 x^2-x-6으로 나눈 일차식 나머지 R(x)를 구해 R(-1)을 계산하는 문항이다.",
    "primaryMethod": "R(x)=ax+b로 두고 P(3)=5, P(-2)=-10을 연립해 a=3, b=-4를 구한다.",
    "decisiveStep": "x^2-x-6=(x-3)(x+2)로 인수분해해 두 조건을 연립하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REMAINDER_LINEAR"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-010",
    "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
    "templateKey": null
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
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-06",
    "subUnitKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "conceptClusterKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "category": "이차방정식의 작성",
    "tags": [
      "이차방정식",
      "근과 계수의 관계"
    ],
    "content": "이차방정식 $x^2-4x+2=0$의 두 근을 $\\alpha$, $\\beta$라 할 때, $\\dfrac{\\alpha}{\\beta}$와 $\\dfrac{\\beta}{\\alpha}$를 두 근으로 하고 $x^2$의 계수가 $1$인 이차방정식은? [4.5점]",
    "choices": [
      "$x^2+6x+1=0$",
      "$x^2-6x+2=0$",
      "$x^2-6x+1=0$",
      "$x^2-4x+1=0$",
      "$x^2-8x+1=0$"
    ],
    "answer": "③",
    "solution": "이차방정식 $x^2-4x+2=0$의 근과 계수의 관계에 의하여 $\\alpha+\\beta=4$, $\\alpha\\beta=2$이다.\n새로운 두 근 $\\dfrac{\\alpha}{\\beta}$, $\\dfrac{\\beta}{\\alpha}$의 합과 곱은 각각\n$\\dfrac{\\alpha}{\\beta}+\\dfrac{\\beta}{\\alpha}=\\dfrac{\\alpha^2+\\beta^2}{\\alpha\\beta}=\\dfrac{(\\alpha+\\beta)^2-2\\alpha\\beta}{\\alpha\\beta}=\\dfrac{4^2-2\\times 2}{2}=6$\n$\\dfrac{\\alpha}{\\beta}\\cdot\\dfrac{\\beta}{\\alpha}=1$\n따라서 $x^2$의 계수가 $1$인 이차방정식은 $x^2-6x+1=0$이다.",
    "questionPlan": {
      "reason": "순수 근과 계수의 관계 및 이차방정식 작성 문항으로 도형이 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "α/β+β/α와 곱 1을 구해 이차방정식을 세운다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 이차방정식의 두 근 α, β로 역수 비 α/β, β/α의 합과 곱을 계산해 새 이차방정식을 작성하는 문항이다.",
    "primaryMethod": "α+β=4, αβ=2로 α/β+β/α=6과 곱 1을 구해 x^2-6x+1=0을 세운다.",
    "decisiveStep": "통분하여 분자를 (α+β)^2-2αβ로 변형하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_VIETA"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-030",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_VIETA_TRANSFORMED_ROOT"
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
    "standardUnitKey": "H15-SA-06",
    "subUnitKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "conceptClusterKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "category": "근과 계수의 관계",
    "tags": [
      "이차방정식",
      "근과 계수의 관계",
      "세제곱의 합"
    ],
    "content": "이차함수 $f(x)=x^2-6x+10$에 대하여 $f(\\alpha)=3$, $f(\\beta)=3$을 만족시키는 서로 다른 두 실수 $\\alpha$, $\\beta$에 대하여 $\\alpha^3+\\beta^3$의 값은? [4.8점]",
    "choices": [
      "$72$",
      "$90$",
      "$108$",
      "$126$",
      "$144$"
    ],
    "answer": "②",
    "solution": "$f(x)=3$에서 $x^2-6x+10=3$, 즉 $x^2-6x+7=0$이다.\n이 이차방정식의 판별식 $\\dfrac{D}{4}=9-7=2>0$이고 두 실근이 $\\alpha$, $\\beta$이므로 근과 계수의 관계에 의하여\n$\\alpha+\\beta=6$, $\\alpha\\beta=7$\n따라서\n$\\alpha^3+\\beta^3=(\\alpha+\\beta)^3-3\\alpha\\beta(\\alpha+\\beta)=6^3-3\\times 7\\times 6=216-126=90$이다.",
    "questionPlan": {
      "reason": "방정식 근의 해석과 대칭식 계산 문항으로 도형이 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "f(x)=3의 두 근 α, β에 근과 계수의 관계를 적용한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "f(α)=f(β)=3을 이차방정식 x^2-6x+7=0의 두 실근으로 해석해 세제곱의 합을 구하는 문항이다.",
    "primaryMethod": "x^2-6x+7=0의 두 근의 합 6과 곱 7을 이용해 (α+β)^3-3αβ(α+β)를 계산한다.",
    "decisiveStep": "상수항 10에서 3을 이항해 x^2-6x+7=0을 세우는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_VIETA",
      "COND_SYMMETRIC_POLYNOMIAL"
    ],
    "integrationPattern": "SEQUENTIAL",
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
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "이차함수와 이차방정식",
    "tags": [
      "이차함수",
      "x축과의 교점",
      "두 점 사이의 거리"
    ],
    "content": "이차함수 $y=x^2-8x+k$의 그래프가 $x$축과 서로 다른 두 점에서 만나고, 그 두 점 사이의 거리가 $4$일 때, 실수 $k$의 값은? [4.0점]",
    "choices": [
      "$8$",
      "$12$",
      "$14$",
      "$15$",
      "$16$"
    ],
    "answer": "②",
    "solution": "이차함수 $y=x^2-8x+k$의 그래프가 $x$축과 만나는 두 점의 $x$좌표를 $\\alpha$, $\\beta$ ($\\alpha<\\beta$)라 하면 $\\alpha$, $\\beta$는 이차방정식 $x^2-8x+k=0$의 두 실근이다.\n근과 계수의 관계에 의하여 $\\alpha+\\beta=8$, $\\alpha\\beta=k$이다.\n두 점 사이의 거리가 $4$이므로 $\\beta-\\alpha=4$이고\n$(\\beta-\\alpha)^2=(\\alpha+\\beta)^2-4\\alpha\\beta$\n$4^2=8^2-4k$\n$4k=64-16=48$이므로 $k=12$이다.",
    "questionPlan": {
      "reason": "x축 교점 사이의 거리와 근과 계수의 관계 결합 문항으로 도형이 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "(β-α)^2=(α+β)^2-4αβ 관계식으로 k를 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "x축과 만나는 두 점 사이의 거리 4를 두 근의 차 |α-β|=4로 해석해 상수 k를 구하는 문항이다.",
    "primaryMethod": "α+β=8, αβ=k와 (β-α)^2=(α+β)^2-4αβ=16을 연립해 k=12를 구한다.",
    "decisiveStep": "x축 위의 두 교점 거리 |β-α|=4를 제곱 공식에 대입하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_VIETA"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-033",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "이차함수와 직선의 위치 관계",
    "tags": [
      "이차함수",
      "직선",
      "접선",
      "항등식"
    ],
    "content": "이차함수 $y=x^2-4ax+4a^2+8a$의 그래프가 실수 $a$의 값에 관계없이 항상 직선 $y=mx+n$에 접할 때, 두 실수 $m$, $n$에 대하여 $m-n$의 값은? [4.6점]",
    "choices": [
      "$0$",
      "$2$",
      "$4$",
      "$6$",
      "$8$"
    ],
    "answer": "⑤",
    "solution": "이차함수 $y=x^2-4ax+4a^2+8a$의 그래프와 직선 $y=mx+n$이 접하므로 이차방정식\n$x^2-(4a+m)x+4a^2+8a-n=0$\n의 판별식 $D=0$이어야 한다.\n$D=(4a+m)^2-4(4a^2+8a-n)$\n$=16a^2+8ma+m^2-16a^2-32a+4n$\n$=(8m-32)a+(m^2+4n)=0$\n이 등식이 실수 $a$의 값에 관계없이 항상 성립하므로\n$8m-32=0$에서 $m=4$\n$m^2+4n=0$에서 $16+4n=0$, 즉 $n=-4$\n따라서 $m-n=4-(-4)=8$이다.",
    "questionPlan": {
      "reason": "접선 조건(D=0)과 항등식 결합 문항으로 도형이 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "판별식 D=0을 a에 대한 항등식으로 정리해 m, n을 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "접할 조건 D=0을 세운 뒤 a^2 항이 소거되는 식을 실수 a에 대한 항등식으로 풀어 m, n을 결정하는 문항이다.",
    "primaryMethod": "연립방정식의 판별식 D=(8m-32)a+(m^2+4n)=0에서 a의 계수와 상수항을 모두 0으로 둔다.",
    "decisiveStep": "판별식 전개 후 16a^2 항이 소거되고 a에 관한 항등식 계수 비교로 연결하는 단계이다.",
    "crossConceptKeys": [
      "CC_TANGENT_IDENTITY"
    ],
    "conditionKeys": [
      "COND_TANGENT",
      "COND_IDENTITY"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-036",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "category": "이차함수의 최대·최소",
    "tags": [
      "이차함수",
      "최댓값",
      "최솟값",
      "제한된 범위"
    ],
    "content": "$-1\\le x\\le 4$일 때, 이차함수 $y=x^2-2x+k$의 최댓값이 $11$이다. 이 범위에서 이 이차함수의 최솟값은? (단, $k$는 상수이다.) [4.4점]",
    "choices": [
      "$-1$",
      "$0$",
      "$1$",
      "$2$",
      "$3$"
    ],
    "answer": "④",
    "solution": "$f(x)=x^2-2x+k=(x-1)^2+k-1$의 그래프는 아래로 볼록하고 축의 방정식은 $x=1$이다.\n주어진 범위 $-1\\le x\\le 4$에서 축 $x=1$로부터 가장 멀리 떨어진 끝점은 $x=4$이므로 최댓값은\n$f(4)=(4-1)^2+k-1=k+8=11$\n따라서 $k=3$이다.\n축 $x=1$이 범위에 포함되므로 최솟값은 $f(1)=k-1=3-1=2$이다.",
    "questionPlan": {
      "reason": "제한된 구간 이차함수 최대·최소 문항으로 도형이 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "최댓값으로 k를 구한 뒤 꼭짓점 최솟값을 계산한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "구간 [-1,4]에서 축 x=1로부터 가장 먼 x=4에서의 최댓값 조건으로 k=3을 구한 뒤 최솟값 f(1)을 구하는 문항이다.",
    "primaryMethod": "f(4)=k+8=11로 k=3을 구하고 f(1)=k-1을 계산한다.",
    "decisiveStep": "끝점 x=-1과 x=4 중 축 x=1에서 더 먼 x=4에서 최댓값이 나옴을 판별하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_DOMAIN_BOUND"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-037",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-SUBSTITUTION_SYSTEM",
    "conceptClusterKey": "H15-SA-07-SUBSTITUTION_SYSTEM",
    "category": "연립이차방정식",
    "tags": [
      "연립이차방정식",
      "오직 한 쌍의 해",
      "판별식"
    ],
    "content": "연립방정식 $\\begin{cases}x+2y=6\\\\x^2+2y^2=a+4\\end{cases}$의 해가 오직 한 쌍 $x=b$, $y=c$뿐일 때, $a+b+c$의 값은? (단, $a$는 상수이다.) [4.3점]",
    "choices": [
      "$8$",
      "$10$",
      "$11$",
      "$12$",
      "$14$"
    ],
    "answer": "④",
    "solution": "$x=6-2y$를 두 번째 식에 대입하면\n$(6-2y)^2+2y^2=a+4$\n$6y^2-24y+32-a=0$\n연립방정식의 해가 오직 한 쌍뿐이려면 이 이차방정식이 중근을 가져야 하므로 판별식 $D$에 대하여\n$\\dfrac{D}{4}=(-12)^2-6(32-a)=144-192+6a=6a-48=0$\n따라서 $a=8$이다.\n$a=8$을 대입하면 $6y^2-24y+24=6(y-2)^2=0$이므로 $c=y=2$이고, $b=x=6-2(2)=2$이다.\n그러므로 $a+b+c=8+2+2=12$이다.",
    "questionPlan": {
      "reason": "연립이차방정식 대입 및 중근 조건 문항으로 도형이 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "일차식을 이차식에 대입한 뒤 판별식 D/4=0으로 a와 해를 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차식 x=6-2y를 이차식에 대입해 얻은 y의 이차방정식이 중근을 가질 조건으로 a와 유일한 해 (b,c)를 구하는 문항이다.",
    "primaryMethod": "x=6-2y를 대입한 6y^2-24y+32-a=0에서 D/4=0으로 a=8을 구하고 중근 y=2, x=2를 얻는다.",
    "decisiveStep": "해가 오직 한 쌍일 조건을 일변수 이차방정식의 중근 조건(D=0)으로 연결하는 단계이다.",
    "crossConceptKeys": [
      "CC_SYSTEM_QUAD_DISCRIMINANT"
    ],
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
    "points": 5.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-IDENTITY",
    "conceptClusterKey": "H15-SA-02-IDENTITY",
    "category": "항등식의 성질",
    "tags": [
      "항등식",
      "짝수차 계수의 합",
      "수치대입법"
    ],
    "content": "$x$에 대한 등식 $(x^3-x^2-3x)^4=a_0+a_1x+a_2x^2+\\cdots+a_{12}x^{12}$이 모든 실수 $x$에 대하여 성립할 때, $a_6+a_8+a_{10}+a_{12}$의 값은? (단, $a_0$, $a_1$, $\\cdots$, $a_{12}$는 상수이다.) [5.1점]",
    "choices": [
      "$-40$",
      "$-39$",
      "$39$",
      "$40$",
      "$41$"
    ],
    "answer": "①",
    "solution": "주어진 등식의 양변에 $x=1$을 대입하면\n$(1-1-3)^4=81=a_0+a_1+a_2+\\cdots+a_{12}$  … ①\n양변에 $x=-1$을 대입하면\n$(-1-1+3)^4=1=a_0-a_1+a_2-\\cdots+a_{12}$  … ②\n①과 ②를 변끼리 더하여 $2$로 나누면\n$a_0+a_2+a_4+a_6+a_8+a_{10}+a_{12}=\\dfrac{81+1}{2}=41$\n한편 $(x^3-x^2-3x)^4=x^4(x^2-x-3)^4$이므로 $x^4$ 미만의 항은 모두 $0$이고 $x^4$의 계수는 $a_4=(-3)^4=81$이다.\n즉 $a_0=a_2=0$, $a_4=81$이므로\n$a_6+a_8+a_{10}+a_{12}=41-81=-40$이다.",
    "questionPlan": {
      "reason": "항등식 수치대입과 최저차항 계수 분리 문항으로 도형이 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "x=1, -1 대입으로 짝수차 계수 합을 구한 뒤 a_4=81을 빼서 답을 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "수치대입으로 짝수차 계수 총합 41을 구한 뒤 좌변을 x^4(x^2-x-3)^4로 묶어 a_0=a_2=0과 a_4=81을 정확히 빼야 하는 고난도 문항이다.",
    "primaryMethod": "x=1, -1 대입으로 짝수차 계수 합 41을 구하고, 최저차항 a_4=(-3)^4=81을 제외한다.",
    "decisiveStep": "a_0=a_2=0이지만 a_4=(-3)^4=81이 0이 아니므로 41에서 81을 빼야 함을 파악하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_IDENTITY",
      "COND_LOWEST_DEGREE"
    ],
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
    "points": 5.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "category": "이차함수의 최대·최소 활용",
    "tags": [
      "이차함수",
      "최댓값",
      "판매 이익"
    ],
    "content": "한 개당 $1600$원의 이익을 남기고 팔면 하루에 $30$개를 팔 수 있는 상품이 있다. 한 개당 이익금을 $100$원씩 내릴 때마다 하루 판매량이 $5$개씩 늘어난다고 할 때, 하루의 총 이익금의 최댓값은? [5.2점]",
    "choices": [
      "$60500$원",
      "$61000$원",
      "$61500$원",
      "$62000$원",
      "$62500$원"
    ],
    "answer": "①",
    "solution": "한 개당 이익금을 $100x$원 ($0\\le x<16$)만큼 내리면 하루 판매량은 $5x$개 늘어나므로 하루의 총 이익금 $y$원은\n$y=(1600-100x)(30+5x)=500(16-x)(x+6)$\n$=-500(x^2-10x-96)=-500(x-5)^2+60500$\n따라서 $x=5$일 때 하루의 총 이익금의 최댓값은 $60500$원이다.",
    "questionPlan": {
      "reason": "판매 이익 이차함수 모델링 문항으로 도형이 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "이차함수 식을 세워 완전제곱식으로 최댓값을 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "가격 인하 횟수 x를 변수로 총 이익금 이차식을 세워 표준형 변형으로 최댓값 60500원을 구하는 실생활 활용 문항이다.",
    "primaryMethod": "총 이익금 y=(1600-100x)(30+5x)를 표준형 -500(x-5)^2+60500으로 변형해 최댓값을 구한다.",
    "decisiveStep": "공통인수 500을 묶어 (16-x)(x+6)의 대칭축 x=5를 빠르게 찾는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_DOMAIN_BOUND"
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
    "points": 6,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "category": "이차함수의 최대·최소",
    "tags": [
      "이차함수",
      "절편",
      "최솟값",
      "서술형"
    ],
    "content": "이차함수 $y=f(x)$의 그래프가 $x$축과 만나는 두 점의 $x$좌표가 $-2$, $6$이고 $y$축과 만나는 점의 $y$좌표가 $-24$일 때, 이 이차함수의 최솟값을 구하는 풀이 과정과 답을 서술하시오. [6점]",
    "choices": [],
    "answer": "$-32$",
    "solution": "$x$축과 만나는 두 점의 $x$좌표가 $-2$, $6$이므로 최고차항의 계수를 $a$ ($a\\ne 0$)라 하면\n$f(x)=a(x+2)(x-6)$\n$y$축과 만나는 점의 $y$좌표가 $-24$이므로 $f(0)=-12a=-24$에서 $a=2$이다.\n따라서\n$f(x)=2(x+2)(x-6)=2(x^2-4x-12)=2(x-2)^2-32$\n그러므로 $x=2$일 때 이 이차함수의 최솟값은 $-32$이다.",
    "questionPlan": {
      "reason": "x절편·y절편으로 이차함수 식을 구해 최솟값을 찾는 서술형 문항으로 도형이 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "f(x)=a(x+2)(x-6)에 f(0)=-24를 대입해 a를 구한 뒤 표준형으로 최솟값을 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "x절편 -2, 6과 y절편 -24로 아래로 볼록한 이차함수 식을 세우고 꼭짓점 최솟값 -32를 구하는 서술형 문항이다.",
    "primaryMethod": "f(x)=a(x+2)(x-6)에 f(0)=-24를 대입해 a=2를 구하고 표준형으로 최솟값을 구한다.",
    "decisiveStep": "x절편 두 개를 이용해 인수분해 꼴로 식을 세워 a=2를 결정하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTERCEPT_FORM"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-037",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 7,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_BASIC",
    "conceptClusterKey": "H15-SA-04-COMPLEX_BASIC",
    "category": "복소수의 성질",
    "tags": [
      "복소수",
      "실수 조건",
      "순허수 조건",
      "서술형"
    ],
    "content": "복소수 $z=x^2+(1+i)x-12-3i$에 대하여 $z$가 실수가 되도록 하는 실수 $x$의 값을 $a$, $z^2$이 음의 실수가 되도록 하는 실수 $x$의 값을 $b$라 할 때, $a^2+b^2$의 값을 구하는 풀이 과정과 답을 서술하시오. (단, $i=\\sqrt{-1}$) [7점]",
    "choices": [],
    "answer": "$25$",
    "solution": "$z$를 실수부분과 허수부분으로 정리하면\n$z=(x^2+x-12)+(x-3)i=(x+4)(x-3)+(x-3)i$\n(i) $z$가 실수가 되려면 허수부분이 $0$이어야 하므로 $x-3=0$에서 $a=3$이다.\n(ii) $z^2$이 음의 실수가 되려면 $z$는 $0$이 아닌 순허수이어야 하므로\n실수부분 $(x+4)(x-3)=0$이고 허수부분 $x-3\\ne 0$이어야 한다.\n따라서 $x=-4$이므로 $b=-4$이다.\n그러므로 $a^2+b^2=3^2+(-4)^2=25$이다.",
    "questionPlan": {
      "reason": "복소수의 실수·순허수 조건 판별 서술형 문항으로 도형이 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "실수부분과 허수부분을 분리해 두 조건을 각각 푼다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "z가 실수일 조건(허수부분=0)과 z^2<0일 조건(실수부분=0, 허수부분≠0)을 구분해 a=3, b=-4를 구하는 발전 서술형 문항이다.",
    "primaryMethod": "z=(x+4)(x-3)+(x-3)i로 정리한 뒤 허수부분=0에서 a=3, 순허수 조건에서 b=-4를 구한다.",
    "decisiveStep": "z^2이 음의 실수일 때 x=3이 제외되어 x=-4만 선택됨을 판별하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_COMPLEX_REAL",
      "COND_PURE_IMAGINARY"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-021",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 7,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-EQUATION_APPLICATION",
    "conceptClusterKey": "H15-SA-07-EQUATION_APPLICATION",
    "category": "삼차방정식의 근의 판별",
    "tags": [
      "삼차방정식",
      "중근",
      "판별식",
      "서술형"
    ],
    "content": "$x$에 대한 방정식 $x^3-64=m(x-4)$가 중근을 갖도록 하는 모든 실수 $m$의 값의 합을 구하는 풀이 과정과 답을 서술하시오. [7점]",
    "choices": [],
    "answer": "$60$",
    "solution": "주어진 방정식을 이항하여 인수분해하면\n$(x-4)(x^2+4x+16)-m(x-4)=0$\n$(x-4)(x^2+4x+16-m)=0$\n따라서 $x=4$ 또는 $x^2+4x+16-m=0$이다. 이 삼차방정식이 중근을 갖는 경우는 다음 두 가지이다.\n(i) 이차방정식 $x^2+4x+16-m=0$이 $x=4$를 근으로 가질 때:\n$4^2+4\\cdot 4+16-m=0$에서 $m=48$이다.\n(이때 방정식은 $(x-4)^2(x+8)=0$이므로 중근 $x=4$를 갖는다.)\n(ii) 이차방정식 $x^2+4x+16-m=0$이 $x\\ne 4$인 중근을 가질 때:\n판별식 $\\dfrac{D}{4}=2^2-(16-m)=m-12=0$에서 $m=12$이다.\n(이때 방정식은 $(x-4)(x+2)^2=0$이므로 중근 $x=-2$를 갖는다.)\n(i), (ii)에 의하여 모든 실수 $m$의 값의 합은 $48+12=60$이다.",
    "questionPlan": {
      "reason": "삼차방정식의 중근 조건 분류 서술형 문항으로 도형이 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "(x-4)로 인수분해한 뒤 x=4를 근으로 갖는 경우와 이차식이 중근을 갖는 경우를 합산한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차방정식을 (x-4)(x^2+4x+16-m)=0으로 인수분해한 뒤 이차식이 x=4를 근으로 가질 때와 자체 중근을 가질 때의 두 경우를 모두 구하는 발전 서술형 문항이다.",
    "primaryMethod": "(x-4)(x^2+4x+16-m)=0에서 x=4 대입(m=48)과 판별식 D/4=0(m=12) 두 경우를 모두 구한다.",
    "decisiveStep": "이차방정식이 자체 중근을 갖는 경우뿐 아니라 x=4를 공통근으로 갖는 m=48을 빠뜨리지 않는 단계이다.",
    "crossConceptKeys": [
      "CC_CUBIC_DOUBLE_ROOT_CASES"
    ],
    "conditionKeys": [
      "COND_DOUBLE_ROOT",
      "COND_FACTOR_THEOREM"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-043",
    "problemTypeKey": null,
    "templateKey": null
  }
];
