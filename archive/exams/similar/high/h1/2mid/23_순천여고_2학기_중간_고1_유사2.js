window.examTitle = "23_순천여고_2학기_중간_고1_유사2";
window.examDisplayTitle = "2023 순천여고 2학기 중간고사 고1 수학 유사2";
window.examMeta = {
  "stem": "23_순천여고_2학기_중간_고1_유사2",
  "sourceArchiveFile": "original/high/h1/2mid/23_순천여고_2학기_중간_고1_기출.js",
  "examFolder": "2mid",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 23,
  "totalScore": 100.0,
  "ans_seq": [
    4,
    4,
    1,
    1,
    2,
    5,
    4,
    4,
    5,
    3,
    2,
    5,
    1,
    3,
    1,
    3,
    5,
    3,
    2,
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
    "category": "집합",
    "tags": [
      "부분집합",
      "미지수 결정"
    ],
    "content": "두 집합 $A=\\{2, a, b+2\\}$, $B=\\{2, 6, b\\}$에 대하여 $A-B=\\varnothing$일 때, 가능한 모든 $a+b$의 값의 합은? [3.6점]",
    "choices": [
      "$16$",
      "$20$",
      "$24$",
      "$26$",
      "$30$"
    ],
    "answer": "④",
    "solution": "$A-B=\\varnothing$이므로 $A\\subset B$이다. $b+2\\in A\\subset B$이고 $b+2\\ne b$이므로 $b+2=2$ 또는 $b+2=6$이다.\n(1) $b+2=2$, 즉 $b=0$일 때: $B=\\{2, 6, 0\\}$이고 $A=\\{2, a, 2\\}\\subset B$이므로 $a\\in\\{0, 2, 6\\}$이다. 이때 $a+b$의 값은 $0, 2, 6$이다.\n(2) $b+2=6$, 즉 $b=4$일 때: $B=\\{2, 6, 4\\}$이고 $A=\\{2, a, 6\\}\\subset B$이므로 $a\\in\\{2, 4, 6\\}$이다. 이때 $a+b$의 값은 $6, 8, 10$이다.\n따라서 가능한 모든 $a+b$의 값은 $0, 2, 6, 8, 10$이므로 그 합은\n$$0+2+6+8+10=26$$",
    "questionPlan": {
      "reason": "차집합이 공집합인 조건 A-B=∅에서 가능한 모든 a+b 값의 합을 구하는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "b+2의 값으로 b=0, 4 두 경우를 나누어 중복된 6을 제외한 다섯 값을 합하는 순수 논리 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "가능한 $a+b$ 값을 나열하던 복수정답형에서 중복을 제외하고 총합을 구하는 단답 선택형으로 발전시켰다.",
    "primaryMethod": "$A\\subset B$에서 $b+2=2$ 또는 $b+2=6$으로 경우를 나눈다.",
    "decisiveStep": "가능한 $a+b$ 값 $0, 2, 6, 8, 10$을 모두 더해 $26$을 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-085",
    "problemTypeKey": "PT_SET_INCLUSION",
    "templateKey": "TPL_INCLUSION_PARAMETER"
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
    "standardUnitKey": "H15-SB-01",
    "subUnitKey": "H15-SB-01-SET_BASIC",
    "conceptClusterKey": "H15-SB-01-SET_BASIC",
    "category": "집합",
    "tags": [
      "원소와 부분집합",
      "기호 판별"
    ],
    "content": "전체집합 $U=\\{\\varnothing, 1, \\{2, 3\\}\\}$일 때, 다음 중 옳은 것은? [3.7점]",
    "choices": [
      "$\\{2, 3\\}\\subset U$",
      "$2\\in U$",
      "$\\{\\varnothing\\}\\in U$",
      "$\\{\\varnothing, \\{2, 3\\}\\}\\subset U$",
      "$n(U)=4$"
    ],
    "answer": "④",
    "solution": "전체집합 $U$의 원소는 $\\varnothing$, $1$, $\\{2, 3\\}$의 $3$개이다.\n① $\\{2, 3\\}$은 $U$의 원소이므로 $\\{2, 3\\}\\in U$이고, $2\\notin U$이므로 $\\{2, 3\\}\\not\\subset U$이다.\n② $2\\notin U$이다.\n③ $\\{\\varnothing\\}$은 $U$의 원소가 아니므로 $\\{\\varnothing\\}\\subset U$이다.\n④ $\\varnothing\\in U$이고 $\\{2, 3\\}\\in U$이므로 $\\{\\varnothing, \\{2, 3\\}\\}\\subset U$는 옳다.\n⑤ $n(U)=3$이다.\n따라서 옳은 것은 ④이다.",
    "questionPlan": {
      "reason": "공집합과 집합을 원소로 갖는 전체집합에서 원소·부분집합 기호와 원소 개수의 참·거짓을 판별하는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "U의 원소 3개를 확인해 ④만 옳은 포함관계임을 보이는 순수 논리 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "옳지 않은 것 고르기에서 옳은 것 고르기로 극성을 전환하고 원소 개수 선지를 추가했다.",
    "primaryMethod": "$U$의 원소가 $\\varnothing, 1, \\{2, 3\\}$의 $3$개임을 확인한다.",
    "decisiveStep": "$\\varnothing\\in U$이고 $\\{2, 3\\}\\in U$이므로 $\\{\\varnothing, \\{2, 3\\}\\}\\subset U$가 옳음을 판별한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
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
    "content": "실수 전체의 집합에서 정의된 두 함수 $f, g$에 대하여 $f$는 항등함수이고 $g$는 상수함수이다. $f(g(1))+g(f(4))=10$일 때, $f(6)+g(2)$의 값은? [3.7점]",
    "choices": [
      "$11$",
      "$10$",
      "$9$",
      "$8$",
      "$7$"
    ],
    "answer": "①",
    "solution": "$f$는 항등함수이므로 모든 실수 $x$에 대하여 $f(x)=x$이고,\n$g$는 상수함수이므로 $g(x)=c$ ($c$는 상수)라 놓을 수 있다.\n주어진 조건 $f(g(1))+g(f(4))=10$에서\n$$f(c)+g(4)=c+c=2c=10 \\implies c=5$$\n따라서 $f(6)+g(2)=6+5=11$이다.",
    "questionPlan": {
      "reason": "항등함수와 상수함수의 합성 조건식에서 상수함수의 함숫값을 결정한 뒤 함숫값 합을 구하는 순수 함수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "f(x)=x와 g(x)=c를 합성식에 대입해 2c=10에서 c=5를 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 등식 $f(3)=g(2)$에서 합성식 $f(g(1))+g(f(4))=10$으로 상수함수 값을 구하게 했다.",
    "primaryMethod": "$f(x)=x$와 $g(x)=c$를 $f(g(1))+g(f(4))=10$에 대입한다.",
    "decisiveStep": "$2c=10$에서 $c=5$를 구해 $f(6)+g(2)=6+5=11$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-107",
    "problemTypeKey": "PT_SPECIAL_FUNCTION_PROPERTIES",
    "templateKey": "TPL_SPECIAL_FUNCTION_DIRECT"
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
    "subUnitKey": "H15-SB-03-COMPOSITE_FUNCTION",
    "conceptClusterKey": "H15-SB-03-COMPOSITE_FUNCTION",
    "category": "함수",
    "tags": [
      "합성함수",
      "역함수"
    ],
    "content": "집합 $X=\\{1, 2, 3, 4\\}$에 대하여 함수 $f: X\\to X$가 $f(1)=3$, $f(2)=1$, $f(3)=4$, $f(4)=2$로 정의될 때, $(f\\circ f\\circ f)(1)+(f^{-1}\\circ f^{-1})(3)+(f\\circ f)^{-1}(4)$의 값은? [3.8점]",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "①",
    "solution": "(1) $(f\\circ f\\circ f)(1)=f(f(f(1)))=f(f(3))=f(4)=2$\n(2) $f(1)=3$, $f(2)=1$이므로 $f^{-1}(3)=1$, $f^{-1}(1)=2$이다. 따라서 $(f^{-1}\\circ f^{-1})(3)=f^{-1}(1)=2$\n(3) $(f\\circ f)^{-1}(4)=f^{-1}(f^{-1}(4))$에서 $f(3)=4$, $f(1)=3$이므로 $f^{-1}(4)=3$, $f^{-1}(3)=1$이다. 따라서 $(f\\circ f)^{-1}(4)=1$\n그러므로 구하는 값은 $2+2+1=5$이다.",
    "questionPlan": {
      "reason": "일대일대응의 대응 조건에서 3중 합성함수와 역함수의 합성을 계산하는 순수 함수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "대응표를 정방향·역방향으로 따라가 세 항 2, 2, 1을 구해 더하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "2중 합성을 3중 합성 $(f\\circ f\\circ f)(1)$과 역함수 합성 $(f^{-1}\\circ f^{-1})(3)$으로 확장했다.",
    "primaryMethod": "$f(1)=3, f(3)=4, f(4)=2$와 그 역방향 대응 $f^{-1}$을 차례로 적용한다.",
    "decisiveStep": "세 항의 값 $2, 2, 1$을 더해 $5$를 얻는다.",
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
    "standardUnitKey": "H15-SB-02",
    "subUnitKey": "H15-SB-02-PROPOSITION_BASIC",
    "conceptClusterKey": "H15-SB-02-PROPOSITION_BASIC",
    "category": "명제",
    "tags": [
      "명제의 역과 대우",
      "반례"
    ],
    "content": "다음 명제 중 대우는 거짓이지만 역은 참인 것은? (단, $x, y$는 실수이다.) [3.8점]",
    "choices": [
      "$x=1$이면 $x^2=1$이다.",
      "$x^2=9$이면 $x=3$이다.",
      "$x>0$이고 $y>0$이면 $xy>0$이다.",
      "$x>y$이면 $x^2>y^2$이다.",
      "$x^2+y^2=0$이면 $x=0$이고 $y=0$이다."
    ],
    "answer": "②",
    "solution": "대우가 거짓임은 원래의 명제가 거짓임과 같다.\n① 원명제가 참이므로 대우도 참이다.\n② 원명제는 $x=-3$일 때 거짓이므로 대우가 거짓이다. 반면 역 ‘$x=3$이면 $x^2=9$이다’는 참이다.\n③ 원명제가 참이므로 대우도 참이다.\n④ 원명제는 $x=1, y=-2$일 때 거짓이고, 역도 $x=-2, y=1$일 때 거짓이다.\n⑤ 원명제가 참이므로 대우도 참이다.\n따라서 대우는 거짓이지만 역은 참인 것은 ②이다.",
    "questionPlan": {
      "reason": "대우는 거짓(즉 원명제가 거짓)이고 역은 참인 명제를 가려내는 순수 명제 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "원명제 거짓과 대우 거짓의 동치를 이용해 ②의 반례 x=-3과 역의 참을 확인하는 순수 논리 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 대우 참 판별에서 대우는 거짓이지만 역은 참인 명제 판별로 복합 논리 조건을 부여했다.",
    "primaryMethod": "대우가 거짓이므로 원명제가 거짓인 보기 중 역이 참인 것을 고른다.",
    "decisiveStep": "②의 원명제는 $x=-3$으로 거짓이고 역은 참임을 확인한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-095",
    "problemTypeKey": "PT_PROPOSITION_TRANSFORM",
    "templateKey": "TPL_CONVERSE_CONTRAPOSITIVE_CONSTRUCTION"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 3.9,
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
      "역함수의 존재 조건",
      "일차함수"
    ],
    "content": "두 집합 $X=\\{x\\mid -1\\le x\\le 3\\}$, $Y=\\{y\\mid 2\\le y\\le 10\\}$에 대하여 $X$에서 $Y$로의 함수 $f(x)=ax+b$가 역함수를 가질 때, $a^2+b^2$의 값은? (단, $a<0$이다.) [3.9점]",
    "choices": [
      "$20$",
      "$36$",
      "$40$",
      "$52$",
      "$68$"
    ],
    "answer": "⑤",
    "solution": "함수 $f$가 역함수를 가지려면 일대일대응이어야 한다.\n$a<0$이므로 $f(x)=ax+b$는 감소하는 일차함수이고, 따라서 정의역의 양 끝 값에서\n$$f(-1)=10,\\quad f(3)=2$$\n이어야 한다. 즉 $-a+b=10$, $3a+b=2$를 연립하면\n$4a=-8 \\implies a=-2$, $b=8$이다.\n따라서 $a^2+b^2=(-2)^2+8^2=4+64=68$이다.",
    "questionPlan": {
      "reason": "정의역과 공역이 서로 다른 구간일 때 감소 일차함수가 역함수를 가질 조건으로 계수를 구하는 순수 함수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "일대일대응과 a<0에서 f(-1)=10, f(3)=2를 연립해 a=-2, b=8을 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$X\\to X$ 자기 대응을 서로 다른 구간 $X\\to Y$ 대응으로 일반화해 공역 경계 대응을 묻게 했다.",
    "primaryMethod": "역함수가 존재하므로 일대일대응이고 $a<0$이므로 $f(-1)=10, f(3)=2$를 연립한다.",
    "decisiveStep": "$a=-2, b=8$을 구해 $a^2+b^2=68$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NEG_SLOPE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-104",
    "problemTypeKey": "PT_INVERSE_VALUE",
    "templateKey": "TPL_INVERSE_FUNCTION_FORM"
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
    "standardUnitKey": "H15-SB-02",
    "subUnitKey": "H15-SB-02-PROPOSITION_BASIC",
    "conceptClusterKey": "H15-SB-02-PROPOSITION_BASIC",
    "category": "명제",
    "tags": [
      "진리집합",
      "명제의 대우"
    ],
    "content": "전체집합 $U$에서 정의된 두 조건 $p, q$의 진리집합을 각각 $P, Q$라 하자. $(P\\cup Q)\\cap P^C=\\varnothing$이 성립할 때, 다음 명제 중 항상 참인 것은? [3.9점]",
    "choices": [
      "$p\\to q$",
      "$p\\to\\sim q$",
      "$\\sim p\\to q$",
      "$\\sim p\\to\\sim q$",
      "$p\\leftrightarrow\\sim q$"
    ],
    "answer": "④",
    "solution": "$(P\\cup Q)\\cap P^C=(P\\cap P^C)\\cup(Q\\cap P^C)=\\varnothing\\cup(Q-P)=Q-P=\\varnothing$\n이므로 $Q\\subset P$이다.\n따라서 명제 $q\\to p$가 참이고, 그 대우인 $\\sim p\\to\\sim q$ ($P^C\\subset Q^C$)도 항상 참이다.",
    "questionPlan": {
      "reason": "진리집합 연산식 (P∪Q)∩P^C=∅으로부터 포함관계 Q⊂P와 항상 참인 대우 명제를 찾는 순수 명제 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "분배법칙으로 Q-P=∅, 즉 Q⊂P를 얻어 대우 명제 ~p→~q가 참임을 보이는 순수 논리 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합집합 전체 등식 조건을 교집합 공집합 조건 $(P\\cup Q)\\cap P^C=\\varnothing$으로 바꾸고 대우 명제 $\\sim p\\to\\sim q$를 찾게 했다.",
    "primaryMethod": "분배법칙으로 $(P\\cup Q)\\cap P^C=Q-P=\\varnothing$, 즉 $Q\\subset P$를 도출한다.",
    "decisiveStep": "$q\\to p$의 대우 $\\sim p\\to\\sim q$가 항상 참임을 선택한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-095",
    "problemTypeKey": "PT_PROPOSITION_TRANSFORM",
    "templateKey": "TPL_CONVERSE_CONTRAPOSITIVE_CONSTRUCTION"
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
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-02",
    "subUnitKey": "H15-SB-02-NECESSARY_SUFFICIENT",
    "conceptClusterKey": "H15-SB-02-NECESSARY_SUFFICIENT",
    "category": "명제",
    "tags": [
      "절댓값 부등식",
      "이차부등식"
    ],
    "content": "실수 $x$에 대하여 두 조건 $p: |x-a|\\ge 3$, $q: x^2-3x-18\\le 0$일 때, 명제 $\\sim p\\to q$가 참이 되도록 하는 정수 $a$의 개수는? [4.0점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "④",
    "solution": "두 조건 $\\sim p$, $q$의 진리집합을 각각 $P^C$, $Q$라 하면\n$\\sim p: |x-a|<3 \\iff a-3<x<a+3$\n$q: (x+3)(x-6)\\le 0 \\iff -3\\le x\\le 6$\n이다. 명제 $\\sim p\\to q$가 참이 되려면 $P^C\\subset Q$이어야 하므로\n$$-3\\le a-3 \\quad \\text{이고} \\quad a+3\\le 6$$\n이어야 한다. 따라서 $0\\le a\\le 3$이므로 정수 $a$는 $0, 1, 2, 3$의 $4$개이다.",
    "questionPlan": {
      "reason": "열린구간 ~p가 닫힌구간 q에 포함되도록 하는 정수 매개변수 a의 개수를 구하는 순수 명제·부등식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "열린구간 (a-3, a+3)이 닫힌구간 [-3, 6]에 포함될 등호 포함 경계 조건을 풀어 정수 4개를 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "열린구간 $Q$ 대신 닫힌구간 $Q=[-3, 6]$과 열린구간 $P^C=(a-3, a+3)$의 경계 등호 포함 여부를 판별하게 했다.",
    "primaryMethod": "$P^C=(a-3, a+3)$이 $Q=[-3, 6]$에 포함될 조건 $-3\\le a-3$, $a+3\\le 6$을 세운다.",
    "decisiveStep": "$0\\le a\\le 3$에서 정수 $4$개를 구한다.",
    "crossConceptKeys": [
      "CC_QUAD_INEQ",
      "CC_ABS_INEQ"
    ],
    "conditionKeys": [],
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
      "대우를 이용한 증명",
      "부등식"
    ],
    "content": "명제 ‘실수 $x, y$에 대하여 $xy+6<2x+3y$이면 $x<3$ 또는 $y<2$이다.’를 대우를 이용하여 증명하는 과정에서 (가), (나), (다)에 알맞은 것은? [4.0점]<br>주어진 명제의 대우는 ‘(가)이면 $xy+6\\ge 2x+3y$이다.’이다.<br>$xy+6-(2x+3y)=$(나)$(y-2)$이고, (가)이면 이 값은 (다) $0$이다.",
    "choices": [
      "$x\\ge 3$ 또는 $y\\ge 2$, $x-3$, $\\ge$",
      "$x>3$이고 $y>2$, $x-3$, $>$",
      "$x\\ge 3$이고 $y\\ge 2$, $3-x$, $\\ge$",
      "$x\\ge 3$ 또는 $y\\ge 2$, $y-2$, $\\le$",
      "$x\\ge 3$이고 $y\\ge 2$, $x-3$, $\\ge$"
    ],
    "answer": "⑤",
    "solution": "결론 ‘$x<3$ 또는 $y<2$’의 부정은 ‘$x\\ge 3$이고 $y\\ge 2$’이므로 (가)는 ‘$x\\ge 3$이고 $y\\ge 2$’이다.\n또한\n$$xy+6-(2x+3y)=x(y-2)-3(y-2)=(x-3)(y-2)$$\n이므로 (나)는 $x-3$이다.\n$x\\ge 3$이고 $y\\ge 2$이면 $x-3\\ge 0$, $y-2\\ge 0$이므로 $(x-3)(y-2)\\ge 0$이다. 따라서 (다)는 $\\ge$이다.",
    "questionPlan": {
      "reason": "비대칭 인수분해 (x-3)(y-2)가 나타나는 명제의 대우 증명 빈칸을 채우는 순수 논리·수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "‘또는’의 부정 ‘이고’와 인수분해 (x-3)(y-2)>=0으로 세 빈칸을 확정하는 순수 논리 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대칭 계수 구조를 비대칭 계수 $2x+3y$와 부등호 $<\\to\\ge$ 반전으로 재구성해 인수분해를 새로 하게 했다.",
    "primaryMethod": "‘$x<3$ 또는 $y<2$’를 부정해 (가)를 구하고 $xy+6-2x-3y$를 인수분해한다.",
    "decisiveStep": "$(x-3)(y-2)\\ge 0$에서 (나) $x-3$, (다) $\\ge$를 결정한다.",
    "crossConceptKeys": [
      "CC_FACTORIZATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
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
    "points": 4.0,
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
      "이차부등식",
      "합집합과 교집합"
    ],
    "content": "실수 전체의 집합 $\\mathbb{R}$의 두 부분집합 $A=\\{x\\mid x^2+ax+b\\le 0\\}$, $B=\\{x\\mid x^2-3x-10>0\\}$이 $A\\cup B=\\mathbb{R}$, $A\\cap B=\\{x\\mid -3\\le x<-2\\}$를 모두 만족시킬 때, $a+b$의 값은? [4.0점]",
    "choices": [
      "$-13$",
      "$-15$",
      "$-17$",
      "$-19$",
      "$-21$"
    ],
    "answer": "③",
    "solution": "$B=\\{x\\mid (x+2)(x-5)>0\\}=\\{x\\mid x<-2\\text{ 또는 }x>5\\}$이다.\n$A\\cup B=\\mathbb{R}$이려면 집합 $A$는 구간 $[-2, 5]$를 포함해야 하고, 동시에 $A\\cap B=\\{x\\mid -3\\le x<-2\\}$이므로\n$$A=\\{x\\mid -3\\le x\\le 5\\}$$\n이다. 따라서 이차부등식 $(x+3)(x-5)\\le 0$, 즉 $x^2-2x-15\\le 0$에서 $a=-2$, $b=-15$이다.\n그러므로 $a+b=-2+(-15)=-17$이다.",
    "questionPlan": {
      "reason": "두 이차부등식 해집합의 합집합과 교집합 조건으로부터 미지 이차부등식의 계수 합을 구하는 순수 집합·부등식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "B의 해집합과 수직선 조건으로 A=[-3, 5]를 역추적해 x^2-2x-15<=0의 계수를 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "미지 계수 집합을 $B$에서 $A$로 옮기고 구하는 값도 $a-b$에서 $a+b$로 전환했다.",
    "primaryMethod": "$B=\\{x\\mid x<-2\\text{ 또는 }x>5\\}$와 합·교집합 조건으로 $A=\\{x\\mid -3\\le x\\le 5\\}$를 결정한다.",
    "decisiveStep": "$(x+3)(x-5)=x^2-2x-15\\le 0$에서 $a=-2, b=-15$, $a+b=-17$을 구한다.",
    "crossConceptKeys": [
      "CC_QUAD_INEQ"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-091",
    "problemTypeKey": "PT_SET_OPERATION_LAW",
    "templateKey": "TPL_OPERATION_LAW_JUDGMENT"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-DISCRIMINANT",
    "conceptClusterKey": "H15-SA-05-DISCRIMINANT",
    "category": "방정식과 부등식",
    "tags": [
      "이차방정식의 판별식",
      "정수해 개수"
    ],
    "content": "$x$에 대한 이차방정식 $x^2-2ax+2a^2-6a+5=0$이 서로 다른 두 실근을 갖도록 하는 정수 $a$의 개수는? [4.0점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "②",
    "solution": "이차방정식 $x^2-2ax+2a^2-6a+5=0$이 서로 다른 두 실근을 가지려면 판별식 $D>0$이어야 한다.\n$$\\dfrac{D}{4}=(-a)^2-(2a^2-6a+5)=-a^2+6a-5>0$$\n$$a^2-6a+5=(a-1)(a-5)<0 \\implies 1<a<5$$\n따라서 정수 $a$는 $2, 3, 4$의 $3$개이다.",
    "questionPlan": {
      "reason": "이차방정식이 서로 다른 두 실근을 가질 판별식 부등식에서 정수 계수 개수를 구하는 순수 방정식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "짝수 판별식 D/4>0을 정리해 (a-1)(a-5)<0의 정수 해 3개를 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실근 최솟값 구하기에서 서로 다른 두 실근($D>0$)을 만족시키는 정수 $a$의 개수 구하기로 전환했다.",
    "primaryMethod": "판별식 $\\dfrac{D}{4}=-a^2+6a-5>0$을 세운다.",
    "decisiveStep": "$1<a<5$에서 정수 $2, 3, 4$ ($3$개)를 센다.",
    "crossConceptKeys": [
      "CC_QUAD_INEQ"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-028",
    "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
    "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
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
      "역함수",
      "합성함수"
    ],
    "content": "함수 $f$가 $f\\left(\\dfrac{3x+1}{2}\\right)=6x-7$을 만족시킬 때, $(g\\circ f)(x)=x$를 만족시키는 함수 $g(x)$에 대하여 $g(5)$의 값은? [4.0점]",
    "choices": [
      "$\\dfrac{3}{2}$",
      "$2$",
      "$\\dfrac{5}{2}$",
      "$3$",
      "$\\dfrac{7}{2}$"
    ],
    "answer": "⑤",
    "solution": "$(g\\circ f)(x)=x$이므로 $g=f^{-1}$이다.\n따라서 $g(5)=k$라 하면 $f(k)=5$이다.\n주어진 식 $f\\left(\\dfrac{3x+1}{2}\\right)=6x-7$에서 우변이 $5$가 되도록 하는 $x$의 값을 구하면\n$$6x-7=5 \\implies 6x=12 \\implies x=2$$\n이다. 이를 좌변에 대입하면 $f\\left(\\dfrac{3(2)+1}{2}\\right)=f\\left(\\dfrac{7}{2}\\right)=5$이므로\n$$g(5)=\\dfrac{7}{2}$$",
    "questionPlan": {
      "reason": "합성식 g∘f=I로부터 g가 f의 역함수임을 파악해 직접 대입으로 g(5)를 구하는 순수 함수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "우변 6x-7=5를 만족하는 x=2를 찾아 괄호 안의 값 (3x+1)/2=7/2를 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$(f\\circ g)(x)=x$를 $(g\\circ f)(x)=x$로 바꾸고 괄호 안 분수식 부호를 양수로 전환했다.",
    "primaryMethod": "$(g\\circ f)(x)=x$에서 $g=f^{-1}$임을 알고 $6x-7=5$가 되는 $x=2$를 찾는다.",
    "decisiveStep": "$\\dfrac{3(2)+1}{2}=\\dfrac{7}{2}$에서 $g(5)=\\dfrac{7}{2}$을 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-104",
    "problemTypeKey": "PT_INVERSE_VALUE",
    "templateKey": "TPL_INVERSE_FUNCTION_FORM"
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
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-INTERSECTION",
    "conceptClusterKey": "H15-SA-11-INTERSECTION",
    "category": "도형의 방정식",
    "tags": [
      "원과 직선의 위치관계",
      "집합의 교집합"
    ],
    "content": "집합 $A=\\{(x, y)\\mid y=m(x+2)-1\\}$ ($m$은 실수)이고, 집합 $B=\\{(x, y)\\mid (x-1)^2+(y+2)^2=5\\}$일 때, $n(A\\cap B)=2$를 만족시키는 $m$의 범위가 $a<m<b$이다. 이때 $ab$의 값은? (단, $x, y$는 실수이다.) [4.1점]",
    "choices": [
      "$-1$",
      "$-\\dfrac{1}{2}$",
      "$0$",
      "$\\dfrac{1}{2}$",
      "$1$"
    ],
    "answer": "①",
    "solution": "$n(A\\cap B)=2$는 직선 $mx-y+2m-1=0$과 원 $(x-1)^2+(y+2)^2=5$가 서로 다른 두 점에서 만남을 뜻한다.\n원의 중심 $(1, -2)$와 직선 사이의 거리 $d$가 반지름의 길이 $\\sqrt{5}$보다 작아야 하므로\n$$d=\\dfrac{|m(1)-(-2)+2m-1|}{\\sqrt{m^2+1}}=\\dfrac{|3m+1|}{\\sqrt{m^2+1}}<\\sqrt{5}$$\n양변을 제곱하여 정리하면\n$$(3m+1)^2<5(m^2+1) \\implies 9m^2+6m+1<5m^2+5$$\n$$4m^2+6m-4<0 \\implies 2m^2+3m-2=(2m-1)(m+2)<0$$\n따라서 $-2<m<\\dfrac{1}{2}$이므로 $a=-2$, $b=\\dfrac{1}{2}$이다.\n그러므로 $ab=(-2)\\times\\dfrac{1}{2}=-1$이다.",
    "questionPlan": {
      "reason": "직선과 원의 교점이 2개인 조건을 점과 직선 사이의 거리 부등식으로 풀어 기울기 범위 곱을 구하는 순수 도형 방정식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "중심 (1,-2)에서 직선까지 거리 d<√5를 제곱해 (2m-1)(m+2)<0을 푸는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원 중심을 원점에서 $(1, -2)$로 옮기고 구하는 값을 $a+b$에서 $ab$로 전환했다.",
    "primaryMethod": "중심 $(1, -2)$와 직선 $mx-y+2m-1=0$ 사이의 거리가 $\\sqrt{5}$ 미만인 식을 세운다.",
    "decisiveStep": "$(2m-1)(m+2)<0$에서 $-2<m<\\dfrac{1}{2}$, $ab=-1$을 구한다.",
    "crossConceptKeys": [
      "CC_POINT_LINE_DIST",
      "CC_QUAD_INEQ"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-068",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_INTERSECTION_COUNT"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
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
    "category": "집합",
    "tags": [
      "배수 집합",
      "부분집합의 개수"
    ],
    "content": "전체집합 $U=\\{1, 2, \\ldots, 30\\}$의 부분집합 $B_n$을 $n$의 배수인 $U$의 원소 전체의 집합이라 하자. $B_5\\cap X=X$, $B_2\\cap X\\ne\\varnothing$을 모두 만족시키는 $U$의 부분집합 $X$의 개수는? (단, $n\\in U$) [4.1점]",
    "choices": [
      "$48$",
      "$52$",
      "$56$",
      "$60$",
      "$63$"
    ],
    "answer": "③",
    "solution": "$B_5=\\{5, 10, 15, 20, 25, 30\\}$ ($6$개)이다.\n$B_5\\cap X=X$이므로 $X\\subset B_5$이다.\n또한 $B_2\\cap X\\ne\\varnothing$이므로 집합 $X$는 $B_5$의 짝수 원소 $\\{10, 20, 30\\}$ 중 적어도 하나를 포함해야 한다.\n따라서 $B_5$의 전체 부분집합 $2^6=64$개에서 홀수 원소 $\\{5, 15, 25\\}$로만 이루어진 부분집합 $2^3=8$개를 제외하면\n$$64-8=56$$",
    "questionPlan": {
      "reason": "배수 집합 B5의 부분집합 중 B2와 서로소가 아닌 부분집합의 개수를 여사건으로 구하는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "B5∩X=X를 X⊂B5로 해석하고 전체 2^6개에서 홀수만 포함한 2^3개를 빼는 순수 조합·집합 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합집합 조건 $B_4\\cup X=B_4$를 교집합 조건 $B_5\\cap X=X$로 바꾸고 전체집합을 $30$까지 확장했다.",
    "primaryMethod": "$B_5\\cap X=X\\iff X\\subset B_5$와 $B_2\\cap X\\ne\\varnothing$을 여사건으로 처리한다.",
    "decisiveStep": "$2^6-2^3=56$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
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
    "points": 4.1,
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
    "content": "전체집합 $U$의 공집합이 아닌 세 부분집합 $P, Q, R$이 각각 조건 $p, q, r$의 진리집합이다. $p$는 $\\sim q$이기 위한 충분조건이고, $r$은 $q$이기 위한 필요조건일 때, &lt;보기&gt;에서 항상 옳은 것만을 있는 대로 고른 것은? [4.1점]<br>ㄱ. $P\\cap Q=\\varnothing$<br>ㄴ. $Q-R=\\varnothing$<br>ㄷ. $P\\subset R$<br>ㄹ. $P^C\\cup R=U$",
    "choices": [
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄷ, ㄹ",
      "ㄱ, ㄹ",
      "ㄱ, ㄴ, ㄹ"
    ],
    "answer": "①",
    "solution": "$p$는 $\\sim q$이기 위한 충분조건이므로 $P\\subset Q^C$, 즉 $P\\cap Q=\\varnothing$이다.\n$r$은 $q$이기 위한 필요조건이므로 $Q\\subset R$이다.\nㄱ. $P\\subset Q^C$이므로 $P\\cap Q=\\varnothing$은 참이다.\nㄴ. $Q\\subset R$이므로 $Q-R=\\varnothing$은 참이다.\nㄷ, ㄹ. $U=\\{1,2,3\\}$, $P=\\{1\\}$, $Q=\\{2\\}$, $R=\\{2,3\\}$이면 두 조건을 만족하지만 $1\\notin R$이고 $P^C\\cup R=\\{2,3\\}\\ne U$이다.\n따라서 항상 옳은 것은 ㄱ, ㄴ이다.",
    "questionPlan": {
      "reason": "부정 조건이 포함된 충분·필요조건을 진리집합 포함관계로 바꾸어 집합 등식의 참·거짓을 판별하는 순수 명제 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "P⊂Q^C와 Q⊂R로부터 ㄱ, ㄴ이 참이고 P⊂R이 보장되지 않음을 밝히는 순수 논리 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$p\\Rightarrow \\sim q$와 $q\\Rightarrow r$의 교차 구조로 바꾸어 $P\\cap Q=\\varnothing$과 $Q-R=\\varnothing$을 판별하게 했다.",
    "primaryMethod": "$P\\subset Q^C$와 $Q\\subset R$로부터 성립하는 포함관계를 찾는다.",
    "decisiveStep": "ㄱ($P\\cap Q=\\varnothing$)과 ㄴ($Q-R=\\varnothing$)만 항상 참임을 판별한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONEMPTY_SUBSET"
    ],
    "integrationPattern": "CASE_BRANCH",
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
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-COORDINATE_METRIC",
    "conceptClusterKey": "H15-SA-09-COORDINATE_METRIC",
    "category": "부등식",
    "tags": [
      "코시-슈바르츠 부등식",
      "선분의 길이"
    ],
    "content": "좌표평면에서 직선 $3x+4y=24$ 위의 제$1$사분면의 점을 $P$, 이 직선이 $x$축, $y$축과 만나는 점을 각각 $A, B$라 하자. 두 선분 $AP, BP$의 길이를 각각 $l_1, l_2$라 할 때, $l_1^2+l_2^2$의 최솟값은? [4.1점]",
    "choices": [
      "$25$",
      "$40$",
      "$50$",
      "$64$",
      "$100$"
    ],
    "answer": "③",
    "solution": "직선 $3x+4y=24$의 $x$절편은 $A(8, 0)$, $y$절편은 $B(0, 6)$이므로 선분 $AB$의 길이는\n$$\\overline{AB}=\\sqrt{8^2+6^2}=10$$\n이다. 점 $P$는 선분 $AB$ 위의 점이므로 $l_1+l_2=\\overline{AB}=10$ ($l_1>0, l_2>0$)이다.\n코시-슈바르츠 부등식에 의하여\n$$(1^2+1^2)(l_1^2+l_2^2)\\ge (l_1+l_2)^2=10^2=100$$\n이므로 $l_1^2+l_2^2\\ge 50$이다.\n등호는 $l_1=l_2=5$, 즉 점 $P$가 선분 $AB$의 중점 $(4, 3)$일 때 성립한다.\n따라서 $l_1^2+l_2^2$의 최솟값은 $50$이다.",
    "questionPlan": {
      "reason": "직선 위 제1사분면 점에 의해 나뉜 두 선분 길이의 제곱합 최솟값을 코시-슈바르츠 부등식으로 구하는 순수 좌표·부등식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "선분 AB=10에서 l1+l2=10을 세우고 코시-슈바르츠 부등식으로 l1^2+l2^2>=50을 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "곱 $4l_1l_2$의 최댓값(산술·기하)에서 제곱합 $l_1^2+l_2^2$의 최솟값(코시-슈바르츠)으로 부등식 도구를 전환했다.",
    "primaryMethod": "$A(8,0), B(0,6)$에서 $l_1+l_2=10$을 구하고 코시-슈바르츠 부등식을 적용한다.",
    "decisiveStep": "$2(l_1^2+l_2^2)\\ge 100$에서 최솟값 $50$을 얻는다.",
    "crossConceptKeys": [
      "CC_CAUCHY_SCHWARZ"
    ],
    "conditionKeys": [
      "COND_Q1_POINT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-054",
    "problemTypeKey": "PT_COORD_DISTANCE",
    "templateKey": "TPL_COORD_DISTANCE_DIRECT"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-CIRCLE_EQUATION",
    "conceptClusterKey": "H15-SA-11-CIRCLE_EQUATION",
    "category": "도형의 방정식",
    "tags": [
      "내분점",
      "원의 넓이"
    ],
    "content": "좌표평면 위에 세 점 $A(0, 6)$, $B(6, 6)$, $C(6, 0)$이 있다. 세 선분 $OA, AB, BC$를 각각 $2:1$로 내분하는 점을 $P, Q, R$이라 하고 세 점 $P, Q, R$을 지나는 원을 $C$라 할 때, 원 $C$의 넓이는? (단, $O$는 원점이다.) [4.2점]",
    "choices": [
      "$6\\pi$",
      "$7\\pi$",
      "$8\\pi$",
      "$9\\pi$",
      "$10\\pi$"
    ],
    "answer": "⑤",
    "solution": "세 선분 $OA, AB, BC$를 각각 $2:1$로 내분하는 점 $P, Q, R$의 좌표를 구하면\n$$P(0, 4),\\quad Q(4, 6),\\quad R(6, 2)$$\n이다. 두 직선 $PQ$와 $QR$의 기울기를 각각 구하면\n$$(\\text{직선 }PQ\\text{의 기울기})=\\dfrac{6-4}{4-0}=\\dfrac{1}{2},\\quad (\\text{직선 }QR\\text{의 기울기})=\\dfrac{2-6}{6-4}=-2$$\n이고 $\\dfrac{1}{2}\\times(-2)=-1$이므로 $\\angle PQR=90^\\circ$이다.\n따라서 선분 $PR$이 원 $C$의 지름이므로 지름의 길이는\n$$\\overline{PR}=\\sqrt{(6-0)^2+(2-4)^2}=\\sqrt{36+4}=\\sqrt{40}=2\\sqrt{10}$$\n이고 반지름의 길이는 $\\sqrt{10}$이다. 그러므로 원 $C$의 넓이는 $10\\pi$이다.",
    "questionPlan": {
      "reason": "정사각형 변들의 2:1 내분점이 이루는 직각삼각형의 외접원 넓이를 구하는 순수 좌표기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "내분점 P, Q, R을 구한 뒤 기울기 곱=-1로 직각을 확인해 지름 PR로 넓이 10π를 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "내분비를 $3:1$에서 $2:1$로 바꾸고 기울기 수직으로 지름 $PR$과 반지름 $\\sqrt{10}$을 도출하게 했다.",
    "primaryMethod": "$P(0,4), Q(4,6), R(6,2)$를 구하고 $PQ\\perp QR$임을 보인다.",
    "decisiveStep": "지름 $\\overline{PR}=2\\sqrt{10}$에서 반지름 $\\sqrt{10}$, 넓이 $10\\pi$를 구한다.",
    "crossConceptKeys": [
      "CC_DIV_POINT",
      "CC_RIGHT_TRI_CIRCLE"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-067",
    "problemTypeKey": "PT_CIRCLE_EQUATION",
    "templateKey": "TM_CIRCLE_EXISTENCE_CONDITION"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4.3,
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
      "일대일대응",
      "합성함수 주기"
    ],
    "content": "집합 $X=\\{1, 2, 3, 4, 5\\}$에서 일대일대응 $f: X\\to X$가 다음 조건을 만족시킨다.<br>(가) 모든 $x\\in X$에 대하여 $f(x)\\ne x$이다.<br>(나) $p$가 소수이면 $f(p)$도 소수이다.<br>$f^1(x)=f(x)$, $f^{n+1}(x)=f(f^n(x))$ ($n$은 자연수)로 정의할 때, $f^{102}(5)+f^{102}(4)$의 값은? [4.3점]",
    "choices": [
      "$5$",
      "$7$",
      "$9$",
      "$10$",
      "$11$"
    ],
    "answer": "③",
    "solution": "$X$의 원소 중 소수는 $2, 3, 5$이다. 조건 (나)에 의해 $f$는 소수 집합 $\\{2, 3, 5\\}$를 소수 집합으로 대응시키고, 일대일대응이므로 나머지 $\\{1, 4\\}$는 $\\{1, 4\\}$로 대응시킨다.\n조건 (가)에서 $f(x)\\ne x$이므로\n(1) $\\{1, 4\\}$에서는 $f(1)=4, f(4)=1$이 되어 주기 $2$로 순환한다. 따라서 $f^{102}(4)=(f^2)^{51}(4)=4$이다.\n(2) $\\{2, 3, 5\\}$에서는 고정점이 없으므로 $2\\to 3\\to 5\\to 2$ 또는 $2\\to 5\\to 3\\to 2$의 주기 $3$으로 순환한다. 어느 경우든 $f^3(x)=x$이므로 $f^{102}(5)=(f^3)^{34}(5)=5$이다.\n따라서 $f^{102}(5)+f^{102}(4)=5+4=9$이다.",
    "questionPlan": {
      "reason": "소수 보존 일대일대응이 소수 집합에서 주기 3, 비소수 집합에서 주기 2를 이룸을 이용해 102회 합성의 함숫값을 구하는 순수 함수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "102가 3의 배수이자 2의 배수임을 이용해 f^102(5)=5, f^102(4)=4를 결정하는 순수 논리 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "홀수 거듭제곱($99, 105$) 대신 $6$의 배수 거듭제곱 $f^{102}$로 바꾸어 두 순환 주기의 공배수 성질을 이용하게 했다.",
    "primaryMethod": "$\\{2, 3, 5\\}$는 주기 $3$, $\\{1, 4\\}$는 주기 $2$의 순환임을 파악한다.",
    "decisiveStep": "$102$가 $3$과 $2$의 공배수이므로 $f^{102}(5)=5, f^{102}(4)=4$를 구해 $9$를 얻는다.",
    "crossConceptKeys": [
      "CC_PRIME_SET"
    ],
    "conditionKeys": [
      "COND_DERANGEMENT"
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
    "points": 4.3,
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
      "이차함수",
      "합성함수 방정식"
    ],
    "content": "이차함수 $f(x)$가 $f(0)=f(2)=0$이고, 이차방정식 $f(x)-2(x-2)=0$의 서로 다른 실근의 개수가 $1$이다. 방정식 $(f\\circ f)(x)=k$의 서로 다른 실근의 개수가 $3$일 때, 상수 $k$의 값은? [4.3점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "②",
    "solution": "$f(0)=f(2)=0$이므로 $f(x)=ax(x-2)$ ($a\\ne 0$)라 놓을 수 있다.\n방정식 $f(x)-2(x-2)=(x-2)(ax-2)=0$의 서로 다른 실근의 개수가 $1$이려면 두 근 $x=2$와 $x=\\dfrac{2}{a}$가 같아야 하므로\n$$\\dfrac{2}{a}=2 \\implies a=1$$\n이다. 따라서 $f(x)=x(x-2)=(x-1)^2-1$이며 최솟값은 $-1$이다.\n$f(x)=t$라 하면 방정식 $f(t)=k$의 서로 다른 실근 $t$에 대하여 $f(x)=t$의 실근의 개수는 $t<-1$일 때 $0$개, $t=-1$일 때 $1$개, $t>-1$일 때 $2$개이다.\n따라서 $(f\\circ f)(x)=k$의 서로 다른 실근이 $3$개이려면 방정식 $f(t)=k$의 한 근은 $t=-1$이고 다른 한 근은 $t>-1$이어야 한다.\n$t=-1$을 대입하면 $k=f(-1)=(-1)(-3)=3$이다.\n(이때 $t^2-2t-3=0$의 다른 근 $t=3>-1$이므로 실근은 총 $1+2=3$개가 된다.)",
    "questionPlan": {
      "reason": "근의 개수로 이차함수를 결정한 뒤 합성방정식 (f∘f)(x)=k의 실근이 3개가 되는 k를 구하는 순수 함수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "인수분해 중근 조건으로 f(x)=x(x-2)를 구한 뒤 꼭짓점 y=-1을 한 근으로 갖도록 k=f(-1)=3을 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 근을 $0, 2$로 바꾸어 최고차항 계수 $a=1$과 $k=3$의 새 수치를 도출하도록 재설계했다.",
    "primaryMethod": "$(x-2)(ax-2)=0$의 중근 조건에서 $a=1$, $f(x)=(x-1)^2-1$을 구한다.",
    "decisiveStep": "$(f\\circ f)(x)=k$가 실근 $3$개를 가지려면 $f(-1)=k$이어야 하므로 $k=3$을 얻는다.",
    "crossConceptKeys": [
      "CC_QUAD_VERTEX"
    ],
    "conditionKeys": [
      "COND_UNIQUE_ROOT"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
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
    "points": 4.4,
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
    "category": "집합",
    "tags": [
      "집합의 연산",
      "약수와 배수"
    ],
    "content": "전체집합 $U=\\{1, 2, \\ldots, 18\\}$의 부분집합 $A_k$는 $x(y-k)=20$을 만족시키는 $y\\in U$가 존재하는 모든 $x\\in U$의 집합이고, $B=\\left\\{x\\in U\\mid \\dfrac{20-x}{4}\\in U\\right\\}$이다. $n(A_k\\cap B^C)=2$가 되도록 하는 모든 자연수 $k$의 개수는? [4.4점]",
    "choices": [
      "$4$",
      "$6$",
      "$8$",
      "$10$",
      "$12$"
    ],
    "answer": "②",
    "solution": "먼저 $\\dfrac{20-x}{4}\\in U$에서 $20-x$는 $4$의 양의 배수이므로 $x\\in\\{4, 8, 12, 16\\}$, 즉 $B=\\{4, 8, 12, 16\\}$이다.\n한편 $x(y-k)=20$에서 $y=\\dfrac{20}{x}+k\\in U$이어야 하므로 $x$는 $20$의 양의 약수 중 $18$ 이하인 수 $\\{1, 2, 4, 5, 10\\}$의 원소이고 동시에 $\\dfrac{20}{x}+k\\le 18$을 만족시켜야 한다.\n이 중 $B$에 속하지 않는 원소는 $1, 2, 5, 10$이므로 $A_k\\cap B^C$의 후보 원소는 다음과 같다.\n- $x=1$: $20+k\\le 18$ (자연수 $k$에 대하여 불가능)\n- $x=2$: $10+k\\le 18 \\iff k\\le 8$\n- $x=5$: $4+k\\le 18 \\iff k\\le 14$\n- $x=10$: $2+k\\le 18 \\iff k\\le 16$\n따라서 $n(A_k\\cap B^C)=2$이려면 $5, 10$은 포함되고 $2$는 포함되지 않아야 하므로\n$$8<k\\le 14$$\n이다. 그러므로 자연수 $k$는 $9, 10, 11, 12, 13, 14$의 $6$개이다.",
    "questionPlan": {
      "reason": "부정방정식 해의 존재성 집합 A_k와 배수 조건 집합 B의 차집합 크기가 2가 되는 자연수 k의 개수를 구하는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "B={4,8,12,16}을 구하고 후보 {1,2,5,10}별 k 상한을 비교해 8<k<=14인 6개를 세는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "전체집합을 $18$까지로 바꾸고 $B$의 분모를 $4$로 조정해 $k\\in[9, 14]$의 $6$개가 나오도록 재설계했다.",
    "primaryMethod": "$B=\\{4, 8, 12, 16\\}$과 $20$의 약수 중 $B^C$에 속한 $1, 2, 5, 10$의 포함 조건 $y=\\dfrac{20}{x}+k\\le 18$을 조사한다.",
    "decisiveStep": "$x=5, 10$만 포함되고 $x=2$가 제외되는 $8<k\\le 14$에서 $6$개를 구한다.",
    "crossConceptKeys": [
      "CC_DIVISOR_SET"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-087",
    "problemTypeKey": "PT_SET_CARDINALITY",
    "templateKey": "TPL_OPERATION_CARDINALITY_COMPOSITE"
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
    "standardUnitKey": "H15-SB-01",
    "subUnitKey": "H15-SB-01-SET_COUNT",
    "conceptClusterKey": "H15-SB-01-SET_COUNT",
    "category": "집합",
    "tags": [
      "집합의 원소 개수",
      "대칭차집합"
    ],
    "content": "[서술형 1] 어느 반 학생 $36$명을 대상으로 체험 활동 선호도를 조사하였다. 과학 체험을 선택한 학생이 $21$명, 수학 체험을 선택한 학생이 $24$명일 때, 두 체험 중 한 체험만 선택한 학생 수의 최댓값 $M$과 최솟값 $m$을 집합 기호를 이용하여 구하시오. [6점]",
    "choices": [],
    "answer": "$M=27,\\ m=3$",
    "solution": "반 전체 학생의 집합을 $U$, 과학 체험을 선택한 학생의 집합을 $A$, 수학 체험을 선택한 학생의 집합을 $B$라 하면\n$$n(U)=36,\\quad n(A)=21,\\quad n(B)=24$$\n이다. 두 체험 중 한 체험만 선택한 학생 수는\n$$n(A-B)+n(B-A)=n(A)+n(B)-2n(A\\cap B)=45-2n(A\\cap B)$$\n이다. 한편 $n(B)\\le n(A\\cup B)\\le n(U)$에서 $24\\le 45-n(A\\cap B)\\le 36$이므로\n$$9\\le n(A\\cap B)\\le 21$$\n이다. 따라서 $45-2n(A\\cap B)$는\n- $n(A\\cap B)=9$일 때 최댓값 $M=45-2(9)=27$\n- $n(A\\cap B)=21$일 때 최솟값 $m=45-2(21)=3$\n을 갖는다.",
    "questionPlan": {
      "reason": "두 체험 중 한 체험만 선택한 학생 수의 최댓값과 최솟값을 집합 기호로 구하는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "대칭차집합 개수 45-2n(A∩B)와 교집합 범위 9<=n(A∩B)<=21을 결합해 M=27, m=3을 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "교집합 자체의 최대·최소에서 한 체험만 선택한 학생 수 $n(A-B)+n(B-A)$의 최대·최소로 목표를 전환했다.",
    "primaryMethod": "$n(A-B)+n(B-A)=45-2n(A\\cap B)$로 나타내고 $9\\le n(A\\cap B)\\le 21$ 범위를 구한다.",
    "decisiveStep": "$n(A\\cap B)=9$일 때 $M=27$, $n(A\\cap B)=21$일 때 $m=3$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-087",
    "problemTypeKey": "PT_SET_CARDINALITY",
    "templateKey": "TPL_OPERATION_CARDINALITY_COMPOSITE"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 7.0,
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
      "명제의 부정",
      "이차부등식"
    ],
    "content": "[서술형 2] 명제 ‘어떤 실수 $x$에 대하여 $(a-3)x^2-2(a-3)x+4<0$이다.’에 대하여 (1) 주어진 명제의 부정을 쓰고, (2) 그 부정이 참이 되도록 하는 실수 $a$의 값의 범위를 구하시오. [7점]",
    "choices": [],
    "answer": "(1) 모든 실수 $x$에 대하여 $(a-3)x^2-2(a-3)x+4\\ge 0$이다. (2) $3\\le a\\le 7$",
    "solution": "(1) ‘어떤’을 ‘모든’으로, ‘$<0$’을 ‘$\\ge 0$’으로 바꾸면 주어진 명제의 부정은\n‘모든 실수 $x$에 대하여 $(a-3)x^2-2(a-3)x+4\\ge 0$이다.’\n이다.\n(2) 모든 실수 $x$에 대하여 $(a-3)x^2-2(a-3)x+4\\ge 0$이 성립해야 한다.\n(i) $a=3$일 때: $4\\ge 0$이므로 모든 실수 $x$에 대하여 항상 성립한다.\n(ii) $a\\ne 3$일 때: 이차부등식이 항상 성립하려면 $a-3>0$이고 판별식 $D\\le 0$이어야 한다.\n$$\\dfrac{D}{4}=(a-3)^2-4(a-3)=(a-3)(a-7)\\le 0 \\implies 3\\le a\\le 7$$\n$a>3$과 공통 범위는 $3<a\\le 7$이다.\n(i), (ii)에 의하여 실수 $a$의 값의 범위는 $3\\le a\\le 7$이다.",
    "questionPlan": {
      "reason": "특칭 명제의 부정을 쓰고 최고차항 계수에 미지수가 포함된 절대 이차부등식이 참이 될 범위를 구하는 순수 명제·부등식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "부정 명제 작성 후 a=3 경우와 a>3에서 판별식 D/4<=0을 결합해 3<=a<=7을 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부등호 방향을 $<0$에서 $\\ge 0$ 부정이 되도록 전환해 최고차항 양수 조건 $a-3>0$과 $a=3$ 예외를 판별하게 했다.",
    "primaryMethod": "부정 명제를 쓰고 $a=3$인 경우와 $a\\ne 3$인 경우로 나눈다.",
    "decisiveStep": "$a-3>0$과 $\\dfrac{D}{4}=(a-3)(a-7)\\le 0$을 결합해 $3\\le a\\le 7$을 얻는다.",
    "crossConceptKeys": [
      "CC_QUAD_DISC"
    ],
    "conditionKeys": [
      "COND_ALL_REAL_X"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-097",
    "problemTypeKey": "PT_NEC_SUFF_RELATION",
    "templateKey": null
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 7.0,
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
      "이차함수"
    ],
    "content": "[서술형 3] 정의역이 $\\{x\\mid x\\ge 3\\}$이고 공역이 $\\{y\\mid y\\ge k-9\\}$인 함수 $f(x)=x^2-6x+k$의 역함수를 $g(x)$라 하자. 두 함수 $y=f(x)$와 $y=g(x)$의 그래프가 서로 다른 두 점에서 만나도록 하는 실수 $k$의 값의 범위를 구하시오. [7점]",
    "choices": [],
    "answer": "$12\\le k<\\dfrac{49}{4}$",
    "solution": "함수 $f(x)=(x-3)^2+k-9$는 정의역 $\\{x\\mid x\\ge 3\\}$에서 증가하는 함수이므로, $y=f(x)$의 그래프와 역함수 $y=g(x)$의 그래프의 교점은 직선 $y=x$ 위에 있다.\n따라서 방정식 $x^2-6x+k=x$, 즉\n$$x^2-7x+k=0$$\n이 $x\\ge 3$인 범위에서 서로 다른 두 실근을 가져야 한다.\n$h(x)=x^2-7x+k$라 하면 이차함수 $y=h(x)$의 그래프의 축이 $x=\\dfrac{7}{2}>3$이므로 다음 두 조건을 만족시키면 된다.\n(1) 판별식 $D=(-7)^2-4k=49-4k>0 \\implies k<\\dfrac{49}{4}$\n(2) 경계 함숫값 $h(3)=3^2-7(3)+k=k-12\\ge 0 \\implies k\\ge 12$\n따라서 구하는 실수 $k$의 값의 범위는 $12\\le k<\\dfrac{49}{4}$이다.",
    "questionPlan": {
      "reason": "증가하는 이차함수와 역함수의 그래프가 서로 다른 두 점에서 만나도록 근의 분리 조건을 적용하는 순수 함수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "y=x와의 교점 방정식 x^2-7x+k=0이 x>=3에서 서로 다른 두 실근을 가질 판별식과 경계 함숫값 조건을 푸는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정의역 시작점을 $x\\ge 3$으로 옮겨 대칭축 $x=\\dfrac{7}{2}$와 경계 $h(3)\\ge 0$의 근의 분리를 새로 풀게 했다.",
    "primaryMethod": "$f(x)=x$에서 $x^2-7x+k=0$이 $x\\ge 3$에서 서로 다른 두 실근을 가질 조건을 세운다.",
    "decisiveStep": "$D=49-4k>0$과 $h(3)=k-12\\ge 0$에서 $12\\le k<\\dfrac{49}{4}$를 구한다.",
    "crossConceptKeys": [
      "CC_QUAD_ROOT_SEP"
    ],
    "conditionKeys": [
      "COND_INCREASING"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-105",
    "problemTypeKey": "PT_INVERSE_GRAPH",
    "templateKey": "TPL_INVERSE_GRAPH_GEOMETRY"
  }
];
