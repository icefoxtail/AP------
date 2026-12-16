window.examTitle = "26_강남여고_2학기_중간_고1_유사5";
window.examDisplayTitle = "2026 강남여고 2학기 중간고사 고1 수학 유사5";
window.examMeta = {
  "stem": "26_강남여고_2학기_중간_고1_유사5",
  "sourceArchiveFile": "original/high/h1/2mid/26_강남여고_2학기_중간_고1_공통수학2.js",
  "examFolder": "2mid",
  "grade": "고1",
  "curriculum": "2022",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 5,
  "questionCount": 24,
  "totalScore": 100.0,
  "ans_seq": [
    1,
    2,
    5,
    2,
    3,
    4,
    1,
    3,
    3,
    2,
    2,
    1,
    5,
    4,
    5,
    1,
    4,
    5,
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
    "points": 3.8,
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
      "좌표 역산"
    ],
    "content": "두 점 $A(-3,4)$, $B(a,b)$에 대하여 선분 $AB$를 $2:3$으로 내분하는 점의 좌표가 $(1,2)$일 때, $a+b$의 값은? [3.8점]",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "①",
    "solution": "선분 $AB$를 $2:3$으로 내분하는 점의 좌표가 $(1,2)$이므로\n$$\\dfrac{2a+3\\cdot(-3)}{2+3}=1 \\implies 2a-9=5 \\implies a=7$$\n$$\\dfrac{2b+3\\cdot 4}{2+3}=2 \\implies 2b+12=10 \\implies b=-1$$\n따라서 $a+b=7+(-1)=6$이다.",
    "questionPlan": {
      "reason": "내분점의 좌표가 주어졌을 때 끝점의 좌표를 역산하는 순수 좌표 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "내분점 공식을 역으로 적용해 일차방정식을 푸는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "내분점을 구하는 대신 내분점 좌표를 주고 끝점 $B(a,b)$를 역추적하도록 역할을 전환했다.",
    "primaryMethod": "선분 $AB$의 $2:3$ 내분점 공식에 $(1,2)$를 대입해 방정식을 세운다.",
    "decisiveStep": "$a=7$, $b=-1$을 구해 $a+b=6$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-206",
    "problemTypeKey": "PT_COORD_SECTION",
    "templateKey": "TPL_SECTION_INTERNAL"
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3.8,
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
      "중심",
      "반지름",
      "계수 역산"
    ],
    "content": "원 $x^2+y^2-4x+2ay+b=0$의 중심의 좌표가 $(2,3)$이고 반지름의 길이가 $4$일 때, $a+b$의 값은? [3.8점]",
    "choices": [
      "$-8$",
      "$-6$",
      "$-4$",
      "$-2$",
      "$0$"
    ],
    "answer": "②",
    "solution": "원 $x^2+y^2-4x+2ay+b=0$을 표준형으로 변형하면\n$$(x-2)^2+(y+a)^2=4+a^2-b$$\n중심의 좌표가 $(2,-a)=(2,3)$이므로 $a=-3$이다.\n또 반지름의 길이가 $4$이므로 $4+a^2-b=4^2$에 $a=-3$을 대입하면\n$$4+9-b=16 \\implies b=-3$$\n따라서 $a+b=-3+(-3)=-6$이다.",
    "questionPlan": {
      "reason": "원의 중심과 반지름이 주어졌을 때 일반형 계수를 역산하는 순수 원의 방정식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "표준형 변형 후 중심 좌표와 반지름 제곱 비교만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일반형에서 중심·반지름을 구하던 방향을 반대로 뒤집어 중심·반지름에서 일반형 계수를 구하게 했다.",
    "primaryMethod": "주어진 식을 $(x-2)^2+(y+a)^2=4+a^2-b$로 변형한다.",
    "decisiveStep": "$-a=3$에서 $a=-3$, $4+a^2-b=16$에서 $b=-3$을 구해 $a+b=-6$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-218",
    "problemTypeKey": "PT_CIRCLE_EQUATION",
    "templateKey": "TM_CIRCLE_EXISTENCE_CONDITION"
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
    "standardUnitKey": "H22-C2-05",
    "subUnitKey": "H22-C2-05-CORE",
    "conceptClusterKey": "H22-C2-05-CORE",
    "category": "집합",
    "tags": [
      "공집합",
      "원소",
      "집합의 뜻"
    ],
    "content": "&lt;보기&gt;에서 공집합인 것의 개수는? [3.8점]<br>&lt;보기&gt;<br>ㄱ. $\\{x \\mid x\\text{는 } 2\\text{보다 작은 소수}\\}$<br>ㄴ. $\\{0\\}$<br>ㄷ. $\\{x \\mid x^2+4=0,\\ x\\text{는 실수}\\}$<br>ㄹ. $\\{x \\mid x\\text{는 } 10\\text{ 이하의 } 3\\text{의 양의 배수}\\}$<br>ㅁ. $\\{x \\mid x<0\\text{인 자연수}\\}$<br>ㅂ. $\\{x \\mid x\\text{는 } 2<x<3\\text{인 정수}\\}$",
    "choices": [
      "$0$개",
      "$1$개",
      "$2$개",
      "$3$개",
      "$4$개"
    ],
    "answer": "⑤",
    "solution": "각 집합의 원소를 구하면 다음과 같다.\nㄱ. $2$보다 작은 소수는 없으므로 공집합이다.\nㄴ. 원소 $0$을 가지므로 공집합이 아니다.\nㄷ. $x^2=-4$를 만족시키는 실수 $x$는 없으므로 공집합이다.\nㄹ. $\\{3,6,9\\}$이므로 공집합이 아니다.\nㅁ. 음수인 자연수는 없으므로 공집합이다.\nㅂ. $2$와 $3$ 사이의 정수는 없으므로 공집합이다.\n따라서 공집합인 것은 ㄱ, ㄷ, ㅁ, ㅂ의 $4$개이다.",
    "questionPlan": {
      "reason": "조건제시법과 원소나열법으로 주어진 집합 중 공집합의 개수를 판별하는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "각 보기의 원소 유무를 판정하는 순수 논리 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "소수, 실수해, 자연수, 정수 조건을 조합한 새로운 6개 보기로 공집합 판별력을 점검하게 했다.",
    "primaryMethod": "각 보기의 조건을 만족시키는 원소가 존재하는지 하나씩 확인한다.",
    "decisiveStep": "ㄱ, ㄷ, ㅁ, ㅂ이 공집합임을 판별해 $4$개를 선택한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-231",
    "problemTypeKey": null,
    "templateKey": null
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
    "standardUnitKey": "H22-C2-01",
    "subUnitKey": "H22-C2-01-COORDINATE_METRIC",
    "conceptClusterKey": "H22-C2-01-COORDINATE_METRIC",
    "category": "평면좌표",
    "tags": [
      "두 점 사이의 거리",
      "직선 위의 점"
    ],
    "content": "좌표평면 위의 두 점 $A(-2,1)$, $B(4,3)$과 직선 $y=x+1$ 위의 점 $C(a,b)$에 대하여 $\\overline{AC}=\\overline{BC}$가 성립할 때, $a+b$의 값은? [3.8점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "②",
    "solution": "점 $C(a,b)$가 직선 $y=x+1$ 위에 있으므로 $b=a+1$이다.\n$\\overline{AC}=\\overline{BC}$에서 $\\overline{AC}^2=\\overline{BC}^2$이므로\n$$(a+2)^2+(b-1)^2=(a-4)^2+(b-3)^2$$\n$b=a+1$을 대입하면\n$$(a+2)^2+a^2=(a-4)^2+(a-2)^2$$\n$$2a^2+4a+4=2a^2-12a+20 \\implies 16a=16 \\implies a=1$$\n따라서 $b=1+1=2$이므로 $a+b=1+2=3$이다.",
    "questionPlan": {
      "reason": "직선 위의 점이 두 정점으로부터 같은 거리에 있을 때 좌표를 구하는 순수 좌표 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "직선 대입 후 거리 제곱 등식 풀이만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점 $C$를 $x$축/상수선 위에서 일반 직선 $y=x+1$ 위로 옮겨 일차연립으로 발전시켰다.",
    "primaryMethod": "점 $C(a,b)$가 $y=x+1$ 위이므로 $b=a+1$을 $\\overline{AC}^2=\\overline{BC}^2$에 대입한다.",
    "decisiveStep": "$16a=16$에서 $a=1, b=2$를 구해 $a+b=3$을 계산한다.",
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
    "points": 3.8,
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
      "원과 직선의 접선",
      "점과 직선 사이의 거리"
    ],
    "content": "원 $x^2+y^2=5$와 직선 $y=m(x-3)+1$이 접할 때, 실수 $m$의 값은? (단, $m>0$) [3.8점]",
    "choices": [
      "$\\dfrac{1}{2}$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "③",
    "solution": "원의 중심 $(0,0)$과 직선 $mx-y-3m+1=0$ 사이의 거리가 반지름 $\\sqrt{5}$와 같아야 하므로\n$$\\dfrac{|-3m+1|}{\\sqrt{m^2+1}}=\\sqrt{5}$$\n양변을 제곱하여 정리하면\n$$9m^2-6m+1=5(m^2+1) \\implies 4m^2-6m-4=0$$\n$$2m^2-3m-2=(2m+1)(m-2)=0$$\n$m>0$이므로 $m=2$이다.",
    "questionPlan": {
      "reason": "정점을 지나는 직선이 원에 접할 때 양수 기울기를 구하는 순수 원의 방정식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "중심-직선 거리와 반지름 등식 제곱 후 이차방정식 풀이로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반지름을 $\\sqrt{5}$, 정점을 $(3,1)$로 바꾸어 양수 기울기 $m=2$를 구하게 했다.",
    "primaryMethod": "중심 $(0,0)$에서 직선 $mx-y-3m+1=0$까지의 거리가 $\\sqrt{5}$임을 세운다.",
    "decisiveStep": "$2m^2-3m-2=0$을 인수분해해 $m>0$인 근 $m=2$를 구한다.",
    "crossConceptKeys": [
      "CC_POINT_LINE_DISTANCE"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-222",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_GIVEN_SLOPE"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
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
      "점대칭이동",
      "직선의 대칭이동"
    ],
    "content": "점 $(1,3)$을 점 $(3,-1)$로 옮기는 한 점에 대한 대칭이동에 의하여 직선 $2x+5y-3=0$이 옮겨지는 직선의 방정식은? [3.9점]",
    "choices": [
      "$2x+5y+3=0$",
      "$2x+5y-3=0$",
      "$2x-5y-15=0$",
      "$2x+5y-15=0$",
      "$2x+5y+15=0$"
    ],
    "answer": "④",
    "solution": "점 $(1,3)$을 점 $(3,-1)$로 옮기는 대칭이동의 대칭의 중심은 두 점의 중점인 $\\left(\\dfrac{1+3}{2}, \\dfrac{3+(-1)}{2}\\right)=(2,1)$이다.\n점 $(2,1)$에 대하여 점 $(x,y)$를 대칭이동한 점을 $(x',y')$이라 하면\n$$\\dfrac{x+x'}{2}=2, \\quad \\dfrac{y+y'}{2}=1 \\implies x=4-x', \\quad y=2-y'$$\n이를 직선 $2x+5y-3=0$에 대입하면\n$$2(4-x')+5(2-y')-3=0 \\implies -2x'-5y'+15=0 \\implies 2x'+5y'-15=0$$\n따라서 구하는 직선의 방정식은 $2x+5y-15=0$이다.",
    "questionPlan": {
      "reason": "원점이 아닌 임의의 점 $(2,1)$에 대한 대칭이동으로 직선을 옮기는 순수 도형의 이동 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "중점으로 대칭의 중심 $(2,1)$을 찾은 뒤 대칭이동 관계식 대입으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원점 대칭을 일반 점 $(2,1)$에 대한 대칭이동으로 일반화해 대칭 중심을 먼저 찾게 했다.",
    "primaryMethod": "$(1,3)$과 $(3,-1)$의 중점 $(2,1)$이 대칭의 중심임을 파악한다.",
    "decisiveStep": "$x=4-x'$, $y=2-y'$를 $2x+5y-3=0$에 대입해 $2x+5y-15=0$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-227",
    "problemTypeKey": "PT_MOVE_POINT_REFLECTION",
    "templateKey": "TT_POINT_REFLECTION_BASIC"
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
      "평행이동",
      "원의 평행이동",
      "점의 평행이동"
    ],
    "content": "원 $x^2+y^2+4x-6y-3=0$을 원 $x^2+y^2=16$으로 옮기는 평행이동에 의하여 점 $(a,2)$를 옮긴 점의 좌표가 $(5,b)$일 때, $a+b$의 값은? [4.0점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "①",
    "solution": "원 $x^2+y^2+4x-6y-3=0$을 표준형으로 변형하면 $(x+2)^2+(y-3)^2=16$이므로 중심은 $(-2,3)$이다.\n이 원이 중심이 $(0,0)$인 원 $x^2+y^2=16$으로 옮겨지므로, 이 평행이동은 $x$축의 방향으로 $2$만큼, $y$축의 방향으로 $-3$만큼 평행이동한 것이다.\n따라서 점 $(a,2)$를 이 평행이동으로 옮기면 $(a+2, 2-3)=(5,b)$이므로 $a=3$, $b=-1$이다.\n그러므로 $a+b=3+(-1)=2$이다.",
    "questionPlan": {
      "reason": "원의 중심 이동으로부터 평행이동량을 구해 점의 좌표를 역산하는 순수 도형의 이동 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "표준형 변형으로 중심 이동량 $(+2,-3)$을 구해 점 좌표에 적용하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부호와 중심 좌표를 새롭게 배치해 평행이동량 $(+2,-3)$을 구하고 $a+b$를 계산하게 했다.",
    "primaryMethod": "원의 중심 $(-2,3)$이 $(0,0)$으로 이동하므로 평행이동이 $(+2,-3)$임을 구한다.",
    "decisiveStep": "$(a+2, -1)=(5,b)$에서 $a=3, b=-1$을 구해 $a+b=2$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-225",
    "problemTypeKey": null,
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
    "subUnitKey": "H22-C2-02-RELATION",
    "conceptClusterKey": "H22-C2-02-RELATION",
    "category": "직선의 방정식",
    "tags": [
      "두 직선의 평행과 수직",
      "기울기"
    ],
    "content": "직선 $y=mx-2$가 직선 $x+ny+4=0$과는 수직이고, 직선 $y=(6-n)x+5$와는 평행할 때, $m^2+n^2$의 값은? (단, $m, n$은 상수이다.) [4.0점]",
    "choices": [
      "$10$",
      "$14$",
      "$18$",
      "$20$",
      "$26$"
    ],
    "answer": "③",
    "solution": "직선 $x+ny+4=0$에서 $n=0$이면 $x=-4$가 되어 직선 $y=mx-2$와 수직일 수 없으므로 $n\\ne 0$이고 기울기는 $-\\dfrac{1}{n}$이다.\n두 직선이 수직이므로 $m\\cdot\\left(-\\dfrac{1}{n}\\right)=-1 \\implies m=n$이다.\n또한 직선 $y=mx-2$가 직선 $y=(6-n)x+5$와 평행하므로 $m=6-n$이다.\n$m=n$을 대입하면 $n=6-n \\implies n=3$, $m=3$이다.\n따라서 $m^2+n^2=3^2+3^2=18$이다.",
    "questionPlan": {
      "reason": "직선의 수직 조건과 평행 조건을 연립해 두 기울기 매개변수를 구하는 순수 직선 방정식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "기울기 곱 $-1$과 기울기 같음 조건을 연립하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일반형 $x+ny+4=0$에서 $n\\ne 0$ 판별과 기울기 $-\\dfrac{1}{n}$ 도출을 거치도록 변형했다.",
    "primaryMethod": "$x+ny+4=0$과의 수직 조건에서 $m=n$을 구한다.",
    "decisiveStep": "$y=(6-n)x+5$와의 평행 조건 $m=6-n$과 연립해 $m=n=3$, $m^2+n^2=18$을 계산한다.",
    "crossConceptKeys": [],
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
    "points": 4.0,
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
      "평행한 두 직선 사이의 거리"
    ],
    "content": "평행한 두 직선 $3x+4y-1=0$과 $3x+4y+k=0$ 사이의 거리가 $2$가 되도록 하는 모든 실수 $k$의 값의 곱은? [4.0점]",
    "choices": [
      "$-80$",
      "$-90$",
      "$-99$",
      "$-110$",
      "$-120$"
    ],
    "answer": "③",
    "solution": "평행한 두 직선 $3x+4y-1=0$과 $3x+4y+k=0$ 사이의 거리가 $2$이므로\n$$\\dfrac{|k-(-1)|}{\\sqrt{3^2+4^2}}=2 \\implies \\dfrac{|k+1|}{5}=2 \\implies |k+1|=10$$\n따라서 $k+1=10$ 또는 $k+1=-10$이므로 $k=9$ 또는 $k=-11$이다.\n그러므로 모든 실수 $k$의 값의 곱은 $9\\cdot(-11)=-99$이다.",
    "questionPlan": {
      "reason": "평행한 두 직선 사이의 거리 조건을 만족하는 상수 $k$의 모든 값의 곱을 구하는 순수 직선 방정식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "평행선 거리 공식과 절댓값 방정식 풀이만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수항 합 대신 모든 실수 $k$의 값의 곱을 구하도록 목표를 전환했다.",
    "primaryMethod": "평행한 두 직선 사이의 거리 공식 $\\dfrac{|k+1|}{5}=2$를 세운다.",
    "decisiveStep": "$k=9$ 또는 $k=-11$을 구해 곱 $-99$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-215",
    "problemTypeKey": "PT_POINT_LINE_DISTANCE",
    "templateKey": "TPL_POINT_LINE_DISTANCE_DIRECT"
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
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-03",
    "subUnitKey": "H22-C2-03-TANGENT",
    "conceptClusterKey": "H22-C2-03-TANGENT",
    "category": "원의 방정식",
    "tags": [
      "원의 접선",
      "수직 조건"
    ],
    "content": "원 $x^2+y^2=10$ 위의 점 $(3,1)$에서의 접선 $l_1$과 원 $x^2+y^2=40$ 위의 점 $(a,b)$에서의 접선 $l_2$가 서로 수직일 때, 실수 $a, b$에 대하여 $ab$의 값은? [4.0점]",
    "choices": [
      "$-15$",
      "$-12$",
      "$-9$",
      "$9$",
      "$12$"
    ],
    "answer": "②",
    "solution": "원 $x^2+y^2=10$ 위의 점 $(3,1)$에서의 접선 $l_1$의 방정식은 $3x+y=10$이므로 기울기는 $-3$이다.\n원 $x^2+y^2=40$ 위의 점 $(a,b)$에서의 접선 $l_2$의 방정식은 $ax+by=40$이고, $l_1$과 $l_2$가 서로 수직이므로 두 직선의 법선벡터 또는 기울기 곱 조건에 의하여\n$$3a+b=0 \\implies b=-3a$$\n점 $(a,b)$는 원 $x^2+y^2=40$ 위의 점이므로 $a^2+b^2=40$에 $b=-3a$를 대입하면\n$$a^2+9a^2=40 \\implies 10a^2=40 \\implies a^2=4$$\n따라서 $ab=a(-3a)=-3a^2=-3\\cdot 4=-12$이다.",
    "questionPlan": {
      "reason": "두 원 위의 각 접선이 서로 수직일 때 접점 좌표의 곱을 구하는 순수 원의 방정식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "접선 공식과 수직 조건 $3a+b=0$, 원 방정식 대입으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 접선의 관계를 평행에서 수직으로 전환해 부호가 음수인 $ab=-12$를 구하게 했다.",
    "primaryMethod": "접선 $l_1: 3x+y=10$과 $l_2: ax+by=40$의 수직 조건에서 $b=-3a$를 얻는다.",
    "decisiveStep": "$a^2+b^2=40$에 대입해 $a^2=4$, $ab=-3a^2=-12$를 구한다.",
    "crossConceptKeys": [
      "CC_PERPENDICULAR_LINES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-221",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_AT_POINT"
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
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-01",
    "subUnitKey": "H22-C2-01-GEOMETRY_APPLICATION",
    "conceptClusterKey": "H22-C2-01-GEOMETRY_APPLICATION",
    "category": "평면좌표",
    "tags": [
      "각의 이등분선",
      "내분점",
      "원의 넓이"
    ],
    "content": "세 점 $A(5,3)$, $B(1,0)$, $C(-4,12)$를 꼭짓점으로 하는 삼각형 $ABC$에서 $\\angle B$의 이등분선이 변 $AC$와 만나는 점을 $D$라 할 때, 두 점 $B$와 $D$를 지름의 양 끝점으로 하는 원의 넓이는? [4.0점]",
    "choices": [
      "$\\dfrac{63}{8}\\pi$",
      "$\\dfrac{65}{8}\\pi$",
      "$\\dfrac{33}{4}\\pi$",
      "$\\dfrac{67}{8}\\pi$",
      "$\\dfrac{17}{2}\\pi$"
    ],
    "answer": "②",
    "solution": "두 변의 길이를 각각 구하면\n$$\\overline{BA}=\\sqrt{(5-1)^2+(3-0)^2}=5, \\quad \\overline{BC}=\\sqrt{(-4-1)^2+(12-0)^2}=13$$\n내각의 이등분선의 성질에 의하여 $\\overline{AD}:\\overline{DC}=\\overline{BA}:\\overline{BC}=5:13$이므로 점 $D$는 선분 $AC$를 $5:13$으로 내분하는 점이다.\n$$D\\left(\\dfrac{5\\cdot(-4)+13\\cdot 5}{5+13}, \\dfrac{5\\cdot 12+13\\cdot 3}{5+13}\\right)=\\left(\\dfrac{45}{18}, \\dfrac{99}{18}\\right)=\\left(\\dfrac{5}{2}, \\dfrac{11}{2}\\right)$$\n두 점 $B(1,0)$과 $D\\left(\\dfrac{5}{2},\\dfrac{11}{2}\\right)$를 지름의 양 끝점으로 하는 원의 반지름의 길이를 $r$이라 하면\n$$(2r)^2=\\overline{BD}^2=\\left(\\dfrac{5}{2}-1\\right)^2+\\left(\\dfrac{11}{2}-0\\right)^2=\\dfrac{9}{4}+\\dfrac{121}{4}=\\dfrac{65}{2}$$\n따라서 $r^2=\\dfrac{65}{8}$이므로 구하는 원의 넓이는 $\\dfrac{65}{8}\\pi$이다.",
    "questionPlan": {
      "reason": "삼각형의 내각 이등분선 정리로 내분점 $D$를 구한 뒤 $BD$를 지름으로 하는 원의 넓이를 구하는 순수 좌표 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "두 변 길이 비와 내분점 공식, 지름 길이 제곱으로 원의 넓이를 계산하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "꼭짓점을 $5:13$ 비율이 나오도록 새로 설계해 분수 좌표 내분점과 원 넓이를 정밀하게 계산하게 했다.",
    "primaryMethod": "$\\overline{BA}=5, \\overline{BC}=13$에서 $D$가 $AC$의 $5:13$ 내분점임을 구한다.",
    "decisiveStep": "$D\\left(\\dfrac{5}{2},\\dfrac{11}{2}\\right)$와 $B(1,0)$ 사이 거리 제곱으로 원의 넓이 $\\dfrac{65}{8}\\pi$를 계산한다.",
    "crossConceptKeys": [
      "CC_SECTION_RATIO",
      "CC_CIRCLE_AREA"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-209",
    "problemTypeKey": "PT_COORD_CENTROID",
    "templateKey": "TPL_CENTROID_APPLICATION"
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
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-02",
    "subUnitKey": "H22-C2-02-RELATION",
    "conceptClusterKey": "H22-C2-02-RELATION",
    "category": "직선의 방정식",
    "tags": [
      "삼각형의 넓이 이등분",
      "닮음비"
    ],
    "content": "세 점 $O(0,0)$, $A(2,6)$, $B(8,6)$을 꼭짓점으로 하는 삼각형 $OAB$의 넓이를 직선 $y=a$ ($0<a<6$)가 이등분할 때, $a^2$의 값은? [4.0점]",
    "choices": [
      "$18$",
      "$20$",
      "$22$",
      "$24$",
      "$27$"
    ],
    "answer": "①",
    "solution": "두 점 $A(2,6)$, $B(8,6)$의 $y$좌표가 모두 $6$이므로 선분 $AB$는 $x$축에 평행하다.\n직선 $y=a$ ($0<a<6$)는 선분 $AB$와 평행하므로, 직선 $y=a$로 잘린 원점 $O$를 포함한 작은 삼각형은 삼각형 $OAB$와 닮음이다.\n높이의 비가 $a:6$이고 넓이의 비가 $1:2$이므로\n$$\\left(\\dfrac{a}{6}\\right)^2=\\dfrac{1}{2} \\implies \\dfrac{a^2}{36}=\\dfrac{1}{2} \\implies a^2=18$$",
    "questionPlan": {
      "reason": "평행선 $y=a$가 삼각형의 넓이를 이등분할 때 닮음비를 이용해 $a^2$을 구하는 순수 좌표 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "닮음비의 제곱이 넓이의 비 $1:2$임을 이용한 비례식 풀이로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세로선 $x=a$ 이등분에서 가로선 $y=a$ 이등분으로 바꾸어 닮음비 제곱을 활용하게 했다.",
    "primaryMethod": "선분 $AB$가 $x$축에 평행하므로 $y=a$가 자르는 삼각형과 $\\triangle OAB$가 닮음임을 파악한다.",
    "decisiveStep": "넓이의 비 $(a/6)^2=1/2$에서 $a^2=18$을 구한다.",
    "crossConceptKeys": [
      "CC_SIMILARITY"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-216",
    "problemTypeKey": "PT_POINT_LINE_DISTANCE",
    "templateKey": "TPL_DISTANCE_AREA_APPLICATION"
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
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-04",
    "subUnitKey": "H22-C2-04-CORE",
    "conceptClusterKey": "H22-C2-04-CORE",
    "category": "도형의 이동",
    "tags": [
      "점의 이동",
      "주기성",
      "대칭이동",
      "평행이동"
    ],
    "content": "좌표평면 위의 점 $P(x,y)$를 다음 규칙에 따라 이동시키려고 한다.<br>(가) $x>y$이면 원점에 대하여 대칭이동한다.<br>(나) $x\\le y$이면 $x$축의 방향으로 $1$만큼, $y$축의 방향으로 $-2$만큼 평행이동한다.<br>점 $P$가 점 $(-1,3)$에서 출발하여 위의 규칙을 따라 $23$번 이동한 후의 점의 좌표는? [4.0점]",
    "choices": [
      "$(0,1)$",
      "$(1,-1)$",
      "$(0,-1)$",
      "$(1,1)$",
      "$(-1,1)$"
    ],
    "answer": "⑤",
    "solution": "점 $(-1,3)$에서 출발하여 차례대로 이동한 점의 좌표를 구하면 다음과 같다.\n$1$번: $-1\\le 3$이므로 $(0,1)$\n$2$번: $0\\le 1$이므로 $(1,-1)$\n$3$번: $1>-1$이므로 $(-1,1)$\n$4$번: $-1\\le 1$이므로 $(0,-1)$\n$5$번: $0>-1$이므로 $(0,1)$\n따라서 $1$번 이동한 후부터 $(0,1) \\to (1,-1) \\to (-1,1) \\to (0,-1)$의 $4$개가 주기적으로 반복된다.\n$23=4\\times 5+3$이므로 $23$번 이동한 후의 점의 좌표는 $3$번 이동한 후의 점의 좌표인 $(-1,1)$이다.",
    "questionPlan": {
      "reason": "조건 분기에 따른 대칭·평행이동의 반복 규칙에서 주기성을 찾아 23번째 좌표를 구하는 순수 도형의 이동 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "초기 항을 나열해 주기 $4$를 확인한 뒤 나머지 연산으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동량과 시작점을 바꾸어 1회차부터 주기 $4$ 순환이 나타나도록 새로 설계했다.",
    "primaryMethod": "규칙에 따라 $1$번부터 $5$번까지의 좌표를 직접 구해 주기 $4$를 찾는다.",
    "decisiveStep": "$23=4\\times 5+3$이므로 $3$번째 좌표 $(-1,1)$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-229",
    "problemTypeKey": "PT_MOVE_COMPOSITE",
    "templateKey": null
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
    "standardUnitKey": "H22-C2-01",
    "subUnitKey": "H22-C2-01-GEOMETRY_APPLICATION",
    "conceptClusterKey": "H22-C2-01-GEOMETRY_APPLICATION",
    "category": "평면좌표",
    "tags": [
      "삼각형의 넓이",
      "직선의 기울기"
    ],
    "content": "세 점 $A(4,6)$, $B(1,2)$, $C(5,0)$을 꼭짓점으로 하는 삼각형 $ABC$가 있다. 선분 $OC$ 위를 움직이는 점 $D$에 대하여 삼각형 $ABC$의 넓이와 삼각형 $ACD$의 넓이가 같을 때, 직선 $AD$의 기울기는? (단, $O$는 원점이다.) [4.0점]",
    "choices": [
      "$\\dfrac{3}{2}$",
      "$\\dfrac{7}{4}$",
      "$2$",
      "$\\dfrac{9}{4}$",
      "$\\dfrac{5}{2}$"
    ],
    "answer": "④",
    "solution": "세 점 $A(4,6)$, $B(1,2)$, $C(5,0)$에 대하여 삼각형 $ABC$의 넓이는 사다리꼴과 직각삼각형의 넓이 차 또는 신발끈 공식으로 구하면\n$$\\dfrac{1}{2}|(1-4)(0-6)-(2-6)(5-4)|=\\dfrac{1}{2}|18+4|=11$$\n점 $D(d,0)$ ($0\\le d\\le 5$)에 대하여 선분 $CD$의 길이는 $5-d$이고 높이(점 $A$의 $y$좌표)는 $6$이므로\n$$\\triangle ACD=\\dfrac{1}{2}\\cdot(5-d)\\cdot 6=3(5-d)$$\n$3(5-d)=11$에서 $5-d=\\dfrac{11}{3}$, 즉 $d=\\dfrac{4}{3}$이다.\n따라서 두 점 $A(4,6)$, $D\\left(\\dfrac{4}{3},0\\right)$을 지나는 직선 $AD$의 기울기는\n$$\\dfrac{6-0}{4-\\frac{4}{3}}=\\dfrac{6}{\\frac{8}{3}}=\\dfrac{9}{4}$$",
    "questionPlan": {
      "reason": "두 삼각형의 넓이가 같을 조건으로 $x$축 위 점 $D$의 좌표를 구해 직선 $AD$의 기울기를 구하는 순수 좌표 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "삼각형 넓이 계산 후 $3(5-d)=11$에서 $D$의 좌표를 구해 기울기를 계산하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "꼭짓점 좌표를 새로 설정해 선분 $OC$ 위의 점 $D$와 직선 $AD$의 기울기 $\\dfrac{9}{4}$를 구하게 했다.",
    "primaryMethod": "$\\triangle ABC$의 넓이 $11$을 구한다.",
    "decisiveStep": "$\\triangle ACD=3(5-d)=11$에서 $D\\left(\\dfrac{4}{3},0\\right)$을 구해 직선 $AD$의 기울기 $\\dfrac{9}{4}$를 계산한다.",
    "crossConceptKeys": [
      "CC_TRIANGLE_AREA",
      "CC_SLOPE"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-209",
    "problemTypeKey": "PT_COORD_CENTROID",
    "templateKey": "TPL_CENTROID_APPLICATION"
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
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-03",
    "subUnitKey": "H22-C2-03-INTERSECTION",
    "conceptClusterKey": "H22-C2-03-INTERSECTION",
    "category": "원의 방정식",
    "tags": [
      "두 원 위의 점 사이의 거리",
      "최댓값과 최솟값"
    ],
    "content": "중심이 제$1$사분면에 있는 원 $(x-a)^2+(y-3)^2=4$ 위의 점 $P$와 원 $(x+2)^2+(y-7)^2=1$ 위의 점 $Q$에 대하여 선분 $PQ$의 길이의 최댓값과 최솟값을 각각 $M, 2$라 할 때, $a+M$의 값은? [4.0점]",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "⑤",
    "solution": "두 원의 중심을 각각 $C_1(a,3)$, $C_2(-2,7)$이라 하면 반지름의 길이는 각각 $r_1=2$, $r_2=1$이다.\n선분 $PQ$의 길이의 최솟값이 $2$이므로 두 원의 중심 사이의 거리 $d=\\overline{C_1C_2}$에 대하여\n$$d-(r_1+r_2)=2 \\implies d-3=2 \\implies d=5$$\n$\\overline{C_1C_2}^2=(a+2)^2+(3-7)^2=25$에서 $(a+2)^2=9$이고, 중심 $C_1(a,3)$이 제$1$사분면 위에 있으므로 $a>0$에서 $a=1$이다.\n또 선분 $PQ$의 길이의 최댓값 $M=d+(r_1+r_2)=5+3=8$이므로 $a+M=1+8=9$이다.",
    "questionPlan": {
      "reason": "두 원 위의 두 점 사이 거리의 최솟값 조건으로 중심 좌표를 구한 뒤 최댓값을 구하는 순수 원의 방정식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "중심 거리 $d$와 반지름 합 $r_1+r_2$ 관계식만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반지름과 중심 좌표를 새로 설계해 $d-(r_1+r_2)=2$에서 $a=1$과 $M=8$을 구하게 했다.",
    "primaryMethod": "최솟값 $d-(2+1)=2$에서 중심 거리 $d=5$를 구한다.",
    "decisiveStep": "$(a+2)^2+16=25$와 $a>0$에서 $a=1$을 구하고 $M=5+3=8$과 더한 $9$를 계산한다.",
    "crossConceptKeys": [
      "CC_DISTANCE_BETWEEN_POINTS"
    ],
    "conditionKeys": [
      "COND_QUADRANT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-223",
    "problemTypeKey": null,
    "templateKey": null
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
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-05",
    "subUnitKey": "H22-C2-05-CORE",
    "conceptClusterKey": "H22-C2-05-CORE",
    "category": "집합",
    "tags": [
      "집합의 연산 법칙",
      "드모르간 법칙",
      "차집합"
    ],
    "content": "전체집합 $U$의 두 부분집합 $A, B$에 대하여 &lt;보기&gt;에서 항상 옳은 것의 개수는? [4.0점]<br>&lt;보기&gt;<br>ㄱ. $(A-B)\\cup(A\\cap B)=A$<br>ㄴ. $(A\\cup B)^C=A^C\\cup B^C$<br>ㄷ. $A-(A-B)=B$<br>ㄹ. $(A\\cap B^C)\\cup B=A$<br>ㅁ. $(A\\cup B)-(A\\cap B)=(A-B)\\cap(B-A)$",
    "choices": [
      "$1$개",
      "$2$개",
      "$3$개",
      "$4$개",
      "$5$개"
    ],
    "answer": "①",
    "solution": "각 명제의 참·거짓을 판별하면 다음과 같다.\nㄱ. $(A-B)\\cup(A\\cap B)=(A\\cap B^C)\\cup(A\\cap B)=A\\cap(B^C\\cup B)=A\\cap U=A$ (참)\nㄴ. 드모르간 법칙에 의하여 $(A\\cup B)^C=A^C\\cap B^C$이므로 항상 옳지 않다. (거짓)\nㄷ. $A-(A-B)=A\\cap(A\\cap B^C)^C=A\\cap(A^C\\cup B)=(A\\cap A^C)\\cup(A\\cap B)=A\\cap B$이므로 항상 옳지 않다. (거짓)\nㄹ. $(A\\cap B^C)\\cup B=(A\\cup B)\\cap(B^C\\cup B)=A\\cup B$이므로 항상 옳지 않다. (거짓)\nㅁ. $(A-B)\\cap(B-A)=\\emptyset$이므로 $(A\\cup B)-(A\\cap B)$와 같지 않다. (거짓)\n따라서 항상 옳은 것은 ㄱ의 $1$개이다.",
    "questionPlan": {
      "reason": "집합의 연산 법칙과 드모르간 법칙을 이용해 항등식의 참·거짓 개수를 판별하는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "분배법칙과 드모르간 법칙으로 각 보기를 정리해 판별하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "드모르간·분배·차집합 변환에서 흔히 혼동하는 오개념 보기 4개와 참인 보기 1개를 조합했다.",
    "primaryMethod": "차집합 $X-Y=X\\cap Y^C$와 드모르간 법칙, 분배법칙으로 각 보기를 간소화한다.",
    "decisiveStep": "ㄱ만 $A$로 정리되어 참이고 나머지는 반례가 존재함을 확인해 $1$개를 고른다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-242",
    "problemTypeKey": "PT_SET_OPERATION_LAW",
    "templateKey": "TPL_OPERATION_LAW_JUDGMENT"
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
      "현의 길이",
      "삼각형의 넓이"
    ],
    "content": "원 $x^2+y^2-8x-2ay+a^2-9=0$의 중심을 $C$라 하고, 이 원과 직선 $3x-4y+2a=0$의 두 교점을 $A, B$라 하자. 삼각형 $ABC$의 넓이가 $12$가 되도록 하는 모든 양수 $a$의 값의 합은? [4.2점]",
    "choices": [
      "$\\dfrac{53}{2}$",
      "$27$",
      "$\\dfrac{57}{2}$",
      "$\\dfrac{59}{2}$",
      "$30$"
    ],
    "answer": "④",
    "solution": "원의 방정식을 표준형으로 변형하면 $(x-4)^2+(y-a)^2=25$이므로 중심은 $C(4,a)$, 반지름의 길이는 $r=5$이다.\n중심 $C(4,a)$에서 직선 $3x-4y+2a=0$까지의 거리를 $d$라 하면 $\\overline{AB}=2\\sqrt{25-d^2}$이므로 삼각형 $ABC$의 넓이는\n$$\\dfrac{1}{2}\\cdot 2\\sqrt{25-d^2}\\cdot d=d\\sqrt{25-d^2}=12$$\n양변을 제곱하면 $d^2(25-d^2)=144 \\implies d^4-25d^2+144=(d^2-9)(d^2-16)=0$\n$d>0$이므로 $d=3$ 또는 $d=4$이다.\n한편 $d=\\dfrac{|3\\cdot 4-4a+2a|}{5}=\\dfrac{|12-2a|}{5}$이므로\n① $d=3$일 때: $|12-2a|=15$에서 $a>0$이므로 $12-2a=-15 \\implies a=\\dfrac{27}{2}$\n② $d=4$일 때: $|12-2a|=20$에서 $a>0$이므로 $12-2a=-20 \\implies a=16$\n따라서 모든 양수 $a$의 값의 합은 $\\dfrac{27}{2}+16=\\dfrac{59}{2}$이다.",
    "questionPlan": {
      "reason": "원과 직선의 교점 현과 중심이 이루는 삼각형 넓이 조건에서 가능한 모든 양수 $a$의 합을 구하는 순수 원의 방정식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "거리 $d$에 대한 복이차방정식 풀이 후 $d=3, 4$ 각각에서 양수 $a$를 구해 더하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "넓이 조건 $d\\sqrt{25-d^2}=12$에서 $d=3$과 $d=4$ 두 경우가 모두 가능함을 놓치지 않고 양수 $a$의 합을 구하게 했다.",
    "primaryMethod": "반지름 $5$에서 넓이 식 $d\\sqrt{25-d^2}=12$를 풀어 $d=3$ 또는 $d=4$를 구한다.",
    "decisiveStep": "$d=\\dfrac{|12-2a|}{5}$에 대입해 양수 $a=\\dfrac{27}{2}, 16$을 구하고 합 $\\dfrac{59}{2}$를 계산한다.",
    "crossConceptKeys": [
      "CC_POINT_LINE_DISTANCE",
      "CC_TRIANGLE_AREA"
    ],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-220",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_CHORD_LENGTH"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4.2,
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
      "평행사변형",
      "무게중심"
    ],
    "content": "평행사변형 $ABCD$에서 두 삼각형 $ABC, ACD$의 무게중심의 좌표가 각각 $(3,5)$, $(5,4)$일 때, 삼각형 $OAC$의 무게중심을 $G(c,d)$, 점 $B$의 좌표를 $(a,b)$라 하자. 이때 $a+b+c+d$의 값은? (단, $O$는 원점이다.) [4.2점]",
    "choices": [
      "$\\dfrac{32}{3}$",
      "$11$",
      "$\\dfrac{35}{3}$",
      "$12$",
      "$\\dfrac{38}{3}$"
    ],
    "answer": "⑤",
    "solution": "네 점 $A, B, C, D$의 좌표를 편의상 위치벡터처럼 성분별로 합하여 표기하면\n$\\triangle ABC$의 무게중심이 $(3,5)$이므로 $A+B+C=(9,15)$이고,\n$\\triangle ACD$의 무게중심이 $(5,4)$이므로 $A+C+D=(15,12)$이다.\n평행사변형 $ABCD$에서 두 대각선 $AC, BD$의 중점이 일치하므로 $A+C=B+D$이다.\n두 식을 변변 더하면 $2(A+C)+(B+D)=3(A+C)=(24,27)$이므로 $A+C=(8,9)$이다.\n따라서 $\\triangle OAC$의 무게중심 $G(c,d)=\\dfrac{O+A+C}{3}=\\left(\\dfrac{8}{3},3\\right)$이고,\n점 $B=(9,15)-(A+C)=(9,15)-(8,9)=(1,6)$이다.\n그러므로 $a=1, b=6, c=\\dfrac{8}{3}, d=3$이므로 $a+b+c+d=1+6+\\dfrac{8}{3}+3=\\dfrac{38}{3}$이다.",
    "questionPlan": {
      "reason": "평행사변형의 두 삼각형 무게중심과 대각선 성질로 $A+C$와 점 $B$의 좌표를 구하는 순수 좌표 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "무게중심 합과 대각선 중점 일치 조건 $A+C=B+D$ 연립으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "무게중심 좌표를 바꾸고 네 수의 곱 대신 합 $a+b+c+d$를 묻도록 변형했다.",
    "primaryMethod": "두 무게중심 식을 더해 $A+C=B+D$를 이용해 $A+C=(8,9)$를 구한다.",
    "decisiveStep": "$G\\left(\\dfrac{8}{3},3\\right)$과 $B(1,6)$을 구해 $a+b+c+d=\\dfrac{38}{3}$을 계산한다.",
    "crossConceptKeys": [
      "CC_MIDPOINT"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-208",
    "problemTypeKey": "PT_COORD_CENTROID",
    "templateKey": "TPL_CENTROID_DIRECT"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 4.3,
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
      "원과 직선의 교점의 개수",
      "함숫값의 합"
    ],
    "content": "직선 $3x-ky=0$이 원 $(x-5)^2+(y-5)^2=5$와 만나는 서로 다른 점의 개수를 $f(k)$라 할 때, $f(1)+f(2)+f(3)+f(4)+f(5)+f(6)+f(7)$의 값은? (단, $k$는 자연수이다.) [4.3점]",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "④",
    "solution": "원의 중심 $(5,5)$와 직선 $3x-ky=0$ 사이의 거리 $d$는 $d=\\dfrac{|15-5k|}{\\sqrt{9+k^2}}$이고, 반지름의 길이는 $r=\\sqrt{5}$이다.\n$d^2=\\dfrac{25(3-k)^2}{9+k^2}$과 $r^2=5$의 크기를 각 자연수 $k$에 대하여 비교하면 다음과 같다.\n$k=1$: $d^2=\\dfrac{100}{10}=10>5 \\implies f(1)=0$\n$k=2$: $d^2=\\dfrac{25}{13}<5 \\implies f(2)=2$\n$k=3$: $d^2=0<5 \\implies f(3)=2$\n$k=4$: $d^2=\\dfrac{25}{25}=1<5 \\implies f(4)=2$\n$k=5$: $d^2=\\dfrac{100}{34}<5 \\implies f(5)=2$\n$k=6$: $d^2=\\dfrac{225}{45}=5 \\implies f(6)=1$\n$k=7$: $d^2=\\dfrac{400}{58}>5 \\implies f(7)=0$\n따라서 구하는 합은 $0+2+2+2+2+1+0=9$이다.",
    "questionPlan": {
      "reason": "직선 계수 $k$에 따른 원과 직선의 교점 개수 함수 $f(k)$의 합을 구하는 순수 원의 방정식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "각 자연수 $k=1\\sim 7$에 대해 $d^2$과 $r^2=5$를 비교해 합산하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선을 $3x-ky=0$으로 바꾸어 $k=6$에서 정확히 접하는($f(6)=1$) 경계값을 포함시켰다.",
    "primaryMethod": "중심 $(5,5)$와 직선 사이 거리 제곱 $d^2=\\dfrac{25(3-k)^2}{9+k^2}$을 세운다.",
    "decisiveStep": "$k=1\\sim 7$에서 $d^2$과 $5$를 비교해 $f(6)=1$을 포함한 합 $9$를 구한다.",
    "crossConceptKeys": [
      "CC_POINT_LINE_DISTANCE"
    ],
    "conditionKeys": [
      "COND_NATURAL"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-219",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_INTERSECTION_COUNT"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 4.4,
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
    "category": "원의 방정식",
    "tags": [
      "대칭이동",
      "외접원의 반지름",
      "직각삼각형"
    ],
    "content": "그림과 같이 좌표평면 위의 점 $A(a,3)$ ($a>3$)을 직선 $y=x$에 대하여 대칭이동한 점을 $B$, 점 $B$를 $x$축에 대하여 대칭이동한 점을 $C$라 하자. 두 삼각형 $ABC, AOC$의 외접원의 반지름의 길이를 각각 $r_1, r_2$라 할 때, $r_1\\times r_2=25\\sqrt{2}$를 만족시키는 상수 $a$에 대하여 $a^2$의 값은? (단, $O$는 원점이다.) [4.4점]",
    "choices": [
      "$37$",
      "$39$",
      "$41$",
      "$43$",
      "$45$"
    ],
    "answer": "③",
    "solution": "점 $A(a,3)$을 직선 $y=x$에 대칭이동하면 $B(3,a)$, 점 $B(3,a)$를 $x$축에 대칭이동하면 $C(3,-a)$이다.\n먼저 직선 $OA$의 기울기는 $\\dfrac{3}{a}$, 직선 $OC$의 기울기는 $-\\dfrac{a}{3}$이므로 두 기울기의 곱이 $-1$이다. 즉 $\\angle AOC=90^\\circ$이므로 $\\triangle AOC$의 외접원의 지름은 $\\overline{AC}$이고 $r_2=\\dfrac{1}{2}\\overline{AC}$이다.\n다음으로 $\\triangle ABC$에서 $\\overline{BC}=2a$, 점 $A$에서 직선 $BC$($x=3$)까지의 거리가 $a-3$이므로 넓이는 $a(a-3)$이고, $\\overline{AB}=\\sqrt{(a-3)^2+(3-a)^2}=\\sqrt{2}(a-3)$이다.\n삼각형의 외접원 반지름 공식 $r_1=\\dfrac{\\overline{AB}\\cdot\\overline{BC}\\cdot\\overline{CA}}{4\\cdot\\triangle ABC}$에 대입하면\n$$r_1=\\dfrac{\\sqrt{2}(a-3)\\cdot 2a\\cdot\\overline{AC}}{4a(a-3)}=\\dfrac{\\sqrt{2}}{2}\\overline{AC}$$\n따라서 $r_1\\times r_2=\\dfrac{\\sqrt{2}}{4}\\overline{AC}^2=\\dfrac{\\sqrt{2}}{4}\\left((a-3)^2+(a+3)^2\\right)=\\dfrac{\\sqrt{2}}{2}(a^2+9)$이다.\n$\\dfrac{\\sqrt{2}}{2}(a^2+9)=25\\sqrt{2}$에서 $a^2+9=50$, 즉 $a^2=41$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "26_강남여고_2학기_중간_고1_유사5_plans/q20-problem.plan.json"
    },
    "solutionPlan": {
      "reason": "직각삼각형 외접원 지름과 삼각형 넓이-외접원 공식으로 $r_1, r_2$를 $\\overline{AC}$로 표현하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점 $A$의 $y$좌표를 $3$으로 바꾸고 외접원 반지름 곱 $25\\sqrt{2}$에서 $a^2=41$을 도출하게 했다.",
    "primaryMethod": "$\\angle AOC=90^\\circ$에서 $r_2=\\dfrac{1}{2}\\overline{AC}$를, $\\triangle ABC$ 넓이 관계에서 $r_1=\\dfrac{\\sqrt{2}}{2}\\overline{AC}$를 구한다.",
    "decisiveStep": "$r_1 r_2=\\dfrac{\\sqrt{2}}{2}(a^2+9)=25\\sqrt{2}$에서 $a^2=41$을 계산한다.",
    "crossConceptKeys": [
      "CC_REFLECTION",
      "CC_TRIANGLE_AREA"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "image": "assets/images/26_강남여고_2학기_중간_고1_유사5/q20-problem.svg",
    "rpmPrimaryRecordId": "H1-RPM-228",
    "problemTypeKey": "PT_MOVE_LINE_REFLECTION",
    "templateKey": "TT_LINE_REFLECTION_EQUATION"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "서술형 1",
    "displayNo": "서술형 1",
    "sourceOrdinal": 21,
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
      "집합의 연산",
      "대칭차집합",
      "원소의 개수"
    ],
    "content": "두 집합 $A=\\{x \\mid x\\text{는 } 24\\text{ 이하의 } 4\\text{의 양의 배수}\\}$, $B=\\{x \\mid x\\text{는 } 24\\text{의 양의 약수}\\}$에 대하여 $n((A-B)\\cup(B-A))$의 값을 구하는 풀이 과정과 답을 쓰시오. [4점]",
    "choices": [],
    "answer": "$6$",
    "solution": "두 집합 $A, B$를 원소나열법으로 나타내면\n$$A=\\{4,8,12,16,20,24\\}, \\quad B=\\{1,2,3,4,6,8,12,24\\}$$\n따라서 $A-B=\\{16,20\\}$, $B-A=\\{1,2,3,6\\}$이다.\n두 집합 $A-B$와 $B-A$는 서로소이므로\n$$n((A-B)\\cup(B-A))=n(A-B)+n(B-A)=2+4=6$$",
    "questionPlan": {
      "reason": "배수와 약수 집합의 대칭차집합 원소 개수를 구하는 순수 집합 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "원소나열법으로 $A-B$와 $B-A$를 직접 구해 합산하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기준 수를 $24$로 바꾸고 식을 대칭차집합 $n((A-B)\\cup(B-A))$ 표현으로 전환했다.",
    "primaryMethod": "집합 $A$와 $B$의 원소를 나열한 뒤 $A-B$와 $B-A$를 각각 구한다.",
    "decisiveStep": "서로소인 두 차집합의 원소 개수 $2+4=6$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-238",
    "problemTypeKey": "PT_SET_CARDINALITY",
    "templateKey": "TPL_OPERATION_CARDINALITY_COMPOSITE"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "서술형 2",
    "displayNo": "서술형 2",
    "sourceOrdinal": 22,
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
      "포물선의 대칭·평행이동",
      "판별식"
    ],
    "content": "포물선 $y=ax^2$을 $x$축에 대하여 대칭이동한 후, $x$축의 방향으로 $4$만큼, $y$축의 방향으로 $2$만큼 평행이동한 포물선을 $F$라 하자. 두 포물선 $y=ax^2$과 $F$가 오직 한 점에서만 만나도록 하는 양수 $a$의 값을 구하는 풀이 과정과 답을 쓰시오. [5점]",
    "choices": [],
    "answer": "$\\dfrac{1}{4}$",
    "solution": "포물선 $y=ax^2$을 $x$축에 대하여 대칭이동하면 $y=-ax^2$이고, 이를 $x$축의 방향으로 $4$만큼, $y$축의 방향으로 $2$만큼 평행이동한 포물선 $F$의 방정식은\n$$y=-a(x-4)^2+2$$\n두 포물선 $y=ax^2$과 $F$가 오직 한 점에서 만나므로 방정식 $ax^2=-a(x-4)^2+2$가 중근을 가져야 한다.\n식을 정리하면\n$$2ax^2-8ax+16a-2=0 \\implies ax^2-4ax+8a-1=0$$\n$a>0$이므로 판별식 $D$에 대하여 $\\dfrac{D}{4}=(-2a)^2-a(8a-1)=0$이어야 한다.\n$$4a^2-8a^2+a=0 \\implies a(1-4a)=0$$\n$a>0$이므로 $a=\\dfrac{1}{4}$이다.",
    "questionPlan": {
      "reason": "대칭·평행이동된 포물선이 원래 포물선과 한 점에서 만날 조건을 판별식으로 서술하는 순수 도형의 이동 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "이동된 포물선식을 세우고 연립이차방정식의 판별식 $D=0$ 풀이로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동량을 $(4,2)$로 변경해 접하는 양수 계수 $a=\\dfrac{1}{4}$을 구하게 했다.",
    "primaryMethod": "대칭·평행이동한 포물선 $F: y=-a(x-4)^2+2$를 구한다.",
    "decisiveStep": "$ax^2-4ax+8a-1=0$의 판별식 $D/4=0$에서 양수 $a=\\dfrac{1}{4}$을 구한다.",
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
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
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "서술형 3",
    "displayNo": "서술형 3",
    "sourceOrdinal": 23,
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
      "x축에 접하는 원",
      "근과 계수의 관계"
    ],
    "content": "다음 조건을 모두 만족시키는 두 원의 중심을 각각 $A, B$라 할 때, 선분 $AB$의 길이를 구하는 풀이 과정과 답을 쓰시오. [5점]<br>(가) 중심이 직선 $y=x-2$ 위에 있다.<br>(나) $x$축에 접한다.<br>(다) 점 $(5,2)$를 지난다.",
    "choices": [],
    "answer": "$4\\sqrt{6}$",
    "solution": "조건 (가)에 의하여 원의 중심을 $(a, a-2)$라 하면, 조건 (나)에 의하여 $x$축에 접하므로 반지름의 길이는 $|a-2|$이다.\n따라서 원의 방정식은 $(x-a)^2+(y-a+2)^2=(a-2)^2$이다.\n조건 (다)에 의하여 점 $(5,2)$를 지나므로\n$$(5-a)^2+(2-a+2)^2=(a-2)^2$$\n$$(a^2-10a+25)+(a^2-8a+16)=a^2-4a+4 \\implies a^2-14a+37=0$$\n이 이차방정식의 두 실근을 $a_1, a_2$라 하면 근과 계수의 관계에 의하여 $a_1+a_2=14$, $a_1a_2=37$이다.\n두 중심 $A(a_1, a_1-2)$, $B(a_2, a_2-2)$ 사이의 거리 $\\overline{AB}$는\n$$\\overline{AB}=\\sqrt{(a_1-a_2)^2+(a_1-a_2)^2}=\\sqrt{2}|a_1-a_2|$$\n여기서 $(a_1-a_2)^2=(a_1+a_2)^2-4a_1a_2=14^2-4\\cdot 37=196-148=48$이므로\n$$\\overline{AB}=\\sqrt{2\\cdot 48}=4\\sqrt{6}$$",
    "questionPlan": {
      "reason": "직선 위 중심이고 $x$축에 접하며 정점을 지나는 두 원의 중심 사이 거리를 구하는 순수 원의 방정식 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "원의 방정식 대입 후 근과 계수의 관계로 두 근의 차를 구해 거리를 계산하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "접하는 축을 $y$축에서 $x$축으로 바꾸고 근과 계수의 관계로 $\\overline{AB}=4\\sqrt{6}$을 구하게 했다.",
    "primaryMethod": "중심 $(a,a-2)$, 반지름 $|a-2|$인 원에 $(5,2)$를 대입해 $a^2-14a+37=0$을 얻는다.",
    "decisiveStep": "근과 계수의 관계로 $(a_1-a_2)^2=48$을 구해 $\\overline{AB}=\\sqrt{2}|a_1-a_2|=4\\sqrt{6}$을 계산한다.",
    "crossConceptKeys": [
      "CC_ROOT_COEFFICIENT",
      "CC_DISTANCE_BETWEEN_POINTS"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-217",
    "problemTypeKey": "PT_CIRCLE_EQUATION",
    "templateKey": "TM_CIRCLE_CENTER_RADIUS"
  },
  {
    "id": 24,
    "sourceQid": "24",
    "sourceQuestionNo": "서술형 4",
    "displayNo": "서술형 4",
    "sourceOrdinal": 24,
    "points": 6.0,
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
    "category": "함수",
    "tags": [
      "서술형",
      "이차함수",
      "접선",
      "삼각형 넓이의 최댓값"
    ],
    "content": "다음 그림과 같이 점 $C$가 이차함수 $y=-x^2+6x-5$의 그래프 위의 두 점 $A(1,0)$, $B(4,3)$ 사이를 움직일 때, 세 점 $A, B, C$를 꼭짓점으로 하는 삼각형 $ABC$의 넓이의 최댓값을 구하는 풀이 과정과 답을 쓰시오. [6점]",
    "choices": [],
    "answer": "$\\dfrac{27}{8}$",
    "solution": "두 점 $A(1,0)$, $B(4,3)$을 지나는 직선 $AB$의 기울기는 $\\dfrac{3-0}{4-1}=1$이고 방정식은 $x-y-1=0$이며, 선분 $AB$의 길이는 $\\overline{AB}=\\sqrt{(4-1)^2+(3-0)^2}=3\\sqrt{2}$이다.\n삼각형 $ABC$의 넓이가 최대가 되려면 점 $C$에서의 접선이 직선 $AB$와 평행해야 하므로 접선의 방정식을 $y=x+k$라 두자.\n$-x^2+6x-5=x+k \\implies x^2-5x+5+k=0$이 중근을 가져야 하므로 판별식 $D=25-4(5+k)=0 \\implies k=\\dfrac{5}{4}$이다.\n(이때 접점의 $x$좌표는 $\\dfrac{5}{2}$로 $1<\\dfrac{5}{2}<4$를 만족한다.)\n두 평행선 $x-y-1=0$과 $x-y+\\dfrac{5}{4}=0$ 사이의 거리, 즉 높이의 최댓값 $h$는\n$$h=\\dfrac{\\left|\\dfrac{5}{4}-(-1)\\right|}{\\sqrt{1^2+(-1)^2}}=\\dfrac{9}{4\\sqrt{2}}$$\n따라서 삼각형 $ABC$의 넓이의 최댓값은 $\\dfrac{1}{2}\\cdot 3\\sqrt{2}\\cdot\\dfrac{9}{4\\sqrt{2}}=\\dfrac{27}{8}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "multi-curve-figure-v1",
      "planPath": "26_강남여고_2학기_중간_고1_유사5_plans/q24-problem.plan.json"
    },
    "solutionPlan": {
      "reason": "직선 $AB$에 평행한 접선의 판별식으로 $k$를 구한 뒤 평행선 거리로 최대 넓이를 계산하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "포물선 식과 두 점 $A, B$를 바꾸어 접점의 $x$좌표가 분수 $\\dfrac{5}{2}$일 때 최대 넓이 $\\dfrac{27}{8}$을 구하게 했다.",
    "primaryMethod": "직선 $AB: x-y-1=0$에 평행한 포물선 접선 $y=x+\\dfrac{5}{4}$를 판별식으로 구한다.",
    "decisiveStep": "두 평행선 사이 거리 $h=\\dfrac{9}{4\\sqrt{2}}$를 구해 최대 넓이 $\\dfrac{27}{8}$을 계산한다.",
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_POINT_LINE_DISTANCE",
      "CC_TRIANGLE_AREA"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "image": "assets/images/26_강남여고_2학기_중간_고1_유사5/q24-problem.svg",
    "rpmPrimaryRecordId": "H1-RPM-209",
    "problemTypeKey": "PT_COORD_CENTROID",
    "templateKey": "TPL_CENTROID_APPLICATION"
  }
];
