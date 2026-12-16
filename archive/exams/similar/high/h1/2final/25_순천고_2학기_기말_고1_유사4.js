window.examTitle = "25_순천고_2학기_기말_고1_유사4";
window.examDisplayTitle = "2025 순천고 2학기 기말고사 고1 수학 유사4";
window.examMeta = {
  "stem": "25_순천고_2학기_기말_고1_유사4",
  "sourceArchiveFile": "original/high/h1/2final/25_순천고_2학기_기말_고1_기출.js",
  "examFolder": "2final",
  "grade": "고1",
  "curriculum": "2022",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 4,
  "questionCount": 23,
  "totalScore": 100.0,
  "ans_seq": [
    3,
    1,
    5,
    2,
    4,
    3,
    5,
    1,
    2,
    4,
    1,
    3,
    2,
    5,
    4,
    1,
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
    "points": 3.2,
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
    "category": "명제와 조건의 구분",
    "tags": [
      "공통수학2",
      "명제",
      "조건"
    ],
    "content": "다음 &lt;보기&gt; 중에서 참·거짓을 판별할 수 있는 명제인 것만을 있는 대로 고른 것은? [3.2점]<br>&lt;보기&gt;<br>ㄱ. $x^2-3x+2=0$<br>ㄴ. 소수는 모두 홀수이다.<br>ㄷ. $2x+5>9$<br>ㄹ. 모든 실수 $x$에 대하여 $x^2+2\\ge 2$이다.<br>ㅁ. 서울은 큰 도시이다.",
    "choices": [
      "ㄱ, ㄷ",
      "ㄴ, ㅁ",
      "ㄴ, ㄹ",
      "ㄱ, ㄴ, ㄹ",
      "ㄷ, ㄹ, ㅁ"
    ],
    "answer": "③",
    "solution": "ㄱ, ㄷ은 미지수 $x$의 값에 따라 참·거짓이 달라지므로 조건이다.\nㅁ은 '크다'의 기준이 명확하지 않아 명제도 조건도 아니다.\nㄴ은 $2$가 짝수인 소수이므로 거짓인 명제이고, ㄹ은 임의의 실수 $x$에 대하여 $x^2\\ge 0$이므로 참인 명제이다.\n따라서 명제인 것은 ㄴ, ㄹ이다.",
    "questionPlan": {
      "reason": "문장의 진릿값 판별 가능 여부와 미지수 의존성을 구분해 명제를 고르는 개념 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "각 보기의 명제·조건·비명제 판정만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "거짓인 명제(ㄴ)와 전칭 명제(ㄹ)를 조건(ㄱ, ㄷ) 및 주관적 문장(ㅁ)과 구별하는 문항이다.",
    "primaryMethod": "각 문장이 $x$의 값과 무관하게 참 또는 거짓으로 확정되는지 확인하여 명제를 분류한다.",
    "decisiveStep": "거짓인 ㄴ도 참·거짓을 판별할 수 있으므로 명제에 포함됨을 구분하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-244",
    "problemTypeKey": "PT_PROPOSITION_JUDGMENT",
    "templateKey": "TPL_PROPOSITION_TRUTH_JUDGMENT"
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3.2,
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
    "category": "명제의 대우와 진리집합",
    "tags": [
      "공통수학2",
      "명제",
      "대우",
      "진리집합"
    ],
    "content": "실수 $x$에 대한 두 조건 $p, q$가<br>$p$: $x^2-4x-5\\le 0$, $q$: $x\\le a$<br>일 때, 명제 $\\sim q\\to\\sim p$가 참이 되도록 하는 정수 $a$의 최솟값은? [3.2점]",
    "choices": [
      "$5$",
      "$4$",
      "$3$",
      "$2$",
      "$1$"
    ],
    "answer": "①",
    "solution": "명제 $\\sim q\\to\\sim p$가 참이 되려면 그 대우인 $p\\to q$가 참이어야 한다.\n조건 $p$에서 $(x+1)(x-5)\\le 0$이므로 진리집합은 $P=\\{x\\mid -1\\le x\\le 5\\}$이다.\n$P\\subseteq Q$가 성립하려면 $a\\ge 5$이어야 하므로 정수 $a$의 최솟값은 $5$이다.",
    "questionPlan": {
      "reason": "대우 명제의 참 조건을 원래 명제의 진리집합 포함관계로 바꾸어 푸는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "이차부등식 해집합과 수직선 포함관계로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대우 $\\sim q\\to\\sim p$를 $p\\to q$로 바꾼 뒤 이차부등식 진리집합의 상한을 찾는 문항이다.",
    "primaryMethod": "$\\sim q\\to\\sim p$의 대우 $p\\to q$로 고쳐 $P\\subseteq Q$가 되는 $a$의 범위를 구한다.",
    "decisiveStep": "$-1\\le x\\le 5$가 $x\\le a$에 포함되려면 $a\\ge 5$여야 함을 확인하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_BOUNDARY_EQUALITY"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-248",
    "problemTypeKey": "PT_NEC_SUFF_RELATION",
    "templateKey": null
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3.3,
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
    "content": "식 $\\sqrt{x+4}+\\dfrac{1}{\\sqrt{5-x}}$의 값이 실수가 되도록 하는 모든 정수 $x$의 값의 합은? [3.3점]",
    "choices": [
      "$-4$",
      "$-2$",
      "$2$",
      "$4$",
      "$0$"
    ],
    "answer": "⑤",
    "solution": "$\\sqrt{x+4}$가 실수가 되려면 $x+4\\ge 0 \\implies x\\ge -4$이어야 한다.\n$\\dfrac{1}{\\sqrt{5-x}}$가 실수가 되려면 분모가 $0$이 아니어야 하므로 $5-x>0 \\implies x<5$이어야 한다.\n따라서 $-4\\le x<5$를 만족시키는 정수 $x$는 $-4, -3, -2, -1, 0, 1, 2, 3, 4$이고, 그 합은 $0$이다.",
    "questionPlan": {
      "reason": "분모에 무리식이 포함된 식이 실수가 될 조건에서 등호 제외를 확인하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "연립부등식과 대칭 정수 합산으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분모의 무리식 조건 $5-x>0$에서 $x=5$를 제외하고 정수 합을 계산하는 문항이다.",
    "primaryMethod": "근호 안이 $0$ 이상인 조건과 분모가 $0$이 아닌 조건을 연립하여 정수 해를 구한다.",
    "decisiveStep": "분모 $\\sqrt{5-x}$ 때문에 $x<5$가 되어 $5$가 빠지므로 합이 $0$이 됨을 확인하는 단계이다.",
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
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 3.3,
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
    "category": "대응도와 합성함수·역함수",
    "tags": [
      "공통수학2",
      "함수",
      "합성함수",
      "역함수",
      "대응도"
    ],
    "content": "다음 그림은 두 함수 $f:X\\to Y$, $g:Y\\to Z$를 나타낸 것이다. $(g\\circ f)(3)-f^{-1}(5)$의 값은? [3.3점]<br><svg viewBox=\"0 0 320 155\" width=\"310\" height=\"150\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:8px auto;font-family:sans-serif;\"><defs><marker id=\"arr4\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2563eb\"/></marker></defs><ellipse cx=\"55\" cy=\"86\" rx=\"30\" ry=\"54\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.5\"/><ellipse cx=\"160\" cy=\"86\" rx=\"30\" ry=\"54\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.5\"/><ellipse cx=\"265\" cy=\"86\" rx=\"30\" ry=\"54\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"50\" y=\"22\" font-size=\"12\" font-weight=\"bold\" fill=\"#1e293b\">X</text><text x=\"155\" y=\"22\" font-size=\"12\" font-weight=\"bold\" fill=\"#1e293b\">Y</text><text x=\"260\" y=\"22\" font-size=\"12\" font-weight=\"bold\" fill=\"#1e293b\">Z</text><text x=\"104\" y=\"34\" font-size=\"12\" font-style=\"italic\" fill=\"#2563eb\">f</text><text x=\"209\" y=\"34\" font-size=\"12\" font-style=\"italic\" fill=\"#2563eb\">g</text><path d=\"M 85 44 Q 107 32 130 44\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.3\" marker-end=\"url(#arr4)\"/><path d=\"M 190 44 Q 212 32 235 44\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.3\" marker-end=\"url(#arr4)\"/><text x=\"45\" y=\"60\" font-size=\"12\" fill=\"#0f172a\">1</text><text x=\"45\" y=\"90\" font-size=\"12\" fill=\"#0f172a\">2</text><text x=\"45\" y=\"120\" font-size=\"12\" fill=\"#0f172a\">3</text><text x=\"155\" y=\"60\" font-size=\"12\" fill=\"#0f172a\">4</text><text x=\"155\" y=\"90\" font-size=\"12\" fill=\"#0f172a\">5</text><text x=\"155\" y=\"120\" font-size=\"12\" fill=\"#0f172a\">6</text><text x=\"263\" y=\"60\" font-size=\"12\" fill=\"#0f172a\">7</text><text x=\"263\" y=\"90\" font-size=\"12\" fill=\"#0f172a\">8</text><text x=\"263\" y=\"120\" font-size=\"12\" fill=\"#0f172a\">9</text><line x1=\"60\" y1=\"56\" x2=\"148\" y2=\"86\" stroke=\"#2563eb\" stroke-width=\"1.4\" marker-end=\"url(#arr4)\"/><line x1=\"60\" y1=\"86\" x2=\"148\" y2=\"116\" stroke=\"#2563eb\" stroke-width=\"1.4\" marker-end=\"url(#arr4)\"/><line x1=\"60\" y1=\"116\" x2=\"148\" y2=\"56\" stroke=\"#2563eb\" stroke-width=\"1.4\" marker-end=\"url(#arr4)\"/><line x1=\"168\" y1=\"56\" x2=\"256\" y2=\"116\" stroke=\"#2563eb\" stroke-width=\"1.4\" marker-end=\"url(#arr4)\"/><line x1=\"168\" y1=\"86\" x2=\"256\" y2=\"56\" stroke=\"#2563eb\" stroke-width=\"1.4\" marker-end=\"url(#arr4)\"/><line x1=\"168\" y1=\"116\" x2=\"256\" y2=\"86\" stroke=\"#2563eb\" stroke-width=\"1.4\" marker-end=\"url(#arr4)\"/></svg>",
    "choices": [
      "$6$",
      "$8$",
      "$7$",
      "$5$",
      "$4$"
    ],
    "answer": "②",
    "solution": "대응도의 화살표를 읽으면 $f(1)=5$, $f(2)=6$, $f(3)=4$이고 $g(4)=9$, $g(5)=7$, $g(6)=8$이다.\n따라서 $(g\\circ f)(3)=g(f(3))=g(4)=9$이고, $f(1)=5$이므로 $f^{-1}(5)=1$이다.\n그러므로 $(g\\circ f)(3)-f^{-1}(5)=9-1=8$이다.",
    "questionPlan": {
      "reason": "두 일대일대응 화살표 대응도 SVG에서 합성함수 값과 역함숫값을 함께 읽게 한다.",
      "mode": "BUILT"
    },
    "solutionPlan": {
      "reason": "화살표 대응 나열 후 $(g\\circ f)(3)=9$, $f^{-1}(5)=1$을 대입해 차를 구한다.",
      "mode": "BUILT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "화살표 대응도에서 정방향 합성과 역함숫값을 동시에 읽어 계산하는 문항이다.",
    "primaryMethod": "대응도에서 $f(3), g(4)$와 $f^{-1}(5)$를 각각 읽어 차를 계산한다.",
    "decisiveStep": "$f(1)=5$를 역방향으로 읽어 $f^{-1}(5)=1$을 정확히 구하는 단계이다.",
    "crossConceptKeys": [
      "CC_FUNCTION_COMPOSITION_INVERSE"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-253",
    "problemTypeKey": "PT_COMPOSITION_EVALUATION",
    "templateKey": "TPL_COMPOSITION_VALUE_DIRECT"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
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
    "category": "전칭·존재 명제의 부정",
    "tags": [
      "공통수학2",
      "명제",
      "부정",
      "모든과어떤"
    ],
    "content": "명제 ‘모든 실수 $x$에 대하여 $x\\le -2$ 또는 $x>3$이다.’의 부정은? [3.5점]",
    "choices": [
      "모든 실수 $x$에 대하여 $-2<x\\le 3$이다.",
      "어떤 실수 $x$에 대하여 $x>-2$ 또는 $x\\le 3$이다.",
      "모든 실수 $x$에 대하여 $x>-2$이고 $x\\le 3$이다.",
      "어떤 실수 $x$에 대하여 $-2<x\\le 3$이다.",
      "어떤 실수 $x$에 대하여 $x\\le -2$이고 $x>3$이다."
    ],
    "answer": "④",
    "solution": "‘모든’의 부정은 ‘어떤’이고, ‘$x\\le -2$ 또는 $x>3$’의 부정은 드모르간의 법칙에 의해 ‘$x>-2$이고 $x\\le 3$’, 즉 ‘$-2<x\\le 3$’이다.\n따라서 주어진 명제의 부정은 ‘어떤 실수 $x$에 대하여 $-2<x\\le 3$이다.’이다.",
    "questionPlan": {
      "reason": "‘모든’과 ‘또는’이 결합된 명제의 부정을 정확히 구하는 개념 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "한정어 부정과 드모르간 법칙 적용만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "전칭 기호 ‘모든’과 논리합 ‘또는’의 부정을 동시에 처리하는 문항이다.",
    "primaryMethod": "‘모든’을 ‘어떤’으로 바꾸고 두 부등식의 ‘또는’을 ‘이고’로 부정해 교집합 구간을 쓴다.",
    "decisiveStep": "$x\\le -2$의 부정이 $x>-2$, $x>3$의 부정이 $x\\le 3$이며 ‘또는’이 ‘이고’로 바뀜을 적용하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-246",
    "problemTypeKey": "PT_PROPOSITION_TRANSFORM",
    "templateKey": "TPL_CONVERSE_CONTRAPOSITIVE_CONSTRUCTION"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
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
    "category": "필요조건과 진리집합",
    "tags": [
      "공통수학2",
      "명제",
      "필요조건",
      "진리집합"
    ],
    "content": "전체집합 $U$에 대하여 두 조건 $p, q$의 진리집합을 각각 $P, Q$라 하자. $p$가 $\\sim q$이기 위한 필요조건일 때, 다음 중 항상 옳은 것은? [3.5점]",
    "choices": [
      "$P\\cap Q=\\varnothing$",
      "$P\\subseteq Q$",
      "$P\\cup Q=U$",
      "$Q\\subseteq P$",
      "$P-Q=\\varnothing$"
    ],
    "answer": "③",
    "solution": "$p$가 $\\sim q$이기 위한 필요조건이므로 $\\sim q\\to p$가 참이다.\n따라서 진리집합 사이에 $Q^c\\subseteq P$가 성립한다.\n양변에 $Q$를 합집합으로 취하면 $U=Q^c\\cup Q\\subseteq P\\cup Q\\subseteq U$이므로 항상 $P\\cup Q=U$이다.",
    "questionPlan": {
      "reason": "부정 조건과의 필요조건 관계를 진리집합 연산으로 번역하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$Q^c\\subseteq P$로부터 $P\\cup Q=U$를 도출하면 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "필요조건 $\\sim q\\to p$를 $Q^c\\subseteq P$로 번역하고 동치인 집합 항등식 $P\\cup Q=U$를 고르는 문항이다.",
    "primaryMethod": "$p$가 $\\sim q$이기 위한 필요조건을 $Q^c\\subseteq P$로 쓰고 동치인 합집합 식을 찾는다.",
    "decisiveStep": "$Q^c\\subseteq P$가 $P\\cup Q=U$와 동치임을 파악하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-247",
    "problemTypeKey": "PT_NEC_SUFF_RELATION",
    "templateKey": "TPL_NEC_SUFF_DIRECT_JUDGMENT"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 3.6,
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
    "category": "무리함수의 정의역과 치역",
    "tags": [
      "공통수학2",
      "무리함수",
      "정의역",
      "치역"
    ],
    "content": "무리함수 $y=-\\sqrt{6-2x}+4$의 정의역이 $\\{x\\mid x\\le a\\}$, 치역이 $\\{y\\mid y\\le b\\}$일 때, $ab$의 값은? (단, $a, b$는 상수이다.) [3.6점]",
    "choices": [
      "$6$",
      "$8$",
      "$10$",
      "$-12$",
      "$12$"
    ],
    "answer": "⑤",
    "solution": "근호 안이 $0$ 이상이어야 하므로 $6-2x\\ge 0 \\implies x\\le 3$이다. 따라서 정의역은 $\\{x\\mid x\\le 3\\}$이므로 $a=3$이다.\n또한 $\\sqrt{6-2x}\\ge 0$이므로 $-\\sqrt{6-2x}\\le 0$, 즉 $y=-\\sqrt{6-2x}+4\\le 4$이다. 따라서 치역은 $\\{y\\mid y\\le 4\\}$이므로 $b=4$이다.\n그러므로 $ab=3\\cdot 4=12$이다.",
    "questionPlan": {
      "reason": "음의 부호가 두 번 들어간 무리함수의 정의역과 치역을 정확히 구하는 기본 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "근호 안 비음수 조건과 치역 상한 판정으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x$ 계수와 근호 앞 부호가 모두 음수인 무리함수의 정의역과 치역 경계를 구해 곱하는 문항이다.",
    "primaryMethod": "$6-2x\\ge 0$으로 정의역 상한을 구하고 $-\\sqrt{6-2x}\\le 0$으로 치역 상한을 구한다.",
    "decisiveStep": "부등호 방향($x\\le 3$, $y\\le 4$)을 모두 정확히 확인해 $a=3, b=4$를 얻는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-268",
    "problemTypeKey": "PT_DOMAIN_RANGE_SURJECTIVITY",
    "templateKey": "TPL_FUNCTION_DOMAIN_RANGE_DIRECT"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 3.6,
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
    "category": "이차함수의 일대일대응 조건",
    "tags": [
      "공통수학2",
      "함수",
      "일대일대응",
      "이차함수"
    ],
    "content": "집합 $A=\\{x\\mid x\\ge k\\}$ ($k\\ge 3$)에 대하여 $A$에서 $A$로의 함수 $f(x)=x^2-6x+10$이 일대일대응이 되도록 하는 상수 $k$의 값은? [3.6점]",
    "choices": [
      "$5$",
      "$3$",
      "$4$",
      "$6$",
      "$7$"
    ],
    "answer": "①",
    "solution": "$f(x)=(x-3)^2+1$이므로 $x\\ge 3$에서 증가함수이다.\n$k\\ge 3$이므로 집합 $A=\\{x\\mid x\\ge k\\}$에서 $f$의 치역은 $\\{y\\mid y\\ge f(k)\\}$이다.\n$f$가 $A$에서 $A$로의 일대일대응이 되려면 치역이 공역 $A$와 같아야 하므로 $f(k)=k$이어야 한다.\n$k^2-6k+10=k \\implies k^2-7k+10=0 \\implies (k-2)(k-5)=0$\n$k\\ge 3$이므로 $k=5$이다.",
    "questionPlan": {
      "reason": "이차함수의 증가 구간에서 자기 자신으로의 일대일대응 조건 $f(k)=k$를 푸는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "치역과 공역 일치 방정식 풀이로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "축 $x=3$ 오른쪽에서 증가하는 이차함수가 $A\\to A$ 일대일대응이 되도록 $f(k)=k$를 풀고 $k\\ge 3$을 선택하는 문항이다.",
    "primaryMethod": "$x\\ge 3$에서 증가함수이므로 치역 최솟값 $f(k)$가 $k$와 같다는 방정식을 세운다.",
    "decisiveStep": "$(k-2)(k-5)=0$에서 조건 $k\\ge 3$을 만족하는 $k=5$만 선택하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_DOMAIN_RESTRICTION"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-257",
    "problemTypeKey": "PT_ONE_TO_ONE_BIJECTION",
    "templateKey": "TPL_BIJECTION_JUDGMENT_CONDITION"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 3.9,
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
    "category": "구간별 함수의 역함수 존재 조건",
    "tags": [
      "공통수학2",
      "함수",
      "역함수",
      "일대일대응"
    ],
    "content": "두 정수 $a, b$ ($a>0$)에 대하여 함수<br>$f(x)=\\begin{cases}x+3&(x<1)\\\\ax^2+bx+6&(x\\ge 1)\\end{cases}$<br>이 실수 전체의 집합에서 정의된 역함수를 갖도록 할 때, $a-b$의 최솟값은? [3.9점]",
    "choices": [
      "$4$",
      "$6$",
      "$8$",
      "$10$",
      "$12$"
    ],
    "answer": "②",
    "solution": "역함수가 존재하려면 $f$가 실수 전체의 집합에서 일대일대응이어야 한다.\n$x<1$에서 $f(x)=x+3$이 증가하므로 $x\\ge 1$에서도 연속적으로 증가해야 한다.\n(i) $x=1$에서 함숫값이 연결되어야 하므로 $1+3=a+b+6 \\implies b=-a-2$이다.\n(ii) $a>0$인 이차함수 $y=ax^2+bx+6$이 $x\\ge 1$에서 증가하려면 축의 방정식 $x=-\\dfrac{b}{2a}$가 $1$ 이하이어야 하므로\n$-\\dfrac{b}{2a}=\\dfrac{a+2}{2a}\\le 1 \\implies a+2\\le 2a \\implies a\\ge 2$이다.\n따라서 $a-b=a-(-a-2)=2a+2\\ge 2\\cdot 2+2=6$이므로 $a-b$의 최솟값은 $6$이다.",
    "questionPlan": {
      "reason": "구간별 일차·이차함수의 역함수 존재 조건으로 두 정수 계수 차의 최솟값을 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "연결 조건, 축 부등식, 일차식 최솟값 계산으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "경계 $x=1$ 연결과 이차함수 축 조건 $a\\ge 2$를 결합해 $a-b=2a+2$의 최솟값을 구하는 문항이다.",
    "primaryMethod": "$x=1$ 연결식으로 $b=-a-2$를 구하고 축 $-\\frac{b}{2a}\\le 1$에서 $a\\ge 2$를 도출한다.",
    "decisiveStep": "$a-b$를 $2a+2$로 정리해 $a=2$일 때 최솟값 $6$을 얻는 단계이다.",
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
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 3.9,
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
    "category": "그래프와 역함수의 합성",
    "tags": [
      "공통수학2",
      "함수",
      "그래프",
      "역함수"
    ],
    "content": "함수 $y=f(x)$의 그래프와 직선 $y=x$가 다음 그림과 같을 때, $(f\\circ f)^{-1}(b)$의 값은? [3.9점]<br><svg viewBox=\"0 0 240 220\" width=\"230\" height=\"210\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:8px auto;font-family:sans-serif;\"><line x1=\"20\" y1=\"190\" x2=\"225\" y2=\"190\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"30\" y1=\"15\" x2=\"30\" y2=\"205\" stroke=\"#64748b\" stroke-width=\"1.2\"/><text x=\"218\" y=\"184\" font-size=\"11\" fill=\"#475569\">x</text><text x=\"35\" y=\"24\" font-size=\"11\" fill=\"#475569\">y</text><text x=\"18\" y=\"202\" font-size=\"10\" fill=\"#475569\">O</text><line x1=\"30\" y1=\"190\" x2=\"210\" y2=\"10\" stroke=\"#94a3b8\" stroke-width=\"1.3\" stroke-dasharray=\"4,3\"/><text x=\"195\" y=\"18\" font-size=\"10\" fill=\"#64748b\">y=x</text><path d=\"M 45 180 Q 115 148 185 65\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"186\" y=\"60\" font-size=\"11\" fill=\"#2563eb\">y=f(x)</text><line x1=\"65\" y1=\"190\" x2=\"65\" y2=\"155\" stroke=\"#cbd5e1\" stroke-width=\"0.9\" stroke-dasharray=\"3,2\"/><line x1=\"95\" y1=\"190\" x2=\"95\" y2=\"125\" stroke=\"#cbd5e1\" stroke-width=\"0.9\" stroke-dasharray=\"3,2\"/><line x1=\"125\" y1=\"190\" x2=\"125\" y2=\"95\" stroke=\"#cbd5e1\" stroke-width=\"0.9\" stroke-dasharray=\"3,2\"/><line x1=\"155\" y1=\"190\" x2=\"155\" y2=\"65\" stroke=\"#cbd5e1\" stroke-width=\"0.9\" stroke-dasharray=\"3,2\"/><line x1=\"185\" y1=\"190\" x2=\"185\" y2=\"65\" stroke=\"#cbd5e1\" stroke-width=\"0.9\" stroke-dasharray=\"3,2\"/><line x1=\"30\" y1=\"155\" x2=\"95\" y2=\"155\" stroke=\"#cbd5e1\" stroke-width=\"0.9\" stroke-dasharray=\"3,2\"/><line x1=\"30\" y1=\"125\" x2=\"125\" y2=\"125\" stroke=\"#cbd5e1\" stroke-width=\"0.9\" stroke-dasharray=\"3,2\"/><line x1=\"30\" y1=\"95\" x2=\"155\" y2=\"95\" stroke=\"#cbd5e1\" stroke-width=\"0.9\" stroke-dasharray=\"3,2\"/><line x1=\"30\" y1=\"65\" x2=\"185\" y2=\"65\" stroke=\"#cbd5e1\" stroke-width=\"0.9\" stroke-dasharray=\"3,2\"/><circle cx=\"95\" cy=\"155\" r=\"2.6\" fill=\"#2563eb\"/><circle cx=\"125\" cy=\"125\" r=\"2.6\" fill=\"#2563eb\"/><circle cx=\"155\" cy=\"95\" r=\"2.6\" fill=\"#2563eb\"/><circle cx=\"185\" cy=\"65\" r=\"2.6\" fill=\"#2563eb\"/><text x=\"62\" y=\"202\" font-size=\"10\" fill=\"#0f172a\">a</text><text x=\"92\" y=\"202\" font-size=\"10\" fill=\"#0f172a\">b</text><text x=\"122\" y=\"202\" font-size=\"10\" fill=\"#0f172a\">c</text><text x=\"152\" y=\"202\" font-size=\"10\" fill=\"#0f172a\">d</text><text x=\"182\" y=\"202\" font-size=\"10\" fill=\"#0f172a\">e</text><text x=\"19\" y=\"158\" font-size=\"10\" fill=\"#0f172a\">a</text><text x=\"19\" y=\"128\" font-size=\"10\" fill=\"#0f172a\">b</text><text x=\"19\" y=\"98\" font-size=\"10\" fill=\"#0f172a\">c</text><text x=\"19\" y=\"68\" font-size=\"10\" fill=\"#0f172a\">d</text></svg>",
    "choices": [
      "$a$",
      "$b$",
      "$c$",
      "$d$",
      "$e$"
    ],
    "answer": "④",
    "solution": "직선 $y=x$를 이용하여 $y$축의 눈금에 대응하는 $x$좌표를 읽으면\n$f(b)=a$, $f(c)=b$, $f(d)=c$, $f(e)=d$이다.\n따라서 $f^{-1}(b)=c$이고, $f^{-1}(c)=d$이다.\n그러므로 $(f\\circ f)^{-1}(b)=(f^{-1}\\circ f^{-1})(b)=f^{-1}(f^{-1}(b))=f^{-1}(c)=d$이다.",
    "questionPlan": {
      "reason": "직선 $y=x$와 곡선 $y=f(x)$의 SVG 그래프에서 역함수의 거듭 합성을 읽게 한다.",
      "mode": "BUILT"
    },
    "solutionPlan": {
      "reason": "그래프 점좌표 대응 나열 후 $(f\\circ f)^{-1}(b)=f^{-1}(f^{-1}(b))=d$로 완결한다.",
      "mode": "BUILT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선 $y=x$로 눈금을 옮겨 $f(c)=b, f(d)=c$를 읽고 $(f\\circ f)^{-1}(b)$를 역추적하는 문항이다.",
    "primaryMethod": "$(f\\circ f)^{-1}(b)=f^{-1}(f^{-1}(b))$로 고치고 그래프에서 함숫값이 $b, c$가 되는 $x$좌표를 역추적한다.",
    "decisiveStep": "$f(c)=b$에서 $f^{-1}(b)=c$, $f(d)=c$에서 $f^{-1}(c)=d$를 차례로 읽는 단계이다.",
    "crossConceptKeys": [
      "CC_FUNCTION_COMPOSITION_INVERSE"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-255",
    "problemTypeKey": "PT_INVERSE_VALUE",
    "templateKey": "TPL_INVERSE_FUNCTION_FORM"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 3.9,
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
    "category": "진리집합과 삼단논법",
    "tags": [
      "공통수학2",
      "명제",
      "진리집합",
      "삼단논법"
    ],
    "content": "전체집합 $U$에 대하여 세 조건 $p, q, r$의 진리집합을 각각 $P, Q, R$이라 하자. $(P^c\\cap Q)\\cup (P\\cap R^c)=\\varnothing$일 때, 다음 &lt;보기&gt;에서 항상 참인 명제만을 있는 대로 고른 것은? [3.9점]<br>&lt;보기&gt;<br>ㄱ. $q\\to r$<br>ㄴ. $\\sim r\\to\\sim q$<br>ㄷ. $r\\to p$<br>ㄹ. $p\\to q$",
    "choices": [
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄹ",
      "ㄱ, ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄹ"
    ],
    "answer": "①",
    "solution": "$(P^c\\cap Q)\\cup (P\\cap R^c)=\\varnothing$이므로 $Q-P=\\varnothing$이고 $P-R=\\varnothing$이다.\n즉 $Q\\subseteq P$이고 $P\\subseteq R$이므로 $Q\\subseteq P\\subseteq R$이 성립한다.\n따라서 명제 $q\\to p$와 $p\\to r$가 참이고, 삼단논법에 의해 ㄱ. $q\\to r$는 항상 참이다.\n또한 ㄴ. $\\sim r\\to\\sim q$는 $q\\to r$의 대우이므로 항상 참이다.\n반면 ㄷ, ㄹ은 포함관계가 반대이므로 항상 참이라고 할 수 없다.\n따라서 항상 참인 것은 ㄱ, ㄴ이다.",
    "questionPlan": {
      "reason": "합집합이 공집합인 두 차집합 조건에서 $Q\\subseteq P\\subseteq R$을 이끌어 참인 명제를 고르는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "포함관계 연쇄와 대우 확인으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "교집합 여집합 식을 차집합으로 해석해 $Q\\subseteq P\\subseteq R$을 세우고 대우까지 판별하는 문항이다.",
    "primaryMethod": "두 집합의 합집합이 $\\varnothing$이면 각각이 $\\varnothing$임을 이용해 $Q\\subseteq P\\subseteq R$을 구한다.",
    "decisiveStep": "$Q\\subseteq R$로부터 $q\\to r$과 그 대우 $\\sim r\\to\\sim q$가 모두 참임을 확인하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-247",
    "problemTypeKey": "PT_NEC_SUFF_RELATION",
    "templateKey": "TPL_NEC_SUFF_DIRECT_JUDGMENT"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.2,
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
    "category": "일차함수의 역함수",
    "tags": [
      "공통수학2",
      "일차함수",
      "역함수",
      "치환"
    ],
    "content": "일차함수 $f(x)$가 모든 실수 $x$에 대하여 $f(3x-2)=6x+1$을 만족시킬 때, $(f\\circ f)^{-1}(17)$의 값은? [4.2점]",
    "choices": [
      "$-\\dfrac{1}{2}$",
      "$0$",
      "$\\dfrac{1}{2}$",
      "$1$",
      "$\\dfrac{3}{2}$"
    ],
    "answer": "③",
    "solution": "$3x-2=t$로 치환하면 $x=\\dfrac{t+2}{3}$이므로\n$f(t)=6\\cdot\\dfrac{t+2}{3}+1=2t+5$, 즉 $f(x)=2x+5$이다.\n$f^{-1}(17)=a$라 하면 $f(a)=17$에서 $2a+5=17 \\implies a=6$이다.\n따라서 $(f\\circ f)^{-1}(17)=f^{-1}(f^{-1}(17))=f^{-1}(6)$이다.\n$f^{-1}(6)=b$라 하면 $2b+5=6 \\implies b=\\dfrac{1}{2}$이다.",
    "questionPlan": {
      "reason": "합성 꼴 식에서 치환으로 $f(x)$를 복원한 뒤 거듭 역함숫값을 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "치환과 두 번의 일차방정식 풀이로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$3x-2=t$ 치환으로 $f(x)$를 구하고 $(f\\circ f)^{-1}(17)$을 두 단계로 역산하는 문항이다.",
    "primaryMethod": "$3x-2=t$로 치환해 $f(x)=2x+5$를 구한 뒤 $f^{-1}(17)$과 $f^{-1}(6)$을 차례로 계산한다.",
    "decisiveStep": "$(f\\circ f)^{-1}(17)=f^{-1}(f^{-1}(17))$을 두 번 방정식으로 풀어 $\\frac{1}{2}$을 구하는 단계이다.",
    "crossConceptKeys": [
      "CC_FUNCTION_COMPOSITION_INVERSE"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-255",
    "problemTypeKey": "PT_INVERSE_VALUE",
    "templateKey": "TPL_INVERSE_FUNCTION_FORM"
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
    "standardUnitKey": "H22-C2-08",
    "subUnitKey": "H22-C2-08-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-08-FUNCTION_BASIC",
    "category": "유리함수 그래프의 계수 추론",
    "tags": [
      "공통수학2",
      "유리함수",
      "점근선",
      "그래프"
    ],
    "content": "유리함수 $y=\\dfrac{ax+b}{cx+1}$의 그래프가 다음 그림과 같을 때, 세 상수 $a, b, c$에 대하여 $a+b+c$의 값은? [4.2점]<br><svg viewBox=\"0 0 250 210\" width=\"240\" height=\"202\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:8px auto;font-family:sans-serif;\"><line x1=\"15\" y1=\"85\" x2=\"235\" y2=\"85\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"110\" y1=\"10\" x2=\"110\" y2=\"195\" stroke=\"#64748b\" stroke-width=\"1.2\"/><text x=\"228\" y=\"79\" font-size=\"11\" fill=\"#475569\">x</text><text x=\"115\" y=\"20\" font-size=\"11\" fill=\"#475569\">y</text><text x=\"98\" y=\"98\" font-size=\"10\" fill=\"#475569\">O</text><line x1=\"124\" y1=\"15\" x2=\"124\" y2=\"190\" stroke=\"#dc2626\" stroke-width=\"1.2\" stroke-dasharray=\"4,3\"/><line x1=\"20\" y1=\"145\" x2=\"230\" y2=\"145\" stroke=\"#dc2626\" stroke-width=\"1.2\" stroke-dasharray=\"4,3\"/><text x=\"127\" y=\"99\" font-size=\"9.5\" fill=\"#dc2626\">1/2</text><text x=\"92\" y=\"149\" font-size=\"10\" fill=\"#dc2626\">-3</text><text x=\"98\" y=\"48\" font-size=\"10\" fill=\"#2563eb\">2</text><circle cx=\"110\" cy=\"45\" r=\"3\" fill=\"#2563eb\"/><path d=\"M 22 135 Q 92 122 110 45 Q 116 25 119 15\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\"/><path d=\"M 131 190 Q 142 155 228 150\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\"/></svg>",
    "choices": [
      "$4$",
      "$6$",
      "$8$",
      "$10$",
      "$12$"
    ],
    "answer": "②",
    "solution": "그림에서 수직 점근선은 $x=\\dfrac{1}{2}$이므로 분모 $cx+1=0$에 $x=\\dfrac{1}{2}$을 대입하면 $\\dfrac{1}{2}c+1=0 \\implies c=-2$이다.\n수평 점근선은 $y=-3$이므로 $\\dfrac{a}{c}=-3$에서 $a=-3c=6$이다.\n그래프가 점 $(0, 2)$를 지나므로 $2=\\dfrac{b}{1} \\implies b=2$이다.\n(이때 $y=\\dfrac{6x+2}{-2x+1}$의 분자와 분모는 일차식이 비례하지 않아 상수함수가 아니다.)\n따라서 $a+b+c=6+2+(-2)=6$이다.",
    "questionPlan": {
      "reason": "분모 상수항이 $1$로 고정된 유리함수 그래프 SVG에서 점근선과 $y$절편으로 $a, b, c$를 복원하게 한다.",
      "mode": "BUILT"
    },
    "solutionPlan": {
      "reason": "수직·수평 점근선과 $(0, 2)$ 대입으로 $c=-2, a=6, b=2$를 확정한다.",
      "mode": "BUILT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분모 상수항이 $1$인 유리함수에서 점근선 $x=\\frac{1}{2}, y=-3$과 $y$절편 $(0, 2)$로 계수를 구하는 문항이다.",
    "primaryMethod": "수직 점근선 $x=\\frac{1}{2}$로 $c$를 구하고, 계수비 $\\frac{a}{c}=-3$으로 $a$를, $(0, 2)$ 대입으로 $b$를 구한다.",
    "decisiveStep": "분모가 $cx+1$ 꼴이므로 $\\frac{1}{2}c+1=0$에서 $c=-2$를 먼저 확정하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-263",
    "problemTypeKey": "PT_FUNCTION_RECOVERY",
    "templateKey": "TPL_FUNCTION_FORM_FROM_ASYMPTOTE_POINT"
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
    "standardUnitKey": "H22-C2-08",
    "subUnitKey": "H22-C2-08-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-08-FUNCTION_BASIC",
    "category": "유리함수 그래프가 지나는 사분면",
    "tags": [
      "공통수학2",
      "유리함수",
      "사분면",
      "정수해"
    ],
    "content": "유리함수 $y=\\dfrac{12}{x-2}+a$의 그래프가 모든 사분면을 지나도록 하는 모든 정수 $a$의 값의 합은? [4.2점]",
    "choices": [
      "$10$",
      "$12$",
      "$13$",
      "$14$",
      "$15$"
    ],
    "answer": "⑤",
    "solution": "점근선은 $x=2$, $y=a$이고 비례상수가 $12>0$이므로 그래프는 점근선의 교점 $(2, a)$의 오른쪽 위와 왼쪽 아래에 그려진다.\n(i) $x>2$인 부분은 항상 $y>a$이므로, $a>0$이면 제1사분면을 지나고 제4사분면은 $0<x<2$인 부분에서 지나게 된다. 반면 $a\\le 0$이면 $x<2$인 부분이 모두 $y<a\\le 0$이 되어 제2사분면을 지날 수 없다.\n(ii) $a>0$일 때, $x<2$인 부분이 제3사분면과 제4사분면을 지나려면 $x=0$일 때의 함숫값($y$절편)이 음수이어야 한다.\n$-\\dfrac{12}{2}+a<0 \\implies a<6$\n따라서 $0<a<6$이므로 정수 $a$는 $1, 2, 3, 4, 5$이고, 그 합은 $1+2+3+4+5=15$이다.",
    "questionPlan": {
      "reason": "유리함수가 제1~4사분면을 모두 지날 조건을 점근선 부호와 $y$절편 부호로 구해 정수 합을 묻는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$a>0$과 $y$절편 음수 조건 $a<6$ 연립으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점근선 $y=a>0$ 조건과 $y$절편 음수 조건을 함께 판정해 모든 사분면을 지나는 정수 $a$의 합을 구하는 문항이다.",
    "primaryMethod": "점근선 $y=a$의 부호가 양수여야 제2사분면을 지남을 확인하고 $y$절편이 음수가 되도록 $a<6$을 연립한다.",
    "decisiveStep": "$a>0$이면서 동시에 $f(0)=-6+a<0$이어야 제2·3·4사분면을 모두 지남을 판별하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_Y_INTERCEPT_SIGN"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-262",
    "problemTypeKey": "PT_FUNCTION_GRAPH_QUADRANT",
    "templateKey": "TPL_FUNCTION_QUADRANT_DIRECT"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.5,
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
    "category": "역함수와의 교점 개수",
    "tags": [
      "공통수학2",
      "이차함수",
      "역함수",
      "판별식"
    ],
    "content": "함수 $f(x)=\\dfrac{1}{6}x^2-2x+a$ ($x\\ge 6$)의 그래프와 그 역함수 $y=f^{-1}(x)$의 그래프가 서로 다른 두 점에서 만나도록 하는 모든 자연수 $a$의 값의 합은? [4.5점]",
    "choices": [
      "$12$",
      "$13$",
      "$24$",
      "$25$",
      "$26$"
    ],
    "answer": "④",
    "solution": "$f(x)=\\dfrac{1}{6}(x-6)^2+a-6$이므로 $x\\ge 6$에서 증가함수이다.\n따라서 $y=f(x)$와 $y=f^{-1}(x)$의 교점은 $y=f(x)$와 직선 $y=x$의 교점과 같다.\n$\n\\dfrac{1}{6}x^2-2x+a=x \\implies x^2-18x+6a=0\n$\n$g(x)=x^2-18x+6a$라 하면 대칭축 $x=9$가 $6$ 이상이므로, 방정식 $g(x)=0$이 $x\\ge 6$에서 서로 다른 두 실근을 가질 조건은 다음과 같다.\n(i) $\\dfrac{D}{4}=9^2-6a>0 \\implies a<\\dfrac{27}{2}=13.5$\n(ii) $g(6)=36-108+6a\\ge 0 \\implies 6a\\ge 72 \\implies a\\ge 12$\n따라서 $12\\le a<13.5$이므로 자연수 $a$는 $12, 13$이고, 그 합은 $12+13=25$이다.",
    "questionPlan": {
      "reason": "증가하는 이차함수와 역함수의 두 교점 조건을 근의 분리(판별식+경계 함숫값)로 푸는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "근의 분리 부등식 연립과 자연수 합산으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$y=x$와의 교점 이차방정식이 $x\\ge 6$에서 두 실근을 갖도록 판별식과 경계 함숫값 $g(6)\\ge 0$을 연립하는 문항이다.",
    "primaryMethod": "증가함수의 역함수 교점을 $y=x$와의 교점으로 바꾸고 축이 $9\\ge 6$임을 확인한 뒤 $D>0, g(6)\\ge 0$을 연립한다.",
    "decisiveStep": "경계 $x=6$에서의 함숫값 조건 $g(6)\\ge 0$을 빠뜨리지 않아 $12\\le a<13.5$를 얻는 단계이다.",
    "crossConceptKeys": [
      "CC_QUADRATIC_ROOT_LOCATION"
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
    "points": 4.5,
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
    "category": "귀류법을 이용한 증명",
    "tags": [
      "공통수학2",
      "명제",
      "귀류법",
      "정수"
    ],
    "content": "다음은 명제 ‘$a, b$가 모두 홀수인 자연수일 때, $m=15a+b$, $n=7a+b$ 중 적어도 하나는 제곱수가 아니다.’가 참임을 증명하는 과정이다.<br>&lt;보기&gt;<br>$m, n$이 모두 제곱수라고 가정하자.<br>$a, b$가 모두 홀수이므로 $m, n$은 모두 짝수이다. 따라서 어떤 자연수 $p, q$에 대하여 $m=4p^2$, $n=4q^2$로 둘 수 있다.<br>$m-n=(15a+b)-(7a+b)=\\boxed{(가)}$<br>한편 $m-n=4(p^2-q^2)=4(p+q)(p-q)$이므로 $(p+q)(p-q)=\\boxed{(나)}$이다.<br>두 정수 $p+q, p-q$는 모두 홀수이거나 모두 짝수이므로 그 곱은 홀수이거나 $\\boxed{(다)}$의 배수이다.<br>그런데 $a$가 홀수이므로 (나)는 $4$로 나눈 나머지가 $2$인 수가 되어 모순이다.<br><br>위의 과정에서 (가), (나)에 알맞은 식을 각각 $f(a), g(a)$, (다)에 알맞은 수를 $k$라 할 때, $f(k)+2g(k)$의 값은? [4.5점]",
    "choices": [
      "$48$",
      "$40$",
      "$32$",
      "$56$",
      "$64$"
    ],
    "answer": "①",
    "solution": "$m-n=(15a+b)-(7a+b)=8a$이므로 $f(a)=8a$이다.\n$4(p+q)(p-q)=8a$에서 $(p+q)(p-q)=2a$이므로 $g(a)=2a$이다.\n두 정수 $p+q, p-q$가 모두 짝수이면 그 곱은 $4$의 배수이므로 $k=4$이다.\n따라서 $f(4)+2g(4)=8\\cdot 4+2\\cdot(2\\cdot 4)=32+16=48$이다.",
    "questionPlan": {
      "reason": "짝수 제곱수의 차와 기우성 모순을 이용한 귀류법 빈칸을 추론하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "식 정리와 기우성 판별만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "귀류법 증명 흐름에서 $m-n$의 식과 $4$의 배수 모순을 정확히 채워 계산하는 문항이다.",
    "primaryMethod": "$m-n$을 직접 빼서 (가)를 구하고 $4$로 나누어 (나)를 구한 뒤 짝수의 곱 성질로 (다)를 찾는다.",
    "decisiveStep": "두 짝수 $p+q, p-q$의 곱이 $4$의 배수임을 이용해 $k=4$를 확정하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-249",
    "problemTypeKey": "PT_CONTRADICTION_PROOF",
    "templateKey": null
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
    "variationType": "ADVANCED",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-09",
    "subUnitKey": "H22-C2-09-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-09-FUNCTION_BASIC",
    "category": "절댓값 무리함수와 직선의 위치 관계",
    "tags": [
      "공통수학2",
      "무리함수",
      "절댓값",
      "직선",
      "위치관계"
    ],
    "content": "함수 $y=\\left|\\sqrt{x+2}-2\\right|$의 그래프와 직선 $y=k(x+2)$가 서로 다른 세 점에서 만나도록 하는 실수 $k$의 값의 범위가 $p<k<q$일 때, $8(p+q)$의 값은? [4.5점]",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$4$",
      "$8$"
    ],
    "answer": "②",
    "solution": "직선 $y=k(x+2)$는 $k$의 값에 관계없이 항상 점 $(-2, 0)$을 지난다.\n함수 $y=\\left|\\sqrt{x+2}-2\\right|$의 그래프는\n$-2\\le x<2$에서 $y=2-\\sqrt{x+2}$(시작점 $(-2, 2)$에서 $(2, 0)$까지 감소)이고,\n$x\\ge 2$에서 $y=\\sqrt{x+2}-2$($(2, 0)$에서 시작해 증가)이다.\n(i) $k\\le 0$이면 직선은 $x\\ge -2$에서 $y\\le 0$이므로 교점이 최대 $1$개($(2, 0)$)뿐이다.\n(ii) $k>0$이면 직선은 $(-2, 0)$에서 출발해 오른쪽 위로 향하므로 $-2\\le x<2$ 구간과 반드시 $1$개의 점에서 만난다. 따라서 전체 교점이 $3$개가 되려면 $x\\ge 2$ 구간에서 곡선 $y=\\sqrt{x+2}-2$와 서로 다른 두 점에서 만나야 한다.\n$\\sqrt{x+2}-2=k(x+2)$에서 $t=\\sqrt{x+2}$ ($t\\ge 2$)로 치환하면\n$kt^2-t+2=0$\n이 이차방정식이 $t\\ge 2$에서 서로 다른 두 실근을 가지려면 판별식 $D=1-8k>0 \\implies k<\\dfrac{1}{8}$이어야 한다.\n(이때 $k>0$이면 두 근의 합 $\\dfrac{1}{k}>8$이고 $t=2$에서 $4k>0$이며 대칭축 $\\dfrac{1}{2k}>4>2$이므로 두 근 모두 $2$보다 크다.)\n따라서 $0<k<\\dfrac{1}{8}$이므로 $p=0, q=\\dfrac{1}{8}$이고 $8(p+q)=1$이다.",
    "questionPlan": {
      "reason": "절댓값 무리함수와 정점을 지나는 직선이 세 점에서 만날 조건을 치환 이차방정식으로 푸는 고난도 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "정점 $(-2,0)$ 파악, 구간 분리, $t=\\sqrt{x+2}$ 치환 판별식 풀이로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "감소 구간에서 $1$개 교점을 확보한 뒤 증가 구간에서 치환 $t=\\sqrt{x+2}\\ge 2$의 두 실근 조건을 푸는 고난도 문항이다.",
    "primaryMethod": "정점 $(-2, 0)$을 지나는 직선이 감소 구간과 만나는 $1$점을 제외한 나머지 $2$점을 $t=\\sqrt{x+2}$ 치환으로 구한다.",
    "decisiveStep": "$kt^2-t+2=0$이 $t\\ge 2$에서 두 실근을 가질 조건 $0<k<\\frac{1}{8}$을 확인하는 단계이다.",
    "crossConceptKeys": [
      "CC_SUBSTITUTION_QUADRATIC"
    ],
    "conditionKeys": [
      "COND_PIVOT_POINT_LINE"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-272",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 5.0,
    "questionType": "단답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-08",
    "subUnitKey": "H22-C2-08-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-08-FUNCTION_BASIC",
    "category": "유리함수와 원의 교점",
    "tags": [
      "공통수학2",
      "유리함수",
      "원",
      "대칭성"
    ],
    "content": "함수 $f(x)=\\dfrac{2}{x-2}+1$ ($x>2$)의 그래프와 원 $(x-2)^2+(y-1)^2=10$이 만나는 두 점을 $P, Q$라 할 때, $\\overline{PQ}^2$의 값을 구하시오. [부분 점수 없음, 5점]",
    "choices": [],
    "answer": "$12$",
    "solution": "$X=x-2$, $Y=y-1$로 두면 $X>0, Y>0$이고 두 식은\n$XY=2$, $X^2+Y^2=10$이다.\n두 그래프 모두 직선 $Y=X$에 대하여 대칭이므로 두 교점 $P, Q$의 치환된 좌표는 $(X_1, Y_1)$과 $(Y_1, X_1)$ 꼴이다.\n$(X_1-Y_1)^2=X_1^2+Y_1^2-2X_1Y_1=10-2\\cdot 2=6$\n따라서 두 점 사이의 거리의 제곱은\n$\\overline{PQ}^2=(X_1-Y_1)^2+(Y_1-X_1)^2=2(X_1-Y_1)^2=2\\cdot 6=12$이다.",
    "questionPlan": {
      "reason": "유리함수 점근선 중심과 원의 중심이 일치할 때 평행이동 치환과 대칭성으로 현의 길이를 구하는 단답형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "평행이동 치환 후 곱셈공식 변형만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점근선 교점 $(2, 1)$로의 평행이동 치환을 통해 $(X-Y)^2$으로 현의 길이 제곱을 바로 구하는 문항이다.",
    "primaryMethod": "$X=x-2, Y=y-1$로 평행이동하여 $XY=2$와 $X^2+Y^2=10$의 대칭 교점 거리를 곱셈공식으로 구한다.",
    "decisiveStep": "두 교점이 $Y=X$ 대칭이므로 $\\overline{PQ}^2=2(X_1-Y_1)^2$임을 바로 사용하는 단계이다.",
    "crossConceptKeys": [
      "CC_CONCENTRIC_SYMMETRY"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-265",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 5.0,
    "questionType": "단답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-08",
    "subUnitKey": "H22-C2-08-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-08-FUNCTION_BASIC",
    "category": "유리식의 최솟값과 산술·기하평균",
    "tags": [
      "공통수학2",
      "유리식",
      "산술기하평균",
      "최솟값"
    ],
    "content": "$x>2$일 때, $\\dfrac{x^2-4x+13}{x-2}$는 $x=a$에서 최솟값 $b$를 갖는다. $a+b$의 값을 구하시오. [부분 점수 없음, 5점]",
    "choices": [],
    "answer": "$11$",
    "solution": "$x>2$이므로 $x-2>0$이다. 분자를 $x-2$에 대하여 정리하면\n$\\dfrac{x^2-4x+13}{x-2}=\\dfrac{(x-2)^2+9}{x-2}=(x-2)+\\dfrac{9}{x-2}$\n산술평균과 기하평균의 관계에 의하여\n$(x-2)+\\dfrac{9}{x-2}\\ge 2\\sqrt{(x-2)\\cdot\\dfrac{9}{x-2}}=6$이다.\n등호는 $x-2=\\dfrac{9}{x-2}$, 즉 $(x-2)^2=9$일 때 성립하고 $x>2$이므로 $x=5$이다.\n따라서 $a=5, b=6$이므로 $a+b=11$이다.",
    "questionPlan": {
      "reason": "이차식을 일차식으로 나눈 유리식을 분리해 산술·기하평균으로 최솟값과 등호 조건을 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "분자 완전제곱 분리와 산술·기하평균 적용만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "유리식을 $(x-2)+\\frac{9}{x-2}$로 분리한 뒤 산술·기하평균의 최솟값과 등호 성립 $x$값을 함께 구하는 문항이다.",
    "primaryMethod": "분자를 $(x-2)^2+9$로 변형해 가분수를 분리한 뒤 산술·기하평균을 적용한다.",
    "decisiveStep": "등호 조건 $(x-2)^2=9$와 $x>2$에서 $a=5$를 구해 최솟값 $b=6$과 더하는 단계이다.",
    "crossConceptKeys": [
      "CC_INEQUALITY_AMGM_BRIDGE"
    ],
    "conditionKeys": [
      "COND_EQUALITY_CASE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-264",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 5.0,
    "questionType": "단답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-06",
    "subUnitKey": "H22-C2-06-CORE",
    "conceptClusterKey": "H22-C2-06-CORE",
    "category": "명제 추론과 최댓값",
    "tags": [
      "공통수학2",
      "명제",
      "논리추론",
      "최댓값"
    ],
    "content": "앞면에 숫자 $1, 2, 4, 8$이 하나씩 적혀 있고 뒷면에 모두 숫자 $10$이 적혀 있는 $4$장의 카드가 모두 앞면이 보이도록 놓여 있다. 다음 조건을 모두 만족시키도록 카드를 뒤집었을 때, 보이는 면에 적혀 있는 모든 수의 합의 최댓값을 구하시오. [부분 점수 없음, 5점]<br><조건><br>(가) $1$이 적힌 카드를 뒤집으면 총 두 장의 카드만 뒤집는다.<br>(나) $2$가 적힌 카드를 뒤집으면 $4$가 적힌 카드도 뒤집는다.<br>(다) $4$가 적힌 카드를 뒤집으면 $2$가 적힌 카드도 뒤집는다.<br>(라) $8$이 적힌 카드를 뒤집으면 $1$이 적힌 카드는 뒤집지 않는다.<br>(마) 총 두 장의 카드만 뒤집었다면 그중 한 장은 $1$이 적힌 카드이다.",
    "choices": [],
    "answer": "$31$",
    "solution": "조건 (나), (다)에 의해 $2$가 적힌 카드와 $4$가 적힌 카드는 항상 함께 뒤집거나 함께 뒤집지 않는다.\n(i) $1$이 적힌 카드를 뒤집는 경우: 조건 (가)에 의해 총 $2$장만 뒤집어야 하고, 조건 (라)에 의해 $8$은 뒤집을 수 없다. 그러면 나머지 $1$장을 $2$ 또는 $4$ 중에서 골라야 하는데 $2$와 $4$는 함께 움직이므로 모순이다. 따라서 $1$이 적힌 카드는 뒤집을 수 없다.\n(ii) $1$이 적힌 카드를 뒤집지 않는 경우: 조건 (마)에 의해 총 $2$장만 뒤집는 경우는 불가능하다. 따라서 뒤집는 카드의 장수는 $0$장, $1$장 또는 $3$장이어야 한다.\n보이는 면의 합을 최대로 하려면 가능한 한 많은 카드를 $10$으로 만들어야 하므로 $2, 4, 8$이 적힌 $3$장의 카드를 뒤집는 것이 가능하다.\n이때 모든 조건을 만족시키며 보이는 수의 합은 $1+10+10+10=31$이다.",
    "questionPlan": {
      "reason": "조건명제의 연쇄와 모순 배제를 통해 가능한 카드 뒤집기 조합 중 최댓값을 구하는 논리 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "경우 분류와 조건 검증으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "동치 조건과 부정 조건을 결합해 $1$번 카드 뒤집기가 모순임을 보이고 $3$장 뒤집기로 최댓값 $31$을 구하는 문항이다.",
    "primaryMethod": "$1$이 적힌 카드를 뒤집는 경우와 뒤집지 않는 경우로 나누어 각 조건의 모순 여부를 판별한다.",
    "decisiveStep": "(나), (다)에 의해 $2$와 $4$가 한 쌍으로 움직이므로 $1$을 뒤집으면 총 $2$장을 만들 수 없음을 밝히는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_MUTUAL_EQUIVALENCE"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-244",
    "problemTypeKey": "PT_PROPOSITION_JUDGMENT",
    "templateKey": "TPL_PROPOSITION_TRUTH_JUDGMENT"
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
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-07",
    "subUnitKey": "H22-C2-07-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-07-FUNCTION_BASIC",
    "category": "일대일대응의 합성 추론",
    "tags": [
      "공통수학2",
      "서술형",
      "일대일대응",
      "합성함수",
      "역함수"
    ],
    "content": "[서·논술형 1] 집합 $X=\\{1, 2, 3\\}$에 대하여 $X$에서 $X$로의 두 함수 $f, g$가 모두 일대일대응이고 다음 조건을 만족시킬 때, 물음에 답하시오. [6점]<br>(가) $g(1)=3$<br>(나) $f(2)=1$<br>(다) $(f\\circ g)(3)=2$<br>(1) $g(3)$의 값을 구하고 그 이유를 간단히 쓰시오. [2점]<br>(2) $f(1)$의 값을 구하고 그 이유를 간단히 쓰시오. [2점]<br>(3) $g^{-1}(2)+(g\\circ f)(3)$의 값을 구하시오. [2점]",
    "choices": [],
    "answer": "(1) $1$, (2) $2$, (3) $3$",
    "solution": "(1) 조건 (다)에서 $f(g(3))=2$이고 조건 (나)에서 $f(2)=1$이므로 $g(3)\\neq 2$이다. 또한 $g$가 일대일대응이고 조건 (가)에서 $g(1)=3$이므로 $g(3)\\neq 3$이다. 따라서 $g(3)=1$이다.\n(2) (1)의 결과 $g(3)=1$을 조건 (다)의 $f(g(3))=2$에 대입하면 $f(1)=2$이다.\n(3) $g$가 일대일대응이므로 $g(1)=3, g(3)=1$에서 $g(2)=2$, 즉 $g^{-1}(2)=2$이다.\n또 $f$가 일대일대응이므로 $f(1)=2, f(2)=1$에서 $f(3)=3$이다.\n따라서 $(g\\circ f)(3)=g(f(3))=g(3)=1$이므로 $g^{-1}(2)+(g\\circ f)(3)=2+1=3$이다.",
    "questionPlan": {
      "reason": "유한집합 위 두 일대일대응의 합성 조건을 단계별 서술형으로 추론하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "일대일대응 성질과 단계별 소거 추론으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일대일대응 조건으로 가능한 함숫값을 소거해 $f$와 $g$의 대응을 유일 결정하는 서술형 문항이다.",
    "primaryMethod": "조건 (다)와 (나)를 비교해 $g(3)\\neq 2$를 먼저 밝힌 뒤 $f, g$의 나머지 대응을 차례로 확정한다.",
    "decisiveStep": "$f(2)=1$과 $f(g(3))=2$에서 $g(3)\\neq 2$를 끌어내어 $g(3)=1$을 결정하는 단계이다.",
    "crossConceptKeys": [
      "CC_FUNCTION_COMPOSITION_INVERSE"
    ],
    "conditionKeys": [
      "COND_BIJECTION_EXHAUSTION"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-257",
    "problemTypeKey": "PT_ONE_TO_ONE_BIJECTION",
    "templateKey": "TPL_BIJECTION_JUDGMENT_CONDITION"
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
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-07",
    "subUnitKey": "H22-C2-07-FUNCTION_COMPOSITION",
    "conceptClusterKey": "H22-C2-07-FUNCTION_COMPOSITION",
    "category": "구간별 함수의 합성함수",
    "tags": [
      "공통수학2",
      "서술형",
      "합성함수",
      "구간별함수"
    ],
    "content": "[서·논술형 2] 실수 전체의 집합에서 정의된 함수<br>$f(x)=\\begin{cases}x+3&(x<0)\\\\3x+1&(x\\ge 0)\\end{cases}$<br>에 대하여 다음 물음에 답하시오. [7점]<br>(1) $f(x)<0$을 만족시키는 $x$의 값의 범위를 구하시오. [2점]<br>(2) (1)의 결과를 이용하여 함수 $y=(f\\circ f)(x)$를 $x$의 값의 범위에 따라 나누어 나타내시오. [5점]",
    "choices": [],
    "answer": "(1) $x<-3$, (2) $\\begin{cases}x+6&(x<-3)\\\\3x+10&(-3\\le x<0)\\\\9x+4&(x\\ge 0)\\end{cases}$",
    "solution": "(1) (i) $x<0$일 때, $f(x)=x+3<0$에서 $x<-3$이다.\n(ii) $x\\ge 0$일 때, $f(x)=3x+1\\ge 1>0$이므로 $f(x)<0$을 만족시키는 $x$가 없다.\n따라서 $f(x)<0$을 만족시키는 $x$의 범위는 $x<-3$이고, $f(x)\\ge 0$을 만족시키는 $x$의 범위는 $x\\ge -3$이다.\n(2) $y=(f\\circ f)(x)=\\begin{cases}f(x)+3&(f(x)<0)\\\\3f(x)+1&(f(x)\\ge 0)\\end{cases}$이므로 구간을 나누면 다음과 같다.\n(i) $x<-3$일 때: $f(x)=x+3<0$이므로 $f(f(x))=(x+3)+3=x+6$\n(ii) $-3\\le x<0$일 때: $f(x)=x+3\\ge 0$이므로 $f(f(x))=3(x+3)+1=3x+10$\n(iii) $x\\ge 0$일 때: $f(x)=3x+1\\ge 0$이므로 $f(f(x))=3(3x+1)+1=9x+4$\n따라서\n$(f\\circ f)(x)=\\begin{cases}x+6&(x<-3)\\\\3x+10&(-3\\le x<0)\\\\9x+4&(x\\ge 0)\\end{cases}$이다.",
    "questionPlan": {
      "reason": "구간별 함수의 안쪽 함숫값 부호에 따라 $3$구간으로 나누어 합성함수를 구하는 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$f(x)<0$ 범위 확정과 $3$구간 대입 전개로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$f(x)$의 경계 $0$과 $f(x)<0$의 경계 $-3$을 함께 반영해 $3$개 구간으로 합성함수를 정리하는 서술형 문항이다.",
    "primaryMethod": "$f(x)<0$이 되는 $x<-3$을 먼저 구하고 $-3$과 $0$을 경계로 $3$구간으로 나누어 식을 대입한다.",
    "decisiveStep": "$-3\\le x<0$ 구간에서 안쪽 식은 $x+3$을, 바깥쪽 식은 $3f(x)+1$을 조합하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_PIECEWISE_SPLIT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-253",
    "problemTypeKey": "PT_COMPOSITION_EVALUATION",
    "templateKey": "TPL_COMPOSITION_VALUE_DIRECT"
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
    "variationType": "ADVANCED",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-09",
    "subUnitKey": "H22-C2-09-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-09-FUNCTION_BASIC",
    "category": "두 갈래 무리함수와 직선의 교점",
    "tags": [
      "공통수학2",
      "서술형",
      "무리함수",
      "직선",
      "위치관계"
    ],
    "content": "[서·논술형 3] 집합 $\\{x\\mid x\\le 3\\}\\cup\\{x\\mid x\\ge 4\\}$에서 정의된 함수<br>$f(x)=\\begin{cases}4-\\sqrt{3-x}&(x\\le 3)\\\\\\sqrt{x-4}+5&(x\\ge 4)\\end{cases}$<br>에 대하여 다음 물음에 답하시오. [7점]<br>(1) 함수 $y=f(x)$의 그래프의 개형을 그리고 두 시작점의 좌표를 쓰시오. [3점]<br>(2) 함수 $y=f(x)$의 그래프와 직선 $y=x+k$가 서로 다른 네 점에서 만나도록 하는 실수 $k$의 값과 그때 네 교점의 $x$좌표의 합을 구하시오. [4점]",
    "choices": [],
    "answer": "(1) 시작점 $(3, 4)$인 왼쪽 아래 가지와 시작점 $(4, 5)$인 오른쪽 위 가지, (2) $k=1$, $x$좌표의 합 $14$",
    "solution": "(1) $x\\le 3$인 가지는 점 $(3, 4)$에서 시작하여 왼쪽 아래($x$ 감소, $y$ 감소)로 뻗어 나가고, $x\\ge 4$인 가지는 점 $(4, 5)$에서 시작하여 오른쪽 위($x$ 증가, $y$ 증가)로 뻗어 나간다.\n(2) 기울기가 $1$인 직선 $y=x+k$가 각 가지와 최대 $2$점에서 만나므로, 서로 다른 네 점에서 만나려면 두 가지와 각각 서로 다른 $2$점에서 만나야 한다.\n먼저 $x\\le 3$인 가지와 $2$점에서 만나려면 점 $(3, 4)$를 지날 때($k=1$) 이하이고 접할 때보다 커야 한다.\n$x+k=4-\\sqrt{3-x}$에서 $\\sqrt{3-x}=4-k-x$를 제곱하면 $x^2+(2k-7)x+(k^2-8k+13)=0$이고, 판별식 $D=(2k-7)^2-4(k^2-8k+13)=4k-3=0$에서 $k=\\dfrac{3}{4}$이다. 따라서 $\\dfrac{3}{4}<k\\le 1$이다.\n다음으로 $x\\ge 4$인 가지와 $2$점에서 만나려면 점 $(4, 5)$를 지날 때($k=1$) 이상이고 접할 때보다 작아야 한다.\n$x+k=\\sqrt{x-4}+5$에서 $x^2+(2k-11)x+(k^2-10k+29)=0$이고, 판별식 $D=(2k-11)^2-4(k^2-10k+29)=-4k+5=0$에서 $k=\\dfrac{5}{4}$이다. 따라서 $1\\le k<\\dfrac{5}{4}$이다.\n두 범위의 공통부분은 $k=1$뿐이다.\n$k=1$을 각 방정식에 대입하면 $x^2-5x+6=0\\implies x=2, 3$이고 $x^2-9x+20=0\\implies x=4, 5$이므로, 네 교점의 $x$좌표의 합은 $2+3+4+5=14$이다.",
    "questionPlan": {
      "reason": "서로 다른 두 구간의 무리함수와 직선이 동시에 $2$점씩 총 $4$점에서 만날 조건을 푸는 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "두 구간의 시작점 통과·접선 판별식 범위의 교집합 $k=1$ 도출과 근 합산으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 무리함수 가지 각각의 $2$점 교차 범위의 교집합이 $k=1$ 한 점으로 좁혀짐을 보이고 네 교점 $x$좌표 합까지 구하는 문항이다.",
    "primaryMethod": "두 무리함수 가지 각각에 대해 시작점 통과와 판별식 $D=0$ 경계를 구해 공통 $k=1$을 찾는다.",
    "decisiveStep": "왼쪽 가지 $\\frac{3}{4}<k\\le 1$과 오른쪽 가지 $1\\le k<\\frac{5}{4}$의 교집합이 $k=1$임을 도출하는 단계이다.",
    "crossConceptKeys": [
      "CC_RADICAL_LINE_TANGENT"
    ],
    "conditionKeys": [
      "COND_COMMON_INTERSECTION_RANGE"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-272",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS"
  }
];
