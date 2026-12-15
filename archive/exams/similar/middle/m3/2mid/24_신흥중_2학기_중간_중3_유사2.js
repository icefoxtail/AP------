window.examTitle = "24_신흥중_2학기_중간_중3_유사2";
window.examDisplayTitle = "2024 신흥중 2학기 중간고사 중3 수학 유사2";
window.examMeta = {
  "stem": "24_신흥중_2학기_중간_중3_유사2",
  "sourceArchiveFile": "original/middle/m3/2mid/24_신흥중_2학기_중간_중3_수학.js",
  "examFolder": "2mid",
  "grade": "중3",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 24,
  "totalScore": 100.0,
  "ans_seq": [
    "3+5",
    1,
    5,
    4,
    1,
    2,
    4,
    3,
    1,
    2,
    2,
    "2+4",
    3,
    1,
    3,
    4,
    5,
    3,
    2,
    5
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
    "conceptClusterKey": "직각삼각형에서 기준각 A와 B의 삼각비 판별",
    "category": "삼각비",
    "tags": [
      "삼각비의 뜻",
      "다중선택"
    ],
    "content": "다음 직각삼각형 $\\mathrm{ABC}$($\\angle\\mathrm{C}=90^\\circ$, $\\overline{\\mathrm{AB}}=25$, $\\overline{\\mathrm{AC}}=24$, $\\overline{\\mathrm{BC}}=7$)에서 옳지 않은 것을 모두 고르면? (정답 2개) (3점)",
    "choices": [
      "$\\sin A=\\dfrac{7}{25}$",
      "$\\cos A=\\dfrac{24}{25}$",
      "$\\tan A=\\dfrac{24}{7}$",
      "$\\sin B=\\dfrac{24}{25}$",
      "$\\cos B=\\dfrac{24}{25}$"
    ],
    "answer": "③, ⑤",
    "solution": "$\\angle\\mathrm{C}=90^\\circ$이므로 빗변은 $\\overline{\\mathrm{AB}}=25$이다.\n각 $A$에 대하여 $\\sin A = \\dfrac{7}{25}$, $\\cos A = \\dfrac{24}{25}$, $\\tan A = \\dfrac{7}{24}$이므로 ③은 옳지 않다.\n각 $B$에 대하여 $\\sin B = \\dfrac{24}{25}$, $\\cos B = \\dfrac{7}{25}$이므로 ⑤도 옳지 않다.\n따라서 옳지 않은 것은 ③, ⑤이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "24_신흥중_2학기_중간_중3_유사2_plans/q01-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "7-24-25 피타고라스 삼각형으로 수치를 바꾸고 정답 조합을 ③, ⑤로 재배치했다.",
    "primaryMethod": "기준각 $A, B$에 따라 대변과 이웃변을 구분하여 각 삼각비 값을 검증한다.",
    "decisiveStep": "$\\tan A=\\frac{7}{24}$와 $\\cos B=\\frac{7}{25}$임을 확인해 오답 두 개를 찾는 단계",
    "crossConceptKeys": [
      "CC_TRIG_RATIO_DEFINITIONS"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/24_신흥중_2학기_중간_중3_유사2/q01-problem.svg",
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
    "conceptClusterKey": "직각삼각형 내부 수선에 의한 같은 크기의 각과 삼각비의 합",
    "category": "삼각비",
    "tags": [
      "삼각비의 뜻",
      "직각삼각형의 닮음"
    ],
    "content": "직각삼각형 $ABC$에서 $\\angle C=90^\\circ$, $AC=8$, $BC=15$이다. 점 $C$에서 빗변 $AB$에 내린 수선의 발을 $D$라 하자. $\\angle BAC=x$, $\\angle BCD=y$일 때, $\\sin x+\\cos y$의 값은? (4점)",
    "choices": [
      "$\\dfrac{23}{17}$",
      "$\\dfrac{20}{17}$",
      "$\\dfrac{16}{17}$",
      "$\\dfrac{15}{17}$",
      "$\\dfrac{8}{17}$"
    ],
    "answer": "①",
    "solution": "큰 직각삼각형의 빗변의 길이는 $\\sqrt{8^2 + 15^2} = \\sqrt{64 + 225} = \\sqrt{289} = 17$이다.\n$\\sin x = \\dfrac{15}{17}$이고, $x$와 $y$가 모두 $\\angle ABC$의 여각이므로 $y = x$이다.\n따라서 $\\cos y = \\cos x = \\dfrac{8}{17}$이므로\n$$\\sin x + \\cos y = \\dfrac{15}{17} + \\dfrac{8}{17} = \\dfrac{23}{17}$$\n따라서 정답은 ①이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "24_신흥중_2학기_중간_중3_유사2_plans/q02-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "8-15-17 직각삼각형으로 수치를 변경해 닮음각 y=x와 삼각비 합을 확인한다.",
    "primaryMethod": "피타고라스 정리로 빗변 $17$을 구한 뒤 $y=x$를 이용해 $\\sin x+\\cos x$를 계산한다.",
    "decisiveStep": "닮음에 의해 $y=x$임을 파악하고 $\\frac{15}{17}+\\frac{8}{17}$을 계산하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_RATIO_DEFINITIONS",
      "CC_TRIANGLE_SIMILARITY"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/24_신흥중_2학기_중간_중3_유사2/q02-problem.svg",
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
    "conceptClusterKey": "특수각의 삼각비 사칙연산",
    "category": "삼각비",
    "tags": [
      "특수각의 삼각비",
      "혼합 계산"
    ],
    "content": "$4\\cos 60^\\circ - \\tan 60^\\circ + 2\\sin 90^\\circ - 5\\sin 0^\\circ$의 값은? (3점)",
    "choices": [
      "$2+\\sqrt{3}$",
      "$2-\\sqrt{3}$",
      "$-4+\\sqrt{3}$",
      "$4+\\sqrt{3}$",
      "$4-\\sqrt{3}$"
    ],
    "answer": "⑤",
    "solution": "$\\cos 60^\\circ = \\dfrac{1}{2}$, $\\tan 60^\\circ = \\sqrt{3}$, $\\sin 90^\\circ = 1$, $\\sin 0^\\circ = 0$이므로\n$$4 \\times \\dfrac{1}{2} - \\sqrt{3} + 2 \\times 1 - 5 \\times 0 = 2 - \\sqrt{3} + 2 - 0 = 4 - \\sqrt{3}$$\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "60°·90°·0°의 다른 특수각 조합으로 계산식을 새롭게 구성했다.",
    "primaryMethod": "각 특수각의 삼각비 값을 대입하여 사칙연산을 수행한다.",
    "decisiveStep": "$4\\cos 60^\\circ = 2$와 $2\\sin 90^\\circ = 2$를 합산하는 단계",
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
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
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
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "직선과 x축이 이루는 예각을 이용한 직선의 방정식",
    "category": "삼각비",
    "tags": [
      "직선의 기울기",
      "특수각의 삼각비"
    ],
    "content": "다음 그림과 같이 $y$절편이 $-2$이고, $x$축과 이루는 예각의 크기가 $60^\\circ$이며 오른쪽 위로 향하는 직선의 방정식을 구하면? (5점)",
    "choices": [
      "$\\sqrt{3}x-y+2=0$",
      "$\\sqrt{3}x+y-2=0$",
      "$3x-y-2=0$",
      "$\\sqrt{3}x-y-2=0$",
      "$x-\\sqrt{3}y-2=0$"
    ],
    "answer": "④",
    "solution": "직선이 오른쪽 위로 향하므로 기울기는 양수이고, $x$축과 이루는 예각의 크기가 $60^\\circ$이므로 기울기는 $\\tan 60^\\circ = \\sqrt{3}$이다.\n$y$절편이 $-2$이므로 직선의 방정식은 $y = \\sqrt{3}x - 2$, 즉 $\\sqrt{3}x - y - 2 = 0$이다.\n따라서 정답은 ④이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "24_신흥중_2학기_중간_중3_유사2_plans/q04-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "오른쪽 위로 향하는 방향(양의 기울기)과 음의 y절편(-2)으로 조건을 전환했다.",
    "primaryMethod": "방향으로부터 기울기의 부호를 양수로 정하고 $\\tan 60^\\circ=\\sqrt{3}$과 $y$절편 $-2$로 직선의 방정식을 세운다.",
    "decisiveStep": "기울기 $+\\sqrt{3}$과 $y$절편 $-2$를 일반형 $\\sqrt{3}x-y-2=0$으로 정리하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_SLOPE",
      "CC_LINEAR_EQUATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/24_신흥중_2학기_중간_중3_유사2/q04-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-062",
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
    "conceptClusterKey": "삼각비의 대소 관계와 제곱근의 부호 판별",
    "category": "삼각비",
    "tags": [
      "삼각비의 대소 관계",
      "제곱근의 성질"
    ],
    "content": "$0^\\circ < x < 45^\\circ$일 때, $\\sqrt{(\\sin x - \\cos x)^2} - \\sqrt{(\\sin x + \\cos x)^2}$을 간단히 하면? (4점)",
    "choices": [
      "$-2\\sin x$",
      "$-2\\cos x$",
      "$0$",
      "$2\\sin x$",
      "$2\\cos x$"
    ],
    "answer": "①",
    "solution": "$0^\\circ < x < 45^\\circ$일 때 $\\cos x > \\sin x > 0$이므로 $\\sin x - \\cos x < 0$, $\\sin x + \\cos x > 0$이다.\n따라서\n$$\\sqrt{(\\sin x - \\cos x)^2} - \\sqrt{(\\sin x + \\cos x)^2} = |\\sin x - \\cos x| - |\\sin x + \\cos x|$$\n$$= (\\cos x - \\sin x) - (\\sin x + \\cos x) = -2\\sin x$$\n따라서 정답은 ①이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 제곱근 사이의 연산을 뺄셈으로 바꾸어 부호 정리 결과 -2 sin x를 구하게 했다.",
    "primaryMethod": "$0^\\circ<x<45^\\circ$에서 $\\sin x<\\cos x$임을 이용해 절댓값을 벗긴 뒤 뺄셈을 정리한다.",
    "decisiveStep": "두 번째 항 앞의 마이너스 부호를 분배하여 $-2\\sin x$로 정리하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_ORDER",
      "CC_ABSOLUTE_VALUE_RADICAL"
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
    "conceptClusterKey": "사분원에서의 삼각비 값과 여각의 사인 값 합",
    "category": "삼각비",
    "tags": [
      "사분원",
      "삼각비의 값"
    ],
    "content": "다음 그림과 같이 반지름의 길이가 $1$인 사분원에서 $\\angle\\mathrm{AOB}=36^\\circ$이고 $\\tan 36^\\circ=0.7265$, $\\cos 36^\\circ=0.8090$, $\\sin 36^\\circ=0.5878$로 계산할 때, $\\tan 36^\\circ + \\sin 54^\\circ$의 근삿값은? (4점)",
    "choices": [
      "$1.8090$",
      "$1.5355$",
      "$1.3968$",
      "$1.3143$",
      "$0.1387$"
    ],
    "answer": "②",
    "solution": "직각삼각형에서 $\\sin 54^\\circ = \\cos(90^\\circ - 54^\\circ) = \\cos 36^\\circ\\approx 0.8090$이다.\n따라서\n$$\\tan 36^\\circ + \\sin 54^\\circ\\approx 0.7265 + 0.8090 = 1.5355$$\n따라서 정답은 ②이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "24_신흥중_2학기_중간_중3_유사2_plans/q06-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "여각 관계 sin 54° = cos 36°를 이용해 사분원에서 값을 읽어 더하도록 변형했다.",
    "primaryMethod": "$\\sin 54^\\circ=\\cos 36^\\circ$임을 파악하고 주어진 소수 값을 더한다.",
    "decisiveStep": "$\\sin 54^\\circ = \\cos 36^\\circ = 0.8090$으로 변환하는 단계",
    "crossConceptKeys": [
      "CC_UNIT_QUARTER_CIRCLE",
      "CC_COMPLEMENTARY_ANGLE_TRIG"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/24_신흥중_2학기_중간_중3_유사2/q06-problem.svg",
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
    "conceptClusterKey": "이차방정식의 근과 삼각비의 곱",
    "category": "삼각비",
    "tags": [
      "이차방정식",
      "삼각비의 관계"
    ],
    "content": "이차방정식 $3x^2 - 5x + 2 = 0$의 한 근을 $\\cos a^\\circ$라 할 때, $\\sin a^\\circ \\times \\tan a^\\circ$의 값을 구하면? (단, $0^\\circ < a^\\circ < 90^\\circ$) (4점)",
    "choices": [
      "$\\dfrac{1}{2}$",
      "$\\dfrac{2}{3}$",
      "$\\dfrac{\\sqrt{5}}{3}$",
      "$\\dfrac{5}{6}$",
      "$\\dfrac{\\sqrt{5}}{2}$"
    ],
    "answer": "④",
    "solution": "이차방정식 $3x^2 - 5x + 2 = 0$을 인수분해하면 $(3x - 2)(x - 1) = 0$이므로 $x = \\dfrac{2}{3}$ 또는 $x = 1$이다.\n$0^\\circ < a^\\circ < 90^\\circ$이므로 $0 < \\cos a^\\circ < 1$이고, 따라서 $\\cos a^\\circ = \\dfrac{2}{3}$이다.\n빗변이 $3$, 밑변이 $2$인 직각삼각형에서 높이는 $\\sqrt{3^2 - 2^2} = \\sqrt{5}$이므로 $\\sin a^\\circ = \\dfrac{\\sqrt{5}}{3}$, $\\tan a^\\circ = \\dfrac{\\sqrt{5}}{2}$이다.\n따라서\n$$\\sin a^\\circ \\times \\tan a^\\circ = \\dfrac{\\sqrt{5}}{3} \\times \\dfrac{\\sqrt{5}}{2} = \\dfrac{5}{6}$$\n따라서 정답은 ④이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근을 cos a°로 설정하고 sin a° × tan a°를 구해 유리수 답 5/6이 나오도록 설계했다.",
    "primaryMethod": "이차방정식의 두 근 중 $0<\\cos a^\\circ<1$인 $\\frac{2}{3}$를 선택해 직각삼각형으로 $\\sin a^\\circ, \\tan a^\\circ$를 구한다.",
    "decisiveStep": "$\\cos a^\\circ=\\frac{2}{3}$로부터 높이 $\\sqrt{5}$를 구해 $\\sin a^\\circ \\times \\tan a^\\circ$를 계산하는 단계",
    "crossConceptKeys": [
      "CC_QUADRATIC_EQUATION",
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
    "conceptClusterKey": "공통 높이를 갖는 두 직각삼각형에서 밑변의 차 역산",
    "category": "삼각비",
    "tags": [
      "특수각의 삼각비",
      "도형의 길이"
    ],
    "content": "다음 그림에서 점 $E$는 선분 $BC$ 위에 있다.  $\\angle\\mathrm{C}=90^\\circ$, $\\angle\\mathrm{ABC}=30^\\circ$, $\\angle\\mathrm{AEC}=45^\\circ$이고 $\\overline{\\mathrm{EC}}=6$일 때, $\\overline{\\mathrm{BE}}$의 길이는? (4점)",
    "choices": [
      "$3(\\sqrt{3}-1)$",
      "$2\\sqrt{3}$",
      "$6(\\sqrt{3}-1)$",
      "$3\\sqrt{3}$",
      "$6\\sqrt{3}$"
    ],
    "answer": "③",
    "solution": "직각삼각형 $\\mathrm{AEC}$($\\angle\\mathrm{C}=90^\\circ$, $\\angle\\mathrm{AEC}=45^\\circ$)는 직각이등변삼각형이므로 $\\overline{\\mathrm{AC}} = \\overline{\\mathrm{EC}} = 6$이다.\n직각삼각형 $\\mathrm{ABC}$($\\angle\\mathrm{C}=90^\\circ$, $\\angle\\mathrm{ABC}=30^\\circ$)에서 $\\tan 30^\\circ = \\dfrac{\\overline{\\mathrm{AC}}}{\\overline{\\mathrm{BC}}}$이므로\n$$\\overline{\\mathrm{BC}} = \\dfrac{6}{\\tan 30^\\circ} = 6\\sqrt{3}$$\n따라서 $\\overline{\\mathrm{BE}} = \\overline{\\mathrm{BC}} - \\overline{\\mathrm{EC}} = 6\\sqrt{3} - 6 = 6(\\sqrt{3}-1)$이다.\n따라서 정답은 ③이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "24_신흥중_2학기_중간_중3_유사2_plans/q08-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "60°를 45°로 바꾸고 EC=6에서 BE의 길이를 역산하도록 조건과 목표를 맞바꾸었다.",
    "primaryMethod": "$\\triangle\\mathrm{AEC}$에서 $\\overline{\\mathrm{AC}}=6$을 구하고 $\\triangle\\mathrm{ABC}$에서 $\\overline{\\mathrm{BC}}=6\\sqrt{3}$을 구해 차를 계산한다.",
    "decisiveStep": "$\\overline{\\mathrm{BC}}-\\overline{\\mathrm{EC}}=6(\\sqrt{3}-1)$을 구하는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES",
      "CC_RIGHT_TRIANGLE_CHAIN"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/24_신흥중_2학기_중간_중3_유사2/q08-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-063",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": null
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "둔각삼각형에서 수선 분할을 이용한 넓이 계산",
    "category": "삼각비",
    "tags": [
      "삼각형의 넓이",
      "특수각의 삼각비"
    ],
    "content": "다음 $\\triangle\\mathrm{ABC}$에서 $\\overline{\\mathrm{BC}}=12\\,\\mathrm{cm}$, $\\angle\\mathrm{B}=45^\\circ$, $\\angle\\mathrm{C}=105^\\circ$일 때, $\\triangle\\mathrm{ABC}$의 넓이는? (4점)",
    "choices": [
      "$36(\\sqrt{3}+1)\\,\\mathrm{cm}^2$",
      "$36\\sqrt{3}\\,\\mathrm{cm}^2$",
      "$18(\\sqrt{3}+1)\\,\\mathrm{cm}^2$",
      "$18\\sqrt{3}\\,\\mathrm{cm}^2$",
      "$36(\\sqrt{3}-1)\\,\\mathrm{cm}^2$"
    ],
    "answer": "①",
    "solution": "$\\triangle\\mathrm{ABC}$에서 $\\angle\\mathrm{A} = 180^\\circ - (45^\\circ + 105^\\circ) = 30^\\circ$이다.\n꼭짓점 $\\mathrm{C}$에서 변 $\\mathrm{AB}$에 내린 수선의 발을 $D$라 하면 직각삼각형 $\\mathrm{BCD}$($\\angle\\mathrm{B}=45^\\circ$)에서\n$$\\overline{\\mathrm{BD}} = \\overline{\\mathrm{CD}} = 12\\sin 45^\\circ = 12 \\times \\dfrac{\\sqrt{2}}{2} = 6\\sqrt{2}\\,\\mathrm{cm}$$\n직각삼각형 $\\mathrm{ACD}$($\\angle\\mathrm{A}=30^\\circ$)에서\n$$\\overline{\\mathrm{AD}} = \\dfrac{\\overline{\\mathrm{CD}}}{\\tan 30^\\circ} = 6\\sqrt{2} \\times \\sqrt{3} = 6\\sqrt{6}\\,\\mathrm{cm}$$\n따라서 $\\overline{\\mathrm{AB}} = \\overline{\\mathrm{AD}} + \\overline{\\mathrm{BD}} = 6\\sqrt{6} + 6\\sqrt{2}\\,\\mathrm{cm}$이므로 $\\triangle\\mathrm{ABC}$의 넓이는\n$$\\dfrac{1}{2} \\times (6\\sqrt{6} + 6\\sqrt{2}) \\times 6\\sqrt{2} = 3\\sqrt{2}(6\\sqrt{6} + 6\\sqrt{2}) = 36\\sqrt{3} + 36 = 36(\\sqrt{3}+1)\\,\\mathrm{cm}^2$$\n따라서 정답은 ①이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "24_신흥중_2학기_중간_중3_유사2_plans/q09-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "∠B=45°, BC=12cm로 바꾸어 45°-30° 수선 분할과 근호 곱셈을 점검한다.",
    "primaryMethod": "$\\angle\\mathrm{A}=30^\\circ$를 구한 뒤 $\\mathrm{C}$에서 $\\overline{\\mathrm{AB}}$에 수선을 내려 밑변과 높이를 구한다.",
    "decisiveStep": "$\\overline{\\mathrm{CD}}=6\\sqrt{2}$와 $\\overline{\\mathrm{AD}}=6\\sqrt{6}$을 구해 넓이를 계산하는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES",
      "CC_ALTITUDE_SPLIT",
      "CC_TRIG_TRIANGLE_AREA"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/24_신흥중_2학기_중간_중3_유사2/q09-problem.svg",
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
    "conceptClusterKey": "탑의 높이 구하기 추론 빈칸 완성",
    "category": "삼각비",
    "tags": [
      "측량과 삼각비",
      "빈칸 추론"
    ],
    "content": "다음 그림과 같이 $20\\,\\mathrm{m}$ 떨어진 두 지점 $\\mathrm{B}$, $\\mathrm{C}$에서 탑의 꼭대기 $\\mathrm{A}$ 지점을 올려본 각의 크기가 각각 $60^\\circ$, $30^\\circ$일 때, 이 탑의 높이 $\\overline{\\mathrm{AH}}$를 구하는 과정이다.<br>직각삼각형 $\\mathrm{ABH}$에서 $\\tan 60^\\circ = \\dfrac{\\text{(가)}}{\\overline{\\mathrm{BH}}}$이므로 $\\overline{\\mathrm{BH}} = \\text{(나)}$이다.<br>직각삼각형 $\\mathrm{ACH}$에서 $\\tan 30^\\circ = \\dfrac{\\overline{\\mathrm{AH}}}{\\overline{\\mathrm{CH}}}$이므로 $\\overline{\\mathrm{CH}} = \\text{(다)}$이다.<br>$\\overline{\\mathrm{BC}} = \\overline{\\mathrm{CH}} - \\overline{\\mathrm{BH}} = \\text{(라)}\\times\\overline{\\mathrm{AH}} = 20$이므로 $\\overline{\\mathrm{AH}} = \\text{(마)}\\,\\mathrm{m}$이다.<br>위의 (가)~(마)에 들어갈 식이나 수로 알맞게 짝지어진 것은? (4점)",
    "choices": [
      "(라): $\\sqrt{3}+1$",
      "(마): $10\\sqrt{3}$",
      "(다): $\\dfrac{\\overline{\\mathrm{AH}}}{\\sqrt{3}}$",
      "(나): $\\overline{\\mathrm{AH}}\\times\\sqrt{3}$",
      "(가): $\\overline{\\mathrm{AB}}$"
    ],
    "answer": "②",
    "solution": "직각삼각형 $\\mathrm{ABH}$에서 $\\tan 60^\\circ = \\dfrac{\\overline{\\mathrm{AH}}}{\\overline{\\mathrm{BH}}}$이므로 (가)는 $\\overline{\\mathrm{AH}}$, $\\overline{\\mathrm{BH}} = \\dfrac{\\overline{\\mathrm{AH}}}{\\sqrt{3}}$이므로 (나)는 $\\dfrac{\\overline{\\mathrm{AH}}}{\\sqrt{3}}$이다.\n직각삼각형 $\\mathrm{ACH}$에서 $\\tan 30^\\circ = \\dfrac{\\overline{\\mathrm{AH}}}{\\overline{\\mathrm{CH}}}$이므로 (다)는 $\\sqrt{3}\\overline{\\mathrm{AH}}$이다.\n$\\overline{\\mathrm{BC}} = \\left(\\sqrt{3} - \\dfrac{1}{\\sqrt{3}}\\right)\\overline{\\mathrm{AH}} = \\dfrac{2}{\\sqrt{3}}\\overline{\\mathrm{AH}} = 20$이므로 (라)는 $\\dfrac{2}{\\sqrt{3}}$이다.\n따라서 $\\overline{\\mathrm{AH}} = 20 \\times \\dfrac{\\sqrt{3}}{2} = 10\\sqrt{3}$이므로 (마)는 $10\\sqrt{3}$이다.\n따라서 알맞게 짝지어진 것은 ②이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "24_신흥중_2학기_중간_중3_유사2_plans/q10-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각도 쌍을 (60°, 45°)에서 (60°, 30°)로, 거리를 20m로 바꾸어 빈칸 추론을 재구성했다.",
    "primaryMethod": "두 직각삼각형에서 $\\overline{\\mathrm{BH}}, \\overline{\\mathrm{CH}}$를 $\\overline{\\mathrm{AH}}$로 나타낸 뒤 차가 $20$임을 푼다.",
    "decisiveStep": "$\\left(\\sqrt{3}-\\frac{1}{\\sqrt{3}}\\right)\\overline{\\mathrm{AH}}=20$에서 $\\overline{\\mathrm{AH}}=10\\sqrt{3}$을 얻는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/24_신흥중_2학기_중간_중3_유사2/q10-problem.svg",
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
    "conceptClusterKey": "삼각비 표를 이용한 실생활 연의 높이 계산",
    "category": "삼각비",
    "tags": [
      "실생활 활용",
      "삼각비의 값"
    ],
    "content": "다음 그림에서 민지의 손에서 연을 올려본각의 크기가 $42^\\circ$이고 민지의 손에서 연까지의 거리는 $60\\,\\mathrm{m}$이다. 지면에서 민지의 손까지의 높이가 $1.5\\,\\mathrm{m}$일 때, 지면에서 연까지의 높이는 몇 $\\mathrm{m}$인지 반올림하여 소수점 아래 첫째 자리까지 구하면? (단, $\\sin 42^\\circ=0.6691$, $\\cos 42^\\circ=0.7431$, $\\tan 42^\\circ=0.9004$) (4점)",
    "choices": [
      "$46.1\\,\\mathrm{m}$",
      "$41.6\\,\\mathrm{m}$",
      "$40.1\\,\\mathrm{m}$",
      "$38.6\\,\\mathrm{m}$",
      "$36.2\\,\\mathrm{m}$"
    ],
    "answer": "②",
    "solution": "손에서 연까지의 연줄 $60\\,\\mathrm{m}$는 직각삼각형의 빗변이므로 손에서 연까지의 높이 차는\n$$60 \\times \\sin 42^\\circ = 60 \\times 0.6691 = 40.146\\,\\mathrm{m}$$\n여기에 지면에서 손까지의 높이 $1.5\\,\\mathrm{m}$를 더하면\n$$40.146 + 1.5 = 41.646\\,\\mathrm{m}$$\n소수점 아래 둘째 자리에서 반올림하면 $41.6\\,\\mathrm{m}$이다.\n따라서 정답은 ②이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "24_신흥중_2학기_중간_중3_유사2_plans/q11-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각도 42°와 연줄 60m로 수치를 변경해 sin 선택과 반올림 계산을 확인한다.",
    "primaryMethod": "$60\\sin 42^\\circ$로 높이 차를 구한 뒤 손 높이 $1.5\\,\\mathrm{m}$를 더해 반올림한다.",
    "decisiveStep": "$40.146 + 1.5 = 41.646$을 소수점 아래 첫째 자리까지 반올림하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_TABLE"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/24_신흥중_2학기_중간_중3_유사2/q11-problem.svg",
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
    "conceptClusterKey": "직각삼각형에서 한 변의 길이를 삼각비로 나타내기",
    "category": "삼각비",
    "tags": [
      "삼각비로 변 표현",
      "다중선택"
    ],
    "content": "다음 그림과 같은 직각삼각형 $\\mathrm{ABC}$($\\angle\\mathrm{C}=90^\\circ$, $\\overline{\\mathrm{AB}}=9$, $\\angle\\mathrm{A}=34^\\circ$)에 대하여 $\\overline{\\mathrm{BC}}$의 길이로 옳은 것을 모두 고르면? (정답 2개) (4점)",
    "choices": [
      "$9\\cos 34^\\circ$",
      "$9\\sin 34^\\circ$",
      "$9\\tan 34^\\circ$",
      "$9\\cos 56^\\circ$",
      "$9\\sin 56^\\circ$"
    ],
    "answer": "②, ④",
    "solution": "빗변의 길이가 $\\overline{\\mathrm{AB}}=9$이고 $\\angle\\mathrm{A}=34^\\circ$이므로 $\\angle\\mathrm{B} = 90^\\circ - 34^\\circ = 56^\\circ$이다.\n$\\angle\\mathrm{A}=34^\\circ$의 대변이 $\\overline{\\mathrm{BC}}$이므로 $\\overline{\\mathrm{BC}} = 9\\sin 34^\\circ$이다.\n또한 $\\angle\\mathrm{B}=56^\\circ$에 이웃한 변이 $\\overline{\\mathrm{BC}}$이므로 $\\overline{\\mathrm{BC}} = 9\\cos 56^\\circ$이다.\n따라서 옳은 것은 ②, ④이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "24_신흥중_2학기_중간_중3_유사2_plans/q12-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 각을 ∠A=34°, 목표 변을 BC로 바꾸어 sin 34°와 cos 56°를 동시에 찾게 했다.",
    "primaryMethod": "$\\angle\\mathrm{B}=56^\\circ$를 구한 뒤 두 예각을 기준으로 $\\overline{\\mathrm{BC}}$를 각각 표현한다.",
    "decisiveStep": "$9\\sin 34^\\circ = 9\\cos 56^\\circ$임을 연결하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_RATIO_DEFINITIONS",
      "CC_COMPLEMENTARY_ANGLE_TRIG"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/24_신흥중_2학기_중간_중3_유사2/q12-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-055",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_BASIC_RELATION"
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "120° 삼각형의 각의 이등분선 길이와 넓이 등식 역산",
    "category": "삼각비",
    "tags": [
      "삼각형의 넓이",
      "각의 이등분선"
    ],
    "content": "다음 그림의 $\\triangle\\mathrm{ABC}$에서 $\\angle\\mathrm{A}$의 이등분선이 $\\overline{\\mathrm{BC}}$와 만나는 점을 $P$라 하자. $\\angle\\mathrm{A}=120^\\circ$, $\\overline{\\mathrm{AB}}=12$, $\\overline{\\mathrm{AP}}=4$일 때, $\\overline{\\mathrm{AC}}$의 길이는? (4점)",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$8$",
      "$9$"
    ],
    "answer": "③",
    "solution": "$\\overline{\\mathrm{AP}}$는 $\\angle\\mathrm{A}=120^\\circ$의 이등분선이므로 $\\angle\\mathrm{BAP}=\\angle\\mathrm{CAP}=60^\\circ$이다.\n$\\overline{\\mathrm{AC}}=x$라 하면 $\\triangle\\mathrm{ABC} = \\triangle\\mathrm{ABP} + \\triangle\\mathrm{APC}$이므로\n$$\\dfrac{1}{2} \\times 12 \\times x \\times \\sin(180^\\circ - 120^\\circ) = \\dfrac{1}{2} \\times 12 \\times 4 \\times \\sin 60^\\circ + \\dfrac{1}{2} \\times x \\times 4 \\times \\sin 60^\\circ$$\n양변을 $\\dfrac{1}{2}\\sin 60^\\circ$로 나누면\n$$12x = 48 + 4x \\implies 8x = 48 \\implies x = 6$$\n따라서 $\\overline{\\mathrm{AC}} = 6$이다.\n따라서 정답은 ③이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "24_신흥중_2학기_중간_중3_유사2_plans/q13-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이등분선 AP의 길이를 구하던 문제를 AP=4로 주고 AC를 역산하도록 방향을 전환했다.",
    "primaryMethod": "전체 넓이 $\\triangle\\mathrm{ABC}$가 두 부분 넓이의 합과 같음을 이용해 $\\overline{\\mathrm{AC}}$에 대한 일차방정식을 푼다.",
    "decisiveStep": "양변의 $\\frac{1}{2}\\sin 60^\\circ$를 약분해 $12x = 48 + 4x$를 얻는 단계",
    "crossConceptKeys": [
      "CC_TRIG_TRIANGLE_AREA",
      "CC_ANGLE_BISECTOR"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/24_신흥중_2학기_중간_중3_유사2/q13-problem.svg",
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
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "현의 수직이등분선과 삼각형의 중점연결정리",
    "category": "원의 성질",
    "tags": [
      "현의 수직이등분선",
      "중점연결정리"
    ],
    "content": "다음 그림과 같이 $\\triangle\\mathrm{ABC}$가 원 $\\mathrm{O}$에 내접하고, $\\overline{\\mathrm{OM}} \\perp \\overline{\\mathrm{AB}}$, $\\overline{\\mathrm{ON}} \\perp \\overline{\\mathrm{AC}}$이다. $\\overline{\\mathrm{AM}}=5\\,\\mathrm{cm}$, $\\overline{\\mathrm{AN}}=6\\,\\mathrm{cm}$, $\\overline{\\mathrm{BC}}=14\\,\\mathrm{cm}$일 때, $\\triangle\\mathrm{AMN}$의 둘레의 길이는? (4점)",
    "choices": [
      "$18\\,\\mathrm{cm}$",
      "$20\\,\\mathrm{cm}$",
      "$22\\,\\mathrm{cm}$",
      "$24\\,\\mathrm{cm}$",
      "$26\\,\\mathrm{cm}$"
    ],
    "answer": "①",
    "solution": "원의 중심에서 현에 내린 수선은 그 현을 이등분하므로 $M$, $N$은 각각 $\\overline{\\mathrm{AB}}$, $\\overline{\\mathrm{AC}}$의 중점이다.\n따라서 삼각형의 중점연결정리에 의해 $\\overline{\\mathrm{MN}} = \\dfrac{1}{2}\\overline{\\mathrm{BC}} = \\dfrac{1}{2} \\times 14 = 7\\,\\mathrm{cm}$이다.\n그러므로 $\\triangle\\mathrm{AMN}$의 둘레의 길이는 $5 + 6 + 7 = 18\\,\\mathrm{cm}$이다.\n따라서 정답은 ①이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "24_신흥중_2학기_중간_중3_유사2_plans/q14-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "진위 판별 대신 중점연결정리를 적용해 △AMN의 둘레를 직접 계산하는 수치 문제로 전환했다.",
    "primaryMethod": "$M, N$이 중점임을 파악해 $\\overline{\\mathrm{MN}}=\\frac{1}{2}\\overline{\\mathrm{BC}}$를 구하고 둘레를 합산한다.",
    "decisiveStep": "$\\overline{\\mathrm{MN}}=7\\,\\mathrm{cm}$를 구해 $5+6+7$을 계산하는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_CHORD_BISECTOR",
      "CC_MIDPOINT_THEOREM"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/24_신흥중_2학기_중간_중3_유사2/q14-problem.svg",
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
    "conceptClusterKey": "반지름과 중심거리로 등거리 현의 길이 구하기",
    "category": "원의 성질",
    "tags": [
      "원과 현",
      "피타고라스 정리"
    ],
    "content": "다음 그림과 같이 반지름의 길이가 $13\\,\\mathrm{cm}$인 원 $\\mathrm{O}$에서 중심 $\\mathrm{O}$로부터 두 현 $\\overline{\\mathrm{AB}}$, $\\overline{\\mathrm{CD}}$까지의 거리가 모두 $5\\,\\mathrm{cm}$일 때, 현 $\\overline{\\mathrm{CD}}$의 길이 $x$는? (3점)",
    "choices": [
      "$16\\,\\mathrm{cm}$",
      "$20\\,\\mathrm{cm}$",
      "$24\\,\\mathrm{cm}$",
      "$26\\,\\mathrm{cm}$",
      "$28\\,\\mathrm{cm}$"
    ],
    "answer": "③",
    "solution": "원 $\\mathrm{O}$의 중심에서 현 $\\overline{\\mathrm{CD}}$에 내린 수선의 발을 $N$이라 하면 $\\overline{\\mathrm{ON}}=5\\,\\mathrm{cm}$, $\\overline{\\mathrm{OC}}=13\\,\\mathrm{cm}$이다.\n직각삼각형 $\\mathrm{OCN}$에서\n$$\\overline{\\mathrm{CN}} = \\sqrt{13^2 - 5^2} = \\sqrt{169 - 25} = \\sqrt{144} = 12\\,\\mathrm{cm}$$\n중심에서 현에 내린 수선은 현을 이등분하므로 $\\overline{\\mathrm{CD}} = 2\\overline{\\mathrm{CN}} = 24\\,\\mathrm{cm}$이다.\n따라서 정답은 ③이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "24_신흥중_2학기_중간_중3_유사2_plans/q15-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반현 길이 대신 반지름 13cm와 중심거리 5cm를 주어 현의 길이를 구하도록 변경했다.",
    "primaryMethod": "5-12-13 직각삼각형으로 반현 길이 $12$를 구해 두 배한다.",
    "decisiveStep": "$\\overline{\\mathrm{CN}}=\\sqrt{13^2-5^2}=12$를 구하는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_CHORD_BISECTOR",
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/24_신흥중_2학기_중간_중3_유사2/q15-problem.svg",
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
    "conceptClusterKey": "동심원에서 접선 현의 길이로 두 원의 넓이 차 역산",
    "category": "원의 성질",
    "tags": [
      "원과 접선",
      "원의 넓이"
    ],
    "content": "다음 그림에서 점 $\\mathrm{O}$를 중심으로 하는 두 원에서 작은 원의 접선이 큰 원과 만나는 두 점을 각각 $\\mathrm{A}$, $\\mathrm{B}$라 하자. $\\overline{\\mathrm{AB}}=16\\,\\mathrm{cm}$일 때, 두 원의 넓이의 차는? (4점)",
    "choices": [
      "$16\\pi\\,\\mathrm{cm}^2$",
      "$32\\pi\\,\\mathrm{cm}^2$",
      "$48\\pi\\,\\mathrm{cm}^2$",
      "$64\\pi\\,\\mathrm{cm}^2$",
      "$128\\pi\\,\\mathrm{cm}^2$"
    ],
    "answer": "④",
    "solution": "큰 원과 작은 원의 반지름을 각각 $R\\,\\mathrm{cm}$, $r\\,\\mathrm{cm}$라 하고, 중심 $\\mathrm{O}$에서 $\\overline{\\mathrm{AB}}$에 내린 수선의 발을 $M$이라 하자.\n$\\overline{\\mathrm{OM}}=r$이고 $\\overline{\\mathrm{AM}} = \\dfrac{1}{2}\\overline{\\mathrm{AB}} = 8\\,\\mathrm{cm}$이다.\n직각삼각형 $\\mathrm{OAM}$에서 $R^2 - r^2 = \\overline{\\mathrm{AM}}^2 = 8^2 = 64$이므로 두 원의 넓이의 차는\n$$\\pi R^2 - \\pi r^2 = \\pi(R^2 - r^2) = 64\\pi\\,\\mathrm{cm}^2$$\n따라서 정답은 ④이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "24_신흥중_2학기_중간_중3_유사2_plans/q16-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "넓이 차에서 AB를 구하던 방향을 역전해 AB=16cm에서 넓이 차를 구하도록 했다.",
    "primaryMethod": "반현 길이 $\\overline{\\mathrm{AM}}=8$로부터 $R^2-r^2=64$를 얻어 두 원의 넓이 차를 구한다.",
    "decisiveStep": "$\\pi(R^2-r^2)=\\pi\\cdot\\overline{\\mathrm{AM}}^2$ 관계를 적용하는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_CHORD_BISECTOR",
      "CC_ANNULUS_AREA"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/24_신흥중_2학기_중간_중3_유사2/q16-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-070",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENCY_CONDITION"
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
    "conceptClusterKey": "접선과 반지름이 주어질 때 원 밖의 점까지의 거리",
    "category": "원의 성질",
    "tags": [
      "원의 접선",
      "피타고라스 정리"
    ],
    "content": "다음 그림에서 직선 $\\mathrm{PA}$는 원 $\\mathrm{O}$의 접선이고 점 $\\mathrm{A}$는 접점이며, 세 점 $\\mathrm{P}$, $\\mathrm{B}$, $\\mathrm{O}$는 이 순서로 한 직선 위에 있다. 원 $\\mathrm{O}$의 반지름 $\\overline{\\mathrm{BO}}=5\\,\\mathrm{cm}$, $\\overline{\\mathrm{PA}}=12\\,\\mathrm{cm}$일 때, $\\overline{\\mathrm{PB}}$의 길이는? (4점)",
    "choices": [
      "$4\\,\\mathrm{cm}$",
      "$5\\,\\mathrm{cm}$",
      "$6\\,\\mathrm{cm}$",
      "$7\\,\\mathrm{cm}$",
      "$8\\,\\mathrm{cm}$"
    ],
    "answer": "⑤",
    "solution": "접점 $\\mathrm{A}$에서 반지름 $\\overline{\\mathrm{OA}}$는 접선 $\\mathrm{PA}$에 수직이므로 $\\angle\\mathrm{PAO}=90^\\circ$이다.\n$\\overline{\\mathrm{OA}}=\\overline{\\mathrm{BO}}=5\\,\\mathrm{cm}$이므로 직각삼각형 $\\mathrm{PAO}$에서\n$$\\overline{\\mathrm{PO}} = \\sqrt{12^2 + 5^2} = \\sqrt{144 + 25} = \\sqrt{169} = 13\\,\\mathrm{cm}$$\n따라서 $\\overline{\\mathrm{PB}} = \\overline{\\mathrm{PO}} - \\overline{\\mathrm{BO}} = 13 - 5 = 8\\,\\mathrm{cm}$이다.\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "24_신흥중_2학기_중간_중3_유사2_plans/q17-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반지름을 구하던 문제를 반지름 5cm, 접선 12cm를 주고 외부 선분 PB를 구하도록 역전환했다.",
    "primaryMethod": "$\\triangle\\mathrm{PAO}$에서 $\\overline{\\mathrm{PO}}=13$을 구한 뒤 반지름 $5$를 빼서 $\\overline{\\mathrm{PB}}$를 구한다.",
    "decisiveStep": "5-12-13 직각삼각형으로 $\\overline{\\mathrm{PO}}=13$을 구하는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_TANGENT_PERPENDICULAR",
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/24_신흥중_2학기_중간_중3_유사2/q17-problem.svg",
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
    "conceptClusterKey": "사각형에 내접하는 원과 직각삼각형 둘레로 가로 길이 역산",
    "category": "원의 성질",
    "tags": [
      "원의 접선",
      "사각형과 내접원"
    ],
    "content": "다음 그림에서 원 $\\mathrm{O}$는 사각형 $\\mathrm{ABHD}$의 네 변과 접하고, 네 점 $E$, $F$, $G$, $I$는 접점이다. 점 $H$는 변 $BC$ 위에 있다. 직사각형 $\\mathrm{ABCD}$에서 $\\overline{\\mathrm{AB}}=14\\,\\mathrm{cm}$이고 $\\triangle\\mathrm{CDH}$의 둘레의 길이가 $40\\,\\mathrm{cm}$일 때, $\\overline{\\mathrm{BC}}$의 길이는? (4점)",
    "choices": [
      "$16\\,\\mathrm{cm}$",
      "$18\\,\\mathrm{cm}$",
      "$20\\,\\mathrm{cm}$",
      "$22\\,\\mathrm{cm}$",
      "$26\\,\\mathrm{cm}$"
    ],
    "answer": "③",
    "solution": "원 $\\mathrm{O}$가 평행한 두 변 $\\mathrm{AD}$, $\\mathrm{BH}$에 모두 접하므로 원의 지름은 $\\overline{\\mathrm{AB}}=14\\,\\mathrm{cm}$, 반지름은 $7\\,\\mathrm{cm}$이다.\n$\\overline{\\mathrm{BC}} = x\\,\\mathrm{cm}$, $\\overline{\\mathrm{BH}} = y\\,\\mathrm{cm}$라 하면 $\\overline{\\mathrm{CH}} = x - y$이고, 접선의 길이 성질에 의해\n$$\\overline{\\mathrm{DI}} = \\overline{\\mathrm{DG}} = x - 7, \\qquad \\overline{\\mathrm{HI}} = \\overline{\\mathrm{HE}} = y - 7$$\n따라서 $\\overline{\\mathrm{DH}} = (x - 7) + (y - 7) = x + y - 14$이다.\n$\\triangle\\mathrm{CDH}$의 둘레의 길이는\n$$\\overline{\\mathrm{CD}} + \\overline{\\mathrm{CH}} + \\overline{\\mathrm{DH}} = 14 + (x - y) + (x + y - 14) = 2x = 40$$\n이므로 $\\overline{\\mathrm{BC}} = x = 20\\,\\mathrm{cm}$이다.\n따라서 정답은 ③이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "24_신흥중_2학기_중간_중3_유사2_plans/q18-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "BC를 주고 △CDH 둘레를 구하던 문제를 둘레 40cm에서 BC를 역산하도록 전환했다.",
    "primaryMethod": "접선 길이 성질로 $\\overline{\\mathrm{DH}}=x+y-14$를 유도해 $\\triangle\\mathrm{CDH}$ 둘레가 $2\\overline{\\mathrm{BC}}$임을 이용한다.",
    "decisiveStep": "$\\triangle\\mathrm{CDH}$의 둘레가 $y$가 소거되어 $2x$와 같음을 보이는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_TANGENT_LENGTH"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/24_신흥중_2학기_중간_중3_유사2/q18-problem.svg",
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
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_INSCRIBED_ANGLE",
    "conceptClusterKey": "접은 원의 중심각·원주각과 삼각형 넓이 역산",
    "category": "원의 성질",
    "tags": [
      "원주각",
      "접은 원",
      "삼각비의 넓이"
    ],
    "content": "다음 그림은 원 $\\mathrm{O}$의 원주 위의 한 점이 원의 중심 $\\mathrm{O}$에 겹쳐지도록 현 $\\mathrm{AB}$를 접는 선으로 하여 접은 것이다. 큰 호 $\\mathrm{AB}$ 위의 한 점 $P$에 대하여 $\\overline{\\mathrm{AP}}=8$이고 $\\triangle\\mathrm{PAB}$의 넓이가 $14\\sqrt{3}$일 때, $\\overline{\\mathrm{BP}}$의 길이는? (5점)",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "②",
    "solution": "원주 위에서 중심 $\\mathrm{O}$에 겹쳐지는 점을 $Q$라 하면 현 $\\mathrm{AB}$는 $\\overline{\\mathrm{OQ}}$의 수직이등분선이다.\n따라서 $\\overline{\\mathrm{AO}}=\\overline{\\mathrm{AQ}}=\\overline{\\mathrm{OQ}}$이고 $\\overline{\\mathrm{BO}}=\\overline{\\mathrm{BQ}}=\\overline{\\mathrm{OQ}}$이므로 $\\triangle\\mathrm{AOQ}$와 $\\triangle\\mathrm{BOQ}$는 모두 정삼각형이다.\n그러므로 중심각 $\\angle\\mathrm{AOB} = 60^\\circ + 60^\\circ = 120^\\circ$이고, 호 $\\mathrm{AB}$에 대한 원주각 $\\angle\\mathrm{APB} = \\dfrac{1}{2}\\angle\\mathrm{AOB} = 60^\\circ$이다.\n$\\triangle\\mathrm{PAB}$의 넓이가 $14\\sqrt{3}$이므로\n$$\\dfrac{1}{2} \\times 8 \\times \\overline{\\mathrm{BP}} \\times \\sin 60^\\circ = 14\\sqrt{3} \\implies 4 \\times \\overline{\\mathrm{BP}} \\times \\dfrac{\\sqrt{3}}{2} = 14\\sqrt{3}$$\n따라서 $2\\sqrt{3}\\,\\overline{\\mathrm{BP}} = 14\\sqrt{3}$이므로 $\\overline{\\mathrm{BP}} = 7$이다.\n따라서 정답은 ②이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "24_신흥중_2학기_중간_중3_유사2_plans/q19-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "넓이를 구하던 문제를 넓이 14√3을 주고 변 BP를 역산하도록 방향을 바꿨다.",
    "primaryMethod": "접기 조건으로 $\\angle\\mathrm{AOB}=120^\\circ$, $\\angle\\mathrm{APB}=60^\\circ$를 구한 뒤 넓이 공식으로 $\\overline{\\mathrm{BP}}$를 역산한다.",
    "decisiveStep": "두 정삼각형으로 $\\angle\\mathrm{APB}=60^\\circ$를 도출하는 단계",
    "crossConceptKeys": [
      "CC_INSCRIBED_CENTRAL_ANGLE",
      "CC_TRIG_TRIANGLE_AREA"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/24_신흥중_2학기_중간_중3_유사2/q19-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-075",
    "problemTypeKey": "PT_CIRCLE_ANGLE_RELATIONS",
    "templateKey": "TPL_CIRCLE_ANGLE_CENTER_ARC"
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
    "conceptClusterKey": "직각삼각형의 내접원 반지름으로 변의 길이 역산",
    "category": "원의 성질",
    "tags": [
      "내접원",
      "원의 접선",
      "피타고라스 정리"
    ],
    "content": "다음 그림에서 $\\triangle\\mathrm{ABC}$는 $\\angle\\mathrm{C}=90^\\circ$, $\\overline{\\mathrm{AC}}=12\\,\\mathrm{cm}$인 직각삼각형이고 원 $\\mathrm{O}$는 $\\triangle\\mathrm{ABC}$의 내접원이다. 원 $\\mathrm{O}$의 반지름의 길이가 $4\\,\\mathrm{cm}$일 때, $\\overline{\\mathrm{BC}}$의 길이는? (4점)",
    "choices": [
      "$24\\,\\mathrm{cm}$",
      "$22\\,\\mathrm{cm}$",
      "$20\\,\\mathrm{cm}$",
      "$18\\,\\mathrm{cm}$",
      "$16\\,\\mathrm{cm}$"
    ],
    "answer": "⑤",
    "solution": "$\\overline{\\mathrm{BC}} = x\\,\\mathrm{cm}$라 하면 내접원 반지름이 $4\\,\\mathrm{cm}$이고 $\\angle\\mathrm{C}=90^\\circ$이므로, 접선 길이의 성질에 의해\n$$\\overline{\\mathrm{AB}} = (12 - 4) + (x - 4) = x + 4\\,\\mathrm{cm}$$\n직각삼각형 $\\mathrm{ABC}$에서 피타고라스 정리에 의해\n$$(x + 4)^2 = 12^2 + x^2 \\implies x^2 + 8x + 16 = 144 + x^2 \\implies 8x = 128 \\implies x = 16$$\n따라서 $\\overline{\\mathrm{BC}} = 16\\,\\mathrm{cm}$이다.\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "24_신흥중_2학기_중간_중3_유사2_plans/q20-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 변으로 반지름을 구하던 문제를 반지름 4cm를 주고 변 BC를 역산하도록 전환했다.",
    "primaryMethod": "직각삼각형 내접원의 접선 성질로 $\\overline{\\mathrm{AB}}=x+4$를 세운 뒤 피타고라스 정리로 푼다.",
    "decisiveStep": "$(x+4)^2 = 12^2 + x^2$ 방정식을 세워 $x=16$을 구하는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_TANGENT_LENGTH",
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/24_신흥중_2학기_중간_중3_유사2/q20-problem.svg",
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
    "points": 6.0,
    "score": 6.0,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "두 정사각형이 겹칠 때 남은 영역의 넓이 계산",
    "category": "삼각비",
    "tags": [
      "정사각형",
      "특수각의 삼각비",
      "서술형"
    ],
    "content": "[서술형 1] 다음 그림과 같이 한 변의 길이가 $9\\,\\mathrm{cm}$인 정사각형 $\\mathrm{ABCD}$에서 $\\overline{\\mathrm{CD}}$ 위의 한 점 $E$에 대하여 $\\overline{\\mathrm{BE}}$를 한 변으로 하는 정사각형 $\\mathrm{BEFG}$를 그렸더니 $\\angle\\mathrm{ABE}=60^\\circ$가 되었다. 이때 두 정사각형이 겹치는 부분의 넓이를 구하는 과정과 답을 쓰시오. (6점)",
    "choices": [],
    "answer": "$108-\\dfrac{63\\sqrt{3}}{2}\\,\\mathrm{cm}^2$",
    "solution": "$\\angle\\mathrm{ABC}=90^\\circ$이고 $\\angle\\mathrm{ABE}=60^\\circ$이므로 $\\angle\\mathrm{EBC}=30^\\circ$이다.\n직각삼각형 $\\mathrm{BCE}$에서 $\\tan 30^\\circ = \\dfrac{\\overline{\\mathrm{CE}}}{9}$이므로 $\\overline{\\mathrm{CE}} = 9 \\times \\dfrac{1}{\\sqrt{3}} = 3\\sqrt{3}\\,\\mathrm{cm}$이고,\n$\\overline{\\mathrm{DE}} = 9 - 3\\sqrt{3}\\,\\mathrm{cm}$이다.\n정사각형 $\\mathrm{BEFG}$에서 $\\overline{\\mathrm{BE}} \\perp \\overline{\\mathrm{EF}}$이고 $\\angle\\mathrm{BEC}=60^\\circ$이므로, $\\overline{\\mathrm{EF}}$가 $\\overline{\\mathrm{AD}}$와 만나는 점을 $H$라 하면 $\\angle\\mathrm{DEH} = 180^\\circ - (60^\\circ + 90^\\circ) = 30^\\circ$, 즉 $\\angle\\mathrm{DHE} = 60^\\circ$이다.\n직각삼각형 $\\mathrm{DHE}$에서 $\\tan 60^\\circ = \\dfrac{\\overline{\\mathrm{DE}}}{\\overline{\\mathrm{HD}}}$이므로\n$$\\overline{\\mathrm{HD}} = \\dfrac{9 - 3\\sqrt{3}}{\\sqrt{3}} = 3\\sqrt{3} - 3\\,\\mathrm{cm}$$\n따라서 두 직각삼각형 $\\mathrm{BCE}$, $\\mathrm{EHD}$의 넓이는 각각\n$$\\triangle\\mathrm{BCE} = \\dfrac{1}{2} \\times 9 \\times 3\\sqrt{3} = \\dfrac{27\\sqrt{3}}{2}\\,\\mathrm{cm}^2$$\n$$\\triangle\\mathrm{EHD} = \\dfrac{1}{2}(9 - 3\\sqrt{3})(3\\sqrt{3} - 3) = \\dfrac{1}{2}(36\\sqrt{3} - 54) = 18\\sqrt{3} - 27\\,\\mathrm{cm}^2$$\n그러므로 정사각형 $\\mathrm{ABCD}$에서 두 삼각형을 제외한 겹치는 부분의 넓이는\n$$9^2 - \\dfrac{27\\sqrt{3}}{2} - (18\\sqrt{3} - 27) = 108 - \\dfrac{63\\sqrt{3}}{2}\\,\\mathrm{cm}^2$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "24_신흥중_2학기_중간_중3_유사2_plans/q21-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "한 변 9cm(홀수) 정사각형으로 분수 항이 포함된 무리수 넓이 연산을 수행하게 했다.",
    "primaryMethod": "$\\triangle\\mathrm{BCE}$와 $\\triangle\\mathrm{EHD}$의 변 길이를 $\\tan 30^\\circ, \\tan 60^\\circ$로 구해 정사각형 넓이에서 뺀다.",
    "decisiveStep": "$\\angle\\mathrm{DEH}=30^\\circ$로부터 $\\overline{\\mathrm{HD}}=3\\sqrt{3}-3$을 구해 넓이를 계산하는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES",
      "CC_TRIANGLE_AREA"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/24_신흥중_2학기_중간_중3_유사2/q21-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-062",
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
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "두 지점에서 올려본각을 이용한 건물의 높이 서술형",
    "category": "삼각비",
    "tags": [
      "측량과 삼각비",
      "서술형"
    ],
    "content": "[서술형 2] 그림에서 $B,D,C$는 이 순서로 한 직선 위에 있다.  $12\\,\\mathrm{m}$ 떨어진 두 지점 $B$와 $D$에서 건물의 꼭대기 $A$ 지점을 올려다본 각의 크기가 각각 $30^\\circ$, $60^\\circ$이다. 이 건물의 높이 $\\overline{\\mathrm{AC}}$를 구하는 과정과 답을 쓰시오. (5점)",
    "choices": [],
    "answer": "$6\\sqrt{3}\\,\\mathrm{m}$",
    "solution": "건물의 높이를 $\\overline{\\mathrm{AC}} = x\\,\\mathrm{m}$라 하자.\n직각삼각형 $\\mathrm{ADC}$($\\angle\\mathrm{ADC}=60^\\circ$)에서 $\\tan 60^\\circ = \\dfrac{x}{\\overline{\\mathrm{DC}}}$이므로 $\\overline{\\mathrm{DC}} = \\dfrac{x}{\\sqrt{3}}\\mathrm{m}$이고,\n직각삼각형 $\\mathrm{ABC}$($\\angle\\mathrm{ABC}=30^\\circ$)에서 $\\tan 30^\\circ = \\dfrac{x}{\\overline{\\mathrm{BC}}}$이므로 $\\overline{\\mathrm{BC}} = \\sqrt{3}x\\,\\mathrm{m}$이다.\n$\\overline{\\mathrm{BD}} = \\overline{\\mathrm{BC}} - \\overline{\\mathrm{DC}} = 12\\,\\mathrm{m}$이므로\n$$\\sqrt{3}x - \\dfrac{x}{\\sqrt{3}} = 12 \\implies \\dfrac{2}{\\sqrt{3}}x = 12 \\implies x = 12 \\times \\dfrac{\\sqrt{3}}{2} = 6\\sqrt{3}$$\n따라서 이 건물의 높이는 $6\\sqrt{3}\\,\\mathrm{m}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "24_신흥중_2학기_중간_중3_유사2_plans/q22-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각도 쌍을 (30°, 45°)에서 (30°, 60°)로, 거리를 12m로 변경했다.",
    "primaryMethod": "건물 높이 $x$로 $\\overline{\\mathrm{BC}}, \\overline{\\mathrm{DC}}$를 나타낸 뒤 차가 $12$임을 푼다.",
    "decisiveStep": "$\\left(\\sqrt{3}-\\frac{1}{\\sqrt{3}}\\right)x = 12$ 방정식을 푸는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/24_신흥중_2학기_중간_중3_유사2/q22-problem.svg",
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
    "conceptClusterKey": "중심에서 등거리인 내접 정삼각형의 넓이로 둘레 역산",
    "category": "원의 성질",
    "tags": [
      "원과 현",
      "정삼각형의 넓이",
      "서술형"
    ],
    "content": "[서술형 3] 그림과 같이 $\\triangle ABC$가 원에 내접한다. 원 $\\mathrm{O}$에서 $\\overline{\\mathrm{OL}}=\\overline{\\mathrm{OM}}=\\overline{\\mathrm{ON}}$이고 $\\triangle\\mathrm{ABC}$의 넓이가 $25\\sqrt{3}\\,\\mathrm{cm}^2$일 때, $\\triangle\\mathrm{ABC}$의 둘레의 길이를 구하는 과정과 답을 쓰시오. (단, $L$, $M$, $N$은 중심 $\\mathrm{O}$에서 각각 변 $\\mathrm{BC}$, $\\mathrm{AB}$, $\\mathrm{AC}$에 내린 수선의 발이다.) (5점)",
    "choices": [],
    "answer": "$30\\,\\mathrm{cm}$",
    "solution": "한 원에서 중심으로부터 같은 거리에 있는 현의 길이는 같으므로 $\\overline{\\mathrm{OL}}=\\overline{\\mathrm{OM}}=\\overline{\\mathrm{ON}}$이면 $\\overline{\\mathrm{AB}}=\\overline{\\mathrm{BC}}=\\overline{\\mathrm{CA}}$이다.\n따라서 $\\triangle\\mathrm{ABC}$는 정삼각형이다.\n정삼각형 $\\triangle\\mathrm{ABC}$의 한 변의 길이를 $a\\,\\mathrm{cm}$라 하면 넓이가 $25\\sqrt{3}\\,\\mathrm{cm}^2$이므로\n$$\\dfrac{\\sqrt{3}}{4}a^2 = 25\\sqrt{3} \\implies a^2 = 100 \\implies a = 10\\,(a > 0)$$\n따라서 $\\triangle\\mathrm{ABC}$의 둘레의 길이는 $3 \\times 10 = 30\\,\\mathrm{cm}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "24_신흥중_2학기_중간_중3_유사2_plans/q23-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "변의 길이로 넓이를 구하던 방향을 역전해 넓이 25√3 cm²에서 둘레 30cm를 역산하게 했다.",
    "primaryMethod": "등거리 현 성질로 정삼각형임을 보인 뒤 정삼각형 넓이 공식으로 한 변 $a=10$을 구한다.",
    "decisiveStep": "$\\frac{\\sqrt{3}}{4}a^2=25\\sqrt{3}$에서 $a=10$을 역산하는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_EQUAL_CHORDS",
      "CC_EQUILATERAL_TRIANGLE_AREA"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/24_신흥중_2학기_중간_중3_유사2/q23-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-069",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_CHORD_LENGTH"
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
    "conceptClusterKey": "삼각형 둘레 조건으로 접선 길이 역산",
    "category": "원의 성질",
    "tags": [
      "원의 접선",
      "삼각형의 둘레",
      "서술형"
    ],
    "content": "[서술형 4] 다음 그림에서 $\\overrightarrow{\\mathrm{AD}}$, $\\overrightarrow{\\mathrm{AE}}$, $\\overline{\\mathrm{BC}}$는 원 $\\mathrm{O}$의 접선이고 세 점 $D$, $E$, $F$는 접점이다. $\\triangle\\mathrm{ABC}$의 둘레의 길이가 $34\\,\\mathrm{cm}$일 때, $\\overline{\\mathrm{AE}}$의 길이를 구하는 과정과 답을 쓰시오. (5점)",
    "choices": [],
    "answer": "$17\\,\\mathrm{cm}$",
    "solution": "원 밖의 한 점에서 원에 그은 두 접선의 길이는 같으므로 $\\overline{\\mathrm{AD}}=\\overline{\\mathrm{AE}}$, $\\overline{\\mathrm{BD}}=\\overline{\\mathrm{BF}}$, $\\overline{\\mathrm{CE}}=\\overline{\\mathrm{CF}}$이다.\n따라서 $\\triangle\\mathrm{ABC}$의 둘레의 길이는\n$$\\overline{\\mathrm{AB}} + \\overline{\\mathrm{BC}} + \\overline{\\mathrm{CA}} = (\\overline{\\mathrm{AB}} + \\overline{\\mathrm{BF}}) + (\\overline{\\mathrm{CF}} + \\overline{\\mathrm{CA}}) = (\\overline{\\mathrm{AB}} + \\overline{\\mathrm{BD}}) + (\\overline{\\mathrm{CE}} + \\overline{\\mathrm{CA}}) = \\overline{\\mathrm{AD}} + \\overline{\\mathrm{AE}} = 2\\overline{\\mathrm{AE}}$$\n$\\triangle\\mathrm{ABC}$의 둘레의 길이가 $34\\,\\mathrm{cm}$이므로 $2\\overline{\\mathrm{AE}} = 34$, 즉 $\\overline{\\mathrm{AE}} = 17\\,\\mathrm{cm}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "24_신흥중_2학기_중간_중3_유사2_plans/q24-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "AE로 둘레를 구하던 문제를 둘레 34cm로 AE를 역산하도록 방향을 뒤집었다.",
    "primaryMethod": "접선의 길이 성질로 $\\triangle\\mathrm{ABC}$ 둘레가 $2\\overline{\\mathrm{AE}}$임을 유도해 반으로 나눈다.",
    "decisiveStep": "$\\triangle\\mathrm{ABC}$ 둘레 $= 2\\overline{\\mathrm{AE}}$ 등식을 세우는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_TANGENT_LENGTH"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/24_신흥중_2학기_중간_중3_유사2/q24-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-071",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_LENGTH"
  }
];
