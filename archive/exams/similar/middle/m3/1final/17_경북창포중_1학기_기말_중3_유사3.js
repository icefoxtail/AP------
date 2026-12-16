window.examTitle = "17_경북창포중_1학기_기말_중3_유사3";
window.examDisplayTitle = "2017 경북창포중 1학기 기말고사 중3 수학 유사3";
window.examMeta = {
  "stem": "17_경북창포중_1학기_기말_중3_유사3",
  "sourceArchiveFile": "original/middle/m3/1final/17_경북창포중_1학기_기말_중3_수학.js",
  "examFolder": "1final",
  "grade": "중3",
  "curriculum": "2009",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 3,
  "questionCount": 25,
  "totalScore": 100,
  "ans_seq": [
    2,
    3,
    2,
    5,
    3,
    4,
    5,
    2,
    5,
    1,
    1,
    4,
    4,
    3,
    3,
    5,
    4,
    2,
    1,
    1
  ]
};
window.questionBank = [
  {
    "id": 1,
    "sourceQid": "17_경북창포중_1학기_기말_중3_수학_Q01",
    "sourceQuestionNo": 1,
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "객관식",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "conceptClusterKey": "똑같이 나누어 주는 이차방정식 활용",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "활용",
      "자연수 조건"
    ],
    "content": "어느 동아리 모임에서 초콜릿 $108$개를 회원들에게 남김없이 똑같이 나누어 주려고 한다. 한 사람이 받는 초콜릿의 개수가 동아리 회원 수보다 $3$만큼 크다고 할 때, 동아리 회원 수와 한 사람이 받는 초콜릿의 개수의 합은? [4.0점]",
    "choices": [
      "$18$",
      "$21$",
      "$22$",
      "$23$",
      "$24$"
    ],
    "answer": "②",
    "solution": "동아리 회원 수를 $x$명이라 하면 한 사람이 받는 초콜릿의 개수는 $(x + 3)$개이다.\n$x(x + 3) = 108 \\implies x^2 + 3x - 108 = 0 \\implies (x + 12)(x - 9) = 0$\n$x > 0$이므로 $x = 9$이다.\n따라서 동아리 회원 수는 $9$명, 한 사람이 받는 초콜릿의 개수는 $12$개이므로 합은 $9 + 12 = 21$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": 0.94,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "자연수 조건에서 곱이 108이고 차가 3인 두 수 구하기",
    "primaryMethod": "이차방정식 세우기",
    "decisiveStep": "x(x+3)=108 풀기",
    "crossConceptKeys": [
      "이차방정식 활용",
      "분배"
    ],
    "conditionKeys": [
      "합 구하기"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-042",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 2,
    "sourceQid": "17_경북창포중_1학기_기말_중3_수학_Q02",
    "sourceQuestionNo": 2,
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "객관식",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "conceptClusterKey": "변의 길이가 변하는 직사각형의 넓이",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "도형의 활용",
      "넓이"
    ],
    "content": "그림과 같이 가로와 세로의 길이가 각각 $12\\text{ cm}$, $10\\text{ cm}$인 직사각형 $\\text{ABCD}$가 있다. 가로의 길이는 매초 $2\\text{ cm}$씩 늘어나고 세로의 길이는 매초 $1\\text{ cm}$씩 줄어들 때, 직사각형의 넓이가 처음 넓이보다 $8\\text{ cm}^2$만큼 커지는 것은 몇 초 후인가? (단, 시간은 $10$초 미만이다.) [4.0점]",
    "choices": [
      "$0$초",
      "$1$초",
      "$2$초",
      "$3$초",
      "$4$초"
    ],
    "answer": "③",
    "solution": "$t$초 후의 가로의 길이는 $(12 + 2t)\\text{ cm}$, 세로의 길이는 $(10 - t)\\text{ cm}$이다.\n처음 직사각형의 넓이는 $12 \\times 10 = 120(\\text{cm}^2)$이므로\n$(12 + 2t)(10 - t) = 120 + 8 = 128$\n$120 + 8t - 2t^2 = 128 \\implies 2t^2 - 8t + 8 = 0 \\implies (t - 2)^2 = 0$\n따라서 $t = 2$초 후이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "17_경북창포중_1학기_기말_중3_유사3_plans/q02-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": 0.92,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "시간 t에 따른 변의 길이 식 세워 넓이 변화량 방정식 풀기",
    "primaryMethod": "이차방정식 활용",
    "decisiveStep": "(12+2t)(10-t)=128 풀기",
    "crossConceptKeys": [
      "이차방정식 활용",
      "직사각형 넓이"
    ],
    "conditionKeys": [
      "매초 길이 변화"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "image": "assets/images/17_경북창포중_1학기_기말_중3_유사3/q02-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-039",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 3,
    "sourceQid": "17_경북창포중_1학기_기말_중3_수학_Q03",
    "sourceQuestionNo": 3,
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "객관식",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "최댓값과 꼭짓점 사분면 조건으로 미정계수 구하기",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "최댓값",
      "사분면"
    ],
    "content": "이차함수 $y = -3x^2 + 12kx - 13$의 최댓값이 $35$이고, 이 그래프의 꼭짓점이 제$2$사분면 위에 있을 때, 상수 $k$의 값은? [4.0점]",
    "choices": [
      "$-4$",
      "$-2$",
      "$-1$",
      "$2$",
      "$4$"
    ],
    "answer": "②",
    "solution": "주어진 식을 표준형으로 고치면\n$y = -3(x^2 - 4kx) - 13 = -3(x - 2k)^2 + 12k^2 - 13$\n최댓값이 $35$이므로 $12k^2 - 13 = 35 \\implies 12k^2 = 48 \\implies k^2 = 4 \\implies k = \\pm 2$\n꼭짓점 $(2k, 35)$가 제$2$사분면 위에 있으므로 $2k < 0$, 즉 $k < 0$이다.\n따라서 $k = -2$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": 0.92,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "표준형 변형 후 최댓값과 사분면 조건으로 부호 결정",
    "primaryMethod": "표준형 변환",
    "decisiveStep": "12k^2-13=35 및 2k<0 확인",
    "crossConceptKeys": [
      "이차함수",
      "최댓값",
      "사분면"
    ],
    "conditionKeys": [
      "제2사분면 꼭짓점"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-052",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 4,
    "sourceQid": "17_경북창포중_1학기_기말_중3_수학_Q04",
    "sourceQuestionNo": 4,
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "객관식",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "일반형을 표준형으로 고쳐 평행이동량 구하기",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "평행이동",
      "표준형"
    ],
    "content": "이차함수 $y = 3x^2 - 18x + 22$의 그래프는 $y = 3x^2$의 그래프를 $x$축, $y$축의 방향으로 각각 얼마만큼 평행이동한 것인가? [3.0점]",
    "choices": [
      "$x$축 : $-3$, $y$축 : $-5$",
      "$x$축 : $3$, $y$축 : $5$",
      "$x$축 : $-3$, $y$축 : $5$",
      "$x$축 : $6$, $y$축 : $-5$",
      "$x$축 : $3$, $y$축 : $-5$"
    ],
    "answer": "⑤",
    "solution": "$y = 3x^2 - 18x + 22 = 3(x^2 - 6x + 9 - 9) + 22 = 3(x - 3)^2 - 27 + 22 = 3(x - 3)^2 - 5$\n따라서 $y = 3x^2$의 그래프를 $x$축의 방향으로 $3$만큼, $y$축의 방향으로 $-5$만큼 평행이동한 것이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": 0.95,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "일반형을 표준형으로 고쳐 평행이동량 읽기",
    "primaryMethod": "표준형 변환",
    "decisiveStep": "y=3(x-3)^2-5 변형",
    "crossConceptKeys": [
      "이차함수",
      "평행이동"
    ],
    "conditionKeys": [
      "y=3x^2-18x+22"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-051",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 5,
    "sourceQid": "17_경북창포중_1학기_기말_중3_수학_Q05",
    "sourceQuestionNo": 5,
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "객관식",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "이차함수 그래프 위의 점 판별",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "그래프 위의 점",
      "대입"
    ],
    "content": "다음 중에서 이차함수 $y = -\\dfrac{1}{3}x^2 + 2$의 그래프 위의 점이 아닌 것은? [3.0점]",
    "choices": [
      "$(0,\\ 2)$",
      "$(3,\\ -1)$",
      "$(-6,\\ 14)$",
      "$(-3,\\ -1)$",
      "$(6,\\ -10)$"
    ],
    "answer": "③",
    "solution": "각 점의 $x$좌표를 $y = -\\dfrac{1}{3}x^2 + 2$에 대입하면 다음과 같다.\n$x = 0$일 때 $y = 2$, $x = \\pm 3$일 때 $y = -\\dfrac{1}{3}(9) + 2 = -1$, $x = 6$일 때 $y = -\\dfrac{1}{3}(36) + 2 = -10$이다.\n한편 $x = -6$일 때 $y = -10 \\neq 14$이므로 $(-6, 14)$는 그래프 위의 점이 아니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": 0.95,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "좌표 대입으로 그래프 위의 점 여부 판별",
    "primaryMethod": "점 대입 확인",
    "decisiveStep": "x=-6 대입 시 y=-10 확인",
    "crossConceptKeys": [
      "이차함수",
      "좌표 대입"
    ],
    "conditionKeys": [
      "5개 점"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-047",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 6,
    "sourceQid": "17_경북창포중_1학기_기말_중3_수학_Q06",
    "sourceQuestionNo": 6,
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "객관식",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "직선과 포물선의 등분점을 지나는 이차함수 계수",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "등분점",
      "미정계수"
    ],
    "content": "그림과 같이 직선 $y = 18$이 $y$축과 만나는 점을 $\\text{A}$, 이차함수 $y = \\dfrac{1}{2}x^2$의 그래프와 제$1$사분면에서 만나는 점을 $\\text{B}$라고 하자. $\\overline{\\text{AB}}$를 $2$등분하는 점을 $\\text{C}$라 하고, $\\overline{\\text{AB}}$를 $3$등분하는 점 중에서 점 $\\text{B}$에 가까운 점을 $\\text{D}$라고 하자. 두 이차함수 $y = ax^2$, $y = bx^2$의 그래프가 각각 점 $\\text{C}, \\text{D}$를 지날 때, $a + 8b$의 값은? [5.0점]",
    "choices": [
      "$7$",
      "$9$",
      "$10$",
      "$11$",
      "$13$"
    ],
    "answer": "④",
    "solution": "점 $\\text{B}$의 $y$좌표가 $18$이므로 $\\dfrac{1}{2}x^2 = 18 \\implies x^2 = 36$, 제$1$사분면 위의 점이므로 $\\text{B}(6, 18)$이다.\n$\\text{A}(0, 18)$, $\\text{B}(6, 18)$이므로 $\\overline{\\text{AB}}$의 중점은 $\\text{C}(3, 18)$이고, $\\overline{\\text{AB}}$를 $3$등분하는 점 중 $\\text{B}$에 가까운 점은 $\\text{D}(4, 18)$이다.\n$y = ax^2$이 $(3, 18)$을 지나므로 $18 = 9a \\implies a = 2$\n$y = bx^2$이 $(4, 18)$을 지나므로 $18 = 16b \\implies b = \\dfrac{9}{8}$\n따라서 $a + 8b = 2 + 8 \\cdot \\dfrac{9}{8} = 2 + 9 = 11$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "piecewise-polynomial-spike-v1",
      "planPath": "17_경북창포중_1학기_기말_중3_유사3_plans/q06-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": 0.9,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "등분점 좌표 구한 뒤 두 포물선 계수 결정",
    "primaryMethod": "교점과 등분점 좌표",
    "decisiveStep": "C(3,18), D(4,18) 대입",
    "crossConceptKeys": [
      "이차함수",
      "선분 내분"
    ],
    "conditionKeys": [
      "y=18",
      "2등분, 3등분"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "image": "assets/images/17_경북창포중_1학기_기말_중3_유사3/q06-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-048",
    "problemTypeKey": "PT_H1_QUADRATIC_RECONSTRUCTION",
    "templateKey": null
  },
  {
    "id": 7,
    "sourceQid": "17_경북창포중_1학기_기말_중3_수학_Q07",
    "sourceQuestionNo": 7,
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "객관식",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "이차함수 그래프의 폭 비교",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "그래프의 폭",
      "계수의 절댓값"
    ],
    "content": "다음 이차함수 중 그래프의 폭이 두 번째로 좁은 것은? [3.0점]",
    "choices": [
      "$y = -\\dfrac{7}{2}x^2 + 1$",
      "$y = -2x^2 + 5$",
      "$y = \\dfrac{4}{3}x^2$",
      "$y = -\\dfrac{1}{2}x^2 - 3$",
      "$y = 3(x + 2)^2 - 4$"
    ],
    "answer": "⑤",
    "solution": "이차함수 $y = a(x - p)^2 + q$의 그래프는 $|a|$의 값이 클수록 폭이 좁아진다.\n각 식의 $x^2$의 계수의 절댓값을 비교하면 $\\dfrac{7}{2} > 3 > 2 > \\dfrac{4}{3} > \\dfrac{1}{2}$이다.\n따라서 그래프의 폭이 두 번째로 좁은 것은 $|a| = 3$인 $y = 3(x + 2)^2 - 4$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": 0.94,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "x^2 계수의 절댓값 크기 순서 비교",
    "primaryMethod": "계수의 절댓값 비교",
    "decisiveStep": "|a| 내림차순 정렬 후 2번째 찾기",
    "crossConceptKeys": [
      "이차함수",
      "그래프의 폭"
    ],
    "conditionKeys": [
      "5개 식"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-045",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 8,
    "sourceQid": "17_경북창포중_1학기_기말_중3_수학_Q08",
    "sourceQuestionNo": 8,
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "객관식",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "포물선 위의 두 점을 꼭짓점으로 하는 정사각형",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "정사각형",
      "도형의 활용"
    ],
    "content": "그림과 같이 제$1$사분면 위에 각 변이 각각 $x$축, $y$축에 평행한 정사각형 $\\text{ABCD}$가 있다. 두 점 $\\text{B}, \\text{D}$는 이차함수 $y = \\dfrac{1}{4}x^2$의 그래프 위의 점이고, 점 $\\text{D}$의 $x$좌표는 점 $\\text{B}$의 $x$좌표의 $3$배일 때, 정사각형 $\\text{ABCD}$의 둘레의 길이는? [5.0점]",
    "choices": [
      "$6$",
      "$8$",
      "$10$",
      "$12$",
      "$14$"
    ],
    "answer": "②",
    "solution": "점 $\\text{B}$의 $x$좌표를 $k$ ($k > 0$)라 하면 점 $\\text{D}$의 $x$좌표는 $3k$이고, 두 점 모두 $y = \\dfrac{1}{4}x^2$ 위의 점이므로\n$\\text{B}\\left(k,\\ \\dfrac{1}{4}k^2\\right)$, $\\text{D}\\left(3k,\\ \\dfrac{9}{4}k^2\\right)$이다.\n사각형 $\\text{ABCD}$는 정사각형이므로 가로의 길이와 세로의 길이가 같다.\n$3k - k = \\dfrac{9}{4}k^2 - \\dfrac{1}{4}k^2 \\implies 2k = 2k^2$\n$k > 0$이므로 $k = 1$이고, 정사각형의 한 변의 길이는 $2k = 2$이다.\n따라서 정사각형 $\\text{ABCD}$의 둘레의 길이는 $4 \\times 2 = 8$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "piecewise-polynomial-spike-v1",
      "planPath": "17_경북창포중_1학기_기말_중3_유사3_plans/q08-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": 0.89,
    "difficultyBoundaryFlag": true,
    "difficultyReason": "정사각형 가로=세로 조건으로 미지수 k 방정식 세우기",
    "primaryMethod": "좌표 설정 및 정사각형 성질",
    "decisiveStep": "가로 2k = 세로 2k^2 풀기",
    "crossConceptKeys": [
      "이차함수",
      "정사각형"
    ],
    "conditionKeys": [
      "D의 x좌표 = 3배"
    ],
    "integrationPattern": "MULTI_STEP",
    "hold": false,
    "image": "assets/images/17_경북창포중_1학기_기말_중3_유사3/q08-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-053",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 9,
    "sourceQid": "17_경북창포중_1학기_기말_중3_수학_Q09",
    "sourceQuestionNo": 9,
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "객관식",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "계수 부호로 새 이차함수 그래프의 사분면 판별",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "계수의 부호",
      "사분면"
    ],
    "content": "이차함수 $y = ax^2 + bx + c$의 그래프가 그림과 같이 아래로 볼록하고 축이 $y$축의 오른쪽에 있으며 $y$축과 음의 부분에서 만날 때, 이차함수 $y = cx^2 - ab$의 그래프가 지나는 사분면은? [4.0점]",
    "choices": [
      "제$1$사분면, 제$2$사분면",
      "제$3$사분면, 제$4$사분면",
      "제$1$사분면, 제$3$사분면",
      "제$2$사분면, 제$4$사분면",
      "제$1, 2, 3, 4$사분면"
    ],
    "answer": "⑤",
    "solution": "주어진 그래프가 아래로 볼록하므로 $a > 0$, 대칭축이 $y$축의 오른쪽에 있으므로 $a$와 $b$의 부호가 달라서 $b < 0$, $y$축과 음의 부분에서 만나므로 $c < 0$이다.\n따라서 $c < 0$이고 $-ab > 0$이다.\n이차함수 $y = cx^2 - ab$의 그래프는 꼭짓점이 $(0, -ab)$로 $y$축의 양의 부분 위에 있고, $c < 0$이므로 위로 볼록하다.\n그러므로 이 그래프는 제$1$, $2$, $3$, $4$사분면을 모두 지난다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "piecewise-polynomial-spike-v1",
      "planPath": "17_경북창포중_1학기_기말_중3_유사3_plans/q09-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": 0.9,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "a, b, c 부호 판별 후 새 포물선의 꼭짓점·볼록성으로 사분면 결정",
    "primaryMethod": "계수 부호 판별",
    "decisiveStep": "c<0(위로 볼록), -ab>0(꼭짓점 y>0) 확인",
    "crossConceptKeys": [
      "이차함수",
      "계수 부호"
    ],
    "conditionKeys": [
      "y=cx^2-ab"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "image": "assets/images/17_경북창포중_1학기_기말_중3_유사3/q09-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-048",
    "problemTypeKey": "PT_H1_QUADRATIC_RECONSTRUCTION",
    "templateKey": null
  },
  {
    "id": 10,
    "sourceQid": "17_경북창포중_1학기_기말_중3_수학_Q10",
    "sourceQuestionNo": 10,
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "객관식",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "수평선과 두 포물선의 네 교점이 등간격일 조건",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "교점 좌표",
      "대칭성"
    ],
    "content": "그림과 같이 직선 $y = 25$가 두 이차함수 $y = g(x) = 5x^2$, $y = ax^2$ ($0 < a < 5$)의 그래프와 만나는 네 점을 왼쪽부터 차례로 $\\text{A}, \\text{B}, \\text{C}, \\text{D}$라 할 때, $\\overline{\\text{AB}} = \\overline{\\text{BC}} = \\overline{\\text{CD}}$이기 위한 상수 $a$의 값은? [5.0점]",
    "choices": [
      "$\\dfrac{5}{9}$",
      "$\\dfrac{7}{9}$",
      "$\\dfrac{10}{9}$",
      "$\\dfrac{5}{3}$",
      "$\\dfrac{25}{9}$"
    ],
    "answer": "①",
    "solution": "$y = 5x^2$과 $y = 25$의 교점의 $x$좌표는 $5x^2 = 25 \\implies x^2 = 5 \\implies x = \\pm\\sqrt{5}$이다.\n따라서 $\\text{B}(-\\sqrt{5}, 25)$, $\\text{C}(\\sqrt{5}, 25)$이고 $\\overline{\\text{BC}} = 2\\sqrt{5}$이다.\n$\\overline{\\text{CD}} = \\overline{\\text{BC}} = 2\\sqrt{5}$이므로 점 $\\text{D}$의 $x$좌표는 $\\sqrt{5} + 2\\sqrt{5} = 3\\sqrt{5}$이다.\n점 $\\text{D}(3\\sqrt{5}, 25)$가 $y = ax^2$ 위의 점이므로\n$25 = a(3\\sqrt{5})^2 = 45a \\implies a = \\dfrac{25}{45} = \\dfrac{5}{9}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "piecewise-polynomial-spike-v1",
      "planPath": "17_경북창포중_1학기_기말_중3_유사3_plans/q10-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": 0.9,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "원점 대칭 포물선과 수평선 교점 비(1:3)로 계수 구하기",
    "primaryMethod": "교점 좌표 비율",
    "decisiveStep": "D의 x좌표가 C의 3배임을 이용해 대입",
    "crossConceptKeys": [
      "이차함수",
      "대칭성"
    ],
    "conditionKeys": [
      "AB=BC=CD"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "image": "assets/images/17_경북창포중_1학기_기말_중3_유사3/q10-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-053",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 11,
    "sourceQid": "17_경북창포중_1학기_기말_중3_수학_Q11",
    "sourceQuestionNo": 11,
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "객관식",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "이차함수 식의 꼭짓점 좌표 찾기",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "꼭짓점",
      "표준형"
    ],
    "content": "다음 중 이차함수와 그 그래프의 꼭짓점의 좌표를 짝 지은 것으로 옳은 것은? [3.0점]",
    "choices": [
      "$y = 2x^2 - 8x + 11 \\rightarrow (2,\\ 3)$",
      "$y = -5x^2 \\rightarrow (0,\\ -5)$",
      "$y = 3(x + 4)^2 \\rightarrow (4,\\ 0)$",
      "$y = -(x - 1)^2 + 7 \\rightarrow (-1,\\ 7)$",
      "$y = x^2 - 6x + 5 \\rightarrow (-3,\\ -4)$"
    ],
    "answer": "①",
    "solution": "$y = 2x^2 - 8x + 11 = 2(x - 2)^2 + 3$이므로 꼭짓점의 좌표는 $(2, 3)$이다.\n나머지 그래프의 올바른 꼭짓점은 차례로 $(0, 0)$, $(-4, 0)$, $(1, 7)$, $(3, -4)$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": 0.95,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "표준형과 일반형에서 꼭짓점 좌표 정확히 읽기",
    "primaryMethod": "꼭짓점 판별",
    "decisiveStep": "표준형 변환 및 부호 확인",
    "crossConceptKeys": [
      "이차함수",
      "꼭짓점"
    ],
    "conditionKeys": [
      "5개 식"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-051",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 12,
    "sourceQid": "17_경북창포중_1학기_기말_중3_수학_Q12",
    "sourceQuestionNo": 12,
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "객관식",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "평행이동된 그래프의 꼭짓점과 한 점으로 원식 구하기",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "평행이동",
      "미정계수"
    ],
    "content": "이차함수 $y = a(x - p)^2$의 그래프를 $x$축의 방향으로 $4$만큼, $y$축의 방향으로 $-3$만큼 평행이동한 그래프는 꼭짓점의 좌표가 $(1, -3)$이고 점 $(3, 5)$를 지난다고 한다. 이때 상수 $a, p$에 대하여 $a + p$의 값은? [5.0점]",
    "choices": [
      "$5$",
      "$3$",
      "$1$",
      "$-1$",
      "$-3$"
    ],
    "answer": "④",
    "solution": "평행이동한 그래프의 꼭짓점이 $(1, -3)$이므로 그 식을 $y = a(x - 1)^2 - 3$으로 놓을 수 있다.\n이 그래프가 점 $(3, 5)$를 지나므로\n$5 = a(3 - 1)^2 - 3 = 4a - 3 \\implies 4a = 8 \\implies a = 2$\n한편 $y = a(x - p)^2$의 꼭짓점 $(p, 0)$을 $x$축의 방향으로 $4$만큼, $y$축의 방향으로 $-3$만큼 평행이동하면 $(p + 4, -3)$이 되므로\n$p + 4 = 1 \\implies p = -3$\n따라서 $a + p = 2 + (-3) = -1$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": 0.91,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "이동 후 식에서 a를 구하고 꼭짓점 이동으로 p 역추론",
    "primaryMethod": "꼭짓점 평행이동 역추론",
    "decisiveStep": "p+4=1 및 (3,5) 대입",
    "crossConceptKeys": [
      "이차함수",
      "평행이동"
    ],
    "conditionKeys": [
      "꼭짓점 (1,-3)",
      "점 (3,5)"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-049",
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION"
  },
  {
    "id": 13,
    "sourceQid": "17_경북창포중_1학기_기말_중3_수학_Q13",
    "sourceQuestionNo": 13,
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "객관식",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "꼭짓점과 한 점으로 다른 점의 좌표 구하기",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "표준형",
      "함숫값"
    ],
    "content": "꼭짓점의 좌표가 $(-2, 0)$인 이차함수의 그래프가 두 점 $(0, -12)$, $(1, m)$을 지날 때, 상수 $m$의 값은? [4.0점]",
    "choices": [
      "$-18$",
      "$-21$",
      "$-24$",
      "$-27$",
      "$-30$"
    ],
    "answer": "④",
    "solution": "꼭짓점이 $(-2, 0)$이므로 이차함수의 식을 $y = a(x + 2)^2$으로 놓을 수 있다.\n점 $(0, -12)$를 지나므로 $-12 = a(0 + 2)^2 = 4a \\implies a = -3$이다.\n따라서 $y = -3(x + 2)^2$이고, 점 $(1, m)$을 지나므로\n$m = -3(1 + 2)^2 = -27$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": 0.94,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "꼭짓점 식에 두 점을 차례로 대입",
    "primaryMethod": "표준형 식 세우기",
    "decisiveStep": "a=-3 구한 뒤 x=1 대입",
    "crossConceptKeys": [
      "이차함수",
      "표준형"
    ],
    "conditionKeys": [
      "꼭짓점 (-2,0)",
      "(0,-12)"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-054",
    "problemTypeKey": "PT_H1_QUADRATIC_RECONSTRUCTION",
    "templateKey": null
  },
  {
    "id": 14,
    "sourceQid": "17_경북창포중_1학기_기말_중3_수학_Q14",
    "sourceQuestionNo": 14,
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "객관식",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "일반형 이차함수 그래프의 성질 판별",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "일반형",
      "사분면"
    ],
    "content": "이차함수 $y = \\dfrac{1}{2}x^2 - 2x + 5$의 그래프에 대한 설명으로 옳지 않은 것은? [4.0점]",
    "choices": [
      "직선 $x = 2$를 축으로 한다.",
      "꼭짓점의 좌표는 $(2, 3)$이다.",
      "그래프는 제$3$사분면을 지난다.",
      "$y$축과 점 $(0, 5)$에서 만난다.",
      "$y = \\dfrac{1}{2}x^2$의 그래프를 $x$축의 방향으로 $2$만큼, $y$축의 방향으로 $3$만큼 평행이동한 것이다."
    ],
    "answer": "③",
    "solution": "$y = \\dfrac{1}{2}x^2 - 2x + 5 = \\dfrac{1}{2}(x - 2)^2 + 3$이므로 꼭짓점은 $(2, 3)$, 축의 방정식은 $x = 2$, $y$축과의 교점은 $(0, 5)$이며, $y = \\dfrac{1}{2}x^2$의 그래프를 $x$축의 방향으로 $2$만큼, $y$축의 방향으로 $3$만큼 평행이동한 것이다.\n아래로 볼록하고 최솟값이 $3 > 0$이므로 모든 실수 $x$에 대하여 $y \\ge 3 > 0$이다. 따라서 그래프는 제$1$, $2$사분면만 지나고 제$3$사분면을 지나지 않는다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": 0.92,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "일반형 표준형 변환 후 사분면 통과 여부 판별",
    "primaryMethod": "표준형 변환",
    "decisiveStep": "최솟값 3>0이므로 y>0 확인",
    "crossConceptKeys": [
      "이차함수",
      "사분면"
    ],
    "conditionKeys": [
      "y=1/2x^2-2x+5"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-051",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 15,
    "sourceQid": "17_경북창포중_1학기_기말_중3_수학_Q15",
    "sourceQuestionNo": 15,
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "객관식",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "그래프에서 꼭짓점과 한 점으로 식 구하기",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "표준형",
      "그래프의 식"
    ],
    "content": "그림과 같이 점 $(3, -4)$를 꼭짓점으로 하고 점 $(1, 4)$를 지나는 포물선을 그래프로 갖는 이차함수의 식은? [3.0점]",
    "choices": [
      "$y = -2(x - 3)^2 - 4$",
      "$y = 2(x + 3)^2 - 4$",
      "$y = 2(x - 3)^2 - 4$",
      "$y = 2(x - 3)^2 + 4$",
      "$y = (x - 3)^2 - 4$"
    ],
    "answer": "③",
    "solution": "꼭짓점이 $(3, -4)$이므로 식을 $y = a(x - 3)^2 - 4$로 놓을 수 있다.\n이 그래프가 점 $(1, 4)$를 지나므로\n$4 = a(1 - 3)^2 - 4 \\implies 4a = 8 \\implies a = 2$\n따라서 구하는 이차함수의 식은 $y = 2(x - 3)^2 - 4$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "piecewise-polynomial-spike-v1",
      "planPath": "17_경북창포중_1학기_기말_중3_유사3_plans/q15-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": 0.94,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "꼭짓점과 지나는 점 좌표를 표준형에 대입",
    "primaryMethod": "표준형 식 결정",
    "decisiveStep": "y=a(x-3)^2-4에 (1,4) 대입",
    "crossConceptKeys": [
      "이차함수",
      "표준형"
    ],
    "conditionKeys": [
      "꼭짓점 (3,-4)",
      "점 (1,4)"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "image": "assets/images/17_경북창포중_1학기_기말_중3_유사3/q15-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-054",
    "problemTypeKey": "PT_H1_QUADRATIC_RECONSTRUCTION",
    "templateKey": null
  },
  {
    "id": 16,
    "sourceQid": "17_경북창포중_1학기_기말_중3_수학_Q16",
    "sourceQuestionNo": 16,
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "객관식",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "두 합동 포물선의 평행이동과 도형의 넓이",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "평행이동",
      "넓이"
    ],
    "content": "그림과 같이 이차함수 $y = -x^2 + 2x$의 그래프를 고정한 채 이차함수 $y = -x^2 + 8x - 15$의 그래프를 $x$축의 방향으로 $p$만큼 평행이동하면 두 포물선의 오른쪽 가지와 $x$축 및 두 꼭짓점을 잇는 직선으로 둘러싸인 색칠한 부분의 넓이는 처음 그림에서 색칠한 부분의 넓이의 $2$배가 된다. 이때 평행이동한 이차함수의 식은? (단, $p > 0$) [5.0점]",
    "choices": [
      "$y = -x^2 + 12x - 35$",
      "$y = -x^2 + 14x - 49$",
      "$y = -x^2 + 16x - 63$",
      "$y = -x^2 + 10x - 24$",
      "$y = -x^2 + 14x - 48$"
    ],
    "answer": "⑤",
    "solution": "두 이차함수를 표준형으로 고치면\n$y = -x^2 + 2x = -(x - 1)^2 + 1$ (꼭짓점 $(1, 1)$)\n$y = -x^2 + 8x - 15 = -(x - 4)^2 + 1$ (꼭짓점 $(4, 1)$)\n두 포물선은 폭과 볼록 방향이 같고 두 꼭짓점의 $y$좌표가 $1$로 같으므로, 오른쪽 끝의 곡선 조각을 왼쪽으로 두 꼭짓점 사이의 거리만큼 옮기면 높이가 1인 직사각형이 된다. 따라서 색칠한 부분의 넓이는 밑변의 길이(두 꼭짓점 사이의 거리)에 정비례한다.\n처음 두 꼭짓점 사이의 거리는 $4 - 1 = 3$이므로, 넓이가 $2$배가 되려면 두 꼭짓점 사이의 거리가 $6$이 되어야 한다.\n$p > 0$이므로 이동한 포물선의 꼭짓점은 $(1 + 6, 1) = (7, 1)$이다.\n따라서 구하는 이차함수의 식은 $y = -(x - 7)^2 + 1 = -x^2 + 14x - 48$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "piecewise-polynomial-spike-v1",
      "planPath": "17_경북창포중_1학기_기말_중3_유사3_plans/q16-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": 0.89,
    "difficultyBoundaryFlag": true,
    "difficultyReason": "합동 포물선 사이의 넓이가 꼭짓점 간 거리에 비례함을 이용",
    "primaryMethod": "등적변형 및 꼭짓점 이동",
    "decisiveStep": "거리 3 -> 6으로 이동 후 식 전개",
    "crossConceptKeys": [
      "이차함수",
      "도형 넓이"
    ],
    "conditionKeys": [
      "넓이 2배",
      "p>0"
    ],
    "integrationPattern": "MULTI_STEP",
    "hold": false,
    "image": "assets/images/17_경북창포중_1학기_기말_중3_유사3/q16-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-049",
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION"
  },
  {
    "id": 17,
    "sourceQid": "17_경북창포중_1학기_기말_중3_수학_Q17",
    "sourceQuestionNo": 17,
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "객관식",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "삼각형 넓이와 x절편으로 계수 구하기",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "삼각형 넓이",
      "계수의 합"
    ],
    "content": "그림은 아래로 볼록한 이차함수 $y = ax^2 + bx + c$의 그래프이다. 이 그래프의 꼭짓점을 $\\text{A}$, $x$축과 만나는 두 점을 각각 $\\text{C}(-2, 0)$, $\\text{D}(4, 0)$이라 하자. $\\triangle\\text{ACD}$의 넓이가 $18$일 때, $a + b + c$의 값은? [5.0점]",
    "choices": [
      "$6$",
      "$3$",
      "$-3$",
      "$-6$",
      "$-9$"
    ],
    "answer": "④",
    "solution": "$\\overline{\\text{CD}} = 4 - (-2) = 6$이고 $\\triangle\\text{ACD}$의 넓이가 $18$이므로 높이를 $h$라 하면\n$\\dfrac{1}{2} \\times 6 \\times h = 18 \\implies h = 6$\n그래프가 아래로 볼록하므로 꼭짓점 $\\text{A}$는 $x$축 아래에 있고, 대칭축은 $\\dfrac{-2 + 4}{2} = 1$이므로 꼭짓점의 좌표는 $\\text{A}(1, -6)$이다.\n한편 $a + b + c$는 $x = 1$일 때의 함숫값과 같으므로 $a + b + c = -6$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "piecewise-polynomial-spike-v1",
      "planPath": "17_경북창포중_1학기_기말_중3_유사3_plans/q17-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": 0.9,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "삼각형 넓이로 꼭짓점 y좌표를 구하고 f(1)=a+b+c 연결",
    "primaryMethod": "넓이에서 꼭짓점 구하기",
    "decisiveStep": "x=1이 축이므로 f(1)=a+b+c=-6",
    "crossConceptKeys": [
      "이차함수",
      "삼각형 넓이"
    ],
    "conditionKeys": [
      "x절편 -2, 4",
      "넓이 18"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "image": "assets/images/17_경북창포중_1학기_기말_중3_유사3/q17-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-050",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 18,
    "sourceQid": "17_경북창포중_1학기_기말_중3_수학_Q18",
    "sourceQuestionNo": 18,
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "객관식",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "최댓값을 갖는 이차함수 판별",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "최댓값",
      "그래프 개형"
    ],
    "content": "다음 이차함수 중 최솟값이 없고 최댓값을 갖는 것은? [3.0점]",
    "choices": [
      "$y = 2x^2 - 3$",
      "$y = -\\dfrac{1}{3}x^2 + 2x - 1$",
      "$y = (x - 5)^2$",
      "$y = 3(x + 1)^2 - 4$",
      "$y=\\dfrac{1}{2}x^2-4x+5$"
    ],
    "answer": "②",
    "solution": "이차함수 $y = ax^2 + bx + c$가 최솟값이 없고 최댓값을 가지려면 그래프가 위로 볼록해야 하므로 $a < 0$이어야 한다.\n따라서 $x^2$의 계수가 음수인 $y = -\\dfrac{1}{3}x^2 + 2x - 1$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": 0.95,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "이차항 계수 부호로 최댓값 존재 여부 판별",
    "primaryMethod": "이차항 계수 부호",
    "decisiveStep": "a < 0인 식 찾기",
    "crossConceptKeys": [
      "이차함수",
      "최댓값"
    ],
    "conditionKeys": [
      "5개 식"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-052",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 19,
    "sourceQid": "17_경북창포중_1학기_기말_중3_수학_Q19",
    "sourceQuestionNo": 19,
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "객관식",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "제3사분면을 지나지 않을 계수 범위",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "사분면",
      "부등식"
    ],
    "content": "이차함수 $y = ax^2 + bx + c$는 $x = 4$일 때 최솟값이 $-8$이다. 이 이차함수의 그래프가 제$3$사분면을 지나지 않을 때, 상수 $a$의 값의 범위는? [4.0점]",
    "choices": [
      "$a \\ge \\dfrac{1}{2}$",
      "$a > \\dfrac{1}{2}$",
      "$a \\le \\dfrac{1}{2}$",
      "$0 < a \\le \\dfrac{1}{2}$",
      "$a \\ge 2$"
    ],
    "answer": "①",
    "solution": "$x = 4$일 때 최솟값이 $-8$이므로 $a > 0$이고 $y = a(x - 4)^2 - 8$로 놓을 수 있다.\n그래프가 아래로 볼록하고 대칭축이 $x = 4 > 0$이므로 $x \\le 0$에서 $x$의 값이 증가할 때 $y$의 값은 감소한다.\n따라서 그래프가 제$3$사분면($x < 0$, $y < 0$)을 지나지 않으려면 $x = 0$일 때의 함숫값($y$절편)이 $0$ 이상이면 된다.\n$a(0 - 4)^2 - 8 \\ge 0 \\implies 16a - 8 \\ge 0 \\implies a \\ge \\dfrac{1}{2}$\n이는 $a > 0$을 만족하므로 구하는 $a$의 값의 범위는 $a \\ge \\dfrac{1}{2}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": 0.89,
    "difficultyBoundaryFlag": true,
    "difficultyReason": "아래로 볼록 조건과 y절편 >= 0 경계(등호 포함) 판별",
    "primaryMethod": "y절편 부호 조건",
    "decisiveStep": "f(0) = 16a - 8 >= 0 풀기",
    "crossConceptKeys": [
      "이차함수",
      "사분면 조건"
    ],
    "conditionKeys": [
      "제3사분면 미통과"
    ],
    "integrationPattern": "MULTI_STEP",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-053",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 20,
    "sourceQid": "17_경북창포중_1학기_기말_중3_수학_Q20",
    "sourceQuestionNo": 20,
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "객관식",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "던진 공의 최고 높이 구하기",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "활용",
      "소수 계수"
    ],
    "content": "지상 $5\\text{ m}$의 높이에서 지면에 수직인 방향으로 초속 $29.4\\text{ m}$로 던진 공의 $x$초 후의 높이 $y\\text{ m}$는 $y = -4.9x^2 + 29.4x + 5$라고 한다. 공이 가장 높이 올라갔을 때, 지면으로부터의 높이는? [4.0점]",
    "choices": [
      "$49.1\\text{ m}$",
      "$47.1\\text{ m}$",
      "$45.1\\text{ m}$",
      "$43.1\\text{ m}$",
      "$41.1\\text{ m}$"
    ],
    "answer": "①",
    "solution": "주어진 식을 표준형으로 변형하면\n$y = -4.9(x^2 - 6x) + 5 = -4.9(x^2 - 6x + 9 - 9) + 5 = -4.9(x - 3)^2 + 44.1 + 5 = -4.9(x - 3)^2 + 49.1$\n따라서 $x = 3$일 때 공이 가장 높이 올라가며, 지면으로부터의 높이는 $49.1\\text{ m}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": 0.93,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "소수 계수 이차함수의 표준형 변형으로 최댓값 구하기",
    "primaryMethod": "완전제곱식 변형",
    "decisiveStep": "-4.9로 묶어 표준형 변환",
    "crossConceptKeys": [
      "이차함수 활용",
      "최댓값"
    ],
    "conditionKeys": [
      "y=-4.9x^2+29.4x+5"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-052",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 21,
    "sourceQid": "17_경북창포중_1학기_기말_중3_수학_Q21",
    "sourceQuestionNo": 21,
    "displayNo": "서술형 1)",
    "sourceOrdinal": 21,
    "points": 3,
    "score": 3,
    "questionType": "서술형",
    "layoutTag": "서술형",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "이차함수의 함숫값과 식의 값 계산",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "함숫값",
      "서술형"
    ],
    "content": "서술형 1) 이차함수 $f(x) = 3x^2 - 4x - 2$에 대하여 다음 값을 구하시오. [3.0점]\n(1) $f(-1)$\n(2) $f(2)$\n(3) $f(1) + 2f(0)$",
    "choices": [],
    "answer": "(1) $5$\n(2) $2$\n(3) $-7$",
    "solution": "(1) $f(-1) = 3(-1)^2 - 4(-1) - 2 = 3 + 4 - 2 = 5$\n(2) $f(2) = 3(2)^2 - 4(2) - 2 = 12 - 8 - 2 = 2$\n(3) $f(1) = 3(1)^2 - 4(1) - 2 = -3$, $f(0) = -2$이므로\n$f(1) + 2f(0) = -3 + 2(-2) = -7$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": 0.96,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "이차함수 식에 여러 x값 대입하여 함숫값 계산",
    "primaryMethod": "함숫값 대입",
    "decisiveStep": "x=-1, 2, 1, 0 대입",
    "crossConceptKeys": [
      "이차함수",
      "함숫값"
    ],
    "conditionKeys": [
      "f(x)=3x^2-4x-2"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-044",
    "problemTypeKey": "PT_FUNCTION_VALUE",
    "templateKey": "TPL_FUNCTION_VALUE_DIRECT"
  },
  {
    "id": 22,
    "sourceQid": "17_경북창포중_1학기_기말_중3_수학_Q22",
    "sourceQuestionNo": 22,
    "displayNo": "서술형 2)",
    "sourceOrdinal": 22,
    "points": 2,
    "score": 2,
    "questionType": "서술형",
    "layoutTag": "서술형",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "x축 대칭과 지나는 점을 이용한 계수 구하기",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "대칭",
      "서술형"
    ],
    "content": "서술형 2) 이차함수 $y = ax^2$의 그래프는 점 $(2, b)$를 지나고, 이차함수 $y = -\\dfrac{3}{4}x^2$의 그래프와 $x$축에 서로 대칭이다. 이때 두 상수 $a, b$의 값을 각각 구하시오. [2.0점]",
    "choices": [],
    "answer": "$a = \\dfrac{3}{4},\\ b = 3$",
    "solution": "$y = ax^2$의 그래프가 $y = -\\dfrac{3}{4}x^2$의 그래프와 $x$축에 대하여 대칭이므로 $a = \\dfrac{3}{4}$이다.\n$y = \\dfrac{3}{4}x^2$의 그래프가 점 $(2, b)$를 지나므로 $b = \\dfrac{3}{4} \\cdot 2^2 = 3$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": 0.95,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "x축 대칭에서 a 부호 반전 후 점 대입",
    "primaryMethod": "대칭성 및 대입",
    "decisiveStep": "a=3/4 구한 후 (2, b) 대입",
    "crossConceptKeys": [
      "이차함수",
      "x축 대칭"
    ],
    "conditionKeys": [
      "점 (2, b)"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-048",
    "problemTypeKey": "PT_H1_QUADRATIC_RECONSTRUCTION",
    "templateKey": null
  },
  {
    "id": 23,
    "sourceQid": "17_경북창포중_1학기_기말_중3_수학_Q23",
    "sourceQuestionNo": 23,
    "displayNo": "서술형 3)",
    "sourceOrdinal": 23,
    "points": 4,
    "score": 4,
    "questionType": "서술형",
    "layoutTag": "서술형",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "conceptClusterKey": "정사각형 타일 배치와 남은 공간의 넓이",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "활용",
      "도형의 넓이"
    ],
    "content": "서술형 3) 한 변의 길이가 같은 정사각형 모양의 타일 $6$개를 가로 $3$개, 세로 $2$개로 빈틈없이 이어 붙여 넓이가 $112\\text{ cm}^2$인 직사각형 모양의 공간에 채웠더니 오른쪽에 전체 공간과 세로의 길이가 같고 가로의 길이가 $2\\text{ cm}$인 직사각형 모양의 공간이 남았다. 이때 타일 $1$개의 넓이를 구하시오. [4.0점]",
    "choices": [],
    "answer": "$16\\text{ cm}^2$",
    "solution": "정사각형 타일 한 변의 길이를 $x\\text{ cm}$ ($x > 0$)라 하면 전체 직사각형 공간의 가로의 길이는 $(3x + 2)\\text{ cm}$, 세로의 길이는 $2x\\text{ cm}$이다.\n공간의 넓이가 $112\\text{ cm}^2$이므로\n$2x(3x + 2) = 112 \\implies 6x^2 + 4x - 112 = 0 \\implies 3x^2 + 2x - 56 = 0$\n$(3x + 14)(x - 4) = 0$\n$x > 0$이므로 $x = 4$이다.\n따라서 타일 $1$개의 넓이는 $4^2 = 16(\\text{cm}^2)$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": 0.91,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "타일 한 변을 x로 두고 전체 공간 넓이 이차방정식 풀기",
    "primaryMethod": "이차방정식 활용",
    "decisiveStep": "전체 넓이 $2x(3x+2)=112$에서 $(3x+14)(x-4)=0$을 얻어 양의 근 4를 택한다.",
    "crossConceptKeys": [
      "이차방정식 활용",
      "직사각형 넓이"
    ],
    "conditionKeys": [
      "타일 6개",
      "남은 폭 2cm"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-039",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 24,
    "sourceQid": "17_경북창포중_1학기_기말_중3_수학_Q24",
    "sourceQuestionNo": 24,
    "displayNo": "서술형 4)",
    "sourceOrdinal": 24,
    "points": 5,
    "score": 5,
    "questionType": "서술형",
    "layoutTag": "서술형",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "표준형 변환과 x절편·꼭짓점 삼각형 넓이",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "삼각형 넓이",
      "서술형"
    ],
    "content": "서술형 4) 그림은 이차함수 $y = x^2 - 8x + 7$의 그래프이다. 이 그래프가 $x$축과 만나는 점을 각각 $\\text{A}, \\text{B}$라 하고 꼭짓점을 $\\text{C}$라고 할 때, 다음 물음에 답하시오. (단, 점 $\\text{A}$의 $x$좌표는 점 $\\text{B}$의 $x$좌표보다 작다.) [5.0점]\n(1) 이차함수 식 $y = x^2 - 8x + 7$을 $y = a(x - p)^2 + q$의 꼴로 고치시오.\n(2) 점 $\\text{A}, \\text{B}, \\text{C}$의 좌표를 각각 구하시오.\n(3) $\\triangle\\text{ACB}$의 넓이를 구하시오.",
    "choices": [],
    "answer": "(1) $y = (x - 4)^2 - 9$\n(2) $\\text{A}(1, 0),\\ \\text{B}(7, 0),\\ \\text{C}(4, -9)$\n(3) $27$",
    "solution": "(1) $y = x^2 - 8x + 7 = (x^2 - 8x + 16 - 16) + 7 = (x - 4)^2 - 9$\n(2) $y = 0$을 대입하면 $x^2 - 8x + 7 = (x - 1)(x - 7) = 0$이므로 $x = 1$ 또는 $x = 7$이다.\n점 $\\text{A}$의 $x$좌표가 더 작으므로 $\\text{A}(1, 0)$, $\\text{B}(7, 0)$이고, 꼭짓점은 $\\text{C}(4, -9)$이다.\n(3) $\\overline{\\text{AB}} = 7 - 1 = 6$, 높이는 $|-9| = 9$이므로\n$\\triangle\\text{ACB} = \\dfrac{1}{2} \\times 6 \\times 9 = 27$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "piecewise-polynomial-spike-v1",
      "planPath": "17_경북창포중_1학기_기말_중3_유사3_plans/q24-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": 0.92,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "표준형 변환, x절편 구하기, 삼각형 넓이 계산의 단계형 문항",
    "primaryMethod": "표준형·인수분해·넓이",
    "decisiveStep": "밑변 AB=6, 높이 9로 넓이 계산",
    "crossConceptKeys": [
      "이차함수",
      "삼각형 넓이"
    ],
    "conditionKeys": [
      "y=x^2-8x+7"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "image": "assets/images/17_경북창포중_1학기_기말_중3_유사3/q24-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-051",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 25,
    "sourceQid": "17_경북창포중_1학기_기말_중3_수학_Q25",
    "sourceQuestionNo": 25,
    "displayNo": "서술형 5)",
    "sourceOrdinal": 25,
    "points": 6,
    "score": 6,
    "questionType": "서술형",
    "layoutTag": "서술형",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "포물선에 내접하는 직사각형 둘레의 최댓값",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "직사각형 둘레",
      "최댓값"
    ],
    "content": "서술형 5) 그림과 같이 두 점 $\\text{A}, \\text{D}$는 직선 $x = 5$를 축으로 하는 이차함수 $y = -x^2 + bx$의 그래프 위에 있고, 두 점 $\\text{B}, \\text{C}$는 $x$축 위에 있다. (단, $\\square\\text{ABCD}$는 각 변이 좌표축에 평행한 직사각형이다.) 다음 물음에 답하여라. [6.0점]\n(1) 상수 $b$의 값을 구하시오.\n(2) 점 $\\text{B}$의 좌표를 $\\text{B}(a, 0)$ ($0 < a < 5$)라고 할 때, $a$를 사용하여 $\\overline{\\text{AB}}, \\overline{\\text{BC}}$의 길이를 각각 구하시오.\n(3) $\\square\\text{ABCD}$의 둘레의 길이의 최댓값을 구하시오.",
    "choices": [],
    "answer": "(1) $b = 10$\n(2) $\\overline{\\text{AB}} = -a^2 + 10a,\\ \\overline{\\text{BC}} = 10 - 2a$\n(3) $52$",
    "solution": "(1) $y = -x^2 + bx = -\\left(x - \\dfrac{b}{2}\\right)^2 + \\dfrac{b^2}{4}$의 축의 방정식이 $x = 5$이므로 $\\dfrac{b}{2} = 5 \\implies b = 10$이다.\n(2) 점 $\\text{A}$의 $x$좌표는 $a$이고 $y = -x^2 + 10x$ 위의 점이므로 $\\overline{\\text{AB}} = -a^2 + 10a$이다.\n또 점 $\\text{B}$와 점 $\\text{C}$는 직선 $x = 5$에 대하여 대칭이므로 점 $\\text{C}$의 $x$좌표는 $10 - a$이다. 따라서 $\\overline{\\text{BC}} = (10 - a) - a = 10 - 2a$이다.\n(3) $\\square\\text{ABCD}$의 둘레의 길이를 $L$이라 하면\n$L = 2(\\overline{\\text{AB}} + \\overline{\\text{BC}}) = 2(-a^2 + 10a + 10 - 2a) = -2a^2 + 16a + 20 = -2(a - 4)^2 + 52$\n$0 < a < 5$ 범위에서 $a = 4$일 때 둘레의 길이의 최댓값은 $52$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "piecewise-polynomial-spike-v1",
      "planPath": "17_경북창포중_1학기_기말_중3_유사3_plans/q25-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": 0.89,
    "difficultyBoundaryFlag": true,
    "difficultyReason": "대칭축 조건으로 b를 구하고 a에 대한 둘레의 이차식 최대화",
    "primaryMethod": "좌표 설정 및 이차함수 최대",
    "decisiveStep": "L=-2(a-4)^2+52 유도",
    "crossConceptKeys": [
      "이차함수",
      "직사각형 둘레"
    ],
    "conditionKeys": [
      "축 x=5",
      "0<a<5"
    ],
    "integrationPattern": "MULTI_STEP",
    "hold": false,
    "image": "assets/images/17_경북창포중_1학기_기말_중3_유사3/q25-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-052",
    "problemTypeKey": null,
    "templateKey": null
  }
];
