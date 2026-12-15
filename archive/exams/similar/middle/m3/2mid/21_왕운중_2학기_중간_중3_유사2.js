window.examTitle = "21_왕운중_2학기_중간_중3_유사2";
window.examDisplayTitle = "2021 왕운중 2학기 중간고사 중3 수학 유사2";
window.examMeta = {
  "stem": "21_왕운중_2학기_중간_중3_유사2",
  "sourceArchiveFile": "original/middle/m3/2mid/21_왕운중_2학기_중간_중3_수학.js",
  "examFolder": "2mid",
  "grade": "중3",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 23,
  "totalScore": 100,
  "ans_seq": [
    1,
    2,
    1,
    2,
    4,
    3,
    5,
    3,
    4,
    4,
    2,
    5,
    3,
    3,
    5,
    1,
    2,
    1
  ]
};
window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "빗변과 한 변이 주어진 직각삼각형에서 코사인 값 구하기",
    "category": "삼각비의 뜻",
    "tags": [
      "삼각비의 뜻",
      "피타고라스 정리"
    ],
    "content": "그림의 직각삼각형 $\\mathrm{ABC}$에서 $\\angle\\mathrm{C} = 90^\\circ$, $\\overline{\\mathrm{AB}} = \\sqrt{29}$, $\\overline{\\mathrm{BC}} = 2$일 때, $\\cos A$의 값은? (3점)",
    "choices": [
      "$\\dfrac{5\\sqrt{29}}{29}$",
      "$\\dfrac{5}{6}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{2}{5}$",
      "$\\dfrac{2\\sqrt{29}}{29}$"
    ],
    "answer": "①",
    "solution": "직각삼각형 $\\mathrm{ABC}$에서 $\\angle\\mathrm{C} = 90^\\circ$이므로 피타고라스 정리에 의해\n$\\overline{\\mathrm{AC}} = \\sqrt{(\\sqrt{29})^2 - 2^2} = \\sqrt{29 - 4} = \\sqrt{25} = 5$\n따라서 $\\cos A = \\dfrac{\\overline{\\mathrm{AC}}}{\\overline{\\mathrm{AB}}} = \\dfrac{5}{\\sqrt{29}} = \\dfrac{5\\sqrt{29}}{29}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_왕운중_2학기_중간_중3_유사2_plans/q01-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 직각변 대신 빗변 √29와 한 변 2를 주어 나머지 변 AC를 먼저 구하게 했다.",
    "primaryMethod": "피타고라스 정리로 $\\overline{\\mathrm{AC}}=5$를 구한 뒤 $\\cos A$를 유리화한다.",
    "decisiveStep": "$\\overline{\\mathrm{AC}}=5$에서 $\\cos A=\\frac{5\\sqrt{29}}{29}$를 구하는 단계",
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_RIGHT_TRIANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_왕운중_2학기_중간_중3_유사2/q01-problem.svg",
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
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "탄젠트 값이 주어졌을 때 삼각비 식의 값 구하기",
    "category": "삼각비의 관계",
    "tags": [
      "삼각비의 관계",
      "7-24-25"
    ],
    "content": "$\\tan A = \\dfrac{24}{7}$일 때, $\\tan A \\times \\cos A - \\cos A$의 값은? (단, $0^\\circ < A < 90^\\circ$) (3점)",
    "choices": [
      "$\\dfrac{7}{25}$",
      "$\\dfrac{17}{25}$",
      "$\\dfrac{17}{24}$",
      "$\\dfrac{24}{25}$",
      "$\\dfrac{31}{25}$"
    ],
    "answer": "②",
    "solution": "밑변의 길이가 $7$, 높이의 길이가 $24$인 직각삼각형을 그리면 빗변의 길이는 $\\sqrt{7^2 + 24^2} = \\sqrt{49 + 576} = \\sqrt{625} = 25$이다.\n$0^\\circ < A < 90^\\circ$이므로 $\\sin A = \\dfrac{24}{25}$, $\\cos A = \\dfrac{7}{25}$이다.\n$\\tan A \\times \\cos A = \\sin A$이므로\n$\\tan A \\times \\cos A - \\cos A = \\sin A - \\cos A = \\dfrac{24}{25} - \\dfrac{7}{25} = \\dfrac{17}{25}$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "sin A 대신 tan A=24/7을 주어 7-24-25 삼각형으로 sin A - cos A를 구하게 했다.",
    "primaryMethod": "$7-24-25$ 직각삼각형으로 $\\sin A, \\cos A$를 구한 뒤 $\\tan A\\cos A = \\sin A$를 이용한다.",
    "decisiveStep": "$\\frac{24}{25} - \\frac{7}{25} = \\frac{17}{25}$를 계산하는 단계",
    "crossConceptKeys": [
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
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "특수각 삼각비 식의 대소 비교하여 최댓값 찾기",
    "category": "특수각의 삼각비",
    "tags": [
      "특수각의 삼각비",
      "대소 비교"
    ],
    "content": "다음 중 값이 가장 큰 것은? (3점)",
    "choices": [
      "$\\tan 60^\\circ \\times \\cos 30^\\circ + \\sin 45^\\circ \\times \\cos 45^\\circ$",
      "$\\sin 90^\\circ + \\cos 0^\\circ \\times \\sin 30^\\circ$",
      "$\\tan 45^\\circ \\times \\cos 60^\\circ + \\sin 60^\\circ \\times \\tan 30^\\circ$",
      "$\\sin 0^\\circ + \\cos 30^\\circ \\times \\tan 60^\\circ$",
      "$\\tan 60^\\circ - \\sin 60^\\circ$"
    ],
    "answer": "①",
    "solution": "각 선택지의 값을 계산하면 다음과 같다.\n$\\tan 60^\\circ \\times \\cos 30^\\circ + \\sin 45^\\circ \\times \\cos 45^\\circ = \\sqrt{3}\\times\\dfrac{\\sqrt{3}}{2} + \\dfrac{\\sqrt{2}}{2}\\times\\dfrac{\\sqrt{2}}{2} = \\dfrac{3}{2} + \\dfrac{1}{2} = 2$\n$\\sin 90^\\circ + \\cos 0^\\circ \\times \\sin 30^\\circ = 1 + 1\\times\\dfrac{1}{2} = \\dfrac{3}{2}$\n$\\tan 45^\\circ \\times \\cos 60^\\circ + \\sin 60^\\circ \\times \\tan 30^\\circ = 1\\times\\dfrac{1}{2} + \\dfrac{\\sqrt{3}}{2}\\times\\dfrac{\\sqrt{3}}{3} = \\dfrac{1}{2} + \\dfrac{1}{2} = 1$\n$\\sin 0^\\circ + \\cos 30^\\circ \\times \\tan 60^\\circ = 0 + \\dfrac{\\sqrt{3}}{2}\\times\\sqrt{3} = \\dfrac{3}{2}$\n$\\tan 60^\\circ - \\sin 60^\\circ = \\sqrt{3} - \\dfrac{\\sqrt{3}}{2} = \\dfrac{\\sqrt{3}}{2} \\approx 0.866$\n따라서 가장 큰 값은 $2$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "가장 작은 값 찾기에서 가장 큰 값 찾기로 목표를 전환하고 5개 식을 새로 구성했다.",
    "primaryMethod": "다섯 식에 특수각과 $0^\\circ, 90^\\circ$ 값을 대입하여 크기를 비교한다.",
    "decisiveStep": "값 $2$가 $\\frac{3}{2}, 1, \\frac{\\sqrt{3}}{2}$보다 큼을 판별하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-058",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_SPECIAL_ANGLE"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "이차함수 일반형 그래프의 성질과 사분면 판별",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수",
      "표준형",
      "사분면"
    ],
    "content": "이차함수 $y = \\dfrac{2}{3}x^2 - 4x + 5$의 그래프에 대한 설명으로 옳지 않은 것은? (3점)",
    "choices": [
      "아래로 볼록한 포물선이다.",
      "제$3$사분면을 지난다.",
      "꼭짓점의 좌표는 $(3, -1)$이다.",
      "$y$축과 만나는 점의 좌표는 $(0, 5)$이다.",
      "$y = \\dfrac{2}{3}x^2$의 그래프를 $x$축의 방향으로 $3$만큼, $y$축의 방향으로 $-1$만큼 평행이동한 것이다."
    ],
    "answer": "②",
    "solution": "$y = \\dfrac{2}{3}x^2 - 4x + 5 = \\dfrac{2}{3}(x^2 - 6x + 9) - 6 + 5 = \\dfrac{2}{3}(x - 3)^2 - 1$이다.\n$x^2$의 계수 $\\dfrac{2}{3} > 0$이므로 아래로 볼록하고, 꼭짓점의 좌표는 $(3, -1)$, $y$절편은 $(0, 5)$이다.\n꼭짓점이 제$4$사분면에 있고 $y$절편이 양수이며 아래로 볼록하므로 그래프는 제$1, 2, 4$사분면만 지나고 제$3$사분면은 지나지 않는다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "위로 볼록->아래로 볼록으로 바꾸고 옳은 것 고르기에서 옳지 않은 것 고르기로 전환했다.",
    "primaryMethod": "표준형 $y=\\frac{2}{3}(x-3)^2-1$로 고쳐 볼록, 꼭짓점, $y$절편을 확인한 뒤 지나는 사분면을 판별한다.",
    "decisiveStep": "꼭짓점 $(3,-1)$과 $y$절편 $(0,5)$에서 제$3$사분면을 지나지 않음을 판별하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-051",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "이차함수 그래프에서 x 증가 시 y 감소 구간 찾기",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수",
      "증가와 감소",
      "대칭축"
    ],
    "content": "이차함수 $y = 2x^2 - 12x + 7$의 그래프에서 $x$의 값이 증가할 때 $y$의 값은 감소하는 $x$의 값의 범위는? (4점)",
    "choices": [
      "$x > 3$",
      "$x < -3$",
      "$x > -3$",
      "$x < 3$",
      "$x < 6$"
    ],
    "answer": "④",
    "solution": "$y = 2x^2 - 12x + 7 = 2(x^2 - 6x + 9) - 18 + 7 = 2(x - 3)^2 - 11$이다.\n이차항의 계수가 $2 > 0$이므로 아래로 볼록한 포물선이며, 대칭축은 $x = 3$이다.\n아래로 볼록한 포물선은 대칭축의 왼쪽에서 $x$의 값이 증가할 때 $y$의 값이 감소하므로 구하는 범위는 $x < 3$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "위로 볼록 증가 구간을 아래로 볼록 감소 구간으로 바꾸어 축 x=3 기준으로 판별하게 했다.",
    "primaryMethod": "표준형 $y=2(x-3)^2-11$에서 축 $x=3$과 아래로 볼록 방향을 확인한다.",
    "decisiveStep": "축 $x=3$ 왼쪽인 $x<3$에서 감소함을 고르는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-046",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "음의 기울기 직선과 좌표축이 이루는 두 예각의 삼각비 연산",
    "category": "삼각비의 뜻",
    "tags": [
      "일차함수",
      "기울기",
      "삼각비"
    ],
    "content": "그림과 같이 기울기가 $-\\dfrac{3}{4}$이고 점 $(4, 3)$을 지나는 직선이 $x$축, $y$축과 만나는 점을 각각 $\\mathrm{A}$, $\\mathrm{B}$라 하자. $\\angle\\mathrm{BAO} = a^\\circ$, $\\angle\\mathrm{ABO} = b^\\circ$라 할 때, $\\sin a^\\circ + \\cos b^\\circ - \\tan a^\\circ$의 값은? (4점)",
    "choices": [
      "$\\dfrac{3}{20}$",
      "$\\dfrac{3}{10}$",
      "$\\dfrac{9}{20}$",
      "$\\dfrac{3}{5}$",
      "$\\dfrac{19}{20}$"
    ],
    "answer": "③",
    "solution": "기울기가 $-\\dfrac{3}{4}$이고 점 $(4, 3)$을 지나는 직선의 방정식은 $y = -\\dfrac{3}{4}x + 6$이다.\n$x$절편은 $\\mathrm{A}(8, 0)$, $y$절편은 $\\mathrm{B}(0, 6)$이므로 $\\overline{\\mathrm{OA}} = 8$, $\\overline{\\mathrm{OB}} = 6$, $\\overline{\\mathrm{AB}} = \\sqrt{8^2 + 6^2} = 10$이다.\n직각삼각형 $\\mathrm{AOB}$에서 $\\sin a^\\circ = \\dfrac{6}{10} = \\dfrac{3}{5}$, $\\cos b^\\circ = \\dfrac{6}{10} = \\dfrac{3}{5}$, $\\tan a^\\circ = \\dfrac{6}{8} = \\dfrac{3}{4}$이므로\n$\\sin a^\\circ + \\cos b^\\circ - \\tan a^\\circ = \\dfrac{3}{5} + \\dfrac{3}{5} - \\dfrac{3}{4} = \\dfrac{6}{5} - \\dfrac{3}{4} = \\dfrac{9}{20}$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_왕운중_2학기_중간_중3_유사2_plans/q06-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음의 기울기 -3/4과 제1사분면 절편 6-8-10 직각삼각형으로 삼각비 연산을 구성했다.",
    "primaryMethod": "직선 방정식 $y=-\\frac{3}{4}x+6$에서 절편 $\\overline{\\mathrm{OA}}=8, \\overline{\\mathrm{OB}}=6$과 빗변 $10$을 구한다.",
    "decisiveStep": "$\\frac{3}{5}+\\frac{3}{5}-\\frac{3}{4} = \\frac{9}{20}$을 계산하는 단계",
    "crossConceptKeys": [
      "CC_LINE_SLOPE_TANGENT"
    ],
    "conditionKeys": [
      "COND_RIGHT_TRIANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_왕운중_2학기_중간_중3_유사2/q06-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-055",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_BASIC_RELATION"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "삼각비 표를 이용한 각도 역산 및 일차식 계산",
    "category": "삼각비의 뜻",
    "tags": [
      "삼각비의 표",
      "각도 구하기"
    ],
    "content": "(7~8번) 아래 삼각비의 표를 이용하여 다음 물음에 답하시오.<br><table border=\"1\" style=\"border-collapse:collapse; text-align:center;\"><tr><th>각도</th><th>사인($\\sin$)</th><th>코사인($\\cos$)</th><th>탄젠트($\\tan$)</th></tr><tr><td>$21^\\circ$</td><td>$0.3584$</td><td>$0.9336$</td><td>$0.3839$</td></tr><tr><td>$22^\\circ$</td><td>$0.3746$</td><td>$0.9272$</td><td>$0.4040$</td></tr><tr><td>$23^\\circ$</td><td>$0.3907$</td><td>$0.9205$</td><td>$0.4245$</td></tr><tr><td>$24^\\circ$</td><td>$0.4067$</td><td>$0.9135$</td><td>$0.4452$</td></tr></table><br>$\\cos x^\\circ \\approx 0.9272$, $\\tan y^\\circ \\approx 0.4452$를 만족하는 표 안의 각 $x^\\circ$, $y^\\circ$에 대하여 $2y - x$의 값은? (4점)",
    "choices": [
      "$20$",
      "$22$",
      "$24$",
      "$25$",
      "$26$"
    ],
    "answer": "⑤",
    "solution": "표에서 $\\cos 22^\\circ = 0.9272$이므로 $x = 22$이고, $\\tan 24^\\circ = 0.4452$이므로 $y = 24$이다.\n따라서 $2y - x = 2 \\times 24 - 22 = 48 - 22 = 26$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "표 각도를 21°~24°로 바꾸고 단순 합 x+y 대신 2y-x를 구하게 했다.",
    "primaryMethod": "삼각비의 표에서 $\\cos x^\\circ=0.9272$, $\\tan y^\\circ=0.4452$에 해당하는 각을 읽어 대입한다.",
    "decisiveStep": "$x=22, y=24$에서 $2(24)-22=26$을 계산하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-058",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_SPECIAL_ANGLE"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "직각삼각형에서 삼각비의 표를 이용한 두 변의 합",
    "category": "삼각비와 길이",
    "tags": [
      "삼각비의 표",
      "변의 길이"
    ],
    "content": "위 삼각비의 표를 이용하여 $\\angle\\mathrm{B} = 90^\\circ$, $\\angle\\mathrm{A} = 24^\\circ$, $\\overline{\\mathrm{AC}} = 100$인 직각삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{AB}} + \\overline{\\mathrm{BC}}$의 값을 구하면? (4점)",
    "choices": [
      "$85.87$",
      "$130.68$",
      "$132.02$",
      "$135.87$",
      "$140.67$"
    ],
    "answer": "③",
    "solution": "$\\angle\\mathrm{B} = 90^\\circ$이므로 $\\overline{\\mathrm{AB}} = 100 \\cos 24^\\circ = 100 \\times 0.9135 = 91.35$, $\\overline{\\mathrm{BC}} = 100 \\sin 24^\\circ = 100 \\times 0.4067 = 40.67$이다.\n따라서 $\\overline{\\mathrm{AB}} + \\overline{\\mathrm{BC}} = 91.35 + 40.67 = 132.02$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_왕운중_2학기_중간_중3_유사2_plans/q08-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "24° 표를 연계해 두 직각변의 차 대신 합 AB+BC를 구하게 했다.",
    "primaryMethod": "$\\overline{\\mathrm{AB}}=100\\cos 24^\\circ$, $\\overline{\\mathrm{BC}}=100\\sin 24^\\circ$를 표에서 읽어 더한다.",
    "decisiveStep": "$91.35 + 40.67 = 132.02$를 계산하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RIGHT_TRIANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_왕운중_2학기_중간_중3_유사2/q08-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-059",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": "TPL_TRIG_APPLICATION_DIRECT_MEASURE"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "예각과 빗변이 주어진 직각삼각형의 넓이 구하기",
    "category": "삼각비와 길이",
    "tags": [
      "직각삼각형의 넓이",
      "삼각비"
    ],
    "content": "다음 그림과 같은 $\\angle\\mathrm{B} = 90^\\circ$인 직각삼각형 $\\mathrm{ABC}$에서 $\\angle\\mathrm{A} = 55^\\circ$, $\\overline{\\mathrm{AC}} = 10$일 때, $\\triangle\\mathrm{ABC}$의 넓이의 근삿값은? (단, $\\sin 55^\\circ \\approx 0.82$, $\\cos 55^\\circ \\approx 0.57$, $\\tan 55^\\circ \\approx 1.43$) (4점)",
    "choices": [
      "$13.90$",
      "$20.37$",
      "$22.37$",
      "$23.37$",
      "$46.74$"
    ],
    "answer": "④",
    "solution": "$\\overline{\\mathrm{AB}} = 10 \\cos 55^\\circ = 10 \\times 0.57 = 5.7$, $\\overline{\\mathrm{BC}} = 10 \\sin 55^\\circ = 10 \\times 0.82 = 8.2$이다.\n따라서 $\\triangle\\mathrm{ABC}$의 넓이는 $\\dfrac{1}{2} \\times 5.7 \\times 8.2 = 23.37$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_왕운중_2학기_중간_중3_유사2_plans/q09-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "둘레 길이 구하기를 직각삼각형의 넓이 구하기로 전환하고 여각 55°를 사용했다.",
    "primaryMethod": "두 직각변 $\\overline{\\mathrm{AB}}=5.7, \\overline{\\mathrm{BC}}=8.2$를 구한 뒤 $\\frac{1}{2}\\times\\text{밑변}\\times\\text{높이}$로 넓이를 구한다.",
    "decisiveStep": "$\\frac{1}{2}\\times 5.7\\times 8.2 = 23.37$을 계산하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RIGHT_TRIANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_왕운중_2학기_중간_중3_유사2/q09-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-061",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": null
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "대각선으로 분할한 사각형의 넓이 구하기",
    "category": "삼각비의 활용",
    "tags": [
      "사각형의 넓이",
      "둔각삼각형 넓이"
    ],
    "content": "다음 $\\square\\mathrm{ABCD}$에서 $\\overline{\\mathrm{AB}} = \\overline{\\mathrm{BC}} = 7$, $\\angle\\mathrm{B} = 60^\\circ$이고 $\\overline{\\mathrm{AD}} = 3$, $\\overline{\\mathrm{CD}} = 5$, $\\angle\\mathrm{ADC} = 120^\\circ$일 때, $\\square\\mathrm{ABCD}$의 넓이는? (4점)",
    "choices": [
      "$\\dfrac{49\\sqrt{3}}{4}$",
      "$\\dfrac{57\\sqrt{3}}{4}$",
      "$15\\sqrt{3}$",
      "$16\\sqrt{3}$",
      "$32\\sqrt{3}$"
    ],
    "answer": "④",
    "solution": "대각선 $\\mathrm{AC}$를 그어 $\\square\\mathrm{ABCD}$를 $\\triangle\\mathrm{ABC}$와 $\\triangle\\mathrm{ADC}$로 나누자.\n$\\triangle\\mathrm{ABC}$에서 $\\triangle\\mathrm{ABC} = \\dfrac{1}{2} \\times 7 \\times 7 \\times \\sin 60^\\circ = \\dfrac{49\\sqrt{3}}{4}$이다.\n$\\triangle\\mathrm{ADC}$에서 $\\angle\\mathrm{ADC} = 120^\\circ$이므로 $\\triangle\\mathrm{ADC} = \\dfrac{1}{2} \\times 3 \\times 5 \\times \\sin(180^\\circ - 120^\\circ) = \\dfrac{15}{2} \\times \\dfrac{\\sqrt{3}}{2} = \\dfrac{15\\sqrt{3}}{4}$이다.\n따라서 $\\square\\mathrm{ABCD}$의 넓이는 $\\dfrac{49\\sqrt{3}}{4} + \\dfrac{15\\sqrt{3}}{4} = \\dfrac{64\\sqrt{3}}{4} = 16\\sqrt{3}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_왕운중_2학기_중간_중3_유사2_plans/q10-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "60° 정삼각형과 120° 삼각형이 한 대각선 AC=7을 공유하도록 기하학적 정합성을 맞추어 넓이를 구하게 했다.",
    "primaryMethod": "대각선 $\\mathrm{AC}$로 분할해 $\\triangle\\mathrm{ABC}$($60^\\circ$)와 $\\triangle\\mathrm{ADC}$($120^\\circ$) 넓이를 합한다.",
    "decisiveStep": "$\\frac{49\\sqrt{3}}{4} + \\frac{15\\sqrt{3}}{4} = 16\\sqrt{3}$을 구하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_TRIANGLE_AREA"
    ],
    "conditionKeys": [
      "COND_QUAD_SPLIT"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_왕운중_2학기_중간_중3_유사2/q10-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-062",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": null
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "삼각비 방정식으로 특수각 x를 구해 식의 값 계산하기",
    "category": "특수각의 삼각비",
    "tags": [
      "특수각의 삼각비",
      "각도 구하기"
    ],
    "content": "$\\sin(2x - 15^\\circ) = \\dfrac{\\sqrt{2}}{2}$일 때, $\\cos x \\times \\tan 2x$의 값은? (단, $7.5^\\circ < x < 52.5^\\circ$) (4점)",
    "choices": [
      "$\\dfrac{\\sqrt{3}}{2}$",
      "$\\dfrac{3}{2}$",
      "$\\sqrt{3}$",
      "$2$",
      "$\\dfrac{3\\sqrt{3}}{2}$"
    ],
    "answer": "②",
    "solution": "$7.5^\\circ < x < 52.5^\\circ$에서 $0^\\circ < 2x - 15^\\circ < 90^\\circ$이다.\n$\\sin 45^\\circ = \\dfrac{\\sqrt{2}}{2}$이므로 $2x - 15^\\circ = 45^\\circ$, 즉 $x = 30^\\circ$이다.\n따라서 $\\cos 30^\\circ \\times \\tan 60^\\circ = \\dfrac{\\sqrt{3}}{2} \\times \\sqrt{3} = \\dfrac{3}{2}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "tan(x+15°)=1 대신 일차식 sin(2x-15°)=√2/2를 풀어 x=30°를 구하게 했다.",
    "primaryMethod": "예각 범위에서 $\\sin 45^\\circ=\\frac{\\sqrt{2}}{2}$임을 이용해 $x=30^\\circ$를 구하고 식에 대입한다.",
    "decisiveStep": "$2x-15^\\circ=45^\\circ$에서 $x=30^\\circ$, $\\cos 30^\\circ\\tan 60^\\circ=\\frac{3}{2}$을 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_ACUTE_ANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-057",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_SPECIAL_ANGLE"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "내각의 비가 1:1:2인 직각이등변삼각형의 삼각비 식",
    "category": "특수각의 삼각비",
    "tags": [
      "특수각의 삼각비",
      "내각의 비"
    ],
    "content": "세 내각의 비가 $\\angle\\mathrm{A} : \\angle\\mathrm{B} : \\angle\\mathrm{C} = 1 : 1 : 2$인 $\\triangle\\mathrm{ABC}$에서 $\\sin A \\times \\cos B + \\tan A - \\sin C$의 값은? (4점)",
    "choices": [
      "$2$",
      "$\\dfrac{3}{2}$",
      "$1$",
      "$\\dfrac{\\sqrt{2}}{2}$",
      "$\\dfrac{1}{2}$"
    ],
    "answer": "⑤",
    "solution": "세 내각의 비가 $1 : 1 : 2$이고 합이 $180^\\circ$이므로 $\\angle\\mathrm{A} = 45^\\circ$, $\\angle\\mathrm{B} = 45^\\circ$, $\\angle\\mathrm{C} = 90^\\circ$이다.\n따라서 $\\sin 45^\\circ \\times \\cos 45^\\circ + \\tan 45^\\circ - \\sin 90^\\circ = \\dfrac{\\sqrt{2}}{2} \\times \\dfrac{\\sqrt{2}}{2} + 1 - 1 = \\dfrac{1}{2}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "1:2:3 비율 대신 1:1:2 비율로 45°-45°-90° 직각이등변삼각형과 sin 90°를 다루게 했다.",
    "primaryMethod": "비례배분으로 $45^\\circ, 45^\\circ, 90^\\circ$를 구해 특수각 및 $90^\\circ$ 삼각비 값을 대입한다.",
    "decisiveStep": "$\\frac{1}{2} + 1 - 1 = \\frac{1}{2}$을 계산하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-058",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_SPECIAL_ANGLE"
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "직각삼각형 빗변 수선으로 나뉜 두 예각의 삼각비 나눗셈",
    "category": "삼각비의 활용",
    "tags": [
      "직각삼각형 닮음",
      "삼각비"
    ],
    "content": "그림과 같이 $\\angle\\mathrm{A} = 90^\\circ$인 직각삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{AD}} \\perp \\overline{\\mathrm{BC}}$이고 $\\overline{\\mathrm{AB}} = 6$, $\\overline{\\mathrm{AC}} = 8$이다. $\\angle\\mathrm{BAD} = x^\\circ$, $\\angle\\mathrm{CAD} = y^\\circ$일 때, $\\cos x^\\circ \\div \\tan y^\\circ$의 값은? (4점)",
    "choices": [
      "$\\dfrac{2}{5}$",
      "$\\dfrac{9}{20}$",
      "$\\dfrac{3}{5}$",
      "$\\dfrac{3}{4}$",
      "$\\dfrac{4}{5}$"
    ],
    "answer": "③",
    "solution": "직각삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{BC}} = \\sqrt{6^2 + 8^2} = 10$이다.\n$\\overline{\\mathrm{AD}} \\perp \\overline{\\mathrm{BC}}$이므로 $\\angle\\mathrm{BAD} = \\angle\\mathrm{C} = x^\\circ$, $\\angle\\mathrm{CAD} = \\angle\\mathrm{B} = y^\\circ$이다.\n따라서 $\\cos x^\\circ = \\cos C = \\dfrac{8}{10} = \\dfrac{4}{5}$, $\\tan y^\\circ = \\tan B = \\dfrac{8}{6} = \\dfrac{4}{3}$이므로\n$\\cos x^\\circ \\div \\tan y^\\circ = \\dfrac{4}{5} \\div \\dfrac{4}{3} = \\dfrac{4}{5} \\times \\dfrac{3}{4} = \\dfrac{3}{5}$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_왕운중_2학기_중간_중3_유사2_plans/q13-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "6-8-10 직각삼각형으로 바꾸고 곱셈 대신 나눗셈 cos x° ÷ tan y°를 계산하게 했다.",
    "primaryMethod": "닮음으로 $x^\\circ=\\angle\\mathrm{C}$, $y^\\circ=\\angle\\mathrm{B}$임을 찾아 큰 직각삼각형에서 삼각비를 읽는다.",
    "decisiveStep": "$\\frac{4}{5} \\div \\frac{4}{3} = \\frac{3}{5}$을 계산하는 단계",
    "crossConceptKeys": [
      "CC_TRIANGLE_SIMILARITY"
    ],
    "conditionKeys": [
      "COND_RIGHT_TRIANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_왕운중_2학기_중간_중3_유사2/q13-problem.svg",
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
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "45°<x<90° 범위에서 근호와 제곱 식 간단히 하기",
    "category": "삼각비의 관계",
    "tags": [
      "삼각비의 대소",
      "제곱근의 성질"
    ],
    "content": "$45^\\circ < x < 90^\\circ$일 때, $\\sqrt{(1 - \\tan x)^2} + \\sqrt{(\\tan x - \\tan 45^\\circ)^2}$을 간단히 하면? (4점)",
    "choices": [
      "$0$",
      "$2$",
      "$2\\tan x - 2$",
      "$2 - 2\\tan x$",
      "$2\\tan x$"
    ],
    "answer": "③",
    "solution": "$45^\\circ < x < 90^\\circ$일 때 $\\tan x > \\tan 45^\\circ = 1$이므로 $1 - \\tan x < 0$, $\\tan x - \\tan 45^\\circ > 0$이다.\n따라서 $\\sqrt{(1 - \\tan x)^2} = -(1 - \\tan x) = \\tan x - 1$, $\\sqrt{(\\tan x - 1)^2} = \\tan x - 1$이므로\n$(\\tan x - 1) + (\\tan x - 1) = 2\\tan x - 2$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각 범위를 45°<x<90°로 바꾸어 tan x > 1 부호 판별을 수행하게 했다.",
    "primaryMethod": "$45^\\circ < x < 90^\\circ$에서 $\\tan x > 1$임을 이용해 두 제곱근의 부호를 결정한다.",
    "decisiveStep": "두 식이 모두 $\\tan x - 1$이 되어 합 $2\\tan x - 2$를 얻는 단계",
    "crossConceptKeys": [
      "CC_RADICAL_SQUARE"
    ],
    "conditionKeys": [
      "COND_ANGLE_RANGE"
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
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "양쪽 지점에서 올려다본 열기구의 높이 구하기",
    "category": "삼각비의 활용",
    "tags": [
      "높이 측정",
      "반대편 시점"
    ],
    "content": "그림과 같이 두 지점 $\\mathrm{A}$와 $\\mathrm{B}$에서 하늘에 떠 있는 열기구 $\\mathrm{C}$를 올려다본 각의 크기가 각각 $30^\\circ$와 $60^\\circ$이다. 열기구에서 지면에 내린 수선의 발 $\\mathrm{H}$가 선분 $\\mathrm{AB}$ 위에 있고 $\\overline{\\mathrm{AB}} = 80\\,\\text{m}$일 때, 지면에서 열기구까지의 높이 $\\overline{\\mathrm{CH}}$는? (5점)",
    "choices": [
      "$40\\sqrt{3}\\,\\text{m}$",
      "$30\\sqrt{3}\\,\\text{m}$",
      "$40\\,\\text{m}$",
      "$36\\,\\text{m}$",
      "$20\\sqrt{3}\\,\\text{m}$"
    ],
    "answer": "⑤",
    "solution": "열기구의 높이를 $\\overline{\\mathrm{CH}} = h\\,\\text{m}$라 하면\n$\\overline{\\mathrm{AH}} = \\dfrac{h}{\\tan 30^\\circ} = \\sqrt{3}h$, $\\overline{\\mathrm{BH}} = \\dfrac{h}{\\tan 60^\\circ} = \\dfrac{\\sqrt{3}}{3}h$이다.\n점 $\\mathrm{H}$가 선분 $\\mathrm{AB}$ 위에 있으므로 $\\overline{\\mathrm{AH}} + \\overline{\\mathrm{BH}} = 80$에서\n$\\left(\\sqrt{3} + \\dfrac{\\sqrt{3}}{3}\\right)h = \\dfrac{4\\sqrt{3}}{3}h = 80 \\implies h = 80 \\times \\dfrac{3}{4\\sqrt{3}} = \\dfrac{60}{\\sqrt{3}} = 20\\sqrt{3}\\,\\text{m}$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_왕운중_2학기_중간_중3_유사2_plans/q15-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "같은 방향 45°·60°를 반대편 30°·60° 배치로 바꾸어 합 방정식을 세우게 했다.",
    "primaryMethod": "$\\overline{\\mathrm{AH}}=\\sqrt{3}h$와 $\\overline{\\mathrm{BH}}=\\frac{\\sqrt{3}}{3}h$의 합이 $80$임을 푼다.",
    "decisiveStep": "$\\frac{4\\sqrt{3}}{3}h = 80$에서 $h = 20\\sqrt{3}\\,\\text{m}$를 구하는 단계",
    "crossConceptKeys": [
      "CC_RATIONALIZATION"
    ],
    "conditionKeys": [
      "COND_COLLINEAR_POINTS"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_왕운중_2학기_중간_중3_유사2/q15-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-064",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": null
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "반원 접선 직각삼각형에서 45° 각으로 반각 탄젠트 구하기",
    "category": "삼각비의 활용",
    "tags": [
      "반원",
      "특수각",
      "분모의 유리화"
    ],
    "content": "지름이 $DB$이고 중심이 $O$인 반원의 호 위에 점 $A$가 있다. 점 $A$에서 지름 $DB$에 내린 수선의 발을 $C$라 하자. 점 $C$가 선분 $DO$ 위에 있고 $\\angle AOC=45^\\circ$, $AC=4$일 때, $\\angle ABC=x^\\circ$에 대하여 $\\tan x^\\circ$의 값은? (5점)",
    "choices": [
      "$\\sqrt{2} - 1$",
      "$2 - \\sqrt{2}$",
      "$\\dfrac{\\sqrt{2}}{2}$",
      "$\\sqrt{2}$",
      "$\\sqrt{2} + 1$"
    ],
    "answer": "①",
    "solution": "직각삼각형 $\\mathrm{ACO}$에서 $\\angle\\mathrm{ACO} = 90^\\circ$, $\\angle\\mathrm{AOC} = 45^\\circ$이므로 직각이등변삼각형이다.\n따라서 $\\overline{\\mathrm{OC}} = \\overline{\\mathrm{AC}} = 4$이고, 반지름 $\\overline{\\mathrm{AO}} = \\overline{\\mathrm{OB}} = 4\\sqrt{2}$이다.\n세 점 $\\mathrm{C}, \\mathrm{O}, \\mathrm{B}$가 일직선 위에 있으므로 $\\overline{\\mathrm{CB}} = \\overline{\\mathrm{CO}} + \\overline{\\mathrm{OB}} = 4 + 4\\sqrt{2}$이다.\n직각삼각형 $\\mathrm{ACB}$에서 $\\tan x^\\circ = \\dfrac{\\overline{\\mathrm{AC}}}{\\overline{\\mathrm{CB}}} = \\dfrac{4}{4 + 4\\sqrt{2}} = \\dfrac{1}{\\sqrt{2} + 1} = \\sqrt{2} - 1$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_왕운중_2학기_중간_중3_유사2_plans/q16-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중심각을 30°에서 45°로 바꾸어 22.5°의 탄젠트 값 √2-1을 기하적으로 유도하게 했다.",
    "primaryMethod": "직각이등변삼각형 $\\mathrm{ACO}$에서 반지름 $4\\sqrt{2}$와 $\\overline{\\mathrm{OC}}=4$를 구해 $\\tan x^\\circ$를 유리화한다.",
    "decisiveStep": "$\\frac{4}{4+4\\sqrt{2}} = \\frac{1}{\\sqrt{2}+1} = \\sqrt{2}-1$을 구하는 단계",
    "crossConceptKeys": [
      "CC_RATIONALIZATION"
    ],
    "conditionKeys": [
      "COND_RIGHT_TRIANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_왕운중_2학기_중간_중3_유사2/q16-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-065",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": "TPL_TRIG_APPLICATION_CHAINED_MEASURE"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "세 조건으로 이차함수 결정 후 a-b+c 값 구하기",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수",
      "대칭축",
      "평행이동"
    ],
    "content": "이차함수 $f(x) = ax^2 + bx + c$의 그래프가 다음 조건을 모두 만족시킬 때, $a - b + c$의 값은? (5점)<br><div style=\"border:1px solid #000; padding:8px; margin:6px 0;\">(가) $f(-1) = f(5)$<br>(나) 꼭짓점은 직선 $y = -2x + 7$ 위에 있다.<br>(다) 이차함수 $y = 3x^2$의 그래프를 평행이동하여 완전히 포갤 수 있다.</div>",
    "choices": [
      "$33$",
      "$30$",
      "$27$",
      "$15$",
      "$6$"
    ],
    "answer": "②",
    "solution": "조건 (가)에서 $f(-1) = f(5)$이므로 그래프의 대칭축은 $x = \\dfrac{-1 + 5}{2} = 2$이다.\n조건 (나)에서 꼭짓점의 $x$좌표가 $2$이므로 $y$좌표는 $-2(2) + 7 = 3$, 즉 꼭짓점은 $(2, 3)$이다.\n조건 (다)에서 $a = 3$이므로 $f(x) = 3(x - 2)^2 + 3$이다.\n구하는 값 $a - b + c = f(-1)$이므로 $f(-1) = 3(-1 - 2)^2 + 3 = 3 \\times 9 + 3 = 30$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대칭축 x=2, 꼭짓점 (2,3), 폭 a=3으로 식을 세운 뒤 a+b+c 대신 a-b+c=f(-1)을 구하게 했다.",
    "primaryMethod": "$f(-1)=f(5)$로 대칭축 $x=2$를 찾고 $f(x)=3(x-2)^2+3$에 $x=-1$을 대입한다.",
    "decisiveStep": "$a-b+c = f(-1) = 3(-3)^2+3 = 30$을 구하는 단계",
    "crossConceptKeys": [
      "CC_LINEAR_FUNCTION"
    ],
    "conditionKeys": [
      "COND_SYMMETRY"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-054",
    "problemTypeKey": "PT_H1_QUADRATIC_RECONSTRUCTION",
    "templateKey": null
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "밑각 두 개와 밑변 길이로 삼각형의 높이 표현하기",
    "category": "삼각비의 활용",
    "tags": [
      "삼각형의 높이",
      "여각"
    ],
    "content": "그림과 같이 $\\triangle\\mathrm{ABC}$의 꼭짓점 $\\mathrm{A}$에서 $\\overline{\\mathrm{BC}}$에 내린 수선의 발을 $\\mathrm{H}$라 하자. $\\overline{\\mathrm{BC}} = 12$이고 $\\angle\\mathrm{B} = 50^\\circ$, $\\angle\\mathrm{C} = 70^\\circ$일 때, 다음 중 $\\overline{\\mathrm{AH}}$의 길이를 나타내는 식은? (5점)",
    "choices": [
      "$\\dfrac{12}{\\tan 40^\\circ + \\tan 20^\\circ}$",
      "$\\dfrac{12}{\\tan 50^\\circ + \\tan 70^\\circ}$",
      "$\\dfrac{12}{\\tan 40^\\circ - \\tan 20^\\circ}$",
      "$\\dfrac{12}{\\tan 70^\\circ - \\tan 50^\\circ}$",
      "$12(\\tan 40^\\circ + \\tan 20^\\circ)$"
    ],
    "answer": "①",
    "solution": "직각삼각형 $\\mathrm{ABH}$에서 $\\angle\\mathrm{BAH} = 90^\\circ - 50^\\circ = 40^\\circ$이므로 $\\overline{\\mathrm{BH}} = \\overline{\\mathrm{AH}} \\tan 40^\\circ$이다.\n직각삼각형 $\\mathrm{ACH}$에서 $\\angle\\mathrm{CAH} = 90^\\circ - 70^\\circ = 20^\\circ$이므로 $\\overline{\\mathrm{CH}} = \\overline{\\mathrm{AH}} \\tan 20^\\circ$이다.\n$\\overline{\\mathrm{BH}} + \\overline{\\mathrm{CH}} = \\overline{\\mathrm{BC}} = 12$이므로\n$\\overline{\\mathrm{AH}}(\\tan 40^\\circ + \\tan 20^\\circ) = 12 \\implies \\overline{\\mathrm{AH}} = \\dfrac{12}{\\tan 40^\\circ + \\tan 20^\\circ}$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_왕운중_2학기_중간_중3_유사2_plans/q18-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "꼭지각 대신 두 밑각 50°, 70°를 주어 여각 40°, 20°를 먼저 구한 뒤 높이 공식을 세우게 했다.",
    "primaryMethod": "여각 $\\angle\\mathrm{BAH}=40^\\circ, \\angle\\mathrm{CAH}=20^\\circ$를 구해 $\\overline{\\mathrm{BH}}+\\overline{\\mathrm{CH}}=12$를 정리한다.",
    "decisiveStep": "$\\overline{\\mathrm{AH}}(\\tan 40^\\circ+\\tan 20^\\circ)=12$를 정리하는 단계",
    "crossConceptKeys": [
      "CC_COMPLEMENTARY_ANGLE"
    ],
    "conditionKeys": [
      "COND_ACUTE_TRIANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_왕운중_2학기_중간_중3_유사2/q18-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-065",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": "TPL_TRIG_APPLICATION_CHAINED_MEASURE"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "단답형 1",
    "sourceOrdinal": 19,
    "points": 4,
    "score": 4,
    "questionType": "단답형",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "무게중심 삼각형 넓이로부터 원래 삼각형 한 변의 길이 역산",
    "category": "삼각비의 활용",
    "tags": [
      "단답형",
      "무게중심",
      "삼각형의 넓이"
    ],
    "content": "【단답형 1】 그림에서 점 $\\mathrm{G}$는 $\\triangle\\mathrm{ABC}$의 무게중심이고 $\\triangle\\mathrm{ABG}$의 넓이가 $6\\sqrt{3}\\,\\text{cm}^2$이다. $\\overline{\\mathrm{AC}} = 6\\,\\text{cm}$, $\\angle\\mathrm{C} = 60^\\circ$일 때, $\\overline{\\mathrm{BC}}$의 길이를 구하시오. (4점)",
    "choices": [],
    "answer": "$12\\,\\text{cm}$",
    "solution": "점 $\\mathrm{G}$가 $\\triangle\\mathrm{ABC}$의 무게중심이므로 $\\triangle\\mathrm{ABC} = 3 \\times \\triangle\\mathrm{ABG} = 3 \\times 6\\sqrt{3} = 18\\sqrt{3}\\,\\text{cm}^2$이다.\n$\\triangle\\mathrm{ABC} = \\dfrac{1}{2} \\times \\overline{\\mathrm{AC}} \\times \\overline{\\mathrm{BC}} \\times \\sin 60^\\circ = \\dfrac{1}{2} \\times 6 \\times \\overline{\\mathrm{BC}} \\times \\dfrac{\\sqrt{3}}{2} = \\dfrac{3\\sqrt{3}}{2}\\overline{\\mathrm{BC}}$이므로\n$\\dfrac{3\\sqrt{3}}{2}\\overline{\\mathrm{BC}} = 18\\sqrt{3} \\implies \\overline{\\mathrm{BC}} = 12\\,\\text{cm}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_왕운중_2학기_중간_중3_유사2_plans/q19-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "변을 주고 △ABG 넓이를 묻던 문제를 △ABG 넓이를 주고 변 BC 길이를 역산하게 했다.",
    "primaryMethod": "$\\triangle\\mathrm{ABC}=3\\triangle\\mathrm{ABG}=18\\sqrt{3}$을 구한 뒤 삼각형 넓이 공식으로 $\\overline{\\mathrm{BC}}$를 푼다.",
    "decisiveStep": "$\\frac{3\\sqrt{3}}{2}\\overline{\\mathrm{BC}}=18\\sqrt{3}$에서 $\\overline{\\mathrm{BC}}=12\\,\\text{cm}$를 구하는 단계",
    "crossConceptKeys": [
      "CC_CENTROID"
    ],
    "conditionKeys": [
      "COND_CENTROID"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_왕운중_2학기_중간_중3_유사2/q19-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-061",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": null
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "단답형 2",
    "sourceOrdinal": 20,
    "points": 4,
    "score": 4,
    "questionType": "단답형",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "30°와 60° 올려다본 각을 이용한 산의 높이 구하기",
    "category": "삼각비의 활용",
    "tags": [
      "단답형",
      "산의 높이"
    ],
    "content": "【단답형 2】 그림과 같이 $90\\,\\text{m}$ 떨어진 두 지점 $\\mathrm{B}$와 $\\mathrm{C}$에서 산의 꼭대기 $\\mathrm{A}$지점을 올려다본 각의 크기가 각각 $30^\\circ$와 $60^\\circ$이다. 이 산의 높이를 구하시오. (단, $B$, $C$, $H$는 이 순서로 수평선 위에 있고 $H$는 $A$에서 이 직선에 내린 수선의 발이다.) (4점)",
    "choices": [],
    "answer": "$45\\sqrt{3}\\,\\text{m}$",
    "solution": "산의 높이를 $\\overline{\\mathrm{AH}} = h\\,\\text{m}$라 하자.\n$\\overline{\\mathrm{BH}} = \\dfrac{h}{\\tan 30^\\circ} = \\sqrt{3}h$, $\\overline{\\mathrm{CH}} = \\dfrac{h}{\\tan 60^\\circ} = \\dfrac{\\sqrt{3}}{3}h$이다.\n$\\overline{\\mathrm{BC}} = \\overline{\\mathrm{BH}} - \\overline{\\mathrm{CH}} = \\left(\\sqrt{3} - \\dfrac{\\sqrt{3}}{3}\\right)h = \\dfrac{2\\sqrt{3}}{3}h = 90$\n따라서 $h = 90 \\times \\dfrac{3}{2\\sqrt{3}} = \\dfrac{135}{\\sqrt{3}} = 45\\sqrt{3}\\,\\text{m}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_왕운중_2학기_중간_중3_유사2_plans/q20-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "45°·60° 대신 30°·60°를 사용하여 무리수 유리화를 통해 깔끔한 45√3을 얻게 했다.",
    "primaryMethod": "$\\overline{\\mathrm{BH}}=\\sqrt{3}h$, $\\overline{\\mathrm{CH}}=\\frac{\\sqrt{3}}{3}h$의 차가 $90$임을 이용해 $h$를 구한다.",
    "decisiveStep": "$\\frac{2\\sqrt{3}}{3}h = 90$에서 $h = 45\\sqrt{3}\\,\\text{m}$를 구하는 단계",
    "crossConceptKeys": [
      "CC_RATIONALIZATION"
    ],
    "conditionKeys": [
      "COND_COLLINEAR_POINTS"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_왕운중_2학기_중간_중3_유사2/q20-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-064",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": null
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "서술형 1",
    "sourceOrdinal": 21,
    "points": 6,
    "score": 6,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "이차함수 표준형 변환과 꼭짓점·y절편 삼각형 넓이에서 상수 k 구하기",
    "category": "이차함수와 그래프",
    "tags": [
      "서술형",
      "이차함수",
      "삼각형의 넓이"
    ],
    "content": "【서술형 1】 다음 그림과 같이 이차함수 $y = \\dfrac{1}{2}x^2 - 3x + k$ ($k > 0$)의 그래프의 꼭짓점을 $\\mathrm{A}$, $y$축과의 교점을 $\\mathrm{B}$라 하자. (6점)<br>(1) 이차함수를 $y = a(x - p)^2 + q$의 꼴로 변형하시오. (3점)<br>(2) 꼭짓점 $\\mathrm{A}$의 좌표를 구하시오. (1점)<br>(3) $\\triangle\\mathrm{AOB}$의 넓이가 $9$일 때, 양수 $k$의 값을 구하시오. (2점)",
    "choices": [],
    "answer": "(1) $y = \\dfrac{1}{2}(x - 3)^2 + k - \\dfrac{9}{2}$; (2) $\\mathrm{A}\\left(3, k - \\dfrac{9}{2}\\right)$; (3) $k = 6$",
    "solution": "(1) $y = \\dfrac{1}{2}(x^2 - 6x) + k = \\dfrac{1}{2}(x^2 - 6x + 9 - 9) + k = \\dfrac{1}{2}(x - 3)^2 + k - \\dfrac{9}{2}$\n(2) (1)에 의해 꼭짓점 $\\mathrm{A}$의 좌표는 $\\left(3, k - \\dfrac{9}{2}\\right)$이다.\n(3) $y$축과의 교점은 $\\mathrm{B}(0, k)$이고 $k > 0$이므로 $\\overline{\\mathrm{OB}} = k$이다. 꼭짓점 $\\mathrm{A}$에서 $y$축까지의 거리는 $3$이므로\n$\\triangle\\mathrm{AOB} = \\dfrac{1}{2} \\times \\overline{\\mathrm{OB}} \\times 3 = \\dfrac{3}{2}k = 9 \\implies k = 6$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "piecewise-polynomial-spike-v1",
      "planPath": "21_왕운중_2학기_중간_중3_유사2_plans/q21-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "아래로 볼록 포물선과 홀수 일차항 계수(-3)를 도입해 표준형 변환과 넓이 방정식을 풀게 했다.",
    "primaryMethod": "완전제곱식으로 표준형을 구한 뒤 밑변 $\\overline{\\mathrm{OB}}=k$, 높이 $3$인 $\\triangle\\mathrm{AOB}$ 넓이 식을 세운다.",
    "decisiveStep": "$\\frac{1}{2}\\times k \\times 3 = 9$에서 $k=6$을 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_왕운중_2학기_중간_중3_유사2/q21-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-051",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "서술형 2",
    "sourceOrdinal": 22,
    "points": 7,
    "score": 7,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "모선과 밑면 각도가 30°인 원뿔의 부피 구하기",
    "category": "삼각비의 활용",
    "tags": [
      "서술형",
      "원뿔의 부피",
      "삼각비"
    ],
    "content": "【서술형 2】 그림은 원뿔의 축을 포함하는 평면으로 자른 단면이다. 이 원뿔은 모선의 길이가 $8\\,\\text{cm}$이고 모선과 밑면이 이루는 각의 크기가 $30^\\circ$이다. 이 원뿔의 부피를 구하고 그 풀이과정을 모두 서술하시오. (7점)",
    "choices": [],
    "answer": "$64\\pi\\,\\text{cm}^3$",
    "solution": "원뿔의 밑면의 반지름의 길이를 $r\\,\\text{cm}$, 높이를 $h\\,\\text{cm}$라 하면\n$r = 8 \\cos 30^\\circ = 8 \\times \\dfrac{\\sqrt{3}}{2} = 4\\sqrt{3}\\,\\text{cm}$, $h = 8 \\sin 30^\\circ = 8 \\times \\dfrac{1}{2} = 4\\,\\text{cm}$이다.\n따라서 원뿔의 부피는\n$\\dfrac{1}{3} \\times \\pi r^2 \\times h = \\dfrac{1}{3} \\times \\pi \\times (4\\sqrt{3})^2 \\times 4 = \\dfrac{1}{3} \\times 48\\pi \\times 4 = 64\\pi\\,\\text{cm}^3$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_왕운중_2학기_중간_중3_유사2_plans/q22-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "모선 각도를 60°에서 30°로 바꾸어 반지름에 √3이 들어가고 부피가 유리수 64π가 되도록 설계했다.",
    "primaryMethod": "삼각비로 반지름 $4\\sqrt{3}$과 높이 $4$를 구한 뒤 원뿔 부피 공식 $\\frac{1}{3}\\pi r^2 h$를 계산한다.",
    "decisiveStep": "$r=4\\sqrt{3}, h=4$에서 부피 $64\\pi\\,\\text{cm}^3$를 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RIGHT_TRIANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_왕운중_2학기_중간_중3_유사2/q22-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-063",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": null
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "서술형 3",
    "sourceOrdinal": 23,
    "points": 7,
    "score": 7,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "직각삼각형 내부 둔각삼각형의 넓이를 이용한 사인 값 구하기",
    "category": "삼각비의 활용",
    "tags": [
      "서술형",
      "삼각형의 넓이",
      "피타고라스 정리"
    ],
    "content": "【서술형 3】 아래 $\\angle\\mathrm{C} = 90^\\circ$인 직각삼각형 $\\mathrm{ABC}$에서 점 $\\mathrm{D}$는 변 $\\mathrm{AC}$ 위의 점이고 $\\overline{\\mathrm{AD}} = \\overline{\\mathrm{DC}} = 3\\,\\text{cm}$, $\\overline{\\mathrm{BC}} = 4\\,\\text{cm}$이다. $\\angle\\mathrm{ABD} = x^\\circ$라 할 때, $\\sin x^\\circ$의 값을 구하고 그 풀이과정을 모두 서술하시오. (7점)",
    "choices": [],
    "answer": "$\\dfrac{6\\sqrt{13}}{65}$",
    "solution": "$\\overline{\\mathrm{AC}} = \\overline{\\mathrm{AD}} + \\overline{\\mathrm{DC}} = 3 + 3 = 6\\,\\text{cm}$이다.\n직각삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{AB}} = \\sqrt{6^2 + 4^2} = \\sqrt{36 + 16} = \\sqrt{52} = 2\\sqrt{13}\\,\\text{cm}$이고,\n직각삼각형 $\\mathrm{DBC}$에서 $\\overline{\\mathrm{BD}} = \\sqrt{3^2 + 4^2} = \\sqrt{9 + 16} = 5\\,\\text{cm}$이다.\n점 $\\mathrm{D}$에서 $\\overline{\\mathrm{AB}}$에 내린 수선의 발을 $\\mathrm{E}$라 하면 $\\triangle\\mathrm{ABD}$의 넓이는\n$\\dfrac{1}{2} \\times \\overline{\\mathrm{AD}} \\times \\overline{\\mathrm{BC}} = \\dfrac{1}{2} \\times 3 \\times 4 = 6\\,\\text{cm}^2$\n한편 $\\triangle\\mathrm{ABD} = \\dfrac{1}{2} \\times \\overline{\\mathrm{AB}} \\times \\overline{\\mathrm{DE}} = \\dfrac{1}{2} \\times 2\\sqrt{13} \\times \\overline{\\mathrm{DE}} = \\sqrt{13}\\overline{\\mathrm{DE}}$이므로 $\\overline{\\mathrm{DE}} = \\dfrac{6}{\\sqrt{13}}\\,\\text{cm}$이다.\n따라서 직각삼각형 $\\mathrm{BDE}$에서 $\\sin x^\\circ = \\dfrac{\\overline{\\mathrm{DE}}}{\\overline{\\mathrm{BD}}} = \\dfrac{6}{5\\sqrt{13}} = \\dfrac{6\\sqrt{13}}{65}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_왕운중_2학기_중간_중3_유사2_plans/q23-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "AD=DC=3, BC=4로 바꾸어 BD=5, AB=2√13에서 넓이 등치로 sin x°를 구하게 했다.",
    "primaryMethod": "피타고라스 정리로 $\\overline{\\mathrm{AB}}=2\\sqrt{13}, \\overline{\\mathrm{BD}}=5$를 구하고, $\\triangle\\mathrm{ABD}$ 넓이로 수선 $\\overline{\\mathrm{DE}}$를 구해 $\\sin x^\\circ$를 계산한다.",
    "decisiveStep": "$\\overline{\\mathrm{DE}}=\\frac{6}{\\sqrt{13}}$에서 $\\sin x^\\circ = \\frac{6}{5\\sqrt{13}} = \\frac{6\\sqrt{13}}{65}$를 구하는 단계",
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_RIGHT_TRIANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_왕운중_2학기_중간_중3_유사2/q23-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-065",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": "TPL_TRIG_APPLICATION_CHAINED_MEASURE"
  }
];
