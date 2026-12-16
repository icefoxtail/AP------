window.examTitle = "20_매산여고_2학기_중간_고1_유사2";
window.examDisplayTitle = "2020 매산여고 2학기 중간고사 고1 수학 유사2";
window.examMeta = {
  "stem": "20_매산여고_2학기_중간_고1_유사2",
  "sourceArchiveFile": "original/high/h1/2mid/20_매산여고_2학기_중간_고1_기출.js",
  "examFolder": "2mid",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 22,
  "totalScore": 100.0,
  "ans_seq": [
    4,
    3,
    5,
    4,
    2,
    5,
    2,
    1,
    1,
    5,
    4,
    1,
    3,
    2,
    5,
    3,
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
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-TRANSLATION",
    "conceptClusterKey": "H15-SA-12-TRANSLATION",
    "category": "평행이동한 직선의 방정식과 두 점",
    "tags": [
      "평행이동",
      "직선의 방정식",
      "기울기"
    ],
    "content": "직선 $y=mx-4$를 $x$축의 방향으로 $-2$만큼, $y$축의 방향으로 $5$만큼 평행이동한 직선이 두 점 $(1, 7)$과 $(a, 1)$을 지날 때, 상수 $m+a$의 값은? [3.2점]",
    "choices": [
      "$-3$",
      "$-2$",
      "$-1$",
      "$0$",
      "$1$"
    ],
    "answer": "④",
    "solution": "직선 $y=mx-4$를 $x$축의 방향으로 $-2$만큼, $y$축의 방향으로 $5$만큼 평행이동한 직선의 방정식은\n$$y-5 = m(x+2)-4 \\implies y = m(x+2)+1$$\n이 직선이 점 $(1, 7)$을 지나므로 $7 = m(1+2)+1 \\implies 3m=6 \\implies m=2$이다.\n따라서 이동한 직선의 방정식은 $y=2(x+2)+1$이고, 점 $(a, 1)$을 지나므로\n$$1 = 2(a+2)+1 \\implies 2(a+2)=0 \\implies a=-2$$\n그러므로 $m+a=2+(-2)=0$이다.",
    "questionPlan": {
      "reason": "순수 직선 평행이동 대수 계산",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "순수 직선 평행이동 대수 계산",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동한 직선이 두 점을 지나도록 기울기와 좌표를 순차 역산하는 기본 문항이다.",
    "primaryMethod": "평행이동 직선식 $y=m(x+2)+1$에 첫 번째 점을 대입해 $m$을 구한 뒤 두 번째 점으로 $a$를 구함",
    "decisiveStep": "$(1, 7)$ 대입으로 기울기 $m=2$를 먼저 확정한 뒤 $a=-2$를 산출",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POINT_ON_LINE"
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
    "points": 3.7,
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
    "category": "평행이동한 원과 직선의 위치 관계",
    "tags": [
      "평행이동",
      "원과 직선",
      "점과 직선 사이의 거리"
    ],
    "content": "원 $(x-1)^2+(y+2)^2=25$를 $x$축의 방향으로 $k$만큼, $y$축의 방향으로 $2$만큼 평행이동한 원이 직선 $3x+4y-7=0$과 만나지 않도록 하는 자연수 $k$의 최솟값은? [3.7점]",
    "choices": [
      "$8$",
      "$9$",
      "$10$",
      "$11$",
      "$12$"
    ],
    "answer": "③",
    "solution": "원 $(x-1)^2+(y+2)^2=25$의 중심 $(1, -2)$를 $x$축의 방향으로 $k$만큼, $y$축의 방향으로 $2$만큼 평행이동하면 새 원의 중심은 $(k+1, 0)$이고 반지름의 길이는 $5$이다.\n이 원이 직선 $3x+4y-7=0$과 만나지 않으려면 중심과 직선 사이의 거리가 반지름의 길이 $5$보다 커야 한다.\n$$\\frac{|3(k+1)+4\\times 0-7|}{\\sqrt{3^2+4^2}} > 5 \\implies |3k-4| > 25$$\n$k$는 자연수이므로 $3k-4 > 25 \\implies 3k > 29 \\implies k > \\dfrac{29}{3}=9.66\\cdots$\n따라서 자연수 $k$의 최솟값은 $10$이다.",
    "questionPlan": {
      "reason": "평행이동 원과 직선 위치 관계 거리 연산",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "평행이동 원과 직선 위치 관계 거리 연산",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동한 원이 직선과 만나지 않을 조건을 거리 부등식으로 세우는 문항이다.",
    "primaryMethod": "중심 이동 좌표 $(k+1, 0)$과 직선 사이 거리가 $5$보다 큼을 부등식으로 풀이",
    "decisiveStep": "$|3k-4|>25$에서 자연수 조건으로 $3k-4>25$만 채택해 최솟값 $10$을 구함",
    "crossConceptKeys": [
      "CC_CIRCLE_TRANS"
    ],
    "conditionKeys": [
      "COND_DISTANCE_GT_R"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-068",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_INTERSECTION_COUNT"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 5.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-COMPOSITE_TRANSFORMATION",
    "conceptClusterKey": "H15-SA-12-COMPOSITE_TRANSFORMATION",
    "category": "방정식 f(x,y)=0의 복합 대칭·평행이동",
    "tags": [
      "도형의 이동",
      "대칭이동",
      "평행이동"
    ],
    "content": "세 점 $(0, 0), (2, 0), (0, 1)$을 꼭짓점으로 하는 삼각형을 나타내는 방정식을 $f(x, y)=0$이라 하자. 방정식 $f(y+1, -x+2)=0$이 나타내는 삼각형의 세 꼭짓점의 $x$좌표와 $y$좌표의 총합은? [5.0점]<svg viewBox=\"0 0 210 160\" width=\"205\" height=\"155\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:8px auto;font-family:sans-serif;\"><line x1=\"25\" y1=\"125\" x2=\"190\" y2=\"125\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"55\" y1=\"20\" x2=\"55\" y2=\"145\" stroke=\"#64748b\" stroke-width=\"1.2\"/><text x=\"184\" y=\"119\" font-size=\"11\" fill=\"#475569\">x</text><text x=\"60\" y=\"28\" font-size=\"11\" fill=\"#475569\">y</text><text x=\"43\" y=\"137\" font-size=\"10\" fill=\"#475569\">O</text><polygon points=\"55,125 145,125 55,80\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2\"/><text x=\"142\" y=\"138\" font-size=\"10\" fill=\"#0f172a\">2</text><text x=\"42\" y=\"83\" font-size=\"10\" fill=\"#0f172a\">1</text></svg>",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "⑤",
    "solution": "방정식 $f(u, v)=0$을 만족시키는 세 꼭짓점 $(u, v)$는 $(0, 0), (2, 0), (0, 1)$이다.\n방정식 $f(y+1, -x+2)=0$이 성립하려면 $u=y+1$, $v=-x+2$이어야 하므로\n$$x = 2-v, \\quad y = u-1$$\n따라서 세 꼭짓점의 좌표는 다음과 같이 옮겨진다.\n- $(0, 0) \\to (2-0, 0-1)=(2, -1)$\n- $(2, 0) \\to (2-0, 2-1)=(2, 1)$\n- $(0, 1) \\to (2-1, 0-1)=(1, -1)$\n그러므로 세 꼭짓점의 모든 $x$좌표와 $y$좌표의 합은 $(2+2+1)+(-1+1-1)=5+(-1)=4$이다.",
    "questionPlan": {
      "spec": "꼭짓점 (0,0), (2,0), (0,1) 직각삼각형 좌표평면 도식",
      "mode": "SVG_EMBEDDED"
    },
    "solutionPlan": {
      "reason": "변수 치환으로 세 꼭짓점 좌표 직접 산출",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "방정식 $f(y+1, -x+2)=0$의 좌표 변환 식을 역변환해 새 꼭짓점을 구하는 문항이다.",
    "primaryMethod": "$u=y+1, v=-x+2$로 놓고 $x=2-v, y=u-1$로 역변환하여 세 꼭짓점을 직접 추적",
    "decisiveStep": "도형의 이동 순서를 헷갈리지 않고 대응식 $x=2-v, y=u-1$로 바로 좌표를 산출",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_COMPOSITE_COORD_MAP"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-078",
    "problemTypeKey": "PT_MOVE_COMPOSITE",
    "templateKey": null
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 4.3,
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
    "category": "직선 y=x 대칭이동과 최단거리",
    "tags": [
      "대칭이동",
      "최단거리",
      "직선의 방정식"
    ],
    "content": "오른쪽 그림과 같이 두 점 $A(4, -2)$, $B(6, 0)$과 직선 $y=x$ 위를 움직이는 점 $P$가 있다. $\\overline{AP}+\\overline{PB}$의 값이 최소가 되도록 하는 점 $P$의 $x$좌표는? [4.3점]<svg viewBox=\"0 0 220 185\" width=\"215\" height=\"180\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:8px auto;font-family:sans-serif;\"><line x1=\"20\" y1=\"120\" x2=\"205\" y2=\"120\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"65\" y1=\"20\" x2=\"65\" y2=\"170\" stroke=\"#64748b\" stroke-width=\"1.2\"/><text x=\"198\" y=\"114\" font-size=\"11\" fill=\"#475569\">x</text><text x=\"70\" y=\"28\" font-size=\"11\" fill=\"#475569\">y</text><line x1=\"25\" y1=\"160\" x2=\"170\" y2=\"15\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"165\" y=\"30\" font-size=\"10\" fill=\"#0f766e\">y=x</text><circle cx=\"125\" cy=\"150\" r=\"3\" fill=\"#1d4ed8\"/><text x=\"130\" y=\"155\" font-size=\"10\" fill=\"#1d4ed8\">A(4,-2)</text><circle cx=\"155\" cy=\"120\" r=\"3\" fill=\"#1d4ed8\"/><text x=\"155\" y=\"134\" font-size=\"10\" fill=\"#1d4ed8\">B(6,0)</text><circle cx=\"95\" cy=\"90\" r=\"3\" fill=\"#dc2626\"/><text x=\"80\" y=\"84\" font-size=\"10\" fill=\"#dc2626\">P</text><polyline points=\"125,150 95,90 155,120\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"1.3\" stroke-dasharray=\"4,3\"/></svg>",
    "choices": [
      "$-1$",
      "$0$",
      "$1$",
      "$2$",
      "$3$"
    ],
    "answer": "④",
    "solution": "점 $A(4, -2)$를 직선 $y=x$에 대하여 대칭이동한 점을 $A'$이라 하면 $A'(-2, 4)$이다.\n직선 $y=x$ 위의 임의의 점 $P$에 대하여 $\\overline{AP}=\\overline{A'P}$이므로\n$$\\overline{AP}+\\overline{PB}=\\overline{A'P}+\\overline{PB} \\ge \\overline{A'B}$$\n등호는 점 $P$가 선분 $A'B$와 직선 $y=x$의 교점일 때 성립한다.\n두 점 $A'(-2, 4)$와 $B(6, 0)$을 지나는 직선의 방정식은\n$$y-0 = \\frac{0-4}{6-(-2)}(x-6) \\implies y = -\\frac{1}{2}x+3$$\n이 직선과 직선 $y=x$의 교점의 $x$좌표는\n$$x = -\\frac{1}{2}x+3 \\implies \\frac{3}{2}x=3 \\implies x=2$$",
    "questionPlan": {
      "spec": "두 점 A(4,-2), B(6,0)과 직선 y=x 위 점 P의 꺾인 선분 도식",
      "mode": "SVG_EMBEDDED"
    },
    "solutionPlan": {
      "reason": "대칭점 A'(-2,4)와 B(6,0)을 잇는 직선과 y=x 교점 계산",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x$축 대신 직선 $y=x$에 대하여 대칭이동해 최단거리 경로의 교점 좌표를 구하는 문항이다.",
    "primaryMethod": "점 $A(4,-2)$를 $y=x$에 대칭이동한 $A'(-2,4)$와 $B(6,0)$을 잇는 직선과 $y=x$의 교점을 구함",
    "decisiveStep": "두 점이 모두 직선 $y=x$ 아래쪽에 있음을 확인하고 $A'B$와 $y=x$의 교점 $x=2$를 산출",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REFLECT_LINE_YX"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-077",
    "problemTypeKey": "PT_MOVE_LINE_REFLECTION",
    "templateKey": "TT_LINE_REFLECTION_EQUATION"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 4.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-TANGENT",
    "conceptClusterKey": "H15-SA-11-TANGENT",
    "category": "원 밖의 점에서 그은 두 접선이 수직일 조건",
    "tags": [
      "원의 접선",
      "수직",
      "정사각형"
    ],
    "content": "점 $(a, 3)$에서 원 $(x-1)^2+(y+1)^2=18$에 그은 두 접선이 서로 수직이 되도록 하는 모든 실수 $a$의 값의 곱은? [4.8점]",
    "choices": [
      "$-21$",
      "$-19$",
      "$-17$",
      "$-15$",
      "$-13$"
    ],
    "answer": "②",
    "solution": "원의 중심 $C(1, -1)$과 점 $P(a, 3)$에 대하여, 점 $P$에서 원에 그은 두 접선의 접점을 $Q, R$이라 하면 사각형 $CQPR$은 한 변의 길이가 반지름 $r=\\sqrt{18}=3\\sqrt{2}$인 정사각형이다.\n따라서 $\\overline{CP}=\\sqrt{2}r=\\sqrt{2}\\times 3\\sqrt{2}=6$이어야 한다.\n$$(a-1)^2+(3-(-1))^2=6^2 \\implies (a-1)^2+16=36 \\implies (a-1)^2=20$$\n정리하면 $a^2-2a-19=0$이고 판별식이 양수이므로 서로 다른 두 실근을 갖는다.\n따라서 근과 계수의 관계에 의하여 모든 실수 $a$의 값의 곱은 $-19$이다.",
    "questionPlan": {
      "reason": "두 접선 수직 정사각형 거리 조건 계산",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "두 접선 수직 정사각형 거리 조건 계산",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 접선이 수직일 때 중심과 점 사이 거리가 $\\sqrt{2}r$임을 이용해 실수 $a$의 곱을 구하는 고난도 문항이다.",
    "primaryMethod": "중심, 두 접점, 점 $P$가 이루는 사각형이 정사각형임을 이용해 $\\overline{CP}=\\sqrt{2}r$을 적용",
    "decisiveStep": "$a^2-2a-19=0$에서 근과 계수의 관계로 모든 $a$의 곱 $-19$를 구함",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_PERP_TANGENTS"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-071",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_GIVEN_SLOPE"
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
    "standardUnitKey": "H15-SB-01",
    "subUnitKey": "H15-SB-01-SET_OPERATION",
    "conceptClusterKey": "H15-SB-01-SET_OPERATION",
    "category": "집합의 성질과 명제의 참·거짓",
    "tags": [
      "집합",
      "포함 관계",
      "반례"
    ],
    "content": "유한집합 $U$의 세 부분집합 $A, B, C$에 대하여 다음 중 항상 성립한다고 할 수 없는 것은? [3.9점]",
    "choices": [
      "$A\\subset B$이면 $A\\cup B=B$이다.",
      "$A\\cap B=\\varnothing$이면 $A-B=A$이다.",
      "$(A-B)\\cup(A\\cap B)=A$이다.",
      "$n(A\\cup B)=n(A)+n(B)$이면 $A\\cap B=\\varnothing$이다.",
      "$A\\cup C=B\\cup C$이면 $A=B$이다."
    ],
    "answer": "⑤",
    "solution": "① $A\\subset B$이면 $A$의 모든 원소가 $B$에 속하므로 $A\\cup B=B$이다. (참)\n② $A\\cap B=\\varnothing$이면 $A-B=A-(A\\cap B)=A$이다. (참)\n③ $(A-B)\\cup(A\\cap B)=(A\\cap B^c)\\cup(A\\cap B)=A\\cap(B^c\\cup B)=A$이다. (참)\n④ $n(A\\cup B)=n(A)+n(B)-n(A\\cap B)$이므로 $n(A\\cap B)=0$, 즉 $A\\cap B=\\varnothing$이다. (참)\n⑤ 예를 들어 $U=\\{1, 2\\}, A=\\{1\\}, B=\\{2\\}, C=\\{1, 2\\}$이면 $A\\cup C=B\\cup C=\\{1, 2\\}$이지만 $A\\neq B$이다. (거짓)",
    "questionPlan": {
      "reason": "순수 집합 항등식·반례 판별 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "순수 집합 항등식·반례 판별 문항",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "집합의 연산 법칙과 합집합 소거 법칙 반례를 판별하는 문항이다.",
    "primaryMethod": "집합 연산 법칙으로 ①~④가 항등적으로 참임을 보이고 ⑤의 반례를 제시",
    "decisiveStep": "$C$가 $A, B$를 모두 포함할 때 $A\\cup C=B\\cup C$여도 $A\\neq B$임을 포착",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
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
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-TANGENT",
    "conceptClusterKey": "H15-SA-11-TANGENT",
    "category": "원 밖의 점에서 그은 두 접선의 기울기의 합",
    "tags": [
      "원의 접선",
      "기울기",
      "근과 계수의 관계"
    ],
    "content": "점 $(0, 3)$에서 원 $x^2+y^2-4x-2y+4=0$에 그은 두 접선의 기울기의 합은? [4.3점]",
    "choices": [
      "$-3$",
      "$-\\dfrac{8}{3}$",
      "$-\\dfrac{7}{3}$",
      "$-2$",
      "$-\\dfrac{5}{3}$"
    ],
    "answer": "②",
    "solution": "원 $x^2+y^2-4x-2y+4=0$을 표준형으로 변형하면 $(x-2)^2+(y-1)^2=1$이므로 중심은 $(2, 1)$, 반지름의 길이는 $1$이다.\n점 $(0, 3)$을 지나는 접선의 기울기를 $m$이라 하면 접선의 방정식은 $y=mx+3$, 즉 $mx-y+3=0$이다.\n중심 $(2, 1)$과 직선 $mx-y+3=0$ 사이의 거리가 반지름 $1$과 같으므로\n$$\\frac{|2m-1+3|}{\\sqrt{m^2+1}} = 1 \\implies |2m+2| = \\sqrt{m^2+1}$$\n양변을 제곱하여 정리하면 $4m^2+8m+4=m^2+1 \\implies 3m^2+8m+3=0$이다.\n판별식 $D/4=16-9=7>0$이므로 서로 다른 두 실근을 가지며, 두 접선의 기울기의 합은 근과 계수의 관계에 의하여 $-\\dfrac{8}{3}$이다.",
    "questionPlan": {
      "reason": "원 밖 점 접선 기울기 합 대수 풀이",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "원 밖 점 접선 기울기 합 대수 풀이",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원 밖의 한 점에서 그은 두 접선의 기울기 방정식을 세워 기울기의 합을 구하는 문항이다.",
    "primaryMethod": "점 $(0, 3)$을 지나는 직선 $mx-y+3=0$과 중심 $(2,1)$ 사이 거리가 $1$임을 이차방정식으로 정리",
    "decisiveStep": "$3m^2+8m+3=0$에서 근과 계수의 관계로 두 기울기의 합 $-\\frac{8}{3}$을 도출",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_TANGENT_DISTANCE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-071",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_GIVEN_SLOPE"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 3.3,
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
    "category": "집합의 원소와 부분집합 기호 판별",
    "tags": [
      "집합",
      "원소",
      "부분집합"
    ],
    "content": "집합 $S=\\{\\varnothing, 1, \\{1\\}, \\{2, 3\\}\\}$에 대하여 다음 중 옳지 않은 것은? [3.3점]",
    "choices": [
      "$\\{2, 3\\}\\subset S$",
      "$\\varnothing \\in S$",
      "$\\varnothing \\subset S$",
      "$\\{\\{1\\}\\}\\subset S$",
      "$1\\in S$"
    ],
    "answer": "①",
    "solution": "집합 $S$의 원소는 $\\varnothing, 1, \\{1\\}, \\{2, 3\\}$이다.\n① $2\\notin S, 3\\notin S$이므로 $\\{2, 3\\}\\subset S$는 옳지 않다. ($\\{2, 3\\}\\in S$가 참이다.)\n② $\\varnothing$은 $S$의 원소이므로 $\\varnothing \\in S$는 옳다.\n③ 공집합은 모든 집합의 부분집합이므로 $\\varnothing \\subset S$는 옳다.\n④ $\\{1\\}\\in S$이므로 $\\{\\{1\\}\\}\\subset S$는 옳다.\n⑤ $1$은 $S$의 원소이므로 $1\\in S$는 옳다.",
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
    "difficultyReason": "집합을 원소로 갖는 집합에서 원소와 부분집합 포함 관계를 구분하는 기본 문항이다.",
    "primaryMethod": "$S$의 원소 $4$개를 확인하고 $\\{2,3\\}$이 원소인지 부분집합인지 판별",
    "decisiveStep": "$2, 3 \\notin S$이므로 $\\{2, 3\\} \\subset S$가 거짓임을 판정",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-082",
    "problemTypeKey": "PT_SUBSET_JUDGMENT",
    "templateKey": "TPL_SUBSET_DIRECT"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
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
    "category": "배수의 집합의 연산과 포함 관계",
    "tags": [
      "배수의 집합",
      "공배수",
      "집합의 연산"
    ],
    "content": "자연수 $k$에 대하여 집합 $A_k=\\{x \\mid x\\text{는 }k\\text{의 배수}\\}$라 할 때, 다음 중 옳지 않은 것은? [3.8점]",
    "choices": [
      "$(A_4\\cup A_6)\\subset A_{12}$",
      "$A_3\\cap A_5=A_{15}$",
      "$A_6\\cup A_{12}=A_6$",
      "$A_8\\subset (A_2\\cap A_4)$",
      "$A_6\\cap A_9=A_{18}$"
    ],
    "answer": "①",
    "solution": "① $4\\in A_4\\cup A_6$이지만 $4\\notin A_{12}$이므로 $(A_4\\cup A_6)\\subset A_{12}$는 옳지 않다. (오히려 $A_{12}=A_4\\cap A_6\\subset A_4\\cup A_6$이다.)\n② $3$과 $5$의 최소공배수는 $15$이므로 $A_3\\cap A_5=A_{15}$는 옳다.\n③ $A_{12}\\subset A_6$이므로 $A_6\\cup A_{12}=A_6$은 옳다.\n④ $A_2\\cap A_4=A_4$이고 $8$의 배수는 $4$의 배수이므로 $A_8\\subset A_4$는 옳다.\n⑤ $6$과 $9$의 최소공배수는 $18$이므로 $A_6\\cap A_9=A_{18}$은 옳다.",
    "questionPlan": {
      "reason": "순수 배수 집합 연산 판별",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "순수 배수 집합 연산 판별",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "배수 집합의 교집합·합집합과 포함 관계 방향을 판별하는 문항이다.",
    "primaryMethod": "교집합은 최소공배수의 집합, 포함 관계는 배수-약수 역방향임을 적용해 ①~⑤를 검증",
    "decisiveStep": "합집합 $A_4\\cup A_6$이 최소공배수 $A_{12}$에 포함될 수 없음을 $4\\notin A_{12}$로 확인",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_LCM_SET"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-084",
    "problemTypeKey": "PT_SET_INCLUSION",
    "templateKey": "TPL_INCLUSION_DIRECT"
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
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-01",
    "subUnitKey": "H15-SB-01-SET_BASIC",
    "conceptClusterKey": "H15-SB-01-SET_BASIC",
    "category": "부분집합의 개수를 이용한 진부분집합의 개수",
    "tags": [
      "부분집합의 개수",
      "진부분집합"
    ],
    "content": "집합 $A=\\{1, 2, 3, \\ldots, n\\}$에 대하여 두 원소 $1, 2$는 반드시 포함하고 원소 $n$은 포함하지 않는 부분집합 $X$의 개수가 $32$일 때, 집합 $A$의 진부분집합의 개수는? (단, $n\\ge 3$인 자연수이다.) [3.9점]",
    "choices": [
      "$63$",
      "$127$",
      "$128$",
      "$254$",
      "$255$"
    ],
    "answer": "⑤",
    "solution": "집합 $A$의 원소 중 $1, 2$는 반드시 포함하고 $n$은 포함하지 않는 부분집합 $X$의 개수는 $2^{n-3}$이다.\n$2^{n-3}=32=2^5$이므로 $n-3=5 \\implies n=8$이다.\n따라서 집합 $A$의 원소의 개수는 $8$이므로, 집합 $A$의 진부분집합의 개수는 $2^8-1=256-1=255$이다.",
    "questionPlan": {
      "reason": "순수 부분집합 개수 역산 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "순수 부분집합 개수 역산 문항",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "포함·제외 조건이 붙은 부분집합 개수로부터 $n$을 역산해 진부분집합 개수를 구하는 문항이다.",
    "primaryMethod": "조건 $2^{n-3}=32$에서 $n=8$을 구한 뒤 진부분집합 개수 $2^8-1$을 계산",
    "decisiveStep": "진부분집합은 자기 자신을 제외하므로 $2^8-1=255$임을 적용",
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
    "standardUnitKey": "H15-SB-02",
    "subUnitKey": "H15-SB-02-PROPOSITION_BASIC",
    "conceptClusterKey": "H15-SB-02-PROPOSITION_BASIC",
    "category": "대우를 이용한 정수 명제 증명 빈칸 추론",
    "tags": [
      "대우",
      "증명",
      "나머지"
    ],
    "content": "다음은 $0$이 아닌 정수 $a, b, c$에 대하여 ‘$a^2+b^2=c^2$이면 $a, b$ 중 적어도 하나는 짝수이다.’가 성립함을 대우를 이용하여 증명하는 과정이다.<br><br>주어진 명제의 대우는 ‘$a, b$가 모두 홀수이면 $a^2+b^2\\neq c^2$이다.’<br>정수 $l, m$에 대하여 $a=2l+1$, $b=2m+1$이라 하면<br>$$a^2+b^2 = 4(\\boxed{\\text{(가)}})+2$$<br>이므로 $a^2+b^2$을 $4$로 나눈 나머지는 $\\boxed{\\text{(나)}}$이다.<br>한편, 임의의 정수 $c$에 대하여 $c^2$을 $4$로 나눈 나머지는 $\\boxed{\\text{(다)}}$이다.<br>따라서 $a^2+b^2\\neq c^2$이다. 그러므로 주어진 명제의 대우가 참이므로 주어진 명제도 참이다.<br><br>위 과정에서 (가), (나), (다)에 알맞은 것은? [4.3점]",
    "choices": [
      "(가) $l^2+l+m^2+m$, (나) $1$, (다) $0$ 또는 $2$",
      "(가) $2l^2+l+2m^2+m$, (나) $2$, (다) $0$ 또는 $1$",
      "(가) $l^2+2l+m^2+2m$, (나) $1$, (다) $0$ 또는 $1$",
      "(가) $l^2+l+m^2+m$, (나) $2$, (다) $0$ 또는 $1$",
      "(가) $2l^2+2l+2m^2+2m$, (나) $2$, (다) $1$ 또는 $3$"
    ],
    "answer": "④",
    "solution": "$a=2l+1, b=2m+1$을 대입해 전개하면\n$$a^2+b^2 = (4l^2+4l+1)+(4m^2+4m+1) = 4(l^2+l+m^2+m)+2$$\n따라서 (가)는 $l^2+l+m^2+m$이고, $a^2+b^2$을 $4$로 나눈 나머지 (나)는 $2$이다.\n한편 정수 $c$가 짝수($c=2k$)이면 $c^2=4k^2$이므로 $4$로 나눈 나머지는 $0$이고, 홀수($c=2k+1$)이면 $c^2=4(k^2+k)+1$이므로 $4$로 나눈 나머지는 $1$이다.\n따라서 $c^2$을 $4$로 나눈 나머지 (다)는 $0$ 또는 $1$이다.",
    "questionPlan": {
      "reason": "순수 대우법 빈칸 추론 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "순수 대우법 빈칸 추론 문항",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "법 4에 대한 제곱수의 나머지를 이용해 피타고라스 수의 짝수 조건을 증명하는 빈칸 추론 문항이다.",
    "primaryMethod": "$(2l+1)^2+(2m+1)^2$을 $4$로 묶어 나머지가 $2$임을 보이고, $c^2 \\pmod 4 \\in \\{0, 1\\}$과 비교",
    "decisiveStep": "$4$로 나눈 제곱수의 나머지가 $0, 1$뿐이므로 $2$와 같을 수 없음을 포착",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_CONTRAPOSITIVE",
      "COND_MOD4_SQUARE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-094",
    "problemTypeKey": "PT_CONTRAPOSITIVE_PROOF",
    "templateKey": null
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.6,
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
    "category": "조건명제의 참·거짓과 미정계수의 범위",
    "tags": [
      "명제",
      "진리집합",
      "부등식"
    ],
    "content": "실수 $x$에 대하여 세 조건 $p, q, r$가<br>$p: x\\ge 3a-2$, $q: 2x+1=5$, $r: x^2-11x+24=0$<br>일 때, 명제 $q\\to p$는 거짓이고 명제 $r\\to p$는 참이다. 이때 실수 $a$의 값이 될 수 있는 것은? [4.6점]",
    "choices": [
      "$\\dfrac{3}{2}$",
      "$2$",
      "$\\dfrac{7}{3}$",
      "$\\dfrac{5}{2}$",
      "$3$"
    ],
    "answer": "①",
    "solution": "세 조건 $p, q, r$의 진리집합을 각각 $P, Q, R$라 하면\n$$P=\\{x\\mid x\\ge 3a-2\\}, \\quad Q=\\{2\\}, \\quad R=\\{3, 8\\}$$\n명제 $r\\to p$가 참이므로 $R\\subset P$이어야 한다. 따라서 $3\\ge 3a-2$이고 $8\\ge 3a-2$이므로\n$$3a\\le 5 \\implies a\\le \\frac{5}{3}$$\n명제 $q\\to p$가 거짓이므로 $2\\notin P$이어야 한다. 따라서\n$$2 < 3a-2 \\implies 3a > 4 \\implies a > \\frac{4}{3}$$\n그러므로 $\\dfrac{4}{3} < a \\le \\dfrac{5}{3}$이다.\n선택지 중 이 범위에 속하는 값은 ① $\\dfrac{3}{2}$이다.",
    "questionPlan": {
      "reason": "조건명제 참거짓 부등식 연립",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "조건명제 참거짓 부등식 연립",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "진리집합 포함과 불포함 조건을 연립해 매개변수 $a$의 구간을 구하는 문항이다.",
    "primaryMethod": "$R\\subset P$에서 상한 $a\\le\\frac{5}{3}$을, $Q\\not\\subset P$에서 하한 $a>\\frac{4}{3}$을 연립",
    "decisiveStep": "부등호 방향이 $\\ge$일 때 $2 \\notin P$가 $2 < 3a-2$가 됨을 정확히 처리",
    "crossConceptKeys": [
      "CC_PROP_SET"
    ],
    "conditionKeys": [
      "COND_INCLUSION_EXCLUSION"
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
    "points": 3.7,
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
    "category": "벤다이어그램이 나타내는 집합",
    "tags": [
      "벤다이어그램",
      "집합의 연산"
    ],
    "content": "다음 중 오른쪽 벤다이어그램에서 색칠한 부분을 바르게 나타낸 것은? [3.7점]<svg viewBox=\"0 0 210 175\" width=\"205\" height=\"170\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:8px auto;font-family:sans-serif;\"><defs><clipPath id=\"clipA13\"><circle cx=\"82\" cy=\"70\" r=\"42\"/></clipPath><clipPath id=\"clipB13\"><circle cx=\"128\" cy=\"70\" r=\"42\"/></clipPath><mask id=\"maskC13\"><rect width=\"210\" height=\"175\" fill=\"white\"/><circle cx=\"105\" cy=\"112\" r=\"42\" fill=\"black\"/></mask></defs><rect x=\"12\" y=\"10\" width=\"186\" height=\"155\" fill=\"none\" stroke=\"#334155\" stroke-width=\"1.4\"/><g clip-path=\"url(#clipA13)\"><g clip-path=\"url(#clipB13)\"><rect width=\"210\" height=\"175\" fill=\"#93c5fd\" mask=\"url(#maskC13)\"/></g></g><circle cx=\"82\" cy=\"70\" r=\"42\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"1.4\"/><circle cx=\"128\" cy=\"70\" r=\"42\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"1.4\"/><circle cx=\"105\" cy=\"112\" r=\"42\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"1.4\"/><text x=\"48\" y=\"42\" font-size=\"11\" font-weight=\"600\" fill=\"#0f172a\">A</text><text x=\"156\" y=\"42\" font-size=\"11\" font-weight=\"600\" fill=\"#0f172a\">B</text><text x=\"101\" y=\"148\" font-size=\"11\" font-weight=\"600\" fill=\"#0f172a\">C</text><text x=\"182\" y=\"25\" font-size=\"11\" font-weight=\"600\" fill=\"#0f172a\">U</text></svg>",
    "choices": [
      "$(A\\cup B)-C$",
      "$A\\cap(B\\cup C^c)$",
      "$(A\\cap B)-C$",
      "$(A\\cap B)\\cup C$",
      "$A-(B\\cup C)$"
    ],
    "answer": "③",
    "solution": "색칠한 부분은 두 집합 $A, B$의 공통부분인 $A\\cap B$ 중에서 집합 $C$에 속하는 부분을 제외한 영역이다.\n따라서 색칠한 부분을 바르게 나타낸 것은 $(A\\cap B)-C$이다.",
    "questionPlan": {
      "spec": "세 집합 A, B, C 벤다이어그램에서 (A cap B) - C 영역 음영",
      "mode": "SVG_EMBEDDED"
    },
    "solutionPlan": {
      "reason": "영역을 교집합과 차집합으로 바로 표현",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "벤다이어그램에서 음영 영역을 집합 연산식으로 읽어내는 기본 문항이다.",
    "primaryMethod": "음영이 $A$와 $B$의 공통 영역에서 $C$가 제외된 부분임을 파악해 $(A\\cap B)-C$를 선택",
    "decisiveStep": "$A\\cap B$와 $C$의 차집합 구조를 바로 식별",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-089",
    "problemTypeKey": "PT_SET_OPERATION",
    "templateKey": "TPL_DIRECT_MIXED_OPERATION"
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
    "standardUnitKey": "H15-SB-02",
    "subUnitKey": "H15-SB-02-NECESSARY_SUFFICIENT",
    "conceptClusterKey": "H15-SB-02-NECESSARY_SUFFICIENT",
    "category": "충분조건과 절댓값 부등식의 포함",
    "tags": [
      "충분조건",
      "절댓값 부등식",
      "진리집합"
    ],
    "content": "실수 $x$에 대한 두 조건 $p, q$가 $p: |x-1|\\le k$, $q: |x-3|\\le 6$이고, $p$는 $q$이기 위한 충분조건일 때, 자연수 $k$의 최댓값은? [4.1점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "②",
    "solution": "두 조건 $p, q$의 진리집합을 각각 $P, Q$라 하면\n$$P=\\{x\\mid 1-k\\le x\\le 1+k\\}, \\quad Q=\\{x\\mid -3\\le x\\le 9\\}$$\n$p$가 $q$이기 위한 충분조건이 되려면 $P\\subset Q$이어야 한다.\n따라서 $-3\\le 1-k$이고 $1+k\\le 9$이어야 하므로\n$$k\\le 4 \\quad \\text{이고} \\quad k\\le 8$$\n즉 $k\\le 4$이므로 자연수 $k$의 최댓값은 $4$이다.",
    "questionPlan": {
      "reason": "절댓값 구간 포함 부등식 연산",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "절댓값 구간 포함 부등식 연산",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중심이 다른 두 절댓값 부등식 사이의 충분조건 관계를 풀어 최댓값을 구하는 문항이다.",
    "primaryMethod": "두 절댓값 부등식을 구간으로 풀어 $P\\subset Q$의 양쪽 끝점 부등식을 연립",
    "decisiveStep": "$1-k\\ge -3$과 $1+k\\le 9$ 중 더 엄격한 조건 $k\\le 4$를 선택",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTERVAL_SUBSET"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-097",
    "problemTypeKey": "PT_NEC_SUFF_RELATION",
    "templateKey": null
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.8,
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
    "category": "충분조건이지만 필요조건이 아닌 명제 판별",
    "tags": [
      "충분조건",
      "필요조건",
      "반례"
    ],
    "content": "두 실수 $x, y$에 대하여 다음 중 $p$가 $q$이기 위한 충분조건이지만 필요조건은 아닌 것은? [4.8점]",
    "choices": [
      "$p: x^2=y^2$, $q: x=y$",
      "$p: |x|+|y|=0$, $q: x^2+y^2=0$",
      "$p: xy>0$, $q: x>0\\text{이고 }y>0$",
      "$p: x+y>2$, $q: x>1\\text{이고 }y>1$",
      "$p: x>1\\text{이고 }y>1$, $q: xy>1$"
    ],
    "answer": "⑤",
    "solution": "① $p$이면 $q$는 거짓(반례 $x=1, y=-1$)이고 $q$이면 $p$는 참이므로 필요조건이다.\n② 두 조건 모두 $x=y=0$과 동치이므로 필요충분조건이다.\n③ $p$이면 $q$는 거짓(반례 $x=-1, y=-1$)이고 $q$이면 $p$는 참이므로 필요조건이다.\n④ $p$이면 $q$는 거짓(반례 $x=3, y=0$)이고 $q$이면 $p$는 참이므로 필요조건이다.\n⑤ $x>1, y>1$이면 $xy>1$이므로 $p\\implies q$는 참이다. 반면 $x=-2, y=-2$이면 $xy=4>1$이지만 $x>1, y>1$이 아니므로 $q\\implies p$는 거짓이다. 따라서 충분조건이지만 필요조건은 아니다.",
    "questionPlan": {
      "reason": "순수 충분·필요조건 판별 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "순수 충분·필요조건 판별 문항",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대수 부등식과 등식 조건 쌍에서 충분조건·필요조건·동치 관계를 반례로 구분하는 고난도 문항이다.",
    "primaryMethod": "각 선지별 $p\\to q$와 $q\\to p$의 참·거짓을 반례로 판별해 $p\\to q$만 참인 ⑤를 선택",
    "decisiveStep": "$xy>1$에 음수 쌍 $x=-2, y=-2$라는 반례가 존재함을 포착",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_COUNTEREXAMPLE"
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
    "points": 3.8,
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
    "category": "조건 명제와 진리집합 관계",
    "tags": [
      "명제",
      "진리집합",
      "여집합"
    ],
    "content": "전체집합 $U$에 대하여 두 조건 $p, q$의 진리집합을 각각 $P, Q$라 하자. $\\sim p \\Rightarrow q$일 때, 다음 중 항상 옳은 것은? [3.8점]",
    "choices": [
      "$P\\subset Q$",
      "$P\\cap Q=\\varnothing$",
      "$P\\cup Q=U$",
      "$P^c\\cup Q=P$",
      "$Q-P=\\varnothing$"
    ],
    "answer": "③",
    "solution": "$\\sim p\\Rightarrow q$가 참이므로 진리집합 사이에 $P^c\\subset Q$가 성립한다.\n양변에 $P$와의 합집합을 취하면 $P\\cup P^c\\subset P\\cup Q$이므로 $U\\subset P\\cup Q$, 즉 $P\\cup Q=U$이다.",
    "questionPlan": {
      "reason": "순수 진리집합 연산 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "순수 진리집합 연산 문항",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\sim p \\Rightarrow q$의 진리집합 포함 관계 $P^c\\subset Q$에서 $P\\cup Q=U$를 도출하는 문항이다.",
    "primaryMethod": "$P^c\\subset Q$로부터 $P\\cup Q = U$가 동치임을 도출",
    "decisiveStep": "$P^c\\subset Q$의 양변에 $P$를 합집합하여 전체집합 $U$를 얻음",
    "crossConceptKeys": [
      "CC_PROP_SET"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-096",
    "problemTypeKey": "PT_NEC_SUFF_RELATION",
    "templateKey": "TPL_NEC_SUFF_DIRECT_JUDGMENT"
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
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-02",
    "subUnitKey": "H15-SB-02-PROOF",
    "conceptClusterKey": "H15-SB-02-PROOF",
    "category": "산술평균과 기하평균의 관계 활용",
    "tags": [
      "절대부등식",
      "산술기하평균",
      "최솟값"
    ],
    "content": "두 양수 $x, y$에 대하여 $x+y=5$일 때, $\\dfrac{4}{x}+\\dfrac{9}{y}$의 최솟값은? [4.5점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "②",
    "solution": "$x>0, y>0$이고 $x+y=5$이므로 주어진 식에 $\\dfrac{x+y}{5}=1$을 곱해 전개하면\n$$\\frac{4}{x}+\\frac{9}{y} = \\frac{1}{5}(x+y)\\left(\\frac{4}{x}+\\frac{9}{y}\\right) = \\frac{1}{5}\\left(4+9+\\frac{4y}{x}+\\frac{9x}{y}\\right)$$\n산술평균과 기하평균의 관계에 의하여\n$$\\frac{4y}{x}+\\frac{9x}{y} \\ge 2\\sqrt{\\frac{4y}{x}\\cdot\\frac{9x}{y}} = 2\\sqrt{36} = 12$$\n(등호는 $\\dfrac{4y}{x}=\\dfrac{9x}{y}$, 즉 $x=2, y=3$일 때 성립한다.)\n따라서 최솟값은 $\\dfrac{1}{5}(13+12)=5$이다.",
    "questionPlan": {
      "reason": "분수식 곱 전개 산술기하 연산",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "분수식 곱 전개 산술기하 연산",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "서로 다른 분자를 가진 분수식의 최솟값을 곱의 전개와 산술·기하평균으로 구하는 문항이다.",
    "primaryMethod": "$(x+y)\\left(\\frac{4}{x}+\\frac{9}{y}\\right)$를 전개해 역수 꼴 항에 산술·기하평균을 적용",
    "decisiveStep": "분자 $4, 9$에 의해 $\\sqrt{36}=6$이 나오고 $x+y=5$로 나누어 최솟값 $5$를 얻음",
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
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 5.0,
    "questionType": "단답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-01",
    "subUnitKey": "H15-SB-01-SET_BASIC",
    "conceptClusterKey": "H15-SB-01-SET_BASIC",
    "category": "교집합 조건을 만족시키는 대칭차집합의 합",
    "tags": [
      "집합",
      "교집합",
      "대칭차집합"
    ],
    "content": "[주관식1 (단답형)] 두 집합 $A=\\{3, a^2-2a\\}$, $B=\\{8, a+1, 2a^2-5\\}$에 대하여 $A\\cap B=\\{8\\}$일 때, 집합 $(A-B)\\cup(B-A)$의 모든 원소의 합을 구하시오. (단, $a$는 상수이다.) [5점]",
    "choices": [],
    "answer": "$35$",
    "solution": "$A\\cap B=\\{8\\}$이므로 $8\\in A$이어야 한다. 따라서 $a^2-2a=8$이다.\n$$a^2-2a-8=(a-4)(a+2)=0 \\implies a=4 \\text{ 또는 } a=-2$$\n(i) $a=-2$일 때: $A=\\{3, 8\\}$, $B=\\{8, -1, 3\\}$이므로 $A\\cap B=\\{3, 8\\}\\neq\\{8\\}$이 되어 조건을 만족하지 않는다.\n(ii) $a=4$일 때: $A=\\{3, 8\\}$, $B=\\{8, 5, 27\\}$이므로 $A\\cap B=\\{8\\}$을 만족한다.\n이때 $(A-B)\\cup(B-A)=\\{3\\}\\cup\\{5, 27\\}=\\{3, 5, 27\\}$이므로 모든 원소의 합은 $3+5+27=35$이다.",
    "questionPlan": {
      "reason": "이차방정식 근 검증 및 대칭차집합 합 계산",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "이차방정식 근 검증 및 대칭차집합 합 계산",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "교집합이 $\\{8\\}$이 되도록 하는 두 후보 $a$ 중 여분 교집합 원소가 생기는 경우를 탈락시키는 문항이다.",
    "primaryMethod": "$a^2-2a=8$의 두 해 $4, -2$를 각각 대입해 $A\\cap B=\\{8\\}$을 만족하는 $a=4$만 선별",
    "decisiveStep": "$a=-2$일 때 $2a^2-5=3\\in A$가 되어 조건에 어긋남을 판별",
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
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 5.0,
    "questionType": "단답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-INTERSECTION",
    "conceptClusterKey": "H15-SA-11-INTERSECTION",
    "category": "원과 직선의 교점이 이루는 삼각형의 넓이",
    "tags": [
      "현의 길이",
      "삼각형의 넓이",
      "원의 방정식"
    ],
    "content": "[주관식2 (단답형)] 원 $x^2+y^2-4x+2y+k=0$과 직선 $y=-x+5$의 두 교점을 각각 $A, B$라 하고, 원의 중심을 $C$라 하자. 삼각형 $ABC$의 넓이가 $8$일 때, 상수 $k$의 값을 구하시오. [5점]<svg viewBox=\"0 0 210 185\" width=\"205\" height=\"180\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:8px auto;font-family:sans-serif;\"><circle cx=\"105\" cy=\"95\" r=\"56\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"1.6\"/><circle cx=\"105\" cy=\"95\" r=\"2.5\" fill=\"#1d4ed8\"/><text x=\"108\" y=\"109\" font-size=\"10\" fill=\"#1d4ed8\">C</text><line x1=\"35\" y1=\"30\" x2=\"175\" y2=\"120\" stroke=\"#dc2626\" stroke-width=\"1.5\"/><circle cx=\"67\" cy=\"51\" r=\"2.5\" fill=\"#dc2626\"/><circle cx=\"152\" cy=\"105\" r=\"2.5\" fill=\"#dc2626\"/><text x=\"55\" y=\"47\" font-size=\"10\" fill=\"#dc2626\">A</text><text x=\"157\" y=\"108\" font-size=\"10\" fill=\"#dc2626\">B</text><line x1=\"105\" y1=\"95\" x2=\"67\" y2=\"51\" stroke=\"#64748b\" stroke-width=\"1.1\" stroke-dasharray=\"3,2\"/><line x1=\"105\" y1=\"95\" x2=\"152\" y2=\"105\" stroke=\"#64748b\" stroke-width=\"1.1\" stroke-dasharray=\"3,2\"/></svg>",
    "choices": [],
    "answer": "$-11$",
    "solution": "원 $x^2+y^2-4x+2y+k=0$을 표준형으로 변형하면 $(x-2)^2+(y+1)^2=5-k$이므로 중심은 $C(2, -1)$, 반지름의 길이는 $r=\\sqrt{5-k}$이다.\n중심 $C(2, -1)$과 직선 $x+y-5=0$ 사이의 거리 $d$는\n$$d = \\frac{|2+(-1)-5|}{\\sqrt{1^2+1^2}} = \\frac{4}{\\sqrt{2}} = 2\\sqrt{2}$$\n선분 $AB$의 길이는 $\\overline{AB}=2\\sqrt{r^2-d^2}=2\\sqrt{5-k-8}=2\\sqrt{-3-k}$이다.\n삼각형 $ABC$의 넓이가 $8$이므로\n$$\\frac{1}{2}\\times \\overline{AB}\\times d = \\frac{1}{2}\\times 2\\sqrt{-3-k}\\times 2\\sqrt{2} = 2\\sqrt{2}\\sqrt{-3-k} = 8$$\n따라서 $\\sqrt{-3-k}=2\\sqrt{2}$이므로 양변을 제곱하면 $-3-k=8 \\implies k=-11$이다.",
    "questionPlan": {
      "spec": "원 중심 C와 직선의 두 교점 A, B가 이루는 이등변삼각형 ABC",
      "mode": "SVG_EMBEDDED"
    },
    "solutionPlan": {
      "reason": "피타고라스 정리로 현의 길이와 넓이 방정식 풀이",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "현의 길이 공식과 삼각형 넓이 조건을 연립해 원의 방정식 상수항 $k$를 역산하는 고난도 문항이다.",
    "primaryMethod": "중심과 직선 사이 거리 $d=2\\sqrt{2}$를 구한 뒤 넓이 식 $\\sqrt{r^2-d^2}\\cdot d=8$로 $r^2$을 역산",
    "decisiveStep": "$r^2=5-k$에서 $5-k=16$을 도출해 $k=-11$을 구함",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_CHORD_AREA"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-069",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_CHORD_LENGTH"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 6.0,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-01",
    "subUnitKey": "H15-SB-01-SET_COUNT",
    "conceptClusterKey": "H15-SB-01-SET_COUNT",
    "category": "합집합 원소 개수의 최댓값과 최솟값",
    "tags": [
      "집합의 원소의 개수",
      "최댓값",
      "최솟값"
    ],
    "content": "[주관식3 (서술형)] 전체집합 $U$의 두 부분집합 $A, B$에 대하여 $n(U)=45$, $n(A\\cap B)=9$, $n(B^c)=19$일 때, $n(A\\cup B)$의 최댓값 $M$과 최솟값 $m$에 대하여 $M+m$의 값을 구하시오. [6점]",
    "choices": [],
    "answer": "$71$",
    "solution": "$n(B)=n(U)-n(B^c)=45-19=26$이다.\n$n(A\\cup B)=n(B)+n(A-B)=26+n(A-B)$이고, 집합 $A-B$는 $B^c$의 부분집합이므로\n$$0 \\le n(A-B) \\le n(B^c)=19$$\n- $n(A-B)=0$ (즉 $A\\subset B$, $A=A\\cap B$)일 때 $n(A\\cup B)$는 최솟값 $m=26+0=26$을 갖는다.\n- $n(A-B)=19$ (즉 $A\\cup B=U$)일 때 $n(A\\cup B)$는 최댓값 $M=26+19=45$를 갖는다.\n따라서 $M+m=45+26=71$이다.",
    "questionPlan": {
      "reason": "순수 집합 원소 개수 극값 서술형",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "순수 집합 원소 개수 극값 서술형",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$n(B)$가 고정된 상태에서 $n(A\\cup B)$의 최댓값과 최솟값 범위를 구하는 서술형 문항이다.",
    "primaryMethod": "$n(A\\cup B)=n(B)+n(A-B)$로 분해하고 $0\\le n(A-B)\\le n(B^c)$ 범위를 적용",
    "decisiveStep": "$A-B\\subset B^c$임을 이용해 $n(A-B)$의 최솟값 $0$과 최댓값 $19$를 결정",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_SUBSET_BOUND"
    ],
    "integrationPattern": "SEQUENTIAL",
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
    "points": 7.0,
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
    "category": "귀류법을 이용한 배수 명제 증명",
    "tags": [
      "귀류법",
      "증명",
      "배수"
    ],
    "content": "[주관식4 (서술형)] 자연수 $n$에 대하여 명제 ‘$n^2$이 $5$의 배수이면 $n$은 $5$의 배수이다.’가 성립함을 귀류법을 이용하여 증명하시오. [7점]",
    "choices": [],
    "answer": "증명 참조",
    "solution": "주어진 명제를 부정하여 $n^2$은 $5$의 배수이지만 $n$은 $5$의 배수가 아니라고 가정하자.\n$n$이 $5$의 배수가 아니므로 음이 아닌 정수 $k$에 대하여 $n$을 다음과 같이 두 가지 경우로 나눌 수 있다.\n(i) $n=5k\\pm 1$ (단, $n\\ge 1$)일 때:\n$$n^2=(5k\\pm 1)^2=5(5k^2\\pm 2k)+1$$\n이므로 $n^2$은 $5$의 배수가 아니다.\n(ii) $n=5k\\pm 2$ (단, $n\\ge 1$)일 때:\n$$n^2=(5k\\pm 2)^2=5(5k^2\\pm 4k)+4$$\n이므로 $n^2$은 $5$의 배수가 아니다.\n(i), (ii) 어느 경우에도 $n^2$이 $5$의 배수라는 가정에 모순이 생긴다.\n따라서 $n$은 $5$의 배수이다.",
    "questionPlan": {
      "reason": "순수 귀류법 논술 증명 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "순수 귀류법 논술 증명 문항",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "결론 부정을 가정한 뒤 $5$로 나눈 나머지를 $\\pm 1, \\pm 2$로 압축해 귀류법으로 증명하는 문항이다.",
    "primaryMethod": "결론 부정 후 $n=5k\\pm 1, 5k\\pm 2$로 나누어 제곱한 식이 $5$의 배수가 아님을 보임",
    "decisiveStep": "4가지 나머지 경우를 $\\pm 1, \\pm 2$ 두 식으로 압축해 모순을 도출",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_CONTRADICTION_ASSUME"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-098",
    "problemTypeKey": "PT_CONTRADICTION_PROOF",
    "templateKey": null
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 7.0,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-CIRCLE_EQUATION",
    "conceptClusterKey": "H15-SA-11-CIRCLE_EQUATION",
    "category": "이차방정식이 원이 될 조건과 중심 거리",
    "tags": [
      "원의 방정식",
      "중심",
      "두 점 사이의 거리"
    ],
    "content": "[주관식5 (서술형)] 방정식 $x^2+(2k^2-7k+4)y^2-4kx+4ky-5=0$이 나타내는 도형이 원이 되기 위한 상수 $k$는 $2$개다. 이때 $k$의 값을 모두 구하고, $k$의 값에 따른 두 원의 중심 사이의 거리를 구하시오. [7점]",
    "choices": [],
    "answer": "$k=\\dfrac{1}{2}, 3$, 두 중심 사이의 거리는 $5\\sqrt{2}$이다.",
    "solution": "주어진 방정식이 원을 나타내려면 $x^2$의 계수와 $y^2$의 계수가 같아야 하므로\n$$2k^2-7k+4=1 \\implies 2k^2-7k+3=0 \\implies (2k-1)(k-3)=0$$\n따라서 $k=\\dfrac{1}{2}$ 또는 $k=3$이다.\n(i) $k=\\dfrac{1}{2}$일 때: $x^2+y^2-2x+2y-5=0 \\implies (x-1)^2+(y+1)^2=7$이므로 반지름의 제곱이 $7>0$인 원이고 중심은 $O_1(1, -1)$이다.\n(ii) $k=3$일 때: $x^2+y^2-12x+12y-5=0 \\implies (x-6)^2+(y+6)^2=77$이므로 반지름의 제곱이 $77>0$인 원이고 중심은 $O_2(6, -6)$이다.\n따라서 두 원의 중심 사이의 거리는\n$$\\overline{O_1O_2}=\\sqrt{(6-1)^2+(-6-(-1))^2}=\\sqrt{25+25}=5\\sqrt{2}$$",
    "questionPlan": {
      "reason": "원의 방정식 성립 조건 및 중심 거리 계산",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "원의 방정식 성립 조건 및 중심 거리 계산",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차식의 $x^2, y^2$ 계수 일치 조건과 $r^2>0$ 검증을 거쳐 두 원의 중심 거리를 구하는 고난도 서술형 문항이다.",
    "primaryMethod": "$y^2$ 계수가 $1$이 되는 $k$를 구하고 각 경우 표준형으로 고쳐 $r^2>0$을 확인한 뒤 중심 거리를 계산",
    "decisiveStep": "두 $k$값에 대해 반지름 제곱 $7, 77>0$을 모두 검증하고 중심 $(1,-1), (6,-6)$ 거리를 산출",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_CIRCLE_COEFF_EQ",
      "COND_RADIUS_POS"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-067",
    "problemTypeKey": "PT_CIRCLE_EQUATION",
    "templateKey": "TM_CIRCLE_EXISTENCE_CONDITION"
  }
];
