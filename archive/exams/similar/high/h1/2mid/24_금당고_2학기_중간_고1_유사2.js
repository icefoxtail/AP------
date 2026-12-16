window.examTitle = "24_금당고_2학기_중간_고1_유사2";
window.examDisplayTitle = "2024 금당고 2학기 중간고사 고1 수학 유사2";
window.examMeta = {
  "stem": "24_금당고_2학기_중간_고1_유사2",
  "sourceArchiveFile": "original/high/h1/2mid/24_금당고_2학기_중간_고1_기출.js",
  "examFolder": "2mid",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 21,
  "totalScore": 100.0,
  "ans_seq": [
    1,
    3,
    5,
    2,
    4,
    3,
    4,
    5,
    1,
    5,
    3,
    5,
    1,
    4,
    2,
    1,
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
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-TRANSLATION",
    "conceptClusterKey": "H15-SA-12-TRANSLATION",
    "category": "도형의 이동",
    "tags": [
      "점의 평행이동",
      "미지수 구하기"
    ],
    "content": "점 $(a, -3)$을 $x$축의 방향으로 $-4$만큼, $y$축의 방향으로 $b$만큼 평행이동한 점의 좌표가 $(3, 5)$일 때, $a+b$의 값은? [3.8점]",
    "choices": [
      "$15$",
      "$13$",
      "$11$",
      "$9$",
      "$7$"
    ],
    "answer": "①",
    "solution": "점 $(a, -3)$을 $x$축의 방향으로 $-4$만큼, $y$축의 방향으로 $b$만큼 평행이동한 점의 좌표는\n$$(a-4,\\ -3+b)$$\n이다. 이 점이 $(3, 5)$와 같으므로\n$$a-4=3, \\quad -3+b=5$$\n따라서 $a=7$, $b=8$이므로\n$$a+b=7+8=15$$",
    "questionPlan": {
      "reason": "점의 평행이동에서 이동 전후 좌표를 이용해 미지수를 역산하는 순수 대수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "평행이동 좌표식과 등식 비교만으로 해를 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동 결과 좌표를 직접 구하는 문제에서 이동 전후 좌표를 주고 미지수 $a+b$를 역산하도록 전환했다.",
    "primaryMethod": "점 $(a,-3)$의 평행이동 좌표 $(a-4,-3+b)$를 $(3,5)$와 같다고 놓는다.",
    "decisiveStep": "$a=7, b=8$을 각각 구해 $a+b=15$를 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-074",
    "problemTypeKey": null,
    "templateKey": null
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
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-01",
    "subUnitKey": "H15-SB-01-SET_COUNT",
    "conceptClusterKey": "H15-SB-01-SET_COUNT",
    "category": "집합",
    "tags": [
      "집합의 연산",
      "원소의 개수"
    ],
    "content": "두 집합 $A=\\{x\\mid x\\text{는 }12\\text{의 양의 약수}\\}$, $B=\\{x\\mid x\\text{는 }10\\text{ 이하의 양의 짝수}\\}$에 대하여 $n(A\\cup B)-n(A\\cap B)$의 값은? [3.8점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "③",
    "solution": "두 집합을 원소나열법으로 나타내면\n$$A=\\{1, 2, 3, 4, 6, 12\\}, \\quad B=\\{2, 4, 6, 8, 10\\}$$\n이다. 따라서\n$$A\\cap B=\\{2, 4, 6\\}, \\quad A\\cup B=\\{1, 2, 3, 4, 6, 8, 10, 12\\}$$\n이므로 $n(A\\cap B)=3$, $n(A\\cup B)=8$이다.\n따라서 $n(A\\cup B)-n(A\\cap B)=8-3=5$이다.",
    "questionPlan": {
      "reason": "조건제시법으로 주어진 두 집합의 합집합과 교집합의 원소 개수의 차를 구하는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "원소나열법으로 변환한 뒤 합집합과 교집합의 원소 개수를 빼는 순수 집합 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 원소나열법 교집합 개수 구하기에서 조건제시법과 대칭차집합 원소 개수 형태로 발전시켰다.",
    "primaryMethod": "$A, B$를 원소나열법으로 나열해 $A\\cap B$와 $A\\cup B$를 구한다.",
    "decisiveStep": "$n(A\\cup B)=8$과 $n(A\\cap B)=3$의 차 $5$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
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
    "category": "집합",
    "tags": [
      "부분집합",
      "포함관계"
    ],
    "content": "전체집합 $U$의 공집합이 아닌 두 부분집합 $A$, $B$가 $A\\cap B^C=\\varnothing$을 만족시킬 때, 다음 중 항상 옳다고 할 수 없는 것은? (단, $\\subset$은 두 집합이 같은 경우도 포함한다.) [3.8점]",
    "choices": [
      "$A\\cup B=B$",
      "$A\\cap B=A$",
      "$B^C\\subset A^C$",
      "$A^C\\cup B=U$",
      "$A\\cup B^C=U$"
    ],
    "answer": "⑤",
    "solution": "$A\\cap B^C=A-B=\\varnothing$이므로 $A\\subset B$이다.\n① $A\\subset B$이므로 $A\\cup B=B$는 항상 옳다.\n② $A\\subset B$이므로 $A\\cap B=A$는 항상 옳다.\n③ $A\\subset B$이면 여집합의 포함관계에 의해 $B^C\\subset A^C$가 항상 옳다.\n④ $A\\subset B$이므로 $A^C\\cup B=(A\\cap B^C)^C=\\varnothing^C=U$는 항상 옳다.\n⑤ $B-A\\ne\\varnothing$인 원소 $x$는 $x\\notin A$이고 $x\\notin B^C$이므로 $A\\cup B^C=U$가 항상 성립하는 것은 아니다.\n따라서 항상 옳다고 할 수 없는 것은 ⑤이다.",
    "questionPlan": {
      "reason": "차집합이 공집합인 조건에서 부분집합 포함관계를 추론해 동치 명제를 판별하는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "드모르간 법칙과 포함관계 반례를 통해 거짓인 진술을 가려내는 순수 논리 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "벤다이어그램으로 포함관계를 직접 주던 방식에서 연산식 조건과 반례 판별 문항으로 전환했다.",
    "primaryMethod": "$A\\cap B^C=\\varnothing$을 $A\\subset B$로 해석한다.",
    "decisiveStep": "각 선지를 $A\\subset B$와 대조해 $B-A\\ne\\varnothing$일 때 $A\\cup B^C\\ne U$임을 확인한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-084",
    "problemTypeKey": "PT_SET_INCLUSION",
    "templateKey": "TPL_INCLUSION_DIRECT"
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
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-FUNCTION_RELATION",
    "conceptClusterKey": "H15-SB-03-FUNCTION_RELATION",
    "category": "함수",
    "tags": [
      "함숫값",
      "치환"
    ],
    "content": "실수 전체의 집합에서 정의된 함수 $f$가 모든 실수 $x$에 대하여 $f(2x-1)=x^2+ax-3$을 만족시킨다. $f(5)=12$일 때, $f(-3)$의 값은? (단, $a$는 상수이다.) [3.8점]",
    "choices": [
      "$-6$",
      "$-4$",
      "$-2$",
      "$0$",
      "$2$"
    ],
    "answer": "②",
    "solution": "$2x-1=5$에서 $x=3$을 대입하면\n$$f(5)=3^2+3a-3=3a+6=12$$\n이므로 $3a=6$, 즉 $a=2$이다.\n따라서 $f(2x-1)=x^2+2x-3$이다.\n이제 $2x-1=-3$에서 $x=-1$을 대입하면\n$$f(-3)=(-1)^2+2(-1)-3=1-2-3=-4$$",
    "questionPlan": {
      "reason": "합성 꼴로 주어진 이차식 함수 관계에서 미정계수를 구한 뒤 다른 함숫값을 계산하는 순수 함수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "2x-1에 각각 5와 -3이 되도록 하는 x값을 대입해 순차 계산하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차식 직접 대입에서 미지 계수 $a$를 먼저 결정한 뒤 음수 입력값 $f(-3)$을 구하는 2단계 구조로 발전시켰다.",
    "primaryMethod": "$2x-1=5$가 되는 $x=3$을 대입해 $a=2$를 구한다.",
    "decisiveStep": "$2x-1=-3$이 되는 $x=-1$을 대입해 $f(-3)=-4$를 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-100",
    "problemTypeKey": "PT_FUNCTION_DEFINITION_JUDGMENT",
    "templateKey": "TPL_FUNCTION_JUDGMENT_MAPPING"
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
    "standardUnitKey": "H15-SB-01",
    "subUnitKey": "H15-SB-01-SET_BASIC",
    "conceptClusterKey": "H15-SB-01-SET_BASIC",
    "category": "집합",
    "tags": [
      "공집합",
      "조건제시법"
    ],
    "content": "다음 중 공집합인 것은? [3.8점]",
    "choices": [
      "$\\{x\\mid x^2=9,\\ x\\text{는 정수}\\}$",
      "$\\{x\\mid x\\text{는 }2\\text{의 배수인 소수}\\}$",
      "$\\{x\\mid x^2-4x+4=0,\\ x\\text{는 실수}\\}$",
      "$\\{x\\mid x^2+2x+3=0,\\ x\\text{는 실수}\\}$",
      "$\\{\\varnothing\\}$"
    ],
    "answer": "④",
    "solution": "① $x^2=9$인 정수는 $-3, 3$이므로 집합 $\\{-3, 3\\}$이다.\n② $2$의 배수인 소수는 $2$이므로 집합 $\\{2\\}$이다.\n③ $(x-2)^2=0$인 실수는 $2$이므로 집합 $\\{2\\}$이다.\n④ 이차방정식 $x^2+2x+3=0$의 판별식을 $D$라 하면 $\\dfrac{D}{4}=1^2-3=-2<0$이므로 실근이 존재하지 않는다. 따라서 공집합이다.\n⑤ $\\varnothing$을 원소로 갖는 원소 $1$개짜리 집합이므로 공집합이 아니다.\n따라서 공집합인 것은 ④이다.",
    "questionPlan": {
      "reason": "조건제시법과 중괄호 표기 중 원소가 없는 공집합을 판별하는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "방정식의 실근 유무와 집합 원소 개수를 판별하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "집합 여부 판별 문제에서 조건제시법 방정식의 해 유무와 $\\{\\varnothing\\}$ 구별을 묻는 공집합 판별로 전환했다.",
    "primaryMethod": "각 조건제시법의 원소를 구해 원소 개수가 $0$인지 판별한다.",
    "decisiveStep": "④의 이차방정식 $x^2+2x+3=0$의 판별식이 음수여서 실근이 없음을 확인한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-080",
    "problemTypeKey": null,
    "templateKey": null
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
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-FUNCTION_RELATION",
    "conceptClusterKey": "H15-SB-03-FUNCTION_RELATION",
    "category": "함수",
    "tags": [
      "일대일대응",
      "정의역과 치역"
    ],
    "content": "두 집합 $X=\\{x\\mid x\\ge 1\\}$, $Y=\\{y\\mid y\\ge 2\\}$에 대하여 다음 중 $X$에서 $Y$로의 일대일대응을 정의하는 식은? [3.8점]",
    "choices": [
      "$f(x)=x+2$",
      "$f(x)=2$",
      "$f(x)=x^2-2x+3$",
      "$f(x)=|x-2|+2$",
      "$f(x)=-x+3$"
    ],
    "answer": "③",
    "solution": "① $x\\ge 1$일 때 치역은 $\\{y\\mid y\\ge 3\\}\\ne Y$이므로 일대일대응이 아니다.\n② 상수함수이므로 일대일함수가 아니다.\n③ $f(x)=(x-1)^2+2$는 $x\\ge 1$에서 $x$의 값이 증가할 때 $f(x)$의 값도 계속 증가하고, $f(1)=2$이므로 치역이 $\\{y\\mid y\\ge 2\\}=Y$이다. 따라서 일대일대응이다.\n④ $f(1)=3$, $f(3)=3$이므로 일대일함수가 아니다.\n⑤ $f(2)=1\\notin Y$이므로 $X$에서 $Y$로의 함수가 아니다.\n따라서 일대일대응인 것은 ③이다.",
    "questionPlan": {
      "reason": "제한된 정의역과 공역 사이에서 치역 일치와 단사성을 함께 판별하는 순수 함수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "치역 비교, 반례 대입, 완전제곱식 변형으로 일대일대응을 가려내는 순수 대수 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실수 전체의 일대일함수 고르기에서 제한된 정의역·공역의 일대일대응 판별로 조건을 강화했다.",
    "primaryMethod": "함수 정의 여부, 일대일 여부, 치역과 공역 $Y$의 일치 여부를 차례로 확인한다.",
    "decisiveStep": "③을 $(x-1)^2+2$로 변형해 $x\\ge 1$에서 순증가이며 치역이 $Y$와 같음을 확인한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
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
    "category": "명제",
    "tags": [
      "명제의 대우",
      "삼단논법"
    ],
    "content": "세 조건 $p$, $q$, $r$에 대하여 두 명제 $p\\Rightarrow \\sim q$와 $\\sim r\\Rightarrow q$가 모두 참일 때, 다음 중 항상 참인 명제는? [4.0점]",
    "choices": [
      "$q\\Rightarrow p$",
      "$r\\Rightarrow p$",
      "$\\sim p\\Rightarrow \\sim r$",
      "$\\sim r\\Rightarrow \\sim p$",
      "$\\sim q\\Rightarrow \\sim r$"
    ],
    "answer": "④",
    "solution": "명제 $\\sim r\\Rightarrow q$가 참이므로 그 대우인 $\\sim q\\Rightarrow r$도 참이다.\n따라서 $p\\Rightarrow \\sim q$이고 $\\sim q\\Rightarrow r$이므로 삼단논법에 의해 명제 $p\\Rightarrow r$가 참이다.\n그러므로 $p\\Rightarrow r$의 대우인 $\\sim r\\Rightarrow \\sim p$도 항상 참이다.",
    "questionPlan": {
      "reason": "두 조건명제의 대우와 삼단논법을 결합해 항상 참인 명제를 도출하는 순수 논리 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "대우 변환과 연쇄 추론으로 최종 참인 명제를 유도하는 순수 논리 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단일 명제의 대우 찾기에서 두 명제를 대우로 연결하는 삼단논법 추론으로 발전시켰다.",
    "primaryMethod": "$\\sim r\\Rightarrow q$의 대우 $\\sim q\\Rightarrow r$를 구한다.",
    "decisiveStep": "$p\\Rightarrow \\sim q\\Rightarrow r$에서 $p\\Rightarrow r$와 그 대우 $\\sim r\\Rightarrow \\sim p$를 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-094",
    "problemTypeKey": "PT_CONTRAPOSITIVE_PROOF",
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
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-INEQUALITY_APPLICATION",
    "conceptClusterKey": "H15-SA-08-INEQUALITY_APPLICATION",
    "category": "부등식",
    "tags": [
      "산술평균과 기하평균",
      "미지수 역산"
    ],
    "content": "두 양수 $a$, $b$에 대하여 $(3a+kb)\\left(\\dfrac{3}{a}+\\dfrac{4}{b}\\right)$의 최솟값이 $49$가 되도록 하는 양수 $k$의 값은? [4.0점]",
    "choices": [
      "$1$",
      "$2$",
      "$\\dfrac{9}{4}$",
      "$3$",
      "$4$"
    ],
    "answer": "⑤",
    "solution": "주어진 식을 전개하면\n$$(3a+kb)\\left(\\dfrac{3}{a}+\\dfrac{4}{b}\\right)=9+4k+\\dfrac{12a}{b}+\\dfrac{3kb}{a}$$\n이다. $a>0$, $b>0$, $k>0$이므로 산술평균과 기하평균의 관계에 의하여\n$$\\dfrac{12a}{b}+\\dfrac{3kb}{a}\\ge 2\\sqrt{\\dfrac{12a}{b}\\cdot\\dfrac{3kb}{a}}=2\\sqrt{36k}=12\\sqrt{k}$$\n(단, 등호는 $\\dfrac{12a}{b}=\\dfrac{3kb}{a}$일 때 성립)\n따라서 주어진 식의 최솟값은 $9+4k+12\\sqrt{k}=(2\\sqrt{k}+3)^2$이다.\n최솟값이 $49$이므로 $(2\\sqrt{k}+3)^2=49$이고, $2\\sqrt{k}+3>0$이므로\n$$2\\sqrt{k}+3=7 \\implies \\sqrt{k}=2 \\implies k=4$$",
    "questionPlan": {
      "reason": "두 양수 곱셈식의 최솟값이 주어졌을 때 산술·기하 평균을 역적용해 계수 k를 구하는 순수 부등식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "식 전개와 산술·기하 부등식으로 최솟값을 완전제곱식으로 정리해 푸는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 최솟값 구하기에서 최솟값 $49$를 조건으로 주고 양수 계수 $k$를 역산하도록 전환했다.",
    "primaryMethod": "식을 전개해 $\\dfrac{12a}{b}+\\dfrac{3kb}{a}$에 산술평균·기하평균의 관계를 적용한다.",
    "decisiveStep": "최솟값 $(2\\sqrt{k}+3)^2=49$에서 $\\sqrt{k}=2$, $k=4$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-051",
    "problemTypeKey": "PT_ABSOLUTE_INEQUALITY_EXTREMUM",
    "templateKey": null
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
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-TRANSLATION",
    "conceptClusterKey": "H15-SA-12-TRANSLATION",
    "category": "도형의 이동",
    "tags": [
      "직선의 평행이동",
      "직선의 수직 조건"
    ],
    "content": "직선 $y=mx+3$을 $x$축의 방향으로 $2$만큼, $y$축의 방향으로 $-1$만큼 평행이동한 직선이 직선 $2x-4y+5=0$과 수직일 때, 이 평행이동한 직선의 $y$절편은? [4.2점]",
    "choices": [
      "$6$",
      "$4$",
      "$2$",
      "$-2$",
      "$-6$"
    ],
    "answer": "①",
    "solution": "직선 $y=mx+3$을 $x$축의 방향으로 $2$만큼, $y$축의 방향으로 $-1$만큼 평행이동한 직선의 방정식은\n$$y+1=m(x-2)+3 \\implies y=mx-2m+2$$\n이다. 직선 $2x-4y+5=0$, 즉 $y=\\dfrac{1}{2}x+\\dfrac{5}{4}$의 기울기가 $\\dfrac{1}{2}$이고 두 직선이 서로 수직이므로\n$$m\\cdot\\dfrac{1}{2}=-1 \\implies m=-2$$\n따라서 평행이동한 직선은 $y=-2x+6$이므로 $y$절편은 $6$이다.",
    "questionPlan": {
      "reason": "직선을 평행이동한 뒤 다른 직선과의 수직 조건을 이용해 기울기와 y절편을 구하는 순수 도형 방정식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "평행이동 방정식 작성 후 기울기 곱=-1 조건으로 m과 y절편을 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동한 직선이 한 점을 지나는 조건에서 다른 직선과의 수직 조건 및 $y$절편 구하기로 발전시켰다.",
    "primaryMethod": "평행이동한 직선 $y=mx-2m+2$를 구하고 직선 $2x-4y+5=0$과 수직 조건을 세운다.",
    "decisiveStep": "$m=-2$를 대입해 직선 $y=-2x+6$의 $y$절편 $6$을 구한다.",
    "crossConceptKeys": [
      "CC_LINE_PERP"
    ],
    "conditionKeys": [
      "COND_PERPENDICULAR"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-074",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.2,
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
    "category": "명제",
    "tags": [
      "진리집합",
      "반례"
    ],
    "content": "전체집합 $U$에 대하여 두 조건 $p$, $q$의 진리집합을 각각 $P$, $Q$라 하자. 명제 ‘$\\sim p$이면 $q$이다’가 거짓임을 보이는 모든 반례의 집합을 항상 바르게 나타낸 것은? [4.2점]",
    "choices": [
      "$P\\cap Q$",
      "$P-Q$",
      "$Q-P$",
      "$P^C\\cup Q^C$",
      "$(P\\cup Q)^C$"
    ],
    "answer": "⑤",
    "solution": "명제 ‘$\\sim p\\Rightarrow q$’가 거짓임을 보이는 반례는 가정 $\\sim p$는 참이고 결론 $q$는 거짓이 되게 하는 원소이다.\n조건 $\\sim p$의 진리집합은 $P^C$이고, 조건 $q$가 거짓인 원소의 집합은 $Q^C$이므로 구하는 집합은\n$$P^C\\cap Q^C=(P\\cup Q)^C$$",
    "questionPlan": {
      "reason": "조건명제가 거짓임을 보이는 반례의 진리집합을 드모르간 법칙으로 표현하는 순수 명제 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "가정 참·결론 거짓의 교집합을 여집합과 드모르간 법칙으로 정리하는 순수 집합 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "참인 명제의 진리집합 포함관계 고르기에서 거짓인 명제의 반례 집합 표현으로 목표를 전환했다.",
    "primaryMethod": "명제 $\\sim p\\Rightarrow q$의 반례가 $P^C$에 속하고 $Q$에는 속하지 않음을 파악한다.",
    "decisiveStep": "$P^C\\cap Q^C=(P\\cup Q)^C$로 변형한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-092",
    "problemTypeKey": "PT_TRUTH_SET_RELATION",
    "templateKey": "TPL_FINITE_TRUTHSET_ENUMERATION"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.2,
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
    "category": "집합",
    "tags": [
      "집합의 연산법칙",
      "서로소"
    ],
    "content": "전체집합 $U$의 공집합이 아닌 두 부분집합 $A$, $B$에 대하여 $(A\\cup B)\\cap(A^C\\cup B^C)=A\\cup B$가 성립할 때, 다음 중 항상 옳은 것은? (단, $\\subset$은 두 집합이 같은 경우도 포함한다.) [4.2점]",
    "choices": [
      "$A=B$",
      "$A\\subset B$",
      "$A\\subset B^C$",
      "$A\\cup B=U$",
      "$B^C\\subset A$"
    ],
    "answer": "③",
    "solution": "드모르간 법칙에 의하여 $A^C\\cup B^C=(A\\cap B)^C$이므로 좌변은\n$$(A\\cup B)\\cap(A\\cap B)^C=(A\\cup B)-(A\\cap B)$$\n이다. 이것이 $A\\cup B$와 같으려면 $A\\cap B=\\varnothing$이어야 한다.\n두 집합 $A$, $B$가 서로소이므로 $A\\subset B^C$가 항상 옳다.",
    "questionPlan": {
      "reason": "대칭차집합 연산식을 드모르간 법칙으로 정리해 두 집합의 서로소 관계를 도출하는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "좌변을 차집합으로 바꾼 뒤 A∩B=∅에서 포함관계 A⊂B^C를 유도하는 순수 논리 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 흡수법칙 포함관계 대신 대칭차집합과 합집합의 등식에서 서로소($A\\subset B^C$)를 이끌어내게 했다.",
    "primaryMethod": "드모르간 법칙으로 좌변을 $(A\\cup B)-(A\\cap B)$로 정리한다.",
    "decisiveStep": "$A\\cap B=\\varnothing$이므로 $A\\subset B^C$임을 판별한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-084",
    "problemTypeKey": "PT_SET_INCLUSION",
    "templateKey": "TPL_INCLUSION_DIRECT"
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
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-COMPOSITE_FUNCTION",
    "conceptClusterKey": "H15-SB-03-COMPOSITE_FUNCTION",
    "category": "함수",
    "tags": [
      "합성함수",
      "역함수"
    ],
    "content": "두 일차함수 $f(x)=4x-5$, $g(x)=2x+1$에 대하여 함수 $h$가 $(g\\circ h)(x)=f(x)$를 만족시킬 때, $h^{-1}(5)$의 값은? [4.2점]",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "⑤",
    "solution": "$(g\\circ h)(x)=g(h(x))=2h(x)+1$이고 이것이 $f(x)=4x-5$와 같으므로\n$$2h(x)+1=4x-5 \\implies 2h(x)=4x-6 \\implies h(x)=2x-3$$\n이다. $h^{-1}(5)=a$라 하면 $h(a)=5$이므로\n$$2a-3=5 \\implies 2a=8 \\implies a=4$$\n따라서 $h^{-1}(5)=4$이다.",
    "questionPlan": {
      "reason": "합성함수 등식에서 미지 일차함수를 결정한 뒤 그 역함수의 함숫값을 구하는 순수 함수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "g(h(x))=f(x)로 h(x)를 구한 뒤 역함수 정의 h(a)=5를 푸는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$(h\\circ g)(x)=f(x)$에서 $h(k)$를 구하던 구조에서 $(g\\circ h)(x)=f(x)$와 역함수 값 $h^{-1}(5)$ 구하기로 발전시켰다.",
    "primaryMethod": "$2h(x)+1=4x-5$에서 $h(x)=2x-3$을 구한다.",
    "decisiveStep": "$h(a)=5$를 풀어 $h^{-1}(5)=4$를 구한다.",
    "crossConceptKeys": [
      "CC_INV_FUNC"
    ],
    "conditionKeys": [],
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
    "category": "명제",
    "tags": [
      "충분조건과 필요조건",
      "진리집합"
    ],
    "content": "세 조건 $p$, $q$, $r$의 진리집합을 각각 $P$, $Q$, $R$이라 할 때, $P=\\{a, 6\\}$, $Q=\\{2, b-1, b+1\\}$, $R=\\{0, c, 2c, 3c\\}$이다. $p$는 $q$이기 위한 충분조건이고, $r$은 $q$이기 위한 필요조건일 때, $abc$의 값은? (단, $a, b, c$는 서로 다른 실수이고 $n(P)=2$이다.) [4.4점]",
    "choices": [
      "$40$",
      "$30$",
      "$24$",
      "$20$",
      "$12$"
    ],
    "answer": "①",
    "solution": "$p$는 $q$이기 위한 충분조건이고 $r$은 $q$이기 위한 필요조건이므로\n$$P\\subset Q\\subset R$$\n이 성립한다. $6\\in P\\subset Q$이므로 $b-1=6$ 또는 $b+1=6$이다.\n(1) $b-1=6$, 즉 $b=7$일 때: $Q=\\{2, 6, 8\\}$이다. $Q\\subset R=\\{0, c, 2c, 3c\\}$이려면 $0$이 아닌 세 원소 $2, 6, 8$이 $\\{c, 2c, 3c\\}$와 같아야 하는데, $2:6:8=1:3:4\\ne 1:2:3$이므로 성립하지 않는다.\n(2) $b+1=6$, 즉 $b=5$일 때: $Q=\\{2, 4, 6\\}$이다. $Q\\subset R$에서 $\\{2, 4, 6\\}=\\{c, 2c, 3c\\}$이므로 $c=2$이다.\n이제 $P=\\{a, 6\\}\\subset Q=\\{2, 4, 6\\}$이고 $n(P)=2$이므로 $a=2$ 또는 $a=4$이다.\n이때 $a, b, c$가 서로 다른 실수이고 $c=2$이므로 $a=4$이다.\n따라서 $a=4, b=5, c=2$이므로 $abc=4\\times 5\\times 2=40$이다.",
    "questionPlan": {
      "reason": "충분·필요조건을 진리집합 포함관계 P⊂Q⊂R로 바꾸어 경우를 나누어 세 미지수의 곱을 구하는 순수 명제 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "원소의 비와 서로 다른 실수 조건으로 b=7 경우를 배제하고 유일해를 결정하는 순수 논리 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "덧셈 목표 $a+b+c$에서 원소의 비로 경우를 가르는 $b\\pm 1$ 구조와 곱 $abc$ 구하기로 발전시켰다.",
    "primaryMethod": "$P\\subset Q\\subset R$를 세우고 $6\\in Q$에서 $b=7$과 $b=5$로 경우를 나눈다.",
    "decisiveStep": "$2:6:8\\ne 1:2:3$으로 $b=7$을 제외하고 $b=5, c=2, a=4$를 유일하게 결정한다.",
    "crossConceptKeys": [
      "CC_SET_INCLUSION"
    ],
    "conditionKeys": [
      "COND_DISTINCT_REALS"
    ],
    "integrationPattern": "CASE_BRANCH",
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
    "points": 4.4,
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
    "category": "집합",
    "tags": [
      "유한집합의 원소 개수",
      "최댓값과 최솟값"
    ],
    "content": "어느 학교 학생 $200$명을 대상으로 체험활동 $A$와 $B$의 신청 여부를 조사하였다. $A$를 신청한 학생은 $125$명, $B$를 신청한 학생은 $95$명일 때, 두 활동 $A$, $B$를 모두 신청한 학생 수의 최댓값을 $M$, 최솟값을 $m$이라 하자. $M+m$의 값은? [4.4점]",
    "choices": [
      "$95$",
      "$105$",
      "$110$",
      "$115$",
      "$125$"
    ],
    "answer": "④",
    "solution": "전체 학생의 집합을 $U$, 두 활동 $A$, $B$를 신청한 학생의 집합을 각각 $A$, $B$라 하면\n$$n(U)=200, \\quad n(A)=125, \\quad n(B)=95$$\n이다. 이때\n$$n(A\\cap B)=n(A)+n(B)-n(A\\cup B)=125+95-n(A\\cup B)=220-n(A\\cup B)$$\n이고, $n(A)\\le n(A\\cup B)\\le n(U)$에서 $125\\le n(A\\cup B)\\le 200$이다.\n따라서 $n(A\\cap B)$는 $n(A\\cup B)=125$일 때 최댓값 $M=220-125=95$를 갖고,\n$n(A\\cup B)=200$일 때 최솟값 $m=220-200=20$을 갖는다.\n그러므로 $M+m=95+20=115$이다.",
    "questionPlan": {
      "reason": "두 집합의 원소 개수와 전체집합 크기에서 교집합 원소 개수의 최댓값과 최솟값의 합을 구하는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "n(A∪B)의 양 끝 범위 [125, 200]으로부터 M과 m을 도출하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "차집합 최댓값만 묻던 구조에서 합집합 범위 부등식을 이용한 교집합 최댓값·최솟값 동시 판정으로 전환했다.",
    "primaryMethod": "$n(A\\cap B)=220-n(A\\cup B)$로 정리하고 $125\\le n(A\\cup B)\\le 200$ 범위를 적용한다.",
    "decisiveStep": "$M=95$, $m=20$을 구해 $M+m=115$를 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_BOUNDED_COUNT"
    ],
    "integrationPattern": "SEQUENTIAL",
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
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-COMPOSITE_TRANSFORMATION",
    "conceptClusterKey": "H15-SA-12-COMPOSITE_TRANSFORMATION",
    "category": "도형의 이동",
    "tags": [
      "도형의 대칭이동",
      "무게중심"
    ],
    "content": "좌표평면에서 방정식 $f(x, y)=0$이 나타내는 도형이 세 점 $A(1, 2)$, $B(4, 2)$, $C(4, 6)$을 꼭짓점으로 하는 직각삼각형일 때, 방정식 $f(y+2, -x+1)=0$이 나타내는 도형의 무게중심의 좌표는? [4.4점]",
    "choices": [
      "$\\left(-\\dfrac{7}{3},\\ -1\\right)$",
      "$\\left(-\\dfrac{7}{3},\\ 1\\right)$",
      "$\\left(-1,\\ \\dfrac{7}{3}\\right)$",
      "$\\left(1,\\ -\\dfrac{7}{3}\\right)$",
      "$\\left(\\dfrac{7}{3},\\ 1\\right)$"
    ],
    "answer": "②",
    "solution": "방정식 $f(x, y)=0$이 나타내는 도형 위의 점 $(x, y)$가 방정식 $f(y'+2, -x'+1)=0$이 나타내는 도형 위의 점 $(x', y')$으로 옮겨진다고 하면\n$$y'+2=x, \\quad -x'+1=y \\implies x'=1-y, \\quad y'=x-2$$\n이다. 세 꼭짓점 $A(1, 2)$, $B(4, 2)$, $C(4, 6)$을 각각 변환하면\n$$A'(1-2,\\ 1-2)=(-1, -1)$$\n$$B'(1-2,\\ 4-2)=(-1, 2)$$\n$$C'(1-6,\\ 4-2)=(-5, 2)$$\n따라서 변환된 삼각형 $A'B'C'$의 무게중심의 좌표는\n$$\\left(\\dfrac{-1+(-1)+(-5)}{3},\\ \\dfrac{-1+2+2}{3}\\right)=\\left(-\\dfrac{7}{3},\\ 1\\right)$$",
    "questionPlan": {
      "reason": "직각삼각형 도형에 대칭이동과 평행이동의 합성을 적용해 변환된 삼각형의 무게중심을 구하는 순수 좌표 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "방정식 대입 관계 x'=1-y, y'=x-2로 세 꼭짓점을 옮긴 뒤 무게중심 공식을 쓰는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 꼭짓점 나열에서 변환된 도형의 무게중심을 구하는 목표 전환형 문항으로 발전시켰다.",
    "primaryMethod": "$y'+2=x$, $-x'+1=y$에서 점의 이동 규칙 $(x, y)\\mapsto (1-y, x-2)$를 구한다.",
    "decisiveStep": "세 꼭짓점을 옮겨 $(-1,-1), (-1,2), (-5,2)$의 무게중심 $\\left(-\\dfrac{7}{3}, 1\\right)$을 구한다.",
    "crossConceptKeys": [
      "CC_CENTROID"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-078",
    "problemTypeKey": "PT_MOVE_COMPOSITE",
    "templateKey": null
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
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-TRIANGLE_CENTROID_AREA",
    "conceptClusterKey": "H15-SA-09-TRIANGLE_CENTROID_AREA",
    "category": "부등식",
    "tags": [
      "산술평균과 기하평균",
      "사각형의 넓이"
    ],
    "content": "두 대각선 $AC$, $BD$가 점 $O$에서 만나는 볼록사각형 $ABCD$에서 $\\triangle OAB$의 넓이가 $S_1$, $\\triangle OCD$의 넓이가 $S_2$이고, $\\triangle OBC$와 $\\triangle ODA$의 넓이의 합이 $12$일 때, $S_1 S_2$의 최댓값은? [4.6점]",
    "choices": [
      "$36$",
      "$24$",
      "$18$",
      "$12$",
      "$6$"
    ],
    "answer": "①",
    "solution": "볼록사각형 $ABCD$의 두 대각선이 점 $O$에서 만나므로, 높이가 같은 삼각형들의 밑변의 길이 비에 의하여\n$$S_1 : S_{\\triangle OBC} = \\overline{OA} : \\overline{OC} = S_{\\triangle ODA} : S_2$$\n즉, $S_1 S_2 = S_{\\triangle OBC}\\cdot S_{\\triangle ODA}$가 성립한다.\n$x=S_{\\triangle OBC}>0$, $y=S_{\\triangle ODA}>0$이라 하면 $x+y=12$이므로 산술평균과 기하평균의 관계에 의하여\n$$\\dfrac{x+y}{2}\\ge \\sqrt{xy} \\implies xy\\le \\left(\\dfrac{12}{2}\\right)^2=36$$\n(단, 등호는 $x=y=6$일 때 성립)\n따라서 $S_1 S_2=xy$의 최댓값은 $36$이다.",
    "questionPlan": {
      "reason": "대각선으로 나뉜 네 삼각형 넓이 관계와 합 조건을 결합해 마주 보는 넓이 곱의 최댓값을 구하는 순수 기하·부등식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "넓이 비 등식 S1*S2=x*y를 세운 뒤 합이 일정할 때 곱의 최댓값에 산술·기하 부등식을 적용하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "넓이 합 최솟값 구하기에서 역방향으로 합이 $12$일 때 넓이 곱 $S_1 S_2$의 최댓값을 묻도록 전환했다.",
    "primaryMethod": "$S_1 S_2 = S_{\\triangle OBC}\\cdot S_{\\triangle ODA}$임을 넓이 비로 유도한다.",
    "decisiveStep": "$x+y=12$에서 산술·기하 평균으로 $xy\\le 36$을 구한다.",
    "crossConceptKeys": [
      "CC_TRIANGLE_RATIO"
    ],
    "conditionKeys": [
      "COND_POSITIVE_AREA"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-058",
    "problemTypeKey": "PT_COORD_CENTROID",
    "templateKey": "TPL_CENTROID_APPLICATION"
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
    "variationType": "ADVANCED",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-01",
    "subUnitKey": "H15-SB-01-SET_BASIC",
    "conceptClusterKey": "H15-SB-01-SET_BASIC",
    "category": "집합",
    "tags": [
      "집합의 연산",
      "약수와 배수"
    ],
    "content": "$1$보다 큰 자연수 $k$에 대하여 전체집합 $U=\\{x\\mid x\\text{는 }k\\text{ 이하의 자연수}\\}$의 두 부분집합 $A=\\{x\\mid x\\text{는 }k\\text{ 이하의 짝수}\\}$, $B=\\{x\\mid x\\text{는 }k\\text{의 약수}\\}$가 $n(A)\\times n((A\\cup B)^C)=24$를 만족시킬 때, 집합 $(A\\cup B)^C$의 모든 원소의 합은? [4.6점]",
    "choices": [
      "$28$",
      "$32$",
      "$35$",
      "$36$",
      "$40$"
    ],
    "answer": "②",
    "solution": "$n(A)$는 $k$ 이하의 짝수의 개수이므로 $n(A)=m$이라 하면 $k=2m$ 또는 $k=2m+1$이다.\n한편 $(A\\cup B)^C=A^C\\cap B^C$는 $k$ 이하의 홀수 중 $k$의 약수가 아닌 수들의 집합이다.\n$n(A)\\times n((A\\cup B)^C)=24$에서 $m$은 $24$의 양의 약수이므로 $m\\in\\{1, 2, 3, 4, 6, 8, 12, 24\\}$이고 각 경우에 $n((A\\cup B)^C)=\\dfrac{24}{m}$이어야 한다.\n① $m\\le 4$ ($k\\le 9$): $k$ 이하의 홀수가 최대 $5$개뿐이고 $1$은 항상 $k$의 약수이므로 $n((A\\cup B)^C)\\le 4$이다. 그런데 $\\dfrac{24}{m}\\ge 6$이므로 불가능하다.\n② $m=6$ ($k=12$ 또는 $13$): $n((A\\cup B)^C)=4$이어야 한다.\n- $k=12$일 때: 홀수는 $1, 3, 5, 7, 9, 11$ ($6$개), $12$의 홀수 약수는 $1, 3$ ($2$개)이므로 $(A\\cup B)^C=\\{5, 7, 9, 11\\}$ ($4$개)로 성립한다.\n- $k=13$일 때: 홀수는 $1, 3, 5, 7, 9, 11, 13$ ($7$개), $13$의 홀수 약수는 $1, 13$ ($2$개)이므로 $n((A\\cup B)^C)=5\\ne 4$이다.\n③ $m\\ge 8$ ($k\\ge 16$): $m=8,12,24$ 중 하나이다. 네 홀수 $m+1,m+3,m+5,m+7$은 모두 $\\dfrac{k}{2}$보다 크고 $k$보다 작으므로 $k$의 약수가 아니다. 따라서 $n((A\\cup B)^C)\\ge 4$인데, $\\dfrac{24}{m}\\le 3$이므로 불가능하다.\n따라서 유일한 해는 $k=12$이고 $(A\\cup B)^C=\\{5, 7, 9, 11\\}$이므로 모든 원소의 합은\n$$5+7+9+11=32$$",
    "questionPlan": {
      "reason": "짝수 집합과 약수 집합의 합집합의 여집합 크기를 약수 분해로 경우를 걸러 유일한 k를 찾는 순수 정수·집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "24의 약수로 m을 제한한 뒤 홀수 개수와 약수 개수 상하한으로 k=12를 유일 결정하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "홀수 집합 조건을 짝수 집합으로 바꾸어 여집합이 비약수 홀수가 되게 재설계하고 곱을 $24$로 변경했다.",
    "primaryMethod": "$n(A)=m$이 $24$의 약수임을 이용해 $m\\le 4$와 $m\\ge 8$을 부등식으로 배제한다.",
    "decisiveStep": "$m=6$에서 $k=12$만 유일하게 성립함을 확인하고 $5+7+9+11=32$를 구한다.",
    "crossConceptKeys": [
      "CC_DIVISOR_COUNT"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-083",
    "problemTypeKey": "PT_SUBSET_COUNT",
    "templateKey": "TPL_SUBSET_COUNT_POWERSET_BASIC"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4.0,
    "questionType": "단답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-01",
    "subUnitKey": "H15-SB-01-SET_OPERATION",
    "conceptClusterKey": "H15-SB-01-SET_OPERATION",
    "category": "집합",
    "tags": [
      "드모르간 법칙",
      "차집합"
    ],
    "content": "단답형 1. 전체집합 $U=\\{x\\mid x\\text{는 }10\\text{ 이하의 자연수}\\}$의 두 부분집합 $A$, $B$가 $A^C\\cap B^C=\\{3, 8\\}$, $A-B=\\{1, 4, 7\\}$, $A\\cup B^C=\\{1, 2, 3, 4, 7, 8, 9\\}$를 만족시킬 때, 집합 $B$를 구하시오. [4점]",
    "choices": [],
    "answer": "$\\{2, 5, 6, 9, 10\\}$",
    "solution": "전체집합 $U=\\{1, 2, 3, 4, 5, 6, 7, 8, 9, 10\\}$에 대하여\n드모르간 법칙으로 $A^C\\cap B^C=(A\\cup B)^C=\\{3, 8\\}$이므로\n$$A\\cup B=\\{1, 2, 4, 5, 6, 7, 9, 10\\}$$\n이다. 또한 $(A\\cup B^C)^C=A^C\\cap B=B-A$이므로\n$$B-A=U-\\{1, 2, 3, 4, 7, 8, 9\\}=\\{5, 6, 10\\}$$\n이다. 따라서 $A\\cap B=(A\\cup B)-(A-B)-(B-A)=\\{2, 9\\}$이므로\n$$B=(A\\cap B)\\cup(B-A)=\\{2, 5, 6, 9, 10\\}$$",
    "questionPlan": {
      "reason": "드모르간 법칙으로 변환된 여집합 조건들을 정리해 부분집합 B를 구하는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "여집합과 차집합의 관계식으로 A∪B와 B-A를 먼저 구해 B를 복원하는 순수 집합 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직접 주어진 교집합·차집합 조건을 드모르간 법칙 형태($A^C\\cap B^C$, $A\\cup B^C$)로 바꾸고 구하는 대상도 $B$로 전환했다.",
    "primaryMethod": "$A^C\\cap B^C=(A\\cup B)^C$와 $(A\\cup B^C)^C=B-A$로 조건을 해석한다.",
    "decisiveStep": "$A\\cap B=\\{2, 9\\}$를 구해 $B=(A\\cap B)\\cup(B-A)=\\{2, 5, 6, 9, 10\\}$을 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-091",
    "problemTypeKey": "PT_SET_OPERATION_LAW",
    "templateKey": "TPL_OPERATION_LAW_JUDGMENT"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 6.0,
    "questionType": "단답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-INEQUALITY_APPLICATION",
    "conceptClusterKey": "H15-SA-08-INEQUALITY_APPLICATION",
    "category": "부등식",
    "tags": [
      "코시-슈바르츠 부등식",
      "최댓값"
    ],
    "content": "단답형 2. 두 양수 $x$, $y$가 $2x+3y=35$를 만족시킬 때, $\\sqrt{2x+7}+\\sqrt{3y+8}$의 최댓값을 구하시오. [6점]",
    "choices": [],
    "answer": "$10$",
    "solution": "$u=\\sqrt{2x+7}>0$, $v=\\sqrt{3y+8}>0$이라 하면\n$$u^2+v^2=(2x+7)+(3y+8)=2x+3y+15=35+15=50$$\n이다. 코시-슈바르츠 부등식에 의하여\n$$(1^2+1^2)(u^2+v^2)\\ge (u+v)^2$$\n이므로 $(u+v)^2\\le 2\\times 50=100$이다.\n$u+v>0$이므로 $u+v\\le 10$이며, 등호는 $u=v$, 즉 $2x+7=3y+8=25$일 때($x=9>0$, $y=\\dfrac{17}{3}>0$) 성립한다.\n따라서 구하는 최댓값은 $10$이다.",
    "questionPlan": {
      "reason": "일차식 조건과 두 제곱근의 합에 코시-슈바르츠 부등식을 적용해 최댓값을 구하는 순수 부등식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "두 제곱근을 u, v로 치환해 u^2+v^2=50을 만들고 코시-슈바르츠 부등식과 등호 성립 양수 조건을 확인하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "뺄셈 형태 제곱근 합에서 계수가 비대칭인 덧셈 형태($2x+3y=35$)로 구조를 바꾸어 코시-슈바르츠 치환을 적용했다.",
    "primaryMethod": "$u=\\sqrt{2x+7}, v=\\sqrt{3y+8}$로 두어 $u^2+v^2=50$을 얻는다.",
    "decisiveStep": "$(1^2+1^2)(u^2+v^2)\\ge (u+v)^2$에서 최댓값 $10$과 양수 등호 성립 조건을 확인한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE_VARS"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-051",
    "problemTypeKey": "PT_ABSOLUTE_INEQUALITY_EXTREMUM",
    "templateKey": null
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 10.0,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-COORDINATE_METRIC",
    "conceptClusterKey": "H15-SA-09-COORDINATE_METRIC",
    "category": "도형의 이동",
    "tags": [
      "대칭이동",
      "최단 거리"
    ],
    "content": "서·논술형 1. 좌표평면 위에 세 점 $A(6, 13)$, $B(18, 4)$, $C(2, 6)$이 있다. 선분 $AB$ 위를 움직이는 점 $P$, $x$축 위를 움직이는 점 $Q$, $y$축 위를 움직이는 점 $R$에 대하여 $\\overline{PQ}+\\overline{QR}+\\overline{RC}$의 최솟값을 풀이과정과 함께 상세하게 서술하시오. (단, 두 점 $Q$, $R$은 서로 다른 점이다.) [10점]",
    "choices": [],
    "answer": "$20$",
    "solution": "점 $C(2, 6)$을 $y$축에 대하여 대칭이동한 점을 $C'(-2, 6)$, 점 $C'(-2, 6)$을 $x$축에 대하여 대칭이동한 점을 $C''(-2, -6)$이라 하자.\n점 $R$은 $y$축 위의 점이므로 $\\overline{RC}=\\overline{RC'}$이고, 점 $Q$는 $x$축 위의 점이므로 $\\overline{QC'}=\\overline{QC''}$이다.\n따라서\n$$\\overline{PQ}+\\overline{QR}+\\overline{RC}=\\overline{PQ}+\\overline{QR}+\\overline{RC'}\\ge \\overline{PQ}+\\overline{QC'}=\\overline{PQ}+\\overline{QC''}\\ge \\overline{PC''}$$\n이다. 두 점 $A(6, 13)$, $B(18, 4)$를 지나는 직선의 방정식은 기울기가 $\\dfrac{4-13}{18-6}=-\\dfrac{3}{4}$이므로\n$$y-13=-\\dfrac{3}{4}(x-6) \\implies 3x+4y-70=0$$\n이다. 점 $C''(-2, -6)$에서 직선 $AB$에 내린 수선의 발을 $H$라 하면, 수선 $HC''$의 방정식은 기울기가 $\\dfrac{4}{3}$이므로\n$$y+6=\\dfrac{4}{3}(x+2) \\implies 4x-3y-10=0$$\n두 직선 $3x+4y-70=0$과 $4x-3y-10=0$을 연립하면 교점 $H(10, 10)$을 얻는다.\n$6<10<18$이므로 점 $H(10, 10)$은 선분 $AB$ 위에 놓인다.\n또한 직선 $HC''$의 $x$절편 $Q\\left(\\dfrac{5}{2}, 0\\right)$과 점 $C'(-2, 6)$을 잇는 선분 $QC'$은 $y$축과 점 $R\\left(0, \\dfrac{8}{3}\\right)$에서 만나므로 두 점 $Q, R$은 서로 다른 점으로 존재한다.\n따라서 최솟값은 점 $C''(-2, -6)$과 직선 $3x+4y-70=0$ 사이의 거리와 같으므로\n$$\\dfrac{|3(-2)+4(-6)-70|}{\\sqrt{3^2+4^2}}=\\dfrac{|-100|}{5}=20$$",
    "questionPlan": {
      "reason": "두 좌표축을 차례로 거치는 꺾인 선분 길이 합을 이중 대칭이동과 점-직선 거리로 구하는 순수 좌표기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "y축·x축 대칭이동 후 수선의 발 H(10,10)가 선분 AB 내부에 있음을 확인해 거리 20을 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "경유 순서($y$축→$x$축)를 $x$축→$y$축으로 반전하고 수선의 발 $H(10,10)$의 선분 내 존재와 $Q\\ne R$까지 엄밀히 검증하게 했다.",
    "primaryMethod": "$C(2,6)$을 $y$축, $x$축으로 차례로 대칭이동한 $C'(-2,6), C''(-2,-6)$을 잡고 선분 $AB$의 방정식 $3x+4y-70=0$을 구한다.",
    "decisiveStep": "수선의 발 $H(10,10)$이 선분 $AB$ 위에 있고 $Q, R$이 서로 다름을 보인 뒤 점과 직선 사이의 거리 $20$을 계산한다.",
    "crossConceptKeys": [
      "CC_POINT_LINE_DIST"
    ],
    "conditionKeys": [
      "COND_DISTINCT_POINTS"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-054",
    "problemTypeKey": "PT_COORD_DISTANCE",
    "templateKey": "TPL_COORD_DISTANCE_DIRECT"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 10.0,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-FUNCTION_RELATION",
    "conceptClusterKey": "H15-SB-03-FUNCTION_RELATION",
    "category": "함수",
    "tags": [
      "재귀함수",
      "주기성"
    ],
    "content": "서·논술형 2. 자연수 전체의 집합에서 정의된 함수<br>$$f(n)=\\begin{cases}n-4 & (n\\ge 100)\\\\ f(f(n+9)) & (n<100)\\end{cases}$$<br>에 대하여 $f(60)+f(61)+f(62)+\\cdots+f(98)+f(99)$의 값을 풀이과정과 함께 상세하게 서술하시오. [10점]",
    "choices": [],
    "answer": "$3920$",
    "solution": "먼저 $n=95, 96, 97, 98, 99$일 때의 함숫값을 구하면\n$$f(95)=f(f(104))=f(100)=96$$\n$$f(96)=f(f(105))=f(101)=97$$\n$$f(97)=f(f(106))=f(102)=98$$\n$$f(98)=f(f(107))=f(103)=99$$\n$$f(99)=f(f(108))=f(104)=100$$\n이어서 $n=90, 91, 92, 93, 94$일 때\n$$f(90)=f(f(99))=f(100)=96$$\n$$f(91)=f(f(100))=f(96)=97$$\n$$f(92)=f(f(101))=f(97)=98$$\n$$f(93)=f(f(102))=f(98)=99$$\n$$f(94)=f(f(103))=f(99)=100$$\n같은 방법으로 $5$개씩 묶인 구간마다 $f(n)$의 값이 $96, 97, 98, 99, 100$으로 주기 $5$를 가지며 반복된다.\n따라서 $60$부터 $99$까지의 $40$개 자연수는 연속된 $5$개 자연수 묶음이 $8$개이고, 각 묶음의 합은\n$$96+97+98+99+100=490$$\n이므로 구하는 총합은\n$$490\\times 8=3920$$",
    "questionPlan": {
      "reason": "조건부 재귀함수의 주기를 도출해 연속된 40개 자연수의 함숫값 합을 구하는 순수 함수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "95~99와 90~94의 함숫값 계산으로 주기 5의 반복 [96,97,98,99,100]을 확인해 합을 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주기 $3$·$4$ 구조에서 주기 $5$($n-4, n+9$)와 합산 범위 $60\\sim 99$로 변형해 주기 귀납 구조를 새로 구성했다.",
    "primaryMethod": "$n=95\\sim 99$와 $90\\sim 94$의 함숫값을 직접 계산해 주기 $5$의 반복을 파악한다.",
    "decisiveStep": "$40$개 항이 합 $490$인 $8$개 묶음으로 나뉨을 이용해 $3920$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-100",
    "problemTypeKey": "PT_FUNCTION_DEFINITION_JUDGMENT",
    "templateKey": "TPL_FUNCTION_JUDGMENT_MAPPING"
  }
];
