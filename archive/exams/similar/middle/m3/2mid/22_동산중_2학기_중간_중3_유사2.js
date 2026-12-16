window.examTitle = "22_동산중_2학기_중간_중3_유사2";
window.examDisplayTitle = "2022 동산중 2학기 중간고사 중3 수학 유사2";
window.examMeta = {
  "stem": "22_동산중_2학기_중간_중3_유사2",
  "sourceArchiveFile": "original/middle/m3/2mid/22_동산중_2학기_중간_중3_수학.js",
  "examFolder": "2mid",
  "grade": "중3",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 25,
  "totalScore": 100.0,
  "ans_seq": [
    3,
    5,
    2,
    5,
    2,
    4,
    2,
    1,
    1,
    2,
    1,
    4,
    1,
    1,
    4,
    2,
    3,
    5,
    4,
    3,
    3,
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
    "conceptClusterKey": "평행이동한 두 포물선 사이 수직 거리로 상수 역산",
    "category": "이차함수",
    "tags": [
      "이차함수의 평행이동",
      "선분의 길이"
    ],
    "content": "그림에서 두 점 $\\mathrm{A}$, $\\mathrm{B}$는 각각 이차함수 $f(x) = -\\dfrac{1}{4}x^2 + 3$과 $g(x) = -\\dfrac{1}{4}x^2 + k$($k < 3$)의 그래프 위의 점이다. $\\overline{\\mathrm{AB}}$가 $y$축과 평행하고 $\\overline{\\mathrm{AB}}=9$일 때, 상수 $k$의 값은? (3점)",
    "choices": [
      "$-12$",
      "$-9$",
      "$-6$",
      "$-3$",
      "$6$"
    ],
    "answer": "③",
    "solution": "$\\overline{\\mathrm{AB}}$가 $y$축과 평행하므로 두 점 $\\mathrm{A}$, $\\mathrm{B}$의 $x$좌표가 같다. 그 $x$좌표를 $t$라 하면 $k < 3$이므로\n$$\\overline{\\mathrm{AB}} = \\left(-\\dfrac{1}{4}t^2 + 3\\right) - \\left(-\\dfrac{1}{4}t^2 + k\\right) = 3 - k = 9 \\implies k = -6$$\n따라서 정답은 ③이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "piecewise-polynomial-spike-v1",
      "planPath": "22_동산중_2학기_중간_중3_유사2_plans/q01-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "선분 길이를 구하던 문제를 길이 9를 주고 평행이동 상수 k를 역산하도록 전환했다.",
    "primaryMethod": "$x$좌표가 같은 두 점의 $y$좌표 차 $3-k=9$를 푼다.",
    "decisiveStep": "$-\\frac{1}{4}t^2$ 항이 소거되어 $3-k=9$ 방정식이 됨을 파악하는 단계",
    "crossConceptKeys": [
      "CC_QUADRATIC_TRANSLATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_동산중_2학기_중간_중3_유사2/q01-problem.svg",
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
    "layoutTag": "grid",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "y=a(x-p)² 그래프의 평행이동과 성질",
    "category": "이차함수",
    "tags": [
      "표준형",
      "그래프의 성질"
    ],
    "content": "이차함수 $y=-\\dfrac{4}{5}(x+3)^2$의 그래프에 대한 설명으로 옳지 않은 것은? (3점)",
    "choices": [
      "축의 방정식은 $x=-3$이다.",
      "$y=\\dfrac{4}{5}(x+3)^2$의 그래프와 $x$축에 대하여 대칭이다.",
      "꼭짓점의 좌표는 $(-3, 0)$이다.",
      "$y=2x^2$의 그래프보다 폭이 넓다.",
      "$y=-\\dfrac{4}{5}x^2$의 그래프를 $x$축의 방향으로 $3$만큼 평행이동한 것이다."
    ],
    "answer": "⑤",
    "solution": "$y = -\\dfrac{4}{5}(x+3)^2$의 그래프는 $y = -\\dfrac{4}{5}x^2$의 그래프를 $x$축의 방향으로 $-3$만큼 평행이동한 것이다.\n따라서 $x$축의 방향으로 $3$만큼 평행이동했다고 한 선지가 옳지 않다.\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수 계수 -4/5와 (x+3)² 꼴로 부호를 반전시켜 평행이동 방향을 점검한다.",
    "primaryMethod": "$(x+3)^2=\\{x-(-3)\\}^2$에서 평행이동 방향이 $-3$임을 확인한다.",
    "decisiveStep": "부호 혼동을 유도하는 $+3$ 평행이동 오답을 골라내는 단계",
    "crossConceptKeys": [
      "CC_QUADRATIC_TRANSLATION",
      "CC_QUADRATIC_GRAPH_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-045",
    "problemTypeKey": null,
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "일반형 이차함수를 표준형으로 변형해 계수 합 구하기",
    "category": "이차함수",
    "tags": [
      "표준형 변환",
      "완전제곱식"
    ],
    "content": "이차함수 $y=3x^2+18x+20$을 $y=a(x-p)^2+q$의 꼴로 고칠 때, $a+p+q$의 값은? (4점)",
    "choices": [
      "$-13$",
      "$-7$",
      "$-1$",
      "$7$",
      "$13$"
    ],
    "answer": "②",
    "solution": "$y = 3(x^2 + 6x) + 20 = 3(x^2 + 6x + 9 - 9) + 20 = 3(x + 3)^2 - 27 + 20 = 3(x + 3)^2 - 7$이다.\n따라서 $a=3$, $p=-3$, $q=-7$이므로 $a + p + q = 3 + (-3) + (-7) = -7$이다.\n따라서 정답은 ②이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "양수 이차항 계수 3과 음수 꼭짓점 (-3, -7)로 수치를 교체했다.",
    "primaryMethod": "이차항 계수 $3$으로 묶어 완전제곱식으로 고친 뒤 $a, p, q$를 더한다.",
    "decisiveStep": "$3(-9)=-27$을 상수항에 합산해 $q=-7$을 얻는 단계",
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
    "layoutTag": "grid",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "표준형 이차함수 그래프의 평행이동과 축",
    "category": "이차함수",
    "tags": [
      "표준형",
      "그래프의 성질"
    ],
    "content": "다음 중 이차함수 $y=\\dfrac{3}{4}(x-2)^2+5$의 그래프에 대한 설명으로 옳지 않은 것은? (4점)",
    "choices": [
      "$y=\\dfrac{3}{4}(x+1)^2-3$의 그래프를 평행이동하여 포갤 수 있다.",
      "$x > 2$일 때, $x$의 값이 증가하면 $y$의 값도 증가한다.",
      "$y=\\dfrac{3}{4}x^2$의 그래프를 $x$축 방향으로 $2$만큼, $y$축 방향으로 $5$만큼 평행이동한 것이다.",
      "꼭짓점의 좌표는 $(2, 5)$이다.",
      "축의 방정식은 $x=-2$이다."
    ],
    "answer": "⑤",
    "solution": "$y = \\dfrac{3}{4}(x-2)^2+5$의 꼭짓점은 $(2, 5)$이고 축의 방정식은 $x=2$이다.\n따라서 축의 방정식을 $x=-2$라고 한 선지가 옳지 않다.\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "아래로 볼록한 표준형 y=(3/4)(x-2)²+5로 부호를 반전시켰다.",
    "primaryMethod": "표준형에서 꼭짓점 $(2, 5)$와 축 $x=2$를 정확히 읽어 거짓 선지를 찾는다.",
    "decisiveStep": "축의 방정식이 $x=2$임을 확인하는 단계",
    "crossConceptKeys": [
      "CC_QUADRATIC_TRANSLATION",
      "CC_PARABOLA_AXIS_SYMMETRY"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-050",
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
    "conceptClusterKey": "이차함수 계수 부호에 따른 꼭짓점의 사분면",
    "category": "이차함수",
    "tags": [
      "꼭짓점",
      "계수의 부호"
    ],
    "content": "이차함수 $y=ax^2+bx$에서 $a<0$, $b<0$일 때, 이 그래프의 꼭짓점은 제 몇 사분면 위에 있는가? (4점)",
    "choices": [
      "$y$축 위",
      "제$2$사분면",
      "제$4$사분면",
      "제$3$사분면",
      "제$1$사분면"
    ],
    "answer": "②",
    "solution": "$y = ax^2 + bx = a\\left(x + \\dfrac{b}{2a}\\right)^2 - \\dfrac{b^2}{4a}$이므로 꼭짓점의 좌표는 $\\left(-\\dfrac{b}{2a},\\ -\\dfrac{b^2}{4a}\\right)$이다.\n$a < 0$, $b < 0$이므로 $\\dfrac{b}{2a} > 0$, 즉 $-\\dfrac{b}{2a} < 0$이고, $b^2 > 0, a < 0$이므로 $-\\dfrac{b^2}{4a} > 0$이다.\n따라서 꼭짓점은 제$2$사분면 위에 있다.\n따라서 정답은 ②이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "a<0, b<0 조건으로 바꾸어 꼭짓점이 제2사분면에 위치하도록 변형했다.",
    "primaryMethod": "꼭짓점 좌표 $(-\\frac{b}{2a}, -\\frac{b^2}{4a})$의 부호를 $a<0, b<0$ 조건으로 판별한다.",
    "decisiveStep": "$a<0, b<0$일 때 $x$좌표 음수, $y$좌표 양수임을 확인하는 단계",
    "crossConceptKeys": [
      "CC_QUADRATIC_GRAPH_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-048",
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
    "conceptClusterKey": "평행이동한 이차함수의 일반형 전개와 계수 합",
    "category": "이차함수",
    "tags": [
      "이차함수의 평행이동",
      "일반형 전개"
    ],
    "content": "이차함수 $y=2x^2$의 그래프를 $x$축의 방향으로 $3$만큼, $y$축의 방향으로 $-7$만큼 평행이동하면 이차함수 $y=2x^2+ax+b$의 그래프와 일치한다. 이때 $a+b$의 값은? (단, $a, b$는 상수) (4점)",
    "choices": [
      "$23$",
      "$11$",
      "$1$",
      "$-1$",
      "$-11$"
    ],
    "answer": "④",
    "solution": "$x$축 방향으로 $3$, $y$축 방향으로 $-7$만큼 평행이동한 식은\n$$y = 2(x - 3)^2 - 7 = 2(x^2 - 6x + 9) - 7 = 2x^2 - 12x + 11$$\n따라서 $a = -12$, $b = 11$이므로 $a + b = -12 + 11 = -1$이다.\n따라서 정답은 ④이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "아래로 볼록 식 y=2x²과 이동량 (3, -7), 목표식 a+b로 변경했다.",
    "primaryMethod": "표준형 $2(x-3)^2-7$을 전개해 $a, b$를 구한 뒤 합산한다.",
    "decisiveStep": "완전제곱식 전개 후 $a=-12, b=11$을 비교하는 단계",
    "crossConceptKeys": [
      "CC_QUADRATIC_TRANSLATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-049",
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION"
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
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "그래프의 꼭짓점과 y절편으로 식을 구해 a-b+c 계산",
    "category": "이차함수",
    "tags": [
      "이차함수 식 구하기",
      "계수 계산"
    ],
    "content": "이차함수 $y=ax^2+bx+c$의 그래프가 아래 그림과 같이 꼭짓점이 $(2, 5)$이고 $y$절편이 $-3$일 때, $a-b+c$의 값은? (4점)",
    "choices": [
      "$-23$",
      "$-13$",
      "$-3$",
      "$3$",
      "$13$"
    ],
    "answer": "②",
    "solution": "꼭짓점이 $(2, 5)$이므로 이차함수의 식을 $f(x) = a(x - 2)^2 + 5$로 놓을 수 있다.\n$y$절편이 $-3$이므로 $f(0) = 4a + 5 = -3 \\implies 4a = -8 \\implies a = -2$이다.\n따라서 $a - b + c = f(-1) = -2(-1 - 2)^2 + 5 = -18 + 5 = -13$이다.\n따라서 정답은 ②이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "piecewise-polynomial-spike-v1",
      "planPath": "22_동산중_2학기_중간_중3_유사2_plans/q07-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "위로 볼록 그래프와 꼭짓점 (2, 5)를 주고 목표식을 a-b+c(=f(-1))로 바꿨다.",
    "primaryMethod": "꼭짓점형 $a(x-2)^2+5$에 $(0,-3)$을 대입해 $a=-2$를 구하고 $f(-1)$을 계산한다.",
    "decisiveStep": "$a-b+c = f(-1)$임을 이용해 바로 계산하는 단계",
    "crossConceptKeys": [
      "CC_QUADRATIC_GRAPH_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_동산중_2학기_중간_중3_유사2/q07-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-054",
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
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "축과 한 x절편의 대칭성을 이용한 계수·함숫값 부호 판별",
    "category": "이차함수",
    "tags": [
      "계수의 부호",
      "대칭축"
    ],
    "content": "아래 그림은 아래로 볼록하고 축의 방정식이 $x=2$, 한 $x$절편이 $5$인 이차함수 $y=ax^2+bx+c$의 그래프이다. 다음 중 옳지 않은 것은? (4점)",
    "choices": [
      "$a - b + c < 0$",
      "$4a - 2b + c > 0$",
      "$a > 0,\\ b < 0,\\ c < 0$",
      "$25a + 5b + c = 0$",
      "$a + b + c < 0$"
    ],
    "answer": "①",
    "solution": "그래프가 아래로 볼록하므로 $a > 0$이고, 축이 $x=2$이며 한 $x$절편이 $5$이므로 대칭성에 의해 다른 $x$절편은 $2 \\times 2 - 5 = -1$이다.\n따라서 $f(x) = a(x + 1)(x - 5) = a(x^2 - 4x - 5)$이므로 $b = -4a < 0$, $c = -5a < 0$이다.\n또한 $f(-1) = a - b + c = 0$이므로 $a - b + c < 0$이라고 한 선지가 옳지 않다.\n따라서 정답은 ①이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "piecewise-polynomial-spike-v1",
      "planPath": "22_동산중_2학기_중간_중3_유사2_plans/q08-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "아래로 볼록, 축 x=2, x절편 5로 조건을 바꾸어 다른 근 x=-1에서 f(-1)=0임을 판별하게 했다.",
    "primaryMethod": "대칭축 $x=2$로 나머지 근 $-1$을 찾은 뒤 각 함숫값 부호를 확인한다.",
    "decisiveStep": "나머지 $x$절편이 $-1$이므로 $a-b+c=f(-1)=0$임을 확인하는 단계",
    "crossConceptKeys": [
      "CC_QUADRATIC_INTERCEPTS",
      "CC_PARABOLA_AXIS_SYMMETRY"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_동산중_2학기_중간_중3_유사2/q08-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-048",
    "problemTypeKey": "PT_H1_QUADRATIC_RECONSTRUCTION",
    "templateKey": null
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
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "증감 경계 조건으로 이차함수 대칭축과 상수 구하기",
    "category": "이차함수",
    "tags": [
      "축의 방정식",
      "증가와 감소"
    ],
    "content": "이차함수 $y=2x^2+6ax-5$의 그래프는 $x<3$일 때 $x$의 값이 증가하면 $y$의 값은 감소하고, $x>3$일 때 $x$의 값이 증가하면 $y$의 값도 증가한다고 한다. 이때 상수 $a$의 값은? (4점)",
    "choices": [
      "$-2$",
      "$-1$",
      "$0$",
      "$2$",
      "$3$"
    ],
    "answer": "①",
    "solution": "증가·감소가 바뀌는 경계는 축의 방정식 $x = 3$이다.\n$y = 2x^2 + 6ax - 5$의 축의 방정식은 $x = -\\dfrac{6a}{2 \\times 2} = -\\dfrac{3a}{2}$이므로\n$$-\\dfrac{3a}{2} = 3 \\implies a = -2$$\n따라서 정답은 ①이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "아래로 볼록(2x²)과 양수 축 x=3 조건으로 바꾸어 증감 경계 해석 능력을 확인한다.",
    "primaryMethod": "증감 경계 $x=3$이 축의 방정식 $-\\frac{b}{2a}$와 같음을 이용한다.",
    "decisiveStep": "$-\\frac{6a}{4} = 3$ 방정식을 푸는 단계",
    "crossConceptKeys": [
      "CC_PARABOLA_AXIS_SYMMETRY"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-046",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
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
    "conceptClusterKey": "직각삼각형에서 대변 문자를 이용한 삼각비 판별",
    "category": "삼각비",
    "tags": [
      "삼각비의 뜻"
    ],
    "content": "그림과 같이 $\\angle\\mathrm{B}=90^\\circ$인 직각삼각형 $\\mathrm{ABC}$에서 $\\angle\\mathrm{A}, \\angle\\mathrm{B}, \\angle\\mathrm{C}$의 대변의 길이를 각각 $a, b, c$라 할 때, 다음 중 옳지 않은 것은? (3점)",
    "choices": [
      "$\\sin C = \\dfrac{c}{b}$",
      "$\\tan C = \\dfrac{a}{c}$",
      "$\\cos A = \\dfrac{c}{b}$",
      "$\\tan A = \\dfrac{a}{c}$",
      "$\\sin A = \\dfrac{a}{b}$"
    ],
    "answer": "②",
    "solution": "$\\angle\\mathrm{B}=90^\\circ$이므로 빗변은 $b$이고, $\\angle\\mathrm{C}$의 대변은 $c$, 이웃한 변은 $a$이다.\n따라서 $\\tan C = \\dfrac{c}{a}$이므로 $\\tan C = \\dfrac{a}{c}$라고 한 선지가 옳지 않다.\n따라서 정답은 ②이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_동산중_2학기_중간_중3_유사2_plans/q10-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직각 위치를 ∠C에서 ∠B로 바꾸어 빗변이 b가 되도록 설정했다.",
    "primaryMethod": "$\\angle\\mathrm{B}=90^\\circ$에서 빗변이 $b$임을 확인하고 각 $A, C$의 삼각비를 판별한다.",
    "decisiveStep": "빗변이 $c$가 아니라 $b$임을 놓치지 않는 단계",
    "crossConceptKeys": [
      "CC_TRIG_RATIO_DEFINITIONS"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_동산중_2학기_중간_중3_유사2/q10-problem.svg",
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
    "conceptClusterKey": "직각삼각형 내부 수선에 의한 닮음각과 sin x 구하기",
    "category": "삼각비",
    "tags": [
      "직각삼각형의 닮음",
      "삼각비의 뜻"
    ],
    "content": "그림과 같이 $\\angle\\mathrm{C}=90^\\circ$인 직각삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{BC}}=15$, $\\overline{\\mathrm{AC}}=8$이다. 변 $\\mathrm{BC}$ 위의 점 $D$에서 변 $\\mathrm{AB}$에 내린 수선의 발을 $E$라 하고 $\\angle\\mathrm{BDE}=x$라 할 때, $\\sin x$의 값은? (3점)",
    "choices": [
      "$\\dfrac{15}{17}$",
      "$\\dfrac{8}{15}$",
      "$\\dfrac{8}{17}$",
      "$\\dfrac{5}{17}$",
      "$\\dfrac{2}{17}$"
    ],
    "answer": "①",
    "solution": "직각삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{AB}} = \\sqrt{8^2 + 15^2} = 17$이다.\n$\\triangle\\mathrm{BDE} \\sim \\triangle\\mathrm{BAC}$(AA 닮음)이므로 $x = \\angle\\mathrm{BDE} = \\angle\\mathrm{A}$이다.\n따라서 $\\sin x = \\sin A = \\dfrac{\\overline{\\mathrm{BC}}}{\\overline{\\mathrm{AB}}} = \\dfrac{15}{17}$이다.\n따라서 정답은 ①이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_동산중_2학기_중간_중3_유사2_plans/q11-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "8-15-17 직각삼각형으로 바꾸고 목표를 cos x에서 sin x로 변경했다.",
    "primaryMethod": "닮음으로 $x=\\angle\\mathrm{A}$를 확인한 뒤 $\\overline{\\mathrm{AB}}=17$을 구해 $\\sin x$를 계산한다.",
    "decisiveStep": "$\\angle\\mathrm{BDE}=\\angle\\mathrm{A}$임을 닮음으로 밝히는 단계",
    "crossConceptKeys": [
      "CC_TRIG_RATIO_DEFINITIONS",
      "CC_TRIANGLE_SIMILARITY"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_동산중_2학기_중간_중3_유사2/q11-problem.svg",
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
    "conceptClusterKey": "단위 사분원에서 삼각비에 해당하는 선분 판별",
    "category": "삼각비",
    "tags": [
      "사분원",
      "삼각비의 뜻"
    ],
    "content": "다음 그림은 반지름의 길이가 $1$인 사분원($\\overline{\\mathrm{OA}}=\\overline{\\mathrm{OD}}=1$, $\\overline{\\mathrm{AB}}\\perp\\overline{\\mathrm{OD}}$, $\\overline{\\mathrm{CD}}\\perp\\overline{\\mathrm{OD}}$, $\\angle\\mathrm{AOB}=x$, $\\angle\\mathrm{OAB}=y$)이다. 점 $C$는 반직선 $OA$ 위에 있고 $x\\ne45^\\circ$이다. 다음 삼각비의 값을 선분의 길이로 나타낸 것 중 옳지 않은 것은? (3점)",
    "choices": [
      "$\\tan x = \\overline{\\mathrm{CD}}$",
      "$\\cos y = \\overline{\\mathrm{AB}}$",
      "$\\sin y = \\overline{\\mathrm{OB}}$",
      "$\\sin x = \\overline{\\mathrm{OB}}$",
      "$\\cos x = \\overline{\\mathrm{OB}}$"
    ],
    "answer": "④",
    "solution": "$\\overline{\\mathrm{OA}}=1$이므로 직각삼각형 $\\mathrm{OAB}$에서 $\\sin x = \\dfrac{\\overline{\\mathrm{AB}}}{1} = \\overline{\\mathrm{AB}}$, $\\cos x = \\overline{\\mathrm{OB}}$이다.\n따라서 $\\sin x = \\overline{\\mathrm{OB}}$라고 한 선지가 옳지 않다.\n따라서 정답은 ④이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_동산중_2학기_중간_중3_유사2_plans/q12-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단위 사분원에서 sin x의 선분 대응 오류를 판별하도록 선지를 새로 구성했다.",
    "primaryMethod": "반지름 $\\overline{\\mathrm{OA}}=1$을 빗변으로 하는 $\\triangle\\mathrm{OAB}$에서 $\\sin x=\\overline{\\mathrm{AB}}$임을 확인한다.",
    "decisiveStep": "$\\sin x$는 높이 $\\overline{\\mathrm{AB}}$임을 구분하는 단계",
    "crossConceptKeys": [
      "CC_UNIT_QUARTER_CIRCLE",
      "CC_TRIG_RATIO_DEFINITIONS"
    ],
    "conditionKeys": [
      "COND_ACUTE_ANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_동산중_2학기_중간_중3_유사2/q12-problem.svg",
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
    "conceptClusterKey": "특수각의 삼각비 혼합 계산",
    "category": "삼각비",
    "tags": [
      "특수각의 삼각비",
      "혼합 계산"
    ],
    "content": "$\\tan 45^\\circ \\times \\sin 90^\\circ + 2\\sin 30^\\circ \\times \\cos 0^\\circ - \\tan 60^\\circ \\times \\tan 30^\\circ$의 값은? (3점)",
    "choices": [
      "$1$",
      "$\\dfrac{3}{2}$",
      "$2$",
      "$\\dfrac{5}{2}$",
      "$3$"
    ],
    "answer": "①",
    "solution": "$\\tan 45^\\circ \\times \\sin 90^\\circ = 1 \\times 1 = 1$, $2\\sin 30^\\circ \\times \\cos 0^\\circ = 2 \\times \\dfrac{1}{2} \\times 1 = 1$, $\\tan 60^\\circ \\times \\tan 30^\\circ = \\sqrt{3} \\times \\dfrac{\\sqrt{3}}{3} = 1$이므로\n$$1 + 1 - 1 = 1$$\n따라서 정답은 ①이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "0°·30°·45°·60°·90°가 모두 포함된 새로운 혼합 계산식을 구성했다.",
    "primaryMethod": "각 항에 특수각 삼각비 값을 대입해 계산한다.",
    "decisiveStep": "$\\tan 60^\\circ \\times \\tan 30^\\circ = 1$임을 확인하는 단계",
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
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "15° 직각삼각형 작도에서 변의 길이 AB 구하기",
    "category": "삼각비",
    "tags": [
      "비특수각의 삼각비",
      "이등변삼각형"
    ],
    "content": "그림은 각 $\\mathrm{B}$가 직각인 $\\triangle\\mathrm{ABC}$에서 점 $D$가 변 $\\mathrm{AB}$ 위에 있고 $\\overline{\\mathrm{AD}}=\\overline{\\mathrm{DC}}$, $\\angle\\mathrm{CDB}=30^\\circ$, $\\overline{\\mathrm{BC}}=2$일 때, $\\overline{\\mathrm{AB}}$의 길이는? (4점)",
    "choices": [
      "$4+2\\sqrt{3}$",
      "$6$",
      "$4+\\sqrt{3}$",
      "$2+2\\sqrt{3}$",
      "$2\\sqrt{3}$"
    ],
    "answer": "①",
    "solution": "직각삼각형 $\\mathrm{DBC}$($\\angle\\mathrm{B}=90^\\circ$, $\\angle\\mathrm{CDB}=30^\\circ$)에서 $\\overline{\\mathrm{BC}}=2$이므로\n$$\\overline{\\mathrm{CD}} = \\dfrac{2}{\\sin 30^\\circ} = 4, \\qquad \\overline{\\mathrm{BD}} = \\dfrac{2}{\\tan 30^\\circ} = 2\\sqrt{3}$$\n$\\overline{\\mathrm{AD}} = \\overline{\\mathrm{CD}} = 4$이므로 $\\overline{\\mathrm{AB}} = \\overline{\\mathrm{AD}} + \\overline{\\mathrm{BD}} = 4 + 2\\sqrt{3}$이다.\n따라서 정답은 ①이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_동산중_2학기_중간_중3_유사2_plans/q14-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "tan 15° 구하기 대신 BC=2 조건을 주고 AB의 길이를 구하도록 목표를 전환했다.",
    "primaryMethod": "$30^\\circ$ 직각삼각형 $\\mathrm{DBC}$에서 $\\overline{\\mathrm{CD}}, \\overline{\\mathrm{BD}}$를 구한 뒤 $\\overline{\\mathrm{AD}}=\\overline{\\mathrm{CD}}$를 더한다.",
    "decisiveStep": "$\\overline{\\mathrm{CD}}=4$가 곧 $\\overline{\\mathrm{AD}}$ 길이임을 연결하는 단계",
    "crossConceptKeys": [
      "CC_ISOSCELES_TRIANGLE",
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_동산중_2학기_중간_중3_유사2/q14-problem.svg",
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
    "conceptClusterKey": "사분원 삼각비 값과 여각 관계의 진위 판별",
    "category": "삼각비",
    "tags": [
      "사분원",
      "여각의 삼각비"
    ],
    "content": "그림과 같이 반지름의 길이가 $1$인 사분원에서 $\\angle AOB=41^\\circ$이다. $\\sin 41^\\circ=0.6561$, $\\cos 41^\\circ=0.7547$, $\\tan 41^\\circ=0.8693$로 반올림하여 나타낼 때, 다음 중 같은 자릿수까지 반올림한 결과로 옳지 않은 것은? (3점)",
    "choices": [
      "$\\sin 49^\\circ = 0.7547$",
      "$\\sin 41^\\circ = 0.6561$",
      "$\\cos 49^\\circ = 0.6561$",
      "$\\tan 49^\\circ = 0.8693$",
      "$\\cos 41^\\circ = 0.7547$"
    ],
    "answer": "④",
    "solution": "여각 관계에 의해 $\\sin 49^\\circ = \\cos 41^\\circ\\approx 0.7547$, $\\cos 49^\\circ = \\sin 41^\\circ\\approx 0.6561$이다.\n한편 $\\tan 49^\\circ = \\dfrac{\\sin 49^\\circ}{\\cos 49^\\circ} \\approx \\dfrac{0.7547}{0.6561} \\approx 1.1503 \\neq 0.8693$이므로 $\\tan 49^\\circ = 0.8693$이라고 한 선지가 옳지 않다.\n따라서 정답은 ④이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_동산중_2학기_중간_중3_유사2_plans/q15-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각도를 41°/49°로 변경해 여각 탄젠트 혼동 선지를 판별하게 했다.",
    "primaryMethod": "$41^\\circ$와 $49^\\circ$의 여각 관계 및 $\\tan 49^\\circ \\ne \\tan 41^\\circ$임을 판별한다.",
    "decisiveStep": "$\\tan 49^\\circ$는 $\\tan 41^\\circ$의 역수임을 확인하는 단계",
    "crossConceptKeys": [
      "CC_UNIT_QUARTER_CIRCLE",
      "CC_COMPLEMENTARY_ANGLE_TRIG"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_동산중_2학기_중간_중3_유사2/q15-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-056",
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
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "각의 이등분선 조건으로 직각삼각형 빗변 길이 역산",
    "category": "삼각비",
    "tags": [
      "특수각의 삼각비",
      "각의 이등분선"
    ],
    "content": "다음 그림의 $\\triangle\\mathrm{ABC}$에서 $\\angle\\mathrm{C}=90^\\circ$, $\\angle\\mathrm{B}=30^\\circ$이고, $\\angle\\mathrm{A}$의 이등분선이 $\\overline{\\mathrm{BC}}$와 만나는 점을 $D$라 하자. $\\overline{\\mathrm{CD}}=3$일 때, $\\overline{\\mathrm{AB}}$의 길이는? (4점)",
    "choices": [
      "$9\\sqrt{3}$",
      "$6\\sqrt{3}$",
      "$9$",
      "$6$",
      "$3\\sqrt{3}$"
    ],
    "answer": "②",
    "solution": "$\\angle\\mathrm{C}=90^\\circ$, $\\angle\\mathrm{B}=30^\\circ$이므로 $\\angle\\mathrm{BAC}=60^\\circ$이고, $\\overline{\\mathrm{AD}}$가 $\\angle\\mathrm{A}$를 이등분하므로 $\\angle\\mathrm{CAD}=30^\\circ$이다.\n직각삼각형 $\\mathrm{ACD}$($\\angle\\mathrm{CAD}=30^\\circ$, $\\overline{\\mathrm{CD}}=3$)에서 $\\overline{\\mathrm{AC}} = \\dfrac{3}{\\tan 30^\\circ} = 3\\sqrt{3}$이다.\n직각삼각형 $\\mathrm{ABC}$($\\angle\\mathrm{B}=30^\\circ$)에서 $\\sin 30^\\circ = \\dfrac{\\overline{\\mathrm{AC}}}{\\overline{\\mathrm{AB}}}$이므로\n$$\\overline{\\mathrm{AB}} = \\dfrac{3\\sqrt{3}}{\\sin 30^\\circ} = 6\\sqrt{3}$$\n따라서 정답은 ②이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_동산중_2학기_중간_중3_유사2_plans/q16-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "AB에서 CD를 구하던 방향을 역전해 CD=3에서 빗변 AB를 역산하도록 전환했다.",
    "primaryMethod": "$\\angle\\mathrm{CAD}=30^\\circ$로 $\\overline{\\mathrm{AC}}=3\\sqrt{3}$을 구한 뒤 $\\sin 30^\\circ$로 $\\overline{\\mathrm{AB}}$를 구한다.",
    "decisiveStep": "$\\angle\\mathrm{CAD}=30^\\circ$인 직각삼각형 $\\mathrm{ACD}$부터 출발하는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES",
      "CC_ANGLE_BISECTOR"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_동산중_2학기_중간_중3_유사2/q16-problem.svg",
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "예각삼각형에서 수선 분할을 이용한 변의 길이 계산",
    "category": "삼각비",
    "tags": [
      "일반 삼각형의 변의 길이",
      "수선 내리기"
    ],
    "content": "그림과 같은 삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{AC}}=10$, $\\angle\\mathrm{BAC}=75^\\circ$, $\\angle\\mathrm{ACB}=45^\\circ$일 때, $\\overline{\\mathrm{BC}}$의 길이는? (4점)",
    "choices": [
      "$\\dfrac{10\\sqrt{2}}{3}$",
      "$\\dfrac{5(\\sqrt{3}+1)}{2}$",
      "$\\dfrac{5(3\\sqrt{2}+\\sqrt{6})}{3}$",
      "$10\\sqrt{2}$",
      "$5(\\sqrt{2}+\\sqrt{6})$"
    ],
    "answer": "③",
    "solution": "$\\triangle\\mathrm{ABC}$에서 $\\angle\\mathrm{B} = 180^\\circ - (75^\\circ + 45^\\circ) = 60^\\circ$이다.\n꼭짓점 $\\mathrm{A}$에서 $\\overline{\\mathrm{BC}}$에 내린 수선의 발을 $H$라 하면 직각삼각형 $\\mathrm{AHC}$($\\angle\\mathrm{C}=45^\\circ$)에서\n$$\\overline{\\mathrm{AH}} = \\overline{\\mathrm{CH}} = 10\\sin 45^\\circ = 5\\sqrt{2}$$\n직각삼각형 $\\mathrm{ABH}$($\\angle\\mathrm{B}=60^\\circ$)에서 $\\overline{\\mathrm{BH}} = \\dfrac{5\\sqrt{2}}{\\tan 60^\\circ} = \\dfrac{5\\sqrt{2}}{\\sqrt{3}} = \\dfrac{5\\sqrt{6}}{3}$이다.\n따라서 $\\overline{\\mathrm{BC}} = \\overline{\\mathrm{BH}} + \\overline{\\mathrm{CH}} = 5\\sqrt{2} + \\dfrac{5\\sqrt{6}}{3} = \\dfrac{5(3\\sqrt{2} + \\sqrt{6})}{3}$이다.\n따라서 정답은 ③이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_동산중_2학기_중간_중3_유사2_plans/q17-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각도 ∠C=45°, ∠B=60°로 배치하고 AC=10으로 바꾸어 유리화 합산 결과를 새로 구성했다.",
    "primaryMethod": "$\\angle\\mathrm{B}=60^\\circ$를 구한 뒤 수선 $\\overline{\\mathrm{AH}}$로 $\\overline{\\mathrm{CH}}, \\overline{\\mathrm{BH}}$를 구해 통분한다.",
    "decisiveStep": "$\\overline{\\mathrm{BH}}=\\frac{5\\sqrt{6}}{3}$을 구해 $5\\sqrt{2}$와 통분하는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES",
      "CC_ALTITUDE_SPLIT",
      "CC_RADICAL_RATIONALIZATION"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_동산중_2학기_중간_중3_유사2/q17-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-065",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": "TPL_TRIG_APPLICATION_CHAINED_MEASURE"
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
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "두 종이 테이프가 겹친 평행사변형의 둘레 계산",
    "category": "삼각비",
    "tags": [
      "삼각비의 활용",
      "도형의 둘레"
    ],
    "content": "폭이 각각 $6$, $9$로 일정한 두 종이 테이프가 그림과 같이 $60^\\circ$의 각을 이루며 겹쳐져 있을 때, 겹쳐진 사각형 $\\mathrm{ABCD}$의 둘레의 길이는? (4점)",
    "choices": [
      "$10\\sqrt{3}$",
      "$20$",
      "$15\\sqrt{3}$",
      "$30$",
      "$20\\sqrt{3}$"
    ],
    "answer": "⑤",
    "solution": "겹쳐진 사각형 $\\mathrm{ABCD}$는 평행사변형이고 두 쌍의 평행한 대변 사이의 거리가 각각 $6$, $9$이다.\n이루는 예각의 크기가 $60^\\circ$이므로 두 변의 길이는 각각 $\\dfrac{6}{\\sin 60^\\circ} = 4\\sqrt{3}$, $\\dfrac{9}{\\sin 60^\\circ} = 6\\sqrt{3}$이다.\n따라서 사각형 $\\mathrm{ABCD}$의 둘레의 길이는 $2(4\\sqrt{3} + 6\\sqrt{3}) = 20\\sqrt{3}$이다.\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_동산중_2학기_중간_중3_유사2_plans/q18-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "폭을 6, 9로, 겹친 각도를 60°로 변경했다.",
    "primaryMethod": "두 테이프의 폭을 $\\sin 60^\\circ$로 나누어 평행사변형의 두 변 길이를 구한 뒤 둘레를 계산한다.",
    "decisiveStep": "폭 $6, 9$가 각각 $\\sin 60^\\circ$에 대응하는 높이임을 파악하는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES",
      "CC_RADICAL_RATIONALIZATION"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_동산중_2학기_중간_중3_유사2/q18-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-062",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": null
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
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
    "conceptClusterKey": "두 삼각형의 넓이 등식을 이용한 변의 길이 계산",
    "category": "삼각비",
    "tags": [
      "삼각형의 넓이",
      "특수각의 삼각비"
    ],
    "content": "그림에서 $\\overline{\\mathrm{AB}}=6$, $\\overline{\\mathrm{BC}}=10$, $\\angle\\mathrm{ABC}=30^\\circ$인 $\\triangle\\mathrm{ABC}$의 넓이와 $\\overline{\\mathrm{EF}}=5\\sqrt{2}$, $\\angle\\mathrm{EFD}=135^\\circ$인 $\\triangle\\mathrm{DEF}$의 넓이가 같을 때, $\\overline{\\mathrm{DF}}$의 길이는? (4점)",
    "choices": [
      "$12$",
      "$6\\sqrt{2}$",
      "$8$",
      "$6$",
      "$4$"
    ],
    "answer": "④",
    "solution": "$\\triangle\\mathrm{ABC}$의 넓이는 $\\dfrac{1}{2} \\times 6 \\times 10 \\times \\sin 30^\\circ = 30 \\times \\dfrac{1}{2} = 15$이다.\n$\\triangle\\mathrm{DEF}$의 넓이는 $\\dfrac{1}{2} \\times 5\\sqrt{2} \\times \\overline{\\mathrm{DF}} \\times \\sin(180^\\circ - 135^\\circ) = \\dfrac{5\\sqrt{2}}{2} \\times \\overline{\\mathrm{DF}} \\times \\dfrac{\\sqrt{2}}{2} = \\dfrac{5}{2}\\overline{\\mathrm{DF}}$이다.\n두 삼각형의 넓이가 같으므로 $\\dfrac{5}{2}\\overline{\\mathrm{DF}} = 15 \\implies \\overline{\\mathrm{DF}} = 6$이다.\n따라서 정답은 ④이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_동산중_2학기_중간_중3_유사2_plans/q19-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각도 쌍을 (60°, 120°)에서 (30°, 135°)로 바꾸어 다른 특수각 넓이 공식을 적용하게 했다.",
    "primaryMethod": "두 삼각형의 넓이 공식을 각각 세워 등식으로 $\\overline{\\mathrm{DF}}$를 구한다.",
    "decisiveStep": "둔각 $135^\\circ$에 $\\sin 45^\\circ=\\frac{\\sqrt{2}}{2}$를 적용하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_TRIANGLE_AREA",
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_동산중_2학기_중간_중3_유사2/q19-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-061",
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
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "현의 수직이등분선과 등거리 현 성질 결합 계산",
    "category": "원의 성질",
    "tags": [
      "원과 현",
      "피타고라스 정리"
    ],
    "content": "다음 두 원 $O$, $P$에서 $x + y$의 값은? (단, 첫째 그림은 $\\overline{\\mathrm{OM}}\\perp\\overline{\\mathrm{AB}}$, $\\overline{\\mathrm{OM}}=8$, $\\overline{\\mathrm{AB}}=30$, $\\overline{\\mathrm{OA}}=x$이고, 둘째 그림은 $\\overline{\\mathrm{PJ}}=\\overline{\\mathrm{PK}}=7$, $\\overline{\\mathrm{PJ}}\\perp\\overline{\\mathrm{EF}}$, $\\overline{\\mathrm{PK}}\\perp\\overline{\\mathrm{GH}}$, $\\overline{\\mathrm{EJ}}=6$, $\\overline{\\mathrm{GH}}=y$이다.) (3점)",
    "choices": [
      "$25$",
      "$27$",
      "$29$",
      "$31$",
      "$33$"
    ],
    "answer": "③",
    "solution": "첫째 그림에서 $\\overline{\\mathrm{OM}} \\perp \\overline{\\mathrm{AB}}$이므로 $\\overline{\\mathrm{AM}} = \\dfrac{1}{2}\\overline{\\mathrm{AB}} = 15$이다.\n직각삼각형 $\\mathrm{OAM}$에서 $x = \\sqrt{8^2 + 15^2} = \\sqrt{64 + 225} = 17$이다.\n둘째 그림에서 $\\overline{\\mathrm{PJ}} = \\overline{\\mathrm{PK}}$이므로 $\\overline{\\mathrm{EF}} = \\overline{\\mathrm{GH}}$이고, $y = \\overline{\\mathrm{GH}} = 2\\overline{\\mathrm{EJ}} = 12$이다.\n따라서 $x + y = 17 + 12 = 29$이다.\n따라서 정답은 ③이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_동산중_2학기_중간_중3_유사2_plans/q20-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "8-15-17 직각삼각형과 반현 6으로 수치를 교체했다.",
    "primaryMethod": "첫째 그림에서 피타고라스 정리로 $x=17$을, 둘째 그림에서 등거리 현 성질로 $y=12$를 구해 더한다.",
    "decisiveStep": "두 원의 성질(수직이등분선, 등거리 현)을 각각 적용하는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_CHORD_BISECTOR",
      "CC_CIRCLE_EQUAL_CHORDS",
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_동산중_2학기_중간_중3_유사2/q20-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-069",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_CHORD_LENGTH"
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
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "원의 일부(활꼴)에서 반지름 구하기",
    "category": "원의 성질",
    "tags": [
      "원과 현",
      "피타고라스 정리"
    ],
    "content": "그림에서 $\\stackrel{\\frown}{\\mathrm{AB}}$는 원의 일부분이다. 점 $C$는 작은 호 $AB$ 위에 있고, 점 $M$은 $\\overline{\\mathrm{AB}}$의 중점이고 $\\overline{\\mathrm{CM}}\\perp\\overline{\\mathrm{AB}}$이다. $\\overline{\\mathrm{AM}}=9$, $\\overline{\\mathrm{CM}}=3$일 때, 이 원의 반지름의 길이는? (4점)",
    "choices": [
      "$13$",
      "$14$",
      "$15$",
      "$16$",
      "$18$"
    ],
    "answer": "③",
    "solution": "원의 중심을 $\\mathrm{O}$, 반지름의 길이를 $r$이라 하면 $O, M, C$는 한 직선 위에 있고 $\\overline{\\mathrm{OM}} = r - 3$이다.\n직각삼각형 $\\mathrm{OAM}$에서 피타고라스 정리에 의해\n$$r^2 = (r - 3)^2 + 9^2 \\implies r^2 = r^2 - 6r + 9 + 81 \\implies 6r = 90 \\implies r = 15$$\n따라서 정답은 ③이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_동산중_2학기_중간_중3_유사2_plans/q21-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "AM=9, CM=3으로 수치를 변경해 9-12-15 직각삼각형이 나타나도록 설계했다.",
    "primaryMethod": "반지름 $r$에 대하여 $(r-3)^2 + 9^2 = r^2$ 방정식을 푼다.",
    "decisiveStep": "이차항 $r^2$이 소거되어 $6r=90$이 되는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_CHORD_BISECTOR",
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_동산중_2학기_중간_중3_유사2/q21-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-067",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_CHORD_PERP_BISECTOR"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 4.0,
    "score": 4.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "반원의 세 접선과 사다리꼴 수선으로 지름 구하기",
    "category": "원의 성질",
    "tags": [
      "반원의 접선",
      "피타고라스 정리"
    ],
    "content": "그림에서 $\\overline{\\mathrm{AB}}$는 반원 $\\mathrm{O}$의 지름이고, $\\overline{\\mathrm{AC}}$, $\\overline{\\mathrm{BD}}$, $\\overline{\\mathrm{CD}}$는 반원 $\\mathrm{O}$에 접한다. $\\overline{\\mathrm{AC}}=2$, $\\overline{\\mathrm{BD}}=8$일 때, 반원 $\\mathrm{O}$의 지름 $\\overline{\\mathrm{AB}}$의 길이는? (4점)",
    "choices": [
      "$12$",
      "$11$",
      "$10$",
      "$9$",
      "$8$"
    ],
    "answer": "⑤",
    "solution": "$\n\\overline{\\mathrm{CD}}$의 접점을 $T$라 하면 접선 길이 성질에 의해 $\\overline{\\mathrm{CT}}=\\overline{\\mathrm{CA}}=2$, $\\overline{\\mathrm{TD}}=\\overline{\\mathrm{DB}}=8$이므로 $\\overline{\\mathrm{CD}}=2+8=10$이다.\n점 $\\mathrm{C}$에서 $\\overline{\\mathrm{BD}}$에 내린 수선의 발을 $H$라 하면 $\\overline{\\mathrm{CH}}=\\overline{\\mathrm{AB}}$, $\\overline{\\mathrm{DH}}=8-2=6$이다.\n직각삼각형 $\\mathrm{CDH}$에서 피타고라스 정리에 의해\n$$\\overline{\\mathrm{AB}} = \\overline{\\mathrm{CH}} = \\sqrt{10^2 - 6^2} = \\sqrt{100 - 36} = 8$$\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_동산중_2학기_중간_중3_유사2_plans/q22-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "6-8-10 직각삼각형이 형성되도록 AC=2, BD=8로 수치를 변경해 지름 8을 구하게 했다.",
    "primaryMethod": "접선 길이 합 $\\overline{\\mathrm{CD}}=10$과 차 $\\overline{\\mathrm{DH}}=6$을 구해 피타고라스 정리를 적용한다.",
    "decisiveStep": "$\\overline{\\mathrm{CD}}=2+8=10$과 수선 높이 차 $8-2=6$을 구하는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_TANGENT_LENGTH",
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_동산중_2학기_중간_중3_유사2/q22-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-072",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_LENGTH"
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "서답형 1",
    "sourceOrdinal": 23,
    "points": 7.0,
    "score": 7.0,
    "questionType": "서답형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "포물선의 꼭짓점과 두 x절편이 만드는 삼각형의 넓이",
    "category": "이차함수",
    "tags": [
      "표준형 변환",
      "도형의 넓이",
      "서술형"
    ],
    "content": "그림은 이차함수 $y=x^2-6x-7$의 그래프이다. 꼭짓점을 $\\mathrm{A}$, $x$축과의 두 교점을 각각 $\\mathrm{B}$, $\\mathrm{C}$라 할 때, $\\triangle\\mathrm{ABC}$의 넓이를 구하여라. (7점)",
    "choices": [],
    "answer": "$64$",
    "solution": "이차함수 식을 표준형으로 고치면 $y = (x - 3)^2 - 16$이므로 꼭짓점 $\\mathrm{A}$의 좌표는 $(3, -16)$이고 삼각형의 높이는 $16$이다.\n$y=0$을 대입하면 $x^2 - 6x - 7 = (x - 7)(x + 1) = 0$이므로 두 $x$절편은 $-1, 7$이고, 밑변의 길이는 $\\overline{\\mathrm{BC}} = 7 - (-1) = 8$이다.\n따라서 $\\triangle\\mathrm{ABC}$의 넓이는 $\\dfrac{1}{2} \\times 8 \\times 16 = 64$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "piecewise-polynomial-spike-v1",
      "planPath": "22_동산중_2학기_중간_중3_유사2_plans/q23-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "아래로 볼록 식 y=x²-6x-7로 방향을 바꾸어 꼭짓점 (3,-16)과 x절편 -1, 7을 구하게 했다.",
    "primaryMethod": "표준형으로 높이 $16$을, 인수분해로 밑변 $8$을 구해 삼각형 넓이를 계산한다.",
    "decisiveStep": "꼭짓점 $y$좌표 $-16$의 절댓값 $16$을 높이로 취하는 단계",
    "crossConceptKeys": [
      "CC_COMPLETING_THE_SQUARE",
      "CC_QUADRATIC_INTERCEPTS",
      "CC_TRIANGLE_AREA"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_동산중_2학기_중간_중3_유사2/q23-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-047",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 24,
    "sourceQid": "24",
    "sourceQuestionNo": "24",
    "displayNo": "서답형 2",
    "sourceOrdinal": 24,
    "points": 7.0,
    "score": 7.0,
    "questionType": "서답형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "대각선으로 나뉜 사각형의 넓이 계산",
    "category": "삼각비",
    "tags": [
      "사각형의 넓이",
      "특수각의 삼각비",
      "서술형"
    ],
    "content": "그림과 같이 $\\angle\\mathrm{C}=90^\\circ$인 사각형 $\\mathrm{ABCD}$에서 $\\overline{\\mathrm{AD}}=4$, $\\overline{\\mathrm{CD}}=9$, $\\angle\\mathrm{ADB}=30^\\circ$, $\\angle\\mathrm{DBC}=60^\\circ$일 때, 사각형 $\\mathrm{ABCD}$의 넓이를 구하여라. (7점)",
    "choices": [],
    "answer": "$\\dfrac{39\\sqrt{3}}{2}$",
    "solution": "직각삼각형 $\\mathrm{BCD}$($\\angle\\mathrm{C}=90^\\circ$, $\\angle\\mathrm{DBC}=60^\\circ$)에서 $\\overline{\\mathrm{CD}}=9$이므로\n$$\\overline{\\mathrm{BD}} = \\dfrac{9}{\\sin 60^\\circ} = 6\\sqrt{3}, \\qquad \\overline{\\mathrm{BC}} = \\dfrac{9}{\\tan 60^\\circ} = 3\\sqrt{3}$$\n따라서 $\\triangle\\mathrm{BCD}$의 넓이는 $\\dfrac{1}{2} \\times 3\\sqrt{3} \\times 9 = \\dfrac{27\\sqrt{3}}{2}$이다.\n한편 $\\triangle\\mathrm{ABD}$의 넓이는 $\\dfrac{1}{2} \\times 4 \\times 6\\sqrt{3} \\times \\sin 30^\\circ = 12\\sqrt{3} \\times \\dfrac{1}{2} = 6\\sqrt{3}$이다.\n그러므로 사각형 $\\mathrm{ABCD}$의 넓이는 $\\dfrac{27\\sqrt{3}}{2} + 6\\sqrt{3} = \\dfrac{39\\sqrt{3}}{2}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_동산중_2학기_중간_중3_유사2_plans/q24-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "AD=4, CD=9(홀수)로 변경해 분수 넓이를 통분해 합산하도록 했다.",
    "primaryMethod": "$\\triangle\\mathrm{BCD}$에서 $\\overline{\\mathrm{BD}}, \\overline{\\mathrm{BC}}$를 구하고 두 삼각형 넓이를 더한다.",
    "decisiveStep": "$\\frac{27\\sqrt{3}}{2} + 6\\sqrt{3}$을 통분하는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES",
      "CC_TRIG_TRIANGLE_AREA"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_동산중_2학기_중간_중3_유사2/q24-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-062",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": null
  },
  {
    "id": 25,
    "sourceQid": "25",
    "sourceQuestionNo": "25",
    "displayNo": "서답형 3",
    "sourceOrdinal": 25,
    "points": 6.0,
    "score": 6.0,
    "questionType": "서답형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "대각선이 직교하는 외접 사각형의 변의 길이 합",
    "category": "원의 성질",
    "tags": [
      "외접 사각형",
      "피타고라스 정리",
      "서술형"
    ],
    "content": "그림에서 $\\square\\mathrm{ABCD}$는 원 $\\mathrm{O}$에 외접하고 두 대각선 $\\overline{\\mathrm{AC}}$, $\\overline{\\mathrm{BD}}$가 서로 수직으로 만난다. $\\overline{\\mathrm{BC}}=14$, $\\overline{\\mathrm{CD}}=9$이고 $x, y$는 선분 $\\overline{\\mathrm{AB}}$와 $\\overline{\\mathrm{AD}}$의 길이(대응 순서 무관)일 때, $x + y$의 값을 구하여라. (6점)",
    "choices": [],
    "answer": "$23$",
    "solution": "$x=AB$, $y=AD$로 놓자.<br>원 $\\mathrm{O}$에 외접하는 사각형의 마주 보는 두 변의 길이의 합은 같으므로\n$$\\overline{\\mathrm{AB}} + \\overline{\\mathrm{CD}} = \\overline{\\mathrm{BC}} + \\overline{\\mathrm{AD}} \\implies x + 9 = 14 + y \\implies x - y = 5$$\n또한 두 대각선이 직교하므로 피타고라스 정리에 의해 $\\overline{\\mathrm{AB}}^2 + \\overline{\\mathrm{CD}}^2 = \\overline{\\mathrm{BC}}^2 + \\overline{\\mathrm{AD}}^2$이 성립한다.\n따라서\n$$x^2 + 9^2 = 14^2 + y^2 \\implies x^2 - y^2 = 196 - 81 = 115$$\n$(x - y)(x + y) = 115$에 $x - y = 5$를 대입하면 $5(x + y) = 115$, 즉 $x + y = 23$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_동산중_2학기_중간_중3_유사2_plans/q25-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "BC=14, CD=9로 수치를 변경해 외접 사각형 성질과 대각선 직교 성질을 연립하게 했다.",
    "primaryMethod": "외접 사각형 성질($x-y=5$)과 대각선 직교 피타고라스 성질($x^2-y^2=115$)을 합차 공식으로 연립한다.",
    "decisiveStep": "$(x-y)(x+y)=115$에 $x-y=5$를 대입해 $x+y$를 구하는 단계",
    "crossConceptKeys": [
      "CC_TANGENTIAL_QUADRILATERAL",
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_동산중_2학기_중간_중3_유사2/q25-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-071",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_LENGTH"
  }
];
