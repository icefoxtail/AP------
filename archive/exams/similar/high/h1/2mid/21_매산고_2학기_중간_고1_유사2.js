window.examTitle = "21_매산고_2학기_중간_고1_유사2";
window.examDisplayTitle = "2021 매산고 2학기 중간고사 고1 수학 유사2";
window.examMeta = {
  "stem": "21_매산고_2학기_중간_고1_유사2",
  "sourceArchiveFile": "original/high/h1/2mid/21_매산고_2학기_중간_고1_기출.js",
  "examFolder": "2mid",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 20,
  "totalScore": 100.0,
  "ans_seq": [
    1,
    3,
    1,
    3,
    2,
    3,
    4,
    5,
    4,
    2,
    5,
    4,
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
    "points": 3.9,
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
    "category": "원소와 부분집합",
    "tags": [
      "객관식",
      "집합",
      "원소",
      "부분집합",
      "공집합"
    ],
    "content": "집합 $A=\\{\\varnothing, 1, \\{1, 2\\}\\}$에 대하여 〈보기〉에서 옳은 것만을 있는 대로 고른 것은? [3.9점]<br>〈보기〉<br>ㄱ. $\\varnothing\\in A$<br>ㄴ. $\\{1\\}\\subset A$<br>ㄷ. $\\{1, 2\\}\\subset A$<br>ㄹ. $\\{\\varnothing, \\{1, 2\\}\\}\\subset A$",
    "choices": [
      "ㄱ, ㄴ, ㄹ",
      "ㄴ, ㄹ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ, ㄹ",
      "ㄱ, ㄴ, ㄷ, ㄹ"
    ],
    "answer": "①",
    "solution": "집합 $A$의 원소는 $\\varnothing$, $1$, $\\{1, 2\\}$의 $3$개이다.\nㄱ. $\\varnothing$은 집합 $A$의 원소이므로 $\\varnothing\\in A$는 참이다.\nㄴ. $1\\in A$이므로 $\\{1\\}\\subset A$는 참이다.\nㄷ. $2\\notin A$이므로 $\\{1, 2\\}\\subset A$는 거짓이다. ($\\ \\{1, 2\\}\\in A$가 옳다.)\nㄹ. $\\varnothing\\in A$이고 $\\{1, 2\\}\\in A$이므로 $\\{\\varnothing, \\{1, 2\\}\\}\\subset A$는 참이다.\n따라서 옳은 것은 ㄱ, ㄴ, ㄹ이므로 정답은 ①이다.",
    "questionPlan": {
      "reason": "집합의 원소와 부분집합 포함 관계를 〈보기〉 조합형으로 판별하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "집합 A의 원소를 나열해 각 기호의 참·거짓을 판정하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단일 선지 고르기에서 중첩 원소가 포함된 〈보기〉 조합형으로 발전시켰다.",
    "primaryMethod": "집합 $A$의 원소 목록에서 $\\in$과 $\\subset$의 기준을 구분해 판별한다.",
    "decisiveStep": "ㄹ에서 $\\varnothing$과 $\\{1, 2\\}$가 모두 $A$의 원소임을 확인해 부분집합 여부를 결정한다.",
    "crossConceptKeys": [
      "CC_SET_CONTAINMENT"
    ],
    "conditionKeys": [
      "COND_SET_ELEMENT"
    ],
    "integrationPattern": "BOGI_CHECK",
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
    "subUnitKey": "H15-SB-01-SET_OPERATION",
    "conceptClusterKey": "H15-SB-01-SET_OPERATION",
    "category": "집합의 연산",
    "tags": [
      "객관식",
      "집합",
      "집합의 연산",
      "포함 관계"
    ],
    "content": "전체집합 $U$의 공집합이 아닌 서로 다른 두 부분집합 $A, B$에 대하여 $(A\\cap B^c)\\cup(B-A)=B-A$가 성립할 때, 다음 중 항상 옳은 것은? [3.9점]",
    "choices": [
      "$A-B=B-A$",
      "$A\\cup B=A$",
      "$A^c\\cup B=U$",
      "$A^c\\subset B^c$",
      "$B\\cap A^c=\\varnothing$"
    ],
    "answer": "③",
    "solution": "$(A\\cap B^c)\\cup(B-A)=(A-B)\\cup(B-A)=B-A$이므로 $A-B\\subset B-A$가 성립한다.\n두 집합 $A-B$와 $B-A$는 서로소이므로 $A-B=\\varnothing$, 즉 $A\\subset B$이다.\n또 $A\\ne B$이므로 $B-A\\ne\\varnothing$이다.\n① $A-B=\\varnothing$이지만 $B-A\\ne\\varnothing$이므로 거짓이다.\n② $A\\subset B$이므로 $A\\cup B=B\\ne A$이다.\n③ $A\\subset B$이면 $B^c\\subset A^c$이고 $A\\cap B^c=\\varnothing$이므로 $(A^c\\cup B)^c=A\\cap B^c=\\varnothing$, 즉 $A^c\\cup B=U$는 항상 참이다.\n④ $B^c\\subset A^c$가 참이고 $A\\ne B$이므로 $A^c\\subset B^c$는 거짓이다.\n⑤ $B\\cap A^c=B-A\\ne\\varnothing$이므로 거짓이다.\n따라서 항상 옳은 것은 ③이다.",
    "questionPlan": {
      "reason": "집합 연산 등식을 정리해 포함 관계를 유도하고 참인 명제를 고르는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "서로소인 두 차집합의 합집합 조건에서 A⊂B를 도출해 각 선지를 판별하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 차집합 조건을 서로소 차집합의 합집합 등식으로 변환하고 옳은 선지 찾기로 전환했다.",
    "primaryMethod": "연산식을 정리해 $A-B\\subset B-A$로부터 $A\\subset B$를 이끌어 낸다.",
    "decisiveStep": "$A\\subset B$일 때 $A^c\\cup B=U$가 항등적으로 성립함을 확인한다.",
    "crossConceptKeys": [
      "CC_SET_LAW"
    ],
    "conditionKeys": [
      "COND_DISTINCT_NONEMPTY"
    ],
    "integrationPattern": "ALGEBRAIC_REDUCTION",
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
    "points": 3.9,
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
    "category": "명제와 진리집합",
    "tags": [
      "객관식",
      "명제",
      "조건",
      "진리집합"
    ],
    "content": "전체집합 $U=\\{x\\mid x\\text{는 }15\\text{ 이하의 자연수}\\}$에서 두 조건<br>$p$: '$x$는 $18$의 약수이다.', $q$: '$x$는 $3$의 배수이다.'<br>의 진리집합을 각각 $P, Q$라 할 때, 조건 '$\\sim p$이고 $q$'의 진리집합의 원소의 개수는? [3.9점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "①",
    "solution": "전체집합 $U=\\{1, 2, 3, \\ldots, 15\\}$에서 두 조건 $p, q$의 진리집합은 각각\n$P=\\{1, 2, 3, 6, 9\\}$, $Q=\\{3, 6, 9, 12, 15\\}$이다.\n조건 '$\\sim p$이고 $q$'의 진리집합은 $P^c\\cap Q=Q-P$이므로\n$Q-P=\\{12, 15\\}$이다.\n따라서 구하는 원소의 개수는 $2$이므로 정답은 ①이다.",
    "questionPlan": {
      "reason": "전체집합에서 부정과 연언으로 결합된 조건의 진리집합 원소 개수를 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "진리집합 P, Q를 구해 차집합 Q-P의 원소 개수를 계산하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단일 조건의 진리집합 크기에서 부정과 연언이 결합된 차집합 $Q-P$ 구하기로 발전시켰다.",
    "primaryMethod": "두 조건의 진리집합 $P, Q$를 전체집합 $U$ 내에서 구한다.",
    "decisiveStep": "조건 '$\\sim p$이고 $q$'의 진리집합이 $Q-P$임을 이용해 원소 개수를 센다.",
    "crossConceptKeys": [
      "CC_TRUTH_SET_OP"
    ],
    "conditionKeys": [
      "COND_UNIVERSAL_BOUND"
    ],
    "integrationPattern": "SET_COUNTING",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-092",
    "problemTypeKey": "PT_TRUTH_SET_RELATION",
    "templateKey": "TPL_FINITE_TRUTHSET_ENUMERATION"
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
    "subUnitKey": "H15-SB-02-NECESSARY_SUFFICIENT",
    "conceptClusterKey": "H15-SB-02-NECESSARY_SUFFICIENT",
    "category": "충분조건과 필요조건",
    "tags": [
      "객관식",
      "명제",
      "삼단논법",
      "진리집합"
    ],
    "content": "전체집합 $U$에서 네 조건 $p, q, r, s$의 진리집합을 각각 $P, Q, R, S$라 하자. $p$는 $q$이기 위한 충분조건, $\\sim r$은 $\\sim q$이기 위한 충분조건, $s$는 $\\sim r$이기 위한 충분조건일 때, 다음 중 항상 옳다고 할 수 <u>없는</u> 것은? [4.0점]",
    "choices": [
      "$P\\subset R$",
      "$S\\subset Q^c$",
      "$P^c\\subset S$",
      "$P\\cap S=\\varnothing$",
      "$Q^c\\cup R=U$"
    ],
    "answer": "③",
    "solution": "주어진 조건을 포함 관계로 나타내면 다음과 같다.\n• $p$는 $q$이기 위한 충분조건 $\\Rightarrow P\\subset Q$\n• $\\sim r$은 $\\sim q$이기 위한 충분조건 $\\Rightarrow R^c\\subset Q^c \\iff Q\\subset R$\n• $s$는 $\\sim r$이기 위한 충분조건 $\\Rightarrow S\\subset R^c \\iff R\\subset S^c$\n따라서 $P\\subset Q\\subset R\\subset S^c$이고 $S\\subset R^c\\subset Q^c\\subset P^c$이다.\n① $P\\subset Q\\subset R$이므로 참이다.\n② $S\\subset R^c\\subset Q^c$이므로 참이다.\n③ $S\\subset P^c$가 참이므로 $P^c\\subset S$는 항상 옳다고 할 수 없다.\n④ $P\\subset S^c$이므로 $P\\cap S=\\varnothing$은 참이다.\n⑤ $Q\\subset R$이므로 $Q^c\\cup R=U$는 참이다.\n따라서 항상 옳지 않은 것은 ③이다.",
    "questionPlan": {
      "reason": "4개 조건의 충분·필요조건을 연쇄 포함 관계로 정리해 거짓인 보기를 찾는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "대우를 이용해 P⊂Q⊂R⊂S^c 사슬을 세우고 각 집합 포함 관계를 판별하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "3조건 삼단논법을 4조건 연쇄 및 여집합 교집합·합집합 포함 판별로 확장했다.",
    "primaryMethod": "각 충분조건을 대우 포함 관계로 변환해 단일 사슬 $P\\subset Q\\subset R\\subset S^c$을 구성한다.",
    "decisiveStep": "$S\\subset P^c$와 반대 방향인 $P^c\\subset S$를 반례로 가려낸다.",
    "crossConceptKeys": [
      "CC_CONTRAPOSITIVE"
    ],
    "conditionKeys": [
      "COND_CHAIN_IMPLICATION"
    ],
    "integrationPattern": "LOGIC_CHAIN",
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
    "points": 4.1,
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
    "category": "역함수",
    "tags": [
      "객관식",
      "함수",
      "역함수",
      "교점"
    ],
    "content": "일차함수 $f(x)=ax+b$의 역함수 $f^{-1}(x)$에 대하여 $f^{-1}(x)=\\dfrac{1}{3}x+2$일 때, 두 함수 $y=f(x)$와 $y=f^{-1}(x)$의 그래프의 교점의 좌표를 $(p, q)$라 하자. 이때 $p+q$의 값은? (단, $a, b$는 상수이다.) [4.1점]",
    "choices": [
      "$4$",
      "$6$",
      "$8$",
      "$10$",
      "$12$"
    ],
    "answer": "②",
    "solution": "$f^{-1}(x)=\\dfrac{1}{3}x+2$에서 $y=\\dfrac{1}{3}x+2$라 놓고 $x$에 대하여 풀면\n$x=3y-6$이므로 $x$와 $y$를 서로 바꾸면 $f(x)=3x-6$이다.\n증가하는 일차함수 $y=f(x)$와 그 역함수 $y=f^{-1}(x)$의 그래프의 교점은 직선 $y=x$ 위에 있으므로\n$3x-6=x$에서 $2x=6$, 즉 $x=3$이다.\n따라서 교점의 좌표는 $(3, 3)$이므로 $p+q=3+3=6$이다. 정답은 ②이다.",
    "questionPlan": {
      "reason": "주어진 역함수로부터 본함수를 구하고 두 그래프의 교점 좌표를 계산하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "f(x)=3x-6을 역산한 뒤 직선 y=x와의 교점 (3, 3)을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 역함수 식 구하기에서 본함수와 역함수의 교점 합 구하기로 발전시켰다.",
    "primaryMethod": "$y=f^{-1}(x)$에서 $x$와 $y$를 바꾸어 $f(x)$를 구한 뒤 직선 $y=x$와 연립한다.",
    "decisiveStep": "$3x-6=x$로부터 교점 $(3, 3)$을 구해 $p+q=6$을 얻는다.",
    "crossConceptKeys": [
      "CC_LINE_SYMMETRY"
    ],
    "conditionKeys": [
      "COND_LINEAR_INV"
    ],
    "integrationPattern": "INVERSE_SOLVE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-104",
    "problemTypeKey": "PT_INVERSE_VALUE",
    "templateKey": "TPL_INVERSE_FUNCTION_FORM"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 4.3,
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
    "category": "명제의 참과 거짓",
    "tags": [
      "객관식",
      "명제",
      "모든과 어떤",
      "절대부등식"
    ],
    "content": "〈보기〉의 명제 중 참인 것의 개수는? [4.3점]<br>〈보기〉<br>ㄱ. 두 실수 $x, y$에 대하여 $x+y>2$이면 $x>1$ 또는 $y>1$이다.<br>ㄴ. 실수 $x$에 대하여 $|x-1|<2$는 $x^2-2x-3<0$이기 위한 필요충분조건이다.<br>ㄷ. 평행사변형은 직사각형이다.<br>ㄹ. 모든 실수 $x$에 대하여 $x^2-4x+5>0$이다.<br>ㅁ. 어떤 실수 $x$에 대하여 $x^2+2x+2\\le 0$이다.",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "③",
    "solution": "ㄱ. 대우는 '$x\\le 1$이고 $y\\le 1$이면 $x+y\\le 2$이다.'이며 이는 참이므로 원래 명제도 참이다.\nㄴ. $|x-1|<2 \\iff -1<x<3$이고 $x^2-2x-3=(x-3)(x+1)<0 \\iff -1<x<3$이므로 두 조건의 진리집합이 같아 필요충분조건이다. (참)\nㄷ. 네 내각이 직각이 아닌 평행사변형은 직사각형이 아니므로 거짓이다.\nㄹ. $x^2-4x+5=(x-2)^2+1\\ge 1>0$이므로 모든 실수 $x$에 대하여 성립한다. (참)\nㅁ. $x^2+2x+2=(x+1)^2+1\\ge 1>0$이므로 $x^2+2x+2\\le 0$을 만족시키는 실수 $x$는 존재하지 않는다. (거짓)\n따라서 참인 명제는 ㄱ, ㄴ, ㄹ의 $3$개이므로 정답은 ③이다.",
    "questionPlan": {
      "reason": "대우, 필요충분조건, 도형, 모든/어떤 명제의 참·거짓을 종합 판별하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "각 보기의 대우와 완전제곱식 변형을 이용해 참인 명제 3개를 가려내는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기존 명제 목록을 대우·필요충분조건·모든과 어떤 명제 조합으로 전면 교체했다.",
    "primaryMethod": "ㄱ은 대우, ㄴ은 진리집합 비교, ㄹ·ㅁ은 완전제곱식 변형으로 참·거짓을 판정한다.",
    "decisiveStep": "ㄱ, ㄴ, ㄹ이 참이고 ㄷ, ㅁ이 거짓임을 확인해 개수 $3$을 얻는다.",
    "crossConceptKeys": [
      "CC_ALL_SOME",
      "CC_ABS_INEQ"
    ],
    "conditionKeys": [
      "COND_REAL_NUMBERS"
    ],
    "integrationPattern": "BOGI_CHECK",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-093",
    "problemTypeKey": "PT_PROPOSITION_JUDGMENT",
    "templateKey": "TPL_PROPOSITION_TRUTH_JUDGMENT"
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
    "standardUnitKey": "H15-SB-02",
    "subUnitKey": "H15-SB-02-NECESSARY_SUFFICIENT",
    "conceptClusterKey": "H15-SB-02-NECESSARY_SUFFICIENT",
    "category": "필요조건과 충분조건",
    "tags": [
      "객관식",
      "명제",
      "필요조건",
      "충분조건"
    ],
    "content": "다음 중 $p$가 $q$이기 위한 <b>필요조건이지만 충분조건이 아닌 것</b>은? (단, $x, y$는 실수이다.) [4.3점]",
    "choices": [
      "$p: x>5$, $q: x>2$",
      "$p: x=3$, $q: x^2=9$",
      "$p: |x|+|y|=0$, $q: x^2+y^2=0$",
      "$p: xy=0$, $q: |x|+|y|=0$",
      "$p: x>0\\text{ 이고 }y>0$, $q: x+y>0\\text{ 이고 }xy>0$"
    ],
    "answer": "④",
    "solution": "각 선지에서 두 조건 $p, q$ 사이의 포함 관계를 판별하면 다음과 같다.\n① $x>5 \\Rightarrow x>2$이지만 $x=3$일 때 $q$는 참, $p$는 거짓이므로 충분조건이지만 필요조건이 아니다.\n② $x=3 \\Rightarrow x^2=9$이지만 $x=-3$이 반례이므로 충분조건이지만 필요조건이 아니다.\n③ $|x|+|y|=0 \\iff x=0\\text{ 이고 }y=0 \\iff x^2+y^2=0$이므로 필요충분조건이다.\n④ $|x|+|y|=0 \\Rightarrow x=y=0 \\Rightarrow xy=0$이므로 $q \\Rightarrow p$가 성립한다. 반면 $x=0, y=1$일 때 $xy=0$이지만 $|x|+|y|=1\\ne 0$이므로 $p \\not\\Rightarrow q$이다. 따라서 $p$는 $q$이기 위한 필요조건이지만 충분조건이 아니다.\n⑤ $x+y>0$이고 $xy>0$이면 $x, y$는 모두 양수이므로 필요충분조건이다.\n따라서 정답은 ④이다.",
    "questionPlan": {
      "reason": "필요조건이지만 충분조건이 아닌 조건 쌍을 판별하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "각 선지의 역방향 함의와 반례를 확인해 q⇒p, p⇏q인 ④를 찾는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "충분조건이 아닌 것 찾기에서 필요조건이지만 충분조건이 아닌 것 찾기로 발문 방향을 전환했다.",
    "primaryMethod": "$q \\Rightarrow p$가 성립하고 $p \\Rightarrow q$의 반례가 존재하는 선지를 찾는다.",
    "decisiveStep": "$xy=0$일 때 $x=0, y=1$이 $|x|+|y|=0$의 반례임을 확인한다.",
    "crossConceptKeys": [
      "CC_COUNTEREXAMPLE"
    ],
    "conditionKeys": [
      "COND_REAL_NUMBERS"
    ],
    "integrationPattern": "OPTION_SCREENING",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-096",
    "problemTypeKey": "PT_NEC_SUFF_RELATION",
    "templateKey": "TPL_NEC_SUFF_DIRECT_JUDGMENT"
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
    "standardUnitKey": "H15-SB-01",
    "subUnitKey": "H15-SB-01-SET_COUNT",
    "conceptClusterKey": "H15-SB-01-SET_COUNT",
    "category": "집합의 원소의 개수",
    "tags": [
      "객관식",
      "집합",
      "원소의 개수",
      "최댓값과 최솟값"
    ],
    "content": "어느 반 학생 $40$명을 대상으로 진로 체험 신청을 조사한 결과, 체험 A를 신청한 학생은 $28$명, 체험 B를 신청한 학생은 $22$명이었다. 두 체험 A, B 중 <b>하나만</b> 신청한 학생 수의 최댓값을 $M$, 최솟값을 $m$이라 할 때, $M+m$의 값은? [4.3점]",
    "choices": [
      "$24$",
      "$28$",
      "$30$",
      "$32$",
      "$36$"
    ],
    "answer": "⑤",
    "solution": "전체 학생의 집합을 $U$, 체험 A, B를 신청한 학생의 집합을 각각 $A, B$라 하면\n$n(U)=40$, $n(A)=28$, $n(B)=22$이다.\n합집합의 원소의 개수는 $\\max(n(A), n(B))\\le n(A\\cup B)\\le n(U)$이므로 $28\\le n(A\\cup B)\\le 40$이다.\n또 $n(A\\cap B)=n(A)+n(B)-n(A\\cup B)=50-n(A\\cup B)$이다.\n두 체험 중 하나만 신청한 학생 수는\n$n(A-B)+n(B-A)=n(A\\cup B)-n(A\\cap B)=2n(A\\cup B)-50$이다.\n• $n(A\\cup B)=40$일 때 최댓값 $M=2\\times 40-50=30$\n• $n(A\\cup B)=28$일 때 최솟값 $m=2\\times 28-50=6$\n따라서 $M+m=30+6=36$이므로 정답은 ⑤이다.",
    "questionPlan": {
      "reason": "두 체험 중 하나만 신청한 학생 수(대칭차집합 크기)의 최댓값과 최솟값의 합을 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "대칭차집합의 원소 개수를 2n(A∪B)-50으로 표현해 n(A∪B)의 양 끝값에서 M, m을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단일 차집합 $n(A-B)$의 극값에서 대칭차집합 $n(A-B)+n(B-A)$의 극값으로 구조를 발전시켰다.",
    "primaryMethod": "$n(A-B)+n(B-A)=2n(A\\cup B)-(n(A)+n(B))$로 정리한다.",
    "decisiveStep": "$28\\le n(A\\cup B)\\le 40$의 양 끝값에서 $M=30, m=6$을 계산한다.",
    "crossConceptKeys": [
      "CC_SYM_DIFF"
    ],
    "conditionKeys": [
      "COND_SURVEY_TOTAL"
    ],
    "integrationPattern": "FORMULA_OPTIMIZATION",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-087",
    "problemTypeKey": "PT_SET_CARDINALITY",
    "templateKey": "TPL_OPERATION_CARDINALITY_COMPOSITE"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.4,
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
    "category": "명제의 증명",
    "tags": [
      "객관식",
      "명제",
      "대우",
      "증명"
    ],
    "content": "다음은 명제 '자연수 $n$에 대하여 $n^2$이 $3$의 배수이면 $n$도 $3$의 배수이다.'를 대우를 이용하여 증명하는 과정이다.<br><br>[증명]<br>주어진 명제의 대우는 '$n$이 $3$의 배수가 아니면 $n^2$도 $3$의 배수가 아니다.'이다.<br>$n$이 $3$의 배수가 아니므로 자연수 $k$에 대하여 $n=3k-2$ 또는 $n=3k-1$로 놓을 수 있다.<br>(i) $n=3k-2$일 때, $n^2=(3k-2)^2=3(3k^2-4k+1)+\\boxed{\\text{ (가) }}$<br>(ii) $n=3k-1$일 때, $n^2=(3k-1)^2=3\\left(\\boxed{\\text{ (나) }}\\right)+1$<br>따라서 어느 경우나 $n^2$은 $3$으로 나눈 나머지가 $1$이므로 $3$의 배수가 아니다.<br><br>(가)에 알맞은 수를 $a$, (나)에 알맞은 $k$에 대한 식을 $f(k)$라 할 때, $a+f(2)$의 값은? [4.4점]",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "④",
    "solution": "(i) $n=3k-2$일 때,\n$n^2=(3k-2)^2=9k^2-12k+4=3(3k^2-4k+1)+1$이므로 (가)에 알맞은 수 $a=1$이다.\n(ii) $n=3k-1$일 때,\n$n^2=(3k-1)^2=9k^2-6k+1=3(3k^2-2k)+1$이므로 (나)에 알맞은 식은 $f(k)=3k^2-2k$이다.\n따라서 $f(2)=3\\times 2^2-2\\times 2=12-4=8$이므로 $a+f(2)=1+8=9$이다. 정답은 ④이다.",
    "questionPlan": {
      "reason": "3의 배수 명제를 대우로 증명하는 과정의 빈칸 (가), (나)를 추론하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "두 경우의 제곱식을 3으로 묶어 나머지 a=1과 몫 f(k)=3k^2-2k를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "홀수 제곱 단순 등식을 대우를 이용한 3의 배수 판별 증명 빈칸 추론으로 재구성했다.",
    "primaryMethod": "$n=3k-2$와 $n=3k-1$의 제곱을 $3(\\text{몫})+\\text{나머지}$ 꼴로 전개한다.",
    "decisiveStep": "$a=1$과 $f(k)=3k^2-2k$를 얻어 $a+f(2)=9$를 계산한다.",
    "crossConceptKeys": [
      "CC_MODULAR_ARITH"
    ],
    "conditionKeys": [
      "COND_NATURAL_K"
    ],
    "integrationPattern": "PROOF_COMPLETION",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-094",
    "problemTypeKey": "PT_CONTRAPOSITIVE_PROOF",
    "templateKey": null
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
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
    "category": "일대일함수",
    "tags": [
      "객관식",
      "함수",
      "일대일함수",
      "구간별 함수"
    ],
    "content": "실수 전체의 집합에서 정의된 함수<br>$f(x)=\\begin{cases}x^2-4x+a+10 & (x\\ge 2) \\\\ (a-1)x+2 & (x<2)\\end{cases}$<br>가 일대일함수가 되도록 하는 모든 정수 $a$의 값의 합은? [4.5점]",
    "choices": [
      "$18$",
      "$20$",
      "$21$",
      "$24$",
      "$27$"
    ],
    "answer": "②",
    "solution": "$x\\ge 2$에서 $f(x)=(x-2)^2+a+6$이므로 $x\\ge 2$일 때 $f(x)$는 증가하는 함수이고 최솟값은 $f(2)=a+6$, 치역은 $\\{y\\mid y\\ge a+6\\}$이다.\n함수 $f(x)$가 실수 전체의 집합에서 일대일함수가 되려면 다음 두 조건을 모두 만족시켜야 한다.\n(i) $x<2$에서 직선 $y=(a-1)x+2$도 증가해야 하므로 기울기 $a-1>0$, 즉 $a>1$이다.\n(ii) $x<2$에서의 함숫값이 $f(2)$와 겹치지 않아야 하므로 $x=2$에서의 일차식의 값 $2(a-1)+2=2a$가 $f(2)=a+6$ 이하이어야 한다.\n즉, $2a\\le a+6$에서 $a\\le 6$이다.\n(i), (ii)에 의해 $1<a\\le 6$이므로 정수 $a$는 $2, 3, 4, 5, 6$이다.\n따라서 모든 정수 $a$의 값의 합은 $2+3+4+5+6=20$이므로 정답은 ②이다.",
    "questionPlan": {
      "reason": "구간별로 정의된 이차함수와 일차함수가 실수 전체에서 일대일함수가 되는 조건을 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "단조 증가 조건 a-1>0과 경계값 조건 2a≤a+6을 연립해 정수 a의 합을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "유한집합 위 일대일함수 개수 세기에서 실수 전체 연속형 구간별 일대일함수 조건으로 격상시켰다.",
    "primaryMethod": "$x\\ge 2$의 증가성과 최솟값 $f(2)=a+6$을 구한 뒤, $x<2$ 직선의 기울기 부호와 경계 부등식을 세운다.",
    "decisiveStep": "$a>1$과 $2a\\le a+6$을 연립해 $a\\in\\{2,3,4,5,6\\}$을 얻는다.",
    "crossConceptKeys": [
      "CC_MONOTONICITY"
    ],
    "conditionKeys": [
      "COND_REAL_DOMAIN"
    ],
    "integrationPattern": "CASE_BOUNDARY",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-106",
    "problemTypeKey": "PT_ONE_TO_ONE_BIJECTION",
    "templateKey": "TPL_BIJECTION_JUDGMENT_CONDITION"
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
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-COMPOSITE_FUNCTION",
    "conceptClusterKey": "H15-SB-03-COMPOSITE_FUNCTION",
    "category": "합성함수와 역함수",
    "tags": [
      "객관식",
      "함수",
      "합성함수",
      "역함수"
    ],
    "content": "집합 $X=\\{1, 2, 3\\}$에 대하여 $X$에서 $X$로의 세 함수 $f, g, h$가 다음 조건을 만족시킨다.<br>(가) $f, g, h$는 모두 일대일대응이다.<br>(나) $f(1)=2$, $(g\\circ f^{-1})(2)=3$<br>(다) $g(2)=1$이고, 모든 $x\\in X$에 대하여 $(f\\circ f)(x)=x$이다.<br>모든 $x\\in X$에 대하여 $(f\\circ g\\circ h)(x)=x$가 성립할 때, $h(1)+2h(3)$의 값은? [4.6점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "⑤",
    "solution": "조건 (다)의 $(f\\circ f)(x)=x$와 (나)의 $f(1)=2$에서 $f(2)=f(f(1))=1$이다.\n$f$는 일대일대응이므로 $f(3)=3$이다. 따라서 $f^{-1}=f$이고 $f^{-1}(1)=2, f^{-1}(2)=1, f^{-1}(3)=3$이다.\n조건 (나)에서 $(g\\circ f^{-1})(2)=g(1)=3$이고, 조건 (다)에서 $g(2)=1$이며 $g$는 일대일대응이므로 $g(3)=2$이다.\n따라서 $g^{-1}(1)=2$, $g^{-1}(2)=3$, $g^{-1}(3)=1$이다.\n$(f\\circ g\\circ h)(x)=x$의 양변 왼쪽에 $(f\\circ g)^{-1}=g^{-1}\\circ f^{-1}$을 합성하면 $h=g^{-1}\\circ f^{-1}$이다.\n• $h(1)=g^{-1}(f^{-1}(1))=g^{-1}(2)=3$\n• $h(3)=g^{-1}(f^{-1}(3))=g^{-1}(3)=1$\n그러므로 $h(1)+2h(3)=3+2\\times 1=5$이고 정답은 ⑤이다.",
    "questionPlan": {
      "reason": "대합 조건 f∘f=I와 3중 합성 방정식 f∘g∘h=I에서 함수 h의 값을 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "f∘f=I로 f를 완결하고 g를 결정한 뒤 h=g^{-1}∘f^{-1}로 함숫값을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$f\\ne g$ 조건 대신 대합 조건 $f\\circ f=I$와 3중 합성항등식 $(f\\circ g\\circ h)(x)=x$로 재설계했다.",
    "primaryMethod": "$f\\circ f=I$로부터 $f$의 대응을 완전히 확정하고 $g$를 정한다.",
    "decisiveStep": "$h=g^{-1}\\circ f^{-1}$임을 이용해 $h(1)=3, h(3)=1$을 계산한다.",
    "crossConceptKeys": [
      "CC_BIJECTION"
    ],
    "conditionKeys": [
      "COND_INVOLUTION"
    ],
    "integrationPattern": "FUNCTION_TABLE",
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
    "category": "그래프와 합성·역함수",
    "tags": [
      "객관식",
      "함수",
      "역함수",
      "그래프"
    ],
    "content": "그림과 같이 함수 $y=f(x)$의 그래프와 직선 $y=x$가 주어져 있다. $g$가 $f$의 역함수일 때, $(f\\circ f)(b)+(g\\circ g)(d)$의 값은?<br><svg viewBox=\"0 0 260 250\" width=\"250\" height=\"240\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:8px auto;font-family:sans-serif;\"><defs><marker id=\"ax12\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#334155\"/></marker></defs><line x1=\"20\" y1=\"220\" x2=\"245\" y2=\"220\" stroke=\"#334155\" stroke-width=\"1.2\" marker-end=\"url(#ax12)\"/><line x1=\"35\" y1=\"235\" x2=\"35\" y2=\"15\" stroke=\"#334155\" stroke-width=\"1.2\" marker-end=\"url(#ax12)\"/><line x1=\"35\" y1=\"220\" x2=\"230\" y2=\"25\" stroke=\"#64748b\" stroke-width=\"1.3\"/><path d=\"M 55 170 Q 115 110 195 45\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2\"/><line x1=\"65\" y1=\"155\" x2=\"65\" y2=\"220\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"35\" y1=\"155\" x2=\"100\" y2=\"155\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"100\" y1=\"120\" x2=\"100\" y2=\"220\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"35\" y1=\"120\" x2=\"135\" y2=\"120\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"135\" y1=\"85\" x2=\"135\" y2=\"220\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"35\" y1=\"85\" x2=\"170\" y2=\"85\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"170\" y1=\"50\" x2=\"170\" y2=\"220\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"35\" y1=\"50\" x2=\"205\" y2=\"50\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"205\" y1=\"50\" x2=\"205\" y2=\"220\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><circle cx=\"65\" cy=\"155\" r=\"2.8\" fill=\"#1d4ed8\"/><circle cx=\"100\" cy=\"120\" r=\"2.8\" fill=\"#1d4ed8\"/><circle cx=\"135\" cy=\"85\" r=\"2.8\" fill=\"#1d4ed8\"/><circle cx=\"170\" cy=\"50\" r=\"2.8\" fill=\"#1d4ed8\"/><text x=\"23\" y=\"232\" font-size=\"11\" fill=\"#0f172a\">O</text><text x=\"62\" y=\"233\" font-size=\"11\" fill=\"#0f172a\">a</text><text x=\"97\" y=\"233\" font-size=\"11\" fill=\"#0f172a\">b</text><text x=\"132\" y=\"233\" font-size=\"11\" fill=\"#0f172a\">c</text><text x=\"167\" y=\"233\" font-size=\"11\" fill=\"#0f172a\">d</text><text x=\"202\" y=\"233\" font-size=\"11\" fill=\"#0f172a\">e</text><text x=\"22\" y=\"159\" font-size=\"11\" fill=\"#0f172a\">b</text><text x=\"22\" y=\"124\" font-size=\"11\" fill=\"#0f172a\">c</text><text x=\"22\" y=\"89\" font-size=\"11\" fill=\"#0f172a\">d</text><text x=\"22\" y=\"54\" font-size=\"11\" fill=\"#0f172a\">e</text><text x=\"238\" y=\"233\" font-size=\"11\" fill=\"#0f172a\">x</text><text x=\"23\" y=\"18\" font-size=\"11\" fill=\"#0f172a\">y</text><text x=\"215\" y=\"24\" font-size=\"11\" fill=\"#475569\">y=x</text><text x=\"195\" y=\"42\" font-size=\"11\" font-weight=\"600\" fill=\"#1d4ed8\">y=f(x)</text></svg>[4.6점]",
    "choices": [
      "$a+b$",
      "$a+c$",
      "$b+c$",
      "$b+d$",
      "$c+d$"
    ],
    "answer": "④",
    "solution": "주어진 그래프와 직선 $y=x$를 이용하면\n$f(a)=b$, $f(b)=c$, $f(c)=d$, $f(d)=e$이다.\n$g=f^{-1}$이므로 $g(b)=a$, $g(c)=b$, $g(d)=c$, $g(e)=d$이다.\n• $(f\\circ f)(b)=f(f(b))=f(c)=d$\n• $(g\\circ g)(d)=g(g(d))=g(c)=b$\n따라서 $(f\\circ f)(b)+(g\\circ g)(d)=d+b=b+d$이므로 정답은 ④이다.",
    "questionPlan": {
      "reason": "함수 y=f(x)와 직선 y=x의 그래프에서 2회 합성 및 역함수 2회 합성의 값을 읽는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "그래프의 격자 대응에서 f(a)=b, f(b)=c, f(c)=d, f(d)=e를 읽어 대입하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선 $y=x$ 위쪽 증가 곡선 $f(a)=b, \\ldots, f(d)=e$ 그래프를 새로 제작하고 2회 합성식으로 재구성했다.",
    "primaryMethod": "직선 $y=x$를 축으로 눈금 $a, b, c, d, e$의 $f$와 $g=f^{-1}$ 대응표를 읽는다.",
    "decisiveStep": "$(f\\circ f)(b)=d$와 $(g\\circ g)(d)=b$를 더해 $b+d$를 얻는다.",
    "crossConceptKeys": [
      "CC_GRAPH_READING"
    ],
    "conditionKeys": [
      "COND_INVERSE_PAIR"
    ],
    "integrationPattern": "GRAPH_TRACE",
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
    "category": "합성함수의 치역",
    "tags": [
      "객관식",
      "함수",
      "합성함수",
      "치역"
    ],
    "content": "두 함수 $f(x)=x^2-4x+5$, $g(x)=2x+1$에 대하여 정의역을 $X=\\{x\\mid 2-a\\le x\\le a+3\\}$으로 하는 합성함수 $g\\circ f$의 치역을 $A$라 하자. 집합 $A$의 원소 중 자연수가 $99$개 이상이 되도록 하는 자연수 $a$의 최솟값은? [4.6점]",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "②",
    "solution": "$f(x)=(x-2)^2+1$이고 자연수 $a$에 대하여 $2-a<2<a+3$이므로 꼭짓점의 $x$좌표 $2$는 정의역 $X$에 속한다.\n구간 $X=[2-a, a+3]$의 양 끝값에서 $2$까지의 거리는 $|(2-a)-2|=a$, $|(a+3)-2|=a+1$이므로\n$f(x)$의 최솟값은 $f(2)=1$, 최댓값은 $f(a+3)=(a+1)^2+1$이다.\n따라서 $f$의 치역은 $[1, (a+1)^2+1]$이다.\n$g(t)=2t+1$은 증가함수이므로 합성함수 $g\\circ f$의 치역은\n$A=\\{y\\mid 3\\le y\\le 2(a+1)^2+3\\}$이다.\n집합 $A$에 속하는 자연수의 개수는 $2(a+1)^2+3-3+1=2(a+1)^2+1$이다.\n$2(a+1)^2+1\\ge 99$에서 $(a+1)^2\\ge 49$, $a$는 자연수이므로 $a+1\\ge 7$, 즉 $a\\ge 6$이다.\n따라서 구하는 자연수 $a$의 최솟값은 $6$이므로 정답은 ②이다.",
    "questionPlan": {
      "reason": "이차함수와 일차함수의 합성함수 치역에 속하는 자연수 개수 조건에서 매개변수 최솟값을 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "정의역 안의 꼭짓점 x=2와 먼 끝점 x=a+3으로 f의 치역을 구해 g의 치역으로 옮기는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차·이차 합성 순서를 이차함수 $f$와 일차함수 $g$의 합성 $g\\circ f$로 반전해 치역 범위를 새로 설계했다.",
    "primaryMethod": "$f(x)=(x-2)^2+1$의 치역을 정의역 $[2-a, a+3]$에서 구한 뒤 증가함수 $g$에 대입한다.",
    "decisiveStep": "치역 $A=[3, 2(a+1)^2+3]$의 자연수 개수 $2(a+1)^2+1\\ge 99$에서 $a\\ge 6$을 푼다.",
    "crossConceptKeys": [
      "CC_QUAD_EXTREMA"
    ],
    "conditionKeys": [
      "COND_NATURAL_PARAM"
    ],
    "integrationPattern": "RANGE_PROPAGATION",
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
    "points": 4.8,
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
    "category": "부분집합의 조건",
    "tags": [
      "객관식",
      "집합",
      "부분집합",
      "순환 구조"
    ],
    "content": "집합 $S=\\{1, 2, 3, \\ldots, 12\\}$의 부분집합 $A$ 중 원소의 개수가 $8$이고 다음 두 조건을 만족시키는 집합 $A$의 개수를 $a$, 가능한 모든 집합 $A$의 합집합을 $B$라 하자. 집합 $S-B$의 모든 원소의 합을 $b$라 할 때, $5a+b$의 값은? [4.8점]<br>(가) 짝수 $x\\in A$이면 $\\dfrac{x}{2}\\in A$이다.<br>(나) 홀수 $x\\in A$이면 $\\dfrac{x+9}{2}\\in A$이다.",
    "choices": [
      "$27$",
      "$28$",
      "$29$",
      "$30$",
      "$31$"
    ],
    "answer": "①",
    "solution": "조건 (가), (나)에 의해 어떤 원소가 $A$에 속할 때 반드시 함께 $A$에 속해야 하는 원소를 화살표로 연결하면 다음과 같다.\n• $1\\to 5\\to 7\\to 8\\to 4\\to 2\\to 1$ (순환집합 $C_1=\\{1, 2, 4, 5, 7, 8\\}$, 원소 $6$개)\n• $3\\to 6\\to 3$ (순환집합 $C_2=\\{3, 6\\}$, 원소 $2$개)\n• $9\\to 9$ (순환집합 $C_3=\\{9\\}$, 원소 $1$개)\n• $11\\to 10\\to 5$ (따라서 $10\\in A\\Rightarrow C_1\\subset A$, $11\\in A\\Rightarrow \\{10, 11\\}\\cup C_1\\subset A$)\n• $12\\to 6$ (따라서 $12\\in A\\Rightarrow \\{3, 6, 12\\}\\subset A$)\n여기서 $C_1$을 포함하지 않고 선택할 수 있는 최대 원소 개수는 $\\{3, 6, 12\\}\\cup\\{9\\}$의 $4$개뿐이므로 $n(A)=8$이려면 반드시 $C_1\\subset A$이어야 한다.\n$C_1$의 원소가 $6$개이므로 나머지 $2$개 원소를 고르는 경우는 다음 $3$가지이다.\n① $C_1\\cup\\{3, 6\\}=\\{1, 2, 3, 4, 5, 6, 7, 8\\}$\n② $C_1\\cup\\{10, 11\\}=\\{1, 2, 4, 5, 7, 8, 10, 11\\}$\n③ $C_1\\cup\\{9, 10\\}=\\{1, 2, 4, 5, 7, 8, 9, 10\\}$\n따라서 $a=3$이고, $B=\\{1, 2, 3, \\ldots, 11\\}$이므로 $S-B=\\{12\\}$에서 $b=12$이다.\n그러므로 $5a+b=5\\times 3+12=27$이고 정답은 ①이다.",
    "questionPlan": {
      "reason": "전체집합 {1,...,12}에서 짝수·홀수 전이 규칙을 만족하는 8원소 부분집합을 분류하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "전이 그래프를 6-순환·2-순환·1-순환 및 꼬리 원소로 분해해 3가지 조합을 찾는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "전체집합을 $12$개 원소로 확장하고 홀수 전이 식 $(x+9)/2$로 바꾸어 $6$-순환+$2$-순환+$1$-순환 구조를 새로 설계했다.",
    "primaryMethod": "$1$부터 $12$까지의 전이 화살표를 추적해 폐쇄 성분 $C_1, C_2, C_3$와 진입 원소 $10, 11, 12$를 분해한다.",
    "decisiveStep": "$n(A)=8$인 $A$가 $3$가지뿐이고 $12$만 제외됨을 확인해 $5a+b=27$을 계산한다.",
    "crossConceptKeys": [
      "CC_CYCLE_DECOMP"
    ],
    "conditionKeys": [
      "COND_CLOSURE_RULE"
    ],
    "integrationPattern": "GRAPH_COMPONENTS",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-083",
    "problemTypeKey": "PT_SUBSET_COUNT",
    "templateKey": "TPL_SUBSET_COUNT_POWERSET_BASIC"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.8,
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
    "category": "일대일대응과 함수 추론",
    "tags": [
      "객관식",
      "함수",
      "일대일대응",
      "함수값 추론"
    ],
    "content": "세 집합 $X=\\{1, 2, 3, 4\\}$, $Y=\\{2, 3, 4, 5\\}$, $Z=\\{4, 5, 6\\}$에 대하여 두 함수 $f: X\\to Y$, $g: Y\\to Z$가 다음 조건을 만족시킨다.<br>(가) 함수 $f$는 일대일대응이다.<br>(나) $x\\in X\\cap Y$이면 $g(x)-f(x)=2$이다.<br>$f(3)<g(2)<f(1)$일 때, $f(1)+g(4)$의 값은? [4.8점]",
    "choices": [
      "$7$",
      "$8$",
      "$9$",
      "$10$",
      "$11$"
    ],
    "answer": "⑤",
    "solution": "$X\\cap Y=\\{2, 3, 4\\}$이므로 모든 $x\\in\\{2, 3, 4\\}$에 대하여 $g(x)=f(x)+2\\in Z=\\{4, 5, 6\\}$이다.\n따라서 $f(x)\\in\\{2, 3, 4\\}$이어야 한다.\n$f: X\\to Y$가 일대일대응이므로 $\\{f(2), f(3), f(4)\\}=\\{2, 3, 4\\}$이고, 남은 함숫값 $f(1)=5$로 결정된다.\n한편 $g(2)\\in\\{4, 5, 6\\}$이고 $f(3)<g(2)<f(1)=5$이므로 $g(2)=4$이다.\n조건 (나)에서 $g(2)-f(2)=2$이므로 $f(2)=4-2=2$이다.\n또 $f(3)<g(2)=4$이고 $f(3)\\in\\{3, 4\\}$이므로 $f(3)=3$이며, 남은 원소 $f(4)=4$이다.\n그러므로 $g(4)=f(4)+2=4+2=6$이다.\n따라서 $f(1)+g(4)=5+6=11$이므로 정답은 ⑤이다.",
    "questionPlan": {
      "reason": "두 함수 f, g의 공역과 치역 차이, 일대일대응, 부등식 조건으로 함숫값을 유일하게 결정하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "공집합 제외 교집합 X∩Y={2,3,4}의 치역 제한으로 f(1)=5를 먼저 고정하고 부등식으로 나머지를 확정하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공역 $Z$와 차 조건 $g(x)-f(x)=2$로 재구성해 $f(1)=5$ 고정 및 $f(1)+g(4)$ 계산으로 변형했다.",
    "primaryMethod": "$x\\in X\\cap Y$에서 $f(x)+2\\in Z$로부터 $f(1)=5$를 먼저 확정한다.",
    "decisiveStep": "부등식 $f(3)<g(2)<5$에서 $g(2)=4$, $f(2)=2$, $f(3)=3$, $f(4)=4$를 차례로 결정한다.",
    "crossConceptKeys": [
      "CC_BIJECTION"
    ],
    "conditionKeys": [
      "COND_DOMAIN_OVERLAP"
    ],
    "integrationPattern": "CONSTRAINT_PROPAGATION",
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
    "points": 4.0,
    "questionType": "단답형",
    "layoutTag": "essay",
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
      "단답형",
      "집합",
      "부분집합",
      "교집합"
    ],
    "content": "[단답형 1] 전체집합 $U=\\{1, 2, 3, 4, 5, 6, 7, 8, 9\\}$의 두 부분집합 $A=\\{1, 2, 3\\}$, $B=\\{2, 3, 4, 5, 6\\}$에 대하여<br>$(A\\cup B)\\cap X=\\{3, 5\\}$, $A\\cap X=\\{3\\}$<br>을 모두 만족시키는 $U$의 부분집합 $X$의 개수를 구하시오. [4.0점]",
    "choices": [],
    "answer": "$8$",
    "solution": "$A\\cup B=\\{1, 2, 3, 4, 5, 6\\}$이다.\n조건 $(A\\cup B)\\cap X=\\{3, 5\\}$에 의하여 $3\\in X$, $5\\in X$이고 $1, 2, 4, 6\\notin X$이다.\n이때 $A\\cap X=\\{1, 2, 3\\}\\cap X=\\{3\\}$도 자동으로 성립한다.\n한편 $U-(A\\cup B)=\\{7, 8, 9\\}$의 원소는 $X$에 속하거나 속하지 않아도 되므로 구하는 부분집합 $X$의 개수는 $2^3=8$이다.",
    "questionPlan": {
      "reason": "두 교집합 조건을 만족하는 전체집합 U의 부분집합 X의 개수를 구하는 단답형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "(A∪B)∩X 조건에서 필수 원소 3, 5와 제외 원소 1, 2, 4, 6을 가려내 2^3=8을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$A\\cap X=\\varnothing$ 조건을 $A\\cap X=\\{3\\}$ 및 $9$원소 전체집합으로 변형해 원소 포함 판정을 강화했다.",
    "primaryMethod": "$(A\\cup B)\\cap X=\\{3, 5\\}$에서 포함 원소와 제외 원소를 결정한다.",
    "decisiveStep": "나머지 원소 $\\{7, 8, 9\\}$의 선택 가짓수 $2^3=8$을 구한다.",
    "crossConceptKeys": [
      "CC_SET_CONTAINMENT"
    ],
    "conditionKeys": [
      "COND_FINITE_U"
    ],
    "integrationPattern": "SUBSET_COUNT",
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
    "points": 5.0,
    "questionType": "단답형",
    "layoutTag": "essay",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-COMPOSITE_FUNCTION",
    "conceptClusterKey": "H15-SB-03-COMPOSITE_FUNCTION",
    "category": "합성함수의 그래프",
    "tags": [
      "단답형",
      "함수",
      "합성함수",
      "그래프의 넓이"
    ],
    "content": "[단답형 2] $0\\le x\\le 4$에서 정의된 두 함수<br>$f(x)=\\begin{cases}2x & (0\\le x<2) \\\\ -2x+8 & (2\\le x\\le 4)\\end{cases}$, $g(x)=\\begin{cases}2x & (0\\le x<2) \\\\ -x+6 & (2\\le x\\le 4)\\end{cases}$<br>에 대하여 함수 $y=(g\\circ f)(x)$의 그래프와 $x$축으로 둘러싸인 도형의 넓이를 $S$, 함수 $y=(g\\circ f)(x)$의 그래프와 직선 $y=\\dfrac{1}{2}x+\\dfrac{3}{2}$의 교점의 개수를 $k$라 할 때, $S+k$의 값을 구하시오. [5.0점]",
    "choices": [],
    "answer": "$14$",
    "solution": "$0\\le x\\le 4$에서 $f(x)$의 값에 따라 $y=(g\\circ f)(x)$의 식을 구간별로 구하면 다음과 같다.\n• $0\\le x<1$: $0\\le f(x)=2x<2$이므로 $(g\\circ f)(x)=2(2x)=4x$\n• $1\\le x<2$: $2\\le f(x)=2x<4$이므로 $(g\\circ f)(x)=-(2x)+6=-2x+6$\n• $2\\le x\\le 3$: $2\\le f(x)=-2x+8\\le 4$이므로 $(g\\circ f)(x)=-(-2x+8)+6=2x-2$\n• $3<x\\le 4$: $0\\le f(x)=-2x+8<2$이므로 $(g\\circ f)(x)=2(-2x+8)=-4x+16$\n따라서 $y=(g\\circ f)(x)$의 그래프는 다섯 점 $(0, 0)$, $(1, 4)$, $(2, 2)$, $(3, 4)$, $(4, 0)$을 차례로 선분으로 이은 $M$자 모양이다.\n도형의 넓이 $S$는 네 구간의 사다리꼴과 삼각형 넓이의 합이므로\n$S=\\dfrac{1}{2}\\cdot 1\\cdot 4+\\dfrac{1}{2}(4+2)\\cdot 1+\\dfrac{1}{2}(2+4)\\cdot 1+\\dfrac{1}{2}\\cdot 1\\cdot 4=2+3+3+2=10$이다.\n한편 직선 $y=\\dfrac{1}{2}x+\\dfrac{3}{2}$ 위의 점의 $y$좌표를 $x=0, 1, 2, 3, 4$에서 비교하면\n• $x=0$: $\\dfrac{3}{2}>0$, $x=1$: $2<4$, $x=2$: $\\dfrac{5}{2}>2$, $x=3$: $3<4$, $x=4$: $\\dfrac{7}{2}>0$이다.\n그러므로 각 선분 구간 $(0, 1)$, $(1, 2)$, $(2, 3)$, $(3, 4)$에서 직선과 각각 $1$개씩, 총 $k=4$개의 교점이 생긴다.\n따라서 $S+k=10+4=14$이다.",
    "questionPlan": {
      "reason": "구간별 일차함수 합성의 M자 그래프 넓이와 직선과의 교점 개수를 구하는 단답형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "4개 구간으로 g∘f(x)를 전개해 꼭짓점 (0,0)-(1,4)-(2,2)-(3,4)-(4,0)의 넓이 S=10과 교점 k=4를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정의역을 $[0, 4]$로 확장하고 $g(x)$를 감소구간 포함 함수로 바꾸어 $M$자 대칭 그래프 넓이를 새로 설계했다.",
    "primaryMethod": "$f(x)=2$가 되는 경계 $x=1, 3$을 기준으로 $4$개 구간의 $(g\\circ f)(x)$ 식을 구한다.",
    "decisiveStep": "꼭짓점 $(0,0),(1,4),(2,2),(3,4),(4,0)$에서 넓이 $S=10$과 직선 교점 $k=4$를 구한다.",
    "crossConceptKeys": [
      "CC_POLYGON_AREA"
    ],
    "conditionKeys": [
      "COND_DOMAIN_0_4"
    ],
    "integrationPattern": "CASE_BRANCH",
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
    "points": 6.0,
    "questionType": "단답형",
    "layoutTag": "essay",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-COMPOSITE_FUNCTION",
    "conceptClusterKey": "H15-SB-03-COMPOSITE_FUNCTION",
    "category": "합성함수 방정식의 실근",
    "tags": [
      "단답형",
      "함수",
      "합성함수",
      "가우스 기호"
    ],
    "content": "[단답형 3] 세 함수 $f(x)=x^2-4$, $g(x)=|x-2|$, $h(x)=[x]$ (단, $[x]$는 $x$보다 크지 않은 최대의 정수)에 대하여 방정식<br>$(h\\circ g\\circ f)(x)=-x^2+a$<br>의 서로 다른 실근의 개수가 $12$가 되도록 하는 실수 $a$의 값의 범위가 $\\alpha<a<\\beta$일 때, $\\alpha\\beta$의 값을 구하시오. [6.0점]",
    "choices": [],
    "answer": "$30$",
    "solution": "$(h\\circ g\\circ f)(x)=[|x^2-6|]$이므로 양변이 모두 $y$축에 대하여 대칭이다. 따라서 $x>0$에서의 실근 개수를 기준으로 조사한다.\n$y=[|x^2-6|]=k$ ($k$는 음이 아닌 정수)라 하면 $y=-x^2+a$와 만날 때 $x^2=a-k$이다.\n(i) $0<x\\le\\sqrt{6}$일 때, $|x^2-6|=6-x^2\\in[0, 6)$이므로 $k\\in\\{0, 1, 2, 3, 4, 5\\}$에 대하여 $k\\le 6-x^2<k+1$, 즉 $5-k<x^2\\le 6-k$이다.\n이 구간에서 $x^2=a-k$가 해를 가지려면 $5-k<a-k\\le 6-k$, 즉 $5<a\\le 6$이어야 한다. (단, $k=0$일 때는 $x=\\sqrt{6}$ 포함이므로 $5<a\\le 6$에서 항상 성립한다.)\n(ii) $x>\\sqrt{6}$일 때, $|x^2-6|=x^2-6>0$이므로 $k\\ge 0$에 대하여 $k\\le x^2-6<k+1$, 즉 $k+6\\le x^2<k+7$이다.\n이 구간에서 $x^2=a-k$가 해를 가지려면 $2k+6\\le a<2k+7$이어야 하므로 $5<a<6$에서는 해가 존재하지 않는다.\n(iii) $x=0$일 때, $[|0-6|]=6$이므로 $a=6$일 때만 $x=0$이 실근이 된다.\n따라서 $5<a<6$일 때 $k=0, 1, 2, 3, 4, 5$ 각각에서 $x>0$인 실근이 $1$개씩, 대칭성에 의해 $x<0$에서도 $1$개씩 생겨 총 $12$개의 서로 다른 실근을 가진다.\n($a=6$이면 $x=0$이 추가되어 $13$개, $a\\le 5$ 또는 $a>6$이면 최대 $2$개 이하이다.)\n그러므로 $\\alpha=5$, $\\beta=6$이고 $\\alpha\\beta=30$이다.",
    "questionPlan": {
      "reason": "절댓값·가우스 합성함수와 이차함수 -x^2+a의 교점이 12개가 되는 a의 범위를 구하는 단답형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "우함수 대칭성과 x^2=a-k 치환을 통해 내부 구간(5<a<6)과 외부 구간을 분리 판정하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$f(x)=x^2-4, g(x)=|x-2|$로 계수를 재설계해 $12$개 실근 구간 $\\alpha=5, \\beta=6$을 도출했다.",
    "primaryMethod": "$y=[|x^2-6|]$과 $y=-x^2+a$의 우함수 대칭성을 이용해 $x^2=a-k$의 구간 조건을 세운다.",
    "decisiveStep": "$0<x\\le\\sqrt{6}$에서 $k=0,1,2,3,4,5$가 모두 $5<a<6$에서 만나는지 확인해 $\\alpha\\beta=30$을 구한다.",
    "crossConceptKeys": [
      "CC_FLOOR_FUNC",
      "CC_EVEN_SYMMETRY"
    ],
    "conditionKeys": [
      "COND_12_ROOTS"
    ],
    "integrationPattern": "SYMMETRY_INTERVAL",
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
    "points": 10.0,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-02",
    "subUnitKey": "H15-SB-02-PROOF",
    "conceptClusterKey": "H15-SB-02-PROOF",
    "category": "절대부등식(코시-슈바르츠)",
    "tags": [
      "서술형",
      "명제",
      "절대부등식",
      "코시-슈바르츠 부등식"
    ],
    "content": "[서술형 1] 1) 실수 $a, b, x, y$에 대하여 부등식 $(a^2+b^2)(x^2+y^2)\\ge (ax+by)^2$이 성립함을 증명하고, 등호가 성립할 조건을 구하시오. [5점]<br>2) 1)의 부등식을 이용하여 $4a^2+b^2=4$일 때 $3a+2b$의 최댓값을 구하시오. (단, $a, b$는 실수이다.) [3점]<br>3) 2)의 $3a+2b$가 최댓값을 가질 때의 실수 $a, b$의 값을 구하시오. [2점]",
    "choices": [],
    "answer": "1) 등호 조건: $ay=bx$, 2) 최댓값: $5$, 3) $a=\\dfrac{3}{5},\\; b=\\dfrac{8}{5}$",
    "solution": "1) $(a^2+b^2)(x^2+y^2)-(ax+by)^2$\n$=a^2x^2+a^2y^2+b^2x^2+b^2y^2-(a^2x^2+2abxy+b^2y^2)$\n$=a^2y^2-2abxy+b^2x^2=(ay-bx)^2\\ge 0$\n이므로 $(a^2+b^2)(x^2+y^2)\\ge (ax+by)^2$이 성립한다.\n등호는 $ay-bx=0$, 즉 $ay=bx$일 때 성립한다.\n\n2) $4a^2+b^2=(2a)^2+b^2=4$이고 $3a+2b=\\dfrac{3}{2}(2a)+2\\cdot b$이므로 1)의 부등식을 적용하면\n$\\left\\{\\left(\\dfrac{3}{2}\\right)^2+2^2\\right\\}\\{(2a)^2+b^2\\}\\ge (3a+2b)^2$\n$\\dfrac{25}{4}\\times 4\\ge (3a+2b)^2 \\implies (3a+2b)^2\\le 25$\n따라서 $-5\\le 3a+2b\\le 5$이므로 최댓값은 $5$이다.\n\n3) 등호가 성립할 조건에 의해 $\\dfrac{3}{2}\\cdot b=2\\cdot(2a)$, 즉 $3b=8a$이다.\n이를 $4a^2+b^2=4$에 대입하면 $4a^2+\\dfrac{64}{9}a^2=4$, $\\dfrac{100}{9}a^2=4$, $a^2=\\dfrac{9}{25}$이다.\n$3a+2b=5>0$이어야 하므로 $a>0, b>0$이다.\n따라서 $a=\\dfrac{3}{5}$, $b=\\dfrac{8}{3}a=\\dfrac{8}{5}$이다.",
    "questionPlan": {
      "reason": "코시-슈바르츠 부등식 증명과 치환형 계수 4a^2+b^2=4 조건의 최댓값 및 등호점을 구하는 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "(ay-bx)^2≥0으로 증명한 뒤 2a 치환을 통해 (25/4)·4≥(3a+2b)^2으로 최댓값 5를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a^2+4b^2=4$ 꼴에서 $4a^2+b^2=4$ 및 분수 계수 $\\frac{3}{2}(2a)+2b$ 치환형으로 변형했다.",
    "primaryMethod": "$(a^2+b^2)(x^2+y^2)-(ax+by)^2=(ay-bx)^2\\ge 0$을 보이고 $4a^2+b^2=(2a)^2+b^2$로 치환한다.",
    "decisiveStep": "등호 조건 $3b=8a$와 양의 부호를 이용해 $a=\\dfrac{3}{5}, b=\\dfrac{8}{5}$를 구한다.",
    "crossConceptKeys": [
      "CC_CAUCHY_SCHWARZ"
    ],
    "conditionKeys": [
      "COND_REAL_NUMBERS"
    ],
    "integrationPattern": "ALGEBRAIC_PROOF",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-099",
    "problemTypeKey": "PT_ABSOLUTE_INEQUALITY_PROOF",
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
    "layoutTag": "essay",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-FUNCTION_RELATION",
    "conceptClusterKey": "H15-SB-03-FUNCTION_RELATION",
    "category": "주기함수와 방정식의 실근",
    "tags": [
      "서술형",
      "함수",
      "주기함수",
      "방정식의 실근"
    ],
    "content": "[서술형 2] 함수 $f(x)$가 $-3\\le x\\le 3$에서<br>$f(x)=\\begin{cases}\\dfrac{1}{3}x^2+x & (-3\\le x<0) \\\\ -\\dfrac{1}{3}x^2+x & (0\\le x\\le 3)\\end{cases}$<br>이고, 모든 실수 $x$에 대하여 $f(x)=f(x+6)$을 만족시킨다. 실수 $m$에 대하여 방정식 $f(x)=mx$의 서로 다른 실근의 개수를 $g(m)$이라 할 때, 다음 물음에 답하시오.<br>1) $g\\left(\\dfrac{1}{4}\\right)$의 값을 구하시오. [3점]<br>2) 자연수 $n$에 대하여 $g\\left(\\dfrac{1}{4n}\\right)=35$를 만족시키는 모든 자연수 $n$의 값의 합을 구하시오. [7점]",
    "choices": [],
    "answer": "1) $3$, 2) $35$",
    "solution": "함수 $f(x)$는 주기가 $6$인 주기함수이며 $-3\\le x\\le 3$에서 최댓값은 $f\\left(\\dfrac{3}{2}\\right)=\\dfrac{3}{4}$, 최솟값은 $f\\left(-\\dfrac{3}{2}\\right)=-\\dfrac{3}{4}$이다. 또한 원점에 대하여 대칭이므로 $g(m)$을 구할 때 $x=0$의 실근 $1$개와 $x>0$에서의 실근 개수의 $2$배를 합하면 된다.\n\n1) 직선 $y=\\dfrac{1}{4}x$는 $x>3$일 때 $\\dfrac{1}{4}x>\\dfrac{3}{4}\\ge f(x)$이므로 $x>3$에서는 만나지 않는다.\n$0<x\\le 3$에서 $-\\dfrac{1}{3}x^2+x=\\dfrac{1}{4}x \\implies x=\\dfrac{9}{4}$로 $1$개의 양의 실근을 갖는다.\n대칭성에 의해 $x<0$에서도 $1$개($x=-\\dfrac{9}{4}$), $x=0$에서 $1$개를 가지므로 $g\\left(\\dfrac{1}{4}\\right)=1+1+1=3$이다.\n\n2) $m=\\dfrac{1}{4n}$ ($n$은 자연수)이라 하자. $x=0$은 항상 실근이므로 $g(m)=35$이려면 $x>0$에서 $\\dfrac{35-1}{2}=17$개의 실근이 있어야 한다.\n• $k=0$ ($0<x\\le 3$): 원점에서 $f$의 접선 기울기가 $1$이고 $m=\\dfrac{1}{4n}<1$이므로 항상 $1$개의 양의 실근을 갖는다.\n• $k\\ge 1$ ($6k\\le x\\le 6k+3$): $f(x)=-\\dfrac{1}{3}(x-6k)(x-6k-3)$이므로 $t=x-6k$ ($0\\le t\\le 3$)로 놓으면 방정식 $f(x)=mx$는\n$-\\dfrac{1}{3}t(t-3)=m(t+6k) \\iff t^2+3(m-1)t+18km=0$이다.\n이 이차방정식의 판별식을 $D$라 하면\n$\\dfrac{D}{9}=(m-1)^2-8km=\\left(\\dfrac{1}{4n}-1\\right)^2-\\dfrac{2k}{n}$\n이다. $D>0$일 때 구간 $(6k, 6k+3)$에서 서로 다른 $2$개의 실근을 가지므로\n$k<\\dfrac{(4n-1)^2}{32n}=\\dfrac{n}{2}-\\dfrac{1}{4}+\\dfrac{1}{32n}$이다.\n(자연수 $n$에 대하여 $\\dfrac{n}{2}-\\dfrac{1}{4}+\\dfrac{1}{32n}$은 정수가 아니므로 $D=0$인 접하는 경우는 없다.)\n$k=0$에서 $1$개이므로 나머지 $16$개의 실근은 $k=1, 2, \\ldots, 8$에서 $2$개씩 나와야 한다.\n따라서 $8<\\dfrac{n}{2}-\\dfrac{1}{4}+\\dfrac{1}{32n}<9$이어야 하므로 가능한 자연수 $n$은 $17, 18$이다.\n그러므로 모든 자연수 $n$의 값의 합은 $17+18=35$이다.",
    "questionPlan": {
      "reason": "주기 6인 기함수형 주기함수와 직선 y=mx의 교점 개수가 35가 되는 자연수 n의 합을 구하는 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "원점 대칭성과 t=x-6k 치환 후 판별식 부등식 8<(n/2-1/4+1/(32n))<9로 n=17, 18을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주기를 $6$으로, 포물선 계수를 $\\pm\\frac{1}{3}$으로 변경해 판별식 경계 $k<\\frac{n}{2}-\\frac{1}{4}+\\frac{1}{32n}$를 새로 설계했다.",
    "primaryMethod": "$k\\ge 1$번째 양의 구간 $[6k, 6k+3]$에서 $t=x-6k$로 치환해 판별식 $D>0$ 조건을 $k$에 대해 푼다.",
    "decisiveStep": "$k=1,\\ldots,8$에서 $2$개씩 나오도록 $8<\\dfrac{n}{2}-\\dfrac{1}{4}+\\dfrac{1}{32n}<9$를 풀어 $n=17, 18$을 구한다.",
    "crossConceptKeys": [
      "CC_PERIODICITY",
      "CC_ODD_SYMMETRY"
    ],
    "conditionKeys": [
      "COND_35_ROOTS"
    ],
    "integrationPattern": "PERIODIC_DISCRIMINANT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-100",
    "problemTypeKey": "PT_FUNCTION_DEFINITION_JUDGMENT",
    "templateKey": "TPL_FUNCTION_JUDGMENT_MAPPING"
  }
];
