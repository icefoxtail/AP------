window.examTitle = "19_금당고_1학기_기말_고1_유사2";
window.examDisplayTitle = "2019 금당고 1학기 기말고사 고1 수학 유사2";
window.examMeta = {
  "stem": "19_금당고_1학기_기말_고1_유사2",
  "sourceArchiveFile": "original/high/h1/1final/19_금당고_1학기_기말_고1_기출.js",
  "examFolder": "1final",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 22,
  "totalScore": 100.0,
  "ans_seq": [
    5,
    3,
    1,
    4,
    4,
    1,
    3,
    5,
    5,
    1,
    5,
    2,
    2,
    1,
    2,
    2,
    4,
    3,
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
    "points": 3.6,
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
    "category": "이차부등식",
    "tags": [
      "객관식",
      "연립부등식",
      "이차부등식",
      "정수해"
    ],
    "content": "연립부등식 $\\begin{cases}x^2-2x-15\\le 0\\\\x^2-7x+6>0\\end{cases}$을 만족시키는 모든 정수 $x$의 값의 합은? [3.6점]",
    "choices": [
      "$-10$",
      "$-9$",
      "$-8$",
      "$-7$",
      "$-6$"
    ],
    "answer": "⑤",
    "solution": "첫 번째 부등식 $x^2-2x-15=(x-5)(x+3)\\le 0$의 해는 $-3\\le x\\le 5$이다.\n두 번째 부등식 $x^2-7x+6=(x-1)(x-6)>0$의 해는 $x<1$ 또는 $x>6$이다.\n두 해의 공통범위는 $-3\\le x<1$이므로 이를 만족시키는 정수 $x$는 $-3, -2, -1, 0$이다.\n따라서 모든 정수 $x$의 값의 합은 $-3+(-2)+(-1)+0=-6$이다.\n정답은 ⑤이다.",
    "questionPlan": {
      "reason": "두 이차부등식을 인수분해해 공통범위의 정수 합을 구하는 순수 대수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "인수분해와 수직선 공통범위 계산만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부등호 방향을 서로 다르게 하고 공통 정수해의 개수 대신 합을 구하게 했다.",
    "primaryMethod": "$(x-5)(x+3)\\le 0$과 $(x-1)(x-6)>0$의 공통범위 $-3\\le x<1$을 구한다.",
    "decisiveStep": "정수 $-3,-2,-1,0$의 합 $-6$을 계산한다.",
    "crossConceptKeys": [
      "CC_QUADRATIC_INEQUALITY"
    ],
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
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "conceptClusterKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "category": "직선의 방정식",
    "tags": [
      "객관식",
      "직선의 방정식",
      "수직"
    ],
    "content": "두 점 $(-1,3)$, $(2,-3)$을 지나는 직선과 수직이고 점 $(4,1)$을 지나는 직선의 방정식이 $ax+by-2=0$일 때, 상수 $a, b$에 대하여 $a+b$의 값은? [3.6점]",
    "choices": [
      "$-3$",
      "$-2$",
      "$-1$",
      "$0$",
      "$1$"
    ],
    "answer": "③",
    "solution": "두 점 $(-1,3)$, $(2,-3)$을 지나는 직선의 기울기는 $\\dfrac{-3-3}{2-(-1)}=-2$이다.\n이에 수직인 직선의 기울기는 $\\dfrac{1}{2}$이고 점 $(4,1)$을 지나므로 직선의 방정식은\n$$y-1=\\dfrac{1}{2}(x-4) \\implies 2y-2=x-4 \\implies x-2y-2=0$$\n따라서 $a=1$, $b=-2$이므로 $a+b=1+(-2)=-1$이다.\n정답은 ③이다.",
    "questionPlan": {
      "reason": "두 점을 지나는 직선에 수직인 직선의 일반형 계수 합을 구하는 순수 해석기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "기울기 수직 조건과 점-기울기 식 정리만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 기울기 제시에서 두 점 직선에 수직인 기울기를 구해 일반형 계수를 비교하게 했다.",
    "primaryMethod": "두 점의 기울기 $-2$에서 수직 기울기 $\\dfrac{1}{2}$을 구해 $x-2y-2=0$을 세운다.",
    "decisiveStep": "$a=1, b=-2$의 합 $-1$을 구한다.",
    "crossConceptKeys": [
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
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3.6,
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
      "원",
      "지름",
      "넓이"
    ],
    "content": "두 점 $A(-3,2)$, $B(5,-4)$를 지름의 양 끝 점으로 하는 원의 넓이는? [3.6점]",
    "choices": [
      "$25\\pi$",
      "$29\\pi$",
      "$32\\pi$",
      "$36\\pi$",
      "$50\\pi$"
    ],
    "answer": "①",
    "solution": "지름의 양 끝 점이 $A(-3,2)$, $B(5,-4)$이므로 선분 $AB$의 길이는\n$$\\overline{AB}=\\sqrt{(5-(-3))^2+(-4-2)^2}=\\sqrt{8^2+(-6)^2}=10$$\n따라서 원의 반지름의 길이는 $r=\\dfrac{10}{2}=5$이므로 원의 넓이는 $\\pi r^2=25\\pi$이다.\n정답은 ①이다.",
    "questionPlan": {
      "reason": "지름 양 끝점이 주어진 원의 반지름을 구해 넓이를 계산하는 순수 해석기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "두 점 사이 거리와 원의 넓이 공식만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원의 방정식 선택 대신 지름 길이로부터 원의 넓이를 구하게 했다.",
    "primaryMethod": "$\\overline{AB}=10$에서 반지름 $r=5$를 구한다.",
    "decisiveStep": "넓이 $\\pi r^2=25\\pi$를 계산한다.",
    "crossConceptKeys": [
      "CC_COORD_DISTANCE"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-066",
    "problemTypeKey": "PT_CIRCLE_EQUATION",
    "templateKey": "TM_CIRCLE_CENTER_RADIUS"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 3.6,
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
      "점과 직선 사이의 거리",
      "원점"
    ],
    "content": "원점 $O$에서 직선 $3x-4y+k=0$까지의 거리가 $2$일 때, 양수 $k$의 값은? [3.6점]",
    "choices": [
      "$4$",
      "$6$",
      "$8$",
      "$10$",
      "$12$"
    ],
    "answer": "④",
    "solution": "원점 $O(0,0)$과 직선 $3x-4y+k=0$ 사이의 거리가 $2$이므로\n$$\\dfrac{|k|}{\\sqrt{3^2+(-4)^2}}=2 \\implies \\dfrac{|k|}{5}=2 \\implies |k|=10$$\n$k>0$이므로 양수 $k$의 값은 $10$이다.\n정답은 ④이다.",
    "questionPlan": {
      "reason": "원점과 직선 사이의 거리가 주어졌을 때 양수 상수항을 구하는 순수 해석기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "점-직선 거리 공식만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 거리 계산을 거리가 주어졌을 때 직선의 상수항을 역산하는 형태로 바꾸었다.",
    "primaryMethod": "거리 공식 $\\dfrac{|k|}{5}=2$를 세운다.",
    "decisiveStep": "양수 조건으로 $k=10$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-064",
    "problemTypeKey": "PT_POINT_LINE_DISTANCE",
    "templateKey": "TPL_POINT_LINE_DISTANCE_DIRECT"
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
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-SYSTEM_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-SYSTEM_INEQUALITY",
    "category": "일차부등식",
    "tags": [
      "객관식",
      "연립일차부등식",
      "해집합"
    ],
    "content": "연립부등식 $\\begin{cases}4x-5<11\\\\3x+a\\ge 2x-1\\end{cases}$의 해가 $-3\\le x<b$일 때, 실수 $a, b$에 대하여 $a+b$의 값은? [3.6점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "④",
    "solution": "첫 번째 부등식 $4x-5<11$을 풀면 $4x<16 \\implies x<4$이다.\n두 번째 부등식 $3x+a\\ge 2x-1$을 풀면 $x\\ge -a-1$이다.\n따라서 연립부등식의 해는 $-a-1\\le x<4$이므로 $-a-1=-3$, $b=4$이다.\n즉 $a=2$, $b=4$이므로 $a+b=2+4=6$이다.\n정답은 ④이다.",
    "questionPlan": {
      "reason": "연립일차부등식의 해집합 끝값으로부터 미지수를 구하는 순수 대수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "일차부등식 풀이와 경계값 비교만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부등호 등호 방향을 반전시켜 좌변이 닫힌구간, 우변이 열린구간이 되도록 했다.",
    "primaryMethod": "두 부등식을 각각 풀어 $-a-1\\le x<4$를 구한다.",
    "decisiveStep": "$-a-1=-3, b=4$에서 $a+b=6$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-045",
    "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
    "templateKey": "TPL_H1_LINEAR_INEQUALITY_INTERVAL"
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
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-COORDINATE_METRIC",
    "conceptClusterKey": "H15-SA-09-COORDINATE_METRIC",
    "category": "평면좌표",
    "tags": [
      "객관식",
      "두 점 사이의 거리",
      "최솟값"
    ],
    "content": "실수 $a, b$에 대하여 $\\sqrt{(a-2)^2+(b+1)^2}+\\sqrt{(a+4)^2+(b-7)^2}$의 최솟값은? [3.8점]",
    "choices": [
      "$10$",
      "$11$",
      "$12$",
      "$13$",
      "$14$"
    ],
    "answer": "①",
    "solution": "좌표평면 위의 세 점 $P(a,b)$, $A(2,-1)$, $B(-4,7)$에 대하여 주어진 식은 $\\overline{PA}+\\overline{PB}$를 나타낸다.\n삼각부등식에 의하여 $\\overline{PA}+\\overline{PB}\\ge\\overline{AB}$이고 등호는 점 $P$가 선분 $AB$ 위에 있을 때 성립한다.\n따라서 구하는 최솟값은\n$$\\overline{AB}=\\sqrt{(-4-2)^2+(7-(-1))^2}=\\sqrt{(-6)^2+8^2}=\\sqrt{36+64}=10$$\n정답은 ①이다.",
    "questionPlan": {
      "reason": "근호의 합을 좌표평면 위 두 정점까지의 거리 합으로 해석해 최솟값을 구하는 순수 해석기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "기하적 거리 해석과 두 점 사이 거리 공식만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "서로 다른 사분면의 두 정점 $(2,-1), (-4,7)$을 설정해 거리 합 최솟값을 구하게 했다.",
    "primaryMethod": "주어진 식을 $P(a,b)$에서 $A(2,-1), B(-4,7)$까지의 거리 합으로 해석한다.",
    "decisiveStep": "최솟값 $\\overline{AB}=10$을 계산한다.",
    "crossConceptKeys": [],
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
    "points": 3.8,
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
      "원",
      "정수해",
      "최댓값"
    ],
    "content": "방정식 $x^2+y^2+2x-4y-5=0$을 만족시키는 정수 $x, y$에 대하여 $x-y$의 최댓값은? [3.8점]",
    "choices": [
      "$-1$",
      "$0$",
      "$1$",
      "$2$",
      "$3$"
    ],
    "answer": "③",
    "solution": "주어진 방정식을 표준형으로 변형하면 $(x+1)^2+(y-2)^2=10$이다.\n$x, y$가 정수이므로 $(x+1)^2$과 $(y-2)^2$은 합이 $10$인 두 정수의 제곱이다.\n따라서 $(|x+1|, |y-2|)$는 $(1,3)$ 또는 $(3,1)$이다.\n$x-y=(x+1)-(y-2)-3$이므로 $x+1$이 최대이고 $y-2$가 최소일 때 최댓값을 갖는다.\n① $(x+1, y-2)=(3, -1)$일 때: $x=2, y=1 \\implies x-y=1$\n② $(x+1, y-2)=(1, -3)$일 때: $x=0, y=-1 \\implies x-y=1$\n따라서 $x-y$의 최댓값은 $1$이다.\n정답은 ③이다.",
    "questionPlan": {
      "reason": "원의 방정식을 만족하는 정수 격자점을 구해 x-y의 최댓값을 찾는 순수 대수·기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "완전제곱식 변형과 제곱수 분해 경우 확인만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반지름 제곱이 $10$인 격자점 방정식으로 바꾸고 목표를 $x-y$의 최댓값으로 전환했다.",
    "primaryMethod": "$(x+1)^2+(y-2)^2=10$에서 두 제곱수의 합이 $10$인 경우 $(1,9), (9,1)$을 찾는다.",
    "decisiveStep": "$x+1$은 양수, $y-2$는 음수를 택해 $x-y=1$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "CASE_BRANCH",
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
      "일직선",
      "기울기"
    ],
    "content": "세 점 $(2,a)$, $(a,6)$, $(-1,-4)$가 한 직선 위에 있을 때, 모든 실수 $a$의 값의 합은? [3.8점]",
    "choices": [
      "$-9$",
      "$-8$",
      "$-7$",
      "$-6$",
      "$-5$"
    ],
    "answer": "⑤",
    "solution": "세 점이 한 직선 위에 있으므로 두 점 $(-1,-4), (2,a)$를 지나는 직선의 기울기와 두 점 $(-1,-4), (a,6)$을 지나는 직선의 기울기가 같다.\n($a=-1$이면 $(-1,-4)$와 $(-1,6)$을 지나는 직선은 $x=-1$이지만 $(2,a)$가 이 위에 있지 않으므로 $a\\neq -1$이다.)\n$$\\dfrac{a-(-4)}{2-(-1)}=\\dfrac{6-(-4)}{a-(-1)} \\implies \\dfrac{a+4}{3}=\\dfrac{10}{a+1}$$\n양변에 $3(a+1)$을 곱하면 $(a+4)(a+1)=30$, 즉 $a^2+5a-26=0$이다.\n판별식 $D=25+104=129>0$이므로 서로 다른 두 실근을 갖는다.\n따라서 근과 계수의 관계에 의하여 모든 실수 $a$의 값의 합은 $-5$이다.\n정답은 ⑤이다.",
    "questionPlan": {
      "reason": "세 점이 일직선 위에 있을 기울기 조건으로 얻은 이차방정식의 두 근의 합을 구하는 순수 해석기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "기울기 등식 정리와 근과 계수의 관계만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선 통과 조건을 세 점 공선 조건으로 서술하고 분모 $a\\neq -1$ 확인 및 근과 계수 관계를 적용하게 했다.",
    "primaryMethod": "기울기 등식 $\\dfrac{a+4}{3}=\\dfrac{10}{a+1}$을 정리해 $a^2+5a-26=0$을 얻는다.",
    "decisiveStep": "판별식 $D>0$을 확인한 뒤 근과 계수의 관계로 합 $-5$를 구한다.",
    "crossConceptKeys": [
      "CC_VIETA_RELATIONS"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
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
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-TRIANGLE_CENTROID_AREA",
    "conceptClusterKey": "H15-SA-09-TRIANGLE_CENTROID_AREA",
    "category": "평면좌표",
    "tags": [
      "객관식",
      "중점",
      "무게중심"
    ],
    "content": "점 $A(-2,3)$을 한 꼭짓점으로 하는 삼각형 $ABC$의 두 변 $AB, AC$의 중점을 각각 $M(x_1,y_1)$, $N(x_2,y_2)$라 하자. $x_1+x_2=4$, $y_1+y_2=6$일 때, 삼각형 $ABC$의 무게중심의 좌표를 $(a,b)$라 하자. $a+b$의 값은? [4.0점]",
    "choices": [
      "$\\dfrac{11}{3}$",
      "$\\dfrac{13}{3}$",
      "$5$",
      "$\\dfrac{17}{3}$",
      "$\\dfrac{19}{3}$"
    ],
    "answer": "⑤",
    "solution": "두 점 $B(x_B,y_B)$, $C(x_C,y_C)$라 하면 중점 공식에 의하여\n$$x_1+x_2=\\dfrac{-2+x_B}{2}+\\dfrac{-2+x_C}{2}=-2+\\dfrac{x_B+x_C}{2}=4 \\implies x_B+x_C=12$$\n$$y_1+y_2=\\dfrac{3+y_B}{2}+\\dfrac{3+y_C}{2}=3+\\dfrac{y_B+y_C}{2}=6 \\implies y_B+y_C=6$$\n따라서 삼각형 $ABC$의 무게중심의 좌표 $(a,b)$는\n$$a=\\dfrac{-2+x_B+x_C}{3}=\\dfrac{-2+12}{3}=\\dfrac{10}{3},\\quad b=\\dfrac{3+y_B+y_C}{3}=\\dfrac{3+6}{3}=3$$\n그러므로 $a+b=\\dfrac{10}{3}+3=\\dfrac{19}{3}$이다.\n정답은 ⑤이다.",
    "questionPlan": {
      "reason": "두 변의 중점 좌표 합으로부터 나머지 두 꼭짓점의 합과 무게중심을 구하는 순수 해석기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "중점 공식 연립과 무게중심 공식 대입만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "무게중심 좌표 자체 대신 두 좌표의 합 $a+b$를 구하도록 확장했다.",
    "primaryMethod": "중점 합 조건에서 $x_B+x_C=12, y_B+y_C=6$을 역산한다.",
    "decisiveStep": "무게중심 $\\left(\\dfrac{10}{3},3\\right)$을 구해 $a+b=\\dfrac{19}{3}$을 계산한다.",
    "crossConceptKeys": [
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
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.0,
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
    "content": "연립부등식 $a-3x<5-4x\\le 2x-1$을 만족시키는 정수 $x$의 개수가 $3$일 때, 실수 $a$의 값의 범위는? [4.0점]",
    "choices": [
      "$1\\le a<2$",
      "$1<a\\le 2$",
      "$1<a<2$",
      "$2\\le a<3$",
      "$2<a\\le 3$"
    ],
    "answer": "①",
    "solution": "연립부등식을 두 부등식으로 나누면 $\\begin{cases}a-3x<5-4x\\\\5-4x\\le 2x-1\\end{cases}$이다.\n첫 번째 부등식을 풀면 $x<5-a$이다.\n두 번째 부등식을 풀면 $6\\le 6x \\implies x\\ge 1$이다.\n따라서 연립부등식의 해는 $1\\le x<5-a$이다.\n이를 만족시키는 정수 $x$가 $3$개이려면 $x=1, 2, 3$이어야 하므로\n$$3<5-a\\le 4 \\implies -2<-a\\le -1 \\implies 1\\le a<2$$\n정답은 ①이다.",
    "questionPlan": {
      "reason": "A<B<=C 꼴의 연립일차부등식에서 정수해 개수가 3이 되는 미지수 범위를 구하는 순수 대수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "연립부등식 분리 풀이와 수직선 경계 판정만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부등식의 계수와 경계를 새로 구성해 $1\\le x<5-a$에서 등호 위치를 판정하게 했다.",
    "primaryMethod": "$1\\le x<5-a$ 안에 정수 $1,2,3$이 포함되도록 $3<5-a\\le 4$를 세운다.",
    "decisiveStep": "부호 반전을 거쳐 $1\\le a<2$를 얻는다.",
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
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 3.8,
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
    "category": "고차방정식의 풀이",
    "tags": [
      "객관식",
      "사차방정식",
      "상반방정식",
      "실근과 허근"
    ],
    "content": "사차방정식 $x^4-2x^3-x^2-2x+1=0$의 두 실근은 $\\dfrac{-p\\pm\\sqrt{q}}{2}$, 두 허근은 $\\dfrac{-r\\pm\\sqrt{3}i}{2}$이다. 유리수 $p, q, r$에 대하여 $p+q+r$의 값은? (단, $q>0$) [3.8점]",
    "choices": [
      "$-1$",
      "$0$",
      "$1$",
      "$2$",
      "$3$"
    ],
    "answer": "⑤",
    "solution": "$x=0$은 근이 아니므로 양변을 $x^2$으로 나누면\n$$\\left(x^2+\\dfrac{1}{x^2}\\right)-2\\left(x+\\dfrac{1}{x}\\right)-1=0$$\n$t=x+\\dfrac{1}{x}$이라 하면 $(t^2-2)-2t-1=t^2-2t-3=(t+1)(t-3)=0$이므로 $t=-1$ 또는 $t=3$이다.\n① $t=3$일 때: $x+\\dfrac{1}{x}=3 \\implies x^2-3x+1=0$이므로 두 실근은 $x=\\dfrac{3\\pm\\sqrt{5}}{2}$이다. 따라서 $p=-3, q=5$이다.\n② $t=-1$일 때: $x+\\dfrac{1}{x}=-1 \\implies x^2+x+1=0$이므로 두 허근은 $x=\\dfrac{-1\\pm\\sqrt{3}i}{2}$이다. 따라서 $r=1$이다.\n그러므로 $p+q+r=-3+5+1=3$이다.\n정답은 ⑤이다.",
    "questionPlan": {
      "reason": "상반방정식을 t=x+1/x 치환으로 풀어 실근과 허근의 계수를 구하는 순수 대수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "상반방정식 치환과 근의 공식 적용만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상반방정식 계수를 새롭게 설계해 실근 $t=3$과 허근 $t=-1$에서 세 유리수 $p,q,r$을 구하게 했다.",
    "primaryMethod": "$t=x+\\dfrac{1}{x}$로 치환해 $(t+1)(t-3)=0$을 얻는다.",
    "decisiveStep": "근의 공식으로 $p=-3, q=5, r=1$을 구해 합 $3$을 계산한다.",
    "crossConceptKeys": [
      "CC_QUADRATIC_FORMULA"
    ],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-031",
    "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
    "templateKey": "TPL_H1_COMPLEX_CONJUGATE_ROOT_EQUATION"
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
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "category": "이차부등식",
    "tags": [
      "객관식",
      "부등식",
      "이차부등식",
      "판별식"
    ],
    "content": "모든 실수 $x$에 대하여 부등식 $ax^2+4x+a-3<0$이 항상 성립하도록 하는 정수 $a$의 최댓값은? [4.0점]",
    "choices": [
      "$-3$",
      "$-2$",
      "$-1$",
      "$0$",
      "$1$"
    ],
    "answer": "②",
    "solution": "$a=0$이면 $4x-3<0$이 되어 모든 실수 $x$에 대해 성립하지 않는다.\n따라서 $a\\neq 0$이고 모든 실수 $x$에서 항상 음수이려면 $a<0$이고 판별식 $D<0$이어야 한다.\n$$\\dfrac{D}{4}=2^2-a(a-3)=4-a^2+3a<0 \\implies a^2-3a-4=(a-4)(a+1)>0$$\n따라서 $a<-1$ 또는 $a>4$이고, $a<0$과 연립하면 $a<-1$이다.\n그러므로 정수 $a$의 최댓값은 $-2$이다.\n정답은 ②이다.",
    "questionPlan": {
      "reason": "이차항과 상수항에 모두 미지수가 포함된 절대부등식의 정수 최댓값을 구하는 순수 대수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "a=0 경계 확인과 a<0, 판별식 D<0 연립만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수항에도 $a$를 포함시켜 $a^2-3a-4>0$의 이차부등식을 추가로 풀게 했다.",
    "primaryMethod": "$a<0$과 $\\dfrac{D}{4}=4-a(a-3)<0$을 연립한다.",
    "decisiveStep": "$a<-1$에서 정수 최댓값 $-2$를 구한다.",
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_INTEGER",
      "COND_REAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-047",
    "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
    "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL"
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
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-GEOMETRY_APPLICATION",
    "conceptClusterKey": "H15-SA-09-GEOMETRY_APPLICATION",
    "category": "평면좌표",
    "tags": [
      "객관식",
      "각의 이등분선",
      "내분점"
    ],
    "content": "좌표평면 위의 두 점 $P(4,3)$, $Q(8,15)$에 대하여 $\\angle POQ$의 이등분선이 선분 $PQ$와 만나는 점의 $y$좌표를 $\\dfrac{b}{a}$라 할 때, $a+b$의 값은? (단, 점 $O$는 원점이고, $a$와 $b$는 서로소인 자연수이다.) [4.2점]",
    "choices": [
      "$72$",
      "$74$",
      "$76$",
      "$78$",
      "$80$"
    ],
    "answer": "②",
    "solution": "$\\overline{OP}=\\sqrt{4^2+3^2}=5$, $\\overline{OQ}=\\sqrt{8^2+15^2}=\\sqrt{64+225}=17$이다.\n$\\angle POQ$의 이등분선이 선분 $PQ$와 만나는 점은 선분 $PQ$를 $\\overline{OP}:\\overline{OQ}=5:17$로 내분하는 점이므로 이 점의 $y$좌표는\n$$\\dfrac{5\\cdot 15+17\\cdot 3}{5+17}=\\dfrac{75+51}{22}=\\dfrac{126}{22}=\\dfrac{63}{11}$$\n$a, b$가 서로소인 자연수이므로 $a=11$, $b=63$이고 $a+b=11+63=74$이다.\n정답은 ②이다.",
    "questionPlan": {
      "reason": "원점 각의 이등분선 정리와 내분점 공식을 이용해 교점의 y좌표를 구하는 순수 해석기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "선분 길이 비 계산과 내분점 y좌표 기약분수 정리만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점 $Q(8,15)$로 바꾸고 $x$좌표 대신 $y$좌표의 분모·분자 합 $a+b$를 구하게 했다.",
    "primaryMethod": "$\\overline{OP}:\\overline{OQ}=5:17$임을 이용해 내분점의 $y$좌표를 구한다.",
    "decisiveStep": "기약분수 $\\dfrac{63}{11}$에서 $a+b=74$를 계산한다.",
    "crossConceptKeys": [
      "CC_INTERNAL_DIVISION"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-055",
    "problemTypeKey": "PT_COORD_SECTION",
    "templateKey": "TPL_SECTION_INTERNAL"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.2,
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
      "현의 길이",
      "삼각형의 넓이"
    ],
    "content": "원 $(x-1)^2+(y+2)^2=k$와 직선 $2x-y+1=0$의 두 교점을 각각 $A, B$라 하고, 원의 중심을 $C$라 하자. 삼각형 $ABC$의 넓이가 $4$일 때, 상수 $k$의 값은? [4.2점]",
    "choices": [
      "$\\dfrac{41}{5}$",
      "$\\dfrac{43}{5}$",
      "$9$",
      "$\\dfrac{47}{5}$",
      "$\\dfrac{49}{5}$"
    ],
    "answer": "①",
    "solution": "원의 중심 $C(1,-2)$와 직선 $2x-y+1=0$ 사이의 거리 $d$는\n$$d=\\dfrac{|2\\cdot 1-(-2)+1|}{\\sqrt{2^2+(-1)^2}}=\\dfrac{5}{\\sqrt{5}}=\\sqrt{5}$$\n원의 반지름의 길이가 $r=\\sqrt{k}$이므로 현 $AB$의 길이는 $\\overline{AB}=2\\sqrt{k-d^2}=2\\sqrt{k-5}$이다.\n삼각형 $ABC$의 넓이가 $4$이므로\n$$\\dfrac{1}{2}\\cdot\\overline{AB}\\cdot d=\\dfrac{1}{2}\\cdot 2\\sqrt{k-5}\\cdot\\sqrt{5}=\\sqrt{5(k-5)}=4$$\n양변을 제곱하면 $5(k-5)=16$이므로 $k=5+\\dfrac{16}{5}=\\dfrac{41}{5}$이다.\n정답은 ①이다.",
    "questionPlan": {
      "reason": "원의 중심과 두 교점이 이루는 삼각형 넓이로부터 반지름의 제곱 k를 역산하는 순수 해석기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "중심-직선 거리와 현의 길이, 삼각형 넓이 식만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중심과 직선, 넓이 조건을 새로 구성해 반지름 제곱 $k$를 역산하게 했다.",
    "primaryMethod": "중심 $C(1,-2)$와 직선 사이 거리 $d=\\sqrt{5}$를 구해 $\\triangle ABC=\\sqrt{5(k-5)}=4$를 세운다.",
    "decisiveStep": "$5(k-5)=16$에서 $k=\\dfrac{41}{5}$를 구한다.",
    "crossConceptKeys": [
      "CC_TRIANGLE_AREA",
      "CC_PYTHAGOREAN"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-069",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_CHORD_LENGTH"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.4,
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
      "사차방정식",
      "치환",
      "허근"
    ],
    "content": "사차방정식 $(x-1)(x+2)(x^2+x-1)-12=0$의 한 허근을 $\\alpha$라 할 때, $\\alpha^2+\\alpha$의 값은? [4.4점]",
    "choices": [
      "$-4$",
      "$-2$",
      "$2$",
      "$4$",
      "$5$"
    ],
    "answer": "②",
    "solution": "$(x-1)(x+2)=x^2+x-2$이므로 주어진 방정식은 $(x^2+x-2)(x^2+x-1)-12=0$이다.\n$x^2+x=t$로 치환하면\n$$(t-2)(t-1)-12=0 \\implies t^2-3t-10=0 \\implies (t-5)(t+2)=0$$\n즉 $x^2+x=5$ 또는 $x^2+x=-2$이다.\n① $x^2+x-5=0$은 판별식 $D=1+20=21>0$이므로 서로 다른 두 실근을 갖는다.\n② $x^2+x+2=0$은 판별식 $D=1-8=-7<0$이므로 서로 다른 두 허근을 갖는다.\n따라서 한 허근 $\\alpha$에 대하여 $\\alpha^2+\\alpha=-2$이다.\n정답은 ②이다.",
    "questionPlan": {
      "reason": "공통부분 치환형 사차방정식을 풀어 허근이 나오는 인수를 판별하는 순수 대수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "치환 인수분해와 판별식 실근·허근 분리만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차식 두 개와 이차식 하나의 곱 형태로 바꾸어 공통부분 $x^2+x$를 직접 찾게 했다.",
    "primaryMethod": "$(x-1)(x+2)=x^2+x-2$를 전개한 뒤 $x^2+x=t$로 치환해 $(t-5)(t+2)=0$을 얻는다.",
    "decisiveStep": "$x^2+x+2=0$이 허근을 가짐을 판별식으로 확인해 $\\alpha^2+\\alpha=-2$를 확정한다.",
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-031",
    "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
    "templateKey": "TPL_H1_COMPLEX_CONJUGATE_ROOT_EQUATION"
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
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "category": "이차부등식",
    "tags": [
      "객관식",
      "제한된 범위",
      "이차부등식",
      "최댓값"
    ],
    "content": "$0\\le x\\le 4$에서 이차부등식 $x^2-4x+11\\ge a^2-2$가 항상 성립하도록 하는 실수 $a$의 최댓값은? [4.2점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "②",
    "solution": "$f(x)=x^2-4x+11=(x-2)^2+7$이라 하면 $0\\le x\\le 4$에서 $f(x)$의 최솟값은 $x=2$일 때 $f(2)=7$이다.\n주어진 부등식이 $0\\le x\\le 4$에서 항상 성립하려면 최솟값이 $a^2-2$ 이상이어야 하므로\n$$7\\ge a^2-2 \\implies a^2\\le 9 \\implies -3\\le a\\le 3$$\n따라서 실수 $a$의 최댓값은 $3$이다.\n정답은 ②이다.",
    "questionPlan": {
      "reason": "닫힌구간에서 이차부등식이 항상 성립할 조건을 이차함수의 최솟값으로 푸는 순수 대수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "완전제곱식 최솟값과 이차부등식 풀이만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "구간과 이차식을 대칭 구간 $[0,4]$로 재구성하여 최솟값 조건으로 $a$의 최댓값을 구하게 했다.",
    "primaryMethod": "$f(x)=(x-2)^2+7$의 $[0,4]$에서의 최솟값 $7$을 구한다.",
    "decisiveStep": "$7\\ge a^2-2$에서 $-3\\le a\\le 3$을 얻어 최댓값 $3$을 구한다.",
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMA"
    ],
    "conditionKeys": [
      "COND_REAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-047",
    "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
    "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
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
    "category": "복소수",
    "tags": [
      "객관식",
      "삼차방정식",
      "허근",
      "켤레복소수"
    ],
    "content": "삼차방정식 $x^3=1$의 한 허근을 $\\omega$라 할 때, &lt;보기&gt;에서 옳은 것만을 있는 대로 고른 것은? (단, $\\overline{\\omega}$는 $\\omega$의 켤레복소수이다.)<br>&lt;보기&gt;<br>ㄱ. $\\dfrac{\\omega^3}{1+\\omega^2}=\\omega^2$<br>ㄴ. $\\dfrac{1}{\\omega}+\\dfrac{1}{\\omega^2}=\\dfrac{1}{\\overline{\\omega}}+\\dfrac{1}{\\overline{\\omega}^2}$<br>ㄷ. $(-\\omega-1)^n=\\left(\\dfrac{\\omega}{\\omega+\\overline{\\omega}}\\right)^n$을 만족시키는 $100$ 이하의 자연수 $n$의 개수는 $16$이다. [4.2점]",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "④",
    "solution": "$\\omega^3=1$, $\\omega^2+\\omega+1=0$이고 $\\omega+\\overline{\\omega}=-1$, $\\omega\\overline{\\omega}=1$이다.\nㄱ. $\\dfrac{\\omega^3}{1+\\omega^2}=\\dfrac{1}{-\\omega}=-\\omega^2$이므로 거짓이다.\nㄴ. $\\dfrac{1}{\\omega}+\\dfrac{1}{\\omega^2}=\\omega^2+\\omega=-1$이고, $\\dfrac{1}{\\overline{\\omega}}+\\dfrac{1}{\\overline{\\omega}^2}=\\overline{\\omega}^2+\\overline{\\omega}=-1$이므로 같아서 참이다.\nㄷ. $-\\omega-1=\\omega^2$이고 $\\dfrac{\\omega}{\\omega+\\overline{\\omega}}=\\dfrac{\\omega}{-1}=-\\omega$이므로 주어진 식은 $(\\omega^2)^n=(-\\omega)^n$이다.\n양변을 $\\omega^n$으로 나누면 $\\omega^n=(-1)^n$이다.\n$\\omega^n$은 $n$이 $3$의 배수일 때만 실수 $1$이 되고, $(-1)^n$은 $n$이 짝수일 때만 $1$이 되므로 $n$은 $6$의 배수이어야 한다.\n$100$ 이하의 자연수 중 $6$의 배수는 $16$개이므로 참이다.\n따라서 옳은 것은 ㄴ, ㄷ이다.\n정답은 ④이다.",
    "questionPlan": {
      "reason": "x^3=1의 허근 성질과 주기성을 이용해 세 명제의 참·거짓을 판별하는 순수 대수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "복소수 항등식과 6의 배수 주기 판정만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "ㄱ의 부호 오류를 가려내고 ㄷ의 자연수 범위를 $100$ 이하의 $6$의 배수 개수로 전환했다.",
    "primaryMethod": "$\\omega^3=1$, $\\omega^2+\\omega+1=0$으로 ㄱ, ㄴ을 판정하고 ㄷ에서 $\\omega^n=(-1)^n$을 얻는다.",
    "decisiveStep": "$\\omega^n=(-1)^n=1$이 되려면 $n$이 $6$의 배수여야 함을 밝혀 $16$개를 확인한다.",
    "crossConceptKeys": [
      "CC_VIETA_RELATIONS"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-025",
    "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
    "templateKey": "TPL_H1_COMPLEX_I_PERIOD"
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
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-ABSOLUTE_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-ABSOLUTE_INEQUALITY",
    "category": "절댓값 부등식",
    "tags": [
      "객관식",
      "절댓값",
      "일차부등식",
      "정수해"
    ],
    "content": "부등식 $|x+1|+|x-3|\\le 6$을 만족시키는 모든 정수 $x$의 개수는? [4.4점]",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "③",
    "solution": "구간을 $x<-1$, $-1\\le x<3$, $x\\ge 3$으로 나누어 푼다.\n① $x<-1$일 때: $-(x+1)-(x-3)\\le 6 \\implies -2x+2\\le 6 \\implies x\\ge -2$이므로 $-2\\le x<-1$\n② $-1\\le x<3$일 때: $(x+1)-(x-3)\\le 6 \\implies 4\\le 6$이므로 $-1\\le x<3$\n③ $x\\ge 3$일 때: $(x+1)+(x-3)\\le 6 \\implies 2x-2\\le 6 \\implies x\\le 4$이므로 $3\\le x\\le 4$\n①, ②, ③을 종합하면 $-2\\le x\\le 4$이므로 정수 $x$는 $-2,-1,0,1,2,3,4$의 $7$개다.\n정답은 ③이다.",
    "questionPlan": {
      "reason": "절댓값이 두 개 포함된 부등식을 구간별로 풀어 정수 개수를 구하는 순수 대수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "세 구간 분기와 일차부등식 풀이만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수 경계를 포함한 구간으로 바꾸고 정수 해의 합 대신 개수를 묻도록 변경했다.",
    "primaryMethod": "$x=-1, 3$을 경계로 세 구간을 나누어 $-2\\le x\\le 4$를 구한다.",
    "decisiveStep": "정수 $-2$부터 $4$까지 $7$개를 센다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-050",
    "problemTypeKey": "PT_ABSOLUTE_INEQUALITY_EXTREMUM",
    "templateKey": "TPL_CAUCHY_MINIMUM"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-DISTANCE_ANGLE",
    "conceptClusterKey": "H15-SA-10-DISTANCE_ANGLE",
    "category": "점과 직선 사이의 거리",
    "tags": [
      "객관식",
      "정점을 지나는 직선",
      "거리의 최댓값",
      "원"
    ],
    "content": "좌표평면 위의 점 $A(3,4)$를 지나는 직선 중에서 원점 $O$와의 거리가 최대인 직선을 $l$이라 하자. 원 $(x-6)^2+(y-8)^2=9$ 위의 점 $P$와 직선 $l$ 사이의 거리의 최솟값은? [4.6점]",
    "choices": [
      "$\\dfrac{1}{2}$",
      "$1$",
      "$\\dfrac{3}{2}$",
      "$2$",
      "$\\dfrac{5}{2}$"
    ],
    "answer": "④",
    "solution": "점 $A(3,4)$를 지나고 원점 $O(0,0)$과의 거리가 최대인 직선 $l$은 선분 $OA$에 수직인 직선이다.\n직선 $OA$의 기울기가 $\\dfrac{4}{3}$이므로 직선 $l$의 기울기는 $-\\dfrac{3}{4}$이다.\n따라서 직선 $l$의 방정식은 $y-4=-\\dfrac{3}{4}(x-3)$, 즉 $3x+4y-25=0$이다.\n원의 중심 $C(6,8)$과 직선 $l$ 사이의 거리 $d$는\n$$d=\\dfrac{|3\\cdot 6+4\\cdot 8-25|}{\\sqrt{3^2+4^2}}=\\dfrac{25}{5}=5$$\n원의 반지름의 길이가 $r=3$이므로 점 $P$와 직선 $l$ 사이의 거리의 최솟값은 $d-r=5-3=2$이다.\n정답은 ④이다.",
    "questionPlan": {
      "reason": "정점 통과 직선 중 원점 거리 최대 직선을 구한 뒤 원 위의 점과의 최소 거리를 계산하는 순수 해석기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "수직 직선 방정식과 중심-직선 거리 d-r 계산만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점 $A(3,4)$와 원의 중심 $(6,8)$을 일직선상에 배치해 거리 차 $d-r$을 구하게 했다.",
    "primaryMethod": "$OA$에 수직인 직선 $l: 3x+4y-25=0$을 구한다.",
    "decisiveStep": "중심 $(6,8)$과 $l$ 사이의 거리 $d=5$에서 반지름 $3$을 빼 $2$를 얻는다.",
    "crossConceptKeys": [
      "CC_LINE_PERPENDICULAR",
      "CC_CIRCLE_CENTER"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-064",
    "problemTypeKey": "PT_POINT_LINE_DISTANCE",
    "templateKey": "TPL_POINT_LINE_DISTANCE_DIRECT"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-ABSOLUTE_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-ABSOLUTE_INEQUALITY",
    "category": "이차부등식",
    "tags": [
      "객관식",
      "절댓값",
      "이차부등식",
      "경우 나누기"
    ],
    "content": "모든 실수 $x$에 대하여 부등식 $x^2-4a|x|+5a^2+2a\\ge 0$이 성립하도록 하는 실수 $a$의 값의 범위가 $a\\le\\alpha$ 또는 $a\\ge\\beta$일 때, $\\beta-\\alpha$의 값은? [4.6점]",
    "choices": [
      "$\\dfrac{1}{5}$",
      "$\\dfrac{3}{10}$",
      "$\\dfrac{2}{5}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{3}{5}$"
    ],
    "answer": "③",
    "solution": "$t=|x|$라 하면 $t\\ge 0$이고 주어진 부등식은 모든 $t\\ge 0$에 대하여 $f(t)=t^2-4at+5a^2+2a\\ge 0$이 성립하는 조건과 같다.\n$f(t)=(t-2a)^2+a^2+2a$이므로 축 $t=2a$의 부호에 따라 나눈다.\n① $2a\\le 0$, 즉 $a\\le 0$일 때: $t\\ge 0$에서 최솟값은 $f(0)=5a^2+2a$이므로 $5a^2+2a\\ge 0 \\implies a\\le -\\dfrac{2}{5}$ 또는 $a=0$이다.\n② $2a>0$, 즉 $a>0$일 때: $t\\ge 0$에서 최솟값은 $f(2a)=a^2+2a$이고 $a>0$이면 항상 $a^2+2a>0$이므로 성립한다.\n①, ②를 합치면 $a\\le -\\dfrac{2}{5}$ 또는 $a\\ge 0$이므로 $\\alpha=-\\dfrac{2}{5}$, $\\beta=0$이고 $\\beta-\\alpha=\\dfrac{2}{5}$이다.\n정답은 ③이다.",
    "questionPlan": {
      "reason": "절댓값 |x|를 포함한 이차부등식이 모든 실수에서 성립할 조건을 축의 부호로 분기하는 순수 대수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "t=|x|>=0 치환과 축의 위치 분기 최솟값 판정만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "계수를 바꾸어 음수 범위 끝점 $-\\dfrac{2}{5}$와 $a=0$ 경계 포함 여부를 정밀 판정하게 했다.",
    "primaryMethod": "$t=|x|\\ge 0$으로 치환해 $2a\\le 0$일 때 $f(0)\\ge 0$, $2a>0$일 때 $f(2a)\\ge 0$으로 나눈다.",
    "decisiveStep": "$a\\le -\\dfrac{2}{5}$ 또는 $a\\ge 0$을 얻어 $\\beta-\\alpha=\\dfrac{2}{5}$를 계산한다.",
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMA"
    ],
    "conditionKeys": [
      "COND_REAL_NUMBER"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-050",
    "problemTypeKey": "PT_ABSOLUTE_INEQUALITY_EXTREMUM",
    "templateKey": "TPL_CAUCHY_MINIMUM"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "서술형 1",
    "displayNo": "서술형 1",
    "sourceOrdinal": 21,
    "points": 10.0,
    "questionType": "서술형",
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
      "서술형",
      "내분점",
      "외분점",
      "삼각형의 넓이"
    ],
    "content": "<서술형 1> 삼각형 $ABC$에서 선분 $BC$를 $1:2$로 내분하는 점을 $D$, 선분 $BC$를 $3:4$로 외분하는 점을 $E$, 선분 $AB$를 $1:2$로 외분하는 점을 $F$라 하자. 삼각형 $FEB$의 넓이가 삼각형 $ABD$의 넓이의 $k$배일 때, 상수 $k$의 값을 구하시오. [10점]",
    "choices": [],
    "answer": "$18$",
    "solution": "삼각형 $ABC$의 넓이를 $S$라 하자.\n점 $D$는 선분 $BC$를 $1:2$로 내분하는 점이므로 $\\overline{BD}=\\dfrac{1}{3}\\overline{BC}$이고, 따라서 $\\triangle ABD=\\dfrac{1}{3}S$이다.\n점 $E$는 선분 $BC$를 $3:4$로 외분하는 점이므로 선분 $CB$의 $B$ 쪽 연장선 위에 있고 $\\overline{EB}:\\overline{EC}=3:4$이므로 $\\overline{EB}:\\overline{BC}=3:1$, 즉 $\\overline{EB}=3\\overline{BC}$이다.\n따라서 $\\triangle EAB=3S$이다.\n점 $F$는 선분 $AB$를 $1:2$로 외분하는 점이므로 선분 $BA$의 $A$ 쪽 연장선 위에 있고 $\\overline{FA}:\\overline{FB}=1:2$이므로 $\\overline{FB}=2\\overline{AB}$이다.\n그러므로 $\\triangle FEB=2\\triangle EAB=2\\cdot 3S=6S$이다.\n따라서 $\\triangle FEB=6S=18\\left(\\dfrac{1}{3}S\\right)=18\\triangle ABD$이므로 $k=18$이다.",
    "questionPlan": {
      "reason": "내분점과 외분점으로 확장된 두 삼각형의 넓이 비를 밑변·높이 비로 구하는 순수 기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "선분 길이 비례식과 삼각형 넓이 비 연쇄 적용만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "내분·외분 비율을 $(1:2, 3:4, 1:2)$로 새로 설정해 넓이 배율 $k=18$을 유도하게 했다.",
    "primaryMethod": "$\\triangle ABD=\\dfrac{1}{3}S$, $\\triangle EAB=3S$, $\\triangle FEB=2\\triangle EAB=6S$를 차례로 구한다.",
    "decisiveStep": "$6S\\div\\dfrac{1}{3}S=18$을 계산한다.",
    "crossConceptKeys": [
      "CC_TRIANGLE_AREA"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-056",
    "problemTypeKey": "PT_COORD_SECTION",
    "templateKey": "TPL_SECTION_EXTERNAL"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "서술형 2",
    "displayNo": "서술형 2",
    "sourceOrdinal": 22,
    "points": 10.0,
    "questionType": "서술형",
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
      "서술형",
      "원",
      "직선",
      "현의 길이",
      "활꼴의 넓이"
    ],
    "content": "<서술형 2> 좌표평면에서 원 $x^2+(y-2)^2=4$와 직선 $y=mx+6$이 서로 다른 두 점 $P, Q$에서 만난다. 선분 $PQ$와 호 $PQ$로 둘러싸인 도형 중 넓이가 작은 도형의 넓이를 $S_1$, 선분 $OQ$와 호 $OQ$로 둘러싸인 도형 중 넓이가 작은 도형의 넓이를 $S_2$라 하자. $S_1=S_2$를 만족시키는 양수 $m$에 대하여 $5m^2$의 값을 구하시오. (단, $O$는 원점이고, 점 $P$의 $x$좌표는 점 $Q$의 $x$좌표보다 크다.) [10점]",
    "choices": [],
    "answer": "$27$",
    "solution": "같은 원에서 넓이가 작은 두 활꼴의 넓이 $S_1, S_2$가 같으려면 두 현의 길이가 같아야 하므로 $\\overline{PQ}=\\overline{OQ}$, 즉 $\\overline{PQ}^2=\\overline{OQ}^2$이다.\n$y=mx+6$을 원의 방정식 $x^2+(y-2)^2=4$에 대입하면\n$$x^2+(mx+4)^2=4 \\implies (m^2+1)x^2+8mx+12=0$$\n서로 다른 두 점에서 만나므로 판별식 $\\dfrac{D}{4}=16m^2-12(m^2+1)=4(m^2-3)>0$, 즉 $m>\\sqrt{3}$이다.\n두 점 $Q(x_1, mx_1+6)$, $P(x_2, mx_2+6)$ ($x_1<x_2$)에 대하여\n$$x_1=\\dfrac{-4m-2\\sqrt{m^2-3}}{m^2+1},\\quad \\overline{PQ}^2=(m^2+1)(x_2-x_1)^2=\\dfrac{16(m^2-3)}{m^2+1}$$\n또한 $(m^2+1)x_1^2=-8mx_1-12$이므로\n$$\\overline{OQ}^2=x_1^2+(mx_1+6)^2=(m^2+1)x_1^2+12mx_1+36=4mx_1+24$$\n$\\overline{PQ}^2=\\overline{OQ}^2$에서 양변에 $m^2+1$을 곱하면\n$$4m(-4m-2\\sqrt{m^2-3})+24(m^2+1)=16(m^2-3)$$\n정리하면 $8m^2+8m\\sqrt{m^2-3}=72$, 즉 $m\\sqrt{m^2-3}=9-m^2$ ($\\sqrt{3}<m\\le 3$)이다.\n양변을 제곱하면 $m^2(m^2-3)=81-18m^2+m^4$이므로 $15m^2=81$, 즉 $m^2=\\dfrac{27}{5}$이다.\n(이는 $\\sqrt{3}<m\\le 3$을 만족한다.) 따라서 $5m^2=27$이다.",
    "questionPlan": {
      "reason": "원과 직선의 두 교점이 만드는 활꼴 넓이 일치 조건을 현의 길이 등식으로 푸는 순수 해석기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "이차방정식 근과 차수 낮추기, 무리방정식 제곱 풀이만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원 반지름 $2$와 정점 $(0,6)$을 지나는 직선으로 재구성해 $m^2=\\dfrac{27}{5}$의 정확한 유리수 해를 얻게 했다.",
    "primaryMethod": "$S_1=S_2\\iff \\overline{PQ}^2=\\overline{OQ}^2$을 세우고 $(m^2+1)x_1^2=-8mx_1-12$로 $\\overline{OQ}^2=4mx_1+24$를 유도한다.",
    "decisiveStep": "$m\\sqrt{m^2-3}=9-m^2$을 양변 제곱해 $15m^2=81$, $5m^2=27$을 구한다.",
    "crossConceptKeys": [
      "CC_COORD_DISTANCE",
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-069",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_CHORD_LENGTH"
  }
];
