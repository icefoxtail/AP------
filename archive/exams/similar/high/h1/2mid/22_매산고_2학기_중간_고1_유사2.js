window.examTitle = "22_매산고_2학기_중간_고1_유사2";
window.examDisplayTitle = "2022 매산고 2학기 중간고사 고1 수학 유사2";
window.examMeta = {
  "stem": "22_매산고_2학기_중간_고1_유사2",
  "sourceArchiveFile": "original/high/h1/2mid/22_매산고_2학기_중간_고1_기출.js",
  "examFolder": "2mid",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 20,
  "totalScore": 100.0,
  "ans_seq": [
    4,
    2,
    5,
    3,
    4,
    3,
    1,
    5,
    1,
    3,
    5,
    2,
    1,
    4,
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
    "points": 3.4,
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
      "원소와 부분집합"
    ],
    "content": "집합 $A=\\{\\varnothing, 1, \\{2\\}, \\{1, 2\\}\\}$일 때, 다음 중 옳지 않은 것은? [3.4점]",
    "choices": [
      "$\\varnothing\\in A$",
      "$\\{\\varnothing\\}\\subset A$",
      "$\\{1, \\{2\\}\\}\\subset A$",
      "$\\{2\\}\\subset A$",
      "$\\{\\{1, 2\\}\\}\\subset A$"
    ],
    "answer": "④",
    "solution": "집합 $A$의 원소는 $\\varnothing, 1, \\{2\\}, \\{1, 2\\}$이다.\n① $\\varnothing$은 $A$의 원소이므로 $\\varnothing\\in A$는 옳다.\n② $\\varnothing\\in A$이므로 $\\{\\varnothing\\}\\subset A$는 옳다.\n③ $1\\in A$이고 $\\{2\\}\\in A$이므로 $\\{1, \\{2\\}\\}\\subset A$는 옳다.\n④ $2\\notin A$이므로 $\\{2\\}\\subset A$는 옳지 않다. (올바른 표현은 $\\{2\\}\\in A$이다.)\n⑤ $\\{1, 2\\}\\in A$이므로 $\\{\\{1, 2\\}\\}\\subset A$는 옳다.\n따라서 정답은 ④이다.",
    "questionPlan": {
      "reason": "집합을 원소로 갖는 집합 A에 대하여 원소 기호와 부분집합 기호의 참·거짓을 판별하는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "집합 A의 4개 원소를 나열하고 2∉A이므로 {2}⊂A가 거짓임을 판별하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$2$가 원소가 아닌 집합 $\\{2\\}$만 원소로 들어있는 구조로 바꾸어 $\\{2\\}\\subset A$의 오류를 판별하게 했다.",
    "primaryMethod": "집합 $A$의 원소를 나열해 각 기호 $\\in, \\subset$의 사용이 올바른지 판별한다.",
    "decisiveStep": "$2\\notin A$이므로 $\\{2\\}\\subset A$가 거짓임을 확인한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-081",
    "problemTypeKey": "PT_SET_CARDINALITY",
    "templateKey": "TPL_SET_CARDINALITY_DIRECT"
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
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
    "category": "함수",
    "tags": [
      "서로 같은 함수"
    ],
    "content": "집합 $X=\\{-2, 0, 2\\}$를 정의역으로 하는 두 함수 $f(x)=x^3+ax+2$, $g(x)=3x+b$에 대하여 $f=g$일 때, 상수 $a, b$에 대하여 $a^2+b^2$의 값은? [3.5점]",
    "choices": [
      "$3$",
      "$5$",
      "$7$",
      "$9$",
      "$11$"
    ],
    "answer": "②",
    "solution": "$f=g$이므로 정의역 $X$의 모든 원소 $x$에 대하여 $f(x)=g(x)$가 성립한다.\n$x=0$을 대입하면 $f(0)=2=g(0)=b$이므로 $b=2$이다.\n$x=2$를 대입하면 $f(2)=8+2a+2=g(2)=6+2$에서 $2a+10=8$, 즉 $a=-1$이다.\n($x=-2$를 대입해도 $f(-2)=-8+2+2=-4=g(-2)$로 성립한다.)\n따라서 $a^2+b^2=(-1)^2+2^2=5$이며 정답은 ②이다.",
    "questionPlan": {
      "reason": "정의역 {-2, 0, 2} 위에서 두 함수 f=g가 성립하도록 계수 a, b를 정하고 a^2+b^2을 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "x=0, x=2 대입으로 b=2, a=-1을 구해 a^2+b^2=5를 계산하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정의역을 $\\{-2, 0, 2\\}$로 넓히고 $f(x)$에 상수항 $2$를 추가해 $b=2, a=-1$을 구하게 했다.",
    "primaryMethod": "$f(0)=g(0)$에서 $b=2$를, $f(2)=g(2)$에서 $a=-1$을 구한다.",
    "decisiveStep": "$a^2+b^2=(-1)^2+2^2=5$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-100",
    "problemTypeKey": "PT_FUNCTION_DEFINITION_JUDGMENT",
    "templateKey": "TPL_FUNCTION_JUDGMENT_MAPPING"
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
    "standardUnitKey": "H15-SB-02",
    "subUnitKey": "H15-SB-02-PROOF",
    "conceptClusterKey": "H15-SB-02-PROOF",
    "category": "명제",
    "tags": [
      "산술평균과 기하평균",
      "최솟값"
    ],
    "content": "$a>0$, $b>0$일 때, $(4a+b)\\left(\\dfrac{1}{a}+\\dfrac{9}{b}\\right)$의 최솟값은? [3.7점]",
    "choices": [
      "$16$",
      "$18$",
      "$20$",
      "$22$",
      "$25$"
    ],
    "answer": "⑤",
    "solution": "식을 전개하면\n$$(4a+b)\\left(\\dfrac{1}{a}+\\dfrac{9}{b}\\right)=4+\\dfrac{36a}{b}+\\dfrac{b}{a}+9=13+\\dfrac{36a}{b}+\\dfrac{b}{a}$$\n이다. $a>0$, $b>0$이므로 산술평균과 기하평균의 관계에 의하여\n$$13+\\dfrac{36a}{b}+\\dfrac{b}{a}\\ge 13+2\\sqrt{\\dfrac{36a}{b}\\cdot\\dfrac{b}{a}}=13+2\\cdot 6=25$$\n(등호는 $\\dfrac{36a}{b}=\\dfrac{b}{a}$, 즉 $b=6a$일 때 성립)\n따라서 최솟값은 $25$이며 정답은 ⑤이다.",
    "questionPlan": {
      "reason": "두 양수 조건에서 (4a+b)(1/a+9/b)를 전개해 산술-기하 평균으로 최솟값을 구하는 순수 부등식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "전개식 13+36a/b+b/a에 산술-기하 평균을 적용해 최솟값 25를 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "계수를 $(4a+b)\\left(\\dfrac{1}{a}+\\dfrac{9}{b}\\right)$로 바꾸어 비대칭 계수 전개 후 최솟값 $25$를 구하게 했다.",
    "primaryMethod": "주어진 식을 전개해 $13+\\dfrac{36a}{b}+\\dfrac{b}{a}$를 얻는다.",
    "decisiveStep": "역수 꼴 항에 산술·기하 평균을 적용해 $13+12=25$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE_VARS"
    ],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-099",
    "problemTypeKey": "PT_ABSOLUTE_INEQUALITY_PROOF",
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
    "standardUnitKey": "H15-SB-02",
    "subUnitKey": "H15-SB-02-PROPOSITION_BASIC",
    "conceptClusterKey": "H15-SB-02-PROPOSITION_BASIC",
    "category": "명제",
    "tags": [
      "명제의 참, 거짓",
      "모든과 어떤"
    ],
    "content": "다음 중 참인 명제는? (단, $x, y$는 실수이다.) [3.8점]",
    "choices": [
      "$6$의 배수는 $12$의 배수이다.",
      "$x^2-5x+6=0$이면 $x=2$이다.",
      "어떤 실수 $x$에 대하여 $x^2-4x+3<0$이다.",
      "$x>0$ 또는 $y>0$이면 $xy>0$이다.",
      "모든 실수 $x$에 대하여 $|x|>x$이다."
    ],
    "answer": "③",
    "solution": "① [반례] $6$은 $6$의 배수이지만 $12$의 배수가 아니다. (거짓)\n② [반례] $x=3$이면 $x^2-5x+6=0$이지만 $x\\ne 2$이다. (거짓)\n③ $x=2$일 때 $2^2-4\\cdot 2+3=-1<0$이므로 성립하는 실수 $x$가 존재한다. (참)\n④ [반례] $x=1, y=-1$이면 $x>0$이지만 $xy=-1<0$이다. (거짓)\n⑤ [반례] $x=1$이면 $|1|=1$이므로 $|x|>x$가 성립하지 않는다. (거짓)\n따라서 참인 명제는 ③이다.",
    "questionPlan": {
      "reason": "배수, 이차방정식, 모든/어떤, 또는/그리고가 섞인 5개 명제의 참·거짓을 판별하는 순수 논리 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "어떤 실수 x에 대한 부등식의 참 사례 x=2와 나머지 오답 보기의 반례를 제시하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "‘모든’과 ‘어떤’을 포함한 $5$개 명제를 새로 구성해 존재 명제의 참을 판별하게 했다.",
    "primaryMethod": "각 명제의 반례를 찾거나 존재 명제를 만족하는 실수 $x$를 대입한다.",
    "decisiveStep": "$x=2$일 때 $x^2-4x+3=-1<0$이 성립하므로 ③이 참임을 확인한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-093",
    "problemTypeKey": "PT_PROPOSITION_JUDGMENT",
    "templateKey": "TPL_PROPOSITION_TRUTH_JUDGMENT"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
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
      "합성함수"
    ],
    "content": "두 함수 $f(x)=-2x+5$, $g(x)=x^2-1$에 대하여 $(f\\circ g)(2)-(g\\circ f)(1)$의 값은? [3.9점]",
    "choices": [
      "$-13$",
      "$-11$",
      "$-10$",
      "$-9$",
      "$-7$"
    ],
    "answer": "④",
    "solution": "$g(2)=2^2-1=3$이므로 $(f\\circ g)(2)=f(3)=-2\\cdot 3+5=-1$이다.\n$f(1)=-2\\cdot 1+5=3$이므로 $(g\\circ f)(1)=g(3)=3^2-1=8$이다.\n따라서 $(f\\circ g)(2)-(g\\circ f)(1)=-1-8=-9$이며 정답은 ④이다.",
    "questionPlan": {
      "reason": "일차함수와 이차함수의 합성함숫값 차 (f∘g)(2)-(g∘f)(1)을 계산하는 순수 함수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "g(2)=3->f(3)=-1과 f(1)=3->g(3)=8을 차례로 계산해 차 -9를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 일차함수 조합에서 일차·이차함수 조합과 뺄셈 $(f\\circ g)(2)-(g\\circ f)(1)$으로 변형했다.",
    "primaryMethod": "$(f\\circ g)(2)=f(g(2))$와 $(g\\circ f)(1)=g(f(1))$을 순서대로 계산한다.",
    "decisiveStep": "$-1-8=-9$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-102",
    "problemTypeKey": "PT_COMPOSITION_EVALUATION",
    "templateKey": "TPL_COMPOSITION_VALUE_DIRECT"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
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
      "집합의 연산",
      "부분집합의 개수"
    ],
    "content": "전체집합 $U=\\{x\\mid x\\le 10\\text{인 자연수}\\}$의 두 부분집합 $A=\\{2, 4, 8\\}$, $B=\\{3, 6, 9\\}$에 대하여 $X\\cup A=X-B$를 만족시키는 전체집합 $U$의 부분집합 $X$의 개수는? [4.2점]",
    "choices": [
      "$4$",
      "$8$",
      "$16$",
      "$32$",
      "$64$"
    ],
    "answer": "③",
    "solution": "$X-B\\subset X\\subset X\\cup A$이므로 $X\\cup A=X-B$가 성립하려면\n$$X\\cup A=X\\quad\\text{이고}\\quad X-B=X$$\n이어야 한다.\n$X\\cup A=X$에서 $A\\subset X$이므로 $2, 4, 8\\in X$이고,\n$X-B=X$에서 $X\\cap B=\\varnothing$이므로 $3, 6, 9\\notin X$이다.\n따라서 집합 $X$는 $U$의 원소 중 $2, 4, 8$을 반드시 포함하고 $3, 6, 9$를 포함하지 않는 부분집합이므로 나머지 $4$개의 원소 $1, 5, 7, 10$으로 만들 수 있는 부분집합의 개수인 $2^4=16$개이다.\n따라서 정답은 ③이다.",
    "questionPlan": {
      "reason": "집합 등식 X∪A=X-B가 성립할 조건 X-B⊂X⊂X∪A로부터 A⊂X와 X∩B=∅을 도출하는 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "포함 관계 X-B=X=X∪A에서 필수 포함 {2,4,8}과 제외 {3,6,9}를 제외한 4개 원소로 2^4=16을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$A=\\{2, 4, 8\\}$(2의 거듭제곱)와 $B=\\{3, 6, 9\\}$(3의 배수)로 재설정해 $2^4=16$을 구하게 했다.",
    "primaryMethod": "$X-B\\subset X\\subset X\\cup A$를 이용해 $A\\subset X$와 $X\\cap B=\\varnothing$을 이끌어 낸다.",
    "decisiveStep": "나머지 원소 $1, 5, 7, 10$의 부분집합 개수 $2^4=16$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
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
    "category": "명제",
    "tags": [
      "필요조건과 충분조건",
      "삼단논법"
    ],
    "content": "세 조건 $p, q, r$에 대하여 $p$는 $\\sim q$이기 위한 필요조건이고, $r$는 $\\sim q$이기 위한 충분조건이다. 〈보기〉에서 항상 옳은 것을 모두 고른 것은? [4.3점]<br><div class=\"note-box\">ㄱ. $r\\to p$ &nbsp;&nbsp; ㄴ. $\\sim p\\to\\sim r$ &nbsp;&nbsp; ㄷ. $q\\to p$</div>",
    "choices": [
      "ㄱ, ㄴ",
      "ㄱ",
      "ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "①",
    "solution": "$p$는 $\\sim q$이기 위한 필요조건이므로 $\\sim q\\to p$가 참이고,\n$r$는 $\\sim q$이기 위한 충분조건이므로 $r\\to\\sim q$가 참이다.\n따라서 삼단논법에 의하여 $r\\to\\sim q\\to p$, 즉 $r\\to p$가 항상 참이다.\nㄱ. $r\\to p$는 항상 참이다.\nㄴ. $\\sim p\\to\\sim r$은 $r\\to p$의 대우이므로 항상 참이다.\nㄷ. $\\sim q\\to p$만으로는 $q\\to p$가 항상 참이라 할 수 없다. (거짓)\n따라서 항상 옳은 것은 ㄱ, ㄴ이므로 정답은 ①이다.",
    "questionPlan": {
      "reason": "필요조건과 충분조건으로 주어진 함의 관계로부터 삼단논법과 대우를 적용해 참인 명제를 고르는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "~q->p와 r->~q에서 r->p 및 그 대우 ~p->~r이 항상 참임을 판별하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "필요조건과 충분조건의 방향을 뒤집고 삼단논법 결론 $r\\to p$와 그 대우 $\\sim p\\to\\sim r$을 함께 판별하게 했다.",
    "primaryMethod": "$\\sim q\\to p$와 $r\\to\\sim q$를 삼단논법으로 연결해 $r\\to p$를 얻는다.",
    "decisiveStep": "대우 명제 $\\sim p\\to\\sim r$도 참임을 확인한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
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
    "points": 4.4,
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
      "구간별 함수"
    ],
    "content": "실수 전체의 집합에서 정의된 함수 $f(x)=\\begin{cases}x^2+3&(x\\ge 0)\\\\ (a-2)x+b&(x<0)\\end{cases}$이 일대일대응이 되도록 하는 $a+b$의 값의 범위는? [4.4점]",
    "choices": [
      "$a+b<5$",
      "$a+b\\le 5$",
      "$a+b\\ge 5$",
      "$a+b>-1$",
      "$a+b>5$"
    ],
    "answer": "⑤",
    "solution": "$x\\ge 0$일 때 $f(x)=x^2+3$은 증가하며 치역이 $\\{y\\mid y\\ge 3\\}$이다.\n함수 $f(x)$가 실수 전체의 집합에서 일대일대응이 되려면 $x<0$일 때의 일차함수 $y=(a-2)x+b$도 증가해야 하고, $x<0$에서의 치역이 $\\{y\\mid y<3\\}$이어야 한다.\n따라서 기울기가 양수이어야 하므로 $a-2>0$, 즉 $a>2$이고, $x=0$에서의 경계값이 일치해야 하므로 $b=3$이다.\n그러므로 $a+b>2+3=5$이며 정답은 ⑤이다.",
    "questionPlan": {
      "reason": "이차함수와 일차함수로 구간 나뉜 f(x)가 일대일대응이 되도록 기울기 부호와 경계값을 구해 a+b 범위를 찾는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "x>=0 치역 [3,∞)에 맞춰 x<0에서 증가(a>2)와 경계 일치(b=3)를 적용해 a+b>5를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "경계값을 $b=3$, 기울기를 $a-2>0$으로 바꾸고 묻는 식을 $a+b$의 범위로 전환했다.",
    "primaryMethod": "$x\\ge 0$의 치역 $[3, \\infty)$에 맞춰 $x<0$의 치역이 $(-\\infty, 3)$이 되도록 $b=3$을 정한다.",
    "decisiveStep": "증가 조건 $a-2>0$($a>2$)과 $b=3$을 더해 $a+b>5$를 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_BIJECTION"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-101",
    "problemTypeKey": "PT_DOMAIN_RANGE_SURJECTIVITY",
    "templateKey": "TPL_DOMAIN_CODOMAIN_RANGE_CONDITION"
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
    "category": "함수",
    "tags": [
      "합성함수",
      "함수의 그래프",
      "주기성"
    ],
    "content": "$0\\le x\\le 4$에서 정의된 함수 $y=f(x)$의 그래프가 그림과 같고, $f^1=f$, $f^{n+1}=f\\circ f^n$ ($n$은 자연수)으로 정의할 때, $f^{101}(1)+f^{202}(1)+f^{303}(1)$의 값은? [4.6점]<div style=\"margin:12px 0;text-align:center;\"><svg viewBox=\"0 0 260 220\" width=\"260\" height=\"220\" style=\"max-width:100%;height:auto;background:#fff;border:1px solid #e5e7eb;border-radius:6px;\"><defs><marker id=\"arr9\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#374151\"/></marker></defs><g stroke=\"#e5e7eb\" stroke-width=\"1\" stroke-dasharray=\"3,3\"><line x1=\"40\" y1=\"150\" x2=\"220\" y2=\"150\"/><line x1=\"40\" y1=\"115\" x2=\"220\" y2=\"115\"/><line x1=\"40\" y1=\"80\" x2=\"220\" y2=\"80\"/><line x1=\"40\" y1=\"45\" x2=\"220\" y2=\"45\"/><line x1=\"85\" y1=\"45\" x2=\"85\" y2=\"185\"/><line x1=\"130\" y1=\"45\" x2=\"130\" y2=\"185\"/><line x1=\"175\" y1=\"45\" x2=\"175\" y2=\"185\"/><line x1=\"220\" y1=\"45\" x2=\"220\" y2=\"185\"/></g><line x1=\"25\" y1=\"185\" x2=\"245\" y2=\"185\" stroke=\"#374151\" stroke-width=\"1.5\" marker-end=\"url(#arr9)\"/><line x1=\"40\" y1=\"205\" x2=\"40\" y2=\"22\" stroke=\"#374151\" stroke-width=\"1.5\" marker-end=\"url(#arr9)\"/><polyline points=\"40,80 85,45 130,150 220,80\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><circle cx=\"40\" cy=\"80\" r=\"3\" fill=\"#2563eb\"/><circle cx=\"85\" cy=\"45\" r=\"3\" fill=\"#2563eb\"/><circle cx=\"130\" cy=\"150\" r=\"3\" fill=\"#2563eb\"/><circle cx=\"175\" cy=\"115\" r=\"3\" fill=\"#2563eb\"/><circle cx=\"220\" cy=\"80\" r=\"3\" fill=\"#2563eb\"/><g font-family=\"sans-serif\" font-size=\"11\" fill=\"#374151\"><text x=\"247\" y=\"189\" font-style=\"italic\">x</text><text x=\"44\" y=\"24\" font-style=\"italic\">y</text><text x=\"28\" y=\"198\">O</text><text x=\"82\" y=\"200\">1</text><text x=\"127\" y=\"200\">2</text><text x=\"172\" y=\"200\">3</text><text x=\"217\" y=\"200\">4</text><text x=\"26\" y=\"154\">1</text><text x=\"26\" y=\"119\">2</text><text x=\"26\" y=\"84\">3</text><text x=\"26\" y=\"49\">4</text><text x=\"178\" y=\"72\" fill=\"#2563eb\" font-weight=\"bold\">y = f(x)</text></g></svg></div>",
    "choices": [
      "$9$",
      "$8$",
      "$7$",
      "$6$",
      "$5$"
    ],
    "answer": "①",
    "solution": "주어진 그래프에서 $(0, 3), (1, 4), (2, 1), (4, 3)$을 지나는 선분이 연결되어 있으므로 $f(3)=2$이고,\n$$f^1(1)=f(1)=4$$\n$$f^2(1)=f(4)=3$$\n$$f^3(1)=f(3)=2$$\n$$f^4(1)=f(2)=1$$\n이므로 $f^n(1)$은 $4, 3, 2, 1$이 주기 $4$로 반복된다.\n$101=4\\times 25+1$, $202=4\\times 50+2$, $303=4\\times 75+3$이므로\n$$f^{101}(1)=f^1(1)=4,\\quad f^{202}(1)=f^2(1)=3,\\quad f^{303}(1)=f^3(1)=2$$\n따라서 구하는 합은 $4+3+2=9$이며 정답은 ①이다.",
    "questionPlan": {
      "reason": "네 점 (0,3),(1,4),(2,1),(4,3)을 잇는 꺾은선 그래프를 인라인 SVG로 구현함",
      "mode": "RENDERED_SVG"
    },
    "solutionPlan": {
      "reason": "그래프에서 f(1)=4, f(4)=3, f(3)=2, f(2)=1의 주기 4 순환을 읽어 4+3+2=9를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정의역 $[0, 4]$ 위에서 주기 $4$ 순환($1\\to 4\\to 3\\to 2\\to 1$)을 갖는 꺾은선 그래프를 SVG로 새로 설계했다.",
    "primaryMethod": "그래프에서 $f(1)=4, f(4)=3, f(3)=2, f(2)=1$을 읽어 주기 $4$의 순환을 찾는다.",
    "decisiveStep": "지수를 $4$로 나눈 나머지 $1, 2, 3$에 해당하는 값 $4+3+2=9$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-100",
    "problemTypeKey": "PT_FUNCTION_DEFINITION_JUDGMENT",
    "templateKey": "TPL_FUNCTION_JUDGMENT_MAPPING"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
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
    "category": "함수",
    "tags": [
      "역함수의 존재 조건",
      "절댓값 함수"
    ],
    "content": "실수 전체의 집합 $\\mathbb{R}$에서 $\\mathbb{R}$로 정의된 함수 $f(x)=(2a-1)x+3+2|x-1|$의 역함수가 존재할 때, 다음 중 실수 $a$의 값이 될 수 없는 것은? [4.7점]",
    "choices": [
      "$-1$",
      "$-\\dfrac{3}{4}$",
      "$1$",
      "$2$",
      "$\\dfrac{5}{2}$"
    ],
    "answer": "③",
    "solution": "$f(x)$의 역함수가 존재하려면 $f(x)$가 일대일대응이어야 한다.\n$x=1$을 기준으로 식을 나누면\n$$f(x)=\\begin{cases}(2a+1)x+1&(x\\ge 1)\\\\ (2a-3)x+5&(x<1)\\end{cases}$$\n두 구간의 직선의 기울기의 부호가 서로 같아야 하므로\n$$(2a+1)(2a-3)>0 \\implies a<-\\dfrac{1}{2}\\text{ 또는 } a>\\dfrac{3}{2}$$\n따라서 보기 중 범위 밖의 값인 $1$은 $a$의 값이 될 수 없으므로 정답은 ③이다.",
    "questionPlan": {
      "reason": "절댓값이 포함된 일차함수가 역함수를 가질 조건을 두 구간 기울기의 곱 > 0으로 푸는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "x>=1과 x<1의 기울기 2a+1, 2a-3의 곱이 양수임을 이용해 -1/2<=a<=3/2를 제외하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값 앞 계수를 $2$, 일차항 계수를 $2a-1$로 바꾸어 기울기 곱 $(2a+1)(2a-3)>0$을 풀게 했다.",
    "primaryMethod": "$x\\ge 1$과 $x<1$의 기울기 $2a+1$, $2a-3$을 구해 곱이 양수임을 세운다.",
    "decisiveStep": "$a<-\\dfrac{1}{2}$ 또는 $a>\\dfrac{3}{2}$에 속하지 않는 $1$을 고른다.",
    "crossConceptKeys": [
      "CC_QUADRATIC_INEQUALITY"
    ],
    "conditionKeys": [],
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
      "함수의 치역",
      "집합의 원소의 개수"
    ],
    "content": "자연수 $n$에 대하여 $7^n$의 일의 자리의 숫자를 $f(n)$이라 하자. 집합 $A=\\{x\\mid x=f(k),\\ k\\text{는 자연수}\\}$의 모든 원소의 합을 $\\alpha$라 할 때, $\\alpha+n(A)$의 값은? [4.8점]",
    "choices": [
      "$20$",
      "$21$",
      "$22$",
      "$23$",
      "$24$"
    ],
    "answer": "⑤",
    "solution": "$7^n$의 일의 자리의 숫자를 차례로 구하면\n$f(1)=7$, $f(2)=9$, $f(3)=3$, $f(4)=1$, $f(5)=7$, $\\cdots$\n로 $7, 9, 3, 1$이 반복된다.\n따라서 집합 $A=\\{1, 3, 7, 9\\}$이므로 모든 원소의 합은 $\\alpha=1+3+7+9=20$이고 $n(A)=4$이다.\n그러므로 $\\alpha+n(A)=20+4=24$이며 정답은 ⑤이다.",
    "questionPlan": {
      "reason": "거듭제곱 7^n의 일의 자리 숫자로 정의된 함수의 치역 집합 A의 원소 합과 개수를 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "7^n의 일의 자리 순환 {1, 3, 7, 9}를 구해 α=20, n(A)=4의 합 24를 계산하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$n^3$, $n^2$의 일의 자리에서 지수형 $7^n$의 일의 자리 순환 집합으로 구조를 전환했다.",
    "primaryMethod": "$7^1, 7^2, 7^3, 7^4$의 일의 자리를 구해 치역 $A=\\{1, 3, 7, 9\\}$를 구한다.",
    "decisiveStep": "$\\alpha=20$과 $n(A)=4$를 더해 $24$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-100",
    "problemTypeKey": "PT_FUNCTION_DEFINITION_JUDGMENT",
    "templateKey": "TPL_FUNCTION_JUDGMENT_MAPPING"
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
    "subUnitKey": "H15-SB-02-NECESSARY_SUFFICIENT",
    "conceptClusterKey": "H15-SB-02-NECESSARY_SUFFICIENT",
    "category": "명제",
    "tags": [
      "명제의 참, 거짓",
      "반례",
      "부등식"
    ],
    "content": "실수 $x$에 대한 두 조건 $p: x^2-2kx+(k-1)(k+1)<0$, $q: |x-2|<k$에 대하여 명제 $p\\to q$가 거짓임을 보일 수 있는 정수인 원소의 개수가 $2$가 되도록 하는 양수 $k$의 범위는? [4.9점]",
    "choices": [
      "$0<k\\le 1$",
      "$0<k<1$",
      "$\\dfrac{1}{2}<k<1$",
      "$\\dfrac{1}{2}\\le k<1$",
      "$1\\le k<2$"
    ],
    "answer": "②",
    "solution": "두 조건 $p, q$의 진리집합을 각각 $P, Q$라 하면\n$$P=\\{x\\mid k-1<x<k+1\\},\\quad Q=\\{x\\mid 2-k<x<2+k\\}$$\n명제 $p\\to q$가 거짓임을 보이는 원소는 $P-Q$에 속하는 원소이다.\n(i) $0<k<1$일 때: $k-1<0<1<k+1$이고 $k+1<2$, $2-k>1$이므로 $P\\cap Q=\\varnothing$이고 $P$에 속하는 정수는 $0, 1$의 $2$개이다. 따라서 $P-Q$의 정수는 $2$개이다.\n(ii) $k=1$일 때: $P=\\{x\\mid 0<x<2\\}$, $Q=\\{x\\mid 1<x<3\\}$이므로 $P-Q=\\{x\\mid 0<x\\le 1\\}$의 정수는 $1$뿐($1$개)이다.\n(iii) $k>1$일 때: $k-1>0$이고 $2-k<1$이므로 $P$에 속하는 정수 중 $2-k$ 이하인 정수가 존재하지 않아 $P-Q$에 정수가 없다. (또는 $k\\ge 2$에서도 $2-k\\le 0<k-1$이므로 $P\\subset Q$가 되어 $P-Q=\\varnothing$이다.)\n따라서 구하는 양수 $k$의 범위는 $0<k<1$이며 정답은 ②이다.",
    "questionPlan": {
      "reason": "이차부등식 P=(k-1,k+1)과 절댓값 부등식 Q=(2-k,2+k)에 대해 P-Q의 정수 원소가 2개일 k 범위를 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "0<k<1, k=1, k>1로 구간을 나누어 P-Q에 속하는 정수 개수가 2개인 범위 0<k<1을 판별하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부등식 $q$의 분모를 제거해 $Q=(2-k, 2+k)$로 재구성하고 경계 $k=1$에서 정수 개수가 $1$개로 줄어듦을 판별하게 했다.",
    "primaryMethod": "$P=(k-1, k+1)$과 $Q=(2-k, 2+k)$를 구한 뒤 $k$의 크기를 $0<k<1, k=1, k>1$로 나눈다.",
    "decisiveStep": "$0<k<1$일 때만 $P-Q$에 정수 $0, 1$의 $2$개가 속함을 확인한다.",
    "crossConceptKeys": [
      "CC_QUADRATIC_INEQUALITY",
      "CC_ABSOLUTE_INEQUALITY"
    ],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "CASE_BRANCH",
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
    "category": "명제",
    "tags": [
      "코시-슈바르츠 부등식",
      "산술평균과 기하평균"
    ],
    "content": "$x>0$, $y>0$이고 $\\dfrac{1}{x}+\\dfrac{1}{y}=1$일 때, 〈보기〉에서 옳은 것만을 있는 대로 고른 것은? [4.9점]<br><div class=\"note-box\">ㄱ. $\\dfrac{1}{x^2}+\\dfrac{1}{y^2}\\ge\\dfrac{1}{2}$ &nbsp;&nbsp; ㄴ. $x+y\\ge 4$ &nbsp;&nbsp; ㄷ. $x^2+y^2\\ge 16$</div>",
    "choices": [
      "ㄱ, ㄴ",
      "ㄴ",
      "ㄱ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "①",
    "solution": "ㄱ. 코시-슈바르츠 부등식에 의하여 $(1^2+1^2)\\left(\\dfrac{1}{x^2}+\\dfrac{1}{y^2}\\right)\\ge\\left(\\dfrac{1}{x}+\\dfrac{1}{y}\\right)^2=1$이므로 $\\dfrac{1}{x^2}+\\dfrac{1}{y^2}\\ge\\dfrac{1}{2}$이다. (참)\nㄴ. $x+y=(x+y)\\left(\\dfrac{1}{x}+\\dfrac{1}{y}\\right)=2+\\dfrac{y}{x}+\\dfrac{x}{y}\\ge 2+2\\sqrt{\\dfrac{y}{x}\\cdot\\dfrac{x}{y}}=4$이다. (참)\nㄷ. [반례] $x=2, y=2$이면 $\\dfrac{1}{2}+\\dfrac{1}{2}=1$을 만족하지만 $x^2+y^2=8<16$이다. (거짓)\n따라서 옳은 것은 ㄱ, ㄴ이므로 정답은 ①이다.",
    "questionPlan": {
      "reason": "1/x+1/y=1 조건에서 코시-슈바르츠 부등식과 산술-기하 평균으로 세 부등식의 참·거짓을 판별하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "ㄱ, ㄴ의 부등식 증명과 ㄷ의 반례 x=y=2 (x^2+y^2=8<16)를 제시하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수 조건을 $\\dfrac{1}{x}+\\dfrac{1}{y}=1$로 바꾸고 ㄷ을 거짓($x^2+y^2\\ge 16$, 반례 $x=y=2$)으로 설계해 경계를 검증하게 했다.",
    "primaryMethod": "ㄱ은 코시-슈바르츠 부등식, ㄴ은 $(x+y)\\left(\\dfrac{1}{x}+\\dfrac{1}{y}\\right)$ 전개로 증명한다.",
    "decisiveStep": "ㄷ에 $x=y=2$를 대입해 $x^2+y^2=8<16$인 반례를 찾는다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE_VARS"
    ],
    "integrationPattern": "DIRECT",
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
    "points": 4.9,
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
    "category": "함수",
    "tags": [
      "함수방정식",
      "대칭성"
    ],
    "content": "정의역이 실수 전체의 집합인 함수 $f(x)$가 임의의 두 실수 $a, b$에 대하여 등식<br>$$f(a+b)+f(a-b)=2f(a)+2f(b)$$<br>를 만족시킨다. 〈보기〉에서 옳은 것만을 있는 대로 고른 것은? (단, $f(x)$는 상수함수가 아니다.) [4.9점]<br><div class=\"note-box\">ㄱ. $f(0)=0$ &nbsp;&nbsp; ㄴ. $f(-x)=-f(x)$ &nbsp;&nbsp; ㄷ. $f(1)=3$이면 $f(2^5)=3\\cdot 2^{10}$이다.</div>",
    "choices": [
      "ㄱ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "④",
    "solution": "ㄱ. $a=0, b=0$을 대입하면 $f(0)+f(0)=2f(0)+2f(0)$, 즉 $2f(0)=4f(0)$이므로 $f(0)=0$이다. (참)\nㄴ. $a=0, b=x$를 대입하면 $f(x)+f(-x)=2f(0)+2f(x)=2f(x)$이므로 $f(-x)=f(x)$이다. ($y$축 대칭이므로 $f(-x)=-f(x)$는 거짓이다.)\nㄷ. $b=a$를 대입하면 $f(2a)+f(0)=4f(a) \\implies f(2a)=4f(a)$이다.\n따라서 $f(2^5)=4f(2^4)=4^2 f(2^3)=\\cdots=4^5 f(1)=2^{10}\\cdot 3=3\\cdot 2^{10}$이다. (참)\n따라서 옳은 것은 ㄱ, ㄷ이므로 정답은 ④이다.",
    "questionPlan": {
      "reason": "이차형 함수방정식 f(a+b)+f(a-b)=2f(a)+2f(b)로부터 f(0), 우함수 성질, f(2^5) 값을 판별하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "a=b=0에서 f(0)=0, a=0에서 f(-x)=f(x), b=a에서 f(2a)=4f(a)를 도출해 ㄱ, ㄷ을 고르는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "ㄴ을 기함수 조건 $f(-x)=-f(x)$로 바꾸어 함정을 두고 ㄷ을 $f(1)=3, f(2^5)=3\\cdot 2^{10}$으로 재설계했다.",
    "primaryMethod": "$a=0, b=x$ 대입으로 $f(-x)=f(x)$임을 보여 ㄴ이 거짓임을 밝힌다.",
    "decisiveStep": "$b=a$ 대입으로 $f(2a)=4f(a)$를 얻어 $f(2^5)=4^5 f(1)=3\\cdot 2^{10}$을 확인한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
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
    "points": 5.0,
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
      "이차함수와 직선",
      "교점의 개수"
    ],
    "content": "함수 $f(x)=\\begin{cases}x&(x<2)\\\\-\\dfrac{1}{2}x+3&(x\\ge 2)\\end{cases}$에 대하여 합성함수 $y=(f\\circ f)(x)$의 그래프가 이차함수 $y=-x^2+4x+a$의 그래프와 오직 한 점에서 만날 때, 상수 $a$의 값은? [5점]",
    "choices": [
      "$-2$",
      "$-\\dfrac{9}{4}$",
      "$-\\dfrac{5}{2}$",
      "$-\\dfrac{11}{4}$",
      "$-3$"
    ],
    "answer": "②",
    "solution": "먼저 $(f\\circ f)(x)$를 구하면\n(i) $x<2$일 때: $f(x)=x<2$이므로 $(f\\circ f)(x)=f(x)=x$이다.\n(ii) $x\\ge 2$일 때: $f(x)=-\\dfrac{1}{2}x+3\\le 2$이다. $x=2$이면 $f(2)=2$이므로 $(f\\circ f)(2)=2$이고, $x>2$이면 $f(x)<2$이므로 $(f\\circ f)(x)=f(x)=-\\dfrac{1}{2}x+3$이다.\n따라서 $(f\\circ f)(x)=f(x)$이다.\n이제 $y=(f\\circ f)(x)$와 $y=-x^2+4x+a$가 오직 한 점에서 만날 조건을 구한다.\n$a>-2$이면 $x=2$에서 포물선의 함숫값 $4+a>2$이고 $x\\to\\pm\\infty$일 때 $-x^2+4x+a\\to-\\infty$이므로 두 반직선과 각각 만나 교점이 $2$개 이상이다. ($a=-2$이면 $(2,2)$ 외에도 왼쪽·오른쪽에서 더 만난다.)\n포물선이 왼쪽 반직선 $y=x$ ($x<2$)에 접하려면 $x^2-3x-a=0$의 판별식 $D_1=9+4a=0$, 즉 $a=-\\dfrac{9}{4}$이고 이때 접점의 $x$좌표는 $\\dfrac{3}{2}<2$이다. 또한 $a=-\\dfrac{9}{4}$일 때 오른쪽 반직선과의 방정식 $x^2-\\dfrac{9}{2}x+\\dfrac{21}{4}=0$의 판별식은 $\\dfrac{81}{4}-21=-\\dfrac{3}{4}<0$이므로 교점이 없다.\n(한편 오른쪽 반직선에 접하는 $a=-\\dfrac{33}{16}$에서는 $D_1=9-\\dfrac{33}{4}=\\dfrac{3}{4}>0$이므로 교점이 $3$개가 된다.)\n따라서 구하는 상수 $a$의 값은 $-\\dfrac{9}{4}$이며 정답은 ②이다.",
    "questionPlan": {
      "reason": "구간별 직선 함수 f(x)의 자기합성 (f∘f)(x)와 포물선 y=-x^2+4x+a가 오직 한 점에서 만날 조건을 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "(f∘f)(x)=f(x)임을 보이고 왼쪽 반직선 y=x에 접하는 a=-9/4에서 오른쪽 반직선 교점이 없음을 확인하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "오른쪽 직선 기울기를 $-\\dfrac{1}{2}$, 포물선을 $-x^2+4x+a$로 바꾸어 접점 판별과 교점 개수 경계를 검증하게 했다.",
    "primaryMethod": "$(f\\circ f)(x)=f(x)$임을 보인 뒤 두 반직선과 포물선의 접선 조건을 각각 구한다.",
    "decisiveStep": "왼쪽 반직선에 접하는 $a=-\\dfrac{9}{4}$일 때 오른쪽 반직선과 만나지 않아 교점이 유일함을 확인한다.",
    "crossConceptKeys": [
      "CC_QUADRATIC_DISCRIMINANT"
    ],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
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
    "points": 4.0,
    "questionType": "단답형",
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
      "역함수"
    ],
    "content": "[단답형 1] 일차함수 $f(x)$의 역함수를 $g(x)$라 할 때, 함수 $y=f(2x+5)$의 역함수를 $g(x)$에 대한 식으로 나타내면 $y=ag(x)+b$이다. 상수 $a, b$에 대하여 $ab$의 값을 구하시오. [4점]",
    "choices": [],
    "answer": "$-\\dfrac{5}{4}$",
    "solution": "$y=f(2x+5)$의 역함수를 구하기 위해 $x$와 $y$를 서로 바꾸면\n$$x=f(2y+5)$$\n양변에 $f$의 역함수 $g$를 적용하면 $g(x)=2y+5$이므로\n$$y=\\dfrac{1}{2}g(x)-\\dfrac{5}{2}$$\n따라서 $a=\\dfrac{1}{2}$, $b=-\\dfrac{5}{2}$이므로 $ab=\\dfrac{1}{2}\\cdot\\left(-\\dfrac{5}{2}\\right)=-\\dfrac{5}{4}$이다.",
    "questionPlan": {
      "reason": "합성된 일차함수 y=f(2x+5)의 역함수를 f^{-1}=g를 이용해 y=ag(x)+b 꼴로 구하는 단답형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "x=f(2y+5)에서 g(x)=2y+5로 정리해 a=1/2, b=-5/2, ab=-5/4를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "내부 일차식을 $2x+5$로 바꾸어 음수 상수 $b=-\\dfrac{5}{2}$와 음수 곱 $ab=-\\dfrac{5}{4}$가 나오게 했다.",
    "primaryMethod": "$x=f(2y+5)$에서 $g(x)=2y+5$를 얻어 $y$에 대하여 푼다.",
    "decisiveStep": "$a=\\dfrac{1}{2}$, $b=-\\dfrac{5}{2}$를 곱해 $-\\dfrac{5}{4}$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-104",
    "problemTypeKey": "PT_INVERSE_VALUE",
    "templateKey": "TPL_INVERSE_FUNCTION_FORM"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 5.0,
    "questionType": "단답형",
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
      "집합의 원소의 개수",
      "이차함수"
    ],
    "content": "[단답형 2] 집합 $A=\\{x\\mid x\\le 18\\text{인 자연수}\\}$와 자연수 $n$에 대하여 집합 $B_n$을 $B_n=\\{a(n-a)\\mid a\\in A\\}$로 정의하자. $n(B_n)$이 최소가 되도록 하는 $n$의 값을 $k$라 하고, $B_k$의 가장 작은 원소를 $\\alpha$라 할 때, $k+\\alpha$의 값을 구하시오. [5점]",
    "choices": [],
    "answer": "$37$",
    "solution": "$f(a)=a(n-a)=-\\left(a-\\dfrac{n}{2}\\right)^2+\\dfrac{n^2}{4}$은 직선 $a=\\dfrac{n}{2}$에 대하여 대칭인 이차함수이므로 $a_1+a_2=n$일 때 $f(a_1)=f(a_2)$가 된다.\n집합 $A=\\{1, 2, \\cdots, 18\\}$의 원소 $18$개가 두 개씩 모두 짝을 지어 같은 함숫값을 가지려면 대칭축 $\\dfrac{n}{2}$가 $1$과 $18$의 중점인 $\\dfrac{1+18}{2}=\\dfrac{19}{2}$일 때, 즉 $n=19$일 때 $n(B_{19})=9$로 최소가 된다.\n(실제로 $n\\ne 19$이면 $a\\in A$ 중 $n-a\\notin A$이거나 $a=\\dfrac{n}{2}$인 단독 원소가 생겨 $n(B_n)\\ge 10$이다.)\n따라서 $k=19$이고, $B_{19}=\\{1\\cdot 18,\\ 2\\cdot 17,\\ \\cdots,\\ 9\\cdot 10\\}$에서 가장 작은 원소는 $\\alpha=1\\cdot 18=18$이다.\n그러므로 $k+\\alpha=19+18=37$이다.",
    "questionPlan": {
      "reason": "이차식 a(n-a)의 치역 집합 B_n의 원소 개수가 최소가 되도록 대칭축 n/2를 결정하는 단답형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "1<=a<=18이 모두 2개씩 짝지어지는 n=19에서 n(B_19)=9 최소, 최솟값 18을 구해 37을 얻는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정의역 상한을 $18$로 바꾸어 대칭축이 반정수 $\\dfrac{19}{2}$일 때 $n(B_n)$이 $9$개로 최소가 됨을 추론하게 했다.",
    "primaryMethod": "$a(n-a)$의 대칭축 $\\dfrac{n}{2}$가 $A=\\{1, \\cdots, 18\\}$의 중점 $\\dfrac{19}{2}$와 일치할 때 원소가 모두 짝을 지음을 파악한다.",
    "decisiveStep": "$k=19$와 $B_{19}$의 최소 원소 $\\alpha=18$을 더해 $37$을 구한다.",
    "crossConceptKeys": [
      "CC_QUADRATIC_SYMMETRY"
    ],
    "conditionKeys": [
      "COND_NATURAL_VAR"
    ],
    "integrationPattern": "INTERDEPENDENT",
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
    "points": 6.0,
    "questionType": "단답형",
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
      "함수방정식",
      "역함수"
    ],
    "content": "[단답형 3] 모든 실수 $a, b$에 대하여 실수 전체에서 양의 실수 전체로의 일대일대응 $f$가 $f(a)f(b)=f(a+b)$를 만족시킬 때, $y=f(x)$의 역함수 $y=g(x)$의 성질로 옳은 것만을 〈보기〉에서 있는 대로 고르시오. (단, $f(x)>0$, $p>0$, $q>0$) [6점]<br><div class=\"note-box\">ㄱ. $g(1)=0$ &nbsp;&nbsp; ㄴ. $g\\left(\\dfrac{p}{q}\\right)=g(p)-g(q)$ &nbsp;&nbsp; ㄷ. $g(p^3)=3g(p)$</div>",
    "choices": [],
    "answer": "ㄱ, ㄴ, ㄷ",
    "solution": "ㄱ. $a=0, b=0$을 대입하면 $f(0)f(0)=f(0)$이고 $f(0)>0$이므로 $f(0)=1$이다. 따라서 $g(1)=0$이다. (참)\nㄴ. $g(p)=\\alpha$, $g(q)=\\beta$라 하면 $f(\\alpha)=p$, $f(\\beta)=q$이다. $f(\\alpha-\\beta)f(\\beta)=f(\\alpha)$이므로\n$$f(\\alpha-\\beta)=\\dfrac{f(\\alpha)}{f(\\beta)}=\\dfrac{p}{q} \\implies g\\left(\\dfrac{p}{q}\\right)=\\alpha-\\beta=g(p)-g(q)$$\n이다. (참)\nㄷ. $g(p)=\\alpha$라 하면 $f(\\alpha)=p$이므로 $f(3\\alpha)=f(\\alpha+\\alpha+\\alpha)=f(\\alpha)f(\\alpha)f(\\alpha)=p^3$이다. 따라서 $g(p^3)=3\\alpha=3g(p)$이다. (참)\n이상에서 옳은 것은 ㄱ, ㄴ, ㄷ이다.",
    "questionPlan": {
      "reason": "지수형 함수방정식 f(a)f(b)=f(a+b)의 역함수 g가 갖는 로그형 성질을 연역하는 단답형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "f(0)=1과 f(α-β)=p/q, f(3α)=p^3을 이용해 역함수 관계 ㄱ, ㄴ, ㄷ을 모두 증명하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "ㄴ을 몫의 성질 $g\\left(\\dfrac{p}{q}\\right)=g(p)-g(q)$로, ㄷ을 $g(p^3)=3g(p)$로 발전시켜 역함수 정의를 적용하게 했다.",
    "primaryMethod": "$g(p)=\\alpha, g(q)=\\beta$로 두고 $f(\\alpha)=p, f(\\beta)=q$를 주어진 식에 대입한다.",
    "decisiveStep": "$f(\\alpha-\\beta)=\\dfrac{p}{q}$와 $f(3\\alpha)=p^3$에서 ㄴ, ㄷ이 참임을 보인다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE_VARS"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-104",
    "problemTypeKey": "PT_INVERSE_VALUE",
    "templateKey": "TPL_INVERSE_FUNCTION_FORM"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 10.0,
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
      "집합의 원소의 개수",
      "문장제"
    ],
    "content": "[서술형 1] 매산고등학교 학생 $250$명을 대상으로 두 체험 활동 장소로 서울과 경주를 신청한 학생 수를 조사하였더니 서울을 신청한 학생이 경주를 신청한 학생보다 $30$명이 많았고, 어느 장소도 신청하지 않은 학생은 하나 이상의 장소를 신청한 학생보다 $90$명이 적었다. 체험 활동 장소로 경주만 신청한 학생 수의 최댓값과 최솟값의 합을 구하는 과정을 서술하시오. [10점]",
    "choices": [],
    "answer": "$70$",
    "solution": "전체 학생 집합을 $U$, 서울과 경주를 신청한 학생의 집합을 각각 $S, G$라 하면 $n(U)=250$이다.\n하나 이상의 장소를 신청한 학생 수는 $n(S\\cup G)$이고, 어느 장소도 신청하지 않은 학생 수는 $n((S\\cup G)^C)=250-n(S\\cup G)$이다.\n조건에서 $250-n(S\\cup G)=n(S\\cup G)-90$이므로 $2n(S\\cup G)=340$, 즉 $n(S\\cup G)=170$이다.\n경주를 신청한 학생 수를 $n(G)=x$라 하면 $n(S)=x+30$이다.\n이때 $n(S\\cap G)=n(S)+n(G)-n(S\\cup G)=2x+30-170=2x-140$이고,\n$$0\\le n(S\\cap G)\\le n(G),\\quad n(S)\\le n(S\\cup G)$$\n이므로 $2x-140\\ge 0 \\implies x\\ge 70$, 그리고 $x+30\\le 170 \\implies x\\le 140$이다.\n따라서 $70\\le x\\le 140$이고, 경주만 신청한 학생 수는\n$$n(G-S)=n(S\\cup G)-n(S)=170-(x+30)=140-x$$\n이다. 그러므로 $x=70$일 때 최댓값은 $70$, $x=140$일 때 최솟값은 $0$이므로 구하는 합은 $70+0=70$이다.",
    "questionPlan": {
      "reason": "두 집합의 합집합·여집합·교집합 부등식 조건으로 차집합 G-S의 최대·최소를 구하는 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "n(S∪G)=170과 교집합·부분집합 부등식에서 70<=x<=140을 구하고 n(G-S)=140-x의 최대·최소 합 70을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "전체 학생 $250$명과 차 $90$명으로 재설정하고 더 적은 쪽(경주)만 신청한 학생 수 $n(G-S)$의 최대·최소 합을 구하게 했다.",
    "primaryMethod": "$n((S\\cup G)^C)=n(S\\cup G)-90$에서 $n(S\\cup G)=170$을 구한다.",
    "decisiveStep": "$0\\le n(S\\cap G)$와 $n(S)\\le 170$에서 $70\\le x\\le 140$을 얻어 $n(G-S)=140-x$의 최댓값 $70$, 최솟값 $0$을 구한다.",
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
    "points": 10.0,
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
    "category": "함수",
    "tags": [
      "합성함수",
      "정육각형",
      "삼각형의 넓이"
    ],
    "content": "[서술형 2] 그림과 같이 한 변의 길이가 $1$인 정육각형 $ABCDEF$가 있다. 점 $P$는 점 $A$에서 출발하여 점 $F$까지 화살표 방향으로 정육각형 $ABCDEF$의 변을 따라 움직인다. 점 $P$가 점 $A$로부터 움직인 거리가 $x$ ($0<x<5$)일 때, 삼각형 $PFA$의 넓이를 $f(x)$라 하자. 함수 $f(x)$에 대하여 $(f\\circ f)(a)=\\dfrac{3}{16}$인 모든 실수 $a$의 값의 곱을 구하는 과정을 서술하시오. [10점]<div style=\"margin:12px 0;text-align:center;\"><svg viewBox=\"0 0 240 210\" width=\"240\" height=\"210\" style=\"max-width:100%;height:auto;background:#fff;border:1px solid #e5e7eb;border-radius:6px;\"><defs><marker id=\"arr20\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#dc2626\"/></marker></defs><polygon points=\"82.5,170 157.5,170 195,105 157.5,40 82.5,40 45,105\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"1.8\"/><polygon points=\"176.25,137.5 45,105 82.5,170\" fill=\"#dbeafe\" fill-opacity=\"0.7\" stroke=\"#2563eb\" stroke-width=\"1.5\"/><circle cx=\"176.25\" cy=\"137.5\" r=\"3.5\" fill=\"#dc2626\"/><line x1=\"100\" y1=\"178\" x2=\"142\" y2=\"178\" stroke=\"#dc2626\" stroke-width=\"1.5\" marker-end=\"url(#arr20)\"/><g font-family=\"sans-serif\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"bold\"><text x=\"74\" y=\"185\">A</text><text x=\"158\" y=\"185\">B</text><text x=\"202\" y=\"109\">C</text><text x=\"158\" y=\"34\">D</text><text x=\"74\" y=\"34\">E</text><text x=\"31\" y=\"109\">F</text><text x=\"184\" y=\"142\" fill=\"#dc2626\">P</text></g><text x=\"120\" y=\"196\" text-anchor=\"middle\" font-size=\"11\" fill=\"#475569\">1</text></svg></div>",
    "choices": [],
    "answer": "$4$",
    "solution": "정육각형 $ABCDEF$의 한 변의 길이가 $1$이므로 $\\overline{AF}=1$이고, 변 $AF$에서 각 꼭짓점까지의 거리를 구하면 $A, F$는 $0$, $B, E$는 $1\\cdot\\sin 60^\\circ=\\dfrac{\\sqrt{3}}{2}$, $C, D$는 $\\sqrt{3}$이다.\n따라서 구간별 삼각형 $PFA$의 넓이 $f(x)$는 다음과 같다.\n(i) $0<x\\le 1$ ($P$가 변 $AB$ 위): 높이 $\\dfrac{\\sqrt{3}}{2}x$이므로 $f(x)=\\dfrac{1}{2}\\cdot 1\\cdot\\dfrac{\\sqrt{3}}{2}x=\\dfrac{\\sqrt{3}}{4}x$\n(ii) $1\\le x\\le 2$ ($P$가 변 $BC$ 위): 높이가 $\\dfrac{\\sqrt{3}}{2}$에서 $\\sqrt{3}$까지 일정한 비율로 증가하므로 $f(x)=\\dfrac{\\sqrt{3}}{4}x$\n(iii) $2\\le x\\le 3$ ($P$가 변 $CD$ 위): 높이가 $\\sqrt{3}$으로 일정하므로 $f(x)=\\dfrac{\\sqrt{3}}{2}$\n(iv) $3\\le x<5$ ($P$가 변 $DE, EF$ 위): 대칭성에 의하여 $f(x)=\\dfrac{\\sqrt{3}}{4}(5-x)$\n이제 $t=f(a)$라 하면 $0<t\\le\\dfrac{\\sqrt{3}}{2}$이고 $f(t)=\\dfrac{3}{16}$이다.\n$t\\le\\dfrac{\\sqrt{3}}{2}<2$이므로 $f(t)=\\dfrac{\\sqrt{3}}{4}t=\\dfrac{3}{16} \\implies t=\\dfrac{3}{4\\sqrt{3}}=\\dfrac{\\sqrt{3}}{4}$이다.\n즉 $f(a)=\\dfrac{\\sqrt{3}}{4}$이므로\n$0<a\\le 2$에서 $\\dfrac{\\sqrt{3}}{4}a=\\dfrac{\\sqrt{3}}{4} \\implies a=1$,\n$3\\le a<5$에서 $\\dfrac{\\sqrt{3}}{4}(5-a)=\\dfrac{\\sqrt{3}}{4} \\implies a=4$이다.\n따라서 모든 실수 $a$의 값의 곱은 $1\\times 4=4$이다.",
    "questionPlan": {
      "reason": "한 변의 길이가 1인 정육각형 ABCDEF와 삼각형 PFA 및 이동 방향 화살표를 인라인 SVG로 구현함",
      "mode": "RENDERED_SVG"
    },
    "solutionPlan": {
      "reason": "정육각형 변 위의 점 P에 대한 넓이 함수 f(x)를 세우고 f(f(a))=3/16에서 a=1, 4의 곱 4를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "SVG 도식을 복원하고 방정식 우변을 $\\dfrac{3}{16}$으로, 묻는 목표를 모든 실수 $a$의 값의 곱으로 전환했다.",
    "primaryMethod": "변 $AF$로부터 각 변 위 점 $P$의 높이를 구해 $f(x)$를 구간별로 세운다.",
    "decisiveStep": "$f(t)=\\dfrac{3}{16}$에서 $t=\\dfrac{\\sqrt{3}}{4}$를 구하고 $f(a)=\\dfrac{\\sqrt{3}}{4}$의 해 $a=1, 4$의 곱 $4$를 구한다.",
    "crossConceptKeys": [
      "CC_TRIANGLE_AREA",
      "CC_REGULAR_HEXAGON"
    ],
    "conditionKeys": [
      "COND_DOMAIN_BOUNDS"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-102",
    "problemTypeKey": "PT_COMPOSITION_EVALUATION",
    "templateKey": "TPL_COMPOSITION_VALUE_DIRECT"
  }
];
