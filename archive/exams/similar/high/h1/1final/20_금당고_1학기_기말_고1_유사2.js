window.examTitle = "20_금당고_1학기_기말_고1_유사2";
window.examDisplayTitle = "2020 금당고 1학기 기말고사 고1 수학 유사2";
window.examMeta = {
  "stem": "20_금당고_1학기_기말_고1_유사2",
  "sourceArchiveFile": "original/high/h1/1final/20_금당고_1학기_기말_고1_기출.js",
  "examFolder": "1final",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 22,
  "totalScore": 100.0,
  "ans_seq": [
    3,
    4,
    1,
    2,
    4,
    3,
    2,
    2,
    3,
    1,
    5,
    3,
    5,
    5,
    2,
    1,
    5,
    1,
    4,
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
    "points": 3.8,
    "questionType": "객관식",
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
      "객관식",
      "수직선",
      "내분점",
      "두 점 사이의 거리"
    ],
    "content": "수직선 위의 두 점 $A(-2)$, $B(b)$에 대하여 선분 $AB$를 $2:1$로 내분하는 점 $P$와 점 $A$ 사이의 거리가 $6$일 때, 모든 실수 $b$의 값의 합은? [3.8점]",
    "choices": [
      "$-8$",
      "$-6$",
      "$-4$",
      "$4$",
      "$8$"
    ],
    "answer": "③",
    "solution": "선분 $AB$를 $2:1$로 내분하는 점 $P$의 좌표는 $\\dfrac{2b-2}{3}$이다.\n점 $P$와 점 $A(-2)$ 사이의 거리가 $6$이므로\n$$\\left|\\dfrac{2b-2}{3}-(-2)\\right|=6 \\implies \\left|\\dfrac{2b+4}{3}\\right|=6$$\n즉, $|b+2|=9$이므로 $b+2=9$ 또는 $b+2=-9$이다.\n따라서 $b=7$ 또는 $b=-11$이고, 모든 실수 $b$의 값의 합은 $7+(-11)=-4$이다.\n정답은 ③이다.",
    "questionPlan": {
      "reason": "수직선 위 내분점과 두 점 사이의 거리를 식으로 세워 푸는 순수 대수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "내분점 공식과 절댓값 방정식만으로 전개되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 거리 계산 대신 내분점과 거리를 결합하여 미지수 합을 구하게 했다.",
    "primaryMethod": "내분점 좌표를 $b$로 나타낸 뒤 점 $A$와의 거리를 절댓값 방정식으로 세운다.",
    "decisiveStep": "$|b+2|=9$에서 두 해 $b=7, -11$을 구하여 합산한다.",
    "crossConceptKeys": [
      "CC_INTERNAL_DIVISION"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-055",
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
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-GEOMETRY_APPLICATION",
    "conceptClusterKey": "H15-SA-09-GEOMETRY_APPLICATION",
    "category": "평면좌표",
    "tags": [
      "객관식",
      "내분점",
      "외분점",
      "중점"
    ],
    "content": "좌표평면 위의 두 점 $A(-1,3)$, $B(5,-3)$에 대하여 선분 $AB$를 $2:1$로 내분하는 점을 $P$, $3:1$로 외분하는 점을 $Q$라 할 때, 선분 $PQ$의 중점의 좌표는? [3.8점]",
    "choices": [
      "$\\left(\\dfrac{9}{2},-\\dfrac{5}{2}\\right)$",
      "$\\left(5,-\\dfrac{7}{2}\\right)$",
      "$\\left(\\dfrac{11}{2},-3\\right)$",
      "$\\left(\\dfrac{11}{2},-\\dfrac{7}{2}\\right)$",
      "$\\left(\\dfrac{13}{2},-\\dfrac{9}{2}\\right)$"
    ],
    "answer": "④",
    "solution": "선분 $AB$를 $2:1$로 내분하는 점 $P$의 좌표는\n$$P\\left(\\dfrac{2\\cdot 5+1\\cdot(-1)}{2+1},\\;\\dfrac{2\\cdot(-3)+1\\cdot 3}{2+1}\\right)=P(3,-1)$$\n선분 $AB$를 $3:1$로 외분하는 점 $Q$의 좌표는\n$$Q\\left(\\dfrac{3\\cdot 5-1\\cdot(-1)}{3-1},\\;\\dfrac{3\\cdot(-3)-1\\cdot 3}{3-1}\\right)=Q(8,-6)$$\n따라서 선분 $PQ$의 중점의 좌표는\n$$\\left(\\dfrac{3+8}{2},\\;\\dfrac{-1+(-6)}{2}\\right)=\\left(\\dfrac{11}{2},-\\dfrac{7}{2}\\right)$$\n정답은 ④이다.",
    "questionPlan": {
      "reason": "내분점, 외분점, 중점 공식을 순차 적용하는 순수 좌표 계산 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "좌표 공식 대입만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단일 외분점 대신 내분점·외분점·중점을 순차 결합했다.",
    "primaryMethod": "내분점 $P$와 외분점 $Q$의 좌표를 각각 구한 뒤 선분 $PQ$의 중점을 계산한다.",
    "decisiveStep": "$P(3,-1)$과 $Q(8,-6)$의 중점 $\\left(\\dfrac{11}{2},-\\dfrac{7}{2}\\right)$을 구한다.",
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
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "conceptClusterKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "category": "직선의 방정식",
    "tags": [
      "객관식",
      "직선의 방정식",
      "기울기",
      "평행"
    ],
    "content": "두 점 $(1,-4)$, $(-3,2)$를 지나는 직선에 평행하고 점 $(2,1)$을 지나는 직선의 방정식이 $ax+by-8=0$일 때, 상수 $a, b$에 대하여 $a+b$의 값은? [3.8점]",
    "choices": [
      "$5$",
      "$4$",
      "$3$",
      "$2$",
      "$1$"
    ],
    "answer": "①",
    "solution": "두 점 $(1,-4)$, $(-3,2)$를 지나는 직선의 기울기는\n$$\\dfrac{2-(-4)}{-3-1}=\\dfrac{6}{-4}=-\\dfrac{3}{2}$$\n평행한 직선은 기울기가 같으므로, 기울기가 $-\\dfrac{3}{2}$이고 점 $(2,1)$을 지나는 직선의 방정식은\n$$y-1=-\\dfrac{3}{2}(x-2) \\implies 3x+2y-8=0$$\n따라서 $a=3$, $b=2$이므로 $a+b=5$이다.\n정답은 ⑤이다.",
    "questionPlan": {
      "reason": "두 점으로 기울기를 구해 평행한 직선의 방정식을 세우는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "기울기 공식과 점-기울기 형식으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 한 점과 기울기 제시에서 두 점을 이용한 기울기 추출 및 일반형 계수 비교로 전환했다.",
    "primaryMethod": "두 점의 좌표로 기울기 $-\\dfrac{3}{2}$를 구하고 점 $(2,1)$을 지나는 직선의 방정식을 일반형으로 정리한다.",
    "decisiveStep": "$3x+2y-8=0$과 $ax+by-8=0$을 비교해 $a=3, b=2$를 얻는다.",
    "crossConceptKeys": [
      "CC_LINE_PARALLEL"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-061",
    "problemTypeKey": "PT_LINE_RELATION",
    "templateKey": "TPL_RELATION_PARALLEL_PARAMETER"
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
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "conceptClusterKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "category": "두 직선의 평행과 수직",
    "tags": [
      "객관식",
      "직선",
      "수직",
      "평행"
    ],
    "content": "두 직선 $2x+ay-3=0$과 $(a+1)x+6y+5=0$이 서로 수직이 되도록 하는 상수 $a$의 값과, 서로 평행이 되도록 하는 양수 $a$의 값의 합은? [3.8점]",
    "choices": [
      "$\\dfrac{9}{4}$",
      "$\\dfrac{11}{4}$",
      "$\\dfrac{13}{4}$",
      "$\\dfrac{15}{4}$",
      "$\\dfrac{17}{4}$"
    ],
    "answer": "②",
    "solution": "두 직선이 서로 수직일 조건은 $2(a+1)+a\\cdot 6=0$이므로 $8a+2=0$, 즉 $a=-\\dfrac{1}{4}$이다.\n두 직선이 서로 평행일 조건은 $\\dfrac{2}{a+1}=\\dfrac{a}{6}\\neq\\dfrac{-3}{5}$이다.\n$a(a+1)=12$에서 $a^2+a-12=(a+4)(a-3)=0$이므로 양수 $a$는 $3$이다.\n(이때 $\\dfrac{3}{6}=\\dfrac{1}{2}\\neq -\\dfrac{3}{5}$이므로 평행 조건을 만족한다.)\n따라서 구하는 합은 $-\\dfrac{1}{4}+3=\\dfrac{11}{4}$이다.\n정답은 ②이다.",
    "questionPlan": {
      "reason": "두 직선의 수직 조건과 평행 조건을 각각 풀어 합을 구하는 순수 대수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "일반형 직선의 수직·평행 계수 조건식만으로 전개되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "수직 조건 단독 확인에서 수직·평행 조건을 동시에 판별하는 구조로 확장했다.",
    "primaryMethod": "일반형의 수직 조건 $AA'+BB'=0$과 평행 조건 $\\dfrac{A}{A'}=\\dfrac{B}{B'}\\neq\\dfrac{C}{C'}$를 각각 적용한다.",
    "decisiveStep": "수직일 때 $a=-\\dfrac{1}{4}$, 평행일 때 양수 $a=3$을 구하여 합산한다.",
    "crossConceptKeys": [
      "CC_QUADRATIC_EQUATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-062",
    "problemTypeKey": "PT_LINE_RELATION",
    "templateKey": "TPL_RELATION_PERPENDICULAR_PARAMETER"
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
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-INTERSECTION",
    "conceptClusterKey": "H15-SA-11-INTERSECTION",
    "category": "원과 직선의 위치 관계",
    "tags": [
      "객관식",
      "원",
      "직선",
      "교점"
    ],
    "content": "원 $(x-1)^2+(y+2)^2=10$과 직선 $3x-y+k=0$이 서로 다른 두 점에서 만나도록 하는 정수 $k$의 개수는? [3.8점]",
    "choices": [
      "$16$",
      "$17$",
      "$18$",
      "$19$",
      "$20$"
    ],
    "answer": "④",
    "solution": "원의 중심 $(1,-2)$와 직선 $3x-y+k=0$ 사이의 거리 $d$는\n$$d=\\dfrac{|3\\cdot 1-(-2)+k|}{\\sqrt{3^2+(-1)^2}}=\\dfrac{|k+5|}{\\sqrt{10}}$$\n원과 직선이 서로 다른 두 점에서 만나려면 $d<r=\\sqrt{10}$이어야 하므로\n$$\\dfrac{|k+5|}{\\sqrt{10}}<\\sqrt{10} \\implies |k+5|<10$$\n따라서 $-15<k<5$이고, 이를 만족하는 정수 $k$는 $-14$부터 $4$까지 모두 $4-(-14)+1=19$개다.\n정답은 ④이다.",
    "questionPlan": {
      "reason": "원의 중심과 직선 사이의 거리와 반지름을 비교하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "점과 직선 사이의 거리 공식과 일차절댓값 부등식만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원점이 중심인 원에서 평행이동된 원으로 바꾸고, 부등식 끝값 합 대신 정수 개수를 묻도록 변경했다.",
    "primaryMethod": "중심 $(1,-2)$와 직선 사이의 거리가 반지름 $\\sqrt{10}$보다 작다는 부등식을 세운다.",
    "decisiveStep": "$-15<k<5$를 만족하는 정수 $k$의 개수 $19$를 구한다.",
    "crossConceptKeys": [
      "CC_ABSOLUTE_INEQUALITY"
    ],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-068",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_INTERSECTION_COUNT"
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
      "판별식",
      "항상 성립"
    ],
    "content": "모든 실수 $x$에 대하여 부등식 $kx^2-4x+k+3>0$이 항상 성립하도록 하는 정수 $k$의 최솟값은? [3.8점]",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "③",
    "solution": "$k=0$이면 $-4x+3>0$이 되어 모든 실수 $x$에 대해 성립하지 않는다.\n따라서 이차부등식이어야 하고 모든 실수 $x$에서 항상 양수이려면 최고차항 계수 $k>0$이고 판별식 $D<0$이어야 한다.\n$$\\dfrac{D}{4}=(-2)^2-k(k+3)=4-k^2-3k<0$$\n$k^2+3k-4=(k+4)(k-1)>0$에서 $k<-4$ 또는 $k>1$이다.\n$k>0$과 연립하면 $k>1$이므로 정수 $k$의 최솟값은 $2$이다.\n정답은 ③이다.",
    "questionPlan": {
      "reason": "이차부등식의 절대부등식 조건(최고차항 부호 및 판별식)을 판정하는 순수 대수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$k=0$ 경계 확인과 판별식 부등식 풀이로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수항 미지수에서 최고차항 미지수 $k$를 포함시켜 $k>0$ 및 이차부등식 조건을 함께 판별하게 했다.",
    "primaryMethod": "$k=0$ 여부를 먼저 확인한 뒤 $k>0$과 $D/4<0$을 연립한다.",
    "decisiveStep": "$k>1$에서 정수 $k$의 최솟값 $2$를 결정한다.",
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-047",
    "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
    "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL"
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
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H15-SA-04-COMPLEX_OPERATION",
    "category": "복소수",
    "tags": [
      "객관식",
      "삼차방정식",
      "허근",
      "켤레복소수"
    ],
    "content": "삼차방정식 $x^3=1$의 한 허근을 $\\omega$라 할 때, [보기]에서 옳은 것만을 있는 대로 고른 것은? (단, $\\overline{\\omega}$는 $\\omega$의 켤레복소수이다.)<br>[보기]<br>ㄱ. $\\omega^2+\\omega+1=0$<br>ㄴ. $\\omega^2=-\\overline{\\omega}$<br>ㄷ. $\\dfrac{1}{1+\\omega}+\\dfrac{1}{1+\\overline{\\omega}}=1$ [3.8점]",
    "choices": [
      "ㄱ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "②",
    "solution": "$\\omega^3-1=(\\omega-1)(\\omega^2+\\omega+1)=0$이고 $\\omega$는 허근이므로 $\\omega^2+\\omega+1=0$이다. (ㄱ 참)\n이차방정식 $x^2+x+1=0$의 두 근이 $\\omega, \\overline{\\omega}$이므로 $\\omega+\\overline{\\omega}=-1$, $\\omega\\overline{\\omega}=1$이다.\n따라서 $\\omega^2=-\\omega-1=\\overline{\\omega}$이므로 ㄴ은 거짓이다.\nㄷ을 확인하면\n$$\\dfrac{1}{1+\\omega}+\\dfrac{1}{1+\\overline{\\omega}}=\\dfrac{2+(\\omega+\\overline{\\omega})}{1+(\\omega+\\overline{\\omega})+\\omega\\overline{\\omega}}=\\dfrac{2-1}{1-1+1}=1$$\n이므로 ㄷ은 참이다. 따라서 옳은 것은 ㄱ, ㄷ이다.\n정답은 ②이다.",
    "questionPlan": {
      "reason": "$x^3=1$의 허근 $\\omega$의 성질과 근과 계수의 관계를 판별하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "인수분해와 근과 계수의 관계 대입만으로 전개되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x^3=-1$에서 $x^3=1$로 전환하고 참·거짓 혼합 선지(ㄱ, ㄷ)로 판별 부담을 높였다.",
    "primaryMethod": "$\\omega^2+\\omega+1=0$과 근과 계수의 관계 $\\omega+\\overline{\\omega}=-1$, $\\omega\\overline{\\omega}=1$을 이용한다.",
    "decisiveStep": "ㄴ에서 $\\omega^2=\\overline{\\omega}$임을 보여 거짓으로 판정하고 ㄷ을 통분해 확인한다.",
    "crossConceptKeys": [
      "CC_VIETA_RELATIONS"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-025",
    "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
    "templateKey": "TPL_H1_COMPLEX_I_PERIOD"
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
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-HIGHER_EQUATION",
    "conceptClusterKey": "H15-SA-07-HIGHER_EQUATION",
    "category": "고차방정식의 풀이",
    "tags": [
      "객관식",
      "사차방정식",
      "상반방정식",
      "허근"
    ],
    "content": "사차방정식 $x^4-3x^3+4x^2-3x+1=0$의 한 허근을 $\\alpha$라 할 때, $\\alpha+\\dfrac{1}{\\alpha}$의 값은? [3.8점]",
    "choices": [
      "$-1$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "②",
    "solution": "$x=0$은 근이 아니므로 양변을 $x^2$으로 나누면\n$$\\left(x^2+\\dfrac{1}{x^2}\\right)-3\\left(x+\\dfrac{1}{x}\\right)+4=0$$\n$t=x+\\dfrac{1}{x}$이라 하면 $x^2+\\dfrac{1}{x^2}=t^2-2$이므로\n$$t^2-3t+2=(t-1)(t-2)=0 \\implies t=1 \\text{ 또는 } t=2$$\n$t=2$이면 $x+\\dfrac{1}{x}=2$, 즉 $(x-1)^2=0$으로 실근 $x=1$을 가진다.\n$t=1$이면 $x^2-x+1=0$으로 판별식 $D=1-4=-3<0$이므로 허근을 가진다.\n따라서 한 허근 $\\alpha$에 대하여 $\\alpha+\\dfrac{1}{\\alpha}=1$이다.\n정답은 ②이다.",
    "questionPlan": {
      "reason": "상반방정식을 $t=x+\\frac{1}{x}$ 치환으로 풀어 허근 조건을 가려내는 순수 대수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "치환과 판별식을 통한 실근·허근 분리만으로 전개되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 중근형 상반방정식에서 실근과 허근이 섞인 상반방정식으로 바꾸어 허근 조건을 판별하게 했다.",
    "primaryMethod": "양변을 $x^2$으로 나눈 뒤 $t=x+\\dfrac{1}{x}$로 치환해 $t$의 값을 구한다.",
    "decisiveStep": "$t=2$는 실근, $t=1$은 허근을 낳음을 판별해 $\\alpha+\\dfrac{1}{\\alpha}=1$을 선택한다.",
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-040",
    "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
    "templateKey": "TPL_H1_HIGHER_SUBSTITUTION_REDUCTION"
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
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-DISTANCE_ANGLE",
    "conceptClusterKey": "H15-SA-10-DISTANCE_ANGLE",
    "category": "직선 사이의 거리와 각",
    "tags": [
      "객관식",
      "직선",
      "각의 이등분선",
      "기울기"
    ],
    "content": "두 직선 $3x-4y+2=0$과 $4x+3y-9=0$이 이루는 각을 이등분하는 두 직선 중 기울기가 양수인 직선이 점 $(k,3)$을 지날 때, 상수 $k$의 값은? [3.8점]",
    "choices": [
      "$\\dfrac{8}{7}$",
      "$\\dfrac{9}{7}$",
      "$\\dfrac{10}{7}$",
      "$\\dfrac{11}{7}$",
      "$\\dfrac{12}{7}$"
    ],
    "answer": "③",
    "solution": "두 직선으로부터 같은 거리에 있는 점 $(x,y)$의 자취는\n$$\\dfrac{|3x-4y+2|}{\\sqrt{3^2+(-4)^2}}=\\dfrac{|4x+3y-9|}{\\sqrt{4^2+3^2}}$$\n즉, $|3x-4y+2|=|4x+3y-9|$이다.\n① $3x-4y+2=4x+3y-9 \\implies x+7y-11=0$ (기울기 $-\\dfrac{1}{7}<0$)\n② $3x-4y+2=-(4x+3y-9) \\implies 7x-y-7=0$ (기울기 $7>0$)\n기울기가 양수인 직선은 $7x-y-7=0$이고, 점 $(k,3)$을 지나므로 $7k-3-7=0$에서 $k=\\dfrac{10}{7}$이다.\n정답은 ③이다.",
    "questionPlan": {
      "reason": "두 직선의 각의 이등분선을 구한 뒤 점의 좌표를 대입하는 순수 해석기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "점과 직선 사이의 거리 공식과 부호 분기만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선 방정식 선택에서 기울기 양수 조건을 판별한 뒤 미지 좌표 $k$를 구하게 확장했다.",
    "primaryMethod": "두 직선까지의 거리가 같음을 이용해 두 각의 이등분선을 구하고 기울기 부호로 선택한다.",
    "decisiveStep": "$7x-y-7=0$에 $(k,3)$을 대입해 $k=\\dfrac{10}{7}$을 구한다.",
    "crossConceptKeys": [
      "CC_POINT_LINE_DISTANCE"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-064",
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
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-LINE_EQUATION",
    "conceptClusterKey": "H15-SA-10-LINE_EQUATION",
    "category": "직선의 방정식",
    "tags": [
      "객관식",
      "직선",
      "정점",
      "선분"
    ],
    "content": "직선 $m(x+2)-y+1=0$이 두 점 $A(2,5)$, $B(4,-1)$을 잇는 선분 $AB$와 만나도록 하는 실수 $m$의 값의 범위가 $\\alpha \\le m \\le \\beta$일 때, $\\alpha+\\beta$의 값은? [4점]",
    "choices": [
      "$\\dfrac{2}{3}$",
      "$1$",
      "$\\dfrac{4}{3}$",
      "$\\dfrac{5}{3}$",
      "$2$"
    ],
    "answer": "①",
    "solution": "직선 $m(x+2)-y+1=0$, 즉 $y=m(x+2)+1$은 실수 $m$의 값에 관계없이 항상 정점 $P(-2,1)$을 지나고 기울기가 $m$인 직선이다.\n직선이 선분 $AB$와 만나려면 기울기 $m$이 직선 $PB$의 기울기와 직선 $PA$의 기울기 사이에 있어야 한다.\n직선 $PA$의 기울기는 $\\dfrac{5-1}{2-(-2)}=1$, 직선 $PB$의 기울기는 $\\dfrac{-1-1}{4-(-2)}=-\\dfrac{1}{3}$이다.\n따라서 $-\\dfrac{1}{3}\\le m\\le 1$이므로 $\\alpha=-\\dfrac{1}{3}$, $\\beta=1$이고, $\\alpha+\\beta=\\dfrac{2}{3}$이다.\n정답은 ①이다.",
    "questionPlan": {
      "reason": "정점을 지나는 직선이 선분과 만날 조건을 기울기 범위로 구하는 순수 해석기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "정점 추출과 두 끝점과의 기울기 계산만으로 전개되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제1사분면 교점 조건에서 정점 지나는 직선과 선분의 만남 조건으로 구조를 전환했다.",
    "primaryMethod": "주어진 직선이 항상 지나는 정점 $P(-2,1)$을 찾고 두 끝점 $A, B$를 지날 때의 기울기를 구한다.",
    "decisiveStep": "$-\\dfrac{1}{3}\\le m\\le 1$에서 $\\alpha+\\beta=\\dfrac{2}{3}$를 계산한다.",
    "crossConceptKeys": [
      "CC_SLOPE"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-059",
    "problemTypeKey": "PT_LINE_EQUATION",
    "templateKey": "TPL_LINE_POINT_SLOPE"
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
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "category": "이차함수",
    "tags": [
      "객관식",
      "이차함수",
      "그래프",
      "부등식"
    ],
    "content": "두 이차함수 $y=f(x)$와 $y=g(x)$의 그래프의 $x$절편은 각각 $1,6$과 $1,8$이고, 두 그래프는 모두 점 $(7,6)$을 지난다. 다음 중 옳지 않은 것은? [4점]",
    "choices": [
      "$f(x)>0$의 해는 $x<1$ 또는 $x>6$이다.",
      "$g(x)>0$의 해는 $1<x<8$이다.",
      "$f(x)g(x)>0$을 만족하는 정수 $x$는 $7$뿐이다.",
      "$f(x)$의 이차항의 계수가 $1$이면, $g(x)$의 이차항의 계수는 $-1$이다.",
      "방정식 $f(x-3)=0$의 두 근의 합은 $1$이다."
    ],
    "answer": "⑤",
    "solution": "$f(x)=a(x-1)(x-6)$, $g(x)=c(x-1)(x-8)$에서 $6a=-6c=6$이므로 $a=1$, $c=-1$이다.<br>그래프에서 $f(x)=0$의 두 근은 $1, 6$이고 $y=f(x)$는 아래로 볼록하므로 $f(x)>0$의 해는 $x<1$ 또는 $x>6$이다. (① 옳음)\n$g(x)=0$의 두 근은 $1, 8$이고 $y=g(x)$는 위로 볼록하므로 $g(x)>0$의 해는 $1<x<8$이다. (② 옳음)\n$f(x)g(x)>0$이려면 두 함수의 부호가 같아야 하므로 $6<x<8$이고, 이를 만족하는 정수는 $x=7$뿐이다. (③ 옳음)\n두 그래프의 교점이 $(7,6)$이므로 $f(x)=(x-1)(x-6)$이면 $f(7)=6$이고, $g(x)=c(x-1)(x-8)$에서 $g(7)=-6c=6$이므로 $c=-1$이다. (④ 옳음)\n방정식 $f(x-3)=0$에서 $x-3=1$ 또는 $x-3=6$이므로 $x=4$ 또는 $x=9$이다. 따라서 두 근의 합은 $4+9=13$이므로 ⑤가 옳지 않다.\n정답은 ⑤이다.",
    "questionPlan": {
      "mode": "EXEMPT",
      "reason": "그래프의 절편과 교점이 발문에 주어지고 계수가 표시된 그래프는 해설에 제시한다."
    },
    "solutionPlan": {
      "mode": "ENGINE",
      "capability": "piecewise-polynomial-spike-v1",
      "planPath": "20_금당고_1학기_기말_고1_유사2_plans/q11-problem.plan.json"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근과 교점 좌표를 새롭게 설정하고 평행이동 방정식의 두 근의 합을 판정하게 했다.",
    "primaryMethod": "그래프에서 $f(x)=0, g(x)=0$의 근과 교점 $(7,6)$을 읽어 각 선지의 참·거짓을 판별한다.",
    "decisiveStep": "$f(x-3)=0$의 근이 $x=4, 9$이므로 두 근의 합이 $13$임을 확인해 ⑤를 고른다.",
    "crossConceptKeys": [
      "CC_TRANSLATION"
    ],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "solutionImage": "assets/images/20_금당고_1학기_기말_고1_유사2/q11-problem.svg",
    "rpmPrimaryRecordId": "H1-RPM-037",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL"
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
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-CIRCLE_EQUATION",
    "conceptClusterKey": "H15-SA-11-CIRCLE_EQUATION",
    "category": "원의 방정식",
    "tags": [
      "객관식",
      "원",
      "직선",
      "거리"
    ],
    "content": "원 $x^2+y^2-4x+2y-4=0$ 위를 움직이는 점 $P$와 직선 $3x+4y+18=0$ 사이의 거리의 최댓값을 $M$, 최솟값을 $m$이라 할 때, $M \\times m$의 값은? [4점]",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "③",
    "solution": "원의 방정식을 표준형으로 고치면 $(x-2)^2+(y+1)^2=9$이므로 중심은 $C(2,-1)$, 반지름의 길이는 $r=3$이다.\n중심 $C(2,-1)$과 직선 $3x+4y+18=0$ 사이의 거리 $d$는\n$$d=\\dfrac{|3\\cdot 2+4\\cdot(-1)+18|}{\\sqrt{3^2+4^2}}=\\dfrac{20}{5}=4$$\n$d>r$이므로 거리의 최댓값은 $M=d+r=4+3=7$, 최솟값은 $m=d-r=4-3=1$이다.\n따라서 $M \\times m = 7 \\times 1 = 7$이다.\n정답은 ③이다.",
    "questionPlan": {
      "reason": "원 위의 점과 직선 사이 거리의 최댓값·최솟값의 곱을 구하는 순수 해석기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "원 표준형 변환과 중심-직선 거리 공식만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "넓이 합 대신 원 위의 점과 직선 사이 거리의 최댓값과 최솟값의 곱을 구하게 했다.",
    "primaryMethod": "원을 표준형으로 변환해 중심과 반지름을 구하고 중심과 직선 사이 거리 $d$를 계산한다.",
    "decisiveStep": "$M=d+r=7$, $m=d-r=1$을 구해 $M \\times m = 7$을 얻는다.",
    "crossConceptKeys": [
      "CC_POINT_LINE_DISTANCE"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-066",
    "problemTypeKey": "PT_CIRCLE_EQUATION",
    "templateKey": "TM_CIRCLE_CENTER_RADIUS"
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
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-INTERSECTION",
    "conceptClusterKey": "H15-SA-11-INTERSECTION",
    "category": "원과 직선의 위치 관계",
    "tags": [
      "객관식",
      "원",
      "축에 접하는 원",
      "현의 길이"
    ],
    "content": "중심이 제1사분면의 직선 $y=2x-1$ 위에 있고 $x$축에 접하는 원이 $y$축과 만나서 생기는 현의 길이가 $8$일 때, 이 원의 반지름의 길이는? [4점]",
    "choices": [
      "$9$",
      "$8$",
      "$7$",
      "$6$",
      "$5$"
    ],
    "answer": "⑤",
    "solution": "원의 중심이 직선 $y=2x-1$ 위에 있고 제1사분면에 있으므로 중심을 $(a, 2a-1)$ ($a>\\dfrac{1}{2}$)이라 할 수 있다.\n원이 $x$축에 접하므로 반지름의 길이는 $r=2a-1$이다.\n$y$축과 만나서 생기는 현의 길이가 $8$이므로 원의 중심에서 $y$축까지의 거리 $a$에 대하여 피타고라스 정리에 의해\n$$r^2 - a^2 = \\left(\\dfrac{8}{2}\\right)^2 = 16$$\n$(2a-1)^2 - a^2 = 16$을 정리하면 $3a^2-4a-15=0$, 즉 $(3a+5)(a-3)=0$이다.\n$a>\\dfrac{1}{2}$이므로 $a=3$이고, 반지름의 길이는 $r=2(3)-1=5$이다.\n정답은 ①이다.",
    "questionPlan": {
      "reason": "직선 위 중심과 x축 접선 조건 및 y축 현의 길이를 연립하는 순수 해석기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "피타고라스 정리와 이차방정식 풀이만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$y$축 접선·$x$축 현 조건을 $x$축 접선·$y$축 현 조건으로 축을 전환해 풀이 구조를 점검하게 했다.",
    "primaryMethod": "중심을 $(a,2a-1)$, 반지름을 $r=2a-1$로 두고 $y$축 현의 절반 길이 $4$에 피타고라스 정리를 적용한다.",
    "decisiveStep": "$3a^2-4a-15=0$에서 $a=3$을 구해 반지름 $r=5$를 확정한다.",
    "crossConceptKeys": [
      "CC_PYTHAGOREAN"
    ],
    "conditionKeys": [
      "COND_FIRST_QUADRANT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-069",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_CHORD_LENGTH"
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
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-TRIANGLE_CENTROID_AREA",
    "conceptClusterKey": "H15-SA-09-TRIANGLE_CENTROID_AREA",
    "category": "도형의 관계",
    "tags": [
      "객관식",
      "평행선",
      "닮음",
      "넓이의 비"
    ],
    "content": "그림과 같이 두 평행한 직선 $l$, $m$에 대하여 두 꼭짓점 $A$, $B$가 직선 $m$ 위에 있는 삼각형 $ABC$의 두 변 $AC$, $BC$의 연장선이 직선 $l$과 만나는 점을 각각 $D$, $E$라 하자. $\\overline{CD}=4\\text{cm}$, $\\overline{AB}=12\\text{cm}$이고 $\\overline{DE}$의 길이는 $\\overline{CE}$의 길이보다 $2\\text{cm}$ 더 길며, $\\overline{CB}$의 길이는 $\\overline{CA}$의 길이보다 $3\\text{cm}$ 더 길 때, $\\triangle ABC$의 넓이와 $\\triangle CDE$의 넓이의 비가 $k:1$이다. 이때 $k$의 값은? [4점]",
    "choices": [
      "$1$",
      "$\\dfrac{3}{2}$",
      "$\\dfrac{7}{4}$",
      "$2$",
      "$\\dfrac{9}{4}$"
    ],
    "answer": "⑤",
    "solution": "$l \\parallel m$이고 맞꼭지각 $\\angle DCE = \\angle ACB$이므로 $\\triangle CDE \\sim \\triangle CAB$이다.\n닮음비를 $t=\\dfrac{CD}{CA}=\\dfrac{CE}{CB}=\\dfrac{DE}{AB}$라 하자.\n$CD=4$, $AB=12$이므로 $CA=\\dfrac{4}{t}$, $DE=12t$이다.\n$CB=CA+3=\\dfrac{4}{t}+3$이므로 $CE=t\\cdot CB=4+3t$이다.\n$DE=CE+2$이므로 $12t=(4+3t)+2$, 즉 $9t=6$에서 $t=\\dfrac{2}{3}$이다.\n따라서 $\\triangle ABC$와 $\\triangle CDE$의 닮음비는 $1:\\dfrac{2}{3}=3:2$이고, 넓이의 비는 $3^2:2^2=9:4=\\dfrac{9}{4}:1$이므로 $k=\\dfrac{9}{4}$이다.\n정답은 ⑤이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "20_금당고_1학기_기말_고1_유사2_plans/q14-problem.plan.json"
    },
    "solutionPlan": {
      "reason": "닮음비 방정식에서 t를 구한 뒤 넓이의 비를 제곱으로 계산하는 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "둘레의 합 대신 닮음비를 구해 두 삼각형의 넓이의 비로 연결하도록 변형했다.",
    "primaryMethod": "$\\triangle CDE \\sim \\triangle CAB$의 닮음비를 $t$로 놓고 선분 길이 관계식을 $t$에 대한 방정식으로 세운다.",
    "decisiveStep": "$t=\\dfrac{2}{3}$에서 닮음비 $3:2$를 얻고 넓이의 비 $9:4$로 $k=\\dfrac{9}{4}$를 구한다.",
    "crossConceptKeys": [
      "CC_SIMILARITY_RATIO"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "image": "assets/images/20_금당고_1학기_기말_고1_유사2/q14-problem.svg",
    "rpmPrimaryRecordId": "H1-RPM-058",
    "problemTypeKey": "PT_COORD_CENTROID",
    "templateKey": "TPL_CENTROID_APPLICATION"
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
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-SUBSTITUTION_SYSTEM",
    "conceptClusterKey": "H15-SA-07-SUBSTITUTION_SYSTEM",
    "category": "여러 가지 방정식",
    "tags": [
      "객관식",
      "연립방정식",
      "대칭식",
      "공통해"
    ],
    "content": "$x, y$에 대한 두 연립방정식 $\\begin{cases} x+y=a \\\\ x^2+y^2=10 \\end{cases}$과 $\\begin{cases} x^2-xy+y^2=7 \\\\ xy=b \\end{cases}$가 공통인 실수해를 가질 때, 실수 $a, b$에 대하여 $a^2+b$의 값은? [4.2점]",
    "choices": [
      "$17$",
      "$19$",
      "$21$",
      "$23$",
      "$25$"
    ],
    "answer": "②",
    "solution": "공통인 실수해 $(x,y)$는 $x^2+y^2=10$과 $x^2-xy+y^2=7$을 모두 만족한다.\n두 식을 빼면 $xy=10-7=3$이므로 $b=3$이다.\n또한 $a^2=(x+y)^2=x^2+y^2+2xy=10+2(3)=16$이다.\n(이때 $x+y=\\pm 4$, $xy=3$을 만족하는 실수해는 $(1,3), (3,1), (-1,-3), (-3,-1)$로 존재한다.)\n따라서 $a^2+b=16+3=19$이다.\n정답은 ②이다.",
    "questionPlan": {
      "reason": "공통해를 갖는 두 대칭 연립방정식에서 곱셈공식으로 미지수를 구하는 순수 대수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "두 식의 차와 곱셈공식 변형만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단일 대칭 연립방정식을 공통 실수해 조건으로 재구성하여 $a^2+b$를 구하게 했다.",
    "primaryMethod": "두 식 $x^2+y^2=10$과 $x^2-xy+y^2=7$을 연립해 $xy=b=3$을 먼저 구한다.",
    "decisiveStep": "$(x+y)^2=x^2+y^2+2xy$로 $a^2=16$을 구하고 실수해 존재를 확인한 뒤 $a^2+b=19$를 계산한다.",
    "crossConceptKeys": [
      "CC_SYMMETRIC_POLYNOMIAL"
    ],
    "conditionKeys": [
      "COND_REAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-042",
    "problemTypeKey": "PT_H1_SYSTEM_EQUATION",
    "templateKey": "TPL_H1_SYSTEM_BRANCH_COMMON_ROOT"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H15-SA-04-COMPLEX_OPERATION",
    "category": "복소수",
    "tags": [
      "객관식",
      "복소수",
      "거듭제곱",
      "주기성"
    ],
    "content": "복소수 $z=\\dfrac{-1+\\sqrt{3}i}{2}$에 대하여 $1+2z+3z^2+4z^3+5z^4+6z^5=a+bi$ ($a,b$는 실수)라 할 때, $a^2+b^2$의 값은? [4.2점]",
    "choices": [
      "$12$",
      "$14$",
      "$16$",
      "$18$",
      "$20$"
    ],
    "answer": "①",
    "solution": "$2z+1=\\sqrt{3}i$의 양변을 제곱하면 $4z^2+4z+1=-3$, 즉 $z^2+z+1=0$이다.\n양변에 $z-1$을 곱하면 $z^3=1$이다.\n따라서 $z^3=1$, $z^4=z$, $z^5=z^2$이므로 주어진 식은\n$$(1+2z+3z^2)+(4+5z+6z^2)=5+7z+9z^2$$\n$z^2=-z-1$을 대입하면\n$$5+7z+9(-z-1)=-4-2z=-4-(-1+\\sqrt{3}i)=-3-\\sqrt{3}i$$\n따라서 $a=-3$, $b=-\\sqrt{3}$이므로 $a^2+b^2=(-3)^2+(-\\sqrt{3})^2=12$이다.\n정답은 ①이다.",
    "questionPlan": {
      "reason": "복소수 $z$의 세제곱 주기성을 이용해 가중합의 크기를 구하는 순수 복소수 계산 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "이차관계식 유도 및 차수 낮추기만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 등비합에서 계수가 $1,2,\\dots,6$으로 커지는 합으로 바꾸고 복소수의 크기 제곱 $a^2+b^2$을 구하게 했다.",
    "primaryMethod": "$z=\\dfrac{-1+\\sqrt{3}i}{2}$에서 $z^2+z+1=0$과 $z^3=1$을 유도한다.",
    "decisiveStep": "주어진 식을 $5+7z+9z^2=-3-\\sqrt{3}i$로 정리해 $a^2+b^2=12$를 계산한다.",
    "crossConceptKeys": [
      "CC_COMPLEX_MODULUS"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-025",
    "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
    "templateKey": "TPL_H1_COMPLEX_I_PERIOD"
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
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-ABSOLUTE_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-ABSOLUTE_INEQUALITY",
    "category": "절댓값 부등식",
    "tags": [
      "객관식",
      "절댓값",
      "일차부등식",
      "구간 나누기"
    ],
    "content": "부등식 $|x-2|+2\\sqrt{(x+1)^2}\\le 7$의 해가 $\\alpha \\le x \\le \\beta$일 때, $\\beta-\\alpha$의 값은? [4.2점]",
    "choices": [
      "$\\dfrac{10}{3}$",
      "$\\dfrac{11}{3}$",
      "$4$",
      "$\\dfrac{13}{3}$",
      "$\\dfrac{14}{3}$"
    ],
    "answer": "⑤",
    "solution": "$\\sqrt{(x+1)^2}=|x+1|$이므로 주어진 부등식은 $|x-2|+2|x+1|\\le 7$이다.\n① $x<-1$일 때: $-(x-2)-2(x+1)\\le 7 \\implies -3x\\le 7 \\implies -\\dfrac{7}{3}\\le x<-1$\n② $-1\\le x<2$일 때: $-(x-2)+2(x+1)\\le 7 \\implies x+4\\le 7 \\implies x\\le 3$이므로 $-1\\le x<2$\n③ $x\\ge 2$일 때: $(x-2)+2(x+1)\\le 7 \\implies 3x\\le 7 \\implies 2\\le x\\le \\dfrac{7}{3}$\n①, ②, ③을 종합하면 해는 $-\\dfrac{7}{3}\\le x\\le \\dfrac{7}{3}$이다.\n따라서 $\\beta-\\alpha=\\dfrac{7}{3}-\\left(-\\dfrac{7}{3}\\right)=\\dfrac{14}{3}$이다.\n정답은 ⑤이다.",
    "questionPlan": {
      "reason": "$\\sqrt{A^2}=|A|$ 변환 후 세 구간으로 나누어 절댓값 부등식을 푸는 순수 대수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "구간 분기와 일차부등식 풀이만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "진위 판정형에서 구간 길이 $\\beta-\\alpha$를 직접 구하는 완결형으로 재구성했다.",
    "primaryMethod": "$\\sqrt{(x+1)^2}=|x+1|$로 고친 뒤 $x=-1, 2$를 경계로 세 구간으로 나누어 푼다.",
    "decisiveStep": "해집합 $-\\dfrac{7}{3}\\le x\\le \\dfrac{7}{3}$에서 구간의 길이 $\\dfrac{14}{3}$을 구한다.",
    "crossConceptKeys": [
      "CC_RADICAL_ABSOLUTE"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-049",
    "problemTypeKey": "PT_ABSOLUTE_INEQUALITY_EXTREMUM",
    "templateKey": "TPL_AMGM_MINIMUM"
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
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-TANGENT",
    "conceptClusterKey": "H15-SA-11-TANGENT",
    "category": "원의 접선",
    "tags": [
      "객관식",
      "축에 접하는 원",
      "접선",
      "점과 직선 사이의 거리"
    ],
    "content": "중심이 직선 $x+2y=6$ 위에 있고 $x$축과 $y$축에 동시에 접하는 원이 직선 $3x+4y-k=0$과 접할 때, 가능한 모든 실수 $k$의 값의 합은? [4.2점]",
    "choices": [
      "$40$",
      "$44$",
      "$48$",
      "$52$",
      "$56$"
    ],
    "answer": "①",
    "solution": "$x$축과 $y$축에 동시에 접하는 원의 중심 $(a,b)$는 $|a|=|b|=r$ ($r>0$은 반지름)을 만족하므로 $b=a$ 또는 $b=-a$이다.\n① $b=a$일 때: $a+2a=6$에서 $a=2$이므로 중심 $(2,2)$, 반지름 $2$인 원이다.\n직선 $3x+4y-k=0$과 접하려면 $\\dfrac{|6+8-k|}{5}=2$, 즉 $|14-k|=10$이므로 $k=4$ 또는 $k=24$이다.\n② $b=-a$일 때: $a-2a=6$에서 $a=-6$이므로 중심 $(-6,6)$, 반지름 $6$인 원이다.\n직선 $3x+4y-k=0$과 접하려면 $\\dfrac{|-18+24-k|}{5}=6$, 즉 $|6-k|=30$이므로 $k=-24$ 또는 $k=36$이다.\n따라서 가능한 모든 실수 $k$의 값의 합은 $4+24+(-24)+36=40$이다.\n정답은 ①이다.",
    "questionPlan": {
      "reason": "두 축에 동시 접하는 원의 중심을 결정한 뒤 직선과의 접선 조건을 푸는 순수 해석기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "중심 좌표 경우 분류와 점-직선 거리 공식만으로 전개되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 원의 넓이 합에서 축 동시 접선 원을 찾고 외부 직선과 접할 조건까지 2단계로 결합했다.",
    "primaryMethod": "$|a|=|b|=r$에서 $b=\\pm a$로 두 원 $(2,2), r=2$와 $(-6,6), r=6$을 찾는다.",
    "decisiveStep": "각 원에 대해 중심과 직선 $3x+4y-k=0$ 사이의 거리가 반지름과 같도록 $k$를 모두 구해 합산한다.",
    "crossConceptKeys": [
      "CC_POINT_LINE_DISTANCE"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-071",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_GIVEN_SLOPE"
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
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-LINE_EQUATION",
    "conceptClusterKey": "H15-SA-10-LINE_EQUATION",
    "category": "직선의 방정식",
    "tags": [
      "객관식",
      "정사각형",
      "직선의 방정식",
      "이등분"
    ],
    "content": "원점 $O$를 한 꼭짓점으로 하는 정사각형 $OABC$에서 변 $AB$가 직선 $2x+my-10=0$ 위에 있고, 변 $AB$가 $y$축에 의하여 이등분될 때, 양수 $m$에 대하여 $5m$의 값은? [4.5점]",
    "choices": [
      "$10$",
      "$12$",
      "$15$",
      "$20$",
      "$25$"
    ],
    "answer": "④",
    "solution": "변 $AB$의 중점을 $M$이라 하면 $M$은 $y$축 위에 있으므로 $x=0$을 대입해 $M\\left(0,\\dfrac{10}{m}\\right)$을 얻는다.\n정사각형 $OABC$의 한 변의 길이를 $s$라 하면 $\\overline{OA}=s$는 원점 $O(0,0)$과 직선 $2x+my-10=0$ 사이의 거리이므로\n$$s=\\dfrac{10}{\\sqrt{4+m^2}}$$\n직각삼각형 $OAM$에서 $\\angle OAM=90^\\circ$, $\\overline{AM}=\\dfrac{s}{2}$이므로 피타고라스 정리에 의해\n$$\\overline{OM}^2=\\overline{OA}^2+\\overline{AM}^2=\\dfrac{5}{4}s^2$$\n즉 $\\left(\\dfrac{10}{m}\\right)^2=\\dfrac{5}{4}\\cdot\\dfrac{100}{4+m^2}$이므로 $4(4+m^2)=5m^2$에서 $m^2=16$이다.\n$m>0$이므로 $m=4$이고, $5m=20$이다.\n정답은 ④이다.",
    "questionPlan": {
      "reason": "정사각형의 기하 관계와 원점-직선 거리 공식을 결합해 미지수 $m$을 구하는 순수 해석기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "중점 좌표와 직각삼각형 피타고라스 정리만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x$축 이등분 조건을 $y$축 이등분 조건으로 바꾸어 축 절편과 거리의 연립 구조를 다시 세우게 했다.",
    "primaryMethod": "변 $AB$의 중점 $M\\left(0,\\dfrac{10}{m}\\right)$과 원점-직선 거리 $s=\\dfrac{10}{\\sqrt{4+m^2}}$을 각각 구한다.",
    "decisiveStep": "직각삼각형 $OAM$에서 $\\overline{OM}^2=\\dfrac{5}{4}s^2$을 풀어 $m=4$를 구한다.",
    "crossConceptKeys": [
      "CC_PYTHAGOREAN",
      "CC_POINT_LINE_DISTANCE"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-059",
    "problemTypeKey": "PT_LINE_EQUATION",
    "templateKey": "TPL_LINE_POINT_SLOPE"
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
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-CIRCLE_EQUATION",
    "conceptClusterKey": "H15-SA-11-CIRCLE_EQUATION",
    "category": "원의 방정식",
    "tags": [
      "객관식",
      "원",
      "무게중심",
      "점과 직선 사이의 거리"
    ],
    "content": "원 $C:(x+1)^2+(y-1)^2=9$ 위를 움직이는 점 $P$와 두 점 $A(2,-1)$, $B(6,2)$에 대하여 삼각형 $PAB$의 무게중심을 $G$라 할 때, 점 $G$와 직선 $AB$ 사이의 거리의 최댓값을 $M$, 최솟값을 $m$이라 하자. $M+m$의 값은? [4.5점]",
    "choices": [
      "$\\dfrac{28}{15}$",
      "$2$",
      "$\\dfrac{32}{15}$",
      "$\\dfrac{34}{15}$",
      "$\\dfrac{12}{5}$"
    ],
    "answer": "④",
    "solution": "두 점 $A(2,-1)$, $B(6,2)$를 지나는 직선 $AB$의 기울기는 $\\dfrac{2-(-1)}{6-2}=\\dfrac{3}{4}$이므로 직선 $AB$의 방정식은 $3x-4y-10=0$이다.\n원 $C$의 중심 $(-1,1)$과 직선 $AB$ 사이의 거리는\n$$d=\\dfrac{|3(-1)-4(1)-10|}{\\sqrt{3^2+(-4)^2}}=\\dfrac{17}{5}$$\n원 $C$의 반지름이 $3$이므로 점 $P$와 직선 $AB$ 사이의 거리의 최댓값은 $\\dfrac{17}{5}+3=\\dfrac{32}{5}$, 최솟값은 $\\dfrac{17}{5}-3=\\dfrac{2}{5}$이다.\n한편 무게중심 $G$와 직선 $AB$ 사이의 거리는 점 $P$와 직선 $AB$ 사이의 거리의 $\\dfrac{1}{3}$이므로\n$$M=\\dfrac{1}{3}\\cdot\\dfrac{32}{5}=\\dfrac{32}{15},\\quad m=\\dfrac{1}{3}\\cdot\\dfrac{2}{5}=\\dfrac{2}{15}$$\n따라서 $M+m=\\dfrac{32}{15}+\\dfrac{2}{15}=\\dfrac{34}{15}$이다.\n정답은 ④이다.",
    "questionPlan": {
      "reason": "원 위의 점으로 만든 삼각형 무게중심과 직선 사이의 거리 최댓값·최솟값의 합을 구하는 순수 해석기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "직선 방정식, 중심-직선 거리, 무게중심 1/3 축소 성질만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "무게중심-직선 거리의 최솟값 단독 질문을 최댓값과 최솟값의 합으로 확장했다.",
    "primaryMethod": "직선 $AB$의 방정식 $3x-4y-10=0$을 구하고 원의 중심 $(-1,1)$과의 거리 $d=\\dfrac{17}{5}$를 계산한다.",
    "decisiveStep": "무게중심 $G$의 거리가 점 $P$의 거리의 $\\dfrac{1}{3}$임을 이용해 $M=\\dfrac{32}{15}$, $m=\\dfrac{2}{15}$를 구한다.",
    "crossConceptKeys": [
      "CC_CENTROID",
      "CC_POINT_LINE_DISTANCE"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-066",
    "problemTypeKey": "PT_CIRCLE_EQUATION",
    "templateKey": "TM_CIRCLE_CENTER_RADIUS"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "서술형 1",
    "displayNo": "서술형 1",
    "sourceOrdinal": 21,
    "points": 10.0,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-TRIANGLE_CENTROID_AREA",
    "conceptClusterKey": "H15-SA-09-TRIANGLE_CENTROID_AREA",
    "category": "평면좌표",
    "tags": [
      "서술형",
      "내심",
      "직선",
      "넓이"
    ],
    "content": "세 점 $O(0,0)$, $A(0,8)$, $B(6,0)$을 꼭짓점으로 하는 삼각형 $OAB$의 세 내각의 이등분선의 교점을 $P$라 하고, 변 $AB$ 위의 한 점을 $Q$라 할 때, 다음 물음에 답하시오. [10점]<br>(1) 점 $P$의 좌표를 구하시오. [5점]<br>(2) $\\triangle OPQ$의 넓이가 $\\triangle OAB$의 넓이의 $\\dfrac{1}{4}$이 되도록 하는 제1사분면 위의 점 $Q$의 좌표를 $(a,b)$라 할 때, $a+b$의 값을 구하시오. [5점]",
    "choices": [],
    "answer": "(1) $P(2,2)$ (2) $\\dfrac{54}{7}$",
    "solution": "(1) 점 $P$는 $\\triangle OAB$의 내심이다. $\\overline{OA}=8$, $\\overline{OB}=6$, $\\overline{AB}=\\sqrt{8^2+6^2}=10$이므로 내접원의 반지름을 $r$이라 하면\n$$\\dfrac{1}{2}r(8+6+10)=\\dfrac{1}{2}\\cdot 8\\cdot 6 \\implies 12r=24 \\implies r=2$$\n제1사분면에서 $x$축과 $y$축에 동시에 접하는 내접원의 중심이므로 $P(2,2)$이다.\n(2) $\\triangle OAB$의 넓이는 $24$이므로 $\\triangle OPQ$의 넓이는 $24\\cdot\\dfrac{1}{4}=6$이다.\n세 점 $O(0,0)$, $P(2,2)$, $Q(a,b)$로 이루어진 삼각형의 넓이는\n$$\\dfrac{1}{2}|2b-2a|=|b-a|=6$$\n점 $Q(a,b)$는 변 $AB$ 위의 점이므로 직선 $AB$의 방정식 $\\dfrac{x}{6}+\\dfrac{y}{8}=1$, 즉 $4x+3y=24$를 만족한다.\n① $b-a=6$일 때: $4a+3(a+6)=24 \\implies 7a=6 \\implies a=\\dfrac{6}{7}$, $b=\\dfrac{48}{7}$ (제1사분면 위의 점)\n② $a-b=6$일 때: $4(b+6)+3b=24 \\implies b=0$, $a=6$ ($x$축 위의 점이므로 제외)\n따라서 $a=\\dfrac{6}{7}$, $b=\\dfrac{48}{7}$이므로 $a+b=\\dfrac{54}{7}$이다.",
    "questionPlan": {
      "reason": "직각삼각형의 내심 좌표와 변 위 점으로 만든 삼각형 넓이 조건을 연립하는 순수 해석기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "내접원 반지름 공식과 신발끈(또는 직선 거리) 넓이 식만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\triangle APQ$의 넓이 조건을 원점 포함 $\\triangle OPQ$와 제1사분면 필터 조건으로 전환했다.",
    "primaryMethod": "(1) 직각삼각형의 내접원 반지름 $r=2$로 내심 $P(2,2)$를 구한다. (2) $|b-a|=6$과 $4a+3b=24$를 연립한다.",
    "decisiveStep": "제1사분면 조건으로 $B(6,0)$을 제외하고 $Q\\left(\\dfrac{6}{7},\\dfrac{48}{7}\\right)$을 확정한다.",
    "crossConceptKeys": [
      "CC_TRIANGLE_AREA",
      "CC_LINE_EQUATION"
    ],
    "conditionKeys": [
      "COND_FIRST_QUADRANT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-058",
    "problemTypeKey": "PT_COORD_CENTROID",
    "templateKey": "TPL_CENTROID_APPLICATION"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "서술형 2",
    "displayNo": "서술형 2",
    "sourceOrdinal": 22,
    "points": 10.0,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-TANGENT",
    "conceptClusterKey": "H15-SA-11-TANGENT",
    "category": "원의 접선",
    "tags": [
      "서술형",
      "원",
      "접선",
      "이등변삼각형"
    ],
    "content": "좌표평면 위에 원 $C: x^2+y^2=r^2$ ($0<r<\\sqrt{10}$)과 점 $A(3,1)$이 있다. 점 $A$에서 원 $C$에 그은 접선 $l$이 원 $C$와 만나는 접점을 $P$라 하고, 점 $P$를 지나고 직선 $l$에 수직인 직선이 원 $C$와 만나는 다른 한 점을 $Q$라 하자. 삼각형 $APQ$가 이등변삼각형이 될 때, $r^2+\\overline{AQ}^2$의 값을 구하시오. [10점]",
    "choices": [],
    "answer": "$18$",
    "solution": "접선 $l$과 반지름 $\\overline{OP}$는 접점 $P$에서 수직이므로 $\\overline{OP}\\perp l$이다.\n따라서 점 $P$를 지나고 $l$에 수직인 직선은 원 $C$의 중심 $O$를 지나며, 선분 $PQ$는 원 $C$의 지름이므로 $\\overline{PQ}=2r$이다.\n또한 $\\angle APQ=90^\\circ$인 직각삼각형 $APQ$가 이등변삼각형이 되려면 $\\overline{AP}=\\overline{PQ}=2r$이어야 한다.\n직각삼각형 $OAP$($\\angle OPA=90^\\circ$)에서 피타고라스 정리에 의해\n$$\\overline{OA}^2=\\overline{OP}^2+\\overline{AP}^2 \\implies 3^2+1^2=r^2+(2r)^2=5r^2$$\n따라서 $5r^2=10$에서 $r^2=2$이다.\n직각삼각형 $APQ$에서 $\\overline{AQ}^2=\\overline{AP}^2+\\overline{PQ}^2=(2r)^2+(2r)^2=8r^2=16$이다.\n그러므로 $r^2+\\overline{AQ}^2=2+16=18$이다.",
    "questionPlan": {
      "reason": "원 밖의 점에서 그은 접선과 지름이 이루는 직각이등변삼각형의 기하 성질을 푸는 순수 해석기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "접선 수직 성질과 두 번의 피타고라스 정리만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "접점 좌표의 곱 $ab$ 대신 반지름 제곱과 빗변 제곱의 합 $r^2+\\overline{AQ}^2$을 구하도록 구조를 전환했다.",
    "primaryMethod": "$PQ$가 지름($2r$)이고 $\\angle APQ=90^\\circ$이므로 $\\overline{AP}=2r$임을 밝힌다.",
    "decisiveStep": "$\\triangle OAP$에서 $5r^2=10$으로 $r^2=2$를 구하고 $\\overline{AQ}^2=8r^2=16$을 더해 $18$을 얻는다.",
    "crossConceptKeys": [
      "CC_PYTHAGOREAN",
      "CC_ISOSCELES_TRIANGLE"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-070",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_AT_POINT"
  }
];
