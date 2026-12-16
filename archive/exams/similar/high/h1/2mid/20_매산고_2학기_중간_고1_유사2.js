window.examTitle = "20_매산고_2학기_중간_고1_유사2";
window.examDisplayTitle = "2020 매산고 2학기 중간고사 고1 수학 유사2";
window.examMeta = {
  "stem": "20_매산고_2학기_중간_고1_유사2",
  "sourceArchiveFile": "original/high/h1/2mid/20_매산고_2학기_중간_고1_기출.js",
  "examFolder": "2mid",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 20,
  "totalScore": 100.0,
  "ans_seq": [
    5,
    4,
    5,
    1,
    3,
    2,
    2,
    1,
    3,
    4,
    1,
    4,
    5,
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
    "points": 3.8,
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
    "category": "집합의 원소와 부분집합 관계",
    "tags": [
      "집합",
      "원소",
      "부분집합"
    ],
    "content": "집합 $A=\\{\\varnothing, \\{1\\}, 2, \\{2, 3\\}\\}$일 때, 다음 중 옳지 않은 것은? [3.8점]",
    "choices": [
      "$\\varnothing \\in A$",
      "$\\{1\\} \\in A$",
      "$\\{\\{1\\}\\} \\subset A$",
      "$\\{2, 3\\} \\in A$",
      "$\\{2, 3\\} \\subset A$"
    ],
    "answer": "⑤",
    "solution": "집합 $A$의 원소는 $\\varnothing, \\{1\\}, 2, \\{2, 3\\}$이다.\n① $\\varnothing$은 $A$의 원소이므로 $\\varnothing \\in A$는 옳다.\n② $\\{1\\}$은 $A$의 원소이므로 $\\{1\\} \\in A$는 옳다.\n③ $\\{1\\} \\in A$이므로 $\\{\\{1\\}\\} \\subset A$는 옳다.\n④ $\\{2, 3\\}$은 $A$의 원소이므로 $\\{2, 3\\} \\in A$는 옳다.\n⑤ $3 \\notin A$이므로 $\\{2, 3\\} \\subset A$는 옳지 않다.",
    "questionPlan": {
      "reason": "순수 집합 기호 판별 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "순수 집합 기호 판별 문항",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "집합을 원소로 포함하는 집합에서 원소 기호와 부분집합 기호를 판별하는 기본 문항이다.",
    "primaryMethod": "집합 $A$의 원소 4개를 나열하고 각 선지의 $\\in$과 $\\subset$ 적용이 정확한지 확인",
    "decisiveStep": "$3 \\notin A$이므로 $\\{2, 3\\}$이 $A$의 부분집합이 아님을 판정",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-082",
    "problemTypeKey": "PT_SUBSET_JUDGMENT",
    "templateKey": "TPL_SUBSET_DIRECT"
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
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-01",
    "subUnitKey": "H15-SB-01-SET_COUNT",
    "conceptClusterKey": "H15-SB-01-SET_COUNT",
    "category": "유한집합의 원소의 개수 활용",
    "tags": [
      "집합의 원소의 개수",
      "여집합",
      "차집합"
    ],
    "content": "매산고등학교 $1$학년 학생 $90$명 중 국어를 좋아하는 학생이 $52$명, 영어를 좋아하지 않는 학생이 $42$명, 국어와 영어 중 어느 것도 좋아하지 않는 학생이 $18$명일 때, 영어만 좋아하는 학생 수는? [3.9점]",
    "choices": [
      "$14$명",
      "$16$명",
      "$18$명",
      "$20$명",
      "$22$명"
    ],
    "answer": "④",
    "solution": "전체 학생의 집합을 $U$, 국어를 좋아하는 학생의 집합을 $A$, 영어를 좋아하는 학생의 집합을 $B$라 하면\n$$n(U)=90, \\quad n(A)=52, \\quad n(B^c)=42, \\quad n(A^c\\cap B^c)=18$$\n$n(B)=n(U)-n(B^c)=90-42=48$이고, 드모르간의 법칙에 의하여\n$$n((A\\cup B)^c)=n(A^c\\cap B^c)=18 \\implies n(A\\cup B)=90-18=72$$\n따라서 영어만 좋아하는 학생 수는\n$$n(B-A)=n(A\\cup B)-n(A)=72-52=20$$",
    "questionPlan": {
      "reason": "순수 집합 원소 개수 실생활 연산",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "순수 집합 원소 개수 실생활 연산",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "여집합 조건으로부터 합집합 원소 개수를 구한 뒤 차집합 원소 개수를 산출하는 문항이다.",
    "primaryMethod": "드모르간의 법칙으로 $n(A\\cup B)$를 구하고 $n(B-A)=n(A\\cup B)-n(A)$로 계산",
    "decisiveStep": "영어를 좋아하지 않는 학생 수 대신 국어 집합 $n(A)$를 이용해 $n(A\\cup B)-n(A)$로 바로 도출",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_COMPLEMENT_UNION"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-087",
    "problemTypeKey": "PT_SET_CARDINALITY",
    "templateKey": "TPL_OPERATION_CARDINALITY_COMPOSITE"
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
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-02",
    "subUnitKey": "H15-SB-02-PROPOSITION_BASIC",
    "conceptClusterKey": "H15-SB-02-PROPOSITION_BASIC",
    "category": "명제의 판별과 참·거짓",
    "tags": [
      "명제",
      "조건",
      "전칭명제"
    ],
    "content": "&lt;보기&gt;의 문장 중 명제인 것은 모두 $a$개이고, 그중 참인 명제는 $b$개일 때, $a+b$의 값은? [4.0점]<br>&lt;보기&gt;<br>ㄱ. $x^2-4=0$이면 $x=2$이다.<br>ㄴ. 어떤 실수 $x$에 대하여 $x^2+2x+2\\le 0$이다.<br>ㄷ. 모든 실수 $x$에 대하여 $|x|\\ge x$이다.<br>ㄹ. 두 홀수의 합은 항상 짝수이다.<br>ㅁ. $x+3>5$",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "⑤",
    "solution": "ㄱ. $x=-2$일 때 거짓인 명제이다.\nㄴ. $x^2+2x+2=(x+1)^2+1>0$이므로 거짓인 명제이다.\nㄷ. 모든 실수 $x$에 대하여 $|x|\\ge x$가 성립하므로 참인 명제이다.\nㄹ. 두 홀수의 합은 짝수이므로 참인 명제이다.\nㅁ. $x$의 값에 따라 참·거짓이 달라지는 조건이므로 명제가 아니다.\n따라서 명제인 것은 ㄱ, ㄴ, ㄷ, ㄹ의 $a=4$개이고, 참인 명제는 ㄷ, ㄹ의 $b=2$개이므로 $a+b=4+2=6$이다.",
    "questionPlan": {
      "reason": "순수 명제 판별 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "순수 명제 판별 문항",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "명제 여부와 참·거짓 진리값을 동시에 판별해 합산하는 문항이다.",
    "primaryMethod": "각 문장이 조건인지 명제인지 먼저 가린 뒤 명제 4개의 참·거짓을 판별",
    "decisiveStep": "ㅁ이 $x$에 의존하는 조건임을 구분해 $a=4$, $b=2$를 도출",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-093",
    "problemTypeKey": "PT_PROPOSITION_JUDGMENT",
    "templateKey": "TPL_PROPOSITION_TRUTH_JUDGMENT"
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
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-02",
    "subUnitKey": "H15-SB-02-PROOF",
    "conceptClusterKey": "H15-SB-02-PROOF",
    "category": "산술평균과 기하평균의 관계 역산",
    "tags": [
      "절대부등식",
      "산술기하평균",
      "최솟값"
    ],
    "content": "$x>0$일 때, $ax+\\dfrac{18}{x}$의 최솟값이 $12$이 되도록 하는 양수 $a$의 값은? [4.0점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$6$",
      "$8$"
    ],
    "answer": "①",
    "solution": "$a>0, x>0$이므로 $ax>0, \\dfrac{18}{x}>0$이다. 산술평균과 기하평균의 관계에 의하여\n$$ax+\\frac{18}{x} \\ge 2\\sqrt{ax\\cdot\\frac{18}{x}} = 2\\sqrt{18a}$$\n(등호는 $ax=\\dfrac{18}{x}$일 때 성립한다.)\n최솟값이 $12$이므로 $2\\sqrt{18a}=12 \\implies \\sqrt{18a}=6 \\implies 18a=36 \\implies a=2$이다.",
    "questionPlan": {
      "reason": "순수 산술기하 역산 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "순수 산술기하 역산 문항",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "최솟값이 주어졌을 때 산술·기하평균 부등식으로 미정계수 $a$를 역산하는 문항이다.",
    "primaryMethod": "산술·기하평균 부등식 $2\\sqrt{18a}=12$를 세워 $a$를 역산",
    "decisiveStep": "$2\\sqrt{18a}=12$에서 양변을 제곱해 $a=2$를 구함",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE_REAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-099",
    "problemTypeKey": "PT_ABSOLUTE_INEQUALITY_PROOF",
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
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-COMPOSITE_FUNCTION",
    "conceptClusterKey": "H15-SB-03-COMPOSITE_FUNCTION",
    "category": "대응도 기반 합성함수 계산 및 역추적",
    "tags": [
      "합성함수",
      "함수",
      "역추적"
    ],
    "content": "집합 $X=\\{1, 2, 3, 4\\}$에 대하여 그림과 같은 두 함수 $f: X \\to X$, $g: X \\to X$가 있다. $(f\\circ g)(a)=4$이고 $(g\\circ f)(2)=b$일 때, $a+b$의 값은? [4.1점]<svg viewBox=\"0 0 320 175\" width=\"315\" height=\"170\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:8px auto;font-family:sans-serif;\"><defs><marker id=\"arr5\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#1d4ed8\"/></marker></defs><text x=\"48\" y=\"18\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\">X</text><text x=\"155\" y=\"18\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\">X</text><text x=\"262\" y=\"18\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\">X</text><text x=\"102\" y=\"18\" font-size=\"12\" font-style=\"italic\" fill=\"#1d4ed8\">g</text><text x=\"209\" y=\"18\" font-size=\"12\" font-style=\"italic\" fill=\"#1d4ed8\">f</text><ellipse cx=\"53\" cy=\"96\" rx=\"25\" ry=\"64\" fill=\"none\" stroke=\"#334155\" stroke-width=\"1.6\"/><ellipse cx=\"160\" cy=\"96\" rx=\"25\" ry=\"64\" fill=\"none\" stroke=\"#334155\" stroke-width=\"1.6\"/><ellipse cx=\"267\" cy=\"96\" rx=\"25\" ry=\"64\" fill=\"none\" stroke=\"#334155\" stroke-width=\"1.6\"/><text x=\"49\" y=\"54\" font-size=\"12\" fill=\"#0f172a\">1</text><text x=\"49\" y=\"82\" font-size=\"12\" fill=\"#0f172a\">2</text><text x=\"49\" y=\"110\" font-size=\"12\" fill=\"#0f172a\">3</text><text x=\"49\" y=\"138\" font-size=\"12\" fill=\"#0f172a\">4</text><text x=\"156\" y=\"54\" font-size=\"12\" fill=\"#0f172a\">1</text><text x=\"156\" y=\"82\" font-size=\"12\" fill=\"#0f172a\">2</text><text x=\"156\" y=\"110\" font-size=\"12\" fill=\"#0f172a\">3</text><text x=\"156\" y=\"138\" font-size=\"12\" fill=\"#0f172a\">4</text><text x=\"263\" y=\"54\" font-size=\"12\" fill=\"#0f172a\">1</text><text x=\"263\" y=\"82\" font-size=\"12\" fill=\"#0f172a\">2</text><text x=\"263\" y=\"110\" font-size=\"12\" fill=\"#0f172a\">3</text><text x=\"263\" y=\"138\" font-size=\"12\" fill=\"#0f172a\">4</text><line x1=\"63\" y1=\"50\" x2=\"148\" y2=\"106\" stroke=\"#1d4ed8\" stroke-width=\"1.4\" marker-end=\"url(#arr5)\"/><line x1=\"63\" y1=\"78\" x2=\"148\" y2=\"50\" stroke=\"#1d4ed8\" stroke-width=\"1.4\" marker-end=\"url(#arr5)\"/><line x1=\"63\" y1=\"106\" x2=\"148\" y2=\"134\" stroke=\"#1d4ed8\" stroke-width=\"1.4\" marker-end=\"url(#arr5)\"/><line x1=\"63\" y1=\"134\" x2=\"148\" y2=\"78\" stroke=\"#1d4ed8\" stroke-width=\"1.4\" marker-end=\"url(#arr5)\"/><line x1=\"170\" y1=\"50\" x2=\"255\" y2=\"134\" stroke=\"#1d4ed8\" stroke-width=\"1.4\" marker-end=\"url(#arr5)\"/><line x1=\"170\" y1=\"78\" x2=\"255\" y2=\"106\" stroke=\"#1d4ed8\" stroke-width=\"1.4\" marker-end=\"url(#arr5)\"/><line x1=\"170\" y1=\"106\" x2=\"255\" y2=\"78\" stroke=\"#1d4ed8\" stroke-width=\"1.4\" marker-end=\"url(#arr5)\"/><line x1=\"170\" y1=\"134\" x2=\"255\" y2=\"50\" stroke=\"#1d4ed8\" stroke-width=\"1.4\" marker-end=\"url(#arr5)\"/></svg>",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "③",
    "solution": "그림에서 $g(1)=3, g(2)=1, g(3)=4, g(4)=2$이고, $f(1)=4, f(2)=3, f(3)=2, f(4)=1$이다.\n먼저 $(f\\circ g)(a)=f(g(a))=4$에서 $f(1)=4$이므로 $g(a)=1$이어야 하고, $g(2)=1$이므로 $a=2$이다.\n다음으로 $(g\\circ f)(2)=g(f(2))=g(3)=4$이므로 $b=4$이다.\n따라서 $a+b=2+4=6$이다.",
    "questionPlan": {
      "spec": "두 함수 g, f의 화살표 대응도 X={1,2,3,4}->X->X",
      "mode": "SVG_EMBEDDED"
    },
    "solutionPlan": {
      "reason": "대응도에서 순방향과 역추적을 각각 계산",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대응도에서 합성함수의 순방향 값과 역추적 원소를 함께 구하는 문항이다.",
    "primaryMethod": "$f(g(a))=4$를 역추적해 $a=2$를 구하고 $g(f(2))=b$를 순차 계산",
    "decisiveStep": "$f(1)=4$와 $g(2)=1$을 연결해 $a=2$를 확정",
    "crossConceptKeys": [
      "CC_COMP_INV"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-102",
    "problemTypeKey": "PT_COMPOSITION_EVALUATION",
    "templateKey": "TPL_COMPOSITION_VALUE_DIRECT"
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
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-FUNCTION_RELATION",
    "conceptClusterKey": "H15-SB-03-FUNCTION_RELATION",
    "category": "유한 정의역에서의 일대일함수 판별",
    "tags": [
      "일대일함수",
      "함수",
      "정의역"
    ],
    "content": "정의역이 $X=\\{-2, 0, 2\\}$이고 공역이 실수 전체의 집합일 때, 다음 중 일대일함수인 것은? [4.2점]",
    "choices": [
      "$y=x^2-3$",
      "$y=|x-3|$",
      "$y=x^4-4x^2$",
      "$y=-2x^2+5$",
      "$y=-3$"
    ],
    "answer": "②",
    "solution": "정의역 $X=\\{-2, 0, 2\\}$의 각 원소에 대한 함숫값이 모두 다르면 일대일함수이다.\n① $y=x^2-3$: $x=-2$와 $x=2$일 때 함숫값이 모두 $1$로 같다.\n② $y=|x-3|$: $x=-2, 0, 2$일 때 함숫값이 각각 $5, 3, 1$로 모두 다르다.\n③ $y=x^4-4x^2$: $x=-2, 0, 2$일 때 함숫값이 모두 $0$으로 같다.\n④ $y=-2x^2+5$: $x=-2$와 $x=2$일 때 함숫값이 모두 $-3$으로 같다.\n⑤ $y=-3$: 상수함수이므로 모든 원소의 함숫값이 $-3$으로 같다.\n따라서 일대일함수인 것은 ②이다.",
    "questionPlan": {
      "reason": "순수 일대일함수 함숫값 비교 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "순수 일대일함수 함숫값 비교 문항",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "유한 정의역 $\\{-2, 0, 2\\}$에서 절댓값 함수의 단조 구간 여부를 판별하는 문항이다.",
    "primaryMethod": "각 선택지의 함수에 $x=-2, 0, 2$를 대입해 세 함숫값이 모두 다른 함수를 찾음",
    "decisiveStep": "$y=|x-3|$의 꼭짓점 $x=3$이 정의역 바깥에 있어 세 함숫값이 모두 다름을 확인",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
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
    "points": 4.3,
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
    "category": "합성함수의 역함수 함숫값",
    "tags": [
      "합성함수",
      "역함수",
      "일차함수"
    ],
    "content": "세 함수 $f, g, h$에 대하여 $f(x)=2x+1$, $g(x)=-x+3$, $h(x)=x^2-3x+1$일 때, $(h\\circ(g\\circ f)^{-1})(-4)$의 값은? [4.3점]",
    "choices": [
      "$-1$",
      "$1$",
      "$3$",
      "$5$",
      "$7$"
    ],
    "answer": "②",
    "solution": "$(g\\circ f)^{-1}(-4)=k$라 하면 $(g\\circ f)(k)=-4$이다.\n먼저 $f(k)=2k+1$이므로\n$$g(f(k))=-(2k+1)+3=-2k+2=-4 \\implies -2k=-6 \\implies k=3$$\n따라서 $(g\\circ f)^{-1}(-4)=3$이므로\n$$(h\\circ(g\\circ f)^{-1})(-4)=h(3)=3^2-3\\times 3+1=1$$",
    "questionPlan": {
      "reason": "합성함수 역함수 대수 계산",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "합성함수 역함수 대수 계산",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합성함수의 역함수 값을 역치환 방정식으로 구한 뒤 이차함수에 대입하는 문항이다.",
    "primaryMethod": "$(g\\circ f)^{-1}(-4)=k$를 $g(f(k))=-4$로 변환해 $k$를 구한 뒤 $h(k)$를 계산",
    "decisiveStep": "역함수를 직접 전개하지 않고 $g(f(k))=-4$에서 $k=3$을 바로 산출",
    "crossConceptKeys": [
      "CC_COMP_INV"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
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
    "category": "이차함수가 일대일대응이 될 조건",
    "tags": [
      "일대일대응",
      "이차함수",
      "정의역과 치역"
    ],
    "content": "집합 $X=\\{x \\mid x\\ge k\\}$에서 집합 $Y=\\{y \\mid y\\ge k+2\\}$로의 함수 $f(x)=x^2-6x+8$이 일대일대응이 되도록 하는 실수 $k$의 값은? [4.3점]",
    "choices": [
      "$6$",
      "$5$",
      "$4$",
      "$3$",
      "$1$"
    ],
    "answer": "①",
    "solution": "$f(x)=x^2-6x+8=(x-3)^2-1$이다.\n함수 $f: X \\to Y$가 일대일대응이 되려면 정의역 $X=\\{x \\mid x\\ge k\\}$에서 증가함수(단조)이어야 하므로 $k\\ge 3$이어야 한다.\n이때 치역은 $\\{y \\mid y\\ge f(k)\\}$이므로 공역 $Y=\\{y \\mid y\\ge k+2\\}$와 일치하려면 $f(k)=k+2$이어야 한다.\n$$k^2-6k+8=k+2 \\implies k^2-7k+6=0 \\implies (k-1)(k-6)=0$$\n$k\\ge 3$이므로 $k=6$이다.",
    "questionPlan": {
      "reason": "이차함수 축 및 치역 일치 대수 풀이",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "이차함수 축 및 치역 일치 대수 풀이",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정의역과 공역이 다르게 주어졌을 때 이차함수의 일대일대응 조건을 만족하는 $k$를 구하는 문항이다.",
    "primaryMethod": "꼭짓점 $x=3$으로부터 $k\\ge 3$ 조건을 세우고 치역=공역 조건 $f(k)=k+2$를 연립",
    "decisiveStep": "$k^2-7k+6=0$의 두 근 $1, 6$ 중 $k\\ge 3$ 조건으로 $k=6$을 선별",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_AXIS_GE",
      "COND_RANGE_EQ_CODOMAIN"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-106",
    "problemTypeKey": "PT_ONE_TO_ONE_BIJECTION",
    "templateKey": "TPL_BIJECTION_JUDGMENT_CONDITION"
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
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-02",
    "subUnitKey": "H15-SB-02-NECESSARY_SUFFICIENT",
    "conceptClusterKey": "H15-SB-02-NECESSARY_SUFFICIENT",
    "category": "필요·충분조건과 진리집합의 포함 관계",
    "tags": [
      "필요조건",
      "충분조건",
      "진리집합"
    ],
    "content": "세 조건 $p, q, r$이 다음 조건을 만족시킨다.<br>(가) $p$는 $q$이기 위한 필요조건이다.<br>(나) $\\sim r$은 $\\sim p$이기 위한 충분조건이다.<br>세 조건 $p, q, r$의 진리집합을 각각 $P, Q, R$라 할 때, &lt;보기&gt;에서 항상 옳은 것만을 있는 대로 고른 것은? [4.5점]<br>ㄱ. $Q\\cap R=Q$<br>ㄴ. $P-R=\\varnothing$<br>ㄷ. $(P\\cup Q)\\subset R^c$",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "③",
    "solution": "(가)에서 $q \\implies p$이므로 $Q\\subset P$이다.\n(나)에서 $\\sim r \\implies \\sim p$의 대우 $p \\implies r$이 참이므로 $P\\subset R$이다.\n따라서 $Q\\subset P\\subset R$이다.\nㄱ. $Q\\subset R$이므로 $Q\\cap R=Q$이다. (참)\nㄴ. $P\\subset R$이므로 $P-R=\\varnothing$이다. (참)\nㄷ. $P\\cup Q=P\\subset R$이므로 일반적으로 $(P\\cup Q)\\subset R^c$는 성립하지 않는다. (거짓)\n이상에서 옳은 것은 ㄱ, ㄴ이다.",
    "questionPlan": {
      "reason": "순수 진리집합 포함 관계 판별",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "순수 진리집합 포함 관계 판별",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "필요조건과 대우 조건을 진리집합 포함 사슬 $Q\\subset P\\subset R$로 정리해 합답형을 푸는 문항이다.",
    "primaryMethod": "두 조건을 대우를 통해 $Q\\subset P\\subset R$로 통합한 뒤 ㄱ, ㄴ, ㄷ을 판별",
    "decisiveStep": "$\\sim r \\to \\sim p$의 대우로 $P \\subset R$을 얻어 $Q \\subset P \\subset R$을 완성",
    "crossConceptKeys": [
      "CC_PROP_SET"
    ],
    "conditionKeys": [
      "COND_CONTRA_INCLUSION"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-096",
    "problemTypeKey": "PT_NEC_SUFF_RELATION",
    "templateKey": "TPL_NEC_SUFF_DIRECT_JUDGMENT"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.4,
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
    "category": "거듭제곱 합성이 항등함수인 일대일대응",
    "tags": [
      "일대일대응",
      "합성함수",
      "역함수"
    ],
    "content": "집합 $X=\\{1, 2, 3, 4\\}$에 대하여 일대일대응인 함수 $f: X\\to X$가 다음 조건을 만족시킨다.<br>(가) $f(2)=1$<br>(나) $f\\circ f\\circ f=I$ (단, $I$는 항등함수)<br>함수 $f$의 역함수를 $g$라 할 때, $f(4)+g(1)$의 최댓값은? [4.4점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "④",
    "solution": "$f(2)=1$이고 $f^3=I$이므로 원소 $2$는 주기가 $3$인 순환을 이룬다.\n즉 $2\\to 1\\to k\\to 2$ ($k\\in\\{3, 4\\}$)의 형태이고, 나머지 한 원소는 자기 자신으로 대응된다.\n또 $f(2)=1$이므로 역함수 $g=f^{-1}$에 대하여 $g(1)=2$는 항상 일정하다.\n(i) $k=3$일 때: $2\\to 1\\to 3\\to 2$, $f(4)=4$이므로 $f(4)+g(1)=4+2=6$이다.\n(ii) $k=4$일 때: $2\\to 1\\to 4\\to 2$, $f(4)=2$이므로 $f(4)+g(1)=2+2=4$이다.\n따라서 $f(4)+g(1)$의 최댓값은 $6$이다.",
    "questionPlan": {
      "reason": "유한집합 순환 대응 추론 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "유한집합 순환 대응 추론 문항",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "조건 $f^3=I$에서 길이 3 순환과 고정점 1개의 구조를 파악해 최댓값을 구하는 문항이다.",
    "primaryMethod": "$f(2)=1$에서 길이 3 순환의 세 번째 원소 $k\\in\\{3,4\\}$에 따라 두 경우로 나누어 비교",
    "decisiveStep": "$g(1)=2$가 고정됨을 먼저 파악하고 $f(4)$가 최대가 되는 $k=3$을 선택",
    "crossConceptKeys": [
      "CC_COMP_INV"
    ],
    "conditionKeys": [
      "COND_ORDER_3_IDENTITY"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-102",
    "problemTypeKey": "PT_COMPOSITION_EVALUATION",
    "templateKey": "TPL_COMPOSITION_VALUE_DIRECT"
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
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-02",
    "subUnitKey": "H15-SB-02-NECESSARY_SUFFICIENT",
    "conceptClusterKey": "H15-SB-02-NECESSARY_SUFFICIENT",
    "category": "특칭명제의 참 조건과 원·직선의 위치 관계",
    "tags": [
      "특칭명제",
      "원의 방정식",
      "점과 직선 사이의 거리"
    ],
    "content": "두 실수 $x, y$에 대한 두 조건 $p, q$가<br>$p: (x-2)^2+(y+1)^2=r^2$, $q: 3x+4y-12=0$<br>일 때, 명제 ‘어떤 실수 $x, y$에 대하여 $p$이고 $q$이다.’가 참이 되도록 하는 양수 $r$의 최솟값은? [4.6점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "①",
    "solution": "명제 ‘어떤 실수 $x, y$에 대하여 $p$이고 $q$이다.’가 참이 되려면 원 $(x-2)^2+(y+1)^2=r^2$과 직선 $3x+4y-12=0$이 만나야 한다.\n원의 중심 $(2, -1)$과 직선 $3x+4y-12=0$ 사이의 거리 $d$는\n$$d = \\frac{|3\\times 2 + 4\\times(-1) - 12|}{\\sqrt{3^2+4^2}} = \\frac{|-10|}{5} = 2$$\n원과 직선이 교점을 가지려면 $r \\ge d = 2$이어야 하므로 양수 $r$의 최솟값은 $2$이다.",
    "questionPlan": {
      "reason": "원·직선 교점 조건 거리 공식 연산",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "원·직선 교점 조건 거리 공식 연산",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "특칭명제 ‘어떤 실수’의 참 조건을 원과 직선의 교점 존재 조건으로 해석하는 문항이다.",
    "primaryMethod": "‘어떤 $x,y$에 대하여 $p$이고 $q$’를 원과 직선이 만난다는 기하 조건 $r \\ge d$로 번역",
    "decisiveStep": "중심 $(2,-1)$과 직선 사이의 거리 $d=2$를 구해 $r$의 최솟값을 결정",
    "crossConceptKeys": [
      "CC_LOGIC_GEOMETRY"
    ],
    "conditionKeys": [
      "COND_CIRCLE_LINE_INTERSECT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-097",
    "problemTypeKey": "PT_NEC_SUFF_RELATION",
    "templateKey": null
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.5,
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
    "category": "구간별 함수의 자기합성 항등 조건",
    "tags": [
      "구간별 함수",
      "합성함수",
      "항등식"
    ],
    "content": "함수 $f(x)=\\begin{cases} ax^2 & (x<0) \\\\ (2-a)x & (x\\ge 0) \\end{cases}$가 모든 실수 $x$에 대하여 $(f\\circ f)(x)=f(x)$를 만족시킬 때, $f(-2)+f(3)$의 값은? (단, $a$는 양의 상수이다.) [4.5점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "④",
    "solution": "$a>0$이므로 $x<0$일 때 $f(x)=ax^2>0$이다.\n따라서 $x<0$일 때 $(f\\circ f)(x)=f(ax^2)=(2-a)ax^2$이다.\n모든 $x<0$에 대하여 $(2-a)ax^2=ax^2$이 성립해야 하므로 $a>0$에서 $2-a=1 \\implies a=1$이다.\n실제로 $a=1$일 때 $x\\ge 0$에서도 $f(x)=x$가 되어 $(f\\circ f)(x)=x=f(x)$를 만족시킨다.\n따라서 $f(-2)+f(3)=1\\times(-2)^2 + (2-1)\\times 3 = 4+3=7$이다.",
    "questionPlan": {
      "reason": "구간별 함수 자기합성 계수 결정",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "구간별 함수 자기합성 계수 결정",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "구간별 함수가 $(f\\circ f)(x)=f(x)$를 만족하도록 양의 상수 $a$를 결정하는 문항이다.",
    "primaryMethod": "$x<0$에서 $f(x)=ax^2>0$임을 이용해 $f(ax^2)$에 $x\\ge 0$ 식을 대입해 $a=1$을 구함",
    "decisiveStep": "$a>0$ 조건으로 $f(x)$의 부호가 양수임을 확정해 $f(f(x))=(2-a)ax^2$을 바로 도출",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_IDEMPOTENT_FUNC",
      "COND_POS_PARAM"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-102",
    "problemTypeKey": "PT_COMPOSITION_EVALUATION",
    "templateKey": "TPL_COMPOSITION_VALUE_DIRECT"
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
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-INVERSE_FUNCTION",
    "conceptClusterKey": "H15-SB-03-INVERSE_FUNCTION",
    "category": "일대일대응과 항등함수 조건 추론",
    "tags": [
      "일대일대응",
      "항등함수",
      "역함수"
    ],
    "content": "집합 $X=\\{1, 2, 3\\}$에 대하여 $X$에서 $X$로의 두 함수 $f, g$가 다음 조건을 모두 만족시킬 때, $(f\\circ f)(1)+f^{-1}(3)+g(2)$의 값은? [4.7점]<br>(가) $f$는 일대일대응이고, $g$는 항등함수이다.<br>(나) $f(1)=g(1)$<br>(다) $f(2)\\neq g(2)$",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "⑤",
    "solution": "조건 (가)에서 $g$는 항등함수이므로 $g(1)=1, g(2)=2, g(3)=3$이다.\n조건 (나)에서 $f(1)=g(1)=1$이다.\n$f$는 일대일대응이고 조건 (다)에서 $f(2)\\neq g(2)=2$이므로 $f(2)=3$이고, 남은 원소에 의해 $f(3)=2$이다.\n따라서 $(f\\circ f)(1)=f(1)=1$, $f^{-1}(3)=2$, $g(2)=2$이므로\n$$(f\\circ f)(1)+f^{-1}(3)+g(2)=1+2+2=5$$",
    "questionPlan": {
      "reason": "유한집합 함수 조건 추론 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "유한집합 함수 조건 추론 문항",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "항등함수와 일대일대응 조건에서 함숫값을 유일하게 결정하는 문항이다.",
    "primaryMethod": "$g(x)=x$로부터 $f(1)=1$, $f(2)\\neq 2$를 순서대로 적용해 $f$를 유일 확정",
    "decisiveStep": "$f(1)=1$ 확정 후 $f(2)\\in\\{2,3\\}$에서 $f(2)\\neq 2$로 $f(2)=3$을 결정",
    "crossConceptKeys": [
      "CC_COMP_INV"
    ],
    "conditionKeys": [
      "COND_IDENTITY_FUNC",
      "COND_BIJECTION"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-104",
    "problemTypeKey": "PT_INVERSE_VALUE",
    "templateKey": "TPL_INVERSE_FUNCTION_FORM"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-01",
    "subUnitKey": "H15-SB-01-SET_COUNT",
    "conceptClusterKey": "H15-SB-01-SET_COUNT",
    "category": "집합의 원소 합의 최댓값",
    "tags": [
      "집합",
      "원소의 합",
      "최댓값"
    ],
    "content": "양의 실수 전체의 집합의 두 부분집합 $A, B$가 다음 조건을 만족시킨다.<br>(가) $n(A)=4$, $n(B)=4$<br>(나) 집합 $A$의 모든 원소의 합은 $9$이고, 집합 $B$의 모든 원소의 합은 $11$이다.<br>집합 $C$를 $C=\\{a+b \\mid a\\in A, b\\in B\\}$라 할 때, 집합 $C$의 모든 원소의 합의 최댓값은? [4.8점]",
    "choices": [
      "$70$",
      "$75$",
      "$80$",
      "$85$",
      "$90$"
    ],
    "answer": "③",
    "solution": "집합 $A=\\{a_1, a_2, a_3, a_4\\}$, $B=\\{b_1, b_2, b_3, b_4\\}$라 하면 $a_1+a_2+a_3+a_4=9$, $b_1+b_2+b_3+b_4=11$이다.\n집합 $C$의 원소는 $a_i+b_j$ ($1\\le i, j\\le 4$)의 꼴이며, 모든 $a_i+b_j$가 서로 다를 때 $C$의 원소의 개수가 최대인 $16$개가 되고 그 합도 최대가 된다.\n예를 들어 $A=\\{0.75,1.75,2.75,3.75\\}$, $B=\\{2.6,2.7,2.8,2.9\\}$이면 서로 다른 두 $A$의 원소의 차의 절댓값은 $1$ 이상이고 $B$에서는 $0.3$ 이하이므로 $16$개의 합이 모두 다르다.\n이때 각 $a_i$는 $4$번씩, 각 $b_j$는 $4$번씩 더해지므로\n$$4(a_1+a_2+a_3+a_4)+4(b_1+b_2+b_3+b_4)=4\\times 9+4\\times 11=36+44=80$$",
    "questionPlan": {
      "reason": "순수 집합 원소합 최대화 논증",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "순수 집합 원소합 최대화 논증",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합집합이 아닌 원소별 합의 집합 $C$에서 중복이 없을 때 원소 합이 최대가 됨을 논증하는 고난도 문항이다.",
    "primaryMethod": "모든 쌍의 합 $a_i+b_j$가 서로 다를 때 $C$의 원소 합이 최대 $4S(A)+4S(B)$가 됨을 이용",
    "decisiveStep": "모든 $a_i+b_j$가 양수이므로 중복이 없을 때 총합이 최대가 됨을 파악",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_SUMSET_DISTINCT"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-087",
    "problemTypeKey": "PT_SET_CARDINALITY",
    "templateKey": "TPL_OPERATION_CARDINALITY_COMPOSITE"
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
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-02",
    "subUnitKey": "H15-SB-02-PROPOSITION_BASIC",
    "conceptClusterKey": "H15-SB-02-PROPOSITION_BASIC",
    "category": "이차부등식을 만족시키는 정수 해의 최댓값 조건",
    "tags": [
      "이차부등식",
      "정수해",
      "개수"
    ],
    "content": "자연수 $k$에 대하여 $x$에 대한 이차부등식 $x^2-2x-\\dfrac{1}{2}-k<0$을 만족시키는 정수 $x$의 최댓값이 $n$이 되도록 하는 자연수 $k$의 개수를 $f(n)$이라 할 때, $f(6)$의 값은? (단, $n$은 자연수이다.) [4.9점]",
    "choices": [
      "$9$",
      "$11$",
      "$13$",
      "$15$",
      "$17$"
    ],
    "answer": "②",
    "solution": "주어진 이차부등식을 변형하면 $(x-1)^2 < k+\\dfrac{3}{2}$이다.\n이 부등식을 만족시키는 정수 $x$의 최댓값이 $6$이 되려면 $x=6$은 부등식을 만족시키고 $x=7$은 부등식을 만족시키지 않아야 한다.\n- $x=6$ 대입: $(6-1)^2 < k+\\dfrac{3}{2} \\implies 25 < k+\\dfrac{3}{2} \\implies k > 23.5$\n- $x=7$ 대입: $(7-1)^2 \\ge k+\\dfrac{3}{2} \\implies 36 \\ge k+\\dfrac{3}{2} \\implies k \\le 34.5$\n따라서 $23.5 < k \\le 34.5$를 만족하는 자연수 $k$는 $24, 25, \\ldots, 34$이므로 구하는 개수 $f(6)$은\n$$34-24+1=11$$",
    "questionPlan": {
      "reason": "이차부등식 정수 경계 조건 계산",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "이차부등식 정수 경계 조건 계산",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부등식의 정수해 최댓값이 $6$이 되기 위한 $k$의 경계 부등식을 세우는 고난도 문항이다.",
    "primaryMethod": "완전제곱식 $(x-1)^2 < k+\\frac{3}{2}$에서 $x=6$ 성립과 $x=7$ 불성립 조건을 연립",
    "decisiveStep": "$x=7$에서는 등호가 허용($\\ge$)됨을 정확히 처리해 $24\\le k\\le 34$를 도출",
    "crossConceptKeys": [
      "CC_INEQ_INTEGER_COUNT"
    ],
    "conditionKeys": [
      "COND_BOUNDARY_INT"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-092",
    "problemTypeKey": "PT_TRUTH_SET_RELATION",
    "templateKey": "TPL_FINITE_TRUTHSET_ENUMERATION"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 5.0,
    "questionType": "단답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-COMPOSITE_FUNCTION",
    "conceptClusterKey": "H15-SB-03-COMPOSITE_FUNCTION",
    "category": "합성함수가 항상 음이 아닐 조건",
    "tags": [
      "합성함수",
      "이차부등식",
      "판별식"
    ],
    "content": "두 함수 $f(x)=x^2-6x+5$, $g(x)=x^2-ax+2a+2$가 모든 실수 $x$에 대하여 $(f\\circ g)(x)\\ge 0$을 만족시킬 때, 실수 $a$의 값의 범위는 $p\\le a\\le q$이다. $p\\times q$의 값을 구하시오. [5점]",
    "choices": [],
    "answer": "$12$",
    "solution": "모든 실수 $x$에 대하여 $(f\\circ g)(x)=f(g(x))\\ge 0$이 성립해야 한다.\n$f(t)=t^2-6t+5=(t-1)(t-5)\\ge 0$을 만족하는 $t$의 범위는 $t\\le 1$ 또는 $t\\ge 5$이다.\n그런데 $g(x)=x^2-ax+2a+2$는 아래로 볼록한 이차함수이므로 모든 실수 $x$에 대하여 $g(x)\\le 1$일 수는 없다.\n따라서 모든 실수 $x$에 대하여 $g(x)\\ge 5$이어야 한다.\n$$x^2-ax+2a+2 \\ge 5 \\iff x^2-ax+2a-3 \\ge 0$$\n이 이차부등식이 모든 실수 $x$에 대하여 성립하려면 판별식 $D\\le 0$이어야 하므로\n$$D=(-a)^2-4(2a-3)=a^2-8a+12=(a-2)(a-6)\\le 0 \\implies 2\\le a\\le 6$$\n따라서 $p=2, q=6$이므로 $p\\times q=12$이다.",
    "questionPlan": {
      "reason": "합성함수 절대부등식 대수 연산",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "합성함수 절대부등식 대수 연산",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합성함수 부등식에서 아래로 볼록한 속함수 치역이 우측 구간에 포함될 판별식 조건을 구하는 문항이다.",
    "primaryMethod": "$f(t)\\ge 0$의 해집합 $(-\\infty, 1]\\cup[5, \\infty)$ 중 아래로 볼록한 $g(x)$가 $g(x)\\ge 5$에만 속할 수 있음을 이용",
    "decisiveStep": "$g(x)-5 \\ge 0$의 판별식 $D\\le 0$에서 $2\\le a\\le 6$을 도출",
    "crossConceptKeys": [
      "CC_FUNC_INEQ"
    ],
    "conditionKeys": [
      "COND_ALL_REAL_QUAD"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-102",
    "problemTypeKey": "PT_COMPOSITION_EVALUATION",
    "templateKey": "TPL_COMPOSITION_VALUE_DIRECT"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 5.0,
    "questionType": "단답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-INVERSE_FUNCTION",
    "conceptClusterKey": "H15-SB-03-INVERSE_FUNCTION",
    "category": "역함수의 거듭합성",
    "tags": [
      "역함수",
      "합성함수",
      "구간별 함수"
    ],
    "content": "함수 $f(x)=\\begin{cases} -x & (x<0) \\\\ -\\dfrac{1}{2}x & (x\\ge 0) \\end{cases}$의 역함수를 $g(x)$라 하자. $g^{10}(3)$의 값을 구하시오. [5점]<br>(단, $g^1(x)=g(x)$, $g^{n+1}(x)=g(g^n(x))$ $(n=1, 2, 3, \\ldots)$)",
    "choices": [],
    "answer": "$96$",
    "solution": "$y=f(x)$에서 $x<0$이면 $y=-x>0$이므로 $x=-y$이고, $x\\ge 0$이면 $y=-\\dfrac{1}{2}x\\le 0$이므로 $x=-2y$이다.\n따라서 역함수 $g(x)$는\n$$g(x)=\\begin{cases} -x & (x>0) \\\\ -2x & (x\\le 0) \\end{cases}$$\n$x=3$부터 차례로 대입하면\n- $g^1(3)=g(3)=-3$\n- $g^2(3)=g(-3)=6$\n- $g^3(3)=g(6)=-6$\n- $g^4(3)=g(-6)=12$\n이와 같이 $2$회 합성할 때마다 값이 $2$배가 되므로 $g^{2k}(3)=3\\times 2^k$이다.\n따라서 $g^{10}(3)=3\\times 2^5=3\\times 32=96$이다.",
    "questionPlan": {
      "reason": "구간별 역함수 거듭합성 계산",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "구간별 역함수 거듭합성 계산",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "구간별 일차함수의 역함수를 구해 거듭합성의 주기적 배수 규칙을 찾는 문항이다.",
    "primaryMethod": "역함수 $g(x)$를 치역 구간에 맞게 구한 뒤 2회 합성마다 $2$배가 되는 규칙성을 도출",
    "decisiveStep": "$g^{2k}(3)=3\\cdot 2^k$ 패턴을 확인해 $g^{10}(3)=96$을 산출",
    "crossConceptKeys": [
      "CC_COMP_INV"
    ],
    "conditionKeys": [
      "COND_RECURSIVE_FUNC"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-104",
    "problemTypeKey": "PT_INVERSE_VALUE",
    "templateKey": "TPL_INVERSE_FUNCTION_FORM"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 5.0,
    "questionType": "단답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-COMPOSITE_FUNCTION",
    "conceptClusterKey": "H15-SB-03-COMPOSITE_FUNCTION",
    "category": "합성함수 그래프와 직선의 교점",
    "tags": [
      "합성함수",
      "그래프",
      "교점"
    ],
    "content": "집합 $X=\\{x \\mid 0\\le x\\le 2\\}$에 대하여 $X$에서 $X$로의 두 함수가<br>$f(x)=\\begin{cases} 2x & (0\\le x\\le 1) \\\\ -2x+4 & (1\\le x\\le 2) \\end{cases}$, $g(x)=\\begin{cases} -2x+2 & (0\\le x\\le 1) \\\\ 2x-2 & (1\\le x\\le 2) \\end{cases}$<br>일 때, 방정식 $(g\\circ f)(x)=x$의 모든 실근의 합을 $\\alpha$라 하자. $15\\alpha$의 값을 구하시오. [5점]<svg viewBox=\"0 0 220 200\" width=\"215\" height=\"195\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:8px auto;font-family:sans-serif;\"><line x1=\"25\" y1=\"170\" x2=\"200\" y2=\"170\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"40\" y1=\"20\" x2=\"40\" y2=\"185\" stroke=\"#64748b\" stroke-width=\"1.2\"/><text x=\"195\" y=\"164\" font-size=\"11\" fill=\"#475569\">x</text><text x=\"45\" y=\"28\" font-size=\"11\" fill=\"#475569\">y</text><text x=\"27\" y=\"182\" font-size=\"10\" fill=\"#475569\">O</text><text x=\"108\" y=\"182\" font-size=\"10\" fill=\"#475569\">1</text><text x=\"178\" y=\"182\" font-size=\"10\" fill=\"#475569\">2</text><text x=\"27\" y=\"34\" font-size=\"10\" fill=\"#475569\">2</text><polyline points=\"40,30 75,170 110,30 145,170 180,30\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"1.8\"/><line x1=\"40\" y1=\"170\" x2=\"180\" y2=\"30\" stroke=\"#dc2626\" stroke-width=\"1.4\" stroke-dasharray=\"4,3\"/><text x=\"148\" y=\"45\" font-size=\"10\" fill=\"#dc2626\">y=x</text></svg>",
    "choices": [],
    "answer": "$64$",
    "solution": "합성함수 $(g\\circ f)(x)$를 구간별로 구하면 다음과 같다.\n- $0\\le x\\le \\dfrac{1}{2}$: $0\\le f(x)=2x\\le 1$이므로 $(g\\circ f)(x)=-2(2x)+2=-4x+2$\n- $\\dfrac{1}{2}\\le x\\le 1$: $1\\le f(x)=2x\\le 2$이므로 $(g\\circ f)(x)=2(2x)-2=4x-2$\n- $1\\le x\\le \\dfrac{3}{2}$: $1\\le f(x)=-2x+4\\le 2$이므로 $(g\\circ f)(x)=2(-2x+4)-2=-4x+6$\n- $\\dfrac{3}{2}\\le x\\le 2$: $0\\le f(x)=-2x+4\\le 1$이므로 $(g\\circ f)(x)=-2(-2x+4)+2=4x-6$\n이제 각 구간에서 $(g\\circ f)(x)=x$를 풀면\n1) $-4x+2=x \\implies x=\\dfrac{2}{5}$ ($0\\le\\dfrac{2}{5}\\le\\dfrac{1}{2}$ 성립)\n2) $4x-2=x \\implies x=\\dfrac{2}{3}$ ($\\dfrac{1}{2}\\le\\dfrac{2}{3}\\le 1$ 성립)\n3) $-4x+6=x \\implies x=\\dfrac{6}{5}$ ($1\\le\\dfrac{6}{5}\\le\\dfrac{3}{2}$ 성립)\n4) $4x-6=x \\implies x=2$ ($\\dfrac{3}{2}\\le 2\\le 2$ 성립)\n따라서 모든 실근의 합은 $\\alpha=\\dfrac{2}{5}+\\dfrac{2}{3}+\\dfrac{6}{5}+2=\\dfrac{8}{5}+2+\\dfrac{2}{3}=\\dfrac{64}{15}$이므로 $15\\alpha=64$이다.",
    "questionPlan": {
      "spec": "구간 [0,2]에서 W자형 y=(g o f)(x)와 직선 y=x의 교점 도식",
      "mode": "SVG_EMBEDDED"
    },
    "solutionPlan": {
      "reason": "구간별 직선 방정식으로 4개 교점 직접 산출",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합성함수의 4구간 식을 구하고 직선 $y=x$와의 교점을 모두 구하는 고난도 문항이다.",
    "primaryMethod": "속함수 $f(x)$의 함숫값이 $1$을 지나는 지점 $x=\\frac{1}{2}, \\frac{3}{2}$로 구간을 4등분해 $(g\\circ f)(x)$ 식을 세우고 $y=x$와 연립",
    "decisiveStep": "4개 구간 각각에서 유일한 교점 $\\frac{2}{5}, \\frac{2}{3}, \\frac{6}{5}, 2$가 모두 구간 내에 속함을 검증",
    "crossConceptKeys": [
      "CC_COMP_GRAPH_EQ"
    ],
    "conditionKeys": [
      "COND_PIECEWISE_4"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-102",
    "problemTypeKey": "PT_COMPOSITION_EVALUATION",
    "templateKey": "TPL_COMPOSITION_VALUE_DIRECT"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "서답형 1",
    "sourceOrdinal": 19,
    "points": 10.0,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-01",
    "subUnitKey": "H15-SB-01-SET_BASIC",
    "conceptClusterKey": "H15-SB-01-SET_BASIC",
    "category": "조건을 만족하는 부분집합의 개수",
    "tags": [
      "부분집합의 개수",
      "원소의 합",
      "짝수"
    ],
    "content": "<서답형 1> 집합 $A=\\{1, 2, 3, 4, 5, 6, 8\\}$의 부분집합 중에서 다음 조건을 만족시키는 집합 $X$의 개수를 구하는 과정을 서술하시오. [10점]<br>(가) $n(X)\\ge 2$<br>(나) 집합 $X$의 모든 원소의 합은 짝수이다.",
    "choices": [],
    "answer": "$59$",
    "solution": "집합 $A$의 원소 중 홀수는 $1, 3, 5$의 $3$개, 짝수는 $2, 4, 6, 8$의 $4$개이다.\n모든 원소의 합이 짝수가 되려면 집합 $X$에 포함된 홀수의 개수가 $0$개 또는 $2$개이어야 한다.\n(i) 홀수를 $0$개 포함하는 경우: 짝수 $\\{2, 4, 6, 8\\}$의 부분집합 중 원소의 개수가 $2$개 이상이어야 하므로\n$$2^4 - (1 + 4) = 16 - 5 = 11\\text{ (개)}$$\n(공집합과 원소가 $1$개인 부분집합 $4$개를 제외한다.)\n(ii) 홀수를 $2$개 포함하는 경우: 홀수 $3$개 중 $2$개를 고르는 경우의 수는 ${}_3\\mathrm{C}_2=3$가지이고, 짝수 $4$개를 선택하는 경우의 수는 $2^4=16$가지이다. 이때 어떤 경우에도 원소의 개수가 $2$개 이상이므로 조건 (가)를 항상 만족한다.\n따라서 이 경우의 개수는 $3\\times 16=48$개이다.\n(i), (ii)에 의하여 구하는 집합 $X$의 개수는 $11+48=59$이다.",
    "questionPlan": {
      "reason": "순수 집합 경우의 수 서술형 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "순수 집합 경우의 수 서술형 문항",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부분집합 원소 합의 기우성과 원소 개수 하한 조건을 결합해 개수를 구하는 서술형 문항이다.",
    "primaryMethod": "홀수의 개수가 $0$개 또는 $2$개인 경우로 분류하고, 홀수 $0$개일 때만 $n(X)<2$인 $5$개를 제외",
    "decisiveStep": "짝수 부분집합에서 공집합과 원소 $1$개짜리 $4$개를 빼고 홀수 $2$개 포함 시 $n(X)\\ge 2$가 자동 성립함을 이용",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_EVEN_SUM",
      "COND_MIN_CARDINALITY"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-083",
    "problemTypeKey": "PT_SUBSET_COUNT",
    "templateKey": "TPL_SUBSET_COUNT_POWERSET_BASIC"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "서답형 2",
    "sourceOrdinal": 20,
    "points": 10.0,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-02",
    "subUnitKey": "H15-SB-02-PROPOSITION_BASIC",
    "conceptClusterKey": "H15-SB-02-PROPOSITION_BASIC",
    "category": "함수 방정식을 만족하는 함수의 성질 증명",
    "tags": [
      "함수 방정식",
      "기함수",
      "증명"
    ],
    "content": "<서답형 2> 실수 전체의 집합에서 실수 전체의 집합으로의 함수 $f(x)$가 임의의 두 실수 $a, b$에 대하여<br>$$f(a+b)f(a-b)=\\{f(a)\\}^2-\\{f(b)\\}^2$$<br>을 만족시킬 때, 다음 물음에 답하시오.<br>1) $f(0)$의 값을 구하는 과정을 서술하시오. [3점]<br>2) 모든 실수 $x$에 대하여 $f(-x)=-f(x)$임을 증명하시오. [7점]",
    "choices": [],
    "answer": "1) $0$ 2) 증명 참조",
    "solution": "1) 주어진 식에 $a=0, b=0$을 대입하면\n$$f(0)f(0)=\\{f(0)\\}^2-\\{f(0)\\}^2=0$$\n따라서 $\\{f(0)\\}^2=0$이므로 $f(0)=0$이다.\n2) 주어진 식에 $a=0, b=x$를 대입하면 $f(0)=0$이므로\n$$f(x)f(-x)=-\\{f(x)\\}^2 \\implies f(x)\\{f(x)+f(-x)\\}=0 \\quad \\cdots \\text{①}$$\n또 주어진 식에 $a=0, b=-x$를 대입하면\n$$f(-x)f(x)=-\\{f(-x)\\}^2 \\implies f(-x)\\{f(x)+f(-x)\\}=0 \\quad \\cdots \\text{②}$$\n①과 ②를 변끼리 더하면\n$$\\{f(x)+f(-x)\\}^2=0$$\n따라서 모든 실수 $x$에 대하여 $f(-x)=-f(x)$가 성립한다.",
    "questionPlan": {
      "reason": "순수 대수 항등식 증명 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "순수 대수 항등식 증명 문항",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부등식 대신 등식 함수방정식에서 $a=0, b=\\pm x$를 대입해 완전제곱식으로 기함수 성질을 증명하는 최고난도 서술형 문항이다.",
    "primaryMethod": "$a=b=0$으로 $f(0)=0$을 구한 뒤, $a=0, b=\\pm x$ 대입 식 두 개를 더해 $\\{f(x)+f(-x)\\}^2=0$을 도출",
    "decisiveStep": "$f(x)=0$인 경우를 나눌 필요 없이 두 식의 합으로 완전제곱식을 만드는 대수적 결합",
    "crossConceptKeys": [
      "CC_PROOF_FUNC_EQ"
    ],
    "conditionKeys": [
      "COND_UNIVERSAL_AB"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-094",
    "problemTypeKey": "PT_CONTRAPOSITIVE_PROOF",
    "templateKey": null
  }
];
