window.examTitle = "22_풍덕중_2학기_중간_중3_유사2";
window.examDisplayTitle = "2022 풍덕중 2학기 중간고사 중3 수학 유사2";
window.examMeta = {
  "stem": "22_풍덕중_2학기_중간_중3_유사2",
  "sourceArchiveFile": "original/middle/m3/2mid/22_풍덕중_2학기_중간_중3_수학.js",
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
    1,
    1,
    4,
    1,
    4,
    2,
    3,
    1,
    3,
    2,
    5,
    5,
    2,
    3,
    2,
    5,
    4,
    4,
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
    "conceptClusterKey": "직각삼각형에서 사인과 코사인의 합",
    "category": "삼각비",
    "tags": [
      "삼각비의 뜻",
      "8-15-17"
    ],
    "content": "그림의 직각삼각형 $\\mathrm{ABC}$($\\angle\\mathrm{B} = 90^\\circ$, $\\overline{\\mathrm{AB}} = 8$, $\\overline{\\mathrm{BC}} = 15$, $\\overline{\\mathrm{AC}} = 17$)에서 $\\sin A + \\cos A$의 값은? (3점)",
    "choices": [
      "$\\dfrac{8}{17}$",
      "$\\dfrac{15}{17}$",
      "$\\dfrac{23}{17}$",
      "$\\dfrac{23}{15}$",
      "$\\dfrac{15}{8}$"
    ],
    "answer": "③",
    "solution": "$\\angle\\mathrm{B} = 90^\\circ$인 직각삼각형 $\\mathrm{ABC}$에서\n$$\\sin A = \\dfrac{\\overline{\\mathrm{BC}}}{\\overline{\\mathrm{AC}}} = \\dfrac{15}{17}, \\quad \\cos A = \\dfrac{\\overline{\\mathrm{AB}}}{\\overline{\\mathrm{AC}}} = \\dfrac{8}{17}$$\n따라서 $\\sin A + \\cos A = \\dfrac{15}{17} + \\dfrac{8}{17} = \\dfrac{23}{17}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_풍덕중_2학기_중간_중3_유사2_plans/q01-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "8-15-17 삼각형에서 sin A + cos A를 구하도록 수치를 교체했다.",
    "primaryMethod": "$\\sin A$와 $\\cos A$의 정의를 각각 적용해 더한다.",
    "decisiveStep": "$\\frac{15}{17} + \\frac{8}{17} = \\frac{23}{17}$을 계산하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_DEFINITION"
    ],
    "conditionKeys": [
      "COND_RIGHT_TRIANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_풍덕중_2학기_중간_중3_유사2/q01-problem.svg",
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
    "conceptClusterKey": "특수각 삼각비의 곱셈과 덧셈",
    "category": "삼각비",
    "tags": [
      "특수각의 삼각비",
      "계산"
    ],
    "content": "식 $\\sin 30^\\circ \\times \\tan 60^\\circ + \\cos 30^\\circ \\times \\tan 45^\\circ$의 값을 구하면? (3점)",
    "choices": [
      "$\\dfrac{1}{2}$",
      "$\\dfrac{\\sqrt{3}}{2}$",
      "$1$",
      "$\\dfrac{3}{2}$",
      "$\\sqrt{3}$"
    ],
    "answer": "⑤",
    "solution": "$\\sin 30^\\circ = \\dfrac{1}{2}$, $\\tan 60^\\circ = \\sqrt{3}$, $\\cos 30^\\circ = \\dfrac{\\sqrt{3}}{2}$, $\\tan 45^\\circ = 1$이므로\n$$\\dfrac{1}{2} \\times \\sqrt{3} + \\dfrac{\\sqrt{3}}{2} \\times 1 = \\dfrac{\\sqrt{3}}{2} + \\dfrac{\\sqrt{3}}{2} = \\sqrt{3}$$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 항의 곱셈·덧셈 혼합식으로 특수각 삼각비 계산을 확인한다.",
    "primaryMethod": "특수각의 삼각비를 대입하여 동류항을 정리한다.",
    "decisiveStep": "$\\frac{\\sqrt{3}}{2} + \\frac{\\sqrt{3}}{2} = \\sqrt{3}$으로 정리하는 단계",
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
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "0°, 45°, 90° 삼각비 값의 참·거짓 판별",
    "category": "삼각비",
    "tags": [
      "특수각의 삼각비",
      "보기 판별"
    ],
    "content": "다음 〈보기〉 중에서 옳은 것을 모두 고른 것은? (3점)<br>〈보기〉<br>ㄱ. $\\sin 0^\\circ = 0$<br>ㄴ. $\\cos 0^\\circ = 0$<br>ㄷ. $\\tan 45^\\circ = 1$<br>ㄹ. $\\sin 90^\\circ = 0$<br>ㅁ. $\\cos 90^\\circ = 0$",
    "choices": [
      "ㄱ, ㄷ, ㅁ",
      "ㄱ, ㄷ, ㄹ, ㅁ",
      "ㄱ, ㄴ",
      "ㄴ, ㄹ",
      "ㄱ, ㄷ"
    ],
    "answer": "①",
    "solution": "$\\sin 0^\\circ = 0$ (ㄱ 참), $\\cos 0^\\circ = 1 \\neq 0$ (ㄴ 거짓), $\\tan 45^\\circ = 1$ (ㄷ 참),\n$\\sin 90^\\circ = 1 \\neq 0$ (ㄹ 거짓), $\\cos 90^\\circ = 0$ (ㅁ 참)이다.\n따라서 옳은 것은 ㄱ, ㄷ, ㅁ이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "0°와 90°, 45°의 참·거짓 조합을 새롭게 구성했다.",
    "primaryMethod": "$0^\\circ, 45^\\circ, 90^\\circ$의 $\\sin, \\cos, \\tan$ 값을 각각 대조한다.",
    "decisiveStep": "$\\cos 0^\\circ = 1$, $\\sin 90^\\circ = 1$과 $0$을 구별하는 단계",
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
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "30° 직각삼각형에서 두 변의 길이 합",
    "category": "삼각비",
    "tags": [
      "특수각",
      "변의 길이"
    ],
    "content": "그림의 직각삼각형 $\\mathrm{ABC}$에서 $\\angle\\mathrm{B} = 90^\\circ$, $\\angle\\mathrm{A} = 30^\\circ$, $\\overline{\\mathrm{AB}} = 6\\sqrt{3}$이고 $\\overline{\\mathrm{BC}} = x$, $\\overline{\\mathrm{AC}} = y$일 때, $x + y$의 값은? (3점)",
    "choices": [
      "$18$",
      "$12+6\\sqrt{3}$",
      "$24$",
      "$16\\sqrt{3}$",
      "$30$"
    ],
    "answer": "①",
    "solution": "직각삼각형 $\\mathrm{ABC}$에서 $\\angle\\mathrm{A} = 30^\\circ$, $\\overline{\\mathrm{AB}} = 6\\sqrt{3}$이므로\n$$x = \\overline{\\mathrm{BC}} = 6\\sqrt{3} \\tan 30^\\circ = 6\\sqrt{3} \\times \\dfrac{\\sqrt{3}}{3} = 6$$\n$$y = \\overline{\\mathrm{AC}} = \\dfrac{6\\sqrt{3}}{\\cos 30^\\circ} = \\dfrac{6\\sqrt{3}}{\\frac{\\sqrt{3}}{2}} = 12$$\n따라서 $x + y = 6 + 12 = 18$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_풍덕중_2학기_중간_중3_유사2_plans/q04-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각도 30°와 밑변 6√3으로 바꾸어 정수 합 18을 구하게 했다.",
    "primaryMethod": "$\\tan 30^\\circ$와 $\\cos 30^\\circ$를 이용해 $x$와 $y$를 각각 구해 더한다.",
    "decisiveStep": "$6\\sqrt{3} \\tan 30^\\circ = 6$, $\\frac{6\\sqrt{3}}{\\cos 30^\\circ} = 12$를 구하는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [
      "COND_RIGHT_TRIANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_풍덕중_2학기_중간_중3_유사2/q04-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-059",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": "TPL_TRIG_APPLICATION_DIRECT_MEASURE"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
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
    "conceptClusterKey": "한 원에서 반지름과 중심거리로 다른 현의 길이 구하기",
    "category": "원의 성질",
    "tags": [
      "원과 현",
      "피타고라스 정리"
    ],
    "content": "그림의 원 $\\mathrm{O}$에서 한 현의 길이가 $16\\text{ cm}$이고 원의 중심 $\\mathrm{O}$에서 이 현까지의 거리가 $6\\text{ cm}$일 때, 중심 $\\mathrm{O}$에서 거리가 $8\\text{ cm}$인 다른 현의 길이 $x\\text{ cm}$에서 $x$의 값은? (3점)",
    "choices": [
      "$6$",
      "$8$",
      "$10$",
      "$12$",
      "$16$"
    ],
    "answer": "④",
    "solution": "길이가 $16\\text{ cm}$인 현의 절반은 $8\\text{ cm}$이고 중심에서의 거리가 $6\\text{ cm}$이므로 원 $\\mathrm{O}$의 반지름의 길이는\n$$r = \\sqrt{8^2 + 6^2} = \\sqrt{64 + 36} = 10\\text{ (cm)}$$\n중심에서의 거리가 $8\\text{ cm}$인 현의 절반의 길이는 $\\sqrt{10^2 - 8^2} = 6\\text{ cm}$이므로\n$$x = 2 \\times 6 = 12$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_풍덕중_2학기_중간_중3_유사2_plans/q05-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "6-8-10 직각삼각형을 두 번 적용해 다른 현의 길이를 구하게 했다.",
    "primaryMethod": "첫 번째 현으로 반지름 $10\\text{ cm}$를 구한 뒤 두 번째 현의 반현을 구해 $2$배한다.",
    "decisiveStep": "반지름 $10\\text{ cm}$를 먼저 구한 뒤 다른 현의 길이 $2 \\times 6 = 12$를 구하는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_CHORD",
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_풍덕중_2학기_중간_중3_유사2/q05-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-067",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_CHORD_PERP_BISECTOR"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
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
    "conceptClusterKey": "두 접선의 길이가 같음을 이용한 일차방정식",
    "category": "원의 성질",
    "tags": [
      "접선의 길이",
      "일차방정식"
    ],
    "content": "그림의 원 $\\mathrm{O}$ 밖의 한 점 $\\mathrm{P}$에서 원 $\\mathrm{O}$에 그은 두 접선의 접점을 각각 $\\mathrm{A, B}$라 하자. $\\overline{\\mathrm{PA}} = (2x - 3)\\text{ cm}$, $\\overline{\\mathrm{PB}} = (x + 4)\\text{ cm}$일 때, $x$의 값은? (3점)",
    "choices": [
      "$7$",
      "$6$",
      "$5$",
      "$4$",
      "$3$"
    ],
    "answer": "①",
    "solution": "원 밖의 한 점에서 그은 두 접선의 길이는 같으므로 $\\overline{\\mathrm{PA}} = \\overline{\\mathrm{PB}}$이다.\n$$2x - 3 = x + 4 \\implies x = 7$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_풍덕중_2학기_중간_중3_유사2_plans/q06-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 수치 대신 일차식을 두어 방정식을 세워 풀게 했다.",
    "primaryMethod": "$\\overline{\\mathrm{PA}} = \\overline{\\mathrm{PB}}$ 등식을 세워 $x$를 푼다.",
    "decisiveStep": "$2x - 3 = x + 4$를 푸는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_TANGENT"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_풍덕중_2학기_중간_중3_유사2/q06-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-071",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_LENGTH"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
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
    "conceptClusterKey": "세 접선에서 한 접선의 길이 역산",
    "category": "원의 성질",
    "tags": [
      "접선의 길이",
      "역산"
    ],
    "content": "그림과 같이 선분 $\\mathrm{PQ}$가 점 $\\mathrm{B}$에서 원 $\\mathrm{O}$에 접하고, $\\overline{\\mathrm{PA}}, \\overline{\\mathrm{QC}}$도 원 $\\mathrm{O}$의 접선(접점은 각각 $\\mathrm{A, C}$)일 때, $\\overline{\\mathrm{PQ}} = 14\\text{ cm}$, $\\overline{\\mathrm{QC}} = 5\\text{ cm}$, $\\overline{\\mathrm{PA}} = x\\text{ cm}$라 하면 $x$의 값은? (3점)",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "④",
    "solution": "점 $\\mathrm{P}$에서 원 $\\mathrm{O}$에 그은 두 접선의 길이는 같으므로 $\\overline{\\mathrm{PB}} = \\overline{\\mathrm{PA}} = x\\text{ cm}$이고,\n점 $\\mathrm{Q}$에서 그은 두 접선의 길이도 같으므로 $\\overline{\\mathrm{QB}} = \\overline{\\mathrm{QC}} = 5\\text{ cm}$이다.\n$\\overline{\\mathrm{PQ}} = \\overline{\\mathrm{PB}} + \\overline{\\mathrm{QB}} = 14$이므로 $x + 5 = 14$, 즉 $x = 9$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_풍덕중_2학기_중간_중3_유사2_plans/q07-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "PQ=14, QC=5를 주고 PA를 역으로 구하도록 수치를 변경했다.",
    "primaryMethod": "$\\overline{\\mathrm{PQ}} = \\overline{\\mathrm{PA}} + \\overline{\\mathrm{QC}}$ 관계를 이용해 $\\overline{\\mathrm{PA}}$를 구한다.",
    "decisiveStep": "$x + 5 = 14$에서 $x = 9$를 구하는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_TANGENT"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_풍덕중_2학기_중간_중3_유사2/q07-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-071",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_LENGTH"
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
    "conceptClusterKey": "수선으로 나뉜 두 직각삼각형에서 변의 길이 구하기",
    "category": "삼각비",
    "tags": [
      "특수각",
      "수선 보조선"
    ],
    "content": "그림과 같은 $\\triangle\\mathrm{ABC}$에서 꼭짓점 $\\mathrm{A}$에서 $\\overline{\\mathrm{BC}}$에 내린 수선의 발을 $\\mathrm{H}$라 하자. $\\overline{\\mathrm{AB}} = 10$, $\\angle\\mathrm{B} = 30^\\circ$, $\\angle\\mathrm{HAC} = 45^\\circ$일 때, $\\overline{\\mathrm{AC}}$의 길이는? (4점)",
    "choices": [
      "$5$",
      "$5\\sqrt{2}$",
      "$5\\sqrt{3}$",
      "$10$",
      "$10\\sqrt{2}$"
    ],
    "answer": "②",
    "solution": "직각삼각형 $\\mathrm{ABH}$에서 $\\angle\\mathrm{B} = 30^\\circ$, $\\overline{\\mathrm{AB}} = 10$이므로\n$$\\overline{\\mathrm{AH}} = 10 \\sin 30^\\circ = 10 \\times \\dfrac{1}{2} = 5$$\n직각삼각형 $\\mathrm{ACH}$에서 $\\angle\\mathrm{HAC} = 45^\\circ$이므로\n$$\\overline{\\mathrm{AC}} = \\dfrac{\\overline{\\mathrm{AH}}}{\\cos 45^\\circ} = \\dfrac{5}{\\frac{\\sqrt{2}}{2}} = 5\\sqrt{2}$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_풍덕중_2학기_중간_중3_유사2_plans/q08-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "∠B=30°, AB=10으로 변경해 AH=5로부터 AC=5√2를 구하게 했다.",
    "primaryMethod": "$\\sin 30^\\circ$로 $\\overline{\\mathrm{AH}}$를 구하고 $\\cos 45^\\circ$로 $\\overline{\\mathrm{AC}}$를 구한다.",
    "decisiveStep": "$\\overline{\\mathrm{AH}} = 5$에서 $\\overline{\\mathrm{AC}} = 5\\sqrt{2}$를 구하는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_풍덕중_2학기_중간_중3_유사2/q08-problem.svg",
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
    "conceptClusterKey": "사분원에서 주어진 삼각비 어림값의 가감 계산",
    "category": "삼각비",
    "tags": [
      "사분원",
      "삼각비 어림값"
    ],
    "content": "다음 그림과 같이 반지름의 길이가 $1$인 사분원에서 $\\angle AOB=48^\\circ$이다. $\\sin 48^\\circ \\approx 0.74$, $\\cos 48^\\circ \\approx 0.67$, $\\tan 48^\\circ \\approx 1.11$일 때, $\\sin 48^\\circ - \\cos 48^\\circ + \\tan 48^\\circ$의 근삿값을 구하면? (4점)",
    "choices": [
      "$1.04$",
      "$1.12$",
      "$1.18$",
      "$1.25$",
      "$1.32$"
    ],
    "answer": "③",
    "solution": "주어진 어림값을 대입하여 계산하면\n$$\\sin 48^\\circ - \\cos 48^\\circ + \\tan 48^\\circ = 0.74 - 0.67 + 1.11 = 0.07 + 1.11 = 1.18$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_풍덕중_2학기_중간_중3_유사2_plans/q09-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "48°에 대한 어림값으로 소수 뺄셈과 덧셈을 정확히 계산하게 했다.",
    "primaryMethod": "$\\sin 48^\\circ, \\cos 48^\\circ, \\tan 48^\\circ$의 값을 대입하여 계산한다.",
    "decisiveStep": "$0.74 - 0.67 = 0.07$에 $1.11$을 더하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_QUADRANT"
    ],
    "conditionKeys": [
      "COND_RADIUS_1"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_풍덕중_2학기_중간_중3_유사2/q09-problem.svg",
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
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "평행사변형 넓이에서 한 변의 길이 역산",
    "category": "삼각비",
    "tags": [
      "평행사변형 넓이",
      "변의 길이 역산"
    ],
    "content": "그림의 평행사변형 $\\mathrm{ABCD}$에서 $\\angle\\mathrm{A} = \\angle\\mathrm{C} = 135^\\circ$, $\\angle\\mathrm{D} = 45^\\circ$, $\\overline{\\mathrm{BC}} = 10\\text{ cm}$, $\\overline{\\mathrm{AB}} = x\\text{ cm}$이고 $\\square\\mathrm{ABCD}$의 넓이가 $30\\sqrt{2}\\text{ cm}^2$일 때, $x$의 값은? (4점)",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "①",
    "solution": "평행사변형 $\\mathrm{ABCD}$에서 $\\angle\\mathrm{B} = \\angle\\mathrm{D} = 45^\\circ$이므로 넓이는\n$$\\overline{\\mathrm{AB}} \\times \\overline{\\mathrm{BC}} \\times \\sin 45^\\circ = x \\times 10 \\times \\dfrac{\\sqrt{2}}{2} = 5\\sqrt{2}x$$\n넓이가 $30\\sqrt{2}\\text{ cm}^2$이므로 $5\\sqrt{2}x = 30\\sqrt{2}$, 즉 $x = 6$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_풍덕중_2학기_중간_중3_유사2_plans/q10-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각도를 45°·135°, 넓이 30√2로 바꾸어 변의 길이 x=6을 역산하게 했다.",
    "primaryMethod": "평행사변형 넓이 공식 $ab\\sin 45^\\circ$에 값을 대입하여 $x$를 푼다.",
    "decisiveStep": "$5\\sqrt{2}x = 30\\sqrt{2}$에서 $x = 6$을 구하는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES",
      "CC_TRIG_TRIANGLE_AREA"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_풍덕중_2학기_중간_중3_유사2/q10-problem.svg",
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
    "conceptClusterKey": "내각의 이등분선과 특수각 삼각비 결합",
    "category": "삼각비",
    "tags": [
      "각의 이등분선",
      "특수각"
    ],
    "content": "그림과 같은 직각삼각형 $\\mathrm{ABC}$에서 $\\angle\\mathrm{B} = 90^\\circ$, $\\angle\\mathrm{A} = 30^\\circ$, $\\overline{\\mathrm{BC}} = 9\\text{ cm}$이고 $\\overline{\\mathrm{CD}}$가 $\\angle\\mathrm{C}$의 이등분선일 때, $\\overline{\\mathrm{AD}}$의 길이는? (4점)",
    "choices": [
      "$3\\sqrt{3}\\text{ cm}$",
      "$9\\text{ cm}$",
      "$6\\sqrt{3}\\text{ cm}$",
      "$12\\text{ cm}$",
      "$9\\sqrt{3}\\text{ cm}$"
    ],
    "answer": "③",
    "solution": "$\\angle\\mathrm{C} = 90^\\circ - 30^\\circ = 60^\\circ$이고 $\\overline{\\mathrm{CD}}$가 $\\angle\\mathrm{C}$의 이등분선이므로 $\\angle\\mathrm{ACD} = \\angle\\mathrm{BCD} = 30^\\circ$이다.\n이때 $\\angle\\mathrm{DAC} = \\angle\\mathrm{ACD} = 30^\\circ$이므로 $\\triangle\\mathrm{ADC}$는 $\\overline{\\mathrm{AD}} = \\overline{\\mathrm{CD}}$인 이등변삼각형이다.\n직각삼각형 $\\mathrm{BCD}$에서 $\\angle\\mathrm{BCD} = 30^\\circ$, $\\overline{\\mathrm{BC}} = 9\\text{ cm}$이므로\n$$\\overline{\\mathrm{AD}} = \\overline{\\mathrm{CD}} = \\dfrac{9}{\\cos 30^\\circ} = \\dfrac{9}{\\frac{\\sqrt{3}}{2}} = 6\\sqrt{3}\\text{ (cm)}$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_풍덕중_2학기_중간_중3_유사2_plans/q11-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 변을 BC=9cm로 바꾸어 ∠ACD=∠A=30° 이등변삼각형 성질로 AD를 구하게 했다.",
    "primaryMethod": "$\\angle\\mathrm{ACD} = \\angle\\mathrm{A} = 30^\\circ$에서 $\\overline{\\mathrm{AD}} = \\overline{\\mathrm{CD}}$임을 파악하고 $\\triangle\\mathrm{BCD}$에서 $\\overline{\\mathrm{CD}}$를 구한다.",
    "decisiveStep": "$\\overline{\\mathrm{AD}} = \\overline{\\mathrm{CD}} = \\frac{9}{\\cos 30^\\circ} = 6\\sqrt{3}$을 구하는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_풍덕중_2학기_중간_중3_유사2/q11-problem.svg",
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "삼각비로 원뿔의 반지름과 높이를 구해 부피 계산",
    "category": "삼각비",
    "tags": [
      "원뿔 부피",
      "입체도형 삼각비"
    ],
    "content": "그림은 원뿔의 축을 지나는 단면이다.  모선의 길이가 $6\\text{ cm}$인 원뿔이 있다. 모선과 밑면이 이루는 각의 크기가 $60^\\circ$일 때, 이 원뿔의 부피는? (4점)",
    "choices": [
      "$9\\pi\\text{ cm}^3$",
      "$9\\sqrt{3}\\pi\\text{ cm}^3$",
      "$27\\pi\\text{ cm}^3$",
      "$18\\sqrt{3}\\pi\\text{ cm}^3$",
      "$27\\sqrt{3}\\pi\\text{ cm}^3$"
    ],
    "answer": "②",
    "solution": "원뿔의 밑면의 반지름의 길이를 $r$, 높이를 $h$라 하면\n$$r = 6 \\cos 60^\\circ = 6 \\times \\dfrac{1}{2} = 3\\text{ (cm)}, \\quad h = 6 \\sin 60^\\circ = 6 \\times \\dfrac{\\sqrt{3}}{2} = 3\\sqrt{3}\\text{ (cm)}$$\n따라서 원뿔의 부피는\n$$\\dfrac{1}{3} \\times \\pi \\times 3^2 \\times 3\\sqrt{3} = 9\\sqrt{3}\\pi\\text{ (cm}^3\\text{)}$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_풍덕중_2학기_중간_중3_유사2_plans/q12-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "모선과 밑면 각을 60°로 바꾸어 반지름 3, 높이 3√3인 원뿔의 부피를 구하게 했다.",
    "primaryMethod": "$r = 6\\cos 60^\\circ$, $h = 6\\sin 60^\\circ$를 구해 원뿔 부피 공식 $\\frac{1}{3}\\pi r^2 h$에 대입한다.",
    "decisiveStep": "$\\frac{1}{3}\\pi \\times 9 \\times 3\\sqrt{3} = 9\\sqrt{3}\\pi$를 계산하는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_풍덕중_2학기_중간_중3_유사2/q12-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-066",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": "TPL_TRIG_APPLICATION_CHAINED_MEASURE"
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
    "conceptClusterKey": "이등변삼각형과 수선 보조선을 이용한 tan 75° 값",
    "category": "삼각비",
    "tags": [
      "특수각 외 삼각비",
      "tan 75°"
    ],
    "content": "그림과 같이 $\\overline{\\mathrm{AB}} = \\overline{\\mathrm{AC}} = 6\\text{ cm}$, $\\angle\\mathrm{BAC} = 30^\\circ$인 이등변삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{CA}}$의 연장선 위에 $\\overline{\\mathrm{AD}} = \\overline{\\mathrm{AB}}$가 되도록 점 $\\mathrm{D}$를 잡고, 점 $\\mathrm{B}$에서 $\\overline{\\mathrm{DC}}$에 내린 수선의 발을 $\\mathrm{H}$라 하자. 이를 이용하여 $\\tan 75^\\circ$의 값을 구하면? (단, $\\angle\\mathrm{DBC} = 90^\\circ$) (4점)",
    "choices": [
      "$2-\\sqrt{3}$",
      "$\\dfrac{2+\\sqrt{3}}{2}$",
      "$\\sqrt{2}+1$",
      "$\\sqrt{3}+1$",
      "$2 + \\sqrt{3}$"
    ],
    "answer": "⑤",
    "solution": "$\\overline{\\mathrm{AD}} = \\overline{\\mathrm{AB}} = 6\\text{ cm}$이고 $\\angle\\mathrm{BAC} = 30^\\circ$이므로 $\\angle\\mathrm{D} = \\angle\\mathrm{ABD} = 15^\\circ$이다.\n직각삼각형 $\\mathrm{ABH}$에서 $\\angle\\mathrm{BAH} = 30^\\circ$이므로\n$$\\overline{\\mathrm{BH}} = 6 \\sin 30^\\circ = 3\\text{ (cm)}, \\quad \\overline{\\mathrm{AH}} = 6 \\cos 30^\\circ = 3\\sqrt{3}\\text{ (cm)}$$\n직각삼각형 $\\mathrm{DBH}$에서 $\\angle\\mathrm{D} = 15^\\circ$이므로 $\\angle\\mathrm{DBH} = 90^\\circ - 15^\\circ = 75^\\circ$이다.\n따라서 직각삼각형 $\\mathrm{DBH}$에서\n$$\\tan 75^\\circ = \\dfrac{\\overline{\\mathrm{DH}}}{\\overline{\\mathrm{BH}}} = \\dfrac{6 + 3\\sqrt{3}}{3} = 2 + \\sqrt{3}$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_풍덕중_2학기_중간_중3_유사2_plans/q13-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "tan 15° 대신 같은 구조에서 tan 75°를 구하도록 묻는 목표를 전환했다.",
    "primaryMethod": "$\\overline{\\mathrm{BH}}=3$, $\\overline{\\mathrm{DH}}=6+3\\sqrt{3}$을 구한 뒤 $\\angle\\mathrm{DBH}=75^\\circ$에서 $\\tan 75^\\circ$를 구한다.",
    "decisiveStep": "$\\frac{6+3\\sqrt{3}}{3} = 2+\\sqrt{3}$으로 약분하는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_풍덕중_2학기_중간_중3_유사2/q13-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-057",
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
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "직사각형 세 변에 접하는 원과 접선이 만드는 삼각형 둘레",
    "category": "원의 성질",
    "tags": [
      "원의 접선",
      "삼각형 둘레"
    ],
    "content": "다음 그림에서 원 $\\mathrm{O}$는 $\\overline{\\mathrm{AB}} = 10\\text{ cm}$, $\\overline{\\mathrm{BC}} = 14\\text{ cm}$인 직사각형 $\\mathrm{ABCD}$의 세 변 $\\overline{\\mathrm{AB}}, \\overline{\\mathrm{BC}}, \\overline{\\mathrm{AD}}$와 선분 $\\overline{\\mathrm{DE}}$에 접하고, 네 점 $\\mathrm{P, Q, R, S}$는 각각 그 접점이다. 점 $E$는 변 $BC$ 위에 있다. 이때 $\\triangle\\mathrm{DEC}$의 둘레의 길이는? (4점)",
    "choices": [
      "$20\\text{ cm}$",
      "$22\\text{ cm}$",
      "$24\\text{ cm}$",
      "$26\\text{ cm}$",
      "$28\\text{ cm}$"
    ],
    "answer": "⑤",
    "solution": "원 $\\mathrm{O}$의 지름의 길이는 $\\overline{\\mathrm{AB}} = 10\\text{ cm}$이므로 반지름의 길이는 $5\\text{ cm}$이다.\n$\\overline{\\mathrm{DR}} = \\overline{\\mathrm{DS}} = 14 - 5 = 9\\text{ (cm)}$이고, $\\overline{\\mathrm{ES}} = \\overline{\\mathrm{EQ}}$이므로\n$\\triangle\\mathrm{DEC}$의 둘레의 길이는\n$$\\overline{\\mathrm{DC}} + \\overline{\\mathrm{DE}} + \\overline{\\mathrm{EC}} = \\overline{\\mathrm{DC}} + (\\overline{\\mathrm{DS}} + \\overline{\\mathrm{ES}}) + \\overline{\\mathrm{EC}} = 10 + 9 + (\\overline{\\mathrm{EQ}} + \\overline{\\mathrm{EC}}) = 19 + \\overline{\\mathrm{QC}} = 19 + (14 - 5) = 28\\text{ (cm)}$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_풍덕중_2학기_중간_중3_유사2_plans/q14-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "AB=10, BC=14로 수치를 변경해 접선 길이 전달로 둘레 28cm를 구하게 했다.",
    "primaryMethod": "$\\overline{\\mathrm{ES}} = \\overline{\\mathrm{EQ}}$을 이용해 $\\overline{\\mathrm{ES}} + \\overline{\\mathrm{EC}} = \\overline{\\mathrm{QC}} = 9$로 치환한다.",
    "decisiveStep": "$\\overline{\\mathrm{DC}} + \\overline{\\mathrm{DR}} + \\overline{\\mathrm{QC}} = 10 + 9 + 9 = 28$로 정리하는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_TANGENT"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_풍덕중_2학기_중간_중3_유사2/q14-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-071",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_LENGTH"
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
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "삼각형 내접원의 접선 길이 성질로 선분 길이 구하기",
    "category": "원의 성질",
    "tags": [
      "내접원",
      "접선의 길이"
    ],
    "content": "그림에서 $\\triangle\\mathrm{ABC}$는 원 $\\mathrm{O}$에 외접하고, 세 점 $\\mathrm{P, Q, R}$은 각각 변 $\\mathrm{AB, BC, CA}$ 위의 접점이다. $\\overline{\\mathrm{AB}} = 10\\text{ cm}$, $\\overline{\\mathrm{CA}} = 12\\text{ cm}$, $\\overline{\\mathrm{BC}} = 14\\text{ cm}$일 때, $\\overline{\\mathrm{CR}}$의 길이는? (4점)",
    "choices": [
      "$9\\text{ cm}$",
      "$8\\text{ cm}$",
      "$7\\text{ cm}$",
      "$6\\text{ cm}$",
      "$5\\text{ cm}$"
    ],
    "answer": "②",
    "solution": "$\\overline{\\mathrm{CR}} = \\overline{\\mathrm{CQ}} = x\\text{ cm}$라 하면 $\\overline{\\mathrm{AR}} = \\overline{\\mathrm{AP}} = (12 - x)\\text{ cm}$, $\\overline{\\mathrm{BQ}} = \\overline{\\mathrm{BP}} = (14 - x)\\text{ cm}$이다.\n$\\overline{\\mathrm{AB}} = \\overline{\\mathrm{AP}} + \\overline{\\mathrm{BP}} = 10$이므로\n$$(12 - x) + (14 - x) = 10 \\implies 26 - 2x = 10 \\implies 2x = 16 \\implies x = 8$$\n따라서 $\\overline{\\mathrm{CR}} = 8\\text{ cm}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_풍덕중_2학기_중간_중3_유사2_plans/q15-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각형 세 변을 10, 12, 14로 변경해 CR=8cm를 구하게 했다.",
    "primaryMethod": "$\\overline{\\mathrm{CR}} = x$로 놓고 접선 길이 같음으로 $\\overline{\\mathrm{AB}}$에 대한 일차방정식을 세운다.",
    "decisiveStep": "$\\overline{\\mathrm{CR}} = \\frac{12 + 14 - 10}{2} = 8$을 구하는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_TANGENT"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_풍덕중_2학기_중간_중3_유사2/q15-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-071",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_LENGTH"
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
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "특수각 삼각비 혼합식 등식의 진위 판별",
    "category": "삼각비",
    "tags": [
      "특수각의 삼각비",
      "사칙연산"
    ],
    "content": "다음 중 옳은 것은? (4점)",
    "choices": [
      "$\\cos 0^\\circ - \\sin 45^\\circ \\times \\cos 45^\\circ = 0$",
      "$\\sin 60^\\circ \\times \\tan 30^\\circ - \\cos 90^\\circ = \\dfrac{1}{3}$",
      "$\\sin 90^\\circ \\times \\tan 60^\\circ \\div \\cos 30^\\circ = 2$",
      "$(1 + \\sin 30^\\circ)(1 - \\cos 60^\\circ) = \\dfrac{1}{2}$",
      "$\\tan 30^\\circ + \\cos 30^\\circ = \\dfrac{\\sqrt{3}}{2}$"
    ],
    "answer": "③",
    "solution": "$(1 + \\sin 30^\\circ)(1 - \\cos 60^\\circ) = \\dfrac{3}{2} \\times \\dfrac{1}{2} = \\dfrac{3}{4}$,\n$\\cos 0^\\circ - \\sin 45^\\circ \\times \\cos 45^\\circ = 1 - \\dfrac{1}{2} = \\dfrac{1}{2}$,\n$\\tan 30^\\circ + \\cos 30^\\circ = \\dfrac{\\sqrt{3}}{3} + \\dfrac{\\sqrt{3}}{2} = \\dfrac{5\\sqrt{3}}{6}$,\n$\\sin 60^\\circ \\times \\tan 30^\\circ - \\cos 90^\\circ = \\dfrac{1}{2} - 0 = \\dfrac{1}{2}$이므로 모두 옳지 않다.\n한편 $\\sin 90^\\circ \\times \\tan 60^\\circ \\div \\cos 30^\\circ = 1 \\times \\sqrt{3} \\div \\dfrac{\\sqrt{3}}{2} = 2$이므로 옳다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "옳은 것 고르기로 전환하고 5개의 신규 특수각 혼합식을 배치했다.",
    "primaryMethod": "다섯 식에 특수각 값을 대입해 등호가 성립하는 식을 찾는다.",
    "decisiveStep": "$\\sqrt{3} \\div \\frac{\\sqrt{3}}{2} = 2$를 확인하는 단계",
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
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "직각삼각형 내부 수선과 닮음을 이용한 사인 값",
    "category": "삼각비",
    "tags": [
      "직각삼각형 닮음",
      "삼각비"
    ],
    "content": "그림과 같은 직각삼각형 $\\mathrm{ABC}$($\\angle\\mathrm{C} = 90^\\circ$)에서 $\\overline{\\mathrm{AC}} = 24$, $\\overline{\\mathrm{BC}} = 7$일 때, $\\overline{\\mathrm{AC}}$ 위의 한 점 $\\mathrm{D}$에서 $\\overline{\\mathrm{AB}}$에 내린 수선의 발을 $\\mathrm{E}$라 하자. $\\angle\\mathrm{ADE} = x^\\circ$일 때, $\\sin x^\\circ$의 값은? (4점)",
    "choices": [
      "$\\dfrac{24}{7}$",
      "$\\dfrac{24}{25}$",
      "$\\dfrac{7}{24}$",
      "$\\dfrac{7}{25}$",
      "$\\dfrac{1}{25}$"
    ],
    "answer": "②",
    "solution": "직각삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{AB}} = \\sqrt{24^2 + 7^2} = \\sqrt{576 + 49} = \\sqrt{625} = 25$이다.\n$\\triangle\\mathrm{ADE}$와 $\\triangle\\mathrm{ABC}$에서 $\\angle\\mathrm{AED} = \\angle\\mathrm{ACB} = 90^\\circ$이고 $\\angle\\mathrm{A}$가 공통이므로 $\\angle\\mathrm{ADE} = \\angle\\mathrm{B} = x^\\circ$이다.\n따라서 $\\sin x^\\circ = \\sin B = \\dfrac{\\overline{\\mathrm{AC}}}{\\overline{\\mathrm{AB}}} = \\dfrac{24}{25}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_풍덕중_2학기_중간_중3_유사2_plans/q17-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "7-24-25 삼각형으로 바꾸고 묻는 값을 cos에서 sin으로 변경했다.",
    "primaryMethod": "$\triangle\\mathrm{ADE} \\sim \\triangle\\mathrm{ABC}$에서 $\\angle\\mathrm{ADE} = \\angle\\mathrm{B}$임을 이용해 큰 삼각형의 변의 비로 계산한다.",
    "decisiveStep": "$\\angle\\mathrm{ADE} = \\angle\\mathrm{B}$를 파악해 $\\sin B = \\frac{24}{25}$를 구하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_DEFINITION",
      "CC_SIMILARITY"
    ],
    "conditionKeys": [
      "COND_RIGHT_TRIANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_풍덕중_2학기_중간_중3_유사2/q17-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-056",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_BASIC_RELATION"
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
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "원의 호를 중심에 닿게 접었을 때 현의 길이",
    "category": "원의 성질",
    "tags": [
      "원 접기",
      "피타고라스 정리"
    ],
    "content": "그림과 같이 반지름의 길이가 $10\\text{ cm}$인 원 모양의 종이를 $\\overline{\\mathrm{AB}}$를 접는 선으로 하여 작은 호 $AB$의 중점 $P$가 원의 중심 $\\mathrm{O}$를 지나도록 접었을 때, $\\overline{\\mathrm{AB}}$의 길이는? (4점)",
    "choices": [
      "$5\\sqrt{3}\\text{ cm}$",
      "$10\\text{ cm}$",
      "$10\\sqrt{2}\\text{ cm}$",
      "$15\\text{ cm}$",
      "$10\\sqrt{3}\\text{ cm}$"
    ],
    "answer": "⑤",
    "solution": "중심 $\\mathrm{O}$에서 현 $\\mathrm{AB}$에 내린 수선의 발을 $\\mathrm{M}$이라 하면 접었을 때 $\\overgroup{\\mathrm{AB}}$가 중심 $\\mathrm{O}$를 지나므로 $\\overline{\\mathrm{OM}} = \\dfrac{1}{2} \\times 10 = 5\\text{ cm}$이다.\n직각삼각형 $\\mathrm{OAM}$에서 $\\overline{\\mathrm{OA}} = 10\\text{ cm}$이므로\n$$\\overline{\\mathrm{AM}} = \\sqrt{10^2 - 5^2} = \\sqrt{75} = 5\\sqrt{3}\\text{ (cm)}$$\n따라서 $\\overline{\\mathrm{AB}} = 2\\overline{\\mathrm{AM}} = 10\\sqrt{3}\\text{ cm}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_풍덕중_2학기_중간_중3_유사2_plans/q18-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반지름 10cm인 원 종이 접기에서 현 AB의 길이를 구하게 했다.",
    "primaryMethod": "$\\overline{\\mathrm{OM}} = \\frac{r}{2} = 5$를 이용해 $\\overline{\\mathrm{AM}} = 5\\sqrt{3}$을 구하고 $2$배한다.",
    "decisiveStep": "반현 $5\\sqrt{3}$을 $2$배하여 $10\\sqrt{3}$을 구하는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_CHORD",
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_풍덕중_2학기_중간_중3_유사2/q18-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-067",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_CHORD_PERP_BISECTOR"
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "원 위 동점 P가 만드는 삼각형 넓이의 최댓값",
    "category": "원의 성질",
    "tags": [
      "삼각형 넓이 최댓값",
      "현의 수선",
      "피타고라스 정리"
    ],
    "content": "그림과 같이 반지름의 길이가 $8\\text{ cm}$인 원 $\\mathrm{O}$에서 길이가 $12\\text{ cm}$인 현 $\\overline{\\mathrm{AB}}$와 원 위를 움직이는 점 $\\mathrm{P}$에 대하여 $\\triangle\\mathrm{ABP}$의 넓이의 최댓값은? (5점)",
    "choices": [
      "$12(4-\\sqrt{7})\\text{ cm}^2$",
      "$6(4+\\sqrt{7})\\text{ cm}^2$",
      "$12(8-\\sqrt{7})\\text{ cm}^2$",
      "$12(4 + \\sqrt{7})\\text{ cm}^2$",
      "$12(8+\\sqrt{7})\\text{ cm}^2$"
    ],
    "answer": "④",
    "solution": "원 $\\mathrm{O}$의 중심에서 현 $\\overline{\\mathrm{AB}}$에 내린 수선의 발을 $\\mathrm{M}$이라 하면 $\\overline{\\mathrm{AM}} = \\dfrac{12}{2} = 6\\text{ cm}$이다.\n직각삼각형 $\\mathrm{OAM}$에서 $\\overline{\\mathrm{OM}} = \\sqrt{8^2 - 6^2} = \\sqrt{64 - 36} = \\sqrt{28} = 2\\sqrt{7}\\text{ (cm)}$이다.\n$\\triangle\\mathrm{ABP}$의 넓이가 최대가 되려면 점 $\\mathrm{P}$에서 $\\overline{\\mathrm{AB}}$까지의 높이 $h$가 최대여야 하므로, 선분 $\\overline{\\mathrm{MO}}$의 연장선이 원과 만나는 점에 $\\mathrm{P}$가 있을 때 최대 높이 $h = 8 + 2\\sqrt{7}\\text{ cm}$가 된다.\n따라서 넓이의 최댓값은\n$$\\dfrac{1}{2} \\times 12 \\times (8 + 2\\sqrt{7}) = 6(8 + 2\\sqrt{7}) = 12(4 + \\sqrt{7})\\text{ (cm}^2\\text{)}$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_풍덕중_2학기_중간_중3_유사2_plans/q19-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반지름 8, 현 12로 변경해 최대 높이 r+OM=8+2√7로부터 최댓값을 구하게 했다.",
    "primaryMethod": "최대 높이가 반지름 $r$과 중심거리 $\\overline{\\mathrm{OM}}$의 합 $8 + 2\\sqrt{7}$임을 이용해 넓이를 구한다.",
    "decisiveStep": "최대 높이 $h = 8 + 2\\sqrt{7}$을 세우는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_CHORD",
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_풍덕중_2학기_중간_중3_유사2/q19-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-067",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_CHORD_PERP_BISECTOR"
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
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "일정 속력 이동과 두 관측각을 이용한 잔여 시간 계산",
    "category": "삼각비",
    "tags": [
      "부각 활용",
      "속력과 시간"
    ],
    "content": "한밤중에 파도에 휩쓸려 좌초된 배를 구조하기 위하여 헬리콥터가 출동하였다. 헬리콥터가 좌초된 배에서 나오는 불빛을 처음 관측하였을 때, 배를 내려다본 각의 크기는 $30^\\circ$이었다. 불빛을 처음 관측한 후 수면으로부터 일정한 높이와 시속 $75\\text{ km}$를 유지하면서 불빛을 관측한 쪽으로 직선 경로를 따라가 $4$분 후 다시 불빛을 관측하였고, 이때 배를 내려다본 각의 크기가 $60^\\circ$이었다. 헬리콥터가 좌초된 지점의 상공에 도착하기 위해서는 두 번째로 불빛을 관측한 지점으로부터 몇 초 더 이동해야 하는지 구하면? (단, 배는 좌초된 지점에서 이동하지 않는다.) (5점)",
    "choices": [
      "$60\\text{초}$",
      "$80\\text{초}$",
      "$100\\text{초}$",
      "$120\\text{초}$",
      "$150\\text{초}$"
    ],
    "answer": "④",
    "solution": "헬리콥터의 수면으로부터의 높이를 $h\\text{ km}$, 배의 좌초 지점을 $\\mathrm{P}$, 헬리콥터의 두 관측 지점을 각각 $\\mathrm{A, B}$, 배의 바로 위 상공을 $\\mathrm{H}$라 하자.\n$\\angle\\mathrm{PAH} = 30^\\circ$, $\\angle\\mathrm{PBH} = 60^\\circ$이므로 $\\overline{\\mathrm{AH}} = \\sqrt{3}h$, $\\overline{\\mathrm{BH}} = \\dfrac{h}{\\sqrt{3}} = \\dfrac{\\sqrt{3}}{3}h$이다.\n두 관측 지점 사이의 거리는 $\\overline{\\mathrm{AB}} = \\overline{\\mathrm{AH}} - \\overline{\\mathrm{BH}} = \\dfrac{2\\sqrt{3}}{3}h = 2\\overline{\\mathrm{BH}}$이다.\n속력이 일정하므로 거리 $\\overline{\\mathrm{BH}}$를 이동하는 데 걸리는 시간은 $\\overline{\\mathrm{AB}}$를 이동하는 데 걸린 시간 $4$분의 $\\dfrac{1}{2}$인 $2$분, 즉 $120$초이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_풍덕중_2학기_중간_중3_유사2_plans/q20-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "시속 75km, 4분으로 수치를 변경해 AB=2BH 비로 잔여 시간 120초를 구하게 했다.",
    "primaryMethod": "두 부각 $30^\\circ, 60^\\circ$로부터 $\\overline{\\mathrm{AB}} = 2\\overline{\\mathrm{BH}}$ 거리 비를 구해 이동 시간에 적용한다.",
    "decisiveStep": "$\\overline{\\mathrm{AB}} = \\frac{2\\sqrt{3}}{3}h = 2\\overline{\\mathrm{BH}}$ 비를 도출하는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_풍덕중_2학기_중간_중3_유사2/q20-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-064",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": null
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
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
    "conceptClusterKey": "빗변을 공유하는 합동 직각삼각형 교차 선분 길이",
    "category": "삼각비",
    "tags": [
      "합동 직각삼각형",
      "이등변삼각형"
    ],
    "content": "다음 그림과 같이 합동인 두 직각삼각형 $\\mathrm{ABC}$($\\angle\\mathrm{A} = 90^\\circ$)와 $\\mathrm{DCB}$($\\angle\\mathrm{D} = 90^\\circ$)의 빗변 $\\mathrm{BC}$를 겹쳐 놓았다. $\\overline{\\mathrm{AC}}$와 $\\overline{\\mathrm{BD}}$의 교점을 $\\mathrm{E}$라 하고 $\\overline{\\mathrm{BC}} = 18\\text{ cm}$, $\\angle\\mathrm{DBC} = 30^\\circ$일 때, $\\overline{\\mathrm{DE}}$의 길이는? (5점)",
    "choices": [
      "$3\\sqrt{3}\\text{ cm}$",
      "$5\\text{ cm}$",
      "$2\\sqrt{3}\\text{ cm}$",
      "$3\\text{ cm}$",
      "$\\sqrt{3}\\text{ cm}$"
    ],
    "answer": "①",
    "solution": "두 직각삼각형이 합동이므로 $\\angle\\mathrm{ACB} = \\angle\\mathrm{DBC} = 30^\\circ$이다.\n따라서 $\\triangle\\mathrm{EBC}$는 $\\overline{\\mathrm{EB}} = \\overline{\\mathrm{EC}}$인 이등변삼각형이고, $\\mathrm{E}$에서 $\\overline{\\mathrm{BC}}$에 내린 수선의 발을 $\\mathrm{M}$이라 하면 $\\overline{\\mathrm{BM}} = 9\\text{ cm}$이다.\n$\\overline{\\mathrm{BE}} = \\dfrac{9}{\\cos 30^\\circ} = \\dfrac{9}{\\frac{\\sqrt{3}}{2}} = 6\\sqrt{3}\\text{ (cm)}$이고, 직각삼각형 $\\mathrm{DBC}$에서 $\\overline{\\mathrm{BD}} = 18 \\cos 30^\\circ = 9\\sqrt{3}\\text{ cm}$이다.\n따라서 $\\overline{\\mathrm{DE}} = \\overline{\\mathrm{BD}} - \\overline{\\mathrm{BE}} = 9\\sqrt{3} - 6\\sqrt{3} = 3\\sqrt{3}\\text{ cm}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_풍덕중_2학기_중간_중3_유사2_plans/q21-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "BC=18cm로 변경해 BD와 BE의 차로 DE=3√3 cm를 구하게 했다.",
    "primaryMethod": "$\\triangle\\mathrm{EBC}$가 이등변삼각형임을 이용해 $\\overline{\\mathrm{BE}} = 6\\sqrt{3}$을 구하고 $\\overline{\\mathrm{BD}} = 9\\sqrt{3}$에서 뺀다.",
    "decisiveStep": "$\\overline{\\mathrm{DE}} = \\overline{\\mathrm{BD}} - \\overline{\\mathrm{BE}} = 9\\sqrt{3} - 6\\sqrt{3} = 3\\sqrt{3}$을 구하는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_풍덕중_2학기_중간_중3_유사2/q21-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-066",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": "TPL_TRIG_APPLICATION_CHAINED_MEASURE"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "서술형 1",
    "sourceOrdinal": 22,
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
    "conceptClusterKey": "탄젠트 값으로 각도를 구해 삼각비 식 계산",
    "category": "삼각비",
    "tags": [
      "서술형",
      "특수각",
      "식의 값"
    ],
    "content": "【서술형 1】 $\\angle\\mathrm{B} = 90^\\circ$인 직각삼각형 $\\mathrm{ABC}$에서 $\\tan A = 1$일 때, 다음 식의 값을 구하시오. (4점)<br>$$\\sqrt{2}\\sin A + \\dfrac{4\\cos A}{\\tan A}$$",
    "choices": [],
    "answer": "$1 + 2\\sqrt{2}$",
    "solution": "$\\angle\\mathrm{B} = 90^\\circ$인 직각삼각형 $\\mathrm{ABC}$에서 $\\tan A = 1$이므로 $\\angle\\mathrm{A} = 45^\\circ$이다.\n따라서 $\\sin 45^\\circ = \\dfrac{\\sqrt{2}}{2}$, $\\cos 45^\\circ = \\dfrac{\\sqrt{2}}{2}$이므로 주어진 식에 대입하면\n$$\\sqrt{2} \\times \\dfrac{\\sqrt{2}}{2} + \\dfrac{4 \\times \\frac{\\sqrt{2}}{2}}{1} = 1 + 2\\sqrt{2}$$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "tan A = 1 (45°)을 주어 sin 45°, cos 45°를 대입해 계산하게 했다.",
    "primaryMethod": "$\\tan A = 1$에서 $\\angle\\mathrm{A} = 45^\\circ$를 구한 뒤 $\\sin 45^\\circ, \\cos 45^\\circ$를 대입한다.",
    "decisiveStep": "$\\sqrt{2} \\times \\frac{\\sqrt{2}}{2} = 1$로 간단히 하는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [
      "COND_RIGHT_TRIANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-058",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_SPECIAL_ANGLE"
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "서술형 2",
    "sourceOrdinal": 23,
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
    "conceptClusterKey": "단위 사분원과 삼각비 표를 이용한 각도·선분 합",
    "category": "삼각비",
    "tags": [
      "서술형",
      "사분원",
      "삼각비의 표"
    ],
    "content": "【서술형 2】 반지름이 $1$인 사분원에서 점 $A$는 호 위에 있고 $B$는 $A$에서 반지름 $OC$에 내린 수선의 발이다. 반직선 $OA$와 점 $C$에서 그은 접선의 교점을 $D$라 하자. $\\angle AOB=x$이고 $OB\\approx0.72$이다. $x$가 아래 표에 있는 각 중 하나일 때 물음에 답하시오. (4점)<br>$$\\begin{array}{|c|c|c|c|} \\hline \\text{각도} & \\sin & \\cos & \\tan \\\\ \\hline 42^\\circ & 0.67 & 0.74 & 0.90 \\\\ \\hline 43^\\circ & 0.68 & 0.73 & 0.93 \\\\ \\hline 44^\\circ & 0.69 & 0.72 & 0.97 \\\\ \\hline \\end{array}$$<br>(1) $x$의 크기를 구하시오. (2점)<br>(2) $\\overline{\\mathrm{AB}} + \\overline{\\mathrm{CD}}$의 근삿값을 구하시오. (2점)",
    "choices": [],
    "answer": "(1) $44^\\circ$; (2) $1.66$",
    "solution": "(1) 반지름의 길이가 $1$인 사분원에서 $\\cos x = \\overline{\\mathrm{OB}}\\approx 0.72$이므로 삼각비의 표에서 $x = 44^\\circ$이다.\n\n(2) $\\overline{\\mathrm{AB}} = \\sin 44^\\circ\\approx 0.69$, $\\overline{\\mathrm{CD}} = \\tan 44^\\circ\\approx 0.97$이므로\n$$\\overline{\\mathrm{AB}} + \\overline{\\mathrm{CD}}\\approx 0.69 + 0.97 = 1.66$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_풍덕중_2학기_중간_중3_유사2_plans/q23-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "OB=0.72로 바꾸어 44°를 찾고 sin 44° + tan 44°를 구하게 했다.",
    "primaryMethod": "$\\cos x = \\overline{\\mathrm{OB}} = 0.72$로 각도 $44^\\circ$를 읽고 $\\sin 44^\\circ$와 $\\tan 44^\\circ$를 더한다.",
    "decisiveStep": "표에서 $\\cos 44^\\circ = 0.72$를 찾아 $\\sin 44^\\circ, \\tan 44^\\circ$로 연결하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_QUADRANT",
      "CC_TRIG_TABLE"
    ],
    "conditionKeys": [
      "COND_RADIUS_1"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_풍덕중_2학기_중간_중3_유사2/q23-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-055",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_BASIC_RELATION"
  },
  {
    "id": 24,
    "sourceQid": "24",
    "sourceQuestionNo": "24",
    "displayNo": "서술형 3",
    "sourceOrdinal": 24,
    "points": 8.0,
    "score": 8.0,
    "questionType": "서답형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "등거리 세 현이 이루는 정삼각형의 외접원 넓이",
    "category": "원의 성질",
    "tags": [
      "서술형",
      "등거리 현",
      "정삼각형 외접원"
    ],
    "content": "【서술형 3】 다음 그림에서 $\\triangle\\mathrm{ABC}$는 원 $\\mathrm{O}$에 내접하고 $\\overline{\\mathrm{OD}} \\perp \\overline{\\mathrm{AB}}$, $\\overline{\\mathrm{OE}} \\perp \\overline{\\mathrm{BC}}$, $\\overline{\\mathrm{OF}} \\perp \\overline{\\mathrm{CA}}$, $\\overline{\\mathrm{OD}} = \\overline{\\mathrm{OE}} = \\overline{\\mathrm{OF}}$이며 $\\overline{\\mathrm{AB}} = 18\\text{ cm}$일 때, 원 $\\mathrm{O}$의 넓이를 구하고자 한다. 아래 물음에 답하시오. (8점)<br>(1) $\\triangle\\mathrm{ABC}$는 어떤 삼각형인지 설명하시오. (2점)<br>(2) $\\overline{\\mathrm{AD}}$의 길이를 구하시오. (2점)<br>(3) 원 $\\mathrm{O}$의 반지름의 길이를 구하시오. (2점)<br>(4) 원 $\\mathrm{O}$의 넓이를 구하시오. (2점)",
    "choices": [],
    "answer": "(1) 정삼각형; (2) $9\\text{ cm}$; (3) $6\\sqrt{3}\\text{ cm}$; (4) $108\\pi\\text{ cm}^2$",
    "solution": "(1) 원 $\\mathrm{O}$의 중심에서 세 현 $\\overline{\\mathrm{AB}}, \\overline{\\mathrm{BC}}, \\overline{\\mathrm{CA}}$까지의 거리가 모두 같으므로 $\\overline{\\mathrm{AB}} = \\overline{\\mathrm{BC}} = \\overline{\\mathrm{CA}}$인 정삼각형이다.\n\n(2) 중심에서 현에 내린 수선은 현을 이등분하므로 $\\overline{\\mathrm{AD}} = \\dfrac{1}{2} \\times 18 = 9\\text{ cm}$이다.\n\n(3) 정삼각형의 외심 $\\mathrm{O}$에 대하여 $\\angle\\mathrm{OAD} = 30^\\circ$이므로 직각삼각형 $\\mathrm{OAD}$에서\n$$\\overline{\\mathrm{OA}} = \\dfrac{9}{\\cos 30^\\circ} = \\dfrac{9}{\\frac{\\sqrt{3}}{2}} = 6\\sqrt{3}\\text{ (cm)}$$\n\n(4) 원 $\\mathrm{O}$의 넓이는 $\\pi \\times (6\\sqrt{3})^2 = 108\\pi\\text{ cm}^2$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_풍덕중_2학기_중간_중3_유사2_plans/q24-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "AB=18cm로 변경해 반지름 6√3 cm와 원 넓이 108π cm²를 단계별로 구하게 했다.",
    "primaryMethod": "등거리 현 성질로 정삼각형임을 설명하고, $\\angle\\mathrm{OAD}=30^\\circ$를 이용해 외접원 반지름을 구한다.",
    "decisiveStep": "$\\overline{\\mathrm{OA}} = \\frac{9}{\\cos 30^\\circ} = 6\\sqrt{3}$을 구하는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_CHORD",
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_풍덕중_2학기_중간_중3_유사2/q24-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-069",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_CHORD_LENGTH"
  },
  {
    "id": 25,
    "sourceQid": "25",
    "sourceQuestionNo": "25",
    "displayNo": "서술형 4",
    "sourceOrdinal": 25,
    "points": 4.0,
    "score": 4.0,
    "questionType": "서답형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "반원에 접하는 세 접선과 사다리꼴에서 밑변 길이 구하기",
    "category": "원의 성질",
    "tags": [
      "서술형",
      "반원의 접선",
      "피타고라스 정리"
    ],
    "content": "【서술형 4】 다음 그림에서 $\\overline{\\mathrm{AD}}$, $\\overline{\\mathrm{BC}}$, $\\overline{\\mathrm{CD}}$는 지름이 $\\overline{\\mathrm{AB}}$인 반원 $\\mathrm{O}$의 접선이고, 세 점 $\\mathrm{A, B, E}$는 각각 그 접점이다. $\\overline{\\mathrm{AD}} = 9\\text{ cm}$, $\\overline{\\mathrm{AB}} = 12\\text{ cm}$일 때, $\\overline{\\mathrm{CB}}$의 길이를 구하시오. (4점)",
    "choices": [],
    "answer": "$4\\text{ cm}$",
    "solution": "$\\overline{\\mathrm{CB}} = x\\text{ cm}$라 하자. 원 밖의 한 점에서 그은 두 접선의 길이는 같으므로 $\\overline{\\mathrm{DE}} = \\overline{\\mathrm{AD}} = 9\\text{ cm}$, $\\overline{\\mathrm{CE}} = \\overline{\\mathrm{CB}} = x\\text{ cm}$이다.\n따라서 $\\overline{\\mathrm{CD}} = (9 + x)\\text{ cm}$이다.\n점 $\\mathrm{C}$에서 $\\overline{\\mathrm{AD}}$에 내린 수선의 발을 $\\mathrm{H}$라 하면 $\\overline{\\mathrm{CH}} = \\overline{\\mathrm{AB}} = 12\\text{ cm}$, $\\overline{\\mathrm{DH}} = (9 - x)\\text{ cm}$이다.\n직각삼각형 $\\mathrm{CDH}$에서 피타고라스 정리에 의해\n$$(9 + x)^2 = (9 - x)^2 + 12^2 \\implies 81 + 18x + x^2 = 81 - 18x + x^2 + 144$$\n$$36x = 144 \\implies x = 4$$\n따라서 $\\overline{\\mathrm{CB}} = 4\\text{ cm}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_풍덕중_2학기_중간_중3_유사2_plans/q25-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "AD=9, AB=12로 변경해 정수 해 CB=4cm가 나오도록 했다.",
    "primaryMethod": "접선의 길이로 $\\overline{\\mathrm{CD}} = 9+x$를 나타내고 수선 $\\overline{\\mathrm{CH}}$를 내려 피타고라스 정리를 세운다.",
    "decisiveStep": "$(9+x)^2 = (9-x)^2 + 12^2$에서 $36x = 144$를 푸는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_TANGENT",
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_풍덕중_2학기_중간_중3_유사2/q25-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-072",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_LENGTH"
  }
];
