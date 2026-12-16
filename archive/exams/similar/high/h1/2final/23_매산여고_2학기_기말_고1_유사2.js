window.examTitle = "23_매산여고_2학기_기말_고1_유사2";
window.examDisplayTitle = "2023 매산여고 2학기 기말고사 고1 수학 유사2";
window.examMeta = {
  "stem": "23_매산여고_2학기_기말_고1_유사2",
  "sourceArchiveFile": "original/high/h1/2final/23_매산여고_2학기_기말_고1_기출.js",
  "examFolder": "2final",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 23,
  "totalScore": 100.0,
  "ans_seq": [
    2,
    2,
    5,
    2,
    1,
    3,
    1,
    3,
    1,
    4,
    5,
    1,
    4,
    2,
    3,
    3,
    4,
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
    "points": 3.7,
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
    "category": "합성함수의 함숫값",
    "tags": [
      "수학(하)",
      "합성함수",
      "이차함수"
    ],
    "content": "두 함수 $f(x)=2x-1$, $g(x)=x^2-3x+4$에 대하여 $(f\\circ g)(2)+(g\\circ f)(1)$의 값을 구하면? [3.7점]",
    "choices": [
      "$3$",
      "$5$",
      "$7$",
      "$9$",
      "$11$"
    ],
    "answer": "②",
    "solution": "$g(2) = 2^2-3(2)+4 = 2$이므로 $(f\\circ g)(2) = f(g(2)) = f(2) = 2(2)-1 = 3$이다.\n$f(1) = 2(1)-1 = 1$이므로 $(g\\circ f)(1) = g(f(1)) = g(1) = 1^2-3(1)+4 = 2$이다.\n따라서 $(f\\circ g)(2)+(g\\circ f)(1) = 3+2 = 5$이다.",
    "questionPlan": {
      "reason": "일차함수와 이차함수의 양방향 합성함숫값의 합을 구하는 기본 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$g(2)=2$와 $f(1)=1$을 각각 대입해 $(f\\circ g)(2)$와 $(g\\circ f)(1)$을 구해 더한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단일 순서 대입에서 이차함수를 포함해 $(f\\circ g)(2)+(g\\circ f)(1)$ 양방향 합을 계산하도록 확장하였다.",
    "primaryMethod": "합성함수의 정의 $(f\\circ g)(x)=f(g(x))$를 두 순서로 각각 계산해 더한다.",
    "decisiveStep": "$g(2)=2$와 $f(1)=1$을 구해 $f(2)+g(1)=3+2=5$를 얻는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-102",
    "problemTypeKey": "PT_COMPOSITION_EVALUATION",
    "templateKey": "TPL_COMPOSITION_VALUE_DIRECT"
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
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
    "category": "거듭합성과 지수",
    "tags": [
      "수학(하)",
      "합성함수",
      "거듭합성"
    ],
    "content": "함수 $f(x)=4x$에 대하여 $f^1=f$, $f^2=f\\circ f$, $f^3=f\\circ f\\circ f$, $\\cdots$로 정의할 때, $f^n(-2)=-2^{13}$을 만족시키는 자연수 $n$의 값은? [3.8점]",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "②",
    "solution": "$f^1(x)=4x$, $f^2(x)=4(4x)=4^2x$, $\\cdots$이므로 자연수 $n$에 대하여 $f^n(x)=4^nx$이다.\n따라서 $f^n(-2) = 4^n\\cdot(-2) = -(2^2)^n\\cdot 2 = -2^{2n+1}$이다.\n$-2^{2n+1} = -2^{13}$에서 $2n+1=13$이므로 $n=6$이다.",
    "questionPlan": {
      "reason": "비례함수 거듭합성의 일반식을 세워 주어진 함숫값이 나오는 횟수 $n$을 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$f^n(-2)=-2^{2n+1}=-2^{13}$에서 지수 비교로 $n=6$을 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합성 횟수를 주고 값을 구하던 문항에서 반대로 결과 $-2^{13}$을 주고 합성 횟수 $n$을 역산하게 하였다.",
    "primaryMethod": "거듭합성의 일반식 $f^n(x)=4^nx$를 구하고 밑을 $2$로 통일하여 지수를 비교한다.",
    "decisiveStep": "$4^n\\cdot(-2)=-2^{2n+1}$로 정리해 $2n+1=13$을 푸는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-102",
    "problemTypeKey": "PT_COMPOSITION_EVALUATION",
    "templateKey": "TPL_COMPOSITION_VALUE_DIRECT"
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
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-INVERSE_FUNCTION",
    "conceptClusterKey": "H15-SB-03-INVERSE_FUNCTION",
    "category": "그래프와 합성함수의 역함수",
    "tags": [
      "수학(하)",
      "합성함수",
      "역함수",
      "그래프"
    ],
    "content": "다음 그림은 직선 $y=x$와 $x\\ge 0$에서 정의된 두 함수 $y=f(x)$, $y=g(x)$의 그래프를 나타낸 것이다. 두 함수 $f, g$의 역함수가 존재할 때, $(g\\circ f^{-1})^{-1}(e)+(f^{-1}\\circ g)(b)$의 값을 구하면? (단, $0<a<b<c<d<e$이고 모든 점선은 $x$축 또는 $y$축에 평행하다.) [3.9점]<br><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 260 245\" width=\"260\" height=\"245\" style=\"display:block;margin:10px auto;background:#fff;\"><line x1=\"20\" y1=\"215\" x2=\"245\" y2=\"215\" stroke=\"#222\" stroke-width=\"1.3\"/><polygon points=\"245,215 238,211 238,219\" fill=\"#222\"/><line x1=\"35\" y1=\"230\" x2=\"35\" y2=\"15\" stroke=\"#222\" stroke-width=\"1.3\"/><polygon points=\"35,15 31,22 39,22\" fill=\"#222\"/><text x=\"248\" y=\"219\" font-size=\"12\" font-style=\"italic\" fill=\"#222\">x</text><text x=\"40\" y=\"20\" font-size=\"12\" font-style=\"italic\" fill=\"#222\">y</text><text x=\"22\" y=\"228\" font-size=\"11\" fill=\"#222\">O</text><line x1=\"35\" y1=\"215\" x2=\"225\" y2=\"25\" stroke=\"#666\" stroke-width=\"1.3\" stroke-dasharray=\"5,3\"/><text x=\"218\" y=\"22\" font-size=\"11\" font-style=\"italic\" fill=\"#555\">y = x</text><line x1=\"71\" y1=\"143\" x2=\"71\" y2=\"215\" stroke=\"#bbb\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"107\" y1=\"107\" x2=\"107\" y2=\"215\" stroke=\"#bbb\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"143\" y1=\"71\" x2=\"143\" y2=\"215\" stroke=\"#bbb\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"179\" y1=\"35\" x2=\"179\" y2=\"215\" stroke=\"#bbb\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"215\" y1=\"35\" x2=\"215\" y2=\"215\" stroke=\"#bbb\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"35\" y1=\"179\" x2=\"215\" y2=\"179\" stroke=\"#bbb\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"35\" y1=\"143\" x2=\"143\" y2=\"143\" stroke=\"#bbb\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"35\" y1=\"107\" x2=\"179\" y2=\"107\" stroke=\"#bbb\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"35\" y1=\"71\" x2=\"215\" y2=\"71\" stroke=\"#bbb\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"35\" y1=\"35\" x2=\"215\" y2=\"35\" stroke=\"#bbb\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><text x=\"68\" y=\"229\" font-size=\"11\" font-style=\"italic\" fill=\"#222\">a</text><text x=\"104\" y=\"229\" font-size=\"11\" font-style=\"italic\" fill=\"#222\">b</text><text x=\"140\" y=\"229\" font-size=\"11\" font-style=\"italic\" fill=\"#222\">c</text><text x=\"176\" y=\"229\" font-size=\"11\" font-style=\"italic\" fill=\"#222\">d</text><text x=\"212\" y=\"229\" font-size=\"11\" font-style=\"italic\" fill=\"#222\">e</text><text x=\"20\" y=\"183\" font-size=\"11\" font-style=\"italic\" fill=\"#222\">a</text><text x=\"20\" y=\"147\" font-size=\"11\" font-style=\"italic\" fill=\"#222\">b</text><text x=\"20\" y=\"111\" font-size=\"11\" font-style=\"italic\" fill=\"#222\">c</text><text x=\"20\" y=\"75\" font-size=\"11\" font-style=\"italic\" fill=\"#222\">d</text><text x=\"20\" y=\"39\" font-size=\"11\" font-style=\"italic\" fill=\"#222\">e</text><path d=\"M 35 190 Q 95 118 192 22\" fill=\"none\" stroke=\"#111\" stroke-width=\"2\"/><circle cx=\"71\" cy=\"143\" r=\"2.6\" fill=\"#111\"/><circle cx=\"107\" cy=\"107\" r=\"2.6\" fill=\"#111\"/><circle cx=\"143\" cy=\"71\" r=\"2.6\" fill=\"#111\"/><circle cx=\"179\" cy=\"35\" r=\"2.6\" fill=\"#111\"/><text x=\"140\" y=\"34\" font-size=\"11\" font-style=\"italic\" fill=\"#111\">y = g(x)</text><path d=\"M 35 215 Q 130 165 225 60\" fill=\"none\" stroke=\"#111\" stroke-width=\"2\"/><circle cx=\"107\" cy=\"179\" r=\"2.6\" fill=\"#111\"/><circle cx=\"143\" cy=\"143\" r=\"2.6\" fill=\"#111\"/><circle cx=\"179\" cy=\"107\" r=\"2.6\" fill=\"#111\"/><circle cx=\"215\" cy=\"71\" r=\"2.6\" fill=\"#111\"/><text x=\"195\" y=\"96\" font-size=\"11\" font-style=\"italic\" fill=\"#111\">y = f(x)</text></svg>",
    "choices": [
      "$a+b$",
      "$b+c$",
      "$b+d$",
      "$c+e$",
      "$c+d$"
    ],
    "answer": "⑤",
    "solution": "$(g\\circ f^{-1})^{-1} = (f^{-1})^{-1}\\circ g^{-1} = f\\circ g^{-1}$이다.\n그림에서 $g(a)=b$, $g(b)=c$, $g(c)=d$, $g(d)=e$이고 $f(b)=a$, $f(c)=b$, $f(d)=c$, $f(e)=d$이다.\n따라서 $g^{-1}(e)=d$이므로 $(g\\circ f^{-1})^{-1}(e) = f(g^{-1}(e)) = f(d) = c$이다.\n또한 $g(b)=c$이고 $f(d)=c$에서 $f^{-1}(c)=d$이므로 $(f^{-1}\\circ g)(b) = f^{-1}(g(b)) = f^{-1}(c) = d$이다.\n그러므로 $(g\\circ f^{-1})^{-1}(e)+(f^{-1}\\circ g)(b) = c+d$이다.",
    "questionPlan": {
      "reason": "두 함수의 그래프와 직선 $y=x$를 보고 $(g\\circ f^{-1})^{-1}(e)+(f^{-1}\\circ g)(b)$의 값을 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "합성함수의 역함수 성질 $(g\\circ f^{-1})^{-1}=f\\circ g^{-1}$을 적용한 뒤 그래프 좌표를 읽어 $c+d$를 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "선명한 SVG 그래프와 함께 식을 $(g\\circ f^{-1})^{-1}(e)+(f^{-1}\\circ g)(b)$로 바꾸어 역함수 합성 순서 전환을 정확히 적용하게 하였다.",
    "primaryMethod": "$(g\\circ f^{-1})^{-1}=f\\circ g^{-1}$로 정리한 뒤 그래프의 점선 격자에서 $f, g$의 대응 값을 읽는다.",
    "decisiveStep": "$g^{-1}(e)=d$와 $f^{-1}(c)=d$를 그래프에서 정확히 읽어 $c+d$를 구하는 단계이다.",
    "crossConceptKeys": [
      "CC_INVERSE_COMPOSITION"
    ],
    "conditionKeys": [
      "COND_BIJECTION"
    ],
    "integrationPattern": "TWO_STEP_CHAIN",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-104",
    "problemTypeKey": "PT_INVERSE_VALUE",
    "templateKey": "TPL_INVERSE_FUNCTION_FORM"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 4,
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
    "category": "함수가 정의될 조건",
    "tags": [
      "수학(하)",
      "함수",
      "정의역",
      "치역"
    ],
    "content": "집합 $A=\\{x\\mid -2\\le x\\le 4\\}$에 대하여 함수 $f:A\\to A$, $f(x)=\\dfrac{k}{3}x+1$이 정의되도록 하는 정수 $k$의 개수는? [4점]",
    "choices": [
      "$3$",
      "$5$",
      "$7$",
      "$9$",
      "$11$"
    ],
    "answer": "②",
    "solution": "함수 $f:A\\to A$가 정의되려면 $-2\\le x\\le 4$인 모든 $x$에 대하여 $-2\\le f(x)\\le 4$이어야 한다.\n일차함수(또는 상수함수) $f(x)=\\dfrac{k}{3}x+1$은 양 끝점에서의 함숫값이 모두 집합 $A$에 속할 때 조건을 만족시킨다.\n(i) $-2\\le f(-2)\\le 4$: $-2\\le -\\dfrac{2}{3}k+1\\le 4 \\implies -3\\le -\\dfrac{2}{3}k\\le 3 \\implies -\\dfrac{9}{2}\\le k\\le \\dfrac{9}{2}$\n(ii) $-2\\le f(4)\\le 4$: $-2\\le \\dfrac{4}{3}k+1\\le 4 \\implies -3\\le \\dfrac{4}{3}k\\le 3 \\implies -\\dfrac{9}{4}\\le k\\le \\dfrac{9}{4}$\n두 범위의 공통 부분은 $-\\dfrac{9}{4}\\le k\\le \\dfrac{9}{4}$이므로 정수 $k$는 $-2, -1, 0, 1, 2$의 $5$개이다.",
    "questionPlan": {
      "reason": "비대칭 구간 $A=[-2, 4]$에서 자기 자신으로의 함수가 정의되도록 하는 정수 $k$의 개수를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "양 끝점 $f(-2), f(4)$가 모두 $[-2, 4]$에 속할 공통 범위를 구해 정수 개수를 센다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대칭 구간 대신 비대칭 구간 $[-2, 4]$를 사용하고 계수 범위의 양 끝 차이 대신 정수 $k$의 개수를 묻도록 변형하였다.",
    "primaryMethod": "단조인 일차함수의 양 끝점 함숫값 $f(-2), f(4)$가 모두 공역 $[-2, 4]$에 포함될 연립부등식을 푼다.",
    "decisiveStep": "$-\\frac{9}{4}\\le k\\le \\frac{9}{4}$에서 정수 $k$가 $5$개임을 구하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_CODOMAIN_INCLUSION"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-101",
    "problemTypeKey": "PT_DOMAIN_RANGE_SURJECTIVITY",
    "templateKey": "TPL_DOMAIN_CODOMAIN_RANGE_CONDITION"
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
    "standardUnitKey": "H15-SB-04",
    "subUnitKey": "H15-SB-04-RATIONAL_GRAPH",
    "conceptClusterKey": "H15-SB-04-RATIONAL_GRAPH",
    "category": "유리식의 항등식",
    "tags": [
      "수학(하)",
      "유리식",
      "항등식"
    ],
    "content": "$x\\ne 1$, $x\\ne -1$, $x\\ne -3$인 모든 실수 $x$에 대하여 $\\dfrac{3x+5}{(x-1)(x+1)(x+3)} = \\dfrac{a}{x^2-1} + \\dfrac{b}{(x+1)(x+3)}$이 성립할 때, $a-b$의 값을 구하면? (단, $a, b$는 상수이다.) [3.8점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "①",
    "solution": "우변을 통분하면\n$\\dfrac{a}{(x-1)(x+1)} + \\dfrac{b}{(x+1)(x+3)} = \\dfrac{a(x+3)+b(x-1)}{(x-1)(x+1)(x+3)} = \\dfrac{(a+b)x+(3a-b)}{(x-1)(x+1)(x+3)}$이다.\n분자를 비교하면 $a+b=3$, $3a-b=5$이므로 두 식을 더하면 $4a=8 \\implies a=2$, $b=1$이다.\n따라서 $a-b = 2-1 = 1$이다.",
    "questionPlan": {
      "reason": "이차분모를 포함한 두 유리식의 합을 통분해 계수비교로 $a-b$를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "우변을 통분해 $a+b=3, 3a-b=5$를 연립하여 $a=2, b=1$을 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "양수 근과 음수 근이 섞인 합차 인수분해 $x^2-1$을 분모에 배치하고 $a-b$를 구하게 하였다.",
    "primaryMethod": "우변의 두 유리식을 최소공배수로 통분한 뒤 분자의 계수를 비교한다.",
    "decisiveStep": "$(a+b)x+(3a-b)=3x+5$에서 $a=2, b=1$을 구하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_IDENTITY"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-108",
    "problemTypeKey": "PT_RATIONAL_ASYMPTOTE",
    "templateKey": "TPL_RATIONAL_ASYMPTOTE_DIRECT"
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
    "standardUnitKey": "H15-SB-04",
    "subUnitKey": "H15-SB-04-RATIONAL_GRAPH",
    "conceptClusterKey": "H15-SB-04-RATIONAL_GRAPH",
    "category": "유리함수와 역함수의 점근선",
    "tags": [
      "수학(하)",
      "유리함수",
      "역함수",
      "점근선"
    ],
    "content": "유리함수 $f(x)=\\dfrac{ax-1}{x+2}$ $(a>0)$의 그래프의 두 점근선의 교점을 $\\mathrm{A}$, 역함수 $f^{-1}(x)$의 그래프의 두 점근선의 교점을 $\\mathrm{B}$라 하자. 선분 $\\mathrm{AB}$의 길이가 $4\\sqrt{2}$일 때, 상수 $a$의 값은? [3.8점]",
    "choices": [
      "$1$",
      "$\\dfrac{3}{2}$",
      "$2$",
      "$\\dfrac{5}{2}$",
      "$3$"
    ],
    "answer": "③",
    "solution": "유리함수 $f(x)=\\dfrac{ax-1}{x+2}$의 두 점근선은 $x=-2$, $y=a$이므로 교점 $\\mathrm{A}$의 좌표는 $(-2, a)$이다.\n역함수 $y=f^{-1}(x)$의 그래프는 직선 $y=x$에 대하여 대칭이므로 두 점근선의 교점 $\\mathrm{B}$의 좌표는 $(a, -2)$이다.\n따라서 $\\overline{\\mathrm{AB}} = \\sqrt{(a+2)^2+(-2-a)^2} = |a+2|\\sqrt{2} = 4\\sqrt{2}$이다.\n$a>0$이므로 $a+2=4 \\implies a=2$이다.",
    "questionPlan": {
      "reason": "유리함수와 역함수의 점근선 교점 사이의 거리로부터 미정계수 $a$를 역산하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$\\mathrm{A}(-2,a)$와 $\\mathrm{B}(a,-2)$ 사이의 거리가 $|a+2|\\sqrt{2}=4\\sqrt{2}$임을 이용해 $a=2$를 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선과의 거리로 $k$를 구한 뒤 $\\overline{\\mathrm{AB}}$를 묻던 구조에서 거꾸로 $\\overline{\\mathrm{AB}}$ 길이를 주고 계수 $a$를 구하도록 역할을 전환하였다.",
    "primaryMethod": "원함수와 역함수의 점근선 교점이 $y=x$ 대칭인 $(-2,a)$와 $(a,-2)$임을 이용해 거리 방정식을 세운다.",
    "decisiveStep": "$|a+2|\\sqrt{2}=4\\sqrt{2}$와 $a>0$ 조건으로 $a=2$를 구하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_ASYMPTOTE",
      "COND_POSITIVE"
    ],
    "integrationPattern": "TWO_STEP_CHAIN",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-110",
    "problemTypeKey": "PT_RATIONAL_ASYMPTOTE",
    "templateKey": "TPL_RATIONAL_ASYMPTOTE_DIRECT"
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
    "standardUnitKey": "H15-SB-04",
    "subUnitKey": "H15-SB-04-RATIONAL_GRAPH",
    "conceptClusterKey": "H15-SB-04-RATIONAL_GRAPH",
    "category": "유리함수의 사분면 조건",
    "tags": [
      "수학(하)",
      "유리함수",
      "사분면"
    ],
    "content": "유리함수 $y=\\dfrac{2x+k}{x-2}$ $(k\\ne -4)$의 그래프가 제$3$사분면을 <b>지나지 않도록</b> 하는 정수 $k$의 최댓값은? [3.9점]",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$-1$",
      "$-2$"
    ],
    "answer": "①",
    "solution": "$y=\\dfrac{2x+k}{x-2}=\\dfrac{k+4}{x-2}+2$이므로 두 점근선은 $x=2$, $y=2$이다.\n(i) $k+4 < 0$, 즉 $k < -4$일 때: $x<2$에서 $\\dfrac{k+4}{x-2}>0$이므로 $y>2>0$이고, $x>2$는 제$1, 4$사분면만 지나므로 제$3$사분면을 지나지 않는다.\n(ii) $k+4 > 0$, 즉 $k > -4$일 때: $x>2$에서 $y>2>0$이고, $x<2$인 부분 중 제$3$사분면($x<0, y<0$)을 지나지 않으려면 $x=0$일 때 $y$절편이 $0$ 이상이어야 한다.\n즉, $y(0) = \\dfrac{k}{-2} \\ge 0 \\implies k \\le 0$이다.\n실제로 $k\\le 0$ ($k\\ne -4$)이면 모든 $x<0$에 대하여 $2x+k<0$이고 $x-2<0$이므로 $y>0$이 되어 제$3$사분면을 지나지 않는다.\n따라서 정수 $k$의 최댓값은 $0$이다.",
    "questionPlan": {
      "reason": "유리함수가 제3사분면을 지나지 않도록 하는 $y$절편 부호 조건과 정수 최댓값을 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$k<-4$와 $-4<k\\le 0$에서 모두 제3사분면을 지나지 않음을 확인해 최댓값 $0$을 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "모든 사분면 통과 최솟값 대신 제3사분면 미통과 최댓값을 묻고 $k<-4$와 $-4<k\\le 0$ 구간을 함께 검증하게 하였다.",
    "primaryMethod": "점근선 $(2,2)$를 기준으로 $k+4$의 부호와 $y$절편 $\\frac{k}{-2}\\ge 0$ 조건을 확인한다.",
    "decisiveStep": "$k+4>0$일 때 $x<0$에서 $y<0$이 생기지 않을 조건이 $y(0)\\ge 0 \\iff k\\le 0$임을 밝히는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_QUADRANT_AVOID"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-111",
    "problemTypeKey": "PT_FUNCTION_GRAPH_QUADRANT",
    "templateKey": "TPL_FUNCTION_QUADRANT_DIRECT"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-05",
    "subUnitKey": "H15-SB-05-IRRATIONAL_GRAPH",
    "conceptClusterKey": "H15-SB-05-IRRATIONAL_GRAPH",
    "category": "무리함수의 그래프 성질",
    "tags": [
      "수학(하)",
      "무리함수",
      "평행이동",
      "사분면"
    ],
    "content": "함수 $y=-\\sqrt{2x+6}+3$에 대하여 보기에서 <b>옳은</b> 것만을 있는 대로 고른 것은? [3.9점]<div class=\"note-box\">ㄱ. 정의역은 $\\{x\\mid x\\ge -3\\}$, 치역은 $\\{y\\mid y\\le 3\\}$이다.<br>ㄴ. 함수 $y=\\sqrt{-2x}$의 그래프를 평행이동하여 겹쳐진다.<br>ㄷ. 그래프는 제$1, 2, 4$사분면을 지난다.</div>",
    "choices": [
      "ㄱ",
      "ㄷ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "③",
    "solution": "ㄱ. $2x+6\\ge 0$에서 $x\\ge -3$이고, $\\sqrt{2x+6}\\ge 0$이므로 $y=-\\sqrt{2x+6}+3\\le 3$이다. (참)\nㄴ. $y=-\\sqrt{2(x+3)}+3$은 $y=-\\sqrt{2x}$의 그래프를 평행이동한 것이며, $y=\\sqrt{-2x}$의 그래프와는 원점 대칭 후 평행이동 관계이므로 평행이동만으로는 겹쳐지지 않는다. (거짓)\nㄷ. 시작점 $(-3, 3)$은 제$2$사분면에 있고, $x=0$일 때 $y=-\\sqrt{6}+3 > 0$이므로 제$1$사분면을 지난다. 또한 $x$가 커질수록 $y$는 한없이 작아지므로 제$4$사분면을 지나며, $x\\in[-3, 0]$에서 $y>0$이므로 제$3$사분면은 지나지 않는다. 따라서 제$1, 2, 4$사분면을 지난다. (참)\n그러므로 옳은 것은 ㄱ, ㄷ이다.",
    "questionPlan": {
      "reason": "무리함수의 정의역·치역, 평행이동 원형 판별, 지나는 사분면을 종합적으로 판정하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "근호 앞과 $x$ 앞 부호를 확인해 ㄴ이 거짓임을 밝히고 시작점과 $y$절편으로 ㄱ, ㄷ이 참임을 확인한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근호 앞 음수 부호를 도입해 평행이동 원형 판별 함정(ㄴ)과 제$1,2,4$사분면 판정(ㄷ)을 결합하였다.",
    "primaryMethod": "표준형 $y=-\\sqrt{2(x+3)}+3$으로 정의역·치역·평행이동 원형과 $y$절편 부호를 판정한다.",
    "decisiveStep": "$y=\\sqrt{-2x}$와는 근호 안과 밖의 부호가 모두 달라 평행이동만으로 겹쳐지지 않음을 판별하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RADICAL_NONNEG"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-118",
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_GRAPH_ORDER_INTERVAL"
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
    "standardUnitKey": "H15-SB-05",
    "subUnitKey": "H15-SB-05-IRRATIONAL_GRAPH",
    "conceptClusterKey": "H15-SB-05-IRRATIONAL_GRAPH",
    "category": "무리·유리함수 영역의 격자점",
    "tags": [
      "수학(하)",
      "무리함수",
      "유리함수",
      "격자점"
    ],
    "content": "두 함수 $f(x)=\\sqrt{x+4}$, $g(x)=-\\dfrac{3x}{x+4}$의 그래프와 두 직선 $x=0$, $x=8$로 둘러싸인 영역의 내부 또는 그 경계에 포함되고 $x$좌표와 $y$좌표가 모두 정수인 점의 개수를 구하면? [4.2점]",
    "choices": [
      "$39$",
      "$37$",
      "$35$",
      "$41$",
      "$43$"
    ],
    "answer": "①",
    "solution": "$0\\le x\\le 8$인 정수 $x$에 대하여 $g(x) \\le y \\le f(x)$를 만족시키는 정수 $y$의 개수를 센다.\n• $x=0$: $0\\le y\\le 2$ ($3$개)\n• $x=1$: $-\\dfrac{3}{5}\\le y\\le \\sqrt{5} \\implies 0\\le y\\le 2$ ($3$개)\n• $x=2$: $-1\\le y\\le \\sqrt{6} \\implies -1\\le y\\le 2$ ($4$개)\n• $x=3$: $-\\dfrac{9}{7}\\le y\\le \\sqrt{7} \\implies -1\\le y\\le 2$ ($4$개)\n• $x=4$: $-\\dfrac{3}{2}\\le y\\le \\sqrt{8} \\implies -1\\le y\\le 2$ ($4$개)\n• $x=5$: $-\\dfrac{5}{3}\\le y\\le 3 \\implies -1\\le y\\le 3$ ($5$개)\n• $x=6$: $-\\dfrac{9}{5}\\le y\\le \\sqrt{10} \\implies -1\\le y\\le 3$ ($5$개)\n• $x=7$: $-\\dfrac{21}{11}\\le y\\le \\sqrt{11} \\implies -1\\le y\\le 3$ ($5$개)\n• $x=8$: $-2\\le y\\le \\sqrt{12} \\implies -2\\le y\\le 3$ ($6$개)\n따라서 구하는 점의 개수는 $3+3+4+4+4+5+5+5+6 = 39$이다.",
    "questionPlan": {
      "reason": "무리함수와 유리함수 사이 영역($0\\le x\\le 8$)에 속하는 정수 좌표 점의 개수를 세는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$x=0$부터 $8$까지 각 $x$에서의 $y$ 하한과 상한 정수 범위를 구해 합산한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "경계 $x=8$에서 $g(8)=-2$가 정확히 정수 경계에 걸리도록 설계해 등호 포함 여부 실수를 점검하게 하였다.",
    "primaryMethod": "정수 $x=0, 1, \\cdots, 8$마다 $g(x)\\le y\\le f(x)$를 만족시키는 정수 $y$의 개수를 세어 더한다.",
    "decisiveStep": "$x=2$에서 $g(2)=-1$, $x=8$에서 $g(8)=-2$ 등 정수 경계값을 정확히 포함해 합산하는 단계이다.",
    "crossConceptKeys": [
      "CC_RATIONAL_IRRATIONAL_MIX"
    ],
    "conditionKeys": [
      "COND_INTEGER_POINT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-117",
    "problemTypeKey": "PT_DOMAIN_RANGE_SURJECTIVITY",
    "templateKey": "TPL_FUNCTION_DOMAIN_RANGE_DIRECT"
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
    "standardUnitKey": "H15-SB-06",
    "subUnitKey": "H15-SB-06-COUNTING_PRINCIPLE",
    "conceptClusterKey": "H15-SB-06-COUNTING_PRINCIPLE",
    "category": "합의 법칙과 곱의 법칙",
    "tags": [
      "수학(하)",
      "경우의 수",
      "합의 법칙",
      "곱의 법칙"
    ],
    "content": "다음 그림과 같은 등산로가 있다.<br><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 155\" width=\"360\" height=\"155\" style=\"display:block;margin:10px auto;background:#fff;\"><path d=\"M 45 75 Q 112 30 180 75\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.6\"/><path d=\"M 45 75 Q 112 58 180 75\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.6\"/><path d=\"M 45 75 Q 112 92 180 75\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.6\"/><path d=\"M 45 75 Q 112 120 180 75\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.6\"/><path d=\"M 180 75 Q 247 40 315 75\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.6\"/><line x1=\"180\" y1=\"75\" x2=\"315\" y2=\"75\" stroke=\"#111\" stroke-width=\"1.6\"/><path d=\"M 180 75 Q 247 110 315 75\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.6\"/><path d=\"M 45 75 Q 180 -10 315 75\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.6\"/><path d=\"M 45 75 Q 180 160 315 75\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.6\"/><circle cx=\"45\" cy=\"75\" r=\"5\" fill=\"#111\"/><circle cx=\"180\" cy=\"75\" r=\"5\" fill=\"#111\"/><circle cx=\"315\" cy=\"75\" r=\"5\" fill=\"#111\"/><text x=\"18\" y=\"102\" font-size=\"12\" font-weight=\"bold\" fill=\"#111\">등산로 입구</text><text x=\"167\" y=\"102\" font-size=\"12\" font-weight=\"bold\" fill=\"#111\">폭포</text><text x=\"292\" y=\"102\" font-size=\"12\" font-weight=\"bold\" fill=\"#111\">산의 정상</text></svg><div class=\"note-box\">가. 등산로 입구에서 출발하여 산의 정상까지 가는 모든 방법의 수는 $P$이다.<br>나. 등산로 입구에서 폭포까지 또는 폭포에서 산의 정상까지 가는 모든 방법의 수는 $Q$이다.</div>이때, $P+Q$의 값을 구하면? (단, 같은 지점은 두 번 지나지 않는다.) [3.7점]",
    "choices": [
      "$17$",
      "$19$",
      "$20$",
      "$21$",
      "$23$"
    ],
    "answer": "④",
    "solution": "그림에서 등산로 입구에서 폭포까지 가는 길은 $4$가지, 폭포에서 산의 정상까지 가는 길은 $3$가지, 등산로 입구에서 폭포를 거치지 않고 산의 정상까지 바로 가는 길은 $2$가지이다.\n(가) 입구에서 출발하여 정상까지 가는 경우의 수는\n• 폭포를 거치는 경우: $4\\times 3 = 12$가지\n• 바로 가는 경우: $2$가지\n이므로 $P = 12 + 2 = 14$이다.\n(나) 입구에서 폭포까지 또는 폭포에서 정상까지 가는 방법의 수는 $Q = 4 + 3 = 7$이다.\n따라서 $P + Q = 14 + 7 = 21$이다.",
    "questionPlan": {
      "reason": "직행 경로 2개가 포함된 등산로 그림을 보고 합의 법칙과 곱의 법칙을 적용해 $P+Q$를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "폭포 경유 $4\\times 3$에 직행 $2$가지를 더해 $P=14$를 구하고 $Q=4+3=7$을 합산한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "SVG 등산로 그림에 직행 경로 $2$가지를 추가해 폭포 경유($4\\times 3$)와 직행($2$)을 합의 법칙으로 결합하도록 진화시켰다.",
    "primaryMethod": "폭포 경유 경로의 수 $4\\times 3$과 직행 경로의 수 $2$를 더해 $P$를 구하고 $Q=4+3$을 더한다.",
    "decisiveStep": "$P = 4\\times 3 + 2 = 14$에서 직행 경로 $2$가지를 빠뜨리지 않는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NO_REVISIT"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-123",
    "problemTypeKey": "PT_H1_COUNTING_PRINCIPLE_GENERAL",
    "templateKey": "TPL_H1_COUNTING_DIRECT_CASE"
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
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-06",
    "subUnitKey": "H15-SB-06-COUNTING_PRINCIPLE",
    "conceptClusterKey": "H15-SB-06-COUNTING_PRINCIPLE",
    "category": "경우의 수 종합",
    "tags": [
      "수학(하)",
      "순서쌍",
      "정수만들기",
      "조합"
    ],
    "content": "다음 보기에서 $P+Q+R$의 값을 구하면? [3.9점]<div class=\"note-box\">ㄱ. $x, y$가 자연수일 때, 부등식 $x+2y\\le 7$을 만족시키는 순서쌍 $(x, y)$의 개수는 $P$이다.<br>ㄴ. $5$개의 숫자 $0, 1, 2, 3, 4$ 중에서 서로 다른 $3$개를 택하여 세 자리 자연수를 만들 때, 짝수의 개수는 $Q$이다.<br>ㄷ. 서로 다른 사탕 $6$개 중에서, 순서를 생각하지 않고 $3$개를 택하는 모든 경우의 수는 $R$이다.</div>",
    "choices": [
      "$55$",
      "$57$",
      "$58$",
      "$61$",
      "$59$"
    ],
    "answer": "⑤",
    "solution": "ㄱ. 자연수 $y$에 따라 $x+2y\\le 7$을 만족시키는 자연수 $x$를 세면\n• $y=1$: $x\\le 5$ ($5$개)\n• $y=2$: $x\\le 3$ ($3$개)\n• $y=3$: $x\\le 1$ ($1$개)\n이므로 $P = 5+3+1 = 9$이다.\nㄴ. 세 자리 짝수의 일의 자리 숫자는 $0, 2, 4$ 중 하나이다.\n• 일의 자리가 $0$인 경우: 백의 자리 $4$가지, 십의 자리 $3$가지 $\\implies 4\\times 3 = 12$개\n• 일의 자리가 $2$ 또는 $4$인 경우($2$가지): 백의 자리는 $0$을 제외한 $3$가지, 십의 자리는 남은 $3$가지 $\\implies 2\\times 3\\times 3 = 18$개\n이므로 $Q = 12+18 = 30$이다.\nㄷ. $R = {}_6C_3 = \\dfrac{6\\times 5\\times 4}{3\\times 2\\times 1} = 20$이다.\n따라서 $P+Q+R = 9+30+20 = 59$이다.",
    "questionPlan": {
      "reason": "부등식 순서쌍, 0 포함 세 자리 짝수, 조합 3가지 경우의 수를 각각 구해 합산하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$P=9$, $0$을 일의 자리에서 분리한 $Q=30$, ${}_6C_3=20$을 더해 $59$를 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "계수 $2$가 있는 부등식 $x+2y\\le 7$과 $0$을 포함한 세 자리 짝수 만들기로 분류 조건을 강화하였다.",
    "primaryMethod": "계수가 큰 $y$를 기준으로 순서쌍을 세고, 일의 자리가 $0$인지 아닌지로 짝수를 분류한다.",
    "decisiveStep": "일의 자리가 $2$ 또는 $4$일 때 백의 자리에 $0$이 올 수 없음을 반영해 $2\\times 3\\times 3=18$을 구하는 단계이다.",
    "crossConceptKeys": [
      "CC_PERM_COMB_MIX"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER",
      "COND_EVEN_NUMBER"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-122",
    "problemTypeKey": "PT_H1_COUNTING_PRINCIPLE_GENERAL",
    "templateKey": "TPL_H1_COUNTING_DIRECT_CASE"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-08",
    "subUnitKey": "H15-SB-08-COMBINATION_APPLICATION",
    "conceptClusterKey": "H15-SB-08-COMBINATION_APPLICATION",
    "category": "적어도 조건이 있는 조합",
    "tags": [
      "수학(하)",
      "조합",
      "여사건"
    ],
    "content": "수리탐구반 학생 $8$명, 과학탐구반 학생 $5$명이 있다. 이 중에서 각 반에서 적어도 $1$명씩 포함하여 대표 학생 $3$명을 뽑는 모든 경우의 수는? [3.8점]",
    "choices": [
      "$220$",
      "$230$",
      "$240$",
      "$250$",
      "$286$"
    ],
    "answer": "①",
    "solution": "전체 $13$명 중에서 $3$명을 뽑는 경우의 수는 ${}_{13}C_3 = \\dfrac{13\\times 12\\times 11}{3\\times 2\\times 1} = 286$이다.\n수리탐구반에서만 $3$명을 뽑는 경우는 ${}_8C_3 = 56$가지, 과학탐구반에서만 $3$명을 뽑는 경우는 ${}_5C_3 = 10$가지이다.\n따라서 각 반에서 적어도 $1$명씩 포함하여 뽑는 경우의 수는 $286 - (56 + 10) = 220$이다.",
    "questionPlan": {
      "reason": "두 동아리에서 각 반 최소 1명씩 포함해 대표 3명을 뽑는 여사건 조합 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "전체 ${}_{13}C_3$에서 한 반에서만 $3$명 뽑는 ${}_8C_3+{}_5C_3$을 빼서 $220$을 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 ${}_nC_3$ 계산에서 '각 반에서 적어도 1명씩 포함' 조건을 추가해 여사건 조합을 적용하게 하였다.",
    "primaryMethod": "전체 경우의 수 ${}_{13}C_3$에서 한 반에서만 $3$명을 뽑는 경우를 뺀다.",
    "decisiveStep": "${}_8C_3 + {}_5C_3 = 66$을 전체 $286$에서 빼는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_AT_LEAST_ONE"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-130",
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
    "templateKey": "TPL_COMBINATION_SELECTION"
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-07",
    "subUnitKey": "H15-SB-07-PERMUTATION_BASIC",
    "conceptClusterKey": "H15-SB-07-PERMUTATION_BASIC",
    "category": "순열과 조합의 성질",
    "tags": [
      "수학(하)",
      "순열",
      "조합",
      "항등식"
    ],
    "content": "다음 (가), (나)의 등식에서 $M-N$의 값을 구하면? [3.8점]<div class=\"note-box\">(가) ${}_{30}P_8 = M\\times {}_{29}P_7$<br>(나) $18\\times {}_{17}C_7 = N\\times {}_{18}C_8$</div>",
    "choices": [
      "$12$",
      "$18$",
      "$20$",
      "$22$",
      "$24$"
    ],
    "answer": "④",
    "solution": "(가) ${}_{30}P_8 = 30\\times 29\\times\\cdots\\times 23 = 30\\times {}_{29}P_7$이므로 $M=30$이다.\n(나) $r\\times {}_nC_r = n\\times {}_{n-1}C_{r-1}$의 성질에 의하여 $8\\times {}_{18}C_8 = 18\\times {}_{17}C_7$이므로 $N=8$이다.\n따라서 $M-N = 30-8 = 22$이다.",
    "questionPlan": {
      "reason": "순열과 조합의 기본 항등식에서 미정계수 $M, N$을 구해 $M-N$을 계산하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "${}_nP_r = n\\cdot {}_{n-1}P_{r-1}$과 $r\\cdot {}_nC_r = n\\cdot {}_{n-1}C_{r-1}$로 $M=30, N=8$을 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "(나)에서 미지수 $N$을 $r$ 자리($8$)에 두어 $r\\cdot {}_nC_r = n\\cdot {}_{n-1}C_{r-1}$ 공식을 정확히 적용하게 하였다.",
    "primaryMethod": "순열의 성질 ${}_nP_r = n\\cdot {}_{n-1}P_{r-1}$과 조합의 성질 $r\\cdot {}_nC_r = n\\cdot {}_{n-1}C_{r-1}$을 적용한다.",
    "decisiveStep": "$18\\times {}_{17}C_7 = 8\\times {}_{18}C_8$에서 $N=8$을 구하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-124",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-08",
    "subUnitKey": "H15-SB-08-COMBINATION_APPLICATION",
    "conceptClusterKey": "H15-SB-08-COMBINATION_APPLICATION",
    "category": "같은 것이 포함된 선택",
    "tags": [
      "수학(하)",
      "조합",
      "분류"
    ],
    "content": "서로 다른 색의 볼펜 $8$자루와 서로 구별하지 않는 같은 색의 형광펜 $3$자루가 있다. 이 $11$자루 중에서 $4$자루를 택하여 한 학생에게 줄 때, 형광펜은 짝수 자루만 주도록 택하는 모든 경우의 수는? [3.9점]",
    "choices": [
      "$70$",
      "$98$",
      "$112$",
      "$126$",
      "$154$"
    ],
    "answer": "②",
    "solution": "형광펜 $3$자루는 모두 같은 색이므로 택하는 형광펜의 개수가 같으면 구별되지 않는다.\n형광펜을 짝수 자루($0$자루 또는 $2$자루) 택하는 경우로 나누면\n(i) 형광펜 $0$자루, 볼펜 $4$자루를 택하는 경우: ${}_8C_4 = \\dfrac{8\\times 7\\times 6\\times 5}{4\\times 3\\times 2\\times 1} = 70$가지\n(ii) 형광펜 $2$자루, 볼펜 $2$자루를 택하는 경우: ${}_8C_2 = \\dfrac{8\\times 7}{2\\times 1} = 28$가지\n따라서 구하는 모든 경우의 수는 $70+28 = 98$이다.",
    "questionPlan": {
      "reason": "서로 다른 볼펜과 같은 색 형광펜 중 형광펜을 짝수 개만 고르는 경우의 수를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "형광펜을 $0$자루 또는 $2$자루 고르는 두 경우로 나누어 ${}_8C_4+{}_8C_2=98$을 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "같은 색 물품을 3자루로 늘리고 '짝수 자루만 선택' 조건을 주어 $0$자루와 $2$자루 선택을 구분하게 하였다.",
    "primaryMethod": "같은 색 형광펜의 개수를 $0$개와 $2$개로 분류해 나머지 서로 다른 볼펜에서 조합으로 뽑는다.",
    "decisiveStep": "같은 색 형광펜을 고르는 방법은 개수만 정하면 $1$가지씩임을 이용해 ${}_8C_4+{}_8C_2$를 구하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_EVEN_COUNT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-130",
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
    "templateKey": "TPL_COMBINATION_SELECTION"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-08",
    "subUnitKey": "H15-SB-08-COMBINATION_APPLICATION",
    "conceptClusterKey": "H15-SB-08-COMBINATION_APPLICATION",
    "category": "여사건과 조합 방정식",
    "tags": [
      "수학(하)",
      "조합",
      "여사건"
    ],
    "content": "남학생과 여학생을 합하여 모두 $12$명인 동아리에서 대표 $3$명을 뽑을 때, 남학생과 여학생이 각각 적어도 $1$명씩 포함되는 경우의 수가 $160$이다. 여학생 수가 남학생 수보다 많을 때, 이 동아리의 남학생 수는? [4점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "③",
    "solution": "전체 $12$명 중에서 $3$명을 뽑는 경우의 수는 ${}_{12}C_3 = \\dfrac{12\\times 11\\times 10}{3\\times 2\\times 1} = 220$이다.\n남학생을 $m$명($m<6$)이라 하면 여학생은 $(12-m)$명이다.\n남학생과 여학생이 각각 적어도 $1$명씩 포함되는 경우의 수는 전체에서 모두 남학생 또는 모두 여학생인 경우를 뺀 것이므로\n${}_mC_3 + {}_{12-m}C_3 = 220 - 160 = 60$이다.\n$m=5$이면 ${}_5C_3+{}_7C_3 = 10+35=45$, $m=4$이면 ${}_4C_3+{}_8C_3 = 4+56=60$, $m=3$이면 ${}_3C_3+{}_9C_3 = 1+84=85$이다.\n따라서 남학생 수는 $4$명이다.",
    "questionPlan": {
      "reason": "남녀 각각 최소 1명 포함 조합의 수로부터 동아리 남학생 수를 역산하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "여사건 합 ${}_mC_3+{}_{12-m}C_3=60$을 세워 $m<6$ 조건에서 $m=4$를 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 여학생 최소 1명 조건에서 '남녀 각각 적어도 1명씩 포함'으로 확장하고 대소 조건 $m<6$으로 유일해를 확정하게 하였다.",
    "primaryMethod": "여사건으로 ${}_mC_3+{}_{12-m}C_3=220-160=60$을 세운 뒤 $m<6$ 범위에서 $m$을 찾는다.",
    "decisiveStep": "모두 남학생 또는 모두 여학생을 뽑는 경우가 $60$가지임을 구해 $m=4$를 찾는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_AT_LEAST_ONE"
    ],
    "integrationPattern": "TWO_STEP_CHAIN",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-130",
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
    "templateKey": "TPL_COMBINATION_SELECTION"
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
    "variationType": "ADVANCED",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-05",
    "subUnitKey": "H15-SB-05-IRRATIONAL_BASIC",
    "conceptClusterKey": "H15-SB-05-IRRATIONAL_BASIC",
    "category": "두 무리함수의 교점",
    "tags": [
      "수학(하)",
      "무리함수",
      "대칭성",
      "교점"
    ],
    "content": "좌표평면 위의 두 곡선 $y=-\\sqrt{kx+5k}+10$, $y=\\sqrt{-kx+5k}-10$이 서로 다른 두 점에서 만나도록 하는 실수 $k$의 최댓값을 구하면? (단, $k$는 $0$이 아닌 실수이다.) [4.2점]",
    "choices": [
      "$32$",
      "$36$",
      "$40$",
      "$44$",
      "$48$"
    ],
    "answer": "③",
    "solution": "두 곡선을 $C_1: y=-\\sqrt{k(x+5)}+10$, $C_2: y=\\sqrt{-k(x-5)}-10$이라 하자.\n$k<0$이면 $C_1$의 정의역은 $x\\le -5$, $C_2$의 정의역은 $x\\ge 5$이므로 두 정의역이 겹치지 않아 만나지 않는다. 따라서 $k>0$이어야 한다.\n$k>0$일 때 $C_1$은 시작점 $(-5, 10)$에서 오른쪽 아래로 감소하고, $C_2$는 시작점 $(5, -10)$에서 왼쪽 위로 증가한다.\n두 곡선은 서로 원점에 대하여 대칭이며 $-5\\le x\\le 5$에서 만날 수 있다.\n$C_1$과 $C_2$가 서로 다른 두 점에서 만나려면 $C_1$의 시작점 $(-5, 10)$에서의 $C_2$의 함숫값이 $10$ 이하이어야 한다(이때 대칭성에 의해 $x=5$에서도 $C_1(5) \\ge -10 = C_2(5)$가 되어 두 점에서 만난다).\n즉, $\\sqrt{-k(-5)+5k}-10 \\le 10 \\implies \\sqrt{10k} \\le 20 \\implies 10k \\le 400 \\implies k \\le 40$이다.\n따라서 구하는 $k$의 최댓값은 $40$이다.",
    "questionPlan": {
      "reason": "원점 대칭인 두 무리함수의 그래프가 서로 다른 두 점에서 만나기 위한 $k$의 최댓값을 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$k>0$과 원점 대칭성을 파악한 뒤 시작점 $x=-5$에서의 대소 비교로 $k\\le 40$을 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원점 대칭인 두 무리곡선 $y=-\\sqrt{k(x+5)}+10$과 $y=\\sqrt{-k(x-5)}-10$의 정의역 겹침과 끝점 통과 경계($k=40$)를 추론하게 하였다.",
    "primaryMethod": "$k<0$을 배제한 뒤 원점 대칭인 두 무리곡선이 시작점 $x=-5$에서 교차할 경계 조건을 세운다.",
    "decisiveStep": "$\\sqrt{10k}-10 \\le 10$에서 경계값 $k=40$을 구하는 단계이다.",
    "crossConceptKeys": [
      "CC_ORIGIN_SYMMETRY"
    ],
    "conditionKeys": [
      "COND_TWO_INTERSECTIONS",
      "COND_DOMAIN_OVERLAP"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-121",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS"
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
    "standardUnitKey": "H15-SB-07",
    "subUnitKey": "H15-SB-07-PERMUTATION_RESTRICTED",
    "conceptClusterKey": "H15-SB-07-PERMUTATION_RESTRICTED",
    "category": "이웃 제한 좌석 배정",
    "tags": [
      "수학(하)",
      "순열",
      "이웃 제한"
    ],
    "content": "그림과 같이 세 분단, 세 줄의 좌석에 다음 조건 (가), (나)를 모두 만족시키도록 <b>남학생 $3$명과 여학생 $3$명</b>의 좌석을 배정하는 모든 경우의 수를 구하면? [4.3점]<br><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 260 155\" width=\"260\" height=\"155\" style=\"display:block;margin:10px auto;background:#fff;\"><text x=\"68\" y=\"18\" font-size=\"11\" fill=\"#222\">1분단</text><text x=\"128\" y=\"18\" font-size=\"11\" fill=\"#222\">2분단</text><text x=\"188\" y=\"18\" font-size=\"11\" fill=\"#222\">3분단</text><text x=\"10\" y=\"48\" font-size=\"11\" fill=\"#222\">1째 줄</text><text x=\"10\" y=\"88\" font-size=\"11\" fill=\"#222\">2째 줄</text><text x=\"10\" y=\"128\" font-size=\"11\" fill=\"#222\">3째 줄</text><rect x=\"55\" y=\"26\" width=\"54\" height=\"36\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"1.5\"/><rect x=\"115\" y=\"26\" width=\"54\" height=\"36\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"1.5\"/><rect x=\"175\" y=\"26\" width=\"54\" height=\"36\" fill=\"#e5e5e5\" stroke=\"#111\" stroke-width=\"1.5\"/><text x=\"190\" y=\"49\" font-size=\"12\" font-weight=\"bold\" fill=\"#333\">공석</text><rect x=\"55\" y=\"66\" width=\"54\" height=\"36\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"1.5\"/><rect x=\"115\" y=\"66\" width=\"54\" height=\"36\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"1.5\"/><rect x=\"175\" y=\"66\" width=\"54\" height=\"36\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"1.5\"/><rect x=\"55\" y=\"106\" width=\"54\" height=\"36\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"1.5\"/><rect x=\"115\" y=\"106\" width=\"54\" height=\"36\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"1.5\"/><rect x=\"175\" y=\"106\" width=\"54\" height=\"36\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"1.5\"/></svg><div class=\"note-box\">(가) 같은 줄에서는 남학생과 여학생이 서로 이웃하지 않도록 배정한다.<br>(나) $3$분단의 첫째 줄은 공석이다.</div>",
    "choices": [
      "$1944$",
      "$2088$",
      "$2160$",
      "$2232$",
      "$2376$"
    ],
    "answer": "④",
    "solution": "배정 가능한 좌석은 첫째 줄 $2$칸, 둘째 줄 $3$칸, 셋째 줄 $3$칸으로 총 $8$칸이다.\n(i) 남학생과 여학생이 같은 줄에 함께 앉는 경우가 없는 경우:\n• 남학생 $3$명이 한 줄(둘째 줄 또는 셋째 줄, $2$가지)에 모두 앉는 경우: 남학생 배열 $3!=6$가지, 여학생 $3$명은 남은 $5$칸에 자유롭게 배정 ${}_5P_3=60$가지 $\\implies 2\\times 6\\times 60 = 720$가지.\n• 여학생 $3$명이 한 줄(둘째 줄 또는 셋째 줄, $2$가지)에 모두 앉는 경우: 마찬가지로 $2\\times 6\\times 60 = 720$가지.\n• 이 중 남학생이 둘째 줄에 $3$명, 여학생이 셋째 줄에 $3$명(또는 그 반대) 앉는 경우는 두 번 세어졌으므로 $2\\times 3!\\times 3! = 72$가지를 뺀다.\n따라서 이 경우는 $720+720-72 = 1368$가지이다.\n(ii) 남학생과 여학생이 같은 줄에 함께 앉는 줄이 있는 경우:\n$3$칸짜리 줄에서 남학생과 여학생이 이웃하지 않고 함께 앉으려면 양 끝에 남학생 $1$명, 여학생 $1$명이 앉고 가운데가 공석이어야 한다. 만약 둘째 줄과 셋째 줄 모두에 남학생 $1$명, 여학생 $1$명이 앉으면 남은 남학생 $1$명, 여학생 $1$명이 $2$칸짜리 첫째 줄에 이웃하게 되어 모순이다. 따라서 남녀가 함께 앉는 줄은 둘째 줄 또는 셋째 줄 중 정확히 $1$곳($2$가지)이다.\n그 줄에 남학생 $1$명($3$가지), 여학생 $1$명($3$가지)을 양 끝에 배치하는 방법은 $2$가지이므로 $3\\times 3\\times 2 = 18$가지이다.\n남은 남학생 $2$명과 여학생 $2$명은 남은 $2$칸짜리 줄과 $3$칸짜리 줄에 각각 한 성별씩 들어가야 하므로 $2\\times 2!\\times {}_3P_2 = 2\\times 2\\times 6 = 24$가지이다.\n따라서 이 경우는 $2\\times 18\\times 24 = 864$가지이다.\n그러므로 구하는 모든 경우의 수는 $1368+864 = 2232$이다.",
    "questionPlan": {
      "reason": "3x3 격자 좌석(1개 공석)에 남학생 3명, 여학생 3명을 같은 줄 비이웃 조건으로 배정하는 고난도 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "같은 줄 혼석 유무로 나누어 (i) $1368$가지와 (ii) $864$가지를 구해 $2232$를 도출한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "남녀 $3$명씩 총 $6$명 배정으로 인원을 늘려 한 줄 혼석과 비혼석 구조의 포함배제($720+720-72$)를 모두 사용하게 하였다.",
    "primaryMethod": "남녀가 같은 줄에 함께 앉는 줄이 있는지 여부로 나누고 비혼석 경우는 포함배제로 센다.",
    "decisiveStep": "혼석 줄이 최대 $1$개만 가능함을 밝히고 비혼석 중복 $72$가지를 빼서 $1368+864=2232$를 구하는 단계이다.",
    "crossConceptKeys": [
      "CC_PERM_COMB_MIX"
    ],
    "conditionKeys": [
      "COND_NON_ADJACENT",
      "COND_EMPTY_SEAT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-125",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4.4,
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
    "category": "구간별 무리·유리함수의 치역과 방정식",
    "tags": [
      "수학(하)",
      "무리함수",
      "유리함수",
      "절댓값"
    ],
    "content": "실수 전체의 집합에서 정의된 함수 $f(x)$가 다음과 같다.<br>$f(x)=\\begin{cases}-\\sqrt{x+b}+6&(x\\ge 1)\\\\\\dfrac{2x+a}{x-2}&(x<1)\\end{cases}$<br>실수 $t$에 대하여 방정식 $f(x)=t$의 실근의 개수를 $g(t)$라 할 때, 두 함수 $f(x)$, $g(t)$가 다음 조건 (가), (나)를 모두 만족시킨다.<div class=\"note-box\">(가) 함수 $f(x)$의 치역은 $\\{y\\mid y\\le 4\\}$이다.<br>(나) $t\\le 2$인 모든 실수 $t$에 대하여 $g(t)=1$이다.</div>실수 $a$의 값이 최소일 때, 방정식 $|f(x)|=3$의 모든 실근의 합을 구하면? (단, $b$는 상수이다.) [4.4점]",
    "choices": [
      "$72$",
      "$78$",
      "$80$",
      "$82$",
      "$84$"
    ],
    "answer": "⑤",
    "solution": "$x\\ge 1$에서 $f(x)=-\\sqrt{x+b}+6$은 감소함수이므로 치역은 $\\{y\\mid y\\le 6-\\sqrt{1+b}\\}$이다.\n$x<1$에서 $f(x)=\\dfrac{2(x-2)+a+4}{x-2}=\\dfrac{a+4}{x-2}+2$이다.\n만약 $a+4>0$이면 $x<1$에서 $f(x)<2$가 되어 $t\\le 2$인 어떤 $t$에 대하여 $g(t)\\ge 2$가 되므로 조건 (나)에 모순이다.\n따라서 $a+4\\le 0$이어야 하고, 이때 $x<1$에서 $f(x)$의 치역은 $a+4=0$일 때 $\\{2\\}$, $a+4<0$일 때 $\\{y\\mid 2<y<-a-2\\}$이다.\n한편 $x<1$의 치역은 $4$를 포함할 수 없으므로 조건 (가)의 치역 $\\{y\\mid y\\le 4\\}$를 만족시키려면 $6-\\sqrt{1+b}=4$이어야 한다. 따라서 $\\sqrt{1+b}=2 \\implies b=3$이다.\n또한 $x<1$의 치역이 $4$를 넘지 않으려면 $-a-2\\le 4 \\implies a\\ge -6$이어야 하므로 $a$의 최솟값은 $-6$이다.\n$a=-6$, $b=3$일 때 $|f(x)|=3$, 즉 $f(x)=3$ 또는 $f(x)=-3$의 실근을 구하면\n• $x\\ge 1$: $-\\sqrt{x+3}+6=3 \\implies \\sqrt{x+3}=3 \\implies x=6$, $-\\sqrt{x+3}+6=-3 \\implies \\sqrt{x+3}=9 \\implies x=78$\n• $x<1$: $\\dfrac{2x-6}{x-2}=3 \\implies 2x-6=3x-6 \\implies x=0$ ($\\dfrac{2x-6}{x-2}=-3$은 치역 $(2,4)$에 속하지 않으므로 해 없음)\n따라서 모든 실근의 합은 $6+78+0 = 84$이다.",
    "questionPlan": {
      "reason": "구간별 무리·유리함수의 치역과 수평선 교점 개수 조건으로부터 $a, b$를 정하고 $|f(x)|=3$의 실근의 합을 구하는 최고난도 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "(나)로 $a+4\\le 0$, (가)로 $b=3$과 $a\\ge -6$을 도출해 $f(x)=\\pm 3$의 해 $6, 78, 0$을 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점근선과 치역 경계 분석으로 $a+4\\le 0$과 $b=3$, $a_{\\min}=-6$을 모두 추론한 뒤 절댓값 방정식의 세 실근을 구하는 최고난도 문항이다.",
    "primaryMethod": "유리함수 구간의 치역을 $a+4$의 부호로 분류해 $g(t)=1$ 조건에 모순되지 않는 $a$의 최솟값을 찾는다.",
    "decisiveStep": "$x<1$의 열린 치역이 $4$를 포함하지 못하므로 $x\\ge 1$의 최댓값 $6-\\sqrt{1+b}=4$가 강제됨을 밝히는 단계이다.",
    "crossConceptKeys": [
      "CC_RATIONAL_IRRATIONAL_MIX"
    ],
    "conditionKeys": [
      "COND_RANGE_EQ",
      "COND_EXACT_COUNT"
    ],
    "integrationPattern": "DEDUCTIVE_ELIMINATION",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-101",
    "problemTypeKey": "PT_DOMAIN_RANGE_SURJECTIVITY",
    "templateKey": "TPL_DOMAIN_CODOMAIN_RANGE_CONDITION"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 4,
    "questionType": "단답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-FUNCTION_RELATION",
    "conceptClusterKey": "H15-SB-03-FUNCTION_RELATION",
    "category": "구간별 함수의 일대일대응",
    "tags": [
      "수학(하)",
      "일대일대응",
      "구간별 함수"
    ],
    "content": "[단답형 1] 실수 전체의 집합에서 정의된 함수<br>$f(x)=\\begin{cases}(a+3)(x-1)+2&(x\\ge 1)\\\\ (7-a)(x-1)+2&(x<1)\\end{cases}$<br>가 일대일대응이 되도록 하는 정수 $a$의 개수를 구하여 단답형 답안지에 적으시오. [4점] (부분점수 없음)",
    "choices": [],
    "answer": "9",
    "solution": "두 직선은 모두 점 $(1, 2)$를 지난다.\n실수 전체의 집합에서 일대일대응이 되려면 $x\\ge 1$과 $x<1$에서의 두 직선의 기울기의 부호가 같아야 한다(모두 양수 또는 모두 음수).\n즉, $(a+3)(7-a) > 0 \\implies (a+3)(a-7) < 0 \\implies -3 < a < 7$이다.\n따라서 정수 $a$는 $-2, -1, 0, 1, 2, 3, 4, 5, 6$으로 모두 $9$개이다.",
    "questionPlan": {
      "reason": "경계가 $x=1$인 구간별 일차함수가 일대일대응이 되도록 하는 정수 $a$의 개수를 구하는 단답형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "두 반직선이 $(1, 2)$에서 만나므로 두 기울기의 곱 $(a+3)(7-a)>0$을 풀어 정수 개수를 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분할점을 원점 $x=0$에서 $x=1$로 이동시켜 $(1,2)$ 연결과 두 기울기 동부호 조건을 확인하게 하였다.",
    "primaryMethod": "경계점 $(1, 2)$에서 연속인 두 반직선의 기울기 곱이 양수라는 부등식 $(a+3)(7-a)>0$을 푼다.",
    "decisiveStep": "$-3<a<7$을 만족시키는 정수 $a$의 개수가 $9$개임을 구하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_BIJECTION"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-106",
    "problemTypeKey": "PT_ONE_TO_ONE_BIJECTION",
    "templateKey": "TPL_BIJECTION_JUDGMENT_CONDITION"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 4,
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
    "category": "조건을 만족시키는 함수의 개수",
    "tags": [
      "수학(하)",
      "함수의 개수",
      "치역"
    ],
    "content": "[단답형 2] 집합 $X=\\{-1, 0, 1, 2\\}$에 대하여 함수 $f:X\\to X$ 중 다음 조건 (가), (나)를 모두 만족시키는 함수 $f$의 개수를 구하여 단답형 답안지에 적으시오. [4점] (부분점수 없음)<div class=\"note-box\">(가) 집합 $X$의 임의의 서로 다른 두 원소 $x_1, x_2$에 대하여 $x_1x_2\\ne 0$이면 $f(x_1)f(x_2)=0$이다.<br>(나) 함수 $f$의 치역의 원소의 개수는 $3$ 이상이다.</div>",
    "choices": [],
    "answer": "18",
    "solution": "조건 (가)에서 $0$이 아닌 서로 다른 두 원소 $x_1, x_2\\in\\{-1, 1, 2\\}$에 대하여 $f(x_1)f(x_2)=0$이므로, $\\{-1, 1, 2\\}$의 원소 중 함숫값이 $0$이 아닌 원소는 많아야 $1$개이다.\n만약 $\\{-1, 1, 2\\}$의 세 원소의 함숫값이 모두 $0$이면 치역의 원소는 $0$과 $f(0)$뿐이므로 치역의 원소의 개수는 최대 $2$개가 되어 조건 (나)에 모순이다.\n따라서 $\\{-1, 1, 2\\}$ 중 정확히 $1$개의 원소만 $0$이 아닌 함숫값 $a$를 가지고, 나머지 $2$개의 원소는 $0$으로 대응되어야 한다.\n• $0$이 아닌 함숫값을 갖는 원소를 택하는 방법: $3$가지\n• 그 원소의 함숫값 $a\\in\\{-1, 1, 2\\}$를 정하는 방법: $3$가지\n이때 치역은 이미 $0$과 $a$를 포함하고 있으므로, 치역의 원소의 개수가 $3$ 이상(정확히 $3$개)이 되려면 $f(0)$은 $X\\setminus\\{0, a\\}$의 원소 중 하나여야 한다($2$가지).\n따라서 구하는 함수 $f$의 개수는 $3\\times 3\\times 2 = 18$이다.",
    "questionPlan": {
      "reason": "음수를 포함한 집합 $X=\\{-1,0,1,2\\}$에서 곱 조건과 치역 크기 $\\ge 3$을 만족시키는 함수의 개수를 구하는 단답형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$\\{-1,1,2\\}$ 중 정확히 $1$개만 $0$이 아닌 값으로 가고 $f(0)$이 나머지 $2$개 값 중 하나를 택함을 보여 $3\\times 3\\times 2=18$을 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수 원소 $-1$을 포함한 집합에서 치역 원소 개수 조건을 $3$ 이상으로 높여 유일한 구조($0$, $a$, $f(0)$)만 가능함을 추론하게 하였다.",
    "primaryMethod": "$\\{-1,1,2\\}$ 중 $0$이 아닌 함숫값을 갖는 원소가 최대 $1$개임을 파악하고 치역 크기 $3$ 조건으로 경우를 센다.",
    "decisiveStep": "모두 $0$으로 가면 치역이 최대 $2$개라 불가능하므로 정확히 $1$개만 $0$이 아닌 값으로 가고 $f(0)$이 제$3$의 원소여야 함을 도출하는 단계이다.",
    "crossConceptKeys": [
      "CC_FUNC_COUNTING"
    ],
    "conditionKeys": [
      "COND_ZERO_PRODUCT",
      "COND_RANGE_SIZE"
    ],
    "integrationPattern": "DEDUCTIVE_ELIMINATION",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-101",
    "problemTypeKey": "PT_DOMAIN_RANGE_SURJECTIVITY",
    "templateKey": "TPL_DOMAIN_CODOMAIN_RANGE_CONDITION"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 7,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-COMPOSITE_FUNCTION",
    "conceptClusterKey": "H15-SB-03-COMPOSITE_FUNCTION",
    "category": "역함수의 함숫값",
    "tags": [
      "수학(하)",
      "역함수",
      "합성함수"
    ],
    "content": "[서술형 1] 두 함수 $f, g$에 대하여 $g(x)=\\dfrac{3}{4}x-5$, $(g\\circ f)(x)=x$일 때, $f(1)$의 값을 구하고, 그 과정을 서술하시오. [7점] (부분점수 있음)",
    "choices": [],
    "answer": "8",
    "solution": "$(g\\circ f)(x) = x$이므로 $g(f(x)) = x$가 모든 실수 $x$에 대하여 성립한다.\n$x=1$을 대입하면 $g(f(1)) = 1$이다.\n$f(1)=k$라 놓으면 $g(k) = \\dfrac{3}{4}k - 5 = 1$이므로\n$\\dfrac{3}{4}k = 6 \\implies k = 6\\times\\dfrac{4}{3} = 8$이다.\n따라서 $f(1) = 8$이다.",
    "questionPlan": {
      "reason": "합성 항등식 $(g\\circ f)(x)=x$를 이용해 $f(1)$의 값을 구하는 서술형 기본 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$g(f(1))=1$에 $g(k)=\\frac{3}{4}k-5$를 대입해 $k=8$을 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합성 순서를 $(f\\circ g)(x)=x$에서 $(g\\circ f)(x)=x$로 바꾸어 $g(f(1))=1$ 방정식을 직접 풀게 하였다.",
    "primaryMethod": "$g(f(1))=1$임을 이용해 일차방정식 $\\frac{3}{4}f(1)-5=1$을 푼다.",
    "decisiveStep": "$(g\\circ f)(1)=1$을 $g(f(1))=1$로 바꾸어 방정식을 세우는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_IDENTITY_FUNC"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-102",
    "problemTypeKey": "PT_COMPOSITION_EVALUATION",
    "templateKey": "TPL_COMPOSITION_VALUE_DIRECT"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 7,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-05",
    "subUnitKey": "H15-SB-05-IRRATIONAL_INVERSE",
    "conceptClusterKey": "H15-SB-05-IRRATIONAL_INVERSE",
    "category": "무리함수의 정의역·치역과 역함수",
    "tags": [
      "수학(하)",
      "유리함수",
      "무리함수",
      "역함수"
    ],
    "content": "[서술형 2] 유리함수 $f(x)=\\dfrac{ax+6}{cx+b}$의 그래프의 두 점근선의 교점의 좌표가 $(1, -3)$이고, $f(0)=-2$일 때, 다음 물음에 답하시오. (단, $a, b, c$는 상수이다.) [7점] (부분점수 있음)<br>1) 함수 $g(x)=\\sqrt{ax+b}+c$의 정의역과 치역을 구하시오. [4점]<br>2) 함수 $g(x)$의 역함수를 구하시오. [3점]",
    "choices": [],
    "answer": "(1) 정의역 $\\{x\\mid x\\le -\\dfrac13\\}$, 치역 $\\{y\\mid y\\ge 3\\}$ (2) $g^{-1}(x)=-\\dfrac{(x-3)^2+3}{9}$ $(x\\ge3)$",
    "solution": "$f(0)=\\dfrac{6}{b}=-2$이므로 $b=-3$이다.\n두 점근선이 $x=-\\dfrac{b}{c}=\\dfrac{3}{c}=1$, $y=\\dfrac{a}{c}=-3$이므로 $c=3$, $a=-9$이다.\n1) $g(x)=\\sqrt{-9x-3}+3$에서 $-9x-3\\ge 0 \\implies x\\le -\\dfrac{1}{3}$이고, $\\sqrt{-9x-3}\\ge 0$이므로 $y\\ge 3$이다.\n따라서 정의역은 $\\left\\{x\\,\\middle|\\,x\\le -\\dfrac{1}{3}\\right\\}$, 치역은 $\\{y\\mid y\\ge 3\\}$이다.\n2) $y=\\sqrt{-9x-3}+3$에서 $y-3=\\sqrt{-9x-3}$ ($y\\ge 3$)의 양변을 제곱하면\n$(y-3)^2 = -9x-3 \\implies 9x = -(y-3)^2-3 \\implies x = -\\dfrac{(y-3)^2+3}{9}$\n$x$와 $y$를 서로 바꾸면 역함수는 $g^{-1}(x) = -\\dfrac{(x-3)^2+3}{9}$ $(x\\ge 3)$이다.",
    "questionPlan": {
      "reason": "유리함수의 점근선과 함숫값으로 계수를 결정한 뒤 무리함수의 정의역·치역 및 역함수를 구하는 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$a=-9, b=-3, c=3$을 구해 무리함수 $g(x)$의 정의역·치역과 역함수의 정의역($x\\ge 3$)을 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점근선 교점을 $(1, -3)$으로 두어 분자 계수 $a=-9$와 상수항 $b=-3$이 모두 음수가 되도록 구성해 역함수 정의역 처리를 확인하게 하였다.",
    "primaryMethod": "유리함수의 점근선과 $y$절편으로 $a, b, c$를 구한 뒤 무리함수의 정의역·치역과 역함수를 차례로 구한다.",
    "decisiveStep": "역함수를 구할 때 원래 함수의 치역 $y\\ge 3$이 역함수의 정의역 $x\\ge 3$이 됨을 명시하는 단계이다.",
    "crossConceptKeys": [
      "CC_RATIONAL_IRRATIONAL_MIX"
    ],
    "conditionKeys": [
      "COND_ASYMPTOTE",
      "COND_INV_DOMAIN"
    ],
    "integrationPattern": "TWO_STEP_CHAIN",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-120",
    "problemTypeKey": "PT_INVERSE_VALUE",
    "templateKey": "TPL_INVERSE_FUNCTION_FORM"
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 7,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-08",
    "subUnitKey": "H15-SB-08-COMBINATION_APPLICATION",
    "conceptClusterKey": "H15-SB-08-COMBINATION_APPLICATION",
    "category": "이웃하지 않는 조합의 일반화",
    "tags": [
      "수학(하)",
      "조합",
      "이웃하지 않는 선택"
    ],
    "content": "[서술형 3] $1$부터 $n$까지의 자연수가 하나씩 적혀 있는 $n$개의 공이 들어 있는 주머니에서 임의로 $3$개의 공을 동시에 꺼낼 때, 꺼낸 공에 적혀 있는 세 수 중 어느 두 수의 차도 $2$ 이하가 되지 않는 모든 경우의 수를 구하고, 그 과정을 서술하시오. (단, $n\\ge 7$이다.) [7점] (부분점수 있음)",
    "choices": [],
    "answer": "${}_{n-4}C_3$",
    "solution": "꺼낸 세 수를 크기순으로 $a < b < c$라 하자.\n어느 두 수의 차도 $2$ 이하가 되지 않으려면 $b - a \\ge 3$, $c - b \\ge 3$이어야 한다.\n따라서 $1 \\le a$, $a+3 \\le b$, $b+3 \\le c \\le n$이 성립한다.\n여기서 $b' = b-2$, $c' = c-4$로 치환하면\n$1 \\le a < b' < c' \\le n-4$가 된다.\n반대로 $1$부터 $n-4$까지의 자연수 중 서로 다른 $3$개의 수 $a < b' < c'$를 택하면 $b=b'+2, c=c'+4$가 조건을 만족시키는 유일한 $(a, b, c)$를 결정한다.\n따라서 구하는 모든 경우의 수는 $1$부터 $n-4$까지의 자연수 중 서로 다른 $3$개를 택하는 조합의 수와 같으므로 ${}_{n-4}C_3 = \\dfrac{(n-4)(n-5)(n-6)}{6}$이다.",
    "questionPlan": {
      "reason": "세 수의 차가 모두 3 이상이 되도록 고르는 조합의 수를 치환으로 일반화하여 서술하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$b'=b-2, c'=c-4$로 치환해 $1\\le a < b' < c' \\le n-4$ 일대일대응으로 ${}_{n-4}C_3$을 유도한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인접 금지(차 $\\ge 2$)에서 간격 조건을 차 $\\ge 3$('차도 $2$ 이하가 되지 않는')으로 강화해 $b-2, c-4$ 치환을 유도하게 하였다.",
    "primaryMethod": "$b-a\\ge 3, c-b\\ge 3$ 부등식을 $b'=b-2, c'=c-4$ 치환으로 순증가 조합 ${}_{n-4}C_3$으로 바꾼다.",
    "decisiveStep": "$b'=b-2, c'=c-4$로 치환해 $1\\le a<b'<c'\\le n-4$와의 일대일대응을 밝히는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_MIN_GAP_3"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-130",
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
    "templateKey": "TPL_COMBINATION_SELECTION"
  }
];
