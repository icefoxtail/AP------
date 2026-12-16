window.examTitle = "25_금당고_2학기_기말_고1_유사6";
window.examDisplayTitle = "2025 금당고 2학기 기말고사 고1 수학 유사6";
window.examMeta = {
  "stem": "25_금당고_2학기_기말_고1_유사6",
  "sourceArchiveFile": "original/high/h1/2final/25_금당고_2학기_기말_고1_기출.js",
  "examFolder": "2final",
  "grade": "고1",
  "curriculum": "2022",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 6,
  "questionCount": 22,
  "totalScore": 100.0,
  "ans_seq": [
    2,
    5,
    1,
    4,
    3,
    1,
    5,
    2,
    4,
    3,
    5,
    2,
    1,
    3,
    4,
    5,
    2,
    4,
    1,
    3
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
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-05",
    "subUnitKey": "H22-C2-05-CORE",
    "conceptClusterKey": "H22-C2-05-CORE",
    "category": "집합의 뜻",
    "tags": [
      "공통수학2",
      "집합",
      "공집합",
      "원소"
    ],
    "content": "다음 &lt;보기&gt; 중에서 집합인 것만을 있는 대로 고른 것은? [3.5점]<br>&lt;보기&gt;<br>ㄱ. $10$보다 작은 자연수의 모임<br>ㄴ. 키가 작은 학생들의 모임<br>ㄷ. 방정식 $x^2+1=0$을 만족시키는 실수 $x$의 모임<br>ㄹ. 수학을 잘하는 학생들의 모임<br>ㅁ. $20$의 양의 약수의 모임",
    "choices": [
      "ㄱ, ㄴ",
      "ㄱ, ㄷ, ㅁ",
      "ㄴ, ㄹ",
      "ㄱ, ㄷ, ㄹ",
      "ㄷ, ㄹ, ㅁ"
    ],
    "answer": "②",
    "solution": "ㄱ은 $\\{1, 2, 3, \\ldots, 9\\}$, ㅁ은 $\\{1, 2, 4, 5, 10, 20\\}$으로 대상이 분명하다.\nㄷ은 조건을 만족시키는 실수가 없으므로 공집합 $\\varnothing$이며, 원소가 없더라도 기준이 명확하므로 집합이다.\n반면 ㄴ의 '작다', ㄹ의 '잘한다'는 객관적인 기준이 없어 집합이 아니다.\n따라서 집합인 것은 ㄱ, ㄷ, ㅁ이다.",
    "questionPlan": {
      "reason": "집합의 정의에 따라 객관적 기준을 가진 모임을 고르는 기본 개념 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "기준의 명확성과 공집합 판정만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "유한집합과 공집합을 구분하고 주관적 표현이 포함된 모임을 제외하는 기본 문항이다.",
    "primaryMethod": "각 모임의 조건이 객관적으로 원소 여부를 판별할 수 있는지 확인하여 집합을 고른다.",
    "decisiveStep": "실근이 없는 ㄷ이 공집합 $\\varnothing$으로서 집합에 포함됨을 놓치지 않는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-231",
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
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-05",
    "subUnitKey": "H22-C2-05-CORE",
    "conceptClusterKey": "H22-C2-05-CORE",
    "category": "원소와 부분집합",
    "tags": [
      "공통수학2",
      "집합",
      "원소",
      "부분집합"
    ],
    "content": "집합 $A=\\{\\varnothing, 1, \\{2\\}, \\{1, 2\\}\\}$에 대하여 &lt;보기&gt;에서 옳은 것은 모두 몇 개인가? [3.5점]<br>&lt;보기&gt;<br>ㄱ. $\\varnothing\\in A$<br>ㄴ. $\\{1\\}\\subset A$<br>ㄷ. $\\{2\\}\\in A$<br>ㄹ. $\\{1, 2\\}\\subset A$<br>ㅁ. $\\{\\{2\\}\\}\\subset A$",
    "choices": [
      "$0$개",
      "$1$개",
      "$2$개",
      "$3$개",
      "$4$개"
    ],
    "answer": "⑤",
    "solution": "집합 $A$의 원소는 $\\varnothing, 1, \\{2\\}, \\{1, 2\\}$의 $4$개이다.\nㄱ. $\\varnothing$은 $A$의 원소이므로 $\\varnothing\\in A$는 옳다.\nㄴ. $1\\in A$이므로 $\\{1\\}\\subset A$는 옳다.\nㄷ. $\\{2\\}$는 $A$의 원소이므로 $\\{2\\}\\in A$는 옳다.\nㄹ. $2\\notin A$이므로 $\\{1, 2\\}\\subset A$는 옳지 않다.\nㅁ. $\\{2\\}\\in A$이므로 $\\{\\{2\\}\\}\\subset A$는 옳다.\n따라서 옳은 것은 ㄱ, ㄴ, ㄷ, ㅁ의 $4$개이다.",
    "questionPlan": {
      "reason": "집합을 원소로 갖는 집합에서 원소 기호와 부분집합 기호의 참·거짓을 판별하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "원소 목록 대조만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원소 포함($\\in$)과 부분집합 포함($\\subset$)의 차이를 정확히 구분해 옳은 보기의 개수를 세는 문항이다.",
    "primaryMethod": "집합 $A$의 네 개 원소를 나열하고 각 보기의 기호에 맞게 원소 여부와 부분집합 여부를 판별한다.",
    "decisiveStep": "$2\\notin A$이므로 $\\{1, 2\\}$가 $A$의 원소일 뿐 부분집합은 아님을 구별하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-233",
    "problemTypeKey": "PT_SUBSET_JUDGMENT",
    "templateKey": "TPL_SUBSET_DIRECT"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3.5,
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
    "category": "집합의 상등",
    "tags": [
      "공통수학2",
      "집합",
      "집합의상등",
      "이차방정식"
    ],
    "content": "두 집합 $A=\\{1, a+2, a^2+1\\}$, $B=\\{1, 5, 10\\}$에 대하여 $A=B$일 때, 실수 $a$에 대하여 $2a+1$의 값은? [3.5점]",
    "choices": [
      "$7$",
      "$9$",
      "$11$",
      "$13$",
      "$15$"
    ],
    "answer": "①",
    "solution": "$A=B$이므로 집합 $A$의 원소 $a+2$는 $5$ 또는 $10$이어야 한다.\n(i) $a+2=5$일 때: $a=3$이고 $a^2+1=10$이므로 $A=\\{1, 5, 10\\}=B$가 성립한다.\n(ii) $a+2=10$일 때: $a=8$이고 $a^2+1=65\\neq 5$이므로 $A\\neq B$이다.\n따라서 $a=3$이므로 $2a+1=7$이다.",
    "questionPlan": {
      "reason": "두 집합이 같을 조건을 이용해 미지수 $a$를 결정하는 기본 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "경우 분류와 원소 일치 확인만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차식과 이차식으로 표현된 원소들이 모두 일치하도록 $a$를 경우 분류로 확정하는 문항이다.",
    "primaryMethod": "$a+2=5$ 또는 $a+2=10$으로 경우를 나누고 나머지 원소 $a^2+1$이 일치하는지 검산한다.",
    "decisiveStep": "$a=8$일 때 $a^2+1=65$가 $B$의 원소가 아님을 확인하여 $a=3$만 남기는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-236",
    "problemTypeKey": "PT_SET_INCLUSION",
    "templateKey": "TPL_INCLUSION_PARAMETER"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-06",
    "subUnitKey": "H22-C2-06-CORE",
    "conceptClusterKey": "H22-C2-06-CORE",
    "category": "명제의 참·거짓",
    "tags": [
      "공통수학2",
      "명제",
      "대우",
      "진리값"
    ],
    "content": "명제 $p\\to\\sim q$가 거짓일 때, 다음 중 반드시 거짓인 명제는? [3.5점]",
    "choices": [
      "$q\\to p$",
      "$\\sim p\\to q$",
      "$\\sim q\\to p$",
      "$q\\to\\sim p$",
      "$\\sim q\\to\\sim p$"
    ],
    "answer": "④",
    "solution": "명제 $p\\to\\sim q$가 거짓이려면 가정 $p$는 참이고 결론 $\\sim q$는 거짓이어야 하므로 $p$는 참, $q$는 참이다.\n각 보기의 진릿값을 판별하면 다음과 같다.\n① $q\\to p$: 참 $\\to$ 참 (참)\n② $\\sim p\\to q$: 거짓 $\\to$ 참 (참)\n③ $\\sim q\\to p$: 거짓 $\\to$ 참 (참)\n④ $q\\to\\sim p$: 참 $\\to$ 거짓 (거짓)\n⑤ $\\sim q\\to\\sim p$: 거짓 $\\to$ 거짓 (참)\n따라서 반드시 거짓인 명제는 ④이다.",
    "questionPlan": {
      "reason": "조건명제가 거짓일 조건에서 두 명제의 진릿값을 확정해 다른 명제를 판별하는 논리 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "진릿값 대입만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "명제 $p\\to\\sim q$가 거짓일 때 $p, q$가 모두 참임을 파악하고 각 선택지의 진릿값을 확인하는 문항이다.",
    "primaryMethod": "가정이 참이고 결론이 거짓일 때 조건명제가 거짓이 됨을 이용해 $p, q$의 진릿값을 먼저 확정한다.",
    "decisiveStep": "참 $\\to$ 거짓 꼴인 $q\\to\\sim p$만 반드시 거짓임을 판별하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-246",
    "problemTypeKey": "PT_PROPOSITION_TRANSFORM",
    "templateKey": "TPL_CONVERSE_CONTRAPOSITIVE_CONSTRUCTION"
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
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-06",
    "subUnitKey": "H22-C2-06-CORE",
    "conceptClusterKey": "H22-C2-06-CORE",
    "category": "충분조건과 필요조건",
    "tags": [
      "공통수학2",
      "명제",
      "필요충분조건",
      "절댓값"
    ],
    "content": "실수 $x, y$에 대한 두 조건 $p, q$가<br>$p$: $x^2+y^2=0$, $q$: $|x|+|y|=0$<br>일 때, $p$는 $q$이기 위한 어떤 조건인가? [3.7점]",
    "choices": [
      "충분조건이지만 필요조건은 아니다.",
      "필요조건이지만 충분조건은 아니다.",
      "필요충분조건이다.",
      "충분조건도 필요조건도 아니다.",
      "주어진 정보만으로는 판단할 수 없다."
    ],
    "answer": "③",
    "solution": "$x, y$가 실수이므로 $x^2\\ge 0, y^2\\ge 0$이다. 따라서 $x^2+y^2=0\\iff x=0$이고 $y=0$이다.\n또한 $|x|\\ge 0, |y|\\ge 0$이므로 $|x|+|y|=0\\iff x=0$이고 $y=0$이다.\n두 조건 $p, q$의 진리집합이 모두 $\\{(0, 0)\\}$으로 서로 같으므로 $p\\iff q$가 성립한다.\n따라서 $p$는 $q$이기 위한 필요충분조건이다.",
    "questionPlan": {
      "reason": "실수의 제곱의 합과 절댓값의 합이 $0$이 될 조건이 동치임을 판별하는 기본 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "두 진리집합의 일치 확인만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 조건의 진리집합을 실수 성질로 각각 구해 필요충분조건임을 판정하는 문항이다.",
    "primaryMethod": "실수의 제곱과 절댓값이 모두 $0$ 이상임을 이용해 두 조건의 진리집합이 같음을 보인다.",
    "decisiveStep": "두 조건 모두 $x=0$이고 $y=0$과 동치임을 확인해 필요충분조건으로 결론짓는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-247",
    "problemTypeKey": "PT_NEC_SUFF_RELATION",
    "templateKey": "TPL_NEC_SUFF_DIRECT_JUDGMENT"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 3.7,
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
    "category": "함수의 뜻과 대응",
    "tags": [
      "공통수학2",
      "함수",
      "대응도",
      "일대일대응",
      "역함수"
    ],
    "content": "집합 $X=\\{1, 2, 3, 4\\}$, $Y=\\{a, b, c, d\\}$에 대하여 다음 그림과 같이 정의된 함수 $f:X\\to Y$의 설명 중 옳지 않은 것은? [3.7점]<br><svg viewBox=\"0 0 240 165\" width=\"230\" height=\"158\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:8px auto;font-family:sans-serif;\"><ellipse cx=\"60\" cy=\"88\" rx=\"34\" ry=\"62\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.6\"/><ellipse cx=\"180\" cy=\"88\" rx=\"34\" ry=\"62\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.6\"/><text x=\"55\" y=\"18\" font-size=\"12\" font-weight=\"bold\" fill=\"#1e293b\">X</text><text x=\"175\" y=\"18\" font-size=\"12\" font-weight=\"bold\" fill=\"#1e293b\">Y</text><text x=\"115\" y=\"40\" font-size=\"12\" font-style=\"italic\" fill=\"#2563eb\">f</text><path d=\"M 92 48 Q 120 34 148 48\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.4\" marker-end=\"url(#arr6)\"/><defs><marker id=\"arr6\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2563eb\"/></marker></defs><text x=\"48\" y=\"55\" font-size=\"12\" fill=\"#0f172a\">1</text><text x=\"48\" y=\"80\" font-size=\"12\" fill=\"#0f172a\">2</text><text x=\"48\" y=\"105\" font-size=\"12\" fill=\"#0f172a\">3</text><text x=\"48\" y=\"130\" font-size=\"12\" fill=\"#0f172a\">4</text><text x=\"184\" y=\"55\" font-size=\"12\" fill=\"#0f172a\">a</text><text x=\"184\" y=\"80\" font-size=\"12\" fill=\"#0f172a\">b</text><text x=\"184\" y=\"105\" font-size=\"12\" fill=\"#0f172a\">c</text><text x=\"184\" y=\"130\" font-size=\"12\" fill=\"#0f172a\">d</text><line x1=\"65\" y1=\"51\" x2=\"173\" y2=\"76\" stroke=\"#2563eb\" stroke-width=\"1.4\" marker-end=\"url(#arr6)\"/><line x1=\"65\" y1=\"76\" x2=\"173\" y2=\"126\" stroke=\"#2563eb\" stroke-width=\"1.4\" marker-end=\"url(#arr6)\"/><line x1=\"65\" y1=\"101\" x2=\"173\" y2=\"51\" stroke=\"#2563eb\" stroke-width=\"1.4\" marker-end=\"url(#arr6)\"/><line x1=\"65\" y1=\"126\" x2=\"173\" y2=\"101\" stroke=\"#2563eb\" stroke-width=\"1.4\" marker-end=\"url(#arr6)\"/></svg>",
    "choices": [
      "$f^{-1}(c)=2$",
      "정의역은 $\\{1, 2, 3, 4\\}$이다.",
      "치역과 공역은 서로 같다.",
      "$f$는 일대일대응이다.",
      "$(f^{-1}\\circ f)(3)=3$"
    ],
    "answer": "①",
    "solution": "대응도의 화살표를 읽으면 $f(1)=b$, $f(2)=d$, $f(3)=a$, $f(4)=c$이다.\n따라서 정의역은 $X=\\{1, 2, 3, 4\\}$, 공역과 치역은 모두 $Y=\\{a, b, c, d\\}$로 서로 같고, 서로 다른 원소에 서로 다른 함숫값이 대응하므로 일대일대응이다.\n역함수 $f^{-1}$가 존재하므로 $(f^{-1}\\circ f)(3)=3$이다.\n한편 $f(4)=c$이므로 $f^{-1}(c)=4$이다. 따라서 ①은 옳지 않다.",
    "questionPlan": {
      "reason": "화살표 대응도 SVG에서 함숫값과 역함숫값을 정확히 읽어 옳지 않은 선지를 고르게 한다.",
      "mode": "BUILT"
    },
    "solutionPlan": {
      "reason": "대응 관계 나열 후 역함숫값 $f^{-1}(c)=4$를 대조해 오답을 판별한다.",
      "mode": "BUILT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대응도에서 정의역, 치역, 일대일대응 여부와 역함숫값을 읽어 거짓인 선지를 찾는 문항이다.",
    "primaryMethod": "대응도의 화살표를 따라 네 원소의 함숫값을 먼저 정리한 뒤 각 보기를 대조한다.",
    "decisiveStep": "$f(4)=c$로부터 $f^{-1}(c)=4$임을 읽어 $f^{-1}(c)=2$가 거짓임을 확인하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-257",
    "problemTypeKey": "PT_ONE_TO_ONE_BIJECTION",
    "templateKey": "TPL_BIJECTION_JUDGMENT_CONDITION"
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
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-07",
    "subUnitKey": "H22-C2-07-FUNCTION_COMPOSITION",
    "conceptClusterKey": "H22-C2-07-FUNCTION_COMPOSITION",
    "category": "합성함수의 함숫값",
    "tags": [
      "공통수학2",
      "함수",
      "합성함수"
    ],
    "content": "두 함수 $f(x)=2x-3$, $g(x)=x^2-4x+5$에 대하여 $(g\\circ f)(2)-(f\\circ g)(1)$의 값은? [3.8점]",
    "choices": [
      "$-3$",
      "$-2$",
      "$-1$",
      "$0$",
      "$1$"
    ],
    "answer": "⑤",
    "solution": "$f(2)=2\\cdot 2-3=1$이므로 $(g\\circ f)(2)=g(f(2))=g(1)=1^2-4\\cdot 1+5=2$이다.\n또 $g(1)=1^2-4\\cdot 1+5=2$이므로 $(f\\circ g)(1)=f(g(1))=f(2)=1$이다.\n따라서 $(g\\circ f)(2)-(f\\circ g)(1)=2-1=1$이다.",
    "questionPlan": {
      "reason": "합성함수의 두 방향 $(g\\circ f)(2)$와 $(f\\circ g)(1)$을 각각 계산해 차를 구하는 기본 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "순차 대입 계산만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합성 순서에 유의하여 두 합성함수의 함숫값을 각각 계산한 뒤 빼는 기본 문항이다.",
    "primaryMethod": "안쪽 함수부터 함숫값을 구한 뒤 바깥쪽 함수에 차례로 대입한다.",
    "decisiveStep": "$(g\\circ f)(2)=2$와 $(f\\circ g)(1)=1$을 순서에 맞춰 혼동 없이 계산하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-253",
    "problemTypeKey": "PT_COMPOSITION_EVALUATION",
    "templateKey": "TPL_COMPOSITION_VALUE_DIRECT"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-07",
    "subUnitKey": "H22-C2-07-FUNCTION_INVERSE",
    "conceptClusterKey": "H22-C2-07-FUNCTION_INVERSE",
    "category": "일차함수의 합성과 역함수",
    "tags": [
      "공통수학2",
      "일차함수",
      "합성함수",
      "역함수"
    ],
    "content": "일차함수 $f(x)=ax+b$ ($a>0$)가 모든 실수 $x$에 대하여 $(f\\circ f)(x)=4x-9$를 만족시킬 때, $f^{-1}(5)$의 값은? [3.8점]",
    "choices": [
      "$2$",
      "$4$",
      "$6$",
      "$8$",
      "$10$"
    ],
    "answer": "②",
    "solution": "$(f\\circ f)(x)=a(ax+b)+b=a^2x+(a+1)b=4x-9$가 모든 실수 $x$에 대하여 성립하므로 계수를 비교하면\n$a^2=4$, $(a+1)b=-9$이다.\n$a>0$이므로 $a=2$이고, $3b=-9$에서 $b=-3$이다.\n따라서 $f(x)=2x-3$이다.\n$f^{-1}(5)=k$라 하면 $f(k)=5$이므로 $2k-3=5\\implies k=4$이다.",
    "questionPlan": {
      "reason": "일차함수의 자기 합성이 항등식이 되는 조건으로 계수를 결정하고 역함숫값을 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "계수 비교와 일차방정식 풀이로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$(f\\circ f)(x)$를 전개해 계수를 비교한 뒤 $a>0$ 조건으로 함수를 확정하고 $f^{-1}(5)$를 구하는 문항이다.",
    "primaryMethod": "$f(f(x))$를 $x$에 대해 정리해 계수 비교로 $a, b$를 구한 뒤 $f(k)=5$를 푼다.",
    "decisiveStep": "$a^2=4$에서 $a>0$ 조건으로 $a=2$를 선택해 $b=-3$을 확정하는 단계이다.",
    "crossConceptKeys": [
      "CC_FUNCTION_COMPOSITION_INVERSE"
    ],
    "conditionKeys": [
      "COND_SIGN_CHOICE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-255",
    "problemTypeKey": "PT_INVERSE_VALUE",
    "templateKey": "TPL_INVERSE_FUNCTION_FORM"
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
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-08",
    "subUnitKey": "H22-C2-08-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-08-FUNCTION_BASIC",
    "category": "유리함수의 그래프와 점근선",
    "tags": [
      "공통수학2",
      "유리함수",
      "점근선"
    ],
    "content": "유리함수 $y=\\dfrac{ax+b}{x+c}$의 그래프의 두 점근선의 방정식이 $x=-2$, $y=3$이고, 이 그래프가 점 $(-1, 5)$를 지날 때, 세 상수 $a, b, c$에 대하여 $a+b+c$의 값은? [4점]",
    "choices": [
      "$10$",
      "$11$",
      "$12$",
      "$13$",
      "$14$"
    ],
    "answer": "④",
    "solution": "수직 점근선이 $x=-2$이므로 분모 $x+c=0$의 해가 $-2$여야 한다. 따라서 $c=2$이다.\n수평 점근선이 $y=3$이므로 $a=3$이다.\n유리함수 $y=\\dfrac{3x+b}{x+2}$의 그래프가 점 $(-1, 5)$를 지나므로\n$5=\\dfrac{-3+b}{-1+2}=-3+b \\implies b=8$이다.\n(이때 $y=\\dfrac{3x+8}{x+2}=3+\\dfrac{2}{x+2}$이므로 분자가 $0$이 아니다.)\n따라서 $a+b+c=3+8+2=13$이다.",
    "questionPlan": {
      "reason": "유리함수의 점근선과 지나는 한 점의 좌표로 일반형의 계수 $a, b, c$를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "점근선 공식과 좌표 대입만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일반형 유리함수에서 점근선으로 $a, c$를 먼저 결정하고 지난 점 대입으로 $b$를 구하는 문항이다.",
    "primaryMethod": "분모가 $0$이 되는 값과 일차항 계수비로 점근선을 해석해 $c, a$를 먼저 정한다.",
    "decisiveStep": "수직 점근선 $x=-2$에서 $c=2$, 수평 점근선 $y=3$에서 $a=3$을 바로 읽어 내는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-263",
    "problemTypeKey": "PT_FUNCTION_RECOVERY",
    "templateKey": "TPL_FUNCTION_FORM_FROM_ASYMPTOTE_POINT"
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
    "standardUnitKey": "H22-C2-09",
    "subUnitKey": "H22-C2-09-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-09-FUNCTION_BASIC",
    "category": "무리식의 실수 조건",
    "tags": [
      "공통수학2",
      "무리식",
      "정수해"
    ],
    "content": "무리식 $\\dfrac{\\sqrt{12-2x}}{\\sqrt{x+2}}$의 값이 실수가 되도록 하는 모든 정수 $x$의 값의 합은? [4점]",
    "choices": [
      "$18$",
      "$19$",
      "$20$",
      "$21$",
      "$22$"
    ],
    "answer": "③",
    "solution": "분자의 근호 안이 $0$ 이상이어야 하므로 $12-2x\\ge 0 \\implies x\\le 6$이다.\n분모의 근호 안은 실수이면서 분모가 $0$이 아니어야 하므로 $x+2>0 \\implies x>-2$이다.\n따라서 $-2<x\\le 6$을 만족시키는 정수 $x$는 $-1, 0, 1, 2, 3, 4, 5, 6$이다.\n구하는 합은 $(-1)+0+1+2+3+4+5+6=20$이다.",
    "questionPlan": {
      "reason": "분수 꼴 무리식이 실수가 될 조건에서 분모가 $0$이 되지 않도록 엄격 부등호를 적용하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "연립부등식 풀이와 정수 합산만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분자는 $0$ 이상, 분모는 $0$ 초과라는 차이를 구분해 정수 $x$의 합을 구하는 문항이다.",
    "primaryMethod": "분자 조건 $12-2x\\ge 0$과 분모 조건 $x+2>0$을 연립하여 $x$의 범위를 구한다.",
    "decisiveStep": "분모의 $x+2$에서 등호($x=-2$)를 제외해야 함을 정확히 반영하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONZERO_DENOMINATOR"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-268",
    "problemTypeKey": "PT_DOMAIN_RANGE_SURJECTIVITY",
    "templateKey": "TPL_FUNCTION_DOMAIN_RANGE_DIRECT"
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
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-05",
    "subUnitKey": "H22-C2-05-CORE",
    "conceptClusterKey": "H22-C2-05-CORE",
    "category": "배수·약수 집합의 연산",
    "tags": [
      "공통수학2",
      "집합",
      "약수",
      "포함관계"
    ],
    "content": "자연수 $k$의 양의 약수 전체의 집합을 $A_k$라 할 때, $(A_4\\cup A_6)\\subseteq A_n\\subseteq A_{144}$를 만족시키는 자연수 $n$의 개수는? [4점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "⑤",
    "solution": "$A_4\\subseteq A_n$이 성립하려면 $4$의 약수가 모두 $n$의 약수여야 하므로 $n$은 $4$의 배수이다.\n마찬가지로 $A_6\\subseteq A_n$이므로 $n$은 $6$의 배수이다.\n따라서 $(A_4\\cup A_6)\\subseteq A_n$은 $n$이 $4$와 $6$의 최소공배수인 $12$의 배수임과 동치이다.\n또 $A_n\\subseteq A_{144}$이므로 $n$은 $144$의 약수이다.\n$144=12\\times 12$이므로 $12$의 배수이면서 $144$의 약수인 자연수 $n$은 $12\\times d$ ($d$는 $12$의 약수) 꼴이다.\n$12$의 양의 약수는 $1, 2, 3, 4, 6, 12$의 $6$개이므로 구하는 자연수 $n$의 개수는 $6$이다.",
    "questionPlan": {
      "reason": "약수 집합의 포함관계를 배수와 약수 조건으로 번역해 개수를 세는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "최소공배수와 약수 개수 계산으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합집합 포함 조건을 공배수 조건으로 바꾸고 $144$의 약수 조건과 결합해 개수를 세는 문항이다.",
    "primaryMethod": "$A_k\\subseteq A_n\\iff k\\mid n$임을 이용해 $n$이 $12$의 배수이자 $144$의 약수임을 밝힌다.",
    "decisiveStep": "$n=12d$로 두어 $144/12=12$의 약수 개수로 $n$의 개수를 바로 세는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-235",
    "problemTypeKey": "PT_SET_INCLUSION",
    "templateKey": "TPL_INCLUSION_DIRECT"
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
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-06",
    "subUnitKey": "H22-C2-06-CORE",
    "conceptClusterKey": "H22-C2-06-CORE",
    "category": "명제의 대우와 부등식",
    "tags": [
      "공통수학2",
      "명제",
      "대우",
      "부등식"
    ],
    "content": "두 실수 $x, y$에 대한 두 명제<br>(가) ‘$x\\le 3$이고 $y\\le 2$이면 $2x+5y\\le k$이다.’<br>(나) ‘$x+2y\\ge t$이면 $x\\ge 4$ 또는 $y\\ge 1$이다.’<br>가 모두 참이 되도록 하는 두 실수 $k, t$의 최솟값을 각각 $m, n$이라 할 때, $m+n$의 값은? [4점]",
    "choices": [
      "$20$",
      "$22$",
      "$24$",
      "$26$",
      "$28$"
    ],
    "answer": "②",
    "solution": "명제 (가)에서 $x\\le 3$이고 $y\\le 2$이면 $2x+5y\\le 2\\cdot 3+5\\cdot 2=16$이다.\n모든 해당 $x, y$에 대하여 $2x+5y\\le k$가 성립하려면 $k\\ge 16$이어야 하므로 최솟값 $m=16$이다.\n명제 (나)의 대우는 ‘$x<4$이고 $y<1$이면 $x+2y<t$이다.’이다.\n$x<4$이고 $y<1$이면 $x+2y<4+2\\cdot 1=6$이므로 대우가 참이 되려면 $t\\ge 6$이어야 한다. 따라서 최솟값 $n=6$이다.\n그러므로 $m+n=16+6=22$이다.",
    "questionPlan": {
      "reason": "연립부등식 조건과 대우 변환을 결합해 두 상수의 최솟값 합을 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "직접 부등식 상계와 대우의 부등식 상계를 각각 구해 더한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "‘또는’을 포함한 명제는 대우로 ‘그리고’ 조건으로 바꾸고 직접 명제와 함께 상계를 구하는 문항이다.",
    "primaryMethod": "(가)는 직접 일차식의 최댓값을 구하고, (나)는 대우를 취해 ‘이고’ 조건으로 바꾼 뒤 상계를 구한다.",
    "decisiveStep": "(나)의 대우 ‘$x<4$이고 $y<1\\implies x+2y<t$’에서 $t\\ge 6$을 얻는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_BOUNDARY_EQUALITY"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-248",
    "problemTypeKey": "PT_NEC_SUFF_RELATION",
    "templateKey": null
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-06",
    "subUnitKey": "H22-C2-06-CORE",
    "conceptClusterKey": "H22-C2-06-CORE",
    "category": "산술·기하평균의 활용",
    "tags": [
      "공통수학2",
      "명제",
      "산술기하평균",
      "최솟값"
    ],
    "content": "양수 $x$에 대하여 $x+\\dfrac{9}{x+2}$의 최솟값을 $M$, 그때의 $x$의 값을 $a$라 할 때, $M+a$의 값은? [4.2점]",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "①",
    "solution": "$x>0$이므로 $x+2>0$이다. 식을 변형하면\n$x+\\dfrac{9}{x+2}=(x+2)+\\dfrac{9}{x+2}-2$\n산술평균과 기하평균의 관계에 의하여\n$(x+2)+\\dfrac{9}{x+2}-2\\ge 2\\sqrt{(x+2)\\cdot\\dfrac{9}{x+2}}-2=2\\cdot 3-2=4$이다.\n등호는 $x+2=\\dfrac{9}{x+2}$, 즉 $(x+2)^2=9$일 때 성립하고 $x>0$이므로 $x+2=3\\implies x=1$이다.\n따라서 $M=4, a=1$이므로 $M+a=5$이다.",
    "questionPlan": {
      "reason": "분모 $x+2$에 맞추어 식을 변형한 뒤 산술·기하평균과 등호 조건을 적용하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "식 변형과 산술·기하평균 적용만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분모를 소거할 수 있도록 $+2, -2$를 보정하고 등호 성립 조건 $x=1$까지 구하는 문항이다.",
    "primaryMethod": "$x$를 $(x+2)-2$로 변형해 산술·기하평균을 적용하고 등호 조건 $(x+2)^2=9$를 푼다.",
    "decisiveStep": "상수 $-2$를 빼는 것을 빠뜨리지 않고 등호 조건 $x=1$을 구하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_EQUALITY_CASE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-250",
    "problemTypeKey": "PT_ABSOLUTE_INEQUALITY_PROOF",
    "templateKey": null
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-07",
    "subUnitKey": "H22-C2-07-FUNCTION_COMPOSITION",
    "conceptClusterKey": "H22-C2-07-FUNCTION_COMPOSITION",
    "category": "합성함수의 주기성",
    "tags": [
      "공통수학2",
      "함수",
      "합성함수",
      "주기성"
    ],
    "content": "집합 $X=\\{1, 2, 3, 4, 5\\}$에 대하여 함수 $f:X\\to X$를<br>$f(x)=\\begin{cases}(3x\\text{를 } 5\\text{로 나눈 나머지})&(x\\neq 5)\\\\5&(x=5)\\end{cases}$<br>로 정의할 때, $f^{2025}(1)+f^{2026}(3)$의 값은? (단, $f^1=f$, $f^{n+1}=f\\circ f^n$, $n$은 자연수) [4.2점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "③",
    "solution": "$f$의 함숫값을 차례로 구하면\n$f(1)=3$, $f(2)=1$, $f(3)=4$, $f(4)=2$, $f(5)=5$이다.\n따라서 $1\\to 3\\to 4\\to 2\\to 1$의 길이 $4$인 순환을 이룬다.\n$2025=4\\times 506+1$이므로 $f^{2025}(1)=f^1(1)=3$이다.\n$2026=4\\times 506+2$이므로 $f^{2026}(3)=f^2(3)=f(4)=2$이다.\n그러므로 $f^{2025}(1)+f^{2026}(3)=3+2=5$이다.",
    "questionPlan": {
      "reason": "나머지 함수의 순환 주기를 찾아 큰 횟수의 합성 함숫값을 계산하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "주기 $4$ 파악과 나머지 계산으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$f$의 대응을 구해 순환 주기가 $4$임을 찾고 $2025, 2026$을 $4$로 나눈 나머지로 합을 구하는 문항이다.",
    "primaryMethod": "$f(1), f(3), f(4), f(2)$를 차례로 추적해 주기가 $4$인 순환 구조를 확인한다.",
    "decisiveStep": "$2025\\equiv 1\\pmod 4$와 $2026\\equiv 2\\pmod 4$를 이용해 $f(1)+f^2(3)$으로 줄이는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-253",
    "problemTypeKey": "PT_COMPOSITION_EVALUATION",
    "templateKey": "TPL_COMPOSITION_VALUE_DIRECT"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-07",
    "subUnitKey": "H22-C2-07-FUNCTION_INVERSE",
    "conceptClusterKey": "H22-C2-07-FUNCTION_INVERSE",
    "category": "역함수와의 교점",
    "tags": [
      "공통수학2",
      "이차함수",
      "역함수",
      "두점사이의거리"
    ],
    "content": "함수 $f(x)=\\dfrac{1}{2}x^2-3x+k$ ($x\\ge 3$)의 그래프와 그 역함수 $y=f^{-1}(x)$의 그래프가 서로 다른 두 점 $P, Q$에서 만난다. $\\overline{PQ}=2\\sqrt{2}$일 때, 상수 $k$의 값은? [4.3점]",
    "choices": [
      "$6$",
      "$\\dfrac{13}{2}$",
      "$7$",
      "$\\dfrac{15}{2}$",
      "$8$"
    ],
    "answer": "④",
    "solution": "$f(x)=\\dfrac{1}{2}(x-3)^2+k-\\dfrac{9}{2}$이므로 $x\\ge 3$에서 증가함수이다.\n따라서 $y=f(x)$와 $y=f^{-1}(x)$의 교점은 $y=f(x)$와 직선 $y=x$의 교점과 같다.\n$\n\\dfrac{1}{2}x^2-3x+k=x \\implies x^2-8x+2k=0\n$\n이 방정식의 두 실근을 $\\alpha, \\beta$ ($3\\le\\alpha<\\beta$)라 하면 두 교점은 $P(\\alpha, \\alpha)$, $Q(\\beta, \\beta)$이다.\n근과 계수의 관계에 의해 $\\alpha+\\beta=8$, $\\alpha\\beta=2k$이고\n$\n\\overline{PQ}=\\sqrt{2}|\\beta-\\alpha|=2\\sqrt{2} \\implies |\\beta-\\alpha|=2\n$\n$(\\beta-\\alpha)^2=(\\alpha+\\beta)^2-4\\alpha\\beta=64-8k=4$이므로 $8k=60$, 즉 $k=\\dfrac{15}{2}$이다.\n(이때 방정식은 $x^2-8x+15=0$으로 두 근이 $3, 5$이므로 $3\\le\\alpha<\\beta$ 조건을 만족한다.)",
    "questionPlan": {
      "reason": "증가하는 이차함수와 역함수의 교점 거리가 주어질 때 근과 계수의 관계로 상수 $k$를 역산하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$y=x$와의 교점 방정식 및 근과 계수의 관계 풀이로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$y=x$ 위 두 교점 사이의 거리를 두 근의 차로 환원해 상수 $k$를 구하고 정의역 조건 $x\\ge 3$까지 검산하는 문항이다.",
    "primaryMethod": "증가함수의 역함수 교점을 $y=x$와의 교점으로 바꾸고 $(\\beta-\\alpha)^2=4$에 근과 계수의 관계를 대입한다.",
    "decisiveStep": "$\\overline{PQ}=\\sqrt{2}|\\beta-\\alpha|=2\\sqrt{2}$에서 $|\\beta-\\alpha|=2$를 끌어내어 $64-8k=4$를 푸는 단계이다.",
    "crossConceptKeys": [
      "CC_QUADRATIC_VIETA"
    ],
    "conditionKeys": [
      "COND_DOMAIN_RESTRICTION"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-256",
    "problemTypeKey": "PT_INVERSE_GRAPH",
    "templateKey": "TPL_INVERSE_GRAPH_GEOMETRY"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-09",
    "subUnitKey": "H22-C2-09-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-09-FUNCTION_BASIC",
    "category": "유리함수와 무리함수의 그래프",
    "tags": [
      "공통수학2",
      "유리함수",
      "무리함수",
      "사분면"
    ],
    "content": "유리함수 $y=\\dfrac{ax+b}{x+c}$의 그래프가 다음 그림과 같을 때, 무리함수 $y=\\sqrt{ax+b}+c$의 그래프가 지나는 사분면을 모두 고른 것은? [4.3점]<br><svg viewBox=\"0 0 250 210\" width=\"240\" height=\"202\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:8px auto;font-family:sans-serif;\"><line x1=\"15\" y1=\"100\" x2=\"235\" y2=\"100\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"115\" y1=\"10\" x2=\"115\" y2=\"195\" stroke=\"#64748b\" stroke-width=\"1.2\"/><text x=\"228\" y=\"94\" font-size=\"11\" fill=\"#475569\">x</text><text x=\"120\" y=\"20\" font-size=\"11\" fill=\"#475569\">y</text><text x=\"103\" y=\"113\" font-size=\"10\" fill=\"#475569\">O</text><line x1=\"140\" y1=\"15\" x2=\"140\" y2=\"190\" stroke=\"#dc2626\" stroke-width=\"1.2\" stroke-dasharray=\"4,3\"/><line x1=\"20\" y1=\"150\" x2=\"230\" y2=\"150\" stroke=\"#dc2626\" stroke-width=\"1.2\" stroke-dasharray=\"4,3\"/><text x=\"143\" y=\"113\" font-size=\"10\" fill=\"#dc2626\">1</text><text x=\"97\" y=\"154\" font-size=\"10\" fill=\"#dc2626\">-2</text><text x=\"103\" y=\"79\" font-size=\"10\" fill=\"#2563eb\">1</text><circle cx=\"115\" cy=\"75\" r=\"3\" fill=\"#2563eb\"/><path d=\"M 22 140 Q 105 125 115 75 Q 126 32 132 15\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\"/><path d=\"M 148 190 Q 158 158 228 155\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\"/></svg>",
    "choices": [
      "제1, 2사분면",
      "제1, 4사분면",
      "제2, 4사분면",
      "제3, 4사분면",
      "제2, 3사분면"
    ],
    "answer": "⑤",
    "solution": "그림에서 유리함수의 수직 점근선은 $x=1$이므로 $c=-1$이고, 수평 점근선은 $y=-2$이므로 $a=-2$이다.\n또한 그래프가 점 $(0, 1)$을 지나므로 $1=\\dfrac{b}{0-1} \\implies b=-1$이다.\n따라서 구하는 무리함수는 $y=\\sqrt{-2x-1}-1$이다.\n시작점은 $\\left(-\\dfrac{1}{2}, -1\\right)$(제3사분면)이고 $x\\le -\\dfrac{1}{2}$일 때 $x$가 감소하면 $y$가 증가한다.\n$y=0$일 때 $\\sqrt{-2x-1}=1\\implies -2x-1=1\\implies x=-1$이므로 $x$절편은 $(-1, 0)$이다.\n따라서 $-1<x\\le -\\dfrac{1}{2}$에서는 제3사분면, $x<-1$에서는 제2사분면을 지나므로 지나는 사분면은 제2, 3사분면이다.",
    "questionPlan": {
      "reason": "유리함수 그래프 SVG에서 점근선과 $y$절편을 읽어 무리함수의 지나는 사분면을 판별하게 한다.",
      "mode": "BUILT"
    },
    "solutionPlan": {
      "reason": "계수 $a, b, c$ 복원 후 무리함수의 시작점과 $x$절편 부호로 사분면을 확정한다.",
      "mode": "BUILT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "유리함수 그래프에서 $a, b, c$를 추출한 뒤 무리함수의 시작점 위치와 절편으로 지나는 사분면을 판단하는 문항이다.",
    "primaryMethod": "유리함수의 두 점근선과 $(0, 1)$ 대입으로 $a, b, c$를 구한 뒤 무리함수의 시작점과 $x$절편을 조사한다.",
    "decisiveStep": "시작점이 제3사분면에 있고 $x$절편이 $(-1, 0)$이어서 제2, 3사분면만 지남을 확인하는 단계이다.",
    "crossConceptKeys": [
      "CC_RATIONAL_IRRATIONAL_BRIDGE"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-269",
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_GRAPH_ORDER_INTERVAL"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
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
    "category": "집합의 연산과 원소의 개수",
    "tags": [
      "공통수학2",
      "집합",
      "약수",
      "배수",
      "원소의개수"
    ],
    "content": "세 집합<br>$A=\\{x\\mid x\\text{는 한 자리의 소수}\\}$,<br>$B=\\{x\\mid x\\text{는 } k\\text{의 양의 약수}\\}$,<br>$C=\\{x\\mid x\\text{는 } k\\text{ 이하의 } 18\\text{의 양의 배수}\\}$<br>가 있다. 집합 $A\\cap B$의 모든 원소의 합이 $10$이고, $7\\le n(A\\cup C)\\le 8$이 성립하도록 하는 모든 자연수 $k$의 값의 합은? [4.5점]",
    "choices": [
      "$120$",
      "$123$",
      "$126$",
      "$129$",
      "$132$"
    ],
    "answer": "②",
    "solution": "$A=\\{2, 3, 5, 7\\}$이다. $A\\cap B$의 원소 합이 $10$인 경우는\n$A\\cap B=\\{3, 7\\}$ 또는 $A\\cap B=\\{2, 3, 5\\}$뿐이다.\n한편 $C$의 원소는 모두 $18$의 배수이므로 $A\\cap C=\\varnothing$이고 $n(A\\cup C)=n(A)+n(C)=4+n(C)$이다.\n따라서 $7\\le 4+n(C)\\le 8 \\implies 3\\le n(C)\\le 4$이므로 $18\\times 3\\le k<18\\times 5$, 즉 $54\\le k\\le 89$이다.\n(i) $A\\cap B=\\{3, 7\\}$인 경우: $k$는 $21$의 배수이면서 $2$와 $5$의 배수가 아니어야 한다. $54\\le k\\le 89$인 $21$의 배수는 $63, 84$인데 $84$는 $2$의 배수이므로 제외되어 $k=63$이다.\n(ii) $A\\cap B=\\{2, 3, 5\\}$인 경우: $k$는 $30$의 배수이면서 $7$의 배수가 아니어야 한다. $54\\le k\\le 89$인 $30$의 배수는 $60$뿐이고 $7$의 배수가 아니므로 $k=60$이다.\n따라서 모든 자연수 $k$의 값의 합은 $63+60=123$이다.",
    "questionPlan": {
      "reason": "교집합 원소 합 조건으로 소인수 구성을 나누고 합집합 원소 개수 범위로 $k$를 특정하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "부분집합 합 분할과 배수 범위 필터링으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합이 $10$인 소수 부분집합을 두 경우로 나누고 배제해야 할 소인수 조건까지 확인하는 고난도 문항이다.",
    "primaryMethod": "$A\\cap B$가 될 수 있는 $\\{3, 7\\}$, $\\{2, 3, 5\\}$로 경우를 나누고 $n(C)\\in\\{3, 4\\}$ 범위에서 배제 소인수를 걸러낸다.",
    "decisiveStep": "$84$가 $2$의 배수여서 $A\\cap B=\\{3, 7\\}$ 조건에 위배됨을 걸러내어 $k=63, 60$만 남기는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_EXCLUSION_DIVISOR"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-238",
    "problemTypeKey": "PT_SET_CARDINALITY",
    "templateKey": "TPL_OPERATION_CARDINALITY_COMPOSITE"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-03",
    "subUnitKey": "H22-C2-03-INTERSECTION",
    "conceptClusterKey": "H22-C2-03-INTERSECTION",
    "category": "원의 방정식과 존재 명제",
    "tags": [
      "공통수학2",
      "원의방정식",
      "직선",
      "어떤명제"
    ],
    "content": "좌표평면 위에 두 점 $A(-2, 5)$, $B(4, -3)$과 직선 $l:3x+4y=k$가 있다. 명제<br>‘직선 $l$ 위의 어떤 점 $P$에 대하여 $\\angle APB=90^\\circ$이다.’<br>가 참이 되도록 하는 정수 $k$의 개수는? [4.5점]",
    "choices": [
      "$48$",
      "$49$",
      "$50$",
      "$51$",
      "$52$"
    ],
    "answer": "④",
    "solution": "$\\angle APB=90^\\circ$를 만족시키는 점 $P$의 자취는 선분 $AB$를 지름으로 하는 원에서 두 점 $A, B$를 제외한 부분이다.\n선분 $AB$의 중점은 $M(1, 1)$이고 반지름의 길이는 $r=\\dfrac{1}{2}\\sqrt{(4-(-2))^2+(-3-5)^2}=\\dfrac{1}{2}\\sqrt{36+64}=5$이다.\n직선 $l:3x+4y-k=0$과 원 $(x-1)^2+(y-1)^2=25$가 만나려면 중심 $M(1, 1)$과 직선 사이의 거리가 $5$ 이하이어야 하므로\n$\\dfrac{|3(1)+4(1)-k|}{\\sqrt{3^2+4^2}}\\le 5 \\implies |k-7|\\le 25 \\implies -18\\le k\\le 32$이다.\n(이때 $A(-2, 5)$는 $k=14$, $B(4, -3)$은 $k=0$일 때 직선 $l$ 위에 놓이지만, $|7-14|/5=\\frac{7}{5}<5$, $|7-0|/5=\\frac{7}{5}<5$이므로 직선 $l$은 원과 다른 한 점에서도 만나 $P\\neq A, B$인 점이 존재한다.)\n따라서 정수 $k$의 개수는 $32-(-18)+1=51$이다.",
    "questionPlan": {
      "reason": "직각삼각형 자취를 지름 원으로 해석하고 점과 직선 사이 거리로 교점 존재 조건을 푸는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "원의 중심·반지름 계산과 거리 부등식 풀이로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "‘어떤 점 $P$’의 존재 명제를 원과 직선의 교점 존재로 바꾸고 $A, B$ 제외 조건까지 검산하는 고난도 문항이다.",
    "primaryMethod": "$\\angle APB=90^\\circ$의 자취를 $AB$를 지름으로 하는 원으로 세우고 중심 $M$과 직선 $l$의 거리 $d\\le r$을 푼다.",
    "decisiveStep": "$k=0, 14$에서도 직선 $l$이 원의 접선이 아니어서 $A, B$ 외의 교점 $P$가 존재함을 확인하는 단계이다.",
    "crossConceptKeys": [
      "CC_CIRCLE_EXISTENCE_PROPOSITION"
    ],
    "conditionKeys": [
      "COND_EXCLUDE_ENDPOINTS"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-219",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_INTERSECTION_COUNT"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-07",
    "subUnitKey": "H22-C2-07-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-07-FUNCTION_BASIC",
    "category": "상수함수와 절댓값 이차함수",
    "tags": [
      "공통수학2",
      "함수",
      "상수함수",
      "절댓값그래프"
    ],
    "content": "서로 다른 네 실수 $a, b, c, d$로 이루어진 집합 $X=\\{a, b, c, d\\}$를 정의역으로 하는 함수 $f(x)=|x^2-4x-5|$가 상수함수이고, 그 치역이 $\\{k\\}$일 때, 가능한 모든 자연수 $k$의 값의 합은? [4.5점]",
    "choices": [
      "$36$",
      "$40$",
      "$44$",
      "$48$",
      "$52$"
    ],
    "answer": "①",
    "solution": "집합 $X$의 서로 다른 네 원소 $a, b, c, d$에 대하여 $f(a)=f(b)=f(c)=f(d)=k$이므로 방정식 $|x^2-4x-5|=k$는 서로 다른 네 실근을 가져야 한다.\n$g(x)=x^2-4x-5=(x-2)^2-9$라 하면 $y=|g(x)|$의 그래프는 $y=g(x)$의 그래프에서 $x$축 아래 부분을 $x$축에 대하여 대칭이동한 모양이며, 꺾여 올라간 꼭짓점의 좌표는 $(2, 9)$이다.\n따라서 직선 $y=k$가 곡선 $y=|g(x)|$와 서로 다른 네 점에서 만나려면 $0<k<9$이어야 한다.\n가능한 자연수 $k$는 $1, 2, 3, 4, 5, 6, 7, 8$이므로 그 합은 $\\dfrac{8\\times 9}{2}=36$이다.",
    "questionPlan": {
      "reason": "정의역 원소가 $4$개인 상수함수 조건을 절댓값 이차함수의 네 실근 조건으로 해석하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "접어 올린 이차함수의 극댓값 확인만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수함수의 치역 조건을 $|x^2-4x-5|=k$의 교점 $4$개 조건으로 번역해 자연수 $k$를 모두 더하는 문항이다.",
    "primaryMethod": "$y=|x^2-4x-5|$의 꼭짓점 $(2, 9)$를 구해 $y=k$와 $4$점에서 만나는 $0<k<9$ 범위를 찾는다.",
    "decisiveStep": "서로 다른 네 원소의 함숫값이 모두 $k$일 때 $0<k<9$가 필요충분조건임을 그래프에서 읽어 내는 단계이다.",
    "crossConceptKeys": [
      "CC_ABS_QUADRATIC_GRAPH"
    ],
    "conditionKeys": [
      "COND_FOUR_DISTINCT_ROOTS"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-258",
    "problemTypeKey": "PT_SPECIAL_FUNCTION_PROPERTIES",
    "templateKey": "TPL_SPECIAL_FUNCTION_DIRECT"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-07",
    "subUnitKey": "H22-C2-07-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-07-FUNCTION_BASIC",
    "category": "구간별 함수의 역함수 존재 조건",
    "tags": [
      "공통수학2",
      "함수",
      "역함수",
      "일대일대응",
      "이차함수"
    ],
    "content": "정의역과 공역이 각각 실수 전체의 집합인 함수 $f$가<br>$f(x)=\\begin{cases}3x+2&(x<1)\\\\ax^2+bx+9&(x\\ge 1)\\end{cases}$ ($a>0$)<br>이다. 함수 $f$의 역함수 $f^{-1}$가 존재하도록 하는 두 실수 $a, b$에 대하여 $a$의 값이 최소일 때, $f(3)+f^{-1}(2)$의 값은? [4.5점]",
    "choices": [
      "$19$",
      "$20$",
      "$21$",
      "$22$",
      "$23$"
    ],
    "answer": "③",
    "solution": "역함수 $f^{-1}$가 존재하려면 $f$가 실수 전체의 집합에서 일대일대응이어야 한다.\n$x<1$에서 $f(x)=3x+2$는 증가하므로 $x\\ge 1$에서도 연속적으로 증가해야 한다.\n(i) 경계 $x=1$에서 함숫값이 연결되어야 하므로\n$3\\cdot 1+2=a\\cdot 1^2+b\\cdot 1+9 \\implies a+b+9=5 \\implies b=-a-4$\n(ii) $a>0$인 이차함수 $y=ax^2+bx+9$가 $x\\ge 1$에서 증가하려면 축의 방정식 $x=-\\dfrac{b}{2a}$가 $1$ 이하이어야 한다.\n$-\\dfrac{b}{2a}=\\dfrac{a+4}{2a}\\le 1 \\implies a+4\\le 2a \\implies a\\ge 4$\n따라서 $a$의 최솟값은 $4$이고, 이때 $b=-8$이므로 $x\\ge 1$에서 $f(x)=4x^2-8x+9$이다.\n$f(3)=4\\cdot 9-8\\cdot 3+9=21$이고, $f(1)=5>2$이므로 $f^{-1}(2)=k$라 하면 $k<1$에서 $3k+2=2\\implies k=0$이다.\n그러므로 $f(3)+f^{-1}(2)=21+0=21$이다.",
    "questionPlan": {
      "reason": "구간별 일차·이차함수의 일대일대응 조건(연결성+축 위치)으로 $a$의 최솟값을 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "연속 연결 조건, 축 부등식, 함숫값·역함숫값 계산으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "경계 $x=1$에서의 연결 조건과 이차함수의 축 위치 조건을 연립해 $a$를 최소화하고 구간별 역함숫값까지 구하는 문항이다.",
    "primaryMethod": "$x=1$에서의 연결식으로 $b$를 $a$로 나타낸 뒤 축 $-\\frac{b}{2a}\\le 1$로 $a\\ge 4$를 얻는다.",
    "decisiveStep": "$f^{-1}(2)$를 구할 때 $2<f(1)=5$이므로 $x<1$ 구간 식 $3k+2=2$를 선택하는 단계이다.",
    "crossConceptKeys": [
      "CC_QUADRATIC_AXIS_MONOTONICITY"
    ],
    "conditionKeys": [
      "COND_CONTINUITY_BIJECTION"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-257",
    "problemTypeKey": "PT_ONE_TO_ONE_BIJECTION",
    "templateKey": "TPL_BIJECTION_JUDGMENT_CONDITION"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 10.0,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-05",
    "subUnitKey": "H22-C2-05-CORE",
    "conceptClusterKey": "H22-C2-05-CORE",
    "category": "서로소와 부분집합의 개수",
    "tags": [
      "공통수학2",
      "서술형",
      "집합",
      "서로소",
      "부분집합의개수"
    ],
    "content": "[서·논술형 1] 전체집합 $U=\\{1, 2, 3, 4, 5, 6, 7, 8, 9, 10\\}$의 두 부분집합 $A=\\{1, 2, 3, 6\\}$, $B=\\{x\\mid x\\text{는 } 10\\text{ 이하의 홀수}\\}$에 대하여 다음 물음에 답하시오. [10점]<br>(1) 두 집합 $A$와 $B$가 서로소인지 교집합을 구하여 판정하시오.<br>(2) 전체집합 $U$의 부분집합 중 집합 $A$와 서로소인 집합의 개수를 구하시오.",
    "choices": [],
    "answer": "서로소가 아님; $64$개",
    "solution": "(1) $B=\\{1, 3, 5, 7, 9\\}$이므로 $A\\cap B=\\{1, 3\\}\\neq\\varnothing$이다.\n따라서 두 집합 $A$와 $B$는 공통 원소가 존재하므로 서로소가 아니다.\n(2) $U$의 부분집합 $X$가 $A$와 서로소이려면 $X\\cap A=\\varnothing$, 즉 $X\\subseteq U-A$이어야 한다.\n$U-A=\\{4, 5, 7, 8, 9, 10\\}$이고 $n(U-A)=6$이므로 구하는 집합 $X$의 개수는 $2^6=64$이다.",
    "questionPlan": {
      "reason": "서로소 판정과 여집합의 부분집합 개수를 결합한 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "교집합 계산과 $2^{n(U-A)}$ 계산으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "서로소의 정의 $A\\cap B=\\varnothing$을 확인하고, $A$와 서로소인 부분집합이 $U-A$의 부분집합임을 적용하는 서술형 문항이다.",
    "primaryMethod": "$A\\cap B$를 직접 구해 서로소 여부를 판정하고, $A$의 원소를 모두 제외한 여집합 $U-A$의 부분집합 개수를 구한다.",
    "decisiveStep": "$X\\cap A=\\varnothing\\iff X\\subseteq U-A$로 해석해 $2^6=64$를 계산하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-234",
    "problemTypeKey": "PT_SUBSET_COUNT",
    "templateKey": "TPL_SUBSET_COUNT_POWERSET_BASIC"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 10.0,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-09",
    "subUnitKey": "H22-C2-09-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-09-FUNCTION_BASIC",
    "category": "무리함수와 직선의 위치 관계",
    "tags": [
      "공통수학2",
      "서술형",
      "무리함수",
      "직선",
      "위치관계"
    ],
    "content": "[서·논술형 2] 무리함수 $y=\\sqrt{2x+4}$의 그래프와 직선 $y=x+k$가 서로 다른 두 점에서 만나도록 하는 실수 $k$의 값의 범위를 구하시오. [10점]",
    "choices": [],
    "answer": "$2\\le k<\\dfrac{5}{2}$",
    "solution": "무리함수 $y=\\sqrt{2x+4}=\\sqrt{2(x+2)}$의 그래프는 시작점이 $(-2, 0)$이고 $x\\ge -2$에서 증가한다.\n직선 $y=x+k$가 이 그래프와 서로 다른 두 점에서 만나려면 다음 두 경계 사이에 있어야 한다.\n(i) 직선이 시작점 $(-2, 0)$을 지날 때: $0=-2+k \\implies k=2$이다.\n(이때 방정식 $\\sqrt{2x+4}=x+2$에서 $x^2+2x=0\\implies x=-2, 0$으로 서로 다른 두 점에서 만난다.)\n(ii) 직선이 무리함수의 그래프에 접할 때:\n$\\sqrt{2x+4}=x+k$의 양변을 제곱하면 $x^2+2(k-1)x+k^2-4=0$이다.\n판별식 $\\dfrac{D}{4}=(k-1)^2-(k^2-4)=-2k+5=0$에서 $k=\\dfrac{5}{2}$이다.\n(이때 접점의 $x$좌표는 $-(k-1)=-\\dfrac{3}{2}\\ge -2$이고 $y=1\\ge 0$이므로 실제로 접한다.)\n따라서 서로 다른 두 점에서 만나기 위한 실수 $k$의 값의 범위는 $2\\le k<\\dfrac{5}{2}$이다.",
    "questionPlan": {
      "reason": "무리함수의 시작점 통과와 접선 판별식을 이용해 교점 $2$개 범위를 구하는 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "시작점 대입과 판별식 $D=0$ 및 접점 유효성 확인으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱 시 생기는 무연근 함정을 피하기 위해 그래프의 시작점과 접선 두 경계를 모두 확인해야 하는 서술형 문항이다.",
    "primaryMethod": "시작점 $(-2, 0)$을 지나는 $k$와 판별식 $D=0$이 되는 접선 $k$를 경계로 구해 $2\\le k<\\frac{5}{2}$를 도출한다.",
    "decisiveStep": "접점 $x=-\\frac{3}{2}\\ge -2$가 정의역에 속함을 확인하고 시작점 통과 경계 $k=2$를 포함하는 단계이다.",
    "crossConceptKeys": [
      "CC_RADICAL_LINE_TANGENT"
    ],
    "conditionKeys": [
      "COND_START_POINT_INCLUDED"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-272",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS"
  }
];
