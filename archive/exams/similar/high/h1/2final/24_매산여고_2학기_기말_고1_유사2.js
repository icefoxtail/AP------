window.examTitle = "24_매산여고_2학기_기말_고1_유사2";
window.examDisplayTitle = "2024 매산여고 2학기 기말고사 고1 수학 유사2";
window.examMeta = {
  "stem": "24_매산여고_2학기_기말_고1_유사2",
  "sourceArchiveFile": "original/high/h1/2final/24_매산여고_2학기_기말_고1_기출.js",
  "examFolder": "2final",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 23,
  "totalScore": 100.0,
  "ans_seq": [
    4,
    2,
    5,
    1,
    3,
    5,
    1,
    4,
    2,
    3,
    1,
    4,
    2,
    5,
    1,
    3,
    5,
    2,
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
    "category": "일대일대응이 될 조건",
    "tags": [
      "수학(하)",
      "함수",
      "일대일대응"
    ],
    "content": "실수 전체의 집합에서 정의된 함수 $f(x)=\\begin{cases} (a-1)x+3-a & (x \\ge 1) \\\\ (5-a)x+a-3 & (x < 1) \\end{cases}$이 일대일대응일 때, 정수 $a$의 개수는? [3.6점]",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "④",
    "solution": "$x=1$에서 두 식의 값은 각각 $(a-1)+3-a=2$, $(5-a)+a-3=2$로 일치한다.\n함수 $f(x)$가 실수 전체의 집합에서 일대일대응이 되려면 $x \\ge 1$인 구간과 $x < 1$인 구간의 직선의 기울기가 $0$이 아니고 부호가 서로 같아야 한다.\n즉, $(a-1)(5-a) > 0$이므로 $(a-1)(a-5) < 0$에서 $1 < a < 5$이다.\n따라서 정수 $a$는 $2, 3, 4$의 $3$개이다.",
    "questionPlan": {
      "reason": "구간별 일차함수가 일대일대응이 될 조건을 부등식으로 풀어 정수 개수를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "경계 $x=1$에서 함숫값 일치를 확인하고 두 기울기의 곱이 양수인 부등식을 푼다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "경계를 $x=1$로 옮기고 양쪽 기울기에 모두 미지수 $a$를 배치해 범위 내 정수 개수를 묻도록 발전시켰다.",
    "primaryMethod": "$x=1$에서 두 식의 값이 $2$로 같음을 확인한 뒤 두 기울기의 곱 $(a-1)(5-a) > 0$을 푼다.",
    "decisiveStep": "일대일대응 조건을 두 직선의 기울기 부호가 같을 조건 $(a-1)(5-a) > 0$으로 바꾸는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_BIJECTION_SLOPE"
    ],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-106",
    "problemTypeKey": "PT_ONE_TO_ONE_BIJECTION",
    "templateKey": "TPL_BIJECTION_JUDGMENT_CONDITION"
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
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
    "category": "합성함수의 교환법칙",
    "tags": [
      "수학(하)",
      "합성함수"
    ],
    "content": "두 일차함수 $f(x)=ax+4$, $g(x)=3x-2$에 대하여 $f \\circ g = g \\circ f$가 성립할 때, $f(2)$의 값은? (단, $a$는 상수) [3.9점]",
    "choices": [
      "$-4$",
      "$-2$",
      "$0$",
      "$2$",
      "$4$"
    ],
    "answer": "②",
    "solution": "$(f \\circ g)(x) = f(3x-2) = a(3x-2)+4 = 3ax - 2a + 4$이고,\n$(g \\circ f)(x) = g(ax+4) = 3(ax+4)-2 = 3ax + 10$이다.\n$f \\circ g = g \\circ f$가 성립하므로 상수항이 같아야 한다.\n$-2a+4 = 10 \\implies -2a = 6 \\implies a = -3$\n따라서 $f(x)=-3x+4$이므로 $f(2)=-3(2)+4=-2$이다.",
    "questionPlan": {
      "reason": "합성함수의 교환법칙 성립 조건으로 미지 기울기 $a$를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$f(g(x))$와 $g(f(x))$의 상수항을 비교해 $a=-3$을 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수항 $k$를 묻던 기존 문항과 달리 $f(x)$의 기울기 $a$를 미지수로 두어 계수비교하도록 변형하였다.",
    "primaryMethod": "$f(g(x))$와 $g(f(x))$를 각각 전개해 상수항 $-2a+4=10$을 비교한다.",
    "decisiveStep": "일차항의 계수 $3a$는 이미 같으므로 상수항 $-2a+4$와 $10$을 등치시키는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_COMP_COMMUTE"
    ],
    "integrationPattern": "DIRECT",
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
    "points": 3.7,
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
    "category": "유리함수의 평행이동",
    "tags": [
      "수학(하)",
      "유리함수",
      "평행이동"
    ],
    "content": "유리함수 $y=\\dfrac{a}{x}$의 그래프를 $x$축의 방향으로 $-3$만큼, $y$축의 방향으로 $4$만큼 평행이동하였더니 유리함수 $y=\\dfrac{bx+17}{x+c}$의 그래프와 일치하였다. 이때 세 상수 $a, b, c$에 대하여 $a+b+c$의 값은? [3.7점]",
    "choices": [
      "$8$",
      "$9$",
      "$10$",
      "$11$",
      "$12$"
    ],
    "answer": "⑤",
    "solution": "$y=\\dfrac{a}{x}$의 그래프를 $x$축의 방향으로 $-3$만큼, $y$축의 방향으로 $4$만큼 평행이동한 함수의 식은\n$y = \\dfrac{a}{x+3} + 4 = \\dfrac{4(x+3)+a}{x+3} = \\dfrac{4x+12+a}{x+3}$이다.\n이 식이 $y=\\dfrac{bx+17}{x+c}$와 일치하므로\n$b=4$, $c=3$, $12+a=17 \\implies a=5$이다.\n따라서 $a+b+c=5+4+3=12$이다.",
    "questionPlan": {
      "reason": "평행이동 조건을 역으로 주어 일반형 유리함수의 세 계수 합을 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "평행이동 식을 통분해 $\\frac{bx+17}{x+c}$와 계수 비교한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일반형을 표준형으로 고쳐 이동량을 구하던 기존 문항의 방향을 역전시켜 평행이동 결과식으로부터 계수를 찾도록 설계하였다.",
    "primaryMethod": "$y=\\dfrac{a}{x+3}+4$를 통분하여 $\\dfrac{bx+17}{x+c}$와 계수를 비교한다.",
    "decisiveStep": "통분한 분자 $4x+12+a$와 $bx+17$을 비교해 $a=5, b=4$를 동시에 구하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_GRAPH_TRANSLATION"
    ],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-109",
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION"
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
    "standardUnitKey": "H15-SB-05",
    "subUnitKey": "H15-SB-05-IRRATIONAL_BASIC",
    "conceptClusterKey": "H15-SB-05-IRRATIONAL_BASIC",
    "category": "무리함수의 그래프와 식",
    "tags": [
      "수학(하)",
      "무리함수",
      "그래프"
    ],
    "content": "무리함수 $y=-\\sqrt{2ax+b}+c$의 그래프가 다음 그림과 같을 때, 상수 $a, b, c$에 대하여 $a+b+c$의 값은? [3.8점]<br><svg viewBox=\"0 0 220 190\" width=\"210\" height=\"180\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:8px auto;font-family:sans-serif;\"><line x1=\"15\" y1=\"90\" x2=\"205\" y2=\"90\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"85\" y1=\"15\" x2=\"85\" y2=\"175\" stroke=\"#64748b\" stroke-width=\"1.2\"/><text x=\"198\" y=\"84\" font-size=\"11\" fill=\"#475569\">x</text><text x=\"90\" y=\"24\" font-size=\"11\" fill=\"#475569\">y</text><text x=\"73\" y=\"102\" font-size=\"10\" fill=\"#475569\">O</text><line x1=\"160\" y1=\"65\" x2=\"160\" y2=\"90\" stroke=\"#94a3b8\" stroke-width=\"1.1\" stroke-dasharray=\"3,3\"/><line x1=\"85\" y1=\"65\" x2=\"160\" y2=\"65\" stroke=\"#94a3b8\" stroke-width=\"1.1\" stroke-dasharray=\"3,3\"/><line x1=\"110\" y1=\"90\" x2=\"110\" y2=\"115\" stroke=\"#94a3b8\" stroke-width=\"1.1\" stroke-dasharray=\"3,3\"/><line x1=\"85\" y1=\"115\" x2=\"110\" y2=\"115\" stroke=\"#94a3b8\" stroke-width=\"1.1\" stroke-dasharray=\"3,3\"/><text x=\"157\" y=\"102\" font-size=\"10\" fill=\"#0f172a\">3</text><text x=\"73\" y=\"69\" font-size=\"10\" fill=\"#0f172a\">1</text><text x=\"107\" y=\"85\" font-size=\"10\" fill=\"#0f172a\">1</text><text x=\"69\" y=\"119\" font-size=\"10\" fill=\"#0f172a\">-1</text><circle cx=\"160\" cy=\"65\" r=\"3\" fill=\"#2563eb\"/><circle cx=\"110\" cy=\"115\" r=\"2.5\" fill=\"#2563eb\"/><path d=\"M 160 65 Q 130 98 20 155\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\"/></svg>",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "①",
    "solution": "주어진 그래프의 시작점이 $(3, 1)$이고 왼쪽 아래로 뻗어 나가므로\n$y=-\\sqrt{2a(x-3)}+1$ ($a < 0$)의 꼴이다.\n따라서 $b=-6a$, $c=1$이다.\n또한 그래프가 점 $(1, -1)$을 지나므로 대입하면\n$-1 = -\\sqrt{2a(1-3)}+1 \\implies \\sqrt{-4a} = 2 \\implies -4a = 4 \\implies a = -1$\n따라서 $b=-6(-1)=6$, $c=1$이므로\n$a+b+c = (-1)+6+1 = 6$이다.",
    "questionPlan": {
      "reason": "시작점 $(3,1)$과 지나는 점 $(1,-1)$이 표시된 무리함수 그래프에서 계수 합을 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "시작점과 방향에서 $y=-\\sqrt{2a(x-3)}+1$을 세우고 $(1,-1)$을 대입한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "시작점이 제1사분면에 있고 왼쪽 아래로 향하는 그래프를 직접 해석해 $2a$ 계수를 맞추도록 구성하였다.",
    "primaryMethod": "시작점 $(3,1)$으로 $y=-\\sqrt{2a(x-3)}+1$을 세우고 점 $(1,-1)$을 대입해 $a$를 구한다.",
    "decisiveStep": "근호 안을 $2a(x-3)$으로 묶어 $b=-6a$ 관계를 파악하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_GRAPH_READ"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-119",
    "problemTypeKey": null,
    "templateKey": null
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
    "standardUnitKey": "H15-SB-04",
    "subUnitKey": "H15-SB-04-RATIONAL_GRAPH",
    "conceptClusterKey": "H15-SB-04-RATIONAL_GRAPH",
    "category": "유리함수의 성질 판별",
    "tags": [
      "수학(하)",
      "유리함수",
      "대칭성",
      "점근선"
    ],
    "content": "유리함수 $y=\\dfrac{3x-7}{x-2}$의 그래프에 대한 설명으로 옳지 않은 것은? [3.9점]",
    "choices": [
      "점 $(1, 4)$를 지난다.",
      "점근선은 두 직선 $x=2$, $y=3$이다.",
      "직선 $y=-x+3$에 대하여 대칭이다.",
      "평행이동하면 유리함수 $y=-\\dfrac{1}{x}$의 그래프와 겹쳐진다.",
      "그래프는 제$3$사분면을 지나지 않는다."
    ],
    "answer": "③",
    "solution": "$y=\\dfrac{3x-7}{x-2}=\\dfrac{3(x-2)-1}{x-2}=-\\dfrac{1}{x-2}+3$이다.\n① $x=1$을 대입하면 $y=-\\dfrac{1}{-1}+3=4$이므로 점 $(1, 4)$를 지난다. (참)\n② 두 점근선의 방정식은 $x=2$, $y=3$이다. (참)\n③ 두 점근선의 교점 $(2, 3)$을 지나고 기울기가 $\\pm 1$인 직선은 $y=x+1$과 $y=-x+5$이므로 $y=-x+3$에 대하여 대칭이 아니다. (거짓)\n④ 표준형의 분자가 $-1$이므로 $y=-\\dfrac{1}{x}$을 평행이동하면 겹쳐진다. (참)\n⑤ $x < 2$이면 $-\\dfrac{1}{x-2} > 0$이므로 $y > 3$이고, $x > 2$이면 $x > 0$이므로 그래프는 제$3$사분면을 지나지 않는다. (참)\n따라서 옳지 않은 것은 ③이다.",
    "questionPlan": {
      "reason": "유리함수의 정점, 점근선, 대칭축, 평행이동 일치 여부, 사분면을 종합 판별하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "표준형 $-\\frac{1}{x-2}+3$으로 고쳐 각 선지의 참·거짓을 확인한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점근선 교점 $(2,3)$을 지나는 기울기 $-1$ 대칭 직선의 절편을 틀리게 제시해 정확한 직선 방정식 검증을 유도하였다.",
    "primaryMethod": "표준형 $y=-\\dfrac{1}{x-2}+3$으로 고친 뒤 대칭 중심 $(2,3)$을 지나는 대칭 직선 $y=-x+5$와 비교한다.",
    "decisiveStep": "기울기가 $-1$인 대칭 직선이 $(2,3)$을 지나려면 $y=-x+5$여야 함을 확인하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RATIONAL_PROPS"
    ],
    "integrationPattern": "DIRECT",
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
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-05",
    "subUnitKey": "H15-SB-05-IRRATIONAL_BASIC",
    "conceptClusterKey": "H15-SB-05-IRRATIONAL_BASIC",
    "category": "유리함수와 무리함수의 교점",
    "tags": [
      "수학(하)",
      "유리함수",
      "무리함수",
      "최댓값",
      "최솟값"
    ],
    "content": "정의역이 $\\{x \\mid 3 \\le x \\le 8\\}$인 두 함수 $y=\\dfrac{2x+2}{x-2}$, $y=\\sqrt{x+1}+k$의 그래프가 한 점에서 만날 때, 상수 $k$의 최댓값과 최솟값의 합은? [4점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "⑤",
    "solution": "구간 $[3, 8]$에서 유리함수 $f(x)=\\dfrac{2x+2}{x-2}=2+\\dfrac{6}{x-2}$는 감소함수이므로\n$f(3)=8$, $f(8)=2+\\dfrac{6}{6}=3$이다.\n한편 무리함수 $g(x)=\\sqrt{x+1}+k$는 증가함수이므로\n$g(3)=2+k$, $g(8)=3+k$이다.\n두 그래프가 $[3, 8]$에서 한 점에서 만나려면 $g(3) \\le f(3)$이고 $g(8) \\ge f(8)$이어야 하므로\n$2+k \\le 8$이고 $3+k \\ge 3 \\implies 0 \\le k \\le 6$이다.\n따라서 $k$의 최댓값은 $6$, 최솟값은 $0$이므로 그 합은 $6+0=6$이다.",
    "questionPlan": {
      "reason": "닫힌구간에서 감소하는 유리함수와 증가하는 무리함수가 만날 상수 $k$의 최대·최소 합을 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "양 끝점 $x=3, 8$에서 두 함수의 대소 부등식을 연립해 $0 \\le k \\le 6$을 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "최솟값만 묻던 기존 문항에서 상수 $k$의 최댓값과 최솟값의 합을 모두 구하도록 확장하였다.",
    "primaryMethod": "구간 $[3,8]$에서 유리함수의 감소성과 무리함수의 증가성을 이용해 양 끝점 부등식 $g(3)\\le f(3)$, $g(8)\\ge f(8)$을 푼다.",
    "decisiveStep": "두 함수의 증감이 반대이므로 양 끝점에서 함숫값 부등식만으로 교점 존재 조건이 결정됨을 파악하는 단계이다.",
    "crossConceptKeys": [
      "CC_RATIONAL_IRRATIONAL_LINK"
    ],
    "conditionKeys": [
      "COND_MONOTONICITY"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-121",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-04",
    "subUnitKey": "H15-SB-04-RATIONAL_APPLICATION",
    "conceptClusterKey": "H15-SB-04-RATIONAL_APPLICATION",
    "category": "절댓값 유리함수와 직선의 교점",
    "tags": [
      "수학(하)",
      "유리함수",
      "절댓값",
      "교점"
    ],
    "content": "함수 $y=\\left|\\dfrac{2x-4}{x+1}\\right|$의 그래프와 직선 $y=k$ ($k$는 상수)가 만나는 서로 다른 점의 개수를 $N(k)$라 하자. $N(0)+N(1)+N(2)+N(4)$의 값은? [4.4점]",
    "choices": [
      "$6$",
      "$5$",
      "$4$",
      "$3$",
      "$2$"
    ],
    "answer": "①",
    "solution": "$g(x)=\\dfrac{2x-4}{x+1}=2-\\dfrac{6}{x+1}$이라 하면 두 점근선은 $x=-1$, $y=2$이고 $x=2$일 때 $g(2)=0$이다.\n$y=|g(x)|$의 그래프와 직선 $y=k$의 교점의 개수는 방정식 $g(x)=k$ 또는 $g(x)=-k$의 서로 다른 실근의 개수와 같다.\n- $k=0$: $g(x)=0$의 근은 $x=2$뿐이므로 $N(0)=1$\n- $k=1$: $g(x)=1$ ($1$개)과 $g(x)=-1$ ($1$개)이므로 $N(1)=2$\n- $k=2$: $g(x)=2$는 점근선이므로 해가 없고, $g(x)=-2$는 $x=\\dfrac{1}{2}$에서 $1$개의 근을 가지므로 $N(2)=1$\n- $k=4$: $g(x)=4$ ($1$개)와 $g(x)=-4$ ($1$개)이므로 $N(4)=2$\n따라서 $N(0)+N(1)+N(2)+N(4)=1+2+1+2=6$이다.",
    "questionPlan": {
      "reason": "절댓값이 씌워진 유리함수와 여러 수평선 $y=k$의 교점 개수를 합산하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$g(x)=\\pm k$ 방정식의 실근 개수를 점근선 $y=2$와 $x$절편을 기준으로 판별한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점근선 높이 $k=2$와 $x$축 $k=0$을 함께 포함시켜 경계값에서의 교점 개수 변화를 정확히 세게 하였다.",
    "primaryMethod": "$|g(x)|=k$를 $g(x)=k$와 $g(x)=-k$로 나누고, 점근선 $y=2$에서 해가 없음을 확인한다.",
    "decisiveStep": "$k=2$일 때 $g(x)=2$는 수평 점근선이라 근이 없고 $g(x)=-2$만 근을 가짐을 판별하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_ABS_GRAPH"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-114",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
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
    "category": "서로소인 자연수의 개수",
    "tags": [
      "수학(하)",
      "경우의 수",
      "포함배제의원리"
    ],
    "content": "$1$에서 $150$까지의 자연수 중에서 $15$와 서로소인 자연수의 개수는? [3.7점]",
    "choices": [
      "$60$",
      "$70$",
      "$75$",
      "$80$",
      "$90$"
    ],
    "answer": "④",
    "solution": "$15 = 3 \\times 5$이므로 $15$와 서로소인 수는 $3$의 배수도 아니고 $5$의 배수도 아닌 수이다.\n$1$부터 $150$까지의 자연수 중에서\n- $3$의 배수의 개수: $150 \\div 3 = 50$\n- $5$의 배수의 개수: $150 \\div 5 = 30$\n- $15$의 배수의 개수: $150 \\div 15 = 10$\n따라서 $3$의 배수 또는 $5$의 배수의 개수는 $50 + 30 - 10 = 70$이다.\n그러므로 $15$와 서로소인 자연수의 개수는 $150 - 70 = 80$이다.",
    "questionPlan": {
      "reason": "소인수분해와 포함배제의 원리를 이용해 서로소인 자연수의 개수를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$3$의 배수와 $5$의 배수의 합집합 개수 $70$을 전체 $150$에서 뺀다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "서로소 판별 기준 수를 $15=3\\times 5$로 바꾸고 전체 범위 $150$에서 여사건으로 개수를 구하도록 변형하였다.",
    "primaryMethod": "$15=3\\times 5$의 소인수 $3, 5$의 배수 합집합 개수를 포함배제로 구해 $150$에서 뺀다.",
    "decisiveStep": "$3$의 배수와 $5$의 배수에서 공통인 $15$의 배수 $10$개를 빼는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INCLUSION_EXCLUSION"
    ],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-122",
    "problemTypeKey": "PT_H1_COUNTING_PRINCIPLE_GENERAL",
    "templateKey": "TPL_H1_COUNTING_DIRECT_CASE"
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
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-07",
    "subUnitKey": "H15-SB-07-PERMUTATION_RESTRICTED",
    "conceptClusterKey": "H15-SB-07-PERMUTATION_RESTRICTED",
    "category": "완전순열과 고정점",
    "tags": [
      "수학(하)",
      "순열",
      "완전순열"
    ],
    "content": "$A, B, C, D, E$ $5$명의 학생이 각자 자신의 이름이 적힌 모자를 하나씩 가지고 있다. 이 $5$개의 모자를 $5$명에게 하나씩 나누어 줄 때, 정확히 $1$명만 자신의 모자를 받고 나머지 $4$명은 모두 다른 사람의 모자를 받는 경우의 수는? [3.9점]",
    "choices": [
      "$36$",
      "$45$",
      "$54$",
      "$60$",
      "$72$"
    ],
    "answer": "②",
    "solution": "자신의 모자를 받는 학생 $1$명을 고르는 경우의 수는 ${}_5C_1 = 5$이다.\n나머지 $4$명의 학생이 모두 자신의 모자가 아닌 모자를 받는 경우의 수는 $4$명의 완전순열의 수이므로 $9$가지이다.\n따라서 구하는 경우의 수는 $5 \\times 9 = 45$이다.",
    "questionPlan": {
      "reason": "5명 중 정확히 1명만 자기 것을 받고 나머지 4명은 교란순열이 되는 경우의 수를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "고정점 1명 선택 ${}_5C_1$과 4명의 완전순열 $9$를 곱한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 $5$명 완전순열에서 '정확히 1명만 자기 모자를 받는 경우'로 조건을 바꾸어 조합과 완전순열을 결합하였다.",
    "primaryMethod": "자기 모자를 받는 $1$명을 고르는 ${}_5C_1$에 나머지 $4$명의 완전순열 $9$를 곱한다.",
    "decisiveStep": "고정점 $1$명을 먼저 선택한 뒤 나머지 $4$명에 대해 완전순열 $D_4=9$를 적용하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_ONE_FIXED_PT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-125",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 3.5,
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
    "category": "순열과 조합의 계산",
    "tags": [
      "수학(하)",
      "순열",
      "조합"
    ],
    "content": "${}_8P_2 - {}_7C_2 + 0!$의 값은? [3.5점]",
    "choices": [
      "$34$",
      "$35$",
      "$36$",
      "$37$",
      "$38$"
    ],
    "answer": "③",
    "solution": "${}_8P_2 = 8 \\times 7 = 56$, ${}_7C_2 = \\dfrac{7 \\times 6}{2 \\times 1} = 21$, $0! = 1$이므로\n${}_8P_2 - {}_7C_2 + 0! = 56 - 21 + 1 = 36$이다.",
    "questionPlan": {
      "reason": "순열, 조합, $0!$의 정의를 이용해 사칙연산을 수행하는 기본 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "세 항의 값을 각각 계산해 더하고 뺀다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 두 항의 합에서 순열·조합·$0!$의 세 항 혼합 연산으로 확장하였다.",
    "primaryMethod": "${}_8P_2=56$, ${}_7C_2=21$, $0!=1$을 각각 계산해 대입한다.",
    "decisiveStep": "$0! = 1$의 정의를 정확히 적용해 $56-21+1=36$을 구하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_DIRECT_CALC"
    ],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-124",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT"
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
    "standardUnitKey": "H15-SB-07",
    "subUnitKey": "H15-SB-07-PERMUTATION_BASIC",
    "conceptClusterKey": "H15-SB-07-PERMUTATION_BASIC",
    "category": "사전식 배열",
    "tags": [
      "수학(하)",
      "순열",
      "사전식배열"
    ],
    "content": "$5$개의 숫자 $1, 2, 3, 4, 5$를 모두 한 번씩 사용하여 만든 다섯 자리 자연수를 작은 수부터 차례대로 나열할 때, $75$번째에 오는 수는? [3.9점]",
    "choices": [
      "$41325$",
      "$41352$",
      "$42135$",
      "$42153$",
      "$42315$"
    ],
    "answer": "①",
    "solution": "만의 자리 숫자가 $1, 2, 3$인 다섯 자리 자연수의 개수는 각각 $4! = 24$개이다.\n따라서 만의 자리 숫자가 $1, 2, 3$인 수의 총개수는 $24 \\times 3 = 72$개이다.\n그러므로 $73$번째부터는 만의 자리 숫자가 $4$인 수가 작은 수부터 차례로 온다.\n- $73$번째: $41235$\n- $74$번째: $41253$\n- $75$번째: $41325$\n따라서 $75$번째에 오는 수는 $41325$이다.",
    "questionPlan": {
      "reason": "사전식 배열에서 순번 $75$가 주어졌을 때 해당 다섯 자리 자연수를 역추적하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "맨 앞자리가 $1,2,3$인 경우가 $72$개임을 구하고 $73, 74, 75$번째 수를 순서대로 적는다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "문자열의 순번을 묻던 기존 문항에서 순번 $75$를 먼저 주고 해당 숫자를 찾도록 입력과 출력을 역전시켰다.",
    "primaryMethod": "$4!=24$씩 묶어 $72$번째까지 센 뒤 $73$번째부터 $41235, 41253, 41325$를 나열한다.",
    "decisiveStep": "$24\\times 3 = 72$를 통해 $75$번째 수가 $4xxxx$ 중 $3$번째임을 파악하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_LEXICOGRAPHIC"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-124",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4,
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
    "category": "순열과 조합의 관계식",
    "tags": [
      "수학(하)",
      "순열",
      "조합"
    ],
    "content": "두 자연수 $m, n$에 대하여 ${}_nP_4 = 12 \\cdot {}_nP_2$이고 ${}_nC_3 = m$일 때, $m+n$의 값은? [4점]",
    "choices": [
      "$20$",
      "$22$",
      "$24$",
      "$26$",
      "$28$"
    ],
    "answer": "④",
    "solution": "${}_nP_4$가 정의되므로 $n \\ge 4$이다.\n$n(n-1)(n-2)(n-3) = 12n(n-1)$의 양변을 $n(n-1) \\ne 0$으로 나누면\n$(n-2)(n-3) = 12$\n연속한 두 자연수의 곱이 $12 = 4 \\times 3$이므로 $n-2=4$, 즉 $n=6$이다.\n따라서 $m = {}_6C_3 = \\dfrac{6 \\times 5 \\times 4}{3 \\times 2 \\times 1} = 20$이므로 $m+n = 20+6 = 26$이다.",
    "questionPlan": {
      "reason": "순열 방정식으로 $n$을 먼저 구하고 조합으로 $m$을 계산하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$(n-2)(n-3)=12$에서 $n=6$을 구하고 ${}_6C_3=20$을 계산한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "순열 방정식만 연립하던 기존 문항에서 순열 방정식과 조합 계산을 연결하도록 재구성하였다.",
    "primaryMethod": "${}_nP_4 = 12\\cdot{}_nP_2$에서 $(n-2)(n-3)=12$를 풀어 $n=6$을 구한 뒤 ${}_6C_3$을 계산한다.",
    "decisiveStep": "$n \\ge 4$ 조건으로 $n(n-1)$을 약분해 연속 자연수 곱 $(n-2)(n-3)=12$를 푸는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-124",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT"
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4,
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
    "category": "일차부정방정식의 해의 개수",
    "tags": [
      "수학(하)",
      "경우의 수",
      "순서쌍"
    ],
    "content": "서로 다른 세 주사위를 던져 나온 눈의 수를 각각 $x, y, z$라 할 때, $x+2y+4z=16$을 만족시키는 순서쌍 $(x, y, z)$의 개수는? [4점]",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "②",
    "solution": "$1 \\le x, y, z \\le 6$인 자연수이므로 $4z \\le 16 - 1 - 2 = 13$에서 $z$는 $1, 2, 3$만 가능하다.\n- $z=1$일 때: $x+2y=12$에서 $(x, y)$는 $(6,3), (4,4), (2,5)$의 $3$개\n- $z=2$일 때: $x+2y=8$에서 $(x, y)$는 $(6,1), (4,2), (2,3)$의 $3$개\n- $z=3$일 때: $x+2y=4$에서 $(x, y)$는 $(2,1)$의 $1$개\n따라서 구하는 순서쌍 $(x, y, z)$의 개수는 $3+3+1=7$이다.",
    "questionPlan": {
      "reason": "계수가 가장 큰 $z$를 기준으로 경우를 나누어 주사위 눈 순서쌍을 세는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$z=1, 2, 3$으로 나누어 $1 \\le x, y \\le 6$을 만족하는 순서쌍을 열거한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "계수 비율을 $(1,2,4)$로 바꾸어 $z$의 상한이 $3$으로 좁혀지도록 재구성하고, $x$의 짝수 조건과 주사위 상한 $6$을 동시에 확인하게 하였다.",
    "primaryMethod": "계수가 가장 큰 $z$의 범위 $1 \\le z \\le 3$으로 분류한 뒤 각 경우에 가능한 $(x, y)$를 찾는다.",
    "decisiveStep": "$z=1$일 때 $x+2y=12$에서 $x \\le 6$ 조건 때문에 $y=1, 2$가 제외됨을 확인하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_BOUNDED_INTEGER"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-122",
    "problemTypeKey": "PT_H1_COUNTING_PRINCIPLE_GENERAL",
    "templateKey": "TPL_H1_COUNTING_DIRECT_CASE"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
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
    "category": "조합의 활용",
    "tags": [
      "수학(하)",
      "조합",
      "경우의 수"
    ],
    "content": "남자 $6$명과 여자 $6$명이 모임에 참석하였다. 같은 성별끼리는 악수하지 않고, 서로 다른 성별인 사람 중에서는 부부인 $4$쌍만 제외하고 나머지 모든 쌍이 한 번씩 악수할 때, 전체 악수의 횟수는? [3.8점]",
    "choices": [
      "$24$",
      "$26$",
      "$28$",
      "$30$",
      "$32$"
    ],
    "answer": "⑤",
    "solution": "남자 $6$명과 여자 $6$명이 성별이 다른 사람과 모두 한 번씩 악수하는 횟수는 $6 \\times 6 = 36$이다.\n이 중에서 서로 악수하지 않는 부부 $4$쌍을 제외해야 하므로\n구하는 전체 악수의 횟수는 $36 - 4 = 32$이다.",
    "questionPlan": {
      "reason": "이분 그래프 형태의 악수 횟수에서 부부 4쌍을 제외하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$6 \\times 6$에서 $4$를 뺀다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "전체 조합 ${}_{16}C_2$에서 빼던 기존 문항을 '같은 성별끼리 악수 금지' 조건을 추가해 곱의 법칙과 여사건으로 전환하였다.",
    "primaryMethod": "남녀 간 가능한 전체 쌍 $6\\times 6$에서 부부 $4$쌍을 뺀다.",
    "decisiveStep": "같은 성별끼리의 악수가 금지되어 ${}_{12}C_2$가 아니라 $6\\times 6$이 기준이 됨을 파악하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_PAIR_EXCLUDED"
    ],
    "integrationPattern": "DIRECT",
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
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-04",
    "subUnitKey": "H15-SB-04-RATIONAL_APPLICATION",
    "conceptClusterKey": "H15-SB-04-RATIONAL_APPLICATION",
    "category": "유리함수와 산술기하평균",
    "tags": [
      "수학(하)",
      "유리함수",
      "산술기하평균",
      "둘레",
      "넓이"
    ],
    "content": "그림과 같이 유리함수 $y=\\dfrac{6}{x-2}+3$ ($x > 2$)의 그래프 위의 점 $P$에서 두 점근선에 내린 수선의 발을 각각 $M, N$이라 하고, 두 점근선의 교점을 $Q$라 하자. 직사각형 $PMQN$의 넓이를 $S$, 둘레의 길이를 $L$이라 할 때, $L$이 최소가 될 때의 $S+L$의 값은? [4.2점]<br><svg viewBox=\"0 0 220 200\" width=\"210\" height=\"190\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:8px auto;font-family:sans-serif;\"><line x1=\"15\" y1=\"165\" x2=\"205\" y2=\"165\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"40\" y1=\"15\" x2=\"40\" y2=\"185\" stroke=\"#64748b\" stroke-width=\"1.2\"/><text x=\"198\" y=\"159\" font-size=\"11\" fill=\"#475569\">x</text><text x=\"45\" y=\"24\" font-size=\"11\" fill=\"#475569\">y</text><text x=\"28\" y=\"177\" font-size=\"10\" fill=\"#475569\">O</text><line x1=\"75\" y1=\"18\" x2=\"75\" y2=\"182\" stroke=\"#94a3b8\" stroke-width=\"1.2\" stroke-dasharray=\"4,3\"/><line x1=\"18\" y1=\"120\" x2=\"202\" y2=\"120\" stroke=\"#94a3b8\" stroke-width=\"1.2\" stroke-dasharray=\"4,3\"/><text x=\"72\" y=\"177\" font-size=\"10\" fill=\"#0f172a\">2</text><text x=\"28\" y=\"124\" font-size=\"10\" fill=\"#0f172a\">3</text><text x=\"63\" y=\"132\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">Q</text><path d=\"M 85 22 Q 95 106 198 112\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\"/><line x1=\"125\" y1=\"75\" x2=\"125\" y2=\"120\" stroke=\"#475569\" stroke-width=\"1.2\" stroke-dasharray=\"3,2\"/><line x1=\"75\" y1=\"75\" x2=\"125\" y2=\"75\" stroke=\"#475569\" stroke-width=\"1.2\" stroke-dasharray=\"3,2\"/><circle cx=\"125\" cy=\"75\" r=\"3\" fill=\"#2563eb\"/><text x=\"129\" y=\"72\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">P</text><text x=\"122\" y=\"132\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">M</text><text x=\"61\" y=\"79\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">N</text></svg>",
    "choices": [
      "$6+4\\sqrt{6}$",
      "$6+5\\sqrt{6}$",
      "$6+6\\sqrt{6}$",
      "$6+7\\sqrt{6}$",
      "$6+8\\sqrt{6}$"
    ],
    "answer": "①",
    "solution": "점 $P$의 좌표를 $\\left(t, \\dfrac{6}{t-2}+3\\right)$ ($t > 2$)라 하면 두 점근선 $x=2$, $y=3$까지의 거리는 각각\n$\\overline{PN} = t-2 > 0$, $\\overline{PM} = \\dfrac{6}{t-2} > 0$이다.\n따라서 직사각형 $PMQN$의 넓이 $S$는 점 $P$의 위치에 관계없이\n$S = (t-2) \\cdot \\dfrac{6}{t-2} = 6$으로 일정하다.\n둘레의 길이 $L$은 산술평균과 기하평균의 관계에 의해\n$L = 2\\left\\{(t-2)+\\dfrac{6}{t-2}\\right\\} \\ge 2 \\cdot 2\\sqrt{(t-2)\\cdot\\dfrac{6}{t-2}} = 4\\sqrt{6}$이다.\n따라서 $L$이 최소일 때 $S+L = 6+4\\sqrt{6}$이다.",
    "questionPlan": {
      "reason": "점근선으로 만든 직사각형의 일정한 넓이 $S$와 둘레 최솟값 $L$의 합을 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$S=(t-2)\\cdot\\frac{6}{t-2}=6$과 $L \\ge 4\\sqrt{6}$을 각각 구해 더한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "둘레 최솟값만 묻던 기존 문항에서 직사각형 넓이 $S=6$의 불변성을 함께 결합해 $S+L$을 구하도록 확장하였다.",
    "primaryMethod": "변의 길이를 $t-2$와 $\\dfrac{6}{t-2}$로 두어 넓이 $S=6$과 둘레의 최솟값 $4\\sqrt{6}$을 구한다.",
    "decisiveStep": "넓이 $S$가 점 $P$에 무관하게 상수 $6$으로 일정함을 확인하는 단계이다.",
    "crossConceptKeys": [
      "CC_RATIONAL_AMGM"
    ],
    "conditionKeys": [
      "COND_AMGM_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-113",
    "problemTypeKey": "PT_FUNCTION_EXTREMUM",
    "templateKey": null
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.1,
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
    "category": "무리방정식과 유리함수의 교점 개수",
    "tags": [
      "수학(하)",
      "유리함수",
      "무리함수",
      "교점"
    ],
    "content": "정수 $k$에 대하여 $x$에 대한 방정식 $\\sqrt{x-k}=\\dfrac{2x-7}{x-4}$ ($x \\ge k, x \\ne 4$)의 서로 다른 실근의 개수를 $f(k)$라 할 때, $f(k)=2$를 만족시키는 자연수 $k$의 개수는? [4.1점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "③",
    "solution": "유리함수 $y=\\dfrac{2x-7}{x-4}=2+\\dfrac{1}{x-4}$의 그래프는 점근선 $x=4, y=2$를 가지며,\n- $x > 4$인 구간에서는 항상 $y > 2$이고 감소한다.\n- $x < 4$인 구간에서는 $x=\\dfrac{7}{2}$일 때 $y=0$이고, $x \\le \\dfrac{7}{2}$에서 $y \\ge 0$이며 감소한다.\n한편 무리함수 $y=\\sqrt{x-k}$의 그래프는 점 $(k, 0)$에서 시작하여 오른쪽 위로 증가한다.\n- $x > 4$인 구간에서는 모든 자연수 $k$에 대하여 두 그래프가 항상 $1$개의 점에서 만난다.\n- $x < 4$인 구간에서는 무리함수의 시작점 $(k, 0)$이 $\\left(\\dfrac{7}{2}, 0\\right)$보다 왼쪽에 있어야, 즉 $k \\le \\dfrac{7}{2}$이어야 $1$개의 점에서 만난다.\n따라서 $f(k)=2$를 만족시키는 자연수 $k$는 $1, 2, 3$의 $3$개이다.",
    "questionPlan": {
      "reason": "유리함수와 무리함수의 교점 개수 $f(k)=2$를 만족시키는 자연수 $k$의 개수를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$x>4$에서의 상시 교점 1개와 $x\\le 7/2$에서의 교점 조건 $k \\le 7/2$를 결합한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "최대/최소값을 묻던 기존 문항에서 교점 개수 $f(k)=2$를 만족하는 자연수 $k$의 개수를 구하도록 목표를 전환하였다.",
    "primaryMethod": "$x>4$ 구간에서 교점이 항상 $1$개임을 확인한 뒤 $x < 4$ 구간의 $x$절편 $\\dfrac{7}{2}$과 시작점 $k$를 비교한다.",
    "decisiveStep": "유리함수가 $y \\ge 0$이 되는 왼쪽 구간의 경계 $x=\\dfrac{7}{2}$ 이하에 $k$가 있어야 함을 판별하는 단계이다.",
    "crossConceptKeys": [
      "CC_RATIONAL_IRRATIONAL_LINK"
    ],
    "conditionKeys": [
      "COND_X_INTERCEPT_BOUND"
    ],
    "integrationPattern": "SYNTHESIS",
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
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-05",
    "subUnitKey": "H15-SB-05-IRRATIONAL_GRAPH",
    "conceptClusterKey": "H15-SB-05-IRRATIONAL_GRAPH",
    "category": "무리함수의 정의역과 치역 조건",
    "tags": [
      "수학(하)",
      "무리함수",
      "정의역",
      "치역"
    ],
    "content": "정의역이 집합 $\\{x \\mid x \\ge 0\\}$의 부분집합인 무리함수 $y=-\\sqrt{px+q}+r$ ($p > 0$)의 치역이 $\\{y \\mid y \\le 4\\}$일 때, $q+2r$의 최댓값은? [4.3점]",
    "choices": [
      "$0$",
      "$2$",
      "$4$",
      "$6$",
      "$8$"
    ],
    "answer": "⑤",
    "solution": "무리함수 $y=-\\sqrt{px+q}+r$ ($p>0$)의 정의역은 $\\left\\{x \\,\\middle|\\, x \\ge -\\dfrac{q}{p}\\right\\}$이다.\n이 집합이 $\\{x \\mid x \\ge 0\\}$의 부분집합이어야 하므로 $-\\dfrac{q}{p} \\ge 0$이고, $p > 0$이므로 $q \\le 0$이다.\n또한 치역이 $\\{y \\mid y \\le r\\} = \\{y \\mid y \\le 4\\}$이므로 $r = 4$이다.\n따라서 $q+2r = q+8 \\le 8$이므로 $q+2r$의 최댓값은 $8$이다. ($q=0$일 때 성립)",
    "questionPlan": {
      "reason": "정의역 포함관계와 치역 조건으로 무리함수 계수의 최대값을 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$-q/p \\ge 0$에서 $q \\le 0$을, 치역에서 $r=4$를 구해 $q+2r \\le 8$을 도출한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근호 앞 부호를 음수로 바꾸어 치역의 방향을 $y \\le 4$로 전환하고 $q \\le 0$ 조건에서 일차식의 최댓값을 구하게 하였다.",
    "primaryMethod": "정의역 포함관계 $-\\dfrac{q}{p} \\ge 0$에서 $q \\le 0$을, 치역 $\\{y \\mid y \\le 4\\}$에서 $r=4$를 구한다.",
    "decisiveStep": "$p > 0$이므로 $-\\dfrac{q}{p} \\ge 0$이 $q \\le 0$과 동치임을 이끌어내는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_DOMAIN_SUBSET"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-117",
    "problemTypeKey": "PT_DOMAIN_RANGE_SURJECTIVITY",
    "templateKey": "TPL_FUNCTION_DOMAIN_RANGE_DIRECT"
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
    "standardUnitKey": "H15-SB-05",
    "subUnitKey": "H15-SB-05-IRRATIONAL_BASIC",
    "conceptClusterKey": "H15-SB-05-IRRATIONAL_BASIC",
    "category": "절댓값 무리함수와 직선의 위치 관계",
    "tags": [
      "수학(하)",
      "무리함수",
      "절댓값",
      "판별식"
    ],
    "content": "무리함수 $y=\\sqrt{|x-2|-3}$의 그래프와 직선 $y=x+k$가 만나지 않도록 하는 실수 $k$의 값의 범위가 $a < k < b$일 때, $a+b$의 값은? (단, $a, b$는 상수) [4.4점]",
    "choices": [
      "$-\\dfrac{17}{4}$",
      "$-\\dfrac{15}{4}$",
      "$-\\dfrac{13}{4}$",
      "$-\\dfrac{11}{4}$",
      "$-\\dfrac{9}{4}$"
    ],
    "answer": "②",
    "solution": "$|x-2|-3 \\ge 0$에서 $x \\le -1$ 또는 $x \\ge 5$이다.\n(i) $x \\le -1$일 때: 곡선 $y=\\sqrt{-x-1}$은 점 $(-1, 0)$에서 시작해 왼쪽 위로 뻗어 나간다.\n직선 $y=x+k$가 이 부분과 만나지 않으려면 $x=-1$에서의 직선의 $y$값이 $0$보다 작아야 하므로 $-1+k < 0 \\implies k < 1$이다.\n(ii) $x \\ge 5$일 때: 곡선 $y=\\sqrt{x-5}$는 점 $(5, 0)$에서 시작해 오른쪽 위로 뻗어 나간다.\n직선 $y=x+k$가 이 곡선에 접할 때 $\\sqrt{x-5}=x+k$의 양변을 제곱하면\n$x^2+(2k-1)x+(k^2+5)=0$\n판별식 $D = (2k-1)^2 - 4(k^2+5) = -4k-19 = 0 \\implies k = -\\dfrac{19}{4}$이다.\n직선 $y=x+k$가 이 부분과 만나지 않으려면 접선보다 위쪽에 있어야 하므로 $k > -\\dfrac{19}{4}$이다.\n따라서 $-\\dfrac{19}{4} < k < 1$이므로 $a=-\\dfrac{19}{4}$, $b=1$이고, $a+b = -\\dfrac{19}{4}+1 = -\\dfrac{15}{4}$이다.",
    "questionPlan": {
      "reason": "두 갈래로 나뉜 절댓값 무리함수가 직선과 전혀 만나지 않을 상수 $k$의 범위를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "왼쪽 갈래의 시작점 통과 조건 $k<1$과 오른쪽 갈래의 접선 판별식 $k>-19/4$의 공통 범위를 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값으로 인해 좌우 두 갈래로 갈라진 무리함수에서 한쪽은 시작점, 다른 쪽은 접선 판별식으로 경계를 잡는 고난도 문항이다.",
    "primaryMethod": "$x \\le -1$ 구간에서 시작점 $(-1,0)$ 조건 $k<1$을, $x \\ge 5$ 구간에서 접선 판별식 $k>-\\dfrac{19}{4}$을 각각 구한다.",
    "decisiveStep": "왼쪽 갈래와 만나지 않는 조건이 $k<1$이고 오른쪽 갈래와 만나지 않는 조건이 $k>-\\dfrac{19}{4}$임을 결합하는 단계이다.",
    "crossConceptKeys": [
      "CC_ABS_IRRATIONAL_SPLIT"
    ],
    "conditionKeys": [
      "COND_TANGENCY_D0",
      "COND_ABS_GRAPH"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-121",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS"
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
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-07",
    "subUnitKey": "H15-SB-07-PERMUTATION_RESTRICTED",
    "conceptClusterKey": "H15-SB-07-PERMUTATION_RESTRICTED",
    "category": "이웃하지 않는 자리 배치",
    "tags": [
      "수학(하)",
      "순열",
      "조합",
      "이웃하지 않는 순열"
    ],
    "content": "학생 $4$명과 교사 $4$명이 다음 조건을 만족시키도록 $8$명의 자리를 배치하는 경우의 수를 구하면 $A \\times 4!$이다. 상수 $A$의 값은? [4.5점]<br><div class=\"note-box\">(가) 앞줄에 $4$명, 뒷줄에 $4$명을 배치한다.<br>(나) 각 줄에는 적어도 $1$명 이상의 교사가 배치되고, 교사끼리는 같은 줄에서 이웃하지 않도록 배치한다.</div>",
    "choices": [
      "$144$",
      "$180$",
      "$216$",
      "$252$",
      "$288$"
    ],
    "answer": "③",
    "solution": "$4$개의 좌석에 교사 $3$명이 서로 이웃하지 않게 앉는 것은 불가능하므로, 앞줄과 뒷줄에 배치되는 교사의 수는 반드시 각각 $2$명씩이어야 한다.\n- 앞줄에 앉을 교사 $2$명을 고르는 방법의 수: ${}_4C_2 = 6$\n- $4$개의 좌석(1, 2, 3, 4번)에서 교사 $2$명이 이웃하지 않게 앉는 좌석의 쌍은 $(1,3), (1,4), (2,4)$의 $3$가지이고, 교사 $2$명이 자리를 정하는 방법의 수는 $3 \\times 2! = 6$이다.\n- 뒷줄의 교사 $2$명도 마찬가지로 $3 \\times 2! = 6$가지이다.\n- 남은 $4$개의 자리에 학생 $4$명을 배치하는 방법의 수는 $4!$이다.\n따라서 전체 경우의 수는 $(6 \\times 6 \\times 6) \\times 4! = 216 \\times 4!$이므로 $A = 216$이다.",
    "questionPlan": {
      "reason": "4석씩 2줄에 교사 4명과 학생 4명을 이웃 금지 조건으로 배치하는 경우의 수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$4$석에 $3$명 비인접 배치가 불가능하므로 $(2,2)$ 분할만 가능함을 보이고 $6\\times 6\\times 6$을 계산한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "교사 수를 $4$명으로 늘려 $4$좌석에 $3$명이 이웃하지 않는 배치가 불가능함($(2,2)$ 분할 유일성)을 추론하게 만든 고난도 문항이다.",
    "primaryMethod": "$4$석에 교사 $3$명 비인접 배치가 불가능하므로 앞뒷줄에 각 $2$명씩 배정하고 좌석 쌍 $(1,3),(1,4),(2,4)$에 배치한다.",
    "decisiveStep": "교사 $4$명의 앞뒷줄 인원 분배가 $(2, 2)$만 가능함을 간파하는 단계이다.",
    "crossConceptKeys": [
      "CC_COMBO_PERM_PAIR"
    ],
    "conditionKeys": [
      "COND_NON_ADJACENT",
      "COND_AT_LEAST_ONE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-125",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-07",
    "subUnitKey": "H15-SB-07-PERMUTATION_RESTRICTED",
    "conceptClusterKey": "H15-SB-07-PERMUTATION_RESTRICTED",
    "category": "교대 순열",
    "tags": [
      "수학(하)",
      "순열",
      "교대순열"
    ],
    "content": "$1, 2, 3, 4, 5, 6, 7, 8$의 $8$개의 숫자 중에서 서로 다른 $5$개의 숫자를 사용하여 다섯 자리 자연수를 만들 때, 각 자리에 짝수와 홀수를 교대로 사용하여 만드는 다섯 자리 자연수의 개수는? [4.4점]",
    "choices": [
      "$288$",
      "$384$",
      "$480$",
      "$576$",
      "$720$"
    ],
    "answer": "④",
    "solution": "$1$부터 $8$까지의 숫자 중 홀수는 $1, 3, 5, 7$의 $4$개, 짝수는 $2, 4, 6, 8$의 $4$개이다.\n(i) (홀, 짝, 홀, 짝, 홀)의 순서인 경우: ${}_4P_3 \\times {}_4P_2 = 24 \\times 12 = 288$\n(ii) (짝, 홀, 짝, 홀, 짝)의 순서인 경우: ${}_4P_3 \\times {}_4P_2 = 24 \\times 12 = 288$\n따라서 구하는 다섯 자리 자연수의 개수는 $288 + 288 = 576$이다.",
    "questionPlan": {
      "reason": "홀수 4개와 짝수 4개에서 5자리를 교대로 배열하는 순열 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "홀-짝-홀-짝-홀과 짝-홀-짝-홀-짝 두 경우의 수 ${}_4P_3 \\times {}_4P_2$를 더한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "홀수·짝수 개수가 같은 집합($1\\sim 8$)으로 바꾸어 두 교대 패턴의 대칭성을 확인하도록 구성하였다.",
    "primaryMethod": "홀수 시작(${}_4P_3 \\times {}_4P_2$)과 짝수 시작(${}_4P_3 \\times {}_4P_2$) 두 경우로 나누어 더한다.",
    "decisiveStep": "홀수와 짝수가 각각 $4$개씩이므로 두 교대 패턴의 개수가 $288$로 같음을 계산하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_ALTERNATING"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-125",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 6,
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
    "category": "순서 조건이 있는 함수의 개수",
    "tags": [
      "수학(하)",
      "함수",
      "조합",
      "서술형"
    ],
    "content": "[서술형 1] 두 집합 $X=\\{1,2,3,4,5,6\\}$, $Y=\\{1,2,3,4,5,6,7,8,9\\}$에 대하여 다음 조건을 모두 만족시키는 함수 $f: X \\to Y$의 개수를 구하시오. [6점]<br><div class=\"note-box\">(가) $x_1 < x_2$이면 $f(x_1) < f(x_2)$이다.<br>(나) $f(4) = 6$</div>",
    "choices": [],
    "answer": "$30$",
    "solution": "조건 (가)에 의해 함수 $f$는 증가함수이고, 조건 (나)에 의해 $f(4)=6$이므로\n$f(1) < f(2) < f(3) < 6 < f(5) < f(6)$이다.\n- $f(1), f(2), f(3)$의 값은 $6$보다 작은 $\\{1, 2, 3, 4, 5\\}$의 $5$개 원소 중에서 서로 다른 $3$개를 택하여 작은 것부터 차례로 대응시키면 되므로 ${}_5C_3 = 10$가지이다.\n- $f(5), f(6)$의 값은 $6$보다 큰 $\\{7, 8, 9\\}$의 $3$개 원소 중에서 서로 다른 $2$개를 택하여 작은 것부터 차례로 대응시키면 되므로 ${}_3C_2 = 3$가지이다.\n따라서 구하는 함수 $f$의 개수는 $10 \\times 3 = 30$이다.",
    "questionPlan": {
      "reason": "고정된 함숫값 $f(4)=6$을 기준으로 좌우 증가함수 개수를 조합으로 구하는 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$f(1),f(2),f(3)$ 선택 ${}_5C_3$과 $f(5),f(6)$ 선택 ${}_3C_2$를 곱한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "감소함수 조건을 증가함수 조건으로 바꾸고 고정 원소를 $f(4)=6$으로 옮겨 분할 조합을 적용하게 하였다.",
    "primaryMethod": "$f(4)=6$을 기준으로 앞의 $3$개 함숫값은 ${}_5C_3$, 뒤의 $2$개 함숫값은 ${}_3C_2$로 뽑아 곱한다.",
    "decisiveStep": "증가함수이므로 크기 순으로 자동 대응되어 뽑기(조합)만 하면 됨을 서술하는 단계이다.",
    "crossConceptKeys": [
      "CC_FUNC_COMBINATION"
    ],
    "conditionKeys": [
      "COND_STRICT_INCREASING"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-106",
    "problemTypeKey": "PT_ONE_TO_ONE_BIJECTION",
    "templateKey": "TPL_BIJECTION_JUDGMENT_CONDITION"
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
    "standardUnitKey": "H15-SB-04",
    "subUnitKey": "H15-SB-04-RATIONAL_GRAPH",
    "conceptClusterKey": "H15-SB-04-RATIONAL_GRAPH",
    "category": "유리함수의 사분면 조건",
    "tags": [
      "수학(하)",
      "유리함수",
      "사분면",
      "서술형"
    ],
    "content": "[서술형 2] 유리함수 $y=\\dfrac{k}{x+3}-2$의 그래프는 제$1, 2, 3, 4$사분면을 모두 지나고, 유리함수 $y=\\dfrac{k}{x-2}+4$의 그래프는 제$3$사분면을 지나지 않도록 하는 모든 정수 $k$의 값의 합을 구하시오. [7점]",
    "choices": [],
    "answer": "$15$",
    "solution": "(i) $y=\\dfrac{k}{x+3}-2$의 그래프는 두 점근선이 $x=-3$, $y=-2$이다.\n이 그래프가 제$1, 2, 3, 4$사분면을 모두 지나려면 $k > 0$이어야 하고, $x=0$일 때의 $y$절편이 양수여야 한다.\n$\\dfrac{k}{0+3}-2 > 0 \\implies \\dfrac{k}{3} > 2 \\implies k > 6$\n(ii) $y=\\dfrac{k}{x-2}+4$의 그래프는 두 점근선이 $x=2$, $y=4$이고 $k > 0$이므로 $x > 2$인 부분은 제$1$사분면에만 있다.\n$x < 2$인 부분이 제$3$사분면을 지나지 않으려면 $x=0$일 때의 $y$절편이 $0$ 이상이어야 한다.\n$\\dfrac{k}{0-2}+4 \\ge 0 \\implies \\dfrac{k}{2} \\le 4 \\implies k \\le 8$\n(i), (ii)에 의해 $6 < k \\le 8$이므로 정수 $k$는 $7, 8$이다.\n따라서 구하는 모든 정수 $k$의 값의 합은 $7+8=15$이다.",
    "questionPlan": {
      "reason": "두 유리함수의 사분면 통과 조건을 연립해 정수 $k$의 합을 구하는 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$y$절편 부등식 $\\frac{k}{3}-2>0$과 $-\\frac{k}{2}+4\\ge 0$을 연립해 $6<k\\le 8$을 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정수 목록 대신 합을 묻고, 제3사분면 미통과 조건의 등호 포함($\\ge 0$)과 모두 통과 조건의 등호 미포함($> 0$)을 동시에 판별하게 하였다.",
    "primaryMethod": "두 유리함수의 $y$절편 부등식 $\\dfrac{k}{3}-2 > 0$과 $-\\dfrac{k}{2}+4 \\ge 0$을 연립해 $6 < k \\le 8$을 구한다.",
    "decisiveStep": "모두 지나려면 $y$절편이 엄격히 양수($>$), 제$3$사분면을 지나지 않으려면 $0$ 이상($\\ge$)임을 구분하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_ALL_QUADRANTS",
      "COND_AVOID_QUADRANT"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-111",
    "problemTypeKey": "PT_FUNCTION_GRAPH_QUADRANT",
    "templateKey": "TPL_FUNCTION_QUADRANT_DIRECT"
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
    "variationType": "ADVANCED",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-05",
    "subUnitKey": "H15-SB-05-IRRATIONAL_INVERSE",
    "conceptClusterKey": "H15-SB-05-IRRATIONAL_INVERSE",
    "category": "무리함수의 역함수와 삼각형의 넓이",
    "tags": [
      "수학(하)",
      "무리함수",
      "역함수",
      "넓이",
      "서술형"
    ],
    "content": "[서술형 3] 무리함수 $f(x)=\\sqrt{2x+4}$의 그래프와 그 역함수 $f^{-1}(x)$의 그래프가 만나는 점을 $A$라 하자. 함수 $y=f(x)$ 위의 점 $B(0, 2)$를 지나고 기울기가 $-1$인 직선 $l$이 $y=f^{-1}(x)$와 만나는 점을 $C$라 할 때, 다음 물음에 답하시오. [7점]<br>1) $f(x)$의 역함수를 구하시오. (2점)<br>2) 삼각형 $ABC$의 넓이를 구하시오. (5점)",
    "choices": [],
    "answer": "1) $f^{-1}(x)=\\dfrac{1}{2}x^2-2$ ($x \\ge 0$), 2) $2\\sqrt{5}$",
    "solution": "1) $y=\\sqrt{2x+4}$의 정의역은 $x \\ge -2$, 치역은 $y \\ge 0$이다.\n$y^2 = 2x+4 \\implies x = \\dfrac{1}{2}y^2 - 2$에서 $x$와 $y$를 서로 바꾸면\n$f^{-1}(x) = \\dfrac{1}{2}x^2 - 2$ ($x \\ge 0$)이다.\n2) $f(x)$는 증가함수이므로 $y=f(x)$와 $y=f^{-1}(x)$의 교점 $A$는 $y=f(x)$와 $y=x$의 교점이다.\n$\\sqrt{2x+4} = x$ ($x \\ge 0$)에서 $x^2 - 2x - 4 = 0$이므로\n$x = 1 + \\sqrt{5}$ ($x \\ge 0$)이고, $A(1+\\sqrt{5}, 1+\\sqrt{5})$이다.\n한편 직선 $l$은 기울기가 $-1$이고 두 곡선 $y=f(x)$, $y=f^{-1}(x)$는 직선 $y=x$에 대하여 대칭이므로 점 $C$는 점 $B(0, 2)$를 직선 $y=x$에 대하여 대칭이동한 점 $C(2, 0)$이다.\n선분 $BC$의 길이는 $\\overline{BC} = \\sqrt{(2-0)^2+(0-2)^2} = 2\\sqrt{2}$이고, 직선 $BC$의 방정식은 $x+y-2=0$이다.\n점 $A(1+\\sqrt{5}, 1+\\sqrt{5})$에서 직선 $BC$까지의 거리 $h$는\n$h = \\dfrac{|(1+\\sqrt{5})+(1+\\sqrt{5})-2|}{\\sqrt{1^2+1^2}} = \\dfrac{2\\sqrt{5}}{\\sqrt{2}} = \\sqrt{10}$이다.\n따라서 삼각형 $ABC$의 넓이는 $\\dfrac{1}{2} \\times 2\\sqrt{2} \\times \\sqrt{10} = 2\\sqrt{5}$이다.",
    "questionPlan": {
      "reason": "무리함수와 역함수의 교점 $A$가 무리수 좌표를 가질 때 대칭점 $B, C$로 이루어진 삼각형 넓이를 구하는 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "역함수 정의역 $x \\ge 0$, 근의 공식으로 $A(1+\\sqrt{5}, 1+\\sqrt{5})$, $y=x$ 대칭으로 $C(2,0)$을 구해 넓이를 계산한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "교점 $A$가 무리수 좌표 $(1+\\sqrt{5}, 1+\\sqrt{5})$로 나오도록 설계해 근의 공식과 점과 직선 사이 거리 공식을 결합한 최고난도 문항이다.",
    "primaryMethod": "$y=f(x)$와 $y=x$의 교점 $A$를 근의 공식으로 구하고, $B(0,2)$의 대칭점 $C(2,0)$을 이용해 $\\triangle ABC$ 넓이를 계산한다.",
    "decisiveStep": "교점 $A$의 좌표가 유리수가 아니더라도 $h = \\dfrac{|2(1+\\sqrt{5})-2|}{\\sqrt{2}} = \\sqrt{10}$으로 상수항이 소거됨을 계산하는 단계이다.",
    "crossConceptKeys": [
      "CC_INVERSE_TRIANGLE"
    ],
    "conditionKeys": [
      "COND_DOMAIN_RESTRICTION",
      "COND_ORIGIN_SYM"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-120",
    "problemTypeKey": "PT_INVERSE_VALUE",
    "templateKey": "TPL_INVERSE_FUNCTION_FORM"
  }
];
