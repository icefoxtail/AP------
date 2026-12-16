window.examTitle = "21_신흥중_2학기_중간_중3_유사2";
window.examDisplayTitle = "2021 신흥중 2학기 중간고사 중3 수학 유사2";
window.examMeta = {
  "stem": "21_신흥중_2학기_중간_중3_유사2",
  "sourceArchiveFile": "original/middle/m3/2mid/21_신흥중_2학기_중간_중3_수학.js",
  "examFolder": "2mid",
  "grade": "중3",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 23,
  "totalScore": 100,
  "ans_seq": [
    2,
    3,
    5,
    2,
    1,
    1,
    4,
    4,
    1,
    5,
    3,
    2,
    5,
    4,
    1,
    5,
    4,
    2,
    3,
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
    "conceptClusterKey": "7-24-25 직각삼각형에서 피타고라스 정리로 변을 구한 뒤 삼각비 차 구하기",
    "category": "삼각비의 뜻",
    "tags": [
      "삼각비의 뜻",
      "피타고라스 정리",
      "7-24-25"
    ],
    "content": "다음 직각삼각형 $\\mathrm{ABC}$에서 $\\angle\\mathrm{B} = 90^\\circ$, $\\overline{\\mathrm{AB}} = 7$, $\\overline{\\mathrm{AC}} = 25$일 때, $\\sin A - \\cos A$의 값은? (3점)",
    "choices": [
      "$\\dfrac{7}{25}$",
      "$\\dfrac{17}{25}$",
      "$\\dfrac{17}{24}$",
      "$\\dfrac{24}{25}$",
      "$\\dfrac{31}{25}$"
    ],
    "answer": "②",
    "solution": "직각삼각형 $\\mathrm{ABC}$에서 $\\angle\\mathrm{B} = 90^\\circ$이므로 피타고라스 정리에 의해\n$\\overline{\\mathrm{BC}} = \\sqrt{25^2 - 7^2} = \\sqrt{625 - 49} = \\sqrt{576} = 24$\n$\\sin A = \\dfrac{\\overline{\\mathrm{BC}}}{\\overline{\\mathrm{AC}}} = \\dfrac{24}{25}$, $\\cos A = \\dfrac{\\overline{\\mathrm{AB}}}{\\overline{\\mathrm{AC}}} = \\dfrac{7}{25}$이므로\n$\\sin A - \\cos A = \\dfrac{24}{25} - \\dfrac{7}{25} = \\dfrac{17}{25}$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_신흥중_2학기_중간_중3_유사2_plans/q01-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "빗변과 한 변만 제시해 나머지 변 24를 먼저 구하고 sin A - cos A를 계산하게 했다.",
    "primaryMethod": "피타고라스 정리로 $\\overline{\\mathrm{BC}}=24$를 구한 뒤 $\\sin A - \\cos A$를 계산한다.",
    "decisiveStep": "$\\overline{\\mathrm{BC}}=24$에서 $\\frac{24}{25} - \\frac{7}{25} = \\frac{17}{25}$을 구하는 단계",
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_RIGHT_TRIANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_신흥중_2학기_중간_중3_유사2/q01-problem.svg",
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
    "conceptClusterKey": "닮은 직각삼각형으로 각을 옮겨 코사인 값 구하기",
    "category": "삼각비의 뜻",
    "tags": [
      "삼각비의 뜻",
      "삼각형의 닮음"
    ],
    "content": "다음 그림과 같이 $\\angle\\mathrm{B} = 90^\\circ$인 직각삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{AB}} = 9$, $\\overline{\\mathrm{BC}} = 12$이다. 변 $\\mathrm{AC}$ 위의 점 $\\mathrm{D}$에서 변 $\\mathrm{AB}$에 내린 수선의 발을 $\\mathrm{E}$라 하고 $\\angle\\mathrm{ADE} = x^\\circ$라 할 때, $\\cos x^\\circ$의 값은? (4점)",
    "choices": [
      "$\\dfrac{3}{5}$",
      "$\\dfrac{3}{4}$",
      "$\\dfrac{4}{5}$",
      "$\\dfrac{5}{4}$",
      "$\\dfrac{4}{3}$"
    ],
    "answer": "③",
    "solution": "직각삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{AC}} = \\sqrt{9^2 + 12^2} = \\sqrt{81 + 144} = \\sqrt{225} = 15$이다.\n$\\triangle\\mathrm{ADE}$와 $\\triangle\\mathrm{ACB}$에서 $\\angle\\mathrm{AED} = \\angle\\mathrm{ABC} = 90^\\circ$, $\\angle\\mathrm{A}$는 공통이므로 $\\triangle\\mathrm{ADE} \\sim \\triangle\\mathrm{ACB}$ ($\\mathrm{AA}$ 닮음)이다.\n따라서 $\\angle\\mathrm{ADE} = \\angle\\mathrm{C} = x^\\circ$이므로\n$\\cos x^\\circ = \\cos C = \\dfrac{\\overline{\\mathrm{BC}}}{\\overline{\\mathrm{AC}}} = \\dfrac{12}{15} = \\dfrac{4}{5}$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_신흥중_2학기_중간_중3_유사2_plans/q02-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "수선의 방향을 AB로 바꾸고 목표를 cos x°로 전환했다.",
    "primaryMethod": "AA 닮음으로 $\\angle\\mathrm{ADE}=\\angle\\mathrm{C}$를 찾고 $\\cos C$를 계산한다.",
    "decisiveStep": "$\\cos x^\\circ = \\cos C = \\frac{12}{15} = \\frac{4}{5}$를 구하는 단계",
    "crossConceptKeys": [
      "CC_TRIANGLE_SIMILARITY"
    ],
    "conditionKeys": [
      "COND_RIGHT_TRIANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_신흥중_2학기_중간_중3_유사2/q02-problem.svg",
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
    "conceptClusterKey": "일반형 일차방정식 직선의 기울기와 삼각비의 합",
    "category": "삼각비의 뜻",
    "tags": [
      "일차함수",
      "기울기",
      "삼각비"
    ],
    "content": "일차방정식 $3x - 4y + 12 = 0$의 그래프가 $x$축과 이루는 예각의 크기를 $a$라 할 때, $\\sin a + \\cos a$의 값은? (4점)",
    "choices": [
      "$\\dfrac{1}{5}$",
      "$\\dfrac{12}{25}$",
      "$\\dfrac{3}{5}$",
      "$\\dfrac{4}{5}$",
      "$\\dfrac{7}{5}$"
    ],
    "answer": "⑤",
    "solution": "$3x - 4y + 12 = 0$을 $y$에 대하여 정리하면 $y = \\dfrac{3}{4}x + 3$이다.\n$x$절편은 $(-4, 0)$, $y$절편은 $(0, 3)$이고 직선의 기울기가 $\\dfrac{3}{4}$이므로 $\\tan a = \\dfrac{3}{4}$이다.\n$x$축, $y$축과 직선으로 이루어진 직각삼각형에서 두 직각변의 길이가 각각 $4$, $3$이므로 빗변의 길이는 $\\sqrt{4^2 + 3^2} = 5$이다.\n따라서 $\\sin a = \\dfrac{3}{5}$, $\\cos a = \\dfrac{4}{5}$이므로 $\\sin a + \\cos a = \\dfrac{3}{5} + \\dfrac{4}{5} = \\dfrac{7}{5}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_신흥중_2학기_중간_중3_유사2_plans/q03-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일반형 직선 방정식에서 절편과 기울기를 읽어 3-4-5 삼각형의 sin a + cos a를 구하게 했다.",
    "primaryMethod": "직선의 방정식을 $y=\\frac{3}{4}x+3$으로 고쳐 $\\tan a=\\frac{3}{4}$를 구한 뒤 빗변 $5$를 구한다.",
    "decisiveStep": "$\\sin a=\\frac{3}{5}$, $\\cos a=\\frac{4}{5}$에서 합 $\\frac{7}{5}$을 계산하는 단계",
    "crossConceptKeys": [
      "CC_LINE_SLOPE_TANGENT"
    ],
    "conditionKeys": [
      "COND_ACUTE_ANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_신흥중_2학기_중간_중3_유사2/q03-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-055",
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
    "conceptClusterKey": "직육면체 공간대각선과 삼각비의 곱",
    "category": "복합도형",
    "tags": [
      "직육면체",
      "공간대각선",
      "삼각비"
    ],
    "content": "다음 그림과 같이 $\\overline{\\mathrm{EF}} = 3$, $\\overline{\\mathrm{FG}} = 4$, $\\overline{\\mathrm{AE}} = 12$인 직육면체 $\\mathrm{ABCD}-\\mathrm{EFGH}$에서 $\\angle\\mathrm{AGE} = x^\\circ$일 때, $\\cos x^\\circ \\times \\tan x^\\circ$의 값은? (4점)",
    "choices": [
      "$\\dfrac{5}{12}$",
      "$\\dfrac{12}{13}$",
      "$\\dfrac{13}{12}$",
      "$\\dfrac{12}{5}$",
      "$\\dfrac{13}{5}$"
    ],
    "answer": "②",
    "solution": "밑면 $\\mathrm{EFGH}$는 직사각형이므로 대각선 $\\overline{\\mathrm{EG}} = \\sqrt{3^2 + 4^2} = 5$이다.\n직각삼각형 $\\mathrm{AEG}$에서 $\\angle\\mathrm{AEG} = 90^\\circ$이므로 공간대각선 $\\overline{\\mathrm{AG}} = \\sqrt{5^2 + 12^2} = 13$이다.\n$\\cos x^\\circ = \\dfrac{\\overline{\\mathrm{EG}}}{\\overline{\\mathrm{AG}}} = \\dfrac{5}{13}$, $\\tan x^\\circ = \\dfrac{\\overline{\\mathrm{AE}}}{\\overline{\\mathrm{EG}}} = \\dfrac{12}{5}$이므로\n$\\cos x^\\circ \\times \\tan x^\\circ = \\dfrac{5}{13} \\times \\dfrac{12}{5} = \\dfrac{12}{13}$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_신흥중_2학기_중간_중3_유사2_plans/q04-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정육면체를 3-4-12-13 직육면체로 바꾸어 두 단계 피타고라스 정리를 적용하게 했다.",
    "primaryMethod": "밑면 대각선 $\\overline{\\mathrm{EG}}=5$, 공간대각선 $\\overline{\\mathrm{AG}}=13$을 구해 $\\cos x^\\circ \\times \\tan x^\\circ$를 계산한다.",
    "decisiveStep": "$\\overline{\\mathrm{EG}}=5, \\overline{\\mathrm{AG}}=13$에서 $\\frac{5}{13}\\times\\frac{12}{5}=\\frac{12}{13}$을 얻는 단계",
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_RIGHT_TRIANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_신흥중_2학기_중간_중3_유사2/q04-problem.svg",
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
    "conceptClusterKey": "특수각 삼각비의 곱셈과 덧셈 혼합 계산",
    "category": "특수각의 삼각비",
    "tags": [
      "특수각의 삼각비",
      "사칙연산"
    ],
    "content": "$\\sin 45^\\circ \\times \\cos 45^\\circ + \\tan 30^\\circ \\times \\tan 60^\\circ$의 값은? (3점)",
    "choices": [
      "$\\dfrac{3}{2}$",
      "$1$",
      "$\\dfrac{\\sqrt{3}}{2}$",
      "$\\dfrac{\\sqrt{2}}{2}$",
      "$\\dfrac{1}{2}$"
    ],
    "answer": "①",
    "solution": "$\\sin 45^\\circ = \\dfrac{\\sqrt{2}}{2}$, $\\cos 45^\\circ = \\dfrac{\\sqrt{2}}{2}$, $\\tan 30^\\circ = \\dfrac{\\sqrt{3}}{3}$, $\\tan 60^\\circ = \\sqrt{3}$이므로\n$\\sin 45^\\circ \\times \\cos 45^\\circ + \\tan 30^\\circ \\times \\tan 60^\\circ = \\dfrac{\\sqrt{2}}{2} \\times \\dfrac{\\sqrt{2}}{2} + \\dfrac{\\sqrt{3}}{3} \\times \\sqrt{3} = \\dfrac{1}{2} + 1 = \\dfrac{3}{2}$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "45°의 사인·코사인 곱과 30°·60°의 탄젠트 곱을 조합한 특수각 계산 문항이다.",
    "primaryMethod": "특수각의 삼각비 값을 대입해 유리수 연산을 수행한다.",
    "decisiveStep": "$\\frac{1}{2} + 1 = \\frac{3}{2}$을 계산하는 단계",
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
    "conceptClusterKey": "사분원과 삼각비의 표를 이용한 선분 길이의 차",
    "category": "삼각비와 길이",
    "tags": [
      "사분원",
      "삼각비의 표"
    ],
    "content": "다음 그림과 같이 좌표평면 위의 원점 $\\mathrm{O}$를 중심으로 하고 반지름의 길이가 $1$인 사분원에서 $A$는 호 위에 있고 $B$는 반지름 $OD$ 위에 있다. 반직선 $OA$가 점 $D$에서 그은 접선과 만나는 점을 $C$라 하자. $\\angle\\mathrm{OAB} = 52^\\circ$일 때, 아래 삼각비의 표를 이용하여 $\\overline{\\mathrm{CD}} - \\overline{\\mathrm{AB}}$의 근삿값을 구하면? (단, $\\overline{\\mathrm{AB}} \\perp \\overline{\\mathrm{OD}}$, $\\overline{\\mathrm{CD}} \\perp \\overline{\\mathrm{OD}}$) (3점)<br><table border=\"1\" style=\"border-collapse:collapse; text-align:center;\"><tr><th>각도</th><th>사인($\\sin$)</th><th>코사인($\\cos$)</th><th>탄젠트($\\tan$)</th></tr><tr><td>$38^\\circ$</td><td>$0.6157$</td><td>$0.7880$</td><td>$0.7813$</td></tr><tr><td>$52^\\circ$</td><td>$0.7880$</td><td>$0.6157$</td><td>$1.2799$</td></tr></table>",
    "choices": [
      "$0.1656$",
      "$0.1723$",
      "$0.4919$",
      "$0.6642$",
      "$0.7880$"
    ],
    "answer": "①",
    "solution": "직각삼각형 $\\mathrm{OAB}$에서 $\\angle\\mathrm{OBA} = 90^\\circ$, $\\angle\\mathrm{OAB} = 52^\\circ$이므로 $\\angle\\mathrm{AOB} = 90^\\circ - 52^\\circ = 38^\\circ$이다.\n$\\overline{\\mathrm{OA}} = \\overline{\\mathrm{OD}} = 1$이므로 $\\overline{\\mathrm{AB}} = \\sin 38^\\circ\\approx 0.6157$, $\\overline{\\mathrm{CD}} = \\tan 38^\\circ\\approx 0.7813$이다.\n따라서 $\\overline{\\mathrm{CD}} - \\overline{\\mathrm{AB}}\\approx 0.7813 - 0.6157 = 0.1656$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_신흥중_2학기_중간_중3_유사2_plans/q06-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중심각 대신 ∠OAB=52°를 주어 여각 38°를 찾고 tan 38° - sin 38°를 계산하게 했다.",
    "primaryMethod": "여각 관계로 $\\angle\\mathrm{AOB}=38^\\circ$를 구하고 $\\overline{\\mathrm{CD}}=\\tan 38^\\circ$, $\\overline{\\mathrm{AB}}=\\sin 38^\\circ$를 읽는다.",
    "decisiveStep": "$0.7813 - 0.6157 = 0.1656$을 계산하는 단계",
    "crossConceptKeys": [
      "CC_COMPLEMENTARY_ANGLE"
    ],
    "conditionKeys": [
      "COND_UNIT_CIRCLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_신흥중_2학기_중간_중3_유사2/q06-problem.svg",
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
    "conceptClusterKey": "직각삼각형의 내심 각도 조건과 특수각 삼각비 식",
    "category": "특수각의 삼각비",
    "tags": [
      "내심",
      "직각삼각형",
      "특수각의 삼각비"
    ],
    "content": "$\\angle\\mathrm{C} = 90^\\circ$인 직각삼각형 $\\mathrm{ABC}$에서 점 $\\mathrm{I}$는 내심이고 $\\angle\\mathrm{AIC} = 120^\\circ$일 때, $\\sin A \\times \\cos B + \\tan A \\times \\tan B$의 값은? (4점)",
    "choices": [
      "$\\dfrac{3}{4}$",
      "$1$",
      "$\\dfrac{3+\\sqrt{3}}{4}$",
      "$\\dfrac{5}{4}$",
      "$\\dfrac{7}{4}$"
    ],
    "answer": "④",
    "solution": "점 $\\mathrm{I}$가 $\\triangle\\mathrm{ABC}$의 내심이므로 $\\angle\\mathrm{AIC} = 90^\\circ + \\dfrac{1}{2}\\angle\\mathrm{B} = 120^\\circ$에서 $\\angle\\mathrm{B} = 60^\\circ$이다.\n$\\angle\\mathrm{C} = 90^\\circ$이므로 $\\angle\\mathrm{A} = 30^\\circ$이다.\n따라서 $\\sin 30^\\circ = \\dfrac{1}{2}$, $\\cos 60^\\circ = \\dfrac{1}{2}$, $\\tan 30^\\circ = \\dfrac{\\sqrt{3}}{3}$, $\\tan 60^\\circ = \\sqrt{3}$이므로\n$\\sin A \\times \\cos B + \\tan A \\times \\tan B = \\dfrac{1}{2} \\times \\dfrac{1}{2} + \\dfrac{\\sqrt{3}}{3} \\times \\sqrt{3} = \\dfrac{1}{4} + 1 = \\dfrac{5}{4}$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_신흥중_2학기_중간_중3_유사2_plans/q07-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "∠BIC 대신 ∠AIC=120°를 주어 ∠B=60°, ∠A=30°를 유도하고 삼각비 혼합식을 구하게 했다.",
    "primaryMethod": "내심 각 공식 $\\angle\\mathrm{AIC}=90^\\circ+\\frac{1}{2}\\angle\\mathrm{B}$로 $\\angle\\mathrm{B}=60^\\circ, \\angle\\mathrm{A}=30^\\circ$를 구한다.",
    "decisiveStep": "$\\sin 30^\\circ\\cos 60^\\circ + \\tan 30^\\circ\\tan 60^\\circ = \\frac{1}{4}+1 = \\frac{5}{4}$를 계산하는 단계",
    "crossConceptKeys": [
      "CC_TRIANGLE_INCENTER"
    ],
    "conditionKeys": [
      "COND_RIGHT_TRIANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_신흥중_2학기_중간_중3_유사2/q07-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-057",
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
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "예각삼각형에서 수선을 내려 밑변 길이 역산하기",
    "category": "평면도형",
    "tags": [
      "삼각비의 활용",
      "수선",
      "피타고라스 정리"
    ],
    "content": "$\\angle\\mathrm{B}$가 예각인 $\\triangle\\mathrm{ABC}$에서 $\\overline{\\mathrm{AC}} = 15$, $\\overline{\\mathrm{AB}} = 13$이고 $\\sin C = \\dfrac{4}{5}$, $\\cos C = \\dfrac{3}{5}$일 때, $\\overline{\\mathrm{BC}}$의 길이는? (4점)",
    "choices": [
      "$11$",
      "$12$",
      "$13$",
      "$14$",
      "$15$"
    ],
    "answer": "④",
    "solution": "꼭짓점 $\\mathrm{A}$에서 변 $\\mathrm{BC}$에 내린 수선의 발을 $\\mathrm{H}$라 하면 $\\angle\\mathrm{B}$와 $\\angle\\mathrm{C}$가 모두 예각이므로 점 $\\mathrm{H}$는 변 $\\mathrm{BC}$ 위에 있다.\n직각삼각형 $\\mathrm{ACH}$에서\n$\\overline{\\mathrm{AH}} = \\overline{\\mathrm{AC}} \\sin C = 15 \\times \\dfrac{4}{5} = 12$, $\\overline{\\mathrm{CH}} = \\overline{\\mathrm{AC}} \\cos C = 15 \\times \\dfrac{3}{5} = 9$\n직각삼각형 $\\mathrm{ABH}$에서 피타고라스 정리에 의해\n$\\overline{\\mathrm{BH}} = \\sqrt{13^2 - 12^2} = \\sqrt{169 - 144} = \\sqrt{25} = 5$\n따라서 $\\overline{\\mathrm{BC}} = \\overline{\\mathrm{BH}} + \\overline{\\mathrm{CH}} = 5 + 9 = 14$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_신흥중_2학기_중간_중3_유사2_plans/q08-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "AB와 AC를 주고 밑변 BC의 길이를 역산하도록 주어진 값과 미지수를 전환했다.",
    "primaryMethod": "수선 $\\mathrm{AH}$를 내려 $\\overline{\\mathrm{AH}}=12, \\overline{\\mathrm{CH}}=9$를 구한 뒤 피타고라스 정리로 $\\overline{\\mathrm{BH}}=5$를 구한다.",
    "decisiveStep": "$\\overline{\\mathrm{BC}} = 5 + 9 = 14$를 구하는 단계",
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_ACUTE_ANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_신흥중_2학기_중간_중3_유사2/q08-problem.svg",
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
    "conceptClusterKey": "건물 양쪽 지점에서 올려다본 각을 이용한 높이 구하기",
    "category": "측정 문제",
    "tags": [
      "삼각비의 활용",
      "높이 측정",
      "반대편 시점"
    ],
    "content": "다음 그림과 같이 건물 $\\mathrm{AH}$를 사이에 두고 서로 반대편에 있는 두 지점 $\\mathrm{B}$, $\\mathrm{C}$에서 건물의 꼭대기 $\\mathrm{A}$지점을 올려다본 각의 크기가 각각 $30^\\circ$, $45^\\circ$이고, 두 지점 사이의 거리 $\\overline{\\mathrm{BC}} = 120\\,\\text{m}$일 때, 건물의 높이 $\\overline{\\mathrm{AH}}$는? (단, 지면은 수평이고 $\\mathrm{B}$, $\\mathrm{H}$, $\\mathrm{C}$는 일직선 위에 있다.) (5점)",
    "choices": [
      "$60(\\sqrt{3}-1)\\,\\text{m}$",
      "$120(\\sqrt{3}-1)\\,\\text{m}$",
      "$60\\sqrt{3}\\,\\text{m}$",
      "$120\\,\\text{m}$",
      "$60(\\sqrt{3}+1)\\,\\text{m}$"
    ],
    "answer": "①",
    "solution": "건물의 높이를 $\\overline{\\mathrm{AH}} = h\\,\\text{m}$라 하자.\n직각삼각형 $\\mathrm{ABH}$에서 $\\angle\\mathrm{B} = 30^\\circ$이므로 $\\overline{\\mathrm{BH}} = \\dfrac{h}{\\tan 30^\\circ} = \\sqrt{3}h$\n직각삼각형 $\\mathrm{ACH}$에서 $\\angle\\mathrm{C} = 45^\\circ$이므로 $\\overline{\\mathrm{CH}} = \\dfrac{h}{\\tan 45^\\circ} = h$\n점 $\\mathrm{H}$가 선분 $\\mathrm{BC}$ 위에 있으므로 $\\overline{\\mathrm{BC}} = \\overline{\\mathrm{BH}} + \\overline{\\mathrm{CH}} = (\\sqrt{3}+1)h = 120$이다.\n따라서 $h = \\dfrac{120}{\\sqrt{3}+1} = \\dfrac{120(\\sqrt{3}-1)}{3-1} = 60(\\sqrt{3}-1)\\,\\text{m}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_신흥중_2학기_중간_중3_유사2_plans/q09-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "같은 쪽 두 시점의 차 구조를 건물 양쪽 반대편 두 시점의 합 구조로 전환했다.",
    "primaryMethod": "$\\overline{\\mathrm{BH}}=\\sqrt{3}h$, $\\overline{\\mathrm{CH}}=h$의 합이 $120$임을 이용해 $h$를 유리화해 구한다.",
    "decisiveStep": "$(\\sqrt{3}+1)h = 120$에서 $h = 60(\\sqrt{3}-1)$을 구하는 단계",
    "crossConceptKeys": [
      "CC_RATIONALIZATION"
    ],
    "conditionKeys": [
      "COND_COLLINEAR_POINTS"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_신흥중_2학기_중간_중3_유사2/q09-problem.svg",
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
    "conceptClusterKey": "둔각 120° 삼각형의 각의 이등분선 길이",
    "category": "평면도형",
    "tags": [
      "삼각형의 넓이",
      "각의 이등분선",
      "120°"
    ],
    "content": "$\\overline{\\mathrm{AB}} = 8$, $\\overline{\\mathrm{AC}} = 24$이고 $\\angle\\mathrm{BAC} = 120^\\circ$인 $\\triangle\\mathrm{ABC}$에서 $\\angle\\mathrm{A}$의 이등분선이 변 $\\mathrm{BC}$와 만나는 점을 $\\mathrm{D}$라 할 때, $\\overline{\\mathrm{AD}}$의 길이는? (5점)",
    "choices": [
      "$12$",
      "$6\\sqrt{3}$",
      "$8$",
      "$4\\sqrt{3}$",
      "$6$"
    ],
    "answer": "⑤",
    "solution": "$\\overline{\\mathrm{AD}} = x$라 하면 $\\angle\\mathrm{BAD} = \\angle\\mathrm{CAD} = 60^\\circ$이다.\n$\\triangle\\mathrm{ABC} = \\triangle\\mathrm{ABD} + \\triangle\\mathrm{ACD}$이므로\n$\\dfrac{1}{2} \\times 8 \\times 24 \\times \\sin(180^\\circ - 120^\\circ) = \\dfrac{1}{2} \\times 8 \\times x \\times \\sin 60^\\circ + \\dfrac{1}{2} \\times 24 \\times x \\times \\sin 60^\\circ$\n양변을 $\\dfrac{1}{2} \\sin 60^\\circ$로 나누면 $8 \\times 24 = (8 + 24)x$, 즉 $192 = 32x$이므로 $x = 6$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_신흥중_2학기_중간_중3_유사2_plans/q10-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "끼인각을 60°에서 둔각 120°로 바꾸어 둔각삼각형 넓이 공식 sin(180°-120°)을 함께 쓰게 했다.",
    "primaryMethod": "전체 넓이를 $\\sin(180^\\circ-120^\\circ)$로 나타내고 두 부분 삼각형 넓이의 합과 등치시킨다.",
    "decisiveStep": "$192 = 32x$에서 $\\overline{\\mathrm{AD}} = 6$을 구하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_TRIANGLE_AREA"
    ],
    "conditionKeys": [
      "COND_ANGLE_BISECTOR"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_신흥중_2학기_중간_중3_유사2/q10-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-061",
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
    "conceptClusterKey": "중심을 둘러싼 8개 합동 마름모의 한 변의 길이 역산",
    "category": "평면도형",
    "tags": [
      "마름모의 넓이",
      "정팔각형 중심각"
    ],
    "content": "다음 그림과 같이 한 점을 중심으로 $8$개의 합동인 마름모가 빈틈없이 둘러싸여 이루어진 도형이 있다. 이 도형 전체의 넓이가 $128\\sqrt{2}\\,\\text{cm}^2$일 때, 마름모의 한 변의 길이는? (4점)",
    "choices": [
      "$4\\,\\text{cm}$",
      "$3\\sqrt{2}\\,\\text{cm}$",
      "$4\\sqrt{2}\\,\\text{cm}$",
      "$6\\,\\text{cm}$",
      "$8\\sqrt{2}\\,\\text{cm}$"
    ],
    "answer": "③",
    "solution": "한 점의 둘레 $360^\\circ$를 $8$개의 합동인 마름모가 빈틈없이 둘러싸고 있으므로 각 마름모의 중심 쪽 내각의 크기는 $\\dfrac{360^\\circ}{8} = 45^\\circ$이다.\n마름모의 한 변의 길이를 $a\\,\\text{cm}$라 하면 마름모 $1$개의 넓이는 $a^2 \\sin 45^\\circ = \\dfrac{\\sqrt{2}}{2}a^2$이다.\n도형 전체의 넓이는 $8 \\times \\dfrac{\\sqrt{2}}{2}a^2 = 4\\sqrt{2}a^2 = 128\\sqrt{2}$이므로 $a^2 = 32$, 즉 $a = 4\\sqrt{2}\\,\\text{cm}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_신흥중_2학기_중간_중3_유사2_plans/q11-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "6개 마름모의 넓이를 구하던 문제를 8개 마름모의 넓이에서 한 변 길이를 역산하게 바꾸었다.",
    "primaryMethod": "중심각 $45^\\circ$를 구해 전체 넓이 $4\\sqrt{2}a^2 = 128\\sqrt{2}$에서 $a$를 푼다.",
    "decisiveStep": "$a^2 = 32$에서 $a = 4\\sqrt{2}$를 구하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_QUAD_AREA"
    ],
    "conditionKeys": [
      "COND_CONGRUENT_RHOMBUS"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_신흥중_2학기_중간_중3_유사2/q11-problem.svg",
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
    "conceptClusterKey": "접은 종이테이프 삼각형의 넓이에서 폭 역산하기",
    "category": "평면도형",
    "tags": [
      "종이테이프 접기",
      "삼각형의 넓이",
      "역산"
    ],
    "content": "폭이 일정한 직사각형 모양의 종이테이프를 선분 $\\mathrm{AC}$를 접는 선으로 하여 오른쪽 부분을 접었다. 점 $A$, $C$는 각각 아랫변과 윗변 위에 있고 점 $B$는 접힌 윗변과 원래 아랫변의 교점이다. $\\angle\\mathrm{ABC} = 60^\\circ$이고 $\\triangle\\mathrm{ABC}$의 넓이가 $24\\sqrt{3}\\,\\text{cm}^2$일 때, 이 종이테이프의 폭은? (5점)",
    "choices": [
      "$4\\sqrt{2}\\,\\text{cm}$",
      "$6\\sqrt{2}\\,\\text{cm}$",
      "$4\\sqrt{6}\\,\\text{cm}$",
      "$6\\sqrt{3}\\,\\text{cm}$",
      "$8\\sqrt{3}\\,\\text{cm}$"
    ],
    "answer": "②",
    "solution": "접은 각과 엇각의 성질에 의해 $\\angle\\mathrm{BAC} = \\angle\\mathrm{BCA}$이므로 $\\triangle\\mathrm{ABC}$는 $\\overline{\\mathrm{AB}} = \\overline{\\mathrm{BC}}$인 이등변삼각형이다.\n이때 $\\angle\\mathrm{ABC} = 60^\\circ$이므로 $\\triangle\\mathrm{ABC}$는 정삼각형이다.\n한 변의 길이를 $a\\,\\text{cm}$라 하면 $\\triangle\\mathrm{ABC}$의 넓이는 $\\dfrac{1}{2}a^2 \\sin 60^\\circ = \\dfrac{\\sqrt{3}}{4}a^2 = 24\\sqrt{3}$이므로\n$a^2 = 96 \\implies a = 4\\sqrt{6}\\,\\text{cm}$\n종이테이프의 폭은 꼭짓점 $\\mathrm{C}$에서 변 $\\mathrm{AB}$에 내린 수선의 길이와 같으므로 $a \\sin 60^\\circ = 4\\sqrt{6} \\times \\dfrac{\\sqrt{3}}{2} = 6\\sqrt{2}\\,\\text{cm}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_신흥중_2학기_중간_중3_유사2_plans/q12-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "폭을 주고 넓이를 구하던 문제를 넓이와 각 60°를 주고 테이프 폭을 역산하게 했다.",
    "primaryMethod": "$\\triangle\\mathrm{ABC}$가 정삼각형임을 밝혀 한 변 $4\\sqrt{6}$을 구한 뒤 높이(폭) $a\\sin 60^\\circ$를 구한다.",
    "decisiveStep": "$\\frac{\\sqrt{3}}{4}a^2 = 24\\sqrt{3}$에서 $a=4\\sqrt{6}$, 폭 $6\\sqrt{2}$를 구하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_TRIANGLE_AREA"
    ],
    "conditionKeys": [
      "COND_PAPER_FOLDING"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_신흥중_2학기_중간_중3_유사2/q12-problem.svg",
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
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "원의 넓이 조건에서 현의 길이 역산하기",
    "category": "원의 중심과 현",
    "tags": [
      "원의 중심과 현",
      "피타고라스 정리"
    ],
    "content": "넓이가 $100\\pi\\,\\text{cm}^2$인 원 $\\mathrm{O}$에서 반지름 $\\overline{\\mathrm{OC}}$가 현 $\\overline{\\mathrm{AB}}$와 점 $\\mathrm{M}$에서 수직으로 만난다. $\\overline{\\mathrm{CM}} = 4\\,\\text{cm}$일 때, 현 $\\overline{\\mathrm{AB}}$의 길이는? (4점)",
    "choices": [
      "$8\\,\\text{cm}$",
      "$10\\,\\text{cm}$",
      "$12\\,\\text{cm}$",
      "$14\\,\\text{cm}$",
      "$16\\,\\text{cm}$"
    ],
    "answer": "⑤",
    "solution": "원 $\\mathrm{O}$의 반지름의 길이를 $r\\,\\text{cm}$라 하면 $\\pi r^2 = 100\\pi$이므로 $r = 10\\,\\text{cm}$이다.\n$\\overline{\\mathrm{OM}} = \\overline{\\mathrm{OC}} - \\overline{\\mathrm{CM}} = 10 - 4 = 6\\,\\text{cm}$이다.\n직각삼각형 $\\mathrm{OAM}$에서 $\\overline{\\mathrm{AM}} = \\sqrt{10^2 - 6^2} = \\sqrt{100 - 36} = \\sqrt{64} = 8\\,\\text{cm}$이다.\n원의 중심에서 현에 내린 수선은 그 현을 이등분하므로 $\\overline{\\mathrm{AB}} = 2\\overline{\\mathrm{AM}} = 16\\,\\text{cm}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_신흥중_2학기_중간_중3_유사2_plans/q13-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원의 넓이 100π를 먼저 주어 반지름 10을 찾고 현 AB의 길이를 역산하게 했다.",
    "primaryMethod": "반지름 $r=10$을 구한 뒤 $\\overline{\\mathrm{OM}}=6$과 피타고라스 정리로 $\\overline{\\mathrm{AM}}=8$을 구한다.",
    "decisiveStep": "$\\overline{\\mathrm{AB}} = 2 \\times 8 = 16\\,\\text{cm}$를 구하는 단계",
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_CHORD_PERP"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_신흥중_2학기_중간_중3_유사2/q13-problem.svg",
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
    "conceptClusterKey": "중심에서 같은 거리에 있는 두 현과 이등변삼각형 꼭지각",
    "category": "원의 중심과 현",
    "tags": [
      "원의 중심과 현",
      "이등변삼각형"
    ],
    "content": "원 $\\mathrm{O}$에 내접하는 $\\triangle\\mathrm{ABC}$에서 원의 중심 $\\mathrm{O}$로부터 두 변 $\\mathrm{AB}$, $\\mathrm{AC}$에 내린 수선의 발을 각각 $\\mathrm{M}$, $\\mathrm{N}$이라 하자. $\\overline{\\mathrm{OM}} = \\overline{\\mathrm{ON}} = 4$이고 $\\angle\\mathrm{ABC} = 58^\\circ$일 때, $\\angle\\mathrm{BAC}$의 크기는? (3점)",
    "choices": [
      "$52^\\circ$",
      "$58^\\circ$",
      "$62^\\circ$",
      "$64^\\circ$",
      "$68^\\circ$"
    ],
    "answer": "④",
    "solution": "한 원에서 원의 중심으로부터 같은 거리에 있는 두 현의 길이는 같으므로 $\\overline{\\mathrm{OM}} = \\overline{\\mathrm{ON}}$에서 $\\overline{\\mathrm{AB}} = \\overline{\\mathrm{AC}}$이다.\n$\\triangle\\mathrm{ABC}$는 $\\overline{\\mathrm{AB}} = \\overline{\\mathrm{AC}}$인 이등변삼각형이므로 $\\angle\\mathrm{ACB} = \\angle\\mathrm{ABC} = 58^\\circ$이다.\n따라서 $\\angle\\mathrm{BAC} = 180^\\circ - 2 \\times 58^\\circ = 64^\\circ$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_신흥중_2학기_중간_중3_유사2_plans/q14-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "꼭지각을 주고 밑각을 묻던 문제를 밑각 58°를 주고 꼭지각 ∠BAC를 구하게 바꿨다.",
    "primaryMethod": "$\\overline{\\mathrm{OM}}=\\overline{\\mathrm{ON}}$으로부터 $\\overline{\\mathrm{AB}}=\\overline{\\mathrm{AC}}$임을 이끌어 이등변삼각형 성질을 적용한다.",
    "decisiveStep": "$\\angle\\mathrm{BAC} = 180^\\circ - 116^\\circ = 64^\\circ$를 구하는 단계",
    "crossConceptKeys": [
      "CC_ISOSCELES_TRIANGLE"
    ],
    "conditionKeys": [
      "COND_EQUAL_CHORD_DIST"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_신흥중_2학기_중간_중3_유사2/q14-problem.svg",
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
    "conceptClusterKey": "원 접기에서 현의 길이로부터 원의 넓이 역산",
    "category": "원의 중심과 현",
    "tags": [
      "원 접기",
      "피타고라스 정리"
    ],
    "content": "다음 그림과 같이 원 $\\mathrm{O}$에서 현 $\\overline{\\mathrm{AB}}$를 접는 선으로 하여 짧은 호 $\\mathrm{AB}$가 원의 중심 $\\mathrm{O}$를 지나도록 접었더니 $\\overline{\\mathrm{AB}} = 10\\sqrt{3}\\,\\text{cm}$가 되었다. 이때 원 $\\mathrm{O}$의 넓이는? (4점)",
    "choices": [
      "$100\\pi\\,\\text{cm}^2$",
      "$90\\pi\\,\\text{cm}^2$",
      "$75\\pi\\,\\text{cm}^2$",
      "$60\\pi\\,\\text{cm}^2$",
      "$50\\pi\\,\\text{cm}^2$"
    ],
    "answer": "①",
    "solution": "원 $\\mathrm{O}$의 반지름의 길이를 $r\\,\\text{cm}$라 하고, 중심 $\\mathrm{O}$에서 현 $\\overline{\\mathrm{AB}}$에 내린 수선의 발을 $\\mathrm{M}$이라 하자.\n호 $\\mathrm{AB}$가 중심 $\\mathrm{O}$를 지나도록 접었으므로 $\\overline{\\mathrm{OM}} = \\dfrac{1}{2}r$이고, $\\overline{\\mathrm{AM}} = \\dfrac{1}{2}\\overline{\\mathrm{AB}} = 5\\sqrt{3}\\,\\text{cm}$이다.\n직각삼각형 $\\mathrm{OAM}$에서 피타고라스 정리에 의해\n$r^2 = \\left(\\dfrac{1}{2}r\\right)^2 + (5\\sqrt{3})^2 \\implies \\dfrac{3}{4}r^2 = 75 \\implies r^2 = 100$\n따라서 원 $\\mathrm{O}$의 넓이는 $\\pi r^2 = 100\\pi\\,\\text{cm}^2$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_신흥중_2학기_중간_중3_유사2_plans/q15-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반지름을 주고 현 길이를 구하던 문제를 현 길이 10√3에서 원의 넓이를 역산하게 했다.",
    "primaryMethod": "$\\overline{\\mathrm{OM}}=\\frac{1}{2}r$과 $\\overline{\\mathrm{AM}}=5\\sqrt{3}$으로 $r^2=100$을 구해 넓이 $100\\pi$를 얻는다.",
    "decisiveStep": "$\\frac{3}{4}r^2 = 75$에서 $r^2 = 100$을 구하는 단계",
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_CIRCLE_FOLD"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_신흥중_2학기_중간_중3_유사2/q15-problem.svg",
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
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "원에 내접하는 정삼각형의 둘레 역산",
    "category": "원의 중심과 현",
    "tags": [
      "내접 정삼각형",
      "현의 길이"
    ],
    "content": "넓이가 $48\\pi\\,\\text{cm}^2$인 원 $\\mathrm{O}$에 내접하는 $\\triangle\\mathrm{ABC}$에서 원의 중심 $\\mathrm{O}$로부터 세 변 $\\mathrm{AB}$, $\\mathrm{BC}$, $\\mathrm{CA}$에 내린 수선의 발을 각각 $\\mathrm{D}$, $\\mathrm{E}$, $\\mathrm{F}$라 하자. $\\overline{\\mathrm{OD}} = \\overline{\\mathrm{OE}} = \\overline{\\mathrm{OF}}$일 때, $\\triangle\\mathrm{ABC}$의 둘레의 길이는? (5점)",
    "choices": [
      "$18\\,\\text{cm}$",
      "$24\\,\\text{cm}$",
      "$16\\sqrt{3}\\,\\text{cm}$",
      "$18\\sqrt{3}\\,\\text{cm}$",
      "$36\\,\\text{cm}$"
    ],
    "answer": "⑤",
    "solution": "원 $\\mathrm{O}$의 반지름을 $r\\,\\text{cm}$라 하면 $\\pi r^2 = 48\\pi$이므로 $r = 4\\sqrt{3}\\,\\text{cm}$이다.\n$\\overline{\\mathrm{OD}} = \\overline{\\mathrm{OE}} = \\overline{\\mathrm{OF}}$이므로 $\\overline{\\mathrm{AB}} = \\overline{\\mathrm{BC}} = \\overline{\\mathrm{CA}}$가 되어 $\\triangle\\mathrm{ABC}$는 정삼각형이다.\n직각삼각형 $\\mathrm{OAD}$에서 $\\angle\\mathrm{OAD} = 30^\\circ$이므로 $\\overline{\\mathrm{AD}} = \\overline{\\mathrm{OA}} \\cos 30^\\circ = 4\\sqrt{3} \\times \\dfrac{\\sqrt{3}}{2} = 6\\,\\text{cm}$이다.\n따라서 한 변의 길이는 $\\overline{\\mathrm{AB}} = 2\\overline{\\mathrm{AD}} = 12\\,\\text{cm}$이고, $\\triangle\\mathrm{ABC}$의 둘레의 길이는 $3 \\times 12 = 36\\,\\text{cm}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_신흥중_2학기_중간_중3_유사2_plans/q16-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원 넓이 48π에서 정삼각형 한 변과 둘레를 역산하도록 문제 방향을 반전시켰다.",
    "primaryMethod": "반지름 $4\\sqrt{3}$과 $\\angle\\mathrm{OAD}=30^\\circ$를 이용해 $\\overline{\\mathrm{AD}}=6$, 한 변 $12$를 구한다.",
    "decisiveStep": "한 변의 길이 $12\\,\\text{cm}$에서 둘레 $36\\,\\text{cm}$를 구하는 단계",
    "crossConceptKeys": [
      "CC_EQUILATERAL_TRIANGLE"
    ],
    "conditionKeys": [
      "COND_EQUAL_CHORD_DIST"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_신흥중_2학기_중간_중3_유사2/q16-problem.svg",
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
    "conceptClusterKey": "원 밖의 한 점에서 그은 두 접선과 접점 삼각형의 둘레",
    "category": "원의 접선",
    "tags": [
      "원의 접선",
      "정삼각형"
    ],
    "content": "반지름의 길이가 $5\\,\\text{cm}$인 원 $\\mathrm{O}$ 밖의 한 점 $\\mathrm{P}$에서 원 $\\mathrm{O}$에 그은 두 접선의 접점을 각각 $\\mathrm{A}$, $\\mathrm{B}$라 하자. $\\angle\\mathrm{AOB} = 120^\\circ$일 때, $\\triangle\\mathrm{PAB}$의 둘레의 길이는? (3점)",
    "choices": [
      "$15\\,\\text{cm}$",
      "$10\\sqrt{3}\\,\\text{cm}$",
      "$12\\sqrt{3}\\,\\text{cm}$",
      "$15\\sqrt{3}\\,\\text{cm}$",
      "$30\\,\\text{cm}$"
    ],
    "answer": "④",
    "solution": "$\\overline{\\mathrm{PA}}, \\overline{\\mathrm{PB}}$가 원 $\\mathrm{O}$의 접선이므로 $\\angle\\mathrm{OAP} = \\angle\\mathrm{OBP} = 90^\\circ$이다.\n사각형 $\\mathrm{OAPB}$에서 $\\angle\\mathrm{APB} = 360^\\circ - (90^\\circ + 90^\\circ + 120^\\circ) = 60^\\circ$이다.\n직각삼각형 $\\mathrm{OAP}$에서 $\\angle\\mathrm{APO} = 30^\\circ$이므로 $\\overline{\\mathrm{PA}} = \\dfrac{\\overline{\\mathrm{OA}}}{\\tan 30^\\circ} = 5\\sqrt{3}\\,\\text{cm}$이다.\n$\\overline{\\mathrm{PA}} = \\overline{\\mathrm{PB}}$이고 $\\angle\\mathrm{APB} = 60^\\circ$이므로 $\\triangle\\mathrm{PAB}$는 정삼각형이다.\n따라서 $\\triangle\\mathrm{PAB}$의 둘레의 길이는 $3 \\times 5\\sqrt{3} = 15\\sqrt{3}\\,\\text{cm}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_신흥중_2학기_중간_중3_유사2_plans/q17-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중심각 120°와 반지름 5를 주고 △PAB의 둘레를 구하도록 목표를 전환했다.",
    "primaryMethod": "$\\angle\\mathrm{APB}=60^\\circ$와 $\\overline{\\mathrm{PA}}=\\overline{\\mathrm{PB}}=5\\sqrt{3}$을 구해 정삼각형 둘레를 구한다.",
    "decisiveStep": "$\\triangle\\mathrm{PAB}$가 정삼각형이므로 둘레 $3\\times 5\\sqrt{3}=15\\sqrt{3}\\,\\text{cm}$를 구하는 단계",
    "crossConceptKeys": [
      "CC_EQUILATERAL_TRIANGLE"
    ],
    "conditionKeys": [
      "COND_TANGENT_PERP"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_신흥중_2학기_중간_중3_유사2/q17-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-073",
    "problemTypeKey": null,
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "반원에 접하는 사다리꼴의 넓이 구하기",
    "category": "원의 접선",
    "tags": [
      "반원의 접선",
      "사다리꼴의 넓이"
    ],
    "content": "다음 그림과 같이 $\\overline{\\mathrm{AB}}$를 지름으로 하는 반원 $\\mathrm{O}$에 $\\overline{\\mathrm{AD}}$, $\\overline{\\mathrm{CD}}$, $\\overline{\\mathrm{BC}}$가 접하고 두 점 $\\mathrm{A}$, $\\mathrm{B}$는 접점이다. $\\overline{\\mathrm{AD}} = 4$, $\\overline{\\mathrm{BC}} = 9$일 때, 사다리꼴 $\\mathrm{ABCD}$의 넓이는? (5점)",
    "choices": [
      "$72$",
      "$78$",
      "$84$",
      "$96$",
      "$156$"
    ],
    "answer": "②",
    "solution": "반원 $\\mathrm{O}$와 $\\overline{\\mathrm{CD}}$의 접점을 $\\mathrm{E}$라 하면 접선의 길이가 같으므로 $\\overline{\\mathrm{DE}} = \\overline{\\mathrm{AD}} = 4$, $\\overline{\\mathrm{CE}} = \\overline{\\mathrm{BC}} = 9$이다.\n따라서 $\\overline{\\mathrm{CD}} = 4 + 9 = 13$이다.\n점 $\\mathrm{D}$에서 $\\overline{\\mathrm{BC}}$에 내린 수선의 발을 $\\mathrm{H}$라 하면 $\\overline{\\mathrm{CH}} = 9 - 4 = 5$이고, 직각삼각형 $\\mathrm{CDH}$에서\n$\\overline{\\mathrm{DH}} = \\sqrt{13^2 - 5^2} = \\sqrt{169 - 25} = \\sqrt{144} = 12$\n$\\overline{\\mathrm{AB}} = \\overline{\\mathrm{DH}} = 12$이므로 사다리꼴 $\\mathrm{ABCD}$의 넓이는\n$\\dfrac{1}{2} \\times (4 + 9) \\times 12 = 78$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_신흥중_2학기_중간_중3_유사2_plans/q18-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "AD, CD를 주던 문항을 AD, BC를 주고 사다리꼴 넓이를 구하는 문항으로 발전시켰다.",
    "primaryMethod": "$\\overline{\\mathrm{CD}}=4+9=13$과 수선으로 높이 $\\overline{\\mathrm{AB}}=12$를 구한 뒤 사다리꼴 넓이를 계산한다.",
    "decisiveStep": "$\\overline{\\mathrm{AB}}=12$에서 넓이 $\\frac{1}{2}(4+9)\\times 12 = 78$을 구하는 단계",
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_TANGENT_EQUAL"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_신흥중_2학기_중간_중3_유사2/q18-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-072",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_LENGTH"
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
    "conceptClusterKey": "외접 접선과 삼각형 둘레를 이용한 두 선분 길이 차",
    "category": "원의 접선",
    "tags": [
      "원의 접선",
      "삼각형의 둘레"
    ],
    "content": "다음 그림에서 $\\overline{\\mathrm{PA}}$, $\\overline{\\mathrm{PB}}$, $\\overline{\\mathrm{CE}}$는 원 $\\mathrm{O}$의 접선이고, 세 점 $\\mathrm{A}$, $\\mathrm{B}$, $\\mathrm{D}$는 각각의 접점이다. 점 $C$는 선분 $PA$ 위에, 점 $E$는 선분 $PB$ 위에 있다. $\\overline{\\mathrm{PA}} = 15$, $\\overline{\\mathrm{PC}} = 9$, $\\overline{\\mathrm{PE}} = 11$일 때, $\\overline{\\mathrm{CE}} - \\overline{\\mathrm{AC}}$의 값은? (4점)",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "③",
    "solution": "접선의 성질에 의해 $\\overline{\\mathrm{CA}} = \\overline{\\mathrm{CD}}$, $\\overline{\\mathrm{EB}} = \\overline{\\mathrm{ED}}$이므로 $\\triangle\\mathrm{PCE}$의 둘레의 길이는\n$\\overline{\\mathrm{PC}} + \\overline{\\mathrm{CE}} + \\overline{\\mathrm{PE}} = \\overline{\\mathrm{PA}} + \\overline{\\mathrm{PB}} = 2\\overline{\\mathrm{PA}} = 30$\n따라서 $\\overline{\\mathrm{CE}} = 30 - (9 + 11) = 10$이다.\n또한 $\\overline{\\mathrm{AC}} = \\overline{\\mathrm{PA}} - \\overline{\\mathrm{PC}} = 15 - 9 = 6$이므로\n$\\overline{\\mathrm{CE}} - \\overline{\\mathrm{AC}} = 10 - 6 = 4$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_신흥중_2학기_중간_중3_유사2_plans/q19-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "둘레 성질 2PA로 CE를 역산하고 AC와 비교하게 했다.",
    "primaryMethod": "$\\triangle\\mathrm{PCE}$의 둘레가 $2\\overline{\\mathrm{PA}}=30$임을 이용해 $\\overline{\\mathrm{CE}}=10$을 구한다.",
    "decisiveStep": "$\\overline{\\mathrm{CE}}=10$, $\\overline{\\mathrm{AC}}=6$에서 $10-6=4$를 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_TANGENT_EQUAL"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_신흥중_2학기_중간_중3_유사2/q19-problem.svg",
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
    "conceptClusterKey": "원에 외접하는 사각형에서 대변 합 성질로 한 변 역산",
    "category": "원의 접선",
    "tags": [
      "원에 외접하는 사각형",
      "피타고라스 정리"
    ],
    "content": "다음 그림과 같이 $\\square\\mathrm{ABCD}$는 원 $\\mathrm{O}$에 외접한다. $\\angle\\mathrm{C} = 90^\\circ$, $\\overline{\\mathrm{AB}} = 11\\,\\text{cm}$, $\\overline{\\mathrm{BC}} = 12\\,\\text{cm}$, $\\overline{\\mathrm{BD}} = 13\\,\\text{cm}$일 때, $\\overline{\\mathrm{AD}}$의 길이는? (4점)",
    "choices": [
      "$2\\,\\text{cm}$",
      "$3\\,\\text{cm}$",
      "$4\\,\\text{cm}$",
      "$5\\,\\text{cm}$",
      "$6\\,\\text{cm}$"
    ],
    "answer": "③",
    "solution": "직각삼각형 $\\mathrm{BCD}$에서 $\\angle\\mathrm{C} = 90^\\circ$이므로 피타고라스 정리에 의해\n$\\overline{\\mathrm{CD}} = \\sqrt{13^2 - 12^2} = \\sqrt{169 - 144} = \\sqrt{25} = 5\\,\\text{cm}$\n$\\square\\mathrm{ABCD}$가 원 $\\mathrm{O}$에 외접하므로 두 쌍의 대변의 길이의 합이 같다.\n$\\overline{\\mathrm{AB}} + \\overline{\\mathrm{CD}} = \\overline{\\mathrm{AD}} + \\overline{\\mathrm{BC}}$에서 $11 + 5 = \\overline{\\mathrm{AD}} + 12$이므로 $\\overline{\\mathrm{AD}} = 4\\,\\text{cm}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_신흥중_2학기_중간_중3_유사2_plans/q20-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "5-12-13 직각삼각형과 대변의 합 성질을 결합해 AD를 역산하게 했다.",
    "primaryMethod": "피타고라스 정리로 $\\overline{\\mathrm{CD}}=5$를 구한 뒤 외접사각형 대변 합 성질에 대입한다.",
    "decisiveStep": "$11 + 5 = \\overline{\\mathrm{AD}} + 12$에서 $\\overline{\\mathrm{AD}} = 4\\,\\text{cm}$를 구하는 단계",
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_CIRCUMSCRIBED_QUAD"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_신흥중_2학기_중간_중3_유사2/q20-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-071",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_LENGTH"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "서술형 1",
    "sourceOrdinal": 21,
    "points": 5,
    "score": 5,
    "questionType": "서술형",
    "layoutTag": "single",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "사선 거리와 올려다본 각을 이용한 탑의 높이와 수평거리의 합",
    "category": "측정 문제",
    "tags": [
      "서술형",
      "삼각비의 표",
      "높이와 거리"
    ],
    "content": "【서술형 1】 지면 위의 한 지점 $\\mathrm{A}$에서 탑의 꼭대기 $\\mathrm{B}$까지의 직선 거리가 $50\\,\\text{m}$이고, $\\mathrm{A}$지점에서 $\\mathrm{B}$지점을 올려다본 각의 크기가 $36^\\circ$이다. 탑의 높이와 $\\mathrm{A}$지점에서 탑 밑동까지의 수평 거리의 합을 구하시오. (5점)<br>(단, 지면은 수평이고 $\\sin 36^\\circ = 0.5878$, $\\cos 36^\\circ = 0.8090$, $\\tan 36^\\circ = 0.7265$로 계산한다.)",
    "choices": [],
    "answer": "$69.84\\,\\text{m}$",
    "solution": "탑 밑동을 $\\mathrm{H}$라 하면 $\\triangle\\mathrm{ABH}$는 $\\angle\\mathrm{H} = 90^\\circ$인 직각삼각형이고 빗변의 길이가 $\\overline{\\mathrm{AB}} = 50\\,\\text{m}$이다.\n탑의 높이 $\\overline{\\mathrm{BH}} = 50 \\sin 36^\\circ = 50 \\times 0.5878 = 29.39\\,\\text{m}$\n수평 거리 $\\overline{\\mathrm{AH}} = 50 \\cos 36^\\circ = 50 \\times 0.8090 = 40.45\\,\\text{m}$\n따라서 구하는 합은 $29.39 + 40.45 = 69.84\\,\\text{m}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_신흥중_2학기_중간_중3_유사2_plans/q21-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "수평거리+tan 대신 빗변 거리 50m를 주어 sin과 cos을 함께 활용하게 했다.",
    "primaryMethod": "빗변 $50\\,\\text{m}$에 $\\sin 36^\\circ$와 $\\cos 36^\\circ$를 각각 곱해 높이와 수평거리를 구해 더한다.",
    "decisiveStep": "$29.39 + 40.45 = 69.84\\,\\text{m}$를 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RIGHT_TRIANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_신흥중_2학기_중간_중3_유사2/q21-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-064",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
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
    "layoutTag": "single",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "정사각형 1:2 내분점 삼각형에서 코사인 값 구하기",
    "category": "평면도형",
    "tags": [
      "서술형",
      "정사각형",
      "삼각비와 넓이"
    ],
    "content": "【서술형 2】 한 변의 길이가 $6$인 정사각형 $\\mathrm{ABCD}$의 두 변 $\\mathrm{AD}$, $\\mathrm{CD}$ 위의 점 $\\mathrm{M}$, $\\mathrm{N}$이 각각 $\\overline{\\mathrm{AM}} : \\overline{\\mathrm{MD}} = 1 : 2$, $\\overline{\\mathrm{CN}} : \\overline{\\mathrm{ND}} = 1 : 2$를 만족한다. $\\angle\\mathrm{MBN} = x^\\circ$라 할 때, $\\cos x^\\circ$의 값을 구하시오. (7점)",
    "choices": [],
    "answer": "$\\dfrac{3}{5}$",
    "solution": "$\\overline{\\mathrm{AM}} = \\overline{\\mathrm{CN}} = 2$, $\\overline{\\mathrm{MD}} = \\overline{\\mathrm{ND}} = 4$이다.\n직각삼각형 $\\mathrm{ABM}$과 $\\mathrm{CBN}$에서 $\\overline{\\mathrm{BM}} = \\overline{\\mathrm{BN}} = \\sqrt{6^2 + 2^2} = \\sqrt{40} = 2\\sqrt{10}$이다.\n$\\triangle\\mathrm{BMN}$의 넓이는 정사각형에서 세 직각삼각형의 넓이를 빼서 구할 수 있다.\n$\\triangle\\mathrm{BMN} = 6^2 - \\dfrac{1}{2}(6\\times 2) - \\dfrac{1}{2}(6\\times 2) - \\dfrac{1}{2}(4\\times 4) = 36 - 6 - 6 - 8 = 16$\n한편 $\\triangle\\mathrm{BMN} = \\dfrac{1}{2} \\times \\overline{\\mathrm{BM}} \\times \\overline{\\mathrm{BN}} \\times \\sin x^\\circ = \\dfrac{1}{2} \\times 2\\sqrt{10} \\times 2\\sqrt{10} \\times \\sin x^\\circ = 20\\sin x^\\circ$이다.\n$20\\sin x^\\circ = 16$에서 $\\sin x^\\circ = \\dfrac{4}{5}$이고, $x^\\circ$는 예각이므로 $\\cos x^\\circ = \\sqrt{1 - \\left(\\dfrac{4}{5}\\right)^2} = \\dfrac{3}{5}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_신흥중_2학기_중간_중3_유사2_plans/q22-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중점 대신 1:2 비율 점으로 바꾸고 목표를 sin x°에서 cos x°로 전환했다.",
    "primaryMethod": "여사건 넓이로 $\\triangle\\mathrm{BMN}=16$을 구하고 $\\frac{1}{2}\\overline{\\mathrm{BM}}\\cdot\\overline{\\mathrm{BN}}\\sin x^\\circ$와 등치해 $\\sin x^\\circ=\\frac{4}{5}$를 얻은 뒤 $\\cos x^\\circ$를 구한다.",
    "decisiveStep": "$20\\sin x^\\circ = 16 \\implies \\sin x^\\circ = \\frac{4}{5} \\implies \\cos x^\\circ = \\frac{3}{5}$을 구하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_TRIANGLE_AREA",
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_ACUTE_ANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_신흥중_2학기_중간_중3_유사2/q22-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-055",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_BASIC_RELATION"
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "서술형 3",
    "sourceOrdinal": 23,
    "points": 8,
    "score": 8,
    "questionType": "서술형",
    "layoutTag": "single",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "직각삼각형 내접원 반지름으로부터 변과 내심 거리 곱 구하기",
    "category": "원의 접선",
    "tags": [
      "서술형",
      "직각삼각형 내접원",
      "피타고라스 정리"
    ],
    "content": "【서술형 3】 다음 그림에서 원 $\\mathrm{O}$는 $\\angle\\mathrm{A} = 90^\\circ$인 직각삼각형 $\\mathrm{ABC}$의 내접원이고 세 점 $\\mathrm{D}$, $\\mathrm{E}$, $\\mathrm{F}$는 각각 변 $AB$, $BC$, $CA$ 위의 접점이다. 원 $\\mathrm{O}$의 반지름의 길이가 $3\\,\\text{cm}$이고 $\\overline{\\mathrm{AC}} = 12\\,\\text{cm}$일 때, $\\overline{\\mathrm{OB}} \\times \\overline{\\mathrm{OC}}$의 값을 구하시오. (8점)",
    "choices": [],
    "answer": "$45\\sqrt{2}\\,\\text{cm}^2$",
    "solution": "$\\angle\\mathrm{A} = 90^\\circ$이고 내접원의 반지름이 $3\\,\\text{cm}$이므로 $\\overline{\\mathrm{AD}} = \\overline{\\mathrm{AF}} = 3\\,\\text{cm}$이다.\n$\\overline{\\mathrm{CE}} = \\overline{\\mathrm{CF}} = 12 - 3 = 9\\,\\text{cm}$이다.\n$\\overline{\\mathrm{AB}} = c\\,\\text{cm}$라 하면 $\\overline{\\mathrm{BD}} = \\overline{\\mathrm{BE}} = c - 3$이므로 $\\overline{\\mathrm{BC}} = (c - 3) + 9 = c + 6$이다.\n직각삼각형 $\\mathrm{ABC}$에서 피타고라스 정리에 의해\n$(c + 6)^2 = c^2 + 12^2 \\implies c^2 + 12c + 36 = c^2 + 144 \\implies 12c = 108 \\implies c = 9\\,\\text{cm}$\n따라서 $\\overline{\\mathrm{BD}} = 9 - 3 = 6\\,\\text{cm}$이다.\n직각삼각형 $\\mathrm{ODB}$에서 $\\overline{\\mathrm{OB}} = \\sqrt{6^2 + 3^2} = \\sqrt{45} = 3\\sqrt{5}\\,\\text{cm}$이고,\n직각삼각형 $\\mathrm{OFC}$에서 $\\overline{\\mathrm{OC}} = \\sqrt{9^2 + 3^2} = \\sqrt{90} = 3\\sqrt{10}\\,\\text{cm}$이다.\n그러므로 $\\overline{\\mathrm{OB}} \\times \\overline{\\mathrm{OC}} = 3\\sqrt{5} \\times 3\\sqrt{10} = 9\\sqrt{50} = 45\\sqrt{2}\\,\\text{cm}^2$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_신흥중_2학기_중간_중3_유사2_plans/q23-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 변 대신 내접원 반지름과 한 변만 주어 나머지 변 AB를 방정식으로 역산하고 OB×OC를 구하게 했다.",
    "primaryMethod": "접선 길이 합 $\\overline{\\mathrm{BC}}=c+6$으로 방정식 $(c+6)^2=c^2+12^2$을 풀어 $c=9$를 구한 뒤 $\\overline{\\mathrm{OB}}, \\overline{\\mathrm{OC}}$를 계산한다.",
    "decisiveStep": "$c = 9\\,\\text{cm}$를 구해 $\\overline{\\mathrm{OB}}=3\\sqrt{5}, \\overline{\\mathrm{OC}}=3\\sqrt{10}$의 곱 $45\\sqrt{2}$를 구하는 단계",
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_RIGHT_TRIANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_신흥중_2학기_중간_중3_유사2/q23-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-072",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_LENGTH"
  }
];
