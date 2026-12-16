window.examTitle = "21_연향중_2학기_중간_중3_유사2";
window.examDisplayTitle = "2021 연향중 2학기 중간고사 중3 수학 유사2";
window.examMeta = {
  "stem": "21_연향중_2학기_중간_중3_유사2",
  "sourceArchiveFile": "original/middle/m3/2mid/21_연향중_2학기_중간_중3_수학.js",
  "examFolder": "2mid",
  "grade": "중3",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 21,
  "totalScore": 100.0,
  "ans_seq": [
    5,
    3,
    1,
    3,
    1,
    3,
    4,
    3,
    1,
    5,
    5,
    2,
    1,
    2,
    2,
    4,
    4,
    2
  ]
};
window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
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
    "conceptClusterKey": "지름에 대한 원주각 직각삼각형에서 두 삼각비의 합",
    "category": "삼각비",
    "tags": [
      "원주각",
      "지름",
      "삼각비"
    ],
    "content": "다음 그림에서 $\\overline{\\mathrm{AB}}$는 반지름의 길이가 $10$인 원 $\\mathrm{O}$의 지름이고 점 $\\mathrm{C}$는 원 위의 점이다. $\\overline{\\mathrm{BC}} = 12$일 때, $\\sin B + \\tan A$의 값은? (4점)",
    "choices": [
      "$\\dfrac{27}{20}$",
      "$\\dfrac{7}{5}$",
      "$\\dfrac{29}{20}$",
      "$\\dfrac{3}{2}$",
      "$\\dfrac{31}{20}$"
    ],
    "answer": "⑤",
    "solution": "원 $\\mathrm{O}$의 지름이 $\\overline{\\mathrm{AB}}$이므로 $\\overline{\\mathrm{AB}} = 2 \\times 10 = 20$이고 $\\angle\\mathrm{ACB} = 90^\\circ$이다.\n피타고라스 정리에 의해 $\\overline{\\mathrm{AC}} = \\sqrt{20^2 - 12^2} = \\sqrt{400 - 144} = \\sqrt{256} = 16$이다.\n$\\sin B = \\dfrac{\\overline{\\mathrm{AC}}}{\\overline{\\mathrm{AB}}} = \\dfrac{16}{20} = \\dfrac{4}{5}$, $\\tan A = \\dfrac{\\overline{\\mathrm{BC}}}{\\overline{\\mathrm{AC}}} = \\dfrac{12}{16} = \\dfrac{3}{4}$이므로\n$\\sin B + \\tan A = \\dfrac{4}{5} + \\dfrac{3}{4} = \\dfrac{31}{20}$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_연향중_2학기_중간_중3_유사2_plans/q01-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단일 삼각비 대신 두 각의 삼각비 합 sin B + tan A를 구하게 했다.",
    "primaryMethod": "지름에 대한 원주각이 $90^\\circ$임을 이용해 $\\overline{\\mathrm{AC}}=16$을 구하고 두 삼각비를 더한다.",
    "decisiveStep": "$\\frac{4}{5} + \\frac{3}{4} = \\frac{31}{20}$을 계산하는 단계",
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_DIAMETER_ANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_연향중_2학기_중간_중3_유사2/q01-problem.svg",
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
    "conceptClusterKey": "사분원에서 여각 관계를 이용한 삼각비 선분 길이 연산",
    "category": "삼각비",
    "tags": [
      "사분원",
      "삼각비의 값"
    ],
    "content": "다음 그림과 같이 점 $\\mathrm{O}$를 중심으로 하고 반지름의 길이가 $1$인 사분원에서 점 $A$는 호 위에 있고 점 $B$는 반지름 $OD$ 위에 있다. 점 $C$는 반직선 $OA$ 위에 있다. $\\sin 28^\\circ\\approx 0.4695$, $\\cos 28^\\circ\\approx 0.8829$, $\\tan 28^\\circ\\approx 0.5317$일 때, $\\angle\\mathrm{OAB} = 62^\\circ$인 사분원의 선분 길이에 대하여 $\\overline{\\mathrm{CD}} + \\overline{\\mathrm{OB}} - \\overline{\\mathrm{AB}}$의 근삿값은? (단, $\\overline{\\mathrm{AB}} \\perp \\overline{\\mathrm{OD}}$, $\\overline{\\mathrm{CD}} \\perp \\overline{\\mathrm{OD}}$) (4점)",
    "choices": [
      "$0.1188$",
      "$0.8829$",
      "$0.9451$",
      "$0.9550$",
      "$1.0695$"
    ],
    "answer": "③",
    "solution": "직각삼각형 $\\mathrm{OAB}$에서 $\\angle\\mathrm{OBA} = 90^\\circ$, $\\angle\\mathrm{OAB} = 62^\\circ$이므로 $\\angle\\mathrm{AOB} = 90^\\circ - 62^\\circ = 28^\\circ$이다.\n$\\overline{\\mathrm{OA}} = \\overline{\\mathrm{OD}} = 1$이므로 $\\overline{\\mathrm{AB}} = \\sin 28^\\circ\\approx 0.4695$, $\\overline{\\mathrm{OB}} = \\cos 28^\\circ\\approx 0.8829$, $\\overline{\\mathrm{CD}} = \\tan 28^\\circ\\approx 0.5317$이다.\n따라서 $\\overline{\\mathrm{CD}} + \\overline{\\mathrm{OB}} - \\overline{\\mathrm{AB}}\\approx 0.5317 + 0.8829 - 0.4695\\approx 0.9451$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_연향중_2학기_중간_중3_유사2_plans/q02-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "여각 62°를 통해 중심각 28°를 찾고 세 선분 길이의 가감을 계산하게 했다.",
    "primaryMethod": "여각 관계로 $\\angle\\mathrm{AOB}=28^\\circ$를 구한 뒤 사인·코사인·탄젠트 선분 길이를 대응시킨다.",
    "decisiveStep": "$0.5317 + 0.8829 - 0.4695 = 0.9451$을 계산하는 단계",
    "crossConceptKeys": [
      "CC_COMPLEMENTARY_ANGLE"
    ],
    "conditionKeys": [
      "COND_UNIT_CIRCLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_연향중_2학기_중간_중3_유사2/q02-problem.svg",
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
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "변의 길이 비율 조건으로부터 특수각 삼각비 식 구하기",
    "category": "삼각비",
    "tags": [
      "피타고라스 정리",
      "삼각비"
    ],
    "content": "$\\triangle\\mathrm{ABC}$에서 세 변 $\\overline{\\mathrm{AB}}$, $\\overline{\\mathrm{BC}}$, $\\overline{\\mathrm{AC}}$의 길이를 각각 $c$, $a$, $b$라 할 때, $a^2 + b^2 = c^2$이고 $b = \\sqrt{3}a$가 성립한다. 이때 $\\sin B \\times \\cos A + \\tan A \\times \\tan B$의 값은? (5점)",
    "choices": [
      "$\\dfrac{7}{4}$",
      "$\\dfrac{5}{4}$",
      "$1$",
      "$\\dfrac{\\sqrt{3}}{2}$",
      "$\\dfrac{3}{4}$"
    ],
    "answer": "①",
    "solution": "$a^2 + b^2 = c^2$이므로 $\\angle\\mathrm{C} = 90^\\circ$이고, $b = \\sqrt{3}a$이므로 $c^2 = a^2 + 3a^2 = 4a^2$, 즉 $c = 2a$이다.\n$\\sin B = \\dfrac{b}{c} = \\dfrac{\\sqrt{3}}{2}$, $\\cos A = \\dfrac{b}{c} = \\dfrac{\\sqrt{3}}{2}$, $\\tan A = \\dfrac{a}{b} = \\dfrac{1}{\\sqrt{3}}$, $\\tan B = \\dfrac{b}{a} = \\sqrt{3}$이므로\n$\\sin B \\times \\cos A + \\tan A \\times \\tan B = \\dfrac{\\sqrt{3}}{2} \\times \\dfrac{\\sqrt{3}}{2} + \\dfrac{1}{\\sqrt{3}} \\times \\sqrt{3} = \\dfrac{3}{4} + 1 = \\dfrac{7}{4}$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "1:√3:2 비율에서 두 예각 A, B의 삼각비 곱의 합을 계산하게 했다.",
    "primaryMethod": "$c=2a$를 구한 뒤 각 $A, B$에 대한 대변·밑변을 구분해 삼각비 식에 대입한다.",
    "decisiveStep": "$\\frac{3}{4} + 1 = \\frac{7}{4}$을 계산하는 단계",
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_RIGHT_TRIANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-057",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_SPECIAL_ANGLE"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 4.5,
    "score": 4.5,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "0°와 90° 및 특수각 삼각비 식의 참거짓 판별",
    "category": "삼각비",
    "tags": [
      "특수각의 삼각비",
      "0°와 90°"
    ],
    "content": "&lt;보기&gt;에서 옳은 것만을 있는 대로 고른 것은? (4.5점)<br><div style=\"border:1px solid #000; padding:8px; margin:6px 0;\"><strong>&lt;보기&gt;</strong><br>ㄱ. $\\sin 90^\\circ \\times \\cos 0^\\circ - \\sin 0^\\circ = 1$<br>ㄴ. $\\tan 30^\\circ \\times \\tan 60^\\circ + \\cos 90^\\circ = 1$<br>ㄷ. $\\sin 45^\\circ + \\cos 45^\\circ = 1$<br>ㄹ. $\\tan 0^\\circ \\times \\sin 60^\\circ + \\cos 60^\\circ = \\dfrac{1}{2}$</div>",
    "choices": [
      "ㄱ, ㄴ",
      "ㄱ, ㄹ",
      "ㄱ, ㄴ, ㄹ",
      "ㄴ, ㄷ, ㄹ",
      "ㄱ, ㄴ, ㄷ, ㄹ"
    ],
    "answer": "③",
    "solution": "ㄱ. $1 \\times 1 - 0 = 1$ (참)\nㄴ. $\\dfrac{\\sqrt{3}}{3} \\times \\sqrt{3} + 0 = 1$ (참)\nㄷ. $\\dfrac{\\sqrt{2}}{2} + \\dfrac{\\sqrt{2}}{2} = \\sqrt{2} \\neq 1$ (거짓)\nㄹ. $0 \\times \\dfrac{\\sqrt{3}}{2} + \\dfrac{1}{2} = \\dfrac{1}{2}$ (참)\n따라서 옳은 것은 ㄱ, ㄴ, ㄹ이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정답 2개 형식을 <보기> 판별형으로 전환하고 0°·90°를 포함한 4개 명제를 검산하게 했다.",
    "primaryMethod": "각 보기에 $0^\\circ, 30^\\circ, 45^\\circ, 60^\\circ, 90^\\circ$의 삼각비 값을 대입해 참거짓을 판별한다.",
    "decisiveStep": "ㄷ이 $\\sqrt{2}$로 거짓이고 ㄱ, ㄴ, ㄹ이 참임을 고르는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-058",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_SPECIAL_ANGLE"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 4.5,
    "score": 4.5,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "사분원에서 각이 0°에 가까워질 때 삼각비 값의 변화",
    "category": "삼각비",
    "tags": [
      "사분원",
      "삼각비의 대소 변화"
    ],
    "content": "반지름이 $1$인 사분원의 호 위에서 점 $P$가 움직인다. $\\angle POA=x$, $\\angle POB=y$라 할 때, 예각 $x$의 크기가 $0^\\circ$에 한없이 가까워지면 다음 중 옳지 않은 것은? (4.5점)",
    "choices": [
      "$\\sin x$의 값은 점점 커져서 $1$에 가까워진다.",
      "$\\cos x$의 값은 점점 커져서 $1$에 가까워진다.",
      "$\\tan x$의 값은 점점 작아져서 $0$에 가까워진다.",
      "$\\angle y$의 크기는 $90^\\circ$에 가까워진다.",
      "$\\sin y$의 값은 점점 커져서 $1$에 가까워진다."
    ],
    "answer": "①",
    "solution": "$\\angle x$의 크기가 $0^\\circ$에 가까워지면 $\\sin x$의 값은 점점 작아져서 $0$에 가까워지고, $\\cos x$의 값은 점점 커져서 $1$에 가까워지며, $\\tan x$의 값은 점점 작아져서 $0$에 가까워진다.\n또한 $\\angle y = 90^\\circ - \\angle x$이므로 $\\angle y$는 $90^\\circ$에 가까워지고 $\\sin y$는 $1$에 가까워진다.\n따라서 옳지 않은 것은 $\\sin x$의 값이 $1$에 가까워진다는 설명이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_연향중_2학기_중간_중3_유사2_plans/q05-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각이 90°로 가는 방향을 0°로 가는 방향으로 반전해 증감 판단을 새로 묻는다.",
    "primaryMethod": "$x \\to 0^\\circ$일 때 $\\sin x \\to 0$, $\\cos x \\to 1$, $\\tan x \\to 0$임을 대조한다.",
    "decisiveStep": "$\\sin x$가 $1$이 아니라 $0$에 가까워짐을 짚어내는 단계",
    "crossConceptKeys": [
      "CC_COMPLEMENTARY_ANGLE"
    ],
    "conditionKeys": [
      "COND_UNIT_CIRCLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_연향중_2학기_중간_중3_유사2/q05-problem.svg",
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
    "points": 4.5,
    "score": 4.5,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "사분원과 삼각비의 표를 이용한 두 선분 길이의 합",
    "category": "삼각비",
    "tags": [
      "사분원",
      "삼각비의 표"
    ],
    "content": "다음 그림과 같이 점 $\\mathrm{O}$를 중심으로 하고 반지름의 길이가 $1$인 사분원에서 점 $A$는 호 위에 있고 점 $B$는 반지름 $OD$ 위에 있다. 점 $C$는 반직선 $OA$ 위에 있다. $\\angle\\mathrm{AOB} = 37^\\circ$일 때, 아래 삼각비의 표를 이용하여 $\\overline{\\mathrm{BD}} + \\overline{\\mathrm{CD}}$의 근삿값을 구하면? (단, $\\overline{\\mathrm{AB}} \\perp \\overline{\\mathrm{OD}}$, $\\overline{\\mathrm{CD}} \\perp \\overline{\\mathrm{OD}}$) (4.5점)<br><table border=\"1\" style=\"border-collapse:collapse; text-align:center;\"><tr><th>각도</th><th>사인($\\sin$)</th><th>코사인($\\cos$)</th><th>탄젠트($\\tan$)</th></tr><tr><td>$37^\\circ$</td><td>$0.6018$</td><td>$0.7986$</td><td>$0.7536$</td></tr><tr><td>$38^\\circ$</td><td>$0.6157$</td><td>$0.7880$</td><td>$0.7813$</td></tr><tr><td>$39^\\circ$</td><td>$0.6293$</td><td>$0.7771$</td><td>$0.8098$</td></tr></table>",
    "choices": [
      "$0.5522$",
      "$0.7536$",
      "$0.9550$",
      "$0.9693$",
      "$1.5522$"
    ],
    "answer": "③",
    "solution": "$\\overline{\\mathrm{OA}} = \\overline{\\mathrm{OD}} = 1$이므로 $\\overline{\\mathrm{OB}} = \\cos 37^\\circ\\approx 0.7986$이고, $\\overline{\\mathrm{BD}} = 1 - \\overline{\\mathrm{OB}} = 1 - 0.7986\\approx 0.2014$이다.\n또한 $\\overline{\\mathrm{CD}} = \\tan 37^\\circ\\approx 0.7536$이다.\n따라서 $\\overline{\\mathrm{BD}} + \\overline{\\mathrm{CD}}\\approx 0.2014 + 0.7536\\approx 0.9550$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_연향중_2학기_중간_중3_유사2_plans/q06-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각을 37°로 바꾸고 BD 단독 길이 대신 BD+CD의 합을 구하게 했다.",
    "primaryMethod": "$\\overline{\\mathrm{BD}} = 1 - \\cos 37^\\circ$와 $\\overline{\\mathrm{CD}} = \\tan 37^\\circ$를 표에서 읽어 더한다.",
    "decisiveStep": "$0.2014 + 0.7536 = 0.9550$을 계산하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_UNIT_CIRCLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_연향중_2학기_중간_중3_유사2/q06-problem.svg",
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
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "중심에서 같은 거리에 있는 현의 길이 역산",
    "category": "원의 성질",
    "tags": [
      "원의 중심과 현",
      "피타고라스 정리"
    ],
    "content": "다음 그림의 원 $\\mathrm{O}$에서 $\\overline{\\mathrm{ON}} \\perp \\overline{\\mathrm{CD}}$, $\\overline{\\mathrm{OM}} \\perp \\overline{\\mathrm{AB}}$이고 $\\overline{\\mathrm{ON}} = \\overline{\\mathrm{OM}} = 5$, $\\overline{\\mathrm{OC}} = 13$일 때, 현 $\\overline{\\mathrm{AB}}$의 길이는? (4점)",
    "choices": [
      "$12$",
      "$18$",
      "$20$",
      "$24$",
      "$26$"
    ],
    "answer": "④",
    "solution": "직각삼각형 $\\mathrm{OCN}$에서 피타고라스 정리에 의해 $\\overline{\\mathrm{CN}} = \\sqrt{13^2 - 5^2} = \\sqrt{169 - 25} = \\sqrt{144} = 12$이다.\n$\\overline{\\mathrm{ON}} \\perp \\overline{\\mathrm{CD}}$이므로 $\\overline{\\mathrm{CD}} = 2\\overline{\\mathrm{CN}} = 24$이다.\n한 원에서 원의 중심으로부터 같은 거리에 있는 두 현의 길이는 같으므로 $\\overline{\\mathrm{OM}} = \\overline{\\mathrm{ON}}$에서 $\\overline{\\mathrm{AB}} = \\overline{\\mathrm{CD}} = 24$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_연향중_2학기_중간_중3_유사2_plans/q07-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반지름 13과 거리 5를 주고 현 AB의 길이를 구하도록 주어진 값과 목표를 바꿨다.",
    "primaryMethod": "피타고라스 정리로 $\\overline{\\mathrm{CN}}=12$를 구하고 $\\overline{\\mathrm{AB}}=\\overline{\\mathrm{CD}}=2\\overline{\\mathrm{CN}}$을 계산한다.",
    "decisiveStep": "$\\overline{\\mathrm{CN}}=12$에서 $\\overline{\\mathrm{AB}}=24$를 구하는 단계",
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_EQUAL_CHORD_DIST"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_연향중_2학기_중간_중3_유사2/q07-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-069",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_CHORD_LENGTH"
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
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "내접삼각형에서 중심과의 거리가 같은 두 변과 각도",
    "category": "원의 성질",
    "tags": [
      "현의 성질",
      "이등변삼각형"
    ],
    "content": "원 $\\mathrm{O}$에 내접하는 $\\triangle\\mathrm{ABC}$에서 원의 중심 $\\mathrm{O}$로부터 두 변 $\\mathrm{AC}$, $\\mathrm{AB}$에 내린 수선의 발을 각각 $\\mathrm{E}$, $\\mathrm{F}$라 하자. $\\overline{\\mathrm{OE}} = \\overline{\\mathrm{OF}}$이고 $\\angle\\mathrm{A} = 68^\\circ$일 때, $\\angle\\mathrm{B}$의 크기는? (4점)",
    "choices": [
      "$52^\\circ$",
      "$54^\\circ$",
      "$56^\\circ$",
      "$62^\\circ$",
      "$68^\\circ$"
    ],
    "answer": "③",
    "solution": "$\\overline{\\mathrm{OE}} = \\overline{\\mathrm{OF}}$이므로 원의 중심에서 같은 거리에 있는 두 현의 길이가 같아 $\\overline{\\mathrm{AC}} = \\overline{\\mathrm{AB}}$이다.\n$\\triangle\\mathrm{ABC}$는 $\\overline{\\mathrm{AB}} = \\overline{\\mathrm{AC}}$인 이등변삼각형이므로 $\\angle\\mathrm{B} = \\angle\\mathrm{C}$이다.\n따라서 $\\angle\\mathrm{B} = \\dfrac{180^\\circ - 68^\\circ}{2} = 56^\\circ$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_연향중_2학기_중간_중3_유사2_plans/q08-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑각 대신 꼭지각 ∠A=68°를 주어 밑각 ∠B를 구하게 했다.",
    "primaryMethod": "$\\overline{\\mathrm{OE}}=\\overline{\\mathrm{OF}}$로부터 $\\overline{\\mathrm{AB}}=\\overline{\\mathrm{AC}}$임을 밝혀 이등변삼각형 밑각을 계산한다.",
    "decisiveStep": "$\\frac{180^\\circ - 68^\\circ}{2} = 56^\\circ$를 구하는 단계",
    "crossConceptKeys": [
      "CC_ISOSCELES_TRIANGLE"
    ],
    "conditionKeys": [
      "COND_EQUAL_CHORD_DIST"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_연향중_2학기_중간_중3_유사2/q08-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-069",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_CHORD_LENGTH"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.5,
    "score": 4.5,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "삼각형 내접원에서 두 접선 길이의 곱 구하기",
    "category": "원의 성질",
    "tags": [
      "삼각형의 내접원",
      "접선의 길이"
    ],
    "content": "다음 그림에서 원 $\\mathrm{O}$는 $\\triangle\\mathrm{ABC}$의 내접원이고 세 점 $\\mathrm{D}$, $\\mathrm{E}$, $\\mathrm{F}$는 각각 변 $\\mathrm{AB}$, $\\mathrm{BC}$, $\\mathrm{CA}$와의 접점이다. $\\overline{\\mathrm{AB}} = 13\\,\\text{cm}$, $\\overline{\\mathrm{BC}} = 15\\,\\text{cm}$, $\\overline{\\mathrm{CA}} = 14\\,\\text{cm}$일 때, $\\overline{\\mathrm{AD}} \\times \\overline{\\mathrm{BE}}$의 값은? (4.5점)",
    "choices": [
      "$42$",
      "$40$",
      "$36$",
      "$32$",
      "$30$"
    ],
    "answer": "①",
    "solution": "$\\overline{\\mathrm{AD}} = \\overline{\\mathrm{AF}} = x$, $\\overline{\\mathrm{BD}} = \\overline{\\mathrm{BE}} = y$, $\\overline{\\mathrm{CE}} = \\overline{\\mathrm{CF}} = z$라 하면\n$x + y = 13$, $y + z = 15$, $z + x = 14$이다.\n세 식을 변끼리 모두 더하면 $2(x + y + z) = 42$이므로 $x + y + z = 21$이다.\n따라서 $x = 21 - 15 = 6$, $y = 21 - 14 = 7$이므로 $\\overline{\\mathrm{AD}} \\times \\overline{\\mathrm{BE}} = 6 \\times 7 = 42$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_연향중_2학기_중간_중3_유사2_plans/q09-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 변의 길이를 13-14-15로 바꾸고 두 접선 길이의 곱 AD×BE를 구하게 했다.",
    "primaryMethod": "연립방정식 $x+y=13, y+z=15, z+x=14$에서 $x=6, y=7$을 구해 곱한다.",
    "decisiveStep": "$x=6, y=7$에서 $6\\times 7=42$를 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_TANGENT_EQUAL"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_연향중_2학기_중간_중3_유사2/q09-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-071",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_LENGTH"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.5,
    "score": 4.5,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "원의 넓이와 현의 길이에서 수직선분 길이 구하기",
    "category": "원의 성질",
    "tags": [
      "원의 중심과 현",
      "원의 넓이"
    ],
    "content": "넓이가 $64\\pi\\,\\text{cm}^2$인 원 $\\mathrm{O}$에서 점 $\\mathrm{C}$는 짧은 호 $\\mathrm{AB}$ 위의 점이고 $\\overline{\\mathrm{CM}} \\perp \\overline{\\mathrm{AB}}$($\\overline{\\mathrm{AM}} = \\overline{\\mathrm{BM}}$)이다. $\\overline{\\mathrm{AB}} = 8\\sqrt{3}\\,\\text{cm}$일 때, $\\overline{\\mathrm{CA}}$의 길이는? (4.5점)",
    "choices": [
      "$4\\,\\text{cm}$",
      "$4\\sqrt{2}\\,\\text{cm}$",
      "$6\\,\\text{cm}$",
      "$4\\sqrt{3}\\,\\text{cm}$",
      "$8\\,\\text{cm}$"
    ],
    "answer": "⑤",
    "solution": "원 $\\mathrm{O}$의 반지름을 $r\\,\\text{cm}$라 하면 $\\pi r^2 = 64\\pi$이므로 $r = 8\\,\\text{cm}$이다.\n$\\overline{\\mathrm{AM}} = \\dfrac{1}{2}\\overline{\\mathrm{AB}} = 4\\sqrt{3}\\,\\text{cm}$이고 직각삼각형 $\\mathrm{OAM}$에서\n$\\overline{\\mathrm{OM}} = \\sqrt{8^2 - (4\\sqrt{3})^2} = \\sqrt{64 - 48} = \\sqrt{16} = 4\\,\\text{cm}$\n점 $\\mathrm{C}$가 짧은 호 $\\mathrm{AB}$ 위에 있고 $\\overline{\\mathrm{OC}} \\perp \\overline{\\mathrm{AB}}$이므로 $\\overline{\\mathrm{CM}} = 8 - 4 = 4\\,\\text{cm}$이다.\n따라서 직각삼각형 $\\mathrm{CAM}$에서 $\\overline{\\mathrm{CA}} = \\sqrt{(4\\sqrt{3})^2 + 4^2} = \\sqrt{48 + 16} = \\sqrt{64} = 8\\,\\text{cm}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_연향중_2학기_중간_중3_유사2_plans/q10-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "CA를 주고 원 넓이를 묻던 문제를 원 넓이 64π를 주고 CA 길이를 역산하게 했다.",
    "primaryMethod": "반지름 $8$과 $\\overline{\\mathrm{AM}}=4\\sqrt{3}$으로 $\\overline{\\mathrm{OM}}=4$, $\\overline{\\mathrm{CM}}=4$를 구해 $\\overline{\\mathrm{CA}}$를 계산한다.",
    "decisiveStep": "$\\overline{\\mathrm{CM}}=4$에서 $\\overline{\\mathrm{CA}}=\\sqrt{48+16}=8$을 구하는 단계",
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_CHORD_PERP"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_연향중_2학기_중간_중3_유사2/q10-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-067",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_CHORD_PERP_BISECTOR"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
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
    "conceptClusterKey": "외접하는 두 원의 공통접선 길이 제곱합 구하기",
    "category": "원의 성질",
    "tags": [
      "공통접선",
      "외접하는 두 원"
    ],
    "content": "반지름의 길이가 각각 $9$, $4$인 두 원 $O$, $R$이 점 $T$에서 외접한다. 두 원의 공통외접선이 각 원에 접하는 점을 각각 $A$, $B$라 하고, 직선 $AB$와 점 $T$에서의 공통접선이 만나는 점을 $P$라 하자. $AT^2+BT^2$의 값은? (5점)",
    "choices": [
      "$100$",
      "$121$",
      "$129$",
      "$136$",
      "$144$"
    ],
    "answer": "⑤",
    "solution": "두 원의 중심 사이의 거리는 $\\overline{\\mathrm{OR}} = 9 + 4 = 13$이고, 두 반지름의 차는 $9 - 4 = 5$이다.\n점 $\\mathrm{R}$에서 $\\overline{\\mathrm{OA}}$에 내린 수선의 발을 $\\mathrm{H}$라 하면 $\\overline{\\mathrm{OH}} = 5$이므로\n$\\overline{\\mathrm{AB}} = \\overline{\\mathrm{R}\\mathrm{H}} = \\sqrt{13^2 - 5^2} = \\sqrt{169 - 25} = 12$\n한편 $\\overline{\\mathrm{PA}} = \\overline{\\mathrm{PT}} = \\overline{\\mathrm{PB}}$이므로 점 $\\mathrm{T}$는 선분 $\\mathrm{AB}$를 지름으로 하는 원 위의 점이 되어 $\\angle\\mathrm{ATB} = 90^\\circ$이다.\n따라서 직각삼각형 $\\mathrm{ATB}$에서 피타고라스 정리에 의해 $\\overline{\\mathrm{AT}}^2 + \\overline{\\mathrm{BT}}^2 = \\overline{\\mathrm{AB}}^2 = 12^2 = 144$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_연향중_2학기_중간_중3_유사2_plans/q11-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "<보기> 개념 판별 문항을 반지름 9, 4 수치와 ∠ATB=90° 정리를 결합한 정량 계산으로 심화했다.",
    "primaryMethod": "공통외접선 $\\overline{\\mathrm{AB}}=12$를 구하고 $\\angle\\mathrm{ATB}=90^\\circ$를 이용해 $\\overline{\\mathrm{AT}}^2+\\overline{\\mathrm{BT}}^2=\\overline{\\mathrm{AB}}^2$을 계산한다.",
    "decisiveStep": "$\\overline{\\mathrm{AB}}=12$와 $\\angle\\mathrm{ATB}=90^\\circ$를 연결해 $12^2=144$를 구하는 단계",
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_COMMON_TANGENT"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_연향중_2학기_중간_중3_유사2/q11-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-070",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENCY_CONDITION"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.5,
    "score": 4.5,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "활꼴의 반지름과 현 길이에서 활꼴 높이 구하기",
    "category": "원의 성질",
    "tags": [
      "원의 중심과 현",
      "피타고라스 정리"
    ],
    "content": "반지름의 길이가 $10$인 원에서 점 $D$는 현 $AB$의 중점이고 점 $C$는 작은 호 $AB$ 위에 있다. $AB\\perp CD$이고 $AD=BD=8$일 때, $CD$의 길이는? (4.5점)",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$8$"
    ],
    "answer": "②",
    "solution": "원의 중심을 $\\mathrm{O}$라 하면 반지름의 길이가 $10$이고, 직각삼각형 $\\mathrm{OAD}$에서 $\\overline{\\mathrm{AD}} = 8$이므로\n$\\overline{\\mathrm{OD}} = \\sqrt{10^2 - 8^2} = \\sqrt{100 - 64} = \\sqrt{36} = 6$\n따라서 $\\overline{\\mathrm{CD}} = \\overline{\\mathrm{OC}} - \\overline{\\mathrm{OD}} = 10 - 6 = 4$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_연향중_2학기_중간_중3_유사2_plans/q12-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반지름을 구하던 문제를 반지름 10을 주고 활꼴의 높이 CD를 구하도록 전환했다.",
    "primaryMethod": "피타고라스 정리로 $\\overline{\\mathrm{OD}}=6$을 구해 반지름 $10$에서 뺀다.",
    "decisiveStep": "$\\overline{\\mathrm{CD}} = 10 - 6 = 4$를 구하는 단계",
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_CHORD_PERP"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_연향중_2학기_중간_중3_유사2/q12-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-067",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_CHORD_PERP_BISECTOR"
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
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
    "conceptClusterKey": "직사각형 내접원 접선 삼각형의 둘레에서 가로 길이 역산",
    "category": "원의 성질",
    "tags": [
      "원의 접선",
      "직사각형과 원"
    ],
    "content": "다음 그림과 같이 원 $\\mathrm{O}$는 직사각형 $\\mathrm{ABCD}$의 세 변 $\\overline{\\mathrm{AB}}$, $\\overline{\\mathrm{BC}}$, $\\overline{\\mathrm{AD}}$에 접한다. 점 $E$는 변 $BC$ 위에 있고, $\\overline{\\mathrm{DE}}$는 원 $\\mathrm{O}$의 접선이다. $\\overline{\\mathrm{AB}} = 8$이고 $\\triangle\\mathrm{CDE}$의 둘레의 길이가 $24$일 때, $\\overline{\\mathrm{BC}}$의 길이는? (5점)",
    "choices": [
      "$12$",
      "$11$",
      "$10$",
      "$9$",
      "$8$"
    ],
    "answer": "①",
    "solution": "원 $\\mathrm{O}$의 반지름의 길이는 $\\dfrac{1}{2}\\overline{\\mathrm{AB}} = 4$이다.\n$\\overline{\\mathrm{BC}} = k$라 하고, 원 $\\mathrm{O}$가 $\\overline{\\mathrm{AD}}, \\overline{\\mathrm{BC}}, \\overline{\\mathrm{DE}}$와 만나는 접점을 각각 $\\mathrm{H}, \\mathrm{G}, \\mathrm{T}$라 하자.\n원 밖의 한 점에서 그은 두 접선의 길이는 같으므로 $\\overline{\\mathrm{DH}} = \\overline{\\mathrm{DT}} = k - 4$, $\\overline{\\mathrm{EG}} = \\overline{\\mathrm{ET}} = u$라 할 수 있다.\n그러면 $\\overline{\\mathrm{DE}} = (k - 4) + u$, $\\overline{\\mathrm{CE}} = (k - 4) - u$이므로 $\\triangle\\mathrm{CDE}$의 둘레의 길이는\n$\\overline{\\mathrm{CD}} + \\overline{\\mathrm{DE}} + \\overline{\\mathrm{CE}} = 8 + 2(k - 4) = 2k = 24$\n따라서 $\\overline{\\mathrm{BC}} = k = 12$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_연향중_2학기_중간_중3_유사2_plans/q13-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "가로 길이를 주고 둘레를 구하던 문제를 둘레 24를 주고 가로 BC를 역산하게 했다.",
    "primaryMethod": "접선 길이의 합으로 $\\triangle\\mathrm{CDE}$의 둘레가 $2\\overline{\\mathrm{BC}}$와 같음을 이끌어 $\\overline{\\mathrm{BC}}$를 구한다.",
    "decisiveStep": "$\\overline{\\mathrm{DE}}+\\overline{\\mathrm{CE}}=2(k-4)$에서 둘레 $2k=24 \\implies k=12$를 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_TANGENT_EQUAL"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_연향중_2학기_중간_중3_유사2/q13-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-071",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_LENGTH"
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
    "standardUnitKey": "M3-07",
    "subUnitKey": "M3-07-STATISTICS_REPRESENTATIVE",
    "conceptClusterKey": "두 자료의 중앙값 조건을 동시에 만족하는 미지수 구하기",
    "category": "통계",
    "tags": [
      "중앙값",
      "대푯값"
    ],
    "content": "자료 $\\mathrm{A}$의 중앙값이 $15$이고, 자료 $\\mathrm{B}$의 중앙값이 $14$일 때, $a$의 값은? (4점)<br><div style=\"border:1px solid #000; padding:8px; margin:6px 0;\">자료 $\\mathrm{A}$ : $10$, $16$, $a$, $22$<br>자료 $\\mathrm{B}$ : $7$, $13$, $a$, $19$, $25$</div>",
    "choices": [
      "$13$",
      "$14$",
      "$15$",
      "$16$",
      "$17$"
    ],
    "answer": "②",
    "solution": "자료 $\\mathrm{A}$의 변량 $4$개를 크기순으로 나열했을 때 중앙값이 $15$이려면 가운데 두 수의 합이 $30$이어야 한다.\n주어진 수가 $10, 16, 22$이므로 $10 < a \\le 16$일 때 $\\dfrac{a + 16}{2} = 15$에서 $a = 14$이다.\n자료 $\\mathrm{B}$에 $a = 14$를 대입하면 $7, 13, 14, 19, 25$가 되어 중앙값이 $14$로 일치한다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "자료 A의 가운데 두 수 평균 방정식으로 a=14를 찾고 자료 B로 검증하게 했다.",
    "primaryMethod": "짝수 개 자료 A의 중앙값 식 $\\frac{a+16}{2}=15$에서 $a=14$를 구하고 자료 B에서 확인한다.",
    "decisiveStep": "$\\frac{a+16}{2}=15$에서 $a=14$를 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-081",
    "problemTypeKey": null,
    "templateKey": null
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
    "standardUnitKey": "M3-07",
    "subUnitKey": "M3-07-STATISTICS_REPRESENTATIVE",
    "conceptClusterKey": "가장 고른 선수와 기복이 가장 큰 선수의 분산 차 구하기",
    "category": "통계",
    "tags": [
      "표준편차",
      "분산",
      "산포도"
    ],
    "content": "다음 표는 $5$명의 양궁 선수 $\\mathrm{A}$, $\\mathrm{B}$, $\\mathrm{C}$, $\\mathrm{D}$, $\\mathrm{E}$의 $10$회 시합에서 얻은 점수의 평균과 표준편차를 나타낸 것이다. 점수가 가장 고른 선수의 분산과 기복이 가장 심한 선수의 분산의 차는? (4점)<br><table border=\"1\" style=\"border-collapse:collapse; text-align:center;\"><tr><th>선수</th><th>A</th><th>B</th><th>C</th><th>D</th><th>E</th></tr><tr><td>평균(점)</td><td>$28$</td><td>$25$</td><td>$27$</td><td>$24$</td><td>$26$</td></tr><tr><td>표준편차(점)</td><td>$2$</td><td>$1$</td><td>$5$</td><td>$3$</td><td>$4$</td></tr></table>",
    "choices": [
      "$25$",
      "$24$",
      "$16$",
      "$8$",
      "$4$"
    ],
    "answer": "②",
    "solution": "점수가 가장 고른 선수는 표준편차가 가장 작은 $\\mathrm{B}$(표준편차 $1$)이므로 분산은 $1^2 = 1$이다.\n기복이 가장 심한 선수는 표준편차가 가장 큰 $\\mathrm{C}$(표준편차 $5$)이므로 분산은 $5^2 = 25$이다.\n따라서 두 선수의 분산의 차는 $25 - 1 = 24$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 선수 고르기에서 분산의 개념을 결합해 최대 분산과 최소 분산의 차를 구하게 했다.",
    "primaryMethod": "표준편차의 최솟값 $1$과 최댓값 $5$를 각각 제곱해 분산을 구하고 차를 계산한다.",
    "decisiveStep": "$5^2 - 1^2 = 24$를 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-086",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.5,
    "score": 4.5,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-07",
    "subUnitKey": "M3-07-STATISTICS_REPRESENTATIVE",
    "conceptClusterKey": "두 모둠 성적의 평균·중앙값·최빈값 비교 판별",
    "category": "통계",
    "tags": [
      "평균",
      "중앙값",
      "최빈값"
    ],
    "content": "아래 표는 $\\mathrm{A}$, $\\mathrm{B}$ 두 모둠 학생들이 $5$회에 걸쳐 받은 과학 성적을 나타낸 것이다. 다음 중 옳지 않은 것은? (4.5점)<br><table border=\"1\" style=\"border-collapse:collapse; text-align:center;\"><tr><th>시험</th><th>1회</th><th>2회</th><th>3회</th><th>4회</th><th>5회</th></tr><tr><td>A모둠(점)</td><td>$70$</td><td>$80$</td><td>$80$</td><td>$90$</td><td>$100$</td></tr><tr><td>B모둠(점)</td><td>$75$</td><td>$85$</td><td>$85$</td><td>$85$</td><td>$90$</td></tr></table>",
    "choices": [
      "$\\mathrm{A}$모둠과 $\\mathrm{B}$모둠의 평균은 같다.",
      "$\\mathrm{A}$모둠은 중앙값과 최빈값이 $80$점으로 같다.",
      "$\\mathrm{B}$모둠은 중앙값과 최빈값이 $85$점으로 같다.",
      "$\\mathrm{A}$모둠은 평균이 중앙값보다 작다.",
      "$\\mathrm{B}$모둠은 평균이 최빈값보다 작다."
    ],
    "answer": "④",
    "solution": "$\\mathrm{A}$모둠의 평균은 $\\dfrac{70+80+80+90+100}{5} = 84$점, 중앙값은 $80$점, 최빈값은 $80$점이다.\n$\\mathrm{B}$모둠의 평균은 $\\dfrac{75+85+85+85+90}{5} = 84$점, 중앙값은 $85$점, 최빈값은 $85$점이다.\n따라서 $\\mathrm{A}$모둠은 평균($84$)이 중앙값($80$)보다 크므로 평균이 중앙값보다 작다는 설명은 옳지 않다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평균이 같은 두 모둠(84점)의 중앙값과 최빈값 대소를 대조해 거짓 보기를 찾게 했다.",
    "primaryMethod": "두 모둠의 평균($84$), 중앙값($80, 85$), 최빈값($80, 85$)을 각각 구해 대소를 비교한다.",
    "decisiveStep": "A모둠의 평균 $84$가 중앙값 $80$보다 큼을 확인하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-082",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.5,
    "score": 4.5,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-07",
    "subUnitKey": "M3-07-STATISTICS_REPRESENTATIVE",
    "conceptClusterKey": "평균·중앙값·최빈값이 모두 같은 자료 고르기",
    "category": "통계",
    "tags": [
      "평균",
      "중앙값",
      "최빈값"
    ],
    "content": "아래 &lt;보기&gt;의 자료 중 평균, 중앙값, 최빈값이 모두 같은 것만을 있는 대로 고른 것은? (4.5점)<br><div style=\"border:1px solid #000; padding:8px; margin:6px 0;\"><strong>&lt;보기&gt;</strong><br>ㄱ. $2$, $4$, $4$, $4$, $6$<br>ㄴ. $1$, $3$, $5$, $5$, $6$<br>ㄷ. $3$, $7$, $7$, $7$, $11$<br>ㄹ. $2$, $2$, $6$, $8$, $12$</div>",
    "choices": [
      "ㄱ",
      "ㄱ, ㄴ",
      "ㄷ, ㄹ",
      "ㄱ, ㄷ",
      "ㄱ, ㄷ, ㄹ"
    ],
    "answer": "④",
    "solution": "ㄱ. 평균 $\\dfrac{2+4+4+4+6}{5} = 4$, 중앙값 $4$, 최빈값 $4$로 모두 같다.\nㄴ. 평균 $\\dfrac{1+3+5+5+6}{5} = 4$, 중앙값 $5$, 최빈값 $5$로 평균이 다르다.\nㄷ. 평균 $\\dfrac{3+7+7+7+11}{5} = 7$, 중앙값 $7$, 최빈값 $7$로 모두 같다.\nㄹ. 평균 $\\dfrac{2+2+6+8+12}{5} = 6$, 중앙값 $6$, 최빈값 $2$로 최빈값이 다르다.\n따라서 조건을 만족하는 자료는 ㄱ, ㄷ이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중앙값과 최빈값 비교에 평균 일치 조건까지 추가해 세 대푯값을 모두 검증하게 했다.",
    "primaryMethod": "각 자료의 평균, 중앙값, 최빈값을 모두 계산해 세 값이 일치하는 자료만 고른다.",
    "decisiveStep": "ㄱ(모두 4)과 ㄷ(모두 7)만 세 대푯값이 같음을 판별하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-081",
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
    "standardUnitKey": "M3-07",
    "subUnitKey": "M3-07-STATISTICS_REPRESENTATIVE",
    "conceptClusterKey": "평균이 같은 두 집단의 전체 표준편차 구하기",
    "category": "통계",
    "tags": [
      "전체 분산",
      "전체 표준편차"
    ],
    "content": "$\\mathrm{A}$, $\\mathrm{B}$ 두 학급의 학생 수와 과학 성적에 대한 평균, 표준편차가 다음 표와 같을 때, 두 학급 전체의 과학 성적에 대한 표준편차는? (5점)<br><table border=\"1\" style=\"border-collapse:collapse; text-align:center;\"><tr><th>학급</th><th>A</th><th>B</th></tr><tr><td>학생 수(명)</td><td>$12$</td><td>$18$</td></tr><tr><td>평균(점)</td><td>$75$</td><td>$75$</td></tr><tr><td>표준편차(점)</td><td>$\\sqrt{5}$</td><td>$\\sqrt{10}$</td></tr></table>",
    "choices": [
      "$\\sqrt{10}\\,\\text{점}$",
      "$2\\sqrt{2}\\,\\text{점}$",
      "$\\sqrt{6}\\,\\text{점}$",
      "$\\sqrt{5}\\,\\text{점}$",
      "$2\\,\\text{점}$"
    ],
    "answer": "②",
    "solution": "$\\mathrm{A}$, $\\mathrm{B}$ 두 학급의 평균이 모두 $75$점이므로 전체 평균도 $75$점이다.\n따라서 전체 분산은 각 학급의 편차 제곱의 합을 더해 전체 학생 수 $12 + 18 = 30$으로 나눈 값과 같다.\n$(\\text{전체 분산}) = \\dfrac{12 \\times (\\sqrt{5})^2 + 18 \\times (\\sqrt{10})^2}{12 + 18} = \\dfrac{60 + 180}{30} = \\dfrac{240}{30} = 8$\n따라서 두 학급 전체의 표준편차는 $\\sqrt{8} = 2\\sqrt{2}\\,\\text{점}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "학생 수 비 2:3과 무리수 표준편차 √5, √10을 결합해 전체 표준편차를 구하게 했다.",
    "primaryMethod": "전체 평균이 $75$점으로 같으므로 편차 제곱의 합 $12\\cdot 5 + 18\\cdot 10$을 $30$으로 나누어 분산을 구한다.",
    "decisiveStep": "전체 분산 $8$에서 표준편차 $2\\sqrt{2}\\,\\text{점}$을 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_EQUAL_MEANS"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-085",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "서술형 1",
    "sourceOrdinal": 19,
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
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "이중 수선 직각삼각형에서 닮음과 삼각비 식 구하기",
    "category": "삼각비",
    "tags": [
      "서술형",
      "직각삼각형 닮음",
      "삼각비"
    ],
    "content": "【서술형 1】 그림과 같이 $\\angle\\mathrm{ACB} = 90^\\circ$인 직각삼각형 $\\mathrm{ABC}$의 꼭짓점 $\\mathrm{C}$에서 변 $\\mathrm{AB}$에 내린 수선의 발을 $\\mathrm{D}$라 하고, 점 $\\mathrm{D}$에서 변 $\\mathrm{BC}$에 내린 수선의 발을 $\\mathrm{E}$라 하자. $\\overline{\\mathrm{BE}} = 3$, $\\overline{\\mathrm{EC}} = 12$이고 $\\angle\\mathrm{ACD} = x^\\circ$, $\\angle\\mathrm{DCE} = y^\\circ$일 때, $\\tan y^\\circ + \\cos x^\\circ + \\sin y^\\circ$의 값을 구하시오. (7점)",
    "choices": [],
    "answer": "$\\dfrac{1}{2} + \\dfrac{2\\sqrt{5}}{5}$",
    "solution": "직각삼각형 $\\mathrm{BDC}$에서 $\\overline{\\mathrm{DE}} \\perp \\overline{\\mathrm{BC}}$이므로 직각삼각형의 닮음에 의해\n$\\overline{\\mathrm{DE}}^2 = \\overline{\\mathrm{BE}} \\times \\overline{\\mathrm{EC}} = 3 \\times 12 = 36 \\implies \\overline{\\mathrm{DE}} = 6$\n직각삼각형 $\\mathrm{DEC}$에서 피타고라스 정리에 의해\n$\\overline{\\mathrm{DC}} = \\sqrt{6^2 + 12^2} = \\sqrt{36 + 144} = \\sqrt{180} = 6\\sqrt{5}$\n한편 $\\angle\\mathrm{ACB} = 90^\\circ$이므로 $x^\\circ + y^\\circ = 90^\\circ$이다. 따라서 $\\cos x^\\circ = \\sin y^\\circ$이다.\n$\\tan y^\\circ = \\dfrac{\\overline{\\mathrm{DE}}}{\\overline{\\mathrm{EC}}} = \\dfrac{6}{12} = \\dfrac{1}{2}$, $\\sin y^\\circ = \\dfrac{\\overline{\\mathrm{DE}}}{\\overline{\\mathrm{DC}}} = \\dfrac{6}{6\\sqrt{5}} = \\dfrac{\\sqrt{5}}{5}$, $\\cos x^\\circ = \\sin y^\\circ = \\dfrac{\\sqrt{5}}{5}$이다.\n그러므로 $\\tan y^\\circ + \\cos x^\\circ + \\sin y^\\circ = \\dfrac{1}{2} + \\dfrac{\\sqrt{5}}{5} + \\dfrac{\\sqrt{5}}{5} = \\dfrac{1}{2} + \\dfrac{2\\sqrt{5}}{5}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_연향중_2학기_중간_중3_유사2_plans/q19-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "BE=3, EC=12로 바꾸고 목표 식을 tan y° + cos x° + sin y°로 재구성했다.",
    "primaryMethod": "닮음 $\\overline{\\mathrm{DE}}^2=3\\cdot 12$로 $\\overline{\\mathrm{DE}}=6$을 구하고, 여각 관계 $\\cos x^\\circ=\\sin y^\\circ$를 적용한다.",
    "decisiveStep": "$\\overline{\\mathrm{DC}}=6\\sqrt{5}$와 $\\cos x^\\circ=\\sin y^\\circ=\\frac{\\sqrt{5}}{5}$를 결합해 $\\frac{1}{2}+\\frac{2\\sqrt{5}}{5}$를 구하는 단계",
    "crossConceptKeys": [
      "CC_TRIANGLE_SIMILARITY",
      "CC_COMPLEMENTARY_ANGLE"
    ],
    "conditionKeys": [
      "COND_RIGHT_TRIANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_연향중_2학기_중간_중3_유사2/q19-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-056",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_BASIC_RELATION"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "서술형 2",
    "sourceOrdinal": 20,
    "points": 6,
    "score": 6,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "직각삼각형 내접원 반지름과 내심 삼각형 넓이 구하기",
    "category": "원의 성질",
    "tags": [
      "서술형",
      "직각삼각형 내접원",
      "삼각형의 넓이"
    ],
    "content": "【서술형 2】 다음 그림에서 원 $\\mathrm{O}$는 $\\angle\\mathrm{A} = 90^\\circ$인 직각삼각형 $\\mathrm{ABC}$의 내접원이고, 세 점 $\\mathrm{D}$, $\\mathrm{E}$, $\\mathrm{F}$는 각각 변 $AB$, $BC$, $CA$ 위의 접점이다. $\\overline{\\mathrm{BE}} = 4\\,\\text{cm}$, $\\overline{\\mathrm{CE}} = 6\\,\\text{cm}$일 때, 다음에 답하시오. (6점)<br>(1) 원 $\\mathrm{O}$의 반지름의 길이를 구하시오. (3점)<br>(2) $\\triangle\\mathrm{OBC}$의 넓이를 구하시오. (3점)",
    "choices": [],
    "answer": "(1) $2\\,\\text{cm}$, (2) $10\\,\\text{cm}^2$",
    "solution": "(1) $\\overline{\\mathrm{BC}} = 4 + 6 = 10\\,\\text{cm}$이다. 원 $\\mathrm{O}$의 반지름의 길이를 $r\\,\\text{cm}$라 하면 $\\angle\\mathrm{A} = 90^\\circ$이므로 $\\overline{\\mathrm{AD}} = \\overline{\\mathrm{AF}} = r$이다.\n접선의 길이가 같으므로 $\\overline{\\mathrm{BD}} = \\overline{\\mathrm{BE}} = 4$, $\\overline{\\mathrm{CF}} = \\overline{\\mathrm{CE}} = 6$이고, $\\overline{\\mathrm{AB}} = r + 4$, $\\overline{\\mathrm{AC}} = r + 6$이다.\n피타고라스 정리에 의해 $(r + 4)^2 + (r + 6)^2 = 10^2$이므로\n$2r^2 + 20r + 52 = 100 \\implies r^2 + 10r - 24 = 0 \\implies (r + 12)(r - 2) = 0$\n$r > 0$이므로 원 $\\mathrm{O}$의 반지름의 길이는 $2\\,\\text{cm}$이다.\n(2) $\\overline{\\mathrm{OE}} \\perp \\overline{\\mathrm{BC}}$이고 $\\overline{\\mathrm{OE}} = 2\\,\\text{cm}$이므로 $\\triangle\\mathrm{OBC}$의 넓이는\n$\\dfrac{1}{2} \\times \\overline{\\mathrm{BC}} \\times \\overline{\\mathrm{OE}} = \\dfrac{1}{2} \\times 10 \\times 2 = 10\\,\\text{cm}^2$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_연향중_2학기_중간_중3_유사2_plans/q20-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "6-8-10 직각삼각형에서 반지름 r=2를 구하고 (2)의 목표를 △OBC의 넓이로 전환했다.",
    "primaryMethod": "이차방정식 $(r+4)^2+(r+6)^2=10^2$으로 $r=2$를 구한 뒤 밑변 $10$, 높이 $2$인 $\\triangle\\mathrm{OBC}$의 넓이를 구한다.",
    "decisiveStep": "$r=2\\,\\text{cm}$를 구해 $\\triangle\\mathrm{OBC}$ 넓이 $10\\,\\text{cm}^2$를 구하는 단계",
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM",
      "CC_QUADRATIC_EQUATION"
    ],
    "conditionKeys": [
      "COND_RIGHT_TRIANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_연향중_2학기_중간_중3_유사2/q20-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-072",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_LENGTH"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "서술형 3",
    "sourceOrdinal": 21,
    "points": 7,
    "score": 7,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-07",
    "subUnitKey": "M3-07-STATISTICS_REPRESENTATIVE",
    "conceptClusterKey": "평행이동된 자료의 평균과 표준편차로부터 원래 자료의 평균·분산 역산",
    "category": "통계",
    "tags": [
      "서술형",
      "평균",
      "분산",
      "표준편차"
    ],
    "content": "【서술형 3】 $4$개의 변량 $a + 5$, $b + 5$, $c + 5$, $d + 5$의 평균이 $12$이고 표준편차가 $\\sqrt{6}$일 때, $4$개의 변량 $a$, $b$, $c$, $d$의 평균과 분산을 각각 구하시오. (7점)",
    "choices": [],
    "answer": "평균 $7$, 분산 $6$",
    "solution": "모든 변량에서 $5$씩 빼면 평균도 $5$만큼 작아지므로 $a, b, c, d$의 평균은 $12 - 5 = 7$이다.\n각 변량에서 같은 수 $5$를 빼더라도 각 변량과 평균의 차(편차)는 변하지 않으므로 표준편차는 그대로 $\\sqrt{6}$이다.\n분산은 표준편차의 제곱이므로 구하는 분산은 $(\\sqrt{6})^2 = 6$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원래 자료에서 이동된 자료를 구하던 방향을 역전해 이동된 자료로부터 원래 평균·분산을 구하게 했다.",
    "primaryMethod": "변량을 $5$씩 빼면 평균은 $5$ 감소하고 편차와 분산은 불변임을 적용한다.",
    "decisiveStep": "평균 $12-5=7$, 분산 $(\\sqrt{6})^2=6$을 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-084",
    "problemTypeKey": null,
    "templateKey": null
  }
];
