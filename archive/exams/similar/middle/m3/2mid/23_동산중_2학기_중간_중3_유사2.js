window.examTitle = "23_동산중_2학기_중간_중3_유사2";
window.examDisplayTitle = "2023 동산중 2학기 중간고사 중3 수학 유사2";
window.examMeta = {
  "stem": "23_동산중_2학기_중간_중3_유사2",
  "sourceArchiveFile": "original/middle/m3/2mid/23_동산중_2학기_중간_중3_수학.js",
  "examFolder": "2mid",
  "grade": "중3",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 25,
  "totalScore": 100.0,
  "ans_seq": [
    1,
    2,
    1,
    1,
    4,
    4,
    5,
    3,
    3,
    2,
    4,
    1,
    5,
    5,
    2,
    4,
    1,
    2,
    3,
    2,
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
    "points": 2.0,
    "score": 2.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "평행이동한 이차함수의 꼭짓점으로 이동량 역산",
    "category": "이차함수",
    "tags": [
      "이차함수의 평행이동",
      "꼭짓점"
    ],
    "content": "이차함수 $y=-4x^2$의 그래프를 $x$축의 방향으로 $p$만큼, $y$축의 방향으로 $q$만큼 평행이동한 그래프의 꼭짓점의 좌표가 $(-2, 5)$일 때, $p-q$의 값은? (2점)",
    "choices": [
      "$-7$",
      "$-3$",
      "$3$",
      "$7$",
      "$10$"
    ],
    "answer": "①",
    "solution": "$y=-4x^2$의 꼭짓점은 $(0, 0)$이므로 $x$축 방향으로 $p$, $y$축 방향으로 $q$만큼 평행이동한 그래프의 꼭짓점은 $(p, q)$이다.\n따라서 $p=-2$, $q=5$이므로 $p - q = -2 - 5 = -7$이다.\n따라서 정답은 ①이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이동량에서 꼭짓점을 구하던 문제를 꼭짓점 (-2, 5)에서 p-q를 역산하도록 전환했다.",
    "primaryMethod": "원점 꼭짓점의 평행이동 결과 $(p, q)=(-2, 5)$에서 $p-q$를 계산한다.",
    "decisiveStep": "부호에 유의해 $-2-5=-7$을 구하는 단계",
    "crossConceptKeys": [
      "CC_QUADRATIC_TRANSLATION_VECTOR"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-049",
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION"
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3.0,
    "score": 3.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "x축 평행이동 포물선의 꼭짓점과 y절편으로 계수 구하기",
    "category": "이차함수",
    "tags": [
      "y=a(x-p)²의 그래프",
      "계수 구하기"
    ],
    "content": "다음 그림은 이차함수 $y=ax^2$의 그래프를 $x$축의 방향으로 평행이동하여 꼭짓점이 $(-4, 0)$이고 점 $(0, -8)$을 지나도록 그린 것이다. 상수 $a$의 값은? (3점)",
    "choices": [
      "$-2$",
      "$-\\dfrac{1}{2}$",
      "$-\\dfrac{1}{4}$",
      "$\\dfrac{1}{2}$",
      "$2$"
    ],
    "answer": "②",
    "solution": "꼭짓점이 $(-4, 0)$이므로 이차함수의 식을 $y = a(x + 4)^2$으로 놓을 수 있다.\n이 그래프가 점 $(0, -8)$을 지나므로\n$$-8 = a(0 + 4)^2 = 16a \\implies a = -\\dfrac{1}{2}$$\n따라서 정답은 ②이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "piecewise-polynomial-spike-v1",
      "planPath": "23_동산중_2학기_중간_중3_유사2_plans/q02-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "위로 볼록한 음수 계수 포물선으로 방향을 바꾸어 부호 판단을 포함시켰다.",
    "primaryMethod": "$y=a(x+4)^2$에 점 $(0, -8)$을 대입해 $a$를 구한다.",
    "decisiveStep": "꼭짓점 $(-4, 0)$에서 식 $y=a(x+4)^2$의 부호를 정확히 세우는 단계",
    "crossConceptKeys": [
      "CC_QUADRATIC_FUNCTIONS"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/23_동산중_2학기_중간_중3_유사2/q02-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-048",
    "problemTypeKey": "PT_H1_QUADRATIC_RECONSTRUCTION",
    "templateKey": null
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 4.0,
    "score": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "일반형 이차함수의 표준형 변환과 성질",
    "category": "이차함수",
    "tags": [
      "표준형 변환",
      "그래프의 성질"
    ],
    "content": "이차함수 $y=x^2-6x+5$의 그래프에 대한 설명으로 옳은 것은? (4점)",
    "choices": [
      "$x>3$일 때, $x$의 값이 증가하면 $y$의 값도 증가한다.",
      "꼭짓점의 좌표는 $(3, 5)$이다.",
      "위로 볼록한 포물선이다.",
      "직선 $x=-3$을 축으로 한다.",
      "$y=x^2$의 그래프를 $x$축으로 $-3$만큼, $y$축으로 $-4$만큼 평행이동한 것이다."
    ],
    "answer": "①",
    "solution": "$y = x^2 - 6x + 5 = (x^2 - 6x + 9 - 9) + 5 = (x - 3)^2 - 4$이다.\n따라서 이 그래프는 아래로 볼록하고 축은 $x=3$, 꼭짓점은 $(3, -4)$이며 $y=x^2$의 그래프를 $x$축으로 $3$만큼, $y$축으로 $-4$만큼 평행이동한 것이다.\n그러므로 $x > 3$일 때 $x$의 값이 증가하면 $y$의 값도 증가한다.\n따라서 정답은 ①이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "아래로 볼록한 일반형 y=x²-6x+5로 바꾸어 증가 구간을 판별하게 했다.",
    "primaryMethod": "표준형 $(x-3)^2-4$로 변형한 뒤 축, 꼭짓점, 볼록 방향, 증가 구간을 확인한다.",
    "decisiveStep": "아래로 볼록이므로 축 $x=3$ 오른쪽에서 증가함을 확인하는 단계",
    "crossConceptKeys": [
      "CC_QUADRATIC_GENERAL_FORM",
      "CC_PARABOLA_AXIS_SYMMETRY"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-051",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 4.0,
    "score": 4.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "꼭짓점과 y절편이 주어진 이차함수 계수 계산",
    "category": "이차함수",
    "tags": [
      "표준형",
      "계수 구하기"
    ],
    "content": "이차함수 $y=a(x-p)^2+q$의 그래프의 꼭짓점이 $(-2, -4)$이고 점 $(0, 4)$를 지날 때, $a-p+q$의 값은? (4점)",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "①",
    "solution": "꼭짓점이 $(-2, -4)$이므로 $p=-2$, $q=-4$이고 $y = a(x + 2)^2 - 4$이다.\n이 그래프가 점 $(0, 4)$를 지나므로\n$$4 = a(0 + 2)^2 - 4 = 4a - 4 \\implies 4a = 8 \\implies a = 2$$\n따라서 $a - p + q = 2 - (-2) + (-4) = 0$이다.\n따라서 정답은 ①이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "piecewise-polynomial-spike-v1",
      "planPath": "23_동산중_2학기_중간_중3_유사2_plans/q04-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제3사분면 꼭짓점 (-2, -4)와 양수 계수 a=2로 부호 연산을 점검한다.",
    "primaryMethod": "꼭짓점에서 $p, q$를 정하고 $(0, 4)$를 대입해 $a=2$를 구한 뒤 $a-p+q$를 계산한다.",
    "decisiveStep": "$p=-2$를 뺄 때 $-(-2)=+2$ 부호에 유의하는 단계",
    "crossConceptKeys": [
      "CC_QUADRATIC_GRAPH_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/23_동산중_2학기_중간_중3_유사2/q04-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-054",
    "problemTypeKey": "PT_H1_QUADRATIC_RECONSTRUCTION",
    "templateKey": null
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 4.0,
    "score": 4.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "x절편과 y절편이 주어진 이차함수 식 구하기",
    "category": "이차함수",
    "tags": [
      "x절편",
      "이차함수 식 세우기"
    ],
    "content": "다음 그림과 같이 $x$축과 두 점 $(-2, 0)$, $(4, 0)$에서 만나고 $y$절편이 $8$인 이차함수의 식을 $y=ax^2+bx+c$라 할 때, $a+b+c$의 값은? (4점)",
    "choices": [
      "$-9$",
      "$5$",
      "$7$",
      "$9$",
      "$11$"
    ],
    "answer": "④",
    "solution": "$x$축과 두 점 $(-2, 0)$, $(4, 0)$에서 만나므로 이차함수의 식을 $y = k(x + 2)(x - 4)$로 놓을 수 있다.\n$y$절편이 $8$이므로 $x=0, y=8$을 대입하면\n$$8 = k(2)(-4) = -8k \\implies k = -1$$\n따라서 $y = -(x + 2)(x - 4) = -(x^2 - 2x - 8) = -x^2 + 2x + 8$이므로 $a=-1, b=2, c=8$이다.\n그러므로 $a + b + c = -1 + 2 + 8 = 9$이다.\n따라서 정답은 ④이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "piecewise-polynomial-spike-v1",
      "planPath": "23_동산중_2학기_중간_중3_유사2_plans/q05-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수 최고차항(k=-1)이 나오도록 x절편 (-2,0), (4,0)과 y절편 8을 조합했다.",
    "primaryMethod": "$y=k(x+2)(x-4)$에 $(0, 8)$을 대입해 $k=-1$을 구한 뒤 전개한다.",
    "decisiveStep": "두 $x$절편으로 인수형 식을 세우고 $y$절편으로 $k=-1$을 결정하는 단계",
    "crossConceptKeys": [
      "CC_QUADRATIC_INTERCEPTS"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/23_동산중_2학기_중간_중3_유사2/q05-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-054",
    "problemTypeKey": "PT_H1_QUADRATIC_RECONSTRUCTION",
    "templateKey": null
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 4.0,
    "score": 4.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "포물선의 x절편과 y절편이 이루는 삼각형 넓이",
    "category": "이차함수",
    "tags": [
      "x절편",
      "도형의 넓이"
    ],
    "content": "이차함수 $y=x^2-2x-15$의 그래프가 $x$축과 만나는 두 점을 $A$, $B$, $y$축과 만나는 점을 $C$라 할 때, $\\triangle\\mathrm{ABC}$의 넓이는? (4점)",
    "choices": [
      "$15$",
      "$30$",
      "$45$",
      "$60$",
      "$75$"
    ],
    "answer": "④",
    "solution": "$y=0$을 대입하면 $x^2 - 2x - 15 = (x - 5)(x + 3) = 0$이므로 $x = 5$ 또는 $x = -3$이다.\n따라서 $\\overline{\\mathrm{AB}} = 5 - (-3) = 8$이다.\n$x=0$을 대입하면 $y = -15$이므로 점 $C(0, -15)$에서 $x$축까지의 거리(높이)는 $15$이다.\n따라서 $\\triangle\\mathrm{ABC}$의 넓이는 $\\dfrac{1}{2} \\times 8 \\times 15 = 60$이다.\n따라서 정답은 ④이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "아래로 볼록이며 y절편이 음수(-15)인 식을 주어 절댓값 높이 처리 능력을 확인한다.",
    "primaryMethod": "이차방정식으로 두 $x$절편 차 $\\overline{\\mathrm{AB}}=8$을 구하고 $y$절편 절댓값 $15$를 높이로 넓이를 구한다.",
    "decisiveStep": "음수 $y$절편 $-15$의 절댓값 $15$를 높이로 취하는 단계",
    "crossConceptKeys": [
      "CC_QUADRATIC_INTERCEPTS",
      "CC_TRIANGLE_AREA"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-047",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 4.0,
    "score": 4.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "그래프 개형과 함숫값 조건을 이용한 이차함수 계수 부호 판별",
    "category": "이차함수",
    "tags": [
      "이차함수의 그래프",
      "계수의 부호"
    ],
    "content": "이차함수 $y=ax^2+bx+c$의 그래프가 아래로 볼록하고, 축이 $y$축의 오른쪽에 있으며 $y$절편이 음수이다. 또 $x=1$일 때 $y < 0$, $x=-1$일 때 $y > 0$일 때, 다음 중 항상 옳은 것은? (4점)",
    "choices": [
      "$bc < 0$",
      "$a + b + c > 0$",
      "$ac > 0$",
      "$a < 0$",
      "$abc > 0$"
    ],
    "answer": "⑤",
    "solution": "그래프가 아래로 볼록하므로 $a > 0$이고, 축 $x = -\\dfrac{b}{2a}$가 $y$축의 오른쪽($x > 0$)에 있으므로 $a$와 $b$의 부호는 다르다. 즉, $b < 0$이다.\n$y$절편이 음수이므로 $c < 0$이다.\n따라서 $a > 0, b < 0, c < 0$이므로 $abc > 0$은 항상 옳다.\n한편 $x=1$에서 $y < 0$이므로 $a+b+c < 0$, $bc > 0$, $ac < 0$이므로 나머지 선지는 모두 거짓이다.\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "piecewise-polynomial-spike-v1",
      "planPath": "23_동산중_2학기_중간_중3_유사2_plans/q07-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "아래로 볼록(a>0), 축 오른쪽(b<0), 음수 y절편(c<0)으로 부호 조건을 전면 반전시켰다.",
    "primaryMethod": "볼록($a$), 축의 위치($b$), $y$절편($c$)으로 세 계수 부호를 결정한 뒤 함숫값 부호를 비교한다.",
    "decisiveStep": "축이 $y$축 오른쪽이므로 $a, b$가 서로 다른 부호($b<0$)임을 파악하는 단계",
    "crossConceptKeys": [
      "CC_QUADRATIC_GRAPH_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/23_동산중_2학기_중간_중3_유사2/q07-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-048",
    "problemTypeKey": "PT_H1_QUADRATIC_RECONSTRUCTION",
    "templateKey": null
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 3.0,
    "score": 3.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "직각삼각형에서 sin A와 빗변으로 tan A 구하기",
    "category": "삼각비",
    "tags": [
      "삼각비의 뜻",
      "피타고라스 정리"
    ],
    "content": "$\\angle\\mathrm{C}=90^\\circ$인 직각삼각형 $\\mathrm{ABC}$에서 $\\sin A=\\dfrac{1}{3}$, $\\overline{\\mathrm{AB}}=9\\,\\mathrm{cm}$일 때, $\\tan A$의 값은? (3점)",
    "choices": [
      "$\\dfrac{1}{4}$",
      "$\\dfrac{1}{3}$",
      "$\\dfrac{\\sqrt{2}}{4}$",
      "$\\dfrac{\\sqrt{2}}{2}$",
      "$\\dfrac{2\\sqrt{2}}{3}$"
    ],
    "answer": "③",
    "solution": "$\\sin A = \\dfrac{\\overline{\\mathrm{BC}}}{\\overline{\\mathrm{AB}}} = \\dfrac{1}{3}$이고 $\\overline{\\mathrm{AB}}=9\\,\\mathrm{cm}$이므로 $\\overline{\\mathrm{BC}} = 9 \\times \\dfrac{1}{3} = 3\\,\\mathrm{cm}$이다.\n피타고라스 정리에 의해 $\\overline{\\mathrm{AC}} = \\sqrt{9^2 - 3^2} = \\sqrt{81 - 9} = \\sqrt{72} = 6\\sqrt{2}\\,\\mathrm{cm}$이다.\n따라서 $\\tan A = \\dfrac{\\overline{\\mathrm{BC}}}{\\overline{\\mathrm{AC}}} = \\dfrac{3}{6\\sqrt{2}} = \\dfrac{1}{2\\sqrt{2}} = \\dfrac{\\sqrt{2}}{4}$이다.\n따라서 정답은 ③이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "cos A 대신 sin A=1/3과 빗변 9cm를 주어 유리화를 포함한 tan A를 구하게 했다.",
    "primaryMethod": "$\\overline{\\mathrm{BC}}=3$을 구하고 피타고라스 정리로 $\\overline{\\mathrm{AC}}=6\\sqrt{2}$를 구해 $\\tan A$를 계산한다.",
    "decisiveStep": "분모 $\\sqrt{2}$를 유리화하여 $\\frac{\\sqrt{2}}{4}$로 정리하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_RATIO_DEFINITIONS",
      "CC_RADICAL_GEOMETRIC_APPLICATION"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-056",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_BASIC_RELATION"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.0,
    "score": 4.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "직각삼각형 내부 수선에 의한 닮음각과 sin x cos x",
    "category": "삼각비",
    "tags": [
      "삼각비의 뜻",
      "직각삼각형의 닮음"
    ],
    "content": "다음 그림과 같이 $\\angle\\mathrm{C}=90^\\circ$, $\\overline{\\mathrm{BC}}=12$, $\\overline{\\mathrm{AC}}=5$인 직각삼각형 $\\mathrm{ABC}$에서 점 $D$는 $\\overline{\\mathrm{BC}}$의 내부에 있고 점 $E$는 빗변 $AB$ 위에 있으며 $\\overline{\\mathrm{DE}} \\perp \\overline{\\mathrm{AB}}$이다. $\\angle\\mathrm{BDE}=x$일 때, $\\sin x \\cos x$의 값은? (4점)",
    "choices": [
      "$\\dfrac{25}{169}$",
      "$\\dfrac{5}{17}$",
      "$\\dfrac{60}{169}$",
      "$\\dfrac{5}{13}$",
      "$\\dfrac{144}{169}$"
    ],
    "answer": "③",
    "solution": "$\\triangle\\mathrm{BDE} \\sim \\triangle\\mathrm{BAC}$(AA 닮음)이므로 $\\angle\\mathrm{BDE} = \\angle\\mathrm{A} = x$이다.\n직각삼각형 $\\mathrm{ABC}$에서 빗변의 길이는 $\\overline{\\mathrm{AB}} = \\sqrt{12^2 + 5^2} = 13$이다.\n따라서 $\\sin x = \\sin A = \\dfrac{12}{13}$, $\\cos x = \\cos A = \\dfrac{5}{13}$이므로\n$$\\sin x \\cos x = \\dfrac{12}{13} \\times \\dfrac{5}{13} = \\dfrac{60}{169}$$\n따라서 정답은 ③이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "23_동산중_2학기_중간_중3_유사2_plans/q09-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "5-12-13 직각삼각형으로 수치를 바꾸고 목표 식을 sin x cos x로 변경했다.",
    "primaryMethod": "닮음으로 $x=\\angle\\mathrm{A}$를 찾고 5-12-13 직각삼각형에서 $\\sin x \\cos x$를 계산한다.",
    "decisiveStep": "$\\angle\\mathrm{BDE}=\\angle\\mathrm{A}$임을 닮음으로 확인하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_RATIO_DEFINITIONS",
      "CC_TRIANGLE_SIMILARITY"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/23_동산중_2학기_중간_중3_유사2/q09-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-056",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_BASIC_RELATION"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.0,
    "score": 4.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "직각삼각형 꼭짓점에서 빗변에 내린 수선과 sin x + sin y",
    "category": "삼각비",
    "tags": [
      "삼각비의 뜻",
      "직각삼각형의 닮음"
    ],
    "content": "$\\overline{\\mathrm{AC}}=8$, $\\overline{\\mathrm{BC}}=15$, $\\angle\\mathrm{C}=90^\\circ$인 직각삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{CD}} \\perp \\overline{\\mathrm{AB}}$이고 $\\angle\\mathrm{ACD}=x$, $\\angle\\mathrm{DCB}=y$일 때, $\\sin x + \\sin y$의 값은? (4점)",
    "choices": [
      "$2$",
      "$\\dfrac{23}{17}$",
      "$\\dfrac{15}{17}$",
      "$\\dfrac{17}{23}$",
      "$\\dfrac{8}{17}$"
    ],
    "answer": "②",
    "solution": "$\\overline{\\mathrm{CD}} \\perp \\overline{\\mathrm{AB}}$이므로 $\\triangle\\mathrm{ACD}$에서 $\\angle\\mathrm{A} + x = 90^\\circ$이고, $\\triangle\\mathrm{ABC}$에서 $\\angle\\mathrm{A} + \\angle\\mathrm{B} = 90^\\circ$이므로 $x = \\angle\\mathrm{B}$이다.\n마찬가지로 $y = \\angle\\mathrm{A}$이다.\n직각삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{AB}} = \\sqrt{8^2 + 15^2} = 17$이므로\n$$\\sin x + \\sin y = \\sin B + \\sin A = \\dfrac{8}{17} + \\dfrac{15}{17} = \\dfrac{23}{17}$$\n따라서 정답은 ②이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "23_동산중_2학기_중간_중3_유사2_plans/q10-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "8-15-17 직각삼각형으로 바꾸어 유리수 분수 답 23/17이 나오도록 구성했다.",
    "primaryMethod": "닮음으로 $x=\\angle\\mathrm{B}, y=\\angle\\mathrm{A}$를 구하고 빗변 $17$을 이용해 합산한다.",
    "decisiveStep": "직각삼각형 분할에서 $x=\\angle\\mathrm{B}$, $y=\\angle\\mathrm{A}$임을 파악하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_RATIO_DEFINITIONS",
      "CC_TRIANGLE_SIMILARITY"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/23_동산중_2학기_중간_중3_유사2/q10-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-056",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_BASIC_RELATION"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.0,
    "score": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "특수각의 삼각비 사칙연산 판별",
    "category": "삼각비",
    "tags": [
      "특수각의 삼각비",
      "혼합 계산"
    ],
    "content": "다음 중 계산의 결과가 옳은 것은? (4점)",
    "choices": [
      "$\\sin 90^\\circ - \\cos 0^\\circ = 1$",
      "$2\\cos 60^\\circ + \\sin 0^\\circ = 2$",
      "$\\cos 30^\\circ - \\sin 60^\\circ = \\dfrac{\\sqrt{3}}{2}$",
      "$\\sin 45^\\circ \\times \\cos 45^\\circ + \\tan 30^\\circ \\times \\tan 60^\\circ = \\dfrac{3}{2}$",
      "$\\tan 45^\\circ \\div \\sin 30^\\circ = \\dfrac{1}{2}$"
    ],
    "answer": "④",
    "solution": "특수각의 삼각비 값을 각각 대입하면 다음과 같다.\n* $\\sin 45^\\circ \\times \\cos 45^\\circ + \\tan 30^\\circ \\times \\tan 60^\\circ = \\dfrac{\\sqrt{2}}{2} \\times \\dfrac{\\sqrt{2}}{2} + \\dfrac{\\sqrt{3}}{3} \\times \\sqrt{3} = \\dfrac{1}{2} + 1 = \\dfrac{3}{2}$ (참)\n* $\\cos 30^\\circ - \\sin 60^\\circ = \\dfrac{\\sqrt{3}}{2} - \\dfrac{\\sqrt{3}}{2} = 0$\n* $\\tan 45^\\circ \\div \\sin 30^\\circ = 1 \\div \\dfrac{1}{2} = 2$\n* $\\sin 90^\\circ - \\cos 0^\\circ = 1 - 1 = 0$\n* $2\\cos 60^\\circ + \\sin 0^\\circ = 2 \\times \\dfrac{1}{2} + 0 = 1$\n따라서 옳은 것은 ④이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "특수각 사칙연산 5개 선지를 모두 새로 구성했다.",
    "primaryMethod": "각 선지에 특수각의 삼각비 값을 대입하여 등식의 참·거짓을 판별한다.",
    "decisiveStep": "$\\frac{1}{2} + 1 = \\frac{3}{2}$ 계산을 확인하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_RATIO",
      "CC_ARITHMETIC_SIMPLIFICATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-058",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_SPECIAL_ANGLE"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.0,
    "score": 4.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "수선 분할된 삼각형의 변의 길이와 넓이 종합 판별",
    "category": "삼각비",
    "tags": [
      "특수각의 삼각비",
      "삼각형의 넓이"
    ],
    "content": "다음 그림과 같이 $\\overline{\\mathrm{AD}} \\perp \\overline{\\mathrm{BC}}$, $\\angle\\mathrm{ABD}=60^\\circ$, $\\angle\\mathrm{ACD}=45^\\circ$, $\\overline{\\mathrm{AD}}=6\\,\\mathrm{cm}$인 $\\triangle\\mathrm{ABC}$에 대하여 옳은 것을 모두 고른 것은? (4점)<br>ㄱ. $\\triangle\\mathrm{ACD}$는 직각이등변삼각형이다.<br>ㄴ. $\\overline{\\mathrm{BC}}=6+2\\sqrt{3}\\,\\mathrm{cm}$이다.<br>ㄷ. $\\overline{\\mathrm{AB}}=4\\sqrt{2}\\,\\mathrm{cm}$이다.<br>ㄹ. $\\triangle\\mathrm{ABC}$의 넓이는 $(18+3\\sqrt{3})\\,\\mathrm{cm}^2$이다.",
    "choices": [
      "ㄱ, ㄴ",
      "ㄴ, ㄹ",
      "ㄴ, ㄷ",
      "ㄱ, ㄷ",
      "ㄷ, ㄹ"
    ],
    "answer": "①",
    "solution": "$\\overline{\\mathrm{AD}} \\perp \\overline{\\mathrm{BC}}$이므로 $\\triangle\\mathrm{ABD}$, $\\triangle\\mathrm{ACD}$는 모두 직각삼각형이다.\n* ㄱ: $\\angle\\mathrm{ACD}=45^\\circ$이므로 $\\angle\\mathrm{CAD}=45^\\circ$, 즉 $\\triangle\\mathrm{ACD}$는 직각이등변삼각형이고 $\\overline{\\mathrm{CD}}=\\overline{\\mathrm{AD}}=6\\,\\mathrm{cm}$이다. (참)\n* ㄴ: 직각삼각형 $\\mathrm{ABD}$($\\angle\\mathrm{ABD}=60^\\circ$)에서 $\\overline{\\mathrm{BD}} = \\dfrac{6}{\\tan 60^\\circ} = 2\\sqrt{3}\\,\\mathrm{cm}$이므로 $\\overline{\\mathrm{BC}} = 6 + 2\\sqrt{3}\\,\\mathrm{cm}$이다. (참)\n* ㄷ: $\\overline{\\mathrm{AB}} = \\dfrac{6}{\\sin 60^\\circ} = 4\\sqrt{3}\\,\\mathrm{cm}$이므로 거짓이다.\n* ㄹ: $\\triangle\\mathrm{ABC}$의 넓이는 $\\dfrac{1}{2}(6 + 2\\sqrt{3}) \\times 6 = (18 + 6\\sqrt{3})\\,\\mathrm{cm}^2$이므로 거짓이다.\n따라서 옳은 것은 ①이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "23_동산중_2학기_중간_중3_유사2_plans/q12-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "60°와 45°의 위치를 맞바꾸어 BD=2√3, CD=6이 나오도록 재설계했다.",
    "primaryMethod": "$\\triangle\\mathrm{ACD}$($45^\\circ$)와 $\\triangle\\mathrm{ABD}$($60^\\circ$)의 변과 넓이를 각각 계산해 보기 진위를 판별한다.",
    "decisiveStep": "$\\overline{\\mathrm{BD}}=\\frac{6}{\\tan 60^\\circ}=2\\sqrt{3}$을 구해 $\\overline{\\mathrm{BC}}$와 넓이를 검증하는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES",
      "CC_ALTITUDE_SPLIT",
      "CC_TRIANGLE_AREA"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/23_동산중_2학기_중간_중3_유사2/q12-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-061",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": null
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 3.0,
    "score": 3.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "사분원에서 삼각비를 이용한 선분 길이 표현",
    "category": "삼각비",
    "tags": [
      "사분원",
      "삼각비의 뜻"
    ],
    "content": "다음 그림과 같이 반지름의 길이가 $4$인 사분원의 중심은 $A$이고 $B$는 호 위의 점이다. 점 $C$가 반지름 $AP$ 위에 있고 $\\angle\\mathrm{CAB}=x$($0^\\circ < x < 90^\\circ$)이고 $\\overline{\\mathrm{BC}} \\perp \\overline{\\mathrm{AP}}$일 때, 선분 $\\overline{\\mathrm{AC}}$의 길이를 나타낸 것은? (3점)",
    "choices": [
      "$4\\sin x$",
      "$\\dfrac{4}{\\cos x}$",
      "$4\\tan x$",
      "$\\dfrac{1}{4}\\cos x$",
      "$4\\cos x$"
    ],
    "answer": "⑤",
    "solution": "사분원의 중심이 $\\mathrm{A}$이므로 반지름 $\\overline{\\mathrm{AB}} = 4$이다.\n직각삼각형 $\\mathrm{ABC}$($\\angle\\mathrm{ACB}=90^\\circ$)에서 $\\cos x = \\dfrac{\\overline{\\mathrm{AC}}}{\\overline{\\mathrm{AB}}} = \\dfrac{\\overline{\\mathrm{AC}}}{4}$이므로\n$$\\overline{\\mathrm{AC}} = 4\\cos x$$\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "23_동산중_2학기_중간_중3_유사2_plans/q13-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반지름을 4로 바꾸고 외부 접선 DP 대신 내부 직각삼각형 밑변 AC(4cos x)를 묻도록 전환했다.",
    "primaryMethod": "사분원의 반지름 $\\overline{\\mathrm{AB}}=4$가 빗변인 직각삼각형 $\\mathrm{ABC}$에서 $\\cos x$를 적용한다.",
    "decisiveStep": "반지름 $\\overline{\\mathrm{AB}}=4$가 빗변임을 파악하는 단계",
    "crossConceptKeys": [
      "CC_UNIT_QUARTER_CIRCLE",
      "CC_TRIG_RATIO_DEFINITIONS"
    ],
    "conditionKeys": [
      "COND_ACUTE_ANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/23_동산중_2학기_중간_중3_유사2/q13-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-055",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_BASIC_RELATION"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.0,
    "score": 4.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "내각의 비로 각을 구해 삼각비 분수식 계산",
    "category": "삼각비",
    "tags": [
      "특수각의 삼각비",
      "내각의 비"
    ],
    "content": "삼각형의 세 내각의 크기의 비가 $1 : 2 : 3$이고 가장 큰 예각의 크기를 $B$라 할 때, $\\dfrac{\\tan B\\cos B + \\sin B}{\\cos B}$의 값은? (4점)",
    "choices": [
      "$\\dfrac{\\sqrt{3}}{2}$",
      "$\\sqrt{3}$",
      "$\\dfrac{3\\sqrt{3}}{2}$",
      "$3$",
      "$2\\sqrt{3}$"
    ],
    "answer": "⑤",
    "solution": "세 내각의 비의 합이 $1 + 2 + 3 = 6$이므로 세 내각의 크기는 각각 $30^\\circ, 60^\\circ, 90^\\circ$이다.\n가장 큰 예각의 크기는 $B = 60^\\circ$이다.\n$\\tan B \\cos B = \\sin B$이므로 주어진 식은\n$$\\dfrac{\\sin B + \\sin B}{\\cos B} = \\dfrac{2\\sin 60^\\circ}{\\cos 60^\\circ} = \\dfrac{2 \\times \\frac{\\sqrt{3}}{2}}{\\frac{1}{2}} = 2\\sqrt{3}$$\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "내각의 비 1:2:3에서 가장 큰 예각 B=60°를 선택해 분수식을 계산하도록 바꿨다.",
    "primaryMethod": "가장 큰 예각 $B=60^\\circ$를 구하고 $\\tan B\\cos B=\\sin B$ 관계를 이용해 식을 간단히 한다.",
    "decisiveStep": "가장 큰 각 $90^\\circ$가 아니라 가장 큰 예각 $60^\\circ$를 고르는 단계",
    "crossConceptKeys": [
      "CC_TRIG_RATIO",
      "CC_TRIANGLE_ANGLE_SUM"
    ],
    "conditionKeys": [
      "COND_ACUTE_ANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-058",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_SPECIAL_ANGLE"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 3.0,
    "score": 3.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "직각삼각형에서 대변이 주어질 때 나머지 두 변 표현",
    "category": "삼각비",
    "tags": [
      "삼각비로 변 표현"
    ],
    "content": "다음 그림과 같이 $\\angle\\mathrm{C}=90^\\circ$, $\\overline{\\mathrm{AC}}=8$, $\\angle\\mathrm{ABC}=54^\\circ$인 직각삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{AB}}=x$, $\\overline{\\mathrm{BC}}=y$일 때, $x$, $y$를 옳게 나타낸 것은? (3점)",
    "choices": [
      "$x=8\\cos 54^\\circ,\\ y=8\\sin 54^\\circ$",
      "$x=\\dfrac{8}{\\sin 54^\\circ},\\ y=\\dfrac{8}{\\tan 54^\\circ}$",
      "$x=\\dfrac{8}{\\sin 54^\\circ},\\ y=8\\cos 54^\\circ$",
      "$x=\\dfrac{8}{\\cos 54^\\circ},\\ y=8\\tan 54^\\circ$",
      "$x=8\\sin 54^\\circ,\\ y=8\\tan 54^\\circ$"
    ],
    "answer": "②",
    "solution": "$\\angle\\mathrm{B}=54^\\circ$를 기준으로 대변이 $\\overline{\\mathrm{AC}}=8$, 빗변이 $\\overline{\\mathrm{AB}}=x$, 이웃한 변이 $\\overline{\\mathrm{BC}}=y$이다.\n$\\sin 54^\\circ = \\dfrac{8}{x}$이므로 $x = \\dfrac{8}{\\sin 54^\\circ}$이고, $\\tan 54^\\circ = \\dfrac{8}{y}$이므로 $y = \\dfrac{8}{\\tan 54^\\circ}$이다.\n따라서 정답은 ②이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "23_동산중_2학기_중간_중3_유사2_plans/q15-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이웃변 BC 대신 대변 AC=8을 주고 빗변과 이웃변을 분수식(sin, tan)으로 나타내게 했다.",
    "primaryMethod": "$\\sin 54^\\circ=\\frac{8}{x}$, $\\tan 54^\\circ=\\frac{8}{y}$를 각각 $x, y$에 대하여 푼다.",
    "decisiveStep": "두 변 모두 분모에 위치하므로 나눗셈 형태가 됨을 확인하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_RATIO_DEFINITIONS"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/23_동산중_2학기_중간_중3_유사2/q15-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-059",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": "TPL_TRIG_APPLICATION_DIRECT_MEASURE"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.0,
    "score": 4.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "한 예각과 이웃변이 주어질 때 변·넓이 표현 판별",
    "category": "삼각비",
    "tags": [
      "삼각비로 변 표현",
      "삼각형의 넓이"
    ],
    "content": "$\\angle\\mathrm{C}=90^\\circ$인 직각삼각형 $\\mathrm{ABC}$에서 $\\angle\\mathrm{B}$의 크기와 $\\overline{\\mathrm{BC}}=a$를 알고 있을 때, 다음 중 옳은 것만을 있는 대로 고른 것은? (4점)<br>ㄱ. $\\overline{\\mathrm{AC}} = a\\tan B$<br>ㄴ. $\\overline{\\mathrm{AB}} = a\\cos B$<br>ㄷ. $\\triangle\\mathrm{ABC}$의 넓이는 $\\dfrac{1}{2}a^2\\tan B$이다.<br>ㄹ. $\\overline{\\mathrm{AC}} = a\\sin B$",
    "choices": [
      "ㄴ, ㄹ",
      "ㄱ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄷ"
    ],
    "answer": "④",
    "solution": "$\\angle\\mathrm{C}=90^\\circ$이고 $\\overline{\\mathrm{BC}}=a$는 $\\angle\\mathrm{B}$에 이웃한 변이므로\n$\\tan B = \\dfrac{\\overline{\\mathrm{AC}}}{a} \\implies \\overline{\\mathrm{AC}} = a\\tan B$ (ㄱ 참, ㄹ 거짓),\n$\\cos B = \\dfrac{a}{\\overline{\\mathrm{AB}}} \\implies \\overline{\\mathrm{AB}} = \\dfrac{a}{\\cos B}$ (ㄴ 거짓)이다.\n따라서 $\\triangle\\mathrm{ABC}$의 넓이는 $\\dfrac{1}{2} \\times \\overline{\\mathrm{BC}} \\times \\overline{\\mathrm{AC}} = \\dfrac{1}{2} \\times a \\times a\\tan B = \\dfrac{1}{2}a^2\\tan B$이다. (ㄷ 참)\n따라서 옳은 것은 ④이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "빗변 AB=c 대신 이웃변 BC=a와 ∠B를 준 조건으로 바꾸어 변과 넓이 표현을 판별하게 했다.",
    "primaryMethod": "이웃변 $a$와 $\\angle\\mathrm{B}$를 기준으로 $\\overline{\\mathrm{AC}}, \\overline{\\mathrm{AB}}$ 및 넓이 식을 각각 유도한다.",
    "decisiveStep": "넓이 식에 $\\overline{\\mathrm{AC}}=a\\tan B$를 대입해 $\\frac{1}{2}a^2\\tan B$를 확인하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_RATIO_DEFINITIONS",
      "CC_TRIANGLE_AREA"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-061",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": null
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.0,
    "score": 4.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "예각삼각형과 둔각삼각형의 넓이 공식 적용",
    "category": "삼각비",
    "tags": [
      "삼각형의 넓이",
      "특수각의 삼각비"
    ],
    "content": "다음 두 삼각형 ㄱ, ㄴ의 넓이를 옳게 짝지은 것은? (4점)<br>ㄱ. 두 변의 길이가 $4$, $7$이고 그 끼인각의 크기가 $30^\\circ$인 삼각형<br>ㄴ. 두 변의 길이가 $6$, $5\\sqrt{2}$이고 그 끼인각의 크기가 $135^\\circ$인 삼각형",
    "choices": [
      "ㄱ: $7$, ㄴ: $15$",
      "ㄱ: $7\\sqrt{3}$, ㄴ: $30$",
      "ㄱ: $7\\sqrt{3}$, ㄴ: $15$",
      "ㄱ: $7$, ㄴ: $15\\sqrt{2}$",
      "ㄱ: $14$, ㄴ: $15$"
    ],
    "answer": "①",
    "solution": "* ㄱ의 넓이: $\\dfrac{1}{2} \\times 4 \\times 7 \\times \\sin 30^\\circ = 14 \\times \\dfrac{1}{2} = 7$\n* ㄴ의 넓이: $\\dfrac{1}{2} \\times 6 \\times 5\\sqrt{2} \\times \\sin(180^\\circ - 135^\\circ) = 15\\sqrt{2} \\times \\dfrac{\\sqrt{2}}{2} = 15$\n따라서 옳게 짝지은 것은 ①이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "끼인각 30°와 135°, 변 길이 (4,7)과 (6,5√2)로 수치를 변경했다.",
    "primaryMethod": "예각($\\sin 30^\\circ$)과 둔각($\\sin 45^\\circ$) 삼각형 넓이 공식을 각각 적용한다.",
    "decisiveStep": "둔각 $135^\\circ$에 대해 $\\sin(180^\\circ-135^\\circ)=\\sin 45^\\circ$를 적용하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_TRIANGLE_AREA",
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-061",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": null
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 3.0,
    "score": 3.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "삼각비를 이용한 두 지점 사이의 거리 측량",
    "category": "삼각비",
    "tags": [
      "측량과 삼각비",
      "거리 구하기"
    ],
    "content": "두 지점 $\\mathrm{A}$, $\\mathrm{B}$ 사이의 거리를 구하기 위하여 $\\mathrm{A}$ 지점에서 $90\\,\\mathrm{m}$ 떨어진 곳에 $\\angle\\mathrm{BAC}=90^\\circ$가 되도록 $\\mathrm{C}$ 지점을 정하였다. $\\angle\\mathrm{ACB}=60^\\circ$일 때, 두 지점 $\\mathrm{A}$, $\\mathrm{B}$ 사이의 거리는? (단위: $\\mathrm{m}$) (3점)",
    "choices": [
      "$180$",
      "$90\\sqrt{3}$",
      "$90$",
      "$45\\sqrt{3}$",
      "$30\\sqrt{3}$"
    ],
    "answer": "②",
    "solution": "직각삼각형 $\\mathrm{ABC}$($\\angle\\mathrm{BAC}=90^\\circ$)에서 $\\overline{\\mathrm{AC}}=90\\,\\mathrm{m}$, $\\angle\\mathrm{ACB}=60^\\circ$이므로\n$$\\overline{\\mathrm{AB}} = \\overline{\\mathrm{AC}}\\tan 60^\\circ = 90\\sqrt{3}\\,\\mathrm{m}$$\n따라서 정답은 ②이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "23_동산중_2학기_중간_중3_유사2_plans/q18-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각도를 30°에서 60°로, 거리를 90m로 바꾸어 tan 60° 계산을 확인한다.",
    "primaryMethod": "$\\tan 60^\\circ = \\frac{\\overline{\\mathrm{AB}}}{90}$에서 $\\overline{\\mathrm{AB}}=90\\sqrt{3}$을 구한다.",
    "decisiveStep": "$\\tan 60^\\circ=\\sqrt{3}$을 곱하는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/23_동산중_2학기_중간_중3_유사2/q18-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-063",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": null
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 3.0,
    "score": 3.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "두 대각선과 교각이 주어진 평행사변형의 넓이",
    "category": "삼각비",
    "tags": [
      "사각형의 넓이",
      "평행사변형"
    ],
    "content": "평행사변형 $\\mathrm{ABCD}$의 두 대각선의 교점이 $\\mathrm{O}$이고 $\\overline{\\mathrm{BO}}=5\\,\\mathrm{cm}$, $\\overline{\\mathrm{CO}}=7\\,\\mathrm{cm}$이며 두 대각선이 이루는 각의 크기가 $120^\\circ$일 때, 평행사변형 $\\mathrm{ABCD}$의 넓이는 몇 $\\mathrm{cm}^2$인가? (3점)",
    "choices": [
      "$35$",
      "$50$",
      "$35\\sqrt{3}$",
      "$70$",
      "$70\\sqrt{3}$"
    ],
    "answer": "③",
    "solution": "평행사변형의 두 대각선은 서로 다른 것을 이등분하므로 $\\overline{\\mathrm{AC}} = 2\\overline{\\mathrm{CO}} = 14\\,\\mathrm{cm}$, $\\overline{\\mathrm{BD}} = 2\\overline{\\mathrm{BO}} = 10\\,\\mathrm{cm}$이다.\n두 대각선이 이루는 각이 $120^\\circ$이므로 그 예각은 $180^\\circ - 120^\\circ = 60^\\circ$이다.\n따라서 평행사변형 $\\mathrm{ABCD}$의 넓이는\n$$\\dfrac{1}{2} \\times 14 \\times 10 \\times \\sin 60^\\circ = 70 \\times \\dfrac{\\sqrt{3}}{2} = 35\\sqrt{3}\\,\\mathrm{cm}^2$$\n따라서 정답은 ③이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "교각을 150°에서 120°로 바꾸고 반대각선 길이를 (5, 7)로 변경했다.",
    "primaryMethod": "반대각선을 2배해 $\\overline{\\mathrm{AC}}=14, \\overline{\\mathrm{BD}}=10$을 구하고 사각형 대각선 넓이 공식을 적용한다.",
    "decisiveStep": "둔각 $120^\\circ$에 대해 $\\sin 60^\\circ=\\frac{\\sqrt{3}}{2}$를 적용하는 단계",
    "crossConceptKeys": [
      "CC_PARALLELOGRAM_DIAGONALS",
      "CC_QUADRILATERAL_DIAGONAL_AREA"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-062",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": null
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 3.0,
    "score": 3.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "사각형의 넓이 조건으로 대각선 길이 역산",
    "category": "삼각비",
    "tags": [
      "사각형의 넓이",
      "대각선"
    ],
    "content": "두 대각선이 이루는 각의 크기가 $45^\\circ$이고 $\\overline{\\mathrm{AC}}=8\\,\\mathrm{cm}$, $\\overline{\\mathrm{BD}}=x\\,\\mathrm{cm}$인 사각형 $\\mathrm{ABCD}$의 넓이가 $24\\sqrt{2}\\,\\mathrm{cm}^2$일 때, $x$의 값은? (3점)",
    "choices": [
      "$6$",
      "$12$",
      "$8\\sqrt{3}$",
      "$12\\sqrt{2}$",
      "$24$"
    ],
    "answer": "②",
    "solution": "두 대각선의 길이가 $8\\,\\mathrm{cm}$, $x\\,\\mathrm{cm}$이고 이루는 각이 $45^\\circ$인 사각형의 넓이는\n$$\\dfrac{1}{2} \\times 8 \\times x \\times \\sin 45^\\circ = 24\\sqrt{2}$$\n$$4x \\times \\dfrac{\\sqrt{2}}{2} = 24\\sqrt{2} \\implies 2\\sqrt{2}x = 24\\sqrt{2} \\implies x = 12$$\n따라서 정답은 ②이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대각선 교각을 60°에서 45°로, 넓이를 24√2 cm²로 변경했다.",
    "primaryMethod": "$\\frac{1}{2} \\cdot 8 \\cdot x \\cdot \\sin 45^\\circ = 24\\sqrt{2}$ 방정식을 풀어 $x$를 구한다.",
    "decisiveStep": "$\\sin 45^\\circ=\\frac{\\sqrt{2}}{2}$를 대입해 $\\sqrt{2}$를 약분하는 단계",
    "crossConceptKeys": [
      "CC_QUADRILATERAL_DIAGONAL_AREA",
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-062",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": null
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 4.0,
    "score": 4.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "눈높이와 올려본각을 이용한 건물의 높이",
    "category": "삼각비",
    "tags": [
      "실생활 활용",
      "삼각비의 값"
    ],
    "content": "다음 그림과 같이 건물에서 $20\\,\\mathrm{m}$ 떨어진 지점에서 재민이가 건물의 꼭대기를 올려본 각의 크기가 $48^\\circ$이다. 재민이의 눈높이가 $1.5\\,\\mathrm{m}$일 때 건물의 높이는? (단, $\\sin 48^\\circ=0.74$, $\\cos 48^\\circ=0.67$, $\\tan 48^\\circ=1.11$로 계산한다. 단위: $\\mathrm{m}$) (4점)",
    "choices": [
      "$14.8$",
      "$16.3$",
      "$20.7$",
      "$22.2$",
      "$23.7$"
    ],
    "answer": "⑤",
    "solution": "눈높이에서 건물 꼭대기까지의 높이 차는 $20 \\times \\tan 48^\\circ = 20 \\times 1.11 = 22.2\\,\\mathrm{m}$이다.\n여기에 눈높이 $1.5\\,\\mathrm{m}$를 더하면 건물의 높이는 $22.2 + 1.5 = 23.7\\,\\mathrm{m}$이다.\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "23_동산중_2학기_중간_중3_유사2_plans/q21-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "거리 20m, 각도 48°, 눈높이 1.5m로 수치를 변경했다.",
    "primaryMethod": "$20\\tan 48^\\circ$에 눈높이 $1.5\\,\\mathrm{m}$를 더한다.",
    "decisiveStep": "세 값 중 $\\tan 48^\\circ=1.11$을 선택하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_TABLE"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/23_동산중_2학기_중간_중3_유사2/q21-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-064",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": null
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 5.0,
    "score": 5.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "정사각형 회전 시 겹치는 부분의 넓이",
    "category": "삼각비",
    "tags": [
      "정사각형 회전",
      "특수각의 삼각비",
      "사각형의 넓이"
    ],
    "content": "다음 그림과 같이 한 변의 길이가 $4\\sqrt{3}\\,\\mathrm{cm}$인 정사각형 $\\mathrm{ABCD}$를 꼭짓점 $\\mathrm{A}$를 중심으로 $30^\\circ$만큼 반시계 방향으로 회전시켜 정사각형 $\\mathrm{AEFG}$을 만들었다. 두 정사각형이 겹치는 부분의 넓이는? (단위: $\\mathrm{cm}^2$) (5점)",
    "choices": [
      "$8\\sqrt{3}$",
      "$24$",
      "$16\\sqrt{3}$",
      "$18\\sqrt{3}$",
      "$24\\sqrt{3}$"
    ],
    "answer": "③",
    "solution": "원래 변 $\\overline{\\mathrm{DC}}$와 회전된 변 $\\overline{\\mathrm{EF}}$의 교점을 $X$라 하면 겹치는 부분은 사각형 $\\mathrm{ADXE}$이다.\n보조선 $\\overline{\\mathrm{AX}}$를 그으면 $\\angle\\mathrm{ADX}=\\angle\\mathrm{AEX}=90^\\circ$, $\\overline{\\mathrm{AD}}=\\overline{\\mathrm{AE}}=4\\sqrt{3}\\,\\mathrm{cm}$, $\\overline{\\mathrm{AX}}$는 공통이므로 $\\triangle\\mathrm{ADX} \\equiv \\triangle\\mathrm{AEX}$(RHS 합동)이다.\n$\\angle\\mathrm{DAE}=90^\\circ - 30^\\circ = 60^\\circ$이므로 $\\angle\\mathrm{DAX} = \\angle\\mathrm{EAX} = 30^\\circ$이다.\n직각삼각형 $\\mathrm{ADX}$에서 $\\overline{\\mathrm{DX}} = 4\\sqrt{3}\\tan 30^\\circ = 4\\sqrt{3} \\times \\dfrac{\\sqrt{3}}{3} = 4\\,\\mathrm{cm}$이다.\n따라서 겹치는 사각형 $\\mathrm{ADXE}$의 넓이는\n$$2 \\times \\left(\\dfrac{1}{2} \\times 4\\sqrt{3} \\times 4\\right) = 16\\sqrt{3}\\,\\mathrm{cm}^2$$\n따라서 정답은 ③이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "23_동산중_2학기_중간_중3_유사2_plans/q22-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "한 변 길이를 무리수 4√3 cm로 설정해 DX가 정수 4cm가 되도록 수치를 재구성했다.",
    "primaryMethod": "보조선 $\\overline{\\mathrm{AX}}$로 RHS 합동을 밝혀 $\\angle\\mathrm{DAX}=30^\\circ$를 얻고 넓이를 2배한다.",
    "decisiveStep": "$\\triangle\\mathrm{ADX} \\equiv \\triangle\\mathrm{AEX}$(RHS 합동)로 $\\angle\\mathrm{DAX}=30^\\circ$를 구하는 단계",
    "crossConceptKeys": [
      "CC_TRIANGLE_CONGRUENCE",
      "CC_SPECIAL_ANGLES",
      "CC_TRIANGLE_AREA"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/23_동산중_2학기_중간_중3_유사2/q22-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-062",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": null
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "서술형 1",
    "sourceOrdinal": 23,
    "points": 7.0,
    "score": 7.0,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "일반형 이차함수의 축과 꼭짓점 좌표 구하기",
    "category": "이차함수",
    "tags": [
      "표준형 변환",
      "축과 꼭짓점",
      "서술형"
    ],
    "content": "[서술형 1] 이차함수 $y=-2x^2-12x-11$의 그래프의 축의 방정식이 $x=a$이고 꼭짓점의 좌표가 $(b, c)$일 때, $a+b+c$의 값을 구하여라. (7점)",
    "choices": [],
    "answer": "$1$",
    "solution": "이차함수 식을 완전제곱식으로 고치면\n$$y = -2(x^2 + 6x) - 11 = -2(x^2 + 6x + 9 - 9) - 11 = -2(x + 3)^2 + 18 - 11 = -2(x + 3)^2 + 7$$\n따라서 축의 방정식은 $x = -3$이므로 $a = -3$이고, 꼭짓점의 좌표는 $(-3, 7)$이므로 $b = -3$, $c = 7$이다.\n그러므로 $a + b + c = -3 + (-3) + 7 = 1$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수 이차항 계수 -2를 묶어 내는 표준형 변환으로 부호 실수 여부를 확인한다.",
    "primaryMethod": "이차항 계수 $-2$로 묶어 표준형 $-2(x+3)^2+7$을 구한 뒤 $a, b, c$를 합산한다.",
    "decisiveStep": "$-2(-9) = +18$ 부호 처리에 유의해 상수항 $+7$을 구하는 단계",
    "crossConceptKeys": [
      "CC_COMPLETING_THE_SQUARE",
      "CC_PARABOLA_AXIS_SYMMETRY"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-051",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 24,
    "sourceQid": "24",
    "sourceQuestionNo": "24",
    "displayNo": "서술형 2",
    "sourceOrdinal": 24,
    "points": 7.0,
    "score": 7.0,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "특수각 직각삼각형에서 중선 길이 구하기",
    "category": "삼각비",
    "tags": [
      "특수각의 삼각비",
      "피타고라스 정리",
      "서술형"
    ],
    "content": "[서술형 2] 다음 그림과 같이 $\\angle\\mathrm{C}=90^\\circ$, $\\angle\\mathrm{A}=30^\\circ$, $\\overline{\\mathrm{AB}}=12$인 직각삼각형 $\\mathrm{ABC}$에서 점 $D$가 변 $\\mathrm{AC}$의 중점일 때, $\\overline{\\mathrm{BD}}$의 길이를 구하여라. (7점)",
    "choices": [],
    "answer": "$3\\sqrt{7}$",
    "solution": "직각삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{AB}}=12$는 빗변이고 $\\angle\\mathrm{A}=30^\\circ$이므로\n$$\\overline{\\mathrm{BC}} = 12\\sin 30^\\circ = 12 \\times \\dfrac{1}{2} = 6, \\qquad \\overline{\\mathrm{AC}} = 12\\cos 30^\\circ = 12 \\times \\dfrac{\\sqrt{3}}{2} = 6\\sqrt{3}$$\n점 $D$는 $\\overline{\\mathrm{AC}}$의 중점이므로 $\\overline{\\mathrm{CD}} = \\dfrac{1}{2}\\overline{\\mathrm{AC}} = 3\\sqrt{3}$이다.\n직각삼각형 $\\mathrm{BCD}$에서 피타고라스 정리에 의해\n$$\\overline{\\mathrm{BD}} = \\sqrt{\\overline{\\mathrm{BC}}^2 + \\overline{\\mathrm{CD}}^2} = \\sqrt{6^2 + (3\\sqrt{3})^2} = \\sqrt{36 + 27} = \\sqrt{63} = 3\\sqrt{7}$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "23_동산중_2학기_중간_중3_유사2_plans/q24-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각도를 60°에서 30°로, AB=12로 바꾸어 중점 변 CD가 무리수 3√3이 되도록 변형했다.",
    "primaryMethod": "$30^\\circ$ 삼각비로 $\\overline{\\mathrm{BC}}, \\overline{\\mathrm{AC}}$를 구한 뒤 중선 $\\overline{\\mathrm{BD}}$에 피타고라스 정리를 적용한다.",
    "decisiveStep": "$\\overline{\\mathrm{CD}}=3\\sqrt{3}$을 제곱해 $\\sqrt{36+27}=3\\sqrt{7}$을 구하는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES",
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/23_동산중_2학기_중간_중3_유사2/q24-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-066",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": "TPL_TRIG_APPLICATION_CHAINED_MEASURE"
  },
  {
    "id": 25,
    "sourceQid": "25",
    "sourceQuestionNo": "25",
    "displayNo": "서술형 3",
    "sourceOrdinal": 25,
    "points": 6.0,
    "score": 6.0,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "겹쳐진 두 직각삼각형의 공통 부분 넓이",
    "category": "삼각비",
    "tags": [
      "특수각의 삼각비",
      "삼각형의 넓이",
      "서술형"
    ],
    "content": "[서술형 3] 다음 그림과 같이 두 직각삼각형 $\\mathrm{ABC}$($\\angle\\mathrm{ABC}=90^\\circ$, $\\angle\\mathrm{ACB}=60^\\circ$)와 $\\mathrm{ADE}$($\\angle\\mathrm{ADE}=90^\\circ$, $\\angle\\mathrm{AED}=45^\\circ$)가 겹쳐져 있다. 점 $D$는 선분 $AB$ 위에 있고, 두 선분 $\\mathrm{AC}$와 $\\mathrm{DE}$의 교점을 $F$라 한다. $\\overline{\\mathrm{AE}}=\\overline{\\mathrm{AC}}=5\\,\\mathrm{cm}$일 때, 겹쳐진 부분인 $\\triangle\\mathrm{ADF}$의 넓이를 구하여라. (6점)",
    "choices": [],
    "answer": "$\\dfrac{25\\sqrt{3}}{12}\\,\\mathrm{cm}^2$",
    "solution": "직각삼각형 $\\mathrm{ADE}$($\\angle\\mathrm{ADE}=90^\\circ$, $\\angle\\mathrm{AED}=45^\\circ$)에서 $\\overline{\\mathrm{AE}}=5\\,\\mathrm{cm}$이므로\n$$\\overline{\\mathrm{AD}} = 5\\sin 45^\\circ = \\dfrac{5\\sqrt{2}}{2}\\,\\mathrm{cm}$$\n직각삼각형 $\\mathrm{ABC}$에서 $\\angle\\mathrm{ACB}=60^\\circ$이므로 $\\angle\\mathrm{BAC} = 90^\\circ - 60^\\circ = 30^\\circ$이다.\n따라서 직각삼각형 $\\mathrm{ADF}$에서\n$$\\overline{\\mathrm{DF}} = \\overline{\\mathrm{AD}}\\tan 30^\\circ = \\dfrac{5\\sqrt{2}}{2} \\times \\dfrac{\\sqrt{3}}{3} = \\dfrac{5\\sqrt{6}}{6}\\,\\mathrm{cm}$$\n그러므로 $\\triangle\\mathrm{ADF}$의 넓이는\n$$\\dfrac{1}{2} \\times \\overline{\\mathrm{AD}} \\times \\overline{\\mathrm{DF}} = \\dfrac{1}{2} \\times \\dfrac{5\\sqrt{2}}{2} \\times \\dfrac{5\\sqrt{6}}{6} = \\dfrac{25\\sqrt{12}}{24} = \\dfrac{50\\sqrt{3}}{24} = \\dfrac{25\\sqrt{3}}{12}\\,\\mathrm{cm}^2$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "23_동산중_2학기_중간_중3_유사2_plans/q25-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "빗변 길이를 홀수 5cm로 설정해 무리수 분수 곱셈과 약분 정리를 확인한다.",
    "primaryMethod": "$\\overline{\\mathrm{AD}}=\\frac{5\\sqrt{2}}{2}$를 구하고 $\\angle\\mathrm{DAF}=30^\\circ$로 $\\overline{\\mathrm{DF}}$를 구해 넓이를 계산한다.",
    "decisiveStep": "$\\frac{25\\sqrt{12}}{24}=\\frac{25\\sqrt{3}}{12}$로 기약분수 정리하는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES",
      "CC_TRIANGLE_AREA"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/23_동산중_2학기_중간_중3_유사2/q25-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-061",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": null
  }
];
