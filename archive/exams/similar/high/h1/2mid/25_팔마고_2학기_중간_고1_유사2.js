window.examTitle = "25_팔마고_2학기_중간_고1_유사2";
window.examDisplayTitle = "2025 팔마고 2학기 중간고사 고1 수학 유사2";
window.examMeta = {
  "stem": "25_팔마고_2학기_중간_고1_유사2",
  "sourceArchiveFile": "original/high/h1/2mid/25_팔마고_2학기_중간_고1_기출.js",
  "examFolder": "2mid",
  "grade": "고1",
  "curriculum": "2022",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 23,
  "totalScore": 100.0,
  "ans_seq": [
    5,
    4,
    1,
    5,
    5,
    2,
    3,
    2,
    3,
    4,
    2,
    3,
    1,
    1,
    3,
    4,
    4,
    5,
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
    "points": 3.5,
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
      "집합의 뜻"
    ],
    "content": "다음 중 집합이 아닌 것을 말한 학생은? [3.5점]",
    "choices": [
      "민준: $10$보다 작은 소수의 모임",
      "서연: $x^2-4=0$인 실수의 모임",
      "지호: $1$보다 큰 $3$의 배수의 모임",
      "수빈: 우리 반에서 안경을 쓴 학생의 모임",
      "도윤: 수학을 좋아하는 학생의 모임"
    ],
    "answer": "⑤",
    "solution": "대상을 분명하게 정할 수 있는 모임이 집합이다.\n① $\\{2, 3, 5, 7\\}$, ② $\\{-2, 2\\}$, ③ $\\{3, 6, 9, \\cdots\\}$, ④ 안경을 쓴 여부는 객관적으로 판단할 수 있으므로 모두 집합이다.\n⑤ '좋아한다'는 기준이 사람마다 다르므로 집합이 아니다.\n따라서 집합이 아닌 것을 말한 학생은 ⑤이다.",
    "questionPlan": {
      "reason": "다섯 모임 중 기준이 명확하지 않아 집합이 아닌 것을 고르는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "각 모임의 조건 명확성 판별만으로 완결되는 순수 논리 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "집합인 것을 고르는 문항에서 집합이 아닌 것을 고르는 문항으로 극성을 전환했다.",
    "primaryMethod": "각 모임에 속하는 대상을 객관적 기준으로 정할 수 있는지 판별한다.",
    "decisiveStep": "'좋아한다'는 주관적 기준을 사용한 ⑤를 집합이 아닌 것으로 판별한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-231",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-06",
    "subUnitKey": "H22-C2-06-CORE",
    "conceptClusterKey": "H22-C2-06-CORE",
    "category": "명제",
    "tags": [
      "조건의 부정",
      "부등식"
    ],
    "content": "다음 중 조건 $p: x\\le -1\\text{ 또는 }x>3$의 부정 $\\sim p$로 옳은 것은? [3.5점]",
    "choices": [
      "$x>-1\\text{ 또는 }x\\le 3$",
      "$-1\\le x<3$",
      "$-1<x<3$",
      "$-1<x\\le 3$",
      "$x<-1\\text{ 또는 }x\\ge 3$"
    ],
    "answer": "④",
    "solution": "조건 '$A$ 또는 $B$'의 부정은 '$\\sim A$이고 $\\sim B$'이다.\n$x\\le -1$의 부정은 $x>-1$이고, $x>3$의 부정은 $x\\le 3$이므로\n조건 $p$의 부정 $\\sim p$는 $-1<x\\le 3$이다.",
    "questionPlan": {
      "reason": "합성 부등식 조건의 부정에서 드모르간 법칙과 등호 포함 여부를 판별하는 순수 명제 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "'또는'의 부정이 '이고'로 바뀌고 등호 방향이 반전됨을 확인하는 순수 논리 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값 부등식 대신 '또는'으로 연결된 두 부등식 조건의 부정을 구하게 했다.",
    "primaryMethod": "'또는'을 '이고'로 바꾸고 각 부등호의 방향과 등호 유무를 반대로 바꾼다.",
    "decisiveStep": "$x>-1$과 $x\\le 3$의 공통 범위 $-1<x\\le 3$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RANGE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-246",
    "problemTypeKey": "PT_PROPOSITION_TRANSFORM",
    "templateKey": "TPL_CONVERSE_CONTRAPOSITIVE_CONSTRUCTION"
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
      "축에 동시에 접하는 원",
      "원의 방정식"
    ],
    "content": "중심이 제$2$사분면 위에 있고 반지름의 길이가 $3$인 원이 $x$축과 $y$축에 동시에 접할 때, 이 원의 방정식은? [3.5점]",
    "choices": [
      "$(x+3)^2+(y-3)^2=9$",
      "$(x-3)^2+(y+3)^2=9$",
      "$(x+3)^2+(y+3)^2=9$",
      "$(x+3)^2+(y-3)^2=3$",
      "$(x-3)^2+(y-3)^2=9$"
    ],
    "answer": "①",
    "solution": "반지름의 길이가 $3$인 원이 $x$축과 $y$축에 동시에 접하고 중심이 제$2$사분면 위에 있으므로 중심의 좌표는 $(-3, 3)$이다.\n따라서 구하는 원의 방정식은 $(x+3)^2+(y-3)^2=3^2=9$이다.",
    "questionPlan": {
      "reason": "제2사분면에서 두 좌표축에 동시에 접하는 원의 방정식을 세우는 순수 원 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "사분면 부호에 따른 중심 좌표 (-3,3) 결정 후 표준형 작성만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 중심·반지름 대입에서 제2사분면 및 양 축 동시 접선 조건으로 중심을 스스로 정하게 했다.",
    "primaryMethod": "제$2$사분면에서 두 축에 접하는 반지름 $3$인 원의 중심 $(-3,3)$을 구한다.",
    "decisiveStep": "표준형 $(x+3)^2+(y-3)^2=9$를 세운다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-217",
    "problemTypeKey": "PT_CIRCLE_EQUATION",
    "templateKey": "TM_CIRCLE_CENTER_RADIUS"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-01",
    "subUnitKey": "H22-C2-01-COORDINATE_METRIC",
    "conceptClusterKey": "H22-C2-01-COORDINATE_METRIC",
    "category": "평면좌표",
    "tags": [
      "두 점 사이의 거리",
      "무리식 합의 최솟값"
    ],
    "content": "두 실수 $a, b$에 대하여 $\\sqrt{a^2-4a+4+b^2+2b+1}+\\sqrt{a^2+6a+9+b^2-22b+121}$의 최솟값은? [3.7점]",
    "choices": [
      "$9$",
      "$10$",
      "$11$",
      "$12$",
      "$13$"
    ],
    "answer": "⑤",
    "solution": "주어진 식의 근호 안을 완전제곱식으로 정리하면\n$$\\sqrt{(a-2)^2+(b+1)^2}+\\sqrt{(a+3)^2+(b-11)^2}$$\n좌표평면 위의 세 점 $P(a, b)$, $A(2, -1)$, $B(-3, 11)$에 대하여 이 식은 $\\overline{PA}+\\overline{PB}$를 나타낸다.\n따라서 최솟값은 선분 $AB$의 길이와 같으므로\n$$\\overline{AB}=\\sqrt{(-3-2)^2+(11-(-1))^2}=\\sqrt{25+144}=\\sqrt{169}=13$$",
    "questionPlan": {
      "reason": "전개된 두 무리식의 합을 완전제곱식으로 변형해 두 점 사이 거리 최솟값으로 해석하는 순수 평면좌표 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "완전제곱식 변환 후 삼각부등식에 의해 선분 AB 길이 계산만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근호 안의 식을 전개형으로 제시해 완전제곱식으로 묶은 뒤 거리 합 최솟값으로 해석하게 했다.",
    "primaryMethod": "근호 안을 $(a-2)^2+(b+1)^2$과 $(a+3)^2+(b-11)^2$으로 변형한다.",
    "decisiveStep": "$A(2,-1)$과 $B(-3,11)$ 사이의 거리 $\\sqrt{5^2+12^2}=13$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-204",
    "problemTypeKey": "PT_COORD_DISTANCE",
    "templateKey": "TPL_COORD_DISTANCE_DIRECT"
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
    "standardUnitKey": "H22-C2-02",
    "subUnitKey": "H22-C2-02-RELATION",
    "conceptClusterKey": "H22-C2-02-RELATION",
    "category": "직선의 방정식",
    "tags": [
      "수직이등분선",
      "삼각형의 넓이"
    ],
    "content": "두 점 $A(-2, 5)$, $B(4, 1)$을 잇는 선분 $AB$의 수직이등분선이 $x$축, $y$축과 만나는 두 점을 각각 $P, Q$라 할 때, 삼각형 $OPQ$의 넓이는? (단, $O$는 원점이다.) [3.7점]",
    "choices": [
      "$\\dfrac{1}{4}$",
      "$\\dfrac{3}{8}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{5}{8}$",
      "$\\dfrac{3}{4}$"
    ],
    "answer": "⑤",
    "solution": "선분 $AB$의 중점은 $\\left(\\dfrac{-2+4}{2},\\ \\dfrac{5+1}{2}\\right)=(1, 3)$이고,\n직선 $AB$의 기울기는 $\\dfrac{1-5}{4-(-2)}=-\\dfrac{2}{3}$이므로 수직이등분선의 기울기는 $\\dfrac{3}{2}$이다.\n따라서 수직이등분선의 방정식은\n$$y-3=\\dfrac{3}{2}(x-1) \\implies 3x-2y+3=0$$\n$x$절편은 $y=0$일 때 $x=-1$이므로 $P(-1, 0)$, $y$절편은 $x=0$일 때 $y=\\dfrac{3}{2}$이므로 $Q\\left(0, \\dfrac{3}{2}\\right)$이다.\n따라서 삼각형 $OPQ$의 넓이는 $\\dfrac{1}{2}\\times 1\\times\\dfrac{3}{2}=\\dfrac{3}{4}$이다.",
    "questionPlan": {
      "reason": "선분의 수직이등분선 방정식을 구한 뒤 좌표축과 이루는 직각삼각형 넓이를 구하는 순수 직선 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "수직이등분선 절편 계산 후 삼각형 넓이 공식 적용만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "수직이등분선의 방정식 구하기에서 좌표축과 둘러싸인 삼각형의 넓이 구하기로 단계를 확장했다.",
    "primaryMethod": "중점 $(1,3)$과 수직 기울기 $\\dfrac{3}{2}$로 수직이등분선 $3x-2y+3=0$을 구한다.",
    "decisiveStep": "$x$절편 $-1$, $y$절편 $\\dfrac{3}{2}$에서 $\\triangle OPQ$의 넓이 $\\dfrac{3}{4}$을 계산한다.",
    "crossConceptKeys": [
      "CC_MIDPOINT",
      "CC_TRIANGLE_AREA"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-213",
    "problemTypeKey": "PT_LINE_RELATION",
    "templateKey": "TPL_RELATION_PERPENDICULAR_PARAMETER"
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
    "standardUnitKey": "H22-C2-03",
    "subUnitKey": "H22-C2-03-INTERSECTION",
    "conceptClusterKey": "H22-C2-03-INTERSECTION",
    "category": "원의 방정식",
    "tags": [
      "원과 직선의 위치 관계",
      "자연수 최솟값"
    ],
    "content": "원 $(x-1)^2+(y+2)^2=10$과 직선 $3x-y+a=0$이 만나지 않도록 하는 자연수 $a$의 최솟값은? [3.7점]",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "②",
    "solution": "원의 중심 $(1, -2)$에서 직선 $3x-y+a=0$까지의 거리가 반지름의 길이 $\\sqrt{10}$보다 커야 하므로\n$$\\dfrac{|3\\cdot 1-(-2)+a|}{\\sqrt{3^2+(-1)^2}}>\\sqrt{10} \\implies \\dfrac{|a+5|}{\\sqrt{10}}>\\sqrt{10} \\implies |a+5|>10$$\n$a$가 자연수이므로 $a+5>10 \\implies a>5$이다.\n따라서 자연수 $a$의 최솟값은 $6$이다.",
    "questionPlan": {
      "reason": "평행이동된 원과 직선이 만나지 않기 위한 거리 부등식에서 자연수 최솟값을 구하는 순수 원 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "중심-직선 거리 > 반지름 부등식 풀이만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "만나는 정수 개수 대신 평행이동된 원과 만나지 않는 자연수 $a$의 최솟값을 구하게 했다.",
    "primaryMethod": "중심 $(1,-2)$와 직선 사이 거리가 $\\sqrt{10}$보다 큼에서 $|a+5|>10$을 세운다.",
    "decisiveStep": "자연수 조건 $a+5>10 \\implies a>5$에서 최솟값 $6$을 구한다.",
    "crossConceptKeys": [
      "CC_POINT_LINE_DIST"
    ],
    "conditionKeys": [
      "COND_NATURAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-219",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_INTERSECTION_COUNT"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 4.0,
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
      "두 원의 넓이 이등분"
    ],
    "content": "원 $C_1: (x+1)^2+(y-2)^2=4$를 직선 $y=x$에 대하여 대칭이동한 후 $x$축의 방향으로 $3$만큼, $y$축의 방향으로 $-3$만큼 평행이동한 원을 $C_2$라 하자. 두 원 $C_1, C_2$의 넓이를 동시에 이등분하는 직선 $l$의 방정식을 $y=mx+n$이라 할 때, $m+n$의 값은? (단, $m, n$은 상수이다.) [4.0점]",
    "choices": [
      "$-2$",
      "$-1$",
      "$0$",
      "$1$",
      "$2$"
    ],
    "answer": "③",
    "solution": "원 $C_1$의 중심 $(-1, 2)$를 직선 $y=x$에 대하여 대칭이동하면 $(2, -1)$이고,\n이를 $x$축의 방향으로 $3$만큼, $y$축의 방향으로 $-3$만큼 평행이동하면 $(2+3, -1-3)=(5, -4)$이다.\n즉 원 $C_2$의 중심은 $(5, -4)$이다.\n직선 $l$이 두 원 $C_1, C_2$의 넓이를 동시에 이등분하려면 두 원의 중심 $(-1, 2)$와 $(5, -4)$를 모두 지나야 한다.\n두 점을 지나는 직선의 기울기는 $\\dfrac{-4-2}{5-(-1)}=-1$이므로 직선 $l$의 방정식은\n$$y-2=-1(x+1) \\implies y=-x+1$$\n따라서 $m=-1, n=1$이므로 $m+n=-1+1=0$이다.",
    "questionPlan": {
      "reason": "y=x 대칭이동과 평행이동을 거친 원과 원래 원의 넓이를 동시에 이등분하는 직선을 구하는 순수 도형의 이동 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "이동된 중심 좌표 계산 후 두 중심을 잇는 직선의 방정식 작성만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단일 평행이동에 $y=x$ 대칭이동을 결합해 두 원의 중심을 잇는 직선을 구하게 했다.",
    "primaryMethod": "중심 $(-1,2)$를 $y=x$ 대칭 후 $(+3,-3)$ 평행이동해 $C_2$의 중심 $(5,-4)$를 구한다.",
    "decisiveStep": "두 중심 $(-1,2), (5,-4)$를 지나는 직선 $y=-x+1$에서 $m+n=0$을 계산한다.",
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
    "standardUnitKey": "H22-C2-05",
    "subUnitKey": "H22-C2-05-CORE",
    "conceptClusterKey": "H22-C2-05-CORE",
    "category": "집합",
    "tags": [
      "배수의 집합",
      "분배법칙",
      "원소의 개수"
    ],
    "content": "전체집합 $U=\\{x\\mid x\\text{는 }100\\text{ 이하의 자연수}\\}$의 부분집합 $A_k=\\{x\\mid x\\text{는 자연수 }k\\text{의 배수}\\}$에 대하여 $n(A_4\\cap(A_6\\cup A_8))$의 값은? [4.0점]",
    "choices": [
      "$14$",
      "$16$",
      "$18$",
      "$20$",
      "$24$"
    ],
    "answer": "②",
    "solution": "집합의 분배법칙에 의하여\n$$A_4\\cap(A_6\\cup A_8)=(A_4\\cap A_6)\\cup(A_4\\cap A_8)=A_{12}\\cup A_8$$\n$100$ 이하의 자연수에서 $n(A_{12})=8$, $n(A_8)=12$이고, $A_{12}\\cap A_8=A_{24}$이므로 $n(A_{24})=4$이다.\n따라서\n$$n(A_{12}\\cup A_8)=n(A_{12})+n(A_8)-n(A_{24})=8+12-4=16$$",
    "questionPlan": {
      "reason": "배수 집합에 분배법칙과 최소공배수를 적용해 합집합 원소 개수를 구하는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "분배법칙으로 A_12∪A_8로 정리한 뒤 100 이하 배수 개수 포함배제 계산만으로 완결되는 순수 논리 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 $n(A_6\\cup A_9)$ 대신 분배법칙을 거쳐 $A_{12}\\cup A_8$로 정리해야 하는 3개 배수 집합 연산으로 발전시켰다.",
    "primaryMethod": "분배법칙으로 $A_4\\cap(A_6\\cup A_8)=A_{12}\\cup A_8$임을 정리한다.",
    "decisiveStep": "$n(A_{12})+n(A_8)-n(A_{24})=8+12-4=16$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-242",
    "problemTypeKey": "PT_SET_OPERATION_LAW",
    "templateKey": "TPL_OPERATION_LAW_JUDGMENT"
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
    "standardUnitKey": "H22-C2-01",
    "subUnitKey": "H22-C2-01-GEOMETRY_APPLICATION",
    "conceptClusterKey": "H22-C2-01-GEOMETRY_APPLICATION",
    "category": "평면좌표",
    "tags": [
      "외분점",
      "무게중심"
    ],
    "content": "다음 그림과 같이 좌표평면 위의 세 점 $O(0, 0)$, $A(8, 0)$, $B(4, 12)$에 대하여 세 선분 $OA, AB, BO$를 각각 $3:1$로 외분하는 점을 $C, D, E$라 하자. 삼각형 $CDE$의 무게중심의 좌표를 $(a, b)$라 할 때, $a+b$의 값은? [4.0점]",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "③",
    "solution": "세 선분 $OA, AB, BO$를 각각 $3:1$로 외분하는 점 $C, D, E$의 좌표는\n$$C=\\dfrac{3A-O}{3-1}=\\dfrac{3}{2}A, \\quad D=\\dfrac{3B-A}{2}, \\quad E=\\dfrac{3O-B}{2}=-\\dfrac{1}{2}B$$\n이므로 세 점 $C, D, E$의 좌표를 직접 구하면 $C(12, 0), D(2, 18), E(-2, -6)$이다.\n따라서 삼각형 $CDE$의 무게중심의 좌표는\n$$(a, b)=\\left(\\dfrac{12+2+(-2)}{3},\\ \\dfrac{0+18+(-6)}{3}\\right)=(4, 4)$$\n그러므로 $a+b=4+4=8$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_팔마고_2학기_중간_고1_유사2_plans/q09-problem.plan.json"
    },
    "solutionPlan": {
      "reason": "세 외분점 좌표를 구한 뒤 무게중심 공식 적용만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 변의 $3:1$ 내분점을 $3:1$ 외분점으로 바꾸어 외분점 공식과 무게중심 일치 성질을 확인하게 했다.",
    "primaryMethod": "세 선분의 $3:1$ 외분점 $C(12,0), D(2,18), E(-2,-6)$을 구한다.",
    "decisiveStep": "삼각형 $CDE$의 무게중심 $(4,4)$에서 $a+b=8$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "image": "assets/images/25_팔마고_2학기_중간_고1_유사2/q09-problem.svg",
    "rpmPrimaryRecordId": "H1-RPM-207",
    "problemTypeKey": "PT_COORD_SECTION",
    "templateKey": "TPL_SECTION_EXTERNAL"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.3,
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
      "벤다이어그램",
      "집합의 연산"
    ],
    "content": "다음 중에서 벤다이어그램의 색칠한 부분을 나타내는 집합과 항상 같은 집합은? [4.3점]",
    "choices": [
      "$(B\\cup C)-A$",
      "$B\\cap(C-A)^c$",
      "$(A\\cup B)\\cap C$",
      "$(B-A)\\cap C$",
      "$A^c\\cap(B-C)$"
    ],
    "answer": "④",
    "solution": "주어진 벤다이어그램에서 색칠한 부분은 두 집합 $B, C$의 교집합에서 집합 $A$에 속하는 부분을 제외한 영역인 $(B\\cap C)-A$이다.\n집합의 연산 법칙에 의하여\n$$(B\\cap C)-A=(B\\cap C)\\cap A^c=(B\\cap A^c)\\cap C=(B-A)\\cap C$$\n따라서 색칠한 부분을 나타내는 집합과 항상 같은 것은 ④이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "set-diagram-figure-v1",
      "planPath": "25_팔마고_2학기_중간_고1_유사2_plans/q10-problem.plan.json"
    },
    "solutionPlan": {
      "reason": "색칠된 영역 (B∩C)-A의 교환·결합법칙 변형만으로 완결되는 순수 논리 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "색칠 영역을 $(B\\cap C)-A$로 바꾸고 동치식 $(B-A)\\cap C$를 고르게 했다.",
    "primaryMethod": "색칠한 영역이 $(B\\cap C)-A$임을 읽는다.",
    "decisiveStep": "$(B\\cap C)\\cap A^c=(B-A)\\cap C$임을 확인해 ④를 고른다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "image": "assets/images/25_팔마고_2학기_중간_고1_유사2/q10-problem.svg",
    "rpmPrimaryRecordId": "H1-RPM-242",
    "problemTypeKey": "PT_SET_OPERATION_LAW",
    "templateKey": "TPL_OPERATION_LAW_JUDGMENT"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-06",
    "subUnitKey": "H22-C2-06-CORE",
    "conceptClusterKey": "H22-C2-06-CORE",
    "category": "명제",
    "tags": [
      "충분조건과 필요조건"
    ],
    "content": "두 조건 $p, q$에 대하여 다음 중 $p$가 $q$이기 위한 충분조건이지만 필요조건은 아닌 것은? (단, $x, y$는 실수이며 ⑤에서는 정수이다.) [4.3점]",
    "choices": [
      "$p: x^2=y^2$, $q: x=y$",
      "$p: x>1\\text{이고 }y>1$, $q: x+y>2\\text{이고 }xy>1$",
      "$p: |x|+|y|=0$, $q: x^2+y^2=0$",
      "$p: xy>0$, $q: x>0\\text{이고 }y>0$",
      "$p: x+y\\text{가 짝수}$, $q: xy\\text{가 홀수}$"
    ],
    "answer": "②",
    "solution": "$p$가 $q$이기 위한 충분조건이지만 필요조건이 아니려면 $p\\implies q$는 참이고 $q\\implies p$는 거짓이어야 한다.\n① $x=1, y=-1$이면 $p$는 참, $q$는 거짓이므로 필요조건이다.\n② $x>1$이고 $y>1$이면 $x+y>2$이고 $xy>1$이므로 $p\\implies q$는 참이다. 반면 $x=3, y=\\dfrac{1}{2}$이면 $x+y=\\dfrac{7}{2}>2, xy=\\dfrac{3}{2}>1$이지만 $y>1$은 거짓이므로 $q\\implies p$는 거짓이다.\n③ 두 조건 모두 $x=0, y=0$과 같으므로 필요충분조건이다.\n④ $x=-1, y=-1$이 반례이므로 필요조건이다.\n⑤ $x=2, y=2$가 반례이고 $xy$가 홀수이면 $x, y$가 모두 홀수이므로 $x+y$가 짝수가 되어 필요조건이다.\n따라서 옳은 것은 ②이다.",
    "questionPlan": {
      "reason": "다섯 쌍의 조건에서 충분조건이지만 필요조건이 아닌 쌍을 반례로 판별하는 순수 명제 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "각 보기 쌍의 함의 관계와 반례 제시만으로 완결되는 순수 논리 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "필요조건 판별을 충분조건 판별로 바꾸고 실수 부등식 대칭식 $x+y>2, xy>1$ 반례를 판별하게 했다.",
    "primaryMethod": "$p\\implies q$ 참, $q\\implies p$ 거짓인 조건 쌍을 찾는다.",
    "decisiveStep": "②에서 $x=3, y=\\dfrac{1}{2}$을 반례로 들어 충분조건이지만 필요조건이 아님을 확인한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-247",
    "problemTypeKey": "PT_NEC_SUFF_RELATION",
    "templateKey": "TPL_NEC_SUFF_DIRECT_JUDGMENT"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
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
      "극선의 방정식",
      "삼각형의 넓이"
    ],
    "content": "점 $A(4, 3)$에서 원 $x^2+y^2=5$에 그은 두 접선의 접점을 각각 $P, Q$라 할 때, 삼각형 $OPQ$의 넓이는? (단, $O$는 원점이다.) [4.3점]",
    "choices": [
      "$1$",
      "$\\dfrac{3}{2}$",
      "$2$",
      "$\\dfrac{5}{2}$",
      "$3$"
    ],
    "answer": "③",
    "solution": "점 $A(4, 3)$에서 원 $x^2+y^2=5$에 그은 두 접점 $P, Q$를 지나는 직선 $PQ$(극선)의 방정식은\n$$4x+3y=5 \\implies 4x+3y-5=0$$\n원점 $O(0, 0)$에서 직선 $PQ$까지의 거리 $d$는\n$$d=\\dfrac{|-5|}{\\sqrt{4^2+3^2}}=\\dfrac{5}{5}=1$$\n원의 반지름의 길이가 $\\sqrt{5}$이므로 현 $PQ$의 길이는\n$$\\overline{PQ}=2\\sqrt{(\\sqrt{5})^2-1^2}=2\\cdot 2=4$$\n따라서 삼각형 $OPQ$의 넓이는 $\\dfrac{1}{2}\\cdot\\overline{PQ}\\cdot d=\\dfrac{1}{2}\\cdot 4\\cdot 1=2$이다.",
    "questionPlan": {
      "reason": "원 밖의 점에서 그은 두 접점과 원점이 이루는 삼각형의 넓이를 극선과 현 길이로 구하는 순수 원 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "극선 방정식으로 중심-현 거리 d=1을 구한 뒤 현 길이와 삼각형 넓이를 계산하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중심과 직선 $PQ$ 사이 거리 구하기에서 삼각형 $OPQ$의 넓이 구하기로 목표를 한 단계 확장했다.",
    "primaryMethod": "극선 $PQ: 4x+3y-5=0$과 원점 사이 거리 $d=1$을 구한다.",
    "decisiveStep": "현의 길이 $\\overline{PQ}=2\\sqrt{5-1}=4$에서 $\\triangle OPQ$의 넓이 $2$를 계산한다.",
    "crossConceptKeys": [
      "CC_POINT_LINE_DIST",
      "CC_PYTHAGOREAN",
      "CC_TRIANGLE_AREA"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-221",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_AT_POINT"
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
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-05",
    "subUnitKey": "H22-C2-05-CORE",
    "conceptClusterKey": "H22-C2-05-CORE",
    "category": "집합",
    "tags": [
      "정수 집합",
      "부분집합의 개수",
      "부호 조건"
    ],
    "content": "정수 전체의 집합의 공집합이 아닌 부분집합 $A$가 다음 조건을 만족시킬 때, 집합 $A$의 개수는? [4.5점]<div class=\"note-box\">(가) 집합 $A$의 모든 원소의 곱은 음수이다.<br>(나) $x\\in A$이면 $\\dfrac{4}{x}$는 정수이다.</div>",
    "choices": [
      "$32$",
      "$31$",
      "$28$",
      "$24$",
      "$16$"
    ],
    "answer": "①",
    "solution": "조건 (나)에서 $x\\in A$이면 $x$는 $4$의 약수인 정수이므로\n$$A\\subset\\{-4, -2, -1, 1, 2, 4\\}$$\n조건 (가)에서 집합 $A$의 모든 원소의 곱이 음수이려면 음의 정수 $\\{-4, -2, -1\\}$ 중에서 홀수 개($1$개 또는 $3$개)를 포함해야 하고, 양의 정수 $\\{1, 2, 4\\}$는 임의로 포함할 수 있다.\n- $\\{-4, -2, -1\\}$에서 홀수 개를 택하는 경우의 수: ${}_3\\mathrm{C}_1+{}_3\\mathrm{C}_3=3+1=4$\n- $\\{1, 2, 4\\}$의 부분집합의 개수: $2^3=8$\n따라서 구하는 집합 $A$의 개수는 $4\\times 8=32$이다.",
    "questionPlan": {
      "reason": "약수 조건과 원소 곱이 음수라는 조건을 만족하는 정수 부분집합의 개수를 구하는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "음의 약수 홀수 개 선택과 양의 약수 임의 선택 경우의 수 곱 계산만으로 완결되는 순수 논리 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "모든 원소의 곱이 양수에서 음수로 조건을 바꾸고 $\\dfrac{4}{x}$가 정수인 부분집합 개수를 세게 했다.",
    "primaryMethod": "$A\\subset\\{-4,-2,-1,1,2,4\\}$에서 곱이 음수이려면 음수가 $1$개 또는 $3$개여야 함을 파악한다.",
    "decisiveStep": "음수 선택 $4$가지와 양수 부분집합 $8$가지를 곱해 $32$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONEMPTY_SET"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-234",
    "problemTypeKey": "PT_SUBSET_COUNT",
    "templateKey": "TPL_SUBSET_COUNT_POWERSET_BASIC"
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
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-06",
    "subUnitKey": "H22-C2-06-CORE",
    "conceptClusterKey": "H22-C2-06-CORE",
    "category": "명제",
    "tags": [
      "명제의 부정",
      "이차부등식",
      "판별식"
    ],
    "content": "명제 ‘어떤 실수 $x$에 대하여 $x^2-2ax+a+6\\le 0$이다.’가 거짓이 되도록 하는 모든 정수 $a$의 개수는? [4.5점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "①",
    "solution": "주어진 명제가 거짓이므로 그 부정인\n‘모든 실수 $x$에 대하여 $x^2-2ax+a+6>0$이다.’\n가 참이어야 한다.\n모든 실수 $x$에 대하여 이차부등식 $x^2-2ax+a+6>0$이 성립하려면 이차방정식 $x^2-2ax+a+6=0$의 판별식 $D$가 $D<0$이어야 하므로\n$$\\dfrac{D}{4}=(-a)^2-(a+6)<0 \\implies a^2-a-6<0 \\implies (a-3)(a+2)<0$$\n따라서 $-2<a<3$이므로 이를 만족시키는 정수 $a$는 $-1, 0, 1, 2$의 $4$개이다.",
    "questionPlan": {
      "reason": "존재 명제가 거짓일 조건을 보편 명제 부정의 참 조건으로 전환해 판별식 부등식 정수 해 개수를 구하는 순수 명제 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "명제 부정 변환 후 이차부등식 절대 성립 조건 D<0 풀이만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "'어떤 실수' 명제가 거짓이 되는 조건을 부정 '모든 실수'가 참인 조건으로 바꾸고 정수 개수를 묻게 했다.",
    "primaryMethod": "명제의 부정 '모든 실수 $x$에 대해 $x^2-2ax+a+6>0$'이 참임을 이용한다.",
    "decisiveStep": "판별식 $\\dfrac{D}{4}=a^2-a-6<0$에서 $-2<a<3$, 정수 $4$개를 구한다.",
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-248",
    "problemTypeKey": "PT_NEC_SUFF_RELATION",
    "templateKey": null
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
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
      "도형의 방정식 이동",
      "평행이동",
      "대칭이동"
    ],
    "content": "$f(x,y)=(x-1)^2+(y-2)^2-1$, $g(x,y)=(x+2)^2+(y+1)^2-1$일 때, &lt;보기&gt;에서 옳은 것만을 있는 대로 고른 것은? [4.5점]<div class=\"note-box\"><div style=\"text-align:center;font-weight:600;margin-bottom:4px;\">&lt;보기&gt;</div>ㄱ. $g(x, y)=f(x+3, y+3)$<br>ㄴ. $g(x, y)=f(-y, -x)$<br>ㄷ. $g(x, y)=f(-x-1, y-3)$</div>",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "③",
    "solution": "방정식 $f(x, y)=0$은 중심이 $(1, 2)$, 반지름이 $1$인 원이므로 주어진 대칭이동과 평행이동 후에도 두 제곱항의 합에서 $1$을 뺀 꼴이 유지되므로 중심을 비교하면 된다.\nㄱ. $f(x+3, y+3)=0$은 도형 $f(x, y)=0$을 $x$축의 방향으로 $-3$, $y$축의 방향으로 $-3$만큼 평행이동한 도형이므로 중심이 $(1-3, 2-3)=(-2, -1)$이 되어 옳다.\nㄴ. $f(-y, -x)=0$은 도형 $f(x, y)=0$을 직선 $y=-x$에 대하여 대칭이동한 도형이므로 중심이 $(-2, -1)$이 되어 옳다.\nㄷ. $f(-x-1, y-3)=0$의 중심은 $-x-1=1 \\implies x=-2$, $y-3=2 \\implies y=5$이므로 $(-2, 5)$가 되어 $(-2, -1)$과 다르다. (거짓)\n따라서 옳은 것은 ㄱ, ㄴ이다.",
    "questionPlan": {
      "mode": "EXEMPT",
      "reason": "두 함수의 식을 직접 제시하여 각 등식을 확인할 수 있다."
    },
    "solutionPlan": {
      "reason": "원의 중심 (1,2)가 각 변환식에 의해 (-2,-1)로 옮겨지는지 확인하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 원의 중심을 $(1,2)$와 $(-2,-1)$로 설정하고 $y=-x$ 대칭 $f(-y,-x)=0$과 혼합 이동을 판별하게 했다.",
    "primaryMethod": "각 보기의 도형 식에 대응하는 중심 좌표를 계산해 $(-2,-1)$과 일치하는지 확인한다.",
    "decisiveStep": "ㄱ과 ㄴ의 중심이 $(-2,-1)$, ㄷ의 중심이 $(-2,5)$임을 밝혀 ㄱ, ㄴ만 선택한다.",
    "crossConceptKeys": [
      "CC_CIRCLE_EQUATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-229",
    "problemTypeKey": "PT_MOVE_COMPOSITE",
    "templateKey": null
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.8,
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
      "포함 관계",
      "보기"
    ],
    "content": "전체집합 $U$의 두 부분집합 $A, B$에 대하여 $(A-B)\\cup(B-A)=A-B$일 때, &lt;보기&gt;에서 항상 옳은 것만을 있는 대로 고른 것은? [4.8점]<div class=\"note-box\"><div style=\"text-align:center;font-weight:600;margin-bottom:4px;\">&lt;보기&gt;</div>ㄱ. $A\\cap B=B$<br>ㄴ. $A\\subset B$<br>ㄷ. $A^c\\subset B^c$<br>ㄹ. $A^c\\cap B=B$</div>",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄷ, ㄹ"
    ],
    "answer": "④",
    "solution": "조건 $(A-B)\\cup(B-A)=A-B$에서 $B-A\\subset A-B$인데, 두 집합 $B-A$와 $A-B$는 서로소이므로 $B-A=\\varnothing$이다.\n따라서 $B\\subset A$이다.\nㄱ. $B\\subset A$이므로 $A\\cap B=B$는 항상 옳다.\nㄴ. $B\\subset A$이지 $A\\subset B$는 항상 성립하지 않는다. (거짓)\nㄷ. $B\\subset A$이므로 여집합의 포함 관계에 의해 $A^c\\subset B^c$는 항상 옳다.\nㄹ. $A^c\\cap B=B-A=\\varnothing$이므로 항상 옳지 않다. (거짓)\n따라서 항상 옳은 것은 ㄱ, ㄷ이다.",
    "questionPlan": {
      "reason": "대칭차집합 등식 조건에서 포함 관계 B⊂A를 도출해 네 보기의 참·거짓을 판별하는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "서로소인 두 차집합의 합집합 조건으로 B⊂A를 이끌어낸 뒤 포함 관계 성질 적용만으로 완결되는 순수 논리 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "조건을 대칭차집합 등식 $(A-B)\\cup(B-A)=A-B$로 주어 $B\\subset A$를 스스로 도출하게 했다.",
    "primaryMethod": "서로소인 $B-A$와 $A-B$의 합집합이 $A-B$이므로 $B-A=\\varnothing$, 즉 $B\\subset A$임을 파악한다.",
    "decisiveStep": "$B\\subset A$와 동치인 ㄱ($A\\cap B=B$), ㄷ($A^c\\subset B^c$)만 선택한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-235",
    "problemTypeKey": "PT_SET_INCLUSION",
    "templateKey": "TPL_INCLUSION_DIRECT"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-04",
    "subUnitKey": "H22-C2-04-CORE",
    "conceptClusterKey": "H22-C2-04-CORE",
    "category": "도형의 이동",
    "tags": [
      "대칭이동",
      "둘레의 최솟값",
      "원 위의 점"
    ],
    "content": "다음 그림과 같이 원 $x^2+y^2=9$와 $x$축의 양의 부분의 교점을 $A(3, 0)$, 직선 $y=\\sqrt{3}x$와의 제$1$사분면 교점을 $B\\left(\\dfrac{3}{2},\\ \\dfrac{3\\sqrt{3}}{2}\\right)$라 하자. 호 $AB$ 위를 움직이는 점 $P$, 선분 $OB$ 위를 움직이는 점 $Q$, 선분 $OA$ 위를 움직이는 점 $R$에 대하여 삼각형 $PQR$의 둘레의 길이의 최솟값은? (단, $O$는 원점이다.) [4.8점]",
    "choices": [
      "$3$",
      "$4$",
      "$3\\sqrt{2}$",
      "$3\\sqrt{3}$",
      "$6$"
    ],
    "answer": "④",
    "solution": "점 $P$를 직선 $OB$($y=\\sqrt{3}x$)에 대하여 대칭이동한 점을 $P_1$, $x$축에 대하여 대칭이동한 점을 $P_2$라 하면\n$$\\overline{PQ}=\\overline{P_1Q}, \\quad \\overline{PR}=\\overline{P_2R}$$\n이므로 삼각형 $PQR$의 둘레의 길이는\n$$\\overline{PQ}+\\overline{QR}+\\overline{RP}=\\overline{P_1Q}+\\overline{QR}+\\overline{RP_2}\\ge\\overline{P_1P_2}$$\n한편 대칭이동에 의하여 $\\overline{OP_1}=\\overline{OP_2}=\\overline{OP}=3$이고,\n직선 $OB$가 $x$축의 양의 방향과 이루는 각의 크기가 $60^\\circ$이므로 $\\angle P_1OP_2=2\\angle AOB=2\\cdot 60^\\circ=120^\\circ$이다.\n이등변삼각형 $P_1OP_2$에서 꼭지각이 $120^\\circ$이고 $\\overline{OP_1}=\\overline{OP_2}=3$이므로\n$$\\overline{P_1P_2}=2\\cdot 3\\sin 60^\\circ=3\\sqrt{3}$$실제로 $P$를 작은 호 $AB$의 중점으로 잡고 $\\overline{OQ}=\\overline{OR}=\\sqrt{3}$으로 놓으면 세 변의 길이가 모두 $\\sqrt{3}$이므로 둘레는 $3\\sqrt{3}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_팔마고_2학기_중간_고1_유사2_plans/q17-problem.plan.json"
    },
    "solutionPlan": {
      "reason": "대칭이동된 두 점 P1, P2가 만드는 꼭지각 120도 이등변삼각형의 밑변 길이 계산만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부채꼴 중심각을 $45^\\circ$($y=x$)에서 $60^\\circ$($y=\\sqrt{3}x$)로 바꾸어 대칭 후 $120^\\circ$ 이등변삼각형의 밑변 최솟값을 구하게 했다.",
    "primaryMethod": "$P$를 $OB$와 $OA$에 대칭이동한 $P_1, P_2$에 대해 $\\overline{OP_1}=\\overline{OP_2}=3$, $\\angle P_1OP_2=120^\\circ$임을 파악한다.",
    "decisiveStep": "이등변삼각형 $P_1OP_2$에서 $\\overline{P_1P_2}=3\\sqrt{3}$을 계산한다.",
    "crossConceptKeys": [
      "CC_DISTANCE_TWO_POINTS"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "image": "assets/images/25_팔마고_2학기_중간_고1_유사2/q17-problem.svg",
    "rpmPrimaryRecordId": "H1-RPM-228",
    "problemTypeKey": "PT_MOVE_LINE_REFLECTION",
    "templateKey": "TT_LINE_REFLECTION_EQUATION"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 5.2,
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
      "내심",
      "각의 이등분선 정리",
      "무게중심",
      "삼각형의 넓이"
    ],
    "content": "좌표평면에서 세 점 $A(1, 1)$, $B(4, 5)$, $C(10, -11)$을 꼭짓점으로 하는 삼각형 $ABC$가 있다. 이 삼각형의 내접원의 중심을 $I$, 직선 $AI$가 변 $BC$와 만나는 점을 $H$라 할 때, 삼각형 $ABC$의 무게중심 $G$에 대하여 삼각형 $GHC$의 넓이는? [5.2점]",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "⑤",
    "solution": "세 점 $A(1, 1), B(4, 5), C(10, -11)$에 대하여 두 변 $AB, AC$의 길이는\n$$\\overline{AB}=\\sqrt{(4-1)^2+(5-1)^2}=5, \\quad \\overline{AC}=\\sqrt{(10-1)^2+(-11-1)^2}=15$$\n선분 $AH$가 $\\angle A$의 이등분선이므로 각의 이등분선의 정리에 의하여\n$$\\overline{BH}:\\overline{HC}=\\overline{AB}:\\overline{AC}=5:15=1:3 \\implies \\overline{HC}=\\dfrac{3}{4}\\overline{BC}$$\n한편 삼각형 $ABC$의 넓이는 점 $A$를 원점으로 평행이동한 $B'(3, 4), C'(9, -12)$로 구하면\n$$\\triangle ABC=\\dfrac{1}{2}|3(-12)-4\\cdot 9|=\\dfrac{1}{2}|-72|=36$$\n무게중심 $G$에서 직선 $BC$까지의 거리는 꼭짓점 $A$에서 직선 $BC$까지의 거리의 $\\dfrac{1}{3}$이므로\n$$\\triangle GHC=\\dfrac{1}{3}\\cdot\\dfrac{\\overline{HC}}{\\overline{BC}}\\cdot\\triangle ABC=\\dfrac{1}{3}\\cdot\\dfrac{3}{4}\\cdot 36=9$$",
    "questionPlan": {
      "reason": "삼각형의 내심과 각의 이등분선 정리로 밑변 비를 구하고 무게중심의 높이 비 1/3을 적용해 부분 삼각형 넓이를 구하는 순수 좌표 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "두 변 길이 비 1:3과 무게중심 높이 비 1/3 곱으로 넓이 9를 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 좌표를 새로 설계하여 각의 이등분선 비 $1:3$과 무게중심 높이 비 $\\dfrac{1}{3}$을 결합해 넓이 $9$를 구하게 했다.",
    "primaryMethod": "$\\overline{AB}=5, \\overline{AC}=15$에서 $\\overline{BH}:\\overline{HC}=1:3$임을 구한다.",
    "decisiveStep": "$\\triangle ABC=36$에 밑변 비 $\\dfrac{3}{4}$과 무게중심 높이 비 $\\dfrac{1}{3}$을 곱해 $9$를 구한다.",
    "crossConceptKeys": [
      "CC_TRIANGLE_AREA",
      "CC_ANGLE_BISECTOR"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-209",
    "problemTypeKey": "PT_COORD_CENTROID",
    "templateKey": "TPL_CENTROID_APPLICATION"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 5.2,
    "questionType": "객관식",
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
      "태극문양",
      "원과 직선의 교점 개수",
      "접선 조건"
    ],
    "content": "그림과 같이 좌표평면 위에 원 $x^2+y^2=36$과 반지름의 길이가 $3$인 반원 두 개(중심이 $(-3, 0)$이고 $y\\ge 0$인 반원과 중심이 $(3, 0)$이고 $y\\le 0$인 반원)로 이루어진 태극문양이 있다. 이 태극문양과 직선 $y=m(x-3)$이 서로 다른 다섯 개의 점에서 만나도록 하는 실수 $m$의 값의 범위는? [5.2점]",
    "choices": [
      "$0<m<\\dfrac{\\sqrt{3}}{3}$",
      "$-\\dfrac{\\sqrt{3}}{3}<m<0$",
      "$-1<m<0$",
      "$-\\sqrt{3}<m<0$",
      "$0<m<1$"
    ],
    "answer": "②",
    "solution": "직선 $y=m(x-3)$은 실수 $m$의 값에 관계없이 항상 오른쪽 반원의 중심 $(3, 0)$을 지난다.\n이 직선은 $m\\ne 0$일 때 바깥쪽 원 $x^2+y^2=36$과 항상 $2$개, 오른쪽 아래 반원($y\\le 0$)과 항상 $1$개의 점에서 만난다.\n($m=0$일 때는 $x$축과 일치하여 교점이 $(-6, 0), (0, 0), (6, 0)$의 $3$개뿐이다.)\n따라서 전체 교점이 $5$개가 되려면 직선 $y=m(x-3)$이 왼쪽 위 반원 $(x+3)^2+y^2=9$ ($y\\ge 0$)과 서로 다른 $2$개의 점에서 만나야 한다.\n- $m>0$이면 $x\\le 0$에서 $y=m(x-3)<0$이므로 왼쪽 위 반원과 만나지 않는다.\n- $m<0$일 때 중심 $(-3, 0)$에서 직선 $mx-y-3m=0$까지의 거리가 반지름 $3$보다 작아야 하므로\n$$\\dfrac{|-3m-3m|}{\\sqrt{m^2+1}}<3 \\implies \\dfrac{6|m|}{\\sqrt{m^2+1}}<3 \\implies 2|m|<\\sqrt{m^2+1} \\implies 3m^2<1$$\n따라서 $-\\dfrac{\\sqrt{3}}{3}<m<0$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_팔마고_2학기_중간_고1_유사2_plans/q19-problem.plan.json"
    },
    "solutionPlan": {
      "reason": "교점 개수 5개를 바깥 원 2개+오른쪽 반원 1개+왼쪽 반원 2개로 분해해 접선 거리 부등식을 푸는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반지름을 $3$으로 키우고 직선의 정점을 $(3,0)$으로 옮겨 음의 기울기 구간 $-\\dfrac{\\sqrt{3}}{3}<m<0$에서 $5$개 교점이 생기도록 변형했다.",
    "primaryMethod": "바깥 원($2$개)과 오른쪽 반원($1$개) 외에 왼쪽 위 반원과 $2$점에서 만날 조건을 세운다.",
    "decisiveStep": "$m<0$에서 중심 $(-3,0)$과 직선 사이 거리 $<3$을 풀어 $-\\dfrac{\\sqrt{3}}{3}<m<0$을 구한다.",
    "crossConceptKeys": [
      "CC_POINT_LINE_DIST"
    ],
    "conditionKeys": [
      "COND_NEGATIVE"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "image": "assets/images/25_팔마고_2학기_중간_고1_유사2/q19-problem.svg",
    "rpmPrimaryRecordId": "H1-RPM-219",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_INTERSECTION_COUNT"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "서술형 1",
    "displayNo": "서술형 1",
    "sourceOrdinal": 20,
    "points": 4.0,
    "questionType": "서술형",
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
      "서술형",
      "유한집합 원소의 개수",
      "최댓값과 최솟값"
    ],
    "content": "[서술형1] 어느 반 학생 $35$명을 대상으로 방과후 수업 $A, B$의 신청 여부를 조사하였다. $A$를 신청한 학생이 $21$명, $B$를 신청한 학생이 $19$명이고, 두 수업 중 어느 것도 신청하지 않은 학생이 $3$명 이하일 때, $A$와 $B$를 모두 신청한 학생 수의 최댓값과 최솟값을 각각 구하고, 그 과정을 서술하시오. [4점]",
    "choices": [],
    "answer": "최솟값 $5$명, 최댓값 $8$명",
    "solution": "전체 학생 집합을 $U$, 수업 $A, B$를 신청한 학생 집합을 각각 $A, B$라 하면 $n(U)=35$, $n(A)=21$, $n(B)=19$이다.\n두 수업을 모두 신청한 학생 수를 $x=n(A\\cap B)$라 하면 $n(A\\cup B)=21+19-x=40-x$이다.\n(1) $n(A\\cup B)\\le n(U)=35$이므로 $40-x\\le 35 \\implies x\\ge 5$이다.\n(2) 어느 것도 신청하지 않은 학생 수는 $n((A\\cup B)^c)=35-(40-x)=x-5$이고, 이 값이 $3$ 이하이므로\n$$x-5\\le 3 \\implies x\\le 8$$\n(또한 $x\\le 19$를 만족한다.)\n따라서 $5\\le x\\le 8$이므로 $A$와 $B$를 모두 신청한 학생 수의 최솟값은 $5$명, 최댓값은 $8$명이다.",
    "questionPlan": {
      "reason": "여집합 상한 조건이 주어졌을 때 교집합 원소 수의 최댓값과 최솟값을 구하는 순수 집합 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "합집합 상한과 여집합 상한 부등식 연립 풀이만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "'어느 것도 신청하지 않은 학생이 3명 이하' 조건을 추가해 교집합의 최댓값이 $8$로 제한되도록 발전시켰다.",
    "primaryMethod": "$n(A\\cup B)=40-x\\le 35$에서 $x\\ge 5$를 구한다.",
    "decisiveStep": "여집합 $n((A\\cup B)^c)=x-5\\le 3$에서 $x\\le 8$을 구해 최솟값 $5$, 최댓값 $8$을 답한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-238",
    "problemTypeKey": "PT_SET_CARDINALITY",
    "templateKey": "TPL_OPERATION_CARDINALITY_COMPOSITE"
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
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-06",
    "subUnitKey": "H22-C2-06-CORE",
    "conceptClusterKey": "H22-C2-06-CORE",
    "category": "명제",
    "tags": [
      "서술형",
      "진리집합",
      "필요충분조건"
    ],
    "content": "[서술형2] 두 조건 $p, q$가 다음과 같을 때, 다음 물음에 답하시오. (단, $x$는 실수이다.) [총 5점]<br><br>$p: x^2-2x-8\\le 0$, $q: |x-1|>3$<br><br>1) 두 조건 $p, q$의 진리집합을 각각 $P, Q$라 할 때, 집합 $P, Q$를 각각 구하시오. [2점]<br>2) 명제 ‘$r$이면 $\\sim p$이다.’가 참이고 그 역도 참일 때, $r$은 $q$이기 위한 어떤 조건인지 쓰고 그 근거를 서술하시오. [3점]",
    "choices": [],
    "answer": "(1) $P=\\{x\\mid -2\\le x\\le 4\\}$, $Q=\\{x\\mid x<-2\\text{ 또는 }x>4\\}$ (2) 필요충분조건",
    "solution": "1) $x^2-2x-8=(x-4)(x+2)\\le 0$에서 $-2\\le x\\le 4$이므로 $P=\\{x\\mid -2\\le x\\le 4\\}$이다.\n$|x-1|>3$에서 $x-1<-3$ 또는 $x-1>3$, 즉 $x<-2$ 또는 $x>4$이므로 $Q=\\{x\\mid x<-2\\text{ 또는 }x>4\\}$이다.\n2) 조건 $r$의 진리집합을 $R$이라 하면 명제 '$r\\to\\sim p$'와 그 역 '$\\sim p\\to r$'이 모두 참이므로 $R=P^c$이다.\n$P^c=\\{x\\mid x<-2\\text{ 또는 }x>4\\}=Q$이므로 $R=Q$이다.\n따라서 $r$은 $q$이기 위한 필요충분조건이다.",
    "questionPlan": {
      "reason": "이차부등식과 절댓값 부등식의 진리집합을 구한 뒤 여집합과의 일치 여부로 필요충분조건을 판정하는 순수 명제 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "부등식 해집합 도출 후 R=P^c=Q 확인만으로 완결되는 순수 논리 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "진리집합 $P^c$와 $Q$가 완전히 일치하도록 부등식을 설계해 필요충분조건을 판별하게 했다.",
    "primaryMethod": "$P=\\{x\\mid -2\\le x\\le 4\\}$와 $Q=\\{x\\mid x<-2\\text{ 또는 }x>4\\}$를 구한다.",
    "decisiveStep": "$R=P^c=Q$이므로 $r$은 $q$이기 위한 필요충분조건임을 서술한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-247",
    "problemTypeKey": "PT_NEC_SUFF_RELATION",
    "templateKey": "TPL_NEC_SUFF_DIRECT_JUDGMENT"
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
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-03",
    "subUnitKey": "H22-C2-03-CIRCLE_EQUATION",
    "conceptClusterKey": "H22-C2-03-CIRCLE_EQUATION",
    "category": "원의 방정식",
    "tags": [
      "서술형",
      "직각삼각형의 외접원"
    ],
    "content": "[서술형3] 세 직선 $l: x-2y=0$, $m: 2x+y=0$, $n: x+3y-10=0$으로 둘러싸인 삼각형의 외접원의 방정식을 풀이 과정과 함께 서술하시오. [5점]",
    "choices": [],
    "answer": "$(x-1)^2+(y-3)^2=10$",
    "solution": "두 직선 $l: x-2y=0$과 $m: 2x+y=0$은 $1\\cdot 2+(-2)\\cdot 1=0$이므로 원점 $O(0, 0)$에서 수직으로 만난다.\n직선 $l$과 $n$의 교점 $A$는 $x=2y$를 $x+3y-10=0$에 대입해 $5y=10 \\implies y=2, x=4$이므로 $A(4, 2)$이다.\n직선 $m$과 $n$의 교점 $B$는 $y=-2x$를 $x+3y-10=0$에 대입해 $-5x=10 \\implies x=-2, y=4$이므로 $B(-2, 4)$이다.\n$\\triangle OAB$는 $\\angle AOB=90^\\circ$인 직각삼각형이므로 외접원은 선분 $AB$를 지름으로 하는 원이다.\n따라서 외접원의 중심은 선분 $AB$의 중점 $\\left(\\dfrac{4+(-2)}{2},\\ \\dfrac{2+4}{2}\\right)=(1, 3)$이고,\n반지름의 길이는 $\\sqrt{(4-1)^2+(2-3)^2}=\\sqrt{10}$이므로 구하는 외접원의 방정식은 $(x-1)^2+(y-3)^2=10$이다.",
    "questionPlan": {
      "reason": "수직인 두 직선과 세 번째 직선이 이루는 직각삼각형의 외접원 방정식을 구하는 순수 원 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "두 직선의 수직 확인 후 빗변 양 끝점 A, B의 중점과 반지름 계산만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 직선을 $x-2y=0, 2x+y=0, x+3y-10=0$으로 새로 구성해 직각삼각형 빗변 지름 성질을 서술하게 했다.",
    "primaryMethod": "$l\\perp m$을 확인하고 교점 $A(4,2), B(-2,4)$를 구한다.",
    "decisiveStep": "$AB$를 지름으로 하는 원의 중심 $(1,3)$과 반지름 $\\sqrt{10}$으로 $(x-1)^2+(y-3)^2=10$을 구한다.",
    "crossConceptKeys": [
      "CC_PERPENDICULAR_LINES",
      "CC_MIDPOINT"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-217",
    "problemTypeKey": "PT_CIRCLE_EQUATION",
    "templateKey": "TM_CIRCLE_CENTER_RADIUS"
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "서술형 4",
    "displayNo": "서술형 4",
    "sourceOrdinal": 23,
    "points": 6.0,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-02",
    "subUnitKey": "H22-C2-02-RELATION",
    "conceptClusterKey": "H22-C2-02-RELATION",
    "category": "직선의 방정식",
    "tags": [
      "서술형",
      "점과 직선 사이의 거리",
      "사각형의 넓이"
    ],
    "content": "[서술형4] 좌표평면 위의 서로 다른 네 점 $P_1, P_2, P_3, P_4$에 대하여 각 점 $P_n$ ($n=1, 2, 3, 4$)에서 두 직선 $y=0$, $y=\\dfrac{12}{5}x$까지의 거리가 모두 $3$일 때, 네 점 $P_1, P_2, P_3, P_4$를 꼭짓점으로 하는 사각형의 넓이를 구하고, 그 과정을 서술하시오. [6점]",
    "choices": [],
    "answer": "$39$",
    "solution": "점 $P_n$의 좌표를 $(x, y)$라 하면 직선 $y=0$($x$축)까지의 거리가 $3$이므로 $|y|=3$, 즉 $y=3$ 또는 $y=-3$이다.\n또 직선 $12x-5y=0$까지의 거리가 $3$이므로\n$$\\dfrac{|12x-5y|}{\\sqrt{12^2+(-5)^2}}=3 \\implies |12x-5y|=39$$\n(1) $y=3$일 때: $|12x-15|=39$에서 $12x=54$ 또는 $12x=-24$이므로 $x=\\dfrac{9}{2}$ 또는 $x=-2$이다.\n즉 두 점 $(-2, 3)$, $\\left(\\dfrac{9}{2}, 3\\right)$이 얻어지고 두 점 사이의 거리는 $\\dfrac{9}{2}-(-2)=\\dfrac{13}{2}$이다.\n(2) $y=-3$일 때: $|12x+15|=39$에서 $12x=24$ 또는 $12x=-54$이므로 $x=2$ 또는 $x=-\\dfrac{9}{2}$이다.\n즉 두 점 $\\left(-\\dfrac{9}{2}, -3\\right)$, $(2, -3)$이 얻어지고 두 점 사이의 거리는 $2-\\left(-\\dfrac{9}{2}\\right)=\\dfrac{13}{2}$이다.\n따라서 네 점이 이루는 사각형은 밑변의 길이가 $\\dfrac{13}{2}$이고 높이가 $3-(-3)=6$인 평행사변형이므로 구하는 넓이는\n$$\\dfrac{13}{2}\\times 6=39$$",
    "questionPlan": {
      "reason": "두 직선으로부터의 거리가 모두 일정한 네 점이 이루는 평행사변형의 넓이를 구하는 순수 직선 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "두 거리 조건 방정식으로 네 점의 좌표를 구한 뒤 평행사변형 넓이 계산만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기준 직선을 $y=0$과 $y=\\dfrac{12}{5}x$로, 거리를 $3$으로 바꾸어 평행사변형 넓이가 정수 $39$가 되도록 설계했다.",
    "primaryMethod": "$|y|=3$과 $|12x-5y|=39$를 연립해 $y=\\pm 3$ 위의 네 점 좌표를 구한다.",
    "decisiveStep": "밑변 $\\dfrac{13}{2}$, 높이 $6$인 평행사변형의 넓이 $39$를 계산한다.",
    "crossConceptKeys": [
      "CC_POLYGON_AREA"
    ],
    "conditionKeys": [
      "COND_NATURAL"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-216",
    "problemTypeKey": "PT_POINT_LINE_DISTANCE",
    "templateKey": "TPL_DISTANCE_AREA_APPLICATION"
  }
];
