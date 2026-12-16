window.examTitle = "20_순천고_2학기_중간_고1_유사2";
window.examDisplayTitle = "2020 순천고 2학기 중간고사 고1 수학 유사2";
window.examMeta = {
  "stem": "20_순천고_2학기_중간_고1_유사2",
  "sourceArchiveFile": "original/high/h1/2mid/20_순천고_2학기_중간_고1_기출.js",
  "examFolder": "2mid",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 21,
  "totalScore": 100.0,
  "ans_seq": [
    3,
    5,
    4,
    1,
    2,
    3,
    1,
    2,
    4,
    5,
    4,
    1,
    5,
    2,
    4,
    3,
    3,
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
    "category": "두 점 사이의 거리",
    "tags": [
      "수학(상)",
      "평면좌표",
      "완전제곱식",
      "최솟값"
    ],
    "content": "좌표평면 위의 두 점 $A(2,5)$, $B(-2,3)$과 직선 $y=x$ 위를 움직이는 점 $P$에 대하여 $\\overline{AP}^2+\\overline{BP}^2$이 최소가 될 때의 점 $P$의 좌표를 $(a,a)$, 그 최솟값을 $m$이라 하자. $a+m$의 값은? [4.5점]",
    "choices": [
      "24",
      "26",
      "28",
      "30",
      "32"
    ],
    "answer": "③",
    "solution": "점 $P$가 직선 $y=x$ 위에 있으므로 $P(t,t)$ ($t$는 실수)라 하자.\n$\\overline{AP}^2+\\overline{BP}^2 = \\{(t-2)^2+(t-5)^2\\}+\\{(t+2)^2+(t-3)^2\\}$\n$= (2t^2-14t+29)+(2t^2-2t+13) = 4t^2-16t+42 = 4(t-2)^2+26$이다.\n따라서 $t=2$일 때 최솟값 $26$을 가지므로 $a=2$, $m=26$이고, $a+m=2+26=28$이다.",
    "questionPlan": {
      "reason": "직선 $y=x$ 위 동점의 좌표를 매개변수로 두어 거리 제곱합의 최솟값을 구하는 순수 수식 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "이차식의 완전제곱식 변형으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선 $y=x$ 위의 동점 $P(t,t)$에 대해 거리 제곱의 합을 완전제곱식으로 정리해 최솟값과 그때의 좌표를 함께 구하는 문항이다.",
    "primaryMethod": "$P(t,t)$로 두고 $\\overline{AP}^2+\\overline{BP}^2$을 $t$의 이차식으로 정리한 뒤 완전제곱식으로 최솟값과 $t$를 구한다.",
    "decisiveStep": "$4t^2-16t+42=4(t-2)^2+26$에서 $a=2$와 $m=26$을 동시에 얻는 단계이다.",
    "crossConceptKeys": [
      "CC_QUADRATIC_MIN"
    ],
    "conditionKeys": [
      "COND_POINT_ON_LINE"
    ],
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
    "points": 4.1,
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
    "category": "평행사변형의 성질",
    "tags": [
      "수학(상)",
      "평행사변형",
      "중점",
      "거리"
    ],
    "content": "세 점 $A(-2,4)$, $B(2,-2)$, $C(6,2)$와 점 $D(a,b)$를 꼭짓점으로 하는 사각형 $ABCD$가 평행사변형일 때, 두 대각선의 교점 $M$과 점 $D$ 사이의 거리 $\\overline{MD}^2$의 값은? [4.1점]",
    "choices": [
      "16",
      "18",
      "20",
      "24",
      "25"
    ],
    "answer": "⑤",
    "solution": "평행사변형 $ABCD$에서 두 대각선 $AC, BD$의 교점 $M$은 두 대각선의 공통 중점이다.\n선분 $AC$의 중점 $M$의 좌표는 $\\left(\\dfrac{-2+6}{2},\\;\\dfrac{4+2}{2}\\right)=(2,3)$이다.\n선분 $BD$의 중점도 $(2,3)$이므로 $\\dfrac{2+a}{2}=2$, $\\dfrac{-2+b}{2}=3$에서 $a=2$, $b=8$이다.\n따라서 $\\overline{MD}^2=(2-2)^2+(8-3)^2=25$이다.",
    "questionPlan": {
      "reason": "평행사변형의 대각선 중점 성질과 두 점 사이의 거리를 구하는 순수 수식 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "중점 좌표 공식과 거리 제곱 계산으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행사변형의 대각선 교점 $M$과 꼭짓점 $D$의 좌표를 함께 구해 $\\overline{MD}^2$을 계산하는 문항이다.",
    "primaryMethod": "대각선 $AC$의 중점 $M$을 구한 뒤 $BD$의 중점 일치로 $D$를 찾아 $\\overline{MD}^2$을 계산한다.",
    "decisiveStep": "$M(2,3)$과 $D(2,8)$을 차례로 확정하여 거리 제곱 $25$를 얻는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_DIAGONAL_BISECT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-058",
    "problemTypeKey": "PT_COORD_CENTROID",
    "templateKey": "TPL_CENTROID_APPLICATION"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 4.2,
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
    "category": "삼각형의 무게중심",
    "tags": [
      "수학(상)",
      "무게중심",
      "곱셈공식의변형"
    ],
    "content": "세 점 $A(a,2b)$, $B(b,2a)$, $C(3,ab)$를 꼭짓점으로 하는 삼각형 $ABC$의 무게중심이 $G(3,5)$일 때, 두 상수 $a, b$에 대하여 $(a-b)^2$의 값은? [4.2점]",
    "choices": [
      "12",
      "16",
      "20",
      "24",
      "28"
    ],
    "answer": "④",
    "solution": "무게중심의 좌표 공식에 의하여\n$\\dfrac{a+b+3}{3}=3$에서 $a+b=6$이고,\n$\\dfrac{2b+2a+ab}{3}=5$에서 $2(a+b)+ab=15$이다.\n여기에 $a+b=6$을 대입하면 $12+ab=15$이므로 $ab=3$이다.\n따라서 $(a-b)^2=(a+b)^2-4ab=6^2-4\\cdot 3=36-12=24$이다.",
    "questionPlan": {
      "reason": "무게중심 좌표 공식과 곱셈공식의 변형을 결합한 순수 수식 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "연립식과 곱셈공식 변형 계산으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "무게중심의 두 좌표 방정식에서 $a+b$와 $ab$를 순차적으로 구해 $(a-b)^2$을 계산하는 문항이다.",
    "primaryMethod": "무게중심 공식으로 $a+b=6$, $2(a+b)+ab=15$를 연립해 $ab=3$을 구한 뒤 $(a-b)^2$을 계산한다.",
    "decisiveStep": "$a+b=6$을 두 번째 식에 대입해 $ab=3$을 구하고 $(a+b)^2-4ab$에 넣는 단계이다.",
    "crossConceptKeys": [
      "CC_SYMMETRIC_POLYNOMIAL"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-057",
    "problemTypeKey": "PT_COORD_CENTROID",
    "templateKey": "TPL_CENTROID_DIRECT"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 4.5,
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
      "수학(상)",
      "기울기",
      "이차방정식",
      "근과계수의관계"
    ],
    "content": "서로 다른 세 점 $A(1,1)$, $B(k,4)$, $C(3,k+3)$이 한 직선 위에 있도록 하는 모든 실수 $k$의 값의 합은? [4.5점]",
    "choices": [
      "-1",
      "0",
      "1",
      "2",
      "3"
    ],
    "answer": "①",
    "solution": "세 점 $A, B, C$가 서로 다르므로 $k\\neq 1$이다. 세 점이 한 직선 위에 있으려면 직선 $AB$와 직선 $AC$의 기울기가 같아야 하므로\n$\\dfrac{4-1}{k-1}=\\dfrac{(k+3)-1}{3-1}$, 즉 $\\dfrac{3}{k-1}=\\dfrac{k+2}{2}$이다.\n양변에 $2(k-1)$을 곱하면 $(k-1)(k+2)=6$, 즉 $k^2+k-8=0$이다.\n이 이차방정식의 판별식은 $D=1^2-4\\cdot 1\\cdot(-8)=33>0$이고 $k=1$은 근이 아니므로 서로 다른 두 실근을 갖는다.\n따라서 근과 계수의 관계에 의하여 모든 실수 $k$의 값의 합은 $-1$이다.",
    "questionPlan": {
      "reason": "세 점의 공선 조건을 기울기 등식으로 세워 이차방정식 근의 합을 구하는 순수 수식 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "기울기 등식과 근과 계수의 관계로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 점이 한 직선 위에 있을 조건에서 이차방정식을 도출하고 실근 존재를 확인해 모든 $k$의 합을 구하는 문항이다.",
    "primaryMethod": "직선 $AB$와 $AC$의 기울기가 같다는 식에서 $k^2+k-8=0$을 얻고 판별식 확인 후 근과 계수의 관계를 적용한다.",
    "decisiveStep": "분모 $k-1\\neq 0$과 판별식 $D>0$을 점검해 근과 계수의 관계로 합 $-1$을 확정하는 단계이다.",
    "crossConceptKeys": [
      "CC_QUADRATIC_VIETA"
    ],
    "conditionKeys": [
      "COND_COLLINEAR_POINTS"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-060",
    "problemTypeKey": "PT_LINE_EQUATION",
    "templateKey": "TPL_LINE_TWO_POINTS"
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
    "subUnitKey": "H15-SA-10-DISTANCE_ANGLE",
    "conceptClusterKey": "H15-SA-10-DISTANCE_ANGLE",
    "category": "직선의 방정식의 활용",
    "tags": [
      "수학(상)",
      "직선의방정식",
      "넓이이등분",
      "정점"
    ],
    "content": "직선 $2x+y=6$과 $x$축, $y$축으로 둘러싸인 삼각형의 넓이를 직선 $kx+(k-1)y-2k+2=0$이 이등분할 때, 실수 $k$의 값은? [4.8점]",
    "choices": [
      "$-\\dfrac{1}{7}$",
      "$-\\dfrac{2}{7}$",
      "$-\\dfrac{3}{7}$",
      "$-\\dfrac{4}{7}$",
      "$-\\dfrac{5}{7}$"
    ],
    "answer": "②",
    "solution": "직선 $2x+y=6$과 $x$축, $y$축의 교점을 각각 $A(3,0)$, $B(0,6)$이라 하면 $\\triangle OAB$의 넓이는 $\\dfrac{1}{2}\\times 3\\times 6=9$이다.\n한편 직선 $kx+(k-1)y-2k+2=0$을 $k$에 대하여 정리하면 $k(x+y-2)-(y-2)=0$이므로, 이 직선은 $k$의 값에 관계없이 항상 점 $C(0,2)$를 지난다.\n점 $C(0,2)$는 선분 $OB$ 위에 있고 $\\triangle OAC$의 넓이는 $\\dfrac{1}{2}\\times 3\\times 2=3 < \\dfrac{9}{2}$이므로, 이 직선은 선분 $AB$와 점 $P(x_0, y_0)$에서 만나야 한다.\n$\\triangle CBP$의 넓이가 $\\dfrac{9}{2}$이어야 하므로 $\\dfrac{1}{2}\\times(6-2)\\times x_0=\\dfrac{9}{2}$에서 $x_0=\\dfrac{9}{4}$이다.\n점 $P$가 직선 $2x+y=6$ 위에 있으므로 $y_0=6-2\\times\\dfrac{9}{4}=\\dfrac{3}{2}$이다.\n직선 $kx+(k-1)y-2k+2=0$에 $\\left(\\dfrac{9}{4},\\;\\dfrac{3}{2}\\right)$을 대입하면 $\\dfrac{9}{4}k+\\dfrac{3}{2}(k-1)-2k+2=0$, 즉 $\\dfrac{7}{4}k+\\dfrac{1}{2}=0$이므로 $k=-\\dfrac{2}{7}$이다.",
    "questionPlan": {
      "reason": "정점을 지나는 직선이 좌표축 삼각형의 넓이를 이등분할 조건을 구하는 수식 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "항등식 정점 추출과 삼각형 넓이 비례 계산으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선이 $k$에 관계없이 지나는 정점 $(0,2)$를 먼저 찾고, 넓이 이등분 교점의 좌표를 구해 $k$를 역산하는 문항이다.",
    "primaryMethod": "직선을 $k(x+y-2)-(y-2)=0$으로 정리해 정점 $(0,2)$를 찾고, 넓이 $\\frac{9}{2}$가 되는 변 위의 교점 좌표를 대입한다.",
    "decisiveStep": "정점 $(0,2)$에서 $A(3,0)$을 이은 넓이 $3$이 $\\frac{9}{2}$보다 작으므로 교점이 선분 $AB$ 위에 있음을 판정하는 단계이다.",
    "crossConceptKeys": [
      "CC_FIXED_POINT_LINE"
    ],
    "conditionKeys": [
      "COND_AREA_BISECTION"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-065",
    "problemTypeKey": "PT_POINT_LINE_DISTANCE",
    "templateKey": "TPL_DISTANCE_AREA_APPLICATION"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 4.6,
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
      "수학(상)",
      "평행",
      "두직선사이의거리"
    ],
    "content": "두 직선 $2x-y+3=0$과 $ax+2y+b=0$이 서로 평행하고 두 직선 사이의 거리가 $2\\sqrt{5}$일 때, $a+b$의 최댓값은? (단, $a, b$는 상수) [4.6점]",
    "choices": [
      "6",
      "8",
      "10",
      "12",
      "14"
    ],
    "answer": "③",
    "solution": "두 직선 $2x-y+3=0$과 $ax+2y+b=0$이 평행하므로 $\\dfrac{a}{2}=\\dfrac{2}{-1}\\neq\\dfrac{b}{3}$에서 $a=-4$이다.\n두 번째 직선의 방정식은 $-4x+2y+b=0$, 즉 $2x-y-\\dfrac{b}{2}=0$이다.\n평행한 두 직선 사이의 거리가 $2\\sqrt{5}$이므로\n$\\dfrac{\\left|3-\\left(-\\dfrac{b}{2}\\right)\\right|}{\\sqrt{2^2+(-1)^2}}=2\\sqrt{5}$, 즉 $\\left|3+\\dfrac{b}{2}\\right|=10$이다.\n따라서 $3+\\dfrac{b}{2}=10$에서 $b=14$이거나, $3+\\dfrac{b}{2}=-10$에서 $b=-26$이다.\n그러므로 $a+b$의 최댓값은 $-4+14=10$이다.",
    "questionPlan": {
      "reason": "평행 조건과 평행한 두 직선 사이의 거리 공식으로 미정계수를 구하는 순수 수식 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "계수 비와 절댓값 방정식 풀이로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행 조건으로 $a$를 먼저 정하고 거리 공식의 절댓값 방정식에서 $b$의 두 후보 중 최댓값을 고르는 문항이다.",
    "primaryMethod": "평행 조건으로 $a=-4$를 구해 $x, y$ 계수를 맞춘 뒤 두 직선 사이의 거리 공식으로 $b$를 구한다.",
    "decisiveStep": "$-4x+2y+b=0$을 $2x-y-\\frac{b}{2}=0$으로 맞추어 거리 공식에 대입하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_PARALLEL_LINES"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-064",
    "problemTypeKey": "PT_POINT_LINE_DISTANCE",
    "templateKey": "TPL_POINT_LINE_DISTANCE_DIRECT"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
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
    "category": "원과 직선",
    "tags": [
      "수학(상)",
      "원의방정식",
      "수선의발",
      "최댓값",
      "최솟값"
    ],
    "content": "좌표평면 위의 두 원 $C_1:(x-1)^2+(y-2)^2=4$, $C_2:(x-9)^2+(y-8)^2=9$와 직선 $l:3x-4y+5=0$이 있다. 원 $C_1$ 위의 점 $P$에서 직선 $l$에 내린 수선의 발을 $H_1$, 원 $C_2$ 위의 점 $Q$에서 직선 $l$에 내린 수선의 발을 $H_2$라 하자. 선분 $H_1H_2$의 길이의 최댓값을 $M$, 최솟값을 $m$이라 할 때, $M\\times m$의 값은? [4.5점]",
    "choices": [
      "75",
      "80",
      "85",
      "90",
      "95"
    ],
    "answer": "①",
    "solution": "두 원 $C_1, C_2$의 중심을 각각 $O_1(1,2)$, $O_2(9,8)$이라 하고, 두 중심에서 직선 $l:3x-4y+5=0$에 내린 수선의 발을 각각 $A_1, A_2$라 하자.\n두 중심 사이의 거리는 $\\overline{O_1O_2}=\\sqrt{(9-1)^2+(8-2)^2}=10$이다.\n중심 $O_1(1,2)$와 직선 $l$ 사이의 거리는 $\\dfrac{|3\\cdot 1-4\\cdot 2+5|}{\\sqrt{3^2+(-4)^2}}=0$이고,\n중심 $O_2(9,8)$과 직선 $l$ 사이의 거리는 $\\dfrac{|3\\cdot 9-4\\cdot 8+5|}{5}=0$이다.\n즉, 두 중심 $O_1, O_2$가 모두 직선 $l$ 위에 있으므로 $A_1=O_1$, $A_2=O_2$이고 $\\overline{A_1A_2}=10$이다.\n원 $C_1$ 위의 점 $P$의 수선의 발 $H_1$은 선분 $O_1$ 중심 길이 $2$ 범위($\\overline{O_1H_1}\\leq 2$)에 있고,\n원 $C_2$ 위의 점 $Q$의 수선의 발 $H_2$는 중심 $O_2$ 기준 길이 $3$ 범위($\\overline{O_2H_2}\\leq 3$)에 있다.\n$\\overline{O_1O_2}=10 > 2+3=5$이므로 두 구간은 서로 만나지 않는다.\n따라서 $\\overline{H_1H_2}$의 최댓값은 $M=10+2+3=15$, 최솟값은 $m=10-2-3=5$이다.\n그러므로 $M\\times m=15\\times 5=75$이다.",
    "questionPlan": {
      "reason": "두 원 위의 점에서 직선에 내린 정사영 구간의 거리의 최댓값과 최솟값을 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "두 원의 중심이 모두 직선 $l$ 위에 있음을 확인해 정사영 구간의 양 끝 거리로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선 $l$ 위로의 수선의 발 집합이 각 원의 지름 구간임을 파악해 두 구간 사이의 최대·최소 거리의 곱을 구하는 고난도 문항이다.",
    "primaryMethod": "두 중심 $O_1(1,2), O_2(9,8)$이 직선 $l$ 위에 있음을 확인해 각 원의 정사영 구간 $[0,2], [7,13]$의 최대·최소 거리를 구한다.",
    "decisiveStep": "두 중심이 직선 $l$ 위에 있고 중심거리 $10 > r_1+r_2=5$임을 이용해 $M=10+5, m=10-5$를 도출하는 단계이다.",
    "crossConceptKeys": [
      "CC_PROJECTION_INTERVAL"
    ],
    "conditionKeys": [
      "COND_DISJOINT_PROJECTIONS"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-072",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4.5,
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
    "category": "도형의 대칭이동",
    "tags": [
      "수학(상)",
      "대칭이동",
      "원의중심",
      "넓이이등분"
    ],
    "content": "직선 $2x-y+4=0$을 원점에 대하여 대칭이동한 직선이 원 $x^2+y^2-2ax+4y+1=0$의 넓이를 이등분할 때, 상수 $a$의 값은? [4.5점]",
    "choices": [
      "-1",
      "1",
      "2",
      "3",
      "4"
    ],
    "answer": "②",
    "solution": "직선 $2x-y+4=0$을 원점에 대하여 대칭이동하면 $x$ 대신 $-x$, $y$ 대신 $-y$를 대입하여\n$-2x+y+4=0$, 즉 $2x-y-4=0$이다.\n원 $x^2+y^2-2ax+4y+1=0$을 표준형으로 고치면 $(x-a)^2+(y+2)^2=a^2+3$이므로 중심은 $(a,-2)$이다.\n직선이 원의 넓이를 이등분하려면 원의 중심 $(a,-2)$를 지나야 하므로\n$2a-(-2)-4=0$에서 $2a=2$, 즉 $a=1$이다.",
    "questionPlan": {
      "reason": "직선의 원점대칭이동과 원의 넓이 이등분 조건을 연립하는 순수 수식 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "대칭이동 공식과 원의 중심 대입으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선을 원점에 대하여 대칭이동한 방정식을 구한 뒤 원의 중심 좌표를 대입해 미지수를 찾는 문항이다.",
    "primaryMethod": "원점대칭이동으로 직선 $2x-y-4=0$을 구하고 원의 중심 $(a,-2)$를 대입해 $a$를 구한다.",
    "decisiveStep": "원의 넓이 이등분 조건이 직선이 원의 중심 $(a,-2)$를 지남과 동치임을 적용하는 단계이다.",
    "crossConceptKeys": [
      "CC_CIRCLE_AREA_BISECTION"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-076",
    "problemTypeKey": "PT_MOVE_POINT_REFLECTION",
    "templateKey": "TT_POINT_REFLECTION_BASIC"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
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
    "category": "원과 직선의 접선",
    "tags": [
      "수학(상)",
      "평행이동",
      "접선",
      "점과직선사이의거리"
    ],
    "content": "직선 $y=2x-1$을 $x$축의 방향으로 $a$만큼 평행이동하였더니 원 $(x-2)^2+(y+1)^2=5$와 접하였다. 이를 만족시키는 모든 실수 $a$의 값의 곱은? [4.3점]",
    "choices": [
      "$-\\dfrac{5}{4}$",
      "$-\\dfrac{7}{4}$",
      "$-2$",
      "$-\\dfrac{9}{4}$",
      "$-\\dfrac{11}{4}$"
    ],
    "answer": "④",
    "solution": "직선 $y=2x-1$을 $x$축의 방향으로 $a$만큼 평행이동한 직선의 방정식은\n$y=2(x-a)-1$, 즉 $2x-y-2a-1=0$이다.\n이 직선이 중심이 $(2,-1)$이고 반지름의 길이가 $\\sqrt{5}$인 원과 접하므로 중심에서 직선까지의 거리가 $\\sqrt{5}$이다.\n$\\dfrac{|2\\cdot 2-(-1)-2a-1|}{\\sqrt{2^2+(-1)^2}}=\\sqrt{5}$에서 $|4-2a|=5$이다.\n따라서 $4-2a=5$이면 $a=-\\dfrac{1}{2}$, $4-2a=-5$이면 $a=\\dfrac{9}{2}$이다.\n그러므로 모든 실수 $a$의 값의 곱은 $\\left(-\\dfrac{1}{2}\\right)\\times\\dfrac{9}{2}=-\\dfrac{9}{4}$이다.",
    "questionPlan": {
      "reason": "평행이동한 직선과 원의 접선 조건 $d=r$을 푸는 순수 수식 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "평행이동 식과 절댓값 방정식 풀이로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선을 $x$축 방향으로 평행이동한 뒤 원의 중심과 직선 사이의 거리 $d=r$ 조건으로 두 $a$의 곱을 구하는 문항이다.",
    "primaryMethod": "$x$ 대신 $x-a$를 대입해 평행이동 직선을 세우고, 원의 중심 $(2,-1)$에서의 거리 $d=\\sqrt{5}$를 푼다.",
    "decisiveStep": "$|4-2a|=5$에서 두 근 $-\\frac{1}{2}$과 $\\frac{9}{2}$를 구해 곱 $-\\frac{9}{4}$를 얻는 단계이다.",
    "crossConceptKeys": [
      "CC_TRANSLATION_LINE"
    ],
    "conditionKeys": [
      "COND_TANGENCY_D_EQ_R"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-071",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_GIVEN_SLOPE"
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
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-CIRCLE_EQUATION",
    "conceptClusterKey": "H15-SA-11-CIRCLE_EQUATION",
    "category": "원의 방정식",
    "tags": [
      "수학(상)",
      "원의방정식",
      "반지름",
      "부등식"
    ],
    "content": "방정식 $x^2+y^2-4x+6y+k=0$이 반지름의 길이가 $2$ 이상인 원을 나타내도록 하는 정수 $k$의 최댓값은? [4.2점]",
    "choices": [
      "5",
      "6",
      "7",
      "8",
      "9"
    ],
    "answer": "⑤",
    "solution": "주어진 방정식을 표준형으로 변형하면\n$(x-2)^2+(y+3)^2=13-k$이다.\n이 원의 반지름의 길이가 $2$ 이상이려면 $r^2=13-k\\geq 2^2=4$이어야 하므로 $k\\leq 9$이다.\n따라서 정수 $k$의 최댓값은 $9$이다.",
    "questionPlan": {
      "reason": "원의 일반형을 표준형으로 고쳐 반지름 제곱 조건을 푸는 순수 수식 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "완전제곱식 변형과 일차부등식 풀이로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원의 일반형을 표준형으로 변형한 뒤 반지름 하한 조건 $r^2\\geq 4$를 만족하는 정수 $k$의 최댓값을 구하는 문항이다.",
    "primaryMethod": "$(x-2)^2+(y+3)^2=13-k$로 고친 뒤 $13-k\\geq 4$를 풀어 정수 $k$의 최댓값을 구한다.",
    "decisiveStep": "반지름의 길이가 $2$ 이상인 조건을 $13-k\\geq 4$로 세워 $k\\leq 9$를 얻는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RADIUS_LOWER_BOUND"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-067",
    "problemTypeKey": "PT_CIRCLE_EQUATION",
    "templateKey": "TM_CIRCLE_EXISTENCE_CONDITION"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.8,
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
    "category": "도형의 대칭이동",
    "tags": [
      "수학(상)",
      "대칭이동",
      "두원사이의거리",
      "최댓값",
      "최솟값"
    ],
    "content": "원 $(x-2)^2+(y+1)^2=4$ 위를 움직이는 두 점 $P, Q$에 대하여 점 $P$를 직선 $y=-x$에 대하여 대칭이동한 점을 $P'$, 점 $Q$를 원점에 대하여 대칭이동한 점을 $Q'$라 하자. 선분 $P'Q'$의 길이의 최댓값을 $M$, 최솟값을 $m$이라 할 때, $M\\times m$의 값은? [4.8점]",
    "choices": [
      "0",
      "1",
      "$\\sqrt{2}$",
      "2",
      "$2\\sqrt{2}$"
    ],
    "answer": "④",
    "solution": "원 $C:(x-2)^2+(y+1)^2=4$의 중심은 $(2,-1)$이고 반지름의 길이는 $2$이다.\n점 $P'$는 원 $C$를 직선 $y=-x$에 대하여 대칭이동한 원 $C_1$ 위의 점이므로, $C_1$의 중심은 $O_1(1,-2)$이고 반지름의 길이는 $2$이다.\n점 $Q'$는 원 $C$를 원점에 대하여 대칭이동한 원 $C_2$ 위의 점이므로, $C_2$의 중심은 $O_2(-2,1)$이고 반지름의 길이는 $2$이다.\n두 중심 사이의 거리는 $d=\\overline{O_1O_2}=\\sqrt{(1-(-2))^2+(-2-1)^2}=\\sqrt{9+9}=3\\sqrt{2}$이다.\n$3\\sqrt{2}>2+2=4$이므로 두 원 $C_1, C_2$는 서로 외부에 있다.\n따라서 $\\overline{P'Q'}$의 최댓값은 $M=3\\sqrt{2}+4$, 최솟값은 $m=3\\sqrt{2}-4$이므로\n$M\\times m=(3\\sqrt{2}+4)(3\\sqrt{2}-4)=18-16=2$이다.",
    "questionPlan": {
      "reason": "두 대칭이동된 원 위의 두 점 사이 거리의 최대·최소를 중심거리와 반지름으로 구하는 수식 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "대칭이동된 두 원의 중심거리 계산과 합차공식으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "서로 다른 대칭이동($y=-x$, 원점)을 거친 두 원이 서로 외부에 있음을 확인하고 최대·최소 거리의 곱을 구하는 문항이다.",
    "primaryMethod": "원 $C$를 $y=-x$와 원점에 각각 대칭이동한 두 원의 중심거리 $d=3\\sqrt{2}$를 구해 $M=d+4, m=d-4$를 곱한다.",
    "decisiveStep": "$d=3\\sqrt{2}>4$로 두 원이 떨어져 있음을 확인해 $m=3\\sqrt{2}-4$를 확정하는 단계이다.",
    "crossConceptKeys": [
      "CC_TWO_CIRCLES_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_DISJOINT_CIRCLES"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-077",
    "problemTypeKey": "PT_MOVE_LINE_REFLECTION",
    "templateKey": "TT_LINE_REFLECTION_EQUATION"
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
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-REFLECTION",
    "conceptClusterKey": "H15-SA-12-REFLECTION",
    "category": "점의 직선 대칭이동",
    "tags": [
      "수학(상)",
      "대칭이동",
      "수직이등분선",
      "연립방정식"
    ],
    "content": "직선 $2x+y-3=0$에 대하여 점 $(1,6)$과 대칭인 점의 좌표를 $(a,b)$라 할 때, $a+b$의 값은? [4.7점]",
    "choices": [
      "1",
      "2",
      "3",
      "4",
      "5"
    ],
    "answer": "①",
    "solution": "두 점 $(1,6)$과 $(a,b)$의 중점 $\\left(\\dfrac{a+1}{2},\\;\\dfrac{b+6}{2}\\right)$가 직선 $2x+y-3=0$ 위에 있으므로\n$2\\cdot\\dfrac{a+1}{2}+\\dfrac{b+6}{2}-3=0$, 즉 $2a+b+2=0$이다.\n또 두 점을 잇는 직선이 직선 $2x+y-3=0$과 수직이므로 기울기의 곱이 $-1$이다.\n$\\dfrac{b-6}{a-1}\\times(-2)=-1$에서 $a-1=2b-12$, 즉 $a-2b+11=0$이다.\n두 식을 연립하여 풀면 $a=2b-11$을 $2a+b+2=0$에 대입해 $5b-20=0$이므로 $b=4$, $a=-3$이다.\n따라서 $a+b=-3+4=1$이다.",
    "questionPlan": {
      "reason": "일반 직선에 대한 점의 대칭점을 중점·수직 조건으로 구하는 순수 수식 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "중점 조건과 수직 조건 두 일차식의 연립으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기울기가 $\\pm 1$이 아닌 일반 직선 $2x+y-3=0$에 대하여 중점 조건과 수직 조건을 연립해 대칭점을 구하는 문항이다.",
    "primaryMethod": "중점 $\\left(\\frac{a+1}{2},\\frac{b+6}{2}\\right)$의 직선 대입식과 두 점 기울기 $\\frac{b-6}{a-1}=\\frac{1}{2}$을 연립한다.",
    "decisiveStep": "수직 조건 $\\frac{b-6}{a-1}\\times(-2)=-1$과 중점 대입식을 함께 세워 $(a,b)=(-3,4)$를 구하는 단계이다.",
    "crossConceptKeys": [
      "CC_PERPENDICULAR_BISECTOR"
    ],
    "conditionKeys": [
      "COND_MIDPOINT_AND_PERP"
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
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-01",
    "subUnitKey": "H15-SB-01-SET_OPERATION",
    "conceptClusterKey": "H15-SB-01-SET_OPERATION",
    "category": "집합의 연산",
    "tags": [
      "수학(하)",
      "벤다이어그램",
      "집합연산",
      "드모르간법칙"
    ],
    "content": "다음 벤다이어그램의 색칠한 부분을 나타내는 집합이 아닌 것은? [4.5점]",
    "choices": [
      "$(A\\cup B)-C$",
      "$(A\\cup B)\\cap C^c$",
      "$(A-C)\\cup(B-C)$",
      "$(A^c\\cap B^c)^c\\cap C^c$",
      "$(A\\cap B)-C$"
    ],
    "answer": "⑤",
    "solution": "색칠한 부분은 두 집합 $A, B$의 합집합 $A\\cup B$에서 집합 $C$에 속하는 부분을 제외한 영역이므로 $(A\\cup B)-C$이다.\n① $(A\\cup B)-C$: 색칠한 부분과 같다.\n② $(A\\cup B)\\cap C^c=(A\\cup B)-C$: 색칠한 부분과 같다.\n③ $(A-C)\\cup(B-C)=(A\\cap C^c)\\cup(B\\cap C^c)=(A\\cup B)\\cap C^c=(A\\cup B)-C$: 색칠한 부분과 같다.\n④ 드모르간의 법칙에 의해 $(A^c\\cap B^c)^c=A\\cup B$이므로 $(A^c\\cap B^c)^c\\cap C^c=(A\\cup B)-C$: 색칠한 부분과 같다.\n⑤ $(A\\cap B)-C$는 $A$와 $B$의 공통부분 중에서 $C$를 제외한 부분만을 나타내므로 색칠한 부분과 다르다.\n따라서 옳지 않은 것은 ⑤이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "set-diagram-figure-v1",
      "planPath": "20_순천고_2학기_중간_고1_유사2_plans/q13-problem.plan.json"
    },
    "solutionPlan": {
      "diagramType": "VENN_DIAGRAM",
      "title": "(A∪B)-C 와 (A∩B)-C 영역 비교",
      "panels": [
        {
          "label": "(A∪B)-C",
          "shadedExpression": "(A \\cup B) - C"
        },
        {
          "label": "(A∩B)-C",
          "shadedExpression": "(A \\cap B) - C"
        }
      ],
      "mode": "READY"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "벤다이어그램의 색칠 영역 $(A\\cup B)-C$를 여러 집합 연산 법칙으로 변형한 식들 가운데 동치가 아닌 식을 판별하는 문항이다.",
    "primaryMethod": "색칠 영역을 $(A\\cup B)-C$로 읽은 뒤 분배법칙과 드모르간 법칙으로 각 선지를 비교한다.",
    "decisiveStep": "⑤ $(A\\cap B)-C$는 합집합이 아닌 교집합에서 $C$를 뺀 부분임을 구분하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/20_순천고_2학기_중간_고1_유사2/q13-problem.svg",
    "rpmPrimaryRecordId": "H1-RPM-089",
    "problemTypeKey": "PT_SET_OPERATION",
    "templateKey": "TPL_DIRECT_MIXED_OPERATION"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-01",
    "subUnitKey": "H15-SB-01-SET_OPERATION",
    "conceptClusterKey": "H15-SB-01-SET_OPERATION",
    "category": "집합의 연산과 포함관계",
    "tags": [
      "수학(하)",
      "대칭차집합",
      "서로소",
      "포함관계"
    ],
    "content": "전체집합 $U$의 공집합이 아닌 두 부분집합 $A, B$에 대하여 $(A-B)\\cup(B-A)=A\\cup B$일 때, 다음 중 항상 옳은 것은? [4.5점]",
    "choices": [
      "$A\\subset B$",
      "$A\\subset B^c$",
      "$A\\cup B=U$",
      "$B\\subset A$",
      "$A^c\\subset B^c$"
    ],
    "answer": "②",
    "solution": "$(A-B)\\cup(B-A)=(A\\cup B)-(A\\cap B)$이므로 주어진 조건 $(A-B)\\cup(B-A)=A\\cup B$가 성립하려면 $A\\cap B=\\varnothing$이어야 한다.\n두 집합 $A, B$가 서로소이므로 $A$의 모든 원소는 $B$에 속하지 않는다.\n즉 $A\\subset B^c$가 항상 옳다.",
    "questionPlan": {
      "reason": "대칭차집합과 합집합의 일치 조건을 서로소 관계로 해석하는 순수 수식 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "교집합이 공집합임과 여집합 포함관계 도출로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대칭차집합이 합집합과 같을 조건을 $A\\cap B=\\varnothing$으로 해석해 동치인 포함관계를 찾는 문항이다.",
    "primaryMethod": "$(A-B)\\cup(B-A)=(A\\cup B)-(A\\cap B)$임을 이용해 $A\\cap B=\\varnothing$, 즉 $A\\subset B^c$를 도출한다.",
    "decisiveStep": "서로소 조건 $A\\cap B=\\varnothing$을 포함관계 $A\\subset B^c$로 바꾸어 읽는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_DISJOINT_EQUIVALENCE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-091",
    "problemTypeKey": "PT_SET_OPERATION_LAW",
    "templateKey": "TPL_OPERATION_LAW_JUDGMENT"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-02",
    "subUnitKey": "H15-SB-02-PROPOSITION_BASIC",
    "conceptClusterKey": "H15-SB-02-PROPOSITION_BASIC",
    "category": "명제",
    "tags": [
      "수학(하)",
      "명제",
      "모든과어떤",
      "정수"
    ],
    "content": "전체집합 $U$가 정수 전체의 집합일 때, 다음 중 참인 명제는? [4.1점]",
    "choices": [
      "모든 $x$에 대하여 $x^2>0$이다.",
      "모든 $x$에 대하여 $|x|>x$이다.",
      "어떤 $x$에 대하여 $x^2-2=0$이다.",
      "어떤 $x$에 대하여 $x^2+x=0$이다.",
      "어떤 $x$에 대하여 $2x+1=0$이다."
    ],
    "answer": "④",
    "solution": "① $x=0\\in U$일 때 $0^2=0$이므로 거짓이다.\n② $x=1\\in U$일 때 $|1|=1$이므로 $|1|>1$이 성립하지 않아 거짓이다.\n③ $x^2-2=0$의 해는 $x=\\pm\\sqrt{2}$로 정수가 아니므로 거짓이다.\n④ $x=0\\in U$일 때 $0^2+0=0$이 성립하므로 참이다.\n⑤ $2x+1=0$의 해는 $x=-\\dfrac{1}{2}$로 정수가 아니므로 거짓이다.\n따라서 참인 명제는 ④이다.",
    "questionPlan": {
      "reason": "정수 전체집합에서 전칭·존재 명제의 참·거짓을 판별하는 순수 논리 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "각 선지에 대한 반례 또는 성립 원소 제시로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정수 전체의 집합에서 '모든'과 '어떤'을 포함한 명제의 반례 및 해의 정수 여부를 판별하는 문항이다.",
    "primaryMethod": "전칭 명제는 반례($x=0, 1$)로 거짓을 보이고, 존재 명제는 방정식의 해가 정수인지 확인한다.",
    "decisiveStep": "$x^2+x=0$의 해 $x=0,-1$이 정수 전체집합에 속함을 확인하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER_DOMAIN"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-093",
    "problemTypeKey": "PT_PROPOSITION_JUDGMENT",
    "templateKey": "TPL_PROPOSITION_TRUTH_JUDGMENT"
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
    "variationType": "ADVANCED",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-02",
    "subUnitKey": "H15-SB-02-NECESSARY_SUFFICIENT",
    "conceptClusterKey": "H15-SB-02-NECESSARY_SUFFICIENT",
    "category": "필요조건과 충분조건",
    "tags": [
      "수학(하)",
      "충분조건",
      "필요조건",
      "반례"
    ],
    "content": "두 실수 $x, y$에 대하여 조건 $p$가 조건 $q$이기 위한 충분조건이지만 필요조건이 아닌 것만을 &lt;보기&gt;에서 있는 대로 고른 것은? [4.4점]<br>ㄱ. $p: x+y>2$ \\qquad $q: x>1$ 또는 $y>1$<br>ㄴ. $p: x^2=y^2$ \\qquad $q: x=y$<br>ㄷ. $p: xy>0$ \\qquad $q: |x+y|=|x|+|y|$",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "③",
    "solution": "ㄱ. 대우 명제 '$x\\leq 1$이고 $y\\leq 1$이면 $x+y\\leq 2$이다.'가 참이므로 $p\\implies q$는 참이다. 반면 $x=3, y=-5$이면 $q$는 참이지만 $x+y=-2\\leq 2$이므로 $q\\implies p$는 거짓이다. 따라서 충분조건이지만 필요조건은 아니다.\nㄴ. $x=1, y=-1$이면 $x^2=y^2$이지만 $x\\neq y$이므로 $p\\implies q$는 거짓이다. 반면 $q\\implies p$는 참이므로 필요조건이지만 충분조건은 아니다.\nㄷ. $xy>0$이면 $x, y$의 부호가 같으므로 $|x+y|=|x|+|y|$가 성립한다($p\\implies q$ 참). 반면 $x=0, y=1$이면 $|x+y|=|x|+|y|$가 성립하지만 $xy=0$이므로 $q\\implies p$는 거짓이다. 따라서 충분조건이지만 필요조건은 아니다.\n그러므로 옳은 것은 ㄱ, ㄷ이다.",
    "questionPlan": {
      "reason": "명제 조건 쌍의 충분성·필요성을 대우와 반례로 판별하는 순수 논리 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "ㄱ의 대우 증명과 ㄴ·ㄷ의 반례 제시로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대우 명제를 이용한 충분성 판정(ㄱ)과 $0$을 포함한 절댓값 항등식 반례(ㄷ)를 모두 정확히 구별해야 하는 합답형 문항이다.",
    "primaryMethod": "ㄱ은 대우 명제로 $p\\implies q$를 보이고, ㄴ과 ㄷ은 부호 반대($1,-1$)와 영 인자($0,1$) 반례로 방향을 판별한다.",
    "decisiveStep": "ㄷ에서 $|x+y|=|x|+|y|$의 동치조건이 $xy\\geq 0$임을 파악해 $x=0, y=1$ 반례를 찾는 단계이다.",
    "crossConceptKeys": [
      "CC_ABS_TRIANGLE_EQUALITY"
    ],
    "conditionKeys": [
      "COND_CONTRAPOSITIVE_CHECK"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-096",
    "problemTypeKey": "PT_NEC_SUFF_RELATION",
    "templateKey": "TPL_NEC_SUFF_DIRECT_JUDGMENT"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-02",
    "subUnitKey": "H15-SB-02-NECESSARY_SUFFICIENT",
    "conceptClusterKey": "H15-SB-02-NECESSARY_SUFFICIENT",
    "category": "삼단논법과 진리집합",
    "tags": [
      "수학(하)",
      "명제",
      "대우",
      "진리집합",
      "포함관계"
    ],
    "content": "세 조건 $p, q, r$의 진리집합을 각각 $P, Q, R$이라 하자. 두 명제 $p\\to q$와 $\\sim r\\to\\sim q$가 모두 참일 때, 다음 중 항상 옳은 것은? [4.1점]",
    "choices": [
      "$Q\\subset P$",
      "$R\\subset Q$",
      "$R^c\\subset P^c$",
      "$P\\cap R=\\varnothing$",
      "$P\\cup Q=R$"
    ],
    "answer": "③",
    "solution": "명제 $\\sim r\\to\\sim q$가 참이므로 그 대우인 $q\\to r$도 참이다.\n$p\\to q$와 $q\\to r$이 모두 참이므로 삼단논법에 의하여 $p\\to r$이 참이다.\n이를 진리집합의 포함관계로 나타내면 $P\\subset R$이고, 여집합의 성질에 의해 $R^c\\subset P^c$가 항상 옳다.",
    "questionPlan": {
      "reason": "조건 명제의 대우와 삼단논법을 진리집합의 포함관계로 바꾸는 순수 논리 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "대우·삼단논법·여집합 포함관계 연쇄로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대우 명제와 삼단논법을 결합해 진리집합의 포함관계 $P\\subset R$과 그 여집합 형태를 찾는 문항이다.",
    "primaryMethod": "$\\sim r\\to\\sim q$의 대우 $q\\to r$을 구해 $P\\subset Q\\subset R$을 얻고 여집합 포함관계 $R^c\\subset P^c$를 고른다.",
    "decisiveStep": "$P\\subset R$을 직접 찾는 데 그치지 않고 동치인 $R^c\\subset P^c$로 전환하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_SYLLOGISM"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-096",
    "problemTypeKey": "PT_NEC_SUFF_RELATION",
    "templateKey": "TPL_NEC_SUFF_DIRECT_JUDGMENT"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-02",
    "subUnitKey": "H15-SB-02-PROPOSITION_BASIC",
    "conceptClusterKey": "H15-SB-02-PROPOSITION_BASIC",
    "category": "논리 추론",
    "tags": [
      "수학(하)",
      "명제",
      "논리추론"
    ],
    "content": "과학 탐구 대회에 참가한 $6$명의 학생 민수, 서연, 지훈, 하은, 도윤, 유진이 $1$번부터 $6$번까지 발표 순서를 배정받았다. 다음 조건을 모두 만족시킬 때, 도윤이의 발표 순서는? [4.7점]<br>(가) 서연이는 민수 바로 다음 순서이다.<br>(나) 지훈이와 하은이 사이에는 정확히 한 명의 학생이 발표한다.<br>(다) 지훈이는 $1$번, 유진이는 $6$번이다.<br>(라) 민수는 짝수 번호를 배정받았다.",
    "choices": [
      "1번",
      "2번",
      "3번",
      "4번",
      "5번"
    ],
    "answer": "②",
    "solution": "조건 (다)에 의하여 $1$번은 지훈이, $6$번은 유진이다.\n조건 (나)에서 지훈이($1$번)와 하은이 사이에 정확히 한 명의 학생이 발표하므로 하은이는 $3$번이다.\n남은 순서는 $2$번, $4$번, $5$번이고 남은 학생은 민수, 서연, 도윤이다.\n조건 (가)에서 서연이는 민수 바로 다음 순서이므로 두 사람이 배정받을 수 있는 연속된 번호는 $4$번과 $5$번뿐이다.\n따라서 민수는 $4$번(짝수, 조건 (라) 만족), 서연이는 $5$번이고, 남은 $2$번이 도윤이의 발표 순서이다.",
    "questionPlan": {
      "reason": "제약 조건을 만족시키는 순서를 연역적으로 추론하는 순수 논리 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "고정 위치에서 시작해 빈자리를 소거하는 단계적 추론으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "고정된 양 끝 순서와 간격·연속성 조건을 차례로 소거해 유일한 발표 순서를 확정하는 논리 추론 문항이다.",
    "primaryMethod": "$1, 6$번 고정 후 간격 조건으로 하은($3$번)을 확정하고, 연속 순서 $(4, 5)$번에 민수·서연을 배치한다.",
    "decisiveStep": "남은 자리 $\\{2, 4, 5\\}$ 중 연속한 두 자리가 $(4, 5)$뿐임을 파악해 도윤이를 $2$번으로 확정하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_ORDER_DEDUCTION"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-093",
    "problemTypeKey": "PT_PROPOSITION_JUDGMENT",
    "templateKey": "TPL_PROPOSITION_TRUTH_JUDGMENT"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 6.0,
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
    "category": "자취의 방정식",
    "tags": [
      "수학(상)",
      "내분점",
      "자취의방정식",
      "서술형"
    ],
    "content": "[서술형 1] 점 $A(2,-3)$과 직선 $3x-y+4=0$ 위를 움직이는 점 $P$에 대하여 선분 $AP$를 $2:1$로 내분하는 점 $Q$가 그리는 자취의 방정식을 구하시오. [6.0점]",
    "choices": [],
    "answer": "$9x-3y-1=0$",
    "solution": "점 $P$의 좌표를 $(a, b)$, 점 $Q$의 좌표를 $(x, y)$라 하자.\n점 $P$가 직선 $3x-y+4=0$ 위에 있으므로 $3a-b+4=0$이다.\n또 점 $Q(x,y)$는 선분 $AP$를 $2:1$로 내분하는 점이므로 내분점 공식에 의하여\n$x=\\dfrac{2a+2}{2+1}=\\dfrac{2a+2}{3}$, $\\;y=\\dfrac{2b-3}{2+1}=\\dfrac{2b-3}{3}$이다.\n이를 $a, b$에 대하여 정리하면 $a=\\dfrac{3x-2}{2}$, $\\;b=\\dfrac{3y+3}{2}$이다.\n이 식을 $3a-b+4=0$에 대입하면\n$3\\cdot\\dfrac{3x-2}{2}-\\dfrac{3y+3}{2}+4=0$이므로 양변에 $2$를 곱하면\n$9x-6-3y-3+8=0$, 즉 $9x-3y-1=0$이다.",
    "questionPlan": {
      "reason": "내분점 좌표 관계식을 이용해 자취의 방정식을 유도하는 순수 수식 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "매개변수 $a, b$ 소거 계산으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "동점 $P$를 직선 위의 점 $(a,b)$로 두고 $2:1$ 내분점 $Q(x,y)$와 연결해 자취의 방정식을 구하는 서술형 문항이다.",
    "primaryMethod": "내분점 공식을 $a, b$에 대해 역으로 푼 뒤 직선 $3a-b+4=0$에 대입하여 $x, y$의 관계식을 얻는다.",
    "decisiveStep": "$x=\\frac{2a+2}{3}, y=\\frac{2b-3}{3}$을 $a, b$에 대해 정리해 직선 방정식에 대입하는 단계이다.",
    "crossConceptKeys": [
      "CC_LOCUS_PARAMETRIC"
    ],
    "conditionKeys": [
      "COND_POINT_ON_LINE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-055",
    "problemTypeKey": "PT_COORD_SECTION",
    "templateKey": "TPL_SECTION_INTERNAL"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 7.0,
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
    "category": "원과 직선",
    "tags": [
      "수학(상)",
      "원의방정식",
      "삼각형넓이",
      "최댓값",
      "서술형"
    ],
    "content": "[서술형 2] 그림과 같이 원 $(x-1)^2+(y+2)^2=25$ 위의 두 정점 $A(-2,2)$, $B(5,1)$과 원 위의 동점 $P$를 꼭짓점으로 하는 삼각형 $ABP$의 넓이의 최댓값을 구하시오. [7.0점]",
    "choices": [],
    "answer": "$\\dfrac{25(\\sqrt{2}+1)}{2}$",
    "solution": "선분 $AB$의 길이는 $\\overline{AB}=\\sqrt{\\{5-(-2)\\}^2+(1-2)^2}=\\sqrt{49+1}=5\\sqrt{2}$이다.\n두 점 $A(-2,2)$, $B(5,1)$을 지나는 직선 $AB$의 방정식은\n$y-2=\\dfrac{1-2}{5-(-2)}(x+2)$, 즉 $x+7y-12=0$이다.\n원의 중심 $C(1,-2)$에서 직선 $AB$까지의 거리 $d$는\n$d=\\dfrac{|1+7(-2)-12|}{\\sqrt{1^2+7^2}}=\\dfrac{25}{5\\sqrt{2}}=\\dfrac{5\\sqrt{2}}{2}$이다.\n삼각형 $ABP$의 밑변 $\\overline{AB}$의 길이가 일정하므로 넓이가 최대일 때는 점 $P$에서 직선 $AB$까지의 거리가 최대일 때이다.\n원의 반지름의 길이가 $r=5$이므로 최대 높이 $h$는 $h=r+d=5+\\dfrac{5\\sqrt{2}}{2}$이다.\n따라서 삼각형 $ABP$의 넓이의 최댓값은\n$\\dfrac{1}{2}\\times 5\\sqrt{2}\\times\\left(5+\\dfrac{5\\sqrt{2}}{2}\\right)=\\dfrac{25\\sqrt{2}+25}{2}=\\dfrac{25(\\sqrt{2}+1)}{2}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "20_순천고_2학기_중간_고1_유사2_plans/q20-problem.plan.json"
    },
    "solutionPlan": {
      "diagramType": "COORDINATE_PLANE",
      "title": "중심 C에서 현 AB까지의 거리 d와 최대 높이 r+d",
      "xRange": [
        -5,
        7
      ],
      "yRange": [
        -8,
        4
      ],
      "circles": [
        {
          "id": "C",
          "center": [
            1,
            -2
          ],
          "radius": 5,
          "stroke": "#111111"
        }
      ],
      "segments": [
        {
          "points": [
            [
              -2,
              2
            ],
            [
              5,
              1
            ]
          ],
          "stroke": "#1a73e8"
        },
        {
          "points": [
            [
              1.5,
              1.5
            ],
            [
              0.293,
              -6.95
            ]
          ],
          "stroke": "#d93025",
          "dashed": true,
          "label": "h=r+d"
        }
      ],
      "rightAngleMarks": [
        {
          "vertex": [
            1.5,
            1.5
          ],
          "arm1": [
            5,
            1
          ],
          "arm2": [
            1,
            -2
          ]
        }
      ],
      "points": [
        {
          "coord": [
            1,
            -2
          ],
          "label": "C",
          "pos": "E"
        },
        {
          "coord": [
            0.293,
            -6.95
          ],
          "label": "P",
          "pos": "SW"
        }
      ],
      "mode": "READY"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중심이 원점이 아닌 원 위의 두 정점이 이루는 현의 길이와 중심에서 직선까지의 거리를 구해 삼각형 넓이의 최댓값을 계산하는 서술형 문항이다.",
    "primaryMethod": "현 $AB$의 길이와 직선 $AB$의 방정식을 구한 뒤 중심 $C(1,-2)$에서 직선까지의 거리 $d$를 이용해 최대 높이 $r+d$를 적용한다.",
    "decisiveStep": "삼각형의 최대 높이가 중심에서 현까지의 거리 $d$와 반지름 $r$의 합 $r+d$임을 이용해 넓이를 구하는 단계이다.",
    "crossConceptKeys": [
      "CC_CHORD_TRIANGLE_MAX_AREA"
    ],
    "conditionKeys": [
      "COND_MAX_HEIGHT_R_PLUS_D"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "image": "assets/images/20_순천고_2학기_중간_고1_유사2/q20-problem.svg",
    "rpmPrimaryRecordId": "H1-RPM-069",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_CHORD_LENGTH"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 7.0,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-01",
    "subUnitKey": "H15-SB-01-SET_BASIC",
    "conceptClusterKey": "H15-SB-01-SET_BASIC",
    "category": "부분집합의 개수",
    "tags": [
      "수학(하)",
      "부분집합",
      "약수",
      "배수",
      "서술형"
    ],
    "content": "[서술형 3] 전체집합 $U=\\{x\\mid x\\text{는 12 이하의 자연수}\\}$의 두 부분집합 $A=\\{x\\mid x\\text{는 12의 약수}\\}$, $B=\\{x\\mid x\\text{는 3의 배수}\\}$에 대하여 $(A-B)\\cup X=X$, $(A\\cup B)\\cap X=X$ 및 $9\\notin X$를 동시에 만족시키는 집합 $X$의 개수를 구하시오. [7.0점]",
    "choices": [],
    "answer": "8",
    "solution": "$A=\\{1,2,3,4,6,12\\}$이고 $B=\\{3,6,9,12\\}$이다.\n따라서 $A-B=\\{1,2,4\\}$, $A\\cup B=\\{1,2,3,4,6,9,12\\}$이다.\n조건 $(A-B)\\cup X=X$는 $(A-B)\\subset X$와 동치이고,\n조건 $(A\\cup B)\\cap X=X$는 $X\\subset(A\\cup B)$와 동치이다.\n여기에 $9\\notin X$를 반영하면 $X$는 $\\{1,2,4\\}$를 포함하고 $\\{1,2,3,4,6,12\\}$의 부분집합이어야 한다.\n선택 가능한 원소는 $3, 6, 12$의 $3$개이므로 집합 $X$의 개수는 $2^3=8$이다.",
    "questionPlan": {
      "reason": "집합 연산 등식을 포함관계로 바꾸어 특정 원소를 포함·제외하는 부분집합 개수를 구하는 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "원소나열법과 부분집합 개수 공식으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "약수와 배수 집합의 연산 조건을 포함관계 $(A-B)\\subset X\\subset(A\\cup B)$로 바꾸고 $9\\notin X$를 반영해 개수를 구하는 서술형 문항이다.",
    "primaryMethod": "원소나열법으로 $A-B$와 $A\\cup B$를 구한 뒤 포함관계와 $9\\notin X$ 조건으로 부분집합 개수를 계산한다.",
    "decisiveStep": "두 연산 등식을 $(A-B)\\subset X\\subset (A\\cup B)$로 해석하고 원소 $9$를 제외하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_ELEMENT_EXCLUSION"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-083",
    "problemTypeKey": "PT_SUBSET_COUNT",
    "templateKey": "TPL_SUBSET_COUNT_POWERSET_BASIC"
  }
];
