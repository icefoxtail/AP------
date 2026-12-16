window.examTitle = "25_팔마고_2학기_기말_고1_유사4";
window.examDisplayTitle = "2025 팔마고 2학기 기말고사 고1 수학 유사4";
window.examMeta = {
  "stem": "25_팔마고_2학기_기말_고1_유사4",
  "sourceArchiveFile": "original/high/h1/2final/25_팔마고_2학기_기말_고1_기출.js",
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
    4,
    2,
    5,
    3,
    2,
    5,
    1,
    4,
    2,
    3,
    5,
    1,
    4,
    3,
    2,
    5,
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
    "points": 3.5,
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
    "category": "함수의 그래프 판별",
    "tags": [
      "공통수학2",
      "함수",
      "그래프",
      "수직선 판정"
    ],
    "content": "다음 &lt;보기&gt;의 네 그래프 중 정의역이 실수 전체의 집합인 함수의 그래프인 것의 개수는? [3.5점]<br><svg viewBox=\"0 0 420 110\" width=\"410\" height=\"108\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:8px auto;font-family:sans-serif;\"><g transform=\"translate(0,0)\"><text x=\"8\" y=\"16\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">ㄱ.</text><line x1=\"12\" y1=\"58\" x2=\"92\" y2=\"58\" stroke=\"#64748b\" stroke-width=\"1\"/><line x1=\"52\" y1=\"18\" x2=\"52\" y2=\"98\" stroke=\"#64748b\" stroke-width=\"1\"/><line x1=\"20\" y1=\"86\" x2=\"84\" y2=\"26\" stroke=\"#2563eb\" stroke-width=\"2\"/></g><g transform=\"translate(105,0)\"><text x=\"8\" y=\"16\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">ㄴ.</text><line x1=\"12\" y1=\"58\" x2=\"92\" y2=\"58\" stroke=\"#64748b\" stroke-width=\"1\"/><line x1=\"52\" y1=\"18\" x2=\"52\" y2=\"98\" stroke=\"#64748b\" stroke-width=\"1\"/><circle cx=\"52\" cy=\"58\" r=\"22\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\"/></g><g transform=\"translate(210,0)\"><text x=\"8\" y=\"16\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">ㄷ.</text><line x1=\"12\" y1=\"58\" x2=\"92\" y2=\"58\" stroke=\"#64748b\" stroke-width=\"1\"/><line x1=\"52\" y1=\"18\" x2=\"52\" y2=\"98\" stroke=\"#64748b\" stroke-width=\"1\"/><path d=\"M 82 28 Q 22 58 82 88\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\"/></g><g transform=\"translate(315,0)\"><text x=\"8\" y=\"16\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">ㄹ.</text><line x1=\"12\" y1=\"58\" x2=\"92\" y2=\"58\" stroke=\"#64748b\" stroke-width=\"1\"/><line x1=\"52\" y1=\"18\" x2=\"52\" y2=\"98\" stroke=\"#64748b\" stroke-width=\"1\"/><path d=\"M 24 26 Q 52 106 80 26\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\"/></g></svg>",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "③",
    "solution": "함수의 그래프는 정의역의 각 원소 $x$에 대하여 $y$축에 평행한 직선 $x=a$와 오직 한 점에서 만나야 한다.\nㄱ과 ㄹ은 $y$축에 평행한 모든 직선과 한 점에서 만나므로 함수의 그래프이다.\nㄴ(원)과 ㄷ(포물선)은 $y$축에 평행한 직선과 두 점에서 만나는 경우가 있으므로 함수의 그래프가 아니다.\n따라서 함수의 그래프는 ㄱ, ㄹ의 $2$개이다.",
    "questionPlan": {
      "reason": "수직선 판정법으로 네 그래프 중 함수의 그래프 개수를 세는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "각 그래프의 세로선 교점 개수 판별로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선, 원, 가로 포물선, 세로 포물선 그래프에서 함수의 그래프 개수를 판별하는 문항이다.",
    "primaryMethod": "$y$축에 평행한 직선을 그어 교점이 항상 $1$개인 그래프(ㄱ, ㄹ)만 고른다.",
    "decisiveStep": "ㄴ과 ㄷ이 하나의 $x$값에 두 $y$값이 대응되어 함수가 아님을 판정하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_VERTICAL_LINE_TEST"
    ],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-251",
    "problemTypeKey": "PT_FUNCTION_DEFINITION_JUDGMENT",
    "templateKey": "TPL_FUNCTION_JUDGMENT_MAPPING"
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
    "standardUnitKey": "H22-C2-07",
    "subUnitKey": "H22-C2-07-FUNCTION_COMPOSITION",
    "conceptClusterKey": "H22-C2-07-FUNCTION_COMPOSITION",
    "category": "대응도에서의 합성함수의 차",
    "tags": [
      "공통수학2",
      "함수",
      "합성함수",
      "대응도"
    ],
    "content": "오른쪽 대응도와 같은 두 함수 $f:X\\to Y$, $g:Y\\to Z$에 대하여 $(g\\circ f)(3)-(g\\circ f)(1)$의 값은? [3.5점]<br><svg viewBox=\"0 0 320 175\" width=\"310\" height=\"170\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:8px auto;font-family:sans-serif;\"><defs><marker id=\"arr2\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2563eb\"/></marker></defs><ellipse cx=\"55\" cy=\"96\" rx=\"28\" ry=\"66\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.5\"/><ellipse cx=\"160\" cy=\"96\" rx=\"28\" ry=\"66\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.5\"/><ellipse cx=\"265\" cy=\"96\" rx=\"28\" ry=\"66\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"50\" y=\"20\" font-size=\"12\" font-weight=\"bold\" fill=\"#1e293b\">X</text><text x=\"155\" y=\"20\" font-size=\"12\" font-weight=\"bold\" fill=\"#1e293b\">Y</text><text x=\"260\" y=\"20\" font-size=\"12\" font-weight=\"bold\" fill=\"#1e293b\">Z</text><text x=\"104\" y=\"34\" font-size=\"12\" font-style=\"italic\" fill=\"#2563eb\">f</text><text x=\"209\" y=\"34\" font-size=\"12\" font-style=\"italic\" fill=\"#2563eb\">g</text><path d=\"M 85 44 Q 107 32 130 44\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.3\" marker-end=\"url(#arr2)\"/><path d=\"M 190 44 Q 212 32 235 44\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.3\" marker-end=\"url(#arr2)\"/><text x=\"45\" y=\"56\" font-size=\"12\" fill=\"#0f172a\">1</text><text x=\"45\" y=\"84\" font-size=\"12\" fill=\"#0f172a\">2</text><text x=\"45\" y=\"112\" font-size=\"12\" fill=\"#0f172a\">3</text><text x=\"45\" y=\"140\" font-size=\"12\" fill=\"#0f172a\">4</text><text x=\"155\" y=\"56\" font-size=\"12\" fill=\"#0f172a\">2</text><text x=\"155\" y=\"84\" font-size=\"12\" fill=\"#0f172a\">3</text><text x=\"155\" y=\"112\" font-size=\"12\" fill=\"#0f172a\">4</text><text x=\"155\" y=\"140\" font-size=\"12\" fill=\"#0f172a\">5</text><text x=\"263\" y=\"56\" font-size=\"12\" fill=\"#0f172a\">1</text><text x=\"263\" y=\"84\" font-size=\"12\" fill=\"#0f172a\">3</text><text x=\"263\" y=\"112\" font-size=\"12\" fill=\"#0f172a\">5</text><text x=\"263\" y=\"140\" font-size=\"12\" fill=\"#0f172a\">7</text><line x1=\"60\" y1=\"52\" x2=\"148\" y2=\"108\" stroke=\"#2563eb\" stroke-width=\"1.4\" marker-end=\"url(#arr2)\"/><line x1=\"60\" y1=\"80\" x2=\"148\" y2=\"52\" stroke=\"#2563eb\" stroke-width=\"1.4\" marker-end=\"url(#arr2)\"/><line x1=\"60\" y1=\"108\" x2=\"148\" y2=\"136\" stroke=\"#2563eb\" stroke-width=\"1.4\" marker-end=\"url(#arr2)\"/><line x1=\"60\" y1=\"136\" x2=\"148\" y2=\"80\" stroke=\"#2563eb\" stroke-width=\"1.4\" marker-end=\"url(#arr2)\"/><line x1=\"168\" y1=\"52\" x2=\"256\" y2=\"136\" stroke=\"#2563eb\" stroke-width=\"1.4\" marker-end=\"url(#arr2)\"/><line x1=\"168\" y1=\"80\" x2=\"256\" y2=\"52\" stroke=\"#2563eb\" stroke-width=\"1.4\" marker-end=\"url(#arr2)\"/><line x1=\"168\" y1=\"108\" x2=\"256\" y2=\"80\" stroke=\"#2563eb\" stroke-width=\"1.4\" marker-end=\"url(#arr2)\"/><line x1=\"168\" y1=\"136\" x2=\"256\" y2=\"108\" stroke=\"#2563eb\" stroke-width=\"1.4\" marker-end=\"url(#arr2)\"/></svg>",
    "choices": [
      "$2$",
      "$-2$",
      "$0$",
      "$4$",
      "$6$"
    ],
    "answer": "①",
    "solution": "대응도에서 $f(3)=5$, $g(5)=5$이므로 $(g\\circ f)(3)=g(f(3))=g(5)=5$이다.\n또한 $f(1)=4$, $g(4)=3$이므로 $(g\\circ f)(1)=g(f(1))=g(4)=3$이다.\n따라서 $(g\\circ f)(3)-(g\\circ f)(1)=5-3=2$이다.",
    "questionPlan": {
      "reason": "화살표 대응도에서 두 합성함숫값을 읽어 차를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$f$와 $g$의 대응 화살표 추적 및 차 계산으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "화살표 대응도에서 두 원소의 합성함숫값을 각각 읽어 차를 계산하는 문항이다.",
    "primaryMethod": "대응도에서 $f(3)=5\\to g(5)=5$와 $f(1)=4\\to g(4)=3$을 읽어 뺀다.",
    "decisiveStep": "안쪽 함수 $f$의 대응을 먼저 읽은 뒤 $g$의 대응으로 연결하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_MAPPING_TRACE"
    ],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-253",
    "problemTypeKey": "PT_COMPOSITION_EVALUATION",
    "templateKey": "TPL_COMPOSITION_VALUE_DIRECT"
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
    "standardUnitKey": "H22-C2-07",
    "subUnitKey": "H22-C2-07-FUNCTION_INVERSE",
    "conceptClusterKey": "H22-C2-07-FUNCTION_INVERSE",
    "category": "합성함수의 역함수",
    "tags": [
      "공통수학2",
      "함수",
      "역함수",
      "합성함수"
    ],
    "content": "집합 $X=\\{1, 2, 3, 4\\}$에 대하여 두 일대일대응 $f:X\\to X$, $g:X\\to X$가 오른쪽 그림과 같을 때, $(f\\circ g)^{-1}(2)+g^{-1}(f(4))$의 값은? [3.5점]<br><svg viewBox=\"0 0 320 175\" width=\"310\" height=\"170\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:8px auto;font-family:sans-serif;\"><defs><marker id=\"arr3\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2563eb\"/></marker></defs><ellipse cx=\"55\" cy=\"96\" rx=\"28\" ry=\"66\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.5\"/><ellipse cx=\"160\" cy=\"96\" rx=\"28\" ry=\"66\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.5\"/><ellipse cx=\"265\" cy=\"96\" rx=\"28\" ry=\"66\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"50\" y=\"20\" font-size=\"12\" font-weight=\"bold\" fill=\"#1e293b\">X</text><text x=\"155\" y=\"20\" font-size=\"12\" font-weight=\"bold\" fill=\"#1e293b\">X</text><text x=\"260\" y=\"20\" font-size=\"12\" font-weight=\"bold\" fill=\"#1e293b\">X</text><text x=\"104\" y=\"34\" font-size=\"12\" font-style=\"italic\" fill=\"#2563eb\">f</text><text x=\"209\" y=\"34\" font-size=\"12\" font-style=\"italic\" fill=\"#2563eb\">g</text><path d=\"M 85 44 Q 107 32 130 44\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.3\" marker-end=\"url(#arr3)\"/><path d=\"M 190 44 Q 212 32 235 44\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.3\" marker-end=\"url(#arr3)\"/><text x=\"45\" y=\"56\" font-size=\"12\" fill=\"#0f172a\">1</text><text x=\"45\" y=\"84\" font-size=\"12\" fill=\"#0f172a\">2</text><text x=\"45\" y=\"112\" font-size=\"12\" fill=\"#0f172a\">3</text><text x=\"45\" y=\"140\" font-size=\"12\" fill=\"#0f172a\">4</text><text x=\"155\" y=\"56\" font-size=\"12\" fill=\"#0f172a\">1</text><text x=\"155\" y=\"84\" font-size=\"12\" fill=\"#0f172a\">2</text><text x=\"155\" y=\"112\" font-size=\"12\" fill=\"#0f172a\">3</text><text x=\"155\" y=\"140\" font-size=\"12\" fill=\"#0f172a\">4</text><text x=\"263\" y=\"56\" font-size=\"12\" fill=\"#0f172a\">1</text><text x=\"263\" y=\"84\" font-size=\"12\" fill=\"#0f172a\">2</text><text x=\"263\" y=\"112\" font-size=\"12\" fill=\"#0f172a\">3</text><text x=\"263\" y=\"140\" font-size=\"12\" fill=\"#0f172a\">4</text><line x1=\"60\" y1=\"52\" x2=\"148\" y2=\"108\" stroke=\"#2563eb\" stroke-width=\"1.4\" marker-end=\"url(#arr3)\"/><line x1=\"60\" y1=\"80\" x2=\"148\" y2=\"52\" stroke=\"#2563eb\" stroke-width=\"1.4\" marker-end=\"url(#arr3)\"/><line x1=\"60\" y1=\"108\" x2=\"148\" y2=\"136\" stroke=\"#2563eb\" stroke-width=\"1.4\" marker-end=\"url(#arr3)\"/><line x1=\"60\" y1=\"136\" x2=\"148\" y2=\"80\" stroke=\"#2563eb\" stroke-width=\"1.4\" marker-end=\"url(#arr3)\"/><line x1=\"168\" y1=\"52\" x2=\"256\" y2=\"136\" stroke=\"#2563eb\" stroke-width=\"1.4\" marker-end=\"url(#arr3)\"/><line x1=\"168\" y1=\"80\" x2=\"256\" y2=\"108\" stroke=\"#2563eb\" stroke-width=\"1.4\" marker-end=\"url(#arr3)\"/><line x1=\"168\" y1=\"108\" x2=\"256\" y2=\"80\" stroke=\"#2563eb\" stroke-width=\"1.4\" marker-end=\"url(#arr3)\"/><line x1=\"168\" y1=\"136\" x2=\"256\" y2=\"52\" stroke=\"#2563eb\" stroke-width=\"1.4\" marker-end=\"url(#arr3)\"/></svg>",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "④",
    "solution": "$(f\\circ g)^{-1}(2)=(g^{-1}\\circ f^{-1})(2)=g^{-1}(f^{-1}(2))$이다.\n그림에서 $f(4)=2$이므로 $f^{-1}(2)=4$이고, $g(1)=4$이므로 $g^{-1}(4)=1$이다.\n따라서 $(f\\circ g)^{-1}(2)=1$이다.\n또 $f(4)=2$이고 $g(3)=2$이므로 $g^{-1}(f(4))=g^{-1}(2)=3$이다.\n그러므로 구하는 값은 $1+3=4$이다.",
    "questionPlan": {
      "reason": "$(f\\circ g)^{-1}=g^{-1}\\circ f^{-1}$ 성질을 이용해 대응도에서 값을 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "합성 역함수 순서 반전 및 대응도 역추적으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합성함수의 역함수 $(f\\circ g)^{-1}=g^{-1}\\circ f^{-1}$의 순서 반전을 정확히 적용해 대응도를 읽는 문항이다.",
    "primaryMethod": "$(f\\circ g)^{-1}(2)=g^{-1}(f^{-1}(2))$로 고쳐 대응도에서 화살표를 거꾸로 추적한다.",
    "decisiveStep": "$(f\\circ g)^{-1}=g^{-1}\\circ f^{-1}$로 순서를 바꾸어 적용하는 단계이다.",
    "crossConceptKeys": [
      "CC_FUNCTION_COMPOSITION_INVERSE"
    ],
    "conditionKeys": [
      "COND_BIJECTION_MAPPING"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-255",
    "problemTypeKey": "PT_INVERSE_VALUE",
    "templateKey": "TPL_INVERSE_FUNCTION_FORM"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 3.7,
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
    "category": "유리함수 그래프의 사분면",
    "tags": [
      "공통수학2",
      "유리함수",
      "사분면",
      "정수"
    ],
    "content": "유리함수 $y=\\dfrac{ax+7}{x+2}$의 그래프가 제$1, 2, 3, 4$사분면을 모두 지나도록 하는 정수 $a$의 최댓값은? [3.7점]",
    "choices": [
      "$-2$",
      "$-1$",
      "$0$",
      "$1$",
      "$2$"
    ],
    "answer": "②",
    "solution": "$y=\\dfrac{ax+7}{x+2}=a+\\dfrac{7-2a}{x+2}$이므로 두 점근선은 $x=-2$, $y=a$이다.\n또한 $x=0$일 때 $y=\\dfrac{7}{2}>0$이다.\n(i) $a\\ge 0$일 때: $x<-2$에서 $a>\\dfrac{7}{2}$이면 $y>a>0$이고, $0\\le a<\\dfrac{7}{2}$이면 $x>-2$에서 $y>a\\ge 0$이므로 네 사분면을 모두 지날 수 없다.\n(ii) $a<0$일 때: $7-2a>0$이므로 $x<-2$에서 $y<a<0$으로 제$3$사분면을 지나고, $x>-2$에서는 $y(0)=\\dfrac{7}{2}>0$이며 $x\\to\\infty$일 때 $y\\to a<0$이므로 제$2, 1, 4$사분면을 모두 지난다.\n따라서 $a<0$이므로 정수 $a$의 최댓값은 $-1$이다.",
    "questionPlan": {
      "reason": "유리함수 그래프가 네 사분면을 모두 지나기 위한 점근선 상수 조건을 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "표준형 변형 후 $a\\ge 0$과 $a<0$ 경우 분류로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$y$절편이 양수인 유리함수가 네 사분면을 모두 지나려면 가로 점근선 $y=a$가 음수여야 함을 판정하는 문항이다.",
    "primaryMethod": "$y=a+\\frac{7-2a}{x+2}$에서 $a\\ge 0$일 때 빠지는 사분면이 있음을 확인하고 $a<0$을 얻는다.",
    "decisiveStep": "$a<0$일 때 $x<-2$에서 제$3$사분면을, $x>-2$에서 제$2, 1, 4$사분면을 모두 지남을 확인하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_ALL_QUADRANTS"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-262",
    "problemTypeKey": "PT_FUNCTION_GRAPH_QUADRANT",
    "templateKey": "TPL_FUNCTION_QUADRANT_DIRECT"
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
    "standardUnitKey": "H22-C2-09",
    "subUnitKey": "H22-C2-09-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-09-FUNCTION_BASIC",
    "category": "무리함수 그래프의 식 결정",
    "tags": [
      "공통수학2",
      "무리함수",
      "그래프",
      "미정계수"
    ],
    "content": "무리함수 $f(x)=-\\sqrt{ax+b}+c$의 그래프가 오른쪽 그림과 같을 때, $a+b+c$의 값은? (단, $a, b, c$는 상수) [3.7점]<br><svg viewBox=\"0 0 240 190\" width=\"230\" height=\"182\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:8px auto;font-family:sans-serif;\"><line x1=\"20\" y1=\"150\" x2=\"225\" y2=\"150\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"120\" y1=\"15\" x2=\"120\" y2=\"175\" stroke=\"#64748b\" stroke-width=\"1.2\"/><text x=\"218\" y=\"144\" font-size=\"11\" fill=\"#475569\">x</text><text x=\"125\" y=\"24\" font-size=\"11\" fill=\"#475569\">y</text><text x=\"108\" y=\"163\" font-size=\"10\" fill=\"#475569\">O</text><line x1=\"174\" y1=\"54\" x2=\"174\" y2=\"150\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-dasharray=\"3,2\"/><line x1=\"120\" y1=\"54\" x2=\"174\" y2=\"54\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-dasharray=\"3,2\"/><line x1=\"138\" y1=\"102\" x2=\"138\" y2=\"150\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-dasharray=\"3,2\"/><line x1=\"120\" y1=\"102\" x2=\"138\" y2=\"102\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-dasharray=\"3,2\"/><path d=\"M 174 54 Q 150 96 30 150\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.2\"/><circle cx=\"174\" cy=\"54\" r=\"3.2\" fill=\"#0f172a\"/><circle cx=\"138\" cy=\"102\" r=\"3.2\" fill=\"#0f172a\"/><circle cx=\"30\" cy=\"150\" r=\"3.2\" fill=\"#0f172a\"/><text x=\"171\" y=\"163\" font-size=\"10\" fill=\"#0f172a\">3</text><text x=\"135\" y=\"163\" font-size=\"10\" fill=\"#0f172a\">1</text><text x=\"24\" y=\"163\" font-size=\"10\" fill=\"#0f172a\">-5</text><text x=\"108\" y=\"58\" font-size=\"10\" fill=\"#0f172a\">4</text><text x=\"108\" y=\"106\" font-size=\"10\" fill=\"#0f172a\">2</text></svg>",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "⑤",
    "solution": "그래프의 시작점이 $(3, 4)$이므로 $f(x)=-\\sqrt{a(x-3)}+4$로 놓을 수 있다.\n이 그래프가 점 $(1, 2)$를 지나므로\n$2=-\\sqrt{a(1-3)}+4 \\implies \\sqrt{-2a}=2 \\implies -2a=4 \\implies a=-2$\n이다. 따라서 $f(x)=-\\sqrt{-2(x-3)}+4=-\\sqrt{-2x+6}+4$이므로 $a=-2, b=6, c=4$이다.\n(점 $(-5, 0)$을 지남도 확인된다: $f(-5)=-\\sqrt{16}+4=0$.)\n따라서 $a+b+c=-2+6+4=8$이다.",
    "questionPlan": {
      "reason": "그래프의 시작점과 지나는 점을 읽어 무리함수의 계수를 결정하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "표준형 설정 및 지나는 점 대입으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "그래프에서 시작점 $(3, 4)$와 지나는 점 $(1, 2)$를 읽어 무리함수 계수를 구하는 문항이다.",
    "primaryMethod": "시작점 $(3, 4)$로 $f(x)=-\\sqrt{a(x-3)}+4$를 세운 뒤 $(1, 2)$를 대입해 $a$를 구한다.",
    "decisiveStep": "시작점 좌표를 이용해 $f(x)=-\\sqrt{a(x-3)}+4$ 꼴로 식을 세우는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_VERTEX_FROM_GRAPH"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-270",
    "problemTypeKey": null,
    "templateKey": null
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
    "standardUnitKey": "H22-C2-08",
    "subUnitKey": "H22-C2-08-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-08-FUNCTION_BASIC",
    "category": "유리함수와 역함수의 점근선",
    "tags": [
      "공통수학2",
      "유리함수",
      "역함수",
      "점근선"
    ],
    "content": "유리함수 $f(x)=\\dfrac{2x+k}{x-3}$의 그래프가 점 $(4, 9)$를 지나고, 그 역함수 $y=f^{-1}(x)$의 그래프의 두 점근선의 교점이 $(a, b)$일 때, $a+b+k$의 값은? (단, $k$는 상수) [3.7점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "③",
    "solution": "$f(4)=9$이므로 $\\dfrac{8+k}{4-3}=9$에서 $k=1$이다.\n함수 $f(x)=\\dfrac{2x+1}{x-3}$의 그래프의 두 점근선은 $x=3$, $y=2$이므로 대칭의 중심은 $(3, 2)$이다.\n역함수 $y=f^{-1}(x)$의 그래프는 $y=f(x)$의 그래프를 직선 $y=x$에 대하여 대칭이동한 것이므로 두 점근선의 교점은 $(2, 3)$이다.\n따라서 $a=2, b=3$이므로 $a+b+k=2+3+1=6$이다.",
    "questionPlan": {
      "reason": "정점 대입으로 미정계수를 구한 뒤 역함수의 점근선 교점을 $y=x$ 대칭으로 찾는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$k$ 결정 및 점근선 교점 대칭이동으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "역함수를 직접 구하지 않고 원래 유리함수의 점근선 교점 $(3, 2)$를 $y=x$ 대칭시켜 $(2, 3)$을 얻는 문항이다.",
    "primaryMethod": "$f(4)=9$로 $k=1$을 구한 뒤 $f$의 점근선 교점 $(3, 2)$를 직선 $y=x$에 대칭이동한다.",
    "decisiveStep": "역함수의 점근선 교점이 원래 함수의 점근선 교점 $(3, 2)$의 $x, y$ 좌표를 바꾼 $(2, 3)$임을 이용하는 단계이다.",
    "crossConceptKeys": [
      "CC_RATIONAL_INVERSE"
    ],
    "conditionKeys": [
      "COND_YX_REFLECTION"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-261",
    "problemTypeKey": "PT_RATIONAL_ASYMPTOTE",
    "templateKey": "TPL_RATIONAL_ASYMPTOTE_DIRECT"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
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
    "category": "유리함수의 최대·최소",
    "tags": [
      "공통수학2",
      "유리함수",
      "최댓값",
      "최솟값"
    ],
    "content": "정의역이 $\\{x\\mid 1\\le x\\le 4\\}$인 유리함수 $y=\\dfrac{2x+k}{x+2}$의 최댓값과 최솟값의 합이 $5$일 때, 상수 $k$의 값은? [4점]",
    "choices": [
      "$4$",
      "$6$",
      "$8$",
      "$10$",
      "$12$"
    ],
    "answer": "②",
    "solution": "유리함수 $y=\\dfrac{2x+k}{x+2}=2+\\dfrac{k-4}{x+2}$는 점근선 $x=-2$가 정의역 $\\{x\\mid 1\\le x\\le 4\\}$에 포함되지 않으므로 닫힌구간 $[1, 4]$에서 증가하거나 감소한다.\n따라서 최댓값과 최솟값은 양 끝점 $x=1$과 $x=4$에서의 함숫값이다.\n$f(1)=\\dfrac{2+k}{3}$, $f(4)=\\dfrac{8+k}{6}$이므로\n$\\dfrac{2+k}{3}+\\dfrac{8+k}{6}=5 \\implies \\dfrac{3k+12}{6}=5 \\implies k+4=10$\n따라서 $k=6$이다.",
    "questionPlan": {
      "reason": "유리함수의 단조성을 이용해 구간 양 끝점 함숫값의 합으로 상수를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "양 끝점 함숫값 합산 방정식 풀이로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$k-4$의 부호와 무관하게 최댓값과 최솟값이 양 끝점에서 나옴을 이용해 합 조건을 푸는 문항이다.",
    "primaryMethod": "정의역 $[1, 4]$에 점근선 $x=-2$가 없으므로 양 끝점 $x=1, 4$에서의 함숫값의 합이 $5$임을 푼다.",
    "decisiveStep": "단조성에 의해 최대·최소의 합이 곧 $f(1)+f(4)$임을 세우는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_MONOTONE_ENDPOINTS"
    ],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-264",
    "problemTypeKey": null,
    "templateKey": null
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
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-07",
    "subUnitKey": "H22-C2-07-FUNCTION_COMPOSITION",
    "conceptClusterKey": "H22-C2-07-FUNCTION_COMPOSITION",
    "category": "함수의 거듭 합성",
    "tags": [
      "공통수학2",
      "함수",
      "거듭합성",
      "일차함수"
    ],
    "content": "함수 $f(x)=2x-3$에 대하여 $f^1=f$, $f^{n+1}=f\\circ f^n$ ($n$은 자연수)로 정의할 때, $f^3(a)=19$를 만족시키는 실수 $a$에 대하여 $f^5(a)$의 값은? [4점]",
    "choices": [
      "$35$",
      "$43$",
      "$51$",
      "$59$",
      "$67$"
    ],
    "answer": "⑤",
    "solution": "$f^3(a)=19$이므로 $f^4(a)=f(f^3(a))=f(19)=2\\times 19-3=35$이다.\n따라서 $f^5(a)=f(f^4(a))=f(35)=2\\times 35-3=67$이다.",
    "questionPlan": {
      "reason": "$f^3(a)$로부터 $a$를 구하지 않고 순방향 합성으로 $f^5(a)$를 바로 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$f^4(a)=f(19)$ 및 $f^5(a)=f(35)$ 연쇄 대입으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실수 $a$를 역산할 필요 없이 $f^{n+1}=f\\circ f^n$ 정의를 두 번 적용해 $f^5(a)$를 구하는 문항이다.",
    "primaryMethod": "$f^4(a)=f(f^3(a))=f(19)=35$, $f^5(a)=f(35)=67$을 순서대로 계산한다.",
    "decisiveStep": "$a$를 구하지 않고 $f^3(a)=19$를 바로 $f$에 대입해 $f^4(a)$를 구하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_ITERATED_COMPOSITION"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-253",
    "problemTypeKey": "PT_COMPOSITION_EVALUATION",
    "templateKey": "TPL_COMPOSITION_VALUE_DIRECT"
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
    "standardUnitKey": "H22-C2-07",
    "subUnitKey": "H22-C2-07-FUNCTION_COMPOSITION",
    "conceptClusterKey": "H22-C2-07-FUNCTION_COMPOSITION",
    "category": "함수방정식의 함숫값",
    "tags": [
      "공통수학2",
      "함수",
      "함수방정식"
    ],
    "content": "실수 전체의 집합에서 정의된 함수 $f$가 임의의 실수 $x, y$에 대하여<br>$f(x+y)=f(x)+f(y)+2$<br>를 만족시키고 $f(3)=7$일 때, $f(9)$의 값은? [4점]",
    "choices": [
      "$25$",
      "$21$",
      "$23$",
      "$27$",
      "$29$"
    ],
    "answer": "①",
    "solution": "주어진 식에 $x=3, y=3$을 대입하면\n$f(6)=f(3)+f(3)+2=7+7+2=16$\n이다. 다시 $x=6, y=3$을 대입하면\n$f(9)=f(6)+f(3)+2=16+7+2=25$\n이다.",
    "questionPlan": {
      "reason": "상수항 $+2$가 포함된 함수방정식에 적절한 수를 대입해 $f(9)$를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$f(6)$과 $f(9)$의 순차 대입으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "덧셈 함수방정식에 상수항 $+2$가 추가되어 매 단계 $+2$를 빠뜨리지 않고 더해야 하는 문항이다.",
    "primaryMethod": "$x=3, y=3$으로 $f(6)=16$을 구한 뒤 $x=6, y=3$으로 $f(9)=25$를 구한다.",
    "decisiveStep": "$f(6)$과 $f(9)$를 구할 때 상수항 $+2$를 각각 더하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_FUNCTIONAL_EQ"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-253",
    "problemTypeKey": "PT_COMPOSITION_EVALUATION",
    "templateKey": "TPL_COMPOSITION_VALUE_DIRECT"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.3,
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
    "category": "합성함수의 교환법칙",
    "tags": [
      "공통수학2",
      "함수",
      "합성함수",
      "교환법칙"
    ],
    "content": "실수 전체의 집합에서 정의된 두 일차함수 $f(x)=2x+a$, $g(x)=bx+6$에 대하여 $f\\circ g=g\\circ f$가 항상 성립하고 $f(1)=5$일 때, $a+b$의 값은? (단, $a, b$는 상수) [4.3점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "④",
    "solution": "$f(1)=2+a=5$이므로 $a=3$, 즉 $f(x)=2x+3$이다.\n모든 실수 $x$에 대하여 $(f\\circ g)(x)=(g\\circ f)(x)$가 성립하므로\n$2(bx+6)+3=b(2x+3)+6 \\implies 2bx+15=2bx+3b+6$\n이다. 따라서 $3b+6=15$에서 $b=3$이므로 $a+b=3+3=6$이다.",
    "questionPlan": {
      "reason": "함숫값 조건과 합성함수의 교환법칙 항등식을 연립해 두 일차함수의 계수를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$a$ 결정 후 항등식 계수비교로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "교환법칙 $f\\circ g=g\\circ f$를 모든 실수 $x$에 대한 항등식으로 풀어 계수를 비교하는 문항이다.",
    "primaryMethod": "$f(1)=5$로 $a=3$을 구한 뒤 $(f\\circ g)(x)=(g\\circ f)(x)$의 상수항을 비교해 $b=3$을 얻는다.",
    "decisiveStep": "$2bx+15=2bx+3b+6$에서 상수항 $15=3b+6$을 비교하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_COMMUTING_COMPOSITION"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-253",
    "problemTypeKey": "PT_COMPOSITION_EVALUATION",
    "templateKey": "TPL_COMPOSITION_VALUE_DIRECT"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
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
    "category": "이차함수와 역함수의 교점",
    "tags": [
      "공통수학2",
      "이차함수",
      "역함수",
      "교점"
    ],
    "content": "이차함수 $f(x)=(x-2)^2+k$ ($x\\ge 2$)의 그래프와 그 역함수 $y=f^{-1}(x)$의 그래프가 서로 다른 두 점에서 만나도록 하는 실수 $k$의 값의 범위가 $\\alpha\\le k<\\beta$일 때, $\\alpha+4\\beta$의 값은? [4.3점]",
    "choices": [
      "$9$",
      "$11$",
      "$13$",
      "$15$",
      "$17$"
    ],
    "answer": "②",
    "solution": "함수 $f(x)=(x-2)^2+k$는 $x\\ge 2$에서 증가하므로 $y=f(x)$와 $y=f^{-1}(x)$의 교점은 직선 $y=x$ 위에 있다.\n따라서 방정식 $(x-2)^2+k=x$, 즉 $x^2-5x+k+4=0$이 $x\\ge 2$에서 서로 다른 두 실근을 가져야 한다.\n(i) 판별식: $D=25-4(k+4)=9-4k>0 \\implies k<\\dfrac{9}{4}$\n(ii) 두 근이 모두 $2$ 이상이려면 $f(2)-2\\ge 0$이어야 하므로 $k-2\\ge 0 \\implies k\\ge 2$ (대칭축 $x=\\dfrac{5}{2}>2$도 만족)\n따라서 $2\\le k<\\dfrac{9}{4}$이므로 $\\alpha=2, \\beta=\\dfrac{9}{4}$이고 $\\alpha+4\\beta=2+9=11$이다.",
    "questionPlan": {
      "reason": "이차함수의 제한된 정의역과 역함수의 교점이 $2$개가 될 상수 $k$의 범위를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "판별식 $D>0$과 경계 함숫값 $f(2)\\ge 2$ 조건 연립으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "판별식 조건 $k<\\frac{9}{4}$뿐 아니라 두 근이 모두 정의역 $x\\ge 2$에 속할 조건 $k\\ge 2$까지 챙겨야 하는 문항이다.",
    "primaryMethod": "$x^2-5x+k+4=0$에 대해 $D>0$과 경계 함숫값 $k\\ge 2$를 연립한다.",
    "decisiveStep": "두 근이 모두 $x\\ge 2$에 속하기 위해 시작점 $(2, k)$가 $y=x$ 위 또는 위쪽에 있어야 함($k\\ge 2$)을 세우는 단계이다.",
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
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.3,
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
    "category": "절대부등식의 증명",
    "tags": [
      "공통수학2",
      "명제",
      "절대부등식",
      "빈칸추론"
    ],
    "content": "다음은 실수 $a, b$에 대하여 부등식 $|a|+|b|\\ge |a+b|$가 성립함을 증명하는 과정이다. [4.3점]<br>$|a|+|b|\\ge 0$, $|a+b|\\ge 0$이므로 두 식의 제곱의 차를 구하면<br>$(|a|+|b|)^2-|a+b|^2=a^2+2|ab|+b^2-($ (가) $)=2($ (나) $)\\ge 0$<br>이므로 $|a|+|b|\\ge |a+b|$가 성립한다. (단, 등호는 $ab\\ge 0$일 때 성립한다.)<br>위의 과정에서 (가), (나)에 알맞은 것을 차례로 나열한 것은?",
    "choices": [
      "$a^2+b^2,\\ |ab|+ab$",
      "$a^2-2ab+b^2,\\ |ab|-ab$",
      "$a^2+2ab+b^2,\\ |ab|-ab$",
      "$a^2+2ab+b^2,\\ |ab|+ab$",
      "$a^2-2ab+b^2,\\ |ab|+ab$"
    ],
    "answer": "③",
    "solution": "$|a+b|^2=(a+b)^2=a^2+2ab+b^2$이므로 (가)에 알맞은 식은 $a^2+2ab+b^2$이다.\n따라서 $(|a|+|b|)^2-|a+b|^2=a^2+2|ab|+b^2-(a^2+2ab+b^2)=2(|ab|-ab)\\ge 0$이므로 (나)에 알맞은 식은 $|ab|-ab$이다.",
    "questionPlan": {
      "reason": "삼각부등식 제곱 비교 증명의 핵심 전개식을 빈칸으로 추론하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$|a+b|^2=(a+b)^2$ 전개 및 항 소거로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$|a+b|^2=(a+b)^2$의 성질을 이용해 제곱의 차를 인수분해하는 빈칸 추론 문항이다.",
    "primaryMethod": "$|a+b|^2=a^2+2ab+b^2$을 대입해 $a^2+b^2$을 소거하고 $2(|ab|-ab)$를 얻는다.",
    "decisiveStep": "$|a+b|^2=(a+b)^2$과 $|a|^2=a^2$을 구분해 빼는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_SQUARE_COMPARISON"
    ],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-250",
    "problemTypeKey": "PT_ABSOLUTE_INEQUALITY_PROOF",
    "templateKey": null
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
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
    "category": "산술·기하평균과 등호 조건",
    "tags": [
      "공통수학2",
      "명제",
      "산술기하평균",
      "최솟값"
    ],
    "content": "$x>0, y>0$일 때, $\\left(x+\\dfrac{1}{y}\\right)\\left(y+\\dfrac{9}{x}\\right)$의 최솟값을 $m$, 최솟값을 가질 때의 $xy$의 값을 $k$라 하자. $m+k$의 값은? [4.5점]",
    "choices": [
      "$15$",
      "$16$",
      "$17$",
      "$18$",
      "$19$"
    ],
    "answer": "⑤",
    "solution": "주어진 식을 전개하면\n$\\left(x+\\dfrac{1}{y}\\right)\\left(y+\\dfrac{9}{x}\\right)=xy+9+1+\\dfrac{9}{xy}=10+xy+\\dfrac{9}{xy}$\n이다. $x>0, y>0$이므로 $xy>0$이고 산술평균과 기하평균의 관계에 의하여\n$xy+\\dfrac{9}{xy}\\ge 2\\sqrt{xy\\cdot\\dfrac{9}{xy}}=6$\n이다. 따라서 최솟값은 $m=10+6=16$이다.\n등호는 $xy=\\dfrac{9}{xy}$, 즉 $(xy)^2=9$에서 $xy=3$일 때 성립하므로 $k=3$이다.\n그러므로 $m+k=16+3=19$이다.",
    "questionPlan": {
      "reason": "전개 후 $xy$와 $\\frac{9}{xy}$에 산술·기하평균을 적용해 최솟값과 등호 조건의 $xy$를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "식 전개, 산술·기하평균 부등식, 등호 성립 조건으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "괄호마다 따로 산술·기하평균을 쓰지 않고 먼저 전개해야 등호 조건이 일치함을 묻는 문항이다.",
    "primaryMethod": "식을 전개해 $10+xy+\\frac{9}{xy}$로 만든 뒤 산술·기하평균과 등호 조건 $xy=3$을 구한다.",
    "decisiveStep": "각 인수를 따로 계산하지 않고 먼저 전개하여 $xy+\\frac{9}{xy}$ 꼴을 만드는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_AMGM_EQUALITY"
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
    "category": "유리함수의 일대일대응과 성질",
    "tags": [
      "공통수학2",
      "유리함수",
      "역함수",
      "일대일대응"
    ],
    "content": "정의역이 $\\{x\\mid x\\ne -1\\}$, 공역이 $\\{y\\mid y\\ne 2\\}$인 함수 $f(x)=\\dfrac{2x+1}{x+1}$에 대한 설명 중 &lt;보기&gt;에서 옳은 것만을 있는 대로 고른 것은? [4.5점]<br>&lt;보기&gt;<br>ㄱ. 함수 $f$의 역함수가 존재한다.<br>ㄴ. 함수 $y=f(x)$의 그래프는 제$3$사분면을 지나지 않는다.<br>ㄷ. 방정식 $f(x)=f^{-1}(x)$의 실근은 존재하지 않는다.",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "①",
    "solution": "$f(x)=\\dfrac{2(x+1)-1}{x+1}=2-\\dfrac{1}{x+1}$이다.\nㄱ. 점근선을 제외한 정의역 $\\{x\\mid x\\ne -1\\}$에서 공역 $\\{y\\mid y\\ne 2\\}$로의 일대일대응이므로 역함수가 존재한다. (참)\nㄴ. $-1<x<-\\dfrac{1}{2}$일 때 $f(x)<0$이므로 그래프는 제$3$사분면을 지난다. (거짓)\nㄷ. $f(x)=x$를 풀면 $\\dfrac{2x+1}{x+1}=x \\implies x^2-x-1=0$이고 판별식 $D=1+4=5>0$이므로 서로 다른 두 실근이 존재한다. 따라서 $f(x)=f^{-1}(x)$의 실근도 존재한다. (거짓)\n그러므로 옳은 것은 ㄱ뿐이다.",
    "questionPlan": {
      "reason": "유리함수의 역함수 존재, 사분면, 역함수 방정식 실근 유무를 판별하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "표준형 변형, $-1<x<-\\frac{1}{2}$ 부호, $f(x)=x$ 판별식으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정의역·공역이 점근선을 제외한 실수일 때 일대일대응 여부와 $x$절편 주변 사분면·실근을 판정하는 문항이다.",
    "primaryMethod": "표준형 $2-\\frac{1}{x+1}$에서 일대일대응(ㄱ)을 확인하고, $x=-\\frac{3}{4}$ 대입(ㄴ)과 $f(x)=x$ 판별식(ㄷ)으로 거짓을 밝힌다.",
    "decisiveStep": "$-1<x<-\\frac{1}{2}$ 구간에서 $y<0$이 되어 제$3$사분면을 지남을 확인하는 단계이다.",
    "crossConceptKeys": [
      "CC_RATIONAL_INVERSE"
    ],
    "conditionKeys": [
      "COND_BIJECTION_RANGE"
    ],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-255",
    "problemTypeKey": "PT_INVERSE_VALUE",
    "templateKey": "TPL_INVERSE_FUNCTION_FORM"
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
    "category": "자기 자신이 역함수인 유리함수",
    "tags": [
      "공통수학2",
      "유리함수",
      "역함수",
      "대칭성"
    ],
    "content": "유리함수 $f(x)=\\dfrac{ax-5}{x+2}$의 그래프가 직선 $y=x$에 대하여 대칭일 때, $f^{-1}(-3)$의 값은? (단, $a$는 상수) [4.5점]",
    "choices": [
      "$-4$",
      "$-3$",
      "$-2$",
      "$-1$",
      "$0$"
    ],
    "answer": "④",
    "solution": "유리함수 $f(x)=\\dfrac{ax-5}{x+2}$의 그래프의 두 점근선의 교점은 $(-2, a)$이다.\n그래프가 직선 $y=x$에 대하여 대칭이므로 점근선의 교점 $(-2, a)$가 직선 $y=x$ 위에 있어야 한다. 따라서 $a=-2$이다.\n또한 $y=f(x)$가 직선 $y=x$에 대하여 대칭이므로 $f^{-1}=f$이다.\n그러므로 $f^{-1}(-3)=f(-3)=\\dfrac{(-2)(-3)-5}{-3+2}=\\dfrac{1}{-1}=-1$이다.",
    "questionPlan": {
      "reason": "유리함수의 $y=x$ 대칭성으로부터 점근선 교점 조건 $a=-2$와 $f^{-1}=f$를 이용하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "점근선 교점의 $y=x$ 위 조건 및 $f(-3)$ 계산으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$(f\\circ f)(x)=x$ 조건을 ‘직선 $y=x$에 대한 대칭’으로 바꾸어 점근선 교점으로 $a$를 구하는 문항이다.",
    "primaryMethod": "점근선 교점 $(-2, a)$가 직선 $y=x$ 위에 있으므로 $a=-2$이고, $f^{-1}(-3)=f(-3)$을 계산한다.",
    "decisiveStep": "그래프의 $y=x$ 대칭성에서 두 점근선의 교점이 $y=x$ 위에 있음($a=-2$)을 바로 얻는 단계이다.",
    "crossConceptKeys": [
      "CC_RATIONAL_INVERSE"
    ],
    "conditionKeys": [
      "COND_YX_SYMMETRY"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-255",
    "problemTypeKey": "PT_INVERSE_VALUE",
    "templateKey": "TPL_INVERSE_FUNCTION_FORM"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.8,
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
    "category": "조건을 만족시키는 일대일대응의 개수",
    "tags": [
      "공통수학2",
      "함수",
      "일대일대응",
      "경우의 수"
    ],
    "content": "집합 $X=\\{1, 2, 3, 4, 5\\}$에 대하여 다음 조건을 만족시키는 함수 $f:X\\to X$의 개수는? [4.8점]<br>(가) 함수 $f$는 일대일대응이다.<br>(나) $f(1)<f(2)$이고 $f(3)+f(4)=7$이다.",
    "choices": [
      "$6$",
      "$9$",
      "$12$",
      "$15$",
      "$18$"
    ],
    "answer": "③",
    "solution": "$X=\\{1, 2, 3, 4, 5\\}$의 서로 다른 두 원소의 합이 $7$이 되는 쌍은 $\\{2, 5\\}$와 $\\{3, 4\\}$뿐이다.\n(i) $(f(3), f(4))$를 정하는 경우: $(2, 5), (5, 2), (3, 4), (4, 3)$의 $4$가지이다.\n(ii) 각 경우에 대하여 남은 $3$개의 원소 중 $2$개를 뽑아 작은 수를 $f(1)$, 큰 수를 $f(2)$에 대응시키는 경우는 ${}_3\\mathrm{C}_2=3$가지이고, 마지막 남은 $1$개의 원소는 자동으로 $f(5)$에 대응된다.\n따라서 구하는 함수 $f$의 개수는 $4\\times 3=12$이다.",
    "questionPlan": {
      "reason": "합 조건과 대소 조건이 결합된 일대일대응의 개수를 경우의 수로 세는 심화 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "합이 $7$인 순서쌍 $4$가지 및 나머지 $3$원소 배정으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일대일대응 조건 아래 $f(3)+f(4)=7$인 순서쌍과 $f(1)<f(2)$의 조합을 곱의 법칙으로 세는 문항이다.",
    "primaryMethod": "$f(3)+f(4)=7$인 순서쌍 $4$가지를 먼저 정한 뒤 남은 $3$개 원소에서 $f(1)<f(2)$를 정하는 ${}_3\\mathrm{C}_2=3$가지를 곱한다.",
    "decisiveStep": "서로 다른 두 원소의 합이 $7$이 되는 순서쌍이 $(2,5), (5,2), (3,4), (4,3)$의 $4$가지임을 빠짐없이 세는 단계이다.",
    "crossConceptKeys": [
      "CC_COUNTING_COMBINATION"
    ],
    "conditionKeys": [
      "COND_BIJECTION_COUNT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-257",
    "problemTypeKey": "PT_ONE_TO_ONE_BIJECTION",
    "templateKey": "TPL_BIJECTION_JUDGMENT_CONDITION"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.8,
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
      "구간별함수"
    ],
    "content": "실수 전체의 집합을 정의역과 공역으로 하는 함수<br>$f(x)=\\begin{cases} 2x+c & (x<b) \\\\ ax^2-4ax+1 & (x\\ge b) \\end{cases}$<br>의 역함수가 존재하도록 하는 실수 $b$의 최솟값을 $t$라 하자. $b=t$일 때, $4a+c$의 값은? (단, $a, b, c, t$는 상수이고 $a\\ne 0$) [4.8점]",
    "choices": [
      "$-5$",
      "$-3$",
      "$-1$",
      "$1$",
      "$3$"
    ],
    "answer": "②",
    "solution": "$x<b$에서 $f(x)=2x+c$는 증가하므로, 실수 전체의 집합에서 $f$의 역함수가 존재하려면 $x\\ge b$에서도 $f(x)=a(x-2)^2+1-4a$가 증가해야 하고 $x=b$에서 함숫값이 이어져야 한다.\n따라서 $a>0$이고 이차함수의 축 $x=2$에 대하여 $b\\ge 2$여야 하므로 $b$의 최솟값은 $t=2$이다.\n$b=2$일 때 경계에서 연속이어야 하므로\n$2(2)+c=a(2)^2-4a(2)+1 \\implies 4+c=-4a+1 \\implies 4a+c=-3$\n이다.",
    "questionPlan": {
      "reason": "직선과 이차함수로 나뉜 함수가 일대일대응이 되기 위한 축 경계 $b=2$와 연속 조건을 연립하는 심화 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "단조증가 축 판정($t=2$) 및 경계 연속식 정리로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "축 $x=2$에서 $b$의 최솟값 $t=2$를 찾고, $a$와 $c$가 따로 구해지지 않아도 $4a+c$가 하나로 결정됨을 파악하는 문항이다.",
    "primaryMethod": "일차함수가 증가하므로 이차함수 $a(x-2)^2+1-4a$도 $a>0, b\\ge 2$에서 증가해야 함을 이용해 $b=2$에서 연속식을 세운다.",
    "decisiveStep": "경계 $x=2$에서 좌극한과 함숫값이 같아야 공역 전체를 빠짐없이 덮는다는 연속 조건을 세우는 단계이다.",
    "crossConceptKeys": [
      "CC_QUADRATIC_VERTEX"
    ],
    "conditionKeys": [
      "COND_CONTINUITY_BIJECTION"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-257",
    "problemTypeKey": "PT_ONE_TO_ONE_BIJECTION",
    "templateKey": "TPL_BIJECTION_JUDGMENT_CONDITION"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 5.2,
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
    "category": "무리함수의 평행이동과 도형의 넓이",
    "tags": [
      "공통수학2",
      "무리함수",
      "평행이동",
      "넓이"
    ],
    "content": "두 무리함수 $f(x)=\\sqrt{x}+3$, $g(x)=\\sqrt{x-4}$의 그래프와 직선 $3x+4y-32=0$이 각각 점 $A(4, 5)$와 $B(8, 2)$에서 만난다. 오른쪽 그림과 같이 두 함수 $y=f(x)$, $y=g(x)$의 그래프와 직선 $3x+4y-32=0$, $x$축, $y$축으로 둘러싸인 부분의 넓이는? [5.2점]<br><svg viewBox=\"0 0 250 190\" width=\"240\" height=\"182\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:8px auto;font-family:sans-serif;\"><line x1=\"20\" y1=\"160\" x2=\"235\" y2=\"160\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"35\" y1=\"15\" x2=\"35\" y2=\"175\" stroke=\"#64748b\" stroke-width=\"1.2\"/><text x=\"228\" y=\"154\" font-size=\"11\" fill=\"#475569\">x</text><text x=\"40\" y=\"24\" font-size=\"11\" fill=\"#475569\">y</text><text x=\"23\" y=\"172\" font-size=\"10\" fill=\"#475569\">O</text><path d=\"M 35 100 Q 65 65 115 60\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\"/><path d=\"M 115 160 Q 145 125 195 120\" fill=\"none\" stroke=\"#0f766e\" stroke-width=\"2\"/><line x1=\"95\" y1=\"45\" x2=\"215\" y2=\"135\" stroke=\"#dc2626\" stroke-width=\"1.6\"/><circle cx=\"115\" cy=\"60\" r=\"3\" fill=\"#0f172a\"/><circle cx=\"195\" cy=\"120\" r=\"3\" fill=\"#0f172a\"/><text x=\"118\" y=\"54\" font-size=\"10\" fill=\"#0f172a\">A(4,5)</text><text x=\"198\" y=\"116\" font-size=\"10\" fill=\"#0f172a\">B(8,2)</text><text x=\"55\" y=\"68\" font-size=\"10\" fill=\"#2563eb\">y=f(x)</text><text x=\"148\" y=\"150\" font-size=\"10\" fill=\"#0f766e\">y=g(x)</text></svg>",
    "choices": [
      "$22$",
      "$23$",
      "$24$",
      "$25$",
      "$26$"
    ],
    "answer": "⑤",
    "solution": "$y=g(x)=\\sqrt{x-4}$의 그래프는 $y=f(x)=\\sqrt{x}+3$의 그래프를 $x$축의 방향으로 $4$만큼, $y$축의 방향으로 $-3$만큼 평행이동한 것이다.\n따라서 곡선 $y=f(x)$ ($0\\le x\\le 4$)와 직선 $y=3$으로 둘러싸인 부분의 넓이는 곡선 $y=g(x)$ ($4\\le x\\le 8$)와 $x$축으로 둘러싸인 부분의 넓이와 같다.\n그러므로 구하는 도형의 넓이는 가로가 $4$, 세로가 $3$인 직사각형과, $4\\le x\\le 8$에서 직선 $3x+4y-32=0$과 $x$축으로 둘러싸인 사다리꼴의 넓이의 합과 같다.\n직사각형의 넓이는 $4\\times 3=12$이고, 사다리꼴의 넓이는 $\\dfrac{5+2}{2}\\times 4=14$이다.\n따라서 전체 넓이는 $12+14=26$이다.",
    "questionPlan": {
      "reason": "평행이동으로 합동인 두 곡선 영역을 상쇄해 직사각형과 사다리꼴의 넓이로 바꾸는 심화 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "평행이동 $(+4, -3)$ 확인 및 직사각형+사다리꼴 넓이 합산으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "무리함수 곡선 아래 적분 없이 평행이동 $(4, -3)$에 의한 등적변형으로 넓이를 구하는 최고난도 문항이다.",
    "primaryMethod": "$g(x)$가 $f(x)$를 $(4, -3)$ 평행이동한 그래프임을 이용해 곡선 부분을 등적변형하여 직사각형과 사다리꼴의 넓이를 더한다.",
    "decisiveStep": "곡선 $y=f(x)$와 $y=3$ 사이의 영역을 $y=g(x)$와 $x$축 사이의 빈 영역으로 옮겨 직선 도형으로 만드는 단계이다.",
    "crossConceptKeys": [
      "CC_TRANSLATION_AREA_INVARIANCE"
    ],
    "conditionKeys": [
      "COND_CONGRUENT_CURVE_REGION"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-272",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 5.2,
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
    "category": "합성함수 방정식의 실근의 합",
    "tags": [
      "공통수학2",
      "이차함수",
      "합성함수",
      "대칭성"
    ],
    "content": "오른쪽 그림과 같이 꼭짓점이 $(1, -4)$이고 $x$축과 두 점 $(-1, 0)$, $(3, 0)$에서 만나는 이차함수 $y=f(x)$에 대하여 방정식 $(f\\circ f)(x)=5$의 서로 다른 모든 실근의 합은? [5.2점]<br><svg viewBox=\"0 0 220 190\" width=\"210\" height=\"182\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:8px auto;font-family:sans-serif;\"><line x1=\"20\" y1=\"90\" x2=\"205\" y2=\"90\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"85\" y1=\"15\" x2=\"85\" y2=\"175\" stroke=\"#64748b\" stroke-width=\"1.2\"/><text x=\"198\" y=\"84\" font-size=\"11\" fill=\"#475569\">x</text><text x=\"90\" y=\"24\" font-size=\"11\" fill=\"#475569\">y</text><text x=\"73\" y=\"102\" font-size=\"10\" fill=\"#475569\">O</text><path d=\"M 45 25 Q 110 255 175 25\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\"/><line x1=\"110\" y1=\"90\" x2=\"110\" y2=\"140\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-dasharray=\"3,2\"/><line x1=\"85\" y1=\"140\" x2=\"110\" y2=\"140\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-dasharray=\"3,2\"/><circle cx=\"110\" cy=\"140\" r=\"2.8\" fill=\"#0f172a\"/><text x=\"53\" y=\"102\" font-size=\"10\" fill=\"#0f172a\">-1</text><text x=\"107\" y=\"102\" font-size=\"10\" fill=\"#0f172a\">1</text><text x=\"155\" y=\"102\" font-size=\"10\" fill=\"#0f172a\">3</text><text x=\"68\" y=\"144\" font-size=\"10\" fill=\"#0f172a\">-4</text></svg>",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "④",
    "solution": "이차함수 $f(x)$의 식은 $f(x)=(x-1)^2-4$이다.\n$f(x)=t$라 하면 $f(t)=5$에서 $(t-1)^2-4=5 \\implies (t-1)^2=9$이므로 $t=-2$ 또는 $t=4$이다.\n(i) $f(x)=-2$일 때: $(x-1)^2=2$에서 $x=1\\pm\\sqrt{2}$ (두 실근의 합은 $2$)\n(ii) $f(x)=4$일 때: $(x-1)^2=8$에서 $x=1\\pm 2\\sqrt{2}$ (두 실근의 합은 $2$)\n네 실근이 모두 서로 다르므로 모든 실근의 합은 $2+2=4$이다.",
    "questionPlan": {
      "reason": "치환 $t=f(x)$와 이차함수의 대칭축을 이용해 합성함수 방정식의 실근 합을 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$f(t)=5$ 해 구하기 및 각 $t$에 대한 이차방정식 실근 판별로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "우변이 $0$이 아닌 $5$일 때 $f(t)=5$의 두 근 $t=-2, 4$가 모두 꼭짓점 $-4$보다 크므로 실근 $4$개가 나옴을 확인하는 문항이다.",
    "primaryMethod": "$t=f(x)$로 치환해 $f(t)=5$의 근 $t=-2, 4$를 구한 뒤 각 $f(x)=t$의 두 실근의 합을 더한다.",
    "decisiveStep": "$t=-2$와 $t=4$가 모두 최솟값 $-4$보다 커서 각각 서로 다른 두 실근을 가짐을 확인하는 단계이다.",
    "crossConceptKeys": [
      "CC_QUADRATIC_SYMMETRY"
    ],
    "conditionKeys": [
      "COND_DISTINCT_REAL_ROOTS"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-253",
    "problemTypeKey": "PT_COMPOSITION_EVALUATION",
    "templateKey": "TPL_COMPOSITION_VALUE_DIRECT"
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
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-07",
    "subUnitKey": "H22-C2-07-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-07-FUNCTION_BASIC",
    "category": "이차함수의 일대일대응 조건",
    "tags": [
      "공통수학2",
      "서술형",
      "이차함수",
      "일대일대응"
    ],
    "content": "[서술형 1] 집합 $X=\\{x\\mid x\\le k\\}$에 대하여 $X$에서 $X$로의 함수 $f(x)=-x^2+6x-4$가 일대일대응이 되도록 하는 실수 $k$의 값을 구하는 과정을 서술하시오. [4점]",
    "choices": [],
    "answer": "$1$",
    "solution": "$f(x)=-(x-3)^2+5$이므로 그래프는 직선 $x=3$을 축으로 하는 위로 볼록한 포물선이다.\n$X=\\{x\\mid x\\le k\\}$에서 $X$로의 함수 $f$가 일대일대응이 되려면 $x\\le k$에서 증가해야 하므로 $k\\le 3$이어야 한다.\n또한 $x\\le k$일 때 치역 $\\{y\\mid y\\le f(k)\\}$가 공역 $X=\\{y\\mid y\\le k\\}$와 같아야 하므로 $f(k)=k$이다.\n$-k^2+6k-4=k \\implies k^2-5k+4=(k-1)(k-4)=0$\n$k\\le 3$이므로 $k=1$이다.",
    "questionPlan": {
      "reason": "정의역과 공역이 같은 이차함수가 일대일대응이 될 경계값 $k$를 구하는 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "단조성 조건 $k\\le 3$ 및 치역=공역 방정식 $f(k)=k$ 풀이로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "위로 볼록한 이차함수의 축 조건 $k\\le 3$과 치역·공역 일치 조건 $f(k)=k$를 함께 서술하는 문항이다.",
    "primaryMethod": "완전제곱식으로 축 $x=3$을 확인해 $k\\le 3$을 잡고 $f(k)=k$를 풀어 $k=1$을 택한다.",
    "decisiveStep": "방정식 $(k-1)(k-4)=0$의 두 근 중 $k\\le 3$ 조건으로 $k=1$만 선택하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_BIJECTION_RANGE"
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
    "points": 5.0,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-08",
    "subUnitKey": "H22-C2-08-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-08-FUNCTION_BASIC",
    "category": "유리함수의 실생활 활용",
    "tags": [
      "공통수학2",
      "서술형",
      "유리함수",
      "소금물",
      "최대최소"
    ],
    "content": "[서술형 2] 농도가 $10\\%$인 소금물 $200\\text{ g}$에 농도가 $4\\%$인 소금물 $x\\text{ g}$을 섞었을 때, 새로 만들어진 소금물의 농도를 $y\\%$라 하자. (단, $x>0$) [총 5점]<br>(1) $x$와 $y$ 사이의 관계식을 구하시오. [3점]<br>(2) $100\\le x\\le 400$일 때, 농도 $y$의 최댓값과 최솟값을 구하시오. [2점]",
    "choices": [],
    "answer": "(1) $y=\\dfrac{4x+2000}{x+200}$ (2) 최댓값 $8$, 최솟값 $6$",
    "solution": "(1) 두 소금물에 들어 있는 소금의 양의 합은 $200\\times\\dfrac{10}{100}+x\\times\\dfrac{4}{100}=20+0.04x\\text{ (g)}$이고, 전체 소금물의 양은 $(200+x)\\text{ g}$이다.\n따라서 농도 $y$는\n$y=\\dfrac{20+0.04x}{200+x}\\times 100=\\dfrac{4x+2000}{x+200}$\n이다.\n\n(2) $y=\\dfrac{4(x+200)+1200}{x+200}=4+\\dfrac{1200}{x+200}$이므로 $100\\le x\\le 400$에서 $x$가 증가할수록 $y$는 감소한다.\n따라서 $x=100$일 때 최댓값은 $4+\\dfrac{1200}{300}=8$이고,\n$x=400$일 때 최솟값은 $4+\\dfrac{1200}{600}=6$이다.",
    "questionPlan": {
      "reason": "소금물 혼합 농도를 유리함수로 모델링해 구간 내 최대·최소를 구하는 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "농도 식 도출 및 표준형 변형 후 양 끝점 대입으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실생활 농도 문제를 유리함수로 세우고 감소함수 성질을 이용해 최댓값과 최솟값을 구하는 서술형 문항이다.",
    "primaryMethod": "소금의 총량을 전체 질량으로 나누어 $y=4+\\frac{1200}{x+200}$을 세운 뒤 $x=100, 400$을 대입한다.",
    "decisiveStep": "표준형 $4+\\frac{1200}{x+200}$에서 분자가 양수이므로 감소함수임을 밝히는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_MONOTONE_ENDPOINTS"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-264",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 5.0,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-07",
    "subUnitKey": "H22-C2-07-FUNCTION_INVERSE",
    "conceptClusterKey": "H22-C2-07-FUNCTION_INVERSE",
    "category": "역함수가 포함된 합성방정식",
    "tags": [
      "공통수학2",
      "서술형",
      "일차함수",
      "역함수",
      "합성함수"
    ],
    "content": "[서술형 3] 두 일차함수 $f(x)=3x-2$, $g(x)=2x+5$에 대하여 다음 물음에 답하시오. [총 5점]<br>(1) $f(x)$의 역함수 $f^{-1}(x)$를 구하시오. [2점]<br>(2) $(h\\circ f^{-1})(x)=g(x)$를 만족시키는 일차함수 $h(x)$를 구하는 과정을 서술하시오. [3점]",
    "choices": [],
    "answer": "(1) $f^{-1}(x)=\\dfrac{x+2}{3}$ (2) $h(x)=6x+1$",
    "solution": "(1) $y=3x-2$를 $x$에 대하여 풀면 $x=\\dfrac{y+2}{3}$이고, $x$와 $y$를 바꾸면 $f^{-1}(x)=\\dfrac{x+2}{3}$이다.\n\n(2) $(h\\circ f^{-1})(x)=g(x)$의 양변 오른쪽에 $f$를 합성하면\n$h=h\\circ (f^{-1}\\circ f)=g\\circ f$\n이다. 따라서\n$h(x)=g(f(x))=2(3x-2)+5=6x+1$\n이다.",
    "questionPlan": {
      "reason": "일차함수의 역함수를 구하고 $(h\\circ f^{-1})=g$ 양변 오른쪽에 $f$를 합성해 $h$를 구하는 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "역함수 식 도출 및 $h=g\\circ f$ 합성이 계산으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합성방정식 $h\\circ f^{-1}=g$에서 양변 오른쪽에 $f$를 합성해야 함을 정확히 적용하는 서술형 문항이다.",
    "primaryMethod": "$y=3x-2$에서 $f^{-1}$을 구하고, $h\\circ f^{-1}=g$의 오른쪽에 $f$를 합성해 $h=g\\circ f$를 계산한다.",
    "decisiveStep": "교환법칙이 성립하지 않으므로 $h\\circ f^{-1}=g$의 오른쪽에 $f$를 합성해 $h=g\\circ f$를 얻는 단계이다.",
    "crossConceptKeys": [
      "CC_FUNCTION_COMPOSITION_INVERSE"
    ],
    "conditionKeys": [
      "COND_COMPOSITION_ASSOC"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-255",
    "problemTypeKey": "PT_INVERSE_VALUE",
    "templateKey": "TPL_INVERSE_FUNCTION_FORM"
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 6.0,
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
      "교점"
    ],
    "content": "[서술형 4] 무리함수 $y=\\sqrt{4-2x}+1$의 그래프와 직선 $y=-x+k$가 서로 다른 두 점에서 만나도록 하는 실수 $k$의 값의 범위를 풀이 과정과 함께 서술하시오. [6점]",
    "choices": [],
    "answer": "$3\\le k<\\dfrac{7}{2}$",
    "solution": "무리함수 $y=\\sqrt{4-2x}+1=\\sqrt{-2(x-2)}+1$의 그래프는 시작점이 $(2, 1)$이고 왼쪽 위로 뻗어 나간다.\n직선 $y=-x+k$의 기울기는 $-1$로 일정하므로, 그래프와 서로 다른 두 점에서 만나는 경우는 시작점 $(2, 1)$을 지날 때부터 접하기 직전까지이다.\n(i) 직선이 시작점 $(2, 1)$을 지날 때:\n$1=-2+k \\implies k=3$\n(ii) 직선이 곡선에 접할 때:\n$\\sqrt{4-2x}+1=-x+k \\implies \\sqrt{4-2x}=-x+k-1$의 양변을 제곱하면\n$4-2x=x^2-2(k-1)x+(k-1)^2 \\implies x^2-2(k-2)x+(k-1)^2-4=0$\n판별식 $D$가 $0$이어야 하므로\n$\\dfrac{D}{4}=(k-2)^2-\\{(k-1)^2-4\\}=-2k+7=0 \\implies k=\\dfrac{7}{2}$\n(이때 접점의 $x$좌표는 $x=k-2=\\dfrac{3}{2}\\le 2$이고 $-x+k-1=1\\ge 0$이므로 유효하다.)\n따라서 서로 다른 두 점에서 만나도록 하는 실수 $k$의 값의 범위는 $3\\le k<\\dfrac{7}{2}$이다.",
    "questionPlan": {
      "reason": "무리함수 그래프와 기울기 고정 직선이 서로 다른 두 점에서 만날 $y$절편 $k$의 범위를 구하는 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "시작점 통과 $k=3$과 접선 판별식 $D=0$ ($k=\\frac{7}{2}$) 경계 확인으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "무리함수 시작점 통과와 접선 판별식 경계를 구하고 접점이 정의역 내에 있는지까지 확인하는 서술형 문항이다.",
    "primaryMethod": "시작점 $(2, 1)$을 지날 때 $k=3$과 연립방정식 판별식 $D=0$일 때 $k=\\frac{7}{2}$을 구해 $3\\le k<\\frac{7}{2}$을 얻는다.",
    "decisiveStep": "접선에서의 $x$좌표 $\\frac{3}{2}$가 무리함수의 정의역 $x\\le 2$에 속함을 확인하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_TANGENCY_AND_ENDPOINT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-272",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS"
  }
];
