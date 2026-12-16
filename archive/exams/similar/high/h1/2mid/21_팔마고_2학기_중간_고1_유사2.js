window.examTitle = "21_팔마고_2학기_중간_고1_유사2";
window.examDisplayTitle = "2021 팔마고 2학기 중간고사 고1 수학 유사2";
window.examMeta = {
  "stem": "21_팔마고_2학기_중간_고1_유사2",
  "sourceArchiveFile": "original/high/h1/2mid/21_팔마고_2학기_중간_고1_기출.js",
  "examFolder": "2mid",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 21,
  "totalScore": 100.0,
  "ans_seq": [
    2,
    1,
    1,
    2,
    4,
    3,
    4,
    3,
    3,
    5,
    2,
    1,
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
    "category": "부분집합과 집합의 연산",
    "tags": [
      "객관식",
      "집합",
      "부분집합",
      "집합의 연산"
    ],
    "content": "전체집합 $U$의 두 부분집합 $A, B$에 대하여 $A-B=\\varnothing$일 때, 다음 중 항상 성립하는 것은? [4.2점]",
    "choices": [
      "$A^c\\subset B^c$",
      "$(A\\cup B)^c=B^c$",
      "$A\\cup B^c=U$",
      "$(A\\cap B)^c=B^c$",
      "$B-A=\\varnothing$"
    ],
    "answer": "②",
    "solution": "$A-B=\\varnothing$이므로 $A\\subset B$가 성립한다.\n① $A\\subset B$이면 $B^c\\subset A^c$이다. (거짓)\n② $A\\subset B$이므로 $A\\cup B=B$이고, 양변에 여집합을 취하면 $(A\\cup B)^c=B^c$이다. (참)\n③ $A\\cup B^c=U$가 성립하려면 $B\\subset A$이어야 한다. (거짓)\n④ $A\\cap B=A$이므로 $(A\\cap B)^c=A^c$이다. (거짓)\n⑤ $B-A=\\varnothing$이려면 $B\\subset A$이어야 한다. (거짓)\n따라서 항상 성립하는 것은 ②이다.",
    "questionPlan": {
      "reason": "차집합 공집합 조건 A-B=∅으로부터 부분집합 포함관계를 해석해 항상 성립하는 등식을 고르는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "A-B=∅에서 A⊂B를 이끌어 (A∪B)^c=B^c가 참임을 판별하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직접 주어진 $A\\subset B$ 대신 $A-B=\\varnothing$으로 조건을 우회 제시하고 항상 참인 등식을 찾도록 전환했다.",
    "primaryMethod": "$A-B=\\varnothing$이 $A\\subset B$와 동치임을 파악한다.",
    "decisiveStep": "$A\\cup B=B$의 양변에 여집합을 취한 $(A\\cup B)^c=B^c$를 고른다.",
    "crossConceptKeys": [
      "CC_SET_CONTAINMENT"
    ],
    "conditionKeys": [
      "COND_DIFF_EMPTY"
    ],
    "integrationPattern": "EQUIV_CHECK",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-091",
    "problemTypeKey": "PT_SET_OPERATION_LAW",
    "templateKey": "TPL_OPERATION_LAW_JUDGMENT"
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 4.5,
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
    "category": "원소와 부분집합의 판별",
    "tags": [
      "객관식",
      "집합",
      "원소",
      "부분집합"
    ],
    "content": "다음 〈보기〉 중 옳은 것만을 있는 대로 고른 것은? [4.5점]<br>〈보기〉<br>ㄱ. $A=\\{\\varnothing, \\{\\varnothing\\}, 1\\}$일 때, $\\{\\varnothing\\}\\in A$이고 $\\{\\varnothing\\}\\subset A$이다.<br>ㄴ. $A\\subset B$이고 $B\\subset A$이면 $n(A)=n(B)$이다.<br>ㄷ. $\\{x\\mid x^2-1=0\\}\\subset \\{x\\mid x^3-x=0\\}$<br>ㄹ. $n(A\\cup B)=n(A)+n(B)$이면 $A=\\varnothing$ 또는 $B=\\varnothing$이다.",
    "choices": [
      "ㄱ, ㄴ, ㄷ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄹ",
      "ㄱ, ㄴ, ㄷ, ㄹ"
    ],
    "answer": "①",
    "solution": "ㄱ. $\\{\\varnothing\\}$은 $A$의 원소이므로 $\\{\\varnothing\\}\\in A$이고, $\\varnothing\\in A$이므로 $\\{\\varnothing\\}\\subset A$도 참이다.\nㄴ. $A\\subset B$이고 $B\\subset A$이면 $A=B$이므로 $n(A)=n(B)$는 참이다.\nㄷ. $\\{x\\mid x^2-1=0\\}=\\{-1, 1\\}$이고 $\\{x\\mid x^3-x=0\\}=\\{-1, 0, 1\\}$이므로 $\\{-1, 1\\}\\subset \\{-1, 0, 1\\}$은 참이다.\nㄹ. $n(A\\cup B)=n(A)+n(B)$는 $A\\cap B=\\varnothing$임을 뜻하므로 $A=\\{1\\}, B=\\{2\\}$일 때도 성립한다. (거짓)\n따라서 옳은 것은 ㄱ, ㄴ, ㄷ이므로 정답은 ①이다.",
    "questionPlan": {
      "reason": "기호 ∈와 ⊂의 동시 성립, 집합의 상등, 삼차방정식 해집합 포함관계, 서로소 반례를 판별하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "ㄱ, ㄴ, ㄷ은 참이고 ㄹ은 A={1}, B={2} 반례로 거짓임을 확인하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\{\\varnothing\\}\\in A$와 $\\{\\varnothing\\}\\subset A$의 동시 판별 및 합집합 원소 개수 반례(ㄹ)를 추가해 판별력을 높였다.",
    "primaryMethod": "원소 기호 $\\in$과 부분집합 기호 $\\subset$의 차이를 구분하고 방정식 해집합을 직접 구한다.",
    "decisiveStep": "ㄹ에서 서로소인 두 공집합 아닌 집합을 반례로 들어 ㄱ, ㄴ, ㄷ만 참임을 가려낸다.",
    "crossConceptKeys": [
      "CC_DISJOINT_SET"
    ],
    "conditionKeys": [
      "COND_BOGI_VERIFY"
    ],
    "integrationPattern": "BOGI_CHECK",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-082",
    "problemTypeKey": "PT_SUBSET_JUDGMENT",
    "templateKey": "TPL_SUBSET_DIRECT"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 4.5,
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
    "category": "교집합 조건과 미정계수",
    "tags": [
      "객관식",
      "집합",
      "교집합",
      "합집합"
    ],
    "content": "두 집합 $A=\\{2, a+1, a^2-4\\}$, $B=\\{1, 5, a-1, 2a\\}$에 대하여 $A\\cap B=\\{2, 5\\}$일 때, 집합 $A\\cup B$의 모든 원소의 합은? (단, $a$는 상수이다.) [4.5점]",
    "choices": [
      "$18$",
      "$19$",
      "$20$",
      "$21$",
      "$22$"
    ],
    "answer": "①",
    "solution": "$A\\cap B=\\{2, 5\\}$이므로 $5\\in A$이고 $2\\in B$이어야 한다.\n(i) $a+1=5$, 즉 $a=4$일 때: $A=\\{2, 5, 12\\}$, $B=\\{1, 5, 3, 8\\}$이므로 $2\\notin B$이다.\n(ii) $a^2-4=5$, 즉 $a=3$ 또는 $a=-3$일 때:\n• $a=-3$이면 $A=\\{2, -2, 5\\}$, $B=\\{1, 5, -4, -6\\}$이므로 $2\\notin B$이다.\n• $a=3$이면 $A=\\{2, 4, 5\\}$, $B=\\{1, 5, 2, 6\\}$이므로 $A\\cap B=\\{2, 5\\}$를 만족시킨다.\n따라서 $A\\cup B=\\{1, 2, 4, 5, 6\\}$이므로 모든 원소의 합은 $1+2+4+5+6=18$이다. 정답은 ①이다.",
    "questionPlan": {
      "reason": "교집합 A∩B={2,5} 조건을 만족하는 상수 a를 구해 합집합 원소의 합을 계산하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "5∈A와 2∈B 조건을 동시에 만족하는 a=3을 찾고 A∪B={1,2,4,5,6}의 합 18을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 $A\\subset B$ 조건을 $A\\cap B=\\{2, 5\\}$ 교집합 조건으로 바꾸고 목표를 $A\\cup B$ 원소의 합으로 전환했다.",
    "primaryMethod": "$5\\in A$가 되는 $a$ 후보를 구한 뒤 각각에 대해 $2\\in B$가 성립하는지 검증한다.",
    "decisiveStep": "$a=3$일 때 $A\\cup B=\\{1, 2, 4, 5, 6\\}$을 구해 합 $18$을 계산한다.",
    "crossConceptKeys": [
      "CC_QUADRATIC_ROOT"
    ],
    "conditionKeys": [
      "COND_INTERSECTION_SET"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-085",
    "problemTypeKey": "PT_SET_INCLUSION",
    "templateKey": "TPL_INCLUSION_PARAMETER"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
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
    "category": "진리집합과 충분·필요조건",
    "tags": [
      "객관식",
      "명제",
      "진리집합",
      "충분조건",
      "필요조건"
    ],
    "content": "조건 $p$의 진리집합을 $P$, 조건 $q$의 진리집합을 $Q$라 할 때, $P\\cup Q^c=U$가 성립한다. 다음 〈보기〉 중 항상 옳은 것만을 있는 대로 고른 것은? (단, $U$는 전체집합이다.) [4.6점]<br>〈보기〉<br>ㄱ. $P^c\\subset Q^c$<br>ㄴ. $\\sim p$는 $\\sim q$이기 위한 충분조건이다.<br>ㄷ. $p$는 $q$이기 위한 충분조건이다.<br>ㄹ. $q$는 $p$이기 위한 필요조건이지만 충분조건은 아니다.",
    "choices": [
      "ㄱ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄹ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "②",
    "solution": "$P\\cup Q^c=U$의 양변에 여집합을 취하면 $(P\\cup Q^c)^c=U^c=\\varnothing$, 즉 $P^c\\cap Q=\\varnothing$이므로 $Q\\subset P$이다.\nㄱ. $Q\\subset P$의 대우 포함관계에 의해 $P^c\\subset Q^c$는 항상 참이다.\nㄴ. $P^c\\subset Q^c$이므로 $\\sim p\\implies \\sim q$가 성립하여 $\\sim p$는 $\\sim q$이기 위한 충분조건이다. (참)\nㄷ. $Q\\subset P$이므로 $q\\implies p$가 성립하며, $p$는 $q$이기 위한 필요조건이다. (거짓)\nㄹ. $Q\\subset P$에서 $q\\implies p$이므로 $q$는 $p$이기 위한 충분조건이다. (거짓)\n따라서 항상 옳은 것은 ㄱ, ㄴ이므로 정답은 ②이다.",
    "questionPlan": {
      "reason": "P∪Q^c=U 조건으로부터 Q⊂P를 도출해 대우 명제와 충분·필요조건을 판별하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "여집합으로 P^c∩Q=∅, 즉 Q⊂P를 얻은 뒤 P^c⊂Q^c와 ∼p⇒∼q가 참임을 보이는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 조건을 $P\\cup Q^c=U$로 바꾸고 선지에 부정 조건($\\sim p$, $\\sim q$)의 충분조건 판별을 포함시켰다.",
    "primaryMethod": "$P\\cup Q^c=U$의 여집합을 취해 $Q\\subset P$를 도출한다.",
    "decisiveStep": "$Q\\subset P$로부터 $P^c\\subset Q^c$와 $\\sim p\\implies \\sim q$가 항상 참임을 확인한다.",
    "crossConceptKeys": [
      "CC_DEMORGAN_LAW"
    ],
    "conditionKeys": [
      "COND_UNION_UNIVERSAL"
    ],
    "integrationPattern": "EQUIV_TRANSFORM",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-096",
    "problemTypeKey": "PT_NEC_SUFF_RELATION",
    "templateKey": "TPL_NEC_SUFF_DIRECT_JUDGMENT"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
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
    "category": "충분조건이지만 필요조건이 아닌 것",
    "tags": [
      "객관식",
      "명제",
      "충분조건",
      "필요조건"
    ],
    "content": "$x, y$가 실수일 때, 다음 〈보기〉 중 $p$가 $q$이기 위한 충분조건이지만 필요조건은 아닌 것만을 있는 대로 고른 것은? [4.6점]<br>〈보기〉<br>ㄱ. $p: x>1\\text{이고 }y>1$, $q: x+y>2$<br>ㄴ. $p: x^2-4=0$, $q: |x|=2$<br>ㄷ. $p: x>0$, $q: x+|x|>0$<br>ㄹ. $p: \\triangle ABC\\text{는 정삼각형이다.}$, $q: \\triangle ABC\\text{는 이등변삼각형이다.}$",
    "choices": [
      "ㄱ",
      "ㄴ, ㄷ",
      "ㄱ, ㄷ",
      "ㄱ, ㄹ",
      "ㄱ, ㄴ, ㄹ"
    ],
    "answer": "④",
    "solution": "$p$가 $q$이기 위한 충분조건이지만 필요조건이 아니려면 $p\\implies q$는 참이고 $q\\implies p$는 거짓이어야 한다.\nㄱ. $x>1$이고 $y>1$이면 $x+y>2$는 참이다. 반면 $x=3, y=0$이면 $x+y>2$이지만 $y\\le 1$이므로 역은 거짓이다. (해당)\nㄴ. $x^2-4=0 \\iff x=\\pm 2 \\iff |x|=2$이므로 필요충분조건이다. (제외)\nㄷ. $x>0$이면 $x+|x|=2x>0$이고, $x\\le 0$이면 $x+|x|=x-x=0$이므로 $x+|x|>0\\iff x>0$이다. 즉 필요충분조건이다. (제외)\nㄹ. 정삼각형은 이등변삼각형이지만, 이등변삼각형이 모두 정삼각형은 아니므로 충분조건이지만 필요조건은 아니다. (해당)\n따라서 조건을 만족시키는 것은 ㄱ, ㄹ이므로 정답은 ④이다.",
    "questionPlan": {
      "reason": "보기 ㄱ~ㄹ에서 p가 q이기 위한 '충분조건이지만 필요조건이 아닌 것'을 고르는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "p⇒q만 참이고 q⇒p는 반례로 거짓인 ㄱ, ㄹ을 가려내고 필요충분조건 ㄴ, ㄷ을 제외하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기존 '필요충분조건 고르기'에서 '충분조건이지만 필요조건이 아닌 것 고르기'로 목표를 전환하고 조건 쌍을 전면 교체했다.",
    "primaryMethod": "각 보기에서 $p\\implies q$와 $q\\implies p$의 참·거짓을 모두 판별한다.",
    "decisiveStep": "필요충분조건인 ㄴ, ㄷ을 제외하고 일방향 함의만 성립하는 ㄱ, ㄹ을 선택한다.",
    "crossConceptKeys": [
      "CC_ABS_INEQUALITY"
    ],
    "conditionKeys": [
      "COND_SUFF_NOT_NEC"
    ],
    "integrationPattern": "BOGI_CHECK",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-096",
    "problemTypeKey": "PT_NEC_SUFF_RELATION",
    "templateKey": "TPL_NEC_SUFF_DIRECT_JUDGMENT"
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
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-02",
    "subUnitKey": "H15-SB-02-PROOF",
    "conceptClusterKey": "H15-SB-02-PROOF",
    "category": "코시-슈바르츠 부등식과 최댓값·최솟값",
    "tags": [
      "객관식",
      "명제",
      "절대부등식",
      "코시-슈바르츠 부등식"
    ],
    "content": "세 실수 $x, y, z$가 $x+2y-2z=9$, $x^2+y^2+z^2=18$을 만족시킬 때, $z$의 최댓값 $M$과 최솟값 $m$에 대하여 $Mm$의 값은? [4.6점]",
    "choices": [
      "$-5$",
      "$-2$",
      "$-1$",
      "$1$",
      "$4$"
    ],
    "answer": "③",
    "solution": "$x+2y=9+2z$이고 $x^2+y^2=18-z^2$이다.\n코시-슈바르츠 부등식에 의하여 $(1^2+2^2)(x^2+y^2)\\ge (x+2y)^2$이므로\n$5(18-z^2)\\ge (9+2z)^2$\n$90-5z^2\\ge 81+36z+4z^2$\n$9z^2+36z-9\\le 0 \\implies z^2+4z-1\\le 0$\n이차방정식 $z^2+4z-1=0$의 두 근이 $z$의 최댓값 $M$과 최솟값 $m$이므로 근과 계수의 관계에 의하여 $Mm=-1$이다. 정답은 ③이다.",
    "questionPlan": {
      "reason": "구와 평면 조건에서 코시-슈바르츠 부등식을 이용해 z의 최댓값과 최솟값의 곱 Mm을 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "5(18-z^2)≥(9+2z)^2에서 z^2+4z-1≤0을 얻고 근과 계수의 관계로 Mm=-1을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "구하는 미지수를 $x$에서 $z$로 바꾸고 목표를 합 $M+m$에서 근과 계수의 곱 $Mm$으로 전환했다.",
    "primaryMethod": "$x+2y=9+2z$와 $x^2+y^2=18-z^2$에 코시-슈바르츠 부등식을 적용한다.",
    "decisiveStep": "$z^2+4z-1\\le 0$의 두 경계 근의 곱을 근과 계수의 관계로 구해 $Mm=-1$을 얻는다.",
    "crossConceptKeys": [
      "CC_VIETA_RELATIONS"
    ],
    "conditionKeys": [
      "COND_3VAR_SPHERE_PLANE"
    ],
    "integrationPattern": "INEQ_TO_VIETA",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-099",
    "problemTypeKey": "PT_ABSOLUTE_INEQUALITY_PROOF",
    "templateKey": null
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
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
    "category": "함수의 정의 판별",
    "tags": [
      "객관식",
      "함수",
      "정의역",
      "공역"
    ],
    "content": "두 집합 $X=\\{-1, 0, 1\\}$, $Y=\\{0, 1, 2, 3\\}$에 대하여 다음 중 $X$에서 $Y$로의 함수가 <b>아닌</b> 것은? [4.2점]",
    "choices": [
      "$f(x)=x+1$",
      "$f(x)=x^2+1$",
      "$f(x)=|x|+2$",
      "$f(x)=2x+1$",
      "$f(x)=3$"
    ],
    "answer": "④",
    "solution": "집합 $X$의 각 원소에 대한 함숫값이 모두 공역 $Y=\\{0, 1, 2, 3\\}$에 속해야 $X$에서 $Y$로의 함수가 된다.\n① $f(-1)=0, f(0)=1, f(1)=2$로 모두 $Y$의 원소이다.\n② $f(-1)=2, f(0)=1, f(1)=2$로 모두 $Y$의 원소이다.\n③ $f(-1)=3, f(0)=2, f(1)=3$으로 모두 $Y$의 원소이다.\n④ $f(-1)=2(-1)+1=-1\\notin Y$이므로 $X$에서 $Y$로의 함수가 아니다.\n⑤ $f(-1)=f(0)=f(1)=3\\in Y$이므로 상수함수이다.\n따라서 함수가 아닌 것은 ④이다.",
    "questionPlan": {
      "reason": "유한집합 X에서 Y로의 대응 중 공역 이탈로 인해 함수가 아닌 식을 고르는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "④에서 f(-1)=-1이 공역 Y={0,1,2,3}에 속하지 않음을 확인하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실수 전체 그래프 판별에서 유한 정의역·공역 $(X\\to Y)$에서의 공역 포함 여부 판별로 구조를 전환했다.",
    "primaryMethod": "정의역 $X=\\{-1, 0, 1\\}$의 모든 원소를 대입해 함숫값이 $Y$에 들어가는지 확인한다.",
    "decisiveStep": "④의 $f(-1)=-1\\notin Y$임을 확인해 함수가 아님을 판정한다.",
    "crossConceptKeys": [
      "CC_CODOMAIN_RANGE"
    ],
    "conditionKeys": [
      "COND_FINITE_X_TO_Y"
    ],
    "integrationPattern": "CHOICE_VERIFY",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-100",
    "problemTypeKey": "PT_FUNCTION_DEFINITION_JUDGMENT",
    "templateKey": "TPL_FUNCTION_JUDGMENT_MAPPING"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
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
    "category": "합성함수와 역함수의 함숫값",
    "tags": [
      "객관식",
      "함수",
      "합성함수",
      "역함수"
    ],
    "content": "두 함수 $f(x)=2x-3$, $g(x)=-3x+4$에 대하여 $(g^{-1}\\circ f)^{-1}(a)=2$일 때, 상수 $a$의 값은? [4.6점]",
    "choices": [
      "$-1$",
      "$0$",
      "$1$",
      "$2$",
      "$3$"
    ],
    "answer": "③",
    "solution": "합성함수의 역함수 성질에 의하여 $(g^{-1}\\circ f)^{-1}=f^{-1}\\circ (g^{-1})^{-1}=f^{-1}\\circ g$이다.\n따라서 $(f^{-1}\\circ g)(a)=2$, 즉 $f^{-1}(g(a))=2$이므로 역함수의 정의에 의하여 $g(a)=f(2)$이다.\n$f(2)=2\\times 2-3=1$이므로 $g(a)=-3a+4=1$에서 $-3a=-3$, 즉 $a=1$이다. 정답은 ③이다.",
    "questionPlan": {
      "reason": "합성함수의 역함수 성질 (g^-1∘f)^-1=f^-1∘g를 이용해 미정 상수 a를 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "(g^-1∘f)^-1(a)=f^-1(g(a))=2에서 g(a)=f(2)=1을 풀어 a=1을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 $(f\\circ g^{-1})(a)$ 계산에서 $(g^{-1}\\circ f)^{-1}(a)$로 역함수 합성 성질을 적용하도록 발전시켰다.",
    "primaryMethod": "$(g^{-1}\\circ f)^{-1}=f^{-1}\\circ g$로 정리한 뒤 $f^{-1}(g(a))=2$를 $g(a)=f(2)$로 바꾼다.",
    "decisiveStep": "$f(2)=1$을 $g(a)=-3a+4=1$에 대입해 $a=1$을 구한다.",
    "crossConceptKeys": [
      "CC_INVERSE_PROPERTY"
    ],
    "conditionKeys": [
      "COND_INV_COMP_EQ_2"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-104",
    "problemTypeKey": "PT_INVERSE_VALUE",
    "templateKey": "TPL_INVERSE_FUNCTION_FORM"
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
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-FUNCTION_RELATION",
    "conceptClusterKey": "H15-SB-03-FUNCTION_RELATION",
    "category": "일대일대응·항등함수·상수함수",
    "tags": [
      "객관식",
      "함수",
      "일대일대응",
      "항등함수",
      "상수함수"
    ],
    "content": "집합 $X=\\{1, 2, 3, 4\\}$에 대하여 $X$에서 $X$로의 세 함수 $f, g, h$가 다음 조건을 만족시킨다. [4.6점]<br>(가) $f$는 일대일대응, $g$는 항등함수, $h$는 상수함수이다.<br>(나) $f(2)=g(3)=h(1)$<br>(다) $f(1)+f(4)=h(4)$<br>(라) $f(1)>f(4)$<br>이때 $f(1)+f(3)-g(2)+h(4)$의 값은?",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "③",
    "solution": "$g$는 항등함수이므로 $g(2)=2$, $g(3)=3$이다.\n조건 (나)에서 $f(2)=g(3)=h(1)=3$이고, $h$는 상수함수이므로 모든 $x\\in X$에 대하여 $h(x)=3$이다.\n조건 (다)에서 $f(1)+f(4)=h(4)=3$이고, $f$는 $X=\\{1, 2, 3, 4\\}$에서의 일대일대응이므로 $f(1), f(4)$는 $1, 2$ 중 서로 다른 두 값이다.\n조건 (라)에서 $f(1)>f(4)$이므로 $f(1)=2$, $f(4)=1$이고, 남은 원소 $f(3)=4$이다.\n따라서 $f(1)+f(3)-g(2)+h(4)=2+4-2+3=7$이므로 정답은 ③이다.",
    "questionPlan": {
      "reason": "정의역 {1,2,3,4}에서 일대일대응, 항등함수, 상수함수의 함숫값을 조건 (가)~(라)로 결정하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "g(x)=x, h(x)=3을 먼저 확정한 뒤 f(1)+f(4)=3과 대소 조건으로 f의 대응을 완성하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정의역을 $3$원소에서 $4$원소 집합으로 확장하고 합 조건과 대소 조건 (라)를 추가해 추론 단계를 늘렸다.",
    "primaryMethod": "항등함수 $g(3)=3$에서 상수함수 $h(x)=3$과 $f(2)=3$을 먼저 구한다.",
    "decisiveStep": "$f(1)+f(4)=3$과 $f(1)>f(4)$로 $f(1)=2, f(4)=1, f(3)=4$를 결정해 $7$을 계산한다.",
    "crossConceptKeys": [
      "CC_ONE_TO_ONE_CORR"
    ],
    "conditionKeys": [
      "COND_4ELEM_ORDER"
    ],
    "integrationPattern": "DEDUCTION",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-107",
    "problemTypeKey": "PT_SPECIAL_FUNCTION_PROPERTIES",
    "templateKey": "TPL_SPECIAL_FUNCTION_DIRECT"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.9,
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
    "category": "집합의 연산과 원소의 합",
    "tags": [
      "객관식",
      "집합",
      "원소의 합",
      "교집합",
      "합집합"
    ],
    "content": "자연수 전체의 집합의 부분집합 $A$는 $n(A)=4$이고, 집합 $B=\\{2x-1\\mid x\\in A\\}$가 다음 조건을 만족시킬 때, 집합 $A$의 가장 큰 원소는? [4.9점]<br>(가) $A\\cap B=\\{3, 5\\}$<br>(나) 집합 $A\\cup B$의 모든 원소의 합은 $42$이다.",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "⑤",
    "solution": "집합 $A$의 모든 원소의 합을 $S(A)$라 하면 $B=\\{2x-1\\mid x\\in A\\}$이므로 $S(B)=2S(A)-4$이다.\n(가)에서 $A\\cap B=\\{3, 5\\}$이므로 $S(A\\cap B)=3+5=8$이다.\n(나)에 의하여 $S(A\\cup B)=S(A)+S(B)-S(A\\cap B)=42$이므로\n$S(A)+\\{2S(A)-4\\}-8=42 \\implies 3S(A)=54 \\implies S(A)=18$이다.\n한편 $3\\in B$이고 $5\\in B$이므로 $2x-1=3, 5$에서 $x=2, 3$이 집합 $A$의 원소이다.\n또한 $3, 5\\in A$이므로 $A$는 $2, 3, 5$를 원소로 갖는다. 나머지 한 원소를 $c$라 하면\n$2+3+5+c=18 \\implies c=8$이다.\n실제로 $A=\\{2, 3, 5, 8\\}$일 때 $B=\\{3, 5, 9, 15\\}$이므로 $A\\cap B=\\{3, 5\\}$를 만족시킨다.\n따라서 집합 $A$의 가장 큰 원소는 $8$이므로 정답은 ⑤이다.",
    "questionPlan": {
      "reason": "B={2x-1|x∈A} 구조와 합집합 원소의 합 조건으로부터 집합 A의 원소를 완전 복원하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "S(B)=2S(A)-4 관계로 S(A)=18을 구하고 3,5∈B에서 2,3∈A를 역추적해 A={2,3,5,8}을 찾는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 평행이동 $x+k$를 일차변환 $2x-1$로 바꾸고, 집합 $B$의 합 대신 집합 $A$의 원소 전체를 역추적해 최대 원소를 구하도록 심화했다.",
    "primaryMethod": "$S(B)=2S(A)-4$와 포함-배제 원리로 $S(A)=18$을 먼저 구한다.",
    "decisiveStep": "$3, 5\\in A\\cap B$로부터 $\\{2, 3, 5\\}\\subset A$임을 밝히고 나머지 원소 $8$을 찾아 최댓값을 구한다.",
    "crossConceptKeys": [
      "CC_INCLUSION_EXCLUSION"
    ],
    "conditionKeys": [
      "COND_TRANSFORM_2X_1"
    ],
    "integrationPattern": "RECONSTRUCT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-087",
    "problemTypeKey": "PT_SET_CARDINALITY",
    "templateKey": "TPL_OPERATION_CARDINALITY_COMPOSITE"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.9,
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
    "category": "전칭명제와 진리집합",
    "tags": [
      "객관식",
      "명제",
      "모든과 어떤",
      "이차부등식"
    ],
    "content": "실수 $x$에 대하여 두 조건 $p, q$가 다음과 같다.<br>$p: |x-k|\\le 3$, $\\quad q: x^2+2kx+k^2-16<0$<br>명제 '모든 실수 $x$에 대하여 $p$이면 $\\sim q$이다.'가 거짓이 되도록 하는 정수 $k$의 개수는? [4.9점]",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "②",
    "solution": "두 조건 $p, q$의 진리집합을 각각 $P, Q$라 하면\n$P=\\{x\\mid k-3\\le x\\le k+3\\}$, $Q=\\{x\\mid (x+k)^2<16\\}=\\{x\\mid -k-4<x<-k+4\\}$이다.\n명제 '모든 실수 $x$에 대하여 $p$이면 $\\sim q$이다.'가 거짓이 되려면 그 부정인 '어떤 실수 $x$에 대하여 $p$이고 $q$이다.'가 참이어야 하므로 $P\\cap Q\\neq \\varnothing$이어야 한다.\n수직선 위에서 두 구간 $[k-3, k+3]$과 $(-k-4, -k+4)$가 겹치기 위한 조건은\n$k-3<-k+4$이고 $-k-4<k+3$이므로\n$2k<7$이고 $2k>-7$, 즉 $-\\dfrac{7}{2}<k<\\dfrac{7}{2}$이다.\n따라서 조건을 만족시키는 정수 $k$는 $-3, -2, -1, 0, 1, 2, 3$의 $7$개이므로 정답은 ②이다.",
    "questionPlan": {
      "reason": "두 동적 구간 P=[k-3, k+3]과 Q=(-k-4, -k+4)에 대해 전칭명제가 거짓이 되는 정수 k 개수를 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "명제의 부정 '어떤 실수 x에 대해 p이고 q'가 참(P∩Q≠∅)이 되는 부등식 -7/2<k<7/2를 푸는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "구간 중심을 $k$와 $-k$로 대칭 이동시켜 두 구간이 서로 멀어지는 구조에서 $P\\cap Q\\neq\\varnothing$ 정수 $k$를 찾도록 심화했다.",
    "primaryMethod": "전칭명제가 거짓이므로 그 부정인 $P\\cap Q\\neq\\varnothing$ 조건으로 바꾼다.",
    "decisiveStep": "닫힌구간 $[k-3, k+3]$과 열린구간 $(-k-4, -k+4)$가 만날 부등식 $-\\dfrac{7}{2}<k<\\dfrac{7}{2}$를 푼다.",
    "crossConceptKeys": [
      "CC_INTERVAL_OVERLAP"
    ],
    "conditionKeys": [
      "COND_FORALL_FALSE"
    ],
    "integrationPattern": "NEGATION_BOUND",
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
    "points": 4.9,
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
    "category": "산술평균과 기하평균을 이용한 최솟값",
    "tags": [
      "객관식",
      "명제",
      "절대부등식",
      "산술평균과 기하평균"
    ],
    "content": "$x>2$일 때, $\\dfrac{2x^2-4x+8}{x-2}$의 최솟값을 $a$, 최솟값을 가질 때의 $x$의 값을 $b$라 하면 $a+b$의 값은? [4.9점]",
    "choices": [
      "$16$",
      "$18$",
      "$20$",
      "$22$",
      "$24$"
    ],
    "answer": "①",
    "solution": "$x>2$이므로 $x-2>0$이다.\n주어진 식을 분모 $x-2$에 맞추어 변형하면\n$\\dfrac{2x^2-4x+8}{x-2}=\\dfrac{2x(x-2)+8}{x-2}=2x+\\dfrac{8}{x-2}=2(x-2)+\\dfrac{8}{x-2}+4$이다.\n산술평균과 기하평균의 관계에 의하여\n$2(x-2)+\\dfrac{8}{x-2}+4\\ge 2\\sqrt{2(x-2)\\cdot\\dfrac{8}{x-2}}+4=2\\sqrt{16}+4=12$이다.\n등호는 $2(x-2)=\\dfrac{8}{x-2}$, 즉 $(x-2)^2=4$일 때 성립하고 $x>2$이므로 $x=4$이다.\n따라서 $a=12$, $b=4$이므로 $a+b=12+4=16$이다. 정답은 ①이다.",
    "questionPlan": {
      "reason": "유리식 (2x^2-4x+8)/(x-2)를 나눗셈으로 분리해 산술·기하 평균으로 최솟값과 x값을 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "분자를 2x(x-2)+8로 쪼개 2(x-2)+8/(x-2)+4로 변형한 뒤 a=12, b=4를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이미 분리되어 있던 유리식에서 이차/일차 유리식 $\\dfrac{2x^2-4x+8}{x-2}$를 직접 분리 변형하도록 발전시켰다.",
    "primaryMethod": "분자 $2x^2-4x+8$을 $2x(x-2)+8$로 정리하여 $2(x-2)+\\dfrac{8}{x-2}+4$ 꼴로 만든다.",
    "decisiveStep": "산술·기하 평균으로 최솟값 $a=12$와 등호 조건 $b=4$를 구해 $a+b=16$을 얻는다.",
    "crossConceptKeys": [
      "CC_RATIONAL_SPLIT"
    ],
    "conditionKeys": [
      "COND_X_GT_2"
    ],
    "integrationPattern": "ALGEBRAIC_SPLIT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-099",
    "problemTypeKey": "PT_ABSOLUTE_INEQUALITY_PROOF",
    "templateKey": null
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.9,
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
    "category": "합성함수와 역함수의 그래프",
    "tags": [
      "객관식",
      "함수",
      "역함수",
      "합성함수",
      "그래프"
    ],
    "content": "오른쪽 그림은 직선 $y=x$와 $x\\ge 0$에서 정의된 두 함수 $y=f(x)$, $y=g(x)$의 그래프를 나타낸 것이다. 두 함수 $f, g$의 역함수가 존재할 때, $\\left(g\\circ (f^{-1}\\circ g)^{-1}\\circ g^{-1}\\right)(d)$의 값은? (단, 모든 점선은 $x$축 또는 $y$축에 평행하다.) [4.9점]<br><svg viewBox=\"0 0 215 205\" width=\"210\" height=\"200\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:8px auto;font-family:sans-serif;\"><line x1=\"25\" y1=\"175\" x2=\"195\" y2=\"175\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"35\" y1=\"185\" x2=\"35\" y2=\"18\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"197\" y=\"179\" font-size=\"11\" fill=\"#0f172a\">x</text><text x=\"31\" y=\"13\" font-size=\"11\" fill=\"#0f172a\">y</text><text x=\"23\" y=\"187\" font-size=\"10\" fill=\"#475569\">O</text><line x1=\"63\" y1=\"175\" x2=\"63\" y2=\"147\" stroke=\"#cbd5e1\" stroke-dasharray=\"3,3\" stroke-width=\"1\"/><line x1=\"35\" y1=\"147\" x2=\"63\" y2=\"147\" stroke=\"#cbd5e1\" stroke-dasharray=\"3,3\" stroke-width=\"1\"/><line x1=\"91\" y1=\"175\" x2=\"91\" y2=\"35\" stroke=\"#cbd5e1\" stroke-dasharray=\"3,3\" stroke-width=\"1\"/><line x1=\"35\" y1=\"119\" x2=\"91\" y2=\"119\" stroke=\"#cbd5e1\" stroke-dasharray=\"3,3\" stroke-width=\"1\"/><line x1=\"119\" y1=\"175\" x2=\"119\" y2=\"91\" stroke=\"#cbd5e1\" stroke-dasharray=\"3,3\" stroke-width=\"1\"/><line x1=\"35\" y1=\"91\" x2=\"119\" y2=\"91\" stroke=\"#cbd5e1\" stroke-dasharray=\"3,3\" stroke-width=\"1\"/><line x1=\"147\" y1=\"175\" x2=\"147\" y2=\"63\" stroke=\"#cbd5e1\" stroke-dasharray=\"3,3\" stroke-width=\"1\"/><line x1=\"35\" y1=\"63\" x2=\"147\" y2=\"63\" stroke=\"#cbd5e1\" stroke-dasharray=\"3,3\" stroke-width=\"1\"/><line x1=\"175\" y1=\"175\" x2=\"175\" y2=\"35\" stroke=\"#cbd5e1\" stroke-dasharray=\"3,3\" stroke-width=\"1\"/><line x1=\"35\" y1=\"35\" x2=\"175\" y2=\"35\" stroke=\"#cbd5e1\" stroke-dasharray=\"3,3\" stroke-width=\"1\"/><text x=\"60\" y=\"189\" font-size=\"10\" fill=\"#0f172a\">a</text><text x=\"88\" y=\"189\" font-size=\"10\" fill=\"#0f172a\">b</text><text x=\"116\" y=\"189\" font-size=\"10\" fill=\"#0f172a\">c</text><text x=\"144\" y=\"189\" font-size=\"10\" fill=\"#0f172a\">d</text><text x=\"172\" y=\"189\" font-size=\"10\" fill=\"#0f172a\">e</text><text x=\"23\" y=\"150\" font-size=\"10\" fill=\"#0f172a\">a</text><text x=\"23\" y=\"122\" font-size=\"10\" fill=\"#0f172a\">b</text><text x=\"23\" y=\"94\" font-size=\"10\" fill=\"#0f172a\">c</text><text x=\"23\" y=\"66\" font-size=\"10\" fill=\"#0f172a\">d</text><text x=\"23\" y=\"38\" font-size=\"10\" fill=\"#0f172a\">e</text><line x1=\"35\" y1=\"175\" x2=\"180\" y2=\"30\" stroke=\"#64748b\" stroke-dasharray=\"4,3\" stroke-width=\"1.3\"/><text x=\"180\" y=\"28\" font-size=\"10\" fill=\"#64748b\">y=x</text><polyline points=\"35,119 91,63 125,29\" fill=\"none\" stroke=\"#0f766e\" stroke-width=\"1.8\"/><text x=\"128\" y=\"27\" font-size=\"10\" font-weight=\"600\" fill=\"#0f766e\">y=g(x)</text><path d=\"M 35 147 Q 63 119 91 35\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"1.8\"/><text x=\"72\" y=\"28\" font-size=\"10\" font-weight=\"600\" fill=\"#1d4ed8\">y=f(x)</text><circle cx=\"91\" cy=\"63\" r=\"2.6\" fill=\"#0f766e\"/><circle cx=\"91\" cy=\"35\" r=\"2.6\" fill=\"#1d4ed8\"/></svg>",
    "choices": [
      "$a$",
      "$b$",
      "$c$",
      "$d$",
      "$e$"
    ],
    "answer": "⑤",
    "solution": "합성함수의 역함수 성질에 의하여 $(f^{-1}\\circ g)^{-1}=g^{-1}\\circ f$이다.\n따라서 주어진 식을 정리하면\n$\\left(g\\circ (f^{-1}\\circ g)^{-1}\\circ g^{-1}\\right)(d)=\\left(g\\circ g^{-1}\\circ f\\circ g^{-1}\\right)(d)=(f\\circ g^{-1})(d)=f(g^{-1}(d))$이다.\n주어진 그래프와 직선 $y=x$ 위의 점선으로부터 $g(b)=d$이므로 $g^{-1}(d)=b$이다.\n또 그래프에서 $f(b)=e$이므로 $f(g^{-1}(d))=f(b)=e$이다. 정답은 ⑤이다.",
    "questionPlan": {
      "reason": "SVG 그래프(y=f(x), y=g(x), y=x)와 합성·역함수 식 정리로 함숫값을 읽는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "(f^-1∘g)^-1=g^-1∘f를 대입해 f(g^-1(d))로 줄인 뒤 그래프에서 g(b)=d, f(b)=e를 읽어 e를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원본의 그래프 읽기 방식을 복원하되 합성식과 좌표 대응 $(b, d), (b, e)$를 새로 설계한 SVG 그래프를 구현했다.",
    "primaryMethod": "$(f^{-1}\\circ g)^{-1}=g^{-1}\\circ f$를 적용해 식을 $f(g^{-1}(d))$로 간단히 한다.",
    "decisiveStep": "그래프에서 $g(b)=d \\implies g^{-1}(d)=b$와 $f(b)=e$를 차례로 읽는다.",
    "crossConceptKeys": [
      "CC_INVERSE_PROPERTY"
    ],
    "conditionKeys": [
      "COND_GRAPH_READ"
    ],
    "integrationPattern": "SIMPLIFY_AND_READ",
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
    "points": 4.0,
    "questionType": "단답형",
    "layoutTag": "essay",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-02",
    "subUnitKey": "H15-SB-02-PROPOSITION_BASIC",
    "conceptClusterKey": "H15-SB-02-PROPOSITION_BASIC",
    "category": "명제의 역과 대우",
    "tags": [
      "단답형",
      "명제",
      "명제의 역과 대우",
      "반례"
    ],
    "content": "[단답형 1] 명제 '$a<-2$이면 $a^2>4$이다.'(단, $a$는 실수)의 역과 대우를 쓰고, 각각의 참·거짓을 판단하시오. [4점]",
    "choices": [],
    "answer": "역: $a^2>4$이면 $a<-2$이다. (거짓), 대우: $a^2\\le 4$이면 $a\\ge -2$이다. (참)",
    "solution": "• 역: '$a^2>4$이면 $a<-2$이다.'\n  $a=3$이면 $a^2=9>4$이지만 $a\\ge -2$이므로 반례가 존재하여 거짓이다.\n• 대우: '$a^2\\le 4$이면 $a\\ge -2$이다.'\n  $a^2\\le 4 \\iff -2\\le a\\le 2$이므로 $a\\ge -2$가 항상 성립하여 참이다.",
    "questionPlan": {
      "reason": "음수 경계 조건 'a<-2이면 a^2>4이다'의 역과 대우를 서술하고 참·거짓을 판별하는 단답형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "역의 반례 a=3을 들어 거짓임을, 대우는 -2≤a≤2이므로 참임을 설명하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "양수 제곱근 조건을 음수 경계 부등식($a<-2$)으로 바꾸어 역과 대우 작성 시 부등호 방향 전환을 점검하게 했다.",
    "primaryMethod": "가정과 결론을 바꾸어 역을, 각각을 부정하여 바꾸어 대우를 만든다.",
    "decisiveStep": "역에는 반례 $a=3$을 적용해 거짓임을, 대우는 $-2\\le a\\le 2$에서 참임을 확인한다.",
    "crossConceptKeys": [
      "CC_TRUTH_SET"
    ],
    "conditionKeys": [
      "COND_NEG_INEQ"
    ],
    "integrationPattern": "CONVERSE_CONTRA",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-095",
    "problemTypeKey": "PT_PROPOSITION_TRANSFORM",
    "templateKey": "TPL_CONVERSE_CONTRAPOSITIVE_CONSTRUCTION"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 5.0,
    "questionType": "단답형",
    "layoutTag": "essay",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-01",
    "subUnitKey": "H15-SB-01-SET_COUNT",
    "conceptClusterKey": "H15-SB-01-SET_COUNT",
    "category": "세 집합의 원소의 개수 활용",
    "tags": [
      "단답형",
      "집합",
      "원소의 개수",
      "실생활 활용"
    ],
    "content": "[단답형 2] 어느 학교 학생 $n$명을 대상으로 인터넷 강의 $A, B, C$의 다운로드 여부를 조사한 결과가 다음과 같다. [5점]<br>(가) 학생의 $44\\%$가 강의 $A$를, $36\\%$가 강의 $B$를, $30\\%$가 강의 $C$를 다운로드하였다.<br>(나) 강의 $A, B, C$ 중 정확히 두 개의 강의만을 다운로드한 학생 수는 $30$이다.<br>(다) 이 학교 학생의 $4\\%$가 세 강의 $A, B, C$ 모두를 다운로드하였다.<br>(라) 이 학교 학생의 $10\\%$는 강의 $A, B, C$ 중 어느 것도 다운로드하지 않았다.<br>$n$의 값을 구하시오.",
    "choices": [],
    "answer": "$250$",
    "solution": "전체 학생 집합 $U$에서 강의 $A, B, C$를 다운로드한 학생의 집합을 각각 $A, B, C$라 하자.\n(라)에서 어느 것도 다운로드하지 않은 학생이 $10\\%$이므로 $n(A\\cup B\\cup C)=0.90n$이다.\n(가), (다)에서 $n(A)=0.44n$, $n(B)=0.36n$, $n(C)=0.30n$, $n(A\\cap B\\cap C)=0.04n$이다.\n정확히 두 개의 강의만을 다운로드한 학생 수를 $x$라 하면\n$n(A\\cap B)+n(B\\cap C)+n(C\\cap A)=x+3n(A\\cap B\\cap C)=x+0.12n$이다.\n세 집합의 합집합 원소의 개수 공식에 대입하면\n$0.90n=(0.44n+0.36n+0.30n)-(x+0.12n)+0.04n=1.02n-x$\n따라서 $x=1.02n-0.90n=0.12n$이고, (나)에서 $x=30$이므로 $0.12n=30 \\implies n=250$이다.",
    "questionPlan": {
      "reason": "미신청자 10% 조건이 추가된 세 집합 비율 문제에서 전체 학생 수 n을 구하는 단답형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "n(A∪B∪C)=0.90n과 정확히 두 집합 교집합 식을 연립해 0.12n=30에서 n=250을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기존의 전원 참여($100\\%$) 조건에 미참여자 $10\\%$ 조건 (라)를 도입해 $n(A\\cup B\\cup C)=0.90n$을 계산하도록 발전시켰다.",
    "primaryMethod": "$n(A\\cup B\\cup C)=0.90n$과 $n(A\\cap B)+n(B\\cap C)+n(C\\cap A)=x+3n(A\\cap B\\cap C)$를 세운다.",
    "decisiveStep": "포함-배제 공식에서 $x=0.12n=30$을 얻어 $n=250$을 구한다.",
    "crossConceptKeys": [
      "CC_INCLUSION_EXCLUSION"
    ],
    "conditionKeys": [
      "COND_NEITHER_10PCT"
    ],
    "integrationPattern": "FORMULA_SOLVE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-087",
    "problemTypeKey": "PT_SET_CARDINALITY",
    "templateKey": "TPL_OPERATION_CARDINALITY_COMPOSITE"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 3.0,
    "questionType": "단답형",
    "layoutTag": "essay",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-01",
    "subUnitKey": "H15-SB-01-SET_BASIC",
    "conceptClusterKey": "H15-SB-01-SET_BASIC",
    "category": "집합의 판별",
    "tags": [
      "단답형",
      "집합",
      "집합의 뜻",
      "공집합"
    ],
    "content": "[단답형 3] 다음 〈보기〉 중 집합이 <b>아닌</b> 것만을 모두 골라 번호를 쓰시오. [3점]<br>① $10$보다 작은 자연수의 모임<br>② 우리 학교에서 노래를 잘하는 학생의 모임<br>③ $5$에 가까운 정수의 모임<br>④ 방정식 $x^2+3=0$의 실수인 해의 모임<br>⑤ $100$ 이하의 $7$의 양의 배수의 모임<br>⑥ 크기가 큰 수의 모임",
    "choices": [],
    "answer": "②, ③, ⑥",
    "solution": "• ① $1, 2, \\ldots, 9$로 대상이 분명하므로 집합이다.\n• ② '잘하는'의 기준이 명확하지 않으므로 집합이 아니다.\n• ③ '가까운'의 기준이 명확하지 않으므로 집합이 아니다.\n• ④ 실수인 해가 없으므로 공집합 $\\varnothing$이며, 집합이다.\n• ⑤ $7, 14, \\ldots, 98$로 대상이 분명하므로 집합이다.\n• ⑥ '큰'의 기준이 명확하지 않으므로 집합이 아니다.\n따라서 집합이 아닌 것은 ②, ③, ⑥이다.",
    "questionPlan": {
      "reason": "6개 모임 중 공집합 함정을 피해 집합이 아닌 것을 모두 고르는 단답형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "주관적 형용사 기준을 가진 ②, ③, ⑥을 집합이 아닌 것으로 판별하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "'집합인 것 고르기'에서 '집합이 아닌 것 고르기'로 발문을 반전하고 공집합 판별 선지(④)를 포함시켰다.",
    "primaryMethod": "각 모임에 속하는 대상을 객관적으로 판별할 수 있는지 확인한다.",
    "decisiveStep": "공집합(④)은 집합임을 짚고 기준이 모호한 ②, ③, ⑥을 선택한다.",
    "crossConceptKeys": [
      "CC_EMPTY_SET"
    ],
    "conditionKeys": [
      "COND_AMBIGUOUS_CRITERIA"
    ],
    "integrationPattern": "CLASSIFICATION",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-080",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.5,
    "questionType": "단답형",
    "layoutTag": "essay",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-FUNCTION_RELATION",
    "conceptClusterKey": "H15-SB-03-FUNCTION_RELATION",
    "category": "서로 같은 함수와 정의역",
    "tags": [
      "단답형",
      "함수",
      "서로 같은 함수",
      "정의역"
    ],
    "content": "[단답형 4] 집합 $X$를 정의역으로 하는 두 함수 $f(x)=x^2-3x$, $g(x)=x^3-3x^2-2x+6$에 대하여 $f=g$가 되도록 하는 집합 $X$ 중에서 $n(X)\\ge 2$인 집합 $X$를 모두 쓰시오. [4.5점]",
    "choices": [],
    "answer": "$\\{-1, 2\\}, \\{-1, 3\\}, \\{2, 3\\}, \\{-1, 2, 3\\}$",
    "solution": "$f=g$이려면 정의역 $X$의 모든 원소 $x$에 대하여 $f(x)=g(x)$이어야 한다.\n$x^3-3x^2-2x+6=x^2-3x \\implies x^3-4x^2+x+6=0$\n$P(x)=x^3-4x^2+x+6$이라 하면 $P(-1)=-1-4-1+6=0$이므로 인수정리와 조립제법에 의하여\n$(x+1)(x^2-5x+6)=0 \\implies (x+1)(x-2)(x-3)=0$\n따라서 $f(x)=g(x)$를 만족시키는 실수 $x$는 $-1, 2, 3$이다.\n그러므로 $X$는 $\\{-1, 2, 3\\}$의 공집합이 아닌 부분집합 중 원소가 $2$개 이상인 집합이어야 한다.\n따라서 구하는 집합 $X$는 $\\{-1, 2\\}, \\{-1, 3\\}, \\{2, 3\\}, \\{-1, 2, 3\\}$이다.",
    "questionPlan": {
      "reason": "f=g를 만족하는 원소 개수가 2개 이상(n(X)≥2)인 모든 정의역 집합 X를 구하는 단답형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "삼차방정식 x^3-4x^2+x+6=0의 해 {-1,2,3}에서 원소가 2개 이상인 부분집합 4개를 모두 나열하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "조건을 $n(X)=2$에서 $n(X)\\ge 2$로 확장하여 $3$원소 부분집합까지 누락 없이 나열하도록 발전시켰다.",
    "primaryMethod": "$g(x)-f(x)=0$인 삼차방정식 $x^3-4x^2+x+6=0$을 인수분해하여 해 $-1, 2, 3$을 구한다.",
    "decisiveStep": "$\\{-1, 2, 3\\}$의 부분집합 중 $n(X)\\ge 2$인 $4$개의 집합을 빠짐없이 쓴다.",
    "crossConceptKeys": [
      "CC_FACTOR_THEOREM"
    ],
    "conditionKeys": [
      "COND_N_GE_2"
    ],
    "integrationPattern": "POLYNOMIAL_TO_SUBSETS",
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
    "points": 3.5,
    "questionType": "단답형",
    "layoutTag": "essay",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-INVERSE_FUNCTION",
    "conceptClusterKey": "H15-SB-03-INVERSE_FUNCTION",
    "category": "함수와 역함수 그래프의 교점",
    "tags": [
      "단답형",
      "함수",
      "역함수",
      "이차함수"
    ],
    "content": "[단답형 5] 함수 $f(x)=x^2-4x+6\\ (x\\ge 2)$의 그래프와 그 역함수 $y=f^{-1}(x)$의 그래프의 두 교점 사이의 거리를 구하시오. [3.5점]",
    "choices": [],
    "answer": "$\\sqrt{2}$",
    "solution": "함수 $f(x)=(x-2)^2+2$는 $x\\ge 2$에서 증가하는 함수이므로 $y=f(x)$와 $y=f^{-1}(x)$의 그래프의 교점은 $y=f(x)$와 직선 $y=x$의 교점과 같다.\n$x^2-4x+6=x \\implies x^2-5x+6=0 \\implies (x-2)(x-3)=0$이므로 $x=2$ 또는 $x=3$이다.\n두 교점의 좌표는 $(2, 2)$와 $(3, 3)$이므로 두 교점 사이의 거리는\n$\\sqrt{(3-2)^2+(3-2)^2}=\\sqrt{1+1}=\\sqrt{2}$이다.",
    "questionPlan": {
      "reason": "이차함수와 역함수 그래프의 두 교점 (2,2), (3,3) 사이의 거리를 구하는 단답형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "증가함수이므로 y=x와의 교점 x=2, 3을 구하고 두 점 (2,2), (3,3) 사이의 거리 √2를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단일 교점 좌표 합에서 두 교점이 생기도록 상수항을 조정해 두 교점 사이의 거리를 구하도록 발전시켰다.",
    "primaryMethod": "$x\\ge 2$에서 증가함수이므로 $f(x)=x$를 풀어 두 교점 $(2, 2), (3, 3)$을 찾는다.",
    "decisiveStep": "두 점 사이의 거리 공식으로 $\\sqrt{2}$를 계산한다.",
    "crossConceptKeys": [
      "CC_DISTANCE_2PTS"
    ],
    "conditionKeys": [
      "COND_INCREASING_QUAD"
    ],
    "integrationPattern": "INTERSECT_AND_DIST",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-105",
    "problemTypeKey": "PT_INVERSE_GRAPH",
    "templateKey": "TPL_INVERSE_GRAPH_GEOMETRY"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 6.0,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-01",
    "subUnitKey": "H15-SB-01-SET_OPERATION",
    "conceptClusterKey": "H15-SB-01-SET_OPERATION",
    "category": "집합의 연산법칙 증명",
    "tags": [
      "서술형",
      "집합",
      "집합의 연산법칙",
      "드모르간의 법칙"
    ],
    "content": "[서술형 1] 전체집합 $U$의 두 부분집합 $A, B$에 대하여 다음은 집합의 연산법칙 및 성질을 이용하여 $\\{(A\\cup B^c)\\cap (A\\cup B)\\}\\cap (A\\cap B)^c=A-B$가 성립함을 보이는 과정이다. ①~⑥에 알맞은 연산법칙 또는 성질을 차례대로 쓰시오. [6점]<br>$(A\\cup B^c)\\cap (A\\cup B)$<br>$=A\\cup (B^c\\cap B)$ …… ①<br>$=A\\cup \\varnothing=A$ …… ②<br>이므로<br>$\\{(A\\cup B^c)\\cap (A\\cup B)\\}\\cap (A\\cap B)^c$<br>$=A\\cap (A\\cap B)^c$<br>$=A\\cap (A^c\\cup B^c)$ …… ③<br>$=(A\\cap A^c)\\cup (A\\cap B^c)$ …… ④<br>$=\\varnothing\\cup (A\\cap B^c)=A\\cap B^c$ …… ⑤<br>$=A-B$ …… ⑥",
    "choices": [],
    "answer": "① 분배법칙, ② 여집합의 성질, ③ 드모르간의 법칙, ④ 분배법칙, ⑤ 여집합의 성질, ⑥ 차집합의 정의",
    "solution": "① $(A\\cup B^c)\\cap (A\\cup B)=A\\cup (B^c\\cap B)$는 합집합에 대한 교집합의 분배법칙이다.\n② $B^c\\cap B=\\varnothing$은 여집합의 성질이다.\n③ $(A\\cap B)^c=A^c\\cup B^c$는 드모르간의 법칙이다.\n④ $A\\cap (A^c\\cup B^c)=(A\\cap A^c)\\cup (A\\cap B^c)$는 교집합에 대한 합집합의 분배법칙이다.\n⑤ $A\\cap A^c=\\varnothing$은 여집합의 성질이다.\n⑥ $A\\cap B^c=A-B$는 차집합의 정의이다.",
    "questionPlan": {
      "reason": "새로운 집합 항등식 {(A∪B^c)∩(A∪B)}∩(A∩B)^c=A-B 증명 빈칸 ①~⑥을 채우는 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "분배법칙, 여집합의 성질, 드모르간의 법칙, 차집합의 정의를 단계별로 확인하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "증명 대상 항등식을 $\\{(A\\cup B^c)\\cap(A\\cup B)\\}\\cap(A\\cap B)^c=A-B$로 전면 교체해 각 단계 법칙을 새로 판별하게 했다.",
    "primaryMethod": "괄호의 분배, 여집합과 자기 자신의 교집합, 여집합 기호 분배를 단계별로 읽는다.",
    "decisiveStep": "① 분배법칙, ② 여집합의 성질, ③ 드모르간의 법칙, ④ 분배법칙, ⑤ 여집합의 성질, ⑥ 차집합의 정의를 순서대로 적는다.",
    "crossConceptKeys": [
      "CC_DEMORGAN_LAW"
    ],
    "conditionKeys": [
      "COND_6_LAW_BLANKS"
    ],
    "integrationPattern": "STEP_IDENTIFY",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-090",
    "problemTypeKey": "PT_SET_OPERATION_LAW",
    "templateKey": "TPL_OPERATION_LAW_COMPOSITE"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 7.0,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-02",
    "subUnitKey": "H15-SB-02-PROPOSITION_BASIC",
    "conceptClusterKey": "H15-SB-02-PROPOSITION_BASIC",
    "category": "대우를 이용한 명제의 증명",
    "tags": [
      "서술형",
      "명제",
      "대우",
      "배수"
    ],
    "content": "[서술형 2] 자연수 $a, b$에 대하여 명제 '$a^2+b^2$이 $3$의 배수이면 $a, b$는 모두 $3$의 배수이다.'가 참임을 대우를 이용하여 증명하시오. [7점]",
    "choices": [],
    "answer": "대우가 참이므로 주어진 명제도 참이다.",
    "solution": "주어진 명제의 대우는\n'자연수 $a, b$에 대하여 $a, b$ 중 적어도 하나가 $3$의 배수가 아니면 $a^2+b^2$도 $3$의 배수가 아니다.'이다.\n임의의 자연수 $m$이 $3$의 배수가 아니면 $m=3k+1$ 또는 $m=3k+2$ ($k$는 $0$ 이상의 정수)로 나타낼 수 있고,\n$m^2=(3k+1)^2=3(3k^2+2k)+1$ 또는 $m^2=(3k+2)^2=3(3k^2+4k+1)+1$이므로 $m^2$을 $3$으로 나눈 나머지는 항상 $1$이다.\n한편 $3$의 배수의 제곱을 $3$으로 나눈 나머지는 $0$이다.\n(i) $a, b$ 중 하나만 $3$의 배수가 아닌 경우: $a^2+b^2$을 $3$으로 나눈 나머지는 $1+0=1$이므로 $3$의 배수가 아니다.\n(ii) $a, b$ 모두 $3$의 배수가 아닌 경우: $a^2+b^2$을 $3$으로 나눈 나머지는 $1+1=2$이므로 $3$의 배수가 아니다.\n따라서 (i), (ii)에 의하여 대우가 참이므로 주어진 명제도 참이다.",
    "questionPlan": {
      "reason": "두 자연수의 제곱합 a^2+b^2이 3의 배수일 조건을 대우와 나머지 분류로 증명하는 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "3으로 나눈 나머지가 0 또는 1뿐임을 이용해 두 경우 모두 a^2+b^2이 3의 배수가 아님을 보이는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단일 자연수 $n$에서 두 자연수 $a, b$의 제곱합 $a^2+b^2$ 조건으로 확장해 '적어도 하나' 부정과 경우 나누기를 요구했다.",
    "primaryMethod": "대우 명제 '$a, b$ 중 적어도 하나가 $3$의 배수가 아니면 $a^2+b^2$도 $3$의 배수가 아니다'를 세운다.",
    "decisiveStep": "$3$의 배수가 아닌 수의 제곱을 $3$으로 나눈 나머지가 $1$임을 이용해 두 경우 모두 $3$의 배수가 아님을 보인다.",
    "crossConceptKeys": [
      "CC_MODULAR_CASES"
    ],
    "conditionKeys": [
      "COND_AT_LEAST_ONE_NOT_3K"
    ],
    "integrationPattern": "CASE_PROOF",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-094",
    "problemTypeKey": "PT_CONTRAPOSITIVE_PROOF",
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
    "layoutTag": "essay",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-COMPOSITE_FUNCTION",
    "conceptClusterKey": "H15-SB-03-COMPOSITE_FUNCTION",
    "category": "합성함수의 그래프와 넓이",
    "tags": [
      "서술형",
      "함수",
      "합성함수",
      "그래프의 넓이"
    ],
    "content": "[서술형 3] 정의역이 $\\{x\\mid 0\\le x\\le 4\\}$인 두 함수 $y=f(x)$, $y=g(x)$의 그래프가 아래 그림과 같을 때, 합성함수 $y=(g\\circ f)(x)$의 그래프와 $x$축으로 둘러싸인 부분의 넓이를 구하시오. [7점]<br><svg viewBox=\"0 0 360 155\" width=\"350\" height=\"150\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:8px auto;font-family:sans-serif;\"><line x1=\"25\" y1=\"130\" x2=\"155\" y2=\"130\" stroke=\"#334155\" stroke-width=\"1.4\"/><line x1=\"35\" y1=\"140\" x2=\"35\" y2=\"18\" stroke=\"#334155\" stroke-width=\"1.4\"/><text x=\"157\" y=\"134\" font-size=\"10\" fill=\"#0f172a\">x</text><text x=\"31\" y=\"13\" font-size=\"10\" fill=\"#0f172a\">y</text><text x=\"23\" y=\"141\" font-size=\"10\" fill=\"#475569\">O</text><line x1=\"85\" y1=\"130\" x2=\"85\" y2=\"30\" stroke=\"#cbd5e1\" stroke-dasharray=\"3,3\" stroke-width=\"1\"/><line x1=\"35\" y1=\"30\" x2=\"85\" y2=\"30\" stroke=\"#cbd5e1\" stroke-dasharray=\"3,3\" stroke-width=\"1\"/><text x=\"82\" y=\"143\" font-size=\"10\" fill=\"#0f172a\">2</text><text x=\"132\" y=\"143\" font-size=\"10\" fill=\"#0f172a\">4</text><text x=\"23\" y=\"34\" font-size=\"10\" fill=\"#0f172a\">4</text><polyline points=\"35,130 85,30 135,130\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"1.8\"/><text x=\"95\" y=\"28\" font-size=\"10\" font-weight=\"600\" fill=\"#1d4ed8\">y=f(x)</text><line x1=\"200\" y1=\"130\" x2=\"335\" y2=\"130\" stroke=\"#334155\" stroke-width=\"1.4\"/><line x1=\"210\" y1=\"140\" x2=\"210\" y2=\"18\" stroke=\"#334155\" stroke-width=\"1.4\"/><text x=\"337\" y=\"134\" font-size=\"10\" fill=\"#0f172a\">x</text><text x=\"206\" y=\"13\" font-size=\"10\" fill=\"#0f172a\">y</text><text x=\"198\" y=\"141\" font-size=\"10\" fill=\"#475569\">O</text><line x1=\"260\" y1=\"130\" x2=\"260\" y2=\"80\" stroke=\"#cbd5e1\" stroke-dasharray=\"3,3\" stroke-width=\"1\"/><line x1=\"210\" y1=\"80\" x2=\"260\" y2=\"80\" stroke=\"#cbd5e1\" stroke-dasharray=\"3,3\" stroke-width=\"1\"/><line x1=\"310\" y1=\"130\" x2=\"310\" y2=\"80\" stroke=\"#cbd5e1\" stroke-dasharray=\"3,3\" stroke-width=\"1\"/><text x=\"257\" y=\"143\" font-size=\"10\" fill=\"#0f172a\">2</text><text x=\"307\" y=\"143\" font-size=\"10\" fill=\"#0f172a\">4</text><text x=\"198\" y=\"84\" font-size=\"10\" fill=\"#0f172a\">2</text><polyline points=\"210,130 260,80 310,80\" fill=\"none\" stroke=\"#0f766e\" stroke-width=\"1.8\"/><text x=\"275\" y=\"70\" font-size=\"10\" font-weight=\"600\" fill=\"#0f766e\">y=g(x)</text></svg>",
    "choices": [],
    "answer": "$6$",
    "solution": "주어진 그래프에서 두 함수 $f(x), g(x)$를 구간별로 식으로 나타내면 다음과 같다.\n$f(x)=\\begin{cases} 2x & (0\\le x\\le 2) \\\\ 8-2x & (2<x\\le 4) \\end{cases}$, $\\quad g(x)=\\begin{cases} x & (0\\le x\\le 2) \\\\ 2 & (2<x\\le 4) \\end{cases}$\n합성함수 $(g\\circ f)(x)=g(f(x))$를 $f(x)$의 함숫값 범위 $0\\le f(x)\\le 2$와 $2<f(x)\\le 4$로 나누어 구하면:\n• $0\\le x\\le 1$일 때: $0\\le f(x)=2x\\le 2$이므로 $(g\\circ f)(x)=2x$\n• $1<x\\le 3$일 때: $2<f(x)\\le 4$이므로 $(g\\circ f)(x)=2$\n• $3<x\\le 4$일 때: $0\\le f(x)=8-2x<2$이므로 $(g\\circ f)(x)=8-2x$\n따라서 $y=(g\\circ f)(x)$의 그래프와 $x$축으로 둘러싸인 도형은 네 점 $(0, 0), (1, 2), (3, 2), (4, 0)$을 꼭짓점으로 하는 사다리꼴이다.\n구하는 넓이는 $\\dfrac{1}{2}\\times (4+2)\\times 2=6$이다.",
    "questionPlan": {
      "reason": "두 SVG 그래프 y=f(x), y=g(x)로부터 합성함수 y=(g∘f)(x)의 식과 x축 사이 넓이를 구하는 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "그래프에서 구간별 식을 세워 3구간으로 합성한 뒤 사다리꼴 넓이 6을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "그래프에서 직접 식을 추출하는 방식을 복원하고, 대칭 삼각형 $f(x)$와 포화 함수 $g(x)$를 합성해 $3$구간 사다리꼴을 만들도록 심화했다.",
    "primaryMethod": "두 그래프에서 $f(x)$와 $g(x)$의 구간별 일차식을 구한 뒤 $f(x)=2$가 되는 경계 $x=1, 3$을 찾는다.",
    "decisiveStep": "세 구간 $[0,1], (1,3], (3,4]$에서 구한 사다리꼴의 넓이 $\\dfrac{1}{2}(4+2)\\times 2=6$을 계산한다.",
    "crossConceptKeys": [
      "CC_PIECEWISE_FUNC"
    ],
    "conditionKeys": [
      "COND_BOUNDED_X_AXIS"
    ],
    "integrationPattern": "GRAPH_TO_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-102",
    "problemTypeKey": "PT_COMPOSITION_EVALUATION",
    "templateKey": "TPL_COMPOSITION_VALUE_DIRECT"
  }
];
