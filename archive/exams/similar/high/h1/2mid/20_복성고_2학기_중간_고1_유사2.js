window.examTitle = "20_복성고_2학기_중간_고1_유사2";
window.examDisplayTitle = "2020 복성고 2학기 중간고사 고1 수학 유사2";
window.examMeta = {
  "stem": "20_복성고_2학기_중간_고1_유사2",
  "sourceArchiveFile": "original/high/h1/2mid/20_복성고_2학기_중간_고1_기출.js",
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
    4,
    2,
    5,
    3,
    2,
    1,
    1,
    5,
    5,
    4,
    2,
    1,
    4,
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
    "points": 3.3,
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
    "category": "집합의 연산",
    "tags": [
      "수학(하)",
      "집합",
      "차집합",
      "합집합"
    ],
    "content": "두 집합 $A, B$가 $A=\\{1,4,7,10\\}$, $A-B=\\{1,10\\}$, $B-A=\\{2,5,8\\}$을 만족시킬 때, 집합 $B$의 모든 원소의 합은? [3.3점]",
    "choices": [
      "26",
      "22",
      "24",
      "28",
      "30"
    ],
    "answer": "①",
    "solution": "$A\\cap B = A-(A-B) = \\{1,4,7,10\\}-\\{1,10\\} = \\{4,7\\}$이다.\n$B = (A\\cap B)\\cup(B-A) = \\{4,7\\}\\cup\\{2,5,8\\} = \\{2,4,5,7,8\\}$이므로\n집합 $B$의 모든 원소의 합은 $2+4+5+7+8=26$이다.",
    "questionPlan": {
      "reason": "유한집합의 원소와 차집합 연산만으로 구성된 순수 수식 문항이므로 도형이 필요하지 않음.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "집합의 연산을 단계별 등식으로 전개하므로 해설용 도형이 필요하지 않음.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "차집합으로부터 교집합을 구한 뒤 여분 차집합과 합쳐 집합 $B$의 원소의 합을 구하는 1단계 문항이다.",
    "primaryMethod": "$A\\cap B=A-(A-B)$를 먼저 구한 뒤 $B=(A\\cap B)\\cup(B-A)$로 집합 $B$의 원소를 모두 찾는다.",
    "decisiveStep": "$A-B=\\{1,10\\}$을 $A$에서 제외하여 $A\\cap B=\\{4,7\\}$을 확정하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-089",
    "problemTypeKey": "PT_SET_OPERATION",
    "templateKey": "TPL_DIRECT_MIXED_OPERATION"
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3.4,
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
    "category": "집합의 연산",
    "tags": [
      "수학(하)",
      "여집합",
      "부분집합",
      "포함관계"
    ],
    "content": "전체집합 $U$의 공집합이 아닌 두 부분집합 $A, B$에 대하여 $(A\\cup B)\\cap A^c=\\varnothing$일 때, 다음 중 항상 옳은 것은? [3.4점]",
    "choices": [
      "$A\\subset B$",
      "$A\\cap B=A$",
      "$A^c\\subset B^c$",
      "$A-B=\\varnothing$",
      "$B\\cup A^c=U$"
    ],
    "answer": "③",
    "solution": "$(A\\cup B)\\cap A^c = (A\\cap A^c)\\cup(B\\cap A^c) = \\varnothing\\cup(B-A) = B-A = \\varnothing$이다.\n따라서 $B\\subset A$가 성립하므로 여집합의 포함관계에 의해 $A^c\\subset B^c$가 항상 옳다.",
    "questionPlan": {
      "reason": "집합 연산식의 동치 변형과 포함관계 판별을 묻는 순수 수식 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "분배법칙과 여집합의 성질을 이용해 포함관계를 도출하므로 도형이 불필요하다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분배법칙으로 주어진 식을 차집합으로 정리한 뒤 여집합의 포함관계로 동치인 명제를 찾는 2단계 문항이다.",
    "primaryMethod": "분배법칙으로 $(A\\cup B)\\cap A^c=B-A=\\varnothing$을 이끌어 $B\\subset A$로 해석한다.",
    "decisiveStep": "$B\\subset A$에서 여집합의 포함관계가 반대로 바뀌어 $A^c\\subset B^c$가 됨을 판정하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_SUBSET_EQUIVALENCE"
    ],
    "integrationPattern": "SEQUENTIAL",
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
    "points": 4.0,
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
    "category": "집합의 원소의 개수",
    "tags": [
      "수학(하)",
      "드모르간법칙",
      "원소의개수"
    ],
    "content": "전체집합 $U$의 두 부분집합 $A, B$가 $n(U)=65$, $n(A^c\\cap B^c)=12$, $n(A)=29$, $n(B)=38$을 만족시킬 때, $n(A\\cap B)$의 값은? [4.0점]",
    "choices": [
      "10",
      "11",
      "12",
      "13",
      "14"
    ],
    "answer": "⑤",
    "solution": "드모르간의 법칙에 의하여 $A^c\\cap B^c=(A\\cup B)^c$이므로\n$n(A\\cup B)=n(U)-n((A\\cup B)^c)=65-12=53$이다.\n따라서 $n(A\\cap B)=n(A)+n(B)-n(A\\cup B)=29+38-53=14$이다.",
    "questionPlan": {
      "reason": "집합의 원소의 개수 공식을 적용하는 순수 수식 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "드모르간의 법칙과 포함·배제 원리의 대수적 계산으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "드모르간의 법칙으로 합집합의 원소 개수를 먼저 역산한 뒤 교집합의 원소 개수를 구하는 2단계 문항이다.",
    "primaryMethod": "$n(A^c\\cap B^c)=n((A\\cup B)^c)$로부터 $n(A\\cup B)=53$을 구해 교집합의 원소 개수를 계산한다.",
    "decisiveStep": "$n(A\\cup B)=65-12=53$을 구한 뒤 $29+38-53=14$를 계산하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-087",
    "problemTypeKey": "PT_SET_CARDINALITY",
    "templateKey": "TPL_OPERATION_CARDINALITY_COMPOSITE"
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
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-01",
    "subUnitKey": "H15-SB-01-SET_BASIC",
    "conceptClusterKey": "H15-SB-01-SET_BASIC",
    "category": "집합의 포함관계",
    "tags": [
      "수학(하)",
      "진리집합",
      "부분집합",
      "이차부등식"
    ],
    "content": "전체집합 $U=\\{x\\mid x\\text{는 12 이하의 자연수}\\}$에 대하여 두 조건 $p$: '$x$는 12의 약수이다.', $q$: '$x^2-9x+14\\leq 0$'의 진리집합을 각각 $P, Q$라 하자. 집합 $X$가 $(P\\cap Q)\\subset X\\subset (P\\cup Q)$를 만족시키고 $1\\notin X$일 때, 집합 $X$의 개수는? [4.1점]",
    "choices": [
      "1",
      "2",
      "4",
      "8",
      "16"
    ],
    "answer": "④",
    "solution": "$P=\\{1,2,3,4,6,12\\}$이고, $x^2-9x+14=(x-2)(x-7)\\leq 0$에서 $2\\leq x\\leq 7$이므로 $Q=\\{2,3,4,5,6,7\\}$이다.\n따라서 $P\\cap Q=\\{2,3,4,6\\}$, $P\\cup Q=\\{1,2,3,4,5,6,7,12\\}$이다.\n조건에서 $1\\notin X$이므로 $X$는 $\\{2,3,4,6\\}$을 반드시 포함하고 $\\{2,3,4,5,6,7,12\\}$의 부분집합이어야 한다.\n그러므로 선택 가능한 원소는 $5, 7, 12$의 $3$개이고, 집합 $X$의 개수는 $2^3=8$이다.",
    "questionPlan": {
      "reason": "진리집합과 부분집합의 개수를 구하는 순수 수식 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "두 진리집합을 원소나열법으로 구해 부분집합 개수를 계산하므로 도형이 불필요하다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차부등식의 진리집합을 구하고 교집합·합집합 및 특정 원소 제외 조건을 반영해 부분집합 개수를 구하는 문항이다.",
    "primaryMethod": "진리집합 $P, Q$의 교집합과 합집합을 구한 뒤 $1\\notin X$ 조건을 적용해 자유 원소의 개수를 센다.",
    "decisiveStep": "$P\\cup Q=\\{1,2,3,4,5,6,7,12\\}$에서 $1$을 제외한 뒤 $P\\cap Q=\\{2,3,4,6\\}$ 외의 원소 $5,7,12$로 $2^3=8$을 얻는 단계이다.",
    "crossConceptKeys": [
      "CC_TRUTHSET_INEQUALITY"
    ],
    "conditionKeys": [
      "COND_ELEMENT_EXCLUSION"
    ],
    "integrationPattern": "SEQUENTIAL",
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
    "points": 5.0,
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
    "category": "배수의 집합",
    "tags": [
      "수학(하)",
      "배수",
      "약수",
      "부분집합"
    ],
    "content": "자연수 $n$에 대하여 $n$의 양의 배수의 집합을 $A_n$이라 하자. $(A_6\\cap A_8)\\cap(A_4\\cup A_{12})\\subset A_k$를 만족시키는 모든 자연수 $k$의 값의 합은? [5.0점]",
    "choices": [
      "56",
      "60",
      "64",
      "68",
      "72"
    ],
    "answer": "②",
    "solution": "$6$과 $8$의 최소공배수는 $24$이므로 $A_6\\cap A_8=A_{24}$이다.\n또 $12$는 $4$의 배수이므로 $A_{12}\\subset A_4$이고, 따라서 $A_4\\cup A_{12}=A_4$이다.\n$24$는 $4$의 배수이므로 $A_{24}\\subset A_4$이고, 좌변은 $A_{24}\\cap A_4=A_{24}$가 된다.\n$A_{24}\\subset A_k$가 성립하려면 $k$는 $24$의 양의 약수이어야 하므로\n$k\\in\\{1,2,3,4,6,8,12,24\\}$이다.\n따라서 구하는 모든 자연수 $k$의 값의 합은 $1+2+3+4+6+8+12+24=60$이다.",
    "questionPlan": {
      "reason": "배수의 집합 사이의 연산과 포함관계를 다루는 순수 수식 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "최소공배수와 약수 성질을 이용한 집합 정리로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "교집합과 합집합으로 이루어진 배수 집합을 단일 배수 집합 $A_{24}$로 정리한 뒤 모든 약수 $k$의 합을 구하는 문항이다.",
    "primaryMethod": "최소공배수와 배수 포함관계로 $(A_6\\cap A_8)\\cap(A_4\\cup A_{12})=A_{24}$를 이끌고 $k\\mid 24$인 모든 약수의 합을 구한다.",
    "decisiveStep": "$A_{12}\\subset A_4$를 이용해 좌변을 $A_{24}$로 단순화하고 $A_{24}\\subset A_k$를 $k$가 $24$의 약수인 조건으로 바꾸는 단계이다.",
    "crossConceptKeys": [
      "CC_LCM_GCD"
    ],
    "conditionKeys": [
      "COND_DIVISIBILITY"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-084",
    "problemTypeKey": "PT_SET_INCLUSION",
    "templateKey": "TPL_INCLUSION_DIRECT"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 5.1,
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
    "category": "집합의 연산",
    "tags": [
      "수학(하)",
      "드모르간법칙",
      "차집합",
      "교집합"
    ],
    "content": "전체집합 $U=\\{1,2,3,4,5,6,7,8\\}$의 두 부분집합 $A, B$가 $A\\cup B^c=\\{1,2,3,5,6,8\\}$, $A^c\\cup B=\\{2,3,4,6,7,8\\}$, $(A\\cup B)^c=\\{8\\}$을 만족시킬 때, 집합 $A\\cap B$의 모든 원소의 합은? [5.1점]",
    "choices": [
      "7",
      "8",
      "9",
      "10",
      "11"
    ],
    "answer": "⑤",
    "solution": "드모르간의 법칙에 의하여\n$B-A = (A\\cup B^c)^c = U-\\{1,2,3,5,6,8\\} = \\{4,7\\}$,\n$A-B = (A^c\\cup B)^c = U-\\{2,3,4,6,7,8\\} = \\{1,5\\}$이다.\n전체집합 $U$는 서로소인 네 영역 $A-B$, $B-A$, $A\\cap B$, $(A\\cup B)^c$로 분할되므로\n$A\\cap B = U-\\bigl((A-B)\\cup(B-A)\\cup(A\\cup B)^c\\bigr) = \\{1,2,3,4,5,6,7,8\\}-\\{1,4,5,7,8\\} = \\{2,3,6\\}$이다.\n따라서 $A\\cap B$의 모든 원소의 합은 $2+3+6=11$이다.",
    "questionPlan": {
      "reason": "유한집합의 여집합과 드모르간 법칙 연산을 다루는 순수 수식 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "전체집합의 4영역 분할을 대수적으로 계산하여 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "드모르간의 법칙으로 두 차집합을 먼저 추출한 뒤 전체집합의 분할을 이용해 교집합의 원소를 구하는 3단계 문항이다.",
    "primaryMethod": "$(A\\cup B^c)^c=B-A$와 $(A^c\\cup B)^c=A-B$를 구해 전체집합에서 $(A-B), (B-A), (A\\cup B)^c$를 제외한다.",
    "decisiveStep": "주어진 두 합집합의 여집합이 각각 $B-A$와 $A-B$임을 파악해 $A\\cap B=\\{2,3,6\\}$을 얻는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_DISJOINT_PARTITION"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-091",
    "problemTypeKey": "PT_SET_OPERATION_LAW",
    "templateKey": "TPL_OPERATION_LAW_JUDGMENT"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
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
    "category": "집합의 연산",
    "tags": [
      "수학(하)",
      "가우스기호",
      "소수부분",
      "집합연산"
    ],
    "content": "양의 실수 전체의 집합에서 자연수 $n$에 대하여 $A_n=\\left\\{x\\,\\middle|\\, x-[x]=\\dfrac{1}{n}\\right\\}$, $B_n=\\{x\\mid [x]=n\\}$이라 하자. $(B_1\\cup B_3)\\cap(A_2\\cup A_4\\cup A_5)$의 모든 원소의 합을 $k$라 할 때, $20k$의 값은? (단, $[x]$는 $x$보다 크지 않은 최대의 정수이다.) [5.2점]",
    "choices": [
      "274",
      "276",
      "278",
      "280",
      "282"
    ],
    "answer": "③",
    "solution": "$x=[x]+(x-[x])$에서 $[x]$는 $x$의 정수부분, $x-[x]$는 $x$의 소수부분을 뜻한다.\n$B_1\\cup B_3$의 원소는 정수부분이 $1$ 또는 $3$인 양의 실수이고,\n$A_2\\cup A_4\\cup A_5$의 원소는 소수부분이 $\\dfrac{1}{2}, \\dfrac{1}{4}, \\dfrac{1}{5}$ 중 하나인 양의 실수이다.\n따라서 $(B_1\\cup B_3)\\cap(A_2\\cup A_4\\cup A_5)$의 원소는\n$1+\\dfrac{1}{2},\\; 1+\\dfrac{1}{4},\\; 1+\\dfrac{1}{5},\\; 3+\\dfrac{1}{2},\\; 3+\\dfrac{1}{4},\\; 3+\\dfrac{1}{5}$의 $6$개이다.\n모든 원소의 합 $k$는\n$k = 3\\times(1+3) + 2\\left(\\dfrac{1}{2}+\\dfrac{1}{4}+\\dfrac{1}{5}\\right) = 12 + 2\\times\\dfrac{19}{20} = 12 + \\dfrac{19}{10} = \\dfrac{139}{10}$이다.\n따라서 $20k = 20\\times\\dfrac{139}{10} = 278$이다.",
    "questionPlan": {
      "reason": "정수부분과 소수부분 조건으로 정의된 집합의 교집합을 구하는 순수 수식 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "정수부분과 소수부분의 조합을 나열하고 합산하므로 도형이 불필요하다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "가우스 기호로 정의된 두 집합족의 합집합과 교집합을 정수부분·소수부분의 조합으로 해석해 합을 구하는 고난도 문항이다.",
    "primaryMethod": "$B_1\\cup B_3$을 정수부분 조건($1$ 또는 $3$)으로, $A_2\\cup A_4\\cup A_5$를 소수부분 조건으로 해석하여 $6$개의 원소를 모두 합산한다.",
    "decisiveStep": "원소의 형태가 $[x]+(x-[x])$임을 이용해 정수부분 $1, 3$과 소수부분 $\\frac{1}{2},\\frac{1}{4},\\frac{1}{5}$의 곱집합 $6$개 원소를 도출하는 단계이다.",
    "crossConceptKeys": [
      "CC_FLOOR_FRACTIONAL_PART"
    ],
    "conditionKeys": [
      "COND_INTEGER_PART_DECOMP"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-091",
    "problemTypeKey": "PT_SET_OPERATION_LAW",
    "templateKey": "TPL_OPERATION_LAW_JUDGMENT"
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
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-02",
    "subUnitKey": "H15-SB-02-NECESSARY_SUFFICIENT",
    "conceptClusterKey": "H15-SB-02-NECESSARY_SUFFICIENT",
    "category": "필요조건과 충분조건",
    "tags": [
      "수학(하)",
      "필요조건",
      "충분조건",
      "절댓값부등식"
    ],
    "content": "실수 $x$에 대하여 조건 '$|x-1|\\leq 3$'은 '$x\\geq a$'이기 위한 충분조건이고, '$|x-b|\\leq 1$'이기 위한 필요조건이다. $a$의 최댓값과 $b$의 최댓값의 합은? (단, $a, b$는 실수) [4.2점]",
    "choices": [
      "-1",
      "1",
      "2",
      "3",
      "5"
    ],
    "answer": "②",
    "solution": "$|x-1|\\leq 3$에서 $-3\\leq x-1\\leq 3$이므로 $-2\\leq x\\leq 4$이다.\n$|x-b|\\leq 1$에서 $-1\\leq x-b\\leq 1$이므로 $b-1\\leq x\\leq b+1$이다.\n'$|x-1|\\leq 3$'이 '$x\\geq a$'이기 위한 충분조건이므로 $\\{x\\mid -2\\leq x\\leq 4\\}\\subset\\{x\\mid x\\geq a\\}$에서 $a\\leq -2$이다. 따라서 $a$의 최댓값은 $-2$이다.\n또 '$|x-1|\\leq 3$'이 '$|x-b|\\leq 1$'이기 위한 필요조건이므로 $\\{x\\mid b-1\\leq x\\leq b+1\\}\\subset\\{x\\mid -2\\leq x\\leq 4\\}$에서 $b-1\\geq -2$이고 $b+1\\leq 4$, 즉 $-1\\leq b\\leq 3$이다.\n따라서 $b$의 최댓값은 $3$이므로 구하는 합은 $-2+3=1$이다.",
    "questionPlan": {
      "reason": "절댓값 부등식의 진리집합 포함관계를 부등식으로 판정하는 순수 수식 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "수직선 구간 포함 부등식의 대수적 정리로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값 부등식으로 주어진 진리집합을 구하고 충분조건·필요조건의 포함 방향에 따라 두 상수의 최댓값을 구하는 문항이다.",
    "primaryMethod": "각 조건의 진리집합을 구간으로 구한 뒤 충분조건($\\subset$)과 필요조건($\\supset$)의 포함관계로 $a, b$의 범위를 정한다.",
    "decisiveStep": "필요조건 방향을 $\\{x\\mid b-1\\leq x\\leq b+1\\}\\subset\\{x\\mid -2\\leq x\\leq 4\\}$로 정확히 세워 $-1\\leq b\\leq 3$을 얻는 단계이다.",
    "crossConceptKeys": [
      "CC_ABS_INEQUALITY"
    ],
    "conditionKeys": [
      "COND_INCLUSION_DIRECTION"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-097",
    "problemTypeKey": "PT_NEC_SUFF_RELATION",
    "templateKey": null
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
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
    "category": "절대부등식",
    "tags": [
      "수학(하)",
      "산술기하평균",
      "직선의방정식",
      "최솟값"
    ],
    "content": "두 양수 $a, b$에 대하여 직선 $\\dfrac{x}{a}+\\dfrac{y}{b}=1$이 점 $(2,8)$을 지날 때, $a+b$의 최솟값은? [4.3점]",
    "choices": [
      "18",
      "16",
      "20",
      "22",
      "24"
    ],
    "answer": "①",
    "solution": "직선 $\\dfrac{x}{a}+\\dfrac{y}{b}=1$이 점 $(2,8)$을 지나므로 $\\dfrac{2}{a}+\\dfrac{8}{b}=1$이다.\n$a>0, b>0$이므로 산술평균과 기하평균의 관계에 의하여\n$a+b = (a+b)\\left(\\dfrac{2}{a}+\\dfrac{8}{b}\\right) = 10+\\dfrac{8a}{b}+\\dfrac{2b}{a} \\geq 10+2\\sqrt{\\dfrac{8a}{b}\\cdot\\dfrac{2b}{a}} = 10+8 = 18$이다.\n등호는 $\\dfrac{8a}{b}=\\dfrac{2b}{a}$, 즉 $b=2a$일 때 성립하며 이때 $a=6, b=12$이다.\n따라서 $a+b$의 최솟값은 $18$이다.",
    "questionPlan": {
      "reason": "절편 방정식에 점을 대입해 산술·기하 평균을 적용하는 순수 수식 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "식의 곱 전개와 산술·기하 부등식으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "역수 합이 $1$인 조건식에 $(a+b)$를 곱해 전개한 뒤 산술·기하 평균의 관계를 적용해 최솟값을 구하는 문항이다.",
    "primaryMethod": "$\\frac{2}{a}+\\frac{8}{b}=1$을 $(a+b)$에 곱하여 전개한 뒤 $\\frac{8a}{b}+\\frac{2b}{a}$에 산술·기하 평균을 적용한다.",
    "decisiveStep": "$a+b=(a+b)\\left(\\frac{2}{a}+\\frac{8}{b}\\right)$로 변형해 곱이 상수가 되는 항을 만드는 단계이다.",
    "crossConceptKeys": [
      "CC_LINE_INTERCEPT_FORM"
    ],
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
    "standardUnitKey": "H15-SB-02",
    "subUnitKey": "H15-SB-02-PROOF",
    "conceptClusterKey": "H15-SB-02-PROOF",
    "category": "절대부등식",
    "tags": [
      "수학(하)",
      "코시슈바르츠부등식",
      "최댓값"
    ],
    "content": "실수 $x, y$가 $x^2+y^2=20$을 만족시킬 때, $2x+4y$의 최댓값은? [4.4점]",
    "choices": [
      "20",
      "16",
      "18",
      "22",
      "24"
    ],
    "answer": "①",
    "solution": "실수 $x, y$에 대하여 코시-슈바르츠 부등식에 의하여\n$(2^2+4^2)(x^2+y^2)\\geq (2x+4y)^2$이 성립한다.\n$x^2+y^2=20$을 대입하면 $20\\times 20\\geq (2x+4y)^2$, 즉 $(2x+4y)^2\\leq 400$이므로\n$-20\\leq 2x+4y\\leq 20$이다.\n등호는 $\\dfrac{x}{2}=\\dfrac{y}{4}$, 즉 $x=2, y=4$일 때 성립한다.\n따라서 $2x+4y$의 최댓값은 $20$이다.",
    "questionPlan": {
      "reason": "제곱합 조건에서 일차식의 최댓값을 구하는 순수 수식 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "코시-슈바르츠 부등식의 직접 대입으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실수 조건과 제곱합이 주어졌을 때 코시-슈바르츠 부등식을 이용해 일차식의 최댓값을 구하는 문항이다.",
    "primaryMethod": "코시-슈바르츠 부등식 $(2^2+4^2)(x^2+y^2)\\geq(2x+4y)^2$을 적용해 $2x+4y$의 최댓값을 구한다.",
    "decisiveStep": "계수 $(2, 4)$와 변수 $(x, y)$를 대응시켜 $(2x+4y)^2\\leq 400$을 얻는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_NUMBER"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-099",
    "problemTypeKey": "PT_ABSOLUTE_INEQUALITY_PROOF",
    "templateKey": null
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 3.5,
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
    "category": "합성함수",
    "tags": [
      "수학(하)",
      "합성함수",
      "그래프"
    ],
    "content": "정의역이 $\\{x\\mid 0\\leq x\\leq 5\\}$인 함수 $y=f(x)$의 그래프와 직선 $y=x$가 아래 그림과 같을 때, $(f\\circ f)(a)=4$를 만족시키는 상수 $a$의 값은? [3.5점]",
    "choices": [
      "1",
      "2",
      "3",
      "4",
      "5"
    ],
    "answer": "⑤",
    "solution": "그래프에서 함수 $y=f(x)$는 $(0,5)$, $(3,4)$, $(5,3)$을 차례로 잇는 선분으로 이루어져 있다.\n$(f\\circ f)(a)=f(f(a))=4$에서 $f(t)=4$를 만족시키는 $t$를 찾으면 $t=3$이다.\n다시 $f(a)=3$을 만족시키는 $a$를 그래프에서 읽으면 $a=5$이다.\n따라서 구하는 $a$의 값은 $5$이다.",
    "questionPlan": {
      "diagramType": "COORDINATE_PLANE",
      "title": "y=f(x)와 y=x 그래프",
      "xRange": [
        0,
        5.5
      ],
      "yRange": [
        0,
        5.5
      ],
      "grid": {
        "stepX": 1,
        "stepY": 1,
        "show": true
      },
      "axes": {
        "xLabel": "x",
        "yLabel": "y",
        "originLabel": "O"
      },
      "curves": [
        {
          "id": "f",
          "type": "POLYLINE",
          "points": [
            [
              0,
              5
            ],
            [
              3,
              4
            ],
            [
              5,
              3
            ]
          ],
          "stroke": "#111111",
          "label": "y=f(x)",
          "labelPos": [
            1.5,
            4.7
          ]
        },
        {
          "id": "id",
          "type": "LINE_SEGMENT",
          "points": [
            [
              0,
              0
            ],
            [
              5.2,
              5.2
            ]
          ],
          "stroke": "#666666",
          "dashed": true,
          "label": "y=x",
          "labelPos": [
            4.6,
            5.0
          ]
        }
      ],
      "points": [
        {
          "coord": [
            0,
            5
          ],
          "label": "5",
          "axisTick": "y"
        },
        {
          "coord": [
            3,
            4
          ],
          "dot": true
        },
        {
          "coord": [
            5,
            3
          ],
          "dot": true
        }
      ],
      "guides": [
        {
          "from": [
            3,
            0
          ],
          "to": [
            3,
            4
          ],
          "dashed": true,
          "xLabel": "3"
        },
        {
          "from": [
            0,
            4
          ],
          "to": [
            3,
            4
          ],
          "dashed": true,
          "yLabel": "4"
        },
        {
          "from": [
            5,
            0
          ],
          "to": [
            5,
            3
          ],
          "dashed": true,
          "xLabel": "5"
        },
        {
          "from": [
            0,
            3
          ],
          "to": [
            5,
            3
          ],
          "dashed": true,
          "yLabel": "3"
        }
      ],
      "mode": "READY"
    },
    "solutionPlan": {
      "diagramType": "COORDINATE_PLANE",
      "title": "합성함수 역추적 경로",
      "xRange": [
        0,
        5.5
      ],
      "yRange": [
        0,
        5.5
      ],
      "grid": {
        "stepX": 1,
        "stepY": 1,
        "show": true
      },
      "curves": [
        {
          "id": "f",
          "type": "POLYLINE",
          "points": [
            [
              0,
              5
            ],
            [
              3,
              4
            ],
            [
              5,
              3
            ]
          ],
          "stroke": "#111111",
          "label": "y=f(x)"
        },
        {
          "id": "id",
          "type": "LINE_SEGMENT",
          "points": [
            [
              0,
              0
            ],
            [
              5.2,
              5.2
            ]
          ],
          "stroke": "#666666",
          "dashed": true,
          "label": "y=x"
        }
      ],
      "tracePath": [
        {
          "from": [
            0,
            4
          ],
          "to": [
            3,
            4
          ],
          "arrow": true,
          "color": "#d93025"
        },
        {
          "from": [
            3,
            4
          ],
          "to": [
            3,
            3
          ],
          "arrow": true,
          "color": "#d93025"
        },
        {
          "from": [
            3,
            3
          ],
          "to": [
            5,
            3
          ],
          "arrow": true,
          "color": "#1a73e8"
        },
        {
          "from": [
            5,
            3
          ],
          "to": [
            5,
            0
          ],
          "arrow": true,
          "color": "#1a73e8",
          "label": "a=5"
        }
      ],
      "mode": "READY"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "그래프에서 함숫값이 주어진 역순으로 $f(t)=4$, $f(a)=3$을 차례로 읽어 미지수 $a$를 구하는 1단계 문항이다.",
    "primaryMethod": "그래프에서 $f(t)=4$인 $t=3$을 먼저 찾은 뒤 $f(a)=3$인 $a=5$를 역추적한다.",
    "decisiveStep": "합성함수 방정식 $f(f(a))=4$를 안쪽 값 $f(a)=3$과 바깥쪽 $a=5$의 두 단계로 풀어 읽는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-102",
    "problemTypeKey": "PT_COMPOSITION_EVALUATION",
    "templateKey": "TPL_COMPOSITION_VALUE_DIRECT"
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
    "subUnitKey": "H15-SB-03-FUNCTION_RELATION",
    "conceptClusterKey": "H15-SB-03-FUNCTION_RELATION",
    "category": "일대일 대응",
    "tags": [
      "수학(하)",
      "일대일대응",
      "절댓값",
      "기울기"
    ],
    "content": "실수 전체의 집합에서 정의된 함수 $f(x)=(2a-1)|x-3|+(a+4)x-7$이 일대일 대응이 되도록 하는 모든 정수 $a$의 개수는? [4.5점]",
    "choices": [
      "1",
      "2",
      "3",
      "4",
      "5"
    ],
    "answer": "⑤",
    "solution": "$x=3$을 기준으로 구간을 나누면\n$f(x)=\\begin{cases}(3a+3)x-3a-4 & (x\\geq 3)\\\\ (-a+5)x+3a-10 & (x<3)\\end{cases}$이다.\n함수 $f(x)$가 일대일 대응이 되려면 $x\\geq 3$일 때의 기울기와 $x<3$일 때의 기울기의 부호가 같고 $0$이 아니어야 한다.\n즉, $(3a+3)(-a+5)>0$이므로 $(a+1)(a-5)<0$에서 $-1<a<5$이다.\n따라서 정수 $a$는 $0, 1, 2, 3, 4$의 $5$개이다.",
    "questionPlan": {
      "reason": "절댓값을 포함한 일차함수의 일대일 대응 조건을 부등식으로 푸는 순수 수식 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "구간별 기울기의 곱이 양수라는 대수적 조건으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값 기준점 좌우의 기울기에 모두 미지수 $a$가 포함된 식을 세우고 이차부등식을 풀어 정수 개수를 구하는 문항이다.",
    "primaryMethod": "$x=3$ 좌우로 함수식을 나눈 뒤 두 직선의 기울기의 곱 $(3a+3)(-a+5)>0$을 푼다.",
    "decisiveStep": "일대일 대응 조건을 두 구간 기울기의 부호가 같음, 즉 $(3a+3)(-a+5)>0$으로 환원하는 단계이다.",
    "crossConceptKeys": [
      "CC_ABS_PIECEWISE_LINEAR"
    ],
    "conditionKeys": [
      "COND_SAME_SIGN_SLOPE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-106",
    "problemTypeKey": "PT_ONE_TO_ONE_BIJECTION",
    "templateKey": "TPL_BIJECTION_JUDGMENT_CONDITION"
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 5.3,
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
    "category": "합성함수",
    "tags": [
      "수학(하)",
      "합성함수",
      "주기성"
    ],
    "content": "함수 $f(x)=-x+5$에 대하여 $f^1(x)=f(x)$, $f^{n+1}(x)=(f\\circ f^n)(x)$ ($n$은 자연수)로 정의할 때, $f^{2020}(1)+f^{2021}(1)$의 값은? [5.3점]",
    "choices": [
      "2",
      "3",
      "4",
      "5",
      "6"
    ],
    "answer": "④",
    "solution": "$f^1(1)=f(1)=-1+5=4$,\n$f^2(1)=f(f^1(1))=f(4)=-4+5=1$,\n$f^3(1)=f(f^2(1))=f(1)=4$이므로 $f^n(1)$은 주기 $2$로 $4, 1$을 반복한다.\n따라서 $f^{2020}(1)=1$, $f^{2021}(1)=4$이므로\n$f^{2020}(1)+f^{2021}(1)=1+4=5$이다.",
    "questionPlan": {
      "reason": "합성함수의 반복 적용에 따른 주기성을 계산하는 순수 수식 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "초기 항 몇 개를 계산해 주기 $2$를 확인하므로 도형이 불필요하다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차함수의 반복 합성에서 주기 $2$를 발견해 홀수 차수와 짝수 차수 함숫값의 합을 구하는 문항이다.",
    "primaryMethod": "$f^1(1)=4, f^2(1)=1$을 계산해 주기 $2$의 순환성을 확인하고 짝수·홀수 차수 값을 합산한다.",
    "decisiveStep": "$f^2(x)=x$임을 확인해 $n$의 홀짝만으로 함숫값이 결정됨을 파악하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_PERIODIC_ITERATION"
    ],
    "integrationPattern": "NONE",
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
    "points": 4.6,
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
    "category": "역함수의 존재 조건",
    "tags": [
      "수학(하)",
      "이차함수",
      "역함수",
      "치역",
      "최솟값"
    ],
    "content": "정의역이 $\\{x\\mid x\\geq a\\}$인 함수 $f(x)=x^2-6x+11$의 역함수가 존재할 때, 함수 $y=f(x)$의 치역은 $\\{y\\mid y\\geq b\\}$이다. $a+b$의 최솟값은? [4.6점]",
    "choices": [
      "4",
      "5",
      "6",
      "7",
      "8"
    ],
    "answer": "②",
    "solution": "$f(x)=(x-3)^2+2$의 그래프는 아래로 볼록하고 대칭축이 $x=3$이다.\n정의역 $\\{x\\mid x\\geq a\\}$에서 역함수가 존재하려면 $f(x)$가 일대일 대응이어야 하므로 $a\\geq 3$이어야 한다.\n이때 $f(x)$는 $x\\geq a$에서 증가하므로 치역은 $\\{y\\mid y\\geq f(a)\\}$이고, 따라서 $b=f(a)=a^2-6a+11$이다.\n$a+b = a+(a^2-6a+11) = a^2-5a+11 = \\left(a-\\dfrac{5}{2}\\right)^2+\\dfrac{19}{4}$이다.\n$a\\geq 3$에서 꼭짓점 $a=\\dfrac{5}{2}$는 범위 왼쪽에 있으므로 $a=3$일 때 최소이다.\n따라서 $a+b$의 최솟값은 $3+f(3)=3+2=5$이다.",
    "questionPlan": {
      "reason": "이차함수의 단조성과 역함수 존재 조건을 대수적으로 판정하는 순수 수식 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "대칭축 비교와 이차식의 최솟값 계산으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "역함수가 존재할 정의역 하한 $a\\geq 3$과 치역 경계 $b=f(a)$를 결합해 제한 범위 이차함수의 최솟값을 구하는 문항이다.",
    "primaryMethod": "대칭축 $x=3$으로부터 $a\\geq 3$과 $b=f(a)$를 얻고 $a+f(a)$의 $a\\geq 3$에서의 최솟값을 구한다.",
    "decisiveStep": "$a+b=a^2-5a+11$의 축 $a=\\frac{5}{2}$가 $a\\geq 3$ 바깥에 있으므로 최솟값이 경계 $a=3$에서 발생함을 판단하는 단계이다.",
    "crossConceptKeys": [
      "CC_QUADRATIC_RESTRICTED_MIN"
    ],
    "conditionKeys": [
      "COND_BIJECTION_DOMAIN_BOUND"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-105",
    "problemTypeKey": "PT_INVERSE_GRAPH",
    "templateKey": "TPL_INVERSE_GRAPH_GEOMETRY"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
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
    "category": "여러 가지 함수",
    "tags": [
      "수학(하)",
      "일대일대응",
      "항등함수",
      "상수함수"
    ],
    "content": "집합 $X=\\{1,2,3,4\\}$에 대하여 $X$에서 $X$로의 일대일 대응, 항등함수, 상수함수를 각각 $f, g, h$라 하자. 세 함수가 다음 조건을 만족시킬 때, $f(4)+h(1)$의 값은? [3.5점]<br>(가) $f(1)+h(2)=5$<br>(나) $f(2)+f(3)=3$<br>(다) $f(1)\\times h(3)=6$",
    "choices": [
      "6",
      "4",
      "5",
      "7",
      "8"
    ],
    "answer": "①",
    "solution": "$h$는 상수함수이므로 $h(1)=h(2)=h(3)=c$ ($c\\in X$)라 둘 수 있다.\n조건 (가)에서 $f(1)+c=5$이고, 조건 (다)에서 $f(1)\\cdot c=6$이다.\n두 수 $f(1), c\\in\\{1,2,3,4\\}$의 합이 $5$, 곱이 $6$이므로 $\\{f(1), c\\}=\\{2, 3\\}$이다.\n조건 (나)에서 $f(2)+f(3)=3$이고 $f(2), f(3)\\in\\{1,2,3,4\\}$이므로 $\\{f(2), f(3)\\}=\\{1, 2\\}$이다.\n$f$는 일대일 대응이므로 $f(1)\\notin\\{1,2\\}$이어야 하고, 따라서 $f(1)=3$, $c=2$이다.\n그러면 $f(4)$는 남은 원소 $4$가 되므로 $f(4)=4$, $h(1)=2$이다.\n따라서 $f(4)+h(1)=4+2=6$이다.",
    "questionPlan": {
      "reason": "유한집합에서 특수 함수들의 조건을 추론하는 순수 논리 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "합·곱 조건과 일대일 대응의 배제 추론으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합과 곱이 주어진 두 수의 쌍을 일대일 대응의 치역 배제 조건과 결합해 $f(1), h(1), f(4)$를 확정하는 문항이다.",
    "primaryMethod": "상수함수 $h$를 상수 $c$로 두고 합·곱 조건으로 $\\{f(1),c\\}=\\{2,3\\}$을 구한 뒤 (나)와 일대일 대응으로 값을 확정한다.",
    "decisiveStep": "$f(2)+f(3)=3$에서 $\\{f(2),f(3)\\}=\\{1,2\\}$임을 파악해 $f(1)=3, c=2$로 갈라내는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_FINITE_BIJECTION_DEDUCTION"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-106",
    "problemTypeKey": "PT_ONE_TO_ONE_BIJECTION",
    "templateKey": "TPL_BIJECTION_JUDGMENT_CONDITION"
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
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-INVERSE_FUNCTION",
    "conceptClusterKey": "H15-SB-03-INVERSE_FUNCTION",
    "category": "역함수의 그래프",
    "tags": [
      "수학(하)",
      "역함수",
      "이차함수",
      "두점사이의거리"
    ],
    "content": "함수 $f(x)=x^2-4x+k$ ($x\\geq 2$)의 역함수를 $f^{-1}(x)$라 하자. 두 함수 $y=f(x)$와 $y=f^{-1}(x)$의 그래프가 서로 다른 두 점에서 만나고, 두 교점 사이의 거리가 $\\sqrt{2}$일 때, 상수 $k$의 값은? [4.7점]",
    "choices": [
      "3",
      "4",
      "5",
      "6",
      "7"
    ],
    "answer": "④",
    "solution": "함수 $f(x)=(x-2)^2+k-4$는 $x\\geq 2$에서 증가하므로, $y=f(x)$와 $y=f^{-1}(x)$의 교점은 모두 직선 $y=x$ 위에 있다.\n$x^2-4x+k=x$, 즉 $x^2-5x+k=0$의 서로 다른 두 실근을 $\\alpha, \\beta$ ($2\\leq \\alpha < \\beta$)라 하면\n근과 계수의 관계에 의하여 $\\alpha+\\beta=5$, $\\alpha\\beta=k$이다.\n두 교점 $(\\alpha, \\alpha)$와 $(\\beta, \\beta)$ 사이의 거리가 $\\sqrt{2}$이므로\n$\\sqrt{2}(\\beta-\\alpha)=\\sqrt{2}$에서 $\\beta-\\alpha=1$이다.\n$(\\beta-\\alpha)^2=(\\alpha+\\beta)^2-4\\alpha\\beta=25-4k=1$이므로 $4k=24$, 즉 $k=6$이다.\n실제로 $k=6$일 때 $x^2-5x+6=0$의 두 근은 $x=2, 3$으로 모두 $x\\geq 2$를 만족시킨다.\n따라서 $k=6$이다.",
    "questionPlan": {
      "reason": "증가함수와 역함수 그래프의 교점 거리를 대수적으로 구하는 순수 수식 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "이차방정식의 근과 계수의 관계 및 두 점 사이의 거리 식으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "증가함수와 역함수의 교점이 $y=x$ 위에 있음을 이용해 교점 거리 조건으로부터 미정계수 $k$를 역산하는 문항이다.",
    "primaryMethod": "$f(x)=x$의 두 근 $\\alpha, \\beta$에 대해 교점 거리 $\\sqrt{2}|\\alpha-\\beta|=\\sqrt{2}$와 근과 계수의 관계를 연립한다.",
    "decisiveStep": "두 교점이 직선 $y=x$ 위에 있으므로 거리가 $\\sqrt{2}|\\alpha-\\beta|$가 됨을 이용해 $|\\alpha-\\beta|=1$을 얻는 단계이다.",
    "crossConceptKeys": [
      "CC_VIETA_DISTANCE"
    ],
    "conditionKeys": [
      "COND_INCREASING_ON_DOMAIN"
    ],
    "integrationPattern": "SEQUENTIAL",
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
    "points": 5.4,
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
    "category": "합성함수와 역함수",
    "tags": [
      "수학(하)",
      "일대일대응",
      "합성함수",
      "역함수"
    ],
    "content": "집합 $X=\\{1,2,3,4,5,6\\}$에 대하여 일대일 대응 $f:X\\to X$가 다음 조건을 만족시킨다.<br>(가) $x=2, 3, 5$일 때, $(f\\circ f)(x)+f^{-1}(x)=2x$이다.<br>(나) $f(1)+f(4)=10$<br>$f(5)\\neq 5$일 때, $f(2)+f(5)+f(6)$의 값은? [5.4점]",
    "choices": [
      "6",
      "7",
      "8",
      "9",
      "10"
    ],
    "answer": "③",
    "solution": "조건 (가)에서 $x=5$일 때 $f(f(5))+f^{-1}(5)=10$이다. 치역이 $\\{1,2,3,4,5,6\\}$이고 $f(5)\\neq 5$이므로 $f^{-1}(5)\\neq 5$이다.\n따라서 순서쌍 $(f(f(5)),\\, f^{-1}(5))$로 가능한 것은 $(4, 6)$ 또는 $(6, 4)$뿐이다.\n만약 $f^{-1}(5)=4$, 즉 $f(4)=5$라면 조건 (나) $f(1)+f(4)=10$에서 $f(1)=5$가 되어 $f$가 일대일 대응이라는 데 모순이다.\n그러므로 $f^{-1}(5)=6$, $f(f(5))=4$이고, 즉 $f(6)=5$이다.\n조건 (나)에서 $f(1)+f(4)=10$이고 함숫값 $5$는 이미 $f(6)=5$로 쓰였으므로 $\\{f(1), f(4)\\}=\\{4, 6\\}$이다.\n남은 정의역 $\\{2, 3, 5\\}$는 남은 치역 $\\{1, 2, 3\\}$에 일대일 대응된다.\n이제 조건 (가)에서 $x=2$일 때 $f(f(2))+f^{-1}(2)=4$를 보자. 만약 $f^{-1}(2)=5$이면 $f(f(2))=-1$이 되어 불가능하고, $f^{-1}(2)=3$이면 $f(f(2))=1$, 즉 $f(3)=2$이고 $f(2)=1$이 된다. 그러면 $x=3$일 때 $f(f(3))+f^{-1}(3)=f(2)+f^{-1}(3)=1+f^{-1}(3)=6$에서 $f^{-1}(3)=5$, 즉 $f(5)=3$이 되는데 이때 $f(f(5))=f(3)=2\\neq 4$가 되어 모순이다.\n따라서 $f^{-1}(2)=2$, 즉 $f(2)=2$이다.\n남은 원소 $3, 5$는 $1, 3$에 대응되어야 하고, $f(f(5))=4$가 성립하려면 $f(5)=1$이고 $f(1)=4$여야 한다.\n자동으로 $f(4)=6$, $f(3)=3$이 되며, $x=3$일 때 $f(f(3))+f^{-1}(3)=3+3=6$도 성립한다.\n따라서 $f(2)+f(5)+f(6)=2+1+5=8$이다.",
    "questionPlan": {
      "reason": "유한집합의 일대일 대응과 합성·역함수 방정식을 경우 분리로 추론하는 순수 논리 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "단계적 모순 제거와 대응표 확정으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "경계값 $x=5$의 합 조건에서 경우를 나누고 일대일 대응과 $x=2, 3$의 방정식을 연쇄 대입해 유일 대응을 확정하는 최고난도 문항이다.",
    "primaryMethod": "$x=5$에서 $(f(f(5)),f^{-1}(5))$ 후보를 $(4,6),(6,4)$로 좁힌 뒤 조건 (나)와 $x=2,3$ 대입으로 유일 대응을 확정한다.",
    "decisiveStep": "$f^{-1}(5)=4$가 조건 (나)와 일대일 대응에 모순됨을 밝혀 $f(6)=5$와 $\\{f(1),f(4)\\}=\\{4,6\\}$을 분리하는 단계이다.",
    "crossConceptKeys": [
      "CC_FINITE_BIJECTION_LOGIC"
    ],
    "conditionKeys": [
      "COND_CASE_ELIMINATION"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-102",
    "problemTypeKey": "PT_COMPOSITION_EVALUATION",
    "templateKey": "TPL_COMPOSITION_VALUE_DIRECT"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 5.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "conceptClusterKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "category": "직선의 방정식",
    "tags": [
      "수학(상)",
      "직선의방정식",
      "수직",
      "원의방정식"
    ],
    "content": "제1사분면 위의 점 $A$와 제3사분면 위의 점 $B$에 대하여 두 점 $A, B$가 다음 조건을 만족시킨다.<br>(가) 두 점 $A, B$는 직선 $y=x$ 위에 있다.<br>(나) $\\overline{OB}=3\\overline{OA}$<br>점 $A$에서 $x$축에 내린 수선의 발을 $H$, 점 $B$에서 $y$축에 내린 수선의 발을 $L$이라 하자. 직선 $AL$과 직선 $BH$가 만나는 점을 $P$, 직선 $OP$가 직선 $HL$과 만나는 점을 $Q$라 하자. 세 점 $O, Q, H$를 지나는 원의 넓이가 $4\\pi$일 때, $\\overline{OA}\\times\\overline{OB}$의 값은? (단, $O$는 원점이다.) [5.5점]",
    "choices": [
      "72",
      "96",
      "108",
      "120",
      "144"
    ],
    "answer": "②",
    "solution": "점 $A$의 좌표를 $(t, t)$ ($t>0$)라 두면 조건 (가), (나)에 의해 $B(-3t, -3t)$이고, $\\overline{OA}=\\sqrt{2}t$, $\\overline{OB}=3\\sqrt{2}t$이다.\n수선의 발은 각각 $H(t, 0)$, $L(0, -3t)$이다.\n직선 $AL$은 두 점 $(t,t)$와 $(0,-3t)$를 지나므로 기울기가 $4$이고 방정식은 $y=4x-3t$이다.\n직선 $BH$는 두 점 $(-3t,-3t)$와 $(t,0)$을 지나므로 기울기가 $\\dfrac{3}{4}$이고 방정식은 $y=\\dfrac{3}{4}(x-t)$이다.\n두 직선의 교점 $P$의 좌표를 구하면 $4x-3t=\\dfrac{3}{4}x-\\dfrac{3}{4}t$에서 $\\dfrac{13}{4}x=\\dfrac{9}{4}t$, 즉 $x=\\dfrac{9}{13}t$, $y=-\\dfrac{3}{13}t$이다.\n따라서 직선 $OP$의 기울기는 $\\dfrac{-3/13}{9/13}=-\\dfrac{1}{3}$이다.\n한편 직선 $HL$은 두 점 $(t,0)$과 $(0,-3t)$를 지나므로 기울기가 $3$이다.\n두 직선 $OP$와 $HL$의 기울기의 곱이 $-\\dfrac{1}{3}\\times 3=-1$이므로 $OP\\perp HL$, 즉 $\\angle OQH=90^\\circ$이다.\n따라서 세 점 $O, Q, H$를 지나는 원은 선분 $OH$를 지름으로 하므로 반지름의 길이는 $\\dfrac{t}{2}$이다.\n이 원의 넓이가 $4\\pi$이므로 $\\pi\\left(\\dfrac{t}{2}\\right)^2=4\\pi$에서 $t=4$이다.\n그러므로 $\\overline{OA}\\times\\overline{OB}=(\\sqrt{2}t)(3\\sqrt{2}t)=6t^2=6\\times 16=96$이다.",
    "questionPlan": {
      "diagramType": "COORDINATE_PLANE",
      "title": "y=x 위의 두 점 A, B와 수선의 발 H, L 및 교점 P, Q",
      "xRange": [
        -3.6,
        1.8
      ],
      "yRange": [
        -3.6,
        1.8
      ],
      "axes": {
        "xLabel": "x",
        "yLabel": "y",
        "originLabel": "O"
      },
      "lines": [
        {
          "id": "yx",
          "points": [
            [
              -3.4,
              -3.4
            ],
            [
              1.6,
              1.6
            ]
          ],
          "stroke": "#888888",
          "dashed": true,
          "label": "y=x",
          "labelPos": [
            1.3,
            1.5
          ]
        },
        {
          "id": "AL",
          "points": [
            [
              1,
              1
            ],
            [
              0,
              -3
            ]
          ],
          "stroke": "#111111"
        },
        {
          "id": "BH",
          "points": [
            [
              -3,
              -3
            ],
            [
              1,
              0
            ]
          ],
          "stroke": "#111111"
        },
        {
          "id": "HL",
          "points": [
            [
              1,
              0
            ],
            [
              0,
              -3
            ]
          ],
          "stroke": "#1a73e8"
        },
        {
          "id": "OQ",
          "points": [
            [
              0,
              0
            ],
            [
              0.9,
              -0.3
            ]
          ],
          "stroke": "#d93025"
        }
      ],
      "perpendiculars": [
        {
          "from": [
            1,
            1
          ],
          "to": [
            1,
            0
          ],
          "dashed": true,
          "rightAngleAt": [
            1,
            0
          ]
        },
        {
          "from": [
            -3,
            -3
          ],
          "to": [
            0,
            -3
          ],
          "dashed": true,
          "rightAngleAt": [
            0,
            -3
          ]
        }
      ],
      "points": [
        {
          "coord": [
            1,
            1
          ],
          "label": "A",
          "pos": "NE"
        },
        {
          "coord": [
            -3,
            -3
          ],
          "label": "B",
          "pos": "SW"
        },
        {
          "coord": [
            1,
            0
          ],
          "label": "H",
          "pos": "NE"
        },
        {
          "coord": [
            0,
            -3
          ],
          "label": "L",
          "pos": "SE"
        },
        {
          "coord": [
            0.692,
            -0.231
          ],
          "label": "P",
          "pos": "NW"
        },
        {
          "coord": [
            0.9,
            -0.3
          ],
          "label": "Q",
          "pos": "SE"
        }
      ],
      "mode": "READY"
    },
    "solutionPlan": {
      "diagramType": "COORDINATE_PLANE",
      "title": "직각삼각형 OQH와 지름 OH인 원",
      "xRange": [
        -3.6,
        1.8
      ],
      "yRange": [
        -3.6,
        1.8
      ],
      "circles": [
        {
          "center": [
            0.5,
            0
          ],
          "radius": 0.5,
          "stroke": "#0f9d58",
          "dashed": true
        }
      ],
      "rightAngleMarks": [
        {
          "vertex": [
            0.9,
            -0.3
          ],
          "arm1": [
            0,
            0
          ],
          "arm2": [
            1,
            0
          ]
        }
      ],
      "lines": [
        {
          "id": "HL",
          "points": [
            [
              1,
              0
            ],
            [
              0,
              -3
            ]
          ],
          "stroke": "#1a73e8"
        },
        {
          "id": "OQ",
          "points": [
            [
              0,
              0
            ],
            [
              0.9,
              -0.3
            ]
          ],
          "stroke": "#d93025"
        }
      ],
      "points": [
        {
          "coord": [
            0,
            0
          ],
          "label": "O",
          "pos": "NW"
        },
        {
          "coord": [
            1,
            0
          ],
          "label": "H",
          "pos": "NE"
        },
        {
          "coord": [
            0.9,
            -0.3
          ],
          "label": "Q",
          "pos": "SE"
        }
      ],
      "mode": "READY"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "좌표를 매개변수 $t$로 설정해 두 교점 $P, Q$를 구하고 직선 $OP\\perp HL$임을 증명한 뒤 원의 지름 성질로 $\\overline{OA}\\times\\overline{OB}$를 구하는 최고난도 문항이다.",
    "primaryMethod": "$A(t,t), B(-3t,-3t)$로 두고 교점 $P$를 구해 $OP\\perp HL$임을 보인 뒤 $\\triangle OQH$의 지름이 $OH$임을 이용한다.",
    "decisiveStep": "직선 $OP$의 기울기 $-\\frac{1}{3}$과 직선 $HL$의 기울기 $3$의 곱이 $-1$이므로 $\\angle OQH=90^\\circ$임을 밝혀 반지름 $\\frac{t}{2}$를 얻는 단계이다.",
    "crossConceptKeys": [
      "CC_RIGHT_TRIANGLE_CIRCLE"
    ],
    "conditionKeys": [
      "COND_PERPENDICULAR_SLOPES"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-063",
    "problemTypeKey": "PT_LINE_RELATION",
    "templateKey": "TPL_RELATION_MULTIPLE_POSITION"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 6.0,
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
    "category": "역함수",
    "tags": [
      "수학(하)",
      "역함수",
      "구간별함수",
      "서술형"
    ],
    "content": "[서술형 1] 실수 전체의 집합에서 정의된 함수 $f(x)=\\begin{cases}x^2-4x+7 & (x\\geq 2)\\\\2x-1 & (x<2)\\end{cases}$에 대하여 $f^{-1}(12)+f^{-1}(-5)$의 값을 구하시오. [6.0점]",
    "choices": [],
    "answer": "3",
    "solution": "$x\\geq 2$일 때 $f(x)=(x-2)^2+3\\geq 3$이고 증가하므로 치역은 $\\{y\\mid y\\geq 3\\}$이다.\n$x<2$일 때 $f(x)=2x-1<3$이고 증가하므로 치역은 $\\{y\\mid y<3\\}$이다.\n따라서 $f^{-1}(12)=\\alpha$라 두면 $f(\\alpha)=12\\geq 3$이므로 $\\alpha\\geq 2$ 구간을 택한다.\n$\\alpha^2-4\\alpha+7=12$에서 $\\alpha^2-4\\alpha-5=(\\alpha-5)(\\alpha+1)=0$이므로 $\\alpha=5$ ($\\alpha\\geq 2$)이다.\n다음으로 $f^{-1}(-5)=\\beta$라 두면 $f(\\beta)=-5<3$이므로 $\\beta<2$ 구간을 택한다.\n$2\\beta-1=-5$에서 $\\beta=-2$ ($\\beta<2$)이다.\n따라서 $f^{-1}(12)+f^{-1}(-5)=5+(-2)=3$이다.",
    "questionPlan": {
      "reason": "구간별 함수의 역함숫값을 치역 경계로 판별해 구하는 순수 수식 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "치역 구간 분리와 방정식 풀이로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "경계 $x=2$에서의 함숫값 $3$을 기준으로 두 치역을 나누어 각 역함숫값의 구간을 판별하는 서술형 문항이다.",
    "primaryMethod": "두 구간의 치역 $y\\geq 3$과 $y<3$을 구분해 $f^{-1}(12)$와 $f^{-1}(-5)$에 해당하는 식을 각각 푼다.",
    "decisiveStep": "$12\\geq 3$과 $-5<3$을 이용해 두 역함숫값이 각각 속하는 정의역 구간을 선택하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_PIECEWISE_RANGE_SPLIT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-104",
    "problemTypeKey": "PT_INVERSE_VALUE",
    "templateKey": "TPL_INVERSE_FUNCTION_FORM"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 7.0,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-02",
    "subUnitKey": "H15-SB-02-PROOF",
    "conceptClusterKey": "H15-SB-02-PROOF",
    "category": "절대부등식",
    "tags": [
      "수학(하)",
      "산술기하평균",
      "완전제곱식",
      "최솟값",
      "서술형"
    ],
    "content": "[서술형 2] $x, y$가 실수일 때, $2x^2+3y^2-4y+\\dfrac{72}{x^2+y^2+2}$는 $x=a, y=b$에서 최솟값 $c$를 갖는다. $a^2+b+c$의 값을 구하시오. [7.0점]",
    "choices": [],
    "answer": "18",
    "solution": "주어진 식을 분모 $x^2+y^2+2$와 완전제곱식 $(y-2)^2$이 드러나도록 변형하면\n$2x^2+3y^2-4y+\\dfrac{72}{x^2+y^2+2} = 2(x^2+y^2+2)+\\dfrac{72}{x^2+y^2+2}+(y-2)^2-8$이다.\n$x^2+y^2+2>0$이므로 산술평균과 기하평균의 관계에 의하여\n$2(x^2+y^2+2)+\\dfrac{72}{x^2+y^2+2}\\geq 2\\sqrt{2(x^2+y^2+2)\\cdot\\dfrac{72}{x^2+y^2+2}}=2\\sqrt{144}=24$이다.\n또한 $(y-2)^2\\geq 0$이므로 주어진 식의 값은 $24+0-8=16$ 이상이다.\n등호는 $2(x^2+y^2+2)=\\dfrac{72}{x^2+y^2+2}$이고 동시에 $y-2=0$일 때 성립한다.\n즉 $y=2$이고 $(x^2+y^2+2)^2=36$에서 $x^2+4+2=6$이므로 $x=0$이다.\n따라서 $a=0, b=2, c=16$이므로 $a^2+b+c=0^2+2+16=18$이다.",
    "questionPlan": {
      "reason": "이변수 대수식을 완전제곱식과 산술·기하 평균 꼴로 변형하는 순수 수식 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "항 분리와 동시 등호 조건 확인으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분모 $x^2+y^2+2$와 잔여 완전제곱식 $(y-2)^2$을 동시에 분리하고 두 등호 조건의 양립을 확인해야 하는 서술형 문항이다.",
    "primaryMethod": "식을 $2(x^2+y^2+2)+\\frac{72}{x^2+y^2+2}+(y-2)^2-8$로 변형하고 산술·기하 평균과 완전제곱식 최솟값의 동시 등호 조건을 확인한다.",
    "decisiveStep": "남은 항 $y^2-4y$를 $(y-2)^2-4$로 묶어 $y=2$와 $x^2+y^2+2=6$이 동시에 성립함을 확인하는 단계이다.",
    "crossConceptKeys": [
      "CC_COMPLETE_SQUARE_AM_GM"
    ],
    "conditionKeys": [
      "COND_SIMULTANEOUS_EQUALITY"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-099",
    "problemTypeKey": "PT_ABSOLUTE_INEQUALITY_PROOF",
    "templateKey": null
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 7.0,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-COMPOSITE_FUNCTION",
    "conceptClusterKey": "H15-SB-03-COMPOSITE_FUNCTION",
    "category": "함수방정식",
    "tags": [
      "수학(하)",
      "함수부등식",
      "함숫값",
      "서술형"
    ],
    "content": "[서술형 3] 실수 전체의 집합에서 정의된 함수 $f(x)$가 임의의 두 실수 $u, v$에 대하여 다음 조건을 만족시킨다.<br>(가) $f(u+v)f(u-v)+\\{f(v)\\}^2\\leq \\{f(u)\\}^2$<br>(나) $f(-9)=16$, $f(-3)=2$<br>$a=f(0)$, $b=f(9)$, $c=f(12)f(6)$이라 할 때, $a+b+c$의 값을 구하시오. [7.0점]",
    "choices": [],
    "answer": "236",
    "solution": "조건 (가)에 $v=0$을 대입하면 $\\{f(u)\\}^2+\\{f(0)\\}^2\\leq \\{f(u)\\}^2$, 즉 $\\{f(0)\\}^2\\leq 0$이므로 $f(0)=0$이다.\n$(u, v)=(0, 3)$을 대입하면 $f(3)f(-3)+\\{f(3)\\}^2\\leq \\{f(0)\\}^2=0$에서\n$2f(3)+\\{f(3)\\}^2\\leq 0$, $f(3)\\{f(3)+2\\}\\leq 0$이므로 $-2\\leq f(3)\\leq 0$이다.\n이제 $(u, v)=(-6, -3)$을 대입하면\n$f(-9)f(-3)+\\{f(-3)\\}^2\\leq \\{f(-6)\\}^2$에서 $16\\cdot 2+4\\leq \\{f(-6)\\}^2$, 즉 $\\{f(-6)\\}^2\\geq 36$이다.\n$(u, v)=(-3, -6)$을 대입하면\n$f(-9)f(3)+\\{f(-6)\\}^2\\leq \\{f(-3)\\}^2$에서 $16f(3)\\leq 4-\\{f(-6)\\}^2\\leq 4-36=-32$이므로 $f(3)\\leq -2$이다.\n따라서 $-2\\leq f(3)\\leq 0$과 합쳐 $f(3)=-2$이고, 위 부등식에서 $\\{f(-6)\\}^2=36$이다.\n다음으로 $(u, v)=(3, -6)$을 대입하면\n$f(-3)f(9)+\\{f(-6)\\}^2\\leq \\{f(3)\\}^2$에서 $2f(9)+36\\leq 4$, 즉 $f(9)\\leq -16$이다.\n$(u, v)=(3, 6)$과 $(u, v)=(6, 3)$을 각각 대입하면\n$2f(9)+\\{f(6)\\}^2\\leq 4$이고 $-2f(9)+\\{f(3)\\}^2\\leq \\{f(6)\\}^2$, 즉 $2f(9)\\geq 4-\\{f(6)\\}^2$이므로 $2f(9)=4-\\{f(6)\\}^2$이다.\n또한 $(u, v)=(-3, 6)$을 대입하면 $f(3)f(-9)+\\{f(6)\\}^2\\leq \\{f(-3)\\}^2$에서 $-32+\\{f(6)\\}^2\\leq 4$, 즉 $\\{f(6)\\}^2\\leq 36$이다.\n그러므로 $2f(9)=4-\\{f(6)\\}^2\\geq -32$에서 $f(9)\\geq -16$이고, 앞의 $f(9)\\leq -16$과 합쳐 $f(9)=-16$, $\\{f(6)\\}^2=36$이다.\n$(u, v)=(0, 6)$을 대입하면 $f(6)f(-6)+36\\leq 0$이고 $\\{f(6)\\}^2=\\{f(-6)\\}^2=36$이므로 $f(6)f(-6)=-36$, 즉 $f(-6)=-f(6)$이다.\n마지막으로 $(u, v)=(9, 3)$을 대입하면 $f(12)f(6)+\\{f(3)\\}^2\\leq \\{f(9)\\}^2$에서 $c\\leq 256-4=252$이다.\n$(u, v)=(3, 9)$를 대입하면 $f(12)f(-6)+\\{f(9)\\}^2\\leq \\{f(3)\\}^2$에서 $-c+256\\leq 4$, 즉 $c\\geq 252$이다.\n따라서 $a=0, b=-16, c=252$이므로 $a+b+c=0-16+252=236$이다.",
    "questionPlan": {
      "reason": "함수부등식에 적절한 실수 쌍을 대입해 상·하한을 조여 함숫값을 결정하는 순수 논리 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "부등식 쌍의 연쇄 대입과 샌드위치 논증으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "임의의 실수 쌍을 대칭 대입해 부등식의 상·하한을 맞물리게 하여 $f(0), f(3), f(-6), f(9), f(12)f(6)$을 차례로 확정하는 최고난도 서술형 문항이다.",
    "primaryMethod": "$v=0$으로 $f(0)=0$을 얻은 뒤 대칭 순서쌍 $(u,v)$와 $(v,u)$를 번갈아 대입해 양쪽 부등식을 맞물려 함숫값을 확정한다.",
    "decisiveStep": "$(u,v)$와 $(v,u)$를 교대로 대입해 $f(3)\\leq -2$와 $-2\\leq f(3)\\leq 0$을 맞물려 $f(3)=-2$를 확정하는 단계이다.",
    "crossConceptKeys": [
      "CC_FUNCTIONAL_INEQUALITY_SANDWICH"
    ],
    "conditionKeys": [
      "COND_SYMMETRIC_SUBSTITUTION"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-102",
    "problemTypeKey": "PT_COMPOSITION_EVALUATION",
    "templateKey": "TPL_COMPOSITION_VALUE_DIRECT"
  }
];
