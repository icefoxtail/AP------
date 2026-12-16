window.examTitle = "25_효천고_2학기_중간_고1_유사2";
window.examDisplayTitle = "2025 효천고 2학기 중간고사 고1 수학 유사2";
window.examMeta = {
  "stem": "25_효천고_2학기_중간_고1_유사2",
  "sourceArchiveFile": "original/high/h1/2mid/25_효천고_2학기_중간_고1_기출.js",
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
    1,
    4,
    5,
    1,
    3,
    3,
    2,
    3,
    5,
    1,
    2,
    5,
    1,
    4,
    2,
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
    "points": 3.1,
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
      "두 점 사이의 거리"
    ],
    "content": "좌표평면 위의 두 점 $A(-1, 2)$, $B(k, -4)$ 사이의 거리가 $10$일 때, 양수 $k$의 값은? [3.1점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "④",
    "solution": "두 점 $A(-1, 2), B(k, -4)$ 사이의 거리가 $10$이므로\n$$\\overline{AB}^2=(k-(-1))^2+(-4-2)^2=10^2$$\n$$(k+1)^2+36=100 \\implies (k+1)^2=64 \\implies k+1=\\pm 8$$\n$k>0$이므로 $k+1=8 \\implies k=7$이다.",
    "questionPlan": {
      "reason": "두 점 사이의 거리가 주어졌을 때 미지 좌표 양수 k를 구하는 순수 평면좌표 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "거리 제곱 등식 풀이만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 거리 계산에서 거리가 $10$일 때 양수 $x$좌표를 역산하는 구조로 바꾸었다.",
    "primaryMethod": "거리 공식으로 $(k+1)^2+36=100$을 세운다.",
    "decisiveStep": "$(k+1)^2=64$에서 양수인 $k=7$을 구한다.",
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
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3.1,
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
    "content": "두 직선 $kx+3y-1=0$, $(k-2)x-y+4=0$이 서로 수직일 때, 양수 $k$의 값은? [3.1점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "①",
    "solution": "두 직선 $kx+3y-1=0$, $(k-2)x-y+4=0$이 서로 수직이므로\n$$k(k-2)+3\\cdot(-1)=0 \\implies k^2-2k-3=0 \\implies (k-3)(k+1)=0$$\n$k>0$이므로 $k=3$이다.",
    "questionPlan": {
      "reason": "두 직선 모두에 미지수 k가 포함된 수직 조건에서 양수 k를 구하는 순수 직선 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "수직 조건식 전개 후 이차방정식 양수 해 선택만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차 수직 조건을 양쪽 직선에 $k$가 들어간 이차방정식 수직 조건으로 확장했다.",
    "primaryMethod": "수직 조건 $k(k-2)-3=0$을 세운다.",
    "decisiveStep": "$(k-3)(k+1)=0$에서 양수 $k=3$을 구한다.",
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
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3.2,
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
      "중심과 반지름"
    ],
    "content": "원 $x^2+y^2+6x-2y+k=0$의 중심의 좌표를 $(a, b)$, 반지름의 길이를 $2$라 할 때, $a+b+k$의 값은? (단, $a, b, k$는 상수이다.) [3.2점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "④",
    "solution": "주어진 원의 방정식을 표준형으로 고치면\n$$(x+3)^2+(y-1)^2=9+1-k=10-k$$\n따라서 중심은 $(-3, 1)$이므로 $a=-3, b=1$이고,\n반지름의 길이가 $2$이므로 $10-k=2^2=4 \\implies k=6$이다.\n그러므로 $a+b+k=-3+1+6=4$이다.",
    "questionPlan": {
      "reason": "반지름이 주어진 일반형 원의 중심과 상수항을 구하는 순수 원 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "완전제곱식 변환 후 반지름 제곱 비교만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반지름을 주고 상수항 $k$를 역산하게 하여 $a+b+k$를 구하도록 변형했다.",
    "primaryMethod": "$(x+3)^2+(y-1)^2=10-k$에서 중심 $(-3,1)$을 읽는다.",
    "decisiveStep": "$10-k=4$에서 $k=6$을 구해 $a+b+k=4$를 계산한다.",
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
    "points": 3.4,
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
      "기울기가 주어진 원의 접선",
      "x절편"
    ],
    "content": "원 $(x+2)^2+(y-1)^2=10$에 접하고 기울기가 $3$인 두 직선의 $x$절편을 각각 $a, b$라 할 때, $|a-b|$의 값은? [3.4점]",
    "choices": [
      "$\\dfrac{10}{3}$",
      "$4$",
      "$\\dfrac{14}{3}$",
      "$6$",
      "$\\dfrac{20}{3}$"
    ],
    "answer": "⑤",
    "solution": "기울기가 $3$인 접선의 방정식을 $y=3x+k$, 즉 $3x-y+k=0$이라 하자.\n원의 중심 $(-2, 1)$에서 직선 $3x-y+k=0$까지의 거리가 반지름의 길이 $\\sqrt{10}$과 같으므로\n$$\\dfrac{|3(-2)-1+k|}{\\sqrt{3^2+(-1)^2}}=\\sqrt{10} \\implies |k-7|=10$$\n따라서 $k=17$ 또는 $k=-3$이다.\n두 직선 $3x-y+17=0$, $3x-y-3=0$의 $x$절편($y=0$)은 각각 $-\\dfrac{17}{3}$과 $1$이므로\n$$|a-b|=\\left|-\\dfrac{17}{3}-1\\right|=\\dfrac{20}{3}$$",
    "questionPlan": {
      "reason": "기울기가 주어진 원의 두 접선의 x절편 사이 거리를 구하는 순수 원 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "중심-직선 거리=반지름으로 두 y절편을 구한 뒤 x절편 차를 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동된 원에서 $y$절편 대신 두 접선의 $x$절편 사이의 거리 $|a-b|$를 구하게 했다.",
    "primaryMethod": "접선 $3x-y+k=0$과 중심 $(-2,1)$ 사이 거리 $\\sqrt{10}$에서 $k=17, -3$을 구한다.",
    "decisiveStep": "두 직선의 $x$절편 $-\\dfrac{17}{3}, 1$의 차 $\\dfrac{20}{3}$을 계산한다.",
    "crossConceptKeys": [
      "CC_POINT_LINE_DIST"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-222",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_GIVEN_SLOPE"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 3.4,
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
      "서로 같은 집합"
    ],
    "content": "두 집합 $A=\\{2, a^2+5, b+1\\}$, $B=\\{1, 2a, 6\\}$에 대하여 $A=B$일 때, 실수 $a, b$에 대하여 $a+b$의 값은? (단, $a>0$) [3.4점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "①",
    "solution": "$A=B$이므로 $2\\in A$에서 $2\\in B$이어야 한다.\n따라서 $2a=2 \\implies a=1$이다.\n$a=1$을 대입하면 $A=\\{2, 6, b+1\\}$, $B=\\{1, 2, 6\\}$이므로 $b+1=1 \\implies b=0$이다.\n그러므로 $a+b=1+0=1$이다.",
    "questionPlan": {
      "reason": "두 집합이 서로 같다는 조건으로 이차·일차 원소 식의 미지수 합을 구하는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "공통 원소 2의 소속으로 a=1을 결정한 뒤 나머지 원소 대응으로 b를 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원소 식을 $a^2+5$와 $b+1$로 구성해 원소 대응 순서를 논리적으로 찾게 했다.",
    "primaryMethod": "$2\\in B$에서 $2a=2 \\implies a=1$을 구한다.",
    "decisiveStep": "$A=\\{2,6,b+1\\}=\\{1,2,6\\}$에서 $b=0$, $a+b=1$을 계산한다.",
    "crossConceptKeys": [],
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
      "원이 될 조건",
      "이차부등식"
    ],
    "content": "방정식 $x^2+y^2+2kx-4y+5k+10=0$이 나타내는 도형이 원이 되지 않도록 하는 모든 정수 $k$의 값의 합은? [3.5점]",
    "choices": [
      "$15$",
      "$18$",
      "$20$",
      "$21$",
      "$27$"
    ],
    "answer": "③",
    "solution": "주어진 방정식을 정리하면\n$$(x+k)^2+(y-2)^2=k^2-5k-6=(k-6)(k+1)$$\n이 방정식이 나타내는 도형이 원이 되지 않으려면 우변이 $0$ 이하이어야 하므로\n$$(k-6)(k+1)\\le 0 \\implies -1\\le k\\le 6$$\n이를 만족시키는 정수 $k$는 $-1, 0, 1, 2, 3, 4, 5, 6$이므로 그 합은\n$$(-1)+0+1+2+3+4+5+6=20$$",
    "questionPlan": {
      "reason": "이차방정식이 원을 나타내지 않을 조건을 이차부등식으로 풀어 정수 해의 합을 구하는 순수 원 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "표준형 정리 후 r^2≤0 부등식 풀이 및 정수 합산만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원이 될 조건에서 원이 되지 않을 조건($r^2\\le 0$)의 모든 정수 $k$ 합으로 목표를 전환했다.",
    "primaryMethod": "$(x+k)^2+(y-2)^2=k^2-5k-6$에서 원이 되지 않을 조건 $(k-6)(k+1)\\le 0$을 세운다.",
    "decisiveStep": "$-1\\le k\\le 6$인 정수들의 합 $20$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-217",
    "problemTypeKey": "PT_CIRCLE_EQUATION",
    "templateKey": "TM_CIRCLE_CENTER_RADIUS"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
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
      "평행한 두 직선 사이의 거리"
    ],
    "content": "평행한 두 직선 $x+2y-3=0$, $2x+ay+b=0$ 사이의 거리가 $2\\sqrt{5}$일 때, 실수 $a, b$에 대하여 $a+b$의 최솟값은? [3.7점]",
    "choices": [
      "$-26$",
      "$-24$",
      "$-22$",
      "$-20$",
      "$-18$"
    ],
    "answer": "③",
    "solution": "두 직선이 평행하므로 $\\dfrac{2}{1}=\\dfrac{a}{2} \\implies a=4$이다.\n직선 $2x+4y+b=0$의 양변을 $2$로 나누면 $x+2y+\\dfrac{b}{2}=0$이다.\n두 직선 사이의 거리가 $2\\sqrt{5}$이므로\n$$\\dfrac{\\left|-3-\\dfrac{b}{2}\\right|}{\\sqrt{1^2+2^2}}=2\\sqrt{5} \\implies \\left|\\dfrac{b}{2}+3\\right|=10$$\n따라서 $\\dfrac{b}{2}+3=10$에서 $b=14$, $\\dfrac{b}{2}+3=-10$에서 $b=-26$이다.\n그러므로 $a+b$의 최솟값은 $4+(-26)=-22$이다.",
    "questionPlan": {
      "reason": "두 직선의 평행 조건과 거리 조건으로부터 미지수 합의 최솟값을 구하는 순수 직선 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "평행 계수비로 a 결정 후 평행선 사이 거리 공식 풀이만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차항 계수 $a$를 먼저 맞추고 거리 $2\\sqrt{5}$ 조건에서 $a+b$의 최솟값을 구하게 했다.",
    "primaryMethod": "평행 조건에서 $a=4$를 구하고 직선식을 $x+2y+\\dfrac{b}{2}=0$으로 정리한다.",
    "decisiveStep": "거리 식 $\\left|\\dfrac{b}{2}+3\\right|=10$에서 $b=-26$일 때 최솟값 $a+b=-22$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-215",
    "problemTypeKey": "PT_POINT_LINE_DISTANCE",
    "templateKey": "TPL_POINT_LINE_DISTANCE_DIRECT"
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
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-02",
    "subUnitKey": "H22-C2-02-RELATION",
    "conceptClusterKey": "H22-C2-02-RELATION",
    "category": "직선의 방정식",
    "tags": [
      "점과 직선 사이의 거리",
      "증명 빈칸"
    ],
    "content": "다음은 좌표평면 위의 점 $P(x_1, y_1)$과 점 $P$를 지나지 않는 직선 $l: ax+by+c=0$ ($a\\ne 0, b\\ne 0$) 사이의 거리를 구하는 과정 중 일부이다. 빈칸 ㄱ, ㄴ, ㄷ, ㄹ에 들어갈 내용으로 알맞은 것을 순서대로 쓴 것은? [3.8점]<div class=\"note-box\">점 $P$에서 직선 $l$에 내린 수선의 발을 $H(x_2, y_2)$라 하면 직선 $l$의 기울기가 $-\\dfrac{a}{b}$이므로 직선 $PH$의 기울기는 $\\dfrac{y_2-y_1}{x_2-x_1}=$ <span style=\"border:1px solid #222;padding:0 4px;\">ㄱ</span>이다.<br>$x_2-x_1=ak$, $y_2-y_1=bk$ ($k\\ne 0$)라 놓으면 $x_2=$ <span style=\"border:1px solid #222;padding:0 4px;\">ㄴ</span>, $y_2=$ <span style=\"border:1px solid #222;padding:0 4px;\">ㄷ</span>이다.<br>점 $H(x_2, y_2)$가 직선 $l$ 위의 점이므로 $ax_2+by_2+c=0$에 대입해 정리하면<br>$k=$ <span style=\"border:1px solid #222;padding:0 4px;\">ㄹ</span>이다.<br>따라서 $\\overline{PH}=|k|\\sqrt{a^2+b^2}=\\dfrac{|ax_1+by_1+c|}{\\sqrt{a^2+b^2}}$이다.</div>",
    "choices": [
      "$\\left(-\\dfrac{b}{a},\\ x_1+ak,\\ y_1+bk,\\ -\\dfrac{ax_1+by_1+c}{a^2+b^2}\\right)$",
      "$\\left(\\dfrac{b}{a},\\ x_1+ak,\\ y_1+bk,\\ -\\dfrac{ax_1+by_1+c}{a^2+b^2}\\right)$",
      "$\\left(\\dfrac{b}{a},\\ x_1+ak,\\ y_1+bk,\\ \\dfrac{ax_1+by_1+c}{a^2+b^2}\\right)$",
      "$\\left(\\dfrac{a}{b},\\ x_1-ak,\\ y_1-bk,\\ -\\dfrac{ax_1+by_1+c}{a^2+b^2}\\right)$",
      "$\\left(\\dfrac{b}{a},\\ x_1+bk,\\ y_1+ak,\\ -\\dfrac{ax_1+by_1+c}{a^2+b^2}\\right)$"
    ],
    "answer": "②",
    "solution": "직선 $l$의 기울기가 $-\\dfrac{a}{b}$이고 $PH\\perp l$이므로 직선 $PH$의 기울기는 $\\dfrac{b}{a}$이다. (ㄱ: $\\dfrac{b}{a}$)\n$x_2-x_1=ak$, $y_2-y_1=bk$에서 $x_2=x_1+ak$, $y_2=y_1+bk$이다. (ㄴ: $x_1+ak$, ㄷ: $y_1+bk$)\n이를 $ax_2+by_2+c=0$에 대입하면 $a(x_1+ak)+b(y_1+bk)+c=0$이므로\n$$(a^2+b^2)k=-(ax_1+by_1+c) \\implies k=-\\dfrac{ax_1+by_1+c}{a^2+b^2}$$\n(ㄹ: $-\\dfrac{ax_1+by_1+c}{a^2+b^2}$)\n따라서 알맞은 것은 ②이다.",
    "questionPlan": {
      "reason": "점과 직선 사이의 거리 공식 증명 과정에서 수직 기울기, 좌표 표현, 비례상수 k를 빈칸 추론하는 순수 직선 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "수직 기울기와 비례상수 대입 정리만으로 빈칸 ㄱ~ㄹ을 확정하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "빈칸 구성을 수직 기울기 $\\dfrac{b}{a}$와 비례상수 $k$의 명시적 해 중심으로 재편성했다.",
    "primaryMethod": "수직 기울기 $\\dfrac{b}{a}$와 $x_2=x_1+ak, y_2=y_1+bk$를 파악한다.",
    "decisiveStep": "직선 $l$ 대입식에서 $k=-\\dfrac{ax_1+by_1+c}{a^2+b^2}$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-215",
    "problemTypeKey": "PT_POINT_LINE_DISTANCE",
    "templateKey": "TPL_POINT_LINE_DISTANCE_DIRECT"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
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
      "원소와 부분집합",
      "보기"
    ],
    "content": "집합 $A=\\{\\varnothing, 1, \\{1\\}, \\{1, 2\\}\\}$에 대하여 &lt;보기&gt;에서 옳은 것의 개수는? [3.8점]<div class=\"note-box\"><div style=\"text-align:center;font-weight:600;margin-bottom:4px;\">&lt;보기&gt;</div>ㄱ. $\\varnothing\\in A$<br>ㄴ. $\\{1\\}\\subset A$<br>ㄷ. $\\{\\varnothing, 1\\}\\in A$<br>ㄹ. $\\{\\{1\\}, \\{1, 2\\}\\}\\subset A$<br>ㅁ. $2\\in A$</div>",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "③",
    "solution": "집합 $A$의 원소는 $\\varnothing$, $1$, $\\{1\\}$, $\\{1, 2\\}$의 $4$개이다.\nㄱ. $\\varnothing$은 $A$의 원소이므로 참이다.\nㄴ. $1\\in A$이므로 $\\{1\\}\\subset A$는 참이다.\nㄷ. $\\{\\varnothing, 1\\}$은 $A$의 원소가 아니므로 거짓이다($\\{\\varnothing, 1\\}\\subset A$가 참이다).\nㄹ. $\\{1\\}\\in A$이고 $\\{1, 2\\}\\in A$이므로 $\\{\\{1\\}, \\{1, 2\\}\\}\\subset A$는 참이다.\nㅁ. $2$는 $A$의 원소가 아니므로 거짓이다.\n따라서 옳은 것은 ㄱ, ㄴ, ㄹ의 $3$개이다.",
    "questionPlan": {
      "reason": "공집합과 부분집합 형태의 원소를 갖는 집합에서 5개 명제의 참·거짓 개수를 세는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "집합 A의 4개 원소를 나열해 각 보기의 기호 사용을 판별하는 순수 논리 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "옳지 않은 것 하나 고르기에서 $5$개 보기 중 옳은 것의 개수를 세는 문항으로 발전시켰다.",
    "primaryMethod": "집합 $A$의 원소 $\\varnothing, 1, \\{1\\}, \\{1,2\\}$를 명확히 구분한다.",
    "decisiveStep": "ㄱ, ㄴ, ㄹ이 참이고 ㄷ, ㅁ이 거짓임을 확인해 $3$개를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-233",
    "problemTypeKey": "PT_SUBSET_JUDGMENT",
    "templateKey": "TPL_SUBSET_DIRECT"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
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
      "집합의 포함 관계",
      "집합의 연산"
    ],
    "content": "전체집합 $U$의 두 부분집합 $A, B$에 대하여 $A-B=\\varnothing$일 때, &lt;보기&gt;에서 항상 옳은 것만을 있는 대로 고른 것은? [3.9점]<div class=\"note-box\"><div style=\"text-align:center;font-weight:600;margin-bottom:4px;\">&lt;보기&gt;</div>ㄱ. $A\\cap B=A$<br>ㄴ. $B^c\\subset A^c$<br>ㄷ. $A^c\\cup B=U$<br>ㄹ. $B-A\\ne\\varnothing$</div>",
    "choices": [
      "ㄱ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄷ, ㄹ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "⑤",
    "solution": "$A-B=\\varnothing$이므로 $A\\subset B$이다.\nㄱ. $A\\subset B$이므로 $A\\cap B=A$는 항상 옳다.\nㄴ. $A\\subset B$이므로 여집합의 포함 관계에 의해 $B^c\\subset A^c$는 항상 옳다.\nㄷ. $A\\subset B$이므로 $A^c\\cup B\\supset A^c\\cup A=U$가 되어 $A^c\\cup B=U$는 항상 옳다.\nㄹ. $A=B$인 경우 $B-A=\\varnothing$이므로 항상 옳지는 않다.\n따라서 항상 옳은 것은 ㄱ, ㄴ, ㄷ이다.",
    "questionPlan": {
      "reason": "차집합 공집합 조건에서 부분집합 관계 A⊂B를 도출해 동치 성질 4가지를 판별하는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "A⊂B 동치 변환 후 각 보기의 성립 여부와 A=B 반례 확인만으로 완결되는 순수 논리 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "조건을 $A-B=\\varnothing$으로 바꾸고 항상 옳은 성질 ㄱ, ㄴ, ㄷ을 모두 고르게 했다.",
    "primaryMethod": "$A-B=\\varnothing \\iff A\\subset B$임을 파악한다.",
    "decisiveStep": "ㄱ, ㄴ, ㄷ이 참이고 $A=B$일 때 ㄹ이 거짓임을 확인한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-235",
    "problemTypeKey": "PT_SET_INCLUSION",
    "templateKey": "TPL_INCLUSION_DIRECT"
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
    "standardUnitKey": "H22-C2-03",
    "subUnitKey": "H22-C2-03-INTERSECTION",
    "conceptClusterKey": "H22-C2-03-INTERSECTION",
    "category": "원의 방정식",
    "tags": [
      "원과 직선의 위치 관계",
      "부등식"
    ],
    "content": "중심이 직선 $y=2x-1$ 위의 점 $(a, 2a-1)$이고 반지름의 길이가 $\\sqrt{5}$인 원이 직선 $x-2y+4=0$과 만나도록 하는 실수 $a$의 최댓값을 $M$, 최솟값을 $m$이라 할 때, $M-m$의 값은? [4.0점]",
    "choices": [
      "$\\dfrac{10}{3}$",
      "$\\dfrac{11}{3}$",
      "$4$",
      "$\\dfrac{13}{3}$",
      "$\\dfrac{14}{3}$"
    ],
    "answer": "①",
    "solution": "원의 중심 $(a, 2a-1)$에서 직선 $x-2y+4=0$까지의 거리가 반지름의 길이 $\\sqrt{5}$ 이하이어야 하므로\n$$\\dfrac{|a-2(2a-1)+4|}{\\sqrt{1^2+(-2)^2}}\\le\\sqrt{5} \\implies \\dfrac{|-3a+6|}{\\sqrt{5}}\\le\\sqrt{5} \\implies |-3a+6|\\le 5$$\n$$-5\\le 3a-6\\le 5 \\implies 1\\le 3a\\le 11 \\implies \\dfrac{1}{3}\\le a\\le\\dfrac{11}{3}$$\n따라서 $M=\\dfrac{11}{3}$, $m=\\dfrac{1}{3}$이므로 $M-m=\\dfrac{11}{3}-\\dfrac{1}{3}=\\dfrac{10}{3}$이다.",
    "questionPlan": {
      "reason": "직선 위 중심을 갖는 원과 다른 직선이 만나기 위한 매개변수 a 범위의 차 M-m을 구하는 순수 원 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "중심-직선 거리≤반지름 절댓값 부등식 풀이만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중심을 $y=2x-1$ 위의 점으로 두고 목표를 $M+m$에서 $M-m$으로 바꾸어 양 끝 경계를 모두 구하게 했다.",
    "primaryMethod": "중심 $(a,2a-1)$과 직선 $x-2y+4=0$ 사이 거리 식 $|-3a+6|\\le 5$를 세운다.",
    "decisiveStep": "$\\dfrac{1}{3}\\le a\\le\\dfrac{11}{3}$에서 $M-m=\\dfrac{10}{3}$을 계산한다.",
    "crossConceptKeys": [
      "CC_POINT_LINE_DIST"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-219",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_INTERSECTION_COUNT"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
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
      "포물선의 대칭이동",
      "평행이동"
    ],
    "content": "포물선 $y=x^2-4x+7$을 $y$축에 대하여 대칭이동한 후, $x$축의 방향으로 $a$만큼, $y$축의 방향으로 $b$만큼 평행이동한 포물선의 꼭짓점이 점 $(4, -1)$일 때, 상수 $a, b$에 대하여 $a+b$의 값은? [4.1점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "②",
    "solution": "포물선 $y=x^2-4x+7=(x-2)^2+3$의 꼭짓점은 $(2, 3)$이다.\n이 포물선을 $y$축에 대하여 대칭이동하면 꼭짓점은 $(-2, 3)$이 되고,\n다시 $x$축의 방향으로 $a$만큼, $y$축의 방향으로 $b$만큼 평행이동하면 꼭짓점은 $(-2+a, 3+b)$가 된다.\n이 점이 $(4, -1)$과 일치하므로\n$$-2+a=4 \\implies a=6, \\quad 3+b=-1 \\implies b=-4$$\n따라서 $a+b=6+(-4)=2$이다.",
    "questionPlan": {
      "reason": "포물선의 y축 대칭이동과 평행이동에 따른 꼭짓점 이동으로 이동량을 구하는 순수 도형의 이동 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "꼭짓점 좌표 (2,3)의 대칭·평행이동 비교만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$y$축 대칭이동과 양방향 평행이동을 조합해 꼭짓점 $(4,-1)$로부터 $a+b$를 역산하게 했다.",
    "primaryMethod": "꼭짓점 $(2,3)$을 $y$축 대칭해 $(-2,3)$을 구한다.",
    "decisiveStep": "$(-2+a, 3+b)=(4,-1)$에서 $a=6, b=-4$, $a+b=2$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-229",
    "problemTypeKey": "PT_MOVE_COMPOSITE",
    "templateKey": null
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
      "도형 방정식의 이동",
      "대칭이동과 평행이동"
    ],
    "content": "방정식 $f(x,y)=0$이 나타내는 도형은 세 점 $(1,1)$, $(3,1)$, $(1,4)$를 꼭짓점으로 하는 삼각형이다. 다음 중 세 점 $(-3,1)$, $(-1,1)$, $(-3,-2)$를 꼭짓점으로 하는 삼각형을 나타내는 방정식은? [4.3점]",
    "choices": [
      "$f(x-4, -y+2)=0$",
      "$f(-x+4, y-2)=0$",
      "$f(-x-4, -y+2)=0$",
      "$f(x+4, y-2)=0$",
      "$f(x+4, -y+2)=0$"
    ],
    "answer": "⑤",
    "solution": "도형 $f(x, y)=0$을 $x$축에 대하여 대칭이동하면 $f(x, -y)=0$이 되어 세 꼭짓점이 $(1, -1), (3, -1), (1, -4)$로 옮겨진다.\n이를 $x$축의 방향으로 $-4$만큼, $y$축의 방향으로 $2$만큼 평행이동하면 $x$ 대신 $x+4$, $y$ 대신 $y-2$를 대입하여\n$$f(x+4, -(y-2))=f(x+4, -y+2)=0$$\n이때 세 꼭짓점이 $(-3, 1), (-1, 1), (-3, -2)$로 구하려는 삼각형의 세 꼭짓점과 일치한다.\n따라서 옳은 것은 ⑤이다.",
    "questionPlan": {
      "mode": "EXEMPT",
      "reason": "이동 전후 두 삼각형의 꼭짓점 좌표를 모두 제시하였다."
    },
    "solutionPlan": {
      "reason": "두 삼각형의 대응 꼭짓점 좌표를 추적해 x축 대칭과 평행이동 합성식을 도출하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 도형의 좌표를 새로 설계하여 $x$축 대칭 후 $(-4,+2)$ 평행이동 식을 찾게 했다.",
    "primaryMethod": "대응 꼭짓점 $(1,4)\\to(-3,-2)$에서 $x$축 대칭 후 $(-4,+2)$ 평행이동임을 파악한다.",
    "decisiveStep": "$f(x+4, -(y-2))=f(x+4,-y+2)$로 식을 정리해 ③을 고른다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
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
    "points": 4.4,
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
      "내분점"
    ],
    "content": "그림과 같이 좌표평면 위의 세 점 $A(1, 2)$, $B(4, 6)$, $C(9, -4)$를 세 꼭짓점으로 하는 삼각형 $ABC$가 있다. 삼각형 $ABC$의 내심을 $I$라 할 때, 직선 $AI$와 선분 $BC$의 교점의 좌표는? [4.4점]",
    "choices": [
      "$\\left(\\dfrac{17}{3},\\ \\dfrac{8}{3}\\right)$",
      "$\\left(\\dfrac{16}{3},\\ \\dfrac{7}{3}\\right)$",
      "$\\left(6,\\ \\dfrac{8}{3}\\right)$",
      "$\\left(\\dfrac{17}{3},\\ 3\\right)$",
      "$\\left(\\dfrac{19}{3},\\ \\dfrac{4}{3}\\right)$"
    ],
    "answer": "①",
    "solution": "두 변 $AB, AC$의 길이를 각각 구하면\n$$\\overline{AB}=\\sqrt{(4-1)^2+(6-2)^2}=\\sqrt{9+16}=5$$\n$$\\overline{AC}=\\sqrt{(9-1)^2+(-4-2)^2}=\\sqrt{64+36}=10$$\n점 $I$가 삼각형 $ABC$의 내심이므로 직선 $AI$는 $\\angle A$의 이등분선이다.\n직선 $AI$와 선분 $BC$의 교점을 $D$라 하면 각의 이등분선의 정리에 의하여\n$$\\overline{BD}:\\overline{DC}=\\overline{AB}:\\overline{AC}=5:10=1:2$$\n따라서 점 $D$는 선분 $BC$를 $1:2$로 내분하는 점이므로\n$$D\\left(\\dfrac{1\\cdot 9+2\\cdot 4}{1+2},\\ \\dfrac{1\\cdot(-4)+2\\cdot 6}{1+2}\\right)=D\\left(\\dfrac{17}{3},\\ \\dfrac{8}{3}\\right)$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_효천고_2학기_중간_고1_유사2_plans/q14-problem.plan.json"
    },
    "solutionPlan": {
      "reason": "두 변 길이 비 1:2와 내분점 공식 적용만으로 교점 좌표를 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 좌표를 새로 구성해 $\\overline{AB}=5, \\overline{AC}=10$의 $1:2$ 내분점으로 교점을 구하게 했다.",
    "primaryMethod": "$\\overline{AB}=5, \\overline{AC}=10$에서 각의 이등분선 정리에 의해 $\\overline{BD}:\\overline{DC}=1:2$임을 구한다.",
    "decisiveStep": "선분 $BC$의 $1:2$ 내분점 $\\left(\\dfrac{17}{3}, \\dfrac{8}{3}\\right)$을 계산한다.",
    "crossConceptKeys": [
      "CC_ANGLE_BISECTOR"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "image": "assets/images/25_효천고_2학기_중간_고1_유사2/q14-problem.svg",
    "rpmPrimaryRecordId": "H1-RPM-206",
    "problemTypeKey": "PT_COORD_SECTION",
    "templateKey": "TPL_SECTION_INTERNAL"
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
      "유한집합 원소의 개수",
      "차집합",
      "최댓값과 최솟값"
    ],
    "content": "어느 반 학생 $40$명을 대상으로 두 봉사 활동 $A, B$의 참여 여부를 조사한 결과, $A$에 참여한 학생이 $24$명, $B$에 참여한 학생이 $28$명이었다. $A$에만 참여한 학생 수를 $x$라 할 때, $x$의 최댓값 $M$과 최솟값 $m$의 합 $M+m$의 값은? [4.4점]",
    "choices": [
      "$8$",
      "$10$",
      "$11$",
      "$12$",
      "$14$"
    ],
    "answer": "④",
    "solution": "전체 반 학생 집합을 $U$, $A, B$에 참여한 학생 집합을 각각 $A, B$라 하면 $n(U)=40$, $n(A)=24$, $n(B)=28$이다.\n교집합의 원소 개수 $n(A\\cap B)$의 범위는\n$$24+28-40\\le n(A\\cap B)\\le 24 \\implies 12\\le n(A\\cap B)\\le 24$$\n$A$에만 참여한 학생 수 $x$는 $x=n(A-B)=n(A)-n(A\\cap B)=24-n(A\\cap B)$이므로\n$$0\\le x\\le 12$$\n따라서 $M=12$, $m=0$이므로 $M+m=12+0=12$이다.",
    "questionPlan": {
      "reason": "두 유한집합의 교집합 크기 범위로부터 차집합 원소 개수의 최댓값과 최솟값 합을 구하는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "교집합 범위 도출 후 x=24-n(A∩B) 대입만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "교집합 원소 수 대신 '$A$에만 참여한 학생 수' $n(A-B)$의 최댓값과 최솟값 합을 구하게 했다.",
    "primaryMethod": "$12\\le n(A\\cap B)\\le 24$를 구한다.",
    "decisiveStep": "$x=24-n(A\\cap B)$에서 $0\\le x\\le 12$, $M+m=12$를 계산한다.",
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
      "집합의 연산",
      "원소의 합"
    ],
    "content": "전체집합 $U=\\{1, 2, 3, \\cdots, 12\\}$의 세 부분집합 $A=\\{1, 3, 5, 7, 9, 11\\}$, $B=\\{2, 3, 5, 7, 11\\}$, $C=\\{1, 2, 4, 8, 9\\}$에 대하여 집합 $(A-B)\\cap(A-C)^c$의 모든 원소의 합은? [4.5점]",
    "choices": [
      "$8$",
      "$10$",
      "$12$",
      "$14$",
      "$16$"
    ],
    "answer": "②",
    "solution": "집합의 연산 법칙을 이용해 식을 먼저 간단히 정리하면\n$$(A-B)\\cap(A-C)^c=(A\\cap B^c)\\cap(A\\cap C^c)^c=(A\\cap B^c)\\cap(A^c\\cup C)=A\\cap B^c\\cap C=(A\\cap C)-B$$\n$A\\cap C=\\{1, 9\\}$이고 $B=\\{2, 3, 5, 7, 11\\}$이므로\n$$(A\\cap C)-B=\\{1, 9\\}$$\n따라서 모든 원소의 합은 $1+9=10$이다.",
    "questionPlan": {
      "reason": "세 유한집합의 복잡한 연산식을 간단히 정리한 뒤 원소의 합을 구하는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "드모르간 법칙과 분배법칙으로 (A∩C)-B로 단순화해 원소 합을 구하는 순수 논리 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "연산식을 $(A-B)\\cap(A-C)^c$로 구성해 $(A\\cap C)-B$로 단순화한 뒤 원소 합을 구하게 했다.",
    "primaryMethod": "$(A-B)\\cap(A-C)^c=(A\\cap C)-B$로 식을 간단히 정리한다.",
    "decisiveStep": "$A\\cap C=\\{1,9\\}$에서 $B$와 겹치는 원소가 없어 합 $10$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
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
      "정점을 지나는 직선",
      "평행이동",
      "원의 넓이 이등분"
    ],
    "content": "직선 $y=k(x-2)+3$을 $x$축의 방향으로 $-3$만큼, $y$축의 방향으로 $1$만큼 평행이동한 직선을 $l$이라 하자. 실수 $k$의 값에 관계없이 직선 $l$이 원 $x^2+y^2+ax+by+5=0$의 넓이를 이등분할 때, 상수 $a, b$에 대하여 $a+b$의 값은? [4.6점]",
    "choices": [
      "$-10$",
      "$-8$",
      "$-6$",
      "$-4$",
      "$-2$"
    ],
    "answer": "③",
    "solution": "직선 $y=k(x-2)+3$은 실수 $k$의 값에 관계없이 항상 정점 $(2, 3)$을 지난다.\n이 직선을 $x$축의 방향으로 $-3$만큼, $y$축의 방향으로 $1$만큼 평행이동한 직선 $l$은 항상 점 $(2-3, 3+1)=(-1, 4)$를 지난다.\n직선 $l$이 원 $x^2+y^2+ax+by+5=0$의 넓이를 $k$의 값에 관계없이 항상 이등분하므로, 원의 중심 $\\left(-\\dfrac{a}{2},\\ -\\dfrac{b}{2}\\right)$가 점 $(-1, 4)$와 일치해야 한다.\n$$-\\dfrac{a}{2}=-1 \\implies a=2, \\quad -\\dfrac{b}{2}=4 \\implies b=-8$$\n(중심 $(-1, 4)$에서 반지름의 제곱은 $(-1)^2+4^2-5=12>0$으로 원이 존재한다.)\n따라서 $a+b=2+(-8)=-6$이다.",
    "questionPlan": {
      "reason": "정점을 지나는 직선의 평행이동 결과가 원의 중심과 일치할 조건으로 원의 계수 합을 구하는 순수 도형의 이동 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "정점 (2,3)의 평행이동 결과와 원의 중심 좌표 비교만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수항 $5$가 있는 원에서 $k$와 무관한 정점이 원의 중심과 일치하도록 해 $a+b$를 구하게 했다.",
    "primaryMethod": "정점 $(2,3)$을 $(-3,+1)$ 평행이동한 점 $(-1,4)$가 원의 중심임을 파악한다.",
    "decisiveStep": "$-\\dfrac{a}{2}=-1, -\\dfrac{b}{2}=4$에서 $a=2, b=-8$, $a+b=-6$을 계산한다.",
    "crossConceptKeys": [
      "CC_CIRCLE_EQUATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-225",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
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
      "반사 최단거리",
      "직사각형"
    ],
    "content": "그림과 같이 네 점 $O(0, 0)$, $A(11, 0)$, $B(11, 14)$, $C(0, 14)$를 꼭짓점으로 하는 직사각형 $OABC$가 있다. 직사각형 $OABC$ 내부의 점 $P(3, 2)$와 점 $Q$에 대하여 선분 $OA$ 위에 $\\angle PR_1O=\\angle QR_1A$가 되는 점 $R_1$, 선분 $AB$ 위에 $\\angle PR_2A=\\angle QR_2B$가 되는 점 $R_2$, 선분 $BC$ 위에 $\\angle PR_3C=\\angle QR_3B$가 되는 점 $R_3$, 선분 $CO$ 위에 $\\angle PR_4O=\\angle QR_4C$가 되는 점 $R_4$를 잡는다. 두 선분의 길이의 합 $\\overline{PR_i}+\\overline{R_i Q}$ ($i=1, 2, 3, 4$)가 모두 일정할 때, 점 $Q$의 좌표는? [4.8점]",
    "choices": [
      "$(7, 11)$",
      "$(8, 12)$",
      "$(8, 11)$",
      "$(9, 12)$",
      "$(7, 12)$"
    ],
    "answer": "②",
    "solution": "점 $Q(x, y)$ ($0<x<11, 0<y<14$)라 하고, 점 $P(3, 2)$를 네 선분 $OA$($y=0$), $AB$($x=11$), $BC$($y=14$), $CO$($x=0$)에 대하여 대칭이동한 점을 각각 $P_1, P_2, P_3, P_4$라 하면\n$$P_1(3, -2), \\quad P_2(19, 2), \\quad P_3(3, 26), \\quad P_4(-3, 2)$$\n입사각과 반사각이 같으므로 각 경우에 $\\overline{PR_i}+\\overline{R_i Q}=\\overline{P_i Q}$이다.\n네 거리 $\\overline{P_1 Q}=\\overline{P_2 Q}=\\overline{P_3 Q}=\\overline{P_4 Q}$가 모두 같으므로\n(1) $\\overline{P_1 Q}^2=\\overline{P_3 Q}^2$에서 $(x-3)^2+(y+2)^2=(x-3)^2+(y-26)^2 \\implies y=12$\n(2) $\\overline{P_2 Q}^2=\\overline{P_4 Q}^2$에서 $(x-19)^2+(y-2)^2=(x+3)^2+(y-2)^2 \\implies x=8$\n실제로 $Q(8, 12)$일 때 $\\overline{P_1 Q}^2=5^2+14^2=221$이고 $\\overline{P_4 Q}^2=11^2+10^2=221$로 모두 일치한다.\n따라서 점 $Q$의 좌표는 $(8, 12)$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_효천고_2학기_중간_고1_유사2_plans/q18-problem.plan.json"
    },
    "solutionPlan": {
      "reason": "네 변에 대한 P의 대칭점 P1~P4에서 Q까지의 거리가 모두 같음을 이용해 Q 좌표를 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직사각형을 제1사분면으로 옮기고 $P(3,2)$와 $11\\times 14$ 직사각형에서 네 대칭 거리가 $\\sqrt{221}$로 일치하도록 설계했다.",
    "primaryMethod": "$P(3,2)$를 네 변에 대칭이동한 $P_1, P_2, P_3, P_4$에서 $Q(x,y)$까지의 거리가 같음을 이용한다.",
    "decisiveStep": "$\\overline{P_1 Q}=\\overline{P_3 Q}$에서 $y=12$, $\\overline{P_2 Q}=\\overline{P_4 Q}$에서 $x=8$을 구한다.",
    "crossConceptKeys": [
      "CC_DISTANCE_TWO_POINTS"
    ],
    "conditionKeys": [
      "COND_BOUNDED_REGION"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "hold": false,
    "image": "assets/images/25_효천고_2학기_중간_고1_유사2/q18-problem.svg",
    "rpmPrimaryRecordId": "H1-RPM-227",
    "problemTypeKey": "PT_MOVE_POINT_REFLECTION",
    "templateKey": "TT_POINT_REFLECTION_BASIC"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "서술형 1",
    "displayNo": "서술형 1",
    "sourceOrdinal": 19,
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
      "점의 대칭이동",
      "직사각형의 넓이"
    ],
    "content": "[서술형 1] 좌표평면 위의 제$1$사분면의 점 $A$를 $x$축, $y$축, 원점에 대하여 대칭이동한 점을 각각 $B, C, D$라 하자. $\\overline{AB}=10$이고 사각형 $ABDC$의 넓이가 $120$일 때, 선분 $AD$의 길이를 구하고 그 과정을 서술하시오. [5점]",
    "choices": [],
    "answer": "$2\\sqrt{61}$",
    "solution": "제$1$사분면의 점 $A$의 좌표를 $(p, q)$ ($p>0, q>0$)라 하면\n$$B(p, -q), \\quad C(-p, q), \\quad D(-p, -q)$$\n선분 $AB$의 길이는 $\\overline{AB}=2q=10$이므로 $q=5$이다.\n사각형 $ABDC$는 가로의 길이가 $\\overline{AC}=2p$, 세로의 길이가 $\\overline{AB}=10$인 직사각형이므로 넓이가 $120$에서\n$$2p\\times 10=120 \\implies 20p=120 \\implies p=6$$\n따라서 선분 $AD$의 길이는\n$$\\overline{AD}=\\sqrt{(2p)^2+(2q)^2}=\\sqrt{12^2+10^2}=\\sqrt{144+100}=\\sqrt{244}=2\\sqrt{61}$$",
    "questionPlan": {
      "reason": "대칭이동으로 만든 직사각형의 한 변과 넓이 조건으로부터 대각선 AD의 길이를 구하는 순수 도형의 이동 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "대칭점 좌표 설정 후 직사각형 넓이 식과 피타고라스 정리 적용만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\overline{AC}$ 길이 대신 사각형 $ABDC$의 넓이 $120$을 조건으로 주어 가로 길이를 역산하게 했다.",
    "primaryMethod": "$\\overline{AB}=2q=10$에서 $q=5$, 직사각형 넓이 $20p=120$에서 $p=6$을 구한다.",
    "decisiveStep": "대각선 $\\overline{AD}=\\sqrt{12^2+10^2}=2\\sqrt{61}$을 계산한다.",
    "crossConceptKeys": [
      "CC_PYTHAGOREAN"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-227",
    "problemTypeKey": "PT_MOVE_POINT_REFLECTION",
    "templateKey": "TT_POINT_REFLECTION_BASIC"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "서술형 2",
    "displayNo": "서술형 2",
    "sourceOrdinal": 20,
    "points": 6.0,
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
      "유한집합 원소의 개수"
    ],
    "content": "[서술형 2] 전체집합 $U$의 두 부분집합 $A, B$에 대하여 $n(U)=100$, $n(A-B)=28$, $n(B-A)=34$, $n((A\\cup B)^c)=15$일 때, $n(A)+n(B)$를 구하고 그 과정을 서술하시오. [6점]",
    "choices": [],
    "answer": "$108$",
    "solution": "여집합의 원소 개수에서 $n(A\\cup B)=n(U)-n((A\\cup B)^c)=100-15=85$이다.\n합집합 $A\\cup B$는 서로소인 세 집합 $A-B$, $A\\cap B$, $B-A$로 나뉘므로\n$$n(A\\cup B)=n(A-B)+n(A\\cap B)+n(B-A)$$\n$$85=28+n(A\\cap B)+34 \\implies n(A\\cap B)=23$$\n따라서\n$$n(A)+n(B)=n(A\\cup B)+n(A\\cap B)=85+23=108$$",
    "questionPlan": {
      "reason": "두 차집합과 합집합 여집합의 원소 개수로 n(A)+n(B)를 구하는 순수 집합 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "서로소 분할 공식으로 교집합 크기를 구한 뒤 n(A)+n(B) 합산으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 집합 크기 대신 $n(A-B)$와 $n(B-A)$를 주어 교집합과 $n(A)+n(B)$를 구하게 했다.",
    "primaryMethod": "$n(A\\cup B)=85$와 $85=28+n(A\\cap B)+34$에서 $n(A\\cap B)=23$을 구한다.",
    "decisiveStep": "$n(A)+n(B)=85+23=108$을 계산한다.",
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
      "내분점",
      "외분점"
    ],
    "content": "[서술형 3] 두 점 $A(-3, -4)$, $B(7, 6)$과 직선 $AB$ 위의 점 $C$가 $3\\overline{AC}=2\\overline{BC}$를 만족시킬 때, 점 $C$의 좌표를 모두 구하고 그 과정을 서술하시오. [6점]",
    "choices": [],
    "answer": "$(1, 0)$, $(-23, -24)$",
    "solution": "$3\\overline{AC}=2\\overline{BC}$에서 $\\overline{AC}:\\overline{BC}=2:3$이다.\n점 $C$는 직선 $AB$ 위의 점이므로 선분 $AB$를 $2:3$으로 내분하는 점 또는 $2:3$으로 외분하는 점이다.\n(1) 선분 $AB$를 $2:3$으로 내분하는 점 $C_1$의 좌표는\n$$C_1\\left(\\dfrac{2\\cdot 7+3(-3)}{2+3},\\ \\dfrac{2\\cdot 6+3(-4)}{2+3}\\right)=C_1(1, 0)$$\n(2) 선분 $AB$를 $2:3$으로 외분하는 점 $C_2$의 좌표는\n$$C_2\\left(\\dfrac{2\\cdot 7-3(-3)}{2-3},\\ \\dfrac{2\\cdot 6-3(-4)}{2-3}\\right)=C_2(-23, -24)$$\n따라서 구하는 점 $C$의 좌표는 $(1, 0)$, $(-23, -24)$이다.",
    "questionPlan": {
      "reason": "직선 AB 위에서 길이 비 조건을 만족하는 내분점과 외분점을 모두 구하는 순수 평면좌표 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "비례식을 2:3 내분·외분으로 해석해 두 점 좌표를 각각 계산하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "길이 비를 $2:3$으로 바꾸어 외분점이 $A$ 바깥쪽으로 나오는 두 점 $(1,0), (-23,-24)$를 모두 찾게 했다.",
    "primaryMethod": "$\\overline{AC}:\\overline{BC}=2:3$에서 $2:3$ 내분점과 $2:3$ 외분점의 두 경우를 나눈다.",
    "decisiveStep": "내분점 $(1,0)$과 외분점 $(-23,-24)$를 각각 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-207",
    "problemTypeKey": "PT_COORD_SECTION",
    "templateKey": "TPL_SECTION_EXTERNAL"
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
    "subUnitKey": "H22-C2-03-CIRCLE_EQUATION",
    "conceptClusterKey": "H22-C2-03-CIRCLE_EQUATION",
    "category": "원의 방정식",
    "tags": [
      "서술형",
      "축에 동시에 접하는 원",
      "원의 넓이"
    ],
    "content": "[서술형 4] 점 $(4, -2)$를 지나고 $x$축과 $y$축에 동시에 접하는 두 원의 넓이의 합을 구하고, 그 과정을 서술하시오. [6점]",
    "choices": [],
    "answer": "$104\\pi$",
    "solution": "점 $(4, -2)$가 제$4$사분면 위에 있으므로 $x$축과 $y$축에 동시에 접하는 원의 중심을 $(r, -r)$ ($r>0$), 반지름의 길이를 $r$라 할 수 있다.\n원의 방정식은 $(x-r)^2+(y+r)^2=r^2$이고 점 $(4, -2)$를 지나므로\n$$(4-r)^2+(-2+r)^2=r^2 \\implies r^2-8r+16+r^2-4r+4=r^2$$\n$$r^2-12r+20=0 \\implies (r-2)(r-10)=0$$\n따라서 두 원의 반지름의 길이는 $r_1=2$, $r_2=10$이다.\n그러므로 두 원의 넓이의 합은\n$$\\pi\\cdot 2^2+\\pi\\cdot 10^2=4\\pi+100\\pi=104\\pi$$",
    "questionPlan": {
      "reason": "제4사분면의 한 점을 지나며 두 좌표축에 동시에 접하는 두 원의 넓이의 합을 구하는 순수 원 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "제4사분면 접원 방정식에 점 대입으로 두 반지름을 구해 넓이를 합산하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중심 사이의 거리 대신 제4사분면에서 두 원의 넓이의 합을 구하도록 목표를 전환했다.",
    "primaryMethod": "제$4$사분면 접원 $(x-r)^2+(y+r)^2=r^2$에 $(4,-2)$를 대입해 $r^2-12r+20=0$을 얻는다.",
    "decisiveStep": "두 반지름 $2, 10$으로 두 원의 넓이의 합 $104\\pi$를 계산한다.",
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
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "서술형 5",
    "displayNo": "서술형 5",
    "sourceOrdinal": 23,
    "points": 7.0,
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
      "평행이동",
      "절댓값 그래프",
      "순서쌍의 개수"
    ],
    "content": "[서술형 5] $|a|\\le 7$, $|b|\\le 3$인 두 정수 $a, b$에 대하여 함수 $y=|x|$의 그래프를 $x$축의 방향으로 $a$만큼, $y$축의 방향으로 $b$만큼 평행이동한 함수의 그래프가 원 $x^2+y^2-6x-2y+1=0$의 중심을 지날 때, 두 수 $a, b$의 모든 순서쌍 $(a, b)$의 개수를 구하고 그 과정을 서술하시오. [7점]",
    "choices": [],
    "answer": "$9$",
    "solution": "원 $x^2+y^2-6x-2y+1=0$을 표준형으로 고치면 $(x-3)^2+(y-1)^2=9$이므로 중심은 $(3, 1)$이다.\n함수 $y=|x|$의 그래프를 $x$축의 방향으로 $a$만큼, $y$축의 방향으로 $b$만큼 평행이동한 함수의 식은 $y=|x-a|+b$이다.\n이 그래프가 점 $(3, 1)$을 지나므로\n$$1=|3-a|+b \\implies |a-3|=1-b$$\n$|a-3|\\ge 0$이므로 $1-b\\ge 0$, 즉 $b\\le 1$이어야 하고, $|b|\\le 3$인 정수 $b$는 $-3, -2, -1, 0, 1$이다.\n- $b=1$일 때: $|a-3|=0 \\implies a=3$ ($1$개)\n- $b=0$일 때: $|a-3|=1 \\implies a=2, 4$ ($2$개)\n- $b=-1$일 때: $|a-3|=2 \\implies a=1, 5$ ($2$개)\n- $b=-2$일 때: $|a-3|=3 \\implies a=0, 6$ ($2$개)\n- $b=-3$일 때: $|a-3|=4 \\implies a=-1, 7$ ($2$개)\n모든 $a$의 값이 $|a|\\le 7$을 만족하므로 구하는 순서쌍 $(a, b)$의 개수는 $1+2+2+2+2=9$이다.",
    "questionPlan": {
      "reason": "제한된 정수 범위에서 절댓값 그래프 평행이동이 원의 중심을 지나는 순서쌍 개수를 구하는 순수 도형의 이동 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "원 중심 (3,1) 대입으로 |a-3|=1-b를 얻은 뒤 b 값별 정수 a 개수를 세는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정수 범위와 원을 새로 설정하고 순서쌍 나열에서 모든 순서쌍 $(a,b)$의 개수를 구하게 했다.",
    "primaryMethod": "원의 중심 $(3,1)$을 $y=|x-a|+b$에 대입해 $|a-3|=1-b$를 얻는다.",
    "decisiveStep": "$-3\\le b\\le 1$인 각 정수 $b$에 대응하는 정수 $a$를 세어 총 $9$개를 구한다.",
    "crossConceptKeys": [
      "CC_CIRCLE_EQUATION"
    ],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-225",
    "problemTypeKey": null,
    "templateKey": null
  }
];
