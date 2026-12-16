window.examTitle = "23_강남여고_2학기_중간_고1_유사2";
window.examDisplayTitle = "2023 강남여고 2학기 중간고사 고1 수학 유사2";
window.examMeta = {
  "stem": "23_강남여고_2학기_중간_고1_유사2",
  "sourceArchiveFile": "original/high/h1/2mid/23_강남여고_2학기_중간_고1_기출.js",
  "examFolder": "2mid",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 24,
  "totalScore": 100.0,
  "ans_seq": [
    4,
    2,
    4,
    1,
    5,
    1,
    5,
    2,
    5,
    1,
    3,
    3,
    2,
    3,
    2,
    4,
    1,
    5,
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
    "points": 2.9,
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
      "원소와 부분집합",
      "기호 판별"
    ],
    "content": "집합 $A=\\{\\varnothing, 2, \\{4\\}\\}$에 대하여 다음 중 옳지 않은 것은? [2.9점]",
    "choices": [
      "$\\varnothing\\in A$",
      "$\\varnothing\\subset A$",
      "$\\{2\\}\\subset A$",
      "$\\{4\\}\\subset A$",
      "$\\{\\varnothing, 2\\}\\subset A$"
    ],
    "answer": "④",
    "solution": "집합 $A$의 원소는 $\\varnothing$, $2$, $\\{4\\}$의 $3$개이다.\n① $\\varnothing$은 $A$의 원소이므로 $\\varnothing\\in A$는 옳다.\n② 공집합은 모든 집합의 부분집합이므로 $\\varnothing\\subset A$는 옳다.\n③ $2\\in A$이므로 $\\{2\\}\\subset A$는 옳다.\n④ $4\\notin A$이므로 $\\{4\\}\\not\\subset A$이다. ($\\{4\\}\\in A$이므로 $\\{\\{4\\}\\}\\subset A$이다.)\n⑤ $\\varnothing\\in A$이고 $2\\in A$이므로 $\\{\\varnothing, 2\\}\\subset A$는 옳다.\n따라서 옳지 않은 것은 ④이다.",
    "questionPlan": {
      "reason": "공집합과 집합을 원소로 갖는 집합에서 원소·부분집합 기호의 참·거짓을 판별하는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "집합 A의 원소를 나열해 각 기호의 성립 여부를 확인하는 순수 논리 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "옳은 것 고르기에서 옳지 않은 것 고르기로 전환하고 $\\varnothing$과 $\\{4\\}$ 원소를 추가했다.",
    "primaryMethod": "$A$의 원소가 $\\varnothing, 2, \\{4\\}$임을 확인해 원소 기호와 부분집합 기호를 구분한다.",
    "decisiveStep": "$4\\notin A$이므로 $\\{4\\}\\subset A$가 거짓임을 판별한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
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
    "points": 3.0,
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
      "집합의 원소 개수",
      "차집합"
    ],
    "content": "전체집합 $U$의 두 부분집합 $A$, $B$에 대하여 $n(U)=45$, $n(A)=20$, $n(B)=18$, $n((A\\cup B)^C)=13$일 때, $n(B-A)$의 값은? [3.0점]",
    "choices": [
      "$10$",
      "$12$",
      "$14$",
      "$16$",
      "$18$"
    ],
    "answer": "②",
    "solution": "$n((A\\cup B)^C)=13$이므로\n$$n(A\\cup B)=n(U)-n((A\\cup B)^C)=45-13=32$$\n이다. 따라서\n$$n(A\\cap B)=n(A)+n(B)-n(A\\cup B)=20+18-32=6$$\n이므로 구하는 값은\n$$n(B-A)=n(B)-n(A\\cap B)=18-6=12$$",
    "questionPlan": {
      "reason": "전체집합과 여집합 원소 개수에서 합집합·교집합을 거쳐 차집합 B-A의 원소 개수를 구하는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "n(A∪B)=32, n(A∩B)=6을 차례로 구해 n(B)-n(A∩B)=12를 계산하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$n(B)$를 구하던 구조에서 $n(B)$를 주고 $n(B-A)$를 구하는 역방향 목표로 전환했다.",
    "primaryMethod": "$n(A\\cup B)=45-13=32$에서 $n(A\\cap B)=6$을 구한다.",
    "decisiveStep": "$n(B-A)=18-6=12$를 계산한다.",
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
    "points": 3.1,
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
    "category": "집합",
    "tags": [
      "교집합",
      "미지수 결정"
    ],
    "content": "두 집합 $A=\\{2, a+1, a+4\\}$, $B=\\{1, 2a, a^2-3a+4\\}$에 대하여 $A\\cap B=\\{4\\}$일 때, 집합 $B$의 모든 원소의 합은? (단, $a$는 상수이다.) [3.1점]",
    "choices": [
      "$5$",
      "$7$",
      "$9$",
      "$11$",
      "$13$"
    ],
    "answer": "④",
    "solution": "$A\\cap B=\\{4\\}$이므로 $4\\in A$이다. 따라서 $a+1=4$ 또는 $a+4=4$이다.\n(1) $a+4=4$, 즉 $a=0$일 때: $A=\\{2, 1, 4\\}$, $B=\\{1, 0, 4\\}$이므로 $A\\cap B=\\{1, 4\\}\\ne\\{4\\}$가 되어 조건에 모순이다.\n(2) $a+1=4$, 즉 $a=3$일 때: $A=\\{2, 4, 7\\}$, $B=\\{1, 6, 4\\}$이므로 $A\\cap B=\\{4\\}$로 성립한다.\n따라서 $B=\\{1, 4, 6\\}$이므로 집합 $B$의 모든 원소의 합은 $1+4+6=11$이다.",
    "questionPlan": {
      "reason": "두 집합의 교집합이 {4}일 조건으로 경우를 나누어 모순을 배제하고 집합 B의 원소 합을 구하는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "a=0일 때 교집합이 {1, 4}가 되는 모순을 제거하고 a=3을 확정해 B의 합을 구하는 순수 논리 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$A-B=\\{2\\}$ 조건을 $A\\cap B=\\{4\\}$로 바꾸고 목표를 $B$의 원소 합으로 전환했다.",
    "primaryMethod": "$4\\in A$에서 $a=0$과 $a=3$으로 나누어 $A\\cap B=\\{4\\}$의 성립 여부를 점검한다.",
    "decisiveStep": "$a=0$은 $1\\in A\\cap B$로 모순이므로 $a=3$을 택해 $1+4+6=11$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-091",
    "problemTypeKey": "PT_SET_OPERATION_LAW",
    "templateKey": "TPL_OPERATION_LAW_JUDGMENT"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 3.2,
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
      "대칭차집합",
      "원소의 개수"
    ],
    "content": "전체집합 $U$의 두 부분집합 $A$, $B$에 대하여 $n(U)=50$, $n(A)=28$, $n(B)=24$, $n((A-B)\\cup(B-A))=26$일 때, $n(A\\cap B)$의 값은? [3.2점]",
    "choices": [
      "$13$",
      "$14$",
      "$15$",
      "$16$",
      "$17$"
    ],
    "answer": "①",
    "solution": "$(A-B)\\cup(B-A)=(A\\cup B)-(A\\cap B)$이므로\n$$n((A-B)\\cup(B-A))=n(A)+n(B)-2n(A\\cap B)$$\n이다. 주어진 값을 대입하면\n$$28+24-2n(A\\cap B)=26$$\n$$52-2n(A\\cap B)=26 \\implies 2n(A\\cap B)=26 \\implies n(A\\cap B)=13$$",
    "questionPlan": {
      "reason": "대칭차집합의 원소 개수가 주어졌을 때 교집합의 원소 개수를 역산하는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "n(A)+n(B)-2n(A∩B)=26 식을 세워 n(A∩B)=13을 푸는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합집합을 주고 색칠한 영역을 구하던 문제에서 대칭차집합 원소 개수를 주고 $n(A\\cap B)$를 역산하게 했다.",
    "primaryMethod": "$n((A-B)\\cup(B-A))=n(A)+n(B)-2n(A\\cap B)$ 관계식을 세운다.",
    "decisiveStep": "$52-2n(A\\cap B)=26$을 풀어 $n(A\\cap B)=13$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-087",
    "problemTypeKey": "PT_SET_CARDINALITY",
    "templateKey": "TPL_OPERATION_CARDINALITY_COMPOSITE"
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
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-02",
    "subUnitKey": "H15-SB-02-PROPOSITION_BASIC",
    "conceptClusterKey": "H15-SB-02-PROPOSITION_BASIC",
    "category": "명제",
    "tags": [
      "명제의 부정",
      "전칭·특칭 명제"
    ],
    "content": "다음 &lt;보기&gt;에서 부정이 참인 명제만을 있는 대로 고른 것은? [3.4점]<br>ㄱ. 모든 실수 $x$에 대하여 $x^2-2x\\ge 0$이다.<br>ㄴ. 어떤 실수 $x$에 대하여 $|x|+1\\le 0$이다.<br>ㄷ. 모든 소수 $x$에 대하여 $x$는 홀수이다.",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "⑤",
    "solution": "부정이 참인 명제는 원래의 명제가 거짓인 명제와 같다.\nㄱ. $x=1$일 때 $1^2-2(1)=-1<0$이므로 거짓인 명제이다. 따라서 부정은 참이다.\nㄴ. 모든 실수 $x$에 대하여 $|x|+1\\ge 1>0$이므로 거짓인 명제이다. 따라서 부정은 참이다.\nㄷ. $x=2$는 소수이지만 짝수이므로 거짓인 명제이다. 따라서 부정은 참이다.\n그러므로 부정이 참인 명제는 ㄱ, ㄴ, ㄷ이다.",
    "questionPlan": {
      "reason": "전칭·특칭 명제 세 개에 대해 부정이 참인 명제를 판별하는 순수 명제 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "부정이 참임은 원명제가 거짓임과 같음을 이용해 각각의 반례와 부등식으로 거짓을 보이는 순수 논리 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "참인 명제 고르기에서 부정이 참인(즉 원명제가 거짓인) 명제 고르기로 판별 관점을 전환했다.",
    "primaryMethod": "부정이 참인 명제는 원래 명제가 거짓임을 이용해 각 명제의 참·거짓을 판별한다.",
    "decisiveStep": "ㄱ($x=1$), ㄴ($|x|+1\\ge 1$), ㄷ($x=2$)이 모두 거짓이므로 부정이 참임을 확인한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-093",
    "problemTypeKey": "PT_PROPOSITION_JUDGMENT",
    "templateKey": "TPL_PROPOSITION_TRUTH_JUDGMENT"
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
    "standardUnitKey": "H15-SB-02",
    "subUnitKey": "H15-SB-02-NECESSARY_SUFFICIENT",
    "conceptClusterKey": "H15-SB-02-NECESSARY_SUFFICIENT",
    "category": "명제",
    "tags": [
      "필요조건",
      "진리집합"
    ],
    "content": "실수 $x$에 대하여 조건 ‘$p: x^2-4x+3=0$’이 조건 $q$이기 위한 필요조건일 때, 다음 중 $q$가 될 수 있는 것은? [3.5점]",
    "choices": [
      "$x=3$",
      "$x^2=1$",
      "$x\\ge 1$",
      "$x^2-2x-3=0$",
      "$x$는 $3$ 이하의 자연수"
    ],
    "answer": "①",
    "solution": "두 조건 $p$, $q$의 진리집합을 각각 $P$, $Q$라 하면 $P=\\{1, 3\\}$이다.\n$p$가 $q$이기 위한 필요조건이므로 $Q\\subset P$이어야 한다.\n① $Q=\\{3\\}\\subset P$ (가능)\n② $Q=\\{-1, 1\\}\\not\\subset P$\n③ $Q=\\{x\\mid x\\ge 1\\}\\not\\subset P$\n④ $Q=\\{-1, 3\\}\\not\\subset P$\n⑤ $Q=\\{1, 2, 3\\}\\not\\subset P$\n따라서 $q$가 될 수 있는 것은 ①이다.",
    "questionPlan": {
      "reason": "이차방정식으로 주어진 조건 p가 q이기 위한 필요조건이 되도록 하는 조건 q를 찾는 순수 명제 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "p의 진리집합 {1, 3}에 포함되는 진리집합을 가진 선지 ①을 선택하는 순수 집합·논리 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차조건의 충분조건 찾기에서 이차방정식 조건의 필요조건($Q\\subset P$) 찾기로 방향을 반전했다.",
    "primaryMethod": "필요조건이므로 진리집합 포함관계 $Q\\subset P=\\{1, 3\\}$을 세운다.",
    "decisiveStep": "선지 중 $\\{3\\}\\subset\\{1, 3\\}$인 ①을 고른다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-096",
    "problemTypeKey": "PT_NEC_SUFF_RELATION",
    "templateKey": "TPL_NEC_SUFF_DIRECT_JUDGMENT"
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
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-FUNCTION_RELATION",
    "conceptClusterKey": "H15-SB-03-FUNCTION_RELATION",
    "category": "함수",
    "tags": [
      "함수의 정의",
      "치역과 공역"
    ],
    "content": "두 집합 $X=\\{1, 2, 3, 4\\}$, $Y=\\{a, b, c, d\\}$에 대하여 대응 $f: X\\to Y$가 $f(1)=b$, $f(2)=c$, $f(3)=b$, $f(4)=d$로 정의될 때, 이에 대한 설명으로 옳은 것은? [3.7점]",
    "choices": [
      "치역은 $\\{a, b, c, d\\}$이다.",
      "$f$는 일대일함수이다.",
      "$f$는 $X$에서 $Y$로의 함수가 아니다.",
      "$f(2)=f(3)$이다.",
      "치역의 원소의 개수는 $3$이다."
    ],
    "answer": "⑤",
    "solution": "① 치역은 함숫값들의 집합이므로 $\\{b, c, d\\}$이다. (거짓)\n② $f(1)=f(3)=b$이므로 일대일함수가 아니다. (거짓)\n③ $X$의 각 원소에 $Y$의 원소가 오직 하나씩 대응하므로 $X$에서 $Y$로의 함수이다. (거짓)\n④ $f(2)=c\\ne b=f(3)$이다. (거짓)\n⑤ 치역이 $\\{b, c, d\\}$이므로 치역의 원소의 개수는 $3$이다. (참)\n따라서 옳은 것은 ⑤이다.",
    "questionPlan": {
      "reason": "유한집합 사이의 대응에서 정의역·공역·치역과 일대일함수 여부를 판별하는 순수 함수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "치역 {b, c, d}와 f(1)=f(3)을 확인해 옳은 진술 ⑤를 고르는 순수 논리 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "옳지 않은 것 고르기에서 옳은 것 고르기로 바꾸고 원소 수를 $4$개로 확장해 치역 원소 개수를 묻게 했다.",
    "primaryMethod": "대응 $f$의 치역 $\\{b, c, d\\}$와 각 함숫값을 확인한다.",
    "decisiveStep": "치역의 원소 개수가 $3$임을 ⑤에서 확인한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-101",
    "problemTypeKey": "PT_DOMAIN_RANGE_SURJECTIVITY",
    "templateKey": "TPL_DOMAIN_CODOMAIN_RANGE_CONDITION"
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
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-FUNCTION_RELATION",
    "conceptClusterKey": "H15-SB-03-FUNCTION_RELATION",
    "category": "함수",
    "tags": [
      "항등함수",
      "구간별 함수"
    ],
    "content": "집합 $X=\\{-1, 0, 2\\}$에 대하여 다음 중 $X$에서 $X$로의 항등함수인 것은? [3.8점]",
    "choices": [
      "$f(x)=x^3$",
      "$g(x)=\\begin{cases}x^2-x&(x\\ge 0)\\\\ x&(x<0)\\end{cases}$",
      "$h(x)=x^2-2$",
      "$k(x)=|x|$",
      "$t(x)=2x-1$"
    ],
    "answer": "②",
    "solution": "항등함수는 $X$의 모든 원소 $x$에 대하여 $y=x$를 만족시키는 함수이다.\n① $f(2)=8\\ne 2$이므로 항등함수가 아니다.\n② $g(-1)=-1$, $g(0)=0^2-0=0$, $g(2)=2^2-2=2$이므로 모든 $x\\in X$에 대하여 $g(x)=x$가 성립하여 항등함수이다.\n③ $h(0)=-2\\ne 0$이므로 항등함수가 아니다.\n④ $k(-1)=1\\ne -1$이므로 항등함수가 아니다.\n⑤ $t(0)=-1\\ne 0$이므로 항등함수가 아니다.\n따라서 항등함수인 것은 ②이다.",
    "questionPlan": {
      "reason": "정의역 {-1, 0, 2} 위에서 모든 원소가 자기 자신으로 대응되는 항등함수를 판별하는 순수 함수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "세 원소 -1, 0, 2를 대입해 g(x)=x가 모두 성립함을 확인하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정의역을 $\\{-1, 0, 2\\}$로 바꾸어 기존 $x^3$ 선지를 오답으로 만들고 구간별 이차함수를 항등함수로 설계했다.",
    "primaryMethod": "$x=-1, 0, 2$를 대입해 모두 자기 자신이 나오는지 확인한다.",
    "decisiveStep": "②의 $g(-1)=-1, g(0)=0, g(2)=2$가 모두 성립함을 확인한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-107",
    "problemTypeKey": "PT_SPECIAL_FUNCTION_PROPERTIES",
    "templateKey": "TPL_SPECIAL_FUNCTION_DIRECT"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 3.9,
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
    "content": "두 집합 $X=\\{1, 2, 3, 4\\}$, $Y=\\{4, 5, 6, 7\\}$에 대하여 두 일대일대응 $f: X\\to Y$, $g: Y\\to X$가<br>$$f(1)=5,\\ f(2)=7,\\ f(3)=4,\\ f(4)=6$$<br>$$g(4)=3,\\ g(5)=1,\\ g(6)=4,\\ g(7)=2$$<br>일 때, $(g\\circ f)(2)+(f\\circ g)^{-1}(6)$의 값은? [3.9점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "⑤",
    "solution": "$(g\\circ f)(2)=g(f(2))=g(7)=2$이다.\n또한 $(f\\circ g)^{-1}(6)=g^{-1}(f^{-1}(6))$에서 $f(4)=6$이므로 $f^{-1}(6)=4$이고, $g(6)=4$이므로 $g^{-1}(4)=6$이다.\n따라서 $(f\\circ g)^{-1}(6)=6$이므로\n$$(g\\circ f)(2)+(f\\circ g)^{-1}(6)=2+6=8$$",
    "questionPlan": {
      "reason": "두 일대일대응의 대응 조건에서 합성함수 값과 합성함수의 역함수 값을 함께 구하는 순수 함수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "g(f(2))=2와 (f∘g)^-1(6)=g^-1(f^-1(6))=6을 차례로 계산해 더하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 정방향 합성 두 개를 더하던 문제에서 합성 역함수 $(f\\circ g)^{-1}(6)$을 결합해 계산 방향을 다양화했다.",
    "primaryMethod": "$(g\\circ f)(2)=g(f(2))$와 $(f\\circ g)^{-1}(6)=g^{-1}(f^{-1}(6))$을 각각 계산한다.",
    "decisiveStep": "$2+6=8$을 구한다.",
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
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-INVERSE_FUNCTION",
    "conceptClusterKey": "H15-SB-03-INVERSE_FUNCTION",
    "category": "함수",
    "tags": [
      "자기 역함수",
      "일차함수"
    ],
    "content": "일차함수 $f(x)=ax+b$가 모든 실수 $x$에 대하여 $f(f(x))=x$를 만족시키고 $f(1)=4$일 때, $f(3)$의 값은? (단, $a, b$는 상수이고 $a\\ne 1$이다.) [4.0점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "①",
    "solution": "$f(f(x))=a(ax+b)+b=a^2x+b(a+1)=x$가 모든 실수 $x$에 대하여 성립하므로\n$$a^2=1,\\quad b(a+1)=0$$\n이다. $a\\ne 1$이므로 $a=-1$이다. 또한 $f(1)=-1+b=4$이므로 $b=5$이다.\n따라서 $f(x)=-x+5$이므로 $f(3)=-3+5=2$이다.",
    "questionPlan": {
      "reason": "자기 자신이 역함수인 일차함수 조건과 한 점 조건으로 함수를 결정해 함숫값을 구하는 순수 함수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "f(f(x))=x 항등식 계수 비교로 a=-1을 구하고 f(1)=4로 b=5를 정해 f(3)을 계산하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$f(x)=f^{-1}(x)$에서 기울기 $a$만 묻던 구조에서 $f(f(x))=x$ 표현과 $f(1)=4$ 조건을 추가해 $f(3)$을 구하게 했다.",
    "primaryMethod": "$f(f(x))=a^2x+b(a+1)=x$의 계수 비교와 $a\\ne 1$ 조건에서 $a=-1$을 구한다.",
    "decisiveStep": "$f(1)=4$에서 $b=5$를 구해 $f(3)=2$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_ALL_REAL_X"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-104",
    "problemTypeKey": "PT_INVERSE_VALUE",
    "templateKey": "TPL_INVERSE_FUNCTION_FORM"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.1,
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
      "명제의 역과 대우",
      "반례"
    ],
    "content": "실수 $x, y$에 대하여 다음 중 대우는 참이지만 역은 거짓인 명제는? [4.1점]",
    "choices": [
      "$x=0$이고 $y=0$이면 $x^2+y^2=0$이다.",
      "$|x|+|y|=0$이면 $x^2+y^2=0$이다.",
      "$x>1$이고 $y>1$이면 $x+y>2$이다.",
      "$x+y>0$이면 $x>0$이고 $y>0$이다.",
      "$xy=0$이면 $x=0$이고 $y=0$이다."
    ],
    "answer": "③",
    "solution": "대우가 참임은 원래 명제가 참임과 같다.\n① 원명제가 참이고 역도 참이다.\n② 원명제가 참이고 역도 참이다.\n③ $x>1, y>1$이면 $x+y>2$이므로 원명제(대우)는 참이다. 그러나 역 ‘$x+y>2$이면 $x>1$이고 $y>1$이다’는 $x=3, y=0$일 때 거짓이다.\n④ $x=2, y=-1$일 때 원명제(대우)가 거짓이다.\n⑤ $x=1, y=0$일 때 원명제(대우)가 거짓이다.\n따라서 대우는 참이지만 역은 거짓인 명제는 ③이다.",
    "questionPlan": {
      "reason": "다섯 명제 중 원래 명제와 대우는 참이고 역은 거짓인(즉 충분조건이지만 필요조건이 아닌) 명제를 고르는 순수 논리 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "대우 참과 원명제 참의 동치를 이용해 ③의 참과 반례 (3, 0)을 제시하는 순수 논리 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "역과 대우가 모두 참인(필요충분) 명제 찾기에서 대우는 참이지만 역은 거짓인(충분조건) 명제 찾기로 변형했다.",
    "primaryMethod": "대우가 참이므로 원명제가 참인 선지 ①, ②, ③ 중 역의 반례가 있는 것을 찾는다.",
    "decisiveStep": "③의 역에 대해 $x=3, y=0$의 반례를 확인한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-094",
    "problemTypeKey": "PT_CONTRAPOSITIVE_PROOF",
    "templateKey": null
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
    "category": "명제",
    "tags": [
      "명제의 역",
      "이차부등식"
    ],
    "content": "실수 $x$에 대하여 명제 ‘$x<a^2-3a+1$ 또는 $x>2a-2$이면 $a-1<x<a+2$이다.’의 역이 거짓이 되도록 하는 정수 $a$의 개수는? [4.2점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "③",
    "solution": "주어진 명제의 역은\n‘$a-1<x<a+2$이면 $x<a^2-3a+1$ 또는 $x>2a-2$이다.’\n이다. 이 역이 거짓이려면 다음 두 부등식을 동시에 만족하는 실수 $x$가 존재해야 한다.\n$$a-1<x<a+2,\\qquad a^2-3a+1\\le x\\le 2a-2$$\n두 번째 구간이 비어 있지 않으려면\n$$a^2-3a+1\\le 2a-2\\iff a^2-5a+3\\le 0$$\n따라서 $\\dfrac{5-\\sqrt{13}}2\\le a\\le\\dfrac{5+\\sqrt{13}}2$이므로 정수 후보는 $1,2,3,4$이다.\n$a=1$이면 $0<x<3$과 $-1\\le x\\le 0$을 동시에 만족할 수 없다.\n$a=2,3,4$일 때는 각각 $x=2,3,5$가 반례가 된다. 따라서 구하는 개수는 $3$이다.",
    "questionPlan": {
      "reason": "구간 포함관계의 부정으로 명제의 역이 거짓이 되도록 하는 정수 매개변수 개수를 구하는 순수 명제·부등식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "역이 참일 여집합 조건을 부정해 연립부등식 a^2-4a-1<0과 a>1을 풀어 정수 3개를 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "경계 식을 $a^2-3a+1$과 $2a-2$로 재구성해 $a=1$ 경계에서 역이 참이 됨을 판별하게 했다.",
    "primaryMethod": "역이 거짓일 조건인 $a+2>a^2-3a+1$과 $a-1<2a-2$를 동시에 세운다.",
    "decisiveStep": "$2-\\sqrt{5}<a<2+\\sqrt{5}$와 $a>1$의 공통 정수 $2, 3, 4$ ($3$개)를 구한다.",
    "crossConceptKeys": [
      "CC_QUAD_INEQ"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-097",
    "problemTypeKey": "PT_NEC_SUFF_RELATION",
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
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-02",
    "subUnitKey": "H15-SB-02-PROOF",
    "conceptClusterKey": "H15-SB-02-PROOF",
    "category": "명제",
    "tags": [
      "코시-슈바르츠 부등식",
      "최댓값"
    ],
    "content": "실수 $x, y$에 대하여 $x^2+y^2=52$일 때, $2x-3y$의 최댓값과 그때의 $y$의 값을 순서대로 적은 것은? [4.3점]",
    "choices": [
      "$26,\\ 6$",
      "$26,\\ -6$",
      "$13,\\ -3$",
      "$26,\\ 4$",
      "$52,\\ -6$"
    ],
    "answer": "②",
    "solution": "코시-슈바르츠 부등식에 의하여\n$$(2^2+(-3)^2)(x^2+y^2)\\ge (2x-3y)^2$$\n$$13\\times 52=676=26^2\\ge (2x-3y)^2$$\n이므로 $-26\\le 2x-3y\\le 26$이다. 따라서 최댓값은 $26$이다.\n등호는 $\\dfrac{x}{2}=\\dfrac{y}{-3}=t$일 때 성립하므로 $x=2t$, $y=-3t$라 하면 최댓값에서\n$$2(2t)-3(-3t)=13t=26 \\implies t=2$$\n이므로 그때의 $y$의 값은 $y=-3\\times 2=-6$이다.",
    "questionPlan": {
      "reason": "코시-슈바르츠 부등식으로 일차식의 최댓값과 등호 성립 시 음수 좌표 y를 구하는 순수 부등식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "(2^2+(-3)^2)(x^2+y^2)>=(2x-3y)^2에서 최댓값 26과 비례상수 t=2로 y=-6을 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱식 $(x+3y)^2$과 양수 $x$ 대신 음수 계수가 포함된 $2x-3y$의 최댓값과 그때의 음수 $y$를 구하게 했다.",
    "primaryMethod": "$(2^2+(-3)^2)(x^2+y^2)\\ge (2x-3y)^2$에 $x^2+y^2=52$를 대입한다.",
    "decisiveStep": "등호 조건 $\\dfrac{x}{2}=\\dfrac{y}{-3}=t$에서 $t=2$, $y=-6$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-099",
    "problemTypeKey": "PT_ABSOLUTE_INEQUALITY_PROOF",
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
      "주기성"
    ],
    "content": "집합 $X=\\{1, 2, 3, 4\\}$에서 $X$로의 함수 $f$가 $f(1)=3$, $f(2)=1$, $f(3)=2$, $f(4)=4$일 때, $f^{2024}(1)+f^{2025}(2)$의 값은? (단, $f^1=f$, $f^{n+1}=f\\circ f^n$, $n$은 자연수이다.) [4.4점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "③",
    "solution": "$f(1)=3$, $f^2(1)=f(3)=2$, $f^3(1)=f(2)=1$이므로 $1, 2, 3$은 주기 $3$으로 순환한다.\n따라서 $2024=3\\times 674+2$이므로\n$$f^{2024}(1)=f^2(1)=2$$\n이고, $2025=3\\times 675$이므로\n$$f^{2025}(2)=f^3(2)=2$$\n이다. 그러므로 $f^{2024}(1)+f^{2025}(2)=2+2=4$이다.",
    "questionPlan": {
      "reason": "고정점 4와 길이 3 순환을 갖는 함수의 거듭합성 함숫값의 합을 주기로 계산하는 순수 함수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "주기 3으로 순환함을 확인하고 2024, 2025를 3으로 나눈 나머지로 값을 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$4$주기 순환과 뺄셈 목표에서 고정점 포함 $3$주기 순환과 서로 다른 두 지수 $f^{2024}(1)+f^{2025}(2)$ 합으로 변형했다.",
    "primaryMethod": "$1\\to 3\\to 2\\to 1$의 주기 $3$ 순환을 확인한다.",
    "decisiveStep": "$2024\\equiv 2\\pmod 3$, $2025\\equiv 0\\pmod 3$을 이용해 $2+2=4$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-102",
    "problemTypeKey": "PT_COMPOSITION_EVALUATION",
    "templateKey": "TPL_COMPOSITION_VALUE_DIRECT"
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
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-01",
    "subUnitKey": "H15-SB-01-SET_OPERATION",
    "conceptClusterKey": "H15-SB-01-SET_OPERATION",
    "category": "집합",
    "tags": [
      "새로운 집합 연산",
      "대칭차집합"
    ],
    "content": "전체집합 $U$의 두 부분집합 $A$, $B$에 대하여 연산 $*$를 $A*B=(A-B)\\cup(B-A)$로 정의할 때, 다음 &lt;보기&gt;에서 옳은 것만을 있는 대로 고른 것은? [4.5점]<br>ㄱ. $A*A^C=U$<br>ㄴ. $A*U=A^C$<br>ㄷ. $(A*B)*A=B^C$",
    "choices": [
      "ㄱ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "②",
    "solution": "ㄱ. $A*A^C=(A-A^C)\\cup(A^C-A)=A\\cup A^C=U$ (참)\nㄴ. $A*U=(A-U)\\cup(U-A)=\\varnothing\\cup A^C=A^C$ (참)\nㄷ. 연산 $*$는 교환법칙과 결합법칙이 성립하고 $A*A=\\varnothing$, $B*\\varnothing=B$이므로 $(A*B)*A=(A*A)*B=\\varnothing*B=B$이다. 따라서 일반적으로 $B^C$와 같지 않다. (거짓)\n그러므로 옳은 것은 ㄱ, ㄴ이다.",
    "questionPlan": {
      "reason": "대칭차집합으로 새로 정의된 연산 *의 항등·여집합·결합 성질의 참·거짓을 판별하는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "정의식을 대입해 ㄱ, ㄴ을 확인하고 교환·결합법칙으로 (A*B)*A=B임을 보이는 순수 논리 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "연산 정의 $(U-A)\\cup(U-B)$를 대칭차집합 $(A-B)\\cup(B-A)$로 교체하고 결합법칙 함정 선지 ㄷ을 배치했다.",
    "primaryMethod": "ㄱ, ㄴ은 정의식에 직접 대입하고, ㄷ은 교환·결합법칙과 $A*A=\\varnothing$을 이용한다.",
    "decisiveStep": "$(A*B)*A=B\\ne B^C$임을 밝혀 ㄱ, ㄴ만 참임을 판별한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-091",
    "problemTypeKey": "PT_SET_OPERATION_LAW",
    "templateKey": "TPL_OPERATION_LAW_JUDGMENT"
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
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-01",
    "subUnitKey": "H15-SB-01-SET_BASIC",
    "conceptClusterKey": "H15-SB-01-SET_BASIC",
    "category": "집합",
    "tags": [
      "부분집합",
      "원소의 총합"
    ],
    "content": "자연수 전체의 집합의 두 부분집합 $A=\\{1, 2, 3, 4, 5\\}$, $B=\\{2, 4, 6, 8\\}$에 대하여 $(A\\cap B)\\subseteq X\\subseteq A$를 만족시키는 모든 집합 $X$의 원소의 총합은? [4.6점]",
    "choices": [
      "$64$",
      "$72$",
      "$78$",
      "$84$",
      "$96$"
    ],
    "answer": "④",
    "solution": "$A\\cap B=\\{2, 4\\}$이므로 집합 $X$는 $2, 4$를 반드시 원소로 갖고 $A-(A\\cap B)=\\{1, 3, 5\\}$의 부분집합을 합한 집합이다.\n따라서 조건을 만족시키는 집합 $X$의 개수는 $2^3=8$개이다.\n(1) 원소 $2, 4$는 $8$개의 집합 $X$에 모두 포함되므로 그 합은 $(2+4)\\times 8=48$이다.\n(2) 원소 $1, 3, 5$는 각각 $2^{3-1}=4$개의 집합 $X$에 포함되므로 그 합은 $(1+3+5)\\times 4=36$이다.\n그러므로 모든 집합 $X$의 원소의 총합은 $48+36=84$이다.",
    "questionPlan": {
      "reason": "포함관계 (A∩B)⊂X⊂A를 만족시키는 모든 부분집합 X들의 원소 총합을 원소별 포함 횟수로 계산하는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "필수 원소 2, 4는 8번, 선택 원소 1, 3, 5는 각 4번씩 더해짐을 이용해 48+36=84를 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "차집합 조건 $(A-B)\\subset X$를 교집합 조건 $(A\\cap B)\\subset X$로 바꾸고 원소별 포함 횟수로 총합을 계산하게 했다.",
    "primaryMethod": "$A\\cap B=\\{2, 4\\}$가 모든 $X$에 $8$번 포함되고, 나머지 $\\{1, 3, 5\\}$가 각각 $4$번 포함됨을 센다.",
    "decisiveStep": "$(2+4)\\times 8+(1+3+5)\\times 4=84$를 계산한다.",
    "crossConceptKeys": [
      "CC_COMBINATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-083",
    "problemTypeKey": "PT_SUBSET_COUNT",
    "templateKey": "TPL_SUBSET_COUNT_POWERSET_BASIC"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-02",
    "subUnitKey": "H15-SB-02-PROOF",
    "conceptClusterKey": "H15-SB-02-PROOF",
    "category": "명제",
    "tags": [
      "귀류법",
      "무리수 증명"
    ],
    "content": "다음은 $n$이 자연수일 때, $\\sqrt{n^2+1}$은 유리수가 아님을 증명한 것이다. [4.7점]<br>〈증명〉<br>$\\sqrt{n^2+1}$이 유리수라면 $\\sqrt{n^2+1}=\\dfrac{a}{b}$ ($a, b$는 서로소인 자연수)로 놓을 수 있다.<br>양변을 제곱하면 $n^2+1=\\dfrac{a^2}{b^2}$이다. …… ㉠<br>그런데 ㉠의 좌변은 자연수이고, $a$와 $b$는 서로소이므로 $b^2=$ □(가). …… ㉡<br>㉡을 ㉠에 대입하여 변형하면 $a^2-n^2=$ □(나)이다.<br>따라서 $(a+n)(a-n)=$ □(나)이므로 $a+n$, $a-n$은 □(다).<br>그런데 $a, n$은 자연수이므로 $a+n\\ge 2$가 되어 모순이다. 따라서 $\\sqrt{n^2+1}$은 유리수가 아니다.<br>위의 증명에서 (가), (나), (다)에 알맞은 것은?",
    "choices": [
      "(가) $1$, (나) $1$, (다) 모두 $1$이거나 모두 $-1$",
      "(가) $1$, (나) $2$, (다) 모두 $1$이거나 모두 $-1$",
      "(가) $2$, (나) $1$, (다) 모두 $1$이거나 모두 $-1$",
      "(가) $1$, (나) $1$, (다) 모두 $2$이거나 모두 $-2$",
      "(가) $2$, (나) $2$, (다) 모두 $2$이거나 모두 $-2$"
    ],
    "answer": "①",
    "solution": "$a, b$가 서로소인 자연수이고 $\\dfrac{a^2}{b^2}=n^2+1$이 자연수이므로 $b^2=1$이어야 한다. 따라서 (가)는 $1$이다.\n이를 ㉠에 대입하면 $n^2+1=a^2$, 즉 $a^2-n^2=1$이므로 (나)는 $1$이다.\n$(a+n)(a-n)=1$이고 $a+n$, $a-n$은 정수이므로 두 수 모두 $1$이거나 모두 $-1$이어야 한다. 따라서 (다)는 ‘모두 $1$이거나 모두 $-1$’이다.",
    "questionPlan": {
      "reason": "귀류법을 이용해 √(n^2+1)이 무리수임을 증명하는 빈칸 추론 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "서로소 분수 제곱이 자연수이므로 b^2=1, 제곱차 인수분해 (a+n)(a-n)=1에서 두 인수가 ±1임을 추론하는 순수 논리 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "증명 대상 무리수를 $\\sqrt{n^2+1}$로 바꾸어 제곱의 차 $(a+n)(a-n)=1$과 $a+n\\ge 2$ 모순 구조로 재구성했다.",
    "primaryMethod": "서로소 조건으로 $b^2=1$을 얻고 $a^2-n^2=1$을 인수분해한다.",
    "decisiveStep": "정수 곱 $(a+n)(a-n)=1$에서 두 인수가 모두 $1$이거나 모두 $-1$임을 빈칸에 채운다.",
    "crossConceptKeys": [
      "CC_FACTORIZATION"
    ],
    "conditionKeys": [
      "COND_COPRIME_NATURALS"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-098",
    "problemTypeKey": "PT_CONTRADICTION_PROOF",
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
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-COMPOSITE_FUNCTION",
    "conceptClusterKey": "H15-SB-03-COMPOSITE_FUNCTION",
    "category": "함수",
    "tags": [
      "일대일대응",
      "합성함수와 역함수"
    ],
    "content": "집합 $X=\\{1, 2, 3, 4\\}$에 대하여 $X$에서 $X$로의 두 일대일대응 $f$, $g$가<br>$$f(2)=1,\\ g(1)=4,\\ (f\\circ g)(3)=2,\\ (g\\circ f)(3)=2,\\ (f\\circ g)(1)=(g\\circ f)(4)$$<br>을 만족시킬 때, $f^{-1}(3)+g^{-1}(1)$의 값은? [4.8점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "⑤",
    "solution": "$(f\\circ g)(1)=f(g(1))=f(4)$이고 $(g\\circ f)(4)=g(f(4))$이므로 $f(4)=g(f(4))$이다.\n$f(2)=1$이므로 $f(4)\\in\\{2, 3, 4\\}$이다.\n(1) $f(4)=4$이면 $g(4)=4=g(1)$이 되어 $g$가 일대일대응임에 모순이다.\n(2) $f(4)=2$이면 $g(2)=2$인데, $(g\\circ f)(3)=g(f(3))=2=g(2)$에서 $f(3)=2=f(4)$가 되어 $f$가 일대일대응임에 모순이다.\n(3) 따라서 $f(4)=3$이고 $g(3)=3$이다.\n이제 $(f\\circ g)(3)=f(g(3))=f(3)=2$이고, $(g\\circ f)(3)=g(f(3))=g(2)=2$이다.\n남은 원소에 의해 $f(1)=4$, $g(4)=1$이 결정된다.\n따라서 $f^{-1}(3)=4$, $g^{-1}(1)=4$이므로\n$$f^{-1}(3)+g^{-1}(1)=4+4=8$$",
    "questionPlan": {
      "reason": "두 일대일대응의 합성 방정식으로부터 대응표를 유일하게 복원해 역함수 값의 합을 구하는 순수 함수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "f(4)=g(f(4))에서 일대일대응 모순으로 f(4)=3을 확정하고 나머지 값을 연쇄 결정하는 순수 논리 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중복 조건을 제거하고 $(f\\circ g)(3)=2$를 결합해 3가지 케이스 배제로 대응표를 유일 결정하게 했다.",
    "primaryMethod": "$f(4)=g(f(4))$에서 $f(4)=4$와 $f(4)=2$의 일대일대응 모순을 제거한다.",
    "decisiveStep": "$f(4)=3, g(3)=3$에서 $f(3)=2, g(2)=2, f(1)=4, g(4)=1$을 구해 $4+4=8$을 얻는다.",
    "crossConceptKeys": [
      "CC_INV_FUNC"
    ],
    "conditionKeys": [
      "COND_BIJECTION"
    ],
    "integrationPattern": "CASE_BRANCH",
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
    "points": 4.9,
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
      "조각함수"
    ],
    "content": "두 함수 $f(x)=\\begin{cases}-x^2+4&(x<1)\\\\ 2x+1&(x\\ge 1)\\end{cases}$, $g(x)=2x-1$에 대하여 함수 $h(x)$가 $(g\\circ h)(x)=f(x)$를 만족시킬 때, $h(-1)+h(3)$의 값은? [4.9점]",
    "choices": [
      "$2$",
      "$4$",
      "$6$",
      "$8$",
      "$10$"
    ],
    "answer": "③",
    "solution": "$(g\\circ h)(x)=g(h(x))=2h(x)-1=f(x)$이므로\n$$h(x)=\\dfrac{f(x)+1}{2}$$\n이다.\n(1) $x=-1<1$이므로 $f(-1)=-(-1)^2+4=3$이고, $h(-1)=\\dfrac{3+1}{2}=2$이다.\n(2) $x=3\\ge 1$이므로 $f(3)=2(3)+1=7$이고, $h(3)=\\dfrac{7+1}{2}=4$이다.\n따라서 $h(-1)+h(3)=2+4=6$이다.",
    "questionPlan": {
      "reason": "구간별로 정의된 함수 f(x)와 일차함수 g(x)의 합성 등식 (g∘h)(x)=f(x)에서 h의 함숫값 합을 구하는 순수 함수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "2h(x)-1=f(x)에서 h(x)=(f(x)+1)/2를 얻어 x=-1, 3을 대입하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$(h\\circ g)(x)=f(x)$를 역방향 합성 $(g\\circ h)(x)=f(x)$로 바꾸고 구간 경계를 $x=1$로 이동했다.",
    "primaryMethod": "$2h(x)-1=f(x)$에서 $h(x)=\\dfrac{f(x)+1}{2}$을 구한다.",
    "decisiveStep": "$f(-1)=3, f(3)=7$을 대입해 $h(-1)+h(3)=2+4=6$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-102",
    "problemTypeKey": "PT_COMPOSITION_EVALUATION",
    "templateKey": "TPL_COMPOSITION_VALUE_DIRECT"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 5.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-INVERSE_FUNCTION",
    "conceptClusterKey": "H15-SB-03-INVERSE_FUNCTION",
    "category": "함수",
    "tags": [
      "역함수의 그래프",
      "도형의 넓이"
    ],
    "content": "함수 $f(x)=\\begin{cases}-\\dfrac{1}{2}x+3&(x<6)\\\\ -5x+30&(x\\ge 6)\\end{cases}$의 그래프와 그 역함수 $y=f^{-1}(x)$의 그래프로 둘러싸인 부분의 넓이는? [5.0점]",
    "choices": [
      "$18$",
      "$24$",
      "$30$",
      "$36$",
      "$48$"
    ],
    "answer": "④",
    "solution": "$y=f(x)$는 $x=6$에서 꺾이는 점 $A(6, 0)$을 지나고 실수 전체에서 감소하므로 역함수 $y=f^{-1}(x)$는\n$$f^{-1}(x)=\\begin{cases}-\\dfrac{1}{5}x+6&(x\\le 0)\\\\ -2x+6&(x>0)\\end{cases}$$\n이며 꺾이는 점 $B(0, 6)$을 지난다. 두 그래프의 교점을 구하면\n(1) $x\\le 0$: $-\\dfrac{1}{2}x+3=-\\dfrac{1}{5}x+6 \\implies \\dfrac{3}{10}x=-3 \\implies x=-10$, 교점 $P(-10, 8)$\n(2) $0<x<6$: $-\\dfrac{1}{2}x+3=-2x+6 \\implies \\dfrac{3}{2}x=3 \\implies x=2$, 교점 $Q(2, 2)$\n(3) $x\\ge 6$: $-5x+30=-2x+6 \\implies 3x=24 \\implies x=8$, 교점 $R(8, -10)$\n따라서 두 그래프로 둘러싸인 도형은 직선 $y=x$에 대하여 대칭인 두 삼각형 $\\triangle PBQ$와 $\\triangle QAR$의 합이다.\n세 점 $P(-10, 8)$, $B(0, 6)$, $Q(2, 2)$로 이루어진 삼각형의 넓이는\n$$\\triangle PBQ=\\dfrac{1}{2}|(-10)(6-2)+0(2-8)+2(8-6)|=\\dfrac{1}{2}|-40+4|=18$$\n이고 $\\triangle QAR$의 넓이도 대칭성에 의해 $18$이므로 구하는 넓이는 $18+18=36$이다.",
    "questionPlan": {
      "reason": "감소하는 구간별 일차함수와 그 역함수가 y=x 밖의 두 점에서도 만나 둘러싸는 두 합동 삼각형 넓이 합을 구하는 순수 좌표·함수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "역함수 식을 구해 세 교점 (-10,8), (2,2), (8,-10)을 찾고 대칭인 두 삼각형 넓이 18+18을 더하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 교점 $(-10,8), (2,2), (8,-10)$에서 엇갈려 만나는 두 합동 삼각형 구조와 정수 넓이 $36$으로 발전시켰다.",
    "primaryMethod": "$f^{-1}(x)$의 두 구간 식을 구해 $y=f(x)$와의 세 교점 $(-10,8), (2,2), (8,-10)$을 찾는다.",
    "decisiveStep": "두 대칭 삼각형 $\\triangle PBQ$와 $\\triangle QAR$의 넓이 $18$씩을 더해 $36$을 구한다.",
    "crossConceptKeys": [
      "CC_TRIANGLE_AREA"
    ],
    "conditionKeys": [],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-105",
    "problemTypeKey": "PT_INVERSE_GRAPH",
    "templateKey": "TPL_INVERSE_GRAPH_GEOMETRY"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 5.0,
    "questionType": "서술형",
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
      "충분조건",
      "연립부등식"
    ],
    "content": "[서술형 1] 두 조건 $p: k-1\\le x\\le 3k+1$, $q: -2\\le x\\le 19$에 대하여 ‘$p$는 $q$이기 위한 충분조건’이 되도록 하는 모든 자연수 $k$의 값의 합을 구하시오. [5점]",
    "choices": [],
    "answer": "$21$",
    "solution": "두 조건 $p$, $q$의 진리집합을 각각 $P$, $Q$라 하면\n$$P=\\{x\\mid k-1\\le x\\le 3k+1\\},\\quad Q=\\{x\\mid -2\\le x\\le 19\\}$$\n이다. $k$는 자연수이므로 $k-1<3k+1$이 되어 $P\\ne\\varnothing$이다.\n$p$가 $q$이기 위한 충분조건이므로 $P\\subset Q$이어야 하고, 수직선 위에서 포함관계를 만족시키려면\n$$-2\\le k-1 \\quad \\text{이고} \\quad 3k+1\\le 19$$\n이어야 한다.\n따라서 $k\\ge -1$이고 $k\\le 6$이므로 자연수 $k$는 $1, 2, 3, 4, 5, 6$이다.\n그러므로 모든 자연수 $k$의 값의 합은\n$$1+2+3+4+5+6=21$$",
    "questionPlan": {
      "reason": "닫힌구간 조건 p가 음수를 포함하는 구간 q이기 위한 충분조건이 되도록 하는 자연수 k의 합을 구하는 순수 명제 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "진리집합 포함관계 P⊂Q로부터 양 끝 부등식을 세워 자연수 1~6의 합을 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수배 구간을 평행이동형 구간 $k-1\\le x\\le 3k+1$과 음수 포함 구간 $-2\\le x\\le 19$로 발전시켰다.",
    "primaryMethod": "$P\\subset Q$에서 $-2\\le k-1$과 $3k+1\\le 19$를 동시에 만족시키는 자연수 $k$를 구한다.",
    "decisiveStep": "$1+2+3+4+5+6=21$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-096",
    "problemTypeKey": "PT_NEC_SUFF_RELATION",
    "templateKey": "TPL_NEC_SUFF_DIRECT_JUDGMENT"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 5.0,
    "questionType": "서술형",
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
      "집합의 연산"
    ],
    "content": "[서술형 2] 두 집합 $A=\\{1, 2, 3, 4, 5\\}$, $B=\\{2, 4, 6, 7\\}$에 대하여 $A\\cup X=A$이고 $(A-B)\\cup X=X$를 만족시키는 집합 $X$ 중 원소의 개수가 $4$ 이상인 것을 모두 구하고 그 과정을 서술하시오. [5점]",
    "choices": [],
    "answer": "$\\{1, 2, 3, 5\\},\\ \\{1, 3, 4, 5\\},\\ \\{1, 2, 3, 4, 5\\}$",
    "solution": "첫 번째 조건 $A\\cup X=A$에서 $X\\subset A$이다.\n두 번째 조건 $(A-B)\\cup X=X$에서 $(A-B)\\subset X$이다.\n$A-B=\\{1, 3, 5\\}$이므로 집합 $X$는\n$$\\{1, 3, 5\\}\\subset X\\subset \\{1, 2, 3, 4, 5\\}$$\n을 만족시켜야 한다. 즉, $X$는 $1, 3, 5$를 반드시 포함하고 $\\{2, 4\\}$의 부분집합을 추가한 집합이므로\n$$\\{1, 3, 5\\},\\ \\{1, 2, 3, 5\\},\\ \\{1, 3, 4, 5\\},\\ \\{1, 2, 3, 4, 5\\}$$\n의 $4$개이다. 이 중 원소의 개수가 $4$ 이상인 집합 $X$는\n$$\\{1, 2, 3, 5\\},\\ \\{1, 3, 4, 5\\},\\ \\{1, 2, 3, 4, 5\\}$$",
    "questionPlan": {
      "reason": "두 연산 조건을 포함관계로 바꾼 뒤 원소 개수 4 이상인 부분집합 X만 추려내는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "A∪X=A를 X⊂A로, (A-B)∪X=X를 (A-B)⊂X로 해석해 4개 중 원소 4개 이상인 3개를 고르는 순수 논리 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$A\\cap X=X$ 조건을 $A\\cup X=A$로 바꾸고 원소 개수 $4$ 이상이라는 필터링 조건을 추가했다.",
    "primaryMethod": "$A\\cup X=A\\iff X\\subset A$와 $(A-B)\\cup X=X\\iff (A-B)\\subset X$로 바꾼다.",
    "decisiveStep": "$\\{1,3,5\\}\\subset X\\subset A$인 $4$개 중 원소 $4$개 이상인 $3$개를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-083",
    "problemTypeKey": "PT_SUBSET_COUNT",
    "templateKey": "TPL_SUBSET_COUNT_POWERSET_BASIC"
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 5.0,
    "questionType": "서술형",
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
      "함수방정식",
      "함숫값"
    ],
    "content": "[서술형 3] 임의의 실수 $x, y$에 대하여 함수 $f$가 $f(x+y)=f(x)f(y)$, $f(x)>0$을 만족시키고 $f(2)=16$일 때, $f(0)+f(-1)+f\\left(\\dfrac{1}{2}\\right)$의 값을 구하시오. [5점]",
    "choices": [],
    "answer": "$\\dfrac{13}{4}$",
    "solution": "주어진 식 $f(x+y)=f(x)f(y)$에\n(1) $x=0, y=0$을 대입하면 $f(0)=f(0)^2$이고 $f(0)>0$이므로 $f(0)=1$이다.\n(2) $x=1, y=1$을 대입하면 $f(2)=\\{f(1)\\}^2=16$이고 $f(1)>0$이므로 $f(1)=4$이다.\n(3) $x=1, y=-1$을 대입하면 $f(0)=f(1)f(-1)$에서 $1=4f(-1)$이므로 $f(-1)=\\dfrac{1}{4}$이다.\n(4) $x=\\dfrac{1}{2}, y=\\dfrac{1}{2}$을 대입하면 $f(1)=\\left\\{f\\left(\\dfrac{1}{2}\\right)\\right\\}^2=4$이고 $f\\left(\\dfrac{1}{2}\\right)>0$이므로 $f\\left(\\dfrac{1}{2}\\right)=2$이다.\n따라서 구하는 값은\n$$f(0)+f(-1)+f\\left(\\dfrac{1}{2}\\right)=1+\\dfrac{1}{4}+2=\\dfrac{13}{4}$$",
    "questionPlan": {
      "reason": "곱셈형 함수방정식과 f(2)=16 조건으로부터 f(0), f(-1), f(1/2)을 순차 도출하는 순수 함수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "(0,0), (1,1), (1,-1), (1/2,1/2)을 차례로 대입해 양수 조건으로 값을 확정하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$f(1)$ 대신 $f(2)=16$을 주고 음수 입력 $f(-1)$까지 포함해 분수 합을 구하도록 발전시켰다.",
    "primaryMethod": "$(0,0), (1,1), (1,-1), \\left(\\dfrac{1}{2},\\dfrac{1}{2}\\right)$을 차례로 대입하고 $f(x)>0$으로 부호를 확정한다.",
    "decisiveStep": "$f(0)=1$, $f(-1)=\\dfrac{1}{4}$, $f\\left(\\dfrac{1}{2}\\right)=2$를 더해 $\\dfrac{13}{4}$를 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE_RANGE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-102",
    "problemTypeKey": "PT_COMPOSITION_EVALUATION",
    "templateKey": "TPL_COMPOSITION_VALUE_DIRECT"
  },
  {
    "id": 24,
    "sourceQid": "24",
    "sourceQuestionNo": "24",
    "displayNo": "24",
    "sourceOrdinal": 24,
    "points": 5.0,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-02",
    "subUnitKey": "H15-SB-02-PROOF",
    "conceptClusterKey": "H15-SB-02-PROOF",
    "category": "명제",
    "tags": [
      "산술평균과 기하평균",
      "최솟값"
    ],
    "content": "[서술형 4] 실수 $x$에 대하여 $2x^2+\\dfrac{9}{2x^2+1}$의 최솟값과 그때의 $x^2$의 값을 구하시오. [5점]",
    "choices": [],
    "answer": "최솟값 $5$, $x^2=1$",
    "solution": "주어진 식을 변형하면\n$$2x^2+\\dfrac{9}{2x^2+1}=(2x^2+1)+\\dfrac{9}{2x^2+1}-1$$\n이다. 실수 $x$에 대하여 $2x^2+1>0$이므로 산술평균과 기하평균의 관계에 의하여\n$$(2x^2+1)+\\dfrac{9}{2x^2+1}-1\\ge 2\\sqrt{(2x^2+1)\\cdot\\dfrac{9}{2x^2+1}}-1=2\\times 3-1=5$$\n이다. 등호는 $2x^2+1=\\dfrac{9}{2x^2+1}$, 즉 $(2x^2+1)^2=9$일 때 성립하고 $2x^2+1>0$이므로\n$$2x^2+1=3 \\implies 2x^2=2 \\implies x^2=1$$\n이다. 따라서 최솟값은 $5$, 그때의 $x^2$의 값은 $1$이다.",
    "questionPlan": {
      "reason": "분모와 같은 일차식 2x^2+1을 억지로 만들어 산술·기하 평균을 적용하고 등호 조건 x^2을 구하는 순수 부등식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "+1과 -1 보정으로 (2x^2+1)+9/(2x^2+1)-1 꼴을 만들고 등호 조건 (2x^2+1)^2=9를 푸는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분모 상수항과 $x^2$ 계수를 $2x^2+1$로 재설계해 $+1, -1$ 변형과 정수 해 $x^2=1$을 구하게 했다.",
    "primaryMethod": "식을 $(2x^2+1)+\\dfrac{9}{2x^2+1}-1$로 변형하고 산술평균·기하평균의 관계를 적용한다.",
    "decisiveStep": "등호 조건 $2x^2+1=3$에서 $x^2=1$과 최솟값 $5$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-099",
    "problemTypeKey": "PT_ABSOLUTE_INEQUALITY_PROOF",
    "templateKey": null
  }
];
