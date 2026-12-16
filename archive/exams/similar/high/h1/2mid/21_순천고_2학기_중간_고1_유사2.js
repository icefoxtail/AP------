window.examTitle = "21_순천고_2학기_중간_고1_유사2";
window.examDisplayTitle = "2021 순천고 2학기 중간고사 고1 수학 유사2";
window.examMeta = {
  "stem": "21_순천고_2학기_중간_고1_유사2",
  "sourceArchiveFile": "original/high/h1/2mid/21_순천고_2학기_중간_고1_기출.js",
  "examFolder": "2mid",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 22,
  "totalScore": 100.0,
  "ans_seq": [
    3,
    2,
    4,
    1,
    4,
    3,
    5,
    3,
    1,
    2,
    1,
    5,
    1,
    2,
    2,
    4,
    4,
    3,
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
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-COMPOSITE_TRANSFORMATION",
    "conceptClusterKey": "H15-SA-12-COMPOSITE_TRANSFORMATION",
    "category": "도형의 대칭과 평행이동",
    "tags": [
      "객관식",
      "도형의 이동",
      "원의 이동",
      "대칭이동"
    ],
    "content": "원 $x^2+y^2-6x+8y+16=0$을 직선 $y=x$에 대하여 대칭이동한 후, $x$축의 방향으로 $a$만큼, $y$축의 방향으로 $b$만큼 평행이동하였더니 원 $x^2+y^2=c$와 일치하였다. 이때 $a+b+c$의 값은? (단, $c$는 상수이다.) [3.7점]",
    "choices": [
      "$6$",
      "$8$",
      "$10$",
      "$12$",
      "$14$"
    ],
    "answer": "③",
    "solution": "주어진 원의 방정식을 표준형으로 변형하면 $(x-3)^2+(y+4)^2=9$이므로 중심은 $(3, -4)$, 반지름의 길이는 $3$이다.\n이 원을 직선 $y=x$에 대하여 대칭이동한 원의 중심은 $(-4, 3)$이다.\n이를 $x$축 방향으로 $a$만큼, $y$축 방향으로 $b$만큼 평행이동한 중심 $(-4+a, 3+b)$가 원점 $(0, 0)$과 일치해야 하므로 $a=4$, $b=-3$이다.\n대칭이동과 평행이동하여도 반지름의 길이는 변하지 않으므로 $c=3^2=9$이다.\n따라서 $a+b+c=4+(-3)+9=10$이므로 정답은 ③이다.",
    "questionPlan": {
      "reason": "일반형 원에 y=x 대칭이동과 평행이동을 연속 적용해 원점 중심 원과 일치시키는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "표준형 중심 (3,-4)를 (-4,3)으로 대칭이동한 뒤 (0,0)으로 옮기는 이동량과 c=9를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 평행이동에서 직선 $y=x$ 대칭이동을 선행 단계로 추가해 합성 이동으로 발전시켰다.",
    "primaryMethod": "원 $(x-3)^2+(y+4)^2=9$의 중심 $(3, -4)$를 $y=x$ 대칭이동한 뒤 원점 $(0, 0)$으로 이동시킨다.",
    "decisiveStep": "$a=4, b=-3, c=9$를 모두 더해 $10$을 구한다.",
    "crossConceptKeys": [
      "CC_CIRCLE_STANDARD"
    ],
    "conditionKeys": [
      "COND_MATCH_ORIGIN"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-078",
    "problemTypeKey": "PT_MOVE_COMPOSITE",
    "templateKey": null
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-TRANSLATION",
    "conceptClusterKey": "H15-SA-12-TRANSLATION",
    "category": "직선의 평행이동과 수직",
    "tags": [
      "객관식",
      "도형의 이동",
      "직선의 방정식",
      "평행이동"
    ],
    "content": "직선 $y=ax+b$를 $x$축의 방향으로 $-2$만큼, $y$축의 방향으로 $3$만큼 평행이동한 직선이 직선 $y=\\dfrac{1}{2}x-4$와 $y$축 위의 한 점에서 수직으로 만날 때, 상수 $a, b$에 대하여 $ab$의 값은? [3.9점]",
    "choices": [
      "$4$",
      "$6$",
      "$8$",
      "$10$",
      "$12$"
    ],
    "answer": "②",
    "solution": "직선 $y=ax+b$를 $x$축의 방향으로 $-2$만큼, $y$축의 방향으로 $3$만큼 평행이동한 직선의 방정식은\n$y=a(x+2)+b+3=ax+2a+b+3$이다.\n이 직선이 직선 $y=\\dfrac{1}{2}x-4$와 수직으로 만나므로 기울기의 곱에서 $a\\cdot\\dfrac{1}{2}=-1 \\implies a=-2$이다.\n또 두 직선이 $y$축 위에서 만나므로 직선 $y=\\dfrac{1}{2}x-4$의 $y$절편 $(0, -4)$를 평행이동한 직선이 지난다.\n$-4=2(-2)+b+3=-1+b \\implies b=-3$이다.\n따라서 $ab=(-2)\\times(-3)=6$이므로 정답은 ②이다.",
    "questionPlan": {
      "reason": "평행이동한 직선이 다른 직선과 y축 위의 한 점에서 수직으로 만날 때 계수 곱을 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "기울기 곱=-1로 a=-2를 구하고 y절편 (0,-4)를 대입해 b=-3을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "교점 위치를 $x$축에서 $y$축 위로 전환해 $y$절편 일치 조건을 활용하도록 재구성했다.",
    "primaryMethod": "평행이동식 $y=ax+2a+b+3$의 기울기 수직 조건으로 $a=-2$를 먼저 구한다.",
    "decisiveStep": "공통 $y$절편 $(0, -4)$를 대입해 $b=-3$을 얻고 $ab=6$을 계산한다.",
    "crossConceptKeys": [
      "CC_PERPENDICULAR_LINE"
    ],
    "conditionKeys": [
      "COND_Y_AXIS_MEET"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-074",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-01",
    "subUnitKey": "H15-SB-01-SET_BASIC",
    "conceptClusterKey": "H15-SB-01-SET_BASIC",
    "category": "집합의 뜻",
    "tags": [
      "객관식",
      "집합",
      "집합의 뜻",
      "공집합"
    ],
    "content": "〈보기〉에서 집합이 <b>아닌</b> 것만을 있는 대로 고른 것은? [3.3점]<br>〈보기〉<br>ㄱ. $10$보다 작은 소수의 모임<br>ㄴ. 방정식 $x^2+4=0$의 실수인 해의 모임<br>ㄷ. 우리 반에서 시력이 좋은 학생의 모임<br>ㄹ. $0$에 가까운 유리수의 모임",
    "choices": [
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄴ, ㄹ",
      "ㄷ, ㄹ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "④",
    "solution": "ㄱ. $2, 3, 5, 7$로 대상이 분명하므로 집합이다.\nㄴ. 방정식 $x^2+4=0$의 실수인 해는 없으므로 공집합 $\\varnothing$이며, 기준이 명확하므로 집합이다.\nㄷ. '좋은'의 기준이 명확하지 않으므로 집합이 아니다.\nㄹ. '가까운'의 기준이 명확하지 않으므로 집합이 아니다.\n따라서 집합이 아닌 것은 ㄷ, ㄹ이므로 정답은 ④이다.",
    "questionPlan": {
      "reason": "공집합 함정을 포함하여 집합이 아닌 모임을 〈보기〉에서 고르는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "공집합도 집합임을 짚고 기준이 불명확한 ㄷ, ㄹ을 가려내는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "집합인 것 고르기에서 집합이 아닌 것 고르기로 전환하고 공집합 함정(ㄴ)을 추가했다.",
    "primaryMethod": "각 모임의 조건이 명확한지 확인하되 실근이 없는 방정식의 해 모임(ㄴ)은 공집합으로 집합임에 유의한다.",
    "decisiveStep": "ㄷ과 ㄹ이 주관적 기준이므로 정답 ④를 선택한다.",
    "crossConceptKeys": [
      "CC_EMPTY_SET"
    ],
    "conditionKeys": [
      "COND_WELL_DEFINED"
    ],
    "integrationPattern": "BOGI_CHECK",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-080",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 3.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-01",
    "subUnitKey": "H15-SB-01-SET_BASIC",
    "conceptClusterKey": "H15-SB-01-SET_BASIC",
    "category": "부분집합의 개수",
    "tags": [
      "객관식",
      "집합",
      "부분집합",
      "서로소"
    ],
    "content": "전체집합 $U=\\{1, 2, 3, 4, 5, 6, 7, 8, 9\\}$의 부분집합 $X$ 중에서 집합 $\\{3, 5, 7\\}$과 서로소이고, $\\{1, 2\\}\\subset X$를 만족시키는 집합 $X$의 개수는? [3.6점]",
    "choices": [
      "$16$",
      "$32$",
      "$64$",
      "$128$",
      "$256$"
    ],
    "answer": "①",
    "solution": "집합 $X$가 $\\{3, 5, 7\\}$과 서로소이므로 $3, 5, 7\\notin X$이다.\n또 $\\{1, 2\\}\\subset X$이므로 $1, 2\\in X$이다.\n따라서 $U$의 원소 중 $1, 2$는 반드시 포함하고 $3, 5, 7$은 포함하지 않아야 하므로,\n나머지 $4$개의 원소 $4, 6, 8, 9$의 포함 여부에 따라 부분집합 $X$의 개수는 $2^{9-2-3}=2^4=16$이다. 정답은 ①이다.",
    "questionPlan": {
      "reason": "서로소 조건과 필수 포함 조건을 동시에 만족하는 부분집합 X의 개수를 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "제외 원소 3개와 필수 원소 2개를 제외한 나머지 4개 원소의 멱집합 2^4=16을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 서로소 조건에 필수 포함 집합 $\\{1, 2\\}\\subset X$ 조건을 결합해 이중 제한으로 발전시켰다.",
    "primaryMethod": "제외할 원소 $\\{3, 5, 7\\}$과 반드시 포함할 원소 $\\{1, 2\\}$를 제외한 나머지 원소 수를 센다.",
    "decisiveStep": "$4$개 원소의 선택 가짓수 $2^4=16$을 구한다.",
    "crossConceptKeys": [
      "CC_SET_CONTAINMENT"
    ],
    "conditionKeys": [
      "COND_DISJOINT_SUBSET"
    ],
    "integrationPattern": "SUBSET_COUNT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-083",
    "problemTypeKey": "PT_SUBSET_COUNT",
    "templateKey": "TPL_SUBSET_COUNT_POWERSET_BASIC"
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
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-02",
    "subUnitKey": "H15-SB-02-PROOF",
    "conceptClusterKey": "H15-SB-02-PROOF",
    "category": "산술평균과 기하평균",
    "tags": [
      "객관식",
      "명제",
      "절대부등식",
      "산술기하평균"
    ],
    "content": "$x>2$일 때, $9x+\\dfrac{4}{x-2}$는 $x=p$에서 최솟값 $q$를 갖는다. 이때 상수 $p, q$에 대하여 $pq$의 값은? [3.8점]",
    "choices": [
      "$60$",
      "$70$",
      "$75$",
      "$80$",
      "$90$"
    ],
    "answer": "④",
    "solution": "$x>2$이므로 $x-2>0$이다.\n$9x+\\dfrac{4}{x-2}=9(x-2)+\\dfrac{4}{x-2}+18\\ge 2\\sqrt{9(x-2)\\cdot\\dfrac{4}{x-2}}+18=2\\times 6+18=30$이다.\n등호는 $9(x-2)=\\dfrac{4}{x-2}$일 때 성립하므로 $(x-2)^2=\\dfrac{4}{9}$, $x>2$에서 $x-2=\\dfrac{2}{3}$, 즉 $x=\\dfrac{8}{3}$이다.\n따라서 $p=\\dfrac{8}{3}$, $q=30$이므로 $pq=\\dfrac{8}{3}\\times 30=80$이다. 정답은 ④이다.",
    "questionPlan": {
      "reason": "x>2에서 일차항 계수가 9인 분수식의 최솟값과 그때의 x값의 곱을 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "9x를 9(x-2)+18로 변형해 산술·기하평균 최솟값 30과 등호 x=8/3을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차항 계수 $1$이던 식을 계수 $9$를 포함한 $9(x-2)+\\frac{4}{x-2}+18$ 꼴과 곱 $pq$ 구하기로 발전시켰다.",
    "primaryMethod": "$9x$를 $9(x-2)+18$로 변형한 뒤 산술·기하평균을 적용한다.",
    "decisiveStep": "등호 조건 $9(x-2)=\\dfrac{4}{x-2}$에서 $p=\\dfrac{8}{3}$을 구해 $pq=80$을 얻는다.",
    "crossConceptKeys": [
      "CC_AM_GM"
    ],
    "conditionKeys": [
      "COND_X_GT_2"
    ],
    "integrationPattern": "ALGEBRAIC_REWRITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-099",
    "problemTypeKey": "PT_ABSOLUTE_INEQUALITY_PROOF",
    "templateKey": null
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
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-FUNCTION_RELATION",
    "conceptClusterKey": "H15-SB-03-FUNCTION_RELATION",
    "category": "일대일함수의 판별",
    "tags": [
      "객관식",
      "함수",
      "함수의 뜻",
      "일대일함수"
    ],
    "content": "두 집합 $X=\\{-1, 0, 1, 2\\}$, $Y=\\{0, 1, 2, 3, 4\\}$에 대하여 다음 중 $X$에서 $Y$로의 <b>일대일함수</b>인 것은? [3.5점]",
    "choices": [
      "$f(x)=x^2$",
      "$f(x)=|x-1|$",
      "$f(x)=x+1$",
      "$f(x)=2x+1$",
      "$f(x)=\\begin{cases}x+2 & (x\\ge 0) \\\\ 2 & (x<0)\\end{cases}$"
    ],
    "answer": "③",
    "solution": "① $f(-1)=1=f(1)$이므로 일대일함수가 아니다.\n② $f(0)=1=f(2)$이므로 일대일함수가 아니다.\n③ $f(-1)=0, f(0)=1, f(1)=2, f(2)=3$으로 모두 공역 $Y$의 원소이고 서로 다르므로 일대일함수이다.\n④ $f(2)=5\\notin Y$이므로 $X$에서 $Y$로의 함수가 아니다.\n⑤ $f(-1)=2=f(0)$이므로 일대일함수가 아니다.\n따라서 정답은 ③이다.",
    "questionPlan": {
      "reason": "유한집합 X에서 Y로의 5개 대응식 중 일대일함수를 판별하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "각 식의 함숫값을 구해 공역 이탈(④)과 중복 함숫값(①,②,⑤)을 제외하고 ③을 찾는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 '함수가 아닌 것' 판별을 한 단계 높여 '일대일함수인 것' 판별로 전환했다.",
    "primaryMethod": "각 선지마다 $X$의 모든 원소에 대한 함숫값이 $Y$에 속하고 서로 다른지 확인한다.",
    "decisiveStep": "③만 치역 $\\{0, 1, 2, 3\\}\\subset Y$로 모든 값이 서로 다름을 확인한다.",
    "crossConceptKeys": [
      "CC_INJECTIVITY"
    ],
    "conditionKeys": [
      "COND_FINITE_DOMAIN"
    ],
    "integrationPattern": "OPTION_SCREENING",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-106",
    "problemTypeKey": "PT_ONE_TO_ONE_BIJECTION",
    "templateKey": "TPL_BIJECTION_JUDGMENT_CONDITION"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 3.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-COMPOSITE_FUNCTION",
    "conceptClusterKey": "H15-SB-03-COMPOSITE_FUNCTION",
    "category": "합성함수의 계산",
    "tags": [
      "객관식",
      "함수",
      "합성함수",
      "미정계수"
    ],
    "content": "두 함수 $f(x)=x^2-2$, $g(x)=2x+a$에 대하여 $(f\\circ g)(1)=23$일 때, 양수 $a$의 값은? [3.4점]",
    "choices": [
      "$7$",
      "$6$",
      "$5$",
      "$4$",
      "$3$"
    ],
    "answer": "⑤",
    "solution": "$g(1)=2(1)+a=a+2$이므로\n$(f\\circ g)(1)=f(g(1))=f(a+2)=(a+2)^2-2=23$이다.\n따라서 $(a+2)^2=25$이고 $a+2=\\pm 5$이다.\n$a$는 양수이므로 $a+2=5$, 즉 $a=3$이다. 정답은 ⑤이다.",
    "questionPlan": {
      "reason": "합성함숫값 (f∘g)(1)=23 조건으로부터 일차함수 g의 미정계수 a를 역추적하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "(a+2)^2-2=23을 풀어 양수 해 a=3을 선택하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 함숫값 대입 계산에서 합성함숫값이 주어졌을 때 양수 계수 $a$를 역추적하는 문제로 전환했다.",
    "primaryMethod": "$(f\\circ g)(1)=f(a+2)=(a+2)^2-2$를 $23$과 같다고 놓고 이차방정식을 푼다.",
    "decisiveStep": "$(a+2)^2=25$에서 양수 조건 $a>0$을 만족하는 $a=3$을 고른다.",
    "crossConceptKeys": [
      "CC_QUAD_EQ"
    ],
    "conditionKeys": [
      "COND_POSITIVE_A"
    ],
    "integrationPattern": "DIRECT_SOLVE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-102",
    "problemTypeKey": "PT_COMPOSITION_EVALUATION",
    "templateKey": "TPL_COMPOSITION_VALUE_DIRECT"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-REFLECTION",
    "conceptClusterKey": "H15-SA-12-REFLECTION",
    "category": "직선에 대한 대칭점",
    "tags": [
      "객관식",
      "도형의 이동",
      "이차함수",
      "직선 대칭"
    ],
    "content": "이차함수 $y=x^2-4x+2$의 그래프 위의 서로 다른 두 점이 직선 $y=-x+3$에 대하여 대칭일 때, 두 점 사이의 거리는? [4.9점]",
    "choices": [
      "$\\sqrt{2}$",
      "$2\\sqrt{2}$",
      "$3\\sqrt{2}$",
      "$4\\sqrt{2}$",
      "$5\\sqrt{2}$"
    ],
    "answer": "③",
    "solution": "서로 다른 두 점 $P, Q$가 직선 $y=-x+3$에 대하여 대칭이므로 직선 $PQ$의 기울기는 $1$이다.\n직선 $PQ$의 방정식을 $y=x+m$이라 하고 이차함수 $y=x^2-4x+2$와 연립하면\n$x^2-4x+2=x+m \\implies x^2-5x+(2-m)=0$이다.\n두 교점 $P, Q$의 $x$좌표를 $\\alpha, \\beta$ ($\u0007lpha<\\beta$)라 하면 근과 계수의 관계에서 $\\alpha+\\beta=5$이다.\n따라서 선분 $PQ$의 중점 $M$의 $x$좌표는 $\\dfrac{\\alpha+\\beta}{2}=\\dfrac{5}{2}$이고, 직선 $y=x+m$ 위에 있으므로 $y$좌표는 $\\dfrac{5}{2}+m$이다.\n중점 $M$이 대칭축 직선 $y=-x+3$ 위에 있어야 하므로\n$\\dfrac{5}{2}+m=-\\dfrac{5}{2}+3 \\implies m=-2$이다.\n이를 이차방정식에 대입하면 $x^2-5x+4=0$이므로 $(x-1)(x-4)=0$에서 $\\alpha=1, \\beta=4$이다.\n두 점은 $P(1, -1)$, $Q(4, 2)$이므로 거리는 $\\overline{PQ}=\\sqrt{(4-1)^2+(2-(-1))^2}=\\sqrt{18}=3\\sqrt{2}$이다. 정답은 ③이다.",
    "questionPlan": {
      "reason": "이차함수 위의 두 점이 기울기 -1인 직선에 대칭일 때 두 점 사이의 거리를 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "직선 PQ 기울기를 1로 두고 중점 (5/2, 5/2+m)이 y=-x+3 위에 있음을 이용해 m=-2를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대칭축 직선의 기울기를 $+1$에서 $-1$($y=-x+3$)로 전환해 수직선 기울기 부호와 중점 조건을 새로 풀도록 했다.",
    "primaryMethod": "직선 $y=-x+3$에 수직인 직선 $PQ$를 $y=x+m$으로 놓고 이차함수와 연립한다.",
    "decisiveStep": "중점 $\\left(\\dfrac{5}{2}, \\dfrac{5}{2}+m\\right)$이 $y=-x+3$ 위임을 이용해 $m=-2$, $x=1, 4$를 구한다.",
    "crossConceptKeys": [
      "CC_VIETA_RELATIONS"
    ],
    "conditionKeys": [
      "COND_SYM_TWO_PTS"
    ],
    "integrationPattern": "SYMMETRY_MIDPOINT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-077",
    "problemTypeKey": "PT_MOVE_LINE_REFLECTION",
    "templateKey": "TT_LINE_REFLECTION_EQUATION"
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
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-INTERSECTION",
    "conceptClusterKey": "H15-SA-11-INTERSECTION",
    "category": "두 원의 공통현",
    "tags": [
      "객관식",
      "원의 방정식",
      "대칭이동과 평행이동",
      "공통현"
    ],
    "content": "중심이 $(3, 1)$이고 반지름의 길이가 $5$인 원 $O_1$이 있다. 원 $O_1$을 원점에 대하여 대칭이동한 후 $x$축의 방향으로 $a$만큼 평행이동한 원을 $O_2$라 하자. 원 $O_1$과 원 $O_2$가 서로 다른 두 점 $A, B$에서 만나고 선분 $AB$의 길이가 $6$일 때, 모든 상수 $a$의 값의 곱은? [4.7점]",
    "choices": [
      "$-24$",
      "$-20$",
      "$-16$",
      "$-12$",
      "$-8$"
    ],
    "answer": "①",
    "solution": "원 $O_1$의 중심은 $C_1(3, 1)$이고 반지름의 길이는 $5$이다.\n원 $O_1$을 원점에 대하여 대칭이동하면 중심이 $(-3, -1)$이고, 이를 $x$축의 방향으로 $a$만큼 평행이동하면 원 $O_2$의 중심은 $C_2(a-3, -1)$, 반지름의 길이는 $5$이다.\n두 원의 반지름의 길이가 모두 $5$로 같고 공통현 $AB$의 길이가 $6$이므로, 중심 $C_1$에서 선분 $AB$에 내린 수선의 발을 $H$라 하면 $\\overline{AH}=3$이다.\n따라서 $\\overline{C_1H}=\\sqrt{5^2-3^2}=4$이고, 두 원이 합동이므로 두 중심 사이의 거리는 $\\overline{C_1C_2}=2\\overline{C_1H}=8$이다.\n즉, $\\overline{C_1C_2}^2=(a-3-3)^2+(-1-1)^2=8^2$에서 $(a-6)^2+4=64$, 즉 $a^2-12a-24=0$이다.\n이 이차방정식의 판별식 $D/4=36+24=60>0$이므로 서로 다른 두 실근을 가지며, 근과 계수의 관계에 의하여 모든 상수 $a$의 값의 곱은 $-24$이다. 정답은 ①이다.",
    "questionPlan": {
      "reason": "원점 대칭과 x축 평행이동으로 만든 합동인 두 원의 공통현 길이가 6일 때 매개변수 a들의 곱을 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "중심과 공통현 거리 4에서 중심거리 8을 구하고 이차방정식 a^2-12a-24=0의 두 근의 곱을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$y=x$ 대칭과 $y$축 이동 조합을 원점 대칭과 $x$축 이동으로 바꾸고, 근과 계수의 관계로 $a$의 곱을 구하도록 설계했다.",
    "primaryMethod": "합동인 두 원의 공통현 길이 $6$으로부터 두 중심 사이의 거리 $\\overline{C_1C_2}=8$을 도출한다.",
    "decisiveStep": "$(a-6)^2+4=64$를 정리한 $a^2-12a-24=0$에서 판별식을 확인한 뒤 두 근의 곱 $-24$를 구한다.",
    "crossConceptKeys": [
      "CC_COMMON_CHORD"
    ],
    "conditionKeys": [
      "COND_CONGRUENT_CIRCLES"
    ],
    "integrationPattern": "CHORD_DISTANCE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-069",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_CHORD_LENGTH"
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
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-01",
    "subUnitKey": "H15-SB-01-SET_OPERATION",
    "conceptClusterKey": "H15-SB-01-SET_OPERATION",
    "category": "집합의 연산 법칙",
    "tags": [
      "객관식",
      "집합",
      "연산 법칙",
      "포함 관계"
    ],
    "content": "전체집합 $U$의 공집합이 아닌 두 부분집합 $A, B$에 대하여 $\\{(A\\cap B^c)\\cup(A\\cap B)\\}\\cup B=B$가 성립할 때, 다음 중 항상 옳은 것은? [4.1점]",
    "choices": [
      "$B\\subset A$",
      "$A\\cap B=A$",
      "$A\\cap B=\\varnothing$",
      "$A\\cup B=U$",
      "$A^c\\subset B^c$"
    ],
    "answer": "②",
    "solution": "분배법칙에 의하여 $(A\\cap B^c)\\cup(A\\cap B)=A\\cap(B^c\\cup B)=A\\cap U=A$이다.\n따라서 주어진 식은 $A\\cup B=B$이므로 $A\\subset B$가 성립한다.\n$A\\subset B$일 때 항상 옳은 것은 $A\\cap B=A$이므로 정답은 ②이다.",
    "questionPlan": {
      "reason": "분배법칙으로 집합 연산식을 정리해 A⊂B 포함 관계를 찾고 동치인 식을 고르는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "분배법칙과 보수 법칙으로 좌변을 A∪B=B로 줄여 A⊂B와 동치인 A∩B=A를 고르는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "차집합 여집합 표현을 분배법칙 역적용형 $\\{(A\\cap B^c)\\cup(A\\cap B)\\}\\cup B=B$로 전면 교체했다.",
    "primaryMethod": "분배법칙으로 $(A\\cap B^c)\\cup(A\\cap B)=A$로 간단히 정리한다.",
    "decisiveStep": "$A\\cup B=B \\iff A\\subset B \\iff A\\cap B=A$임을 확인한다.",
    "crossConceptKeys": [
      "CC_SET_LAW"
    ],
    "conditionKeys": [
      "COND_NONEMPTY_SUBSETS"
    ],
    "integrationPattern": "ALGEBRAIC_REDUCTION",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-091",
    "problemTypeKey": "PT_SET_OPERATION_LAW",
    "templateKey": "TPL_OPERATION_LAW_JUDGMENT"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-01",
    "subUnitKey": "H15-SB-01-SET_COUNT",
    "conceptClusterKey": "H15-SB-01-SET_COUNT",
    "category": "실생활과 집합",
    "tags": [
      "객관식",
      "집합",
      "원소의 개수",
      "최댓값과 최솟값"
    ],
    "content": "어느 고등학교 학생 $150$명을 대상으로 방과 후 수업으로 한국사와 물리학을 신청한 학생을 조사하였더니 한국사를 신청한 학생이 물리학을 신청한 학생보다 $24$명이 많았고, 두 과목 중 어느 과목도 신청하지 않은 학생은 적어도 한 과목을 신청한 학생보다 $70$명이 적었다. 한국사와 물리학 중 <b>한국사만</b> 신청한 학생 수의 최댓값과 최솟값의 합은? [4.8점]",
    "choices": [
      "$91$",
      "$94$",
      "$97$",
      "$100$",
      "$103$"
    ],
    "answer": "①",
    "solution": "전체 학생 집합을 $U$, 한국사와 물리학을 신청한 학생의 집합을 각각 $A, B$라 하자.\n$n(U)=150$이고 $n((A\\cup B)^c)=150-n(A\\cup B)=n(A\\cup B)-70$이므로\n$2n(A\\cup B)=220 \\implies n(A\\cup B)=110$이다.\n$n(B)=x$라 하면 $n(A)=x+24$이고, 한국사만 신청한 학생 수는 $n(A-B)=n(A\\cup B)-n(B)=110-x$이다.\n이때 $n(A\\cap B)=n(A)+n(B)-n(A\\cup B)=2x+24-110=2x-86\\ge 0$이므로 $x\\ge 43$이다.\n또 $n(A)=x+24\\le n(A\\cup B)=110$이므로 $x\\le 86$이다.\n따라서 $43\\le x\\le 86$이므로 $n(A-B)=110-x$의 최댓값은 $110-43=67$, 최솟값은 $110-86=24$이다.\n그러므로 최댓값과 최솟값의 합은 $67+24=91$이고 정답은 ①이다.",
    "questionPlan": {
      "reason": "두 과목 신청 조사에서 합집합 크기를 먼저 구한 뒤 한 과목만 신청한 학생 수의 최대·최소 합을 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "n(A∪B)=110을 구하고 교집합≥0과 부분집합≤110 경계로부터 x 범위 43≤x≤86을 찾는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "최댓값만 묻던 문항에서 교집합 비음수·부분집합 상한 조건을 모두 쓰는 최댓값+최솟값 합으로 확장했다.",
    "primaryMethod": "미신청자 조건에서 $n(A\\cup B)=110$을 먼저 확정하고 $n(A-B)=110-n(B)$로 표현한다.",
    "decisiveStep": "$n(A\\cap B)\\ge 0$과 $n(A)\\le 110$으로부터 $43\\le x\\le 86$을 얻어 최댓값 $67$과 최솟값 $24$를 구한다.",
    "crossConceptKeys": [
      "CC_SET_BOUNDS"
    ],
    "conditionKeys": [
      "COND_SURVEY_DIFF"
    ],
    "integrationPattern": "FORMULA_OPTIMIZATION",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-087",
    "problemTypeKey": "PT_SET_CARDINALITY",
    "templateKey": "TPL_OPERATION_CARDINALITY_COMPOSITE"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-02",
    "subUnitKey": "H15-SB-02-NECESSARY_SUFFICIENT",
    "conceptClusterKey": "H15-SB-02-NECESSARY_SUFFICIENT",
    "category": "삼단논법과 진리집합",
    "tags": [
      "객관식",
      "명제",
      "진리집합",
      "대우"
    ],
    "content": "전체집합 $U$에 대하여 세 조건 $p, q, r$의 진리집합을 각각 $P, Q, R$이라 하자. 두 명제 $p\\to\\sim q$와 $r\\to q$가 모두 참일 때, 〈보기〉에서 옳은 것만을 있는 대로 고른 것은? [4.2점]<br>〈보기〉<br>ㄱ. $P\\cap Q=\\varnothing$<br>ㄴ. $P\\subset R^c$<br>ㄷ. $R\\subset P^c$",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "⑤",
    "solution": "명제 $p\\to\\sim q$가 참이므로 $P\\subset Q^c$, 즉 $P\\cap Q=\\varnothing$이다. (ㄱ 참)\n명제 $r\\to q$가 참이므로 $R\\subset Q$이고, 그 대우에 의하여 $Q^c\\subset R^c$이다.\n따라서 $P\\subset Q^c\\subset R^c$이므로 $P\\subset R^c$이다. (ㄴ 참)\n또 $P\\subset R^c$의 양변에 여집합을 취하면 $R\\subset P^c$이다. (ㄷ 참)\n그러므로 옳은 것은 ㄱ, ㄴ, ㄷ이므로 정답은 ⑤이다.",
    "questionPlan": {
      "reason": "부정 조건이 포함된 두 참인 명제 p→~q, r→q에서 진리집합 포함 관계를 판별하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "P⊂Q^c와 대우 Q^c⊂R^c를 연결해 P⊂R^c와 R⊂P^c를 도출하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 사슬 $P\\subset Q\\subset R$ 대신 부정 명제 $p\\to\\sim q$, $r\\to q$로 여집합 포함 관계를 추론하게 했다.",
    "primaryMethod": "$p\\to\\sim q$에서 $P\\subset Q^c$를, $r\\to q$의 대우에서 $Q^c\\subset R^c$를 구한다.",
    "decisiveStep": "연쇄 포함 $P\\subset Q^c\\subset R^c$에서 ㄱ, ㄴ, ㄷ이 모두 참임을 확인한다.",
    "crossConceptKeys": [
      "CC_CONTRAPOSITIVE"
    ],
    "conditionKeys": [
      "COND_TRUE_IMPLICATIONS"
    ],
    "integrationPattern": "LOGIC_CHAIN",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-096",
    "problemTypeKey": "PT_NEC_SUFF_RELATION",
    "templateKey": "TPL_NEC_SUFF_DIRECT_JUDGMENT"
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
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-02",
    "subUnitKey": "H15-SB-02-NECESSARY_SUFFICIENT",
    "conceptClusterKey": "H15-SB-02-NECESSARY_SUFFICIENT",
    "category": "필요충분조건",
    "tags": [
      "객관식",
      "명제",
      "필요충분조건",
      "절댓값"
    ],
    "content": "두 실수 $x, y$에 대하여 조건 $p$가 조건 $q$이기 위한 <b>필요충분조건</b>인 것만을 〈보기〉에서 있는 대로 고른 것은? [4.4점]<br>〈보기〉<br>ㄱ. $p: |x|+|y|=0$, $q: x^2-2xy+y^2=0$<br>ㄴ. $p: x+y>2\\text{ 이고 }xy>1$, $q: x>1\\text{ 이고 }y>1$<br>ㄷ. $p: |x+y|=|x-y|$, $q: xy=0$",
    "choices": [
      "ㄷ",
      "ㄱ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "①",
    "solution": "ㄱ. $p$는 $x=y=0$이고 $q$는 $(x-y)^2=0 \\iff x=y$이므로 $p\\Rightarrow q$이지만 $x=y=1$이 역의 반례이다. (충분조건)\nㄴ. $q\\Rightarrow p$는 성립하지만 $x=\\dfrac{1}{2}, y=4$일 때 $x+y=\\dfrac{9}{2}>2$, $xy=2>1$이므로 $p\\not\\Rightarrow q$이다. (필요조건)\nㄷ. $|x+y|=|x-y|$의 양변을 제곱하면 $x^2+2xy+y^2=x^2-2xy+y^2 \\iff 4xy=0 \\iff xy=0$이므로 필요충분조건이다.\n따라서 필요충분조건인 것은 ㄷ뿐이므로 정답은 ①이다.",
    "questionPlan": {
      "reason": "〈보기〉 세 조건 쌍 중 필요충분조건인 것만을 고르는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "ㄱ의 반례 x=y=1, ㄴ의 반례 x=1/2, y=4를 확인하고 ㄷ만 제곱 동치임을 보이는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "충분·필요조건 판별을 필요충분조건 판별로 바꾸고 ㄴ의 대표 함정($x+y>2, xy>1$)을 배치했다.",
    "primaryMethod": "ㄱ·ㄴ은 반례를 찾아 필요충분조건이 아님을 보이고, ㄷ은 양변 제곱으로 동치를 증명한다.",
    "decisiveStep": "ㄷ만 필요충분조건이므로 ①을 선택한다.",
    "crossConceptKeys": [
      "CC_COUNTEREXAMPLE"
    ],
    "conditionKeys": [
      "COND_REAL_NUMBERS"
    ],
    "integrationPattern": "BOGI_CHECK",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-096",
    "problemTypeKey": "PT_NEC_SUFF_RELATION",
    "templateKey": "TPL_NEC_SUFF_DIRECT_JUDGMENT"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-02",
    "subUnitKey": "H15-SB-02-NECESSARY_SUFFICIENT",
    "conceptClusterKey": "H15-SB-02-NECESSARY_SUFFICIENT",
    "category": "필요조건과 구간",
    "tags": [
      "객관식",
      "명제",
      "필요조건",
      "수직선"
    ],
    "content": "두 조건 $p: -3\\le x<2\\text{ 또는 }3<x\\le 7$, $q: |x-a|<1$에 대하여 $p$가 $q$이기 위한 필요조건이 되도록 하는 정수 $a$의 개수는? [4.6점]",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "②",
    "solution": "두 조건 $p, q$의 진리집합을 각각 $P, Q$라 하면\n$P=\\{x\\mid -3\\le x<2\\text{ 또는 }3<x\\le 7\\}$, $Q=\\{x\\mid a-1<x<a+1\\}$이다.\n$p$가 $q$이기 위한 필요조건이므로 $Q\\subset P$이어야 한다.\n(i) $Q\\subset [-3, 2)$인 경우: $-3\\le a-1$이고 $a+1\\le 2 \\implies -2\\le a\\le 1$ (정수 $a=-2, -1, 0, 1$의 $4$개)\n(ii) $Q\\subset (3, 7]$인 경우: $3\\le a-1$이고 $a+1\\le 7 \\implies 4\\le a\\le 6$ (정수 $a=4, 5, 6$의 $3$개)\n따라서 구하는 정수 $a$의 개수는 $4+3=7$이므로 정답은 ②이다.",
    "questionPlan": {
      "reason": "두 분리 구간 합집합 P가 열린구간 Q를 포함하는 필요조건에서 정수 a의 개수를 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "열린구간 (a-1,a+1)이 [-3,2) 또는 (3,7]에 포함될 양 끝 등호 조건을 각각 풀어 7개를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "닫힌구간 $q$를 열린구간 $|x-a|<1$로 전환해 반열린구간 양 끝의 등호 성립 여부를 새로 판정하게 했다.",
    "primaryMethod": "$Q=(a-1, a+1)$이 두 분리 구간 $[-3, 2)$, $(3, 7]$ 중 하나에 포함될 조건을 나눈다.",
    "decisiveStep": "두 경우 모두 열린구간이므로 양 끝 등호가 허용되어 $-2\\le a\\le 1$과 $4\\le a\\le 6$에서 $7$개를 구한다.",
    "crossConceptKeys": [
      "CC_INTERVAL_BOUNDARY"
    ],
    "conditionKeys": [
      "COND_SPLIT_INTERVAL"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-097",
    "problemTypeKey": "PT_NEC_SUFF_RELATION",
    "templateKey": null
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-FUNCTION_RELATION",
    "conceptClusterKey": "H15-SB-03-FUNCTION_RELATION",
    "category": "여러 가지 함수",
    "tags": [
      "객관식",
      "함수",
      "일대일대응",
      "항등함수",
      "상수함수"
    ],
    "content": "집합 $X=\\{1, 2, 3, 4\\}$에 대하여 $X$에서 $X$로의 세 함수 $f, g, h$가 각각 일대일대응, 항등함수, 상수함수이고 다음 조건을 만족시킬 때, $f(4)+g(2)+h(3)$의 값은? [4.3점]<br>(가) $f(2)=g(3)=h(1)$<br>(나) $f(1)+h(4)=f(3)$",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "②",
    "solution": "$g$는 항등함수이므로 $g(2)=2$, $g(3)=3$이다.\n조건 (가)에서 $f(2)=g(3)=h(1)=3$이고, $h$는 상수함수이므로 모든 $x\\in X$에 대하여 $h(x)=3$이다.\n일대일대응 $f$에서 $f(2)=3$이므로 $\\{f(1), f(3), f(4)\\}=\\{1, 2, 4\\}$이다.\n조건 (나)에서 $f(1)+3=f(3)$이고 $\\{1, 2, 4\\}$ 중 차가 $3$인 두 수는 $1$과 $4$뿐이므로 $f(1)=1, f(3)=4$이며, 남은 원소에 의해 $f(4)=2$이다.\n따라서 $f(4)+g(2)+h(3)=2+2+3=7$이므로 정답은 ②이다.",
    "questionPlan": {
      "reason": "4원소 집합에서 일대일대응·항등함수·상수함수의 조건을 풀어 함숫값의 합을 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "항등함수 g로 값 3을 고정한 뒤 차가 3인 쌍 (1,4)로부터 f(4)=2를 확정하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정의역을 $3$원소에서 $4$원소 집합 $X=\\{1,2,3,4\\}$로 확장해 남은 원소 소거 추론을 추가했다.",
    "primaryMethod": "항등함수 $g(3)=3$에서 $f(2)=h(x)=3$을 먼저 결정한다.",
    "decisiveStep": "남은 치역 $\\{1, 2, 4\\}$에서 $f(1)+3=f(3)$을 만족시키는 $(1, 4)$를 찾아 $f(4)=2$를 확정한다.",
    "crossConceptKeys": [
      "CC_BIJECTION"
    ],
    "conditionKeys": [
      "COND_4ELEM_SET"
    ],
    "integrationPattern": "CONSTRAINT_PROPAGATION",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-107",
    "problemTypeKey": "PT_SPECIAL_FUNCTION_PROPERTIES",
    "templateKey": "TPL_SPECIAL_FUNCTION_DIRECT"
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
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-INVERSE_FUNCTION",
    "conceptClusterKey": "H15-SB-03-INVERSE_FUNCTION",
    "category": "일차함수와 역함수의 교점",
    "tags": [
      "객관식",
      "함수",
      "역함수",
      "일차함수"
    ],
    "content": "일차함수 $f(x)=ax+b$의 그래프와 그 역함수 $y=f^{-1}(x)$의 그래프가 직선 $y=x$ 위에 있지 않은 점 $(2, -4)$에서 만날 때, $f(3)$의 값은? (단, $a, b$는 상수이다.) [4.0점]",
    "choices": [
      "$-8$",
      "$-7$",
      "$-6$",
      "$-5$",
      "$-4$"
    ],
    "answer": "④",
    "solution": "두 그래프 $y=f(x)$와 $y=f^{-1}(x)$가 점 $(2, -4)$에서 만나므로\n$f(2)=-4$이고 $f^{-1}(2)=-4$, 즉 $f(-4)=2$이다.\n일차함수 $f(x)=ax+b$의 그래프가 두 점 $(2, -4)$, $(-4, 2)$를 지나므로\n기울기 $a=\\dfrac{2-(-4)}{-4-2}=\\dfrac{6}{-6}=-1$이다.\n$f(2)=-2+b=-4$에서 $b=-2$이므로 $f(x)=-x-2$이다.\n따라서 $f(3)=-3-2=-5$이므로 정답은 ④이다.",
    "questionPlan": {
      "reason": "일차함수와 그 역함수가 y=x 밖의 점 (2,-4)에서 만날 때 함숫값 f(3)을 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "f(2)=-4와 f(-4)=2로부터 기울기 -1과 f(x)=-x-2를 구해 f(3)=-5를 계산하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "계수 합 $a+b$ 구하기에서 $f(3)$ 함숫값 구하기로 전환하고 $y=x$ 밖 교점의 성질을 명시했다.",
    "primaryMethod": "$f(2)=-4$와 $f^{-1}(2)=-4 \\iff f(-4)=2$로부터 두 점을 구한다.",
    "decisiveStep": "두 점을 지나는 일차함수 $f(x)=-x-2$를 세워 $f(3)=-5$를 계산한다.",
    "crossConceptKeys": [
      "CC_LINE_SYMMETRY"
    ],
    "conditionKeys": [
      "COND_LINEAR_INV"
    ],
    "integrationPattern": "DIRECT_SOLVE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-105",
    "problemTypeKey": "PT_INVERSE_GRAPH",
    "templateKey": "TPL_INVERSE_GRAPH_GEOMETRY"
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
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-FUNCTION_RELATION",
    "conceptClusterKey": "H15-SB-03-FUNCTION_RELATION",
    "category": "합성함수의 항등식과 함수 개수",
    "tags": [
      "객관식",
      "함수",
      "합성함수",
      "일대일대응"
    ],
    "content": "집합 $X=\\{1, 2, 3, 4\\}$에 대하여 $X$에서 $X$로의 일대일대응인 두 함수 $f, g$가 $g(1)\\ne 1$이고 모든 $x\\in X$에 대하여 $\\{(g\\circ f^{-1})\\circ(f\\circ g)\\}(x)=x$를 만족시킬 때, 함수 $g$의 개수는? [4.5점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$8$"
    ],
    "answer": "④",
    "solution": "합성함수의 결합법칙에 의하여\n$(g\\circ f^{-1})\\circ(f\\circ g)=g\\circ(f^{-1}\\circ f)\\circ g=g\\circ g$이므로 모든 $x\\in X$에 대하여 $(g\\circ g)(x)=x$가 성립한다.\n$g(1)\\ne 1$이므로 $g(1)$로 가능한 원소는 $2, 3, 4$ 중 하나($3$가지)이다.\n예를 들어 $g(1)=k$ ($k\\in\\{2, 3, 4\\}$)라 하면 $(g\\circ g)(1)=g(k)=1$로 결정된다.\n남은 두 원소 $p, q$에 대하여 $(g\\circ g)(p)=p$, $(g\\circ g)(q)=q$를 만족시키는 경우는 다음 $2$가지이다.\n• $g(p)=p, g(q)=q$ (모두 자기 자신에 대응)\n• $g(p)=q, g(q)=p$ (서로 엇갈려 대응)\n따라서 구하는 함수 $g$의 개수는 $3\\times 2=6$이므로 정답은 ④이다.",
    "questionPlan": {
      "reason": "합성식을 간단히 해 g∘g=I와 g(1)≠1 조건을 만족하는 4원소 일대일대응 g의 개수를 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "f^{-1}∘f를 소거해 g∘g=I를 얻고 g(1) 선택 3가지×나머지 2원소 배치 2가지=6을 계산하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "식 구조를 $(g\\circ f^{-1})\\circ(f\\circ g)=I$로 바꾸고 $g(1)\\ne 1$ 제한 조건을 추가해 경우의 수 분기를 새로 설계했다.",
    "primaryMethod": "결합법칙으로 $f^{-1}\\circ f$를 소거하여 $(g\\circ g)(x)=x$를 얻는다.",
    "decisiveStep": "$g(1)$을 정하는 $3$가지마다 나머지 $2$원소가 고정 또는 교환의 $2$가지를 가져 $6$개를 구한다.",
    "crossConceptKeys": [
      "CC_INVOLUTION_COUNT"
    ],
    "conditionKeys": [
      "COND_G1_NE_1"
    ],
    "integrationPattern": "PRODUCT_RULE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-106",
    "problemTypeKey": "PT_ONE_TO_ONE_BIJECTION",
    "templateKey": "TPL_BIJECTION_JUDGMENT_CONDITION"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 5.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-COMPOSITE_FUNCTION",
    "conceptClusterKey": "H15-SB-03-COMPOSITE_FUNCTION",
    "category": "합성함수 방정식의 실근",
    "tags": [
      "객관식",
      "함수",
      "합성함수",
      "절댓값"
    ],
    "content": "두 함수 $f(x)=|2x-6|$, $g(x)=x^2+k$에 대하여 방정식 $f(g(x))=8$이 서로 다른 세 실근 $\\alpha, \\beta, \\gamma$를 가질 때, $\\alpha^2+\\beta^2+\\gamma^2$의 값은? (단, $k$는 상수이다.) [5.1점]",
    "choices": [
      "$8$",
      "$12$",
      "$16$",
      "$20$",
      "$24$"
    ],
    "answer": "③",
    "solution": "$f(g(x))=8$에서 $|2g(x)-6|=8$이므로 $2g(x)-6=8$ 또는 $2g(x)-6=-8$이다.\n즉, $g(x)=7$ 또는 $g(x)=-1$이므로 $x^2+k=7$ 또는 $x^2+k=-1$, 즉 $x^2=7-k$ 또는 $x^2=-1-k$이다.\n이 방정식이 서로 다른 세 실근을 가지려면 작은 쪽의 $x^2=-1-k$가 중근 $x=0$을 갖고, 큰 쪽의 $x^2=7-k$가 서로 다른 두 실근을 가져야 한다.\n따라서 $-1-k=0$에서 $k=-1$이고, 이때 $x^2=8$이므로 세 실근은 $0, 2\\sqrt{2}, -2\\sqrt{2}$이다.\n그러므로 $\\alpha^2+\\beta^2+\\gamma^2=0^2+(2\\sqrt{2})^2+(-2\\sqrt{2})^2=16$이고 정답은 ③이다.",
    "questionPlan": {
      "reason": "절댓값 일차함수와 이차함수의 합성 방정식이 서로 다른 세 실근을 가질 때 실근 제곱합을 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "f(t)=8에서 t=7, -1을 구하고 3실근 조건 -1-k=0으로 k=-1과 x=±2√2, 0을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "구간별 정의식을 절댓값 함수 $f(x)=|2x-6|$으로 표현 전환하고 $k=-1$ 조건을 새로 설계했다.",
    "primaryMethod": "$|2g(x)-6|=8$로부터 $x^2=7-k$ 또는 $x^2=-1-k$를 얻는다.",
    "decisiveStep": "서로 다른 세 실근이 되려면 $-1-k=0$이어야 하므로 $k=-1$, 세 실근 $0, \\pm 2\\sqrt{2}$를 구한다.",
    "crossConceptKeys": [
      "CC_EVEN_SYMMETRY"
    ],
    "conditionKeys": [
      "COND_3_DISTINCT_ROOTS"
    ],
    "integrationPattern": "ROOT_MULTIPLICITY",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-102",
    "problemTypeKey": "PT_COMPOSITION_EVALUATION",
    "templateKey": "TPL_COMPOSITION_VALUE_DIRECT"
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
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-01",
    "subUnitKey": "H15-SB-01-SET_OPERATION",
    "conceptClusterKey": "H15-SB-01-SET_OPERATION",
    "category": "부분집합과 원소의 합",
    "tags": [
      "객관식",
      "집합",
      "부분집합",
      "원소의 합"
    ],
    "content": "집합 $S=\\{1, 2, 3, 4, 5, 6\\}$의 두 부분집합 $A=\\{1, 2, 3\\}$, $B=\\{3, 5, 6\\}$에 대하여 $S$의 부분집합 $X$에서 $X-A$의 모든 원소의 합을 $f_A(X)$, $X-B$의 모든 원소의 합을 $f_B(X)$라 하자. 집합 $T=\\{X\\mid f_A(X)>f_B(X)\\}$로 정의할 때, 〈보기〉에서 옳은 것만을 있는 대로 고른 것은? (단, 공집합의 모든 원소의 합은 $0$으로 계산한다.) [5.2점]<br>〈보기〉<br>ㄱ. $S\\in T$<br>ㄴ. $n(T)=48$<br>ㄷ. $E\\in T$이면 $E\\cap\\{5, 6\\}\\ne\\varnothing$이다.",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "⑤",
    "solution": "$X$의 모든 원소의 합을 $s(X)$라 하면 $f_A(X)=s(X)-s(X\\cap A)$, $f_B(X)=s(X)-s(X\\cap B)$이다.\n따라서 $f_A(X)>f_B(X) \\iff s(X\\cap B)>s(X\\cap A)$이다.\n$A\\cap B=\\{3\\}$, $B-A=\\{5, 6\\}$, $A-B=\\{1, 2\\}$이므로 양변에서 $X\\cap\\{3\\}$의 합을 빼면\n$s(X\\cap\\{5, 6\\})>s(X\\cap\\{1, 2\\})$와 동치이다.\n만약 $X\\cap\\{5, 6\\}\\ne\\varnothing$이면 좌변은 최소 $5$ 이상이고, 우변은 최대 $1+2=3$이므로 항상 성립한다.\n반대로 $X\\cap\\{5, 6\\}=\\varnothing$이면 좌변이 $0$이므로 성립할 수 없다.\n그러므로 $X\\in T \\iff X\\cap\\{5, 6\\}\\ne\\varnothing$이다.\nㄱ. $5, 6\\in S$이므로 $S\\in T$는 참이다.\nㄴ. $X\\cap\\{5, 6\\}\\ne\\varnothing$인 $S$의 부분집합의 개수는 $2^6-2^4=64-16=48$이다. (참)\nㄷ. $E\\in T$의 필요충분조건이 $E\\cap\\{5, 6\\}\\ne\\varnothing$이므로 참이다.\n따라서 옳은 것은 ㄱ, ㄴ, ㄷ이므로 정답은 ⑤이다.",
    "questionPlan": {
      "reason": "차집합 원소 합 부등식 f_A(X)>f_B(X)를 만족하는 부분집합 X의 성질과 개수를 판별하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "부등식을 s(X∩{5,6})>s(X∩{1,2})로 환원해 X∩{5,6}≠∅과 동치임을 보이고 48개를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원소 비교가 $1$개 우세가 아닌 $\\{5,6\\}$ vs $\\{1,2\\}$ 대소 비교로 바뀌어 $n(T)=48$이 되는 새 구조로 설계했다.",
    "primaryMethod": "$f_A(X)>f_B(X)$를 $s(X\\cap(B-A))>s(X\\cap(A-B))$로 환원한다.",
    "decisiveStep": "$\\min(B-A)=5>1+2$이므로 $X\\cap\\{5, 6\\}\\ne\\varnothing$과 동치임을 밝혀 ㄱ, ㄴ, ㄷ을 모두 확인한다.",
    "crossConceptKeys": [
      "CC_ELEMENT_SUM"
    ],
    "conditionKeys": [
      "COND_EMPTY_SUM_0"
    ],
    "integrationPattern": "ALGEBRAIC_REDUCTION",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-089",
    "problemTypeKey": "PT_SET_OPERATION",
    "templateKey": "TPL_DIRECT_MIXED_OPERATION"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 6.0,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-CIRCLE_EQUATION",
    "conceptClusterKey": "H15-SA-11-CIRCLE_EQUATION",
    "category": "직선의 이동과 원의 넓이 이등분",
    "tags": [
      "서술형",
      "원의 방정식",
      "도형의 이동",
      "중심"
    ],
    "content": "[서술형 1] 직선 $3x-y+5=0$을 직선 $y=x$에 대하여 대칭이동한 후 $y$축의 방향으로 $-2$만큼 평행이동한 직선이 원 $x^2+y^2+8x-2ay+12=0$의 넓이를 이등분할 때, 상수 $a$의 값을 구하는 풀이 과정과 답을 서술하시오. [6.0점]",
    "choices": [],
    "answer": "$-5$",
    "solution": "직선 $3x-y+5=0$을 직선 $y=x$에 대하여 대칭이동한 직선의 방정식은 $3y-x+5=0$, 즉 $x-3y-5=0$이다.\n이 직선을 $y$축의 방향으로 $-2$만큼 평행이동하면 $x-3(y+2)-5=0 \\implies x-3y-11=0$이다.\n한편 원 $x^2+y^2+8x-2ay+12=0$을 표준형으로 변형하면\n$(x+4)^2+(y-a)^2=a^2+4$이므로 중심의 좌표는 $(-4, a)$이다.\n직선이 원의 넓이를 이등분하려면 원의 중심 $(-4, a)$를 지나야 하므로\n$-4-3a-11=0 \\implies 3a=-15 \\implies a=-5$이다.",
    "questionPlan": {
      "reason": "직선에 y=x 대칭과 평행이동을 적용한 직선이 원의 중심을 지날 때 상수 a를 구하는 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "이동한 직선 x-3y-11=0과 원의 중심 (-4,a)를 대입해 a=-5를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원점 대칭을 $y=x$ 대칭+$y$축 평행이동의 2단계 이동으로 바꾸고 넓이 이등분 조건으로 표현했다.",
    "primaryMethod": "직선에 $y=x$ 대칭과 $y$축 방향 $-2$ 평행이동을 순서대로 적용해 $x-3y-11=0$을 구한다.",
    "decisiveStep": "원의 중심 $(-4, a)$를 직선에 대입해 $a=-5$를 구한다.",
    "crossConceptKeys": [
      "CC_LINE_SYMMETRY"
    ],
    "conditionKeys": [
      "COND_AREA_BISECT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-067",
    "problemTypeKey": "PT_CIRCLE_EQUATION",
    "templateKey": "TM_CIRCLE_EXISTENCE_CONDITION"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 7.0,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-DISTANCE_ANGLE",
    "conceptClusterKey": "H15-SA-10-DISTANCE_ANGLE",
    "category": "직각삼각형과 내접 직사각형",
    "tags": [
      "서술형",
      "직선의 방정식",
      "산술기하평균",
      "최댓값"
    ],
    "content": "[서술형 2] 그림과 같이 $\\angle B=90^\\circ$이고 $\\overline{AB}=12$, $\\overline{BC}=8$인 직각삼각형 $ABC$의 빗변 $AC$ 위의 임의의 점 $P$에서 두 변 $AB, BC$에 내린 수선의 발을 각각 $R, Q$라 하자. 직사각형 $BQPR$의 넓이가 최댓값을 가질 때, 직사각형 $BQPR$의 넓이의 최댓값과 그때의 둘레의 길이를 구하는 풀이 과정과 답을 서술하시오.<br><svg viewBox=\"0 0 200 205\" width=\"190\" height=\"195\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:8px auto;font-family:sans-serif;\"><polygon points=\"40,25 40,175 140,175\" fill=\"none\" stroke=\"#334155\" stroke-width=\"1.8\"/><rect x=\"40\" y=\"100\" width=\"50\" height=\"75\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"1.6\"/><polyline points=\"40,165 50,165 50,175\" fill=\"none\" stroke=\"#334155\" stroke-width=\"1\"/><polyline points=\"40,110 50,110 50,100\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"1\"/><polyline points=\"80,175 80,165 90,165\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"1\"/><circle cx=\"90\" cy=\"100\" r=\"2.8\" fill=\"#1d4ed8\"/><text x=\"34\" y=\"18\" font-size=\"11\" fill=\"#0f172a\">A</text><text x=\"27\" y=\"183\" font-size=\"11\" fill=\"#0f172a\">B</text><text x=\"145\" y=\"183\" font-size=\"11\" fill=\"#0f172a\">C</text><text x=\"96\" y=\"98\" font-size=\"11\" font-weight=\"600\" fill=\"#1d4ed8\">P</text><text x=\"86\" y=\"190\" font-size=\"11\" fill=\"#1d4ed8\">Q</text><text x=\"26\" y=\"104\" font-size=\"11\" fill=\"#1d4ed8\">R</text><text x=\"18\" y=\"65\" font-size=\"10\" fill=\"#475569\">12</text><text x=\"112\" y=\"190\" font-size=\"10\" fill=\"#475569\">8</text></svg>[7.0점]",
    "choices": [],
    "answer": "넓이의 최댓값: $24$, 둘레의 길이: $20$",
    "solution": "점 $B$를 원점 $(0, 0)$, 변 $BC$를 $x$축 위, 변 $AB$를 $y$축 위에 놓으면 $A(0, 12)$, $C(8, 0)$이다.\n직선 $AC$의 방정식은 $\\dfrac{x}{8}+\\dfrac{y}{12}=1$, 즉 $3x+2y=24$이다.\n빗변 $AC$ 위의 점 $P$의 좌표를 $(a, b)$ ($a>0, b>0$)라 하면 $3a+2b=24$이고 직사각형 $BQPR$의 넓이는 $ab$이다.\n산술평균과 기하평균의 관계에 의하여\n$24=3a+2b\\ge 2\\sqrt{3a\\cdot 2b}=2\\sqrt{6ab} \\implies \\sqrt{6ab}\\le 12 \\implies 6ab\\le 144 \\implies ab\\le 24$이다.\n따라서 직사각형 $BQPR$의 넓이의 최댓값은 $24$이다.\n이때 등호는 $3a=2b$일 때 성립하므로 $3a=2b=12$에서 $a=4$, $b=6$이다.\n그러므로 그때의 직사각형 $BQPR$의 둘레의 길이는 $2(a+b)=2(4+6)=20$이다.",
    "questionPlan": {
      "reason": "직각삼각형에 내접하는 직사각형의 최대 넓이와 그때의 둘레를 좌표평면과 산술·기하평균으로 구하는 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "B를 원점으로 두고 3a+2b=24에 산술·기하평균을 적용해 최대 넓이 24와 둘레 20을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 변 길이($12, 8$) 변경과 함께 SVG 도식을 제작하고 넓이의 최댓값과 둘레를 모두 구하도록 확장했다.",
    "primaryMethod": "$B$를 원점으로 놓고 빗변 $AC$의 식 $3a+2b=24$를 세운다.",
    "decisiveStep": "산술·기하평균으로 최대 넓이 $ab=24$와 등호 조건 $a=4, b=6$을 구해 둘레 $20$을 얻는다.",
    "crossConceptKeys": [
      "CC_AM_GM"
    ],
    "conditionKeys": [
      "COND_RIGHT_TRI_90"
    ],
    "integrationPattern": "COORDINATE_MODELING",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-065",
    "problemTypeKey": "PT_POINT_LINE_DISTANCE",
    "templateKey": "TPL_DISTANCE_AREA_APPLICATION"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 7.0,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-COMPOSITE_FUNCTION",
    "conceptClusterKey": "H15-SB-03-COMPOSITE_FUNCTION",
    "category": "재귀적으로 정의된 함수",
    "tags": [
      "서술형",
      "함수",
      "합성함수",
      "규칙성"
    ],
    "content": "[서술형 3] 자연수 전체의 집합에서 정의된 함수<br>$f(n)=\\begin{cases}n-3 & (n\\ge 100) \\\\ f(f(n+5)) & (n<100)\\end{cases}$<br>에 대하여 $f(85)+f(86)+\\cdots+f(99)+f(100)$의 값을 구하는 풀이 과정과 답을 서술하시오. [7.0점]",
    "choices": [],
    "answer": "$1560$",
    "solution": "$n\\ge 100$일 때 $f(n)=n-3$이므로 $f(100)=97$, $f(101)=98$, $f(102)=99$, $f(103)=100$, $f(104)=101$이다.\n$n=99, 98, 97, 96, 95$에 대하여 함숫값을 차례로 구하면 다음과 같다.\n• $f(99)=f(f(104))=f(101)=98$\n• $f(98)=f(f(103))=f(100)=97$\n• $f(97)=f(f(102))=f(99)=98$\n• $f(96)=f(f(101))=f(98)=97$\n• $f(95)=f(f(100))=f(97)=98$\n같은 방식으로 $n\\le 94$일 때도 홀수 $n$에 대하여 $n+5$는 $99$ 이하의 짝수이므로 $f(n)=f(97)=98$이고, 짝수 $n$에 대하여 $n+5$는 $99$ 이하의 홀수이므로 $f(n)=f(98)=97$이다.\n즉, $n<100$인 모든 자연수 $n$에 대하여 $n$이 홀수이면 $f(n)=98$, $n$이 짝수이면 $f(n)=97$이다.\n$85$부터 $100$까지의 자연수 $16$개 중 홀수($85, 87, \\ldots, 99$)는 $8$개, 짝수($86, 88, \\ldots, 100$)는 $8$개이고 $f(100)=97$이므로\n$f(85)+f(86)+\\cdots+f(100)=8\\times 98+8\\times 97=8\\times 195=1560$이다.",
    "questionPlan": {
      "reason": "합성 재귀식 f(n)=f(f(n+5))에서 100 미만 자연수의 홀짝 주기 규칙을 찾아 총합을 구하는 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "f(95)~f(99)가 98, 97로 교대함을 보인 뒤 홀수=98, 짝수=97 규칙으로 16항 합 1560을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "재귀 간격을 $4, 6$에서 $5$로 바꾸어 상수 함수가 아닌 홀짝 교대 규칙($98, 97$)이 나오도록 고도화했다.",
    "primaryMethod": "$f(95)$부터 $f(99)$까지 직접 계산해 $98, 97$이 번갈아 나타나는 규칙을 발견한다.",
    "decisiveStep": "$n<100$에서 홀수는 $98$, 짝수는 $97$임을 이용해 $85$부터 $100$까지 $16$개 항의 합 $1560$을 계산한다.",
    "crossConceptKeys": [
      "CC_RECURSION_PARITY"
    ],
    "conditionKeys": [
      "COND_85_TO_100"
    ],
    "integrationPattern": "INDUCTION_PATTERN",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-102",
    "problemTypeKey": "PT_COMPOSITION_EVALUATION",
    "templateKey": "TPL_COMPOSITION_VALUE_DIRECT"
  }
];
