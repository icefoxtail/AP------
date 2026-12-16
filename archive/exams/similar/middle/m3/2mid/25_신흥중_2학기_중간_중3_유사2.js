window.examTitle = "25_신흥중_2학기_중간_중3_유사2";
window.examDisplayTitle = "2025 신흥중 2학기 중간고사 중3 수학 유사2";
window.examMeta = {
  "stem": "25_신흥중_2학기_중간_중3_유사2",
  "sourceArchiveFile": "original/middle/m3/2mid/25_신흥중_2학기_중간_중3_수학.js",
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
    4,
    4,
    5,
    1,
    2,
    2,
    3,
    5,
    4,
    4,
    3,
    1,
    1,
    5,
    3,
    1,
    2,
    2,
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
    "conceptClusterKey": "직각삼각형에서 기준각에 따른 삼각비의 뜻 판별",
    "category": "삼각비",
    "tags": [
      "삼각비의 뜻",
      "직각삼각형"
    ],
    "content": "다음 $\\angle\\mathrm{P} = 90^\\circ$인 직각삼각형 $\\mathrm{PQR}$에서 $\\overline{\\mathrm{QR}} = x$, $\\overline{\\mathrm{PR}} = y$, $\\overline{\\mathrm{PQ}} = z$일 때, 다음 중 옳은 것은? (3점)",
    "choices": [
      "$\\tan R = \\dfrac{y}{z}$",
      "$\\cos R = \\dfrac{z}{x}$",
      "$\\sin R = \\dfrac{y}{x}$",
      "$\\sin Q = \\dfrac{z}{x}$",
      "$\\tan Q = \\dfrac{y}{z}$"
    ],
    "answer": "⑤",
    "solution": "$\\angle\\mathrm{P} = 90^\\circ$이므로 빗변은 $\\overline{\\mathrm{QR}} = x$이다.\n각 $\\mathrm{Q}$를 기준으로 하면 대변은 $\\overline{\\mathrm{PR}} = y$, 이웃한 변은 $\\overline{\\mathrm{PQ}} = z$이므로\n$$\\sin Q = \\dfrac{y}{x}, \\qquad \\cos Q = \\dfrac{z}{x}, \\qquad \\tan Q = \\dfrac{y}{z}$$\n각 $\\mathrm{R}$을 기준으로 하면 대변은 $\\overline{\\mathrm{PQ}} = z$, 이웃한 변은 $\\overline{\\mathrm{PR}} = y$이므로\n$$\\sin R = \\dfrac{z}{x}, \\qquad \\cos R = \\dfrac{y}{x}, \\qquad \\tan R = \\dfrac{z}{y}$$\n따라서 옳은 것은 $\\tan Q = \\dfrac{y}{z}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_신흥중_2학기_중간_중3_유사2_plans/q01-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직각삼각형의 꼭짓점 기호와 변 문자를 바꾸고 옳은 것을 고르도록 전환했다.",
    "primaryMethod": "직각이 $\\angle\\mathrm{P}$이므로 빗변 $x$와 기준각 $Q, R$의 대변을 구분해 삼각비 정의를 대조한다.",
    "decisiveStep": "기준각에 따라 대변과 밑변이 바뀜을 확인하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_RATIO_DEFINITIONS"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "image": "assets/images/25_신흥중_2학기_중간_중3_유사2/q01-problem.svg",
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "특수각 삼각비 계산 결과 중 다른 하나 찾기",
    "category": "삼각비",
    "tags": [
      "특수각의 삼각비",
      "사칙연산"
    ],
    "content": "다음 중 계산 결과가 나머지 넷과 다른 하나는? (4점)",
    "choices": [
      "$\\tan 30^\\circ \\times \\tan 60^\\circ$",
      "$\\cos 0^\\circ \\div (\\sin 30^\\circ + \\cos 60^\\circ)$",
      "$\\sin 90^\\circ \\times \\tan 45^\\circ$",
      "$\\sin 60^\\circ \\div \\cos 30^\\circ \\times \\sin 30^\\circ$",
      "$2\\sin 45^\\circ \\times \\cos 45^\\circ$"
    ],
    "answer": "④",
    "solution": "각 식에 특수각의 삼각비 값을 대입하여 계산하면 다음과 같다.\n• $\\sin 90^\\circ \\times \\tan 45^\\circ = 1 \\times 1 = 1$\n• $\\cos 0^\\circ \\div (\\sin 30^\\circ + \\cos 60^\\circ) = 1 \\div \\left(\\dfrac{1}{2} + \\dfrac{1}{2}\\right) = 1$\n• $2\\sin 45^\\circ \\times \\cos 45^\\circ = 2 \\times \\dfrac{\\sqrt{2}}{2} \\times \\dfrac{\\sqrt{2}}{2} = 1$\n• $\\tan 30^\\circ \\times \\tan 60^\\circ = \\dfrac{\\sqrt{3}}{3} \\times \\sqrt{3} = 1$\n• $\\sin 60^\\circ \\div \\cos 30^\\circ \\times \\sin 30^\\circ = \\dfrac{\\sqrt{3}}{2} \\div \\dfrac{\\sqrt{3}}{2} \\times \\dfrac{1}{2} = \\dfrac{1}{2}$\n따라서 계산 결과가 나머지 넷과 다른 하나는 $\\sin 60^\\circ \\div \\cos 30^\\circ \\times \\sin 30^\\circ$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "가장 큰 값 고르기에서 나머지 넷과 다른 값($\\frac{1}{2}$) 찾기로 문항 형식을 전환했다.",
    "primaryMethod": "다섯 식의 값을 계산해 $1$이 아닌 $\\frac{1}{2}$이 나오는 식을 찾는다.",
    "decisiveStep": "$\\sin 60^\\circ \\div \\cos 30^\\circ = 1$에 $\\sin 30^\\circ = \\frac{1}{2}$이 곱해짐을 확인하는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES",
      "CC_TRIG_TABLE_LOOKUP"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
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
    "conceptClusterKey": "0°<x<45°에서 sin x, cos x 대소와 세 제곱근 식",
    "category": "삼각비",
    "tags": [
      "삼각비의 대소 관계",
      "제곱근의 성질"
    ],
    "content": "$0^\\circ < x < 45^\\circ$일 때, 다음 식을 간단히 하면? (4점)<br>$$\\sqrt{(\\sin x - \\cos x)^2} + \\sqrt{(\\cos x - 1)^2} - \\sqrt{(1 + \\sin x)^2}$$",
    "choices": [
      "$2\\cos x - 2\\sin x$",
      "$-2\\cos x$",
      "$2\\sin x$",
      "$-2\\sin x$",
      "$2 - 2\\cos x$"
    ],
    "answer": "④",
    "solution": "$0^\\circ < x < 45^\\circ$일 때 $0 < \\sin x < \\cos x < 1$이므로\n$\\sin x - \\cos x < 0$, $\\cos x - 1 < 0$, $1 + \\sin x > 0$이다.\n각 근호를 풀면\n$$\\sqrt{(\\sin x - \\cos x)^2} = -(\\sin x - \\cos x) = \\cos x - \\sin x$$\n$$\\sqrt{(\\cos x - 1)^2} = -(\\cos x - 1) = 1 - \\cos x$$\n$$\\sqrt{(1 + \\sin x)^2} = 1 + \\sin x$$\n따라서 주어진 식은\n$$(\\cos x - \\sin x) + (1 - \\cos x) - (1 + \\sin x) = -2\\sin x$$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\tan x$ 대신 $\\sin x$와 $\\cos x$의 대소 관계를 이용해 세 근호를 정리하도록 발전시켰다.",
    "primaryMethod": "$0^\\circ < x < 45^\\circ$에서 $\\sin x < \\cos x < 1$로 세 식의 부호를 판별해 근호를 푼다.",
    "decisiveStep": "$\\sin x - \\cos x < 0$과 $\\cos x - 1 < 0$을 모두 부호를 바꾸어 꺼내는 단계",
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
    "conceptClusterKey": "사분원과 삼각비의 표를 이용한 여각 탄젠트 구하기",
    "category": "삼각비",
    "tags": [
      "사분원",
      "삼각비의 표"
    ],
    "content": "다음 그림과 같이 반지름의 길이가 $1$인 사분원과 직각삼각형 $\\mathrm{ABC}$를 그렸다. $\\angle ABC=90^\\circ$이고 $x$는 자연수이다. $\\overline{\\mathrm{AC}} = 1$, $\\overline{\\mathrm{BC}}\\approx 0.6018$이고 $\\angle\\mathrm{CAB} = x^\\circ$, $\\angle\\mathrm{ACB} = y^\\circ$일 때, 아래의 삼각비의 표를 이용하여 $\\tan y^\\circ$의 근삿값을 구하면? (4점)<br><table style=\"margin-top:6px;\"><tr><th>각도</th><th>$\\sin$</th><th>$\\cos$</th><th>$\\tan$</th></tr><tr><td>$36^\\circ$</td><td>$0.5878$</td><td>$0.8090$</td><td>$0.7265$</td></tr><tr><td>$37^\\circ$</td><td>$0.6018$</td><td>$0.7986$</td><td>$0.7536$</td></tr><tr><td>$53^\\circ$</td><td>$0.7986$</td><td>$0.6018$</td><td>$1.3270$</td></tr><tr><td>$54^\\circ$</td><td>$0.8090$</td><td>$0.5878$</td><td>$1.3764$</td></tr></table>",
    "choices": [
      "$0.7536$",
      "$0.7986$",
      "$0.8090$",
      "$1.0000$",
      "$1.3270$"
    ],
    "answer": "⑤",
    "solution": "직각삼각형 $\\mathrm{ABC}$에서 $\\angle\\mathrm{ABC} = 90^\\circ$, $\\overline{\\mathrm{AC}} = 1$, $\\overline{\\mathrm{BC}}\\approx 0.6018$이므로\n$$\\sin x^\\circ = \\dfrac{\\overline{\\mathrm{BC}}}{\\overline{\\mathrm{AC}}}\\approx 0.6018$$\n삼각비의 표에서 $\\sin 37^\\circ\\approx 0.6018$이므로 $x = 37$이다.\n따라서 $y^\\circ = 90^\\circ - 37^\\circ = 53^\\circ$이므로 $\\tan y^\\circ = \\tan 53^\\circ\\approx 1.3270$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_신흥중_2학기_중간_중3_유사2_plans/q04-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반지름과 높이의 비로 한 예각을 찾고 다른 예각의 탄젠트를 표에서 읽는다.",
    "primaryMethod": "$\\sin x^\\circ\\approx0.6018$에서 $x=37$을 찾고 $y=53$일 때의 탄젠트를 읽는다.",
    "decisiveStep": "$\\overline{BC}/\\overline{AC}=\\sin x^\\circ$이고 $x+y=90$이다.",
    "crossConceptKeys": [
      "CC_TRIG_TABLE_LOOKUP",
      "CC_UNIT_QUARTER_CIRCLE"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "image": "assets/images/25_신흥중_2학기_중간_중3_유사2/q04-problem.svg",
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
    "conceptClusterKey": "정사면체의 높이와 밑면 무게중심을 이용한 tan x°",
    "category": "삼각비 활용",
    "tags": [
      "정사면체",
      "무게중심",
      "삼각비"
    ],
    "content": "다음 그림과 같이 한 모서리의 길이가 $12\\,\\mathrm{cm}$인 정사면체 $\\mathrm{ABCD}$의 꼭짓점 $\\mathrm{A}$에서 밑면 $\\mathrm{BCD}$에 내린 수선의 발 $\\mathrm{H}$는 $\\triangle\\mathrm{BCD}$의 무게중심이다. $\\angle\\mathrm{ADH} = x^\\circ$라 할 때, $\\tan x^\\circ$의 값은? (4점)",
    "choices": [
      "$\\sqrt{2}$",
      "$1$",
      "$\\dfrac{\\sqrt{6}}{3}$",
      "$\\dfrac{\\sqrt{2}}{2}$",
      "$\\dfrac{\\sqrt{3}}{3}$"
    ],
    "answer": "①",
    "solution": "밑면 $\\mathrm{BCD}$는 한 변의 길이가 $12\\,\\mathrm{cm}$인 정삼각형이므로 변 $\\mathrm{BC}$의 중점을 $\\mathrm{M}$이라 하면 정삼각형의 높이 $\\overline{\\mathrm{DM}}$은\n$$\\overline{\\mathrm{DM}} = \\dfrac{\\sqrt{3}}{2} \\times 12 = 6\\sqrt{3}\\,\\mathrm{cm}$$\n점 $\\mathrm{H}$는 $\\triangle\\mathrm{BCD}$의 무게중심이므로 $\\overline{\\mathrm{DH}} = \\dfrac{2}{3}\\overline{\\mathrm{DM}} = \\dfrac{2}{3} \\times 6\\sqrt{3} = 4\\sqrt{3}\\,\\mathrm{cm}$이다.\n직각삼각형 $\\mathrm{ADH}$에서 피타고라스 정리에 의해\n$$\\overline{\\mathrm{AH}} = \\sqrt{12^2 - (4\\sqrt{3})^2} = \\sqrt{144 - 48} = \\sqrt{96} = 4\\sqrt{6}\\,\\mathrm{cm}$$\n따라서 $\\tan x^\\circ = \\dfrac{\\overline{\\mathrm{AH}}}{\\overline{\\mathrm{DH}}} = \\dfrac{4\\sqrt{6}}{4\\sqrt{3}} = \\sqrt{2}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_신흥중_2학기_중간_중3_유사2_plans/q05-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정사면체의 무게중심과 높이 $\\overline{\\mathrm{AH}}$를 모두 구해 $\\tan x^\\circ$를 구하도록 전환했다.",
    "primaryMethod": "$\\overline{\\mathrm{DH}}=4\\sqrt{3}$과 피타고라스 정리로 $\\overline{\\mathrm{AH}}=4\\sqrt{6}$을 구해 $\\tan x^\\circ$를 계산한다.",
    "decisiveStep": "$\n\\overline{\\mathrm{DH}}$뿐 아니라 높이 $\\overline{\\mathrm{AH}}$까지 구해 $\\frac{4\\sqrt{6}}{4\\sqrt{3}} = \\sqrt{2}$를 얻는 단계",
    "crossConceptKeys": [
      "CC_RADICAL_GEOMETRIC_APPLICATION",
      "CC_TRIG_RATIO_APPLICATION"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": "",
    "image": "assets/images/25_신흥중_2학기_중간_중3_유사2/q05-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-066",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": "TPL_TRIG_APPLICATION_CHAINED_MEASURE"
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
    "conceptClusterKey": "연속 수선 직각삼각형에서 안쪽 변으로 빗변 역산",
    "category": "삼각비 활용",
    "tags": [
      "직각삼각형",
      "연속 수선",
      "특수각의 삼각비"
    ],
    "content": "다음 그림과 같은 $\\angle\\mathrm{C} = 90^\\circ$인 직각삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{AB}} \\perp \\overline{\\mathrm{CD}}$, $\\overline{\\mathrm{BC}} \\perp \\overline{\\mathrm{DE}}$이고, $\\angle\\mathrm{ABC} = 30^\\circ$, $\\overline{\\mathrm{BE}} = 9\\,\\mathrm{cm}$일 때, $\\overline{\\mathrm{AB}}$의 길이는? (4점)",
    "choices": [
      "$12\\sqrt{3}\\,\\mathrm{cm}$",
      "$8\\sqrt{3}\\,\\mathrm{cm}$",
      "$12\\,\\mathrm{cm}$",
      "$6\\sqrt{3}\\,\\mathrm{cm}$",
      "$4\\sqrt{3}\\,\\mathrm{cm}$"
    ],
    "answer": "②",
    "solution": "$\\overline{\\mathrm{AB}} \\perp \\overline{\\mathrm{CD}}$, $\\overline{\\mathrm{BC}} \\perp \\overline{\\mathrm{DE}}$이므로 직각삼각형 $\\mathrm{BDE}$, $\\mathrm{BCD}$, $\\mathrm{ABC}$는 모두 $30^\\circ$를 한 내각으로 가진다.\n따라서 $\\overline{\\mathrm{BD}} = \\dfrac{\\overline{\\mathrm{BE}}}{\\cos 30^\\circ} = \\dfrac{9}{\\frac{\\sqrt{3}}{2}} = 6\\sqrt{3}\\,\\mathrm{cm}$,\n$\\overline{\\mathrm{BC}} = \\dfrac{\\overline{\\mathrm{BD}}}{\\cos 30^\\circ} = \\dfrac{6\\sqrt{3}}{\\frac{\\sqrt{3}}{2}} = 12\\,\\mathrm{cm}$,\n$\\overline{\\mathrm{AB}} = \\dfrac{\\overline{\\mathrm{BC}}}{\\cos 30^\\circ} = \\dfrac{12}{\\frac{\\sqrt{3}}{2}} = 8\\sqrt{3}\\,\\mathrm{cm}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_신흥중_2학기_중간_중3_유사2_plans/q06-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "큰 빗변 $\\overline{\\mathrm{AB}}$에서 $\\overline{\\mathrm{BE}}$를 구하던 문제를 $\\overline{\\mathrm{BE}}=9\\,\\mathrm{cm}$에서 $\\overline{\\mathrm{AB}}$를 역산하도록 전환했다.",
    "primaryMethod": "$\\overline{\\mathrm{BE}} \\to \\overline{\\mathrm{BD}} \\to \\overline{\\mathrm{BC}} \\to \\overline{\\mathrm{AB}}$ 순으로 $\\cos 30^\\circ$를 3번 나눈다.",
    "decisiveStep": "곱셈이 아니라 역방향 나눗셈($\\div \\cos 30^\\circ$)을 3회 적용하는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": "",
    "image": "assets/images/25_신흥중_2학기_중간_중3_유사2/q06-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-065",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": "TPL_TRIG_APPLICATION_CHAINED_MEASURE"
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
    "conceptClusterKey": "음의 기울기 일차방정식과 x축이 이루는 예각의 삼각비",
    "category": "삼각비",
    "tags": [
      "일차방정식",
      "삼각비"
    ],
    "content": "일차방정식 $5x + 12y - 60 = 0$의 그래프가 $x$축과 이루는 예각의 크기를 $a^\\circ$라 할 때, $\\cos a^\\circ - \\sin a^\\circ$의 값은? (4점)",
    "choices": [
      "$-\\dfrac{7}{13}$",
      "$\\dfrac{7}{13}$",
      "$\\dfrac{10}{13}$",
      "$\\dfrac{12}{13}$",
      "$\\dfrac{17}{13}$"
    ],
    "answer": "②",
    "solution": "일차방정식을 $y$에 관하여 정리하면 $y = -\\dfrac{5}{12}x + 5$이다.\n직선이 $x$축과 이루는 예각의 크기가 $a^\\circ$이므로 $\\tan a^\\circ = \\left|-\\dfrac{5}{12}\\right| = \\dfrac{5}{12}$이다.\n밑변의 길이가 $12$, 높이가 $5$인 직각삼각형에서 빗변의 길이는 $\\sqrt{12^2 + 5^2} = 13$이므로\n$$\\cos a^\\circ = \\dfrac{12}{13}, \\qquad \\sin a^\\circ = \\dfrac{5}{13}$$\n따라서 $\\cos a^\\circ - \\sin a^\\circ = \\dfrac{12}{13} - \\dfrac{5}{13} = \\dfrac{7}{13}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음의 기울기 직선에서 절댓값으로 예각의 탄젠트를 구해 $\\cos a^\\circ - \\sin a^\\circ$를 계산한다.",
    "primaryMethod": "기울기 $-\\frac{5}{12}$에서 예각 탄젠트 $\\frac{5}{12}$를 취해 $5$-$12$-$13$ 삼각형으로 계산한다.",
    "decisiveStep": "기울기가 음수여도 $x$축과 이루는 예각에 대한 $\\tan a^\\circ$는 양수 $\\frac{5}{12}$임을 적용하는 단계",
    "crossConceptKeys": [
      "CC_LINE_SLOPE_TANGENT"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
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
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "두 변과 한 각(60°) 조건에서 수선으로 밑변 구하기",
    "category": "삼각비 활용",
    "tags": [
      "삼각비와 길이",
      "피타고라스 정리"
    ],
    "content": "다음 그림과 같이 $\\triangle\\mathrm{ABC}$에서 $\\overline{\\mathrm{AB}} = 8\\,\\mathrm{cm}$, $\\overline{\\mathrm{AC}} = 9\\,\\mathrm{cm}$, $\\angle\\mathrm{B} = 60^\\circ$이고 $\\angle\\mathrm{C}$가 예각일 때, $\\overline{\\mathrm{BC}}$의 길이는? (4점)",
    "choices": [
      "$(4 + 2\\sqrt{3})\\,\\mathrm{cm}$",
      "$(4 + \\sqrt{17})\\,\\mathrm{cm}$",
      "$(4 + \\sqrt{33})\\,\\mathrm{cm}$",
      "$(4 + \\sqrt{35})\\,\\mathrm{cm}$",
      "$(8 + \\sqrt{33})\\,\\mathrm{cm}$"
    ],
    "answer": "③",
    "solution": "꼭짓점 $\\mathrm{A}$에서 변 $\\mathrm{BC}$에 내린 수선의 발을 $\\mathrm{H}$라 하자.\n직각삼각형 $\\mathrm{ABH}$에서\n$$\\overline{\\mathrm{BH}} = 8\\cos 60^\\circ = 4\\,\\mathrm{cm}, \\qquad \\overline{\\mathrm{AH}} = 8\\sin 60^\\circ = 4\\sqrt{3}\\,\\mathrm{cm}$$\n직각삼각형 $\\mathrm{AHC}$에서 피타고라스 정리에 의해\n$$\\overline{\\mathrm{HC}} = \\sqrt{9^2 - (4\\sqrt{3})^2} = \\sqrt{81 - 48} = \\sqrt{33}\\,\\mathrm{cm}$$\n따라서 $\\overline{\\mathrm{BC}} = \\overline{\\mathrm{BH}} + \\overline{\\mathrm{HC}} = (4 + \\sqrt{33})\\,\\mathrm{cm}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_신흥중_2학기_중간_중3_유사2_plans/q08-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "수선의 발 $\\mathrm{H}$를 내려 $\\overline{\\mathrm{BH}}$와 $\\overline{\\mathrm{HC}}$를 각각 구한 뒤 합산한다.",
    "primaryMethod": "수선 $\\mathrm{AH}$로 $\\overline{\\mathrm{BH}}=4, \\overline{\\mathrm{AH}}=4\\sqrt{3}$을 구하고 $\\triangle\\mathrm{AHC}$에 피타고라스 정리를 적용한다.",
    "decisiveStep": "$\\angle\\mathrm{C}$가 예각이므로 $\\mathrm{H}$가 선분 $\\mathrm{BC}$ 위에 놓여 $\\overline{\\mathrm{BH}}+\\overline{\\mathrm{HC}}$가 됨을 확인하는 단계",
    "crossConceptKeys": [
      "CC_AUXILIARY_ALTITUDE",
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": "",
    "image": "assets/images/25_신흥중_2학기_중간_중3_유사2/q08-problem.svg",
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
    "conceptClusterKey": "둔각삼각형의 넓이와 둔각 조건으로 밑변 길이 역산",
    "category": "삼각비 활용",
    "tags": [
      "삼각형의 넓이",
      "둔각삼각형"
    ],
    "content": "다음 $\\triangle\\mathrm{ABC}$에서 $\\overline{\\mathrm{AB}} = 6\\,\\mathrm{cm}$, $\\angle\\mathrm{B} = 150^\\circ$이고 $\\triangle\\mathrm{ABC}$의 넓이가 $12\\,\\mathrm{cm}^2$일 때, $\\overline{\\mathrm{BC}}$의 길이는? (4점)",
    "choices": [
      "$4\\,\\mathrm{cm}$",
      "$5\\,\\mathrm{cm}$",
      "$6\\,\\mathrm{cm}$",
      "$4\\sqrt{3}\\,\\mathrm{cm}$",
      "$8\\,\\mathrm{cm}$"
    ],
    "answer": "⑤",
    "solution": "둔각삼각형 $\\mathrm{ABC}$의 넓이 공식에 의해\n$$\\dfrac{1}{2} \\times 6 \\times \\overline{\\mathrm{BC}} \\times \\sin(180^\\circ - 150^\\circ) = 12$$\n$$3 \\times \\overline{\\mathrm{BC}} \\times \\dfrac{1}{2} = 12 \\implies \\overline{\\mathrm{BC}} = 8\\,\\mathrm{cm}$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_신흥중_2학기_중간_중3_유사2_plans/q09-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "예각 넓이 순방향 계산에서 둔각 $150^\\circ$와 넓이를 주고 변 $\\overline{\\mathrm{BC}}$를 역추적하도록 전환했다.",
    "primaryMethod": "넓이 공식 $\\frac{1}{2}\\cdot 6\\cdot \\overline{\\mathrm{BC}}\\sin 30^\\circ = 12$를 푼다.",
    "decisiveStep": "$\\sin(180^\\circ - 150^\\circ) = \\sin 30^\\circ = \\frac{1}{2}$을 적용하는 단계",
    "crossConceptKeys": [
      "CC_TRIANGLE_AREA_TRIG",
      "CC_OBLIQUE_TRIANGLE_MEASURE"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "image": "assets/images/25_신흥중_2학기_중간_중3_유사2/q09-problem.svg",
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
    "conceptClusterKey": "정사각형 내분점 삼각형 넓이 등식으로 sin x° 구하기",
    "category": "삼각비 활용",
    "tags": [
      "정사각형",
      "삼각형의 넓이",
      "삼각비"
    ],
    "content": "다음 그림과 같이 한 변의 길이가 $6$인 정사각형 $\\mathrm{ABCD}$의 변 $\\mathrm{AD}$ 위에 $\\overline{\\mathrm{DE}} = 2$, 변 $\\mathrm{CD}$ 위에 $\\overline{\\mathrm{DF}} = 3$이 되도록 두 점 $\\mathrm{E}$, $\\mathrm{F}$를 잡았다. $\\angle\\mathrm{EBF} = x^\\circ$라 할 때, $\\sin x^\\circ$의 값은? (5점)",
    "choices": [
      "$\\dfrac{8\\sqrt{65}}{65}$",
      "$\\dfrac{6\\sqrt{65}}{65}$",
      "$\\dfrac{5\\sqrt{65}}{65}$",
      "$\\dfrac{4\\sqrt{65}}{65}$",
      "$\\dfrac{3\\sqrt{65}}{65}$"
    ],
    "answer": "④",
    "solution": "$\\overline{\\mathrm{AE}} = 6 - 2 = 4$, $\\overline{\\mathrm{CF}} = 6 - 3 = 3$이므로 직각삼각형 $\\mathrm{ABE}$, $\\mathrm{BCF}$에서 피타고라스 정리에 의해\n$$\\overline{\\mathrm{BE}} = \\sqrt{6^2 + 4^2} = \\sqrt{52} = 2\\sqrt{13}, \\qquad \\overline{\\mathrm{BF}} = \\sqrt{6^2 + 3^2} = \\sqrt{45} = 3\\sqrt{5}$$\n정사각형 $\\mathrm{ABCD}$의 넓이 $36$에서 세 직각삼각형의 넓이를 빼면\n$$\\triangle\\mathrm{EBF} = 36 - \\left(\\dfrac{1}{2}\\cdot 6\\cdot 4 + \\dfrac{1}{2}\\cdot 2\\cdot 3 + \\dfrac{1}{2}\\cdot 6\\cdot 3\\right) = 36 - (12 + 3 + 9) = 12$$\n한편 $\\triangle\\mathrm{EBF} = \\dfrac{1}{2} \\cdot \\overline{\\mathrm{BE}} \\cdot \\overline{\\mathrm{BF}} \\cdot \\sin x^\\circ$이므로\n$$\\dfrac{1}{2} \\times 2\\sqrt{13} \\times 3\\sqrt{5} \\times \\sin x^\\circ = 12 \\implies 3\\sqrt{65}\\sin x^\\circ = 12 \\implies \\sin x^\\circ = \\dfrac{4}{\\sqrt{65}} = \\dfrac{4\\sqrt{65}}{65}$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_신흥중_2학기_중간_중3_유사2_plans/q10-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중점이 아닌 비대칭 내분점 $\\overline{\\mathrm{DE}}=2, \\overline{\\mathrm{DF}}=3$을 설정해 넓이 등식으로 $\\sin x^\\circ$를 구하는 심화 문항이다.",
    "primaryMethod": "여집합 넓이로 $\\triangle\\mathrm{EBF}=12$를 구하고 $\\frac{1}{2}\\overline{\\mathrm{BE}}\\cdot\\overline{\\mathrm{BF}}\\sin x^\\circ = 12$를 푼다.",
    "decisiveStep": "두 빗변 $2\\sqrt{13}$과 $3\\sqrt{5}$의 곱을 $6\\sqrt{65}$로 구해 유리화하는 단계",
    "crossConceptKeys": [
      "CC_TRIANGLE_AREA_TRIG"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": "",
    "image": "assets/images/25_신흥중_2학기_중간_중3_유사2/q10-problem.svg",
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
    "conceptClusterKey": "75° 이등변삼각형의 빗변 구하기와 넓이 연계",
    "category": "삼각비 활용",
    "tags": [
      "이등변삼각형",
      "보조선",
      "삼각형의 넓이"
    ],
    "content": "다음 그림과 같이 $\\angle\\mathrm{B} = 75^\\circ$이고 밑변 $\\mathrm{BC}$의 길이가 $4\\sqrt{2}$인 이등변삼각형 $\\mathrm{ABC}$($\\overline{\\mathrm{AB}} = \\overline{\\mathrm{AC}}$)에서 $\\triangle\\mathrm{ABC}$의 넓이는? (5점)",
    "choices": [
      "$8 + 4\\sqrt{3}$",
      "$8 + 8\\sqrt{3}$",
      "$12 + 8\\sqrt{3}$",
      "$16 + 8\\sqrt{3}$",
      "$16 + 12\\sqrt{3}$"
    ],
    "answer": "④",
    "solution": "$\\overline{\\mathrm{AB}} = \\overline{\\mathrm{AC}}$이므로 $\\angle\\mathrm{C} = 75^\\circ$, $\\angle\\mathrm{A} = 30^\\circ$이다.\n꼭짓점 $\\mathrm{A}$에서 $\\overline{\\mathrm{BC}}$에 내린 수선의 발을 $\\mathrm{D}$라 하면 $\\overline{\\mathrm{BD}} = 2\\sqrt{2}$이고 $\\angle\\mathrm{BAD} = 15^\\circ$이다.\n선분 $\\mathrm{AD}$ 위에 $\\overline{\\mathrm{DE}} = \\overline{\\mathrm{BD}} = 2\\sqrt{2}$가 되도록 점 $\\mathrm{E}$를 잡으면 $\\triangle\\mathrm{BDE}$는 직각이등변삼각형이므로 $\\angle\\mathrm{DBE} = 45^\\circ$, $\\overline{\\mathrm{BE}} = 4$, $\\angle\\mathrm{ABE} = 30^\\circ$, $\\angle\\mathrm{AEB} = 135^\\circ$이다.\n점 $\\mathrm{A}$에서 $\\overline{\\mathrm{BE}}$의 연장선에 내린 수선의 발을 $\\mathrm{F}$라 하면 $\\overline{\\mathrm{AF}} = \\overline{\\mathrm{EF}}$이고 $\\overline{\\mathrm{BF}} = \\sqrt{3}\\,\\overline{\\mathrm{AF}}$이므로\n$$\\sqrt{3}\\,\\overline{\\mathrm{AF}} = 4 + \\overline{\\mathrm{AF}} \\implies \\overline{\\mathrm{AF}} = \\dfrac{4}{\\sqrt{3} - 1} = 2(\\sqrt{3} + 1)$$\n따라서 $\\overline{\\mathrm{AB}} = \\overline{\\mathrm{AC}} = 2\\overline{\\mathrm{AF}} = 4(\\sqrt{3} + 1)$이므로 $\\triangle\\mathrm{ABC}$의 넓이는\n$$\\triangle\\mathrm{ABC} = \\dfrac{1}{2} \\times \\{4(\\sqrt{3} + 1)\\}^2 \\times \\sin 30^\\circ = \\dfrac{1}{4} \\times 16(4 + 2\\sqrt{3}) = 16 + 8\\sqrt{3}$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_신흥중_2학기_중간_중3_유사2_plans/q11-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "보조선을 이용해 $\\overline{\\mathrm{AB}}$를 구한 뒤 끼인각 $30^\\circ$의 넓이 공식까지 연결해 넓이를 구하는 심화 문항이다.",
    "primaryMethod": "직각이등변삼각형 보조선으로 $\\overline{\\mathrm{AB}}=4(\\sqrt{3}+1)$을 구한 뒤 $\\frac{1}{2}\\overline{\\mathrm{AB}}^2\\sin 30^\\circ$로 넓이를 계산한다.",
    "decisiveStep": "$\n\\overline{\\mathrm{AB}}$ 길이를 구하는 데서 멈추지 않고 넓이 공식으로 완결하는 단계",
    "crossConceptKeys": [
      "CC_AUXILIARY_ALTITUDE",
      "CC_TRIANGLE_AREA_TRIG"
    ],
    "conditionKeys": [
      "COND_TRIANGLE_SIDES"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": "",
    "image": "assets/images/25_신흥중_2학기_중간_중3_유사2/q11-problem.svg",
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
    "conceptClusterKey": "직각삼각형 수선 분할에서 삼각비 변 표현 옳은 것 고르기",
    "category": "삼각비",
    "tags": [
      "삼각비와 길이",
      "직각삼각형"
    ],
    "content": "다음 그림과 같이 $\\angle\\mathrm{A} = 90^\\circ$, $\\angle\\mathrm{C} = 30^\\circ$, $\\overline{\\mathrm{AB}} = 6\\,\\mathrm{m}$인 직각삼각형 $\\mathrm{ABC}$의 꼭짓점 $\\mathrm{A}$에서 $\\overline{\\mathrm{BC}}$에 내린 수선의 발을 $\\mathrm{D}$라 할 때, 다음 중 옳은 것은? (4점)",
    "choices": [
      "$\\overline{\\mathrm{BD}} = \\overline{\\mathrm{AD}}\\tan 60^\\circ$",
      "$\\overline{\\mathrm{BC}} = 6\\sqrt{3}\\,\\mathrm{m}$",
      "$\\overline{\\mathrm{CD}} = \\overline{\\mathrm{AC}}\\cos 30^\\circ$",
      "$\\overline{\\mathrm{AD}} = \\overline{\\mathrm{AC}}\\cos 30^\\circ$",
      "$\\overline{\\mathrm{AC}} = 6\\,\\mathrm{m}$"
    ],
    "answer": "③",
    "solution": "$\\angle\\mathrm{A} = 90^\\circ$, $\\angle\\mathrm{C} = 30^\\circ$이므로 $\\angle\\mathrm{B} = 60^\\circ$이다.\n직각삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{AC}} = 6\\sqrt{3}\\,\\mathrm{m}$, $\\overline{\\mathrm{BC}} = 12\\,\\mathrm{m}$이다.\n직각삼각형 $\\mathrm{ACD}$에서 $\\overline{\\mathrm{AD}} = \\overline{\\mathrm{AC}}\\sin 30^\\circ$, $\\overline{\\mathrm{CD}} = \\overline{\\mathrm{AC}}\\cos 30^\\circ$이다.\n직각삼각형 $\\mathrm{ABD}$에서 $\\angle\\mathrm{BAD} = 30^\\circ$이므로 $\\overline{\\mathrm{BD}} = \\overline{\\mathrm{AD}}\\tan 30^\\circ$이다.\n따라서 옳은 것은 $\\overline{\\mathrm{CD}} = \\overline{\\mathrm{AC}}\\cos 30^\\circ$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_신흥중_2학기_중간_중3_유사2_plans/q12-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 각을 $\\angle\\mathrm{C}=30^\\circ$로 바꾸고 옳은 표현식을 고르도록 전환했다.",
    "primaryMethod": "수선으로 나뉜 두 직각삼각형 $\\mathrm{ACD}, \\mathrm{ABD}$에서 각 변의 삼각비 표현을 확인한다.",
    "decisiveStep": "$\\angle\\mathrm{C}=30^\\circ$에 대한 밑변이 $\\overline{\\mathrm{CD}}$이므로 $\\overline{\\mathrm{CD}}=\\overline{\\mathrm{AC}}\\cos 30^\\circ$임을 판별하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_RATIO_APPLICATION"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "image": "assets/images/25_신흥중_2학기_중간_중3_유사2/q12-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-059",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": "TPL_TRIG_APPLICATION_DIRECT_MEASURE"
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
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "반지름과 현의 길이로 중심거리 x 구하기",
    "category": "원의 성질",
    "tags": [
      "원과 직선",
      "현의 성질"
    ],
    "content": "다음 그림의 원 $\\mathrm{O}$에서 반지름의 길이가 $17\\,\\mathrm{cm}$이고 현 $\\mathrm{AB}$의 길이가 $30\\,\\mathrm{cm}$일 때, 원의 중심 $\\mathrm{O}$에서 현 $\\mathrm{AB}$까지의 거리 $x$의 값은? (3점)",
    "choices": [
      "$8\\,\\mathrm{cm}$",
      "$9\\,\\mathrm{cm}$",
      "$10\\,\\mathrm{cm}$",
      "$12\\,\\mathrm{cm}$",
      "$15\\,\\mathrm{cm}$"
    ],
    "answer": "①",
    "solution": "원의 중심 $\\mathrm{O}$에서 현 $\\mathrm{AB}$에 내린 수선의 발을 $\\mathrm{M}$이라 하면 수선은 현을 이등분하므로\n$$\\overline{\\mathrm{AM}} = \\dfrac{1}{2} \\times 30 = 15\\,\\mathrm{cm}$$\n직각삼각형 $\\mathrm{OAM}$에서 피타고라스 정리에 의해\n$$x = \\overline{\\mathrm{OM}} = \\sqrt{17^2 - 15^2} = \\sqrt{289 - 225} = \\sqrt{64} = 8\\,\\mathrm{cm}$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_신흥중_2학기_중간_중3_유사2_plans/q13-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반지름을 구하던 문항을 중심거리 $x$를 구하도록 전환하고 $8$-$15$-$17$ 삼쌍을 적용했다.",
    "primaryMethod": "현을 이등분해 반현 $15\\,\\mathrm{cm}$를 얻고 빗변 $17\\,\\mathrm{cm}$와 피타고라스 정리를 쓴다.",
    "decisiveStep": "$\\overline{\\mathrm{AM}}=15$를 구해 $17^2 - 15^2 = 8^2$을 계산하는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_CHORD_PERP_BISECTOR"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "image": "assets/images/25_신흥중_2학기_중간_중3_유사2/q13-problem.svg",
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
    "conceptClusterKey": "원의 넓이 조건으로 내접 정삼각형 둘레 역산",
    "category": "원의 성질",
    "tags": [
      "원과 직선",
      "정삼각형",
      "무게중심"
    ],
    "content": "다음 그림의 원 $\\mathrm{O}$에서 $\\overline{\\mathrm{OD}} \\perp \\overline{\\mathrm{AB}}$, $\\overline{\\mathrm{OE}} \\perp \\overline{\\mathrm{BC}}$, $\\overline{\\mathrm{OF}} \\perp \\overline{\\mathrm{AC}}$이고 $\\overline{\\mathrm{OD}} = \\overline{\\mathrm{OE}} = \\overline{\\mathrm{OF}}$이다. 원 $\\mathrm{O}$의 넓이가 $48\\pi\\,\\mathrm{cm}^2$일 때, $\\triangle\\mathrm{ABC}$의 둘레의 길이는? (4점)",
    "choices": [
      "$36\\,\\mathrm{cm}$",
      "$18\\sqrt{3}\\,\\mathrm{cm}$",
      "$24\\,\\mathrm{cm}$",
      "$18\\,\\mathrm{cm}$",
      "$12\\,\\mathrm{cm}$"
    ],
    "answer": "①",
    "solution": "원 $\\mathrm{O}$의 반지름의 길이를 $r\\,\\mathrm{cm}$라 하면 $\\pi r^2 = 48\\pi$이므로 $r = 4\\sqrt{3}\\,\\mathrm{cm}$이다.\n$\\overline{\\mathrm{OD}} = \\overline{\\mathrm{OE}} = \\overline{\\mathrm{OF}}$이므로 세 현의 길이 $\\overline{\\mathrm{AB}} = \\overline{\\mathrm{BC}} = \\overline{\\mathrm{CA}}$가 같아 $\\triangle\\mathrm{ABC}$는 정삼각형이고, 점 $\\mathrm{O}$는 $\\triangle\\mathrm{ABC}$의 무게중심과 같다.\n따라서 정삼각형 $\\mathrm{ABC}$의 높이 $h$는\n$$h = \\dfrac{3}{2} \\times 4\\sqrt{3} = 6\\sqrt{3}\\,\\mathrm{cm}$$\n한 변의 길이를 $a\\,\\mathrm{cm}$라 하면 $\\dfrac{\\sqrt{3}}{2}a = 6\\sqrt{3}$에서 $a = 12\\,\\mathrm{cm}$이므로 $\\triangle\\mathrm{ABC}$의 둘레의 길이는 $3 \\times 12 = 36\\,\\mathrm{cm}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_신흥중_2학기_중간_중3_유사2_plans/q14-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각형 변 길이로 원의 넓이를 구하던 문제를 원의 넓이 $48\\pi$로 정삼각형 둘레를 역산하도록 전환했다.",
    "primaryMethod": "원의 반지름 $4\\sqrt{3}$에서 정삼각형 높이 $6\\sqrt{3}$을 구하고 한 변 $12$의 3배를 구한다.",
    "decisiveStep": "무게중심 비 $2:1$을 역으로 적용해 높이 $h = \\frac{3}{2}r$을 구하는 단계",
    "crossConceptKeys": [
      "CC_EQUAL_CHORDS_EQUAL_DISTANCE"
    ],
    "conditionKeys": [
      "COND_TRIANGLE_SIDES"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": "",
    "image": "assets/images/25_신흥중_2학기_중간_중3_유사2/q14-problem.svg",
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
    "conceptClusterKey": "반지름과 활꼴 높이로 현의 길이 역산",
    "category": "원의 성질",
    "tags": [
      "원과 직선",
      "현의 성질"
    ],
    "content": "다음 그림과 같이 반지름의 길이가 $17\\,\\mathrm{cm}$인 원 $\\mathrm{O}$에서 $\\overline{\\mathrm{AB}} \\perp \\overline{\\mathrm{OC}}$이고 교점이 $\\mathrm{M}$이다. $\\overline{\\mathrm{CM}} = 9\\,\\mathrm{cm}$일 때, 현 $\\mathrm{AB}$의 길이는? (단, 점 $\\mathrm{M}$은 선분 $\\mathrm{OC}$ 위에 있다.) (4점)",
    "choices": [
      "$12\\,\\mathrm{cm}$",
      "$15\\,\\mathrm{cm}$",
      "$20\\,\\mathrm{cm}$",
      "$24\\,\\mathrm{cm}$",
      "$30\\,\\mathrm{cm}$"
    ],
    "answer": "⑤",
    "solution": "원 $\\mathrm{O}$의 반지름의 길이가 $17\\,\\mathrm{cm}$이고 $\\overline{\\mathrm{CM}} = 9\\,\\mathrm{cm}$이므로 $\\overline{\\mathrm{OM}} = 17 - 9 = 8\\,\\mathrm{cm}$이다.\n직각삼각형 $\\mathrm{OMA}$에서 피타고라스 정리에 의해\n$$\\overline{\\mathrm{AM}} = \\sqrt{17^2 - 8^2} = \\sqrt{289 - 64} = \\sqrt{225} = 15\\,\\mathrm{cm}$$\n원의 중심에서 현에 내린 수선은 현을 이등분하므로 $\\overline{\\mathrm{AB}} = 2\\overline{\\mathrm{AM}} = 30\\,\\mathrm{cm}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_신흥중_2학기_중간_중3_유사2_plans/q15-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반지름을 구하던 문제를 반지름 $17\\,\\mathrm{cm}$와 $\\overline{\\mathrm{CM}}=9\\,\\mathrm{cm}$로 현 $\\overline{\\mathrm{AB}}$를 구하도록 역전환했다.",
    "primaryMethod": "$\\overline{\\mathrm{OM}}=17-9=8$을 구하고 피타고라스 정리로 반현 $15$를 얻어 $2$배한다.",
    "decisiveStep": "반현 $\\overline{\\mathrm{AM}}=15$에서 멈추지 않고 전체 현 $\\overline{\\mathrm{AB}}=30$을 구하는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_CHORD_PERP_BISECTOR"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "image": "assets/images/25_신흥중_2학기_중간_중3_유사2/q15-problem.svg",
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
    "conceptClusterKey": "삼각형 내심 중심 원의 세 현 합과 거리로 반지름 구하기",
    "category": "원의 성질",
    "tags": [
      "내심",
      "현의 성질"
    ],
    "content": "다음 그림에서 점 $\\mathrm{I}$는 $\\triangle\\mathrm{ABC}$의 내심이며 원의 중심이다. 원이 삼각형의 세 변과 만나서 생기는 세 현 $\\mathrm{DE}$, $\\mathrm{FG}$, $\\mathrm{HJ}$의 길이의 합이 $36\\,\\mathrm{cm}$이고, 점 $\\mathrm{I}$에서 변 $\\mathrm{AB}$까지의 거리가 $8\\,\\mathrm{cm}$일 때, 이 원의 반지름의 길이는? (4점)",
    "choices": [
      "$6\\,\\mathrm{cm}$",
      "$8\\,\\mathrm{cm}$",
      "$10\\,\\mathrm{cm}$",
      "$12\\,\\mathrm{cm}$",
      "$14\\,\\mathrm{cm}$"
    ],
    "answer": "③",
    "solution": "점 $\\mathrm{I}$는 $\\triangle\\mathrm{ABC}$의 내심이므로 세 변 $\\mathrm{AB}$, $\\mathrm{BC}$, $\\mathrm{CA}$까지의 거리가 모두 $8\\,\\mathrm{cm}$로 같다.\n원의 중심에서 같은 거리에 있는 현의 길이는 같으므로 $\\overline{\\mathrm{DE}} = \\overline{\\mathrm{FG}} = \\overline{\\mathrm{HJ}} = \\dfrac{36}{3} = 12\\,\\mathrm{cm}$이다.\n중심 $\\mathrm{I}$에서 현 $\\mathrm{DE}$에 내린 수선은 현을 이등분하므로 반현의 길이는 $6\\,\\mathrm{cm}$이고, 따라서 원의 반지름의 길이는\n$$\\sqrt{6^2 + 8^2} = \\sqrt{36 + 64} = 10\\,\\mathrm{cm}$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_신흥중_2학기_중간_중3_유사2_plans/q16-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 현의 합을 구하던 문항을 세 현의 합과 내심 거리를 주고 원의 반지름을 구하도록 발전시켰다.",
    "primaryMethod": "세 현이 같으므로 한 현의 길이 $12\\,\\mathrm{cm}$를 구하고 반현 $6\\,\\mathrm{cm}$와 거리 $8\\,\\mathrm{cm}$로 반지름을 구한다.",
    "decisiveStep": "내심에서 세 변까지 거리가 같으므로 세 현의 길이가 모두 같음을 이용해 $36\\div 3 = 12$를 얻는 단계",
    "crossConceptKeys": [
      "CC_EQUAL_CHORDS_EQUAL_DISTANCE"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": "",
    "image": "assets/images/25_신흥중_2학기_중간_중3_유사2/q16-problem.svg",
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
    "conceptClusterKey": "접선 이등변삼각형의 밑각으로 중심각 AOB 역산",
    "category": "원의 성질",
    "tags": [
      "원의 접선",
      "이등변삼각형"
    ],
    "content": "다음 그림에서 두 직선 $\\mathrm{PA}$, $\\mathrm{PB}$가 원 $\\mathrm{O}$의 접선이고 두 점 $\\mathrm{A}$, $\\mathrm{B}$가 접점일 때, $\\angle\\mathrm{PAB} = 64^\\circ$이면 $\\angle\\mathrm{AOB}$의 크기는? (4점)",
    "choices": [
      "$128^\\circ$",
      "$116^\\circ$",
      "$90^\\circ$",
      "$64^\\circ$",
      "$52^\\circ$"
    ],
    "answer": "①",
    "solution": "원 밖의 한 점 $\\mathrm{P}$에서 원에 그은 두 접선의 길이는 같으므로 $\\overline{\\mathrm{PA}} = \\overline{\\mathrm{PB}}$이다.\n$\\triangle\\mathrm{PAB}$는 이등변삼각형이므로 $\\angle\\mathrm{PBA} = \\angle\\mathrm{PAB} = 64^\\circ$이고,\n$$\\angle\\mathrm{APB} = 180^\\circ - (64^\\circ + 64^\\circ) = 52^\\circ$$\n사각형 $\\mathrm{OAPB}$에서 $\\angle\\mathrm{OAP} = \\angle\\mathrm{OBP} = 90^\\circ$이므로\n$$\\angle\\mathrm{AOB} = 180^\\circ - 52^\\circ = 128^\\circ$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_신흥중_2학기_중간_중3_유사2_plans/q17-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\angle\\mathrm{APB}$에서 $\\angle\\mathrm{PAB}$를 구하던 문제를 $\\angle\\mathrm{PAB}$에서 중심각 $\\angle\\mathrm{AOB}$를 구하도록 역전환했다.",
    "primaryMethod": "이등변삼각형에서 $\\angle\\mathrm{APB}=52^\\circ$를 구한 뒤 사각형 내각합으로 $\\angle\\mathrm{AOB}=128^\\circ$를 구한다.",
    "decisiveStep": "$\\angle\\mathrm{APB}$가 아니라 중심각 $\\angle\\mathrm{AOB}=180^\\circ-52^\\circ$까지 구하는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_TANGENT_LENGTH"
    ],
    "conditionKeys": [
      "COND_TRIANGLE_SIDES"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "image": "assets/images/25_신흥중_2학기_중간_중3_유사2/q17-problem.svg",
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
    "conceptClusterKey": "직사각형 내접원 접선과 삼각형 DEC의 둘레",
    "category": "원의 성질",
    "tags": [
      "원의 접선",
      "직사각형",
      "둘레의 길이"
    ],
    "content": "다음 그림에서 원 $\\mathrm{O}$는 직사각형 $\\mathrm{ABCD}$의 세 변 $\\mathrm{AB}$, $\\mathrm{AD}$, $\\mathrm{BC}$와 접하고, $\\overline{\\mathrm{AB}} = 10$, $\\overline{\\mathrm{AD}} = 12$이다. 변 $\\mathrm{BC}$ 위의 점 $\\mathrm{E}$에 대하여 $\\overline{\\mathrm{DE}}$가 원 $\\mathrm{O}$의 접선일 때, $\\triangle\\mathrm{DEC}$의 둘레의 길이는? (4점)",
    "choices": [
      "$22$",
      "$24$",
      "$26$",
      "$28$",
      "$30$"
    ],
    "answer": "②",
    "solution": "원 $\\mathrm{O}$는 직사각형의 두 변 $\\mathrm{AD}$, $\\mathrm{BC}$에 접하므로 지름은 $\\overline{\\mathrm{AB}} = 10$, 반지름은 $5$이다.\n$\\overline{\\mathrm{AD}}$, $\\overline{\\mathrm{BC}}$, $\\overline{\\mathrm{DE}}$와 원 $\\mathrm{O}$의 접점을 각각 $\\mathrm{U}$, $\\mathrm{V}$, $\\mathrm{T}$라 하면 $\\overline{\\mathrm{AU}} = \\overline{\\mathrm{BV}} = 5$이므로\n$$\\overline{\\mathrm{DT}} = \\overline{\\mathrm{DU}} = 12 - 5 = 7$$\n$\\overline{\\mathrm{EC}} = x$라 하면 $\\overline{\\mathrm{BE}} = 12 - x$이므로 $\\overline{\\mathrm{ET}} = \\overline{\\mathrm{EV}} = (12 - x) - 5 = 7 - x$이다.\n따라서 $\\overline{\\mathrm{DE}} = \\overline{\\mathrm{DT}} + \\overline{\\mathrm{TE}} = 7 + (7 - x) = 14 - x$이다.\n그러므로 $\\triangle\\mathrm{DEC}$의 둘레의 길이는\n$$\\overline{\\mathrm{DC}} + \\overline{\\mathrm{EC}} + \\overline{\\mathrm{DE}} = 10 + x + (14 - x) = 24$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_신흥중_2학기_중간_중3_유사2_plans/q18-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "피타고라스 정리로 $x$를 구하지 않고도 접선 길이 성질만으로 미지수 $x$가 소거되어 $\\triangle\\mathrm{DEC}$의 둘레가 $2\\overline{\\mathrm{AD}}$가 됨을 파악해야 하는 심화 문항이다.",
    "primaryMethod": "$\\overline{\\mathrm{EC}}=x$로 두어 $\\overline{\\mathrm{DE}}=14-x$를 얻고 세 변을 더해 $x$를 소거한다.",
    "decisiveStep": "$\n\\overline{\\mathrm{EC}} = x$와 $\\overline{\\mathrm{DE}} = 14 - x$를 더해 $x$가 상쇄됨을 파악하는 단계",
    "crossConceptKeys": [
      "CC_RECTANGLE_INSCRIBED_CIRCLE_TANGENT",
      "CC_CIRCLE_TANGENT_LENGTH"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": "",
    "image": "assets/images/25_신흥중_2학기_중간_중3_유사2/q18-problem.svg",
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
    "conceptClusterKey": "직각삼각형 내접원 반지름 조건으로 빗변 길이 역산",
    "category": "원의 성질",
    "tags": [
      "내접원",
      "직각삼각형",
      "피타고라스 정리"
    ],
    "content": "다음 그림에서 $\\triangle\\mathrm{ABC}$는 $\\angle\\mathrm{C} = 90^\\circ$인 직각삼각형이고, 원 $\\mathrm{O}$는 $\\triangle\\mathrm{ABC}$의 내접원이다. $\\overline{\\mathrm{AC}} = 12\\,\\mathrm{cm}$이고 원 $\\mathrm{O}$의 반지름의 길이가 $4\\,\\mathrm{cm}$일 때, 빗변 $\\mathrm{AB}$의 길이는? (4점)",
    "choices": [
      "$18\\,\\mathrm{cm}$",
      "$20\\,\\mathrm{cm}$",
      "$22\\,\\mathrm{cm}$",
      "$24\\,\\mathrm{cm}$",
      "$26\\,\\mathrm{cm}$"
    ],
    "answer": "②",
    "solution": "내접원 $\\mathrm{O}$가 변 $\\mathrm{AC}$, $\\mathrm{BC}$, $\\mathrm{AB}$와 만나는 접점을 각각 $\\mathrm{D}$, $\\mathrm{E}$, $\\mathrm{F}$라 하자.\n$\\angle\\mathrm{C} = 90^\\circ$이고 내접원의 반지름이 $4\\,\\mathrm{cm}$이므로 $\\overline{\\mathrm{CD}} = \\overline{\\mathrm{CE}} = 4\\,\\mathrm{cm}$이다.\n$\\overline{\\mathrm{AC}} = 12\\,\\mathrm{cm}$이므로 $\\overline{\\mathrm{AF}} = \\overline{\\mathrm{AD}} = 12 - 4 = 8\\,\\mathrm{cm}$이다.\n$\\overline{\\mathrm{BC}} = a\\,\\mathrm{cm}$라 하면 $\\overline{\\mathrm{BF}} = \\overline{\\mathrm{BE}} = (a - 4)\\,\\mathrm{cm}$이므로 $\\overline{\\mathrm{AB}} = 8 + (a - 4) = (a + 4)\\,\\mathrm{cm}$이다.\n직각삼각형 $\\mathrm{ABC}$에서 피타고라스 정리에 의해\n$$12^2 + a^2 = (a + 4)^2 \\implies 144 + a^2 = a^2 + 8a + 16 \\implies 8a = 128 \\implies a = 16$$\n따라서 빗변 $\\overline{\\mathrm{AB}} = 16 + 4 = 20\\,\\mathrm{cm}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_신흥중_2학기_중간_중3_유사2_plans/q19-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 직각변으로 내접원 반지름을 구하던 문제를 반지름 $4\\,\\mathrm{cm}$와 한 변으로 빗변을 역산하도록 전환했다.",
    "primaryMethod": "$\\overline{\\mathrm{BC}}=a$로 두어 $\\overline{\\mathrm{AB}}=a+4$를 세우고 피타고라스 방정식에서 $a=16$을 구한다.",
    "decisiveStep": "내접원 접선 성질로 $\\overline{\\mathrm{AB}} = a + 4$를 표현하는 단계",
    "crossConceptKeys": [
      "CC_INSCRIBED_CIRCLE",
      "CC_CIRCLE_TANGENT_LENGTH"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": "",
    "image": "assets/images/25_신흥중_2학기_중간_중3_유사2/q19-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-072",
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "반원에 외접하는 사다리꼴의 넓이 구하기",
    "category": "원의 성질",
    "tags": [
      "원의 접선",
      "사다리꼴의 넓이",
      "피타고라스 정리"
    ],
    "content": "다음 그림과 같이 $\\overline{\\mathrm{DA}}$, $\\overline{\\mathrm{EB}}$, $\\overline{\\mathrm{DE}}$는 지름이 $\\overline{\\mathrm{AB}}$인 반원 $\\mathrm{O}$의 접선이고, $\\mathrm{A}$, $\\mathrm{B}$, $\\mathrm{C}$는 그 접점이다. $\\overline{\\mathrm{DA}} = 6\\,\\mathrm{cm}$, $\\overline{\\mathrm{EB}} = 12\\,\\mathrm{cm}$일 때, 사각형 $\\mathrm{ABED}$의 넓이는? (4점)",
    "choices": [
      "$60\\sqrt{2}\\,\\mathrm{cm}^2$",
      "$84\\sqrt{2}\\,\\mathrm{cm}^2$",
      "$108\\sqrt{2}\\,\\mathrm{cm}^2$",
      "$132\\sqrt{2}\\,\\mathrm{cm}^2$",
      "$156\\sqrt{2}\\,\\mathrm{cm}^2$"
    ],
    "answer": "③",
    "solution": "원 밖의 한 점에서 원에 그은 두 접선의 길이는 같으므로 $\\overline{\\mathrm{DC}} = \\overline{\\mathrm{DA}} = 6\\,\\mathrm{cm}$, $\\overline{\\mathrm{EC}} = \\overline{\\mathrm{EB}} = 12\\,\\mathrm{cm}$이다.\n따라서 $\\overline{\\mathrm{DE}} = 6 + 12 = 18\\,\\mathrm{cm}$이다.\n점 $\\mathrm{D}$에서 $\\overline{\\mathrm{EB}}$에 내린 수선의 발을 $\\mathrm{H}$라 하면 $\\overline{\\mathrm{EH}} = 12 - 6 = 6\\,\\mathrm{cm}$이므로 직각삼각형 $\\mathrm{DHE}$에서\n$$\\overline{\\mathrm{AB}} = \\overline{\\mathrm{DH}} = \\sqrt{18^2 - 6^2} = \\sqrt{324 - 36} = \\sqrt{288} = 12\\sqrt{2}\\,\\mathrm{cm}$$\n따라서 사다리꼴 $\\mathrm{ABED}$의 넓이는\n$$\\dfrac{1}{2} \\times (6 + 12) \\times 12\\sqrt{2} = 108\\sqrt{2}\\,\\mathrm{cm}^2$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_신흥중_2학기_중간_중3_유사2_plans/q20-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "수선 $\\overline{\\mathrm{CF}}$ 대신 사다리꼴 전체 넓이를 구하기 위해 보조선 $\\overline{\\mathrm{DH}}$를 내려 높이 $\\overline{\\mathrm{AB}}$를 구하는 심화 문항이다.",
    "primaryMethod": "$\\overline{\\mathrm{DE}}=18$과 수선 $\\overline{\\mathrm{DH}}$로 지름 $\\overline{\\mathrm{AB}}=12\\sqrt{2}$를 구해 사다리꼴 넓이를 계산한다.",
    "decisiveStep": "수선 $\\overline{\\mathrm{DH}}$를 그어 사다리꼴의 높이 $\\overline{\\mathrm{AB}}=12\\sqrt{2}$를 구하는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_TANGENT_LENGTH",
      "CC_AUXILIARY_ALTITUDE"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": "",
    "image": "assets/images/25_신흥중_2학기_중간_중3_유사2/q20-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-072",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_LENGTH"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "서술형 1",
    "sourceOrdinal": 21,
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
    "conceptClusterKey": "사인 조건으로 직각삼각형 변과 코사인·탄젠트 구하기",
    "category": "삼각비",
    "tags": [
      "삼각비의 뜻",
      "피타고라스 정리",
      "서술형"
    ],
    "content": "[서술형 1] 다음 $\\angle\\mathrm{C} = 90^\\circ$인 직각삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{BC}} = 4\\,\\mathrm{cm}$, $\\sin A = \\dfrac{2}{3}$일 때, $\\cos A$와 $\\tan A$의 값을 각각 구하는 과정과 답을 쓰시오. (5점)",
    "choices": [],
    "answer": "$\\cos A = \\dfrac{\\sqrt{5}}{3}$, $\\tan A = \\dfrac{2\\sqrt{5}}{5}$",
    "solution": "$\\angle\\mathrm{C} = 90^\\circ$인 직각삼각형 $\\mathrm{ABC}$에서 $\\sin A = \\dfrac{\\overline{\\mathrm{BC}}}{\\overline{\\mathrm{AB}}} = \\dfrac{2}{3}$이다.\n$\\overline{\\mathrm{BC}} = 4\\,\\mathrm{cm}$이므로 $\\dfrac{4}{\\overline{\\mathrm{AB}}} = \\dfrac{2}{3}$, 즉 $\\overline{\\mathrm{AB}} = 6\\,\\mathrm{cm}$이다.\n피타고라스 정리에 의해\n$$\\overline{\\mathrm{AC}} = \\sqrt{6^2 - 4^2} = \\sqrt{36 - 16} = \\sqrt{20} = 2\\sqrt{5}\\,\\mathrm{cm}$$\n따라서\n$$\\cos A = \\dfrac{2\\sqrt{5}}{6} = \\dfrac{\\sqrt{5}}{3}, \\qquad \\tan A = \\dfrac{4}{2\\sqrt{5}} = \\dfrac{2}{\\sqrt{5}} = \\dfrac{2\\sqrt{5}}{5}$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_신흥중_2학기_중간_중3_유사2_plans/q21-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\tan A$ 조건에서 $\\sin A$ 조건으로 바꾸고 $\\cos A$와 $\\tan A$를 모두 구하도록 서술형을 구성했다.",
    "primaryMethod": "$\\sin A=\\frac{2}{3}$에서 $\\overline{\\mathrm{AB}}=6$을 구하고 $\\overline{\\mathrm{AC}}=2\\sqrt{5}$를 얻어 두 삼각비를 계산한다.",
    "decisiveStep": "분모 $\\sqrt{5}$를 유리화하여 $\\tan A = \\frac{2\\sqrt{5}}{5}$로 답하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_RATIO_DEFINITIONS"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "image": "assets/images/25_신흥중_2학기_중간_중3_유사2/q21-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-056",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_BASIC_RELATION"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "서술형 2",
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
    "conceptClusterKey": "열기구 높이와 양 끝 올려본각으로 두 지점 거리 역산",
    "category": "삼각비 활용",
    "tags": [
      "올려본각",
      "거리 구하기",
      "서술형"
    ],
    "content": "[서술형 2] 다음 그림과 같이 두 지점 $\\mathrm{A}$와 $\\mathrm{B}$에서 하늘에 떠 있는 열기구 $\\mathrm{C}$를 올려본 각의 크기가 각각 $30^\\circ$와 $45^\\circ$이다. 열기구 $\\mathrm{C}$에서 선분 $\\mathrm{AB}$에 내린 수선의 발을 $\\mathrm{H}$라 할 때 지면에서 열기구까지의 높이 $\\overline{\\mathrm{CH}}$가 $30\\,\\mathrm{m}$이면 두 지점 $\\mathrm{A}$와 $\\mathrm{B}$ 사이의 거리를 구하는 과정과 답을 쓰시오. (6점)",
    "choices": [],
    "answer": "$30(\\sqrt{3} + 1)\\,\\mathrm{m}$",
    "solution": "직각삼각형 $\\mathrm{ACH}$에서 $\\angle\\mathrm{CAH} = 30^\\circ$, $\\overline{\\mathrm{CH}} = 30\\,\\mathrm{m}$이므로\n$$\\overline{\\mathrm{AH}} = \\dfrac{\\overline{\\mathrm{CH}}}{\\tan 30^\\circ} = \\dfrac{30}{\\frac{\\sqrt{3}}{3}} = 30\\sqrt{3}\\,\\mathrm{m}$$\n직각삼각형 $\\mathrm{BCH}$에서 $\\angle\\mathrm{CBH} = 45^\\circ$, $\\overline{\\mathrm{CH}} = 30\\,\\mathrm{m}$이므로\n$$\\overline{\\mathrm{BH}} = \\dfrac{\\overline{\\mathrm{CH}}}{\\tan 45^\\circ} = \\dfrac{30}{1} = 30\\,\\mathrm{m}$$\n점 $\\mathrm{H}$가 선분 $\\mathrm{AB}$ 위에 있으므로 두 지점 $\\mathrm{A}$와 $\\mathrm{B}$ 사이의 거리는\n$$\\overline{\\mathrm{AB}} = \\overline{\\mathrm{AH}} + \\overline{\\mathrm{BH}} = 30\\sqrt{3} + 30 = 30(\\sqrt{3} + 1)\\,\\mathrm{m}$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_신흥중_2학기_중간_중3_유사2_plans/q22-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "거리를 주고 높이를 구하던 문항을 높이 $30\\,\\mathrm{m}$와 각도 $30^\\circ, 45^\\circ$를 주고 거리를 구하도록 역전환했다.",
    "primaryMethod": "$\\overline{\\mathrm{AH}} = \\frac{30}{\\tan 30^\\circ}$, $\\overline{\\mathrm{BH}} = \\frac{30}{\\tan 45^\\circ}$를 각각 구해 더한다.",
    "decisiveStep": "두 직각삼각형에서 구한 밑변 $\\overline{\\mathrm{AH}}$와 $\\overline{\\mathrm{BH}}$를 합산하는 단계",
    "crossConceptKeys": [
      "CC_ELEVATION_ANGLE"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "image": "assets/images/25_신흥중_2학기_중간_중3_유사2/q22-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-064",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": null
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "서술형 3",
    "sourceOrdinal": 23,
    "points": 4.0,
    "score": 4.0,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "깨진 원형 접시 복원을 위한 원의 중심 작도 설명",
    "category": "원의 성질",
    "tags": [
      "원과 직선",
      "원의 중심",
      "작도",
      "서술형"
    ],
    "content": "[서술형 3] 다음은 원 모양의 접시가 세 조각으로 깨진 것이다. 세 학생이 원의 중심을 찾아 깨지기 전의 접시 모양을 복원하려고 한다. 아래 세 학생 중에서 옳게 말한 사람을 찾고, 원의 중심을 찾는 방법을 설명하시오. (4점)<br>민서: 원호 위의 서로 다른 세 점을 잡아 두 현을 긋고, 각 현의 수직이등분선의 교점을 찾으면 돼.<br>태오: 조각이 반원보다 작으면 원의 중심이 조각 밖에 있으므로 중심을 찾을 수 없어.<br>유나: 현을 하나만 긋고 그 현의 수직이등분선의 중점을 잡으면 원의 중심이야.",
    "choices": [],
    "answer": "민서. 원호 위의 서로 다른 세 점으로 두 현을 긋고, 두 현의 수직이등분선이 만나는 점을 찾는다.",
    "solution": "옳게 말한 학생은 민서이다.\n원의 성질에 의해 현의 수직이등분선은 항상 원의 중심을 지난다.\n따라서 깨진 조각의 원호 위에서 서로 다른 세 점 $\\mathrm{A}$, $\\mathrm{B}$, $\\mathrm{C}$를 잡아 두 현 $\\mathrm{AB}$, $\\mathrm{BC}$를 긋고, 두 현의 수직이등분선을 각각 작도하여 연장하면 두 직선이 만나는 교점이 원의 중심이 된다.\n중심이 조각 바깥에 있더라도 수직이등분선을 연장하여 교점을 찾을 수 있으며, 현 하나의 수직이등분선만으로는 중심의 정확한 위치를 하나로 결정할 수 없다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_신흥중_2학기_중간_중3_유사2_plans/q23-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "옳게 말한 학생의 내용 자체에 작도 핵심 조건을 배치하고, 오답 학생들의 오류를 명확히 구분해 서술하도록 재구성했다.",
    "primaryMethod": "현의 수직이등분선이 원의 중심을 지난다는 성질로 민서가 옳음을 밝히고 두 현의 작도법을 서술한다.",
    "decisiveStep": "두 현이 필요한 이유와 중심이 조각 밖에 있어도 연장선 교점으로 찾을 수 있음을 설명하는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_CENTER_CONSTRUCTION",
      "CC_CIRCLE_CHORD_PERP_BISECTOR"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "image": "assets/images/25_신흥중_2학기_중간_중3_유사2/q23-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-068",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_CHORD_PERP_BISECTOR"
  },
  {
    "id": 24,
    "sourceQid": "24",
    "sourceQuestionNo": "24",
    "displayNo": "서술형 4",
    "sourceOrdinal": 24,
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
    "conceptClusterKey": "직각을 이루는 두 접선 사각형에서 부채꼴을 뺀 넓이",
    "category": "원의 성질",
    "tags": [
      "원의 접선",
      "부채꼴의 넓이",
      "서술형"
    ],
    "content": "[서술형 4] 다음 그림에서 두 반직선 $\\mathrm{PA}$, $\\mathrm{PB}$는 반지름의 길이가 $6\\,\\mathrm{cm}$인 원 $\\mathrm{O}$의 접선이고 두 점 $\\mathrm{A}$, $\\mathrm{B}$는 각각 그 접점이다. $\\angle\\mathrm{APB} = 90^\\circ$일 때, 사각형 $\\mathrm{PAOB}$에서 부채꼴 $\\mathrm{AOB}$를 제외한 남은 부분의 넓이를 구하는 과정과 답을 쓰시오. (5점)",
    "choices": [],
    "answer": "$(36 - 9\\pi)\\,\\mathrm{cm}^2$",
    "solution": "접선과 반지름은 접점에서 수직이므로 $\\angle\\mathrm{OAP} = \\angle\\mathrm{OBP} = 90^\\circ$이다.\n$\\angle\\mathrm{APB} = 90^\\circ$이고 $\\overline{\\mathrm{OA}} = \\overline{\\mathrm{OB}} = 6\\,\\mathrm{cm}$이므로 사각형 $\\mathrm{PAOB}$는 한 변의 길이가 $6\\,\\mathrm{cm}$인 정사각형이다.\n따라서 사각형 $\\mathrm{PAOB}$의 넓이는 $6 \\times 6 = 36\\,\\mathrm{cm}^2$이다.\n한편 중심각 $\\angle\\mathrm{AOB} = 90^\\circ$이므로 부채꼴 $\\mathrm{AOB}$의 넓이는\n$$\\pi \\times 6^2 \\times \\dfrac{90^\\circ}{360^\\circ} = 9\\pi\\,\\mathrm{cm}^2$$\n그러므로 남은 부분의 넓이는 $(36 - 9\\pi)\\,\\mathrm{cm}^2$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_신흥중_2학기_중간_중3_유사2_plans/q24-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\angle\\mathrm{APB}=60^\\circ$에서 $90^\\circ$로 전환해 정사각형과 사분원의 넓이 차로 구하도록 재구성했다.",
    "primaryMethod": "$\\square\\mathrm{PAOB}$가 한 변 $6$인 정사각형임을 파악하고 중심각 $90^\\circ$인 부채꼴 넓이 $9\\pi$를 뺀다.",
    "decisiveStep": "접선 수직($90^\\circ$)과 $\\angle\\mathrm{APB}=90^\\circ$, $\\overline{\\mathrm{OA}}=\\overline{\\mathrm{OB}}$로부터 정사각형임을 밝히는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_TANGENT_LENGTH",
      "CC_CIRCLE_SECTOR_AREA"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "image": "assets/images/25_신흥중_2학기_중간_중3_유사2/q24-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-070",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENCY_CONDITION"
  }
];
