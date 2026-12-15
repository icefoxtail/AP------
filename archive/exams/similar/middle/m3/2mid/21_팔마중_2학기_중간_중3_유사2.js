window.examTitle = "21_팔마중_2학기_중간_중3_유사2";
window.examDisplayTitle = "2021 팔마중 2학기 중간고사 중3 수학 유사2";
window.examMeta = {
  "stem": "21_팔마중_2학기_중간_중3_유사2",
  "sourceArchiveFile": "original/middle/m3/2mid/21_팔마중_2학기_중간_중3_수학.js",
  "examFolder": "2mid",
  "grade": "중3",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 25,
  "totalScore": 100,
  "ans_seq": [
    3,
    3,
    2,
    1,
    3,
    1,
    1,
    4,
    2,
    5,
    2,
    4,
    2,
    5,
    5,
    4,
    5,
    3,
    2,
    1,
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
    "conceptClusterKey": "직각삼각형에서 두 예각의 삼각비 판별",
    "category": "삼각비",
    "tags": [
      "삼각비의 뜻",
      "피타고라스 정리"
    ],
    "content": "다음 그림과 같은 $\\angle\\mathrm{C} = 90^\\circ$인 직각삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{AB}} = 8$, $\\overline{\\mathrm{AC}} = 4\\sqrt{3}$일 때, 다음 중 옳지 않은 것은? (3점)",
    "choices": [
      "$\\sin A = \\dfrac{1}{2}$",
      "$\\cos A = \\dfrac{\\sqrt{3}}{2}$",
      "$\\tan B = \\dfrac{\\sqrt{3}}{3}$",
      "$\\cos B = \\dfrac{1}{2}$",
      "$\\sin B = \\dfrac{\\sqrt{3}}{2}$"
    ],
    "answer": "③",
    "solution": "직각삼각형 $\\mathrm{ABC}$에서 $\\angle\\mathrm{C} = 90^\\circ$이므로 $\\overline{\\mathrm{BC}} = \\sqrt{8^2 - (4\\sqrt{3})^2} = \\sqrt{64 - 48} = 4$이다.\n$\\sin A = \\dfrac{4}{8} = \\dfrac{1}{2}$, $\\cos A = \\dfrac{4\\sqrt{3}}{8} = \\dfrac{\\sqrt{3}}{2}$, $\\cos B = \\dfrac{4}{8} = \\dfrac{1}{2}$, $\\sin B = \\dfrac{4\\sqrt{3}}{8} = \\dfrac{\\sqrt{3}}{2}$이다.\n반면 $\\tan B = \\dfrac{\\overline{\\mathrm{AC}}}{\\overline{\\mathrm{BC}}} = \\dfrac{4\\sqrt{3}}{4} = \\sqrt{3}$이므로 $\\tan B = \\dfrac{\\sqrt{3}}{3}$은 옳지 않다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_팔마중_2학기_중간_중3_유사2_plans/q01-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직각변 AC=4√3을 주어 30°-60°-90° 역할을 바꾸고 tan B의 역수 오류를 판별하게 했다.",
    "primaryMethod": "피타고라스 정리로 $\\overline{\\mathrm{BC}}=4$를 구한 뒤 다섯 보기의 삼각비 값을 대조한다.",
    "decisiveStep": "$\\tan B = \\frac{4\\sqrt{3}}{4} = \\sqrt{3}$임을 확인하는 단계",
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_RIGHT_TRIANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_팔마중_2학기_중간_중3_유사2/q01-problem.svg",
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
    "conceptClusterKey": "여각 관계와 삼각비 나눗셈 계산",
    "category": "삼각비",
    "tags": [
      "삼각비의 관계",
      "여각"
    ],
    "content": "다음 그림과 같은 $\\angle\\mathrm{A} = 90^\\circ$인 직각삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{AB}} = 5$, $\\overline{\\mathrm{BC}} = 13$일 때, $\\cos(90^\\circ - B) \\div \\tan B$의 값은? (4점)",
    "choices": [
      "$\\dfrac{1}{5}$",
      "$\\dfrac{1}{3}$",
      "$\\dfrac{5}{13}$",
      "$\\dfrac{5}{12}$",
      "$\\dfrac{12}{13}$"
    ],
    "answer": "③",
    "solution": "직각삼각형 $\\mathrm{ABC}$에서 $\\angle\\mathrm{A} = 90^\\circ$이므로 $90^\\circ - B = C$이고 $\\overline{\\mathrm{AC}} = \\sqrt{13^2 - 5^2} = 12$이다.\n$\\cos(90^\\circ - B) = \\sin B = \\dfrac{12}{13}$이고 $\\tan B = \\dfrac{12}{5}$이므로\n따라서 $\\sin B \\div \\tan B = \\dfrac{12}{13} \\div \\dfrac{12}{5} = \\dfrac{5}{13}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_팔마중_2학기_중간_중3_유사2_plans/q02-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "5-12-13 삼각형에서 cos(90°-B)=sin B 여각 변환과 나눗셈으로 cos B를 구하게 했다.",
    "primaryMethod": "여각 관계 $\\cos(90^\\circ-B)=\\sin B$와 $\\overline{\\mathrm{AC}}=12$를 이용해 식을 계산한다.",
    "decisiveStep": "$\\frac{12}{13} \\div \\frac{12}{5} = \\frac{5}{13}$을 구하는 단계",
    "crossConceptKeys": [
      "CC_COMPLEMENTARY_ANGLE"
    ],
    "conditionKeys": [
      "COND_RIGHT_TRIANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_팔마중_2학기_중간_중3_유사2/q02-problem.svg",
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
    "conceptClusterKey": "일차방정식으로 사인 값을 구한 뒤 삼각비 식 계산하기",
    "category": "삼각비",
    "tags": [
      "삼각비의 관계"
    ],
    "content": "$13\\sin A - 5 = 0$일 때, $\\cos A \\times \\tan A + \\sin A$의 값은? (단, $0^\\circ < A < 90^\\circ$) (4점)",
    "choices": [
      "$\\dfrac{5}{13}$",
      "$\\dfrac{10}{13}$",
      "$\\dfrac{12}{13}$",
      "$\\dfrac{17}{13}$",
      "$\\dfrac{24}{13}$"
    ],
    "answer": "②",
    "solution": "$13\\sin A - 5 = 0$에서 $\\sin A = \\dfrac{5}{13}$이다.\n$0^\\circ < A < 90^\\circ$에서 $\\tan A = \\dfrac{\\sin A}{\\cos A}$이므로 $\\cos A \\times \\tan A = \\sin A$이다.\n따라서 $\\cos A \\times \\tan A + \\sin A = 2\\sin A = 2 \\times \\dfrac{5}{13} = \\dfrac{10}{13}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "cos A 대신 sin A 방정식을 주고 cos A × tan A = sin A 항등식을 활용하게 했다.",
    "primaryMethod": "$\\sin A=\\frac{5}{13}$을 구하고 $\\cos A\\tan A=\\sin A$로 식을 단순화한다.",
    "decisiveStep": "$2\\sin A = \\frac{10}{13}$을 구하는 단계",
    "crossConceptKeys": [],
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
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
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
    "conceptClusterKey": "직각삼각형 빗변 수선으로 분할된 두 예각의 삼각비 곱",
    "category": "삼각비",
    "tags": [
      "직각삼각형 닮음",
      "7-24-25"
    ],
    "content": "다음 그림과 같은 $\\angle\\mathrm{C} = 90^\\circ$인 직각삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{AB}} \\perp \\overline{\\mathrm{CD}}$이고 $\\overline{\\mathrm{AC}} = 7$, $\\overline{\\mathrm{BC}} = 24$이다. $\\angle\\mathrm{ACD} = x^\\circ$, $\\angle\\mathrm{BCD} = y^\\circ$일 때, $\\tan x^\\circ \\times \\sin y^\\circ$의 값은? (4점)",
    "choices": [
      "$\\dfrac{7}{25}$",
      "$\\dfrac{7}{24}$",
      "$\\dfrac{24}{25}$",
      "$\\dfrac{25}{24}$",
      "$\\dfrac{24}{7}$"
    ],
    "answer": "①",
    "solution": "직각삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{AB}} = \\sqrt{7^2 + 24^2} = 25$이다.\n$\\overline{\\mathrm{CD}} \\perp \\overline{\\mathrm{AB}}$이므로 $\\angle\\mathrm{ACD} = \\angle\\mathrm{B} = x^\\circ$, $\\angle\\mathrm{BCD} = \\angle\\mathrm{A} = y^\\circ$이다.\n따라서 $\\tan x^\\circ = \\tan B = \\dfrac{7}{24}$, $\\sin y^\\circ = \\sin A = \\dfrac{24}{25}$이므로\n$\\tan x^\\circ \\times \\sin y^\\circ = \\dfrac{7}{24} \\times \\dfrac{24}{25} = \\dfrac{7}{25}$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_팔마중_2학기_중간_중3_유사2_plans/q04-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "7-24-25 직각삼각형으로 바꾸고 나눗셈 대신 곱셈 tan x° × sin y°를 구하게 했다.",
    "primaryMethod": "닮음으로 $x^\\circ=\\angle\\mathrm{B}, y^\\circ=\\angle\\mathrm{A}$를 찾아 큰 직각삼각형에서 삼각비를 읽는다.",
    "decisiveStep": "$\\frac{7}{24} \\times \\frac{24}{25} = \\frac{7}{25}$를 계산하는 단계",
    "crossConceptKeys": [
      "CC_TRIANGLE_SIMILARITY"
    ],
    "conditionKeys": [
      "COND_RIGHT_TRIANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_팔마중_2학기_중간_중3_유사2/q04-problem.svg",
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
    "conceptClusterKey": "특수각 및 0°·90° 삼각비 등식의 참거짓 판별",
    "category": "삼각비",
    "tags": [
      "특수각의 삼각비",
      "0°와 90°"
    ],
    "content": "다음 중 옳은 것은? (3점)",
    "choices": [
      "$\\sin 30^\\circ + \\cos 60^\\circ = \\cos 90^\\circ$",
      "$\\sin 45^\\circ + \\cos 45^\\circ = 1$",
      "$\\tan 60^\\circ \\times \\cos 30^\\circ - \\sin 30^\\circ = 1$",
      "$\\sin 90^\\circ \\times \\tan 0^\\circ = 1$",
      "$\\cos 0^\\circ + \\sin 0^\\circ = 0$"
    ],
    "answer": "③",
    "solution": "$\\tan 60^\\circ \\times \\cos 30^\\circ - \\sin 30^\\circ = \\sqrt{3} \\times \\dfrac{\\sqrt{3}}{2} - \\dfrac{1}{2} = \\dfrac{3}{2} - \\dfrac{1}{2} = 1$이므로 옳다.\n나머지 보기는 각각 $1 \\neq 0$, $\\sqrt{2} \\neq 1$, $0 \\neq 1$, $1 \\neq 0$으로 옳지 않다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "옳지 않은 것 고르기에서 옳은 것 고르기로 전환하고 다섯 식을 새로 구성했다.",
    "primaryMethod": "특수각 및 $0^\\circ, 90^\\circ$의 삼각비 값을 각 식에 대입하여 참인 등식을 찾는다.",
    "decisiveStep": "$\\frac{3}{2}-\\frac{1}{2}=1$이 참임을 판별하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-058",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_SPECIAL_ANGLE"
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
    "conceptClusterKey": "사분원에서 여각과 삼각비 근삿값 계산",
    "category": "삼각비",
    "tags": [
      "사분원",
      "삼각비의 값"
    ],
    "content": "다음 그림과 같이 점 $\\mathrm{O}$를 중심으로 하고 반지름의 길이가 $1$인 사분원에서 $\\angle AOP=55^\\circ$이다. $\\sin 55^\\circ \\approx 0.82$, $\\cos 55^\\circ \\approx 0.57$, $\\tan 55^\\circ \\approx 1.43$, $\\cos 35^\\circ \\approx 0.82$일 때, $\\sin 55^\\circ + \\cos 35^\\circ - \\tan 55^\\circ$의 근삿값은? (4점)",
    "choices": [
      "$0.21$",
      "$0.25$",
      "$0.36$",
      "$0.46$",
      "$0.64$"
    ],
    "answer": "①",
    "solution": "주어진 값을 대입하면\n$\\sin 55^\\circ + \\cos 35^\\circ - \\tan 55^\\circ \\approx 0.82 + 0.82 - 1.43 = 1.64 - 1.43 = 0.21$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_팔마중_2학기_중간_중3_유사2_plans/q06-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각을 35°·55°로 바꾸어 사분원 삼각비 가감을 계산하게 했다.",
    "primaryMethod": "표시된 $\\sin 55^\\circ, \\cos 35^\\circ, \\tan 55^\\circ$ 값을 대입하여 계산한다.",
    "decisiveStep": "$0.82 + 0.82 - 1.43 = 0.21$을 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_UNIT_CIRCLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_팔마중_2학기_중간_중3_유사2/q06-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-058",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_SPECIAL_ANGLE"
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
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "30°와 45°를 갖는 삼각형의 밑변과 높이의 차 구하기",
    "category": "삼각비",
    "tags": [
      "특수각의 삼각비",
      "삼각형의 변의 길이"
    ],
    "content": "다음 그림과 같이 $\\triangle\\mathrm{ABC}$의 꼭짓점 $\\mathrm{A}$에서 변 $\\mathrm{BC}$에 내린 수선의 발을 $\\mathrm{D}$라 하자. $\\angle\\mathrm{B} = 30^\\circ$, $\\angle\\mathrm{C} = 45^\\circ$, $\\overline{\\mathrm{AB}} = 6\\,\\text{cm}$일 때, $\\overline{\\mathrm{BC}} - \\overline{\\mathrm{AD}}$의 길이는? (4점)",
    "choices": [
      "$3\\sqrt{3}\\,\\text{cm}$",
      "$6\\,\\text{cm}$",
      "$4\\sqrt{3}\\,\\text{cm}$",
      "$6\\sqrt{2}\\,\\text{cm}$",
      "$9\\,\\text{cm}$"
    ],
    "answer": "①",
    "solution": "직각삼각형 $\\mathrm{ABD}$에서 $\\angle\\mathrm{B} = 30^\\circ$, $\\overline{\\mathrm{AB}} = 6\\,\\text{cm}$이므로\n$\\overline{\\mathrm{AD}} = 6 \\sin 30^\\circ = 3\\,\\text{cm}$, $\\overline{\\mathrm{BD}} = 6 \\cos 30^\\circ = 3\\sqrt{3}\\,\\text{cm}$\n직각삼각형 $\\mathrm{ACD}$에서 $\\angle\\mathrm{C} = 45^\\circ$이므로 직각이등변삼각형이 되어 $\\overline{\\mathrm{CD}} = \\overline{\\mathrm{AD}} = 3\\,\\text{cm}$이다.\n따라서 $\\overline{\\mathrm{BC}} = 3\\sqrt{3} + 3\\,\\text{cm}$이므로 $\\overline{\\mathrm{BC}} - \\overline{\\mathrm{AD}} = (3\\sqrt{3} + 3) - 3 = 3\\sqrt{3}\\,\\text{cm}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_팔마중_2학기_중간_중3_유사2_plans/q07-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "45°·60°를 30°·45°로 바꾸고 목표를 BC-AD로 전환했다.",
    "primaryMethod": "특수각 직각삼각형 두 개로 나누어 $\\overline{\\mathrm{AD}}, \\overline{\\mathrm{BD}}, \\overline{\\mathrm{CD}}$를 구한다.",
    "decisiveStep": "$\\overline{\\mathrm{BC}}=3\\sqrt{3}+3$, $\\overline{\\mathrm{AD}}=3$에서 차 $3\\sqrt{3}$을 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_ACUTE_TRIANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_팔마중_2학기_중간_중3_유사2/q07-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-061",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": null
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
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "예각삼각형에서 높이를 매개로 두 사인의 비 구하기",
    "category": "삼각비",
    "tags": [
      "삼각형의 높이",
      "삼각비의 비"
    ],
    "content": "그림의 예각삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{AC}} = 9$, $\\overline{\\mathrm{BC}} = 15$일 때, $\\dfrac{\\sin B}{\\sin A}$의 값은? (4점)",
    "choices": [
      "$\\dfrac{5}{3}$",
      "$\\dfrac{4}{5}$",
      "$\\dfrac{2}{3}$",
      "$\\dfrac{3}{5}$",
      "$\\dfrac{1}{2}$"
    ],
    "answer": "④",
    "solution": "꼭짓점 $\\mathrm{C}$에서 변 $\\mathrm{AB}$에 내린 수선의 길이를 $h$라 하면\n$h = \\overline{\\mathrm{BC}} \\sin B = 15\\sin B$, $h = \\overline{\\mathrm{AC}} \\sin A = 9\\sin A$이다.\n따라서 $15\\sin B = 9\\sin A$이므로 $\\dfrac{\\sin B}{\\sin A} = \\dfrac{9}{15} = \\dfrac{3}{5}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_팔마중_2학기_중간_중3_유사2_plans/q08-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분자와 분모를 뒤집어 sin B / sin A를 구하게 하고 수치를 9, 15로 변경했다.",
    "primaryMethod": "꼭짓점 $\\mathrm{C}$에서 내린 공통 높이 $h = 15\\sin B = 9\\sin A$를 등치시킨다.",
    "decisiveStep": "$15\\sin B = 9\\sin A$에서 $\\frac{\\sin B}{\\sin A} = \\frac{3}{5}$을 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_ACUTE_TRIANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_팔마중_2학기_중간_중3_유사2/q08-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-065",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": "TPL_TRIG_APPLICATION_CHAINED_MEASURE"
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
    "conceptClusterKey": "해안가 두 관측 지점 사이의 거리와 각으로 목표 지점 거리 구하기",
    "category": "삼각비",
    "tags": [
      "거리 측정",
      "수선 분할"
    ],
    "content": "다음 그림은 서로 $120\\,\\text{m}$ 떨어진 해안가의 두 지점 $\\mathrm{A}$와 $\\mathrm{B}$에서 바다 위의 $\\mathrm{C}$지점을 관측하였더니 $\\angle\\mathrm{A} = 45^\\circ$, $\\angle\\mathrm{B} = 75^\\circ$였다. 두 지점 $\\mathrm{B}$와 $\\mathrm{C}$ 사이의 거리는? (4점)",
    "choices": [
      "$40\\sqrt{3}\\,\\text{m}$",
      "$40\\sqrt{6}\\,\\text{m}$",
      "$60\\sqrt{3}\\,\\text{m}$",
      "$80\\sqrt{2}\\,\\text{m}$",
      "$120\\,\\text{m}$"
    ],
    "answer": "②",
    "solution": "$\\triangle\\mathrm{ABC}$에서 $\\angle\\mathrm{C} = 180^\\circ - (45^\\circ + 75^\\circ) = 60^\\circ$이다.\n점 $\\mathrm{B}$에서 변 $\\mathrm{AC}$에 내린 수선의 발을 $\\mathrm{H}$라 하면 직각삼각형 $\\mathrm{ABH}$에서 $\\angle\\mathrm{A} = 45^\\circ$이므로\n$\\overline{\\mathrm{BH}} = 120 \\sin 45^\\circ = 60\\sqrt{2}\\,\\text{m}$\n직각삼각형 $\\mathrm{BCH}$에서 $\\angle\\mathrm{C} = 60^\\circ$이므로\n$\\overline{\\mathrm{BC}} = \\dfrac{\\overline{\\mathrm{BH}}}{\\sin 60^\\circ} = \\dfrac{60\\sqrt{2}}{\\frac{\\sqrt{3}}{2}} = \\dfrac{120\\sqrt{2}}{\\sqrt{3}} = 40\\sqrt{6}\\,\\text{m}$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_팔마중_2학기_중간_중3_유사2_plans/q09-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "∠A와 ∠C의 특수각 역할을 서로 바꾸어(45°↔60°) 수선 BH=60√2에서 BC를 구하게 했다.",
    "primaryMethod": "내각 합으로 $\\angle\\mathrm{C}=60^\\circ$를 찾고 $\\mathrm{B}$에서 $\\overline{\\mathrm{AC}}$에 수선 $\\mathrm{BH}$를 내려 $\\overline{\\mathrm{BC}}$를 계산한다.",
    "decisiveStep": "$\\overline{\\mathrm{BH}}=60\\sqrt{2}$에서 $\\overline{\\mathrm{BC}}=\\frac{60\\sqrt{2}}{\\sin 60^\\circ}=40\\sqrt{6}\\,\\text{m}$를 구하는 단계",
    "crossConceptKeys": [
      "CC_RATIONALIZATION"
    ],
    "conditionKeys": [
      "COND_ACUTE_TRIANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_팔마중_2학기_중간_중3_유사2/q09-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-063",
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
    "conceptClusterKey": "30°와 60° 올려다본 각을 이용한 건물 높이 구하기",
    "category": "삼각비",
    "tags": [
      "높이 측정",
      "삼각비의 활용"
    ],
    "content": "다음 그림과 같이 $16\\,\\text{m}$ 떨어진 두 지점 $\\mathrm{B}$와 $\\mathrm{D}$에서 건물의 꼭대기 $\\mathrm{A}$지점을 올려다본 각의 크기가 각각 $30^\\circ$, $60^\\circ$이다. 이 건물의 높이는? (단, $B$, $D$와 건물의 밑동 $C$는 이 순서로 수평선 위에 있고 $AC$는 지면에 수직이다.) (4점)",
    "choices": [
      "$8(\\sqrt{3}-1)\\,\\text{m}$",
      "$4\\sqrt{3}\\,\\text{m}$",
      "$8\\,\\text{m}$",
      "$6\\sqrt{3}\\,\\text{m}$",
      "$8\\sqrt{3}\\,\\text{m}$"
    ],
    "answer": "⑤",
    "solution": "건물의 높이를 $\\overline{\\mathrm{AC}} = h\\,\\text{m}$라 하자.\n$\\overline{\\mathrm{BC}} = \\dfrac{h}{\\tan 30^\\circ} = \\sqrt{3}h$, $\\overline{\\mathrm{DC}} = \\dfrac{h}{\\tan 60^\\circ} = \\dfrac{\\sqrt{3}}{3}h$이다.\n$\\overline{\\mathrm{BD}} = \\overline{\\mathrm{BC}} - \\overline{\\mathrm{DC}} = \\left(\\sqrt{3} - \\dfrac{\\sqrt{3}}{3}\\right)h = \\dfrac{2\\sqrt{3}}{3}h = 16$\n따라서 $h = 16 \\times \\dfrac{3}{2\\sqrt{3}} = \\dfrac{24}{\\sqrt{3}} = 8\\sqrt{3}\\,\\text{m}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_팔마중_2학기_중간_중3_유사2_plans/q10-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "30°·45°를 30°·60°로 변경해 분수 계수 방정식과 유리화를 함께 요구했다.",
    "primaryMethod": "$\\overline{\\mathrm{BC}}=\\sqrt{3}h$, $\\overline{\\mathrm{DC}}=\\frac{\\sqrt{3}}{3}h$의 차가 $16$임을 푼다.",
    "decisiveStep": "$\\frac{2\\sqrt{3}}{3}h=16$에서 $h=8\\sqrt{3}\\,\\text{m}$를 구하는 단계",
    "crossConceptKeys": [
      "CC_RATIONALIZATION"
    ],
    "conditionKeys": [
      "COND_COLLINEAR_POINTS"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_팔마중_2학기_중간_중3_유사2/q10-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-064",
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
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "정사각형 1:2 분점 삼각형에서 탄젠트 값 구하기",
    "category": "삼각비",
    "tags": [
      "정사각형",
      "삼각비와 넓이"
    ],
    "content": "한 변의 길이가 $6$인 정사각형 $\\mathrm{ABCD}$의 두 변 $\\mathrm{AD}$, $\\mathrm{CD}$ 위의 점 $\\mathrm{M}$, $\\mathrm{N}$이 각각 $\\overline{\\mathrm{AM}} : \\overline{\\mathrm{MD}} = 1 : 2$, $\\overline{\\mathrm{CN}} : \\overline{\\mathrm{ND}} = 1 : 2$를 만족한다. $\\angle\\mathrm{MBN} = x^\\circ$라 할 때, $\\tan x^\\circ$의 값은? (4점)",
    "choices": [
      "$\\dfrac{3}{2}$",
      "$\\dfrac{4}{3}$",
      "$\\dfrac{5}{4}$",
      "$\\dfrac{4}{5}$",
      "$\\dfrac{3}{4}$"
    ],
    "answer": "②",
    "solution": "$\\overline{\\mathrm{AM}} = \\overline{\\mathrm{CN}} = 2$, $\\overline{\\mathrm{MD}} = \\overline{\\mathrm{ND}} = 4$이므로 $\\overline{\\mathrm{BM}} = \\overline{\\mathrm{BN}} = \\sqrt{6^2 + 2^2} = 2\\sqrt{10}$이다.\n$\\triangle\\mathrm{BMN} = 6^2 - \\dfrac{1}{2}(6\\times 2) - \\dfrac{1}{2}(6\\times 2) - \\dfrac{1}{2}(4\\times 4) = 36 - 6 - 6 - 8 = 16$이고,\n$\\triangle\\mathrm{BMN} = \\dfrac{1}{2} \\times 2\\sqrt{10} \\times 2\\sqrt{10} \\times \\sin x^\\circ = 20\\sin x^\\circ$이므로 $\\sin x^\\circ = \\dfrac{16}{20} = \\dfrac{4}{5}$이다.\n$x^\\circ$는 예각이므로 $\\cos x^\\circ = \\sqrt{1 - \\left(\\dfrac{4}{5}\\right)^2} = \\dfrac{3}{5}$이고, $\\tan x^\\circ = \\dfrac{\\sin x^\\circ}{\\cos x^\\circ} = \\dfrac{4}{3}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_팔마중_2학기_중간_중3_유사2_plans/q11-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중점 대신 1:2 분점으로 바꾸고 목표를 sin x°에서 tan x°로 확장했다.",
    "primaryMethod": "넓이 등치로 $\\sin x^\\circ=\\frac{4}{5}$를 구한 뒤 $\\cos x^\\circ=\\frac{3}{5}$을 찾아 $\\tan x^\\circ$를 구한다.",
    "decisiveStep": "$\\sin x^\\circ=\\frac{4}{5}, \\cos x^\\circ=\\frac{3}{5}$에서 $\\tan x^\\circ=\\frac{4}{3}$을 구하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_TRIANGLE_AREA",
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_ACUTE_ANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_팔마중_2학기_중간_중3_유사2/q11-problem.svg",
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
    "conceptClusterKey": "삼각형 넓이 조건에서 수선 분할로 대변 길이 구하기",
    "category": "삼각비",
    "tags": [
      "삼각형의 넓이",
      "피타고라스 정리"
    ],
    "content": "다음 그림과 같이 $\\overline{\\mathrm{BC}} = 10\\,\\text{cm}$, $\\angle\\mathrm{B} = 45^\\circ$인 $\\triangle\\mathrm{ABC}$의 넓이가 $20\\,\\text{cm}^2$일 때, $\\overline{\\mathrm{AC}}$의 길이는? (4점)",
    "choices": [
      "$6\\,\\text{cm}$",
      "$4\\sqrt{3}\\,\\text{cm}$",
      "$5\\sqrt{2}\\,\\text{cm}$",
      "$2\\sqrt{13}\\,\\text{cm}$",
      "$2\\sqrt{14}\\,\\text{cm}$"
    ],
    "answer": "④",
    "solution": "꼭짓점 $\\mathrm{A}$에서 변 $\\mathrm{BC}$에 내린 수선의 발을 $\\mathrm{H}$라 하면 $\\triangle\\mathrm{ABC} = \\dfrac{1}{2} \\times 10 \\times \\overline{\\mathrm{AH}} = 20$에서 $\\overline{\\mathrm{AH}} = 4\\,\\text{cm}$이다.\n$\\angle\\mathrm{B} = 45^\\circ$이므로 직각이등변삼각형 $\\mathrm{ABH}$에서 $\\overline{\\mathrm{BH}} = \\overline{\\mathrm{AH}} = 4\\,\\text{cm}$이고, $\\overline{\\mathrm{HC}} = 10 - 4 = 6\\,\\text{cm}$이다.\n따라서 직각삼각형 $\\mathrm{AHC}$에서 $\\overline{\\mathrm{AC}} = \\sqrt{4^2 + 6^2} = \\sqrt{16 + 36} = \\sqrt{52} = 2\\sqrt{13}\\,\\text{cm}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_팔마중_2학기_중간_중3_유사2_plans/q12-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "60°를 45°로 바꾸어 넓이에서 높이 4와 밑변 분할(4, 6)로 AC를 구하게 했다.",
    "primaryMethod": "넓이 $20$으로 높이 $\\overline{\\mathrm{AH}}=4$를 구하고 $45^\\circ$로 $\\overline{\\mathrm{BH}}=4, \\overline{\\mathrm{HC}}=6$을 구한다.",
    "decisiveStep": "$\\overline{\\mathrm{AC}}=\\sqrt{4^2+6^2}=2\\sqrt{13}\\,\\text{cm}$를 구하는 단계",
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_ACUTE_TRIANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_팔마중_2학기_중간_중3_유사2/q12-problem.svg",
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
    "conceptClusterKey": "대각선을 공유하는 두 삼각형으로 분할한 사각형 넓이",
    "category": "삼각비",
    "tags": [
      "사각형의 넓이",
      "둔각삼각형 넓이"
    ],
    "content": "다음 그림의 $\\square\\mathrm{ABCD}$에서 $\\overline{\\mathrm{AB}} = 10\\,\\text{cm}$, $\\overline{\\mathrm{BC}} = 14\\,\\text{cm}$, $\\angle\\mathrm{B} = 60^\\circ$이고 $\\overline{\\mathrm{AD}} = \\overline{\\mathrm{CD}} = 2\\sqrt{13}\\,\\text{cm}$, $\\angle\\mathrm{D} = 120^\\circ$일 때, $\\square\\mathrm{ABCD}$의 넓이는? (4점)",
    "choices": [
      "$42\\sqrt{3}\\,\\text{cm}^2$",
      "$48\\sqrt{3}\\,\\text{cm}^2$",
      "$52\\sqrt{3}\\,\\text{cm}^2$",
      "$56\\sqrt{3}\\,\\text{cm}^2$",
      "$61\\sqrt{3}\\,\\text{cm}^2$"
    ],
    "answer": "②",
    "solution": "대각선 $\\mathrm{AC}$를 그으면 $\\square\\mathrm{ABCD}$의 넓이는 $\\triangle\\mathrm{ABC} + \\triangle\\mathrm{ADC}$이다.\n$\\triangle\\mathrm{ABC} = \\dfrac{1}{2} \\times 10 \\times 14 \\times \\sin 60^\\circ = 70 \\times \\dfrac{\\sqrt{3}}{2} = 35\\sqrt{3}\\,\\text{cm}^2$\n$\\triangle\\mathrm{ADC} = \\dfrac{1}{2} \\times (2\\sqrt{13})^2 \\times \\sin(180^\\circ - 120^\\circ) = \\dfrac{1}{2} \\times 52 \\times \\dfrac{\\sqrt{3}}{2} = 13\\sqrt{3}\\,\\text{cm}^2$\n따라서 $\\square\\mathrm{ABCD}$의 넓이는 $35\\sqrt{3} + 13\\sqrt{3} = 48\\sqrt{3}\\,\\text{cm}^2$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_팔마중_2학기_중간_중3_유사2_plans/q13-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대각선 AC의 길이가 일치하는 10-14-60°와 2√13-2√13-120° 사각형으로 정합성을 맞춰 설계했다.",
    "primaryMethod": "대각선 $\\mathrm{AC}$로 나누어 예각삼각형과 둔각삼각형의 넓이를 합산한다.",
    "decisiveStep": "$35\\sqrt{3} + 13\\sqrt{3} = 48\\sqrt{3}\\,\\text{cm}^2$를 구하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_TRIANGLE_AREA"
    ],
    "conditionKeys": [
      "COND_QUAD_SPLIT"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_팔마중_2학기_중간_중3_유사2/q13-problem.svg",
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
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "중심에서 같은 거리에 있는 두 현의 성질 판별",
    "category": "원의 성질",
    "tags": [
      "원의 중심과 현"
    ],
    "content": "그림에서 $\\overline{\\mathrm{AB}}$와 $\\overline{\\mathrm{CD}}$는 원 $\\mathrm{O}$의 현이고 $\\overline{\\mathrm{OM}} \\perp \\overline{\\mathrm{AB}}$, $\\overline{\\mathrm{ON}} \\perp \\overline{\\mathrm{CD}}$, $\\overline{\\mathrm{OM}} = \\overline{\\mathrm{ON}}$일 때, 다음 중 항상 옳은 것은? (3점)",
    "choices": [
      "$\\overline{\\mathrm{AM}} = \\overline{\\mathrm{OM}}$",
      "$\\overline{\\mathrm{AB}} = \\overline{\\mathrm{OM}}$",
      "$\\overline{\\mathrm{AM}} = \\overline{\\mathrm{CD}}$",
      "$\\overline{\\mathrm{OA}} = \\overline{\\mathrm{AB}}$",
      "$\\overline{\\mathrm{AM}} = \\overline{\\mathrm{CN}}$"
    ],
    "answer": "⑤",
    "solution": "$\\overline{\\mathrm{OM}} \\perp \\overline{\\mathrm{AB}}$, $\\overline{\\mathrm{ON}} \\perp \\overline{\\mathrm{CD}}$이므로 $\\overline{\\mathrm{AM}} = \\dfrac{1}{2}\\overline{\\mathrm{AB}}$, $\\overline{\\mathrm{CN}} = \\dfrac{1}{2}\\overline{\\mathrm{CD}}$이다.\n$\\overline{\\mathrm{OM}} = \\overline{\\mathrm{ON}}$이면 $\\overline{\\mathrm{AB}} = \\overline{\\mathrm{CD}}$이므로 $\\overline{\\mathrm{AM}} = \\overline{\\mathrm{CN}}$이 항상 성립한다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_팔마중_2학기_중간_중3_유사2_plans/q14-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "바르지 않은 것 고르기에서 항상 옳은 것 고르기로 질문 방향을 전환했다.",
    "primaryMethod": "수직이등분 성질과 같은 거리 현의 성질을 결합해 항상 참인 등식을 고른다.",
    "decisiveStep": "$\\overline{\\mathrm{AB}}=\\overline{\\mathrm{CD}}$의 절반인 $\\overline{\\mathrm{AM}}=\\overline{\\mathrm{CN}}$이 항상 성립함을 판별하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_EQUAL_CHORD_DIST"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_팔마중_2학기_중간_중3_유사2/q14-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-068",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_CHORD_PERP_BISECTOR"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "원 접기에서 현의 길이로부터 반지름 역산하기",
    "category": "원의 성질",
    "tags": [
      "원 접기",
      "피타고라스 정리"
    ],
    "content": "다음 그림과 같이 원 모양의 종이를 현 $\\overline{\\mathrm{AB}}$를 접는 선으로 하여 접었더니 짧은 호 $\\mathrm{AB}$가 원의 중심 $\\mathrm{O}$를 지났다. $\\overline{\\mathrm{AB}} = 8\\sqrt{3}\\,\\text{cm}$일 때, 이 원의 반지름의 길이는? (4점)",
    "choices": [
      "$4\\,\\text{cm}$",
      "$4\\sqrt{2}\\,\\text{cm}$",
      "$6\\,\\text{cm}$",
      "$4\\sqrt{3}\\,\\text{cm}$",
      "$8\\,\\text{cm}$"
    ],
    "answer": "⑤",
    "solution": "원의 반지름의 길이를 $r\\,\\text{cm}$라 하고 중심 $\\mathrm{O}$에서 $\\overline{\\mathrm{AB}}$에 내린 수선의 발을 $\\mathrm{M}$이라 하면 $\\overline{\\mathrm{OM}} = \\dfrac{1}{2}r$이고 $\\overline{\\mathrm{AM}} = \\dfrac{1}{2}\\overline{\\mathrm{AB}} = 4\\sqrt{3}\\,\\text{cm}$이다.\n직각삼각형 $\\mathrm{OAM}$에서 $r^2 = \\left(\\dfrac{1}{2}r\\right)^2 + (4\\sqrt{3})^2$이므로 $\\dfrac{3}{4}r^2 = 48$, $r^2 = 64$에서 $r = 8\\,\\text{cm}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_팔마중_2학기_중간_중3_유사2_plans/q15-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반지름을 주고 현을 구하던 문제를 현 8√3을 주고 반지름을 역산하게 바꿨다.",
    "primaryMethod": "$\\overline{\\mathrm{OM}}=\\frac{1}{2}r$과 $\\overline{\\mathrm{AM}}=4\\sqrt{3}$으로 피타고라스 방정식을 세워 $r$을 푼다.",
    "decisiveStep": "$\\frac{3}{4}r^2 = 48$에서 $r = 8\\,\\text{cm}$를 구하는 단계",
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_CIRCLE_FOLD"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_팔마중_2학기_중간_중3_유사2/q15-problem.svg",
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
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "활꼴의 반지름과 높이로부터 내접 삼각형 넓이 구하기",
    "category": "원의 성질",
    "tags": [
      "원의 중심과 현",
      "피타고라스 정리"
    ],
    "content": "다음 그림은 반지름의 길이가 $13\\,\\text{cm}$인 원의 일부이다. 현 $\\overline{\\mathrm{AB}}$의 중점 $\\mathrm{H}$에서 그은 이 현의 수선이 짧은 호 $\\mathrm{AB}$와 만나는 점을 $\\mathrm{P}$라 하고 $\\overline{\\mathrm{HP}} = 8\\,\\text{cm}$일 때, $\\triangle\\mathrm{APB}$의 넓이는? (4점)",
    "choices": [
      "$48\\,\\text{cm}^2$",
      "$64\\,\\text{cm}^2$",
      "$84\\,\\text{cm}^2$",
      "$96\\,\\text{cm}^2$",
      "$104\\,\\text{cm}^2$"
    ],
    "answer": "④",
    "solution": "원의 중심을 $\\mathrm{O}$라 하면 $\\overline{\\mathrm{OH}} = 13 - 8 = 5\\,\\text{cm}$이다.\n직각삼각형 $\\mathrm{OAH}$에서 $\\overline{\\mathrm{AH}} = \\sqrt{13^2 - 5^2} = \\sqrt{169 - 25} = 12\\,\\text{cm}$이므로 $\\overline{\\mathrm{AB}} = 2\\overline{\\mathrm{AH}} = 24\\,\\text{cm}$이다.\n따라서 $\\triangle\\mathrm{APB}$의 넓이는 $\\dfrac{1}{2} \\times 24 \\times 8 = 96\\,\\text{cm}^2$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_팔마중_2학기_중간_중3_유사2_plans/q16-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "5-12-13 피타고라스 삼각형을 이루도록 반지름 13, 높이 8로 수치를 재설계했다.",
    "primaryMethod": "$\\overline{\\mathrm{OH}}=5$와 반지름 $13$으로 $\\overline{\\mathrm{AH}}=12, \\overline{\\mathrm{AB}}=24$를 구해 넓이를 계산한다.",
    "decisiveStep": "$\\frac{1}{2}\\times 24\\times 8 = 96\\,\\text{cm}^2$를 구하는 단계",
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_CHORD_PERP"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_팔마중_2학기_중간_중3_유사2/q16-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-067",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_CHORD_PERP_BISECTOR"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "현의 길이와 수선 거리 조건에서 원의 넓이 구하기",
    "category": "원의 성질",
    "tags": [
      "원의 중심과 현",
      "원의 넓이"
    ],
    "content": "다음 그림의 원 $\\mathrm{O}$에서 $\\overline{\\mathrm{AB}} \\perp \\overline{\\mathrm{OM}}$, $\\overline{\\mathrm{CD}} \\perp \\overline{\\mathrm{ON}}$이고 $\\overline{\\mathrm{AB}} = \\overline{\\mathrm{CD}}$이다. $\\overline{\\mathrm{OM}} = 6\\,\\text{cm}$이고 $\\triangle\\mathrm{OCD}$의 넓이가 $48\\,\\text{cm}^2$일 때, 원 $\\mathrm{O}$의 넓이는? (4점)",
    "choices": [
      "$36\\pi\\,\\text{cm}^2$",
      "$64\\pi\\,\\text{cm}^2$",
      "$80\\pi\\,\\text{cm}^2$",
      "$96\\pi\\,\\text{cm}^2$",
      "$100\\pi\\,\\text{cm}^2$"
    ],
    "answer": "⑤",
    "solution": "$\\overline{\\mathrm{AB}} = \\overline{\\mathrm{CD}}$이므로 중심에서 두 현까지의 거리도 같아 $\\overline{\\mathrm{ON}} = \\overline{\\mathrm{OM}} = 6\\,\\text{cm}$이다.\n$\\triangle\\mathrm{OCD} = \\dfrac{1}{2} \\times \\overline{\\mathrm{CD}} \\times 6 = 48$에서 $\\overline{\\mathrm{CD}} = 16\\,\\text{cm}$이므로 $\\overline{\\mathrm{ND}} = 8\\,\\text{cm}$이다.\n직각삼각형 $\\mathrm{OND}$에서 반지름 $\\overline{\\mathrm{OD}} = \\sqrt{6^2 + 8^2} = 10\\,\\text{cm}$이므로 원 $\\mathrm{O}$의 넓이는 $100\\pi\\,\\text{cm}^2$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_팔마중_2학기_중간_중3_유사2_plans/q17-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반지름 OD 구하기에서 한 걸음 더 나아가 원 O의 넓이 100π를 구하게 했다.",
    "primaryMethod": "$\\overline{\\mathrm{ON}}=6$으로 $\\overline{\\mathrm{CD}}=16$을 구하고 반지름 $10$에서 원 넓이를 계산한다.",
    "decisiveStep": "반지름 $10\\,\\text{cm}$에서 원의 넓이 $100\\pi\\,\\text{cm}^2$를 구하는 단계",
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_EQUAL_CHORD_DIST"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_팔마중_2학기_중간_중3_유사2/q17-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-069",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_CHORD_LENGTH"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "원 밖의 점에서 그은 접선 길이로부터 원까지의 거리 역산",
    "category": "원의 성질",
    "tags": [
      "원의 접선",
      "7-24-25"
    ],
    "content": "반지름의 길이가 $7\\,\\text{cm}$인 원 $\\mathrm{O}$ 밖의 한 점 $\\mathrm{P}$에서 이 원에 그은 두 접선이 두 점 $\\mathrm{A}$, $\\mathrm{B}$에서 각각 접하고 $\\overline{\\mathrm{PO}}$는 이 원과 점 $\\mathrm{C}$에서 만난다. $\\overline{\\mathrm{PB}} = 24\\,\\text{cm}$일 때, $\\overline{\\mathrm{PC}}$의 길이는? (3점)",
    "choices": [
      "$15\\,\\text{cm}$",
      "$17\\,\\text{cm}$",
      "$18\\,\\text{cm}$",
      "$20\\,\\text{cm}$",
      "$25\\,\\text{cm}$"
    ],
    "answer": "③",
    "solution": "$\\angle\\mathrm{OBP} = 90^\\circ$이므로 직각삼각형 $\\mathrm{OBP}$에서 $\\overline{\\mathrm{PO}} = \\sqrt{7^2 + 24^2} = \\sqrt{49 + 576} = \\sqrt{625} = 25\\,\\text{cm}$이다.\n$\\overline{\\mathrm{OC}} = 7\\,\\text{cm}$이므로 $\\overline{\\mathrm{PC}} = 25 - 7 = 18\\,\\text{cm}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_팔마중_2학기_중간_중3_유사2_plans/q18-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "PC를 주고 PB를 구하던 문제를 PB=24를 주고 PC를 역산하도록 바꾸었다.",
    "primaryMethod": "직각삼각형 $\\mathrm{OBP}$에서 $\\overline{\\mathrm{PO}}=25$를 구한 뒤 반지름 $7$을 뺀다.",
    "decisiveStep": "$\\overline{\\mathrm{PC}} = 25 - 7 = 18\\,\\text{cm}$를 구하는 단계",
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_TANGENT_PERP"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_팔마중_2학기_중간_중3_유사2/q18-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-070",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENCY_CONDITION"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "60° 두 접선의 현 길이로부터 원의 반지름 역산",
    "category": "원의 성질",
    "tags": [
      "원의 접선",
      "정삼각형"
    ],
    "content": "다음 그림에서 두 직선 $\\mathrm{PA}$와 $\\mathrm{PB}$는 원 $\\mathrm{O}$의 접선이고 각각 두 점 $\\mathrm{A}$와 $\\mathrm{B}$에서 접한다. $\\angle\\mathrm{P} = 60^\\circ$이고 $\\overline{\\mathrm{AB}} = 8\\sqrt{3}\\,\\text{cm}$일 때, 원 $\\mathrm{O}$의 반지름 $\\overline{\\mathrm{OA}}$의 길이는? (4점)",
    "choices": [
      "$4\\sqrt{3}\\,\\text{cm}$",
      "$8\\,\\text{cm}$",
      "$10\\,\\text{cm}$",
      "$12\\,\\text{cm}$",
      "$8\\sqrt{3}\\,\\text{cm}$"
    ],
    "answer": "②",
    "solution": "$\\overline{\\mathrm{PA}} = \\overline{\\mathrm{PB}}$이고 $\\angle\\mathrm{P} = 60^\\circ$이므로 $\\triangle\\mathrm{PAB}$는 정삼각형이다. 따라서 $\\overline{\\mathrm{PA}} = \\overline{\\mathrm{AB}} = 8\\sqrt{3}\\,\\text{cm}$이다.\n직각삼각형 $\\mathrm{OAP}$에서 $\\angle\\mathrm{APO} = 30^\\circ$이므로 $\\overline{\\mathrm{OA}} = \\overline{\\mathrm{PA}} \\tan 30^\\circ = 8\\sqrt{3} \\times \\dfrac{\\sqrt{3}}{3} = 8\\,\\text{cm}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_팔마중_2학기_중간_중3_유사2_plans/q19-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반지름을 주고 현 AB를 구하던 문제를 현 AB=8√3을 주고 반지름 OA를 역산하게 했다.",
    "primaryMethod": "$\\triangle\\mathrm{PAB}$가 정삼각형임을 이용해 $\\overline{\\mathrm{PA}}=8\\sqrt{3}$을 얻고 $\\tan 30^\\circ$를 곱해 반지름을 구한다.",
    "decisiveStep": "$\\overline{\\mathrm{OA}} = 8\\sqrt{3}\\tan 30^\\circ = 8\\,\\text{cm}$를 구하는 단계",
    "crossConceptKeys": [
      "CC_EQUILATERAL_TRIANGLE"
    ],
    "conditionKeys": [
      "COND_TANGENT_PERP"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_팔마중_2학기_중간_중3_유사2/q19-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-073",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "반원의 지름과 한 밑변으로부터 다른 밑변 길이 역산",
    "category": "원의 성질",
    "tags": [
      "반원의 접선",
      "피타고라스 정리"
    ],
    "content": "다음 그림에서 $\\overline{\\mathrm{AB}}$는 반원 $\\mathrm{O}$의 지름이고 $\\overline{\\mathrm{AD}}$, $\\overline{\\mathrm{BC}}$, $\\overline{\\mathrm{CD}}$는 반원 $\\mathrm{O}$에 접하며 두 점 $\\mathrm{A}$, $\\mathrm{B}$는 접점이다. $\\overline{\\mathrm{AD}} = 2\\,\\text{cm}$, $\\overline{\\mathrm{AB}} = 8\\,\\text{cm}$일 때, $\\overline{\\mathrm{BC}}$의 길이는? (단, $\\overline{\\mathrm{BC}} > \\overline{\\mathrm{AD}}$) (4점)",
    "choices": [
      "$8\\,\\text{cm}$",
      "$7\\,\\text{cm}$",
      "$6\\,\\text{cm}$",
      "$5\\,\\text{cm}$",
      "$4\\,\\text{cm}$"
    ],
    "answer": "①",
    "solution": "$\\overline{\\mathrm{BC}} = x\\,\\text{cm}$라 하면 접선의 길이가 같으므로 $\\overline{\\mathrm{CD}} = 2 + x$이다.\n점 $\\mathrm{D}$에서 $\\overline{\\mathrm{BC}}$에 내린 수선의 발을 $\\mathrm{H}$라 하면 $\\overline{\\mathrm{DH}} = \\overline{\\mathrm{AB}} = 8$, $\\overline{\\mathrm{CH}} = x - 2$이다.\n직각삼각형 $\\mathrm{CDH}$에서 $(x + 2)^2 = 8^2 + (x - 2)^2$이므로\n$x^2 + 4x + 4 = 64 + x^2 - 4x + 4 \\implies 8x = 64 \\implies x = 8\\,\\text{cm}$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_팔마중_2학기_중간_중3_유사2_plans/q20-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "AD, BC를 주고 넓이를 구하던 문제를 지름 AB와 AD를 주고 BC를 방정식으로 역산하게 했다.",
    "primaryMethod": "$\\overline{\\mathrm{BC}}=x$로 두고 $\\overline{\\mathrm{CD}}=x+2$, $\\overline{\\mathrm{CH}}=x-2$로 피타고라스 방정식을 세운다.",
    "decisiveStep": "$(x+2)^2 = 8^2 + (x-2)^2$에서 $x = 8\\,\\text{cm}$를 푸는 단계",
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_TANGENT_EQUAL"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_팔마중_2학기_중간_중3_유사2/q20-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-072",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_LENGTH"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "세 변이 주어진 삼각형 내접원의 접점 선분 길이",
    "category": "원의 성질",
    "tags": [
      "삼각형의 내접원",
      "접선의 길이"
    ],
    "content": "다음 그림에서 원 $\\mathrm{O}$는 $\\triangle\\mathrm{ABC}$의 내접원이고 세 점 $\\mathrm{D}$, $\\mathrm{E}$, $\\mathrm{F}$는 각각 변 $\\mathrm{AB}$, $\\mathrm{BC}$, $\\mathrm{CA}$와의 접점이다. $\\overline{\\mathrm{AB}} = 11\\,\\text{cm}$, $\\overline{\\mathrm{BC}} = 14\\,\\text{cm}$, $\\overline{\\mathrm{CA}} = 13\\,\\text{cm}$일 때, $\\overline{\\mathrm{BE}}$의 길이는? (4점)",
    "choices": [
      "$3\\,\\text{cm}$",
      "$4\\,\\text{cm}$",
      "$5\\,\\text{cm}$",
      "$6\\,\\text{cm}$",
      "$8\\,\\text{cm}$"
    ],
    "answer": "④",
    "solution": "$\\overline{\\mathrm{AD}} = \\overline{\\mathrm{AF}} = x$, $\\overline{\\mathrm{BD}} = \\overline{\\mathrm{BE}} = y$, $\\overline{\\mathrm{CE}} = \\overline{\\mathrm{CF}} = z$라 하면\n$x + y = 11$, $y + z = 14$, $z + x = 13$이다.\n모두 더하면 $2(x + y + z) = 38$, 즉 $x + y + z = 19$이므로 $\\overline{\\mathrm{BE}} = y = 19 - 13 = 6\\,\\text{cm}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_팔마중_2학기_중간_중3_유사2_plans/q21-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 변의 길이를 모두 주고 접선 길이 BE를 연립방정식으로 구하도록 조건을 전환했다.",
    "primaryMethod": "세 변의 합을 반으로 나누어 $x+y+z=19$를 구하고 $z+x=13$을 뺀다.",
    "decisiveStep": "$y = 19 - 13 = 6\\,\\text{cm}$를 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_TANGENT_EQUAL"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_팔마중_2학기_중간_중3_유사2/q21-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-071",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_LENGTH"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "서술형 1",
    "sourceOrdinal": 22,
    "points": 5,
    "score": 5,
    "questionType": "서술형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "유리수 탄젠트 값으로부터 사인·코사인과 분수식 구하기",
    "category": "삼각비",
    "tags": [
      "서술형",
      "삼각비의 관계"
    ],
    "content": "【서술형 1】 $\\tan A = \\dfrac{3}{4}$일 때, 다음 물음에 풀이 과정을 쓰고 답을 구하시오. (단, $0^\\circ < A < 90^\\circ$) (5점)<br>(1) $\\sin A$와 $\\cos A$의 값을 각각 구하시오. (2점)<br>(2) (1)에서 구한 값을 이용하여 $\\dfrac{\\sin A + \\cos A}{\\cos A - \\sin A}$의 값을 구하시오. (3점)",
    "choices": [],
    "answer": "(1) $\\sin A = \\dfrac{3}{5}$, $\\cos A = \\dfrac{4}{5}$; (2) $7$",
    "solution": "(1) $0^\\circ < A < 90^\\circ$이고 $\\tan A = \\dfrac{3}{4}$이므로 밑변이 $4$, 높이가 $3$인 직각삼각형을 생각하면 빗변은 $\\sqrt{4^2 + 3^2} = 5$이다.\n따라서 $\\sin A = \\dfrac{3}{5}$, $\\cos A = \\dfrac{4}{5}$이다.\n(2) $\\dfrac{\\sin A + \\cos A}{\\cos A - \\sin A} = \\dfrac{\\frac{3}{5} + \\frac{4}{5}}{\\frac{4}{5} - \\frac{3}{5}} = \\dfrac{\\frac{7}{5}}{\\frac{1}{5}} = 7$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분수 탄젠트 3/4과 합의 차 비식으로 식 구조를 새로 구성했다.",
    "primaryMethod": "$3-4-5$ 직각삼각형으로 $\\sin A, \\cos A$를 구해 분수식에 대입한다.",
    "decisiveStep": "$\\frac{7/5}{1/5} = 7$을 계산하는 단계",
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
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "서술형 2",
    "sourceOrdinal": 23,
    "points": 5,
    "score": 5,
    "questionType": "서술형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "연속 직각삼각형 변 길이와 대각선 45° 사각형 대각선 역산",
    "category": "삼각비",
    "tags": [
      "서술형",
      "사각형의 넓이",
      "삼각비"
    ],
    "content": "【서술형 2】 그림은 (1)에만 해당한다. 아래 물음에 대하여 풀이 과정을 쓰고 답을 구하시오. (5점)<br>(1) $\\angle\\mathrm{A} = \\angle\\mathrm{C} = 90^\\circ$인 사각형 $\\mathrm{ABCD}$에서 $\\angle\\mathrm{ABD} = 30^\\circ$, $\\angle\\mathrm{BDC} = 60^\\circ$이고 $\\overline{\\mathrm{AB}} = 3\\sqrt{3}$일 때, $\\overline{\\mathrm{BC}}$의 길이를 구하시오. (2점)<br>(2) 두 대각선이 이루는 예각의 크기가 $45^\\circ$인 $\\square\\mathrm{ABCD}$에서 $\\overline{\\mathrm{BD}} = 10$이고 $\\square\\mathrm{ABCD}$의 넓이가 $25\\sqrt{2}$일 때, $\\overline{\\mathrm{AC}}$의 길이를 구하시오. (3점)",
    "choices": [],
    "answer": "(1) $3\\sqrt{3}$; (2) $10$",
    "solution": "(1) 직각삼각형 $\\mathrm{ABD}$에서 $\\angle\\mathrm{A} = 90^\\circ$, $\\angle\\mathrm{ABD} = 30^\\circ$이므로 $\\overline{\\mathrm{BD}} = \\dfrac{\\overline{\\mathrm{AB}}}{\\cos 30^\\circ} = \\dfrac{3\\sqrt{3}}{\\frac{\\sqrt{3}}{2}} = 6$이다.\n직각삼각형 $\\mathrm{BCD}$에서 $\\angle\\mathrm{C} = 90^\\circ$, $\\angle\\mathrm{BDC} = 60^\\circ$이므로 $\\overline{\\mathrm{BC}} = \\overline{\\mathrm{BD}} \\sin 60^\\circ = 6 \\times \\dfrac{\\sqrt{3}}{2} = 3\\sqrt{3}$이다.\n(2) 두 대각선 $\\overline{\\mathrm{AC}}, \\overline{\\mathrm{BD}}$가 이루는 예각이 $45^\\circ$이므로 $\\square\\mathrm{ABCD}$의 넓이는 $\\dfrac{1}{2} \\times \\overline{\\mathrm{AC}} \\times \\overline{\\mathrm{BD}} \\times \\sin 45^\\circ$이다.\n$\\dfrac{1}{2} \\times \\overline{\\mathrm{AC}} \\times 10 \\times \\dfrac{\\sqrt{2}}{2} = 25\\sqrt{2} \\implies \\dfrac{5\\sqrt{2}}{2}\\overline{\\mathrm{AC}} = 25\\sqrt{2} \\implies \\overline{\\mathrm{AC}} = 10$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_팔마중_2학기_중간_중3_유사2_plans/q23-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "(1)은 30°·60° 조합으로, (2)는 대각선 끼인각 45° 사각형 넓이 역산으로 구성했다.",
    "primaryMethod": "(1) $\\cos 30^\\circ$와 $\\sin 60^\\circ$를 연쇄 적용하고, (2) 대각선 넓이 공식 $\\frac{1}{2}ab\\sin 45^\\circ$로 $\\overline{\\mathrm{AC}}$를 구한다.",
    "decisiveStep": "(1) $\\overline{\\mathrm{BD}}=6 \\implies \\overline{\\mathrm{BC}}=3\\sqrt{3}$, (2) $\\frac{5\\sqrt{2}}{2}\\overline{\\mathrm{AC}}=25\\sqrt{2} \\implies \\overline{\\mathrm{AC}}=10$ 단계",
    "crossConceptKeys": [
      "CC_TRIG_QUAD_AREA"
    ],
    "conditionKeys": [
      "COND_RIGHT_TRIANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_팔마중_2학기_중간_중3_유사2/q23-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-062",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": null
  },
  {
    "id": 24,
    "sourceQid": "24",
    "sourceQuestionNo": "24",
    "displayNo": "서술형 3",
    "sourceOrdinal": 24,
    "points": 5,
    "score": 5,
    "questionType": "서술형",
    "layoutTag": "fullwidth",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "중심에서 같은 거리에 있는 두 현의 길이 같음 증명",
    "category": "원의 성질",
    "tags": [
      "서술형",
      "증명",
      "원의 중심과 현"
    ],
    "content": "【서술형 3】 다음 현의 성질을 아래 순서에 따라 증명하려고 한다. 빈칸 ① ~ ⑤에 알맞은 답을 쓰시오. (각 1점, 총 5점)<br><br>&lt;현의 성질&gt; 한 원에서 원의 중심으로부터 같은 거리에 있는 두 현의 길이는 같다.<br><br>원 $\\mathrm{O}$의 두 현 $\\mathrm{AB}$, $\\mathrm{CD}$에 원의 중심 $\\mathrm{O}$에서 내린 수선의 발을 각각 $\\mathrm{M}$, $\\mathrm{N}$이라 하고 $\\overline{\\mathrm{OM}} = \\overline{\\mathrm{ON}}$이라 하자.<br>$\\triangle\\mathrm{OAM}$과 $\\triangle\\mathrm{OCN}$에서<br>두 반지름의 길이가 같으므로 ( ① )<br>수선의 발의 정의에 의해 ( ② )<br>가정에 의해 ( ③ )이다.<br>①, ②, ③에 의해 $\\triangle\\mathrm{OAM} \\equiv \\triangle\\mathrm{OCN}$ ( ④ 합동)이다.<br>따라서 대응변의 길이가 같으므로 ( ⑤ )이고, $\\overline{\\mathrm{AB}} = 2\\overline{\\mathrm{AM}} = 2\\overline{\\mathrm{CN}} = \\overline{\\mathrm{CD}}$이다.",
    "choices": [],
    "answer": "① $\\overline{\\mathrm{OA}} = \\overline{\\mathrm{OC}}$; ② $\\angle\\mathrm{OMA} = \\angle\\mathrm{ONC} = 90^\\circ$; ③ $\\overline{\\mathrm{OM}} = \\overline{\\mathrm{ON}}$; ④ $\\mathrm{RHS}$; ⑤ $\\overline{\\mathrm{AM}} = \\overline{\\mathrm{CN}}$",
    "solution": "① $\\overline{\\mathrm{OA}}$와 $\\overline{\\mathrm{OC}}$는 원 $\\mathrm{O}$의 반지름이므로 $\\overline{\\mathrm{OA}} = \\overline{\\mathrm{OC}}$이다.\n② 중심에서 현에 내린 수선이므로 $\\angle\\mathrm{OMA} = \\angle\\mathrm{ONC} = 90^\\circ$이다.\n③ 가정에 의해 $\\overline{\\mathrm{OM}} = \\overline{\\mathrm{ON}}$이다.\n④ 빗변과 다른 한 변이 같은 직각삼각형이므로 $\\mathrm{RHS}$ 합동이다.\n⑤ 합동인 두 삼각형의 대응변이므로 $\\overline{\\mathrm{AM}} = \\overline{\\mathrm{CN}}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_팔마중_2학기_중간_중3_유사2_plans/q24-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "접선의 성질 증명을 같은 거리 현의 성질 RHS 합동 증명으로 전환했다.",
    "primaryMethod": "직각삼각형 $\\triangle\\mathrm{OAM}$과 $\\triangle\\mathrm{OCN}$의 $\\mathrm{RHS}$ 합동 조건을 순서대로 채운다.",
    "decisiveStep": "반지름($\\mathrm{H}$), 직각($\\mathrm{R}$), 거리($\\mathrm{S}$)로 $\\mathrm{RHS}$ 합동을 완성하는 단계",
    "crossConceptKeys": [
      "CC_CONGRUENCE_RHS"
    ],
    "conditionKeys": [
      "COND_EQUAL_CHORD_DIST"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_팔마중_2학기_중간_중3_유사2/q24-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-068",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_CHORD_PERP_BISECTOR"
  },
  {
    "id": 25,
    "sourceQid": "25",
    "sourceQuestionNo": "25",
    "displayNo": "서술형 4",
    "sourceOrdinal": 25,
    "points": 5,
    "score": 5,
    "questionType": "서술형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "내접삼각형에서 중심과의 거리가 같음을 이용한 정삼각형 넓이",
    "category": "원의 성질",
    "tags": [
      "서술형",
      "내접 정삼각형",
      "원의 중심과 현"
    ],
    "content": "【서술형 4】 다음 그림과 같이 원 $\\mathrm{O}$에 내접하는 $\\triangle\\mathrm{ABC}$에서 원의 중심 $\\mathrm{O}$로부터 두 현 $\\mathrm{AB}$, $\\mathrm{AC}$에 이르는 거리 $\\overline{\\mathrm{DO}}$, $\\overline{\\mathrm{EO}}$가 같고 $\\angle\\mathrm{B} = 60^\\circ$, $\\overline{\\mathrm{DO}} = 4\\,\\text{cm}$일 때, 다음 물음에 풀이 과정을 쓰고 답하시오. (5점)<br>(1) $\\angle\\mathrm{BAC}$의 크기를 구하시오. (2점)<br>(2) $\\triangle\\mathrm{ABC}$의 넓이를 구하시오. (3점)",
    "choices": [],
    "answer": "(1) $60^\\circ$; (2) $48\\sqrt{3}\\,\\text{cm}^2$",
    "solution": "(1) $\\overline{\\mathrm{DO}} = \\overline{\\mathrm{EO}}$이므로 $\\overline{\\mathrm{AB}} = \\overline{\\mathrm{AC}}$인 이등변삼각형이다. $\\angle\\mathrm{B} = 60^\\circ$이므로 $\\angle\\mathrm{C} = 60^\\circ$이고, 따라서 $\\angle\\mathrm{BAC} = 180^\\circ - 60^\\circ - 60^\\circ = 60^\\circ$이다.\n(2) $\\triangle\\mathrm{ABC}$는 정삼각형이므로 점 $\\mathrm{O}$는 외심이자 내심이며 무게중심이다. $\\angle\\mathrm{OAD} = 30^\\circ$이고 $\\overline{\\mathrm{DO}} = 4\\,\\text{cm}$이므로 직각삼각형 $\\mathrm{OAD}$에서 $\\overline{\\mathrm{AD}} = \\dfrac{4}{\\tan 30^\\circ} = 4\\sqrt{3}\\,\\text{cm}$이다.\n따라서 정삼각형 $\\mathrm{ABC}$의 한 변의 길이는 $8\\sqrt{3}\\,\\text{cm}$이고, 넓이는 $\\dfrac{\\sqrt{3}}{4} \\times (8\\sqrt{3})^2 = 48\\sqrt{3}\\,\\text{cm}^2$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_팔마중_2학기_중간_중3_유사2_plans/q25-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "거리 DO=4cm를 주어 한 변 8√3, 넓이 48√3을 구하게 했다.",
    "primaryMethod": "$\\overline{\\mathrm{DO}}=\\overline{\\mathrm{EO}}$와 $\\angle\\mathrm{B}=60^\\circ$로 정삼각형임을 밝히고 $\\overline{\\mathrm{AD}}=4\\sqrt{3}$에서 한 변 $8\\sqrt{3}$을 구한다.",
    "decisiveStep": "한 변 $8\\sqrt{3}\\,\\text{cm}$에서 넓이 $48\\sqrt{3}\\,\\text{cm}^2$를 구하는 단계",
    "crossConceptKeys": [
      "CC_EQUILATERAL_TRIANGLE"
    ],
    "conditionKeys": [
      "COND_EQUAL_CHORD_DIST"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_팔마중_2학기_중간_중3_유사2/q25-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-068",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_CHORD_PERP_BISECTOR"
  }
];
