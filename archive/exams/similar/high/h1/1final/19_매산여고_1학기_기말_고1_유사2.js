window.examTitle = "19_매산여고_1학기_기말_고1_유사2";
window.examDisplayTitle = "2019 매산여고 1학기 기말고사 고1 수학 유사2";
window.examMeta = {
  "stem": "19_매산여고_1학기_기말_고1_유사2",
  "sourceArchiveFile": "original/high/h1/1final/19_매산여고_1학기_기말_고1_기출.js",
  "examFolder": "1final",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 23,
  "totalScore": 100.0,
  "ans_seq": [
    5,
    2,
    2,
    5,
    4,
    1,
    3,
    3,
    5,
    3,
    2,
    4,
    1,
    4,
    4,
    2,
    1,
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
    "points": 3.6,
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
    "category": "삼차방정식",
    "tags": [
      "객관식",
      "삼차방정식",
      "허근",
      "근과 계수의 관계"
    ],
    "content": "삼차방정식 $x^3-4x^2+9x-10=0$의 두 허근을 $\\alpha, \\beta$라 할 때, $\\alpha^2+\\beta^2$의 값은? (3.6점)",
    "choices": [
      "$-10$",
      "$-9$",
      "$-8$",
      "$-7$",
      "$-6$"
    ],
    "answer": "⑤",
    "solution": "$P(x)=x^3-4x^2+9x-10$이라 하면 $P(2)=8-16+18-10=0$이므로 $x-2$를 인수로 갖는다.\n조립제법을 이용하여 인수분해하면 $(x-2)(x^2-2x+5)=0$이다.\n$x^2-2x+5=0$의 판별식 $\\dfrac{D}{4}=1-5=-4<0$이므로 두 허근 $\\alpha, \\beta$는 $x^2-2x+5=0$의 두 근이다.\n근과 계수의 관계에 의하여 $\\alpha+\\beta=2$, $\\alpha\\beta=5$이므로\n$$\\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta=2^2-2\\cdot 5=-6$$\n정답은 ⑤이다.",
    "questionPlan": {
      "reason": "삼차방정식을 인수정리로 인수분해한 뒤 두 허근의 제곱합을 구하는 순수 대수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "인수분해, 판별식 확인, 근과 계수의 관계 대입만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 허근의 합 대신 제곱의 합 $\\alpha^2+\\beta^2$을 구하도록 목표를 확장했다.",
    "primaryMethod": "인수정리로 $(x-2)(x^2-2x+5)=0$으로 인수분해하고 $x^2-2x+5=0$에 근과 계수의 관계를 적용한다.",
    "decisiveStep": "$\\alpha^2+\\beta^2=2^2-2\\cdot 5=-6$을 계산한다.",
    "crossConceptKeys": [
      "CC_VIETA_RELATIONS"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-039",
    "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
    "templateKey": "TPL_H1_HIGHER_FACTOR_ROOT"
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
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-SUBSTITUTION_SYSTEM",
    "conceptClusterKey": "H15-SA-07-SUBSTITUTION_SYSTEM",
    "category": "여러 가지 방정식",
    "tags": [
      "객관식",
      "연립이차방정식"
    ],
    "content": "연립방정식 $\\begin{cases}x+2y=a\\\\x^2+by^2=13\\end{cases}$의 한 해가 $x=3, y=1$일 때, 나머지 한 해를 $x=c, y=d$라 하자. 두 상수 $a, b$에 대하여 $ab+cd$의 값은? (3.6점)",
    "choices": [
      "$21$",
      "$23$",
      "$25$",
      "$27$",
      "$29$"
    ],
    "answer": "②",
    "solution": "연립방정식에 $x=3, y=1$을 대입하면 $3+2(1)=a \\implies a=5$, $3^2+b(1)^2=13 \\implies b=4$이다.\n따라서 연립방정식은 $\\begin{cases}x+2y=5\\\\x^2+4y^2=13\\end{cases}$이다.\n$x=5-2y$를 둘째 식에 대입하면\n$$(5-2y)^2+4y^2=13 \\implies 8y^2-20y+12=0 \\implies 2y^2-5y+3=0$$\n$(y-1)(2y-3)=0$이므로 나머지 한 해는 $y=d=\\dfrac{3}{2}$, $x=c=5-2\\cdot\\dfrac{3}{2}=2$이다.\n따라서 $ab+cd=5\\cdot 4+2\\cdot\\dfrac{3}{2}=20+3=23$이다.\n정답은 ②이다.",
    "questionPlan": {
      "reason": "연립이차방정식의 한 해로 미정계수를 정하고 나머지 해를 구하는 순수 대수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "대입법과 이차방정식 인수분해만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "나머지 한 해가 유리수 쌍이 되도록 설계해 $ab+cd$가 정수로 떨어지게 했다.",
    "primaryMethod": "$(3,1)$을 대입해 $a=5, b=4$를 구하고 $x=5-2y$를 대입해 나머지 해를 구한다.",
    "decisiveStep": "$c=2, d=\\dfrac{3}{2}$에서 $ab+cd=20+3=23$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-041",
    "problemTypeKey": "PT_H1_SYSTEM_EQUATION",
    "templateKey": "TPL_H1_SYSTEM_DIRECT"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3.7,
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
    "category": "일차부등식",
    "tags": [
      "객관식",
      "연립일차부등식",
      "정수해"
    ],
    "content": "연립부등식 $-2x-5\\le x+4<-x+10$을 만족시키는 정수 $x$의 개수는? (3.7점)",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "②",
    "solution": "주어진 부등식을 두 부등식으로 나누면 $\\begin{cases}-2x-5\\le x+4\\\\x+4<-x+10\\end{cases}$이다.\n첫 번째 부등식을 풀면 $-3x\\le 9 \\implies x\\ge -3$이다.\n두 번째 부등식을 풀면 $2x<6 \\implies x<3$이다.\n따라서 연립부등식의 해는 $-3\\le x<3$이고, 이를 만족시키는 정수 $x$는 $-3,-2,-1,0,1,2$의 $6$개다.\n정답은 ②이다.",
    "questionPlan": {
      "reason": "연쇄 연립일차부등식을 풀어 정수해 개수를 구하는 순수 대수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "일차부등식 풀이와 정수 개수 세기만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "끝값 차 $a-b$ 대신 해집합 안의 정수 개수를 구하게 했다.",
    "primaryMethod": "$-2x-5\\le x+4$와 $x+4<-x+10$을 각각 풀어 $-3\\le x<3$을 얻는다.",
    "decisiveStep": "정수 $-3$부터 $2$까지 $6$개를 센다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-046",
    "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
    "templateKey": "TPL_H1_LINEAR_INEQUALITY_PARAMETER_INTEGER"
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
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H15-SA-04-COMPLEX_OPERATION",
    "category": "복소수",
    "tags": [
      "객관식",
      "삼차방정식",
      "허근",
      "켤레복소수"
    ],
    "content": "방정식 $x^3+1=0$의 한 허근을 $\\omega$라 할 때, &lt;보기&gt;에서 옳은 것만을 있는 대로 고른 것은? (단, $\\overline{\\omega}$는 $\\omega$의 켤레복소수이다.) (3.9점)<br>&lt;보기&gt;<br>ㄱ. $\\omega^2-\\omega+1=0$<br>ㄴ. $\\omega^2=-\\overline{\\omega}$<br>ㄷ. $\\dfrac{\\omega}{\\overline{\\omega}}+\\dfrac{\\overline{\\omega}}{\\omega}=1$<br>ㄹ. $\\dfrac{\\omega^{10}}{\\omega^2+1}=-1$",
    "choices": [
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄹ",
      "ㄱ, ㄷ, ㄹ",
      "ㄱ, ㄴ, ㄹ"
    ],
    "answer": "⑤",
    "solution": "$\\omega^3=-1$, $\\omega^2-\\omega+1=0$이고, $\\omega+\\overline{\\omega}=1$, $\\omega\\overline{\\omega}=1$이다.\nㄱ. 참이다.\nㄴ. $\\omega^2=\\omega-1=-(1-\\omega)=-\\overline{\\omega}$이므로 참이다.\nㄷ. $\\dfrac{\\omega}{\\overline{\\omega}}+\\dfrac{\\overline{\\omega}}{\\omega}=\\dfrac{\\omega^2+\\overline{\\omega}^2}{\\omega\\overline{\\omega}}=(\\omega+\\overline{\\omega})^2-2\\omega\\overline{\\omega}=1^2-2\\cdot 1=-1$이므로 거짓이다.\nㄹ. $\\omega^{10}=(\\omega^3)^3\\omega=-\\omega$이고 $\\omega^2+1=\\omega$이므로 $\\dfrac{\\omega^{10}}{\\omega^2+1}=\\dfrac{-\\omega}{\\omega}=-1$이므로 참이다.\n따라서 옳은 것은 ㄱ, ㄴ, ㄹ이다.\n정답은 ⑤이다.",
    "questionPlan": {
      "reason": "x^3=-1의 허근 성질과 켤레복소수 관계로 네 보기의 참·거짓을 판별하는 순수 대수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "복소수 항등식과 근과 계수의 관계 대입만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "네 보기의 참·거짓 구성을 재설계하여 ㄴ과 ㄹ의 부호 판정을 정확히 가려내게 했다.",
    "primaryMethod": "$\\omega^3=-1$, $\\omega^2-\\omega+1=0$, $\\omega+\\overline{\\omega}=1$, $\\omega\\overline{\\omega}=1$을 적용해 각 보기를 계산한다.",
    "decisiveStep": "ㄱ, ㄴ, ㄹ이 참이고 ㄷ이 $-1$로 거짓임을 확인한다.",
    "crossConceptKeys": [
      "CC_VIETA_RELATIONS"
    ],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-025",
    "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
    "templateKey": "TPL_H1_COMPLEX_I_PERIOD"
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
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "category": "이차부등식",
    "tags": [
      "객관식",
      "연립부등식",
      "이차부등식",
      "실생활 활용"
    ],
    "content": "둘레의 길이가 $24\\,\\mathrm{cm}$인 직사각형 모양의 카드를 만들려고 한다. 카드의 가로의 길이는 세로의 길이의 $2$배 이상이고, 카드의 넓이는 $27\\,\\mathrm{cm}^2$ 이상일 때, 가로의 길이 $x$의 값의 범위는? (3.9점)",
    "choices": [
      "$3\\le x\\le 8$",
      "$6\\le x\\le 9$",
      "$8<x\\le 9$",
      "$8\\le x\\le 9$",
      "$9\\le x<12$"
    ],
    "answer": "④",
    "solution": "카드의 가로의 길이가 $x\\,\\mathrm{cm}$이므로 세로의 길이는 $(12-x)\\,\\mathrm{cm}$이다. ($0<x<12$)\n가로의 길이가 세로의 길이의 $2$배 이상이므로 $x\\ge 2(12-x) \\implies 3x\\ge 24 \\implies x\\ge 8$이다.\n또한 넓이가 $27\\,\\mathrm{cm}^2$ 이상이므로\n$$x(12-x)\\ge 27 \\implies x^2-12x+27\\le 0 \\implies (x-3)(x-9)\\le 0 \\implies 3\\le x\\le 9$$\n두 조건을 동시에 만족시키는 $x$의 값의 범위는 $8\\le x\\le 9$이다.\n정답은 ④이다.",
    "questionPlan": {
      "reason": "직사각형 둘레와 길이 비, 넓이 하한 조건을 연립부등식으로 푸는 순수 대수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "일차부등식과 이차부등식 연립 풀이만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "넓이 상한 대신 넓이 하한($27$ 이상)과 길이 비(이상)로 바꾸어 닫힌구간 $8\\le x\\le 9$를 얻게 했다.",
    "primaryMethod": "$x\\ge 2(12-x)$에서 $x\\ge 8$, $x(12-x)\\ge 27$에서 $3\\le x\\le 9$를 구한다.",
    "decisiveStep": "두 부등식의 공통범위 $8\\le x\\le 9$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-047",
    "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
    "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 4.0,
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
      "이차함수의 최솟값"
    ],
    "content": "두 점 $A(1,3)$, $B(3,-1)$과 직선 $y=x+2$ 위의 점 $P$에 대하여 $\\overline{AP}^2+\\overline{BP}^2$의 최솟값은? (4.0점)",
    "choices": [
      "$19$",
      "$20$",
      "$21$",
      "$22$",
      "$23$"
    ],
    "answer": "①",
    "solution": "직선 $y=x+2$ 위의 점 $P$의 좌표를 $(t, t+2)$라 하자.\n$$\\overline{AP}^2+\\overline{BP}^2=(t-1)^2+(t+2-3)^2+(t-3)^2+(t+2-(-1))^2$$\n$$=2(t-1)^2+(t-3)^2+(t+3)^2=4t^2-4t+20=4\\left(t-\\dfrac{1}{2}\\right)^2+19$$\n따라서 $\\overline{AP}^2+\\overline{BP}^2$의 최솟값은 $19$이다.\n정답은 ①이다.",
    "questionPlan": {
      "reason": "직선 위 점에 대한 거리 제곱합의 최솟값을 이차식 완전제곱으로 구하는 순수 해석기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "매개변수 대입과 완전제곱식 변형만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점 $P$의 $x$좌표 대신 $\\overline{AP}^2+\\overline{BP}^2$의 최솟값 자체를 구하도록 목표를 전환했다.",
    "primaryMethod": "$P(t,t+2)$를 대입해 $4t^2-4t+20$을 얻는다.",
    "decisiveStep": "완전제곱식 $4\\left(t-\\dfrac{1}{2}\\right)^2+19$에서 최솟값 $19$를 구한다.",
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMA"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-054",
    "problemTypeKey": "PT_COORD_DISTANCE",
    "templateKey": "TPL_COORD_DISTANCE_DIRECT"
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
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-CIRCLE_EQUATION",
    "conceptClusterKey": "H15-SA-11-CIRCLE_EQUATION",
    "category": "원의 방정식",
    "tags": [
      "객관식",
      "원의 방정식",
      "축에 접하는 원"
    ],
    "content": "중심이 $C(2,-3)$이고 $y$축에 접하는 원의 방정식은? (단, 점 $C$는 원의 중심이다.) (3.7점)",
    "choices": [
      "$(x+2)^2+(y-3)^2=4$",
      "$(x-2)^2+(y+3)^2=9$",
      "$(x-2)^2+(y+3)^2=4$",
      "$(x-2)^2+(y-3)^2=4$",
      "$(x+2)^2+(y+3)^2=9$"
    ],
    "answer": "③",
    "solution": "원의 중심이 $C(2,-3)$이고 $y$축에 접하므로 반지름의 길이는 중심의 $x$좌표의 절댓값인 $r=|2|=2$이다.\n따라서 구하는 원의 방정식은 $(x-2)^2+(y+3)^2=2^2$, 즉 $(x-2)^2+(y+3)^2=4$이다.\n정답은 ③이다.",
    "questionPlan": {
      "mode": "EXEMPT",
      "reason": "원의 중심과 접하는 축 모두 발문에 제시되어 있다."
    },
    "solutionPlan": {
      "reason": "중심 좌표와 y축 접선 조건에서 반지름 r=2를 읽어 표준형 방정식을 세우는 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중심 부호를 바꾸고 $y$축에 접하는 원의 반지름 판정을 결합했다.",
    "primaryMethod": "중심 $(2,-3)$이 $y$축에 접할 때 반지름 $r=|2|=2$임을 확인한다.",
    "decisiveStep": "표준형 $(x-2)^2+(y+3)^2=4$를 세운다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-066",
    "problemTypeKey": "PT_CIRCLE_EQUATION",
    "templateKey": "TM_CIRCLE_CENTER_RADIUS"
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
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-LINE_EQUATION",
    "conceptClusterKey": "H15-SA-10-LINE_EQUATION",
    "category": "직선의 방정식",
    "tags": [
      "객관식",
      "직선의 방정식",
      "평행",
      "절편"
    ],
    "content": "두 점 $(-1,5)$, $(2,-4)$를 지나는 직선 $l$에 대한 설명으로 &lt;보기&gt;에서 옳은 것만을 있는 대로 고른 것은? (3.8점)<br>&lt;보기&gt;<br>ㄱ. $y$절편은 $2$이다.<br>ㄴ. 직선 $3x+y-5=0$과 평행하다.<br>ㄷ. 점 $(1,1)$을 지난다.",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "③",
    "solution": "두 점 $(-1,5)$, $(2,-4)$를 지나는 직선 $l$의 기울기는 $\\dfrac{-4-5}{2-(-1)}=-3$이다.\n따라서 직선 $l$의 방정식은 $y-5=-3(x+1)$, 즉 $y=-3x+2$이다.\nㄱ. $y$절편은 $2$이므로 참이다.\nㄴ. 직선 $3x+y-5=0$, 즉 $y=-3x+5$와 기울기가 $-3$으로 같고 $y$절편이 다르므로 평행하다. (참)\nㄷ. $x=1$을 대입하면 $y=-3(1)+2=-1\\neq 1$이므로 거짓이다.\n따라서 옳은 것은 ㄱ, ㄴ이다.\n정답은 ③이다.",
    "questionPlan": {
      "reason": "두 점을 지나는 직선의 방정식을 구해 절편, 평행, 통과점을 판별하는 순수 해석기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "기울기와 직선 방정식 계산 후 보기 대입 판별만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수 기울기 직선과 일반형 평행 직선 판정을 결합해 ㄱ, ㄴ이 참이 되게 구성했다.",
    "primaryMethod": "두 점으로 직선 $l: y=-3x+2$를 구한다.",
    "decisiveStep": "ㄱ($y$절편 $2$)과 ㄴ($y=-3x+5$와 평행)이 참임을 확인한다.",
    "crossConceptKeys": [
      "CC_LINE_PARALLEL"
    ],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-060",
    "problemTypeKey": "PT_LINE_EQUATION",
    "templateKey": "TPL_LINE_TWO_POINTS"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-DISTANCE_ANGLE",
    "conceptClusterKey": "H15-SA-10-DISTANCE_ANGLE",
    "category": "점과 직선 사이의 거리",
    "tags": [
      "객관식",
      "직선",
      "수직",
      "점과 직선 사이의 거리"
    ],
    "content": "두 점 $(1,2)$, $(-3,a)$를 지나는 직선 $l$이 직선 $x+2y-3=0$과 서로 수직일 때, 직선 $l$과 점 $(2,-1)$ 사이의 거리는? (3.7점)",
    "choices": [
      "$\\dfrac{\\sqrt{5}}{5}$",
      "$\\dfrac{2\\sqrt{5}}{5}$",
      "$\\dfrac{3\\sqrt{5}}{5}$",
      "$\\dfrac{4\\sqrt{5}}{5}$",
      "$\\sqrt{5}$"
    ],
    "answer": "⑤",
    "solution": "직선 $x+2y-3=0$의 기울기가 $-\\dfrac{1}{2}$이므로 이에 수직인 직선 $l$의 기울기는 $2$이다.\n직선 $l$이 두 점 $(1,2)$, $(-3,a)$를 지나므로 $\\dfrac{a-2}{-3-1}=2$에서 $a=-6$이고, 직선 $l$의 방정식은 $y-2=2(x-1)$, 즉 $2x-y=0$이다.\n따라서 직선 $2x-y=0$과 점 $(2,-1)$ 사이의 거리는\n$$\\dfrac{|2\\cdot 2-(-1)|}{\\sqrt{2^2+(-1)^2}}=\\dfrac{5}{\\sqrt{5}}=\\sqrt{5}$$\n정답은 ⑤이다.",
    "questionPlan": {
      "reason": "수직 조건으로 직선 l을 결정한 뒤 정점과의 거리를 구하는 순수 해석기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "기울기 수직 조건과 점-직선 거리 공식만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선과 점을 새롭게 설정하여 수직 조건과 거리 공식을 연쇄 적용하게 했다.",
    "primaryMethod": "수직 기울기 $2$로 직선 $l: 2x-y=0$을 구한다.",
    "decisiveStep": "점 $(2,-1)$과의 거리 $\\dfrac{5}{\\sqrt{5}}=\\sqrt{5}$를 계산한다.",
    "crossConceptKeys": [
      "CC_LINE_PERPENDICULAR"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-064",
    "problemTypeKey": "PT_POINT_LINE_DISTANCE",
    "templateKey": "TPL_POINT_LINE_DISTANCE_DIRECT"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 3.7,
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
    "category": "두 직선의 평행과 수직",
    "tags": [
      "객관식",
      "직선",
      "평행",
      "수직"
    ],
    "content": "두 직선 $l:ax+by+c=0$, $l':a'x+b'y+c'=0$ ($abc\\neq 0, a'b'c'\\neq 0$)에 대하여 &lt;보기&gt;에서 옳은 것만을 있는 대로 고른 것은? (3.7점)<br>&lt;보기&gt;<br>ㄱ. $\\dfrac{a}{a'}=\\dfrac{b}{b'}\\neq\\dfrac{c}{c'}$이면 두 직선 $l$과 $l'$은 서로 평행하다.<br>ㄴ. $aa'+bb'=0$이면 두 직선 $l$과 $l'$은 서로 수직이다.<br>ㄷ. $ab'=a'b$이면 두 직선 $l$과 $l'$은 항상 만나지 않는다.",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "③",
    "solution": "ㄱ. $\\dfrac{a}{a'}=\\dfrac{b}{b'}\\neq\\dfrac{c}{c'}$는 일반형 두 직선이 평행할 필요충분조건이므로 참이다.\nㄴ. 두 직선의 기울기의 곱이 $\\left(-\\dfrac{a}{b}\\right)\\left(-\\dfrac{a'}{b'}\\right)=\\dfrac{aa'}{bb'}=-1 \\iff aa'+bb'=0$이므로 참이다.\nㄷ. $ab'=a'b$는 $\\dfrac{a}{a'}=\\dfrac{b}{b'}$를 뜻하며, 이때 $\\dfrac{c}{c'}$까지 같으면 두 직선이 일치하여 무수히 많은 점에서 만나므로 항상 만나지 않는 것은 아니다. (거짓)\n따라서 옳은 것은 ㄱ, ㄴ이다.\n정답은 ③이다.",
    "questionPlan": {
      "reason": "일반형 두 직선의 평행, 일치, 수직 조건 명제의 참·거짓을 판별하는 순수 개념 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "일반형 계수 비 판정만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 계수 같음 조건에서 분수 비 조건과 일치 반례($ab'=a'b$)를 판별하도록 전환했다.",
    "primaryMethod": "평행 조건($\\dfrac{a}{a'}=\\dfrac{b}{b'}\\neq\\dfrac{c}{c'}$)과 수직 조건($aa'+bb'=0$)을 확인한다.",
    "decisiveStep": "ㄷ은 일치하는 경우를 포함하므로 거짓임을 반례로 판정한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-307",
    "problemTypeKey": "PT_LINE_RELATION",
    "templateKey": "TPL_RELATION_PARALLEL_PERP_COMBINED"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 3.8,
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
      "직선의 방정식",
      "일차함수 활용"
    ],
    "content": "일정한 압력에서 온도가 $10\\,^\\circ\\mathrm{C}$일 때 부피가 $40\\,\\mathrm{L}$이고, 온도가 $25\\,^\\circ\\mathrm{C}$일 때 부피가 $46\\,\\mathrm{L}$인 어떤 기체가 있다. 이 기체의 온도가 $x\\,^\\circ\\mathrm{C}$일 때 부피를 $y\\,\\mathrm{L}$라 하고 $x$와 $y$ 사이의 관계를 직선으로 나타낼 때, 부피가 $52\\,\\mathrm{L}$가 되는 기체의 온도는 몇 $^\\circ\\mathrm{C}$인가? (3.8점)",
    "choices": [
      "$35$",
      "$40$",
      "$45$",
      "$50$",
      "$55$"
    ],
    "answer": "②",
    "solution": "직선이 두 점 $(10,40)$, $(25,46)$을 지나므로 기울기는 $\\dfrac{46-40}{25-10}=\\dfrac{6}{15}=\\dfrac{2}{5}$이다.\n따라서 직선의 방정식은 $y-40=\\dfrac{2}{5}(x-10)$이다.\n부피 $y=52$일 때의 온도 $x$를 구하면\n$$52-40=\\dfrac{2}{5}(x-10) \\implies 12=\\dfrac{2}{5}(x-10) \\implies x-10=30 \\implies x=40$$\n따라서 구하는 온도는 $40\\,^\\circ\\mathrm{C}$이다.\n정답은 ②이다.",
    "questionPlan": {
      "mode": "EXEMPT",
      "reason": "두 온도에서의 부피와 일차 관계 모두 발문에 제시되어 있다."
    },
    "solutionPlan": {
      "reason": "두 점으로 일차함수 직선을 세운 뒤 y=52일 때의 x를 역산하는 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "온도에서 부피를 구하는 순방향에서 부피 $52\\,\\mathrm{L}$일 때의 온도를 역산하게 했다.",
    "primaryMethod": "두 점 $(10,40), (25,46)$으로 직선 $y-40=\\dfrac{2}{5}(x-10)$을 세운다.",
    "decisiveStep": "$y=52$를 대입해 $x=40$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-060",
    "problemTypeKey": "PT_LINE_EQUATION",
    "templateKey": "TPL_LINE_TWO_POINTS"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-CIRCLE_EQUATION",
    "conceptClusterKey": "H15-SA-11-CIRCLE_EQUATION",
    "category": "원의 방정식",
    "tags": [
      "객관식",
      "세 점을 지나는 원",
      "원의 넓이"
    ],
    "content": "세 점 $O(0,0)$, $A(2,4)$, $B(4,0)$을 지나는 원의 넓이는? (단, $O$는 원점이다.) (4.0점)",
    "choices": [
      "$\\dfrac{17}{4}\\pi$",
      "$\\dfrac{21}{4}\\pi$",
      "$6\\pi$",
      "$\\dfrac{25}{4}\\pi$",
      "$\\dfrac{29}{4}\\pi$"
    ],
    "answer": "④",
    "solution": "원의 방정식을 $x^2+y^2+Ax+By+C=0$이라 하자.\n원점 $O(0,0)$을 지나므로 $C=0$이다.\n$B(4,0)$을 대입하면 $16+4A=0 \\implies A=-4$이다.\n$A(2,4)$를 대입하면 $4+16-4(2)+4B=0 \\implies 12+4B=0 \\implies B=-3$이다.\n따라서 원의 방정식은 $x^2+y^2-4x-3y=0$, 즉 $(x-2)^2+\\left(y-\\dfrac{3}{2}\\right)^2=\\dfrac{25}{4}$이다.\n그러므로 원의 넓이는 $\\dfrac{25}{4}\\pi$이다.\n정답은 ④이다.",
    "questionPlan": {
      "reason": "세 점을 지나는 원의 일반형 계수를 구해 넓이를 계산하는 순수 해석기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "세 점 대입과 표준형 변환만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원 둘레 대신 원의 넓이를 구하도록 하고 세 점 좌표를 새로 설정했다.",
    "primaryMethod": "$x^2+y^2+Ax+By=0$에 $(4,0)$과 $(2,4)$를 대입해 $A=-4, B=-3$을 구한다.",
    "decisiveStep": "표준형에서 $r^2=\\dfrac{25}{4}$를 얻어 넓이 $\\dfrac{25}{4}\\pi$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-067",
    "problemTypeKey": "PT_CIRCLE_EQUATION",
    "templateKey": "TM_CIRCLE_EXISTENCE_CONDITION"
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.1,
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
      "원의 접선",
      "빈칸 추론",
      "근과 계수의 관계"
    ],
    "content": "다음은 점 $(2,5)$에서 원 $x^2+y^2=9$에 그은 두 접선의 기울기를 각각 $m_1, m_2$라 할 때, $m_1+m_2$의 값을 구하는 과정이다. 빈칸에 알맞은 수를 각각 $A, B, C$라 할 때, $A+B+C$의 값은? (4.1점)<br>&lt;보기&gt;<br>점 $(2,5)$에서 원 $x^2+y^2=9$에 그은 접선의 기울기를 $m$이라 하면 접선의 방정식은<br>$y=m(x-2)+\\boxed{A}$<br>접선의 방정식을 원의 방정식에 대입하여 정리하면<br>$(m^2+1)x^2+2m(5-2m)x+(2m-5)^2-9=0$<br>$x$에 대한 이차방정식의 판별식 $D$에서 $\\dfrac{D}{4}=0$, 즉<br>$\\boxed{B}m^2+20m-16=0$<br>$m$에 대한 이차방정식의 두 근이 $m_1, m_2$이므로 근과 계수의 관계에 따라 $m_1+m_2=\\boxed{C}$이다.",
    "choices": [
      "$6$",
      "$8$",
      "$10$",
      "$12$",
      "$14$"
    ],
    "answer": "①",
    "solution": "점 $(2,5)$를 지나고 기울기가 $m$인 직선의 방정식은 $y=m(x-2)+5$이므로 $A=5$이다.\n이차방정식 $(m^2+1)x^2+2m(5-2m)x+(2m-5)^2-9=0$에서 $\\dfrac{D}{4}=0$을 정리하면\n$$m^2(5-2m)^2-(m^2+1)(4m^2-20m+16)=0$$\n$$5m^2+20m-16=0$$\n따라서 $B=5$이다.\n근과 계수의 관계에 의하여 $m_1+m_2=-\\dfrac{20}{5}=-4$이므로 $C=-4$이다.\n그러므로 $A+B+C=5+5+(-4)=6$이다.\n정답은 ①이다.",
    "questionPlan": {
      "reason": "원 밖의 점에서 그은 접선의 기울기 합을 구하는 빈칸 추론 순수 해석기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "판별식 정리와 근과 계수의 관계 적용만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기울기의 곱 $m_1m_2$ 대신 기울기의 합 $m_1+m_2$를 구하는 빈칸으로 전환했다.",
    "primaryMethod": "점 $(2,5)$를 지나는 직선 $y=m(x-2)+5$에서 $A=5$, 판별식에서 $B=5$를 구한다.",
    "decisiveStep": "근과 계수의 관계로 $C=-4$를 구해 $A+B+C=6$을 계산한다.",
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_VIETA_RELATIONS"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-071",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_GIVEN_SLOPE"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.1,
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
      "내분점",
      "수직인 직선"
    ],
    "content": "세 점 $A(-3,4)$, $B(3,1)$, $C(5,5)$에 대하여 선분 $AB$를 $2:1$로 내분하는 점 $P$를 지나고, 두 점 $B, C$를 지나는 직선에 수직인 직선의 방정식이 $ax+by-5=0$일 때, 상수 $a, b$에 대하여 $a+b$의 값은? (4.1점)",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "④",
    "solution": "선분 $AB$를 $2:1$로 내분하는 점 $P$의 좌표는\n$$P\\left(\\dfrac{2\\cdot 3+1\\cdot(-3)}{2+1},\\;\\dfrac{2\\cdot 1+1\\cdot 4}{2+1}\\right)=P(1,2)$$\n두 점 $B(3,1)$, $C(5,5)$를 지나는 직선 $BC$의 기울기는 $\\dfrac{5-1}{5-3}=2$이므로 이에 수직인 직선의 기울기는 $-\\dfrac{1}{2}$이다.\n점 $P(1,2)$를 지나고 기울기가 $-\\dfrac{1}{2}$인 직선의 방정식은\n$$y-2=-\\dfrac{1}{2}(x-1) \\implies 2y-4=-x+1 \\implies x+2y-5=0$$\n따라서 $a=1$, $b=2$이므로 $a+b=3$이다.\n정답은 ④이다.",
    "questionPlan": {
      "reason": "내분점을 지나고 다른 두 점을 잇는 직선에 수직인 직선의 방정식 계수를 구하는 순수 해석기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "내분점 공식과 수직 기울기 직선 방정식 정리만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "내분 비율을 $2:1$로 바꾸고 세 점 좌표를 새롭게 설정했다.",
    "primaryMethod": "내분점 $P(1,2)$와 직선 $BC$의 수직 기울기 $-\\dfrac{1}{2}$을 구한다.",
    "decisiveStep": "직선 $x+2y-5=0$에서 $a+b=3$을 계산한다.",
    "crossConceptKeys": [
      "CC_INTERNAL_DIVISION",
      "CC_LINE_PERPENDICULAR"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-062",
    "problemTypeKey": "PT_LINE_RELATION",
    "templateKey": "TPL_RELATION_PERPENDICULAR_PARAMETER"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-CIRCLE_EQUATION",
    "conceptClusterKey": "H15-SA-11-CIRCLE_EQUATION",
    "category": "원의 방정식",
    "tags": [
      "객관식",
      "무게중심",
      "자취",
      "원의 넓이"
    ],
    "content": "두 점 $A(2,-1)$, $B(4,5)$와 원 $(x-3)^2+(y+1)^2=9$ 위의 점 $P$를 꼭짓점으로 하는 삼각형 $ABP$의 무게중심 $G$가 그리는 자취가 놓이는 원의 넓이는? (4.3점)",
    "choices": [
      "$\\dfrac{\\pi}{9}$",
      "$\\dfrac{\\pi}{3}$",
      "$\\dfrac{2\\pi}{3}$",
      "$\\pi$",
      "$3\\pi$"
    ],
    "answer": "④",
    "solution": "점 $P$의 좌표를 $(x_1,y_1)$, 무게중심 $G$의 좌표를 $(x,y)$라 하면\n$$x=\\dfrac{2+4+x_1}{3},\\quad y=\\dfrac{-1+5+y_1}{3}$$\n이므로 $x_1=3x-6$, $y_1=3y-4$이다.\n점 $P(x_1,y_1)$이 원 $(x-3)^2+(y+1)^2=9$ 위의 점이므로 대입하면\n$$(3x-6-3)^2+(3y-4+1)^2=9 \\implies (3x-9)^2+(3y-3)^2=9$$\n양변을 $9$로 나누면 $(x-3)^2+(y-1)^2=1$이다.\n세 점 $A,B,P$가 한 직선 위에 놓이는 두 경우를 제외하면 무게중심 $G$의 자취는 이 원에서 두 점을 뺀 것이다. 따라서 자취가 놓이는 원은 반지름의 길이가 $1$인 원이므로 넓이는 $\\pi$이다.\n정답은 ④이다.",
    "questionPlan": {
      "reason": "원 위의 점으로 만든 삼각형 무게중심의 자취 방정식으로부터 도형의 넓이를 구하는 순수 해석기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "무게중심 자취 치환과 원의 넓이 계산만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "자취 방정식 선택 대신 무게중심 $G$가 나타내는 도형의 넓이를 구하게 했다.",
    "primaryMethod": "$x_1=3x-6, y_1=3y-4$를 원의 방정식에 대입해 자취 $(x-3)^2+(y-1)^2=1$을 구한다.",
    "decisiveStep": "반지름 $1$인 원의 넓이 $\\pi$를 구한다.",
    "crossConceptKeys": [
      "CC_LOCUS"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-066",
    "problemTypeKey": "PT_CIRCLE_EQUATION",
    "templateKey": "TM_CIRCLE_CENTER_RADIUS"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.2,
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
    "category": "고차방정식의 풀이",
    "tags": [
      "객관식",
      "삼차방정식",
      "켤레근",
      "근과 계수의 관계"
    ],
    "content": "삼차방정식 $x^3+ax^2+bx-10=0$의 한 허근이 $1+2i$일 때, 실수 $a, b$와 나머지 한 실근 $\\alpha$에 대하여 $a+b+\\alpha$의 값은? (4.2점)",
    "choices": [
      "$5$",
      "$7$",
      "$9$",
      "$11$",
      "$13$"
    ],
    "answer": "②",
    "solution": "삼차방정식의 계수가 모두 실수이므로 한 허근이 $1+2i$이면 켤레복소수 $1-2i$도 근이다.\n세 근이 $1+2i$, $1-2i$, $\\alpha$이므로 삼차방정식의 근과 계수의 관계에 의하여 세 근의 곱은\n$$(1+2i)(1-2i)\\alpha=5\\alpha=10 \\implies \\alpha=2$$\n또한 $(x-(1+2i))(x-(1-2i))=x^2-2x+5$이므로\n$$x^3+ax^2+bx-10=(x^2-2x+5)(x-2)=x^3-4x^2+9x-10$$\n따라서 $a=-4$, $b=9$이므로 $a+b+\\alpha=-4+9+2=7$이다.\n정답은 ②이다.",
    "questionPlan": {
      "reason": "실계수 삼차방정식의 켤레근 성질과 근과 계수의 관계를 결합한 순수 대수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "켤레근 설정과 세 근의 곱 및 다항식 전개만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수항 $-10$을 먼저 제시하고 일차항 계수 $b$와 실근 $\\alpha$를 함께 구하게 했다.",
    "primaryMethod": "켤레근 $1-2i$와 세 근의 곱 $5\\alpha=10$에서 $\\alpha=2$를 구한다.",
    "decisiveStep": "$(x^2-2x+5)(x-2)$를 전개해 $a=-4, b=9$를 얻고 $a+b+\\alpha=7$을 계산한다.",
    "crossConceptKeys": [
      "CC_VIETA_RELATIONS"
    ],
    "conditionKeys": [
      "COND_REAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-032",
    "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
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
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-TRIANGLE_CENTROID_AREA",
    "conceptClusterKey": "H15-SA-09-TRIANGLE_CENTROID_AREA",
    "category": "평면좌표",
    "tags": [
      "객관식",
      "삼각형의 넓이",
      "내분점",
      "좌표"
    ],
    "content": "세 점 $O(0,0)$, $A(3,6)$, $B(9,0)$을 꼭짓점으로 하는 $\\triangle OAB$의 내부의 점 $P$에 대하여 $\\triangle PAB:\\triangle PAO:\\triangle POB=1:2:3$이 성립한다. 선분 $AP$의 연장선이 변 $OB$와 만나는 점을 $C$라 하고 점 $P$의 좌표를 $(a,b)$라 할 때, $a+b$의 값은? (4.5점)",
    "choices": [
      "$\\dfrac{15}{2}$",
      "$8$",
      "$\\dfrac{17}{2}$",
      "$9$",
      "$\\dfrac{19}{2}$"
    ],
    "answer": "①",
    "solution": "$\\triangle PAO:\\triangle PAB=2:1$이므로 변 $OB$ 위의 점 $C$에 대하여 $\\overline{OC}:\\overline{CB}=\\triangle PAO:\\triangle PAB=2:1$이다.\n따라서 점 $C$는 선분 $OB$를 $2:1$로 내분하는 점이므로 $C(6,0)$이다.\n또한 $\\overline{AP}:\\overline{PC}=(\\triangle PAB+\\triangle PAO):\\triangle POB=(1+2):3=1:1$이므로 점 $P$는 선분 $AC$의 중점이다.\n그러므로 $P\\left(\\dfrac{3+6}{2},\\;\\dfrac{6+0}{2}\\right)=P\\left(\\dfrac{9}{2},3\\right)$이고, $a+b=\\dfrac{9}{2}+3=\\dfrac{15}{2}$이다.\n정답은 ①이다.",
    "questionPlan": {
      "mode": "EXEMPT",
      "reason": "꼭짓점 좌표, 넓이의 비와 교점의 정의 모두 발문에 제시되어 있다."
    },
    "solutionPlan": {
      "reason": "삼각형 넓이 비로부터 변 위 교점 C와 선분 AC의 내분비 AP:PC=1:1을 구하는 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "꼭짓점 좌표를 새로 배치하고 넓이 비에서 연장선 교점 $C$와 중점 $P$를 도출해 $a+b$를 구하게 했다.",
    "primaryMethod": "$\\overline{OC}:\\overline{CB}=2:1$로 $C(6,0)$을 구하고 $\\overline{AP}:\\overline{PC}=3:3=1:1$로 중점 $P$를 구한다.",
    "decisiveStep": "$P\\left(\\dfrac{9}{2},3\\right)$에서 $a+b=\\dfrac{15}{2}$를 계산한다.",
    "crossConceptKeys": [
      "CC_INTERNAL_DIVISION",
      "CC_MIDPOINT"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-057",
    "problemTypeKey": "PT_COORD_CENTROID",
    "templateKey": "TPL_CENTROID_DIRECT"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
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
      "삼각형의 넓이"
    ],
    "content": "점 $P(4,4)$에서 원 $(x-1)^2+(y-1)^2=6$에 그은 두 접선의 접점을 각각 $A, B$라 할 때, 삼각형 $PAB$의 넓이는? (4.4점)",
    "choices": [
      "$2\\sqrt{2}$",
      "$3\\sqrt{2}$",
      "$4\\sqrt{2}$",
      "$5\\sqrt{2}$",
      "$6\\sqrt{2}$"
    ],
    "answer": "③",
    "solution": "원의 중심을 $C(1,1)$이라 하면 반지름의 길이는 $r=\\sqrt{6}$이고 $\\overline{CP}=\\sqrt{(4-1)^2+(4-1)^2}=3\\sqrt{2}$이다.\n직각삼각형 $CAP$에서 $\\overline{PA}=\\sqrt{\\overline{CP}^2-r^2}=\\sqrt{18-6}=2\\sqrt{3}$이다.\n선분 $AB$와 선분 $CP$의 교점을 $H$라 하면 $\\overline{AB}\\perp\\overline{CP}$이고 $H$는 선분 $AB$의 중점이므로 $\\triangle CAP$의 넓이에서\n$$\\dfrac{1}{2}\\cdot\\overline{CP}\\cdot\\overline{AH}=\\dfrac{1}{2}\\cdot\\overline{CA}\\cdot\\overline{PA} \\implies \\overline{AH}=\\dfrac{\\sqrt{6}\\cdot 2\\sqrt{3}}{3\\sqrt{2}}=2$$\n따라서 $\\overline{AB}=4$이고, 직각삼각형 $PAH$에서 $\\overline{PH}=\\sqrt{\\overline{PA}^2-\\overline{AH}^2}=\\sqrt{12-4}=2\\sqrt{2}$이다.\n그러므로 $\\triangle PAB$의 넓이는 $\\dfrac{1}{2}\\cdot\\overline{AB}\\cdot\\overline{PH}=\\dfrac{1}{2}\\cdot 4\\cdot 2\\sqrt{2}=4\\sqrt{2}$이다.\n정답은 ③이다.",
    "questionPlan": {
      "reason": "원 밖의 점에서 그은 두 접점과 이루는 삼각형 PAB의 넓이를 직각삼각형 닮음으로 구하는 순수 해석기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "중심-점 거리, 접선 길이, 닮음 높이 계산만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중심과 외부 점, 반지름을 새로 구성해 소공식과 피타고라스 정리로 $\\triangle PAB$ 넓이를 구하게 했다.",
    "primaryMethod": "$\\overline{CP}=3\\sqrt{2}$, $\\overline{PA}=2\\sqrt{3}$을 구한 뒤 직각삼각형 소공식으로 $\\overline{AH}=2$를 얻는다.",
    "decisiveStep": "$\\overline{PH}=2\\sqrt{2}$를 구해 $\\triangle PAB=\\dfrac{1}{2}\\cdot 4\\cdot 2\\sqrt{2}=4\\sqrt{2}$를 계산한다.",
    "crossConceptKeys": [
      "CC_PYTHAGOREAN",
      "CC_TRIANGLE_AREA"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-070",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_AT_POINT"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "주관식 1",
    "displayNo": "주관식 1",
    "sourceOrdinal": 19,
    "points": 4.0,
    "questionType": "단답형",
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
      "단답형",
      "이차함수",
      "이차부등식",
      "항상 성립"
    ],
    "content": "함수 $y=mx^2+5$의 그래프가 함수 $y=-2x^2+2(m+2)x$의 그래프보다 항상 위쪽에 있을 때, 실수 $m$의 값의 범위를 구하시오. (4점)",
    "choices": [],
    "answer": "$-2\\le m<3$",
    "solution": "모든 실수 $x$에 대하여 $mx^2+5>-2x^2+2(m+2)x$, 즉 $(m+2)x^2-2(m+2)x+5>0$이 항상 성립해야 한다.\n① $m+2=0$, 즉 $m=-2$일 때: $5>0$이 되어 모든 실수 $x$에 대하여 성립한다.\n② $m+2\\neq 0$일 때: $m+2>0$이고 판별식 $D<0$이어야 하므로\n$$\\dfrac{D}{4}=(m+2)^2-5(m+2)=(m+2)(m-3)<0 \\implies -2<m<3$$\n①, ②에서 구하는 실수 $m$의 값의 범위는 $-2\\le m<3$이다.",
    "questionPlan": {
      "reason": "두 함수의 대소 부등식이 항상 성립할 조건을 최고차항 0 경계 포함해 푸는 순수 대수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "m=-2 경계 확인과 판별식 부등식 풀이만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 함수 계수를 새로 설정해 $m=-2$ 경계 포함 여부를 판별하게 했다.",
    "primaryMethod": "$(m+2)x^2-2(m+2)x+5>0$에서 $m=-2$와 $m>-2, D/4<0$을 나누어 푼다.",
    "decisiveStep": "두 결과를 합쳐 $-2\\le m<3$을 구한다.",
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_REAL_NUMBER"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-047",
    "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
    "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "주관식 2",
    "displayNo": "주관식 2",
    "sourceOrdinal": 20,
    "points": 4.0,
    "questionType": "단답형",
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
      "단답형",
      "내분점",
      "외분점",
      "선분의 비"
    ],
    "content": "두 점 $A(a,-1)$, $B(2,b)$에 대하여 직선 $AB$ 위의 점 $C(8,4)$가 $2\\overline{AB}=3\\overline{BC}$ ($a<2$)를 만족시킬 때, $b-a$의 값을 구하시오. (4점)",
    "choices": [],
    "answer": "$9$",
    "solution": "$a<2<8$이므로 점 $B(2,b)$는 선분 $AC$ 위에 있다.\n$2\\overline{AB}=3\\overline{BC}$에서 $\\overline{AB}:\\overline{BC}=3:2$이므로 점 $B(2,b)$는 선분 $AC$를 $3:2$로 내분하는 점이다.\n$$2=\\dfrac{3\\cdot 8+2\\cdot a}{3+2} \\implies 10=24+2a \\implies a=-7$$\n$$b=\\dfrac{3\\cdot 4+2\\cdot(-1)}{3+2}=\\dfrac{10}{5}=2$$\n따라서 $b-a=2-(-7)=9$이다.",
    "questionPlan": {
      "reason": "직선 위 세 점의 길이 비 관계로부터 내분점 공식을 적용해 미지 좌표를 구하는 순수 해석기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "선분 내분비 판정과 내분점 공식 대입만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x$좌표 대소 $a<2<8$로 내분 위치를 먼저 판별하고 $C(8,4)$로 정수 좌표를 얻게 했다.",
    "primaryMethod": "$a<2<8$에서 $B$가 $AC$를 $3:2$로 내분하는 점임을 파악한다.",
    "decisiveStep": "내분점 공식으로 $a=-7, b=2$를 구해 $b-a=9$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-056",
    "problemTypeKey": "PT_COORD_SECTION",
    "templateKey": "TPL_SECTION_EXTERNAL"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "주관식 3",
    "displayNo": "주관식 3",
    "sourceOrdinal": 21,
    "points": 7.0,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-SYSTEM_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-SYSTEM_INEQUALITY",
    "category": "여러 가지 부등식",
    "tags": [
      "서술형",
      "절댓값",
      "이차부등식",
      "연립부등식",
      "정수해"
    ],
    "content": "연립부등식 $\\begin{cases}2|x-2|\\le\\sqrt{x^2+4x+4}+2\\\\x^2-8x+12\\le 0\\\\|x-a|<3\\end{cases}$을 만족시키는 정수 $x$가 $3$개가 되도록 하는 실수 $a$의 값의 범위를 구하는 풀이과정과 답을 자세히 서술하시오. (7점)",
    "choices": [],
    "answer": "$1<a\\le 2$ 또는 $6\\le a<7$",
    "solution": "첫 번째 부등식 $2|x-2|\\le |x+2|+2$를 구간을 나누어 풀면\n① $x<-2$일 때: $-2(x-2)\\le -(x+2)+2 \\implies x\\ge 4$ (해 없음)\n② $-2\\le x<2$일 때: $-2(x-2)\\le x+4 \\implies 3x\\ge 0 \\implies 0\\le x<2$\n③ $x\\ge 2$일 때: $2(x-2)\\le x+4 \\implies 2\\le x\\le 8$\n따라서 첫 번째 부등식의 해는 $0\\le x\\le 8$이다.\n두 번째 부등식 $(x-2)(x-6)\\le 0$의 해는 $2\\le x\\le 6$이므로 첫째·둘째 부등식의 공통범위는 $2\\le x\\le 6$이다.\n세 번째 부등식 $|x-a|<3$의 해는 $a-3<x<a+3$이다.\n$2\\le x\\le 6$ 안의 정수 $2,3,4,5,6$ 중 정확히 $3$개가 $a-3<x<a+3$에 포함되려면\n① $x=2,3,4$만 포함될 때: $a-3<2$이고 $4<a+3\\le 5 \\implies 1<a\\le 2$\n② $x=4,5,6$만 포함될 때: $3\\le a-3<4$이고 $a+3>6 \\implies 6\\le a<7$\n따라서 구하는 실수 $a$의 값의 범위는 $1<a\\le 2$ 또는 $6\\le a<7$이다.",
    "questionPlan": {
      "reason": "근호-절댓값, 이차부등식, 매개변수 절댓값 부등식의 3중 연립에서 정수해 3개 조건을 푸는 순수 대수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "각 부등식 풀이 후 두 경우의 경계 등호 판정만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 부등식의 계수와 구간 폭을 새로 설계해 두 경계 구간 $1<a\\le 2$, $6\\le a<7$을 도출하게 했다.",
    "primaryMethod": "앞의 두 부등식의 공통해 $2\\le x\\le 6$을 구한 뒤 $(a-3,a+3)$에 $2,3,4$ 또는 $4,5,6$이 포함될 조건을 세운다.",
    "decisiveStep": "양쪽 끝점의 등호 포함 여부를 판정해 $1<a\\le 2$ 또는 $6\\le a<7$을 구한다.",
    "crossConceptKeys": [
      "CC_QUADRATIC_INEQUALITY"
    ],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-046",
    "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
    "templateKey": "TPL_H1_LINEAR_INEQUALITY_PARAMETER_INTEGER"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "주관식 4",
    "displayNo": "주관식 4",
    "sourceOrdinal": 22,
    "points": 7.0,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-TRIANGLE_CENTROID_AREA",
    "conceptClusterKey": "H15-SA-09-TRIANGLE_CENTROID_AREA",
    "category": "평면좌표",
    "tags": [
      "서술형",
      "삼각형의 넓이",
      "점과 직선 사이의 거리",
      "수선의 발"
    ],
    "content": "세 점 $O(0,0)$, $A(-3,4)$, $B(3,7)$을 꼭짓점으로 하는 삼각형 $OAB$가 있다. 점 $O$에서 선분 $AB$에 내린 수선의 발을 $H$라 할 때, 삼각형 $OAH$의 넓이를 구하는 풀이과정과 답을 자세히 서술하시오. (7점)",
    "choices": [],
    "answer": "$\\dfrac{11}{5}$",
    "solution": "두 점 $A(-3,4)$, $B(3,7)$을 지나는 직선 $AB$의 기울기는 $\\dfrac{7-4}{3-(-3)}=\\dfrac{1}{2}$이므로 직선 $AB$의 방정식은\n$$y-4=\\dfrac{1}{2}(x+3) \\implies x-2y+11=0$$\n원점 $O(0,0)$에서 직선 $AB$까지의 거리 $\\overline{OH}$는\n$$\\overline{OH}=\\dfrac{|11|}{\\sqrt{1^2+(-2)^2}}=\\dfrac{11}{\\sqrt{5}}$$\n한편 $\\overline{OA}=\\sqrt{(-3)^2+4^2}=5$이므로 직각삼각형 $OHA$에서 피타고라스 정리에 의하여\n$$\\overline{AH}=\\sqrt{\\overline{OA}^2-\\overline{OH}^2}=\\sqrt{25-\\dfrac{121}{5}}=\\sqrt{\\dfrac{4}{5}}=\\dfrac{2}{\\sqrt{5}}$$\n따라서 삼각형 $OAH$의 넓이는\n$$\\dfrac{1}{2}\\cdot\\overline{AH}\\cdot\\overline{OH}=\\dfrac{1}{2}\\cdot\\dfrac{2}{\\sqrt{5}}\\cdot\\dfrac{11}{\\sqrt{5}}=\\dfrac{11}{5}$$",
    "questionPlan": {
      "mode": "EXEMPT",
      "reason": "세 꼭짓점과 수선의 발의 정의 모두 발문에 제시되어 있다."
    },
    "solutionPlan": {
      "reason": "직선 AB의 방정식, 원점 거리 OH, 피타고라스 정리로 AH를 구해 넓이를 계산하는 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 점의 좌표를 새롭게 배치해 직각삼각형 $OHA$의 넓이가 유리수 $\\dfrac{11}{5}$가 되도록 구성했다.",
    "primaryMethod": "직선 $AB: x-2y+11=0$과 원점 사이의 거리 $\\overline{OH}=\\dfrac{11}{\\sqrt{5}}$를 구한다.",
    "decisiveStep": "$\\overline{AH}=\\dfrac{2}{\\sqrt{5}}$를 구해 $\\triangle OAH=\\dfrac{1}{2}\\cdot\\overline{AH}\\cdot\\overline{OH}=\\dfrac{11}{5}$를 계산한다.",
    "crossConceptKeys": [
      "CC_POINT_LINE_DISTANCE",
      "CC_PYTHAGOREAN",
      "CC_TRIANGLE_AREA"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-058",
    "problemTypeKey": "PT_COORD_CENTROID",
    "templateKey": "TPL_CENTROID_APPLICATION"
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "주관식 5",
    "displayNo": "주관식 5",
    "sourceOrdinal": 23,
    "points": 7.0,
    "questionType": "서술형",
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
      "서술형",
      "원",
      "직선",
      "교점"
    ],
    "content": "원 $x^2+y^2-8=0$과 직선 $y=x+k$가 서로 다른 두 점에서 만나도록 하는 실수 $k$의 값의 범위를 구하는 과정을 자세히 서술하시오. (7점)",
    "choices": [],
    "answer": "$-4<k<4$",
    "solution": "원의 방정식 $x^2+y^2=8$에서 중심은 $(0,0)$이고 반지름의 길이는 $r=2\\sqrt{2}$이다.\n중심 $(0,0)$과 직선 $x-y+k=0$ 사이의 거리 $d$는\n$$d=\\dfrac{|k|}{\\sqrt{1^2+(-1)^2}}=\\dfrac{|k|}{\\sqrt{2}}$$\n원과 직선이 서로 다른 두 점에서 만나려면 $d<r$이어야 하므로\n$$\\dfrac{|k|}{\\sqrt{2}}<2\\sqrt{2} \\implies |k|<4 \\implies -4<k<4$$",
    "questionPlan": {
      "reason": "원과 직선이 서로 다른 두 점에서 만날 조건을 중심-직선 거리로 서술하는 순수 해석기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "거리 d<r 부등식 풀이만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반지름을 $2\\sqrt{2}$로, 직선 기울기를 $1$로 바꾸어 $-4<k<4$ 범위를 서술하게 했다.",
    "primaryMethod": "중심 $(0,0)$과 직선 $x-y+k=0$ 사이의 거리 $d=\\dfrac{|k|}{\\sqrt{2}}$를 구한다.",
    "decisiveStep": "$d<2\\sqrt{2}$에서 $-4<k<4$를 구한다.",
    "crossConceptKeys": [
      "CC_POINT_LINE_DISTANCE"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-068",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_INTERSECTION_COUNT"
  }
];
