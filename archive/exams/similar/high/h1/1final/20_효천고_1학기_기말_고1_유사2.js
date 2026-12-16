window.examTitle = "20_효천고_1학기_기말_고1_유사2";
window.examDisplayTitle = "2020 효천고 1학기 기말고사 고1 수학 유사2";
window.examMeta = {
  "stem": "20_효천고_1학기_기말_고1_유사2",
  "sourceArchiveFile": "original/high/h1/1final/20_효천고_1학기_기말_고1_기출.js",
  "examFolder": "1final",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 23,
  "totalScore": 100.0,
  "ans_seq": [
    2,
    3,
    3,
    4,
    3,
    1,
    5,
    2,
    1,
    2,
    4,
    1,
    4,
    1,
    5,
    4,
    3,
    5,
    5
  ]
};
window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 5.0,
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
    "category": "항등식과 나머지정리",
    "tags": [
      "객관식",
      "나머지정리",
      "다항식"
    ],
    "content": "다항식 $P(x)=x^3+ax^2-3x+4$를 $x-2$로 나누었을 때의 나머지가 $10$일 때, $P(x)$를 $x+1$로 나누었을 때의 나머지는? [5점]",
    "choices": [
      "$5$",
      "$7$",
      "$9$",
      "$11$",
      "$13$"
    ],
    "answer": "②",
    "solution": "나머지정리에 의하여 $P(2)=10$이므로\n$$2^3+a\\cdot 2^2-3\\cdot 2+4=10 \\implies 4a+6=10 \\implies a=1$$\n따라서 $P(x)=x^3+x^2-3x+4$이고, $x+1$로 나누었을 때의 나머지는\n$$P(-1)=(-1)^3+(-1)^2-3(-1)+4=-1+1+3+4=7$$\n정답은 ②이다.",
    "questionPlan": {
      "reason": "나머지정리를 2회 적용해 미정계수와 나머지를 구하는 순수 대수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "나머지정리 대입만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 나머지 계산에서 미정계수 $a$를 먼저 구한 뒤 다른 일차식으로 나눈 나머지를 구하게 했다.",
    "primaryMethod": "나머지정리 $P(2)=10$으로 $a=1$을 구한 뒤 $P(-1)$을 계산한다.",
    "decisiveStep": "$P(-1)=-1+1+3+4=7$을 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-009",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 5.1,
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
    "content": "부등식 $|x-1|+|x+3|<8$을 만족시키는 모든 정수 $x$의 개수는? [5.1점]",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "③",
    "solution": "구간을 $x<-3$, $-3\\le x<1$, $x\\ge 1$로 나누어 푼다.\n① $x<-3$일 때: $-(x-1)-(x+3)<8 \\implies -2x-2<8 \\implies x>-5$이므로 $-5<x<-3$\n② $-3\\le x<1$일 때: $-(x-1)+(x+3)<8 \\implies 4<8$이므로 $-3\\le x<1$\n③ $x\\ge 1$일 때: $(x-1)+(x+3)<8 \\implies 2x+2<8 \\implies x<3$이므로 $1\\le x<3$\n①, ②, ③을 종합하면 $-5<x<3$이고, 이를 만족시키는 정수 $x$는 $-4,-3,-2,-1,0,1,2$의 $7$개다.\n정답은 ③이다.",
    "questionPlan": {
      "reason": "절댓값 기호 두 개를 포함한 일차부등식을 구간별로 풀어 정수 개수를 구하는 순수 대수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "세 구간 분기와 일차부등식 풀이만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부등식 해의 구간 대신 해집합 안의 정수 개수를 묻도록 목표를 전환했다.",
    "primaryMethod": "$x=-3, 1$을 경계로 세 구간으로 나누어 해 $-5<x<3$을 구한다.",
    "decisiveStep": "$-5<x<3$ 안의 정수 $7$개를 센다.",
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
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 4.9,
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
      "양수"
    ],
    "content": "두 점 $A(1,a)$, $B(5,-1)$ 사이의 거리가 $4\\sqrt{2}$일 때, 양수 $a$의 값은? [4.9점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "③",
    "solution": "두 점 $A(1,a)$, $B(5,-1)$ 사이의 거리가 $4\\sqrt{2}$이므로\n$$\\sqrt{(5-1)^2+(-1-a)^2}=4\\sqrt{2}$$\n양변을 제곱하면 $16+(a+1)^2=32$, 즉 $(a+1)^2=16$이다.\n따라서 $a+1=4$ 또는 $a+1=-4$이므로 $a=3$ 또는 $a=-5$이다.\n$a>0$이므로 양수 $a$의 값은 $3$이다.\n정답은 ③이다.",
    "questionPlan": {
      "reason": "두 점 사이의 거리가 주어졌을 때 좌표의 미지수를 구하는 순수 해석기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "두 점 사이 거리 공식과 제곱근 풀이만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 거리 계산에서 거리가 주어졌을 때 양수 좌표를 역산하는 구조로 전환했다.",
    "primaryMethod": "거리 공식 $(5-1)^2+(a+1)^2=32$에서 $(a+1)^2=16$을 얻는다.",
    "decisiveStep": "양수 조건으로 $a=3$을 선택한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-053",
    "problemTypeKey": "PT_COORD_DISTANCE",
    "templateKey": "TPL_COORD_DISTANCE_DIRECT"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 5.2,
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
      "좌표"
    ],
    "content": "좌표평면 위의 두 점 $A(-3,5)$, $B(7,-5)$에 대하여 선분 $AB$를 $3:2$로 내분하는 점을 $P(a,b)$라 할 때, $a-b$의 값은? [5.2점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "④",
    "solution": "선분 $AB$를 $3:2$로 내분하는 점 $P(a,b)$의 좌표는\n$$a=\\dfrac{3\\cdot 7+2\\cdot(-3)}{3+2}=\\dfrac{15}{5}=3,\\quad b=\\dfrac{3\\cdot(-5)+2\\cdot 5}{3+2}=\\dfrac{-5}{5}=-1$$\n따라서 $a-b=3-(-1)=4$이다.\n정답은 ④이다.",
    "questionPlan": {
      "reason": "내분점 공식을 이용해 좌표의 차를 구하는 순수 해석기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "내분점 공식 대입만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 좌표 선택 대신 내분점 좌표 $(a,b)$에서 $a-b$를 구하게 했다.",
    "primaryMethod": "내분점 공식으로 $a=3, b=-1$을 구한다.",
    "decisiveStep": "$a-b=3-(-1)=4$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-055",
    "problemTypeKey": "PT_COORD_SECTION",
    "templateKey": "TPL_SECTION_INTERNAL"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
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
      "직선의 방정식",
      "기울기",
      "절편"
    ],
    "content": "두 점 $(1,-2)$, $(-1,4)$를 지나는 직선의 $x$절편과 $y$절편의 합은? [4.8점]",
    "choices": [
      "$\\dfrac{2}{3}$",
      "$1$",
      "$\\dfrac{4}{3}$",
      "$\\dfrac{5}{3}$",
      "$2$"
    ],
    "answer": "③",
    "solution": "두 점 $(1,-2)$, $(-1,4)$를 지나는 직선의 기울기는 $\\dfrac{4-(-2)}{-1-1}=-3$이다.\n점 $(1,-2)$를 지나고 기울기가 $-3$인 직선의 방정식은\n$$y+2=-3(x-1) \\implies y=-3x+1$$\n따라서 $x$절편은 $\\dfrac{1}{3}$, $y$절편은 $1$이므로 두 절편의 합은 $\\dfrac{1}{3}+1=\\dfrac{4}{3}$이다.\n정답은 ③이다.",
    "questionPlan": {
      "reason": "두 점을 지나는 직선의 방정식을 세워 두 절편의 합을 구하는 순수 해석기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "기울기와 직선 방정식 계산만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 직선 방정식 고르기에서 두 점으로 직선을 세우고 $x$절편과 $y$절편의 합을 구하게 했다.",
    "primaryMethod": "두 점으로 기울기 $-3$을 구해 직선 $y=-3x+1$을 세운다.",
    "decisiveStep": "$x$절편 $\\dfrac{1}{3}$과 $y$절편 $1$을 더한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-060",
    "problemTypeKey": "PT_LINE_EQUATION",
    "templateKey": "TPL_LINE_TWO_POINTS"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 5.3,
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
      "평행"
    ],
    "content": "점 $(2,-3)$을 지나고 직선 $3x-y+4=0$에 평행한 직선이 점 $(4,k)$를 지날 때, 상수 $k$의 값은? [5.3점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "①",
    "solution": "직선 $3x-y+4=0$, 즉 $y=3x+4$에 평행한 직선의 기울기는 $3$이다.\n점 $(2,-3)$을 지나고 기울기가 $3$인 직선의 방정식은\n$$y+3=3(x-2) \\implies y=3x-9$$\n이 직선이 점 $(4,k)$를 지나므로 $k=3\\cdot 4-9=3$이다.\n정답은 ①이다.",
    "questionPlan": {
      "reason": "평행한 직선의 방정식을 세워 지나는 점의 y좌표를 구하는 순수 해석기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "기울기 추출과 점 대입만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선의 방정식을 세운 뒤 지나는 점 $(4,k)$의 좌표를 구하는 단계를 추가했다.",
    "primaryMethod": "평행 조건에서 기울기 $3$을 얻어 직선 $y=3x-9$를 구한다.",
    "decisiveStep": "$x=4$를 대입해 $k=3$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-061",
    "problemTypeKey": "PT_LINE_RELATION",
    "templateKey": "TPL_RELATION_PARALLEL_PARAMETER"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 4.7,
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
      "점과 직선 사이의 거리"
    ],
    "content": "점 $(1,a)$와 직선 $4x+3y-2=0$ 사이의 거리가 $2$일 때, 모든 실수 $a$의 값의 합은? [4.7점]",
    "choices": [
      "$-\\dfrac{8}{3}$",
      "$-\\dfrac{7}{3}$",
      "$-2$",
      "$-\\dfrac{5}{3}$",
      "$-\\dfrac{4}{3}$"
    ],
    "answer": "⑤",
    "solution": "점 $(1,a)$와 직선 $4x+3y-2=0$ 사이의 거리가 $2$이므로\n$$\\dfrac{|4\\cdot 1+3a-2|}{\\sqrt{4^2+3^2}}=2 \\implies \\dfrac{|3a+2|}{5}=2 \\implies |3a+2|=10$$\n따라서 $3a+2=10$ 또는 $3a+2=-10$이므로 $a=\\dfrac{8}{3}$ 또는 $a=-4$이다.\n그러므로 모든 실수 $a$의 값의 합은 $\\dfrac{8}{3}+(-4)=-\\dfrac{4}{3}$이다.\n정답은 ⑤이다.",
    "questionPlan": {
      "reason": "점과 직선 사이의 거리가 주어졌을 때 미지 좌표의 합을 구하는 순수 해석기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "점-직선 거리 공식과 절댓값 방정식만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 거리 계산을 거리가 주어졌을 때 미지 좌표 $a$의 합을 구하는 역산형으로 바꾸었다.",
    "primaryMethod": "거리 공식 $\\dfrac{|3a+2|}{5}=2$에서 $|3a+2|=10$을 세운다.",
    "decisiveStep": "$a=\\dfrac{8}{3}, -4$의 합 $-\\dfrac{4}{3}$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-064",
    "problemTypeKey": "PT_POINT_LINE_DISTANCE",
    "templateKey": "TPL_POINT_LINE_DISTANCE_DIRECT"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 5.6,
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
      "일반형"
    ],
    "content": "중심이 $(-2,3)$이고 점 $(1,-1)$을 지나는 원의 방정식이 $x^2+y^2+ax+by+c=0$일 때, 상수 $a, b, c$에 대하여 $a+b+c$의 값은? [5.6점]",
    "choices": [
      "$-16$",
      "$-14$",
      "$-12$",
      "$-10$",
      "$-8$"
    ],
    "answer": "②",
    "solution": "중심이 $(-2,3)$이고 점 $(1,-1)$을 지나는 원의 반지름의 길이 $r$에 대하여\n$$r^2=(1-(-2))^2+(-1-3)^2=3^2+(-4)^2=25$$\n따라서 원의 방정식은 $(x+2)^2+(y-3)^2=25$이다.\n이를 전개하여 일반형으로 고치면\n$$x^2+4x+4+y^2-6y+9=25 \\implies x^2+y^2+4x-6y-12=0$$\n따라서 $a=4$, $b=-6$, $c=-12$이므로 $a+b+c=4+(-6)+(-12)=-14$이다.\n정답은 ②이다.",
    "questionPlan": {
      "reason": "중심과 지나는 점으로 원의 일반형 방정식의 계수 합을 구하는 순수 해석기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "반지름 제곱 계산과 표준형 전개만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반지름 직접 제시 대신 지나는 점 $(1,-1)$을 주고 일반형 계수 합을 구하게 했다.",
    "primaryMethod": "$r^2=3^2+(-4)^2=25$를 구해 $(x+2)^2+(y-3)^2=25$를 전개한다.",
    "decisiveStep": "$a=4, b=-6, c=-12$의 합 $-14$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-067",
    "problemTypeKey": "PT_CIRCLE_EQUATION",
    "templateKey": "TM_CIRCLE_EXISTENCE_CONDITION"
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
      "원",
      "직선",
      "정수"
    ],
    "content": "원 $x^2+y^2=10$과 직선 $y=3x+k$가 만나지 않도록 하는 양의 정수 $k$의 최솟값은? [4.4점]",
    "choices": [
      "$11$",
      "$12$",
      "$13$",
      "$14$",
      "$15$"
    ],
    "answer": "①",
    "solution": "원의 중심 $(0,0)$과 직선 $3x-y+k=0$ 사이의 거리 $d$가 반지름 $r=\\sqrt{10}$보다 커야 하므로\n$$d=\\dfrac{|k|}{\\sqrt{3^2+(-1)^2}}=\\dfrac{|k|}{\\sqrt{10}}>\\sqrt{10} \\implies |k|>10$$\n따라서 $k<-10$ 또는 $k>10$이므로 양의 정수 $k$의 최솟값은 $11$이다.\n정답은 ①이다.",
    "questionPlan": {
      "reason": "원과 직선이 만나지 않을 조건에서 양의 정수 y절편 최솟값을 구하는 순수 해석기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "중심-직선 거리 부등식만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "범위 선택에서 경계 밖의 가장 작은 양의 정수 값을 구하도록 목표를 전환했다.",
    "primaryMethod": "$\\dfrac{|k|}{\\sqrt{10}}>\\sqrt{10}$에서 $|k|>10$을 얻는다.",
    "decisiveStep": "양의 정수 $k$의 최솟값 $11$을 선택한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER",
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-068",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_INTERSECTION_COUNT"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 5.0,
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
      "원점"
    ],
    "content": "직선 $2x-y+3=0$을 $x$축의 방향으로 $a$만큼, $y$축의 방향으로 $2$만큼 평행이동한 직선이 원점을 지날 때, 상수 $a$의 값은? [5점]",
    "choices": [
      "$2$",
      "$\\dfrac{5}{2}$",
      "$3$",
      "$\\dfrac{7}{2}$",
      "$4$"
    ],
    "answer": "②",
    "solution": "직선 $2x-y+3=0$을 $x$축의 방향으로 $a$만큼, $y$축의 방향으로 $2$만큼 평행이동한 직선의 방정식은\n$$2(x-a)-(y-2)+3=0 \\implies 2x-y-2a+5=0$$\n이 직선이 원점 $(0,0)$을 지나므로 $-2a+5=0$에서 $a=\\dfrac{5}{2}$이다.\n정답은 ②이다.",
    "questionPlan": {
      "reason": "직선의 평행이동과 원점 통과 조건으로 이동량을 구하는 순수 해석기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "평행이동 대입과 원점 대입만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 평행이동 식 구하기에서 미지 이동량 $a$와 원점 통과 조건을 결합했다.",
    "primaryMethod": "$x\\to x-a$, $y\\to y-2$를 대입해 평행이동된 직선을 구한다.",
    "decisiveStep": "$(0,0)$을 대입해 $a=\\dfrac{5}{2}$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-074",
    "problemTypeKey": null,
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
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": "H15-SA-02-REMAINDER_FACTOR",
    "category": "항등식과 나머지정리",
    "tags": [
      "객관식",
      "나머지정리",
      "수의 나눗셈"
    ],
    "content": "$29^{15}$을 $30$으로 나누었을 때의 나머지를 $r_1$, $31^{14}$을 $30$으로 나누었을 때의 나머지를 $r_2$라 할 때, $r_1+r_2$의 값은? [3.5점]",
    "choices": [
      "$27$",
      "$28$",
      "$29$",
      "$30$",
      "$31$"
    ],
    "answer": "④",
    "solution": "$x=30$이라 하면 $29^{15}=(x-1)^{15}$이다.\n$(x-1)^{15}=xQ_1(x)+(-1)^{15}=xQ_1(x)-1=x\\{Q_1(x)-1\\}+x-1$이므로 $x=30$을 대입하면 $29^{15}$을 $30$으로 나눈 나머지는 $r_1=30-1=29$이다.\n마찬가지로 $31^{14}=(x+1)^{14}=xQ_2(x)+1^{14}$이므로 $31^{14}$을 $30$으로 나눈 나머지는 $r_2=1$이다.\n따라서 $r_1+r_2=29+1=30$이다.\n정답은 ④이다.",
    "questionPlan": {
      "reason": "다항식의 나머지정리를 수의 거듭제곱 나눗셈 두 경우에 적용하는 순수 대수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "치환 x=30과 나머지정리 음수 나머지 보정만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단일 나눗셈에서 $(x-1)^{15}$(음수 나머지 보정)과 $(x+1)^{14}$ 두 항의 나머지 합을 구하게 했다.",
    "primaryMethod": "$x=30$으로 치환해 $(x-1)^{15}$의 나머지 $-1$을 양의 나머지 $29$로 보정하고 $(x+1)^{14}$의 나머지 $1$을 구한다.",
    "decisiveStep": "$r_1+r_2=29+1=30$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-009",
    "problemTypeKey": null,
    "templateKey": null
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
    "category": "이차방정식",
    "tags": [
      "객관식",
      "이차방정식",
      "근과 계수의 관계"
    ],
    "content": "이차방정식 $x^2-3x+1=0$의 두 근을 $\\alpha, \\beta$라 할 때, $\\dfrac{\\alpha^2}{\\beta}+\\dfrac{\\beta^2}{\\alpha}$의 값은? [3.5점]",
    "choices": [
      "$18$",
      "$21$",
      "$24$",
      "$27$",
      "$30$"
    ],
    "answer": "①",
    "solution": "근과 계수의 관계에 의하여 $\\alpha+\\beta=3$, $\\alpha\\beta=1$이다.\n$$\\dfrac{\\alpha^2}{\\beta}+\\dfrac{\\beta^2}{\\alpha}=\\dfrac{\\alpha^3+\\beta^3}{\\alpha\\beta}=\\dfrac{(\\alpha+\\beta)^3-3\\alpha\\beta(\\alpha+\\beta)}{\\alpha\\beta}$$\n$$=\\dfrac{3^3-3\\cdot 1\\cdot 3}{1}=27-9=18$$\n정답은 ①이다.",
    "questionPlan": {
      "reason": "근과 계수의 관계와 세제곱 곱셈공식 변형으로 분수 대칭식을 구하는 순수 대수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "통분과 세제곱 합 변형 공식 대입만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\alpha^3+\\beta^3$ 직접 계산에서 통분을 거치는 분수 대칭식 $\\dfrac{\\alpha^2}{\\beta}+\\dfrac{\\beta^2}{\\alpha}$로 전환했다.",
    "primaryMethod": "통분해 $\\dfrac{\\alpha^3+\\beta^3}{\\alpha\\beta}$로 바꾼 뒤 근과 계수의 관계를 대입한다.",
    "decisiveStep": "$27-9=18$을 계산한다.",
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
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 3.1,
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
      "연립이차방정식",
      "대칭식",
      "최댓값"
    ],
    "content": "연립방정식 $\\begin{cases}x^2+y^2+x+y=8\\\\x^2+xy+y^2=7\\end{cases}$을 만족시키는 실수 $x, y$에 대하여 $2x+y$의 최댓값은? [3.1점]",
    "choices": [
      "$-1$",
      "$1$",
      "$4$",
      "$5$",
      "$7$"
    ],
    "answer": "④",
    "solution": "$x+y=u$, $xy=v$라 하면 $x^2+y^2=u^2-2v$이므로\n$$\\begin{cases}u^2-2v+u=8\\\\u^2-v=7\\end{cases}$$\n둘째 식에서 $v=u^2-7$을 첫째 식에 대입하면\n$$u^2-2(u^2-7)+u=8 \\implies u^2-u-6=0 \\implies (u-3)(u+2)=0$$\n① $u=3$일 때: $v=3^2-7=2$이므로 $x, y$는 $t^2-3t+2=0$의 두 근 $1, 2$이다. 즉 $(x,y)=(1,2)$ 또는 $(2,1)$이고 $2x+y$의 값은 $4$ 또는 $5$이다.\n② $u=-2$일 때: $v=(-2)^2-7=-3$이므로 $x, y$는 $t^2+2t-3=0$의 두 근 $-3, 1$이다. 즉 $(x,y)=(-3,1)$ 또는 $(1,-3)$이고 $2x+y$의 값은 $-5$ 또는 $-1$이다.\n따라서 $2x+y$의 최댓값은 $5$이다.\n정답은 ④이다.",
    "questionPlan": {
      "reason": "대칭형 연립이차방정식을 합과 곱 치환으로 풀어 일차식의 최댓값을 구하는 순수 대수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "u, v 치환과 이차방정식 근 구하기만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수항을 조정해 두 쌍의 실수해 $(1,2),(2,1)$ 및 $(-3,1),(1,-3)$에서 $2x+y$ 최댓값을 구하게 했다.",
    "primaryMethod": "$u=x+y, v=xy$로 치환해 $u=3, -2$를 구하고 각 경우의 $x, y$ 쌍을 모두 구한다.",
    "decisiveStep": "네 쌍 중 $(2,1)$에서 $2x+y=5$가 최대임을 확인한다.",
    "crossConceptKeys": [
      "CC_SYMMETRIC_POLYNOMIAL"
    ],
    "conditionKeys": [
      "COND_REAL_NUMBER"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-041",
    "problemTypeKey": "PT_H1_SYSTEM_EQUATION",
    "templateKey": "TPL_H1_SYSTEM_DIRECT"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 2.7,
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
    "content": "연립부등식 $\\begin{cases}4x-3<2x+5\\\\3x-2\\ge 2x+a\\end{cases}$를 만족시키는 정수 $x$의 개수가 $4$가 되도록 하는 실수 $a$의 값의 범위는? [2.7점]",
    "choices": [
      "$-3<a\\le -2$",
      "$-3\\le a<-2$",
      "$-2<a\\le -1$",
      "$-4<a\\le -3$",
      "$-3<a<-2$"
    ],
    "answer": "①",
    "solution": "첫 번째 부등식을 풀면 $2x<8 \\implies x<4$이다.\n두 번째 부등식을 풀면 $x\\ge a+2$이다.\n따라서 연립부등식의 해는 $a+2\\le x<4$이다.\n이를 만족시키는 정수 $x$가 $4$개이려면 $x=0, 1, 2, 3$이어야 하므로\n$$-1<a+2\\le 0 \\implies -3<a\\le -2$$\n정답은 ①이다.",
    "questionPlan": {
      "reason": "연립일차부등식의 정수해 개수가 4개가 되는 미지수 범위를 구하는 순수 대수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "일차부등식 풀이와 수직선 경계 판정만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정수해 개수를 $4$개로 늘리고 경계 등호 위치($-3<a\\le -2$)를 정확히 판정하게 했다.",
    "primaryMethod": "공통범위 $a+2\\le x<4$ 안에 정수 $0,1,2,3$이 들어가도록 $-1<a+2\\le 0$을 세운다.",
    "decisiveStep": "$-3<a\\le -2$를 구한다.",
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
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 3.9,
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
      "직각삼각형",
      "각의 이등분선",
      "중선",
      "넓이의 비"
    ],
    "content": "$\\angle C=90^\\circ$이고 $\\overline{BC}=3$, $\\overline{CA}=6$인 직각삼각형 $ABC$에서 변 $BC$의 중점을 $D$라 하고, $\\angle ACB$의 이등분선이 변 $AB$와 만나는 점을 $E$, 선분 $CE$와 선분 $AD$가 만나는 점을 $P$라 하자. 삼각형 $APC$의 넓이를 $S_1$, 삼각형 $BPE$의 넓이를 $S_2$라 할 때, $\\dfrac{S_1}{S_2}$의 값은? [3.9점]",
    "choices": [
      "$1$",
      "$\\dfrac{3}{2}$",
      "$2$",
      "$\\dfrac{5}{2}$",
      "$3$"
    ],
    "answer": "⑤",
    "solution": "점 $C$를 원점 $(0,0)$, 직선 $CB$를 $x$축, 직선 $CA$를 $y$축으로 하는 좌표평면 위에 놓으면 $C(0,0)$, $B(3,0)$, $A(0,6)$이고 중점 $D$의 좌표는 $\\left(\\dfrac{3}{2},0\\right)$이다.\n직선 $AD$의 방정식은 $\\dfrac{x}{3/2}+\\dfrac{y}{6}=1$, 즉 $4x+y=6$이고, 직선 $AB$의 방정식은 $\\dfrac{x}{3}+\\dfrac{y}{6}=1$, 즉 $2x+y=6$이다.\n$\\angle ACB=90^\\circ$의 이등분선 $CE$의 방정식은 $y=x$이다.\n$y=x$와 $AD(4x+y=6)$를 연립하면 $5x=6$에서 $P\\left(\\dfrac{6}{5},\\dfrac{6}{5}\\right)$이고, $y=x$와 $AB(2x+y=6)$를 연립하면 $3x=6$에서 $E(2,2)$이다.\n$\\triangle ACD$의 넓이는 $\\dfrac{1}{2}\\cdot\\dfrac{3}{2}\\cdot 6=\\dfrac{9}{2}$이고 $\\overline{AP}:\\overline{PD}=\\left(6-\\dfrac{6}{5}\\right):\\dfrac{6}{5}=4:1$이므로\n$$S_1=\\dfrac{4}{5}\\triangle ACD=\\dfrac{4}{5}\\cdot\\dfrac{9}{2}=\\dfrac{18}{5}$$\n또한 $\\triangle BCE$의 넓이는 $\\dfrac{1}{2}\\cdot 3\\cdot 2=3$이고 $\\overline{CP}:\\overline{PE}=\\dfrac{6}{5}:\\left(2-\\dfrac{6}{5}\\right)=3:2$이므로\n$$S_2=\\dfrac{2}{5}\\triangle BCE=\\dfrac{2}{5}\\cdot 3=\\dfrac{6}{5}$$\n따라서 $\\dfrac{S_1}{S_2}=\\dfrac{18/5}{6/5}=3$이다.\n정답은 ⑤이다.",
    "questionPlan": {
      "reason": "직각삼각형의 중선과 각의 이등분선 교점으로 분할된 두 삼각형의 넓이 비를 구하는 순수 기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "좌표평면 배치 후 교점 좌표와 넓이 비 계산만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "변의 길이와 직각삼각형 조건을 재설계해 좌표평면 위에서 중선과 각의 이등분선의 넓이 비를 구하게 했다.",
    "primaryMethod": "직각삼각형을 좌표평면에 놓고 교점 $P\\left(\\dfrac{6}{5},\\dfrac{6}{5}\\right)$와 $E(2,2)$를 구한다.",
    "decisiveStep": "높이 비로 $S_1=\\dfrac{18}{5}$, $S_2=\\dfrac{6}{5}$를 구해 $\\dfrac{S_1}{S_2}=3$을 얻는다.",
    "crossConceptKeys": [
      "CC_TRIANGLE_AREA",
      "CC_LINE_INTERSECTION"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-058",
    "problemTypeKey": "PT_COORD_CENTROID",
    "templateKey": "TPL_CENTROID_APPLICATION"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 3.3,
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
    "content": "좌표평면 위의 두 점 $P(3,4)$, $Q(5,12)$에 대하여 $\\angle POQ$의 이등분선이 선분 $PQ$와 만나는 점의 좌표를 $(a,b)$라 할 때, $a+b$의 값은? (단, $O$는 원점이다.) [3.3점]",
    "choices": [
      "$\\dfrac{82}{9}$",
      "$\\dfrac{28}{3}$",
      "$\\dfrac{86}{9}$",
      "$\\dfrac{88}{9}$",
      "$10$"
    ],
    "answer": "④",
    "solution": "$\\overline{OP}=\\sqrt{3^2+4^2}=5$, $\\overline{OQ}=\\sqrt{5^2+12^2}=13$이다.\n삼각형 $OPQ$에서 $\\angle POQ$의 이등분선이 선분 $PQ$와 만나는 점 $(a,b)$는 선분 $PQ$를 $\\overline{OP}:\\overline{OQ}=5:13$으로 내분하는 점이다.\n$$a=\\dfrac{5\\cdot 5+13\\cdot 3}{5+13}=\\dfrac{64}{18}=\\dfrac{32}{9},\\quad b=\\dfrac{5\\cdot 12+13\\cdot 4}{5+13}=\\dfrac{112}{18}=\\dfrac{56}{9}$$\n따라서 $a+b=\\dfrac{32}{9}+\\dfrac{56}{9}=\\dfrac{88}{9}$이다.\n정답은 ④이다.",
    "questionPlan": {
      "reason": "원점 각의 이등분선 정리와 내분점 공식을 결합해 교점의 좌표 합을 구하는 순수 해석기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "두 선분 길이 계산과 내분점 공식 대입만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점 $Q(5,12)$로 피타고라스 쌍을 바꾸고 교점의 두 좌표 합 $a+b$를 구하게 했다.",
    "primaryMethod": "$\\overline{OP}=5$, $\\overline{OQ}=13$을 구해 선분 $PQ$를 $5:13$으로 내분하는 점을 구한다.",
    "decisiveStep": "$a=\\dfrac{32}{9}, b=\\dfrac{56}{9}$에서 $a+b=\\dfrac{88}{9}$를 계산한다.",
    "crossConceptKeys": [
      "CC_INTERNAL_DIVISION"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-055",
    "problemTypeKey": "PT_COORD_SECTION",
    "templateKey": "TPL_SECTION_INTERNAL"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 3.7,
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
      "이등변삼각형",
      "내분점",
      "무게중심"
    ],
    "content": "좌표평면에서 두 점 $A(0,4)$, $B(12,0)$과 제1사분면 위의 점 $C(a,b)$가 $\\overline{AC}=\\overline{BC}$를 만족시킨다. 두 선분 $AC, BC$를 $1:2$로 내분하는 점을 각각 $P, Q$라 할 때, 삼각형 $CPQ$의 무게중심을 $G$라 하자. $\\overline{CG}=\\dfrac{4\\sqrt{10}}{3}$일 때, $a+b$의 값은? [3.7점]",
    "choices": [
      "$16$",
      "$18$",
      "$20$",
      "$22$",
      "$24$"
    ],
    "answer": "③",
    "solution": "선분 $AB$의 중점을 $M$이라 하면 $M(6,2)$이다.\n두 점 $P, Q$는 각각 선분 $AC, BC$를 $1:2$로 내분하는 점이므로 $P=\\dfrac{2A+C}{3}$, $Q=\\dfrac{2B+C}{3}$이다.\n따라서 삼각형 $CPQ$의 무게중심 $G$는\n$$G=\\dfrac{C+P+Q}{3}=\\dfrac{5C+2A+2B}{9}=\\dfrac{5C+4M}{9}$$\n이므로 $\\overline{CG}=\\dfrac{4}{9}\\overline{CM}=\\dfrac{4\\sqrt{10}}{3}$에서 $\\overline{CM}=3\\sqrt{10}$이다.\n한편 $\\overline{AC}=\\overline{BC}$이므로 직선 $CM$은 직선 $AB$와 수직이다.\n직선 $AB$의 기울기는 $\\dfrac{0-4}{12-0}=-\\dfrac{1}{3}$이므로 직선 $CM$의 기울기는 $3$이다.\n점 $C(a,b)$는 제1사분면 위에서 $M(6,2)$로부터 기울기 $3$ 방향으로 거리 $3\\sqrt{10}$만큼 떨어진 점이므로 $a=6+3=9$, $b=2+9=11$이다.\n따라서 $a+b=9+11=20$이다.\n정답은 ③이다.",
    "questionPlan": {
      "mode": "EXEMPT",
      "reason": "두 점의 좌표, 내분비와 무게중심까지의 거리가 주어져 있다."
    },
    "solutionPlan": {
      "reason": "무게중심 벡터 관계와 수직이등분선 기울기를 이용한 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "비율을 $1:2$로 바꾸고 중심 중점-무게중심 비를 유도해 $a+b$를 구하게 했다.",
    "primaryMethod": "$G=\\dfrac{5C+4M}{9}$에서 $\\overline{CM}=3\\sqrt{10}$을 구하고 직선 $AB$의 수직이등분선 기울기 $3$을 이용한다.",
    "decisiveStep": "$C(9,11)$을 구하여 $a+b=20$을 계산한다.",
    "crossConceptKeys": [
      "CC_INTERNAL_DIVISION",
      "CC_LINE_PERPENDICULAR"
    ],
    "conditionKeys": [
      "COND_FIRST_QUADRANT"
    ],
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
    "points": 3.3,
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
    "category": "원의 방정식",
    "tags": [
      "객관식",
      "자취",
      "각의 이등분선",
      "아폴로니오스의 원"
    ],
    "content": "좌표평면 위의 세 점 $A(-1,2)$, $B(2,-4)$, $C(a,b)$를 꼭짓점으로 하는 삼각형 $ABC$에서 $\\angle ACB$의 이등분선이 원점 $O$를 지날 때, 점 $C$의 자취가 놓이는 원의 방정식은? (단, 세 점 $A, B, C$는 한 직선 위에 있지 않다.) [3.3점]",
    "choices": [
      "$(x-2)^2+(y+4)^2=20$",
      "$(x+2)^2+(y-4)^2=10$",
      "$(x+4)^2+(y-2)^2=20$",
      "$(x-1)^2+(y+2)^2=20$",
      "$(x+2)^2+(y-4)^2=20$"
    ],
    "answer": "⑤",
    "solution": "원점 $O(0,0)$은 선분 $AB$ 위에 있고 $\\overline{OA}=\\sqrt{(-1)^2+2^2}=\\sqrt{5}$, $\\overline{OB}=\\sqrt{2^2+(-4)^2}=2\\sqrt{5}$이므로 $\\overline{OA}:\\overline{OB}=1:2$이다.\n$\\angle ACB$의 이등분선이 원점 $O$를 지나므로 각의 이등분선 정리에 의하여 $\\overline{CA}:\\overline{CB}=\\overline{OA}:\\overline{OB}=1:2$이다.\n따라서 $\\overline{CB}^2=4\\overline{CA}^2$이므로 점 $C$의 좌표를 $(x,y)$라 하면\n$$(x-2)^2+(y+4)^2=4\\{(x+1)^2+(y-2)^2\\}$$\n전개하여 정리하면 $x^2-4x+4+y^2+8y+16=4x^2+8x+4+4y^2-16y+16$이므로\n$$3x^2+12x+3y^2-24y=0 \\implies x^2+4x+y^2-8y=0 \\implies (x+2)^2+(y-4)^2=20$$\n직선 $AB$ 위의 두 점은 자취에서 제외한다.\n정답은 ⑤이다.",
    "questionPlan": {
      "mode": "EXEMPT",
      "reason": "두 점과 원점의 좌표로 내분비를 알 수 있다."
    },
    "solutionPlan": {
      "reason": "각의 이등분선 비 CA:CB=1:2로부터 아폴로니오스의 원 방정식을 유도하는 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "선분 $AB$의 좌표를 $1:2$ 비율의 새 좌표로 바꾸어 아폴로니오스의 원 자취를 유도하게 했다.",
    "primaryMethod": "$\\overline{OA}:\\overline{OB}=1:2$에서 $\\overline{CB}=2\\overline{CA}$를 세운다.",
    "decisiveStep": "제곱식을 정리해 $(x+2)^2+(y-4)^2=20$을 얻는다.",
    "crossConceptKeys": [
      "CC_LOCUS"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-053",
    "problemTypeKey": "PT_COORD_DISTANCE",
    "templateKey": "TPL_COORD_DISTANCE_DIRECT"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 3.0,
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
      "이등변삼각형"
    ],
    "content": "좌표평면 위에 원 $C:x^2+y^2=r^2$ ($0<r<5$)과 점 $A(3,4)$가 있다. 점 $A$에서 원 $C$에 그은 접선 $l$이 원 $C$와 만나는 접점을 $P$라 하고, 점 $P$를 지나고 직선 $l$에 수직인 직선이 원 $C$와 만나는 다른 한 점을 $Q$라 하자. 삼각형 $APQ$가 이등변삼각형이 되도록 하는 제4사분면 위의 점 $P(a,b)$에 대하여 $a+b$의 값은? [3점]",
    "choices": [
      "$\\dfrac{1}{5}$",
      "$\\dfrac{3}{5}$",
      "$1$",
      "$\\dfrac{7}{5}$",
      "$\\dfrac{9}{5}$"
    ],
    "answer": "⑤",
    "solution": "접선 $l$과 반지름 $\\overline{OP}$는 수직이므로 점 $P$를 지나고 $l$에 수직인 직선은 원점 $O$를 지나며 선분 $PQ$는 지름이다. 따라서 $\\overline{PQ}=2r$이고 $\\angle APQ=90^\\circ$이다.\n직각삼각형 $APQ$가 이등변삼각형이 되려면 $\\overline{AP}=\\overline{PQ}=2r$이어야 한다.\n직각삼각형 $OAP$에서 $\\overline{OA}=\\sqrt{3^2+4^2}=5$이므로 피타고라스 정리에 의해\n$$5^2=r^2+(2r)^2=5r^2 \\implies r^2=5$$\n점 $P(a,b)$에서의 접선 $ax+by=5$가 점 $A(3,4)$를 지나므로 $3a+4b=5$이고, $a^2+b^2=5$이다.\n$a=\\dfrac{5-4b}{3}$를 대입하면 $(5-4b)^2+9b^2=45 \\implies 25b^2-40b-20=0 \\implies (5b+2)(b-2)=0$이다.\n점 $P$는 제4사분면 위의 점이므로 $b<0$에서 $b=-\\dfrac{2}{5}$이고, $a=\\dfrac{5-4(-2/5)}{3}=\\dfrac{11}{5}$이다.\n따라서 $a+b=\\dfrac{11}{5}-\\dfrac{2}{5}=\\dfrac{9}{5}$이다.\n정답은 ⑤이다.",
    "questionPlan": {
      "reason": "원 밖의 점에서 그은 접선과 지름이 이루는 직각이등변삼각형 조건으로 접점 좌표를 구하는 순수 해석기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "피타고라스 정리로 반지름을 구한 뒤 접선과 원의 방정식을 연립하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점 $A(3,4)$와 제4사분면 접점 조건을 새로 부여하여 접점 $P(a,b)$를 구하게 했다.",
    "primaryMethod": "$5^2=r^2+(2r)^2$에서 $r^2=5$를 구하고 $3a+4b=5$와 $a^2+b^2=5$를 연립한다.",
    "decisiveStep": "제4사분면 조건 $b<0$으로 $P\\left(\\dfrac{11}{5},-\\dfrac{2}{5}\\right)$를 확정한다.",
    "crossConceptKeys": [
      "CC_PYTHAGOREAN"
    ],
    "conditionKeys": [
      "COND_FOURTH_QUADRANT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-070",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_AT_POINT"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "서술형 1",
    "displayNo": "서술형 1",
    "sourceOrdinal": 20,
    "points": 5.0,
    "questionType": "서술형",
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
      "서술형",
      "대칭이동",
      "평행이동",
      "합성 변환"
    ],
    "content": "두 방정식 $f(x,y)=0$, $g(x,y)=0$이 나타내는 도형이 각각 세 꼭짓점이 $(1,0)$, $(3,0)$, $(3,2)$인 삼각형과 세 꼭짓점이 $(-4,2)$, $(-6,2)$, $(-6,4)$인 삼각형일 때, $g(x,y)=f(-x+a, y+b)$이다. 상수 $a, b$에 대하여 $a+b$의 값을 구하시오. [5점]",
    "choices": [],
    "answer": "$-5$",
    "solution": "$f(x,y)=0$이 나타내는 삼각형의 세 꼭짓점은 $(1,0), (3,0), (3,2)$이고, $g(x,y)=0$이 나타내는 삼각형의 세 꼭짓점은 $(-4,2), (-6,2), (-6,4)$이다.\n관계식 $g(x,y)=f(-x+a, y+b)$에서 도형 $f$ 위의 점 $(u,v)$는 도형 $g$ 위의 점 $(x,y)$에 대하여\n$$u=-x+a,\\quad v=y+b \\implies x=a-u,\\quad y=v-b$$\n를 만족한다.\n점 $(1,0)$이 $(-4,2)$에 대응하므로 $-4=a-1$, $2=0-b$에서 $a=-3$, $b=-2$이다.\n다른 두 꼭짓점 $(3,0)\\mapsto(-6,2)$, $(3,2)\\mapsto(-6,4)$도 같은 변환을 만족하므로 $a=-3, b=-2$가 맞다.\n따라서 $a+b=-3+(-2)=-5$이다.",
    "questionPlan": {
      "mode": "EXEMPT",
      "reason": "두 삼각형의 여섯 꼭짓점 좌표를 발문에 직접 제시하였다."
    },
    "solutionPlan": {
      "reason": "그림의 대응 꼭짓점 좌표를 읽어 변환식 u=-x+a, v=y+b에 대입하는 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부호 반전 축을 $y$축 대칭($-x+a$)으로 바꾸어 새로운 대응 꼭짓점에서 $a, b$를 찾게 했다.",
    "primaryMethod": "그림에서 두 삼각형의 대응 꼭짓점을 읽고 $u=-x+a, v=y+b$에 대입한다.",
    "decisiveStep": "$a=-3, b=-2$를 구해 $a+b=-5$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-078",
    "problemTypeKey": "PT_MOVE_COMPOSITE",
    "templateKey": null
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "서술형 2",
    "displayNo": "서술형 2",
    "sourceOrdinal": 21,
    "points": 5.0,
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
      "직각이등변삼각형",
      "최댓값"
    ],
    "content": "좌표평면 위의 두 점 $A(0,t)$, $B(2,0)$과 점 $C$에 대하여 $-2\\le t\\le 2$이다. 삼각형 $ABC$가 $\\angle ACB=90^\\circ$이고 $\\overline{AC}=\\overline{BC}$를 만족시킬 때, 가능한 모든 점 $C$에 대하여 $\\overline{OC}$의 최댓값을 구하고 풀이과정을 쓰시오. (단, $O$는 원점이다.) [5점]",
    "choices": [],
    "answer": "$2\\sqrt{2}$",
    "solution": "선분 $AB$의 중점을 $M$이라 하면 $M\\left(1,\\dfrac{t}{2}\\right)$이고, $\\triangle ABC$는 $\\angle ACB=90^\\circ$인 직각이등변삼각형이므로 $\\overline{CM}\\perp\\overline{AB}$이고 $\\overline{CM}=\\overline{AM}=\\overline{BM}$이다.\n벡터 $\\overrightarrow{MA}=\\left(-1,\\dfrac{t}{2}\\right)$를 $90^\\circ$ 회전하면 $\\overrightarrow{MC}=\\left(\\dfrac{t}{2},1\\right)$ 또는 $\\left(-\\dfrac{t}{2},-1\\right)$이다.\n① $C_1=\\left(1+\\dfrac{t}{2},\\;1+\\dfrac{t}{2}\\right)$일 때: $\\overline{OC_1}=\\sqrt{2}\\left|1+\\dfrac{t}{2}\\right|$이므로 $-2\\le t\\le 2$에서 $t=2$일 때 최댓값 $2\\sqrt{2}$를 갖는다.\n② $C_2=\\left(1-\\dfrac{t}{2},\\;\\dfrac{t}{2}-1\\right)$일 때: $\\overline{OC_2}=\\sqrt{2}\\left|1-\\dfrac{t}{2}\\right|$이므로 $-2\\le t\\le 2$에서 $t=-2$일 때 최댓값 $2\\sqrt{2}$를 갖는다.\n따라서 $\\overline{OC}$의 최댓값은 $2\\sqrt{2}$이다.",
    "questionPlan": {
      "reason": "움직이는 선분 AB를 빗변으로 하는 직각이등변삼각형 꼭짓점 C의 원점 거리 최댓값을 구하는 순수 해석기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "중점 회전 대칭과 t 구간 최댓값 판정만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "좌표와 $t$ 구간을 $(-2\\le t\\le 2)$로 재설정해 두 대칭 위치 $C_1, C_2$ 모두의 최댓값을 비교하게 했다.",
    "primaryMethod": "선분 $AB$의 중점 $M$에서 수직 거리 $\\overline{CM}=\\overline{MA}$로 두 점 $C_1, C_2$의 좌표를 $t$로 나타낸다.",
    "decisiveStep": "$-2\\le t\\le 2$에서 $\\overline{OC}$의 최댓값 $2\\sqrt{2}$를 구한다.",
    "crossConceptKeys": [
      "CC_MIDPOINT",
      "CC_COORD_DISTANCE"
    ],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-058",
    "problemTypeKey": "PT_COORD_CENTROID",
    "templateKey": "TPL_CENTROID_APPLICATION"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "서술형 3",
    "displayNo": "서술형 3",
    "sourceOrdinal": 22,
    "points": 5.0,
    "questionType": "서술형",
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
      "서술형",
      "평행이동",
      "대칭이동",
      "교점"
    ],
    "content": "직선 $l:y=ax-4$를 $x$축의 방향으로 $1$만큼, $y$축의 방향으로 $-2$만큼 평행이동한 후, 직선 $y=x$에 대하여 대칭이동한 직선을 $l'$이라 하자. 두 직선 $l, l'$이 $y$축 위의 한 점에서 만날 때, 상수 $a$의 값을 구하고 풀이과정을 쓰시오. [5점]",
    "choices": [],
    "answer": "$-\\dfrac{6}{5}$",
    "solution": "직선 $l:y=ax-4$를 $x$축의 방향으로 $1$만큼, $y$축의 방향으로 $-2$만큼 평행이동하면\n$$y+2=a(x-1)-4 \\implies y=ax-a-6$$\n이를 직선 $y=x$에 대하여 대칭이동하면 $x$와 $y$를 서로 바꾸어\n$$l': x=ay-a-6$$\n두 직선 $l, l'$이 $y$축 위의 한 점에서 만나므로 직선 $l$의 $y$절편 $(0,-4)$를 직선 $l'$도 지나야 한다.\n$x=0, y=-4$를 $l'$에 대입하면\n$$0=-4a-a-6 \\implies 5a=-6 \\implies a=-\\dfrac{6}{5}$$",
    "questionPlan": {
      "reason": "직선의 평행이동과 y=x 대칭이동 후 y축 위 교점 조건으로 기울기를 구하는 순수 해석기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "이동식 변환과 y절편 대입만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기울기 $a$가 분수값 $-\\dfrac{6}{5}$가 되도록 이동량과 절편을 재설계했다.",
    "primaryMethod": "평행이동과 $y=x$ 대칭이동을 순서대로 적용해 직선 $l': x=ay-a-6$을 구한다.",
    "decisiveStep": "직선 $l$의 $y$절편 $(0,-4)$를 $l'$에 대입해 $a=-\\dfrac{6}{5}$를 구한다.",
    "crossConceptKeys": [
      "CC_LINE_INTERSECTION"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-078",
    "problemTypeKey": "PT_MOVE_COMPOSITE",
    "templateKey": null
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "서술형 4",
    "displayNo": "서술형 4",
    "sourceOrdinal": 23,
    "points": 5.0,
    "questionType": "서술형",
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
      "서술형",
      "원",
      "접선",
      "삼각형의 넓이"
    ],
    "content": "좌표평면 위의 세 점 $O(0,0)$, $A(3,-4)$, $B(5,0)$을 지나는 원 $C$에 대하여, 원 $C$ 위의 점 $O$에서의 접선을 $l_1$이라 하자. 두 삼각형 $OAB$와 $OPB$의 넓이가 같게 되는 직선 $l_1$ 위의 제3사분면의 점을 $P$, 점 $P$에서 $x$축에 내린 수선의 발을 $Q$라 할 때, $\\overline{QO}$의 길이를 구하고 풀이과정을 쓰시오. [5점]",
    "choices": [],
    "answer": "$2$",
    "solution": "세 점 $O(0,0)$, $A(3,-4)$, $B(5,0)$을 지나는 원 $C$의 방정식을 $x^2+y^2+Ax+By=0$이라 하자.\n$B(5,0)$을 대입하면 $25+5A=0$에서 $A=-5$이다.\n$A(3,-4)$를 대입하면 $9+16-15-4B=0$에서 $B=\\dfrac{5}{2}$이다.\n따라서 원 $C$의 방정식은 $x^2+y^2-5x+\\dfrac{5}{2}y=0$이고 중심은 $\\left(\\dfrac{5}{2},-\\dfrac{5}{4}\\right)$이다.\n원점 $O(0,0)$과 중심을 잇는 직선의 기울기가 $-\\dfrac{1}{2}$이므로 점 $O$에서의 접선 $l_1$의 기울기는 $2$, 즉 방정식은 $y=2x$이다.\n두 삼각형 $OAB$와 $OPB$는 밑변 $OB$를 공유하므로 넓이가 같으려면 두 점 $A, P$에서 $x$축까지의 거리가 같아야 한다.\n점 $A(3,-4)$의 $y$좌표가 $-4$이고 점 $P$는 제3사분면 위의 점이므로 점 $P$의 $y$좌표는 $-4$이다.\n점 $P$는 직선 $y=2x$ 위의 점이므로 $x=-2$이고, 따라서 $P(-2,-4)$, $Q(-2,0)$이므로 $\\overline{QO}=2$이다.",
    "questionPlan": {
      "reason": "세 점을 지나는 원의 원점 접선과 밑변 공유 삼각형 넓이 등적 조건을 결합한 순수 해석기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "원의 방정식 결정, 원점 접선, 등적 조건 높이 일치만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원 위의 세 점을 새롭게 설정하고 등적 조건과 제3사분면 수선의 발 길이를 구하게 했다.",
    "primaryMethod": "원 $x^2+y^2-5x+\\dfrac{5}{2}y=0$을 구해 원점 접선 $l_1: y=2x$를 얻는다.",
    "decisiveStep": "$\\triangle OAB=\\triangle OPB$에서 $y_P=-4$를 얻어 $P(-2,-4)$, $\\overline{QO}=2$를 구한다.",
    "crossConceptKeys": [
      "CC_TRIANGLE_AREA"
    ],
    "conditionKeys": [
      "COND_THIRD_QUADRANT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-070",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_AT_POINT"
  }
];
