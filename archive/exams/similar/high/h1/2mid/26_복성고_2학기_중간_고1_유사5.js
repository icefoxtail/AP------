window.examTitle = "26_복성고_2학기_중간_고1_유사5";
window.examDisplayTitle = "2026 복성고 2학기 중간고사 고1 수학 유사5";
window.examMeta = {
  "stem": "26_복성고_2학기_중간_고1_유사5",
  "sourceArchiveFile": "original/high/h1/2mid/26_복성고_2학기_중간_고1_기출.js",
  "examFolder": "2mid",
  "grade": "고1",
  "curriculum": "2022",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 5,
  "questionCount": 22,
  "totalScore": 100.0,
  "ans_seq": [
    2,
    5,
    4,
    2,
    1,
    4,
    2,
    4,
    3,
    1,
    3,
    5,
    3,
    2,
    4,
    5,
    1,
    1,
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
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-02",
    "subUnitKey": "H22-C2-02-LINE_EQUATION",
    "conceptClusterKey": "H22-C2-02-LINE_EQUATION",
    "category": "직선의 방정식",
    "tags": [
      "직선의 방정식",
      "x절편",
      "y절편"
    ],
    "content": "두 점 $(-3,5)$, $(3,-1)$을 지나는 직선의 $x$절편과 $y$절편의 합은? [3.6점]",
    "choices": [
      "$2$",
      "$4$",
      "$6$",
      "$8$",
      "$10$"
    ],
    "answer": "②",
    "solution": "두 점 $(-3,5)$, $(3,-1)$을 지나는 직선의 기울기는 $\\dfrac{-1-5}{3-(-3)}=-1$이다.\n점 $(3,-1)$을 지나므로 직선의 방정식은 $y-(-1)=-(x-3) \\implies y=-x+2$이다.\n이 직선의 $x$절편은 $2$, $y$절편은 $2$이므로 합은 $2+2=4$이다.",
    "questionPlan": {
      "reason": "두 점을 지나는 직선의 $x$절편과 $y$절편의 합을 구하는 순수 직선 방정식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "기울기와 직선의 방정식을 구한 뒤 두 절편을 더하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$y$절편만 구하던 문항을 $x$절편과 $y$절편의 합을 구하도록 확장했다.",
    "primaryMethod": "두 점을 지나는 직선의 방정식 $y=-x+2$를 구한다.",
    "decisiveStep": "$x$절편 $2$와 $y$절편 $2$의 합 $4$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-211",
    "problemTypeKey": "PT_LINE_EQUATION",
    "templateKey": "TPL_LINE_TWO_POINTS"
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
    "standardUnitKey": "H22-C2-05",
    "subUnitKey": "H22-C2-05-CORE",
    "conceptClusterKey": "H22-C2-05-CORE",
    "category": "집합",
    "tags": [
      "집합의 표현",
      "포함 관계",
      "차집합"
    ],
    "content": "두 집합 $A=\\{x\\mid x\\text{는 } 15\\text{ 이하의 } 3\\text{의 양의 배수}\\}$, $B=\\{3,6,9,12,15,18\\}$에 대하여 &lt;보기&gt;에서 옳은 것만을 있는 대로 고른 것은? [3.6점]<br>&lt;보기&gt;<br>ㄱ. $\\{3,6\\}\\in A$<br>ㄴ. $n(A)=5$<br>ㄷ. $A\\subset B$<br>ㄹ. $B-A=\\{18\\}$",
    "choices": [
      "ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄷ, ㄹ",
      "ㄴ, ㄷ, ㄹ"
    ],
    "answer": "⑤",
    "solution": "집합 $A=\\{3,6,9,12,15\\}$이다.\nㄱ. $\\{3,6\\}$은 $A$의 부분집합이므로 $\\{3,6\\}\\subset A$이지 $\\{3,6\\}\\in A$가 아니다. (거짓)\nㄴ. $A$의 원소는 $3,6,9,12,15$의 $5$개이므로 $n(A)=5$이다. (참)\nㄷ. $A$의 모든 원소가 $B$에 속하므로 $A\\subset B$이다. (참)\nㄹ. $B-A=\\{3,6,9,12,15,18\\}-\\{3,6,9,12,15\\}=\\{18\\}$이다. (참)\n따라서 옳은 것은 ㄴ, ㄷ, ㄹ이다.",
    "questionPlan": {
      "reason": "배수 집합과 유한집합의 원소 개수, 포함 관계, 차집합을 판별하는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "조건제시법 집합 $A$를 원소나열법으로 나타낸 뒤 네 보기를 판정하는 순수 논리 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "배수 집합과 새로운 유한집합 $B$로 기호 판별과 차집합을 점검하게 했다.",
    "primaryMethod": "$A=\\{3,6,9,12,15\\}$를 구하고 $\\in$과 $\\subset$, $n(A)$, $B-A$를 차례로 판별한다.",
    "decisiveStep": "ㄴ, ㄷ, ㄹ이 참이고 ㄱ만 거짓임을 확인한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-232",
    "problemTypeKey": "PT_SET_CARDINALITY",
    "templateKey": "TPL_SET_CARDINALITY_DIRECT"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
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
      "점과 직선 사이의 거리"
    ],
    "content": "점 $(2,-1)$과 직선 $y=-3x+2a$ 사이의 거리가 $\\sqrt{10}$일 때, 양수 $a$의 값은? [3.7점]",
    "choices": [
      "$\\dfrac{9}{2}$",
      "$\\dfrac{11}{2}$",
      "$\\dfrac{13}{2}$",
      "$\\dfrac{15}{2}$",
      "$\\dfrac{17}{2}$"
    ],
    "answer": "④",
    "solution": "점 $(2,-1)$과 직선 $3x+y-2a=0$ 사이의 거리가 $\\sqrt{10}$이므로\n$$\\dfrac{|3\\cdot 2+(-1)-2a|}{\\sqrt{3^2+1^2}}=\\sqrt{10} \\implies |5-2a|=10$$\n따라서 $5-2a=10$ 또는 $5-2a=-10$이므로 $a=-\\dfrac{5}{2}$ 또는 $a=\\dfrac{15}{2}$이다.\n$a>0$이므로 $a=\\dfrac{15}{2}$이다.",
    "questionPlan": {
      "reason": "점과 직선 사이의 거리 공식으로 양수 상수 $a$를 구하는 순수 직선 방정식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "점-직선 거리 공식 적용 후 절댓값 방정식 풀이만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점 좌표와 직선 기울기, 거리를 새롭게 설정해 양수 상수 $a=\\dfrac{15}{2}$를 구하게 했다.",
    "primaryMethod": "점 $(2,-1)$과 직선 $3x+y-2a=0$ 사이의 거리 식을 세운다.",
    "decisiveStep": "$|5-2a|=10$에서 $a>0$인 근 $\\dfrac{15}{2}$를 구한다.",
    "crossConceptKeys": [],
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
    "standardUnitKey": "H22-C2-04",
    "subUnitKey": "H22-C2-04-CORE",
    "conceptClusterKey": "H22-C2-04-CORE",
    "category": "도형의 이동",
    "tags": [
      "직선의 평행이동"
    ],
    "content": "직선 $2x+y-3=0$을 $x$축의 방향으로 $-2$만큼, $y$축의 방향으로 $a$만큼 평행이동한 직선이 점 $(1,4)$를 지날 때, 실수 $a$의 값은? [3.7점]",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "②",
    "solution": "직선 $2x+y-3=0$을 $x$축의 방향으로 $-2$만큼, $y$축의 방향으로 $a$만큼 평행이동한 직선의 방정식은\n$$2(x+2)+(y-a)-3=0 \\implies 2x+y+1-a=0$$\n이 직선이 점 $(1,4)$를 지나므로 $2\\cdot 1+4+1-a=0 \\implies a=7$이다.",
    "questionPlan": {
      "reason": "직선의 평행이동 후 정점을 지날 조건으로 이동량 $a$를 구하는 순수 도형의 이동 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "평행이동한 직선식에 점 $(1,4)$를 대입하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "미지수의 위치를 $y$축 방향 이동량 $a$로 옮겨 부호 대입을 점검하게 했다.",
    "primaryMethod": "평행이동한 직선 $2(x+2)+(y-a)-3=0$을 세운다.",
    "decisiveStep": "점 $(1,4)$를 대입해 $a=7$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL"
    ],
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
      "수직선 위의 거리",
      "두 점 사이의 거리"
    ],
    "content": "수직선 위의 두 점 $A(a)$, $B(-3)$ 사이의 거리가 $8$이고, 좌표평면 위의 두 점 $C(2,-5)$, $D(-1,3)$ 사이의 거리가 $b$일 때, $a^2+b^2$의 값은? (단, $a>0$이다.) [3.8점]",
    "choices": [
      "$98$",
      "$99$",
      "$100$",
      "$101$",
      "$102$"
    ],
    "answer": "①",
    "solution": "수직선 위의 두 점 $A(a)$, $B(-3)$ 사이의 거리가 $8$이므로 $|a-(-3)|=8$, 즉 $|a+3|=8$이다.\n$a>0$이므로 $a+3=8 \\implies a=5$이다.\n좌표평면 위의 두 점 $C(2,-5)$, $D(-1,3)$ 사이의 거리가 $b$이므로\n$$b^2=(-1-2)^2+(3-(-5))^2=(-3)^2+8^2=9+64=73$$\n따라서 $a^2+b^2=5^2+73=25+73=98$이다.",
    "questionPlan": {
      "reason": "수직선과 좌표평면 위의 두 점 사이 거리를 각각 구해 제곱합을 계산하는 순수 좌표 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "일차원 거리 $|a+3|=8$과 이차원 거리 공식 적용만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부호 조건을 $a>0$으로 바꾸고 좌표를 새로 설정해 $a^2+b^2=98$을 구하게 했다.",
    "primaryMethod": "$|a+3|=8$과 $a>0$에서 $a=5$를 구한다.",
    "decisiveStep": "두 점 $C, D$ 사이 거리의 제곱 $b^2=73$을 구해 $a^2+b^2=98$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-204",
    "problemTypeKey": "PT_COORD_DISTANCE",
    "templateKey": "TPL_COORD_DISTANCE_DIRECT"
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
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-02",
    "subUnitKey": "H22-C2-02-RELATION",
    "conceptClusterKey": "H22-C2-02-RELATION",
    "category": "직선의 방정식",
    "tags": [
      "두 직선의 평행",
      "두 직선의 수직"
    ],
    "content": "직선 $2x-5y+1=0$과 직선 $ax-10y+7=0$이 서로 평행하고, 직선 $4x+3y-2=0$과 직선 $6x-by+5=0$이 서로 수직일 때, $ab$의 값은? [3.8점]",
    "choices": [
      "$20$",
      "$24$",
      "$28$",
      "$32$",
      "$36$"
    ],
    "answer": "④",
    "solution": "두 직선 $2x-5y+1=0$과 $ax-10y+7=0$이 서로 평행하므로\n$$\\dfrac{2}{a}=\\dfrac{-5}{-10}\\ne\\dfrac{1}{7} \\implies \\dfrac{2}{a}=\\dfrac{1}{2} \\implies a=4$$\n두 직선 $4x+3y-2=0$과 $6x-by+5=0$이 서로 수직이므로\n$$4\\cdot 6+3\\cdot(-b)=0 \\implies 24-3b=0 \\implies b=8$$\n따라서 $ab=4\\cdot 8=32$이다.",
    "questionPlan": {
      "reason": "평행 조건과 수직 조건에서 각각의 계수를 구해 곱을 계산하는 순수 직선 방정식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "일반형 직선의 평행비와 수직 내적 조건 풀이만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행과 수직 계수 조건을 새로운 직선쌍으로 구성해 $ab=32$를 구하게 했다.",
    "primaryMethod": "평행 조건 $\\dfrac{2}{a}=\\dfrac{-5}{-10}$에서 $a=4$를 구한다.",
    "decisiveStep": "수직 조건 $24-3b=0$에서 $b=8$을 구해 $ab=32$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-212",
    "problemTypeKey": "PT_LINE_RELATION",
    "templateKey": "TPL_RELATION_PARALLEL_PARAMETER"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 3.9,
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
      "이차함수의 그래프",
      "선분의 내분점"
    ],
    "content": "이차함수 $f(x)=-x^2+6x-9$의 그래프가 $x$축과 만나는 점을 $A$, $y$축과 만나는 점을 $B$라 하자. 점 $C(a,b)$가 선분 $AB$를 $2:1$로 내분할 때, $\\dfrac{b}{a}$의 값은? [3.9점]",
    "choices": [
      "$-8$",
      "$-6$",
      "$-4$",
      "$-3$",
      "$-2$"
    ],
    "answer": "②",
    "solution": "이차함수 $f(x)=-x^2+6x-9=-(x-3)^2$의 그래프가 $x$축과 만나는 점은 $A(3,0)$이고, $y$축과 만나는 점은 $B(0,-9)$이다.\n선분 $AB$를 $2:1$로 내분하는 점 $C(a,b)$의 좌표는\n$$a=\\dfrac{2\\cdot 0+1\\cdot 3}{2+1}=1, \\quad b=\\dfrac{2\\cdot(-9)+1\\cdot 0}{2+1}=-6$$\n따라서 $\\dfrac{b}{a}=\\dfrac{-6}{1}=-6$이다.",
    "questionPlan": {
      "reason": "포물선이 좌표축에 접하고 만나는 두 점의 내분점 좌표를 구하는 순수 좌표 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "완전제곱식으로 $x$절편을 구하고 $y$절편과의 $2:1$ 내분점을 계산하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부호가 바뀐 이차함수와 $2:1$ 내분 비율로 음수 비율 $\\dfrac{b}{a}=-6$을 구하게 했다.",
    "primaryMethod": "$f(x)=-(x-3)^2$에서 $A(3,0)$과 $B(0,-9)$를 구한다.",
    "decisiveStep": "선분 $AB$의 $2:1$ 내분점 $C(1,-6)$에서 $\\dfrac{b}{a}=-6$을 계산한다.",
    "crossConceptKeys": [
      "CC_QUADRATIC_GRAPH"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-206",
    "problemTypeKey": "PT_COORD_SECTION",
    "templateKey": "TPL_SECTION_INTERNAL"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4.1,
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
      "점과 직선 사이의 거리"
    ],
    "content": "원 $x^2+y^2=5$ 밖의 점 $(3,1)$에서 이 원에 그은 두 접선 중 기울기가 음수인 접선이 점 $(a,-3)$을 지날 때, 상수 $a$의 값은? [4.1점]",
    "choices": [
      "$8$",
      "$9$",
      "$10$",
      "$11$",
      "$12$"
    ],
    "answer": "④",
    "solution": "점 $(3,1)$을 지나고 기울기가 $m$인 접선의 방정식을 $y-1=m(x-3)$, 즉 $mx-y-3m+1=0$이라 하자.\n원의 중심 $(0,0)$에서 이 직선까지의 거리가 반지름 $\\sqrt{5}$와 같으므로\n$$\\dfrac{|-3m+1|}{\\sqrt{m^2+1}}=\\sqrt{5} \\implies 9m^2-6m+1=5m^2+5$$\n$$4m^2-6m-4=0 \\implies (2m+1)(m-2)=0$$\n기울기가 음수인 접선은 $m=-\\dfrac{1}{2}$이므로 방정식은 $y-1=-\\dfrac{1}{2}(x-3) \\implies x+2y-5=0$이다.\n이 접선이 점 $(a,-3)$을 지나므로 $a+2(-3)-5=0 \\implies a=11$이다.",
    "questionPlan": {
      "reason": "원 밖의 점에서 그은 두 접선 중 음수 기울기 접선이 지나는 점의 $x$좌표를 구하는 순수 원의 방정식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "중심-직선 거리 등식으로 접선 기울기를 구한 뒤 점 좌표를 대입하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수 기울기 접선 조건을 명시하고 새로운 원과 정점으로 $a=11$을 구하게 했다.",
    "primaryMethod": "점 $(3,1)$을 지나는 접선 기울기 $m$에 대해 거리 $\\sqrt{5}$ 조건으로 $m=-\\dfrac{1}{2}$을 구한다.",
    "decisiveStep": "접선 $x+2y-5=0$에 $(a,-3)$을 대입해 $a=11$을 구한다.",
    "crossConceptKeys": [
      "CC_POINT_LINE_DISTANCE"
    ],
    "conditionKeys": [
      "COND_NEGATIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-222",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_GIVEN_SLOPE"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.2,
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
      "직선의 개형과 부호",
      "사분면",
      "수직 조건"
    ],
    "content": "세 상수 $a, b, c$에 대하여 직선 $ax+by+c=0$이 아래 그림과 같을 때, &lt;보기&gt;에서 옳은 것만을 있는 대로 고른 것은? [4.2점]<br>&lt;보기&gt;<br>ㄱ. $ac>0$이다.<br>ㄴ. 직선 $cx+ay+b=0$은 제$2$사분면을 지난다.<br>ㄷ. $2a=-5b$이면 직선 $ax+by+c=0$은 직선 $2x+5y-1=0$과 수직이다.",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "③",
    "solution": "그림에서 직선 $ax+by+c=0$, 즉 $y=-\\dfrac{a}{b}x-\\dfrac{c}{b}$의 기울기는 양수이고 $y$절편은 음수이므로\n$$-\\dfrac{a}{b}>0 \\implies ab<0, \\quad -\\dfrac{c}{b}<0 \\implies bc>0$$\n따라서 $a$와 $c$는 서로 다른 부호이므로 $ac<0$이다.\nㄱ. $ac<0$이므로 거짓이다.\nㄴ. 직선 $cx+ay+b=0$, 즉 $y=-\\dfrac{c}{a}x-\\dfrac{b}{a}$에서 $ac<0, ab<0$이므로 기울기 $-\\dfrac{c}{a}>0$, $y$절편 $-\\dfrac{b}{a}>0$이다. 따라서 제$1,2,3$사분면을 지나므로 제$2$사분면을 지난다. (참)\nㄷ. $2a=-5b$이면 직선 $ax+by+c=0$의 기울기는 $-\\dfrac{a}{b}=\\dfrac{5}{2}$이고, 직선 $2x+5y-1=0$의 기울기는 $-\\dfrac{2}{5}$이므로 곱이 $-1$이 되어 서로 수직이다. (참)\n따라서 옳은 것은 ㄴ, ㄷ이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "multi-curve-figure-v1",
      "planPath": "26_복성고_2학기_중간_고1_유사5_plans/q09-problem.plan.json"
    },
    "solutionPlan": {
      "reason": "그래프의 기울기와 $y$절편 부호로부터 $ab<0, bc>0, ac<0$을 도출해 보기를 판정하는 순수 수식·논리 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선 그래프의 사분면 통과 형태와 계수 순환 직선 $cx+ay+b=0$을 새로 구성해 부호 판별을 수행하게 했다.",
    "primaryMethod": "기울기 $-\\dfrac{a}{b}>0$과 $y$절편 $-\\dfrac{c}{b}<0$에서 $ab<0, bc>0, ac<0$을 구한다.",
    "decisiveStep": "ㄴ의 기울기와 $y$절편이 모두 양수임과 ㄷ의 기울기 곱 $-1$을 확인한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "image": "assets/images/26_복성고_2학기_중간_고1_유사5/q09-problem.svg",
    "rpmPrimaryRecordId": "H1-RPM-210",
    "problemTypeKey": "PT_LINE_EQUATION",
    "templateKey": "TPL_LINE_POINT_SLOPE"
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
    "standardUnitKey": "H22-C2-03",
    "subUnitKey": "H22-C2-03-CIRCLE_EQUATION",
    "conceptClusterKey": "H22-C2-03-CIRCLE_EQUATION",
    "category": "원의 방정식",
    "tags": [
      "원이 될 조건",
      "정수 최댓값과 최솟값"
    ],
    "content": "방정식 $x^2+y^2-6x-2ky+2k^2-8k+1=0$이 나타내는 도형이 원이 되도록 하는 정수 $k$ 중 최댓값을 $M$, 최솟값을 $m$이라 할 때, $M-m$의 값은? [4.3점]",
    "choices": [
      "$8$",
      "$9$",
      "$10$",
      "$11$",
      "$12$"
    ],
    "answer": "①",
    "solution": "주어진 방정식을 표준형으로 변형하면\n$$(x-3)^2+(y-k)^2=9+k^2-(2k^2-8k+1)=-k^2+8k+8$$\n이 방정식이 원을 나타내려면 $-k^2+8k+8>0$, 즉 $k^2-8k-8<0$이어야 한다.\n$(k-4)^2<24$에서 $4-2\\sqrt{6}<k<4+2\\sqrt{6}$이고, $4<\\sqrt{24}<5$이므로 정수 $k$의 범위는 $0\\le k\\le 8$이다.\n따라서 최댓값 $M=8$, 최솟값 $m=0$이므로 $M-m=8-0=8$이다.",
    "questionPlan": {
      "reason": "매개변수 $k$를 포함한 이차방정식이 원을 나타낼 조건에서 정수 최댓값과 최솟값의 차를 구하는 순수 원의 방정식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "표준형 변형 후 이차부등식 해의 정수 끝점 비교로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수항과 일차항 계수를 새로 설계해 $(k-4)^2<24$에서 $M-m=8$을 구하게 했다.",
    "primaryMethod": "표준형 우변 $-k^2+8k+8>0$에서 $(k-4)^2<24$를 얻는다.",
    "decisiveStep": "$4<2\\sqrt{6}<5$를 이용해 정수 $0\\le k\\le 8$을 구하고 $M-m=8$을 계산한다.",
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
    "standardUnitKey": "H22-C2-04",
    "subUnitKey": "H22-C2-04-CORE",
    "conceptClusterKey": "H22-C2-04-CORE",
    "category": "도형의 이동",
    "tags": [
      "대칭이동",
      "삼각형의 둘레 최솟값"
    ],
    "content": "두 점 $A(2,5)$, $B(5,9)$와 직선 $y=x$ 위의 점 $P$에 대하여 삼각형 $APB$의 둘레의 길이의 최솟값은? [4.3점]",
    "choices": [
      "$10$",
      "$11$",
      "$12$",
      "$13$",
      "$14$"
    ],
    "answer": "③",
    "solution": "두 점 $A(2,5)$, $B(5,9)$ 사이의 거리는 $\\overline{AB}=\\sqrt{(5-2)^2+(9-5)^2}=\\sqrt{9+16}=5$이다.\n점 $A(2,5)$를 직선 $y=x$에 대하여 대칭이동한 점을 $A'(5,2)$라 하면 $\\overline{AP}=\\overline{A'P}$이므로\n$$\\overline{AP}+\\overline{BP}=\\overline{A'P}+\\overline{BP}\\ge\\overline{A'B}=\\sqrt{(5-5)^2+(9-2)^2}=7$$\n따라서 삼각형 $APB$의 둘레의 길이의 최솟값은 $5+7=12$이다.",
    "questionPlan": {
      "reason": "직선 $y=x$ 위의 동점 $P$에 대해 삼각형 $APB$ 둘레의 최솟값을 구하는 순수 도형의 이동 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "선분 $AB$ 길이와 대칭점 $A'(5,2)$에서 $B(5,9)$까지의 거리 합산으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "피타고라스 수 조합을 새로 구성해 정수 둘레 최솟값 $12$를 도출하게 했다.",
    "primaryMethod": "$\\overline{AB}=5$와 $y=x$ 대칭점 $A'(5,2)$를 구한다.",
    "decisiveStep": "$\\overline{A'B}=7$을 구해 둘레 최솟값 $5+7=12$를 계산한다.",
    "crossConceptKeys": [
      "CC_DISTANCE_BETWEEN_POINTS"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-228",
    "problemTypeKey": "PT_MOVE_LINE_REFLECTION",
    "templateKey": "TT_LINE_REFLECTION_EQUATION"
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
      "원의 접선",
      "포물선의 접선",
      "사분면"
    ],
    "content": "제$4$사분면에서 원 $x^2+y^2=5$에 접하고 직선 $2x-y+3=0$에 평행한 직선이 포물선 $y=x^2-2ax+5a$에 접할 때, 양수 $a$의 값은? [4.3점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$\\dfrac{7}{2}$",
      "$4$"
    ],
    "answer": "⑤",
    "solution": "직선 $2x-y+3=0$에 평행한 직선의 방정식을 $y=2x+k$ ($2x-y+k=0$)라 하자.\n이 직선이 원 $x^2+y^2=5$에 접하므로 원의 중심 $(0,0)$과 직선 사이의 거리가 $\\sqrt{5}$이다.\n$$\\dfrac{|k|}{\\sqrt{2^2+(-1)^2}}=\\sqrt{5} \\implies |k|=5 \\implies k=\\pm 5$$\n접점이 제$4$사분면 위에 있으므로 $y$절편이 음수인 $k=-5$, 즉 접선의 방정식은 $y=2x-5$이다.\n이 직선이 포물선 $y=x^2-2ax+5a$에 접하므로 방정식 $x^2-2ax+5a=2x-5$, 즉 $x^2-2(a+1)x+5(a+1)=0$의 판별식 $D=0$이어야 한다.\n$$\\dfrac{D}{4}=(a+1)^2-5(a+1)=(a+1)(a-4)=0$$\n$a>0$이므로 $a=4$이다.",
    "questionPlan": {
      "reason": "제4사분면에서 원에 접하는 평행 직선이 이차함수에 접할 때 양수 $a$를 구하는 순수 원·이차함수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "원의 접선 방정식 $y=2x-5$를 구한 뒤 포물선과의 연립방정식 판별식 $D=0$ 풀이로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원 반지름과 포물선 상수항을 새로 설계해 $(a+1)(a-4)=0$에서 $a=4$를 구하게 했다.",
    "primaryMethod": "원 $x^2+y^2=5$에 접하고 기울기가 $2$인 접선 중 제$4$사분면을 지나는 $y=2x-5$를 구한다.",
    "decisiveStep": "$x^2-2(a+1)x+5(a+1)=0$의 판별식 $D/4=0$에서 $a=4$를 구한다.",
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_QUADRANT",
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-222",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_GIVEN_SLOPE"
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.3,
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
      "직선의 대칭이동",
      "도형의 넓이"
    ],
    "content": "직선 $l: 2x-y-6=0$을 직선 $y=x$에 대하여 대칭이동한 직선을 $l'$이라 할 때, 두 직선 $l, l'$과 $x$축 및 $y$축으로 둘러싸인 부분의 넓이는? [4.3점]",
    "choices": [
      "$12$",
      "$15$",
      "$18$",
      "$21$",
      "$24$"
    ],
    "answer": "③",
    "solution": "직선 $l: 2x-y-6=0$의 $x$절편은 $(3,0)$, $y$절편은 $(0,-6)$이다.\n직선 $l$을 직선 $y=x$에 대하여 대칭이동한 직선 $l'$의 방정식은 $2y-x-6=0$, 즉 $x-2y+6=0$이므로 $x$절편은 $(-6,0)$, $y$절편은 $(0,3)$이다.\n두 직선 $l, l'$의 교점은 직선 $y=x$ 위에 있으므로 $2x-x-6=0 \\implies x=6$, 즉 교점은 $P(6,6)$이다.\n두 직선 $l, l'$과 $x$축, $y$축으로 둘러싸인 사각형은 네 점 $O(0,0), A(3,0), P(6,6), B(0,3)$을 꼭짓점으로 하며, 선분 $OP$에 의하여 합동인 두 삼각형 $\\triangle OAP$와 $\\triangle OBP$로 나뉜다.\n따라서 구하는 넓이는 $2\\times\\left(\\dfrac{1}{2}\\cdot 3\\cdot 6\\right)=18$이다.",
    "questionPlan": {
      "reason": "직선과 그 $y=x$ 대칭 직선, 그리고 두 좌표축으로 둘러싸인 사각형의 넓이를 구하는 순수 도형의 이동 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "절편과 교점 $(6,6)$을 구한 뒤 대칭인 두 삼각형 넓이의 합 계산만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선식을 $2x-y-6=0$으로 바꾸어 교점 $(6,6)$과 두 합동 삼각형 넓이 $18$을 구하게 했다.",
    "primaryMethod": "$l'$의 방정식 $x-2y+6=0$과 교점 $P(6,6)$을 구한다.",
    "decisiveStep": "네 점 $(0,0),(3,0),(6,6),(0,3)$ 사각형을 두 삼각형으로 나누어 넓이 $18$을 계산한다.",
    "crossConceptKeys": [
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
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.4,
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
      "포함·배제의 원리",
      "서로소"
    ],
    "content": "$1$부터 $1200$까지의 자연수 중 $1200$과 서로소인 자연수의 개수는? [4.4점]",
    "choices": [
      "$300$",
      "$320$",
      "$340$",
      "$360$",
      "$380$"
    ],
    "answer": "②",
    "solution": "$1200=2^4\\times 3\\times 5^2$이므로 $1200$과 서로소인 자연수는 $2, 3, 5$의 배수가 모두 아닌 수이다.\n$1$부터 $1200$까지의 자연수 전체의 집합을 $U$, $2, 3, 5$의 배수의 집합을 각각 $A, B, C$라 하면\n$n(A)=600$, $n(B)=400$, $n(C)=240$,\n$n(A\\cap B)=200$, $n(B\\cap C)=80$, $n(C\\cap A)=120$, $n(A\\cap B\\cap C)=40$이다.\n따라서 $2, 3, 5$의 배수 중 적어도 하나에 해당하는 수의 개수는\n$$n(A\\cup B\\cup C)=600+400+240-(200+80+120)+40=880$$\n그러므로 $1200$과 서로소인 자연수의 개수는 $1200-880=320$이다.",
    "questionPlan": {
      "reason": "소인수가 3개인 수 $1200$과 서로소인 자연수의 개수를 세 집합의 합집합 원소 개수 공식으로 구하는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "소인수분해 후 세 집합의 포함·배제 원리 적용만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "소인수 $2$개($1728$)에서 소인수 $3$개($1200=2^4\\cdot 3\\cdot 5^2$)로 확장해 3집합 합집합 공식을 쓰게 했다.",
    "primaryMethod": "$1200=2^4\\times 3\\times 5^2$에서 $2, 3, 5$의 배수 집합 $A, B, C$를 설정한다.",
    "decisiveStep": "세 집합의 합집합 원소 개수 $880$을 구해 $1200-880=320$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL"
    ],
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
    "points": 4.4,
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
      "합집합의 원소의 개수",
      "최댓값과 최솟값"
    ],
    "content": "어느 고등학교 학생들을 대상으로 과학 탐구 체험 장소를 대전과 광주 중 한 곳 이상 선택하는 설문조사를 실시하였다. 대전을 선택한 학생이 $75$명, 광주를 선택한 학생이 $110$명, 대전과 광주를 모두 선택한 학생이 $25$명 이상일 때, 대전과 광주 중 적어도 한 곳을 선택한 학생 수의 최댓값을 $M$, 최솟값을 $m$이라 하자. $M-m$의 값은? [4.4점]",
    "choices": [
      "$35$",
      "$40$",
      "$45$",
      "$50$",
      "$55$"
    ],
    "answer": "④",
    "solution": "대전을 선택한 학생의 집합을 $A$, 광주를 선택한 학생의 집합을 $B$라 하면 $n(A)=75, n(B)=110$이고 $n(A\\cap B)\\ge 25$이다.\n또 $n(A\\cap B)\\le\\min(75, 110)=75$이므로 $25\\le n(A\\cap B)\\le 75$이다.\n적어도 한 곳을 선택한 학생 수는 $n(A\\cup B)=75+110-n(A\\cap B)=185-n(A\\cap B)$이므로\n최댓값 $M=185-25=160$, 최솟값 $m=185-75=110$이다.\n따라서 $M-m=160-110=50$이다.",
    "questionPlan": {
      "reason": "교집합 원소 수의 하한이 주어졌을 때 합집합 원소 수의 최댓값과 최솟값의 차를 구하는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "교집합 범위 $25\\le n(A\\cap B)\\le 75$에서 합집합 범위를 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지역·인원·교집합 하한 조건을 새로 설정해 $M-m=50$을 구하게 했다.",
    "primaryMethod": "$25\\le n(A\\cap B)\\le 75$의 범위를 먼저 잡는다.",
    "decisiveStep": "$n(A\\cup B)=185-n(A\\cap B)$에서 $M=160, m=110$의 차 $50$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-238",
    "problemTypeKey": "PT_SET_CARDINALITY",
    "templateKey": "TPL_OPERATION_CARDINALITY_COMPOSITE"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.6,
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
      "원소의 합",
      "곱의 최솟값"
    ],
    "content": "전체집합 $U=\\{x\\mid x\\text{는 } 10\\text{ 이하의 자연수}\\}$의 부분집합 $X$에 대하여 $S(X)$를 집합 $X$의 모든 원소의 합이라 하자. 두 부분집합 $A, B$가 $A\\cup B=U$, $A\\cap B=\\{1,4,7,10\\}$을 만족시킬 때, $S(A)\\times S(B)$의 최솟값은? [4.6점]",
    "choices": [
      "$1130$",
      "$1150$",
      "$1170$",
      "$1190$",
      "$1210$"
    ],
    "answer": "⑤",
    "solution": "$S(U)=1+2+\\cdots+10=55$이고 $S(A\\cap B)=1+4+7+10=22$이다.\n$A\\cup B=U$이므로 $S(A)+S(B)=S(U)+S(A\\cap B)=55+22=77$로 일정하다.\n이때 $S(A)\\ge S(A\\cap B)=22$, $S(B)\\ge 22$이므로 $22\\le S(A)\\le 55$이다.\n$S(A)\\times S(B)=S(A)(77-S(A))=-\\left(S(A)-\\dfrac{77}{2}\\right)^2+\\left(\\dfrac{77}{2}\\right)^2$이므로,\n합이 일정한 두 수의 곱은 두 수의 차가 최대일 때, 즉 $S(A)=22, S(B)=55$ (또는 $S(A)=55, S(B)=22$)일 때 최소가 된다.\n(실제로 $A=\\{1,4,7,10\\}, B=U$이면 조건을 만족한다.)\n따라서 $S(A)\\times S(B)$의 최솟값은 $22\\times 55=1210$이다.",
    "questionPlan": {
      "reason": "합집합과 교집합이 주어진 두 집합의 원소 합 곱의 최솟값을 이차함수 성질로 구하는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "일정한 합 $S(A)+S(B)=77$과 범위 $22\\le S(A)\\le 55$에서 곱의 최솟값을 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "전체집합을 $10$ 이하 자연수, 교집합을 등차수열 $\\{1,4,7,10\\}$으로 바꾸어 최솟값 $1210$을 구하게 했다.",
    "primaryMethod": "$S(A)+S(B)=S(U)+S(A\\cap B)=77$이 일정함을 구한다.",
    "decisiveStep": "$22\\le S(A)\\le 55$ 양 끝점 $22\\times 55=1210$이 최솟값임을 구한다.",
    "crossConceptKeys": [
      "CC_QUADRATIC_MIN"
    ],
    "conditionKeys": [
      "COND_NATURAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-238",
    "problemTypeKey": "PT_SET_CARDINALITY",
    "templateKey": "TPL_OPERATION_CARDINALITY_COMPOSITE"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.9,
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
      "차집합"
    ],
    "content": "전체집합 $U$의 세 부분집합 $A, B, C$에 대하여 &lt;보기&gt;에서 항상 옳은 것만을 있는 대로 고른 것은? [4.9점]<br>&lt;보기&gt;<br>ㄱ. $(A-B)-C=A-(B\\cup C)$<br>ㄴ. $(A\\cup B)-C=A\\cup(B-C)$<br>ㄷ. $A-(B-C)=(A-B)-C$",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "①",
    "solution": "각 명제의 진위를 집합의 연산 법칙으로 판별하면 다음과 같다.\nㄱ. $(A-B)-C=(A\\cap B^C)\\cap C^C=A\\cap(B^C\\cap C^C)=A\\cap(B\\cup C)^C=A-(B\\cup C)$ (참)\nㄴ. $(A\\cup B)-C=(A\\cup B)\\cap C^C=(A\\cap C^C)\\cup(B\\cap C^C)=(A-C)\\cup(B-C)$이므로 항상 $A\\cup(B-C)$와 같지는 않다. (반례: $A=C=\\{1\\}, B=\\varnothing$) (거짓)\nㄷ. $A-(B-C)=A\\cap(B\\cap C^C)^C=A\\cap(B^C\\cup C)=(A\\cap B^C)\\cup(A\\cap C)=(A-B)\\cup(A\\cap C)$이므로 $(A-B)-C$와 같지 않다. (반례: $A=C=\\{1\\}, B=\\varnothing$) (거짓)\n따라서 항상 옳은 것은 ㄱ이다.",
    "questionPlan": {
      "reason": "세 집합의 차집합 결합·분배 항등식 성립 여부를 판별하는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "차집합의 교집합 변환과 드모르간·분배법칙, 반례 제시로 완결되는 순수 논리 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "차집합의 결합법칙 오류와 분배 오류를 섞은 새로운 세 보기로 집합 연산 법칙을 판별하게 했다.",
    "primaryMethod": "차집합을 $X\\cap Y^C$로 바꾸어 드모르간 법칙과 결합·분배법칙을 적용한다.",
    "decisiveStep": "ㄱ만 항등식으로 성립하고 ㄴ, ㄷ은 반례가 존재함을 확인한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-240",
    "problemTypeKey": "PT_SET_OPERATION",
    "templateKey": "TPL_DIRECT_MIXED_OPERATION"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 5.0,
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
      "점의 이동",
      "대칭이동",
      "평행이동",
      "선분 길이의 합"
    ],
    "content": "점 $A_1(1,2)$와 자연수 $n$에 대하여 점 $A_{n+1}$을 다음 규칙에 따라 정한다.<br>(가) $a>b$이면 점 $A_{n+1}$은 점 $A_n(a,b)$를 직선 $y=x$에 대하여 대칭이동한 점이다.<br>(나) $a\\le b$이면 점 $A_{n+1}$은 점 $A_n(a,b)$를 $x$축의 방향으로 $3$만큼 평행이동한 점이다.<br>이때 $\\overline{A_1A_2}+\\overline{A_2A_3}+\\cdots+\\overline{A_{16}A_{17}}=p+q\\sqrt{2}$라 할 때, $p+q$의 값은? (단, $p, q$는 유리수이다.) [5.0점]",
    "choices": [
      "$36$",
      "$38$",
      "$40$",
      "$42$",
      "$44$"
    ],
    "answer": "①",
    "solution": "규칙에 따라 점 $A_n$의 좌표를 차례대로 구하면 다음과 같다.\n$A_1(1,2) \\xrightarrow{\\text{(나)}} A_2(4,2)$ ($\\overline{A_1A_2}=3$)\n$A_2(4,2) \\xrightarrow{\\text{(가)}} A_3(2,4)$ ($\\overline{A_2A_3}=2\\sqrt{2}$)\n$A_3(2,4) \\xrightarrow{\\text{(나)}} A_4(5,4)$ ($\\overline{A_3A_4}=3$)\n$A_4(5,4) \\xrightarrow{\\text{(가)}} A_5(4,5)$ ($\\overline{A_4A_5}=\\sqrt{2}$)\n$A_5(4,5) \\xrightarrow{\\text{(나)}} A_6(7,5)$ ($\\overline{A_5A_6}=3$)\n$A_6(7,5) \\xrightarrow{\\text{(가)}} A_7(5,7)$ ($\\overline{A_6A_7}=2\\sqrt{2}$)\n이와 같이 $A_1\\to A_2\\to\\cdots\\to A_{17}$의 $16$번의 이동 중\n홀수 번째 이동 $8$번은 모두 길이 $3$이고,\n짝수 번째 이동 $8$번은 $2\\sqrt{2}$와 $\\sqrt{2}$가 번갈아 $4$번씩 나타난다.\n따라서 총 길이는 $8\\times 3+4\\times(2\\sqrt{2}+\\sqrt{2})=24+12\\sqrt{2}$이므로 $p=24, q=12$이고, $p+q=36$이다.",
    "questionPlan": {
      "reason": "조건 분기 대칭·평행이동 점열에서 인접한 두 점 사이 거리의 합의 규칙성을 찾는 순수 도형의 이동 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "초기 항 나열로 홀수·짝수 번째 이동 거리의 반복 규칙을 파악해 합산하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "시작점을 $(1,2)$, 평행이동량을 $3$으로 바꾸어 대칭이동 거리가 $2\\sqrt{2}$와 $\\sqrt{2}$로 교대하도록 심화했다.",
    "primaryMethod": "$A_1(1,2)$부터 차례로 나열해 홀수 번째 이동 거리 $3$과 짝수 번째 이동 거리 $2\\sqrt{2}, \\sqrt{2}$ 교대 규칙을 찾는다.",
    "decisiveStep": "$16$개 선분의 합 $8\\times 3+4(2\\sqrt{2}+\\sqrt{2})=24+12\\sqrt{2}$에서 $p+q=36$을 구한다.",
    "crossConceptKeys": [
      "CC_DISTANCE_BETWEEN_POINTS"
    ],
    "conditionKeys": [
      "COND_NATURAL"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-229",
    "problemTypeKey": "PT_MOVE_COMPOSITE",
    "templateKey": null
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 5.1,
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
      "원의 방정식",
      "기울기의 최댓값과 최솟값",
      "근과 계수의 관계"
    ],
    "content": "두 점 $A(-3,2)$, $B(3,-6)$에 대하여 점 $C$가 $\\overline{AB}=5\\overline{BC}$를 만족시킨다. 점 $C$가 나타내는 도형의 넓이를 $a\\pi$, 이 도형 위의 임의의 점 $P(b,c)$에 대하여 $\\dfrac{c}{b}$의 최댓값을 $M$, 최솟값을 $m$이라 할 때, $a+M+m$의 값은? [5.1점]",
    "choices": [
      "$-\\dfrac{22}{5}$",
      "$-\\dfrac{18}{5}$",
      "$-\\dfrac{16}{5}$",
      "$-\\dfrac{14}{5}$",
      "$-\\dfrac{12}{5}$"
    ],
    "answer": "③",
    "solution": "두 점 $A(-3,2)$, $B(3,-6)$ 사이의 거리는 $\\overline{AB}=\\sqrt{(3-(-3))^2+(-6-2)^2}=\\sqrt{36+64}=10$이다.\n$\\overline{AB}=5\\overline{BC}$에서 $\\overline{BC}=2$이므로 점 $C$가 나타내는 도형은 중심이 $B(3,-6)$이고 반지름의 길이가 $2$인 원이다.\n따라서 이 원의 넓이는 $4\\pi$이므로 $a=4$이다.\n원 위의 점 $P(b,c)$에 대하여 $\\dfrac{c}{b}=k$라 하면 직선 $y=kx$ ($kx-y=0$)가 이 원과 만나야 하므로 중심 $(3,-6)$과 직선 사이의 거리가 $2$ 이하이어야 한다.\n$$\\dfrac{|3k+6|}{\\sqrt{k^2+1}}\\le 2 \\implies 9k^2+36k+36\\le 4k^2+4 \\implies 5k^2+36k+32\\le 0$$\n이차방정식 $5k^2+36k+32=0$의 두 근이 $M, m$이므로 근과 계수의 관계에 의하여 $M+m=-\\dfrac{36}{5}$이다.\n따라서 $a+M+m=4+\\left(-\\dfrac{36}{5}\\right)=-\\dfrac{16}{5}$이다.",
    "questionPlan": {
      "reason": "두 정점의 거리 비 조건이 원의 자취를 나타냄을 파악하고 원 위 점의 원점 기울기 최대·최소 합을 구하는 순수 원의 방정식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "자취 원 결정 후 직선 $y=kx$와의 접선 조건 이차방정식의 근과 계수의 관계로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "고정점과 원의 중심 $B(3,-6)$을 새로 설정해 자취 원 넓이와 기울기 합이 음수가 되도록 구성했다.",
    "primaryMethod": "$\\overline{AB}=10$에서 $\\overline{BC}=2$인 원의 넓이 $4\\pi$($a=4$)를 구한다.",
    "decisiveStep": "$y=kx$가 원에 접하는 방정식 $5k^2+36k+32=0$에서 $M+m=-\\dfrac{36}{5}$을 구해 $a+M+m=-\\dfrac{16}{5}$를 계산한다.",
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
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "서논술형 1",
    "displayNo": "서논술형 1",
    "sourceOrdinal": 20,
    "points": 4.0,
    "questionType": "서술형",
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
      "서술형",
      "수선의 발",
      "두 직선의 수직"
    ],
    "content": "좌표평면 위의 점 $P(5,2)$에서 직선 $l: ax+by-9=0$ (단, $a, b$는 $5$ 이하의 자연수)에 내린 수선의 발을 $H(x_1, y_1)$이라 하자. 어떤 실수 $k$ ($k\\ne 0$)에 대하여 $x_1-5=2k$, $y_1-2=3k$가 성립할 때, 다음 물음에 답하시오. [4점]<br>1-(1). $a, b$의 값을 풀이과정과 함께 각각 구하시오. (2점)<br>1-(2). 실수 $k$의 값을 풀이과정과 함께 구하시오. (2점)",
    "choices": [],
    "answer": "1-(1) $a=2, b=3$  1-(2) $k=-\\dfrac{7}{13}$",
    "solution": "1-(1) 두 점 $P(5,2)$, $H(x_1,y_1)$을 지나는 직선 $PH$의 기울기는 $\\dfrac{y_1-2}{x_1-5}=\\dfrac{3k}{2k}=\\dfrac{3}{2}$이다.\n직선 $l: ax+by-9=0$의 기울기는 $-\\dfrac{a}{b}$이고 직선 $PH$와 직선 $l$이 서로 수직이므로\n$$\\left(-\\dfrac{a}{b}\\right)\\cdot\\dfrac{3}{2}=-1 \\implies 3a=2b$$\n$a, b$는 $5$ 이하의 자연수이므로 $a=2, b=3$이다.\n1-(2) $H(5+2k, 2+3k)$는 직선 $2x+3y-9=0$ 위의 점이므로 대입하면\n$$2(5+2k)+3(2+3k)-9=0 \\implies 13k+7=0 \\implies k=-\\dfrac{7}{13}$$",
    "questionPlan": {
      "reason": "수선의 발의 방향 조건으로 자연수 계수 직선을 결정하고 매개변수 $k$를 구하는 순수 직선 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "기울기 수직 조건으로 $a, b$를 구한 뒤 직선 대입으로 $k$를 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점 $P$와 수선의 발 방향 $(2k, 3k)$를 새로 설정해 소문항 두 단계를 풀게 했다.",
    "primaryMethod": "직선 $PH$의 기울기 $\\dfrac{3}{2}$과 직선 $l$의 수직 조건에서 $3a=2b$를 얻어 $a=2, b=3$을 구한다.",
    "decisiveStep": "$H(5+2k, 2+3k)$를 $2x+3y-9=0$에 대입해 $k=-\\dfrac{7}{13}$을 구한다.",
    "crossConceptKeys": [
      "CC_PERPENDICULAR_LINES"
    ],
    "conditionKeys": [
      "COND_NATURAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-213",
    "problemTypeKey": "PT_LINE_RELATION",
    "templateKey": "TPL_RELATION_PERPENDICULAR_PARAMETER"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "서논술형 2",
    "displayNo": "서논술형 2",
    "sourceOrdinal": 21,
    "points": 8.0,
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
      "소수의 집합",
      "부분집합의 개수",
      "소인수"
    ],
    "content": "전체집합 $U=\\{x\\mid x\\text{는 } 13\\text{ 이하의 자연수}\\}$의 부분집합 $P=\\{x\\mid x\\text{는 } 13\\text{ 이하의 소수}\\}$에 대하여 다음 조건을 만족시키는 $U$의 부분집합 $X$의 개수를 풀이과정과 함께 구하시오. [8점]<br>(가) $n(X-P)\\times n((P-X)^C)=8$<br>(나) 집합 $X$의 모든 원소들의 곱이 $M$일 때, $M$의 소인수의 개수는 $2$개뿐이다.",
    "choices": [],
    "answer": "$21$",
    "solution": "$P=\\{2,3,5,7,11,13\\}$이므로 $n(P)=6$이고, $U-P=\\{1,4,6,8,9,10,12\\}$이므로 $n(U-P)=7$이다.\n$(P-X)^C=P^C\\cup X=(U-P)\\cup(X\\cap P)$이고 두 집합 $U-P$와 $X\\cap P$는 서로소이므로 $n((P-X)^C)=7+n(X\\cap P)\\ge 7$이다.\n조건 (가)에서 $n(X-P)\\times(7+n(X\\cap P))=8$이고 $7+n(X\\cap P)$는 $7$ 이상인 $8$의 약수이므로 $7+n(X\\cap P)=8$, 즉 $n(X\\cap P)=1$이고 $n(X-P)=1$이다.\n따라서 $X$는 $P$의 원소 $p$ $1$개와 $U-P$의 원소 $q$ $1$개로 이루어진 $2$원소 집합 $\\{p, q\\}$이다.\n조건 (나)에서 $M=p\\cdot q$의 소인수가 $2$개뿐이도록 $q\\in\\{1,4,6,8,9,10,12\\}$별로 가능한 $p\\in P$의 개수를 세면 다음과 같다.\n① $q=1$: $M=p$의 소인수는 $1$개이므로 $0$개\n② $q=4=2^2$: $p\\ne 2$인 $3,5,7,11,13$의 $5$개\n③ $q=6=2\\cdot 3$: $p\\in\\{2,3\\}$의 $2$개\n④ $q=8=2^3$: $p\\ne 2$인 $3,5,7,11,13$의 $5$개\n⑤ $q=9=3^2$: $p\\ne 3$인 $2,5,7,11,13$의 $5$개\n⑥ $q=10=2\\cdot 5$: $p\\in\\{2,5\\}$의 $2$개\n⑦ $q=12=2^2\\cdot 3$: $p\\in\\{2,3\\}$의 $2$개\n따라서 구하는 부분집합 $X$의 개수는 $5+2+5+5+2+2=21$이다.",
    "questionPlan": {
      "reason": "소수 집합과의 여집합 원소 개수 곱 조건과 원소 곱의 소인수 개수 조건을 만족하는 부분집합 개수를 구하는 순수 집합 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "약수 조건으로 $n(X\\cap P)=1, n(X-P)=1$을 구한 뒤 비소수 원소별 소인수 분류로 완결되는 순수 논리 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "전체집합을 $13$ 이하, 곱 조건을 $8$로 바꾸어 $2$원소 집합에서 소인수 $2$개 조건을 분류하게 했다.",
    "primaryMethod": "$n((P-X)^C)=7+n(X\\cap P)\\ge 7$에서 $n(X\\cap P)=1, n(X-P)=1$을 도출한다.",
    "decisiveStep": "$U-P$의 각 원소 $q$에 대해 $p\\cdot q$의 소인수가 $2$개인 $p$의 개수를 세어 $21$을 구한다.",
    "crossConceptKeys": [
      "CC_PRIME_FACTORIZATION"
    ],
    "conditionKeys": [
      "COND_NATURAL"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-238",
    "problemTypeKey": "PT_SET_CARDINALITY",
    "templateKey": "TPL_OPERATION_CARDINALITY_COMPOSITE"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "서논술형 3",
    "displayNo": "서논술형 3",
    "sourceOrdinal": 22,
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
      "집합과 원",
      "원과 직선의 위치 관계",
      "접선"
    ],
    "content": "전체집합 $U=\\{(x,y)\\mid x, y\\text{는 실수}\\}$의 세 부분집합 $A, B, C$가 다음과 같다.<br>$$A=\\{(x,y)\\mid x^2+y^2=12\\}, \\quad B=\\{(x,y)\\mid kx+y-6k=0\\}, \\quad C=\\{(x, 2\\sqrt{2})\\mid x\\text{는 실수}\\}$$<br>$(A\\cup C)\\cap(B\\cup C)=(A\\cap A^C)^C\\cap C$를 만족하도록 하는 모든 실수 $k$의 값의 범위를 풀이과정과 함께 구하시오. [8점]",
    "choices": [],
    "answer": "$k<-\\dfrac{\\sqrt{2}}{2}$ 또는 $k\\ge\\dfrac{\\sqrt{2}}{2}$",
    "solution": "$(A\\cap A^C)^C\\cap C=\\varnothing^C\\cap C=U\\cap C=C$이고, 분배법칙에 의하여 $(A\\cup C)\\cap(B\\cup C)=(A\\cap B)\\cup C$이다.\n따라서 주어진 등식은 $(A\\cap B)\\cup C=C$, 즉 $A\\cap B\\subset C$와 동치이다.\n$A\\cap B$는 원 $x^2+y^2=12$와 직선 $kx+y-6k=0$의 교점의 집합이므로 $A\\cap B\\subset C$이려면 교점이 없거나($A\\cap B=\\varnothing$), 모든 교점의 $y$좌표가 $2\\sqrt{2}$이어야 한다.\n① $A\\cap B=\\varnothing$일 때: 원의 중심 $(0,0)$에서 직선 $kx+y-6k=0$까지의 거리가 반지름 $\\sqrt{12}$보다 커야 하므로\n$$\\dfrac{|-6k|}{\\sqrt{k^2+1}}>\\sqrt{12} \\implies 36k^2>12(k^2+1) \\implies 24k^2>12 \\implies k^2>\\dfrac{1}{2}$$\n즉 $k<-\\dfrac{\\sqrt{2}}{2}$ 또는 $k>\\dfrac{\\sqrt{2}}{2}$이다.\n② $A\\cap B\\ne\\varnothing$이고 $A\\cap B\\subset C$일 때: 원 $x^2+y^2=12$와 직선 $y=2\\sqrt{2}$의 교점은 $(2,2\\sqrt{2})$와 $(-2,2\\sqrt{2})$이다. 직선 $kx+y-6k=0$은 항상 점 $(6,0)$을 지나므로 두 점을 동시에 지날 수 없고, 한 점에서만 만날 때(접할 때)만 $A\\cap B\\subset C$가 된다.\n점 $(2,2\\sqrt{2})$에서의 원의 접선 $2x+2\\sqrt{2}y=12$, 즉 $x+\\sqrt{2}y-6=0$은 점 $(6,0)$을 지나며 이때 $k=\\dfrac{1}{\\sqrt{2}}=\\dfrac{\\sqrt{2}}{2}$이다.\n(점 $(-2,2\\sqrt{2})$에서의 접선 $-2x+2\\sqrt{2}y=12$는 $(6,0)$을 지나지 않고, $k=-\\dfrac{\\sqrt{2}}{2}$일 때의 접점은 $(2,-2\\sqrt{2})\\notin C$이다.)\n따라서 구하는 실수 $k$의 값의 범위는 $k<-\\dfrac{\\sqrt{2}}{2}$ 또는 $k\\ge\\dfrac{\\sqrt{2}}{2}$이다.",
    "questionPlan": {
      "reason": "집합 연산 항등식을 포함 관계 $A\\cap B\\subset C$로 해석해 원과 직선의 교점 부재 및 접점 조건을 푸는 순수 집합·원 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "집합 식 정리 후 원-직선 거리 부등식과 특정 접점 통과 여부 판별만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원 반지름과 정점 $(6,0)$을 새로 설계해 경계 $k=\\dfrac{\\sqrt{2}}{2}$에서만 등호가 성립함을 보이게 했다.",
    "primaryMethod": "$(A\\cup C)\\cap(B\\cup C)=C$에서 $A\\cap B\\subset C$ 조건을 이끌어낸다.",
    "decisiveStep": "$A\\cap B=\\varnothing$ 조건 $k^2>\\dfrac{1}{2}$과 접점 $(2,2\\sqrt{2})\\in C$ 조건 $k=\\dfrac{\\sqrt{2}}{2}$를 합쳐 범위를 구한다.",
    "crossConceptKeys": [
      "CC_SET_OPERATION",
      "CC_POINT_LINE_DISTANCE"
    ],
    "conditionKeys": [
      "COND_REAL"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-219",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_INTERSECTION_COUNT"
  }
];
