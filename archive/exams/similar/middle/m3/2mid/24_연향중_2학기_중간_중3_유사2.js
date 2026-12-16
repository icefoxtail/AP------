window.examTitle = "24_연향중_2학기_중간_중3_유사2";
window.examDisplayTitle = "2024 연향중 2학기 중간고사 중3 수학 유사2";
window.examMeta = {
  "stem": "24_연향중_2학기_중간_중3_유사2",
  "sourceArchiveFile": "original/middle/m3/2mid/24_연향중_2학기_중간_중3_수학.js",
  "examFolder": "2mid",
  "grade": "중3",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 23,
  "totalScore": 100.0,
  "ans_seq": [
    5,
    2,
    4,
    1,
    3,
    2,
    3,
    4,
    1,
    4,
    5,
    1,
    3,
    2,
    4,
    2,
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
    "conceptClusterKey": "직각삼각형에서 두 예각의 삼각비 합",
    "category": "삼각비",
    "tags": [
      "삼각비의 뜻"
    ],
    "content": "다음 그림의 직각삼각형 $\\mathrm{ABC}$($\\angle\\mathrm{B}=90^\\circ$)에서 $\\overline{\\mathrm{AC}}=17$, $\\overline{\\mathrm{BC}}=8$일 때, $\\sin A + \\cos C$의 값은? (3점)",
    "choices": [
      "$\\dfrac{4}{17}$",
      "$\\dfrac{7}{17}$",
      "$\\dfrac{8}{17}$",
      "$\\dfrac{15}{17}$",
      "$\\dfrac{16}{17}$"
    ],
    "answer": "⑤",
    "solution": "$\\angle\\mathrm{B}=90^\\circ$이므로 빗변은 $\\overline{\\mathrm{AC}}=17$이다.\n각 $A$의 대변이 $\\overline{\\mathrm{BC}}=8$이므로 $\\sin A = \\dfrac{8}{17}$이고, 각 $C$에 이웃한 변이 $\\overline{\\mathrm{BC}}=8$이므로 $\\cos C = \\dfrac{8}{17}$이다.\n따라서 $\\sin A + \\cos C = \\dfrac{8}{17} + \\dfrac{8}{17} = \\dfrac{16}{17}$이다.\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "24_연향중_2학기_중간_중3_유사2_plans/q01-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "8-15-17 직각삼각형에서 단일 cos C 대신 두 예각의 삼각비 합 sin A + cos C로 변형했다.",
    "primaryMethod": "$\\sin A=\\cos C=\\frac{\\overline{\\mathrm{BC}}}{\\overline{\\mathrm{AC}}}$임을 이용해 값을 합산한다.",
    "decisiveStep": "두 삼각비 모두 $\\frac{8}{17}$임을 파악해 더하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_RATIO_DEFINITIONS",
      "CC_COMPLEMENTARY_ANGLE_TRIG"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/24_연향중_2학기_중간_중3_유사2/q01-problem.svg",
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
    "points": 4.0,
    "score": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "특수각의 삼각비 사칙연산 진위 판별",
    "category": "삼각비",
    "tags": [
      "특수각의 삼각비",
      "혼합 계산"
    ],
    "content": "다음 중 옳지 않은 것은? (4점)",
    "choices": [
      "$\\tan 45^\\circ + \\sin 90^\\circ = 2$",
      "$\\tan 30^\\circ \\times \\cos 30^\\circ = \\dfrac{1}{3}$",
      "$\\cos 0^\\circ - \\sin 0^\\circ = 1$",
      "$\\sin 60^\\circ \\div \\cos 30^\\circ = 1$",
      "$\\sin 30^\\circ \\times \\cos 60^\\circ = \\dfrac{1}{4}$"
    ],
    "answer": "②",
    "solution": "특수각의 삼각비 값을 각각 대입해 확인하면 다음과 같다.\n* $\\sin 30^\\circ \\times \\cos 60^\\circ = \\dfrac{1}{2} \\times \\dfrac{1}{2} = \\dfrac{1}{4}$ (참)\n* $\\tan 45^\\circ + \\sin 90^\\circ = 1 + 1 = 2$ (참)\n* $\\cos 0^\\circ - \\sin 0^\\circ = 1 - 0 = 1$ (참)\n* $\\sin 60^\\circ \\div \\cos 30^\\circ = \\dfrac{\\sqrt{3}}{2} \\div \\dfrac{\\sqrt{3}}{2} = 1$ (참)\n* $\\tan 30^\\circ \\times \\cos 30^\\circ = \\dfrac{\\sqrt{3}}{3} \\times \\dfrac{\\sqrt{3}}{2} = \\dfrac{1}{2} \\neq \\dfrac{1}{3}$ (거짓)\n따라서 옳지 않은 것은 ②이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "옳은 것 고르기에서 옳지 않은 것 고르기로 질문 형태를 전환하고 0°·90°를 포함했다.",
    "primaryMethod": "각 선지에 특수각의 삼각비 값을 대입하여 등식의 참·거짓을 판별한다.",
    "decisiveStep": "$\\tan 30^\\circ \\times \\cos 30^\\circ = \\frac{1}{2}$임을 계산해 거짓을 찾는 단계",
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
    "conceptClusterKey": "반지름이 1인 사분원 위의 점 좌표와 여각의 삼각비",
    "category": "삼각비",
    "tags": [
      "사분원",
      "삼각비의 뜻"
    ],
    "content": "그림과 같이 좌표평면 위의 원점 $\\mathrm{O}$를 중심으로 하고 반지름의 길이가 $1$인 사분원에서 $35^\\circ$에 해당하는 원 위의 점의 좌표를 소수 셋째 자리에서 반올림한 값이 $(0.82, 0.57)$일 때, 다음 중 옳은 것은? (4점)",
    "choices": [
      "$\\cos 35^\\circ \\approx 0.57$",
      "$\\cos 55^\\circ \\approx 0.82$",
      "$\\tan 35^\\circ \\approx 1.44$",
      "$\\sin 55^\\circ \\approx 0.82$",
      "$\\sin 35^\\circ \\approx 0.82$"
    ],
    "answer": "④",
    "solution": "반지름이 $1$인 사분원에서 $35^\\circ$에 해당하는 점의 좌표를 소수 셋째 자리에서 반올림한 값이 $(0.82, 0.57)$이므로\n$$\\cos 35^\\circ \\approx 0.82, \\qquad \\sin 35^\\circ \\approx 0.57$$\n또한 $55^\\circ = 90^\\circ - 35^\\circ$이므로 $\\sin 55^\\circ = \\cos 35^\\circ \\approx 0.82$, $\\cos 55^\\circ = \\sin 35^\\circ \\approx 0.57$이다.\n$\\tan 35^\\circ = \\dfrac{\\sin 35^\\circ}{\\cos 35^\\circ} \\approx \\dfrac{0.57}{0.82} \\approx 0.70$이므로 옳은 것은 $\\sin 55^\\circ \\approx 0.82$이다.\n따라서 정답은 ④이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "24_연향중_2학기_중간_중3_유사2_plans/q03-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "35° 좌표 (0.82, 0.57)에서 여각 55°의 사인 값을 판별하도록 바꿨다.",
    "primaryMethod": "사분원 점의 $(x, y)$ 좌표가 $(\\cos 35^\\circ, \\sin 35^\\circ)$임을 이용해 여각 $55^\\circ$의 값을 판별한다.",
    "decisiveStep": "$\\sin 55^\\circ = \\cos 35^\\circ \\approx 0.82$임을 연결하는 단계",
    "crossConceptKeys": [
      "CC_UNIT_QUARTER_CIRCLE",
      "CC_COMPLEMENTARY_ANGLE_TRIG"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/24_연향중_2학기_중간_중3_유사2/q03-problem.svg",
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
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "둔각삼각형의 넓이 조건으로 한 변의 길이 역산",
    "category": "삼각비",
    "tags": [
      "삼각형의 넓이",
      "둔각삼각형"
    ],
    "content": "다음 그림과 같이 $\\overline{\\mathrm{AB}}=4\\sqrt{2}\\,\\mathrm{cm}$, $\\angle\\mathrm{B}=135^\\circ$인 $\\triangle\\mathrm{ABC}$의 넓이가 $14\\,\\mathrm{cm}^2$일 때, $\\overline{\\mathrm{BC}}$의 길이는? (3점)",
    "choices": [
      "$7\\,\\mathrm{cm}$",
      "$8\\,\\mathrm{cm}$",
      "$7\\sqrt{2}\\,\\mathrm{cm}$",
      "$12\\,\\mathrm{cm}$",
      "$14\\,\\mathrm{cm}$"
    ],
    "answer": "①",
    "solution": "$\\angle\\mathrm{B}=135^\\circ$이므로 $\\triangle\\mathrm{ABC}$의 넓이는\n$$\\dfrac{1}{2} \\times \\overline{\\mathrm{AB}} \\times \\overline{\\mathrm{BC}} \\times \\sin(180^\\circ - 135^\\circ) = 14$$\n$$\\dfrac{1}{2} \\times 4\\sqrt{2} \\times \\overline{\\mathrm{BC}} \\times \\dfrac{\\sqrt{2}}{2} = 14 \\implies 2\\overline{\\mathrm{BC}} = 14 \\implies \\overline{\\mathrm{BC}} = 7\\,\\mathrm{cm}$$\n따라서 정답은 ①이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "24_연향중_2학기_중간_중3_유사2_plans/q04-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "넓이를 구하던 문제를 넓이 14cm²와 둔각 135°를 주고 변 BC를 역산하도록 전환했다.",
    "primaryMethod": "둔각삼각형 넓이 공식 $\\frac{1}{2}ab\\sin(180^\\circ-B)=14$에 대입해 $\\overline{\\mathrm{BC}}$를 구한다.",
    "decisiveStep": "$\\sin 45^\\circ=\\frac{\\sqrt{2}}{2}$를 대입해 $2\\overline{\\mathrm{BC}}=14$를 얻는 단계",
    "crossConceptKeys": [
      "CC_TRIG_TRIANGLE_AREA",
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/24_연향중_2학기_중간_중3_유사2/q04-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-061",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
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
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "직각삼각형에서 cos 값으로 tan 값 구하기",
    "category": "삼각비",
    "tags": [
      "삼각비의 관계",
      "피타고라스 정리"
    ],
    "content": "$\\angle\\mathrm{B}=90^\\circ$인 직각삼각형 $\\mathrm{ABC}$에서 $\\cos A = \\dfrac{2}{5}$일 때, $\\tan A$의 값은? (단, $0^\\circ < \\angle\\mathrm{A} < 90^\\circ$) (4점)",
    "choices": [
      "$\\dfrac{\\sqrt{29}}{2}$",
      "$\\dfrac{5}{2}$",
      "$\\dfrac{\\sqrt{21}}{2}$",
      "$\\dfrac{\\sqrt{21}}{5}$",
      "$\\dfrac{2}{5}$"
    ],
    "answer": "③",
    "solution": "$\\cos A = \\dfrac{\\overline{\\mathrm{AB}}}{\\overline{\\mathrm{AC}}} = \\dfrac{2}{5}$이므로 $\\overline{\\mathrm{AB}}=2k$, $\\overline{\\mathrm{AC}}=5k\\,(k>0)$라 하자.\n직각삼각형 $\\mathrm{ABC}$에서 피타고라스 정리에 의해\n$$\\overline{\\mathrm{BC}} = \\sqrt{(5k)^2 - (2k)^2} = \\sqrt{21k^2} = \\sqrt{21}k$$\n따라서 $\\tan A = \\dfrac{\\overline{\\mathrm{BC}}}{\\overline{\\mathrm{AB}}} = \\dfrac{\\sqrt{21}k}{2k} = \\dfrac{\\sqrt{21}}{2}$이다.\n따라서 정답은 ③이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "sin A 대신 cos A = 2/5를 주고 tan A를 구하도록 조건 삼각비를 바꿨다.",
    "primaryMethod": "$\\overline{\\mathrm{AB}}=2k, \\overline{\\mathrm{AC}}=5k$로 두어 $\\overline{\\mathrm{BC}}=\\sqrt{21}k$를 구한 뒤 $\\tan A$를 계산한다.",
    "decisiveStep": "빗변 $5k$와 이웃변 $2k$로 대변 $\\sqrt{21}k$를 구하는 단계",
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
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "직각삼각형 수선에 의한 닮음각과 sin x + cos x",
    "category": "삼각비",
    "tags": [
      "삼각비의 뜻",
      "직각삼각형의 닮음"
    ],
    "content": "다음 그림과 같이 $\\angle\\mathrm{BAC}=90^\\circ$, $\\overline{\\mathrm{AD}} \\perp \\overline{\\mathrm{BC}}$인 직각삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{BC}}=10$, $\\overline{\\mathrm{AC}}=6$이고 $\\angle\\mathrm{DAC}=x$라 할 때, $\\sin x + \\cos x$의 값은? (4점)",
    "choices": [
      "$\\dfrac{8}{5}$",
      "$\\dfrac{7}{5}$",
      "$\\dfrac{6}{5}$",
      "$\\dfrac{4}{5}$",
      "$\\dfrac{3}{5}$"
    ],
    "answer": "②",
    "solution": "직각삼각형 $\\mathrm{ABC}$에서 피타고라스 정리에 의해\n$$\\overline{\\mathrm{AB}} = \\sqrt{10^2 - 6^2} = \\sqrt{100 - 36} = 8$$\n$\\triangle\\mathrm{ADC} \\sim \\triangle\\mathrm{BAC}$(AA 닮음)이므로 $\\angle\\mathrm{B} = \\angle\\mathrm{DAC} = x$이다.\n큰 직각삼각형 $\\mathrm{ABC}$에서 $\\sin x = \\dfrac{6}{10} = \\dfrac{3}{5}$, $\\cos x = \\dfrac{8}{10} = \\dfrac{4}{5}$이므로\n$$\\sin x + \\cos x = \\dfrac{3}{5} + \\dfrac{4}{5} = \\dfrac{7}{5}$$\n따라서 정답은 ②이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "24_연향중_2학기_중간_중3_유사2_plans/q06-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "6-8-10 직각삼각형으로 수치를 변경하고 sin x + cos x의 합을 구하도록 확장했다.",
    "primaryMethod": "닮음으로 $\\angle\\mathrm{B}=x$를 찾고 $\\overline{\\mathrm{AB}}=8$을 구해 $\\sin x+\\cos x$를 계산한다.",
    "decisiveStep": "$\\angle\\mathrm{DAC}=\\angle\\mathrm{B}=x$임을 닮음으로 확인하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_RATIO_DEFINITIONS",
      "CC_TRIANGLE_SIMILARITY"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/24_연향중_2학기_중간_중3_유사2/q06-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-056",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_BASIC_RELATION"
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
    "conceptClusterKey": "내각의 비가 1:1:2인 직각삼각형의 삼각비 식 계산",
    "category": "삼각비",
    "tags": [
      "특수각의 삼각비",
      "내각의 비"
    ],
    "content": "세 내각의 크기의 비가 $\\angle\\mathrm{A} : \\angle\\mathrm{B} : \\angle\\mathrm{C} = 1 : 1 : 2$인 직각삼각형 $\\mathrm{ABC}$에서 $\\sin A \\cos B + \\tan A \\sin C$의 값은? (4점)",
    "choices": [
      "$\\dfrac{1}{2}$",
      "$\\dfrac{\\sqrt{2}+1}{2}$",
      "$\\dfrac{3}{2}$",
      "$2$",
      "$\\dfrac{5}{2}$"
    ],
    "answer": "③",
    "solution": "세 내각의 크기를 각각 $a$, $a$, $2a$라 하면 $a + a + 2a = 180^\\circ$이므로 $4a = 180^\\circ$, $a = 45^\\circ$이다.\n즉 $\\angle\\mathrm{A} = 45^\\circ$, $\\angle\\mathrm{B} = 45^\\circ$, $\\angle\\mathrm{C} = 90^\\circ$이다.\n따라서\n$$\\sin 45^\\circ \\cos 45^\\circ + \\tan 45^\\circ \\sin 90^\\circ = \\dfrac{\\sqrt{2}}{2} \\times \\dfrac{\\sqrt{2}}{2} + 1 \\times 1 = \\dfrac{1}{2} + 1 = \\dfrac{3}{2}$$\n따라서 정답은 ③이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "내각의 비를 1:2:3에서 1:1:2(45°-45°-90°)로 바꾸어 새로운 특수각 식을 계산하게 했다.",
    "primaryMethod": "내각의 비 $1:1:2$에서 $\\angle\\mathrm{A}=\\angle\\mathrm{B}=45^\\circ$, $\\angle\\mathrm{C}=90^\\circ$를 구해 대입한다.",
    "decisiveStep": "삼각형 내각의 합으로 $45^\\circ, 45^\\circ, 90^\\circ$를 구하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_RATIO",
      "CC_TRIANGLE_ANGLE_SUM"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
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
    "conceptClusterKey": "삼각형에서 수선을 내려 변의 길이 역산",
    "category": "삼각비",
    "tags": [
      "일반 삼각형의 변의 길이",
      "특수각의 삼각비"
    ],
    "content": "다음 그림의 $\\triangle\\mathrm{ABC}$에서 $\\overline{\\mathrm{AC}}=10\\sqrt{2}$, $\\angle\\mathrm{B}=45^\\circ$, $\\angle\\mathrm{C}=105^\\circ$일 때, $\\overline{\\mathrm{BC}}$의 길이는? (4점)",
    "choices": [
      "$10\\sqrt{3}$",
      "$10\\sqrt{2}$",
      "$5\\sqrt{6}$",
      "$10$",
      "$5\\sqrt{2}$"
    ],
    "answer": "④",
    "solution": "$\\triangle\\mathrm{ABC}$에서 $\\angle\\mathrm{A} = 180^\\circ - (45^\\circ + 105^\\circ) = 30^\\circ$이다.\n꼭짓점 $\\mathrm{C}$에서 변 $\\mathrm{AB}$에 내린 수선의 발을 $H$라 하면 직각삼각형 $\\mathrm{ACH}$($\\angle\\mathrm{A}=30^\\circ$)에서\n$$\\overline{\\mathrm{CH}} = \\overline{\\mathrm{AC}}\\sin 30^\\circ = 10\\sqrt{2} \\times \\dfrac{1}{2} = 5\\sqrt{2}$$\n직각삼각형 $\\mathrm{BCH}$($\\angle\\mathrm{B}=45^\\circ$)에서 $\\sin 45^\\circ = \\dfrac{\\overline{\\mathrm{CH}}}{\\overline{\\mathrm{BC}}}$이므로\n$$\\overline{\\mathrm{BC}} = \\dfrac{5\\sqrt{2}}{\\sin 45^\\circ} = \\dfrac{5\\sqrt{2}}{\\frac{\\sqrt{2}}{2}} = 10$$\n따라서 정답은 ④이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "24_연향중_2학기_중간_중3_유사2_plans/q08-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "BC에서 AC를 구하던 방향을 역전해 AC=10√2, ∠B=45°에서 BC를 역산하도록 바꿨다.",
    "primaryMethod": "$\\angle\\mathrm{A}=30^\\circ$를 구한 뒤 $\\mathrm{C}$에서 $\\overline{\\mathrm{AB}}$에 수선을 내려 $\\overline{\\mathrm{CH}}$를 거쳐 $\\overline{\\mathrm{BC}}$를 구한다.",
    "decisiveStep": "수선 $\\overline{\\mathrm{CH}}=5\\sqrt{2}$를 구해 $45^\\circ$ 직각삼각형으로 연결하는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES",
      "CC_ALTITUDE_SPLIT"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/24_연향중_2학기_중간_중3_유사2/q08-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-060",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": "TPL_TRIG_APPLICATION_DIRECT_MEASURE"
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "나무 양쪽 두 지점에서 올려본각을 이용한 높이 계산",
    "category": "삼각비",
    "tags": [
      "측량과 삼각비",
      "높이 구하기"
    ],
    "content": "다음 그림과 같이 나무의 밑점 $H$를 사이에 두고 일직선 위에 있는 두 지점 $\\mathrm{B}$, $\\mathrm{C}$에서 나무의 꼭대기 $\\mathrm{A}$ 지점을 올려다본 각의 크기가 각각 $30^\\circ$, $45^\\circ$이고, $\\overline{\\mathrm{BC}}=16\\,\\mathrm{m}$일 때, 이 나무의 높이 $\\overline{\\mathrm{AH}}$는? (5점)",
    "choices": [
      "$8(\\sqrt{3}-1)\\,\\mathrm{m}$",
      "$8(3-\\sqrt{3})\\,\\mathrm{m}$",
      "$16(\\sqrt{3}-1)\\,\\mathrm{m}$",
      "$8(\\sqrt{3}+1)\\,\\mathrm{m}$",
      "$16(\\sqrt{3}+1)\\,\\mathrm{m}$"
    ],
    "answer": "①",
    "solution": "나무의 높이를 $\\overline{\\mathrm{AH}} = h\\,\\mathrm{m}$라 하자.\n직각삼각형 $\\mathrm{ABH}$($\\angle\\mathrm{B}=30^\\circ$)에서 $\\overline{\\mathrm{BH}} = \\dfrac{h}{\\tan 30^\\circ} = \\sqrt{3}h\\,\\mathrm{m}$이고,\n직각삼각형 $\\mathrm{ACH}$($\\angle\\mathrm{C}=45^\\circ$)에서 $\\overline{\\mathrm{CH}} = \\dfrac{h}{\\tan 45^\\circ} = h\\,\\mathrm{m}$이다.\n$\\overline{\\mathrm{BC}} = \\overline{\\mathrm{BH}} + \\overline{\\mathrm{CH}} = 16\\,\\mathrm{m}$이므로\n$$\\sqrt{3}h + h = 16 \\implies h = \\dfrac{16}{\\sqrt{3}+1} = \\dfrac{16(\\sqrt{3}-1)}{2} = 8(\\sqrt{3}-1)\\,\\mathrm{m}$$\n따라서 정답은 ①이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "24_연향중_2학기_중간_중3_유사2_plans/q09-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각도를 (45°, 60°)에서 (30°, 45°)로, 거리를 16m로 바꾸어 유리화 결과를 새롭게 구성했다.",
    "primaryMethod": "높이 $h$에 대하여 $\\overline{\\mathrm{BH}}+\\overline{\\mathrm{CH}}=16$ 방정식을 세우고 분모를 유리화한다.",
    "decisiveStep": "$(\\sqrt{3}+1)h = 16$을 유리화해 $8(\\sqrt{3}-1)$을 얻는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES",
      "CC_RADICAL_RATIONALIZATION"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/24_연향중_2학기_중간_중3_유사2/q09-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-064",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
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
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "평행사변형의 넓이 조건으로 변의 길이 역산",
    "category": "삼각비",
    "tags": [
      "사각형의 넓이",
      "평행사변형"
    ],
    "content": "다음 그림과 같은 평행사변형 $\\mathrm{ABCD}$에서 $\\overline{\\mathrm{AB}}=8\\,\\mathrm{cm}$, $\\angle\\mathrm{B}=60^\\circ$이고 평행사변형 $\\mathrm{ABCD}$의 넓이가 $28\\sqrt{3}\\,\\mathrm{cm}^2$일 때, $\\overline{\\mathrm{AD}}$의 길이는? (4점)",
    "choices": [
      "$14\\,\\mathrm{cm}$",
      "$7\\sqrt{3}\\,\\mathrm{cm}$",
      "$8\\,\\mathrm{cm}$",
      "$7\\,\\mathrm{cm}$",
      "$6\\,\\mathrm{cm}$"
    ],
    "answer": "④",
    "solution": "평행사변형 $\\mathrm{ABCD}$에서 $\\overline{\\mathrm{BC}} = \\overline{\\mathrm{AD}}$이고, 넓이가 $28\\sqrt{3}\\,\\mathrm{cm}^2$이므로\n$$\\overline{\\mathrm{AB}} \\times \\overline{\\mathrm{BC}} \\times \\sin 60^\\circ = 28\\sqrt{3}$$\n$$8 \\times \\overline{\\mathrm{AD}} \\times \\dfrac{\\sqrt{3}}{2} = 28\\sqrt{3} \\implies 4\\sqrt{3}\\,\\overline{\\mathrm{AD}} = 28\\sqrt{3} \\implies \\overline{\\mathrm{AD}} = 7\\,\\mathrm{cm}$$\n따라서 정답은 ④이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "24_연향중_2학기_중간_중3_유사2_plans/q10-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행사변형 넓이를 구하던 문제를 넓이 28√3 cm²와 ∠B=60°를 주고 변 AD를 역산하도록 전환했다.",
    "primaryMethod": "평행사변형 넓이 공식 $ab\\sin 60^\\circ=28\\sqrt{3}$에 대입해 $\\overline{\\mathrm{AD}}$를 구한다.",
    "decisiveStep": "$4\\sqrt{3}\\,\\overline{\\mathrm{AD}}=28\\sqrt{3}$에서 $\\overline{\\mathrm{AD}}=7$을 얻는 단계",
    "crossConceptKeys": [
      "CC_PARALLELOGRAM_AREA",
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/24_연향중_2학기_중간_중3_유사2/q10-problem.svg",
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
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "눈높이를 고려한 나무의 높이 실생활 문제",
    "category": "삼각비",
    "tags": [
      "실생활 활용",
      "삼각비의 값"
    ],
    "content": "다음 그림과 같이 똑바로 서 있는 나무로부터 $40\\,\\mathrm{m}$ 떨어진 지점에서 나무의 꼭대기를 올려다본 각의 크기가 $42^\\circ$이다. 사람의 눈높이가 $1.6\\,\\mathrm{m}$일 때, 이 나무의 높이는? (단, $\\sin 42^\\circ=0.67$, $\\cos 42^\\circ=0.74$, $\\tan 42^\\circ=0.90$으로 계산한다.) (4점)",
    "choices": [
      "$28.4\\,\\mathrm{m}$",
      "$31.2\\,\\mathrm{m}$",
      "$34.4\\,\\mathrm{m}$",
      "$36.0\\,\\mathrm{m}$",
      "$37.6\\,\\mathrm{m}$"
    ],
    "answer": "⑤",
    "solution": "사람의 눈높이에서 나무 꼭대기까지의 높이 차를 $h\\,\\mathrm{m}$라 하면 수평 거리가 $40\\,\\mathrm{m}$이므로\n$$h = 40 \\times \\tan 42^\\circ = 40 \\times 0.90 = 36\\,\\mathrm{m}$$\n여기에 사람의 눈높이 $1.6\\,\\mathrm{m}$를 더하면 나무의 높이는 $36 + 1.6 = 37.6\\,\\mathrm{m}$이다.\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "24_연향중_2학기_중간_중3_유사2_plans/q11-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "수평 거리 40m와 올려본각 42°로 수치를 교체했다.",
    "primaryMethod": "$40\\tan 42^\\circ$로 높이 차를 구한 뒤 눈높이 $1.6\\,\\mathrm{m}$를 더한다.",
    "decisiveStep": "세 값 중 $\\tan 42^\\circ=0.90$을 선택해 $40\\times 0.90+1.6$을 계산하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_TABLE"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/24_연향중_2학기_중간_중3_유사2/q11-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-064",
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
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "삼각비 제곱근 방정식을 이용한 tan x 계산",
    "category": "삼각비",
    "tags": [
      "삼각비의 대소 관계",
      "제곱근의 성질"
    ],
    "content": "$45^\\circ < x < 90^\\circ$이고 $\\sqrt{(\\sin x - \\cos x)^2} + \\sqrt{(\\sin x + \\cos x)^2} = \\dfrac{30}{17}$일 때, $\\tan x$의 값은? (5점)",
    "choices": [
      "$\\dfrac{15}{8}$",
      "$\\dfrac{17}{15}$",
      "$\\dfrac{15}{17}$",
      "$\\dfrac{8}{15}$",
      "$\\dfrac{8}{17}$"
    ],
    "answer": "①",
    "solution": "$45^\\circ < x < 90^\\circ$이므로 $\\sin x > \\cos x > 0$이다.\n따라서 $\\sin x - \\cos x > 0$, $\\sin x + \\cos x > 0$이므로 좌변은\n$$(\\sin x - \\cos x) + (\\sin x + \\cos x) = 2\\sin x = \\dfrac{30}{17} \\implies \\sin x = \\dfrac{15}{17}$$\n빗변이 $17$, 높이가 $15$인 직각삼각형에서 밑변의 길이는 $\\sqrt{17^2 - 15^2} = \\sqrt{289 - 225} = 8$이다.\n따라서 $\\tan x = \\dfrac{15}{8}$이다.\n따라서 정답은 ①이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "8-15-17 직각삼각형이 나오도록 우변 값을 30/17로 설계했다.",
    "primaryMethod": "$45^\\circ<x<90^\\circ$에서 절댓값을 풀어 $\\sin x=\\frac{15}{17}$을 얻은 뒤 $\\tan x$를 구한다.",
    "decisiveStep": "식 정리 후 $2\\sin x=\\frac{30}{17}$ 방정식을 풀어 $\\sin x=\\frac{15}{17}$을 구하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_ORDER",
      "CC_ABSOLUTE_VALUE_RADICAL",
      "CC_TRIG_RATIO_DEFINITIONS"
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
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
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
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "좌표평면 위 세 점으로 이루어진 삼각형의 삼각비",
    "category": "삼각비",
    "tags": [
      "좌표평면",
      "피타고라스 정리",
      "삼각비"
    ],
    "content": "다음 그림과 같이 좌표평면 위의 세 점 $\\mathrm{A}(1, 1)$, $\\mathrm{B}(-1, 4)$, $\\mathrm{C}(4, 3)$을 꼭짓점으로 하는 $\\triangle\\mathrm{ABC}$에서 $\\sin B + \\cos C + \\tan B$의 값은? (5점)",
    "choices": [
      "$1$",
      "$\\sqrt{2}$",
      "$\\sqrt{2}+1$",
      "$2\\sqrt{2}$",
      "$\\sqrt{2}+2$"
    ],
    "answer": "③",
    "solution": "세 점 사이의 거리 공식(피타고라스 정리)을 이용하면\n$$\\overline{\\mathrm{AB}}^2 = (-1 - 1)^2 + (4 - 1)^2 = 4 + 9 = 13$$\n$$\\overline{\\mathrm{AC}}^2 = (4 - 1)^2 + (3 - 1)^2 = 9 + 4 = 13$$\n$$\\overline{\\mathrm{BC}}^2 = (4 - (-1))^2 + (3 - 4)^2 = 25 + 1 = 26$$\n$\\overline{\\mathrm{AB}} = \\overline{\\mathrm{AC}}$이고 $\\overline{\\mathrm{AB}}^2 + \\overline{\\mathrm{AC}}^2 = 13 + 13 = 26 = \\overline{\\mathrm{BC}}^2$이므로 $\\triangle\\mathrm{ABC}$는 $\\angle\\mathrm{A}=90^\\circ$인 직각이등변삼각형이다.\n따라서 $\\angle\\mathrm{B} = \\angle\\mathrm{C} = 45^\\circ$이므로\n$$\\sin B + \\cos C + \\tan B = \\sin 45^\\circ + \\cos 45^\\circ + \\tan 45^\\circ = \\dfrac{\\sqrt{2}}{2} + \\dfrac{\\sqrt{2}}{2} + 1 = \\sqrt{2} + 1$$\n따라서 정답은 ③이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "24_연향중_2학기_중간_중3_유사2_plans/q13-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "꼭짓점 좌표를 평행이동·회전해 새로 배치하고 구하는 식을 sin B + cos C + tan B로 확장했다.",
    "primaryMethod": "세 변의 제곱으로 직각이등변삼각형($\\angle\\mathrm{A}=90^\\circ$)임을 밝힌 뒤 $45^\\circ$ 삼각비 식을 계산한다.",
    "decisiveStep": "$\\overline{\\mathrm{AB}}^2+\\overline{\\mathrm{AC}}^2=\\overline{\\mathrm{BC}}^2$로 직각이등변삼각형을 판별하는 단계",
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_CONVERSE",
      "CC_TRIG_RATIO"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/24_연향중_2학기_중간_중3_유사2/q13-problem.svg",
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
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "반지름과 중심거리로 현의 길이 구하기",
    "category": "원의 성질",
    "tags": [
      "원과 현",
      "피타고라스 정리"
    ],
    "content": "다음 그림과 같이 반지름의 길이가 $8\\,\\mathrm{cm}$인 원 $\\mathrm{O}$의 중심 $\\mathrm{O}$와 현 $\\mathrm{AB}$ 사이의 거리가 $4\\,\\mathrm{cm}$일 때, 현 $\\mathrm{AB}$의 길이는? (3점)",
    "choices": [
      "$8\\sqrt{5}\\,\\mathrm{cm}$",
      "$8\\sqrt{3}\\,\\mathrm{cm}$",
      "$6\\sqrt{3}\\,\\mathrm{cm}$",
      "$4\\sqrt{5}\\,\\mathrm{cm}$",
      "$4\\sqrt{3}\\,\\mathrm{cm}$"
    ],
    "answer": "②",
    "solution": "원 $\\mathrm{O}$의 중심에서 현 $\\mathrm{AB}$에 내린 수선의 발을 $M$이라 하면 $\\overline{\\mathrm{OM}}=4\\,\\mathrm{cm}$, $\\overline{\\mathrm{OA}}=8\\,\\mathrm{cm}$이다.\n직각삼각형 $\\mathrm{OAM}$에서\n$$\\overline{\\mathrm{AM}} = \\sqrt{8^2 - 4^2} = \\sqrt{64 - 16} = \\sqrt{48} = 4\\sqrt{3}\\,\\mathrm{cm}$$\n중심에서 현에 내린 수선은 현을 이등분하므로 $\\overline{\\mathrm{AB}} = 2\\overline{\\mathrm{AM}} = 8\\sqrt{3}\\,\\mathrm{cm}$이다.\n따라서 정답은 ②이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "24_연향중_2학기_중간_중3_유사2_plans/q14-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중심거리를 구하던 문제를 반지름 8cm, 중심거리 4cm를 주고 현 AB의 길이를 구하도록 역전환했다.",
    "primaryMethod": "$\\overline{\\mathrm{AM}}=\\sqrt{8^2-4^2}=4\\sqrt{3}$을 구해 두 배한다.",
    "decisiveStep": "현의 이등분 성질로 $\\overline{\\mathrm{AB}}=2\\overline{\\mathrm{AM}}$을 적용하는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_CHORD_BISECTOR",
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/24_연향중_2학기_중간_중3_유사2/q14-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-067",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_CHORD_PERP_BISECTOR"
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
    "conceptClusterKey": "현의 수직이등분선과 반지름 방정식으로 중심거리 계산",
    "category": "원의 성질",
    "tags": [
      "원과 현",
      "피타고라스 정리"
    ],
    "content": "다음 그림과 같이 원 $\\mathrm{O}$의 중심에서 현 $\\mathrm{AB}$에 내린 수선이 현 $\\mathrm{AB}$와 만나는 점을 $M$, 원과 만나는 점을 $C$라 하자. $\\overline{\\mathrm{AB}}=16\\,\\mathrm{cm}$, $\\overline{\\mathrm{AC}}=10\\,\\mathrm{cm}$일 때, $\\overline{\\mathrm{OM}}$의 길이는? (4점)",
    "choices": [
      "$\\dfrac{10}{3}\\,\\mathrm{cm}$",
      "$3\\,\\mathrm{cm}$",
      "$\\dfrac{8}{3}\\,\\mathrm{cm}$",
      "$\\dfrac{7}{3}\\,\\mathrm{cm}$",
      "$2\\,\\mathrm{cm}$"
    ],
    "answer": "④",
    "solution": "중심에서 현 $\\mathrm{AB}$에 내린 수선은 현을 이등분하므로 $\\overline{\\mathrm{AM}} = \\dfrac{1}{2}\\overline{\\mathrm{AB}} = 8\\,\\mathrm{cm}$이다.\n직각삼각형 $\\mathrm{AMC}$에서 $\\overline{\\mathrm{MC}} = \\sqrt{10^2 - 8^2} = \\sqrt{100 - 64} = 6\\,\\mathrm{cm}$이다.\n$\\overline{\\mathrm{OM}} = x\\,\\mathrm{cm}$라 하면 반지름 $\\overline{\\mathrm{OA}} = \\overline{\\mathrm{OC}} = x + 6\\,\\mathrm{cm}$이므로 직각삼각형 $\\mathrm{OAM}$에서\n$$(x + 6)^2 = x^2 + 8^2 \\implies x^2 + 12x + 36 = x^2 + 64 \\implies 12x = 28 \\implies x = \\dfrac{7}{3}\\,\\mathrm{cm}$$\n따라서 정답은 ④이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "24_연향중_2학기_중간_중3_유사2_plans/q15-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "6-8-10 직각삼각형이 적용되도록 AB=16, AC=10으로 수치를 교체했다.",
    "primaryMethod": "$\\overline{\\mathrm{MC}}=6$을 구한 뒤 $\\overline{\\mathrm{OM}}=x$에 대한 피타고라스 방정식 $(x+6)^2=x^2+8^2$을 푼다.",
    "decisiveStep": "반지름을 $x+6$으로 두어 이차항이 소거되는 방정식을 세우는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_CHORD_BISECTOR",
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/24_연향중_2학기_중간_중3_유사2/q15-problem.svg",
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
    "conceptClusterKey": "부채꼴 넓이와 접선 사각형 중심각으로 반지름 역산",
    "category": "원의 성질",
    "tags": [
      "원의 접선",
      "부채꼴의 넓이"
    ],
    "content": "다음 그림에서 $\\overline{\\mathrm{PA}}$, $\\overline{\\mathrm{PB}}$는 원 $\\mathrm{O}$의 접선이고 두 점 $\\mathrm{A}$, $\\mathrm{B}$는 접점이다. $\\angle\\mathrm{APB}=60^\\circ$이고 큰 부채꼴 $\\mathrm{OAB}$의 넓이가 $24\\pi\\,\\mathrm{cm}^2$일 때, 반지름 $\\overline{\\mathrm{OA}}$의 길이는? (4점)",
    "choices": [
      "$9\\,\\mathrm{cm}$",
      "$6\\,\\mathrm{cm}$",
      "$5\\,\\mathrm{cm}$",
      "$4\\,\\mathrm{cm}$",
      "$3\\,\\mathrm{cm}$"
    ],
    "answer": "②",
    "solution": "접점에서 반지름은 접선에 수직이므로 $\\angle\\mathrm{OAP}=\\angle\\mathrm{OBP}=90^\\circ$이다.\n사각형 $\\mathrm{OAPB}$의 내각의 합에서 작은 쪽 중심각 $\\angle\\mathrm{AOB} = 360^\\circ - (90^\\circ + 90^\\circ + 60^\\circ) = 120^\\circ$이므로,\n큰 부채꼴 $\\mathrm{OAB}$의 중심각은 $360^\\circ - 120^\\circ = 240^\\circ$이다.\n반지름 $\\overline{\\mathrm{OA}} = r\\,\\mathrm{cm}$라 하면\n$$\\pi r^2 \\times \\dfrac{240^\\circ}{360^\\circ} = 24\\pi \\implies \\dfrac{2}{3}r^2 = 24 \\implies r^2 = 36 \\implies r = 6\\,(r > 0)$$\n따라서 반지름 $\\overline{\\mathrm{OA}}$의 길이는 ②이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "24_연향중_2학기_중간_중3_유사2_plans/q16-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부채꼴 넓이를 구하던 방향을 역전해 넓이 24π cm²와 ∠APB=60°로 반지름을 역산하도록 했다.",
    "primaryMethod": "큰 부채꼴 중심각 $240^\\circ$를 구한 뒤 부채꼴 넓이 공식으로 반지름 $r$을 역산한다.",
    "decisiveStep": "큰 부채꼴 중심각이 $360^\\circ-120^\\circ=240^\\circ$임을 구하는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_TANGENT_PERPENDICULAR",
      "CC_SECTOR_AREA"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/24_연향중_2학기_중간_중3_유사2/q16-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-073",
    "problemTypeKey": null,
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
    "content": "다음 그림과 같이 다리의 아치에서 원의 일부분을 찾았다. 점 $M$은 $\\overline{\\mathrm{AB}}$의 중점이고 $\\overline{\\mathrm{CM}} \\perp \\overline{\\mathrm{AB}}$, $\\overline{\\mathrm{AB}}=24\\,\\mathrm{m}$, $\\overline{\\mathrm{CM}}=8\\,\\mathrm{m}$일 때, 이 원의 반지름의 길이는? (4점)",
    "choices": [
      "$9\\,\\mathrm{m}$",
      "$10\\,\\mathrm{m}$",
      "$11\\,\\mathrm{m}$",
      "$12\\,\\mathrm{m}$",
      "$13\\,\\mathrm{m}$"
    ],
    "answer": "⑤",
    "solution": "원의 중심을 $\\mathrm{O}$, 반지름의 길이를 $r\\,\\mathrm{m}$라 하자.\n$M$은 현 $\\overline{\\mathrm{AB}}$의 중점이므로 $\\overline{\\mathrm{AM}} = 12\\,\\mathrm{m}$이고, $\\overline{\\mathrm{OM}} = r - 8\\,\\mathrm{m}$이다.\n직각삼각형 $\\mathrm{OAM}$에서 피타고라스 정리에 의해\n$$r^2 = (r - 8)^2 + 12^2 \\implies r^2 = r^2 - 16r + 64 + 144 \\implies 16r = 208 \\implies r = 13$$\n따라서 이 원의 반지름의 길이는 $13\\,\\mathrm{m}$이다.\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "24_연향중_2학기_중간_중3_유사2_plans/q17-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "AB=24m, CM=8m로 수치를 키우고 원의 둘레 대신 반지름의 길이를 묻도록 조정했다.",
    "primaryMethod": "반현 $12$와 $r-8$로 피타고라스 방정식 $r^2=(r-8)^2+12^2$을 푼다.",
    "decisiveStep": "5-12-13 관계가 성립하는 방정식 $16r=208$을 푸는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_CHORD_BISECTOR",
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/24_연향중_2학기_중간_중3_유사2/q17-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-067",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_CHORD_PERP_BISECTOR"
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
    "conceptClusterKey": "원의 접선과 30° 직각삼각형을 이용한 외부 선분 길이 역산",
    "category": "원의 성질",
    "tags": [
      "원의 접선",
      "특수각의 삼각비"
    ],
    "content": "다음 그림에서 직선 $\\mathrm{PT}$는 원 $\\mathrm{O}$의 접선이고 점 $\\mathrm{T}$는 접점이다. 세 점 $\\mathrm{P}$, $\\mathrm{A}$, $\\mathrm{O}$가 이 순서로 한 직선 위에 있고 $\\angle\\mathrm{TPO}=30^\\circ$, $\\overline{\\mathrm{PT}}=9\\sqrt{3}\\,\\mathrm{cm}$일 때, $\\overline{\\mathrm{PA}}$의 길이는? (4점)",
    "choices": [
      "$9\\,\\mathrm{cm}$",
      "$6\\sqrt{3}\\,\\mathrm{cm}$",
      "$12\\,\\mathrm{cm}$",
      "$9\\sqrt{3}\\,\\mathrm{cm}$",
      "$18\\,\\mathrm{cm}$"
    ],
    "answer": "①",
    "solution": "접점 $\\mathrm{T}$에서 반지름 $\\overline{\\mathrm{OT}}$는 접선 $\\mathrm{PT}$에 수직이므로 $\\triangle\\mathrm{PTO}$는 $\\angle\\mathrm{PTO}=90^\\circ$인 직각삼각형이다.\n$\\angle\\mathrm{TPO}=30^\\circ$이므로 반지름 $\\overline{\\mathrm{OT}}$의 길이는\n$$\\overline{\\mathrm{OT}} = \\overline{\\mathrm{PT}}\\tan 30^\\circ = 9\\sqrt{3} \\times \\dfrac{\\sqrt{3}}{3} = 9\\,\\mathrm{cm}$$\n또한 $\\cos 30^\\circ = \\dfrac{\\overline{\\mathrm{PT}}}{\\overline{\\mathrm{PO}}}$이므로 $\\overline{\\mathrm{PO}} = \\dfrac{9\\sqrt{3}}{\\frac{\\sqrt{3}}{2}} = 18\\,\\mathrm{cm}$이다.\n$\\overline{\\mathrm{AO}} = \\overline{\\mathrm{OT}} = 9\\,\\mathrm{cm}$이므로 $\\overline{\\mathrm{PA}} = \\overline{\\mathrm{PO}} - \\overline{\\mathrm{AO}} = 18 - 9 = 9\\,\\mathrm{cm}$이다.\n따라서 정답은 ①이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "24_연향중_2학기_중간_중3_유사2_plans/q18-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "PA에서 PT를 구하던 방향을 역전해 PT=9√3 cm를 주고 PA를 역산하도록 전환했다.",
    "primaryMethod": "직각삼각형 $\\mathrm{PTO}$에서 $\\overline{\\mathrm{OT}}=9$, $\\overline{\\mathrm{PO}}=18$을 구해 $\\overline{\\mathrm{PA}}$를 구한다.",
    "decisiveStep": "$\\tan 30^\\circ$와 $\\cos 30^\\circ$로 반지름과 빗변을 동시에 구하는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_TANGENT_PERPENDICULAR",
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/24_연향중_2학기_중간_중3_유사2/q18-problem.svg",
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
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "삼각형 내접원의 접선 길이 성질",
    "category": "원의 성질",
    "tags": [
      "내접원",
      "원의 접선"
    ],
    "content": "다음 그림에서 원 $\\mathrm{O}$는 $\\triangle\\mathrm{ABC}$의 내접원이고 세 점 $D$, $E$, $F$는 각각 변 $\\mathrm{AB}$, $\\mathrm{BC}$, $\\mathrm{AC}$ 위의 접점이다. $\\overline{\\mathrm{AB}}=8\\,\\mathrm{cm}$, $\\overline{\\mathrm{BC}}=11\\,\\mathrm{cm}$, $\\overline{\\mathrm{AC}}=9\\,\\mathrm{cm}$일 때, $\\overline{\\mathrm{AD}}$의 길이는? (4점)",
    "choices": [
      "$5\\,\\mathrm{cm}$",
      "$\\dfrac{9}{2}\\,\\mathrm{cm}$",
      "$4\\,\\mathrm{cm}$",
      "$\\dfrac{7}{2}\\,\\mathrm{cm}$",
      "$3\\,\\mathrm{cm}$"
    ],
    "answer": "⑤",
    "solution": "원 밖의 한 점에서 원에 그은 두 접선의 길이는 같으므로 $\\overline{\\mathrm{AD}}=\\overline{\\mathrm{AF}}=x\\,\\mathrm{cm}$라 하자.\n$\\overline{\\mathrm{BD}}=\\overline{\\mathrm{BE}}=8-x$, $\\overline{\\mathrm{CF}}=\\overline{\\mathrm{CE}}=9-x$이다.\n$\\overline{\\mathrm{BC}}=\\overline{\\mathrm{BE}}+\\overline{\\mathrm{CE}}=11$이므로\n$$(8 - x) + (9 - x) = 11 \\implies 17 - 2x = 11 \\implies 2x = 6 \\implies x = 3$$\n따라서 $\\overline{\\mathrm{AD}} = 3\\,\\mathrm{cm}$이다.\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "24_연향중_2학기_중간_중3_유사2_plans/q19-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 변을 (8, 11, 9)로 바꾸고 목표 선분을 CF에서 AD로 변경했다.",
    "primaryMethod": "$\\overline{\\mathrm{AD}}=x$로 두어 대변 $\\overline{\\mathrm{BC}}$의 합 방정식 $(8-x)+(9-x)=11$을 푼다.",
    "decisiveStep": "두 접선 길이를 $8-x$, $9-x$로 나타내어 합이 $11$임을 세우는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_TANGENT_LENGTH"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/24_연향중_2학기_중간_중3_유사2/q19-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-071",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_LENGTH"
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
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "직각삼각형 내접원의 빗변 분할 조건으로 원의 넓이 구하기",
    "category": "원의 성질",
    "tags": [
      "내접원",
      "피타고라스 정리",
      "원의 넓이"
    ],
    "content": "다음 그림에서 원 $\\mathrm{O}$는 $\\angle\\mathrm{A}=90^\\circ$인 직각삼각형 $\\mathrm{ABC}$의 내접원이고 세 점 $D$, $E$, $F$는 각각 변 $\\mathrm{AB}$, $\\mathrm{BC}$, $\\mathrm{AC}$ 위의 접점이다. $\\overline{\\mathrm{BE}}=3\\,\\mathrm{cm}$, $\\overline{\\mathrm{CE}}=10\\,\\mathrm{cm}$일 때, 원 $\\mathrm{O}$의 넓이는? (4점)",
    "choices": [
      "$2\\pi\\,\\mathrm{cm}^2$",
      "$3\\pi\\,\\mathrm{cm}^2$",
      "$4\\pi\\,\\mathrm{cm}^2$",
      "$6\\pi\\,\\mathrm{cm}^2$",
      "$9\\pi\\,\\mathrm{cm}^2$"
    ],
    "answer": "③",
    "solution": "원 밖의 한 점에서 원에 그은 두 접선의 길이는 같으므로 $\\overline{\\mathrm{BD}}=\\overline{\\mathrm{BE}}=3\\,\\mathrm{cm}$, $\\overline{\\mathrm{CF}}=\\overline{\\mathrm{CE}}=10\\,\\mathrm{cm}$이다.\n내접원 $\\mathrm{O}$의 반지름을 $r\\,\\mathrm{cm}$라 하면 $\\angle\\mathrm{A}=90^\\circ$이므로 $\\overline{\\mathrm{AD}}=\\overline{\\mathrm{AF}}=r\\,\\mathrm{cm}$이다.\n$\\overline{\\mathrm{AB}}=r+3$, $\\overline{\\mathrm{AC}}=r+10$, $\\overline{\\mathrm{BC}}=3+10=13\\,\\mathrm{cm}$이므로 피타고라스 정리에 의해\n$$(r + 3)^2 + (r + 10)^2 = 13^2 \\implies 2r^2 + 26r + 109 = 169 \\implies r^2 + 13r - 30 = 0$$\n$(r + 15)(r - 2) = 0$이고 $r > 0$이므로 $r = 2\\,\\mathrm{cm}$이다.\n따라서 원 $\\mathrm{O}$의 넓이는 $\\pi \\times 2^2 = 4\\pi\\,\\mathrm{cm}^2$이다.\n따라서 정답은 ③이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "24_연향중_2학기_중간_중3_유사2_plans/q20-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "5-12-13 직각삼각형이 되도록 BE=3, CE=10으로 수치를 바꾸어 새로운 반지름 r=2를 구하게 했다.",
    "primaryMethod": "내접원 반지름 $r$에 대해 $(r+3)^2+(r+10)^2=13^2$을 풀어 $r=2$를 구한다.",
    "decisiveStep": "이차방정식 $r^2+13r-30=0$에서 양수 해 $r=2$를 선택하는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_TANGENT_LENGTH",
      "CC_QUADRATIC_EQUATION",
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/24_연향중_2학기_중간_중3_유사2/q20-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-072",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_LENGTH"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "서·논술형 1",
    "sourceOrdinal": 21,
    "points": 7.0,
    "score": 7.0,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "정육면체 대각선과 모서리가 이루는 각의 삼각비",
    "category": "삼각비",
    "tags": [
      "입체도형과 삼각비",
      "피타고라스 정리",
      "서술형"
    ],
    "content": "[서·논술형 1] 다음 그림과 같이 한 모서리의 길이가 $10$인 정육면체 $\\mathrm{ABCD-EFGH}$의 꼭짓점 $\\mathrm{D}$에서 대각선 $\\overline{\\mathrm{BH}}$에 내린 수선의 발을 $N$이라 하고 $\\angle\\mathrm{NDH}=x$라 할 때, $\\sin x + \\cos x + \\tan x$의 값을 구하시오. (7점)",
    "choices": [],
    "answer": "$\\dfrac{2\\sqrt{3}+2\\sqrt{6}+3\\sqrt{2}}{6}$",
    "solution": "정육면체의 한 모서리의 길이가 $10$이므로 면의 대각선은 $\\overline{\\mathrm{BD}} = \\sqrt{10^2 + 10^2} = 10\\sqrt{2}$이다.\n$\\overline{\\mathrm{BD}} \\perp \\overline{\\mathrm{DH}}$이고 $\\overline{\\mathrm{DH}}=10$이므로 직각삼각형 $\\mathrm{BDH}$에서 대각선의 길이는\n$$\\overline{\\mathrm{BH}} = \\sqrt{(10\\sqrt{2})^2 + 10^2} = \\sqrt{300} = 10\\sqrt{3}$$\n$\\triangle\\mathrm{DNH} \\sim \\triangle\\mathrm{BDH}$(AA 닮음)이므로 $\\angle\\mathrm{NDH} = \\angle\\mathrm{DBH} = x$이다.\n따라서 직각삼각형 $\\mathrm{BDH}$에서\n$$\\sin x = \\dfrac{10}{10\\sqrt{3}} = \\dfrac{\\sqrt{3}}{3}, \\qquad \\cos x = \\dfrac{10\\sqrt{2}}{10\\sqrt{3}} = \\dfrac{\\sqrt{6}}{3}, \\qquad \\tan x = \\dfrac{10}{10\\sqrt{2}} = \\dfrac{\\sqrt{2}}{2}$$\n그러므로\n$$\\sin x + \\cos x + \\tan x = \\dfrac{\\sqrt{3}}{3} + \\dfrac{\\sqrt{6}}{3} + \\dfrac{\\sqrt{2}}{2} = \\dfrac{2\\sqrt{3} + 2\\sqrt{6} + 3\\sqrt{2}}{6}$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "24_연향중_2학기_중간_중3_유사2_plans/q21-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "모서리 길이를 10으로 바꾸고 목표 식을 sin x + cos x + tan x(모두 덧셈)로 변경했다.",
    "primaryMethod": "$\\triangle\\mathrm{DNH} \\sim \\triangle\\mathrm{BDH}$로 $\\angle\\mathrm{DBH}=x$를 찾아 삼각비 세 값을 합산한다.",
    "decisiveStep": "닮음으로 $\\angle\\mathrm{NDH}=\\angle\\mathrm{DBH}=x$임을 밝히는 단계",
    "crossConceptKeys": [
      "CC_CUBE_DIAGONAL",
      "CC_TRIANGLE_SIMILARITY",
      "CC_TRIG_RATIO_DEFINITIONS"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/24_연향중_2학기_중간_중3_유사2/q21-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-059",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": "TPL_TRIG_APPLICATION_DIRECT_MEASURE"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "서·논술형 2",
    "sourceOrdinal": 22,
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
    "conceptClusterKey": "대각선 분할을 이용한 사각형의 넓이 계산",
    "category": "삼각비",
    "tags": [
      "사각형의 넓이",
      "특수각의 삼각비",
      "서술형"
    ],
    "content": "[서·논술형 2] 다음 그림과 같이 $\\overline{\\mathrm{AB}}=6\\,\\mathrm{cm}$, $\\overline{\\mathrm{AD}}=8\\,\\mathrm{cm}$, $\\overline{\\mathrm{BC}}\\times\\overline{\\mathrm{CD}}=60\\,\\mathrm{cm}^2$이고 $\\angle\\mathrm{BAD}=150^\\circ$, $\\angle\\mathrm{BCD}=60^\\circ$인 볼록사각형 $\\mathrm{ABCD}$의 넓이를 구하시오. (6점)",
    "choices": [],
    "answer": "$(12+15\\sqrt{3})\\,\\mathrm{cm}^2$",
    "solution": "대각선 $\\overline{\\mathrm{BD}}$를 그어 사각형 $\\mathrm{ABCD}$를 $\\triangle\\mathrm{ABD}$와 $\\triangle\\mathrm{BCD}$로 나눈다.\n$\\angle\\mathrm{BAD}=150^\\circ$이므로 $\\triangle\\mathrm{ABD}$의 넓이는\n$$\\triangle\\mathrm{ABD} = \\dfrac{1}{2} \\times 6 \\times 8 \\times \\sin(180^\\circ - 150^\\circ) = 24 \\times \\dfrac{1}{2} = 12\\,\\mathrm{cm}^2$$\n$\\angle\\mathrm{BCD}=60^\\circ$이므로 $\\triangle\\mathrm{BCD}$의 넓이는\n$$\\triangle\\mathrm{BCD} = \\dfrac{1}{2} \\times 60 \\times \\sin 60^\\circ = 30 \\times \\dfrac{\\sqrt{3}}{2} = 15\\sqrt{3}\\,\\mathrm{cm}^2$$\n따라서 사각형 $\\mathrm{ABCD}$의 넓이는 $(12 + 15\\sqrt{3})\\,\\mathrm{cm}^2$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "24_연향중_2학기_중간_중3_유사2_plans/q22-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직각삼각형 대신 60° 삼각형을 결합해 둔각+예각 삼각비 넓이 공식을 모두 활용하게 했다.",
    "primaryMethod": "대각선 $\\overline{\\mathrm{BD}}$로 분할한 두 삼각형에 각각 삼각비 넓이 공식을 적용해 합산한다.",
    "decisiveStep": "둔각 $150^\\circ$는 $\\sin 30^\\circ$, 예각 $60^\\circ$는 $\\sin 60^\\circ$를 적용하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_TRIANGLE_AREA",
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/24_연향중_2학기_중간_중3_유사2/q22-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-062",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": null
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "서·논술형 3",
    "sourceOrdinal": 23,
    "points": 7.0,
    "score": 7.0,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "동심원에서 수선과 현의 분할을 이용한 반지름 계산",
    "category": "원의 성질",
    "tags": [
      "원과 현",
      "피타고라스 정리",
      "서술형"
    ],
    "content": "[서·논술형 3] 다음 그림과 같이 중심 $\\mathrm{O}$가 같고 반지름의 길이가 서로 다른 두 원에서 $AB$는 큰 원의 현이고 $M$은 그 현 위에 있다. 점 $D$는 선분 $MB$와 작은 원의 교점이다. $\\overline{\\mathrm{AB}} \\perp \\overline{\\mathrm{OM}}$, $\\overline{\\mathrm{OA}}=13\\,\\mathrm{cm}$, $\\overline{\\mathrm{OM}}=5\\,\\mathrm{cm}$, $\\overline{\\mathrm{DB}}=4\\,\\mathrm{cm}$일 때, $\\overline{\\mathrm{OD}}$의 길이를 구하시오. (7점)",
    "choices": [],
    "answer": "$\\sqrt{89}\\,\\mathrm{cm}$",
    "solution": "$\\overline{\\mathrm{OA}}=\\overline{\\mathrm{OB}}=13\\,\\mathrm{cm}$이고 $\\overline{\\mathrm{OM}} \\perp \\overline{\\mathrm{AB}}$이므로 점 $M$은 현 $\\overline{\\mathrm{AB}}$의 중점이다.\n직각삼각형 $\\mathrm{OMB}$에서 $\\overline{\\mathrm{OM}}=5\\,\\mathrm{cm}$, $\\overline{\\mathrm{OB}}=13\\,\\mathrm{cm}$이므로\n$$\\overline{\\mathrm{MB}} = \\sqrt{13^2 - 5^2} = \\sqrt{169 - 25} = \\sqrt{144} = 12\\,\\mathrm{cm}$$\n점 $D$가 선분 $\\mathrm{MB}$ 위에 있으므로 $\\overline{\\mathrm{MD}} = \\overline{\\mathrm{MB}} - \\overline{\\mathrm{DB}} = 12 - 4 = 8\\,\\mathrm{cm}$이다.\n직각삼각형 $\\mathrm{OMD}$에서 피타고라스 정리에 의해\n$$\\overline{\\mathrm{OD}} = \\sqrt{\\overline{\\mathrm{OM}}^2 + \\overline{\\mathrm{MD}}^2} = \\sqrt{5^2 + 8^2} = \\sqrt{25 + 64} = \\sqrt{89}\\,\\mathrm{cm}$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "24_연향중_2학기_중간_중3_유사2_plans/q23-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "5-12-13 직각삼각형과 DB=4를 조합해 새로운 무리수 반지름 √89 cm를 구하도록 설계했다.",
    "primaryMethod": "$\\overline{\\mathrm{MB}}=12$를 구해 $\\overline{\\mathrm{MD}}=8$을 얻고 $\\triangle\\mathrm{OMD}$에 피타고라스 정리를 적용한다.",
    "decisiveStep": "$\\overline{\\mathrm{MD}}=12-4=8$을 구해 $\\sqrt{5^2+8^2}$을 계산하는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_CHORD_BISECTOR",
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/24_연향중_2학기_중간_중3_유사2/q23-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-067",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_CHORD_PERP_BISECTOR"
  }
];
