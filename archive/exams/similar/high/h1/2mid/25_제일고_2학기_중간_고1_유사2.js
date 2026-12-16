window.examTitle = "25_제일고_2학기_중간_고1_유사2";
window.examDisplayTitle = "2025 제일고 2학기 중간고사 고1 수학 유사2";
window.examMeta = {
  "stem": "25_제일고_2학기_중간_고1_유사2",
  "sourceArchiveFile": "original/high/h1/2mid/25_제일고_2학기_중간_고1_기출.js",
  "examFolder": "2mid",
  "grade": "고1",
  "curriculum": "2022",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 22,
  "totalScore": 100.0,
  "ans_seq": [
    5,
    1,
    2,
    5,
    3,
    3,
    1,
    2,
    4,
    1,
    3,
    1,
    2,
    4,
    3,
    4,
    2,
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
      "집합",
      "원소와 부분집합"
    ],
    "content": "집합 $A=\\{\\varnothing, 1, \\{1, 2\\}\\}$에 대하여 다음 중 옳은 것은? [4.0점]",
    "choices": [
      "$\\{1, 2\\}\\subset A$",
      "$\\{2\\}\\in A$",
      "$\\{\\varnothing\\}\\in A$",
      "$1\\subset A$",
      "$\\{\\varnothing, \\{1, 2\\}\\}\\subset A$"
    ],
    "answer": "⑤",
    "solution": "집합 $A$의 원소는 $\\varnothing$, $1$, $\\{1, 2\\}$의 $3$개이다.\n① $2\\notin A$이므로 $\\{1, 2\\}\\subset A$는 거짓이다.\n② $\\{2\\}$는 $A$의 원소가 아니므로 거짓이다.\n③ $\\{\\varnothing\\}$은 $A$의 원소가 아니므로 거짓이다($\\{\\varnothing\\}\\subset A$가 참이다).\n④ $1$은 집합이 아니므로 부분집합 기호 $1\\subset A$는 거짓이다.\n⑤ $\\varnothing\\in A$이고 $\\{1, 2\\}\\in A$이므로 $\\{\\varnothing, \\{1, 2\\}\\}\\subset A$는 참이다.\n따라서 옳은 것은 ⑤이다.",
    "questionPlan": {
      "reason": "공집합과 집합을 원소로 갖는 집합에서 원소·부분집합 기호의 참·거짓을 판별하는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "집합 A의 원소 3개와 부분집합 정의 대조만으로 완결되는 순수 논리 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "옳지 않은 것 고르기에서 옳은 것 고르기로 바꾸고 공집합 원소를 포함시켜 기호 판별을 하게 했다.",
    "primaryMethod": "집합 $A$의 원소가 $\\varnothing, 1, \\{1,2\\}$임을 구분한다.",
    "decisiveStep": "두 원소 $\\varnothing, \\{1,2\\}$로 이루어진 집합 $\\{\\varnothing, \\{1,2\\}\\}$이 $A$의 부분집합임을 확인한다.",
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
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-07",
    "subUnitKey": "H22-C2-07-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-07-FUNCTION_BASIC",
    "category": "함수",
    "tags": [
      "함수의 뜻",
      "함수의 그래프"
    ],
    "content": "다음 중 방정식이 나타내는 그래프가 $x$에 대한 함수 $y=f(x)$의 그래프인 것은? [4.1점]",
    "choices": [
      "$y=|x-1|$",
      "$x^2+y^2=4$",
      "$x=2$",
      "$x=y^2$",
      "$\\dfrac{x^2}{4}+y^2=1$"
    ],
    "answer": "①",
    "solution": "함수의 그래프는 정의역의 각 $x$값에 대하여 $y$값이 오직 하나씩 대응해야 하므로, $y$축에 평행한 직선 $x=k$와 만나는 교점이 최대 $1$개여야 한다.\n① 절댓값 함수 $y=|x-1|$의 그래프는 모든 $x$값에 대응하는 $y$값이 하나뿐이므로 함수의 그래프이다.\n② 원 $x^2+y^2=4$, ③ 직선 $x=2$, ④ 포물선 $x=y^2$, ⑤ 타원 $\\dfrac{x^2}{4}+y^2=1$은 모두 하나의 $x$값에 두 개 이상의 $y$값이 대응하는 경우가 있으므로 함수의 그래프가 아니다.\n따라서 함수의 그래프가 될 수 있는 것은 ①이다.",
    "questionPlan": {
      "mode": "EXEMPT",
      "reason": "다섯 그래프의 방정식을 선지로 제시하였다."
    },
    "solutionPlan": {
      "reason": "수직선 판정법으로 각 그래프의 대응 유일성 판별만으로 완결되는 순수 논리 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "함수가 될 수 없는 것 고르기에서 함수가 될 수 있는 것 고르기로 발문 극성을 반전시켰다.",
    "primaryMethod": "$y$축에 평행한 직선 $x=k$와의 교점이 $1$개 이하인지 판별한다.",
    "decisiveStep": "①만 모든 $x$에 대해 $y$값이 유일하므로 함수의 그래프임을 확인한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-251",
    "problemTypeKey": "PT_FUNCTION_DEFINITION_JUDGMENT",
    "templateKey": "TPL_FUNCTION_JUDGMENT_MAPPING"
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
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-05",
    "subUnitKey": "H22-C2-05-CORE",
    "conceptClusterKey": "H22-C2-05-CORE",
    "category": "집합",
    "tags": [
      "부분집합의 개수",
      "적어도 하나 포함"
    ],
    "content": "집합 $A=\\{1, 2, 3, 4, 5, 6, 7\\}$의 진부분집합 중 홀수를 적어도 하나 포함하고 $2$는 포함하지 않는 집합의 개수는? [4.2점]",
    "choices": [
      "$56$",
      "$60$",
      "$62$",
      "$63$",
      "$64$"
    ],
    "answer": "②",
    "solution": "$2$를 포함하지 않는 $A$의 부분집합은 집합 $\\{1, 3, 4, 5, 6, 7\\}$의 부분집합이므로 모두 $A$와 같지 않아 진부분집합이고, 그 개수는 $2^6=64$이다.\n이 중 홀수 $1, 3, 5, 7$을 하나도 포함하지 않는 집합은 $\\{4, 6\\}$의 부분집합이므로 $2^2=4$개이다.\n따라서 구하는 집합의 개수는 $64-4=60$이다.",
    "questionPlan": {
      "reason": "특정 원소 제외 조건과 홀수 적어도 하나 포함 조건을 만족하는 진부분집합 개수를 구하는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "전체 경우에서 홀수가 없는 여사건을 빼는 순수 논리 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 포함·미포함 조건에 '홀수를 적어도 하나 포함' 조건을 추가해 여사건 계산을 하게 했다.",
    "primaryMethod": "$2$를 제외한 $6$개 원소의 부분집합 $2^6=64$개가 모두 진부분집합임을 파악한다.",
    "decisiveStep": "홀수를 하나도 포함하지 않는 $2^2=4$개를 빼서 $60$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-234",
    "problemTypeKey": "PT_SUBSET_COUNT",
    "templateKey": "TPL_SUBSET_COUNT_POWERSET_BASIC"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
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
      "집합의 연산 법칙",
      "영역 비교"
    ],
    "content": "다음 중 나타내는 집합이 나머지 넷과 다른 하나는? [4.3점]",
    "choices": [
      "$(A-C)\\cap B$",
      "$A\\cap(B-C)$",
      "$(A\\cap B)\\cap(B-C)$",
      "$A-(B^c\\cup C)$",
      "$(A\\cup B)-C$"
    ],
    "answer": "⑤",
    "solution": "차집합의 성질 $X-Y=X\\cap Y^c$와 드모르간의 법칙을 이용해 각 식을 정리한다.\n① $(A-C)\\cap B=(A\\cap C^c)\\cap B=A\\cap B\\cap C^c$\n② $A\\cap(B-C)=A\\cap(B\\cap C^c)=A\\cap B\\cap C^c$\n③ $(A\\cap B)\\cap(B-C)=(A\\cap B)\\cap(B\\cap C^c)=A\\cap B\\cap C^c$\n④ $A-(B^c\\cup C)=A\\cap(B^c\\cup C)^c=A\\cap(B\\cap C^c)=A\\cap B\\cap C^c$\n⑤ $(A\\cup B)-C=(A\\cup B)\\cap C^c$이므로 앞의 네 식과 다르다.\n따라서 나머지 넷과 다른 하나는 ⑤이다.",
    "questionPlan": {
      "reason": "다섯 집합 연산식 중 동치 변형 결과가 다른 하나를 판별하는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "차집합과 드모르간 법칙으로 각 식을 교집합·여집합 꼴로 통일해 비교하는 순수 논리 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공통 영역을 $A\\cap B\\cap C^c$로 바꾸고 드모르간·교환·결합법칙 변형식을 비교하게 했다.",
    "primaryMethod": "①~④를 $X-Y=X\\cap Y^c$와 드모르간의 법칙으로 정리해 모두 $A\\cap B\\cap C^c$임을 보인다.",
    "decisiveStep": "⑤가 $(A\\cup B)\\cap C^c$로 다름을 판별한다.",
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
      "집합의 연산 법칙",
      "포함 관계",
      "보기"
    ],
    "content": "전체집합 $U$의 두 부분집합 $A, B$에 대하여 &lt;보기&gt;의 성질 중 옳은 것만을 있는 대로 고른 것은? [4.5점]<div class=\"note-box\"><div style=\"text-align:center;font-weight:600;margin-bottom:4px;\">&lt;보기&gt;</div>ㄱ. $(A-B)\\cup(A\\cap B)=A$<br>ㄴ. $A\\subset B$이면 $A^c\\subset B^c$이다.<br>ㄷ. $(A\\cup B)\\cap(A\\cup B^c)=A$<br>ㄹ. $A\\cap B=\\varnothing$이면 $A\\cup B=U$이다.</div>",
    "choices": [
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄷ",
      "ㄱ, ㄹ",
      "ㄷ, ㄹ"
    ],
    "answer": "③",
    "solution": "ㄱ. $(A-B)\\cup(A\\cap B)=(A\\cap B^c)\\cup(A\\cap B)=A\\cap(B^c\\cup B)=A\\cap U=A$이므로 옳다.\nㄴ. $A\\subset B$이면 $B^c\\subset A^c$이므로 $A^c\\subset B^c$는 거짓이다.\nㄷ. 분배법칙에 의하여 $(A\\cup B)\\cap(A\\cup B^c)=A\\cup(B\\cap B^c)=A\\cup\\varnothing=A$이므로 옳다.\nㄹ. 서로소인 두 집합의 합집합이 반드시 전체집합 $U$는 아니므로 거짓이다.\n따라서 옳은 것은 ㄱ, ㄷ이다.",
    "questionPlan": {
      "reason": "두 부분집합의 연산 법칙과 포함 관계 명제의 참·거짓을 판별하는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "분배법칙과 여집합 포함 관계 반전 성질 적용만으로 완결되는 순수 논리 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "네 보기를 분배법칙 항등식과 여집합 포함 방향 함정으로 새롭게 구성했다.",
    "primaryMethod": "ㄱ과 ㄷ에 분배법칙을 적용해 모두 $A$로 정리됨을 확인한다.",
    "decisiveStep": "ㄴ($B^c\\subset A^c$)과 ㄹ의 반례를 확인해 ㄱ, ㄷ만 고른다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-242",
    "problemTypeKey": "PT_SET_OPERATION_LAW",
    "templateKey": "TPL_OPERATION_LAW_JUDGMENT"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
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
      "유한집합 원소의 개수",
      "여집합",
      "최댓값과 최솟값"
    ],
    "content": "전체집합 $U$의 두 부분집합 $A, B$에 대하여 $n(U)=36$, $n(A)=22$, $n(B)=19$일 때, $n(A^c\\cap B^c)$의 최댓값과 최솟값의 합은? [4.6점]",
    "choices": [
      "$12$",
      "$13$",
      "$14$",
      "$15$",
      "$16$"
    ],
    "answer": "③",
    "solution": "드모르간의 법칙에 의하여 $n(A^c\\cap B^c)=n((A\\cup B)^c)=n(U)-n(A\\cup B)=36-n(A\\cup B)$이다.\n한편 $n(A\\cap B)$의 범위는\n$$22+19-36\\le n(A\\cap B)\\le 19 \\implies 5\\le n(A\\cap B)\\le 19$$\n따라서 $n(A\\cup B)=22+19-n(A\\cap B)=41-n(A\\cap B)$의 범위는 $22\\le n(A\\cup B)\\le 36$이다.\n그러므로 $n(A^c\\cap B^c)=36-n(A\\cup B)$의 최댓값은 $36-22=14$, 최솟값은 $36-36=0$이다.\n따라서 최댓값과 최솟값의 합은 $14+0=14$이다.",
    "questionPlan": {
      "reason": "교집합 크기 범위로부터 여집합 교집합 크기의 최댓값과 최솟값 합을 구하는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "드모르간 법칙으로 합집합 여집합 크기를 표현하고 교집합 상하한을 대입하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$n(A^c\\cup B^c)$의 최댓값 대신 $n(A^c\\cap B^c)$의 최댓값과 최솟값의 합을 구하도록 바꾸었다.",
    "primaryMethod": "$n(A^c\\cap B^c)=36-n(A\\cup B)$와 $5\\le n(A\\cap B)\\le 19$를 구한다.",
    "decisiveStep": "$22\\le n(A\\cup B)\\le 36$에서 최댓값 $14$, 최솟값 $0$의 합 $14$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-238",
    "problemTypeKey": "PT_SET_CARDINALITY",
    "templateKey": "TPL_OPERATION_CARDINALITY_COMPOSITE"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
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
      "부분집합",
      "최대 원소와 최소 원소",
      "총합"
    ],
    "content": "집합 $A=\\{1, 2, 3, 4, 5\\}$의 공집합이 아닌 모든 부분집합에 대하여, 각 부분집합의 가장 큰 원소와 가장 작은 원소의 합을 모두 더한 값은? [4.7점]",
    "choices": [
      "$186$",
      "$190$",
      "$192$",
      "$196$",
      "$200$"
    ],
    "answer": "①",
    "solution": "집합 $A$의 공집합이 아닌 임의의 부분집합 $S$에 대하여, $S'=\\{6-x\\mid x\\in S\\}$라 하면 $S'$도 $A$의 공집합이 아닌 부분집합이고 $S$와 $S'$은 일대일로 대응한다.\n이때 $S$의 가장 큰 원소를 $M$, 가장 작은 원소를 $m$이라 하면 $S'$의 가장 큰 원소는 $6-m$, 가장 작은 원소는 $6-M$이다.\n따라서 두 집합 $S, S'$에서 나오는 값의 합은\n$$(M+m)+\\{(6-m)+(6-M)\\}=12$$\n그러므로 $A$의 공집합이 아닌 $2^5-1=31$개의 부분집합 전체에 대한 평균은 $\\dfrac{12}{2}=6$이므로 구하는 총합은\n$$6\\times 31=186$$",
    "questionPlan": {
      "reason": "공집합이 아닌 모든 부분집합의 최대 원소와 최소 원소의 합을 대칭 대응으로 구하는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "x→6-x 대칭 집합 대응으로 각 쌍의 합이 12임을 이용해 총합을 계산하는 순수 논리 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 원소 총합에서 각 부분집합의 (최대 원소+최소 원소)의 총합을 대칭성으로 구하는 문제로 발전시켰다.",
    "primaryMethod": "$S$와 $S'=\\{6-x\\mid x\\in S\\}$의 일대일 대응에서 두 집합의 값 합이 $12$임을 파악한다.",
    "decisiveStep": "공집합이 아닌 $31$개 부분집합의 평균 $6$을 곱해 총합 $186$을 계산한다.",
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
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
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
      "서로소",
      "소수 집합",
      "원소의 합 최솟값"
    ],
    "content": "전체집합 $U=\\{1, 2, 3, 4, 5, 6, 7\\}$의 두 부분집합 $A, B$가 다음 조건을 만족시킬 때, 집합 $B$의 모든 원소의 합의 최솟값은? [4.8점]<div class=\"note-box\">(가) 집합 $A$의 모든 원소는 소수이다.<br>(나) $A\\cap B=\\varnothing$이고 $n(A\\cup B)=7$이다.<br>(다) $n(B)=4$</div>",
    "choices": [
      "$12$",
      "$13$",
      "$14$",
      "$15$",
      "$16$"
    ],
    "answer": "②",
    "solution": "전체집합 $U=\\{1, 2, 3, 4, 5, 6, 7\\}$에서 소수는 $2, 3, 5, 7$이고, 소수가 아닌 수는 $1, 4, 6$이다.\n조건 (나)에서 $A$와 $B$는 서로소이고 $A\\cup B=U$이므로 $B=U-A$이다.\n조건 (가)에서 $A\\subset\\{2, 3, 5, 7\\}$이므로 소수가 아닌 원소 $1, 4, 6$은 모두 집합 $B$에 속해야 한다.\n조건 (다)에서 $n(B)=4$이므로 $B$는 $\\{1, 4, 6\\}$에 소수 $1$개를 더 원소로 가져야 한다.\n집합 $B$의 모든 원소의 합이 최소가 되려면 가장 작은 소수 $2$를 포함해야 하므로 $B=\\{1, 2, 4, 6\\}$이다.\n따라서 구하는 최솟값은 $1+2+4+6=13$이다.",
    "questionPlan": {
      "reason": "소수 집합 조건과 서로소·합집합 전체 조건을 만족하는 집합 B 원소 합의 최솟값을 구하는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "B=U-A 관계로부터 비소수 원소 필수를 파악하고 최소 소수 2를 선택하는 순수 논리 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "전체집합을 $1\\sim 7$로 확장하고 최댓값 대신 집합 $B$ 원소 합의 최솟값을 구하게 했다.",
    "primaryMethod": "$B=U-A$이고 $A\\subset\\{2,3,5,7\\}$이므로 $1, 4, 6\\in B$임을 파악한다.",
    "decisiveStep": "$n(B)=4$에서 가장 작은 소수 $2$를 추가한 $B=\\{1,2,4,6\\}$의 합 $13$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-236",
    "problemTypeKey": "PT_SET_INCLUSION",
    "templateKey": "TPL_INCLUSION_PARAMETER"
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
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-07",
    "subUnitKey": "H22-C2-07-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-07-FUNCTION_BASIC",
    "category": "함수",
    "tags": [
      "함수의 개수",
      "증가 조건"
    ],
    "content": "두 집합 $X=\\{1, 2, 3, 4, 5\\}$, $Y=\\{1, 2, 3, 4, 5, 6, 7\\}$에 대하여 $f(2)=3$이고 $f(1)<f(2)<f(3)\\le f(4)<f(5)$를 만족시키는 함수 $f: X\\to Y$의 개수는? [4.8점]",
    "choices": [
      "$12$",
      "$16$",
      "$18$",
      "$20$",
      "$24$"
    ],
    "answer": "④",
    "solution": "$f(2)=3$이므로 두 구간으로 나누어 함숫값을 정한다.\n(1) $f(1)<f(2)=3$을 만족시키는 $f(1)$은 $1, 2$의 $2$가지이다.\n(2) $3<f(3)\\le f(4)<f(5)\\le 7$을 만족시키는 $(f(3), f(4), f(5))$는 집합 $\\{4, 5, 6, 7\\}$에서 선택해야 한다.\n- $f(3)<f(4)<f(5)$인 경우: $4$개 중 $3$개를 택하므로 ${}_4\\mathrm{C}_3=4$가지\n- $f(3)=f(4)<f(5)$인 경우: $4$개 중 $2$개를 택하므로 ${}_4\\mathrm{C}_2=6$가지\n따라서 $(f(3), f(4), f(5))$를 정하는 경우의 수는 $4+6=10$가지이다.\n그러므로 구하는 함수 $f$의 개수는 $2\\times 10=20$이다.",
    "questionPlan": {
      "reason": "고정된 함숫값 f(2)=3과 부등호·등호가 섞인 순서 조건을 만족하는 함수의 개수를 구하는 순수 함수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "f(1) 경우의 수와 f(3)≤f(4)<f(5)의 엄격·등호 분기 조합 계산만으로 완결되는 순수 논리 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "고정 값을 $f(2)=3$으로 바꾸고 $f(3)\\le f(4)<f(5)$에 등호를 넣어 경우를 나누어 세게 했다.",
    "primaryMethod": "$f(1)<3$인 $2$가지와 $f(3)\\le f(4)<f(5)$를 만족하는 경우를 분리한다.",
    "decisiveStep": "$f(3)<f(4)<f(5)$($4$가지)와 $f(3)=f(4)<f(5)$($6$가지)를 더해 $2\\times 10=20$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-251",
    "problemTypeKey": "PT_FUNCTION_DEFINITION_JUDGMENT",
    "templateKey": "TPL_FUNCTION_JUDGMENT_MAPPING"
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
    "content": "세 점 $A(-1, 3)$, $B(2, 1)$, $C(4, 4)$를 꼭짓점으로 하는 삼각형 $ABC$는 어떤 삼각형인가? [4.0점]",
    "choices": [
      "$\\angle B=90^\\circ$인 직각이등변삼각형",
      "$\\angle A=90^\\circ$인 직각이등변삼각형",
      "$\\angle C=90^\\circ$인 직각이등변삼각형",
      "정삼각형",
      "둔각삼각형"
    ],
    "answer": "①",
    "solution": "삼각형 $ABC$의 세 변의 길이의 제곱을 구하면\n$$\\overline{AB}^2=(2-(-1))^2+(1-3)^2=9+4=13$$\n$$\\overline{BC}^2=(4-2)^2+(4-1)^2=4+9=13$$\n$$\\overline{AC}^2=(4-(-1))^2+(4-3)^2=25+1=26$$\n따라서 $\\overline{AB}=\\overline{BC}$이고 $\\overline{AB}^2+\\overline{BC}^2=\\overline{AC}^2$이므로 $\\triangle ABC$는 $\\angle B=90^\\circ$인 직각이등변삼각형이다.",
    "questionPlan": {
      "reason": "세 꼭짓점 좌표로 세 변의 길이 제곱을 계산해 삼각형의 종류를 판별하는 순수 평면좌표 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "세 변 길이 제곱 비교와 피타고라스 정리 역 적용만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "좌표를 새로 구성하고 직각이 되는 꼭짓점이 $B$인 직각이등변삼각형으로 판별하게 했다.",
    "primaryMethod": "$\\overline{AB}^2=13, \\overline{BC}^2=13, \\overline{AC}^2=26$을 계산한다.",
    "decisiveStep": "$\\overline{AB}=\\overline{BC}$와 $\\overline{AB}^2+\\overline{BC}^2=\\overline{AC}^2$에서 $\\angle B=90^\\circ$인 직각이등변삼각형임을 판별한다.",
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
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-01",
    "subUnitKey": "H22-C2-01-GEOMETRY_APPLICATION",
    "conceptClusterKey": "H22-C2-01-GEOMETRY_APPLICATION",
    "category": "평면좌표",
    "tags": [
      "무게중심",
      "내분점"
    ],
    "content": "서로 다른 세 점 $A(9, -18)$, $B$, $C$에 대하여 삼각형 $ABC$의 무게중심은 원점 $O$이다. 삼각형 $OBC$의 무게중심을 $G'$이라 하고, 선분 $AG'$을 $2:1$로 내분하는 점의 좌표를 $(p, q)$라 할 때, $p+q$의 값은? [4.1점]",
    "choices": [
      "$-3$",
      "$-2$",
      "$-1$",
      "$0$",
      "$1$"
    ],
    "answer": "③",
    "solution": "삼각형 $ABC$의 무게중심이 원점 $O(0, 0)$이므로\n$$\\dfrac{A+B+C}{3}=(0, 0) \\implies B+C=-A=(-9, 18)$$\n따라서 삼각형 $OBC$의 무게중심 $G'$의 좌표는\n$$G'=\\dfrac{O+B+C}{3}=\\dfrac{(0, 0)+(-9, 18)}{3}=(-3, 6)$$\n선분 $AG'$을 $2:1$로 내분하는 점 $(p, q)$는\n$$(p, q)=\\dfrac{2G'+A}{2+1}=\\left(\\dfrac{2(-3)+9}{3},\\ \\dfrac{2(6)+(-18)}{3}\\right)=(1, -2)$$\n그러므로 $p+q=1+(-2)=-1$이다.",
    "questionPlan": {
      "reason": "삼각형 ABC 무게중심이 원점이라는 조건으로 OBC의 무게중심 G'을 구하고 선분 AG'의 내분점을 구하는 순수 평면좌표 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "무게중심 공식과 2:1 내분점 공식 순차 적용만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "무게중심 $G'$을 구한 뒤 선분 $AG'$을 $2:1$로 내분하는 점의 좌표 합으로 한 단계 더 연결했다.",
    "primaryMethod": "$B+C=-A=(-9,18)$에서 $\\triangle OBC$의 무게중심 $G'(-3,6)$을 구한다.",
    "decisiveStep": "선분 $AG'$의 $2:1$ 내분점 $(1,-2)$를 구해 $p+q=-1$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-208",
    "problemTypeKey": "PT_COORD_CENTROID",
    "templateKey": "TPL_CENTROID_DIRECT"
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
    "standardUnitKey": "H22-C2-02",
    "subUnitKey": "H22-C2-02-LINE_EQUATION",
    "conceptClusterKey": "H22-C2-02-LINE_EQUATION",
    "category": "직선의 방정식",
    "tags": [
      "직선의 개형",
      "계수의 부호"
    ],
    "content": "세 실수 $a,b,c$에 대하여 직선 $ax+by+c=0$이 제$1,3,4$사분면을 지날 때, 직선 $bx-cy+a=0$이 지나는 사분면을 모두 고른 것은? [4.3점]",
    "choices": [
      "제$1,3,4$사분면",
      "제$1,2,3$사분면",
      "제$1,2,4$사분면",
      "제$2,3,4$사분면",
      "제$1,3$사분면"
    ],
    "answer": "①",
    "solution": "직선 $ax+by+c=0$, 즉 $y=-\\dfrac{a}{b}x-\\dfrac{c}{b}$는 제$1, 3, 4$사분면을 지나므로 기울기는 양수이고 $y$절편은 음수이다.\n$$-\\dfrac{a}{b}>0 \\implies ab<0, \\quad -\\dfrac{c}{b}<0 \\implies bc>0$$\n따라서 $b$와 $c$는 같은 부호이고 $a$는 $b, c$와 다른 부호이므로 $ac<0$이다.\n한편 직선 $bx-cy+a=0$을 정리하면 $y=\\dfrac{b}{c}x+\\dfrac{a}{c}$이다.\n여기서 기울기 $\\dfrac{b}{c}>0$이고 $y$절편 $\\dfrac{a}{c}<0$이므로 이 직선은 제$1, 3, 4$사분면을 지난다.\n따라서 정답은 ①이다.",
    "questionPlan": {
      "mode": "EXEMPT",
      "reason": "직선의 위치를 사분면으로 제시하였다."
    },
    "solutionPlan": {
      "reason": "기울기와 y절편의 부호 판별만으로 새 직선의 사분면 개형을 결정하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "새 직선을 $bx-cy+a=0$으로 바꾸고 주어진 그래프에서 부호를 읽어 사분면 개형을 찾게 했다.",
    "primaryMethod": "주어진 직선이 제$1,3,4$사분면을 지나므로 $ab<0, bc>0$임을 파악한다.",
    "decisiveStep": "$y=\\dfrac{b}{c}x+\\dfrac{a}{c}$의 기울기 $>0$, $y$절편 $<0$에서 제$1,3,4$사분면을 지나는 그래프 ①을 고른다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-210",
    "problemTypeKey": "PT_LINE_EQUATION",
    "templateKey": "TPL_LINE_POINT_SLOPE"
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
    "standardUnitKey": "H22-C2-03",
    "subUnitKey": "H22-C2-03-INTERSECTION",
    "conceptClusterKey": "H22-C2-03-INTERSECTION",
    "category": "원의 방정식",
    "tags": [
      "원과 직선의 접선",
      "점과 직선 사이의 거리"
    ],
    "content": "원 $x^2+y^2-4x+6y+8=0$과 직선 $2x-y+k=0$이 접하도록 하는 모든 실수 $k$의 값의 곱은? [4.4점]",
    "choices": [
      "$18$",
      "$24$",
      "$28$",
      "$32$",
      "$36$"
    ],
    "answer": "②",
    "solution": "원 $x^2+y^2-4x+6y+8=0$을 표준형으로 고치면\n$$(x-2)^2+(y+3)^2=5$$\n이므로 중심은 $(2, -3)$, 반지름의 길이는 $\\sqrt{5}$이다.\n원과 직선 $2x-y+k=0$이 접하므로 중심 $(2, -3)$에서 직선까지의 거리가 반지름의 길이 $\\sqrt{5}$와 같다.\n$$\\dfrac{|2\\cdot 2-(-3)+k|}{\\sqrt{2^2+(-1)^2}}=\\sqrt{5} \\implies |k+7|=5$$\n따라서 $k+7=5$에서 $k=-2$, $k+7=-5$에서 $k=-12$이다.\n그러므로 모든 실수 $k$의 값의 곱은 $(-2)\\times(-12)=24$이다.",
    "questionPlan": {
      "reason": "일반형 원과 직선이 접할 조건으로 상수항 k 두 값의 곱을 구하는 순수 원 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "표준형 변환 후 중심-직선 거리=반지름 방정식 풀이만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일반형 원에서 표준형 변환 단계를 추가하고 중심-직선 거리로 두 접선 상수의 곱을 구하게 했다.",
    "primaryMethod": "원 $(x-2)^2+(y+3)^2=5$의 중심 $(2,-3)$과 직선 사이 거리가 $\\sqrt{5}$임을 세운다.",
    "decisiveStep": "$|k+7|=5$에서 $k=-2, -12$의 곱 $24$를 계산한다.",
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
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-02",
    "subUnitKey": "H22-C2-02-RELATION",
    "conceptClusterKey": "H22-C2-02-RELATION",
    "category": "직선의 방정식",
    "tags": [
      "두 직선의 수직",
      "이차방정식 근과 계수의 관계"
    ],
    "content": "두 직선 $(a-1)x-(a-4)y+3=0$, $(a+2)x-y+1=0$이 서로 수직이 되도록 하는 모든 실수 $a$의 값의 합은? [4.5점]",
    "choices": [
      "$-5$",
      "$-4$",
      "$-3$",
      "$-2$",
      "$-1$"
    ],
    "answer": "④",
    "solution": "두 직선 $(a-1)x-(a-4)y+3=0$과 $(a+2)x-y+1=0$이 서로 수직이므로\n$$(a-1)(a+2)+\\{-(a-4)\\}(-1)=0$$\n전개하여 정리하면\n$$a^2+a-2+a-4=0 \\implies a^2+2a-6=0$$\n이 이차방정식의 판별식 $\\dfrac{D}{4}=1^2-1\\cdot(-6)=7>0$이므로 서로 다른 두 실근을 갖는다.\n따라서 근과 계수의 관계에 의하여 모든 실수 $a$의 값의 합은 $-2$이다.",
    "questionPlan": {
      "reason": "두 직선의 수직 조건에서 이차방정식을 세워 판별식 확인 후 모든 실근의 합을 구하는 순수 직선 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "수직 조건식 전개 후 판별식 양수 확인 및 근과 계수의 관계 적용만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "무리수 실근을 갖는 이차방정식 $a^2+2a-6=0$으로 구성해 판별식과 근과 계수의 관계를 함께 쓰게 했다.",
    "primaryMethod": "수직 조건 $(a-1)(a+2)+(a-4)=0$을 정리해 $a^2+2a-6=0$을 얻는다.",
    "decisiveStep": "판별식 $\\dfrac{D}{4}=7>0$을 확인하고 근과 계수의 관계로 합 $-2$를 구한다.",
    "crossConceptKeys": [
      "CC_VIETA"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-213",
    "problemTypeKey": "PT_LINE_RELATION",
    "templateKey": "TPL_RELATION_PERPENDICULAR_PARAMETER"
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
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-02",
    "subUnitKey": "H22-C2-02-RELATION",
    "conceptClusterKey": "H22-C2-02-RELATION",
    "category": "직선의 방정식",
    "tags": [
      "닮음과 넓이의 비",
      "중점",
      "평행한 직선"
    ],
    "content": "다음 그림과 같이 세 점 $A(1, 7)$, $B(-3, -1)$, $C(5, -5)$를 꼭짓점으로 하는 삼각형 $ABC$가 있다. 선분 $AB$ 위의 점 $D$와 선분 $AC$ 위의 점 $E$에 대하여 $\\overline{DE}\\parallel\\overline{BC}$이고 사각형 $DBCE$의 넓이가 삼각형 $ABC$의 넓이의 $\\dfrac{3}{4}$일 때, 직선 $DE$의 방정식이 $y=ax+b$이다. $a+b$의 값은? [4.6점]",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "③",
    "solution": "사각형 $DBCE$의 넓이가 삼각형 $ABC$의 넓이의 $\\dfrac{3}{4}$이므로, 삼각형 $ADE$의 넓이는 삼각형 $ABC$의 넓이의 $1-\\dfrac{3}{4}=\\dfrac{1}{4}$이다.\n$\\overline{DE}\\parallel\\overline{BC}$에서 $\\triangle ADE\\sim\\triangle ABC$이고 넓이의 비가 $1:4$이므로 닮음비는 $1:2$이다.\n따라서 점 $D$는 선분 $AB$의 중점이므로\n$$D\\left(\\dfrac{1+(-3)}{2},\\ \\dfrac{7+(-1)}{2}\\right)=D(-1, 3)$$\n한편 직선 $BC$의 기울기는 $\\dfrac{-5-(-1)}{5-(-3)}=\\dfrac{-4}{8}=-\\dfrac{1}{2}$이고 $\\overline{DE}\\parallel\\overline{BC}$이므로 직선 $DE$의 기울기는 $-\\dfrac{1}{2}$이다.\n점 $D(-1, 3)$을 지나고 기울기가 $-\\dfrac{1}{2}$인 직선 $DE$의 방정식은\n$$y-3=-\\dfrac{1}{2}(x+1) \\implies y=-\\dfrac{1}{2}x+\\dfrac{5}{2}$$\n따라서 $a=-\\dfrac{1}{2}, b=\\dfrac{5}{2}$이므로 $a+b=-\\dfrac{1}{2}+\\dfrac{5}{2}=2$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_제일고_2학기_중간_고1_유사2_plans/q15-problem.plan.json"
    },
    "solutionPlan": {
      "reason": "사각형 넓이 비로 닮음비 1:2를 구해 중점 D와 평행 기울기로 직선 DE를 세우는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각형 넓이 비 대신 사각형 $DBCE$가 전체의 $\\dfrac{3}{4}$이라는 조건으로 닮음비 $1:2$를 추론하게 했다.",
    "primaryMethod": "사각형 $DBCE$가 $\\dfrac{3}{4}$이므로 $\\triangle ADE:\\triangle ABC=1:4$, 닮음비 $1:2$에서 중점 $D(-1,3)$을 구한다.",
    "decisiveStep": "$BC$의 기울기 $-\\dfrac{1}{2}$과 점 $D(-1,3)$으로 $y=-\\dfrac{1}{2}x+\\dfrac{5}{2}$를 구해 $a+b=2$를 계산한다.",
    "crossConceptKeys": [
      "CC_MIDPOINT",
      "CC_SIMILARITY_AREA"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "image": "assets/images/25_제일고_2학기_중간_고1_유사2/q15-problem.svg",
    "rpmPrimaryRecordId": "H1-RPM-216",
    "problemTypeKey": "PT_POINT_LINE_DISTANCE",
    "templateKey": "TPL_DISTANCE_AREA_APPLICATION"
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
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-03",
    "subUnitKey": "H22-C2-03-CIRCLE_EQUATION",
    "conceptClusterKey": "H22-C2-03-CIRCLE_EQUATION",
    "category": "원의 방정식",
    "tags": [
      "직각삼각형 외접원",
      "무게중심",
      "삼각형의 넓이"
    ],
    "content": "두 직선 $l_1: 3x+2y+12=0$, $l_2: 2x-3y-18=0$의 교점을 $A$, 두 직선 $l_1, l_2$가 $x$축과 만나는 점을 각각 $B, C$라 하자. 제$1$사분면에 있는 점 $P(a, b)$와 삼각형 $ABC$의 외접원 위의 점 $Q$가 다음 조건을 만족시킬 때, $a+b$의 값은? [4.6점]<div class=\"note-box\">(가) 점 $Q$는 삼각형 $PBC$의 무게중심이다.<br>(나) 삼각형 $PBC$의 넓이는 삼각형 $ABC$의 넓이의 $3$배이다.</div>",
    "choices": [
      "$22$",
      "$24$",
      "$26$",
      "$28$",
      "$30$"
    ],
    "answer": "④",
    "solution": "두 직선 $l_1, l_2$는 $3\\cdot 2+2\\cdot(-3)=0$이므로 서로 수직이다.\n$y=0$을 대입하면 $B(-4, 0)$, $C(9, 0)$이고, 두 직선을 연립해 풀면 교점은 $A(0, -6)$이다.\n$\\angle BAC=90^\\circ$이므로 삼각형 $ABC$의 외접원은 선분 $BC$를 지름으로 하는 원이다.\n따라서 외접원의 중심은 $\\left(\\dfrac{-4+9}{2}, 0\\right)=\\left(\\dfrac{5}{2}, 0\\right)$, 반지름의 길이는 $\\dfrac{9-(-4)}{2}=\\dfrac{13}{2}$이므로 방정식은\n$$\\left(x-\\dfrac{5}{2}\\right)^2+y^2=\\dfrac{169}{4}$$\n조건 (나)에서 두 삼각형 $PBC$와 $ABC$는 밑변 $BC$를 공유하므로 높이의 비가 $3:1$이고, $P(a, b)$가 제$1$사분면의 점($b>0$)이므로\n$$b=3|-6|=18$$\n조건 (가)에서 삼각형 $PBC$의 무게중심 $Q$의 좌표는\n$$Q\\left(\\dfrac{a-4+9}{3},\\ \\dfrac{18+0+0}{3}\\right)=Q\\left(\\dfrac{a+5}{3}, 6\\right)$$\n점 $Q$가 외접원 위의 점이므로 대입하면\n$$\\left(\\dfrac{a+5}{3}-\\dfrac{5}{2}\\right)^2+6^2=\\dfrac{169}{4} \\implies \\left(\\dfrac{a+5}{3}-\\dfrac{5}{2}\\right)^2=\\dfrac{25}{4}$$\n$\\dfrac{a+5}{3}-\\dfrac{5}{2}=\\pm\\dfrac{5}{2}$에서 $\\dfrac{a+5}{3}=5$ 또는 $0$이고, $a>0$이므로 $a=10$이다.\n따라서 $a+b=10+18=28$이다.",
    "questionPlan": {
      "reason": "수직인 두 직선으로 만든 직각삼각형의 외접원 방정식과 무게중심·넓이 비 조건으로 점 P를 구하는 순수 원·좌표 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "지름 BC로 외접원 방정식을 세우고 높이 비로 b=18을 구한 뒤 무게중심 Q 대입으로 a를 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 직선 기울기를 $-3/2, 2/3$으로 바꾸어 교점 $A(0,-6)$과 $x$절편 $B(-4,0), C(9,0)$에서 정수 좌표 $P(10,18)$을 유도하게 했다.",
    "primaryMethod": "$l_1\\perp l_2$에서 외접원이 $BC$를 지름으로 하는 원 $\\left(x-\\dfrac{5}{2}\\right)^2+y^2=\\dfrac{169}{4}$임을 구한다.",
    "decisiveStep": "높이 비 $3:1$에서 $b=18$을 구하고, 무게중심 $Q\\left(\\dfrac{a+5}{3}, 6\\right)$을 외접원에 대입해 $a=10$, $a+b=28$을 계산한다.",
    "crossConceptKeys": [
      "CC_CENTROID",
      "CC_PERPENDICULAR_LINES"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-217",
    "problemTypeKey": "PT_CIRCLE_EQUATION",
    "templateKey": "TM_CIRCLE_CENTER_RADIUS"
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
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-03",
    "subUnitKey": "H22-C2-03-CIRCLE_EQUATION",
    "conceptClusterKey": "H22-C2-03-CIRCLE_EQUATION",
    "category": "원의 방정식",
    "tags": [
      "정사각형",
      "원의 방정식",
      "지름의 양 끝점"
    ],
    "content": "다음 그림에서 사각형 $ABCD$는 정사각형이고, $A(5, 3)$, $B(8, 7)$이다. 선분 $CD$를 지름으로 하는 원의 방정식이 $(x-a)^2+(y-b)^2=c^2$ ($c>0$)일 때, 상수 $a, b, c$에 대하여 $a+b+c$의 값은? (단, 두 점 $C, D$는 제$1$사분면 위의 점이다.) [4.7점]",
    "choices": [
      "$11$",
      "$13$",
      "$15$",
      "$17$",
      "$19$"
    ],
    "answer": "②",
    "solution": "두 점 $A(5, 3), B(8, 7)$에 대하여 $\\overline{AB}=\\sqrt{(8-5)^2+(7-3)^2}=\\sqrt{9+16}=5$이고, $x$좌표의 차가 $3$, $y$좌표의 차가 $4$이다.\n사각형 $ABCD$가 정사각형이고 두 점 $C, D$가 제$1$사분면 위의 점이므로 점 $A$에서 점 $D$로 이동할 때의 좌표 변화는 $(-4, 3)$이어야 한다(만약 $(4, -3)$이면 $D(9, 0)$이 되어 제$1$사분면 위의 점이 아니다).\n따라서 $D(5-4, 3+3)=D(1, 6)$, $C(8-4, 7+3)=C(4, 10)$이다.\n선분 $CD$의 중점이 원의 중심 $(a, b)$이므로\n$$(a, b)=\\left(\\dfrac{1+4}{2},\\ \\dfrac{6+10}{2}\\right)=\\left(\\dfrac{5}{2}, 8\\right)$$\n반지름의 길이는 $c=\\dfrac{1}{2}\\overline{CD}=\\dfrac{5}{2}$이므로\n$$a+b+c=\\dfrac{5}{2}+8+\\dfrac{5}{2}=13$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_제일고_2학기_중간_고1_유사2_plans/q17-problem.plan.json"
    },
    "solutionPlan": {
      "reason": "정사각형 수직 이동 벡터로 C, D 좌표를 구한 뒤 중점과 반지름 계산만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 점 $A(5,3), B(8,7)$을 제1사분면 내부로 옮기고 한쪽 방향이 축 위 $(9,0)$으로 빠지도록 해 제1사분면 조건이 유효하게 작동하게 했다.",
    "primaryMethod": "정사각형 수직 조건과 제$1$사분면 조건에서 $D(1,6), C(4,10)$을 구한다.",
    "decisiveStep": "$CD$의 중점 $\\left(\\dfrac{5}{2}, 8\\right)$과 반지름 $\\dfrac{5}{2}$를 구해 $a+b+c=13$을 계산한다.",
    "crossConceptKeys": [
      "CC_MIDPOINT",
      "CC_PERPENDICULAR_LINES"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "image": "assets/images/25_제일고_2학기_중간_고1_유사2/q17-problem.svg",
    "rpmPrimaryRecordId": "H1-RPM-217",
    "problemTypeKey": "PT_CIRCLE_EQUATION",
    "templateKey": "TM_CIRCLE_CENTER_RADIUS"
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
      "종이접기",
      "수직이등분선"
    ],
    "content": "다음 그림과 같이 한 변의 길이가 $20$인 정사각형 $OABC$ 모양의 종이를 점 $O$가 원점에, 두 점 $A, C$가 각각 양의 $x$축, 양의 $y$축 위에 있도록 좌표평면 위에 놓았다. 두 점 $D, E$는 각각 두 선분 $OC, AB$를 $3:1$로 내분하는 점이고, 선분 $OA$ 위의 점 $F$에 대하여 $\\overline{OF}=13$이다. 선분 $OC$ 위의 점 $P$와 선분 $AB$ 위의 점 $Q$에 대하여 선분 $PQ$를 접는 선으로 하여 종이를 접었더니 점 $O$는 선분 $BC$ 위의 점 $O'$으로, 점 $F$는 선분 $DE$ 위의 점 $F'$으로 옮겨졌다. 이때 직선 $PQ$의 방정식이 $y=mx+n$일 때, $mn$의 값은? (단, $m, n$은 상수이고, 종이의 두께는 고려하지 않는다.) [4.8점]",
    "choices": [
      "$-\\dfrac{44}{25}$",
      "$-\\dfrac{46}{25}$",
      "$-\\dfrac{48}{25}$",
      "$-2$",
      "$-\\dfrac{52}{25}$"
    ],
    "answer": "⑤",
    "solution": "정사각형의 한 변의 길이가 $20$이므로 $O(0,0), A(20,0), B(20,20), C(0,20)$이고, $3:1$ 내분점은 $D(0, 15), E(20, 15)$, 그리고 $F(13, 0)$이다.\n선분 $BC$ 위의 점 $O'(a, 20)$ ($0\\le a\\le 20$)과 선분 $DE$ 위의 점 $F'(b, 15)$ ($0\\le b\\le 20$)에 대하여 $\\overline{O'F'}=\\overline{OF}=13$이므로\n$$(b-a)^2+(15-20)^2=13^2 \\implies (b-a)^2=144 \\implies |b-a|=12$$\n또 선분 $OO'$과 선분 $FF'$은 모두 접는 선 $PQ$에 대하여 수직이므로 서로 평행하다.\n$O(0,0), O'(a, 20)$과 $F(13, 0), F'(b, 15)$에서 두 선분에서 세로 변화량에 대한 가로 변화량의 비가 같으므로\n$$\\dfrac{a}{20}=\\dfrac{b-13}{15} \\implies b-13=\\dfrac{3}{4}a \\implies b=\\dfrac{3}{4}a+13$$\n이를 $|b-a|=12$에 대입하면 $\\left|13-\\dfrac{1}{4}a\\right|=12$이므로 $a=4$ 또는 $a=100$이다.\n$0\\le a\\le 20$에서 $a=4$이고 $O'(4, 20)$이다.\n직선 $PQ$는 선분 $OO'$의 수직이등분선이므로 중점 $(2, 10)$을 지나고 기울기가 $-\\dfrac{4}{20}=-\\dfrac{1}{5}$이다.\n$$y-10=-\\dfrac{1}{5}(x-2) \\implies y=-\\dfrac{1}{5}x+\\dfrac{52}{5}$$\n따라서 $m=-\\dfrac{1}{5}, n=\\dfrac{52}{5}$이므로 $mn=-\\dfrac{52}{25}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_제일고_2학기_중간_고1_유사2_plans/q18-problem.plan.json"
    },
    "solutionPlan": {
      "reason": "종이접기 보존 길이 O'F'=13과 평행 조건 OO'∥FF' 연립으로 O'을 구한 뒤 수직이등분선 PQ를 세우는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "한 변 길이를 $20$, $\\overline{OF}=13$으로 재설계하여 $(5, 12, 13)$ 피타고라스 수로 $O'(4,20)$이 깔끔히 나오게 했다.",
    "primaryMethod": "$\\overline{O'F'}=13$에서 $|b-a|=12$를 얻고, $OO'\\parallel FF'$에서 $b=\\dfrac{3}{4}a+13$을 연립해 $a=4$를 구한다.",
    "decisiveStep": "$O(0,0)$과 $O'(4,20)$의 수직이등분선 $y=-\\dfrac{1}{5}x+\\dfrac{52}{5}$에서 $mn=-\\dfrac{52}{25}$를 계산한다.",
    "crossConceptKeys": [
      "CC_PERPENDICULAR_LINES",
      "CC_MIDPOINT"
    ],
    "conditionKeys": [
      "COND_BOUNDED_SEGMENT"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "hold": false,
    "image": "assets/images/25_제일고_2학기_중간_고1_유사2/q18-problem.svg",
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
    "points": 4.0,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-07",
    "subUnitKey": "H22-C2-07-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-07-FUNCTION_BASIC",
    "category": "함수",
    "tags": [
      "서술형",
      "일대일함수",
      "상수함수",
      "함수의 개수"
    ],
    "content": "1. 집합 $X=\\{1, 2, 3, 4\\}$에서 집합 $Y=\\{1, 2, 3, 4, 5\\}$로의 함수 중에서 일대일함수의 개수를 $a$, 상수함수의 개수를 $b$, $f(1)=f(2)$를 만족시키는 함수의 개수를 $c$라 할 때, $a+b+c$의 값을 구하는 과정을 서술하시오. [4점]",
    "choices": [],
    "answer": "$250$",
    "solution": "집합 $X=\\{1, 2, 3, 4\\}$에서 $Y=\\{1, 2, 3, 4, 5\\}$로의 함수에 대하여\n(1) 일대일함수의 개수는 $1, 2, 3, 4$의 함숫값을 서로 다르게 정하는 경우의 수이므로\n$$a=5\\times 4\\times 3\\times 2=120$$\n(2) 상수함수의 개수는 모든 원소가 같은 하나의 원소에 대응하는 경우의 수이므로 $b=5$이다.\n(3) $f(1)=f(2)$를 만족시키는 함수의 개수는 $f(1)=f(2)$의 값을 정하는 $5$가지와 $f(3), f(4)$를 정하는 각 $5$가지의 곱이므로\n$$c=5\\times 5\\times 5=125$$\n따라서 $a+b+c=120+5+125=250$이다.",
    "questionPlan": {
      "reason": "정의역과 공역 크기가 다른 두 집합 사이의 일대일함수, 상수함수, 조건부 함수 개수의 합을 구하는 순수 함수 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "세 종류 함수의 경우의 수 곱의 법칙 계산만으로 완결되는 순수 논리 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정의역과 공역의 원소 개수를 $4$개와 $5$개로 다르게 두고 일대일함수와 $f(1)=f(2)$ 함수 개수를 묻도록 발전시켰다.",
    "primaryMethod": "일대일함수 $5\\times 4\\times 3\\times 2=120$, 상수함수 $5$, $f(1)=f(2)$ 함수 $5^3=125$를 각각 구한다.",
    "decisiveStep": "세 값을 모두 더해 $250$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-257",
    "problemTypeKey": "PT_ONE_TO_ONE_BIJECTION",
    "templateKey": "TPL_BIJECTION_JUDGMENT_CONDITION"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "서술형 2",
    "displayNo": "서술형 2",
    "sourceOrdinal": 20,
    "points": 4.0,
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
      "두 점 사이의 거리",
      "외분점"
    ],
    "content": "2. 두 점 $A(-3, 2)$, $B(5, -4)$ 사이의 거리를 구하고, 선분 $AB$를 $3:1$로 외분하는 점 $Q$의 좌표를 구하시오. [4점]",
    "choices": [],
    "answer": "두 점 사이의 거리: $10$, $Q(9, -7)$",
    "solution": "두 점 $A(-3, 2), B(5, -4)$ 사이의 거리는\n$$\\overline{AB}=\\sqrt{(5-(-3))^2+(-4-2)^2}=\\sqrt{64+36}=\\sqrt{100}=10$$\n선분 $AB$를 $3:1$로 외분하는 점 $Q$의 좌표는\n$$Q\\left(\\dfrac{3\\cdot 5-1\\cdot(-3)}{3-1},\\ \\dfrac{3\\cdot(-4)-1\\cdot 2}{3-1}\\right)=Q\\left(\\dfrac{18}{2},\\ \\dfrac{-14}{2}\\right)=Q(9, -7)$$",
    "questionPlan": {
      "reason": "두 점 사이의 거리와 선분 외분점의 좌표를 각각 구하는 순수 평면좌표 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "두 점 사이의 거리 공식과 외분점 공식 적용만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "내분점 대신 $3:1$ 외분점 좌표를 구하고 거리가 정수 $10$이 되도록 좌표를 재설계했다.",
    "primaryMethod": "두 점 사이의 거리 공식으로 $\\overline{AB}=10$을 구한다.",
    "decisiveStep": "$3:1$ 외분점 공식으로 $Q(9,-7)$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-207",
    "problemTypeKey": "PT_COORD_SECTION",
    "templateKey": "TPL_SECTION_EXTERNAL"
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
      "소수 집합",
      "부분집합의 개수"
    ],
    "content": "3. 전체집합 $U$는 $14$ 이하의 자연수 전체의 집합이고, $P$는 $14$ 이하의 소수 전체의 집합이다. $n(X-P)\\cdot n(X\\cup P^c)=24$를 만족시키는 $U$의 부분집합 $X$의 개수를 구하는 과정을 서술하시오. [6점]",
    "choices": [],
    "answer": "$476$",
    "solution": "전체집합 $U=\\{1, 2, \\cdots, 14\\}$이므로 $n(U)=14$이고, $14$ 이하의 소수의 집합은 $P=\\{2, 3, 5, 7, 11, 13\\}$이므로 $n(P)=6$, $n(P^c)=8$이다.\n$a=n(X-P)=n(X\\cap P^c)$, $b=n(X\\cap P)$라 하면 $0\\le a\\le 8$, $0\\le b\\le 6$이다.\n한편 $X\\cup P^c=P^c\\cup(X\\cap P)$이고 $P^c$와 $X\\cap P$는 서로소이므로\n$$n(X\\cup P^c)=8+b$$\n주어진 조건은 $a(8+b)=24$이고 $8\\le 8+b\\le 14$, $0\\le a\\le 8$이므로 가능한 $(a, 8+b)$는 $(3, 8)$과 $(2, 12)$뿐이다.\n(1) $a=3, b=0$일 때: $P^c$에서 $3$개, $P$에서 $0$개를 선택하므로 ${}_8\\mathrm{C}_3\\times{}_6\\mathrm{C}_0=56$개\n(2) $a=2, b=4$일 때: $P^c$에서 $2$개, $P$에서 $4$개를 선택하므로 ${}_8\\mathrm{C}_2\\times{}_6\\mathrm{C}_4=28\\times 15=420$개\n따라서 구하는 부분집합 $X$의 개수는 $56+420=476$이다.",
    "questionPlan": {
      "reason": "소수 집합과 여집합 원소 개수의 곱이 24가 되는 부분집합 X의 개수를 구하는 순수 집합 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "a(8+b)=24 부정방정식의 가능 순서쌍을 약수 범위로 거른 뒤 조합으로 개수를 합산하는 순수 논리 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "전체집합을 $14$ 이하 자연수로 확장해 $a(8+b)=24$의 두 해 $(3,0), (2,4)$를 조합으로 세게 했다.",
    "primaryMethod": "$a=n(X\\cap P^c), b=n(X\\cap P)$로 두어 $a(8+b)=24$ ($0\\le a\\le 8, 8\\le 8+b\\le 14$)를 세운다.",
    "decisiveStep": "$(a,b)=(3,0), (2,4)$에 대해 ${}_8\\mathrm{C}_3+{}_8\\mathrm{C}_2\\cdot{}_6\\mathrm{C}_4=56+420=476$을 계산한다.",
    "crossConceptKeys": [],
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
      "원 위의 점과 원점 사이 거리",
      "정수 개수"
    ],
    "content": "4. 원 $(x-5)^2+(y-12)^2=49$ 위의 점 $P$에 대하여 원점 $O(0, 0)$과 점 $P$ 사이의 거리 $\\overline{OP}$가 정수가 되도록 하는 점 $P$의 개수를 구하시오. [6점]",
    "choices": [],
    "answer": "$28$",
    "solution": "원의 중심을 $C(5, 12)$라 하면 반지름의 길이는 $r=7$이고, 원점 $O(0, 0)$에서 중심 $C$까지의 거리는\n$$\\overline{OC}=\\sqrt{5^2+12^2}=\\sqrt{25+144}=13$$\n원 위의 점 $P$에 대하여 $\\overline{OP}$의 최솟값은 $\\overline{OC}-r=13-7=6$이고, 최댓값은 $\\overline{OC}+r=13+7=20$이다.\n즉 $6\\le\\overline{OP}\\le 20$이다.\n- $\\overline{OP}=6$인 점과 $\\overline{OP}=20$인 점은 직선 $OC$와 원의 교점으로 각각 $1$개씩 총 $2$개이다.\n- $7\\le\\overline{OP}\\le 19$인 정수 $13$개의 값에 대해서는 직선 $OC$를 기준으로 대칭으로 각각 $2$개씩 존재하므로 $2\\times 13=26$개이다.\n따라서 구하는 점 $P$의 개수는 $2+26=28$이다.",
    "questionPlan": {
      "reason": "원점과 원 위의 점 사이의 거리가 정수가 되는 점의 개수를 최대·최소 거리를 이용해 세는 순수 원 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "원점-중심 거리 13과 반지름 7로 최솟값·최댓값을 구한 뒤 대칭점 개수를 합산하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "피타고라스 수 $(5, 12, 13)$과 반지름 $7$을 조합해 $6\\le\\overline{OP}\\le 20$ 구간에서 정수 거리 점을 세게 했다.",
    "primaryMethod": "$\\overline{OC}=13, r=7$에서 $6\\le\\overline{OP}\\le 20$임을 구한다.",
    "decisiveStep": "양 끝점 $6, 20$ 각 $1$개와 사이 정수 $13$개 각 $2$개를 합해 $2+26=28$을 계산한다.",
    "crossConceptKeys": [
      "CC_DISTANCE_TWO_POINTS"
    ],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-223",
    "problemTypeKey": null,
    "templateKey": null
  }
];
