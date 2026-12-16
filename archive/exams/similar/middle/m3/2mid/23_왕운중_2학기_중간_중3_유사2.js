window.examTitle = "23_왕운중_2학기_중간_중3_유사2";
window.examDisplayTitle = "2023 왕운중 2학기 중간고사 중3 수학 유사2";
window.examMeta = {
  "stem": "23_왕운중_2학기_중간_중3_유사2",
  "sourceArchiveFile": "original/middle/m3/2mid/23_왕운중_2학기_중간_중3_수학.js",
  "examFolder": "2mid",
  "grade": "중3",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 24,
  "totalScore": 100.0,
  "ans_seq": [
    5,
    2,
    1,
    4,
    1,
    2,
    4,
    2,
    4,
    3,
    5,
    1,
    3,
    5,
    5,
    2,
    3,
    4,
    1,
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
    "conceptClusterKey": "직각삼각형에서 cos A 구하기",
    "category": "삼각비",
    "tags": [
      "삼각비의 뜻",
      "피타고라스 정리"
    ],
    "content": "그림의 직각삼각형 $\\mathrm{ABC}$($\\angle\\mathrm{C}=90^\\circ$)에서 $\\overline{\\mathrm{AB}}=17$, $\\overline{\\mathrm{BC}}=8$일 때, $\\cos A$의 값은? (3점)",
    "choices": [
      "$\\dfrac{7}{17}$",
      "$\\dfrac{8}{17}$",
      "$\\dfrac{8}{15}$",
      "$\\dfrac{12}{17}$",
      "$\\dfrac{15}{17}$"
    ],
    "answer": "⑤",
    "solution": "$\\angle\\mathrm{C}=90^\\circ$이므로 빗변은 $\\overline{\\mathrm{AB}}=17$이고, 피타고라스 정리에 의해 $\\overline{\\mathrm{AC}} = \\sqrt{17^2 - 8^2} = \\sqrt{289 - 64} = 15$이다.\n각 $A$에 이웃한 변은 $\\overline{\\mathrm{AC}}=15$이므로 $\\cos A = \\dfrac{\\overline{\\mathrm{AC}}}{\\overline{\\mathrm{AB}}} = \\dfrac{15}{17}$이다.\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "23_왕운중_2학기_중간_중3_유사2_plans/q01-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "8-15-17 직각삼각형으로 수치를 바꾸고 목표 삼각비를 cos A로 변경했다.",
    "primaryMethod": "피타고라스 정리로 $\\overline{\\mathrm{AC}}=15$를 구한 뒤 $\\cos A$를 계산한다.",
    "decisiveStep": "이웃변 $\\overline{\\mathrm{AC}}=15$를 먼저 구하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_RATIO_DEFINITIONS",
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/23_왕운중_2학기_중간_중3_유사2/q01-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-055",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_BASIC_RELATION"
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
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "특수각의 삼각비 곱셈·나눗셈 계산",
    "category": "삼각비",
    "tags": [
      "특수각의 삼각비",
      "혼합 계산"
    ],
    "content": "다음을 계산한 값은? (3점)<br>$$\\cos 45^\\circ \\times \\tan 60^\\circ \\div \\sin 60^\\circ$$",
    "choices": [
      "$\\dfrac{\\sqrt{6}}{2}$",
      "$\\sqrt{2}$",
      "$\\sqrt{3}$",
      "$2$",
      "$\\sqrt{6}$"
    ],
    "answer": "②",
    "solution": "$\\cos 45^\\circ = \\dfrac{\\sqrt{2}}{2}$, $\\tan 60^\\circ = \\sqrt{3}$, $\\sin 60^\\circ = \\dfrac{\\sqrt{3}}{2}$이므로\n$$\\dfrac{\\sqrt{2}}{2} \\times \\sqrt{3} \\div \\dfrac{\\sqrt{3}}{2} = \\dfrac{\\sqrt{2}}{2} \\times \\sqrt{3} \\times \\dfrac{2}{\\sqrt{3}} = \\sqrt{2}$$\n따라서 정답은 ②이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "45°·60°의 곱셈과 나눗셈이 결합된 새로운 식을 구성했다.",
    "primaryMethod": "특수각 값을 대입한 뒤 나눗셈을 역수 곱셈으로 바꾸어 약분한다.",
    "decisiveStep": "$\\sqrt{3}$과 $2$가 모두 약분됨을 확인하는 단계",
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
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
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
    "conceptClusterKey": "일반형 이차함수의 꼭짓점 좌표와 차 계산",
    "category": "이차함수",
    "tags": [
      "표준형 변환",
      "꼭짓점"
    ],
    "content": "이차함수 $y=-3x^2-18x-22$의 그래프의 꼭짓점의 좌표가 $(p, q)$일 때, $p-q$의 값은? (3점)",
    "choices": [
      "$-8$",
      "$-2$",
      "$2$",
      "$5$",
      "$8$"
    ],
    "answer": "①",
    "solution": "$y = -3(x^2 + 6x) - 22 = -3(x^2 + 6x + 9 - 9) - 22 = -3(x + 3)^2 + 27 - 22 = -3(x + 3)^2 + 5$이다.\n따라서 꼭짓점의 좌표는 $(-3, 5)$이므로 $p = -3$, $q = 5$이다.\n그러므로 $p - q = -3 - 5 = -8$이다.\n따라서 정답은 ①이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수 이차항 계수(-3)로 표준형을 구하고 p-q의 차를 구하도록 변경했다.",
    "primaryMethod": "$-3$으로 묶어 완전제곱식으로 고친 뒤 $p-q$를 계산한다.",
    "decisiveStep": "$-3(-9)=+27$ 부호 처리에 유의해 $q=5$를 구하는 단계",
    "crossConceptKeys": [
      "CC_COMPLETING_THE_SQUARE"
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
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "sin A 값으로 cos A 구하기",
    "category": "삼각비",
    "tags": [
      "삼각비의 관계",
      "피타고라스 정리"
    ],
    "content": "$\\angle\\mathrm{B}=90^\\circ$인 직각삼각형 $\\mathrm{ABC}$에서 $\\sin A=\\dfrac{2}{7}$일 때, $\\cos A$의 값은? (4점)",
    "choices": [
      "$\\dfrac{2\\sqrt{5}}{7}$",
      "$\\dfrac{5}{7}$",
      "$\\dfrac{6}{7}$",
      "$\\dfrac{3\\sqrt{5}}{7}$",
      "$\\dfrac{\\sqrt{53}}{7}$"
    ],
    "answer": "④",
    "solution": "예각 $A$에 대하여 $\\sin^2 A + \\cos^2 A = 1$이므로\n$$\\cos^2 A = 1 - \\left(\\dfrac{2}{7}\\right)^2 = 1 - \\dfrac{4}{49} = \\dfrac{45}{49}$$\n따라서 $\\cos A = \\dfrac{\\sqrt{45}}{7} = \\dfrac{3\\sqrt{5}}{7}$이다.\n따라서 정답은 ④이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "cos A 대신 sin A=2/7을 주고 cos A를 구하도록 조건과 목표를 맞바꾸었다.",
    "primaryMethod": "$\\sin^2 A+\\cos^2 A=1$을 이용해 $\\cos A$를 구하고 근호를 간단히 한다.",
    "decisiveStep": "$\\sqrt{45}=3\\sqrt{5}$로 근호 밖으로 꺼내는 단계",
    "crossConceptKeys": [
      "CC_TRIG_RATIO_DEFINITIONS",
      "CC_RADICAL_GEOMETRIC_APPLICATION"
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
    "conceptClusterKey": "꼭짓점이 x축 위에 있을 조건으로 상수 구하기",
    "category": "이차함수",
    "tags": [
      "표준형 변환",
      "x축 접점"
    ],
    "content": "이차함수 $y=2x^2-12x+a$의 그래프의 꼭짓점이 $x$축 위에 있을 때, 상수 $a$의 값은? (4점)",
    "choices": [
      "$18$",
      "$12$",
      "$9$",
      "$-9$",
      "$-18$"
    ],
    "answer": "①",
    "solution": "$y = 2(x^2 - 6x) + a = 2(x^2 - 6x + 9 - 9) + a = 2(x - 3)^2 - 18 + a$이므로 꼭짓점의 좌표는 $(3, a - 18)$이다.\n꼭짓점이 $x$축 위에 있으므로 $y$좌표가 $0$이어야 한다. 따라서 $a - 18 = 0$, 즉 $a = 18$이다.\n따라서 정답은 ①이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차항 계수가 2인 아래로 볼록 식 y=2x²-12x+a로 바꾸어 계수 분배를 점검한다.",
    "primaryMethod": "표준형 $2(x-3)^2 + a - 18$을 구한 뒤 꼭짓점의 $y$좌표가 $0$임을 푼다.",
    "decisiveStep": "$2(-9)=-18$이 상수항으로 나옴을 정확히 계산하는 단계",
    "crossConceptKeys": [
      "CC_COMPLETING_THE_SQUARE",
      "CC_QUADRATIC_GRAPH_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-052",
    "problemTypeKey": null,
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
    "conceptClusterKey": "꼭짓점과 한 점으로 이차함수 계수의 곱 구하기",
    "category": "이차함수",
    "tags": [
      "표준형",
      "계수 구하기"
    ],
    "content": "이차함수 $y=ax^2+bx+c$의 그래프의 꼭짓점의 좌표가 $(-1, -6)$이고 점 $(1, 2)$를 지날 때, $abc$의 값은? (4점)",
    "choices": [
      "$-48$",
      "$-32$",
      "$-16$",
      "$16$",
      "$32$"
    ],
    "answer": "②",
    "solution": "꼭짓점이 $(-1, -6)$이므로 $y = a(x + 1)^2 - 6$으로 놓을 수 있다.\n이 그래프가 점 $(1, 2)$를 지나므로 $2 = a(1 + 1)^2 - 6 = 4a - 6 \\implies 4a = 8 \\implies a = 2$이다.\n따라서 $y = 2(x + 1)^2 - 6 = 2x^2 + 4x - 4$이므로 $a=2, b=4, c=-4$이다.\n그러므로 $abc = 2 \\times 4 \\times (-4) = -32$이다.\n따라서 정답은 ②이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "y절편 대신 일반 점 (1, 2)와 제3사분면 꼭짓점 (-1, -6)을 주어 식을 세우게 했다.",
    "primaryMethod": "표준형에 점 $(1, 2)$를 대입해 $a=2$를 구하고 전개해 $abc$를 곱한다.",
    "decisiveStep": "$2=4a-6$에서 $a=2$를 구해 일반형으로 전개하는 단계",
    "crossConceptKeys": [
      "CC_QUADRATIC_GRAPH_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-054",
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
    "layoutTag": "grid",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "그래프에서 계수 부호를 판별해 계수 치환 그래프 개형 추론",
    "category": "이차함수",
    "tags": [
      "계수의 부호",
      "그래프 개형"
    ],
    "content": "그림은 주어진 조건을 만족하는 그래프의 한 예이다. 이차함수 $y=ax^2+bx+c$의 그래프가 아래로 볼록하고 축이 $y$축의 왼쪽에 있으며 $y$절편이 음수일 때, 이차함수 $y=cx^2+ax+b$의 그래프로 알맞은 것은? (4점)",
    "choices": [
      "위로 볼록하고, 축이 $y$축의 오른쪽에 있으며, $y$절편이 음수인 포물선",
      "아래로 볼록하고, 축이 $y$축의 오른쪽에 있으며, $y$절편이 양수인 포물선",
      "위로 볼록하고, 축이 $y$축의 왼쪽에 있으며, $y$절편이 양수인 포물선",
      "위로 볼록하고, 축이 $y$축의 오른쪽에 있으며, $y$절편이 양수인 포물선",
      "아래로 볼록하고, 축이 $y$축의 왼쪽에 있으며, $y$절편이 음수인 포물선"
    ],
    "answer": "④",
    "solution": "원래 그래프 $y=ax^2+bx+c$가 아래로 볼록하므로 $a > 0$이고, 축 $x=-\\dfrac{b}{2a}$가 $y$축의 왼쪽에 있으므로 $a$와 $b$의 부호가 같다. 즉 $b > 0$이다.\n또한 $y$절편이 음수이므로 $c < 0$이다.\n따라서 새로운 이차함수 $y = cx^2 + ax + b$에서\n* 이차항의 계수 $c < 0$이므로 **위로 볼록**하고,\n* 축의 방정식 $x = -\\dfrac{a}{2c}$는 $a > 0, c < 0$이므로 양수($y$축의 오른쪽)이며,\n* $y$절편 $b > 0$이므로 **$y$절편이 양수**이다.\n따라서 알맞은 것은 ④이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "piecewise-polynomial-spike-v1",
      "planPath": "23_왕운중_2학기_중간_중3_유사2_plans/q07-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원래 그래프 부호를 (a>0, b>0, c<0)으로 변경해 새 포물선 개형을 서술형 선지로 판별하게 했다.",
    "primaryMethod": "원래 그래프의 개형에서 $a>0, b>0, c<0$을 구한 뒤 $y=cx^2+ax+b$의 볼록·축·$y$절편을 판별한다.",
    "decisiveStep": "축 $x=-\\frac{a}{2c}$에서 $a>0, c<0$이므로 축이 양수(오른쪽)임을 판단하는 단계",
    "crossConceptKeys": [
      "CC_QUADRATIC_GRAPH_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/23_왕운중_2학기_중간_중3_유사2/q07-problem.svg",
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
    "conceptClusterKey": "특수각과 일반 예각의 삼각비 대소 비교",
    "category": "삼각비",
    "tags": [
      "삼각비의 대소 관계",
      "특수각의 삼각비"
    ],
    "content": "아래 표의 삼각비의 값을 그 크기가 큰 것부터 차례대로 나열할 때, 두 번째로 큰 것은? (4점)<br><table class=\"question-table\" style=\"width:100%;border-collapse:collapse;text-align:center\"><tr><td style=\"padding:4px;border:1px solid black\">기호</td><td style=\"padding:4px;border:1px solid black\">삼각비</td></tr><tr><td style=\"padding:4px;border:1px solid black\">ㄱ</td><td style=\"padding:4px;border:1px solid black\">$\\tan 55^\\circ$</td></tr><tr><td style=\"padding:4px;border:1px solid black\">ㄴ</td><td style=\"padding:4px;border:1px solid black\">$\\cos 0^\\circ$</td></tr><tr><td style=\"padding:4px;border:1px solid black\">ㄷ</td><td style=\"padding:4px;border:1px solid black\">$\\sin 50^\\circ$</td></tr><tr><td style=\"padding:4px;border:1px solid black\">ㄹ</td><td style=\"padding:4px;border:1px solid black\">$\\sin 45^\\circ$</td></tr><tr><td style=\"padding:4px;border:1px solid black\">ㅁ</td><td style=\"padding:4px;border:1px solid black\">$\\cos 60^\\circ$</td></tr></table>",
    "choices": [
      "ㅁ",
      "ㄴ",
      "ㄱ",
      "ㄹ",
      "ㄷ"
    ],
    "answer": "②",
    "solution": "각 삼각비의 값을 비교하면\n* $\\tan 55^\\circ > \\tan 45^\\circ = 1$\n* $\\cos 0^\\circ = 1$\n* $\\sin 50^\\circ > \\sin 45^\\circ = \\dfrac{\\sqrt{2}}{2} > \\cos 60^\\circ = \\dfrac{1}{2}$\n따라서 큰 것부터 나열하면 $\\tan 55^\\circ > \\cos 0^\\circ > \\sin 50^\\circ > \\sin 45^\\circ > \\cos 60^\\circ$이므로 두 번째로 큰 것은 ㄴ이다.\n따라서 정답은 ②이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "큰 것부터 나열로 순서를 반전시키고 45°·50°·55° 경계 비교를 포함했다.",
    "primaryMethod": "$\\tan 45^\\circ=1$과 $\\sin 45^\\circ=\\frac{\\sqrt{2}}{2}$를 기준점으로 삼아 5개 값의 크기를 비교한다.",
    "decisiveStep": "$\\tan 55^\\circ > 1 = \\cos 0^\\circ$임을 판별하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_ORDER",
      "CC_TRIG_RATIO"
    ],
    "conditionKeys": [],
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
    "conceptClusterKey": "삼각비의 표를 이용한 두 값의 합 계산",
    "category": "삼각비",
    "tags": [
      "삼각비의 표"
    ],
    "content": "[9-10] 다음 삼각비의 표를 보고 물음에 답하시오.<br><table class=\"question-table\" style=\"width:100%;border-collapse:collapse;text-align:center\"><tr><td style=\"padding:4px;border:1px solid black\">각</td><td style=\"padding:4px;border:1px solid black\">사인($\\sin$)</td><td style=\"padding:4px;border:1px solid black\">코사인($\\cos$)</td><td style=\"padding:4px;border:1px solid black\">탄젠트($\\tan$)</td></tr><tr><td style=\"padding:4px;border:1px solid black\">$23^\\circ$</td><td style=\"padding:4px;border:1px solid black\">$0.3907$</td><td style=\"padding:4px;border:1px solid black\">$0.9205$</td><td style=\"padding:4px;border:1px solid black\">$0.4245$</td></tr><tr><td style=\"padding:4px;border:1px solid black\">$24^\\circ$</td><td style=\"padding:4px;border:1px solid black\">$0.4067$</td><td style=\"padding:4px;border:1px solid black\">$0.9135$</td><td style=\"padding:4px;border:1px solid black\">$0.4452$</td></tr><tr><td style=\"padding:4px;border:1px solid black\">$25^\\circ$</td><td style=\"padding:4px;border:1px solid black\">$0.4226$</td><td style=\"padding:4px;border:1px solid black\">$0.9063$</td><td style=\"padding:4px;border:1px solid black\">$0.4663$</td></tr></table><br>$\\sin 25^\\circ + \\tan 23^\\circ$의 근삿값은? (3점)",
    "choices": [
      "$0.8152$",
      "$0.8312$",
      "$0.8401$",
      "$0.8471$",
      "$0.8678$"
    ],
    "answer": "④",
    "solution": "삼각비의 표에서 $\\sin 25^\\circ\\approx 0.4226$, $\\tan 23^\\circ\\approx 0.4245$이므로\n$$\\sin 25^\\circ + \\tan 23^\\circ\\approx 0.4226 + 0.4245 = 0.8471$$\n따라서 정답은 ④이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 표 1개 읽기에서 서로 다른 두 행·열의 값을 읽어 더하도록 발전시켰다.",
    "primaryMethod": "표에서 $25^\\circ$의 $\\sin$과 $23^\\circ$의 $\\tan$을 읽어 합산한다.",
    "decisiveStep": "소수 네 자리 덧셈을 정확히 수행하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_TABLE"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-055",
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
    "conceptClusterKey": "삼각비의 표와 여각 관계를 이용한 변의 길이 계산",
    "category": "삼각비",
    "tags": [
      "삼각비의 표",
      "여각의 삼각비"
    ],
    "content": "위 9번의 삼각비의 표를 이용하여, $\\angle\\mathrm{C}=90^\\circ$, $\\overline{\\mathrm{AB}}=10$, $\\angle\\mathrm{B}=66^\\circ$인 직각삼각형 $\\mathrm{ABC}$에서 선분 $\\overline{\\mathrm{AC}}$의 길이의 근삿값을 구하면? (4점)",
    "choices": [
      "$4.067$",
      "$9.063$",
      "$9.135$",
      "$9.205$",
      "$9.391$"
    ],
    "answer": "③",
    "solution": "$\\angle\\mathrm{C}=90^\\circ$, $\\angle\\mathrm{B}=66^\\circ$이므로 $\\angle\\mathrm{A} = 90^\\circ - 66^\\circ = 24^\\circ$이다.\n$\\overline{\\mathrm{AB}}=10$은 빗변이고 $\\overline{\\mathrm{AC}}$는 $\\angle\\mathrm{A}=24^\\circ$에 이웃한 변이므로\n$$\\overline{\\mathrm{AC}} = 10\\cos 24^\\circ = 10 \\times 0.9135 = 9.135$$\n따라서 정답은 ③이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "23_왕운중_2학기_중간_중3_유사2_plans/q10-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각도를 66°(여각 24°), 빗변을 10으로 바꾸고 목표 변을 AC로 전환했다.",
    "primaryMethod": "여각 $\\angle\\mathrm{A}=24^\\circ$를 구해 $\\overline{\\mathrm{AC}}=10\\cos 24^\\circ$를 계산한다.",
    "decisiveStep": "$\\sin 66^\\circ = \\cos 24^\\circ = 0.9135$를 표에서 찾는 단계",
    "crossConceptKeys": [
      "CC_TRIG_TABLE",
      "CC_COMPLEMENTARY_ANGLE_TRIG"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/23_왕운중_2학기_중간_중3_유사2/q10-problem.svg",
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "대각선 분할과 피타고라스 정리를 이용한 사각형의 넓이",
    "category": "삼각비",
    "tags": [
      "사각형의 넓이",
      "특수각의 삼각비"
    ],
    "content": "다음 그림과 같이 $\\overline{\\mathrm{AB}}=8$, $\\overline{\\mathrm{BC}}=12$, $\\angle\\mathrm{B}=60^\\circ$, $\\angle\\mathrm{ADC}=90^\\circ$, $\\overline{\\mathrm{AD}}=\\overline{\\mathrm{DC}}$인 사각형 $\\mathrm{ABCD}$의 넓이는? (4점)",
    "choices": [
      "$12+12\\sqrt{3}$",
      "$28+12\\sqrt{3}$",
      "$24+18\\sqrt{3}$",
      "$24+24\\sqrt{3}$",
      "$28+24\\sqrt{3}$"
    ],
    "answer": "⑤",
    "solution": "대각선 $\\overline{\\mathrm{AC}}$를 긋고, 꼭짓점 $\\mathrm{A}$에서 $\\overline{\\mathrm{BC}}$에 내린 수선의 발을 $H$라 하자.\n직각삼각형 $\\mathrm{ABH}$($\\angle\\mathrm{B}=60^\\circ$)에서 $\\overline{\\mathrm{AH}} = 8\\sin 60^\\circ = 4\\sqrt{3}$, $\\overline{\\mathrm{BH}} = 8\\cos 60^\\circ = 4$이다.\n따라서 $\\overline{\\mathrm{CH}} = 12 - 4 = 8$이므로 $\\overline{\\mathrm{AC}}^2 = (4\\sqrt{3})^2 + 8^2 = 48 + 64 = 112$이다.\n$\\triangle\\mathrm{ABC}$의 넓이는 $\\dfrac{1}{2} \\times 12 \\times 4\\sqrt{3} = 24\\sqrt{3}$이다.\n한편 $\\triangle\\mathrm{ACD}$는 $\\angle\\mathrm{D}=90^\\circ$인 직각이등변삼각형이므로 $2\\overline{\\mathrm{AD}}^2 = \\overline{\\mathrm{AC}}^2 = 112$, 즉 $\\overline{\\mathrm{AD}}^2 = 56$이고, $\\triangle\\mathrm{ACD}$의 넓이는 $\\dfrac{1}{2}\\overline{\\mathrm{AD}}^2 = 28$이다.\n따라서 사각형 $\\mathrm{ABCD}$의 넓이는 $28 + 24\\sqrt{3}$이다.\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "23_왕운중_2학기_중간_중3_유사2_plans/q11-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "변 길이를 AB=8, BC=12로 키우고 두 삼각형 넓이를 대각선 AC²=112로 연결하게 했다.",
    "primaryMethod": "$\\overline{\\mathrm{AC}}^2=112$를 구한 뒤 $\\triangle\\mathrm{ABC}$ 넓이와 직각이등변삼각형 $\\triangle\\mathrm{ACD}$ 넓이를 더한다.",
    "decisiveStep": "$\\triangle\\mathrm{ACD}$의 넓이가 $\\frac{1}{4}\\overline{\\mathrm{AC}}^2=28$임을 구하는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES",
      "CC_PYTHAGOREAN_THEOREM",
      "CC_TRIANGLE_AREA"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/23_왕운중_2학기_중간_중3_유사2/q11-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-062",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": null
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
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
    "conceptClusterKey": "단위 사분원에서 tan x°와 길이가 같은 선분",
    "category": "삼각비",
    "tags": [
      "사분원",
      "삼각비의 뜻"
    ],
    "content": "[12-13] 다음 그림과 같이 반지름의 길이가 $1$인 사분원($\\overline{\\mathrm{OA}}=\\overline{\\mathrm{OD}}=1$, $\\overline{\\mathrm{AB}}\\perp\\overline{\\mathrm{OD}}$, $\\overline{\\mathrm{CD}}\\perp\\overline{\\mathrm{OD}}$, $\\angle\\mathrm{AOB}=x^\\circ$, $\\angle\\mathrm{OAB}=z^\\circ$)이 있다. 점 $C$는 반직선 $OA$ 위에 있다.<br>$\\tan x^\\circ$의 값과 길이가 항상 같은 선분은? (3점)",
    "choices": [
      "$\\overline{\\mathrm{CD}}$",
      "$\\overline{\\mathrm{AB}}$",
      "$\\overline{\\mathrm{OD}}$",
      "$\\overline{\\mathrm{OB}}$",
      "$\\overline{\\mathrm{OA}}$"
    ],
    "answer": "①",
    "solution": "직각삼각형 $\\mathrm{OCD}$($\\angle\\mathrm{ODC}=90^\\circ$)에서 반지름 $\\overline{\\mathrm{OD}}=1$이므로\n$$\\tan x^\\circ = \\dfrac{\\overline{\\mathrm{CD}}}{\\overline{\\mathrm{OD}}} = \\dfrac{\\overline{\\mathrm{CD}}}{1} = \\overline{\\mathrm{CD}}$$\n따라서 길이가 같은 선분은 ①이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "23_왕운중_2학기_중간_중3_유사2_plans/q12-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "cos x°, sin x°에 이어 tan x°에 해당하는 외부 접선 CD를 묻도록 변경했다.",
    "primaryMethod": "반지름 $\\overline{\\mathrm{OD}}=1$이 밑변인 직각삼각형 $\\mathrm{OCD}$에서 $\\tan x^\\circ$를 읽는다.",
    "decisiveStep": "밑변이 $1$인 삼각형 $\\mathrm{OCD}$를 선택하는 단계",
    "crossConceptKeys": [
      "CC_UNIT_QUARTER_CIRCLE",
      "CC_TRIG_RATIO_DEFINITIONS"
    ],
    "conditionKeys": [
      "COND_ACUTE_ANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/23_왕운중_2학기_중간_중3_유사2/q12-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-055",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_BASIC_RELATION"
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
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "단위 사분원에서 두 선분의 비가 나타내는 삼각비",
    "category": "삼각비",
    "tags": [
      "사분원",
      "여각의 삼각비"
    ],
    "content": "위 12번 그림에서 $\\dfrac{\\overline{\\mathrm{OB}}}{\\overline{\\mathrm{AB}}}$의 값과 항상 같은 것은? (4점)",
    "choices": [
      "$\\tan x^\\circ$",
      "$\\cos x^\\circ$",
      "$\\tan z^\\circ$",
      "$\\sin x^\\circ$",
      "$\\sin z^\\circ$"
    ],
    "answer": "③",
    "solution": "직각삼각형 $\\mathrm{OAB}$($\\angle\\mathrm{OBA}=90^\\circ$)에서 $\\angle\\mathrm{OAB} = z^\\circ$에 대하여 대변이 $\\overline{\\mathrm{OB}}$, 이웃한 변이 $\\overline{\\mathrm{AB}}$이므로\n$$\\dfrac{\\overline{\\mathrm{OB}}}{\\overline{\\mathrm{AB}}} = \\tan z^\\circ$$\n따라서 정답은 ③이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "선분 이름 고르기에서 선분의 비 OB/AB가 나타내는 삼각비 찾기로 역방향 질문했다.",
    "primaryMethod": "직각삼각형 $\\mathrm{OAB}$에서 각 $z^\\circ$를 기준으로 대변과 이웃변의 비를 읽는다.",
    "decisiveStep": "$\\angle\\mathrm{OAB}=z^\\circ$의 대변이 $\\overline{\\mathrm{OB}}$, 이웃변이 $\\overline{\\mathrm{AB}}$임을 확인하는 단계",
    "crossConceptKeys": [
      "CC_UNIT_QUARTER_CIRCLE",
      "CC_TRIG_RATIO_DEFINITIONS"
    ],
    "conditionKeys": [
      "COND_ACUTE_ANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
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
    "conceptClusterKey": "직각삼각형 중점과 특수각을 이용한 tan 값 계산",
    "category": "삼각비",
    "tags": [
      "특수각의 삼각비",
      "중점"
    ],
    "content": "그림과 같이 $\\angle\\mathrm{C}=90^\\circ$인 직각삼각형 $\\mathrm{ABC}$에서 점 $D$는 변 $AC$ 위에 있고 $\\overline{\\mathrm{AD}}=\\overline{\\mathrm{CD}}$이고 $\\overline{\\mathrm{AB}}=12\\,\\mathrm{cm}$, $\\angle\\mathrm{A}=60^\\circ$일 때, $\\tan(\\angle\\mathrm{BDC})$의 값은? (4점)",
    "choices": [
      "$\\dfrac{\\sqrt{3}}{2}$",
      "$\\sqrt{3}$",
      "$\\dfrac{3\\sqrt{3}}{2}$",
      "$3$",
      "$2\\sqrt{3}$"
    ],
    "answer": "⑤",
    "solution": "직각삼각형 $\\mathrm{ABC}$($\\angle\\mathrm{C}=90^\\circ$, $\\angle\\mathrm{A}=60^\\circ$)에서\n$$\\overline{\\mathrm{BC}} = 12\\sin 60^\\circ = 6\\sqrt{3}\\,\\mathrm{cm}, \\qquad \\overline{\\mathrm{AC}} = 12\\cos 60^\\circ = 6\\,\\mathrm{cm}$$\n$\\overline{\\mathrm{AD}}=\\overline{\\mathrm{CD}}$이므로 $\\overline{\\mathrm{CD}} = \\dfrac{1}{2}\\overline{\\mathrm{AC}} = 3\\,\\mathrm{cm}$이다.\n따라서 직각삼각형 $\\mathrm{DBC}$에서 $\\tan(\\angle\\mathrm{BDC}) = \\dfrac{\\overline{\\mathrm{BC}}}{\\overline{\\mathrm{CD}}} = \\dfrac{6\\sqrt{3}}{3} = 2\\sqrt{3}$이다.\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "23_왕운중_2학기_중간_중3_유사2_plans/q14-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "∠A를 30°에서 60°로, AB=12cm로 바꾸어 새로운 탄젠트 값 2√3을 구하게 했다.",
    "primaryMethod": "$60^\\circ$ 삼각비로 $\\overline{\\mathrm{BC}}, \\overline{\\mathrm{AC}}$를 구한 뒤 절반 $\\overline{\\mathrm{CD}}=3$으로 $\\tan(\\angle\\mathrm{BDC})$를 구한다.",
    "decisiveStep": "$\\overline{\\mathrm{CD}}=3$과 $\\overline{\\mathrm{BC}}=6\\sqrt{3}$의 비를 구하는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES",
      "CC_TRIG_RATIO_DEFINITIONS"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/23_왕운중_2학기_중간_중3_유사2/q14-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-059",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": "TPL_TRIG_APPLICATION_DIRECT_MEASURE"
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
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "합동인 두 포물선 사이의 넓이(평행이동 등적변형)",
    "category": "이차함수",
    "tags": [
      "이차함수의 평행이동",
      "도형의 넓이"
    ],
    "content": "두 이차함수 $f(x)=x^2-4x-5$, $g(x)=x^2-10x+25$의 그래프의 꼭짓점을 각각 $P$, $Q$라 하자. $2\\le x\\le5$에서 두 그래프 사이의 넓이는? (4점)",
    "choices": [
      "$12$",
      "$18$",
      "$21$",
      "$24$",
      "$27$"
    ],
    "answer": "⑤",
    "solution": "$f(x)=(x-2)^2-9$, $g(x)=(x-5)^2$이므로 꼭짓점은 각각 $P(2,-9)$, $Q(5,0)$이다.\n$2\\le x\\le5$에서 $f(x)\\le0$, $g(x)\\ge0$이다.\n$x$축과 $y=g(x)$ 사이의 부분을 두 직선 $x=2$, $x=5$의 한가운데인 직선 $x=\\dfrac{7}{2}$에 대하여 대칭이동하면 $x$축과 $y=(x-2)^2$ 사이의 부분이 된다.\n이 부분을 아래로 $9$만큼 평행이동하면 직선 $y=-9$와 $y=f(x)$ 사이에 꼭 맞는다.\n따라서 옮긴 부분과 원래 $x$축 아래의 부분을 합치면 가로가 $5-2=3$, 세로가 $9$인 직사각형이 된다.\n$$3\\times9=27$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "piecewise-polynomial-spike-v1",
      "planPath": "23_왕운중_2학기_중간_중3_유사2_plans/q15-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "꼭짓점이 P(2,-9), Q(5,0)인 두 합동 포물선으로 바꾸어 등적변형 넓이 27을 구하게 했다.",
    "primaryMethod": "위쪽 부분을 좌우로 뒤집고 아래로 평행이동하여 직사각형을 완성한다.",
    "decisiveStep": "$g(7-x)-9=f(x)$이므로 옮긴 부분의 곡선 경계가 아래쪽 포물선과 겹친다.",
    "crossConceptKeys": [
      "CC_QUADRATIC_TRANSLATION",
      "CC_TRIANGLE_AREA"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/23_왕운중_2학기_중간_중3_유사2/q15-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-049",
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 5.0,
    "score": 5.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "축의 방정식과 한 근의 대칭성을 이용한 계수·함숫값 부호 판별",
    "category": "이차함수",
    "tags": [
      "계수의 부호",
      "대칭축"
    ],
    "content": "이차함수 $y=ax^2+bx+c$의 그래프가 아래로 볼록하고, 축의 방정식이 $x=\\dfrac{1}{2}$이며 점 $A\\left(\\dfrac{7}{8}, 0\\right)$을 지날 때, 다음 중 옳지 않은 것은? (5점)",
    "choices": [
      "$a > 0$",
      "$c < 0$",
      "$b < 0$",
      "$a + 3b + 9c < 0$",
      "$a + b + c > 0$"
    ],
    "answer": "②",
    "solution": "그래프가 아래로 볼록하므로 $a > 0$이다.\n축이 $x=\\dfrac{1}{2}$이고 한 $x$절편이 $\\dfrac{7}{8}$이므로 다른 $x$절편은 $2 \\times \\dfrac{1}{2} - \\dfrac{7}{8} = \\dfrac{1}{8}$이다.\n따라서 $f(x) = a\\left(x - \\dfrac{1}{8}\\right)\\left(x - \\dfrac{7}{8}\\right) = a\\left(x^2 - x + \\dfrac{7}{64}\\right)$이므로 $b = -a < 0$, $c = \\dfrac{7}{64}a > 0$이다.\n또한 $a+b+c = f(1) > 0$이고, $\\dfrac{1}{8} < \\dfrac{1}{3} < \\dfrac{7}{8}$이므로 $f\\left(\\dfrac{1}{3}\\right) = \\dfrac{1}{9}(a+3b+9c) < 0$, 즉 $a+3b+9c < 0$이다.\n그러므로 $c < 0$이라고 한 선지가 옳지 않다.\n따라서 정답은 ②이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "piecewise-polynomial-spike-v1",
      "planPath": "23_왕운중_2학기_중간_중3_유사2_plans/q16-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "아래로 볼록(a>0)과 x절편 (7/8, 0)으로 조건을 바꾸어 옳지 않은 부등식을 판별하게 했다.",
    "primaryMethod": "축 $x=\\frac{1}{2}$ 대칭성으로 나머지 근 $\\frac{1}{8}$을 찾고 $f(x)$의 계수·함숫값 부호를 검증한다.",
    "decisiveStep": "두 근이 모두 양수($\\frac{1}{8}, \\frac{7}{8}$)이고 $a>0$이므로 $y$절편 $c>0$임을 확인하는 단계",
    "crossConceptKeys": [
      "CC_QUADRATIC_INTERCEPTS",
      "CC_PARABOLA_AXIS_SYMMETRY"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/23_왕운중_2학기_중간_중3_유사2/q16-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-048",
    "problemTypeKey": "PT_H1_QUADRATIC_RECONSTRUCTION",
    "templateKey": null
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 5.0,
    "score": 5.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "눈높이를 고려한 깃대의 높이 실생활 문제",
    "category": "삼각비",
    "tags": [
      "실생활 활용",
      "삼각비의 값"
    ],
    "content": "그림과 같이 창호가 깃대로부터 $20\\,\\mathrm{m}$ 떨어진 지점에서 깃대의 꼭대기를 올려본 각의 크기가 $36^\\circ$이었다. 창호의 눈높이가 $1.7\\,\\mathrm{m}$일 때, 깃대의 높이는? (단, $\\sin 36^\\circ=0.59$, $\\cos 36^\\circ=0.81$, $\\tan 36^\\circ=0.73$이다.) (5점)",
    "choices": [
      "$13.5\\,\\mathrm{m}$",
      "$14.6\\,\\mathrm{m}$",
      "$16.3\\,\\mathrm{m}$",
      "$17.9\\,\\mathrm{m}$",
      "$18.3\\,\\mathrm{m}$"
    ],
    "answer": "③",
    "solution": "눈높이 위쪽 깃대의 높이를 $h\\,\\mathrm{m}$라 하면 $\\tan 36^\\circ = \\dfrac{h}{20}$이므로 $h = 20 \\times 0.73 = 14.6\\,\\mathrm{m}$이다.\n여기에 눈높이 $1.7\\,\\mathrm{m}$를 더하면 깃대의 높이는 $14.6 + 1.7 = 16.3\\,\\mathrm{m}$이다.\n따라서 정답은 ③이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "23_왕운중_2학기_중간_중3_유사2_plans/q17-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "거리 20m, 각도 36°, 눈높이 1.7m로 수치를 교체했다.",
    "primaryMethod": "$20\\tan 36^\\circ$에 눈높이 $1.7\\,\\mathrm{m}$를 더한다.",
    "decisiveStep": "$\\tan 36^\\circ=0.73$을 선택해 $20\\times 0.73 + 1.7$을 계산하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_TABLE"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/23_왕운중_2학기_중간_중3_유사2/q17-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-064",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": null
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 5.0,
    "score": 5.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M2-07",
    "subUnitKey": "M2-07-PYTHAGOREAN_APPLICATION",
    "conceptClusterKey": "직사각형 종이 접기에서 피타고라스 정리로 선분 길이 구하기",
    "category": "피타고라스 정리",
    "tags": [
      "종이접기",
      "피타고라스 정리"
    ],
    "content": "그림과 같은 $\\overline{\\mathrm{AB}}=12$, $\\overline{\\mathrm{AD}}=13$인 직사각형 $\\mathrm{ABCD}$에서 변 $CD$ 위의 점 $F$를 잡고 $\\overline{\\mathrm{AF}}$를 접는 선으로 하여 꼭짓점 $\\mathrm{D}$가 $\\overline{\\mathrm{BC}}$ 위의 점 $\\mathrm{E}$에 오도록 접었다. 이때, $\\overline{\\mathrm{FC}}$의 길이는? (5점)",
    "choices": [
      "$\\dfrac{13}{3}$",
      "$4$",
      "$\\dfrac{11}{3}$",
      "$\\dfrac{10}{3}$",
      "$3$"
    ],
    "answer": "④",
    "solution": "접기에 의해 $\\overline{\\mathrm{AE}} = \\overline{\\mathrm{AD}} = 13$이다.\n직각삼각형 $\\mathrm{ABE}$($\\angle\\mathrm{B}=90^\\circ$)에서 $\\overline{\\mathrm{BE}} = \\sqrt{13^2 - 12^2} = \\sqrt{169 - 144} = 5$이므로 $\\overline{\\mathrm{EC}} = 13 - 5 = 8$이다.\n$\\overline{\\mathrm{FC}} = x$라 하면 $\\overline{\\mathrm{EF}} = \\overline{\\mathrm{DF}} = 12 - x$이므로 직각삼각형 $\\mathrm{ECF}$에서 피타고라스 정리에 의해\n$$(12 - x)^2 = x^2 + 8^2 \\implies 144 - 24x + x^2 = x^2 + 64 \\implies 24x = 80 \\implies x = \\dfrac{10}{3}$$\n따라서 정답은 ④이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "23_왕운중_2학기_중간_중3_유사2_plans/q18-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "5-12-13 직각삼각형이 나오도록 AB=12, AD=13으로 수치를 변경해 분수 답 10/3을 구하게 했다.",
    "primaryMethod": "$\\triangle\\mathrm{ABE}$에서 $\\overline{\\mathrm{BE}}=5$를 구해 $\\overline{\\mathrm{EC}}=8$을 얻고 $\\triangle\\mathrm{ECF}$에 피타고라스 정리를 적용한다.",
    "decisiveStep": "$(12-x)^2 = x^2 + 8^2$ 방정식을 푸는 단계",
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM",
      "CC_RECTANGLE_FOLDING"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/23_왕운중_2학기_중간_중3_유사2/q18-problem.svg",
    "rpmPrimaryRecordId": "M2-RPM-105",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 5.0,
    "score": 5.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "이차함수의 함숫값 계산과 분수식",
    "category": "이차함수",
    "tags": [
      "함숫값",
      "이차함수의 뜻"
    ],
    "content": "이차함수 $f(x)=x^2-6x+5$에 대하여 $\\dfrac{f(8)-f(0)}{f(6)-f(1)}$의 값은? (5점)",
    "choices": [
      "$\\dfrac{16}{5}$",
      "$\\dfrac{11}{5}$",
      "$1$",
      "$0$",
      "$-1$"
    ],
    "answer": "①",
    "solution": "네 함숫값을 각각 계산하면\n$f(8) = 8^2 - 6(8) + 5 = 64 - 48 + 5 = 21$, $f(0) = 5$, $f(6) = 36 - 36 + 5 = 5$, $f(1) = 1 - 6 + 5 = 0$이다.\n따라서\n$$\\dfrac{f(8) - f(0)}{f(6) - f(1)} = \\dfrac{21 - 5}{5 - 0} = \\dfrac{16}{5}$$\n따라서 정답은 ①이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "아래로 볼록 식 f(x)=x²-6x+5와 -1이 아닌 분수비 16/5가 나오도록 함숫값 쌍을 새로 구성했다.",
    "primaryMethod": "네 함숫값 $f(8), f(0), f(6), f(1)$을 각각 정확히 계산해 분수 값을 구한다.",
    "decisiveStep": "네 함숫값을 빠짐없이 대입해 $21, 5, 5, 0$을 구하는 단계",
    "crossConceptKeys": [
      "CC_QUADRATIC_FUNCTIONS",
      "CC_ARITHMETIC_SIMPLIFICATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-044",
    "problemTypeKey": "PT_FUNCTION_VALUE",
    "templateKey": "TPL_FUNCTION_VALUE_DIRECT"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 5.0,
    "score": 5.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "정삼각형의 외접원·내접원 반지름과 넓이",
    "category": "삼각비",
    "tags": [
      "정삼각형",
      "외접원과 내접원",
      "삼각비"
    ],
    "content": "정삼각형의 외접원과 내접원의 넓이의 차가 $48\\pi\\,\\mathrm{cm}^2$일 때, 삼각비를 이용하여 외접원의 반지름의 길이, 내접원의 반지름의 길이, 정삼각형의 넓이를 차례대로 구하면? (단위: $\\mathrm{cm},\\ \\mathrm{cm},\\ \\mathrm{cm}^2$) (5점)",
    "choices": [
      "$8,\\ 4,\\ 24\\sqrt{3}$",
      "$6,\\ 3,\\ 27\\sqrt{3}$",
      "$8,\\ 4,\\ 48\\sqrt{3}$",
      "$8,\\ 2,\\ 48\\sqrt{3}$",
      "$4,\\ 2,\\ 12\\sqrt{3}$"
    ],
    "answer": "③",
    "solution": "정삼각형의 외접원과 내접원의 중심 $\\mathrm{O}$는 일치하고, 중심 $\\mathrm{O}$에서 한 변 $\\mathrm{BC}$에 내린 수선의 발을 $M$이라 하면 직각삼각형 $\\mathrm{OBM}$에서 $\\angle\\mathrm{OBM}=30^\\circ$이다.\n내접원의 반지름을 $\\overline{\\mathrm{OM}}=r$이라 하면 외접원의 반지름은 $\\overline{\\mathrm{OB}}=2r$이다.\n두 원의 넓이의 차가 $48\\pi$이므로 $\\pi(2r)^2 - \\pi r^2 = 3\\pi r^2 = 48\\pi \\implies r^2 = 16 \\implies r = 4\\,\\mathrm{cm}$, 외접원의 반지름은 $8\\,\\mathrm{cm}$이다.\n또한 $\\overline{\\mathrm{BM}} = 4\\div\\tan 30^\\circ = 4\\sqrt{3}\\,\\mathrm{cm}$이므로 정삼각형의 한 변의 길이는 $8\\sqrt{3}\\,\\mathrm{cm}$, 넓이는 $\\dfrac{\\sqrt{3}}{4}(8\\sqrt{3})^2 = 48\\sqrt{3}\\,\\mathrm{cm}^2$이다.\n따라서 정답은 ③이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "넓이 차를 48π cm²로 변경해 반지름 (8, 4)와 넓이 48√3을 구하게 했다.",
    "primaryMethod": "$R=2r$ 관계를 이용해 $3\\pi r^2=48\\pi$에서 $r=4, R=8$을 구하고 한 변 길이로 넓이를 구한다.",
    "decisiveStep": "$30^\\circ$ 직각삼각형에서 $R=2r$과 한 변 $2r\\sqrt{3}$을 도출하는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES",
      "CC_EQUILATERAL_TRIANGLE_AREA",
      "CC_ANNULUS_AREA"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-066",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": "TPL_TRIG_APPLICATION_CHAINED_MEASURE"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "서술형 1",
    "sourceOrdinal": 21,
    "points": 4.0,
    "score": 4.0,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "둔각삼각형의 넓이 구하기 서술형",
    "category": "삼각비",
    "tags": [
      "삼각형의 넓이",
      "둔각삼각형",
      "서술형"
    ],
    "content": "[서술형 1] 그림과 같이 $\\overline{\\mathrm{AC}}=8\\,\\mathrm{cm}$, $\\overline{\\mathrm{AB}}=12\\,\\mathrm{cm}$, $\\angle\\mathrm{CAB}=150^\\circ$인 $\\triangle\\mathrm{ABC}$의 넓이를 구하고 그 과정을 서술하여라. (4점)",
    "choices": [],
    "answer": "$24\\,\\mathrm{cm}^2$",
    "solution": "두 변의 길이와 그 끼인각이 주어졌으므로 삼각형의 넓이 공식 $S = \\dfrac{1}{2}ab\\sin(180^\\circ - A)$를 이용한다.\n$\\overline{\\mathrm{AC}}=8\\,\\mathrm{cm}$, $\\overline{\\mathrm{AB}}=12\\,\\mathrm{cm}$, $\\angle\\mathrm{CAB}=150^\\circ$이므로\n$$S = \\dfrac{1}{2} \\times 8 \\times 12 \\times \\sin(180^\\circ - 150^\\circ) = 48 \\times \\sin 30^\\circ = 48 \\times \\dfrac{1}{2} = 24\\,\\mathrm{cm}^2$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "23_왕운중_2학기_중간_중3_유사2_plans/q21-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "둔각을 120°에서 150°로, 두 변을 8, 12로 변경했다.",
    "primaryMethod": "$\\frac{1}{2} \\cdot 8 \\cdot 12 \\cdot \\sin 30^\\circ$를 계산한다.",
    "decisiveStep": "$\\sin(180^\\circ-150^\\circ)=\\sin 30^\\circ=\\frac{1}{2}$을 적용하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_TRIANGLE_AREA",
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/23_왕운중_2학기_중간_중3_유사2/q21-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-061",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": null
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "서술형 2",
    "sourceOrdinal": 22,
    "points": 5.0,
    "score": 5.0,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "세 점이 주어진 이차함수의 식 구하기",
    "category": "이차함수",
    "tags": [
      "이차함수 식 구하기",
      "연립방정식",
      "서술형"
    ],
    "content": "[서술형 2] 세 점 $(0, -3)$, $(1, 2)$, $(2, 3)$을 지나는 포물선을 그래프로 하는 이차함수의 식을 구하고 그 과정을 서술하여라. (5점)",
    "choices": [],
    "answer": "$y=-2x^2+7x-3$",
    "solution": "이차함수의 식을 $y = ax^2 + bx + c$라 하자.\n점 $(0, -3)$을 지나므로 $c = -3$이다.\n점 $(1, 2)$를 대입하면 $a + b - 3 = 2 \\implies a + b = 5$이고,\n점 $(2, 3)$을 대입하면 $4a + 2b - 3 = 3 \\implies 4a + 2b = 6 \\implies 2a + b = 3$이다.\n두 식 $a + b = 5$, $2a + b = 3$을 연립하여 풀면 $a = -2$, $b = 7$이다.\n따라서 구하는 이차함수의 식은 $y = -2x^2 + 7x - 3$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차항 계수가 -2인 새로운 세 점 좌표로 연립방정식 풀이를 확인한다.",
    "primaryMethod": "일반형 $y=ax^2+bx+c$에 $y$절편과 두 점을 대입해 $a, b$를 연립으로 푼다.",
    "decisiveStep": "$a+b=5$와 $2a+b=3$을 연립해 $a=-2, b=7$을 구하는 단계",
    "crossConceptKeys": [
      "CC_QUADRATIC_GENERAL_FORM",
      "CC_SIMULTANEOUS_LINEAR_EQUATIONS"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-054",
    "problemTypeKey": "PT_H1_QUADRATIC_RECONSTRUCTION",
    "templateKey": null
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "서술형 3",
    "sourceOrdinal": 23,
    "points": 5.0,
    "score": 5.0,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "두 지점에서 올려다본 각을 이용한 나무의 높이",
    "category": "삼각비",
    "tags": [
      "측량과 삼각비",
      "높이 구하기",
      "서술형"
    ],
    "content": "[서술형 3] 그림에서 나무의 밑점을 사이에 두고 일직선 위에 있는 두 지점 $\\mathrm{B}$, $\\mathrm{C}$ 사이의 거리가 $20\\,\\mathrm{m}$이고, $\\mathrm{B}$ 지점에서 나무의 꼭대기를 올려다본 각은 $45^\\circ$, $\\mathrm{C}$ 지점에서 나무의 꼭대기를 올려다본 각은 $30^\\circ$일 때, 나무의 높이를 구하고 그 과정을 서술하여라. (5점)",
    "choices": [],
    "answer": "$10(\\sqrt{3}-1)\\,\\mathrm{m}$",
    "solution": "나무의 높이를 $h\\,\\mathrm{m}$, 나무 밑동에서 지점 $\\mathrm{B}$까지의 거리를 $x\\,\\mathrm{m}$라 하자.\n$\\mathrm{B}$ 지점 쪽 직각삼각형에서 $\\tan 45^\\circ = \\dfrac{h}{x} = 1$이므로 $x = h$이다.\n$\\mathrm{C}$ 지점 쪽 직각삼각형에서 나무 밑동에서 $\\mathrm{C}$까지의 거리는 $20 - h\\,\\mathrm{m}$이므로 $\\tan 30^\\circ = \\dfrac{h}{20 - h} = \\dfrac{1}{\\sqrt{3}}$이다.\n따라서 $\\sqrt{3}h = 20 - h \\implies (\\sqrt{3} + 1)h = 20$이므로\n$$h = \\dfrac{20}{\\sqrt{3} + 1} = \\dfrac{20(\\sqrt{3} - 1)}{2} = 10(\\sqrt{3} - 1)\\,\\mathrm{m}$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "23_왕운중_2학기_중간_중3_유사2_plans/q23-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 지점 사이 거리를 20m로 변경했다.",
    "primaryMethod": "높이 $h$로 두 수평 거리를 나타낸 뒤 합이 $20$임을 풀어 유리화한다.",
    "decisiveStep": "$(\\sqrt{3}+1)h=20$의 분모를 유리화하는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES",
      "CC_RADICAL_RATIONALIZATION"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/23_왕운중_2학기_중간_중3_유사2/q23-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-064",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": null
  },
  {
    "id": 24,
    "sourceQid": "24",
    "sourceQuestionNo": "24",
    "displayNo": "서술형 4",
    "sourceOrdinal": 24,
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
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "정육면체 내부 이등변삼각형의 넓이·수선을 이용한 cos x° 구하기",
    "category": "삼각비",
    "tags": [
      "입체도형과 삼각비",
      "피타고라스 정리",
      "서술형"
    ],
    "content": "[서술형 4] 그림과 같이 한 모서리의 길이가 $6$인 정육면체 $\\mathrm{ABCD-EFGH}$에서 모서리 $\\mathrm{AD}$의 중점을 $M$이라 하자. $\\angle\\mathrm{FMG}=x^\\circ$일 때, $\\cos x^\\circ$의 값을 구하는 과정을 서술하여라. (6점)",
    "choices": [],
    "answer": "$\\dfrac{7}{9}$",
    "solution": "정사각형 면의 대각선 길이는 $\\overline{\\mathrm{AF}} = \\overline{\\mathrm{DG}} = 6\\sqrt{2}$이고, $M$이 $\\overline{\\mathrm{AD}}$의 중점이므로 $\\overline{\\mathrm{AM}} = \\overline{\\mathrm{DM}} = 3$이다.\n$\\overline{\\mathrm{AM}} \\perp \\overline{\\mathrm{AF}}$이므로 직각삼각형 $\\mathrm{FAM}$에서\n$$\\overline{\\mathrm{FM}} = \\overline{\\mathrm{GM}} = \\sqrt{(6\\sqrt{2})^2 + 3^2} = \\sqrt{72 + 9} = \\sqrt{81} = 9$$\n$\\overline{\\mathrm{FG}}=6$의 중점을 $N$이라 하면 이등변삼각형 $\\mathrm{FMG}$의 높이 $\\overline{\\mathrm{MN}} = \\sqrt{9^2 - 3^2} = \\sqrt{72} = 6\\sqrt{2}$이다.\n이제 점 $\\mathrm{F}$에서 $\\overline{\\mathrm{GM}}$에 내린 수선의 발을 $K$라 하면 $\\triangle\\mathrm{FMG}$의 넓이 비교에 의해\n$$\\dfrac{1}{2} \\times 6 \\times 6\\sqrt{2} = \\dfrac{1}{2} \\times 9 \\times \\overline{\\mathrm{FK}} \\implies \\overline{\\mathrm{FK}} = 4\\sqrt{2}$$\n직각삼각형 $\\mathrm{FMK}$에서 피타고라스 정리에 의해\n$$\\overline{\\mathrm{MK}} = \\sqrt{\\overline{\\mathrm{FM}}^2 - \\overline{\\mathrm{FK}}^2} = \\sqrt{9^2 - (4\\sqrt{2})^2} = \\sqrt{81 - 32} = \\sqrt{49} = 7$$\n따라서 $\\cos x^\\circ = \\dfrac{\\overline{\\mathrm{MK}}}{\\overline{\\mathrm{FM}}} = \\dfrac{7}{9}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "23_왕운중_2학기_중간_중3_유사2_plans/q24-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "모서리 길이를 6으로 키우고 sin x°에서 한 단계 더 나아가 수선 FH와 피타고라스 정리로 cos x°=7/9를 구하게 했다.",
    "primaryMethod": "이등변삼각형 $\\triangle\\mathrm{FMG}$의 넓이로 수선 $\\overline{\\mathrm{FH}}=4\\sqrt{2}$를 구한 뒤 피타고라스 정리로 $\\overline{\\mathrm{MH}}=7$을 구해 $\\cos x^\\circ$를 계산한다.",
    "decisiveStep": "넓이 비교로 $\\overline{\\mathrm{FH}}=4\\sqrt{2}$를 구하고 $\\sqrt{9^2-(4\\sqrt{2})^2}=7$을 얻는 단계",
    "crossConceptKeys": [
      "CC_ISOSCELES_TRIANGLE",
      "CC_PYTHAGOREAN_THEOREM",
      "CC_TRIG_RATIO_DEFINITIONS"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/23_왕운중_2학기_중간_중3_유사2/q24-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-059",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": "TPL_TRIG_APPLICATION_DIRECT_MEASURE"
  }
];
