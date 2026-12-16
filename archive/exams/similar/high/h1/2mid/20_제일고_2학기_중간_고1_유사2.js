window.examTitle = "20_제일고_2학기_중간_고1_유사2";
window.examDisplayTitle = "2020 제일고 2학기 중간고사 고1 수학 유사2";
window.examMeta = {
  "stem": "20_제일고_2학기_중간_고1_유사2",
  "sourceArchiveFile": "original/high/h1/2mid/20_제일고_2학기_중간_고1_기출.js",
  "examFolder": "2mid",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 22,
  "totalScore": 100.0,
  "ans_seq": [
    5,
    1,
    3,
    1,
    2,
    2,
    4,
    1,
    1,
    5,
    3,
    5,
    3,
    4,
    4,
    3,
    2,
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
    "category": "집합의 뜻",
    "tags": [
      "수학(하)",
      "집합",
      "공집합",
      "유리수"
    ],
    "content": "다음 &lt;보기&gt; 중 집합인 것을 모두 고르면? [3.6점]<br>ㄱ. $10$보다 작은 자연수의 모임<br>ㄴ. 아름다운 꽃들의 모임<br>ㄷ. 방정식 $x^2+1=0$의 실수인 해의 모임<br>ㄹ. 유명한 수학자들의 모임<br>ㅁ. 제곱하여 $9$가 되는 유리수의 모임",
    "choices": [
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ, ㅁ",
      "ㄷ, ㄹ, ㅁ",
      "ㄱ, ㄷ, ㅁ"
    ],
    "answer": "⑤",
    "solution": "ㄱ. $10$보다 작은 자연수는 $\\{1,2,3,4,5,6,7,8,9\\}$로 대상이 분명하므로 집합이다.\nㄴ, ㄹ. '아름다운', '유명한'은 기준이 명확하지 않아 집합이 아니다.\nㄷ. $x^2+1=0$을 만족시키는 실수 $x$는 존재하지 않으므로 원소가 하나도 없는 공집합 $\\varnothing$이며 집합이다.\nㅁ. 제곱하여 $9$가 되는 유리수는 $\\{-3, 3\\}$으로 대상이 분명하므로 집합이다.\n따라서 집합인 것은 ㄱ, ㄷ, ㅁ이다.",
    "questionPlan": {
      "reason": "집합의 정의에 따라 각 모임의 대상 명확성을 판별하는 순수 개념 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "각 보기의 집합 여부를 원소나열법 및 공집합 판정으로 설명하여 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "자연수·공집합·유리수 해 모임 등 명확한 수학적 조건과 모호한 표현을 구별하여 집합을 판별하는 1단계 문항이다.",
    "primaryMethod": "대상을 객관적으로 판별할 수 있는 모임(ㄱ, ㄷ, ㅁ)을 골라 공집합도 집합임을 확인한다.",
    "decisiveStep": "ㄷ이 원소가 없더라도 기준이 명확한 공집합이므로 집합에 해당함을 판정하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-080",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 4.2,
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
    "category": "집합의 연산과 부분집합",
    "tags": [
      "수학(하)",
      "집합연산",
      "부분집합",
      "분배법칙"
    ],
    "content": "전체집합 $U=\\{1,2,3,4,5,6,7,8\\}$의 두 부분집합 $A=\\{1,2,3,5,7\\}$, $B=\\{2,4,5,8\\}$에 대하여 부분집합 $X$가 $X\\cup B=B$이고 $(B-A)\\cap X^c\\subset X\\cap(B^c\\cup A)$를 만족시킬 때, 집합 $X$의 개수는? [4.2점]",
    "choices": [
      "4",
      "2",
      "8",
      "16",
      "32"
    ],
    "answer": "①",
    "solution": "$X\\cup B=B$이므로 $X\\subset B$이고, 따라서 $X\\cap B^c=\\varnothing$이다.\n분배법칙에 의하여 $X\\cap(B^c\\cup A)=(X\\cap B^c)\\cup(X\\cap A)=\\varnothing\\cup(X\\cap A)=X\\cap A$이다.\n한편 $B-A=\\{4,8\\}$의 원소는 $A$에 속하지 않으므로 $X\\cap A$에도 속할 수 없다.\n그러므로 $\\{4,8\\}\\cap X^c\\subset X\\cap A$가 성립하려면 $\\{4,8\\}\\cap X^c=\\varnothing$, 즉 $\\{4,8\\}\\subset X$여야 한다.\n따라서 $\\{4,8\\}\\subset X\\subset\\{2,4,5,8\\}$이므로 집합 $X$의 개수는 $2^{4-2}=2^2=4$이다.",
    "questionPlan": {
      "reason": "집합의 연산 법칙과 포함관계를 이용해 부분집합의 개수를 구하는 순수 수식 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "분배법칙과 서로소 영역 추론으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$X\\cup B=B$로 우변을 $X\\cap A$로 축약한 뒤 좌변의 $(B-A)$와 서로소임을 이용해 필수 포함 원소 $\\{4,8\\}$을 도출하는 고난도 문항이다.",
    "primaryMethod": "$X\\subset B$로 우변을 $X\\cap A$로 줄이고, $B-A=\\{4,8\\}$이 $X\\cap A$와 서로소이므로 $(B-A)\\cap X^c=\\varnothing$임을 보인다.",
    "decisiveStep": "$B-A$의 원소가 $X\\cap A$에 들어갈 수 없으므로 $\\{4,8\\}\\cap X^c=\\varnothing$, 즉 $\\{4,8\\}\\subset X$임을 이끌어내는 단계이다.",
    "crossConceptKeys": [
      "CC_SUBSET_COUNT_DEDUCTION"
    ],
    "conditionKeys": [
      "COND_DISJOINT_LEFT_SIDE"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-083",
    "problemTypeKey": "PT_SUBSET_COUNT",
    "templateKey": "TPL_SUBSET_COUNT_POWERSET_BASIC"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 5.2,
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
      "원소의개수",
      "제곱근",
      "부등식"
    ],
    "content": "자연수 $m$에 대하여 집합 $A_m=\\{x\\mid x\\text{는 }\\sqrt{5m}\\text{ 이하의 자연수}\\}$라 할 때, $n(A_k)=n(A_5)+n(A_{20})$을 만족시키는 자연수 $k$의 최댓값과 최솟값의 합은? [5.2점]",
    "choices": [
      "92",
      "94",
      "96",
      "98",
      "100"
    ],
    "answer": "③",
    "solution": "$n(A_5)$는 $\\sqrt{25}=5$ 이하의 자연수의 개수이므로 $5$이고,\n$n(A_{20})$은 $\\sqrt{100}=10$ 이하의 자연수의 개수이므로 $10$이다.\n따라서 $n(A_k)=5+10=15$이므로 $15\\leq\\sqrt{5k}<16$이어야 한다.\n각 변을 제곱하면 $225\\leq 5k<256$, 즉 $45\\leq k<51.2$이다.\n만족시키는 자연수 $k$의 최솟값은 $45$, 최댓값은 $51$이므로 그 합은 $45+51=96$이다.",
    "questionPlan": {
      "reason": "제곱근 상한으로 정의된 집합의 원소 개수 조건을 부등식으로 푸는 순수 수식 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "부등식 $15\\leq\\sqrt{5k}<16$의 정수 해 범위 구하기로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원소의 개수가 $15$가 되기 위한 무리수 부등식 $15\\leq\\sqrt{5k}<16$을 세워 자연수 $k$의 최댓값과 최솟값의 합을 구하는 문항이다.",
    "primaryMethod": "$n(A_k)=15$를 $15\\leq\\sqrt{5k}<16$으로 번역해 제곱한 뒤 자연수 $k$의 양 끝값을 구한다.",
    "decisiveStep": "원소 개수가 정확히 $15$가 될 부등식의 오른쪽 경계가 $16$ 미만($<16$)임을 정확히 세우는 단계이다.",
    "crossConceptKeys": [
      "CC_RADICAL_INEQUALITY"
    ],
    "conditionKeys": [
      "COND_FLOOR_BOUNDARY"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-081",
    "problemTypeKey": "PT_SET_CARDINALITY",
    "templateKey": "TPL_SET_CARDINALITY_DIRECT"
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
    "subUnitKey": "H15-SB-01-SET_OPERATION",
    "conceptClusterKey": "H15-SB-01-SET_OPERATION",
    "category": "집합의 연산",
    "tags": [
      "수학(하)",
      "소수",
      "약수",
      "합집합",
      "차집합"
    ],
    "content": "전체집합 $U=\\{1,2,\\ldots,12\\}$의 세 부분집합 $A=\\{x\\mid x\\text{는 10 이하의 소수}\\}$, $B=\\{1,2,4,6,8\\}$, $C=\\{x\\mid x\\text{는 12의 양의 약수}\\}$에 대하여 $(A\\cup B)-C$의 모든 원소의 합은? [3.6점]",
    "choices": [
      "20",
      "15",
      "18",
      "22",
      "25"
    ],
    "answer": "①",
    "solution": "$A=\\{2,3,5,7\\}$, $B=\\{1,2,4,6,8\\}$이므로 $A\\cup B=\\{1,2,3,4,5,6,7,8\\}$이다.\n$12$의 양의 약수는 $1,2,3,4,6,12$이므로 $C=\\{1,2,3,4,6,12\\}$이다.\n따라서 $(A\\cup B)-C=\\{5,7,8\\}$이고, 모든 원소의 합은 $5+7+8=20$이다.",
    "questionPlan": {
      "reason": "세 유한집합의 합집합과 차집합을 구해 원소의 합을 계산하는 순수 수식 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "원소나열법과 차집합 연산으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "소수와 약수 집합을 원소나열법으로 구한 뒤 합집합과 차집합을 차례로 계산하는 문항이다.",
    "primaryMethod": "$A, C$를 원소나열법으로 나타낸 뒤 $A\\cup B$에서 $C$의 원소를 제외하여 합을 구한다.",
    "decisiveStep": "$C=\\{1,2,3,4,6,12\\}$에서 $12\\notin A\\cup B$임을 확인하고 $\\{5,7,8\\}$만 남기는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-089",
    "problemTypeKey": "PT_SET_OPERATION",
    "templateKey": "TPL_DIRECT_MIXED_OPERATION"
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
    "standardUnitKey": "H15-SB-01",
    "subUnitKey": "H15-SB-01-SET_COUNT",
    "conceptClusterKey": "H15-SB-01-SET_COUNT",
    "category": "집합의 원소의 개수",
    "tags": [
      "수학(하)",
      "원소의개수",
      "최댓값",
      "최솟값"
    ],
    "content": "어느 반 학생 $36$명 중에서 수학을 좋아하는 학생이 $24$명, 과학을 좋아하는 학생이 $18$명일 때, 수학 또는 과학 중 한 과목만 좋아하는 학생 수의 최댓값과 최솟값의 합은? [4.1점]",
    "choices": [
      "32",
      "36",
      "38",
      "40",
      "42"
    ],
    "answer": "②",
    "solution": "전체 학생의 집합을 $U$, 수학을 좋아하는 학생의 집합을 $A$, 과학을 좋아하는 학생의 집합을 $B$라 하면\n$n(U)=36$, $n(A)=24$, $n(B)=18$이다.\n$x=n(A\\cap B)$라 두면 $n(A)+n(B)-n(U)\\leq x\\leq \\min\\{n(A), n(B)\\}$이므로\n$24+18-36\\leq x\\leq 18$, 즉 $6\\leq x\\leq 18$이다.\n수학 또는 과학 중 한 과목만 좋아하는 학생 수는 $n(A-B)+n(B-A)=n(A)+n(B)-2x=42-2x$이다.\n따라서 $x=6$일 때 최댓값 $42-12=30$, $x=18$일 때 최솟값 $42-36=6$을 갖는다.\n그러므로 최댓값과 최솟값의 합은 $30+6=36$이다.",
    "questionPlan": {
      "reason": "두 집합의 교집합 원소 개수 범위로부터 대칭차집합 원소 개수의 극값을 구하는 수식 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "교집합 범위 산정과 일차식 $42-2x$의 양 끝값 대입으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "교집합의 최소·최대 범위를 구한 뒤 한 과목만 좋아하는 학생 수 $42-2x$의 최댓값과 최솟값의 합을 구하는 문항이다.",
    "primaryMethod": "$6\\leq n(A\\cap B)\\leq 18$을 먼저 구하고 대칭차집합 원소 개수 $n(A)+n(B)-2n(A\\cap B)$의 최대·최소를 구한다.",
    "decisiveStep": "'한 과목만 좋아하는 학생 수'를 $42-2x$로 표현하여 $x$가 최소일 때 최대가 됨을 파악하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INCLUSION_EXCLUSION_BOUND"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-087",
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
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-01",
    "subUnitKey": "H15-SB-01-SET_OPERATION",
    "conceptClusterKey": "H15-SB-01-SET_OPERATION",
    "category": "집합의 연산과 서로소",
    "tags": [
      "수학(하)",
      "드모르간법칙",
      "서로소",
      "포함관계"
    ],
    "content": "전체집합 $U$의 공집합이 아닌 두 부분집합 $A, B$에 대하여 $A^c\\cup B^c=U$일 때, &lt;보기&gt;에서 항상 옳은 것만을 있는 대로 고른 것은? [4.1점]<br>ㄱ. $A-B=A$<br>ㄴ. $A\\subset B^c$<br>ㄷ. $A\\cup B=U$<br>ㄹ. $B^c-A^c=B^c$<br>ㅁ. $(A\\cup B)-A=B$",
    "choices": [
      "ㄱ, ㄴ",
      "ㄱ, ㄴ, ㅁ",
      "ㄱ, ㄷ, ㅁ",
      "ㄴ, ㄹ",
      "ㄱ, ㄴ, ㄹ, ㅁ"
    ],
    "answer": "②",
    "solution": "드모르간의 법칙에 의하여 $A^c\\cup B^c=(A\\cap B)^c=U$이므로 $A\\cap B=\\varnothing$, 즉 두 집합 $A, B$는 서로소이다.\nㄱ. $A\\cap B=\\varnothing$이므로 $A-B=A-(A\\cap B)=A$이다. (참)\nㄴ. $A$와 $B$가 서로소이므로 $A$의 모든 원소는 $B^c$에 속한다. 즉 $A\\subset B^c$이다. (참)\nㄷ. 예를 들어 $U=\\{1,2,3\\}, A=\\{1\\}, B=\\{2\\}$이면 $A\\cap B=\\varnothing$이지만 $A\\cup B=\\{1,2\\}\\neq U$이다. (거짓)\nㄹ. $B^c-A^c=A-B=A$이므로 일반적으로 $B^c$와 같지 않다. (거짓)\nㅁ. $(A\\cup B)-A=B-A=B$이다. (참)\n따라서 항상 옳은 것은 ㄱ, ㄴ, ㅁ이다.",
    "questionPlan": {
      "reason": "드모르간의 법칙으로 서로소 조건을 도출해 보기 5개 명제의 참·거짓을 판별하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "서로소 성질 적용과 반례 제시로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "여집합의 합집합이 전체집합인 조건을 서로소 $A\\cap B=\\varnothing$으로 해석해 5개 보기의 항진 여부를 판별하는 문항이다.",
    "primaryMethod": "드모르간의 법칙으로 $A\\cap B=\\varnothing$을 이끌어낸 뒤 각 보기의 동치 여부를 판정한다.",
    "decisiveStep": "$A^c\\cup B^c=U$가 $A\\cap B=\\varnothing$(서로소)과 동치임을 파악하고 ㄹ을 $B^c-A^c=A-B=A$로 정리하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_DISJOINT_EQUIVALENCE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-090",
    "problemTypeKey": "PT_SET_OPERATION_LAW",
    "templateKey": "TPL_OPERATION_LAW_COMPOSITE"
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
      "부등식",
      "교집합",
      "정수"
    ],
    "content": "자연수 $k$에 대하여 집합 $A_k=\\{x\\mid 3k<x<7k+17\\}$이라 할 때, 집합 $A_1\\cap A_2\\cap\\cdots\\cap A_k$에 속하는 정수가 존재하도록 하는 자연수 $k$의 최댓값은? [5.2점]",
    "choices": [
      "4",
      "5",
      "6",
      "7",
      "8"
    ],
    "answer": "④",
    "solution": "$k$가 커질수록 하한 $3k$는 커지고 상한 $7k+17$도 커진다.\n따라서 $A_1\\cap A_2\\cap\\cdots\\cap A_k$에서 왼쪽 끝은 가장 큰 하한인 $3k$이고, 오른쪽 끝은 가장 작은 상한인 $7\\cdot 1+17=24$이다.\n즉, $A_1\\cap A_2\\cap\\cdots\\cap A_k=\\{x\\mid 3k<x<24\\}$이다.\n이 개구간 안에 정수가 적어도 하나 존재하려면 $3k$와 $24$ 사이에 정수가 있어야 하므로 $3k+1\\leq 23$, 즉 $3k\\leq 22$여야 한다.\n그러므로 $k\\leq\\dfrac{22}{3}=7.33\\dots$이고, 자연수 $k$의 최댓값은 $7$이다.",
    "questionPlan": {
      "reason": "수열적 개구간의 교집합 안에 정수가 존재할 조건을 부등식으로 푸는 순수 수식 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "교집합 구간 도출과 정수 존재 경계 부등식 풀이로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "개구간 교집합 $\\{x\\mid 3k<x<24\\}$을 구한 뒤 공집합이 아님을 넘어 '정수 원소 존재' 경계 $3k+1\\leq 23$을 정확히 판별해야 하는 고난도 문항이다.",
    "primaryMethod": "교집합 구간을 $\\{x\\mid 3k<x<24\\}$로 구한 뒤 개구간 내부에 정수가 존재할 조건 $3k+1\\leq 23$을 푼다.",
    "decisiveStep": "양 끝이 열린 개구간 $(3k, 24)$에 정수가 존재할 조건이 $3k<24$가 아니라 $3k+1\\leq 23$($k\\leq 7$)임을 판별하는 단계이다.",
    "crossConceptKeys": [
      "CC_OPEN_INTERVAL_INTEGER"
    ],
    "conditionKeys": [
      "COND_STRICT_INEQUALITY_INTEGER"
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
    "points": 3.7,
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
    "category": "명제와 조건",
    "tags": [
      "수학(하)",
      "명제",
      "조건",
      "소수"
    ],
    "content": "다음 &lt;보기&gt; 중 명제인 것의 개수는? [3.7점]<br>ㄱ. 정삼각형의 세 내각의 크기는 같다.<br>ㄴ. $2$는 짝수이면서 소수이다.<br>ㄷ. $2x+1<7$<br>ㄹ. $3+5=9$<br>ㅁ. 설악산은 아름다운 산이다.",
    "choices": [
      "3개",
      "1개",
      "2개",
      "4개",
      "5개"
    ],
    "answer": "①",
    "solution": "참 또는 거짓을 명확하게 판별할 수 있는 문장이나 식이 명제이다.\nㄱ. 참인 명제이다.\nㄴ. 참인 명제이다.\nㄷ. 미지수 $x$의 값에 따라 참·거짓이 달라지므로 조건이며 명제가 아니다.\nㄹ. 거짓인 명제이다.\nㅁ. '아름다운'의 기준이 명확하지 않으므로 명제가 아니다.\n따라서 명제인 것은 ㄱ, ㄴ, ㄹ의 $3$개이다.",
    "questionPlan": {
      "reason": "명제와 조건 및 주관적 문장을 구별하는 순수 개념 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "각 보기의 명제 여부 판정으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "거짓인 명제(ㄹ)도 명제에 포함됨과 미지수가 있는 부등식(ㄷ)은 조건임을 구별하여 명제 개수를 세는 문항이다.",
    "primaryMethod": "참·거짓 판별 가능 여부로 명제(ㄱ, ㄴ, ㄹ)와 조건(ㄷ), 주관적 문장(ㅁ)을 구분한다.",
    "decisiveStep": "거짓인 등식 $3+5=9$도 거짓임이 명확하므로 명제에 포함됨을 확인하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-093",
    "problemTypeKey": "PT_PROPOSITION_JUDGMENT",
    "templateKey": "TPL_PROPOSITION_TRUTH_JUDGMENT"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.6,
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
    "category": "명제의 참·거짓",
    "tags": [
      "수학(하)",
      "명제",
      "대우",
      "반례"
    ],
    "content": "다음 &lt;보기&gt; 중 참인 명제만을 있는 대로 고른 것은? (단, $a, b, c$는 실수이다.) [4.6점]<br>ㄱ. $a+b$가 무리수이면 $a, b$ 중 적어도 하나는 무리수이다.<br>ㄴ. $ab=0$이면 $a^2+b^2=0$이다.<br>ㄷ. $a>b$이고 $c>0$이면 $ac>bc$이다.<br>ㄹ. 평행사변형은 두 대각선의 길이가 같다.<br>ㅁ. $a^2+b^2=0$이면 $|a|+|b|=0$이다.",
    "choices": [
      "ㄱ, ㄷ, ㅁ",
      "ㄱ, ㄴ, ㄷ",
      "ㄱ, ㄷ, ㄹ",
      "ㄴ, ㄷ, ㅁ",
      "ㄷ, ㄹ, ㅁ"
    ],
    "answer": "①",
    "solution": "ㄱ. 대우 명제 '$a, b$가 모두 유리수이면 $a+b$는 유리수이다.'가 참이므로 원래 명제도 참이다.\nㄴ. $a=0, b=1$이면 $ab=0$이지만 $a^2+b^2=1\\neq 0$이므로 거짓이다.\nㄷ. 부등식의 양변에 양수 $c$를 곱하면 부등호의 방향이 유지되므로 참이다.\nㄹ. 직사각형이 아닌 일반 평행사변형은 두 대각선의 길이가 같지 않으므로 거짓이다.\nㅁ. $a, b$가 실수이므로 $a^2+b^2=0\\iff a=b=0\\iff |a|+|b|=0$이다. 따라서 참이다.\n그러므로 참인 명제는 ㄱ, ㄷ, ㅁ이다.",
    "questionPlan": {
      "reason": "대우, 부등식의 성질, 도형 성질, 실수 제곱합으로 5개 명제의 참·거짓을 판별하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "ㄱ의 대우 증명 및 ㄴ·ㄹ 반례 제시로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "'적어도 하나는 무리수' 명제를 대우로 판정하고 실수 제곱합·평행사변형·곱 영 조건의 반례를 함께 점검하는 문항이다.",
    "primaryMethod": "ㄱ은 대우 명제로, ㄷ·ㅁ은 실수·부등식 성질로 참을 보이고, ㄴ·ㄹ은 반례로 거짓을 가린다.",
    "decisiveStep": "ㄱ의 대우 '$a, b$가 모두 유리수이면 $a+b$는 유리수이다.'가 참임을 이용해 원명제의 참을 판단하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_CONTRAPOSITIVE_CHECK"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-093",
    "problemTypeKey": "PT_PROPOSITION_JUDGMENT",
    "templateKey": "TPL_PROPOSITION_TRUTH_JUDGMENT"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 3.7,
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
    "category": "명제의 역과 대우",
    "tags": [
      "수학(하)",
      "대우",
      "드모르간법칙",
      "부정"
    ],
    "content": "명제 '두 실수 $x, y$에 대하여 $x+y\\geq 6$이면 $x\\geq 2$ 또는 $y\\geq 4$이다.'의 대우는? [3.7점]",
    "choices": [
      "두 실수 $x, y$에 대하여 $x<2$ 또는 $y<4$이면 $x+y<6$이다.",
      "두 실수 $x, y$에 대하여 $x\\leq 2$이고 $y\\leq 4$이면 $x+y\\leq 6$이다.",
      "두 실수 $x, y$에 대하여 $x+y<6$이면 $x<2$이고 $y<4$이다.",
      "두 실수 $x, y$에 대하여 $x\\geq 2$이고 $y\\geq 4$이면 $x+y\\geq 6$이다.",
      "두 실수 $x, y$에 대하여 $x<2$이고 $y<4$이면 $x+y<6$이다."
    ],
    "answer": "⑤",
    "solution": "명제 $p\\to q$의 대우는 $\\sim q\\to\\sim p$이다.\n$p: x+y\\geq 6$의 부정은 $\\sim p: x+y<6$이고,\n$q: x\\geq 2$ 또는 $y\\geq 4$의 부정은 드모르간의 법칙에 의해 $\\sim q: x<2$이고 $y<4$이다.\n따라서 대우는 '두 실수 $x, y$에 대하여 $x<2$이고 $y<4$이면 $x+y<6$이다.'이다.",
    "questionPlan": {
      "reason": "'또는'과 부등호를 포함한 조건 명제의 대우를 정확히 작성하는 순수 논리 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "가정·결론의 부정 및 자리 바꿈으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부등호의 부정($\\geq\\leftrightarrow <$)과 논리연결사('또는'$\\leftrightarrow$'이고')를 동시에 적용해 대우 명제를 구하는 문항이다.",
    "primaryMethod": "결론 '$x\\geq 2$ 또는 $y\\geq 4$'를 부정해 '$x<2$이고 $y<4$'로 바꾸고 가정의 부정 '$x+y<6$'과 연결한다.",
    "decisiveStep": "'또는'의 부정이 '이고'가 됨과 $\\geq$의 부정이 $<$가 됨을 정확히 적용하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-095",
    "problemTypeKey": "PT_PROPOSITION_TRANSFORM",
    "templateKey": "TPL_CONVERSE_CONTRAPOSITIVE_CONSTRUCTION"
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
    "subUnitKey": "H15-SB-02-PROPOSITION_BASIC",
    "conceptClusterKey": "H15-SB-02-PROPOSITION_BASIC",
    "category": "명제와 그 역",
    "tags": [
      "수학(하)",
      "명제",
      "역",
      "반례"
    ],
    "content": "다음 중 명제와 그 역이 모두 거짓인 것은? (단, $x, y$는 실수이다.) [4.6점]",
    "choices": [
      "$x>1$이고 $y>1$이면 $x+y>2$이다.",
      "$x^2=4$이면 $x=2$이다.",
      "$x+y>0$이면 $xy>0$이다.",
      "$|x|+|y|=0$이면 $x^2+y^2=0$이다.",
      "정사각형은 마름모이다."
    ],
    "answer": "③",
    "solution": "① 원명제는 참이고, 역($x+y>2\\implies x>1$이고 $y>1$)은 반례 $x=3, y=0$에 의해 거짓이다.\n② 원명제는 반례 $x=-2$에 의해 거짓이고, 역($x=2\\implies x^2=4$)은 참이다.\n③ 원명제는 반례 $x=2, y=-1$ ($x+y=1>0$이지만 $xy=-2<0$)에 의해 거짓이고, 역($xy>0\\implies x+y>0$)도 반례 $x=-1, y=-2$ ($xy=2>0$이지만 $x+y=-3<0$)에 의해 거짓이다.\n④ 두 조건 모두 $x=y=0$과 동치이므로 원명제와 역이 모두 참이다.\n⑤ 원명제는 참이고, 역은 거짓이다.\n따라서 명제와 그 역이 모두 거짓인 것은 ③이다.",
    "questionPlan": {
      "reason": "다섯 명제 각각의 원명제와 역의 참·거짓을 반례로 판별하는 순수 논리 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "각 선지의 원명제 및 역에 대한 진위 판정과 반례 제시로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다섯 선지의 원명제와 역을 모두 검증해 양방향 모두 거짓인 명제를 반례로 찾아내는 문항이다.",
    "primaryMethod": "각 선지의 $p\\to q$와 $q\\to p$에 대해 성립 여부와 반례를 확인하여 둘 다 거짓인 ③을 고른다.",
    "decisiveStep": "$x+y>0\\implies xy>0$과 $xy>0\\implies x+y>0$ 각각에 부호 반대 반례 $(2,-1)$과 $(-1,-2)$를 드는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_BOTH_FALSE_COUNTEREXAMPLE"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-095",
    "problemTypeKey": "PT_PROPOSITION_TRANSFORM",
    "templateKey": "TPL_CONVERSE_CONTRAPOSITIVE_CONSTRUCTION"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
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
    "category": "필요조건과 충분조건",
    "tags": [
      "수학(하)",
      "부분집합",
      "필요충분조건",
      "충분조건"
    ],
    "content": "세 집합 $A, B, C$에 대하여 네 조건 $p, q, r, s$가 다음과 같다.<br>$p: A\\subset B$이고 $A\\subset C$<br>$q: A\\subset (B\\cap C)$<br>$r: (A\\cup B)\\subset C$<br>$s: A\\subset C$<br>이때 $p$는 $q$이기 위한 (가) 조건이고, $r$는 $s$이기 위한 (나) 조건이다. (가), (나)에 알맞은 말을 바르게 짝지은 것은? [4.6점]",
    "choices": [
      "(가) 충분, (나) 필요",
      "(가) 필요, (나) 충분",
      "(가) 필요, (나) 필요충분",
      "(가) 충분, (나) 필요충분",
      "(가) 필요충분, (나) 충분"
    ],
    "answer": "⑤",
    "solution": "$A$의 모든 원소가 $B$와 $C$에 모두 속하는 것은 $A$의 모든 원소가 $B\\cap C$에 속하는 것과 동치이므로 $p\\iff q$이다.\n따라서 $p$는 $q$이기 위한 필요충분조건이다.\n다음으로 $(A\\cup B)\\subset C$이면 $A\\subset (A\\cup B)\\subset C$이므로 $r\\implies s$는 참이다.\n반면 $A=\\{1\\}, B=\\{2\\}, C=\\{1\\}$이면 $A\\subset C$이지만 $(A\\cup B)=\\{1,2\\}\\not\\subset C$이므로 $s\\implies r$은 거짓이다.\n따라서 $r$는 $s$이기 위한 충분조건이다.\n그러므로 (가) 필요충분, (나) 충분이다.",
    "questionPlan": {
      "reason": "집합 포함관계 조건 쌍의 필요충분·충분 관계를 판별하는 순수 논리 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "집합 포함관계의 동치성 확인과 반례 제시로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "교집합 포함관계와 합집합 포함관계의 동치 및 일방 함의 여부를 반례로 판별하는 문항이다.",
    "primaryMethod": "$A\\subset B$이고 $A\\subset C\\iff A\\subset(B\\cap C)$와 $(A\\cup B)\\subset C\\implies A\\subset C$의 역 반례를 확인한다.",
    "decisiveStep": "$s\\implies r$이 거짓임을 $A=C=\\{1\\}, B=\\{2\\}$ 반례로 확인하여 (나)를 충분조건으로 확정하는 단계이다.",
    "crossConceptKeys": [
      "CC_SET_INCLUSION_LOGIC"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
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
    "points": 5.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-02",
    "subUnitKey": "H15-SB-02-NECESSARY_SUFFICIENT",
    "conceptClusterKey": "H15-SB-02-NECESSARY_SUFFICIENT",
    "category": "필요조건과 충분조건",
    "tags": [
      "수학(하)",
      "필요충분조건",
      "절댓값",
      "반례"
    ],
    "content": "다음 중 옳은 것은? (단, $x, y, a, b$는 실수이고, $A, B$는 집합이다.) [5.3점]<br>① $x^2>y^2$은 $x>y$이기 위한 충분조건이다.<br>② $A\\cup B=A$는 $A\\subset B$이기 위한 충분조건이다.<br>③ $|x+y|=|x-y|$는 $xy=0$이기 위한 필요충분조건이다.<br>④ $a>0$이고 $b>0$은 $ab>0$이기 위한 필요조건이다.<br>⑤ $x^2+y^2=0$은 $x=0$이기 위한 필요조건이다.",
    "choices": [
      "①",
      "②",
      "③",
      "④",
      "⑤"
    ],
    "answer": "③",
    "solution": "① $x=-3, y=1$이면 $x^2>y^2$이지만 $x<y$이므로 충분조건이 아니다.\n② $A\\cup B=A\\iff B\\subset A$이므로 $A\\subset B$이기 위한 충분조건이 아니다.\n③ 양변을 제곱하면 $(x+y)^2=(x-y)^2\\iff x^2+2xy+y^2=x^2-2xy+y^2\\iff 4xy=0\\iff xy=0$이므로 필요충분조건이다. (옳음)\n④ $a>0$이고 $b>0$은 $ab>0$이기 위한 충분조건이다(역의 반례: $a=-1, b=-1$).\n⑤ $x^2+y^2=0\\iff x=y=0$이므로 $x=0$이기 위한 충분조건이다.\n따라서 옳은 것은 ③이다.",
    "questionPlan": {
      "reason": "5개 대수·집합·절댓값 명제의 필요·충분·필요충분조건 판정을 검증하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "양변 제곱 동치 변형과 각 오답 선지 반례 제시로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값 등식 $|x+y|=|x-y|$의 양변 제곱 동치 변형과 여러 오답의 필요·충분 방향 혼동을 함께 점검하는 고난도 문항이다.",
    "primaryMethod": "각 선지의 $p\\implies q$와 $q\\implies p$를 대수 변형과 반례로 판별해 동치인 ③을 선택한다.",
    "decisiveStep": "$|x+y|=|x-y|$가 양이 아닌 실수에서도 양변 제곱과 동치이므로 $4xy=0\\iff xy=0$임을 확인하는 단계이다.",
    "crossConceptKeys": [
      "CC_ABS_SQUARING"
    ],
    "conditionKeys": [
      "COND_EQUIVALENCE_VERIFICATION"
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
    "points": 5.3,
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
    "category": "귀류법 증명",
    "tags": [
      "수학(하)",
      "귀류법",
      "무리수",
      "서로소"
    ],
    "content": "다음은 $\\sqrt{6}$이 무리수임을 증명하는 과정이다.<br><증명><br>$\\sqrt{6}$이 유리수라고 가정하면<br>(가)인 두 자연수 $m, n$에 대하여 $\\sqrt{6}=\\dfrac{n}{m}$으로 나타낼 수 있다.<br>양변을 제곱하면 $n^2=6m^2$이므로 $n^2$은 $6$의 배수이고, 따라서 $n$은 (나)의 배수이다.<br>$n=6k$ ($k$는 자연수)라 하면 $36k^2=6m^2$에서 $m^2=$(다)이므로 $m$도 $6$의 배수이다.<br>이는 $m, n$이 (가)라는 가정에 모순이므로 $\\sqrt{6}$은 무리수이다.<br>위의 (가), (나), (다)에 알맞은 것을 차례대로 나열한 것은? [5.3점]",
    "choices": [
      "(가) 짝수, (나) $3$, (다) $3k^2$",
      "(가) 서로소, (나) $2$, (다) $6k^2$",
      "(가) 서로소, (나) $3$, (다) $6k^2$",
      "(가) 서로소, (나) $6$, (다) $6k^2$",
      "(가) $m\\neq n$, (나) $6$, (다) $3k^2$"
    ],
    "answer": "④",
    "solution": "기약분수 표현을 위해 $m, n$은 서로소인 자연수로 가정한다. 따라서 (가)는 '서로소'이다.\n$n^2=6m^2$에서 $n^2$이 $2$와 $3$의 배수이므로 $n$도 $2$와 $3$의 배수, 즉 $6$의 배수이다. 따라서 (나)는 $6$이다.\n$n=6k$를 $n^2=6m^2$에 대입하면 $36k^2=6m^2$이므로 $m^2=6k^2$이다. 따라서 (다)는 $6k^2$이다.",
    "questionPlan": {
      "reason": "귀류법을 이용한 무리수 증명 빈칸을 채우는 순수 논리 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "기약분수 가정과 제곱수 배수 성질 대입으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "소수가 아닌 합성수 $\\sqrt{6}$이 무리수임을 귀류법으로 증명하는 과정의 핵심 조건과 식을 추론하는 문항이다.",
    "primaryMethod": "기약분수 가정('서로소')과 $n^2=6m^2$에서 $n$이 $6$의 배수임을 이용해 $m^2=6k^2$을 도출한다.",
    "decisiveStep": "$n=6k$를 대입한 식 $36k^2=6m^2$을 약분하여 (다) $6k^2$을 얻는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_COPRIME_CONTRADICTION"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-098",
    "problemTypeKey": "PT_CONTRADICTION_PROOF",
    "templateKey": null
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 5.3,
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
    "category": "절대부등식의 증명",
    "tags": [
      "수학(하)",
      "절대부등식",
      "완전제곱식",
      "등호조건"
    ],
    "content": "다음은 세 실수 $a, b, c$에 대하여 부등식 $a^2+b^2+c^2-ab-bc-ca\\geq 0$이 성립함을 증명하는 과정이다.<br><증명><br>$a^2+b^2+c^2-ab-bc-ca=\\dfrac{1}{2}\\{(a-b)^2+(b-c)^2+$ (가) $\\}$<br>$a, b, c$가 실수이므로 $(a-b)^2\\geq 0$, $(b-c)^2\\geq 0$, (가) $\\geq 0$이다.<br>따라서 $a^2+b^2+c^2-ab-bc-ca\\geq 0$이다.<br>이때 등호는 (나)일 때 성립한다.<br>위의 (가), (나)에 알맞은 것을 차례대로 나열한 것은? [5.3점]",
    "choices": [
      "(가) $(c+a)^2$, (나) $a=b=c=0$",
      "(가) $(c-a)^2$, (나) $a=b=0$",
      "(가) $(c+a)^2$, (나) $a=b=c$",
      "(가) $(c-a)^2$, (나) $a=b=c$",
      "(가) $(a-c)^2$, (나) $a+b+c=0$"
    ],
    "answer": "④",
    "solution": "$\\dfrac{1}{2}\\{(a-b)^2+(b-c)^2+(c-a)^2\\}=\\dfrac{1}{2}(2a^2+2b^2+2c^2-2ab-2bc-2ca)=a^2+b^2+c^2-ab-bc-ca$이므로 (가)는 $(c-a)^2$이다.\n등호는 $(a-b)^2=0$, $(b-c)^2=0$, $(c-a)^2=0$이 모두 성립할 때, 즉 $a=b=c$일 때 성립하므로 (나)는 $a=b=c$이다.",
    "questionPlan": {
      "reason": "세 실수의 절대부등식 증명 과정과 등호 성립 조건을 완성하는 순수 수식 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "완전제곱식의 합 항등식과 등호 조건 정리로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 변수의 절대부등식을 완전제곱식의 합으로 변형하고 등호 성립 조건 $a=b=c$를 정확히 구분하는 문항이다.",
    "primaryMethod": "식을 $\\frac{1}{2}\\{(a-b)^2+(b-c)^2+(c-a)^2\\}$로 변형하고 세 제곱이 동시에 $0$이 되는 조건을 찾는다.",
    "decisiveStep": "등호 조건이 $a=b=c=0$이 아니라 $a=b=c$임을 구분하는 단계이다.",
    "crossConceptKeys": [
      "CC_CYCLIC_SQUARE_IDENTITY"
    ],
    "conditionKeys": [
      "COND_EQUALITY_CONDITION"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-099",
    "problemTypeKey": "PT_ABSOLUTE_INEQUALITY_PROOF",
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
      "최솟값",
      "등호조건"
    ],
    "content": "실수 $x, y$가 $3x+4y=25$를 만족시킬 때, $x^2+y^2$은 $x=a, y=b$에서 최솟값 $m$을 갖는다. $a+b+m$의 값은? [4.6점]",
    "choices": [
      "28",
      "30",
      "32",
      "34",
      "36"
    ],
    "answer": "③",
    "solution": "실수 $x, y$에 대하여 코시-슈바르츠 부등식에 의하여\n$(3^2+4^2)(x^2+y^2)\\geq (3x+4y)^2$이 성립한다.\n$3x+4y=25$를 대입하면 $25(x^2+y^2)\\geq 625$이므로 $x^2+y^2\\geq 25$이다.\n등호는 $\\dfrac{x}{3}=\\dfrac{y}{4}$일 때 성립하므로 $\\dfrac{x}{3}=\\dfrac{y}{4}=k$로 두면 $x=3k, y=4k$이다.\n이를 $3x+4y=25$에 대입하면 $9k+16k=25$에서 $k=1$이므로 $x=3, y=4$이다.\n따라서 $a=3, b=4, m=25$이므로 $a+b+m=3+4+25=32$이다.",
    "questionPlan": {
      "reason": "일차식 조건에서 코시-슈바르츠 부등식으로 제곱합의 최솟값과 등호 시 좌표를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "코시-슈바르츠 부등식 적용과 등호 비례식 풀이로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "코시-슈바르츠 부등식으로 최솟값 $m$을 구할 뿐 아니라 등호 성립 조건 $\\frac{x}{3}=\\frac{y}{4}$까지 풀어 $a, b$를 구하는 문항이다.",
    "primaryMethod": "$(3^2+4^2)(x^2+y^2)\\geq(3x+4y)^2$으로 최솟값 $25$를 구하고 등호 조건 $\\frac{x}{3}=\\frac{y}{4}$로 $a, b$를 구한다.",
    "decisiveStep": "등호 조건 $\\frac{x}{3}=\\frac{y}{4}=k$를 조건식 $3x+4y=25$에 대입해 $a=3, b=4$를 확정하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_EQUALITY_CONDITION"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-099",
    "problemTypeKey": "PT_ABSOLUTE_INEQUALITY_PROOF",
    "templateKey": null
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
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
    "category": "함수의 뜻",
    "tags": [
      "수학(하)",
      "함수",
      "정의역",
      "공역"
    ],
    "content": "두 집합 $X=\\{-2, 0, 2\\}$, $Y=\\{0, 1, 2, 4, 5\\}$에 대하여 다음 중 $X$에서 $Y$로의 함수인 것은? [3.7점]",
    "choices": [
      "$f(x)=x+1$",
      "$f(x)=|x-1|+1$",
      "$f(x)=x^2-1$",
      "$f(x)=2x+2$",
      "$f(x)=-x+1$"
    ],
    "answer": "②",
    "solution": "$X$에서 $Y$로의 함수가 되려면 $X$의 모든 원소 $x$에 대하여 $f(x)\\in Y$여야 한다.\n① $f(-2)=-1\\notin Y$이므로 함수가 아니다.\n② $f(-2)=|-3|+1=4\\in Y$, $f(0)=|-1|+1=2\\in Y$, $f(2)=|1|+1=2\\in Y$이므로 $X$에서 $Y$로의 함수이다.\n③ $f(0)=-1\\notin Y$이므로 함수가 아니다.\n④ $f(2)=6\\notin Y$이므로 함수가 아니다.\n⑤ $f(2)=-1\\notin Y$이므로 함수가 아니다.\n따라서 $X$에서 $Y$로의 함수인 것은 ②이다.",
    "questionPlan": {
      "reason": "정의역의 모든 원소가 공역에 대응되는지 함숫값을 대입해 판별하는 순수 수식 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "정의역 원소 대입과 공역 포함 여부 확인으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값 식을 포함한 5개 대응 규칙에 정의역 원소를 대입해 공역 $Y$에 모두 속하는 함수를 찾는 문항이다.",
    "primaryMethod": "정의역 $X=\\{-2,0,2\\}$의 모든 원소에 대한 함숫값이 공역 $Y$의 원소인지 하나씩 확인한다.",
    "decisiveStep": "$f(x)=|x-1|+1$에서 $f(-2)=4, f(0)=2, f(2)=2$가 모두 $Y$에 속함을 확인하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-100",
    "problemTypeKey": "PT_FUNCTION_DEFINITION_JUDGMENT",
    "templateKey": "TPL_FUNCTION_JUDGMENT_MAPPING"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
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
      "이차부등식",
      "구간별함수"
    ],
    "content": "실수 전체의 집합 $\\mathbb{R}$에서 $\\mathbb{R}$로의 함수<br>$$f(x)=\\begin{cases}(a+2)x-a+1 & (x\\geq 1)\\\\ (5-a)x+a-2 & (x<1)\\end{cases}$$<br>가 일대일 대응이 되도록 하는 실수 $a$의 값의 범위가 $\\alpha<a<\\beta$일 때, $\\alpha\\beta$의 값은? [4.6점]",
    "choices": [
      "-14",
      "-12",
      "-11",
      "-10",
      "-8"
    ],
    "answer": "④",
    "solution": "$x=1$에서 두 식의 값은 $(a+2)(1)-a+1=3$, $(5-a)(1)+a-2=3$으로 서로 일치한다.\n따라서 함수 $f(x)$가 실수 전체의 집합에서 일대일 대응이 되려면 $x\\geq 1$일 때의 기울기와 $x<1$일 때의 기울기의 부호가 같고 $0$이 아니어야 한다.\n즉, $(a+2)(5-a)>0$이므로 $(a+2)(a-5)<0$에서 $-2<a<5$이다.\n따라서 $\\alpha=-2$, $\\beta=5$이므로 $\\alpha\\beta=-2\\times 5=-10$이다.",
    "questionPlan": {
      "reason": "구간별 일차함수의 경계값 일치 확인과 기울기 부호 조건을 부등식으로 푸는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "경계 함숫값 일치 검증과 이차부등식 풀이로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "경계 $x=1$에서 양쪽 함숫값이 같음을 먼저 확인한 뒤 두 기울기의 곱이 양수라는 이차부등식을 풀어 $\\alpha\\beta$를 구하는 문항이다.",
    "primaryMethod": "$x=1$에서 함숫값이 $3$으로 연결됨을 확인한 뒤 두 기울기 $(a+2)(5-a)>0$을 푼다.",
    "decisiveStep": "경계 $x=1$에서의 연속성을 확인한 뒤 기울기의 곱 $(a+2)(5-a)>0$에서 $-2<a<5$를 얻는 단계이다.",
    "crossConceptKeys": [
      "CC_PIECEWISE_BIJECTION"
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
    "standardUnitKey": "H15-SB-01",
    "subUnitKey": "H15-SB-01-SET_BASIC",
    "conceptClusterKey": "H15-SB-01-SET_BASIC",
    "category": "집합의 연산",
    "tags": [
      "수학(하)",
      "교집합",
      "자연수",
      "서술형"
    ],
    "content": "[서술형 1] 두 자연수 $a, b$에 대하여 두 집합 $A=\\{1, a, a^2+1\\}$, $B=\\{b-1, b+3, 5\\}$가 $A\\cap B=\\{2, 5\\}$를 만족시킬 때, $a, b$의 값을 구하는 풀이과정과 답을 쓰시오. [6.0점]",
    "choices": [],
    "answer": "$a=2, b=3$",
    "solution": "$5\\in A$이고 $1\\neq 5$이므로 $a=5$ 또는 $a^2+1=5$이다.\n(ⅰ) $a=5$이면 $A=\\{1, 5, 26\\}$이 되어 $2\\notin A$이므로 $A\\cap B=\\{2, 5\\}$에 모순이다.\n(ⅱ) $a^2+1=5$이면 $a$는 자연수이므로 $a=2$이고, $A=\\{1, 2, 5\\}$가 되어 $2, 5\\in A$를 만족시킨다.\n다음으로 $2\\in B$이고 $5\\neq 2$이므로 $b-1=2$ 또는 $b+3=2$이다.\n$b$가 자연수이므로 $b+3\\geq 4>2$이고, 따라서 $b-1=2$에서 $b=3$이다.\n이때 $B=\\{2, 5, 6\\}$이므로 $A\\cap B=\\{2, 5\\}$가 성립한다.\n따라서 $a=2$, $b=3$이다.",
    "questionPlan": {
      "reason": "교집합 원소 조건으로 미지수를 경우 분리해 결정하는 순수 수식 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "자연수 조건과 원소 소속 경우 분기로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차식이 포함된 집합 $A$에서 $5\\in A$와 $2\\in A$를 동시에 만족하는 경우를 가려 $a, b$를 확정하는 서술형 문항이다.",
    "primaryMethod": "$5\\in A$에서 $a=5$ 또는 $a^2+1=5$로 경우를 나누어 $2\\in A$를 만족하는 $a=2$를 찾고, 자연수 조건으로 $b=3$을 구한다.",
    "decisiveStep": "$a=5$일 때 $2\\notin A$가 되어 탈락함을 보이고 $a^2+1=5$에서 자연수 $a=2$를 확정하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_CASE_ELIMINATION"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-085",
    "problemTypeKey": "PT_SET_INCLUSION",
    "templateKey": "TPL_INCLUSION_PARAMETER"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 4.0,
    "questionType": "서술형",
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
      "교집합",
      "여집합",
      "차집합",
      "서술형"
    ],
    "content": "[서술형 2] 전체집합 $U$의 두 부분집합 $A, B$가 $A^c\\cup B=\\{2, 4, 5, 7, 8\\}$, $(A\\cap B)^c=\\{1, 2, 5, 8\\}$을 만족시킬 때, 다음 물음에 답하시오. [총 4점, 각 2점]<br>(1) $A\\cap B$를 구하시오. [2점]<br>(2) $A^c$에 반드시 속하는 원소를 모두 구하시오. [2점]",
    "choices": [],
    "answer": "(1) $\\{4, 7\\}$, (2) $\\{2, 5, 8\\}$",
    "solution": "(1) $(A^c\\cup B)-(A\\cap B)^c=(A^c\\cup B)\\cap(A\\cap B)=A\\cap B$이므로\n$A\\cap B=\\{2, 4, 5, 7, 8\\}-\\{1, 2, 5, 8\\}=\\{4, 7\\}$이다.\n(2) 어떤 원소 $x$가 $A^c\\cup B$에 속하고 $(A\\cap B)^c$에도 속할 때, 만약 $x\\in A$라면 $x\\in A^c\\cup B$이므로 $x\\in B$여야 하여 $x\\in A\\cap B$가 되어 모순이다.\n따라서 $(A^c\\cup B)\\cap(A\\cap B)^c\\subset A^c$이다.\n즉 $\\{2, 4, 5, 7, 8\\}\\cap\\{1, 2, 5, 8\\}=\\{2, 5, 8\\}$은 반드시 $A^c$에 속한다.",
    "questionPlan": {
      "reason": "두 집합 조건으로부터 교집합과 여집합에 반드시 속하는 원소를 구하는 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "집합의 분배·차집합 관계와 포함 추론으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$(A^c\\cup B)$와 $(A\\cap B)^c$의 차집합 및 교집합을 통해 $A\\cap B$와 $A^c$의 필수 원소를 각각 도출하는 서술형 문항이다.",
    "primaryMethod": "(1) $(A^c\\cup B)-(A\\cap B)^c=A\\cap B$를 계산하고, (2) $(A^c\\cup B)\\cap(A\\cap B)^c\\subset A^c$임을 보인다.",
    "decisiveStep": "(2)에서 $x\\in(A^c\\cup B)\\cap(A\\cap B)^c$이면 $x\\in A$일 수 없으므로 반드시 $x\\in A^c$임을 논증하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_MUST_BELONG_ELEMENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-091",
    "problemTypeKey": "PT_SET_OPERATION_LAW",
    "templateKey": "TPL_OPERATION_LAW_JUDGMENT"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 6.0,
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
    "category": "명제와 진리집합",
    "tags": [
      "수학(하)",
      "진리집합",
      "포함관계",
      "서술형"
    ],
    "content": "[서술형 3] 실수 $x$에 대하여 세 조건 $p, q, r$가<br>$p: -2\\leq x<7$, $\\;q: x\\geq a-3$, $\\;r: x<b+2$<br>이고 세 조건 $p, q, r$의 진리집합을 각각 $P, Q, R$이라 할 때, 다음 물음에 답하시오. [총 6점, 각 3점]<br>(1) 명제 $p\\to q$가 참일 때, 진리집합 $P, Q$의 포함관계를 기호를 이용하여 나타내고, 정수 $a$의 최댓값을 구하시오. [3점]<br>(2) 명제 $p\\to r$가 거짓일 때, 진리집합 $P, R$의 포함관계를 기호를 이용하여 나타내고, 정수 $b$의 최댓값을 구하시오. [3점]",
    "choices": [],
    "answer": "(1) $P\\subset Q$, $a=1$ (2) $P\\not\\subset R$, $b=4$",
    "solution": "(1) 명제 $p\\to q$가 참이므로 $P\\subset Q$이다.\n$\\{x\\mid -2\\leq x<7\\}\\subset\\{x\\mid x\\geq a-3\\}$이 성립하려면 $a-3\\leq -2$이어야 하므로 $a\\leq 1$이다.\n따라서 정수 $a$의 최댓값은 $1$이다.\n(2) 명제 $p\\to r$가 거짓이므로 $P\\not\\subset R$이다.\n$\\{x\\mid -2\\leq x<7\\}\\not\\subset\\{x\\mid x<b+2\\}$이 성립하려면 $b+2<7$이어야 하므로 $b<5$이다.\n따라서 정수 $b$의 최댓값은 $4$이다.",
    "questionPlan": {
      "reason": "조건 명제의 참·거짓을 진리집합 포함관계와 부등식 경계로 판정하는 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "수직선 구간 포함·비포함 경계 등호 판정으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "열린 끝점 $x<7$과 $x<b+2$ 사이의 비포함 조건($b+2<7$)에서 등호 포함 여부를 정확히 가려야 하는 서술형 문항이다.",
    "primaryMethod": "참인 명제는 $P\\subset Q$로, 거짓인 명제는 $P\\not\\subset R$로 바꾼 뒤 경계점 등호 포함 여부를 판정한다.",
    "decisiveStep": "(2)에서 $P=[-2,7)$과 $R=(-\\infty, b+2)$가 모두 열린 끝점을 가지므로 $b+2=7$이면 $P\\subset R$이 되어 거짓 조건은 $b+2<7$임을 가리는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_BOUNDARY_EQUALITY"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-097",
    "problemTypeKey": "PT_NEC_SUFF_RELATION",
    "templateKey": null
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 4.0,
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
    "category": "함숫값",
    "tags": [
      "수학(하)",
      "함수",
      "함숫값",
      "서술형"
    ],
    "content": "[서술형 4] 실수 전체의 집합에서 정의된 함수 $f$가 $f(3x-1)=2x+5$를 만족시킬 때, $f(8)+f(-4)$의 값을 구하는 풀이과정과 답을 쓰시오. [4.0점]",
    "choices": [],
    "answer": "14",
    "solution": "$3x-1=8$을 풀면 $3x=9$에서 $x=3$이므로 $f(8)=2\\cdot 3+5=11$이다.\n$3x-1=-4$를 풀면 $3x=-3$에서 $x=-1$이므로 $f(-4)=2\\cdot(-1)+5=3$이다.\n따라서 $f(8)+f(-4)=11+3=14$이다.",
    "questionPlan": {
      "reason": "합성 꼴 $f(3x-1)$에서 목표 함숫값에 대응하는 $x$를 찾아 대입하는 순수 수식 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "일차방정식 풀이 두 번과 합산으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$3x-1=8$과 $3x-1=-4$를 만족시키는 $x$를 각각 구해 두 함숫값의 합을 계산하는 1단계 서술형 문항이다.",
    "primaryMethod": "$3x-1$이 각각 $8$과 $-4$가 되는 $x=3$과 $x=-1$을 구해 우변에 대입한다.",
    "decisiveStep": "괄호 안의 식 $3x-1$이 목표 입력값이 되도록 $x=3, -1$을 각각 구해 대입하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-100",
    "problemTypeKey": "PT_FUNCTION_DEFINITION_JUDGMENT",
    "templateKey": "TPL_FUNCTION_JUDGMENT_MAPPING"
  }
];
