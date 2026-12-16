window.examTitle = "26_팔마고_2학기_중간_고1_유사5";
window.examDisplayTitle = "2026 팔마고 2학기 중간고사 고1 수학 유사5";
window.examMeta = {
  "stem": "26_팔마고_2학기_중간_고1_유사5",
  "sourceArchiveFile": "original/high/h1/2mid/26_팔마고_2학기_중간_고1_기출.js",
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
    2,
    3,
    4,
    3,
    2,
    3,
    5,
    5,
    4,
    5,
    1,
    2,
    1,
    1,
    3,
    4,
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
      "집합의 뜻",
      "원소와 부분집합"
    ],
    "content": "집합 $A=\\{x\\mid x\\text{는 } 30\\text{ 이하의 } 4\\text{의 양의 배수}\\}$에 대하여 다음 중 옳은 것은? [3.9점]",
    "choices": [
      "$2\\in A$",
      "$\\{8,16\\}\\subset A$",
      "$12\\subset A$",
      "$20\\notin A$",
      "$\\{4\\}\\in A$"
    ],
    "answer": "②",
    "solution": "$A=\\{4,8,12,16,20,24,28\\}$이다.\n① $2$는 $A$의 원소가 아니므로 $2\\in A$는 거짓이다.\n② $8\\in A$이고 $16\\in A$이므로 $\\{8,16\\}\\subset A$는 참이다.\n③ $12$는 원소이므로 $12\\in A$이지 $12\\subset A$가 아니다.\n④ $20\\in A$이므로 $20\\notin A$는 거짓이다.\n⑤ $\\{4\\}$는 $A$의 부분집합이므로 $\\{4\\}\\subset A$이지 $\\{4\\}\\in A$가 아니다.",
    "questionPlan": {
      "reason": "배수 집합의 원소와 부분집합 기호 포함 관계를 판별하는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "원소나열법 전개 후 $\\in$과 $\\subset$ 기호 판별만으로 완결되는 순수 논리 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "소수 집합을 $4$의 양의 배수 집합으로 바꾸고 부분집합 기호 판별 선지를 포함시켰다.",
    "primaryMethod": "$A=\\{4,8,12,16,20,24,28\\}$을 구해 각 선지의 원소·부분집합 기호를 판별한다.",
    "decisiveStep": "$8, 16\\in A$이므로 $\\{8,16\\}\\subset A$가 참임을 확인한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-233",
    "problemTypeKey": "PT_SUBSET_JUDGMENT",
    "templateKey": "TPL_SUBSET_DIRECT"
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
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
      "서로 같은 집합",
      "원소 추론"
    ],
    "content": "두 집합 $A=\\{2,a,b+1\\}$, $B=\\{a-2,4,7\\}$에 대하여 $A=B$일 때, $a+b$의 값은? (단, $a, b$는 실수이다.) [4.0점]",
    "choices": [
      "$8$",
      "$10$",
      "$12$",
      "$14$",
      "$16$"
    ],
    "answer": "②",
    "solution": "$A=B$이므로 $2\\in B$이어야 한다. 따라서 $a-2=2 \\implies a=4$이다.\n$a=4$를 대입하면 $A=\\{2,4,b+1\\}$, $B=\\{2,4,7\\}$이므로 $b+1=7 \\implies b=6$이다.\n따라서 $a+b=4+6=10$이다.",
    "questionPlan": {
      "reason": "두 집합이 서로 같을 조건을 이용해 미지수 $a, b$의 합을 구하는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "상수 원소 $2$가 집합 $B$에 속할 조건으로 $a=4, b=6$을 순차 결정하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원소 구성을 새로 설계해 $a=4, b=6$을 유일하게 결정하고 $a+b=10$을 구하게 했다.",
    "primaryMethod": "$2\\in B$에서 $a-2=2$, 즉 $a=4$를 구한다.",
    "decisiveStep": "$A=\\{2,4,b+1\\}=\\{2,4,7\\}$에서 $b=6$을 구해 $a+b=10$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-236",
    "problemTypeKey": "PT_SET_INCLUSION",
    "templateKey": "TPL_INCLUSION_PARAMETER"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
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
      "점과 직선 사이의 거리"
    ],
    "content": "점 $(1,-2)$와 직선 $5x+12y-7=0$ 사이의 거리는? [4.0점]",
    "choices": [
      "$1$",
      "$\\dfrac{3}{2}$",
      "$2$",
      "$\\dfrac{5}{2}$",
      "$3$"
    ],
    "answer": "③",
    "solution": "점 $(1,-2)$와 직선 $5x+12y-7=0$ 사이의 거리는\n$$\\dfrac{|5\\cdot 1+12\\cdot(-2)-7|}{\\sqrt{5^2+12^2}}=\\dfrac{|-26|}{13}=2$$",
    "questionPlan": {
      "reason": "점과 직선 사이의 거리를 공식으로 계산하는 순수 직선 방정식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "점-직선 거리 공식 직접 대입만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원점을 일반 점 $(1,-2)$로, 직선 계수를 $5, 12$로 바꾸어 점-직선 거리 공식을 적용하게 했다.",
    "primaryMethod": "점 $(1,-2)$와 직선 $5x+12y-7=0$에 점과 직선 사이의 거리 공식을 적용한다.",
    "decisiveStep": "$\\dfrac{|-26|}{13}=2$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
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
    "points": 4.1,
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
      "점의 평행이동"
    ],
    "content": "좌표평면 위의 점 $(-2,5)$를 $x$축의 방향으로 $a$만큼, $y$축의 방향으로 $-3$만큼 평행이동한 점의 좌표가 $(4,b)$일 때, 실수 $a, b$에 대하여 $ab$의 값은? [4.1점]",
    "choices": [
      "$6$",
      "$8$",
      "$10$",
      "$12$",
      "$14$"
    ],
    "answer": "④",
    "solution": "점 $(-2,5)$를 $x$축의 방향으로 $a$만큼, $y$축의 방향으로 $-3$만큼 평행이동한 점의 좌표는 $(-2+a, 5-3)=(-2+a, 2)$이다.\n이 점이 $(4,b)$와 같으므로 $-2+a=4 \\implies a=6$, $b=2$이다.\n따라서 $ab=6\\cdot 2=12$이다.",
    "questionPlan": {
      "reason": "점의 평행이동 결과 좌표로부터 두 미지수의 곱을 구하는 순수 도형의 이동 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "평행이동 좌표 비교만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이동량과 결과 좌표의 미지수 위치를 서로 교차시켜 $a=6, b=2$를 구하게 했다.",
    "primaryMethod": "평행이동한 점의 좌표 $(-2+a, 2)$를 구한다.",
    "decisiveStep": "$(4,b)$와 비교해 $a=6, b=2$, $ab=12$를 계산한다.",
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
      "중심",
      "반지름"
    ],
    "content": "이차방정식 $x^2+y^2+6x-8y+9=0$이 나타내는 원의 중심의 좌표를 $(a,b)$, 반지름의 길이를 $r$이라 할 때, $a+b+r$의 값은? [4.1점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "③",
    "solution": "주어진 방정식을 표준형으로 변형하면\n$$(x+3)^2+(y-4)^2=9+16-9=16=4^2$$\n따라서 원의 중심의 좌표는 $(-3,4)$이고 반지름의 길이는 $4$이므로 $a=-3, b=4, r=4$이다.\n그러므로 $a+b+r=-3+4+4=5$이다.",
    "questionPlan": {
      "reason": "일반형 원의 방정식을 표준형으로 변형해 중심과 반지름을 구하는 순수 원의 방정식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "완전제곱식 변형만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중심 좌표를 $(-3,4)$, 반지름을 $4$로 새롭게 구성해 $a+b+r=5$를 구하게 했다.",
    "primaryMethod": "방정식을 $(x+3)^2+(y-4)^2=16$으로 변형한다.",
    "decisiveStep": "중심 $(-3,4)$와 반지름 $4$에서 $a+b+r=5$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-218",
    "problemTypeKey": "PT_CIRCLE_EQUATION",
    "templateKey": "TM_CIRCLE_EXISTENCE_CONDITION"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 4.2,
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
      "원의 접선의 방정식"
    ],
    "content": "원 $x^2+y^2=10$ 위의 점 $(1,-3)$에서의 접선의 방정식이 $x+ay+b=0$일 때, 상수 $a, b$에 대하여 $a+b$의 값은? [4.2점]",
    "choices": [
      "$-14$",
      "$-13$",
      "$-12$",
      "$-11$",
      "$-10$"
    ],
    "answer": "②",
    "solution": "원 $x^2+y^2=10$ 위의 점 $(1,-3)$에서의 접선의 방정식은\n$$1\\cdot x+(-3)\\cdot y=10 \\implies x-3y-10=0$$\n따라서 $a=-3$, $b=-10$이므로 $a+b=-3+(-10)=-13$이다.",
    "questionPlan": {
      "reason": "원 위의 한 점에서의 접선의 방정식을 구해 계수의 합을 계산하는 순수 원의 방정식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "원 위 점 접선 공식 $x_1x+y_1y=r^2$ 적용만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원 반지름과 접점 좌표를 새로 설정해 음수 계수 합 $a+b=-13$을 구하게 했다.",
    "primaryMethod": "접선 공식 $x-3y=10$을 $x-3y-10=0$으로 정리한다.",
    "decisiveStep": "$a=-3, b=-10$의 합 $-13$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-221",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_AT_POINT"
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
    "standardUnitKey": "H22-C2-02",
    "subUnitKey": "H22-C2-02-RELATION",
    "conceptClusterKey": "H22-C2-02-RELATION",
    "category": "직선의 방정식",
    "tags": [
      "두 직선의 평행과 수직"
    ],
    "content": "두 직선 $2x+5y-3=0$과 $ax-10y+7=0$이 서로 평행할 때 상수 $a$의 값을 $p$, 서로 수직일 때 상수 $a$의 값을 $q$라 하자. 이때 $p+q$의 값은? [4.3점]",
    "choices": [
      "$17$",
      "$19$",
      "$21$",
      "$23$",
      "$25$"
    ],
    "answer": "③",
    "solution": "두 직선 $2x+5y-3=0$과 $ax-10y+7=0$이 서로 평행하려면 $\\dfrac{2}{a}=\\dfrac{5}{-10}\\ne\\dfrac{-3}{7}$이어야 하므로 $a=-4$, 즉 $p=-4$이다.\n두 직선이 서로 수직이려면 $2a+5\\cdot(-10)=0$이어야 하므로 $2a=50$, 즉 $q=25$이다.\n따라서 $p+q=-4+25=21$이다.",
    "questionPlan": {
      "reason": "두 직선의 평행 조건과 수직 조건에서 각각의 계수를 구해 더하는 순수 직선 방정식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "일반형 직선의 평행비와 수직 조건식 적용만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선 계수를 $2, 5$와 $a, -10$으로 새로 설정해 $p+q=21$을 구하게 했다.",
    "primaryMethod": "평행 조건 $\\dfrac{2}{a}=\\dfrac{5}{-10}$에서 $p=-4$를 구한다.",
    "decisiveStep": "수직 조건 $2a-50=0$에서 $q=25$를 구해 $p+q=21$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-212",
    "problemTypeKey": "PT_LINE_RELATION",
    "templateKey": "TPL_RELATION_PARALLEL_PARAMETER"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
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
      "직선 y=-x 대칭"
    ],
    "content": "직선 $ax-3y+2=0$을 직선 $y=-x$에 대하여 대칭이동한 직선이 점 $(2,-4)$를 지날 때, 실수 $a$의 값은? [4.3점]",
    "choices": [
      "$-6$",
      "$-5$",
      "$-4$",
      "$-3$",
      "$-2$"
    ],
    "answer": "⑤",
    "solution": "직선 $ax-3y+2=0$을 직선 $y=-x$에 대하여 대칭이동하면 $x$ 대신 $-y$, $y$ 대신 $-x$를 대입하므로\n$$a(-y)-3(-x)+2=0 \\implies 3x-ay+2=0$$\n이 직선이 점 $(2,-4)$를 지나므로 $3\\cdot 2-a(-4)+2=0 \\implies 4a+8=0 \\implies a=-2$이다.",
    "questionPlan": {
      "reason": "직선 $y=-x$에 대하여 대칭이동한 직선이 주어진 점을 지날 때 계수를 구하는 순수 도형의 이동 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "대칭이동 규칙 적용 후 점 대입만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대칭축을 $y=x$에서 $y=-x$로 바꾸어 부호 반전 대칭을 적용하게 했다.",
    "primaryMethod": "$y=-x$ 대칭이동한 직선 $3x-ay+2=0$을 구한다.",
    "decisiveStep": "점 $(2,-4)$를 대입해 $4a+8=0$, $a=-2$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-228",
    "problemTypeKey": "PT_MOVE_LINE_REFLECTION",
    "templateKey": "TT_LINE_REFLECTION_EQUATION"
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
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-01",
    "subUnitKey": "H22-C2-01-GEOMETRY_APPLICATION",
    "conceptClusterKey": "H22-C2-01-GEOMETRY_APPLICATION",
    "category": "평면좌표",
    "tags": [
      "삼각형의 무게중심",
      "중점",
      "내분점"
    ],
    "content": "좌표평면 위의 삼각형 $ABC$에서 꼭짓점 $A$의 좌표는 $(-2,4)$이고, 이 삼각형의 무게중심 $G$의 좌표는 $(2,0)$이다. 변 $BC$의 중점을 $M(a,b)$라 할 때, $a+b$의 값은? [4.4점]",
    "choices": [
      "$-2$",
      "$-1$",
      "$0$",
      "$1$",
      "$2$"
    ],
    "answer": "⑤",
    "solution": "삼각형 $ABC$의 무게중심 $G$는 중선 $AM$을 $2:1$로 내분하는 점이다.\n따라서 $A(-2,4)$, $M(a,b)$에 대하여\n$$\\dfrac{2a+(-2)}{2+1}=2 \\implies 2a-2=6 \\implies a=4$$\n$$\\dfrac{2b+4}{2+1}=0 \\implies 2b+4=0 \\implies b=-2$$\n그러므로 $a+b=4+(-2)=2$이다.",
    "questionPlan": {
      "reason": "삼각형의 무게중심이 중선을 $2:1$로 내분함을 이용해 변 $BC$의 중점 좌표를 구하는 순수 좌표 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "내분점 공식에 무게중심과 꼭짓점 $A$ 좌표를 대입하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "좌표를 새로 설정하고 $2:1$ 내분 관계로 중점 $M(4,-2)$를 역산하게 했다.",
    "primaryMethod": "무게중심 $G$가 중선 $AM$을 $2:1$로 내분함을 이용한다.",
    "decisiveStep": "내분점 공식에서 $a=4, b=-2$를 구해 $a+b=2$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-208",
    "problemTypeKey": "PT_COORD_CENTROID",
    "templateKey": "TPL_CENTROID_DIRECT"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.5,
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
      "축에 평행한 직선"
    ],
    "content": "다음은 $x, y$에 대한 방정식이 나타내는 도형에 대한 설명이다. &lt;보기&gt;에서 옳은 것만을 있는 대로 고른 것은? [4.5점]<br>&lt;보기&gt;<br>ㄱ. 방정식 $ax+by+c=0$에서 $a=0, b\\ne 0, c\\ne 0$일 때, 이 방정식은 $y$축에 수직인 직선을 나타낸다.<br>ㄴ. 방정식 $ax+by+c=0$에서 $a\\ne 0, b=0, c=0$일 때, 이 방정식은 $y$축을 나타낸다.<br>ㄷ. 실수 $k$에 대하여 방정식 $(k-2)x+(k^2-4)y+3=0$은 $k$의 값에 관계없이 항상 직선을 나타낸다.<br>ㄹ. 방정식 $x^2-y^2=0$은 두 직선을 나타낸다.",
    "choices": [
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄷ, ㄹ",
      "ㄱ, ㄴ, ㄹ",
      "ㄱ, ㄴ, ㄷ, ㄹ"
    ],
    "answer": "④",
    "solution": "ㄱ. $by+c=0 \\implies y=-\\dfrac{c}{b}$이므로 $x$축에 평행하고 $y$축에 수직인 직선을 나타낸다. (참)\nㄴ. $ax=0$ ($a\\ne 0$)에서 $x=0$이므로 $y$축을 나타낸다. (참)\nㄷ. $k=2$일 때 $0\\cdot x+0\\cdot y+3=0$, 즉 $3=0$이 되어 직선을 나타내지 않는다. (거짓)\nㄹ. $x^2-y^2=(x-y)(x+y)=0$이므로 두 직선 $y=x$와 $y=-x$를 나타낸다. (참)\n따라서 옳은 것은 ㄱ, ㄴ, ㄹ이다.",
    "questionPlan": {
      "reason": "일차·이차방정식이 나타내는 도형이 직선·축·두 직선이 되는 조건을 판별하는 순수 직선 방정식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "각 경우 계수 조건 대입과 인수분해 판별만으로 완결되는 순수 논리 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "수직 표현과 $c=0$ 특수직선, $x^2-y^2=0$ 두 직선 방정식을 조합해 직선 판별력을 점검하게 했다.",
    "primaryMethod": "ㄱ, ㄴ에서 $y=-\\dfrac{c}{b}$, $x=0$의 의미를 판별하고 ㄷ에서 $k=2$ 반례를 찾는다.",
    "decisiveStep": "ㄹ에서 $(x-y)(x+y)=0$이 두 직선을 나타냄을 확인해 ㄱ, ㄴ, ㄹ을 고른다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-210",
    "problemTypeKey": "PT_LINE_EQUATION",
    "templateKey": "TPL_LINE_POINT_SLOPE"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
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
      "집합의 연산 법칙",
      "드모르간 법칙",
      "차집합"
    ],
    "content": "전체집합 $U$의 두 부분집합 $A, B$에 대하여 집합 $\\{(A^C\\cup B)\\cap(A\\cup B^C)\\}^C\\cap A$와 항상 같은 집합은? [4.6점]",
    "choices": [
      "$\\varnothing$",
      "$A$",
      "$B$",
      "$A\\cap B$",
      "$A-B$"
    ],
    "answer": "⑤",
    "solution": "드모르간 법칙과 분배법칙을 이용하면\n$$\\{(A^C\\cup B)\\cap(A\\cup B^C)\\}^C=(A^C\\cup B)^C\\cup(A\\cup B^C)^C=(A\\cap B^C)\\cup(A^C\\cap B)$$\n여기에 집합 $A$와의 교집합을 구하면\n$$\\{(A\\cap B^C)\\cup(A^C\\cap B)\\}\\cap A=(A\\cap B^C\\cap A)\\cup(A^C\\cap B\\cap A)$$\n$$=(A\\cap B^C)\\cup\\varnothing=A\\cap B^C=A-B$$",
    "questionPlan": {
      "reason": "복잡한 집합 연산식을 드모르간 법칙과 분배법칙으로 간단히 정리하는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "드모르간 법칙과 분배법칙 단계별 정리만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "그림 선지 대신 새로운 집합 연산식을 드모르간·분배법칙으로 간소화해 동치 집합을 찾게 했다.",
    "primaryMethod": "드모르간 법칙으로 $\\{(A^C\\cup B)\\cap(A\\cup B^C)\\}^C=(A\\cap B^C)\\cup(A^C\\cap B)$를 구한다.",
    "decisiveStep": "분배법칙으로 $A$와의 교집합을 구해 $A\\cap B^C=A-B$를 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-241",
    "problemTypeKey": "PT_SET_OPERATION_LAW",
    "templateKey": "TPL_OPERATION_LAW_COMPOSITE"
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
    "standardUnitKey": "H22-C2-05",
    "subUnitKey": "H22-C2-05-CORE",
    "conceptClusterKey": "H22-C2-05-CORE",
    "category": "집합",
    "tags": [
      "부분집합의 개수",
      "포함 관계"
    ],
    "content": "두 집합 $A=\\{2,4\\}$, $B=\\{2,4,6,8,10,12\\}$에 대하여 $A\\cup X=X$, $B\\cap X=X$를 만족시키고 $X\\ne B$인 집합 $X$의 개수는? [4.7점]",
    "choices": [
      "$15$",
      "$16$",
      "$31$",
      "$32$",
      "$63$"
    ],
    "answer": "①",
    "solution": "$A\\cup X=X$에서 $A\\subset X$이고, $B\\cap X=X$에서 $X\\subset B$이므로 $A\\subset X\\subset B$이다.\n즉 집합 $X$는 $B$의 부분집합 중 $2, 4$를 반드시 포함하는 집합이므로 $2^{6-2}=16$개이다.\n이 중 $X\\ne B$이어야 하므로 자기 자신 $B$를 제외하면 구하는 집합 $X$의 개수는 $16-1=15$이다.",
    "questionPlan": {
      "reason": "합집합·교집합 조건을 포함 관계로 해석한 뒤 $X\\ne B$ 조건을 만족하는 부분집합 개수를 구하는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "포함 관계 $A\\subset X\\subset B$ 판별 후 $2^{6-2}-1$ 계산만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "조건을 $A\\cup X=X, B\\cap X=X$로 바꾸고 $X\\ne B$ 제외 조건을 추가했다.",
    "primaryMethod": "$A\\cup X=X, B\\cap X=X$에서 $A\\subset X\\subset B$임을 파악한다.",
    "decisiveStep": "$2^{6-2}=16$에서 $X=B$인 $1$개를 뺀 $15$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-234",
    "problemTypeKey": "PT_SUBSET_COUNT",
    "templateKey": "TPL_SUBSET_COUNT_POWERSET_BASIC"
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.7,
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
      "평행이동과 대칭이동",
      "x축과 y축에 동시에 접하는 원"
    ],
    "content": "원 $x^2+y^2-8x+4y+16=0$을 $x$축의 방향으로 $a$만큼, $y$축의 방향으로 $b$만큼 평행이동한 후 직선 $y=x$에 대하여 대칭이동한 원을 $C$라 하자. 원 $C$가 $x$축과 $y$축에 동시에 접하고 그 중심이 제$2$사분면 위에 있을 때, 실수 $a+b$의 값은? [4.7점]",
    "choices": [
      "$-4$",
      "$-2$",
      "$0$",
      "$2$",
      "$4$"
    ],
    "answer": "②",
    "solution": "원 $x^2+y^2-8x+4y+16=0$을 표준형으로 변형하면 $(x-4)^2+(y+2)^2=4$이므로 중심은 $(4,-2)$, 반지름의 길이는 $2$이다.\n이 원을 $x$축의 방향으로 $a$만큼, $y$축의 방향으로 $b$만큼 평행이동한 원의 중심은 $(4+a, -2+b)$이고, 이를 직선 $y=x$에 대하여 대칭이동한 원 $C$의 중심은 $(-2+b, 4+a)$이며 반지름의 길이는 $2$이다.\n원 $C$가 $x$축과 $y$축에 동시에 접하고 중심이 제$2$사분면 위에 있으므로 중심의 좌표는 $(-2,2)$이다.\n따라서 $-2+b=-2$에서 $b=0$, $4+a=2$에서 $a=-2$이므로 $a+b=-2+0=-2$이다.",
    "questionPlan": {
      "reason": "평행·대칭이동을 거친 원이 양 축에 동시에 접하고 제2사분면에 있을 때 이동량 합을 구하는 순수 도형의 이동 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "중심 이동 추적 후 제2사분면 동시 접원 중심 $(-2,2)$와 비교하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원 $C$의 중심 사분면을 제2사분면으로 바꾸어 음수 이동량 $a+b=-2$를 구하게 했다.",
    "primaryMethod": "원 중심 $(4,-2)$를 평행이동과 $y=x$ 대칭이동해 $(-2+b, 4+a)$를 구한다.",
    "decisiveStep": "제$2$사분면 동시 접원 중심 $(-2,2)$와 비교해 $a=-2, b=0$, 합 $-2$를 계산한다.",
    "crossConceptKeys": [
      "CC_CIRCLE_AXES_TANGENT"
    ],
    "conditionKeys": [
      "COND_QUADRANT"
    ],
    "integrationPattern": "SEQUENTIAL",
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
    "points": 4.7,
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
      "y절편",
      "근과 계수의 관계"
    ],
    "content": "점 $(3,4)$에서 원 $x^2+y^2=5$에 그은 두 접선의 $y$절편을 각각 $p, q$라 할 때, $p+q$의 값은? [4.7점]",
    "choices": [
      "$-10$",
      "$-8$",
      "$-6$",
      "$-4$",
      "$-2$"
    ],
    "answer": "①",
    "solution": "점 $(3,4)$를 지나고 기울기가 $m$인 접선의 방정식을 $y-4=m(x-3)$, 즉 $mx-y-3m+4=0$이라 하자.\n이 직선의 $y$절편은 $x=0$을 대입하면 $4-3m$이므로 두 접선의 기울기를 $m_1, m_2$라 하면 $p+q=(4-3m_1)+(4-3m_2)=8-3(m_1+m_2)$이다.\n원의 중심 $(0,0)$에서 접선까지의 거리가 반지름 $\\sqrt{5}$와 같으므로\n$$\\dfrac{|-3m+4|}{\\sqrt{m^2+1}}=\\sqrt{5} \\implies 9m^2-24m+16=5m^2+5 \\implies 4m^2-24m+11=0$$\n근과 계수의 관계에 의하여 $m_1+m_2=\\dfrac{24}{4}=6$이므로\n$$p+q=8-3\\cdot 6=-10$$",
    "questionPlan": {
      "reason": "원 밖의 점에서 그은 두 접선의 $y$절편의 합을 근과 계수의 관계로 구하는 순수 원의 방정식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "기울기 이차방정식에서 두 근의 합을 구해 $y$절편 합 공식에 대입하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x$절편 대신 $y$절편의 합을 구하도록 목표를 전환하고 근과 계수의 관계로 처리하게 했다.",
    "primaryMethod": "기울기 $m$인 접선 $mx-y-3m+4=0$의 $y$절편이 $4-3m$임을 파악한다.",
    "decisiveStep": "접선 거리 식 $4m^2-24m+11=0$에서 $m_1+m_2=6$을 구해 $p+q=8-3(6)=-10$을 계산한다.",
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
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.8,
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
      "거리의 최댓값",
      "수직 조건"
    ],
    "content": "좌표평면 위의 점 $A(-2,1)$에서 직선 $(2k+1)x+(k-2)y-4k+3=0$까지의 거리의 최댓값을 $M$, 거리가 최대가 되도록 하는 상수 $k$의 값을 $a$라 할 때, $a+M^2$의 값은? [4.8점]",
    "choices": [
      "$17$",
      "$18$",
      "$19$",
      "$20$",
      "$21$"
    ],
    "answer": "①",
    "solution": "직선 $(2k+1)x+(k-2)y-4k+3=0$을 $k$에 대하여 정리하면\n$$(2x+y-4)k+(x-2y+3)=0$$\n$2x+y-4=0$과 $x-2y+3=0$을 연립하여 풀면 $x=1, y=2$이므로, 이 직선은 $k$의 값에 관계없이 항상 점 $P(1,2)$를 지난다.\n점 $A(-2,1)$에서 정점 $P(1,2)$를 지나는 직선까지의 거리가 최대일 때는 직선이 선분 $AP$에 수직일 때이므로, 최댓값은\n$$M=\\overline{AP}=\\sqrt{(1-(-2))^2+(2-1)^2}=\\sqrt{10} \\implies M^2=10$$\n직선 $AP$의 기울기가 $\\dfrac{2-1}{1-(-2)}=\\dfrac{1}{3}$이므로 구하는 직선의 기울기는 $-3$이다.\n따라서 $-\\dfrac{2k+1}{k-2}=-3 \\implies 2k+1=3k-6 \\implies k=7$이므로 $a=7$이다.\n그러므로 $a+M^2=7+10=17$이다.",
    "questionPlan": {
      "reason": "전개된 직선식에서 정점을 찾고 정점으로부터의 최대 거리와 그때의 매개변수를 구하는 순수 직선 방정식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "항등식 정점 추출 후 수직 기울기 조건 풀이만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "전개된 직선식을 주어 $k$로 묶어 정점 $P(1,2)$를 찾은 뒤 수직 조건으로 $k=7$을 구하게 했다.",
    "primaryMethod": "$k$에 대한 항등식으로 정점 $P(1,2)$를 구해 $M=\\overline{AP}=\\sqrt{10}$을 얻는다.",
    "decisiveStep": "직선 $AP$에 수직인 기울기 $-3$을 이용해 $k=7$, $a+M^2=17$을 계산한다.",
    "crossConceptKeys": [
      "CC_PERPENDICULAR_LINES",
      "CC_DISTANCE_BETWEEN_POINTS"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-215",
    "problemTypeKey": "PT_POINT_LINE_DISTANCE",
    "templateKey": "TPL_POINT_LINE_DISTANCE_DIRECT"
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
      "배수의 집합",
      "최소공배수",
      "약수"
    ],
    "content": "$2$ 이상의 자연수 $k$에 대하여 집합 $A_k=\\{x\\mid x\\text{는 } k\\text{의 양의 배수}\\}$라 할 때, $(A_{12}\\cap A_{18})\\subset A_k$를 만족시키는 모든 자연수 $k$의 개수는? [4.8점]",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "③",
    "solution": "$A_{12}\\cap A_{18}$은 $12$와 $18$의 공배수의 집합이므로 두 수의 최소공배수 $36$의 배수의 집합, 즉 $A_{36}$과 같다.\n$A_{36}\\subset A_k$가 성립하려면 $36$의 모든 배수가 $k$의 배수이어야 하므로 $k$는 $36$의 양의 약수이어야 한다.\n$36=2^2\\times 3^2$의 양의 약수의 개수는 $(2+1)(2+1)=9$개이고, $k\\ge 2$이므로 $k=1$을 제외하면 구하는 자연수 $k$의 개수는 $9-1=8$이다.",
    "questionPlan": {
      "reason": "두 배수 집합의 교집합이 $A_k$에 포함될 조건에서 $2$ 이상인 약수 개수를 구하는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "최소공배수 $36$을 구한 뒤 약수 개수 공식에서 $k=1$ 제외 계산으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기준 수를 $12, 18$로 바꾸어 최소공배수 $36$의 $2$ 이상 약수 개수를 구하게 했다.",
    "primaryMethod": "$A_{12}\\cap A_{18}=A_{36}$임을 파악한다.",
    "decisiveStep": "$A_{36}\\subset A_k$에서 $k$가 $36$의 $2$ 이상 약수임을 이용해 $9-1=8$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL"
    ],
    "integrationPattern": "SEQUENTIAL",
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
    "points": 4.9,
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
      "원의 종이접기",
      "공통현의 길이",
      "y축에 접하는 원"
    ],
    "content": "원 $x^2+y^2=25$ 위의 서로 다른 두 점 $P, Q$에 대하여 선분 $PQ$를 접는 선으로 하여 원의 호 $PQ$가 $y$축의 오른쪽에서 $y$축과 점 $(0,3)$에서 접하도록 접었다. 선분 $PQ$의 길이는? [4.9점]",
    "choices": [
      "$\\sqrt{62}$",
      "$8$",
      "$\\sqrt{65}$",
      "$\\sqrt{66}$",
      "$\\sqrt{67}$"
    ],
    "answer": "④",
    "solution": "접어서 만든 호 $PQ$는 반지름의 길이가 $5$이고 점 $(0,3)$에서 $y$축에 접하는 원의 일부이므로, 이 원의 중심은 $(5,3)$이고 방정식은\n$$(x-5)^2+(y-3)^2=25 \\implies x^2+y^2-10x-6y+9=0$$\n선분 $PQ$는 두 원의 공통현이므로 두 원의 방정식을 변변 빼면 직선 $PQ$의 방정식은\n$$10x+6y-34=0 \\implies 5x+3y-17=0$$\n원 $x^2+y^2=25$의 중심 $(0,0)$에서 직선 $PQ$까지의 거리 $d$는\n$$d=\\dfrac{|-17|}{\\sqrt{5^2+3^2}}=\\dfrac{17}{\\sqrt{34}}=\\dfrac{\\sqrt{34}}{2}$$\n따라서 선분 $PQ$의 길이는 $2\\sqrt{5^2-d^2}=2\\sqrt{25-\\dfrac{34}{4}}=2\\sqrt{\\dfrac{66}{4}}=\\sqrt{66}$이다.",
    "questionPlan": {
      "mode": "EXEMPT",
      "reason": "원의 방정식과 접는 선, 접힌 호가 접하는 축과 접점 및 방향을 명시했다."
    },
    "solutionPlan": {
      "reason": "접힌 원의 중심 $(5,3)$을 구해 공통현 방정식과 피타고라스 정리로 현의 길이를 계산하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "접하는 축을 $x$축에서 $y$축 점 $(0,3)$으로 전환해 접힌 원 $(5,3)$의 공통현 길이를 구하게 했다.",
    "primaryMethod": "접힌 원의 중심 $(5,3)$을 구해 공통현 $5x+3y-17=0$을 세운다.",
    "decisiveStep": "원점 거리 $d=\\dfrac{\\sqrt{34}}{2}$를 구해 $\\overline{PQ}=\\sqrt{66}$을 계산한다.",
    "crossConceptKeys": [
      "CC_COMMON_CHORD",
      "CC_PYTHAGOREAN"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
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
      "사분원",
      "무게중심",
      "삼각형의 넓이 최대·최소"
    ],
    "content": "좌표평면 위에 사분원의 호 $C: x^2+y^2=9$ ($x\\ge 0, y\\ge 0$)과 점 $A(2,-1)$이 있다. 호 $C$ 위를 움직이는 점 $P$에 대하여 삼각형 $APQ$의 무게중심이 원점 $O$와 일치하도록 점 $Q$를 잡는다. 점 $A$를 원점에 대하여 대칭이동한 점을 $A'$이라 할 때, &lt;보기&gt;에서 옳은 것만을 있는 대로 고른 것은? [5.0점]<br>&lt;보기&gt;<br>ㄱ. 선분 $PQ$의 중점의 좌표는 $\\left(-1, \\dfrac{1}{2}\\right)$이다.<br>ㄴ. 선분 $A'Q$의 길이는 점 $P$의 위치에 따라 변한다.<br>ㄷ. 삼각형 $A'QP$의 넓이의 최댓값과 최솟값의 곱은 $\\dfrac{9\\sqrt{5}}{2}$이다.",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "①",
    "solution": "점 $P(x_1,y_1), Q(x_2,y_2)$에 대하여 $\\triangle APQ$의 무게중심이 원점 $(0,0)$이므로\n$$\\dfrac{2+x_1+x_2}{3}=0, \\quad \\dfrac{-1+y_1+y_2}{3}=0 \\implies x_1+x_2=-2, \\quad y_1+y_2=1$$\nㄱ. 선분 $PQ$의 중점의 좌표는 $\\left(\\dfrac{x_1+x_2}{2}, \\dfrac{y_1+y_2}{2}\\right)=\\left(-1, \\dfrac{1}{2}\\right)$이다. (참)\nㄴ. $A'(-2,1)$이고 $Q(-2-x_1, 1-y_1)$이므로 $\\overline{A'Q}=\\sqrt{(-x_1)^2+(-y_1)^2}=\\sqrt{x_1^2+y_1^2}=3$으로 항상 일정하다. (거짓)\nㄷ. 선분 $A'Q$와 $OP$가 원점에 대해 평행하고 길이가 $3$으로 같으므로 사각형 $O A' Q P$가 평행사변형(또는 $\\triangle A'QP=\\triangle OAP$)이 아니다; 실제로 $Q-A'=(-x_1,-y_1)$, $P-O=(x_1,y_1)$이므로 $\\triangle A'QP$의 넓이는 밑변 $\\overline{OA}$에 대해 높이만 같아 $\\triangle OAP$의 넓이와 같다. $\\overline{OA}=\\sqrt{5}$이고 직선 $OA: x+2y=0$에서 호 $C$ 위의 점 $P$까지의 거리의 최댓값은 반지름 $3$($P$가 $(3/\\sqrt{5}, 6/\\sqrt{5})$일 때), 최솟값은 $P(3,0)$일 때 $\\dfrac{3}{\\sqrt{5}}$이다.\n따라서 최댓값 $M=\\dfrac{1}{2}\\cdot\\sqrt{5}\\cdot 3=\\dfrac{3\\sqrt{5}}{2}$, 최솟값 $m=\\dfrac{1}{2}\\cdot\\sqrt{5}\\cdot\\dfrac{3}{\\sqrt{5}}=\\dfrac{3}{2}$이므로 $Mm=\\dfrac{9\\sqrt{5}}{4}\\ne\\dfrac{9\\sqrt{5}}{2}$이다. (거짓)\n따라서 옳은 것은 ㄱ이다.",
    "questionPlan": {
      "reason": "사분원 위 동점과 무게중심 원점 조건으로 정해지는 점 $Q$에 대한 중점, 길이 일정성, 넓이 곱을 판별하는 순수 좌표 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "무게중심 관계식으로 $P+Q=A'$을 도출한 뒤 중점, $\\overline{A'Q}=\\overline{OP}=3$, $\\triangle A'QP=\\triangle OAP$ 넓이 최대·최소 계산으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사분원 반지름과 점 $A(2,-1)$을 새로 설계하고 ㄴ, ㄷ 보기를 변형해 참·거짓을 정밀 판정하게 했다.",
    "primaryMethod": "$P+Q=A'(-2,1)$에서 선분 $PQ$ 중점과 $\\overline{A'Q}=\\overline{OP}=3$임을 확인한다.",
    "decisiveStep": "$\\triangle A'QP=\\triangle OAP$임을 파악해 사분원 위 점 $P$와 직선 $OA$ 사이 거리의 최대·최소 곱 $\\dfrac{9\\sqrt{5}}{4}$를 구한다.",
    "crossConceptKeys": [
      "CC_TRIANGLE_AREA",
      "CC_POINT_LINE_DISTANCE"
    ],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-208",
    "problemTypeKey": "PT_COORD_CENTROID",
    "templateKey": "TPL_CENTROID_DIRECT"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "서술형 1",
    "displayNo": "서술형 1",
    "sourceOrdinal": 19,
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
      "수직이등분선"
    ],
    "content": "두 점 $A(-2,5)$, $B(4,1)$을 이은 선분 $AB$의 수직이등분선의 방정식이 $ax+by+c=0$일 때, 서로소인 세 정수 $a, b, c$ ($a>0$)에 대하여 $a+b+c$의 값을 구하는 풀이과정을 서술하시오. [4점]",
    "choices": [],
    "answer": "$4$",
    "solution": "선분 $AB$의 중점을 $M$이라 하면 $M\\left(\\dfrac{-2+4}{2}, \\dfrac{5+1}{2}\\right)=(1,3)$이다.\n직선 $AB$의 기울기는 $\\dfrac{1-5}{4-(-2)}=\\dfrac{-4}{6}=-\\dfrac{2}{3}$이므로, 수직이등분선의 기울기는 $\\dfrac{3}{2}$이다.\n따라서 점 $(1,3)$을 지나고 기울기가 $\\dfrac{3}{2}$인 수직이등분선의 방정식은\n$$y-3=\\dfrac{3}{2}(x-1) \\implies 2y-6=3x-3 \\implies 3x-2y+3=0$$\n$a, b, c$는 서로소인 정수이고 $a>0$이므로 $a=3, b=-2, c=3$이다.\n따라서 $a+b+c=3+(-2)+3=4$이다.",
    "questionPlan": {
      "reason": "두 점의 수직이등분선 방정식을 일반형으로 구해 서로소 정수 계수의 합을 서술하는 순수 직선 방정식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "중점과 수직 기울기를 구해 직선 일반형 계수를 비교하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 방정식 제시에서 서로소인 세 정수 계수의 합 $a+b+c=4$를 구하도록 발전시켰다.",
    "primaryMethod": "중점 $(1,3)$과 수직 기울기 $\\dfrac{3}{2}$로 직선 $3x-2y+3=0$을 구한다.",
    "decisiveStep": "서로소 정수 $a=3, b=-2, c=3$의 합 $4$를 계산한다.",
    "crossConceptKeys": [
      "CC_MIDPOINT"
    ],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-213",
    "problemTypeKey": "PT_LINE_RELATION",
    "templateKey": "TPL_RELATION_PERPENDICULAR_PARAMETER"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "서술형 2",
    "displayNo": "서술형 2",
    "sourceOrdinal": 20,
    "points": 5.0,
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
      "합집합과 교집합의 원소의 개수",
      "여집합"
    ],
    "content": "학생 수가 $45$명인 어느 반에서 독서 동아리와 체육 동아리 중 가입한 동아리를 조사하였다. 독서 동아리에 가입한 학생은 $23$명, 체육 동아리에 가입한 학생은 $28$명, 어느 동아리에도 가입하지 않은 학생은 $6$명일 때, 다음 물음에 답하시오. (풀이 과정을 반드시 작성하시오.) [5점]<br>1) 독서 동아리와 체육 동아리 중 적어도 하나에 가입한 학생 수를 구하시오. [2점]<br>2) 두 동아리에 모두 가입한 학생 수를 구하시오. [2점]<br>3) 체육 동아리에만 가입한 학생 수를 구하시오. [1점]",
    "choices": [],
    "answer": "1) $39$명  2) $12$명  3) $16$명",
    "solution": "전체 학생의 집합을 $U$, 독서 동아리 가입 학생의 집합을 $A$, 체육 동아리 가입 학생의 집합을 $B$라 하면 $n(U)=45$, $n(A)=23$, $n(B)=28$, $n((A\\cup B)^C)=6$이다.\n1) 적어도 하나에 가입한 학생 수는 $n(A\\cup B)=n(U)-n((A\\cup B)^C)=45-6=39$명이다.\n2) 두 동아리에 모두 가입한 학생 수는 $n(A\\cap B)=n(A)+n(B)-n(A\\cup B)=23+28-39=12$명이다.\n3) 체육 동아리에만 가입한 학생 수는 $n(B-A)=n(B)-n(A\\cap B)=28-12=16$명이다.",
    "questionPlan": {
      "reason": "두 동아리 가입 조사 자료에서 합집합, 교집합, 차집합의 원소 개수를 단계별로 구하는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "집합의 원소 개수 공식 적용만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "조사 대상과 인원 구성을 새로 설정하고 세 소문항을 단계적으로 서술하게 했다.",
    "primaryMethod": "$n(A\\cup B)=45-6=39$를 먼저 구한다.",
    "decisiveStep": "$n(A\\cap B)=23+28-39=12$와 $n(B-A)=28-12=16$을 차례로 계산한다.",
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
    "sourceQuestionNo": "서술형 3",
    "displayNo": "서술형 3",
    "sourceOrdinal": 21,
    "points": 5.0,
    "questionType": "서술형",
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
      "서술형",
      "대칭이동",
      "삼각형의 둘레 최솟값"
    ],
    "content": "원 $x^2+y^2=16$에 대하여 원과 $x$축의 교점 중 하나를 $A(4,0)$, 원과 직선 $y=x$의 교점 중 하나를 $B(2\\sqrt{2}, 2\\sqrt{2})$라 하자. 호 $AB$ 위를 움직이는 점을 $P$, 선분 $OB$ 위를 움직이는 점을 $Q$, 선분 $OA$ 위를 움직이는 점을 $R$이라 할 때, 삼각형 $PQR$의 둘레의 길이의 최솟값을 구하는 풀이 과정을 서술하시오. (단, $O$는 원점이고, 호 $AB$는 길이가 짧은 호이다.) [5점]",
    "choices": [],
    "answer": "$4\\sqrt{2}$",
    "solution": "점 $P$를 직선 $y=x$에 대하여 대칭이동한 점을 $P_1$, $x$축에 대하여 대칭이동한 점을 $P_2$라 하자.\n그러면 $\\overline{PQ}=\\overline{P_1Q}$, $\\overline{PR}=\\overline{P_2R}$이므로 삼각형 $PQR$의 둘레의 길이는\n$$\\overline{PQ}+\\overline{QR}+\\overline{RP}=\\overline{P_1Q}+\\overline{QR}+\\overline{RP_2}\\ge\\overline{P_1P_2}$$\n한편 대칭이동의 성질에 의하여 $\\overline{OP_1}=\\overline{OP}=4$, $\\overline{OP_2}=\\overline{OP}=4$이다.\n또한 $\\angle AOB=45^\\circ$이므로 $\\angle P_1OP_2=2(\\angle POB+\\angle AOP)=2\\angle AOB=90^\\circ$이다.\n따라서 $\\triangle OP_1P_2$는 $\\overline{OP_1}=\\overline{OP_2}=4$인 직각이등변삼각형이므로 $\\overline{P_1P_2}=4\\sqrt{2}$이다.\n그러므로 삼각형 $PQR$의 둘레의 길이의 최솟값은 $4\\sqrt{2}$이다.",
    "questionPlan": {
      "reason": "중심각 $45^\\circ$ 부채꼴 호 위의 동점 $P$에 대해 두 반지름 위 동점과 이루는 삼각형 둘레의 최솟값을 구하는 순수 도형의 이동 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "두 대칭이동으로 중심각 $90^\\circ$ 직각이등변삼각형 $\\triangle OP_1P_2$를 만들어 빗변 길이를 구하는 순수 논리·수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반지름을 $4$로 바꾸고 중심각 $45^\\circ$ 부채꼴에서 두 대칭점의 중심각 $90^\\circ$ 성질을 증명하게 했다.",
    "primaryMethod": "점 $P$를 $y=x$와 $x$축에 대칭이동한 $P_1, P_2$에 대해 $\\overline{P_1Q}+\\overline{QR}+\\overline{RP_2}\\ge\\overline{P_1P_2}$임을 보인다.",
    "decisiveStep": "$\\angle P_1OP_2=90^\\circ$, $\\overline{OP_1}=\\overline{OP_2}=4$에서 $\\overline{P_1P_2}=4\\sqrt{2}$를 구한다.",
    "crossConceptKeys": [
      "CC_ISOSCELES_RIGHT"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-228",
    "problemTypeKey": "PT_MOVE_LINE_REFLECTION",
    "templateKey": "TT_LINE_REFLECTION_EQUATION"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "서술형 4",
    "displayNo": "서술형 4",
    "sourceOrdinal": 22,
    "points": 6.0,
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
      "점과 직선 사이의 거리",
      "삼각형의 넓이",
      "점의 개수"
    ],
    "content": "원 $x^2+y^2-4x-6y+4=0$ 위의 임의의 점 $P$와 직선 $3x+4y+2=0$에 대하여 다음 물음에 답하고, 그 과정을 서술하시오. [6점]<br>1) 원의 중심에서 직선 $3x+4y+2=0$까지의 거리를 구하시오. [2점]<br>2) 직선 $3x+4y+2=0$ 위에 $\\overline{AB}=10$인 두 점 $A, B$가 있다. 원 위의 점 $P$를 꼭짓점으로 하는 삼각형 $PAB$의 넓이가 자연수가 되도록 하는 점 $P$의 개수를 풀이 과정과 함께 서술하시오. [4점]",
    "choices": [],
    "answer": "1) $4$  2) $60$개",
    "solution": "1) 원 $x^2+y^2-4x-6y+4=0$을 표준형으로 변형하면 $(x-2)^2+(y-3)^2=9$이므로 원의 중심은 $(2,3)$, 반지름의 길이는 $r=3$이다.\n원의 중심 $(2,3)$에서 직선 $3x+4y+2=0$까지의 거리 $d$는\n$$d=\\dfrac{|3\\cdot 2+4\\cdot 3+2|}{\\sqrt{3^2+4^2}}=\\dfrac{20}{5}=4$$\n2) 점 $P$에서 직선 $AB$까지의 거리를 $h$라 하면 $d-r\\le h\\le d+r$이므로 $4-3\\le h\\le 4+3$, 즉 $1\\le h\\le 7$이다.\n삼각형 $PAB$의 넓이 $S$는 $S=\\dfrac{1}{2}\\cdot 10\\cdot h=5h$이므로 $5\\le S\\le 35$이다.\n$S$가 자연수가 되는 경우는 $5, 6, 7, \\cdots, 35$의 $31$가지이다.\n이 중 $S=5$($h=1$)일 때와 $S=35$($h=7$)일 때는 점 $P$가 각각 $1$개씩 존재하고,\n$6\\le S\\le 34$($1<h<7$)인 $29$가지 경우에는 직선 $AB$에 평행한 직선이 원과 두 점에서 만나므로 점 $P$가 각각 $2$개씩 존재한다.\n따라서 구하는 점 $P$의 개수는 $1+1+29\\times 2=60$개이다.",
    "questionPlan": {
      "reason": "원과 만나지 않는 직선 위 고정 선분에 대해 원 위 점 $P$가 만드는 삼각형 넓이가 자연수인 점 $P$의 개수를 구하는 순수 원의 방정식 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "중심-직선 거리 $4$와 반지름 $3$으로 높이 범위 $1\\le h\\le 7$을 구한 뒤 최솟값·최댓값 각 $1$개, 중간값 각 $2$개로 합산하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정수 거리 $4$와 반지름 $3$으로 원을 새로 설계해 양 끝점 $S=5, 35$와 내부 $29$개 값을 합산하게 했다.",
    "primaryMethod": "중심 $(2,3)$, 반지름 $3$과 직선 사이 거리 $4$에서 $1\\le h\\le 7$, $5\\le S\\le 35$를 구한다.",
    "decisiveStep": "양 끝점 $S=5, 35$ 각 $1$개와 내부 $29$개 값 각 $2$개를 더해 총 $60$개를 구한다.",
    "crossConceptKeys": [
      "CC_POINT_LINE_DISTANCE",
      "CC_TRIANGLE_AREA"
    ],
    "conditionKeys": [
      "COND_NATURAL"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-219",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_INTERSECTION_COUNT"
  }
];
