window.examTitle = "25_왕운중_2학기_중간_중3_유사2";
window.examDisplayTitle = "2025 왕운중 2학기 중간고사 중3 수학 유사2";
window.examMeta = {
  "stem": "25_왕운중_2학기_중간_중3_유사2",
  "sourceArchiveFile": "original/middle/m3/2mid/25_왕운중_2학기_중간_중3_수학.js",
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
    1,
    2,
    4,
    4,
    3,
    4,
    4,
    1,
    2,
    2,
    5,
    2,
    3,
    1,
    3,
    5,
    1,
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
    "conceptClusterKey": "직각삼각형 세 변과 여각 삼각비의 합",
    "category": "삼각비",
    "tags": [
      "삼각비의 뜻",
      "피타고라스 정리"
    ],
    "content": "그림과 같이 $\\angle\\mathrm{C} = 90^\\circ$, $\\overline{\\mathrm{AB}} = 17$, $\\overline{\\mathrm{BC}} = 15$인 직각삼각형 $\\mathrm{ABC}$에서 $\\cos A + \\sin B$의 값은? (3점)",
    "choices": [
      "$\\dfrac{6}{17}$",
      "$\\dfrac{8}{17}$",
      "$\\dfrac{10}{17}$",
      "$\\dfrac{15}{17}$",
      "$\\dfrac{16}{17}$"
    ],
    "answer": "⑤",
    "solution": "직각삼각형 $\\mathrm{ABC}$에서 $\\angle\\mathrm{C} = 90^\\circ$이므로 피타고라스 정리에 의해\n$$\\overline{\\mathrm{AC}} = \\sqrt{17^2 - 15^2} = \\sqrt{289 - 225} = \\sqrt{64} = 8$$\n따라서 $\\cos A = \\dfrac{\\overline{\\mathrm{AC}}}{\\overline{\\mathrm{AB}}} = \\dfrac{8}{17}$, $\\sin B = \\dfrac{\\overline{\\mathrm{AC}}}{\\overline{\\mathrm{AB}}} = \\dfrac{8}{17}$이므로\n$$\\cos A + \\sin B = \\dfrac{8}{17} + \\dfrac{8}{17} = \\dfrac{16}{17}$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_왕운중_2학기_중간_중3_유사2_plans/q01-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$8$-$15$-$17$ 직각삼각형에서 나머지 변을 구해 $\\cos A + \\sin B$를 계산한다.",
    "primaryMethod": "피타고라스 정리로 $\\overline{\\mathrm{AC}}=8$을 구한 뒤 $\\cos A = \\sin B = \\frac{8}{17}$을 더한다.",
    "decisiveStep": "나머지 변 $\\overline{\\mathrm{AC}}=8$을 구해 두 삼각비가 같음을 확인하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_RATIO_DEFINITIONS",
      "CC_COMPLEMENTARY_ANGLE_TRIG"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "image": "assets/images/25_왕운중_2학기_중간_중3_유사2/q01-problem.svg",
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
    "conceptClusterKey": "사인 조건이 주어졌을 때 탄젠트 값 구하기",
    "category": "삼각비",
    "tags": [
      "삼각비의 뜻",
      "피타고라스 정리"
    ],
    "content": "$\\angle\\mathrm{B} = 90^\\circ$인 직각삼각형 $\\mathrm{ABC}$에서 $\\sin A = \\dfrac{8}{17}$일 때, $\\tan A$의 값은? (3점)",
    "choices": [
      "$\\dfrac{8}{15}$",
      "$\\dfrac{15}{17}$",
      "$\\dfrac{17}{15}$",
      "$\\dfrac{15}{8}$",
      "$\\dfrac{17}{8}$"
    ],
    "answer": "①",
    "solution": "$\\angle\\mathrm{B} = 90^\\circ$인 직각삼각형 $\\mathrm{ABC}$에서 $\\sin A = \\dfrac{\\overline{\\mathrm{BC}}}{\\overline{\\mathrm{AC}}} = \\dfrac{8}{17}$이므로 $\\overline{\\mathrm{BC}} = 8k$, $\\overline{\\mathrm{AC}} = 17k$($k > 0$)라 하면\n$$\\overline{\\mathrm{AB}} = \\sqrt{(17k)^2 - (8k)^2} = 15k$$\n따라서 $\\tan A = \\dfrac{\\overline{\\mathrm{BC}}}{\\overline{\\mathrm{AB}}} = \\dfrac{8k}{15k} = \\dfrac{8}{15}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\tan A$에서 $\\cos A$를 구하던 문제를 $\\sin A$에서 $\\tan A$를 구하도록 전환했다.",
    "primaryMethod": "$\\sin A=\\frac{8}{17}$에서 밑변 $15k$를 구해 $\\tan A$를 계산한다.",
    "decisiveStep": "빗변 $17k$와 대변 $8k$로부터 밑변 $15k$를 구해 $\\tan A$ 정의에 대입하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_RATIO_DEFINITIONS"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": "",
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
    "conceptClusterKey": "나눗셈과 제곱이 포함된 특수각 삼각비 계산",
    "category": "삼각비",
    "tags": [
      "특수각의 삼각비",
      "사칙연산"
    ],
    "content": "$\\dfrac{\\sin 60^\\circ}{\\tan 30^\\circ} - (\\cos 45^\\circ)^2 \\times \\cos 0^\\circ$를 계산한 값은? (3점)",
    "choices": [
      "$\\dfrac{3}{2}$",
      "$1$",
      "$\\dfrac{1}{2}$",
      "$0$",
      "$-1$"
    ],
    "answer": "②",
    "solution": "$\\sin 60^\\circ = \\dfrac{\\sqrt{3}}{2}$, $\\tan 30^\\circ = \\dfrac{\\sqrt{3}}{3}$, $\\cos 45^\\circ = \\dfrac{\\sqrt{2}}{2}$, $\\cos 0^\\circ = 1$이므로\n$$\\dfrac{\\sin 60^\\circ}{\\tan 30^\\circ} - (\\cos 45^\\circ)^2 \\times \\cos 0^\\circ = \\dfrac{\\frac{\\sqrt{3}}{2}}{\\frac{\\sqrt{3}}{3}} - \\left(\\dfrac{\\sqrt{2}}{2}\\right)^2 \\times 1 = \\dfrac{3}{2} - \\dfrac{1}{2} = 1$$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분수 나눗셈과 거듭제곱이 섞인 특수각 삼각비 혼합 식을 계산한다.",
    "primaryMethod": "특수각 삼각비 값을 대입해 번분수 $\\frac{3}{2}$과 제곱 $\\frac{1}{2}$의 차를 구한다.",
    "decisiveStep": "$\\frac{\\sqrt{3}/2}{\\sqrt{3}/3} = \\frac{3}{2}$을 정확히 약분해 계산하는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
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
    "conceptClusterKey": "삼각비의 표에서 두 각도 찾아 차 구하기",
    "category": "삼각비",
    "tags": [
      "삼각비의 표"
    ],
    "content": "다음 삼각비표에서 사인의 값이 $0.9703$으로 표시된 각을 $x$, 코사인의 값이 $0.1908$로 표시된 각을 $y$라 할 때, $y-x$의 값은? (3점)<br><table style=\"margin-top:6px;\"><tr><th>각도</th><th>$\\sin$</th><th>$\\cos$</th><th>$\\tan$</th></tr><tr><td>$75^\\circ$</td><td>$0.9659$</td><td>$0.2588$</td><td>$3.7321$</td></tr><tr><td>$76^\\circ$</td><td>$0.9703$</td><td>$0.2419$</td><td>$4.0108$</td></tr><tr><td>$77^\\circ$</td><td>$0.9744$</td><td>$0.2250$</td><td>$4.3315$</td></tr><tr><td>$78^\\circ$</td><td>$0.9781$</td><td>$0.2079$</td><td>$4.7046$</td></tr><tr><td>$79^\\circ$</td><td>$0.9816$</td><td>$0.1908$</td><td>$5.1446$</td></tr></table>",
    "choices": [
      "$0^\\circ$",
      "$1^\\circ$",
      "$2^\\circ$",
      "$3^\\circ$",
      "$4^\\circ$"
    ],
    "answer": "④",
    "solution": "삼각비의 표에서 $\\sin 76^\\circ\\approx 0.9703$이므로 $x = 76^\\circ$이고, $\\cos 79^\\circ\\approx 0.1908$이므로 $y = 79^\\circ$이다.\n따라서 $y - x = 79^\\circ - 76^\\circ = 3^\\circ$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "표에서 두 각도를 찾는 데서 한 단계 더 나아가 두 각의 차 $y - x$를 구하도록 했다.",
    "primaryMethod": "$x=76^\\circ, y=79^\\circ$를 표에서 찾아 $79^\\circ - 76^\\circ$를 계산한다.",
    "decisiveStep": "$\\sin$과 $\\cos$ 열을 구분해 각도를 읽고 차를 구하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_TABLE_LOOKUP"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-055",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_BASIC_RELATION"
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
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "예각 범위에서 삼각비 부호 판정과 제곱근 정리",
    "category": "삼각비",
    "tags": [
      "삼각비의 대소 관계",
      "제곱근의 성질"
    ],
    "content": "$0^\\circ < \\angle\\mathrm{A} < 45^\\circ$일 때, $\\sqrt{(\\sin A - \\cos 0^\\circ)^2} + \\sqrt{(\\tan A - \\tan 45^\\circ)^2}$의 값을 간단히 하면? (3점)",
    "choices": [
      "$\\sin A + \\tan A$",
      "$2 + \\sin A - \\tan A$",
      "$\\sin A - \\tan A$",
      "$2 - \\sin A - \\tan A$",
      "$\\tan A - \\sin A$"
    ],
    "answer": "④",
    "solution": "$\\cos 0^\\circ = 1$, $\\tan 45^\\circ = 1$이다.\n$0^\\circ < A < 45^\\circ$일 때 $0 < \\sin A < 1$, $0 < \\tan A < 1$이므로 $\\sin A - 1 < 0$, $\\tan A - 1 < 0$이다.\n따라서 근호를 풀면\n$$\\sqrt{(\\sin A - 1)^2} + \\sqrt{(\\tan A - 1)^2} = (1 - \\sin A) + (1 - \\tan A) = 2 - \\sin A - \\tan A$$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$0^\\circ < A < 45^\\circ$ 범위에서 $\\tan A < 1$ 조건을 활용해 두 음수 절댓값을 정리한다.",
    "primaryMethod": "$\\cos 0^\\circ=1, \\tan 45^\\circ=1$을 대입하고 두 식 모두 음수이므로 부호를 바꾸어 더한다.",
    "decisiveStep": "$0^\\circ < A < 45^\\circ$에서 $\\tan A < 1$임을 판별하는 단계",
    "crossConceptKeys": [
      "CC_RADICAL_SQUARE_ABSOLUTE_VALUE",
      "CC_TRIG_RATIO_ORDER"
    ],
    "conditionKeys": [
      "COND_RANGE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-056",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_BASIC_RELATION"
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
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "둔각삼각형 넓이와 135° 조건으로 변의 길이 역산",
    "category": "삼각비 활용",
    "tags": [
      "삼각형의 넓이",
      "둔각삼각형"
    ],
    "content": "다음 그림과 같이 $\\overline{\\mathrm{AB}} = 8$, $\\angle\\mathrm{ABC} = 135^\\circ$인 $\\triangle\\mathrm{ABC}$의 넓이가 $12\\sqrt{2}$일 때, $\\overline{\\mathrm{BC}}$의 길이는? (4점)",
    "choices": [
      "$3$",
      "$4$",
      "$6$",
      "$6\\sqrt{2}$",
      "$12$"
    ],
    "answer": "③",
    "solution": "둔각삼각형 $\\mathrm{ABC}$의 넓이 공식에 의해\n$$\\dfrac{1}{2} \\times 8 \\times \\overline{\\mathrm{BC}} \\times \\sin(180^\\circ - 135^\\circ) = 12\\sqrt{2}$$\n$$4 \\times \\overline{\\mathrm{BC}} \\times \\dfrac{\\sqrt{2}}{2} = 12\\sqrt{2} \\implies 2\\sqrt{2}\\,\\overline{\\mathrm{BC}} = 12\\sqrt{2} \\implies \\overline{\\mathrm{BC}} = 6$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_왕운중_2학기_중간_중3_유사2_plans/q06-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "넓이 순방향 계산에서 둔각 $135^\\circ$와 넓이를 주고 변 $\\overline{\\mathrm{BC}}$를 역추적하도록 전환했다.",
    "primaryMethod": "넓이 공식 $\\frac{1}{2}\\cdot 8\\cdot \\overline{\\mathrm{BC}}\\sin 45^\\circ = 12\\sqrt{2}$를 푼다.",
    "decisiveStep": "$\\sin(180^\\circ - 135^\\circ) = \\sin 45^\\circ = \\frac{\\sqrt{2}}{2}$를 적용해 방정식을 푸는 단계",
    "crossConceptKeys": [
      "CC_TRIANGLE_AREA_TRIG"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "image": "assets/images/25_왕운중_2학기_중간_중3_유사2/q06-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-061",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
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
    "conceptClusterKey": "단위 사분원에서 36°와 여각 54°의 옳은 삼각비 찾기",
    "category": "삼각비",
    "tags": [
      "사분원",
      "여각의 삼각비"
    ],
    "content": "반지름의 길이가 $1$인 사분원에서 $\\angle AOT=36^\\circ$이다. $\\sin 36^\\circ$, $\\cos 36^\\circ$, $\\tan 36^\\circ$, $\\tan 54^\\circ$의 근삿값은 각각 $0.59$, $0.81$, $0.73$, $1.38$이다. 다음 중 삼각비의 값을 소수 셋째 자리에서 반올림한 결과로 옳은 것은? (4점)",
    "choices": [
      "$\\cos 36^\\circ = 0.59$",
      "$\\sin 54^\\circ = 0.59$",
      "$\\tan 36^\\circ = 0.81$",
      "$\\cos 54^\\circ = 0.59$",
      "$\\tan 54^\\circ = 0.73$"
    ],
    "answer": "④",
    "solution": "반지름의 길이가 $1$인 사분원에서 $\\sin 36^\\circ\\approx 0.59$, $\\cos 36^\\circ\\approx 0.81$, $\\tan 36^\\circ\\approx 0.73$이다.\n여각 관계에 의해 $\\cos 54^\\circ = \\sin(90^\\circ - 54^\\circ) = \\sin 36^\\circ\\approx 0.59$이고, $\\sin 54^\\circ = \\cos 36^\\circ\\approx 0.81$이다.\n따라서 옳은 것은 $\\cos 54^\\circ\\approx 0.59$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_왕운중_2학기_중간_중3_유사2_plans/q07-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "옳지 않은 것 고르기에서 옳은 것 고르기로 바꾸고 $36^\\circ$와 여각 $54^\\circ$의 대응을 판별한다.",
    "primaryMethod": "$\\cos 54^\\circ = \\sin 36^\\circ = 0.59$임을 사분원 선분에서 확인한다.",
    "decisiveStep": "$36^\\circ$의 높이 $0.59$가 $54^\\circ$의 코사인 값과 같음을 연결하는 단계",
    "crossConceptKeys": [
      "CC_UNIT_QUARTER_CIRCLE",
      "CC_COMPLEMENTARY_ANGLE_TRIG"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "image": "assets/images/25_왕운중_2학기_중간_중3_유사2/q07-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-056",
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
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "60° 삼각형 수선과 피타고라스 정리로 변의 길이 합",
    "category": "삼각비 활용",
    "tags": [
      "삼각비와 길이",
      "피타고라스 정리"
    ],
    "content": "다음 그림과 같이 $\\overline{\\mathrm{AB}} = 8$, $\\overline{\\mathrm{BC}} = 5$, $\\angle\\mathrm{B} = 60^\\circ$인 $\\triangle\\mathrm{ABC}$에서 꼭짓점 $\\mathrm{A}$에서 변 $\\mathrm{BC}$에 내린 수선의 발을 $\\mathrm{H}$라 할 때, $\\overline{\\mathrm{AH}} + \\overline{\\mathrm{AC}}$의 길이는? (4점)",
    "choices": [
      "$7 + 2\\sqrt{3}$",
      "$11$",
      "$5 + 4\\sqrt{3}$",
      "$7 + 4\\sqrt{3}$",
      "$8 + 4\\sqrt{3}$"
    ],
    "answer": "④",
    "solution": "직각삼각형 $\\mathrm{ABH}$에서 $\\overline{\\mathrm{AB}} = 8$, $\\angle\\mathrm{B} = 60^\\circ$이므로\n$$\\overline{\\mathrm{BH}} = 8\\cos 60^\\circ = 4, \\qquad \\overline{\\mathrm{AH}} = 8\\sin 60^\\circ = 4\\sqrt{3}$$\n$\\overline{\\mathrm{BC}} = 5$이므로 $\\overline{\\mathrm{HC}} = 5 - 4 = 1$이고, 직각삼각형 $\\mathrm{AHC}$에서\n$$\\overline{\\mathrm{AC}} = \\sqrt{1^2 + (4\\sqrt{3})^2} = \\sqrt{1 + 48} = \\sqrt{49} = 7$$\n따라서 $\\overline{\\mathrm{AH}} + \\overline{\\mathrm{AC}} = 7 + 4\\sqrt{3}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_왕운중_2학기_중간_중3_유사2_plans/q08-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$45^\\circ$에서 $60^\\circ$로 각도를 바꾸어 $\\overline{\\mathrm{AC}}=7$과 $\\overline{\\mathrm{AH}}=4\\sqrt{3}$의 합을 구한다.",
    "primaryMethod": "수선 $\\mathrm{AH}$로 $\\overline{\\mathrm{BH}}=4, \\overline{\\mathrm{AH}}=4\\sqrt{3}$을 구하고 $\\overline{\\mathrm{HC}}=1$로 $\\overline{\\mathrm{AC}}=7$을 얻어 더한다.",
    "decisiveStep": "$\n\\overline{\\mathrm{HC}} = 5 - 4 = 1$로부터 $\\overline{\\mathrm{AC}} = \\sqrt{49} = 7$을 구하는 단계",
    "crossConceptKeys": [
      "CC_AUXILIARY_ALTITUDE",
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": "",
    "image": "assets/images/25_왕운중_2학기_중간_중3_유사2/q08-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-066",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": "TPL_TRIG_APPLICATION_CHAINED_MEASURE"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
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
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "두 변의 배수 관계가 주어진 직각삼각형의 삼각비 곱",
    "category": "삼각비",
    "tags": [
      "삼각비의 뜻",
      "피타고라스 정리"
    ],
    "content": "$\\angle\\mathrm{A} = 90^\\circ$인 직각삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{AC}} = 4\\overline{\\mathrm{AB}}$일 때, $\\sin C \\times \\cos C$의 값은? (5점)",
    "choices": [
      "$\\dfrac{4}{17}$",
      "$\\dfrac{6}{17}$",
      "$\\dfrac{8}{17}$",
      "$\\dfrac{12}{17}$",
      "$\\dfrac{16}{17}$"
    ],
    "answer": "①",
    "solution": "$\\overline{\\mathrm{AB}} = k$($k > 0$)라 하면 $\\overline{\\mathrm{AC}} = 4k$이므로 피타고라스 정리에 의해\n$$\\overline{\\mathrm{BC}} = \\sqrt{k^2 + (4k)^2} = \\sqrt{17}\\,k$$\n따라서 $\\sin C = \\dfrac{\\overline{\\mathrm{AB}}}{\\overline{\\mathrm{BC}}} = \\dfrac{1}{\\sqrt{17}}$, $\\cos C = \\dfrac{\\overline{\\mathrm{AC}}}{\\overline{\\mathrm{BC}}} = \\dfrac{4}{\\sqrt{17}}$이므로\n$$\\sin C \\times \\cos C = \\dfrac{1}{\\sqrt{17}} \\times \\dfrac{4}{\\sqrt{17}} = \\dfrac{4}{17}$$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$4$배 비례 조건에서 $\\sin C$와 $\\cos C$를 각각 구해 곱하도록 확장했다.",
    "primaryMethod": "$\\overline{\\mathrm{AB}}=k, \\overline{\\mathrm{AC}}=4k$로 빗변 $\\sqrt{17}k$를 구해 $\\sin C \\cos C$를 계산한다.",
    "decisiveStep": "두 삼각비의 분모 $\\sqrt{17}$이 곱해져 유리수 $\\frac{4}{17}$이 됨을 확인하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_RATIO_DEFINITIONS"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": "",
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
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "둔각이등변삼각형 내각 비와 삼각비의 비",
    "category": "삼각비",
    "tags": [
      "특수각의 삼각비",
      "비례배분"
    ],
    "content": "세 내각의 크기의 비가 $1 : 1 : 4$인 삼각형 $\\mathrm{ABC}$에서 $\\angle\\mathrm{A} = \\angle\\mathrm{B} < \\angle\\mathrm{C}$일 때, $\\cos A : \\tan B$의 값은? (5점)",
    "choices": [
      "$3 : \\sqrt{3}$",
      "$3 : 2$",
      "$1 : 2$",
      "$2 : 3$",
      "$\\sqrt{3} : 2$"
    ],
    "answer": "②",
    "solution": "삼각형의 세 내각의 합은 $180^\\circ$이므로\n$$\\angle\\mathrm{A} = \\angle\\mathrm{B} = 180^\\circ \\times \\dfrac{1}{1 + 1 + 4} = 30^\\circ$$\n따라서 $\\cos A = \\cos 30^\\circ = \\dfrac{\\sqrt{3}}{2}$, $\\tan B = \\tan 30^\\circ = \\dfrac{\\sqrt{3}}{3}$이므로\n$$\\cos A : \\tan B = \\dfrac{\\sqrt{3}}{2} : \\dfrac{\\sqrt{3}}{3} = \\dfrac{1}{2} : \\dfrac{1}{3} = 3 : 2$$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "내각 비를 $1:1:4$($30^\\circ, 30^\\circ, 120^\\circ$)로 바꾸고 $\\cos A : \\tan B$의 비를 가장 간단한 자연수 비로 구한다.",
    "primaryMethod": "비례배분으로 $A=B=30^\\circ$를 구한 뒤 $\\frac{\\sqrt{3}}{2} : \\frac{\\sqrt{3}}{3}$을 정수비로 정리한다.",
    "decisiveStep": "두 항의 공통인수 $\\sqrt{3}$을 약분하고 $6$을 곱해 $3:2$를 얻는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES",
      "CC_RATIO"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-057",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_SPECIAL_ANGLE"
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
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "둔각삼각형 넓이와 135° 조건으로 변 AC 구하기",
    "category": "삼각비 활용",
    "tags": [
      "삼각형의 넓이",
      "둔각삼각형"
    ],
    "content": "다음 그림과 같이 $\\triangle\\mathrm{ABC}$의 넓이가 $15$이고, $\\overline{\\mathrm{BC}} = 6$, $\\angle\\mathrm{ACB} = 135^\\circ$이다. 꼭짓점 $\\mathrm{A}$에서 직선 $\\mathrm{BC}$의 연장선에 내린 수선의 발을 $\\mathrm{H}$라 할 때, $\\overline{\\mathrm{AC}}$의 길이는? (4점)",
    "choices": [
      "$5$",
      "$5\\sqrt{2}$",
      "$6\\sqrt{2}$",
      "$5\\sqrt{3}$",
      "$10$"
    ],
    "answer": "②",
    "solution": "삼각형 $\\mathrm{ABC}$의 밑변을 $\\overline{\\mathrm{BC}} = 6$으로 보면 높이는 $\\overline{\\mathrm{AH}}$이므로\n$$\\dfrac{1}{2} \\times 6 \\times \\overline{\\mathrm{AH}} = 15 \\implies \\overline{\\mathrm{AH}} = 5$$\n$\\angle\\mathrm{ACB} = 135^\\circ$이므로 $\\angle\\mathrm{ACH} = 180^\\circ - 135^\\circ = 45^\\circ$이다.\n따라서 직각삼각형 $\\mathrm{AHC}$에서\n$$\\overline{\\mathrm{AC}} = \\dfrac{\\overline{\\mathrm{AH}}}{\\sin 45^\\circ} = \\dfrac{5}{\\frac{\\sqrt{2}}{2}} = 5\\sqrt{2}$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_왕운중_2학기_중간_중3_유사2_plans/q11-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "높이 $\\overline{\\mathrm{AH}}$를 구하는 데서 한 단계 더 나아가 빗변 $\\overline{\\mathrm{AC}}$의 길이를 구하도록 전환했다.",
    "primaryMethod": "넓이에서 높이 $\\overline{\\mathrm{AH}}=5$를 구한 뒤 외각 $45^\\circ$를 이용해 $\\overline{\\mathrm{AC}}=5\\sqrt{2}$를 구한다.",
    "decisiveStep": "$\\overline{\\mathrm{AH}}=5$에서 멈추지 않고 $\\frac{5}{\\sin 45^\\circ}$로 $\\overline{\\mathrm{AC}}$를 구하는 단계",
    "crossConceptKeys": [
      "CC_TRIANGLE_AREA_TRIG",
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "image": "assets/images/25_왕운중_2학기_중간_중3_유사2/q11-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-061",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": null
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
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
    "conceptClusterKey": "원에 내접하는 정육각형 넓이로 원과의 차 영역 넓이 구하기",
    "category": "삼각비 활용",
    "tags": [
      "정육각형",
      "원의 넓이",
      "삼각비"
    ],
    "content": "다음 그림과 같이 정육각형 $\\mathrm{ABCDEF}$가 원 $\\mathrm{O}$에 내접하고, 정육각형 $\\mathrm{ABCDEF}$의 넓이가 $96\\sqrt{3}$일 때, 원 $\\mathrm{O}$에서 정육각형 $\\mathrm{ABCDEF}$를 제외한 남은 부분의 넓이는? (5점)",
    "choices": [
      "$32\\pi - 48\\sqrt{3}$",
      "$64\\pi - 64\\sqrt{3}$",
      "$64\\pi - 48\\sqrt{3}$",
      "$16\\pi - 24\\sqrt{3}$",
      "$64\\pi - 96\\sqrt{3}$"
    ],
    "answer": "⑤",
    "solution": "원 $\\mathrm{O}$의 반지름의 길이를 $r$이라 하면 정육각형 $\\mathrm{ABCDEF}$는 한 변의 길이가 $r$인 정삼각형 $6$개로 이루어져 있다.\n정육각형의 넓이가 $96\\sqrt{3}$이므로 정삼각형 $1$개의 넓이는 $\\dfrac{96\\sqrt{3}}{6} = 16\\sqrt{3}$이다.\n$$\\dfrac{1}{2} \\times r \\times r \\times \\sin 60^\\circ = 16\\sqrt{3} \\implies \\dfrac{\\sqrt{3}}{4}r^2 = 16\\sqrt{3} \\implies r^2 = 64$$\n따라서 원 $\\mathrm{O}$의 넓이는 $\\pi r^2 = 64\\pi$이므로 남은 부분의 넓이는 $64\\pi - 96\\sqrt{3}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_왕운중_2학기_중간_중3_유사2_plans/q12-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "수선의 발 $\\overline{\\mathrm{OH}}$를 주던 문제에서 정육각형 넓이를 주고 반지름을 역추적해 색칠한 넓이를 구하는 심화 문항이다.",
    "primaryMethod": "정육각형 넓이를 $6$으로 나눈 정삼각형 넓이 $16\\sqrt{3}$으로부터 $r^2=64$를 구해 원 넓이에서 뺀다.",
    "decisiveStep": "정육각형이 반지름 $r$인 정삼각형 $6$개로 분할됨을 이용해 $r^2=64$를 역산하는 단계",
    "crossConceptKeys": [
      "CC_TRIANGLE_AREA_TRIG",
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": "",
    "image": "assets/images/25_왕운중_2학기_중간_중3_유사2/q12-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-062",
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
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "반지름과 중심거리로 현의 길이 역산",
    "category": "원의 성질",
    "tags": [
      "원과 직선",
      "현의 성질"
    ],
    "content": "다음 그림과 같이 원 $\\mathrm{O}$의 반지름의 길이가 $15$이고 원의 중심 $\\mathrm{O}$에서 현 $\\mathrm{AB}$에 내린 수선의 발을 $\\mathrm{H}$라 할 때 $\\overline{\\mathrm{OH}} = 9$이다. 이때 현 $\\mathrm{AB}$의 길이 $x$의 값은? (4점)",
    "choices": [
      "$26$",
      "$24$",
      "$20$",
      "$18$",
      "$12$"
    ],
    "answer": "②",
    "solution": "직각삼각형 $\\mathrm{OAH}$에서 피타고라스 정리에 의해 $\\overline{\\mathrm{AH}} = \\sqrt{15^2 - 9^2} = \\sqrt{225 - 81} = \\sqrt{144} = 12$이다.\n원의 중심에서 현에 내린 수선은 현을 이등분하므로 $x = \\overline{\\mathrm{AB}} = 2\\overline{\\mathrm{AH}} = 24$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_왕운중_2학기_중간_중3_유사2_plans/q13-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반지름을 구하던 문항을 반지름과 중심거리로 현의 길이 $x$를 구하도록 전환했다.",
    "primaryMethod": "$\\overline{\\mathrm{AH}}=\\sqrt{15^2-9^2}=12$를 구하고 현의 이등분 성질로 $2$배한다.",
    "decisiveStep": "반현 $12$에서 멈추지 않고 전체 현 $24$를 구하는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_CHORD_PERP_BISECTOR"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "image": "assets/images/25_왕운중_2학기_중간_중3_유사2/q13-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-067",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_CHORD_PERP_BISECTOR"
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
    "conceptClusterKey": "중심거리가 같은 두 현의 길이 같음 증명 빈칸 판별",
    "category": "원의 성질",
    "tags": [
      "원과 직선",
      "합동 증명"
    ],
    "content": "다음은 원의 중심에서 같은 거리에 있는 두 현의 길이는 같음을 증명하는 과정이다. (가)~(마)에 들어갈 것으로 옳지 않은 것은? (4점)<br><div class=\"note-box\"><b>[증명]</b> 원 $\\mathrm{O}$의 중심에서 두 현 $\\mathrm{AB}$, $\\mathrm{CD}$에 내린 수선의 발을 각각 $\\mathrm{M}$, $\\mathrm{N}$이라 하면 $\\triangle\\mathrm{OAM}$과 $\\triangle\\mathrm{OCN}$에서<br>$\\angle\\mathrm{OMA} = \\angle\\mathrm{ONC} = \\text{(가)}$<br>$\\overline{\\mathrm{OA}} = \\text{(나)}$ (반지름)<br>$\\overline{\\mathrm{OM}} = \\text{(다)}$ (가정)<br>따라서 $\\triangle\\mathrm{OAM} \\equiv \\triangle\\mathrm{OCN}$ ( (라) )<br>그러므로 $\\overline{\\mathrm{AM}} = \\text{(마)}$이고, $\\overline{\\mathrm{AB}} = 2\\overline{\\mathrm{AM}} = 2\\overline{\\mathrm{CN}} = \\overline{\\mathrm{CD}}$이다.</div>",
    "choices": [
      "(마) $\\overline{\\mathrm{CN}}$",
      "(가) $90^\\circ$",
      "(라) SAS 합동",
      "(다) $\\overline{\\mathrm{ON}}$",
      "(나) $\\overline{\\mathrm{OC}}$"
    ],
    "answer": "③",
    "solution": "두 직각삼각형 $\\mathrm{OAM}$과 $\\mathrm{OCN}$에서 빗변의 길이($\\overline{\\mathrm{OA}} = \\overline{\\mathrm{OC}}$)와 다른 한 변의 길이($\\overline{\\mathrm{OM}} = \\overline{\\mathrm{ON}}$)가 각각 같으므로 합동 조건은 RHS 합동이다.\n따라서 (라)에 들어갈 내용으로 SAS 합동을 고른 것이 옳지 않다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "현의 수직이등분 증명에서 중심거리가 같은 두 현의 길이 같음 증명으로 빈칸 주제를 전환했다.",
    "primaryMethod": "직각삼각형 빗변 $\\overline{\\mathrm{OA}}=\\overline{\\mathrm{OC}}$와 한 변 $\\overline{\\mathrm{OM}}=\\overline{\\mathrm{ON}}$이므로 RHS 합동임을 판별한다.",
    "decisiveStep": "두 직각삼각형의 합동 조건이 SAS가 아니라 RHS 합동임을 구분하는 단계",
    "crossConceptKeys": [
      "CC_EQUAL_CHORDS_EQUAL_DISTANCE"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-069",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_CHORD_LENGTH"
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
    "conceptClusterKey": "활꼴 현과 높이 조건으로 원의 둘레 구하기",
    "category": "원의 성질",
    "tags": [
      "원과 직선",
      "원의 둘레"
    ],
    "content": "다음 그림과 같이 호 $\\mathrm{AB}$는 어떤 원의 일부분이다. $\\overline{\\mathrm{CM}} \\perp \\overline{\\mathrm{AB}}$($\\mathrm{M}$은 현 $\\mathrm{AB}$의 중점, $\\mathrm{C}$는 작은 호 $\\mathrm{AB}$ 위)이고 $\\overline{\\mathrm{AB}} = 16\\,\\mathrm{cm}$, $\\overline{\\mathrm{CM}} = 4\\,\\mathrm{cm}$일 때, 이 원의 둘레의 길이는? (4점)",
    "choices": [
      "$20\\pi\\,\\mathrm{cm}$",
      "$16\\pi\\,\\mathrm{cm}$",
      "$12\\pi\\,\\mathrm{cm}$",
      "$10\\pi\\,\\mathrm{cm}$",
      "$8\\pi\\,\\mathrm{cm}$"
    ],
    "answer": "①",
    "solution": "원의 중심을 $\\mathrm{O}$, 반지름의 길이를 $r\\,\\mathrm{cm}$라 하면 $\\overline{\\mathrm{OM}} = (r - 4)\\,\\mathrm{cm}$이고 $\\overline{\\mathrm{AM}} = \\dfrac{1}{2}\\overline{\\mathrm{AB}} = 8\\,\\mathrm{cm}$이다.\n직각삼각형 $\\mathrm{OAM}$에서 피타고라스 정리에 의해\n$$r^2 = (r - 4)^2 + 8^2 \\implies r^2 = r^2 - 8r + 16 + 64 \\implies 8r = 80 \\implies r = 10\\,\\mathrm{cm}$$\n따라서 이 원의 둘레의 길이는 $2\\pi \\times 10 = 20\\pi\\,\\mathrm{cm}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_왕운중_2학기_중간_중3_유사2_plans/q15-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원의 넓이를 구하던 문항에서 원의 둘레의 길이를 구하도록 목표를 전환했다.",
    "primaryMethod": "$r^2=(r-4)^2+8^2$에서 반지름 $r=10$을 구한 뒤 원의 둘레 $2\\pi r = 20\\pi$를 계산한다.",
    "decisiveStep": "반지름 $r=10$을 구한 뒤 넓이($100\\pi$)가 아닌 둘레($20\\pi$)를 구하는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_CHORD_PERP_BISECTOR"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "image": "assets/images/25_왕운중_2학기_중간_중3_유사2/q15-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-067",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_CHORD_PERP_BISECTOR"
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
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "원의 둘레 조건으로 내접 정삼각형의 넓이 역산",
    "category": "원의 성질",
    "tags": [
      "원과 직선",
      "정삼각형",
      "무게중심"
    ],
    "content": "그림과 같이 $\\triangle ABC$가 원 $\\mathrm{O}$에 내접한다. 원의 중심에서 $\\overline{\\mathrm{AB}}$, $\\overline{\\mathrm{BC}}$, $\\overline{\\mathrm{CA}}$에 내린 수선의 발을 각각 $\\mathrm{D}$, $\\mathrm{E}$, $\\mathrm{F}$라 할 때, $\\overline{\\mathrm{OD}} = \\overline{\\mathrm{OE}} = \\overline{\\mathrm{OF}}$이다. 원 $\\mathrm{O}$의 둘레의 길이가 $16\\sqrt{3}\\pi$일 때, $\\triangle\\mathrm{ABC}$의 넓이는? (4점)",
    "choices": [
      "$96\\sqrt{3}$",
      "$120\\sqrt{3}$",
      "$144\\sqrt{3}$",
      "$168\\sqrt{3}$",
      "$192\\sqrt{3}$"
    ],
    "answer": "③",
    "solution": "원 $\\mathrm{O}$의 반지름의 길이를 $r$이라 하면 $2\\pi r = 16\\sqrt{3}\\pi$이므로 $r = 8\\sqrt{3}$이다.\n$\\overline{\\mathrm{OD}} = \\overline{\\mathrm{OE}} = \\overline{\\mathrm{OF}}$이므로 $\\overline{\\mathrm{AB}} = \\overline{\\mathrm{BC}} = \\overline{\\mathrm{CA}}$이고 $\\triangle\\mathrm{ABC}$는 정삼각형이다.\n점 $\\mathrm{O}$는 $\\triangle\\mathrm{ABC}$의 무게중심과 같으므로 정삼각형 $\\mathrm{ABC}$의 높이는 $\\dfrac{3}{2} \\times 8\\sqrt{3} = 12\\sqrt{3}$이고, 한 변의 길이는 $\\dfrac{12\\sqrt{3}}{\\sin 60^\\circ} = 24$이다.\n따라서 $\\triangle\\mathrm{ABC}$의 넓이는 $\\dfrac{1}{2} \\times 24 \\times 12\\sqrt{3} = 144\\sqrt{3}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_왕운중_2학기_중간_중3_유사2_plans/q16-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각형 한 변으로 원 둘레를 구하던 문제를 원 둘레로 정삼각형 넓이를 역산하도록 전환했다.",
    "primaryMethod": "원 둘레로 반지름 $8\\sqrt{3}$을 구하고 무게중심 비로 높이 $12\\sqrt{3}$, 밑변 $24$를 얻어 넓이를 구한다.",
    "decisiveStep": "반지름 $r = 8\\sqrt{3}$이 외심(무게중심)에서 꼭짓점까지의 거리임을 이용해 높이를 구하는 단계",
    "crossConceptKeys": [
      "CC_EQUAL_CHORDS_EQUAL_DISTANCE",
      "CC_TRIANGLE_AREA_TRIG"
    ],
    "conditionKeys": [
      "COND_TRIANGLE_SIDES"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": "",
    "image": "assets/images/25_왕운중_2학기_중간_중3_유사2/q16-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-069",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_CHORD_LENGTH"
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
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "반원의 두 평행 접선과 공통 접선으로 선분 AC 구하기",
    "category": "원의 성질",
    "tags": [
      "원의 접선",
      "피타고라스 정리"
    ],
    "content": "다음 그림과 같이 $\\overline{\\mathrm{PA}}$, $\\overline{\\mathrm{QC}}$, $\\overline{\\mathrm{PQ}}$가 반원 $\\mathrm{O}$의 접선이고, 세 점 $\\mathrm{A}$, $\\mathrm{B}$, $\\mathrm{C}$가 접점($\\overline{\\mathrm{AC}}$가 지름)일 때, $\\overline{\\mathrm{PA}} = 4$, $\\overline{\\mathrm{QC}} = 9$이면 $\\overline{\\mathrm{AC}}$의 길이는? (4점)",
    "choices": [
      "$8$",
      "$9$",
      "$10$",
      "$11$",
      "$12$"
    ],
    "answer": "⑤",
    "solution": "원 밖의 한 점에서 그은 두 접선의 길이는 같으므로 $\\overline{\\mathrm{PB}} = \\overline{\\mathrm{PA}} = 4$, $\\overline{\\mathrm{QB}} = \\overline{\\mathrm{QC}} = 9$이다.\n따라서 $\\overline{\\mathrm{PQ}} = 4 + 9 = 13$이다.\n점 $\\mathrm{P}$에서 $\\overline{\\mathrm{QC}}$에 내린 수선의 발을 $\\mathrm{H}$라 하면 $\\overline{\\mathrm{CH}} = 4$, $\\overline{\\mathrm{QH}} = 9 - 4 = 5$이므로 직각삼각형 $\\mathrm{PQH}$에서\n$$\\overline{\\mathrm{AC}} = \\overline{\\mathrm{PH}} = \\sqrt{13^2 - 5^2} = \\sqrt{169 - 25} = \\sqrt{144} = 12$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_왕운중_2학기_중간_중3_유사2_plans/q17-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 접선 뺄셈($x = PQ - PA$)에서 수선 피타고라스 정리를 이용해 지름 $\\overline{\\mathrm{AC}}$를 구하도록 발전시켰다.",
    "primaryMethod": "$\\overline{\\mathrm{PQ}}=4+9=13$과 수선 $\\overline{\\mathrm{PH}}$로 만든 직각삼각형에서 $\\overline{\\mathrm{AC}}=\\sqrt{13^2-5^2}=12$를 구한다.",
    "decisiveStep": "두 접선의 합 $\\overline{\\mathrm{PQ}}=13$과 차 $\\overline{\\mathrm{QH}}=5$를 결합해 지름을 구하는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_TANGENT_LENGTH",
      "CC_AUXILIARY_ALTITUDE"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": "",
    "image": "assets/images/25_왕운중_2학기_중간_중3_유사2/q17-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-071",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_LENGTH"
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "연쇄 외접 내접원들의 공통접선 길이 관계",
    "category": "원의 성질",
    "tags": [
      "원의 접선",
      "내접원"
    ],
    "content": "다음 그림과 같이 $4$개의 원은 각각 네 개의 삼각형 $\\triangle\\mathrm{ABC}$, $\\triangle\\mathrm{ACD}$, $\\triangle\\mathrm{ADE}$, $\\triangle\\mathrm{AEF}$의 내접원이고, 이웃한 두 원은 공통접선 $\\overline{\\mathrm{AC}}$, $\\overline{\\mathrm{AD}}$, $\\overline{\\mathrm{AE}}$ 위의 같은 점에서 서로 접한다. $\\overline{\\mathrm{AB}} = 28$, $\\overline{\\mathrm{BC}} = 22$, $\\overline{\\mathrm{CD}} = 18$, $\\overline{\\mathrm{DE}} = 14$, $\\overline{\\mathrm{EF}} = 10$일 때, $2\\overline{\\mathrm{AD}} - \\overline{\\mathrm{AF}}$의 값은? (4점)",
    "choices": [
      "$28$",
      "$32$",
      "$36$",
      "$40$",
      "$44$"
    ],
    "answer": "①",
    "solution": "두 원이 변 $\\mathrm{AC}$ 위의 같은 점에서 접하므로 점 $\\mathrm{A}$에서 두 원에 그은 접선의 길이가 같다. 따라서\n$$\\dfrac{\\overline{\\mathrm{AB}} + \\overline{\\mathrm{AC}} - \\overline{\\mathrm{BC}}}{2} = \\dfrac{\\overline{\\mathrm{AC}} + \\overline{\\mathrm{AD}} - \\overline{\\mathrm{CD}}}{2} \\implies \\overline{\\mathrm{AD}} = \\overline{\\mathrm{AB}} - \\overline{\\mathrm{BC}} + \\overline{\\mathrm{CD}}$$\n같은 원리로 $\\overline{\\mathrm{AF}} = \\overline{\\mathrm{AD}} - \\overline{\\mathrm{DE}} + \\overline{\\mathrm{EF}}$이다.\n따라서\n$$\\overline{\\mathrm{AD}} = 28 - 22 + 18 = 24, \\qquad \\overline{\\mathrm{AF}} = 24 - 14 + 10 = 20$$\n그러므로 $2\\overline{\\mathrm{AD}} - \\overline{\\mathrm{AF}} = 2 \\times 24 - 20 = 28$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_왕운중_2학기_중간_중3_유사2_plans/q18-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "연쇄 내접원의 공통접선 길이 소거 성질을 유도하여 일차결합 $2\\overline{\\mathrm{AD}} - \\overline{\\mathrm{AF}}$를 구하는 심화 문항이다.",
    "primaryMethod": "공통접선 길이 같음으로 $\\overline{\\mathrm{AD}} = \\overline{\\mathrm{AB}} - \\overline{\\mathrm{BC}} + \\overline{\\mathrm{CD}}$를 유도해 차례로 길이를 구한다.",
    "decisiveStep": "이웃한 두 원이 같은 점에서 접하므로 $\\overline{\\mathrm{AC}}$가 소거되는 관계식을 세우는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_TANGENT_LENGTH"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": "",
    "image": "assets/images/25_왕운중_2학기_중간_중3_유사2/q18-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-071",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_LENGTH"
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
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "직각삼각형 외심과 중점 수선에서 tan x 구하기",
    "category": "삼각비 활용",
    "tags": [
      "직각삼각형의 외심",
      "삼각비"
    ],
    "content": "다음 그림과 같이 $\\angle\\mathrm{B} = 90^\\circ$인 직각삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{AC}}$의 중점을 $\\mathrm{M}$, 점 $\\mathrm{M}$에서 $\\overline{\\mathrm{BC}}$에 내린 수선의 발을 $\\mathrm{H}$라 하자. $\\overline{\\mathrm{AB}} = 8$, $\\overline{\\mathrm{BC}} = 15$, $\\angle\\mathrm{BMH} = x$라 할 때, $\\tan x$의 값은? (5점)",
    "choices": [
      "$\\dfrac{8}{17}$",
      "$\\dfrac{8}{15}$",
      "$\\dfrac{15}{17}$",
      "$\\dfrac{17}{15}$",
      "$\\dfrac{15}{8}$"
    ],
    "answer": "⑤",
    "solution": "점 $\\mathrm{M}$은 직각삼각형 $\\mathrm{ABC}$의 빗변의 중점(외심)이므로 $\\overline{\\mathrm{BM}} = \\overline{\\mathrm{CM}}$이다.\n이등변삼각형 $\\mathrm{MBC}$에서 $\\overline{\\mathrm{MH}} \\perp \\overline{\\mathrm{BC}}$이므로 점 $\\mathrm{H}$는 $\\overline{\\mathrm{BC}}$의 중점이고 $\\overline{\\mathrm{BH}} = \\dfrac{15}{2}$이다.\n또한 삼각형의 중점연결정리에 의해 $\\overline{\\mathrm{MH}} = \\dfrac{1}{2}\\overline{\\mathrm{AB}} = \\dfrac{1}{2} \\times 8 = 4$이다.\n따라서 직각삼각형 $\\mathrm{BMH}$에서\n$$\\tan x = \\dfrac{\\overline{\\mathrm{BH}}}{\\overline{\\mathrm{MH}}} = \\dfrac{\\frac{15}{2}}{4} = \\dfrac{15}{8}$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_왕운중_2학기_중간_중3_유사2_plans/q19-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$8$-$15$-$17$ 직각삼각형에서 외심·이등변삼각형·중점연결정리를 결합해 $\\tan x$를 구하는 심화 문항이다.",
    "primaryMethod": "외심으로 $\\overline{\\mathrm{BH}}=\\frac{15}{2}$를, 중점연결정리로 $\\overline{\\mathrm{MH}}=4$를 구해 $\\tan x$를 계산한다.",
    "decisiveStep": "이등변삼각형의 꼭지각에서 내린 수선이 밑변을 이등분함($\\overline{\\mathrm{BH}}=\\frac{15}{2}$)을 찾는 단계",
    "crossConceptKeys": [
      "CC_TRIG_RATIO_DEFINITIONS"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": "",
    "image": "assets/images/25_왕운중_2학기_중간_중3_유사2/q19-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-066",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": "TPL_TRIG_APPLICATION_CHAINED_MEASURE"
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
    "conceptClusterKey": "직사각형 내접 직각삼각형을 이용한 cos 75° 유도",
    "category": "삼각비 활용",
    "tags": [
      "직사각형",
      "특수각",
      "75° 삼각비"
    ],
    "content": "다음 그림과 같이 직사각형 $\\mathrm{ABCD}$ 안에 내접하는 $\\triangle\\mathrm{AEF}$는 $\\angle\\mathrm{AEF} = 90^\\circ$, $\\overline{\\mathrm{AF}} = 4$, $\\angle\\mathrm{EAF} = 30^\\circ$인 직각삼각형이고(점 $\\mathrm{E}$는 $\\overline{\\mathrm{BC}}$ 위, 점 $\\mathrm{F}$는 $\\overline{\\mathrm{CD}}$ 위), $\\angle\\mathrm{BAE} = 45^\\circ$일 때, 이 도형을 이용하여 구한 $\\cos 75^\\circ$의 값은? (5점)",
    "choices": [
      "$\\dfrac{\\sqrt{6} - \\sqrt{2}}{2}$",
      "$\\dfrac{\\sqrt{3} - 1}{4}$",
      "$\\dfrac{\\sqrt{6} - \\sqrt{2}}{4}$",
      "$\\dfrac{\\sqrt{6} + \\sqrt{2}}{4}$",
      "$\\dfrac{\\sqrt{6} - \\sqrt{2}}{6}$"
    ],
    "answer": "③",
    "solution": "직각삼각형 $\\mathrm{AEF}$에서 $\\overline{\\mathrm{AF}} = 4$, $\\angle\\mathrm{EAF} = 30^\\circ$이므로\n$$\\overline{\\mathrm{AE}} = 4\\cos 30^\\circ = 2\\sqrt{3}, \\qquad \\overline{\\mathrm{EF}} = 4\\sin 30^\\circ = 2$$\n직각삼각형 $\\mathrm{ABE}$에서 $\\angle\\mathrm{BAE} = 45^\\circ$이므로 $\\overline{\\mathrm{AB}} = \\overline{\\mathrm{BE}} = 2\\sqrt{3}\\cos 45^\\circ = \\sqrt{6}$이다.\n또 $\\angle\\mathrm{CEF} = 180^\\circ - 90^\\circ - 45^\\circ = 45^\\circ$이므로 직각삼각형 $\\mathrm{ECF}$에서 $\\overline{\\mathrm{EC}} = \\overline{\\mathrm{FC}} = 2\\cos 45^\\circ = \\sqrt{2}$이다.\n따라서 $\\overline{\\mathrm{DC}} = \\overline{\\mathrm{AB}} = \\sqrt{6}$이므로 $\\overline{\\mathrm{DF}} = \\overline{\\mathrm{DC}} - \\overline{\\mathrm{FC}} = \\sqrt{6} - \\sqrt{2}$이다.\n직각삼각형 $\\mathrm{ADF}$에서 $\\angle\\mathrm{DAF} = 90^\\circ - 45^\\circ - 30^\\circ = 15^\\circ$이므로 $\\angle\\mathrm{AFD} = 75^\\circ$이고,\n$$\\cos 75^\\circ = \\dfrac{\\overline{\\mathrm{DF}}}{\\overline{\\mathrm{AF}}} = \\dfrac{\\sqrt{6} - \\sqrt{2}}{4}$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_왕운중_2학기_중간_중3_유사2_plans/q20-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직사각형 내접 직각삼각형과 두 $45^\\circ$ 직각삼각형을 이용해 $\\cos 75^\\circ$의 정확한 값을 유도하는 심화 문항이다.",
    "primaryMethod": "$\\overline{\\mathrm{AB}}=\\sqrt{6}, \\overline{\\mathrm{FC}}=\\sqrt{2}$를 구해 $\\overline{\\mathrm{DF}}=\\sqrt{6}-\\sqrt{2}$를 얻고 $\\cos 75^\\circ$를 구한다.",
    "decisiveStep": "$\\angle\\mathrm{DAF}=15^\\circ$로부터 $\\angle\\mathrm{AFD}=75^\\circ$임을 찾아 $\\frac{\\overline{\\mathrm{DF}}}{\\overline{\\mathrm{AF}}}$를 계산하는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": "",
    "image": "assets/images/25_왕운중_2학기_중간_중3_유사2/q20-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-065",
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
    "conceptClusterKey": "삼각형 넓이와 사인 조건으로 변의 길이 역산",
    "category": "삼각비 활용",
    "tags": [
      "삼각형의 넓이",
      "서술형"
    ],
    "content": "[서술형 1] 다음 그림과 같이 $\\overline{\\mathrm{AB}} = 12$인 삼각형 $\\mathrm{ABC}$에서 $\\sin B = \\dfrac{3}{4}$이고 $\\triangle\\mathrm{ABC}$의 넓이가 $45$일 때, $\\overline{\\mathrm{BC}}$의 길이를 구하고 그 과정을 서술하시오. (4점)",
    "choices": [],
    "answer": "$10$",
    "solution": "삼각형 $\\mathrm{ABC}$의 넓이 공식에 의해\n$$\\triangle\\mathrm{ABC} = \\dfrac{1}{2} \\times \\overline{\\mathrm{AB}} \\times \\overline{\\mathrm{BC}} \\times \\sin B$$\n$\\overline{\\mathrm{AB}} = 12$, $\\sin B = \\dfrac{3}{4}$, $\\triangle\\mathrm{ABC} = 45$를 대입하면\n$$\\dfrac{1}{2} \\times 12 \\times \\overline{\\mathrm{BC}} \\times \\dfrac{3}{4} = 45 \\implies \\dfrac{9}{2}\\,\\overline{\\mathrm{BC}} = 45 \\implies \\overline{\\mathrm{BC}} = 10$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_왕운중_2학기_중간_중3_유사2_plans/q21-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "넓이를 구하는 문제에서 넓이 $45$를 주고 $\\overline{\\mathrm{BC}}$를 역추적하도록 서술형을 전환했다.",
    "primaryMethod": "삼각형 넓이 공식 $\\frac{1}{2} \\cdot 12 \\cdot \\overline{\\mathrm{BC}} \\cdot \\frac{3}{4} = 45$를 푼다.",
    "decisiveStep": "주어진 넓이 $45$를 등식에 대입해 $\\overline{\\mathrm{BC}}$의 일차방정식을 푸는 단계",
    "crossConceptKeys": [
      "CC_TRIANGLE_AREA_TRIG"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "image": "assets/images/25_왕운중_2학기_중간_중3_유사2/q21-problem.svg",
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
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "사인 조건으로 직각삼각형의 코사인·탄젠트 구하기",
    "category": "삼각비",
    "tags": [
      "삼각비의 뜻",
      "피타고라스 정리",
      "서술형"
    ],
    "content": "[서술형 2] 다음 그림과 같이 $\\angle\\mathrm{B} = 90^\\circ$인 직각삼각형 $\\mathrm{ABC}$에서 $\\sin A = \\dfrac{8}{17}$일 때, $\\cos A$와 $\\tan A$의 값을 구하고 그 과정을 서술하시오. (5점)",
    "choices": [],
    "answer": "$\\cos A = \\dfrac{15}{17}$, $\\tan A = \\dfrac{8}{15}$",
    "solution": "$\\angle\\mathrm{B} = 90^\\circ$인 직각삼각형 $\\mathrm{ABC}$에서 $\\sin A = \\dfrac{\\overline{\\mathrm{BC}}}{\\overline{\\mathrm{AC}}} = \\dfrac{8}{17}$이므로\n$\\overline{\\mathrm{BC}} = 8k$, $\\overline{\\mathrm{AC}} = 17k$($k > 0$)라 하자.\n피타고라스 정리에 의해\n$$\\overline{\\mathrm{AB}} = \\sqrt{(17k)^2 - (8k)^2} = \\sqrt{289k^2 - 64k^2} = \\sqrt{225k^2} = 15k$$\n따라서 $\\cos A = \\dfrac{\\overline{\\mathrm{AB}}}{\\overline{\\mathrm{AC}}} = \\dfrac{15k}{17k} = \\dfrac{15}{17}$, $\\tan A = \\dfrac{\\overline{\\mathrm{BC}}}{\\overline{\\mathrm{AB}}} = \\dfrac{8k}{15k} = \\dfrac{8}{15}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_왕운중_2학기_중간_중3_유사2_plans/q22-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\cos A$ 조건에서 $\\sin A = \\frac{8}{17}$ 조건으로 바꾸어 $\\cos A, \\tan A$를 구한다.",
    "primaryMethod": "비례상수 $k$로 $\\overline{\\mathrm{AB}}=15k$를 구해 $\\cos A$와 $\\tan A$를 계산한다.",
    "decisiveStep": "비례상수 $k$를 명시해 피타고라스 정리를 서술하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_RATIO_DEFINITIONS"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "image": "assets/images/25_왕운중_2학기_중간_중3_유사2/q22-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-056",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_BASIC_RELATION"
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
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "동심원에서 작은 원에 접하는 큰 원 현과 삼각형 넓이·둘레",
    "category": "원의 성질",
    "tags": [
      "동심원",
      "현의 성질",
      "서술형"
    ],
    "content": "[서술형 3] 다음 그림과 같이 중심이 $\\mathrm{O}$로 같은 두 원의 반지름의 길이가 각각 $6\\,\\mathrm{cm}$, $10\\,\\mathrm{cm}$이다. 큰 원의 현 $\\mathrm{AB}$가 작은 원에 접할 때의 그 접점을 $\\mathrm{M}$이라 할 때, $\\triangle\\mathrm{OAB}$의 넓이와 둘레의 길이를 각각 구하고 그 과정을 서술하시오. (5점)",
    "choices": [],
    "answer": "넓이: $48\\,\\mathrm{cm}^2$, 둘레: $36\\,\\mathrm{cm}$",
    "solution": "작은 원의 반지름 $\\overline{\\mathrm{OM}} = 6\\,\\mathrm{cm}$는 접선 $\\overline{\\mathrm{AB}}$에 수직이고($\\overline{\\mathrm{OM}} \\perp \\overline{\\mathrm{AB}}$), 중심에서 현에 내린 수선은 현을 이등분하므로 $\\overline{\\mathrm{AM}} = \\overline{\\mathrm{BM}}$이다.\n직각삼각형 $\\mathrm{OAM}$에서 $\\overline{\\mathrm{OA}} = 10\\,\\mathrm{cm}$이므로 피타고라스 정리에 의해\n$$\\overline{\\mathrm{AM}} = \\sqrt{10^2 - 6^2} = \\sqrt{100 - 36} = \\sqrt{64} = 8\\,\\mathrm{cm}$$\n따라서 $\\overline{\\mathrm{AB}} = 2\\overline{\\mathrm{AM}} = 16\\,\\mathrm{cm}$이다.\n그러므로 $\\triangle\\mathrm{OAB}$의 넓이는 $\\dfrac{1}{2} \\times 16 \\times 6 = 48\\,\\mathrm{cm}^2$, 둘레의 길이는 $10 + 10 + 16 = 36\\,\\mathrm{cm}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_왕운중_2학기_중간_중3_유사2_plans/q23-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$6$-$8$-$10$ 동심원 구조에서 $\\triangle\\mathrm{OAB}$의 넓이와 둘레를 함께 구하도록 확장했다.",
    "primaryMethod": "$\\overline{\\mathrm{OM}} \\perp \\overline{\\mathrm{AB}}$로 $\\overline{\\mathrm{AB}}=16$을 구한 뒤 넓이와 둘레를 계산한다.",
    "decisiveStep": "접선 수직과 현의 이등분을 모두 서술해 $\\overline{\\mathrm{AB}}=16$을 도출하는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_CHORD_PERP_BISECTOR",
      "CC_CIRCLE_TANGENT_PROPERTY"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "image": "assets/images/25_왕운중_2학기_중간_중3_유사2/q23-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-070",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENCY_CONDITION"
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
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "열기구 내려본각과 삼각비 표를 이용한 두 지점 거리",
    "category": "삼각비 활용",
    "tags": [
      "내려본각",
      "거리 구하기",
      "서술형"
    ],
    "content": "[서술형 4] 다음 그림과 같이 상공 $800\\,\\mathrm{m}$ 높이에 떠 있는 열기구에서 지상의 두 지점 $\\mathrm{A}$, $\\mathrm{B}$를 내려다본 각의 크기는 각각 $38^\\circ$, $42^\\circ$이었다. 이때 두 지점 $\\mathrm{A}$, $\\mathrm{B}$ 사이의 거리를 구하고 그 과정을 서술하시오. (6점)<br>(단, 열기구에서 지면에 내린 수선의 발 $\\mathrm{H}$는 선분 $\\mathrm{AB}$ 위에 있고, $\\tan 52^\\circ = 1.28$, $\\tan 48^\\circ = 1.11$로 계산한다.)",
    "choices": [],
    "answer": "$1912\\,\\mathrm{m}$",
    "solution": "열기구의 위치 $\\mathrm{P}$에서 지면에 내린 수선의 발을 $\\mathrm{H}$라 하면 $\\overline{\\mathrm{PH}} = 800\\,\\mathrm{m}$이다.\n내려다본 각이 각각 $38^\\circ$, $42^\\circ$이므로 $\\angle\\mathrm{APH} = 90^\\circ - 38^\\circ = 52^\\circ$, $\\angle\\mathrm{BPH} = 90^\\circ - 42^\\circ = 48^\\circ$이다.\n직각삼각형 $\\mathrm{PAH}$와 $\\mathrm{PBH}$에서\n$$\\overline{\\mathrm{AH}} = 800\\tan 52^\\circ = 800 \\times 1.28 = 1024\\,\\mathrm{m}$$\n$$\\overline{\\mathrm{BH}} = 800\\tan 48^\\circ = 800 \\times 1.11 = 888\\,\\mathrm{m}$$\n점 $\\mathrm{H}$가 선분 $\\mathrm{AB}$ 위에 있으므로 두 지점 $\\mathrm{A}$, $\\mathrm{B}$ 사이의 거리는\n$$\\overline{\\mathrm{AB}} = 1024 + 888 = 1912\\,\\mathrm{m}$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_왕운중_2학기_중간_중3_유사2_plans/q24-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상공 높이 $800\\,\\mathrm{m}$와 두 내려본각 $38^\\circ, 42^\\circ$에서 여각의 탄젠트로 거리를 구한다.",
    "primaryMethod": "여각 $52^\\circ, 48^\\circ$를 구해 $800\\tan 52^\\circ + 800\\tan 48^\\circ$를 계산한다.",
    "decisiveStep": "내려다본 각에서 수직선과의 각 $52^\\circ, 48^\\circ$를 구해 $\\tan$을 적용하는 단계",
    "crossConceptKeys": [
      "CC_ELEVATION_ANGLE",
      "CC_TRIG_TABLE_LOOKUP"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "image": "assets/images/25_왕운중_2학기_중간_중3_유사2/q24-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-064",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": null
  }
];
