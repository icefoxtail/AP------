window.examTitle = "20_순천여고_1학기_기말_고1_유사2";
window.examDisplayTitle = "2020 순천여고 1학기 기말고사 고1 수학 유사2";
window.examMeta = {
  "stem": "20_순천여고_1학기_기말_고1_유사2",
  "sourceArchiveFile": "original/high/h1/1final/20_순천여고_1학기_기말_고1_기출.js",
  "examFolder": "1final",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 23,
  "totalScore": 100.0,
  "ans_seq": [
    3,
    3,
    1,
    3,
    4,
    5,
    1,
    5,
    2,
    3,
    4,
    4,
    5,
    5,
    2,
    4,
    2,
    2,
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
    "points": 3.6,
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
      "수직선",
      "중점",
      "거리"
    ],
    "content": "수직선 위의 두 점 $A(2)$, $B(a)$에 대하여 선분 $AB$의 중점 $M$과 점 $C(-1)$ 사이의 거리가 $4$가 되도록 하는 모든 실수 $a$의 값의 합은? (3.6점)",
    "choices": [
      "$-12$",
      "$-10$",
      "$-8$",
      "$-6$",
      "$-4$"
    ],
    "answer": "③",
    "solution": "선분 $AB$의 중점 $M$의 좌표는 $\\dfrac{a+2}{2}$이다.\n점 $M$과 점 $C(-1)$ 사이의 거리가 $4$이므로\n$$\\left|\\dfrac{a+2}{2}-(-1)\\right|=4 \\implies \\left|\\dfrac{a+4}{2}\\right|=4 \\implies |a+4|=8$$\n따라서 $a+4=8$ 또는 $a+4=-8$이므로 $a=4$ 또는 $a=-12$이다.\n그러므로 모든 실수 $a$의 값의 합은 $4+(-12)=-8$이다.\n정답은 ③이다.",
    "questionPlan": {
      "reason": "수직선 위 중점과 다른 정점 사이의 거리 조건을 절댓값 방정식으로 푸는 순수 대수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "중점 좌표와 절댓값 방정식 풀이만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 두 점 거리에서 중점 좌표와 제3의 점 사이의 거리 조건으로 결합했다.",
    "primaryMethod": "중점 $M\\left(\\dfrac{a+2}{2}\\right)$과 $C(-1)$의 거리를 $|a+4|=8$로 세운다.",
    "decisiveStep": "두 해 $a=4, -12$를 구해 합산한다.",
    "crossConceptKeys": [
      "CC_MIDPOINT"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-053",
    "problemTypeKey": "PT_COORD_DISTANCE",
    "templateKey": "TPL_COORD_DISTANCE_DIRECT"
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
      "직선",
      "수직",
      "계수"
    ],
    "content": "점 $(-1,4)$를 지나고 직선 $x-2y+3=0$과 수직인 직선의 방정식이 $ax+y+b=0$일 때, 상수 $a, b$에 대하여 $a+b$의 값은? (3.6점)",
    "choices": [
      "$-2$",
      "$-1$",
      "$0$",
      "$1$",
      "$2$"
    ],
    "answer": "③",
    "solution": "직선 $x-2y+3=0$의 기울기는 $\\dfrac{1}{2}$이므로 이에 수직인 직선의 기울기는 $-2$이다.\n점 $(-1,4)$를 지나고 기울기가 $-2$인 직선의 방정식은\n$$y-4=-2(x+1) \\implies 2x+y-2=0$$\n따라서 $a=2$, $b=-2$이므로 $a+b=0$이다.\n정답은 ③이다.",
    "questionPlan": {
      "reason": "주어진 직선에 수직이고 한 점을 지나는 직선의 방정식 계수를 구하는 순수 해석기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "기울기 수직 조건과 점-기울기 식 정리만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 기울기 제시 대신 수직인 직선의 방정식에서 기울기를 추출하게 했다.",
    "primaryMethod": "직선 $x-2y+3=0$의 기울기 $\\dfrac{1}{2}$에서 수직 기울기 $-2$를 구한다.",
    "decisiveStep": "$2x+y-2=0$에서 $a=2, b=-2$를 얻어 $a+b=0$을 계산한다.",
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
      "중심",
      "반지름"
    ],
    "content": "두 점 $A(-2,3)$, $B(4,-1)$을 지름의 양 끝점으로 하는 원의 중심의 좌표를 $(a,b)$, 반지름의 길이를 $r$이라 할 때, $a+b+r^2$의 값은? (3.6점)",
    "choices": [
      "$15$",
      "$16$",
      "$17$",
      "$18$",
      "$19$"
    ],
    "answer": "①",
    "solution": "원의 중심은 선분 $AB$의 중점이므로\n$$(a,b)=\\left(\\dfrac{-2+4}{2},\\;\\dfrac{3+(-1)}{2}\\right)=(1,1)$$\n반지름의 길이 $r$은 중심 $(1,1)$과 점 $B(4,-1)$ 사이의 거리이므로\n$$r^2=(4-1)^2+(-1-1)^2=9+4=13$$\n따라서 $a+b+r^2=1+1+13=15$이다.\n정답은 ①이다.",
    "questionPlan": {
      "reason": "지름 양 끝점으로 원의 중심과 반지름 제곱을 구해 합산하는 순수 해석기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "중점 공식과 두 점 사이 거리 제곱 계산만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원의 방정식 선택에서 중심 좌표와 반지름 제곱의 합 $a+b+r^2$을 구하도록 전환했다.",
    "primaryMethod": "선분 $AB$의 중점 $(1,1)$을 구하고 한 끝점까지의 거리 제곱 $r^2=13$을 계산한다.",
    "decisiveStep": "$a+b+r^2=1+1+13=15$를 구한다.",
    "crossConceptKeys": [
      "CC_MIDPOINT",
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
    "subUnitKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "conceptClusterKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "category": "두 직선의 평행과 수직",
    "tags": [
      "객관식",
      "직선",
      "평행",
      "일치"
    ],
    "content": "두 직선 $ax+2y+3=0$과 $8x+ay-6=0$이 서로 평행할 때의 $a$의 값과, 서로 일치할 때의 $a$의 값의 차는? (단, 평행할 때의 $a$의 값에서 일치할 때의 $a$의 값을 뺀다.) (3.6점)",
    "choices": [
      "$0$",
      "$4$",
      "$8$",
      "$12$",
      "$16$"
    ],
    "answer": "③",
    "solution": "$\\dfrac{a}{8}=\\dfrac{2}{a}$에서 $a^2=16$이므로 $a=4$ 또는 $a=-4$이다.\n① $a=4$일 때: $\\dfrac{4}{8}=\\dfrac{2}{4}=\\dfrac{1}{2}\\neq\\dfrac{3}{-6}=-\\dfrac{1}{2}$이므로 두 직선은 서로 평행하다.\n② $a=-4$일 때: $\\dfrac{-4}{8}=\\dfrac{2}{-4}=\\dfrac{3}{-6}=-\\dfrac{1}{2}$이므로 두 직선은 서로 일치한다.\n따라서 평행할 때의 값 $4$에서 일치할 때의 값 $-4$를 빼면 $4-(-4)=8$이다.\n정답은 ③이다.",
    "questionPlan": {
      "reason": "일반형 두 직선의 평행 조건과 일치 조건을 구분해 두 매개변수 값의 차를 구하는 순수 해석기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "일반형 계수 비 판별만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행과 일치를 모두 구별해 두 경우의 $a$ 값의 차를 구하도록 확장했다.",
    "primaryMethod": "$\\dfrac{a}{8}=\\dfrac{2}{a}$에서 $a=\\pm 4$를 얻고 상수항 비 $\\dfrac{3}{-6}$과 비교해 평행·일치를 구분한다.",
    "decisiveStep": "평행($a=4$)과 일치($a=-4$)의 차 $4-(-4)=8$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-061",
    "problemTypeKey": "PT_LINE_RELATION",
    "templateKey": "TPL_RELATION_PARALLEL_PARAMETER"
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
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-DISTANCE_ANGLE",
    "conceptClusterKey": "H15-SA-10-DISTANCE_ANGLE",
    "category": "점과 직선 사이의 거리",
    "tags": [
      "객관식",
      "평행한 두 직선",
      "거리"
    ],
    "content": "평행한 두 직선 $5x+12y-7=0$, $5x+12y+k=0$ 사이의 거리가 $2$일 때, 모든 실수 $k$의 값의 합은? (3.6점)",
    "choices": [
      "$-20$",
      "$-18$",
      "$-16$",
      "$-14$",
      "$-12$"
    ],
    "answer": "④",
    "solution": "평행한 두 직선 사이의 거리 공식에 의하여\n$$\\dfrac{|k-(-7)|}{\\sqrt{5^2+12^2}}=2 \\implies \\dfrac{|k+7|}{13}=2 \\implies |k+7|=26$$\n따라서 $k+7=26$ 또는 $k+7=-26$이므로 $k=19$ 또는 $k=-33$이다.\n그러므로 모든 실수 $k$의 값의 합은 $19+(-33)=-14$이다.\n정답은 ④이다.",
    "questionPlan": {
      "reason": "평행한 두 직선 사이의 거리가 주어졌을 때 미지 상수항의 합을 구하는 순수 해석기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "평행선 거리 공식과 절댓값 방정식 풀이만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 거리 계산을 거리가 주어졌을 때 미지 상수 $k$의 합을 역산하는 구조로 전환했다.",
    "primaryMethod": "거리 공식 $\\dfrac{|k+7|}{13}=2$에서 $|k+7|=26$을 세운다.",
    "decisiveStep": "$k=19, -33$의 합 $-14$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-064",
    "problemTypeKey": "PT_POINT_LINE_DISTANCE",
    "templateKey": "TPL_POINT_LINE_DISTANCE_DIRECT"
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
      "같은 거리에 있는 점"
    ],
    "content": "직선 $y=2x-3$ 위의 점 $P(a,b)$에서 두 점 $A(-1,2)$, $B(3,4)$에 이르는 거리가 같을 때, $a+b$의 값은? (3.8점)",
    "choices": [
      "$-1$",
      "$0$",
      "$1$",
      "$2$",
      "$3$"
    ],
    "answer": "⑤",
    "solution": "점 $P(a,b)$가 직선 $y=2x-3$ 위의 점이므로 $b=2a-3$이다.\n$\\overline{PA}=\\overline{PB}$에서 $\\overline{PA}^2=\\overline{PB}^2$이므로\n$$(a+1)^2+(2a-3-2)^2=(a-3)^2+(2a-3-4)^2$$\n$$(a+1)^2+(2a-5)^2=(a-3)^2+(2a-7)^2$$\n전개하면 $5a^2-18a+26=5a^2-34a+58$이므로 $16a=32$, 즉 $a=2$이다.\n따라서 $b=2(2)-3=1$이므로 $a+b=2+1=3$이다.\n정답은 ⑤이다.",
    "questionPlan": {
      "reason": "직선 위 점에서 두 정점까지의 거리가 같을 조건으로 좌표를 구하는 순수 해석기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "거리 제곱 등식 전개와 일차방정식 풀이만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선과 두 점을 새롭게 설정해 $a+b$를 구하게 했다.",
    "primaryMethod": "$b=2a-3$을 대입해 $\\overline{PA}^2=\\overline{PB}^2$의 일차방정식을 푼다.",
    "decisiveStep": "$a=2, b=1$을 구하여 $a+b=3$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-053",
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
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-GEOMETRY_APPLICATION",
    "conceptClusterKey": "H15-SA-09-GEOMETRY_APPLICATION",
    "category": "평면좌표",
    "tags": [
      "객관식",
      "외분점",
      "직선"
    ],
    "content": "두 점 $A(-3,2)$, $B(6,a)$를 이은 선분 $AB$를 $2:1$로 외분하는 점 $Q$가 직선 $y=x-11$ 위에 있을 때, 상수 $a$의 값은? (3.8점)",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "①",
    "solution": "선분 $AB$를 $2:1$로 외분하는 점 $Q$의 좌표는\n$$Q\\left(\\dfrac{2\\cdot 6-1\\cdot(-3)}{2-1},\\;\\dfrac{2\\cdot a-1\\cdot 2}{2-1}\\right)=Q(15, 2a-2)$$\n점 $Q(15,2a-2)$가 직선 $y=x-11$ 위의 점이므로 대입하면\n$$2a-2=15-11=4 \\implies 2a=6 \\implies a=3$$\n정답은 ①이다.",
    "questionPlan": {
      "reason": "외분점 좌표를 미지수로 나타낸 뒤 직선 위의 점 조건에 대입하는 순수 해석기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "외분점 공식과 직선 대입만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$2:1$ 내분점의 $y$축 위 조건을 $2:1$ 외분점의 직선 $y=x-11$ 위 조건으로 전환했다.",
    "primaryMethod": "외분점 $Q(15,2a-2)$를 구해 직선 $y=x-11$에 대입한다.",
    "decisiveStep": "$2a-2=4$에서 $a=3$을 구한다.",
    "crossConceptKeys": [
      "CC_LINE_CONDITION"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-056",
    "problemTypeKey": "PT_COORD_SECTION",
    "templateKey": "TPL_SECTION_EXTERNAL"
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
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-TRIANGLE_CENTROID_AREA",
    "conceptClusterKey": "H15-SA-09-TRIANGLE_CENTROID_AREA",
    "category": "평면좌표",
    "tags": [
      "객관식",
      "무게중심",
      "중점"
    ],
    "content": "세 점 $A(2,-1)$, $B(a,b)$, $C(c,d)$를 꼭짓점으로 하는 삼각형 $ABC$의 무게중심의 좌표가 $(4,2)$일 때, 선분 $BC$의 중점의 좌표를 $(m,n)$이라 하자. $m-n$의 값은? (3.8점)",
    "choices": [
      "$-\\dfrac{1}{2}$",
      "$0$",
      "$\\dfrac{1}{2}$",
      "$1$",
      "$\\dfrac{3}{2}$"
    ],
    "answer": "⑤",
    "solution": "삼각형 $ABC$의 무게중심의 좌표가 $(4,2)$이므로\n$$\\dfrac{2+a+c}{3}=4,\\quad \\dfrac{-1+b+d}{3}=2$$\n따라서 $a+c=10$, $b+d=7$이다.\n선분 $BC$의 중점의 좌표는 $(m,n)=\\left(\\dfrac{a+c}{2},\\;\\dfrac{b+d}{2}\\right)=\\left(5,\\;\\dfrac{7}{2}\\right)$이므로\n$$m-n=5-\\dfrac{7}{2}=\\dfrac{3}{2}$$\n정답은 ⑤이다.",
    "questionPlan": {
      "reason": "삼각형의 무게중심 좌표로부터 두 꼭짓점의 중점 좌표를 구하는 순수 해석기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "무게중심 공식과 중점 공식의 연쇄 적용만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원점이 아닌 정점 $A(2,-1)$을 사용해 $a+c, b+d$를 역산한 뒤 중점의 $m-n$을 구하게 했다.",
    "primaryMethod": "무게중심 공식으로 $a+c=10, b+d=7$을 구해 중점 $\\left(5,\\dfrac{7}{2}\\right)$을 얻는다.",
    "decisiveStep": "$m-n=5-\\dfrac{7}{2}=\\dfrac{3}{2}$를 계산한다.",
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
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "category": "이차부등식",
    "tags": [
      "객관식",
      "연립이차부등식",
      "해집합"
    ],
    "content": "연립부등식 $\\begin{cases}x^2-2x-15\\le 0\\\\x^2-(a+2)x+2a\\ge 0\\end{cases}$의 해가 $-3\\le x\\le 2$가 되도록 하는 정수 $a$의 최솟값은? (4점)",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "②",
    "solution": "첫 번째 부등식 $x^2-2x-15=(x-5)(x+3)\\le 0$의 해는 $-3\\le x\\le 5$이다.\n두 번째 부등식은 $(x-a)(x-2)\\ge 0$이다.\n연립부등식의 해가 $-3\\le x\\le 2$가 되려면 $x=5$가 두 번째 부등식을 만족하지 않아야 하므로 $a>5$이어야 한다.\n(실제로 $a>5$이면 두 번째 부등식의 해는 $x\\le 2$ 또는 $x\\ge a$이므로 공통범위가 $-3\\le x\\le 2$이다.)\n따라서 정수 $a$의 최솟값은 $6$이다.\n정답은 ②이다.",
    "questionPlan": {
      "reason": "연립이차부등식의 해가 주어진 구간이 되도록 미지수 정수 최솟값을 정하는 순수 대수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "인수분해와 경계 $a=5$ 포함 여부 판정만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "구간 방향을 반전시켜 정수 $a$의 최댓값 대신 등호가 빠지는 최솟값($a>5 \\implies 6$)을 찾게 했다.",
    "primaryMethod": "$-3\\le x\\le 5$와 $(x-a)(x-2)\\ge 0$의 공통범위가 $-3\\le x\\le 2$가 될 조건 $a>5$를 구한다.",
    "decisiveStep": "$a=5$일 때 $x=5$가 포함됨을 제외해 정수 최솟값 $6$을 확정한다.",
    "crossConceptKeys": [
      "CC_FACTORIZATION"
    ],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-048",
    "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
    "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL"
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
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-DISTANCE_ANGLE",
    "conceptClusterKey": "H15-SA-10-DISTANCE_ANGLE",
    "category": "점과 직선 사이의 거리",
    "tags": [
      "객관식",
      "정점을 지나는 직선",
      "거리의 최댓값",
      "수직"
    ],
    "content": "두 직선 $2x-y-1=0$, $x+y-5=0$의 교점을 지나는 직선 중에서 점 $A(1,-1)$로부터의 거리가 최대인 직선의 방정식은? (4점)",
    "choices": [
      "$x-4y+10=0$",
      "$x+4y-10=0$",
      "$x+4y-14=0$",
      "$4x-y-5=0$",
      "$4x+y-11=0$"
    ],
    "answer": "③",
    "solution": "두 직선 $2x-y-1=0$, $x+y-5=0$을 연립하면 $3x-6=0$에서 $x=2, y=3$이므로 교점은 $P(2,3)$이다.\n점 $P(2,3)$을 지나는 직선 중에서 점 $A(1,-1)$로부터의 거리가 최대인 직선은 선분 $AP$에 수직인 직선이다.\n직선 $AP$의 기울기는 $\\dfrac{3-(-1)}{2-1}=4$이므로 구하는 직선의 기울기는 $-\\dfrac{1}{4}$이다.\n점 $P(2,3)$을 지나고 기울기가 $-\\dfrac{1}{4}$인 직선의 방정식은\n$$y-3=-\\dfrac{1}{4}(x-2) \\implies x+4y-14=0$$\n정답은 ③이다.",
    "questionPlan": {
      "reason": "두 직선의 교점을 지나며 정점으로부터의 거리가 최대인 직선의 방정식을 구하는 순수 해석기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "교점 좌표와 수직 기울기 공식만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기준점을 원점에서 임의의 정점 $A(1,-1)$로 옮겨 거리 최대 직선(수직선)을 구하게 했다.",
    "primaryMethod": "교점 $P(2,3)$을 구하고 선분 $AP$에 수직인 직선이 최대 거리를 줌을 이용한다.",
    "decisiveStep": "기울기 $-\\dfrac{1}{4}$로 $x+4y-14=0$을 구한다.",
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
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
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
      "이차함수",
      "이차부등식",
      "그래프"
    ],
    "content": "이차함수 $y=ax^2+bx+c$의 그래프가 $x$축과 두 점 $(-2,0)$, $(4,0)$에서 만나고 위로 볼록할 때, 부등식 $cx^2+bx+a<0$의 해는? (단, $a, b, c$는 상수이다.) (4점)",
    "choices": [
      "$-2<x<4$",
      "$-\\dfrac{1}{4}<x<\\dfrac{1}{2}$",
      "$x<-\\dfrac{1}{2}$ 또는 $x>\\dfrac{1}{4}$",
      "$-\\dfrac{1}{2}<x<\\dfrac{1}{4}$",
      "$x<-\\dfrac{1}{4}$ 또는 $x>\\dfrac{1}{2}$"
    ],
    "answer": "④",
    "solution": "이차함수 $y=ax^2+bx+c$의 그래프가 위로 볼록하므로 $a<0$이고, $x$축과 $(-2,0)$, $(4,0)$에서 만나므로\n$$ax^2+bx+c=a(x+2)(x-4)=a(x^2-2x-8)$$\n계수를 비교하면 $b=-2a$, $c=-8a$이다.\n이를 부등식 $cx^2+bx+a<0$에 대입하면\n$$-8ax^2-2ax+a<0$$\n$a<0$이므로 양변을 $a$로 나누면 부등호의 방향이 바뀌어\n$$-8x^2-2x+1>0 \\implies 8x^2+2x-1<0 \\implies (4x-1)(2x+1)<0$$\n따라서 구하는 해는 $-\\dfrac{1}{2}<x<\\dfrac{1}{4}$이다.\n정답은 ④이다.",
    "questionPlan": {
      "mode": "EXEMPT",
      "reason": "두 근과 그래프의 볼록한 방향이 발문에 명시되어 있다."
    },
    "solutionPlan": {
      "reason": "그래프에서 부호와 계수 비를 구한 뒤 a<0 나눗셈 부등호 반전을 푸는 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "위로 볼록($a<0$) 그래프를 사용해 양변을 $a$로 나눌 때 부등호 방향이 반전되는 핵심 포인트를 점검하게 했다.",
    "primaryMethod": "$y=a(x+2)(x-4)$에서 $b=-2a, c=-8a$를 얻고 $a<0$으로 나누어 부등호 방향을 바꾼다.",
    "decisiveStep": "$(4x-1)(2x+1)<0$에서 $-\\dfrac{1}{2}<x<\\dfrac{1}{4}$를 얻는다.",
    "crossConceptKeys": [
      "CC_QUADRATIC_GRAPH"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-047",
    "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
    "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL"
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
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "category": "이차함수와 직선",
    "tags": [
      "객관식",
      "이차함수",
      "직선",
      "이차부등식"
    ],
    "content": "이차함수 $y=x^2+ax+b$의 그래프가 직선 $y=2x-3$보다 아래쪽에 있는 $x$의 값의 범위가 $1<x<4$일 때, 상수 $a, b$에 대하여 $b-a$의 값은? (4점)",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "④",
    "solution": "이차함수 $y=x^2+ax+b$의 그래프가 직선 $y=2x-3$보다 아래쪽에 있으므로\n$$x^2+ax+b<2x-3 \\implies x^2+(a-2)x+(b+3)<0$$\n이 부등식의 해가 $1<x<4$이므로 $(x-1)(x-4)<0$, 즉 $x^2-5x+4<0$과 같다.\n계수를 비교하면 $a-2=-5$, $b+3=4$이므로 $a=-3$, $b=1$이다.\n따라서 $b-a=1-(-3)=4$이다.\n정답은 ④이다.",
    "questionPlan": {
      "reason": "이차함수와 직선의 위치 관계 부등식 해집합으로부터 미정계수를 구하는 순수 대수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "부등식 정리와 해집합 계수 비교만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "아래로 볼록 포물선이 직선보다 아래쪽에 있는 조건으로 전환하고 $b-a$를 묻게 했다.",
    "primaryMethod": "$x^2+(a-2)x+(b+3)<0$을 $(x-1)(x-4)<0$과 계수 비교한다.",
    "decisiveStep": "$a=-3, b=1$을 구해 $b-a=4$를 계산한다.",
    "crossConceptKeys": [
      "CC_QUADRATIC_INEQUALITY"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-038",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_MODEL"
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
      "외분점",
      "삼각형의 넓이",
      "자연수"
    ],
    "content": "좌표평면 위의 두 점 $A(3,0)$, $B(1,2)$에 대하여 선분 $AB$를 $m:n$ ($n>m>0$)으로 외분하는 점을 $Q$라 하자. 삼각형 $OAQ$의 넓이가 $6$일 때, $m+n$의 값은? (단, $O$는 원점이고 $m$과 $n$은 서로소인 자연수이다.) (4점)",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "⑤",
    "solution": "선분 $AB$를 $m:n$으로 외분하는 점 $Q$의 좌표는\n$$Q\\left(\\dfrac{m-3n}{m-n},\\;\\dfrac{2m}{m-n}\\right)$$\n$n>m>0$이므로 $m-n<0$이고, 점 $Q$의 $y$좌표의 절댓값은 $\\dfrac{2m}{n-m}$이다.\n선분 $OA$의 길이가 $3$이므로 삼각형 $OAQ$의 넓이는\n$$\\dfrac{1}{2}\\cdot 3\\cdot\\dfrac{2m}{n-m}=\\dfrac{3m}{n-m}=6$$\n$3m=6(n-m)$에서 $9m=6n$, 즉 $3m=2n$이다.\n$m, n$은 서로소인 자연수이므로 $m=2$, $n=3$이고 $m+n=5$이다.\n정답은 ⑤이다.",
    "questionPlan": {
      "reason": "외분점 좌표와 삼각형 넓이 조건으로부터 서로소 자연수 비를 구하는 순수 해석기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "외분점 y좌표와 삼각형 넓이 식 정리만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점 좌표와 목표 넓이를 $6$으로 바꾸어 서로소 비율 $2:3$을 도출하게 했다.",
    "primaryMethod": "외분점 $Q$의 $y$좌표 절댓값 $\\dfrac{2m}{n-m}$을 삼각형 $OAQ$의 높이로 두고 넓이 식을 세운다.",
    "decisiveStep": "$3m=2n$에서 서로소 자연수 $m=2, n=3$을 구해 $m+n=5$를 얻는다.",
    "crossConceptKeys": [
      "CC_TRIANGLE_AREA"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-056",
    "problemTypeKey": "PT_COORD_SECTION",
    "templateKey": "TPL_SECTION_EXTERNAL"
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
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-COORDINATE_METRIC",
    "conceptClusterKey": "H15-SA-09-COORDINATE_METRIC",
    "category": "평면좌표",
    "tags": [
      "객관식",
      "마름모",
      "중점",
      "거리"
    ],
    "content": "네 점 $A(a,5)$, $B(-2,1)$, $C(2,-3)$, $D(b,1)$을 꼭짓점으로 하는 사각형 $ABCD$가 마름모일 때, $a+b$의 값은? (4.2점)",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "⑤",
    "solution": "마름모의 두 대각선 $AC, BD$의 중점이 일치하므로\n$$\\left(\\dfrac{a+2}{2},\\;\\dfrac{5+(-3)}{2}\\right)=\\left(\\dfrac{-2+b}{2},\\;\\dfrac{1+1}{2}\\right) \\implies a+2=b-2$$\n즉 $b=a+4$이다.\n또한 마름모의 네 변의 길이가 모두 같으므로 $\\overline{AB}^2=\\overline{BC}^2$이다.\n$$(a+2)^2+(5-1)^2=(2-(-2))^2+(-3-1)^2$$\n$$(a+2)^2+16=16+16 \\implies (a+2)^2=16$$\n따라서 $a=2$ 또는 $a=-6$이다.\n$a=-6$이면 $b=-2$가 되어 두 점 $B(-2,1)$과 $D(-2,1)$이 일치하므로 사각형을 이루지 않는다.\n$a=2$이면 $b=6$이고 네 점이 서로 다르며 마름모 조건을 만족한다.\n따라서 $a+b=2+6=8$이다.\n정답은 ⑤이다.",
    "questionPlan": {
      "reason": "마름모의 대각선 중점 일치와 변의 길이 조건에서 퇴화해를 제외하는 순수 해석기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "중점 일치 방정식, 거리 제곱 방정식, 퇴화해 검증만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중복 꼭짓점이 발생하는 퇴화해($a=-6$)를 직접 걸러내어 유일해 $a+b=8$을 확정하게 했다.",
    "primaryMethod": "대각선 중점 일치로 $b=a+4$를 얻고 $\\overline{AB}^2=\\overline{BC}^2$에서 $a=2, -6$을 구한다.",
    "decisiveStep": "$a=-6$일 때 $B=D$가 되어 사각형이 되지 않음을 확인해 $a=2, b=6$을 선택한다.",
    "crossConceptKeys": [
      "CC_MIDPOINT",
      "CC_COORD_DISTANCE"
    ],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-054",
    "problemTypeKey": "PT_COORD_DISTANCE",
    "templateKey": "TPL_COORD_DISTANCE_DIRECT"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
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
      "정점",
      "선분"
    ],
    "content": "두 점 $A(-1,2)$, $B(3,6)$을 이은 선분 $AB$와 직선 $mx-y+2m+4=0$이 만나도록 하는 실수 $m$의 최댓값을 $M$, 최솟값을 $m_0$이라 할 때, $M\\times m_0$의 값은? (4.2점)",
    "choices": [
      "$-1$",
      "$-\\dfrac{4}{5}$",
      "$-\\dfrac{3}{5}$",
      "$-\\dfrac{2}{5}$",
      "$-\\dfrac{1}{5}$"
    ],
    "answer": "②",
    "solution": "직선 $mx-y+2m+4=0$, 즉 $m(x+2)-(y-4)=0$은 $m$의 값에 관계없이 항상 정점 $P(-2,4)$를 지나고 기울기가 $m$인 직선이다.\n직선이 선분 $AB$와 만나려면 기울기 $m$이 직선 $PA$의 기울기와 직선 $PB$의 기울기 사이에 있어야 한다.\n직선 $PA$의 기울기는 $\\dfrac{2-4}{-1-(-2)}=-2$, 직선 $PB$의 기울기는 $\\dfrac{6-4}{3-(-2)}=\\dfrac{2}{5}$이다.\n따라서 $-2\\le m\\le\\dfrac{2}{5}$이므로 $M=\\dfrac{2}{5}$, $m_0=-2$이고, $M\\times m_0=-\\dfrac{4}{5}$이다.\n정답은 ②이다.",
    "questionPlan": {
      "reason": "정점을 지나는 직선이 선분과 만날 기울기 범위의 최댓값·최솟값 곱을 구하는 순수 해석기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "정점 추출과 두 끝점 기울기 계산만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선 파라미터 $k$의 위치를 기울기로 바꾸고 최댓값과 최솟값의 곱을 구하도록 전환했다.",
    "primaryMethod": "정점 $P(-2,4)$를 구하고 두 끝점 $A, B$를 지날 때의 기울기 $-2$와 $\\dfrac{2}{5}$를 구한다.",
    "decisiveStep": "$M\\times m_0=\\dfrac{2}{5}\\times(-2)=-\\dfrac{4}{5}$를 계산한다.",
    "crossConceptKeys": [
      "CC_SLOPE"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-063",
    "problemTypeKey": "PT_LINE_RELATION",
    "templateKey": "TPL_RELATION_MULTIPLE_POSITION"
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
    "content": "$0\\le x\\le 3$인 모든 실수 $x$에 대하여 이차부등식 $x^2-2x+a-4\\le 0$이 항상 성립하도록 하는 실수 $a$의 최댓값은? (4.2점)",
    "choices": [
      "$-2$",
      "$-1$",
      "$0$",
      "$1$",
      "$2$"
    ],
    "answer": "④",
    "solution": "$f(x)=x^2-2x+a-4=(x-1)^2+a-5$라 하면 $f(x)$는 $0\\le x\\le 3$에서 꼭짓점 $x=1$로부터 더 멀리 떨어진 $x=3$일 때 최댓값을 갖는다.\n따라서 최댓값은 $f(3)=3^2-2\\cdot 3+a-4=a-1$이다.\n$0\\le x\\le 3$에서 항상 $f(x)\\le 0$이 성립하려면 $f(3)=a-1\\le 0$, 즉 $a\\le 1$이어야 한다.\n그러므로 실수 $a$의 최댓값은 $1$이다.\n정답은 ④이다.",
    "questionPlan": {
      "reason": "닫힌구간에서 이차부등식이 항상 성립할 조건을 이차함수의 최댓값으로 푸는 순수 대수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "완전제곱식 축 위치 판정과 구간 끝점 최댓값 계산만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "열린구간 정수 최댓값에서 닫힌구간 $[0,3]$의 실수 $a$ 최댓값으로 경계 조건을 전환했다.",
    "primaryMethod": "$f(x)=(x-1)^2+a-5$의 $[0,3]$에서의 최댓값이 $f(3)=a-1$임을 확인한다.",
    "decisiveStep": "$a-1\\le 0$에서 실수 $a$의 최댓값 $1$을 구한다.",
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
    "category": "이차함수의 최대·최소",
    "tags": [
      "객관식",
      "이차함수",
      "축의 이동",
      "최솟값"
    ],
    "content": "실수 $p$에 대하여 $0\\le x\\le 3$에서 이차함수 $f(x)=x^2-2px+5$의 최솟값을 $g(p)$라 할 때, $g(-1)+g(2)$의 값은? (4.5점)",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "②",
    "solution": "$f(x)=(x-p)^2-p^2+5$는 축이 $x=p$이고 아래로 볼록한 이차함수이다.\n① $p=-1$일 때: 축 $x=-1$이 구간 $[0,3]$의 왼쪽에 있으므로 최솟값은 $g(-1)=f(0)=5$이다.\n② $p=2$일 때: 축 $x=2$가 구간 $[0,3]$ 안에 있으므로 최솟값은 $g(2)=f(2)=2^2-2\\cdot 2\\cdot 2+5=1$이다.\n따라서 $g(-1)+g(2)=5+1=6$이다.\n정답은 ②이다.",
    "questionPlan": {
      "reason": "축이 미지수인 아래로 볼록 이차함수의 닫힌구간 최솟값 함수 값을 구하는 순수 대수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "축의 위치에 따른 최솟값 분기 계산만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "위로 볼록 최댓값 $g(p)$에서 아래로 볼록 최솟값 $g(p)$로 방향을 전환했다.",
    "primaryMethod": "$p=-1$일 때는 구간 왼쪽 끝 $f(0)$, $p=2$일 때는 꼭짓점 $f(2)$가 최솟값임을 판정한다.",
    "decisiveStep": "$g(-1)+g(2)=5+1=6$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-037",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL"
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
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-INTERSECTION",
    "conceptClusterKey": "H15-SA-11-INTERSECTION",
    "category": "원과 직선의 위치 관계",
    "tags": [
      "객관식",
      "원",
      "직선",
      "최댓값",
      "최솟값"
    ],
    "content": "중심이 $(2,-1)$이고 원점 $O$를 지나는 원 위의 점 $P(x,y)$에 대하여 $x+2y$의 최댓값을 $M$, 최솟값을 $m$이라 할 때, $M-m$의 값은? (4.5점)",
    "choices": [
      "$5$",
      "$10$",
      "$5\\sqrt{5}$",
      "$15$",
      "$20$"
    ],
    "answer": "②",
    "solution": "중심이 $(2,-1)$이고 원점 $(0,0)$을 지나므로 원의 반지름의 길이는 $r=\\sqrt{2^2+(-1)^2}=\\sqrt{5}$이다.\n$x+2y=k$라 하면 직선 $x+2y-k=0$이 원과 만나야 하므로 중심 $(2,-1)$과 직선 사이의 거리는 반지름 $r$ 이하이다.\n$$\\dfrac{|2+2(-1)-k|}{\\sqrt{1^2+2^2}}\\le\\sqrt{5} \\implies \\dfrac{|-k|}{\\sqrt{5}}\\le\\sqrt{5} \\implies |k|\\le 5$$\n따라서 $-5\\le k\\le 5$이므로 $M=5$, $m=-5$이고, $M-m=5-(-5)=10$이다.\n정답은 ②이다.",
    "questionPlan": {
      "mode": "EXEMPT",
      "reason": "원의 중심과 원 위의 한 점이 발문에 명시되어 있다."
    },
    "solutionPlan": {
      "reason": "원의 중심과 반지름을 구한 뒤 x+2y=k 접선 거리 부등식으로 M-m을 구하는 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단일 최댓값 대신 중심과 원점 통과 조건에서 반지름을 읽어 $M-m$을 구하게 했다.",
    "primaryMethod": "반지름 $r=\\sqrt{5}$를 구한 뒤 중심 $(2,-1)$과 직선 $x+2y-k=0$의 거리 $\\le\\sqrt{5}$를 푼다.",
    "decisiveStep": "$-5\\le k\\le 5$에서 $M-m=10$을 구한다.",
    "crossConceptKeys": [
      "CC_POINT_LINE_DISTANCE"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-068",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_INTERSECTION_COUNT"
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
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-DISTANCE_ANGLE",
    "conceptClusterKey": "H15-SA-10-DISTANCE_ANGLE",
    "category": "원과 직선의 위치 관계",
    "tags": [
      "객관식",
      "원",
      "삼각형의 넓이",
      "최댓값"
    ],
    "content": "좌표평면에 두 점 $A(3,0)$, $B(0,4)$와 원 $(x-2)^2+(y+1)^2=4$ 위의 점 $P$가 있다. 삼각형 $APB$의 넓이의 최댓값은? (4.5점)",
    "choices": [
      "$\\dfrac{17}{2}$",
      "$9$",
      "$\\dfrac{19}{2}$",
      "$10$",
      "$\\dfrac{21}{2}$"
    ],
    "answer": "①",
    "solution": "두 점 $A(3,0)$, $B(0,4)$ 사이의 거리는 $\\overline{AB}=\\sqrt{3^2+4^2}=5$이고, 직선 $AB$의 방정식은 $\\dfrac{x}{3}+\\dfrac{y}{4}=1$, 즉 $4x+3y-12=0$이다.\n원의 중심 $(2,-1)$과 직선 $4x+3y-12=0$ 사이의 거리는\n$$d=\\dfrac{|4(2)+3(-1)-12|}{\\sqrt{4^2+3^2}}=\\dfrac{7}{5}$$\n원의 반지름의 길이가 $r=2$이므로 점 $P$에서 직선 $AB$까지의 거리의 최댓값은 $d+r=\\dfrac{7}{5}+2=\\dfrac{17}{5}$이다.\n따라서 $\\triangle APB$의 넓이의 최댓값은 $\\dfrac{1}{2}\\cdot 5\\cdot\\dfrac{17}{5}=\\dfrac{17}{2}$이다.\n정답은 ①이다.",
    "questionPlan": {
      "reason": "고정된 선분 AB와 원 위의 점 P로 이루어진 삼각형 넓이의 최댓값을 구하는 순수 해석기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "직선 방정식, 중심-직선 거리, d+r 높이 최대 계산만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "표준형 원과 절편 두 점을 사용해 넓이 최댓값의 분수 계산을 정확히 수행하게 했다.",
    "primaryMethod": "$\\overline{AB}=5$와 중심 $(2,-1)$에서 직선 $4x+3y-12=0$까지의 거리 $d=\\dfrac{7}{5}$을 구한다.",
    "decisiveStep": "높이의 최댓값 $\\dfrac{7}{5}+2=\\dfrac{17}{5}$로 넓이 $\\dfrac{17}{2}$를 계산한다.",
    "crossConceptKeys": [
      "CC_TRIANGLE_AREA",
      "CC_POINT_LINE_DISTANCE"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-065",
    "problemTypeKey": "PT_POINT_LINE_DISTANCE",
    "templateKey": "TPL_DISTANCE_AREA_APPLICATION"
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
      "객관식",
      "원",
      "접기",
      "대칭이동",
      "현"
    ],
    "content": "원 $x^2+y^2-4x+8y-5=0$과 합동인 원 모양의 종이가 좌표평면 위에 이 원과 겹쳐 있다. 이 원 위의 두 점 $P, Q$를 지나는 직선을 접는 선으로 하여 원 모양의 종이를 접었더니 접힌 호를 포함하는 원이 점 $(5,0)$에서 $x$축에 접하였다. 이때 원의 중심 $A(2,-4)$에서 직선 $PQ$까지의 거리를 $d$라 할 때, $4d^2$의 값은? (단, 접힌 호를 포함하는 원의 중심은 $x$축 아래에 있고, 종이의 두께는 무시한다.) (4.5점)",
    "choices": [
      "$10$",
      "$12$",
      "$14$",
      "$16$",
      "$18$"
    ],
    "answer": "①",
    "solution": "원 $x^2+y^2-4x+8y-5=0$을 표준형으로 고치면 $(x-2)^2+(y+4)^2=25$이므로 중심은 $A(2,-4)$, 반지름의 길이는 $5$이다.\n접힌 부분의 호를 포함하는 원은 원래의 원과 합동이고 점 $(5,0)$에서 $x$축에 접하며 그 중심이 $x$축 아래에 있으므로 중심의 좌표는 $A'(5,-5)$이다.\n직선 $PQ$는 선분 $AA'$의 수직이등분선이므로 중심 $A$에서 직선 $PQ$까지의 거리 $d$는 선분 $AA'$의 길이의 $\\dfrac{1}{2}$이다.\n$$\\overline{AA'}=\\sqrt{(5-2)^2+(-5-(-4))^2}=\\sqrt{9+1}=\\sqrt{10}$$\n따라서 $d=\\dfrac{\\sqrt{10}}{2}$이므로 $4d^2=4\\cdot\\dfrac{10}{4}=10$이다.\n정답은 ①이다.",
    "questionPlan": {
      "mode": "EXEMPT",
      "reason": "접점과 접힌 호를 포함하는 원의 중심이 놓인 반평면이 발문에 명시되어 있다."
    },
    "solutionPlan": {
      "reason": "접힌 원의 중심 A'(5,-5)를 구해 수직이등분선 거리 d=AA'/2를 계산하는 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반지름 $5$인 원이 $(5,0)$에서 $x$축에 접하도록 좌표를 재설계해 접는 선까지 거리 $4d^2$을 구하게 했다.",
    "primaryMethod": "접힌 원의 중심이 $A'(5,-5)$임을 파악하고 선분 $AA'$의 수직이등분선이 직선 $PQ$임을 이용한다.",
    "decisiveStep": "$d=\\dfrac{1}{2}\\overline{AA'}=\\dfrac{\\sqrt{10}}{2}$에서 $4d^2=10$을 구한다.",
    "crossConceptKeys": [
      "CC_COORD_DISTANCE"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-077",
    "problemTypeKey": "PT_MOVE_LINE_REFLECTION",
    "templateKey": "TT_LINE_REFLECTION_EQUATION"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "서술형 1",
    "displayNo": "서술형 1",
    "sourceOrdinal": 21,
    "points": 6.0,
    "questionType": "서술형",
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
      "서술형",
      "나머지정리",
      "이차다항식"
    ],
    "content": "[서술형1] 최고차항의 계수가 $1$인 이차다항식 $f(x)$에 대하여 $f(x)+1$을 $x-3$으로 나누었을 때의 나머지가 $2$이고, $f(x)-5$는 $x+1$로 나누어떨어질 때, $f(x)$를 구하시오. (6점)",
    "choices": [],
    "answer": "$f(x)=x^2-3x+1$",
    "solution": "최고차항의 계수가 $1$인 이차다항식을 $f(x)=x^2+ax+b$라 하자.\n$f(x)+1$을 $x-3$으로 나누었을 때의 나머지가 $2$이므로 나머지정리에 의하여 $f(3)+1=2$, 즉 $f(3)=1$이다.\n$$9+3a+b=1 \\implies 3a+b=-8 \\quad \\cdots \\text{①}$$\n또한 $f(x)-5$가 $x+1$로 나누어떨어지므로 인수정리에 의하여 $f(-1)-5=0$, 즉 $f(-1)=5$이다.\n$$1-a+b=5 \\implies -a+b=4 \\quad \\cdots \\text{②}$$\n①에서 ②를 빼면 $4a=-12$에서 $a=-3$이고, ②에 대입하면 $b=1$이다.\n따라서 $f(x)=x^2-3x+1$이다.",
    "questionPlan": {
      "reason": "나머지정리와 인수정리를 연립해 이차다항식 f(x)를 결정하는 순수 대수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "나머지정리 대입과 일차연립방정식 풀이만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "나누어떨어지는 조건과 일반 나머지 조건의 순서를 바꾸어 두 일차식을 연립하게 했다.",
    "primaryMethod": "$f(x)=x^2+ax+b$에 나머지정리 $f(3)=1$, 인수정리 $f(-1)=5$를 적용해 연립한다.",
    "decisiveStep": "$a=-3, b=1$을 구하여 $f(x)=x^2-3x+1$을 확정한다.",
    "crossConceptKeys": [
      "CC_FACTOR_THEOREM"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-012",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "서술형 2",
    "displayNo": "서술형 2",
    "sourceOrdinal": 22,
    "points": 7.0,
    "questionType": "서술형",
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
      "서술형",
      "이차부등식",
      "항상 성립",
      "판별식"
    ],
    "content": "[서술형2] 부등식 $(k-2)x^2-2(k-2)x+3\\ge 0$이 모든 실수 $x$에 대하여 항상 성립하도록 하는 실수 $k$의 값의 범위를 구하시오. (7점)",
    "choices": [],
    "answer": "$2\\le k\\le 5$",
    "solution": "이차항의 계수에 미지수 $k$가 포함되어 있으므로 $k-2=0$인 경우와 $k-2\\neq 0$인 경우로 나눈다.\n① $k-2=0$, 즉 $k=2$일 때: 부등식은 $3\\ge 0$이 되어 모든 실수 $x$에 대하여 항상 성립한다.\n② $k-2\\neq 0$일 때: 모든 실수 $x$에 대하여 이차부등식이 항상 성립하려면 $k-2>0$이고 판별식 $D\\le 0$이어야 한다.\n$$\\dfrac{D}{4}=(k-2)^2-3(k-2)=(k-2)(k-5)\\le 0$$\n따라서 $2<k\\le 5$이다. (이는 $k-2>0$을 만족한다.)\n①, ②에서 구하는 실수 $k$의 값의 범위는 $2\\le k\\le 5$이다.",
    "questionPlan": {
      "reason": "미지수 최고차항 계수의 0 경계와 판별식 조건을 함께 다루는 순수 대수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "k=2 경우 분류와 판별식 부등식 풀이만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부등호 방향을 $\\ge 0$으로 전환하여 $k-2>0$ 조건과 $D\\le 0$을 결합하게 했다.",
    "primaryMethod": "$k=2$일 때 $3\\ge 0$이 성립함을 확인하고, $k>2$일 때 $D/4\\le 0$을 푼다.",
    "decisiveStep": "두 경우를 합쳐 $2\\le k\\le 5$를 구한다.",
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
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "서술형 3",
    "displayNo": "서술형 3",
    "sourceOrdinal": 23,
    "points": 7.0,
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
      "원의 접선",
      "삼각형의 넓이",
      "넓이 이등분"
    ],
    "content": "[서술형3] 점 $P(3,4)$에서 원 $(x+2)^2+(y+1)^2=10$에 그은 두 접선과 $y$축으로 둘러싸인 삼각형의 넓이를 직선 $y=mx$가 이등분할 때, 다음 물음에 답하시오. (7점)<br>(1) 점 $P(3,4)$에서 원 $(x+2)^2+(y+1)^2=10$에 그은 두 접선의 방정식을 구하시오. (4점)<br>(2) 상수 $m$의 값을 구하시오. (3점)",
    "choices": [],
    "answer": "(1) $y=\\dfrac{1}{3}x+3$, $y=3x-5$ (2) $m=\\dfrac{11}{12}$",
    "solution": "(1) 점 $P(3,4)$를 지나고 기울기가 $k$인 직선의 방정식은 $kx-y-3k+4=0$이다.\n원의 중심 $(-2,-1)$에서 이 직선까지의 거리가 반지름 $\\sqrt{10}$과 같으므로\n$$\\dfrac{|-2k+1-3k+4|}{\\sqrt{k^2+1}}=\\sqrt{10} \\implies |5-5k|=\\sqrt{10}\\sqrt{k^2+1}$$\n양변을 제곱하여 정리하면 $25(k-1)^2=10(k^2+1)$, 즉 $3k^2-10k+3=(3k-1)(k-3)=0$이다.\n따라서 $k=\\dfrac{1}{3}$ 또는 $k=3$이므로 두 접선의 방정식은 $y=\\dfrac{1}{3}x+3$, $y=3x-5$이다.\n(2) 두 접선의 $y$절편은 각각 $A(0,3)$, $B(0,-5)$이므로 $\\overline{AB}=8$이고, 삼각형 $PAB$의 넓이는 $\\dfrac{1}{2}\\cdot 8\\cdot 3=12$이다.\n원점 $O(0,0)$에 대하여 $\\triangle OBP$의 넓이는 $\\dfrac{1}{2}\\cdot 5\\cdot 3=\\dfrac{15}{2}>6$이므로 직선 $y=mx$는 선분 $PB$와 점 $Q(x_0,y_0)$에서 만난다.\n$\\triangle OBQ$의 넓이가 $6$이어야 하므로 $\\dfrac{1}{2}\\cdot 5\\cdot x_0=6$에서 $x_0=\\dfrac{12}{5}$이다.\n점 $Q$는 직선 $y=3x-5$ 위의 점이므로 $y_0=3\\cdot\\dfrac{12}{5}-5=\\dfrac{11}{5}$이고, 따라서 $m=\\dfrac{y_0}{x_0}=\\dfrac{11}{12}$이다.",
    "questionPlan": {
      "reason": "원 밖의 점에서 그은 두 접선을 구하고 y축과 이루는 삼각형 넓이를 원점 통과 직선으로 이등분하는 순수 해석기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "접선 거리 공식과 이등분 교점 넓이 비례식만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원 밖의 점과 원의 반지름을 새롭게 설정해 두 접선의 $y$절편과 원점 직선의 넓이 이등분 교점을 계산하게 했다.",
    "primaryMethod": "(1) 중심 $(-2,-1)$과 접선 거리 $\\sqrt{10}$으로 두 기울기 $\\dfrac{1}{3}, 3$을 구한다. (2) $\\triangle OBQ$ 넓이 $6$으로 $Q$의 좌표를 구한다.",
    "decisiveStep": "$x_0=\\dfrac{12}{5}, y_0=\\dfrac{11}{5}$에서 $m=\\dfrac{11}{12}$를 구한다.",
    "crossConceptKeys": [
      "CC_TRIANGLE_AREA",
      "CC_AREA_BISECT"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-071",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_GIVEN_SLOPE"
  }
];
