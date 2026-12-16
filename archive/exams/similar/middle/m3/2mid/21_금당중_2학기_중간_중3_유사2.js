window.examTitle = "21_금당중_2학기_중간_중3_유사2";
window.examDisplayTitle = "2021 금당중 2학기 중간고사 중3 수학 유사2";
window.examMeta = {
  "stem": "21_금당중_2학기_중간_중3_유사2",
  "sourceArchiveFile": "original/middle/m3/2mid/21_금당중_2학기_중간_중3_수학.js",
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
    1,
    5,
    1,
    4,
    1,
    5,
    3,
    2,
    2,
    4,
    2,
    5,
    3,
    3,
    1,
    2,
    4,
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
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "직각삼각형 세 변의 문자로 삼각비 정의 표현",
    "category": "삼각비",
    "tags": [
      "삼각비의 뜻"
    ],
    "content": "그림과 같은 $\\angle\\mathrm{B} = 90^\\circ$인 직각삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{AB}} = p$, $\\overline{\\mathrm{BC}} = q$, $\\overline{\\mathrm{AC}} = r$일 때, $\\sin A$, $\\cos A$, $\\tan A$가 순서대로 바르게 짝지어진 것은? (3점)",
    "choices": [
      "$\\dfrac{p}{r},\\ \\dfrac{q}{r},\\ \\dfrac{p}{q}$",
      "$\\dfrac{r}{q},\\ \\dfrac{r}{p},\\ \\dfrac{q}{p}$",
      "$\\dfrac{q}{p},\\ \\dfrac{p}{r},\\ \\dfrac{q}{r}$",
      "$\\dfrac{q}{r},\\ \\dfrac{p}{r},\\ \\dfrac{p}{q}$",
      "$\\dfrac{q}{r},\\ \\dfrac{p}{r},\\ \\dfrac{q}{p}$"
    ],
    "answer": "⑤",
    "solution": "$\\angle\\mathrm{B} = 90^\\circ$이므로 빗변은 $\\overline{\\mathrm{AC}} = r$, $\\angle\\mathrm{A}$의 대변은 $\\overline{\\mathrm{BC}} = q$, 밑변은 $\\overline{\\mathrm{AB}} = p$이다.\n따라서 $\\sin A = \\dfrac{q}{r}$, $\\cos A = \\dfrac{p}{r}$, $\\tan A = \\dfrac{q}{p}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_금당중_2학기_중간_중3_유사2_plans/q01-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직각 꼭짓점을 B로, 변의 문자를 p, q, r로 바꾸어 삼각비 정의를 확인한다.",
    "primaryMethod": "빗변 $r$, 대변 $q$, 밑변 $p$를 구분해 $\\sin A, \\cos A, \\tan A$를 차례로 대응시킨다.",
    "decisiveStep": "직각이 $\\angle\\mathrm{B}$이므로 빗변이 $\\overline{\\mathrm{AC}}=r$임을 확인하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_DEFINITION"
    ],
    "conditionKeys": [
      "COND_RIGHT_TRIANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_금당중_2학기_중간_중3_유사2/q01-problem.svg",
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
    "conceptClusterKey": "8-15-17 직각삼각형에서 sin B × cos B 계산",
    "category": "삼각비",
    "tags": [
      "삼각비의 뜻",
      "8-15-17"
    ],
    "content": "다음 그림과 같이 $\\triangle\\mathrm{ABC}$는 $\\angle\\mathrm{C} = 90^\\circ$인 직각삼각형이고, $\\overline{\\mathrm{AB}} = 17\\text{ cm}$, $\\overline{\\mathrm{BC}} = 8\\text{ cm}$, $\\overline{\\mathrm{CA}} = 15\\text{ cm}$이다. $\\sin B \\times \\cos B$의 값은? (3점)",
    "choices": [
      "$\\dfrac{120}{289}$",
      "$\\dfrac{8}{17}$",
      "$\\dfrac{8}{15}$",
      "$\\dfrac{225}{289}$",
      "$\\dfrac{15}{17}$"
    ],
    "answer": "①",
    "solution": "$\\angle\\mathrm{C} = 90^\\circ$인 직각삼각형 $\\mathrm{ABC}$에서 $\\sin B = \\dfrac{\\overline{\\mathrm{CA}}}{\\overline{\\mathrm{AB}}} = \\dfrac{15}{17}$, $\\cos B = \\dfrac{\\overline{\\mathrm{BC}}}{\\overline{\\mathrm{AB}}} = \\dfrac{8}{17}$이다.\n따라서 $\\sin B \\times \\cos B = \\dfrac{15}{17} \\times \\dfrac{8}{17} = \\dfrac{120}{289}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_금당중_2학기_중간_중3_유사2_plans/q02-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "8-15-17 삼각형에서 기준각을 B로 바꾸어 sin B × cos B를 계산하게 했다.",
    "primaryMethod": "기준각 $B$의 대변 $15$, 밑변 $8$, 빗변 $17$로 $\\sin B$와 $\\cos B$를 구해 곱한다.",
    "decisiveStep": "$\\frac{15}{17} \\times \\frac{8}{17} = \\frac{120}{289}$를 계산하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_DEFINITION"
    ],
    "conditionKeys": [
      "COND_RIGHT_TRIANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_금당중_2학기_중간_중3_유사2/q02-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-055",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_BASIC_RELATION"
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
    "conceptClusterKey": "특수각 삼각비 계산 값 중 최솟값 찾기",
    "category": "삼각비",
    "tags": [
      "특수각의 삼각비",
      "대소 비교"
    ],
    "content": "다음 중 그 값이 가장 작은 것은? (4점)",
    "choices": [
      "$\\cos 45^\\circ \\div \\sin 45^\\circ - 2$",
      "$\\sin 90^\\circ + \\cos 0^\\circ$",
      "$\\tan 45^\\circ \\times \\cos 60^\\circ$",
      "$\\tan 60^\\circ - \\cos 30^\\circ$",
      "$\\sin 30^\\circ \\times \\tan 30^\\circ$"
    ],
    "answer": "①",
    "solution": "$\\sin 30^\\circ \\times \\tan 30^\\circ = \\dfrac{1}{2} \\times \\dfrac{\\sqrt{3}}{3} = \\dfrac{\\sqrt{3}}{6}$,\n$\\cos 45^\\circ \\div \\sin 45^\\circ - 2 = 1 - 2 = -1$,\n$\\tan 60^\\circ - \\cos 30^\\circ = \\sqrt{3} - \\dfrac{\\sqrt{3}}{2} = \\dfrac{\\sqrt{3}}{2}$,\n$\\sin 90^\\circ + \\cos 0^\\circ = 1 + 1 = 2$, $\\tan 45^\\circ \\times \\cos 60^\\circ = \\dfrac{1}{2}$.\n따라서 가장 작은 값은 $-1$인 $\\cos 45^\\circ \\div \\sin 45^\\circ - 2$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "가장 큰 것 대신 가장 작은 것 고르기로 목표를 전환하고 5개 신규 식을 구성했다.",
    "primaryMethod": "각 보기의 특수각 삼각비 값을 계산해 최솟값을 찾는다.",
    "decisiveStep": "$\\cos 45^\\circ \\div \\sin 45^\\circ - 2 = -1$이 유일한 음수임을 확인하는 단계",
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
    "conceptClusterKey": "직각삼각형 수선에 의한 닮은 각의 코사인 값",
    "category": "삼각비",
    "tags": [
      "직각삼각형 닮음",
      "삼각비"
    ],
    "content": "그림과 같은 $\\angle\\mathrm{C} = 90^\\circ$인 직각삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{AB}} \\perp \\overline{\\mathrm{CD}}$이고 $\\overline{\\mathrm{AC}} = 15$, $\\overline{\\mathrm{AD}} = 9$일 때, $\\cos B$의 값은? (4점)",
    "choices": [
      "$\\dfrac{4}{3}$",
      "$\\dfrac{5}{4}$",
      "$1$",
      "$\\dfrac{5}{6}$",
      "$\\dfrac{4}{5}$"
    ],
    "answer": "⑤",
    "solution": "직각삼각형 $\\mathrm{ACD}$에서 $\\overline{\\mathrm{CD}} = \\sqrt{15^2 - 9^2} = \\sqrt{225 - 81} = \\sqrt{144} = 12$이다.\n$\\angle\\mathrm{A} + \\angle\\mathrm{B} = 90^\\circ$이고 $\\angle\\mathrm{A} + \\angle\\mathrm{ACD} = 90^\\circ$이므로 $\\angle\\mathrm{B} = \\angle\\mathrm{ACD}$이다.\n따라서 $\\cos B = \\cos(\\angle\\mathrm{ACD}) = \\dfrac{\\overline{\\mathrm{CD}}}{\\overline{\\mathrm{AC}}} = \\dfrac{12}{15} = \\dfrac{4}{5}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_금당중_2학기_중간_중3_유사2_plans/q04-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "AC=15, AD=9를 주고 cos B를 구하도록 변과 삼각비를 모두 변경했다.",
    "primaryMethod": "$\\triangle\\mathrm{ACD}$에서 $\\overline{\\mathrm{CD}}=12$를 구하고 $\\angle\\mathrm{B}=\\angle\\mathrm{ACD}$임을 이용해 $\\cos B$를 계산한다.",
    "decisiveStep": "$\\angle\\mathrm{B} = \\angle\\mathrm{ACD}$임을 이용해 $\\frac{12}{15} = \\frac{4}{5}$를 구하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_DEFINITION",
      "CC_SIMILARITY"
    ],
    "conditionKeys": [
      "COND_RIGHT_TRIANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_금당중_2학기_중간_중3_유사2/q04-problem.svg",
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
    "conceptClusterKey": "이차방정식의 양의 근으로 삼각비 합 구하기",
    "category": "삼각비",
    "tags": [
      "이차방정식",
      "삼각비의 관계"
    ],
    "content": "이차방정식 $2x^2 - 3x - 2 = 0$의 한 근이 $\\tan A$일 때, $\\sin A + \\cos A$의 값은? (단, $0^\\circ < \\angle A < 90^\\circ$) (5점)",
    "choices": [
      "$\\dfrac{3\\sqrt{5}}{5}$",
      "$1$",
      "$\\dfrac{2\\sqrt{5}}{5}$",
      "$\\dfrac{\\sqrt{5}}{5}$",
      "$\\dfrac{1}{5}$"
    ],
    "answer": "①",
    "solution": "이차방정식 $2x^2 - 3x - 2 = 0$을 인수분해하면 $(2x + 1)(x - 2) = 0$이므로 $x = -\\dfrac{1}{2}$ 또는 $x = 2$이다.\n$0^\\circ < \\angle A < 90^\\circ$에서 $\\tan A > 0$이므로 $\\tan A = 2$이다.\n밑변이 $1$, 높이가 $2$인 직각삼각형에서 빗변의 길이는 $\\sqrt{1^2 + 2^2} = \\sqrt{5}$이므로\n$$\\sin A = \\dfrac{2}{\\sqrt{5}}, \\quad \\cos A = \\dfrac{1}{\\sqrt{5}}$$\n따라서 $\\sin A + \\cos A = \\dfrac{3}{\\sqrt{5}} = \\dfrac{3\\sqrt{5}}{5}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "tan A=2가 되는 이차방정식과 무리수 분모 유리화 덧셈으로 발전시켰다.",
    "primaryMethod": "인수분해로 양수 근 $\\tan A = 2$를 택한 뒤 빗변 $\\sqrt{5}$인 직각삼각형에서 $\\sin A + \\cos A$를 계산한다.",
    "decisiveStep": "$\\frac{3}{\\sqrt{5}}$를 $\\frac{3\\sqrt{5}}{5}$로 유리화하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_DEFINITION",
      "CC_QUADRATIC_EQ"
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "두 직각삼각형의 외각 성질을 이용한 tan 15° 구하기",
    "category": "삼각비",
    "tags": [
      "특수각 외 삼각비",
      "tan 15°",
      "분모 유리화"
    ],
    "content": "그림과 같이 $\\angle\\mathrm{C} = 90^\\circ$인 직각삼각형 $\\mathrm{ABC}$의 변 $\\mathrm{BC}$ 위의 점 $\\mathrm{D}$에 대하여 $\\angle\\mathrm{ADC} = 30^\\circ$, $\\angle\\mathrm{ABD} = 15^\\circ$, $\\overline{\\mathrm{AC}} = 4$일 때, 두 직각삼각형을 이용하여 $\\tan 15^\\circ$의 값을 바르게 구한 것은? (4점)",
    "choices": [
      "$\\sqrt{3}-1$",
      "$4-2\\sqrt{3}$",
      "$\\sqrt{2}-1$",
      "$2 - \\sqrt{3}$",
      "$\\dfrac{1}{4}$"
    ],
    "answer": "④",
    "solution": "직각삼각형 $\\mathrm{ADC}$에서 $\\overline{\\mathrm{AD}} = \\dfrac{4}{\\sin 30^\\circ} = 8$, $\\overline{\\mathrm{DC}} = \\dfrac{4}{\\tan 30^\\circ} = 4\\sqrt{3}$이다.\n$\\angle\\mathrm{ADC} = 30^\\circ$는 $\\triangle\\mathrm{ABD}$의 외각이므로 $\\angle\\mathrm{BAD} = 30^\\circ - 15^\\circ = 15^\\circ = \\angle\\mathrm{ABD}$이다.\n따라서 $\\overline{\\mathrm{BD}} = \\overline{\\mathrm{AD}} = 8$이고 $\\overline{\\mathrm{BC}} = 8 + 4\\sqrt{3}$이다.\n직각삼각형 $\\mathrm{ABC}$에서 $\\angle\\mathrm{ABC} = 15^\\circ$이므로\n$$\\tan 15^\\circ = \\dfrac{\\overline{\\mathrm{AC}}}{\\overline{\\mathrm{BC}}} = \\dfrac{4}{8 + 4\\sqrt{3}} = \\dfrac{1}{2 + \\sqrt{3}} = 2 - \\sqrt{3}$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_금당중_2학기_중간_중3_유사2_plans/q06-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "tan 75° 대신 같은 도형에서 tan 15°를 구하고 켤레 유리화를 수행하게 했다.",
    "primaryMethod": "이등변삼각형 $\\triangle\\mathrm{ABD}$에서 $\\overline{\\mathrm{BD}}=8$을 얻은 뒤 $\\frac{\\overline{\\mathrm{AC}}}{\\overline{\\mathrm{BC}}}$를 유리화한다.",
    "decisiveStep": "$\\frac{4}{8+4\\sqrt{3}} = \\frac{1}{2+\\sqrt{3}} = 2 - \\sqrt{3}$으로 유리화하는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_금당중_2학기_중간_중3_유사2/q06-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-057",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_SPECIAL_ANGLE"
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
    "conceptClusterKey": "단위 사분원에서 여각과 선분의 대응 판별",
    "category": "삼각비",
    "tags": [
      "사분원",
      "삼각비의 값"
    ],
    "content": "그림과 같이 반지름의 길이가 $1$인 사분원에서 점 $C$는 반직선 $OA$ 위에 있고 점 $B$는 반지름 $OD$ 위에 있다. $\\angle\\mathrm{AOB} = x^\\circ$, $\\angle\\mathrm{OAB} = y^\\circ$, $\\overline{\\mathrm{AB}} \\perp \\overline{\\mathrm{OD}}$, $\\overline{\\mathrm{CD}} \\perp \\overline{\\mathrm{OD}}$일 때, 다음 중 옳지 않은 것은? (4점)",
    "choices": [
      "$\\cos y^\\circ = \\overline{\\mathrm{OD}}$",
      "$\\sin y^\\circ = \\overline{\\mathrm{OB}}$",
      "$\\cos x^\\circ = \\overline{\\mathrm{OB}}$",
      "$\\sin x^\\circ = \\overline{\\mathrm{AB}}$",
      "$\\tan x^\\circ = \\overline{\\mathrm{CD}}$"
    ],
    "answer": "①",
    "solution": "$\\overline{\\mathrm{OA}} = \\overline{\\mathrm{OD}} = 1$이므로 직각삼각형 $\\mathrm{OAB}$에서 $\\sin x^\\circ = \\overline{\\mathrm{AB}}$, $\\cos x^\\circ = \\overline{\\mathrm{OB}}$, $\\sin y^\\circ = \\overline{\\mathrm{OB}}$, $\\cos y^\\circ = \\overline{\\mathrm{AB}}$이다.\n또한 직각삼각형 $\\mathrm{OCD}$에서 $\\tan x^\\circ = \\overline{\\mathrm{CD}}$이다.\n따라서 $\\cos y^\\circ = \\overline{\\mathrm{OD}}$는 옳지 않다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_금당중_2학기_중간_중3_유사2_plans/q07-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "옳지 않은 것 고르기로 전환해 cos y° = AB와 반지름 OD=1을 구별하게 했다.",
    "primaryMethod": "$\\overline{\\mathrm{OA}} = \\overline{\\mathrm{OD}} = 1$을 기준으로 두 직각삼각형의 선분 비를 대조한다.",
    "decisiveStep": "$\\cos y^\\circ = \\overline{\\mathrm{AB}}$임을 확인해 오답을 가려내는 단계",
    "crossConceptKeys": [
      "CC_TRIG_QUADRANT"
    ],
    "conditionKeys": [
      "COND_RADIUS_1"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_금당중_2학기_중간_중3_유사2/q07-problem.svg",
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
    "conceptClusterKey": "사분원에서 각도 증가에 따른 선분·삼각비 변화",
    "category": "삼각비",
    "tags": [
      "사분원",
      "삼각비의 증감",
      "보기 판별"
    ],
    "content": "그림과 같이 반지름의 길이가 $1$인 사분원에서 점 $B$가 호 $CA$ 위를 움직인다. $\\angle\\mathrm{BOC}$의 크기를 $x^\\circ$라 할 때, 다음 〈보기〉에서 옳은 것만을 있는 대로 고른 것은? (단, $0^\\circ \\le x^\\circ \\le 90^\\circ$) (4점)<br>〈보기〉<br>ㄱ. $x^\\circ$의 크기가 커질수록 $\\overline{\\mathrm{OB}}$의 길이는 변하지 않는다.<br>ㄴ. $x^\\circ$의 크기가 커질수록 $\\sin x^\\circ$의 값은 커진다.<br>ㄷ. $x^\\circ$의 크기가 커질수록 $\\cos x^\\circ$의 값은 커진다.<br>ㄹ. $x^\\circ$의 크기가 커질수록 현 $\\overline{\\mathrm{BC}}$의 길이는 커진다.",
    "choices": [
      "ㄴ, ㄹ",
      "ㄱ, ㄴ",
      "ㄱ, ㄴ, ㄷ, ㄹ",
      "ㄱ, ㄷ, ㄹ",
      "ㄱ, ㄴ, ㄹ"
    ],
    "answer": "⑤",
    "solution": "$\\overline{\\mathrm{OB}}$는 사분원의 반지름이므로 $x^\\circ$가 변해도 길이는 $1$로 일정하다. (ㄱ 참)\n$0^\\circ \\le x^\\circ \\le 90^\\circ$에서 $x^\\circ$가 커질수록 $\\sin x^\\circ$의 값과 현 $\\overline{\\mathrm{BC}}$의 길이는 커지지만, $\\cos x^\\circ$의 값은 작아진다. (ㄴ, ㄹ 참, ㄷ 거짓)\n따라서 옳은 것은 ㄱ, ㄴ, ㄹ이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_금당중_2학기_중간_중3_유사2_plans/q08-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "〈보기〉 단일 선택 문항으로 전환해 반지름 불변과 sin·cos 증감을 점검한다.",
    "primaryMethod": "반지름 불변성과 $\\sin, \\cos$의 증감 방향을 각각 확인한다.",
    "decisiveStep": "반지름 $\\overline{\\mathrm{OB}}=1$이 일정함과 $\\cos x^\\circ$ 감소를 구별하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_QUADRANT"
    ],
    "conditionKeys": [
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_금당중_2학기_중간_중3_유사2/q08-problem.svg",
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
    "conceptClusterKey": "삼각비의 대소 관계 부등식 진위 판별",
    "category": "삼각비",
    "tags": [
      "삼각비의 증감",
      "대소 비교"
    ],
    "content": "다음 중 옳지 않은 것은? (4점)",
    "choices": [
      "$\\tan 46^\\circ > 1$",
      "$\\sin 58^\\circ < \\dfrac{\\sqrt{3}}{2}$",
      "$\\cos 43^\\circ < \\dfrac{\\sqrt{2}}{2}$",
      "$\\sin 32^\\circ > \\dfrac{1}{2}$",
      "$\\cos 29^\\circ > \\dfrac{\\sqrt{3}}{2}$"
    ],
    "answer": "③",
    "solution": "$0^\\circ \\le x^\\circ \\le 90^\\circ$에서 $\\sin x^\\circ$와 $\\tan x^\\circ$는 증가하고 $\\cos x^\\circ$는 감소한다.\n$\\sin 32^\\circ > \\sin 30^\\circ = \\dfrac{1}{2}$, $\\cos 29^\\circ > \\cos 30^\\circ = \\dfrac{\\sqrt{3}}{2}$, $\\tan 46^\\circ > \\tan 45^\\circ = 1$, $\\sin 58^\\circ < \\sin 60^\\circ = \\dfrac{\\sqrt{3}}{2}$는 모두 참이다.\n한편 $43^\\circ < 45^\\circ$이므로 $\\cos 43^\\circ > \\cos 45^\\circ = \\dfrac{\\sqrt{2}}{2}$이다. 따라서 $\\cos 43^\\circ < \\dfrac{\\sqrt{2}}{2}$는 옳지 않다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "옳지 않은 것 고르기로 전환하고 모든 각도와 부등호 조합을 새로 설계했다.",
    "primaryMethod": "인접 특수각 $30^\\circ, 45^\\circ, 60^\\circ$의 값과 증감 방향을 비교한다.",
    "decisiveStep": "$\\cos$는 감소함수이므로 $43^\\circ < 45^\\circ \\implies \\cos 43^\\circ > \\cos 45^\\circ$임을 판별하는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES"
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
    "conceptClusterKey": "일차함수 그래프의 절편과 두 예각의 삼각비",
    "category": "삼각비",
    "tags": [
      "일차함수 그래프",
      "5-12-13",
      "삼각비"
    ],
    "content": "그림과 같이 일차함수 $y = \\dfrac{5}{12}x + 5$의 그래프가 $x$축, $y$축과 만나는 점을 각각 $\\mathrm{A, B}$라 하고 $\\angle\\mathrm{BAO} = a^\\circ$, $\\angle\\mathrm{ABO} = b^\\circ$라 할 때, 다음 중 옳은 것은? (단, $\\mathrm{O}$는 원점이다.) (5점)",
    "choices": [
      "$\\sin b^\\circ = \\dfrac{5}{13}$",
      "$\\tan b^\\circ = \\dfrac{12}{5}$",
      "$\\tan a^\\circ = \\dfrac{12}{5}$",
      "$\\sin a^\\circ = \\dfrac{12}{13}$",
      "$\\cos a^\\circ = \\dfrac{5}{13}$"
    ],
    "answer": "②",
    "solution": "일차함수 $y = \\dfrac{5}{12}x + 5$의 $x$절편은 $-12$, $y$절편은 $5$이므로 $\\overline{\\mathrm{AO}} = 12$, $\\overline{\\mathrm{BO}} = 5$이다.\n피타고라스 정리에 의해 $\\overline{\\mathrm{AB}} = \\sqrt{12^2 + 5^2} = 13$이다.\n따라서 $\\sin a^\\circ = \\dfrac{5}{13}$, $\\cos a^\\circ = \\dfrac{12}{13}$, $\\tan a^\\circ = \\dfrac{5}{12}$, $\\sin b^\\circ = \\dfrac{12}{13}$, $\\tan b^\\circ = \\dfrac{12}{5}$이다.\n그러므로 옳은 것은 $\\tan b^\\circ = \\dfrac{12}{5}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_금당중_2학기_중간_중3_유사2_plans/q10-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "5-12-13 삼각형이 되는 직선 y=5/12 x+5로 바꾸어 두 예각의 삼각비를 판별하게 했다.",
    "primaryMethod": "절편 $\\overline{\\mathrm{AO}}=12, \\overline{\\mathrm{BO}}=5$와 빗변 $13$을 구해 각 $a^\\circ, b^\\circ$의 삼각비를 대조한다.",
    "decisiveStep": "기준각 $b^\\circ$에 대해 $\\tan b^\\circ = \\frac{\\overline{\\mathrm{AO}}}{\\overline{\\mathrm{BO}}} = \\frac{12}{5}$임을 고르는 단계",
    "crossConceptKeys": [
      "CC_TRIG_DEFINITION",
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_RIGHT_TRIANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_금당중_2학기_중간_중3_유사2/q10-problem.svg",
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
    "conceptClusterKey": "한 예각과 이웃변으로 대변과 빗변의 길이 표현",
    "category": "삼각비",
    "tags": [
      "삼각비와 변의 길이"
    ],
    "content": "그림과 같은 $\\angle\\mathrm{C} = 90^\\circ$인 직각삼각형 $\\mathrm{ABC}$에서 $\\angle\\mathrm{A}$의 크기와 선분 $\\mathrm{AC}$의 길이 $b$가 주어졌을 때, 다음 중 $\\overline{\\mathrm{BC}}$와 $\\overline{\\mathrm{AB}}$의 길이를 순서대로 바르게 짝지은 것은? (4점)",
    "choices": [
      "$b\\sin A,\\ b\\cos A$",
      "$b\\tan A,\\ \\dfrac{b}{\\cos A}$",
      "$b\\cos A,\\ \\dfrac{b}{\\sin A}$",
      "$b\\tan A,\\ b\\cos A$",
      "$\\dfrac{b}{\\tan A},\\ \\dfrac{b}{\\sin A}$"
    ],
    "answer": "②",
    "solution": "$\\angle\\mathrm{C} = 90^\\circ$인 직각삼각형 $\\mathrm{ABC}$에서 $\\tan A = \\dfrac{\\overline{\\mathrm{BC}}}{b}$, $\\cos A = \\dfrac{b}{\\overline{\\mathrm{AB}}}$이므로\n$$\\overline{\\mathrm{BC}} = b\\tan A, \\quad \\overline{\\mathrm{AB}} = \\dfrac{b}{\\cos A}$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_금당중_2학기_중간_중3_유사2_plans/q11-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 변을 빗변 c에서 밑변 b로 바꾸어 나눗셈 꼴 b/cos A를 표현하게 했다.",
    "primaryMethod": "밑변 $\\overline{\\mathrm{AC}}=b$와 각 $A$의 $\\tan, \\cos$ 정의식에서 $\\overline{\\mathrm{BC}}, \\overline{\\mathrm{AB}}$를 푼다.",
    "decisiveStep": "$\\cos A = \\frac{b}{\\overline{\\mathrm{AB}}}$에서 $\\overline{\\mathrm{AB}} = \\frac{b}{\\cos A}$를 도출하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_DEFINITION"
    ],
    "conditionKeys": [
      "COND_RIGHT_TRIANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_금당중_2학기_중간_중3_유사2/q11-problem.svg",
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
    "conceptClusterKey": "60° 끼인각 삼각형에서 수선을 내려 대변 길이 구하기",
    "category": "삼각비",
    "tags": [
      "수선 보조선",
      "피타고라스 정리"
    ],
    "content": "그림과 같은 $\\triangle\\mathrm{ABC}$에서 $\\overline{\\mathrm{AB}} = 8$, $\\overline{\\mathrm{BC}} = 10$, $\\angle\\mathrm{B} = 60^\\circ$일 때, 변 $\\mathrm{AC}$의 길이는? (4점)",
    "choices": [
      "$4\\sqrt{6}$",
      "$2\\sqrt{23}$",
      "$3\\sqrt{10}$",
      "$2\\sqrt{21}$",
      "$2\\sqrt{19}$"
    ],
    "answer": "④",
    "solution": "꼭짓점 $\\mathrm{A}$에서 변 $\\mathrm{BC}$에 내린 수선의 발을 $\\mathrm{H}$라 하자.\n직각삼각형 $\\mathrm{ABH}$에서 $\\overline{\\mathrm{BH}} = 8 \\cos 60^\\circ = 4$, $\\overline{\\mathrm{AH}} = 8 \\sin 60^\\circ = 4\\sqrt{3}$이다.\n$\\overline{\\mathrm{HC}} = 10 - 4 = 6$이므로 직각삼각형 $\\mathrm{AHC}$에서\n$$\\overline{\\mathrm{AC}} = \\sqrt{(4\\sqrt{3})^2 + 6^2} = \\sqrt{48 + 36} = \\sqrt{84} = 2\\sqrt{21}$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_금당중_2학기_중간_중3_유사2_plans/q12-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각도를 60°로, BC를 정수 10으로 바꾸어 수선과 피타고라스 정리를 적용하게 했다.",
    "primaryMethod": "점 $\\mathrm{A}$에서 $\\overline{\\mathrm{BC}}$에 수선 $\\overline{\\mathrm{AH}}$를 내려 $\\overline{\\mathrm{BH}}=4, \\overline{\\mathrm{AH}}=4\\sqrt{3}$을 구한 뒤 피타고라스 정리를 쓴다.",
    "decisiveStep": "$\\overline{\\mathrm{HC}} = 10 - 4 = 6$에서 $\\sqrt{48 + 36} = 2\\sqrt{21}$을 구하는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES",
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_금당중_2학기_중간_중3_유사2/q12-problem.svg",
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
    "conceptClusterKey": "둔각 135°가 주어진 삼각형의 넓이",
    "category": "삼각비",
    "tags": [
      "둔각삼각형 넓이"
    ],
    "content": "그림과 같이 $\\overline{\\mathrm{AB}} = 10$, $\\overline{\\mathrm{BC}} = 7$, $\\angle\\mathrm{B} = 135^\\circ$인 $\\triangle\\mathrm{ABC}$의 넓이는? (3점)",
    "choices": [
      "$\\dfrac{35}{2}$",
      "$\\dfrac{35\\sqrt{2}}{2}$",
      "$35$",
      "$35\\sqrt{2}$",
      "$70\\sqrt{2}$"
    ],
    "answer": "②",
    "solution": "$\\angle\\mathrm{B} = 135^\\circ$가 둔각이므로 $\\triangle\\mathrm{ABC}$의 넓이는\n$$\\dfrac{1}{2} \\times 10 \\times 7 \\times \\sin(180^\\circ - 135^\\circ) = 35 \\times \\sin 45^\\circ = 35 \\times \\dfrac{\\sqrt{2}}{2} = \\dfrac{35\\sqrt{2}}{2}$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_금당중_2학기_중간_중3_유사2_plans/q13-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "둔각을 135°로, 두 변을 10, 7로 바꾸어 넓이를 계산하게 했다.",
    "primaryMethod": "둔각삼각형 넓이 공식 $\\frac{1}{2}ac\\sin(180^\\circ-B)$를 적용한다.",
    "decisiveStep": "$\\sin(180^\\circ - 135^\\circ) = \\frac{\\sqrt{2}}{2}$를 대입하는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES",
      "CC_TRIG_TRIANGLE_AREA"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_금당중_2학기_중간_중3_유사2/q13-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-061",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": null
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
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "45° 흔들리는 진자의 바닥으로부터 높이 구하기",
    "category": "삼각비",
    "tags": [
      "진자 운동",
      "높이 활용"
    ],
    "content": "그림과 같이 길이가 $60\\text{ cm}$인 실에 매달린 추가 고정점 $O$에서 연직 아래로 내린 선분 $OA$를 기준으로 좌우로 $45^\\circ$씩 흔들리고 있다. 가장 낮은 지점 $A$에서 바닥까지의 높이가 $15\\text{ cm}$일 때, 추가 $45^\\circ$ 올라간 $\\mathrm{B}$지점에 있을 때 추의 바닥으로부터의 높이는? (4점)",
    "choices": [
      "$15\\text{ cm}$",
      "$60-30\\sqrt{2}\\text{ cm}$",
      "$75-30\\sqrt{3}\\text{ cm}$",
      "$30\\text{ cm}$",
      "$75 - 30\\sqrt{2}\\text{ cm}$"
    ],
    "answer": "⑤",
    "solution": "고정점에서 $\\mathrm{B}$지점까지의 연직 거리는 $60 \\cos 45^\\circ = 30\\sqrt{2}\\text{ cm}$이다.\n따라서 $\\mathrm{B}$지점이 $\\mathrm{A}$지점보다 올라간 높이는 $(60 - 30\\sqrt{2})\\text{ cm}$이다.\n바닥으로부터 $\\mathrm{A}$지점까지의 높이가 $15\\text{ cm}$이므로 구하는 높이는\n$$15 + (60 - 30\\sqrt{2}) = 75 - 30\\sqrt{2}\\text{ (cm)}$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_금당중_2학기_중간_중3_유사2_plans/q14-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실 길이 60cm, 흔들림 각도 45°, 기준 높이 15cm로 변경했다.",
    "primaryMethod": "연직 거리 $60\\cos 45^\\circ$를 실 길이 $60$에서 빼서 상승 높이를 구한 뒤 $15$를 더한다.",
    "decisiveStep": "$15 + (60 - 30\\sqrt{2}) = 75 - 30\\sqrt{2}$를 계산하는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_금당중_2학기_중간_중3_유사2/q14-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-063",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": null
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
    "conceptClusterKey": "원의 중심과 현 사이의 거리·길이 관계 판별",
    "category": "원의 성질",
    "tags": [
      "원과 현",
      "대소 관계"
    ],
    "content": "그림과 같이 원 $\\mathrm{O}$의 중심에서 두 현 $\\mathrm{AB}$와 $\\mathrm{CD}$에 내린 수선의 발을 각각 $\\mathrm{M}$과 $\\mathrm{N}$이라 할 때, 다음 설명 중 옳지 않은 것은? (4점)",
    "choices": [
      "$\\overline{\\mathrm{AB}} = \\overline{\\mathrm{CD}}$이면 $\\overline{\\mathrm{OM}} = \\overline{\\mathrm{ON}}$이다.",
      "$\\overline{\\mathrm{OM}} = \\overline{\\mathrm{ON}}$이면 $\\overline{\\mathrm{AB}} = \\overline{\\mathrm{CD}}$이다.",
      "$\\overline{\\mathrm{OM}} > \\overline{\\mathrm{ON}}$이면 $\\overline{\\mathrm{AB}} > \\overline{\\mathrm{CD}}$이다.",
      "$\\overline{\\mathrm{OM}} = \\overline{\\mathrm{ON}}$이면 $\\triangle\\mathrm{OAM} \\equiv \\triangle\\mathrm{OCN}$이다.",
      "$\\overline{\\mathrm{AM}} = \\overline{\\mathrm{BM}}$"
    ],
    "answer": "③",
    "solution": "중심에서 현에 내린 수선은 현을 이등분하므로 $\\overline{\\mathrm{AM}} = \\overline{\\mathrm{BM}}$이고, $\\overline{\\mathrm{OM}} = \\overline{\\mathrm{ON}}$이면 $\\triangle\\mathrm{OAM} \\equiv \\triangle\\mathrm{OCN}$ ($\\mathrm{RHS}$ 합동)이며 $\\overline{\\mathrm{AB}} = \\overline{\\mathrm{CD}}$가 성립한다.\n그러나 중심으로부터 거리가 멀수록 현의 길이는 짧아지므로 $\\overline{\\mathrm{OM}} > \\overline{\\mathrm{ON}}$이면 $\\overline{\\mathrm{AB}} < \\overline{\\mathrm{CD}}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_금당중_2학기_중간_중3_유사2_plans/q15-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단일 옳지 않은 것 고르기로 바꾸고 중심거리와 현 길이의 대소 부등호 역전 오답을 설계했다.",
    "primaryMethod": "등거리 현 성질과 함께 중심거리와 현 길이의 반비례 방향 대소를 확인한다.",
    "decisiveStep": "$\\overline{\\mathrm{OM}} > \\overline{\\mathrm{ON}}$이면 현 $\\overline{\\mathrm{AB}}$가 더 짧음($\\overline{\\mathrm{AB}} < \\overline{\\mathrm{CD}}$)을 판별하는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_CHORD"
    ],
    "conditionKeys": [
      "COND_NONE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_금당중_2학기_중간_중3_유사2/q15-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-069",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_CHORD_LENGTH"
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
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "현의 길이와 중심거리로 원의 반지름 구하기",
    "category": "원의 성질",
    "tags": [
      "원과 현",
      "피타고라스 정리"
    ],
    "content": "그림과 같이 점 $\\mathrm{H}$는 원 $\\mathrm{O}$의 중심에서 현 $\\mathrm{AB}$에 내린 수선의 발이고, $\\overline{\\mathrm{AB}} = 14\\text{ cm}$, $\\overline{\\mathrm{OH}} = 5\\text{ cm}$일 때, $\\overline{\\mathrm{OB}}$의 길이는? (3점)",
    "choices": [
      "$6\\text{ cm}$",
      "$8\\text{ cm}$",
      "$\\sqrt{74}\\text{ cm}$",
      "$2\\sqrt{19}\\text{ cm}$",
      "$\\sqrt{78}\\text{ cm}$"
    ],
    "answer": "③",
    "solution": "원의 중심에서 현에 내린 수선은 그 현을 이등분하므로 $\\overline{\\mathrm{HB}} = \\dfrac{14}{2} = 7\\text{ cm}$이다.\n직각삼각형 $\\mathrm{OHB}$에서 피타고라스 정리에 의해\n$$\\overline{\\mathrm{OB}} = \\sqrt{5^2 + 7^2} = \\sqrt{25 + 49} = \\sqrt{74}\\text{ (cm)}$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_금당중_2학기_중간_중3_유사2_plans/q16-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "현 14cm, 거리 5cm로 변경해 반지름 √74 cm를 구하게 했다.",
    "primaryMethod": "반현 $\\overline{\\mathrm{HB}}=7$과 $\\overline{\\mathrm{OH}}=5$로 피타고라스 정리를 적용한다.",
    "decisiveStep": "$\\sqrt{5^2 + 7^2} = \\sqrt{74}$를 계산하는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_CHORD",
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_금당중_2학기_중간_중3_유사2/q16-problem.svg",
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
    "conceptClusterKey": "원의 반지름과 원 밖의 거리를 이용한 접선 길이",
    "category": "원의 성질",
    "tags": [
      "원의 접선",
      "피타고라스 정리"
    ],
    "content": "그림에서 두 점 $\\mathrm{A, B}$는 점 $\\mathrm{P}$에서 원 $\\mathrm{O}$에 그은 두 접선의 접점이다. 원 $\\mathrm{O}$의 반지름의 길이가 $6\\text{ cm}$이고 선분 $\\mathrm{OP}$가 원 $\\mathrm{O}$와 만나는 점 $H$로부터 점 $\\mathrm{P}$까지의 거리가 $4\\text{ cm}$일 때, $\\overline{\\mathrm{PA}} = x\\text{ cm}$에서 $x$의 값은? (4점)",
    "choices": [
      "$8\\text{ cm}$",
      "$2\\sqrt{13}\\text{ cm}$",
      "$6\\text{ cm}$",
      "$5\\text{ cm}$",
      "$4\\text{ cm}$"
    ],
    "answer": "①",
    "solution": "$\\overline{\\mathrm{OA}} = 6\\text{ cm}$이고 $\\overline{\\mathrm{OP}} = 6 + 4 = 10\\text{ cm}$이다.\n접선은 접점을 지나는 반지름에 수직이므로 $\\angle\\mathrm{OAP} = 90^\\circ$이다.\n직각삼각형 $\\mathrm{OAP}$에서 $x = \\sqrt{10^2 - 6^2} = \\sqrt{100 - 36} = \\sqrt{64} = 8$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_금당중_2학기_중간_중3_유사2_plans/q17-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반지름 6cm, 원 밖 거리 4cm로 6-8-10 직각삼각형이 되게 했다.",
    "primaryMethod": "$\\overline{\\mathrm{OP}} = 6 + 4 = 10$을 구하고 직각삼각형 $\\mathrm{OAP}$에 피타고라스 정리를 적용한다.",
    "decisiveStep": "$\\overline{\\mathrm{OP}}$ 길이를 $4$가 아닌 $6+4=10$으로 잡는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_TANGENT",
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_금당중_2학기_중간_중3_유사2/q17-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-070",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENCY_CONDITION"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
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
    "conceptClusterKey": "내접원 접점 분할에서 뺄셈을 이용한 접선 길이",
    "category": "원의 성질",
    "tags": [
      "내접원",
      "접선의 길이"
    ],
    "content": "그림과 같이 원 $\\mathrm{O}$는 삼각형 $\\mathrm{ABC}$의 내접원이고, 세 점 $\\mathrm{P, Q, R}$은 각각 변 $\\mathrm{AB, BC, CA}$ 위의 접점이다. $\\overline{\\mathrm{AB}} = 12\\text{ cm}$, $\\overline{\\mathrm{BP}} = 5\\text{ cm}$일 때, $\\overline{\\mathrm{AR}}$의 길이는? (3점)",
    "choices": [
      "$6\\text{ cm}$",
      "$7\\text{ cm}$",
      "$8\\text{ cm}$",
      "$9\\text{ cm}$",
      "$10\\text{ cm}$"
    ],
    "answer": "②",
    "solution": "$\\overline{\\mathrm{AP}} = \\overline{\\mathrm{AB}} - \\overline{\\mathrm{BP}} = 12 - 5 = 7\\text{ (cm)}$이다.\n원 밖의 한 점 $\\mathrm{A}$에서 원 $\\mathrm{O}$에 그은 두 접선의 길이는 같으므로 $\\overline{\\mathrm{AR}} = \\overline{\\mathrm{AP}} = 7\\text{ cm}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_금당중_2학기_중간_중3_유사2_plans/q18-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "AB와 BP를 주고 뺄셈으로 AP를 먼저 구한 뒤 AR을 찾도록 한 단계 추가했다.",
    "primaryMethod": "$\\overline{\\mathrm{AP}} = 12 - 5 = 7$을 구하고 접선 길이 같음으로 $\\overline{\\mathrm{AR}}$을 구한다.",
    "decisiveStep": "$\\overline{\\mathrm{AB}} - \\overline{\\mathrm{BP}} = 7$을 먼저 계산하는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_TANGENT"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_금당중_2학기_중간_중3_유사2/q18-problem.svg",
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
    "conceptClusterKey": "외접 사각형에서 접점 분할 선분 길이의 합",
    "category": "원의 성질",
    "tags": [
      "원 외접 사각형",
      "접선의 길이"
    ],
    "content": "다음 그림과 같이 사각형 $\\mathrm{ABCD}$는 원 $\\mathrm{O}$에 외접하고, 원과 변 $\\mathrm{AB, BC, CD, DA}$의 접점을 각각 $\\mathrm{E, F, G, H}$라 하자. $\\overline{\\mathrm{AB}} = 9\\text{ cm}$, $\\overline{\\mathrm{AE}} = 4\\text{ cm}$, $\\overline{\\mathrm{CD}} = 11\\text{ cm}$, $\\overline{\\mathrm{CF}} = 6\\text{ cm}$이다. $x = \\overline{\\mathrm{BF}}$, $y = \\overline{\\mathrm{DH}}$일 때, $x + y$의 값은? (3점)",
    "choices": [
      "$7\\text{ cm}$",
      "$8\\text{ cm}$",
      "$9\\text{ cm}$",
      "$10\\text{ cm}$",
      "$11\\text{ cm}$"
    ],
    "answer": "④",
    "solution": "$x = \\overline{\\mathrm{BF}} = \\overline{\\mathrm{BE}} = \\overline{\\mathrm{AB}} - \\overline{\\mathrm{AE}} = 9 - 4 = 5$\n$\\overline{\\mathrm{CG}} = \\overline{\\mathrm{CF}} = 6$이므로 $y = \\overline{\\mathrm{DH}} = \\overline{\\mathrm{DG}} = \\overline{\\mathrm{CD}} - \\overline{\\mathrm{CG}} = 11 - 6 = 5$\n따라서 $x + y = 5 + 5 = 10\\text{ (cm)}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_금당중_2학기_중간_중3_유사2_plans/q19-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "AB=9, AE=4, CD=11, CF=6으로 수치를 변경해 x+y=10을 구하게 했다.",
    "primaryMethod": "접선의 길이 같음으로 $x = \\overline{\\mathrm{BE}}$, $y = \\overline{\\mathrm{DG}}$를 각각 구해 더한다.",
    "decisiveStep": "$x = 9-4=5$, $y = 11-6=5$를 구하는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_TANGENT"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_금당중_2학기_중간_중3_유사2/q19-problem.svg",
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
    "conceptClusterKey": "삼각형 둘레와 내접원 접선 길이로 나머지 접선 길이 역산",
    "category": "원의 성질",
    "tags": [
      "내접원",
      "삼각형 둘레"
    ],
    "content": "다음 그림과 같이 원 $\\mathrm{O}$는 $\\triangle\\mathrm{ABC}$의 내접원이고, 변 $\\mathrm{AB, BC, CA}$와 접하는 점을 각각 $\\mathrm{F, D, E}$라 하자. $\\overline{\\mathrm{AF}} = 6\\text{ cm}$, $\\overline{\\mathrm{BD}} = 5\\text{ cm}$이고 $\\triangle\\mathrm{ABC}$의 둘레의 길이가 $36\\text{ cm}$일 때, $\\overline{\\mathrm{CE}}$의 길이는? (4점)",
    "choices": [
      "$5\\text{ cm}$",
      "$6\\text{ cm}$",
      "$7\\text{ cm}$",
      "$8\\text{ cm}$",
      "$9\\text{ cm}$"
    ],
    "answer": "③",
    "solution": "$\\overline{\\mathrm{AE}} = \\overline{\\mathrm{AF}} = 6\\text{ cm}$, $\\overline{\\mathrm{BF}} = \\overline{\\mathrm{BD}} = 5\\text{ cm}$, $\\overline{\\mathrm{CD}} = \\overline{\\mathrm{CE}}$이므로 $\\triangle\\mathrm{ABC}$의 둘레의 길이는\n$$2(\\overline{\\mathrm{AF}} + \\overline{\\mathrm{BD}} + \\overline{\\mathrm{CE}}) = 36 \\implies 6 + 5 + \\overline{\\mathrm{CE}} = 18$$\n따라서 $\\overline{\\mathrm{CE}} = 18 - 11 = 7\\text{ (cm)}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_금당중_2학기_중간_중3_유사2_plans/q20-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "둘레 36cm를 주고 CE를 역으로 구하도록 조건과 목표를 맞바꾸었다.",
    "primaryMethod": "삼각형 둘레가 세 접선 길이 합의 $2$배임을 이용해 방정식을 세운다.",
    "decisiveStep": "$6 + 5 + \\overline{\\mathrm{CE}} = 18$에서 $\\overline{\\mathrm{CE}} = 7$을 구하는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_TANGENT"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_금당중_2학기_중간_중3_유사2/q20-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-071",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_LENGTH"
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
    "conceptClusterKey": "60°를 이루는 두 접선의 정삼각형과 중심각·반지름 판별",
    "category": "원의 성질",
    "tags": [
      "두 접선",
      "정삼각형",
      "보기 판별"
    ],
    "content": "그림과 같이 두 점 $\\mathrm{A}$와 $\\mathrm{B}$는 원 밖의 점 $\\mathrm{P}$에서 원 $\\mathrm{O}$에 그은 두 접선의 접점이다. $\\overline{\\mathrm{PA}} = 12\\text{ cm}$, $\\angle\\mathrm{APB} = 60^\\circ$일 때, 〈보기〉에서 옳은 것을 모두 고른 것은? (4점)<br>〈보기〉<br>(ㄱ) $\\overline{\\mathrm{AB}} = 12\\text{ cm}$<br>(ㄴ) $\\overline{\\mathrm{OA}} = 4\\sqrt{3}\\text{ cm}$<br>(ㄷ) $\\angle\\mathrm{AOB} = 120^\\circ$<br>(ㄹ) $\\triangle\\mathrm{PAB} = 72\\sqrt{3}\\text{ cm}^2$",
    "choices": [
      "(ㄴ), (ㄹ)",
      "(ㄱ), (ㄴ)",
      "(ㄱ), (ㄷ)",
      "(ㄱ), (ㄴ), (ㄷ)",
      "(ㄱ), (ㄷ), (ㄹ)"
    ],
    "answer": "④",
    "solution": "$\\overline{\\mathrm{PA}} = \\overline{\\mathrm{PB}} = 12\\text{ cm}$이고 $\\angle\\mathrm{APB} = 60^\\circ$이므로 $\\triangle\\mathrm{PAB}$는 한 변의 길이가 $12\\text{ cm}$인 정삼각형이다.\n따라서 $\\overline{\\mathrm{AB}} = 12\\text{ cm}$ ((ㄱ) 참)이고, $\\triangle\\mathrm{PAB} = \\dfrac{\\sqrt{3}}{4} \\times 12^2 = 36\\sqrt{3}\\text{ cm}^2 \\neq 72\\sqrt{3}\\text{ cm}^2$ ((ㄹ) 거짓)이다.\n사각형 $\\mathrm{OAPB}$에서 $\\angle\\mathrm{OAP} = \\angle\\mathrm{OBP} = 90^\\circ$이므로 $\\angle\\mathrm{AOB} = 360^\\circ - 90^\\circ - 90^\\circ - 60^\\circ = 120^\\circ$ ((ㄷ) 참)이다.\n직각삼각형 $\\mathrm{OAP}$에서 $\\angle\\mathrm{APO} = 30^\\circ$이므로 $\\overline{\\mathrm{OA}} = 12 \\tan 30^\\circ = 4\\sqrt{3}\\text{ cm}$ ((ㄴ) 참)이다.\n따라서 옳은 것은 (ㄱ), (ㄴ), (ㄷ)이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_금당중_2학기_중간_중3_유사2_plans/q21-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "PA=12cm로 변경하고 (ㄴ)을 참, (ㄹ)을 거짓으로 바꾸어 진위 조합을 새로 구성했다.",
    "primaryMethod": "정삼각형 $\\triangle\\mathrm{PAB}$의 변·넓이와 직각삼각형 $\\mathrm{OAP}$의 $30^\\circ$ 탄젠트를 차례로 계산한다.",
    "decisiveStep": "정삼각형 넓이 $\\frac{\\sqrt{3}}{4} \\times 12^2 = 36\\sqrt{3}$과 반지름 $4\\sqrt{3}$을 확인하는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_TANGENT",
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_금당중_2학기_중간_중3_유사2/q21-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-073",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "서술형 1",
    "sourceOrdinal": 22,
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
    "conceptClusterKey": "105°·75° 삼각형에 수선을 내려 변의 길이와 넓이 구하기",
    "category": "삼각비",
    "tags": [
      "서술형",
      "수선 보조선",
      "삼각형 넓이"
    ],
    "content": "【서술형 1】 그림과 같이 $\\angle\\mathrm{B} = 45^\\circ$, $\\angle\\mathrm{ACB} = 75^\\circ$, $\\overline{\\mathrm{AC}} = 16\\text{ cm}$인 $\\triangle\\mathrm{ABC}$의 넓이를 구하려고 한다. 점 $\\mathrm{C}$에서 변 $\\mathrm{AB}$에 내린 수선의 발을 $\\mathrm{H}$라 할 때, 다음 물음에 답하시오. (7점)<br>(1) 삼각비를 이용하여 $\\overline{\\mathrm{AB}}$의 길이를 구하시오. (5점)<br>(2) $\\triangle\\mathrm{ABC}$의 넓이를 구하시오. (2점)",
    "choices": [],
    "answer": "(1) $(8 + 8\\sqrt{3})\\text{ cm}$; (2) $(96 + 32\\sqrt{3})\\text{ cm}^2$",
    "solution": "(1) $\\triangle\\mathrm{ABC}$에서 $\\angle\\mathrm{A} = 180^\\circ - (45^\\circ + 75^\\circ) = 60^\\circ$이다.\n직각삼각형 $\\mathrm{ACH}$에서 $\\overline{\\mathrm{AH}} = 16 \\cos 60^\\circ = 8\\text{ cm}$, $\\overline{\\mathrm{CH}} = 16 \\sin 60^\\circ = 8\\sqrt{3}\\text{ cm}$이다.\n직각삼각형 $\\mathrm{BCH}$에서 $\\angle\\mathrm{B} = 45^\\circ$이므로 $\\overline{\\mathrm{BH}} = \\overline{\\mathrm{CH}} = 8\\sqrt{3}\\text{ cm}$이다.\n따라서 $\\overline{\\mathrm{AB}} = \\overline{\\mathrm{AH}} + \\overline{\\mathrm{BH}} = (8 + 8\\sqrt{3})\\text{ cm}$이다.\n\n(2) $\\triangle\\mathrm{ABC}$의 넓이는\n$$\\dfrac{1}{2} \\times (8 + 8\\sqrt{3}) \\times 8\\sqrt{3} = 4\\sqrt{3}(8 + 8\\sqrt{3}) = (96 + 32\\sqrt{3})\\text{ (cm}^2\\text{)}$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_금당중_2학기_중간_중3_유사2_plans/q22-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 각을 45°·75°로, 변을 AC=16으로 바꾸어 ∠A=60°를 먼저 구하게 했다.",
    "primaryMethod": "$\\angle\\mathrm{A}=60^\\circ$를 구한 뒤 수선 $\\overline{\\mathrm{CH}}$로 $\\triangle\\mathrm{ACH}$(60°)와 $\\triangle\\mathrm{BCH}$(45°)를 푼다.",
    "decisiveStep": "$\\frac{1}{2}(8+8\\sqrt{3}) \\times 8\\sqrt{3} = 96 + 32\\sqrt{3}$을 전개하는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES",
      "CC_TRIG_TRIANGLE_AREA"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_금당중_2학기_중간_중3_유사2/q22-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-061",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": null
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "서술형 2",
    "sourceOrdinal": 23,
    "points": 6.0,
    "score": 6.0,
    "questionType": "서답형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "현의 수직이등분선과 등거리 현 성질을 이용한 서술형",
    "category": "원의 성질",
    "tags": [
      "서술형",
      "원과 현",
      "피타고라스 정리"
    ],
    "content": "【서술형 2】 (1)과 (2)는 서로 다른 원에 대한 문제이다. 현의 성질을 이용하여 아래 (1), (2)의 $x$의 값을 각각 구하시오. (6점, 각 3점)<br>(1) 원 $\\mathrm{O}$에서 길이가 $6\\text{ cm}$인 현 $\\mathrm{AB}$에 중심 $\\mathrm{O}$로부터 내린 수선의 길이가 $4\\text{ cm}$일 때, 원 $\\mathrm{O}$의 반지름의 길이가 $x\\text{ cm}$이다.<br>(2) 원 $\\mathrm{O}$의 중심으로부터 각각 $6\\text{ cm}$ 떨어진 두 현의 길이가 각각 $(2x - 1)\\text{ cm}$와 $11\\text{ cm}$이다.",
    "choices": [],
    "answer": "(1) $5$; (2) $6$",
    "solution": "(1) 중심에서 현 $\\mathrm{AB}$에 내린 수선은 그 현을 이등분하므로 반현의 길이는 $\\dfrac{6}{2} = 3\\text{ cm}$이다.\n피타고라스 정리에 의해 $x = \\sqrt{3^2 + 4^2} = \\sqrt{9 + 16} = 5$이다.\n\n(2) 한 원에서 중심으로부터 같은 거리에 있는 두 현의 길이는 같으므로\n$$2x - 1 = 11 \\implies 2x = 12 \\implies x = 6$$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "(1)은 3-4-5 반지름 계산, (2)는 일차방정식 2x-1=11로 발전시켰다.",
    "primaryMethod": "(1)은 반현 $3\\text{ cm}$로 피타고라스 정리를, (2)는 등거리 현 길이 상등 방정식을 푼다.",
    "decisiveStep": "(1) $6/2=3$으로 3-4-5 적용, (2) $2x-1=11$ 풀이 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_CHORD",
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-069",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_CHORD_LENGTH"
  },
  {
    "id": 24,
    "sourceQid": "24",
    "sourceQuestionNo": "24",
    "displayNo": "서술형 3",
    "sourceOrdinal": 24,
    "points": 7.0,
    "score": 7.0,
    "questionType": "서답형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "45° 직각이등변삼각형과 활꼴 높이로 현의 길이 구하기",
    "category": "원의 성질",
    "tags": [
      "서술형",
      "활꼴 높이",
      "직각이등변삼각형",
      "유리화"
    ],
    "content": "【서술형 3】 그림과 같은 원 $\\mathrm{O}$에서 반지름 $\\overline{\\mathrm{OC}}$와 현 $\\overline{\\mathrm{AB}}$가 점 $\\mathrm{M}$에서 수직으로 만나고($\\overline{\\mathrm{AB}} \\perp \\overline{\\mathrm{OC}}$), $\\angle\\mathrm{OAM} = 45^\\circ$, $\\overline{\\mathrm{CM}} = 4\\text{ cm}$일 때, 현 $\\overline{\\mathrm{AB}}$의 길이를 구하려고 한다. 물음에 답하시오. (7점)<br>(1) $\\triangle\\mathrm{OAM}$에서 $\\overline{\\mathrm{AM}}$의 길이를 $x\\text{ cm}$라고 할 때, $\\overline{\\mathrm{OA}}, \\overline{\\mathrm{OM}}$의 길이를 $x$를 사용한 식으로 나타내면 $\\overline{\\mathrm{OA}} = ax\\text{ (cm)}$, $\\overline{\\mathrm{OM}} = bx\\text{ (cm)}$와 같다. $a, b$에 들어갈 수를 쓰시오. (2점)<br>(2) (1)의 $x$ 값을 구하기 위한 식을 세우고, $x$의 값을 구하시오. (4점)<br>(3) 현 $\\overline{\\mathrm{AB}}$의 길이를 구하시오. (1점)",
    "choices": [],
    "answer": "(1) $a = \\sqrt{2}$, $b = 1$; (2) $x = 4(\\sqrt{2} + 1)\\text{ cm}$; (3) $8(\\sqrt{2} + 1)\\text{ cm}$",
    "solution": "(1) 직각삼각형 $\\mathrm{OAM}$에서 $\\angle\\mathrm{OMA} = 90^\\circ$, $\\angle\\mathrm{OAM} = 45^\\circ$이므로 $\\overline{\\mathrm{OM}} = \\overline{\\mathrm{AM}} = x\\text{ cm}$, $\\overline{\\mathrm{OA}} = \\sqrt{2}x\\text{ cm}$이다.\n따라서 $a = \\sqrt{2}$, $b = 1$이다.\n\n(2) $\\overline{\\mathrm{OC}} = \\overline{\\mathrm{OA}}$이고 $\\overline{\\mathrm{OC}} = \\overline{\\mathrm{OM}} + \\overline{\\mathrm{CM}}$이므로\n$$\\sqrt{2}x = x + 4 \\implies (\\sqrt{2} - 1)x = 4 \\implies x = \\dfrac{4}{\\sqrt{2}-1} = 4(\\sqrt{2} + 1)\\text{ (cm)}$$\n\n(3) 중심에서 현에 내린 수선은 현을 이등분하므로 $\\overline{\\mathrm{AB}} = 2x = 8(\\sqrt{2} + 1)\\text{ cm}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_금당중_2학기_중간_중3_유사2_plans/q24-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "CM=4cm로 변경해 분모 유리화 결과 8(√2+1) cm를 구하게 했다.",
    "primaryMethod": "직각이등변삼각형 비 $\\overline{\\mathrm{OA}}=\\sqrt{2}x, \\overline{\\mathrm{OM}}=x$와 반지름 등식 $\\sqrt{2}x = x+4$를 연립해 유리화한다.",
    "decisiveStep": "$\\frac{4}{\\sqrt{2}-1} = 4(\\sqrt{2}+1)$로 유리화하는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_CHORD",
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_금당중_2학기_중간_중3_유사2/q24-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-067",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_CHORD_PERP_BISECTOR"
  }
];
