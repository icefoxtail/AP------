window.examTitle = "22_제일고_2학기_중간_고1_유사2";
window.examDisplayTitle = "2022 제일고 2학기 중간고사 고1 수학 유사2";
window.examMeta = {
  "stem": "22_제일고_2학기_중간_고1_유사2",
  "sourceArchiveFile": "original/high/h1/2mid/22_제일고_2학기_중간_고1_기출.js",
  "examFolder": "2mid",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 22,
  "totalScore": 100.0,
  "ans_seq": [
    5,
    2,
    4,
    1,
    1,
    2,
    2,
    5,
    2,
    1,
    3,
    1,
    4,
    5,
    3,
    3,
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
    "points": 4.9,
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
    "category": "도형의 이동",
    "tags": [
      "점대칭이동",
      "직선의 방정식"
    ],
    "content": "직선 $2x-y+3=0$을 점 $(p, 2)$에 대하여 대칭이동한 직선의 방정식이 $2x-y-7=0$일 때, 상수 $p$의 값은? [4.9점]",
    "choices": [
      "$-2$",
      "$-1$",
      "$0$",
      "$1$",
      "$2$"
    ],
    "answer": "⑤",
    "solution": "직선 $2x-y+3=0$을 점 $(p, 2)$에 대하여 대칭이동한 직선의 방정식은 $x$ 대신 $2p-x$, $y$ 대신 $4-y$를 대입하면\n$$2(2p-x)-(4-y)+3=0 \\implies -2x+y+4p-1=0 \\implies 2x-y-(4p-1)=0$$\n이다. 이 직선이 $2x-y-7=0$과 일치하므로 $4p-1=7$, 즉 $4p=8$에서 $p=2$이다.\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "reason": "점대칭이동 공식 (x, y) -> (2p-x, 2q-y)을 적용해 대칭 중심 좌표를 역산하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "2(2p-x)-(4-y)+3=0을 정리해 상수항 4p-1=7로부터 p=2를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대칭이동 결과를 구하는 순방향에서 대칭 중심의 $x$좌표 $p$를 역산하는 역방향 문제로 전환했다.",
    "primaryMethod": "직선 $2x-y+3=0$에 $x\\to 2p-x$, $y\\to 4-y$를 대입해 상수항을 비교한다.",
    "decisiveStep": "$4p-1=7$을 풀어 $p=2$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-076",
    "problemTypeKey": "PT_MOVE_POINT_REFLECTION",
    "templateKey": "TT_POINT_REFLECTION_BASIC"
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 4.3,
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
      "삼각부등식"
    ],
    "content": "실수 $a, b$에 대하여 항상 옳은 것만을 〈보기〉에서 고른 것은? [4.3점]<br>ㄱ. $|a-b|\\ge |a|-|b|$ &nbsp;&nbsp; ㄴ. $|a+b|\\le |a|+|b|$<br>ㄷ. $|a-b|\\ge |a+b|$ &nbsp;&nbsp; ㄹ. $|a|-|b|\\ge |a+b|$",
    "choices": [
      "ㄱ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄹ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "②",
    "solution": "ㄱ. $|a|=|(a-b)+b|\\le |a-b|+|b|$이므로 $|a-b|\\ge |a|-|b|$가 항상 성립한다. (참)\nㄴ. $(|a|+|b|)^2-|a+b|^2=2(|ab|-ab)\\ge 0$이고 양변 모두 $0$ 이상이므로 $|a+b|\\le |a|+|b|$가 항상 성립한다. (참)\nㄷ. $a=1, b=1$이면 $|a-b|=0<2=|a+b|$이므로 거짓이다.\nㄹ. $a=1, b=1$이면 $|a|-|b|=0<2=|a+b|$이므로 거짓이다.\n따라서 항상 옳은 것은 ㄱ, ㄴ이므로 정답은 ②이다.",
    "questionPlan": {
      "reason": "절댓값 삼각부등식의 다양한 변형 중 항상 참인 부등식을 판별하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "ㄱ, ㄴ의 성립을 삼각부등식과 제곱의 차로 보이고 ㄷ, ㄹ의 반례 a=1, b=1을 제시하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "보기를 4개(ㄱ~ㄹ)로 늘리고 $|a-b|\\ge|a|-|b|$와 $|a+b|\\le|a|+|b|$의 동시 판별을 요구했다.",
    "primaryMethod": "삼각부등식 $|x+y|\\le |x|+|y|$의 변형과 반례 $a=1, b=1$ 대입으로 참·거짓을 가른다.",
    "decisiveStep": "ㄱ과 ㄴ이 모두 절대부등식임을 보이고 ㄷ, ㄹ이 반례로 기각됨을 확인한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-099",
    "problemTypeKey": "PT_ABSOLUTE_INEQUALITY_PROOF",
    "templateKey": null
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 4.6,
    "questionType": "단답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-REFLECTION",
    "conceptClusterKey": "H15-SA-12-REFLECTION",
    "category": "도형의 이동",
    "tags": [
      "직선에 대한 대칭이동",
      "수직이등분선"
    ],
    "content": "[단답형] 점 $(1, 4)$를 직선 $ax+by-3=0$에 대하여 대칭이동한 점의 좌표가 $(5, -2)$일 때, 두 상수 $a, b$에 대하여 $a-b$의 값을 구하시오. [4.6점]",
    "choices": [],
    "answer": "$5$",
    "solution": "두 점 $A(1, 4)$, $A'(5, -2)$를 이은 선분 $AA'$의 수직이등분선이 직선 $ax+by-3=0$이다.\n선분 $AA'$의 중점의 좌표는 $\\left(\\dfrac{1+5}{2},\\ \\dfrac{4+(-2)}{2}\\right)=(3, 1)$이다.\n선분 $AA'$의 기울기는 $\\dfrac{-2-4}{5-1}=-\\dfrac{3}{2}$이므로 수직이등분선의 기울기는 $\\dfrac{2}{3}$이다.\n따라서 구하는 직선의 방정식은 $y-1=\\dfrac{2}{3}(x-3)$, 즉 $2x-3y-3=0$이다.\n주어진 직선 $ax+by-3=0$과 일치하므로 $a=2, b=-3$이고 $a-b=2-(-3)=5$이다.",
    "questionPlan": {
      "reason": "원점과 대칭점의 좌표가 주어졌을 때 대칭축 직선의 계수를 수직이등분선으로 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "중점 (3,1)과 수직 기울기 2/3로 직선 2x-3y-3=0을 구해 a-b=5를 계산하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점과 직선에서 대칭점을 구하는 순방향을 두 대칭점에서 대칭축 직선 $ax+by-3=0$을 역산하는 구조로 전환했다.",
    "primaryMethod": "선분 $AA'$의 중점 $(3, 1)$과 수직 조건(기울기 $\\dfrac{2}{3}$)을 이용한다.",
    "decisiveStep": "직선 $2x-3y-3=0$을 얻어 상수항 $-3$에 맞춰 $a=2, b=-3$을 확정한다.",
    "crossConceptKeys": [
      "CC_PERP_BISECTOR"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-077",
    "problemTypeKey": "PT_MOVE_LINE_REFLECTION",
    "templateKey": "TT_LINE_REFLECTION_EQUATION"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 4.2,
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
      "코시-슈바르츠 부등식"
    ],
    "content": "다음 두 수 $a, b$에 대하여 $a+b$의 값은? [4.2점]<br>ㄱ. $x>2$일 때, $x+\\dfrac{9}{x-2}$의 최솟값 $a$<br>ㄴ. 실수 $x, y$에 대하여 $x^2+y^2=10$일 때, $x+3y$의 최댓값 $b$",
    "choices": [
      "$12$",
      "$14$",
      "$16$",
      "$18$",
      "$20$"
    ],
    "answer": "④",
    "solution": "ㄱ. $x>2$이므로 $x-2>0$이다. 산술평균과 기하평균의 관계에 의하여\n$$x+\\dfrac{9}{x-2}=(x-2)+\\dfrac{9}{x-2}+2\\ge 2\\sqrt{(x-2)\\cdot\\dfrac{9}{x-2}}+2=6+2=8$$\n(단, 등호는 $x-2=3$, 즉 $x=5$일 때 성립)이므로 $a=8$이다.\nㄴ. $x, y$가 실수이므로 코시-슈바르츠의 부등식에 의하여\n$$(1^2+3^2)(x^2+y^2)\\ge (x+3y)^2 \\implies 10\\times 10\\ge (x+3y)^2 \\implies -10\\le x+3y\\le 10$$\n이므로 최댓값은 $b=10$이다.\n따라서 $a+b=8+10=18$이다.\n따라서 정답은 ④이다.",
    "questionPlan": {
      "reason": "산술-기하평균과 코시-슈바르츠 부등식으로 두 극값을 각각 구해 합산하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "ㄱ에서 x-2를 분리해 a=8을, ㄴ에서 (1^2+3^2)(x^2+y^2)>=(x+3y)^2로 b=10을 구해 합 18을 계산하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "ㄱ의 계수를 $1$로 단순화하되 ㄴ에서 $x^2+y^2$ 항이 없는 일차식 $x+3y$의 최댓값을 코시-슈바르츠 부등식으로 직접 구하게 했다.",
    "primaryMethod": "ㄱ은 $x-2$ 항을 맞추어 산술-기하평균을 쓰고 ㄴ은 코시-슈바르츠 부등식을 적용한다.",
    "decisiveStep": "$a=8$과 $b=10$을 각각 구해 $a+b=18$을 계산한다.",
    "crossConceptKeys": [
      "CC_AM_GM",
      "CC_CAUCHY_SCHWARZ"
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
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-REFLECTION",
    "conceptClusterKey": "H15-SA-12-REFLECTION",
    "category": "도형의 이동",
    "tags": [
      "직선에 대한 대칭이동",
      "최단거리"
    ],
    "content": "그림과 같이 두 점 $A(1, 7)$, $B(-2, 11)$과 직선 $y=-x$ 위를 움직이는 점 $P$에 대하여 $\\overline{AP}+\\overline{BP}$의 최솟값은? [3.7점]<div style=\"margin:12px 0;text-align:center;\"><svg viewBox=\"0 0 230 205\" width=\"230\" height=\"205\" style=\"max-width:100%;height:auto;background:#fff;border:1px solid #e5e7eb;border-radius:6px;\"><line x1=\"20\" y1=\"165\" x2=\"210\" y2=\"165\" stroke=\"#374151\" stroke-width=\"1.3\"/><line x1=\"130\" y1=\"15\" x2=\"130\" y2=\"195\" stroke=\"#374151\" stroke-width=\"1.3\"/><line x1=\"35\" y1=\"70\" x2=\"165\" y2=\"200\" stroke=\"#475569\" stroke-width=\"1.4\" stroke-dasharray=\"4,3\"/><line x1=\"141\" y1=\"88\" x2=\"86\" y2=\"121\" stroke=\"#1d4ed8\" stroke-width=\"1.8\"/><line x1=\"86\" y1=\"121\" x2=\"108\" y2=\"44\" stroke=\"#1d4ed8\" stroke-width=\"1.8\"/><circle cx=\"141\" cy=\"88\" r=\"3.5\" fill=\"#1d4ed8\"/><circle cx=\"108\" cy=\"44\" r=\"3.5\" fill=\"#1d4ed8\"/><circle cx=\"86\" cy=\"121\" r=\"3.5\" fill=\"#dc2626\"/><text x=\"147\" y=\"88\" font-size=\"11\" font-weight=\"bold\">A(1, 7)</text><text x=\"48\" y=\"42\" font-size=\"11\" font-weight=\"bold\">B(-2, 11)</text><text x=\"72\" y=\"133\" font-size=\"11\" fill=\"#dc2626\" font-weight=\"bold\">P</text><text x=\"24\" y=\"64\" font-size=\"10\" fill=\"#475569\">y=-x</text><text x=\"212\" y=\"169\" font-size=\"10\">x</text><text x=\"134\" y=\"20\" font-size=\"10\">y</text><text x=\"134\" y=\"177\" font-size=\"10\">O</text></svg></div>",
    "choices": [
      "$13$",
      "$14$",
      "$15$",
      "$16$",
      "$17$"
    ],
    "answer": "①",
    "solution": "점 $A(1, 7)$을 직선 $y=-x$에 대하여 대칭이동한 점을 $A'$이라 하면 $A'(-7, -1)$이다.\n이때 $\\overline{AP}=\\overline{A'P}$이므로\n$$\\overline{AP}+\\overline{BP}=\\overline{A'P}+\\overline{BP}\\ge \\overline{A'B}$$\n이다. 두 점 $A'(-7, -1)$, $B(-2, 11)$ 사이의 거리는\n$$\\overline{A'B}=\\sqrt{(-2-(-7))^2+(11-(-1))^2}=\\sqrt{5^2+12^2}=\\sqrt{169}=13$$\n이므로 $\\overline{AP}+\\overline{BP}$의 최솟값은 $13$이다.\n따라서 정답은 ①이다.",
    "questionPlan": {
      "summary": "좌표평면 위의 직선 y=-x, 두 점 A(1,7), B(-2,11)과 y=-x 위의 점 P를 연결한 꺾인 선분 도식",
      "elements": [
        "axes",
        "line-y=-x",
        "segments",
        "points"
      ],
      "mode": "RENDERED_SVG"
    },
    "solutionPlan": {
      "reason": "A(1,7)을 y=-x 대칭한 A'(-7,-1)과 B(-2,11)의 거리 13을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대칭축을 $y=x$에서 $y=-x$로 바꾸고 피타고라스 수 $(5, 12, 13)$가 나오도록 좌표를 설계하며 SVG 도식을 추가했다.",
    "primaryMethod": "점 $A(1, 7)$을 직선 $y=-x$에 대하여 대칭이동한 점 $A'(-7, -1)$을 구한다.",
    "decisiveStep": "두 점 $A'(-7, -1)$과 $B(-2, 11)$ 사이의 거리 $\\sqrt{5^2+12^2}=13$을 계산한다.",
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
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 4.7,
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
      "일대일대응",
      "치역과 공역"
    ],
    "content": "정의역과 공역이 모두 실수 전체의 집합인 함수<br>$$f(x)=\\begin{cases} -2x+3 & (x\\ge 0) \\\\ (a-3)x+b & (x<0) \\end{cases}$$<br>가 일대일대응이 아니고, 치역과 공역이 서로 같을 때, 두 정수 $a, b$에 대하여 $a+b$의 최댓값은? [4.7점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "①",
    "solution": "$x\\ge 0$일 때, $f(x)=-2x+3\\le 3$이다.\n공역이 실수 전체의 집합이므로 치역도 실수 전체의 집합이 되려면 $x<0$인 부분에서 $3$보다 큰 모든 실수를 함숫값으로 가져야 한다.\n따라서 $x<0$에서 $(a-3)x+b$는 기울기가 음수이어야 하므로 $a-3<0$, 즉 $a<3$이다.\n또한 치역이 빈틈없이 실수 전체가 되려면 $x<0$에서의 치역 $\\{y\\mid y>b\\}$가 $\\{y\\mid y\\le 3\\}$과 만나야 하므로 $b\\le 3$이다.\n이때 $b=3$이면 $f(x)$는 실수 전체에서 감소하는 일대일대응이 되어 조건 ‘일대일대응이 아니다’에 모순이므로 $b<3$이어야 한다.\n$a, b$는 정수이므로 $a\\le 2$, $b\\le 2$이고, 따라서 $a+b$의 최댓값은 $2+2=4$이다.\n따라서 정답은 ①이다.",
    "questionPlan": {
      "reason": "구간별 일차함수가 치역=공역이지만 일대일대응은 아니기 위한 기울기·절편 경계 조건을 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "기울기 음수 a<3과 겹침 조건 b<3에서 정수 최댓값 a=2, b=2를 구해 합 4를 계산하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "감소함수로 기울기 부호를 반전시키고, 일대일대응이 아니면서 치역이 실수 전체가 되도록 경계 $b<3$을 분석해 $a+b$의 최댓값을 묻는 구조로 발전시켰다.",
    "primaryMethod": "$x\\ge 0$의 치역 $(-\\infty, 3]$을 확인하고 $(3, \\infty)$를 덮기 위해 $a-3<0$을 세운다.",
    "decisiveStep": "$b=3$이면 일대일대응이 되므로 겹침 조건 $b<3$을 끌어내어 $a=2, b=2$를 확정한다.",
    "crossConceptKeys": [
      "CC_PIECEWISE_FUNC"
    ],
    "conditionKeys": [
      "COND_SURJECTIVE",
      "COND_NOT_INJECTIVE"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-106",
    "problemTypeKey": "PT_ONE_TO_ONE_BIJECTION",
    "templateKey": "TPL_BIJECTION_JUDGMENT_CONDITION"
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
    "standardUnitKey": "H15-SB-01",
    "subUnitKey": "H15-SB-01-SET_BASIC",
    "conceptClusterKey": "H15-SB-01-SET_BASIC",
    "category": "집합",
    "tags": [
      "원소와 부분집합",
      "집합의 포함 관계"
    ],
    "content": "집합 $A=\\{\\varnothing, 0, \\{0\\}, \\{1, 2\\}\\}$에 대하여 다음 〈보기〉에서 옳은 것만을 있는 대로 고른 것은? [3.9점]<br>ㄱ. $\\{\\varnothing\\}\\subset A$ &nbsp;&nbsp; ㄴ. $\\{0, 1\\}\\subset A$<br>ㄷ. $\\{0, \\{0\\}\\}\\in A$ &nbsp;&nbsp; ㄹ. $\\{1, 2\\}\\in A$",
    "choices": [
      "ㄱ, ㄴ",
      "ㄱ, ㄹ",
      "ㄴ, ㄷ",
      "ㄴ, ㄹ",
      "ㄱ, ㄷ, ㄹ"
    ],
    "answer": "②",
    "solution": "집합 $A$의 원소는 $\\varnothing$, $0$, $\\{0\\}$, $\\{1, 2\\}$이다.\nㄱ. $\\varnothing\\in A$이므로 $\\{\\varnothing\\}\\subset A$이다. (참)\nㄴ. $1\\notin A$이므로 $\\{0, 1\\}\\not\\subset A$이다. (거짓)\nㄷ. $\\{0, \\{0\\}\\}$은 $A$의 원소가 아니라 부분집합이므로 $\\{0, \\{0\\}\\}\\subset A$이다. (거짓)\nㄹ. $\\{1, 2\\}$는 $A$의 원소이므로 $\\{1, 2\\}\\in A$이다. (참)\n따라서 옳은 것은 ㄱ, ㄹ이므로 정답은 ②이다.",
    "questionPlan": {
      "reason": "집합의 원소와 부분집합 기호의 차이를 공집합과 집합 원소 포함 여부로 판별하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "A의 4개 원소를 기준으로 ㄱ, ㄹ은 참, ㄴ, ㄷ은 거짓임을 판정하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 오지선다 거짓 찾기에서 $\\{\\varnothing\\}\\subset A$와 $\\{0,\\{0\\}\\}\\in A$ 등 혼동하기 쉬운 보기 조합을 고르게 했다.",
    "primaryMethod": "집합 $A$의 원소 $\\varnothing, 0, \\{0\\}, \\{1, 2\\}$를 구분해 $\\in$과 $\\subset$을 판별한다.",
    "decisiveStep": "$1\\notin A$와 $\\{0, \\{0\\}\\}\\notin A$를 확인해 ㄱ, ㄹ을 선택한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-082",
    "problemTypeKey": "PT_SUBSET_JUDGMENT",
    "templateKey": "TPL_SUBSET_DIRECT"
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
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-FUNCTION_RELATION",
    "conceptClusterKey": "H15-SB-03-FUNCTION_RELATION",
    "category": "함수",
    "tags": [
      "함수의 개수",
      "일대일함수",
      "상수함수"
    ],
    "content": "두 집합 $X=\\{1, 2, 3\\}$, $Y=\\{1, 2, 3, 4\\}$에 대하여 $X$에서 $Y$로의 함수의 개수를 $p$, 일대일함수의 개수를 $q$, $Y$에서 $Y$로의 상수함수의 개수를 $r$라 할 때, $p+q+r$의 값은? [3.9점]",
    "choices": [
      "$88$",
      "$92$",
      "$96$",
      "$100$",
      "$104$"
    ],
    "answer": "②",
    "solution": "$X=\\{1, 2, 3\\}$에서 $Y=\\{1, 2, 3, 4\\}$로의 함수의 개수는 $p=4^3=64$이다.\n$X$에서 $Y$로의 일대일함수의 개수는 $q=4\\times 3\\times 2=24$이다.\n$Y$에서 $Y$로의 상수함수의 개수는 공역 $Y$의 원소의 개수와 같으므로 $r=4$이다.\n따라서 $p+q+r=64+24+4=92$이다.\n따라서 정답은 ②이다.",
    "questionPlan": {
      "reason": "정의역과 공역의 크기가 다른 두 집합 사이의 함수, 일대일함수, 상수함수 개수를 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "p=4^3=64, q=4*3*2=24, r=4를 각각 구해 합 92를 계산하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정의역과 공역이 같은 기존 구조($X\\to X$)에서 원소 개수가 다른 두 집합($n(X)=3, n(Y)=4$) 사이의 함수·일대일함수 개수로 확장했다.",
    "primaryMethod": "정의역 원소 $3$개가 공역 원소 $4$개에 대응할 때 함수 $4^3$과 일대일함수 $4\\times 3\\times 2$를 계산한다.",
    "decisiveStep": "$p=64, q=24, r=4$를 모두 더해 $92$를 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-106",
    "problemTypeKey": "PT_ONE_TO_ONE_BIJECTION",
    "templateKey": "TPL_BIJECTION_JUDGMENT_CONDITION"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.4,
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
      "양의 약수",
      "부분집합의 개수"
    ],
    "content": "집합 $A$를 $360$의 양의 약수 전체의 집합이라 하자. $A$의 부분집합 중 $6$은 반드시 원소로 갖고, $12$와 $15$는 원소로 갖지 않는 부분집합의 개수는? [4.4점]",
    "choices": [
      "$2^{17}$",
      "$2^{18}$",
      "$2^{19}$",
      "$2^{20}$",
      "$2^{21}$"
    ],
    "answer": "⑤",
    "solution": "$360=2^3\\times 3^2\\times 5$이므로 $360$의 양의 약수의 개수는\n$n(A)=(3+1)(2+1)(1+1)=4\\times 3\\times 2=24$이다.\n$6, 12, 15$는 모두 $360$의 양의 약수이므로 집합 $A$의 원소이다.\n따라서 $6$은 반드시 포함하고 $12, 15$는 포함하지 않는 부분집합의 개수는\n$2^{24-1-2}=2^{21}$이다.\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "reason": "360의 약수 개수를 소인수분해로 구한 뒤 특정 원소 포함·제외 조건의 부분집합 개수를 세는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "360=2^3*3^2*5에서 n(A)=24를 구하고 1개 포함, 2개 제외로 2^21을 계산하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "소인수분해 지수가 더 큰 $360$을 택하고 제외 원소를 $2$개($12, 15$)로 늘려 부분집합 지수 계산을 변형했다.",
    "primaryMethod": "$360=2^3\\times 3^2\\times 5$에서 약수의 개수 $n(A)=24$를 먼저 구한다.",
    "decisiveStep": "포함 $1$개, 제외 $2$개를 뺀 $2^{24-3}=2^{21}$을 계산한다.",
    "crossConceptKeys": [
      "CC_PRIME_FACTORIZATION"
    ],
    "conditionKeys": [
      "COND_ELEMENT_MEMBERSHIP"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-083",
    "problemTypeKey": "PT_SUBSET_COUNT",
    "templateKey": "TPL_SUBSET_COUNT_POWERSET_BASIC"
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
    "standardUnitKey": "H15-SB-02",
    "subUnitKey": "H15-SB-02-NECESSARY_SUFFICIENT",
    "conceptClusterKey": "H15-SB-02-NECESSARY_SUFFICIENT",
    "category": "명제",
    "tags": [
      "충분조건",
      "필요조건",
      "진리집합"
    ],
    "content": "세 조건 $p: -4\\le x<1$ 또는 $x\\ge 3$, $q: x\\ge a$, $r: x<b$에 대하여 $q$는 $p$이기 위한 충분조건이고 $\\sim r$은 $p$이기 위한 필요조건일 때, 정수 $a$의 최솟값과 정수 $b$의 최댓값의 차 $a-b$의 최솟값은? [4.2점]",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "②",
    "solution": "세 조건 $p, q, r$의 진리집합을 각각 $P, Q, R$이라 하면\n$P=\\{x\\mid -4\\le x<1\\text{ 또는 }x\\ge 3\\}$, $Q=\\{x\\mid x\\ge a\\}$, $R^C=\\{x\\mid x\\ge b\\}$이다.\n$q$가 $p$이기 위한 충분조건이므로 $Q\\subset P$이어야 한다. 따라서 $a\\ge 3$이므로 정수 $a$의 최솟값은 $3$이다.\n또 $\\sim r$이 $p$이기 위한 필요조건이므로 $P\\subset R^C$이어야 한다. 따라서 $b\\le -4$이므로 정수 $b$의 최댓값은 $-4$이다.\n그러므로 $a-b$의 최솟값은 $3-(-4)=7$이다.\n따라서 정답은 ②이다.",
    "questionPlan": {
      "reason": "불연속 구간 진리집합 P에 대해 충분조건 Q⊂P와 필요조건 P⊂R^C의 경계 정수를 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "Q⊂P에서 a>=3(최솟값 3), P⊂R^C에서 b<=-4(최댓값 -4)를 구해 a-b의 최솟값 7을 계산하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원본의 필요·충분 조건 역할을 서로 맞바꾸고 폐구간 경계와 $a-b$의 최솟값을 묻도록 재설계했다.",
    "primaryMethod": "$q\\implies p$($Q\\subset P$)에서 $a\\ge 3$, $p\\implies \\sim r$($P\\subset R^C$)에서 $b\\le -4$를 구한다.",
    "decisiveStep": "$a$의 최솟값 $3$과 $b$의 최댓값 $-4$로 $a-b$의 최솟값 $7$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_BOUNDARY_INCLUSIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-097",
    "problemTypeKey": "PT_NEC_SUFF_RELATION",
    "templateKey": null
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.4,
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
      "진부분집합",
      "집합의 상등"
    ],
    "content": "두 집합 $A=\\{a^2, a+1\\}$, $B=\\{2a+3, 4, 9\\}$에 대하여 $A\\subset B$이고 $A\\ne B$일 때, 상수 $a$의 값은? [4.4점]",
    "choices": [
      "$-2$",
      "$-1$",
      "$1$",
      "$2$",
      "$3$"
    ],
    "answer": "①",
    "solution": "$a^2\\in A\\subset B$이므로 $a^2=4$ 또는 $a^2=9$ 또는 $a^2=2a+3$이다.\n(i) $a^2=4$일 때, $a=2$ 또는 $a=-2$이다.\n$a=2$이면 $A=\\{4, 3\\}$, $B=\\{7, 4, 9\\}$이므로 $3\\notin B$이다.\n$a=-2$이면 $A=\\{4, -1\\}$, $B=\\{-1, 4, 9\\}$이므로 $A\\subset B$이고 $A\\ne B$를 만족한다.\n(ii) $a^2=9$일 때, $a=3$ 또는 $a=-3$이다.\n$a=3$이면 $A=\\{9, 4\\}$, $B=\\{9, 4\\}$이므로 $A=B$가 되어 조건 $A\\ne B$에 모순이다.\n$a=-3$이면 $A=\\{9, -2\\}$, $B=\\{-3, 4, 9\\}$이므로 $-2\\notin B$이다.\n(iii) $a^2=2a+3$일 때, $(a-3)(a+1)=0$에서 $a=3$ 또는 $a=-1$이다.\n$a=3$은 (ii)에서 $A=B$로 제외되고, $a=-1$이면 $A=\\{1, 0\\}$, $B=\\{1, 4, 9\\}$이므로 $0\\notin B$이다.\n따라서 구하는 상수 $a$의 값은 $-2$이다.\n따라서 정답은 ①이다.",
    "questionPlan": {
      "reason": "이차식 원소를 포함한 집합 A가 B의 진부분집합이 되도록 경우 분류로 상수 a를 찾는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "a^2=4, 9, 2a+3의 6개 후보 중 a=3은 A=B로 탈락하고 a=-2만 유일하게 성립함을 보이는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차식 원소를 이차식 $a^2$으로 바꾸어 $a=3$일 때 $A=B$로 탈락하는 진부분집합 함정을 설계했다.",
    "primaryMethod": "$a^2\\in B$를 세 경우($4, 9, 2a+3$)로 나누어 $a$의 후보를 구한다.",
    "decisiveStep": "각 후보를 대입해 $A\\subset B$이면서 $A\\ne B$를 동시에 만족하는 $a=-2$만 남긴다.",
    "crossConceptKeys": [
      "CC_CASE_ANALYSIS"
    ],
    "conditionKeys": [
      "COND_PROPER_SUBSET"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-085",
    "problemTypeKey": "PT_SET_INCLUSION",
    "templateKey": "TPL_INCLUSION_PARAMETER"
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
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-COMPOSITE_FUNCTION",
    "conceptClusterKey": "H15-SB-03-COMPOSITE_FUNCTION",
    "category": "함수",
    "tags": [
      "합성함수",
      "주기"
    ],
    "content": "집합 $X=\\{1, 2, 3, 4, 5\\}$에 대하여 $X$에서 $X$로의 함수 $f$가 $f(1)=3, f(2)=5, f(3)=4, f(4)=1, f(5)=2$이고 $f^1=f$, $f^{n+1}=f\\circ f^n$ (단, $n$은 자연수)으로 정의할 때, $f^{2022}(3)+f^{2023}(5)$의 값은? [4.2점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "③",
    "solution": "$f(3)=4, f^2(3)=f(4)=1, f^3(3)=f(1)=3$이므로 $3$에 대한 $f$의 합성은 주기가 $3$이다.\n$2022=3\\times 674$이므로 $f^{2022}(3)=f^3(3)=3$이다.\n또 $f(5)=2, f^2(5)=f(2)=5$이므로 $5$에 대한 $f$의 합성은 주기가 $2$이다.\n$2023=2\\times 1011+1$이므로 $f^{2023}(5)=f(5)=2$이다.\n따라서 $f^{2022}(3)+f^{2023}(5)=3+2=5$이다.\n따라서 정답은 ③이다.",
    "questionPlan": {
      "reason": "5원소 집합에서 서로 다른 두 순환 주기를 갖는 함수의 거듭제곱 합을 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "3->4->1->3(3주기)과 5<->2(2주기)를 파악해 2022 mod 3=0, 2023 mod 2=1로 합 5를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단일 $4$주기 이동 함수를 $3$주기($1\\to 3\\to 4\\to 1$)와 $2$주기($2\\leftrightarrow 5$)가 섞인 $5$원소 순환 함수로 발전시켰다.",
    "primaryMethod": "$f$의 대응으로부터 $3$이 속한 $3$주기와 $5$가 속한 $2$주기를 각각 찾는다.",
    "decisiveStep": "$2022$를 $3$으로, $2023$을 $2$로 나눈 나머지로 $f^{2022}(3)=3$, $f^{2023}(5)=2$를 구한다.",
    "crossConceptKeys": [
      "CC_CYCLIC_MOD"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-102",
    "problemTypeKey": "PT_COMPOSITION_EVALUATION",
    "templateKey": "TPL_COMPOSITION_VALUE_DIRECT"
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
    "category": "집합",
    "tags": [
      "집합의 연산법칙",
      "드모르간의 법칙"
    ],
    "content": "전체집합 $U$의 두 부분집합 $A, B$에 대하여 $\\{(A-B)\\cup(A\\cap B)\\}\\cap\\{(A^C\\cup B)^C\\cup B^C\\}$를 간단히 하면? [3.7점]",
    "choices": [
      "$A-B$",
      "$B-A$",
      "$A\\cap B$",
      "$A\\cup B$",
      "$U$"
    ],
    "answer": "①",
    "solution": "분배법칙과 차집합의 성질에 의하여\n$$(A-B)\\cup(A\\cap B)=(A\\cap B^C)\\cup(A\\cap B)=A\\cap(B^C\\cup B)=A\\cap U=A$$\n이다. 또 드모르간의 법칙과 흡수법칙에 의하여\n$$(A^C\\cup B)^C\\cup B^C=(A\\cap B^C)\\cup B^C=B^C$$\n이다. 따라서 구하는 집합은 $A\\cap B^C=A-B$이다.\n따라서 정답은 ①이다.",
    "questionPlan": {
      "reason": "차집합 성질, 분배법칙, 드모르간의 법칙, 흡수법칙을 적용해 집합식을 간단히 하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "앞 괄호는 A로, 뒤 괄호는 B^C로 정리해 교집합 A∩B^C=A-B를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "결과가 $U$나 $A$로 떨어지던 기존 식 대신 분배법칙과 흡수법칙을 결합해 $A-B$가 도출되도록 새로 구성했다.",
    "primaryMethod": "앞부분 $(A\\cap B^C)\\cup(A\\cap B)$는 분배법칙으로, 뒷부분은 드모르간의 법칙으로 정리한다.",
    "decisiveStep": "$A\\cap B^C=A-B$를 최종 도출한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-090",
    "problemTypeKey": "PT_SET_OPERATION_LAW",
    "templateKey": "TPL_OPERATION_LAW_COMPOSITE"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.4,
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
      "모든과 어떤"
    ],
    "content": "전체집합 $U$에서 두 조건 $p, q$의 진리집합을 각각 $P, Q$라 할 때, 항상 옳은 것만을 〈보기〉에서 고른 것은? (단, $U\\ne\\varnothing$) [4.4점]<br>ㄱ. $P\\subset Q$이면 ‘모든 $x$에 대하여 $p\\to q$이다.’는 참이다.<br>ㄴ. $P\\ne\\varnothing$이면 ‘어떤 $x$에 대하여 $p$이다.’는 참이다.<br>ㄷ. $P\\ne U$이면 ‘모든 $x$에 대하여 $\\sim p$이다.’는 참이다.<br>ㄹ. $P\\cap Q=\\varnothing$이면 ‘어떤 $x$에 대하여 $p$이고 $q$이다.’는 거짓이다.",
    "choices": [
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄹ",
      "ㄱ, ㄴ, ㄷ, ㄹ"
    ],
    "answer": "④",
    "solution": "ㄱ. $P\\subset Q$이면 명제 $p\\to q$가 참이므로 ‘모든 $x$에 대하여 $p\\to q$이다.’는 참이다. (참)\nㄴ. $P\\ne\\varnothing$이면 $p$를 만족하는 원소 $x\\in U$가 적어도 하나 존재하므로 ‘어떤 $x$에 대하여 $p$이다.’는 참이다. (참)\nㄷ. $P\\ne U$이더라도 $P\\ne\\varnothing$일 수 있으므로 $p$를 만족하는 원소가 존재할 수 있다. 따라서 ‘모든 $x$에 대하여 $\\sim p$이다.’가 항상 참인 것은 아니다. (거짓)\nㄹ. $P\\cap Q=\\varnothing$이면 ‘$p$이고 $q$’를 만족하는 원소가 하나도 없으므로 ‘어떤 $x$에 대하여 $p$이고 $q$이다.’는 거짓이다. (참)\n따라서 항상 옳은 것은 ㄱ, ㄴ, ㄹ이므로 정답은 ④이다.",
    "questionPlan": {
      "reason": "두 조건의 진리집합 관계로부터 전칭·존재 명제의 참·거짓을 판별하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "ㄱ, ㄴ, ㄹ은 진리집합 정의에 의해 항상 성립하고 ㄷ은 P≠∅일 때 거짓임을 판정하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단일 진리집합 $P$에 대한 $3$개 보기를 두 진리집합 $P, Q$와 전칭·존재 명제 $4$개 조합으로 확장했다.",
    "primaryMethod": "‘모든’은 진리집합이 $U$, ‘어떤’은 진리집합이 $\\varnothing$이 아님과 동치임을 적용한다.",
    "decisiveStep": "ㄷ에서 $P\\ne U$가 $P=\\varnothing$을 뜻하지 않음을 가려내어 ㄱ, ㄴ, ㄹ을 선택한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONEMPTY_U"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-093",
    "problemTypeKey": "PT_PROPOSITION_JUDGMENT",
    "templateKey": "TPL_PROPOSITION_TRUTH_JUDGMENT"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 5.2,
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
      "배수의 집합",
      "포함·배제의 원리"
    ],
    "content": "전체집합 $U=\\{x\\mid x\\text{는 } 150\\text{ 이하의 자연수}\\}$의 부분집합 $A_k$를 $k$의 배수인 원소 전체의 집합이라 하자. 집합 $(A_2\\cup A_3)-A_5$의 원소의 개수는? [5.2점]",
    "choices": [
      "$65$",
      "$70$",
      "$75$",
      "$78$",
      "$80$"
    ],
    "answer": "⑤",
    "solution": "집합 $(A_2\\cup A_3)-A_5$의 원소의 개수는\n$$n((A_2\\cup A_3)-A_5)=n(A_2\\cup A_3)-n((A_2\\cup A_3)\\cap A_5)$$\n이다. 먼저 $A_2\\cap A_3=A_6$이므로\n$$n(A_2\\cup A_3)=n(A_2)+n(A_3)-n(A_6)=75+50-25=100$$\n이다. 다음으로 $(A_2\\cup A_3)\\cap A_5=(A_2\\cap A_5)\\cup(A_3\\cap A_5)=A_{10}\\cup A_{15}$이고 $A_{10}\\cap A_{15}=A_{30}$이므로\n$$n(A_{10}\\cup A_{15})=n(A_{10})+n(A_{15})-n(A_{30})=15+10-5=20$$\n이다. 따라서 $n((A_2\\cup A_3)-A_5)=100-20=80$이다.\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "reason": "배수 집합의 합집합과 차집합을 분배법칙과 포함·배제 원리로 계산하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "n(A2∪A3)=100과 n(A10∪A15)=20을 각각 구해 차 80을 계산하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "교집합 $A_3\\cap(A_4\\cup A_5)$에서 차집합 $(A_2\\cup A_3)-A_5$로 연산 구조를 바꾸어 두 번의 포함·배제를 결합하게 했다.",
    "primaryMethod": "$n((A_2\\cup A_3)-A_5)=n(A_2\\cup A_3)-n(A_{10}\\cup A_{15})$로 분해한다.",
    "decisiveStep": "$100-20=80$을 정확히 계산한다.",
    "crossConceptKeys": [
      "CC_INCLUSION_EXCLUSION"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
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
    "points": 5.0,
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
      "일대일대응",
      "나머지 분류"
    ],
    "content": "$40$ 이하의 자연수 중 $3$의 배수 전체의 집합을 $S$라 하자. $S$의 부분집합 $X$와 집합 $Y=\\{0, 1, 2, 3\\}$에 대하여 함수 $f: X\\to Y$를 ‘$f(x)$는 $x$를 $4$로 나눈 나머지’로 정의할 때, $f$가 일대일대응이 되도록 하는 집합 $X$의 개수는? [5점]",
    "choices": [
      "$54$",
      "$81$",
      "$108$",
      "$144$",
      "$162$"
    ],
    "answer": "③",
    "solution": "집합 $S=\\{3, 6, 9, 12, 15, 18, 21, 24, 27, 30, 33, 36, 39\\}$의 원소를 $4$로 나눈 나머지에 따라 분류하면 다음과 같다.\n- 나머지가 $0$인 원소: $12, 24, 36$ ($3$개)\n- 나머지가 $1$인 원소: $9, 21, 33$ ($3$개)\n- 나머지가 $2$인 원소: $6, 18, 30$ ($3$개)\n- 나머지가 $3$인 원소: $3, 15, 27, 39$ ($4$개)\n함수 $f: X\\to Y$가 일대일대응이 되려면 각 나머지 $0, 1, 2, 3$에 대응하는 원소를 $S$에서 정확히 $1$개씩 선택해 $X$를 구성해야 한다.\n따라서 구하는 집합 $X$의 개수는 $3\\times 3\\times 3\\times 4=108$이다.\n따라서 정답은 ③이다.",
    "questionPlan": {
      "reason": "나머지 함수가 일대일대응이 되도록 공역 각 원소의 역상 집합에서 1개씩 고르는 경우의 수를 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "S의 13개 원소를 mod 4 나머지로 3,3,3,4개 분류하고 3*3*3*4=108을 계산하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$7$의 배수(mod $5$)를 $3$의 배수(mod $4$)로, 공역을 $4$원소로 바꾸어 나머지 분류 곱의 법칙을 새롭게 구성했다.",
    "primaryMethod": "$S$의 원소를 $4$로 나눈 나머지 $0, 1, 2, 3$별로 분류한다.",
    "decisiveStep": "각 나머지 군에서 원소를 $1$개씩 택하는 경우의 수 $3\\times 3\\times 3\\times 4=108$을 구한다.",
    "crossConceptKeys": [
      "CC_MODULAR_CLASS",
      "CC_COUNTING_PROD"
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
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 5.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-COMPOSITE_TRANSFORMATION",
    "conceptClusterKey": "H15-SA-12-COMPOSITE_TRANSFORMATION",
    "category": "도형의 이동",
    "tags": [
      "도형의 이동",
      "대칭이동",
      "평행이동"
    ],
    "content": "방정식 $f(x, y)=0$이 나타내는 도형이 그림과 같이 세 점 $(0, 0), (2, 0), (0, 1)$을 꼭짓점으로 하는 삼각형일 때, 방정식 $f(y-1, -x)=0$이 나타내는 도형은? [5.2점]<div style=\"margin:10px 0;display:flex;flex-direction:column;align-items:center;gap:8px;\"><div style=\"text-align:center;border:1px solid #cbd5e1;border-radius:6px;padding:8px;background:#fff;\"><div style=\"font-size:12px;font-weight:bold;margin-bottom:2px;\">f(x, y)=0</div><svg viewBox=\"0 0 130 100\" width=\"130\" height=\"100\"><line x1=\"15\" y1=\"72\" x2=\"115\" y2=\"72\" stroke=\"#374151\" stroke-width=\"1.2\"/><line x1=\"45\" y1=\"12\" x2=\"45\" y2=\"90\" stroke=\"#374151\" stroke-width=\"1.2\"/><polygon points=\"45,72 85,72 45,52\" fill=\"rgba(29,78,216,0.18)\" stroke=\"#1d4ed8\" stroke-width=\"1.8\"/><text x=\"82\" y=\"84\" font-size=\"9\">2</text><text x=\"35\" y=\"55\" font-size=\"9\">1</text><text x=\"35\" y=\"83\" font-size=\"9\">O</text><text x=\"115\" y=\"76\" font-size=\"9\">x</text><text x=\"49\" y=\"18\" font-size=\"9\">y</text></svg></div><div style=\"display:grid;grid-template-columns:repeat(3,minmax(100px,1fr));gap:6px;max-width:360px;\"><div style=\"text-align:center;border:1px solid #e5e7eb;border-radius:6px;padding:6px;background:#fff;\"><div style=\"font-size:12px;font-weight:bold;margin-bottom:2px;\">①</div><svg viewBox=\"0 0 110 100\" width=\"110\" height=\"100\"><line x1=\"10\" y1=\"70\" x2=\"100\" y2=\"70\" stroke=\"#64748b\" stroke-width=\"1\"/><line x1=\"45\" y1=\"10\" x2=\"45\" y2=\"92\" stroke=\"#64748b\" stroke-width=\"1\"/><polygon points=\"45,54 45,22 61,54\" fill=\"rgba(29,78,216,0.18)\" stroke=\"#1d4ed8\" stroke-width=\"1.8\"/><text x=\"98\" y=\"80\" font-size=\"8\" fill=\"#475569\">x</text><text x=\"49\" y=\"16\" font-size=\"8\" fill=\"#475569\">y</text><text x=\"36\" y=\"80\" font-size=\"8\" fill=\"#475569\">O</text></svg></div><div style=\"text-align:center;border:1px solid #e5e7eb;border-radius:6px;padding:6px;background:#fff;\"><div style=\"font-size:12px;font-weight:bold;margin-bottom:2px;\">②</div><svg viewBox=\"0 0 110 100\" width=\"110\" height=\"100\"><line x1=\"10\" y1=\"70\" x2=\"100\" y2=\"70\" stroke=\"#64748b\" stroke-width=\"1\"/><line x1=\"45\" y1=\"10\" x2=\"45\" y2=\"92\" stroke=\"#64748b\" stroke-width=\"1\"/><polygon points=\"45,86 45,118 29,86\" fill=\"rgba(29,78,216,0.18)\" stroke=\"#1d4ed8\" stroke-width=\"1.8\"/><text x=\"98\" y=\"80\" font-size=\"8\" fill=\"#475569\">x</text><text x=\"49\" y=\"16\" font-size=\"8\" fill=\"#475569\">y</text><text x=\"36\" y=\"80\" font-size=\"8\" fill=\"#475569\">O</text></svg></div><div style=\"text-align:center;border:1px solid #e5e7eb;border-radius:6px;padding:6px;background:#fff;\"><div style=\"font-size:12px;font-weight:bold;margin-bottom:2px;\">③</div><svg viewBox=\"0 0 110 100\" width=\"110\" height=\"100\"><line x1=\"10\" y1=\"70\" x2=\"100\" y2=\"70\" stroke=\"#64748b\" stroke-width=\"1\"/><line x1=\"45\" y1=\"10\" x2=\"45\" y2=\"92\" stroke=\"#64748b\" stroke-width=\"1\"/><polygon points=\"45,54 45,22 29,54\" fill=\"rgba(29,78,216,0.18)\" stroke=\"#1d4ed8\" stroke-width=\"1.8\"/><text x=\"98\" y=\"80\" font-size=\"8\" fill=\"#475569\">x</text><text x=\"49\" y=\"16\" font-size=\"8\" fill=\"#475569\">y</text><text x=\"36\" y=\"80\" font-size=\"8\" fill=\"#475569\">O</text></svg></div><div style=\"text-align:center;border:1px solid #e5e7eb;border-radius:6px;padding:6px;background:#fff;\"><div style=\"font-size:12px;font-weight:bold;margin-bottom:2px;\">④</div><svg viewBox=\"0 0 110 100\" width=\"110\" height=\"100\"><line x1=\"10\" y1=\"70\" x2=\"100\" y2=\"70\" stroke=\"#64748b\" stroke-width=\"1\"/><line x1=\"45\" y1=\"10\" x2=\"45\" y2=\"92\" stroke=\"#64748b\" stroke-width=\"1\"/><polygon points=\"61,70 93,70 61,54\" fill=\"rgba(29,78,216,0.18)\" stroke=\"#1d4ed8\" stroke-width=\"1.8\"/><text x=\"98\" y=\"80\" font-size=\"8\" fill=\"#475569\">x</text><text x=\"49\" y=\"16\" font-size=\"8\" fill=\"#475569\">y</text><text x=\"36\" y=\"80\" font-size=\"8\" fill=\"#475569\">O</text></svg></div><div style=\"text-align:center;border:1px solid #e5e7eb;border-radius:6px;padding:6px;background:#fff;\"><div style=\"font-size:12px;font-weight:bold;margin-bottom:2px;\">⑤</div><svg viewBox=\"0 0 110 100\" width=\"110\" height=\"100\"><line x1=\"10\" y1=\"70\" x2=\"100\" y2=\"70\" stroke=\"#64748b\" stroke-width=\"1\"/><line x1=\"45\" y1=\"10\" x2=\"45\" y2=\"92\" stroke=\"#64748b\" stroke-width=\"1\"/><polygon points=\"29,70 -3,70 29,54\" fill=\"rgba(29,78,216,0.18)\" stroke=\"#1d4ed8\" stroke-width=\"1.8\"/><text x=\"98\" y=\"80\" font-size=\"8\" fill=\"#475569\">x</text><text x=\"49\" y=\"16\" font-size=\"8\" fill=\"#475569\">y</text><text x=\"36\" y=\"80\" font-size=\"8\" fill=\"#475569\">O</text></svg></div></div></div>",
    "choices": [
      "①",
      "②",
      "③",
      "④",
      "⑤"
    ],
    "answer": "③",
    "solution": "$f(x, y)=0$에서 $f(y-1, -x)=0$으로의 이동을 단계별로 추적하면 다음과 같다.\n1) 직선 $y=x$에 대하여 대칭이동: $f(y, x)=0$ (꼭짓점은 $(0, 0), (0, 2), (1, 0)$)\n2) $y$축에 대하여 대칭이동($x\\to -x$): $f(y, -x)=0$ (꼭짓점은 $(0, 0), (0, 2), (-1, 0)$)\n3) $y$축의 방향으로 $1$만큼 평행이동($y\\to y-1$): $f(y-1, -x)=0$ (꼭짓점은 $(0, 1), (0, 3), (-1, 1)$)\n따라서 세 점 $(0, 1), (0, 3), (-1, 1)$을 꼭짓점으로 하는 삼각형은 ③이다.",
    "questionPlan": {
      "summary": "원본 삼각형 (0,0)-(2,0)-(0,1)과 5개 보기 삼각형 ①~⑤의 좌표평면 SVG 격자",
      "elements": [
        "axes",
        "polygons",
        "labels"
      ],
      "mode": "RENDERED_SVG"
    },
    "solutionPlan": {
      "reason": "y=x 대칭 -> y축 대칭 -> y축 방향 +1 평행이동 순서로 세 꼭짓점 (0,1),(0,3),(-1,1)을 추적하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반원 도형을 비대칭 직각삼각형 $(0,0)-(2,0)-(0,1)$으로 바꾸고 $y=x$ 대칭·$y$축 대칭·평행이동의 $3$단계 합성과 $5$개 보기 SVG를 모두 구현했다.",
    "primaryMethod": "$f(x, y)=0 \\to f(y, x)=0 \\to f(y, -x)=0 \\to f(y-1, -x)=0$ 순서로 변환을 분해한다.",
    "decisiveStep": "세 꼭짓점이 $(0, 1), (0, 3), (-1, 1)$로 옮겨짐을 확인해 ③을 고른다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-078",
    "problemTypeKey": "PT_MOVE_COMPOSITE",
    "templateKey": null
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 5.1,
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
      "구간별 정의 함수"
    ],
    "content": "두 함수 $f(x)=2x+a$, $g(x)=\\begin{cases} x+3 & (x\\le a) \\\\ x^2-1 & (x>a) \\end{cases}$에 대하여 $(g\\circ f)(1)+(f\\circ g)(2)=15$를 만족시키는 모든 실수 $a$의 값의 합은? [5.1점]",
    "choices": [
      "$-8$",
      "$-7$",
      "$-6$",
      "$-5$",
      "$-4$"
    ],
    "answer": "④",
    "solution": "$f(1)=a+2$이고 모든 실수 $a$에 대하여 $a+2>a$이므로\n$(g\\circ f)(1)=g(a+2)=(a+2)^2-1=a^2+4a+3$이다.\n이제 $a$의 값에 따라 $g(2)$의 값을 나누어 구하자.\n(i) $a\\ge 2$일 때: $2\\le a$이므로 $g(2)=2+3=5$이고 $f(g(2))=f(5)=10+a$이다.\n$(a^2+4a+3)+(10+a)=15 \\implies a^2+5a-2=0$이다.\n이 이차방정식의 두 근은 $a=\\dfrac{-5\\pm\\sqrt{33}}{2}$인데 모두 $2$보다 작으므로 조건 $a\\ge 2$를 만족하지 않는다.\n(ii) $a<2$일 때: $2>a$이므로 $g(2)=2^2-1=3$이고 $f(g(2))=f(3)=6+a$이다.\n$(a^2+4a+3)+(6+a)=15 \\implies a^2+5a-6=0 \\implies (a+6)(a-1)=0$\n이므로 $a=-6$ 또는 $a=1$이고 모두 $a<2$를 만족한다.\n따라서 모든 실수 $a$의 값의 합은 $-6+1=-5$이다.\n따라서 정답은 ④이다.",
    "questionPlan": {
      "reason": "구간 경계 미지수 a와 f(1)=a+2>a 항등 부등식을 결합해 합성함수 방정식을 푸는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "f(1)=a+2>a를 확정하고 a>=2(해 없음), a<2(a=-6, 1)을 분류해 합 -5를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$f(x)=2x+a$와 새 구간 함수 $g(x)$를 조합해 $a\\ge 2$ 구간 근이 범위 조건으로 탈락하고 $a<2$에서 두 정수근이 나오게 설계했다.",
    "primaryMethod": "$a+2>a$가 항상 성립하므로 $g(f(1))=(a+2)^2-1$로 고정하고 $g(2)$만 $a\\ge 2$와 $a<2$로 나눈다.",
    "decisiveStep": "$a\\ge 2$의 근 $\\dfrac{-5+\\sqrt{33}}{2}<2$를 탈락시키고 $a=-6, 1$만 취해 합을 구한다.",
    "crossConceptKeys": [
      "CC_PIECEWISE_FUNC",
      "CC_QUAD_EQ"
    ],
    "conditionKeys": [
      "COND_DOMAIN_BRANCH"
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
    "sourceQuestionNo": "서술형 1",
    "displayNo": "서술형 1",
    "sourceOrdinal": 19,
    "points": 4,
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
      "합집합의 원소의 개수",
      "최대와 최소"
    ],
    "content": "[서술형 1] 어느 학급 학생 $48$명을 대상으로 두 체험 활동 $A, B$의 신청 여부를 조사하였더니 $A$를 신청한 학생은 $29$명, $B$를 신청한 학생은 $24$명이었다. $A, B$ 중 적어도 하나를 신청한 학생 수를 $x$라 할 때, $x$의 최댓값과 최솟값을 구하는 과정을 서술하시오. [4점]",
    "choices": [],
    "answer": "최댓값 $48$, 최솟값 $29$",
    "solution": "전체 학급 학생의 집합을 $U$, 체험 활동 $A, B$를 신청한 학생의 집합을 각각 $A, B$라 하면\n$n(U)=48$, $n(A)=29$, $n(B)=24$이고 $x=n(A\\cup B)$이다.\n두 집합 $A, B$는 모두 $A\\cup B$의 부분집합이고 $A\\cup B\\subset U$이므로\n$$n(A)\\le n(A\\cup B)\\le n(U) \\quad\\text{이고}\\quad n(B)\\le n(A\\cup B)\\le n(U)$$\n이다. 따라서 $\\max(29, 24)=29\\le x\\le 48$이다.\n(실제로 $B\\subset A$일 때 $x=29$이고, $n(A\\cap B)=29+24-48=5$일 때 $x=48$이 된다.)\n그러므로 $x$의 최댓값은 $48$, 최솟값은 $29$이다.",
    "questionPlan": {
      "reason": "교집합 대신 합집합 원소 개수 n(A∪B)의 최댓값과 최솟값을 부등식으로 구하는 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "max(n(A),n(B))<=n(A∪B)<=n(U)로부터 최솟값 29, 최댓값 48을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "구하는 대상을 교집합 $n(A\\cap B)$에서 합집합 $n(A\\cup B)$의 최댓값·최솟값으로 전환했다.",
    "primaryMethod": "$A\\subset A\\cup B\\subset U$와 $B\\subset A\\cup B\\subset U$에서 $n(A\\cup B)$의 범위를 세운다.",
    "decisiveStep": "최솟값 $29$($B\\subset A$)와 최댓값 $48$($A\\cup B=U$)을 각각 확인한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-087",
    "problemTypeKey": "PT_SET_CARDINALITY",
    "templateKey": "TPL_OPERATION_CARDINALITY_COMPOSITE"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "서술형 2",
    "displayNo": "서술형 2",
    "sourceOrdinal": 20,
    "points": 6,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-01",
    "subUnitKey": "H15-SB-01-SET_OPERATION",
    "conceptClusterKey": "H15-SB-01-SET_OPERATION",
    "category": "집합",
    "tags": [
      "집합의 연산",
      "교집합과 합집합"
    ],
    "content": "[서술형 2] 자연수 전체의 집합의 두 부분집합 $A=\\{a_1, a_2, a_3, a_4, a_5\\}$, $B=\\{a_1^2, a_2^2, a_3^2, a_4^2, a_5^2\\}$가 다음 조건을 만족시킬 때, 집합 $A$를 구하는 과정을 서술하시오. [6점]<br>(가) $a_1<a_2<a_3<a_4<a_5$<br>(나) $A\\cap B=\\{a_1, a_3\\}$이고 $a_1+a_3=5$<br>(다) 집합 $A\\cup B$의 모든 원소의 합은 $109$이다.",
    "choices": [],
    "answer": "$A=\\{1, 2, 4, 5, 7\\}$",
    "solution": "조건 (가)에 의해 $a_1$은 집합 $A$의 가장 작은 자연수 원소이고, $a_1\\in B$이므로 $a_1=a_1^2$에서 $a_1=1$이다.\n조건 (나)에서 $a_1+a_3=5$이므로 $a_3=4$이다.\n$4\\in B$이고 $a_1^2=1$이므로 $4=a_2^2$에서 $a_2=2$이다.\n따라서 $A=\\{1, 2, 4, a_4, a_5\\}$ ($4<a_4<a_5$), $B=\\{1, 4, 16, a_4^2, a_5^2\\}$이고 $A\\cap B=\\{1, 4\\}$이므로 $a_4, a_5\\ne 16$이다.\n조건 (다)에서 $A\\cup B$의 모든 원소의 합은\n$$(1+2+4+a_4+a_5)+(1+4+16+a_4^2+a_5^2)-(1+4)=23+a_4(a_4+1)+a_5(a_5+1)=109$$\n이므로 $a_4(a_4+1)+a_5(a_5+1)=86$이다.\n$4<a_4<a_5$인 자연수에 대하여 $n(n+1)$의 값을 나열하면 $5\\times 6=30$, $6\\times 7=42$, $7\\times 8=56$, $8\\times 9=72$, $9\\times 10=90$이므로 합이 $86$이 되는 순서쌍은 $(a_4, a_5)=(5, 7)$뿐이다.\n따라서 $A=\\{1, 2, 4, 5, 7\\}$이다.",
    "questionPlan": {
      "reason": "제곱 원소 집합 B와의 교집합이 {a1, a3}인 조건에서 원소를 역추적하는 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "a1=1, a3=4, a2=2를 확정하고 합집합 합 109에서 a4(a4+1)+a5(a5+1)=86을 풀어 (5,7)을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "교집합 원소를 $a_1, a_4$에서 $a_1, a_3$로 바꾸어 $a_2=2$가 제곱근으로 즉시 고정되고 $a_4, a_5$를 부정방정식으로 찾게 했다.",
    "primaryMethod": "$a_1=1$과 $a_3=4$로부터 $a_2^2=4$, 즉 $a_2=2$를 먼저 결정한다.",
    "decisiveStep": "$a_4(a_4+1)+a_5(a_5+1)=86$을 만족하는 유일한 자연수 쌍 $(5, 7)$을 구한다.",
    "crossConceptKeys": [
      "CC_DIOPHANTINE"
    ],
    "conditionKeys": [
      "COND_ORDERED_ELEMENTS"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-091",
    "problemTypeKey": "PT_SET_OPERATION_LAW",
    "templateKey": "TPL_OPERATION_LAW_JUDGMENT"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "서술형 3",
    "displayNo": "서술형 3",
    "sourceOrdinal": 21,
    "points": 4,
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
      "부등식의 증명",
      "제곱의 차"
    ],
    "content": "[서술형 3] $a>0$일 때, 부등식 $\\sqrt{a+2}+\\sqrt{a+5}>\\sqrt{a+1}+\\sqrt{a+6}$이 성립함을 증명하시오. [4점]",
    "choices": [],
    "answer": "증명 (양변 제곱의 차가 $2(\\sqrt{a^2+7a+10}-\\sqrt{a^2+7a+6})>0$)",
    "solution": "$a>0$이므로 부등식의 양변은 모두 양수이다.\n따라서 두 양수의 제곱의 차를 계산하면\n$$(\\sqrt{a+2}+\\sqrt{a+5})^2-(\\sqrt{a+1}+\\sqrt{a+6})^2$$\n$$=(2a+7+2\\sqrt{(a+2)(a+5)})-(2a+7+2\\sqrt{(a+1)(a+6)})$$\n$$=2(\\sqrt{a^2+7a+10}-\\sqrt{a^2+7a+6})$$\n이다. 이때 $a^2+7a+10>a^2+7a+6>0$이므로 $\\sqrt{a^2+7a+10}>\\sqrt{a^2+7a+6}$이고,\n따라서 $(\\sqrt{a+2}+\\sqrt{a+5})^2>(\\sqrt{a+1}+\\sqrt{a+6})^2$이다.\n양변이 모두 양수이므로 $\\sqrt{a+2}+\\sqrt{a+5}>\\sqrt{a+1}+\\sqrt{a+6}$이 성립한다.",
    "questionPlan": {
      "reason": "두 무리식 합의 대소를 양변 모두 양수임을 보인 뒤 제곱의 차로 증명하는 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "양수 확인 후 양변 제곱의 차 2(√(a^2+7a+10)-√(a^2+7a+6))>0임을 보이는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단일 무리수 부등식 대신 양변이 모두 무리수 합인 부등식에서 $2a+7$이 소거되고 근호 안 상수항 차이($10>6$)를 비교하게 했다.",
    "primaryMethod": "양변이 모두 양수임을 밝히고 양변의 제곱의 차를 전개한다.",
    "decisiveStep": "일차항 $2a+7$이 소거된 뒤 $a^2+7a+10>a^2+7a+6$에서 성립을 결론짓는다.",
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
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "서술형 4",
    "displayNo": "서술형 4",
    "sourceOrdinal": 22,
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
      "대우를 이용한 증명",
      "귀류법"
    ],
    "content": "[서술형 4] (1) 정수 $n$에 대하여 ‘$n^2$이 $2$의 배수이면 $n$은 $2$의 배수이다.’가 참임을 대우를 이용하여 증명하고, (2) 이를 이용하여 $\\sqrt{2}+1$이 유리수가 아님을 귀류법으로 증명하시오. [6점]",
    "choices": [],
    "answer": "증명 (대우 및 귀류법)",
    "solution": "(1) 주어진 명제의 대우는 ‘정수 $n$에 대하여 $n$이 $2$의 배수가 아니면 $n^2$도 $2$의 배수가 아니다.’이다.\n$n$이 $2$의 배수가 아니므로 $n=2k-1$ ($k$는 정수)로 놓을 수 있다.\n그러면 $n^2=(2k-1)^2=4k^2-4k+1=2(2k^2-2k)+1$이므로 $n^2$은 $2$의 배수가 아니다.\n따라서 대우가 참이므로 주어진 명제도 참이다.\n(2) $\\sqrt{2}+1$이 유리수라고 가정하면 $\\sqrt{2}+1=r$ ($r$은 유리수)이므로 $\\sqrt{2}=r-1$도 유리수이다.\n따라서 $\\sqrt{2}=\\dfrac{q}{p}$ ($p, q$는 서로소인 자연수)로 나타낼 수 있다.\n양변을 제곱하여 정리하면 $q^2=2p^2$이므로 $q^2$은 $2$의 배수이고, (1)에 의해 $q$도 $2$의 배수이다.\n$q=2m$ ($m$은 자연수)로 놓고 대입하면 $4m^2=2p^2$, 즉 $p^2=2m^2$이므로 $p^2$은 $2$의 배수이고 (1)에 의해 $p$도 $2$의 배수이다.\n이는 $p, q$가 서로소라는 가정에 모순이므로 $\\sqrt{2}+1$은 유리수가 아니다.",
    "questionPlan": {
      "reason": "대우 증명과 귀류법을 연계해 √2+1의 무리수성을 증명하는 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "(1) n=2k-1의 제곱으로 대우를 증명하고 (2) √2+1=r 가정에서 √2=q/p의 서로소 모순을 이끌어내는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "(2)에서 단순 $\\sqrt{p}$ 무리수 증명 대신 유리수 닫힘 성질을 결합한 $\\sqrt{2}+1$의 무리수성 증명으로 확장했다.",
    "primaryMethod": "(1) 대우에서 $n=2k-1$을 대입해 홀수임을 보이고 (2) $\\sqrt{2}+1=r$로 가정해 $\\sqrt{2}=\\dfrac{q}{p}$로 환원한다.",
    "decisiveStep": "$p, q$가 모두 $2$의 배수가 되어 서로소 가정에 모순됨을 도출한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_COPRIME_INTEGERS"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-098",
    "problemTypeKey": "PT_CONTRADICTION_PROOF",
    "templateKey": null
  }
];
