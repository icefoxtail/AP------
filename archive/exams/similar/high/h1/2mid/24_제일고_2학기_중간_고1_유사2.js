window.examTitle = "24_제일고_2학기_중간_고1_유사2";
window.examDisplayTitle = "2024 제일고 2학기 중간고사 고1 수학 유사2";
window.examMeta = {
  "stem": "24_제일고_2학기_중간_고1_유사2",
  "sourceArchiveFile": "original/high/h1/2mid/24_제일고_2학기_중간_고1_기출.js",
  "examFolder": "2mid",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 22,
  "totalScore": 100.0,
  "ans_seq": [
    4,
    3,
    4,
    2,
    5,
    4,
    2,
    3,
    4,
    1,
    5,
    1,
    1,
    2,
    5,
    5,
    3,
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
    "points": 4.0,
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
    "content": "두 집합 $A=\\{\\varnothing, 1, \\{2\\}\\}$, $B=\\{\\{1\\}, \\{1, 2\\}, 3\\}$에 대하여 다음 중 옳은 것은? [4.0점]",
    "choices": [
      "$\\{1\\}\\in A$",
      "$\\{1, 2\\}\\subset A$",
      "$\\varnothing\\in B$",
      "$\\{\\varnothing, \\{2\\}\\}\\subset A$",
      "$\\{\\{1, 2\\}\\}\\in B$"
    ],
    "answer": "④",
    "solution": "집합 $A$의 원소는 $\\varnothing, 1, \\{2\\}$이고, 집합 $B$의 원소는 $\\{1\\}, \\{1, 2\\}, 3$이다.\n① $\\{1\\}$은 $A$의 부분집합이므로 $\\{1\\}\\subset A$이다.\n② $2\\notin A$이므로 $\\{1, 2\\}\\not\\subset A$이다.\n③ $\\varnothing$은 $B$의 원소가 아니므로 $\\varnothing\\notin B$이다.\n④ $\\varnothing\\in A$이고 $\\{2\\}\\in A$이므로 $\\{\\varnothing, \\{2\\}\\}\\subset A$는 옳다.\n⑤ $\\{1, 2\\}\\in B$이므로 $\\{\\{1, 2\\}\\}\\subset B$이다.\n따라서 옳은 것은 ④이다.",
    "questionPlan": {
      "reason": "공집합과 집합을 원소로 갖는 두 집합에서 원소·부분집합 기호의 참·거짓을 판별하는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "집합 A, B의 원소를 나열해 각 선지의 포함 여부를 확인하는 순수 논리 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "옳지 않은 것 고르기에서 옳은 것 고르기로 전환하고 공집합 원소 $\\varnothing$과 중첩 집합을 도입했다.",
    "primaryMethod": "$A$의 원소 $\\varnothing, 1, \\{2\\}$와 $B$의 원소 $\\{1\\}, \\{1,2\\}, 3$을 구분한다.",
    "decisiveStep": "$\\varnothing\\in A$이고 $\\{2\\}\\in A$이므로 $\\{\\varnothing, \\{2\\}\\}\\subset A$가 참임을 판별한다.",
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
    "category": "집합",
    "tags": [
      "집합의 연산법칙",
      "항등식"
    ],
    "content": "전체집합 $U$의 두 부분집합 $A$, $B$에 대하여 다음 중 항상 옳다고 할 수 없는 것은? [4.1점]",
    "choices": [
      "$(A-B)\\cup(A\\cap B)=A$",
      "$A\\cap(A^C\\cup B)=A\\cap B$",
      "$(A\\cup B)-B=A$",
      "$(A-B)^C\\cap A=A\\cap B$",
      "$A\\cup(A^C\\cap B)=A\\cup B$"
    ],
    "answer": "③",
    "solution": "① $(A-B)\\cup(A\\cap B)=(A\\cap B^C)\\cup(A\\cap B)=A\\cap(B^C\\cup B)=A\\cap U=A$ (참)\n② $A\\cap(A^C\\cup B)=(A\\cap A^C)\\cup(A\\cap B)=\\varnothing\\cup(A\\cap B)=A\\cap B$ (참)\n③ $(A\\cup B)-B=(A\\cup B)\\cap B^C=(A\\cap B^C)\\cup(B\\cap B^C)=A-B$이므로 $A\\cap B\\ne\\varnothing$이면 $A$와 다르다. (거짓)\n④ $(A-B)^C\\cap A=(A^C\\cup B)\\cap A=(A^C\\cap A)\\cup(B\\cap A)=A\\cap B$ (참)\n⑤ $A\\cup(A^C\\cap B)=(A\\cup A^C)\\cap(A\\cup B)=U\\cap(A\\cup B)=A\\cup B$ (참)\n따라서 항상 옳다고 할 수 없는 것은 ③이다.",
    "questionPlan": {
      "reason": "집합의 연산법칙과 드모르간·분배법칙을 적용해 항상 성립하지 않는 등식을 찾는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "분배법칙과 차집합 성질로 각 선지를 정리해 (A∪B)-B=A-B임을 보이는 순수 집합 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 기본 성질 판별에서 분배법칙과 차집합·여집합이 결합된 연산 등식 판별로 격상했다.",
    "primaryMethod": "차집합 $X-Y=X\\cap Y^C$와 분배법칙으로 각 선지를 간단히 한다.",
    "decisiveStep": "③의 좌변이 $A-B$가 되어 $A\\cap B\\ne\\varnothing$일 때 $A$와 다름을 확인한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-091",
    "problemTypeKey": "PT_SET_OPERATION_LAW",
    "templateKey": "TPL_OPERATION_LAW_JUDGMENT"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 4.2,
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
      "서로소",
      "동치 조건"
    ],
    "content": "전체집합 $U$의 공집합이 아닌 두 부분집합 $A$, $B$에 대하여 다음 중 나머지 넷과 의미가 다른 하나는? [4.2점]",
    "choices": [
      "$A\\subset B^C$",
      "$A-B=A$",
      "$B-A=B$",
      "$A^C\\cup B^C=\\varnothing$",
      "$(A\\cup B)-(A\\cap B)=A\\cup B$"
    ],
    "answer": "④",
    "solution": "① $A\\subset B^C\\iff A\\cap B=\\varnothing$\n② $A-B=A\\iff A\\cap B=\\varnothing$\n③ $B-A=B\\iff A\\cap B=\\varnothing$\n④ $A^C\\cup B^C=(A\\cap B)^C=\\varnothing\\iff A\\cap B=U\\iff A=U\\text{이고 }B=U$\n⑤ $(A\\cup B)-(A\\cap B)=A\\cup B\\iff A\\cap B=\\varnothing$\n따라서 나머지 넷은 모두 두 집합 $A$, $B$가 서로소($A\\cap B=\\varnothing$)임을 뜻하지만, ④만 다르다.",
    "questionPlan": {
      "reason": "두 집합이 서로소일 동치 조건 네 개와 전체집합 조건 한 개를 구별하는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "각 식을 A∩B=∅ 또는 A∩B=U와 동치 변형해 다른 하나를 가려내는 순수 논리 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$A\\subset B$ 동치 판별에서 서로소($A\\cap B=\\varnothing$) 동치 판별로 핵심 관계를 전환했다.",
    "primaryMethod": "각 선지를 교집합 $A\\cap B$에 대한 조건으로 동치 변형한다.",
    "decisiveStep": "④만 $A\\cap B=U$를 뜻해 나머지 넷($A\\cap B=\\varnothing$)과 다름을 판별한다.",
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
      "드모르간 법칙",
      "원소의 개수"
    ],
    "content": "전체집합 $U$의 두 부분집합 $A$, $B$에 대하여 $n(U)=30$, $n(A)=17$, $n(B)=14$, $n(A^C\\cap B^C)=6$일 때, $n(A-B)+n(B-A)$의 값은? [4.4점]",
    "choices": [
      "$15$",
      "$17$",
      "$19$",
      "$21$",
      "$24$"
    ],
    "answer": "②",
    "solution": "드모르간 법칙에 의하여 $A^C\\cap B^C=(A\\cup B)^C$이므로\n$$n(A\\cup B)=n(U)-n((A\\cup B)^C)=30-6=24$$\n이다. 따라서\n$$n(A\\cap B)=n(A)+n(B)-n(A\\cup B)=17+14-24=7$$\n이므로 구하는 값은\n$$n(A-B)+n(B-A)=n(A\\cup B)-n(A\\cap B)=24-7=17$$",
    "questionPlan": {
      "reason": "여집합 교집합의 원소 개수를 이용해 대칭차집합의 원소 개수를 구하는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "드모르간 법칙으로 n(A∪B)=24를 구하고 n(A∩B)=7을 빼는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합집합 개수만 묻던 구조에서 여집합 교집합 조건을 통해 대칭차집합의 원소 개수 $n(A-B)+n(B-A)$를 구하게 했다.",
    "primaryMethod": "$n(A^C\\cap B^C)=n((A\\cup B)^C)$로부터 $n(A\\cup B)=24$를 구한다.",
    "decisiveStep": "$n(A\\cap B)=7$을 구한 뒤 $n(A\\cup B)-n(A\\cap B)=17$을 계산한다.",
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
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-SYSTEM_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-SYSTEM_INEQUALITY",
    "category": "부등식",
    "tags": [
      "연립부등식",
      "절댓값 부등식"
    ],
    "content": "연립부등식 $\\begin{cases}x^2-3x-10\\le 0\\\\ |x-1|>1\\end{cases}$을 만족시키는 모든 정수 $x$의 값의 합은? [4.4점]",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "⑤",
    "solution": "첫 번째 부등식 $x^2-3x-10=(x-5)(x+2)\\le 0$에서\n$$-2\\le x\\le 5$$\n이다. 두 번째 부등식 $|x-1|>1$에서 $x-1<-1$ 또는 $x-1>1$이므로\n$$x<0\\quad \\text{또는}\\quad x>2$$\n이다. 두 부등식의 공통 범위는\n$$-2\\le x<0\\quad \\text{또는}\\quad 2<x\\le 5$$\n이므로 이를 만족시키는 정수 $x$는 $-2, -1, 3, 4, 5$이다.\n따라서 모든 정수 $x$의 값의 합은\n$$(-2)+(-1)+3+4+5=9$$",
    "questionPlan": {
      "reason": "이차부등식과 절댓값 부등식을 연립해 정수 해의 합을 구하는 순수 부등식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "각 부등식의 해집합을 구하고 교집합에서 정수 해 5개를 추려 더하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 이차연립부등식에서 이차부등식과 절댓값 부등식의 연립 형태로 식의 구성을 발전시켰다.",
    "primaryMethod": "$-2\\le x\\le 5$와 $x<0$ 또는 $x>2$의 공통 범위를 구한다.",
    "decisiveStep": "공통 범위에 속하는 정수 $-2, -1, 3, 4, 5$를 모두 더해 $9$를 얻는다.",
    "crossConceptKeys": [
      "CC_ABS_INEQ"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-046",
    "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
    "templateKey": "TPL_H1_LINEAR_INEQUALITY_PARAMETER_INTEGER"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 4.5,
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
    "category": "부등식",
    "tags": [
      "절댓값 부등식",
      "정수 해의 개수"
    ],
    "content": "부등식 $|x+2|+|x-4|\\le k$를 만족시키는 정수 $x$의 개수가 $11$이 되도록 하는 자연수 $k$의 최솟값은? [4.5점]",
    "choices": [
      "$7$",
      "$8$",
      "$9$",
      "$10$",
      "$11$"
    ],
    "answer": "④",
    "solution": "$f(x)=|x+2|+|x-4|$라 하면\n(1) $-2\\le x\\le 4$일 때: $f(x)=(x+2)-(x-4)=6$이므로 정수 $x$는 $-2, -1, 0, 1, 2, 3, 4$의 $7$개이다.\n(2) $x>4$일 때: $f(x)=2x-2$이므로 $f(5)=8$, $f(6)=10$, $f(7)=12$이다.\n(3) $x<-2$일 때: $f(x)=-2x+2$이므로 $f(-3)=8$, $f(-4)=10$, $f(-5)=12$이다.\n따라서 $k=8$ 또는 $k=9$이면 정수 해는 $-3, -2, \\dots, 5$의 $9$개이고, $k=10$이면 $-4, -3, \\dots, 6$의 $11$개가 된다.\n그러므로 자연수 $k$의 최솟값은 $10$이다.",
    "questionPlan": {
      "reason": "두 절댓값의 합 부등식에서 정수 해의 개수가 11개가 되는 자연수 상한 k의 최솟값을 역산하는 순수 부등식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "세 구간으로 나누어 정수점에서의 함숫값을 구해 개수가 11이 되는 k=10을 찾는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 부등식의 정수 개수를 세던 문제에서 정수 개수가 $11$이 되도록 하는 자연수 $k$의 최솟값 역산으로 전환했다.",
    "primaryMethod": "구간 $-2\\le x\\le 4$, $x>4$, $x<-2$에서 $|x+2|+|x-4|$의 정수점 값을 조사한다.",
    "decisiveStep": "$-4\\le x\\le 6$이 포함될 때 정수 $11$개가 되므로 $k\\ge 10$을 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-050",
    "problemTypeKey": "PT_ABSOLUTE_INEQUALITY_EXTREMUM",
    "templateKey": "TPL_CAUCHY_MINIMUM"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 4.6,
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
      "부분집합의 개수",
      "약수"
    ],
    "content": "전체집합 $U=\\{x\\mid x\\text{는 }12\\text{의 양의 약수}\\}$의 두 부분집합 $A$, $X$에 대하여 다음 조건을 만족시키는 집합 $X$의 개수는? [4.6점]<br>(가) $A=\\{x\\mid x\\text{는 }6\\text{의 양의 약수}\\}$<br>(나) $n(A\\cap X)=3$이고 $X\\not\\subset A$이다.",
    "choices": [
      "$8$",
      "$12$",
      "$16$",
      "$20$",
      "$24$"
    ],
    "answer": "②",
    "solution": "$U=\\{1, 2, 3, 4, 6, 12\\}$, $A=\\{1, 2, 3, 6\\}$이므로 $U-A=\\{4, 12\\}$이다.\n조건 (나)에서 $n(A\\cap X)=3$이므로 $X$는 $A$의 원소 $4$개 중 $3$개를 포함해야 하며 그 선택의 수는 $\\binom{4}{3}=4$가지이다.\n또한 $X\\not\\subset A$이려면 $X$가 $U-A=\\{4, 12\\}$의 원소 중 적어도 하나를 포함해야 하므로 그 경우의 수는 $2^2-1=3$가지이다.\n따라서 구하는 집합 $X$의 개수는\n$$4\\times 3=12$$",
    "questionPlan": {
      "reason": "교집합 크기 조건과 비포함 조건을 동시에 만족시키는 부분집합 X의 개수를 구하는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "A의 원소 선택 4가지와 U-A에서의 공집합 제외 선택 3가지를 곱하는 순수 조합·집합 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$n(A-X)=1$ 단일 조건에서 $n(A\\cap X)=3$과 $X\\not\\subset A$의 복합 조건으로 발전시켰다.",
    "primaryMethod": "$A$와 $U-A$로 원소를 분리해 $n(A\\cap X)=3$이 되는 경우와 $X\\not\\subset A$가 되는 경우를 센다.",
    "decisiveStep": "두 선택 수 $4$와 $3$을 곱해 $12$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NOT_SUBSET"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-083",
    "problemTypeKey": "PT_SUBSET_COUNT",
    "templateKey": "TPL_SUBSET_COUNT_POWERSET_BASIC"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4.7,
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
    "category": "부등식",
    "tags": [
      "이차부등식",
      "부분집합"
    ],
    "content": "두 집합 $A=\\{x\\mid x^2-2kx+k^2-1<0\\}$, $B=\\{x\\mid -1<x<6\\}$에 대하여 $A\\subset B$를 만족시키는 정수 $k$의 개수는? [4.7점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "③",
    "solution": "$x^2-2kx+k^2-1=(x-(k-1))(x-(k+1))<0$이므로\n$$A=\\{x\\mid k-1<x<k+1\\}$$\n이다. $A\\subset B$가 성립하려면\n$$-1\\le k-1 \\quad \\text{이고} \\quad k+1\\le 6$$\n이어야 하므로 $0\\le k\\le 5$이다.\n따라서 정수 $k$는 $0, 1, 2, 3, 4, 5$의 $6$개이다.",
    "questionPlan": {
      "reason": "인수분해되는 이차부등식의 해집합이 주어진 열린구간에 포함되도록 하는 정수 k의 개수를 구하는 순수 부등식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "해집합 (k-1, k+1)의 양 끝점이 (-1, 6) 안에 들어갈 부등식을 세워 정수 개수를 세는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근의 위치 조건에서 인수분해되는 열린구간 $(k-1, k+1)\\subset (-1, 6)$의 양 끝 경계 판정 구조로 변형했다.",
    "primaryMethod": "$A=\\{x\\mid k-1<x<k+1\\}$로 인수분해해 구간 포함 조건을 세운다.",
    "decisiveStep": "$-1\\le k-1$과 $k+1\\le 6$에서 $0\\le k\\le 5$인 정수 $6$개를 구한다.",
    "crossConceptKeys": [
      "CC_SET_INCLUSION"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-047",
    "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
    "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.8,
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
      "원소의 합",
      "진위 판별"
    ],
    "content": "전체집합 $U=\\{1, 2, 3, \\cdots, 10\\}$의 각 부분집합 $X$에 대하여 $S(X)$를 $X$의 모든 원소의 합이라 하고 $S(\\varnothing)=0$으로 정한다. $U$의 공집합이 아닌 두 부분집합 $A$, $B$에 대하여 다음 &lt;보기&gt;에서 옳은 것만을 있는 대로 고른 것은? [4.8점]<br>ㄱ. $S(A\\cup B)=S(A)+S(B)-S(A\\cap B)$<br>ㄴ. $S(A)=S(B)$이면 $n(A)=n(B)$이다.<br>ㄷ. $A\\subset B$이면 $S(B-A)=S(B)-S(A)$이다.",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "④",
    "solution": "ㄱ. $A\\cup B$의 원소의 합은 $A$와 $B$의 원소의 합에서 중복되어 더해진 $A\\cap B$의 원소의 합을 뺀 것과 같으므로 $S(A\\cup B)=S(A)+S(B)-S(A\\cap B)$는 참이다.\nㄴ. 반례로 $A=\\{1, 2\\}$, $B=\\{3\\}$이면 $S(A)=S(B)=3$이지만 $n(A)=2\\ne 1=n(B)$이므로 거짓이다.\nㄷ. $A\\subset B$이면 $B=A\\cup(B-A)$이고 $A\\cap(B-A)=\\varnothing$이므로 $S(B)=S(A)+S(B-A)$, 즉 $S(B-A)=S(B)-S(A)$는 참이다.\n따라서 옳은 것은 ㄱ, ㄷ이다.",
    "questionPlan": {
      "reason": "부분집합의 원소 합 함수 S(A)에 대한 연산 성질과 원소 개수 명제의 참·거짓을 판별하는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "포함·배제 원리와 반례 {1,2}, {3}을 통해 ㄱ, ㄷ이 참이고 ㄴ이 거짓임을 보이는 순수 논리 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원소 합 선지 구성에서 포함·배제($S(A\\cup B)$)와 원소 개수 역명제 반례, 차집합 성질로 선지를 전면 교체했다.",
    "primaryMethod": "포함·배제 원리와 차집합의 서로소 분할을 이용해 ㄱ, ㄷ의 참을 확인한다.",
    "decisiveStep": "ㄴ에 대해 $S(\\{1,2\\})=S(\\{3\\})=3$인 반례를 들어 거짓임을 판별한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONEMPTY_SUBSET"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-091",
    "problemTypeKey": "PT_SET_OPERATION_LAW",
    "templateKey": "TPL_OPERATION_LAW_JUDGMENT"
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
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-FUNCTION_RELATION",
    "conceptClusterKey": "H15-SB-03-FUNCTION_RELATION",
    "category": "함수",
    "tags": [
      "함수의 정의",
      "공역과 치역"
    ],
    "content": "두 집합 $X=\\{-1, 0, 1, 2\\}$, $Y=\\{-1, 0, 1, 2, 3\\}$에 대하여 다음 중 $X$에서 $Y$로의 함수가 아닌 것은? (단, $[x]$는 $x$보다 크지 않은 최대 정수이다.) [4.1점]",
    "choices": [
      "$f(x)=x^2-2$",
      "$g(x)=|x|-1$",
      "$h(x)=[x]+1$",
      "$k(x)=\\begin{cases}x+1&(x\\ge 0)\\\\ -x&(x<0)\\end{cases}$",
      "$t(x)=2-|x|$"
    ],
    "answer": "①",
    "solution": "① $f(0)=0^2-2=-2\\notin Y$이므로 $X$에서 $Y$로의 함수가 아니다.\n② $g(-1)=0, g(0)=-1, g(1)=0, g(2)=1$이므로 모두 $Y$의 원소이다.\n③ $h(-1)=0, h(0)=1, h(1)=2, h(2)=3$이므로 모두 $Y$의 원소이다.\n④ $k(-1)=1, k(0)=1, k(1)=2, k(2)=3$이므로 모두 $Y$의 원소이다.\n⑤ $t(-1)=1, t(0)=2, t(1)=1, t(2)=0$이므로 모두 $Y$의 원소이다.\n따라서 함수가 아닌 것은 ①이다.",
    "questionPlan": {
      "reason": "유한 정의역 X의 각 원소가 공역 Y에 대응되는지 확인해 함수가 아닌 식을 찾는 순수 함수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "정의역 네 원소를 대입해 공역 Y에서 벗어나는 함숫값 f(0)=-2를 찾는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "함수인 것 고르기에서 함수가 아닌 것 고르기로 극성을 바꾸고 정의역 원소별 치역을 재설계했다.",
    "primaryMethod": "정의역 $X=\\{-1, 0, 1, 2\\}$의 원소를 각 식에 대입해 공역 $Y$에 속하는지 확인한다.",
    "decisiveStep": "①에서 $f(0)=-2\\notin Y$임을 확인한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-100",
    "problemTypeKey": "PT_FUNCTION_DEFINITION_JUDGMENT",
    "templateKey": "TPL_FUNCTION_JUDGMENT_MAPPING"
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
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-FUNCTION_RELATION",
    "conceptClusterKey": "H15-SB-03-FUNCTION_RELATION",
    "category": "함수",
    "tags": [
      "일대일함수",
      "함수의 개수"
    ],
    "content": "두 집합 $X=\\{1, 2, 3, 4\\}$, $Y=\\{1, 2, 3, 4, 5, 6\\}$에 대하여 다음 조건을 모두 만족시키는 함수 $f: X\\to Y$의 개수는? [4.2점]<br>(가) $x_1\\ne x_2$이면 $f(x_1)\\ne f(x_2)$이다.<br>(나) $f(1)+f(2)=7$이다.<br>(다) $f(3)<f(4)$이다.",
    "choices": [
      "$12$",
      "$18$",
      "$24$",
      "$30$",
      "$36$"
    ],
    "answer": "⑤",
    "solution": "조건 (가)에 의해 $f$는 일대일함수이다.\n조건 (나)에서 $f(1)+f(2)=7$을 만족시키는 서로 다른 두 원소의 순서쌍 $(f(1), f(2))$는\n$$(1, 6),\\ (6, 1),\\ (2, 5),\\ (5, 2),\\ (3, 4),\\ (4, 3)$$\n의 $6$가지이다.\n각 경우에 대하여 $Y$의 남은 $4$개의 원소 중 $2$개를 선택하여 작은 값을 $f(3)$에, 큰 값을 $f(4)$에 대응시키면 조건 (다)를 만족시키므로 그 경우의 수는 $\\binom{4}{2}=6$가지이다.\n따라서 구하는 함수 $f$의 개수는\n$$6\\times 6=36$$",
    "questionPlan": {
      "reason": "일대일함수 조건과 두 함숫값의 합 조건, 나머지 함숫값의 대소 조건을 결합해 함수 개수를 구하는 순수 함수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "f(1)+f(2)=7인 6쌍 각각에 대해 남은 4개 중 2개를 뽑아 순서 고정하는 순수 조합 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$f(3)$ 고정 조건을 $f(1)+f(2)=7$의 합 조건과 $f(3)<f(4)$의 순서 조건으로 전환했다.",
    "primaryMethod": "$f(1)+f(2)=7$인 순서쌍 $6$가지를 구하고 남은 $4$개 원소에서 $f(3)<f(4)$가 되도록 $2$개를 고른다.",
    "decisiveStep": "$6\\times \\binom{4}{2}=36$을 계산한다.",
    "crossConceptKeys": [
      "CC_COMBINATION"
    ],
    "conditionKeys": [
      "COND_INJECTIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-106",
    "problemTypeKey": "PT_ONE_TO_ONE_BIJECTION",
    "templateKey": "TPL_BIJECTION_JUDGMENT_CONDITION"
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
    "content": "함수 $f(x)=\\begin{cases}x+2&(x<6)\\\\ x-4&(x\\ge 6)\\end{cases}$에 대하여 $f^1=f$, $f^2=f\\circ f$, $\\cdots$, $f^{n+1}=f\\circ f^n$으로 정의할 때, $f(1)+f^2(1)+f^3(1)+\\cdots+f^k(1)=98$을 만족시키는 자연수 $k$의 값은? [4.3점]",
    "choices": [
      "$20$",
      "$21$",
      "$22$",
      "$23$",
      "$24$"
    ],
    "answer": "①",
    "solution": "$1$부터 차례로 합성한 함숫값을 구하면\n$$f(1)=1+2=3$$\n$$f^2(1)=f(3)=3+2=5$$\n$$f^3(1)=f(5)=5+2=7$$\n$$f^4(1)=f(7)=7-4=3$$\n이므로 $f^n(1)$의 값은 $3, 5, 7$이 주기 $3$으로 반복된다.\n한 주기의 합은 $3+5+7=15$이고 $98=15\\times 6+8=15\\times 6+(3+5)$이므로\n$$k=3\\times 6+2=20$$",
    "questionPlan": {
      "reason": "조각함수의 반복 합성을 통해 주기 3 순환 수열을 찾고 합이 98이 되는 항수 k를 구하는 순수 함수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "f(1)=3, f^2(1)=5, f^3(1)=7, f^4(1)=3의 주기를 확인하고 몫과 나머지로 k=20을 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차 대칭함수($-x+c$)의 주기 $2$ 구조에서 조각함수의 주기 $3$ 순환 구조로 발전시켰다.",
    "primaryMethod": "$f(1), f^2(1), f^3(1), f^4(1)$을 계산해 주기 $3$의 순환 $(3, 5, 7)$을 찾는다.",
    "decisiveStep": "$98=15\\times 6+(3+5)$에서 $k=3\\times 6+2=20$을 구한다.",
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
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.4,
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
    "category": "함수",
    "tags": [
      "합성함수",
      "역함수"
    ],
    "content": "집합 $X=\\{1, 2, 3, 4, 5\\}$에서 $X$로의 두 일대일대응 $f$, $g$가<br>$$f(1)=3,\\ f(2)=5,\\ f(3)=1,\\ f(4)=2,\\ f(5)=4$$<br>$$g(1)=2,\\ g(2)=4,\\ g(3)=5,\\ g(4)=3,\\ g(5)=1$$<br>을 만족시킬 때, 다음 중 옳은 것은? [4.4점]",
    "choices": [
      "$(f\\circ g)^{-1}(5)=1$",
      "$(g\\circ f)(3)=4$",
      "$(f\\circ f)(2)=1$",
      "$(g^{-1}\\circ f)(4)=3$",
      "$(f\\circ g\\circ f)(1)=2$"
    ],
    "answer": "①",
    "solution": "① $(f\\circ g)^{-1}(5)=g^{-1}(f^{-1}(5))=g^{-1}(2)=1$ (참)\n② $(g\\circ f)(3)=g(f(3))=g(1)=2\\ne 4$ (거짓)\n③ $(f\\circ f)(2)=f(f(2))=f(5)=4\\ne 1$ (거짓)\n④ $(g^{-1}\\circ f)(4)=g^{-1}(f(4))=g^{-1}(2)=1\\ne 3$ (거짓)\n⑤ $(f\\circ g\\circ f)(1)=f(g(f(1)))=f(g(3))=f(5)=4\\ne 2$ (거짓)\n따라서 옳은 것은 ①이다.",
    "questionPlan": {
      "reason": "두 일대일대응의 대응표를 바탕으로 합성함수와 역합성함수의 함숫값 참·거짓을 판별하는 순수 함수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "합성함수 역함수 성질 (f∘g)^-1=g^-1∘f^-1과 순차 대입으로 각 선지를 계산하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "옳지 않은 것 고르기에서 옳은 것 고르기로 전환하고 $3$중 합성 및 $(f\\circ g)^{-1}$ 성질을 포함시켰다.",
    "primaryMethod": "$(f\\circ g)^{-1}=g^{-1}\\circ f^{-1}$와 대응표를 이용해 각 선지의 함숫값을 계산한다.",
    "decisiveStep": "①에서 $f^{-1}(5)=2$, $g^{-1}(2)=1$로 참임을 확인한다.",
    "crossConceptKeys": [
      "CC_INV_FUNC"
    ],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-102",
    "problemTypeKey": "PT_COMPOSITION_EVALUATION",
    "templateKey": "TPL_COMPOSITION_VALUE_DIRECT"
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
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-FUNCTION_RELATION",
    "conceptClusterKey": "H15-SB-03-FUNCTION_RELATION",
    "category": "함수",
    "tags": [
      "서로 같은 함수",
      "정의역"
    ],
    "content": "두 함수 $f(x)=x^3-3x^2+5$, $g(x)=2x^2-6x+5$에 대하여 정의역이 $X$일 때 두 함수 $f$와 $g$가 서로 같도록 하는 공집합이 아닌 집합 $X$의 개수는? [4.5점]",
    "choices": [
      "$3$",
      "$7$",
      "$8$",
      "$15$",
      "$16$"
    ],
    "answer": "②",
    "solution": "두 함수 $f$, $g$가 서로 같으려면 정의역 $X$의 모든 원소 $x$에 대하여 $f(x)=g(x)$이어야 한다.\n$$x^3-3x^2+5=2x^2-6x+5$$\n$$x^3-5x^2+6x=0 \\implies x(x-2)(x-3)=0$$\n따라서 $x=0, 2, 3$이다.\n집합 $X$는 $\\{0, 2, 3\\}$의 공집합이 아닌 부분집합이어야 하므로 구하는 집합 $X$의 개수는\n$$2^3-1=7$$",
    "questionPlan": {
      "reason": "삼차함수와 이차함수가 정의역 X 위에서 서로 같은 함수가 되도록 하는 비공집합 정의역의 개수를 구하는 순수 함수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "f(x)=g(x) 방정식을 인수분해해 근 0, 2, 3을 찾고 공집합 제외 부분집합 수 2^3-1을 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "항등함수 $f(x)=x$ 조건에서 두 다항함수가 서로 같아지는($f(x)=g(x)$) 정의역 $X$ 개수 구하기로 전환했다.",
    "primaryMethod": "$f(x)=g(x)$에서 $x(x-2)(x-3)=0$의 해 $\\{0, 2, 3\\}$을 구한다.",
    "decisiveStep": "원소 $3$개인 집합의 공집합이 아닌 부분집합 개수 $2^3-1=7$을 구한다.",
    "crossConceptKeys": [
      "CC_POLY_EQ"
    ],
    "conditionKeys": [
      "COND_NONEMPTY_DOMAIN"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-100",
    "problemTypeKey": "PT_FUNCTION_DEFINITION_JUDGMENT",
    "templateKey": "TPL_FUNCTION_JUDGMENT_MAPPING"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.6,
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
      "합성함수의 결합법칙",
      "역함수"
    ],
    "content": "세 일차함수 $f$, $g$, $h$에 대하여 $(f\\circ g)(x)=6x-1$, $(f\\circ (g\\circ h))(x)=12x+5$일 때, $h^{-1}(5)$의 값은? [4.6점]",
    "choices": [
      "$-2$",
      "$-1$",
      "$0$",
      "$1$",
      "$2$"
    ],
    "answer": "⑤",
    "solution": "합성함수의 결합법칙에 의하여 $(f\\circ(g\\circ h))(x)=((f\\circ g)\\circ h)(x)$이다.\n$(f\\circ g)(x)=6x-1$이므로\n$$((f\\circ g)\\circ h)(x)=6h(x)-1=12x+5$$\n$$6h(x)=12x+6 \\implies h(x)=2x+1$$\n$h^{-1}(5)=a$라 하면 $h(a)=5$이므로 $2a+1=5$, 즉 $a=2$이다.",
    "questionPlan": {
      "reason": "합성함수의 결합법칙으로 오른쪽 함수 h(x)를 구한 뒤 역함수 값을 계산하는 순수 함수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "f∘(g∘h)=(f∘g)∘h를 이용해 6h(x)-1=12x+5를 풀고 h^-1(5)를 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "왼쪽 함수 $f$를 구하던 구조에서 결합법칙을 이용해 오른쪽 함수 $h$와 $h^{-1}(5)$를 구하도록 방향을 바꾸었다.",
    "primaryMethod": "결합법칙 $f\\circ(g\\circ h)=(f\\circ g)\\circ h$를 적용해 $6h(x)-1=12x+5$를 세운다.",
    "decisiveStep": "$h(x)=2x+1$을 구한 뒤 $2a+1=5$에서 $h^{-1}(5)=2$를 얻는다.",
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
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-COMPOSITE_FUNCTION",
    "conceptClusterKey": "H15-SB-03-COMPOSITE_FUNCTION",
    "category": "함수",
    "tags": [
      "절댓값 함수",
      "합성함수 방정식"
    ],
    "content": "실수 전체의 집합에서 정의된 함수 $f(x)=|x-4|$에 대하여 방정식 $f(f(x))=2$를 만족시키는 모든 서로 다른 실근의 합은? [4.7점]",
    "choices": [
      "$8$",
      "$10$",
      "$12$",
      "$14$",
      "$16$"
    ],
    "answer": "⑤",
    "solution": "$f(f(x))=|f(x)-4|=2$이므로 $f(x)-4=2$ 또는 $f(x)-4=-2$, 즉\n$$f(x)=6 \\quad \\text{또는}\\quad f(x)=2$$\n이다.\n(1) $|x-4|=6$에서 $x-4=\\pm 6$이므로 $x=-2$ 또는 $x=10$\n(2) $|x-4|=2$에서 $x-4=\\pm 2$이므로 $x=2$ 또는 $x=6$\n따라서 서로 다른 네 실근은 $-2, 2, 6, 10$이고 그 합은\n$$(-2)+2+6+10=16$$",
    "questionPlan": {
      "reason": "절댓값 일차함수의 자기 합성 방정식 f(f(x))=2의 모든 실근의 합을 구하는 순수 함수·방정식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "바깥 절댓값부터 풀어 f(x)=6 또는 f(x)=2로 나눈 뒤 네 실근을 더해 16을 얻는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실근의 곱 대신 모든 서로 다른 실근의 합을 구하게 하여 대칭성 점검까지 유도했다.",
    "primaryMethod": "$|f(x)-4|=2$를 $f(x)=6$ 또는 $f(x)=2$로 분리한다.",
    "decisiveStep": "네 실근 $-2, 2, 6, 10$을 모두 구해 합 $16$을 계산한다.",
    "crossConceptKeys": [
      "CC_ABS_EQ"
    ],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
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
    "points": 4.7,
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
      "역함수의 성질",
      "교점의 개수"
    ],
    "content": "함수 $f(x)=\\begin{cases}x^2+2&(x\\ge 0)\\\\ 2x+2&(x<0)\\end{cases}$에 대하여 다음 &lt;보기&gt;에서 옳은 것만을 있는 대로 고른 것은? [4.7점]<br>ㄱ. $f(f(0))=6$<br>ㄴ. $f^{-1}(-4)=-3$<br>ㄷ. $(f\\circ f)^{-1}(11)=1$<br>ㄹ. 함수 $y=f(x)$의 그래프와 그 역함수 $y=f^{-1}(x)$의 그래프의 교점은 $2$개이다.",
    "choices": [
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ",
      "ㄱ, ㄷ, ㄹ",
      "ㄱ, ㄴ, ㄷ, ㄹ"
    ],
    "answer": "③",
    "solution": "ㄱ. $f(0)=0^2+2=2$이므로 $f(f(0))=f(2)=2^2+2=6$이다. (참)\nㄴ. $x\\ge 0$일 때 $f(x)\\ge 2$이고 $x<0$일 때 $f(x)<2$이므로 $f^{-1}(-4)=k$라 하면 $k<0$이고 $2k+2=-4$, 즉 $k=-3$이다. (참)\nㄷ. $(f\\circ f)^{-1}(11)=b$라 하면 $f(f(b))=11$이다. $f(a)=11$인 $a$는 $a\\ge 0$에서 $a^2+2=11$, 즉 $a=3$이다. 다시 $f(b)=3$인 $b$는 $b\\ge 0$에서 $b^2+2=3$, 즉 $b=1$이다. (참)\nㄹ. $f(x)$는 실수 전체의 집합에서 증가하는 함수이므로 $y=f(x)$와 $y=f^{-1}(x)$의 교점은 직선 $y=x$ 위에서만 존재한다. $x\\ge 0$에서 $x^2+2=x$, 즉 $x^2-x+2=0$은 판별식 $D=1-8=-7<0$이므로 실근이 없고, $x<0$에서 $2x+2=x$는 $x=-2$의 $1$개만 존재한다. 따라서 교점은 $1$개이므로 거짓이다.\n그러므로 옳은 것은 ㄱ, ㄴ, ㄷ이다.",
    "questionPlan": {
      "reason": "구간별로 정의된 증가함수와 역함수의 함숫값 및 교점 개수를 판별하는 순수 함수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "구간 치역 분리로 역함수 값을 구하고 증가함수 성질로 y=x와의 교점 방정식 실근 개수를 판별하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선 $y=x$와 겹치는 무수히 많은 교점 대신 이차·일차 증가함수의 판별식 음수로 교점 $1$개를 가려내게 했다.",
    "primaryMethod": "치역 경계 $2$를 기준으로 역함수 값을 구하고, 증가함수 성질을 이용해 $f(x)=x$의 근을 구한다.",
    "decisiveStep": "ㄹ에서 $x^2-x+2=0$의 판별식이 음수여서 교점이 $(-2,-2)$ $1$개뿐임을 확인한다.",
    "crossConceptKeys": [
      "CC_QUAD_DISC"
    ],
    "conditionKeys": [
      "COND_INCREASING"
    ],
    "integrationPattern": "CASE_BRANCH",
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
    "points": 4.8,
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
      "부분집합"
    ],
    "content": "전체집합 $U=\\{1, 2, 3, 4\\}$의 공집합이 아닌 두 부분집합 $A$, $B$에 대하여 $A\\cap B=\\varnothing$이고 $A$에서 $B$로의 일대일대응이 존재하도록 하는 순서쌍 $(A, B)$의 개수는? [4.8점]",
    "choices": [
      "$18$",
      "$24$",
      "$30$",
      "$36$",
      "$42$"
    ],
    "answer": "①",
    "solution": "$A$에서 $B$로의 일대일대응이 존재하려면 $n(A)=n(B)=k$ ($k\\ge 1$)이어야 한다.\n또한 $A\\cap B=\\varnothing$이므로 $n(A)+n(B)=2k\\le 4$, 즉 $k=1$ 또는 $k=2$이다.\n(1) $k=1$일 때: $A$의 원소 $1$개를 고르는 경우의 수는 $\\binom{4}{1}=4$, 남은 $3$개 중 $B$의 원소 $1$개를 고르는 경우의 수는 $\\binom{3}{1}=3$이므로 $4\\times 3=12$개이다.\n(2) $k=2$일 때: $A$의 원소 $2$개를 고르는 경우의 수는 $\\binom{4}{2}=6$, 남은 $2$개 중 $B$의 원소 $2$개를 고르는 경우의 수는 $\\binom{2}{2}=1$이므로 $6\\times 1=6$개이다.\n따라서 구하는 순서쌍 $(A, B)$의 개수는 $12+6=18$이다.",
    "questionPlan": {
      "reason": "서로소 조건이 추가된 두 부분집합 사이에 일대일대응이 존재할 순서쌍 개수를 세는 순수 집합·함수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "n(A)=n(B)=k이고 2k<=4이므로 k=1, 2로 나누어 조합으로 계산하는 순수 조합 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 일대일대응 순서쌍 개수에 서로소 조건 $A\\cap B=\\varnothing$을 추가해 $2k\\le 4$ 케이스 분류로 재설계했다.",
    "primaryMethod": "$n(A)=n(B)=k$와 $A\\cap B=\\varnothing$에서 $k=1, 2$로 경우를 나눈다.",
    "decisiveStep": "$k=1$일 때 $12$개, $k=2$일 때 $6$개를 합해 $18$을 구한다.",
    "crossConceptKeys": [
      "CC_COMBINATION"
    ],
    "conditionKeys": [
      "COND_DISJOINT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-106",
    "problemTypeKey": "PT_ONE_TO_ONE_BIJECTION",
    "templateKey": "TPL_BIJECTION_JUDGMENT_CONDITION"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 4.0,
    "questionType": "서술형",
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
      "대칭차집합"
    ],
    "content": "서술형 1. 어느 반 학생 $32$명을 대상으로 국어와 수학 방과후수업 신청 여부를 조사하였다. 국어를 신청한 학생은 $18$명, 수학을 신청한 학생은 $15$명, 어느 과목도 신청하지 않은 학생은 $5$명일 때, 두 과목 중 한 과목만 신청한 학생 수를 구하는 과정을 서술하시오. [4점]",
    "choices": [],
    "answer": "$21$명",
    "solution": "반 전체 학생의 집합을 $U$, 국어를 신청한 학생의 집합을 $A$, 수학을 신청한 학생의 집합을 $B$라 하면\n$$n(U)=32,\\quad n(A)=18,\\quad n(B)=15,\\quad n((A\\cup B)^C)=5$$\n이다. 따라서 적어도 한 과목을 신청한 학생 수는\n$$n(A\\cup B)=n(U)-n((A\\cup B)^C)=32-5=27$$\n이고, 두 과목을 모두 신청한 학생 수는\n$$n(A\\cap B)=n(A)+n(B)-n(A\\cup B)=18+15-27=6$$\n이다. 그러므로 두 과목 중 한 과목만 신청한 학생 수는\n$$n(A-B)+n(B-A)=n(A\\cup B)-n(A\\cap B)=27-6=21\\text{(명)}$$",
    "questionPlan": {
      "reason": "두 과목 신청 조사에서 한 과목만 신청한 학생 수를 합집합과 교집합의 원소 개수로 구하는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "여집합으로 n(A∪B)=27을 구하고 n(A∩B)=6을 빼서 한 과목만 신청한 21명을 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "특정 한 과목만 선택한 학생 수 구하기에서 두 과목 중 정확히 한 과목만 선택한 학생 수 구하기로 목표를 확장했다.",
    "primaryMethod": "$n(A\\cup B)=32-5=27$과 $n(A\\cap B)=18+15-27=6$을 구한다.",
    "decisiveStep": "$n(A\\cup B)-n(A\\cap B)=21$명으로 한 과목만 신청한 학생 수를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-087",
    "problemTypeKey": "PT_SET_CARDINALITY",
    "templateKey": "TPL_OPERATION_CARDINALITY_COMPOSITE"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 5.0,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "category": "부등식",
    "tags": [
      "이차부등식",
      "가우스 기호"
    ],
    "content": "서술형 2. 부등식 $x^2-2[x]-3\\le 0$의 해를 구하는 과정을 서술하시오. (단, $[x]$는 $x$보다 크지 않은 최대 정수이다.) [5점]",
    "choices": [],
    "answer": "$-1\\le x\\le \\sqrt{7}$ 또는 $x=3$",
    "solution": "$[x]=n$ ($n$은 정수)라 하면 $n\\le x<n+1$이고 주어진 부등식은 $x^2\\le 2n+3$이다.\n(1) $n\\le -2$일 때: $2n+3\\le -1<0$이므로 $x^2\\le 2n+3$을 만족시키는 실수 $x$가 없다.\n(2) $n=-1$ ($-1\\le x<0$)일 때: $x^2\\le 1$이므로 $-1\\le x<0$이다.\n(3) $n=0$ ($0\\le x<1$)일 때: $x^2\\le 3$이므로 $0\\le x<1$이다.\n(4) $n=1$ ($1\\le x<2$)일 때: $x^2\\le 5$이므로 $1\\le x<2$이다.\n(5) $n=2$ ($2\\le x<3$)일 때: $x^2\\le 7$이므로 $2\\le x\\le \\sqrt{7}$이다.\n(6) $n=3$ ($3\\le x<4$)일 때: $x^2\\le 9$에서 $-3\\le x\\le 3$이므로 $x=3$이다.\n(7) $n\\ge 4$일 때: $x\\ge n\\ge 4$이므로 $x^2\\ge n^2>2n+3$이 되어 해가 없다.\n따라서 구하는 부등식의 해는\n$$-1\\le x\\le \\sqrt{7}\\quad \\text{또는}\\quad x=3$$",
    "questionPlan": {
      "reason": "가우스 기호 [x]가 포함된 이차부등식을 정수 구간별로 나누어 해집합을 구하는 순수 부등식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "[x]=n으로 두어 x^2<=2n+3을 만족하는 n=-1..3 구간을 모두 조사해 해를 합치는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$[x]$의 계수를 $-2$로 바꾸어 경계 정수 구간과 단독 해 $x=3$을 스스로 판별하도록 재설계했다.",
    "primaryMethod": "$[x]=n$으로 치환해 $n\\le x<n+1$과 $x^2\\le 2n+3$의 공통 범위를 조사한다.",
    "decisiveStep": "$n=-1, 0, 1, 2$에서 $-1\\le x\\le \\sqrt{7}$과 $n=3$에서 단독 점 $x=3$을 합쳐 답을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_FLOOR_FUNC"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-047",
    "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
    "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL"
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
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-INVERSE_FUNCTION",
    "conceptClusterKey": "H15-SB-03-INVERSE_FUNCTION",
    "category": "함수",
    "tags": [
      "합성함수",
      "역함수"
    ],
    "content": "서술형 3. 두 일차함수 $f(x)=2x-1$, $g(x)=-3x+4$에 대하여 $((f^{-1}\\circ g)^{-1}\\circ f)^{-1}(x)$를 구하는 과정을 서술하시오. [5점]",
    "choices": [],
    "answer": "$-\\dfrac{3}{4}x+\\dfrac{7}{4}$",
    "solution": "역함수의 성질 $(A\\circ B)^{-1}=B^{-1}\\circ A^{-1}$과 $(A^{-1})^{-1}=A$를 이용하면\n$$(f^{-1}\\circ g)^{-1}=g^{-1}\\circ f$$\n이므로\n$$((f^{-1}\\circ g)^{-1}\\circ f)^{-1}=(g^{-1}\\circ f\\circ f)^{-1}=f^{-1}\\circ f^{-1}\\circ g$$\n이다. $y=2x-1$을 $x$에 대하여 풀면 $x=\\dfrac{y+1}{2}$이므로 $f^{-1}(x)=\\dfrac{x+1}{2}$이다.\n따라서\n$$(f^{-1}\\circ g)(x)=f^{-1}(-3x+4)=\\dfrac{(-3x+4)+1}{2}=\\dfrac{-3x+5}{2}$$\n이고, 한 번 더 $f^{-1}$에 대입하면\n$$(f^{-1}\\circ f^{-1}\\circ g)(x)=f^{-1}\\left(\\dfrac{-3x+5}{2}\\right)=\\dfrac{\\dfrac{-3x+5}{2}+1}{2}=\\dfrac{-3x+7}{4}=-\\dfrac{3}{4}x+\\dfrac{7}{4}$$",
    "questionPlan": {
      "reason": "합성함수와 역함수의 성질을 반복 적용해 식을 간단히 한 뒤 두 일차함수로 최종 식을 구하는 순수 함수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "역함수 분배 법칙으로 f^-1∘f^-1∘g로 정리한 뒤 f^-1(x)를 두 번 대입하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기존 합성식 배열을 $((f^{-1}\\circ g)^{-1}\\circ f)^{-1}$로 바꾸어 $f^{-1}\\circ f^{-1}\\circ g$ 꼴로 정리하게 했다.",
    "primaryMethod": "$(f^{-1}\\circ g)^{-1}=g^{-1}\\circ f$와 역함수 성질로 식을 $f^{-1}\\circ f^{-1}\\circ g$로 단순화한다.",
    "decisiveStep": "$f^{-1}(x)=\\dfrac{x+1}{2}$을 구해 $g(x)=-3x+4$를 두 번 합성한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-104",
    "problemTypeKey": "PT_INVERSE_VALUE",
    "templateKey": "TPL_INVERSE_FUNCTION_FORM"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 6.0,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-FUNCTION_RELATION",
    "conceptClusterKey": "H15-SB-03-FUNCTION_RELATION",
    "category": "함수",
    "tags": [
      "일대일대응",
      "이차함수"
    ],
    "content": "서술형 4. 실수 전체의 집합 $R$에서 $R$로의 함수<br>$$f(x)=\\begin{cases}x^2+bx-3&(x\\ge 1)\\\\ -x^2+ax+1&(x<1)\\end{cases}$$<br>가 일대일대응일 때, $a+b$의 최솟값을 구하는 과정을 서술하시오. [6점]",
    "choices": [],
    "answer": "$6$",
    "solution": "$x\\ge 1$에서 $f(x)=x^2+bx-3$은 아래로 볼록한 이차함수이므로 실수 전체에서 일대일대응이 되려면 $x\\ge 1$에서 증가해야 한다.\n따라서 $x<1$에서 $f(x)=-x^2+ax+1$도 증가해야 하며, 경계 $x=1$에서 치역이 빈틈없이 이어지려면 두 식의 $x=1$에서의 값이 같아야 한다.\n(1) 경계 일치 조건: $1^2+b-3=-1^2+a+1 \\implies b-2=a \\implies b=a+2$\n(2) $x\\ge 1$에서 증가 조건: 축 $x=-\\dfrac{b}{2}$가 $1$ 이하이어야 하므로 $-\\dfrac{b}{2}\\le 1 \\implies b\\ge -2$\n(3) $x<1$에서 증가 조건: 축 $x=\\dfrac{a}{2}$가 $1$ 이상이어야 하므로 $\\dfrac{a}{2}\\ge 1 \\implies a\\ge 2$\n$b=a+2$이고 $a\\ge 2$이면 $b\\ge 4\\ge -2$가 자동으로 성립하므로, 실수 $a, b$의 조건은 $a\\ge 2$, $b=a+2$이다.\n따라서\n$$a+b=a+(a+2)=2a+2\\ge 2\\times 2+2=6$$\n이므로 $a+b$의 최솟값은 $6$이다.",
    "questionPlan": {
      "reason": "경계 x=1에서 연결된 두 이차함수가 실수 전체에서 일대일대응이 되도록 하는 계수 합의 최솟값을 구하는 순수 함수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "아래로 볼록 포물선의 증가 방향 결정 후 경계 연속과 두 대칭축 부등식으로 a>=2를 얻어 최솟값 6을 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "감소형 일대일대응에서 증가형 일대일대응으로 부호를 반전하고 경계 $x=1$에서 $a+b$의 최솟값을 구하게 했다.",
    "primaryMethod": "$x\\ge 1$의 아래로 볼록 이차함수가 증가해야 함을 이용해 경계 연속식 $b=a+2$와 축 조건 $-\\dfrac{b}{2}\\le 1$, $\\dfrac{a}{2}\\ge 1$을 세운다.",
    "decisiveStep": "$a\\ge 2$와 $b=a+2$를 $a+b=2a+2$에 대입해 최솟값 $6$을 얻는다.",
    "crossConceptKeys": [
      "CC_QUAD_AXIS"
    ],
    "conditionKeys": [
      "COND_BIJECTION"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-106",
    "problemTypeKey": "PT_ONE_TO_ONE_BIJECTION",
    "templateKey": "TPL_BIJECTION_JUDGMENT_CONDITION"
  }
];
