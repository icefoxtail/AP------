window.examTitle = "22_팔마고_2학기_중간_고1_유사2";
window.examDisplayTitle = "2022 팔마고 2학기 중간고사 고1 수학 유사2";
window.examMeta = {
  "stem": "22_팔마고_2학기_중간_고1_유사2",
  "sourceArchiveFile": "original/high/h1/2mid/22_팔마고_2학기_중간_고1_기출.js",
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
    4,
    4,
    5,
    1,
    4,
    2,
    2,
    3,
    4,
    2,
    3,
    1,
    3,
    5,
    5,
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
    "points": 3.7,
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
      "집합의 포함 관계"
    ],
    "content": "두 집합 $A=\\{\\varnothing, 2, 4, \\{2, 4\\}\\}$, $B=\\{1, 3, \\{4\\}\\}$에 대하여 다음 중 옳지 않은 것은? [3.7점]",
    "choices": [
      "$\\varnothing\\in A$",
      "$\\{2, 4\\}\\in A$",
      "$\\{2, 4\\}\\subset B$",
      "$\\{4\\}\\in B$",
      "$\\{2, \\{2, 4\\}\\}\\subset A$"
    ],
    "answer": "③",
    "solution": "① $\\varnothing$은 집합 $A$의 원소이므로 $\\varnothing\\in A$이다.\n② $\\{2, 4\\}$는 집합 $A$의 원소이므로 $\\{2, 4\\}\\in A$이다.\n③ $2\\notin B$이고 $4\\notin B$이므로 $\\{2, 4\\}\\not\\subset B$이다.\n④ $\\{4\\}$는 집합 $B$의 원소이므로 $\\{4\\}\\in B$이다.\n⑤ $2\\in A$이고 $\\{2, 4\\}\\in A$이므로 $\\{2, \\{2, 4\\}\\}\\subset A$이다.\n따라서 옳지 않은 것은 ③이다.",
    "questionPlan": {
      "reason": "두 집합 A, B의 원소와 집합 원소를 구분해 옳지 않은 포함 관계를 찾는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "2∉B, 4∉B이므로 {2,4}⊂B가 거짓임을 판별하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "‘옳은 것’ 고르기를 ‘옳지 않은 것’ 고르기로 바꾸고 집합 원소 $\\{2, 4\\}$와 $\\{4\\}$의 $\\in, \\subset$ 구별을 결합했다.",
    "primaryMethod": "집합 $A, B$의 원소를 나열해 $\\in$과 $\\subset$ 기호의 성립 여부를 확인한다.",
    "decisiveStep": "$B$의 원소에는 $2, 4$가 없으므로 $\\{2, 4\\}\\subset B$가 거짓임을 찾는다.",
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
    "points": 3.7,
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
      "명제의 대우",
      "참인 명제"
    ],
    "content": "명제 ‘$x^2-3x-10\\ne 0$이면 $(x-a)(x-5)\\ne 0$이다.’가 참일 때, 상수 $a$가 될 수 있는 모든 값의 합은? [3.7점]",
    "choices": [
      "$-5$",
      "$-2$",
      "$0$",
      "$3$",
      "$7$"
    ],
    "answer": "④",
    "solution": "주어진 명제가 참이므로 그 대우인 ‘$(x-a)(x-5)=0$이면 $x^2-3x-10=0$이다.’도 참이다.\n$(x-a)(x-5)=0$에서 $x=a$ 또는 $x=5$이고,\n$x^2-3x-10=(x+2)(x-5)=0$에서 $x=-2$ 또는 $x=5$이다.\n따라서 $\\{a, 5\\}\\subset\\{-2, 5\\}$이어야 하므로 $a=-2$ 또는 $a=5$이다.\n그러므로 상수 $a$가 될 수 있는 모든 값의 합은 $-2+5=3$이다.\n따라서 정답은 ④이다.",
    "questionPlan": {
      "reason": "부정 조건이 포함된 명제의 대우를 취해 진리집합 포함 관계로 상수 a를 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "대우 (x-a)(x-5)=0 => (x+2)(x-5)=0에서 a=-2 또는 a=5를 얻어 합 3을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "결론을 일차식 $x-a\\ne 0$에서 이차식 $(x-a)(x-5)\\ne 0$으로 확장하고 구하는 목표를 값의 곱에서 합으로 전환했다.",
    "primaryMethod": "대우 명제 ‘$(x-a)(x-5)=0\\implies x^2-3x-10=0$’을 세운다.",
    "decisiveStep": "$\\{a, 5\\}\\subset\\{-2, 5\\}$에서 $a=-2$ 또는 $a=5$를 얻어 합 $3$을 구한다.",
    "crossConceptKeys": [
      "CC_QUAD_EQ"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-097",
    "problemTypeKey": "PT_NEC_SUFF_RELATION",
    "templateKey": null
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
    "subUnitKey": "H15-SB-02-NECESSARY_SUFFICIENT",
    "conceptClusterKey": "H15-SB-02-NECESSARY_SUFFICIENT",
    "category": "명제",
    "tags": [
      "명제의 참·거짓",
      "이차부등식"
    ],
    "content": "실수 $x$에 대하여 두 조건 $p: x^2-4x-12\\le 0$, $q: x\\le a+3$일 때, 명제 $p\\to q$가 참이 되도록 하는 정수 $a$의 최솟값은? [4점]",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "④",
    "solution": "두 조건 $p, q$의 진리집합을 각각 $P, Q$라 하자.\n$x^2-4x-12=(x+2)(x-6)\\le 0$에서 $-2\\le x\\le 6$이므로 $P=\\{x\\mid -2\\le x\\le 6\\}$이다.\n명제 $p\\to q$가 참이 되려면 $P\\subset Q=\\{x\\mid x\\le a+3\\}$이어야 하므로\n$a+3\\ge 6$, 즉 $a\\ge 3$이다.\n따라서 정수 $a$의 최솟값은 $3$이다.\n따라서 정답은 ④이다.",
    "questionPlan": {
      "reason": "이차부등식 진리집합 P가 일차부등식 Q에 포함될 조건으로 정수 a의 최솟값을 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "P=[-2,6]⊂(-∞, a+3]에서 a+3>=6, 즉 정수 최솟값 3을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "결론 조건의 부등호 방향을 $x\\le a+3$으로 반전시켜 최댓값이 아닌 정수 $a$의 최솟값을 구하게 했다.",
    "primaryMethod": "$p$의 진리집합 $[-2, 6]$이 $q$의 진리집합 $(-\\infty, a+3]$에 포함될 조건을 세운다.",
    "decisiveStep": "경계 $a+3\\ge 6$에서 $a\\ge 3$을 얻어 최솟값 $3$을 구한다.",
    "crossConceptKeys": [
      "CC_QUAD_INEQUALITY"
    ],
    "conditionKeys": [
      "COND_BOUNDARY_INCLUSIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-097",
    "problemTypeKey": "PT_NEC_SUFF_RELATION",
    "templateKey": null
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
      "서로 같은 함수",
      "삼차방정식"
    ],
    "content": "집합 $X=\\{a, b, c\\}$를 정의역으로 하는 두 함수 $f(x)=x^3+3x+2$, $g(x)=4x^2+2x-4$에 대하여 $f=g$가 성립할 때, $a^2+b^2+c^2$의 값은? (단, $a, b, c$는 서로 다른 실수이다.) [3.8점]",
    "choices": [
      "$6$",
      "$8$",
      "$10$",
      "$12$",
      "$14$"
    ],
    "answer": "⑤",
    "solution": "$f=g$이므로 정의역 $X$의 모든 원소 $x$에 대하여 $f(x)=g(x)$가 성립한다.\n$x^3+3x+2=4x^2+2x-4$에서 $x^3-4x^2+x+6=0$이다.\n조립제법 또는 인수정리를 이용하면 $(x+1)(x-2)(x-3)=0$이므로 $X=\\{-1, 2, 3\\}$이다.\n따라서 $a^2+b^2+c^2=(-1)^2+2^2+3^2=1+4+9=14$이다.\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "reason": "두 삼차·이차함수가 같아지는 세 원소 a,b,c를 방정식으로 구해 제곱합을 계산하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "x^3-4x^2+x+6=(x+1)(x-2)(x-3)=0에서 세 근 -1,2,3을 구해 제곱합 14를 계산하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "구하는 목표를 세 근의 곱 $abc$에서 세 근의 제곱합 $a^2+b^2+c^2$으로 바꾸고 서로 다른 세 정수근 $\\{-1, 2, 3\\}$을 설계했다.",
    "primaryMethod": "$f(x)=g(x)$를 정리해 삼차방정식 $x^3-4x^2+x+6=0$을 푼다.",
    "decisiveStep": "세 실근 $-1, 2, 3$의 제곱합 $1+4+9=14$를 계산한다.",
    "crossConceptKeys": [
      "CC_HIGH_DEGREE_EQ"
    ],
    "conditionKeys": [
      "COND_DISTINCT_ELEMS"
    ],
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
      "항등함수",
      "상수함수"
    ],
    "content": "실수 전체의 집합에서 정의된 두 함수 $f, g$에 대하여 $f$는 항등함수이고 $g$는 상수함수이다. $f(3)+g(4)=10$일 때, $f(4)g(10)-f(8)$의 값은? [3.7점]",
    "choices": [
      "$20$",
      "$22$",
      "$24$",
      "$26$",
      "$28$"
    ],
    "answer": "①",
    "solution": "$f$는 항등함수이므로 모든 실수 $x$에 대하여 $f(x)=x$이고, $g$는 상수함수이므로 $g(x)=c$ ($c$는 상수)라 할 수 있다.\n$f(3)+g(4)=3+c=10$이므로 $c=7$이다.\n따라서 $f(4)=4, g(10)=7, f(8)=8$이므로 $f(4)g(10)-f(8)=4\\times 7-8=20$이다.\n따라서 정답은 ①이다.",
    "questionPlan": {
      "reason": "항등함수와 상수함수의 정의를 이용해 주어진 함숫값 식을 계산하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "f(3)=3에서 g(x)=7을 확정하고 f(4)g(10)-f(8)=4*7-8=20을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "서로 다른 입력값 $f(3)+g(4)=10$을 주고 구하는 식을 합에서 곱·차 복합식 $f(4)g(10)-f(8)$로 바꾸었다.",
    "primaryMethod": "항등함수 $f(x)=x$로 $g(4)=7$을 먼저 구하고 상수함수 성질로 $g(10)=7$을 적용한다.",
    "decisiveStep": "$4\\times 7-8=20$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-107",
    "problemTypeKey": "PT_SPECIAL_FUNCTION_PROPERTIES",
    "templateKey": "TPL_SPECIAL_FUNCTION_DIRECT"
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
      "치역",
      "나머지 함수"
    ],
    "content": "집합 $X=\\{0, 1, 2, 3, 4\\}$에 대하여 $X$에서 $X$로의 함수 $f$를 ‘$f(x)$는 $x^2+2$를 $5$로 나눈 나머지’로 정의할 때, 함수 $f$의 치역의 모든 원소의 합은? [3.8점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "④",
    "solution": "집합 $X$의 각 원소에 대한 함숫값을 구하면 다음과 같다.\n$f(0)$: $0^2+2=2$를 $5$로 나눈 나머지는 $2$\n$f(1)$: $1^2+2=3$을 $5$로 나눈 나머지는 $3$\n$f(2)$: $2^2+2=6$을 $5$로 나눈 나머지는 $1$\n$f(3)$: $3^2+2=11$을 $5$로 나눈 나머지는 $1$\n$f(4)$: $4^2+2=18$을 $5$로 나눈 나머지는 $3$\n따라서 함수 $f$의 치역은 $\\{1, 2, 3\\}$이므로 모든 원소의 합은 $1+2+3=6$이다.\n따라서 정답은 ④이다.",
    "questionPlan": {
      "reason": "x^2+2를 5로 나눈 나머지 함수의 치역을 원소 대입으로 구해 합산하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "0,1,2,3,4의 함숫값 2,3,1,1,3으로부터 치역 {1,2,3}의 합 6을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 $x^2$ 대신 $x^2+2$의 나머지로 대응 규칙을 이동해 치역 원소가 중복 없이 정확히 $\\{1, 2, 3\\}$이 되게 했다.",
    "primaryMethod": "$X=\\{0, 1, 2, 3, 4\\}$의 모든 원소를 $x^2+2$에 대입해 $5$로 나눈 나머지를 구한다.",
    "decisiveStep": "중복을 제거한 치역 $\\{1, 2, 3\\}$의 원소 합 $6$을 계산한다.",
    "crossConceptKeys": [
      "CC_MODULAR_CLASS"
    ],
    "conditionKeys": [],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-101",
    "problemTypeKey": "PT_DOMAIN_RANGE_SURJECTIVITY",
    "templateKey": "TPL_DOMAIN_CODOMAIN_RANGE_CONDITION"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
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
    "category": "집합",
    "tags": [
      "교집합의 원소의 개수",
      "최대와 최소"
    ],
    "content": "$36$명의 학생 중 과목 $A$를 선택한 학생은 $22$명, 과목 $B$를 선택한 학생은 $19$명이다. 두 과목을 모두 선택한 학생 수의 최댓값을 $M$, 최솟값을 $m$이라 할 때, $M-m$의 값은? [3.9점]",
    "choices": [
      "$12$",
      "$14$",
      "$16$",
      "$18$",
      "$20$"
    ],
    "answer": "②",
    "solution": "전체 학생 집합을 $U$, 두 과목 $A, B$를 선택한 학생 집합을 각각 $A, B$라 하면\n$n(U)=36, n(A)=22, n(B)=19$이다.\n$n(A\\cap B)$는 $B\\subset A$일 때 최대이므로 최댓값은 $M=\\min(22, 19)=19$이다.\n또 $n(A\\cup B)\\le n(U)=36$이므로\n$n(A\\cap B)=n(A)+n(B)-n(A\\cup B)\\ge 22+19-36=5$이고 최솟값은 $m=5$이다.\n따라서 $M-m=19-5=14$이다.\n따라서 정답은 ②이다.",
    "questionPlan": {
      "reason": "유한집합 교집합 원소 개수의 최댓값 M과 최솟값 m을 구해 M-m을 계산하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "M=19, m=22+19-36=5를 구해 차 M-m=14를 계산하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합 $M+m$을 묻던 구조에서 두 극값의 차 $M-m$을 묻는 목표로 전환했다.",
    "primaryMethod": "최댓값 $M=\\min(n(A), n(B))$와 최솟값 $m=n(A)+n(B)-n(U)$를 구한다.",
    "decisiveStep": "$M=19$와 $m=5$의 차 $14$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-087",
    "problemTypeKey": "PT_SET_CARDINALITY",
    "templateKey": "TPL_OPERATION_CARDINALITY_COMPOSITE"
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
    "subUnitKey": "H15-SB-02-PROPOSITION_BASIC",
    "conceptClusterKey": "H15-SB-02-PROPOSITION_BASIC",
    "category": "명제",
    "tags": [
      "명제의 참·거짓",
      "논리 추론"
    ],
    "content": "다음은 $A, B, C$ 세 학생의 대화 내용이다.<br>$A$: 나는 영어에 합격했고, 수학은 불합격했다.<br>$B$: 나는 영어에 합격했거나 수학에 합격했다.<br>$C$: 나는 영어에 불합격했다.<br>세 학생 중 $B$만 거짓말을 했고 영어와 수학에 합격한 학생이 각각 $1$명씩일 때, 영어, 수학에 합격한 학생을 차례대로 나열한 것은? [4.2점]",
    "choices": [
      "$A, B$",
      "$A, C$",
      "$B, A$",
      "$B, C$",
      "$C, A$"
    ],
    "answer": "②",
    "solution": "$A$의 진술은 참이므로 $A$는 영어에 합격하고 수학에 불합격했다.\n영어 합격자는 $1$명이므로 영어 합격자는 $A$이고, $B, C$는 영어에 불합격했다.\n한편 $B$의 진술 ‘영어에 합격했거나 수학에 합격했다.’가 거짓이므로 그 부정인 ‘영어에 불합격했고 수학에도 불합격했다.’가 참이다.\n따라서 $B$는 수학에도 불합격했다.\n수학 합격자는 $1$명이므로 수학 합격자는 $C$이고, 이는 $C$의 참인 진술(‘영어에 불합격했다.’)과도 일치한다.\n따라서 영어, 수학에 합격한 학생은 차례대로 $A, C$이다.\n따라서 정답은 ②이다.",
    "questionPlan": {
      "reason": "참·거짓 조건과 ‘또는’의 부정 드모르간 논리를 이용해 합격자를 추론하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "A 참(영어 합격), B 거짓(영어·수학 모두 불합격)으로부터 수학 합격자가 C임을 추론하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "거짓말쟁이를 $C$에서 ‘또는’ 진술을 한 $B$로 바꾸어 ‘$p$ 또는 $q$’의 부정이 ‘$\\sim p$ 그리고 $\\sim q$’임을 직접 활용하게 했다.",
    "primaryMethod": "$B$의 거짓 진술을 부정해 $B$가 두 과목 모두 불합격했음을 이끌어낸다.",
    "decisiveStep": "$A$가 영어 합격자, $B$가 모두 불합격자이므로 수학 합격자가 $C$임을 확정한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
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
      "모든과 어떤",
      "집합의 포함 관계"
    ],
    "content": "전체집합 $U$의 공집합이 아닌 세 부분집합 $A, B, C$에 대하여 다음 세 명제 $p, q, r$이 모두 참일 때, 항상 옳은 것은? [4.2점]<br>$p$: $A$의 모든 원소 $x$에 대하여 $x\\in B$이다.<br>$q$: $B$의 모든 원소 $x$에 대하여 $x\\notin C$이다.<br>$r$: $B$의 어떤 원소 $x$에 대하여 $x\\notin A$이다.",
    "choices": [
      "$B\\subset A$",
      "$A\\cap B=B$",
      "$A-C=A$",
      "$B\\cup C=B$",
      "$C\\subset A$"
    ],
    "answer": "③",
    "solution": "명제 $p$가 참이므로 $A\\subset B$이다.\n명제 $q$가 참이므로 $B\\cap C=\\varnothing$이다.\n명제 $r$이 참이므로 $B-A\\ne\\varnothing$이다.\n$A\\subset B$이고 $B\\cap C=\\varnothing$이므로 $A\\cap C=\\varnothing$, 즉 $A-C=A$가 항상 성립한다.\n따라서 항상 옳은 것은 ③이다.",
    "questionPlan": {
      "reason": "전칭·존재 명제 조건을 집합 포함 관계로 번역해 항상 성립하는 등식을 찾는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "A⊂B와 B∩C=∅로부터 A∩C=∅, 즉 A-C=A가 항상 참임을 보이는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 명제의 ‘모든/어떤’ 조건을 새롭게 조합해 $A\\subset B$, $B\\cap C=\\varnothing$, $B-A\\ne\\varnothing$으로부터 $A-C=A$를 도출하게 했다.",
    "primaryMethod": "$p, q, r$을 각각 $A\\subset B$, $B\\cap C=\\varnothing$, $B-A\\ne\\varnothing$으로 번역한다.",
    "decisiveStep": "$A\\subset B$와 $B\\cap C=\\varnothing$에서 $A\\cap C=\\varnothing$, 즉 $A-C=A$를 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONEMPTY_SETS"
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
      "일대일함수",
      "함수의 개수"
    ],
    "content": "두 집합 $X=\\{1, 2, 3\\}$, $Y=\\{a, b, c, d, e\\}$에 대하여 $X$에서 $Y$로의 함수 $f$ 중 $x_1\\ne x_2$이면 $f(x_1)\\ne f(x_2)$이고 $f(1)\\ne a$를 만족시키는 함수의 개수는? [4.1점]",
    "choices": [
      "$24$",
      "$36$",
      "$42$",
      "$48$",
      "$60$"
    ],
    "answer": "④",
    "solution": "조건 ‘$x_1\\ne x_2$이면 $f(x_1)\\ne f(x_2)$’는 함수 $f$가 일대일함수임을 뜻한다.\n$f(1)\\ne a$이므로 $f(1)$이 될 수 있는 원소는 $b, c, d, e$의 $4$가지이다.\n$f(2)$는 $Y$의 원소 중 $f(1)$을 제외한 $4$가지 중 하나이고,\n$f(3)$은 $Y$의 원소 중 $f(1), f(2)$를 제외한 $3$가지 중 하나이다.\n따라서 구하는 함수의 개수는 $4\\times 4\\times 3=48$이다.\n따라서 정답은 ④이다.",
    "questionPlan": {
      "reason": "제한 조건 f(1)≠a가 추가된 일대일함수의 개수를 곱의 법칙으로 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "f(1)에 4가지(a 제외), f(2)에 4가지, f(3)에 3가지를 배정해 4*4*3=48을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 일대일함수 개수에 ‘$f(1)\\ne a$’ 제한 조건을 추가해 경우의 수 배정 순서를 고려하게 했다.",
    "primaryMethod": "제한이 걸린 $f(1)$부터 $a$를 제외한 $4$가지로 먼저 정한다.",
    "decisiveStep": "나머지 $f(2), f(3)$에 $4\\times 3$을 곱해 $48$을 구한다.",
    "crossConceptKeys": [
      "CC_COUNTING_PROD"
    ],
    "conditionKeys": [
      "COND_SINGLE_EXCLUSION"
    ],
    "integrationPattern": "SEQUENTIAL",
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
    "category": "함수",
    "tags": [
      "역함수",
      "합성함수"
    ],
    "content": "두 함수 $y=f(x)$와 $y=x$의 그래프가 그림과 같고 함수 $f$의 역함수가 존재할 때, $(f^{-1}\\circ f^{-1}\\circ f^{-1})(e)$의 값은? (단, 모든 점선은 $x$축 또는 $y$축에 평행하다.) [4.1점]<div style=\"margin:12px 0;text-align:center;\"><svg viewBox=\"0 0 250 245\" width=\"250\" height=\"245\" style=\"max-width:100%;height:auto;background:#fff;border:1px solid #e5e7eb;border-radius:6px;\"><line x1=\"40\" y1=\"215\" x2=\"235\" y2=\"215\" stroke=\"#374151\" stroke-width=\"1.5\"/><line x1=\"40\" y1=\"215\" x2=\"40\" y2=\"18\" stroke=\"#374151\" stroke-width=\"1.5\"/><line x1=\"40\" y1=\"215\" x2=\"220\" y2=\"35\" stroke=\"#64748b\" stroke-width=\"1.3\" stroke-dasharray=\"4,3\"/><line x1=\"72\" y1=\"215\" x2=\"72\" y2=\"40\" stroke=\"#cbd5e1\" stroke-width=\"0.9\" stroke-dasharray=\"2,2\"/><line x1=\"105\" y1=\"215\" x2=\"105\" y2=\"40\" stroke=\"#cbd5e1\" stroke-width=\"0.9\" stroke-dasharray=\"2,2\"/><line x1=\"137\" y1=\"215\" x2=\"137\" y2=\"40\" stroke=\"#cbd5e1\" stroke-width=\"0.9\" stroke-dasharray=\"2,2\"/><line x1=\"170\" y1=\"215\" x2=\"170\" y2=\"40\" stroke=\"#cbd5e1\" stroke-width=\"0.9\" stroke-dasharray=\"2,2\"/><line x1=\"202\" y1=\"215\" x2=\"202\" y2=\"40\" stroke=\"#cbd5e1\" stroke-width=\"0.9\" stroke-dasharray=\"2,2\"/><line x1=\"40\" y1=\"183\" x2=\"220\" y2=\"183\" stroke=\"#cbd5e1\" stroke-width=\"0.9\" stroke-dasharray=\"2,2\"/><line x1=\"40\" y1=\"150\" x2=\"220\" y2=\"150\" stroke=\"#cbd5e1\" stroke-width=\"0.9\" stroke-dasharray=\"2,2\"/><line x1=\"40\" y1=\"118\" x2=\"220\" y2=\"118\" stroke=\"#cbd5e1\" stroke-width=\"0.9\" stroke-dasharray=\"2,2\"/><line x1=\"40\" y1=\"85\" x2=\"220\" y2=\"85\" stroke=\"#cbd5e1\" stroke-width=\"0.9\" stroke-dasharray=\"2,2\"/><line x1=\"40\" y1=\"53\" x2=\"220\" y2=\"53\" stroke=\"#cbd5e1\" stroke-width=\"0.9\" stroke-dasharray=\"2,2\"/><polyline points=\"40,188 72,150 105,118 137,85 170,53 215,32\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2\"/><circle cx=\"72\" cy=\"150\" r=\"2.5\" fill=\"#1d4ed8\"/><circle cx=\"105\" cy=\"118\" r=\"2.5\" fill=\"#1d4ed8\"/><circle cx=\"137\" cy=\"85\" r=\"2.5\" fill=\"#1d4ed8\"/><circle cx=\"170\" cy=\"53\" r=\"2.5\" fill=\"#1d4ed8\"/><text x=\"29\" y=\"228\" font-size=\"11\">O</text><text x=\"69\" y=\"229\" font-size=\"11\">a</text><text x=\"102\" y=\"229\" font-size=\"11\">b</text><text x=\"134\" y=\"229\" font-size=\"11\">c</text><text x=\"167\" y=\"229\" font-size=\"11\">d</text><text x=\"199\" y=\"229\" font-size=\"11\">e</text><text x=\"26\" y=\"186\" font-size=\"11\">a</text><text x=\"26\" y=\"153\" font-size=\"11\">b</text><text x=\"26\" y=\"121\" font-size=\"11\">c</text><text x=\"26\" y=\"88\" font-size=\"11\">d</text><text x=\"26\" y=\"56\" font-size=\"11\">e</text><text x=\"237\" y=\"219\" font-size=\"11\">x</text><text x=\"29\" y=\"20\" font-size=\"11\">y</text><text x=\"165\" y=\"34\" font-size=\"11\" fill=\"#1d4ed8\" font-weight=\"bold\">y=f(x)</text><text x=\"216\" y=\"47\" font-size=\"10\" fill=\"#475569\">y=x</text></svg></div>",
    "choices": [
      "$a$",
      "$b$",
      "$c$",
      "$d$",
      "$e$"
    ],
    "answer": "②",
    "solution": "그래프와 직선 $y=x$에서 점선을 따라 대응값을 읽으면\n$f(a)=b, f(b)=c, f(c)=d, f(d)=e$이다.\n따라서 $f^{-1}(e)=d$, $f^{-1}(d)=c$, $f^{-1}(c)=b$이므로\n$$(f^{-1}\\circ f^{-1}\\circ f^{-1})(e)=f^{-1}(f^{-1}(f^{-1}(e)))=f^{-1}(f^{-1}(d))=f^{-1}(c)=b$$\n이다. 따라서 정답은 ②이다.",
    "questionPlan": {
      "summary": "직선 y=x 위쪽에 배치된 증가함수 y=f(x)와 눈금 a,b,c,d,e 점선 격자 SVG 도식",
      "elements": [
        "axes",
        "dashed-grid",
        "line-y=x",
        "polyline-f",
        "dots"
      ],
      "mode": "RENDERED_SVG"
    },
    "solutionPlan": {
      "reason": "f(b)=c, f(c)=d, f(d)=e로부터 역함수를 세 번 거슬러 올라가 b를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원본에 없던 SVG 그래프를 직접 작도하고, $y=f(x)$가 $y=x$ 위쪽에 놓이도록 반전시켜 $(f^{-1}\\circ f^{-1}\\circ f^{-1})(e)$를 읽게 했다.",
    "primaryMethod": "$y=x$ 눈금과 $y=f(x)$ 그래프 교차점에서 $f(b)=c, f(c)=d, f(d)=e$를 읽는다.",
    "decisiveStep": "$f^{-1}(e)=d \\to f^{-1}(d)=c \\to f^{-1}(c)=b$를 순서대로 적용한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-104",
    "problemTypeKey": "PT_INVERSE_VALUE",
    "templateKey": "TPL_INVERSE_FUNCTION_FORM"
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
    "content": "함수 $f(x)=\\begin{cases} \\dfrac{1}{2}x+\\dfrac{5}{2} & (x\\ge 1) \\\\ 2x+1 & (x<1) \\end{cases}$의 그래프와 그 역함수 $y=f^{-1}(x)$의 그래프로 둘러싸인 부분의 넓이는? [4.3점]",
    "choices": [
      "$6$",
      "$9$",
      "$12$",
      "$15$",
      "$18$"
    ],
    "answer": "③",
    "solution": "함수 $y=f(x)$의 그래프와 역함수 $y=f^{-1}(x)$의 그래프는 직선 $y=x$에 대하여 대칭이다.\n$f(x)$가 실수 전체에서 증가하므로 두 그래프의 교점은 $y=f(x)$와 직선 $y=x$의 교점과 같다.\n(i) $x\\ge 1$일 때: $\\dfrac{1}{2}x+\\dfrac{5}{2}=x$에서 $x=5$, 교점은 $A(5, 5)$이다.\n(ii) $x<1$일 때: $2x+1=x$에서 $x=-1$, 교점은 $B(-1, -1)$이다.\n또한 꺾이는 점 $C(1, 3)$과 그 대칭점 $C'(3, 1)$을 꼭짓점으로 하는 사각형 $ACBC'$이 둘러싸인 부분이다.\n선분 $AB$의 길이는 $\\sqrt{(5-(-1))^2+(5-(-1))^2}=6\\sqrt{2}$이고,\n점 $C(1, 3)$과 직선 $x-y=0$ 사이의 거리는 $\\dfrac{|1-3|}{\\sqrt{2}}=\\sqrt{2}$이다.\n따라서 둘러싸인 부분의 넓이는 $2\\times\\dfrac{1}{2}\\times 6\\sqrt{2}\\times\\sqrt{2}=12$이다.\n따라서 정답은 ③이다.",
    "questionPlan": {
      "reason": "y절편이 아닌 점 (1,3)에서 꺾이는 일대일대응과 역함수로 둘러싸인 사각형 넓이를 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "y=x와의 두 교점 (5,5), (-1,-1) 및 꺾임점 (1,3)의 직선 y=x까지 거리 √2로 넓이 12를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "꺾이는 점을 $y$축 위 $(0, k)$에서 일반 점 $(1, 3)$으로 평행이동해 두 교점 $(-1,-1), (5,5)$를 새로 구하고 대칭 삼각형 넓이를 계산하게 했다.",
    "primaryMethod": "$y=f(x)$와 $y=x$의 두 교점 $A(5, 5), B(-1, -1)$과 꺾임점 $C(1, 3)$을 찾는다.",
    "decisiveStep": "선분 $AB$의 길이 $6\\sqrt{2}$와 점 $C$에서 $y=x$까지의 거리 $\\sqrt{2}$로 넓이 $12$를 구한다.",
    "crossConceptKeys": [
      "CC_POINT_LINE_DIST",
      "CC_SYMMETRY_YX"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-105",
    "problemTypeKey": "PT_INVERSE_GRAPH",
    "templateKey": "TPL_INVERSE_GRAPH_GEOMETRY"
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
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
    "category": "함수",
    "tags": [
      "역함수의 성질",
      "합성함수"
    ],
    "content": "실수 전체의 집합에서 정의된 두 함수 $f(x)=3x+2$, $g(x)=-2x+3$에 대하여 $((f\\circ g^{-1})^{-1}\\circ f\\circ g)(x)=ax+b$일 때, 두 상수 $a, b$에 대하여 $ab$의 값은? [4.1점]",
    "choices": [
      "$-12$",
      "$-9$",
      "$-6$",
      "$6$",
      "$12$"
    ],
    "answer": "①",
    "solution": "역함수의 성질에 의하여 $(f\\circ g^{-1})^{-1}=(g^{-1})^{-1}\\circ f^{-1}=g\\circ f^{-1}$이다.\n따라서 결합법칙을 적용하면\n$$((f\\circ g^{-1})^{-1}\\circ f\\circ g)(x)=(g\\circ f^{-1}\\circ f\\circ g)(x)=(g\\circ g)(x)$$\n이다. $g(x)=-2x+3$이므로\n$$(g\\circ g)(x)=g(-2x+3)=-2(-2x+3)+3=4x-3$$\n이다. 그러므로 $a=4, b=-3$이고 $ab=4\\times(-3)=-12$이다.\n따라서 정답은 ①이다.",
    "questionPlan": {
      "reason": "합성함수의 역함수 성질 (f o g^-1)^-1 = g o f^-1을 이용해 식을 (g o g)(x)로 축약하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "(f o g^-1)^-1 = g o f^-1로 바꾸어 f^-1 o f를 소거하고 g(g(x))=4x-3에서 ab=-12를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합성식 구조를 $((f\\circ g^{-1})^{-1}\\circ f\\circ g)(x)$로 바꾸어 역함수 공식과 결합법칙으로 $f$가 소거되어 $(g\\circ g)(x)$만 남음을 간파하게 했다.",
    "primaryMethod": "$(f\\circ g^{-1})^{-1}=g\\circ f^{-1}$을 적용해 $f^{-1}\\circ f$를 항등함수로 소거한다.",
    "decisiveStep": "$(g\\circ g)(x)=4x-3$을 계산해 $a=4, b=-3$의 곱 $-12$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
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
    "points": 4.7,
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
    "category": "집합",
    "tags": [
      "대칭차집합",
      "순서쌍의 개수"
    ],
    "content": "전체집합 $U=\\{a, b, c, d, e\\}$의 두 부분집합 $A, B$에 대하여 $A\\star B=(A\\cap B)^C\\cap(A\\cup B)$라 할 때, 〈보기〉에서 옳은 것만을 있는 대로 고른 것은? [4.7점]<br>ㄱ. $n(\\{a, b\\}\\star\\{b, c\\})=n(\\{b, c, d\\}\\star\\{c, d, e\\})$<br>ㄴ. $A\\star B^C=(A\\star B)^C$<br>ㄷ. $A\\star B=U$를 만족시키는 두 집합 $A, B$의 순서쌍 $(A, B)$의 개수는 $64$이다.",
    "choices": [
      "ㄱ",
      "ㄷ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "③",
    "solution": "$A\\star B=(A\\cup B)-(A\\cap B)=(A-B)\\cup(B-A)$로 두 집합의 대칭차집합이다.\nㄱ. $\\{a, b\\}\\star\\{b, c\\}=\\{a, c\\}$이고 $\\{b, c, d\\}\\star\\{c, d, e\\}=\\{b, e\\}$이므로 원소의 개수는 모두 $2$로 같다. (참)\nㄴ. $x\\in A\\star B^C$는 $x$가 $A$와 $B^C$ 중 정확히 하나에만 속함을 뜻하므로, $x$가 $A, B$에 모두 속하거나 어느 것에도 속하지 않음, 즉 $x\\notin A\\star B$와 동치이다. 따라서 $A\\star B^C=(A\\star B)^C$이다. (참)\nㄷ. $A\\star B=U$이려면 $U$의 모든 원소가 $A$와 $B$ 중 정확히 하나에만 속해야 하므로 $B=A^C$이어야 한다. 따라서 $A$를 정하면 $B$가 유일하게 결정되므로 순서쌍 $(A, B)$의 개수는 $2^5=32$이다. (거짓)\n따라서 옳은 것은 ㄱ, ㄴ이므로 정답은 ③이다.",
    "questionPlan": {
      "reason": "새로 정의된 연산 A★B(대칭차집합)의 원소 개수, 여집합 성질, 순서쌍 개수를 판별하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "A★B가 대칭차집합임을 밝히고 ㄱ, ㄴ 참과 ㄷ에서 B=A^C 유일 결정으로 2^5=32개(거짓)임을 보이는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "연산 정의를 대칭차집합 여집합에서 대칭차집합 $A\\star B=(A\\cap B)^C\\cap(A\\cup B)$로 바꾸고 ㄴ의 여집합 항등식 $A\\star B^C=(A\\star B)^C$와 ㄷ의 반례를 설계했다.",
    "primaryMethod": "$A\\star B$가 대칭차집합 $(A-B)\\cup(B-A)$임을 파악한다.",
    "decisiveStep": "$A\\star B=U \\iff B=A^C$이므로 순서쌍 개수가 $2^5=32$임을 밝혀 ㄷ을 기각한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_COMPLEMENT_PAIR"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-091",
    "problemTypeKey": "PT_SET_OPERATION_LAW",
    "templateKey": "TPL_OPERATION_LAW_JUDGMENT"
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
      "필요조건"
    ],
    "content": "두 조건 $p, q$에 대하여 $p$가 $q$이기 위한 충분조건이지만 필요조건은 아닌 것만을 〈보기〉에서 모두 고른 것은? (단, $a, b$는 실수이고, $A\\ne\\varnothing, B\\ne\\varnothing$) [4.4점]<br>ㄱ. $p: a>0\\text{이고 }b>0$, $q: a+b>0$<br>ㄴ. $p: a^2+b^2=0$, $q: |a|+|b|=0$<br>ㄷ. $p: A\\cup B=B$, $q: A\\cap B\\ne\\varnothing$",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄷ"
    ],
    "answer": "⑤",
    "solution": "ㄱ. $a>0$이고 $b>0$이면 $a+b>0$이므로 $p\\implies q$는 참이다. 그러나 $a=3, b=-1$이면 $a+b=2>0$이지만 $b>0$이 아니므로 $q\\implies p$는 거짓이다. (충분조건이지만 필요조건 아님)\nㄴ. $a^2+b^2=0 \\iff a=b=0 \\iff |a|+|b|=0$이므로 $p$는 $q$이기 위한 필요충분조건이다.\nㄷ. $A\\cup B=B \\iff A\\subset B$이고 $A\\ne\\varnothing$이므로 $A\\cap B=A\\ne\\varnothing$이 되어 $p\\implies q$는 참이다. 그러나 $A=\\{1, 2\\}, B=\\{2, 3\\}$이면 $A\\cap B=\\{2\\}\\ne\\varnothing$이지만 $A\\cup B=\\{1, 2, 3\\}\\ne B$이므로 $q\\implies p$는 거짓이다. (충분조건이지만 필요조건 아님)\n따라서 충분조건이지만 필요조건은 아닌 것은 ㄱ, ㄷ이므로 정답은 ⑤이다.",
    "questionPlan": {
      "reason": "대수·절댓값·집합 조건으로 이루어진 세 보기에서 충분조건이지만 필요조건이 아닌 것을 고르는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "ㄱ, ㄷ은 p=>q만 성립(반례 존재)하고 ㄴ은 필요충분조건임을 판별하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "ㄱ, ㄴ, ㄷ 세 보기의 조건식을 모두 새로 작성해 부등식·절댓값·집합 포함 관계의 필요충분 판별을 다루었다.",
    "primaryMethod": "각 보기에서 $p\\implies q$와 $q\\implies p$의 성립 여부를 반례로 확인한다.",
    "decisiveStep": "ㄴ이 필요충분조건으로 탈락하고 ㄱ, ㄷ만 남음을 확인한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONEMPTY_SETS"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-096",
    "problemTypeKey": "PT_NEC_SUFF_RELATION",
    "templateKey": "TPL_NEC_SUFF_DIRECT_JUDGMENT"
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
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-COMPOSITE_FUNCTION",
    "conceptClusterKey": "H15-SB-03-COMPOSITE_FUNCTION",
    "category": "함수",
    "tags": [
      "합성함수",
      "함수의 주기"
    ],
    "content": "그림은 $0\\le x\\le 5$에서 정의된 함수 $y=f(x)$의 그래프이다. $f^1=f$, $f^{n+1}=f\\circ f^n$ (단, $n$은 자연수)로 정의할 때, $f^{100}(3)+f^{101}(2)$의 값은? [4.6점]<div style=\"margin:12px 0;text-align:center;\"><svg viewBox=\"0 0 225 215\" width=\"225\" height=\"215\" style=\"max-width:100%;height:auto;background:#fff;border:1px solid #e5e7eb;border-radius:6px;\"><line x1=\"35\" y1=\"185\" x2=\"210\" y2=\"185\" stroke=\"#374151\" stroke-width=\"1.5\"/><line x1=\"35\" y1=\"185\" x2=\"35\" y2=\"18\" stroke=\"#374151\" stroke-width=\"1.5\"/><line x1=\"67\" y1=\"185\" x2=\"67\" y2=\"30\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"2,2\"/><line x1=\"99\" y1=\"185\" x2=\"99\" y2=\"30\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"2,2\"/><line x1=\"131\" y1=\"185\" x2=\"131\" y2=\"30\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"2,2\"/><line x1=\"163\" y1=\"185\" x2=\"163\" y2=\"30\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"2,2\"/><line x1=\"195\" y1=\"185\" x2=\"195\" y2=\"30\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"2,2\"/><line x1=\"35\" y1=\"155\" x2=\"195\" y2=\"155\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"2,2\"/><line x1=\"35\" y1=\"125\" x2=\"195\" y2=\"125\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"2,2\"/><line x1=\"35\" y1=\"95\" x2=\"195\" y2=\"95\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"2,2\"/><line x1=\"35\" y1=\"65\" x2=\"195\" y2=\"65\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"2,2\"/><line x1=\"35\" y1=\"35\" x2=\"195\" y2=\"35\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"2,2\"/><polyline points=\"35,95 67,65 99,35 131,155 163,185 195,125\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2\"/><circle cx=\"35\" cy=\"95\" r=\"3\" fill=\"#1d4ed8\"/><circle cx=\"67\" cy=\"65\" r=\"3\" fill=\"#1d4ed8\"/><circle cx=\"99\" cy=\"35\" r=\"3\" fill=\"#1d4ed8\"/><circle cx=\"131\" cy=\"155\" r=\"3\" fill=\"#1d4ed8\"/><circle cx=\"163\" cy=\"185\" r=\"3\" fill=\"#1d4ed8\"/><circle cx=\"195\" cy=\"125\" r=\"3\" fill=\"#1d4ed8\"/><text x=\"24\" y=\"198\" font-size=\"11\">O</text><text x=\"64\" y=\"200\" font-size=\"11\">1</text><text x=\"96\" y=\"200\" font-size=\"11\">2</text><text x=\"128\" y=\"200\" font-size=\"11\">3</text><text x=\"160\" y=\"200\" font-size=\"11\">4</text><text x=\"192\" y=\"200\" font-size=\"11\">5</text><text x=\"21\" y=\"159\" font-size=\"11\">1</text><text x=\"21\" y=\"129\" font-size=\"11\">2</text><text x=\"21\" y=\"99\" font-size=\"11\">3</text><text x=\"21\" y=\"69\" font-size=\"11\">4</text><text x=\"21\" y=\"39\" font-size=\"11\">5</text><text x=\"212\" y=\"189\" font-size=\"11\">x</text><text x=\"25\" y=\"19\" font-size=\"11\">y</text><text x=\"145\" y=\"29\" font-size=\"11\" fill=\"#1d4ed8\" font-weight=\"bold\">y=f(x)</text></svg></div>",
    "choices": [
      "$2$",
      "$4$",
      "$5$",
      "$6$",
      "$8$"
    ],
    "answer": "⑤",
    "solution": "그래프에서 정수에 대한 함숫값을 읽으면\n$f(0)=3, f(1)=4, f(2)=5, f(3)=1, f(4)=0, f(5)=2$이다.\n$3$에서 출발하면 $f(3)=1, f^2(3)=4, f^3(3)=0, f^4(3)=3$이므로 주기가 $4$이다.\n$100=4\\times 25$이므로 $f^{100}(3)=f^4(3)=3$이다.\n$2$에서 출발하면 $f(2)=5, f^2(2)=2$이므로 주기가 $2$이다.\n$101=2\\times 50+1$이므로 $f^{101}(2)=f(2)=5$이다.\n따라서 $f^{100}(3)+f^{101}(2)=3+5=8$이다.\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "summary": "[0,5] 구간에서 6개 정수점 (0,3),(1,4),(2,5),(3,1),(4,0),(5,2)를 잇는 꺾은선 함수 그래프",
      "elements": [
        "axes",
        "dashed-grid",
        "polyline",
        "dots"
      ],
      "mode": "RENDERED_SVG"
    },
    "solutionPlan": {
      "reason": "그래프에서 4주기(3->1->4->0->3)와 2주기(2<->5)를 읽어 f^100(3)+f^101(2)=3+5=8을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원본에 없던 꺾은선 그래프 SVG를 직접 구현하고 $4$주기 순환과 $2$주기 순환이 공존하는 $f^{100}(3)+f^{101}(2)$를 계산하게 했다.",
    "primaryMethod": "그래프에서 $0$부터 $5$까지의 대응값을 읽어 $3\\to 1\\to 4\\to 0\\to 3$($4$주기)와 $2\\leftrightarrow 5$($2$주기)를 찾는다.",
    "decisiveStep": "$f^{100}(3)=3$, $f^{101}(2)=5$를 구해 합 $8$을 얻는다.",
    "crossConceptKeys": [
      "CC_CYCLIC_MOD"
    ],
    "conditionKeys": [],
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
      "역함수의 그래프",
      "방정식"
    ],
    "content": "함수 $f(x)=\\begin{cases} 2x+4 & (x<-1) \\\\ \\dfrac{1}{2}x+\\dfrac{5}{2} & (x\\ge -1) \\end{cases}$의 역함수를 $g(x)$라 할 때, 방정식 $\\{f(x)\\}^2=f(x)g(x)$의 모든 실근의 합은? [4.7점]",
    "choices": [
      "$-1$",
      "$0$",
      "$1$",
      "$2$",
      "$3$"
    ],
    "answer": "①",
    "solution": "주어진 방정식 $\\{f(x)\\}^2=f(x)g(x)$를 이항하여 인수분해하면\n$f(x)\\{f(x)-g(x)\\}=0$, 즉 $f(x)=0$ 또는 $f(x)=g(x)$이다.\n1) $f(x)=0$인 실근: $x<-1$에서 $2x+4=0 \\implies x=-2$ ($<-1$이므로 성립). $x\\ge -1$에서는 $f(x)\\ge 2$이므로 실근이 없다.\n2) $f(x)=g(x)$인 실근: $f$가 실수 전체에서 증가하므로 $y=f(x)$와 역함수 $y=g(x)$의 교점은 직선 $y=x$ 위의 점이다.\n$x<-1$에서 $2x+4=x \\implies x=-4$ ($<-1$이므로 성립).\n$x\\ge -1$에서 $\\dfrac{1}{2}x+\\dfrac{5}{2}=x \\implies x=5$ ($\\ge -1$이므로 성립).\n따라서 모든 실근은 $-4, -2, 5$이므로 그 합은 $-4+(-2)+5=-1$이다.\n따라서 정답은 ①이다.",
    "questionPlan": {
      "reason": "이차형 방정식 f(x)^2=f(x)g(x)를 f(x)=0과 f(x)=g(x)로 분해해 구간별 실근을 찾는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "f(x)=0에서 x=-2, f(x)=x에서 x=-4, 5를 구해 모든 실근의 합 -1을 계산하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "경계점을 $x=-2$에서 $x=-1$로, 두 직선의 기울기를 $2$와 $\\dfrac{1}{2}$로 바꾸어 세 정수근 $-4, -2, 5$가 나오도록 설계했다.",
    "primaryMethod": "$f(x)\\{f(x)-g(x)\\}=0$에서 $f(x)=0$과 $f(x)=x$의 두 경우로 나눈다.",
    "decisiveStep": "구간 조건 $x<-1$과 $x\\ge -1$에 맞는 세 근 $-4, -2, 5$의 합 $-1$을 구한다.",
    "crossConceptKeys": [
      "CC_PIECEWISE_FUNC",
      "CC_SYMMETRY_YX"
    ],
    "conditionKeys": [
      "COND_DOMAIN_BRANCH"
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
    "sourceQuestionNo": "서답형 1",
    "displayNo": "서답형 1",
    "sourceOrdinal": 18,
    "points": 5,
    "questionType": "단답형",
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
      "원소의 개수",
      "부정방정식"
    ],
    "content": "[서답형 1] 정수 $x, y$에 대하여 $A=\\{(x, y)\\mid x^2+y^2=25\\}$라 하고, 자연수 $x$에 대하여 $B=\\{x\\mid 2\\le x\\le k\\}$라 하자. $n(A)=n(B)$를 만족시키는 자연수 $k$의 값을 구하시오. [5점]",
    "choices": [],
    "answer": "$13$",
    "solution": "$x^2+y^2=25$를 만족시키는 정수 순서쌍 $(x, y)$는\n$(\\pm 5, 0), (0, \\pm 5)$의 $4$개와 $(\\pm 3, \\pm 4), (\\pm 4, \\pm 3)$의 $8$개로 총 $n(A)=12$개이다.\n한편 집합 $B=\\{2, 3, \\dots, k\\}$의 원소의 개수는 $n(B)=k-1$ ($k\\ge 2$)이다.\n$n(A)=n(B)$에서 $k-1=12$이므로 $k=13$이다.",
    "questionPlan": {
      "reason": "원 위의 정수 격자점 집합 A와 자연수 구간 집합 B의 원소 개수를 같게 하는 k를 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "x^2+y^2=25의 정수해 12개와 B={2,...,k}의 개수 k-1을 같다고 놓아 k=13을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반지름 제곱을 $25$로 바꾸어 축 위 점 $4$개와 $(3, 4)$ 쌍 $8$개를 합한 $12$개 격자점을 세고 $B$의 시작점을 $2$로 변경했다.",
    "primaryMethod": "$x^2+y^2=25$의 정수해 $(x, y)$를 $(\\pm 5, 0), (0, \\pm 5), (\\pm 3, \\pm 4), (\\pm 4, \\pm 3)$으로 빠짐없이 센다.",
    "decisiveStep": "$n(B)=k-1=12$에서 $k=13$을 구한다.",
    "crossConceptKeys": [
      "CC_DIOPHANTINE"
    ],
    "conditionKeys": [
      "COND_INTEGER_VARS"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-081",
    "problemTypeKey": "PT_SET_CARDINALITY",
    "templateKey": "TPL_SET_CARDINALITY_DIRECT"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "서답형 2",
    "displayNo": "서답형 2",
    "sourceOrdinal": 19,
    "points": 5,
    "questionType": "단답형",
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
      "역함수의 존재 조건",
      "일대일대응"
    ],
    "content": "[서답형 2] 실수 전체의 집합에서 정의된 함수<br>$$g(x)=\\begin{cases} (a-2)x^2 & (x<0) \\\\ (a^2-9a+14)x & (x\\ge 0) \\end{cases}$$<br>가 있다. 모든 실수 $x$에 대하여 $(g\\circ f)(x)=x$를 만족시키는 함수 $f$가 존재하도록 하는 모든 자연수 $a$의 값의 합을 구하시오. [5점]",
    "choices": [],
    "answer": "$19$",
    "solution": "모든 실수 $x$에 대하여 $g(f(x))=x$를 만족시키는 함수 $f$가 존재하려면 함수 $g$의 치역이 실수 전체의 집합이어야 한다. 또한 각 구간에서 $g$가 단조이므로 $g$는 실수 전체에서 일대일대응(증가 또는 감소)이어야 한다.\n(i) $a-2>0$, 즉 $a>2$일 때: $x<0$에서 $g(x)=(a-2)x^2>0$이고 치역이 $(0, \\infty)$이므로, $x\\ge 0$에서 치역이 $(-\\infty, 0]$이 되려면 $a^2-9a+14<0$이어야 한다.\n$(a-2)(a-7)<0$에서 $2<a<7$이므로 자연수 $a$는 $3, 4, 5, 6$이다.\n(ii) $a-2<0$, 즉 $a<2$일 때: $x<0$에서 치역이 $(-\\infty, 0)$이므로, $x\\ge 0$에서 치역이 $[0, \\infty)$가 되려면 $a^2-9a+14>0$이어야 한다.\n$a<2$와 $(a-2)(a-7)>0$을 동시에 만족하는 자연수 $a$는 $1$이다.\n따라서 조건을 만족하는 모든 자연수 $a$는 $1, 3, 4, 5, 6$이므로 그 합은 $1+3+4+5+6=19$이다.",
    "questionPlan": {
      "reason": "구간별 이차·일차함수 g에 대해 g(f(x))=x인 f가 존재할 조건(일대일대응)으로 자연수 a를 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "a>2일 때 a^2-9a+14<0(a=3,4,5,6)과 a<2일 때 a^2-9a+14>0(a=1)을 합해 19를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "경계 $a=2$와 이차식 $a^2-9a+14$를 새로 설정해 증가형($a=1$)과 감소형($a=3, 4, 5, 6$)을 모두 분류하게 했다.",
    "primaryMethod": "$x<0$의 이차항 계수 $a-2$의 부호에 따라 $x\\ge 0$의 일차항 계수 $a^2-9a+14$가 반대 부호여야 함을 세운다.",
    "decisiveStep": "$2<a<7$의 $3, 4, 5, 6$과 $a<2$의 $1$을 모두 더해 $19$를 구한다.",
    "crossConceptKeys": [
      "CC_QUAD_INEQUALITY",
      "CC_PIECEWISE_FUNC"
    ],
    "conditionKeys": [
      "COND_SURJECTIVE",
      "COND_BIJECTION"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-106",
    "problemTypeKey": "PT_ONE_TO_ONE_BIJECTION",
    "templateKey": "TPL_BIJECTION_JUDGMENT_CONDITION"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "서답형 3",
    "displayNo": "서답형 3",
    "sourceOrdinal": 20,
    "points": 6,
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
      "부분집합의 개수",
      "집합의 연산"
    ],
    "content": "[서답형 3] 전체집합 $U=\\{1, 2, 3, 4, 5, 6, 7, 8\\}$의 두 부분집합 $A=\\{1, 2, 3, 4, 5\\}$, $B=\\{3, 4, 5, 6, 7\\}$에 대하여 $(A\\cap B)\\cup X=X\\cap(A\\cup B)$를 만족시키는 $U$의 부분집합 $X$의 개수를 구하는 과정을 서술하시오. [6점]",
    "choices": [],
    "answer": "$16$",
    "solution": "등식 $(A\\cap B)\\cup X=X\\cap(A\\cup B)$에서\n좌변은 $X$를 포함하고 우변은 $X$에 포함되므로 $X\\subset X\\cap(A\\cup B)\\subset A\\cup B$이고,\n동시에 $A\\cap B\\subset(A\\cap B)\\cup X=X\\cap(A\\cup B)\\subset X$이다.\n따라서 $(A\\cap B)\\subset X\\subset(A\\cup B)$이어야 한다.\n$A\\cap B=\\{3, 4, 5\\}$, $A\\cup B=\\{1, 2, 3, 4, 5, 6, 7\\}$이므로\n집합 $X$는 $\\{1, 2, 3, 4, 5, 6, 7\\}$의 부분집합 중 $\\{3, 4, 5\\}$를 반드시 포함하는 집합이다.\n따라서 구하는 부분집합 $X$의 개수는 $2^{7-3}=2^4=16$이다.",
    "questionPlan": {
      "reason": "(A∩B)∪X=X∩(A∪B) 조건을 A∩B⊂X⊂A∪B로 해석해 부분집합 X의 개수를 구하는 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "포함 관계 {3,4,5}⊂X⊂{1,2,3,4,5,6,7}을 이끌어내어 2^(7-3)=16을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기존 $(A-B)\\cup X=X\\cup(B-A)$ 식을 $(A\\cap B)\\cup X=X\\cap(A\\cup B)$로 바꾸어 양쪽 포함 관계 $A\\cap B\\subset X\\subset A\\cup B$를 추론하게 했다.",
    "primaryMethod": "$(A\\cap B)\\cup X=X\\cap(A\\cup B)$가 $A\\cap B\\subset X\\subset A\\cup B$와 동치임을 보인다.",
    "decisiveStep": "$A\\cap B=\\{3, 4, 5\\}$와 $A\\cup B=\\{1, 2, 3, 4, 5, 6, 7\\}$로부터 개수 $2^{7-3}=16$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_ELEMENT_MEMBERSHIP"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-083",
    "problemTypeKey": "PT_SUBSET_COUNT",
    "templateKey": "TPL_SUBSET_COUNT_POWERSET_BASIC"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "서답형 4",
    "displayNo": "서답형 4",
    "sourceOrdinal": 21,
    "points": 7,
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
    "category": "명제",
    "tags": [
      "산술평균과 기하평균",
      "최솟값"
    ],
    "content": "[서답형 4] 두 양수 $a, b$에 대하여 $\\left(2a+\\dfrac{3}{b}\\right)\\left(\\dfrac{8}{a}+3b\\right)$는 $ab=m$일 때 최솟값 $n$을 갖는다. $m+n$의 값을 구하는 과정을 서술하시오. [7점]",
    "choices": [],
    "answer": "$51$",
    "solution": "주어진 식을 전개하면\n$$\\left(2a+\\dfrac{3}{b}\\right)\\left(\\dfrac{8}{a}+3b\\right)=16+6ab+\\dfrac{24}{ab}+9=25+6ab+\\dfrac{24}{ab}$$\n이다. $a>0, b>0$이므로 $6ab>0, \\dfrac{24}{ab}>0$이고, 산술평균과 기하평균의 관계에 의하여\n$$25+6ab+\\dfrac{24}{ab}\\ge 25+2\\sqrt{6ab\\cdot\\dfrac{24}{ab}}=25+2\\sqrt{144}=25+24=49$$\n이다. 이때 등호는 $6ab=\\dfrac{24}{ab}$, 즉 $(ab)^2=4$에서 $ab=2$ ($a>0, b>0$)일 때 성립한다.\n따라서 $m=2, n=49$이므로 $m+n=2+49=51$이다.",
    "questionPlan": {
      "reason": "두 양수 식의 곱을 전개한 뒤 산술·기하평균의 관계와 등호 성립 조건으로 m+n을 구하는 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "전개식 25+6ab+24/(ab)>=49와 등호 조건 ab=2로부터 m=2, n=49를 얻어 51을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대칭 계수 형태에서 비대칭 계수 $(2a+3/b)(8/a+3b)$로 바꾸어 전개 후 등호 조건 $ab=2$가 나오도록 설계했다.",
    "primaryMethod": "식을 전개해 $25+6ab+\\dfrac{24}{ab}$ 꼴로 정리한 뒤 산술-기하평균을 적용한다.",
    "decisiveStep": "등호 조건 $6ab=\\dfrac{24}{ab}$에서 $m=2$, 최솟값 $n=49$를 구해 합 $51$을 얻는다.",
    "crossConceptKeys": [
      "CC_AM_GM"
    ],
    "conditionKeys": [
      "COND_POSITIVE_VARS"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-099",
    "problemTypeKey": "PT_ABSOLUTE_INEQUALITY_PROOF",
    "templateKey": null
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "서답형 5",
    "displayNo": "서답형 5",
    "sourceOrdinal": 22,
    "points": 7,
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
      "역함수의 그래프",
      "이차방정식의 판별식"
    ],
    "content": "[서답형 5] 집합 $\\{x\\mid x\\ge 3\\}$에서 정의된 함수 $f(x)=x^2-6x+k$에 대하여 $y=f(x)$의 그래프와 그 역함수 $y=f^{-1}(x)$의 그래프가 서로 다른 두 점에서 만나도록 하는 실수 $k$의 값의 범위를 구하는 과정을 서술하시오. [7점]",
    "choices": [],
    "answer": "$12\\le k<\\dfrac{49}{4}$",
    "solution": "정의역 $\\{x\\mid x\\ge 3\\}$에서 이차함수 $f(x)=(x-3)^2+k-9$는 증가하므로, 함수 $y=f(x)$의 그래프와 역함수 $y=f^{-1}(x)$의 그래프의 교점은 $y=f(x)$와 직선 $y=x$의 교점과 같다.\n즉, 이차방정식 $x^2-6x+k=x$, 즉 $x^2-7x+k=0$이 $x\\ge 3$에서 서로 다른 두 실근을 가져야 한다.\n$h(x)=x^2-7x+k=\\left(x-\\dfrac{7}{2}\\right)^2+k-\\dfrac{49}{4}$이라 하면\n(1) 판별식 $D=49-4k>0 \\implies k<\\dfrac{49}{4}$\n(2) 축의 방정식 $x=\\dfrac{7}{2}>3$ (성립)\n(3) 경계 함숫값 $h(3)=9-21+k=k-12\\ge 0 \\implies k\\ge 12$\n따라서 구하는 실수 $k$의 값의 범위는 $12\\le k<\\dfrac{49}{4}$이다.",
    "questionPlan": {
      "reason": "증가하는 이차함수와 역함수의 두 교점 조건을 x>=3에서의 근의 분리로 푸는 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "x^2-7x+k=0의 판별식 D>0(k<49/4)과 경계값 h(3)>=0(k>=12)를 연립해 12<=k<49/4를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정의역을 $x\\ge 3$, 함수식을 $x^2-6x+k$로 이동해 경계 $h(3)\\ge 0$과 판별식 조건을 적용하게 했다.",
    "primaryMethod": "$f$가 $x\\ge 3$에서 증가하므로 $f(x)=x$가 $x\\ge 3$에서 서로 다른 두 실근을 가질 조건으로 바꾼다.",
    "decisiveStep": "판별식 $D=49-4k>0$과 경계값 $h(3)=k-12\\ge 0$을 연립한다.",
    "crossConceptKeys": [
      "CC_QUAD_ROOT_LOC",
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_DISTINCT_ROOTS",
      "COND_DOMAIN_BOUNDS"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-105",
    "problemTypeKey": "PT_INVERSE_GRAPH",
    "templateKey": "TPL_INVERSE_GRAPH_GEOMETRY"
  }
];
