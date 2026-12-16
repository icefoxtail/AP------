window.examTitle = "26_매산고_2학기_중간_고1_유사5";
window.examDisplayTitle = "2026 매산고 2학기 중간고사 고1 수학 유사5";
window.examMeta = {
  "stem": "26_매산고_2학기_중간_고1_유사5",
  "sourceArchiveFile": "original/high/h1/2mid/26_매산고_2학기_중간_고1_기출.js",
  "examFolder": "2mid",
  "grade": "고1",
  "curriculum": "2022",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 5,
  "questionCount": 21,
  "totalScore": 100.0,
  "ans_seq": [
    5,
    2,
    1,
    3,
    3,
    4,
    5,
    1,
    2,
    2,
    4,
    5,
    1,
    3,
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
    "standardUnitKey": "H22-C2-05",
    "subUnitKey": "H22-C2-05-CORE",
    "conceptClusterKey": "H22-C2-05-CORE",
    "category": "집합",
    "tags": [
      "집합의 뜻",
      "조건 판별"
    ],
    "content": "&lt;보기&gt;에서 집합인 것의 개수는? [3.6점]<br>&lt;보기&gt;<br>ㄱ. 절댓값이 $3$ 이하인 정수의 모임<br>ㄴ. $10$보다 작은 짝수인 자연수의 모임<br>ㄷ. $x^2-9=0$인 실수의 모임<br>ㄹ. 착한 학생들의 모임<br>ㅁ. $20$의 양의 배수의 모임",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "⑤",
    "solution": "대상을 분명하게 정할 수 있는 모임이 집합이다.\nㄱ. $\\{-3,-2,-1,0,1,2,3\\}$으로 분명하므로 집합이다.\nㄴ. $\\{2,4,6,8\\}$로 분명하므로 집합이다.\nㄷ. $\\{-3,3\\}$으로 분명하므로 집합이다.\nㄹ. '착한'의 기준이 명확하지 않으므로 집합이 아니다.\nㅁ. $\\{20,40,60,\\cdots\\}$으로 분명하므로 집합이다.\n따라서 집합인 것은 ㄱ, ㄴ, ㄷ, ㅁ의 $4$개이다.",
    "questionPlan": {
      "reason": "제시된 다섯 가지 모임 중 집합의 정의를 만족하는 것의 개수를 판별하는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "각 모임의 기준 명확성 판별만으로 완결되는 순수 논리 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "보기를 5개로 늘리고 절댓값·이차방정식·배수 조건을 섞어 집합 판별을 하게 했다.",
    "primaryMethod": "각 모임에 속하는 대상을 분명히 정할 수 있는지 판별한다.",
    "decisiveStep": "ㄹ만 기준이 불명확하므로 집합인 것은 ㄱ, ㄴ, ㄷ, ㅁ의 $4$개이다.",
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
      "집합의 연산",
      "대칭차집합",
      "원소의 합"
    ],
    "content": "두 집합 $A=\\{1,3,5,7,9\\}$, $B=\\{3,6,9,12\\}$에 대하여 집합 $(A\\cup B)-(A\\cap B)$의 모든 원소의 합은? [3.7점]",
    "choices": [
      "$29$",
      "$31$",
      "$33$",
      "$35$",
      "$37$"
    ],
    "answer": "②",
    "solution": "두 집합 $A, B$에 대하여\n$$A\\cup B=\\{1,3,5,6,7,9,12\\}, \\quad A\\cap B=\\{3,9\\}$$\n따라서 $(A\\cup B)-(A\\cap B)=\\{1,5,6,7,12\\}$이므로 모든 원소의 합은\n$$1+5+6+7+12=31$$",
    "questionPlan": {
      "reason": "두 유한집합의 합집합에서 교집합을 뺀 집합의 원소 합을 구하는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "합집합과 교집합을 구한 뒤 차집합 원소를 더하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 합집합 원소 합에서 합집합과 교집합의 차집합 $(A\\cup B)-(A\\cap B)$의 원소 합으로 발전시켰다.",
    "primaryMethod": "$A\\cup B$와 $A\\cap B$를 각각 구한 뒤 차집합 $\\{1,5,6,7,12\\}$를 구한다.",
    "decisiveStep": "원소 $1,5,6,7,12$를 모두 더해 $31$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-242",
    "problemTypeKey": "PT_SET_OPERATION_LAW",
    "templateKey": "TPL_OPERATION_LAW_JUDGMENT"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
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
      "두 직선의 수직",
      "이차방정식"
    ],
    "content": "두 직선 $kx-2y+1=0$, $(k+1)x+3y-4=0$이 서로 수직일 때, 상수 $k$의 값은? (단, $k>0$) [3.8점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "①",
    "solution": "두 직선 $kx-2y+1=0$, $(k+1)x+3y-4=0$이 서로 수직이므로\n$$k(k+1)+(-2)\\cdot 3=0 \\implies k^2+k-6=0$$\n$$(k+3)(k-2)=0$$\n$k>0$이므로 $k=2$이다.",
    "questionPlan": {
      "reason": "미지수 $k$가 두 직선에 모두 포함된 수직 조건에서 양수 $k$를 구하는 순수 직선 방정식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "수직 조건식 $AA'+BB'=0$의 이차방정식 풀이만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차방정식이던 수직 조건을 이차방정식 $(k+3)(k-2)=0$에서 양수 근을 고르는 구조로 확장했다.",
    "primaryMethod": "수직 조건 $k(k+1)+(-2)\\cdot 3=0$을 세운다.",
    "decisiveStep": "이차방정식 $(k+3)(k-2)=0$에서 $k>0$인 근 $k=2$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-213",
    "problemTypeKey": "PT_LINE_RELATION",
    "templateKey": "TPL_RELATION_PERPENDICULAR_PARAMETER"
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
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-04",
    "subUnitKey": "H22-C2-04-CORE",
    "conceptClusterKey": "H22-C2-04-CORE",
    "category": "도형의 이동",
    "tags": [
      "평행이동",
      "대칭이동",
      "좌표 역산"
    ],
    "content": "좌표평면 위의 점 $(a,2)$를 $x$축의 방향으로 $-3$만큼, $y$축의 방향으로 $b$만큼 평행이동한 후 원점에 대하여 대칭이동한 점의 좌표가 $(-1,-5)$일 때, 상수 $a, b$에 대하여 $a+b$의 값은? [3.9점]",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "③",
    "solution": "점 $(a,2)$를 $x$축의 방향으로 $-3$만큼, $y$축의 방향으로 $b$만큼 평행이동한 점은 $(a-3, 2+b)$이다.\n이를 원점에 대하여 대칭이동한 점은 $(-a+3, -2-b)$이므로\n$$-a+3=-1 \\implies a=4, \\quad -2-b=-5 \\implies b=3$$\n따라서 $a+b=4+3=7$이다.",
    "questionPlan": {
      "reason": "점의 평행이동과 원점 대칭이동 합성의 결과 좌표로부터 미지수를 구하는 순수 도형의 이동 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "평행이동과 원점 대칭이동 좌표를 차례로 구해 비교하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단일 평행이동에 원점 대칭이동을 합성해 변환 후 부호 처리를 확인하게 했다.",
    "primaryMethod": "평행이동과 원점 대칭이동을 차례로 적용한 좌표 $(-a+3,-2-b)$를 구한다.",
    "decisiveStep": "$(-1,-5)$와 비교해 $a=4, b=3$을 구하고 $a+b=7$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-229",
    "problemTypeKey": "PT_MOVE_COMPOSITE",
    "templateKey": null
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
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-03",
    "subUnitKey": "H22-C2-03-CIRCLE_EQUATION",
    "conceptClusterKey": "H22-C2-03-CIRCLE_EQUATION",
    "category": "원의 방정식",
    "tags": [
      "원의 방정식",
      "원의 넓이",
      "반지름"
    ],
    "content": "서로 다른 두 원 $C_1: x^2+y^2-6x+4y-3=0$, $C_2: (x+1)^2+(y-2)^2=r^2$ ($r>0$)의 넓이의 합이 $25\\pi$일 때, 원 $C_2$의 반지름의 길이 $r$은? [4.1점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "③",
    "solution": "원 $C_1$의 방정식을 표준형으로 변형하면\n$$(x-3)^2+(y+2)^2=9+4+3=16$$\n이므로 원 $C_1$의 반지름의 길이는 $4$이고 넓이는 $16\\pi$이다.\n두 원 $C_1, C_2$의 넓이의 합이 $25\\pi$이므로 $16\\pi+\\pi r^2=25\\pi$에서 $r^2=9$이다.\n$r>0$이므로 $r=3$이다.",
    "questionPlan": {
      "reason": "두 원의 넓이의 합 조건을 이용해 한 원의 반지름을 구하는 순수 원의 방정식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "일반형 원의 표준형 변형과 원 넓이 등식 풀이만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반지름의 합 조건을 원의 넓이의 합 $25\\pi$ 조건으로 전환했다.",
    "primaryMethod": "$C_1$을 표준형 $(x-3)^2+(y+2)^2=16$으로 변형해 넓이 $16\\pi$를 구한다.",
    "decisiveStep": "$16\\pi+\\pi r^2=25\\pi$에서 $r=3$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-217",
    "problemTypeKey": "PT_CIRCLE_EQUATION",
    "templateKey": "TM_CIRCLE_CENTER_RADIUS"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 4.1,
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
      "직선 위의 점"
    ],
    "content": "좌표평면 위의 세 점 $A(-2,3)$, $B(4,-1)$, $C(4,k)$를 꼭짓점으로 하는 삼각형 $ABC$의 무게중심 $G$가 직선 $y=2x-3$ 위에 있을 때, 상수 $k$의 값은? [4.1점]",
    "choices": [
      "$-2$",
      "$-1$",
      "$0$",
      "$1$",
      "$2$"
    ],
    "answer": "④",
    "solution": "삼각형 $ABC$의 무게중심 $G$의 좌표는\n$$G\\left(\\dfrac{-2+4+4}{3}, \\dfrac{3+(-1)+k}{3}\\right)=\\left(2, \\dfrac{2+k}{3}\\right)$$\n점 $G$가 직선 $y=2x-3$ 위에 있으므로 $\\dfrac{2+k}{3}=2\\cdot 2-3=1$이다.\n따라서 $2+k=3$에서 $k=1$이다.",
    "questionPlan": {
      "reason": "삼각형의 무게중심이 주어진 직선 위에 있을 조건으로 꼭짓점 미지수를 구하는 순수 좌표 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "무게중심 좌표를 직선 방정식에 대입해 푸는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "무게중심이 놓인 위치를 $x$축에서 일반 직선 $y=2x-3$ 위로 확장했다.",
    "primaryMethod": "무게중심 $G\\left(2,\\dfrac{2+k}{3}\\right)$를 구한다.",
    "decisiveStep": "직선 $y=2x-3$에 대입해 $k=1$을 구한다.",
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
    "points": 4.3,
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
      "원이 되지 않을 조건",
      "표준형"
    ],
    "content": "방정식 $x^2+y^2-8x+6y+k-2=0$이 나타내는 도형이 원이 되지 않도록 하는 정수 $k$의 최솟값은? [4.3점]",
    "choices": [
      "$23$",
      "$24$",
      "$25$",
      "$26$",
      "$27$"
    ],
    "answer": "⑤",
    "solution": "주어진 방정식을 표준형으로 변형하면\n$$(x-4)^2+(y+3)^2=16+9-k+2=27-k$$\n이 방정식이 나타내는 도형이 원이 되지 않으려면 우변이 $0$ 이하이어야 하므로\n$$27-k\\le 0 \\implies k\\ge 27$$\n따라서 정수 $k$의 최솟값은 $27$이다.",
    "questionPlan": {
      "reason": "일반형 이차방정식이 원을 나타내지 않을 조건을 만족하는 정수 최솟값을 구하는 순수 원의 방정식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "표준형 변형 후 우변 $\\le 0$ 조건 풀이만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원이 될 조건에서 원이 되지 않을 조건($27-k\\le 0$)의 정수 최솟값으로 목표를 전환했다.",
    "primaryMethod": "방정식을 $(x-4)^2+(y+3)^2=27-k$로 변형한다.",
    "decisiveStep": "원이 되지 않을 조건 $27-k\\le 0$에서 최솟값 $27$을 구한다.",
    "crossConceptKeys": [],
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
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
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
    "category": "이차방정식과 이차함수",
    "tags": [
      "이차함수의 접선",
      "수직인 직선"
    ],
    "content": "이차함수 $y=x^2+2x-3$의 그래프 위의 점 $(1,0)$에서의 접선 $l$에 수직이고 점 $(4,1)$을 지나는 직선의 방정식이 $x+ay+b=0$일 때, 상수 $a, b$에 대하여 $a+b$의 값은? [4.4점]",
    "choices": [
      "$-4$",
      "$-3$",
      "$-2$",
      "$-1$",
      "$0$"
    ],
    "answer": "①",
    "solution": "점 $(1,0)$을 지나는 접선 $l$의 기울기를 $m$이라 하면 방정식은 $y=m(x-1)$이다.\n포물선 $y=x^2+2x-3$과 접하므로 $x^2+2x-3=mx-m$, 즉 $x^2+(2-m)x+m-3=0$의 판별식 $D=0$이어야 한다.\n$$D=(2-m)^2-4(m-3)=m^2-8m+16=(m-4)^2=0 \\implies m=4$$\n접선 $l$의 기울기가 $4$이므로 이에 수직인 직선의 기울기는 $-\\dfrac{1}{4}$이다.\n점 $(4,1)$을 지나고 기울기가 $-\\dfrac{1}{4}$인 직선의 방정식은\n$$y-1=-\\dfrac{1}{4}(x-4) \\implies 4y-4=-x+4 \\implies x+4y-8=0$$\n따라서 $a=4$, $b=-8$이므로 $a+b=4+(-8)=-4$이다.",
    "questionPlan": {
      "reason": "포물선 위의 점에서의 접선에 수직이고 정점을 지나는 직선의 계수 합을 구하는 순수 이차함수·직선 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "판별식 $D=0$으로 접선 기울기를 구한 뒤 수직 직선식을 세우는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "접선과 평행한 직선에서 접선에 수직인 직선으로 바꾸고 판별식 계산을 거치게 했다.",
    "primaryMethod": "판별식 $D=0$으로 점 $(1,0)$에서의 접선 $l$의 기울기 $4$를 구한다.",
    "decisiveStep": "수직 기울기 $-\\dfrac{1}{4}$과 점 $(4,1)$로 직선 $x+4y-8=0$을 구해 $a+b=-4$를 계산한다.",
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_PERPENDICULAR_LINES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-213",
    "problemTypeKey": "PT_LINE_RELATION",
    "templateKey": "TPL_RELATION_PERPENDICULAR_PARAMETER"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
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
      "원의 평행이동",
      "원과 직선의 접선"
    ],
    "content": "평행이동 $(x,y)\\to(x+k, y+1)$에 의하여 원 $x^2+y^2-4x+2y-20=0$이 옮겨지는 원이 직선 $3x+4y-7=0$과 접할 때, 모든 상수 $k$의 값의 합은? [4.5점]",
    "choices": [
      "$\\dfrac{1}{3}$",
      "$\\dfrac{2}{3}$",
      "$1$",
      "$\\dfrac{4}{3}$",
      "$\\dfrac{5}{3}$"
    ],
    "answer": "②",
    "solution": "원 $x^2+y^2-4x+2y-20=0$을 표준형으로 변형하면 $(x-2)^2+(y+1)^2=25$이므로 중심은 $(2,-1)$, 반지름의 길이는 $5$이다.\n평행이동 $(x,y)\\to(x+k,y+1)$에 의하여 옮겨진 원의 중심은 $(2+k, 0)$이고 반지름의 길이는 $5$이다.\n이 원이 직선 $3x+4y-7=0$과 접하므로 중심 $(2+k,0)$에서 직선까지의 거리가 $5$와 같다.\n$$\\dfrac{|3(2+k)+4\\cdot 0-7|}{\\sqrt{3^2+4^2}}=5 \\implies |3k-1|=25$$\n따라서 $3k-1=25$ 또는 $3k-1=-25$이므로 $k=\\dfrac{26}{3}$ 또는 $k=-8$이다.\n그러므로 모든 상수 $k$의 값의 합은 $\\dfrac{26}{3}+(-8)=\\dfrac{2}{3}$이다.",
    "questionPlan": {
      "reason": "평행이동된 원이 주어진 직선에 접할 때 가능한 모든 이동량 $k$의 합을 구하는 순수 도형의 이동 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "평행이동된 원의 중심과 직선 사이 거리 등식 풀이로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원 중심과 직선 계수를 새로 설정해 분수·정수 근의 합 $\\dfrac{2}{3}$를 구하게 했다.",
    "primaryMethod": "옮겨진 원의 중심 $(2+k,0)$과 반지름 $5$를 구한다.",
    "decisiveStep": "직선 $3x+4y-7=0$과의 거리 $5$에서 $|3k-1|=25$를 풀어 합 $\\dfrac{2}{3}$를 계산한다.",
    "crossConceptKeys": [
      "CC_POINT_LINE_DISTANCE"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-226",
    "problemTypeKey": "PT_MOVE_CIRCLE_TRANSLATION",
    "templateKey": "TT_CIRCLE_TRANSLATION_CENTER"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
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
      "각의 이등분선",
      "점과 직선 사이의 거리"
    ],
    "content": "두 직선 $y=0$, $y=\\dfrac{12}{5}x$가 이루는 각 중 예각을 이등분하는 직선의 방정식을 $y=mx$라 할 때, 상수 $m$의 값은? [4.6점]",
    "choices": [
      "$\\dfrac{1}{2}$",
      "$\\dfrac{2}{3}$",
      "$\\dfrac{3}{4}$",
      "$\\dfrac{5}{6}$",
      "$\\dfrac{3}{2}$"
    ],
    "answer": "②",
    "solution": "두 직선 $y=0$과 $12x-5y=0$이 이루는 각의 이등분선 위의 점을 $(x,y)$라 하면 두 직선까지의 거리가 같으므로\n$$|y|=\\dfrac{|12x-5y|}{\\sqrt{12^2+(-5)^2}}=\\dfrac{|12x-5y|}{13}$$\n따라서 $13y=12x-5y$ 또는 $13y=-(12x-5y)$이다.\n즉 $y=\\dfrac{2}{3}x$ 또는 $y=-\\dfrac{3}{2}x$이다.\n두 직선 $y=0$과 $y=\\dfrac{12}{5}x$가 이루는 예각은 제$1$사분면과 제$3$사분면을 지나므로 기울기가 양수인 직선이 예각을 이등분한다.\n따라서 $m=\\dfrac{2}{3}$이다.",
    "questionPlan": {
      "reason": "원점을 지나는 두 직선이 이루는 예각의 이등분선 기울기를 구하는 순수 직선 방정식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "두 직선까지의 거리 등식과 기울기 부호 판별만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기울기를 $\\dfrac{12}{5}$(5:12:13)로 바꾸어 예각 이등분선 기울기 $\\dfrac{2}{3}$을 구하게 했다.",
    "primaryMethod": "거리 등식 $|y|=\\dfrac{|12x-5y|}{13}$에서 두 각의 이등분선 $y=\\dfrac{2}{3}x$, $y=-\\dfrac{3}{2}x$를 구한다.",
    "decisiveStep": "예각 영역이 제$1,3$사분면이므로 기울기가 양수인 $m=\\dfrac{2}{3}$을 선택한다.",
    "crossConceptKeys": [
      "CC_POINT_LINE_DISTANCE"
    ],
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
      "점과 직선 사이의 거리",
      "선분과 직선의 교점",
      "비례식"
    ],
    "content": "좌표평면 위의 두 점 $A(-2,1)$, $B(3,a)$에 대하여 선분 $AB$와 점 $P$에서 만나는 직선 $l: x-2y+7=0$이 있다. 두 점 $A, B$에서 직선 $l$에 내린 두 수선의 발을 각각 $A', B'$이라 할 때, $\\overline{AA'}:\\overline{BB'}=1:2$를 만족시키는 양수 $a$의 값은? [4.7점]",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "④",
    "solution": "직선 $l: x-2y+7=0$이 선분 $AB$와 만나므로 두 점 $A, B$는 직선 $l$을 경계로 서로 반대쪽에 있다.\n$f(x,y)=x-2y+7$이라 하면 $f(-2,1)=-2-2+7=3>0$이므로 $f(3,a)=3-2a+7=10-2a<0$이어야 한다. 즉 $a>5$이다.\n두 점 $A, B$에서 직선 $l$까지의 거리의 비가 $\\overline{AA'}:\\overline{BB'}=1:2$이므로\n$$\\dfrac{|3|}{\\sqrt{5}}:\\dfrac{|10-2a|}{\\sqrt{5}}=1:2 \\implies 3:(2a-10)=1:2$$\n따라서 $2a-10=6 \\implies a=8$이다.",
    "questionPlan": {
      "reason": "직선과 선분이 만날 조건(반대쪽 부호 판별)과 수선의 발 거리 비 조건으로 미지수를 구하는 순수 직선 방정식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "부호 판별 후 점-직선 거리 비례식 풀이만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선과 두 점을 새로 설정해 반대쪽 영역 부호 판별($10-2a<0$)을 거쳐 $a=8$을 구하게 했다.",
    "primaryMethod": "선분 $AB$가 직선 $l$과 만나므로 $f(-2,1)>0$에 대해 $f(3,a)<0$임을 파악한다.",
    "decisiveStep": "거리 비 $3:(2a-10)=1:2$에서 $a=8$을 구한다.",
    "crossConceptKeys": [
      "CC_POINT_LINE_DISTANCE"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-215",
    "problemTypeKey": "PT_POINT_LINE_DISTANCE",
    "templateKey": "TPL_POINT_LINE_DISTANCE_DIRECT"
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
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-03",
    "subUnitKey": "H22-C2-03-INTERSECTION",
    "conceptClusterKey": "H22-C2-03-INTERSECTION",
    "category": "도형의 이동",
    "tags": [
      "대칭이동",
      "최단 거리",
      "원과 점"
    ],
    "content": "그림과 같이 좌표평면 위에 원 $C:(x-8)^2+(y+3)^2=9$와 점 $A(2,-4)$가 있다. 원 $C$ 위의 점 $P$와 직선 $y=x$ 위의 점 $Q$에 대하여 $\\overline{AQ}+\\overline{QP}$의 최솟값은? [4.7점]",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "⑤",
    "solution": "점 $A(2,-4)$를 직선 $y=x$에 대하여 대칭이동한 점을 $A'(-4,2)$라 하자.\n원 $C$의 중심을 $O'(8,-3)$이라 하면 반지름의 길이는 $3$이고, $\\overline{AQ}=\\overline{A'Q}$이므로\n$$\\overline{AQ}+\\overline{QP}=\\overline{A'Q}+\\overline{QP}\\ge\\overline{A'O'}-3$$\n두 점 $A'(-4,2)$, $O'(8,-3)$은 직선 $y=x$에 대하여 서로 반대쪽에 있으므로 선분 $A'O'$이 직선 $y=x$와 만나며, 두 점 사이의 거리는\n$$\\overline{A'O'}=\\sqrt{(8-(-4))^2+(-3-2)^2}=\\sqrt{144+25}=13$$\n따라서 $\\overline{AQ}+\\overline{QP}$의 최솟값은 $13-3=10$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "26_매산고_2학기_중간_고1_유사5_plans/q12-problem.plan.json"
    },
    "solutionPlan": {
      "reason": "대칭점 $A'(-4,2)$와 원 중심 $O'(8,-3)$ 사이 거리에서 반지름 $3$을 빼는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "5:12:13 피타고라스 수 조합으로 점 $A$와 원 $C$를 새로 설계해 정수 최솟값 $10$을 구하게 했다.",
    "primaryMethod": "점 $A(2,-4)$를 $y=x$에 대칭이동한 $A'(-4,2)$와 중심 $O'(8,-3)$ 사이 거리 $13$을 구한다.",
    "decisiveStep": "반지름 $3$을 뺀 최솟값 $13-3=10$을 계산한다.",
    "crossConceptKeys": [
      "CC_DISTANCE_BETWEEN_POINTS"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "image": "assets/images/26_매산고_2학기_중간_고1_유사5/q12-problem.svg",
    "rpmPrimaryRecordId": "H1-RPM-219",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_INTERSECTION_COUNT"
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
    "standardUnitKey": "H22-C2-05",
    "subUnitKey": "H22-C2-05-CORE",
    "conceptClusterKey": "H22-C2-05-CORE",
    "category": "집합",
    "tags": [
      "대칭차집합",
      "집합의 연산 법칙"
    ],
    "content": "전체집합 $U$의 임의의 두 부분집합 $A, B$에 대하여 $A*B=(A\\cup B)-(A\\cap B)$라 할 때, &lt;보기&gt;에서 옳은 것만을 있는 대로 고른 것은? [4.8점]<br>&lt;보기&gt;<br>ㄱ. $A*B=\\varnothing$이면 $A=B$이다.<br>ㄴ. $A*\\varnothing=A^C$이다.<br>ㄷ. $(A*B)*B=A$이다.",
    "choices": [
      "ㄱ, ㄷ",
      "ㄱ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "①",
    "solution": "ㄱ. $(A\\cup B)-(A\\cap B)=\\varnothing$이면 $A\\cup B\\subset A\\cap B$이므로 $A\\cup B=A\\cap B$, 즉 $A=B$이다. (참)\nㄴ. $A*\\varnothing=(A\\cup\\varnothing)-(A\\cap\\varnothing)=A-\\varnothing=A$이므로 $A^C$와 같지 않다. (거짓)\nㄷ. $(A*B)*B=((A-B)\\cup(B-A))*B$에서 $((A-B)\\cup(B-A))\\cup B=A\\cup B$이고 $((A-B)\\cup(B-A))\\cap B=B-A$이므로 차집합은 $(A\\cup B)-(B-A)=A$이다. (참)\n따라서 옳은 것은 ㄱ, ㄷ이다.",
    "questionPlan": {
      "reason": "새로 정의된 대칭차집합 연산 $*$에 대한 성질을 <보기>에서 판별하는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "집합 연산과 포함 관계 정리에 의한 진위 판별만으로 완결되는 순수 논리 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "집합 연산 정의를 대칭차집합 $A*B$로 바꾸고 항등원·결합 성질을 <보기>로 검증하게 했다.",
    "primaryMethod": "$A*B=(A-B)\\cup(B-A)$임을 이용해 ㄱ, ㄴ, ㄷ을 차례로 판별한다.",
    "decisiveStep": "ㄱ과 ㄷ이 참이고 ㄴ은 $A*\\varnothing=A$이므로 거짓임을 확인한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-242",
    "problemTypeKey": "PT_SET_OPERATION_LAW",
    "templateKey": "TPL_OPERATION_LAW_JUDGMENT"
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
    "variationType": "ADVANCED",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-03",
    "subUnitKey": "H22-C2-03-INTERSECTION",
    "conceptClusterKey": "H22-C2-03-INTERSECTION",
    "category": "원의 방정식",
    "tags": [
      "집합과 원",
      "원과 직선의 접선"
    ],
    "content": "두 집합 $A=\\left\\{\\left(x,\\dfrac{4}{3}x-1\\right)\\ \\middle|\\ x\\text{는 실수}\\right\\}$, $B=\\{(x,y)\\mid (x-a)^2+(y+a)^2=a^2\\}$에 대하여 $n(A\\cap B)=1$이 되도록 하는 모든 실수 $a$의 값의 합은? [4.9점]",
    "choices": [
      "$\\dfrac{5}{4}$",
      "$\\dfrac{3}{2}$",
      "$\\dfrac{7}{4}$",
      "$2$",
      "$\\dfrac{9}{4}$"
    ],
    "answer": "③",
    "solution": "$a=0$이면 $B=\\{(0,0)\\}$이고 $(0,0)\\notin A$이므로 제외한다. 집합 $A$는 직선 $4x-3y-3=0$ 위의 점들의 집합이고, 집합 $B$는 중심이 $(a,-a)$이고 반지름의 길이가 $|a|$ ($a\\ne 0$)인 원 위의 점들의 집합이다.\n$n(A\\cap B)=1$이려면 직선 $4x-3y-3=0$이 이 원에 접해야 하므로 중심 $(a,-a)$에서 직선까지의 거리가 $|a|$와 같다.\n$$\\dfrac{|4a-3(-a)-3|}{\\sqrt{4^2+(-3)^2}}=|a| \\implies |7a-3|=5|a|$$\n① $7a-3=5a$일 때: $2a=3 \\implies a=\\dfrac{3}{2}$\n② $7a-3=-5a$일 때: $12a=3 \\implies a=\\dfrac{1}{4}$\n따라서 모든 실수 $a$의 값의 합은 $\\dfrac{3}{2}+\\dfrac{1}{4}=\\dfrac{7}{4}$이다.",
    "questionPlan": {
      "reason": "직선과 원의 점집합 교집합 원소 개수가 $1$일 조건으로 접선 방정식을 푸는 순수 집합·원의 방정식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "접선 조건 $|7a-3|=5|a|$의 두 일차방정식 풀이로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선 기울기와 원 중심 부호를 바꾸어 새로운 두 접원 $a=\\dfrac{3}{2}, \\dfrac{1}{4}$의 합을 구하게 했다.",
    "primaryMethod": "$n(A\\cap B)=1$이 원과 직선 $4x-3y-3=0$이 접할 조건임을 파악한다.",
    "decisiveStep": "$|7a-3|=5|a|$에서 $a=\\dfrac{3}{2}, \\dfrac{1}{4}$을 구해 합 $\\dfrac{7}{4}$을 계산한다.",
    "crossConceptKeys": [
      "CC_POINT_LINE_DISTANCE"
    ],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-219",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_INTERSECTION_COUNT"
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
    "variationType": "ADVANCED",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-03",
    "subUnitKey": "H22-C2-03-INTERSECTION",
    "conceptClusterKey": "H22-C2-03-INTERSECTION",
    "category": "원의 방정식",
    "tags": [
      "원과 직선의 교점",
      "수선의 발",
      "피타고라스 정리"
    ],
    "content": "그림과 같이 좌표평면 위에 원 $C:(x-3)^2+(y-3)^2=9$와 직선 $y=mx$ ($0<m<1$)가 있다. 원 $C$의 중심을 $A$, 점 $A$에서 직선 $y=mx$에 내린 수선의 발을 $H$, 직선 $y=mx$가 원 $C$와 만나는 두 점 중 원점 $O$에 가까운 점을 $B$라 할 때, $\\overline{OH}:\\overline{BH}=3:2$이다. 상수 $m$의 값은? [4.9점]",
    "choices": [
      "$\\dfrac{1}{5}$",
      "$\\dfrac{1}{4}$",
      "$\\dfrac{1}{3}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{2}{3}$"
    ],
    "answer": "④",
    "solution": "원 $C$의 중심은 $A(3,3)$이고 반지름의 길이는 $3$이다. 또 $\\overline{OA}=\\sqrt{3^2+3^2}=3\\sqrt{2}$이다.\n점 $A$에서 직선 $y=mx$까지의 거리를 $h=\\overline{AH}$라 하면 두 직각삼각형 $OAH$, $ABH$에서 피타고라스 정리에 의하여\n$$\\overline{OH}^2=\\overline{OA}^2-h^2=18-h^2, \\quad \\overline{BH}^2=\\overline{AB}^2-h^2=9-h^2$$\n$\\overline{OH}:\\overline{BH}=3:2$이므로 $\\overline{OH}^2:\\overline{BH}^2=9:4$이다.\n$$4(18-h^2)=9(9-h^2) \\implies 72-4h^2=81-9h^2 \\implies 5h^2=9 \\implies h=\\dfrac{3}{\\sqrt{5}}$$\n한편 중심 $A(3,3)$에서 직선 $mx-y=0$까지의 거리가 $\\dfrac{3}{\\sqrt{5}}$이므로\n$$\\dfrac{|3m-3|}{\\sqrt{m^2+1}}=\\dfrac{3}{\\sqrt{5}} \\implies \\dfrac{(m-1)^2}{m^2+1}=\\dfrac{1}{5}$$\n$$5m^2-10m+5=m^2+1 \\implies 4m^2-10m+4=0 \\implies (2m-1)(m-2)=0$$\n$0<m<1$이므로 $m=\\dfrac{1}{2}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "26_매산고_2학기_중간_고1_유사5_plans/q15-problem.plan.json"
    },
    "solutionPlan": {
      "reason": "두 직각삼각형 피타고라스 정리로 수선 거리 $h$를 구한 뒤 점-직선 거리 공식으로 $m$을 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반지름을 $3$, 길이 비를 $3:2$로 새로 설계해 유리수 기울기 $m=\\dfrac{1}{2}$을 구하게 했다.",
    "primaryMethod": "$\\overline{OH}^2=18-h^2$, $\\overline{BH}^2=9-h^2$의 비 $9:4$에서 $h=\\dfrac{3}{\\sqrt{5}}$를 구한다.",
    "decisiveStep": "점 $A(3,3)$과 직선 $mx-y=0$ 사이 거리 식에서 $2m^2-5m+2=0$, $m=\\dfrac{1}{2}$을 구한다.",
    "crossConceptKeys": [
      "CC_PYTHAGOREAN",
      "CC_POINT_LINE_DISTANCE"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "image": "assets/images/26_매산고_2학기_중간_고1_유사5/q15-problem.svg",
    "rpmPrimaryRecordId": "H1-RPM-220",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_CHORD_LENGTH"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "단답형 1",
    "displayNo": "단답형 1",
    "sourceOrdinal": 16,
    "points": 4.0,
    "questionType": "단답형",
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
      "단답형",
      "진부분집합",
      "특정 원소 포함"
    ],
    "content": "집합 $A=\\{1,3,5,7,9\\}$의 진부분집합 중 원소 $1$을 반드시 포함하는 집합의 개수를 구하시오. [4점]",
    "choices": [],
    "answer": "$15$",
    "solution": "집합 $A$의 부분집합 중 원소 $1$을 반드시 포함하는 집합은 $\\{3,5,7,9\\}$의 부분집합에 $1$을 추가한 것과 같으므로 $2^{5-1}=16$개이다.\n이 중 자기 자신인 집합 $A$는 진부분집합이 아니므로 제외하면 구하는 집합의 개수는 $16-1=15$이다.",
    "questionPlan": {
      "reason": "진부분집합 중 특정 원소를 포함하는 집합의 개수를 구하는 순수 집합 단답형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "부분집합 개수 공식 $2^{5-1}-1$ 적용만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 진부분집합 개수에서 '특정 원소 $1$을 반드시 포함하는' 조건을 추가했다.",
    "primaryMethod": "$1$을 반드시 포함하는 부분집합 개수 $2^{5-1}=16$을 구한다.",
    "decisiveStep": "자기 자신 $A$를 제외한 $16-1=15$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-234",
    "problemTypeKey": "PT_SUBSET_COUNT",
    "templateKey": "TPL_SUBSET_COUNT_POWERSET_BASIC"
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
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-01",
    "subUnitKey": "H22-C2-01-GEOMETRY_APPLICATION",
    "conceptClusterKey": "H22-C2-01-GEOMETRY_APPLICATION",
    "category": "평면좌표",
    "tags": [
      "단답형",
      "외분점",
      "무게중심"
    ],
    "content": "좌표평면 위의 세 점 $A(3,-1)$, $B(-3,5)$, $C(9,2)$에 대하여 선분 $AB$, 선분 $BC$, 선분 $CA$를 각각 $3:1$로 외분하는 점을 $M, N, P$라 할 때, 삼각형 $MNP$의 무게중심의 좌표를 구하시오. [5점]",
    "choices": [],
    "answer": "$(3,2)$",
    "solution": "세 변 $AB, BC, CA$를 모두 같은 비 $3:1$로 외분하는 점 $M, N, P$로 이루어진 삼각형 $MNP$의 무게중심은 원래 삼각형 $ABC$의 무게중심과 일치한다.\n(직접 계산하면 $M(-6,8), N(15,\\frac{1}{2}), P(0,-\\frac{5}{2})$이므로 무게중심은 $\\left(\\frac{-6+15+0}{3}, \\frac{8+\\frac{1}{2}-\\frac{5}{2}}{3}\\right)=(3,2)$이다.)\n따라서 삼각형 $MNP$의 무게중심의 좌표는 $\\left(\\dfrac{3-3+9}{3}, \\dfrac{-1+5+2}{3}\\right)=(3,2)$이다.",
    "questionPlan": {
      "reason": "삼각형의 세 변을 같은 비로 외분한 점들이 이루는 삼각형의 무게중심을 구하는 순수 좌표 단답형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "같은 비 외분점 삼각형의 무게중심 일치 성질과 직접 검산으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "내분비 $2:1$을 외분비 $3:1$로 확장해 외분점에서도 무게중심이 보존됨을 확인하게 했다.",
    "primaryMethod": "세 변을 같은 비 $3:1$로 외분한 삼각형 $MNP$의 무게중심이 $\\triangle ABC$의 무게중심과 같음을 이용한다.",
    "decisiveStep": "$\\left(\\dfrac{3-3+9}{3}, \\dfrac{-1+5+2}{3}\\right)=(3,2)$를 구한다.",
    "crossConceptKeys": [
      "CC_SECTION_RATIO"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-207",
    "problemTypeKey": "PT_COORD_SECTION",
    "templateKey": "TPL_SECTION_EXTERNAL"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "단답형 3",
    "displayNo": "단답형 3",
    "sourceOrdinal": 18,
    "points": 6.0,
    "questionType": "단답형",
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
      "단답형",
      "도형의 이동",
      "대칭이동과 평행이동"
    ],
    "content": "방정식 $f(x,y)=0$이 나타내는 도형이 다음 그림과 같을 때, 방정식 $f(y+1,-x)=0$이 나타내는 도형의 그래프를 좌표를 명확히 나타내어 그리시오. (단, 좌표를 명시하지 않을 시 오답 처리함.) [6점]",
    "choices": [],
    "answer": "세 점 $(0,-1)$, $(0,1)$, $(-1,-1)$을 꼭짓점으로 하는 직각삼각형",
    "solution": "주어진 도형 $f(x,y)=0$은 세 점 $(0,0), (2,0), (0,1)$을 꼭짓점으로 하는 직각삼각형이다.\n방정식 $f(x,y)=0$에서 $f(y+1,-x)=0$으로의 이동을 단계별로 추적하면 다음과 같다.\n① 직선 $y=x$에 대하여 대칭이동: $f(y,x)=0$ (꼭짓점: $(0,0), (0,2), (1,0)$)\n② $y$축에 대하여 대칭이동($x\\to -x$): $f(y,-x)=0$ (꼭짓점: $(0,0), (0,2), (-1,0)$)\n③ $y$축의 방향으로 $-1$만큼 평행이동($y\\to y+1$): $f(y+1,-x)=0$ (꼭짓점: $(0,-1), (0,1), (-1,-1)$)\n따라서 구하는 도형은 세 점 $(0,-1)$, $(0,1)$, $(-1,-1)$을 꼭짓점으로 하는 직각삼각형이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "26_매산고_2학기_중간_고1_유사5_plans/q18-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "26_매산고_2학기_중간_고1_유사5_plans/q18-solution.plan.json"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "도형의 형태를 직각삼각형으로 두고 $f(y+1,-x)=0$의 3단계 이동을 좌표를 통해 추적하게 했다.",
    "primaryMethod": "$f(x,y)=0 \\to f(y,x)=0 \\to f(y,-x)=0 \\to f(y+1,-x)=0$ 순으로 이동을 분해한다.",
    "decisiveStep": "꼭짓점 $(0,0),(2,0),(0,1)$을 차례로 이동해 $(0,-1),(0,1),(-1,-1)$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "image": "assets/images/26_매산고_2학기_중간_고1_유사5/q18-problem.svg",
    "solutionImage": "assets/images/26_매산고_2학기_중간_고1_유사5/q18-solution.svg",
    "rpmPrimaryRecordId": "H1-RPM-229",
    "problemTypeKey": "PT_MOVE_COMPOSITE",
    "templateKey": null
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "서술형 1",
    "displayNo": "서술형 1",
    "sourceOrdinal": 19,
    "points": 6.0,
    "questionType": "서술형",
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
      "서술형",
      "두 점 사이의 거리",
      "거리의 차 최댓값"
    ],
    "content": "$x$가 실수일 때, $\\left|\\sqrt{x^2-2x+10}-\\sqrt{x^2-10x+26}\\right|$의 최댓값이 되는 $x$의 값을 $\\alpha$, 그때의 최댓값을 $\\beta$라 할 때, $\\alpha\\times\\beta$의 값을 구하는 과정을 서술하시오. [6점]",
    "choices": [],
    "answer": "$14\\sqrt{5}$",
    "solution": "주어진 식을 변형하면\n$$\\left|\\sqrt{(x-1)^2+(0-3)^2}-\\sqrt{(x-5)^2+(0-1)^2}\\right|$$\n좌표평면 위의 세 점 $P(x,0)$, $A(1,3)$, $B(5,1)$에 대하여 이 식은 $|\\overline{PA}-\\overline{PB}|$를 나타낸다.\n두 점 $A(1,3)$, $B(5,1)$은 모두 $x$축의 위쪽($y>0$)에 있으므로 삼각부등식에 의하여 $|\\overline{PA}-\\overline{PB}|\\le\\overline{AB}$이고, 등호는 세 점 $P, A, B$가 한 직선 위에 있을 때 성립한다.\n직선 $AB$의 기울기는 $\\dfrac{1-3}{5-1}=-\\dfrac{1}{2}$이므로 방정식은 $y-3=-\\dfrac{1}{2}(x-1)$이다.\n$y=0$을 대입하면 $-3=-\\dfrac{1}{2}(x-1) \\implies x=7$이므로 $\\alpha=7$이다.\n또 최댓값 $\\beta=\\overline{AB}=\\sqrt{(5-1)^2+(1-3)^2}=\\sqrt{16+4}=2\\sqrt{5}$이다.\n따라서 $\\alpha\\times\\beta=7\\cdot 2\\sqrt{5}=14\\sqrt{5}$이다.",
    "questionPlan": {
      "reason": "무리식의 차 절댓값을 좌표평면 위 두 점과의 거리 차로 해석해 최댓값과 그때의 $x$좌표를 구하는 순수 좌표 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "완전제곱식 변형 후 직선 $AB$의 $x$절편과 선분 길이 계산만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근호 안의 식을 새로 구성해 기하학적 거리 차 해석으로 $\\alpha=7, \\beta=2\\sqrt{5}$를 구하게 했다.",
    "primaryMethod": "식을 $P(x,0)$과 $A(1,3), B(5,1)$ 사이의 거리 차 $|\\overline{PA}-\\overline{PB}|$로 해석한다.",
    "decisiveStep": "직선 $AB$의 $x$절편 $\\alpha=7$과 $\\overline{AB}=2\\sqrt{5}$를 구해 곱 $14\\sqrt{5}$를 계산한다.",
    "crossConceptKeys": [
      "CC_LINE_EQUATION"
    ],
    "conditionKeys": [
      "COND_REAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-204",
    "problemTypeKey": "PT_COORD_DISTANCE",
    "templateKey": "TPL_COORD_DISTANCE_DIRECT"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "서술형 2",
    "displayNo": "서술형 2",
    "sourceOrdinal": 20,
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
      "복소수 집합",
      "부분집합의 개수"
    ],
    "content": "복소수 전체의 집합 $\\mathbb{C}$의 공집합이 아닌 세 부분집합 $A=\\{z\\mid z^8=1\\}$, $B=\\{z\\mid z+\\overline{z}=0,\\ z\\overline{z}=1\\}$, $C$에 대하여 $A\\cup B\\cup C=A$, $A\\cap B\\cap C=\\varnothing$을 만족시키는 집합 $C$의 개수를 구하는 과정을 서술하시오. [7점]",
    "choices": [],
    "answer": "$63$",
    "solution": "집합 $A=\\{z\\mid z^8=1\\}$의 원소는 방정식 $(z^4-1)(z^4+1)=0$의 서로 다른 $8$개의 복소수 근이므로 $n(A)=8$이다.\n한편 집합 $B$에서 $z=a+bi$ ($a, b$는 실수)라 하면 $z+\\overline{z}=2a=0 \\implies a=0$이고 $z\\overline{z}=a^2+b^2=1 \\implies b=\\pm 1$이므로 $B=\\{i, -i\\}$이다.\n$i^8=1, (-i)^8=1$이므로 $B\\subset A$이다.\n조건 $A\\cup B\\cup C=A$에서 $C\\subset A$이고,\n조건 $A\\cap B\\cap C=\\varnothing$에서 $B\\subset A$이므로 $B\\cap C=\\varnothing$이다.\n따라서 집합 $C$는 $A-B$의 부분집합이면서 공집합이 아니어야 한다.\n$n(A-B)=8-2=6$이므로 구하는 집합 $C$의 개수는 $2^6-1=63$이다.",
    "questionPlan": {
      "reason": "$z^8=1$의 해집합과 순허수 단위원 교집합 조건을 만족하는 공집합 아닌 부분집합 $C$의 개수를 구하는 순수 집합·복소수 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "두 집합의 원소 수와 포함 관계 $B\\subset A$를 파악한 뒤 $2^6-1$을 계산하는 순수 논리 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "방정식을 $z^8=1$로, 집합 $B$를 순허수 조건으로 바꾸어 $2^6-1=63$을 구하도록 심화했다.",
    "primaryMethod": "$n(A)=8$과 $B=\\{i,-i\\}\\subset A$임을 구한다.",
    "decisiveStep": "$C\\subset A-B$ ($C\\ne\\varnothing$) 조건에서 $2^6-1=63$을 계산한다.",
    "crossConceptKeys": [
      "CC_COMPLEX_CONJUGATE"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-234",
    "problemTypeKey": "PT_SUBSET_COUNT",
    "templateKey": "TPL_SUBSET_COUNT_POWERSET_BASIC"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "서술형 3",
    "displayNo": "서술형 3",
    "sourceOrdinal": 21,
    "points": 7.0,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-03",
    "subUnitKey": "H22-C2-03-CIRCLE_EQUATION",
    "conceptClusterKey": "H22-C2-03-CIRCLE_EQUATION",
    "category": "원의 방정식",
    "tags": [
      "서술형",
      "원주각",
      "직각이등변삼각형",
      "원의 중심"
    ],
    "content": "좌표평면 위의 두 점 $A(4,-2)$, $B(0,4)$에 대하여 $\\angle APB=45^\\circ$를 만족시키는 점 $P$가 있다. 세 점 $A, B, P$를 지나는 원을 $C$라 할 때, 원 $C$의 중심의 $x$좌표가 될 수 있는 모든 값의 곱을 구하는 과정을 서술하시오. [7점]",
    "choices": [],
    "answer": "$-5$",
    "solution": "원 $C$에서 현 $AB$에 대한 원주각이 $\\angle APB=45^\\circ$이므로, 원 $C$의 중심을 $Q$라 하면 중심각의 크기는 $\\angle AQB=90^\\circ$이다.\n따라서 $\\triangle AQB$는 $\\overline{QA}=\\overline{QB}$이고 $\\angle AQB=90^\\circ$인 직각이등변삼각형이다.\n선분 $AB$의 중점을 $M(2,1)$이라 하면 $\\overline{QM}\\perp\\overline{AB}$이고 $\\overline{QM}=\\overline{MB}$이다.\n직선 $AB$의 기울기가 $\\dfrac{4-(-2)}{0-4}=-\\dfrac{3}{2}$이므로 직선 $QM$의 기울기는 $\\dfrac{2}{3}$이고, 중심 $Q$의 좌표를 $(2+3t, 1+2t)$로 놓을 수 있다.\n$\\overline{QM}^2=\\overline{MB}^2$에서 $(3t)^2+(2t)^2=(-2)^2+3^2 \\implies 13t^2=13 \\implies t=\\pm 1$이다.\n따라서 중심 $Q$의 좌표는 $(5,3)$ 또는 $(-1,-1)$이므로, 원 $C$의 중심의 $x$좌표가 될 수 있는 모든 값의 곱은 $5\\cdot(-1)=-5$이다.",
    "questionPlan": {
      "reason": "원주각 $45^\\circ$ 조건에서 중심각 $90^\\circ$인 직각이등변삼각형을 이용해 원의 중심 $x$좌표들의 곱을 구하는 순수 원의 방정식 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "중점 $M$에서의 수직이등변삼각형 성질 $\\overline{QM}=\\overline{MB}$로 두 중심을 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원주각 $45^\\circ$와 중심각 $90^\\circ$ 성질을 이용해 두 대칭 중심 $(5,3), (-1,-1)$을 구하게 했다.",
    "primaryMethod": "원주각 $\\angle APB=45^\\circ$에서 $\\triangle AQB$가 직각이등변삼각형임을 파악한다.",
    "decisiveStep": "중점 $M(2,1)$에서 수직이등분선 위 같은 거리 점 $(5,3), (-1,-1)$을 구해 $x$좌표 곱 $-5$를 계산한다.",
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
  }
];
