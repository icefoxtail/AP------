window.examTitle = "19_강남여고_1학기_기말_고1_유사2";
window.examDisplayTitle = "2019 강남여고 1학기 기말고사 고1 수학 유사2";
window.examMeta = {
  "stem": "19_강남여고_1학기_기말_고1_유사2",
  "sourceArchiveFile": "original/high/h1/1final/19_강남여고_1학기_기말_고1_기출.js",
  "examFolder": "1final",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 25,
  "totalScore": 100.0,
  "ans_seq": [
    3,
    5,
    3,
    1,
    3,
    5,
    2,
    1,
    4,
    3,
    5,
    5,
    2,
    2,
    5,
    2,
    4,
    1,
    4,
    1,
    4,
    2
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
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": "H15-SA-02-REMAINDER_FACTOR",
    "category": "항등식과 나머지정리",
    "tags": [
      "객관식",
      "나머지정리",
      "다항식"
    ],
    "content": "다항식 $P(x)=x^3+2x^2+ax-3$을 $x+1$로 나누었을 때의 나머지가 $-4$일 때, $P(x)$를 $x-2$로 나누었을 때의 나머지는? [2.5점]",
    "choices": [
      "$13$",
      "$15$",
      "$17$",
      "$19$",
      "$21$"
    ],
    "answer": "③",
    "solution": "나머지정리에 의하여 $P(-1)=-4$이므로\n$$(-1)^3+2(-1)^2+a(-1)-3=-4 \\implies -a-2=-4 \\implies a=2$$\n따라서 $P(x)=x^3+2x^2+2x-3$이고, $x-2$로 나누었을 때의 나머지는\n$$P(2)=2^3+2\\cdot 2^2+2\\cdot 2-3=8+8+4-3=17$$\n정답은 ③이다.",
    "questionPlan": {
      "reason": "나머지정리를 두 번 적용해 미정계수와 나머지를 구하는 순수 대수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "나머지정리 대입만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 나머지 계산에서 미정계수를 먼저 구한 뒤 다른 일차식으로 나눈 나머지를 구하게 했다.",
    "primaryMethod": "$P(-1)=-4$로 $a=2$를 구한 뒤 $P(2)$를 계산한다.",
    "decisiveStep": "$P(2)=8+8+4-3=17$을 얻는다.",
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
    "points": 2.5,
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
      "계수 결정"
    ],
    "content": "이차부등식 $ax^2+bx+6\\ge 0$의 해가 $-1\\le x\\le 3$일 때, 상수 $a, b$에 대하여 $a-b$의 값은? [2.5점]",
    "choices": [
      "$-10$",
      "$-9$",
      "$-8$",
      "$-7$",
      "$-6$"
    ],
    "answer": "⑤",
    "solution": "해가 $-1\\le x\\le 3$이고 부등호 방향이 $\\ge 0$이므로 $a<0$이고, 주어진 부등식은 $a(x+1)(x-3)\\ge 0$, 즉 $ax^2-2ax-3a\\ge 0$과 같다.\n상수항을 비교하면 $-3a=6$이므로 $a=-2$이고, $b=-2a=4$이다.\n따라서 $a-b=-2-4=-6$이다.\n정답은 ⑤이다.",
    "questionPlan": {
      "reason": "이차부등식의 해집합에서 음수 최고차항 계수를 역산하는 순수 대수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "해집합 부등식 전개와 계수 비교만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "최고차항 계수가 $1$인 부등식에서 음수 최고차항 계수 $a$를 역산하는 구조로 전환했다.",
    "primaryMethod": "$a(x+1)(x-3)\\ge 0$을 전개해 $-3a=6$에서 $a=-2, b=4$를 구한다.",
    "decisiveStep": "$a-b=-2-4=-6$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-047",
    "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
    "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL"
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
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "conceptClusterKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "category": "직선의 방정식",
    "tags": [
      "객관식",
      "직선",
      "축에 평행한 직선",
      "수직"
    ],
    "content": "두 점 $(3,-4)$, $(-5,-4)$를 지나는 직선에 수직이고 점 $(2,7)$을 지나는 직선의 방정식은? [2.5점]",
    "choices": [
      "$y=7$",
      "$y=-4$",
      "$x=2$",
      "$x=-5$",
      "$x+y=9$"
    ],
    "answer": "③",
    "solution": "두 점 $(3,-4)$, $(-5,-4)$의 $y$좌표가 모두 $-4$로 같으므로 이 두 점을 지나는 직선은 $x$축에 평행한 직선 $y=-4$이다.\n이에 수직인 직선은 $y$축에 평행한 직선이고, 점 $(2,7)$을 지나므로 방정식은 $x=2$이다.\n정답은 ③이다.",
    "questionPlan": {
      "reason": "두 점의 y좌표가 같음을 파악해 수직인 직선의 방정식을 구하는 순수 해석기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "축에 평행·수직인 직선 판별만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기울기 $0$ 직접 제시 대신 두 점 좌표로 수평선을 파악하고 수직선을 구하게 했다.",
    "primaryMethod": "두 점의 $y$좌표가 같아 직선 $y=-4$임을 파악하고, 이에 수직이며 $(2,7)$을 지나는 $x=2$를 구한다.",
    "decisiveStep": "점 $(2,7)$의 $x$좌표를 읽어 $x=2$를 확정한다.",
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
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-REFLECTION",
    "conceptClusterKey": "H15-SA-12-REFLECTION",
    "category": "도형의 이동",
    "tags": [
      "객관식",
      "대칭이동",
      "원의 방정식"
    ],
    "content": "원 $x^2+y^2+ax+by+c=0$을 직선 $y=x$에 대하여 대칭이동한 원의 방정식이 $(x-2)^2+(y+3)^2=7$일 때, 상수 $a, b, c$에 대하여 $a+b+c$의 값은? [2.5점]",
    "choices": [
      "$8$",
      "$9$",
      "$10$",
      "$11$",
      "$12$"
    ],
    "answer": "①",
    "solution": "대칭이동한 원 $(x-2)^2+(y+3)^2=7$을 다시 직선 $y=x$에 대하여 대칭이동하면 원래의 원이 된다.\n$x$와 $y$를 서로 바꾸면 $(y-2)^2+(x+3)^2=7$, 즉 $(x+3)^2+(y-2)^2=7$이다.\n이를 전개하면 $x^2+y^2+6x-4y+6=0$이므로 $a=6$, $b=-4$, $c=6$이다.\n따라서 $a+b+c=6+(-4)+6=8$이다.\n정답은 ①이다.",
    "questionPlan": {
      "reason": "직선 y=x 대칭이동된 원으로부터 원래 원의 일반형 계수를 역산하는 순수 해석기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "y=x 대칭이동 역변환과 표준형 전개만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원점 대칭이동을 직선 $y=x$ 대칭이동으로 바꾸고 역변환으로 일반형 계수를 구하게 했다.",
    "primaryMethod": "$(x-2)^2+(y+3)^2=7$의 $x, y$를 바꾸어 원래 원 $(x+3)^2+(y-2)^2=7$을 구한다.",
    "decisiveStep": "전개식 $x^2+y^2+6x-4y+6=0$에서 $a+b+c=8$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-077",
    "problemTypeKey": "PT_MOVE_LINE_REFLECTION",
    "templateKey": "TT_LINE_REFLECTION_EQUATION"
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
      "최댓값"
    ],
    "content": "이차함수 $y=-x^2+ax+5$의 그래프가 점 $(3,2)$를 지날 때, 이 이차함수의 최댓값은? (단, $a$는 상수이다.) [3점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "③",
    "solution": "이차함수 $y=-x^2+ax+5$의 그래프가 점 $(3,2)$를 지나므로\n$$2=-3^2+3a+5 \\implies 2=3a-4 \\implies 3a=6 \\implies a=2$$\n따라서 $y=-x^2+2x+5=-(x-1)^2+6$이므로 이 이차함수의 최댓값은 $6$이다.\n정답은 ③이다.",
    "questionPlan": {
      "reason": "지나는 점으로 이차함수 계수를 정한 뒤 최댓값을 구하는 순수 대수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "점 대입과 완전제곱식 변형만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "아래로 볼록 최솟값에서 위로 볼록 최댓값으로 방향을 전환했다.",
    "primaryMethod": "$(3,2)$를 대입해 $a=2$를 구하고 완전제곱식 $-(x-1)^2+6$으로 고친다.",
    "decisiveStep": "꼭짓점 $y$좌표 $6$을 최댓값으로 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-037",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL"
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
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "conceptClusterKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "category": "두 직선의 평행과 수직",
    "tags": [
      "객관식",
      "직각삼각형",
      "수직"
    ],
    "content": "세 점 $A(-1,3)$, $B(3,a)$, $C(5,1)$을 꼭짓점으로 하는 삼각형 $ABC$가 $\\angle B=90^\\circ$인 직각삼각형일 때, 모든 상수 $a$의 값의 곱은? [3점]",
    "choices": [
      "$-9$",
      "$-8$",
      "$-7$",
      "$-6$",
      "$-5$"
    ],
    "answer": "⑤",
    "solution": "$\\angle B=90^\\circ$이므로 직선 $AB$와 직선 $BC$는 서로 수직이다.\n직선 $AB$의 기울기는 $\\dfrac{a-3}{3-(-1)}=\\dfrac{a-3}{4}$, 직선 $BC$의 기울기는 $\\dfrac{1-a}{5-3}=\\dfrac{1-a}{2}$이다.\n기울기의 곱이 $-1$이므로\n$$\\dfrac{a-3}{4}\\cdot\\dfrac{1-a}{2}=-1 \\implies (a-3)(a-1)=8 \\implies a^2-4a-5=0$$\n이 이차방정식의 판별식 $\\dfrac{D}{4}=4+5=9>0$이므로 서로 다른 두 실근을 갖는다.\n따라서 근과 계수의 관계에 의하여 모든 상수 $a$의 값의 곱은 $-5$이다.\n정답은 ⑤이다.",
    "questionPlan": {
      "reason": "직각삼각형의 수직 조건으로 얻은 이차방정식의 두 근의 곱을 구하는 순수 해석기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "기울기 수직 조건과 근과 계수의 관계만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수 $a$의 합 대신 곱을 구하게 하고 판별식으로 실근 존재를 확인하게 했다.",
    "primaryMethod": "$\\overline{AB}\\perp\\overline{BC}$에서 $a^2-4a-5=0$을 얻는다.",
    "decisiveStep": "판별식 확인 후 근과 계수의 관계로 곱 $-5$를 구한다.",
    "crossConceptKeys": [
      "CC_VIETA_RELATIONS"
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
    "points": 3.0,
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
      "점과 직선 사이의 거리"
    ],
    "content": "$x$절편이 $3$, $y$절편이 $4$인 직선과 점 $(a,2)$ 사이의 거리가 $2$일 때, 모든 실수 $a$의 값의 합은? [3점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "②",
    "solution": "$x$절편이 $3$, $y$절편이 $4$인 직선의 방정식은 $\\dfrac{x}{3}+\\dfrac{y}{4}=1$, 즉 $4x+3y-12=0$이다.\n점 $(a,2)$와 이 직선 사이의 거리가 $2$이므로\n$$\\dfrac{|4a+3\\cdot 2-12|}{\\sqrt{4^2+3^2}}=2 \\implies \\dfrac{|4a-6|}{5}=2 \\implies |4a-6|=10$$\n따라서 $4a-6=10$ 또는 $4a-6=-10$이므로 $a=4$ 또는 $a=-1$이다.\n그러므로 모든 실수 $a$의 값의 합은 $4+(-1)=3$이다.\n정답은 ②이다.",
    "questionPlan": {
      "reason": "두 절편으로 직선을 세우고 정점과의 거리 조건으로 미지수 합을 구하는 순수 해석기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "절편형 직선과 점-직선 거리 공식만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x$좌표 미지수 $(a,2)$와 합 목표를 사용해 절댓값 방정식을 풀게 했다.",
    "primaryMethod": "직선 $4x+3y-12=0$을 세운 뒤 거리 공식 $|4a-6|=10$을 푼다.",
    "decisiveStep": "$a=4, -1$의 합 $3$을 계산한다.",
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
    "points": 3.0,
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
      "접점까지의 거리"
    ],
    "content": "점 $A(4,2)$에서 원 $(x-1)^2+(y+2)^2=9$에 그은 접선의 접점을 $T$라 할 때, 선분 $AT$의 길이는? [3점]",
    "choices": [
      "$4$",
      "$2\\sqrt{5}$",
      "$5$",
      "$3\\sqrt{3}$",
      "$6$"
    ],
    "answer": "①",
    "solution": "원의 중심을 $C(1,-2)$라 하면 반지름의 길이는 $r=3$이다.\n두 점 $A(4,2)$, $C(1,-2)$ 사이의 거리는\n$$\\overline{AC}=\\sqrt{(4-1)^2+(2-(-2))^2}=\\sqrt{9+16}=5$$\n접점 $T$에 대하여 $\\angle ATC=90^\\circ$이므로 직각삼각형 $ATC$에서 피타고라스 정리에 의하여\n$$\\overline{AT}=\\sqrt{\\overline{AC}^2-r^2}=\\sqrt{5^2-3^2}=\\sqrt{16}=4$$\n정답은 ①이다.",
    "questionPlan": {
      "reason": "평행이동된 원 밖의 점에서 접점까지의 거리를 피타고라스 정리로 구하는 순수 해석기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "중심과 점 사이 거리 및 직각삼각형 피타고라스 정리만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중심이 원점인 원에서 중심이 $(1,-2)$인 원으로 확장해 접선 길이를 구하게 했다.",
    "primaryMethod": "중심 $C(1,-2)$와의 거리 $\\overline{AC}=5$를 구한다.",
    "decisiveStep": "피타고라스 정리로 $\\overline{AT}=\\sqrt{5^2-3^2}=4$를 계산한다.",
    "crossConceptKeys": [
      "CC_PYTHAGOREAN",
      "CC_COORD_DISTANCE"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-070",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_AT_POINT"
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
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": "H15-SA-02-REMAINDER_FACTOR",
    "category": "항등식과 나머지정리",
    "tags": [
      "객관식",
      "나머지정리",
      "다항식"
    ],
    "content": "다항식 $f(x)$를 $(x+1)(x-3)$으로 나누었을 때의 나머지가 $2x+5$일 때, 다항식 $f(3x-3)$을 $x-2$로 나누었을 때의 나머지는? [3.5점]",
    "choices": [
      "$5$",
      "$7$",
      "$9$",
      "$11$",
      "$13$"
    ],
    "answer": "④",
    "solution": "다항식 $f(x)$를 $(x+1)(x-3)$으로 나눈 몫을 $Q(x)$라 하면\n$$f(x)=(x+1)(x-3)Q(x)+2x+5$$\n한편 다항식 $f(3x-3)$을 $x-2$로 나누었을 때의 나머지는 나머지정리에 의하여 $x=2$를 대입한 값인 $f(3\\cdot 2-3)=f(3)$이다.\n따라서 $f(3)=2\\cdot 3+5=11$이다.\n정답은 ④이다.",
    "questionPlan": {
      "reason": "이차식으로 나눈 나머지가 주어진 다항식의 일차변환식 나머지를 구하는 순수 대수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "나머지정리 대입만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합성식 $f(3x-3)$의 나머지를 구하게 하여 $x=2$ 대입 후 $f(3)$으로 연결하게 했다.",
    "primaryMethod": "$x=2$를 대입해 구하는 나머지가 $f(3)$임을 파악한다.",
    "decisiveStep": "$f(3)=2\\cdot 3+5=11$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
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
      "근과 계수의 관계",
      "근의 비"
    ],
    "content": "양수 $a$에 대하여 이차방정식 $x^2-ax+12=0$의 두 근의 비가 $1:3$이고, 이차방정식 $x^2-10x+2a+b=0$의 두 근의 비가 $2:3$일 때, 상수 $b$의 값은? [3.5점]",
    "choices": [
      "$4$",
      "$6$",
      "$8$",
      "$10$",
      "$12$"
    ],
    "answer": "③",
    "solution": "이차방정식 $x^2-ax+12=0$의 두 근의 비가 $1:3$이므로 두 근을 $k, 3k$라 하면 근과 계수의 관계에 의하여\n$$k\\cdot 3k=12 \\implies 3k^2=12 \\implies k=\\pm 2$$\n$k+3k=4k=a$이고 $a>0$이므로 $k=2$, $a=8$이다.\n이제 이차방정식 $x^2-10x+2a+b=0$, 즉 $x^2-10x+16+b=0$의 두 근의 비가 $2:3$이므로 두 근을 $2m, 3m$이라 하면\n$$2m+3m=10 \\implies 5m=10 \\implies m=2$$\n따라서 두 근은 $4, 6$이고 두 근의 곱은 $16+b=4\\cdot 6=24$이므로 $b=8$이다.\n정답은 ③이다.",
    "questionPlan": {
      "reason": "두 이차방정식의 근의 비 조건을 근과 계수의 관계로 연쇄 풀이하는 순수 대수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "비례 미지수 설정과 근과 계수의 관계 대입만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 번째 방정식에서 상수항 미지수 $b$를 찾도록 역방향 근과 계수 관계를 적용하게 했다.",
    "primaryMethod": "$3k^2=12$와 $a>0$에서 $a=8$을 구하고, $2m+3m=10$에서 두 근 $4, 6$을 얻는다.",
    "decisiveStep": "두 근의 곱 $16+b=24$에서 $b=8$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-029",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE"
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
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-TRIANGLE_CENTROID_AREA",
    "conceptClusterKey": "H15-SA-09-TRIANGLE_CENTROID_AREA",
    "category": "평면좌표",
    "tags": [
      "객관식",
      "외분점",
      "무게중심"
    ],
    "content": "세 점 $A(-1,4)$, $B(3,-2)$, $C(7,4)$를 꼭짓점으로 하는 삼각형 $ABC$의 세 변 $AB, BC, CA$를 $3:1$로 외분하는 점을 각각 $D, E, F$라 할 때, 삼각형 $DEF$의 무게중심 $G$의 좌표가 $(a,b)$이다. $a+b$의 값은? [3.5점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "⑤",
    "solution": "삼각형 $ABC$의 세 변을 같은 비 $3:1$로 외분하는 점 $D, E, F$로 이루어진 삼각형 $DEF$의 무게중심은 원래 삼각형 $ABC$의 무게중심과 일치한다.\n따라서 무게중심 $G(a,b)$의 좌표는\n$$a=\\dfrac{-1+3+7}{3}=3,\\quad b=\\dfrac{4+(-2)+4}{3}=2$$\n그러므로 $a+b=3+2=5$이다.\n정답은 ⑤이다.",
    "questionPlan": {
      "reason": "동일 비율 외분점 삼각형의 무게중심 불변 성질을 이용하는 순수 해석기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "무게중심 공식 대입만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "비율을 $3:1$ 외분으로 바꾸어 무게중심 불변 성질을 적용하게 했다.",
    "primaryMethod": "$\\triangle DEF$의 무게중심이 $\\triangle ABC$의 무게중심과 같음을 이용한다.",
    "decisiveStep": "$a=3, b=2$를 구해 $a+b=5$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-057",
    "problemTypeKey": "PT_COORD_CENTROID",
    "templateKey": "TPL_CENTROID_DIRECT"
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
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-LINE_EQUATION",
    "conceptClusterKey": "H15-SA-10-LINE_EQUATION",
    "category": "직선의 방정식",
    "tags": [
      "객관식",
      "일직선",
      "기울기"
    ],
    "content": "세 점 $(k,1)$, $(2,k-3)$, $(4,5)$가 한 직선 위에 있도록 하는 모든 실수 $k$의 값의 합은? [3.5점]",
    "choices": [
      "$8$",
      "$9$",
      "$10$",
      "$11$",
      "$12$"
    ],
    "answer": "⑤",
    "solution": "세 점이 한 직선 위에 있으므로 두 점 $(2,k-3), (4,5)$를 지나는 직선의 기울기와 두 점 $(k,1), (4,5)$를 지나는 직선의 기울기가 같다.\n($k=4$이면 세 점 $(4,1), (2,1), (4,5)$는 한 직선 위에 있지 않으므로 $k\\neq 4$이다.)\n$$\\dfrac{5-(k-3)}{4-2}=\\dfrac{5-1}{4-k} \\implies \\dfrac{8-k}{2}=\\dfrac{4}{4-k}$$\n양변에 $2(4-k)$를 곱하면 $(8-k)(4-k)=8$, 즉 $k^2-12k+24=0$이다.\n판별식 $\\dfrac{D}{4}=36-24=12>0$이므로 서로 다른 두 실근을 갖는다.\n따라서 근과 계수의 관계에 의하여 모든 실수 $k$의 값의 합은 $12$이다.\n정답은 ⑤이다.",
    "questionPlan": {
      "reason": "세 점이 한 직선 위에 있을 기울기 조건으로 미지수 합을 구하는 순수 해석기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "기울기 등식 정리와 근과 계수의 관계만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선 통과 조건을 세 점 공선 조건으로 표현하고 분모 $k\\neq 4$ 확인 및 근과 계수 관계를 적용하게 했다.",
    "primaryMethod": "기울기 등식 $\\dfrac{8-k}{2}=\\dfrac{4}{4-k}$를 정리해 $k^2-12k+24=0$을 얻는다.",
    "decisiveStep": "판별식 $D>0$을 확인한 뒤 근과 계수의 관계로 합 $12$를 구한다.",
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
    "standardUnitKey": "H15-SA-03",
    "subUnitKey": "H15-SA-03-FACTORIZATION",
    "conceptClusterKey": "H15-SA-03-FACTORIZATION",
    "category": "인수분해",
    "tags": [
      "객관식",
      "인수분해",
      "곱셈공식"
    ],
    "content": "세 양수 $a, b, c$가 $a^3+b^3+c^3=3abc$와 $a^2-2b=3$을 만족시킬 때, $a^2b-2bc+c$의 값은? [4점]",
    "choices": [
      "$9$",
      "$12$",
      "$15$",
      "$18$",
      "$21$"
    ],
    "answer": "②",
    "solution": "$a^3+b^3+c^3-3abc=\\dfrac{1}{2}(a+b+c)\\{(a-b)^2+(b-c)^2+(c-a)^2\\}=0$이다.\n$a, b, c$가 모두 양수이므로 $a+b+c>0$이고, 따라서 $a=b=c$이다.\n$b=a$를 $a^2-2b=3$에 대입하면 $a^2-2a-3=(a-3)(a+1)=0$이다.\n$a>0$이므로 $a=b=c=3$이다.\n따라서 $a^2b-2bc+c=3^2\\cdot 3-2\\cdot 3\\cdot 3+3=27-18+3=12$이다.\n정답은 ②이다.",
    "questionPlan": {
      "reason": "삼차 인수분해 항등식을 이용해 세 양수가 같음을 보인 뒤 식의 값을 구하는 순수 대수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "곱셈공식 인수분해와 이차방정식 양수근 결정만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인수분해 조건에서 $a=b=c$를 도출한 뒤 이차방정식에서 양수 근 $3$을 찾아 대입하게 했다.",
    "primaryMethod": "$a^3+b^3+c^3=3abc$와 $a,b,c>0$에서 $a=b=c$임을 밝힌다.",
    "decisiveStep": "$a^2-2a-3=0$에서 $a=b=c=3$을 구해 $12$를 계산한다.",
    "crossConceptKeys": [
      "CC_QUADRATIC_EQUATION"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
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
      "교점"
    ],
    "content": "이차함수 $y=x^2+mx+5$의 그래프와 직선 $y=3x+n$의 두 교점의 $x$좌표가 각각 $-1$, $3$일 때, 실수 $m, n$에 대하여 $m-n$의 값은? [4점]",
    "choices": [
      "$-9$",
      "$-7$",
      "$-5$",
      "$-3$",
      "$-1$"
    ],
    "answer": "②",
    "solution": "이차함수 $y=x^2+mx+5$의 그래프와 직선 $y=3x+n$의 교점의 $x$좌표는 방정식\n$$x^2+mx+5=3x+n \\implies x^2+(m-3)x+(5-n)=0$$\n의 두 실근과 같다.\n두 근이 $-1, 3$이므로 근과 계수의 관계에 의하여\n$$-(m-3)=-1+3=2 \\implies m=1,\\quad 5-n=(-1)\\cdot 3=-3 \\implies n=8$$\n따라서 $m-n=1-8=-7$이다.\n정답은 ②이다.",
    "questionPlan": {
      "mode": "EXEMPT",
      "reason": "두 교점의 가로 좌표 모두 발문에 제시되어 있다."
    },
    "solutionPlan": {
      "reason": "교점의 x좌표를 이차방정식의 두 근으로 보고 근과 계수의 관계를 적용하는 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "교점을 음수와 양수로 배치하고 $m-n$을 구하게 했다.",
    "primaryMethod": "연립방정식 $x^2+(m-3)x+(5-n)=0$의 두 근이 $-1, 3$임을 이용한다.",
    "decisiveStep": "$m=1, n=8$을 구해 $m-n=-7$을 계산한다.",
    "crossConceptKeys": [
      "CC_VIETA_RELATIONS"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-035",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY"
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
      "세 직선",
      "외접원",
      "넓이"
    ],
    "content": "세 직선 $x=0$, $x-2y=0$, $3x+y-7=0$으로 둘러싸인 삼각형의 외접원의 넓이는? [4점]",
    "choices": [
      "$\\dfrac{17}{2}\\pi$",
      "$\\dfrac{19}{2}\\pi$",
      "$\\dfrac{21}{2}\\pi$",
      "$\\dfrac{23}{2}\\pi$",
      "$\\dfrac{25}{2}\\pi$"
    ],
    "answer": "⑤",
    "solution": "세 직선의 교점(삼각형의 세 꼭짓점)을 각각 구하면 다음과 같다.\n$x=0$과 $x-2y=0$의 교점은 $O(0,0)$,\n$x=0$과 $3x+y-7=0$의 교점은 $A(0,7)$,\n$x-2y=0$과 $3x+y-7=0$을 연립하면 $6y+y-7=0$에서 교점은 $B(2,1)$이다.\n외접원의 방정식을 $x^2+y^2+Ax+By+C=0$이라 하면 원점 $(0,0)$을 지나므로 $C=0$이다.\n$A(0,7)$을 대입하면 $49+7B=0 \\implies B=-7$이다.\n$B(2,1)$을 대입하면 $4+1+2A-7=0 \\implies 2A=2 \\implies A=1$이다.\n따라서 외접원의 방정식은 $x^2+y^2+x-7y=0$, 즉 $\\left(x+\\dfrac{1}{2}\\right)^2+\\left(y-\\dfrac{7}{2}\\right)^2=\\dfrac{25}{2}$이므로 외접원의 넓이는 $\\dfrac{25}{2}\\pi$이다.\n정답은 ⑤이다.",
    "questionPlan": {
      "reason": "세 직선으로 둘러싸인 삼각형의 세 꼭짓점을 구해 외접원의 넓이를 구하는 순수 해석기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "교점 구하기와 원의 일반형 대입만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반지름 대신 외접원의 넓이를 구하도록 하고 세 직선 교점 계산을 새로 구성했다.",
    "primaryMethod": "세 직선의 교점 $O(0,0), A(0,7), B(2,1)$을 구해 $x^2+y^2+Ax+By=0$에 대입한다.",
    "decisiveStep": "$r^2=\\dfrac{25}{2}$를 얻어 넓이 $\\dfrac{25}{2}\\pi$를 구한다.",
    "crossConceptKeys": [
      "CC_LINE_INTERSECTION"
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
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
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
      "평행이동",
      "규칙 이동"
    ],
    "content": "좌표평면 위에서 점 $P(x,y)$가 다음 규칙에 따라 이동한다.<br>(가) $x>y$이면 직선 $y=x$에 대하여 대칭이동한 후 $x$축의 방향으로 $-2$만큼 평행이동한다.<br>(나) $x<y$이면 $y$축의 방향으로 $-3$만큼 평행이동한다.<br>(다) $x=y$이면 더 이상 이동하지 않는다.<br>점 $P$가 점 $(6,11)$에서 출발하여 $n$번 이동하면 점 $(a,b)$에 도착하여 더 이상 이동하지 않을 때, $n+a+b$의 값은? [4점]",
    "choices": [
      "$9$",
      "$10$",
      "$11$",
      "$12$",
      "$13$"
    ],
    "answer": "②",
    "solution": "점 $(6,11)$에서 출발하여 규칙에 따라 차례대로 이동하면 다음과 같다.\n1회: $6<11$이므로 (나)에 의해 $(6, 11-3)=(6,8)$\n2회: $6<8$이므로 (나)에 의해 $(6, 8-3)=(6,5)$\n3회: $6>5$이므로 (가)에 의해 직선 $y=x$ 대칭 후 $(5,6)$, 다시 $x$축 방향으로 $-2$만큼 이동하여 $(3,6)$\n4회: $3<6$이므로 (나)에 의해 $(3, 6-3)=(3,3)$\n$3=3$이므로 (다)에 의해 더 이상 이동하지 않는다.\n따라서 $n=4$, $a=3$, $b=3$이므로 $n+a+b=4+3+3=10$이다.\n정답은 ②이다.",
    "questionPlan": {
      "reason": "조건 분기 규칙에 따라 점의 좌표를 순차적으로 대칭·평행이동하여 정지점을 찾는 순수 해석기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "각 이동 단계의 조건 판정과 좌표 추적만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "(가)의 평행이동량과 출발 좌표를 새로 설정해 4회 만에 $x=y$에 도달하도록 추적하게 했다.",
    "primaryMethod": "$(6,11)$에서 $x<y$와 $x>y$ 조건을 판정하며 매 단계 좌표를 갱신한다.",
    "decisiveStep": "4회 이동 후 $(3,3)$에서 정지함을 확인해 $n+a+b=10$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-078",
    "problemTypeKey": "PT_MOVE_COMPOSITE",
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
      "두 접선의 수직",
      "반지름"
    ],
    "content": "좌표평면에 원 $(x+1)^2+(y-2)^2=r^2$과 이 원 밖의 한 점 $P(4,7)$이 있다. 점 $P$에서 이 원에 그은 두 접선이 서로 수직일 때, 반지름의 길이 $r$의 값은? (단, $r>0$) [4.5점]",
    "choices": [
      "$4$",
      "$3\\sqrt{2}$",
      "$2\\sqrt{5}$",
      "$5$",
      "$5\\sqrt{2}$"
    ],
    "answer": "④",
    "solution": "원의 중심을 $C(-1,2)$라 하자.\n점 $P(4,7)$에서 원에 그은 두 접선이 서로 수직이므로, 중심 $C$와 두 접점 및 점 $P$로 이루어진 사각형은 한 변의 길이가 $r$인 정사각형이다.\n따라서 $\\overline{CP}=\\sqrt{2}r$이다.\n두 점 $C(-1,2)$, $P(4,7)$ 사이의 거리의 제곱은 $\\overline{CP}^2=(4-(-1))^2+(7-2)^2=25+25=50$이므로\n$$2r^2=50 \\implies r^2=25$$\n$r>0$이므로 반지름의 길이 $r=5$이다.\n정답은 ④이다.",
    "questionPlan": {
      "mode": "EXEMPT",
      "reason": "원의 중심, 외부 점과 두 접선의 수직 조건 모두 발문에 제시되어 있다."
    },
    "solutionPlan": {
      "reason": "두 접선이 수직일 때 중심과 두 접점, P가 정사각형을 이룸을 이용해 반지름을 구하는 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정사각형 기하 성질로 $r$이 유리수($5$)가 되도록 중심과 외부 점을 재설정했다.",
    "primaryMethod": "두 접선이 수직이므로 중심 $C$와 점 $P$ 사이의 거리가 $\\sqrt{2}r$임을 이용한다.",
    "decisiveStep": "$\\overline{CP}^2=50=2r^2$에서 $r=5$를 구한다.",
    "crossConceptKeys": [
      "CC_COORD_DISTANCE"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-071",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_GIVEN_SLOPE"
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
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "category": "이차부등식",
    "tags": [
      "객관식",
      "절대부등식",
      "이차부등식",
      "도형의 길이"
    ],
    "content": "모든 실수 $x$에 대하여 부등식 $-2\\le (a+1)x+b\\le x^2+3x+2$가 성립할 때, 좌표평면 위의 점 $(a,b)$가 나타내는 도형의 길이는? [4.5점]",
    "choices": [
      "$\\dfrac{7}{4}$",
      "$\\dfrac{3}{2}$",
      "$\\dfrac{5}{4}$",
      "$1$",
      "$\\dfrac{3}{4}$"
    ],
    "answer": "①",
    "solution": "먼저 모든 실수 $x$에 대하여 부등식 $(a+1)x+b\\ge -2$가 성립해야 하므로 일차항의 계수가 $0$이어야 한다.\n즉 $a+1=0$에서 $a=-1$이고, 이때 $b\\ge -2$이다.\n$a=-1$을 오른쪽 부등식에 대입하면 모든 실수 $x$에 대하여 $b\\le x^2+3x+2$, 즉 $x^2+3x+(2-b)\\ge 0$이 성립해야 한다.\n따라서 판별식 $D=3^2-4(2-b)\\le 0$이므로\n$$9-8+4b\\le 0 \\implies 4b\\le -1 \\implies b\\le -\\dfrac{1}{4}$$\n그러므로 점 $(a,b)$가 나타내는 도형은 $a=-1$이고 $-2\\le b\\le -\\dfrac{1}{4}$인 선분이므로 그 길이는\n$$-\\dfrac{1}{4}-(-2)=\\dfrac{7}{4}$$\n정답은 ①이다.",
    "questionPlan": {
      "reason": "모든 실수에서 성립하는 연쇄 일차·이차부등식으로부터 점의 자취 길이를 구하는 순수 대수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "일차항 소거 조건과 이차부등식 판별식 조건의 연립만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "계수 $(a+1)$과 상수항을 새로 구성해 일차부등식 항등 조건과 이차부등식 판별식을 연립하게 했다.",
    "primaryMethod": "$(a+1)x+b\\ge -2$가 모든 실수에서 성립하려면 $a=-1$, $b\\ge -2$임을 먼저 밝힌다.",
    "decisiveStep": "$x^2+3x+(2-b)\\ge 0$의 판별식 $D\\le 0$에서 $b\\le -\\dfrac{1}{4}$을 얻어 선분 길이 $\\dfrac{7}{4}$을 구한다.",
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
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
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-COORDINATE_METRIC",
    "conceptClusterKey": "H15-SA-09-COORDINATE_METRIC",
    "category": "직선의 방정식",
    "tags": [
      "객관식",
      "정사각형",
      "직선의 방정식",
      "y절편"
    ],
    "content": "두 꼭짓점 $C, D$가 제1사분면에 있는 정사각형 $ABCD$에서 $A(0,4)$, $B(3,0)$일 때, 두 점 $C, D$를 지나는 직선의 $y$절편은? [4.5점]",
    "choices": [
      "$\\dfrac{31}{3}$",
      "$11$",
      "$\\dfrac{35}{3}$",
      "$\\dfrac{37}{3}$",
      "$13$"
    ],
    "answer": "④",
    "solution": "정사각형 $ABCD$가 제1사분면 위에 있으므로 두 점 $A(0,4)$, $B(3,0)$에 대하여 변 $BC$와 변 $AD$는 변 $AB$에 수직이고 길이가 같다.\n점 $B$에서 점 $A$로의 이동이 $(-3,4)$이므로 제1사분면 쪽으로 $90^\\circ$ 회전한 이동은 $(4,3)$이다.\n따라서 $C(3+4, 0+3)=C(7,3)$, $D(0+4, 4+3)=D(4,7)$이다.\n두 점 $C(7,3)$, $D(4,7)$을 지나는 직선의 기울기는 $\\dfrac{7-3}{4-7}=-\\dfrac{4}{3}$이므로 직선의 방정식은\n$$y-7=-\\dfrac{4}{3}(x-4) \\implies y=-\\dfrac{4}{3}x+\\dfrac{37}{3}$$\n따라서 구하는 $y$절편은 $\\dfrac{37}{3}$이다.\n정답은 ④이다.",
    "questionPlan": {
      "reason": "정사각형의 합동 직각삼각형을 이용해 나머지 두 꼭짓점을 구하고 직선의 y절편을 구하는 순수 해석기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "꼭짓점 평행이동 좌표 계산과 직선의 방정식 정리만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제1사분면 조건과 $A(0,4), B(3,0)$ 배치를 통해 직선 $CD$의 $y$절편을 구하게 했다.",
    "primaryMethod": "합동 삼각형으로 $C(7,3), D(4,7)$을 구한다.",
    "decisiveStep": "직선 $CD$의 방정식 $y=-\\dfrac{4}{3}x+\\dfrac{37}{3}$에서 $y$절편 $\\dfrac{37}{3}$을 읽는다.",
    "crossConceptKeys": [
      "CC_LINE_EQUATION"
    ],
    "conditionKeys": [
      "COND_FIRST_QUADRANT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-054",
    "problemTypeKey": "PT_COORD_DISTANCE",
    "templateKey": "TPL_COORD_DISTANCE_DIRECT"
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
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-TRIANGLE_CENTROID_AREA",
    "conceptClusterKey": "H15-SA-09-TRIANGLE_CENTROID_AREA",
    "category": "점과 직선 사이의 거리",
    "tags": [
      "객관식",
      "삼각형의 넓이",
      "직선의 방정식",
      "점과 직선 사이의 거리"
    ],
    "content": "직선 $x+3y-11=0$과 두 직선 $x=5$, $x=-1$의 교점을 각각 $A, B$라 하고, 원점을 $O$라 하자. 직선 $OA$ 위의 점 $P$와 직선 $OB$ 위의 점 $Q$가 다음 조건을 만족시킬 때, 원점 $O$에서 직선 $PQ$까지의 거리를 $d$라 하자. $2\\sqrt{41}d$의 값은?<br>(가) 점 $P$는 제1사분면, 점 $Q$는 제2사분면 위의 점이다.<br>(나) $(\\triangle OPB\\text{의 넓이})=\\dfrac{1}{2}\\times(\\triangle OAB\\text{의 넓이})$<br>(다) $(\\triangle OPQ\\text{의 넓이})=\\dfrac{3}{2}\\times(\\triangle OPB\\text{의 넓이})$ [4.5점]",
    "choices": [
      "$33$",
      "$35$",
      "$37$",
      "$39$",
      "$41$"
    ],
    "answer": "①",
    "solution": "직선 $x+3y-11=0$에 $x=5$를 대입하면 $y=2$이므로 $A(5,2)$이고, $x=-1$을 대입하면 $y=4$이므로 $B(-1,4)$이다.\n조건 (가), (나)에서 $\\triangle OPB$와 $\\triangle OAB$는 꼭짓점 $B$를 공유하므로 $\\overline{OP}:\\overline{OA}=1:2$이고 점 $P$는 제1사분면 위에 있으므로 $P\\left(\\dfrac{5}{2},1\\right)$이다.\n조건 (가), (다)에서 $\\triangle OPQ$와 $\\triangle OPB$는 꼭짓점 $P$를 공유하므로 $\\overline{OQ}:\\overline{OB}=3:2$이고 점 $Q$는 제2사분면 위에 있으므로 $Q\\left(-\\dfrac{3}{2},6\\right)$이다.\n두 점 $P\\left(\\dfrac{5}{2},1\\right)$, $Q\\left(-\\dfrac{3}{2},6\\right)$을 지나는 직선 $PQ$의 기울기는 $\\dfrac{6-1}{-\\frac{3}{2}-\\frac{5}{2}}=-\\dfrac{5}{4}$이므로 직선 $PQ$의 방정식은\n$$y-1=-\\dfrac{5}{4}\\left(x-\\dfrac{5}{2}\\right) \\implies 10x+8y-33=0$$\n원점 $O(0,0)$에서 직선 $PQ$까지의 거리 $d$는\n$$d=\\dfrac{|-33|}{\\sqrt{10^2+8^2}}=\\dfrac{33}{\\sqrt{164}}=\\dfrac{33}{2\\sqrt{41}}$$\n따라서 $2\\sqrt{41}d=33$이다.\n정답은 ①이다.",
    "questionPlan": {
      "mode": "EXEMPT",
      "reason": "교점의 정의와 사분면 및 넓이의 비 모두 발문에 제시되어 있다."
    },
    "solutionPlan": {
      "reason": "넓이 비로 P, Q의 좌표를 구한 뒤 직선 PQ와 원점 사이의 거리를 계산하는 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선과 두 세로선 좌표를 새로 설정해 넓이 비를 통한 내·외분 위치와 원점 거리를 계산하게 했다.",
    "primaryMethod": "넓이 비로 $P=\\dfrac{1}{2}A=\\left(\\dfrac{5}{2},1\\right)$, $Q=\\dfrac{3}{2}B=\\left(-\\dfrac{3}{2},6\\right)$을 구한다.",
    "decisiveStep": "직선 $10x+8y-33=0$과 원점 사이의 거리 $d=\\dfrac{33}{2\\sqrt{41}}$에서 $2\\sqrt{41}d=33$을 구한다.",
    "crossConceptKeys": [
      "CC_POINT_LINE_DISTANCE",
      "CC_TRIANGLE_AREA"
    ],
    "conditionKeys": [
      "COND_FIRST_QUADRANT",
      "COND_SECOND_QUADRANT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-058",
    "problemTypeKey": "PT_COORD_CENTROID",
    "templateKey": "TPL_CENTROID_APPLICATION"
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
      "이차부등식",
      "실생활 활용"
    ],
    "content": "수직으로 교차하는 두 직선 모양의 트랙이 만나는 중심을 $O$라 하자. 원점 $O$로부터 서쪽으로 $8\\,\\text{m}$ 떨어진 지점에 로봇 $A$가, 남쪽으로 $4\\,\\text{m}$ 떨어진 지점에 로봇 $B$가 있다. 로봇 $A$는 동쪽으로 매초 $2\\,\\text{m}$의 속력으로, 로봇 $B$는 북쪽으로 매초 $1\\,\\text{m}$의 속력으로 동시에 출발할 때, 출발한 지 $t$초 후 두 로봇 사이의 거리 $d$가 $d\\le 2\\sqrt{5}$를 만족시키는 $t$의 값의 범위는? [5점]",
    "choices": [
      "$1\\le t\\le 5$",
      "$1\\le t\\le 6$",
      "$2\\le t\\le 5$",
      "$2\\le t\\le 6$",
      "$3\\le t\\le 7$"
    ],
    "answer": "④",
    "solution": "중심 $O$를 원점 $(0,0)$, 동쪽을 $+x$축 방향, 북쪽을 $+y$축 방향으로 정하면 출발한 지 $t$초 후 두 로봇의 위치는 $A(-8+2t, 0)$, $B(0, -4+t)$이다.\n두 점 사이의 거리 $d$에 대하여 $d\\le 2\\sqrt{5}$이므로 $d^2\\le 20$이다.\n$$(-8+2t)^2+(-4+t)^2=4(t-4)^2+(t-4)^2=5(t-4)^2\\le 20$$\n양변을 $5$로 나누면 $(t-4)^2\\le 4$이므로 $-2\\le t-4\\le 2$, 즉 $2\\le t\\le 6$이다.\n정답은 ④이다.",
    "questionPlan": {
      "mode": "EXEMPT",
      "reason": "로봇의 출발 위치, 이동 방향 및 속력 모두 발문에 제시되어 있다."
    },
    "solutionPlan": {
      "reason": "좌표평면 설정 후 시간에 따른 두 점 사이 거리 부등식을 푸는 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "매개변수 거리가 $(t-4)^2\\le 4$로 완전제곱식 형태가 되도록 초기 위치와 속력을 새로 설계했다.",
    "primaryMethod": "동·북 방향을 좌표축으로 두고 $t$초 후 좌표 $A(-8+2t,0), B(0,-4+t)$를 세운다.",
    "decisiveStep": "$5(t-4)^2\\le 20$에서 $2\\le t\\le 6$을 구한다.",
    "crossConceptKeys": [
      "CC_QUADRATIC_INEQUALITY"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-053",
    "problemTypeKey": "PT_COORD_DISTANCE",
    "templateKey": "TPL_COORD_DISTANCE_DIRECT"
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
      "직각삼각형",
      "수직",
      "직선의 방정식"
    ],
    "content": "좌표평면 위의 직각삼각형 $AOB$에서 꼭짓점 $A$의 좌표가 $(2,4)$이고 $\\overline{OA}\\perp\\overline{OB}$, $\\overline{OA}:\\overline{OB}=1:2$일 때, 직선 $AB$의 방정식은? (단, $O$는 원점이고 점 $B$는 제4사분면 위의 점이다.) [5점]",
    "choices": [
      "$y=-\\dfrac{4}{3}x+\\dfrac{14}{3}$",
      "$y=-\\dfrac{4}{3}x+\\dfrac{20}{3}$",
      "$y=-\\dfrac{4}{3}x+\\dfrac{17}{3}$",
      "$y=-\\dfrac{3}{4}x+\\dfrac{11}{2}$",
      "$y=-\\dfrac{3}{4}x+\\dfrac{13}{2}$"
    ],
    "answer": "②",
    "solution": "점 $A(2,4)$에 대하여 $\\overline{OA}\\perp\\overline{OB}$, $\\overline{OA}:\\overline{OB}=1:2$이고 점 $B$는 제4사분면 위의 점이므로 점 $B$의 좌표는 $B(2\\cdot 4, -2\\cdot 2)=B(8,-4)$이다.\n(실제로 $\\dfrac{4}{2}\\cdot\\dfrac{-4}{8}=-1$이고 $\\overline{OB}=\\sqrt{8^2+(-4)^2}=2\\sqrt{20}=2\\overline{OA}$이다.)\n두 점 $A(2,4)$, $B(8,-4)$를 지나는 직선 $AB$의 기울기는 $\\dfrac{-4-4}{8-2}=-\\dfrac{4}{3}$이므로 직선 $AB$의 방정식은\n$$y-4=-\\dfrac{4}{3}(x-2) \\implies y=-\\dfrac{4}{3}x+\\dfrac{20}{3}$$\n정답은 ②이다.",
    "questionPlan": {
      "reason": "수직 조건과 길이 비로 점 B의 좌표를 결정한 뒤 직선 AB의 방정식을 구하는 순수 해석기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "수직 회전 비율 좌표 결정과 두 점 직선 공식만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점 $B$의 사분면을 제4사분면으로 명시해 유일한 직선 $AB$를 결정하게 했다.",
    "primaryMethod": "$\\overline{OA}\\perp\\overline{OB}$와 $1:2$ 비율 및 제4사분면 조건으로 $B(8,-4)$를 구한다.",
    "decisiveStep": "두 점 $A(2,4), B(8,-4)$를 지나는 직선 $y=-\\dfrac{4}{3}x+\\dfrac{20}{3}$을 세운다.",
    "crossConceptKeys": [
      "CC_LINE_PERPENDICULAR"
    ],
    "conditionKeys": [
      "COND_FOURTH_QUADRANT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-060",
    "problemTypeKey": "PT_LINE_EQUATION",
    "templateKey": "TPL_LINE_TWO_POINTS"
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "서술형 1",
    "displayNo": "서술형 1",
    "sourceOrdinal": 23,
    "points": 5.0,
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
      "중점"
    ],
    "content": "[서술형1] 두 점 $A(2,-1)$, $B(6,7)$에 대하여 선분 $AB$를 $1:3$으로 내분하는 점과 $1:3$으로 외분하는 점을 잇는 선분의 중점의 좌표를 구하시오. [5점]",
    "choices": [],
    "answer": "$\\left(\\dfrac{3}{2},-2\\right)$",
    "solution": "선분 $AB$를 $1:3$으로 내분하는 점 $P$의 좌표는\n$$P\\left(\\dfrac{1\\cdot 6+3\\cdot 2}{1+3},\\;\\dfrac{1\\cdot 7+3\\cdot(-1)}{1+3}\\right)=P(3,1)$$\n선분 $AB$를 $1:3$으로 외분하는 점 $Q$의 좌표는\n$$Q\\left(\\dfrac{1\\cdot 6-3\\cdot 2}{1-3},\\;\\dfrac{1\\cdot 7-3\\cdot(-1)}{1-3}\\right)=Q(0,-5)$$\n따라서 선분 $PQ$의 중점의 좌표는\n$$\\left(\\dfrac{3+0}{2},\\;\\dfrac{1+(-5)}{2}\\right)=\\left(\\dfrac{3}{2},-2\\right)$$",
    "questionPlan": {
      "reason": "내분점과 외분점을 각각 구한 뒤 두 점의 중점 좌표를 구하는 순수 해석기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "내분점, 외분점, 중점 공식의 순차 적용만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$1:3$ 외분(음수 분모)을 사용하여 부호 실수 없이 중점을 구하게 했다.",
    "primaryMethod": "내분점 $P(3,1)$과 $1:3$ 외분점 $Q(0,-5)$를 각각 구한다.",
    "decisiveStep": "두 점 $P, Q$의 중점 $\\left(\\dfrac{3}{2},-2\\right)$를 계산한다.",
    "crossConceptKeys": [
      "CC_MIDPOINT"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-056",
    "problemTypeKey": "PT_COORD_SECTION",
    "templateKey": "TPL_SECTION_EXTERNAL"
  },
  {
    "id": 24,
    "sourceQid": "24",
    "sourceQuestionNo": "서술형 2",
    "displayNo": "서술형 2",
    "sourceOrdinal": 24,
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
      "판별식"
    ],
    "content": "[서술형2] 이차부등식 $ax^2+4x+a-3>0$이 모든 실수 $x$에 대하여 항상 성립하도록 하는 실수 $a$의 값의 범위를 구하시오. [7점]",
    "choices": [],
    "answer": "$a>4$",
    "solution": "주어진 식이 이차부등식이므로 $a\\neq 0$이고, 모든 실수 $x$에 대하여 항상 $ax^2+4x+a-3>0$이 성립하려면 최고차항 계수 $a>0$이고 판별식 $D<0$이어야 한다.\n$$\\dfrac{D}{4}=2^2-a(a-3)=4-a^2+3a<0 \\implies a^2-3a-4>0$$\n인수분해하면 $(a-4)(a+1)>0$이므로 $a<-1$ 또는 $a>4$이다.\n$a>0$과 연립하면 구하는 실수 $a$의 값의 범위는 $a>4$이다.",
    "questionPlan": {
      "reason": "모든 실수에서 성립하는 이차부등식의 최고차항 부호와 판별식 조건을 푸는 순수 대수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "a>0 조건과 판별식 이차부등식 풀이만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "계수를 새로 설정하여 $a>0$ 조건과 $D/4<0$의 연립 범위를 서술하게 했다.",
    "primaryMethod": "$a>0$과 $\\dfrac{D}{4}=4-a(a-3)<0$을 세운다.",
    "decisiveStep": "$(a-4)(a+1)>0$과 $a>0$을 연립해 $a>4$를 구한다.",
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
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
    "id": 25,
    "sourceQid": "25",
    "sourceQuestionNo": "서술형 3",
    "displayNo": "서술형 3",
    "sourceOrdinal": 25,
    "points": 8.0,
    "questionType": "서술형",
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
      "서술형",
      "원",
      "삼각형의 넓이",
      "점과 직선 사이의 거리"
    ],
    "content": "[서술형3] 원 $(x-1)^2+(y-2)^2=4$ 위를 움직이는 점 $P$와 두 점 $A(3,0)$, $B(0,-4)$로 이루어지는 $\\triangle ABP$의 넓이의 최댓값을 $M$, 최솟값을 $m$이라 할 때, $M-m$의 값을 구하시오. [8점]",
    "choices": [],
    "answer": "$10$",
    "solution": "두 점 $A(3,0)$, $B(0,-4)$ 사이의 거리는 $\\overline{AB}=\\sqrt{3^2+(-4)^2}=5$이고, 직선 $AB$의 방정식은 $\\dfrac{x}{3}+\\dfrac{y}{-4}=1$, 즉 $4x-3y-12=0$이다.\n원의 중심 $(1,2)$와 직선 $4x-3y-12=0$ 사이의 거리 $d$는\n$$d=\\dfrac{|4\\cdot 1-3\\cdot 2-12|}{\\sqrt{4^2+(-3)^2}}=\\dfrac{14}{5}$$\n원의 반지름의 길이가 $r=2$이고 $d=\\dfrac{14}{5}>2$이므로 직선 $AB$는 원과 만나지 않는다.\n따라서 점 $P$와 직선 $AB$ 사이의 거리의 최댓값은 $d+r$, 최솟값은 $d-r$이므로\n$$M=\\dfrac{1}{2}\\cdot\\overline{AB}\\cdot(d+r),\\quad m=\\dfrac{1}{2}\\cdot\\overline{AB}\\cdot(d-r)$$\n그러므로 $M-m=\\dfrac{1}{2}\\cdot\\overline{AB}\\cdot 2r=\\overline{AB}\\cdot r=5\\cdot 2=10$이다.",
    "questionPlan": {
      "mode": "EXEMPT",
      "reason": "원의 방정식과 두 고정점의 좌표 모두 발문에 제시되어 있다."
    },
    "solutionPlan": {
      "reason": "중심-직선 거리 d와 반지름 r의 대소 비교 후 M-m = AB * r을 도출하는 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반지름 $2$인 원과 $3-4-5$ 직각절편 직선을 사용해 $d>r$ 확인과 $M-m=10$을 유도하게 했다.",
    "primaryMethod": "$\\overline{AB}=5$와 중심 $(1,2)$에서 직선 $AB$까지의 거리 $d=\\dfrac{14}{5}>2$를 확인한다.",
    "decisiveStep": "$M-m=\\overline{AB}\\cdot r=5\\cdot 2=10$을 계산한다.",
    "crossConceptKeys": [
      "CC_TRIANGLE_AREA",
      "CC_COORD_DISTANCE"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-065",
    "problemTypeKey": "PT_POINT_LINE_DISTANCE",
    "templateKey": "TPL_DISTANCE_AREA_APPLICATION"
  }
];
