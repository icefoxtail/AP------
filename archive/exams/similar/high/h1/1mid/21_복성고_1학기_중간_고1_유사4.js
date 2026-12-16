window.examTitle = "21_복성고_1학기_중간_고1_유사4";
window.examDisplayTitle = "2021 복성고 1학기 중간고사 고1 수학 유사4";
window.examMeta = {
  "stem": "21_복성고_1학기_중간_고1_유사4",
  "sourceArchiveFile": "original/high/h1/1mid/21_복성고_1학기_중간_고1_기출.js",
  "examFolder": "1mid",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 4,
  "questionCount": 22,
  "totalScore": 100.0,
  "ans_seq": [
    2,
    4,
    3,
    5,
    4,
    4,
    3,
    2,
    3,
    1,
    1,
    5,
    1,
    2,
    5,
    3,
    5,
    2,
    4,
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
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-01",
    "subUnitKey": "H15-SA-01-POLYNOMIAL_DIVISION",
    "conceptClusterKey": "H15-SA-01-POLYNOMIAL_DIVISION",
    "category": "다항식의 나눗셈",
    "tags": [
      "다항식",
      "나눗셈",
      "몫과 나머지"
    ],
    "content": "두 상수 $a$, $b$에 대하여 다항식 $P(x)=x^3+ax^2-x+b$를 $x+1$로 나누었을 때의 몫이 $Q(x)=x^2-3x+2$이고 나머지가 $5$일 때, $a+b+Q(1)$의 값은? [3.5점]",
    "choices": [
      "$3$",
      "$5$",
      "$7$",
      "$9$",
      "$11$"
    ],
    "answer": "②",
    "solution": "나눗셈의 항등식에 의하여\n$P(x)=(x+1)(x^2-3x+2)+5$\n$=x^3-3x^2+2x+x^2-3x+2+5$\n$=x^3-2x^2-x+7$\n따라서 $a=-2$, $b=7$이고 $Q(1)=1-3+2=0$이므로\n$a+b+Q(1)=-2+7+0=5$이다.",
    "questionPlan": {
      "reason": "순수 다항식 나눗셈 역산 문항으로 도형이 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "항등식 전개 및 계수 비교로 해결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "몫과 나머지가 주어진 상태에서 다항식 P(x)의 계수 a, b와 Q(1)을 역산해 합을 구하는 기본 문항이다.",
    "primaryMethod": "P(x)=(x+1)(x^2-3x+2)+5를 전개해 a, b를 구하고 Q(1)을 더해 답을 구한다.",
    "decisiveStep": "나눗셈의 항등식을 전개해 계수 비교로 a=-2, b=7을 결정하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_DIV_IDENTITY"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-006",
    "problemTypeKey": "PT_H1_POLY_DIVISION",
    "templateKey": "TPL_H1_POLY_DIVISION_EXECUTION"
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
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
    "category": "나머지정리",
    "tags": [
      "나머지정리",
      "인수정리"
    ],
    "content": "두 상수 $a$, $b$에 대하여 다항식 $P(x)=2x^3+ax^2-5x+b$가 $x-2$로 나누어떨어지고, $x+1$로 나누었을 때의 나머지가 $-6$일 때, $2a-b$의 값은? [3.5점]",
    "choices": [
      "$6$",
      "$8$",
      "$10$",
      "$12$",
      "$14$"
    ],
    "answer": "④",
    "solution": "$P(x)$가 $x-2$로 나누어떨어지므로 인수정리에 의하여\n$P(2)=16+4a-10+b=4a+b+6=0$, 즉 $4a+b=-6$\n또 $P(x)$를 $x+1$로 나누었을 때의 나머지가 $-6$이므로 나머지정리에 의하여\n$P(-1)=-2+a+5+b=a+b+3=-6$, 즉 $a+b=-9$\n두 식을 연립하여 빼면 $3a=3$이므로 $a=1$, $b=-10$이다.\n따라서 $2a-b=2-(-10)=12$이다.",
    "questionPlan": {
      "reason": "순수 인수정리·나머지정리 연립 문항으로 도형이 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "P(2)=0과 P(-1)=-6을 연립하여 해결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인수정리 P(2)=0과 나머지정리 P(-1)=-6을 연립해 두 미정계수 a, b를 구하는 기본 문항이다.",
    "primaryMethod": "P(2)=0과 P(-1)=-6에서 얻은 두 일차방정식을 연립해 a=1, b=-10을 구한다.",
    "decisiveStep": "나누어떨어짐 조건(P(2)=0)과 나머지 조건(P(-1)=-6)을 정확히 연립하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_FACTOR_THEOREM"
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
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_BASIC",
    "conceptClusterKey": "H15-SA-04-COMPLEX_BASIC",
    "category": "복소수의 연산",
    "tags": [
      "복소수",
      "실수 조건"
    ],
    "content": "복소수 $(a+2i)(3-i)$가 실수가 되도록 하는 실수 $a$의 값은? (단, $i=\\sqrt{-1}$) [3.5점]",
    "choices": [
      "$2$",
      "$4$",
      "$6$",
      "$-6$",
      "$-2$"
    ],
    "answer": "③",
    "solution": "주어진 복소수를 전개하여 실수부분과 허수부분으로 정리하면\n$(a+2i)(3-i)=3a-ai+6i-2i^2=(3a+2)+(6-a)i$\n이 복소수가 실수가 되려면 허수부분이 $0$이어야 하므로\n$6-a=0$에서 $a=6$이다.",
    "questionPlan": {
      "reason": "순수 복소수 전개 및 실수 조건 문항으로 도형이 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "a+bi 꼴 정리 후 허수부분=0 조건으로 해결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복소수의 곱을 실수부분과 허수부분으로 정리한 뒤 실수가 되기 위한 조건(허수부분=0)을 적용하는 기본 문항이다.",
    "primaryMethod": "(a+2i)(3-i)를 전개해 허수부분 6-a=0을 풀어 a=6을 구한다.",
    "decisiveStep": "i^2=-1을 적용해 허수부분 (6-a)를 정확히 분리하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_COMPLEX_REAL"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-021",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION"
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
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-DISCRIMINANT",
    "conceptClusterKey": "H15-SA-05-DISCRIMINANT",
    "category": "판별식",
    "tags": [
      "판별식",
      "실근 조건"
    ],
    "content": "이차방정식 $x^2-2(m-1)x+m^2-5=0$이 실근을 갖도록 하는 자연수 $m$의 개수는? [3.5점]",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$4$",
      "$3$"
    ],
    "answer": "⑤",
    "solution": "이차방정식 $x^2-2(m-1)x+m^2-5=0$이 실근을 가지므로 판별식을 $D$라 하면\n$\\dfrac{D}{4}=(m-1)^2-(m^2-5)=m^2-2m+1-m^2+5=-2m+6\\ge 0$\n따라서 $m\\le 3$이므로 구하는 자연수 $m$은 $1$, $2$, $3$으로 $3$개이다.",
    "questionPlan": {
      "reason": "순수 판별식 부등식 문항으로 도형이 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "짝수 판별식 D/4≥0을 풀어 자연수 개수를 센다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "m^2 항이 소거되는 짝수 판별식 D/4≥0을 풀어 m≤3을 얻고 자연수 개수를 세는 기본 문항이다.",
    "primaryMethod": "D/4=(m-1)^2-(m^2-5)≥0을 정리해 m≤3인 자연수 개수를 구한다.",
    "decisiveStep": "실근 조건에 등호(D/4≥0)를 포함시켜 m=3을 포함하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_DISCRIMINANT_REAL"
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
    "category": "이차방정식의 작성",
    "tags": [
      "이차방정식",
      "근과 계수의 관계"
    ],
    "content": "$1+\\sqrt{3}$과 $1-\\sqrt{3}$을 두 근으로 하고 $x^2$의 계수가 $2$인 이차방정식은? [3.5점]",
    "choices": [
      "$2x^2-4x+4=0$",
      "$2x^2+4x-4=0$",
      "$2x^2-2x-4=0$",
      "$2x^2-4x-4=0$",
      "$x^2-4x-4=0$"
    ],
    "answer": "④",
    "solution": "두 근 $1+\\sqrt{3}$, $1-\\sqrt{3}$의 합과 곱은 각각\n$(1+\\sqrt{3})+(1-\\sqrt{3})=2$\n$(1+\\sqrt{3})(1-\\sqrt{3})=1-3=-2$\n$x^2$의 계수가 $2$인 이차방정식은\n$2(x^2-2x-2)=0$, 즉 $2x^2-4x-4=0$이다.",
    "questionPlan": {
      "reason": "순수 이차방정식 작성 문항으로 도형이 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "두 근의 합과 곱을 구해 최고차항 계수를 곱한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "켤레 무리수 두 근의 합 2와 곱 -2를 이용해 x^2 계수가 2인 이차방정식을 세우는 기본 문항이다.",
    "primaryMethod": "두 근의 합 2, 곱 -2로부터 2(x^2-2x-2)=0을 전개한다.",
    "decisiveStep": "두 근의 곱이 -2임을 구하고 전체에 x^2 계수 2를 곱하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_VIETA"
    ],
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
    "category": "이차함수와 이차방정식",
    "tags": [
      "이차함수",
      "x축과의 위치 관계",
      "판별식"
    ],
    "content": "이차함수 $y=-2x^2+4x+k-3$의 그래프가 $x$축과 만나지 않도록 하는 정수 $k$의 최댓값은? [3.5점]",
    "choices": [
      "$-2$",
      "$-1$",
      "$1$",
      "$0$",
      "$2$"
    ],
    "answer": "④",
    "solution": "이차함수 $y=-2x^2+4x+k-3$의 그래프가 $x$축과 만나지 않으려면 이차방정식 $-2x^2+4x+k-3=0$, 즉 $2x^2-4x+3-k=0$이 실근을 갖지 않아야 한다.\n판별식을 $D$라 하면\n$\\dfrac{D}{4}=(-2)^2-2(3-k)=4-6+2k=2k-2<0$\n따라서 $k<1$이므로 정수 $k$의 최댓값은 $0$이다.",
    "questionPlan": {
      "reason": "이차함수 그래프와 x축 교점 유무 판별 문항으로 도형이 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "판별식 D/4<0을 풀어 정수 최댓값을 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "위로 볼록한 이차함수가 x축과 만나지 않을 조건 D/4<0에서 부등식 경계 k<1의 최대 정수 0을 구하는 문항이다.",
    "primaryMethod": "-2x^2+4x+k-3=0의 판별식 D/4=2k-2<0을 풀어 k<1을 얻는다.",
    "decisiveStep": "x축과 만나지 않을 조건이 D/4<0(등호 제외)임을 적용해 k=0을 선택하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_X_INTERCEPT_NONE"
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
    "points": 3.5,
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
      "최솟값",
      "표준형"
    ],
    "content": "이차함수 $y=2x^2-8x+k$의 최솟값이 $-3$일 때, 상수 $k$의 값은? [3.5점]",
    "choices": [
      "$1$",
      "$3$",
      "$5$",
      "$7$",
      "$9$"
    ],
    "answer": "③",
    "solution": "$y=2x^2-8x+k=2(x-2)^2+k-8$\n이차함수는 $x=2$에서 최솟값 $k-8$을 가지므로\n$k-8=-3$에서 $k=5$이다.",
    "questionPlan": {
      "reason": "이차함수 표준형 변형 문항으로 도형이 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "완전제곱식 변형으로 최솟값을 구해 k를 찾는다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "아래로 볼록한 이차함수를 표준형 2(x-2)^2+k-8로 고쳐 최솟값 조건으로부터 k를 구하는 기본 문항이다.",
    "primaryMethod": "y=2(x-2)^2+k-8로 변형해 k-8=-3을 푼다.",
    "decisiveStep": "최고차항 계수 2를 묶어내어 상수항 k-8을 정확히 구하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_VERTEX_EXTREMUM"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-037",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4,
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
    "category": "다항식의 전개와 곱셈 공식",
    "tags": [
      "다항식",
      "전개",
      "곱셈 공식의 변형"
    ],
    "content": "다항식 $(x+a)(x+b)(x+2)$의 전개식에서 $x^2$의 계수가 $7$이고, $x$의 계수가 $14$일 때, $a^3+b^3$의 값은? (단, $a$, $b$는 상수이다.) [4점]",
    "choices": [
      "$55$",
      "$65$",
      "$75$",
      "$85$",
      "$95$"
    ],
    "answer": "②",
    "solution": "$(x+a)(x+b)(x+2)=x^3+(a+b+2)x^2+(2a+2b+ab)x+2ab$\n$x^2$의 계수가 $7$이므로 $a+b+2=7$, 즉 $a+b=5$이다.\n$x$의 계수가 $14$이므로 $2(a+b)+ab=14$에서 $10+ab=14$, 즉 $ab=4$이다.\n따라서\n$a^3+b^3=(a+b)^3-3ab(a+b)=5^3-3\\times 4\\times 5=125-60=65$이다.",
    "questionPlan": {
      "reason": "순수 다항식 전개 계수 비교 및 대칭식 계산 문항으로 도형이 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "a+b와 ab를 구한 뒤 a^3+b^3 변형 공식에 대입한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 일차식의 곱 전개 계수로부터 a+b=5, ab=4를 얻은 뒤 세제곱 합 공식으로 a^3+b^3을 계산하는 문항이다.",
    "primaryMethod": "전개식의 x^2, x 계수로 a+b=5, ab=4를 구해 (a+b)^3-3ab(a+b)를 계산한다.",
    "decisiveStep": "x의 계수 2(a+b)+ab=14에 a+b=5를 대입해 ab=4를 구하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_SYMMETRIC_POLYNOMIAL"
    ],
    "integrationPattern": "SEQUENTIAL",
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
    "points": 4,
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
    "content": "다항식 $P(x)$를 $x^2-1$로 나누었을 때의 나머지가 $3x-2$이고, $x^2-4$로 나누었을 때의 나머지가 $-x+6$이다. $P(x)$를 $x^2-x-2$로 나누었을 때의 나머지는? [4점]",
    "choices": [
      "$3x+2$",
      "$-3x+2$",
      "$3x-2$",
      "$2x-3$",
      "$x-2$"
    ],
    "answer": "③",
    "solution": "$P(x)$를 $x^2-1=(x-1)(x+1)$로 나누었을 때의 나머지가 $3x-2$이므로 $P(-1)=3(-1)-2=-5$이다.\n또 $P(x)$를 $x^2-4=(x-2)(x+2)$로 나누었을 때의 나머지가 $-x+6$이므로 $P(2)=-2+6=4$이다.\n$P(x)$를 $x^2-x-2=(x-2)(x+1)$로 나누었을 때의 몫을 $Q(x)$, 나머지를 $ax+b$ ($a$, $b$는 상수)라 하면\n$P(x)=(x-2)(x+1)Q(x)+ax+b$\n$x=-1$을 대입하면 $-a+b=-5$\n$x=2$를 대입하면 $2a+b=4$\n두 식을 연립하여 빼면 $3a=9$이므로 $a=3$, $b=-2$이다.\n따라서 구하는 나머지는 $3x-2$이다.",
    "questionPlan": {
      "reason": "순수 나머지정리 연립 문항으로 도형이 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "P(-1)과 P(2) 값을 추출해 일차식 나머지를 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 이차식으로 나눈 나머지에서 인수가 겹치는 x=-1과 x=2의 함숫값을 추출해 이차식 x^2-x-2로 나눈 나머지를 구하는 문항이다.",
    "primaryMethod": "P(-1)=-5와 P(2)=4를 구한 뒤 R(x)=ax+b에 대입해 연립방정식으로 a, b를 결정한다.",
    "decisiveStep": "x^2-x-2=(x-2)(x+1)의 인수에 맞춰 P(-1)과 P(2)를 뽑아내는 단계이다.",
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
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4,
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
    "category": "인수분해",
    "tags": [
      "인수분해",
      "공식",
      "진위 판별"
    ],
    "content": "다음 중 다항식의 인수분해가 옳지 않은 것은? [4점]",
    "choices": [
      "$x^3+8=(x+2)(x^2+2x+4)$",
      "$x^3-27=(x-3)(x^2+3x+9)$",
      "$x^4-16=(x-2)(x+2)(x^2+4)$",
      "$a^2-b^2+2b-1=(a+b-1)(a-b+1)$",
      "$x^2+xy-2y^2+2x+7y-3=(x+2y-1)(x-y+3)$"
    ],
    "answer": "①",
    "solution": "① $x^3+8=x^3+2^3=(x+2)(x^2-2x+4)$이므로 옳지 않다.\n② $x^3-27=(x-3)(x^2+3x+9)$로 옳다.\n③ $x^4-16=(x^2-4)(x^2+4)=(x-2)(x+2)(x^2+4)$로 옳다.\n④ $a^2-(b-1)^2=(a+b-1)(a-b+1)$로 옳다.\n⑤ $(x+2y-1)(x-y+3)=x^2+xy-2y^2+2x+7y-3$으로 옳다.",
    "questionPlan": {
      "reason": "다항식 인수분해 진위 판별 문항으로 도형이 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "인수분해 공식과 전개를 통해 각 선지를 검증한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세제곱의 합·차, 합차 공식, 항이 4개인 식, 두 문자 이차식의 인수분해를 종합적으로 점검하는 문항이다.",
    "primaryMethod": "5개 다항식의 인수분해 공식(세제곱 합/차, 합차, 두 문자 이차식)을 각각 검증한다.",
    "decisiveStep": "x^3+2^3의 일차항 부호가 -2x임을 정확히 구분하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_FACTOR_FORMULAS"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-016",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_STANDARD"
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
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H15-SA-04-COMPLEX_OPERATION",
    "category": "복소수의 거듭제곱",
    "tags": [
      "복소수",
      "i의 거듭제곱",
      "주기성"
    ],
    "content": "복소수 $z=\\dfrac{1+i}{1-i}$에 대하여 $1+z+z^2+z^3+\\cdots+z^{2022}$의 값은? (단, $i=\\sqrt{-1}$) [4점]",
    "choices": [
      "$i$",
      "$0$",
      "$-1$",
      "$-i$",
      "$1+i$"
    ],
    "answer": "①",
    "solution": "$z=\\dfrac{1+i}{1-i}=\\dfrac{(1+i)^2}{(1-i)(1+i)}=\\dfrac{2i}{2}=i$이다.\n$1+i+i^2+i^3=1+i-1-i=0$이므로 연속하는 $4$개 항의 합은 $0$이다.\n$1$부터 $z^{2022}$까지는 총 $2023$개의 항이고 $2023=4\\times 505+3$이므로\n$1+z+z^2+\\cdots+z^{2022}=1+i+i^2=1+i-1=i$이다.",
    "questionPlan": {
      "reason": "순수 복소수 거듭제곱 합 문항으로 도형이 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "z=i 확인 후 항의 개수 2023을 4로 나눈 나머지로 합을 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수항 1부터 시작해 총 2023개 항임을 정확히 세고 4개 주기 합이 0임을 이용해 나머지를 구하는 문항이다.",
    "primaryMethod": "z=i로 간단히 한 뒤 1+i+i^2+i^3=0과 항의 총 개수 2023=4×505+3을 이용한다.",
    "decisiveStep": "상수항 1이 포함되어 전체 항 수가 2022개가 아니라 2023개임을 놓치지 않는 단계이다.",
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
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-DISCRIMINANT",
    "conceptClusterKey": "H15-SA-05-DISCRIMINANT",
    "category": "판별식과 부정방정식",
    "tags": [
      "중근",
      "판별식",
      "자연수 조건"
    ],
    "content": "이차방정식 $4x^2-ax+6b=0$이 중근을 가질 때, $a$의 값이 최소가 되게 하는 자연수 $b$와 그때의 $a$에 대하여 $a+2b$의 값은? (단, $a$, $b$는 자연수이다.) [4점]",
    "choices": [
      "$18$",
      "$24$",
      "$30$",
      "$32$",
      "$36$"
    ],
    "answer": "⑤",
    "solution": "이차방정식 $4x^2-ax+6b=0$이 중근을 가지므로 판별식 $D$에 대하여\n$D=a^2-4\\cdot 4\\cdot 6b=a^2-96b=0$\n즉, $a^2=96b=2^5\\cdot 3\\cdot b=4^2\\cdot 6b$이다.\n$a$, $b$가 자연수이므로 $6b$가 어떤 자연수의 제곱이 되어야 하고, $a$의 값이 최소가 되려면 $b$도 최소이어야 한다.\n따라서 $b=6$일 때 $a^2=4^2\\cdot 6^2=24^2$이므로 $a=24$이다.\n그러므로 $a+2b=24+2\\times 6=36$이다.",
    "questionPlan": {
      "reason": "판별식과 소인수분해 자연수 조건 결합 문항으로 도형이 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "a^2=96b의 소인수분해로 최소 자연수 b와 a를 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중근 조건 a^2=96b에 자연수 최소 조건을 결합하여 소인수분해 지수가 짝수가 되는 최소의 b=6을 찾는 발전 문항이다.",
    "primaryMethod": "D=a^2-96b=0에서 a^2=4^2×6b를 얻고 제곱수 조건으로부터 최소 자연수 b=6을 찾는다.",
    "decisiveStep": "96b=16×6b를 소인수분해해 6b가 제곱수가 되는 최소 자연수 b=6을 결정하는 단계이다.",
    "crossConceptKeys": [
      "CC_DISCRIMINANT_NUMBER_THEORY"
    ],
    "conditionKeys": [
      "COND_DOUBLE_ROOT",
      "COND_INTEGER_CONSTRAINT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-028",
    "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
    "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE"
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
      "교점",
      "근과 계수의 관계"
    ],
    "content": "이차함수 $y=x^2+ax-1$의 그래프와 직선 $y=2x+b$의 두 교점의 $x$좌표가 $-2$, $3$일 때, 두 실수 $a$, $b$에 대하여 $ab$의 값은? [4점]",
    "choices": [
      "$5$",
      "$6$",
      "$-5$",
      "$4$",
      "$3$"
    ],
    "answer": "①",
    "solution": "이차함수 $y=x^2+ax-1$과 직선 $y=2x+b$의 교점의 $x$좌표는 이차방정식\n$x^2+ax-1=2x+b$, 즉 $x^2+(a-2)x-(1+b)=0$\n의 두 근이다.\n두 근이 $-2$, $3$이므로 근과 계수의 관계에 의하여\n$-2+3=-(a-2)$에서 $a=1$\n$(-2)\\times 3=-(1+b)$에서 $b=5$\n따라서 $ab=1\\times 5=5$이다.",
    "questionPlan": {
      "reason": "이차함수와 직선 교점의 x좌표 해석 문항으로 도형이 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "연립 이차방정식의 두 근과 근과 계수의 관계로 해결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "교점의 x좌표 -2, 3을 연립방정식 x^2+(a-2)x-(1+b)=0의 두 근으로 해석해 a, b의 곱을 구하는 문항이다.",
    "primaryMethod": "x^2+(a-2)x-(1+b)=0의 두 근이 -2, 3임을 이용해 근과 계수의 관계로 a, b를 구한다.",
    "decisiveStep": "연립식 x^2+(a-2)x-(1+b)=0의 상수항 부호까지 정확히 근과 계수의 관계에 대입하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_VIETA"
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
    "points": 4,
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
    "content": "$-1\\le x\\le 2$일 때, 이차함수 $y=2x^2-4x+k$의 최솟값은 $3$이다. 이 범위에서 이 이차함수의 최댓값은? (단, $k$는 상수이다.) [4점]",
    "choices": [
      "$9$",
      "$11$",
      "$13$",
      "$15$",
      "$17$"
    ],
    "answer": "②",
    "solution": "$f(x)=2x^2-4x+k=2(x-1)^2+k-2$의 그래프는 아래로 볼록하고 축의 방정식은 $x=1$이다.\n주어진 범위 $-1\\le x\\le 2$에 $x=1$이 포함되므로 최솟값은\n$f(1)=k-2=3$에서 $k=5$이다.\n축 $x=1$로부터 더 멀리 떨어진 끝점은 $x=-1$이므로 최댓값은\n$f(-1)=2(-1)^2-4(-1)+5=2+4+5=11$이다.",
    "questionPlan": {
      "reason": "제한된 범위 이차함수 최대·최소 문항으로 도형이 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "표준형으로 축을 찾고 최솟값으로 k를 구한 뒤 양 끝점 중 최댓값을 계산한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "구간 [-1,2]에 축 x=1이 포함될 때 최솟값 조건으로 k=5를 구한 뒤 가장 먼 끝점 x=-1에서 최댓값을 구하는 문항이다.",
    "primaryMethod": "f(x)=2(x-1)^2+k-2에서 f(1)=3으로 k=5를 구하고 f(-1)을 계산한다.",
    "decisiveStep": "구간 끝점 x=-1과 x=2 중 축 x=1에서 더 먼 x=-1에서 최댓값이 나옴을 판별하는 단계이다.",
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
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.5,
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
    "category": "인수분해의 활용",
    "tags": [
      "인수분해",
      "수의 계산",
      "치환"
    ],
    "content": "$\\dfrac{102^3-8}{102\\times 104+4}$의 값은? [4.5점]",
    "choices": [
      "$96$",
      "$98$",
      "$102$",
      "$104$",
      "$100$"
    ],
    "answer": "⑤",
    "solution": "$x=102$로 놓으면 $8=2^3$, $104=x+2$이므로\n$\\dfrac{x^3-8}{x(x+2)+4}=\\dfrac{(x-2)(x^2+2x+4)}{x^2+2x+4}=x-2$\n따라서 구하는 값은 $102-2=100$이다.",
    "questionPlan": {
      "reason": "치환과 인수분해 약분 계산 문항으로 도형이 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "x=102 치환 후 세제곱 차 공식으로 분모·분자를 약분한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "102를 문자 x로 치환해 분자 x^3-8을 인수분해한 뒤 분모 x^2+2x+4와 약분하여 계산하는 문항이다.",
    "primaryMethod": "x=102로 치환하여 (x-2)(x^2+2x+4)/(x^2+2x+4)=x-2로 약분한다.",
    "decisiveStep": "102×104+4를 x(x+2)+4=x^2+2x+4로 치환해 분자 인수와 일치시키는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_SUBSTITUTION_NUMBER"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-018",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_APPLICATION"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.5,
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
      "삼차식으로 나눈 나머지"
    ],
    "content": "$x$에 대한 다항식 $f(x)$를 $x+1$로 나누었을 때의 나머지는 $17$이고, $(x-2)^2$으로 나누었을 때의 나머지는 $2x+1$이다. $f(x)$를 $(x-2)^2(x+1)$로 나누었을 때의 나머지를 $R(x)$라 할 때, $R(-2)$의 값은? [4.5점]",
    "choices": [
      "$21$",
      "$25$",
      "$29$",
      "$31$",
      "$33$"
    ],
    "answer": "③",
    "solution": "$f(x)$를 $(x-2)^2(x+1)$로 나누었을 때의 몫을 $Q(x)$라 하면 나머지 $R(x)$는 이차 이하의 다항식이므로\n$f(x)=(x-2)^2(x+1)Q(x)+R(x)$\n$f(x)$를 $(x-2)^2$으로 나누었을 때의 나머지가 $2x+1$이므로 상수 $a$에 대하여\n$R(x)=a(x-2)^2+2x+1$로 놓을 수 있다.\n$f(-1)=17$이므로\n$R(-1)=a(-3)^2+2(-1)+1=9a-1=17$\n$9a=18$에서 $a=2$이다.\n따라서 $R(x)=2(x-2)^2+2x+1$이므로\n$R(-2)=2(-4)^2+2(-2)+1=32-4+1=29$이다.",
    "questionPlan": {
      "reason": "순수 나머지정리 문항으로 도형이 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "R(x)=a(x-2)^2+2x+1로 놓고 f(-1)=17을 대입해 a를 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "완전제곱식 (x-2)^2으로 나눈 나머지를 이용해 R(x)=a(x-2)^2+2x+1을 세운 뒤 f(-1)=17로 a를 구해 R(-2)를 계산하는 문항이다.",
    "primaryMethod": "R(x)=a(x-2)^2+2x+1로 두고 R(-1)=17에서 a=2를 구한 뒤 R(-2)를 계산한다.",
    "decisiveStep": "R(x)를 (x-2)^2으로 나눈 나머지가 2x+1임을 이용해 미지수 1개 식으로 표현하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REMAINDER_QUADRATIC"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-010",
    "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
    "templateKey": null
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
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_ROOT",
    "conceptClusterKey": "H15-SA-04-COMPLEX_ROOT",
    "category": "이차방정식의 근의 판별",
    "tags": [
      "사차방정식",
      "허근",
      "판별식",
      "중복근"
    ],
    "content": "방정식 $(x^2-2x+a)(x^2-2x+10-a)=0$의 근 중 서로 다른 허근의 개수가 $2$개가 되도록 하는 $30$ 이하의 자연수 $a$의 개수는? [4.5점]",
    "choices": [
      "$21$",
      "$22$",
      "$23$",
      "$25$",
      "$24$"
    ],
    "answer": "⑤",
    "solution": "두 이차방정식 $x^2-2x+a=0$, $x^2-2x+10-a=0$의 판별식을 각각 $D_1$, $D_2$라 하면\n$\\dfrac{D_1}{4}=1-a$, $\\dfrac{D_2}{4}=1-(10-a)=a-9$\n주어진 사차방정식의 서로 다른 허근의 개수가 $2$개인 경우는 다음 세 가지이다.\n(i) $D_1<0$이고 $D_2\\ge 0$일 때: $1-a<0$이고 $a-9\\ge 0$이므로 $a\\ge 9$ ($9\\le a\\le 30$인 자연수 $22$개)\n(ii) $D_1\\ge 0$이고 $D_2<0$일 때: $1-a\\ge 0$이고 $a-9<0$이므로 $a\\le 1$ (자연수 $a=1$, $1$개)\n(iii) $D_1<0$, $D_2<0$이면서 두 이차방정식이 같을 때: $a=10-a$에서 $a=5$이고 이때 방정식은 $(x^2-2x+5)^2=0$이 되어 서로 다른 허근 $1\\pm 2i$로 $2$개를 갖는다. ($1$개)\n따라서 조건을 만족시키는 $30$ 이하의 자연수 $a$의 개수는 $22+1+1=24$이다.",
    "questionPlan": {
      "reason": "두 이차방정식 곱의 허근 개수 판별 문항으로 도형이 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "두 판별식 부호 조합과 두 이차식이 일치하는 예외(a=5)를 분류해 센다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 이차방정식의 판별식 부호가 반대인 경우뿐 아니라 두 식이 완전히 일치하여 중근성 허근 2개를 갖는 a=5 예외까지 분류해야 하는 최고난도 문항이다.",
    "primaryMethod": "D_1/4=1-a, D_2/4=a-9의 부호가 서로 반대인 경우와 두 이차식이 일치하는 a=5를 모두 분류한다.",
    "decisiveStep": "D_1<0, D_2<0일 때도 a=5이면 (x^2-2x+5)^2=0이 되어 서로 다른 허근이 2개임을 놓치지 않는 단계이다.",
    "crossConceptKeys": [
      "CC_QUAD_PRODUCT_DISTINCT_ROOTS"
    ],
    "conditionKeys": [
      "COND_DISTINCT_IMAGINARY_ROOTS"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-031",
    "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
    "templateKey": "TPL_H1_COMPLEX_CONJUGATE_ROOT_EQUATION"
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
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_ROOT",
    "conceptClusterKey": "H15-SA-04-COMPLEX_ROOT",
    "category": "이차방정식과 복소수 근",
    "tags": [
      "이차방정식",
      "복소수 근",
      "정수 조건"
    ],
    "content": "정수 $n$에 대하여 이차방정식 $x^2+nx+13=0$의 한 근이 $a+bi$일 때, 가능한 모든 정수 $n$의 개수는? (단, $a$, $b$는 정수이고 $i=\\sqrt{-1}$이다.) [4.5점]",
    "choices": [
      "$4$",
      "$6$",
      "$8$",
      "$10$",
      "$12$"
    ],
    "answer": "②",
    "solution": "(i) $b=0$일 때: 근 $a$가 정수이므로 $a^2+na+13=0$, 즉 $a(a+n)=-13$이다.\n$13$은 소수이므로 $a\\in\\{-13, -1, 1, 13\\}$이고 각각에 대응하는 $n=-a-\\dfrac{13}{a}$의 값은 $14, 14, -14, -14$로 $n=\\pm 14$ ($2$개)이다.\n(ii) $b\\ne 0$일 때: 실계수 이차방정식이므로 다른 한 근은 $a-bi$이다.\n근과 계수의 관계에 의하여 두 근의 곱은 $a^2+b^2=13$이다.\n$b\\ne 0$인 정수 $(a, b)$에 대하여 $a^2+b^2=13$을 만족시키는 $a$의 값은 $-3, -2, 2, 3$이다.\n두 근의 합은 $2a=-n$이므로 $n=-2a$에서 $n\\in\\{-6, -4, 4, 6\\}$ ($4$개)이다.\n(i), (ii)에서 가능한 정수 $n$은 $-14, -6, -4, 4, 6, 14$로 모두 $6$개이다.",
    "questionPlan": {
      "reason": "정수 계수 이차방정식의 정수근 및 정수 실수부·허수부 복소근 분류 문항으로 도형이 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "b=0(정수근)과 b≠0(켤레복소근 a^2+b^2=13)으로 경우를 나누어 센다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정수 b=0인 실근 경우(약수)와 b≠0인 허근 경우(a^2+b^2=13인 정수쌍)를 빠짐없이 나누어 n의 개수를 세는 발전 문항이다.",
    "primaryMethod": "b=0이면 정수근 약수 조건, b≠0이면 켤레근 성질로 a^2+b^2=13인 정수 a를 구해 n=-2a를 센다.",
    "decisiveStep": "b=0인 실수근 케이스를 놓치지 않고 b≠0인 켤레복소근 케이스와 합산하는 단계이다.",
    "crossConceptKeys": [
      "CC_COMPLEX_ROOT_INTEGER_PAIR"
    ],
    "conditionKeys": [
      "COND_CONJUGATE_ROOT",
      "COND_INTEGER_CONSTRAINT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-031",
    "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
    "templateKey": "TPL_H1_COMPLEX_CONJUGATE_ROOT_EQUATION"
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
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "category": "이차함수와 직선·최대최소",
    "tags": [
      "이차함수",
      "직선",
      "교점",
      "최솟값"
    ],
    "content": "최고차항의 계수가 $a$ ($a>0$)인 이차함수 $f(x)$의 그래프와 직선 $y=ax+3$이 만나는 두 교점의 $x$좌표가 $-1$과 $3$이다. $0\\le x\\le 2$에서 $f(x)$의 최솟값이 $-10$일 때, $10a$의 값은? [4.5점]",
    "choices": [
      "$20$",
      "$30$",
      "$35$",
      "$40$",
      "$45$"
    ],
    "answer": "④",
    "solution": "$f(x)-(ax+3)=0$의 두 근이 $-1$, $3$이고 최고차항의 계수가 $a$이므로\n$f(x)=a(x+1)(x-3)+ax+3=a(x^2-2x-3)+ax+3=ax^2-ax-3a+3$\n완전제곱식으로 정리하면\n$f(x)=a\\left(x-\\dfrac{1}{2}\\right)^2-\\dfrac{13}{4}a+3$\n$a>0$이고 축 $x=\\dfrac{1}{2}$이 구간 $0\\le x\\le 2$에 속하므로 최솟값은 $f\\left(\\dfrac{1}{2}\\right)=-\\dfrac{13}{4}a+3$이다.\n$-\\dfrac{13}{4}a+3=-10$에서 $\\dfrac{13}{4}a=13$이므로 $a=4$이다.\n따라서 $10a=40$이다.",
    "questionPlan": {
      "reason": "교점 식 작성 후 제한 구간 최솟값으로 계수 a를 역산하는 문항으로 도형이 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "f(x)-(ax+3)=a(x+1)(x-3)을 세워 표준형 최솟값으로 a를 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선과의 교점 x좌표로 f(x)를 a에 관한 식으로 세운 뒤 구간 [0,2]의 꼭짓점 최솟값 조건으로 a를 구하는 문항이다.",
    "primaryMethod": "f(x)=a(x+1)(x-3)+ax+3을 표준형으로 고쳐 꼭짓점 x=1/2에서의 최솟값 -13a/4+3=-10을 푼다.",
    "decisiveStep": "f(x)-(ax+3)=a(x+1)(x-3)으로 식을 세우고 축 x=1/2이 [0,2] 안에 있음을 확인하는 단계이다.",
    "crossConceptKeys": [
      "CC_LINE_PARABOLA_MIN"
    ],
    "conditionKeys": [
      "COND_INTERSECTION_FACTOR",
      "COND_DOMAIN_BOUND"
    ],
    "integrationPattern": "SEQUENTIAL",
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
    "points": 5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-06",
    "subUnitKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "conceptClusterKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "category": "이차방정식의 작성과 변형",
    "tags": [
      "이차방정식",
      "근과 계수의 관계",
      "이차식 작성"
    ],
    "content": "이차방정식 $x^2-5x+3=0$의 두 근을 $\\alpha$, $\\beta$라 할 때, 다음 조건을 만족시키는 이차식 $f(x)$에 대하여 이차방정식 $f(x)=0$의 두 근을 $p$, $q$라 하자. $|p-q|$의 값은? [5점]<br><br>(가) $f(\\beta)=\\alpha$<br>(나) $f(\\alpha)=\\beta$<br>(다) $f(0)=2$",
    "choices": [
      "$2\\sqrt{6}$",
      "$\\sqrt{6}$",
      "$2\\sqrt{5}$",
      "$4$",
      "$2\\sqrt{7}$"
    ],
    "answer": "①",
    "solution": "이차방정식 $x^2-5x+3=0$의 근과 계수의 관계에 의하여 $\\alpha+\\beta=5$이다.\n따라서 $\\alpha=5-\\beta$, $\\beta=5-\\alpha$이므로 조건 (가), (나)는 각각\n$f(\\beta)+\\beta-5=0$, $f(\\alpha)+\\alpha-5=0$\n을 뜻한다.\n즉, 이차식 $f(x)+x-5$는 $x-\\alpha$와 $x-\\beta$를 인수로 가지므로 상수 $k$에 대하여\n$f(x)+x-5=k(x^2-5x+3)$\n조건 (다)에서 $f(0)=2$이므로 $2+0-5=3k$에서 $k=-1$이다.\n그러므로 $f(x)=-(x^2-5x+3)-x+5=-x^2+4x+2$이다.\n방정식 $f(x)=0$, 즉 $x^2-4x-2=0$의 두 근 $p$, $q$에 대하여 $p+q=4$, $pq=-2$이므로\n$|p-q|=\\sqrt{(p+q)^2-4pq}=\\sqrt{4^2-4(-2)}=\\sqrt{24}=2\\sqrt{6}$이다.",
    "questionPlan": {
      "reason": "대칭 관계식 f(β)=α로부터 f(x)를 역구성하는 문항으로 도형이 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "α+β=5를 이용해 f(x)+x-5=k(x^2-5x+3)을 세워 해결한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "α+β=5로 f(β)=α를 단일 변수 관계식 f(x)+x-5=0으로 전환해 f(x)를 결정하고 두 근의 차 |p-q|를 구하는 최고난도 문항이다.",
    "primaryMethod": "α+β=5를 이용해 f(x)+x-5=k(x^2-5x+3)으로 두고 f(0)=2로 k=-1을 구한 뒤 |p-q|를 계산한다.",
    "decisiveStep": "f(β)=α를 f(β)+β-5=0이라는 단일 문자 x에 관한 항등식 구성으로 전환하는 단계이다.",
    "crossConceptKeys": [
      "CC_VIETA_POLYNOMIAL_CONSTRUCT"
    ],
    "conditionKeys": [
      "COND_VIETA",
      "COND_FACTOR_THEOREM"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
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
    "points": 10,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-03",
    "subUnitKey": "H15-SA-03-FACTORIZATION",
    "conceptClusterKey": "H15-SA-03-FACTORIZATION",
    "category": "인수분해의 활용",
    "tags": [
      "인수분해",
      "삼각형의 모양",
      "서술형"
    ],
    "content": "세 변의 길이가 $a$, $b$, $c$인 삼각형 $ABC$가 다음 조건을 만족시킨다.<br><br>(가) $(a-b)c^2+(2a^2-ab-b^2)c+a^3-ab^2=0$<br>(나) $3a+3b-5c=0$<br>(다) 삼각형 $ABC$에서 길이가 $c$인 변을 밑변으로 할 때의 높이는 $8$이다.<br><br>다음 물음에 답하시오.<br>1) (가)의 좌변을 인수분해하시오. [3점]<br>2) 1)의 결과와 (나)를 이용하여 삼각형 $ABC$는 어떤 삼각형인지 구하시오. [3점]<br>3) 2)의 결과와 (다)를 이용하여 삼각형 $ABC$의 둘레의 길이를 구하시오. [4점]",
    "choices": [],
    "answer": "1) $(a-b)(a+c)(a+b+c)=0$, 2) $a=b$인 이등변삼각형, 3) $32$",
    "solution": "1) $2a^2-ab-b^2=(a-b)(2a+b)$, $a^3-ab^2=a(a-b)(a+b)$이므로\n$(a-b)c^2+(a-b)(2a+b)c+a(a-b)(a+b)$\n$=(a-b)\\{c^2+(2a+b)c+a(a+b)\\}$\n$=(a-b)(c+a)(c+a+b)$\n2) 세 변의 길이 $a$, $b$, $c$는 모두 양수이므로 $c+a>0$, $c+a+b>0$이다.\n따라서 $a-b=0$, 즉 $a=b$이므로 삼각형 $ABC$는 $a=b$인 이등변삼각형이다. (이때 (나)에서 $6a=5c$이므로 $a=b=\\dfrac{5}{6}c$가 되어 삼각형의 결정조건 $a+b=\\dfrac{5}{3}c>c$를 만족시킨다.)\n3) $a=b=5k$, $c=6k$ ($k>0$)로 놓으면 길이가 $c$인 밑변의 중점에 꼭짓점 $C$에서 내린 수선의 발이 떨어지므로 피타고라스 정리에 의하여 높이는\n$\\sqrt{(5k)^2-(3k)^2}=4k=8$\n따라서 $k=2$이므로 $a=10$, $b=10$, $c=12$이고 둘레의 길이는 $10+10+12=32$이다.",
    "questionPlan": {
      "reason": "대수적 인수분해와 이등변삼각형 높이 계산 서술형 문항으로 도형이 필수는 아니다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "c에 대한 내림차순 인수분해와 비례식, 피타고라스 정리로 해결한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "문자가 3개인 다항식을 (a-b)(c+a)(c+a+b)로 인수분해해 a=b를 이끌어낸 뒤 비례식과 피타고라스 정리로 둘레를 구하는 단계형 서술형 문항이다.",
    "primaryMethod": "공통인수 (a-b)를 묶어 (a-b)(c+a)(c+a+b)=0을 얻고 6a=5c와 높이 8을 이용해 세 변을 구한다.",
    "decisiveStep": "각 항에서 (a-b) 인수를 추출하고 a=b를 (나)에 대입해 5:5:6 비를 구하는 단계이다.",
    "crossConceptKeys": [
      "CC_FACTORIZATION_TRIANGLE_RATIO"
    ],
    "conditionKeys": [
      "COND_TRIANGLE_SIDES"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-013",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_STANDARD"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 10,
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
    "category": "이차함수의 최대·최소 활용",
    "tags": [
      "이차함수",
      "최솟값",
      "내접 정사각형",
      "서술형"
    ],
    "content": "한 변의 길이가 $8$인 정사각형 $ABCD$의 네 변 $AB$, $BC$, $CD$, $DA$의 내부에 각각 점 $E$, $F$, $G$, $H$가 있다. 네 점을 차례로 이은 정사각형 $EFGH$의 넓이의 최솟값을 구하고, 그 과정을 서술하시오. [총 10점]<br>1) 정사각형 $EFGH$의 넓이를 한 변 위의 선분의 길이를 문자로 두어 식으로 나타내시오. [5점]<br>2) 1)에서 구한 식을 이용하여 넓이의 최솟값을 구하는 과정을 서술하시오. [5점]",
    "choices": [],
    "answer": "1) $S(x)=2x^2-16x+64$ ($0<x<8$), 2) $32$",
    "solution": "1) 정사각형 $ABCD$의 네 변 $AB$, $BC$, $CD$, $DA$ 위의 점을 각각 $E$, $F$, $G$, $H$라 하고 $AE=x$ ($0<x<8$)라 하면 네 귀퉁이의 직각삼각형 $\\triangle AEH$, $\\triangle BFE$, $\\triangle CGF$, $\\triangle DHG$는 모두 합동이다.\n따라서 $EB=8-x$, $BF=x$이므로 피타고라스 정리에 의하여 정사각형 $EFGH$의 한 변의 길이의 제곱, 즉 넓이 $S(x)$는\n$S(x)=EF^2=x^2+(8-x)^2=2x^2-16x+64$ ($0<x<8$)\n2) $S(x)=2(x^2-8x)+64=2(x-4)^2+32$\n$0<x<8$에서 $x=4$일 때 최솟값 $32$를 갖는다.",
    "questionPlan": {
      "mode": "EXEMPT",
      "reason": "각 꼭짓점이 놓이는 변과 그 순서를 발문에 명시했다."
    },
    "solutionPlan": {
      "reason": "피타고라스 정리로 넓이 식을 세운 뒤 이차함수 표준형으로 최솟값을 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정사각형 ABCD 내접 정사각형 EFGH의 넓이를 S(x)=2x^2-16x+64로 식 세우기부터 표준형 최솟값 32까지 완결하는 단계형 서술형 문항이다.",
    "primaryMethod": "AE=x(0<x<8)로 두고 S(x)=x^2+(8-x)^2=2(x-4)^2+32를 구해 최솟값 32를 찾는다.",
    "decisiveStep": "네 귀퉁이 직각삼각형의 합동을 이용해 EB=8-x, BF=x로 연결하는 단계이다.",
    "crossConceptKeys": [
      "CC_GEOMETRY_QUADRATIC_MIN"
    ],
    "conditionKeys": [
      "COND_DOMAIN_BOUND"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-038",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_MODEL"
  }
];
