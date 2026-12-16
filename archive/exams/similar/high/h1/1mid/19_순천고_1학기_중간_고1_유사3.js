window.examTitle = "19_순천고_1학기_중간_고1_유사3";
window.examDisplayTitle = "2019 순천고 1학기 중간고사 고1 수학 유사3";
window.examMeta = {
  "stem": "19_순천고_1학기_중간_고1_유사3",
  "sourceArchiveFile": "original/high/h1/1mid/19_순천고_1학기_중간_고1_기출.js",
  "examFolder": "1mid",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 3,
  "questionCount": 21,
  "totalScore": 100.0,
  "ans_seq": [
    1,
    3,
    1,
    4,
    1,
    3,
    2,
    3,
    5,
    4,
    3,
    5,
    5,
    4,
    5,
    2,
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
    "points": 3.9,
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
    "category": "이차방정식 > 복소수 근",
    "tags": [
      "이차방정식",
      "켤레복소수",
      "근과 계수의 관계"
    ],
    "content": "실수 $a$, $b$에 대하여 이차방정식 $x^2+ax+b=0$의 한 근이 $\\dfrac{5}{2+i}$일 때, $b-a$의 값은? (단, $i=\\sqrt{-1}$) (3.9점)",
    "choices": [
      "$9$",
      "$7$",
      "$1$",
      "$-1$",
      "$-9$"
    ],
    "answer": "①",
    "solution": "$\\dfrac{5}{2+i}=\\dfrac{5(2-i)}{(2+i)(2-i)}=\\dfrac{5(2-i)}{5}=2-i$이다.\n계수가 모두 실수이므로 다른 한 근은 켤레복소수 $2+i$이다.\n근과 계수의 관계에 의하여\n$-a=(2-i)+(2+i)=4$이므로 $a=-4$,\n$b=(2-i)(2+i)=4+1=5$이다.\n따라서 $b-a=5-(-4)=9$이다.",
    "questionPlan": {
      "reason": "복소수 분모 실수화와 실계수 이차방정식 켤레근 성질을 적용하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "켤레복소수 곱셈과 근과 계수의 관계만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분모의 실수화로 한 근 $2-i$를 먼저 구한 뒤 실계수 켤레근과 근과 계수의 관계로 $b-a$를 계산한다.",
    "primaryMethod": "$\\dfrac{5}{2+i}=2-i$로 실수화한 뒤 켤레근 $2+i$와의 합·곱으로 $a=-4, b=5$를 구한다.",
    "decisiveStep": "분모에 $2-i$를 곱해 $2-i$를 얻고 $-a=4$에서 부호를 정확히 결정한다.",
    "crossConceptKeys": [
      "CC_COMPLEX_CONJUGATE_PROPERTIES",
      "CC_VIETA_FORMULAS_QUADRATIC"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-032",
    "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
    "templateKey": null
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
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "category": "방정식과 부등식 > 이차함수의 최대·최소",
    "tags": [
      "이차함수",
      "최댓값",
      "최솟값"
    ],
    "content": "$0\\le x\\le 5$에서 이차함수 $y=-x^2+6x+k$의 최솟값이 $-2$일 때, 이 구간에서 이차함수의 최댓값은? (단, $k$는 상수) (3.9점)",
    "choices": [
      "$3$",
      "$5$",
      "$7$",
      "$9$",
      "$11$"
    ],
    "answer": "③",
    "solution": "$y=-x^2+6x+k=-(x-3)^2+9+k$이다.\n위로 볼록한 포물선의 축 $x=3$이 구간 $0\\le x\\le 5$에 포함된다.\n축 $x=3$에서 가장 먼 경계값 $x=0$에서 최솟값을 가지므로 최솟값은 $k=-2$이다.\n따라서 최댓값은 $x=3$일 때 $9+k=9-2=7$이다.",
    "questionPlan": {
      "reason": "제한 구간에서 이차함수의 최솟값 조건으로 상수 $k$를 역산한 뒤 최댓값을 구하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "표준형 변환과 축으로부터의 거리 비교만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "최솟값 $-2$로 미지 상수 $k$를 먼저 역산한 뒤 꼭짓점의 최댓값을 구하도록 목표를 전환한 하중난도 문항이다.",
    "primaryMethod": "표준형 $-(x-3)^2+9+k$에서 축에서 가장 먼 $x=0$의 함숫값으로 $k=-2$를 구하고 최댓값 $9+k$를 계산한다.",
    "decisiveStep": "구간 $[0, 5]$에서 축 $x=3$으로부터 $x=0$이 $x=5$보다 더 멀어 최솟값이 $f(0)=k$임을 판정한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_BOUNDED_INTERVAL"
    ],
    "integrationPattern": "SEQUENTIAL",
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
    "points": 3.9,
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
    "category": "방정식과 부등식 > 이차함수의 최대·최소",
    "tags": [
      "이차함수",
      "표준형",
      "최솟값"
    ],
    "content": "이차함수 $y=2x^2-4ax+b$가 $x=2$일 때 최솟값 $-3$을 가진다. 이 이차함수의 그래프가 $y$축과 만나는 점의 $y$좌표는? (단, $a$, $b$는 상수) (3.9점)",
    "choices": [
      "$5$",
      "$3$",
      "$1$",
      "$-1$",
      "$-3$"
    ],
    "answer": "①",
    "solution": "$y=2x^2-4ax+b=2(x-a)^2-2a^2+b$이다.\n$x=2$일 때 최솟값 $-3$을 가지므로 $a=2$이고 $-2a^2+b=-3$이다.\n$-2(2)^2+b=-3$에서 $b=5$이다.\n따라서 그래프가 $y$축과 만나는 점의 $y$좌표는 $x=0$일 때의 값 $b=5$이다.",
    "questionPlan": {
      "reason": "이차함수의 최솟값 조건으로부터 계수를 결정하고 $y$절편을 구하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "표준형 변환과 대입만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "꼭짓점 조건으로 미지수를 결정한 뒤 $y$축과의 교점의 $y$좌표로 목표를 전환한 하중난도 문항이다.",
    "primaryMethod": "표준형 $2(x-a)^2-2a^2+b$에서 $a=2$, $-8+b=-3$을 구해 $y$절편 $b=5$를 얻는다.",
    "decisiveStep": "꼭짓점 $x$좌표 $a=2$를 대입해 $-2a^2+b=-3$에서 $b=5$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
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
    "points": 4.1,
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
    "category": "방정식과 부등식 > 고차방정식",
    "tags": [
      "사차방정식",
      "인수정리",
      "근과 계수의 관계"
    ],
    "content": "사차방정식 $x^4-6x^3+12x^2+ax+b=0$의 두 근이 $x=1$, $x=2$일 때, 나머지 두 근을 $\\alpha$, $\\beta$라 하자. $\\alpha^2+\\beta^2$의 값은? (단, $a$, $b$는 상수) (4.1점)",
    "choices": [
      "$3$",
      "$5$",
      "$6$",
      "$7$",
      "$9$"
    ],
    "answer": "④",
    "solution": "$x=1$, $x=2$가 근이므로 $x^4-6x^3+12x^2+ax+b=(x-1)(x-2)(x^2+px+q)$로 놓을 수 있다.\n$(x^2-3x+2)(x^2+px+q)=x^4+(p-3)x^3+(q-3p+2)x^2+\\cdots$에서\n$p-3=-6$이므로 $p=-3$이고,\n$q-3(-3)+2=12$이므로 $q=1$이다.\n나머지 두 근 $\\alpha$, $\\beta$는 이차방정식 $x^2-3x+1=0$의 두 근이므로 $\\alpha+\\beta=3$, $\\alpha\\beta=1$이다.\n따라서 $\\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta=3^2-2(1)=7$이다.",
    "questionPlan": {
      "reason": "사차방정식의 두 근으로부터 나머지 이차인수를 결정해 제곱의 합을 구하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "계수 비교와 근과 계수의 관계만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 두 근으로 인수를 묶어 삼차항·이차항 계수 비교로 나머지 이차방정식을 결정하고 $\\alpha^2+\\beta^2$을 구하는 중난도 문항이다.",
    "primaryMethod": "$(x^2-3x+2)(x^2+px+q)$의 $x^3, x^2$ 계수 비교로 $p=-3, q=1$을 구한 뒤 곱셈공식 변형으로 $\\alpha^2+\\beta^2$을 계산한다.",
    "decisiveStep": "$x^3$과 $x^2$의 계수만 비교해 $a, b$를 구하지 않고도 $x^2-3x+1=0$을 바로 확정한다.",
    "crossConceptKeys": [
      "CC_VIETA_FORMULAS_QUADRATIC"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-039",
    "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
    "templateKey": "TPL_H1_HIGHER_FACTOR_ROOT"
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
    "subUnitKey": "H15-SA-07-SUBSTITUTION_SYSTEM",
    "conceptClusterKey": "H15-SA-07-SUBSTITUTION_SYSTEM",
    "category": "방정식과 부등식 > 연립이차방정식",
    "tags": [
      "연립방정식",
      "판별식",
      "자연수"
    ],
    "content": "연립방정식 $\\begin{cases}2x-y=5\\\\x^2+y^2=a\\end{cases}$가 실수해를 갖지 않도록 하는 자연수 $a$의 개수는? (4.1점)",
    "choices": [
      "$4$",
      "$3$",
      "$2$",
      "$1$",
      "$0$"
    ],
    "answer": "①",
    "solution": "$y=2x-5$를 $x^2+y^2=a$에 대입하면\n$x^2+(2x-5)^2=a$, 즉 $5x^2-20x+25-a=0$이다.\n이 이차방정식이 실근을 갖지 않으려면 판별식 $D<0$이어야 하므로\n$\\dfrac{D}{4}=(-10)^2-5(25-a)=100-125+5a=5a-25<0$이다.\n따라서 $a<5$이므로 자연수 $a$는 $1, 2, 3, 4$의 $4$개이다.",
    "questionPlan": {
      "reason": "일차식을 이차식에 대입한 뒤 판별식으로 실수해 부재 조건을 구하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "대입과 판별식 부등식 풀이만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차식을 소거해 얻은 이차방정식에서 실수해가 없을 조건 $D<0$을 적용해 자연수 개수를 세는 하중난도 문항이다.",
    "primaryMethod": "$y=2x-5$를 대입한 $5x^2-20x+25-a=0$의 판별식 $\\dfrac{D}{4}<0$으로 $a<5$를 구한다.",
    "decisiveStep": "판별식 $5a-25<0$에서 $a<5$를 얻고 자연수 $1, 2, 3, 4$를 센다.",
    "crossConceptKeys": [
      "CC_DISCRIMINANT_REAL_ROOT"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-041",
    "problemTypeKey": "PT_H1_SYSTEM_EQUATION",
    "templateKey": "TPL_H1_SYSTEM_DIRECT"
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
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-SYSTEM_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-SYSTEM_INEQUALITY",
    "category": "방정식과 부등식 > 연립일차부등식",
    "tags": [
      "연립부등식",
      "자연수 해",
      "경계값"
    ],
    "content": "연립부등식 $\\begin{cases}5x-2\\le 3x+4\\\\x+a>3x-2\\end{cases}$를 만족시키는 자연수 $x$가 $2$개일 때, 실수 $a$의 값의 범위는 $m<a\\le n$이다. $m+n$의 값은? (4.3점)",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "③",
    "solution": "첫 번째 부등식 $5x-2\\le 3x+4$를 풀면 $2x\\le 6$이므로 $x\\le 3$이다.\n두 번째 부등식 $x+a>3x-2$를 풀면 $2x<a+2$이므로 $x<\\dfrac{a+2}{2}$이다.\n연립부등식을 만족시키는 자연수 $x$가 $2$개이려면 $x=1, 2$만 포함되어야 하므로\n$2<\\dfrac{a+2}{2}\\le 3$이어야 한다.\n양변에 $2$를 곱하면 $4<a+2\\le 6$이므로 $2<a\\le 4$이다.\n따라서 $m=2$, $n=4$이므로 $m+n=6$이다.",
    "questionPlan": {
      "reason": "연립일차부등식의 자연수 해 개수 조건으로부터 미지 상수의 범위를 구하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "부등식의 해 구간과 경계 등호 판정만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "자연수 해가 2개일 조건에서 개구간 끝점 $\\dfrac{a+2}{2}$의 경계 등호 포함 여부를 정확히 가려야 하는 중난도 문항이다.",
    "primaryMethod": "두 부등식을 각각 풀어 $x\\le 3$과 $x<\\dfrac{a+2}{2}$를 얻고 자연수 $1, 2$만 포함되도록 $2<\\dfrac{a+2}{2}\\le 3$을 세운다.",
    "decisiveStep": "엄격한 부등호 $x<\\dfrac{a+2}{2}$이므로 $2$는 포함하지 않고 $3$은 포함해도 자연수가 $1, 2$뿐임을 판정한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER",
      "COND_BOUNDARY_EQUALITY"
    ],
    "integrationPattern": "CASE_BRANCH",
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
    "points": 4.3,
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
    "category": "방정식과 부등식 > 이차방정식과 이차함수",
    "tags": [
      "이차함수",
      "직선",
      "접선",
      "판별식"
    ],
    "content": "이차함수 $y=x^2+ax+5$의 그래프와 직선 $y=2x+1$이 오직 한 점에서 만나도록 하는 모든 실수 $a$의 값의 곱은? (4.3점)",
    "choices": [
      "$-16$",
      "$-12$",
      "$-4$",
      "$4$",
      "$12$"
    ],
    "answer": "②",
    "solution": "$x^2+ax+5=2x+1$을 정리하면 $x^2+(a-2)x+4=0$이다.\n두 그래프가 오직 한 점에서 만나므로 이 이차방정식이 중근을 가져야 한다.\n판별식 $D=(a-2)^2-16=0$에서 $(a-2)^2=16$이므로\n$a-2=4$ 또는 $a-2=-4$, 즉 $a=6$ 또는 $a=-2$이다.\n따라서 모든 실수 $a$의 값의 곱은 $6\\times(-2)=-12$이다.",
    "questionPlan": {
      "reason": "이차함수와 직선의 접점 조건을 이차방정식의 판별식으로 해결하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "연립 후 판별식 $D=0$ 계산만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차항 미지수가 포함된 이차함수와 직선이 접할 조건을 만족하는 모든 $a$의 곱을 구하는 하중난도 문항이다.",
    "primaryMethod": "$x^2+(a-2)x+4=0$의 판별식 $(a-2)^2-16=0$에서 $a=6, -2$를 구해 곱한다.",
    "decisiveStep": "$(a-2)^2=16$에서 두 값 $a=6$과 $a=-2$를 모두 구해 곱 $-12$를 얻는다.",
    "crossConceptKeys": [
      "CC_DISCRIMINANT_TANGENCY"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-036",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY"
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
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H15-SA-04-COMPLEX_OPERATION",
    "category": "방정식과 부등식 > 복소수",
    "tags": [
      "복소수",
      "켤레복소수",
      "기약분수"
    ],
    "content": "복소수 $w=2+i$에 대하여 $z=\\dfrac{3w-1}{w+2i}$일 때, $\\overline{z}z=\\dfrac{\\alpha}{\\beta}$ ($\\alpha$, $\\beta$는 서로소인 자연수)이다. $\\alpha-\\beta$의 값은? (단, $i=\\sqrt{-1}$이고 $\\overline{z}$는 $z$의 켤레복소수이다.) (4.3점)",
    "choices": [
      "$13$",
      "$17$",
      "$21$",
      "$25$",
      "$47$"
    ],
    "answer": "③",
    "solution": "$w=2+i$를 대입하면\n$3w-1=3(2+i)-1=5+3i$,\n$w+2i=(2+i)+2i=2+3i$이다.\n따라서 $z=\\dfrac{5+3i}{2+3i}$이고 $\\overline{z}=\\dfrac{5-3i}{2-3i}$이므로\n$\\overline{z}z=\\dfrac{(5+3i)(5-3i)}{(2+3i)(2-3i)}=\\dfrac{25+9}{4+9}=\\dfrac{34}{13}$이다.\n$34$와 $13$은 서로소이므로 $\\alpha=34$, $\\beta=13$이고 $\\alpha-\\beta=34-13=21$이다.",
    "questionPlan": {
      "reason": "복소수 분수식과 켤레복소수의 곱을 계산하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "분자·분모 각각의 켤레곱 계산만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분자·분모를 각각 정리한 뒤 켤레복소수의 성질 $|z|^2=|\\text{분자}|^2/|\\text{분모}|^2$로 연산량을 줄여 $\\alpha-\\beta$를 구하는 중난도 문항이다.",
    "primaryMethod": "$z=\\dfrac{5+3i}{2+3i}$를 구한 뒤 실수화 대신 $\\overline{z}z=\\dfrac{(5+3i)(5-3i)}{(2+3i)(2-3i)}$를 바로 계산한다.",
    "decisiveStep": "$\\overline{z}z$를 분자·분모 각각의 켤레곱 $\\dfrac{34}{13}$으로 계산해 기약분수임을 확인한다.",
    "crossConceptKeys": [
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_COPRIME"
    ],
    "integrationPattern": "SEQUENTIAL",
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
    "points": 4.5,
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
    "category": "다항식 > 다항식의 나눗셈",
    "tags": [
      "다항식",
      "나눗셈",
      "항등식"
    ],
    "content": "$x$에 대한 다항식 $f(x)$를 $x-2$로 나눈 몫과 나머지가 각각 $Q(x)$와 $4$이고, $Q(x)$를 $x-1$로 나눈 몫과 나머지가 각각 $2x+1$, $3$일 때, $f(x)$를 $x^2-3x+2$로 나눈 몫과 나머지의 합을 $h(x)$라 하자. $h(2)$의 값은? (4.5점)",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "⑤",
    "solution": "주어진 조건을 나눗셈 항등식으로 나타내면\n$f(x)=(x-2)Q(x)+4$,\n$Q(x)=(x-1)(2x+1)+3$이다.\n둘째 식을 첫째 식에 대입하면\n$f(x)=(x-2)\\{(x-1)(2x+1)+3\\}+4$\n$=(x-2)(x-1)(2x+1)+3(x-2)+4$\n$=(x^2-3x+2)(2x+1)+3x-2$이다.\n따라서 $f(x)$를 $x^2-3x+2$로 나눈 몫은 $2x+1$, 나머지는 $3x-2$이므로\n$h(x)=(2x+1)+(3x-2)=5x-1$이고 $h(2)=5(2)-1=9$이다.",
    "questionPlan": {
      "reason": "연쇄 나눗셈 항등식을 결합해 이차식으로 나눈 몫과 나머지를 구하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "항등식 대입과 전개만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "연쇄 나눗셈 식을 $(x-2)(x-1)=x^2-3x+2$로 묶어 일차 이하의 나머지와 몫을 동시에 구하는 중난도 문항이다.",
    "primaryMethod": "$Q(x)=(x-1)(2x+1)+3$을 $f(x)=(x-2)Q(x)+4$에 대입해 $(x^2-3x+2)(2x+1)+3x-2$로 정리한다.",
    "decisiveStep": "나머지 $3(x-2)+4=3x-2$가 $x^2-3x+2$보다 차수가 낮음을 확인해 몫과 나머지를 확정한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-006",
    "problemTypeKey": "PT_H1_POLY_DIVISION",
    "templateKey": "TPL_H1_POLY_DIVISION_EXECUTION"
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
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H15-SA-04-COMPLEX_OPERATION",
    "category": "방정식과 부등식 > 음수의 제곱근",
    "tags": [
      "음수의 제곱근",
      "절댓값",
      "부호 판정"
    ],
    "content": "실수 $x$가 $\\sqrt{x-6}\\sqrt{x-1}=-\\sqrt{(x-6)(x-1)}$, $\\dfrac{\\sqrt{x+3}}{\\sqrt{x-2}}=-\\sqrt{\\dfrac{x+3}{x-2}}$를 동시에 만족시킬 때, $\\sqrt{(x-1)^2}+\\sqrt{(x+3)^2}-|x-2|$를 간단히 하면? (단, $x\\ne -3, 1, 2, 6$) (4.5점)",
    "choices": [
      "$-x+2$",
      "$x-2$",
      "$-x+6$",
      "$x+2$",
      "$3x+2$"
    ],
    "answer": "④",
    "solution": "$\\sqrt{x-6}\\sqrt{x-1}=-\\sqrt{(x-6)(x-1)}$이고 $x\\ne 1, 6$이므로 $x-6<0$, $x-1<0$, 즉 $x<1$이다.\n$\\dfrac{\\sqrt{x+3}}{\\sqrt{x-2}}=-\\sqrt{\\dfrac{x+3}{x-2}}$이고 $x\\ne -3, 2$이므로 $x+3>0$, $x-2<0$, 즉 $-3<x<2$이다.\n두 조건을 동시에 만족시키는 $x$의 범위는 $-3<x<1$이다.\n이 범위에서 $x-1<0$, $x+3>0$, $x-2<0$이므로\n$\\sqrt{(x-1)^2}+\\sqrt{(x+3)^2}-|x-2|=-(x-1)+(x+3)-\\{-(x-2)\\}=-x+1+x+3+x-2=x+2$이다.",
    "questionPlan": {
      "reason": "음수의 제곱근 성질로 $x$의 범위를 구하고 제곱근·절댓값 식을 간단히 하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "부호 판정과 절댓값 소거만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 음수의 제곱근 조건의 교집합 $-3<x<1$을 구한 뒤 세 절댓값 항의 부호를 정확히 정리하는 중난도 문항이다.",
    "primaryMethod": "$\\sqrt{A}\\sqrt{B}=-\\sqrt{AB}$에서 $A<0, B<0$과 $\\dfrac{\\sqrt{A}}{\\sqrt{B}}=-\\sqrt{\\dfrac{A}{B}}$에서 $A>0, B<0$을 연립해 $-3<x<1$을 구한다.",
    "decisiveStep": "구간 $-3<x<1$에서 $x-1<0, x+3>0, x-2<0$의 부호를 각각 판정해 식을 정리한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_BOUNDED_INTERVAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-023",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.7,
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
    "category": "방정식과 부등식 > 이차방정식과 이차함수",
    "tags": [
      "이차함수",
      "접선",
      "중근"
    ],
    "content": "이차함수 $y=x^2-3x+5$의 그래프와 직선 $y=mx+n$이 점 $(1, 3)$에서 접할 때, 두 상수 $m$, $n$에 대하여 $m^2+n^2$의 값은? (4.7점)",
    "choices": [
      "$10$",
      "$13$",
      "$17$",
      "$20$",
      "$25$"
    ],
    "answer": "③",
    "solution": "직선 $y=mx+n$이 점 $(1, 3)$에서 이차함수 $y=x^2-3x+5$의 그래프와 접하므로\n이차방정식 $x^2-3x+5=mx+n$, 즉 $x^2-(m+3)x+(5-n)=0$이 중근 $x=1$을 가진다.\n따라서 $x^2-(m+3)x+(5-n)=(x-1)^2=x^2-2x+1$이므로\n$m+3=2$에서 $m=-1$, $5-n=1$에서 $n=4$이다.\n그러므로 $m^2+n^2=(-1)^2+4^2=17$이다.",
    "questionPlan": {
      "reason": "주어진 이차함수 위의 한 점에서 접하는 직선의 기울기와 절편을 구하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "중근 인수 $(x-1)^2$과의 계수 비교만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수를 먼저 주고 직선의 기울기·절편을 역으로 결정하도록 출제 방향을 바꾼 중난도 문항이다.",
    "primaryMethod": "교점 방정식 $x^2-(m+3)x+(5-n)=0$이 $(x-1)^2=0$과 항등임을 이용해 $m=-1, n=4$를 구한다.",
    "decisiveStep": "접점의 $x$좌표가 $1$이므로 방정식이 $(x-1)^2=0$이 됨을 바로 적용한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-036",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY"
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
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "방정식과 부등식 > 이차방정식과 이차함수",
    "tags": [
      "이차함수",
      "항등식",
      "판별식",
      "삼각형 넓이"
    ],
    "content": "실수 $a$의 값에 관계없이 이차함수 $y=x^2-4ax+4a^2-4a+3$의 그래프와 항상 접하는 직선 $y=mx+n$이 있다. 이 직선과 $x$축, $y$축으로 둘러싸인 삼각형의 넓이는? (단, $m$, $n$은 상수) (4.7점)",
    "choices": [
      "$0$",
      "$\\dfrac{1}{4}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{3}{4}$",
      "$1$"
    ],
    "answer": "⑤",
    "solution": "이차함수와 직선이 접하므로 방정식 $x^2-4ax+4a^2-4a+3=mx+n$,\n즉 $x^2-(4a+m)x+4a^2-4a+3-n=0$의 판별식 $D=0$이어야 한다.\n$D=(4a+m)^2-4(4a^2-4a+3-n)$\n$=16a^2+8ma+m^2-16a^2+16a-12+4n$\n$=(8m+16)a+(m^2+4n-12)=0$\n이 등식이 실수 $a$의 값에 관계없이 항상 성립하므로\n$8m+16=0$, $m^2+4n-12=0$에서 $m=-2$, $n=2$이다.\n직선 $y=-2x+2$의 $x$절편은 $1$, $y$절편은 $2$이므로 구하는 삼각형의 넓이는 $\\dfrac{1}{2}\\times 1\\times 2=1$이다.",
    "questionPlan": {
      "reason": "매개변수 $a$에 관계없이 항상 접하는 직선을 구하고 좌표축과 이루는 삼각형의 넓이를 계산하는 순수 대수·해석 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "판별식 $D=0$과 항등식 계수 비교, 절편 계산만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "항상 접하는 직선을 구한 뒤 $m+n$이 아니라 좌표축과 둘러싸인 삼각형의 넓이로 목표를 전환한 중난도 문항이다.",
    "primaryMethod": "판별식 $D=(8m+16)a+(m^2+4n-12)=0$이 $a$에 대한 항등식임을 이용해 직선 $y=-2x+2$를 구하고 넓이를 계산한다.",
    "decisiveStep": "판별식에서 $a^2$항 $16a^2$이 소거된 뒤 $a$의 계수와 상수항을 각각 $0$으로 놓는다.",
    "crossConceptKeys": [
      "CC_DISCRIMINANT_TANGENCY",
      "CC_IDENTITY_COEFFICIENT_COMPARISON"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-036",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY"
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.7,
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
    "category": "다항식 > 인수분해",
    "tags": [
      "곱셈공식",
      "인수분해",
      "삼차식"
    ],
    "content": "양수 $a$, $b$가 $a^3+8b^3-18ab+27=0$을 만족시킬 때, $a+2b$의 값은? (4.7점)",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "⑤",
    "solution": "$a^3+(2b)^3+3^3-3\\cdot a\\cdot (2b)\\cdot 3=0$이므로\n$(a+2b+3)\\{a^2+4b^2+9-2ab-6b-3a\\}=0$,\n즉 $\\dfrac{1}{2}(a+2b+3)\\{(a-2b)^2+(2b-3)^2+(3-a)^2\\}=0$이다.\n$a>0$, $b>0$이므로 $a+2b+3>0$이고 따라서\n$(a-2b)^2+(2b-3)^2+(3-a)^2=0$이다.\n실수의 제곱의 합이 $0$이므로 $a=2b=3$에서 $a=3$, $b=\\dfrac{3}{2}$이다.\n따라서 $a+2b=3+3=6$이다.",
    "questionPlan": {
      "reason": "세 제곱의 합과 세 수의 곱 인수분해 공식을 적용해 미지수를 결정하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "완전제곱식의 합 변형만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$X^3+Y^3+Z^3-3XYZ=0$ 구조에서 $a+2b$를 구하도록 계수 비와 목표 식을 발전시킨 중난도 문항이다.",
    "primaryMethod": "$a^3+(2b)^3+3^3-3\\cdot a\\cdot 2b\\cdot 3=0$을 인수분해해 $a=2b=3$을 얻는다.",
    "decisiveStep": "양수 조건으로 $a+2b+3>0$임을 확인해 세 완전제곱식의 합이 $0$이 되도록 $a=2b=3$을 도출한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE_REAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-020",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_APPLICATION"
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
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-IDENTITY",
    "conceptClusterKey": "H15-SA-02-IDENTITY",
    "category": "다항식 > 항등식",
    "tags": [
      "항등식",
      "수치대입법",
      "계수의 합"
    ],
    "content": "모든 실수 $x$에 대하여 등식 $x^{20}+2=a_0+a_1(x-1)+a_2(x-1)^2+\\cdots+a_{20}(x-1)^{20}$이 성립할 때, $a_2+a_4+a_6+\\cdots+a_{20}$의 값은? (4.7점)",
    "choices": [
      "$2^{20}-1$",
      "$2^{19}+1$",
      "$2^{19}$",
      "$2^{19}-1$",
      "$2^{19}-2$"
    ],
    "answer": "④",
    "solution": "주어진 등식은 $x$에 대한 항등식이므로\n$x=1$을 대입하면 $1^{20}+2=a_0$에서 $a_0=3$이다.\n$x=2$를 대입하면 $2^{20}+2=a_0+a_1+a_2+\\cdots+a_{20}$이고,\n$x=0$을 대입하면 $2=a_0-a_1+a_2-\\cdots+a_{20}$이다.\n두 식을 변끼리 더하면\n$2^{20}+4=2(a_0+a_2+a_4+\\cdots+a_{20})$이므로\n$a_0+a_2+a_4+\\cdots+a_{20}=2^{19}+2$이다.\n따라서 $a_2+a_4+\\cdots+a_{20}=(2^{19}+2)-a_0=2^{19}+2-3=2^{19}-1$이다.",
    "questionPlan": {
      "reason": "항등식에 적당한 수를 대입해 $a_0$을 제외한 짝수 첨자 계수의 합을 구하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "수치대입법과 연립 계산만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "짝수 첨자 계수 합에서 $a_0$을 제외해 $x=1$ 대입으로 $a_0$을 별도 소거해야 하는 중난도 문항이다.",
    "primaryMethod": "$x=2, x=0$을 대입해 $a_0+a_2+\\cdots+a_{20}$을 구한 뒤 $x=1$ 대입으로 얻은 $a_0=3$을 뺀다.",
    "decisiveStep": "구하는 합에 $a_0$이 빠져 있음을 확인해 $a_0=3$을 빼서 $2^{19}-1$을 얻는다.",
    "crossConceptKeys": [
      "CC_IDENTITY_NUMERICAL_SUBSTITUTION"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-008",
    "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
    "templateKey": "TPL_H1_IDENTITY_SPECIAL_VALUE"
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
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "방정식과 부등식 > 이차방정식과 이차함수",
    "tags": [
      "이차함수",
      "x절편",
      "삼각형 넓이"
    ],
    "content": "이차함수 $y=x^2-kx+5$의 그래프와 $x$축이 서로 다른 두 점 $A$, $B$에서 만나고, 이 이차함수의 그래프의 꼭짓점을 $C$라 하자. 삼각형 $ABC$의 넓이가 $8$일 때, 양수 $k$의 값은? (4.7점)",
    "choices": [
      "$2\\sqrt{5}$",
      "$5$",
      "$2\\sqrt{7}$",
      "$4\\sqrt{2}$",
      "$6$"
    ],
    "answer": "⑤",
    "solution": "이차방정식 $x^2-kx+5=0$의 두 근을 $\\alpha$, $\\beta$ ($\\alpha<\\beta$)라 하면\n$\\alpha+\\beta=k$, $\\alpha\\beta=5$이므로\n$\\overline{AB}=\\beta-\\alpha=\\sqrt{(\\alpha+\\beta)^2-4\\alpha\\beta}=\\sqrt{k^2-20}$이다.\n또한 $y=\\left(x-\\dfrac{k}{2}\\right)^2-\\dfrac{k^2-20}{4}$이므로 꼭짓점 $C$와 $x$축 사이의 거리는 $\\dfrac{k^2-20}{4}$이다.\n삼각형 $ABC$의 넓이가 $8$이므로\n$\\dfrac{1}{2}\\times\\sqrt{k^2-20}\\times\\dfrac{k^2-20}{4}=\\dfrac{(k^2-20)^{\\frac{3}{2}}}{8}=8$이다.\n따라서 $(k^2-20)^{\\frac{3}{2}}=64=4^3$에서 $k^2-20=16$, $k^2=36$이고 $k>0$이므로 $k=6$이다.",
    "questionPlan": {
      "reason": "이차함수의 두 $x$절편과 꼭짓점이 이루는 삼각형의 넓이 조건으로부터 계수를 구하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "근과 계수의 관계와 표준형 꼭짓점 높이 계산만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "선분 길이 대신 두 $x$절편과 꼭짓점으로 이루어진 삼각형의 넓이 조건으로 목표를 발전시킨 중난도 문항이다.",
    "primaryMethod": "밑변 $\\overline{AB}=\\sqrt{k^2-20}$과 높이 $\\dfrac{k^2-20}{4}$를 이용해 삼각형 넓이 식 $(k^2-20)^{3/2}=64$를 푼다.",
    "decisiveStep": "밑변과 높이를 모두 $k^2-20$으로 표현해 $(k^2-20)^3=64^2$에서 $k^2-20=16$을 구한다.",
    "crossConceptKeys": [
      "CC_VIETA_FORMULAS_QUADRATIC"
    ],
    "conditionKeys": [
      "COND_POSITIVE_REAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-033",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "category": "방정식과 부등식 > 이차함수의 최대·최소",
    "tags": [
      "이차함수",
      "내접 직사각형",
      "둘레의 최댓값",
      "넓이"
    ],
    "content": "그림과 같이 $x$축 위의 두 점 $A$, $B$와 이차함수 $y=-\\dfrac{1}{2}x^2+4x$의 그래프 위의 두 점 $C$, $D$를 꼭짓점으로 하는 직사각형 $ABCD$의 둘레의 길이가 최대가 될 때, 직사각형 $ABCD$의 넓이는? (단, 두 점 $C$, $D$는 제$1$사분면 위의 점이다.) (4.9점)",
    "choices": [
      "$20$",
      "$24$",
      "$28$",
      "$30$",
      "$32$"
    ],
    "answer": "②",
    "solution": "$y=-\\dfrac{1}{2}x^2+4x=-\\dfrac{1}{2}(x-4)^2+8$이므로 포물선의 축은 $x=4$이고 $x$절편은 $0$, $8$이다.\n점 $B$의 좌표를 $(4+t, 0)$ ($0<t<4$)이라 하면 대칭성에 의하여 점 $A$의 좌표는 $(4-t, 0)$이다.\n따라서 $\\overline{AB}=2t$이고, 점 $C$의 $y$좌표는 $-\\dfrac{1}{2}t^2+8$이므로\n직사각형 $ABCD$의 둘레의 길이 $L$은\n$L=2\\left(2t-\\dfrac{1}{2}t^2+8\\right)=-t^2+4t+16=-(t-2)^2+20$이다.\n$0<t<4$에서 $L$은 $t=2$일 때 최대이므로 이때 직사각형 $ABCD$의 가로의 길이는 $2(2)=4$, 세로의 길이는 $-\\dfrac{1}{2}(2)^2+8=6$이다.\n따라서 직사각형 $ABCD$의 넓이는 $4\\times 6=24$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "polynomial-spike-v1",
      "planPath": "19_순천고_1학기_중간_고1_유사3_plans/q16-problem.plan.json"
    },
    "solutionPlan": {
      "reason": "대칭축 기준 변수 설정과 이차식 표준형 변환만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차항 계수가 분수인 포물선에 내접하는 직사각형의 둘레가 최대일 때의 가로·세로를 구해 넓이로 연결하는 심화 문항이다.",
    "primaryMethod": "대칭축 $x=4$로부터의 거리 $t$로 $\\overline{AB}=2t$와 높이를 나타내 둘레 $-t^2+4t+16$이 최대인 $t=2$를 구한다.",
    "decisiveStep": "둘레가 최대가 되는 $t=2$를 먼저 구한 뒤 그 순간의 가로 $4$, 세로 $6$을 곱해 넓이 $24$를 구한다.",
    "crossConceptKeys": [
      "CC_SYMMETRY_AXIS"
    ],
    "conditionKeys": [
      "COND_FIRST_QUADRANT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "image": "assets/images/19_순천고_1학기_중간_고1_유사3/q16-problem.svg",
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
    "points": 4.9,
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
    "category": "다항식 > 나머지정리",
    "tags": [
      "나머지정리",
      "삼차식 나눗셈",
      "항등식"
    ],
    "content": "다항식 $f(x)$를 $x^2-2x+4$로 나누었을 때의 나머지는 $3x+1$이고, $x+2$로 나누었을 때의 나머지는 $-17$이다. $f(x)$를 $x^3+8$로 나누었을 때의 나머지를 $R(x)$라 할 때, $R(1)$의 값은? (4.9점)",
    "choices": [
      "$-3$",
      "$1$",
      "$3$",
      "$5$",
      "$7$"
    ],
    "answer": "②",
    "solution": "$x^3+8=(x+2)(x^2-2x+4)$이므로 $f(x)$를 $x^3+8$로 나눈 몫을 $Q(x)$, 이차 이하의 나머지를 $R(x)$라 하자.\n$f(x)$를 $x^2-2x+4$로 나눈 나머지가 $3x+1$이므로\n$R(x)=a(x^2-2x+4)+3x+1$ ($a$는 상수)로 놓을 수 있다.\n$f(x)$를 $x+2$로 나눈 나머지가 $-17$이므로\n$f(-2)=R(-2)=a(4+4+4)+3(-2)+1=12a-5=-17$이다.\n따라서 $12a=-12$에서 $a=-1$이므로\n$R(x)=-(x^2-2x+4)+3x+1=-x^2+5x-3$이고 $R(1)=-1+5-3=1$이다.",
    "questionPlan": {
      "reason": "삼차식 $x^3+8$의 인수분해와 나머지정리를 결합해 이차 나머지 $R(x)$를 결정하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "나머지 형태 설정과 수치 대입만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x^3\\pm 1$이 아닌 $x^3+8=(x+2)(x^2-2x+4)$로 일반화해 나머지정리 구조를 적용하는 중난도 문항이다.",
    "primaryMethod": "$R(x)=a(x^2-2x+4)+3x+1$로 두고 $f(-2)=-17$을 대입해 $a=-1$을 구한 뒤 $R(1)$을 계산한다.",
    "decisiveStep": "$x^3+8=(x+2)(x^2-2x+4)$를 이용해 $R(x)$의 미지수를 상수 $a$ 하나로 줄인다.",
    "crossConceptKeys": [
      "CC_IDENTITY_NUMERICAL_SUBSTITUTION"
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
    "points": 4.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "방정식과 부등식 > 이차방정식과 이차함수",
    "tags": [
      "이차함수",
      "접선",
      "실생활 활용"
    ],
    "content": "수평인 지면 위에 폭이 $6\\,\\mathrm{m}$이고 높이가 $9\\,\\mathrm{m}$이고 축이 지면에 수직인 포물선 모양의 조형물이 있다. 이 조형물이 지면과 만나는 두 지점을 각각 $A$, $B$라 하고, $A$지점에서 높이가 $16\\,\\mathrm{m}$인 조명이 지면과 수직으로 설치되어 있을 때, 이 조명 꼭대기의 점광원에서 나온 불빛에 의하여 생기는 조형물의 그림자의 끝을 $C$라 하자. 두 지점 $A$, $C$ 사이의 거리는? (단, 조형물의 두께는 무시한다.) (4.9점)",
    "choices": [
      "$8\\,\\mathrm{m}$",
      "$9\\,\\mathrm{m}$",
      "$10\\,\\mathrm{m}$",
      "$12\\,\\mathrm{m}$",
      "$16\\,\\mathrm{m}$"
    ],
    "answer": "①",
    "solution": "지점 $A$를 원점 $(0, 0)$, 지면 위에서 $B$ 방향을 $x$축 양의 방향으로 놓으면 $B(6, 0)$, 조형물의 꼭짓점은 $(3, 9)$이다.\n따라서 포물선의 방정식은 $y=a(x-3)^2+9$이고 $(0, 0)$을 지나므로 $9a+9=0$, 즉 $a=-1$이다.\n그러므로 포물선은 $y=-x^2+6x$이다.\n조명의 위치는 $(0, 16)$이므로 그림자의 끝 $C$를 만드는 불빛의 직선은 $y=mx+16$ ($m<0$)이고 포물선과 접해야 한다.\n$-x^2+6x=mx+16$, 즉 $x^2+(m-6)x+16=0$의 판별식 $D=(m-6)^2-64=0$에서 $m-6=\\pm 8$이다.\n$m<0$이므로 $m=-2$이다(접점 $x=4$는 $0<x<6$에 속한다).\n직선 $y=-2x+16$이 $x$축과 만나는 점 $C$의 좌표는 $(8, 0)$이므로 두 지점 $A$, $C$ 사이의 거리는 $8\\,\\mathrm{m}$이다.",
    "questionPlan": {
      "mode": "EXEMPT",
      "reason": "발문에 위치와 축의 조건을 명시하고 포물선 식과 접선을 나타내는 그림은 해설에 배치하였다."
    },
    "solutionPlan": {
      "mode": "ENGINE",
      "capability": "polynomial-spike-v1",
      "planPath": "19_순천고_1학기_중간_고1_유사3_plans/q18-problem.plan.json"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "폭 6m·높이 9m 포물선 조형물과 16m 조명 기둥의 접선 광선 조건을 좌표로 모델링해 그림자 끝 거리를 구하는 심화 문항이다.",
    "primaryMethod": "$A(0,0), B(6,0)$으로 좌표화해 포물선 $y=-x^2+6x$와 조명 $(0,16)$을 지나는 접선 $y=-2x+16$의 $x$절편을 구한다.",
    "decisiveStep": "판별식 $(m-6)^2=64$에서 $m<0$인 $m=-2$를 택하고 접점 $x=4$가 구간 $(0,6)$ 안에 있음을 확인한다.",
    "crossConceptKeys": [
      "CC_DISCRIMINANT_TANGENCY",
      "CC_COORDINATE_MODELING"
    ],
    "conditionKeys": [
      "COND_NEGATIVE_SLOPE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "solutionImage": "assets/images/19_순천고_1학기_중간_고1_유사3/q18-problem.svg",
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
    "points": 6,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-SYSTEM_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-SYSTEM_INEQUALITY",
    "category": "방정식과 부등식 > 연립일차부등식",
    "tags": [
      "연립방정식",
      "사분면",
      "연립일차부등식"
    ],
    "content": "[서술형1] 연립방정식 $\\begin{cases}2x+y=-5\\\\3x-y=5a-10\\end{cases}$의 해의 순서쌍 $(x, y)$를 좌표로 하는 점이 좌표평면의 제$3$사분면 위에 있을 때, 실수 $a$의 값의 범위를 구하시오. (6점)",
    "choices": [],
    "answer": "$\\dfrac{1}{2}<a<3$",
    "solution": "두 식을 변끼리 더하면 $5x=5a-15$이므로 $x=a-3$이다.\n이를 첫 번째 식 $2x+y=-5$에 대입하면 $y=-5-2(a-3)=-2a+1$이다.\n점 $(x, y)$가 제$3$사분면 위의 점이므로 $x<0$이고 $y<0$이어야 한다.\n$a-3<0$에서 $a<3$이고, $-2a+1<0$에서 $a>\\dfrac{1}{2}$이다.\n따라서 구하는 실수 $a$의 값의 범위는 $\\dfrac{1}{2}<a<3$이다.",
    "questionPlan": {
      "reason": "연립일차방정식의 해를 매개변수로 표현하고 제3사분면 부호 조건으로 연립부등식을 푸는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "가감법과 일차부등식 연립만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제3사분면($x<0, y<0$) 조건으로 전환해 양쪽 끝이 유계인 $a$의 범위를 구하는 중난도 서술형 문항이다.",
    "primaryMethod": "가감법으로 $x=a-3, y=-2a+1$을 구한 뒤 $x<0, y<0$을 연립해 $\\dfrac{1}{2}<a<3$을 얻는다.",
    "decisiveStep": "제3사분면 조건 $x<0, y<0$을 모두 세워 상한과 하한을 동시에 구한다.",
    "crossConceptKeys": [
      "CC_QUADRANT_SIGN_CONDITION"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-045",
    "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
    "templateKey": "TPL_H1_LINEAR_INEQUALITY_INTERVAL"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 7,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "category": "방정식과 부등식 > 이차함수의 최대·최소",
    "tags": [
      "이차함수",
      "직선의 교점",
      "제한 구간 최댓값"
    ],
    "content": "[서술형2] 최고차항의 계수가 $a$ ($a>0$)인 이차함수 $f(x)$가 다음 조건을 만족시킬 때, 함수 $f(x)$를 구하시오. (7점)<br>(가) 직선 $y=-2ax+5$와 함수 $y=f(x)$의 그래프가 만나는 두 점의 $x$좌표는 $-1$과 $1$이다.<br>(나) $-1\\le x\\le 1$에서 $f(x)$의 최댓값은 $9$이다.",
    "choices": [],
    "answer": "$f(x)=2x^2-4x+3$",
    "solution": "조건 (가)에서 방정식 $f(x)-(-2ax+5)=0$의 두 근이 $-1$, $1$이고 $f(x)$의 최고차항의 계수가 $a$이므로\n$f(x)-(-2ax+5)=a(x+1)(x-1)=a(x^2-1)$이다.\n따라서 $f(x)=ax^2-2ax+5-a=a(x-1)^2+5-2a$이다.\n조건 (나)에서 $a>0$이므로 포물선 $y=f(x)$는 아래로 볼록하고 축은 $x=1$이다.\n구간 $-1\\le x\\le 1$에서 최댓값은 축 $x=1$에서 가장 먼 $x=-1$일 때 가지므로\n$f(-1)=a(-1-1)^2+5-2a=2a+5=9$이다.\n따라서 $2a=4$에서 $a=2$이므로 구하는 이차함수는 $f(x)=2x^2-4x+3$이다.",
    "questionPlan": {
      "reason": "두 교점 조건으로 이차함수의 차 함수를 세우고 제한 구간 최댓값으로 $a$를 결정하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "인수정리 식 작성과 표준형 최댓값 계산만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a>0$ 아래로 볼록과 제한 구간 최댓값 조건으로 전환해 대칭축과의 거리 비교로 $a$를 결정하는 심화 서술형 문항이다.",
    "primaryMethod": "$f(x)+2ax-5=a(x+1)(x-1)$로 $f(x)=a(x-1)^2+5-2a$를 세우고 $a>0$일 때 $x=-1$에서 최댓값 $9$임을 이용한다.",
    "decisiveStep": "아래로 볼록인 이차함수가 $[-1, 1]$에서 축 $x=1$과 가장 먼 왼쪽 끝 $x=-1$에서 최댓값을 가짐을 판정한다.",
    "crossConceptKeys": [
      "CC_FACTOR_THEOREM"
    ],
    "conditionKeys": [
      "COND_POSITIVE_LEADING_COEFF",
      "COND_BOUNDED_INTERVAL"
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
    "layoutTag": "essay",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-03",
    "subUnitKey": "H15-SA-03-FACTORIZATION",
    "conceptClusterKey": "H15-SA-03-FACTORIZATION",
    "category": "다항식 > 인수분해",
    "tags": [
      "인수분해",
      "일차함수",
      "삼각형 넓이",
      "제2사분면"
    ],
    "content": "[서술형3] 실수 $k$가 변할 때, 직선 $y=kx-k$가 등식 $\\{f(x)\\}^3=x^2f(x)+6x^2+27x+27$을 만족시키는 최고차항의 계수가 양수인 다항함수 $y=f(x)$의 그래프와 제$2$사분면 또는 그 경계에서 만나면서 움직일 때, 두 그래프 $y=kx-k$, $y=f(x)$와 $x$축으로 둘러싸인 삼각형의 넓이의 최댓값을 구하시오. (7점)",
    "choices": [],
    "answer": "$6$",
    "solution": "등식을 정리하면 $\\{f(x)\\}^3-x^2f(x)-(6x^2+27x+27)=0$이다.\n$6x^2+27x+27=3(x+3)(2x+3)=(x+3)\\{(x+3)^2-x^2\\}$이므로\n$\\{f(x)\\}^3-(x+3)^3-x^2\\{f(x)-(x+3)\\}=0$,\n$\\{f(x)-(x+3)\\}[\\{f(x)\\}^2+(x+3)f(x)+(x+3)^2-x^2]=0$이다.\n두 번째 인수를 $f(x)$에 대한 이차식으로 보면 판별식이 $(x+3)^2-4(6x+9)=x^2-18x-27$로 완전제곱식이 아니므로 다항함수인 해를 갖지 않는다.\n따라서 최고차항의 계수가 양수인 다항함수 $f(x)$는 $f(x)=x+3$이다.\n직선 $y=kx-k=k(x-1)$은 실수 $k$의 값에 관계없이 항상 점 $(1, 0)$을 지난다.\n직선 $y=x+3$의 $x$절편은 $(-3, 0)$, $y$절편은 $(0, 3)$이므로\n두 그래프가 제$2$사분면 또는 그 경계($x\\le 0$, $y\\ge 0$)에서 만나려면 교점 $(x_0, y_0)$이 두 점 $(-3, 0)$과 $(0, 3)$을 잇는 선분 위에 있어야 한다.\n삼각형의 밑변은 $x$축 위의 두 점 $(-3, 0)$과 $(1, 0)$을 잇는 선분이므로 길이가 $4$로 일정하고,\n높이 $y_0$은 교점이 $(0, 3)$일 때 최대인 $3$이다.\n따라서 구하는 삼각형의 넓이의 최댓값은 $\\dfrac{1}{2}\\times 4\\times 3=6$이다.",
    "questionPlan": {
      "reason": "삼차식 인수분해로 다항함수를 결정한 뒤 정점을 지나는 직선과의 교점 영역에서 삼각형 넓이의 최댓값을 구하는 순수 대수·해석 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "인수분해, 정점 파악, 밑변·높이 판정만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "등식 인수분해로 $f(x)=x+3$을 도출하고 정점 $(1,0)$을 지나는 직선과의 제2사분면 교점 조건으로 넓이 최댓값을 구하는 최고난도 서술형 문항이다.",
    "primaryMethod": "$\\{f(x)\\}^3-(x+3)^3-x^2\\{f(x)-(x+3)\\}=0$으로 인수분해해 $f(x)=x+3$을 구하고 밑변 $4$, 최대 높이 $3$인 삼각형 넓이를 계산한다.",
    "decisiveStep": "정점 $(1,0)$과 $(-3,0)$을 잇는 밑변 길이가 $4$로 고정되므로 교점의 $y$좌표가 최대인 $y$절편 $(0,3)$에서 넓이가 최대가 됨을 보인다.",
    "crossConceptKeys": [
      "CC_FIXED_POINT_LINE",
      "CC_QUADRANT_SIGN_CONDITION"
    ],
    "conditionKeys": [
      "COND_POSITIVE_LEADING_COEFF",
      "COND_FOR_ALL_REAL"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-014",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_STANDARD"
  }
];
