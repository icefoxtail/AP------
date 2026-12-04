window.examTitle = "24_연향중_1학기_기말_중2_유사";
window.examDisplayTitle = "24년 연향중 중2 1학기 기말 유사문제";

window.questionBank = [
  {
    "id": 1,
    "category": "연립일차방정식",
    "standardCourse": "중2",
    "curriculum": "2015",
    "curriculumKey": "2015",
    "courseKey": "M2",
    "standardUnitKey": "M2-03",
    "standardUnit": "연립일차방정식",
    "standardUnitOrder": 3,
    "subUnitKey": "M2-03-SIMULTANEOUS_LINEAR_EQUATION",
    "subUnit": "연립일차방정식",
    "subUnitConfidence": "candidate_evidence",
    "subUnitClassificationDepth": "complete_candidate",
    "conceptClusterKey": "SIMULTANEOUS_LINEAR_EQUATION",
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [
      "객관식",
      "연립일차방정식"
    ],
    "wide": false,
    "content": "다음 중에서 미지수가 $2$개인 일차방정식인 것은? [3점]",
    "choices": [
      "$\\dfrac{1}{2}x - 2y + 3 = 0$",
      "$x^2 + 2y = 3x$",
      "$4x - y = 2(2x - y) + 1$",
      "$3(x - 1) = 2x + 5$",
      "$2x - 3y = 2x - 3y + 4$"
    ],
    "answer": "①",
    "solution": "미지수가 $2$개인 일차방정식은 동류항을 모두 이항하여 정리했을 때 $ax + by + c = 0$ ($a, b, c$는 상수, $a \\ne 0, b \\ne 0$)의 꼴로 나타내어져야 한다.  \n$$  \n\\begin{aligned}  \n\\text{① } & \\frac{1}{2}x - 2y + 3 = 0 \\implies x, y\\text{의 } 2\\text{개의 미지수가 있고 모두 차수가 } 1\\text{이므로 미지수가 } 2\\text{개인 일차방정식이다. (참)} \\\\  \n\\text{② } & x^2 + 2y - 3x = 0 \\implies x\\text{의 최고차수가 } 2\\text{이므로 일차방정식이 아니다. (거짓)} \\\\  \n\\text{③ } & 4x - y = 4x - 2y + 1 \\implies y - 1 = 0 \\implies x\\text{가 소거되어 미지수가 } 1\\text{개뿐이다. (거짓)} \\\\  \n\\text{④ } & 3x - 3 = 2x + 5 \\implies x - 8 = 0 \\implies \\text{미지수가 } x \\text{ } 1\\text{개뿐이다. (거짓)} \\\\  \n\\text{⑤ } & 2x - 3y = 2x - 3y + 4 \\implies 0 = 4 \\implies 미지수가 모두 소거되어 거짓인 등식이 된다. (거짓)  \n\\end{aligned}  \n$$  \n따라서 미지수가 $2$개인 일차방정식인 것은 ①이다.",
    "score": 3,
    "points": 3,
    "difficultyBucket": 1,
    "problemTypeKey": "PT_M2_PROBABILITY",
    "templateKey": "",
    "crossConceptKeys": [
      "CC_EQUATION_DEFINITION"
    ],
    "conditionKeys": [
      "COND_NONE"
    ],
    "integrationPattern": "CASE_BRANCH",
    "rpmPrimaryRecordId": "M2-RPM-030",
    "sourceQid": 1,
    "variationType": "NUMERIC",
    "problemPlanRef": "archive/exams/similar/middle/m2/1final/24_연향중_1학기_기말_중2_유사_plans/q01-problem.plan.json"
  },
  {
    "id": 2,
    "category": "연립일차방정식",
    "standardCourse": "중2",
    "curriculum": "2015",
    "curriculumKey": "2015",
    "courseKey": "M2",
    "standardUnitKey": "M2-03",
    "standardUnit": "연립일차방정식",
    "standardUnitOrder": 3,
    "subUnitKey": "M2-03-SIMULTANEOUS_LINEAR_EQUATION",
    "subUnit": "연립일차방정식",
    "subUnitConfidence": "candidate_evidence",
    "subUnitClassificationDepth": "complete_candidate",
    "conceptClusterKey": "SIMULTANEOUS_LINEAR_EQUATION",
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [
      "객관식",
      "연립일차방정식"
    ],
    "wide": false,
    "content": "연립방정식 $\\begin{cases} ax - 3y = 3 \\\\ 3x + 2y = -1 \\end{cases}$ 의 해가 $x = 3, y = b$ 일 때, $ab$의 값을 구하면? (단, $a, b$는 상수) [4점]",
    "choices": [
      "$-20$",
      "$20$",
      "$-12$",
      "$15$",
      "$24$"
    ],
    "answer": "②",
    "solution": "1단계: $x = 3, y = b$를 두 번째 식 $3x + 2y = -1$에 대입하여 $b$를 구한다.  \n$$  \n\\begin{aligned}  \n3(3) + 2b &= -1 \\\\  \n9 + 2b &= -1 \\\\  \n2b &= -10 \\\\  \nb &= -5  \n\\end{aligned}  \n$$\n\n2단계: 구한 해 $x = 3, y = -5$를 첫 번째 식 $ax - 3y = 3$에 대입하여 $a$를 구한다.  \n$$  \n\\begin{aligned}  \na(3) - 3(-5) &= 3 \\\\  \n3a + 15 &= 3 \\\\  \n3a &= -12 \\\\  \na &= -4  \n\\end{aligned}  \n$$\n\n3단계: $ab$의 값을 계산한다.  \n$$  \nab = (-4) \\times (-5) = 20  \n$$  \n그러므로 정답은 ②이다.",
    "score": 4,
    "points": 4,
    "difficultyBucket": 2,
    "problemTypeKey": "PT_M2_PROBABILITY",
    "templateKey": "",
    "crossConceptKeys": [
      "CC_ALGEBRAIC_SUBSTITUTION"
    ],
    "conditionKeys": [
      "COND_RATIONAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "rpmPrimaryRecordId": "M2-RPM-030",
    "sourceQid": 2,
    "variationType": "NUMERIC",
    "problemPlanRef": "archive/exams/similar/middle/m2/1final/24_연향중_1학기_기말_중2_유사_plans/q02-problem.plan.json"
  },
  {
    "id": 3,
    "category": "연립일차방정식",
    "standardCourse": "중2",
    "curriculum": "2015",
    "curriculumKey": "2015",
    "courseKey": "M2",
    "standardUnitKey": "M2-03",
    "standardUnit": "연립일차방정식",
    "standardUnitOrder": 3,
    "subUnitKey": "M2-03-SIMULTANEOUS_LINEAR_EQUATION",
    "subUnit": "연립일차방정식",
    "subUnitConfidence": "candidate_evidence",
    "subUnitClassificationDepth": "complete_candidate",
    "conceptClusterKey": "SIMULTANEOUS_LINEAR_EQUATION",
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [
      "객관식",
      "연립일차방정식"
    ],
    "wide": false,
    "content": "연립방정식 $\\begin{cases} \\dfrac{x}{3} - 0.2y = 1.1 \\\\ \\dfrac{x}{6} - \\dfrac{y-2}{3} = 2 \\end{cases}$ 의 해가 일차방정식 $x - 2y = k$를 만족시킬 때, 상수 $k$의 값은? [4점]",
    "choices": [
      "$2$",
      "$4$",
      "$6$",
      "$8$",
      "$10$"
    ],
    "answer": "④",
    "solution": "연립방정식의 두 번째 식을 정리하여 $x - 2y$의 형태를 직접 유도한다.  \n$$  \n\\frac{x}{6} - \\frac{y-2}{3} = 2  \n$$  \n양변에 분모의 최소공배수인 $6$을 곱한다.  \n$$  \n\\begin{aligned}  \n6 \\times \\left(\\frac{x}{6}\\right) - 6 \\times \\left(\\frac{y-2}{3}\\right) &= 6 \\times 2 \\\\  \nx - 2(y - 2) &= 12 \\\\  \nx - 2y + 4 &= 12 \\\\  \nx - 2y &= 12 - 4 \\\\  \nx - 2y &= 8  \n\\end{aligned}  \n$$  \n연립방정식의 해가 $x - 2y = k$를 만족시키므로  \n$$  \nk = 8  \n$$  \n그러므로 정답은 ④이다.",
    "score": 4,
    "points": 4,
    "difficultyBucket": 2,
    "problemTypeKey": "PT_M2_PROBABILITY",
    "templateKey": "",
    "crossConceptKeys": [
      "CC_FRACTION_ARITHMETIC"
    ],
    "conditionKeys": [
      "COND_RATIONAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "rpmPrimaryRecordId": "M2-RPM-030",
    "sourceQid": 3,
    "variationType": "NUMERIC",
    "problemPlanRef": "archive/exams/similar/middle/m2/1final/24_연향중_1학기_기말_중2_유사_plans/q03-problem.plan.json"
  },
  {
    "id": 4,
    "category": "연립일차방정식",
    "standardCourse": "중2",
    "curriculum": "2015",
    "curriculumKey": "2015",
    "courseKey": "M2",
    "standardUnitKey": "M2-03",
    "standardUnit": "연립일차방정식",
    "standardUnitOrder": 3,
    "subUnitKey": "M2-03-SIMULTANEOUS_LINEAR_EQUATION",
    "subUnit": "연립일차방정식",
    "subUnitConfidence": "candidate_evidence",
    "subUnitClassificationDepth": "complete_candidate",
    "conceptClusterKey": "SIMULTANEOUS_LINEAR_EQUATION",
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [
      "객관식",
      "연립일차방정식"
    ],
    "wide": false,
    "content": "연립방정식 $\\begin{cases} x + 2y = a \\\\ 4x - by = 28 \\end{cases}$ 의 해가 무수히 많을 때, $a - b$의 값을 구하면? (단, $a, b$는 상수) [4점]",
    "choices": [
      "$-15$",
      "$-1$",
      "$1$",
      "$7$",
      "$15$"
    ],
    "answer": "⑤",
    "solution": "연립방정식의 해가 무수히 많으려면 두 일차방정식의 계수와 상수항의 비가 모두 같아야 한다.  \n즉, $\\dfrac{1}{4} = \\dfrac{2}{-b} = \\dfrac{a}{28}$ 이 성립해야 한다.\n\n1단계: $b$의 값을 구한다.  \n$$  \n\\frac{1}{4} = \\frac{2}{-b} \\implies -b = 4 \\times 2 = 8 \\implies b = -8  \n$$\n\n2단계: $a$의 값을 구한다.  \n$$  \n\\frac{1}{4} = \\frac{a}{28} \\implies 4a = 28 \\implies a = 7  \n$$\n\n3단계: $a - b$의 값을 계산한다.  \n$$  \na - b = 7 - (-8) = 7 + 8 = 15  \n$$  \n그러므로 정답은 ⑤이다.",
    "score": 4,
    "points": 4,
    "difficultyBucket": 2,
    "problemTypeKey": "PT_M2_PROBABILITY",
    "templateKey": "",
    "crossConceptKeys": [
      "CC_RATIO_PROPORTION"
    ],
    "conditionKeys": [
      "COND_RATIONAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "rpmPrimaryRecordId": "M2-RPM-030",
    "sourceQid": 4,
    "variationType": "NUMERIC",
    "problemPlanRef": "archive/exams/similar/middle/m2/1final/24_연향중_1학기_기말_중2_유사_plans/q04-problem.plan.json"
  },
  {
    "id": 5,
    "category": "연립일차방정식",
    "standardCourse": "중2",
    "curriculum": "2015",
    "curriculumKey": "2015",
    "courseKey": "M2",
    "standardUnitKey": "M2-03",
    "standardUnit": "연립일차방정식",
    "standardUnitOrder": 3,
    "subUnitKey": "M2-03-SIMULTANEOUS_LINEAR_EQUATION",
    "subUnit": "연립일차방정식",
    "subUnitConfidence": "candidate_evidence",
    "subUnitClassificationDepth": "complete_candidate",
    "conceptClusterKey": "SIMULTANEOUS_LINEAR_EQUATION",
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [
      "객관식",
      "연립일차방정식"
    ],
    "wide": false,
    "content": "연립방정식 $\\begin{cases} 2x - ay = 4 \\\\ x - 5y = 6 \\end{cases}$ 을 만족시키는 $x$의 값이 $y$의 $2$배일 때, 상수 $a$의 값을 구하면? [4점]",
    "choices": [
      "$-6$",
      "$-4$",
      "$6$",
      "$8$",
      "$10$"
    ],
    "answer": "③",
    "solution": "$x$의 값이 $y$의 $2$배이므로 다음 관계식이 성립한다.  \n$$  \nx = 2y  \n$$  \n1단계: $x = 2y$를 두 번째 식 $x - 5y = 6$에 대입한다.  \n$$  \n\\begin{aligned}  \n2y - 5y &= 6 \\\\  \n-3y &= 6 \\\\  \ny &= -2  \n\\end{aligned}  \n$$  \n따라서 $x$의 값은  \n$$  \nx = 2(-2) = -4  \n$$\n\n2단계: 구한 해 $x = -4, y = -2$를 첫 번째 식 $2x - ay = 4$에 대입하여 $a$를 구한다.  \n$$  \n\\begin{aligned}  \n2(-4) - a(-2) &= 4 \\\\  \n-8 + 2a &= 4 \\\\  \n2a &= 12 \\\\  \na &= 6  \n\\end{aligned}  \n$$  \n그러므로 정답은 ③이다.",
    "score": 4,
    "points": 4,
    "difficultyBucket": 2,
    "problemTypeKey": "PT_M2_PROBABILITY",
    "templateKey": "",
    "crossConceptKeys": [
      "CC_ALGEBRAIC_SUBSTITUTION"
    ],
    "conditionKeys": [
      "COND_RATIONAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "rpmPrimaryRecordId": "M2-RPM-030",
    "sourceQid": 5,
    "variationType": "NUMERIC",
    "problemPlanRef": "archive/exams/similar/middle/m2/1final/24_연향중_1학기_기말_중2_유사_plans/q05-problem.plan.json"
  },
  {
    "id": 6,
    "image": "assets/images/24_연향중_1학기_기말_중2_유사/q06-problem.svg",
    "category": "연립일차방정식의 활용",
    "standardCourse": "중2",
    "curriculum": "2015",
    "curriculumKey": "2015",
    "courseKey": "M2",
    "standardUnitKey": "M2-03",
    "standardUnit": "연립일차방정식",
    "standardUnitOrder": 3,
    "subUnitKey": "M2-03-SIMULTANEOUS_LINEAR_EQUATION_WORD",
    "subUnit": "연립일차방정식의 활용",
    "subUnitConfidence": "candidate_evidence",
    "subUnitClassificationDepth": "complete_candidate",
    "conceptClusterKey": "SIMULTANEOUS_LINEAR_EQUATION_WORD_PROBLEM",
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [
      "객관식",
      "연립일차방정식의 활용"
    ],
    "wide": false,
    "content": "모양과 크기가 같은 직사각형 모양의 타일 여러 장을 이어 붙이려고 한다. 가로의 길이를 $x\\,\\mathrm{cm}$, 세로의 길이를 $y\\,\\mathrm{cm}$라 하자 ($x > y$). 타일을 이어 붙였을 때 다음 두 조건이 성립한다.  \n- 가로로 $2$장 이어 붙인 길이와 세로로 $3$장 이어 붙인 길이의 차가 $8\\,\\mathrm{cm}$이다.  \n- 가로로 $1$장, 세로로 $2$장을 이어 붙인 길이의 합이 $18\\,\\mathrm{cm}$이다.  \n이때 직사각형 타일 $1$장의 넓이를 구하면? [4점]",
    "choices": [
      "$40\\,\\mathrm{cm}^2$",
      "$36\\,\\mathrm{cm}^2$",
      "$44\\,\\mathrm{cm}^2$",
      "$48\\,\\mathrm{cm}^2$",
      "$50\\,\\mathrm{cm}^2$"
    ],
    "answer": "①",
    "solution": "1단계: 문제의 조건에 따라 연립방정식을 세운다.  \n$$  \n\\begin{cases}  \n2x - 3y = 8 \\\\  \nx + 2y = 18  \n\\end{cases}  \n$$\n\n2단계: 연립방정식을 푼다.  \n두 번째 식에서 $x = 18 - 2y$를 첫 번째 식에 대입한다.  \n$$  \n\\begin{aligned}  \n2(18 - 2y) - 3y &= 8 \\\\  \n36 - 4y - 3y &= 8 \\\\  \n-7y &= 8 - 36 \\\\  \n-7y &= -28 \\\\  \ny &= 4  \n\\end{aligned}  \n$$  \n$y = 4$를 $x = 18 - 2y$에 대입한다.  \n$$  \nx = 18 - 2(4) = 18 - 8 = 10  \n$$\n\n3단계: 직사각형 타일 $1$장의 넓이를 구한다.  \n$$  \n\\text{넓이} = x \\times y = 10 \\times 4 = 40\\,\\mathrm{cm}^2  \n$$  \n그러므로 정답은 ①이다.",
    "score": 4,
    "points": 4,
    "difficultyBucket": 2,
    "problemTypeKey": "PT_M2_PROBABILITY",
    "templateKey": "",
    "crossConceptKeys": [
      "CC_PLANE_GEOMETRY_AREA"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "rpmPrimaryRecordId": "M2-RPM-038",
    "sourceQid": 6,
    "variationType": "NUMERIC",
    "problemPlanRef": "archive/exams/similar/middle/m2/1final/24_연향중_1학기_기말_중2_유사_plans/q06-problem.plan.json"
  },
  {
    "id": 7,
    "category": "연립일차방정식의 활용",
    "standardCourse": "중2",
    "curriculum": "2015",
    "curriculumKey": "2015",
    "courseKey": "M2",
    "standardUnitKey": "M2-03",
    "standardUnit": "연립일차방정식",
    "standardUnitOrder": 3,
    "subUnitKey": "M2-03-SIMULTANEOUS_LINEAR_EQUATION_WORD",
    "subUnit": "연립일차방정식의 활용",
    "subUnitConfidence": "candidate_evidence",
    "subUnitClassificationDepth": "complete_candidate",
    "conceptClusterKey": "SIMULTANEOUS_LINEAR_EQUATION_WORD_PROBLEM",
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [
      "객관식",
      "연립일차방정식의 활용"
    ],
    "wide": false,
    "content": "총 거리가 $8\\,\\mathrm{km}$인 건강 걷기 대회에 참가하였다. 처음에는 분속 $120\\,\\mathrm{m}$로 걷다가 도중에 힘이 들어 분속 $80\\,\\mathrm{m}$로 걸어서 $1$시간 $20$분($80$분) 만에 완주하였다. 이때 분속 $120\\,\\mathrm{m}$로 걸은 거리는? [5점]",
    "choices": [
      "$3600\\,\\mathrm{m}$",
      "$4800\\,\\mathrm{m}$",
      "$5200\\,\\mathrm{m}$",
      "$5600\\,\\mathrm{m}$",
      "$6000\\,\\mathrm{m}$"
    ],
    "answer": "②",
    "solution": "1단계: 단위를 통일한다.  \n총 거리: $8\\,\\mathrm{km} = 8000\\,\\mathrm{m}$  \n총 걸린 시간: $1\\text{시간 } 20\\text{분} = 80\\text{분}$\n\n2단계: 미지수를 정하고 연립방정식을 세운다.  \n분속 $120\\,\\mathrm{m}$로 걸은 시간을 $x$분, 분속 $80\\,\\mathrm{m}$로 걸은 시간을 $y$분이라 하면  \n$$  \n\\begin{cases}  \nx + y = 80 \\\\  \n120x + 80y = 8000  \n\\end{cases}  \n$$\n\n3단계: 연립방정식을 푼다.  \n두 번째 식의 양변을 $40$으로 나눈다.  \n$$  \n3x + 2y = 200  \n$$  \n첫 번째 식의 양변에 $2$를 곱한다.  \n$$  \n2x + 2y = 160  \n$$  \n두 식을 변끼리 빼면  \n$$  \n(3x + 2y) - (2x + 2y) = 200 - 160 \\implies x = 40\\text{분}  \n$$\n\n4단계: 분속 $120\\,\\mathrm{m}$로 걸은 거리를 계산한다.  \n$$  \n\\text{거리} = 120 \\times 40 = 4800\\,\\mathrm{m}  \n$$  \n그러므로 정답은 ②이다.",
    "score": 5,
    "points": 5,
    "difficultyBucket": 3,
    "problemTypeKey": "PT_M2_PROBABILITY",
    "templateKey": "",
    "crossConceptKeys": [
      "CC_SPEED_DISTANCE_TIME"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "rpmPrimaryRecordId": "M2-RPM-038",
    "sourceQid": 7,
    "variationType": "NUMERIC",
    "problemPlanRef": "archive/exams/similar/middle/m2/1final/24_연향중_1학기_기말_중2_유사_plans/q07-problem.plan.json"
  },
  {
    "id": 8,
    "category": "일차함수의 뜻과 그래프",
    "standardCourse": "중2",
    "curriculum": "2015",
    "curriculumKey": "2015",
    "courseKey": "M2",
    "standardUnitKey": "M2-04",
    "standardUnit": "일차함수와 그래프",
    "standardUnitOrder": 4,
    "subUnitKey": "M2-04-LINEAR_FUNCTION_BASIC",
    "subUnit": "일차함수의 뜻과 그래프",
    "subUnitConfidence": "candidate_evidence",
    "subUnitClassificationDepth": "complete_candidate",
    "conceptClusterKey": "LINEAR_FUNCTION_GRAPH",
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [
      "객관식",
      "일차함수의 뜻과 그래프"
    ],
    "wide": false,
    "content": "다음 중에서 $y$가 $x$의 일차함수가 아닌 것은? [3점]",
    "choices": [
      "한 변의 길이가 $x\\,\\mathrm{cm}$인 정삼각형의 둘레의 길이 $y\\,\\mathrm{cm}$",
      "시속 $70\\,\\mathrm{km}$로 $x$시간 동안 달린 자동차의 이동 거리 $y\\,\\mathrm{km}$",
      "한 자루에 $500$원인 볼펜 $x$자루를 사고 $5000$원을 냈을 때의 거스름돈 $y$원",
      "넓이가 $30\\,\\mathrm{cm}^2$인 평행사변형의 밑변의 길이가 $x\\,\\mathrm{cm}$일 때, 높이 $y\\,\\mathrm{cm}$",
      "$100\\,\\mathrm{L}$의 물이 담긴 물통에서 매분 $4\\,\\mathrm{L}$씩 물을 뺄 때, $x$분 후 남아 있는 물의 양 $y\\,\\mathrm{L}$"
    ],
    "answer": "④",
    "solution": "각 보기를 $x$와 $y$ 사이의 관계식으로 나타낸다.  \n$$  \n\\begin{aligned}  \n\\text{① } & y = 3x \\implies y = ax + b \\text{ 꼴이므로 일차함수이다.} \\\\  \n\\text{② } & y = 70x \\implies y = ax + b \\text{ 꼴이므로 일차함수이다.} \\\\  \n\\text{③ } & y = 5000 - 500x = -500x + 5000 \\implies y = ax + b \\text{ 꼴이므로 일차함수이다.} \\\\  \n\\text{④ } & x \\times y = 30 \\implies y = \\frac{30}{x} \\implies y\\text{가 } x\\text{에 반비례하는 함수이므로 일차함수가 아니다. (참)} \\\\  \n\\text{⑤ } & y = 100 - 4x = -4x + 100 \\implies y = ax + b \\text{ 꼴이므로 일차함수이다.}  \n\\end{aligned}  \n$$  \n따라서 $y$가 $x$의 일차함수가 아닌 것은 ④이다.",
    "score": 3,
    "points": 3,
    "difficultyBucket": 1,
    "problemTypeKey": "PT_M2_FUNCTION_VALUE_PRIME_COUNT",
    "templateKey": "",
    "crossConceptKeys": [
      "CC_FUNCTION_DEFINITION"
    ],
    "conditionKeys": [
      "COND_NONE"
    ],
    "integrationPattern": "CASE_BRANCH",
    "rpmPrimaryRecordId": "M2-RPM-046",
    "sourceQid": 8,
    "variationType": "NUMERIC",
    "problemPlanRef": "archive/exams/similar/middle/m2/1final/24_연향중_1학기_기말_중2_유사_plans/q08-problem.plan.json"
  },
  {
    "id": 9,
    "category": "일차함수의 뜻과 그래프",
    "standardCourse": "중2",
    "curriculum": "2015",
    "curriculumKey": "2015",
    "courseKey": "M2",
    "standardUnitKey": "M2-04",
    "standardUnit": "일차함수와 그래프",
    "standardUnitOrder": 4,
    "subUnitKey": "M2-04-LINEAR_FUNCTION_BASIC",
    "subUnit": "일차함수의 뜻과 그래프",
    "subUnitConfidence": "candidate_evidence",
    "subUnitClassificationDepth": "complete_candidate",
    "conceptClusterKey": "LINEAR_FUNCTION_GRAPH",
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [
      "객관식",
      "일차함수의 뜻과 그래프"
    ],
    "wide": false,
    "content": "함수 $f(x) = -\\dfrac{18}{x} + 4$ 에 대하여 $3f(9) + f(-3)$의 값을 구하면? [4점]",
    "choices": [
      "$8$",
      "$10$",
      "$12$",
      "$14$",
      "$16$"
    ],
    "answer": "⑤",
    "solution": "1단계: $f(9)$의 값을 구한다.  \n$$  \nf(9) = -\\frac{18}{9} + 4 = -2 + 4 = 2  \n$$\n\n2단계: $f(-3)$의 값을 구한다.  \n$$  \nf(-3) = -\\frac{18}{-3} + 4 = 6 + 4 = 10  \n$$\n\n3단계: $3f(9) + f(-3)$의 값을 계산한다.  \n$$  \n\\begin{aligned}  \n3f(9) + f(-3) &= 3(2) + 10 \\\\  \n&= 6 + 10 \\\\  \n&= 16  \n\\end{aligned}  \n$$  \n그러므로 정답은 ⑤이다.",
    "score": 3,
    "points": 3,
    "difficultyBucket": 2,
    "problemTypeKey": "PT_M2_FUNCTION_VALUE_PRIME_COUNT",
    "templateKey": "",
    "crossConceptKeys": [
      "CC_ALGEBRAIC_SUBSTITUTION"
    ],
    "conditionKeys": [
      "COND_RATIONAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "rpmPrimaryRecordId": "M2-RPM-046",
    "sourceQid": 9,
    "variationType": "NUMERIC",
    "problemPlanRef": "archive/exams/similar/middle/m2/1final/24_연향중_1학기_기말_중2_유사_plans/q09-problem.plan.json"
  },
  {
    "id": 10,
    "category": "일차함수의 뜻과 그래프",
    "standardCourse": "중2",
    "curriculum": "2015",
    "curriculumKey": "2015",
    "courseKey": "M2",
    "standardUnitKey": "M2-04",
    "standardUnit": "일차함수와 그래프",
    "standardUnitOrder": 4,
    "subUnitKey": "M2-04-LINEAR_FUNCTION_BASIC",
    "subUnit": "일차함수의 뜻과 그래프",
    "subUnitConfidence": "candidate_evidence",
    "subUnitClassificationDepth": "complete_candidate",
    "conceptClusterKey": "LINEAR_FUNCTION_GRAPH",
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [
      "객관식",
      "일차함수의 뜻과 그래프"
    ],
    "wide": false,
    "content": "일차함수 $y = \\dfrac{3}{4}x - 3$ 의 그래프를 $y$축의 방향으로 $\\dfrac{3}{2}$만큼 평행이동한 그래프의 $x$절편을 구하면? [4점]",
    "choices": [
      "$-2$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "③",
    "solution": "1단계: 평행이동한 일차함수의 식을 구한다.  \n일차함수 $y = \\dfrac{3}{4}x - 3$의 그래프를 $y$축의 방향으로 $\\dfrac{3}{2}$만큼 평행이동하면  \n$$  \n\\begin{aligned}  \ny &= \\frac{3}{4}x - 3 + \\frac{3}{2} \\\\  \n&= \\frac{3}{4}x - \\frac{6}{2} + \\frac{3}{2} \\\\  \n&= \\frac{3}{4}x - \\frac{3}{2}  \n\\end{aligned}  \n$$\n\n2단계: $x$절편을 구한다.  \n$x$절편은 그래프가 $x$축과 만나는 점의 $x$좌표이므로 $y = 0$을 대입한다.  \n$$  \n\\begin{aligned}  \n0 &= \\frac{3}{4}x - \\frac{3}{2} \\\\  \n\\frac{3}{4}x &= \\frac{3}{2} \\\\  \nx &= \\frac{3}{2} \\times \\frac{4}{3} = 2  \n\\end{aligned}  \n$$  \n따라서 $x$절편은 $2$이다.  \n그러므로 정답은 ③이다.",
    "score": 3,
    "points": 3,
    "difficultyBucket": 2,
    "problemTypeKey": "PT_M2_FUNCTION_VALUE_PRIME_COUNT",
    "templateKey": "",
    "crossConceptKeys": [
      "CC_COORDINATE_INTERCEPT"
    ],
    "conditionKeys": [
      "COND_RATIONAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "rpmPrimaryRecordId": "M2-RPM-046",
    "sourceQid": 10,
    "variationType": "NUMERIC",
    "problemPlanRef": "archive/exams/similar/middle/m2/1final/24_연향중_1학기_기말_중2_유사_plans/q10-problem.plan.json"
  },
  {
    "id": 11,
    "category": "일차함수의 뜻과 그래프",
    "standardCourse": "중2",
    "curriculum": "2015",
    "curriculumKey": "2015",
    "courseKey": "M2",
    "standardUnitKey": "M2-04",
    "standardUnit": "일차함수와 그래프",
    "standardUnitOrder": 4,
    "subUnitKey": "M2-04-LINEAR_FUNCTION_BASIC",
    "subUnit": "일차함수의 뜻과 그래프",
    "subUnitConfidence": "candidate_evidence",
    "subUnitClassificationDepth": "complete_candidate",
    "conceptClusterKey": "LINEAR_FUNCTION_GRAPH",
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [
      "객관식",
      "일차함수의 뜻과 그래프"
    ],
    "wide": false,
    "content": "일차함수 $y = ax + b$의 그래프는 일차함수 $y = 2x - 5$의 그래프와 평행하고, 일차함수 $y = \\dfrac{2}{3}x - 4$의 그래프와 $x$축 위에서 만난다고 한다. 이때 $a + b$의 값을 구하면? (단, $a, b$는 상수) [4점]",
    "choices": [
      "$-10$",
      "$-8$",
      "$-6$",
      "$6$",
      "$14$"
    ],
    "answer": "①",
    "solution": "1단계: 기울기 $a$를 구한다.  \n일차함수 $y = ax + b$의 그래프가 $y = 2x - 5$의 그래프와 평행하므로 기울기가 같다.  \n$$  \na = 2  \n$$\n\n2단계: $x$축과의 교점을 구한다.  \n$y = \\dfrac{2}{3}x - 4$의 그래프가 $x$축과 만나는 점($x$절편)을 구하기 위해 $y = 0$을 대입한다.  \n$$  \n\\frac{2}{3}x - 4 = 0 \\implies \\frac{2}{3}x = 4 \\implies x = 4 \\times \\frac{3}{2} = 6  \n$$  \n따라서 교점의 좌표는 $(6, 0)$이다.\n\n3단계: $y$절편 $b$를 구한다.  \n$y = 2x + b$의 그래프가 점 $(6, 0)$을 지나므로 대입한다.  \n$$  \n0 = 2(6) + b \\implies 12 + b = 0 \\implies b = -12  \n$$\n\n4단계: $a + b$의 값을 계산한다.  \n$$  \na + b = 2 + (-12) = -10  \n$$  \n그러므로 정답은 ①이다.",
    "score": 4,
    "points": 4,
    "difficultyBucket": 2,
    "problemTypeKey": "PT_M2_FUNCTION_VALUE_PRIME_COUNT",
    "templateKey": "",
    "crossConceptKeys": [
      "CC_PARALLEL_CONDITION",
      "CC_COORDINATE_INTERCEPT"
    ],
    "conditionKeys": [
      "COND_RATIONAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "rpmPrimaryRecordId": "M2-RPM-046",
    "sourceQid": 11,
    "variationType": "NUMERIC",
    "problemPlanRef": "archive/exams/similar/middle/m2/1final/24_연향중_1학기_기말_중2_유사_plans/q11-problem.plan.json",
    "solutionImage": "assets/images/24_연향중_1학기_기말_중2_유사/q11-solution.svg",
    "solutionImageAlt": "첫 직선과 구하는 직선의 기울기는 2로 같고, 구하는 직선은 둘째 직선과 x축 위 (6,0)에서 만난다.",
    "solutionImageCaption": "평행 조건과 x축 위의 교점 (6,0)",
    "solutionImageSize": "full",
    "solutionPlanRef": "archive/tools/geometry-equation/production/plans/24_연향중_1학기_기말_중2_유사/q11-solution.plan.json"
  },
  {
    "id": 12,
    "category": "일차함수의 뜻과 그래프",
    "standardCourse": "중2",
    "curriculum": "2015",
    "curriculumKey": "2015",
    "courseKey": "M2",
    "standardUnitKey": "M2-04",
    "standardUnit": "일차함수와 그래프",
    "standardUnitOrder": 4,
    "subUnitKey": "M2-04-LINEAR_FUNCTION_BASIC",
    "subUnit": "일차함수의 뜻과 그래프",
    "subUnitConfidence": "candidate_evidence",
    "subUnitClassificationDepth": "complete_candidate",
    "conceptClusterKey": "LINEAR_FUNCTION_GRAPH",
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [
      "객관식",
      "일차함수의 뜻과 그래프"
    ],
    "wide": false,
    "content": "일차함수 $y = -4x + \\dfrac{5}{2}$ 의 그래프에서 $x$의 값이 $3$만큼 감소할 때, $y$의 값은 $k$만큼 증가한다고 한다. 이때 상수 $k$의 값을 구하면? [3점]",
    "choices": [
      "$-12$",
      "$12$",
      "$7$",
      "$-7$",
      "$\\dfrac{4}{3}$"
    ],
    "answer": "②",
    "solution": "일차함수 $y = ax + b$에서 기울기 $a$의 정의는 다음과 같다.  \n$$  \n\\text{기울기} = \\frac{y\\text{의 값의 증가량}}{x\\text{의 값의 증가량}}  \n$$  \n주어진 일차함수의 기울기는 $-4$이다.  \n$x$의 값이 $3$만큼 감소하므로 $x$의 값의 변화량은 $-3$이다.  \n$y$의 값의 증가량이 $k$이므로  \n$$  \n\\frac{k}{-3} = -4  \n$$  \n양변에 $-3$을 곱하여 $k$의 값을 구한다.  \n$$  \nk = (-4) \\times (-3) = 12  \n$$  \n그러므로 정답은 ②이다.",
    "score": 3,
    "points": 3,
    "difficultyBucket": 1,
    "problemTypeKey": "PT_M2_FUNCTION_VALUE_PRIME_COUNT",
    "templateKey": "",
    "crossConceptKeys": [
      "CC_SLOPE_FORMULA"
    ],
    "conditionKeys": [
      "COND_RATIONAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "rpmPrimaryRecordId": "M2-RPM-046",
    "sourceQid": 12,
    "variationType": "NUMERIC",
    "problemPlanRef": "archive/exams/similar/middle/m2/1final/24_연향중_1학기_기말_중2_유사_plans/q12-problem.plan.json"
  },
  {
    "id": 13,
    "category": "일차함수의 뜻과 그래프",
    "standardCourse": "중2",
    "curriculum": "2015",
    "curriculumKey": "2015",
    "courseKey": "M2",
    "standardUnitKey": "M2-04",
    "standardUnit": "일차함수와 그래프",
    "standardUnitOrder": 4,
    "subUnitKey": "M2-04-LINEAR_FUNCTION_BASIC",
    "subUnit": "일차함수의 뜻과 그래프",
    "subUnitConfidence": "candidate_evidence",
    "subUnitClassificationDepth": "complete_candidate",
    "conceptClusterKey": "LINEAR_FUNCTION_GRAPH",
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [
      "객관식",
      "일차함수의 뜻과 그래프"
    ],
    "wide": false,
    "content": "세 점 $(-2, -1)$, $(3, k)$, $(5, k+6)$ 이 한 직선 위에 있을 때, 상수 $k$의 값을 구하면? [4점]",
    "choices": [
      "$8$",
      "$10$",
      "$12$",
      "$14$",
      "$16$"
    ],
    "answer": "④",
    "solution": "세 점이 한 직선 위에 있으므로, 임의의 두 점을 택하여 구한 기울기가 모두 서로 같아야 한다.  \n1단계: 점 $(3, k)$와 점 $(5, k+6)$을 지나는 직선의 기울기를 구한다.  \n$$  \n\\text{기울기} = \\frac{(k+6) - k}{5 - 3} = \\frac{6}{2} = 3  \n$$\n\n2단계: 점 $(-2, -1)$과 점 $(3, k)$를 지나는 직선의 기울기도 $3$이어야 하므로 식을 세운다.  \n$$  \n\\begin{aligned}  \n\\frac{k - (-1)}{3 - (-2)} &= 3 \\\\  \n\\frac{k + 1}{5} &= 3 \\\\  \nk + 1 &= 15 \\\\  \nk &= 14  \n\\end{aligned}  \n$$  \n그러므로 정답은 ④이다.",
    "score": 4,
    "points": 4,
    "difficultyBucket": 2,
    "problemTypeKey": "PT_M2_FUNCTION_VALUE_PRIME_COUNT",
    "templateKey": "",
    "crossConceptKeys": [
      "CC_SLOPE_FORMULA"
    ],
    "conditionKeys": [
      "COND_RATIONAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "rpmPrimaryRecordId": "M2-RPM-046",
    "sourceQid": 13,
    "variationType": "NUMERIC",
    "problemPlanRef": "archive/exams/similar/middle/m2/1final/24_연향중_1학기_기말_중2_유사_plans/q13-problem.plan.json"
  },
  {
    "id": 14,
    "category": "일차함수와 일차방정식의 관계",
    "standardCourse": "중2",
    "curriculum": "2015",
    "curriculumKey": "2015",
    "courseKey": "M2",
    "standardUnitKey": "M2-04",
    "standardUnit": "일차함수와 그래프",
    "standardUnitOrder": 4,
    "subUnitKey": "M2-04-LINEAR_FUNCTION_EQUATION",
    "subUnit": "일차함수와 일차방정식의 관계",
    "subUnitConfidence": "candidate_evidence",
    "subUnitClassificationDepth": "complete_candidate",
    "conceptClusterKey": "LINEAR_FUNCTION_EQUATION_RELATION",
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [
      "객관식",
      "일차함수와 일차방정식의 관계"
    ],
    "wide": false,
    "content": "일차방정식 $2x + ky - 4k = 0$ 의 그래프가 점 $(3, -2)$를 지날 때, 이 그래프가 $x$축과 만나는 점의 좌표를 구하면? (단, $k$는 상수) [4점]",
    "choices": [
      "$(0, 2)$",
      "$(0, 4)$",
      "$(1, 0)$",
      "$(4, 0)$",
      "$(2, 0)$"
    ],
    "answer": "⑤",
    "solution": "1단계: 점 $(3, -2)$를 일차방정식 $2x + ky - 4k = 0$에 대입하여 $k$의 값을 구한다.  \n$$  \n\\begin{aligned}  \n2(3) + k(-2) - 4k &= 0 \\\\  \n6 - 2k - 4k &= 0 \\\\  \n6 - 6k &= 0 \\\\  \n6k &= 6 \\\\  \nk &= 1  \n\\end{aligned}  \n$$\n\n2단계: $k = 1$을 대입하여 일차방정식을 완성한다.  \n$$  \n2x + y - 4 = 0  \n$$\n\n3단계: 그래프가 $x$축과 만나는 점의 좌표를 구한다.  \n$x$축 위의 점은 $y = 0$이므로 대입한다.  \n$$  \n2x - 4 = 0 \\implies 2x = 4 \\implies x = 2  \n$$  \n따라서 $x$축과 만나는 점의 좌표는 $(2, 0)$이다.  \n그러므로 정답은 ⑤이다.",
    "score": 4,
    "points": 4,
    "difficultyBucket": 2,
    "problemTypeKey": "PT_M2_FUNCTION_VALUE_PRIME_COUNT",
    "templateKey": "",
    "crossConceptKeys": [
      "CC_COORDINATE_INTERCEPT"
    ],
    "conditionKeys": [
      "COND_RATIONAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "rpmPrimaryRecordId": "M2-RPM-054",
    "sourceQid": 14,
    "variationType": "NUMERIC",
    "problemPlanRef": "archive/exams/similar/middle/m2/1final/24_연향중_1학기_기말_중2_유사_plans/q14-problem.plan.json"
  },
  {
    "id": 15,
    "image": "assets/images/24_연향중_1학기_기말_중2_유사/q15-problem.svg",
    "category": "일차함수와 일차방정식의 관계",
    "standardCourse": "중2",
    "curriculum": "2015",
    "curriculumKey": "2015",
    "courseKey": "M2",
    "standardUnitKey": "M2-04",
    "standardUnit": "일차함수와 그래프",
    "standardUnitOrder": 4,
    "subUnitKey": "M2-04-LINEAR_FUNCTION_EQUATION",
    "subUnit": "일차함수와 일차방정식의 관계",
    "subUnitConfidence": "candidate_evidence",
    "subUnitClassificationDepth": "complete_candidate",
    "conceptClusterKey": "LINEAR_FUNCTION_EQUATION_RELATION",
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [
      "객관식",
      "일차함수와 일차방정식의 관계"
    ],
    "wide": false,
    "content": "직사각형 $ABCD$에서 가로 $BC = 12\\,\\mathrm{cm}$, 세로 $AB = 8\\,\\mathrm{cm}$이다. 점 $P$가 점 $B$를 출발하여 점 $C$를 향해 변 $BC$ 위를 매초 $2\\,\\mathrm{cm}$의 속력으로 움직이고 있다. 점 $P$가 점 $B$를 출발한 지 $x$초 후에 사다리꼴 $APCD$의 넓이가 $64\\,\\mathrm{cm}^2$가 된다고 할 때, $x$의 값을 구하면? [5점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "③",
    "solution": "1단계: $x$초 후 선분의 길이를 $x$에 대한 식으로 나타낸다.  \n점 $P$가 매초 $2\\,\\mathrm{cm}$로 움직이므로  \n$$  \nBP = 2x\\,\\mathrm{cm}  \n$$  \n변 $BC = 12\\,\\mathrm{cm}$이므로 선분 $PC$의 길이는  \n$$  \nPC = 12 - 2x\\,\\mathrm{cm}  \n$$\n\n2단계: 사다리꼴 $APCD$의 넓이를 구하는 관계식을 세운다.  \n윗변 $AD = 12\\,\\mathrm{cm}$, 아랫변 $PC = (12 - 2x)\\,\\mathrm{cm}$, 높이 $CD = 8\\,\\mathrm{cm}$이므로  \n$$  \n\\begin{aligned}  \n\\text{사다리꼴 } APCD\\text{의 넓이} &= \\frac{1}{2} \\times (AD + PC) \\times CD \\\\  \n&= \\frac{1}{2} \\times \\{12 + (12 - 2x)\\} \\times 8 \\\\  \n&= 4 \\times (24 - 2x) \\\\  \n&= 96 - 8x  \n\\end{aligned}  \n$$\n\n3단계: 사다리꼴의 넓이가 $64\\,\\mathrm{cm}^2$가 되는 $x$를 구한다.  \n$$  \n\\begin{aligned}  \n96 - 8x &= 64 \\\\  \n-8x &= 64 - 96 \\\\  \n-8x &= -32 \\\\  \nx &= 4  \n\\end{aligned}  \n$$  \n따라서 점 $P$가 출발한 지 $4$초 후이다.  \n그러므로 정답은 ③이다.",
    "score": 5,
    "points": 5,
    "difficultyBucket": 3,
    "problemTypeKey": "PT_M2_FUNCTION_VALUE_PRIME_COUNT",
    "templateKey": "",
    "crossConceptKeys": [
      "CC_PLANE_GEOMETRY_AREA"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "rpmPrimaryRecordId": "M2-RPM-054",
    "sourceQid": 15,
    "variationType": "NUMERIC",
    "problemPlanRef": "archive/exams/similar/middle/m2/1final/24_연향중_1학기_기말_중2_유사_plans/q15-problem.plan.json",
    "solutionImage": "assets/images/24_연향중_1학기_기말_중2_유사/q15-solution.svg",
    "solutionImageAlt": "P는 B에서 8cm 이동했고 PC는 4cm이다. 사다리꼴 APCD의 평행변 AD와 PC 및 높이 AB를 보인다.",
    "solutionImageCaption": "사다리꼴 APCD의 윗변 12, 아랫변 4, 높이 8",
    "solutionImageSize": "full",
    "solutionPlanRef": "archive/tools/geometry-equation/production/plans/24_연향중_1학기_기말_중2_유사/q15-solution.plan.json"
  },
  {
    "id": 16,
    "category": "일차함수와 일차방정식의 관계",
    "standardCourse": "중2",
    "curriculum": "2015",
    "curriculumKey": "2015",
    "courseKey": "M2",
    "standardUnitKey": "M2-04",
    "standardUnit": "일차함수와 그래프",
    "standardUnitOrder": 4,
    "subUnitKey": "M2-04-LINEAR_FUNCTION_EQUATION",
    "subUnit": "일차함수와 일차방정식의 관계",
    "subUnitConfidence": "candidate_evidence",
    "subUnitClassificationDepth": "complete_candidate",
    "conceptClusterKey": "LINEAR_FUNCTION_EQUATION_RELATION",
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [
      "객관식",
      "일차함수와 일차방정식의 관계"
    ],
    "wide": false,
    "content": "일차방정식 $4x + 3y - 12 = 0$ 의 그래프에 대한 설명으로 옳은 것은? [4점]",
    "choices": [
      "$x$절편은 $3$이고, $y$절편은 $4$이다.",
      "점 $(3, 4)$를 지난다.",
      "제$4$사분면을 지나지 않는다.",
      "$x$의 값이 증가하면 $y$의 값도 증가한다.",
      "일차함수 $y = \\dfrac{4}{3}x$의 그래프를 $y$축의 방향으로 $4$만큼 평행이동한 것이다."
    ],
    "answer": "①",
    "solution": "일차방정식을 $y$에 대하여 정리하여 일차함수의 꼴로 나타낸다.  \n$$  \n3y = -4x + 12 \\implies y = -\\frac{4}{3}x + 4  \n$$  \n각 선지의 설명을 검토한다.  \n$$  \n\\begin{aligned}  \n\\text{① } & x\\text{절편: } y = 0 \\implies -\\frac{4}{3}x + 4 = 0 \\implies x = 3 \\\\  \n& y\\text{절편: } x = 0 \\implies y = 4 \\\\  \n& \\text{따라서 } x\\text{절편은 } 3\\text{이고, } y\\text{절편은 } 4\\text{이다. (참)} \\\\  \n\\text{② } & x = 3, y = 4\\text{를 대입하면 } 4(3) + 3(4) - 12 = 12 \\ne 0\\text{이므로 점 } (3, 4)\\text{를 지나지 않는다. (거짓)} \\\\  \n\\text{③ } & \\text{기울기가 } -\\frac{4}{3} < 0\\text{이고 } y\\text{절편이 } 4 > 0\\text{이므로 제}1, 2, 4\\text{사분면을 지나고 제}3\\text{사분면을 지나지 않는다. (거짓)} \\\\  \n\\text{④ } & \\text{기울기가 음수이므로 } x\\text{의 값이 증가하면 } y\\text{의 값은 감소한다. (거짓)} \\\\  \n\\text{⑤ } & y = -\\frac{4}{3}x\\text{의 그래프를 } y\\text{축 방향으로 } 4\\text{만큼 평행이동한 것이다. (거짓)}  \n\\end{aligned}  \n$$  \n따라서 옳은 것은 ①이다.",
    "score": 4,
    "points": 4,
    "difficultyBucket": 2,
    "problemTypeKey": "PT_M2_FUNCTION_VALUE_PRIME_COUNT",
    "templateKey": "",
    "crossConceptKeys": [
      "CC_COORDINATE_INTERCEPT"
    ],
    "conditionKeys": [
      "COND_RATIONAL"
    ],
    "integrationPattern": "CASE_BRANCH",
    "rpmPrimaryRecordId": "M2-RPM-054",
    "sourceQid": 16,
    "variationType": "NUMERIC",
    "problemPlanRef": "archive/exams/similar/middle/m2/1final/24_연향중_1학기_기말_중2_유사_plans/q16-problem.plan.json"
  },
  {
    "id": 17,
    "category": "일차함수와 일차방정식의 관계",
    "standardCourse": "중2",
    "curriculum": "2015",
    "curriculumKey": "2015",
    "courseKey": "M2",
    "standardUnitKey": "M2-04",
    "standardUnit": "일차함수와 그래프",
    "standardUnitOrder": 4,
    "subUnitKey": "M2-04-LINEAR_FUNCTION_EQUATION",
    "subUnit": "일차함수와 일차방정식의 관계",
    "subUnitConfidence": "candidate_evidence",
    "subUnitClassificationDepth": "complete_candidate",
    "conceptClusterKey": "LINEAR_FUNCTION_EQUATION_RELATION",
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [
      "객관식",
      "일차함수와 일차방정식의 관계"
    ],
    "wide": false,
    "content": "두 점 $(2a - 3, 5)$ 와 $(4a + 5, a)$ 를 지나는 직선이 $y$축에 평행할 때, 상수 $a$의 값을 구하면? [4점]",
    "choices": [
      "$-6$",
      "$-4$",
      "$-2$",
      "$2$",
      "$4$"
    ],
    "answer": "②",
    "solution": "$y$축에 평행한 직선은 $x = k$ ($k$는 상수)의 꼴로 나타내어지며, 이 직선 위의 모든 점은 $x$좌표가 서로 같다.  \n따라서 두 점 $(2a - 3, 5)$와 $(4a + 5, a)$의 $x$좌표를 같다고 놓고 방정식을 푼다.  \n$$  \n\\begin{aligned}  \n2a - 3 &= 4a + 5 \\\\  \n2a - 4a &= 5 + 3 \\\\  \n-2a &= 8 \\\\  \na &= -4  \n\\end{aligned}  \n$$  \n그러므로 정답은 ②이다.",
    "score": 4,
    "points": 4,
    "difficultyBucket": 2,
    "problemTypeKey": "PT_M2_FUNCTION_VALUE_PRIME_COUNT",
    "templateKey": "",
    "crossConceptKeys": [
      "CC_PARALLEL_CONDITION"
    ],
    "conditionKeys": [
      "COND_RATIONAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "rpmPrimaryRecordId": "M2-RPM-054",
    "sourceQid": 17,
    "variationType": "NUMERIC",
    "problemPlanRef": "archive/exams/similar/middle/m2/1final/24_연향중_1학기_기말_중2_유사_plans/q17-problem.plan.json"
  },
  {
    "id": 18,
    "category": "일차함수와 일차방정식의 관계",
    "standardCourse": "중2",
    "curriculum": "2015",
    "curriculumKey": "2015",
    "courseKey": "M2",
    "standardUnitKey": "M2-04",
    "standardUnit": "일차함수와 그래프",
    "standardUnitOrder": 4,
    "subUnitKey": "M2-04-LINEAR_FUNCTION_EQUATION",
    "subUnit": "일차함수와 일차방정식의 관계",
    "subUnitConfidence": "candidate_evidence",
    "subUnitClassificationDepth": "complete_candidate",
    "conceptClusterKey": "LINEAR_FUNCTION_EQUATION_RELATION",
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [
      "객관식",
      "일차함수와 일차방정식의 관계"
    ],
    "wide": false,
    "content": "두 일차함수 $y = -x + 4$ 와 $y = \\dfrac{1}{2}x + 1$ 의 그래프와 $x$축으로 둘러싸인 삼각형의 넓이를 구하면? [5점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$8$"
    ],
    "answer": "④",
    "solution": "1단계: 두 직선의 교점의 좌표를 구한다.  \n$$  \n\\begin{aligned}  \n-x + 4 &= \\frac{1}{2}x + 1 \\\\  \n\\text{양변에 } 2\\text{를 곱하면 } -2x + 8 &= x + 2 \\\\  \n-3x &= -6 \\\\  \nx &= 2  \n\\end{aligned}  \n$$  \n$x = 2$를 $y = -x + 4$에 대입하면  \n$$  \ny = -2 + 4 = 2  \n$$  \n따라서 두 직선의 교점의 좌표는 $(2, 2)$이다.  \n이 교점의 $y$좌표인 $2$가 삼각형의 높이가 된다.\n\n2단계: 두 직선의 $x$절편을 각각 구한다.  \n- $y = -x + 4$에서 $y = 0$이면 $x = 4$이다. 즉 점 $(4, 0)$  \n- $y = \\dfrac{1}{2}x + 1$에서 $y = 0$이면 $\\dfrac{1}{2}x = -1 \\implies x = -2$이다. 즉 점 $(-2, 0)$\n\n3단계: 삼각형의 밑변의 길이를 구한다.  \n$x$축 위의 두 교점 사이의 거리이므로  \n$$  \n\\text{밑변} = 4 - (-2) = 6  \n$$\n\n4단계: 삼각형의 넓이를 계산한다.  \n$$  \n\\text{넓이} = \\frac{1}{2} \\times \\text{밑변} \\times \\text{높이} = \\frac{1}{2} \\times 6 \\times 2 = 6  \n$$  \n그러므로 정답은 ④이다.",
    "score": 5,
    "points": 5,
    "difficultyBucket": 3,
    "problemTypeKey": "PT_M2_FUNCTION_VALUE_PRIME_COUNT",
    "templateKey": "",
    "crossConceptKeys": [
      "CC_COORDINATE_INTERCEPT",
      "CC_PLANE_GEOMETRY_AREA"
    ],
    "conditionKeys": [
      "COND_RATIONAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "rpmPrimaryRecordId": "M2-RPM-054",
    "sourceQid": 18,
    "variationType": "NUMERIC",
    "problemPlanRef": "archive/exams/similar/middle/m2/1final/24_연향중_1학기_기말_중2_유사_plans/q18-problem.plan.json",
    "solutionImage": "assets/images/24_연향중_1학기_기말_중2_유사/q18-solution.svg",
    "solutionImageAlt": "두 x절편과 교점 (2,2)을 연결한 삼각형 및 교점에서 x축으로 내린 높이를 표시한다.",
    "solutionImageCaption": "삼각형의 밑변 6과 높이 2",
    "solutionImageSize": "full",
    "solutionPlanRef": "archive/tools/geometry-equation/production/plans/24_연향중_1학기_기말_중2_유사/q18-solution.plan.json"
  },
  {
    "id": 19,
    "image": "assets/images/24_연향중_1학기_기말_중2_유사/q19-problem.svg",
    "category": "일차함수와 일차방정식의 관계",
    "standardCourse": "중2",
    "curriculum": "2015",
    "curriculumKey": "2015",
    "courseKey": "M2",
    "standardUnitKey": "M2-04",
    "standardUnit": "일차함수와 그래프",
    "standardUnitOrder": 4,
    "subUnitKey": "M2-04-LINEAR_FUNCTION_EQUATION",
    "subUnit": "일차함수와 일차방정식의 관계",
    "subUnitConfidence": "candidate_evidence",
    "subUnitClassificationDepth": "complete_candidate",
    "conceptClusterKey": "LINEAR_FUNCTION_EQUATION_RELATION",
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [
      "객관식",
      "일차함수와 일차방정식의 관계"
    ],
    "wide": false,
    "content": "두 일차방정식 $x - y = -4$ 와 $ax + 2y = 10$ 의 그래프의 교점의 좌표가 $(-1, b)$ 일 때, $a + b$의 값을 구하면? (단, $a, b$는 상수) [5점]",
    "choices": [
      "$-7$",
      "$-5$",
      "$-3$",
      "$1$",
      "$-1$"
    ],
    "answer": "⑤",
    "solution": "1단계: 교점 $(-1, b)$를 첫 번째 식 $x - y = -4$에 대입하여 $b$를 구한다.  \n$$  \n\\begin{aligned}  \n-1 - b &= -4 \\\\  \n-b &= -4 + 1 \\\\  \n-b &= -3 \\\\  \nb &= 3  \n\\end{aligned}  \n$$  \n따라서 두 직선의 교점의 좌표는 $(-1, 3)$이다.\n\n2단계: 교점 $(-1, 3)$을 두 번째 식 $ax + 2y = 10$에 대입하여 $a$를 구한다.  \n$$  \n\\begin{aligned}  \na(-1) + 2(3) &= 10 \\\\  \n-a + 6 &= 10 \\\\  \n-a &= 4 \\\\  \na &= -4  \n\\end{aligned}  \n$$\n\n3단계: $a + b$의 값을 계산한다.  \n$$  \na + b = -4 + 3 = -1  \n$$  \n그러므로 정답은 ⑤이다.",
    "score": 5,
    "points": 5,
    "difficultyBucket": 2,
    "problemTypeKey": "PT_M2_FUNCTION_VALUE_PRIME_COUNT",
    "templateKey": "",
    "crossConceptKeys": [
      "CC_ALGEBRAIC_SUBSTITUTION"
    ],
    "conditionKeys": [
      "COND_RATIONAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "rpmPrimaryRecordId": "M2-RPM-054",
    "sourceQid": 19,
    "variationType": "NUMERIC",
    "problemPlanRef": "archive/exams/similar/middle/m2/1final/24_연향중_1학기_기말_중2_유사_plans/q19-problem.plan.json",
    "solutionImage": "assets/images/24_연향중_1학기_기말_중2_유사/q19-solution.svg",
    "solutionImageAlt": "첫 직선 y=x+4와 두 번째 직선 y=2x+5가 (-1,3)에서 만난다.",
    "solutionImageCaption": "교점 (-1,3)과 확정된 두 직선",
    "solutionImageSize": "full",
    "solutionPlanRef": "archive/tools/geometry-equation/production/plans/24_연향중_1학기_기말_중2_유사/q19-solution.plan.json"
  },
  {
    "id": 20,
    "category": "일차함수의 뜻과 그래프",
    "standardCourse": "중2",
    "curriculum": "2015",
    "curriculumKey": "2015",
    "courseKey": "M2",
    "standardUnitKey": "M2-04",
    "standardUnit": "일차함수와 그래프",
    "standardUnitOrder": 4,
    "subUnitKey": "M2-04-LINEAR_FUNCTION_BASIC",
    "subUnit": "일차함수의 뜻과 그래프",
    "subUnitConfidence": "candidate_evidence",
    "subUnitClassificationDepth": "complete_candidate",
    "conceptClusterKey": "LINEAR_FUNCTION_GRAPH",
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [
      "객관식",
      "일차함수의 뜻과 그래프"
    ],
    "wide": false,
    "content": "일차함수 $y = ax + b$의 그래프가 제$1$, $3$, $4$사분면을 지날 때, 일차함수 $y = -\\dfrac{a}{b}x + ab$ 의 그래프의 개형으로 옳은 것은? (단, $a, b$는 상수) [5점]",
    "choices": [
      "기울기가 음수이고 $y$절편이 양수인 직선 (제$1$, $2$, $4$사분면)",
      "기울기가 음수이고 $y$절편이 음수인 직선 (제$2$, $3$, $4$사분면)",
      "기울기가 양수이고 $y$절편이 음수인 직선 (제$1$, $3$, $4$사분면)",
      "기울기가 양수이고 $y$절편이 양수인 직선 (제$1$, $2$, $3$사분면)",
      "$x$축에 평행한 직선"
    ],
    "answer": "③",
    "solution": "1단계: $a$와 $b$의 부호를 판정한다.  \n일차함수 $y = ax + b$의 그래프가 제$1$, $3$, $4$사분면을 지나므로  \n- 오른쪽 위로 향하므로 기울기 $a > 0$이다.  \n- $y$축의 음의 부분과 만나므로 $y$절편 $b < 0$이다.\n\n2단계: 새 일차함수 $y = -\\dfrac{a}{b}x + ab$의 기울기와 $y$절편의 부호를 확인한다.  \n- 기울기: $a > 0, b < 0$이므로 $\\dfrac{a}{b} < 0$이다.  \n  따라서 기울기는 $-\\dfrac{a}{b} > 0$ (양수)이다.  \n- $y$절편: $ab$에서 양수와 음수의 곱이므로 $ab < 0$ (음수)이다.\n\n3단계: 그래프의 개형 및 지나는 사분면을 판단한다.  \n기울기가 양수이므로 오른쪽 위로 향하고, $y$절편이 음수이므로 $y$축의 음의 부분에서 만난다.  \n따라서 제$1$, $3$, $4$사분면을 지나는 직선이다.  \n그러므로 정답은 ③이다.",
    "score": 5,
    "points": 5,
    "difficultyBucket": 3,
    "problemTypeKey": "PT_M2_FUNCTION_VALUE_PRIME_COUNT",
    "templateKey": "",
    "crossConceptKeys": [
      "CC_QUADRANT_SIGNS"
    ],
    "conditionKeys": [
      "COND_RATIONAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "rpmPrimaryRecordId": "M2-RPM-046",
    "sourceQid": 20,
    "variationType": "NUMERIC",
    "problemPlanRef": "archive/exams/similar/middle/m2/1final/24_연향중_1학기_기말_중2_유사_plans/q20-problem.plan.json"
  },
  {
    "id": 21,
    "category": "연립일차방정식",
    "standardCourse": "중2",
    "curriculum": "2015",
    "curriculumKey": "2015",
    "courseKey": "M2",
    "standardUnitKey": "M2-03",
    "standardUnit": "연립일차방정식",
    "standardUnitOrder": 3,
    "subUnitKey": "M2-03-SIMULTANEOUS_LINEAR_EQUATION",
    "subUnit": "연립일차방정식",
    "subUnitConfidence": "candidate_evidence",
    "subUnitClassificationDepth": "complete_candidate",
    "conceptClusterKey": "SIMULTANEOUS_LINEAR_EQUATION",
    "questionType": "서술형",
    "layoutTag": "grid",
    "tags": [
      "서술형",
      "연립일차방정식"
    ],
    "wide": false,
    "content": "[서술형 1번]  \n민재와 서아가 연립방정식 $\\begin{cases} ax + 2y = 5 \\\\ 3x - by = 4 \\end{cases}$ 를 푸는데, 민재는 $a$를 잘못 보고 풀어 $x = 2, y = 1$을 얻었고, 서아는 $b$를 잘못 보고 풀어 $x = 3, y = -2$를 얻었다. 다음 물음에 답하시오. (단, $a, b$는 상수) [7점]  \n(1) 두 수 $a$와 $b$의 값을 각각 구하시오. [4점]  \n(2) 처음 연립방정식의 해를 바르게 구하시오. [3점]",
    "choices": [],
    "answer": "(1) $a = 3, b = 2$  \n(2) $x = \\dfrac{3}{2}, y = \\dfrac{1}{4}$",
    "solution": "(1) 두 상수 $a, b$의 값을 구한다.  \n민재는 $a$를 잘못 보았으므로 두 번째 식 $3x - by = 4$는 바르게 보았다.  \n$x = 2, y = 1$을 대입하면  \n$$  \n\\begin{aligned}  \n3(2) - b(1) &= 4 \\\\  \n6 - b &= 4 \\\\  \nb &= 2  \n\\end{aligned}  \n$$  \n서아는 $b$를 잘못 보았으므로 첫 번째 식 $ax + 2y = 5$는 바르게 보았다.  \n$x = 3, y = -2$를 대입하면  \n$$  \n\\begin{aligned}  \na(3) + 2(-2) &= 5 \\\\  \n3a - 4 &= 5 \\\\  \n3a &= 9 \\\\  \na &= 3  \n\\end{aligned}  \n$$  \n따라서 $a = 3, b = 2$이다.\n\n(2) 처음 연립방정식을 바르게 푼다.  \n$a = 3, b = 2$를 대입하면 원래의 연립방정식은  \n$$  \n\\begin{cases}  \n3x + 2y = 5 \\quad \\cdots \\text{㉠} \\\\  \n3x - 2y = 4 \\quad \\cdots \\text{㉡}  \n\\end{cases}  \n$$  \n㉠과 ㉡을 변끼리 더한다.  \n$$  \n(3x + 2y) + (3x - 2y) = 5 + 4 \\implies 6x = 9 \\implies x = \\frac{9}{6} = \\frac{3}{2}  \n$$  \n$x = \\dfrac{3}{2}$를 ㉠에 대입한다.  \n$$  \n3\\left(\\frac{3}{2}\\right) + 2y = 5 \\implies \\frac{9}{2} + 2y = 5 \\implies 2y = 5 - \\frac{9}{2} = \\frac{1}{2} \\implies y = \\frac{1}{4}  \n$$  \n따라서 처음 연립방정식의 해는 $x = \\dfrac{3}{2}, y = \\dfrac{1}{4}$이다.",
    "score": 7,
    "points": 7,
    "difficultyBucket": 3,
    "problemTypeKey": "PT_M2_PROBABILITY",
    "templateKey": "",
    "crossConceptKeys": [
      "CC_ALGEBRAIC_SUBSTITUTION"
    ],
    "conditionKeys": [
      "COND_RATIONAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "rpmPrimaryRecordId": "M2-RPM-030",
    "sourceQid": 21,
    "variationType": "NUMERIC",
    "problemPlanRef": "archive/exams/similar/middle/m2/1final/24_연향중_1학기_기말_중2_유사_plans/q21-problem.plan.json"
  },
  {
    "id": 22,
    "category": "일차함수의 뜻과 그래프",
    "standardCourse": "중2",
    "curriculum": "2015",
    "curriculumKey": "2015",
    "courseKey": "M2",
    "standardUnitKey": "M2-04",
    "standardUnit": "일차함수와 그래프",
    "standardUnitOrder": 4,
    "subUnitKey": "M2-04-LINEAR_FUNCTION_BASIC",
    "subUnit": "일차함수의 뜻과 그래프",
    "subUnitConfidence": "candidate_evidence",
    "subUnitClassificationDepth": "complete_candidate",
    "conceptClusterKey": "LINEAR_FUNCTION_GRAPH",
    "questionType": "서술형",
    "layoutTag": "grid",
    "tags": [
      "서술형",
      "일차함수의 뜻과 그래프"
    ],
    "wide": false,
    "content": "[서술형 2번]  \n어느 저수지에서 오늘 정오에 수문을 열어 $600\\,\\mathrm{t}$의 물을 방류한 후 수문을 닫았고, 오후 2시부터 다시 수문을 열어 $15$분마다 $40\\,\\mathrm{t}$의 물을 일정하게 방류한다고 한다. 오후 2시부터 $x$시간이 지났을 때, 오늘 정오부터 방류한 물의 전체 양을 $y\\,\\mathrm{t}$라 하자. 다음 물음에 답하시오. [6점]  \n(1) $y$를 $x$에 대한 식으로 나타내시오. [3점]  \n(2) 오늘 정오부터 방류한 물의 전체 양이 $1400\\,\\mathrm{t}$가 되는 시각은 오후 몇 시 몇 분인지 구하시오. [3점]",
    "choices": [],
    "answer": "(1) $y = 160x + 600$  \n(2) 오후 7시",
    "solution": "(1) $y$를 $x$에 대한 식으로 나타낸다.  \n$15$분마다 $40\\,\\mathrm{t}$의 물을 방류하므로, $1$시간($60$분) 동안 방류하는 물의 양은  \n$$  \n40 \\times \\frac{60}{15} = 40 \\times 4 = 160\\,\\mathrm{t}  \n$$  \n따라서 오후 2시부터 $x$시간 동안 방류한 물의 양은 $160x\\,\\mathrm{t}$이다.  \n오늘 정오에 이미 방류한 물 $600\\,\\mathrm{t}$이 있으므로, 오늘 정오부터 방류한 물의 전체 양 $y\\,\\mathrm{t}$는 다음과 같다.  \n$$  \ny = 160x + 600  \n$$\n\n(2) 전체 방류량이 $1400\\,\\mathrm{t}$가 되는 시각을 구한다.  \n$y = 1400$을 (1)의 식에 대입한다.  \n$$  \n\\begin{aligned}  \n160x + 600 &= 1400 \\\\  \n160x &= 800 \\\\  \nx &= \\frac{800}{160} = 5  \n\\end{aligned}  \n$$  \n따라서 오후 2시부터 $5$시간이 지난 시각이므로  \n$$  \n\\text{오후 } 2\\text{시} + 5\\text{시간} = \\text{오후 } 7\\text{시}  \n$$  \n그러므로 구하는 시각은 오후 7시이다.",
    "score": 6,
    "points": 6,
    "difficultyBucket": 2,
    "problemTypeKey": "PT_M2_FUNCTION_VALUE_PRIME_COUNT",
    "templateKey": "",
    "crossConceptKeys": [
      "CC_REAL_WORLD_MATH"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "rpmPrimaryRecordId": "M2-RPM-046",
    "sourceQid": 22,
    "variationType": "NUMERIC",
    "problemPlanRef": "archive/exams/similar/middle/m2/1final/24_연향중_1학기_기말_중2_유사_plans/q22-problem.plan.json",
    "solutionImage": "assets/images/24_연향중_1학기_기말_중2_유사/q22-solution.svg",
    "solutionImageAlt": "오후 2시부터 흐른 시간(시)과 누적 방류량(톤)을 표시한다. 600톤에서 시간당 160톤씩 늘며, 5시간 뒤 1400톤이 된다.",
    "solutionImageCaption": "오후 2시 이후 지난 시간과 누적 방류량",
    "solutionImageSize": "full",
    "solutionPlanRef": "archive/tools/geometry-equation/production/plans/24_연향중_1학기_기말_중2_유사/q22-solution.plan.json"
  },
  {
    "id": 23,
    "image": "assets/images/24_연향중_1학기_기말_중2_유사/q23-problem.svg",
    "category": "일차함수의 뜻과 그래프",
    "standardCourse": "중2",
    "curriculum": "2015",
    "curriculumKey": "2015",
    "courseKey": "M2",
    "standardUnitKey": "M2-04",
    "standardUnit": "일차함수와 그래프",
    "standardUnitOrder": 4,
    "subUnitKey": "M2-04-LINEAR_FUNCTION_BASIC",
    "subUnit": "일차함수의 뜻과 그래프",
    "subUnitConfidence": "candidate_evidence",
    "subUnitClassificationDepth": "complete_candidate",
    "conceptClusterKey": "LINEAR_FUNCTION_GRAPH",
    "questionType": "서술형",
    "layoutTag": "grid",
    "tags": [
      "서술형",
      "일차함수의 뜻과 그래프"
    ],
    "wide": false,
    "content": "[서술형 3번]  \n$48\\,\\mathrm{L}$, $30\\,\\mathrm{L}$의 물이 각각 들어 있는 두 물통 $A, B$에서 일정한 속력으로 동시에 물이 빠져나가고 있다. 물이 빠지기 시작한 지 $x$분 후에 물통에 남아 있는 물의 양을 $y\\,\\mathrm{L}$라 할 때, 물통 $A$는 $6$분 만에 물이 모두 빠졌고, 물통 $B$는 $15$분 만에 물이 모두 빠졌다. 다음 물음에 답하시오. [7점]  \n(1) 물통 $A$에 대하여 $x$와 $y$ 사이의 관계식을 구하시오. [2점]  \n(2) 물통 $B$에 대하여 $x$와 $y$ 사이의 관계식을 구하시오. [2점]  \n(3) 물이 빠지기 시작한 지 몇 분 후에 두 물통 $A, B$에 남아 있는 물의 양이 같아지는지 구하시오. [3점]",
    "choices": [],
    "answer": "(1) $y = -8x + 48$  \n(2) $y = -2x + 30$  \n(3) $3$분 후",
    "solution": "(1) 물통 $A$의 관계식을 구한다.  \n물이 빠지기 전($x = 0$) 물의 양은 $48\\,\\mathrm{L}$이므로 $y$절편은 $48$이고, $6$분 후 물이 모두 빠졌으므로 점 $(6, 0)$을 지난다.  \n$$  \n\\text{기울기} = \\frac{0 - 48}{6 - 0} = -8  \n$$  \n따라서 물통 $A$의 관계식은  \n$$  \ny = -8x + 48  \n$$\n\n(2) 물통 $B$의 관계식을 구한다.  \n물이 빠지기 전($x = 0$) 물의 양은 $30\\,\\mathrm{L}$이므로 $y$절편은 $30$이고, $15$분 후 물이 모두 빠졌으므로 점 $(15, 0)$을 지난다.  \n$$  \n\\text{기울기} = \\frac{0 - 30}{15 - 0} = -2  \n$$  \n따라서 물통 $B$의 관계식은  \n$$  \ny = -2x + 30  \n$$\n\n(3) 두 물통에 남아 있는 물의 양이 같아지는 시간을 구한다.  \n두 식의 $y$값이 같으므로 방정식을 세운다.  \n$$  \n\\begin{aligned}  \n-8x + 48 &= -2x + 30 \\\\  \n-8x + 2x &= 30 - 48 \\\\  \n-6x &= -18 \\\\  \nx &= 3  \n\\end{aligned}  \n$$  \n따라서 물이 빠지기 시작한 지 $3$분 후에 두 물통에 남아 있는 물의 양이 같아진다.",
    "score": 7,
    "points": 7,
    "difficultyBucket": 2,
    "problemTypeKey": "PT_M2_FUNCTION_VALUE_PRIME_COUNT",
    "templateKey": "",
    "crossConceptKeys": [
      "CC_COORDINATE_INTERCEPT"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "rpmPrimaryRecordId": "M2-RPM-046",
    "sourceQid": 23,
    "variationType": "NUMERIC",
    "problemPlanRef": "archive/exams/similar/middle/m2/1final/24_연향중_1학기_기말_중2_유사_plans/q23-problem.plan.json",
    "solutionImage": "assets/images/24_연향중_1학기_기말_중2_유사/q23-solution.svg",
    "solutionImageAlt": "가로축 x는 물이 빠지기 시작한 뒤의 시간(분), 세로축 y는 남은 물의 양(L)이다. A는 48L에서 시작해 6분에 비고, B는 30L에서 시작해 15분에 빈다. 두 그래프는 3분 뒤 24L에서 만난다.",
    "solutionImageCaption": "x분 후 물통 A와 B의 양이 같은 교점 (3,24)",
    "solutionImageSize": "full",
    "solutionPlanRef": "archive/tools/geometry-equation/production/plans/24_연향중_1학기_기말_중2_유사/q23-solution.plan.json"
  }
];
