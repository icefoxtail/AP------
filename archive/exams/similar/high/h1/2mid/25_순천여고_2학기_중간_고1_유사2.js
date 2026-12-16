window.examTitle = "25_순천여고_2학기_중간_고1_유사2";
window.examDisplayTitle = "2025 순천여고 2학기 중간고사 고1 수학 유사2";
window.examMeta = {
  "stem": "25_순천여고_2학기_중간_고1_유사2",
  "sourceArchiveFile": "original/high/h1/2mid/25_순천여고_2학기_중간_고1_기출.js",
  "examFolder": "2mid",
  "grade": "고1",
  "curriculum": "2022",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 21,
  "totalScore": 100.0,
  "ans_seq": [
    2,
    2,
    1,
    5,
    3,
    5,
    1,
    2,
    4,
    1,
    3,
    3,
    4,
    1,
    3,
    2,
    4,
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
      "집합의 뜻",
      "원소와 부분집합",
      "보기"
    ],
    "content": "두 집합 $A=\\{x\\mid x^2-4=0\\}$, $B=\\{-2, 0, \\{-2, 2\\}\\}$에 대하여 &lt;보기&gt;에서 옳은 것만을 있는 대로 고른 것은? [3.8점]<div class=\"note-box\"><div style=\"text-align:center;font-weight:600;margin-bottom:4px;\">&lt;보기&gt;</div>ㄱ. $-2\\in A\\cap B$<br>ㄴ. $\\{2\\}\\subset B$<br>ㄷ. $\\{-2, 2\\}\\in B$<br>ㄹ. $\\{-2, 2\\}\\subset B$</div>",
    "choices": [
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ",
      "ㄱ, ㄷ, ㄹ"
    ],
    "answer": "②",
    "solution": "방정식 $x^2-4=0$의 해는 $x=\\pm 2$이므로 $A=\\{-2, 2\\}$이다.\n집합 $B$의 원소는 $-2$, $0$, $\\{-2, 2\\}$의 $3$개이다.\nㄱ. $-2\\in A$이고 $-2\\in B$이므로 $-2\\in A\\cap B$는 옳다.\nㄴ. $2\\notin B$이므로 $\\{2\\}\\subset B$는 옳지 않다.\nㄷ. $\\{-2, 2\\}$는 집합 $B$의 원소이므로 $\\{-2, 2\\}\\in B$는 옳다.\nㄹ. $2\\notin B$이므로 $\\{-2, 2\\}\\subset B$는 옳지 않다.\n따라서 옳은 것은 ㄱ, ㄷ이다.",
    "questionPlan": {
      "reason": "이차방정식 해집합과 집합을 원소로 갖는 집합에서 원소·부분집합 기호를 판별하는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "집합 A, B의 원소를 나열한 뒤 기호 정의 대조만으로 완결되는 순수 논리 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식 해집합 $A$와 집합을 원소로 갖는 $B$를 비교해 $\\in$과 $\\subset$을 구분하게 했다.",
    "primaryMethod": "$A=\\{-2,2\\}$와 $B$의 원소 $-2, 0, \\{-2,2\\}$를 나열한다.",
    "decisiveStep": "$2\\notin B$임을 이용해 ㄴ, ㄹ을 거짓으로 걸러내고 ㄱ, ㄷ만 선택한다.",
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
      "이차방정식"
    ],
    "content": "두 점 $A(2a, -1)$, $B(a+1, 3)$ 사이의 거리가 $5$가 되도록 하는 모든 실수 $a$의 값의 합은? [3.8점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "②",
    "solution": "두 점 $A(2a, -1), B(a+1, 3)$ 사이의 거리가 $5$이므로\n$$\\overline{AB}^2=\\{(a+1)-2a\\}^2+\\{3-(-1)\\}^2=5^2$$\n$$(1-a)^2+16=25 \\implies (a-1)^2=9 \\implies a-1=\\pm 3$$\n따라서 $a=4$ 또는 $a=-2$이므로 모든 실수 $a$의 값의 합은 $4+(-2)=2$이다.",
    "questionPlan": {
      "reason": "두 점 사이의 거리 조건으로부터 미지수 a에 대한 이차방정식을 풀어 합을 구하는 순수 평면좌표 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "거리 제곱 등식 풀이만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "양쪽 좌표에 미지수를 두는 대신 $x$좌표 양쪽에 $2a, a+1$을 배치해 거리 제곱 방정식을 풀게 했다.",
    "primaryMethod": "$\\overline{AB}^2=(1-a)^2+4^2=25$를 세운다.",
    "decisiveStep": "$(a-1)^2=9$에서 $a=4, -2$를 구해 합 $2$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-204",
    "problemTypeKey": "PT_COORD_DISTANCE",
    "templateKey": "TPL_COORD_DISTANCE_DIRECT"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3.9,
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
      "직각이등변삼각형"
    ],
    "content": "세 점 $A(-1, 2)$, $B(3, 0)$, $C(1, 6)$을 꼭짓점으로 하는 $\\triangle ABC$는 어떤 삼각형인가? [3.9점]",
    "choices": [
      "$\\angle A=90^\\circ$인 직각이등변삼각형",
      "$\\angle B=90^\\circ$인 직각이등변삼각형",
      "$\\angle C=90^\\circ$인 직각이등변삼각형",
      "정삼각형",
      "둔각삼각형"
    ],
    "answer": "①",
    "solution": "삼각형 $ABC$의 세 변의 길이의 제곱을 각각 구하면\n$$\\overline{AB}^2=(3-(-1))^2+(0-2)^2=16+4=20$$\n$$\\overline{AC}^2=(1-(-1))^2+(6-2)^2=4+16=20$$\n$$\\overline{BC}^2=(1-3)^2+(6-0)^2=4+36=40$$\n따라서 $\\overline{AB}=\\overline{AC}$이고 $\\overline{AB}^2+\\overline{AC}^2=\\overline{BC}^2$이므로 $\\triangle ABC$는 $\\angle A=90^\\circ$인 직각이등변삼각형이다.",
    "questionPlan": {
      "reason": "세 꼭짓점 좌표로 세 변의 길이 제곱을 구해 삼각형의 종류를 판별하는 순수 평면좌표 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "세 변 길이 제곱 비교와 피타고라스 정리 역 적용만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 점의 좌표를 새로 구성하고 직각이 되는 꼭짓점을 선지 1~3번에서 구분하게 했다.",
    "primaryMethod": "$\\overline{AB}^2=20, \\overline{AC}^2=20, \\overline{BC}^2=40$을 계산한다.",
    "decisiveStep": "$\\overline{AB}=\\overline{AC}$와 $\\overline{AB}^2+\\overline{AC}^2=\\overline{BC}^2$에서 $\\angle A=90^\\circ$인 직각이등변삼각형임을 판별한다.",
    "crossConceptKeys": [
      "CC_PYTHAGOREAN"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-205",
    "problemTypeKey": "PT_COORD_DISTANCE",
    "templateKey": "TPL_COORD_DISTANCE_DIRECT"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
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
      "분배법칙"
    ],
    "content": "전체집합 $U$의 두 부분집합 $A, B$에 대하여 다음 중 항상 성립하는 것은? (단, $A\\ne\\varnothing$, $B\\ne\\varnothing$) [4.0점]",
    "choices": [
      "$(A-B)\\cup B=A$",
      "$(A\\cup B)-B=A$",
      "$A\\cap(A^c\\cup B)=A\\cup B$",
      "$(A-B)^c=A^c-B^c$",
      "$(A\\cup B)\\cap(A\\cup B^c)=A$"
    ],
    "answer": "⑤",
    "solution": "① $(A-B)\\cup B=(A\\cap B^c)\\cup B=A\\cup B$이므로 거짓이다.\n② $(A\\cup B)-B=(A\\cup B)\\cap B^c=A-B$이므로 거짓이다.\n③ $A\\cap(A^c\\cup B)=(A\\cap A^c)\\cup(A\\cap B)=A\\cap B$이므로 거짓이다.\n④ $(A-B)^c=(A\\cap B^c)^c=A^c\\cup B$이므로 거짓이다.\n⑤ 분배법칙에 의하여 $(A\\cup B)\\cap(A\\cup B^c)=A\\cup(B\\cap B^c)=A\\cup\\varnothing=A$이므로 항상 성립한다.",
    "questionPlan": {
      "reason": "두 부분집합의 연산 법칙 항등식을 판별하는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "각 선지에 분배법칙과 드모르간 법칙을 적용해 ⑤가 항등식임을 보이는 순수 논리 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "흡수법칙 대신 분배법칙으로 간단히 정리되는 $(A\\cup B)\\cap(A\\cup B^c)=A$를 정답으로 배치했다.",
    "primaryMethod": "각 선지를 교집합·합집합·여집합 표기로 고쳐 정리한다.",
    "decisiveStep": "⑤에 분배법칙을 적용해 $A\\cup(B\\cap B^c)=A$임을 확인한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-242",
    "problemTypeKey": "PT_SET_OPERATION_LAW",
    "templateKey": "TPL_OPERATION_LAW_JUDGMENT"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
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
      "차집합"
    ],
    "content": "전체집합 $U$의 두 부분집합 $A, B$에 대하여 $n(U)=50$, $n(A\\cup B)=38$, $n(A-B)=14$, $n(B-A)=16$일 때, $n(A)+n(B)$의 값은? [4.0점]",
    "choices": [
      "$42$",
      "$44$",
      "$46$",
      "$48$",
      "$50$"
    ],
    "answer": "③",
    "solution": "합집합 $A\\cup B$는 서로소인 세 집합 $A-B$, $A\\cap B$, $B-A$의 합집합이므로\n$$n(A\\cup B)=n(A-B)+n(A\\cap B)+n(B-A)$$\n$$38=14+n(A\\cap B)+16 \\implies n(A\\cap B)=8$$\n따라서\n$$n(A)+n(B)=n(A\\cup B)+n(A\\cap B)=38+8=46$$",
    "questionPlan": {
      "reason": "합집합과 두 차집합의 원소 개수로 교집합 크기를 구해 n(A)+n(B)를 계산하는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "서로소 분할 공식으로 교집합 원소 개수를 구한 뒤 합·교집합 합산으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "여집합 원소 수 대신 두 차집합 $n(A-B), n(B-A)$가 주어졌을 때 $n(A)+n(B)$를 구하게 했다.",
    "primaryMethod": "$n(A\\cup B)=n(A-B)+n(A\\cap B)+n(B-A)$에서 $n(A\\cap B)=8$을 구한다.",
    "decisiveStep": "$n(A)+n(B)=n(A\\cup B)+n(A\\cap B)=38+8=46$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-238",
    "problemTypeKey": "PT_SET_CARDINALITY",
    "templateKey": "TPL_OPERATION_CARDINALITY_COMPOSITE"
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
    "standardUnitKey": "H22-C2-04",
    "subUnitKey": "H22-C2-04-CORE",
    "conceptClusterKey": "H22-C2-04-CORE",
    "category": "도형의 이동",
    "tags": [
      "대칭이동",
      "최단거리"
    ],
    "content": "좌표평면 위의 두 점 $A(1, 2)$, $B(7, 4)$와 $x$축 위를 움직이는 점 $P$, 직선 $y=x$ 위를 움직이는 점 $Q$에 대하여 $\\overline{AP}+\\overline{PQ}+\\overline{QB}$의 최솟값은? [4.1점]",
    "choices": [
      "$2\\sqrt{10}$",
      "$7$",
      "$8$",
      "$9$",
      "$3\\sqrt{10}$"
    ],
    "answer": "⑤",
    "solution": "점 $A(1, 2)$를 $x$축에 대하여 대칭이동한 점을 $A'(1, -2)$, 점 $B(7, 4)$를 직선 $y=x$에 대하여 대칭이동한 점을 $B'(4, 7)$이라 하면\n$$\\overline{AP}=\\overline{A'P}, \\quad \\overline{QB}=\\overline{QB'}$$\n이므로\n$$\\overline{AP}+\\overline{PQ}+\\overline{QB}=\\overline{A'P}+\\overline{PQ}+\\overline{QB'}\\ge\\overline{A'B'}$$\n직선 $A'B'$의 방정식은 $y+2=3(x-1)$, 즉 $y=3x-5$이고, $x$축과 $\\left(\\dfrac{5}{3}, 0\\right)$, 직선 $y=x$와 $\\left(\\dfrac{5}{2}, \\dfrac{5}{2}\\right)$에서 만나므로 네 점 $A', P, Q, B'$가 이 순서대로 일직선 위에 놓인다.\n따라서 구하는 최솟값은\n$$\\overline{A'B'}=\\sqrt{(4-1)^2+(7-(-2))^2}=\\sqrt{9+81}=3\\sqrt{10}$$",
    "questionPlan": {
      "reason": "x축과 직선 y=x 위 두 동점을 거치는 꺾인 선분 길이 합의 최솟값을 대칭이동으로 구하는 순수 도형의 이동 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "x축 및 y=x 대칭이동 후 직선 A'B'의 교점 순서를 확인하고 두 점 사이 거리를 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단일 동점 $P$에서 $x$축 위 $P$와 $y=x$ 위 $Q$ 두 동점을 거치는 $\\overline{AP}+\\overline{PQ}+\\overline{QB}$ 최솟값으로 확장했다.",
    "primaryMethod": "$A'(1,-2)$와 $B'(4,7)$을 구하고 선분 $A'B'$가 $x$축, $y=x$를 차례로 지남을 확인한다.",
    "decisiveStep": "두 점 사이의 거리 $\\overline{A'B'}=\\sqrt{3^2+9^2}=3\\sqrt{10}$을 계산한다.",
    "crossConceptKeys": [
      "CC_DISTANCE_TWO_POINTS"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-228",
    "problemTypeKey": "PT_MOVE_LINE_REFLECTION",
    "templateKey": "TT_LINE_REFLECTION_EQUATION"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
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
      "원점 대칭이동",
      "원과 직선의 접선"
    ],
    "content": "직선 $3x+4y-8=0$을 원점에 대하여 대칭이동한 직선이 원 $(x-2)^2+(y+1)^2=k^2$ ($k>0$)에 접할 때, 상수 $k$의 값은? [4.1점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "①",
    "solution": "직선 $3x+4y-8=0$을 원점에 대하여 대칭이동하면 $x$ 대신 $-x$, $y$ 대신 $-y$를 대입하므로\n$$-3x-4y-8=0 \\implies 3x+4y+8=0$$\n이 직선이 원 $(x-2)^2+(y+1)^2=k^2$에 접하므로 원의 중심 $(2, -1)$에서 직선 $3x+4y+8=0$까지의 거리가 반지름의 길이 $k$와 같다.\n$$k=\\dfrac{|3\\cdot 2+4(-1)+8|}{\\sqrt{3^2+4^2}}=\\dfrac{|6-4+8|}{5}=\\dfrac{10}{5}=2$$",
    "questionPlan": {
      "reason": "직선을 원점 대칭이동한 뒤 주어진 원과 접할 조건으로 반지름을 구하는 순수 도형의 이동 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "원점 대칭이동 식 변환 후 중심-직선 거리 계산만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$y=x$ 대칭을 원점 대칭으로 바꾸고 중심 $(2,-1)$과의 거리로 양수 반지름 $k$를 구하게 했다.",
    "primaryMethod": "직선 $3x+4y-8=0$을 원점 대칭해 $3x+4y+8=0$을 구한다.",
    "decisiveStep": "중심 $(2,-1)$에서 직선까지의 거리 $k=\\dfrac{10}{5}=2$를 계산한다.",
    "crossConceptKeys": [
      "CC_POINT_LINE_DIST"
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
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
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
      "직각삼각형",
      "내분점",
      "좌표평면 활용"
    ],
    "content": "아래 그림과 같이 $\\overline{AB}=12$, $\\overline{AC}=6$, $\\overline{BC}=6\\sqrt{3}$인 삼각형 $ABC$에서 선분 $AB$를 $2:1$로 내분하는 점을 $P$라 할 때, 선분 $CP$의 길이는? [4.2점]",
    "choices": [
      "$2\\sqrt{11}$",
      "$2\\sqrt{13}$",
      "$2\\sqrt{14}$",
      "$2\\sqrt{15}$",
      "$8$"
    ],
    "answer": "②",
    "solution": "세 변의 길이에 대하여 $\\overline{AC}^2+\\overline{BC}^2=6^2+(6\\sqrt{3})^2=36+108=144=12^2=\\overline{AB}^2$이므로 $\\triangle ABC$는 $\\angle C=90^\\circ$인 직각삼각형이다.\n점 $C$를 원점 $O(0, 0)$, 변 $CA$를 $x$축, 변 $CB$를 $y$축 위에 놓으면\n$$C(0, 0), \\quad A(6, 0), \\quad B(0, 6\\sqrt{3})$$\n선분 $AB$를 $2:1$로 내분하는 점 $P$의 좌표는\n$$P\\left(\\dfrac{2\\cdot 0+1\\cdot 6}{2+1},\\ \\dfrac{2\\cdot 6\\sqrt{3}+1\\cdot 0}{2+1}\\right)=P(2, 4\\sqrt{3})$$\n따라서 선분 $CP$의 길이는\n$$\\overline{CP}=\\sqrt{2^2+(4\\sqrt{3})^2}=\\sqrt{4+48}=\\sqrt{52}=2\\sqrt{13}$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_순천여고_2학기_중간_고1_유사2_plans/q08-problem.plan.json"
    },
    "solutionPlan": {
      "reason": "피타고라스 정리 역으로 직각삼각형임을 확인한 뒤 좌표축에 놓아 내분점 P와 거리 CP를 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "변의 길이 비율을 $6, 6\\sqrt{3}, 12$로 바꾸고 내분 비를 $2:1$로 설정해 좌표화 후 거리를 구하게 했다.",
    "primaryMethod": "$\\angle C=90^\\circ$임을 확인해 $C(0,0), A(6,0), B(0,6\\sqrt{3})$으로 좌표화한다.",
    "decisiveStep": "$2:1$ 내분점 $P(2,4\\sqrt{3})$을 구해 $\\overline{CP}=2\\sqrt{13}$을 계산한다.",
    "crossConceptKeys": [
      "CC_PYTHAGOREAN"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "image": "assets/images/25_순천여고_2학기_중간_고1_유사2/q08-problem.svg",
    "rpmPrimaryRecordId": "H1-RPM-206",
    "problemTypeKey": "PT_COORD_SECTION",
    "templateKey": "TPL_SECTION_INTERNAL"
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
    "standardUnitKey": "H22-C2-01",
    "subUnitKey": "H22-C2-01-GEOMETRY_APPLICATION",
    "conceptClusterKey": "H22-C2-01-GEOMETRY_APPLICATION",
    "category": "평면좌표",
    "tags": [
      "무게중심",
      "점과 직선 사이의 거리"
    ],
    "content": "삼각형 $ABC$에서 변 $BC$의 중점 $M$의 좌표가 $(-1, 5)$이고 무게중심 $G$의 좌표가 $(1, 3)$일 때, 점 $A$와 직선 $3x+4y-1=0$ 사이의 거리는? [4.2점]",
    "choices": [
      "$\\dfrac{1}{2}$",
      "$1$",
      "$\\dfrac{3}{2}$",
      "$2$",
      "$\\dfrac{5}{2}$"
    ],
    "answer": "④",
    "solution": "삼각형 $ABC$의 무게중심 $G$는 중선 $AM$을 $2:1$로 내분하므로 $G=\\dfrac{A+2M}{3}$, 즉 $A=3G-2M$이다.\n따라서 점 $A$의 좌표는\n$$A=(3\\cdot 1-2(-1),\\ 3\\cdot 3-2\\cdot 5)=(5, -1)$$\n그러므로 점 $A(5, -1)$과 직선 $3x+4y-1=0$ 사이의 거리는\n$$\\dfrac{|3\\cdot 5+4(-1)-1|}{\\sqrt{3^2+4^2}}=\\dfrac{|15-4-1|}{5}=\\dfrac{10}{5}=2$$",
    "questionPlan": {
      "reason": "변의 중점과 무게중심 좌표로 꼭짓점 A를 복원한 뒤 직선까지의 거리를 구하는 순수 평면좌표 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "무게중심 내분 관계로 A 좌표를 구한 뒤 점-직선 거리 공식 적용만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "꼭짓점 $A$의 좌표를 구하는 데서 한 단계 더 나아가 주어진 직선까지의 거리를 구하게 했다.",
    "primaryMethod": "$G$가 $AM$을 $2:1$로 내분함을 이용해 $A=3G-2M=(5,-1)$을 구한다.",
    "decisiveStep": "점 $A(5,-1)$과 직선 $3x+4y-1=0$ 사이의 거리 $2$를 계산한다.",
    "crossConceptKeys": [
      "CC_POINT_LINE_DIST"
    ],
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
      "두 직선의 평행",
      "두 직선의 수직"
    ],
    "content": "직선 $ax+2y-3=0$이 직선 $2x-y+1=0$과 평행하고, 직선 $(b-1)x+4y+3=0$과 수직일 때, 상수 $a, b$에 대하여 $a^2+b^2$의 값은? [4.3점]",
    "choices": [
      "$25$",
      "$26$",
      "$27$",
      "$28$",
      "$29$"
    ],
    "answer": "①",
    "solution": "직선 $ax+2y-3=0$이 직선 $2x-y+1=0$과 평행하므로\n$$\\dfrac{a}{2}=\\dfrac{2}{-1}\\ne\\dfrac{-3}{1} \\implies a=-4$$\n따라서 첫 번째 직선은 $-4x+2y-3=0$이다.\n이 직선이 직선 $(b-1)x+4y+3=0$과 수직이므로\n$$-4(b-1)+2\\cdot 4=0 \\implies -4b+12=0 \\implies b=3$$\n그러므로 $a^2+b^2=(-4)^2+3^2=16+9=25$이다.",
    "questionPlan": {
      "reason": "두 직선의 평행 조건과 수직 조건을 순차 적용해 미지수 제곱의 합을 구하는 순수 직선 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "평행 계수비로 a를 정한 뒤 수직 내적=0 식으로 b를 구해 제곱합을 계산하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "선행 계수에 식 $(b-1)$을 넣고 목표를 $a^2+b^2$으로 바꾸어 계산 정확도를 확인하게 했다.",
    "primaryMethod": "평행 조건 $\\dfrac{a}{2}=\\dfrac{2}{-1}$에서 $a=-4$를 구한다.",
    "decisiveStep": "수직 조건 $-4(b-1)+2\\cdot 4=0$에서 $b=3$을 구해 $a^2+b^2=25$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-213",
    "problemTypeKey": "PT_LINE_RELATION",
    "templateKey": "TPL_RELATION_PERPENDICULAR_PARAMETER"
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
    "standardUnitKey": "H22-C2-05",
    "subUnitKey": "H22-C2-05-CORE",
    "conceptClusterKey": "H22-C2-05-CORE",
    "category": "집합",
    "tags": [
      "약수와 배수",
      "부분집합의 개수",
      "서로소"
    ],
    "content": "두 집합 $A=\\{x\\mid x\\text{는 }24\\text{의 양의 약수}\\}$, $B=\\{x\\mid x\\text{는 }3\\text{의 배수}\\}$에 대하여 $X\\subset A$이고 $X\\cap B=\\varnothing$을 만족시키는 공집합이 아닌 집합 $X$의 개수는? [4.3점]",
    "choices": [
      "$7$",
      "$8$",
      "$15$",
      "$16$",
      "$31$"
    ],
    "answer": "③",
    "solution": "$24$의 양의 약수 전체의 집합은 $A=\\{1, 2, 3, 4, 6, 8, 12, 24\\}$이다.\n이 중 $3$의 배수인 원소는 $3, 6, 12, 24$이므로 $A\\cap B=\\{3, 6, 12, 24\\}$이다.\n조건 $X\\subset A$와 $X\\cap B=\\varnothing$을 모두 만족시키려면 집합 $X$는 $A-B=\\{1, 2, 4, 8\\}$의 부분집합이어야 한다.\n또한 $X$는 공집합이 아니므로 구하는 집합 $X$의 개수는 $2^4-1=15$이다.",
    "questionPlan": {
      "reason": "약수 집합에서 배수 집합과 서로소인 공집합이 아닌 부분집합 개수를 구하는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "차집합 A-B의 원소를 구한 뒤 $2^4-1$ 계산만으로 완결되는 순수 논리 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$B$를 무한집합인 $3$의 배수 집합으로 바꾸고 공집합이 아니라는 조건을 추가해 $2^4-1=15$를 구하게 했다.",
    "primaryMethod": "$A$의 원소 중 $3$의 배수 $3,6,12,24$를 제외해 $A-B=\\{1,2,4,8\\}$을 구한다.",
    "decisiveStep": "공집합을 제외한 부분집합 개수 $2^4-1=15$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONEMPTY_SET"
    ],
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
      "수선의 발",
      "두 직선의 수직"
    ],
    "content": "점 $A(4, 0)$에서 두 점 $B(1, 1)$, $C(5, 3)$을 지나는 직선 $BC$에 내린 수선의 발을 $H(a, b)$라 할 때, $a+2b$의 값은? [4.4점]",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "③",
    "solution": "두 점 $B(1, 1), C(5, 3)$을 지나는 직선 $BC$의 기울기는 $\\dfrac{3-1}{5-1}=\\dfrac{1}{2}$이므로 방정식은\n$$y-1=\\dfrac{1}{2}(x-1) \\implies x-2y+1=0$$\n점 $A(4, 0)$을 지나고 직선 $BC$에 수직인 직선 $AH$의 기울기는 $-2$이므로 방정식은\n$$y=-2(x-4) \\implies 2x+y-8=0$$\n두 직선 $x-2y+1=0$과 $2x+y-8=0$을 연립하여 풀면 $x=3, y=2$이므로 $H(3, 2)$이다.\n따라서 $a=3, b=2$이므로 $a+2b=3+2\\cdot 2=7$이다.",
    "questionPlan": {
      "reason": "두 점으로 정해지는 직선에 점 A에서 내린 수선의 발 좌표를 연립방정식으로 구하는 순수 직선 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "직선 BC 방정식과 수직 직선 AH 방정식 연립 풀이만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "수선의 발 좌표가 정수 $(3,2)$가 되도록 좌표를 재설계하고 $a+2b$를 구하게 했다.",
    "primaryMethod": "직선 $BC: x-2y+1=0$과 수직 직선 $AH: 2x+y-8=0$을 세운다.",
    "decisiveStep": "연립방정식을 풀어 $H(3,2)$를 구하고 $a+2b=7$을 계산한다.",
    "crossConceptKeys": [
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
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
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
      "점과 직선 사이의 거리",
      "증명 빈칸"
    ],
    "content": "좌표평면에서 각 좌표축에 평행하지 않은 직선 $l: ax+by+c=0$ ($a\\ne 0, b\\ne 0$) 밖의 한 점 $P(x_1, y_1)$에서 직선 $l$에 내린 수선의 발을 $H(x_2, y_2)$라 할 때, 다음은 점 $P$와 직선 $l$ 사이의 거리 공식을 유도하는 과정이다. (가), (나)에 알맞은 것을 순서대로 적은 것은? [4.4점]<div class=\"note-box\">직선 $l$의 기울기는 $-\\dfrac{a}{b}$이므로 직선 $PH$의 기울기는 $\\dfrac{b}{a}$이다.<br>따라서 $\\dfrac{y_2-y_1}{x_2-x_1}=\\dfrac{b}{a}$이므로 $x_2-x_1=ak$, $y_2-y_1=$ (가) ($k$는 $0$이 아닌 실수)로 놓을 수 있다.<br>점 $H(x_2, y_2)$는 직선 $l$ 위의 점이므로 $a(x_1+ak)+b(y_1+$ (가) $)+c=0$에서<br>$k=$ (나) 이다.<br>그러므로 $\\overline{PH}=|k|\\sqrt{a^2+b^2}=\\dfrac{|ax_1+by_1+c|}{\\sqrt{a^2+b^2}}$이다.</div>",
    "choices": [
      "(가) $ak$, (나) $-\\dfrac{ax_1+by_1+c}{a^2+b^2}$",
      "(가) $bk$, (나) $\\dfrac{ax_1+by_1+c}{a^2+b^2}$",
      "(가) $-bk$, (나) $-\\dfrac{ax_1+by_1+c}{a^2+b^2}$",
      "(가) $bk$, (나) $-\\dfrac{ax_1+by_1+c}{a^2+b^2}$",
      "(가) $bk$, (나) $-\\dfrac{ax_1+by_1+c}{\\sqrt{a^2+b^2}}$"
    ],
    "answer": "④",
    "solution": "$\\dfrac{y_2-y_1}{x_2-x_1}=\\dfrac{b}{a}$이고 $x_2-x_1=ak$이므로 $y_2-y_1=bk$이다. 따라서 (가)는 $bk$이다.\n이를 $a(x_1+ak)+b(y_1+bk)+c=0$에 대입해 $k$에 대하여 정리하면\n$$(a^2+b^2)k+(ax_1+by_1+c)=0 \\implies k=-\\dfrac{ax_1+by_1+c}{a^2+b^2}$$\n따라서 (나)는 $-\\dfrac{ax_1+by_1+c}{a^2+b^2}$이다.",
    "questionPlan": {
      "reason": "점과 직선 사이의 거리 공식 유도 과정에서 비례상수 k 표현과 k의 해를 빈칸 추론하는 순수 직선 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "기울기 비례식 대입과 k에 대한 일차방정식 정리만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "거리 공식 유도의 핵심인 비례상수 $k$ 도입과 $k$의 명시적 표현을 빈칸 (가), (나)로 출제했다.",
    "primaryMethod": "기울기 비례식 $\\dfrac{y_2-y_1}{ak}=\\dfrac{b}{a}$에서 (가) $bk$를 구한다.",
    "decisiveStep": "$a(x_1+ak)+b(y_1+bk)+c=0$을 $k$에 대해 풀어 (나) $-\\dfrac{ax_1+by_1+c}{a^2+b^2}$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-215",
    "problemTypeKey": "PT_POINT_LINE_DISTANCE",
    "templateKey": "TPL_POINT_LINE_DISTANCE_DIRECT"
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
    "variationType": "ADVANCED",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-03",
    "subUnitKey": "H22-C2-03-INTERSECTION",
    "conceptClusterKey": "H22-C2-03-INTERSECTION",
    "category": "원의 방정식",
    "tags": [
      "원 위의 점과 직선 사이의 거리",
      "정수 개수"
    ],
    "content": "원 $x^2+y^2+4x-2y-4=0$ 위의 점 $P$와 직선 $5x-12y-4=0$ 사이의 거리가 정수가 되도록 하는 점 $P$의 개수는? [4.5점]",
    "choices": [
      "$12$",
      "$10$",
      "$9$",
      "$8$",
      "$6$"
    ],
    "answer": "①",
    "solution": "원 $x^2+y^2+4x-2y-4=0$을 표준형으로 고치면 $(x+2)^2+(y-1)^2=9$이므로 중심은 $(-2, 1)$, 반지름의 길이는 $3$이다.\n원의 중심 $(-2, 1)$에서 직선 $5x-12y-4=0$까지의 거리를 $d$라 하면\n$$d=\\dfrac{|5(-2)-12(1)-4|}{\\sqrt{5^2+(-12)^2}}=\\dfrac{|-26|}{13}=2$$\n$d=2<3=r$이므로 직선은 원과 서로 다른 두 점에서 만나며, 두 교점에서는 거리가 $0$이다.\n원 위의 점에서 직선까지의 거리는 직선 기준 반대쪽(중심 포함) 호에서는 $0$ 이상 $d+r=5$ 이하이고, 작은 호에서는 $0$ 이상 $r-d=1$ 이하이다.\n정수 거리에 따른 점 $P$의 개수를 세면 다음과 같다.\n- 거리 $0$: 두 교점 $2$개\n- 거리 $1$: 큰 호에 $2$개, 작은 호의 최댓점 $1$개로 총 $3$개\n- 거리 $2, 3, 4$: 각각 큰 호에 $2$개씩 총 $2\\times 3=6$개\n- 거리 $5$: 큰 호의 최댓점 $1$개\n따라서 구하는 점 $P$의 개수는 $2+3+6+1=12$이다.",
    "questionPlan": {
      "reason": "직선과 두 점에서 만나는 원 위의 점에서 직선까지의 거리가 정수가 되는 점의 개수를 세는 순수 원 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "중심-직선 거리 d=2<r 확인 후 거리 0~5별 양쪽 호의 점 개수를 합산하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선이 원을 가르도록($d=2<r=3$) 설정하고 거리 조건을 자연수에서 정수로 바꾸어 $0$과 작은 호 경계 $1$까지 모두 세게 했다.",
    "primaryMethod": "중심-직선 거리 $d=2<3=r$임을 확인해 직선이 원을 두 호로 나눔을 파악한다.",
    "decisiveStep": "거리 $0$($2$개), $1$($3$개), $2,3,4$($6$개), $5$($1$개)를 합해 총 $12$개를 구한다.",
    "crossConceptKeys": [
      "CC_POINT_LINE_DIST"
    ],
    "conditionKeys": [
      "COND_INTEGER"
    ],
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
      "평행이동",
      "평행한 두 직선 사이의 거리"
    ],
    "content": "원 $x^2+y^2-6x+8y=0$을 원 $(x-1)^2+(y+1)^2=25$로 옮기는 평행이동에 의하여 직선 $l: 4x-3y+2=0$이 옮겨지는 직선을 $l'$이라 하자. 두 직선 $l, l'$ 사이의 거리는? [4.5점]",
    "choices": [
      "$3$",
      "$\\dfrac{16}{5}$",
      "$\\dfrac{17}{5}$",
      "$\\dfrac{18}{5}$",
      "$4$"
    ],
    "answer": "③",
    "solution": "원 $x^2+y^2-6x+8y=0$을 표준형으로 고치면 $(x-3)^2+(y+4)^2=25$이다.\n중심 $(3, -4)$가 중심 $(1, -1)$로 옮겨지므로 이 평행이동은 $x$축의 방향으로 $-2$만큼, $y$축의 방향으로 $3$만큼 평행이동하는 것이다.\n직선 $l: 4x-3y+2=0$을 이 평행이동에 의하여 옮긴 직선 $l'$의 방정식은\n$$4(x+2)-3(y-3)+2=0 \\implies 4x-3y+19=0$$\n따라서 평행한 두 직선 $l, l'$ 사이의 거리는\n$$\\dfrac{|19-2|}{\\sqrt{4^2+(-3)^2}}=\\dfrac{17}{5}$$",
    "questionPlan": {
      "reason": "원의 중심 이동량으로 평행이동을 파악해 직선을 이동한 뒤 두 평행 직선 사이 거리를 구하는 순수 도형의 이동 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "두 원 중심 비교로 평행이동량 결정 후 평행선 사이 거리 공식 적용만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "도착 원을 원점이 아닌 $(1,-1)$ 중심 원으로 바꾸어 양방향 평행이동을 구해 직선 거리를 계산하게 했다.",
    "primaryMethod": "중심 $(3,-4)\\to(1,-1)$에서 $(-2, +3)$ 평행이동임을 파악한다.",
    "decisiveStep": "이동된 직선 $l': 4x-3y+19=0$과 $l$ 사이의 거리 $\\dfrac{17}{5}$를 계산한다.",
    "crossConceptKeys": [
      "CC_PARALLEL_LINES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-225",
    "problemTypeKey": null,
    "templateKey": null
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
      "드모르간의 법칙",
      "여집합 원소의 개수",
      "배수와 나머지"
    ],
    "content": "$100$ 이하의 자연수 중에서 $4$의 배수가 아니고, $3$으로 나누었을 때의 나머지가 $2$가 아닌 자연수의 개수는? [4.5점]",
    "choices": [
      "$48$",
      "$50$",
      "$52$",
      "$54$",
      "$56$"
    ],
    "answer": "②",
    "solution": "전체집합 $U=\\{1, 2, \\cdots, 100\\}$이라 하고, $4$의 배수의 집합을 $A$, $3$으로 나누었을 때의 나머지가 $2$인 자연수의 집합을 $B$라 하자.\n구하는 집합은 $A^c\\cap B^c=(A\\cup B)^c$이다.\n$n(A)=25$이고, $B=\\{2, 5, 8, \\cdots, 98\\}$이므로 $n(B)=33$이다.\n한편 $A\\cap B$는 $4$의 배수이면서 $3$으로 나눈 나머지가 $2$인 수의 집합이므로 $12m+8$ ($m\\ge 0$인 정수) 꼴의 수이다.\n$100$ 이하에서 $8, 20, 32, 44, 56, 68, 80, 92$의 $8$개이므로 $n(A\\cap B)=8$이다.\n따라서 $n(A\\cup B)=25+33-8=50$이므로\n$$n((A\\cup B)^c)=100-50=50$$",
    "questionPlan": {
      "reason": "두 조건을 모두 만족하지 않는 자연수 개수를 드모르간 법칙과 합집합 원소 개수로 구하는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "각 조건 집합과 교집합의 원소 개수를 센 뒤 전체에서 빼는 순수 논리 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "'~이거나 ~이 아닌' 대신 '~이 아니고 ~도 아닌' 조건으로 바꾸어 드모르간 법칙 $(A\\cup B)^c$를 적용하게 했다.",
    "primaryMethod": "$n(A)=25, n(B)=33$과 $A\\cap B=\\{8,20,\\dots,92\\}$($8$개)를 구한다.",
    "decisiveStep": "$n(A\\cup B)=50$에서 여집합 개수 $100-50=50$을 계산한다.",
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
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.5,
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
      "두 원의 교점을 지나는 직선",
      "수직인 직선"
    ],
    "content": "두 원 $x^2+y^2+ax-2y-2=0$, $x^2+y^2-3x+by-8=0$의 두 교점을 지나는 직선이 직선 $2x-y+5=0$에 수직이고 점 $(1, 1)$을 지날 때, 상수 $a, b$에 대하여 $a^2+b^2$의 값은? [4.5점]",
    "choices": [
      "$20$",
      "$24$",
      "$25$",
      "$29$",
      "$34$"
    ],
    "answer": "④",
    "solution": "두 원의 교점을 지나는 직선(공통현의 방정식)은 두 원의 방정식을 변끼리 빼서 얻으므로\n$$(a+3)x-(2+b)y+6=0$$\n이 직선이 직선 $2x-y+5=0$(기울기 $2$)에 수직이므로 기울기는 $-\\dfrac{1}{2}$이고 점 $(1, 1)$을 지난다.\n따라서 구하는 직선의 방정식은\n$$y-1=-\\dfrac{1}{2}(x-1) \\implies x+2y-3=0$$\n상수항을 $+6$으로 맞추기 위해 양변에 $-2$를 곱하면 $-2x-4y+6=0$이다.\n계수를 비교하면 $a+3=-2 \\implies a=-5$, $-(2+b)=-4 \\implies b=2$이다.\n따라서 $a^2+b^2=(-5)^2+2^2=29$이다.",
    "questionPlan": {
      "reason": "두 원의 공통현 직선이 주어진 직선에 수직이고 한 점을 지날 조건으로 계수를 구하는 순수 원 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "두 원 식의 차로 공통현 직선을 구하고 수직·통과점 조건 직선과 계수 비교만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공통현 직선을 직접 주지 않고 수직 조건과 지나는 한 점으로 직선을 먼저 세운 뒤 계수를 비교하게 했다.",
    "primaryMethod": "두 원 식을 빼서 공통현 $(a+3)x-(2+b)y+6=0$을 구한다.",
    "decisiveStep": "수직·통과점 조건의 직선 $-2x-4y+6=0$과 계수를 비교해 $a=-5, b=2$, $a^2+b^2=29$를 구한다.",
    "crossConceptKeys": [
      "CC_PERPENDICULAR_LINES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-224",
    "problemTypeKey": "PT_TWO_CIRCLES",
    "templateKey": null
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4.5,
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
      "직선에 대한 대칭이동",
      "내분점"
    ],
    "content": "점 $A(8, 0)$을 직선 $y=2x-1$에 대하여 대칭이동한 점을 $B(a, b)$라 하고, 선분 $AB$를 $1:2$로 내분하는 점의 좌표를 $(p, q)$라 할 때, $a+b+p+q$의 값은? [4.5점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "⑤",
    "solution": "선분 $AB$의 중점 $\\left(\\dfrac{a+8}{2},\\ \\dfrac{b}{2}\\right)$가 직선 $y=2x-1$ 위에 있으므로\n$$\\dfrac{b}{2}=2\\cdot\\dfrac{a+8}{2}-1 \\implies b=2a+14$$\n또 직선 $AB$는 직선 $y=2x-1$과 수직이므로 기울기가 $-\\dfrac{1}{2}$이다.\n$$\\dfrac{b-0}{a-8}=-\\dfrac{1}{2} \\implies 2b=-a+8$$\n$b=2a+14$를 대입하면 $2(2a+14)=-a+8 \\implies 5a=-20 \\implies a=-4$, $b=6$이다.\n즉 $B(-4, 6)$이다.\n선분 $AB$를 $1:2$로 내분하는 점 $(p, q)$는\n$$(p, q)=\\left(\\dfrac{1\\cdot(-4)+2\\cdot 8}{1+2},\\ \\dfrac{1\\cdot 6+2\\cdot 0}{1+2}\\right)=(4, 2)$$\n따라서 $a+b+p+q=-4+6+4+2=8$이다.",
    "questionPlan": {
      "reason": "점을 직선에 대칭이동한 점 B와 선분 AB의 1:2 내분점 좌표를 구해 합산하는 순수 도형의 이동 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "중점 조건과 수직 조건 연립으로 B(-4,6)을 구한 뒤 내분점 공식 적용만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대칭점 $B$를 구한 뒤 선분 $AB$의 $1:2$ 내분점 $(p,q)$까지 이어지는 복합 좌표 문제로 발전시켰다.",
    "primaryMethod": "중점 조건 $b=2a+14$와 수직 조건 $2b=-a+8$을 연립해 $B(-4,6)$을 구한다.",
    "decisiveStep": "선분 $AB$의 $1:2$ 내분점 $(4,2)$를 구해 $a+b+p+q=8$을 계산한다.",
    "crossConceptKeys": [
      "CC_PERPENDICULAR_LINES",
      "CC_MIDPOINT"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-228",
    "problemTypeKey": "PT_MOVE_LINE_REFLECTION",
    "templateKey": "TT_LINE_REFLECTION_EQUATION"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "서술형 1",
    "displayNo": "서술형 1",
    "sourceOrdinal": 19,
    "points": 8.0,
    "questionType": "서술형",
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
      "서술형",
      "직선의 개형",
      "사분면 조건"
    ],
    "content": "직선 $(m+1)x-y+2m-4=0$이 제$2$사분면을 지나지 않도록 하는 실수 $m$의 값의 범위를 구하고, 그 과정을 서술하시오. [8점]",
    "choices": [],
    "answer": "$-1\\le m\\le 2$",
    "solution": "주어진 직선의 방정식을 $y$에 대하여 정리하면\n$$y=(m+1)x+2m-4$$\n(1) $m+1=0$, 즉 $m=-1$일 때: 직선은 $y=-6$이므로 $x$축에 평행하고 제$3, 4$사분면만 지나므로 제$2$사분면을 지나지 않는다.\n(2) $m+1\\ne 0$일 때: 이 직선이 제$2$사분면을 지나지 않으려면 기울기가 양수이어야 하고 $y$절편은 $0$ 이하이어야 한다.\n- 기울기 조건: $m+1>0 \\implies m>-1$\n- $y$절편 조건: $2m-4\\le 0 \\implies m\\le 2$\n따라서 $-1<m\\le 2$이다.\n(1), (2)에 의하여 구하는 실수 $m$의 값의 범위는 $-1\\le m\\le 2$이다.",
    "questionPlan": {
      "reason": "매개변수 직선이 제2사분면을 지나지 않도록 하는 기울기와 y절편 조건을 구하는 순수 직선 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "기울기=0 경계 분기와 양의 기울기·음이하 y절편 부등식 풀이만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제2사분면을 지나지 않도록 조건을 바꾸고 기울기 $m+1=0$ 경계를 독립적으로 점검하게 했다.",
    "primaryMethod": "$m=-1$일 때 $y=-6$이 제$2$사분면을 지나지 않음을 먼저 확인한다.",
    "decisiveStep": "$m\\ne -1$일 때 기울기 $m+1>0$과 $y$절편 $2m-4\\le 0$을 연립해 $-1\\le m\\le 2$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-210",
    "problemTypeKey": "PT_LINE_EQUATION",
    "templateKey": "TPL_LINE_POINT_SLOPE"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "서술형 2",
    "displayNo": "서술형 2",
    "sourceOrdinal": 20,
    "points": 8.0,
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
      "도형의 넓이 이등분",
      "직선의 방정식"
    ],
    "content": "오른쪽 그림과 같이 좌표평면 위의 여섯 점 $A(0, 6)$, $B(0, 0)$, $C(8, 0)$, $D(8, 2)$, $E(4, 2)$, $F(4, 6)$을 꼭짓점으로 하는 도형 $ABCDEF$의 넓이를 이등분하고, 점 $B(0, 0)$을 지나는 직선의 방정식을 $ax+by+c=0$의 꼴로 구하고, 그 과정을 서술하시오. (단, $a, b, c$는 서로소인 정수이고 $a>0$이다.) [8점]",
    "choices": [],
    "answer": "$x-y=0$",
    "solution": "도형 $ABCDEF$를 직선 $x=4$로 두 직사각형으로 나누면\n왼쪽 직사각형($0\\le x\\le 4, 0\\le y\\le 6$)의 넓이는 $4\\times 6=24$,\n오른쪽 직사각형($4\\le x\\le 8, 0\\le y\\le 2$)의 넓이는 $4\\times 2=8$이므로\n도형 $ABCDEF$의 전체 넓이는 $24+8=32$이다. 따라서 넓이를 이등분한 값은 $16$이다.\n원점 $B(0, 0)$을 지나는 직선을 $y=mx$라 하자.\n만약 이 직선이 선분 $AF$($y=6, 0\\le x\\le 4$)와 만난다면 직선 왼쪽 삼각형의 넓이 $\\dfrac{1}{2}\\cdot 6\\cdot\\dfrac{6}{m}=16$에서 $m=\\dfrac{9}{8}$이고 교점의 $x$좌표는 $\\dfrac{16}{3}>4$이므로 모순이다.\n따라서 직선 $y=mx$는 선분 $EF$($x=4, 2\\le y\\le 6$)와 만난다.\n이때 직선 아래쪽 부분의 넓이는 구간 $0\\le x\\le 4$의 직각삼각형 넓이 $\\dfrac{1}{2}\\cdot 4\\cdot 4m=8m$과 오른쪽 직사각형 넓이 $8$의 합이므로\n$$8m+8=16 \\implies m=1$$\n교점 $(4, 4)$는 선분 $EF$ 위의 점이므로 조건을 만족한다.\n따라서 구하는 직선의 방정식은 $y=x$, 즉 $x-y=0$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_순천여고_2학기_중간_고1_유사2_plans/q20-problem.plan.json"
    },
    "solutionPlan": {
      "reason": "도형 전체 넓이 32의 절반 16을 이용해 직선 y=mx가 지나는 변의 범위를 확정하고 방정식을 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지나는 기준점을 $A$에서 원점 $B(0,0)$으로 바꾸고 꼭짓점 좌표를 재설계해 변 $EF$ 통과 여부 판별까지 서술하게 했다.",
    "primaryMethod": "전체 넓이 $32$의 절반 $16$을 이용해 $y=mx$가 변 $EF$를 지남을 확인한다.",
    "decisiveStep": "아래쪽 넓이 $8m+8=16$에서 $m=1$을 구해 $x-y=0$을 얻는다.",
    "crossConceptKeys": [
      "CC_POLYGON_AREA"
    ],
    "conditionKeys": [
      "COND_COPRIME"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "image": "assets/images/25_순천여고_2학기_중간_고1_유사2/q20-problem.svg",
    "rpmPrimaryRecordId": "H1-RPM-216",
    "problemTypeKey": "PT_POINT_LINE_DISTANCE",
    "templateKey": "TPL_DISTANCE_AREA_APPLICATION"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "서술형 3",
    "displayNo": "서술형 3",
    "sourceOrdinal": 21,
    "points": 8.0,
    "questionType": "서술형",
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
      "서술형",
      "원 밖의 점 접선",
      "삼각형의 넓이"
    ],
    "content": "점 $A(6, 2)$에서 원 $(x-1)^2+(y-2)^2=5$에 그은 두 접선의 접점을 각각 $P, Q$라 할 때, 삼각형 $APQ$의 넓이를 구하고, 그 과정을 서술하시오. [8점]",
    "choices": [],
    "answer": "$8$",
    "solution": "원의 중심을 $C(1, 2)$라 하면 반지름의 길이는 $r=\\sqrt{5}$이고,\n$$\\overline{AC}=\\sqrt{(6-1)^2+(2-2)^2}=5$$\n직각삼각형 $APC$에서 피타고라스 정리에 의하여 접선의 길이는\n$$\\overline{AP}=\\overline{AQ}=\\sqrt{\\overline{AC}^2-r^2}=\\sqrt{5^2-(\\sqrt{5})^2}=\\sqrt{20}=2\\sqrt{5}$$\n선분 $AC$와 선분 $PQ$의 교점을 $H$라 하면 $\\overline{AC}\\perp\\overline{PQ}$이고 $\\overline{PH}=\\overline{QH}$이다.\n직각삼각형 $APC$의 넓이 비교에서 $\\overline{AP}\\cdot\\overline{CP}=\\overline{AC}\\cdot\\overline{PH}$이므로\n$$2\\sqrt{5}\\cdot\\sqrt{5}=5\\cdot\\overline{PH} \\implies \\overline{PH}=2$$\n따라서 $\\overline{PQ}=2\\overline{PH}=4$이다.\n또한 직각삼각형 $APH$에서 $\\overline{AH}=\\sqrt{\\overline{AP}^2-\\overline{PH}^2}=\\sqrt{20-4}=4$이다.\n그러므로 삼각형 $APQ$의 넓이는\n$$\\dfrac{1}{2}\\cdot\\overline{PQ}\\cdot\\overline{AH}=\\dfrac{1}{2}\\cdot 4\\cdot 4=8$$",
    "questionPlan": {
      "reason": "원 밖의 점에서 그은 두 접선의 접점과 원래 점이 이루는 삼각형 APQ의 넓이를 구하는 순수 원 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "직각삼각형 APC의 닮음·넓이 관계로 수선의 길이 PH와 높이 AH를 구해 넓이를 계산하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동된 원의 중심과 같은 $y$좌표의 점 $A(6,2)$를 설정해 삼각형 $APQ$의 넓이가 정수 $8$이 되도록 했다.",
    "primaryMethod": "$\\overline{AC}=5$, $r=\\sqrt{5}$에서 $\\overline{AP}=2\\sqrt{5}$를 구한다.",
    "decisiveStep": "$\\overline{PH}=2, \\overline{PQ}=4, \\overline{AH}=4$를 구해 $\\triangle APQ$의 넓이 $8$을 계산한다.",
    "crossConceptKeys": [
      "CC_PYTHAGOREAN",
      "CC_TRIANGLE_AREA"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-221",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_AT_POINT"
  }
];
