window.examTitle = "26_금당고_2학기_중간_고1_유사5";
window.examDisplayTitle = "2026 금당고 2학기 중간고사 고1 수학 유사5";
window.examMeta = {
  "stem": "26_금당고_2학기_중간_고1_유사5",
  "sourceArchiveFile": "original/high/h1/2mid/26_금당고_2학기_중간_고1_기출.js",
  "examFolder": "2mid",
  "grade": "고1",
  "curriculum": "2022",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 5,
  "questionCount": 20,
  "totalScore": 100.0,
  "ans_seq": [
    1,
    4,
    2,
    1,
    4,
    3,
    3,
    5,
    5,
    2,
    2,
    4,
    3,
    1,
    2,
    1,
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
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-03",
    "subUnitKey": "H22-C2-03-CIRCLE_EQUATION",
    "conceptClusterKey": "H22-C2-03-CIRCLE_EQUATION",
    "category": "원의 방정식",
    "tags": [
      "원의 방정식",
      "원이 될 조건",
      "정수해 합"
    ],
    "content": "방정식 $x^2+y^2-6x+2y+k^2-6k+1=0$이 나타내는 도형이 원이 되도록 하는 모든 정수 $k$의 값의 합은? [4.5점]",
    "choices": [
      "$27$",
      "$28$",
      "$29$",
      "$30$",
      "$31$"
    ],
    "answer": "①",
    "solution": "주어진 방정식을 표준형으로 변형하면\n$$(x-3)^2+(y+1)^2=9+1-(k^2-6k+1)=-k^2+6k+9$$\n이 방정식이 원을 나타내려면 $-k^2+6k+9>0$, 즉 $k^2-6k-9<0$이어야 한다.\n$(k-3)^2<18$에서 $3-3\\sqrt{2}<k<3+3\\sqrt{2}$이고, $3\\sqrt{2}\\approx 4.24$이므로 $-1.24<k<7.24$이다.\n따라서 정수 $k$는 $-1, 0, 1, 2, 3, 4, 5, 6, 7$의 $9$개이고, 모든 정수 $k$의 값의 합은\n$$(-1)+0+1+2+3+4+5+6+7=27$$",
    "questionPlan": {
      "reason": "일반형 이차방정식이 원을 나타낼 조건에서 정수 $k$의 값의 합을 구하는 순수 원의 방정식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "완전제곱식 변형과 이차부등식 해의 정수 나열 합산만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정수 개수를 묻던 문항을 무리수 경계를 포함한 이차부등식에서 정수해의 합을 구하도록 발전시켰다.",
    "primaryMethod": "방정식을 $(x-3)^2+(y+1)^2=-k^2+6k+9$로 변형해 우변 $>0$ 조건을 세운다.",
    "decisiveStep": "$(k-3)^2<18$을 만족시키는 정수 $-1$부터 $7$까지의 합 $27$을 계산한다.",
    "crossConceptKeys": [
      "CC_QUADRATIC_INEQUALITY"
    ],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-218",
    "problemTypeKey": "PT_CIRCLE_EQUATION",
    "templateKey": "TM_CIRCLE_EXISTENCE_CONDITION"
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-05",
    "subUnitKey": "H22-C2-05-CORE",
    "conceptClusterKey": "H22-C2-05-CORE",
    "category": "집합",
    "tags": [
      "집합의 원소의 개수",
      "공집합"
    ],
    "content": "다음 중 옳은 것은? [4.5점]",
    "choices": [
      "$n(\\{1,2\\})+n(\\{2,3\\})=n(\\{1,2,3\\})$",
      "$A=\\{x\\mid x^2+1=0,\\ x\\text{는 실수}\\}$이면 $n(A)=1$이다.",
      "$n(\\{\\varnothing,0\\})=1$",
      "$n(\\{\\varnothing,\\{\\varnothing\\}\\})-n(\\{\\varnothing\\})=1$",
      "$n(\\{10\\})-n(\\{5\\})=5$"
    ],
    "answer": "④",
    "solution": "① $n(\\{1,2\\})+n(\\{2,3\\})=2+2=4\\ne 3=n(\\{1,2,3\\})$이므로 옳지 않다.\n② $x^2+1=0$을 만족시키는 실수 $x$는 없으므로 $A=\\varnothing$, 즉 $n(A)=0$이다.\n③ 집합 $\\{\\varnothing,0\\}$의 원소는 $\\varnothing$과 $0$의 $2$개이므로 $n(\\{\\varnothing,0\\})=2$이다.\n④ $n(\\{\\varnothing,\\{\\varnothing\\}\\})=2$, $n(\\{\\varnothing\\})=1$이므로 $2-1=1$이 되어 옳다.\n⑤ $n(\\{10\\})-n(\\{5\\})=1-1=0\\ne 5$이므로 옳지 않다.",
    "questionPlan": {
      "reason": "유한집합의 원소 개수 기호 $n(A)$와 공집합 기호를 포함한 집합의 원소 개수를 판별하는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "각 선지의 원소 개수를 직접 세어 참·거짓을 판별하는 순수 논리 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공집합 $\\varnothing$과 집합 $\\{\\varnothing\\}$의 중첩 원소 개수를 구분하는 선지로 새롭게 구성했다.",
    "primaryMethod": "각 선지의 집합에 포함된 서로 다른 원소의 개수를 정확히 센다.",
    "decisiveStep": "$\\{\\varnothing,\\{\\varnothing\\}\\}$의 원소 개수가 $2$개, $\\{\\varnothing\\}$이 $1$개이므로 ④가 참임을 판정한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-233",
    "problemTypeKey": "PT_SUBSET_JUDGMENT",
    "templateKey": "TPL_SUBSET_DIRECT"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-03",
    "subUnitKey": "H22-C2-03-TANGENT",
    "conceptClusterKey": "H22-C2-03-TANGENT",
    "category": "원의 방정식",
    "tags": [
      "원의 접선",
      "x절편",
      "y절편"
    ],
    "content": "원 $x^2+y^2=25$ 위의 점 $(3,-4)$에서의 접선의 $x$절편과 $y$절편의 합은? [4.5점]",
    "choices": [
      "$\\dfrac{23}{12}$",
      "$\\dfrac{25}{12}$",
      "$\\dfrac{9}{4}$",
      "$\\dfrac{29}{12}$",
      "$\\dfrac{31}{12}$"
    ],
    "answer": "②",
    "solution": "원 $x^2+y^2=25$ 위의 점 $(3,-4)$에서의 접선의 방정식은\n$$3x-4y=25$$\n이 직선의 $x$절편은 $y=0$을 대입하여 $\\dfrac{25}{3}$, $y$절편은 $x=0$을 대입하여 $-\\dfrac{25}{4}$이다.\n따라서 $x$절편과 $y$절편의 합은 $\\dfrac{25}{3}+\\left(-\\dfrac{25}{4}\\right)=\\dfrac{25}{12}$이다.",
    "questionPlan": {
      "reason": "원 위의 점에서의 접선의 방정식을 구한 뒤 $x$절편과 $y$절편의 합을 구하는 순수 원의 방정식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "접선 공식 적용 후 두 절편의 합 계산만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 대입 좌표를 묻는 대신 접선의 $x$절편과 $y$절편을 모두 구해 더하도록 변형했다.",
    "primaryMethod": "원 $x^2+y^2=25$ 위의 점 $(3,-4)$에서의 접선 $3x-4y=25$를 구한다.",
    "decisiveStep": "$x$절편 $\\dfrac{25}{3}$과 $y$절편 $-\\dfrac{25}{4}$를 더해 $\\dfrac{25}{12}$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-221",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_AT_POINT"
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
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-04",
    "subUnitKey": "H22-C2-04-CORE",
    "conceptClusterKey": "H22-C2-04-CORE",
    "category": "도형의 이동",
    "tags": [
      "점의 평행이동",
      "직선의 평행이동"
    ],
    "content": "점 $(3,-2)$를 점 $(-1,4)$로 옮기는 평행이동에 의하여 직선 $2x-y+k=0$이 직선 $2x-y+5=0$으로 옮겨질 때, 상수 $k$의 값은? [4.5점]",
    "choices": [
      "$-9$",
      "$-7$",
      "$-5$",
      "$5$",
      "$9$"
    ],
    "answer": "①",
    "solution": "점 $(3,-2)$를 점 $(-1,4)$로 옮기는 평행이동은 $x$축의 방향으로 $-1-3=-4$만큼, $y$축의 방향으로 $4-(-2)=6$만큼 평행이동한 것이다.\n따라서 직선 $2x-y+k=0$을 이 평행이동으로 옮긴 직선의 방정식은\n$$2(x+4)-(y-6)+k=0 \\implies 2x-y+14+k=0$$\n이 직선이 $2x-y+5=0$과 일치하므로 $14+k=5 \\implies k=-9$이다.",
    "questionPlan": {
      "reason": "점의 평행이동으로부터 도형의 평행이동량을 구해 직선 계수를 결정하는 순수 도형의 이동 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "평행이동량 $(-4,6)$을 구한 뒤 직선의 방정식에 대입하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 점 이동 계산에서 점의 이동을 직선의 평행이동으로 연결하는 구조로 발전시켰다.",
    "primaryMethod": "$(3,-2)\\to(-1,4)$에서 평행이동량이 $(-4,6)$임을 구한다.",
    "decisiveStep": "직선에 $x+4, y-6$을 대입해 $14+k=5$에서 $k=-9$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-225",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-04",
    "subUnitKey": "H22-C2-04-CORE",
    "conceptClusterKey": "H22-C2-04-CORE",
    "category": "도형의 이동",
    "tags": [
      "원의 대칭이동",
      "직선 y=-x 대칭"
    ],
    "content": "원 $(x+1)^2+(y-5)^2=9$를 직선 $y=-x$에 대하여 대칭이동한 원의 중심의 좌표를 $(a,b)$, 반지름의 길이를 $c$라 할 때, $a+b+c$의 값은? [4.6점]",
    "choices": [
      "$-7$",
      "$-5$",
      "$-3$",
      "$-1$",
      "$1$"
    ],
    "answer": "④",
    "solution": "원 $(x+1)^2+(y-5)^2=9$의 중심은 $(-1,5)$이고 반지름의 길이는 $3$이다.\n이 원을 직선 $y=-x$에 대하여 대칭이동하면 중심은 $(-5,1)$로 옮겨지고 반지름의 길이는 변하지 않으므로 $a=-5$, $b=1$, $c=3$이다.\n따라서 $a+b+c=-5+1+3=-1$이다.",
    "questionPlan": {
      "reason": "원을 직선 $y=-x$에 대하여 대칭이동한 중심과 반지름의 합을 구하는 순수 도형의 이동 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "직선 $y=-x$ 대칭이동 규칙 $(x,y)\\to(-y,-x)$ 적용만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대칭축을 $y=x$에서 $y=-x$로 바꾸어 부호 반전 대칭 규칙을 적용하게 했다.",
    "primaryMethod": "원의 중심 $(-1,5)$를 직선 $y=-x$에 대칭이동해 $(-5,1)$을 구한다.",
    "decisiveStep": "반지름 $c=3$과 더해 $a+b+c=-1$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-228",
    "problemTypeKey": "PT_MOVE_LINE_REFLECTION",
    "templateKey": "TT_LINE_REFLECTION_EQUATION"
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
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-01",
    "subUnitKey": "H22-C2-01-GEOMETRY_APPLICATION",
    "conceptClusterKey": "H22-C2-01-GEOMETRY_APPLICATION",
    "category": "평면좌표",
    "tags": [
      "삼각형의 무게중심",
      "좌표 역산"
    ],
    "content": "세 점 $A(3,-1)$, $B(-1,5)$, $C(a,b)$를 꼭짓점으로 하는 삼각형 $ABC$의 무게중심의 좌표가 $(2,1)$일 때, $a+b$의 값은? [4.6점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "③",
    "solution": "삼각형 $ABC$의 무게중심의 좌표가 $(2,1)$이므로\n$$\\dfrac{3+(-1)+a}{3}=2 \\implies 2+a=6 \\implies a=4$$\n$$\\dfrac{-1+5+b}{3}=1 \\implies 4+b=3 \\implies b=-1$$\n따라서 $a+b=4+(-1)=3$이다.",
    "questionPlan": {
      "reason": "무게중심의 좌표가 주어졌을 때 나머지 한 꼭짓점의 좌표를 역산하는 순수 좌표 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "무게중심 공식에 대입해 일차방정식을 푸는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 꼭짓점에서 무게중심을 구하던 방향을 역전시켜 무게중심으로 꼭짓점 $C$를 구하게 했다.",
    "primaryMethod": "무게중심 공식에 $A, B, C$ 좌표를 대입해 $a, b$의 방정식을 세운다.",
    "decisiveStep": "$a=4, b=-1$을 구해 $a+b=3$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-208",
    "problemTypeKey": "PT_COORD_CENTROID",
    "templateKey": "TPL_CENTROID_DIRECT"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-02",
    "subUnitKey": "H22-C2-02-RELATION",
    "conceptClusterKey": "H22-C2-02-RELATION",
    "category": "직선의 방정식",
    "tags": [
      "수직인 직선",
      "기울기"
    ],
    "content": "점 $(a,3)$을 지나고 직선 $3x-2y+4=0$에 수직인 직선이 점 $(2,7)$을 지날 때, 상수 $a$의 값은? [4.6점]",
    "choices": [
      "$4$",
      "$6$",
      "$8$",
      "$10$",
      "$12$"
    ],
    "answer": "③",
    "solution": "직선 $3x-2y+4=0$, 즉 $y=\\dfrac{3}{2}x+2$의 기울기는 $\\dfrac{3}{2}$이므로, 이에 수직인 직선의 기울기는 $-\\dfrac{2}{3}$이다.\n이 직선이 두 점 $(a,3)$, $(2,7)$을 지나므로\n$$\\dfrac{3-7}{a-2}=-\\dfrac{2}{3} \\implies \\dfrac{-4}{a-2}=-\\dfrac{2}{3} \\implies a-2=6 \\implies a=8$$",
    "questionPlan": {
      "reason": "주어진 직선에 수직이고 두 점을 지나는 직선에서 미지수 $x$좌표를 구하는 순수 직선 방정식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "수직 기울기와 두 점 기울기 등식 풀이만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "미지수의 위치를 $y$좌표에서 $x$좌표로 옮기고 직선의 기울기 부호를 반전시켰다.",
    "primaryMethod": "직선 $3x-2y+4=0$에 수직인 직선의 기울기 $-\\dfrac{2}{3}$를 구한다.",
    "decisiveStep": "두 점 $(a,3), (2,7)$의 기울기가 $-\\dfrac{2}{3}$임을 이용해 $a=8$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-213",
    "problemTypeKey": "PT_LINE_RELATION",
    "templateKey": "TPL_RELATION_PERPENDICULAR_PARAMETER"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-05",
    "subUnitKey": "H22-C2-05-CORE",
    "conceptClusterKey": "H22-C2-05-CORE",
    "category": "집합",
    "tags": [
      "서로 같은 집합",
      "이차방정식"
    ],
    "content": "두 집합 $A=\\{a^2-2a,5,9\\}$, $B=\\{3,a+2,3a\\}$에 대하여 $A=B$일 때, 상수 $a$의 값은? [4.7점]",
    "choices": [
      "$-1$",
      "$0$",
      "$1$",
      "$2$",
      "$3$"
    ],
    "answer": "⑤",
    "solution": "$A=B$이므로 $3\\in A$이어야 한다. 따라서 $a^2-2a=3$이다.\n$a^2-2a-3=(a-3)(a+1)=0$이므로 $a=3$ 또는 $a=-1$이다.\n① $a=-1$일 때: $A=\\{3,5,9\\}$, $B=\\{3,1,-3\\}$이므로 $A\\ne B$이다.\n② $a=3$일 때: $A=\\{3,5,9\\}$, $B=\\{3,5,9\\}$이므로 $A=B$를 만족한다.\n따라서 상수 $a$의 값은 $3$이다.",
    "questionPlan": {
      "reason": "두 집합이 서로 같을 조건을 이용해 이차방정식의 해 중 유효한 상수를 판별하는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "공통원소 대입 후 두 후보 $a=3,-1$의 집합 비교 검산으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "서로 포함 조건을 $A=B$로 간결히 표기하되 새로운 원소 구성으로 검산 과정을 거치게 했다.",
    "primaryMethod": "$3\\in A$에서 $a^2-2a=3$을 풀어 $a=3$ 또는 $a=-1$을 구한다.",
    "decisiveStep": "두 값을 $B$에 각각 대입해 $A=B$가 되는 $a=3$을 선별한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-236",
    "problemTypeKey": "PT_SET_INCLUSION",
    "templateKey": "TPL_INCLUSION_PARAMETER"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-01",
    "subUnitKey": "H22-C2-01-GEOMETRY_APPLICATION",
    "conceptClusterKey": "H22-C2-01-GEOMETRY_APPLICATION",
    "category": "평면좌표",
    "tags": [
      "선분의 내분점",
      "길이의 비"
    ],
    "content": "두 점 $A(-4,7)$, $B(10,-7)$에 대하여 선분 $AB$ 위의 점 $P$가 $3\\overline{AP}=4\\overline{BP}$를 만족시킬 때, 점 $P$의 좌표를 $(p,q)$라 하자. $p+q$의 값은? [4.7점]",
    "choices": [
      "$-1$",
      "$0$",
      "$1$",
      "$2$",
      "$3$"
    ],
    "answer": "⑤",
    "solution": "점 $P$는 선분 $AB$ 위의 점이고 $3\\overline{AP}=4\\overline{BP}$이므로 $\\overline{AP}:\\overline{BP}=4:3$이다.\n즉 점 $P$는 선분 $AB$를 $4:3$으로 내분하는 점이므로\n$$p=\\dfrac{4\\cdot 10+3\\cdot(-4)}{4+3}=\\dfrac{28}{7}=4, \\quad q=\\dfrac{4\\cdot(-7)+3\\cdot 7}{4+3}=\\dfrac{-7}{7}=-1$$\n따라서 $p+q=4+(-1)=3$이다.",
    "questionPlan": {
      "reason": "선분 위의 점이 만족하는 길이 비 조건을 내분점 비율로 바꾸어 좌표를 구하는 순수 좌표 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "길이 비를 내분비 $4:3$으로 전환해 내분점 공식을 적용하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "비율과 좌표를 새롭게 설정해 음수 기울기 선분 위의 내분점 좌표를 구하게 했다.",
    "primaryMethod": "$3\\overline{AP}=4\\overline{BP}$에서 내분비 $\\overline{AP}:\\overline{BP}=4:3$을 구한다.",
    "decisiveStep": "내분점 공식으로 $P(4,-1)$을 구해 $p+q=3$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-206",
    "problemTypeKey": "PT_COORD_SECTION",
    "templateKey": "TPL_SECTION_INTERNAL"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-02",
    "subUnitKey": "H22-C2-02-RELATION",
    "conceptClusterKey": "H22-C2-02-RELATION",
    "category": "직선의 방정식",
    "tags": [
      "정점을 지나는 직선",
      "점과 직선 사이의 거리"
    ],
    "content": "직선 $(2k+1)x+(k-1)y-7k-2=0$이 실수 $k$의 값에 관계없이 항상 지나는 점을 $P$라 할 때, 점 $P$와 직선 $5x-12y+23=0$ 사이의 거리는? [4.7점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "②",
    "solution": "주어진 직선의 방정식을 $k$에 대하여 정리하면\n$$(2x+y-7)k+(x-y-2)=0$$\n이 식이 실수 $k$의 값에 관계없이 항상 성립하려면 $2x+y-7=0$이고 $x-y-2=0$이어야 한다.\n두 식을 연립하여 풀면 $3x-9=0 \\implies x=3$, $y=1$이므로 정점 $P$의 좌표는 $(3,1)$이다.\n따라서 점 $P(3,1)$과 직선 $5x-12y+23=0$ 사이의 거리는\n$$\\dfrac{|5\\cdot 3-12\\cdot 1+23|}{\\sqrt{5^2+(-12)^2}}=\\dfrac{26}{13}=2$$",
    "questionPlan": {
      "reason": "전개된 직선식에서 $k$에 관한 항등식으로 정점을 찾고 다른 직선까지의 거리를 구하는 순수 직선 방정식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$k$에 대한 내림차순 정리로 정점을 구한 뒤 점-직선 거리 공식을 적용하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$k$로 묶이지 않은 전개형 직선식을 주어 스스로 $k$에 관해 정리해 정점을 찾도록 구성했다.",
    "primaryMethod": "식을 $(2x+y-7)k+(x-y-2)=0$으로 정리해 연립방정식으로 정점 $P(3,1)$을 구한다.",
    "decisiveStep": "점 $(3,1)$과 직선 $5x-12y+23=0$ 사이의 거리 $\\dfrac{26}{13}=2$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-215",
    "problemTypeKey": "PT_POINT_LINE_DISTANCE",
    "templateKey": "TPL_POINT_LINE_DISTANCE_DIRECT"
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
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-02",
    "subUnitKey": "H22-C2-02-RELATION",
    "conceptClusterKey": "H22-C2-02-RELATION",
    "category": "직선의 방정식",
    "tags": [
      "두 직선의 평행과 수직"
    ],
    "content": "두 직선 $(k+2)x-y+1=0$, $kx+3y-5=0$이 평행하도록 하는 상수 $k$의 값을 $a$, 수직이 되도록 하는 상수 $k$의 값을 $b$라 할 때, $a+b$의 값은? (단, $b>0$) [4.7점]",
    "choices": [
      "$-1$",
      "$-\\dfrac{1}{2}$",
      "$0$",
      "$\\dfrac{1}{2}$",
      "$1$"
    ],
    "answer": "②",
    "solution": "두 직선이 평행하려면 $\\dfrac{k+2}{k}=\\dfrac{-1}{3}\\ne\\dfrac{1}{-5}$이어야 하므로\n$$3(k+2)=-k \\implies 4k=-6 \\implies a=-\\dfrac{3}{2}$$\n($k=-\\dfrac{3}{2}$일 때 상수항의 비는 $-\\dfrac{1}{5}\\ne -\\dfrac{1}{3}$이므로 평행 조건을 만족한다.)\n두 직선이 수직이 되려면 $(k+2)k+(-1)\\cdot 3=0$이어야 하므로\n$$k^2+2k-3=(k+3)(k-1)=0$$\n$b>0$이므로 $b=1$이다.\n따라서 $a+b=-\\dfrac{3}{2}+1=-\\dfrac{1}{2}$이다.",
    "questionPlan": {
      "reason": "두 직선의 평행 조건과 수직 조건에서 각각의 매개변수를 구해 더하는 순수 직선 방정식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "일반형 직선의 평행비와 수직 조건식 풀이만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선 계수를 바꾸어 음수 평행 조건과 양수 수직 조건의 합 $-\\dfrac{1}{2}$를 구하게 했다.",
    "primaryMethod": "평행 조건 $\\dfrac{k+2}{k}=-\\dfrac{1}{3}$에서 $a=-\\dfrac{3}{2}$를 구한다.",
    "decisiveStep": "수직 조건 $k(k+2)-3=0$과 $b>0$에서 $b=1$을 구해 $a+b=-\\dfrac{1}{2}$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-212",
    "problemTypeKey": "PT_LINE_RELATION",
    "templateKey": "TPL_RELATION_PARALLEL_PARAMETER"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-03",
    "subUnitKey": "H22-C2-03-INTERSECTION",
    "conceptClusterKey": "H22-C2-03-INTERSECTION",
    "category": "원의 방정식",
    "tags": [
      "원의 넓이 이등분",
      "현의 길이",
      "피타고라스 정리"
    ],
    "content": "직선 $4x+3y+a=0$이 원 $C_1:x^2+y^2-4x+2y-4=0$의 넓이를 이등분하고, 또 다른 원 $C_2:x^2+y^2+bx+cy+d=0$과 서로 다른 두 점 $A, B$에서 만날 때 선분 $AB$의 길이는 $6$이다. 원 $C_2$의 중심의 좌표가 $(1,2)$일 때, 상수 $a, b, c, d$에 대하여 $a+b+c+d$의 값은? [4.8점]",
    "choices": [
      "$-19$",
      "$-18$",
      "$-17$",
      "$-16$",
      "$-15$"
    ],
    "answer": "④",
    "solution": "원 $C_1: (x-2)^2+(y+1)^2=9$의 중심은 $(2,-1)$이므로 직선 $4x+3y+a=0$이 이 점을 지나야 한다.\n$$4\\cdot 2+3\\cdot(-1)+a=0 \\implies a=-5$$\n원 $C_2$의 중심이 $(1,2)$이므로 $-\\dfrac{b}{2}=1, -\\dfrac{c}{2}=2$에서 $b=-2, c=-4$이다.\n원 $C_2$의 중심 $(1,2)$와 직선 $4x+3y-5=0$ 사이의 거리 $h$는\n$$h=\\dfrac{|4\\cdot 1+3\\cdot 2-5|}{\\sqrt{4^2+3^2}}=\\dfrac{5}{5}=1$$\n현 $AB$의 길이가 $6$이므로 $\\dfrac{\\overline{AB}}{2}=3$이고, 원 $C_2$의 반지름의 길이를 $r$이라 하면\n$$r^2=3^2+1^2=10$$\n따라서 $C_2: (x-1)^2+(y-2)^2=10 \\implies x^2+y^2-2x-4y-5=0$이므로 $d=-5$이다.\n그러므로 $a+b+c+d=(-5)+(-2)+(-4)+(-5)=-16$이다.",
    "questionPlan": {
      "reason": "한 원의 넓이를 이등분하는 직선이 다른 원과 만드는 현의 길이를 이용해 두 원의 미정계수 합을 구하는 순수 원의 방정식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "중심 통과 조건으로 $a$를 구한 뒤 피타고라스 정리로 반지름과 상수항 $d$를 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 원의 중심과 현의 길이를 새로 설계해 $a, b, c, d$ 4개 계수를 순차적으로 모두 결정하게 했다.",
    "primaryMethod": "$C_1$의 중심 $(2,-1)$을 직선에 대입해 $a=-5$를 구하고 $C_2$ 중심 $(1,2)$로 $b=-2, c=-4$를 구한다.",
    "decisiveStep": "$C_2$ 중심과 직선 사이 거리 $1$과 반현 길이 $3$으로 $r^2=10, d=-5$를 구해 합 $-16$을 계산한다.",
    "crossConceptKeys": [
      "CC_POINT_LINE_DISTANCE",
      "CC_PYTHAGOREAN"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-220",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_CHORD_LENGTH"
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-03",
    "subUnitKey": "H22-C2-03-TANGENT",
    "conceptClusterKey": "H22-C2-03-TANGENT",
    "category": "원의 방정식",
    "tags": [
      "원 밖의 점에서 그은 접선",
      "근과 계수의 관계"
    ],
    "content": "점 $(-2,0)$에서 원 $x^2+y^2-4x-2y+1=0$에 그은 두 접선의 기울기의 합은? [4.8점]",
    "choices": [
      "$\\dfrac{1}{3}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{2}{3}$",
      "$\\dfrac{3}{4}$",
      "$1$"
    ],
    "answer": "③",
    "solution": "원 $x^2+y^2-4x-2y+1=0$을 표준형으로 변형하면 $(x-2)^2+(y-1)^2=4$이므로 중심은 $(2,1)$, 반지름의 길이는 $2$이다.\n점 $(-2,0)$을 지나고 기울기가 $m$인 직선의 방정식은 $y=m(x+2)$, 즉 $mx-y+2m=0$이다.\n중심 $(2,1)$과 이 직선 사이의 거리가 반지름 $2$와 같아야 하므로\n$$\\dfrac{|2m-1+2m|}{\\sqrt{m^2+1}}=2 \\implies |4m-1|=2\\sqrt{m^2+1}$$\n양변을 제곱하여 정리하면\n$$16m^2-8m+1=4m^2+4 \\implies 12m^2-8m-3=0$$\n두 근이 모두 실근이고($D/4=16+36>0$), 두 접선의 기울기의 합은 근과 계수의 관계에 의하여 $\\dfrac{8}{12}=\\dfrac{2}{3}$이다.",
    "questionPlan": {
      "reason": "원 밖의 점에서 원에 그은 두 접선의 기울기의 합을 근과 계수의 관계로 구하는 순수 원의 방정식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "중심-직선 거리 등식 제곱 후 이차방정식의 두 근의 합 공식으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기울기의 곱 대신 기울기의 합을 묻고 새로운 원과 외부 점을 설정했다.",
    "primaryMethod": "기울기 $m$인 접선 $mx-y+2m=0$과 중심 $(2,1)$ 사이 거리가 $2$임을 세운다.",
    "decisiveStep": "$12m^2-8m-3=0$에서 근과 계수의 관계로 합 $\\dfrac{2}{3}$을 구한다.",
    "crossConceptKeys": [
      "CC_POINT_LINE_DISTANCE",
      "CC_ROOT_COEFFICIENT"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-222",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_GIVEN_SLOPE"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-04",
    "subUnitKey": "H22-C2-04-CORE",
    "conceptClusterKey": "H22-C2-04-CORE",
    "category": "도형의 이동",
    "tags": [
      "대칭이동",
      "최단 거리",
      "삼각형의 넓이"
    ],
    "content": "좌표평면 위에 점 $A(-2,-4)$와 직선 $l:y=x$, 그리고 원 $C:(x-12)^2+(y-10)^2=9$가 있다. 직선 $l$ 위를 움직이는 점 $P$와 원 $C$ 위를 움직이는 점 $Q$에 대하여 $\\overline{AP}+\\overline{PQ}$의 값이 최소가 될 때의 점 $P, Q$를 각각 $P_0, Q_0$라 하자. 삼각형 $AP_0Q_0$의 넓이를 $S$라 할 때, $5S$의 값은? [4.9점]",
    "choices": [
      "$49$",
      "$51$",
      "$53$",
      "$55$",
      "$57$"
    ],
    "answer": "①",
    "solution": "점 $A(-2,-4)$를 직선 $y=x$에 대하여 대칭이동한 점을 $A'(-4,-2)$라 하자.\n원 $C$의 중심을 $O'(12,10)$이라 하면 반지름의 길이는 $3$이고, $\\overline{AP}+\\overline{PQ}=\\overline{A'P}+\\overline{PQ}$가 최소가 될 때는 세 점 $A', P, O'$이 일직선 위에 있고 점 $Q$가 선분 $P_0O'$ 위에 있을 때이다.\n선분 $A'O'$의 길이는 $\\sqrt{(12-(-4))^2+(10-(-2))^2}=\\sqrt{16^2+12^2}=20$이다.\n직선 $A'O'$의 기울기는 $\\dfrac{10-(-2)}{12-(-4)}=\\dfrac{3}{4}$이므로 방정식은 $3x-4y+4=0$이다.\n이 직선과 $y=x$의 교점 $P_0(4,4)$는 선분 $A'O'$의 중점이므로 $\\overline{P_0O'}=10$이고, 따라서 $\\overline{P_0Q_0}=10-3=7$이다.\n한편 점 $A(-2,-4)$에서 직선 $A'O'(3x-4y+4=0)$까지의 거리 $h$는\n$$h=\\dfrac{|3(-2)-4(-4)+4|}{\\sqrt{3^2+(-4)^2}}=\\dfrac{14}{5}$$\n따라서 삼각형 $AP_0Q_0$의 넓이 $S=\\dfrac{1}{2}\\cdot 7\\cdot\\dfrac{14}{5}=\\dfrac{49}{5}$이므로 $5S=49$이다.",
    "questionPlan": {
      "reason": "직선 $y=x$ 대칭이동과 원 위 최단 거리 위치 $P_0, Q_0$로 이루어진 삼각형 넓이를 구하는 순수 도형의 이동 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "대칭점과 원 중심을 잇는 직선 $A'O'$을 구해 밑변 $\\overline{P_0Q_0}$와 높이를 계산하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반지름과 점·원의 좌표를 12:16:20 피타고라스 수로 새로 설계해 $5S=49$를 구하게 했다.",
    "primaryMethod": "$A(-2,-4)$를 $y=x$에 대칭이동한 $A'(-4,-2)$와 원의 중심 $O'(12,10)$을 잇는 직선 $3x-4y+4=0$을 구한다.",
    "decisiveStep": "$\\overline{P_0Q_0}=7$과 점 $A$에서 직선 $A'O'$까지의 거리 $\\dfrac{14}{5}$로 $5S=49$를 계산한다.",
    "crossConceptKeys": [
      "CC_POINT_LINE_DISTANCE",
      "CC_TRIANGLE_AREA"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-228",
    "problemTypeKey": "PT_MOVE_LINE_REFLECTION",
    "templateKey": "TT_LINE_REFLECTION_EQUATION"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-03",
    "subUnitKey": "H22-C2-03-TANGENT",
    "conceptClusterKey": "H22-C2-03-TANGENT",
    "category": "원의 방정식",
    "tags": [
      "원의 접선",
      "삼각형 넓이의 최댓값"
    ],
    "content": "원 $x^2+y^2-2x-4y-5=0$ 위의 두 점 $A(0,-1)$, $B(-2,1)$에 대하여 삼각형 $PAB$의 넓이가 최대가 되도록 하는 원 위의 한 점을 $P$라 하자. 점 $P$에서의 접선의 방정식이 $x+ay+b+c\\sqrt{5}=0$일 때, $a+b+c$의 값은? (단, $a, b, c$는 유리수이다.) [4.9점]",
    "choices": [
      "$-5$",
      "$-4$",
      "$-3$",
      "$-2$",
      "$-1$"
    ],
    "answer": "②",
    "solution": "원 $x^2+y^2-2x-4y-5=0$을 표준형으로 변형하면 $(x-1)^2+(y-2)^2=10$이므로 중심은 $C(1,2)$, 반지름의 길이는 $\\sqrt{10}$이다.\n두 점 $A(0,-1)$, $B(-2,1)$을 지나는 직선 $AB$의 기울기는 $\\dfrac{1-(-1)}{-2-0}=-1$이고 방정식은 $x+y+1=0$이다.\n삼각형 $PAB$의 넓이가 최대가 되려면 점 $P$에서의 접선이 직선 $AB$와 평행하고 중심 $C$를 기준으로 직선 $AB$의 반대쪽에 있어야 한다.\n접선의 방정식을 $x+y+k=0$이라 하면 중심 $C(1,2)$에서 직선까지의 거리가 $\\sqrt{10}$이므로\n$$\\dfrac{|1+2+k|}{\\sqrt{1^2+1^2}}=\\sqrt{10} \\implies |k+3|=2\\sqrt{5}$$\n$x+y+1=0$에 $(1,2)$를 대입하면 $4>0$이므로, 반대쪽에 있는 접선은 $1+2+k<0$, 즉 $k=-3-2\\sqrt{5}$이다.\n따라서 접선의 방정식은 $x+y-3-2\\sqrt{5}=0$이므로 $a=1, b=-3, c=-2$이고, $a+b+c=1+(-3)+(-2)=-4$이다.",
    "questionPlan": {
      "reason": "원 위의 현 $AB$에 대해 삼각형 $PAB$의 넓이가 최대인 점 $P$에서의 접선 계수를 구하는 순수 원의 방정식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "현과 평행한 두 접선 중 중심 기준 반대쪽 접선을 부호 판별로 택하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "유리수 계수 조건을 명시하고 현 $AB$의 반대쪽 접선 부호 판정을 명확히 수행하게 했다.",
    "primaryMethod": "직선 $AB: x+y+1=0$에 평행한 접선 $x+y+k=0$을 놓고 거리 $\\sqrt{10}$에서 $|k+3|=2\\sqrt{5}$를 얻는다.",
    "decisiveStep": "중심 $(1,2)$와 $AB$의 위치 관계를 판별해 $k=-3-2\\sqrt{5}$를 택하고 $a+b+c=-4$를 계산한다.",
    "crossConceptKeys": [
      "CC_POINT_LINE_DISTANCE"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-221",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_AT_POINT"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 5.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-05",
    "subUnitKey": "H22-C2-05-CORE",
    "conceptClusterKey": "H22-C2-05-CORE",
    "category": "집합",
    "tags": [
      "부분집합의 개수",
      "나머지 분류",
      "원소의 합의 최댓값"
    ],
    "content": "집합 $A=\\{x\\mid x\\text{는 } 80\\text{ 이하의 홀수인 자연수}\\}$의 부분집합 $B$가 다음 조건을 모두 만족시킨다.<br>(가) 집합 $B$의 부분집합 중 원소의 개수가 $2$개 이상인 부분집합의 개수는 $120$이다.<br>(나) 집합 $B$의 임의의 서로 다른 두 원소 $x, y$에 대하여 $x+y$는 $4$의 배수가 아니다.<br>(다) 집합 $B$의 원소 중 가장 작은 원소는 $13$이다.<br>집합 $B$의 모든 원소의 합을 $S(B)$라 할 때, $S(B)$의 최댓값은? [5.0점]",
    "choices": [
      "$415$",
      "$419$",
      "$423$",
      "$427$",
      "$431$"
    ],
    "answer": "①",
    "solution": "집합 $B$의 원소의 개수를 $n$이라 하면 조건 (가)에서 원소의 개수가 $2$개 이상인 부분집합의 개수는 $2^n-n-1=120$이다.\n$2^7-7-1=128-8=120$이므로 $n=7$이다.\n집합 $A$의 원소는 모두 홀수이므로 $4$로 나눈 나머지가 $1$ 또는 $3$이다.\n서로 다른 두 원소의 합이 $4$의 배수가 되려면 하나는 나머지가 $1$, 다른 하나는 나머지가 $3$이어야 한다.\n조건 (다)에서 가장 작은 원소 $13$은 $4$로 나눈 나머지가 $1$이므로, 조건 (나)에 의하여 집합 $B$의 모든 원소는 $4$로 나눈 나머지가 $1$이어야 한다.\n$80$ 이하의 자연수 중 $4$로 나눈 나머지가 $1$인 가장 큰 수부터 $6$개를 고르면 $77, 73, 69, 65, 61, 57$이다.\n따라서 $S(B)$의 최댓값은 $13+(57+61+65+69+73+77)=13+402=415$이다.",
    "questionPlan": {
      "reason": "부분집합 개수 조건과 합이 4의 배수가 되지 않을 조건을 결합해 원소 합의 최댓값을 구하는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "부분집합 개수로 원소 수 $7$을 구한 뒤 법 4 나머지 분류로 큰 원소 6개를 선택하는 순수 논리 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "전체 집합 범위와 부분집합 개수($120$), 최소 원소($13$)를 새로 설계해 법 4 분류 추론을 수행하게 했다.",
    "primaryMethod": "$2^n-n-1=120$에서 $n(B)=7$을 구하고, $13\\equiv 1\\pmod 4$에서 모든 원소가 $4k+1$ 꼴임을 파악한다.",
    "decisiveStep": "$13$과 가장 큰 $4k+1$ 꼴 6개 수 $57,61,65,69,73,77$을 더해 최댓값 $415$를 구한다.",
    "crossConceptKeys": [
      "CC_MODULAR_ARITHMETIC"
    ],
    "conditionKeys": [
      "COND_NATURAL"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-234",
    "problemTypeKey": "PT_SUBSET_COUNT",
    "templateKey": "TPL_SUBSET_COUNT_POWERSET_BASIC"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 5.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-01",
    "subUnitKey": "H22-C2-01-GEOMETRY_APPLICATION",
    "conceptClusterKey": "H22-C2-01-GEOMETRY_APPLICATION",
    "category": "평면좌표",
    "tags": [
      "사각형의 넓이 분할",
      "내분점",
      "선분 길이의 최솟값"
    ],
    "content": "좌표평면 위에 네 점 $A(0,3)$, $B(1,0)$, $C(4,1)$, $D(3,4)$를 꼭짓점으로 하는 사각형 $ABCD$가 있다. 직선 $l:y=mx+n$이 선분 $AB$와 점 $P$에서 만나고, 선분 $CD$와 점 $Q$에서 만날 때, 사각형 $APQD$의 넓이가 사각형 $PBCQ$의 넓이의 $2$배이고 선분 $PQ$의 길이가 최소가 되도록 하는 두 상수 $m, n$에 대하여 $9(m+n)$의 값은? (단, 점 $P, Q$는 사각형의 꼭짓점이 아니다.) [5.0점]",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "⑤",
    "solution": "네 점 $A(0,3), B(1,0), C(4,1), D(3,4)$에 대하여 선분 $AB$와 선분 $CD$는 평행하고 기울기가 $-3$이며, 선분 $AD$와 선분 $BC$는 평행하고 기울기가 $\\dfrac{1}{3}$이므로 사각형 $ABCD$는 정사각형이다.\n선분 $AB$ 위의 점 $P$와 선분 $CD$ 위의 점 $Q$를 잇는 선분 $PQ$의 길이가 최소가 되려면 $PQ\\perp AB$이어야 하므로 직선 $l$의 기울기는 $m=\\dfrac{1}{3}$이다.\n이때 두 사각형 $APQD$와 $PBCQ$는 모두 직사각형이므로 넓이의 비가 $2:1$이 되려면 $\\overline{AP}:\\overline{PB}=2:1$이어야 한다.\n점 $P$는 선분 $AB$를 $2:1$로 내분하는 점이므로\n$$P\\left(\\dfrac{2\\cdot 1+1\\cdot 0}{2+1}, \\dfrac{2\\cdot 0+1\\cdot 3}{2+1}\\right)=\\left(\\dfrac{2}{3},1\\right)$$\n직선 $l$이 점 $P\\left(\\dfrac{2}{3},1\\right)$을 지나므로 $1=\\dfrac{1}{3}\\cdot\\dfrac{2}{3}+n \\implies n=\\dfrac{7}{9}$이다.\n따라서 $9(m+n)=9\\left(\\dfrac{1}{3}+\\dfrac{7}{9}\\right)=10$이다.",
    "questionPlan": {
      "reason": "정사각형의 넓이를 $2:1$로 분할하는 선분 $PQ$의 길이가 최소일 때 직선의 계수를 구하는 순수 좌표 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "수직 최단 조건으로 기울기를 정한 뒤 내분비 $2:1$로 점 $P$의 좌표를 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정사각형의 크기를 한 변 $\\sqrt{10}$으로 확장하고 계수 조합 $9(m+n)=10$을 도출하게 했다.",
    "primaryMethod": "정사각형 $ABCD$에서 $\\overline{PQ}$ 최소 조건이 $PQ\\perp AB$임을 파악해 $m=\\dfrac{1}{3}$을 구한다.",
    "decisiveStep": "넓이 비 $2:1$에서 $P$가 $AB$의 $2:1$ 내분점 $\\left(\\dfrac{2}{3},1\\right)$임을 구해 $9(m+n)=10$을 계산한다.",
    "crossConceptKeys": [
      "CC_SECTION_RATIO",
      "CC_PERPENDICULAR_LINES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-209",
    "problemTypeKey": "PT_COORD_CENTROID",
    "templateKey": "TPL_CENTROID_APPLICATION"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "서·논술형 1",
    "displayNo": "서·논술형 1",
    "sourceOrdinal": 18,
    "points": 5.0,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-04",
    "subUnitKey": "H22-C2-04-CORE",
    "conceptClusterKey": "H22-C2-04-CORE",
    "category": "도형의 이동",
    "tags": [
      "서술형",
      "원의 평행이동",
      "대칭이동",
      "점과 직선 사이의 거리"
    ],
    "content": "원 $x^2+y^2-4x+8y+16=0$을 $x$축의 방향으로 $-1$만큼, $y$축의 방향으로 $5$만큼 평행이동한 후, 직선 $y=x$에 대하여 대칭이동한 원의 중심을 $C$라 하자. 직선 $x-2y+3=0$에 수직이고 점 $C$에서의 거리가 $\\sqrt{5}$인 직선 $l$의 $y$절편을 구하는 과정을 풀이와 함께 상세히 서술하시오. (단, 직선 $l$의 $y$절편은 양수이다.) [5점]",
    "choices": [],
    "answer": "$8$",
    "solution": "원 $x^2+y^2-4x+8y+16=0$을 표준형으로 변형하면 $(x-2)^2+(y+4)^2=4$이므로 중심은 $(2,-4)$이다.\n이를 $x$축의 방향으로 $-1$만큼, $y$축의 방향으로 $5$만큼 평행이동한 중심은 $(1,1)$이고, 직선 $y=x$에 대하여 대칭이동한 원의 중심은 $C(1,1)$이다.\n직선 $x-2y+3=0$의 기울기가 $\\dfrac{1}{2}$이므로 이에 수직인 직선 $l$의 기울기는 $-2$이다.\n직선 $l$의 $y$절편을 $k$ ($k>0$)라 하면 직선 $l$의 방정식은 $2x+y-k=0$이다.\n점 $C(1,1)$에서 직선 $l$까지의 거리가 $\\sqrt{5}$이므로\n$$\\dfrac{|2\\cdot 1+1-k|}{\\sqrt{2^2+1^2}}=\\sqrt{5} \\implies |3-k|=5$$\n따라서 $k=8$ 또는 $k=-2$이고, $k>0$이므로 구하는 $y$절편은 $8$이다.",
    "questionPlan": {
      "reason": "평행이동과 대칭이동을 거친 원의 중심으로부터 주어진 거리에 있는 수직 직선의 양수 $y$절편을 구하는 순수 도형의 이동 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "중심 이동 추적과 수직 직선 설정, 점-직선 거리 풀이로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동 방향과 수직 기준 직선을 새로 설계해 유일한 양수 $y$절편 $8$을 도출하게 했다.",
    "primaryMethod": "원 중심 $(2,-4)$를 이동시켜 $C(1,1)$을 구하고 수직 직선 $l: 2x+y-k=0$을 세운다.",
    "decisiveStep": "점 $C(1,1)$과 직선 $l$ 사이 거리 $\\sqrt{5}$에서 $|3-k|=5$, 양수 $k=8$을 구한다.",
    "crossConceptKeys": [
      "CC_POINT_LINE_DISTANCE",
      "CC_PERPENDICULAR_LINES"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-229",
    "problemTypeKey": "PT_MOVE_COMPOSITE",
    "templateKey": null
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "서술형 2",
    "displayNo": "서술형 2",
    "sourceOrdinal": 19,
    "points": 7.0,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-05",
    "subUnitKey": "H22-C2-05-CORE",
    "conceptClusterKey": "H22-C2-05-CORE",
    "category": "집합",
    "tags": [
      "서술형",
      "부분집합",
      "원소의 합의 총합"
    ],
    "content": "집합 $A=\\{1,2,3,4,5,6,7,8\\}$의 부분집합 $X$에 대하여 $X$의 모든 원소의 합을 $S(X)$라 하자. 집합 $A$의 부분집합 중 가장 큰 원소와 가장 작은 원소의 차가 $5$인 모든 부분집합을 $A_1, A_2, \\cdots, A_n$이라 할 때, $S(A_1)+S(A_2)+\\cdots+S(A_n)$의 값을 구하는 과정을 풀이와 함께 상세히 서술하시오. [7점]",
    "choices": [],
    "answer": "$864$",
    "solution": "가장 작은 원소 $m$과 가장 큰 원소 $M$의 차가 $M-m=5$인 순서쌍 $(m,M)$은 $(1,6), (2,7), (3,8)$의 $3$가지이다.\n① $(m,M)=(1,6)$일 때: $1$과 $6$을 반드시 포함하고 $\\{2,3,4,5\\}$의 부분집합과 합쳐지므로 부분집합의 개수는 $2^4=16$개이다. 이때 $1$과 $6$은 $16$번씩, $2,3,4,5$는 각각 $2^3=8$번씩 등장하므로 원소의 총합은\n$$16(1+6)+8(2+3+4+5)=112+112=224$$\n② $(m,M)=(2,7)$일 때: $2$와 $7$은 $16$번씩, $3,4,5,6$은 각각 $8$번씩 등장하므로 원소의 총합은\n$$16(2+7)+8(3+4+5+6)=144+144=288$$\n③ $(m,M)=(3,8)$일 때: $3$과 $8$은 $16$번씩, $4,5,6,7$은 각각 $8$번씩 등장하므로 원소의 총합은\n$$16(3+8)+8(4+5+6+7)=176+176=352$$\n따라서 구하는 총합은 $224+288+352=864$이다.",
    "questionPlan": {
      "reason": "최대 원소와 최소 원소의 차가 5인 모든 부분집합의 원소 합 총합을 경우 분류와 등장 횟수로 구하는 순수 집합 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "세 가지 $(m,M)$ 경우별로 양 끝 원소와 중간 원소의 등장 횟수를 세어 합산하는 순수 논리·수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "전체 집합을 $8$까지 확장하고 최대-최소 차를 $5$로 변경해 중간 원소 4개 구조에서 총합 $864$를 도출하게 했다.",
    "primaryMethod": "최대-최소 차가 $5$인 쌍 $(1,6), (2,7), (3,8)$로 경우를 나눈다.",
    "decisiveStep": "각 쌍마다 양 끝 원소 $16$회, 중간 원소 $8$회 등장함을 이용해 $224+288+352=864$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-234",
    "problemTypeKey": "PT_SUBSET_COUNT",
    "templateKey": "TPL_SUBSET_COUNT_POWERSET_BASIC"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "서술형 3",
    "displayNo": "서술형 3",
    "sourceOrdinal": 20,
    "points": 8.0,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-03",
    "subUnitKey": "H22-C2-03-INTERSECTION",
    "conceptClusterKey": "H22-C2-03-INTERSECTION",
    "category": "원의 방정식",
    "tags": [
      "서술형",
      "원과 직선의 교점 개수",
      "이차부등식",
      "구간 조건"
    ],
    "content": "함수 $f(x)=\\begin{cases}x^2+x-9&(x<7)\\\\x^2-10x+69&(x\\ge 7)\\end{cases}$와 양의 실수 $t$에 대하여 중심이 $(t, f(t))$이고 반지름의 길이가 $\\sqrt{5}t$인 원 $C$가 있다. 상수 $k$에 대하여 원 $C$가 직선 $2x-y+k=0$과 만나는 서로 다른 점의 개수를 $g(t)$라 하자. $g(2)=1$이고 $g(3)\\times g(8)=4$일 때, $a-2<t<a$인 모든 실수 $t$에 대하여 $g(t)=2$를 만족시키는 실수 $a$의 최댓값을 구하는 과정을 풀이와 함께 상세히 서술하시오. [8점]",
    "choices": [],
    "answer": "$11$",
    "solution": "원 $C$의 중심 $(t, f(t))$에서 직선 $2x-y+k=0$까지의 거리 $d(t)$는 $d(t)=\\dfrac{|2t-f(t)+k|}{\\sqrt{5}}$이고 반지름은 $\\sqrt{5}t$이므로\n$g(t)=2 \\iff |2t-f(t)+k|<5t$, $g(t)=1 \\iff |2t-f(t)+k|=5t$이다.\n먼저 $g(2)=1$이고 $f(2)=4+2-9=-3$이므로 $|4-(-3)+k|=10 \\implies |k+7|=10$에서 $k=3$ 또는 $k=-17$이다.\n또 $g(3)\\times g(8)=4$에서 $g(3)=2, g(8)=2$이어야 한다.\n$t=8\\ge 7$일 때 $f(8)=64-80+69=53$이므로 $|16-53+k|<40 \\implies |k-37|<40$이다.\n$k=-17$이면 $|-54|=54>40$이므로 성립하지 않고, $k=3$이면 $|-34|=34<40$으로 성립한다. ($t=3$일 때도 $f(3)=3$, $|6-3+3|=6<15$로 성립한다.) 따라서 $k=3$이다.\n이제 $g(t)=2$가 되는 $t$의 범위를 구하면\n① $0<t<7$일 때: $|-t^2+t+12|<5t$에서 $-5t<t^2-t-12<5t$이다. $t^2+4t-12=(t+6)(t-2)>0 \\implies t>2$이고, $t^2-6t-12<0 \\implies t<3+\\sqrt{21}\\approx 7.58$이므로 $2<t<7$이다.\n② $t\\ge 7$일 때: $|-t^2+12t-66|<5t$에서 $t^2-12t+66=(t-6)^2+30>0$이므로 $t^2-12t+66<5t \\implies t^2-17t+66=(t-6)(t-11)<0$에서 $7\\le t<11$이다.\n①, ②를 합하면 $g(t)=2$인 범위는 $2<t<11$이다.\n따라서 $a-2<t<a$인 모든 실수 $t$에 대하여 $g(t)=2$를 만족시키려면 $2\\le a-2$이고 $a\\le 11$, 즉 $4\\le a\\le 11$이어야 하므로 실수 $a$의 최댓값은 $11$이다.",
    "questionPlan": {
      "reason": "구간별로 정의된 중심과 반지름을 갖는 원이 직선과 만나는 교점 개수 함수 $g(t)$의 조건을 만족하는 $a$의 최댓값을 구하는 순수 원의 방정식 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "접선 조건으로 $k=3$을 확정한 뒤 $t<7, t\\ge 7$ 구간별 이차부등식을 풀어 합집합 $(2,11)$을 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "구간 경계 $t=7$과 두 이차식을 새로 설계해 $2<t<11$에서 최댓값 $a=11$을 도출하게 했다.",
    "primaryMethod": "$g(2)=1$과 $g(3)g(8)=4$ 조건으로 상수 $k=3$을 유일하게 결정한다.",
    "decisiveStep": "$0<t<7$과 $t\\ge 7$에서 $|2t-f(t)+3|<5t$를 풀어 $2<t<11$을 구하고 $a_{\\max}=11$을 도출한다.",
    "crossConceptKeys": [
      "CC_POINT_LINE_DISTANCE",
      "CC_QUADRATIC_INEQUALITY"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-219",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_INTERSECTION_COUNT"
  }
];
