window.examTitle = "21_동산중_2학기_중간_중3_유사2";
window.examDisplayTitle = "2021 동산중 2학기 중간고사 중3 수학 유사2";
window.examMeta = {
  "stem": "21_동산중_2학기_중간_중3_유사2",
  "sourceArchiveFile": "original/middle/m3/2mid/21_동산중_2학기_중간_중3_수학.js",
  "examFolder": "2mid",
  "grade": "중3",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 25,
  "totalScore": 100.0,
  "ans_seq": [
    5,
    2,
    3,
    1,
    4,
    1,
    1,
    5,
    5,
    2,
    1,
    4,
    2,
    4,
    2,
    3,
    5,
    1,
    3,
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
    "conceptClusterKey": "y축 평행이동과 지나는 점 대입",
    "category": "이차함수와 그래프",
    "tags": [
      "평행이동",
      "y축 방향"
    ],
    "content": "이차함수 $y = -4x^2$의 그래프를 $y$축의 방향으로 $q$만큼 평행이동하면 점 $(3, -29)$를 지난다. $q$의 값을 구하면? (3점)",
    "choices": [
      "$-7$",
      "$-5$",
      "$0$",
      "$5$",
      "$7$"
    ],
    "answer": "⑤",
    "solution": "평행이동한 그래프의 식은 $y = -4x^2 + q$이다.\n이 그래프가 점 $(3, -29)$를 지나므로 대입하면\n$$-29 = -4 \\times 3^2 + q = -36 + q \\implies q = 7$$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "y=-4x^2과 점 (3, -29)로 수치를 교체했다.",
    "primaryMethod": "$y = -4x^2 + q$에 $(3, -29)$를 대입해 $q$를 푼다.",
    "decisiveStep": "$-29 = -36 + q$에서 $q = 7$을 구하는 단계",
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
    "conceptClusterKey": "y축 평행이동량과 꼭짓점 좌표의 합",
    "category": "이차함수와 그래프",
    "tags": [
      "평행이동",
      "꼭짓점"
    ],
    "content": "이차함수 $y = \\dfrac{2}{5}x^2$의 그래프를 $y$축의 방향으로 $a$만큼 평행이동하면 점 $(5, 7)$을 지나고 꼭짓점의 좌표는 $(b, c)$가 될 때, $a + b + c$의 값을 구하면? (4점)",
    "choices": [
      "$-9$",
      "$-6$",
      "$-3$",
      "$0$",
      "$3$"
    ],
    "answer": "②",
    "solution": "평행이동한 그래프의 식은 $y = \\dfrac{2}{5}x^2 + a$이다.\n점 $(5, 7)$을 대입하면 $7 = \\dfrac{2}{5} \\times 25 + a = 10 + a \\implies a = -3$이다.\n따라서 꼭짓점의 좌표는 $(0, -3)$이므로 $b = 0$, $c = -3$이다.\n그러므로 $a + b + c = -3 + 0 + (-3) = -6$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분수 계수 2/5와 점 (5, 7)로 수치를 교체했다.",
    "primaryMethod": "$y = \\frac{2}{5}x^2 + a$에 $(5, 7)$을 대입해 $a$를 구한 뒤 꼭짓점을 읽는다.",
    "decisiveStep": "$a=-3, b=0, c=-3$을 더하는 단계",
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
    "conceptClusterKey": "x축 방향 평행이동 식 구하기",
    "category": "이차함수와 그래프",
    "tags": [
      "평행이동",
      "x축 방향"
    ],
    "content": "이차함수 $y = -2(x-5)^2$의 그래프를 $x$축의 방향으로 $-8$만큼 평행이동한 이차함수의 식을 구하면? (3점)",
    "choices": [
      "$y = -2(x+8)^2$",
      "$y = -2(x+13)^2$",
      "$y = -2(x+3)^2$",
      "$y = -2(x-3)^2$",
      "$y = -2(x-13)^2$"
    ],
    "answer": "③",
    "solution": "$x$축의 방향으로 $-8$만큼 평행이동하면 $x$ 대신 $x - (-8) = x + 8$을 대입하므로\n$$y = -2\\{(x + 8) - 5\\}^2 = -2(x + 3)^2$$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음의 방향 평행이동(-8)과 음수 계수(-2)로 부호 처리를 확인한다.",
    "primaryMethod": "$x$ 자리에 $x + 8$을 대입하여 괄호 안을 정리한다.",
    "decisiveStep": "$(x+8)-5 = x+3$으로 정리하는 단계",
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
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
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
    "conceptClusterKey": "x축 평행이동 후 일치 조건으로 계수 구하기",
    "category": "이차함수와 그래프",
    "tags": [
      "평행이동",
      "일치 조건"
    ],
    "content": "이차함수 $y = a(x+4)^2$의 그래프를 $x$축의 방향으로 $p$만큼 평행이동한 그래프가 이차함수 $y = 5(x-3)^2$의 그래프와 일치할 때, $a + p$의 값은? (3점)",
    "choices": [
      "$12$",
      "$10$",
      "$8$",
      "$6$",
      "$4$"
    ],
    "answer": "①",
    "solution": "$y = a(x+4)^2$의 그래프를 $x$축의 방향으로 $p$만큼 평행이동한 식은 $y = a(x + 4 - p)^2$이다.\n이 식이 $y = 5(x-3)^2$과 일치하므로 $a = 5$이고, $4 - p = -3 \\implies p = 7$이다.\n따라서 $a + p = 5 + 7 = 12$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "양수 계수 a=5와 부호 반전된 꼭짓점으로 평행이동량 p=7을 구하게 했다.",
    "primaryMethod": "평행이동한 식 $a(x+4-p)^2$과 $5(x-3)^2$의 계수를 비교한다.",
    "decisiveStep": "$4 - p = -3$에서 $p = 7$을 구하는 단계",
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
    "conceptClusterKey": "x축·y축 동시 평행이동한 표준형 식",
    "category": "이차함수와 그래프",
    "tags": [
      "평행이동"
    ],
    "content": "이차함수 $y = -4(x+1)^2 - 3$의 그래프를 $x$축의 방향으로 $5$만큼, $y$축의 방향으로 $7$만큼 평행이동한 이차함수의 식은? (4점)",
    "choices": [
      "$y = -4(x-4)^2 - 10$",
      "$y = -4(x+4)^2 + 4$",
      "$y = -4(x-6)^2 + 4$",
      "$y = -4(x-4)^2 + 4$",
      "$y = -4(x+6)^2 + 4$"
    ],
    "answer": "④",
    "solution": "$x$ 대신 $x - 5$를 대입하고 상수항에 $7$을 더하면\n$$y = -4\\{(x - 5) + 1\\}^2 - 3 + 7 = -4(x - 4)^2 + 4$$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수 계수와 x+1, -3에서 (+5, +7) 평행이동으로 변경했다.",
    "primaryMethod": "$x$ 자리에 $x-5$를 대입하고 상수항에 $+7$을 더한다.",
    "decisiveStep": "$(x-5)+1 = x-4$, $-3+7 = 4$로 정리하는 단계",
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
    "conceptClusterKey": "꼭짓점과 원점을 지나는 이차함수 계수 합",
    "category": "이차함수와 그래프",
    "tags": [
      "표준형",
      "꼭짓점"
    ],
    "content": "원점을 지나는 이차함수 $y = a(x-p)^2 + q$의 그래프가 그림과 같고 꼭짓점의 좌표가 $(-4, 8)$일 때, $a + p + q$의 값은? (4점)",
    "choices": [
      "$\\dfrac{7}{2}$",
      "$\\dfrac{5}{2}$",
      "$\\dfrac{1}{2}$",
      "$-\\dfrac{7}{2}$",
      "$-\\dfrac{9}{2}$"
    ],
    "answer": "①",
    "solution": "꼭짓점의 좌표가 $(-4, 8)$이므로 $p = -4$, $q = 8$이고 식은 $y = a(x+4)^2 + 8$이다.\n이 그래프가 원점 $(0, 0)$을 지나므로 대입하면\n$$0 = a(0+4)^2 + 8 = 16a + 8 \\implies a = -\\dfrac{1}{2}$$\n따라서 $a + p + q = -\\dfrac{1}{2} + (-4) + 8 = \\dfrac{7}{2}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "piecewise-polynomial-spike-v1",
      "planPath": "21_동산중_2학기_중간_중3_유사2_plans/q06-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제2사분면 꼭짓점 (-4, 8)과 위로 볼록 개형으로 분수 계수 a=-1/2를 구하게 했다.",
    "primaryMethod": "꼭짓점 $(-4, 8)$을 표준형에 넣고 원점 $(0, 0)$을 대입해 $a$를 구한다.",
    "decisiveStep": "$a = -\\frac{1}{2}$을 구해 $a+p+q = \\frac{7}{2}$를 계산하는 단계",
    "crossConceptKeys": [
      "CC_QF_STANDARD_FORM"
    ],
    "conditionKeys": [
      "COND_NONE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_동산중_2학기_중간_중3_유사2/q06-problem.svg",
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "일반형을 표준형으로 변형하여 계수 합 구하기",
    "category": "이차함수와 그래프",
    "tags": [
      "표준형 변형",
      "완전제곱식"
    ],
    "content": "이차함수 $y = 2x^2 - 12x + 13$을 $y = a(x-p)^2 + q$의 꼴로 나타낼 때, $a + p + q$의 값은? (단, $a, p, q$는 상수) (4점)",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "①",
    "solution": "완전제곱식을 이용하여 변형하면\n$$y = 2(x^2 - 6x) + 13 = 2(x^2 - 6x + 9 - 9) + 13 = 2(x - 3)^2 - 18 + 13 = 2(x - 3)^2 - 5$$\n따라서 $a = 2$, $p = 3$, $q = -5$이므로 $a + p + q = 2 + 3 + (-5) = 0$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차항 계수 2가 있는 일반형으로 묶어내는 과정을 추가했다.",
    "primaryMethod": "$2$로 앞 두 항을 묶고 완전제곱식으로 변형한 뒤 $a, p, q$를 더한다.",
    "decisiveStep": "$2(x^2-6x+9-9)$에서 $-9$를 꺼낼 때 $2$를 곱해 $-18$로 처리하는 단계",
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "특정 사분면을 지나지 않도록 하는 이차항 계수 범위",
    "category": "이차함수와 그래프",
    "tags": [
      "사분면 조건",
      "y절편"
    ],
    "content": "이차함수 $y = a(x+3)^2 - 16$의 그래프가 제4사분면을 지나지 않을 때, 상수 $a$의 값의 범위는? (4점)",
    "choices": [
      "$a \\le \\dfrac{4}{3}$",
      "$a \\ge \\dfrac{4}{3}$",
      "$a \\ge -\\dfrac{16}{9}$",
      "$a \\le \\dfrac{16}{9}$",
      "$a \\ge \\dfrac{16}{9}$"
    ],
    "answer": "⑤",
    "solution": "제4사분면은 $x > 0$, $y < 0$인 영역이다.\n$a \\le 0$이면 $x > 0$일 때 항상 $y \\le -16 < 0$이므로 제4사분면을 지나게 된다. 따라서 $a > 0$이어야 한다.\n$a > 0$이고 꼭짓점이 $(-3, -16)$이므로, $x > 0$에서 $y < 0$인 점이 없으려면 $x = 0$일 때의 함숫값($y$절편)이 $0$ 이상이어야 한다.\n$$a(0 + 3)^2 - 16 = 9a - 16 \\ge 0 \\implies a \\ge \\dfrac{16}{9}$$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "꼭짓점을 제3사분면 (-3, -16)으로, 피해야 할 영역을 제4사분면으로 바꾸었다.",
    "primaryMethod": "아래로 볼록($a>0$) 조건과 $y$절편 $9a - 16 \\ge 0$ 조건을 결합한다.",
    "decisiveStep": "제4사분면($x>0, y<0$)을 피하려면 $y$절편이 $0$ 이상이어야 함을 세우는 단계",
    "crossConceptKeys": [
      "CC_QF_STANDARD_FORM"
    ],
    "conditionKeys": [
      "COND_QUADRANT_AVOID"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-053",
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
    "conceptClusterKey": "x절편과 볼록성으로 계수 부호 및 함숫값 판별",
    "category": "이차함수와 그래프",
    "tags": [
      "x절편",
      "계수 부호"
    ],
    "content": "이차함수 $y = ax^2 + bx + c$의 그래프는 그림과 같이 아래로 볼록하고 $x$축과 $x = -3$, $x = 1$에서 만난다. 다음 중 옳지 않은 것은? (4점)",
    "choices": [
      "$abc < 0$",
      "$9a - 3b + c = 0$",
      "$a > 0,\\ b > 0$",
      "$a + b + c = 0$",
      "$a - b + c > 0$"
    ],
    "answer": "⑤",
    "solution": "아래로 볼록하므로 $a > 0$이고, $x$축과 $x = -3, 1$에서 만나므로\n$$y = a(x + 3)(x - 1) = ax^2 + 2ax - 3a$$\n따라서 $b = 2a > 0$, $c = -3a < 0$이다.\n$abc = a(2a)(-3a) = -6a^3 < 0$ (참), $a > 0, b > 0$ (참),\n$x = 1$일 때 $a + b + c = 0$ (참), $x = -3$일 때 $9a - 3b + c = 0$ (참)이다.\n한편 $x = -1$일 때의 함숫값 $a - b + c$는 두 근 $-3$과 $1$ 사이에 있으므로 $a - b + c < 0$이다. 따라서 $a - b + c > 0$은 옳지 않다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "piecewise-polynomial-spike-v1",
      "planPath": "21_동산중_2학기_중간_중3_유사2_plans/q09-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "아래로 볼록과 x절편 -3, 1로 바꾸어 x=-1에서의 함숫값 부호를 판별하게 했다.",
    "primaryMethod": "식 $y = a(x+3)(x-1)$을 전개하고 $x = -1, 1, -3$에서의 함숫값 부호를 확인한다.",
    "decisiveStep": "$x = -1$이 두 근 $-3$과 $1$ 사이에 있으므로 $a-b+c < 0$임을 판별하는 단계",
    "crossConceptKeys": [
      "CC_QF_GENERAL_FORM"
    ],
    "conditionKeys": [
      "COND_NONE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_동산중_2학기_중간_중3_유사2/q09-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-048",
    "problemTypeKey": "PT_H1_QUADRATIC_RECONSTRUCTION",
    "templateKey": null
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
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "일반형 이차함수를 표준형으로 바꾸어 성질 판별",
    "category": "이차함수와 그래프",
    "tags": [
      "표준형 변형",
      "그래프 성질"
    ],
    "content": "이차함수 $y = 2x^2 - 8x + 3$의 그래프에 대한 설명으로 옳은 것은? (4점)",
    "choices": [
      "$y$축과 점 $(0, -5)$에서 만난다.",
      "$y = 2x^2$의 그래프를 $x$축의 방향으로 $2$만큼, $y$축의 방향으로 $-5$만큼 평행이동한 것이다.",
      "꼭짓점의 좌표는 $(-2, -5)$이다.",
      "$x > 2$의 범위에서는 $x$의 값이 증가하면 $y$의 값은 감소한다.",
      "축의 방정식은 $x = -2$이다."
    ],
    "answer": "②",
    "solution": "$y = 2x^2 - 8x + 3 = 2(x^2 - 4x + 4 - 4) + 3 = 2(x - 2)^2 - 5$이다.\n꼭짓점의 좌표는 $(2, -5)$, 축의 방정식은 $x = 2$, $y$축과의 교점은 $(0, 3)$이다.\n아래로 볼록하므로 $x > 2$일 때 $x$의 값이 증가하면 $y$의 값도 증가한다.\n따라서 $y = 2x^2$의 그래프를 $x$축의 방향으로 $2$만큼, $y$축의 방향으로 $-5$만큼 평행이동한 것이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "옳은 것 고르기로 전환하고 y=2x^2-8x+3의 성질을 점검하게 했다.",
    "primaryMethod": "표준형 $y = 2(x-2)^2 - 5$로 고친 뒤 꼭짓점, 축, 증감, 평행이동을 확인한다.",
    "decisiveStep": "평행이동량 $(+2, -5)$를 정확히 읽는 단계",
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
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "축의 방정식이 주어진 일반형의 일차항 계수",
    "category": "이차함수와 그래프",
    "tags": [
      "축의 방정식"
    ],
    "content": "이차함수 $y = -2x^2 + ax - 5$의 그래프의 축의 방정식이 $x = 3$일 때, 상수 $a$의 값은? (4점)",
    "choices": [
      "$12$",
      "$6$",
      "$0$",
      "$-6$",
      "$-12$"
    ],
    "answer": "①",
    "solution": "이차함수 $y = -2x^2 + ax - 5$의 그래프의 축의 방정식은\n$$x = -\\dfrac{a}{2 \\times (-2)} = \\dfrac{a}{4}$$\n축의 방정식이 $x = 3$이므로 $\\dfrac{a}{4} = 3 \\implies a = 12$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수 이차항 계수와 양수 축 x=3으로 부호 실수를 점검하게 했다.",
    "primaryMethod": "축의 방정식 공식 $x = -\\frac{b}{2a}$에 대입해 $a$를 구한다.",
    "decisiveStep": "$-\\frac{a}{2(-2)} = \\frac{a}{4}$의 부호를 정확히 처리하는 단계",
    "crossConceptKeys": [
      "CC_QF_GENERAL_FORM"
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
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "꼭짓점이 같은 두 일반형 이차함수의 계수 합",
    "category": "이차함수와 그래프",
    "tags": [
      "꼭짓점 일치",
      "일반형 전개"
    ],
    "content": "이차함수 $y = 3x^2 - 12x + 7$의 그래프와 이차함수 $y = \\dfrac{1}{2}x^2 + px + q$의 그래프의 꼭짓점이 같을 때, $p + q$의 값은? (4점)",
    "choices": [
      "$5$",
      "$3$",
      "$-1$",
      "$-5$",
      "$-7$"
    ],
    "answer": "④",
    "solution": "$y = 3x^2 - 12x + 7 = 3(x^2 - 4x + 4 - 4) + 7 = 3(x - 2)^2 - 5$이므로 꼭짓점의 좌표는 $(2, -5)$이다.\n두 번째 이차함수도 꼭짓점이 $(2, -5)$이고 $x^2$의 계수가 $\\dfrac{1}{2}$이므로\n$$y = \\dfrac{1}{2}(x - 2)^2 - 5 = \\dfrac{1}{2}(x^2 - 4x + 4) - 5 = \\dfrac{1}{2}x^2 - 2x - 3$$\n따라서 $p = -2$, $q = -3$이므로 $p + q = -2 + (-3) = -5$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 그래프 모두 아래로 볼록하고 분수 계수 1/2를 전개해 p+q=-5를 구하게 했다.",
    "primaryMethod": "첫째 식에서 꼭짓점 $(2, -5)$를 구하고 $\\frac{1}{2}(x-2)^2 - 5$를 전개해 $p, q$를 찾는다.",
    "decisiveStep": "$\\frac{1}{2}(4) - 5 = -3$으로 상수항 $q$를 구하는 단계",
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
    "conceptClusterKey": "닮은 직각삼각형에서 사인 값 구하기",
    "category": "삼각비",
    "tags": [
      "직각삼각형 닮음",
      "7-24-25"
    ],
    "content": "그림과 같이 $\\angle\\mathrm{A} = 90^\\circ$인 직각삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{AB}} = 7$, $\\overline{\\mathrm{AC}} = 24$이다. 점 $\\mathrm{D}$는 선분 $\\mathrm{AB}$ 위에, 점 $\\mathrm{E}$는 선분 $\\mathrm{BC}$ 위에 있고 $\\overline{\\mathrm{DE}} \\perp \\overline{\\mathrm{BC}}$이다. $\\angle\\mathrm{BDE} = x$일 때, $25\\sin x$의 값은? (3점)",
    "choices": [
      "$5$",
      "$7$",
      "$14$",
      "$17$",
      "$24$"
    ],
    "answer": "②",
    "solution": "직각삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{BC}} = \\sqrt{7^2 + 24^2} = \\sqrt{625} = 25$이다.\n$\\triangle\\mathrm{BDE} \\sim \\triangle\\mathrm{BCA}$ ($\\mathrm{AA}$ 닮음)이므로 $\\angle\\mathrm{BDE} = \\angle\\mathrm{C} = x$이다.\n따라서 $\\sin x = \\sin C = \\dfrac{\\overline{\\mathrm{AB}}}{\\overline{\\mathrm{BC}}} = \\dfrac{7}{25}$이므로 $25\\sin x = 7$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_동산중_2학기_중간_중3_유사2_plans/q13-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "7-24-25 삼각형으로 바꾸고 cos x 대신 sin x를 묻도록 변경했다.",
    "primaryMethod": "$\\triangle\\mathrm{BDE} \\sim \\triangle\\mathrm{BCA}$에서 $x = \\angle\\mathrm{C}$를 확인해 $\\sin C$를 구한다.",
    "decisiveStep": "$\\sin x = \\sin C = \\frac{7}{25}$임을 구하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_DEFINITION",
      "CC_SIMILARITY"
    ],
    "conditionKeys": [
      "COND_RIGHT_TRIANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_동산중_2학기_중간_중3_유사2/q13-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-056",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_BASIC_RELATION"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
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
    "conceptClusterKey": "직각이등변삼각형의 사등분점과 탄젠트",
    "category": "삼각비",
    "tags": [
      "직각이등변삼각형",
      "탄젠트"
    ],
    "content": "$\\angle\\mathrm{C} = 90^\\circ$이고 $\\overline{\\mathrm{AC}} = \\overline{\\mathrm{BC}}$인 직각이등변삼각형 $\\mathrm{ABC}$에서 변 $\\mathrm{AC}$의 사등분점 중 점 $\\mathrm{C}$에 가장 가까운 점을 $\\mathrm{D}$라 하고, $\\angle\\mathrm{DBC} = x$라 할 때, $\\tan x$의 값은? (3점)",
    "choices": [
      "$\\dfrac{3}{4}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{1}{3}$",
      "$\\dfrac{1}{4}$",
      "$\\dfrac{\\sqrt{17}}{17}$"
    ],
    "answer": "④",
    "solution": "점 $\\mathrm{D}$는 변 $\\mathrm{AC}$의 사등분점 중 $\\mathrm{C}$에 가장 가까운 점이므로 $\\overline{\\mathrm{CD}} = \\dfrac{1}{4}\\overline{\\mathrm{AC}} = \\dfrac{1}{4}\\overline{\\mathrm{BC}}$이다.\n따라서 직각삼각형 $\\mathrm{DBC}$에서 $\\tan x = \\dfrac{\\overline{\\mathrm{CD}}}{\\overline{\\mathrm{BC}}} = \\dfrac{1}{4}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사등분점으로 변경해 변의 비 1/4을 구하게 했다.",
    "primaryMethod": "$\\overline{\\mathrm{CD}} = \\frac{1}{4}\\overline{\\mathrm{BC}}$를 $\\tan x$의 정의에 대입한다.",
    "decisiveStep": "사등분점 조건에서 $\\overline{\\mathrm{CD}} : \\overline{\\mathrm{BC}} = 1 : 4$를 읽어내는 단계",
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
    "conceptClusterKey": "0°·90° 포함 특수각 삼각비의 계수 결합 계산",
    "category": "삼각비",
    "tags": [
      "특수각의 삼각비",
      "계산"
    ],
    "content": "$4\\cos 60^\\circ + 3\\sin 90^\\circ - \\tan 0^\\circ$의 값을 구하면? (3점)",
    "choices": [
      "$6$",
      "$5$",
      "$4$",
      "$3$",
      "$2$"
    ],
    "answer": "②",
    "solution": "$\\cos 60^\\circ = \\dfrac{1}{2}$, $\\sin 90^\\circ = 1$, $\\tan 0^\\circ = 0$이므로\n$$4 \\times \\dfrac{1}{2} + 3 \\times 1 - 0 = 2 + 3 = 5$$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "60°·90°·0°의 새로운 선형 결합식으로 계산하게 했다.",
    "primaryMethod": "특수각 삼각비 값을 대입해 사칙연산한다.",
    "decisiveStep": "$\\cos 60^\\circ=\\frac{1}{2}, \\sin 90^\\circ=1, \\tan 0^\\circ=0$을 대입하는 단계",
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
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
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
    "conceptClusterKey": "단위 사분원에서 삼각비 선분 대응 중 옳은 것 찾기",
    "category": "삼각비",
    "tags": [
      "사분원",
      "삼각비의 뜻"
    ],
    "content": "그림과 같이 중심이 $\\mathrm{O}$이고 반지름의 길이가 $1$인 사분원에서 점 $\\mathrm{P}$는 호 위에 있다. $\\mathrm{H}$는 점 $\\mathrm{P}$에서 사분원의 반지름에 내린 수선의 발이고 $\\angle\\mathrm{POH} = x$ ($0^\\circ < x < 90^\\circ$)일 때, 다음 중 항상 옳은 것은? (3점)",
    "choices": [
      "$\\sin x = \\overline{\\mathrm{OH}}$",
      "$\\tan x = \\dfrac{\\overline{\\mathrm{OH}}}{\\overline{\\mathrm{PH}}}$",
      "$\\cos x = \\overline{\\mathrm{OH}}$",
      "$\\sin x = \\overline{\\mathrm{OP}}$",
      "$\\cos x = \\overline{\\mathrm{PH}}$"
    ],
    "answer": "③",
    "solution": "반지름 $\\overline{\\mathrm{OP}} = 1$이므로 직각삼각형 $\\mathrm{OPH}$에서\n$\\sin x = \\overline{\\mathrm{PH}}$, $\\cos x = \\overline{\\mathrm{OH}}$, $\\tan x = \\dfrac{\\overline{\\mathrm{PH}}}{\\overline{\\mathrm{OH}}}$이다.\n따라서 옳은 것은 $\\cos x = \\overline{\\mathrm{OH}}$이다.<br>①, ②, ⑤는 $x=45^\\circ$일 때만 성립하며 ④는 예각에서 성립하지 않는다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_동산중_2학기_중간_중3_유사2_plans/q16-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "옳은 것 고르기로 질문 목표를 반전시켜 정확한 선분 대응을 확인한다.",
    "primaryMethod": "빗변 $\\overline{\\mathrm{OP}}=1$을 기준으로 밑변·대변의 비를 확인한다.",
    "decisiveStep": "$\\cos x = \\frac{\\overline{\\mathrm{OH}}}{\\overline{\\mathrm{OP}}} = \\overline{\\mathrm{OH}}$를 고르는 단계",
    "crossConceptKeys": [
      "CC_TRIG_QUADRANT"
    ],
    "conditionKeys": [
      "COND_RADIUS_1"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_동산중_2학기_중간_중3_유사2/q16-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-055",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_BASIC_RELATION"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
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
    "conceptClusterKey": "삼각비의 표를 이용해 밑변 BC의 길이 구하기",
    "category": "삼각비",
    "tags": [
      "삼각비의 표",
      "변의 길이"
    ],
    "content": "직각삼각형 $\\mathrm{ABC}$에서 $\\angle\\mathrm{C} = 90^\\circ$, $\\overline{\\mathrm{AB}} = 100$, $\\angle\\mathrm{B} = 71^\\circ$이다. 다음 삼각비의 표를 이용하여 $\\overline{\\mathrm{BC}}$의 길이의 근삿값을 구하면? (3점)<br>$$\\begin{array}{|c|c|c|c|} \\hline \\text{각도} & \\sin & \\cos & \\tan \\\\ \\hline 69^\\circ & 0.9336 & 0.3584 & 2.6051 \\\\ \\hline 70^\\circ & 0.9397 & 0.3420 & 2.7475 \\\\ \\hline 71^\\circ & 0.9455 & 0.3256 & 2.9042 \\\\ \\hline \\end{array}$$",
    "choices": [
      "$94.55$",
      "$93.97$",
      "$35.84$",
      "$34.20$",
      "$32.56$"
    ],
    "answer": "⑤",
    "solution": "직각삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{BC}} = \\overline{\\mathrm{AB}} \\cos 71^\\circ$이므로 표에서 $\\cos 71^\\circ \\approx 0.3256$을 대입하면\n$$\\overline{\\mathrm{BC}} \\approx 100 \\times 0.3256 = 32.56$$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각도 71°와 밑변 BC로 바꾸어 sin 대신 cos 값을 표에서 읽게 했다.",
    "primaryMethod": "$\\overline{\\mathrm{BC}} = 100 \\cos 71^\\circ$에 표의 $\\cos 71^\\circ$ 값을 대입한다.",
    "decisiveStep": "대변이 아닌 밑변이므로 $\\cos 71^\\circ = 0.3256$을 선택하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_TABLE"
    ],
    "conditionKeys": [
      "COND_RIGHT_TRIANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-059",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": "TPL_TRIG_APPLICATION_DIRECT_MEASURE"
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
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "탄젠트 비율과 한 변으로 빗변 길이 구하기",
    "category": "삼각비",
    "tags": [
      "삼각비와 변의 길이",
      "피타고라스 정리"
    ],
    "content": "$\\angle\\mathrm{C} = 90^\\circ$인 직각삼각형 $\\mathrm{ABC}$에서 $\\tan B = \\dfrac{4}{5}$이다. $\\overline{\\mathrm{BC}} = 10\\text{ cm}$일 때, $\\overline{\\mathrm{AB}}$의 길이는? (4점)",
    "choices": [
      "$2\\sqrt{41}\\text{ cm}$",
      "$4\\sqrt{10}\\text{ cm}$",
      "$2\\sqrt{39}\\text{ cm}$",
      "$12\\text{ cm}$",
      "$10\\text{ cm}$"
    ],
    "answer": "①",
    "solution": "$\\tan B = \\dfrac{\\overline{\\mathrm{AC}}}{\\overline{\\mathrm{BC}}} = \\dfrac{\\overline{\\mathrm{AC}}}{10} = \\dfrac{4}{5} \\implies \\overline{\\mathrm{AC}} = 8\\text{ (cm)}$\n피타고라스 정리에 의해 $\\overline{\\mathrm{AB}} = \\sqrt{8^2 + 10^2} = \\sqrt{164} = 2\\sqrt{41}\\text{ cm}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "tan B=4/5, BC=10으로 수치를 변경해 2√41을 구하게 했다.",
    "primaryMethod": "$\\tan B = \\frac{4}{5}$에서 $\\overline{\\mathrm{AC}}=8$을 구한 뒤 피타고라스 정리를 적용한다.",
    "decisiveStep": "$\\sqrt{8^2 + 10^2} = \\sqrt{164} = 2\\sqrt{41}$로 간단히 하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_DEFINITION",
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_RIGHT_TRIANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-059",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": "TPL_TRIG_APPLICATION_DIRECT_MEASURE"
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
    "conceptClusterKey": "외각 120°와 이등변삼각형을 이용한 높이 구하기",
    "category": "삼각비",
    "tags": [
      "이등변삼각형",
      "특수각 삼각비"
    ],
    "content": "그림과 같이 $\\angle\\mathrm{C} = 90^\\circ$인 직각삼각형 $\\mathrm{ABC}$에서 점 $\\mathrm{D}$는 선분 $\\mathrm{BC}$ 위에 있다. $\\overline{\\mathrm{BD}} = 16\\text{ cm}$, $\\angle\\mathrm{B} = 30^\\circ$, $\\angle\\mathrm{ADB} = 120^\\circ$일 때, $\\overline{\\mathrm{AC}}$의 길이는? (4점)",
    "choices": [
      "$8\\text{ cm}$",
      "$8\\sqrt{2}\\text{ cm}$",
      "$8\\sqrt{3}\\text{ cm}$",
      "$16\\text{ cm}$",
      "$16\\sqrt{3}\\text{ cm}$"
    ],
    "answer": "③",
    "solution": "$\\triangle\\mathrm{ABD}$에서 $\\angle\\mathrm{BAD} = 180^\\circ - (30^\\circ + 120^\\circ) = 30^\\circ = \\angle\\mathrm{B}$이므로 $\\overline{\\mathrm{AD}} = \\overline{\\mathrm{BD}} = 16\\text{ cm}$이다.\n$\\angle\\mathrm{ADC} = 180^\\circ - 120^\\circ = 60^\\circ$이므로 직각삼각형 $\\mathrm{ACD}$에서\n$$\\overline{\\mathrm{AC}} = 16 \\sin 60^\\circ = 16 \\times \\dfrac{\\sqrt{3}}{2} = 8\\sqrt{3}\\text{ (cm)}$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_동산중_2학기_중간_중3_유사2_plans/q19-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "BD=16cm로 수치를 변경해 AC=8√3 cm를 구하게 했다.",
    "primaryMethod": "$\\triangle\\mathrm{ABD}$가 이등변삼각형임을 파악해 $\\overline{\\mathrm{AD}}=16$을 구한 뒤 $\\sin 60^\\circ$를 곱한다.",
    "decisiveStep": "$\\angle\\mathrm{BAD}=30^\\circ$로 $\\overline{\\mathrm{AD}}=\\overline{\\mathrm{BD}}=16$을 얻는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_동산중_2학기_중간_중3_유사2/q19-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-065",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": "TPL_TRIG_APPLICATION_CHAINED_MEASURE"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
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
    "conceptClusterKey": "내각의 이등분선 비와 30° 직각삼각형 변의 길이",
    "category": "삼각비",
    "tags": [
      "각의 이등분선",
      "특수각"
    ],
    "content": "$\\triangle\\mathrm{ABC}$에서 $\\angle\\mathrm{C} = 90^\\circ$, $\\angle\\mathrm{B} = 30^\\circ$, $\\overline{\\mathrm{AB}} = 18$이고, $\\angle\\mathrm{A}$의 이등분선이 $\\overline{\\mathrm{BC}}$와 만나는 점을 $\\mathrm{D}$라 할 때, $\\overline{\\mathrm{CD}}$의 길이는? (4점)",
    "choices": [
      "$2\\sqrt{3}$",
      "$3\\sqrt{3}$",
      "$4\\sqrt{3}$",
      "$5\\sqrt{3}$",
      "$6\\sqrt{3}$"
    ],
    "answer": "②",
    "solution": "직각삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{AC}} = 18 \\sin 30^\\circ = 9$, $\\overline{\\mathrm{BC}} = 18 \\cos 30^\\circ = 9\\sqrt{3}$이다.\n$\\overline{\\mathrm{AD}}$가 $\\angle\\mathrm{A}$의 이등분선이므로 $\\overline{\\mathrm{BD}} : \\overline{\\mathrm{DC}} = \\overline{\\mathrm{AB}} : \\overline{\\mathrm{AC}} = 18 : 9 = 2 : 1$이다.\n따라서 $\\overline{\\mathrm{CD}} = \\dfrac{1}{3}\\overline{\\mathrm{BC}} = \\dfrac{1}{3} \\times 9\\sqrt{3} = 3\\sqrt{3}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "AB=18로 바꾸고 BD 대신 CD의 길이를 구하도록 목표를 전환했다.",
    "primaryMethod": "삼각비로 $\\overline{\\mathrm{AC}}=9, \\overline{\\mathrm{BC}}=9\\sqrt{3}$을 구한 뒤 각의 이등분선 비 $2:1$을 적용한다.",
    "decisiveStep": "$\\overline{\\mathrm{CD}} = \\frac{1}{3}\\overline{\\mathrm{BC}} = 3\\sqrt{3}$을 계산하는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-059",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": "TPL_TRIG_APPLICATION_DIRECT_MEASURE"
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
    "conceptClusterKey": "둔각 135°가 주어진 마름모의 넓이",
    "category": "삼각비",
    "tags": [
      "마름모 넓이",
      "둔각 삼각비"
    ],
    "content": "네 변의 길이가 모두 $8\\sqrt{2}$인 마름모 $\\mathrm{ABCD}$의 한 내각의 크기가 $135^\\circ$일 때, 이 마름모의 넓이는? (4점)",
    "choices": [
      "$32\\sqrt{2}$",
      "$64$",
      "$64\\sqrt{2}$",
      "$64\\sqrt{3}$",
      "$128$"
    ],
    "answer": "③",
    "solution": "마름모의 넓이 공식에 의해\n$$(8\\sqrt{2}) \\times (8\\sqrt{2}) \\times \\sin(180^\\circ - 135^\\circ) = 128 \\times \\sin 45^\\circ = 128 \\times \\dfrac{\\sqrt{2}}{2} = 64\\sqrt{2}$$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "한 변 8√2, 내각을 둔각 135°로 바꾸어 마름모 넓이를 구하게 했다.",
    "primaryMethod": "둔각 평행사변형 넓이 공식 $a^2 \\sin(180^\\circ - \\theta)$를 적용한다.",
    "decisiveStep": "$(8\\sqrt{2})^2 = 128$에 $\\sin 45^\\circ = \\frac{\\sqrt{2}}{2}$를 곱하는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES",
      "CC_TRIG_TRIANGLE_AREA"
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
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "정사각형 내부 두 중점이 만드는 삼각형의 사인 값 역산",
    "category": "삼각비",
    "tags": [
      "정사각형",
      "여사건 넓이",
      "삼각비 넓이"
    ],
    "content": "그림과 같이 한 변의 길이가 $6$인 정사각형 $\\mathrm{ABCD}$에서 점 $\\mathrm{E}$는 선분 $\\mathrm{AD}$의 중점이고, 점 $\\mathrm{F}$는 선분 $\\mathrm{CD}$의 중점이다. $\\angle\\mathrm{EBF} = x$일 때, $\\sin x$의 값은? (4점)",
    "choices": [
      "$\\dfrac{3\\sqrt{5}}{5}$",
      "$\\dfrac{4}{5}$",
      "$\\dfrac{\\sqrt{2}}{2}$",
      "$\\dfrac{3}{5}$",
      "$\\dfrac{2}{5}$"
    ],
    "answer": "④",
    "solution": "정사각형의 한 변의 길이가 $6$이므로 $\\overline{\\mathrm{AE}} = \\overline{\\mathrm{ED}} = \\overline{\\mathrm{CF}} = \\overline{\\mathrm{FD}} = 3$이다.\n직각삼각형 $\\mathrm{ABE}$와 $\\mathrm{CBF}$에서 $\\overline{\\mathrm{BE}} = \\overline{\\mathrm{BF}} = \\sqrt{6^2 + 3^2} = \\sqrt{45} = 3\\sqrt{5}$이다.\n$\\triangle\\mathrm{EBF}$의 넓이는 정사각형에서 세 직각삼각형의 넓이를 뺀 것과 같으므로\n$$\\triangle\\mathrm{EBF} = 6^2 - \\left(\\dfrac{1}{2}\\cdot 6\\cdot 3 + \\dfrac{1}{2}\\cdot 6\\cdot 3 + \\dfrac{1}{2}\\cdot 3\\cdot 3\\right) = 36 - \\left(9 + 9 + \\dfrac{9}{2}\\right) = \\dfrac{27}{2}$$\n한편 $\\triangle\\mathrm{EBF} = \\dfrac{1}{2} \\cdot \\overline{\\mathrm{BE}} \\cdot \\overline{\\mathrm{BF}} \\sin x = \\dfrac{1}{2} \\times 3\\sqrt{5} \\times 3\\sqrt{5} \\times \\sin x = \\dfrac{45}{2}\\sin x$이므로\n$$\\dfrac{45}{2}\\sin x = \\dfrac{27}{2} \\implies \\sin x = \\dfrac{27}{45} = \\dfrac{3}{5}$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_동산중_2학기_중간_중3_유사2_plans/q22-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 점 모두 중점으로 바꾸어 넓이 역산으로 유리수 sin x = 3/5를 도출하게 했다.",
    "primaryMethod": "피타고라스 정리로 $\\overline{\\mathrm{BE}}=\\overline{\\mathrm{BF}}=3\\sqrt{5}$를 구하고 여사건 넓이 $\\frac{27}{2}$과 $\\frac{45}{2}\\sin x$를 등치시킨다.",
    "decisiveStep": "$\\frac{45}{2}\\sin x = \\frac{27}{2}$에서 $\\sin x = \\frac{3}{5}$을 구하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_TRIANGLE_AREA",
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_동산중_2학기_중간_중3_유사2/q22-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-062",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": null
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "이차함수의 y절편과 꼭짓점이 만드는 사다리꼴 넓이",
    "category": "이차함수와 그래프",
    "tags": [
      "서술형",
      "표준형 변형",
      "사다리꼴 넓이"
    ],
    "content": "【서답형 1】 이차함수 $y = -\\dfrac{1}{3}x^2 + 4x + 3$의 그래프에서 $y$축과의 교점을 $\\mathrm{A}$, 꼭짓점을 $\\mathrm{B}$, 점 $\\mathrm{B}$에서 $x$축에 내린 수선의 발을 $\\mathrm{C}$라 할 때, $\\square\\mathrm{OABC}$의 넓이를 구하여라. (단, 점 $\\mathrm{O}$는 원점) (7점)",
    "choices": [],
    "answer": "$54$",
    "solution": "$x = 0$을 대입하면 $y = 3$이므로 $\\mathrm{A}(0, 3)$이다.\n주어진 식을 표준형으로 변형하면\n$$y = -\\dfrac{1}{3}(x^2 - 12x) + 3 = -\\dfrac{1}{3}(x - 6)^2 + 12 + 3 = -\\dfrac{1}{3}(x - 6)^2 + 15$$\n따라서 꼭짓점은 $\\mathrm{B}(6, 15)$이고, $\\mathrm{C}(6, 0)$이다.\n$\\square\\mathrm{OABC}$는 $\\overline{\\mathrm{OA}} \\parallel \\overline{\\mathrm{BC}}$인 사다리꼴이므로 넓이는\n$$\\dfrac{1}{2} \\times (3 + 15) \\times 6 = 54$$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분모 3인 일반형으로 바꾸어 꼭짓점 (6, 15)와 사다리꼴 넓이 54를 구하게 했다.",
    "primaryMethod": "$y$절편과 완전제곱식으로 꼭짓점 $\\mathrm{B}(6, 15)$를 구해 사다리꼴 넓이 공식에 대입한다.",
    "decisiveStep": "$-\\frac{1}{3}(x^2-12x)$에서 $+12$가 밖으로 나와 $q=15$가 되는 단계",
    "crossConceptKeys": [
      "CC_QF_GENERAL_FORM",
      "CC_QF_STANDARD_FORM"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-050",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 24,
    "sourceQid": "24",
    "sourceQuestionNo": "24",
    "displayNo": "서답형 2",
    "sourceOrdinal": 24,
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
    "conceptClusterKey": "겹쳐진 두 직각삼각형에서 피타고라스 정리 연속 적용",
    "category": "삼각비",
    "tags": [
      "서술형",
      "피타고라스 정리",
      "코사인"
    ],
    "content": "【서답형 2】 그림과 같은 $\\angle\\mathrm{C} = 90^\\circ$인 직각삼각형 $\\mathrm{ABC}$에서 점 $\\mathrm{D}$는 선분 $\\mathrm{BC}$ 위에 있다. $\\overline{\\mathrm{AB}} = 12$, $\\overline{\\mathrm{AD}} = 5$, $\\overline{\\mathrm{CD}} = 3$일 때, $\\cos B$의 값을 구하여라. (6점)",
    "choices": [],
    "answer": "$\\dfrac{2\\sqrt{2}}{3}$",
    "solution": "직각삼각형 $\\mathrm{ACD}$에서 $\\overline{\\mathrm{AC}} = \\sqrt{5^2 - 3^2} = \\sqrt{25 - 9} = 4$이다.\n직각삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{BC}} = \\sqrt{12^2 - 4^2} = \\sqrt{144 - 16} = \\sqrt{128} = 8\\sqrt{2}$이다.\n따라서 $\\cos B = \\dfrac{\\overline{\\mathrm{BC}}}{\\overline{\\mathrm{AB}}} = \\dfrac{8\\sqrt{2}}{12} = \\dfrac{2\\sqrt{2}}{3}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_동산중_2학기_중간_중3_유사2_plans/q24-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "AB=12로 변경해 BC=8√2와 cos B = 2√2/3을 구하게 했다.",
    "primaryMethod": "$\\triangle\\mathrm{ACD}$에서 $\\overline{\\mathrm{AC}}=4$를 구한 뒤 $\\triangle\\mathrm{ABC}$에서 $\\overline{\\mathrm{BC}}=8\\sqrt{2}$를 구해 $\\cos B$를 계산한다.",
    "decisiveStep": "$\\sqrt{12^2 - 4^2} = 8\\sqrt{2}$를 구해 $\\frac{8\\sqrt{2}}{12} = \\frac{2\\sqrt{2}}{3}$으로 약분하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_DEFINITION",
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_RIGHT_TRIANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_동산중_2학기_중간_중3_유사2/q24-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-059",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": "TPL_TRIG_APPLICATION_DIRECT_MEASURE"
  },
  {
    "id": 25,
    "sourceQid": "25",
    "sourceQuestionNo": "25",
    "displayNo": "서답형 3",
    "sourceOrdinal": 25,
    "points": 7.0,
    "score": 7.0,
    "questionType": "서답형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "둔각 120° 삼각형에서 연장선 수선과 피타고라스 정리",
    "category": "삼각비",
    "tags": [
      "서술형",
      "둔각삼각형",
      "수선 보조선",
      "피타고라스 정리"
    ],
    "content": "【서답형 3】 삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{AB}} = 6$, $\\overline{\\mathrm{AC}} = 10$, $\\angle\\mathrm{A} = 120^\\circ$일 때, $\\overline{\\mathrm{BC}}$의 길이를 구하여라. (7점)",
    "choices": [],
    "answer": "$14$",
    "solution": "꼭짓점 $\\mathrm{C}$에서 직선 $\\mathrm{AB}$의 연장선에 내린 수선의 발을 $\\mathrm{H}$라 하자.\n$\\angle\\mathrm{CAH} = 180^\\circ - 120^\\circ = 60^\\circ$이므로 직각삼각형 $\\mathrm{ACH}$에서\n$$\\overline{\\mathrm{AH}} = 10 \\cos 60^\\circ = 5, \\quad \\overline{\\mathrm{CH}} = 10 \\sin 60^\\circ = 5\\sqrt{3}$$\n$\\overline{\\mathrm{BH}} = \\overline{\\mathrm{AB}} + \\overline{\\mathrm{AH}} = 6 + 5 = 11$이므로 직각삼각형 $\\mathrm{BCH}$에서\n$$\\overline{\\mathrm{BC}} = \\sqrt{11^2 + (5\\sqrt{3})^2} = \\sqrt{121 + 75} = \\sqrt{196} = 14$$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "끼인각을 둔각 120°로 바꾸어 연장선 위 수선과 피타고라스 정리를 적용하게 했다.",
    "primaryMethod": "둔각의 외각 $60^\\circ$를 이용해 연장선에 수선 $\\overline{\\mathrm{CH}}$를 내려 $\\overline{\\mathrm{BH}}=11$을 구한 뒤 피타고라스 정리를 쓴다.",
    "decisiveStep": "$\\overline{\\mathrm{BH}} = 6 + 5 = 11$을 구해 $\\sqrt{121 + 75} = 14$를 계산하는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES",
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-066",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": "TPL_TRIG_APPLICATION_CHAINED_MEASURE"
  }
];
