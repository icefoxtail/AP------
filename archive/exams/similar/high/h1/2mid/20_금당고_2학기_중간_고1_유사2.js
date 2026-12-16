window.examTitle = "20_금당고_2학기_중간_고1_유사2";
window.examDisplayTitle = "2020 금당고 2학기 중간고사 고1 수학 유사2";
window.examMeta = {
  "stem": "20_금당고_2학기_중간_고1_유사2",
  "sourceArchiveFile": "original/high/h1/2mid/20_금당고_2학기_중간_고1_기출.js",
  "examFolder": "2mid",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 23,
  "totalScore": 100.0,
  "ans_seq": [
    1,
    2,
    5,
    3,
    5,
    5,
    3,
    4,
    2,
    2,
    4,
    5,
    4,
    1,
    1,
    3,
    1,
    3,
    2,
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
    "points": 3.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-TRANSLATION",
    "conceptClusterKey": "H15-SA-12-TRANSLATION",
    "category": "평행이동한 직선의 방정식",
    "tags": [
      "도형의 이동",
      "평행이동",
      "직선의 방정식"
    ],
    "content": "직선 $ax+3y-6=0$을 $x$축의 방향으로 $2$만큼, $y$축의 방향으로 $b$만큼 평행이동한 직선이 직선 $2x+3y+2=0$과 일치할 때, 상수 $a+b$의 값은? [3.4점]",
    "choices": [
      "$-2$",
      "$0$",
      "$2$",
      "$4$",
      "$6$"
    ],
    "answer": "①",
    "solution": "직선 $ax+3y-6=0$을 $x$축의 방향으로 $2$만큼, $y$축의 방향으로 $b$만큼 평행이동한 직선의 방정식은\n$$a(x-2)+3(y-b)-6=0$$\n$$ax+3y-(2a+3b+6)=0$$\n이 직선이 $2x+3y+2=0$과 일치하므로 계수를 비교하면\n$$a=2, \\quad -(2a+3b+6)=2$$\n$a=2$를 대입하면 $-4-3b-6=2 \\implies 3b=-12 \\implies b=-4$이다.\n따라서 $a+b=2+(-4)=-2$이다.",
    "questionPlan": {
      "reason": "순수 수식 대수 연산 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "순수 수식 대수 연산 문항",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선의 평행이동 식과 계수 비교를 결합한 역산형 기본 문항이다.",
    "primaryMethod": "평행이동한 직선 $a(x-2)+3(y-b)-6=0$의 계수를 목표 직선과 비교해 미정계수를 구함",
    "decisiveStep": "$a=2$를 확정하고 상수항 $-(2a+3b+6)=2$에서 $b=-4$를 역산",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_TRANSLATION_AXIS"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-074",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3.4,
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
    "category": "집합의 원소와 부분집합 관계",
    "tags": [
      "집합",
      "원소",
      "부분집합"
    ],
    "content": "집합 $A=\\{\\varnothing, 1, \\{1, 2\\}, 3\\}$에 대하여 다음 중 옳지 않은 것은? [3.4점]",
    "choices": [
      "$\\varnothing \\in A$",
      "$\\{1, 2\\} \\subset A$",
      "$\\{\\varnothing\\} \\subset A$",
      "$\\{1, 3\\} \\subset A$",
      "$\\{\\{1, 2\\}\\} \\subset A$"
    ],
    "answer": "②",
    "solution": "집합 $A$의 원소는 $\\varnothing$, $1$, $\\{1, 2\\}$, $3$의 $4$개이다.\n① $\\varnothing$은 $A$의 원소이므로 $\\varnothing \\in A$는 옳다.\n② $\\{1, 2\\}$는 집합 $A$의 원소이지만 $2 \\notin A$이므로 $\\{1, 2\\} \\subset A$는 옳지 않다.\n③ $\\varnothing \\in A$이므로 $\\{\\varnothing\\} \\subset A$는 옳다.\n④ $1 \\in A$, $3 \\in A$이므로 $\\{1, 3\\} \\subset A$는 옳다.\n⑤ $\\{1, 2\\} \\in A$이므로 $\\{\\{1, 2\\}\\} \\subset A$는 옳다.",
    "questionPlan": {
      "reason": "순수 집합 기호 판별 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "순수 집합 기호 판별 문항",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "집합을 원소로 갖는 집합에서 원소와 부분집합 기호를 구분하는 기본 문항이다.",
    "primaryMethod": "집합 $A$의 원소 목록 $\\varnothing, 1, \\{1,2\\}, 3$을 확인하여 $\\in$과 $\\subset$의 참·거짓을 판별",
    "decisiveStep": "$2 \\notin A$이므로 $\\{1, 2\\}$가 $A$의 부분집합이 아님을 판별",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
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
    "points": 3.6,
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
    "category": "삼단논법과 대우",
    "tags": [
      "명제",
      "대우",
      "삼단논법"
    ],
    "content": "네 조건 $p, q, r, s$에 대하여 세 명제 $\\sim p \\to q$, $r \\to \\sim q$, $\\sim s \\to r$이 모두 참일 때, 다음 중 항상 참이라고 할 수 없는 명제는? [3.6점]",
    "choices": [
      "$q \\to \\sim r$",
      "$\\sim p \\to s$",
      "$\\sim s \\to p$",
      "$r \\to p$",
      "$p \\to s$"
    ],
    "answer": "⑤",
    "solution": "주어진 세 명제의 대우를 각각 구하면\n$$\\sim q \\to p, \\quad q \\to \\sim r, \\quad \\sim r \\to s$$\n가 모두 참이다. 삼단논법에 의하여\n$$\\sim p \\to q \\to \\sim r \\to s$$\n$$\\sim s \\to r \\to \\sim q \\to p$$\n가 성립한다.\n따라서 ① $q \\to \\sim r$, ② $\\sim p \\to s$, ③ $\\sim s \\to p$, ④ $r \\to p$는 모두 항상 참이다.\n반면 ⑤ $p \\to s$는 주어진 조건으로부터 참임을 보장할 수 없다. 예를 들어 $p,r$이 참이고 $q,s$가 거짓이면 주어진 세 명제는 모두 참이지만 $p\\to s$는 거짓이다.",
    "questionPlan": {
      "reason": "순수 명제 논리 추론 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "순수 명제 논리 추론 문항",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 명제의 대우와 삼단논법을 연쇄 적용해 참·거짓을 판정하는 문항이다.",
    "primaryMethod": "세 명제와 대우를 연결해 $\\sim p \\to q \\to \\sim r \\to s$의 논리 연쇄를 구성함",
    "decisiveStep": "$p$에서 시작하는 연쇄가 존재하지 않아 $p \\to s$가 반례 가능함을 확인",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_CONTRA_SYLLOGISM"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-095",
    "problemTypeKey": "PT_PROPOSITION_TRANSFORM",
    "templateKey": "TPL_CONVERSE_CONTRAPOSITIVE_CONSTRUCTION"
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
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-FUNCTION_RELATION",
    "conceptClusterKey": "H15-SB-03-FUNCTION_RELATION",
    "category": "함수의 치역과 공역의 차집합",
    "tags": [
      "함수",
      "치역",
      "공역"
    ],
    "content": "그림은 두 집합 $X=\\{1, 2, 3, 4\\}$, $Y=\\{2, 4, 6, 8, 10\\}$에 대하여 함수 $f: X \\to Y$를 나타낸 것이다. 함수 $f$의 치역을 $B$라 할 때, 집합 $Y-B$의 모든 원소의 합은? [3.5점]<svg viewBox=\"0 0 230 185\" width=\"225\" height=\"180\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:8px auto;font-family:sans-serif;\"><defs><marker id=\"arr4\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#1d4ed8\"/></marker></defs><text x=\"48\" y=\"18\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\">X</text><text x=\"172\" y=\"18\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\">Y</text><text x=\"110\" y=\"18\" font-size=\"12\" font-style=\"italic\" fill=\"#1d4ed8\">f</text><ellipse cx=\"53\" cy=\"100\" rx=\"28\" ry=\"68\" fill=\"none\" stroke=\"#334155\" stroke-width=\"1.6\"/><ellipse cx=\"177\" cy=\"100\" rx=\"30\" ry=\"74\" fill=\"none\" stroke=\"#334155\" stroke-width=\"1.6\"/><text x=\"49\" y=\"56\" font-size=\"12\" fill=\"#0f172a\">1</text><text x=\"49\" y=\"86\" font-size=\"12\" fill=\"#0f172a\">2</text><text x=\"49\" y=\"116\" font-size=\"12\" fill=\"#0f172a\">3</text><text x=\"49\" y=\"146\" font-size=\"12\" fill=\"#0f172a\">4</text><text x=\"173\" y=\"46\" font-size=\"12\" fill=\"#0f172a\">2</text><text x=\"173\" y=\"73\" font-size=\"12\" fill=\"#0f172a\">4</text><text x=\"173\" y=\"100\" font-size=\"12\" fill=\"#0f172a\">6</text><text x=\"173\" y=\"127\" font-size=\"12\" fill=\"#0f172a\">8</text><text x=\"169\" y=\"154\" font-size=\"12\" fill=\"#0f172a\">10</text><line x1=\"64\" y1=\"52\" x2=\"165\" y2=\"69\" stroke=\"#1d4ed8\" stroke-width=\"1.4\" marker-end=\"url(#arr4)\"/><line x1=\"64\" y1=\"82\" x2=\"165\" y2=\"150\" stroke=\"#1d4ed8\" stroke-width=\"1.4\" marker-end=\"url(#arr4)\"/><line x1=\"64\" y1=\"112\" x2=\"165\" y2=\"71\" stroke=\"#1d4ed8\" stroke-width=\"1.4\" marker-end=\"url(#arr4)\"/><line x1=\"64\" y1=\"142\" x2=\"165\" y2=\"96\" stroke=\"#1d4ed8\" stroke-width=\"1.4\" marker-end=\"url(#arr4)\"/></svg>",
    "choices": [
      "$6$",
      "$8$",
      "$10$",
      "$12$",
      "$14$"
    ],
    "answer": "③",
    "solution": "그림에서 함수 $f$의 대응은 $f(1)=4$, $f(2)=10$, $f(3)=4$, $f(4)=6$이다.\n따라서 치역은 $B=\\{4, 6, 10\\}$이다.\n공역 $Y=\\{2, 4, 6, 8, 10\\}$에서 치역 $B$를 뺀 차집합은\n$$Y-B=\\{2, 8\\}$$\n이므로 구하는 모든 원소의 합은 $2+8=10$이다.",
    "questionPlan": {
      "spec": "화살표 대응도 X={1,2,3,4} -> Y={2,4,6,8,10}, 1->4, 2->10, 3->4, 4->6",
      "mode": "SVG_EMBEDDED"
    },
    "solutionPlan": {
      "reason": "대응표에서 치역과 차집합을 바로 산출함",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "화살표 대응도에서 치역을 읽고 공역과의 차집합 원소 합을 구하는 문항이다.",
    "primaryMethod": "화살표 대응도에서 치역 $B=\\{4, 6, 10\\}$을 추출한 뒤 $Y-B$의 원소 합을 계산",
    "decisiveStep": "중복 대응된 $4$를 한 번만 포함해 $Y-B=\\{2, 8\\}$을 구함",
    "crossConceptKeys": [
      "CC_SET_FUNCTION"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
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
    "category": "특정 원소를 포함하거나 제외하는 부분집합의 개수",
    "tags": [
      "집합",
      "부분집합",
      "약수"
    ],
    "content": "전체집합 $U=\\{x \\mid x\\text{는 }12\\text{의 양의 약수}\\}$의 부분집합 중에서 $1$과 $12$는 반드시 포함하고, $4$는 포함하지 않는 부분집합의 개수는? [3.5점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$6$",
      "$8$"
    ],
    "answer": "⑤",
    "solution": "전체집합 $U=\\{1, 2, 3, 4, 6, 12\\}$의 원소의 개수는 $6$이다.\n$1$과 $12$는 반드시 포함하고 $4$는 포함하지 않는 부분집합은 남은 원소 $\\{2, 3, 6\\}$의 부분집합 각각에 $1, 12$를 넣어 만들 수 있다.\n따라서 구하는 부분집합의 개수는 $2^{6-2-1}=2^3=8$이다.",
    "questionPlan": {
      "reason": "순수 집합 개수 계산 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "순수 집합 개수 계산 문항",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "조건제시법으로 주어진 약수 집합에서 특정 원소 포함·제외 부분집합 개수를 구하는 문항이다.",
    "primaryMethod": "$12$의 양의 약수 $6$개를 나열하고 포함/제외 원소 $3$개를 제외한 나머지 원소로 부분집합 개수를 계산",
    "decisiveStep": "남은 원소 $\\{2, 3, 6\\}$의 개수 $3$으로부터 $2^3=8$을 도출",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_ELEMENT_INCLUDE_EXCLUDE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-083",
    "problemTypeKey": "PT_SUBSET_COUNT",
    "templateKey": "TPL_SUBSET_COUNT_POWERSET_BASIC"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 3.6,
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
    "category": "합성함수와 역함수 방정식",
    "tags": [
      "합성함수",
      "역함수",
      "일대일대응"
    ],
    "content": "집합 $X=\\{1, 3, 5, 7\\}$에 대하여 그림과 같은 함수 $f: X \\to X$가 있다. $(f \\circ f)(a)=7$이고 $f^{-1}(b)=3$을 만족시키는 두 원소 $a, b \\in X$에 대하여 $a+b$의 값은? [3.6점]<svg viewBox=\"0 0 220 175\" width=\"215\" height=\"170\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:8px auto;font-family:sans-serif;\"><defs><marker id=\"arr6\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#1d4ed8\"/></marker></defs><text x=\"48\" y=\"18\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\">X</text><text x=\"163\" y=\"18\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\">X</text><text x=\"106\" y=\"18\" font-size=\"12\" font-style=\"italic\" fill=\"#1d4ed8\">f</text><ellipse cx=\"53\" cy=\"96\" rx=\"28\" ry=\"64\" fill=\"none\" stroke=\"#334155\" stroke-width=\"1.6\"/><ellipse cx=\"167\" cy=\"96\" rx=\"28\" ry=\"64\" fill=\"none\" stroke=\"#334155\" stroke-width=\"1.6\"/><text x=\"49\" y=\"54\" font-size=\"12\" fill=\"#0f172a\">1</text><text x=\"49\" y=\"82\" font-size=\"12\" fill=\"#0f172a\">3</text><text x=\"49\" y=\"110\" font-size=\"12\" fill=\"#0f172a\">5</text><text x=\"49\" y=\"138\" font-size=\"12\" fill=\"#0f172a\">7</text><text x=\"163\" y=\"54\" font-size=\"12\" fill=\"#0f172a\">1</text><text x=\"163\" y=\"82\" font-size=\"12\" fill=\"#0f172a\">3</text><text x=\"163\" y=\"110\" font-size=\"12\" fill=\"#0f172a\">5</text><text x=\"163\" y=\"138\" font-size=\"12\" fill=\"#0f172a\">7</text><line x1=\"64\" y1=\"50\" x2=\"155\" y2=\"134\" stroke=\"#1d4ed8\" stroke-width=\"1.4\" marker-end=\"url(#arr6)\"/><line x1=\"64\" y1=\"78\" x2=\"155\" y2=\"106\" stroke=\"#1d4ed8\" stroke-width=\"1.4\" marker-end=\"url(#arr6)\"/><line x1=\"64\" y1=\"106\" x2=\"155\" y2=\"78\" stroke=\"#1d4ed8\" stroke-width=\"1.4\" marker-end=\"url(#arr6)\"/><line x1=\"64\" y1=\"134\" x2=\"155\" y2=\"50\" stroke=\"#1d4ed8\" stroke-width=\"1.4\" marker-end=\"url(#arr6)\"/></svg>",
    "choices": [
      "$4$",
      "$6$",
      "$8$",
      "$10$",
      "$12$"
    ],
    "answer": "⑤",
    "solution": "그림에서 $f(1)=7$, $f(3)=5$, $f(5)=3$, $f(7)=1$이다.\n먼저 $(f \\circ f)(a)=f(f(a))=7$에서 $f(1)=7$이므로 $f(a)=1$이어야 한다.\n따라서 $a=7$이다.\n또 $f^{-1}(b)=3$에서 $b=f(3)=5$이다.\n그러므로 $a+b=7+5=12$이다.",
    "questionPlan": {
      "spec": "화살표 대응도 X={1,3,5,7} -> X={1,3,5,7}, 1->7, 3->5, 5->3, 7->1",
      "mode": "SVG_EMBEDDED"
    },
    "solutionPlan": {
      "reason": "대응표에서 역추적으로 a, b 결정",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합성함수 방정식 $(f\\circ f)(a)=7$과 역함수 식에서 원소를 역추적하는 문항이다.",
    "primaryMethod": "대응표에서 $f(a)=1$과 $b=f(3)$을 각각 역추적해 $a, b$를 구함",
    "decisiveStep": "$f(f(a))=7$에서 $f(1)=7$을 이용해 $f(a)=1 \\implies a=7$을 도출",
    "crossConceptKeys": [
      "CC_COMP_INV"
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
    "standardUnitKey": "H15-SB-02",
    "subUnitKey": "H15-SB-02-PROOF",
    "conceptClusterKey": "H15-SB-02-PROOF",
    "category": "산술평균과 기하평균의 관계",
    "tags": [
      "절대부등식",
      "산술기하평균",
      "최솟값"
    ],
    "content": "$x>0$, $y>0$이고 $xy=4$일 때, $3x^2+12y^2$은 $x=\\alpha$에서 최솟값 $m$을 갖는다. $m+\\alpha^2$의 값은? [3.8점]",
    "choices": [
      "$48$",
      "$52$",
      "$56$",
      "$60$",
      "$64$"
    ],
    "answer": "③",
    "solution": "$x>0, y>0$이므로 $3x^2>0, 12y^2>0$이다. 산술평균과 기하평균의 관계에 의하여\n$$3x^2+12y^2 \\ge 2\\sqrt{3x^2 \\cdot 12y^2} = 2\\sqrt{36(xy)^2} = 12xy$$\n$xy=4$이므로 $3x^2+12y^2 \\ge 12 \\times 4 = 48$이다. 즉 최솟값은 $m=48$이다.\n등호는 $3x^2=12y^2$, 즉 $x=2y$일 때 성립하므로 $xy=2y^2=4$에서 $y^2=2$, $x^2=4y^2=8$이다.\n따라서 $\\alpha^2=8$이므로 $m+\\alpha^2=48+8=56$이다.",
    "questionPlan": {
      "reason": "순수 절대부등식 연산 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "순수 절대부등식 연산 문항",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "곱이 일정할 때 제곱합의 최솟값과 등호 성립 조건을 함께 구하는 문항이다.",
    "primaryMethod": "$3x^2+12y^2 \\ge 2\\sqrt{36x^2y^2}$으로 최솟값을 구한 뒤 등호 조건 $3x^2=12y^2$으로 $\\alpha^2$을 결정",
    "decisiveStep": "등호 성립 조건 $x=2y$와 $xy=4$를 연립해 $\\alpha^2=8$을 확정",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE_REAL",
      "COND_EQUALITY_HOLD"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-099",
    "problemTypeKey": "PT_ABSOLUTE_INEQUALITY_PROOF",
    "templateKey": null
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
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-TRANSLATION",
    "conceptClusterKey": "H15-SA-12-TRANSLATION",
    "category": "평행이동과 세 점의 공선 조건",
    "tags": [
      "평행이동",
      "세 점이 한 직선",
      "기울기"
    ],
    "content": "점 $A(-1, 2)$를 $x$축의 방향으로 $a$만큼, $y$축의 방향으로 $3$만큼 평행이동한 점을 $B$, 점 $A$를 $x$축의 방향으로 $4$만큼, $y$축의 방향으로 $a+4$만큼 평행이동한 점을 $C$라 하자. 세 점 $A, B, C$가 서로 다른 점이고 한 직선 위에 있을 때, 모든 실수 $a$의 값의 곱은? [3.8점]",
    "choices": [
      "$-16$",
      "$-14$",
      "$-13$",
      "$-12$",
      "$-8$"
    ],
    "answer": "④",
    "solution": "두 점 $B, C$의 좌표는 각각 $B(a-1, 5)$, $C(3, a+6)$이다.\n세 점 $A, B, C$가 한 직선 위에 있으려면 직선 $AB$와 직선 $AC$의 기울기가 같아야 하므로\n$$\\frac{5-2}{(a-1)-(-1)} = \\frac{(a+6)-2}{3-(-1)} \\implies \\frac{3}{a} = \\frac{a+4}{4}$$\n($a=0$이면 $B(-1, 5), C(3, 6)$으로 기울기가 달라 불가능하다.)\n정리하면 $a(a+4)=12 \\implies a^2+4a-12=0 \\implies (a+6)(a-2)=0$이므로 $a=-6$ 또는 $a=2$이다.\n$a=-6$일 때 $B(-7, 5), C(3, 0)$이고, $a=2$일 때 $B(1, 5), C(3, 8)$로 두 경우 모두 세 점이 서로 다르다.\n따라서 모든 실수 $a$의 값의 곱은 $(-6)\\times 2=-12$이다.",
    "questionPlan": {
      "reason": "좌표 평행이동 및 기울기 일치 연산",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "좌표 평행이동 및 기울기 일치 연산",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동한 세 점의 공선 조건에서 이차방정식의 두 해와 서로 다른 점 조건을 검증하는 문항이다.",
    "primaryMethod": "두 직선 $AB, AC$의 기울기가 같음을 이차방정식으로 풀고, $B\\neq C$ 여부를 검증",
    "decisiveStep": "$a=-6, 2$ 각각에 대해 $B$와 $C$가 일치하지 않음을 확인해 두 해 모두 채택",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_DISTINCT_POINTS",
      "COND_COLLINEAR"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-074",
    "problemTypeKey": null,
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
    "subUnitKey": "H15-SB-02-NECESSARY_SUFFICIENT",
    "conceptClusterKey": "H15-SB-02-NECESSARY_SUFFICIENT",
    "category": "충분조건과 구간의 포함 관계",
    "tags": [
      "충분조건",
      "이차부등식",
      "절댓값 부등식"
    ],
    "content": "두 조건 $p: |x-2|\\le k$, $q: x^2-6x-7<0$에 대하여 $p$가 $q$이기 위한 충분조건이 되도록 하는 자연수 $k$의 최댓값은? [4점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "②",
    "solution": "두 조건 $p, q$의 진리집합을 각각 $P, Q$라 하면\n$$P=\\{x \\mid 2-k \\le x \\le 2+k\\}, \\quad Q=\\{x \\mid -1 < x < 7\\}$$\n$p$가 $q$이기 위한 충분조건이 되려면 $P \\subset Q$이어야 한다.\n$k$가 자연수이므로 $P \\neq \\varnothing$이고, 등호 포함 여부에 주의하여 수직선 위에서 포함 관계를 세우면\n$$-1 < 2-k \\quad \\text{이고} \\quad 2+k < 7$$\n따라서 $k < 3$이고 $k < 5$이므로 $k < 3$이다.\n구하는 자연수 $k$의 최댓값은 $2$이다.",
    "questionPlan": {
      "reason": "순수 부등식 진리집합 포함 관계",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "순수 부등식 진리집합 포함 관계",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "폐구간 $P$가 개구간 $Q$에 포함될 때 경계 등호 배제 여부를 판정하는 문항이다.",
    "primaryMethod": "$P \\subset Q$ 조건을 경계 부등식 $-1 < 2-k$ 및 $2+k < 7$로 변환",
    "decisiveStep": "폐구간 끝점 $2-k$가 개구간 끝점 $-1$과 같을 수 없어 엄격 부등호가 됨을 판별",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_STRICT_BOUNDARY"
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
    "category": "일차함수의 역함수와 교점",
    "tags": [
      "역함수",
      "일차함수",
      "교점"
    ],
    "content": "일차함수 $f(x)=ax+4$ ($a\\neq 0$)의 역함수를 $f^{-1}(x)$라 하자. $f^{-1}(x)=\\dfrac{1}{2}x+b$이고 두 함수 $y=f(x)$와 $y=f^{-1}(x)$의 그래프의 교점의 좌표가 $(c, c)$일 때, $a+b+c$의 값은? [4점]",
    "choices": [
      "$-6$",
      "$-4$",
      "$-2$",
      "$0$",
      "$2$"
    ],
    "answer": "②",
    "solution": "$y=ax+4$를 $x$에 대하여 풀면 $x=\\dfrac{1}{a}y-\\dfrac{4}{a}$이므로\n$$f^{-1}(x)=\\frac{1}{a}x-\\frac{4}{a}$$\n이 식이 $\\dfrac{1}{2}x+b$와 같으므로 $\\dfrac{1}{a}=\\dfrac{1}{2}$에서 $a=2$, $b=-\\dfrac{4}{2}=-2$이다.\n또 $f(x)=2x+4$의 그래프와 그 역함수 $y=f^{-1}(x)$의 그래프가 직선 $y=x$ 위의 점 $(c, c)$에서 만나므로\n$$2c+4=c \\implies c=-4$$\n따라서 $a+b+c=2+(-2)+(-4)=-4$이다.",
    "questionPlan": {
      "reason": "일차함수 역함수 및 교점 대수 계산",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "일차함수 역함수 및 교점 대수 계산",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차함수의 역함수 계수 비교와 $y=x$ 위 교점 좌표를 결합한 문항이다.",
    "primaryMethod": "$f^{-1}(x)=\\frac{1}{a}x-\\frac{4}{a}$의 계수 비교로 $a, b$를 구한 뒤 $f(c)=c$로 교점 $c$를 산출",
    "decisiveStep": "$a=2>0$이므로 교점이 $y=x$ 위에 있음을 이용해 $2c+4=c$로 $c=-4$를 구함",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_LINE_YX_INTERSECT"
    ],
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
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-REFLECTION",
    "conceptClusterKey": "H15-SA-12-REFLECTION",
    "category": "대칭이동과 원·직선의 접선 조건",
    "tags": [
      "대칭이동",
      "원의 방정식",
      "접선"
    ],
    "content": "직선 $x-2y+3=0$을 원점에 대하여 대칭이동한 직선을 $l$, 원 $(x-k)^2+(y-2)^2=45$를 직선 $y=-x$에 대하여 대칭이동한 원을 $C$라 하자. 직선 $l$이 원 $C$에 접하도록 하는 모든 실수 $k$의 값의 곱은? [4.2점]",
    "choices": [
      "$-75$",
      "$-60$",
      "$-55$",
      "$-50$",
      "$-45$"
    ],
    "answer": "④",
    "solution": "직선 $x-2y+3=0$을 원점에 대하여 대칭이동하면 $x$ 대신 $-x$, $y$ 대신 $-y$를 대입하므로\n$$l: -x+2y+3=0 \\implies x-2y-3=0$$\n원 $(x-k)^2+(y-2)^2=45$의 중심 $(k, 2)$를 직선 $y=-x$에 대하여 대칭이동하면 중심은 $(-2, -k)$이고 반지름의 길이는 $3\\sqrt{5}$이다.\n직선 $l$이 원 $C$에 접하므로 중심 $(-2, -k)$와 직선 $x-2y-3=0$ 사이의 거리가 $3\\sqrt{5}$이다.\n$$\\frac{|-2-2(-k)-3|}{\\sqrt{1^2+(-2)^2}} = 3\\sqrt{5} \\implies |2k-5|=15$$\n따라서 $2k-5=15$ 또는 $2k-5=-15$이므로 $k=10$ 또는 $k=-5$이다.\n모든 실수 $k$의 값의 곱은 $10\\times(-5)=-50$이다.",
    "questionPlan": {
      "reason": "대칭이동 및 점과 직선 사이 거리 연산",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "대칭이동 및 점과 직선 사이 거리 연산",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선과 원을 각각 다른 대칭축에 대칭이동한 뒤 접선 조건을 적용하는 문항이다.",
    "primaryMethod": "원점 대칭과 $y=-x$ 대칭을 각각 수행해 직선 방정식과 원의 중심을 변환한 뒤 접선 거리 공식을 적용",
    "decisiveStep": "$y=-x$ 대칭으로 중심 $(-2, -k)$를 얻고 $|2k-5|=15$에서 두 $k$값을 산출",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_TANGENT_DISTANCE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-077",
    "problemTypeKey": "PT_MOVE_LINE_REFLECTION",
    "templateKey": "TT_LINE_REFLECTION_EQUATION"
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
    "standardUnitKey": "H15-SB-02",
    "subUnitKey": "H15-SB-02-NECESSARY_SUFFICIENT",
    "conceptClusterKey": "H15-SB-02-NECESSARY_SUFFICIENT",
    "category": "전칭명제가 참이 될 조건",
    "tags": [
      "명제",
      "판별식",
      "이차부등식"
    ],
    "content": "명제 ‘모든 실수 $x$에 대하여 $x^2-2ax+3a+4>0$이다.’가 참이 되도록 하는 정수 $a$의 개수는? [4점]",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "⑤",
    "solution": "모든 실수 $x$에 대하여 $x^2-2ax+3a+4>0$이 성립하려면 이차방정식 $x^2-2ax+3a+4=0$의 판별식 $D$가 $D<0$이어야 한다.\n$$\\frac{D}{4} = a^2-(3a+4) < 0 \\implies a^2-3a-4<0$$\n$$(a-4)(a+1)<0 \\implies -1 < a < 4$$\n따라서 정수 $a$는 $0, 1, 2, 3$으로 모두 $4$개이다.",
    "questionPlan": {
      "reason": "순수 이차부등식 판별식 연산",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "순수 이차부등식 판별식 연산",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "전칭명제의 참 조건을 판별식 부등식으로 변환해 정수 개수를 세는 문항이다.",
    "primaryMethod": "‘모든 실수 $x$에 대하여’를 $D/4 < 0$ 조건으로 치환하여 $a$의 범위를 도출",
    "decisiveStep": "$a^2-3a-4<0$에서 $-1<a<4$를 구해 정수 개수를 셈",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_DISCRIMINANT_NEG"
    ],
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
    "points": 4.0,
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
    "category": "식의 변형과 산술·기하평균",
    "tags": [
      "절대부등식",
      "산술기하평균",
      "식의 변형"
    ],
    "content": "$x>1$일 때, $x+\\dfrac{16}{x-1}$은 $x=a$에서 최솟값 $b$를 갖는다. $a+b$의 값은? [4점]",
    "choices": [
      "$11$",
      "$12$",
      "$13$",
      "$14$",
      "$15$"
    ],
    "answer": "④",
    "solution": "$x>1$이므로 $x-1>0$이다. 주어진 식을 변형하면\n$$x+\\frac{16}{x-1} = (x-1)+\\frac{16}{x-1}+1$$\n산술평균과 기하평균의 관계에 의하여\n$$(x-1)+\\frac{16}{x-1}+1 \\ge 2\\sqrt{(x-1)\\cdot\\frac{16}{x-1}}+1 = 2\\times 4+1 = 9$$\n따라서 최솟값은 $b=9$이다.\n등호는 $x-1=\\dfrac{16}{x-1}$일 때 성립하므로 $(x-1)^2=16$이고, $x>1$에서 $x-1=4 \\implies a=5$이다.\n그러므로 $a+b=5+9=14$이다.",
    "questionPlan": {
      "reason": "순수 식 변형 산술기하 연산",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "순수 식 변형 산술기하 연산",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차항을 $x-1$로 변형해 산술·기하평균과 등호 조건을 구하는 문항이다.",
    "primaryMethod": "$x=(x-1)+1$로 식을 변형해 $(x-1)\\cdot\\frac{16}{x-1}$이 상수가 되게 함",
    "decisiveStep": "등호 조건 $(x-1)^2=16$과 $x>1$에서 $a=5$를 확정",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE_SHIFT"
    ],
    "integrationPattern": "SEQUENTIAL",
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
    "points": 4.0,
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
    "category": "구간별 함수의 합성방정식",
    "tags": [
      "구간별 함수",
      "합성함수",
      "방정식"
    ],
    "content": "함수 $f(x)=\\begin{cases} x^2-2x & (x\\ge 1) \\\\ -x+1 & (x<1) \\end{cases}$에 대하여 $(f\\circ f)(a)=3$을 만족시키는 모든 실수 $a$의 값의 합은? [4점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "①",
    "solution": "$f(a)=t$라 하면 $f(t)=3$이다.\n(i) $t \\ge 1$일 때: $t^2-2t=3 \\implies (t-3)(t+1)=0$이므로 $t=3$이다.\n(ii) $t < 1$일 때: $-t+1=3 \\implies t=-2$이다.\n이제 $f(a)=3$ 또는 $f(a)=-2$인 실수 $a$를 구한다.\n먼저 $f(a)=3$이면 위와 같은 계산으로 $a=3$ 또는 $a=-2$이다.\n다음으로 $f(a)=-2$인 경우를 조사하면\n- $a \\ge 1$일 때: $a^2-2a=-2 \\implies (a-1)^2+1=0$이므로 실근이 없다.\n- $a < 1$일 때: $-a+1=-2 \\implies a=3$인데 $a<1$에 모순이다.\n따라서 구하는 실수 $a$는 $3, -2$뿐이므로 모든 값의 합은 $3+(-2)=1$이다.",
    "questionPlan": {
      "reason": "구간별 함수 합성방정식 대수 풀이",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "구간별 함수 합성방정식 대수 풀이",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합성함수 방정식을 치환해 두 단계로 역추적하고 정의역 범위 모순을 거르는 문항이다.",
    "primaryMethod": "$t=f(a)$로 치환해 $f(t)=3$의 해를 구한 뒤 각 $t$에 대해 $f(a)=t$의 구간별 해를 검증",
    "decisiveStep": "$f(a)=-2$에서 $a<1$ 범위 모순으로 $a=3$이 탈락함을 판별",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_DOMAIN_SPLIT"
    ],
    "integrationPattern": "CASE_BRANCH",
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
    "category": "약수 집합의 교집합과 차집합 합",
    "tags": [
      "집합",
      "약수",
      "교집합",
      "합답형"
    ],
    "content": "$100$ 이하의 자연수 $k$에 대하여 두 집합 $A_k=\\{x \\mid x\\text{는 }k\\text{의 양의 약수}\\}$, $B=\\{3, 4, 6\\}$이 있다. $n(A_k \\cap B)=2$일 때, &lt;보기&gt;에서 옳은 것만을 있는 대로 고른 것은? [4.4점]<br>ㄱ. $A_k \\cap B=\\{3, 4\\}$를 만족하는 자연수 $k$는 존재하지 않는다.<br>ㄴ. 조건을 만족하는 자연수 $k$는 모두 $12$의 배수이다.<br>ㄷ. 집합 $A_k-B$의 모든 원소의 합이 홀수가 되는 $k$의 최솟값은 $18$이다.",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "①",
    "solution": "ㄱ. 만약 $3 \\in A_k$이고 $4 \\in A_k$이면 $k$는 $3$과 $4$의 공배수인 $12$의 배수이므로 $6$도 $k$의 약수가 되어 $6 \\in A_k$가 된다. 그러면 $A_k \\cap B=\\{3, 4, 6\\}$이 되어 $n(A_k \\cap B)=3$이므로 모순이다. 따라서 $A_k \\cap B=\\{3, 4\\}$인 $k$는 존재하지 않는다. (참)\nㄴ. 마찬가지로 $4, 6 \\in A_k$여도 $12 \\mid k$이므로 $3 \\in A_k$가 되어 $n(A_k \\cap B)=3$이 된다. 그러므로 $n(A_k \\cap B)=2$가 되려면 반드시 $A_k \\cap B=\\{3, 6\\}$이어야 하고, 즉 $k$는 $6$의 배수이면서 $4$의 배수가 아니어야 한다. 따라서 $k$는 $12$의 배수가 아니다. (거짓)\nㄷ. $k=6$일 때 $A_6=\\{1, 2, 3, 6\\}$이므로 $A_6-B=\\{1, 2\\}$이고 원소의 합은 $1+2=3$(홀수)이다. 따라서 $k$의 최솟값은 $6$이므로 $18$이라는 설명은 옳지 않다. (거짓)\n이상에서 옳은 것은 ㄱ뿐이다.",
    "questionPlan": {
      "reason": "순수 수론·집합 합답형 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "순수 수론·집합 합답형 문항",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공배수 포함 관계로 가능한 교집합 경우를 소거한 뒤 반례를 찾는 고난도 합답형 문항이다.",
    "primaryMethod": "$3, 4$ 또는 $4, 6$이 약수이면 $12$의 배수가 되어 $A_k \\cap B=\\{3,4,6\\}$이 됨을 보여 $A_k \\cap B=\\{3,6\\}$을 유일 확정",
    "decisiveStep": "ㄴ에서 $4 \\nmid k$임을 확인하고 ㄷ에서 $k=6$ 반례를 제시",
    "crossConceptKeys": [
      "CC_SET_NUMBER_THEORY"
    ],
    "conditionKeys": [
      "COND_DIVISIBILITY",
      "COND_SET_CARDINALITY"
    ],
    "integrationPattern": "INTERDEPENDENT",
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
    "category": "교집합 조건과 미정 원소 결정",
    "tags": [
      "집합",
      "교집합",
      "합집합"
    ],
    "content": "두 집합 $A=\\{1, a+1, a^2-2\\}$, $B=\\{4, 7, a+2\\}$에 대하여 $A\\cap B=\\{4, 7\\}$일 때, 집합 $A\\cup B$의 모든 원소의 합은? (단, $a$는 상수이다.) [4.2점]",
    "choices": [
      "$13$",
      "$15$",
      "$17$",
      "$19$",
      "$21$"
    ],
    "answer": "③",
    "solution": "$A\\cap B=\\{4, 7\\}$이므로 $4 \\in A$이고 $7 \\in A$이어야 한다. 즉 $\\{a+1, a^2-2\\}=\\{4, 7\\}$이다.\n(i) $a+1=4$, $a^2-2=7$일 때: $a=3$이고 $3^2-2=7$로 성립한다.\n(ii) $a+1=7$, $a^2-2=4$일 때: $a=6$이지만 $6^2-2=34\\neq 4$이므로 성립하지 않는다.\n따라서 $a=3$이며, 이때 $A=\\{1, 4, 7\\}$, $B=\\{4, 7, 5\\}$이다.\n$A\\cap B=\\{4, 7\\}$을 만족하므로 $A\\cup B=\\{1, 4, 5, 7\\}$이고, 모든 원소의 합은 $1+4+5+7=17$이다.",
    "questionPlan": {
      "reason": "집합 원소 비교 및 합집합 합 계산",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "집합 원소 비교 및 합집합 합 계산",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "교집합 원소가 일치하도록 미지수 $a$를 경우 분류해 결정하고 합집합 원소 합을 구하는 문항이다.",
    "primaryMethod": "$\\{a+1, a^2-2\\}=\\{4, 7\\}$의 두 대응 경우를 분류하여 $a=3$을 유일 결정",
    "decisiveStep": "$a=3$일 때 $a+2=5 \\notin A$이므로 $A\\cap B=\\{4, 7\\}$ 조건이 정확히 유지됨을 확인",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_SET_EQUALITY_CASE"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-085",
    "problemTypeKey": "PT_SET_INCLUSION",
    "templateKey": "TPL_INCLUSION_PARAMETER"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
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
    "category": "일대일 대응과 합성함수 조건",
    "tags": [
      "일대일대응",
      "합성함수",
      "최솟값"
    ],
    "content": "두 집합 $X=\\{1, 2, 3, 4, 5\\}$, $Y=\\{2, 3, 5, 6, 10\\}$에 대하여 함수 $f: X \\to Y$가 일대일 대응이고 다음 조건을 만족시킨다.<br>(가) $f(1)\\times f(f(1))=18$<br>(나) $f(2)+f(4)=12$<br>$f(2)+f(5)$의 최솟값은? [4.4점]",
    "choices": [
      "$7$",
      "$9$",
      "$11$",
      "$13$",
      "$15$"
    ],
    "answer": "①",
    "solution": "조건 (가)에서 $f(f(1))$이 정의되려면 $f(1) \\in X \\cap Y = \\{2, 3, 5\\}$이어야 한다.\n- $f(1)=2$이면 $2\\times f(2)=18 \\implies f(2)=9 \\notin Y$ (불가)\n- $f(1)=3$이면 $3\\times f(3)=18 \\implies f(3)=6 \\in Y$ (가능)\n- $f(1)=5$이면 $5\\times f(5)=18$을 만족하는 $f(5) \\in Y$가 없다. (불가)\n따라서 $f(1)=3$, $f(3)=6$이 확정된다.\n남은 치역의 원소 $\\{2, 5, 10\\}$을 $\\{2, 4, 5\\}$에 일대일 대응시켜야 하므로, 조건 (나) $f(2)+f(4)=12$에서 $\\{f(2), f(4)\\}=\\{2, 10\\}$이고 $f(5)=5$가 된다.\n그러므로 $f(2)=2$일 때 $f(2)+f(5)$는 최솟값 $2+5=7$을 갖는다.",
    "questionPlan": {
      "reason": "순수 이산 함수 논리 추론 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "순수 이산 함수 논리 추론 문항",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합성함수의 정의역 조건과 일대일 대응 조건을 결합해 함숫값을 순차 확정하는 문항이다.",
    "primaryMethod": "$f(1) \\in X \\cap Y$ 조건으로 가능한 후보를 3개로 좁힌 뒤 곱 조건으로 $f(1), f(3)$을 확정",
    "decisiveStep": "$f(1)=3, f(3)=6$ 확정 후 남은 원소 쌍으로 $f(5)=5$와 $f(2)=2$를 도출",
    "crossConceptKeys": [
      "CC_BIJECTION_COMP"
    ],
    "conditionKeys": [
      "COND_ONE_TO_ONE_ONTO",
      "COND_COMP_DEFINED"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-106",
    "problemTypeKey": "PT_ONE_TO_ONE_BIJECTION",
    "templateKey": "TPL_BIJECTION_JUDGMENT_CONDITION"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4.6,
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
    "category": "필요조건과 삼각형 내부의 원",
    "tags": [
      "필요조건",
      "내접원",
      "부등식의 영역"
    ],
    "content": "실수 $x, y$에 대한 두 조건 $p, q$의 진리집합이 각각<br>$P=\\{(x, y) \\mid -1\\le y\\le 3-\\dfrac{4}{3}|x|\\}$, $Q=\\{(x, y) \\mid x^2+(y-a)^2\\le b^2\\}$<br>일 때, $p$가 $q$이기 위한 필요조건이 되도록 하는 양수 $b$의 최댓값을 $M$, 그때의 $a$의 값을 $k$라 하자. $k+M$의 값은? [4.6점]<svg viewBox=\"0 0 240 190\" width=\"235\" height=\"185\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:8px auto;font-family:sans-serif;\"><line x1=\"20\" y1=\"120\" x2=\"220\" y2=\"120\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"120\" y1=\"15\" x2=\"120\" y2=\"175\" stroke=\"#64748b\" stroke-width=\"1.2\"/><text x=\"214\" y=\"114\" font-size=\"11\" fill=\"#475569\">x</text><text x=\"125\" y=\"24\" font-size=\"11\" fill=\"#475569\">y</text><text x=\"123\" y=\"132\" font-size=\"10\" fill=\"#475569\">O</text><polygon points=\"45,145 195,145 120,45\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"1.8\"/><circle cx=\"120\" cy=\"107.5\" r=\"37.5\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"1.6\" stroke-dasharray=\"4,3\"/><circle cx=\"120\" cy=\"107.5\" r=\"2.5\" fill=\"#dc2626\"/><text x=\"125\" y=\"42\" font-size=\"10\" fill=\"#0f172a\">(0, 3)</text><text x=\"24\" y=\"159\" font-size=\"10\" fill=\"#0f172a\">(-3, -1)</text><text x=\"182\" y=\"159\" font-size=\"10\" fill=\"#0f172a\">(3, -1)</text><text x=\"126\" y=\"106\" font-size=\"10\" fill=\"#dc2626\">(0, a)</text></svg>",
    "choices": [
      "$1$",
      "$\\dfrac{3}{2}$",
      "$2$",
      "$\\dfrac{5}{2}$",
      "$3$"
    ],
    "answer": "③",
    "solution": "집합 $P$가 나타내는 영역은 세 점 $A(0, 3)$, $B(-3, -1)$, $C(3, -1)$을 꼭짓점으로 하는 이등변삼각형의 내부 및 경계이다.\n$p$가 $q$이기 위한 필요조건이 되려면 $Q \\subset P$이어야 하므로, 중심이 $(0, a)$이고 반지름의 길이가 $b$인 원이 삼각형 $ABC$에 완전히 포함되어야 한다.\n따라서 양수 $b$가 최대일 때는 이 원이 삼각형 $ABC$의 내접원일 때이다.\n삼각형 $ABC$의 밑변의 길이는 $6$, 높이는 $4$, 두 빗변의 길이는 $\\sqrt{3^2+4^2}=5$이므로 둘레의 길이는 $16$, 넓이는 $\\dfrac{1}{2}\\times 6\\times 4=12$이다.\n내접원의 반지름의 길이를 $M$이라 하면 $\\dfrac{1}{2}\\times M\\times 16=12 \\implies M=\\dfrac{3}{2}$이다.\n또 중심 $(0, k)$는 밑변 $y=-1$로부터 위쪽으로 $M$만큼 떨어져 있으므로 $k=-1+\\dfrac{3}{2}=\\dfrac{1}{2}$이다.\n따라서 $k+M=\\dfrac{1}{2}+\\dfrac{3}{2}=2$이다.",
    "questionPlan": {
      "spec": "꼭짓점 (0,3), (-3,-1), (3,-1) 이등변삼각형과 내접원 중심 (0,a)",
      "mode": "SVG_EMBEDDED"
    },
    "solutionPlan": {
      "reason": "삼각형의 둘레와 넓이로 내접원 반지름을 바로 산출",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "진리집합 포함 관계를 삼각형 내접원 기하 조건으로 해석하는 고난도 문항이다.",
    "primaryMethod": "$Q \\subset P$의 극대 조건을 삼각형 $ABC$의 내접원으로 해석해 넓이 공식 $S=\\frac{1}{2}r(a+b+c)$를 적용",
    "decisiveStep": "삼각형의 변의 길이 $6, 5, 5$와 넓이 $12$로부터 내접원 반지름 $M=\\frac{3}{2}$과 중심 $y$좌표 $k=\\frac{1}{2}$을 구함",
    "crossConceptKeys": [
      "CC_LOGIC_GEOMETRY"
    ],
    "conditionKeys": [
      "COND_INSCRIBED_CIRCLE"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-096",
    "problemTypeKey": "PT_NEC_SUFF_RELATION",
    "templateKey": "TPL_NEC_SUFF_DIRECT_JUDGMENT"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 4.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-TRANSLATION",
    "conceptClusterKey": "H15-SA-12-TRANSLATION",
    "category": "평행이동한 삼각형의 공통부분의 넓이",
    "tags": [
      "평행이동",
      "삼각형의 넓이",
      "이차함수 최댓값"
    ],
    "content": "좌표평면 위에 네 점 $A(0, 3)$, $B(3, 0)$, $C(-3, 0)$, $D(0, -3)$이 있다. 실수 $t$ $(0<t<3)$에 대하여 세 점 $O, C, D$를 $x$축의 방향으로 $2t$만큼, $y$축의 방향으로 $t$만큼 평행이동한 점을 각각 $O', C', D'$이라 하자. 삼각형 $AOB$의 내부와 삼각형 $O'C'D'$의 내부의 공통부분의 넓이를 $S(t)$라 할 때, $S(t)$의 최댓값은? (단, $O$는 원점이다.) [4.8점]<svg viewBox=\"0 0 230 195\" width=\"225\" height=\"190\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:8px auto;font-family:sans-serif;\"><line x1=\"25\" y1=\"105\" x2=\"210\" y2=\"105\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"105\" y1=\"15\" x2=\"105\" y2=\"180\" stroke=\"#64748b\" stroke-width=\"1.2\"/><text x=\"204\" y=\"99\" font-size=\"11\" fill=\"#475569\">x</text><text x=\"110\" y=\"24\" font-size=\"11\" fill=\"#475569\">y</text><text x=\"93\" y=\"117\" font-size=\"10\" fill=\"#475569\">O</text><polygon points=\"105,35 105,105 175,105\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"1.8\"/><polygon points=\"35,105 105,105 105,175\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"1.4\" stroke-dasharray=\"4,3\"/><polygon points=\"100,75 170,75 170,145\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"1.6\"/><text x=\"80\" y=\"34\" font-size=\"10\" fill=\"#1d4ed8\">A(0,3)</text><text x=\"172\" y=\"118\" font-size=\"10\" fill=\"#1d4ed8\">B(3,0)</text><text x=\"16\" y=\"100\" font-size=\"10\" fill=\"#64748b\">C(-3,0)</text><text x=\"72\" y=\"182\" font-size=\"10\" fill=\"#64748b\">D(0,-3)</text><text x=\"173\" y=\"74\" font-size=\"10\" fill=\"#dc2626\">O'</text><text x=\"85\" y=\"74\" font-size=\"10\" fill=\"#dc2626\">C'</text><text x=\"173\" y=\"150\" font-size=\"10\" fill=\"#dc2626\">D'</text></svg>",
    "choices": [
      "$\\dfrac{15}{7}$",
      "$\\dfrac{18}{7}$",
      "$\\dfrac{20}{7}$",
      "$\\dfrac{22}{7}$",
      "$\\dfrac{25}{7}$"
    ],
    "answer": "②",
    "solution": "삼각형 $AOB$의 내부는 $x>0, y>0, x+y<3$이다.\n삼각형 $OCD$의 내부 $x<0, y<0, x+y>-3$을 $x$축으로 $2t$, $y$축으로 $t$만큼 평행이동한 삼각형 $O'C'D'$의 내부는\n$$x<2t, \\quad y<t, \\quad (x-2t)+(y-t)>-3 \\iff x+y>3t-3$$\n따라서 공통부분은 $0<x<2t$, $0<y<t$, $\\max(0, 3t-3)<x+y<3$이다.\n(i) $0<t\\le 1$일 때: $3t\\le 3$이므로 공통부분은 가로 $2t$, 세로 $t$인 직사각형 전체가 되어 $S(t)=2t^2$이고, 최댓값은 $S(1)=2$이다.\n(ii) $1<t\\le \\dfrac{3}{2}$일 때: 직사각형 $[0, 2t]\\times[0, t]$에서 좌하단 직각이등변삼각형($x+y\\le 3t-3$, 두 변 길이 $3t-3$)과 우상단 직각이등변삼각형($x+y\\ge 3$, 두 변 길이 $3t-3$)이 빠진다.\n$$S(t) = 2t^2 - 2\\times\\frac{1}{2}(3t-3)^2 = -7t^2+18t-9 = -7\\left(t-\\frac{9}{7}\\right)^2+\\frac{18}{7}$$\n$\\dfrac{9}{7}\\in\\left(1, \\dfrac{3}{2}\\right]$이므로 최댓값은 $\\dfrac{18}{7}$이다.\n(iii) $\\dfrac32<t<2$일 때는 $0<y<t$인 각 높이에서 $3t-3-y<x<3-y$이다. 이 구간은 $0<x<2t$ 안에 들어가므로 공통부분은 밑변의 길이가 $6-3t$이고 높이가 $t$인 평행사변형이다. 따라서 $S(t)=t(6-3t)=3-3(t-1)^2<\\dfrac94$이다.\n(iv) $2\\le t<3$일 때는 $3t-3\\ge3$이므로 공통부분이 없다.\n따라서 최댓값은 $\\dfrac{18}{7}$이다.",
    "questionPlan": {
      "spec": "삼각형 AOB와 평행이동된 삼각형 O'C'D'의 겹치는 영역 도식",
      "mode": "SVG_EMBEDDED"
    },
    "solutionPlan": {
      "reason": "구간별 직사각형 절단 넓이 이차식으로 직접 계산",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "비대칭 평행이동 $(2t, t)$에 따른 구간별 겹치는 넓이 함수를 세워 이차함수 최댓값을 구하는 최고난도 문항이다.",
    "primaryMethod": "부등식 영역 교집합을 직사각형에서 두 직각이등변삼각형을 빼는 식으로 구간별 표현함",
    "decisiveStep": "$1 < t \\le \\frac{3}{2}$ 구간에서 $S(t)=-7t^2+18t-9$의 꼭짓점 $t=\\frac{9}{7}$이 구간 안에 있음을 확인",
    "crossConceptKeys": [
      "CC_TRANSLATION_AREA_OPT"
    ],
    "conditionKeys": [
      "COND_INTERVAL_SPLIT",
      "COND_QUADRATIC_MAX"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-074",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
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
    "category": "구간별 절댓값 함수의 역함수 존재 조건",
    "tags": [
      "역함수",
      "일대일대응",
      "절댓값 함수",
      "합답형"
    ],
    "content": "함수 $f(x)=|ax+b|$에 대하여 함수 $g(x)$를 다음과 같이 정의하자.<br>$g(x)=\\begin{cases} -(x+1)^2+1 & (x<-1) \\\\ f(x) & (-1\\le x\\le 3) \\\\ (x-3)^2+5 & (x>3) \\end{cases}$<br>함수 $g(x)$의 치역이 실수 전체의 집합이고 역함수가 존재할 때, &lt;보기&gt;에서 옳은 것만을 있는 대로 고른 것은? [4.8점]<br>ㄱ. $|a|=1$<br>ㄴ. $g(3)=1$이면 $g^{-1}(4)=1$이다.<br>ㄷ. $f(-5)=f(1)$이면 $g(2)=4$이다.",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "④",
    "solution": "$x<-1$에서 $-(x+1)^2+1$은 증가하며 치역은 $(-\\infty, 1)$이다.\n$x>3$에서 $(x-3)^2+5$는 증가하며 치역은 $(5, \\infty)$이다.\n함수 $g(x)$의 치역이 실수 전체이고 역함수가 존재하려면 일대일 대응이어야 하므로, 구간 $[-1, 3]$에서 $f(x)=|ax+b|$가 일대일(단조)이면서 치역이 $[1, 5]$여야 한다.\n즉 $f(x)$는 $[-1, 3]$에서 꺾이지 않는 선분이고 양 끝 함숫값의 차가 $5-1=4$, 구간의 길이가 $3-(-1)=4$이므로 $|a|=\\dfrac{4}{4}=1$이다.\n- (경우 1: 증가) $f(-1)=1, f(3)=5$이면 $f(x)=|x+2|=x+2$ ($-1\\le x\\le 3$)\n- (경우 2: 감소) $f(-1)=5, f(3)=1$이면 $f(x)=|x-4|=-x+4$ ($-1\\le x\\le 3$)\nㄱ. $|a|=1$이므로 옳다. (참)\nㄴ. $g(3)=1$이면 경우 2이므로 $-1\\le x\\le 3$에서 $g(x)=-x+4$이다. 이때 $g(0)=4$이므로 $g^{-1}(4)=0 \\neq 1$이다. (거짓)\nㄷ. $f(-5)=f(1)$이면 $y=f(x)$의 대칭축이 $x=\\dfrac{-5+1}{2}=-2$이므로 경우 1($f(x)=|x+2|$)에 해당한다. 따라서 $g(2)=2+2=4$이다. (참)\n이상에서 옳은 것은 ㄱ, ㄷ이다.",
    "questionPlan": {
      "reason": "구간별 함수의 일대일대응 논리 분석",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "구간별 함수의 일대일대응 논리 분석",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "구간별 함수의 치역 분할과 절댓값 함수의 단조성·대칭축을 결합한 합답형 문항이다.",
    "primaryMethod": "양쪽 이차함수의 치역 $(-\\infty, 1)$과 $(5, \\infty)$로부터 중간 구간의 치역 $[1, 5]$와 단조성을 도출",
    "decisiveStep": "대칭축 $x=-2$를 이용해 증가/감소 두 경우 중 경우 1을 특정함",
    "crossConceptKeys": [
      "CC_BIJECTION_PIECEWISE"
    ],
    "conditionKeys": [
      "COND_SURJECTIVE_REAL",
      "COND_AXIS_SYMMETRY"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-106",
    "problemTypeKey": "PT_ONE_TO_ONE_BIJECTION",
    "templateKey": "TPL_BIJECTION_JUDGMENT_CONDITION"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "서답형 1",
    "sourceOrdinal": 21,
    "points": 6.0,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-DISTANCE_ANGLE",
    "conceptClusterKey": "H15-SA-10-DISTANCE_ANGLE",
    "category": "대칭이동과 두 원 위의 점 사이의 최단거리",
    "tags": [
      "대칭이동",
      "원의 방정식",
      "최단거리"
    ],
    "content": "<서답형 1> 그림과 같이 두 원 $C_1:(x+3)^2+(y+1)^2=4$와 $C_2:(x-6)^2+(y-8)^2=9$가 있다. 직선 $y=-x$ 위를 움직이는 점 $P$와 두 원 $C_1, C_2$ 위의 점 $A, B$에 대하여 $\\overline{AP}+\\overline{PB}$의 최솟값을 $m$이라 할 때, $(m+5)^2$의 값을 구하시오. [6점]<svg viewBox=\"0 0 240 200\" width=\"235\" height=\"195\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:8px auto;font-family:sans-serif;\"><line x1=\"20\" y1=\"125\" x2=\"220\" y2=\"125\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"100\" y1=\"15\" x2=\"100\" y2=\"185\" stroke=\"#64748b\" stroke-width=\"1.2\"/><text x=\"214\" y=\"119\" font-size=\"11\" fill=\"#475569\">x</text><text x=\"105\" y=\"24\" font-size=\"11\" fill=\"#475569\">y</text><line x1=\"40\" y1=\"65\" x2=\"160\" y2=\"185\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"163\" y=\"182\" font-size=\"10\" fill=\"#0f766e\">y=-x</text><circle cx=\"70\" cy=\"135\" r=\"20\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"1.6\"/><circle cx=\"70\" cy=\"135\" r=\"2.2\" fill=\"#1d4ed8\"/><text x=\"42\" y=\"166\" font-size=\"10\" fill=\"#1d4ed8\">C1</text><circle cx=\"160\" cy=\"45\" r=\"30\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"1.6\"/><circle cx=\"160\" cy=\"45\" r=\"2.2\" fill=\"#dc2626\"/><text x=\"184\" y=\"34\" font-size=\"10\" fill=\"#dc2626\">C2</text><circle cx=\"110\" cy=\"135\" r=\"2.8\" fill=\"#0f766e\"/><text x=\"115\" y=\"142\" font-size=\"10\" fill=\"#0f766e\">P</text></svg>",
    "choices": [],
    "answer": "$162$",
    "solution": "두 원의 중심을 각각 $O_1(-3,-1)$, $O_2(6,8)$이라 하자. 두 점 사이의 거리는 $9\\sqrt2$이다.\n삼각부등식에 의하여\n$$9\\sqrt2\\le 2+\\overline{AP}+\\overline{PB}+3$$\n이다. 직선 $y=-x$와 선분 $O_1O_2$의 교점 $P(-1,1)$에 대하여 $\\overline{O_1P}=2\\sqrt2>2$, $\\overline{PO_2}=7\\sqrt2>3$이다. 따라서 선분 $O_1P$ 위에 $A$, 선분 $PO_2$ 위에 $B$를 잡으면 등호가 성립한다.\n그러므로 $m=9\\sqrt2-5$이고 $(m+5)^2=162$이다.",
    "questionPlan": {
      "spec": "원 C1(-3,-1, r=2), 원 C2(6,8, r=3), 직선 y=-x 위 점 P",
      "mode": "SVG_EMBEDDED"
    },
    "solutionPlan": {
      "reason": "대칭이동 중심 거리 공식으로 최솟값 산출",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각부등식의 등호가 실제로 성립하도록 세 점을 선택해야 한다.",
    "primaryMethod": "두 원의 중심을 잇는 선분과 주어진 직선의 교점을 이용한다.",
    "decisiveStep": "두 중심 사이의 거리 $9\\sqrt2$에서 반지름의 합 $5$를 뺀 값이 최솟값이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REFLECTION_AXIS_Y_NEG_X"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-065",
    "problemTypeKey": "PT_POINT_LINE_DISTANCE",
    "templateKey": "TPL_DISTANCE_AREA_APPLICATION"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "서답형 2",
    "sourceOrdinal": 22,
    "points": 6.0,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-FUNCTION_RELATION",
    "conceptClusterKey": "H15-SB-03-FUNCTION_RELATION",
    "category": "부등식 조건을 만족하는 함수의 개수",
    "tags": [
      "함수",
      "일대일대응",
      "경우의 수"
    ],
    "content": "<서답형 2> 집합 $X=\\{1, 2, 3, 4\\}$에 대하여 함수 $f: X \\to X$가 집합 $X$의 모든 원소 $x$에 대하여 $f(x)\\ge |2x-5|$를 만족시킨다. 다음 물음에 답하시오. [6점]<br>(1) 함수 $f$의 개수를 구하시오.<br>(2) 일대일 대응 $f$의 개수를 구하시오.",
    "choices": [],
    "answer": "(1) $64$ (2) $4$",
    "solution": "(1) 각 $x \\in X$에 대하여 부등식 $f(x) \\ge |2x-5|$를 만족시키는 $f(x)$의 값을 구하면 다음과 같다.\n- $x=1$: $f(1) \\ge |2-5|=3 \\implies f(1) \\in \\{3, 4\\}$ ($2$가지)\n- $x=2$: $f(2) \\ge |4-5|=1 \\implies f(2) \\in \\{1, 2, 3, 4\\}$ ($4$가지)\n- $x=3$: $f(3) \\ge |6-5|=1 \\implies f(3) \\in \\{1, 2, 3, 4\\}$ ($4$가지)\n- $x=4$: $f(4) \\ge |8-5|=3 \\implies f(4) \\in \\{3, 4\\}$ ($2$가지)\n따라서 구하는 함수 $f$의 개수는 $2\\times 4\\times 4\\times 2 = 64$이다.\n(2) 일대일 대응이 되려면 $f(1), f(4)$가 모두 $\\{3, 4\\}$의 원소이므로 $\\{f(1), f(4)\\}=\\{3, 4\\}$가 되어야 한다. 이를 정하는 경우의 수는 $2!=2$가지이다.\n남은 $f(2), f(3)$은 남은 공역 원소 $\\{1, 2\\}$에 일대일 대응되어야 하므로 이를 정하는 경우의 수는 $2!=2$가지이다.\n따라서 구하는 일대일 대응 $f$의 개수는 $2\\times 2=4$이다.",
    "questionPlan": {
      "reason": "순수 집합·경우의 수 연산",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "순수 집합·경우의 수 연산",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값 부등식 조건으로 각 원소의 치역 후보를 구한 뒤 함수 및 일대일 대응 개수를 세는 서술형 문항이다.",
    "primaryMethod": "각 $x=1,2,3,4$별 허용 함숫값 집합을 나열한 뒤 곱의 법칙과 짝지어진 치역 제한을 적용",
    "decisiveStep": "$f(1), f(4) \\in \\{3, 4\\}$가 먼저 3, 4를 소진하므로 $f(2), f(3)$이 $\\{1, 2\\}$로 자동 제한됨을 포착",
    "crossConceptKeys": [
      "CC_FUNC_COUNTING"
    ],
    "conditionKeys": [
      "COND_POINTWISE_BOUND"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-106",
    "problemTypeKey": "PT_ONE_TO_ONE_BIJECTION",
    "templateKey": "TPL_BIJECTION_JUDGMENT_CONDITION"
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "서답형 3",
    "sourceOrdinal": 23,
    "points": 8.0,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-01",
    "subUnitKey": "H15-SB-01-SET_BASIC",
    "conceptClusterKey": "H15-SB-01-SET_BASIC",
    "category": "짝수 합 부분집합의 원소합 집계",
    "tags": [
      "집합",
      "부분집합",
      "원소의 합"
    ],
    "content": "<서답형 3> 집합 $X=\\{1, 2, 3, 4, 5\\}$의 부분집합 중에서 다음 조건을 만족시키는 집합을 $A_1, A_2, A_3, \\ldots, A_n$이라 하고, 집합 $A_i$의 모든 원소의 합을 $S(A_i)$ $(i=1, 2, \\ldots, n)$이라 하자. $S(A_1)+S(A_2)+\\cdots+S(A_n)$의 값을 구하시오. [8점]<br>(가) $n(A_i)\\ge 2$<br>(나) $S(A_i)$는 짝수이다.",
    "choices": [],
    "answer": "$114$",
    "solution": "$X=\\{1, 2, 3, 4, 5\\}$에서 홀수는 $1, 3, 5$의 $3$개, 짝수는 $2, 4$의 $2$개이다.\n부분집합 $A_i$의 모든 원소의 합 $S(A_i)$가 짝수가 되려면 $A_i$에 포함된 홀수의 개수가 $0$개 또는 $2$개이어야 한다.\n(i) 홀수를 $0$개 포함하는 경우: 짝수 $\\{2, 4\\}$의 부분집합 중 원소의 개수가 $2$개 이상인 집합은 $\\{2, 4\\}$의 $1$개뿐이고, 원소의 합은 $2+4=6$이다.\n(ii) 홀수를 $2$개 포함하는 경우: 홀수 $\\{1, 3, 5\\}$에서 $2$개를 고르는 경우의 수는 $\\{1, 3\\}, \\{1, 5\\}, \\{3, 5\\}$의 $3$가지이고, 짝수 $\\{2, 4\\}$에서 원소를 고르는 경우의 수는 $\\varnothing, \\{2\\}, \\{4\\}, \\{2, 4\\}$의 $4$가지이므로 모든 경우가 조건 (가) $n(A_i)\\ge 2$를 만족한다.\n총 $3\\times 4=12$개의 부분집합에서\n- 세 홀수 쌍 $\\{1, 3\\}, \\{1, 5\\}, \\{3, 5\\}$는 각각 $4$번씩 등장하므로 홀수들의 합은 $4\\times\\{(1+3)+(1+5)+(3+5)\\}=4\\times 18=72$이다.\n- 두 짝수 $2, 4$는 각각 $3\\times 2=6$번씩 등장하므로 짝수들의 합은 $6\\times(2+4)=36$이다.\n따라서 구하는 총합은 $6+72+36=114$이다.",
    "questionPlan": {
      "reason": "순수 집합 원소합 집계 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "순수 집합 원소합 집계 문항",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부분집합 원소 합의 기우성 조건과 원소 개수 조건을 결합해 각 원소의 등장 횟수로 총합을 계산하는 서술형 문항이다.",
    "primaryMethod": "홀수의 개수가 $0$개 또는 $2$개인 경우로 나누고 각 원소가 부분집합에 등장하는 횟수를 세어 합산",
    "decisiveStep": "홀수 $2$개를 포함하면 짝수 선택에 관계없이 $n(A_i)\\ge 2$가 자동 충족됨을 파악",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_EVEN_SUM",
      "COND_MIN_CARDINALITY"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-083",
    "problemTypeKey": "PT_SUBSET_COUNT",
    "templateKey": "TPL_SUBSET_COUNT_POWERSET_BASIC"
  }
];
