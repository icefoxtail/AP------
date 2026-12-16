window.examTitle = "25_매산여고_2학기_중간_고1_유사2";
window.examDisplayTitle = "2025 매산여고 2학기 중간고사 고1 수학 유사2";
window.examMeta = {
  "stem": "25_매산여고_2학기_중간_고1_유사2",
  "sourceArchiveFile": "original/high/h1/2mid/25_매산여고_2학기_중간_고1_기출.js",
  "examFolder": "2mid",
  "grade": "고1",
  "curriculum": "2022",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 23,
  "totalScore": 100.0,
  "ans_seq": [
    4,
    5,
    3,
    3,
    4,
    1,
    1,
    2,
    3,
    5,
    3,
    1,
    2,
    4,
    5,
    5,
    2,
    2,
    1,
    4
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
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-01",
    "subUnitKey": "H22-C2-01-GEOMETRY_APPLICATION",
    "conceptClusterKey": "H22-C2-01-GEOMETRY_APPLICATION",
    "category": "평면좌표",
    "tags": [
      "내분점",
      "외분점",
      "두 점 사이의 거리"
    ],
    "content": "두 점 $A(-3, 5)$, $B(5, -3)$에 대하여 선분 $AB$를 $3:1$로 내분하는 점을 $P$, $1:3$으로 외분하는 점을 $Q$라 할 때, 선분 $PQ$의 길이는? [3.6점]",
    "choices": [
      "$6\\sqrt{2}$",
      "$8\\sqrt{2}$",
      "$9\\sqrt{2}$",
      "$10\\sqrt{2}$",
      "$12\\sqrt{2}$"
    ],
    "answer": "④",
    "solution": "선분 $AB$를 $3:1$로 내분하는 점 $P$의 좌표는\n$$P\\left(\\dfrac{3\\cdot 5+1\\cdot(-3)}{3+1},\\ \\dfrac{3\\cdot(-3)+1\\cdot 5}{3+1}\\right)=P(3, -1)$$\n선분 $AB$를 $1:3$으로 외분하는 점 $Q$의 좌표는\n$$Q\\left(\\dfrac{1\\cdot 5-3\\cdot(-3)}{1-3},\\ \\dfrac{1\\cdot(-3)-3\\cdot 5}{1-3}\\right)=Q(-7, 9)$$\n따라서 두 점 $P, Q$ 사이의 거리는\n$$\\overline{PQ}=\\sqrt{(-7-3)^2+(9-(-1))^2}=\\sqrt{100+100}=10\\sqrt{2}$$",
    "questionPlan": {
      "reason": "선분 AB의 내분점과 외분점 좌표를 각각 구해 두 점 사이의 거리를 계산하는 순수 평면좌표 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "내분점 공식과 외분점 공식 적용 후 거리 계산만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "내분점과 중점 거리에서 $3:1$ 내분점과 $1:3$ 외분점 사이 거리로 확장했다.",
    "primaryMethod": "$3:1$ 내분점 $P(3,-1)$과 $1:3$ 외분점 $Q(-7,9)$를 각각 구한다.",
    "decisiveStep": "두 점 $P, Q$ 사이의 거리 $\\sqrt{10^2+10^2}=10\\sqrt{2}$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-207",
    "problemTypeKey": "PT_COORD_SECTION",
    "templateKey": "TPL_SECTION_EXTERNAL"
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
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-02",
    "subUnitKey": "H22-C2-02-RELATION",
    "conceptClusterKey": "H22-C2-02-RELATION",
    "category": "직선의 방정식",
    "tags": [
      "직선의 수직",
      "중점",
      "직선의 방정식"
    ],
    "content": "직선 $2x-4y+5=0$에 수직이고, 두 점 $(1, 3)$, $(3, -1)$을 잇는 선분의 중점을 지나는 직선의 방정식이 $y=mx+n$일 때, 상수 $m, n$에 대하여 $m+n$의 값은? [3.6점]",
    "choices": [
      "$-1$",
      "$0$",
      "$1$",
      "$2$",
      "$3$"
    ],
    "answer": "⑤",
    "solution": "직선 $2x-4y+5=0$, 즉 $y=\\dfrac{1}{2}x+\\dfrac{5}{4}$의 기울기가 $\\dfrac{1}{2}$이므로, 이에 수직인 직선의 기울기는 $m=-2$이다.\n두 점 $(1, 3), (3, -1)$을 잇는 선분의 중점은\n$$\\left(\\dfrac{1+3}{2},\\ \\dfrac{3+(-1)}{2}\\right)=(2, 1)$$\n기울기가 $-2$이고 점 $(2, 1)$을 지나는 직선의 방정식은\n$$y-1=-2(x-2) \\implies y=-2x+5$$\n따라서 $m=-2, n=5$이므로 $m+n=-2+5=3$이다.",
    "questionPlan": {
      "reason": "주어진 직선에 수직이고 두 점의 중점을 지나는 직선의 방정식을 구하는 순수 직선 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "수직 기울기와 중점 좌표를 구해 직선 식을 세우는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 평행 직선에서 일반형 직선에 수직이면서 두 점의 중점을 지나는 직선으로 발전시켰다.",
    "primaryMethod": "기울기 $\\dfrac{1}{2}$에 수직인 기울기 $m=-2$와 중점 $(2,1)$을 구한다.",
    "decisiveStep": "직선 $y=-2x+5$에서 $m+n=3$을 계산한다.",
    "crossConceptKeys": [
      "CC_MIDPOINT"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-213",
    "problemTypeKey": "PT_LINE_RELATION",
    "templateKey": "TPL_RELATION_PERPENDICULAR_PARAMETER"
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
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-03",
    "subUnitKey": "H22-C2-03-CIRCLE_EQUATION",
    "conceptClusterKey": "H22-C2-03-CIRCLE_EQUATION",
    "category": "원의 방정식",
    "tags": [
      "원의 일반형",
      "원의 넓이",
      "중심과 반지름"
    ],
    "content": "원 $x^2+y^2-4x+6y+k=0$의 넓이가 $9\\pi$이고 중심의 좌표를 $(a, b)$라 할 때, $a+b+k$의 값은? (단, $a, b, k$는 상수이다.) [3.5점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "③",
    "solution": "주어진 원의 방정식을 표준형으로 변형하면\n$$(x-2)^2+(y+3)^2=4+9-k=13-k$$\n따라서 원의 중심의 좌표는 $(2, -3)$이므로 $a=2, b=-3$이다.\n원의 넓이가 $9\\pi$이므로 반지름의 길이 $r$에 대하여 $\\pi r^2=9\\pi \\implies r^2=9$이다.\n즉, $13-k=9$에서 $k=4$이다.\n그러므로 $a+b+k=2+(-3)+4=3$이다.",
    "questionPlan": {
      "reason": "원의 일반형과 넓이 조건으로부터 중심 좌표와 상수항을 구하는 순수 원의 방정식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "완전제곱식 표준형 변환과 원 넓이 공식 적용만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수항이 주어진 원에서 넓이 $9\\pi$ 조건을 통해 미지 상수항 $k$를 역산하게 했다.",
    "primaryMethod": "$(x-2)^2+(y+3)^2=13-k$에서 중심 $(2,-3)$과 $r^2=13-k$를 읽는다.",
    "decisiveStep": "넓이 $9\\pi$에서 $13-k=9 \\implies k=4$를 구하고 $a+b+k=3$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-218",
    "problemTypeKey": "PT_CIRCLE_EQUATION",
    "templateKey": "TM_CIRCLE_EXISTENCE_CONDITION"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 3.8,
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
      "평행한 직선",
      "점과 직선 사이의 거리",
      "y절편"
    ],
    "content": "직선 $3x+4y-2=0$과 평행하고, 점 $(2, -1)$로부터의 거리가 $3$인 두 직선의 $y$절편의 합은? [3.8점]",
    "choices": [
      "$-1$",
      "$0$",
      "$1$",
      "$2$",
      "$3$"
    ],
    "answer": "③",
    "solution": "직선 $3x+4y-2=0$과 평행한 직선의 방정식을 $3x+4y+c=0$ ($c\\ne -2$)이라 하자.\n점 $(2, -1)$에서 이 직선까지의 거리가 $3$이므로\n$$\\dfrac{|3\\cdot 2+4\\cdot(-1)+c|}{\\sqrt{3^2+4^2}}=3 \\implies \\dfrac{|c+2|}{5}=3 \\implies |c+2|=15$$\n따라서 $c=13$ 또는 $c=-17$이다.\n각 직선의 $y$절편은 $x=0$을 대입한 값 $-\\dfrac{c}{4}$이므로 두 직선의 $y$절편은 각각 $-\\dfrac{13}{4}$과 $\\dfrac{17}{4}$이다.\n그러므로 두 $y$절편의 합은 $-\\dfrac{13}{4}+\\dfrac{17}{4}=1$이다.",
    "questionPlan": {
      "reason": "평행 조건과 점으로부터의 거리 조건으로 두 직선을 구해 y절편의 합을 구하는 순수 직선 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "점과 직선 사이의 거리 공식으로 두 상수항을 구한 뒤 y절편을 더하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단일 직선 계수 구하기에서 거리 조건을 만족하는 두 평행 직선의 $y$절편 합으로 확장했다.",
    "primaryMethod": "평행 직선 $3x+4y+c=0$과 $(2,-1)$ 사이 거리 식 $|c+2|=15$를 세운다.",
    "decisiveStep": "$c=13, -17$에서 두 $y$절편 $-\\dfrac{13}{4}, \\dfrac{17}{4}$의 합 $1$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-215",
    "problemTypeKey": "PT_POINT_LINE_DISTANCE",
    "templateKey": "TPL_POINT_LINE_DISTANCE_DIRECT"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 3.7,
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
    "content": "두 집합 $A=\\{1, a^2-2a, 5\\}$, $B=\\{3, a-2, b-2\\}$에 대하여 $A=B$일 때, 실수 $a, b$에 대하여 $ab$의 값은? (단, $a>0$) [3.7점]",
    "choices": [
      "$12$",
      "$15$",
      "$18$",
      "$21$",
      "$24$"
    ],
    "answer": "④",
    "solution": "$A=B$이므로 $3\\in B$에서 $3\\in A$이어야 한다.\n따라서 $a^2-2a=3 \\implies a^2-2a-3=0 \\implies (a-3)(a+1)=0$이다.\n$a>0$이므로 $a=3$이다.\n$a=3$을 대입하면 $A=\\{1, 3, 5\\}$이고 $B=\\{3, 1, b-2\\}$이므로\n$b-2=5 \\implies b=7$이다.\n따라서 $ab=3\\times 7=21$이다.",
    "questionPlan": {
      "reason": "두 집합이 서로 같다는 조건에서 이차방정식을 풀어 미지수 곱을 구하는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "원소 포함 관계로 이차방정식의 양수 해를 구한 뒤 나머지 원소를 대응시키는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차 원소 비교에서 이차식 $a^2-2a=3$과 양수 조건 $a>0$을 결합해 분기를 판별하게 했다.",
    "primaryMethod": "$3\\in A$로부터 $a^2-2a=3$을 세워 $a>0$인 근 $a=3$을 구한다.",
    "decisiveStep": "$B=\\{3,1,b-2\\}=\\{1,3,5\\}$에서 $b=7$, $ab=21$을 계산한다.",
    "crossConceptKeys": [
      "CC_QUADRATIC_EQUATION"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-236",
    "problemTypeKey": "PT_SET_INCLUSION",
    "templateKey": "TPL_INCLUSION_PARAMETER"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 3.7,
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
      "평행이동",
      "수직인 직선",
      "y절편"
    ],
    "content": "직선 $y=ax+b$를 $x$축의 방향으로 $-1$만큼, $y$축의 방향으로 $3$만큼 평행이동한 직선이 직선 $x-3y+6=0$과 $y$축 위의 한 점에서 수직으로 만날 때, 상수 $a, b$에 대하여 $a+b$의 값은? [3.7점]",
    "choices": [
      "$-1$",
      "$0$",
      "$1$",
      "$2$",
      "$3$"
    ],
    "answer": "①",
    "solution": "직선 $y=ax+b$를 $x$축의 방향으로 $-1$만큼, $y$축의 방향으로 $3$만큼 평행이동하면\n$$y-3=a(x+1)+b \\implies y=ax+a+b+3$$\n직선 $x-3y+6=0$, 즉 $y=\\dfrac{1}{3}x+2$의 기울기는 $\\dfrac{1}{3}$이고 $y$축과 만나는 점은 $(0, 2)$이다.\n이동한 직선이 이 직선과 점 $(0, 2)$에서 수직으로 만나므로\n기울기 조건에서 $a\\cdot\\dfrac{1}{3}=-1 \\implies a=-3$이고,\n$y$절편 조건에서 $a+b+3=2 \\implies -3+b+3=2 \\implies b=2$이다.\n따라서 $a+b=-3+2=-1$이다.",
    "questionPlan": {
      "reason": "직선의 평행이동 식과 다른 직선의 y축 교점 수직 조건을 연립해 계수를 구하는 순수 도형의 이동 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "평행이동 방정식 작성 후 기울기 곱 -1과 y절편 일치 조건 풀이로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "교점 위치를 $y$축 위 한 점으로 바꾸고 기울기 음수 조건을 통해 부호 처리를 점검하게 했다.",
    "primaryMethod": "평행이동한 직선 $y=ax+a+b+3$과 $y=\\dfrac{1}{3}x+2$의 수직 조건에서 $a=-3$을 구한다.",
    "decisiveStep": "두 직선이 $(0,2)$에서 만나므로 $a+b+3=2$에서 $b=2$, $a+b=-1$을 구한다.",
    "crossConceptKeys": [
      "CC_PERPENDICULAR_LINES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-225",
    "problemTypeKey": null,
    "templateKey": null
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
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-04",
    "subUnitKey": "H22-C2-04-CORE",
    "conceptClusterKey": "H22-C2-04-CORE",
    "category": "도형의 이동",
    "tags": [
      "대칭이동",
      "평행이동",
      "원의 이동"
    ],
    "content": "원 $x^2+y^2-4x+6y+9=0$을 직선 $y=x$에 대하여 대칭이동한 후, $x$축의 방향으로 $1$만큼, $y$축의 방향으로 $-3$만큼 평행이동한 원의 방정식은? [3.8점]",
    "choices": [
      "$(x+2)^2+(y+1)^2=4$",
      "$(x-2)^2+(y+1)^2=4$",
      "$(x+2)^2+(y-1)^2=4$",
      "$(x-2)^2+(y-1)^2=4$",
      "$(x+1)^2+(y+2)^2=4$"
    ],
    "answer": "①",
    "solution": "원 $x^2+y^2-4x+6y+9=0$을 표준형으로 고치면\n$$(x-2)^2+(y+3)^2=4$$\n이므로 중심이 $(2, -3)$이고 반지름의 길이가 $2$인 원이다.\n중심 $(2, -3)$을 직선 $y=x$에 대하여 대칭이동하면 $(-3, 2)$가 되고,\n이를 $x$축의 방향으로 $1$만큼, $y$축의 방향으로 $-3$만큼 평행이동하면 $(-3+1, 2-3)=(-2, -1)$이 된다.\n반지름의 길이는 변하지 않으므로 구하는 원의 방정식은 $(x+2)^2+(y+1)^2=4$이다.",
    "questionPlan": {
      "reason": "원의 중심을 y=x 대칭이동 후 평행이동해 이동된 원의 방정식을 구하는 순수 도형의 이동 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "원의 표준형 변환 후 중심 좌표의 이동만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원점 대칭을 $y=x$ 대칭 후 평행이동 순서로 바꾸어 변환 순서 적용을 확인하게 했다.",
    "primaryMethod": "원 $(x-2)^2+(y+3)^2=4$의 중심 $(2,-3)$을 $y=x$ 대칭해 $(-3,2)$를 구한다.",
    "decisiveStep": "$(+1,-3)$ 평행이동한 중심 $(-2,-1)$과 반지름 $2$로 $(x+2)^2+(y+1)^2=4$를 세운다.",
    "crossConceptKeys": [
      "CC_CIRCLE_EQUATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-229",
    "problemTypeKey": "PT_MOVE_COMPOSITE",
    "templateKey": null
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-02",
    "subUnitKey": "H22-C2-02-LINE_EQUATION",
    "conceptClusterKey": "H22-C2-02-LINE_EQUATION",
    "category": "직선의 방정식",
    "tags": [
      "직선의 개형",
      "계수의 부호",
      "사분면"
    ],
    "content": "직선 $ax+by+c=0$의 그래프가 제$1, 2, 4$사분면을 지날 때, 직선 $cx+ay-b=0$이 지나지 않는 사분면은? [4.0점]",
    "choices": [
      "제$1$사분면",
      "제$4$사분면",
      "제$2$사분면",
      "제$3$사분면",
      "제$1, 3$사분면"
    ],
    "answer": "②",
    "solution": "직선 $ax+by+c=0$을 정리하면 $y=-\\dfrac{a}{b}x-\\dfrac{c}{b}$이다.\n그래프가 제$1, 2, 4$사분면을 지나므로 기울기는 음수이고 $y$절편은 양수이다.\n$$-\\dfrac{a}{b}<0 \\implies ab>0, \\quad -\\dfrac{c}{b}>0 \\implies bc<0$$\n따라서 $a, b$는 같은 부호이고 $c$는 $a, b$와 다른 부호이므로 $ac<0$이다.\n한편 직선 $cx+ay-b=0$을 정리하면 $y=-\\dfrac{c}{a}x+\\dfrac{b}{a}$이다.\n여기서 기울기 $-\\dfrac{c}{a}>0$이고 $y$절편 $\\dfrac{b}{a}>0$이므로 이 직선은 제$1, 2, 3$사분면을 지나고 제$4$사분면을 지나지 않는다.",
    "questionPlan": {
      "mode": "EXEMPT",
      "reason": "직선이 지나는 세 사분면을 발문에서 제시하였다."
    },
    "solutionPlan": {
      "reason": "기울기와 y절편의 부호 판별만으로 지나지 않는 사분면을 결정하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "새로운 직선을 $cx+ay-b=0$으로 재구성하여 부호 전환 후 사분면을 판정하게 했다.",
    "primaryMethod": "$y=-\\dfrac{a}{b}x-\\dfrac{c}{b}$가 제$1,2,4$사분면을 지나므로 $ab>0, bc<0$임을 파악한다.",
    "decisiveStep": "$y=-\\dfrac{c}{a}x+\\dfrac{b}{a}$의 기울기 $>0$, $y$절편 $>0$에서 제$4$사분면을 지나지 않음을 확인한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-210",
    "problemTypeKey": "PT_LINE_EQUATION",
    "templateKey": "TPL_LINE_POINT_SLOPE"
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
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-03",
    "subUnitKey": "H22-C2-03-TANGENT",
    "conceptClusterKey": "H22-C2-03-TANGENT",
    "category": "원의 방정식",
    "tags": [
      "원 위의 점 접선",
      "평행한 직선"
    ],
    "content": "원 $(x-1)^2+(y+2)^2=10$ 위의 점 $(4, -1)$에서의 접선이 직선 $mx+2y-5=0$과 평행할 때, 상수 $m$의 값은? [4.0점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "③",
    "solution": "원 $(x-1)^2+(y+2)^2=10$ 위의 점 $(4, -1)$에서의 접선의 방정식은\n$$(4-1)(x-1)+(-1+2)(y+2)=10 \\implies 3(x-1)+(y+2)=10$$\n정리하면 $3x+y-11=0$이다.\n이 접선이 직선 $mx+2y-5=0$과 평행하므로\n$$\\dfrac{m}{3}=\\dfrac{2}{1}\\ne\\dfrac{-5}{-11} \\implies m=6$$",
    "questionPlan": {
      "reason": "평행이동된 원 위의 점에서의 접선을 구해 다른 직선과의 평행 조건으로 계수를 구하는 순수 원 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "원 위의 점 접선 공식과 평행 계수비 비교만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원점이 중심인 원을 $(1,-2)$ 중심 원으로 바꾸고 수직 조건 대신 평행 조건으로 변형했다.",
    "primaryMethod": "$(4-1)(x-1)+(-1+2)(y+2)=10$을 정리해 접선 $3x+y-11=0$을 구한다.",
    "decisiveStep": "$mx+2y-5=0$과의 평행 조건 $\\dfrac{m}{3}=\\dfrac{2}{1}$에서 $m=6$을 구한다.",
    "crossConceptKeys": [
      "CC_PARALLEL_LINES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-221",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_AT_POINT"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.1,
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
      "원과 직선의 위치 관계",
      "부등식",
      "정수 개수"
    ],
    "content": "원 $(x-a)^2+(y+2)^2=9$와 직선 $4x-3y+a-1=0$이 서로 다른 두 점에서 만나도록 하는 모든 정수 $a$의 개수는? [4.1점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "⑤",
    "solution": "원 $(x-a)^2+(y+2)^2=9$의 중심은 $(a, -2)$이고 반지름의 길이는 $3$이다.\n원과 직선 $4x-3y+a-1=0$이 서로 다른 두 점에서 만나려면 중심에서 직선까지의 거리가 반지름의 길이 $3$보다 작아야 한다.\n$$\\dfrac{|4a-3(-2)+a-1|}{\\sqrt{4^2+(-3)^2}}<3 \\implies \\dfrac{|5a+5|}{5}<3 \\implies |a+1|<3$$\n따라서 $-3<a+1<3 \\implies -4<a<2$이다.\n이를 만족시키는 정수 $a$는 $-3, -2, -1, 0, 1$의 $5$개이다.",
    "questionPlan": {
      "reason": "원과 직선이 서로 다른 두 점에서 만나기 위한 중심-직선 거리 부등식에서 정수 개수를 구하는 순수 원 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "절댓값 일차부등식 풀이 후 정수 개수 카운팅만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 경계 합 $p+q$를 묻던 문항을 엄격한 부등호($d<r$) 조건의 정수 $a$ 개수 구하기로 발전시켰다.",
    "primaryMethod": "중심 $(a,-2)$와 직선 사이 거리 $|a+1|<3$을 세운다.",
    "decisiveStep": "$-4<a<2$를 만족하는 정수 $-3,-2,-1,0,1$의 개수 $5$를 구한다.",
    "crossConceptKeys": [
      "CC_POINT_LINE_DIST"
    ],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-219",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_INTERSECTION_COUNT"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 3.9,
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
      "집합의 연산",
      "부분집합의 개수"
    ],
    "content": "두 집합 $A=\\{1, 2, 3, 4, 5\\}$, $B=\\{3, 4, 5, 6, 7\\}$에 대하여 $(A\\cap B)\\cap X=\\varnothing$이고 $(A\\cup B)\\cup X=A\\cup B$를 만족시키는 집합 $X$의 개수는? [3.9점]",
    "choices": [
      "$4$",
      "$8$",
      "$16$",
      "$32$",
      "$64$"
    ],
    "answer": "③",
    "solution": "두 집합 $A, B$에 대하여 $A\\cup B=\\{1, 2, 3, 4, 5, 6, 7\\}$, $A\\cap B=\\{3, 4, 5\\}$이다.\n조건 $(A\\cup B)\\cup X=A\\cup B$에서 $X\\subset A\\cup B$이고,\n조건 $(A\\cap B)\\cap X=\\varnothing$에서 $3\\notin X$, $4\\notin X$, $5\\notin X$이다.\n따라서 집합 $X$는 집합 $(A\\cup B)-(A\\cap B)=\\{1, 2, 6, 7\\}$의 부분집합이므로 구하는 개수는 $2^4=16$이다.",
    "questionPlan": {
      "reason": "교집합과 합집합 항등 조건을 해석해 부분집합 X의 개수를 구하는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "두 집합 연산 조건을 포함·배제 관계로 번역한 뒤 $2^4$을 계산하는 순수 논리 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "포함 조건을 $(A\\cap B)\\cap X=\\varnothing$과 $(A\\cup B)\\cup X=A\\cup B$로 재구성해 $X\\subset (A\\cup B)-(A\\cap B)$를 도출하게 했다.",
    "primaryMethod": "$(A\\cup B)\\cup X=A\\cup B$에서 $X\\subset A\\cup B$를, $(A\\cap B)\\cap X=\\varnothing$에서 $3,4,5\\notin X$를 파악한다.",
    "decisiveStep": "$X\\subset\\{1,2,6,7\\}$이므로 $2^4=16$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-234",
    "problemTypeKey": "PT_SUBSET_COUNT",
    "templateKey": "TPL_SUBSET_COUNT_POWERSET_BASIC"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 3.9,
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
      "원의 평행이동",
      "축에 동시에 접하는 원"
    ],
    "content": "원 $(x-a)^2+(y-b)^2=b^2$ ($a>0, b>0$)을 $x$축의 방향으로 $-3$만큼, $y$축의 방향으로 $-2$만큼 평행이동한 원의 중심이 제$4$사분면 위에 있고, 이 원이 $x$축과 $y$축에 동시에 접할 때, $a+b$의 값은? [3.9점]",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "①",
    "solution": "원 $(x-a)^2+(y-b)^2=b^2$의 중심은 $(a, b)$이고 반지름의 길이는 $b$이다.\n이 원을 $x$축의 방향으로 $-3$만큼, $y$축의 방향으로 $-2$만큼 평행이동한 원의 중심은 $(a-3, b-2)$이고 반지름의 길이는 $b$이다.\n이 원의 중심이 제$4$사분면 위에 있으므로 $a-3>0$, $b-2<0$이다.\n또한 $x$축과 $y$축에 동시에 접하므로\n$$|a-3|=b, \\quad |b-2|=b$$\n$b-2<0$에서 $-(b-2)=b \\implies 2b=2 \\implies b=1$이고,\n$a-3>0$에서 $a-3=b=1 \\implies a=4$이다.\n따라서 $a+b=4+1=5$이다.",
    "questionPlan": {
      "reason": "평행이동된 원의 중심 사분면 조건과 두 축 동시 접선 조건으로 미지수를 구하는 순수 도형의 이동 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "중심 이동 후 제4사분면 부호에 따른 절댓값 방정식 풀이만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동된 원의 중심이 제4사분면에 놓이도록 설계해 절댓값 부호 판단 $|b-2|=2-b$를 요구했다.",
    "primaryMethod": "이동된 중심 $(a-3, b-2)$가 제$4$사분면이므로 $a-3>0, b-2<0$임을 파악한다.",
    "decisiveStep": "$2-b=b$에서 $b=1$, $a-3=1$에서 $a=4$를 구해 $a+b=5$를 계산한다.",
    "crossConceptKeys": [
      "CC_CIRCLE_EQUATION"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-226",
    "problemTypeKey": "PT_MOVE_CIRCLE_TRANSLATION",
    "templateKey": "TT_CIRCLE_TRANSLATION_CENTER"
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
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-05",
    "subUnitKey": "H22-C2-05-CORE",
    "conceptClusterKey": "H22-C2-05-CORE",
    "category": "집합",
    "tags": [
      "부분집합",
      "일차방정식 해집합",
      "공집합"
    ],
    "content": "두 집합 $A=\\{2, 4\\}$, $B=\\{x\\mid (m-1)x=2\\}$에 대하여 $A\\cup B=A$를 만족시키는 모든 실수 $m$의 값의 합은? [4.1점]",
    "choices": [
      "$4$",
      "$\\dfrac{9}{2}$",
      "$5$",
      "$\\dfrac{11}{2}$",
      "$6$"
    ],
    "answer": "②",
    "solution": "$A\\cup B=A$가 성립할 필요충분조건은 $B\\subset A$이다.\n(1) $m-1=0$, 즉 $m=1$일 때 방정식 $0\\cdot x=2$는 해가 없으므로 $B=\\varnothing$이다. 공집합은 모든 집합의 부분집합이므로 $B\\subset A$가 성립한다.\n(2) $m\\ne 1$일 때 $B=\\left\\{\\dfrac{2}{m-1}\\right\\}$이므로 $\\dfrac{2}{m-1}\\in A=\\{2, 4\\}$이어야 한다.\n$\\dfrac{2}{m-1}=2$이면 $m-1=1 \\implies m=2$이고,\n$\\dfrac{2}{m-1}=4$이면 $m-1=\\dfrac{1}{2} \\implies m=\\dfrac{3}{2}$이다.\n따라서 구하는 모든 실수 $m$의 값의 합은 $1+2+\\dfrac{3}{2}=\\dfrac{9}{2}$이다.",
    "questionPlan": {
      "reason": "합집합 등식 A∪B=A로부터 공집합 경우를 포함한 일차방정식 해집합의 매개변수 합을 구하는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "m=1 공집합 분기와 원소 대입 분기 풀이만으로 완결되는 순수 논리 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "표현을 $A\\cup B=A$로 바꾸고 방정식 $(m-1)x=2$에서 $m=1$일 때 공집합이 되는 경우를 빠뜨리지 않도록 했다.",
    "primaryMethod": "$A\\cup B=A \\iff B\\subset A$에서 $m=1$($B=\\varnothing$)과 $m\\ne 1$($B\\subset\\{2,4\\}$)으로 나눈다.",
    "decisiveStep": "$m=1, 2, \\dfrac{3}{2}$을 모두 더해 $\\dfrac{9}{2}$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_EMPTY_CASE"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-236",
    "problemTypeKey": "PT_SET_INCLUSION",
    "templateKey": "TPL_INCLUSION_PARAMETER"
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
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-05",
    "subUnitKey": "H22-C2-05-CORE",
    "conceptClusterKey": "H22-C2-05-CORE",
    "category": "집합",
    "tags": [
      "유한집합 원소의 개수",
      "여집합",
      "최댓값과 최솟값"
    ],
    "content": "어느 학급 학생 $40$명 중 영어 동아리에 가입한 학생은 $25$명, 수학 동아리에 가입한 학생은 $22$명이다. 두 동아리에 모두 가입하지 않은 학생 수를 $x$라 할 때, $x$의 최댓값과 최솟값의 합은? [4.0점]",
    "choices": [
      "$12$",
      "$13$",
      "$14$",
      "$15$",
      "$16$"
    ],
    "answer": "④",
    "solution": "전체 학급 학생 집합을 $U$, 영어와 수학 동아리에 가입한 학생 집합을 각각 $E, M$이라 하면\n$$n(U)=40, \\quad n(E)=25, \\quad n(M)=22$$\n교집합의 원소 개수 $y=n(E\\cap M)$의 범위는\n$$25+22-40\\le y\\le 22 \\implies 7\\le y\\le 22$$\n한편 두 동아리에 모두 가입하지 않은 학생 수 $x$는\n$$x=n((E\\cup M)^c)=40-n(E\\cup M)=40-(25+22-y)=y-7$$\n따라서 $7\\le y\\le 22$에서 $0\\le x\\le 15$이므로 $x$의 최댓값은 $15$, 최솟값은 $0$이다.\n그러므로 최댓값과 최솟값의 합은 $15+0=15$이다.",
    "questionPlan": {
      "reason": "두 유한집합의 교집합 크기 범위로부터 여집합 원소 개수의 최댓값과 최솟값 합을 구하는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "교집합 범위 도출 후 여집합 개수를 교집합 크기로 표현해 계산하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "교집합 원소 수 대신 두 동아리에 모두 가입하지 않은 학생 수 $x=n((E\\cup M)^c)$의 최대·최소 합으로 목표를 전환했다.",
    "primaryMethod": "$y=n(E\\cap M)$의 범위 $7\\le y\\le 22$를 구한다.",
    "decisiveStep": "$x=40-(47-y)=y-7$에서 최댓값 $15$, 최솟값 $0$의 합 $15$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-238",
    "problemTypeKey": "PT_SET_CARDINALITY",
    "templateKey": "TPL_OPERATION_CARDINALITY_COMPOSITE"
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
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-02",
    "subUnitKey": "H22-C2-02-RELATION",
    "conceptClusterKey": "H22-C2-02-RELATION",
    "category": "직선의 방정식",
    "tags": [
      "직각이등변삼각형",
      "두 직선의 수직",
      "삼각형의 넓이"
    ],
    "content": "세 직선 $y=2x$, $y=-\\dfrac{1}{2}x$, $y=mx+10$ ($m>0$)으로 둘러싸인 도형이 이등변삼각형일 때, 이 삼각형의 넓이는? [4.2점]",
    "choices": [
      "$60$",
      "$70$",
      "$75$",
      "$80$",
      "$90$"
    ],
    "answer": "⑤",
    "solution": "두 직선 $y=2x$와 $y=-\\dfrac{1}{2}x$는 기울기의 곱이 $2\\cdot\\left(-\\dfrac{1}{2}\\right)=-1$이므로 원점 $O(0, 0)$에서 수직으로 만난다.\n직선 $y=mx+10$과 두 직선 $y=2x$, $y=-\\dfrac{1}{2}x$의 교점을 각각 $A, B$라 하면 $\\triangle OAB$는 $\\angle AOB=90^\\circ$인 직각이등변삼각형이므로 $\\overline{OA}=\\overline{OB}$이다.\n점 $A$는 $2x=mx+10$에서 $\\left(\\dfrac{10}{2-m},\\ \\dfrac{20}{2-m}\\right)$이므로 $\\overline{OA}^2=\\dfrac{500}{(2-m)^2}$이고,\n점 $B$는 $-\\dfrac{1}{2}x=mx+10$에서 $\\left(\\dfrac{-20}{2m+1},\\ \\dfrac{10}{2m+1}\\right)$이므로 $\\overline{OB}^2=\\dfrac{500}{(2m+1)^2}$이다.\n$\\overline{OA}=\\overline{OB}$에서 $|2-m|=|2m+1|$이고 $m>0$이므로 $2-m=2m+1 \\implies m=\\dfrac{1}{3}$이다.\n따라서 $\\overline{OA}^2=\\dfrac{500}{(2-1/3)^2}=\\dfrac{500}{25/9}=180$이므로 삼각형 $OAB$의 넓이는\n$$\\dfrac{1}{2}\\overline{OA}\\cdot\\overline{OB}=\\dfrac{1}{2}\\overline{OA}^2=\\dfrac{1}{2}\\cdot 180=90$$",
    "questionPlan": {
      "reason": "수직인 두 직선과 기울기가 미지인 직선이 직각이등변삼각형을 이룰 조건으로 삼각형 넓이를 구하는 순수 직선 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "두 교점까지의 거리 제곱 등식으로 기울기 m을 결정한 뒤 직각이등변삼각형 넓이를 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선 기울기를 $2, -1/2$로 바꾸고 외접원 넓이 대신 직각이등변삼각형의 넓이를 구하게 했다.",
    "primaryMethod": "$y=2x$와 $y=-\\dfrac{1}{2}x$가 원점에서 수직이므로 $\\overline{OA}=\\overline{OB}$ 조건으로 $m=\\dfrac{1}{3}$을 구한다.",
    "decisiveStep": "$\\overline{OA}^2=180$에서 직각이등변삼각형 넓이 $\\dfrac{1}{2}\\cdot 180=90$을 계산한다.",
    "crossConceptKeys": [
      "CC_PERPENDICULAR_LINES"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-216",
    "problemTypeKey": "PT_POINT_LINE_DISTANCE",
    "templateKey": "TPL_DISTANCE_AREA_APPLICATION"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.3,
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
      "대칭이동 최단거리",
      "원의 접선",
      "극선의 길이"
    ],
    "content": "두 점 $A(3, 4)$, $B(3, -4)$와 $y$축 위의 점 $P$, 점 $A$를 중심으로 하고 $x$축에 접하는 원 위의 점 $Q$에 대하여 $\\overline{BP}+\\overline{PQ}$의 값이 최소가 될 때, 점 $P$에서 이 원에 그은 두 접선의 접점을 각각 $C, D$라 하자. 이때 선분 $CD$의 길이는? [4.3점]",
    "choices": [
      "$\\dfrac{12}{5}$",
      "$\\dfrac{16}{5}$",
      "$\\dfrac{18}{5}$",
      "$\\dfrac{21}{5}$",
      "$\\dfrac{24}{5}$"
    ],
    "answer": "⑤",
    "solution": "점 $A(3, 4)$를 중심으로 하고 $x$축에 접하는 원의 반지름의 길이는 $4$이다.\n원 위의 점 $Q$에 대하여 $\\overline{PQ}\\ge\\overline{PA}-4$이고, 점 $B(3, -4)$를 $y$축에 대하여 대칭이동한 점을 $B'(-3, -4)$라 하면 $\\overline{BP}=\\overline{B'P}$이므로\n$$\\overline{BP}+\\overline{PQ}\\ge\\overline{B'P}+\\overline{PA}-4\\ge\\overline{B'A}-4$$\n등호가 성립할 때의 점 $P$는 선분 $B'A$와 $y$축의 교점이므로 $P(0, 0)$이다.\n따라서 $\\overline{PA}=\\sqrt{3^2+4^2}=5$이고 반지름의 길이가 $\\overline{AC}=4$이므로, 직각삼각형 $PCA$에서 접선의 길이는\n$$\\overline{PC}=\\sqrt{\\overline{PA}^2-\\overline{AC}^2}=\\sqrt{5^2-4^2}=3$$\n선분 $CD$는 선분 $PA$와 수직으로 이등분되므로 직각삼각형 $PCA$의 넓이를 비교하면\n$$\\dfrac{1}{2}\\cdot\\overline{PC}\\cdot\\overline{AC}=\\dfrac{1}{2}\\cdot\\overline{PA}\\cdot\\left(\\dfrac{1}{2}\\overline{CD}\\right) \\implies 3\\cdot 4=5\\cdot\\dfrac{\\overline{CD}}{2} \\implies \\overline{CD}=\\dfrac{24}{5}$$",
    "questionPlan": {
      "reason": "대칭이동 최단거리로 점 P의 위치를 결정한 뒤 원에 그은 두 접선의 접점 사이 거리를 구하는 순수 도형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "y축 대칭이동으로 원점 P를 찾고 직각삼각형 넓이 비로 현 CD 길이를 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각형 $PCD$ 넓이 대신 두 접점을 잇는 현 $\\overline{CD}$의 길이를 직접 구하게 했다.",
    "primaryMethod": "$B'(-3,-4)$와 $A(3,4)$를 잇는 직선과 $y$축 교점 $P(0,0)$을 구한다.",
    "decisiveStep": "$\\triangle PCA$의 넓이 등식 $3\\cdot 4=5\\cdot\\dfrac{\\overline{CD}}{2}$에서 $\\overline{CD}=\\dfrac{24}{5}$를 구한다.",
    "crossConceptKeys": [
      "CC_REFLECTION_AXIS",
      "CC_PYTHAGOREAN"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-221",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_AT_POINT"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.4,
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
      "세 직선의 위치 관계",
      "삼각형 형성 조건"
    ],
    "content": "세 직선 $x+y-2=0$, $2x-y-1=0$, $ax+3y-5=0$이 삼각형을 이루지 않도록 하는 모든 실수 $a$의 값의 곱은? [4.4점]",
    "choices": [
      "$-42$",
      "$-36$",
      "$-30$",
      "$-24$",
      "$-18$"
    ],
    "answer": "②",
    "solution": "세 직선이 삼각형을 이루지 않는 경우는 두 직선이 평행하거나 세 직선이 한 점에서 만나는 경우이다.\n먼저 두 직선 $x+y-2=0$, $2x-y-1=0$은 기울기가 각각 $-1, 2$로 평행하지 않고, 연립하여 풀면 $x=1, y=1$에서 만난다.\n(1) 직선 $ax+3y-5=0$이 직선 $x+y-2=0$과 평행할 때: $\\dfrac{a}{1}=\\dfrac{3}{1}\\ne\\dfrac{-5}{-2} \\implies a=3$\n(2) 직선 $ax+3y-5=0$이 직선 $2x-y-1=0$과 평행할 때: $\\dfrac{a}{2}=\\dfrac{3}{-1}\\ne\\dfrac{-5}{-1} \\implies a=-6$\n(3) 세 직선이 한 점 $(1, 1)$에서 만날 때: $a(1)+3(1)-5=0 \\implies a=2$\n따라서 모든 실수 $a$의 값의 곱은 $3\\times(-6)\\times 2=-36$이다.",
    "questionPlan": {
      "reason": "세 직선이 삼각형을 이루지 않을 조건(평행 또는 한 점 교차)에서 매개변수 곱을 구하는 순수 직선 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "두 직선의 교점과 각각의 평행 조건을 차례로 계산하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선식을 재구성하고 개수·합의 조합 대신 모든 $a$의 값의 곱을 구하게 했다.",
    "primaryMethod": "두 직선의 교점 $(1,1)$을 지나거나 두 직선 중 하나와 평행할 조건을 세운다.",
    "decisiveStep": "$a=3, -6, 2$를 모두 곱해 $-36$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-214",
    "problemTypeKey": "PT_LINE_RELATION",
    "templateKey": "TPL_RELATION_MULTIPLE_POSITION"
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
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-05",
    "subUnitKey": "H22-C2-05-CORE",
    "conceptClusterKey": "H22-C2-05-CORE",
    "category": "집합",
    "tags": [
      "격자점 집합",
      "부분집합의 개수",
      "두 점 사이의 거리"
    ],
    "content": "좌표평면 위의 점의 좌표를 원소로 갖는 전체집합 $U$의 두 부분집합<br>$A=\\{(a,b)\\mid 0\\le a\\le 2,\\ 0\\le b\\le 2,\\ a,b\\text{는 정수}\\}$, $B=\\{(0,0), (2,0)\\}$<br>에 대하여 다음 조건을 만족시키는 $U$의 부분집합 $X$의 개수는? [4.4점]<div class=\"note-box\">(가) $B\\subseteq X\\subseteq A$<br>(나) 집합 $X$에 속하는 서로 다른 두 점 $P, Q$에 대하여 선분 $PQ$의 길이의 최댓값이 $2\\sqrt{2}$이다.</div>",
    "choices": [
      "$64$",
      "$96$",
      "$112$",
      "$120$",
      "$128$"
    ],
    "answer": "②",
    "solution": "집합 $A$는 좌표평면 위 $9$개의 격자점으로 이루어져 있고, 조건 (가)에서 $B=\\{(0,0), (2,0)\\}\\subset X\\subset A$이므로 $X$는 $(0,0)$과 $(2,0)$을 반드시 포함하고 나머지 $7$개의 점의 포함 여부에 따라 결정된다.\n집합 $A$에 속하는 서로 다른 두 점 사이의 거리 중 최댓값은 $2\\sqrt{2}$이며, 거리가 $2\\sqrt{2}$인 두 점의 쌍은 $\\{(0,0), (2,2)\\}$와 $\\{(2,0), (0,2)\\}$뿐이다.\n이미 $(0,0)\\in X$, $(2,0)\\in X$이므로 조건 (나)를 만족시키려면 집합 $X$에 $(2,2)$ 또는 $(0,2)$ 중 적어도 하나가 속해야 한다.\n따라서 전체 $2^7=128$개의 부분집합 중 $(2,2)$와 $(0,2)$를 모두 포함하지 않는 $2^5=32$개를 제외한\n$$128-32=96$$",
    "questionPlan": {
      "reason": "3×3 격자점 부분집합 중 최대 거리 2√2 조건을 만족하는 집합 X의 개수를 구하는 순수 집합·좌표 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "거리가 2√2인 대각선 꼭짓점 쌍을 파악해 여사건으로 개수를 구하는 순수 논리 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부분집합 $B$를 양 끝점 $\\{(0,0),(2,0)\\}$으로 바꾸어 $(2,2)$ 또는 $(0,2)$ 중 적어도 하나를 포함하는 여사건 논리를 적용하게 했다.",
    "primaryMethod": "거리 $2\\sqrt{2}$를 만드는 쌍이 $\\{(0,0),(2,2)\\}$와 $\\{(2,0),(0,2)\\}$뿐임을 파악한다.",
    "decisiveStep": "$B\\subset X\\subset A$인 $2^7=128$개 중 $(0,2),(2,2)$가 모두 빠진 $2^5=32$개를 빼 $96$을 구한다.",
    "crossConceptKeys": [
      "CC_DISTANCE_TWO_POINTS"
    ],
    "conditionKeys": [
      "COND_SUBSET_BOUND"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-234",
    "problemTypeKey": "PT_SUBSET_COUNT",
    "templateKey": "TPL_SUBSET_COUNT_POWERSET_BASIC"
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
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-05",
    "subUnitKey": "H22-C2-05-CORE",
    "conceptClusterKey": "H22-C2-05-CORE",
    "category": "집합",
    "tags": [
      "부분집합의 개수",
      "배수 제외 조건",
      "합집합 원소 개수"
    ],
    "content": "전체집합 $U=\\{1, 2, 3, 4, 5, 6, 7, 8\\}$의 두 부분집합 $A, B$가 다음 조건을 만족시킨다.<div class=\"note-box\">(가) 집합 $A$의 임의의 원소 $k$에 대하여 $2k\\notin A$이다.<br>(나) $n(A\\cup B)=7$</div>집합 $A$의 모든 원소의 합이 최대일 때, 그 합을 $a$, 이때 가능한 집합 $B$의 개수를 $b$라 할 때, $a+b$의 값은? [4.5점]",
    "choices": [
      "$124$",
      "$126$",
      "$128$",
      "$130$",
      "$132$"
    ],
    "answer": "①",
    "solution": "전체집합 $U=\\{1, 2, 3, 4, 5, 6, 7, 8\\}$을 $2$배 관계로 묶으면 $\\{1, 2, 4, 8\\}$, $\\{3, 6\\}$, $\\{5\\}$, $\\{7\\}$이다.\n조건 (가)에 의해 각 묶음에서 이웃한 두 원소를 동시에 선택할 수 없으므로 원소의 합을 최대로 하려면\n$\\{1, 2, 4, 8\\}$에서는 $\\{2, 8\\}$(합 $10$), $\\{3, 6\\}$에서는 $\\{6\\}$, 그리고 $5, 7$을 선택해야 한다.\n따라서 합이 최대인 집합은 $A=\\{2, 5, 6, 7, 8\\}$이고, 그 합은 $a=2+5+6+7+8=28$이다.\n이때 $n(A)=5$이고 $U-A=\\{1, 3, 4\\}$이다.\n조건 (나)에서 $n(A\\cup B)=7$이 되려면 $B$는 $U-A=\\{1, 3, 4\\}$의 원소 $3$개 중 정확히 $2$개를 포함해야 하고, $A$의 원소 $5$개는 각각 포함하거나 포함하지 않을 수 있다.\n따라서 $b={}_3\\mathrm{C}_2\\times 2^5=3\\times 32=96$이므로 $a+b=28+96=124$이다.",
    "questionPlan": {
      "reason": "2배수 배제 조건으로 원소 합이 최대인 집합 A를 결정하고 합집합 원소 개수 조건으로 집합 B 개수를 구하는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "2배수 체인 분해로 유일한 최대 집합 A를 찾고 조합과 부분집합 곱으로 B 개수를 세는 순수 논리 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "전체집합을 $\\{1,\\dots,8\\}$로 바꾸어 $\\{1,2,4,8\\}$ 체인에서 $\\{2,8\\}$을 고르게 하고 $n(A\\cup B)=7$ 조건을 조합했다.",
    "primaryMethod": "$U$를 $2$배수 체인으로 나누어 합이 최대인 $A=\\{2,5,6,7,8\\}$($a=28$)을 찾는다.",
    "decisiveStep": "$U-A=\\{1,3,4\\}$ 중 $2$개와 $A$의 부분집합을 고르는 $b=3\\times 2^5=96$을 구해 $a+b=124$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-234",
    "problemTypeKey": "PT_SUBSET_COUNT",
    "templateKey": "TPL_SUBSET_COUNT_POWERSET_BASIC"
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
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-03",
    "subUnitKey": "H22-C2-03-TANGENT",
    "conceptClusterKey": "H22-C2-03-TANGENT",
    "category": "원의 방정식",
    "tags": [
      "원의 접선",
      "접점의 좌표",
      "수열형 곱"
    ],
    "content": "$1$보다 큰 자연수 $n$에 대하여 $x$축 위의 점 $A(3n, 0)$에서 원 $x^2+y^2=9$에 그은 접선 중 제$1$사분면에서 접하는 접선의 접점을 $P_n(x_n, y_n)$이라 할 때, $y_2\\times y_3\\times y_4\\times y_5$의 값은? [4.5점]",
    "choices": [
      "$\\dfrac{27\\sqrt{15}}{5}$",
      "$\\dfrac{81\\sqrt{5}}{5}$",
      "$\\dfrac{54\\sqrt{15}}{5}$",
      "$\\dfrac{81\\sqrt{15}}{5}$",
      "$\\dfrac{243\\sqrt{15}}{5}$"
    ],
    "answer": "④",
    "solution": "원 $x^2+y^2=9$ 위의 점 $P_n(x_n, y_n)$에서의 접선의 방정식은 $x_n x+y_n y=9$이다.\n이 접선이 점 $A(3n, 0)$을 지나므로 $3n x_n=9 \\implies x_n=\\dfrac{3}{n}$이다.\n점 $P_n$은 제$1$사분면 위 원의 점이므로 $y_n>0$이고\n$$y_n=\\sqrt{9-x_n^2}=\\sqrt{9-\\dfrac{9}{n^2}}=\\dfrac{3\\sqrt{n^2-1}}{n}=\\dfrac{3\\sqrt{(n-1)(n+1)}}{n}$$\n따라서 $n=2, 3, 4, 5$일 때의 값을 모두 곱하면\n$$y_2 y_3 y_4 y_5=3^4\\cdot\\dfrac{\\sqrt{1\\cdot 3}}{2}\\cdot\\dfrac{\\sqrt{2\\cdot 4}}{3}\\cdot\\dfrac{\\sqrt{3\\cdot 5}}{4}\\cdot\\dfrac{\\sqrt{4\\cdot 6}}{5}=81\\cdot\\dfrac{\\sqrt{(1\\cdot 2\\cdot 3\\cdot 4)(3\\cdot 4\\cdot 5\\cdot 6)}}{2\\cdot 3\\cdot 4\\cdot 5}=81\\cdot\\dfrac{24\\sqrt{15}}{120}=\\dfrac{81\\sqrt{15}}{5}$$",
    "questionPlan": {
      "reason": "x축 위 동점 A(3n,0)에서 원에 그은 접점 y좌표의 일반항을 구해 n=2~5 곱을 계산하는 순수 원 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "접선 방정식에 외부 점 대입으로 x_n을 구한 뒤 y_n 일반항을 곱해 약분하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "외부 점을 $x$축 위의 점 $A(3n,0)$으로 바꾸고 $y_n$의 일반항 곱에서 소거 구조를 계산하게 했다.",
    "primaryMethod": "접선 $x_n x+y_n y=9$에 $(3n,0)$을 대입해 $x_n=\\dfrac{3}{n}$, $y_n=\\dfrac{3\\sqrt{(n-1)(n+1)}}{n}$을 구한다.",
    "decisiveStep": "$n=2,3,4,5$를 대입해 곱하고 근호 밖 정수를 약분해 $\\dfrac{81\\sqrt{15}}{5}$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-221",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_AT_POINT"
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
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-01",
    "subUnitKey": "H22-C2-01-GEOMETRY_APPLICATION",
    "conceptClusterKey": "H22-C2-01-GEOMETRY_APPLICATION",
    "category": "평면좌표",
    "tags": [
      "서술형",
      "무게중심",
      "이등변삼각형",
      "점과 직선 사이의 거리"
    ],
    "content": "[서술형 1] [6점]<br>좌표평면 위의 세 점 $A(3, 0)$, $B(0, 6)$, $C(a, b)$를 꼭짓점으로 하는 삼각형 $ABC$에 대하여 $\\overline{AC}=\\overline{BC}$이고 삼각형 $ABC$의 무게중심이 $x$축 위에 있을 때, 다음을 풀이과정과 함께 서술하시오.<br><br>1) 상수 $a, b$의 값 (4점)<br>2) 점 $C$와 직선 $AB$ 사이의 거리 (2점)",
    "choices": [],
    "answer": "(1) $a=-\\dfrac{33}{2},\\ b=-6$ (2) $9\\sqrt{5}$",
    "solution": "1) 삼각형 $ABC$의 무게중심의 좌표는 $\\left(\\dfrac{3+0+a}{3},\\ \\dfrac{0+6+b}{3}\\right)$이고, 이 점이 $x$축 위에 있으므로 $y$좌표가 $0$이다.\n$$\\dfrac{6+b}{3}=0 \\implies b=-6$$\n또한 $\\overline{AC}=\\overline{BC}$에서 $\\overline{AC}^2=\\overline{BC}^2$이므로\n$$(a-3)^2+(-6-0)^2=(a-0)^2+(-6-6)^2 \\implies a^2-6a+9+36=a^2+144$$\n$$-6a=99 \\implies a=-\\dfrac{33}{2}$$\n2) 두 점 $A(3, 0), B(0, 6)$을 지나는 직선 $AB$의 방정식은 $\\dfrac{x}{3}+\\dfrac{y}{6}=1$, 즉 $2x+y-6=0$이다.\n따라서 점 $C\\left(-\\dfrac{33}{2}, -6\\right)$과 직선 $2x+y-6=0$ 사이의 거리는\n$$\\dfrac{\\left|2\\cdot\\left(-\\dfrac{33}{2}\\right)+(-6)-6\\right|}{\\sqrt{2^2+1^2}}=\\dfrac{|-33-12|}{\\sqrt{5}}=\\dfrac{45}{\\sqrt{5}}=9\\sqrt{5}$$",
    "questionPlan": {
      "reason": "무게중심의 축 위 조건과 등거리 조건으로 꼭짓점 C를 구한 뒤 직선 AB와의 거리를 구하는 순수 평면좌표 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "무게중심 y좌표=0과 두 점 사이 거리 제곱 등식 풀이 후 점-직선 거리 공식 적용만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "무게중심 조건을 $x$축 위로 바꾸어 $b$를 먼저 결정하고 $a$가 분수로 나오는 계산을 정확히 처리하게 했다.",
    "primaryMethod": "무게중심의 $y$좌표가 $0$임에서 $b=-6$을 구하고 $\\overline{AC}^2=\\overline{BC}^2$에서 $a=-\\dfrac{33}{2}$를 구한다.",
    "decisiveStep": "직선 $AB: 2x+y-6=0$과 점 $C\\left(-\\dfrac{33}{2},-6\\right)$ 사이의 거리 $9\\sqrt{5}$를 계산한다.",
    "crossConceptKeys": [
      "CC_POINT_LINE_DIST"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-209",
    "problemTypeKey": "PT_COORD_CENTROID",
    "templateKey": "TPL_CENTROID_APPLICATION"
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
      "원과 직선의 접선"
    ],
    "content": "[서술형 2] [7점]<br>원 $(x-2)^2+(y+1)^2=5$를 $x$축의 방향으로 $-3$만큼, $y$축의 방향으로 $4$만큼 평행이동한 후 직선 $y=-x$에 대하여 대칭이동한 원이 직선 $2x-y+k=0$과 한 점에서 만나도록 하는 모든 실수 $k$의 값의 합을 구하시오. (풀이과정과 함께 서술하시오.)",
    "choices": [],
    "answer": "$14$",
    "solution": "원 $(x-2)^2+(y+1)^2=5$의 중심은 $(2, -1)$이고 반지름의 길이는 $\\sqrt{5}$이다.\n이 원의 중심 $(2, -1)$을 $x$축의 방향으로 $-3$만큼, $y$축의 방향으로 $4$만큼 평행이동하면 $(2-3, -1+4)=(-1, 3)$이 된다.\n이를 다시 직선 $y=-x$에 대하여 대칭이동하면 중심은 $(-3, 1)$이 되고 반지름의 길이는 여전히 $\\sqrt{5}$이다.\n이동한 원이 직선 $2x-y+k=0$과 한 점에서 만나려면(접하려면) 원의 중심 $(-3, 1)$에서 직선까지의 거리가 반지름의 길이 $\\sqrt{5}$와 같아야 하므로\n$$\\dfrac{|2(-3)-1+k|}{\\sqrt{2^2+(-1)^2}}=\\sqrt{5} \\implies \\dfrac{|k-7|}{\\sqrt{5}}=\\sqrt{5} \\implies |k-7|=5$$\n따라서 $k-7=5$에서 $k=12$, $k-7=-5$에서 $k=2$이므로 모든 실수 $k$의 값의 합은 $12+2=14$이다.",
    "questionPlan": {
      "reason": "원의 평행이동과 y=-x 대칭이동 후 직선과 접할 조건으로 매개변수 합을 구하는 순수 도형의 이동 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "중심 좌표 이동 후 점-직선 거리=반지름 방정식 풀이만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대칭 기준을 $y=-x$로 바꾸어 중심 부호·좌표 교환을 모두 점검하고 모든 실수 $k$의 합을 구하게 했다.",
    "primaryMethod": "중심 $(2,-1)$을 $(-3,+4)$ 평행이동 후 $y=-x$ 대칭해 중심 $(-3,1)$을 구한다.",
    "decisiveStep": "중심 $(-3,1)$과 $2x-y+k=0$ 사이 거리가 $\\sqrt{5}$임에서 $|k-7|=5$, $k$의 합 $14$를 구한다.",
    "crossConceptKeys": [
      "CC_POINT_LINE_DIST"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-229",
    "problemTypeKey": "PT_MOVE_COMPOSITE",
    "templateKey": null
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
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-01",
    "subUnitKey": "H22-C2-01-GEOMETRY_APPLICATION",
    "conceptClusterKey": "H22-C2-01-GEOMETRY_APPLICATION",
    "category": "평면좌표",
    "tags": [
      "서술형",
      "삼각형의 넓이",
      "최댓값과 최솟값",
      "원 위의 점"
    ],
    "content": "[서술형 3] [7점]<br>좌표평면 위의 세 점 $O(0, 0)$, $A(4, 3)$, $B$가 다음 조건을 만족시킨다.<div class=\"note-box\">(가) 삼각형 $OAB$의 넓이는 $10$이다.<br>(나) $\\overline{OA}=\\overline{AB}$</div>선분 $OB$의 길이가 최대일 때의 점 $B$를 $P$라 하고, 선분 $OB$의 길이가 최소일 때의 점 $B$를 $Q$라 할 때, $\\overline{OP}\\times\\overline{OQ}$의 값을 구하시오. (풀이과정과 함께 서술하시오.) [7점]",
    "choices": [],
    "answer": "$40$",
    "solution": "$\\overline{OA}=\\sqrt{4^2+3^2}=5$이므로 조건 (나)에 의하여 $\\overline{AB}=5$이다.\n조건 (가)에서 삼각형 $OAB$의 넓이가 $10$이므로 점 $B$에서 직선 $OA$에 내린 수선의 길이를 $h$라 하면\n$$\\dfrac{1}{2}\\cdot\\overline{OA}\\cdot h=10 \\implies \\dfrac{5}{2}h=10 \\implies h=4$$\n직선 $OA$의 방정식은 $3x-4y=0$이고, 점 $B$는 중심이 $A(4, 3)$이고 반지름의 길이가 $5$인 원 위의 점이면서 직선 $OA$로부터의 거리가 $4$인 점이다.\n직선 $OA$ 위의 점에서 중심 $A(4, 3)$에서 수직인 반지름 위의 두 각 $\\theta=\\angle OAB$를 생각하면 $\\sin\\theta=\\dfrac{h}{\\overline{AB}}=\\dfrac{4}{5}$이므로 $\\cos\\theta=\\pm\\dfrac{3}{5}$이다.\n삼각형 $OAB$에서 $\\overline{OA}=\\overline{AB}=5$인 이등변삼각형이므로 점 $A$에서 선분 $OB$에 내린 수선의 발을 $M$이라 하면\n$$\\overline{OB}=2\\overline{OM}$$\n한편 직각삼각형과 $\\cos\\theta$ 관계에서 $\\overline{OB}^2=\\overline{OA}^2+\\overline{AB}^2-2\\overline{OA}\\cdot\\overline{AB}\\cos\\theta=50(1-\\cos\\theta)$이다.\n따라서 $\\cos\\theta=-\\dfrac{3}{5}$일 때 최댓값 $\\overline{OP}=\\sqrt{50\\left(1+\\dfrac{3}{5}\\right)}=\\sqrt{80}=4\\sqrt{5}$이고,\n$\\cos\\theta=\\dfrac{3}{5}$일 때 최솟값 $\\overline{OQ}=\\sqrt{50\\left(1-\\dfrac{3}{5}\\right)}=\\sqrt{20}=2\\sqrt{5}$이다.\n그러므로 $\\overline{OP}\\times\\overline{OQ}=4\\sqrt{5}\\times 2\\sqrt{5}=40$이다.",
    "questionPlan": {
      "reason": "고정된 선분 OA와 같은 길이 AB 및 넓이 조건을 만족하는 점 B 중 OB 길이의 최대·최소 곱을 구하는 순수 좌표 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "높이 h=4로부터 사잇각 삼각비와 이등변삼각형 대칭 길이 계산으로 OP·OQ를 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "거리 구하기에서 선분 $OB$의 최댓값 $\\overline{OP}$와 최솟값 $\\overline{OQ}$의 곱을 구하도록 목표를 확장했다.",
    "primaryMethod": "$\\overline{OA}=\\overline{AB}=5$와 넓이 $10$에서 점 $B$와 직선 $OA$ 사이 거리 $h=4$를 구한다.",
    "decisiveStep": "$\\overline{OP}=4\\sqrt{5}$와 $\\overline{OQ}=2\\sqrt{5}$를 구해 곱 $40$을 계산한다.",
    "crossConceptKeys": [
      "CC_TRIANGLE_AREA",
      "CC_POINT_LINE_DIST"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-209",
    "problemTypeKey": "PT_COORD_CENTROID",
    "templateKey": "TPL_CENTROID_APPLICATION"
  }
];
