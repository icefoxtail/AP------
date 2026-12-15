window.examTitle = "22_매산중_2학기_중간_중3_유사2";
window.examDisplayTitle = "2022 매산중 2학기 중간고사 중3 수학 유사2";
window.examMeta = {
  "stem": "22_매산중_2학기_중간_중3_유사2",
  "sourceArchiveFile": "original/middle/m3/2mid/22_매산중_2학기_중간_중3_수학.js",
  "examFolder": "2mid",
  "grade": "중3",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 24,
  "totalScore": 100.0,
  "ans_seq": [
    4,
    2,
    1,
    1,
    5,
    3,
    5,
    1,
    4,
    5,
    3,
    1,
    2,
    2,
    4,
    3,
    4,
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
    "conceptClusterKey": "식의 정리를 통한 이차함수 판별",
    "category": "이차함수의 뜻",
    "tags": [
      "이차함수의 뜻",
      "식의 판별"
    ],
    "content": "다음 중 $y$가 $x$에 대한 이차함수인 것은? (3점)",
    "choices": [
      "$y = 2x - 7$",
      "$y = x^3 - 2x^2$",
      "$y = (x+2)^2 - x^2$",
      "$y = (x-1)^2 - 3$",
      "$y = \\dfrac{3}{x^2} + 1$"
    ],
    "answer": "④",
    "solution": "각 식을 $y = ax^2 + bx + c$ 꼴로 정리하여 $a \\neq 0$인 이차식인지 확인한다.\n$y = (x+2)^2 - x^2 = 4x + 4$이므로 일차함수이고, $y = 2x - 7$도 일차함수이다.\n$y = \\dfrac{3}{x^2} + 1$은 분모에 $x^2$이 있고, $y = x^3 - 2x^2$은 삼차함수이다.\n$y = (x-1)^2 - 3 = x^2 - 2x - 2$는 $x$에 대한 이차식이므로 이차함수이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단항식 대신 완전제곱식 전개 및 소거 오답을 포함해 이차함수 뜻을 확인한다.",
    "primaryMethod": "우변을 전개하여 $x^2$ 항이 살아남는 이차식인지 판별한다.",
    "decisiveStep": "$(x+2)^2 - x^2$에서 $x^2$ 항이 소거됨을 구분하는 단계",
    "crossConceptKeys": [
      "CC_QUADRATIC_DEF"
    ],
    "conditionKeys": [
      "COND_NONZERO_A"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-043",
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
    "conceptClusterKey": "문장제 상황에서 이차함수 관계식 세우기",
    "category": "이차함수의 뜻",
    "tags": [
      "이차함수의 뜻",
      "문장제"
    ],
    "content": "다음 중 $y$가 $x$에 대한 이차함수인 것은? (4점)",
    "choices": [
      "넓이가 $36\\text{ cm}^2$이고 가로의 길이가 $x\\text{ cm}$인 직사각형의 세로의 길이 $y\\text{ cm}$",
      "윗변의 길이가 $x\\text{ cm}$, 아랫변의 길이가 $(x+4)\\text{ cm}$, 높이가 $x\\text{ cm}$인 사다리꼴의 넓이 $y\\text{ cm}^2$",
      "한 변의 길이가 $x\\text{ cm}$인 정오각형의 둘레의 길이 $y\\text{ cm}$",
      "반지름의 길이가 $x\\text{ cm}$인 원의 둘레의 길이 $y\\text{ cm}$",
      "밑변의 길이가 $(x+2)\\text{ cm}$, 높이가 $6\\text{ cm}$인 평행사변형의 넓이 $y\\text{ cm}^2$"
    ],
    "answer": "②",
    "solution": "각 상황을 $x$와 $y$의 관계식으로 나타내면 다음과 같다.\n정오각형의 둘레의 길이는 $y = 5x$, 평행사변형의 넓이는 $y = 6(x+2) = 6x+12$로 일차함수이다.\n직사각형의 세로의 길이는 $y = \\dfrac{36}{x}$이므로 반비례 관계이고, 원의 둘레의 길이는 $y = 2\\pi x$로 일차함수이다.\n사다리꼴의 넓이는 $y = \\dfrac{1}{2}\\{x + (x+4)\\} \\cdot x = x^2 + 2x$이므로 $y$는 $x$에 대한 이차함수이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사다리꼴 넓이 공식으로 관계식을 세워 이차함수 여부를 판별하게 했다.",
    "primaryMethod": "각 도형·상황을 관계식으로 세워 $x^2$ 항의 존재를 확인한다.",
    "decisiveStep": "사다리꼴 넓이 $\\frac{1}{2}(2x+4)x = x^2+2x$를 정리하는 단계",
    "crossConceptKeys": [
      "CC_QUADRATIC_DEF"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-043",
    "problemTypeKey": null,
    "templateKey": null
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
    "conceptClusterKey": "이차함수 그래프 위의 점 판별",
    "category": "이차함수의 그래프",
    "tags": [
      "이차함수의 그래프",
      "대입"
    ],
    "content": "다음 중 이차함수 $y = -\\dfrac{1}{2}x^2$의 그래프 위의 점은? (3점)",
    "choices": [
      "$(-4, -8)$",
      "$(2, -1)$",
      "$(-2, 2)$",
      "$(4, 8)$",
      "$(6, -12)$"
    ],
    "answer": "①",
    "solution": "각 점의 좌표를 $y = -\\dfrac{1}{2}x^2$에 대입한다.\n$x = -2$일 때 $y = -\\dfrac{1}{2}(-2)^2 = -2 \\neq 2$, $x = 2$일 때 $y = -2 \\neq -1$이다.\n$x = -4$일 때 $y = -\\dfrac{1}{2}(-4)^2 = -8$이므로 점 $(-4, -8)$은 그래프 위의 점이다.\n$x = 4$일 때 $y = -8 \\neq 8$, $x = 6$일 때 $y = -18 \\neq -12$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수 분수 계수 그래프 위의 점을 대입으로 확인한다.",
    "primaryMethod": "각 점의 $x$좌표를 식에 대입해 $y$좌표와 일치하는지 확인한다.",
    "decisiveStep": "$(-4, -8)$을 대입해 부호와 제곱 계산을 확인하는 단계",
    "crossConceptKeys": [
      "CC_QF_GRAPH_BASIC"
    ],
    "conditionKeys": [
      "COND_NONE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-047",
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
    "conceptClusterKey": "이차함수 y=ax^2 그래프의 성질 판별",
    "category": "이차함수의 그래프",
    "tags": [
      "이차함수의 그래프",
      "보기 판별"
    ],
    "content": "다음 〈보기〉에서 이차함수 $y = -\\dfrac{2}{3}x^2$의 그래프에 대한 설명으로 옳은 것만을 있는 대로 고른 것은? (4점)<br>〈보기〉<br>ㄱ. 원점을 꼭짓점으로 한다.<br>ㄴ. $x > 0$일 때, $x$의 값이 증가하면 $y$의 값도 증가한다.<br>ㄷ. 이차함수 $y = \\dfrac{2}{3}x^2$의 그래프와 $x$축에 대하여 서로 대칭이다.<br>ㄹ. 점 $(-3, -6)$을 지난다.",
    "choices": [
      "ㄱ, ㄷ, ㄹ",
      "ㄱ, ㄴ, ㄷ, ㄹ",
      "ㄱ, ㄴ",
      "ㄴ, ㄹ",
      "ㄱ, ㄷ"
    ],
    "answer": "①",
    "solution": "이차함수 $y = -\\dfrac{2}{3}x^2$의 그래프는 원점을 꼭짓점으로 하고 위로 볼록하다. (ㄱ 참)\n위로 볼록하므로 $x > 0$일 때 $x$의 값이 증가하면 $y$의 값은 감소한다. (ㄴ 거짓)\n$y = -\\dfrac{2}{3}x^2$과 $y = \\dfrac{2}{3}x^2$은 $x^2$의 계수의 절댓값이 같고 부호가 반대이므로 $x$축에 대하여 대칭이다. (ㄷ 참)\n$x = -3$을 대입하면 $y = -\\dfrac{2}{3} \\times 9 = -6$이므로 점 $(-3, -6)$을 지난다. (ㄹ 참)\n따라서 옳은 것은 ㄱ, ㄷ, ㄹ이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "증감 구간과 x축 대칭, 지나는 점까지 4개 보기로 성질을 점검한다.",
    "primaryMethod": "$y = ax^2$ ($a<0$)의 꼭짓점, 증감, 대칭성, 대입 결과를 차례로 확인한다.",
    "decisiveStep": "$a < 0$일 때 $x > 0$ 구간에서 감소함을 판별하는 단계",
    "crossConceptKeys": [
      "CC_QF_GRAPH_BASIC"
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
    "conceptClusterKey": "x축 대칭 그래프의 식과 함숫값",
    "category": "이차함수의 그래프",
    "tags": [
      "이차함수의 그래프",
      "x축 대칭"
    ],
    "content": "이차함수 $y = \\dfrac{5}{6}x^2$의 그래프와 $x$축에 서로 대칭인 그래프가 점 $(-6, k)$를 지날 때, $k$의 값은? (4점)",
    "choices": [
      "$30$",
      "$5$",
      "$-5$",
      "$-25$",
      "$-30$"
    ],
    "answer": "⑤",
    "solution": "이차함수 $y = \\dfrac{5}{6}x^2$의 그래프와 $x$축에 서로 대칭인 그래프의 식은\n$$y = -\\dfrac{5}{6}x^2$$\n이 그래프가 점 $(-6, k)$를 지나므로 $x = -6$, $y = k$를 대입하면\n$$k = -\\dfrac{5}{6} \\times (-6)^2 = -\\dfrac{5}{6} \\times 36 = -30$$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "x축 대칭식을 구한 뒤 좌표를 대입해 미지수를 찾도록 한 단계 확장했다.",
    "primaryMethod": "$x$축 대칭 식 $y = -\\frac{5}{6}x^2$을 세우고 $(-6, k)$를 대입한다.",
    "decisiveStep": "대칭 이동 후 부호가 반대가 됨을 적용하는 단계",
    "crossConceptKeys": [
      "CC_QF_SYMMETRY"
    ],
    "conditionKeys": [
      "COND_NONE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-047",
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
    "conceptClusterKey": "이차함수 그래프의 폭과 계수의 절댓값 비교",
    "category": "이차함수의 그래프",
    "tags": [
      "이차함수의 그래프",
      "포물선의 폭"
    ],
    "content": "두 이차함수 $f(x)=-\\dfrac{3}{2}x^2$, $g(x)=ax^2$의 그래프는 모두 원점을 꼭짓점으로 하고 위로 볼록하다. 그림과 같이 $g(x)$의 그래프가 $f(x)$의 그래프보다 폭이 넓을 때, 상수 $a$의 값으로 알맞은 것은? (4점)",
    "choices": [
      "$-3$",
      "$-\\dfrac{5}{3}$",
      "$-\\dfrac{4}{5}$",
      "$\\dfrac{2}{3}$",
      "$\\dfrac{3}{2}$"
    ],
    "answer": "③",
    "solution": "두 그래프 모두 위로 볼록하므로 $a < 0$이다.\n또한 이차함수 $y = ax^2$의 그래프는 $|a|$의 값이 작을수록 폭이 넓어지므로, $g(x)$의 그래프가 $f(x)$의 그래프보다 폭이 넓으려면\n$$|a| < \\left|-\\dfrac{3}{2}\\right| = \\dfrac{3}{2}$$\n즉, $-\\dfrac{3}{2} < a < 0$이어야 한다. 보기 중 이 범위에 속하는 값은 $-\\dfrac{4}{5}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "piecewise-polynomial-spike-v1",
      "planPath": "22_매산중_2학기_중간_중3_유사2_plans/q06-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "위로 볼록하고 폭이 넓은 조건으로 부등식 -3/2 < a < 0을 세우게 했다.",
    "primaryMethod": "위로 볼록($a<0$)과 폭이 넓음($|a|<\\frac{3}{2}$)을 결합한다.",
    "decisiveStep": "$-\\frac{3}{2} < a < 0$ 조건에 맞는 음의 분수를 고르는 단계",
    "crossConceptKeys": [
      "CC_QF_WIDTH"
    ],
    "conditionKeys": [
      "COND_NEGATIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_매산중_2학기_중간_중3_유사2/q06-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-045",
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
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "직각삼각형에서 삼각비의 합 계산",
    "category": "삼각비의 뜻",
    "tags": [
      "삼각비의 뜻",
      "삼각비 계산"
    ],
    "content": "그림과 같이 $\\angle\\mathrm{C} = 90^\\circ$인 직각삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{AB}} = 25$, $\\overline{\\mathrm{AC}} = 24$, $\\overline{\\mathrm{BC}} = 7$일 때, $\\sin A + \\cos A$의 값은? (4점)",
    "choices": [
      "$\\dfrac{7}{24}$",
      "$\\dfrac{8}{25}$",
      "$\\dfrac{17}{25}$",
      "$\\dfrac{24}{25}$",
      "$\\dfrac{31}{25}$"
    ],
    "answer": "⑤",
    "solution": "$\\angle\\mathrm{C} = 90^\\circ$인 직각삼각형 $\\mathrm{ABC}$에서\n$$\\sin A = \\dfrac{\\overline{\\mathrm{BC}}}{\\overline{\\mathrm{AB}}} = \\dfrac{7}{25}, \\quad \\cos A = \\dfrac{\\overline{\\mathrm{AC}}}{\\overline{\\mathrm{AB}}} = \\dfrac{24}{25}$$\n따라서 $\\sin A + \\cos A = \\dfrac{7}{25} + \\dfrac{24}{25} = \\dfrac{31}{25}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_매산중_2학기_중간_중3_유사2_plans/q07-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "7-24-25 피타고라스 수로 sin A + cos A 값을 구하도록 했다.",
    "primaryMethod": "직각삼각형의 대변, 밑변, 빗변을 구분해 $\\sin A$와 $\\cos A$를 구한다.",
    "decisiveStep": "$\\sin A = \\frac{7}{25}, \\cos A = \\frac{24}{25}$를 더하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_DEFINITION"
    ],
    "conditionKeys": [
      "COND_RIGHT_TRIANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_매산중_2학기_중간_중3_유사2/q07-problem.svg",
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
    "conceptClusterKey": "특수각의 삼각비 사칙연산",
    "category": "특수각의 삼각비",
    "tags": [
      "특수각의 삼각비",
      "식의 계산"
    ],
    "content": "다음을 옳게 계산한 값은? (4점)<br>$$\\tan 60^\\circ \\cdot \\cos 30^\\circ - \\sin 45^\\circ \\cdot \\cos 45^\\circ$$",
    "choices": [
      "$1$",
      "$\\sqrt{3}$",
      "$2$",
      "$\\sqrt{6}$",
      "$3$"
    ],
    "answer": "①",
    "solution": "특수각의 삼각비의 값을 대입하면\n$$\\tan 60^\\circ = \\sqrt{3}, \\quad \\cos 30^\\circ = \\dfrac{\\sqrt{3}}{2}, \\quad \\sin 45^\\circ = \\dfrac{\\sqrt{2}}{2}, \\quad \\cos 45^\\circ = \\dfrac{\\sqrt{2}}{2}$$\n따라서 주어진 식의 값은\n$$\\sqrt{3} \\times \\dfrac{\\sqrt{3}}{2} - \\dfrac{\\sqrt{2}}{2} \\times \\dfrac{\\sqrt{2}}{2} = \\dfrac{3}{2} - \\dfrac{1}{2} = 1$$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "네 가지 특수각 삼각비의 곱과 차를 계산하도록 했다.",
    "primaryMethod": "$30^\\circ, 45^\\circ, 60^\\circ$의 삼각비를 대입해 곱셈과 뺄셈을 계산한다.",
    "decisiveStep": "$\\frac{3}{2} - \\frac{1}{2} = 1$로 정리하는 단계",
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
    "conceptClusterKey": "반지름이 1인 사분원에서 탄젠트 값 읽기",
    "category": "삼각비의 활용",
    "tags": [
      "사분원",
      "삼각비의 값"
    ],
    "content": "반지름의 길이가 $1$인 사분원에서 $\\angle AOB=38^\\circ$이다. 반직선 $OA$와 점 $B$에서 그은 접선의 교점은 $D$이고, $C$는 점 $A$에서 $OB$에 내린 수선의 발이다. $AC\\approx0.62$, $OC\\approx0.79$, $DB\\approx0.78$일 때, $\\tan38^\\circ$의 근삿값은? (4점)",
    "choices": [
      "$0.38$",
      "$0.50$",
      "$0.62$",
      "$0.78$",
      "$0.79$"
    ],
    "answer": "④",
    "solution": "반지름의 길이가 $1$인 사분원에서 $\\angle\\mathrm{AOB} = 38^\\circ$이고 $\\overline{\\mathrm{OB}} = 1$, $\\overline{\\mathrm{DB}} \\perp \\overline{\\mathrm{OB}}$일 때,\n$$\\tan 38^\\circ = \\dfrac{\\overline{\\mathrm{DB}}}{\\overline{\\mathrm{OB}}} = \\dfrac{\\overline{\\mathrm{DB}}}{1} = \\overline{\\mathrm{DB}}$$\n그림에서 $\\overline{\\mathrm{AC}}\\approx 0.62$, $\\overline{\\mathrm{OC}}\\approx 0.79$, $\\overline{\\mathrm{DB}}\\approx 0.78$이므로 $\\tan 38^\\circ\\approx 0.78$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_매산중_2학기_중간_중3_유사2_plans/q09-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사분원에서 탄젠트 선분의 길이를 읽어내도록 했다.",
    "primaryMethod": "밑변이 $1$인 직각삼각형 $\\mathrm{DOB}$의 높이 $\\overline{\\mathrm{DB}}$가 $\\tan 38^\\circ$임을 이용한다.",
    "decisiveStep": "$\\sin 38^\\circ=0.62, \\cos 38^\\circ=0.79$와 $\\tan 38^\\circ=0.78$을 구별하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_QUADRANT"
    ],
    "conditionKeys": [
      "COND_RADIUS_1"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_매산중_2학기_중간_중3_유사2/q09-problem.svg",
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
    "conceptClusterKey": "삼각비의 표를 이용한 값의 합",
    "category": "삼각비의 활용",
    "tags": [
      "삼각비의 표",
      "계산"
    ],
    "content": "$x = \\sin 36^\\circ$, $y = \\tan 38^\\circ$일 때, 다음 삼각비의 표를 이용하여 $x + y$의 근삿값을 구하면? (4점)<br>$$\\begin{array}{|c|c|c|c|} \\hline \\text{각도} & \\text{사인}(\\sin) & \\text{코사인}(\\cos) & \\text{탄젠트}(\\tan) \\\\ \\hline 35^\\circ & 0.5736 & 0.8192 & 0.7002 \\\\ \\hline 36^\\circ & 0.5878 & 0.8090 & 0.7265 \\\\ \\hline 37^\\circ & 0.6018 & 0.7986 & 0.7536 \\\\ \\hline 38^\\circ & 0.6157 & 0.7880 & 0.7813 \\\\ \\hline \\end{array}$$",
    "choices": [
      "$1.3968$",
      "$1.3831$",
      "$1.3758$",
      "$1.3714$",
      "$1.3691$"
    ],
    "answer": "⑤",
    "solution": "주어진 삼각비의 표에서\n$x = \\sin 36^\\circ\\approx 0.5878$, $y = \\tan 38^\\circ\\approx 0.7813$이다.\n따라서 $x + y\\approx 0.5878 + 0.7813 = 1.3691$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "35°~38° 구간의 삼각비 표에서 sin 36°와 tan 38°를 찾아 더하게 했다.",
    "primaryMethod": "삼각비 표에서 해당 각도와 삼각비 행·열 교차값을 정확히 읽는다.",
    "decisiveStep": "$0.5878 + 0.7813 = 1.3691$을 정확히 계산하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_TABLE"
    ],
    "conditionKeys": [
      "COND_NONE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-055",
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "사인 값과 한 변으로 다른 변의 길이 구하기",
    "category": "삼각비와 변의 길이",
    "tags": [
      "삼각비",
      "피타고라스 정리"
    ],
    "content": "그림과 같이 $\\angle\\mathrm{B} = 90^\\circ$인 직각삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{BC}} = 6\\text{ cm}$이다. $\\sin A = \\dfrac{3}{4}$일 때, $\\overline{\\mathrm{AB}}$의 길이는? (4점)",
    "choices": [
      "$4\\text{ cm}$",
      "$5\\text{ cm}$",
      "$2\\sqrt{7}\\text{ cm}$",
      "$4\\sqrt{2}\\text{ cm}$",
      "$8\\text{ cm}$"
    ],
    "answer": "③",
    "solution": "$\\angle\\mathrm{B} = 90^\\circ$인 직각삼각형 $\\mathrm{ABC}$에서 $\\sin A = \\dfrac{\\overline{\\mathrm{BC}}}{\\overline{\\mathrm{AC}}}$이므로\n$$\\dfrac{6}{\\overline{\\mathrm{AC}}} = \\dfrac{3}{4} \\implies \\overline{\\mathrm{AC}} = 8\\text{ (cm)}$$\n피타고라스 정리에 의하여\n$$\\overline{\\mathrm{AB}} = \\sqrt{8^2 - 6^2} = \\sqrt{64 - 36} = \\sqrt{28} = 2\\sqrt{7}\\text{ (cm)}$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_매산중_2학기_중간_중3_유사2_plans/q11-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "tan 대신 sin 비로 빗변을 먼저 구하고 피타고라스 정리로 밑변을 구하게 했다.",
    "primaryMethod": "$\\sin A = \\frac{\\overline{\\mathrm{BC}}}{\\overline{\\mathrm{AC}}}$로 빗변 $\\overline{\\mathrm{AC}}$를 구한 뒤 피타고라스 정리를 적용한다.",
    "decisiveStep": "$\\sqrt{8^2 - 6^2} = 2\\sqrt{7}$을 간단히 하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_DEFINITION",
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_매산중_2학기_중간_중3_유사2/q11-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-059",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": "TPL_TRIG_APPLICATION_DIRECT_MEASURE"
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
    "conceptClusterKey": "빗변과 특수각으로 직각삼각형 넓이 구하기",
    "category": "삼각비와 넓이",
    "tags": [
      "직각삼각형 넓이",
      "특수각의 삼각비"
    ],
    "content": "직각삼각형 $\\mathrm{ABC}$에서 $\\angle\\mathrm{C} = 90^\\circ$, $\\angle\\mathrm{A} = 60^\\circ$, $\\overline{\\mathrm{AB}} = 10\\text{ cm}$일 때, 삼각형 $\\mathrm{ABC}$의 넓이는? (4점)",
    "choices": [
      "$\\dfrac{25\\sqrt{3}}{2}\\text{ cm}^2$",
      "$25\\text{ cm}^2$",
      "$\\dfrac{75}{2}\\text{ cm}^2$",
      "$25\\sqrt{3}\\text{ cm}^2$",
      "$50\\text{ cm}^2$"
    ],
    "answer": "①",
    "solution": "직각삼각형 $\\mathrm{ABC}$에서\n$$\\overline{\\mathrm{AC}} = 10 \\cos 60^\\circ = 10 \\times \\dfrac{1}{2} = 5\\text{ (cm)}$$\n$$\\overline{\\mathrm{BC}} = 10 \\sin 60^\\circ = 10 \\times \\dfrac{\\sqrt{3}}{2} = 5\\sqrt{3}\\text{ (cm)}$$\n따라서 삼각형 $\\mathrm{ABC}$의 넓이는\n$$\\dfrac{1}{2} \\times 5 \\times 5\\sqrt{3} = \\dfrac{25\\sqrt{3}}{2}\\text{ (cm}^2\\text{)}$$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "빗변과 60°각으로 두 직각변을 구해 넓이를 계산하도록 변경했다.",
    "primaryMethod": "빗변 길이 $10$과 $\\cos 60^\\circ, \\sin 60^\\circ$로 밑변·높이를 구한다.",
    "decisiveStep": "$\\frac{1}{2} \\times 5 \\times 5\\sqrt{3} = \\frac{25\\sqrt{3}}{2}$를 계산하는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES",
      "CC_TRIG_TRIANGLE_AREA"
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
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "연결된 두 직각삼각형에서 선분의 길이 곱",
    "category": "삼각비와 길이",
    "tags": [
      "특수각",
      "연속 직각삼각형"
    ],
    "content": "직각삼각형 $\\mathrm{ABC}$에서 $\\angle\\mathrm{A} = 90^\\circ$, $\\angle\\mathrm{ACB} = 45^\\circ$, $\\overline{\\mathrm{BC}} = 8\\text{ cm}$이다. 직각삼각형 $\\mathrm{BCD}$에서 $\\angle\\mathrm{C} = 90^\\circ$, $\\angle\\mathrm{DBC} = 60^\\circ$이다. $x = \\overline{\\mathrm{AB}}$, $y = \\overline{\\mathrm{CD}}$일 때, $xy$의 값은? (4점)",
    "choices": [
      "$64\\sqrt{6}$",
      "$32\\sqrt{6}$",
      "$32\\sqrt{3}$",
      "$16\\sqrt{6}$",
      "$24\\sqrt{2}$"
    ],
    "answer": "②",
    "solution": "직각삼각형 $\\mathrm{ABC}$에서 $\\angle\\mathrm{A} = 90^\\circ$, $\\angle\\mathrm{ACB} = 45^\\circ$이므로\n$$x = \\overline{\\mathrm{AB}} = \\overline{\\mathrm{BC}} \\sin 45^\\circ = 8 \\times \\dfrac{\\sqrt{2}}{2} = 4\\sqrt{2}$$\n직각삼각형 $\\mathrm{BCD}$에서 $\\angle\\mathrm{C} = 90^\\circ$, $\\angle\\mathrm{DBC} = 60^\\circ$이므로\n$$y = \\overline{\\mathrm{CD}} = \\overline{\\mathrm{BC}} \\tan 60^\\circ = 8 \\times \\sqrt{3} = 8\\sqrt{3}$$\n따라서 $xy = 4\\sqrt{2} \\times 8\\sqrt{3} = 32\\sqrt{6}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공통변 BC=8과 ∠DBC=60°로 바꾸어 AB·CD 곱을 계산하게 했다.",
    "primaryMethod": "공통변 $\\overline{\\mathrm{BC}}=8$을 기준으로 두 직각삼각형에 각각 특수각 삼각비를 적용한다.",
    "decisiveStep": "$4\\sqrt{2} \\times 8\\sqrt{3} = 32\\sqrt{6}$을 계산하는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES"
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
    "conceptClusterKey": "지붕의 물매와 삼각비의 표",
    "category": "삼각비의 활용",
    "tags": [
      "물매",
      "삼각비의 표"
    ],
    "content": "건축에서 지붕의 경사의 정도를 나타내는 것을 물매라고 한다. 그림과 같은 건축물의 지붕의 물매는 직각삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{AB}} = 50$, $\\overline{\\mathrm{BC}} = 17$임을 이용하여 $\\dfrac{17}{50}$과 같이 나타낸다. $\\angle ABC=90^\\circ$, $\\angle BAC=x^\\circ$일 때, 표를 이용하여 $x$를 일의 자리까지 반올림한 값은? (4점)<br>$$\\begin{array}{|c|c|c|c|} \\hline \\text{각도} & \\text{사인}(\\sin) & \\text{코사인}(\\cos) & \\text{탄젠트}(\\tan) \\\\ \\hline 16^\\circ & 0.28 & 0.96 & 0.29 \\\\ \\hline 17^\\circ & 0.29 & 0.96 & 0.31 \\\\ \\hline 18^\\circ & 0.31 & 0.95 & 0.32 \\\\ \\hline 19^\\circ & 0.33 & 0.95 & 0.34 \\\\ \\hline 20^\\circ & 0.34 & 0.94 & 0.36 \\\\ \\hline \\end{array}$$",
    "choices": [
      "$20$",
      "$19$",
      "$18$",
      "$17$",
      "$16$"
    ],
    "answer": "②",
    "solution": "직각삼각형 $\\mathrm{ABC}$에서 지붕의 경사각 $x^\\circ$에 대하여\n$$\\tan x^\\circ = \\dfrac{\\overline{\\mathrm{BC}}}{\\overline{\\mathrm{AB}}} = \\dfrac{17}{50} = 0.34$$\n주어진 삼각비의 표에서 $\\tan 19^\\circ\\approx 0.34$이므로 $x\\approx19$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_매산중_2학기_중간_중3_유사2_plans/q14-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "물매 비 17/50=0.34에 해당하는 각도 19°를 찾도록 변경했다.",
    "primaryMethod": "물매 $\\frac{17}{50}$을 소수 $0.34$로 바꾸어 $\\tan$ 열에서 일치하는 각도를 찾는다.",
    "decisiveStep": "$\\tan x^\\circ = 0.34$를 $\\sin$ 값이 아닌 $\\tan$ 열에서 찾는 단계",
    "crossConceptKeys": [
      "CC_TRIG_TABLE"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_매산중_2학기_중간_중3_유사2/q14-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-055",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_BASIC_RELATION"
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
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "사분원 내접·외접 수선 사다리꼴의 넓이",
    "category": "삼각비와 도형의 넓이",
    "tags": [
      "사분원",
      "사다리꼴 넓이",
      "45° 삼각비"
    ],
    "content": "그림과 같이 점 $\\mathrm{O}$를 중심으로 하고 반지름의 길이가 $6$인 사분원에서 $\\angle\\mathrm{AOB} = 45^\\circ$이다. $\\overline{\\mathrm{AC}} \\perp \\overline{\\mathrm{OB}}$, $\\overline{\\mathrm{DB}} \\perp \\overline{\\mathrm{OB}}$일 때, 사각형 $\\mathrm{ACBD}$의 넓이는? (단, 세 점 $\\mathrm{O, A, D}$는 한 직선 위에 있다.) (4점)",
    "choices": [
      "$18$",
      "$9\\sqrt{2}$",
      "$12$",
      "$9$",
      "$6$"
    ],
    "answer": "④",
    "solution": "반지름의 길이가 $6$이므로 $\\overline{\\mathrm{OA}} = \\overline{\\mathrm{OB}} = 6$이다.\n$\\triangle\\mathrm{AOC}$에서 $\\angle\\mathrm{AOB} = 45^\\circ$이므로\n$$\\overline{\\mathrm{OC}} = 6 \\cos 45^\\circ = 3\\sqrt{2}, \\quad \\overline{\\mathrm{AC}} = 6 \\sin 45^\\circ = 3\\sqrt{2}$$\n$\\triangle\\mathrm{DOB}$에서 $\\overline{\\mathrm{DB}} = 6 \\tan 45^\\circ = 6$이고, 사다리꼴 $\\mathrm{ACBD}$의 높이는 $\\overline{\\mathrm{CB}} = 6 - 3\\sqrt{2}$이다.\n따라서 사각형 $\\mathrm{ACBD}$의 넓이는\n$$\\dfrac{1}{2}(\\overline{\\mathrm{AC}} + \\overline{\\mathrm{DB}}) \\times \\overline{\\mathrm{CB}} = \\dfrac{1}{2}(3\\sqrt{2} + 6)(6 - 3\\sqrt{2}) = \\dfrac{1}{2}(36 - 18) = 9$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_매산중_2학기_중간_중3_유사2_plans/q15-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중심각을 45°로 바꾸어 무리수 변의 합차 공식으로 사다리꼴 넓이를 구하게 했다.",
    "primaryMethod": "45° 직각삼각형 두 개로 사다리꼴의 두 밑변과 높이를 구한 뒤 합차 공식으로 넓이를 계산한다.",
    "decisiveStep": "$(6+3\\sqrt{2})(6-3\\sqrt{2}) = 36 - 18 = 18$로 정리하는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES",
      "CC_TRIG_QUADRANT"
    ],
    "conditionKeys": [
      "COND_RADIUS_6"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_매산중_2학기_중간_중3_유사2/q15-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-055",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_BASIC_RELATION"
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
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "y축 평행이동과 지나는 점 대입",
    "category": "이차함수의 그래프",
    "tags": [
      "평행이동",
      "y축 방향"
    ],
    "content": "이차함수 $y = 9x^2 - 5$의 그래프를 $y$축의 방향으로 $k$만큼 평행이동한 그래프가 점 $\\left(-\\dfrac{1}{3}, 2\\right)$를 지날 때, $k$의 값은? (4점)",
    "choices": [
      "$2$",
      "$4$",
      "$6$",
      "$8$",
      "$10$"
    ],
    "answer": "③",
    "solution": "이차함수 $y = 9x^2 - 5$의 그래프를 $y$축의 방향으로 $k$만큼 평행이동한 그래프의 식은\n$$y = 9x^2 - 5 + k$$\n이 그래프가 점 $\\left(-\\dfrac{1}{3}, 2\\right)$를 지나므로 대입하면\n$$2 = 9 \\times \\left(-\\dfrac{1}{3}\\right)^2 - 5 + k = 1 - 5 + k = k - 4$$\n따라서 $k = 6$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수 분수 x좌표 (-1/3, 2)를 대입해 y축 평행이동량 k를 구하게 했다.",
    "primaryMethod": "평행이동한 식 $y = 9x^2 - 5 + k$에 점 $\\left(-\\frac{1}{3}, 2\\right)$를 대입한다.",
    "decisiveStep": "$9 \\times \\frac{1}{9} - 5 + k = 2$에서 $k=6$을 푸는 단계",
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
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "x축 평행이동한 이차함수의 성질 판별",
    "category": "이차함수의 그래프",
    "tags": [
      "평행이동",
      "x축 방향",
      "성질 판별"
    ],
    "content": "다음 중 이차함수 $y = -2x^2$의 그래프를 $x$축의 방향으로 $3$만큼 평행이동한 그래프에 대한 설명으로 옳지 않은 것은? (4점)",
    "choices": [
      "위로 볼록한 포물선이다.",
      "점 $(1, -8)$을 지난다.",
      "축의 방정식은 $x = 3$이다.",
      "$x > 3$일 때, $x$의 값이 증가하면 $y$의 값도 증가한다.",
      "꼭짓점의 좌표는 $(3, 0)$이다."
    ],
    "answer": "④",
    "solution": "이차함수 $y = -2x^2$의 그래프를 $x$축의 방향으로 $3$만큼 평행이동한 그래프의 식은\n$$y = -2(x-3)^2$$\n꼭짓점의 좌표는 $(3, 0)$, 축의 방정식은 $x = 3$이고, $a = -2 < 0$이므로 위로 볼록한 포물선이다.\n$x = 1$을 대입하면 $y = -2(1-3)^2 = -8$이므로 점 $(1, -8)$을 지난다.\n위로 볼록하므로 대칭축의 오른쪽인 $x > 3$일 때 $x$의 값이 증가하면 $y$의 값은 감소한다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수 계수 그래프를 양의 x축 방향으로 평행이동해 증감 판별 오답을 고르게 했다.",
    "primaryMethod": "평행이동 식 $y = -2(x-3)^2$을 세우고 꼭짓점·축·볼록성·증감을 점검한다.",
    "decisiveStep": "$a < 0$일 때 $x > 3$ 구간에서 $y$가 감소함을 판별하는 단계",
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
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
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
    "conceptClusterKey": "꼭짓점과 한 점을 이용해 이차함수 식 구하기",
    "category": "이차함수의 식",
    "tags": [
      "꼭짓점",
      "이차함수 식 구하기"
    ],
    "content": "이차함수 $y = a(x-p)^2 + q$의 그래프의 꼭짓점이 $(-2, 5)$이고, 그래프가 점 $(0, -7)$을 지날 때, $a + p + q$의 값은? (단, $a, p, q$는 상수이다.) (4점)",
    "choices": [
      "$-10$",
      "$-8$",
      "$-5$",
      "$-2$",
      "$0$"
    ],
    "answer": "⑤",
    "solution": "꼭짓점의 좌표가 $(-2, 5)$이므로 $p = -2$, $q = 5$이고 식은\n$$y = a(x+2)^2 + 5$$\n이 그래프가 점 $(0, -7)$을 지나므로 대입하면\n$$-7 = a(0+2)^2 + 5 = 4a + 5 \\implies 4a = -12 \\implies a = -3$$\n따라서 $a + p + q = -3 + (-2) + 5 = 0$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수 x좌표 꼭짓점과 a+p+q 합으로 부호 실수를 점검하게 했다.",
    "primaryMethod": "꼭짓점 $(-2, 5)$에서 $p=-2, q=5$를 정하고 $(0, -7)$을 대입해 $a$를 구한다.",
    "decisiveStep": "$p = -2$의 부호를 정확히 처리하여 $a + p + q = 0$을 구하는 단계",
    "crossConceptKeys": [
      "CC_QF_STANDARD_FORM"
    ],
    "conditionKeys": [
      "COND_NONE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-054",
    "problemTypeKey": "PT_H1_QUADRATIC_RECONSTRUCTION",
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
    "conceptClusterKey": "평행이동 역산으로 일반형 계수 구하기",
    "category": "이차함수의 식",
    "tags": [
      "평행이동 역산",
      "일반형 계수"
    ],
    "content": "이차함수 $y = ax^2 + bx + c$의 그래프를 $x$축의 방향으로 $-2$만큼, $y$축의 방향으로 $4$만큼 평행이동한 그래프는 꼭짓점의 좌표가 $(3, 1)$이고 점 $(5, 9)$를 지난다. $a - b + c$의 값은? (단, $a, b, c$는 상수이다.) (5점)",
    "choices": [
      "$25$",
      "$65$",
      "$69$",
      "$73$",
      "$81$"
    ],
    "answer": "③",
    "solution": "평행이동한 그래프의 꼭짓점이 $(3, 1)$이므로 그 식을 $y = a(x-3)^2 + 1$이라 놓을 수 있다.\n이 그래프가 점 $(5, 9)$를 지나므로 대입하면\n$$9 = a(5-3)^2 + 1 = 4a + 1 \\implies a = 2$$\n따라서 평행이동한 그래프의 식은 $y = 2(x-3)^2 + 1$이다.\n원래 그래프는 이를 $x$축의 방향으로 $+2$만큼, $y$축의 방향으로 $-4$만큼 평행이동한 것이므로\n$$y = 2(x-5)^2 + 1 - 4 = 2(x^2 - 10x + 25) - 3 = 2x^2 - 20x + 47$$\n즉 $a = 2$, $b = -20$, $c = 47$이므로 $a - b + c = 2 - (-20) + 47 = 69$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동 방향을 반대로 적용해 원래 일반형의 a-b+c를 구하게 했다.",
    "primaryMethod": "이동 후 식 $y = a(x-3)^2+1$을 결정한 뒤 역방향 평행이동을 적용해 전개한다.",
    "decisiveStep": "역방향 평행이동으로 꼭짓점 $(3,1) \\to (5,-3)$을 구하는 단계",
    "crossConceptKeys": [
      "CC_QF_TRANSLATION",
      "CC_QF_GENERAL_FORM"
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "서로의 꼭짓점을 지나는 두 포물선과 대칭성",
    "category": "이차함수의 그래프",
    "tags": [
      "서로의 꼭짓점",
      "대칭성",
      "선분의 길이"
    ],
    "content": "그림과 같이 두 이차함수 $f(x) = \\dfrac{1}{2}(x-3)^2$, $g(x) = a(x-p)^2 + q$의 그래프가 서로의 꼭짓점을 지난다. $y = a(x-p)^2 + q$의 그래프의 꼭짓점을 $\\mathrm{A}$, 점 $\\mathrm{A}$에서 $x$축과 평행한 직선을 그어 $y = \\dfrac{1}{2}(x-3)^2$의 그래프와 만나는 점 중 $A$가 아닌 점을 $\\mathrm{B}$라 할 때, $\\overline{\\mathrm{AB}} = 8$이다. 상수 $a, p, q$에 대하여 $2a + p + q$의 값은? (단, $p > 3$) (5점)",
    "choices": [
      "$16$",
      "$14$",
      "$12$",
      "$10$",
      "$8$"
    ],
    "answer": "②",
    "solution": "이차함수 $y = \\dfrac{1}{2}(x-3)^2$의 그래프는 직선 $x = 3$에 대하여 대칭이고 꼭짓점은 $(3, 0)$이다.\n두 점 $\\mathrm{A}(p, q)$와 $\\mathrm{B}$는 모두 $y = \\dfrac{1}{2}(x-3)^2$ 위의 점이며 $y$좌표가 같으므로, 두 점의 $x$좌표의 중점은 $3$이다.\n$\\overline{\\mathrm{AB}} = 8$이고 $p > 3$이므로 $p = 3 + 4 = 7$이다.\n점 $\\mathrm{A}(7, q)$가 $y = \\dfrac{1}{2}(x-3)^2$ 위에 있으므로 $q = \\dfrac{1}{2}(7-3)^2 = 8$이다.\n한편 $y = a(x-7)^2 + 8$의 그래프가 $(3, 0)$을 지나므로\n$$0 = a(3-7)^2 + 8 = 16a + 8 \\implies a = -\\dfrac{1}{2}$$\n따라서 $2a + p + q = 2\\left(-\\dfrac{1}{2}\\right) + 7 + 8 = 14$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "piecewise-polynomial-spike-v1",
      "planPath": "22_매산중_2학기_중간_중3_유사2_plans/q20-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대칭축 x=3과 분수 계수 1/2, AB=8 조건으로 p, q, a를 연쇄 결정하게 했다.",
    "primaryMethod": "$y=\\frac{1}{2}(x-3)^2$의 대칭축 $x=3$과 $\\overline{\\mathrm{AB}}=8$을 이용해 $p=7$을 먼저 구한다.",
    "decisiveStep": "축 대칭성으로 $p = 3 + \\frac{8}{2} = 7$을 구한 뒤 $(3, 0)$을 대입하는 단계",
    "crossConceptKeys": [
      "CC_QF_SYMMETRY",
      "CC_QF_STANDARD_FORM"
    ],
    "conditionKeys": [
      "COND_P_GT_3"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_매산중_2학기_중간_중3_유사2/q20-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-054",
    "problemTypeKey": "PT_H1_QUADRATIC_RECONSTRUCTION",
    "templateKey": null
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "서답형 1",
    "sourceOrdinal": 21,
    "points": 5.0,
    "score": 5.0,
    "questionType": "서답형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "수준별 이차함수 표준형 식 구하기",
    "category": "이차함수의 식",
    "tags": [
      "서술형",
      "수준별",
      "이차함수의 식"
    ],
    "content": "【서답형 1】 [서술형]<br>다음 두 수준별 문항 중 하나를 선택하여 풀이 과정과 답을 쓰시오.<br>【수준별 1-①】 (4점)<br>꼭짓점의 좌표가 $(-2, 4)$이고 점 $(-1, 1)$을 지나는 그래프를 나타내는 이차함수의 식을 $y = a(x-p)^2 + q$의 꼴로 나타내는 풀이 과정과 답을 쓰시오.<br>【수준별 1-②】 (5점)<br>이차함수 $y = -2(x-p)^2 + q$의 그래프가 직선 $x = -4$를 축으로 하고, 이차함수 $y = (x-3)^2 - 5$의 그래프와 $y$축에서 만날 때, 상수 $p, q$에 대하여 $p + q$의 값을 구하는 풀이 과정과 답을 쓰시오.",
    "choices": [],
    "answer": "①: $y = -3(x+2)^2 + 4$; ②: $p + q = 32$",
    "solution": "【수준별 1-①】\n꼭짓점의 좌표가 $(-2, 4)$이므로 이차함수의 식을 $y = a(x+2)^2 + 4$라 놓는다.\n이 그래프가 점 $(-1, 1)$을 지나므로 대입하면\n$$1 = a(-1+2)^2 + 4 \\implies a + 4 = 1 \\implies a = -3$$\n따라서 구하는 이차함수의 식은 $y = -3(x+2)^2 + 4$이다.\n\n【수준별 1-②】\n축의 방정식이 $x = -4$이므로 $p = -4$이고, 식은 $y = -2(x+4)^2 + q$이다.\n이차함수 $y = (x-3)^2 - 5$의 $y$절편은 $x = 0$일 때 $y = (0-3)^2 - 5 = 4$이므로 $y$축 위의 교점은 $(0, 4)$이다.\n따라서 $y = -2(x+4)^2 + q$에 $(0, 4)$를 대입하면\n$$4 = -2(0+4)^2 + q = -32 + q \\implies q = 36$$\n그러므로 $p + q = -4 + 36 = 32$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "수준별 1-①, 1-② 모두 음수 축/꼭짓점 좌표로 변경해 부호 처리 능력을 확인한다.",
    "primaryMethod": "①은 표준형 대입으로 $a$를 구하고, ②는 축과 $y$절편 교점을 차례로 대입한다.",
    "decisiveStep": "②에서 $y = (x-3)^2-5$의 $y$절편 $(0, 4)$를 먼저 구하는 단계",
    "crossConceptKeys": [
      "CC_QF_STANDARD_FORM"
    ],
    "conditionKeys": [
      "COND_NONE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-054",
    "problemTypeKey": "PT_H1_QUADRATIC_RECONSTRUCTION",
    "templateKey": null
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "서답형 2",
    "sourceOrdinal": 22,
    "points": 5.0,
    "score": 5.0,
    "questionType": "서답형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "수준별 일반형 결정 및 좌표평면 사각형 넓이",
    "category": "이차함수의 식",
    "tags": [
      "서술형",
      "수준별",
      "사각형의 넓이"
    ],
    "content": "【서답형 2】 [서술형]<br>다음 두 수준별 문항 중 하나를 선택하여 풀이 과정과 답을 쓰시오.<br>【수준별 2-①】 (4점)<br>$y$절편이 $5$이고, 두 점 $(1, 2), (-2, 17)$을 지나는 이차함수의 그래프의 식을 $y = ax^2 + bx + c$의 꼴로 나타내는 풀이 과정과 답을 쓰시오.<br>【수준별 2-②】 (5점)<br>꼭짓점 $\\mathrm{A}$의 $x$좌표가 $4$인 이차함수의 그래프가 $x$축과 점 $\\mathrm{B}(10, 0)$, $y$축과 점 $\\mathrm{C}(0, 10)$에서 만날 때, 사각형 $\\mathrm{ACOB}$의 넓이를 구하는 풀이 과정과 답을 쓰시오. (단, $\\mathrm{O}$는 원점이다.)",
    "choices": [],
    "answer": "①: $y = x^2 - 4x + 5$; ②: $110$",
    "solution": "【수준별 2-①】\n$y$절편이 $5$이므로 $c = 5$이고, $y = ax^2 + bx + 5$라 놓는다.\n두 점 $(1, 2), (-2, 17)$을 각각 대입하면\n$$a + b + 5 = 2 \\implies a + b = -3$$\n$$4a - 2b + 5 = 17 \\implies 2a - b = 6$$\n두 식을 더하면 $3a = 3$이므로 $a = 1$, $b = -4$이다.\n따라서 구하는 식은 $y = x^2 - 4x + 5$이다.\n\n【수준별 2-②】\n이차함수의 그래프의 축이 직선 $x = 4$이고 $x$축과 점 $\\mathrm{B}(10, 0)$에서 만나므로, 대칭성에 의해 $x$축과의 다른 한 교점은 $(4 - 6, 0) = (-2, 0)$이다.\n따라서 이차함수의 식을 $y = a(x+2)(x-10)$이라 놓을 수 있다.\n이 그래프가 점 $\\mathrm{C}(0, 10)$을 지나므로 대입하면\n$$10 = a(0+2)(0-10) = -20a \\implies a = -\\dfrac{1}{2}$$\n꼭짓점 $\\mathrm{A}$의 $x$좌표는 $4$이므로 $y$좌표는 $-\\dfrac{1}{2}(4+2)(4-10) = 18$, 즉 $\\mathrm{A}(4, 18)$이다.\n사각형 $\\mathrm{ACOB}$를 두 삼각형 $\\triangle\\mathrm{OAC}$와 $\\triangle\\mathrm{OAB}$로 나누어 넓이를 구하면\n$$\\triangle\\mathrm{OAC} = \\dfrac{1}{2} \\times \\overline{\\mathrm{OC}} \\times 4 = \\dfrac{1}{2} \\times 10 \\times 4 = 20$$\n$$\\triangle\\mathrm{OAB} = \\dfrac{1}{2} \\times \\overline{\\mathrm{OB}} \\times 18 = \\dfrac{1}{2} \\times 10 \\times 18 = 90$$\n따라서 사각형 $\\mathrm{ACOB}$의 넓이는 $20 + 90 = 110$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "②에서 대칭축 x=4와 두 교점으로 식을 세우고 제1사분면 사각형 넓이를 분할해 구하게 했다.",
    "primaryMethod": "①은 $c=5$ 대입 후 연립방정식을 풀고, ②는 축 대칭으로 나머지 $x$절편 $(-2,0)$을 찾은 뒤 넓이를 분할한다.",
    "decisiveStep": "②에서 꼭짓점 $\\mathrm{A}(4, 18)$을 구해 $\\triangle\\mathrm{OAC} + \\triangle\\mathrm{OAB}$로 분할하는 단계",
    "crossConceptKeys": [
      "CC_QF_GENERAL_FORM",
      "CC_QF_SYMMETRY"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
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
    "displayNo": "서답형 3",
    "sourceOrdinal": 23,
    "points": 5.0,
    "score": 5.0,
    "questionType": "서답형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "수준별 특수각 표 완성 및 정사각뿔 삼각비",
    "category": "삼각비의 활용",
    "tags": [
      "서술형",
      "수준별",
      "정사각뿔"
    ],
    "content": "【서답형 3】 [서술형]<br>다음 두 수준별 문항 중 하나를 선택하여 풀이 과정과 답을 쓰시오.<br>【수준별 3-①】 (4점)<br>$30^\\circ, 45^\\circ, 60^\\circ$의 삼각비의 값을 구하여 다음 표의 빈칸을 채우고, $\\sin 30^\\circ + \\cos 60^\\circ + \\tan 45^\\circ$의 값을 구하시오.<br>$$\\begin{array}{|c|c|c|c|} \\hline \\text{삼각비}\\backslash A & 30^\\circ & 45^\\circ & 60^\\circ \\\\ \\hline \\sin A & & & \\\\ \\hline \\cos A & & & \\\\ \\hline \\tan A & & & \\\\ \\hline \\end{array}$$<br>【수준별 3-②】 (5점)<br>그림과 같이 밑면이 정사각형이고 옆면이 정삼각형인 사각뿔 $\\mathrm{A-BCDE}$의 한 모서리의 길이가 $12\\text{ cm}$이다. $\\overline{\\mathrm{CD}}, \\overline{\\mathrm{BE}}$의 중점을 각각 $\\mathrm{M}, \\mathrm{N}$이라 하고 $\\angle\\mathrm{AMN} = x^\\circ$라 할 때, $\\sin x^\\circ$의 값을 구하는 풀이 과정과 답을 쓰시오.",
    "choices": [],
    "answer": "① $30^\\circ,45^\\circ,60^\\circ$ 순으로<br>$\\sin:\\ \\dfrac12,\\ \\dfrac{\\sqrt2}{2},\\ \\dfrac{\\sqrt3}{2}$<br>$\\cos:\\ \\dfrac{\\sqrt3}{2},\\ \\dfrac{\\sqrt2}{2},\\ \\dfrac12$<br>$\\tan:\\ \\dfrac{\\sqrt3}{3},\\ 1,\\ \\sqrt3$<br>식의 값 $2$ / ② $\\dfrac{\\sqrt6}{3}$",
    "solution": "【수준별 3-①】\n$\\sin 30^\\circ = \\dfrac{1}{2}$, $\\sin 45^\\circ = \\dfrac{\\sqrt{2}}{2}$, $\\sin 60^\\circ = \\dfrac{\\sqrt{3}}{2}$\n$\\cos 30^\\circ = \\dfrac{\\sqrt{3}}{2}$, $\\cos 45^\\circ = \\dfrac{\\sqrt{2}}{2}$, $\\cos 60^\\circ = \\dfrac{1}{2}$\n$\\tan 30^\\circ = \\dfrac{\\sqrt{3}}{3}$, $\\tan 45^\\circ = 1$, $\\tan 60^\\circ = \\sqrt{3}$\n따라서 $\\sin 30^\\circ + \\cos 60^\\circ + \\tan 45^\\circ = \\dfrac{1}{2} + \\dfrac{1}{2} + 1 = 2$이다.\n\n【수준별 3-②】\n정삼각형 $\\mathrm{ACD}$에서 중점 $\\mathrm{M}$에 대하여 $\\overline{\\mathrm{AM}}$은 정삼각형의 높이이므로\n$$\\overline{\\mathrm{AM}} = \\dfrac{\\sqrt{3}}{2} \\times 12 = 6\\sqrt{3}\\text{ (cm)}$$\n마찬가지로 $\\overline{\\mathrm{AN}} = 6\\sqrt{3}\\text{ cm}$이고, $\\overline{\\mathrm{MN}}$은 정사각형 $\\mathrm{BCDE}$의 한 변과 평행하므로 $\\overline{\\mathrm{MN}} = 12\\text{ cm}$이다.\n이등변삼각형 $\\mathrm{AMN}$에서 꼭짓점 $\\mathrm{A}$로부터 $\\overline{\\mathrm{MN}}$에 내린 수선의 발을 $\\mathrm{O}$라 하면 $\\overline{\\mathrm{OM}} = 6\\text{ cm}$이다.\n따라서 $\\overline{\\mathrm{AO}} = \\sqrt{(6\\sqrt{3})^2 - 6^2} = \\sqrt{108 - 36} = \\sqrt{72} = 6\\sqrt{2}\\text{ (cm)}$이므로\n$$\\sin x^\\circ = \\dfrac{\\overline{\\mathrm{AO}}}{\\overline{\\mathrm{AM}}} = \\dfrac{6\\sqrt{2}}{6\\sqrt{3}} = \\dfrac{\\sqrt{6}}{3}$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_매산중_2학기_중간_중3_유사2_plans/q23-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "①은 표 완성 후 식의 값 계산을 추가했고, ②는 모서리 12cm에서 sin x°를 구하게 했다.",
    "primaryMethod": "②에서 정삼각형의 높이 $\\overline{\\mathrm{AM}}=6\\sqrt{3}$과 사각뿔의 높이 $\\overline{\\mathrm{AO}}=6\\sqrt{2}$를 구해 $\\sin x^\\circ$를 계산한다.",
    "decisiveStep": "$\\frac{6\\sqrt{2}}{6\\sqrt{3}} = \\frac{\\sqrt{6}}{3}$으로 유리화하는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES",
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_매산중_2학기_중간_중3_유사2/q23-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-066",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": "TPL_TRIG_APPLICATION_CHAINED_MEASURE"
  },
  {
    "id": 24,
    "sourceQid": "24",
    "sourceQuestionNo": "24",
    "displayNo": "서답형 4",
    "sourceOrdinal": 24,
    "points": 5.0,
    "score": 5.0,
    "questionType": "서답형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "수준별 삼각비 넓이와 닮은 두 이등변삼각형 넓이",
    "category": "삼각비와 도형의 넓이",
    "tags": [
      "서술형",
      "수준별",
      "닮음과 넓이"
    ],
    "content": "【서답형 4】 [서술형]<br>다음 두 수준별 문항 중 하나를 선택하여 풀이 과정과 답을 쓰시오.<br>【수준별 4-①】 (4점)<br>직각삼각형 $\\mathrm{ABC}$에서 $\\angle\\mathrm{B} = 90^\\circ$, $\\overline{\\mathrm{AC}} = 16\\text{ cm}$, $\\angle\\mathrm{A} = 60^\\circ$이다. 점 $\\mathrm{D}$는 선분 $\\mathrm{BC}$ 위에 있고 $\\overline{\\mathrm{BD}} = 5\\text{ cm}$일 때, 삼각형 $\\mathrm{ADC}$의 넓이를 구하시오.<br>【수준별 4-②】 (5점)<br>다음 그림과 같이 닮음비가 $1 : 3$인 두 이등변삼각형 $\\mathrm{ABC}, \\mathrm{DCE}$에서 $\\overline{\\mathrm{AB}} = \\overline{\\mathrm{AC}}$이고 $\\angle\\mathrm{ABC} = 30^\\circ$, $\\overline{\\mathrm{AB}} = 4$이다. $\\overline{\\mathrm{AC}}$와 $\\overline{\\mathrm{BD}}$의 교점을 $\\mathrm{F}$라 할 때, $\\triangle\\mathrm{FCD}$의 넓이를 구하시오. (단, 세 점 $\\mathrm{B, C, E}$는 이 순서로 한 직선 위에 있고, 두 점 $A$, $D$는 직선 $BE$의 같은 쪽에 있다.)",
    "choices": [],
    "answer": "①: $(32\\sqrt{3} - 20)\\text{ cm}^2$; ②: $9\\sqrt{3}$",
    "solution": "【수준별 4-①】\n직각삼각형 $\\mathrm{ABC}$에서 $\\angle\\mathrm{A} = 60^\\circ$, $\\overline{\\mathrm{AC}} = 16\\text{ cm}$이므로\n$$\\overline{\\mathrm{AB}} = 16 \\cos 60^\\circ = 8\\text{ (cm)}, \\quad \\overline{\\mathrm{BC}} = 16 \\sin 60^\\circ = 8\\sqrt{3}\\text{ (cm)}$$\n따라서 $\\overline{\\mathrm{CD}} = \\overline{\\mathrm{BC}} - \\overline{\\mathrm{BD}} = (8\\sqrt{3} - 5)\\text{ cm}$이므로\n$$\\triangle\\mathrm{ADC} = \\dfrac{1}{2} \\times \\overline{\\mathrm{CD}} \\times \\overline{\\mathrm{AB}} = \\dfrac{1}{2} \\times (8\\sqrt{3} - 5) \\times 8 = (32\\sqrt{3} - 20)\\text{ cm}^2$$\n\n【수준별 4-②】\n이등변삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{AB}} = \\overline{\\mathrm{AC}} = 4$이고 $\\angle\\mathrm{ABC} = \\angle\\mathrm{ACB} = 30^\\circ$이다.\n$\\triangle\\mathrm{ABC} \\sim \\triangle\\mathrm{DCE}$이고 닮음비가 $1 : 3$이므로 $\\overline{\\mathrm{CD}} = 3 \\overline{\\mathrm{AB}} = 12$이고 $\\angle\\mathrm{DCE} = 30^\\circ$이다.\n이때 동위각 $\\angle\\mathrm{ABC} = \\angle\\mathrm{DCE} = 30^\\circ$이므로 $\\overline{\\mathrm{AB}} \\parallel \\overline{\\mathrm{CD}}$이다.\n따라서 $\\triangle\\mathrm{FAB} \\sim \\triangle\\mathrm{FCD}$이고 닮음비는 $\\overline{\\mathrm{AB}} : \\overline{\\mathrm{CD}} = 4 : 12 = 1 : 3$이므로\n$$\\overline{\\mathrm{CF}} = \\dfrac{3}{4}\\overline{\\mathrm{AC}} = \\dfrac{3}{4} \\times 4 = 3$$\n또한 $\\angle\\mathrm{FCD} = 180^\\circ - 30^\\circ - 30^\\circ = 120^\\circ$이므로\n$$\\triangle\\mathrm{FCD} = \\dfrac{1}{2} \\times \\overline{\\mathrm{CF}} \\times \\overline{\\mathrm{CD}} \\times \\sin(180^\\circ - 120^\\circ) = \\dfrac{1}{2} \\times 3 \\times 12 \\times \\dfrac{\\sqrt{3}}{2} = 9\\sqrt{3}$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_매산중_2학기_중간_중3_유사2_plans/q24-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "①은 60°와 무리수 밑변으로 바꾸었고, ②는 닮음비 1:3으로 확장해 평행선 닮음과 둔각 삼각비 넓이를 결합했다.",
    "primaryMethod": "②에서 동위각 $\\angle\\mathrm{ABC}=\\angle\\mathrm{DCE}=30^\\circ$로 $\\overline{\\mathrm{AB}}\\parallel\\overline{\\mathrm{CD}}$를 이끌어내 $\\overline{\\mathrm{CF}}$의 길이를 구한다.",
    "decisiveStep": "$\\triangle\\mathrm{FAB}\\sim\\triangle\\mathrm{FCD}$ ($1:3$)에서 $\\overline{\\mathrm{CF}}=3$을 구한 뒤 $\\angle\\mathrm{FCD}=120^\\circ$ 넓이 공식을 적용하는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES",
      "CC_TRIG_TRIANGLE_AREA",
      "CC_SIMILARITY"
    ],
    "conditionKeys": [
      "COND_COLLINEAR_BCE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_매산중_2학기_중간_중3_유사2/q24-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-061",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": null
  }
];
