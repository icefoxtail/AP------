window.examTitle = "21_금당고_2학기_중간_고1_유사2";
window.examDisplayTitle = "2021 금당고 2학기 중간고사 고1 수학 유사2";
window.examMeta = {
  "stem": "21_금당고_2학기_중간_고1_유사2",
  "sourceArchiveFile": "original/high/h1/2mid/21_금당고_2학기_중간_고1_기출.js",
  "examFolder": "2mid",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 22,
  "totalScore": 100.0,
  "ans_seq": [
    2,
    1,
    4,
    1,
    5,
    3,
    4,
    2,
    1,
    5,
    3,
    4,
    2,
    4,
    3,
    3,
    1,
    5,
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
    "points": 3.5,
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
      "집합의 뜻",
      "공집합"
    ],
    "content": "다음 〈보기〉의 모임 중에서 집합이 아닌 것만을 있는 대로 고른 것은? [3.5점]<br>〈보기〉<br>ㄱ. $10$보다 큰 홀수의 모임<br>ㄴ. 우리 반에서 노래를 잘하는 학생의 모임<br>ㄷ. 방정식 $x^2+4=0$의 실수인 해의 모임<br>ㄹ. $1$에 가까운 자연수의 모임",
    "choices": [
      "ㄱ, ㄴ",
      "ㄴ, ㄹ",
      "ㄴ, ㄷ",
      "ㄱ, ㄷ",
      "ㄷ, ㄹ"
    ],
    "answer": "②",
    "solution": "ㄱ. $10$보다 큰 홀수는 $11, 13, 15, \\cdots$로 기준이 명확하므로 집합이다.\nㄴ. '잘하는'의 기준이 명확하지 않으므로 집합이 아니다.\nㄷ. 방정식 $x^2+4=0$의 실수인 해는 없으므로 공집합 $\\varnothing$이며, 기준이 명확하므로 집합이다.\nㄹ. '가까운'의 기준이 명확하지 않으므로 집합이 아니다.\n따라서 집합이 아닌 것은 ㄴ, ㄹ이므로 정답은 ②이다.",
    "questionPlan": {
      "reason": "집합이 아닌 모임을 〈보기〉 조합으로 판별하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "각 모임의 기준 명확성과 공집합의 집합 여부를 판정하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단일 선지 고르기에서 공집합 함정이 포함된 〈보기〉 조합형으로 발전시켰다.",
    "primaryMethod": "대상을 분명히 정할 수 없는 주관적 기준의 모임을 가려낸다.",
    "decisiveStep": "방정식 $x^2+4=0$의 실수 해 모임이 공집합으로서 집합임을 확인한다.",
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
    "points": 3.5,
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
      "차집합",
      "집합의 원소의 개수"
    ],
    "content": "두 집합 $A=\\{x\\mid x\\text{는 }10\\text{ 이하의 양의 짝수}\\}$, $B=\\{x\\mid x\\text{는 }12\\text{보다 작은 }12\\text{의 양의 약수}\\}$에 대하여 $n(A-B)+n(B-A)$의 값은? [3.5점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "①",
    "solution": "$A=\\{2, 4, 6, 8, 10\\}$, $B=\\{1, 2, 3, 4, 6\\}$이므로 $A\\cap B=\\{2, 4, 6\\}$이다.\n따라서 $A-B=\\{8, 10\\}$, $B-A=\\{1, 3\\}$이므로\n$n(A-B)+n(B-A)=2+2=4$\n이다. 정답은 ①이다.",
    "questionPlan": {
      "reason": "조건제시법 두 집합의 대칭차집합 원소 개수를 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "각 집합을 원소나열법으로 바꾸어 차집합 개수를 더하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 교집합 개수에서 대칭차집합 원소 개수 $n(A-B)+n(B-A)$로 목표를 전환했다.",
    "primaryMethod": "두 집합을 원소나열법으로 나타낸 뒤 $A-B$와 $B-A$의 원소를 각각 구한다.",
    "decisiveStep": "$A\\cap B=\\{2, 4, 6\\}$을 제외해 $2+2=4$를 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-089",
    "problemTypeKey": "PT_SET_OPERATION",
    "templateKey": "TPL_DIRECT_MIXED_OPERATION"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3.8,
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
      "진부분집합"
    ],
    "content": "두 집합 $A=\\{1, 2, 3, 4, 5, 6\\}$, $B=\\{2, 4\\}$에 대하여 $B\\subset X\\subset A,\\ X\\ne B$이고 $6\\notin X$를 만족시키는 집합 $X$의 개수는? [3.8점]",
    "choices": [
      "$3$",
      "$4$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "④",
    "solution": "$B\\subset X\\subset A,\\ X\\ne B$이고 $6\\notin X$이므로, 집합 $X$는 원소 $2, 4$를 반드시 포함하고 원소 $6$을 포함하지 않는 $A$의 부분집합 중 $X\\ne B$인 집합이다.\n나머지 원소 $1, 3, 5$의 포함 여부를 결정하는 경우의 수는 $2^3=8$이고, 이 중 $X=B=\\{2, 4\\}$인 $1$가지를 제외해야 하므로 구하는 집합 $X$의 개수는 $8-1=7$이다.\n따라서 정답은 ④이다.",
    "questionPlan": {
      "reason": "진부분집합과 제외 원소 조건이 결합된 부분집합 개수를 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "2^3개에서 X=B인 1개를 제외해 7을 얻는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 $B\\subseteq X\\subseteq A$에서 진부분집합($B\\subset X$)과 원소 제외($6\\notin X$) 조건을 결합했다.",
    "primaryMethod": "$2, 4$ 포함 및 $6$ 제외 조건에서 남은 $3$원소의 부분집합 수 $2^3$을 먼저 구한다.",
    "decisiveStep": "$B\\subset X$이므로 $X=B$인 $1$가지를 빼서 $7$을 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_DISTINCT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-083",
    "problemTypeKey": "PT_SUBSET_COUNT",
    "templateKey": "TPL_SUBSET_COUNT_POWERSET_BASIC"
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
    "subUnitKey": "H15-SB-02-PROOF",
    "conceptClusterKey": "H15-SB-02-PROOF",
    "category": "명제",
    "tags": [
      "절대부등식",
      "산술평균과 기하평균"
    ],
    "content": "$x>1$일 때, 함수 $f(x)=4x+\\dfrac{9}{x-1}$의 최솟값은? [3.8점]",
    "choices": [
      "$16$",
      "$12$",
      "$13$",
      "$14$",
      "$15$"
    ],
    "answer": "①",
    "solution": "$x>1$이므로 $x-1>0$이다. 주어진 식을 변형하면\n$f(x)=4(x-1)+\\dfrac{9}{x-1}+4$\n이다. 산술평균과 기하평균의 관계에 의하여\n$4(x-1)+\\dfrac{9}{x-1}+4\\ge 2\\sqrt{4(x-1)\\cdot\\dfrac{9}{x-1}}+4=2\\cdot 6+4=16$\n(단, 등호는 $4(x-1)=\\dfrac{9}{x-1}$, 즉 $x=\\dfrac{5}{2}$일 때 성립)이다.\n따라서 최솟값은 $16$이므로 정답은 ①이다.",
    "questionPlan": {
      "reason": "x>1 조건에서 식을 x-1 꼴로 변형해 산술·기하평균을 적용하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "4(x-1)+9/(x-1)+4로 분리해 최솟값 16을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 $ax+\\frac{b}{x}$ 형태를 $x>1$ 평행이동 변형으로 발전시켜 상수항 $+4$ 보정을 요구했다.",
    "primaryMethod": "$4x=4(x-1)+4$로 변형하여 곱이 상수가 되도록 만든다.",
    "decisiveStep": "산술·기하평균으로 $12$를 얻은 뒤 분리한 $+4$를 더해 $16$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-099",
    "problemTypeKey": "PT_ABSOLUTE_INEQUALITY_PROOF",
    "templateKey": null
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
      "명제의 참과 거짓"
    ],
    "content": "두 조건 $p, q$에 대하여 명제 '$p\\to \\sim q$'의 역이 참일 때, 다음 중 항상 참인 명제는? [3.8점]",
    "choices": [
      "$p\\to q$",
      "$q\\to p$",
      "$\\sim q\\to \\sim p$",
      "$p\\to \\sim q$",
      "$\\sim p\\to q$"
    ],
    "answer": "⑤",
    "solution": "명제 '$p\\to \\sim q$'의 역은 '$\\sim q\\to p$'이다.\n이 명제가 참이므로 그 대우인 '$\\sim p\\to q$'도 항상 참이다.\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "reason": "명제의 역과 대우의 참·거짓 동치 관계를 판별하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "역 ~q->p의 대우인 ~p->q가 항상 참임을 밝히는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "가정과 결론의 부정 위치를 바꾼 '$p\\to \\sim q$'의 역으로부터 대우 명제를 추론하게 했다.",
    "primaryMethod": "'$p\\to \\sim q$'의 역인 '$\\sim q\\to p$'를 먼저 세운다.",
    "decisiveStep": "'$\\sim q\\to p$'의 대우가 '$\\sim p\\to q$'임을 확인한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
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
      "구간별 함수",
      "함숫값"
    ],
    "content": "함수 $f(x)=\\begin{cases}x^2-1 & (x\\ge 0)\\\\ 2x+3 & (x<0)\\end{cases}$에 대하여 $f(f(-2))+f(2)$의 값은? [3.8점]",
    "choices": [
      "$0$",
      "$2$",
      "$4$",
      "$6$",
      "$8$"
    ],
    "answer": "③",
    "solution": "$-2<0$이므로 $f(-2)=2(-2)+3=-1$이다.\n다시 $-1<0$이므로 $f(f(-2))=f(-1)=2(-1)+3=1$이다.\n한편 $2\\ge 0$이므로 $f(2)=2^2-1=3$이다.\n따라서 $f(f(-2))+f(2)=1+3=4$이므로 정답은 ③이다.",
    "questionPlan": {
      "reason": "구간별로 정의된 함수의 합성 함숫값과 일반 함숫값을 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "부호 구간에 맞게 f(-2)=-1, f(-1)=1, f(2)=3을 계산하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 $f(1)+f(-1)$ 대입을 $f(f(-2))+f(2)$ 합성 연계 계산으로 발전시켰다.",
    "primaryMethod": "입력값의 부호에 따라 $x\\ge 0$ 또는 $x<0$ 구간 식을 선택해 대입한다.",
    "decisiveStep": "$f(-2)=-1<0$이므로 $f(-1)$도 음수 구간 식에 대입함을 놓치지 않는다.",
    "crossConceptKeys": [
      "CC_PIECEWISE"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-102",
    "problemTypeKey": "PT_COMPOSITION_EVALUATION",
    "templateKey": "TPL_COMPOSITION_VALUE_DIRECT"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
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
      "일차함수"
    ],
    "content": "두 함수 $f(x)=2x-1$, $g(x)=\\dfrac{x+3}{2}$에 대하여 $(f\\circ g)(a)=7$을 만족시키는 상수 $a$의 값은? [3.8점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "④",
    "solution": "f(g(a))=2\\cdot\\dfrac{a+3}{2}-1=a+3-1=a+2$이다.\n$a+2=7$이므로 $a=5$이다.\n따라서 정답은 ④이다.",
    "questionPlan": {
      "reason": "합성함수 값이 주어졌을 때 역으로 미지수 a를 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "(f∘g)(a)=a+2=7에서 a=5를 푸는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 $(f\\circ g)(3)$ 계산에서 함숫값 $7$이 주어질 때의 미지수 $a$ 역산으로 역할을 전환했다.",
    "primaryMethod": "f(g(a))$를 $a$에 대한 식으로 정리한다.",
    "decisiveStep": "$a+2=7$을 풀어 $a=5$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-102",
    "problemTypeKey": "PT_COMPOSITION_EVALUATION",
    "templateKey": "TPL_COMPOSITION_VALUE_DIRECT"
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
      "진리집합",
      "삼단논법"
    ],
    "content": "전체집합 $U$에서 세 조건 $p, q, r$의 진리집합 $P, Q, R$가 $P\\cup Q=P$, $P\\cap R=\\varnothing$이고 모두 공집합이 아닐 때, 다음 중 항상 참인 명제는? [4.0점]",
    "choices": [
      "$p\\to q$",
      "$r\\to \\sim q$",
      "$\\sim p\\to r$",
      "$q\\to r$",
      "$\\sim q\\to \\sim r$"
    ],
    "answer": "②",
    "solution": "$P\\cup Q=P$이므로 $Q\\subset P$이다.\n또한 $P\\cap R=\\varnothing$이므로 $R\\subset P^C$이고 $P\\subset R^C$이다.\n따라서 $Q\\subset P\\subset R^C$이고, 그 여집합의 포함 관계는 $R\\subset P^C\\subset Q^C$이다.\n그러므로 $R\\subset Q^C$가 성립하여 명제 '$r\\to \\sim q$'가 항상 참이다.\n따라서 정답은 ②이다.",
    "questionPlan": {
      "reason": "집합 연산 조건을 포함 관계로 해석해 항상 참인 명제를 찾는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "P∪Q=P에서 Q⊂P, P∩R=∅에서 R⊂P^C⊂Q^C를 이끌어내는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "여집합 포함 조건을 $P\\cup Q=P$ 합집합 연산으로 전환해 포함 관계 해석 단계를 추가했다.",
    "primaryMethod": "$P\\cup Q=P\\iff Q\\subset P$와 $P\\cap R=\\varnothing\\iff R\\subset P^C$를 결합한다.",
    "decisiveStep": "$R\\subset P^C\\subset Q^C$에서 $r\\to \\sim q$가 참임을 확정한다.",
    "crossConceptKeys": [
      "CC_SET_OP"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-096",
    "problemTypeKey": "PT_NEC_SUFF_RELATION",
    "templateKey": "TPL_NEC_SUFF_DIRECT_JUDGMENT"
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
    "subUnitKey": "H15-SB-02-NECESSARY_SUFFICIENT",
    "conceptClusterKey": "H15-SB-02-NECESSARY_SUFFICIENT",
    "category": "명제",
    "tags": [
      "명제의 부정",
      "이차부등식"
    ],
    "content": "명제 '어떤 실수 $x$에 대하여 $x^2-2kx+3k+4\\le 0$이다.'의 부정이 참이 되도록 하는 모든 정수 $k$의 개수는? [4.0점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "①",
    "solution": "주어진 명제의 부정은 '모든 실수 $x$에 대하여 $x^2-2kx+3k+4>0$이다.'이다.\n이 명제가 참이 되려면 이차방정식 $x^2-2kx+3k+4=0$의 판별식 $D$가 $D<0$이어야 한다.\n$\\dfrac{D}{4}=k^2-(3k+4)=k^2-3k-4=(k+1)(k-4)<0$\n이므로 $-1<k<4$이다.\n따라서 정수 $k$는 $0, 1, 2, 3$의 $4$개이므로 정답은 ①이다.",
    "questionPlan": {
      "reason": "어떤 명제의 부정을 모든 명제로 바꾼 뒤 판별식으로 정수 개수를 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "부정 명제 x^2-2kx+3k+4>0의 판별식 D<0을 풀어 정수 개수를 세는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부등호 등호 유무($\\le$의 부정 $\\to >$)에 따른 경계 제외와 정수 개수 카운트로 목표를 전환했다.",
    "primaryMethod": "주어진 명제의 부정이 '모든 실수 $x$에 대하여 $>0$'임을 정확히 세운다.",
    "decisiveStep": "판별식 $D/4=(k+1)(k-4)<0$에서 경계를 제외한 정수 $0, 1, 2, 3$을 센다.",
    "crossConceptKeys": [
      "CC_QUAD_INEQ"
    ],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-097",
    "problemTypeKey": "PT_NEC_SUFF_RELATION",
    "templateKey": null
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
    "standardUnitKey": "H15-SB-01",
    "subUnitKey": "H15-SB-01-SET_BASIC",
    "conceptClusterKey": "H15-SB-01-SET_BASIC",
    "category": "집합",
    "tags": [
      "부분집합",
      "원소의 합"
    ],
    "content": "집합 $A=\\{1, 2, 3, 5, 7\\}$의 공집합이 아닌 모든 부분집합에 대하여 각 집합의 가장 큰 원소를 모두 더한 값은? [4.1점]",
    "choices": [
      "$145$",
      "$153$",
      "$161$",
      "$165$",
      "$169$"
    ],
    "answer": "⑤",
    "solution": "공집합이 아닌 $A$의 부분집합에서 가장 큰 원소별 부분집합의 개수는 다음과 같다.\n• 가장 큰 원소가 $7$인 경우: $7$을 포함하고 $\\{1, 2, 3, 5\\}$의 부분집합을 고르므로 $2^4=16$개 $\\to 7\\times 16=112$\n• 가장 큰 원소가 $5$인 경우: $5$를 포함하고 $7$을 제외하므로 $2^3=8$개 $\\to 5\\times 8=40$\n• 가장 큰 원소가 $3$인 경우: $2^2=4$개 $\\to 3\\times 4=12$\n• 가장 큰 원소가 $2$인 경우: $2^1=2$개 $\\to 2\\times 2=4$\n• 가장 큰 원소가 $1$인 경우: $2^0=1$개 $\\to 1\\times 1=1$\n따라서 구하는 총합은 $112+40+12+4+1=169$이므로 정답은 ⑤이다.",
    "questionPlan": {
      "reason": "모든 비공집합 부분집합의 최댓값 총합을 원소별로 분류해 계산하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "최대 원소가 7, 5, 3, 2, 1인 부분집합의 개수를 각각 곱해 더하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원소 $4$개짜리 최소원소 합에서 원소 $5$개짜리 최대원소 합으로 방향과 규모를 발전시켰다.",
    "primaryMethod": "가장 큰 원소가 $k$인 부분집합의 개수가 $k$보다 작은 원소들로만 이루어진 $2^{r}$개임을 이용한다.",
    "decisiveStep": "$7\\cdot 16+5\\cdot 8+3\\cdot 4+2\\cdot 2+1\\cdot 1=169$를 빠짐없이 더한다.",
    "crossConceptKeys": [
      "CC_CASE_COUNT"
    ],
    "conditionKeys": [
      "COND_NONEMPTY"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-083",
    "problemTypeKey": "PT_SUBSET_COUNT",
    "templateKey": "TPL_SUBSET_COUNT_POWERSET_BASIC"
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
    "standardUnitKey": "H15-SB-01",
    "subUnitKey": "H15-SB-01-SET_COUNT",
    "conceptClusterKey": "H15-SB-01-SET_COUNT",
    "category": "집합",
    "tags": [
      "집합의 원소의 개수",
      "드모르간법칙"
    ],
    "content": "전체집합 $U$의 두 부분집합 $A, B$에 대하여 $n(U)=45$, $n(A^C)=21$, $n(B)=28$, $n((A-B)\\cup(B-A))=24$일 때, $n(A^C\\cap B^C)$의 값은? [4.1점]",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "③",
    "solution": "$n(A)=n(U)-n(A^C)=45-21=24$이다.\n$n((A-B)\\cup(B-A))=n(A)+n(B)-2n(A\\cap B)$이므로\n$24=24+28-2n(A\\cap B)$에서 $2n(A\\cap B)=28$, 즉 $n(A\\cap B)=14$이다.\n따라서 $n(A\\cup B)=n(A)+n(B)-n(A\\cap B)=24+28-14=38$이므로\n$n(A^C\\cap B^C)=n((A\\cup B)^C)=n(U)-n(A\\cup B)=45-38=7$이다.\n따라서 정답은 ③이다.",
    "questionPlan": {
      "reason": "여집합과 대칭차집합 원소 개수를 이용해 합집합 여집합의 개수를 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "n(A)=24와 n(A∩B)=14를 차례로 구한 뒤 n(U)-n(A∪B)를 계산하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 $n(A\\cup B)$ 구하기에 $n(U), n(A^C)$를 결합해 최종 $n(A^C\\cap B^C)$를 구하도록 발전시켰다.",
    "primaryMethod": "$n(A)=45-21=24$를 구한 뒤 대칭차집합 공식으로 $n(A\\cap B)=14$를 찾는다.",
    "decisiveStep": "드모르간 법칙으로 $n(A^C\\cap B^C)=n(U)-n(A\\cup B)=7$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-087",
    "problemTypeKey": "PT_SET_CARDINALITY",
    "templateKey": "TPL_OPERATION_CARDINALITY_COMPOSITE"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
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
      "절댓값 부등식"
    ],
    "content": "세 조건 $p: |x-1|\\le 4$, $q: a-2\\le x\\le 8$, $r: b\\le x\\le 3$에 대하여 $p$가 $q$이기 위한 충분조건이고 $p$가 $r$이기 위한 필요조건일 때, $a$의 최댓값에서 $b$의 최솟값을 뺀 값은? [4.1점]",
    "choices": [
      "$-2$",
      "$0$",
      "$1$",
      "$2$",
      "$4$"
    ],
    "answer": "④",
    "solution": "세 조건의 진리집합을 각각 $P, Q, R$라 하면\n$P=\\{x\\mid -3\\le x\\le 5\\}$, $Q=\\{x\\mid a-2\\le x\\le 8\\}$, $R=\\{x\\mid b\\le x\\le 3\\}$이다.\n$p$가 $q$이기 위한 충분조건이므로 $P\\subset Q$이어야 한다. 따라서 $a-2\\le -3$, 즉 $a\\le -1$이므로 $a$의 최댓값은 $-1$이다.\n$p$가 $r$이기 위한 필요조건이므로 $R\\subset P$이어야 한다. 따라서 $b\\ge -3$이므로 $b$의 최솟값은 $-3$이다.\n그러므로 $a$의 최댓값에서 $b$의 최솟값을 뺀 값은 $-1-(-3)=2$이다.\n따라서 정답은 ④이다.",
    "questionPlan": {
      "reason": "절댓값 조건을 부등식으로 풀고 충분·필요조건 포함 관계로 경계값을 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "P⊂Q와 R⊂P로부터 a의 최댓값 -1과 b의 최솟값 -3을 구해 빼는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 구간을 절댓값 부등식 $|x-1|\\le 4$로 바꾸고 음수 경계값의 차를 구하도록 발전시켰다.",
    "primaryMethod": "$|x-1|\\le 4$를 $-3\\le x\\le 5$로 푼 뒤 $P\\subset Q$와 $R\\subset P$를 적용한다.",
    "decisiveStep": "음수 최댓값 $-1$과 최솟값 $-3$의 차 $-1-(-3)=2$를 부호 실수 없이 구한다.",
    "crossConceptKeys": [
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
    "subUnitKey": "H15-SB-03-FUNCTION_RELATION",
    "conceptClusterKey": "H15-SB-03-FUNCTION_RELATION",
    "category": "함수",
    "tags": [
      "항등함수",
      "상수함수",
      "일대일대응"
    ],
    "content": "집합 $X=\\{1, 2, 3, 4\\}$에서 $X$로의 세 함수 $f, g, h$에 대하여 $f$는 항등함수, $g$는 상수함수, $h$는 일대일대응이다. $f(3)=g(3)=h(3)$, $h(1)+h(4)=f(1)+g(4)+1$, $h(1)>h(4)$일 때, $f(2)+g(1)+h(4)$의 값은? [4.1점]",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "②",
    "solution": "$f$는 항등함수이므로 $f(1)=1, f(2)=2, f(3)=3, f(4)=4$이다.\n$g$는 상수함수이고 $g(3)=f(3)=3$이므로 모든 $x\\in X$에 대하여 $g(x)=3$이다.\n또한 $h(3)=3$이고 $h$는 일대일대응이므로 $h(1), h(2), h(4)$는 $1, 2, 4$ 중 서로 다른 값이다.\n$h(1)+h(4)=f(1)+g(4)+1=1+3+1=5$이고 $\\{1, 2, 4\\}$ 중 합이 $5$인 두 수는 $1, 4$뿐이다.\n$h(1)>h(4)$이므로 $h(1)=4, h(4)=1$이다.\n따라서 $f(2)+g(1)+h(4)=2+3+1=6$이므로 정답은 ②이다.",
    "questionPlan": {
      "reason": "항등함수·상수함수·일대일대응의 성질을 연립해 함숫값을 확정하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "f(3)=g(3)=h(3)=3으로부터 g(x)=3을 얻고 h(1)+h(4)=5를 푸는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱식 조건 대신 합과 대소 조건 $h(1)+h(4)=5, h(1)>h(4)$로 일대일대응 원소를 추론하게 했다.",
    "primaryMethod": "항등함수 $f(3)=3$으로 상수함수 $g(x)=3$과 $h(3)=3$을 먼저 고정한다.",
    "decisiveStep": "남은 치역 $\\{1, 2, 4\\}$ 중 $h(1)+h(4)=5$인 쌍에서 $h(1)>h(4)$로 $h(4)=1$을 확정한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_BIJECTION"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-106",
    "problemTypeKey": "PT_ONE_TO_ONE_BIJECTION",
    "templateKey": "TPL_BIJECTION_JUDGMENT_CONDITION"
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
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-COMPOSITE_FUNCTION",
    "conceptClusterKey": "H15-SB-03-COMPOSITE_FUNCTION",
    "category": "함수",
    "tags": [
      "합성함수",
      "교점의 개수"
    ],
    "content": "집합 $X=[0, 4]$에서 정의된 두 함수 $f: X\\to X$, $g: X\\to X$의 그래프가 아래 그림과 같을 때, 방정식 $(f\\circ g)(x)=x$의 서로 다른 실근의 개수는? [4.1점]<br><svg viewBox=\"0 0 360 180\" width=\"340\" height=\"170\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:8px auto;font-family:sans-serif;\"><defs><marker id=\"ax14\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#334155\"/></marker></defs><line x1=\"20\" y1=\"145\" x2=\"165\" y2=\"145\" stroke=\"#334155\" stroke-width=\"1.2\" marker-end=\"url(#ax14)\"/><line x1=\"35\" y1=\"155\" x2=\"35\" y2=\"18\" stroke=\"#334155\" stroke-width=\"1.2\" marker-end=\"url(#ax14)\"/><rect x=\"35\" y=\"33\" width=\"112\" height=\"112\" fill=\"none\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><polyline points=\"35,33 91,145 147,33\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"1.8\"/><text x=\"24\" y=\"156\" font-size=\"10\" fill=\"#0f172a\">O</text><text x=\"24\" y=\"37\" font-size=\"10\" fill=\"#0f172a\">4</text><text x=\"89\" y=\"157\" font-size=\"10\" fill=\"#0f172a\">2</text><text x=\"145\" y=\"157\" font-size=\"10\" fill=\"#0f172a\">4</text><text x=\"91\" y=\"172\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#0f172a\">y=f(x)</text><line x1=\"195\" y1=\"145\" x2=\"345\" y2=\"145\" stroke=\"#334155\" stroke-width=\"1.2\" marker-end=\"url(#ax14)\"/><line x1=\"210\" y1=\"155\" x2=\"210\" y2=\"18\" stroke=\"#334155\" stroke-width=\"1.2\" marker-end=\"url(#ax14)\"/><rect x=\"210\" y=\"33\" width=\"112\" height=\"112\" fill=\"none\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><polyline points=\"210,145 266,33 322,145\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"1.8\"/><text x=\"199\" y=\"156\" font-size=\"10\" fill=\"#0f172a\">O</text><text x=\"199\" y=\"37\" font-size=\"10\" fill=\"#0f172a\">4</text><text x=\"264\" y=\"157\" font-size=\"10\" fill=\"#0f172a\">2</text><text x=\"320\" y=\"157\" font-size=\"10\" fill=\"#0f172a\">4</text><text x=\"266\" y=\"172\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#0f172a\">y=g(x)</text></svg>",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "④",
    "solution": "그림에서 두 함수의 식은 각각\n$f(x)=\\begin{cases}4-2x & (0\\le x\\le 2)\\\\ 2x-4 & (2<x\\le 4)\\end{cases}$, $g(x)=\\begin{cases}2x & (0\\le x\\le 2)\\\\ 8-2x & (2<x\\le 4)\\end{cases}$이다.\n$g(x)$가 $[0, 2]$에서 $0\\to 4$, $[2, 4]$에서 $4\\to 0$으로 변하고, $f(u)$가 $[0, 2]$에서 $4\\to 0$, $[2, 4]$에서 $0\\to 4$로 변하므로\n합성함수 $y=(f\\circ g)(x)$의 그래프는 구간 $[0, 1], [1, 2], [2, 3], [3, 4]$에서 각각 $4\\to 0, 0\\to 4, 4\\to 0, 0\\to 4$로 변한다.\n이 그래프와 직선 $y=x$는 각 구간 내부에서 한 번씩 만나므로 교점의 개수는 총 $4$개이다.\n따라서 정답은 ④이다.",
    "questionPlan": {
      "diagramType": "CARTESIAN_GRAPH",
      "panels": [
        {
          "title": "y=f(x)",
          "polyline": [
            [
              0,
              4
            ],
            [
              2,
              0
            ],
            [
              4,
              4
            ]
          ]
        },
        {
          "title": "y=g(x)",
          "polyline": [
            [
              0,
              0
            ],
            [
              2,
              4
            ],
            [
              4,
              0
            ]
          ]
        }
      ],
      "mode": "READY"
    },
    "solutionPlan": {
      "reason": "V자 함수 f와 산 모양 함수 g의 합성 그래프가 4개 단조구간을 이루어 y=x와 4점에서 만남을 보이는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정의역을 $[0, 4]$로 확장하고 $f$를 $V$자, $g$를 $\\Lambda$자 대칭 꺾은선으로 새로 설계해 $4$구간 교점을 판정하게 했다.",
    "primaryMethod": "$g(x)$의 치역 변화 $0\\to 4\\to 0$을 $f(u)$에 대입해 $(f\\circ g)(x)$의 $4$구간 개형을 그린다.",
    "decisiveStep": "네 구간 $[0,1],[1,2],[2,3],[3,4]$에서 $y=x$와 각각 $1$회씩 만남을 확인한다.",
    "crossConceptKeys": [
      "CC_GRAPH_INTERSECT"
    ],
    "conditionKeys": [
      "COND_DOMAIN_BOUNDS"
    ],
    "integrationPattern": "INTERDEPENDENT",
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
    "points": 4.2,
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
      "서로소",
      "진부분집합"
    ],
    "content": "세 집합 $A=\\{x\\mid |x-2|<2\\}$, $B=\\{x\\mid x^2-17x+72<0\\}$, $C=\\{x\\mid x^2-2ax+a^2-1\\le 0\\}$에 대하여 $A$와 $C$가 서로소이고 $B$와 $C$도 서로소이다. 이를 만족시키는 $10$ 이하의 자연수 $a$의 집합의 진부분집합의 개수는? [4.2점]",
    "choices": [
      "$7$",
      "$8$",
      "$15$",
      "$16$",
      "$31$"
    ],
    "answer": "③",
    "solution": "$A=\\{x\\mid 0<x<4\\}$, $B=\\{x\\mid 8<x<9\\}$, $C=\\{x\\mid a-1\\le x\\le a+1\\}$이다.\n$a$가 자연수이므로 $a+1\\ge 2>0$이어서 $A\\cap C=\\varnothing$이려면 $a-1\\ge 4$, 즉 $a\\ge 5$이어야 한다.\n또한 $B\\cap C=\\varnothing$이려면 $a+1\\le 8$ 또는 $a-1\\ge 9$이어야 하므로 $a\\le 7$ 또는 $a\\ge 10$이다.\n따라서 $10$ 이하의 자연수 $a$는 $5, 6, 7, 10$의 $4$개이다.\n이 집합의 진부분집합의 개수는 $2^4-1=15$이므로 정답은 ③이다.",
    "questionPlan": {
      "reason": "두 개구간 집합과 모두 서로소가 되는 폐구간 매개변수 자연수 조건을 푸는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "a>=5와 (a<=7 또는 a>=10)의 교집합으로 a=5,6,7,10을 구하고 2^4-1을 계산하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공집합이 아닌 부분집합 개수를 진부분집합 개수로 바꾸고 $10$ 이하 자연수 중 두 경계 구간 $a\\in\\{5,6,7,10\\}$을 찾게 했다.",
    "primaryMethod": "$A, B, C$를 구간으로 나타낸 뒤 $A\\cap C=\\varnothing$과 $B\\cap C=\\varnothing$의 끝점 부등식을 세운다.",
    "decisiveStep": "닫힌구간 $C$와 열린구간 $A, B$가 서로소일 때 등호($a-1\\ge 4, a+1\\le 8, a-1\\ge 9$)가 포함됨에 유의한다.",
    "crossConceptKeys": [
      "CC_QUAD_INEQ",
      "CC_ABS_INEQ"
    ],
    "conditionKeys": [
      "COND_NATURAL"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-083",
    "problemTypeKey": "PT_SUBSET_COUNT",
    "templateKey": "TPL_SUBSET_COUNT_POWERSET_BASIC"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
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
      "함수의 치역",
      "소수"
    ],
    "content": "함수 $f(x)=(x^2-7x+11)(x^2-2x+2)$에 대하여 두 집합 $A=\\{f(n)\\mid n\\text{은 }15\\text{ 이하의 자연수}\\}$, $B=\\{m\\mid m\\text{은 }100\\text{ 이하의 소수}\\}$일 때, $n(A\\cap B)$의 값은? [4.2점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "③",
    "solution": "$n^2-2n+2=(n-1)^2+1\\ge 1$이므로 $f(n)$이 양의 소수가 되려면 두 인수 $n^2-7n+11$과 $n^2-2n+2$가 모두 양수이고 그중 하나가 $1$이어야 한다.\n(i) $n^2-2n+2=1$일 때: $(n-1)^2=0$에서 $n=1$이고, $f(1)=(1-7+11)\\cdot 1=5$ (소수 ○)\n(ii) $n^2-7n+11=1$일 때: $n^2-7n+10=(n-2)(n-5)=0$에서 $n=2$ 또는 $n=5$이다.\n• $n=2$: $f(2)=1\\cdot(4-4+2)=2$ (소수 ○)\n• $n=5$: $f(5)=1\\cdot(25-10+2)=17$ (소수 ○)\n따라서 $A\\cap B=\\{2, 5, 17\\}$이므로 $n(A\\cap B)=3$이다. 정답은 ③이다.",
    "questionPlan": {
      "reason": "두 이차식의 곱으로 표현된 함숫값이 소수가 되는 자연수 n을 찾는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "두 인수가 모두 양수이고 하나가 1이 되는 n=1, 2, 5를 대입해 소수를 판별하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 인수 모두에서 $1$이 나오는 경우($n=1, 2, 5$)가 모두 $100$ 이하 소수 $5, 2, 17$을 만들도록 식을 재설계했다.",
    "primaryMethod": "$f(n)$이 소수이려면 두 정수 인수가 모두 양수이고 하나가 $1$이어야 함을 이용한다.",
    "decisiveStep": "$n^2-2n+2=1$과 $n^2-7n+11=1$을 모두 풀어 $2, 5, 17$의 $3$개를 찾는다.",
    "crossConceptKeys": [
      "CC_NUMBER_THEORY"
    ],
    "conditionKeys": [
      "COND_NATURAL"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-100",
    "problemTypeKey": "PT_FUNCTION_DEFINITION_JUDGMENT",
    "templateKey": "TPL_FUNCTION_JUDGMENT_MAPPING"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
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
      "합성함수",
      "일대일대응"
    ],
    "content": "두 집합 $A=\\{1, 2, 3, 4\\}$, $B=\\{2, 3, 4, 5\\}$에 대하여 두 함수 $f: A\\to B$, $g: B\\to A$가 다음 조건을 만족시킬 때, $f(4)g(3)$의 값은? [4.3점]<br>(가) $f(2)=4$, $g(4)=3$<br>(나) $f(1)<f(4)$<br>(다) 모든 $x\\in A$에 대하여 $(f\\circ g\\circ f)(x)=x+1$이다.",
    "choices": [
      "$10$",
      "$12$",
      "$14$",
      "$15$",
      "$16$"
    ],
    "answer": "①",
    "solution": "조건 (다)에서 $(f\\circ g\\circ f)(A)=\\{2, 3, 4, 5\\}=B$이므로 치역의 원소가 $4$개이다.\n따라서 $f: A\\to B$와 $g: B\\to A$는 모두 일대일대응이다.\n조건 (다)에 $x=2$를 대입하면 $(f\\circ g\\circ f)(2)=f(g(f(2)))=f(g(4))=f(3)=3$이다.\n이제 $f(2)=4, f(3)=3$이므로 $\\{f(1), f(4)\\}=\\{2, 5\\}$이다.\n조건 (나)에서 $f(1)<f(4)$이므로 $f(1)=2, f(4)=5$이다.\n조건 (다)에 $x=3$을 대입하면 $f(g(f(3)))=f(g(3))=4$이고, $f(2)=4$이므로 $g(3)=2$이다.\n따라서 $f(4)g(3)=5\\cdot 2=10$이므로 정답은 ①이다.",
    "questionPlan": {
      "reason": "합성함수 치역 조건으로 일대일대응을 밝히고 대응을 연쇄 추론하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "치역이 B 전체이므로 f, g가 일대일대응임을 보이고 f(3)=3, f(4)=5, g(3)=2를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "조건 (가),(나)를 $f(2)=4, g(4)=3, f(1)<f(4)$로 전면 개편해 $f(3)=3$ 고정을 먼저 끌어내게 했다.",
    "primaryMethod": "$(f\\circ g\\circ f)$의 치역이 $B$ 전체이므로 $f, g$가 모두 일대일대응임을 밝힌다.",
    "decisiveStep": "$x=2$ 대입으로 $f(3)=3$을 확정한 뒤 $f(1)<f(4)$로 $f(4)=5$, $x=3$ 대입으로 $g(3)=2$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_BIJECTION"
    ],
    "integrationPattern": "INTERDEPENDENT",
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
      "명제의 역과 대우",
      "이차부등식"
    ],
    "content": "명제 '$(x^2-7x+10)(x^2-11x+28)=0$이면 $(x-a)(x-a-2)=0$이다.'의 역이 참이고, 명제 '$x^2-2ax-3a^2<0$이면 $x^2-10x-75<0$이다.'의 대우가 참이 되도록 하는 모든 정수 $a$의 값의 합은? [4.2점]",
    "choices": [
      "$2$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "⑤",
    "solution": "첫 번째 명제의 역 '$(x-a)(x-a-2)=0$이면 $(x^2-7x+10)(x^2-11x+28)=0$이다.'가 참이므로\n$\\{a, a+2\\}\\subset \\{2, 4, 5, 7\\}$이어야 한다. 따라서 $a=2$ ($\\{2, 4\\}$) 또는 $a=5$ ($\\{5, 7\\}$)이다.\n두 번째 명제의 대우가 참이므로 두 번째 명제 자체가 참이어야 한다.\n$x^2-10x-75=(x+5)(x-15)<0$의 해는 $-5<x<15$이고,\n$x^2-2ax-3a^2=(x+a)(x-3a)<0$의 해는 $a>0$일 때 $-a<x<3a$이다.\n• $a=2$일 때: $-2<x<6\\subset (-5, 15)$ (참)\n• $a=5$일 때: $-5<x<15\\subset (-5, 15)$ (참)\n따라서 모든 정수 $a$는 $2, 5$이므로 그 합은 $2+5=7$이다. 정답은 ⑤이다.",
    "questionPlan": {
      "reason": "명제의 역 조건과 대우 조건을 각각 진리집합 포함 관계로 푸는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "첫 조건에서 a=2, 5를 구하고 두 번째 조건에서 포함 관계를 확인해 합을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근의 차가 $2$인 $(x-a)(x-a-2)=0$ 꼴과 인수분해형 이차부등식 포함 판정을 결합해 발전시켰다.",
    "primaryMethod": "첫 번째 명제의 역에서 $\\{a, a+2\\}\\subset\\{2, 4, 5, 7\\}$인 $a=2, 5$를 찾는다.",
    "decisiveStep": "두 번째 명제의 참·거짓으로 $(-a, 3a)\\subset(-5, 15)$를 검증해 $2+5=7$을 얻는다.",
    "crossConceptKeys": [
      "CC_QUAD_INEQ"
    ],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-097",
    "problemTypeKey": "PT_NEC_SUFF_RELATION",
    "templateKey": null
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
    "standardUnitKey": "H15-SB-02",
    "subUnitKey": "H15-SB-02-PROOF",
    "conceptClusterKey": "H15-SB-02-PROOF",
    "category": "명제",
    "tags": [
      "절대부등식",
      "산술평균과 기하평균"
    ],
    "content": "양수 $x, y, z$에 대하여 부등식 $(x+y+z)\\left(\\dfrac{4}{3x+2y+z}+\\dfrac{16}{x+2y+3z}\\right)\\ge k$가 항상 성립하도록 하는 실수 $k$의 최댓값은? [4.3점]",
    "choices": [
      "$8$",
      "$9$",
      "$10$",
      "$12$",
      "$16$"
    ],
    "answer": "②",
    "solution": "$A=3x+2y+z$, $B=x+2y+3z$라 하면 $A>0, B>0$이고\n$A+B=4x+4y+4z=4(x+y+z)$이므로 $x+y+z=\\dfrac{A+B}{4}$이다.\n따라서 주어진 좌변은\n$\\dfrac{1}{4}(A+B)\\left(\\dfrac{4}{A}+\\dfrac{16}{B}\\right)=\\dfrac{1}{4}\\left(4+\\dfrac{16A}{B}+\\dfrac{4B}{A}+16\\right)=\\dfrac{1}{4}\\left(20+\\dfrac{16A}{B}+\\dfrac{4B}{A}\\right)$\n이다. 산술평균과 기하평균의 관계에 의하여\n$\\dfrac{16A}{B}+\\dfrac{4B}{A}\\ge 2\\sqrt{\\dfrac{16A}{B}\\cdot\\dfrac{4B}{A}}=2\\cdot 8=16$\n(단, 등호는 $B=2A$, 즉 $z=5x+2y$일 때 성립)이므로 좌변의 최솟값은 $\\dfrac{1}{4}(20+16)=9$이다.\n따라서 실수 $k$의 최댓값은 $9$이므로 정답은 ②이다.",
    "questionPlan": {
      "reason": "두 분모의 합이 4(x+y+z)가 되도록 치환하여 산술·기하평균을 적용하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "A=3x+2y+z, B=x+2y+3z 치환 후 산술·기하평균으로 최솟값 9를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 분모 계수가 대칭적으로 $A+B=4(x+y+z)$가 되도록 치환 구조를 새로 설계하고 등호 가능성을 검증했다.",
    "primaryMethod": "두 분모 $A=3x+2y+z, B=x+2y+3z$의 합이 $4(x+y+z)$임을 발견해 $x+y+z=\\frac{A+B}{4}$로 치환한다.",
    "decisiveStep": "산술·기하평균을 적용해 최솟값 $9$를 얻고 양수 해 존재($z=5x+2y$)를 확인한다.",
    "crossConceptKeys": [
      "CC_SUBSTITUTION"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "INTERDEPENDENT",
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
    "points": 4.3,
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
      "가우스 함수",
      "방정식의 실근의 개수"
    ],
    "content": "방정식 $\\left|x-[x]-\\dfrac{1}{2}\\right|=\\dfrac{1}{10}(x-1)^2$의 서로 다른 실근의 개수는? (단, $[x]$는 $x$보다 크지 않은 최대의 정수이다.) [4.3점]",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "⑤",
    "solution": "좌변의 함수 $f(x)=\\left|x-[x]-\\dfrac{1}{2}\\right|$는 주기가 $1$이고 각 구간 $[n, n+1)$ ($n$은 정수)에서 $(n, \\frac{1}{2})\\to (n+\\frac{1}{2}, 0)\\to (n+1, \\frac{1}{2})$로 변하는 V자 모양의 그래프이며 치역은 $[0, \\frac{1}{2}]$이다.\n우변의 함수 $g(x)=\\dfrac{1}{10}(x-1)^2$은 꼭짓점이 $(1, 0)$인 아래로 볼록한 포물선이고, $g(x)\\le \\dfrac{1}{2}$인 범위는 $(x-1)^2\\le 5$, 즉 $1-\\sqrt{5}\\le x\\le 1+\\sqrt{5}$ ($-1.23\\cdots\\le x\\le 3.23\\cdots$)이다.\n각 정수 구간별 교점의 개수를 세면 다음과 같다.\n• $[-2, -1)$: $g(-1.5)=0.625>\\frac{1}{2}$, $g(-1)=0.4<\\frac{1}{2}$이므로 $[-1.5, -1)$에서 $1$개\n• $[-1, 0)$, $[0, 1)$, $[1, 2)$, $[2, 3)$: 각 구간 양 끝점에서 $g(x)<\\frac{1}{2}$이므로 각 $2$개씩 총 $8$개\n• $[3, 4)$: $g(3)=0.4<\\frac{1}{2}$, $g(3.5)=0.625>\\frac{1}{2}$이므로 $[3, 3.5]$에서 $1$개\n따라서 서로 다른 실근의 개수는 $1+8+1=10$이므로 정답은 ⑤이다.",
    "questionPlan": {
      "reason": "가우스 톱니 함수와 평행이동된 이차함수의 교점 개수를 구간별로 판정하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "포물선이 높이 1/2 이하인 구간을 구하고 각 정수 구간별 교점 수를 세는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원점 대칭 포물선을 $x=1$ 축 대칭 $\\frac{1}{10}(x-1)^2$로 평행이동하여 비정수 구간 경계 판정을 요구했다.",
    "primaryMethod": "$y=\\frac{1}{10}(x-1)^2$의 값이 $\\frac{1}{2}$ 이하가 되는 구간 $1-\\sqrt{5}\\le x\\le 1+\\sqrt{5}$를 먼저 구한다.",
    "decisiveStep": "양 끝 구간 $[-1.5,-1)$과 $[3,3.5]$에서 각각 $1$개씩 추가 교점이 생김을 확인해 총 $10$개를 센다.",
    "crossConceptKeys": [
      "CC_QUAD_FUNC",
      "CC_GRAPH_INTERSECT"
    ],
    "conditionKeys": [
      "COND_DOMAIN_BOUNDS"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-100",
    "problemTypeKey": "PT_FUNCTION_DEFINITION_JUDGMENT",
    "templateKey": "TPL_FUNCTION_JUDGMENT_MAPPING"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "서답형 1",
    "sourceOrdinal": 21,
    "points": 10.0,
    "questionType": "서술형",
    "layoutTag": "essay",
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
      "귀류법",
      "무리수 증명"
    ],
    "content": "[서답형 1] 명제 '$\\sqrt{5}$는 무리수이다.'가 참임을 귀류법을 이용하여 증명하시오. [10.0점]",
    "choices": [],
    "answer": "$\\sqrt{5}$는 무리수이다.",
    "solution": "$\\sqrt{5}$가 유리수라고 가정하면, 서로소인 두 자연수 $m, n$에 대하여 $\\sqrt{5}=\\dfrac{n}{m}$으로 나타낼 수 있다.\n양변을 제곱하면 $5=\\dfrac{n^2}{m^2}$, 즉 $n^2=5m^2$이다.\n이때 $n^2$이 $5$의 배수이므로 $n$도 $5$의 배수이다. ($n=5k+1, 5k+2, 5k+3, 5k+4$이면 $n^2$은 $5$의 배수가 될 수 없다.)\n따라서 $n=5k$ ($k$는 자연수)라 두고 $n^2=5m^2$에 대입하면 $(5k)^2=5m^2$, 즉 $m^2=5k^2$이다.\n마찬가지로 $m^2$이 $5$의 배수이므로 $m$도 $5$의 배수이다.\n이는 $m, n$이 서로소라는 가정에 모순이다.\n그러므로 $\\sqrt{5}$는 무리수이다.",
    "questionPlan": {
      "reason": "귀류법과 서로소 가정을 이용해 루트 5가 무리수임을 서술형으로 증명하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "유리수 가정 후 n^2=5m^2에서 m, n이 모두 5의 배수가 되어 모순임을 보이는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\sqrt{2}, \\sqrt{7}$ 대신 $\\sqrt{5}$로 바꾸고 $5$의 배수 판정 근거를 명확히 서술하도록 구성했다.",
    "primaryMethod": "$\\sqrt{5}=\\dfrac{n}{m}$ ($m, n$은 서로소인 자연수)로 가정하고 제곱하여 $n^2=5m^2$을 얻는다.",
    "decisiveStep": "$n$과 $m$이 모두 $5$의 배수임을 보여 $m, n$이 서로소라는 가정에 모순됨을 밝힌다.",
    "crossConceptKeys": [
      "CC_NUMBER_THEORY"
    ],
    "conditionKeys": [
      "COND_COPRIME"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-098",
    "problemTypeKey": "PT_CONTRADICTION_PROOF",
    "templateKey": null
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "서답형 2",
    "sourceOrdinal": 22,
    "points": 10.0,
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
    "category": "함수",
    "tags": [
      "합성함수의 그래프",
      "도형의 길이"
    ],
    "content": "[서답형 2] 함수 $f(x)=|x-2|$에 대하여 집합 $D=\\{x\\mid 0\\le (f\\circ f)(x)\\le 2\\}$라 하자. 좌표평면에서 집합 $\\{(x, (f\\circ f)(x))\\mid x\\in D\\}$가 나타내는 도형의 길이를 $a$라 할 때, 함수식과 도형의 길이를 구하고 $a^2$의 값을 구하시오. (단, 풀이과정을 자세히 쓰시오.) [10.0점]",
    "choices": [],
    "answer": "$128$",
    "solution": "$f(u)=|u-2|\\le 2$에서 $-2\\le u-2\\le 2$, 즉 $0\\le u\\le 4$이다.\n따라서 $0\\le f(x)\\le 4$에서 $|x-2|\\le 4$, 즉 $-2\\le x\\le 6$이므로 $D=\\{x\\mid -2\\le x\\le 6\\}$이다.\n구간 $D$에서 $y=(f\\circ f)(x)=||x-2|-2|$의 식을 나누어 적으면 다음과 같다.\n• $-2\\le x<0$: $f(x)=2-x\\in(2, 4]$이므로 $(f\\circ f)(x)=(2-x)-2=-x$\n• $0\\le x<2$: $f(x)=2-x\\in(0, 2]$이므로 $(f\\circ f)(x)=2-(2-x)=x$\n• $2\\le x<4$: $f(x)=x-2\\in[0, 2)$이므로 $(f\\circ f)(x)=2-(x-2)=4-x$\n• $4\\le x\\le 6$: $f(x)=x-2\\in[2, 4]$이므로 $(f\\circ f)(x)=(x-2)-2=x-4$\n즉, 도형은 $(-2, 2)\\to(0, 0)\\to(2, 2)\\to(4, 0)\\to(6, 2)$를 잇는 $4$개의 선분으로 이루어진 W자 모양이다.\n각 선분의 길이는 $\\sqrt{2^2+2^2}=2\\sqrt{2}$이므로 전체 길이 $a=4\\times 2\\sqrt{2}=8\\sqrt{2}$이다.\n따라서 $a^2=(8\\sqrt{2})^2=128$이다.",
    "questionPlan": {
      "reason": "절댓값 함수의 2회 합성이 이루는 W자 도형의 정의역과 선분 길이를 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "정의역 [-2, 6]을 4개 구간으로 나누어 각 선분의 길이 2√2를 4배 해 a^2=128을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$f(x)=|x-2|$ 평행이동 및 $0\\le (f\\circ f)(x)\\le 2$ 범위 전환으로 $4$구간 $W$자 도형 길이를 새로 설계했다.",
    "primaryMethod": "$0\\le f(f(x))\\le 2$로부터 정의역 $D=[-2, 6]$을 역추론한 뒤 $4$구간으로 식을 전개한다.",
    "decisiveStep": "네 선분 $(-2,2)-(0,0)-(2,2)-(4,0)-(6,2)$의 길이 $a=8\\sqrt{2}$에서 $a^2=128$을 구한다.",
    "crossConceptKeys": [
      "CC_ABS_GRAPH"
    ],
    "conditionKeys": [
      "COND_DOMAIN_BOUNDS"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-102",
    "problemTypeKey": "PT_COMPOSITION_EVALUATION",
    "templateKey": "TPL_COMPOSITION_VALUE_DIRECT"
  }
];
