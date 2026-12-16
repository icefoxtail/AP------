window.examTitle = "20_매산고_1학기_기말_고1_유사2";
window.examDisplayTitle = "2020 매산고 1학기 기말고사 고1 수학 유사2";
window.examMeta = {
  "stem": "20_매산고_1학기_기말_고1_유사2",
  "sourceArchiveFile": "original/high/h1/1final/20_매산고_1학기_기말_고1_기출.js",
  "examFolder": "1final",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 20,
  "totalScore": 100.0,
  "ans_seq": [
    1,
    3,
    1,
    2,
    4,
    1,
    4,
    5,
    3,
    5,
    5,
    2,
    2,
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
    "points": 3.8,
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
    "category": "항등식과 나머지정리",
    "tags": [
      "객관식",
      "항등식",
      "다항식",
      "계수비교법"
    ],
    "content": "$x$에 대한 항등식 $x^3+ax+b=(x-2)^2 P(x)$가 성립할 때, $P(5)$의 값은? (단, $a, b$는 상수이고 $P(x)$는 다항식이다.) [3.8점]",
    "choices": [
      "$9$",
      "$10$",
      "$11$",
      "$12$",
      "$13$"
    ],
    "answer": "①",
    "solution": "좌변이 삼차식이고 $(x-2)^2$이 이차식이므로 다항식 $P(x)$는 최고차항의 계수가 $1$인 일차식이다.\n$P(x)=x+c$라 두면\n$$(x-2)^2(x+c)=(x^2-4x+4)(x+c)=x^3+(c-4)x^2+(4-4c)x+4c$$\n좌변 $x^3+ax+b$의 $x^2$항의 계수가 $0$이므로 $c-4=0$에서 $c=4$이다.\n따라서 $P(x)=x+4$이므로 $P(5)=5+4=9$이다.\n정답은 ①이다.",
    "questionPlan": {
      "reason": "삼차 항등식에서 완전제곱 인수를 이용해 일차식 P(x)의 계수를 비교하는 순수 대수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "다항식 전개와 계수 비교만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차 항등식의 수치대입에서 삼차 항등식의 완전제곱 인수와 계수 비교로 구조를 발전시켰다.",
    "primaryMethod": "차수 비교로 $P(x)=x+c$를 두고 전개한 뒤 $x^2$항의 계수가 $0$임을 이용한다.",
    "decisiveStep": "$c-4=0$에서 $P(x)=x+4$를 확정해 $P(5)=9$를 구한다.",
    "crossConceptKeys": [
      "CC_POLYNOMIAL_EXPANSION"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-007",
    "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
    "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE"
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 4.1,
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
    "category": "이차방정식",
    "tags": [
      "객관식",
      "이차방정식",
      "근과 계수의 관계",
      "대칭식"
    ],
    "content": "이차방정식 $x^2-4x+2=0$의 두 근을 $\\alpha, \\beta$라 할 때, $\\dfrac{\\beta}{\\alpha}+\\dfrac{\\alpha}{\\beta}$의 값은? [4.1점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "③",
    "solution": "이차방정식의 근과 계수의 관계에 의하여 $\\alpha+\\beta=4$, $\\alpha\\beta=2$이다.\n구하는 식을 통분하여 변형하면\n$$\\dfrac{\\beta}{\\alpha}+\\dfrac{\\alpha}{\\beta}=\\dfrac{\\alpha^2+\\beta^2}{\\alpha\\beta}=\\dfrac{(\\alpha+\\beta)^2-2\\alpha\\beta}{\\alpha\\beta}=\\dfrac{4^2-2\\cdot 2}{2}=\\dfrac{12}{2}=6$$\n정답은 ③이다.",
    "questionPlan": {
      "reason": "이차방정식의 근과 계수의 관계와 곱셈공식 변형으로 분수식의 값을 구하는 순수 대수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "근과 계수의 관계 대입과 통분 변형만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 역수의 합에서 제곱의 합이 필요한 분수 대칭식 $\\dfrac{\\beta}{\\alpha}+\\dfrac{\\alpha}{\\beta}$로 확장했다.",
    "primaryMethod": "통분 후 $\\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta$로 변형해 근과 계수의 관계를 대입한다.",
    "decisiveStep": "$\\dfrac{16-4}{2}=6$을 계산한다.",
    "crossConceptKeys": [
      "CC_MULTIPLICATION_FORMULA"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-029",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE"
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
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "이차함수와 직선",
    "tags": [
      "객관식",
      "이차함수",
      "직선",
      "접선",
      "판별식"
    ],
    "content": "이차함수 $y=x^2-3x+4$의 그래프와 직선 $y=mx-5$가 접할 때, 가능한 모든 실수 $m$의 값의 곱은? [4.0점]",
    "choices": [
      "$-27$",
      "$-18$",
      "$-9$",
      "$9$",
      "$27$"
    ],
    "answer": "①",
    "solution": "이차함수의 그래프와 직선이 접하므로 연립방정식 $x^2-3x+4=mx-5$, 즉\n$$x^2-(m+3)x+9=0$$\n이 중근을 가져야 한다.\n따라서 판별식 $D=\\{-(m+3)\\}^2-4\\cdot 1\\cdot 9=0$이므로\n$$(m+3)^2=36 \\implies m+3=\\pm 6$$\n즉 $m=3$ 또는 $m=-9$이다.\n따라서 가능한 모든 실수 $m$의 값의 곱은 $3\\times(-9)=-27$이다.\n정답은 ①이다.",
    "questionPlan": {
      "reason": "이차함수와 직선의 접선 조건을 판별식 $D=0$으로 풀어 미지수 곱을 구하는 순수 대수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "연립이차방정식의 판별식 풀이만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "양수 한 근 선택에서 모든 실수 $m$의 값의 곱을 구하도록 목표를 전환했다.",
    "primaryMethod": "$x^2-(m+3)x+9=0$의 판별식 $D=0$을 풀어 두 기울기 $m=3, -9$를 구한다.",
    "decisiveStep": "$3\\times(-9)=-27$을 계산한다.",
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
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
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "category": "이차부등식",
    "tags": [
      "객관식",
      "이차부등식",
      "해집합",
      "계수 결정"
    ],
    "content": "이차부등식 $x^2+ax+b<0$의 해가 $-3<x<2$일 때, 이차부등식 $bx^2+ax+1\\ge 0$의 해는? [3.9점]",
    "choices": [
      "$-\\dfrac{1}{2}\\le x\\le \\dfrac{1}{3}$",
      "$-\\dfrac{1}{3}\\le x\\le \\dfrac{1}{2}$",
      "$x\\le -\\dfrac{1}{3}$ 또는 $x\\ge \\dfrac{1}{2}$",
      "$-\\dfrac{1}{3}<x<\\dfrac{1}{2}$",
      "$-3\\le x\\le 2$"
    ],
    "answer": "②",
    "solution": "해가 $-3<x<2$이고 $x^2$의 계수가 $1$인 이차부등식은 $(x+3)(x-2)<0$, 즉 $x^2+x-6<0$이다.\n따라서 $a=1$, $b=-6$이다.\n이를 $bx^2+ax+1\\ge 0$에 대입하면 $-6x^2+x+1\\ge 0$이므로 양변에 $-1$을 곱하면\n$$6x^2-x-1\\le 0 \\implies (2x-1)(3x+1)\\le 0$$\n따라서 구하는 해는 $-\\dfrac{1}{3}\\le x\\le \\dfrac{1}{2}$이다.\n정답은 ②이다.",
    "questionPlan": {
      "reason": "해집합으로부터 이차부등식 계수를 역산한 뒤 역수 계수 부등식을 푸는 순수 대수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "부등호 방향 전환과 인수분해만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수항·일차항 자리 바꿈 대신 최고차항 계수 $b=-6$이 음수인 $bx^2+ax+1\\ge 0$으로 부등호 방향 전환까지 확인하게 했다.",
    "primaryMethod": "$(x+3)(x-2)<0$을 전개해 $a=1, b=-6$을 구하고 $-6x^2+x+1\\ge 0$을 부등호 방향을 바꾸어 푼다.",
    "decisiveStep": "$(2x-1)(3x+1)\\le 0$에서 $-\\dfrac{1}{3}\\le x\\le \\dfrac{1}{2}$를 얻는다.",
    "crossConceptKeys": [
      "CC_FACTORIZATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-047",
    "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
    "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL"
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
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-COORDINATE_METRIC",
    "conceptClusterKey": "H15-SA-09-COORDINATE_METRIC",
    "category": "평면좌표",
    "tags": [
      "객관식",
      "두 점 사이의 거리",
      "같은 거리에 있는 점"
    ],
    "content": "세 점 $A(1,2)$, $B(4,-1)$, $C(a,2a-1)$에 대하여 $\\overline{AC}=\\overline{BC}$일 때, 상수 $a$의 값은? [4.1점]",
    "choices": [
      "$-4$",
      "$-3$",
      "$-2$",
      "$-1$",
      "$1$"
    ],
    "answer": "④",
    "solution": "$\\overline{AC}=\\overline{BC}$이므로 $\\overline{AC}^2=\\overline{BC}^2$이다.\n$$(a-1)^2+\\{(2a-1)-2\\}^2=(a-4)^2+\\{(2a-1)-(-1)\\}^2$$\n$$(a-1)^2+(2a-3)^2=(a-4)^2+(2a)^2$$\n양변을 전개하면\n$$5a^2-14a+10=5a^2-8a+16$$\n$-6a=6$이므로 $a=-1$이다.\n정답은 ④이다.",
    "questionPlan": {
      "reason": "두 정점으로부터 같은 거리에 있는 직선 위 점의 좌표를 구하는 순수 해석기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "두 점 사이의 거리 제곱 등식 전개만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 점 사이 거리 단독 식에서 두 정점으로부터 같은 거리에 있는 직선 위 점 조건으로 확장했다.",
    "primaryMethod": "$\\overline{AC}^2=\\overline{BC}^2$을 세워 양변의 $a^2$항을 소거한다.",
    "decisiveStep": "$-14a+10=-8a+16$에서 $a=-1$을 구한다.",
    "crossConceptKeys": [
      "CC_QUADRATIC_TERM_CANCEL"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-053",
    "problemTypeKey": "PT_COORD_DISTANCE",
    "templateKey": "TPL_COORD_DISTANCE_DIRECT"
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
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "conceptClusterKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "category": "직선의 방정식",
    "tags": [
      "객관식",
      "직선",
      "축에 수직인 직선",
      "거리"
    ],
    "content": "점 $(-2,5)$를 지나고 $y$축에 수직인 직선과 점 $(4,-3)$을 지나고 $x$축에 수직인 직선의 교점을 $P$라 할 때, 원점 $O$와 점 $P$ 사이의 거리는? [4.2점]",
    "choices": [
      "$\\sqrt{41}$",
      "$3\\sqrt{5}$",
      "$\\sqrt{46}$",
      "$7$",
      "$5\\sqrt{2}$"
    ],
    "answer": "①",
    "solution": "점 $(-2,5)$를 지나고 $y$축에 수직인 직선은 $x$축에 평행하므로 방정식이 $y=5$이다.\n점 $(4,-3)$을 지나고 $x$축에 수직인 직선은 $y$축에 평행하므로 방정식이 $x=4$이다.\n따라서 두 직선의 교점은 $P(4,5)$이고, 원점 $O(0,0)$과 점 $P(4,5)$ 사이의 거리는\n$$\\overline{OP}=\\sqrt{4^2+5^2}=\\sqrt{16+25}=\\sqrt{41}$$\n정답은 ①이다.",
    "questionPlan": {
      "reason": "두 축에 수직인 두 직선의 교점을 구해 원점과의 거리를 계산하는 순수 해석기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "축에 평행한 직선의 방정식 판별과 거리 공식만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단일 축 수직 직선 방정식에서 $x$축·$y$축 수직 직선의 교점과 원점 거리 계산으로 결합했다.",
    "primaryMethod": "$y$축에 수직인 직선 $y=5$와 $x$축에 수직인 직선 $x=4$의 교점 $P(4,5)$를 구한다.",
    "decisiveStep": "$\\overline{OP}=\\sqrt{4^2+5^2}=\\sqrt{41}$을 계산한다.",
    "crossConceptKeys": [
      "CC_COORD_DISTANCE"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-062",
    "problemTypeKey": "PT_LINE_RELATION",
    "templateKey": "TPL_RELATION_PERPENDICULAR_PARAMETER"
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
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-TRANSLATION",
    "conceptClusterKey": "H15-SA-12-TRANSLATION",
    "category": "도형의 이동",
    "tags": [
      "객관식",
      "평행이동",
      "직선",
      "수직"
    ],
    "content": "직선 $ax+3y-4=0$을 $x$축의 방향으로 $2$만큼, $y$축의 방향으로 $b$만큼 평행이동한 직선이 직선 $3x-2y+5=0$과 수직이고 원점을 지날 때, 상수 $a, b$에 대하여 $a+b$의 값은? [4.4점]",
    "choices": [
      "$-\\dfrac{5}{3}$",
      "$-\\dfrac{4}{3}$",
      "$-1$",
      "$-\\dfrac{2}{3}$",
      "$-\\dfrac{1}{3}$"
    ],
    "answer": "④",
    "solution": "직선 $ax+3y-4=0$의 기울기는 $-\\dfrac{a}{3}$이고, 평행이동한 직선의 기울기도 $-\\dfrac{a}{3}$이다.\n이 직선이 직선 $3x-2y+5=0$ (기울기 $\\dfrac{3}{2}$)과 수직이므로\n$$\\left(-\\dfrac{a}{3}\\right)\\cdot\\dfrac{3}{2}=-1 \\implies a=2$$\n직선 $2x+3y-4=0$을 $x$축의 방향으로 $2$만큼, $y$축의 방향으로 $b$만큼 평행이동하면\n$$2(x-2)+3(y-b)-4=0 \\implies 2x+3y-3b-8=0$$\n이 직선이 원점 $(0,0)$을 지나므로 $-3b-8=0$에서 $b=-\\dfrac{8}{3}$이다.\n따라서 $a+b=2+\\left(-\\dfrac{8}{3}\\right)=-\\dfrac{2}{3}$이다.\n정답은 ④이다.",
    "questionPlan": {
      "reason": "직선의 평행이동과 수직 조건, 원점 통과 조건을 연립하는 순수 해석기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "기울기 수직 조건과 평행이동 대입만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일치 조건 대신 평행이동한 직선의 원점 통과 조건과 수직 조건을 결합했다.",
    "primaryMethod": "수직 조건으로 $a=2$를 먼저 구한 뒤 평행이동한 직선에 $(0,0)$을 대입해 $b$를 구한다.",
    "decisiveStep": "$-3b-8=0$에서 $b=-\\dfrac{8}{3}$을 얻어 $a+b=-\\dfrac{2}{3}$를 계산한다.",
    "crossConceptKeys": [
      "CC_LINE_PERPENDICULAR"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-074",
    "problemTypeKey": null,
    "templateKey": null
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
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-TANGENT",
    "conceptClusterKey": "H15-SA-11-TANGENT",
    "category": "원의 접선",
    "tags": [
      "객관식",
      "원",
      "접선",
      "수직"
    ],
    "content": "원 $x^2+y^2=r^2$ 위의 점 $(3,-4)$에서의 접선에 수직이고 이 원에 접하는 두 직선의 $y$절편의 곱은? [4.3점]",
    "choices": [
      "$-\\dfrac{400}{9}$",
      "$-\\dfrac{484}{9}$",
      "$-\\dfrac{529}{9}$",
      "$-\\dfrac{576}{9}$",
      "$-\\dfrac{625}{9}$"
    ],
    "answer": "⑤",
    "solution": "점 $(3,-4)$가 원 $x^2+y^2=r^2$ 위의 점이므로 $r^2=3^2+(-4)^2=25$, 즉 $r=5$이다.\n원 위의 점 $(3,-4)$에서의 접선의 방정식은 $3x-4y=25$이므로 기울기는 $\\dfrac{3}{4}$이다.\n이 접선에 수직인 직선의 기울기는 $-\\dfrac{4}{3}$이다.\n원 $x^2+y^2=25$에 접하고 기울기가 $-\\dfrac{4}{3}$인 두 접선의 방정식은\n$$y=-\\dfrac{4}{3}x\\pm 5\\sqrt{\\left(-\\dfrac{4}{3}\\right)^2+1}=-\\dfrac{4}{3}x\\pm\\dfrac{25}{3}$$\n따라서 두 직선의 $y$절편은 $\\dfrac{25}{3}$과 $-\\dfrac{25}{3}$이므로 곱은 $-\\dfrac{625}{9}$이다.\n정답은 ⑤이다.",
    "questionPlan": {
      "reason": "원 위의 점에서의 접선에 수직인 접선의 y절편 곱을 구하는 순수 해석기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "접선 공식 두 가지(원 위의 점, 기울기 공식) 적용만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기울기 직접 제시 대신 원 위의 점 접선에 수직인 기울기를 유도한 뒤 $y$절편의 곱을 구하게 했다.",
    "primaryMethod": "점 $(3,-4)$에서 접선의 기울기 $\\dfrac{3}{4}$을 구해 수직 기울기 $-\\dfrac{4}{3}$을 얻는다.",
    "decisiveStep": "기울기 접선 공식 $y=mx\\pm r\\sqrt{m^2+1}$로 두 $y$절편 $\\pm\\dfrac{25}{3}$의 곱을 구한다.",
    "crossConceptKeys": [
      "CC_LINE_PERPENDICULAR"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-071",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_GIVEN_SLOPE"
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
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-INTERSECTION",
    "conceptClusterKey": "H15-SA-11-INTERSECTION",
    "category": "원과 직선의 위치 관계",
    "tags": [
      "객관식",
      "지름",
      "원",
      "현의 길이"
    ],
    "content": "두 점 $A(-1,2)$, $B(5,2)$를 지름의 양 끝 점으로 하는 원과 직선 $y=x+k$가 만나서 생기는 현의 길이가 $2\\sqrt{5}$ 이상이 되도록 하는 정수 $k$의 개수는? [4.4점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "③",
    "solution": "지름의 양 끝 점이 $A(-1,2)$, $B(5,2)$이므로 원의 중심은 $C(2,2)$이고 반지름의 길이는 $r=\\dfrac{5-(-1)}{2}=3$이다.\n중심 $C(2,2)$와 직선 $x-y+k=0$ 사이의 거리를 $d$라 하면 $d=\\dfrac{|2-2+k|}{\\sqrt{2}}=\\dfrac{|k|}{\\sqrt{2}}$이다.\n현의 길이가 $2\\sqrt{r^2-d^2}\\ge 2\\sqrt{5}$이어야 하므로\n$$9-d^2\\ge 5 \\implies d^2\\le 4 \\implies d\\le 2$$\n즉 $\\dfrac{|k|}{\\sqrt{2}}\\le 2$에서 $|k|\\le 2\\sqrt{2}$이다.\n$2<2\\sqrt{2}<3$이므로 정수 $k$는 $-2,-1,0,1,2$의 $5$개다.\n정답은 ③이다.",
    "questionPlan": {
      "reason": "지름 양 끝 점으로 원을 결정하고 현의 길이 하한 조건을 부등식으로 푸는 순수 해석기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "중점·반지름 추출과 피타고라스 현 공식만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 두 교점 조건에서 현의 길이가 $2\\sqrt{5}$ 이상일 조건으로 거리 부등식을 심화했다.",
    "primaryMethod": "중심 $(2,2)$, 반지름 $3$을 구한 뒤 현의 길이 $2\\sqrt{9-d^2}\\ge 2\\sqrt{5}$에서 $d\\le 2$를 얻는다.",
    "decisiveStep": "$|k|\\le 2\\sqrt{2}$를 만족하는 정수 $k$의 개수 $5$를 센다.",
    "crossConceptKeys": [
      "CC_PYTHAGOREAN",
      "CC_POINT_LINE_DISTANCE"
    ],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-069",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_CHORD_LENGTH"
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
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-GEOMETRY_APPLICATION",
    "conceptClusterKey": "H15-SA-09-GEOMETRY_APPLICATION",
    "category": "평면좌표",
    "tags": [
      "객관식",
      "내분점",
      "외분점",
      "직선 y=x"
    ],
    "content": "두 점 $A(-3,-6)$, $B(6,2)$에 대하여 선분 $AB$를 $m:n$으로 내분하는 점이 $y$축 위에 있고, 선분 $AB$를 $p:q$로 외분하는 점이 직선 $y=x$ 위에 있을 때, $\\dfrac{m}{n}+\\dfrac{p}{q}$의 값은? (단, $m, n, p, q$는 양수이고 $p\\neq q$) [4.4점]",
    "choices": [
      "$\\dfrac{1}{2}$",
      "$\\dfrac{3}{4}$",
      "$1$",
      "$\\dfrac{9}{8}$",
      "$\\dfrac{5}{4}$"
    ],
    "answer": "⑤",
    "solution": "선분 $AB$를 $m:n$으로 내분하는 점의 $x$좌표가 $0$이므로\n$$\\dfrac{6m-3n}{m+n}=0 \\implies 6m=3n \\implies \\dfrac{m}{n}=\\dfrac{1}{2}$$\n선분 $AB$를 $p:q$로 외분하는 점은 직선 $y=x$ 위에 있으므로 $x$좌표와 $y$좌표가 같다.\n$$\\dfrac{6p-(-3)q}{p-q}=\\dfrac{2p-(-6)q}{p-q} \\implies 6p+3q=2p+6q$$\n따라서 $4p=3q$이므로 $\\dfrac{p}{q}=\\dfrac{3}{4}$이다.\n그러므로 $\\dfrac{m}{n}+\\dfrac{p}{q}=\\dfrac{1}{2}+\\dfrac{3}{4}=\\dfrac{5}{4}$이다.\n정답은 ⑤이다.",
    "questionPlan": {
      "reason": "내분점의 y축 조건과 외분점의 y=x 직선 위 조건에서 비의 값을 구하는 순수 좌표 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "내분·외분점 공식 대입과 비례식 정리만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "고정 비례항 $a:2, b:2$ 대신 일반 비 $m:n, p:q$와 $y=x$ 직선 위 조건을 결합했다.",
    "primaryMethod": "내분점의 $x$좌표 $0$에서 $\\dfrac{m}{n}=\\dfrac{1}{2}$을, 외분점의 $x=y$에서 $\\dfrac{p}{q}=\\dfrac{3}{4}$을 구한다.",
    "decisiveStep": "두 비의 값의 합 $\\dfrac{1}{2}+\\dfrac{3}{4}=\\dfrac{5}{4}$를 계산한다.",
    "crossConceptKeys": [
      "CC_LINE_CONDITION"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-056",
    "problemTypeKey": "PT_COORD_SECTION",
    "templateKey": "TPL_SECTION_EXTERNAL"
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
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-INTERSECTION",
    "conceptClusterKey": "H15-SA-11-INTERSECTION",
    "category": "원과 직선의 위치 관계",
    "tags": [
      "객관식",
      "원",
      "x축에 접하는 원",
      "현의 길이"
    ],
    "content": "원 $x^2+2ax+y^2-4y+4=0$이 $x$축에 접할 때, 직선 $x-y+2=0$과 이 원이 만나서 생기는 두 교점을 $A, B$라 하자. 선분 $AB$의 길이는? (단, $a>0$) [4.6점]",
    "choices": [
      "$\\sqrt{2}$",
      "$2$",
      "$\\sqrt{6}$",
      "$\\sqrt{7}$",
      "$2\\sqrt{2}$"
    ],
    "answer": "⑤",
    "solution": "원의 방정식을 표준형으로 변형하면 $(x+a)^2+(y-2)^2=a^2$이다.\n중심이 $(-a,2)$이고 반지름의 길이가 $a$ ($a>0$)인 원이 $x$축에 접하므로 반지름의 길이는 중심의 $y$좌표의 절댓값과 같다.\n따라서 $a=2$이고, 원의 중심은 $(-2,2)$, 반지름의 길이는 $r=2$이다.\n중심 $(-2,2)$와 직선 $x-y+2=0$ 사이의 거리 $d$는\n$$d=\\dfrac{|-2-2+2|}{\\sqrt{1^2+(-1)^2}}=\\dfrac{2}{\\sqrt{2}}=\\sqrt{2}$$\n따라서 선분 $AB$의 길이는 $2\\sqrt{r^2-d^2}=2\\sqrt{2^2-(\\sqrt{2})^2}=2\\sqrt{2}$이다.\n정답은 ⑤이다.",
    "questionPlan": {
      "reason": "x축에 접하는 원의 미지수를 정하고 직선과의 현의 길이를 구하는 순수 해석기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "표준형 변환, x축 접선 조건, 점-직선 거리 공식만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수항 $4$가 소거되어 반지름이 $a$가 되는 구조로 $a=2$를 찾고 현의 길이를 계산하게 했다.",
    "primaryMethod": "표준형 $(x+a)^2+(y-2)^2=a^2$에서 $x$축 접선 조건으로 $a=2$를 결정한다.",
    "decisiveStep": "중심 $(-2,2)$와 직선 $x-y+2=0$ 사이 거리 $d=\\sqrt{2}$로 현의 길이 $2\\sqrt{2}$를 구한다.",
    "crossConceptKeys": [
      "CC_PYTHAGOREAN"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-069",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_CHORD_LENGTH"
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
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-REFLECTION",
    "conceptClusterKey": "H15-SA-12-REFLECTION",
    "category": "도형의 이동",
    "tags": [
      "객관식",
      "대칭이동",
      "원",
      "넓이"
    ],
    "content": "원 $C: x^2+y^2-4x+ay+1=0$을 직선 $y=x$에 대하여 대칭이동한 원을 $C'$이라 하자. 두 원 $C, C'$의 중심 사이의 거리가 $4\\sqrt{2}$일 때, 원 $C$의 넓이는? (단, $a>0$) [4.6점]",
    "choices": [
      "$5\\pi$",
      "$7\\pi$",
      "$9\\pi$",
      "$11\\pi$",
      "$13\\pi$"
    ],
    "answer": "②",
    "solution": "원 $C$의 방정식을 표준형으로 고치면 $(x-2)^2+\\left(y+\\dfrac{a}{2}\\right)^2=\\dfrac{a^2}{4}+3$이다.\n원 $C$의 중심은 $\\left(2,-\\dfrac{a}{2}\\right)$이고, 직선 $y=x$에 대하여 대칭이동한 원 $C'$의 중심은 $\\left(-\\dfrac{a}{2},2\\right)$이다.\n두 중심 사이의 거리가 $4\\sqrt{2}$이므로\n$$\\sqrt{\\left(2+\\dfrac{a}{2}\\right)^2+\\left(-\\dfrac{a}{2}-2\\right)^2}=\\sqrt{2}\\left|2+\\dfrac{a}{2}\\right|=4\\sqrt{2}$$\n$a>0$이므로 $2+\\dfrac{a}{2}=4$에서 $a=4$이다.\n따라서 원 $C$의 반지름의 제곱은 $r^2=\\dfrac{4^2}{4}+3=7$이므로 넓이는 $7\\pi$이다.\n정답은 ②이다.",
    "questionPlan": {
      "reason": "원의 y=x 대칭이동 후 중심 간 거리 조건으로 반지름과 넓이를 구하는 순수 해석기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "대칭이동 중심 좌표와 두 점 사이 거리 공식만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원점 대칭을 직선 $y=x$ 대칭으로 바꾸고 $a>0$ 조건으로 중심 좌표를 결정하게 했다.",
    "primaryMethod": "직선 $y=x$ 대칭으로 두 중심의 거리가 $\\sqrt{2}\\left|2+\\dfrac{a}{2}\\right|$임을 세워 $a=4$를 구한다.",
    "decisiveStep": "$r^2=\\dfrac{a^2}{4}+3=7$에서 원 $C$의 넓이 $7\\pi$를 구한다.",
    "crossConceptKeys": [
      "CC_COORD_DISTANCE"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-077",
    "problemTypeKey": "PT_MOVE_LINE_REFLECTION",
    "templateKey": "TT_LINE_REFLECTION_EQUATION"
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
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-COMPOSITE_TRANSFORMATION",
    "conceptClusterKey": "H15-SA-12-COMPOSITE_TRANSFORMATION",
    "category": "도형의 이동",
    "tags": [
      "객관식",
      "대칭이동",
      "직선",
      "원의 넓이 이등분"
    ],
    "content": "직선 $3x-y+4=0$을 $x$축에 대하여 대칭이동한 뒤 다시 직선 $y=x$에 대하여 대칭이동한 직선이 원 $x^2+y^2-2ax+4y-3=0$의 넓이를 이등분할 때, 상수 $a$의 값은? [4.6점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "②",
    "solution": "직선 $3x-y+4=0$을 $x$축에 대하여 대칭이동하면 $y$ 대신 $-y$를 대입해 $3x+y+4=0$이 된다.\n이를 다시 직선 $y=x$에 대하여 대칭이동하면 $x$와 $y$를 서로 바꾸어 $x+3y+4=0$이 된다.\n이 직선이 원의 넓이를 이등분하려면 원의 중심 $(a,-2)$를 지나야 하므로\n$$a+3(-2)+4=0 \\implies a=2$$\n정답은 ②이다.",
    "questionPlan": {
      "reason": "두 번의 대칭이동 후 직선이 원의 중심을 지날 조건을 푸는 순수 해석기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "대칭이동 치환과 원의 중심 좌표 대입만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "1회 대칭이동을 $x$축 대칭과 $y=x$ 대칭의 합성 이동으로 확장했다.",
    "primaryMethod": "$y\\to -y$ 후 $x\\leftrightarrow y$ 순서대로 대칭이동해 직선 $x+3y+4=0$을 구한다.",
    "decisiveStep": "원의 중심 $(a,-2)$를 직선에 대입해 $a=2$를 구한다.",
    "crossConceptKeys": [
      "CC_CIRCLE_CENTER"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-078",
    "problemTypeKey": "PT_MOVE_COMPOSITE",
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
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-CIRCLE_EQUATION",
    "conceptClusterKey": "H15-SA-11-CIRCLE_EQUATION",
    "category": "원의 방정식",
    "tags": [
      "객관식",
      "이차함수",
      "축에 접하는 원",
      "사각형의 넓이"
    ],
    "content": "그림과 같이 중심이 곡선 $y=x^2-5$ 위에 있고 $x$축과 $y$축에 동시에 접하는 $4$개의 원의 중심을 각각 $A, B, C, D$라 할 때, 사각형 $ABCD$의 넓이는? [4.8점]",
    "choices": [
      "$17$",
      "$19$",
      "$20$",
      "$21$",
      "$23$"
    ],
    "answer": "④",
    "solution": "$x$축과 $y$축에 동시에 접하는 원의 중심 $(x,y)$는 직선 $y=x$ 또는 직선 $y=-x$ 위에 있다.\n① 중심이 $y=x$ 위에 있는 두 점 $A, C$: $x^2-5=x$, 즉 $x^2-x-5=0$의 두 근을 $\\alpha, \\beta$라 하면 $\\alpha+\\beta=1$, $\\alpha\\beta=-5$이다.\n두 점 $A(\\alpha,\\alpha)$, $C(\\beta,\\beta)$ 사이의 거리는\n$$\\overline{AC}=\\sqrt{2}|\\alpha-\\beta|=\\sqrt{2}\\sqrt{(\\alpha+\\beta)^2-4\\alpha\\beta}=\\sqrt{2}\\sqrt{1+20}=\\sqrt{42}$$\n② 중심이 $y=-x$ 위에 있는 두 점 $B, D$: $x^2-5=-x$, 즉 $x^2+x-5=0$의 두 근을 $\\gamma, \\delta$라 하면 $\\gamma+\\delta=-1$, $\\gamma\\delta=-5$이므로\n$$\\overline{BD}=\\sqrt{2}|\\gamma-\\delta|=\\sqrt{2}\\sqrt{(-1)^2-4(-5)}=\\sqrt{42}$$\n사각형 $ABCD$의 두 대각선 $AC$($y=x$)와 $BD$($y=-x$)는 서로 수직이므로 사각형 $ABCD$의 넓이는\n$$\\dfrac{1}{2}\\cdot\\overline{AC}\\cdot\\overline{BD}=\\dfrac{1}{2}\\cdot\\sqrt{42}\\cdot\\sqrt{42}=21$$\n정답은 ④이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "20_매산고_1학기_기말_고1_유사2_plans/q14-problem.plan.json"
    },
    "solutionPlan": {
      "reason": "두 대각선이 y=x와 y=-x 위에서 수직 교차함을 이용해 사각형 넓이를 구하는 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사각형의 둘레 대신 직교하는 두 대각선 길이의 곱을 이용해 사각형의 넓이를 구하게 했다.",
    "primaryMethod": "중심이 $y=x$와 $y=-x$ 위에 있음을 이용해 대각선 $\\overline{AC}, \\overline{BD}$의 길이를 근과 계수의 관계로 구한다.",
    "decisiveStep": "두 대각선이 수직이므로 넓이 $\\dfrac{1}{2}\\overline{AC}\\cdot\\overline{BD}=21$을 계산한다.",
    "crossConceptKeys": [
      "CC_VIETA_RELATIONS",
      "CC_PERPENDICULAR_DIAGONALS"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "image": "assets/images/20_매산고_1학기_기말_고1_유사2/q14-problem.svg",
    "rpmPrimaryRecordId": "H1-RPM-066",
    "problemTypeKey": "PT_CIRCLE_EQUATION",
    "templateKey": "TM_CIRCLE_CENTER_RADIUS"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-LINE_EQUATION",
    "conceptClusterKey": "H15-SA-10-LINE_EQUATION",
    "category": "직선의 방정식",
    "tags": [
      "객관식",
      "정삼각형",
      "직선의 방정식",
      "중점"
    ],
    "content": "그림과 같이 한 변의 길이가 $6$인 정삼각형 $ABC$에서 세 변 $BC, CA, AB$의 중점을 각각 $D, E, F$라 하고, 세 선분 $BD, DE, CE$의 중점을 각각 $G, H, I$라 하자. 점 $D$를 원점, 직선 $BC$를 $x$축, 직선 $AD$를 $y$축으로 하는 좌표평면 위에서 세 직선 $AH, EG, FI$의 방정식을 각각 $y=ax+b$, $y=cx+d$, $y=ex+f$라 할 때, $\\dfrac{ab}{e}$의 값은? [4.8점]",
    "choices": [
      "$15\\sqrt{3}$",
      "$30\\sqrt{3}$",
      "$45\\sqrt{3}$",
      "$60\\sqrt{3}$",
      "$75\\sqrt{3}$"
    ],
    "answer": "③",
    "solution": "정삼각형 $ABC$의 한 변의 길이가 $6$이므로 높이는 $3\\sqrt{3}$이고, 세 꼭짓점은 $A(0,3\\sqrt{3})$, $B(-3,0)$, $C(3,0)$이다.\n각 중점의 좌표를 구하면 $D(0,0)$, $E\\left(\\dfrac{3}{2},\\dfrac{3\\sqrt{3}}{2}\\right)$, $F\\left(-\\dfrac{3}{2},\\dfrac{3\\sqrt{3}}{2}\\right)$, $G\\left(-\\dfrac{3}{2},0\\right)$, $H\\left(\\dfrac{3}{4},\\dfrac{3\\sqrt{3}}{4}\\right)$, $I\\left(\\dfrac{9}{4},\\dfrac{3\\sqrt{3}}{4}\\right)$이다.\n직선 $AH$는 $A(0,3\\sqrt{3})$과 $H\\left(\\dfrac{3}{4},\\dfrac{3\\sqrt{3}}{4}\\right)$를 지나므로 기울기 $a=\\dfrac{\\frac{3\\sqrt{3}}{4}-3\\sqrt{3}}{\\frac{3}{4}}=-3\\sqrt{3}$, $y$절편 $b=3\\sqrt{3}$이다.\n직선 $FI$는 $F\\left(-\\dfrac{3}{2},\\dfrac{3\\sqrt{3}}{2}\\right)$와 $I\\left(\\dfrac{9}{4},\\dfrac{3\\sqrt{3}}{4}\\right)$를 지나므로 기울기 $e=\\dfrac{\\frac{3\\sqrt{3}}{4}-\\frac{3\\sqrt{3}}{2}}{\\frac{9}{4}-(-\\frac{3}{2})}=-\\dfrac{\\sqrt{3}}{5}$이다.\n따라서 $\\dfrac{ab}{e}=\\dfrac{(-3\\sqrt{3})(3\\sqrt{3})}{-\\frac{\\sqrt{3}}{5}}=\\dfrac{-27}{-\\frac{\\sqrt{3}}{5}}=\\dfrac{135}{\\sqrt{3}}=45\\sqrt{3}$이다.\n정답은 ③이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "20_매산고_1학기_기말_고1_유사2_plans/q15-problem.plan.json"
    },
    "solutionPlan": {
      "reason": "좌표평면에 정삼각형을 배치해 중점 좌표와 직선의 기울기·절편을 구하는 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "한 변의 길이를 $6$으로 바꾸고 구하는 식을 $\\dfrac{ab}{e}$로 전환하여 직선 $AH$와 $FI$의 계수를 계산하게 했다.",
    "primaryMethod": "정삼각형을 좌표평면에 놓고 $A, H, F, I$의 좌표를 중점 공식으로 구한다.",
    "decisiveStep": "기울기 $a, e$와 $y$절편 $b$를 계산해 $\\dfrac{ab}{e}=45\\sqrt{3}$을 얻는다.",
    "crossConceptKeys": [
      "CC_MIDPOINT"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "image": "assets/images/20_매산고_1학기_기말_고1_유사2/q15-problem.svg",
    "rpmPrimaryRecordId": "H1-RPM-060",
    "problemTypeKey": "PT_LINE_EQUATION",
    "templateKey": "TPL_LINE_TWO_POINTS"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "단답형 1",
    "displayNo": "단답형 1",
    "sourceOrdinal": 16,
    "points": 5.0,
    "questionType": "단답형",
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
      "단답형",
      "직각삼각형",
      "내분점",
      "이차함수 최솟값"
    ],
    "content": "그림과 같이 $\\overline{AB}=3$, $\\overline{BC}=4$이고 $\\angle ABC=90^\\circ$인 직각삼각형 $ABC$가 있다. 세 변 $AB, BC, CA$를 $t:(1-t)$로 내분하는 점을 각각 $P, Q, R$이라 할 때, 삼각형 $PQR$의 넓이는 $t=\\alpha$일 때 최솟값 $S$를 갖는다. $\\dfrac{S}{\\alpha}$의 값을 구하시오. (단, $0<t<1$) [5점]",
    "choices": [],
    "answer": "$3$",
    "solution": "$\\triangle ABC$의 넓이는 $\\dfrac{1}{2}\\cdot 3\\cdot 4=6$이다.\n세 변 $AB, BC, CA$를 각각 $t:(1-t)$로 내분하므로\n$\\overline{PB}=(1-t)\\overline{AB}$, $\\overline{BQ}=t\\overline{BC}$에서 $\\triangle PBQ=t(1-t)\\triangle ABC$이다.\n마찬가지로 $\\triangle QCR=t(1-t)\\triangle ABC$, $\\triangle RAP=t(1-t)\\triangle ABC$이다.\n따라서 $\\triangle PQR$의 넓이 $f(t)$는\n$$f(t)=\\{1-3t(1-t)\\}\\triangle ABC=6(3t^2-3t+1)=18\\left(t-\\dfrac{1}{2}\\right)^2+\\dfrac{3}{2}$$\n$0<t<1$이므로 $t=\\dfrac{1}{2}$일 때 최솟값 $S=\\dfrac{3}{2}$를 갖는다.\n따라서 $\\alpha=\\dfrac{1}{2}$, $S=\\dfrac{3}{2}$이므로 $\\dfrac{S}{\\alpha}=\\dfrac{3/2}{1/2}=3$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "20_매산고_1학기_기말_고1_유사2_plans/q16-problem.plan.json"
    },
    "solutionPlan": {
      "reason": "세 귀퉁이 삼각형 넓이 비 t(1-t)를 빼 이차함수의 최솟값을 구하는 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "변의 길이를 $(3,4)$로 바꾸고 목표 값을 $S\\times\\alpha$에서 $\\dfrac{S}{\\alpha}$로 전환했다.",
    "primaryMethod": "세 귀퉁이 삼각형의 넓이가 각각 $t(1-t)\\triangle ABC$임을 이용해 $\\triangle PQR$의 넓이를 $t$의 이차식으로 나타낸다.",
    "decisiveStep": "완전제곱식으로 $\\alpha=\\dfrac{1}{2}$, $S=\\dfrac{3}{2}$를 구해 $\\dfrac{S}{\\alpha}=3$을 얻는다.",
    "crossConceptKeys": [
      "CC_INTERNAL_DIVISION",
      "CC_TRIANGLE_AREA"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "image": "assets/images/20_매산고_1학기_기말_고1_유사2/q16-problem.svg",
    "rpmPrimaryRecordId": "H1-RPM-038",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_MODEL"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "단답형 2",
    "displayNo": "단답형 2",
    "sourceOrdinal": 17,
    "points": 5.0,
    "questionType": "단답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-COORDINATE_METRIC",
    "conceptClusterKey": "H15-SA-09-COORDINATE_METRIC",
    "category": "평면좌표",
    "tags": [
      "단답형",
      "두 점 사이의 거리",
      "삼각부등식",
      "최댓값"
    ],
    "content": "두 점 $A(2,3)$, $B(6,5)$와 $x$축 위의 점 $P$에 대하여 $|\\overline{AP}-\\overline{BP}|$의 값이 최대가 되도록 하는 점 $P$의 $x$좌표를 구하시오. [5점]",
    "choices": [],
    "answer": "$-4$",
    "solution": "삼각형의 결정 조건(또는 삼각부등식)에 의하여 $|\\overline{AP}-\\overline{BP}|\\le \\overline{AB}$이며, 등호는 세 점 $A, B, P$가 한 직선 위에 있을 때 성립한다.\n두 점 $A(2,3)$, $B(6,5)$를 지나는 직선 $AB$의 기울기는 $\\dfrac{5-3}{6-2}=\\dfrac{1}{2}$이므로 직선 $AB$의 방정식은\n$$y-3=\\dfrac{1}{2}(x-2) \\implies y=\\dfrac{1}{2}x+2$$\n점 $P$는 직선 $AB$와 $x$축의 교점이므로 $y=0$을 대입하면 $\\dfrac{1}{2}x+2=0$에서 $x=-4$이다.",
    "questionPlan": {
      "reason": "삼각부등식을 이용해 거리 차의 최댓값이 되는 x축 위 점의 좌표를 구하는 순수 해석기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "일직선 조건과 직선의 x절편 계산만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$y$축 위 점에서 $x$축 위 점으로 이동 축을 전환해 $x$절편을 구하게 했다.",
    "primaryMethod": "$|\\overline{AP}-\\overline{BP}|\\le\\overline{AB}$의 등호 성립 조건이 $A, B, P$의 일직선 위 배치임을 이용한다.",
    "decisiveStep": "직선 $AB$의 방정식 $y=\\dfrac{1}{2}x+2$의 $x$절편 $-4$를 구한다.",
    "crossConceptKeys": [
      "CC_LINE_EQUATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-054",
    "problemTypeKey": "PT_COORD_DISTANCE",
    "templateKey": "TPL_COORD_DISTANCE_DIRECT"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "단답형 3",
    "displayNo": "단답형 3",
    "sourceOrdinal": 18,
    "points": 5.0,
    "questionType": "단답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-INTERSECTION",
    "conceptClusterKey": "H15-SA-11-INTERSECTION",
    "category": "원과 직선의 위치 관계",
    "tags": [
      "단답형",
      "원",
      "직선",
      "자연수",
      "경계"
    ],
    "content": "직선 $y=nx$가 두 원 $x^2+(y-4)^2=1$, $(x-k)^2+y^2=4$와 모두 만나지 않도록 하는 자연수 $n$의 개수가 $2$가 되도록 하는 양수 $k$의 값의 범위는 $\\alpha < k \\le \\beta$이다. $\\alpha\\beta$의 값을 구하시오. [5점]<br>(그림은 두 원과 직선의 위치를 나타낸 한 예이다.)",
    "choices": [],
    "answer": "$2\\sqrt{10}$",
    "solution": "직선 $nx-y=0$이 원 $x^2+(y-4)^2=1$과 만나지 않으려면 중심 $(0,4)$와의 거리가 반지름 $1$보다 커야 하므로\n$$\\dfrac{|-4|}{\\sqrt{n^2+1}}>1 \\implies n^2+1<16 \\implies n^2<15$$\n따라서 자연수 $n$의 후보는 $n=1, 2, 3$이다.\n한편 직선 $nx-y=0$이 원 $(x-k)^2+y^2=4$와 만나지 않으려면 중심 $(k,0)$과의 거리가 반지름 $2$보다 커야 하므로\n$$\\dfrac{nk}{\\sqrt{n^2+1}}>2 \\implies k>2\\sqrt{1+\\dfrac{1}{n^2}}$$\n각 $n$에 대한 조건은 다음과 같다.\n$n=1$일 때 $k>2\\sqrt{2}$, $n=2$일 때 $k>\\sqrt{5}$, $n=3$일 때 $k>\\dfrac{2\\sqrt{10}}{3}$이다.\n$\\dfrac{2\\sqrt{10}}{3}<\\sqrt{5}<2\\sqrt{2}$이므로 두 원과 모두 만나지 않는 자연수 $n$이 정확히 $2$개($n=2, 3$)가 되려면 $\\sqrt{5}<k\\le 2\\sqrt{2}$이어야 한다.\n따라서 $\\alpha=\\sqrt{5}$, $\\beta=2\\sqrt{2}$이므로 $\\alpha\\beta=2\\sqrt{10}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "20_매산고_1학기_기말_고1_유사2_plans/q18-problem.plan.json"
    },
    "solutionPlan": {
      "reason": "두 원과의 거리 부등식을 자연수 n별로 분기해 k의 경계 구간을 구하는 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 번째 원의 반지름을 $2$로 조정해 자연수 $n=1,2,3$의 경계값 비교를 새로 수행하게 했다.",
    "primaryMethod": "첫 번째 원에서 $n\\in\\{1,2,3\\}$을 먼저 추려낸 뒤 두 번째 원과 만나지 않는 $k$의 하한을 $n=1,2,3$에 대해 비교한다.",
    "decisiveStep": "$n=2, 3$만 포함되고 $n=1$은 제외되는 구간 $\\sqrt{5}<k\\le 2\\sqrt{2}$에서 $\\alpha\\beta=2\\sqrt{10}$을 구한다.",
    "crossConceptKeys": [
      "CC_POINT_LINE_DISTANCE"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER",
      "COND_POSITIVE"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "image": "assets/images/20_매산고_1학기_기말_고1_유사2/q18-problem.svg",
    "rpmPrimaryRecordId": "H1-RPM-068",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_INTERSECTION_COUNT"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "서술형 1",
    "displayNo": "서술형 1",
    "sourceOrdinal": 19,
    "points": 10.0,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-REFLECTION",
    "conceptClusterKey": "H15-SA-12-REFLECTION",
    "category": "도형의 이동",
    "tags": [
      "서술형",
      "직사각형",
      "접기",
      "대칭이동"
    ],
    "content": "$\\overline{AB}=6$, $\\overline{BC}=8$인 직사각형 $ABCD$에서 변 $BC$ 위에 $\\overline{BE}=2$인 점 $E$와 변 $AD$의 중점 $F$를 잡는다. 선분 $EF$를 접는 선으로 하여 그림과 같이 점 $C$가 있는 쪽을 접었을 때, 대각선 $AC$의 일부가 이동하여 생기는 선분과 변 $AB$가 만나는 점을 $P$라 하자. 선분 $BP$의 길이를 구하시오. [10점]<br>(그림에서 $T,U$는 각각 $C,D$를 접어 옮긴 점이고, $M$은 $AC$와 $EF$의 교점이다.)",
    "choices": [],
    "answer": "$\\dfrac{18}{5}$",
    "solution": "점 $B$를 원점 $(0,0)$, 직선 $BC$를 $x$축, 직선 $BA$를 $y$축으로 하는 좌표평면 위에 직사각형을 놓으면 $B(0,0)$, $C(8,0)$, $A(0,6)$, $D(8,6)$이다.\n또한 $E(2,0)$, $F(4,6)$이므로 접는 선 $EF$의 방정식은 $y=3(x-2)$, 즉 $3x-y-6=0$이다.\n대각선 $AC$의 방정식은 $\\dfrac{x}{8}+\\dfrac{y}{6}=1$, 즉 $3x+4y-24=0$이다.\n직선 $AC$와 직선 $EF$의 교점 $M$을 구하면 $3x+4(3x-6)=24$에서 $x=\\dfrac{16}{5}$, $y=\\dfrac{18}{5}$이다.\n점 $C(8,0)$을 직선 $3x-y-6=0$에 대하여 대칭이동한 점을 $T$라 하자.\n선분 $CT$는 직선 $EF$에 수직이므로 $T(8-3u,u)$라 두면 중점 $\\left(8-\\dfrac{3u}{2},\\dfrac{u}{2}\\right)$가 직선 $EF$ 위에 있다.\n$$3\\left(8-\\dfrac{3u}{2}\\right)-\\dfrac{u}{2}-6=0\\implies u=\\dfrac{18}{5}$$\n따라서 $T\\left(-\\dfrac{14}{5},\\dfrac{18}{5}\\right)$이다. 접은 뒤 선분 $MC$는 선분 $MT$로 옮겨진다. 두 끝점의 $y$좌표가 같고 $x$좌표의 부호가 반대이므로 선분 $MT$는 $AB$와 $P\\left(0,\\dfrac{18}{5}\\right)$에서 만난다.\n그러므로 $\\overline{BP}=\\dfrac{18}{5}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "20_매산고_1학기_기말_고1_유사2_plans/q19-problem.plan.json"
    },
    "solutionPlan": {
      "reason": "좌표평면 배치 후 대칭이동 공식으로 점 A'을 구해 교점 P의 y좌표를 구하는 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직사각형의 크기와 접는 선 비율을 $(6,8)$, $\\overline{BE}=2$로 재구성해 대칭점의 $y$좌표가 교점과 일치하는 기하 성질을 확인하게 했다.",
    "primaryMethod": "직사각형을 좌표평면에 놓고 접는 선 $EF$와 대각선 $AC$의 교점 $M$ 및 $A$의 대칭점 $A'$을 구한다.",
    "decisiveStep": "$C$의 대칭점 $T$와 $M$의 높이가 같고 두 점 사이에 $P$가 있다.",
    "crossConceptKeys": [
      "CC_LINE_INTERSECTION",
      "CC_POINT_REFLECTION"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "image": "assets/images/20_매산고_1학기_기말_고1_유사2/q19-problem.svg",
    "rpmPrimaryRecordId": "H1-RPM-077",
    "problemTypeKey": "PT_MOVE_LINE_REFLECTION",
    "templateKey": "TT_LINE_REFLECTION_EQUATION"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "서술형 2",
    "displayNo": "서술형 2",
    "sourceOrdinal": 20,
    "points": 10.0,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-GEOMETRY_APPLICATION",
    "conceptClusterKey": "H15-SA-09-GEOMETRY_APPLICATION",
    "category": "평면좌표",
    "tags": [
      "서술형",
      "산술기하평균",
      "자취",
      "정사각형"
    ],
    "content": "좌표평면에서 두 점 $A(a,0)$, $B(0,b)$ ($a>0, b>0$)가 삼각형 $OAB$의 넓이가 항상 $2$가 되도록 $x$축과 $y$축 위를 각각 움직인다. 선분 $AB$를 한 변으로 하는 정사각형 $ABCD$를 제1사분면 쪽에 만들고, 이 정사각형의 두 대각선의 교점을 $M$이라 할 때, 다음 물음에 답하시오. [10점]<br>(1) $a+b$의 최솟값을 구하시오. [4점]<br>(2) 점 $M$이 나타내는 도형의 방정식과 범위를 구하시오. [6점]",
    "choices": [],
    "answer": "(1) $4$ (2) $y=x$ ($x\\ge 2$)",
    "solution": "(1) $\\triangle OAB$의 넓이가 $2$이므로 $\\dfrac{1}{2}ab=2$, 즉 $ab=4$이다.\n$a>0, b>0$이므로 산술평균과 기하평균의 관계에 의하여\n$$a+b\\ge 2\\sqrt{ab}=2\\sqrt{4}=4$$\n등호는 $a=b=2$일 때 성립하므로 $a+b$의 최솟값은 $4$이다.\n(2) 두 점 $A(a,0)$, $B(0,b)$에 대하여 변 $AB$를 한 변으로 하여 제1사분면 쪽에 만든 정사각형 $ABCD$에서 점 $C$와 $D$의 좌표는 $B(0,b)$와 $A(a,0)$을 각각 $x$축 방향으로 $b$, $y$축 방향으로 $a$만큼 평행이동한 $C(b,a+b)$, $D(a+b,a)$이다.\n따라서 두 대각선의 교점 $M$은 선분 $AC$의 중점이므로\n$$M\\left(\\dfrac{a+b}{2},\\;\\dfrac{a+b}{2}\\right)$$\n점 $M$의 좌표를 $(x,y)$라 하면 $x=y=\\dfrac{a+b}{2}$이다.\n(1)에서 $a+b\\ge 4$이므로 $x\\ge 2$이다.\n따라서 점 $M$이 나타내는 도형은 직선 $y=x$ 위의 $x\\ge 2$인 부분(반직선)이다.",
    "questionPlan": {
      "reason": "넓이가 일정한 직각삼각형에 붙인 정사각형 중심의 자취와 산술·기하 평균을 결합한 순수 해석기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "산술·기하 평균 부등식과 정사각형 꼭짓점의 합동 삼각형 이동만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각형 넓이를 $2$로 바꾸고 (2)의 자취를 그림 표현 대신 방정식과 정의역 범위로 엄밀하게 서술하게 했다.",
    "primaryMethod": "(1) $\\dfrac{1}{2}ab=2$에 산술·기하 평균을 적용한다. (2) 합동 직각삼각형으로 $C(b,a+b)$를 구해 중점 $M$의 자취를 유도한다.",
    "decisiveStep": "$M\\left(\\dfrac{a+b}{2},\\dfrac{a+b}{2}\\right)$와 $a+b\\ge 4$를 결합해 $y=x$ ($x\\ge 2$)를 얻는다.",
    "crossConceptKeys": [
      "CC_AM_GM",
      "CC_LOCUS"
    ],
    "conditionKeys": [
      "COND_POSITIVE",
      "COND_FIRST_QUADRANT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-055",
    "problemTypeKey": "PT_COORD_SECTION",
    "templateKey": "TPL_SECTION_INTERNAL"
  }
];
