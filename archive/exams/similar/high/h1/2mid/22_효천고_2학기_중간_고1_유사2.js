window.examTitle = "22_효천고_2학기_중간_고1_유사2";
window.examDisplayTitle = "2022 효천고 2학기 중간고사 고1 수학 유사2";
window.examMeta = {
  "stem": "22_효천고_2학기_중간_고1_유사2",
  "sourceArchiveFile": "original/high/h1/2mid/22_효천고_2학기_중간_고1_기출.js",
  "examFolder": "2mid",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 22,
  "totalScore": 100.0,
  "ans_seq": [
    1,
    3,
    2,
    5,
    5,
    1,
    1,
    4,
    4,
    3,
    2,
    4,
    1,
    2,
    4,
    5,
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
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-TRANSLATION",
    "conceptClusterKey": "H15-SA-12-TRANSLATION",
    "category": "도형의 이동",
    "tags": [
      "평행이동",
      "점의 이동"
    ],
    "content": "점 $(a, b)$를 $x$축의 방향으로 $-3$만큼, $y$축의 방향으로 $4$만큼 평행이동한 점의 좌표가 $(2, -3)$일 때, 점 $(a, b)$의 좌표는? [3.5점]",
    "choices": [
      "$(5, -7)$",
      "$(-1, 1)$",
      "$(5, 1)$",
      "$(-1, -7)$",
      "$(7, -5)$"
    ],
    "answer": "①",
    "solution": "점 $(a, b)$를 $x$축의 방향으로 $-3$만큼, $y$축의 방향으로 $4$만큼 평행이동한 점의 좌표는 $(a-3, b+4)$이다.\n$a-3=2$에서 $a=5$이고, $b+4=-3$에서 $b=-7$이다.\n따라서 점 $(a, b)$의 좌표는 $(5, -7)$이다.\n따라서 정답은 ①이다.",
    "questionPlan": {
      "reason": "평행이동된 점의 좌표로부터 이동 전 원래 점의 좌표를 역산하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "a-3=2, b+4=-3으로부터 (a,b)=(5,-7)을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이동 결과를 묻는 순방향에서 이동 후 좌표 $(2, -3)$을 주고 이동 전 좌표 $(a, b)$를 역산하도록 전환했다.",
    "primaryMethod": "평행이동 공식 $(a-3, b+4)=(2, -3)$을 세운다.",
    "decisiveStep": "$a=5, b=-7$을 구해 $(5, -7)$을 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "DIRECT",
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
    "points": 3.5,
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
      "명제의 대우",
      "삼단논법"
    ],
    "content": "두 명제 $p\\to\\sim q$와 $r\\to q$가 모두 참일 때, 다음 명제 중 항상 참인 것은? [3.5점]",
    "choices": [
      "$p\\to r$",
      "$\\sim r\\to p$",
      "$r\\to\\sim p$",
      "$q\\to p$",
      "$\\sim p\\to r$"
    ],
    "answer": "③",
    "solution": "명제 $r\\to q$가 참이므로 그 대우 $\\sim q\\to\\sim r$도 참이다.\n주어진 명제 $p\\to\\sim q$와 $\\sim q\\to\\sim r$가 모두 참이므로 삼단논법에 의하여 $p\\to\\sim r$이 참이고,\n그 대우 $r\\to\\sim p$도 항상 참이다.\n따라서 정답은 ③이다.",
    "questionPlan": {
      "reason": "두 명제의 대우와 삼단논법을 결합해 항상 참인 명제를 도출하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "r->q의 대우 ~q->~r과 p->~q를 연결해 p->~r 및 대우 r->~p가 참임을 보이는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단일 명제의 대우 고르기에서 두 명제 $p\\to\\sim q$와 $r\\to q$의 대우·삼단논법 추론으로 확장했다.",
    "primaryMethod": "$r\\to q$의 대우 $\\sim q\\to\\sim r$을 $p\\to\\sim q$와 연결한다.",
    "decisiveStep": "삼단논법으로 얻은 $p\\to\\sim r$의 대우 $r\\to\\sim p$를 찾는다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-095",
    "problemTypeKey": "PT_PROPOSITION_TRANSFORM",
    "templateKey": "TPL_CONVERSE_CONTRAPOSITIVE_CONSTRUCTION"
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
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-FUNCTION_RELATION",
    "conceptClusterKey": "H15-SB-03-FUNCTION_RELATION",
    "category": "함수",
    "tags": [
      "함수의 그래프",
      "수직선 판정"
    ],
    "content": "다음 중 실수 전체의 집합 $X$에서 실수 전체의 집합 $Y$로의 함수의 그래프가 아닌 것은? [3.5점]<div style=\"display:grid;grid-template-columns:repeat(3,minmax(100px,1fr));gap:8px;margin:12px 0;max-width:360px;\"><div style=\"text-align:center;border:1px solid #e5e7eb;border-radius:6px;padding:5px;background:#fff;\"><div style=\"font-size:12px;font-weight:bold;margin-bottom:2px;\">①</div><svg viewBox=\"0 0 100 90\" width=\"100\" height=\"90\"><line x1=\"10\" y1=\"45\" x2=\"90\" y2=\"45\" stroke=\"#64748b\" stroke-width=\"1\"/><line x1=\"50\" y1=\"8\" x2=\"50\" y2=\"82\" stroke=\"#64748b\" stroke-width=\"1\"/><path d=\"M 20 15 Q 50 75 80 15\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2\"/><text x=\"88\" y=\"54\" font-size=\"8\" fill=\"#475569\">x</text><text x=\"53\" y=\"14\" font-size=\"8\" fill=\"#475569\">y</text><text x=\"41\" y=\"54\" font-size=\"8\" fill=\"#475569\">O</text></svg></div><div style=\"text-align:center;border:1px solid #e5e7eb;border-radius:6px;padding:5px;background:#fff;\"><div style=\"font-size:12px;font-weight:bold;margin-bottom:2px;\">②</div><svg viewBox=\"0 0 100 90\" width=\"100\" height=\"90\"><line x1=\"10\" y1=\"45\" x2=\"90\" y2=\"45\" stroke=\"#64748b\" stroke-width=\"1\"/><line x1=\"50\" y1=\"8\" x2=\"50\" y2=\"82\" stroke=\"#64748b\" stroke-width=\"1\"/><path d=\"M 80 15 Q 20 45 80 75\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2\"/><text x=\"88\" y=\"54\" font-size=\"8\" fill=\"#475569\">x</text><text x=\"53\" y=\"14\" font-size=\"8\" fill=\"#475569\">y</text><text x=\"41\" y=\"54\" font-size=\"8\" fill=\"#475569\">O</text></svg></div><div style=\"text-align:center;border:1px solid #e5e7eb;border-radius:6px;padding:5px;background:#fff;\"><div style=\"font-size:12px;font-weight:bold;margin-bottom:2px;\">③</div><svg viewBox=\"0 0 100 90\" width=\"100\" height=\"90\"><line x1=\"10\" y1=\"45\" x2=\"90\" y2=\"45\" stroke=\"#64748b\" stroke-width=\"1\"/><line x1=\"50\" y1=\"8\" x2=\"50\" y2=\"82\" stroke=\"#64748b\" stroke-width=\"1\"/><line x1=\"20\" y1=\"72\" x2=\"80\" y2=\"18\" stroke=\"#1d4ed8\" stroke-width=\"2\"/><text x=\"88\" y=\"54\" font-size=\"8\" fill=\"#475569\">x</text><text x=\"53\" y=\"14\" font-size=\"8\" fill=\"#475569\">y</text><text x=\"41\" y=\"54\" font-size=\"8\" fill=\"#475569\">O</text></svg></div><div style=\"text-align:center;border:1px solid #e5e7eb;border-radius:6px;padding:5px;background:#fff;\"><div style=\"font-size:12px;font-weight:bold;margin-bottom:2px;\">④</div><svg viewBox=\"0 0 100 90\" width=\"100\" height=\"90\"><line x1=\"10\" y1=\"45\" x2=\"90\" y2=\"45\" stroke=\"#64748b\" stroke-width=\"1\"/><line x1=\"50\" y1=\"8\" x2=\"50\" y2=\"82\" stroke=\"#64748b\" stroke-width=\"1\"/><polyline points=\"20,18 50,45 80,18\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2\"/><text x=\"88\" y=\"54\" font-size=\"8\" fill=\"#475569\">x</text><text x=\"53\" y=\"14\" font-size=\"8\" fill=\"#475569\">y</text><text x=\"41\" y=\"54\" font-size=\"8\" fill=\"#475569\">O</text></svg></div><div style=\"text-align:center;border:1px solid #e5e7eb;border-radius:6px;padding:5px;background:#fff;\"><div style=\"font-size:12px;font-weight:bold;margin-bottom:2px;\">⑤</div><svg viewBox=\"0 0 100 90\" width=\"100\" height=\"90\"><line x1=\"10\" y1=\"45\" x2=\"90\" y2=\"45\" stroke=\"#64748b\" stroke-width=\"1\"/><line x1=\"50\" y1=\"8\" x2=\"50\" y2=\"82\" stroke=\"#64748b\" stroke-width=\"1\"/><path d=\"M 22 72 C 42 70, 58 20, 78 18\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2\"/><text x=\"88\" y=\"54\" font-size=\"8\" fill=\"#475569\">x</text><text x=\"53\" y=\"14\" font-size=\"8\" fill=\"#475569\">y</text><text x=\"41\" y=\"54\" font-size=\"8\" fill=\"#475569\">O</text></svg></div></div>",
    "choices": [
      "①",
      "②",
      "③",
      "④",
      "⑤"
    ],
    "answer": "②",
    "solution": "함수의 그래프가 되려면 임의의 실수 $a$에 대하여 직선 $x=a$와 그래프가 오직 한 점에서 만나야 한다.\n②의 그래프는 직선 $x=3$ 등 $y$축에 평행한 직선과 두 점에서 만나므로 함수의 그래프가 아니다.\n따라서 정답은 ②이다.",
    "questionPlan": {
      "summary": "포물선 ①, 수평 포물선 ②, 직선 ③, V자 그래프 ④, S자 곡선 ⑤의 5개 좌표평면 SVG 격자",
      "elements": [
        "axes",
        "paths",
        "line",
        "polyline"
      ],
      "mode": "RENDERED_SVG"
    },
    "solutionPlan": {
      "reason": "수직선 x=a와의 교점이 2개인 수평 포물선 ②가 함수가 아님을 판정하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원본에 누락된 5개 함수 판별 그래프를 인라인 SVG 5종 격자로 직접 구현하고 수평 포물선을 ②번에 배치했다.",
    "primaryMethod": "각 그래프에 $y$축과 평행한 직선 $x=a$를 그어 교점 개수를 확인한다.",
    "decisiveStep": "②가 직선 $x=a$와 두 점에서 만나 함수가 아님을 판정한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-100",
    "problemTypeKey": "PT_FUNCTION_DEFINITION_JUDGMENT",
    "templateKey": "TPL_FUNCTION_JUDGMENT_MAPPING"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 3.6,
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
      "상수함수",
      "항등함수"
    ],
    "content": "자연수 전체의 집합 $X$에서 $X$로의 두 함수 $f, g$에 대하여 $f$는 상수함수, $g$는 항등함수이고 $f(5)=4$일 때, $\\{f(1)+g(1)\\}+\\{f(2)+g(2)\\}+\\cdots+\\{f(10)+g(10)\\}$의 값은? [3.6점]",
    "choices": [
      "$55$",
      "$65$",
      "$75$",
      "$85$",
      "$95$"
    ],
    "answer": "⑤",
    "solution": "$f$는 상수함수이고 $f(5)=4$이므로 모든 자연수 $x$에 대하여 $f(x)=4$이다.\n$g$는 항등함수이므로 모든 자연수 $x$에 대하여 $g(x)=x$이다.\n따라서\n$f(1)+f(2)+\\cdots+f(10)=4\\times 10=40$,\n$g(1)+g(2)+\\cdots+g(10)=1+2+\\cdots+10=55$\n이므로 구하는 식의 값은 $40+55=95$이다.\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "reason": "상수함수 f와 항등함수 g의 1부터 10까지 함숫값 합을 각각 계산해 더하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "f의 합 4*10=40과 g의 합 1+...+10=55를 더해 95를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단독 상수함수의 합에 항등함수 $g(x)=x$의 합을 결합해 두 함수의 성질을 동시에 적용하게 했다.",
    "primaryMethod": "$f(x)=4$($10$개 합 $40$)와 $g(x)=x$($1$부터 $10$까지 합 $55$)를 분리해 계산한다.",
    "decisiveStep": "$40+55=95$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-107",
    "problemTypeKey": "PT_SPECIAL_FUNCTION_PROPERTIES",
    "templateKey": "TPL_SPECIAL_FUNCTION_DIRECT"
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
    "standardUnitKey": "H15-SB-02",
    "subUnitKey": "H15-SB-02-PROOF",
    "conceptClusterKey": "H15-SB-02-PROOF",
    "category": "명제",
    "tags": [
      "산술평균과 기하평균",
      "최솟값"
    ],
    "content": "$x>1$일 때, $4x+\\dfrac{16}{x-1}$은 $x=a$에서 최솟값 $b$를 갖는다. $a+b$의 값은? [3.7점]",
    "choices": [
      "$16$",
      "$18$",
      "$19$",
      "$20$",
      "$23$"
    ],
    "answer": "⑤",
    "solution": "$x>1$이므로 $x-1>0$이다. 산술평균과 기하평균의 관계에 의하여\n$$4x+\\dfrac{16}{x-1}=4(x-1)+\\dfrac{16}{x-1}+4\\ge 2\\sqrt{4(x-1)\\cdot\\dfrac{16}{x-1}}+4=2\\times 8+4=20$$\n이다. 이때 등호는 $4(x-1)=\\dfrac{16}{x-1}$, 즉 $(x-1)^2=4$에서 $x-1=2$ ($x>1$), 그러므로 $x=3$일 때 성립한다.\n따라서 $a=3, b=20$이므로 $a+b=3+20=23$이다.\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "reason": "일차항 계수가 4인 유리식의 최솟값과 등호 성립 조건 x=a를 함께 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "4(x-1)+16/(x-1)+4>=20과 등호 조건 x=3으로부터 a+b=23을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차항 계수를 $4$로 두고 최솟값뿐 아니라 등호가 성립하는 $x$의 값 $a$까지 함께 구해 $a+b$를 묻도록 발전시켰다.",
    "primaryMethod": "$4(x-1)+\\dfrac{16}{x-1}+4$로 변형해 산술-기하평균으로 최솟값 $b=20$을 구한다.",
    "decisiveStep": "등호 조건 $4(x-1)=\\dfrac{16}{x-1}$에서 $a=3$을 구해 $a+b=23$을 계산한다.",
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
      "합성함수",
      "반복 합성"
    ],
    "content": "함수 $f(x)=2x+1$에 대하여 $f^1(x)=f(x)$, $f^{n+1}(x)=(f\\circ f^n)(x)$ (단, $n$은 자연수)로 정의할 때, $f^n(1)=63$을 만족시키는 자연수 $n$의 값은? [3.8점]",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "①",
    "solution": "$f^1(1)=f(1)=2(1)+1=3$\n$f^2(1)=f(3)=2(3)+1=7$\n$f^3(1)=f(7)=2(7)+1=15$\n$f^4(1)=f(15)=2(15)+1=31$\n$f^5(1)=f(31)=2(31)+1=63$\n따라서 $f^n(1)=63$을 만족시키는 자연수 $n$의 값은 $5$이다.\n따라서 정답은 ①이다.",
    "questionPlan": {
      "reason": "일차함수 f(x)=2x+1의 반복 합성 결과 f^n(1)=63으로부터 합성 횟수 n을 역산하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "f^1(1)=3부터 차례로 7, 15, 31, 63을 구해 n=5를 확정하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 평행이동 $f(x)=x+k$를 배수 이동 $f(x)=2x+1$로 바꾸고 함숫값 대신 반복 횟수 $n$을 구하도록 역할을 전환했다.",
    "primaryMethod": "$f^1(1)=3$부터 차례대로 $2$배 후 $1$을 더해 $63$이 되는 단계를 찾는다.",
    "decisiveStep": "$f^5(1)=63$에서 $n=5$를 확정한다.",
    "crossConceptKeys": [],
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
    "points": 3.9,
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
      "구간별 정의 함수"
    ],
    "content": "실수 전체의 집합에서 정의된 함수<br>$$f(x)=\\begin{cases} -2x+5 & (x\\ge 1) \\\\ (a-3)x+6-a & (x<1) \\end{cases}$$<br>가 일대일대응일 때, 상수 $a$의 값의 범위는? [3.9점]",
    "choices": [
      "$a<3$",
      "$a>3$",
      "$a\\le 3$",
      "$a\\ge 3$",
      "$0<a<3$"
    ],
    "answer": "①",
    "solution": "$x=1$에서 $x\\ge 1$일 때의 함숫값은 $-2(1)+5=3$이고, $x<1$인 부분의 경계값은 $(a-3)(1)+6-a=3$이므로 두 직선은 점 $(1, 3)$에서 만난다.\n실수 전체의 집합에서 일대일대응이 되려면 두 구간의 기울기의 부호가 같아야 한다.\n$x\\ge 1$에서 기울기가 $-2<0$이므로 $x<1$에서의 기울기 $a-3$도 음수이어야 한다.\n따라서 $a-3<0$, 즉 $a<3$이다.\n따라서 정답은 ①이다.",
    "questionPlan": {
      "reason": "x=1에서 이어지는 구간별 일차함수가 일대일대응이 되기 위한 기울기 부호 조건을 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "(1,3)에서 연속임을 확인하고 x>=1의 기울기 -2와 같은 부호 조건 a-3<0에서 a<3을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "경계점을 $x=0$에서 $x=1$로 옮기고 $x\\ge 1$ 기울기를 음수로 바꾸어 두 구간이 $(1, 3)$에서 만나며 감소 일대일대응이 되게 했다.",
    "primaryMethod": "$x=1$에서 두 식의 값이 모두 $3$으로 일치함을 확인하고 $x\\ge 1$의 기울기가 음수임을 본다.",
    "decisiveStep": "기울기 곱 조건에 따라 $a-3<0$, 즉 $a<3$을 구한다.",
    "crossConceptKeys": [
      "CC_PIECEWISE_FUNC"
    ],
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
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-COMPOSITE_FUNCTION",
    "conceptClusterKey": "H15-SB-03-COMPOSITE_FUNCTION",
    "category": "함수",
    "tags": [
      "합성함수의 교환법칙",
      "함숫값"
    ],
    "content": "두 함수 $f(x)=3x-2$, $g(x)=-2x+k$가 $f\\circ g=g\\circ f$를 만족시킬 때, $(f\\circ g)(-1)$의 값은? (단, $k$는 상수) [4점]",
    "choices": [
      "$7$",
      "$9$",
      "$11$",
      "$13$",
      "$15$"
    ],
    "answer": "④",
    "solution": "$(f\\circ g)(x)=f(-2x+k)=3(-2x+k)-2=-6x+3k-2$,\n$(g\\circ f)(x)=g(3x-2)=-2(3x-2)+k=-6x+k+4$\n이다. $f\\circ g=g\\circ f$이므로 상수항을 비교하면\n$3k-2=k+4 \\implies 2k=6 \\implies k=3$이다.\n따라서 $g(x)=-2x+3$이므로 $g(-1)=-2(-1)+3=5$이고,\n$(f\\circ g)(-1)=f(g(-1))=f(5)=3(5)-2=13$이다.\n따라서 정답은 ④이다.",
    "questionPlan": {
      "reason": "두 일차함수의 합성 교환법칙 f o g = g o f로 상수 k를 구한 뒤 (f o g)(-1)을 계산하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "상수항 비교 3k-2=k+4에서 k=3을 구하고 f(g(-1))=f(5)=13을 계산하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 $g(2)$ 계산에서 $k$를 확정한 뒤 다시 합성함숫값 $(f\\circ g)(-1)$을 구하도록 단계를 발전시켰다.",
    "primaryMethod": "$(f\\circ g)(x)$와 $(g\\circ f)(x)$의 상수항을 비교해 $k=3$을 구한다.",
    "decisiveStep": "$g(-1)=5$를 대입해 $f(5)=13$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-102",
    "problemTypeKey": "PT_COMPOSITION_EVALUATION",
    "templateKey": "TPL_COMPOSITION_VALUE_DIRECT"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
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
      "필요조건",
      "진리집합"
    ],
    "content": "전체집합 $U$에서 두 조건 $p, q$의 진리집합을 각각 $P, Q$라 하자. $p$는 $\\sim q$이기 위한 필요조건이지만 충분조건은 아닐 때, 다음 중 항상 옳은 것이 아닌 것은? (단, $P\\ne\\varnothing, Q\\ne\\varnothing, P\\ne U, Q\\ne U$) [4.1점]",
    "choices": [
      "$P\\cup Q=U$",
      "$Q^C\\subset P$",
      "$P^C-Q=\\varnothing$",
      "$P\\cap Q=\\varnothing$",
      "$P^C\\cap Q=P^C$"
    ],
    "answer": "④",
    "solution": "$p$가 $\\sim q$이기 위한 필요조건이지만 충분조건이 아니므로 $Q^C\\subset P$이고 $Q^C\\ne P$이다.\n① $Q^C\\subset P$의 양변에 $Q$를 합집합하면 $U=Q^C\\cup Q\\subset P\\cup Q\\subset U$이므로 $P\\cup Q=U$이다. (참)\n② $Q^C\\subset P$이다. (참)\n③ $Q^C\\subset P$의 대우로 $P^C\\subset Q$이므로 $P^C-Q=\\varnothing$이다. (참)\n④ $Q^C\\ne\\varnothing$이고 $Q^C\\subsetneq P$이므로 $P$는 $Q$의 원소를 적어도 하나 포함해야 한다. 따라서 $P\\cap Q\\ne\\varnothing$이므로 $P\\cap Q=\\varnothing$은 거짓이다.\n⑤ $P^C\\subset Q$이므로 $P^C\\cap Q=P^C$이다. (참)\n따라서 옳지 않은 것은 ④이다.",
    "questionPlan": {
      "reason": "필요조건이지만 충분조건이 아닌 관계로부터 진리집합 포함 관계와 거짓인 집합 등식을 판별하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "Q^C⊂neq P에서 P∪Q=U, P^C⊂Q는 성립하나 P∩Q≠∅이므로 ④가 거짓임을 판별하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "‘충분조건이지만 필요조건 아님’($Q\\subsetneq P^C$)을 ‘필요조건이지만 충분조건 아님’($Q^C\\subsetneq P$)으로 반전해 여집합 포함 관계를 판별하게 했다.",
    "primaryMethod": "$p$가 $\\sim q$의 필요조건이므로 $Q^C\\subsetneq P$, 즉 $P^C\\subsetneq Q$로 변환한다.",
    "decisiveStep": "$Q^C\\subsetneq P$와 $Q^C\\ne\\varnothing$에서 $P\\cap Q\\ne\\varnothing$임을 확인해 ④를 고른다.",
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
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.2,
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
    "content": "영화를 관람한 학생 $52$명 중 공포 영화를 관람한 학생은 $34$명, 공상 과학 영화를 관람한 학생은 $28$명이다. 두 영화를 모두 관람한 학생 수를 $x$라 할 때, $x$의 최댓값과 최솟값의 차는? [4.2점]",
    "choices": [
      "$14$",
      "$16$",
      "$18$",
      "$20$",
      "$22$"
    ],
    "answer": "③",
    "solution": "전체 학생 집합을 $U$, 공포 영화와 공상 과학 영화를 관람한 학생 집합을 각각 $A, B$라 하면\n$n(U)=52, n(A)=34, n(B)=28, x=n(A\\cap B)$이다.\n$B\\subset A$일 때 $x$가 최대이므로 최댓값은 $28$이다.\n또 $n(A\\cup B)\\le 52$이므로 $x=34+28-n(A\\cup B)\\ge 62-52=10$에서 최솟값은 $10$이다.\n따라서 최댓값과 최솟값의 차는 $28-10=18$이다.\n따라서 정답은 ③이다.",
    "questionPlan": {
      "reason": "교집합 원소 수의 최댓값과 최솟값을 구해 그 차를 계산하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "최댓값 28, 최솟값 34+28-52=10을 구해 차 18을 계산하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "최댓값과 최솟값의 합 대신 두 극값의 차를 구하도록 목표를 전환했다.",
    "primaryMethod": "최댓값 $\\min(34, 28)=28$과 최솟값 $34+28-52=10$을 구한다.",
    "decisiveStep": "$28-10=18$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-087",
    "problemTypeKey": "PT_SET_CARDINALITY",
    "templateKey": "TPL_OPERATION_CARDINALITY_COMPOSITE"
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
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-01",
    "subUnitKey": "H15-SB-01-SET_OPERATION",
    "conceptClusterKey": "H15-SB-01-SET_OPERATION",
    "category": "집합",
    "tags": [
      "집합의 연산법칙",
      "포함 관계"
    ],
    "content": "전체집합 $U$의 두 부분집합 $A, B$에 대하여 $(A\\cap B^C)\\cup(B-A)^C=U$가 성립할 때, 다음 중 항상 옳은 것은? [4.3점]",
    "choices": [
      "$A\\subset B$",
      "$B\\subset A$",
      "$A\\cap B=\\varnothing$",
      "$A\\cup B=U$",
      "$A^C\\subset B$"
    ],
    "answer": "②",
    "solution": "$(B-A)^C=(B\\cap A^C)^C=B^C\\cup A$이므로 주어진 좌변을 정리하면\n$(A\\cap B^C)\\cup(B^C\\cup A)=A\\cup B^C=U$\n이다. 양변의 여집합을 취하면 $(A\\cup B^C)^C=A^C\\cap B=B-A=\\varnothing$이므로 $B\\subset A$가 항상 성립한다.\n따라서 정답은 ②이다.",
    "questionPlan": {
      "reason": "드모르간의 법칙과 흡수법칙으로 집합 방정식을 간단히 해 B⊂A를 도출하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "좌변을 A∪B^C=U로 정리하고 여집합을 취해 B-A=∅, 즉 B⊂A를 얻는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$A=B$가 도출되던 기존 식을 $(A\\cap B^C)\\cup(B-A)^C=U$로 바꾸어 여집합을 통해 $B\\subset A$ 포함 관계를 끌어내게 했다.",
    "primaryMethod": "$(B-A)^C=A\\cup B^C$로 변형해 좌변을 $A\\cup B^C=U$로 간단히 한다.",
    "decisiveStep": "양변의 여집합 $A^C\\cap B=\\varnothing$에서 $B\\subset A$를 도출한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-091",
    "problemTypeKey": "PT_SET_OPERATION_LAW",
    "templateKey": "TPL_OPERATION_LAW_JUDGMENT"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.4,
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
      "대칭차집합",
      "집합의 원소"
    ],
    "content": "두 집합 $A=\\{4, a, a^2+1\\}$, $B=\\{4, a-1, 5\\}$에 대하여 $(A-B)\\cup(B-A)=\\{1, 2\\}$이다. 집합 $A$의 모든 원소의 합을 $b$라 할 때, $b-a$의 값은? [4.4점]",
    "choices": [
      "$3$",
      "$5$",
      "$7$",
      "$9$",
      "$11$"
    ],
    "answer": "④",
    "solution": "$(A-B)\\cup(B-A)=\\{1, 2\\}$이고 $5\\in B$이므로 $5\\notin (A-B)\\cup(B-A)$이어야 한다. 따라서 $5\\in A$이다.\n$a=5$이면 $A=\\{4, 5, 26\\}$이 되어 $26\\in A-B$가 되므로 모순이다.\n$a^2+1=5$이면 $a=2$ 또는 $a=-2$이다.\n(i) $a=2$일 때, $A=\\{4, 2, 5\\}$, $B=\\{4, 1, 5\\}$이므로 $(A-B)\\cup(B-A)=\\{1, 2\\}$가 성립한다.\n(ii) $a=-2$일 때, $A=\\{4, -2, 5\\}$, $B=\\{4, -3, 5\\}$이므로 $(A-B)\\cup(B-A)=\\{-3, -2\\}$가 되어 모순이다.\n따라서 $a=2$이고 $b=4+2+5=11$이므로 $b-a=11-2=9$이다.\n따라서 정답은 ④이다.",
    "questionPlan": {
      "reason": "대칭차집합 {1,2} 조건과 공통 원소 5∈A 추론으로 미지수 a와 원소 합을 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "5∈A로부터 a^2+1=5(a=±2)를 추려내고 a=2일 때 {1,2}가 성립함을 확인해 b-a=9를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원소 식을 $A=\\{4, a, a^2+1\\}, B=\\{4, a-1, 5\\}$로 재설계해 $5\\in A$ 조건으로 $a=2$를 유일하게 거르게 했다.",
    "primaryMethod": "$5\\in B$가 대칭차집합 $\\{1, 2\\}$에 없으므로 $5\\in A$임을 먼저 이끌어낸다.",
    "decisiveStep": "$a^2+1=5$의 두 후보 $a=2, -2$ 중 대칭차집합이 $\\{1, 2\\}$인 $a=2$를 확정한다.",
    "crossConceptKeys": [
      "CC_CASE_ANALYSIS"
    ],
    "conditionKeys": [
      "COND_SYM_DIFF_SET"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-091",
    "problemTypeKey": "PT_SET_OPERATION_LAW",
    "templateKey": "TPL_OPERATION_LAW_JUDGMENT"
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
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-REFLECTION",
    "conceptClusterKey": "H15-SA-12-REFLECTION",
    "category": "도형의 이동",
    "tags": [
      "대칭이동",
      "최단거리"
    ],
    "content": "그림과 같이 좌표평면 위의 두 점 $A(5, 4)$, $B(1, -7)$에 대하여 두 점 $P, Q$가 각각 직선 $y=x$, $y$축 위를 움직일 때, $\\overline{AP}+\\overline{PQ}+\\overline{QB}$의 최솟값은? [4.5점]<div style=\"margin:12px 0;text-align:center;\"><svg viewBox=\"0 0 220 205\" width=\"220\" height=\"205\" style=\"max-width:100%;height:auto;background:#fff;border:1px solid #e5e7eb;border-radius:6px;\"><line x1=\"15\" y1=\"100\" x2=\"205\" y2=\"100\" stroke=\"#374151\" stroke-width=\"1.3\"/><line x1=\"65\" y1=\"12\" x2=\"65\" y2=\"195\" stroke=\"#374151\" stroke-width=\"1.3\"/><line x1=\"20\" y1=\"128\" x2=\"185\" y2=\"27\" stroke=\"#475569\" stroke-width=\"1.3\" stroke-dasharray=\"4,3\"/><polyline points=\"155,56 119,67 65,150 83,177\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"1.8\"/><circle cx=\"155\" cy=\"56\" r=\"3.5\" fill=\"#1d4ed8\"/><circle cx=\"83\" cy=\"177\" r=\"3.5\" fill=\"#1d4ed8\"/><circle cx=\"119\" cy=\"67\" r=\"3\" fill=\"#dc2626\"/><circle cx=\"65\" cy=\"150\" r=\"3\" fill=\"#dc2626\"/><text x=\"160\" y=\"56\" font-size=\"10\" font-weight=\"bold\">A(5, 4)</text><text x=\"89\" y=\"182\" font-size=\"10\" font-weight=\"bold\">B(1, -7)</text><text x=\"115\" y=\"57\" font-size=\"10\" fill=\"#dc2626\" font-weight=\"bold\">P</text><text x=\"52\" y=\"153\" font-size=\"10\" fill=\"#dc2626\" font-weight=\"bold\">Q</text><text x=\"172\" y=\"25\" font-size=\"10\" fill=\"#475569\">y=x</text><text x=\"206\" y=\"104\" font-size=\"10\">x</text><text x=\"69\" y=\"19\" font-size=\"10\">y</text><text x=\"54\" y=\"112\" font-size=\"10\">O</text></svg></div>",
    "choices": [
      "$13$",
      "$14$",
      "$15$",
      "$16$",
      "$17$"
    ],
    "answer": "①",
    "solution": "점 $A(5, 4)$를 직선 $y=x$에 대하여 대칭이동한 점을 $A'$이라 하면 $A'(4, 5)$이고, $\\overline{AP}=\\overline{A'P}$이다.\n또 점 $B(1, -7)$을 $y$축에 대하여 대칭이동한 점을 $B'$이라 하면 $B'(-1, -7)$이고, $\\overline{QB}=\\overline{QB'}$이다.\n따라서\n$$\\overline{AP}+\\overline{PQ}+\\overline{QB}=\\overline{A'P}+\\overline{PQ}+\\overline{QB'}\\ge \\overline{A'B'}$$\n이다. 두 점 $A'(4, 5)$, $B'(-1, -7)$ 사이의 거리는\n$$\\overline{A'B'}=\\sqrt{(4-(-1))^2+(5-(-7))^2}=\\sqrt{5^2+12^2}=\\sqrt{169}=13$$\n(실제로 선분 $A'B'$이 $y=x$ 및 $y$축과 각각 제1사분면, 음의 $y$축에서 만나므로 등호가 성립한다.)\n따라서 최솟값은 $13$이다.\n따라서 정답은 ①이다.",
    "questionPlan": {
      "summary": "좌표평면 위의 직선 y=x, y축과 두 점 A(5,4), B(1,-7)을 잇는 꺾은선 A-P-Q-B 도식",
      "elements": [
        "axes",
        "line-y=x",
        "polyline",
        "points"
      ],
      "mode": "RENDERED_SVG"
    },
    "solutionPlan": {
      "reason": "A를 y=x 대칭한 A'(4,5)와 B를 y축 대칭한 B'(-1,-7) 사이의 거리 13을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반사선을 $y=x$와 $y$축으로 바꾸고 선분 $A'B'$이 두 반사선과 실제로 교차하도록 좌표를 역설계하며 SVG 도식을 추가했다.",
    "primaryMethod": "점 $A$는 $y=x$ 대칭 $A'(4, 5)$로, 점 $B$는 $y$축 대칭 $B'(-1, -7)$로 이동시킨다.",
    "decisiveStep": "두 대칭점 사이의 거리 $\\sqrt{5^2+12^2}=13$을 계산한다.",
    "crossConceptKeys": [
      "CC_POINT_DISTANCE"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-077",
    "problemTypeKey": "PT_MOVE_LINE_REFLECTION",
    "templateKey": "TT_LINE_REFLECTION_EQUATION"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.6,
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
      "부등식의 증명"
    ],
    "content": "다음은 세 실수 $a, b, c$에 대하여 부등식 $a^2+b^2+c^2\\ge ab+bc+ca$가 성립함을 증명하는 과정이다.<br>$a^2+b^2+c^2-(ab+bc+ca)=\\dfrac{1}{2}\\left\\{(a-b)^2+\\boxed{\\text{(가)}}+(c-a)^2\\right\\}\\ge 0$<br>이므로 $a^2+b^2+c^2\\ge ab+bc+ca$가 성립하고, 등호는 $\\boxed{\\text{(나)}}$일 때 성립한다.<br>빈칸 (가), (나)에 알맞은 것을 차례대로 나열한 것은? [4.6점]",
    "choices": [
      "$(b+c)^2$, $a=b=c$",
      "$(b-c)^2$, $a=b=c$",
      "$(b-c)^2$, $a+b+c=0$",
      "$2(b-c)^2$, $a=b=c$",
      "$(b+c)^2$, $a+b+c=0$"
    ],
    "answer": "②",
    "solution": "$a^2+b^2+c^2-ab-bc-ca=\\dfrac{1}{2}\\{(a^2-2ab+b^2)+(b^2-2bc+c^2)+(c^2-2ca+a^2)\\}$\n$=\\dfrac{1}{2}\\{(a-b)^2+(b-c)^2+(c-a)^2\\}\\ge 0$\n이므로 (가)에 알맞은 식은 $(b-c)^2$이다.\n등호는 $a-b=0, b-c=0, c-a=0$일 때, 즉 $a=b=c$일 때 성립하므로 (나)에 알맞은 조건은 $a=b=c$이다.\n따라서 정답은 ②이다.",
    "questionPlan": {
      "reason": "삼변수 절대부등식 a^2+b^2+c^2>=ab+bc+ca의 완전제곱식 변형과 등호 조건을 추론하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "1/2{(a-b)^2+(b-c)^2+(c-a)^2}>=0 전개로 (가)=(b-c)^2, (나) a=b=c를 찾는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\sqrt{2(a^2+b^2)}\\ge|a|+|b|$ 증명 문항을 삼변수 절대부등식 $a^2+b^2+c^2\\ge ab+bc+ca$의 완전제곱 변형 증명으로 교체했다.",
    "primaryMethod": "$\\dfrac{1}{2}$로 묶어 세 완전제곱식 $(a-b)^2, (b-c)^2, (c-a)^2$의 합으로 변형한다.",
    "decisiveStep": "세 제곱항이 모두 $0$이 되는 등호 조건 $a=b=c$를 확정한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-099",
    "problemTypeKey": "PT_ABSOLUTE_INEQUALITY_PROOF",
    "templateKey": null
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.7,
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
      "필요조건",
      "충분조건",
      "필요충분조건"
    ],
    "content": "세 실수 $a, b, c$에 대하여 다음 빈칸 (가), (나), (다)에 알맞은 것을 차례대로 나열한 것은? [4.7점]<br>• $p: |a|+|b|=0$은 $q: a^2+b^2=0$이기 위한 (가)이다.<br>• $r: a>b>0$은 $s: a^2>b^2$이기 위한 (나)이다.<br>• $t: ac=bc$는 $u: a=b$이기 위한 (다)이다.",
    "choices": [
      "필요충분조건, 필요조건, 충분조건",
      "충분조건, 충분조건, 필요조건",
      "필요충분조건, 충분조건, 필요충분조건",
      "필요충분조건, 충분조건, 필요조건",
      "충분조건, 필요조건, 필요조건"
    ],
    "answer": "④",
    "solution": "• $|a|+|b|=0 \\iff a=b=0 \\iff a^2+b^2=0$이므로 $p$는 $q$이기 위한 필요충분조건이다.\n• $a>b>0 \\implies a^2>b^2$는 참이지만, $a=-3, b=1$이면 $a^2>b^2$이지만 $a>b>0$이 아니므로 $r$은 $s$이기 위한 충분조건(이지만 필요조건은 아님)이다.\n• $a=b \\implies ac=bc$는 참이지만, $c=0, a=1, b=2$이면 $ac=bc$이지만 $a\\ne b$이므로 $t$는 $u$이기 위한 필요조건(이지만 충분조건은 아님)이다.\n따라서 (가) 필요충분조건, (나) 충분조건, (다) 필요조건이므로 정답은 ④이다.",
    "questionPlan": {
      "reason": "세 실수 조건 쌍의 필요·충분·필요충분관계를 각각 판별하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "|a|+|b|=0<=>a^2+b^2=0(필요충분), a>b>0=>a^2>b^2(충분), ac=bc<=a=b(필요)를 판정하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 명제 쌍 $(p,q), (r,s), (t,u)$를 모두 새 조건($|a|+|b|=0$, $a>b>0$, $ac=bc$)으로 교체했다.",
    "primaryMethod": "각 조건 쌍에서 양방향 함의 성립 여부를 반례($a=-3, b=1$ 및 $c=0$)로 점검한다.",
    "decisiveStep": "(가) 필요충분, (나) 충분, (다) 필요를 순서대로 배치한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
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
    "points": 4.8,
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
      "함수방정식",
      "합성함수"
    ],
    "content": "임의의 실수 $x$에 대하여 함수 $f(x)$가 $3f(x)-f(4-x)=8x-4$를 만족시킬 때, $(f\\circ f)(1)$의 값은? [4.8점]",
    "choices": [
      "$2$",
      "$4$",
      "$6$",
      "$8$",
      "$10$"
    ],
    "answer": "⑤",
    "solution": "주어진 식 $3f(x)-f(4-x)=8x-4$ …… ①\n에 $x$ 대신 $4-x$를 대입하면\n$3f(4-x)-f(x)=8(4-x)-4=28-8x$ …… ②\n이다. ①$\\times 3+$②를 계산하면\n$8f(x)=3(8x-4)+(28-8x)=16x+16 \\implies f(x)=2x+2$\n이다. 따라서 $f(1)=4$이므로 $(f\\circ f)(1)=f(4)=2(4)+2=10$이다.\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "reason": "함수방정식 3f(x)-f(4-x)=8x-4에 x 대신 4-x를 대입해 연립으로 f(x)를 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "3f(x)-f(4-x)=8x-4와 3f(4-x)-f(x)=28-8x를 연립해 f(x)=2x+2를 구하고 f(f(1))=10을 계산하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대칭 변환 $2-x$를 $4-x$로, 덧셈 계수를 뺄셈 계수 $3f(x)-f(4-x)$로 바꾸어 연립 소거로 $f(x)$를 구하게 했다.",
    "primaryMethod": "$x$ 대신 $4-x$를 대입한 식을 세워 $f(4-x)$를 소거한다.",
    "decisiveStep": "$f(x)=2x+2$를 구해 $(f\\circ f)(1)=f(4)=10$을 계산한다.",
    "crossConceptKeys": [
      "CC_SYSTEM_LINEAR"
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
    "points": 4.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-REFLECTION",
    "conceptClusterKey": "H15-SA-12-REFLECTION",
    "category": "도형의 이동",
    "tags": [
      "직선에 대한 대칭이동",
      "대칭축"
    ],
    "content": "양의 실수 $a$와 네 점 $(2a, a), (-2a, a), (-2a, -a), (2a, -a)$에 대하여 이 $4$개의 점을 직선 $l$에 대하여 각각 대칭이동시킬 때, 대칭이동한 점들 중 원래의 네 점과 일치하는 점이 $2$개 이상이 되도록 하는 직선 $l$의 개수는? [4.9점]",
    "choices": [
      "$6$",
      "$8$",
      "$10$",
      "$12$",
      "$14$"
    ],
    "answer": "③",
    "solution": "주어진 네 점을 꼭짓점으로 하는 직사각형의 집합을 $S=\\{(2a, a), (-2a, a), (-2a, -a), (2a, -a)\\}$라 하자.\n직선 $l$에 대하여 대칭이동했을 때 $S$의 점과 일치하는 점이 $2$개 이상이 되려면 다음 두 경우 중 하나이어야 한다.\n(1) 직선 $l$이 $S$의 두 점을 지나는 경우(그 두 점이 자기 자신으로 이동): 직사각형의 $4$변과 $2$대각선을 포함하는 직선으로 $x=2a, x=-2a, y=a, y=-a, y=\\dfrac{1}{2}x, y=-\\dfrac{1}{2}x$의 $6$개이다.\n(2) 직선 $l$이 $S$의 서로 다른 두 점을 서로 맞바꾸는 수직이등분선인 경우: 두 변의 수직이등분선 $x=0, y=0$ ($2$개)과 두 대각선의 수직이등분선 $y=-2x, y=2x$ ($2$개)로 총 $4$개이다.\n위 $10$개의 직선은 모두 서로 다르므로 구하는 직선 $l$의 개수는 $6+4=10$이다.\n따라서 정답은 ③이다.",
    "questionPlan": {
      "reason": "직사각형 네 꼭짓점을 직선 l에 대칭이동할 때 2개 이상이 원래 점과 겹치는 대칭축 l의 개수를 세는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "두 점을 지나는 6개 직선과 두 점을 맞바꾸는 수직이등분선 4개(x=0, y=0, y=±2x)를 합해 10개를 세는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정사각형·마름모 대신 직사각형 $(\\pm 2a, \\pm a)$을 택해 두 대각선($y=\\pm\\frac{1}{2}x$)과 그 수직이등분선($y=\\pm 2x$)이 분리되어 총 $10$개가 나오도록 설계했다.",
    "primaryMethod": "직선 $l$이 $S$의 두 점을 지나거나(고정점 $2$개) 두 점의 수직이등분선이어야(교환 $2$개) 함을 분류한다.",
    "decisiveStep": "$6$개의 두 점 연결 직선과 $4$개의 수직이등분선이 모두 다름을 확인해 $10$개를 구한다.",
    "crossConceptKeys": [
      "CC_PERP_BISECTOR",
      "CC_CASE_ANALYSIS"
    ],
    "conditionKeys": [
      "COND_AT_LEAST_2_FIXED"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-077",
    "problemTypeKey": "PT_MOVE_LINE_REFLECTION",
    "templateKey": "TT_LINE_REFLECTION_EQUATION"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "서술형 1",
    "displayNo": "서술형 1",
    "sourceOrdinal": 18,
    "points": 4,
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
      "원소의 개수"
    ],
    "content": "[서술형 1] 집합 $A=\\{1, 2, 3, 4, 5, 6, 7, 8, 9, 10\\}$의 부분집합 중 짝수로만 이루어진 집합이면서 원소의 개수가 $2$ 이상인 집합의 개수를 구하고 그 과정을 서술하시오. [4점]",
    "choices": [],
    "answer": "$26$",
    "solution": "집합 $A$의 원소 중 짝수는 $2, 4, 6, 8, 10$의 $5$개이므로, 짝수로만 이루어진 $A$의 부분집합은 집합 $\\{2, 4, 6, 8, 10\\}$의 부분집합이다.\n전체 부분집합의 개수는 $2^5=32$이다.\n이 중 원소의 개수가 $0$인 공집합($1$개)과 원소의 개수가 $1$인 부분집합($5$개)을 제외하면\n구하는 집합의 개수는 $32-1-5=26$이다.",
    "questionPlan": {
      "reason": "짝수로만 이루어진 부분집합 중 원소가 2개 이상인 집합의 개수를 구하는 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "짝수 집합 {2,4,6,8,10}의 전체 부분집합 2^5=32에서 공집합 1개와 1원소 집합 5개를 빼 26을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "홀수 조건을 짝수로 바꾸고 ‘공집합 제외’ 조건을 ‘원소의 개수가 $2$ 이상’으로 강화했다.",
    "primaryMethod": "짝수 부분집합 $\\{2, 4, 6, 8, 10\\}$의 전체 부분집합 $2^5=32$개를 먼저 구한다.",
    "decisiveStep": "공집합 $1$개와 1원소 집합 $5$개를 빼서 $26$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_MIN_CARDINALITY"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-083",
    "problemTypeKey": "PT_SUBSET_COUNT",
    "templateKey": "TPL_SUBSET_COUNT_POWERSET_BASIC"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "서술형 2",
    "displayNo": "서술형 2",
    "sourceOrdinal": 19,
    "points": 5,
    "questionType": "서술형",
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
      "상수함수",
      "항등함수",
      "일대일대응"
    ],
    "content": "[서술형 2] 집합 $X=\\{1, 2, 3\\}$에 대하여 $X$에서 $X$로의 세 함수 $f, g, h$가 각각 상수함수, 항등함수, 일대일대응이고 $f(2)=g(2)=h(2)$, $f(3)+g(1)=h(3)$을 만족시킬 때, $f(1)h(3)+g(3)$의 값을 구하고 그 과정을 서술하시오. [5점]",
    "choices": [],
    "answer": "$9$",
    "solution": "$g$는 항등함수이므로 $g(1)=1, g(2)=2, g(3)=3$이다.\n$f(2)=g(2)=h(2)$이므로 $f(2)=2, h(2)=2$이다.\n$f$는 상수함수이므로 모든 $x\\in X$에 대하여 $f(x)=2$이다.\n조건 $f(3)+g(1)=h(3)$에 대입하면 $h(3)=2+1=3$이다.\n따라서 $f(1)h(3)+g(3)=2\\times 3+3=9$이다.",
    "questionPlan": {
      "reason": "항등함수·상수함수·일대일대응의 성질로 각 함숫값을 결정해 식의 값을 구하는 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "g(2)=2에서 f(x)=2, h(2)=2를 얻고 f(3)+g(1)=h(3)에서 h(3)=3을 구해 2*3+3=9를 계산하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합 조건을 $f(3)+g(1)=h(3)$으로 바꾸고 구하는 식을 세 함숫값의 단순 합에서 곱과 합이 섞인 $f(1)h(3)+g(3)$으로 전환했다.",
    "primaryMethod": "항등함수 $g(2)=2$로 $f(x)=2$와 $h(2)=2$를 확정한다.",
    "decisiveStep": "$h(3)=f(3)+g(1)=3$을 구해 $2\\times 3+3=9$를 계산한다.",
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
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "서술형 3",
    "displayNo": "서술형 3",
    "sourceOrdinal": 20,
    "points": 6,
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
      "귀류법",
      "무리수 증명"
    ],
    "content": "[서술형 3] $2\\sqrt{3}-1$이 무리수임을 귀류법을 이용하여 증명하시오. (단, 자연수 $n$에 대하여 $n^2$이 $3$의 배수이면 $n$도 $3$의 배수라는 정리를 사용할 수 있다.) [6점]",
    "choices": [],
    "answer": "증명 (귀류법)",
    "solution": "$2\\sqrt{3}-1$이 유리수라고 가정하면 $2\\sqrt{3}-1=r$ ($r$은 유리수)이므로 $\\sqrt{3}=\\dfrac{r+1}{2}$도 유리수이다.\n따라서 $\\sqrt{3}=\\dfrac{q}{p}$ ($p, q$는 서로소인 자연수)로 나타낼 수 있다.\n양변을 제곱하여 정리하면 $q^2=3p^2$이므로 $q^2$은 $3$의 배수이고, 주어진 정리에 의해 $q$도 $3$의 배수이다.\n$q=3k$ ($k$는 자연수)로 놓고 대입하면 $9k^2=3p^2$, 즉 $p^2=3k^2$이므로 $p^2$은 $3$의 배수이고, 따라서 $p$도 $3$의 배수이다.\n이는 $p, q$가 서로소라는 가정에 모순이다.\n그러므로 $2\\sqrt{3}-1$은 무리수이다.",
    "questionPlan": {
      "reason": "유리수 사칙연산 닫힘 성질과 √3의 귀류법 증명을 결합해 2√3-1의 무리수성을 증명하는 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "2√3-1=r 가정에서 √3=(r+1)/2=q/p로 환원해 p, q 모두 3의 배수라는 서로소 모순을 이끌어내는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 $\\sqrt{p}$ 증명을 유리수의 사칙연산 닫힘 성질과 결합한 $2\\sqrt{3}-1$의 무리수성 증명으로 확장했다.",
    "primaryMethod": "$2\\sqrt{3}-1=r$($r$은 유리수)로 가정해 $\\sqrt{3}=\\dfrac{r+1}{2}=\\dfrac{q}{p}$($p, q$ 서로소)로 환원한다.",
    "decisiveStep": "$q$와 $p$가 모두 $3$의 배수임을 보여 서로소 가정에 모순됨을 도출한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_COPRIME_INTEGERS"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-098",
    "problemTypeKey": "PT_CONTRADICTION_PROOF",
    "templateKey": null
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "서술형 4",
    "displayNo": "서술형 4",
    "sourceOrdinal": 21,
    "points": 7,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-COMPOSITE_TRANSFORMATION",
    "conceptClusterKey": "H15-SA-12-COMPOSITE_TRANSFORMATION",
    "category": "도형의 이동",
    "tags": [
      "평행이동과 대칭이동",
      "점의 이동"
    ],
    "content": "[서술형 4] 도형 $f(x, y)=0$을 도형 $f(y-2, -x+4)=0$으로 옮기는 이동에 의하여 점 $(-2, 5)$가 옮겨지는 점의 좌표를 구하고 그 과정을 서술하시오. [7점]",
    "choices": [],
    "answer": "$(-1, 0)$",
    "solution": "도형 $f(x, y)=0$ 위의 점 $(x, y)$가 도형 $f(y'-2, -x'+4)=0$ 위의 점 $(x', y')$으로 옮겨질 때,\n$x=y'-2$, $y=-x'+4$가 성립한다.\n이를 $x', y'$에 대하여 풀면 $x'=4-y$, $y'=x+2$이다.\n따라서 점 $(-2, 5)$가 옮겨지는 점의 좌표는\n$x'=4-5=-1$, $y'=-2+2=0$이므로 $(-1, 0)$이다.",
    "questionPlan": {
      "reason": "도형 방정식의 합성 변환 f(y-2, -x+4)=0으로부터 점의 이동 공식을 이끌어내는 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "x=y'-2, y=-x'+4로부터 x'=4-y, y'=x+2를 구해 (-2,5)->(-1,0)을 계산하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부호와 상수 이동을 $f(y-2, -x+4)=0$으로 바꾸어 도형 변환과 점 변환의 대응 $x=y'-2, y=-x'+4$를 정확히 세우게 했다.",
    "primaryMethod": "도형 $f(y'-2, -x'+4)=0$이 $x=y'-2, y=-x'+4$에 대응함을 세운다.",
    "decisiveStep": "$x'=4-y, y'=x+2$에 $(-2, 5)$를 대입해 $(-1, 0)$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-078",
    "problemTypeKey": "PT_MOVE_COMPOSITE",
    "templateKey": null
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "서술형 5",
    "displayNo": "서술형 5",
    "sourceOrdinal": 22,
    "points": 8,
    "questionType": "서술형",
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
      "절댓값 함수",
      "그래프의 교점"
    ],
    "content": "[서술형 5] 집합 $X=\\{x\\mid 0\\le x\\le 4\\}$, 실수 전체의 집합 $Y$에 대하여 $X$에서 $Y$로의 함수 $f(x)=\\big||2x-4|-2\\big|$의 그래프가 그림과 같다. 직선 $y=\\dfrac{1}{2}x+k$와 함수 $y=f(x)$의 그래프가 만나는 서로 다른 교점의 개수를 $g(k)$라 할 때, $f(a)=g(a)$를 만족시키는 모든 실수 $a\\in X$의 값을 구하는 과정을 서술하시오. [8점]<div style=\"margin:12px 0;text-align:center;\"><svg viewBox=\"0 0 230 170\" width=\"230\" height=\"170\" style=\"max-width:100%;height:auto;background:#fff;border:1px solid #e5e7eb;border-radius:6px;\"><line x1=\"25\" y1=\"140\" x2=\"215\" y2=\"140\" stroke=\"#374151\" stroke-width=\"1.5\"/><line x1=\"40\" y1=\"155\" x2=\"40\" y2=\"20\" stroke=\"#374151\" stroke-width=\"1.5\"/><line x1=\"40\" y1=\"50\" x2=\"200\" y2=\"50\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"2,2\"/><line x1=\"120\" y1=\"140\" x2=\"120\" y2=\"50\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"2,2\"/><line x1=\"200\" y1=\"140\" x2=\"200\" y2=\"50\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"2,2\"/><polyline points=\"40,50 80,140 120,50 160,140 200,50\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2\"/><circle cx=\"40\" cy=\"50\" r=\"3\" fill=\"#1d4ed8\"/><circle cx=\"80\" cy=\"140\" r=\"3\" fill=\"#1d4ed8\"/><circle cx=\"120\" cy=\"50\" r=\"3\" fill=\"#1d4ed8\"/><circle cx=\"160\" cy=\"140\" r=\"3\" fill=\"#1d4ed8\"/><circle cx=\"200\" cy=\"50\" r=\"3\" fill=\"#1d4ed8\"/><text x=\"29\" y=\"153\" font-size=\"11\">O</text><text x=\"77\" y=\"154\" font-size=\"11\">1</text><text x=\"117\" y=\"154\" font-size=\"11\">2</text><text x=\"157\" y=\"154\" font-size=\"11\">3</text><text x=\"197\" y=\"154\" font-size=\"11\">4</text><text x=\"26\" y=\"54\" font-size=\"11\">2</text><text x=\"216\" y=\"144\" font-size=\"11\">x</text><text x=\"29\" y=\"23\" font-size=\"11\">y</text><text x=\"155\" y=\"38\" font-size=\"11\" fill=\"#1d4ed8\" font-weight=\"bold\">y=f(x)</text></svg></div>",
    "choices": [],
    "answer": "$a=\\dfrac{3}{2}$ 또는 $a=3$",
    "solution": "함수 $y=f(x)$의 그래프는 다섯 점 $(0, 2), (1, 0), (2, 2), (3, 0), (4, 2)$를 차례대로 선분으로 이은 W자 모양이다.\n직선 $y=\\dfrac{1}{2}x+k$가 위 다섯 점을 지날 때의 $k$의 값은 각각\n$2, -\\dfrac{1}{2}, 1, -\\dfrac{3}{2}, 0$이다.\n따라서 교점의 개수 $g(k)$는 다음과 같다.\n- $k>2$일 때: $g(k)=0$\n- $1<k\\le 2$일 때: $g(k)=1$\n- $k=1$일 때: $g(k)=2$\n- $-\\dfrac{1}{2}<k<1$일 때: $g(k)=3$ 또는 $4$ ($0<k<1$이면 $3$, $-\\dfrac{1}{2}<k\\le 0$이면 $4$)\n- $k=-\\dfrac{1}{2}$일 때: $g(k)=3$\n- $-\\dfrac{3}{2}<k<-\\dfrac{1}{2}$일 때: $g(k)=2$\n- $k=-\\dfrac{3}{2}$일 때: $g(k)=1$\n- $k<-\\dfrac{3}{2}$일 때: $g(k)=0$\n이제 $a\\in[0, 4]$에 대하여 $f(a)=g(a)$를 풀면 $f(a)\\in[0, 2]$이고 $g(a)$는 정수이므로 $f(a)\\in\\{0, 1, 2\\}$이어야 한다.\n(1) $2<a\\le 4$일 때: $g(a)=0$이므로 $f(a)=0$인 $a$를 찾으면 $a=3$이다.\n(2) $1<a\\le 2$일 때: $1<a<2$이면 $g(a)=1$이므로 $f(a)=1$, 즉 $|2a-4|-2=-1 \\implies 2a-4=\\pm 1$에서 $1<a<2$인 해는 $a=\\dfrac{3}{2}$이다. ($a=2$이면 $g(2)=1\\ne 2=f(2)$)\n(3) $a=1$일 때: $g(1)=2\\ne 0=f(1)$이다.\n(4) $0\\le a<1$일 때: $g(a)\\ge 3$이므로 $f(a)\\le 2$와 같아질 수 없다.\n따라서 구하는 모든 실수 $a$의 값은 $a=\\dfrac{3}{2}$ 또는 $a=3$이다.",
    "questionPlan": {
      "summary": "구간 [0,4]에서 다섯 점 (0,2)-(1,0)-(2,2)-(3,0)-(4,2)을 잇는 W자 절댓값 함수 그래프",
      "elements": [
        "axes",
        "dashed-grid",
        "polyline",
        "dots"
      ],
      "mode": "RENDERED_SVG"
    },
    "solutionPlan": {
      "reason": "꼭짓점 5개에서의 k값으로 g(k)를 구간별 분류한 뒤 [0,4]에서 f(a)=g(a)의 해 a=3/2, 3을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정의역을 $[0, 4]$, 함수를 $||2x-4|-2|$로 재구성하고 SVG 그래프를 추가해 해가 $2$개($a=\\dfrac{3}{2}, 3$) 나오도록 설계했다.",
    "primaryMethod": "W자 그래프의 다섯 꼭짓점을 지날 때의 $k$ 값을 경계로 $g(k)$를 구간별로 결정한다.",
    "decisiveStep": "$a\\in[0, 4]$에서 $g(a)\\le 2$인 구간 $1<a\\le 4$만 조사해 $a=3$과 $a=\\dfrac{3}{2}$을 찾는다.",
    "crossConceptKeys": [
      "CC_ABS_GRAPH",
      "CC_CASE_ANALYSIS"
    ],
    "conditionKeys": [
      "COND_DOMAIN_BOUNDS"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-100",
    "problemTypeKey": "PT_FUNCTION_DEFINITION_JUDGMENT",
    "templateKey": "TPL_FUNCTION_JUDGMENT_MAPPING"
  }
];
