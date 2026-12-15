window.examTitle = "21_풍덕중_2학기_중간_중3_유사2";
window.examDisplayTitle = "2021 풍덕중 2학기 중간고사 중3 수학 유사2";
window.examMeta = {
  "stem": "21_풍덕중_2학기_중간_중3_유사2",
  "sourceArchiveFile": "original/middle/m3/2mid/21_풍덕중_2학기_중간_중3_수학.js",
  "examFolder": "2mid",
  "grade": "중3",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 24,
  "totalScore": 100,
  "ans_seq": [
    5,
    2,
    3,
    3,
    2,
    2,
    3,
    5,
    1,
    4,
    5,
    3,
    4,
    1,
    1,
    4,
    1,
    4,
    5,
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
    "conceptClusterKey": "7-24-25 직각삼각형에서 두 예각의 삼각비 합 구하기",
    "category": "삼각비",
    "tags": [
      "삼각비의 뜻",
      "7-24-25"
    ],
    "content": "그림의 직각삼각형 $\\mathrm{ABC}$에서 $\\angle\\mathrm{B} = 90^\\circ$, $\\overline{\\mathrm{AB}} = 7$, $\\overline{\\mathrm{BC}} = 24$일 때, $\\cos C + \\sin A$의 값은? (3점)",
    "choices": [
      "$\\dfrac{7}{25}$",
      "$\\dfrac{14}{25}$",
      "$\\dfrac{24}{25}$",
      "$\\dfrac{31}{25}$",
      "$\\dfrac{48}{25}$"
    ],
    "answer": "⑤",
    "solution": "피타고라스 정리에 의해 $\\overline{\\mathrm{AC}} = \\sqrt{7^2 + 24^2} = \\sqrt{49 + 576} = \\sqrt{625} = 25$이다.\n$\\cos C = \\dfrac{24}{25}$, $\\sin A = \\dfrac{24}{25}$이므로 $\\cos C + \\sin A = \\dfrac{24}{25} + \\dfrac{24}{25} = \\dfrac{48}{25}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_풍덕중_2학기_중간_중3_유사2_plans/q01-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "7-24-25 삼각형으로 바꾸고 cos C + sin A를 구하게 했다.",
    "primaryMethod": "피타고라스 정리로 빗변 $25$를 구한 뒤 $\\cos C$와 $\\sin A$를 더해 계산한다.",
    "decisiveStep": "$\\frac{24}{25} + \\frac{24}{25} = \\frac{48}{25}$를 구하는 단계",
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_RIGHT_TRIANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_풍덕중_2학기_중간_중3_유사2/q01-problem.svg",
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
    "conceptClusterKey": "0°와 90° 및 특수각 삼각비 식 계산",
    "category": "삼각비",
    "tags": [
      "특수각의 삼각비",
      "0°와 90°"
    ],
    "content": "식 $\\tan 45^\\circ \\times \\sin 90^\\circ + \\cos 0^\\circ \\times \\cos 60^\\circ - \\tan 0^\\circ$의 값은? (3점)",
    "choices": [
      "$1$",
      "$\\dfrac{3}{2}$",
      "$2$",
      "$\\dfrac{5}{2}$",
      "$3$"
    ],
    "answer": "②",
    "solution": "$\\tan 45^\\circ = 1$, $\\sin 90^\\circ = 1$, $\\cos 0^\\circ = 1$, $\\cos 60^\\circ = \\dfrac{1}{2}$, $\\tan 0^\\circ = 0$이므로\n$1 \\times 1 + 1 \\times \\dfrac{1}{2} - 0 = \\dfrac{3}{2}$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "특수각 45°, 60°와 경계각 0°, 90°의 혼합 곱셈·가감을 계산하게 했다.",
    "primaryMethod": "각 삼각비 값을 정확히 대입해 분수 덧셈을 수행한다.",
    "decisiveStep": "$1 + \\frac{1}{2} - 0 = \\frac{3}{2}$을 구하는 단계",
    "crossConceptKeys": [],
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
    "conceptClusterKey": "반지름 1 사분원에서 탄젠트를 나타내는 선분 찾기",
    "category": "삼각비",
    "tags": [
      "사분원",
      "탄젠트 선분"
    ],
    "content": "그림과 같이 반지름의 길이가 $1$인 사분원에서 점 $A$는 호 위에 있고 $OD$는 반지름이다. 반직선 $OA$와 점 $D$에서의 접선이 만나는 점을 $C$라 하자. $\\angle\\mathrm{AOB} = x^\\circ$일 때, $\\tan x^\\circ$의 값을 항상 길이로 나타내는 선분은? (단, $\\overline{\\mathrm{AB}} \\perp \\overline{\\mathrm{OD}}$, $\\overline{\\mathrm{CD}} \\perp \\overline{\\mathrm{OD}}$) (3점)",
    "choices": [
      "$\\overline{\\mathrm{AB}}$",
      "$\\overline{\\mathrm{OB}}$",
      "$\\overline{\\mathrm{CD}}$",
      "$\\overline{\\mathrm{OA}}$",
      "$\\overline{\\mathrm{BD}}$"
    ],
    "answer": "③",
    "solution": "직각삼각형 $\\mathrm{OCD}$에서 $\\overline{\\mathrm{OD}} = 1$이므로 $\\tan x^\\circ = \\dfrac{\\overline{\\mathrm{CD}}}{\\overline{\\mathrm{OD}}} = \\overline{\\mathrm{CD}}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_풍덕중_2학기_중간_중3_유사2_plans/q03-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "cos x, sin x에 이어 tan x°에 대응하는 선분 CD를 고르게 했다.",
    "primaryMethod": "밑변이 반지름 $1$인 직각삼각형 $\\mathrm{OCD}$에서 탄젠트 정의를 적용한다.",
    "decisiveStep": "$\\frac{\\overline{\\mathrm{CD}}}{\\overline{\\mathrm{OD}}} = \\overline{\\mathrm{CD}}$를 고르는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_UNIT_CIRCLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_풍덕중_2학기_중간_중3_유사2/q03-problem.svg",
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
    "conceptClusterKey": "특수각 30° 직각삼각형에서 두 변의 길이 구하기",
    "category": "삼각비",
    "tags": [
      "특수각의 삼각비",
      "변의 길이"
    ],
    "content": "다음 $\\angle\\mathrm{B} = 90^\\circ$인 직각삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{AC}} = 8$, $\\angle\\mathrm{A} = 30^\\circ$일 때, $x = \\overline{\\mathrm{AB}}$, $y = \\overline{\\mathrm{BC}}$의 값을 차례로 구한 것은? (3점)",
    "choices": [
      "$x = 4,\\ y = 4\\sqrt{3}$",
      "$x = 4\\sqrt{2},\\ y = 4$",
      "$x = 4\\sqrt{3},\\ y = 4$",
      "$x = 8\\sqrt{3},\\ y = 4$",
      "$x = 4\\sqrt{3},\\ y = 8$"
    ],
    "answer": "③",
    "solution": "$x = \\overline{\\mathrm{AB}} = 8 \\cos 30^\\circ = 8 \\times \\dfrac{\\sqrt{3}}{2} = 4\\sqrt{3}$, $y = \\overline{\\mathrm{BC}} = 8 \\sin 30^\\circ = 8 \\times \\dfrac{1}{2} = 4$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_풍덕중_2학기_중간_중3_유사2_plans/q04-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각을 30°로 바꾸고 빗변 8에서 밑변·높이 순서쌍을 구하게 했다.",
    "primaryMethod": "$8\\cos 30^\\circ$와 $8\\sin 30^\\circ$를 각각 계산한다.",
    "decisiveStep": "$x = 4\\sqrt{3}, y = 4$를 순서쌍으로 고르는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RIGHT_TRIANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_풍덕중_2학기_중간_중3_유사2/q04-problem.svg",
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
    "conceptClusterKey": "탄젠트 값으로부터 사인·코사인 곱 구하기",
    "category": "삼각비",
    "tags": [
      "삼각비의 관계"
    ],
    "content": "$\\angle\\mathrm{B} = 90^\\circ$인 직각삼각형 $\\mathrm{ABC}$에서 $\\tan A = \\dfrac{2}{3}$일 때, $\\sin A \\times \\cos A$의 값은? (3점)",
    "choices": [
      "$\\dfrac{5}{13}$",
      "$\\dfrac{6}{13}$",
      "$\\dfrac{2\\sqrt{13}}{13}$",
      "$\\dfrac{3\\sqrt{13}}{13}$",
      "$\\dfrac{5\\sqrt{13}}{13}$"
    ],
    "answer": "②",
    "solution": "$\\tan A = \\dfrac{\\overline{\\mathrm{BC}}}{\\overline{\\mathrm{AB}}} = \\dfrac{2}{3}$이므로 $\\overline{\\mathrm{BC}} = 2k$, $\\overline{\\mathrm{AB}} = 3k$ ($k > 0$)라 하면 $\\overline{\\mathrm{AC}} = \\sqrt{(2k)^2 + (3k)^2} = \\sqrt{13}k$이다.\n따라서 $\\sin A = \\dfrac{2}{\\sqrt{13}}$, $\\cos A = \\dfrac{3}{\\sqrt{13}}$이므로 $\\sin A \\times \\cos A = \\dfrac{2}{\\sqrt{13}} \\times \\dfrac{3}{\\sqrt{13}} = \\dfrac{6}{13}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "tan A=2/3으로 바꾸고 합 대신 곱 sin A × cos A를 구해 유리수로 떨어지게 했다.",
    "primaryMethod": "변의 비 $2:3:\\sqrt{13}$을 구한 뒤 $\\sin A$와 $\\cos A$를 곱한다.",
    "decisiveStep": "$\\frac{2}{\\sqrt{13}} \\times \\frac{3}{\\sqrt{13}} = \\frac{6}{13}$을 구하는 단계",
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_RIGHT_TRIANGLE"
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
    "conceptClusterKey": "원의 중심에서 현에 내린 수선과 피타고라스 정리로 현 길이 구하기",
    "category": "원의 성질",
    "tags": [
      "원의 중심과 현"
    ],
    "content": "그림의 원 $\\mathrm{O}$에서 원의 중심 $\\mathrm{O}$에서 현 $\\mathrm{AB}$에 내린 수선의 발을 $\\mathrm{M}$이라 하자. $\\overline{\\mathrm{OA}} = 10\\,\\text{cm}$, $\\overline{\\mathrm{OM}} = 6\\,\\text{cm}$일 때, 현 $\\mathrm{AB}$의 길이는? (3점)",
    "choices": [
      "$20\\,\\text{cm}$",
      "$16\\,\\text{cm}$",
      "$14\\,\\text{cm}$",
      "$12\\,\\text{cm}$",
      "$8\\,\\text{cm}$"
    ],
    "answer": "②",
    "solution": "직각삼각형 $\\mathrm{OAM}$에서 $\\overline{\\mathrm{AM}} = \\sqrt{10^2 - 6^2} = \\sqrt{100 - 36} = 8\\,\\text{cm}$이다.\n원의 중심에서 현에 내린 수선은 그 현을 이등분하므로 $\\overline{\\mathrm{AB}} = 2\\overline{\\mathrm{AM}} = 16\\,\\text{cm}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_풍덕중_2학기_중간_중3_유사2_plans/q06-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 2배 대신 반지름 10과 거리 6을 주어 피타고라스 정리를 먼저 적용하게 했다.",
    "primaryMethod": "직각삼각형 $\\mathrm{OAM}$에서 $\\overline{\\mathrm{AM}}=8$을 구해 $2$배한다.",
    "decisiveStep": "$\\overline{\\mathrm{AB}} = 2 \\times 8 = 16\\,\\text{cm}$를 구하는 단계",
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_CHORD_PERP"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_풍덕중_2학기_중간_중3_유사2/q06-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-067",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_CHORD_PERP_BISECTOR"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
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
    "conceptClusterKey": "중심에서 같은 거리에 있는 현과 반지름 구하기",
    "category": "원의 성질",
    "tags": [
      "원의 중심과 현"
    ],
    "content": "그림의 원 $\\mathrm{O}$에서 두 현 $\\mathrm{AB}$, $\\mathrm{CD}$에 내린 수선의 발을 각각 $\\mathrm{M}$, $\\mathrm{N}$이라 하자. $\\overline{\\mathrm{OM}} = \\overline{\\mathrm{ON}} = 3\\,\\text{cm}$이고 $\\overline{\\mathrm{AB}} = 8\\,\\text{cm}$일 때, 원 $\\mathrm{O}$의 반지름의 길이는? (3점)",
    "choices": [
      "$3\\,\\text{cm}$",
      "$4\\,\\text{cm}$",
      "$5\\,\\text{cm}$",
      "$6\\,\\text{cm}$",
      "$7\\,\\text{cm}$"
    ],
    "answer": "③",
    "solution": "$\\overline{\\mathrm{OM}} \\perp \\overline{\\mathrm{AB}}$이므로 $\\overline{\\mathrm{AM}} = \\dfrac{1}{2}\\overline{\\mathrm{AB}} = 4\\,\\text{cm}$이다.\n직각삼각형 $\\mathrm{OAM}$에서 반지름 $\\overline{\\mathrm{OA}} = \\sqrt{3^2 + 4^2} = 5\\,\\text{cm}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_풍덕중_2학기_중간_중3_유사2_plans/q07-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "현의 길이 8과 거리 3을 주고 반지름을 구하도록 목표를 전환했다.",
    "primaryMethod": "$\\overline{\\mathrm{AM}}=4$와 $\\overline{\\mathrm{OM}}=3$으로 반지름 $5$를 구한다.",
    "decisiveStep": "$\\sqrt{3^2+4^2}=5\\,\\text{cm}$를 구하는 단계",
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_EQUAL_CHORD_DIST"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_풍덕중_2학기_중간_중3_유사2/q07-problem.svg",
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
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "삼각비 표 해석과 여각 변환 진위 판별",
    "category": "삼각비",
    "tags": [
      "삼각비의 표",
      "여각"
    ],
    "content": "다음은 아래 삼각비의 표를 보고 학생들이 대화한 내용이다. 표에 나온 각과 근삿값만 사용하여 계산할 때, 바르게 말한 학생을 모두 고른 것은? (4점)<br><table style=\"border-collapse: collapse; text-align: center; margin: 10px auto; border: 1px solid #333;\"><tr style=\"border-bottom: 1px solid #333;\"><th style=\"padding: 4px 10px; border-right: 1px solid #333;\">각도</th><th style=\"padding: 4px 10px; border-right: 1px solid #333;\">사인($\\sin$)</th><th style=\"padding: 4px 10px; border-right: 1px solid #333;\">코사인($\\cos$)</th><th style=\"padding: 4px 10px;\">탄젠트($\\tan$)</th></tr><tr style=\"border-bottom: 1px solid #333;\"><td style=\"padding: 4px 10px; border-right: 1px solid #333;\">$31^\\circ$</td><td style=\"padding: 4px 10px; border-right: 1px solid #333;\">$0.5150$</td><td style=\"padding: 4px 10px; border-right: 1px solid #333;\">$0.8572$</td><td style=\"padding: 4px 10px;\">$0.6009$</td></tr><tr style=\"border-bottom: 1px solid #333;\"><td style=\"padding: 4px 10px; border-right: 1px solid #333;\">$32^\\circ$</td><td style=\"padding: 4px 10px; border-right: 1px solid #333;\">$0.5299$</td><td style=\"padding: 4px 10px; border-right: 1px solid #333;\">$0.8480$</td><td style=\"padding: 4px 10px;\">$0.6249$</td></tr><tr style=\"border-bottom: 1px solid #333;\"><td style=\"padding: 4px 10px; border-right: 1px solid #333;\">$33^\\circ$</td><td style=\"padding: 4px 10px; border-right: 1px solid #333;\">$0.5446$</td><td style=\"padding: 4px 10px; border-right: 1px solid #333;\">$0.8387$</td><td style=\"padding: 4px 10px;\">$0.6494$</td></tr><tr><td style=\"padding: 4px 10px; border-right: 1px solid #333;\">$34^\\circ$</td><td style=\"padding: 4px 10px; border-right: 1px solid #333;\">$0.5592$</td><td style=\"padding: 4px 10px; border-right: 1px solid #333;\">$0.8290$</td><td style=\"padding: 4px 10px;\">$0.6745$</td></tr></table><div style=\"border: 1px solid #333; padding: 10px; margin: 10px 0;\">• 민준 : $\\cos x^\\circ \\approx 0.8480$이면 $x$의 값은 $32$야.<br>• 승현 : $\\cos 33^\\circ - \\sin 33^\\circ \\approx 0.2941$이야.<br>• 은재 : 직각삼각형을 생각하면 $\\sin 56^\\circ$의 값은 $\\cos 34^\\circ$과 같으므로 약 $0.8290$이야.</div>",
    "choices": [
      "민준",
      "민준, 승현",
      "민준, 은재",
      "승현, 은재",
      "민준, 승현, 은재"
    ],
    "answer": "⑤",
    "solution": "표에서 $\\cos 32^\\circ \\approx 0.8480$이므로 민준의 말은 옳다.\n$\\cos 33^\\circ - \\sin 33^\\circ \\approx 0.8387 - 0.5446 = 0.2941$이므로 승현의 말도 옳다.\n두 예각의 합이 $56^\\circ + 34^\\circ = 90^\\circ$인 직각삼각형에서 $\\sin 56^\\circ = \\cos 34^\\circ \\approx 0.8290$이므로 은재의 말도 옳다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "31°~34° 표로 바꾸고 여각 변환 sin 56° = cos 34°를 판별하게 했다.",
    "primaryMethod": "표에서 값을 읽어 민준·승현의 계산을 검산하고 여각 관계로 은재의 말을 검증한다.",
    "decisiveStep": "$\\sin 56^\\circ = \\cos 34^\\circ = 0.8290$까지 모두 참임을 확인하는 단계",
    "crossConceptKeys": [
      "CC_COMPLEMENTARY_ANGLE"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-058",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_SPECIAL_ANGLE"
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
    "conceptClusterKey": "둔각 150° 삼각형의 넓이 구하기",
    "category": "삼각비",
    "tags": [
      "삼각형의 넓이",
      "150°"
    ],
    "content": "다음 둔각삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{BC}} = 10\\,\\text{cm}$, $\\overline{\\mathrm{AC}} = 12\\,\\text{cm}$, $\\angle\\mathrm{C} = 150^\\circ$일 때, $\\triangle\\mathrm{ABC}$의 넓이는? (4점)",
    "choices": [
      "$30\\,\\text{cm}^2$",
      "$30\\sqrt{2}\\,\\text{cm}^2$",
      "$45\\,\\text{cm}^2$",
      "$30\\sqrt{3}\\,\\text{cm}^2$",
      "$60\\,\\text{cm}^2$"
    ],
    "answer": "①",
    "solution": "$\\angle\\mathrm{C} = 150^\\circ$이므로 $\\triangle\\mathrm{ABC} = \\dfrac{1}{2} \\times 10 \\times 12 \\times \\sin(180^\\circ - 150^\\circ) = 60 \\times \\sin 30^\\circ = 60 \\times \\dfrac{1}{2} = 30\\,\\text{cm}^2$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_풍덕중_2학기_중간_중3_유사2_plans/q09-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "둔각을 150°로 바꾸어 sin 30°=1/2 적용으로 유리수 넓이를 구하게 했다.",
    "primaryMethod": "둔각삼각형 넓이 공식 $\\frac{1}{2}ab\\sin(180^\\circ-C)$를 적용한다.",
    "decisiveStep": "$60 \\times \\sin 30^\\circ = 30\\,\\text{cm}^2$를 구하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_TRIANGLE_AREA"
    ],
    "conditionKeys": [
      "COND_OBTUSE_ANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_풍덕중_2학기_중간_중3_유사2/q09-problem.svg",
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
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "45°와 30° 올려다본 각을 이용한 타워의 높이 구하기",
    "category": "삼각비",
    "tags": [
      "높이 측정",
      "삼각비의 활용"
    ],
    "content": "다음 그림과 같이 $24\\,\\text{m}$ 떨어진 지점 $\\mathrm{C}$와 지점 $\\mathrm{D}$에서 타워의 꼭대기 지점 $\\mathrm{A}$를 올려다본 각의 크기가 각각 $45^\\circ$, $30^\\circ$일 때, 타워의 높이 $\\overline{\\mathrm{AB}}$의 길이는? (단, $B$, $C$, $D$는 이 순서로 수평선 위에 있고 $AB$는 지면에 수직이다.) (4점)",
    "choices": [
      "$12(\\sqrt{3}-1)\\,\\text{m}$",
      "$8\\sqrt{3}\\,\\text{m}$",
      "$24(\\sqrt{3}-1)\\,\\text{m}$",
      "$12(\\sqrt{3}+1)\\,\\text{m}$",
      "$24(\\sqrt{3}+1)\\,\\text{m}$"
    ],
    "answer": "④",
    "solution": "타워의 높이를 $\\overline{\\mathrm{AB}} = h\\,\\text{m}$라 하자.\n$\\overline{\\mathrm{BC}} = \\dfrac{h}{\\tan 45^\\circ} = h$, $\\overline{\\mathrm{BD}} = \\dfrac{h}{\\tan 30^\\circ} = \\sqrt{3}h$이다.\n$\\overline{\\mathrm{CD}} = \\overline{\\mathrm{BD}} - \\overline{\\mathrm{BC}} = (\\sqrt{3} - 1)h = 24$이므로\n$h = \\dfrac{24}{\\sqrt{3} - 1} = \\dfrac{24(\\sqrt{3} + 1)}{3 - 1} = 12(\\sqrt{3} + 1)\\,\\text{m}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_풍덕중_2학기_중간_중3_유사2_plans/q10-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "60°·30°를 45°·30°로 바꾸어 (√3-1)h=24 유리화 과정을 거치게 했다.",
    "primaryMethod": "$\\overline{\\mathrm{BD}}=\\sqrt{3}h$, $\\overline{\\mathrm{BC}}=h$의 차가 $24$임을 유리화하여 푼다.",
    "decisiveStep": "$\\frac{24}{\\sqrt{3}-1} = 12(\\sqrt{3}+1)\\,\\text{m}$를 구하는 단계",
    "crossConceptKeys": [
      "CC_RATIONALIZATION"
    ],
    "conditionKeys": [
      "COND_COLLINEAR_POINTS"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_풍덕중_2학기_중간_중3_유사2/q10-problem.svg",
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
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "사분원 위 점의 좌표를 여각과 삼각비로 나타내기",
    "category": "삼각비",
    "tags": [
      "사분원",
      "좌표"
    ],
    "content": "그림과 같이 반지름의 길이가 $1$인 사분원을 좌표평면 위에 나타낼 때, 원점 $O$를 중심으로 하는 제1사분면의 호 위의 임의의 점 $\\mathrm{A}$에서 $x$축에 내린 수선의 발을 $\\mathrm{B}$라 하고 $\\angle\\mathrm{AOB} = p^\\circ$, $\\angle\\mathrm{OAB} = q^\\circ$라 하자. 이때 점 $\\mathrm{A}$의 좌표를 항상 바르게 나타낸 것은? (4점)",
    "choices": [
      "$(\\sin p^\\circ,\\ \\cos p^\\circ)$",
      "$(\\tan q^\\circ,\\ \\cos q^\\circ)$",
      "$(\\tan p^\\circ,\\ \\sin p^\\circ)$",
      "$(\\cos p^\\circ,\\ \\tan p^\\circ)$",
      "$(\\sin q^\\circ,\\ \\cos q^\\circ)$"
    ],
    "answer": "⑤",
    "solution": "직각삼각형 $\\mathrm{OAB}$에서 $\\overline{\\mathrm{OA}} = 1$이므로 $\\overline{\\mathrm{OB}} = \\cos p^\\circ = \\sin q^\\circ$, $\\overline{\\mathrm{AB}} = \\sin p^\\circ = \\cos q^\\circ$이다.\n따라서 점 $\\mathrm{A}$의 좌표는 $(\\overline{\\mathrm{OB}}, \\overline{\\mathrm{AB}}) = (\\sin q^\\circ, \\cos q^\\circ)$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_풍덕중_2학기_중간_중3_유사2_plans/q11-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점 A의 좌표를 중심각 p°가 아닌 여각 q°의 sin q°, cos q°로 표현해 고르게 했다.",
    "primaryMethod": "직각삼각형 $\\mathrm{OAB}$에서 $x$좌표 $\\overline{\\mathrm{OB}}=\\sin q^\\circ$, $y$좌표 $\\overline{\\mathrm{AB}}=\\cos q^\\circ$를 구한다.",
    "decisiveStep": "점 $\\mathrm{A}$의 좌표가 $(\\sin q^\\circ, \\cos q^\\circ)$임을 대응시키는 단계",
    "crossConceptKeys": [
      "CC_COMPLEMENTARY_ANGLE"
    ],
    "conditionKeys": [
      "COND_UNIT_CIRCLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_풍덕중_2학기_중간_중3_유사2/q11-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-055",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_BASIC_RELATION"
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
    "conceptClusterKey": "직각삼각형에서 사인 값으로 빗변 길이 구하기",
    "category": "삼각비",
    "tags": [
      "삼각비와 길이"
    ],
    "content": "그림의 $\\angle\\mathrm{B} = 90^\\circ$인 직각삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{AB}} = 16$이고 $\\sin C = \\dfrac{4}{5}$일 때, $\\overline{\\mathrm{AC}}$의 길이는? (4점)",
    "choices": [
      "$12$",
      "$15$",
      "$20$",
      "$24$",
      "$25$"
    ],
    "answer": "③",
    "solution": "$\\sin C = \\dfrac{\\overline{\\mathrm{AB}}}{\\overline{\\mathrm{AC}}} = \\dfrac{16}{\\overline{\\mathrm{AC}}} = \\dfrac{4}{5}$이므로 $4\\overline{\\mathrm{AC}} = 80$, 즉 $\\overline{\\mathrm{AC}} = 20$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_풍덕중_2학기_중간_중3_유사2_plans/q12-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "cos C 대신 sin C=4/5를 주어 빗변 AC=20을 구하게 했다.",
    "primaryMethod": "$\\sin C = \\frac{\\overline{\\mathrm{AB}}}{\\overline{\\mathrm{AC}}}$에 $\\overline{\\mathrm{AB}}=16$을 대입해 $\\overline{\\mathrm{AC}}$를 푼다.",
    "decisiveStep": "$\\frac{16}{\\overline{\\mathrm{AC}}} = \\frac{4}{5}$에서 $\\overline{\\mathrm{AC}} = 20$을 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RIGHT_TRIANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_풍덕중_2학기_중간_중3_유사2/q12-problem.svg",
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
    "conceptClusterKey": "정육각형의 넓이로부터 한 변의 길이 역산하기",
    "category": "삼각비",
    "tags": [
      "정육각형의 넓이",
      "삼각비의 활용"
    ],
    "content": "넓이가 $54\\sqrt{3}\\,\\text{cm}^2$인 정육각형의 한 변의 길이는? (4점)",
    "choices": [
      "$3\\,\\text{cm}$",
      "$4\\,\\text{cm}$",
      "$3\\sqrt{2}\\,\\text{cm}$",
      "$6\\,\\text{cm}$",
      "$4\\sqrt{3}\\,\\text{cm}$"
    ],
    "answer": "④",
    "solution": "정육각형의 한 변의 길이를 $a\\,\\text{cm}$라 하면 정육각형은 한 변이 $a\\,\\text{cm}$인 정삼각형 $6$개로 이루어져 있다.\n따라서 정육각형의 넓이는 $6 \\times \\dfrac{\\sqrt{3}}{4}a^2 = \\dfrac{3\\sqrt{3}}{2}a^2 = 54\\sqrt{3}$이므로 $a^2 = 36$, 즉 $a = 6\\,\\text{cm}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_풍덕중_2학기_중간_중3_유사2_plans/q13-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "한 변을 주고 넓이를 구하던 문제를 넓이 54√3을 주고 한 변 길이를 역산하게 했다.",
    "primaryMethod": "정육각형을 정삼각형 $6$개로 보아 $\\frac{3\\sqrt{3}}{2}a^2 = 54\\sqrt{3}$을 푼다.",
    "decisiveStep": "$a^2 = 36$에서 한 변 $a = 6\\,\\text{cm}$를 구하는 단계",
    "crossConceptKeys": [
      "CC_EQUILATERAL_TRIANGLE"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_풍덕중_2학기_중간_중3_유사2/q13-problem.svg",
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
    "conceptClusterKey": "45°와 60°로 바라본 섬까지의 수직 거리 구하기",
    "category": "삼각비",
    "tags": [
      "거리 측정",
      "삼각비의 활용"
    ],
    "content": "다음 그림과 같이 $50\\,\\text{m}$ 떨어져 있는 두 지점 $\\mathrm{A}$, $\\mathrm{B}$에서 호수 중앙에 있는 섬 $\\mathrm{C}$를 바라본 각의 크기가 각각 $45^\\circ$, $60^\\circ$일 때, 섬 $\\mathrm{C}$에서 직선 $\\mathrm{AB}$까지의 거리 $h$는? (단, $\\mathrm{C}$에서 직선 $\\mathrm{AB}$에 내린 수선의 발은 선분 $\\mathrm{AB}$ 위에 있다.) (4점)",
    "choices": [
      "$25(3 - \\sqrt{3})\\,\\text{m}$",
      "$50(\\sqrt{3}-1)\\,\\text{m}$",
      "$50\\,\\text{m}$",
      "$50(3-\\sqrt{3})\\,\\text{m}$",
      "$25(3+\\sqrt{3})\\,\\text{m}$"
    ],
    "answer": "①",
    "solution": "점 $\\mathrm{C}$에서 선분 $\\mathrm{AB}$에 내린 수선의 발을 $\\mathrm{H}$라 하면 $\\overline{\\mathrm{AH}} = \\dfrac{h}{\\tan 45^\\circ} = h$, $\\overline{\\mathrm{BH}} = \\dfrac{h}{\\tan 60^\\circ} = \\dfrac{\\sqrt{3}}{3}h$이다.\n$\\left(1 + \\dfrac{\\sqrt{3}}{3}\\right)h = 50 \\implies \\dfrac{3 + \\sqrt{3}}{3}h = 50 \\implies h = \\dfrac{150}{3 + \\sqrt{3}} = \\dfrac{150(3 - \\sqrt{3})}{6} = 25(3 - \\sqrt{3})\\,\\text{m}$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_풍덕중_2학기_중간_중3_유사2_plans/q14-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "30°·45°를 45°·60°로 변경해 3+√3 분모 유리화 구조를 적용했다.",
    "primaryMethod": "$h + \\frac{\\sqrt{3}}{3}h = 50$을 정리해 분모를 유리화한다.",
    "decisiveStep": "$\\frac{150}{3+\\sqrt{3}} = 25(3-\\sqrt{3})\\,\\text{m}$를 구하는 단계",
    "crossConceptKeys": [
      "CC_RATIONALIZATION"
    ],
    "conditionKeys": [
      "COND_ACUTE_TRIANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_풍덕중_2학기_중간_중3_유사2/q14-problem.svg",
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
    "conceptClusterKey": "동심원에서 접하는 현의 길이로부터 큰 원의 반지름 역산",
    "category": "원의 성질",
    "tags": [
      "원의 중심과 현",
      "원의 접선"
    ],
    "content": "그림과 같이 점 $\\mathrm{O}$를 중심으로 하는 두 동심원에서 작은 원의 반지름의 길이가 $5\\,\\text{cm}$이다. 큰 원의 현 $\\overline{\\mathrm{AB}}$가 작은 원에 접하고 $\\overline{\\mathrm{AB}} = 24\\,\\text{cm}$일 때, 큰 원의 반지름의 길이는? (4점)",
    "choices": [
      "$13\\,\\text{cm}$",
      "$12\\,\\text{cm}$",
      "$10\\,\\text{cm}$",
      "$8\\,\\text{cm}$",
      "$5\\,\\text{cm}$"
    ],
    "answer": "①",
    "solution": "큰 원의 현 $\\mathrm{AB}$와 작은 원의 접점을 $\\mathrm{M}$이라 하면 $\\overline{\\mathrm{OM}} \\perp \\overline{\\mathrm{AB}}$이고 $\\overline{\\mathrm{AM}} = \\dfrac{1}{2}\\overline{\\mathrm{AB}} = 12\\,\\text{cm}$이다.\n직각삼각형 $\\mathrm{OAM}$에서 큰 원의 반지름은 $\\overline{\\mathrm{OA}} = \\sqrt{5^2 + 12^2} = \\sqrt{25 + 144} = 13\\,\\text{cm}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_풍덕중_2학기_중간_중3_유사2_plans/q15-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 반지름을 주고 현 길이를 구하던 문제를 작은 원 반지름 5와 현 24를 주고 큰 원 반지름을 역산하게 했다.",
    "primaryMethod": "접점 $\\mathrm{M}$에서 $\\overline{\\mathrm{AM}}=12$, $\\overline{\\mathrm{OM}}=5$로 피타고라스 정리를 적용한다.",
    "decisiveStep": "$\\overline{\\mathrm{OA}} = \\sqrt{5^2+12^2} = 13\\,\\text{cm}$를 구하는 단계",
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_CONCENTRIC_TANGENT"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_풍덕중_2학기_중간_중3_유사2/q15-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-070",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENCY_CONDITION"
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
    "conceptClusterKey": "원 밖의 점에서 그은 접선과 할선 조건으로 접선 길이 구하기",
    "category": "원의 성질",
    "tags": [
      "원의 접선",
      "피타고라스 정리"
    ],
    "content": "다음 그림에서 $\\overline{\\mathrm{PA}}$는 원 $\\mathrm{O}$의 접선이고 점 $\\mathrm{A}$는 접점이며, 원의 중심 $\\mathrm{O}$를 지나는 할선 $\\mathrm{PO}$가 원과 만나는 점 중 $\\mathrm{P}$에 가까운 점을 $\\mathrm{B}$라 하자. 원 $\\mathrm{O}$의 반지름의 길이가 $4$이고 $\\overline{\\mathrm{PB}} = 4$일 때, $\\overline{\\mathrm{PA}}$의 길이는? (4점)",
    "choices": [
      "$4$",
      "$4\\sqrt{2}$",
      "$6$",
      "$4\\sqrt{3}$",
      "$8$"
    ],
    "answer": "④",
    "solution": "$\\overline{\\mathrm{OA}} = \\overline{\\mathrm{OB}} = 4$이므로 $\\overline{\\mathrm{PO}} = \\overline{\\mathrm{PB}} + \\overline{\\mathrm{BO}} = 4 + 4 = 8$이다.\n$\\angle\\mathrm{OAP} = 90^\\circ$이므로 직각삼각형 $\\mathrm{OAP}$에서 $\\overline{\\mathrm{PA}} = \\sqrt{8^2 - 4^2} = \\sqrt{64 - 16} = \\sqrt{48} = 4\\sqrt{3}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_풍덕중_2학기_중간_중3_유사2_plans/q16-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반지름 4와 외부 거리 PB=4를 주어 특수각 1:√3:2 접선 길이를 구하게 했다.",
    "primaryMethod": "$\\overline{\\mathrm{PO}}=8$과 $\\overline{\\mathrm{OA}}=4$로 직각삼각형 $\\mathrm{OAP}$에 피타고라스 정리를 적용한다.",
    "decisiveStep": "$\\overline{\\mathrm{PA}} = \\sqrt{8^2-4^2} = 4\\sqrt{3}$을 구하는 단계",
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_TANGENT_PERP"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_풍덕중_2학기_중간_중3_유사2/q16-problem.svg",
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
    "conceptClusterKey": "원에 외접하는 사각형에서 대변 합 성질로 접선 길이 구하기",
    "category": "원의 성질",
    "tags": [
      "원에 외접하는 사각형"
    ],
    "content": "그림에서 $\\square\\mathrm{ABCD}$는 원 $\\mathrm{O}$에 외접하고 네 점 $\\mathrm{P}$, $\\mathrm{Q}$, $\\mathrm{R}$, $\\mathrm{S}$는 각각 변 $\\mathrm{AB}$, $\\mathrm{BC}$, $\\mathrm{CD}$, $\\mathrm{DA}$ 위의 접점이다. $\\overline{\\mathrm{AD}} = 9\\,\\text{cm}$, $\\overline{\\mathrm{CD}} = 12\\,\\text{cm}$, $\\overline{\\mathrm{BC}} = 13\\,\\text{cm}$, $\\overline{\\mathrm{BP}} = 7\\,\\text{cm}$일 때, $\\overline{\\mathrm{AP}}$의 길이는? (4점)",
    "choices": [
      "$3\\,\\text{cm}$",
      "$4\\,\\text{cm}$",
      "$5\\,\\text{cm}$",
      "$6\\,\\text{cm}$",
      "$7\\,\\text{cm}$"
    ],
    "answer": "①",
    "solution": "원 $\\mathrm{O}$에 외접하는 $\\square\\mathrm{ABCD}$에서 $\\overline{\\mathrm{AB}} + \\overline{\\mathrm{CD}} = \\overline{\\mathrm{AD}} + \\overline{\\mathrm{BC}}$이므로\n$\\overline{\\mathrm{AB}} + 12 = 9 + 13 \\implies \\overline{\\mathrm{AB}} = 10\\,\\text{cm}$\n따라서 $\\overline{\\mathrm{AP}} = \\overline{\\mathrm{AB}} - \\overline{\\mathrm{BP}} = 10 - 7 = 3\\,\\text{cm}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_풍덕중_2학기_중간_중3_유사2_plans/q17-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "외접사각형의 대변의 합 성질을 이용해 AB를 먼저 구하고 AP를 구하게 했다.",
    "primaryMethod": "$\\overline{\\mathrm{AB}} + 12 = 9 + 13$에서 $\\overline{\\mathrm{AB}}=10$을 구한 뒤 $\\overline{\\mathrm{BP}}=7$을 뺀다.",
    "decisiveStep": "$\\overline{\\mathrm{AP}} = 10 - 7 = 3\\,\\text{cm}$를 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_CIRCUMSCRIBED_QUAD"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_풍덕중_2학기_중간_중3_유사2/q17-problem.svg",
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
    "conceptClusterKey": "외접 접선과 삼각형 둘레 성질을 이용한 변의 길이 구하기",
    "category": "원의 성질",
    "tags": [
      "원의 접선",
      "삼각형의 둘레"
    ],
    "content": "다음 그림에서 $\\overline{\\mathrm{PA}}$, $\\overline{\\mathrm{PB}}$, $\\overline{\\mathrm{CD}}$는 원 $\\mathrm{O}$의 접선이고 세 점 $\\mathrm{A}$, $\\mathrm{B}$, $\\mathrm{E}$는 접점이다. $\\overline{\\mathrm{PC}} = 8\\,\\text{cm}$, $\\overline{\\mathrm{CA}} = 4\\,\\text{cm}$, $\\overline{\\mathrm{CD}} = 7\\,\\text{cm}$일 때, $\\overline{\\mathrm{PD}}$의 길이는? (단, 점 $\\mathrm{P, C, A}$와 점 $\\mathrm{P, D, B}$와 점 $\\mathrm{C, E, D}$는 각각 나열된 순서로 한 직선 위에 있다.) (4점)",
    "choices": [
      "$6\\,\\text{cm}$",
      "$7\\,\\text{cm}$",
      "$8\\,\\text{cm}$",
      "$9\\,\\text{cm}$",
      "$10\\,\\text{cm}$"
    ],
    "answer": "④",
    "solution": "접선의 성질에 의해 $\\triangle\\mathrm{PCD}$의 둘레의 길이는 $2\\overline{\\mathrm{PA}} = 2(8 + 4) = 24\\,\\text{cm}$이다.\n따라서 $\\overline{\\mathrm{PD}} = 24 - (8 + 7) = 9\\,\\text{cm}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_풍덕중_2학기_중간_중3_유사2_plans/q18-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "PC=8, CA=4, CD=7로 수치를 바꾸어 △PCD 둘레 24cm에서 PD를 구하게 했다.",
    "primaryMethod": "$\\triangle\\mathrm{PCD}$의 둘레가 $2\\overline{\\mathrm{PA}}=24$임을 이용해 $\\overline{\\mathrm{PD}}$를 구한다.",
    "decisiveStep": "$24 - 8 - 7 = 9\\,\\text{cm}$를 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_TANGENT_EQUAL"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_풍덕중_2학기_중간_중3_유사2/q18-problem.svg",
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
    "conceptClusterKey": "3-4-5 직각삼각형과 넓이 비를 이용한 사인 값 구하기",
    "category": "삼각비",
    "tags": [
      "삼각형의 넓이",
      "삼각비의 활용"
    ],
    "content": "그림과 같이 $\\angle\\mathrm{ACB} = 90^\\circ$인 직각삼각형 $\\mathrm{ABC}$에서 변 $\\mathrm{BC}$ 위의 점 $\\mathrm{D}$에 대하여 $\\overline{\\mathrm{BD}} = 2\\,\\text{cm}$, $\\overline{\\mathrm{CD}} = 3\\,\\text{cm}$이다. $\\angle\\mathrm{DAC} = x^\\circ$, $\\angle\\mathrm{BAD} = y^\\circ$이고 $\\sin x^\\circ = \\dfrac{3}{5}$일 때, $\\sin y^\\circ$의 값은? (5점)",
    "choices": [
      "$\\dfrac{2\\sqrt{41}}{205}$",
      "$\\dfrac{4\\sqrt{41}}{205}$",
      "$\\dfrac{6\\sqrt{41}}{205}$",
      "$\\dfrac{1}{5}$",
      "$\\dfrac{8\\sqrt{41}}{205}$"
    ],
    "answer": "⑤",
    "solution": "직각삼각형 $\\mathrm{ADC}$에서 $\\sin x^\\circ = \\dfrac{\\overline{\\mathrm{CD}}}{\\overline{\\mathrm{AD}}} = \\dfrac{3}{\\overline{\\mathrm{AD}}} = \\dfrac{3}{5}$이므로 $\\overline{\\mathrm{AD}} = 5\\,\\text{cm}$이다.\n피타고라스 정리에 의해 $\\overline{\\mathrm{AC}} = \\sqrt{5^2 - 3^2} = 4\\,\\text{cm}$이고, $\\overline{\\mathrm{BC}} = 2 + 3 = 5\\,\\text{cm}$이다.\n직각삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{AB}} = \\sqrt{4^2 + 5^2} = \\sqrt{41}\\,\\text{cm}$이다.\n$\\triangle\\mathrm{ABD}$의 넓이는 $\\dfrac{1}{2} \\times \\overline{\\mathrm{BD}} \\times \\overline{\\mathrm{AC}} = \\dfrac{1}{2} \\times 2 \\times 4 = 4\\,\\text{cm}^2$이고,\n한편 $\\triangle\\mathrm{ABD} = \\dfrac{1}{2} \\times \\overline{\\mathrm{AB}} \\times \\overline{\\mathrm{AD}} \\times \\sin y^\\circ = \\dfrac{1}{2} \\times \\sqrt{41} \\times 5 \\times \\sin y^\\circ$이다.\n따라서 $\\dfrac{5\\sqrt{41}}{2} \\sin y^\\circ = 4 \\implies \\sin y^\\circ = \\dfrac{8}{5\\sqrt{41}} = \\dfrac{8\\sqrt{41}}{205}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_풍덕중_2학기_중간_중3_유사2_plans/q19-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중점(1:1) 조건 대신 BD=2, CD=3(2:3 분할)과 sin x°=3/5를 주어 일반 삼각비 넓이 등치를 적용하게 했다.",
    "primaryMethod": "$3-4-5$ 직각삼각형으로 $\\overline{\\mathrm{AD}}=5, \\overline{\\mathrm{AC}}=4, \\overline{\\mathrm{AB}}=\\sqrt{41}$을 구하고 $\\triangle\\mathrm{ABD}$ 넓이 등치로 $\\sin y^\\circ$를 구한다.",
    "decisiveStep": "$\\frac{5\\sqrt{41}}{2}\\sin y^\\circ = 4$에서 $\\sin y^\\circ = \\frac{8\\sqrt{41}}{205}$를 구하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_TRIANGLE_AREA",
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_RIGHT_TRIANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_풍덕중_2학기_중간_중3_유사2/q19-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-065",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": "TPL_TRIG_APPLICATION_CHAINED_MEASURE"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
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
    "conceptClusterKey": "정사각형 내 반원 접선에서 나머지 선분 길이 구하기",
    "category": "원의 성질",
    "tags": [
      "반원의 접선",
      "피타고라스 정리"
    ],
    "content": "그림과 같이 한 변의 길이가 $10\\,\\text{cm}$인 정사각형 $\\mathrm{ABCD}$의 변 $\\mathrm{BC}$를 지름으로 하는 반원 $\\mathrm{O}$가 있다. 변 $\\mathrm{AB}$ 위의 점 $\\mathrm{E}$에서 반원 $\\mathrm{O}$에 그은 접선 $\\overline{\\mathrm{ED}}$의 접점이 $\\mathrm{F}$일 때, $\\overline{\\mathrm{AE}}$의 길이는? (5점)",
    "choices": [
      "$8\\,\\text{cm}$",
      "$\\dfrac{15}{2}\\,\\text{cm}$",
      "$\\dfrac{13}{2}\\,\\text{cm}$",
      "$5\\,\\text{cm}$",
      "$\\dfrac{5}{2}\\,\\text{cm}$"
    ],
    "answer": "②",
    "solution": "$\\overline{\\mathrm{EB}} = x\\,\\text{cm}$라 하면 접선의 길이가 같으므로 $\\overline{\\mathrm{EF}} = \\overline{\\mathrm{EB}} = x$, $\\overline{\\mathrm{DF}} = \\overline{\\mathrm{DC}} = 10$이다.\n따라서 $\\overline{\\mathrm{ED}} = 10 + x$이고, $\\overline{\\mathrm{AE}} = 10 - x$이다.\n직각삼각형 $\\mathrm{AED}$에서 $(10 + x)^2 = 10^2 + (10 - x)^2$이므로\n$100 + 20x + x^2 = 100 + 100 - 20x + x^2 \\implies 40x = 100 \\implies x = \\dfrac{5}{2}\\,\\text{cm}$\n따라서 $\\overline{\\mathrm{AE}} = 10 - \\dfrac{5}{2} = \\dfrac{15}{2}\\,\\text{cm}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_풍덕중_2학기_중간_중3_유사2_plans/q20-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "한 변 10cm로 바꾸고 EB가 아닌 AE 길이를 구하게 해 한 단계 더 계산하도록 했다.",
    "primaryMethod": "$\\overline{\\mathrm{EB}}=x$로 두고 직각삼각형 $\\mathrm{AED}$에 피타고라스 방정식을 세워 $x$를 구한 뒤 $10-x$를 구한다.",
    "decisiveStep": "$40x = 100$에서 $x=\\frac{5}{2}$, $\\overline{\\mathrm{AE}}=\\frac{15}{2}\\,\\text{cm}$를 구하는 단계",
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_TANGENT_EQUAL"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_풍덕중_2학기_중간_중3_유사2/q20-problem.svg",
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
    "conceptClusterKey": "동심원 고리 넓이로부터 접하는 현의 길이 역산",
    "category": "원의 성질",
    "tags": [
      "원의 중심과 현",
      "원의 넓이"
    ],
    "content": "그림과 같이 점 $\\mathrm{O}$를 중심으로 하는 두 동심원에서 큰 원의 현 $\\overline{\\mathrm{AB}}$가 작은 원에 접한다. 두 원 사이의 고리 모양 부분의 넓이가 $64\\pi\\,\\text{cm}^2$일 때, 현 $\\overline{\\mathrm{AB}}$의 길이는? (5점)",
    "choices": [
      "$8\\,\\text{cm}$",
      "$12\\,\\text{cm}$",
      "$16\\,\\text{cm}$",
      "$16\\sqrt{2}\\,\\text{cm}$",
      "$32\\,\\text{cm}$"
    ],
    "answer": "③",
    "solution": "큰 원과 작은 원의 반지름을 각각 $R\\,\\text{cm}$, $r\\,\\text{cm}$라 하면 색칠한 부분의 넓이는 $\\pi(R^2 - r^2) = 64\\pi$, 즉 $R^2 - r^2 = 64$이다.\n현 $\\mathrm{AB}$와 작은 원의 접점을 $\\mathrm{M}$이라 하면 $\\overline{\\mathrm{AM}}^2 = R^2 - r^2 = 64$이므로 $\\overline{\\mathrm{AM}} = 8\\,\\text{cm}$이다.\n따라서 $\\overline{\\mathrm{AB}} = 2\\overline{\\mathrm{AM}} = 16\\,\\text{cm}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_풍덕중_2학기_중간_중3_유사2_plans/q21-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "현 길이를 주고 고리 넓이를 구하던 문제를 고리 넓이 64π를 주고 현 AB 길이를 역산하게 했다.",
    "primaryMethod": "$R^2 - r^2 = 64$가 $\\overline{\\mathrm{AM}}^2$과 같음을 이용해 $\\overline{\\mathrm{AB}} = 2\\overline{\\mathrm{AM}}$을 구한다.",
    "decisiveStep": "$\\overline{\\mathrm{AM}}=8$에서 $\\overline{\\mathrm{AB}}=16\\,\\text{cm}$를 구하는 단계",
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_CONCENTRIC_TANGENT"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_풍덕중_2학기_중간_중3_유사2/q21-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-070",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENCY_CONDITION"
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
    "layoutTag": "normal",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "45° 직각이등변삼각형 연장으로 tan 22.5° 값 유도하기",
    "category": "삼각비",
    "tags": [
      "서술형",
      "특수각 연장",
      "분모의 유리화"
    ],
    "content": "【서술형 1】 다음 $\\angle\\mathrm{C} = 90^\\circ$인 직각삼각형 $\\mathrm{ABC}$에서 점 $\\mathrm{D}$는 변 $\\mathrm{BC}$ 위의 점이고 $\\angle\\mathrm{ADC} = 45^\\circ$, $\\angle\\mathrm{ABD} = 22.5^\\circ$, $\\overline{\\mathrm{AD}} = \\sqrt{2}$일 때, $\\tan 22.5^\\circ$의 값을 구하시오. (5점)",
    "choices": [],
    "answer": "$\\sqrt{2} - 1$",
    "solution": "$\\triangle\\mathrm{ABD}$에서 외각의 성질에 의해 $\\angle\\mathrm{ADC} = \\angle\\mathrm{ABD} + \\angle\\mathrm{BAD}$이므로 $\\angle\\mathrm{BAD} = 45^\\circ - 22.5^\\circ = 22.5^\\circ$이다.\n따라서 $\\triangle\\mathrm{ABD}$는 $\\overline{\\mathrm{BD}} = \\overline{\\mathrm{AD}} = \\sqrt{2}$인 이등변삼각형이다.\n직각삼각형 $\\mathrm{ACD}$에서 $\\angle\\mathrm{ADC} = 45^\\circ$이므로 $\\overline{\\mathrm{AC}} = \\overline{\\mathrm{AD}} \\sin 45^\\circ = 1$, $\\overline{\\mathrm{DC}} = \\overline{\\mathrm{AD}} \\cos 45^\\circ = 1$이다.\n$\\overline{\\mathrm{BC}} = \\overline{\\mathrm{BD}} + \\overline{\\mathrm{DC}} = \\sqrt{2} + 1$이므로 $\\tan 22.5^\\circ = \\dfrac{\\overline{\\mathrm{AC}}}{\\overline{\\mathrm{BC}}} = \\dfrac{1}{\\sqrt{2} + 1} = \\sqrt{2} - 1$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_풍덕중_2학기_중간_중3_유사2_plans/q22-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "15°·30° 구조를 22.5°·45° 구조로 전환해 tan 22.5° = √2-1을 유도하게 했다.",
    "primaryMethod": "외각 성질로 $\\overline{\\mathrm{BD}}=\\overline{\\mathrm{AD}}=\\sqrt{2}$를 구하고 $45^\\circ$ 직각이등변삼각형과 합쳐 유리화한다.",
    "decisiveStep": "$\\frac{1}{\\sqrt{2}+1} = \\sqrt{2}-1$을 구하는 단계",
    "crossConceptKeys": [
      "CC_RATIONALIZATION",
      "CC_ISOSCELES_TRIANGLE"
    ],
    "conditionKeys": [
      "COND_RIGHT_TRIANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_풍덕중_2학기_중간_중3_유사2/q22-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-065",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": "TPL_TRIG_APPLICATION_CHAINED_MEASURE"
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "서술형 2",
    "sourceOrdinal": 23,
    "points": 7,
    "score": 7,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "반원 원주각 조건에서 중심각을 찾아 활꼴 넓이 구하기",
    "category": "원의 성질",
    "tags": [
      "서술형",
      "부채꼴의 넓이",
      "둔각삼각형 넓이"
    ],
    "content": "【서술형 2】 다음 그림과 같이 반지름의 길이가 $6\\,\\text{cm}$인 반원 $\\mathrm{O}$에서 지름이 $\\overline{\\mathrm{AB}}$이고 호 위의 점 $\\mathrm{C}$에 대하여 $\\angle\\mathrm{ABC} = 15^\\circ$일 때, 현 $\\mathrm{BC}$와 짧은 호 $\\mathrm{BC}$로 둘러싸인 부분의 넓이를 구하시오. (7점)",
    "choices": [],
    "answer": "$(15\\pi - 9)\\,\\text{cm}^2$",
    "solution": "반원의 중심 $\\mathrm{O}$와 점 $\\mathrm{C}$를 잇는 보조선 $\\overline{\\mathrm{OC}}$를 그으면 $\\overline{\\mathrm{OB}} = \\overline{\\mathrm{OC}} = 6\\,\\text{cm}$이다.\n$\\triangle\\mathrm{OBC}$는 이등변삼각형이므로 $\\angle\\mathrm{OCB} = \\angle\\mathrm{OBC} = 15^\\circ$이고, 따라서 중심각 $\\angle\\mathrm{BOC} = 180^\\circ - 30^\\circ = 150^\\circ$이다.\n부채꼴 $\\mathrm{OBC}$의 넓이는 $\\pi \\times 6^2 \\times \\dfrac{150^\\circ}{360^\\circ} = 15\\pi\\,\\text{cm}^2$이다.\n또한 $\\triangle\\mathrm{OBC}$의 넓이는 $\\dfrac{1}{2} \\times 6 \\times 6 \\times \\sin(180^\\circ - 150^\\circ) = 18 \\times \\sin 30^\\circ = 9\\,\\text{cm}^2$이다.\n따라서 구하는 활꼴의 넓이는 $(15\\pi - 9)\\,\\text{cm}^2$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_풍덕중_2학기_중간_중3_유사2_plans/q23-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "30° 대신 15°를 주어 둔각 중심각 150°의 부채꼴과 둔각삼각형 넓이를 함께 계산하게 했다.",
    "primaryMethod": "보조선 $\\overline{\\mathrm{OC}}$로 중심각 $150^\\circ$를 구해 부채꼴 넓이에서 둔각삼각형 $\\mathrm{OBC}$ 넓이를 뺀다.",
    "decisiveStep": "부채꼴 $15\\pi$에서 삼각형 $9$를 빼서 $(15\\pi - 9)\\,\\text{cm}^2$를 구하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_TRIANGLE_AREA",
      "CC_ISOSCELES_TRIANGLE"
    ],
    "conditionKeys": [
      "COND_SEMICIRCLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_풍덕중_2학기_중간_중3_유사2/q23-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-068",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_CHORD_PERP_BISECTOR"
  },
  {
    "id": 24,
    "sourceQid": "24",
    "sourceQuestionNo": "24",
    "displayNo": "서술형 3",
    "sourceOrdinal": 24,
    "points": 8,
    "score": 8,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "9-12-15 직각삼각형 내접원 반지름과 여집합 넓이 구하기",
    "category": "원의 성질",
    "tags": [
      "서술형",
      "직각삼각형 내접원"
    ],
    "content": "【서술형 3】 다음 그림에서 $\\angle\\mathrm{A} = 90^\\circ$, $\\overline{\\mathrm{AB}} = 9\\,\\text{cm}$, $\\overline{\\mathrm{AC}} = 12\\,\\text{cm}$인 직각삼각형 $\\mathrm{ABC}$는 원 $\\mathrm{O}$에 외접하고, 세 점 $\\mathrm{D}$, $\\mathrm{E}$, $\\mathrm{F}$는 각각 변 $\\mathrm{AB}$, $\\mathrm{BC}$, $\\mathrm{CA}$와의 접점이다. 아래 물음에 답하시오. (8점)<br>(1) $\\overline{\\mathrm{BD}}$, $\\overline{\\mathrm{CF}}$의 길이를 각각 구하시오. (2점)<br>(2) 원 $\\mathrm{O}$의 반지름의 길이를 구하시오. (3점)<br>(3) $\\triangle\\mathrm{ABC}$의 내부에서 원 $\\mathrm{O}$의 내부를 제외한 부분의 넓이를 구하시오. (3점)",
    "choices": [],
    "answer": "(1) $\\overline{\\mathrm{BD}} = 6\\,\\text{cm}$, $\\overline{\\mathrm{CF}} = 9\\,\\text{cm}$; (2) $3\\,\\text{cm}$; (3) $(54 - 9\\pi)\\,\\text{cm}^2$",
    "solution": "피타고라스 정리에 의해 $\\overline{\\mathrm{BC}} = \\sqrt{9^2 + 12^2} = 15\\,\\text{cm}$이다.\n(1)(2) 원 $\\mathrm{O}$의 반지름을 $r\\,\\text{cm}$라 하면 $\\angle\\mathrm{A} = 90^\\circ$이므로 $\\overline{\\mathrm{AD}} = \\overline{\\mathrm{AF}} = r$이다.\n$\\overline{\\mathrm{BD}} = \\overline{\\mathrm{BE}} = 9 - r$, $\\overline{\\mathrm{CF}} = \\overline{\\mathrm{CE}} = 12 - r$이므로 $(9 - r) + (12 - r) = 15 \\implies 21 - 2r = 15 \\implies r = 3\\,\\text{cm}$이다.\n따라서 $\\overline{\\mathrm{BD}} = 9 - 3 = 6\\,\\text{cm}$, $\\overline{\\mathrm{CF}} = 12 - 3 = 9\\,\\text{cm}$이다.\n(3) $\\triangle\\mathrm{ABC}$의 넓이는 $\\dfrac{1}{2} \\times 9 \\times 12 = 54\\,\\text{cm}^2$, 원 $\\mathrm{O}$의 넓이는 $9\\pi\\,\\text{cm}^2$이므로 구하는 넓이는 $(54 - 9\\pi)\\,\\text{cm}^2$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_풍덕중_2학기_중간_중3_유사2_plans/q24-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "9-12-15 직각삼각형으로 바꾸어 반지름 r=3을 구하고 삼각형에서 원 넓이를 빼게 했다.",
    "primaryMethod": "접선 길이 합 $(9-r)+(12-r)=15$로 $r=3$을 구해 각 접선과 여집합 넓이를 구한다.",
    "decisiveStep": "$r=3\\,\\text{cm}$에서 $(54-9\\pi)\\,\\text{cm}^2$를 구하는 단계",
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_RIGHT_TRIANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/21_풍덕중_2학기_중간_중3_유사2/q24-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-072",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_LENGTH"
  }
];
