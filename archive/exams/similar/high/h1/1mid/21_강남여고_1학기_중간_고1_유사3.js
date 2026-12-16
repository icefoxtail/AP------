window.examTitle = "21_강남여고_1학기_중간_고1_유사3";
window.examDisplayTitle = "2021 강남여고 1학기 중간고사 고1 수학 유사3";
window.examMeta = {
  "stem": "21_강남여고_1학기_중간_고1_유사3",
  "sourceArchiveFile": "original/high/h1/1mid/21_강남여고_1학기_중간_고1_기출.js",
  "examFolder": "1mid",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 3,
  "questionCount": 26,
  "totalScore": 100.0,
  "ans_seq": [
    3,
    1,
    4,
    3,
    2,
    3,
    5,
    4,
    5,
    2,
    1,
    1,
    5,
    5,
    4,
    3,
    1,
    5,
    2,
    1,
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
    "points": 2.5,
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
    "category": "다항식의 연산 > 곱셈 공식의 변형",
    "tags": [
      "곱셈 공식의 변형",
      "세제곱의 합"
    ],
    "content": "$x+y=4$, $x^2+y^2=10$일 때, $x^3+y^3$의 값은? [2.5점]",
    "choices": [
      "$22$",
      "$24$",
      "$28$",
      "$32$",
      "$36$"
    ],
    "answer": "③",
    "solution": "$x^2+y^2=(x+y)^2-2xy$이므로 $10=4^2-2xy \\implies 2xy=6 \\implies xy=3$이다.\n따라서 $x^3+y^3=(x+y)^3-3xy(x+y)=4^3-3(3)(4)=64-36=28$이다.",
    "questionPlan": {
      "reason": "곱셈 공식 변형 기본 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "xy를 구한 뒤 세제곱 합 공식에 대입해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "x+y와 x^2+y^2으로부터 xy=3을 먼저 구해 x^3+y^3을 계산하는 기본 문항이다.",
    "primaryMethod": "x^2+y^2=(x+y)^2-2xy로 xy=3을 구한 뒤 (x+y)^3-3xy(x+y)를 계산한다.",
    "decisiveStep": "제곱합 공식에서 곱 xy=3을 먼저 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONE"
    ],
    "integrationPattern": "SEQUENTIAL",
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
    "category": "나머지정리와 인수분해 > 치환을 이용한 인수분해",
    "tags": [
      "인수분해",
      "치환"
    ],
    "content": "$(x^2-3x)^2-2x^2+6x-8$을 인수분해한 것은? [2.5점]",
    "choices": [
      "$(x-4)(x+1)(x-1)(x-2)$",
      "$(x+4)(x-1)(x-2)(x+1)$",
      "$(x-4)(x-1)(x^2-3x+2)$",
      "$(x-2)(x+2)(x-4)(x+1)$",
      "$(x-4)(x+1)(x^2+3x+2)$"
    ],
    "answer": "①",
    "solution": "$x^2-3x=t$로 치환하면\n$t^2-2t-8=(t-4)(t+2)=(x^2-3x-4)(x^2-3x+2)$\n$=(x-4)(x+1)(x-1)(x-2)$",
    "questionPlan": {
      "reason": "공통부분을 치환하여 인수분해하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "t=x^2-3x 치환 후 두 이차식을 각각 인수분해해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공통부분 x^2-3x를 치환해 인수분해한 뒤 끝까지 일차식으로 분해하는 기본 문항이다.",
    "primaryMethod": "x^2-3x=t로 치환해 (t-4)(t+2)로 분해한 뒤 다시 각각 인수분해한다.",
    "decisiveStep": "-2x^2+6x를 -2(x^2-3x)로 묶어 공통부분을 만드는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONE"
    ],
    "integrationPattern": "SEQUENTIAL",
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
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "category": "이차방정식과 이차함수 > 제한된 범위에서의 최대·최소",
    "tags": [
      "이차함수",
      "최댓값",
      "최솟값"
    ],
    "content": "$-2\\le x\\le 3$에서 이차함수 $y=x^2-4x+5$의 최댓값과 최솟값의 차는? [2.5점]",
    "choices": [
      "$12$",
      "$14$",
      "$15$",
      "$16$",
      "$18$"
    ],
    "answer": "④",
    "solution": "$y=x^2-4x+5=(x-2)^2+1$이므로 대칭축은 $x=2$이다.\n$-2\\le x\\le 3$에서 $x=2$일 때 최솟값은 $1$이고, $x=-2$일 때 최댓값은 $(-2-2)^2+1=17$이다.\n따라서 최댓값과 최솟값의 차는 $17-1=16$이다.",
    "questionPlan": {
      "reason": "제한 구간 이차함수의 최댓값과 최솟값의 차를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "표준형 변환 후 꼭짓점과 양 끝점 함숫값 비교로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "표준형 (x-2)^2+1에서 꼭짓점 x=2가 구간에 포함됨을 확인해 최댓값과 최솟값을 구하는 문항이다.",
    "primaryMethod": "y=(x-2)^2+1에서 x=2일 때 최솟값 1, 축에서 가장 먼 x=-2일 때 최댓값 17을 구한다.",
    "decisiveStep": "대칭축 x=2가 구간 [-2, 3] 안에 있어 최솟값이 1임을 확인하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_CLOSED_INTERVAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-037",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL"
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
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_ROOT",
    "conceptClusterKey": "H15-SA-04-COMPLEX_ROOT",
    "category": "방정식 > 삼차방정식의 허근의 성질",
    "tags": [
      "삼차방정식",
      "허근",
      "주기성"
    ],
    "content": "삼차방정식 $x^3=1$의 한 허근을 $\\omega$라 할 때, $1+\\omega+\\omega^2+\\cdots+\\omega^{20}$의 값은? [2.5점]",
    "choices": [
      "$-1$",
      "$1$",
      "$0$",
      "$\\omega$",
      "$\\omega^2$"
    ],
    "answer": "③",
    "solution": "$\\omega^3=1$이고 $\\omega^2+\\omega+1=0$이다.\n주어진 식은 연속한 $3$개 항의 합이 $0$이므로 $21$개의 항을 $3$개씩 묶으면 모두 $0$이 된다.\n따라서 $1+\\omega+\\omega^2+\\cdots+\\omega^{20}=0$이다.",
    "questionPlan": {
      "reason": "삼차방정식 x^3=1의 허근 성질 기본 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "연속한 3항의 합이 0임을 21항에 적용해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "1+ω+ω^2=0과 ω^3=1을 이용해 21개 항을 3개씩 묶어 합이 0임을 구하는 기본 문항이다.",
    "primaryMethod": "항의 개수가 21개(3의 배수)이고 연속 3항의 합이 0임을 이용한다.",
    "decisiveStep": "0제곱부터 20제곱까지 총 21개 항이 3의 배수 개수임을 확인하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-031",
    "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
    "templateKey": "TPL_H1_COMPLEX_CONJUGATE_ROOT_EQUATION"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 3.0,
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
      "다항식",
      "덧셈과 뺄셈"
    ],
    "content": "세 다항식 $A=x^2-3xy+2y^2$, $B=2x^2+xy-y^2$, $C=-x^2+2xy+3y^2$에 대하여 $3A-(2B-C)$를 간단히 하면? [3점]",
    "choices": [
      "$-2x^2-13xy+11y^2$",
      "$-2x^2-9xy+11y^2$",
      "$-2x^2-9xy+5y^2$",
      "$2x^2-9xy+11y^2$",
      "$-2x^2-5xy+11y^2$"
    ],
    "answer": "②",
    "solution": "$3A-(2B-C)=3A-2B+C$\n$=3(x^2-3xy+2y^2)-2(2x^2+xy-y^2)+(-x^2+2xy+3y^2)$\n$=(3-4-1)x^2+(-9-2+2)xy+(6+2+3)y^2=-2x^2-9xy+11y^2$",
    "questionPlan": {
      "reason": "다항식의 일차결합 계산 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "괄호를 풀고 동류항끼리 계수를 정리해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 이차 다항식의 일차결합 3A-2B+C의 부호를 정리해 동류항을 계산하는 기본 문항이다.",
    "primaryMethod": "3A-2B+C로 괄호를 먼저 푼 뒤 x^2, xy, y^2 계수를 각각 모은다.",
    "decisiveStep": "-(2B-C)=-2B+C의 부호를 정확히 처리하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-002",
    "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
    "templateKey": "TPL_H1_POLY_OPERATION_DIRECT"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 3.0,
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
    "category": "나머지정리와 인수분해 > 나머지정리",
    "tags": [
      "나머지정리",
      "미정계수"
    ],
    "content": "다항식 $f(x)=2x^3-5x^2+ax+4$를 $x-2$로 나누었을 때의 나머지가 $8$일 때, $f(x)$를 $x+1$로 나누었을 때의 나머지는? (단, $a$는 상수이다.) [3점]",
    "choices": [
      "$-11$",
      "$-9$",
      "$-7$",
      "$-5$",
      "$-3$"
    ],
    "answer": "③",
    "solution": "나머지정리에 의하여 $f(2)=8$이므로\n$f(2)=2(8)-5(4)+2a+4=2a=8 \\implies a=4$\n따라서 $f(x)=2x^3-5x^2+4x+4$를 $x+1$로 나눈 나머지는\n$f(-1)=-2-5-4+4=-7$이다.",
    "questionPlan": {
      "reason": "나머지정리로 미정계수를 결정한 뒤 다른 일차식 나머지를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "f(2)=8에서 a=4를 구하고 f(-1)을 계산해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "나머지정리 f(2)=8로 a를 결정하고 f(-1)을 대입하는 기본 문항이다.",
    "primaryMethod": "f(2)=8에서 a=4를 구한 뒤 f(-1)을 계산한다.",
    "decisiveStep": "나머지정리로 f(2)=8을 세워 a=4를 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-009",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 3.0,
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
    "category": "복소수 > 켤레복소수의 연산",
    "tags": [
      "복소수",
      "켤레복소수"
    ],
    "content": "두 복소수 $\\alpha=2+i$, $\\beta=1-3i$일 때, $\\alpha\\overline{\\beta}+\\overline{\\alpha}\\beta$의 값은? (단, $\\overline{\\alpha}$, $\\overline{\\beta}$는 각각 $\\alpha$, $\\beta$의 켤레복소수이고 $i=\\sqrt{-1}$이다.) [3점]",
    "choices": [
      "$-10$",
      "$-8$",
      "$-6$",
      "$-4$",
      "$-2$"
    ],
    "answer": "⑤",
    "solution": "$\\alpha\\overline{\\beta}=(2+i)(1+3i)=(2-3)+(6+1)i=-1+7i$이다.\n$\\overline{\\alpha}\\beta=\\overline{\\alpha\\overline{\\beta}}=-1-7i$이므로\n$\\alpha\\overline{\\beta}+\\overline{\\alpha}\\beta=(-1+7i)+(-1-7i)=-2$이다.",
    "questionPlan": {
      "reason": "켤레복소수 성질 w+w̄=2Re(w)를 활용하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "αβ̄=-1+7i를 구하고 켤레복소수와의 합을 계산해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "ᾱβ가 αβ̄의 켤레복소수임을 이용해 실수부분의 2배로 계산하는 문항이다.",
    "primaryMethod": "αβ̄=(2+i)(1+3i)=-1+7i를 계산한 뒤 그 켤레복소수와 더한다.",
    "decisiveStep": "ᾱβ가 αβ̄의 켤레복소수임을 파악하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-024",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "templateKey": "TPL_H1_COMPLEX_CONJUGATE_NORM"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 3.0,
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
    "category": "이차방정식과 이차함수 > 포물선과 직선의 교점",
    "tags": [
      "이차함수",
      "직선",
      "근과 계수의 관계"
    ],
    "content": "이차함수 $y=x^2+x-2$의 그래프와 직선 $y=5x+3$이 두 점 $(a, b)$, $(c, d)$에서 만날 때, $a^2+c^2$의 값은? [3점]",
    "choices": [
      "$6$",
      "$16$",
      "$21$",
      "$26$",
      "$31$"
    ],
    "answer": "④",
    "solution": "두 그래프의 교점의 $x$좌표 $a$, $c$는 방정식 $x^2+x-2=5x+3$, 즉 $x^2-4x-5=0$의 두 근이다.\n근과 계수의 관계에 의하여 $a+c=4$, $ac=-5$이므로\n$a^2+c^2=(a+c)^2-2ac=4^2-2(-5)=16+10=26$이다.",
    "questionPlan": {
      "reason": "포물선과 직선의 교점의 x좌표 제곱합을 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "교점 방정식 x^2-4x-5=0에서 근과 계수의 관계로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "교점 방정식의 두 근 합과 곱을 이용해 a^2+c^2을 구하는 문항이다.",
    "primaryMethod": "x^2-4x-5=0에서 a+c=4, ac=-5를 얻어 (a+c)^2-2ac를 계산한다.",
    "decisiveStep": "두 식을 연립한 x^2-4x-5=0의 두 근이 a, c임을 연결하는 단계",
    "crossConceptKeys": [
      "CC_ROOT_COEFF"
    ],
    "conditionKeys": [
      "COND_NONE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-035",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY"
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
    "wide": false,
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
      "판별식",
      "위치 관계"
    ],
    "content": "이차함수 $y=-2x^2+4x+k-1$의 그래프가 $x$축과 만나도록 하는 실수 $k$의 최솟값은? [3.5점]",
    "choices": [
      "$-5$",
      "$-4$",
      "$-3$",
      "$-2$",
      "$-1$"
    ],
    "answer": "⑤",
    "solution": "이차방정식 $-2x^2+4x+k-1=0$이 실근을 가져야 하므로 판별식 $D\\ge 0$이다.\n$\\dfrac{D}{4}=2^2-(-2)(k-1)=4+2k-2=2k+2\\ge 0$\n따라서 $k\\ge -1$이므로 실수 $k$의 최솟값은 $-1$이다.",
    "questionPlan": {
      "reason": "이차함수가 x축과 만날 조건 D>=0을 묻는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "짝수 판별식 D/4>=0을 풀어 k>=-1을 구하면 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "x축과 만난다는 조건이 한 점(접함)과 두 점을 모두 포함하므로 D>=0을 적용하는 문항이다.",
    "primaryMethod": "D/4=2^2-(-2)(k-1)>=0에서 k>=-1을 구한다.",
    "decisiveStep": "만난다 조건이 D>0이 아니라 D>=0(접하는 경우 포함)임을 정확히 세우는 단계",
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_INTERSECT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-034",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY"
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
    "wide": false,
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
    "content": "다항식 $f(x)$를 $x^2-4x+3$으로 나누었을 때의 나머지가 $2x-5$일 때, 다항식 $f(2x-1)$을 $x-2$로 나누었을 때의 나머지는? [3.5점]",
    "choices": [
      "$-1$",
      "$1$",
      "$2$",
      "$3$",
      "$5$"
    ],
    "answer": "②",
    "solution": "$f(x)=(x^2-4x+3)Q(x)+2x-5=(x-1)(x-3)Q(x)+2x-5$이다.\n다항식 $f(2x-1)$을 $x-2$로 나누었을 때의 나머지는 $x=2$를 대입한 $f(2\\cdot 2-1)=f(3)$이다.\n따라서 $f(3)=2(3)-5=1$이다.",
    "questionPlan": {
      "reason": "합성된 다항식 f(2x-1)의 일차식 나머지를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "x=2를 대입해 f(3)을 얻고 주어진 나눗셈식에서 값을 계산해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "f(2x-1)을 x-2로 나눈 나머지가 f(3)임을 파악하고 x^2-4x+3=(x-1)(x-3)에서 f(3)을 읽는 문항이다.",
    "primaryMethod": "x=2를 대입한 f(3)을 (x-1)(x-3)Q(x)+2x-5에 대입해 계산한다.",
    "decisiveStep": "구하는 나머지가 f(2)가 아니라 f(3)임을 정확히 치환하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONE"
    ],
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
    "points": 3.5,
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
    "category": "복소수 > 복소수의 거듭제곱",
    "tags": [
      "복소수",
      "거듭제곱",
      "i의 주기성"
    ],
    "content": "$\\left(\\dfrac{1+i}{1-i}\\right)^{2024}+\\left(\\dfrac{1-i}{1+i}\\right)^{2025}$의 값은? (단, $i=\\sqrt{-1}$) [3.5점]",
    "choices": [
      "$1-i$",
      "$-1-i$",
      "$1+i$",
      "$2i$",
      "$-2i$"
    ],
    "answer": "①",
    "solution": "$\\dfrac{1+i}{1-i}=\\dfrac{(1+i)^2}{(1-i)(1+i)}=\\dfrac{2i}{2}=i$, $\\dfrac{1-i}{1+i}=-i$이다.\n$i^{2024}=(i^4)^{506}=1$이고 $(-i)^{2025}=-(i^4)^{506}\\cdot i=-i$이다.\n따라서 구하는 값은 $1-i$이다.",
    "questionPlan": {
      "reason": "(1+i)/(1-i)=i의 거듭제곱 주기성 계산 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "분모 실수화 후 4로 나눈 나머지로 거듭제곱을 계산해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분모 실수화로 i와 -i를 얻은 뒤 (-i)^2025의 부호를 정확히 처리하는 문항이다.",
    "primaryMethod": "(1+i)/(1-i)=i, (1-i)/(1+i)=-i로 바꾼 뒤 2024=4×506을 이용한다.",
    "decisiveStep": "(-i)^2025 = -i^2025 = -i로 부호를 정확히 계산하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONE"
    ],
    "integrationPattern": "SEQUENTIAL",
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
    "points": 3.5,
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
    "category": "이차방정식 > 근과 계수의 관계",
    "tags": [
      "이차방정식",
      "근과 계수의 관계"
    ],
    "content": "이차방정식 $x^2-4x+2=0$의 두 근을 $\\alpha$, $\\beta$라 할 때, $\\dfrac{\\beta}{\\alpha-1}+\\dfrac{\\alpha}{\\beta-1}$의 값은? [3.5점]",
    "choices": [
      "$-8$",
      "$-6$",
      "$-4$",
      "$4$",
      "$8$"
    ],
    "answer": "①",
    "solution": "근과 계수의 관계에 의하여 $\\alpha+\\beta=4$, $\\alpha\\beta=2$이다.\n$\\dfrac{\\beta}{\\alpha-1}+\\dfrac{\\alpha}{\\beta-1}=\\dfrac{\\beta(\\beta-1)+\\alpha(\\alpha-1)}{(\\alpha-1)(\\beta-1)}=\\dfrac{\\alpha^2+\\beta^2-(\\alpha+\\beta)}{\\alpha\\beta-(\\alpha+\\beta)+1}$\n$=\\dfrac{(\\alpha+\\beta)^2-2\\alpha\\beta-(\\alpha+\\beta)}{\\alpha\\beta-(\\alpha+\\beta)+1}=\\dfrac{4^2-2(2)-4}{2-4+1}=\\dfrac{8}{-1}=-8$",
    "questionPlan": {
      "reason": "근과 계수의 관계를 이용한 분수 대칭식 계산 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "통분 후 두 근의 합과 곱을 대입해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분수식을 통분해 분모와 분자를 α+β, αβ로 표현하여 계산하는 문항이다.",
    "primaryMethod": "통분하여 분자 α^2+β^2-(α+β)와 분모 αβ-(α+β)+1에 α+β=4, αβ=2를 대입한다.",
    "decisiveStep": "분모 (α-1)(β-1)을 αβ-(α+β)+1로 전개해 -1을 얻는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-029",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE"
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.0,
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
    "category": "다항식의 연산 > 조립제법과 나눗셈",
    "tags": [
      "다항식의 나눗셈",
      "조립제법",
      "몫과 나머지"
    ],
    "content": "다항식 $3x^3-7x^2+11x+1$을 $3x-1$로 나누었을 때의 몫과 나머지를 차례로 나열한 것은? [4점]",
    "choices": [
      "$3x^2-6x+9,\\; 4$",
      "$x^2-2x+3,\\; 2$",
      "$3x^2-6x+9,\\; 2$",
      "$x^2+2x+3,\\; 4$",
      "$x^2-2x+3,\\; 4$"
    ],
    "answer": "⑤",
    "solution": "$x-\\dfrac{1}{3}$로 나눈 몫을 조립제법으로 구하면 $3x^2-6x+9$, 나머지는 $4$이다.\n$3x^3-7x^2+11x+1=\\left(x-\\dfrac{1}{3}\\right)(3x^2-6x+9)+4=(3x-1)(x^2-2x+3)+4$\n따라서 $3x-1$로 나누었을 때의 몫은 $x^2-2x+3$, 나머지는 $4$이다.",
    "questionPlan": {
      "reason": "일차항 계수가 1이 아닌 일차식으로 나눈 몫과 나머지를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "조립제법으로 구한 몫을 3으로 나누어 보정하면 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "3x-1로 나눌 때 조립제법의 몫을 3으로 나누어야 실제 몫이 됨을 정확히 적용하는 문항이다.",
    "primaryMethod": "x-1/3로 조립제법한 몫 3x^2-6x+9를 3으로 나누어 x^2-2x+3을 얻는다.",
    "decisiveStep": "제수가 3x-1이므로 조립제법에서 나온 몫을 3으로 나누는 보정 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-005",
    "problemTypeKey": "PT_H1_POLY_DIVISION",
    "templateKey": "TPL_H1_POLY_DIVISION_EXECUTION"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.0,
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
    "category": "나머지정리와 인수분해 > 사차식의 인수분해",
    "tags": [
      "인수분해",
      "치환"
    ],
    "content": "다항식 $(x-1)(x+3)(x-2)(x+4)-24$를 인수분해하였더니 $(x+a)(x+b)(x^2+2x+c)$가 되었다. 이때 정수 $a$, $b$, $c$에 대하여 $a+b+c$의 값은? [4점]",
    "choices": [
      "$-17$",
      "$-15$",
      "$-13$",
      "$-11$",
      "$-9$"
    ],
    "answer": "⑤",
    "solution": "두 짝을 적절히 묶어 전개하면 $(x-1)(x+3)=x^2+2x-3$, $(x-2)(x+4)=x^2+2x-8$이다.\n$x^2+2x=t$로 치환하면\n$(t-3)(t-8)-24=t^2-11t+24-24=t(t-11)=x(x+2)(x^2+2x-11)$이다.\n따라서 $a$, $b$는 $0$, $2$이고 $c=-11$이므로 $a+b+c=0+2+(-11)=-9$이다.",
    "questionPlan": {
      "reason": "네 일차식의 곱을 짝지어 치환한 뒤 인수분해하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "x^2+2x=t 치환 후 t(t-11)로 묶어 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수항의 합이 같은 두 짝을 묶어 x^2+2x=t로 치환하고 상수항 24가 소거되는 구조를 풀어내는 문항이다.",
    "primaryMethod": "(x-1)(x+3)과 (x-2)(x+4)를 먼저 전개해 x^2+2x=t로 치환한다.",
    "decisiveStep": "상수항 합이 2로 같도록 (x-1)(x+3)과 (x-2)(x+4)로 짝짓는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-014",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_STANDARD"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.0,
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
    "category": "이차방정식 > 판별식",
    "tags": [
      "이차방정식",
      "판별식",
      "실근 조건"
    ],
    "content": "$x$에 대한 이차방정식 $x^2-2(k-2)x+k^2-8=0$이 실근을 갖도록 하는 자연수 $k$의 개수는? [4점]",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "④",
    "solution": "이차방정식이 실근을 가지려면 판별식 $D\\ge 0$이어야 한다.\n$\\dfrac{D}{4}=(k-2)^2-(k^2-8)=k^2-4k+4-k^2+8=-4k+12\\ge 0$\n$k\\le 3$이므로 자연수 $k$는 $1, 2, 3$으로 $3$개이다.",
    "questionPlan": {
      "reason": "실근을 가질 조건 D>=0을 만족하는 자연수 개수를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "짝수 판별식 D/4>=0에서 k<=3을 얻어 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중근을 포함해 실근을 가질 조건 D/4>=0을 세우고 자연수 k의 개수를 세는 문항이다.",
    "primaryMethod": "D/4=(k-2)^2-(k^2-8)>=0에서 k<=3을 구한다.",
    "decisiveStep": "실근 조건이 D>=0이므로 경계 k=3도 포함됨을 확인하는 단계",
    "crossConceptKeys": [],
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
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.0,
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
    "category": "이차방정식과 이차함수 > 이차함수의 최대·최소 활용",
    "tags": [
      "이차함수",
      "직각삼각형",
      "넓이",
      "제한 범위"
    ],
    "content": "길이가 $28\\text{m}$인 철망을 두 직각변에 모두 사용하여 그림과 같이 벽면을 빗변으로 하는 직각삼각형 모양의 꽃밭을 만들려고 한다. 직각을 낀 두 변 중 한 변의 길이 $x\\text{m}$가 $4\\le x\\le 10$을 만족시킬 때, 꽃밭의 넓이의 최댓값과 최솟값의 합은? [4점]",
    "choices": [
      "$128\\text{m}^2$",
      "$134\\text{m}^2$",
      "$138\\text{m}^2$",
      "$142\\text{m}^2$",
      "$148\\text{m}^2$"
    ],
    "answer": "③",
    "solution": "직각을 낀 두 변의 길이가 $x\\text{m}$, $(28-x)\\text{m}$이므로 꽃밭의 넓이 $S(x)$는\n$S(x)=\\dfrac{1}{2}x(28-x)=-\\dfrac{1}{2}(x-14)^2+98$\n$4\\le x\\le 10$에서 $S(x)$는 증가하므로\n$x=4$일 때 최솟값 $\\dfrac{1}{2}\\cdot 4\\cdot 24=48$, $x=10$일 때 최댓값 $\\dfrac{1}{2}\\cdot 10\\cdot 18=90$이다.\n따라서 최댓값과 최솟값의 합은 $90+48=138\\text{m}^2$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_강남여고_1학기_중간_고1_유사3_plans/q16-problem.plan.json"
    },
    "solutionPlan": {
      "reason": "제한 구간 이차함수의 최댓값과 최솟값 계산만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대칭축 x=14가 제한 구간 [4, 10] 밖에 있음을 확인해 양 끝점에서 최댓값과 최솟값을 구하는 활용 문항이다.",
    "primaryMethod": "넓이 S(x)=-1/2(x-14)^2+98에서 축 x=14가 [4, 10] 밖에 있으므로 x=4와 x=10의 값을 더한다.",
    "decisiveStep": "대칭축 x=14가 구간 [4, 10] 바깥에 있어 단조증가 구간임을 판별하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_CLOSED_INTERVAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "image": "assets/images/21_강남여고_1학기_중간_고1_유사3/q16-problem.svg",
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
    "category": "나머지정리와 인수분해 > 나머지정리",
    "tags": [
      "나머지정리",
      "보기",
      "인수정리"
    ],
    "content": "두 다항식 $f(x)$, $g(x)$에 대하여 $f(x)+g(x)$는 $x-1$로 나누어떨어지고, $f(x)-g(x)$를 $x-1$로 나누었을 때의 나머지가 $4$이다. 다음 &lt;보기&gt;의 다항식 중 $x-1$로 나누어떨어지는 것만을 있는 대로 고른 것은? [4.5점]<br>&lt;보기&gt;<br>ㄱ. $xf(x)+g(x)$   ㄴ. $f(x)g(x)+4$<br>ㄷ. $x^2f(x)-xg(x)$   ㄹ. $2f(x)+3g(x)+2$",
    "choices": [
      "ㄱ, ㄴ, ㄹ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄷ, ㄹ",
      "ㄱ, ㄴ, ㄷ, ㄹ"
    ],
    "answer": "①",
    "solution": "나머지정리에 의하여 $f(1)+g(1)=0$, $f(1)-g(1)=4$이다.\n두 식을 연립하면 $f(1)=2$, $g(1)=-2$이다.\n각 보기의 식에 $x=1$을 대입하면\nㄱ. $1\\cdot f(1)+g(1)=2+(-2)=0$ (나누어떨어진다)\nㄴ. $f(1)g(1)+4=2(-2)+4=0$ (나누어떨어진다)\nㄷ. $1^2\\cdot f(1)-1\\cdot g(1)=2-(-2)=4\\neq 0$\nㄹ. $2f(1)+3g(1)+2=4-6+2=0$ (나누어떨어진다)\n따라서 옳은 것은 ㄱ, ㄴ, ㄹ이다.",
    "questionPlan": {
      "reason": "f(1)과 g(1)의 값을 연립해 보기 다항식의 인수정리 성립 여부를 판별하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "f(1)=2, g(1)=-2를 각 보기에 x=1과 함께 대입해 0 여부를 확인하면 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "f(1)+g(1)=0과 f(1)-g(1)=4에서 f(1), g(1)을 구한 뒤 각 다항식에 x=1을 대입해 0이 되는지 판별하는 문항이다.",
    "primaryMethod": "f(1)=2, g(1)=-2를 구해 각 보기에 x=1을 대입한 값이 0인지 확인한다.",
    "decisiveStep": "f(1)=2, g(1)=-2를 구한 뒤 x=1을 대입해 부호 실수 없이 0 여부를 확인하는 단계",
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
    "category": "나머지정리와 인수분해 > 인수정리와 항등식",
    "tags": [
      "인수정리",
      "항등식",
      "이차식"
    ],
    "content": "최고차항의 계수가 $1$인 두 이차식 $f(x)$, $g(x)$에 대하여 $(x-2)f(x)=(x+1)g(x)$가 항상 성립한다. $f(2)=9$일 때, $g(-4)$의 값은? [4.5점]",
    "choices": [
      "$6$",
      "$9$",
      "$12$",
      "$15$",
      "$18$"
    ],
    "answer": "⑤",
    "solution": "주어진 항등식에 $x=2$를 대입하면 $0=3g(2) \\implies g(2)=0$이다.\n$x=-1$을 대입하면 $-3f(-1)=0 \\implies f(-1)=0$이다.\n두 이차식 $f(x)$, $g(x)$의 최고차항의 계수가 $1$이므로 $f(x)=(x+1)(x-k)$, $g(x)=(x-2)(x-m)$이라 하자.\n$(x-2)(x+1)(x-k)=(x+1)(x-2)(x-m)$이 항등식이므로 $k=m$이다.\n$f(2)=3(2-k)=9$에서 $2-k=3 \\implies k=-1$이다.\n따라서 $g(x)=(x-2)(x+1)$이므로 $g(-4)=(-6)(-3)=18$이다.",
    "questionPlan": {
      "reason": "항등식 (x-2)f(x)=(x+1)g(x)에서 인수정리로 두 이차식을 결정하는 발전 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "x=2, -1 대입으로 각각 인수를 찾고 공통인수 x-k를 f(2)=9로 결정해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "항등식의 양변에 x=2, -1을 대입해 f(x)와 g(x)의 일차 인수를 찾고 남은 공통인수 (x-k)를 f(2)=9로 확정하는 발전 문항이다.",
    "primaryMethod": "g(2)=0, f(-1)=0에서 f(x)=(x+1)(x-k), g(x)=(x-2)(x-k)로 놓고 f(2)=9로 k=-1을 구한다.",
    "decisiveStep": "양변에 공통으로 남는 일차 인수 (x-k)가 동일함을 항등식 비교로 이끌어내는 단계",
    "crossConceptKeys": [
      "CC_IDENTITY"
    ],
    "conditionKeys": [
      "COND_IDENTITY"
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
    "standardUnitKey": "H15-SA-06",
    "subUnitKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "conceptClusterKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "category": "이차방정식 > 근과 계수의 관계",
    "tags": [
      "이차방정식",
      "근과 계수의 관계"
    ],
    "content": "$0$이 아닌 세 실수 $p$, $q$, $r$에 대하여 이차방정식 $x^2+px+q=0$의 두 근을 $\\alpha$, $\\beta$라 할 때, 이차방정식 $x^2+rx+p=0$의 두 근은 $2\\alpha$, $2\\beta$이다. 이때 $\\dfrac{r}{q}$의 값은? [4.5점]",
    "choices": [
      "$4$",
      "$8$",
      "$12$",
      "$16$",
      "$24$"
    ],
    "answer": "②",
    "solution": "$x^2+px+q=0$에서 $\\alpha+\\beta=-p$, $\\alpha\\beta=q$이다.\n$x^2+rx+p=0$에서 두 근의 합은 $2(\\alpha+\\beta)=-r \\implies -2p=-r \\implies r=2p$이다.\n두 근의 곱은 $4\\alpha\\beta=p \\implies 4q=p$이다.\n따라서 $r=2p=8q$이므로 $\\dfrac{r}{q}=8$이다.",
    "questionPlan": {
      "reason": "두 이차방정식의 근과 계수의 관계를 연쇄 적용하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "p=4q, r=2p 관계식을 연립해 r/q=8을 구하면 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 이차방정식의 두 근의 합과 곱을 각각 p, q, r로 연결해 비율 r/q를 구하는 문항이다.",
    "primaryMethod": "2(α+β)=-r에서 r=2p를, 4αβ=p에서 p=4q를 얻어 r/q=8을 구한다.",
    "decisiveStep": "두 근의 곱 4αβ=p에서 p=4q를 먼저 끌어내는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONZERO_REALS"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-029",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE"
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
    "category": "방정식 > 삼차방정식의 켤레근과 공통근",
    "tags": [
      "삼차방정식",
      "켤레근",
      "공통근"
    ],
    "content": "세 실수 $a$, $b$, $c$에 대하여 한 근이 $1+\\sqrt{3}i$인 삼차방정식 $x^3+ax^2+bx+c=0$과 이차방정식 $x^2+ax+6=0$이 공통인 근 $m$을 가질 때, $m$의 값은? (단, $i=\\sqrt{-1}$) [4.5점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "①",
    "solution": "$a$, $b$, $c$가 실수이므로 삼차방정식의 한 근이 $1+\\sqrt{3}i$이면 다른 한 근은 $1-\\sqrt{3}i$이고 나머지 한 근은 실수이다.\n두 수 $1\\pm\\sqrt{3}i$를 두 근으로 하는 이차방정식은 $x^2-2x+4=0$이므로 $x^2+ax+6=0$은 허근 $1\\pm\\sqrt{3}i$를 근으로 갖지 않는다.\n따라서 공통근 $m$은 삼차방정식의 실근이며, 세 근의 합에서 $(1+\\sqrt{3}i)+(1-\\sqrt{3}i)+m=-a \\implies a=-(m+2)$이다.\n또 $m$은 $x^2+ax+6=0$의 근이므로 $m^2+am+6=0$에 $a=-(m+2)$를 대입하면\n$m^2-(m+2)m+6=0 \\implies -2m+6=0 \\implies m=3$이다.",
    "questionPlan": {
      "reason": "실계수 삼차방정식의 켤레복소수 근과 공통근 조건을 결합한 발전 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "공통근 m이 실근임을 밝히고 세 근의 합과 이차방정식 대입을 연립해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공통근이 허근 1±√3i가 될 수 없음을 먼저 확인한 뒤 삼차방정식의 세 근의 합으로 a=-(m+2)를 도출해 m을 구하는 발전 문항이다.",
    "primaryMethod": "1±√3i가 x^2-2x+4=0의 근이므로 공통근 m이 실근임을 밝히고 a=-(m+2)를 m^2+am+6=0에 대입한다.",
    "decisiveStep": "상수항이 6과 4로 다르므로 공통근 m이 허근이 아닌 삼차방정식의 나머지 실근임을 확정하는 단계",
    "crossConceptKeys": [
      "CC_ROOT_COEFF"
    ],
    "conditionKeys": [
      "COND_COMMON_ROOT"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-039",
    "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
    "templateKey": "TPL_H1_HIGHER_FACTOR_ROOT"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 5.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-01",
    "subUnitKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "category": "다항식의 연산 > 도형과 다항식의 곱셈",
    "tags": [
      "다항식",
      "반원",
      "직사각형",
      "넓이"
    ],
    "content": "그림과 같이 점 $\\mathrm{O}$를 중심으로 하는 반원에 내접하는 직사각형 $\\mathrm{ABCD}$가 다음 조건을 만족시킨다. (단, 두 점 $\\mathrm{A}$, $\\mathrm{D}$는 반원의 지름 위에 있고, 두 점 $\\mathrm{B}$, $\\mathrm{C}$는 반원의 호 위에 있다.) [5점]<br>(가) $\\overline{\\mathrm{OA}}+\\overline{\\mathrm{AB}}=x+2y+5$<br>(나) $\\overline{\\mathrm{BC}}+\\overline{\\mathrm{CD}}+\\overline{\\mathrm{DO}}=3x+4y+11$<br>직사각형 $\\mathrm{ABCD}$의 넓이를 $x$, $y$의 식으로 나타내면?",
    "choices": [
      "$(x+y+3)(y+2)$",
      "$2(x+y+3)(y+2)$",
      "$2(x+y+2)(y+3)$",
      "$2(x+2y+3)(y+2)$",
      "$(x+y+3)(2y+3)$"
    ],
    "answer": "②",
    "solution": "$\\overline{\\mathrm{OA}}=\\overline{\\mathrm{DO}}=p$, $\\overline{\\mathrm{AB}}=\\overline{\\mathrm{CD}}=q$라 하면 대칭성에 의하여 $\\overline{\\mathrm{BC}}=\\overline{\\mathrm{AD}}=2p$이다.\n(가)에서 $p+q=x+2y+5$\n(나)에서 $2p+q+p=3p+q=3x+4y+11$\n(나)에서 (가)를 빼면 $2p=2x+2y+6 \\implies p=x+y+3$이다.\n$q=(x+2y+5)-(x+y+3)=y+2$이다.\n따라서 직사각형 $\\mathrm{ABCD}$의 넓이는 $\\overline{\\mathrm{AD}}\\cdot\\overline{\\mathrm{AB}}=2pq=2(x+y+3)(y+2)$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_강남여고_1학기_중간_고1_유사3_plans/q21-problem.plan.json"
    },
    "solutionPlan": {
      "reason": "선분 길이 연립과 다항식 곱셈만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반원 내접 직사각형의 대칭성으로 BC=2OA를 세우고 두 선분 길이 조건을 연립해 넓이 2pq를 구하는 발전 문항이다.",
    "primaryMethod": "OA=DO=p, AB=CD=q, BC=2p로 놓고 p+q, 3p+q의 식을 연립해 2pq를 구한다.",
    "decisiveStep": "직사각형이 중심 O에 대해 좌우 대칭이므로 BC=2OA임을 파악하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONE"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "hold": false,
    "image": "assets/images/21_강남여고_1학기_중간_고1_유사3/q21-problem.svg",
    "rpmPrimaryRecordId": "H1-RPM-002",
    "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
    "templateKey": "TPL_H1_POLY_OPERATION_DIRECT"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 5.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-DISCRIMINANT",
    "conceptClusterKey": "H15-SA-05-DISCRIMINANT",
    "category": "이차방정식 > 판별식의 연립 판정",
    "tags": [
      "이차방정식",
      "판별식",
      "보기"
    ],
    "content": "두 다항식 $P(x)=x^2+2(a+1)x+a^2$, $Q(x)=x^2+2ax+(a+2)^2$에 대하여 항상 옳은 것만을 &lt;보기&gt;에서 있는 대로 고른 것은? (단, $a$는 실수이다.) [5점]<br>&lt;보기&gt;<br>ㄱ. $P(x)=0$이 실근을 가지면 $Q(x)=0$은 서로 다른 두 허근을 갖는다.<br>ㄴ. $Q(x)=0$이 중근을 가지면 $P(x)=0$은 서로 다른 두 실근을 갖는다.<br>ㄷ. $P(x)=0$과 $Q(x)=0$이 모두 실근을 갖도록 하는 실수 $a$는 존재하지 않는다.",
    "choices": [
      "ㄱ",
      "ㄷ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "④",
    "solution": "$P(x)=0$, $Q(x)=0$의 판별식을 각각 $D_P$, $D_Q$라 하면\n$\\dfrac{D_P}{4}=(a+1)^2-a^2=2a+1$, $\\dfrac{D_Q}{4}=a^2-(a+2)^2=-4a-4$이다.\nㄱ. $P(x)=0$이 실근을 가지면 $2a+1\\ge 0 \\implies a\\ge -\\dfrac{1}{2}$이다.\n이때 $\\dfrac{D_Q}{4}=-4a-4\\le -4\\left(-\\dfrac{1}{2}\\right)-4=-2<0$이므로 $Q(x)=0$은 서로 다른 두 허근을 갖는다. (참)\nㄴ. $Q(x)=0$이 중근을 가지면 $-4a-4=0 \\implies a=-1$이다.\n이때 $\\dfrac{D_P}{4}=2(-1)+1=-1<0$이므로 $P(x)=0$은 서로 다른 두 허근을 갖는다. (거짓)\nㄷ. 두 방정식이 모두 실근을 가지려면 $a\\ge -\\dfrac{1}{2}$이고 $a\\le -1$이어야 하므로 이를 만족시키는 실수 $a$는 존재하지 않는다. (참)\n따라서 옳은 것은 ㄱ, ㄷ이다.",
    "questionPlan": {
      "reason": "두 이차방정식의 판별식 부호 영역을 비교해 명제의 참거짓을 가리는 발전 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "D_P/4=2a+1, D_Q/4=-4a-4의 a 범위를 비교해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 판별식이 각각 a>=-1/2와 a<=-1에서 실근 조건을 가져 공집합임을 이용해 보기 명제를 논리적으로 판정하는 고난도 문항이다.",
    "primaryMethod": "D_P/4=2a+1과 D_Q/4=-4a-4를 구해 실근 범위 a>=-1/2, a<=-1이 서로 배반임을 이용한다.",
    "decisiveStep": "실근 범위 a>=-1/2와 a<=-1 사이에 겹치는 구간이 전혀 없음을 파악하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONE"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-028",
    "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
    "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE"
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 5.0,
    "questionType": "서술형",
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
      "계수비교법",
      "서술형"
    ],
    "content": "[서술형 1] 등식 $a(x+3y)+b(2x-y)+4=7x+7y+c$가 $x$, $y$의 값에 관계없이 항상 성립할 때, 상수 $a$, $b$, $c$에 대하여 $abc$의 값을 구하시오. (단, 풀이과정을 자세히 쓰시오.) [5점]",
    "choices": [],
    "answer": "$24$",
    "solution": "좌변을 $x$, $y$에 대하여 정리하면 $(a+2b)x+(3a-b)y+4=7x+7y+c$이다.\n$x$, $y$에 대한 항등식이므로 계수를 비교하면\n$a+2b=7$, $3a-b=7$, $c=4$\n$b=3a-7$을 첫째 식에 대입하면 $a+2(3a-7)=7 \\implies 7a=21 \\implies a=3$, $b=2$이다.\n따라서 $abc=3\\cdot 2\\cdot 4=24$이다.",
    "questionPlan": {
      "reason": "이변수 항등식의 계수비교 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "x, y 계수와 상수항을 비교해 연립하면 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "x, y에 대한 항등식에서 계수비교법으로 a, b, c를 구하는 기본 서술형 문항이다.",
    "primaryMethod": "(a+2b)x+(3a-b)y+4=7x+7y+c에서 계수를 비교해 a=3, b=2, c=4를 구한다.",
    "decisiveStep": "좌변을 x, y에 대해 내림차순 정리해 계수비교 식을 세우는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_IDENTITY"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-007",
    "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
    "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE"
  },
  {
    "id": 24,
    "sourceQid": "24",
    "sourceQuestionNo": "24",
    "displayNo": "24",
    "sourceOrdinal": 24,
    "points": 5.0,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_BASIC",
    "conceptClusterKey": "H15-SA-04-COMPLEX_BASIC",
    "category": "복소수 > 복소수의 실수·순허수 조건",
    "tags": [
      "복소수",
      "실수",
      "순허수",
      "서술형"
    ],
    "content": "[서술형 2] 복소수 $z=a^2(1+i)+a(-3+i)+(2-6i)$가 $0$이 아닌 실수가 되도록 하는 실수 $a$의 값을 $p$, 순허수가 되도록 하는 실수 $a$의 값을 $q$라 할 때, $p^2+q^2$의 값을 구하시오. (단, $i=\\sqrt{-1}$이고, 풀이과정을 자세히 쓰시오.) [5점]",
    "choices": [],
    "answer": "$10$",
    "solution": "$z$를 실수부분과 허수부분으로 정리하면\n$z=(a^2-3a+2)+(a^2+a-6)i=(a-1)(a-2)+(a-2)(a+3)i$\n$z$가 $0$이 아닌 실수가 되려면 허수부분이 $0$이고 실수부분이 $0$이 아니어야 하므로 $a=-3$, 즉 $p=-3$이다.\n$z$가 순허수가 되려면 실수부분이 $0$이고 허수부분이 $0$이 아니어야 하므로 $a=1$, 즉 $q=1$이다.\n따라서 $p^2+q^2=(-3)^2+1^2=10$이다.",
    "questionPlan": {
      "reason": "복소수가 0이 아닌 실수·순허수가 될 조건을 묻는 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "실수부분과 허수부분을 인수분해해 공통근 a=2를 제외하면 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "a=2일 때 z=0이 되므로 0이 아닌 실수 조건과 순허수 조건 모두에서 a=2를 제외해야 하는 서술형 문항이다.",
    "primaryMethod": "z=(a-1)(a-2)+(a-2)(a+3)i로 정리해 z=0이 되는 a=2를 제외하고 p=-3, q=1을 구한다.",
    "decisiveStep": "실수부분과 허수부분이 동시에 0이 되는 a=2를 제외하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONE"
    ],
    "integrationPattern": "PARALLEL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-021",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION"
  },
  {
    "id": 25,
    "sourceQid": "25",
    "sourceQuestionNo": "25",
    "displayNo": "25",
    "sourceOrdinal": 25,
    "points": 5.0,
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
    "category": "이차방정식과 이차함수 > 이차함수의 식 구하기",
    "tags": [
      "이차함수",
      "꼭짓점",
      "x절편",
      "서술형"
    ],
    "content": "[서술형 3] 이차함수 $y=ax^2+bx+c$의 그래프는 꼭짓점의 좌표가 $(-1, -9)$이고, $x$축과 두 점 $\\mathrm{P}$, $\\mathrm{Q}$에서 만난다. $\\overline{\\mathrm{PQ}}=6$일 때, 상수 $a$, $b$, $c$에 대하여 $a+b+c$의 값을 구하시오. (단, 풀이과정을 자세히 쓰시오.) [5점]",
    "choices": [],
    "answer": "$-5$",
    "solution": "꼭짓점의 좌표가 $(-1, -9)$이므로 $y=a(x+1)^2-9$라 하자.\n포물선은 대칭축 $x=-1$에 대하여 대칭이고 $\\overline{\\mathrm{PQ}}=6$이므로 $x$축과 만나는 두 점의 좌표는 $(-4, 0)$, $(2, 0)$이다.\n$(2, 0)$을 대입하면 $a(2+1)^2-9=0 \\implies 9a=9 \\implies a=1$이다.\n따라서 $y=(x+1)^2-9=x^2+2x-8$이므로 $a=1$, $b=2$, $c=-8$이고 $a+b+c=-5$이다.",
    "questionPlan": {
      "reason": "꼭짓점과 x축 절편 선분 길이로 이차함수 식을 구하는 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "대칭축 x=-1로부터 x절편 (2, 0)을 구해 a=1을 결정하면 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "꼭짓점의 x좌표가 대칭축임을 이용해 PQ=6으로부터 두 x절편을 구하고 a를 결정하는 서술형 문항이다.",
    "primaryMethod": "y=a(x+1)^2-9로 놓고 대칭성으로 x절편 (-4,0), (2,0)을 구해 a=1을 찾는다.",
    "decisiveStep": "대칭축 x=-1에서 양쪽으로 3만큼 떨어진 점 (2, 0)을 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-033",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY"
  },
  {
    "id": 26,
    "sourceQid": "26",
    "sourceQuestionNo": "26",
    "displayNo": "26",
    "sourceOrdinal": 26,
    "points": 5.0,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "category": "이차방정식과 이차함수 > 조건식이 주어진 이차식의 최대·최소",
    "tags": [
      "이차함수",
      "최댓값",
      "최솟값",
      "서술형"
    ],
    "content": "[서술형 4] $x+2y=6$, $x\\ge 0$, $y\\ge 0$일 때, $x^2+2y^2$의 최댓값을 $M$, 최솟값을 $m$이라 하자. $M+m$의 값을 구하시오. (단, 풀이과정을 자세히 쓰시오.) [5점]",
    "choices": [],
    "answer": "$48$",
    "solution": "$x=6-2y$이고 $x\\ge 0$, $y\\ge 0$이므로 $6-2y\\ge 0 \\implies 0\\le y\\le 3$이다.\n$x^2+2y^2=(6-2y)^2+2y^2=6y^2-24y+36=6(y-2)^2+12$\n$0\\le y\\le 3$에서 꼭짓점 $y=2$가 범위에 속하므로 $y=2$일 때 최솟값 $m=12$이다.\n또 $y=0$일 때 $6(0-2)^2+12=36$, $y=3$일 때 $6(3-2)^2+12=18$이므로 최댓값은 $M=36$이다.\n따라서 $M+m=36+12=48$이다.",
    "questionPlan": {
      "reason": "일차 조건식과 음이 아닌 실수 조건에서 이차식의 최대·최소를 구하는 발전 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "x=6-2y 소거로 y의 범위 0<=y<=3을 구하고 이차함수의 최대·최소를 구해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "x>=0 조건을 소거된 변수 y의 제한 범위 0<=y<=3으로 빠짐없이 변환한 뒤 이차함수의 최대·최소를 구하는 발전 서술형 문항이다.",
    "primaryMethod": "x=6-2y>=0에서 0<=y<=3을 구하고 6(y-2)^2+12의 최댓값 36과 최솟값 12를 구한다.",
    "decisiveStep": "x>=0 조건으로부터 0<=y<=3의 제한 범위를 반드시 끌어내는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_CLOSED_INTERVAL"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-038",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_MODEL"
  }
];
