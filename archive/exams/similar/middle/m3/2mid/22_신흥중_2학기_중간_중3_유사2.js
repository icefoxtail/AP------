window.examTitle = "22_신흥중_2학기_중간_중3_유사2";
window.examDisplayTitle = "2022 신흥중 2학기 중간고사 중3 수학 유사2";
window.examMeta = {
  "stem": "22_신흥중_2학기_중간_중3_유사2",
  "sourceArchiveFile": "original/middle/m3/2mid/22_신흥중_2학기_중간_중3_수학.js",
  "examFolder": "2mid",
  "grade": "중3",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 22,
  "totalScore": 100.0,
  "ans_seq": [
    1,
    2,
    2,
    5,
    2,
    1,
    4,
    3,
    1,
    5,
    5,
    4,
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
    "conceptClusterKey": "이차함수 y=ax^2 그래프의 폭과 증감 성질",
    "category": "이차함수 그래프의 성질",
    "tags": [
      "이차함수의 그래프",
      "성질 판별"
    ],
    "content": "다음 중 이차함수 $y = \\dfrac{1}{2}x^2$의 그래프에 대한 설명으로 옳지 않은 것은? (4점)",
    "choices": [
      "이차함수 $y = 2x^2$의 그래프보다 폭이 좁다.",
      "원점을 꼭짓점으로 한다.",
      "$y$축에 대하여 대칭이다.",
      "이차함수 $y = -\\dfrac{1}{2}x^2$의 그래프와 $x$축에 대하여 대칭이다.",
      "$x < 0$일 때, $x$의 값이 증가하면 $y$의 값은 감소한다."
    ],
    "answer": "①",
    "solution": "이차함수 $y = \\dfrac{1}{2}x^2$의 그래프는 원점을 꼭짓점으로 하고 $y$축에 대하여 대칭이며, 아래로 볼록하다.\n$x^2$의 계수의 부호가 반대이고 절댓값이 같으므로 $y = -\\dfrac{1}{2}x^2$의 그래프와 $x$축에 대하여 대칭이다.\n또한 $x < 0$일 때 $x$의 값이 증가하면 $y$의 값은 감소한다.\n한편 $\\left|\\dfrac{1}{2}\\right| < |2|$이므로 $y = \\dfrac{1}{2}x^2$의 그래프는 $y = 2x^2$의 그래프보다 폭이 넓다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "양의 분수 계수 그래프의 폭 비교와 증감 성질을 단일 선지로 판별하게 했다.",
    "primaryMethod": "꼭짓점, 대칭성, 증감, 계수의 절댓값에 따른 폭을 차례로 확인한다.",
    "decisiveStep": "$|\\frac{1}{2}| < |2|$이므로 폭이 좁은 것이 아니라 넓음을 판별하는 단계",
    "crossConceptKeys": [
      "CC_QF_GRAPH_BASIC",
      "CC_QF_WIDTH"
    ],
    "conditionKeys": [
      "COND_NONE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-045",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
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
    "conceptClusterKey": "y축 평행이동 식에서 두 점 대입으로 미지수 구하기",
    "category": "이차함수의 평행이동",
    "tags": [
      "y축 평행이동",
      "미지수 구하기"
    ],
    "content": "이차함수 $y = ax^2$의 그래프를 $y$축의 방향으로 $-3$만큼 평행이동하면 두 점 $(2, 5)$와 $(-4, k)$를 지날 때, $a + k$의 값은? (4점)",
    "choices": [
      "$29$",
      "$31$",
      "$33$",
      "$35$",
      "$37$"
    ],
    "answer": "②",
    "solution": "$y = ax^2$의 그래프를 $y$축의 방향으로 $-3$만큼 평행이동한 식은\n$$y = ax^2 - 3$$\n이 그래프가 점 $(2, 5)$를 지나므로 대입하면 $5 = 4a - 3 \\implies 4a = 8 \\implies a = 2$이다.\n따라서 식은 $y = 2x^2 - 3$이고, 점 $(-4, k)$를 대입하면\n$$k = 2 \\times (-4)^2 - 3 = 32 - 3 = 29$$\n그러므로 $a + k = 2 + 29 = 31$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "a를 구한 뒤 두 번째 점 (-4, k)까지 이어서 구하도록 2단계로 확장했다.",
    "primaryMethod": "$y = ax^2 - 3$에 $(2, 5)$를 대입해 $a$를 구한 뒤 $(-4, k)$를 대입해 $k$를 구한다.",
    "decisiveStep": "$a=2$를 구한 후 $k = 2(-4)^2 - 3 = 29$를 계산하는 단계",
    "crossConceptKeys": [
      "CC_QF_TRANSLATION"
    ],
    "conditionKeys": [
      "COND_NONE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-049",
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION"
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "표준형 식에서 꼭짓점·y절편·볼록성 판별",
    "category": "이차함수 그래프 읽기",
    "tags": [
      "표준형",
      "꼭짓점",
      "y절편"
    ],
    "content": "다음 중 이차함수 $y = -\\dfrac{1}{2}(x+2)^2 + 5$의 그래프에 대한 설명으로 옳은 것은? (4점)",
    "choices": [
      "꼭짓점이 $(-2, 5)$이고 $y$절편이 $7$이며 위로 볼록한 포물선",
      "꼭짓점이 $(-2, 5)$이고 $y$절편이 $3$이며 위로 볼록한 포물선",
      "꼭짓점이 $(2, -5)$이고 $y$절편이 $-3$이며 아래로 볼록한 포물선",
      "꼭짓점이 $(-2, -5)$이고 $y$절편이 $3$이며 아래로 볼록한 포물선",
      "꼭짓점이 $(2, 5)$이고 $y$절편이 $3$이며 위로 볼록한 포물선"
    ],
    "answer": "②",
    "solution": "이차함수 $y = -\\dfrac{1}{2}(x+2)^2 + 5$에서 $x^2$의 계수가 $-\\dfrac{1}{2} < 0$이므로 위로 볼록한 포물선이다.\n꼭짓점의 좌표는 $(-2, 5)$이고, $x = 0$을 대입하면\n$$y = -\\dfrac{1}{2}(0+2)^2 + 5 = -2 + 5 = 3$$\n이므로 $y$절편은 $3$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수 계수와 x+2 꼴의 표준형에서 꼭짓점과 y절편을 구별하게 했다.",
    "primaryMethod": "표준형에서 꼭짓점 $(-2, 5)$와 $a < 0$을 읽고 $x=0$을 대입해 $y$절편을 구한다.",
    "decisiveStep": "$x=0$ 대입 시 $-\\frac{1}{2}(4)+5 = 3$으로 $y$절편을 구하는 단계",
    "crossConceptKeys": [
      "CC_QF_STANDARD_FORM"
    ],
    "conditionKeys": [
      "COND_NONE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-050",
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
    "conceptClusterKey": "그래프의 꼭짓점과 y절편으로 표준형 계수 결정",
    "category": "이차함수 그래프에서 식 결정",
    "tags": [
      "그래프 해석",
      "이차함수의 식"
    ],
    "content": "이차함수 $y = a(x+p)^2 + q$의 그래프가 그림과 같이 꼭짓점이 $P(3,-4)$이고 점 $Q(0,2)$를 지날 때, 세 수 $a, p, q$에 대하여 $apq$의 값은? (4점)",
    "choices": [
      "$-8$",
      "$-\\dfrac{8}{3}$",
      "$0$",
      "$\\dfrac{8}{3}$",
      "$8$"
    ],
    "answer": "⑤",
    "solution": "그림에서 포물선의 꼭짓점이 $(3, -4)$이므로 $y = a(x-3)^2 - 4$이다.\n주어진 식 $y = a(x+p)^2 + q$와 비교하면 $p = -3$, $q = -4$이다.\n이 그래프가 점 $(0, 2)$를 지나므로 대입하면\n$$2 = a(0-3)^2 - 4 = 9a - 4 \\implies 9a = 6 \\implies a = \\dfrac{2}{3}$$\n따라서 $apq = \\dfrac{2}{3} \\times (-3) \\times (-4) = 8$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "piecewise-polynomial-spike-v1",
      "planPath": "22_신흥중_2학기_중간_중3_유사2_plans/q04-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제4사분면 꼭짓점 (3, -4)와 y절편 (0, 2)로 p의 부호를 정확히 판별하게 했다.",
    "primaryMethod": "꼭짓점 $(3, -4)$에서 $p=-3, q=-4$를 결정하고 $(0, 2)$를 대입해 $a$를 구한다.",
    "decisiveStep": "$y=a(x+p)^2+q$에서 $+p$ 부호에 유의해 $p=-3$을 구하는 단계",
    "crossConceptKeys": [
      "CC_QF_STANDARD_FORM"
    ],
    "conditionKeys": [
      "COND_NONE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_신흥중_2학기_중간_중3_유사2/q04-problem.svg",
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
    "conceptClusterKey": "x축 평행이동량과 축의 방정식 관계",
    "category": "이차함수의 평행이동",
    "tags": [
      "x축 평행이동",
      "축의 방정식"
    ],
    "content": "이차함수 $y = 4(x-3)^2$의 그래프는 이차함수 $y = 4x^2$의 그래프를 $x$축의 방향으로 $a$만큼 평행이동한 것이고, 축의 방정식은 $x = b$이다. 이때 $a + 2b$의 값은? (4점)",
    "choices": [
      "$12$",
      "$9$",
      "$6$",
      "$3$",
      "$-3$"
    ],
    "answer": "②",
    "solution": "이차함수 $y = 4(x-3)^2$의 그래프는 $y = 4x^2$의 그래프를 $x$축의 방향으로 $3$만큼 평행이동한 것이므로 $a = 3$이다.\n또한 축의 방정식은 $x = 3$이므로 $b = 3$이다.\n따라서 $a + 2b = 3 + 2 \\times 3 = 9$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "양의 계수와 (x-3)^2 꼴에서 평행이동량과 축의 방정식을 읽고 a+2b를 구하게 했다.",
    "primaryMethod": "$y = 4(x-3)^2$의 평행이동량 $a=3$과 축 $x=3$을 구해 대입한다.",
    "decisiveStep": "$a=3, b=3$을 구분해 $a+2b=9$를 계산하는 단계",
    "crossConceptKeys": [
      "CC_QF_TRANSLATION"
    ],
    "conditionKeys": [
      "COND_NONE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-049",
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION"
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
    "conceptClusterKey": "일반형 이차함수 그래프의 계수 부호 판별",
    "category": "이차함수 그래프의 계수 부호",
    "tags": [
      "일반형",
      "계수 부호"
    ],
    "content": "이차함수 $y = ax^2 + bx + c$의 그래프가 그림과 같을 때, 세 상수 $a, b, c$의 부호는? (4점)",
    "choices": [
      "$a > 0,\\ b < 0,\\ c > 0$",
      "$a < 0,\\ b < 0,\\ c > 0$",
      "$a > 0,\\ b < 0,\\ c < 0$",
      "$a < 0,\\ b > 0,\\ c > 0$",
      "$a > 0,\\ b > 0,\\ c > 0$"
    ],
    "answer": "①",
    "solution": "포물선이 아래로 볼록하므로 $a > 0$이다.\n축이 $y$축의 오른쪽에 있으므로 $-\\dfrac{b}{2a} > 0$, 즉 $a$와 $b$의 부호가 서로 다르므로 $b < 0$이다.\n$y$축과의 교점이 원점보다 위쪽에 있으므로 $c > 0$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "piecewise-polynomial-spike-v1",
      "planPath": "22_신흥중_2학기_중간_중3_유사2_plans/q06-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "아래로 볼록, 제4사분면 꼭짓점, 양의 y절편 조합으로 계수 부호를 판별하게 했다.",
    "primaryMethod": "볼록성으로 $a$, 축의 위치로 $b$, $y$절편의 위치로 $c$의 부호를 각각 결정한다.",
    "decisiveStep": "축이 $y$축 오른쪽에 있으므로 $a$와 $b$의 부호가 반대임을 적용하는 단계",
    "crossConceptKeys": [
      "CC_QF_GENERAL_FORM"
    ],
    "conditionKeys": [
      "COND_NONE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_신흥중_2학기_중간_중3_유사2/q06-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-048",
    "problemTypeKey": "PT_H1_QUADRATIC_RECONSTRUCTION",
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
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "직각삼각형에서 두 예각의 삼각비 판별",
    "category": "삼각비의 뜻",
    "tags": [
      "삼각비의 뜻",
      "7-24-25"
    ],
    "content": "그림의 직각삼각형 $\\mathrm{ABC}$($\\angle\\mathrm{C} = 90^\\circ$, $\\overline{\\mathrm{AB}} = 25$, $\\overline{\\mathrm{AC}} = 24$, $\\overline{\\mathrm{BC}} = 7$)에 대하여 다음 중에서 옳은 것은? (4점)",
    "choices": [
      "$\\cos A = \\dfrac{7}{25}$",
      "$\\sin A = \\dfrac{24}{25}$",
      "$\\cos B = \\dfrac{24}{25}$",
      "$\\sin B = \\dfrac{24}{25}$",
      "$\\tan B = \\dfrac{7}{24}$"
    ],
    "answer": "④",
    "solution": "$\\angle\\mathrm{C} = 90^\\circ$이므로 각 $A$의 대변은 $\\overline{\\mathrm{BC}} = 7$, 각 $B$의 대변은 $\\overline{\\mathrm{AC}} = 24$, 빗변은 $\\overline{\\mathrm{AB}} = 25$이다.\n$\\sin A = \\dfrac{7}{25}$, $\\cos A = \\dfrac{24}{25}$이고,\n$\\sin B = \\dfrac{24}{25}$, $\\cos B = \\dfrac{7}{25}$, $\\tan B = \\dfrac{24}{7}$이다.\n따라서 옳은 것은 $\\sin B = \\dfrac{24}{25}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_신흥중_2학기_중간_중3_유사2_plans/q07-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "7-24-25 직각삼각형에서 기준각 A와 B를 혼동한 오답 선지를 배치했다.",
    "primaryMethod": "기준각 $A$와 $B$에 대한 대변·밑변을 구별해 각 삼각비 값을 계산한다.",
    "decisiveStep": "각 $B$의 대변이 $\\overline{\\mathrm{AC}}=24$임을 확인해 $\\sin B = \\frac{24}{25}$를 고르는 단계",
    "crossConceptKeys": [
      "CC_TRIG_DEFINITION"
    ],
    "conditionKeys": [
      "COND_RIGHT_TRIANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_신흥중_2학기_중간_중3_유사2/q07-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-055",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_BASIC_RELATION"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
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
    "conceptClusterKey": "예각 범위에서 삼각비의 대소와 증감 판별",
    "category": "삼각비의 변화와 관계",
    "tags": [
      "삼각비의 증감",
      "대소 비교",
      "보기 판별"
    ],
    "content": "$0^\\circ < A < 90^\\circ$일 때, 다음 〈보기〉에서 옳은 것만을 있는 대로 고른 것은? (4점)<br>〈보기〉<br>ㄱ. $A$의 크기가 커지면 $\\cos A$의 값은 작아진다.<br>ㄴ. $45^\\circ < A < 90^\\circ$일 때, $\\sin A > \\cos A$이다.<br>ㄷ. $A$의 크기가 커지면 $\\tan A$의 값은 작아진다.",
    "choices": [
      "ㄴ, ㄷ",
      "ㄴ",
      "ㄱ, ㄴ",
      "ㄱ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "③",
    "solution": "$0^\\circ < A < 90^\\circ$에서 각 $A$가 커짐에 따라 $\\sin A$와 $\\tan A$의 값은 커지고, $\\cos A$의 값은 작아진다. 따라서 ㄱ은 참이고 ㄷ은 거짓이다.\n또한 $A = 45^\\circ$일 때 $\\sin 45^\\circ = \\cos 45^\\circ$이므로 $45^\\circ < A < 90^\\circ$에서는 $\\sin A > \\cos A$가 성립한다. (ㄴ 참)\n따라서 옳은 것은 ㄱ, ㄴ이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "〈보기〉 조합형 단일 정답으로 삼각비 증감과 45° 기준 대소 비교를 확인한다.",
    "primaryMethod": "예각 구간에서 $\\sin, \\cos, \\tan$의 단조성과 $45^\\circ$ 기준 대소를 점검한다.",
    "decisiveStep": "$45^\\circ < A < 90^\\circ$에서 $\\sin A > \\cos A$임을 판별하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_QUADRANT"
    ],
    "conditionKeys": [
      "COND_ACUTE_ANGLE"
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
    "conceptClusterKey": "특수각 삼각비 등식의 진위 판별",
    "category": "특수각의 삼각비 계산",
    "tags": [
      "특수각의 삼각비",
      "사칙연산"
    ],
    "content": "다음 중 옳지 않은 것은? (4점)",
    "choices": [
      "$\\tan 30^\\circ \\times \\sin 60^\\circ = 1$",
      "$\\tan 45^\\circ \\times \\sin 90^\\circ = 1$",
      "$\\cos 30^\\circ \\div \\tan 60^\\circ = \\dfrac{1}{2}$",
      "$\\sin 60^\\circ \\times \\cos 30^\\circ = \\dfrac{3}{4}$",
      "$\\sin 30^\\circ + \\cos 60^\\circ = 1$"
    ],
    "answer": "①",
    "solution": "$\\sin 30^\\circ + \\cos 60^\\circ = \\dfrac{1}{2} + \\dfrac{1}{2} = 1$, $\\tan 45^\\circ \\times \\sin 90^\\circ = 1 \\times 1 = 1$이다.\n$\\cos 30^\\circ \\div \\tan 60^\\circ = \\dfrac{\\sqrt{3}}{2} \\div \\sqrt{3} = \\dfrac{1}{2}$, $\\sin 60^\\circ \\times \\cos 30^\\circ = \\dfrac{\\sqrt{3}}{2} \\times \\dfrac{\\sqrt{3}}{2} = \\dfrac{3}{4}$이다.\n한편 $\\tan 30^\\circ \\times \\sin 60^\\circ = \\dfrac{\\sqrt{3}}{3} \\times \\dfrac{\\sqrt{3}}{2} = \\dfrac{1}{2} \\neq 1$이므로 옳지 않다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "덧셈·나눗셈·곱셈을 섞어 특수각 삼각비 계산 정확도를 점검하게 했다.",
    "primaryMethod": "다섯 개의 등식에 특수각 삼각비 값을 각각 대입해 계산 결과를 확인한다.",
    "decisiveStep": "$\\tan 30^\\circ \\times \\sin 60^\\circ = \\frac{1}{2}$임을 계산해 오답을 가려내는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [
      "COND_NONE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-058",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_SPECIAL_ANGLE"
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
    "conceptClusterKey": "수선을 내려 일반 삼각형의 변의 길이 구하기",
    "category": "삼각비로 변의 길이 구하기",
    "tags": [
      "특수각",
      "수선 긋기"
    ],
    "content": "다음 그림과 같이 $\\triangle\\mathrm{ABC}$에서 $\\overline{\\mathrm{AB}} = 8\\text{ cm}$, $\\angle\\mathrm{B} = 30^\\circ$, $\\angle\\mathrm{C} = 45^\\circ$일 때, $\\overline{\\mathrm{AC}}$의 길이는? (4점)",
    "choices": [
      "$8\\sqrt{2}\\text{ cm}$",
      "$10\\text{ cm}$",
      "$6\\sqrt{2}\\text{ cm}$",
      "$4\\sqrt{3}\\text{ cm}$",
      "$4\\sqrt{2}\\text{ cm}$"
    ],
    "answer": "⑤",
    "solution": "꼭짓점 $\\mathrm{A}$에서 변 $\\mathrm{BC}$에 내린 수선의 발을 $\\mathrm{H}$라 하자.\n직각삼각형 $\\mathrm{ABH}$에서 $\\angle\\mathrm{B} = 30^\\circ$, $\\overline{\\mathrm{AB}} = 8\\text{ cm}$이므로\n$$\\overline{\\mathrm{AH}} = 8 \\sin 30^\\circ = 8 \\times \\dfrac{1}{2} = 4\\text{ (cm)}$$\n직각삼각형 $\\mathrm{ACH}$에서 $\\angle\\mathrm{C} = 45^\\circ$이므로\n$$\\overline{\\mathrm{AC}} = \\dfrac{\\overline{\\mathrm{AH}}}{\\sin 45^\\circ} = \\dfrac{4}{\\frac{\\sqrt{2}}{2}} = 4\\sqrt{2}\\text{ (cm)}$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_신흥중_2학기_중간_중3_유사2_plans/q10-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "양 끝각을 30°, 45°로 바꾸어 수선 AH를 통해 AC를 구하게 했다.",
    "primaryMethod": "점 $\\mathrm{A}$에서 $\\overline{\\mathrm{BC}}$에 수선 $\\overline{\\mathrm{AH}}$를 내려 두 직각삼각형으로 나눈다.",
    "decisiveStep": "$\\overline{\\mathrm{AH}} = 4$를 구한 뒤 $\\sin 45^\\circ$로 $\\overline{\\mathrm{AC}} = 4\\sqrt{2}$를 구하는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_신흥중_2학기_중간_중3_유사2/q10-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-059",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": "TPL_TRIG_APPLICATION_DIRECT_MEASURE"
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "일차함수 그래프와 좌표축이 이루는 삼각비",
    "category": "삼각비의 관계",
    "tags": [
      "일차함수 그래프",
      "피타고라스 정리",
      "삼각비"
    ],
    "content": "그림에서 일차함수 $y = \\dfrac{3}{4}x + 6$의 그래프가 $x$축, $y$축과 만나는 점을 각각 $\\mathrm{A, B}$라 하자. $\\angle\\mathrm{BAO} = a^\\circ$, $\\angle\\mathrm{ABO} = b^\\circ$라 할 때, $\\cos a^\\circ \\times \\sin a^\\circ \\times \\tan b^\\circ$의 값은? (단, $\\mathrm{O}$는 원점이다.) (4점)",
    "choices": [
      "$\\dfrac{8}{25}$",
      "$\\dfrac{10}{25}$",
      "$\\dfrac{12}{25}$",
      "$\\dfrac{14}{25}$",
      "$\\dfrac{16}{25}$"
    ],
    "answer": "⑤",
    "solution": "일차함수 $y = \\dfrac{3}{4}x + 6$에서 $x$절편은 $-8$, $y$절편은 $6$이므로 $\\mathrm{A}(-8, 0)$, $\\mathrm{B}(0, 6)$이다.\n직각삼각형 $\\mathrm{AOB}$에서 $\\overline{\\mathrm{OA}} = 8$, $\\overline{\\mathrm{OB}} = 6$이므로\n$$\\overline{\\mathrm{AB}} = \\sqrt{8^2 + 6^2} = \\sqrt{100} = 10$$\n따라서 $\\cos a^\\circ = \\dfrac{8}{10} = \\dfrac{4}{5}$, $\\sin a^\\circ = \\dfrac{6}{10} = \\dfrac{3}{5}$, $\\tan b^\\circ = \\dfrac{8}{6} = \\dfrac{4}{3}$이므로\n$$\\cos a^\\circ \\times \\sin a^\\circ \\times \\tan b^\\circ = \\dfrac{4}{5} \\times \\dfrac{3}{5} \\times \\dfrac{4}{3} = \\dfrac{16}{25}$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_신흥중_2학기_중간_중3_유사2_plans/q11-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "6-8-10 직각삼각형이 되는 일차함수 y=3/4 x+6으로 바꾸어 계산하게 했다.",
    "primaryMethod": "일차함수의 $x$절편·$y$절편으로 두 변을 구한 뒤 피타고라스 정리로 빗변을 구한다.",
    "decisiveStep": "$\\cos a^\\circ = \\frac{4}{5}, \\sin a^\\circ = \\frac{3}{5}, \\tan b^\\circ = \\frac{4}{3}$을 곱하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_DEFINITION",
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_RIGHT_TRIANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_신흥중_2학기_중간_중3_유사2/q11-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-056",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_BASIC_RELATION"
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
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "두 관측 지점의 각도로 탑의 높이 구하기",
    "category": "삼각비를 이용한 높이와 거리",
    "tags": [
      "높이 구하기",
      "특수각 삼각비"
    ],
    "content": "그림과 같이 $12\\text{ m}$ 떨어진 두 지점 $\\mathrm{B, C}$에서 탑의 꼭대기 $\\mathrm{A}$ 지점을 올려다본 각의 크기가 각각 $60^\\circ$와 $30^\\circ$일 때, 이 탑의 높이 $\\overline{\\mathrm{AD}}$는? (단, 세 점 $\\mathrm{D, B, C}$는 이 순서로 한 직선 위에 있다.) (4점)",
    "choices": [
      "$6\\text{ m}$",
      "$4\\sqrt{3}\\text{ m}$",
      "$9\\text{ m}$",
      "$6\\sqrt{3}\\text{ m}$",
      "$12\\text{ m}$"
    ],
    "answer": "④",
    "solution": "탑의 높이 $\\overline{\\mathrm{AD}} = x\\text{ m}$라 하면\n직각삼각형 $\\mathrm{ABD}$에서 $\\overline{\\mathrm{BD}} = \\dfrac{x}{\\tan 60^\\circ} = \\dfrac{x}{\\sqrt{3}}$, 직각삼각형 $\\mathrm{ACD}$에서 $\\overline{\\mathrm{CD}} = \\dfrac{x}{\\tan 30^\\circ} = \\sqrt{3}x$이다.\n$\\overline{\\mathrm{CD}} - \\overline{\\mathrm{BD}} = \\overline{\\mathrm{BC}} = 12$이므로\n$$\\sqrt{3}x - \\dfrac{x}{\\sqrt{3}} = 12 \\implies \\dfrac{2x}{\\sqrt{3}} = 12 \\implies x = 6\\sqrt{3}\\text{ (m)}$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_신흥중_2학기_중간_중3_유사2_plans/q12-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "방정식 세우기에서 한 걸음 더 나아가 60°·30° 각도로 탑의 높이를 직접 구하게 했다.",
    "primaryMethod": "$\\overline{\\mathrm{CD}} - \\overline{\\mathrm{BD}} = 12$를 높이 $x$에 대한 식 $\\sqrt{3}x - \\frac{x}{\\sqrt{3}} = 12$로 세운다.",
    "decisiveStep": "$\\frac{2x}{\\sqrt{3}} = 12$에서 $x = 6\\sqrt{3}$을 푸는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [
      "COND_COLLINEAR_DBC"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_신흥중_2학기_중간_중3_유사2/q12-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-064",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": null
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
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
    "conceptClusterKey": "대각선으로 분할한 사각형의 넓이 합",
    "category": "삼각비를 이용한 도형의 넓이",
    "tags": [
      "사각형의 넓이",
      "둔각 삼각비"
    ],
    "content": "다음 그림과 같은 사각형 $\\mathrm{ABCD}$에서 $\\overline{\\mathrm{AB}} = 6\\text{ cm}$, $\\overline{\\mathrm{BC}} = 10\\text{ cm}$, $\\overline{\\mathrm{CD}} = 10\\text{ cm}$, $\\overline{\\mathrm{DA}} = 16\\text{ cm}$이고 $\\angle\\mathrm{B} = 120^\\circ$, $\\angle\\mathrm{D} = 60^\\circ$일 때, 사각형 $\\mathrm{ABCD}$의 넓이는? (4점)",
    "choices": [
      "$45\\sqrt{3}\\text{ cm}^2$",
      "$50\\sqrt{3}\\text{ cm}^2$",
      "$55\\sqrt{3}\\text{ cm}^2$",
      "$60\\sqrt{3}\\text{ cm}^2$",
      "$65\\sqrt{3}\\text{ cm}^2$"
    ],
    "answer": "③",
    "solution": "대각선 $\\mathrm{AC}$를 그어 사각형 $\\mathrm{ABCD}$를 $\\triangle\\mathrm{ABC}$와 $\\triangle\\mathrm{ACD}$로 나눈다.\n$\\triangle\\mathrm{ABC}$에서 $\\angle\\mathrm{B} = 120^\\circ$이므로\n$$\\triangle\\mathrm{ABC} = \\dfrac{1}{2} \\times 6 \\times 10 \\times \\sin(180^\\circ - 120^\\circ) = 30 \\times \\dfrac{\\sqrt{3}}{2} = 15\\sqrt{3}\\text{ (cm}^2\\text{)}$$\n$\\triangle\\mathrm{ACD}$에서 $\\angle\\mathrm{D} = 60^\\circ$이므로\n$$\\triangle\\mathrm{ACD} = \\dfrac{1}{2} \\times 10 \\times 16 \\times \\sin 60^\\circ = 80 \\times \\dfrac{\\sqrt{3}}{2} = 40\\sqrt{3}\\text{ (cm}^2\\text{)}$$\n따라서 사각형 $\\mathrm{ABCD}$의 넓이는 $15\\sqrt{3} + 40\\sqrt{3} = 55\\sqrt{3}\\text{ cm}^2$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_신흥중_2학기_중간_중3_유사2_plans/q13-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기하적으로 대각선 AC=14가 일치하는 사각형 수치(6, 10, 10, 16, 120°, 60°)로 설계했다.",
    "primaryMethod": "대각선 $\\overline{\\mathrm{AC}}$로 분할한 두 삼각형에 예각·둔각 넓이 공식을 각각 적용한다.",
    "decisiveStep": "$\\angle\\mathrm{B}=120^\\circ$에 대해 $\\sin(180^\\circ - 120^\\circ) = \\sin 60^\\circ$를 적용하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_TRIANGLE_AREA"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_신흥중_2학기_중간_중3_유사2/q13-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-062",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": null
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "반원 내부 이등변삼각형과 부채꼴 넓이 결합",
    "category": "삼각비를 이용한 넓이",
    "tags": [
      "반원",
      "부채꼴 넓이",
      "이등변삼각형"
    ],
    "content": "그림과 같이 반지름의 길이가 $6\\text{ cm}$인 반원 $\\mathrm{O}$에서 $\\angle\\mathrm{ABC} = 15^\\circ$일 때, 부채꼴 $\\mathrm{AOC}$와 $\\triangle\\mathrm{OCB}$의 넓이의 합은? (4점)",
    "choices": [
      "$(9\\sqrt{3} + 3\\pi)\\text{ cm}^2$",
      "$(9 + 6\\pi)\\text{ cm}^2$",
      "$(9 + 3\\pi)\\text{ cm}^2$",
      "$(6 + 3\\pi)\\text{ cm}^2$",
      "$(18 + 3\\pi)\\text{ cm}^2$"
    ],
    "answer": "③",
    "solution": "$\\overline{\\mathrm{OB}} = \\overline{\\mathrm{OC}} = 6\\text{ cm}$이므로 $\\triangle\\mathrm{OBC}$는 이등변삼각형이고, $\\angle\\mathrm{OCB} = \\angle\\mathrm{OBC} = 15^\\circ$이다.\n삼각형의 외각의 성질에 의해 $\\angle\\mathrm{AOC} = 15^\\circ + 15^\\circ = 30^\\circ$이고, $\\angle\\mathrm{BOC} = 180^\\circ - 30^\\circ = 150^\\circ$이다.\n따라서 부채꼴 $\\mathrm{AOC}$의 넓이는\n$$\\pi \\times 6^2 \\times \\dfrac{30^\\circ}{360^\\circ} = 3\\pi\\text{ (cm}^2\\text{)}$$\n또한 $\\triangle\\mathrm{OCB}$의 넓이는\n$$\\dfrac{1}{2} \\times 6 \\times 6 \\times \\sin(180^\\circ - 150^\\circ) = 18 \\times \\dfrac{1}{2} = 9\\text{ (cm}^2\\text{)}$$\n그러므로 구하는 넓이는 $(9 + 3\\pi)\\text{ cm}^2$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_신흥중_2학기_중간_중3_유사2_plans/q14-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원주각을 15°로 바꾸어 중심각 30°, 둔각 150°를 이끌어내도록 했다.",
    "primaryMethod": "이등변삼각형 $\\triangle\\mathrm{OBC}$의 외각 성질로 $\\angle\\mathrm{AOC}=30^\\circ$와 $\\angle\\mathrm{BOC}=150^\\circ$를 구한다.",
    "decisiveStep": "둔각 $150^\\circ$에 대해 $\\sin 30^\\circ = \\frac{1}{2}$을 적용해 $\\triangle\\mathrm{OCB}=9$를 구하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_TRIANGLE_AREA"
    ],
    "conditionKeys": [
      "COND_RADIUS_6"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_신흥중_2학기_중간_중3_유사2/q14-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-061",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": null
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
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
    "conceptClusterKey": "종이접기 이등변삼각형의 빗변과 넓이",
    "category": "삼각비를 이용한 삼각형 넓이",
    "tags": [
      "종이접기",
      "이등변삼각형",
      "삼각형 넓이"
    ],
    "content": "세로 길이가 $6\\text{ cm}$인 직사각형 종이의 아랫변 위에 점 $A$, 윗변 위에 점 $C$가 있다. 선분 $AC$를 따라 오른쪽 부분을 접었을 때 접힌 윗변이 아랫변과 만나는 점을 $B$라 하자. $\\angle ABC=30^\\circ$일 때, $\\triangle ABC$의 넓이는? (4점)",
    "choices": [
      "$18\\text{ cm}^2$",
      "$24\\text{ cm}^2$",
      "$18\\sqrt{3}\\text{ cm}^2$",
      "$36\\text{ cm}^2$",
      "$24\\sqrt{3}\\text{ cm}^2$"
    ],
    "answer": "④",
    "solution": "접기 전의 윗변에서 $C$의 오른쪽에 점 $P$를 잡자. 접는 선이 $AC$이므로 $\\angle BCA=\\angle ACP$이다.\n윗변과 아랫변이 평행하므로 엇각의 크기가 같아 $\\angle ACP=\\angle BAC$이다. 따라서 $AB=BC$이다.\n점 $C$에서 선분 $AB$에 내린 수선의 발을 $H$라 하면 $CH=6\\text{ cm}$이다.\n$$\\sin30^\\circ=\\dfrac{CH}{BC}=\\dfrac{6}{BC}=\\dfrac12$$\n$$BC=AB=12\\text{ cm}$$\n따라서 삼각형의 넓이는 $\\dfrac12\\times12\\times6=36\\text{ cm}^2$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_신흥중_2학기_중간_중3_유사2_plans/q15-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "접힌 윗변과 평행한 두 변의 관계로 이등변삼각형임을 밝히고 높이와 사인으로 밑변을 구한다.",
    "primaryMethod": "평행선 엇각과 접은 각으로 $\\overline{\\mathrm{AB}} = \\overline{\\mathrm{BC}}$를 확인하고, 높이 $6\\text{ cm}$와 $\\sin 30^\\circ$로 길이를 구한다.",
    "decisiveStep": "$\\overline{\\mathrm{AB}} = \\overline{\\mathrm{BC}} = \\frac{6}{\\sin 30^\\circ} = 12$를 구하는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES",
      "CC_TRIG_TRIANGLE_AREA"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_신흥중_2학기_중간_중3_유사2/q15-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-061",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": null
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "서술형 1",
    "sourceOrdinal": 16,
    "points": 6.0,
    "score": 6.0,
    "questionType": "서답형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "표준형 이차함수의 축·꼭짓점·평행이동·y절편 종합",
    "category": "이차함수 꼭짓점형",
    "tags": [
      "서술형",
      "표준형",
      "그래프 성질"
    ],
    "content": "【서술형 1】 이차함수 $y = -(x+3)^2 + 4$에 대하여 다음 물음에 답하시오. (6점)<br>(1) 축의 방정식은? (1점)<br>(2) 꼭짓점의 좌표는? (1점)<br>(3) $y = -x^2$의 그래프를 $x$축 방향으로 (　)만큼, $y$축 방향으로 (　)만큼 평행이동한 것이다. (2점)<br>(4) $y$절편은? (1점)<br>(5) 그래프의 모양은? (1점)",
    "choices": [],
    "answer": "(1) $x = -3$; (2) $(-3, 4)$; (3) $x$축 방향 $-3$, $y$축 방향 $4$만큼; (4) $-5$; (5) 위로 볼록한 포물선",
    "solution": "(1) $x + 3 = 0$에서 축의 방정식은 $x = -3$이다.\n(2) 꼭짓점의 좌표는 $(-3, 4)$이다.\n(3) $y = -x^2$의 그래프를 $x$축의 방향으로 $-3$만큼, $y$축의 방향으로 $4$만큼 평행이동한 것이다.\n(4) $x = 0$을 대입하면 $y = -(0+3)^2 + 4 = -9 + 4 = -5$이므로 $y$절편은 $-5$이다.\n(5) 이차항의 계수가 $-1 < 0$이므로 위로 볼록한 포물선이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "위로 볼록하고 음의 x축 평행이동이 포함된 식으로 5개 소문항을 점검한다.",
    "primaryMethod": "표준형 $y = -(x+3)^2 + 4$의 계수와 이동량을 읽어 각 성질을 답한다.",
    "decisiveStep": "$x = 0$을 대입할 때 $-(3)^2 + 4 = -5$의 부호를 정확히 계산하는 단계",
    "crossConceptKeys": [
      "CC_QF_STANDARD_FORM"
    ],
    "conditionKeys": [
      "COND_NONE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-050",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "서술형 2",
    "sourceOrdinal": 17,
    "points": 6.0,
    "score": 6.0,
    "questionType": "서답형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "완전제곱식을 이용한 일반형의 표준형 변형",
    "category": "완전제곱식으로 이차함수 변형",
    "tags": [
      "서술형",
      "선택형",
      "표준형 변형"
    ],
    "content": "【서술형 2】 다음 두 문제 중 한 문제를 선택하여 푸시오. (6점)<br>※ 단, (선택 1)은 4점, (선택 2)는 6점임.<br>(선택 1) 다음 이차함수를 $y = a(x-p)^2 + q$의 형태로 고치시오. (4점)<br>$$y = 2x^2 + 12x + 15$$<br>$$= 2(x^2 + \\square x + \\square - \\square) + 15$$<br>$$= 2(x^2 + \\square x + \\square) - \\square + 15$$<br>$$= \\square(x + \\square)^2 - \\square$$<br>(선택 2) 위의 (선택 1)과 같은 방법으로 다음 이차함수를 $y = a(x-p)^2 + q$의 형태로 고치시오. (6점)<br>$$y = -\\dfrac{1}{3}x^2 + 2x - 1$$",
    "choices": [],
    "answer": "선택 1의 빈칸은 순서대로 $6,9,9,6,9,18,2,3,3$<br>선택 1: $y = 2(x+3)^2 - 3$ (4점); 선택 2: $y = -\\dfrac{1}{3}(x-3)^2 + 2$ (6점)",
    "solution": "(선택 1)\n$y = 2x^2 + 12x + 15 = 2(x^2 + 6x + 9 - 9) + 15 = 2(x^2 + 6x + 9) - 18 + 15 = 2(x+3)^2 - 3$\n\n(선택 2)\n$y = -\\dfrac{1}{3}x^2 + 2x - 1 = -\\dfrac{1}{3}(x^2 - 6x + 9 - 9) - 1 = -\\dfrac{1}{3}(x-3)^2 + 3 - 1 = -\\dfrac{1}{3}(x-3)^2 + 2$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "선택 1은 양의 일차항, 선택 2는 분모 3인 음수 계수로 완전제곱식 변형 숙련도를 확인한다.",
    "primaryMethod": "$x^2$의 계수로 앞의 두 항을 묶고 일차항 계수 절반의 제곱을 더하고 뺀다.",
    "decisiveStep": "괄호 밖으로 상수항을 꺼낼 때 $-\\frac{1}{3} \\times (-9) = +3$ 부호를 처리하는 단계",
    "crossConceptKeys": [
      "CC_QF_GENERAL_FORM",
      "CC_QF_STANDARD_FORM"
    ],
    "conditionKeys": [
      "COND_NONE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-051",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "서술형 3",
    "sourceOrdinal": 18,
    "points": 4.0,
    "score": 4.0,
    "questionType": "서답형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "코사인 값의 기하적 의미 서술",
    "category": "삼각비의 뜻",
    "tags": [
      "서술형",
      "코사인의 뜻"
    ],
    "content": "【서술형 3】 $\\cos 62^\\circ \\approx 0.4695$라는 값의 의미를 설명하여라. (4점)",
    "choices": [],
    "answer": "한 예각의 크기가 $62^\\circ$인 직각삼각형에서 $62^\\circ$의 이웃변(밑변)의 길이를 빗변의 길이로 나눈 값이 약 $0.4695$이다.",
    "solution": "코사인은 직각삼각형에서 기준각의 밑변(이웃변)의 길이를 빗변의 길이로 나눈 비율을 뜻한다.\n따라서 $\\cos 62^\\circ \\approx 0.4695$는 한 예각의 크기가 $62^\\circ$인 직각삼각형에서 $62^\\circ$의 밑변의 길이를 빗변의 길이로 나눈 값이 약 $0.4695$임을 의미한다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "sin 대신 cos의 정의를 직각삼각형의 변의 비로 서술하게 했다.",
    "primaryMethod": "코사인의 정의(밑변 $\\div$ 빗변)를 $62^\\circ$ 직각삼각형에 맞추어 서술한다.",
    "decisiveStep": "기준각 $62^\\circ$의 밑변(이웃변)과 빗변의 비임을 명시하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_DEFINITION"
    ],
    "conditionKeys": [
      "COND_RIGHT_TRIANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-055",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_BASIC_RELATION"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "서술형 4",
    "sourceOrdinal": 19,
    "points": 6.0,
    "score": 6.0,
    "questionType": "서답형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "한 삼각비로 나머지 두 삼각비 구하기",
    "category": "삼각비의 관계",
    "tags": [
      "서술형",
      "삼각비 구하기",
      "피타고라스 정리"
    ],
    "content": "【서술형 4】 $\\sin A = \\dfrac{5}{7}$일 때, $\\cos A$, $\\tan A$의 값을 각각 구하시오. (단, $0^\\circ < A < 90^\\circ$) (6점)",
    "choices": [],
    "answer": "$\\cos A = \\dfrac{2\\sqrt{6}}{7}$, $\\tan A = \\dfrac{5\\sqrt{6}}{12}$",
    "solution": "$\u0007ngle\\mathrm{C} = 90^\\circ$이고 $\\overline{\\mathrm{AB}} = 7$, $\\overline{\\mathrm{BC}} = 5$인 직각삼각형 $\\mathrm{ABC}$를 생각하면 $\\sin A = \\dfrac{5}{7}$이다.\n피타고라스 정리에 의해 밑변의 길이는\n$$\\overline{\\mathrm{AC}} = \\sqrt{7^2 - 5^2} = \\sqrt{49 - 25} = \\sqrt{24} = 2\\sqrt{6}$$\n따라서\n$$\\cos A = \\dfrac{2\\sqrt{6}}{7}, \\quad \\tan A = \\dfrac{5}{2\\sqrt{6}} = \\dfrac{5\\sqrt{6}}{12}$$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "cos A 대신 sin A=5/7을 주고 근호 간소화와 유리화까지 요구했다.",
    "primaryMethod": "빗변 $7$, 대변 $5$인 직각삼각형에서 밑변 $2\\sqrt{6}$을 구해 $\\cos A, \\tan A$를 계산한다.",
    "decisiveStep": "$\\tan A = \\frac{5}{2\\sqrt{6}}$을 $\\frac{5\\sqrt{6}}{12}$로 유리화하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_DEFINITION",
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_ACUTE_ANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-056",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_BASIC_RELATION"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "서술형 5",
    "sourceOrdinal": 20,
    "points": 6.0,
    "score": 6.0,
    "questionType": "서답형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "반지름 1인 사분원에서 여각의 삼각비 구하기",
    "category": "삼각비의 뜻과 여각 관계",
    "tags": [
      "서술형",
      "사분원",
      "여각의 삼각비"
    ],
    "content": "【서술형 5】 그림과 같이 반지름의 길이가 $1$인 사분원에서 $\\angle AOB=42^\\circ$이고 $AC\\perp OB$, $DB\\perp OB$이다. 반직선 $OA$ 위의 점 $D$와 수선의 발 $C$에 대하여 $OC\\approx0.7431$, $AC\\approx0.6691$, $DB\\approx0.9004$일 때, 다음 삼각비의 근삿값을 구하시오. (6점 : 각 2점)<br>(1) $\\cos 42^\\circ$<br>(2) $\\cos 48^\\circ$<br>(3) $\\tan 42^\\circ$",
    "choices": [],
    "answer": "(1) $0.7431$; (2) $0.6691$; (3) $0.9004$",
    "solution": "반지름의 길이가 $1$인 사분원에서 $\\angle\\mathrm{AOB} = 42^\\circ$이면 $\\angle\\mathrm{OAC} = 48^\\circ$이다.\n(1) $\\cos 42^\\circ = \\dfrac{\\overline{\\mathrm{OC}}}{\\overline{\\mathrm{OA}}} = \\overline{\\mathrm{OC}}\\approx 0.7431$\n(2) $\\cos 48^\\circ = \\dfrac{\\overline{\\mathrm{AC}}}{\\overline{\\mathrm{OA}}} = \\overline{\\mathrm{AC}}\\approx 0.6691$\n(3) $\\tan 42^\\circ = \\dfrac{\\overline{\\mathrm{DB}}}{\\overline{\\mathrm{OB}}} = \\overline{\\mathrm{DB}}\\approx 0.9004$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_신흥중_2학기_중간_중3_유사2_plans/q20-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사분원 기준각을 42°로 바꾸고 cos 42°, cos 48°, tan 42°를 읽게 했다.",
    "primaryMethod": "사분원의 밑변 $\\overline{\\mathrm{OC}}$, 높이 $\\overline{\\mathrm{AC}}$, 접선 $\\overline{\\mathrm{DB}}$가 각각 어떤 삼각비인지 대응시킨다.",
    "decisiveStep": "$\\angle\\mathrm{OAC} = 48^\\circ$에서 $\\cos 48^\\circ = \\overline{\\mathrm{AC}}$임을 연결하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_QUADRANT"
    ],
    "conditionKeys": [
      "COND_RADIUS_1"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_신흥중_2학기_중간_중3_유사2/q20-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-055",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_BASIC_RELATION"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "서술형 6",
    "sourceOrdinal": 21,
    "points": 6.0,
    "score": 6.0,
    "questionType": "서답형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "눈높이를 고려한 건물의 높이 구하기",
    "category": "삼각비로 높이와 거리 구하기",
    "tags": [
      "서술형",
      "건물 높이",
      "탄젠트 활용"
    ],
    "content": "【서술형 6】 서준이가 어떤 건물로부터 $40\\text{ m}$ 떨어진 곳에서 건물의 꼭대기를 올려다본 각도가 $55^\\circ$이었다. 서준이의 눈높이가 $1.7\\text{ m}$일 때, 건물의 높이를 구하시오. (단, $\\tan 55^\\circ = 1.43$으로 계산한다.) (6점)",
    "choices": [],
    "answer": "$58.9\\text{ m}$",
    "solution": "눈높이에서 건물 꼭대기까지의 높이를 $h\\text{ m}$라 하면\n$$h = 40 \\tan 55^\\circ = 40 \\times 1.43 = 57.2\\text{ (m)}$$\n여기에 서준이의 눈높이 $1.7\\text{ m}$를 더하면 건물의 전체 높이는\n$$57.2 + 1.7 = 58.9\\text{ (m)}$$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "거리 40m, 각도 55°, 눈높이 1.7m로 바꾸어 소수 연산과 눈높이 합산을 확인한다.",
    "primaryMethod": "수평거리 $40\\text{ m}$에 $\\tan 55^\\circ$를 곱해 눈높이 위 높이를 구한 뒤 $1.7\\text{ m}$를 더한다.",
    "decisiveStep": "$40 \\times 1.43 = 57.2$에 눈높이 $1.7$을 더하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_DEFINITION"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-064",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": null
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "서술형 7",
    "sourceOrdinal": 22,
    "points": 6.0,
    "score": 6.0,
    "questionType": "서답형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "삼각형 넓이에서 두 변과 특수각으로 대변 구하기",
    "category": "삼각비와 넓이·피타고라스의 결합",
    "tags": [
      "서술형",
      "삼각형 넓이",
      "피타고라스 정리"
    ],
    "content": "【서술형 7】 다음 그림과 같이 $\\triangle\\mathrm{ABC}$에서 $\\overline{\\mathrm{BC}} = 8\\text{ cm}$, $\\angle\\mathrm{B} = 60^\\circ$이고 $\\triangle\\mathrm{ABC}$의 넓이가 $12\\sqrt{3}\\text{ cm}^2$일 때, $\\overline{\\mathrm{AC}}$의 길이를 구하시오. (6점)",
    "choices": [],
    "answer": "$2\\sqrt{13}\\text{ cm}$",
    "solution": "$\\triangle\\mathrm{ABC}$의 넓이가 $12\\sqrt{3}\\text{ cm}^2$이므로\n$$\\dfrac{1}{2} \\times \\overline{\\mathrm{AB}} \\times 8 \\times \\sin 60^\\circ = 12\\sqrt{3}$$\n$$4 \\times \\overline{\\mathrm{AB}} \\times \\dfrac{\\sqrt{3}}{2} = 12\\sqrt{3} \\implies 2\\sqrt{3}\\,\\overline{\\mathrm{AB}} = 12\\sqrt{3} \\implies \\overline{\\mathrm{AB}} = 6\\text{ (cm)}$$\n꼭짓점 $\\mathrm{A}$에서 변 $\\mathrm{BC}$에 내린 수선의 발을 $\\mathrm{H}$라 하면\n$$\\overline{\\mathrm{BH}} = 6 \\cos 60^\\circ = 3\\text{ (cm)}, \\quad \\overline{\\mathrm{AH}} = 6 \\sin 60^\\circ = 3\\sqrt{3}\\text{ (cm)}$$\n$\\overline{\\mathrm{CH}} = 8 - 3 = 5\\text{ cm}$이므로 직각삼각형 $\\mathrm{ACH}$에서 피타고라스 정리에 의해\n$$\\overline{\\mathrm{AC}} = \\sqrt{(3\\sqrt{3})^2 + 5^2} = \\sqrt{27 + 25} = \\sqrt{52} = 2\\sqrt{13}\\text{ (cm)}$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_신흥중_2학기_중간_중3_유사2_plans/q22-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "넓이 공식으로 AB=6을 역산한 뒤 수선 AH를 내려 피타고라스 정리로 AC를 구하게 했다.",
    "primaryMethod": "삼각형 넓이 공식으로 $\\overline{\\mathrm{AB}}=6$을 구한 뒤 수선 $\\overline{\\mathrm{AH}}$를 내려 $\\triangle\\mathrm{ACH}$에 피타고라스 정리를 적용한다.",
    "decisiveStep": "$\\overline{\\mathrm{BH}}=3, \\overline{\\mathrm{CH}}=5, \\overline{\\mathrm{AH}}=3\\sqrt{3}$으로 $\\overline{\\mathrm{AC}}=2\\sqrt{13}$을 구하는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES",
      "CC_TRIG_TRIANGLE_AREA",
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_신흥중_2학기_중간_중3_유사2/q22-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-066",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": "TPL_TRIG_APPLICATION_CHAINED_MEASURE"
  }
];
