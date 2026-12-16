window.examTitle = "백발백중 대수(상) 삼각함수 P129-133 유사 25문항";
window.examDisplayTitle = "백발백중 대수(상) 삼각함수 (P129~133) 1:1 유사문항 25제";
window.examMeta = {
  "stem": "백발백중_대수_삼각함수_P129-133_유사",
  "sourceType": "TEXTBOOK",
  "generationMode": "STRICT_VARIANT",
  "bookName": "백발백중",
  "sourcePdfTitle": "(2022개정)100발100중 대수(상)_빔수업용.pdf",
  "sourcePdfFileId": "1OQkOOLrqeglQTJQ1X6TYSjG2dyxoTl-o",
  "pageRange": "P129-133",
  "grade": "고2",
  "subject": "대수",
  "curriculum": "2022",
  "questionCount": 25,
  "generatedAt": "2026-12-02"
};
window.questionBank = [
  {
    "id": 1,
    "sourceQid": "P129-Q07",
    "sourceLocation": "P129 #07",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "category": "삼각함수",
    "tags": [
      "삼각함수정의",
      "사분면"
    ],
    "content": "원점 $\\mathrm{O}$와 제$2$사분면의 점 $\\mathrm{P}(a,\\, 8)$에 대하여 동경 $\\mathrm{OP}$가 나타내는 각의 크기를 $\\theta$라 하면 $\\sin\\theta = \\dfrac{8}{17}$일 때, $17\\cos\\theta - 15\\tan\\theta$의 값은?",
    "choices": [
      "$-8$",
      "$-7$",
      "$-6$",
      "$7$",
      "$23$"
    ],
    "answer": "②",
    "solution": "$\\overline{\\mathrm{OP}} = \\sqrt{a^2 + 8^2}$이고 $\\sin\\theta = \\dfrac{8}{\\sqrt{a^2 + 64}} = \\dfrac{8}{17}$이므로\n$$\\sqrt{a^2 + 64} = 17 \\implies a^2 = 289 - 64 = 225$$\n이때 점 $\\mathrm{P}(a,\\, 8)$이 제$2$사분면 위의 점이므로 $a < 0$에서 $a = -15$이다.\n따라서 $\\cos\\theta = -\\dfrac{15}{17}$, $\\tan\\theta = -\\dfrac{8}{15}$이므로\n$$17\\cos\\theta - 15\\tan\\theta = 17 \\times \\left(-\\dfrac{15}{17}\\right) - 15 \\times \\left(-\\dfrac{8}{15}\\right) = -15 + 8 = -7$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제2사분면 점 P(a, 8)과 sinθ=8/17 조건에서 삼각함수 값을 구하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "거리 공식으로 a=-15를 구하고 cosθ, tanθ를 대입해 계산하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제2사분면 점 P(a, 8)의 sinθ=8/17로부터 a=-15를 구해 17cosθ-15tanθ를 계산하는 1단계 문항이다.",
    "primaryMethod": "sinθ=8/sqrt(a^2+64)=8/17과 a<0에서 a=-15를 구하고 cosθ=-15/17, tanθ=-8/15를 대입해 -7을 계산한다.",
    "decisiveStep": "점 P가 제2사분면 위에 있음을 이용해 a^2=225에서 음수 a=-15를 선택하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_DEFINITION",
    "templateKey": "TPL_H22A_04_TRIG_DEFINITION_098",
    "rpmPrimaryRecordId": "H2-M1-RPM-098"
  },
  {
    "id": 2,
    "sourceQid": "P129-Q08",
    "sourceLocation": "P129 #08",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "category": "삼각함수",
    "tags": [
      "삼각함수부호",
      "절댓값"
    ],
    "content": "$\\sin\\theta\\cos\\theta < 0$, $\\sin\\theta\\tan\\theta > 0$을 동시에 만족시키는 각 $\\theta$에 대하여 $|\\cos\\theta - \\sin\\theta| - \\sqrt{\\sin^2\\theta} - |\\cos\\theta - \\tan\\theta|$를 간단히 하면?",
    "choices": [
      "$\\tan\\theta$",
      "$-\\tan\\theta$",
      "$\\sin\\theta$",
      "$-\\sin\\theta$",
      "$\\cos\\theta$"
    ],
    "answer": "①",
    "solution": "$\\sin\\theta\\tan\\theta = \\sin\\theta \\cdot \\dfrac{\\sin\\theta}{\\cos\\theta} = \\dfrac{\\sin^2\\theta}{\\cos\\theta} > 0$이고 $\\sin^2\\theta > 0$이므로 $\\cos\\theta > 0$이다.\n또, $\\sin\\theta\\cos\\theta < 0$이므로 $\\sin\\theta < 0$이고, 따라서 $\\theta$는 제$4$사분면의 각이므로 $\\tan\\theta < 0$이다.\n이때 $\\cos\\theta - \\sin\\theta > 0$, $\\sin\\theta < 0$, $\\cos\\theta - \\tan\\theta > 0$이므로\n$$\\begin{aligned}\n|\\cos\\theta - \\sin\\theta| - \\sqrt{\\sin^2\\theta} - |\\cos\\theta - \\tan\\theta|\n&= |\\cos\\theta - \\sin\\theta| - |\\sin\\theta| - |\\cos\\theta - \\tan\\theta| \\\\\n&= (\\cos\\theta - \\sin\\theta) - (-\\sin\\theta) - (\\cos\\theta - \\tan\\theta) \\\\\n&= \\tan\\theta\n\\end{aligned}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각함수의 부호 조건으로 사분면을 판별해 절댓값과 제곱근 식을 간단히 하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "제4사분면 각의 삼각함수 부호를 판정해 절댓값 기호를 벗겨 정리하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부호 조건 두 개를 연립해 θ가 제4사분면의 각임을 밝히고 세 항의 부호를 판정해 정리하는 2단계 문항이다.",
    "primaryMethod": "sinθtanθ>0에서 cosθ>0, sinθcosθ<0에서 sinθ<0, tanθ<0(제4사분면)을 얻어 절댓값을 풀어 tanθ를 구한다.",
    "decisiveStep": "sinθtanθ=sin^2θ/cosθ>0으로부터 cosθ>0을 먼저 확정해 제4사분면임을 판별하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_DEFINITION",
    "templateKey": "TPL_H22A_04_TRIG_DEFINITION_098",
    "rpmPrimaryRecordId": "H2-M1-RPM-098"
  },
  {
    "id": 3,
    "sourceQid": "P129-Q09",
    "sourceLocation": "P129 #09",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "category": "삼각함수",
    "tags": [
      "삼각함수사이의관계"
    ],
    "content": "$\\pi < \\theta < \\dfrac{3}{2}\\pi$인 $\\theta$에 대하여 $\\tan\\theta = \\dfrac{\\sqrt{3}}{2}$일 때, $\\cos\\theta$의 값은?",
    "choices": [
      "$-\\dfrac{\\sqrt{21}}{7}$",
      "$-\\dfrac{2\\sqrt{7}}{7}$",
      "$-\\dfrac{\\sqrt{7}}{7}$",
      "$\\dfrac{2\\sqrt{7}}{7}$",
      "$-\\dfrac{3\\sqrt{7}}{7}$"
    ],
    "answer": "②",
    "solution": "$\\tan^2\\theta = \\dfrac{\\sin^2\\theta}{\\cos^2\\theta} = \\dfrac{1 - \\cos^2\\theta}{\\cos^2\\theta} = \\left(\\dfrac{\\sqrt{3}}{2}\\right)^2 = \\dfrac{3}{4}$이므로\n$$4(1 - \\cos^2\\theta) = 3\\cos^2\\theta \\implies 7\\cos^2\\theta = 4 \\implies \\cos^2\\theta = \\dfrac{4}{7}$$\n이때 $\\pi < \\theta < \\dfrac{3}{2}\\pi$인 제$3$사분면의 각이므로 $\\cos\\theta < 0$이다.\n따라서 $\\cos\\theta = -\\dfrac{2}{\\sqrt{7}} = -\\dfrac{2\\sqrt{7}}{7}$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "tanθ 값과 제3사분면 범위가 주어졌을 때 cosθ를 구하는 순수 수식 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "tan^2θ=(1-cos^2θ)/cos^2θ 관계식으로 cos^2θ=4/7을 구해 음의 제곱근을 택하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "tanθ=√3/2와 제3사분면 범위에서 cosθ를 구하는 1단계 기본 문항이다.",
    "primaryMethod": "tan^2θ=(1-cos^2θ)/cos^2θ=3/4에서 cos^2θ=4/7을 구하고 제3사분면 부호 cosθ<0으로 -2√7/7을 얻는다.",
    "decisiveStep": "제3사분면 범위 π<θ<3π/2에서 cosθ<0임을 확인해 음의 제곱근을 선택하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_PROPERTIES",
    "templateKey": "TPL_H22A_04_TRIG_PROPERTIES_100",
    "rpmPrimaryRecordId": "H2-M1-RPM-100"
  },
  {
    "id": 4,
    "sourceQid": "P129-Q10",
    "sourceLocation": "P129 #10",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "category": "삼각함수",
    "tags": [
      "삼각함수사이의관계",
      "통분"
    ],
    "content": "$\\dfrac{3\\sin\\theta + \\cos\\theta}{\\sin\\theta - \\cos\\theta} = 2$일 때, $\\dfrac{1}{1 - \\cos\\theta} + \\dfrac{1}{1 + \\cos\\theta}$의 값은?",
    "choices": [
      "$\\dfrac{10}{9}$",
      "$\\dfrac{16}{9}$",
      "$\\dfrac{19}{9}$",
      "$\\dfrac{20}{9}$",
      "$\\dfrac{22}{9}$"
    ],
    "answer": "④",
    "solution": "$\\dfrac{3\\sin\\theta + \\cos\\theta}{\\sin\\theta - \\cos\\theta} = 2$에서\n$$3\\sin\\theta + \\cos\\theta = 2\\sin\\theta - 2\\cos\\theta \\implies \\sin\\theta = -3\\cos\\theta$$\n이것을 $\\sin^2\\theta + \\cos^2\\theta = 1$에 대입하면\n$$\\sin^2\\theta + \\left(-\\dfrac{1}{3}\\sin\\theta\\right)^2 = 1 \\implies \\dfrac{10}{9}\\sin^2\\theta = 1 \\implies \\sin^2\\theta = \\dfrac{9}{10}$$\n따라서 구하는 식의 값은\n$$\\dfrac{1}{1 - \\cos\\theta} + \\dfrac{1}{1 + \\cos\\theta} = \\dfrac{(1 + \\cos\\theta) + (1 - \\cos\\theta)}{1 - \\cos^2\\theta} = \\dfrac{2}{\\sin^2\\theta} = \\dfrac{2}{\\dfrac{9}{10}} = \\dfrac{20}{9}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "sinθ와 cosθ의 일차 비례식에서 분수식의 값을 구하는 순수 대수 문항이므로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "sinθ=-3cosθ와 sin^2θ+cos^2θ=1을 연립해 sin^2θ=9/10을 구하고 통분된 2/sin^2θ에 대입하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분수 방정식에서 sinθ=-3cosθ를 유도해 sin^2θ=9/10을 구하고 구하는 식을 2/sin^2θ로 통분해 계산하는 2단계 문항이다.",
    "primaryMethod": "sinθ=-3cosθ를 sin^2θ+cos^2θ=1에 대입해 sin^2θ=9/10을 구하고 2/(1-cos^2θ)=2/sin^2θ=20/9를 계산한다.",
    "decisiveStep": "분수식 1/(1-cosθ)+1/(1+cosθ)를 2/sin^2θ로 통분해 sinθ=-3cosθ에서 얻은 sin^2θ를 바로 대입하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_PROPERTIES",
    "templateKey": "TPL_H22A_04_TRIG_PROPERTIES_100",
    "rpmPrimaryRecordId": "H2-M1-RPM-100"
  },
  {
    "id": 5,
    "sourceQid": "P129-Q11",
    "sourceLocation": "P129 #11",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "category": "삼각함수",
    "tags": [
      "삼각함수사이의관계",
      "곱셈공식"
    ],
    "content": "$\\sin\\theta + \\cos\\theta = \\dfrac{\\sqrt{3}}{3}$일 때, $\\dfrac{1}{\\cos\\theta}\\left(\\tan\\theta + \\dfrac{1}{\\tan^2\\theta}\\right)$의 값은?",
    "choices": [
      "$2\\sqrt{3}$",
      "$3\\sqrt{3}$",
      "$4\\sqrt{3}$",
      "$5\\sqrt{3}$",
      "$6\\sqrt{3}$"
    ],
    "answer": "③",
    "solution": "$\\sin\\theta + \\cos\\theta = \\dfrac{\\sqrt{3}}{3}$의 양변을 제곱하면\n$$\\sin^2\\theta + 2\\sin\\theta\\cos\\theta + \\cos^2\\theta = \\dfrac{1}{3} \\implies 1 + 2\\sin\\theta\\cos\\theta = \\dfrac{1}{3} \\implies \\sin\\theta\\cos\\theta = -\\dfrac{1}{3}$$\n따라서 구하는 식의 값은\n$$\\begin{aligned}\n\\dfrac{1}{\\cos\\theta}\\left(\\tan\\theta + \\dfrac{1}{\\tan^2\\theta}\\right)\n&= \\dfrac{1}{\\cos\\theta}\\left(\\dfrac{\\sin\\theta}{\\cos\\theta} + \\dfrac{\\cos^2\\theta}{\\sin^2\\theta}\\right) \\\\\n&= \\dfrac{\\sin\\theta}{\\cos^2\\theta} + \\dfrac{\\cos\\theta}{\\sin^2\\theta} = \\dfrac{\\sin^3\\theta + \\cos^3\\theta}{(\\sin\\theta\\cos\\theta)^2} \\\\\n&= \\dfrac{(\\sin\\theta + \\cos\\theta)(\\sin^2\\theta - \\sin\\theta\\cos\\theta + \\cos^2\\theta)}{(\\sin\\theta\\cos\\theta)^2} \\\\\n&= \\dfrac{\\dfrac{\\sqrt{3}}{3} \\times \\left\\{1 - \\left(-\\dfrac{1}{3}\\right)\\right\\}}{\\left(-\\dfrac{1}{3}\\right)^2} = \\dfrac{\\dfrac{4\\sqrt{3}}{9}}{\\dfrac{1}{9}} = 4\\sqrt{3}\n\\end{aligned}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "sinθ+cosθ 값으로부터 tanθ가 포함된 식을 sinθ, cosθ의 대칭식으로 변형해 계산하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "양변 제곱으로 sinθcosθ=-1/3을 구하고 식을 (sin^3θ+cos^3θ)/(sinθcosθ)^2로 정리해 대입하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "sinθ+cosθ 양변 제곱으로 sinθcosθ를 구하고 식을 (sin^3θ+cos^3θ)/(sinθcosθ)^2로 통분해 대입하는 2단계 문항이다.",
    "primaryMethod": "sinθcosθ=-1/3을 구하고 식을 (sinθ+cosθ)(1-sinθcosθ)/(sinθcosθ)^2로 변형해 4√3을 계산한다.",
    "decisiveStep": "괄호 안의 tanθ+1/tan^2θ를 sinθ, cosθ로 바꾸고 1/cosθ를 분배해 (sin^3θ+cos^3θ)/(sinθcosθ)^2로 통분하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_PROPERTIES",
    "templateKey": "TPL_H22A_04_TRIG_PROPERTIES_100",
    "rpmPrimaryRecordId": "H2-M1-RPM-100"
  },
  {
    "id": 6,
    "sourceQid": "P129-Q12",
    "sourceLocation": "P129 #12",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "category": "삼각함수",
    "tags": [
      "삼각함수사이의관계",
      "부호판정"
    ],
    "content": "$\\sin\\theta + \\cos\\theta = \\dfrac{1}{4}$일 때, $\\sin\\theta - \\cos\\theta$의 값은? (단, $\\dfrac{3}{2}\\pi < \\theta < 2\\pi$)",
    "choices": [
      "$-\\dfrac{31}{16}$",
      "$-\\dfrac{\\sqrt{17}}{4}$",
      "$-\\dfrac{\\sqrt{31}}{4}$",
      "$\\dfrac{\\sqrt{31}}{4}$",
      "$\\dfrac{31}{16}$"
    ],
    "answer": "③",
    "solution": "$\\sin\\theta + \\cos\\theta = \\dfrac{1}{4}$의 양변을 제곱하면\n$$\\sin^2\\theta + 2\\sin\\theta\\cos\\theta + \\cos^2\\theta = \\dfrac{1}{16} \\implies 1 + 2\\sin\\theta\\cos\\theta = \\dfrac{1}{16} \\implies 2\\sin\\theta\\cos\\theta = -\\dfrac{15}{16}$$\n따라서\n$$(\\sin\\theta - \\cos\\theta)^2 = \\sin^2\\theta - 2\\sin\\theta\\cos\\theta + \\cos^2\\theta = 1 - \\left(-\\dfrac{15}{16}\\right) = \\dfrac{31}{16}$$\n이때 $\\dfrac{3}{2}\\pi < \\theta < 2\\pi$에서 $\\sin\\theta < 0$, $\\cos\\theta > 0$이므로 $\\sin\\theta - \\cos\\theta < 0$이다.\n따라서 $\\sin\\theta - \\cos\\theta = -\\sqrt{\\dfrac{31}{16}} = -\\dfrac{\\sqrt{31}}{4}$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "합 sinθ+cosθ와 사분면 범위에서 차 sinθ-cosθ를 구하는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "양변 제곱으로 2sinθcosθ=-15/16을 구하고 (sinθ-cosθ)^2=31/16에서 음의 제곱근을 선택하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합의 제곱으로 곱을 구해 차의 제곱을 계산한 뒤 제4사분면 부호로 음의 제곱근을 고르는 2단계 문항이다.",
    "primaryMethod": "2sinθcosθ=-15/16에서 (sinθ-cosθ)^2=31/16을 얻고 제4사분면 부호 sinθ-cosθ<0으로 -√31/4를 구한다.",
    "decisiveStep": "제4사분면에서 sinθ<0, cosθ>0이므로 sinθ-cosθ<0임을 판별해 음의 제곱근을 택하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_PROPERTIES",
    "templateKey": "TPL_H22A_04_TRIG_PROPERTIES_100",
    "rpmPrimaryRecordId": "H2-M1-RPM-100"
  },
  {
    "id": 7,
    "sourceQid": "P130-Q13",
    "sourceLocation": "P130 #13",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "category": "삼각함수",
    "tags": [
      "삼각함수사이의관계",
      "완전제곱식"
    ],
    "content": "제$2$사분면의 각 $\\theta$에 대하여 $\\sqrt{\\cos^2\\theta + 6\\sin\\theta + 9\\tan^2\\theta} = -3\\tan\\theta + \\dfrac{1}{3}$이 성립할 때, $\\sin\\theta + \\cos\\theta + \\tan\\theta = p + q\\sqrt{2}$이다. 유리수 $p$, $q$에 대하여 $p + q$의 값은?",
    "choices": [
      "$-\\dfrac{5}{3}$",
      "$-\\dfrac{4}{3}$",
      "$-1$",
      "$\\dfrac{1}{3}$",
      "$\\dfrac{5}{3}$"
    ],
    "answer": "①",
    "solution": "$\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}$에서 $\\sin\\theta = \\cos\\theta\\tan\\theta$이므로 주어진 등식은\n$$\\sqrt{\\cos^2\\theta + 6\\cos\\theta\\tan\\theta + 9\\tan^2\\theta} = -3\\tan\\theta + \\dfrac{1}{3}$$\n$$\\sqrt{(\\cos\\theta + 3\\tan\\theta)^2} = -3\\tan\\theta + \\dfrac{1}{3}$$\n$$|\\cos\\theta + 3\\tan\\theta| = -3\\tan\\theta + \\dfrac{1}{3} \\quad \\cdots\\cdots\\,\\text{㉠}$$\n제$2$사분면의 각 $\\theta$에 대하여 $\\cos\\theta < 0$, $\\tan\\theta < 0$이므로 $\\cos\\theta + 3\\tan\\theta < 0$이다.\n따라서 ㉠에서\n$$-(\\cos\\theta + 3\\tan\\theta) = -3\\tan\\theta + \\dfrac{1}{3} \\implies -\\cos\\theta = \\dfrac{1}{3} \\implies \\cos\\theta = -\\dfrac{1}{3}$$\n제$2$사분면의 각 $\\theta$에 대하여 $\\sin\\theta > 0$이므로\n$$\\sin\\theta = \\sqrt{1 - \\cos^2\\theta} = \\sqrt{1 - \\left(-\\dfrac{1}{3}\\right)^2} = \\dfrac{2\\sqrt{2}}{3}$$\n$$\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta} = \\dfrac{\\dfrac{2\\sqrt{2}}{3}}{-\\dfrac{1}{3}} = -2\\sqrt{2}$$\n그러므로\n$$\\sin\\theta + \\cos\\theta + \\tan\\theta = \\dfrac{2\\sqrt{2}}{3} - \\dfrac{1}{3} - 2\\sqrt{2} = -\\dfrac{1}{3} - \\dfrac{4}{3}\\sqrt{2}$$\n따라서 $p = -\\dfrac{1}{3}$, $q = -\\dfrac{4}{3}$이므로 $p + q = -\\dfrac{5}{3}$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "근호 안의 식을 완전제곱식으로 변형해 제2사분면 부호로 cosθ를 구하는 문항이므로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "sinθ=cosθtanθ 대입으로 근호 안을 (cosθ+3tanθ)^2으로 정리하고 cosθ=-1/3에서 나머지 값을 구하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "sinθ=cosθtanθ를 대입해 근호 안을 완전제곱식으로 만들고 제2사분면 부호로 cosθ=-1/3을 구해 sinθ, tanθ를 계산하는 3단계 문항이다.",
    "primaryMethod": "근호 안을 (cosθ+3tanθ)^2으로 변형해 cosθ=-1/3을 얻고 sinθ=2√2/3, tanθ=-2√2로 p=-1/3, q=-4/3, p+q=-5/3을 구한다.",
    "decisiveStep": "6sinθ를 6cosθtanθ로 치환해 근호 안을 완전제곱식 (cosθ+3tanθ)^2으로 인식하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_PROPERTIES",
    "templateKey": "TPL_H22A_04_TRIG_PROPERTIES_100",
    "rpmPrimaryRecordId": "H2-M1-RPM-100"
  },
  {
    "id": 8,
    "sourceQid": "P130-Q14",
    "sourceLocation": "P130 #14",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "category": "삼각함수",
    "tags": [
      "이차방정식",
      "삼각함수사이의관계"
    ],
    "content": "$x$에 대한 이차방정식 $3x^2 + \\sqrt{3}x + a = 0$의 두 근이 $\\sin\\theta$, $\\cos\\theta$일 때, 상수 $a$의 값은?",
    "choices": [
      "$-3$",
      "$-\\dfrac{3}{2}$",
      "$-\\dfrac{1}{3}$",
      "$-1$",
      "$\\dfrac{1}{3}$"
    ],
    "answer": "④",
    "solution": "이차방정식 $3x^2 + \\sqrt{3}x + a = 0$의 두 근이 $\\sin\\theta$, $\\cos\\theta$이므로 근과 계수의 관계에 의하여\n$$\\sin\\theta + \\cos\\theta = -\\dfrac{\\sqrt{3}}{3} \\quad \\cdots\\cdots\\,\\text{㉠}, \\qquad \\sin\\theta\\cos\\theta = \\dfrac{a}{3} \\quad \\cdots\\cdots\\,\\text{㉡}$$\n㉠의 양변을 제곱하면\n$$\\sin^2\\theta + 2\\sin\\theta\\cos\\theta + \\cos^2\\theta = \\dfrac{1}{3} \\implies 1 + 2\\sin\\theta\\cos\\theta = \\dfrac{1}{3} \\implies \\sin\\theta\\cos\\theta = -\\dfrac{1}{3}$$\n따라서 ㉡에서 $\\dfrac{a}{3} = -\\dfrac{1}{3}$이므로 $a = -1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식의 두 근 sinθ, cosθ에 대한 근과 계수의 관계로 상수항 a를 구하는 순수 대수 문항이므로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "sinθ+cosθ=-√3/3의 양변을 제곱해 sinθcosθ=-1/3을 얻고 a/3=-1/3을 푸는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근과 계수의 관계에서 얻은 sinθ+cosθ=-√3/3을 제곱해 sinθcosθ와 상수 a를 구하는 1단계 기본 문항이다.",
    "primaryMethod": "sinθ+cosθ=-√3/3을 제곱해 sinθcosθ=-1/3을 구하고 a/3=-1/3에서 a=-1을 구한다.",
    "decisiveStep": "sin^2θ+cos^2θ=1을 이용해 두 근의 합 -√3/3 제곱식에서 두 근의 곱을 바로 도출하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_PROPERTIES",
    "templateKey": "TPL_H22A_04_TRIG_PROPERTIES_100",
    "rpmPrimaryRecordId": "H2-M1-RPM-100"
  },
  {
    "id": 9,
    "sourceQid": "P130-Q15",
    "sourceLocation": "P130 #15",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "questionType": "서답형",
    "layoutTag": "short",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "category": "삼각함수",
    "tags": [
      "동경대칭",
      "부채꼴"
    ],
    "content": "$\\dfrac{\\pi}{2} < \\theta < \\pi$인 각 $\\theta$에 대하여 각 $2\\theta$를 나타내는 동경과 각 $6\\theta$를 나타내는 동경이 $x$축에 대하여 대칭일 때, 반지름의 길이가 $6$이고 중심각의 크기가 $\\theta$인 부채꼴의 호의 길이를 $l$, 넓이를 $S$라 하자. $\\dfrac{l + S}{\\pi}$의 값을 구하고, 그 풀이 과정을 서술하시오.",
    "choices": [],
    "answer": "$18$",
    "solution": "각 $2\\theta$를 나타내는 동경과 각 $6\\theta$를 나타내는 동경이 $x$축에 대하여 대칭이므로\n$$2\\theta + 6\\theta = 2n\\pi \\quad (\\text{단, } n\\text{은 정수})$$\n$$8\\theta = 2n\\pi \\implies \\theta = \\dfrac{n}{4}\\pi$$\n이때 $\\dfrac{\\pi}{2} < \\theta < \\pi$이므로\n$$\\dfrac{\\pi}{2} < \\dfrac{n}{4}\\pi < \\pi \\implies 2 < n < 4$$\n$n$은 정수이므로 $n = 3$이고, $\\theta = \\dfrac{3}{4}\\pi$이다.\n따라서 반지름의 길이가 $6$이고 중심각의 크기가 $\\dfrac{3}{4}\\pi$인 부채꼴에서\n$$l = 6 \\times \\dfrac{3}{4}\\pi = \\dfrac{9}{2}\\pi, \\qquad S = \\dfrac{1}{2} \\times 6^2 \\times \\dfrac{3}{4}\\pi = \\dfrac{27}{2}\\pi$$\n이므로\n$$\\dfrac{l + S}{\\pi} = \\dfrac{\\dfrac{9}{2}\\pi + \\dfrac{27}{2}\\pi}{\\pi} = 18$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "x축 대칭 조건으로 θ를 구한 뒤 부채꼴의 호의 길이와 넓이를 계산하는 서답형 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "8θ=2nπ와 π/2<θ<π에서 θ=3π/4를 구해 l과 S를 공식으로 계산하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 동경의 x축 대칭 조건 2θ+6θ=2nπ로 θ=3π/4를 확정하고 반지름 6인 부채꼴의 l, S를 계산하는 2단계 서답형 문항이다.",
    "primaryMethod": "2θ+6θ=2nπ와 범위 π/2<θ<π에서 θ=3π/4를 구하고 l=9π/2, S=27π/2, (l+S)/π=18을 구한다.",
    "decisiveStep": "두 동경의 x축 대칭 조건 8θ=2nπ를 범위 π/2<θ<π에 대입해 정수 n=3을 확정하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_ANGLE_RADIAN",
    "templateKey": "TPL_H22A_04_ANGLE_RADIAN_096",
    "rpmPrimaryRecordId": "H2-M1-RPM-096"
  },
  {
    "id": 10,
    "sourceQid": "P130-Q16",
    "sourceLocation": "P130 #16",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "questionType": "서답형",
    "layoutTag": "short",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "category": "삼각함수",
    "tags": [
      "일반각",
      "y축대칭"
    ],
    "content": "원점 $\\mathrm{O}$와 점 $\\mathrm{P}$에 대하여 동경 $\\mathrm{OP}$가 나타내는 각의 크기를 $\\theta$라 할 때, $\\theta$가 다음 조건을 만족시킨다.\\n\\n(가) $\\theta$는 제$2$사분면 또는 제$3$사분면의 각이다.\\n(나) 점 $\\mathrm{P}$와 $y$축에 대하여 대칭인 점을 $\\mathrm{P}'$이라 할 때, 동경 $\\mathrm{OP}'$이 나타내는 각의 크기는 $11\\theta$이다.\\n\\n$0 \\le \\theta < 2\\pi$일 때, 모든 $\\theta$의 값의 합은 $M\\pi$이다. 상수 $M$의 값을 구하고, 그 풀이 과정을 서술하시오.",
    "choices": [],
    "answer": "$6$",
    "solution": "조건 (가)에서 $\\theta$ ($0 \\le \\theta < 2\\pi$)는 제$2$사분면 또는 제$3$사분면의 각이므로\n$$\\dfrac{\\pi}{2} < \\theta < \\pi \\quad \\text{또는} \\quad \\pi < \\theta < \\dfrac{3}{2}\\pi \\quad \\cdots\\cdots\\,\\text{㉠}$$\n조건 (나)에서 각 $\\theta$를 나타내는 동경 $\\mathrm{OP}$와 각 $11\\theta$를 나타내는 동경 $\\mathrm{OP}'$이 $y$축에 대하여 대칭이므로\n$$\\theta + 11\\theta = (2n + 1)\\pi \\quad (\\text{단, } n\\text{은 정수})$$\n$$12\\theta = (2n + 1)\\pi \\implies \\theta = \\dfrac{2n + 1}{12}\\pi$$\n이것을 ㉠에 대입하면\n$$\\dfrac{\\pi}{2} < \\dfrac{2n + 1}{12}\\pi < \\pi \\quad \\text{또는} \\quad \\pi < \\dfrac{2n + 1}{12}\\pi < \\dfrac{3}{2}\\pi$$\n$$6 < 2n + 1 < 12 \\quad \\text{또는} \\quad 12 < 2n + 1 < 18$$\n$$\\dfrac{5}{2} < n < \\dfrac{11}{2} \\quad \\text{또는} \\quad \\dfrac{11}{2} < n < \\dfrac{17}{2}$$\n$n$은 정수이므로 $n = 3,\\, 4,\\, 5,\\, 6,\\, 7,\\, 8$이다.\n따라서 구하는 $\\theta$의 값은 $\\dfrac{7}{12}\\pi,\\, \\dfrac{9}{12}\\pi,\\, \\dfrac{11}{12}\\pi,\\, \\dfrac{13}{12}\\pi,\\, \\dfrac{15}{12}\\pi,\\, \\dfrac{17}{12}\\pi$이고, 모든 $\\theta$의 값의 합은\n$$\\dfrac{7 + 9 + 11 + 13 + 15 + 17}{12}\\pi = \\dfrac{72}{12}\\pi = 6\\pi$$\n이므로 $M = 6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제2·3사분면 조건과 y축 대칭 동경 조건을 연립해 만족하는 모든 θ의 합을 구하는 서답형 문항이므로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "12θ=(2n+1)π를 두 구간 부등식에 대입해 정수 n=3~8을 구하고 합을 계산하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제2·3사분면 범위에서 y축 대칭 조건 θ+11θ=(2n+1)π를 만족하는 모든 정수 n과 θ의 합을 구하는 3단계 서답형 문항이다.",
    "primaryMethod": "12θ=(2n+1)π를 π/2<θ<π 또는 π<θ<3π/2에 대입해 n=3,4,5,6,7,8을 얻고 6개 θ의 합 6π에서 M=6을 구한다.",
    "decisiveStep": "y축 대칭 조건 θ+11θ=(2n+1)π를 두 사분면 구간에 각각 대입할 때 경계값 θ=π는 제외됨을 확인하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_ANGLE_RADIAN",
    "templateKey": "TPL_H22A_04_ANGLE_RADIAN_095",
    "rpmPrimaryRecordId": "H2-M1-RPM-095"
  },
  {
    "id": 11,
    "sourceQid": "P131-Q01",
    "sourceLocation": "P131 #01",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "category": "삼각함수",
    "tags": [
      "일반각"
    ],
    "content": "시초선 $\\mathrm{OX}$와 동경 $\\mathrm{OP}$에 대하여 동경 $\\mathrm{OP}$가 나타내는 각의 크기를 $\\theta$라 할 때, $-720^\\circ < \\theta < 1080^\\circ$를 만족시키는 각 $\\theta$의 개수는?",
    "choices": [
      "$3$",
      "$4$",
      "$6$",
      "$7$",
      "$5$"
    ],
    "answer": "⑤",
    "solution": "동경 $\\mathrm{OP}$가 시초선 $\\mathrm{OX}$로부터 시계 방향으로 $120^\\circ$ 회전한 위치에 있으므로, 양의 최소 동경각은 $360^\\circ - 120^\\circ = 240^\\circ$이다.\n따라서 $\\theta = 360^\\circ \\times n + 240^\\circ$ ($n$은 정수)이므로 주어진 범위 $-720^\\circ < \\theta < 1080^\\circ$에서\n$$-720^\\circ < 360^\\circ \\times n + 240^\\circ < 1080^\\circ$$\n$$-960^\\circ < 360^\\circ \\times n < 840^\\circ \\implies -\\dfrac{8}{3} < n < \\dfrac{7}{3}$$\n$n$은 정수이므로 $n = -2,\\, -1,\\, 0,\\, 1,\\, 2$의 **$5$개**이다.",
    "questionPlan": {
      "capability": "construction-spike-v1",
      "mathPlan": {
        "schemaVersion": "construction-spike-v1",
        "nodes": [
          {
            "id": "O",
            "op": "SOURCE_POINT",
            "inputs": [],
            "args": {
              "coordinates": [
                {
                  "kind": "integer",
                  "value": "0"
                },
                {
                  "kind": "integer",
                  "value": "0"
                }
              ]
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "X",
            "op": "SOURCE_POINT",
            "inputs": [],
            "args": {
              "coordinates": [
                {
                  "kind": "integer",
                  "value": "4"
                },
                {
                  "kind": "integer",
                  "value": "0"
                }
              ]
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "P",
            "op": "SOURCE_POINT",
            "inputs": [],
            "args": {
              "coordinates": [
                {
                  "kind": "rational",
                  "numerator": "-3",
                  "denominator": "2"
                },
                {
                  "kind": "rational",
                  "numerator": "-13",
                  "denominator": "5"
                }
              ]
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          }
        ]
      },
      "displayPoints": [
        "O",
        "X",
        "P"
      ],
      "displaySegments": [
        {
          "id": "OX",
          "refs": [
            "O",
            "X"
          ]
        },
        {
          "id": "OP",
          "refs": [
            "O",
            "P"
          ]
        }
      ],
      "planeMarks": {
        "angles": [
          {
            "id": "angXOP",
            "vertex": "O",
            "from": "P",
            "to": "X",
            "label": "120°"
          }
        ]
      },
      "caption": "시초선 OX와 시계 방향으로 120° 회전한 동경 OP"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "발문 그림에서 θ=360°×n+240°를 읽고 범위 -720°<θ<1080° 내 정수 n의 개수를 세는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "그림에서 음의 방향 회전각 120°를 일반각 360°×n+240°로 표현해 범위 내 정수 n의 개수를 세는 1단계 문항이다.",
    "primaryMethod": "θ=360°×n+240°를 -720°<θ<1080°에 대입해 -8/3<n<7/3을 만족하는 정수 n=-2,-1,0,1,2의 5개를 구한다.",
    "decisiveStep": "시계 방향 120° 회전한 동경의 일반각을 360°×n+240°(또는 360°×n-120°)로 세우는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_ANGLE_RADIAN",
    "templateKey": "TPL_H22A_04_ANGLE_RADIAN_095",
    "rpmPrimaryRecordId": "H2-M1-RPM-095"
  },
  {
    "id": 12,
    "sourceQid": "P131-Q02",
    "sourceLocation": "P131 #02",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "category": "삼각함수",
    "tags": [
      "일반각",
      "사분면"
    ],
    "content": "각 $\\theta$가 제$4$사분면의 각일 때, 각 $\\dfrac{\\theta}{2}$를 나타내는 동경이 존재할 수 있는 영역은? (단, 경계선은 제외한다.)",
    "choices": [
      "제$1$사분면에서 직선 $y = x$의 위쪽 부분과 제$3$사분면에서 직선 $y = x$의 아래쪽 부분",
      "제$1$사분면에서 직선 $y = x$의 아래쪽 부분과 제$3$사분면에서 직선 $y = x$의 위쪽 부분",
      "제$2$사분면에서 직선 $y = -x$의 위쪽 부분과 제$4$사분면에서 직선 $y = -x$의 아래쪽 부분",
      "제$1$사분면 전체와 제$3$사분면 전체",
      "제$2$사분면에서 직선 $y = -x$의 아래쪽 부분과 제$4$사분면에서 직선 $y = -x$의 위쪽 부분"
    ],
    "answer": "⑤",
    "solution": "각 $\\theta$가 제$4$사분면의 각이므로\n$$2n\\pi + \\dfrac{3}{2}\\pi < \\theta < 2n\\pi + 2\\pi \\quad (\\text{단, } n\\text{은 정수})$$\n각 변을 $2$로 나누면\n$$n\\pi + \\dfrac{3}{4}\\pi < \\dfrac{\\theta}{2} < n\\pi + \\pi$$\n(i) $n = 2k$ ($k$는 정수)일 때, $2k\\pi + \\dfrac{3}{4}\\pi < \\dfrac{\\theta}{2} < 2k\\pi + \\pi$이므로 동경은 제$2$사분면에서 직선 $y = -x$의 아래쪽 부분에 존재한다.\n(ii) $n = 2k + 1$ ($k$는 정수)일 때, $2k\\pi + \\dfrac{7}{4}\\pi < \\dfrac{\\theta}{2} < 2k\\pi + 2\\pi$이므로 동경은 제$4$사분면에서 직선 $y = -x$의 위쪽 부분에 존재한다.\n따라서 옳은 것은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제4사분면 각 θ를 절반으로 나눈 θ/2의 동경 존재 영역을 일반각으로 판별하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -2,
        2
      ],
      "yRange": [
        -2,
        2
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "-x",
          "domain": [
            -1.8,
            1.8
          ],
          "style": "solid",
          "label": "y=-x"
        }
      ],
      "lines": [],
      "points": []
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제4사분면 각 θ를 일반각 부등식으로 나타낸 뒤 2로 나누어 정수 n의 홀짝에 따라 두 영역으로 분류하는 2단계 문항이다.",
    "primaryMethod": "2nπ+3π/2<θ<2nπ+2π에서 nπ+3π/4<θ/2<nπ+π를 얻고 n=2k, 2k+1로 나누어 제2사분면(y=-x 아래)과 제4사분면(y=-x 위)을 구한다.",
    "decisiveStep": "일반각 부등식을 2로 나눈 뒤 정수 n을 짝수 2k와 홀수 2k+1로 분류해 동경의 두 영역을 찾는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_ANGLE_RADIAN",
    "templateKey": "TPL_H22A_04_ANGLE_RADIAN_095",
    "rpmPrimaryRecordId": "H2-M1-RPM-095"
  },
  {
    "id": 13,
    "sourceQid": "P131-Q03",
    "sourceLocation": "P131 #03",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "category": "삼각함수",
    "tags": [
      "일반각",
      "원점대칭"
    ],
    "content": "$\\dfrac{\\pi}{2} < \\theta < \\pi$이고 각 $\\theta$를 나타내는 동경과 각 $7\\theta$를 나타내는 동경이 원점에 대하여 대칭일 때, 각 $\\theta$의 크기는?",
    "choices": [
      "$\\dfrac{2}{3}\\pi$",
      "$\\dfrac{3}{4}\\pi$",
      "$\\dfrac{7}{9}\\pi$",
      "$\\dfrac{5}{6}\\pi$",
      "$\\dfrac{8}{9}\\pi$"
    ],
    "answer": "④",
    "solution": "각 $\\theta$를 나타내는 동경과 각 $7\\theta$를 나타내는 동경이 원점에 대하여 대칭이므로\n$$7\\theta - \\theta = 2n\\pi + \\pi \\quad (\\text{단, } n\\text{은 정수})$$\n$$6\\theta = (2n + 1)\\pi \\implies \\theta = \\dfrac{2n + 1}{6}\\pi$$\n이때 $\\dfrac{\\pi}{2} < \\theta < \\pi$이므로\n$$\\dfrac{\\pi}{2} < \\dfrac{2n + 1}{6}\\pi < \\pi \\implies 3 < 2n + 1 < 6 \\implies 1 < n < \\dfrac{5}{2}$$\n$n$은 정수이므로 $n = 2$이고, 따라서 $\\theta = \\dfrac{5}{6}\\pi$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 동경의 원점 대칭 조건 7θ-θ=(2n+1)π를 만족하는 범위 내 θ를 구하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "θ=(2n+1)π/6을 π/2<θ<π에 대입해 정수 n=2를 구하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 동경의 원점 대칭 조건 7θ-θ=(2n+1)π를 주어진 범위 (π/2, π)에 대입해 θ=5π/6을 구하는 1단계 문항이다.",
    "primaryMethod": "6θ=(2n+1)π에서 θ=(2n+1)π/6을 구하고 π/2<θ<π로부터 n=2, θ=5π/6을 구한다.",
    "decisiveStep": "원점 대칭 조건 7θ-θ=(2n+1)π를 부등식 π/2<θ<π에 대입해 n=2를 확정하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_ANGLE_RADIAN",
    "templateKey": "TPL_H22A_04_ANGLE_RADIAN_095",
    "rpmPrimaryRecordId": "H2-M1-RPM-095"
  },
  {
    "id": 14,
    "sourceQid": "P131-Q04",
    "sourceLocation": "P131 #04",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "category": "삼각함수",
    "tags": [
      "부채꼴",
      "원뿔"
    ],
    "content": "원뿔의 옆면인 부채꼴의 호의 길이가 $6\\pi$, 넓이가 $15\\pi$이다. 원뿔의 부피를 $V$, 모선의 길이를 $r$라 할 때, $Vr$의 값은?",
    "choices": [
      "$36\\pi$",
      "$45\\pi$",
      "$48\\pi$",
      "$54\\pi$",
      "$60\\pi$"
    ],
    "answer": "⑤",
    "solution": "원뿔의 모선의 길이가 $r$이므로 원뿔의 옆면인 부채꼴의 반지름의 길이가 $r$이고, 호의 길이가 $6\\pi$, 넓이가 $15\\pi$이므로\n$$15\\pi = \\dfrac{1}{2} \\times r \\times 6\\pi \\implies r = 5$$\n또, 원뿔의 밑면인 원의 둘레의 길이가 $6\\pi$이므로 밑면의 반지름의 길이를 $a$라 하면\n$$2\\pi a = 6\\pi \\implies a = 3$$\n따라서 원뿔의 높이를 $h$라 하면 $h = \\sqrt{5^2 - 3^2} = 4$이므로 원뿔의 부피는\n$$V = \\dfrac{1}{3}\\pi \\times 3^2 \\times 4 = 12\\pi$$\n그러므로 $Vr = 12\\pi \\times 5 = 60\\pi$",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "3차원 원뿔 입체도형 및 모선 길이 표시 도형으로 현재 평면 기하 엔진 미지원임."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "부채꼴 넓이 공식으로 모선 r=5를 구하고 밑면 반지름 a=3과 피타고라스 정리로 높이 h=4, 부피 V=12π를 계산하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원뿔 옆면 부채꼴의 호와 넓이에서 모선 r=5와 밑면 반지름 a=3을 구하고 높이 h=4로 부피 V를 구하는 2단계 문항이다.",
    "primaryMethod": "(1/2)×r×6π=15π에서 r=5, 2πa=6π에서 a=3, h=4, V=(1/3)π×9×4=12π를 구해 Vr=60π를 얻는다.",
    "decisiveStep": "부채꼴의 호의 길이 6π가 원뿔 밑면의 원주와 같음을 이용해 밑면 반지름 a=3을 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_ANGLE_RADIAN",
    "templateKey": "TPL_H22A_04_ANGLE_RADIAN_096",
    "rpmPrimaryRecordId": "H2-M1-RPM-096"
  },
  {
    "id": 15,
    "sourceQid": "P131-Q05",
    "sourceLocation": "P131 #05",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "category": "삼각함수",
    "tags": [
      "부채꼴",
      "삼각비"
    ],
    "content": "중심이 점 $\\mathrm{O}$인 원 밖의 한 점 $\\mathrm{A}$에서 원에 그은 접선의 접점을 $\\mathrm{B}$라 하고, 직선 $\\mathrm{AO}$가 원과 만나는 두 점 중 점 $\\mathrm{A}$와 가까운 점을 $\\mathrm{C}$, 먼 점을 $\\mathrm{D}$라 하자. 또, 직선 $\\mathrm{BO}$가 원과 만나는 점 중 점 $\\mathrm{B}$가 아닌 점을 $\\mathrm{E}$라 하자. $\\angle\\mathrm{AOB} = \\theta$라 하고, 삼각형 $ABO$에서 원의 내부를 제외한 부분과 부채꼴 $DOE$의 넓이를 각각 $S_1$, $S_2$라 할 때, $S_1 : S_2 = 1 : 2$일 조건은?",
    "choices": [
      "$\\tan\\theta = \\theta$",
      "$2\\tan\\theta = 3\\theta$",
      "$\\tan\\theta = 2\\theta$",
      "$3\\tan\\theta = 2\\theta$",
      "$\\tan\\theta = 3\\theta$"
    ],
    "answer": "②",
    "solution": "두 부채꼴 $\\mathrm{COB}$, $\\mathrm{DOE}$의 중심각이 맞꼭지각으로 같으므로 두 부채꼴의 넓이가 같다.\n즉, $S_1 + S_2 = \\triangle\\mathrm{ABO}$이다.\n이때 $S_1 : S_2 = 1 : 2$에서 $S_1 = \\dfrac{1}{2}S_2$이므로\n$$\\dfrac{1}{2}S_2 + S_2 = \\triangle\\mathrm{ABO} \\implies \\dfrac{3}{2}S_2 = \\triangle\\mathrm{ABO} \\quad \\cdots\\cdots\\,\\text{㉠}$$\n원의 반지름의 길이를 $r$라 하면 부채꼴 $\\mathrm{DOE}$의 넓이는 $S_2 = \\dfrac{1}{2}r^2\\theta$이다.\n또, 직각삼각형 $\\mathrm{ABO}$($\\angle\\mathrm{ABO} = 90^\\circ$)에서 $\\overline{\\mathrm{AB}} = \\overline{\\mathrm{OB}}\\tan\\theta = r\\tan\\theta$이므로\n$$\\triangle\\mathrm{ABO} = \\dfrac{1}{2} \\times \\overline{\\mathrm{AB}} \\times \\overline{\\mathrm{OB}} = \\dfrac{1}{2} \\times r\\tan\\theta \\times r = \\dfrac{1}{2}r^2\\tan\\theta$$\n따라서 ㉠에 대입하면\n$$\\dfrac{3}{2} \\times \\dfrac{1}{2}r^2\\theta = \\dfrac{1}{2}r^2\\tan\\theta \\implies 2\\tan\\theta = 3\\theta$$",
    "questionPlan": {
      "capability": "construction-spike-v1",
      "mathPlan": {
        "schemaVersion": "construction-spike-v1",
        "nodes": [
          {
            "id": "O",
            "op": "SOURCE_POINT",
            "inputs": [],
            "args": {
              "coordinates": [
                {
                  "kind": "integer",
                  "value": "0"
                },
                {
                  "kind": "integer",
                  "value": "0"
                }
              ]
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "B",
            "op": "SOURCE_POINT",
            "inputs": [],
            "args": {
              "coordinates": [
                {
                  "kind": "integer",
                  "value": "0"
                },
                {
                  "kind": "integer",
                  "value": "-3"
                }
              ]
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "E",
            "op": "SOURCE_POINT",
            "inputs": [],
            "args": {
              "coordinates": [
                {
                  "kind": "integer",
                  "value": "0"
                },
                {
                  "kind": "integer",
                  "value": "3"
                }
              ]
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "A",
            "op": "SOURCE_POINT",
            "inputs": [],
            "args": {
              "coordinates": [
                {
                  "kind": "integer",
                  "value": "-6"
                },
                {
                  "kind": "integer",
                  "value": "-3"
                }
              ]
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "C",
            "op": "SOURCE_POINT",
            "inputs": [],
            "args": {
              "coordinates": [
                {
                  "kind": "rational",
                  "numerator": "-27",
                  "denominator": "10"
                },
                {
                  "kind": "rational",
                  "numerator": "-13",
                  "denominator": "10"
                }
              ]
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "D",
            "op": "SOURCE_POINT",
            "inputs": [],
            "args": {
              "coordinates": [
                {
                  "kind": "rational",
                  "numerator": "27",
                  "denominator": "10"
                },
                {
                  "kind": "rational",
                  "numerator": "13",
                  "denominator": "10"
                }
              ]
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          }
        ]
      },
      "displayPoints": [
        "O",
        "A",
        "B",
        "C",
        "D",
        "E"
      ],
      "displaySegments": [
        {
          "id": "AB",
          "refs": [
            "A",
            "B"
          ]
        },
        {
          "id": "AD",
          "refs": [
            "A",
            "D"
          ]
        },
        {
          "id": "BE",
          "refs": [
            "B",
            "E"
          ]
        }
      ],
      "planeMarks": {
        "circles": [
          {
            "id": "circleO",
            "center": "O",
            "through": "B"
          }
        ],
        "regions": [
          {
            "id": "S1",
            "fill": "LIGHT",
            "shapes": [
              {
                "polygon": [
                  "A",
                  "B",
                  "O"
                ]
              }
            ],
            "holes": [
              {
                "sector": {
                  "center": "O",
                  "from": "C",
                  "to": "B"
                }
              }
            ]
          },
          {
            "id": "S2",
            "fill": "ACCENT",
            "shapes": [
              {
                "sector": {
                  "center": "O",
                  "from": "D",
                  "to": "E"
                }
              }
            ]
          }
        ]
      },
      "caption": "원 O와 접선 AB, 그리고 넓이 S_1, S_2"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "발문 그림의 맞꼭지각 부채꼴 넓이 등치로 S_1+S_2=△ABO를 세우고 삼각비와 부채꼴 넓이 공식을 비교하는 풀이이므로 별도 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부채꼴 COB와 DOE의 넓이가 같음을 이용해 (3/2)S_2=△ABO를 세우고 tanθ와 θ의 관계식을 유도하는 3단계 문항이다.",
    "primaryMethod": "S_1+S_2=△ABO와 S_1:S_2=1:2에서 (3/2)S_2=△ABO를 얻고 (3/4)r^2θ=(1/2)r^2tanθ로부터 2tanθ=3θ를 유도한다.",
    "decisiveStep": "맞꼭지각으로 두 부채꼴 COB, DOE의 넓이가 같으므로 S_1+S_2가 직각삼각형 ABO의 넓이와 같음을 파악하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_ANGLE_RADIAN",
    "templateKey": "TPL_H22A_04_ANGLE_RADIAN_096",
    "rpmPrimaryRecordId": "H2-M1-RPM-096"
  },
  {
    "id": 16,
    "sourceQid": "P132-Q06",
    "sourceLocation": "P132 #06",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "category": "삼각함수",
    "tags": [
      "부채꼴",
      "이차함수최대"
    ],
    "content": "길이가 $24$인 철사로 만든 부채꼴의 넓이가 최대가 될 때의 부채꼴의 반지름의 길이를 $r$, 중심각의 크기를 $\\theta$라 하자. $r + \\theta$의 값은?",
    "choices": [
      "$8$",
      "$6$",
      "$9$",
      "$10$",
      "$12$"
    ],
    "answer": "①",
    "solution": "부채꼴의 둘레의 길이가 $24$이므로 호의 길이를 $l$이라 하면\n$$2r + l = 24 \\implies l = 24 - 2r \\quad \\left(\\text{단, } \\dfrac{12}{\\pi + 1} < r < 12\\right)$$\n부채꼴의 넓이를 $S$라 하면\n$$S = \\dfrac{1}{2}rl = \\dfrac{1}{2}r(24 - 2r) = -r^2 + 12r = -(r - 6)^2 + 36$$\n따라서 부채꼴의 넓이의 최댓값은 $r = 6$일 때 $36$이므로\n$$36 = \\dfrac{1}{2} \\times 6^2 \\times \\theta \\implies \\theta = 2$$\n그러므로 $r + \\theta = 6 + 2 = 8$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "둘레 24인 부채꼴 넓이의 최댓값과 그때의 r, θ를 구하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "S=-(r-6)^2+36에서 r=6을 구하고 (1/2)×6^2×θ=36에서 θ=2를 계산하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "둘레 조건 2r+l=24를 넓이 공식에 대입해 이차함수 최댓값과 그때의 중심각 θ=2를 구하는 2단계 문항이다.",
    "primaryMethod": "S=-(r-6)^2+36에서 r=6, S=36을 얻고 (1/2)r^2θ=36에 대입해 θ=2, r+θ=8을 구한다.",
    "decisiveStep": "넓이 최대일 때 반지름 r=6과 최댓값 S=36을 S=(1/2)r^2θ에 대입해 θ=2를 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_ANGLE_RADIAN",
    "templateKey": "TPL_H22A_04_ANGLE_RADIAN_096",
    "rpmPrimaryRecordId": "H2-M1-RPM-096"
  },
  {
    "id": 17,
    "sourceQid": "P132-Q07",
    "sourceLocation": "P132 #07",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "category": "삼각함수",
    "tags": [
      "삼각함수정의",
      "원내접직사각형"
    ],
    "content": "$\\overline{\\mathrm{AD}} = 8$, $\\overline{\\mathrm{AB}} = 4$인 직사각형 $\\mathrm{ABCD}$가 원 $x^2 + y^2 = 20$에 내접할 때, 두 동경 $\\mathrm{OA}$, $\\mathrm{OC}$가 나타내는 각의 크기를 각각 $\\alpha$, $\\beta$라 하자. $\\sin\\alpha\\cos\\beta + \\cos\\alpha\\sin\\beta$의 값은? (단, $\\mathrm{O}$는 원점이고, 직사각형의 각 변은 좌표축과 평행하다.)",
    "choices": [
      "$\\dfrac{2}{5}$",
      "$\\dfrac{3}{5}$",
      "$\\dfrac{4}{5}$",
      "$\\dfrac{7}{10}$",
      "$\\dfrac{9}{10}$"
    ],
    "answer": "③",
    "solution": "직사각형 $\\mathrm{ABCD}$가 원점 $\\mathrm{O}$에 대하여 대칭이고 각 변이 좌표축과 평행하며 $\\overline{\\mathrm{AD}} = 8$, $\\overline{\\mathrm{AB}} = 4$이므로 두 점 $\\mathrm{A}$, $\\mathrm{C}$의 좌표는 각각\n$$\\mathrm{A}(-4,\\, 2), \\qquad \\mathrm{C}(4,\\, -2)$$\n이때 $\\overline{\\mathrm{OA}} = \\overline{\\mathrm{OC}} = \\sqrt{20} = 2\\sqrt{5}$이므로\n$$\\sin\\alpha = \\dfrac{2}{2\\sqrt{5}}, \\quad \\cos\\alpha = -\\dfrac{4}{2\\sqrt{5}}, \\qquad \\sin\\beta = -\\dfrac{2}{2\\sqrt{5}}, \\quad \\cos\\beta = \\dfrac{4}{2\\sqrt{5}}$$\n따라서 구하는 식의 값은\n$$\\sin\\alpha\\cos\\beta + \\cos\\alpha\\sin\\beta = \\dfrac{2}{2\\sqrt{5}} \\times \\dfrac{4}{2\\sqrt{5}} + \\left(-\\dfrac{4}{2\\sqrt{5}}\\right) \\times \\left(-\\dfrac{2}{2\\sqrt{5}}\\right) = \\dfrac{8}{20} + \\dfrac{8}{20} = \\dfrac{4}{5}$$",
    "questionPlan": {
      "capability": "construction-spike-v1",
      "mathPlan": {
        "schemaVersion": "construction-spike-v1",
        "nodes": [
          {
            "id": "O",
            "op": "SOURCE_POINT",
            "inputs": [],
            "args": {
              "coordinates": [
                {
                  "kind": "integer",
                  "value": "0"
                },
                {
                  "kind": "integer",
                  "value": "0"
                }
              ]
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "A",
            "op": "SOURCE_POINT",
            "inputs": [],
            "args": {
              "coordinates": [
                {
                  "kind": "integer",
                  "value": "-4"
                },
                {
                  "kind": "integer",
                  "value": "2"
                }
              ]
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "B",
            "op": "SOURCE_POINT",
            "inputs": [],
            "args": {
              "coordinates": [
                {
                  "kind": "integer",
                  "value": "-4"
                },
                {
                  "kind": "integer",
                  "value": "-2"
                }
              ]
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "C",
            "op": "SOURCE_POINT",
            "inputs": [],
            "args": {
              "coordinates": [
                {
                  "kind": "integer",
                  "value": "4"
                },
                {
                  "kind": "integer",
                  "value": "-2"
                }
              ]
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "D",
            "op": "SOURCE_POINT",
            "inputs": [],
            "args": {
              "coordinates": [
                {
                  "kind": "integer",
                  "value": "4"
                },
                {
                  "kind": "integer",
                  "value": "2"
                }
              ]
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          }
        ]
      },
      "displayPoints": [
        "O",
        "A",
        "B",
        "C",
        "D"
      ],
      "displaySegments": [
        {
          "id": "AB",
          "refs": [
            "A",
            "B"
          ]
        },
        {
          "id": "BC",
          "refs": [
            "B",
            "C"
          ]
        },
        {
          "id": "CD",
          "refs": [
            "C",
            "D"
          ]
        },
        {
          "id": "DA",
          "refs": [
            "D",
            "A"
          ]
        },
        {
          "id": "OA",
          "refs": [
            "O",
            "A"
          ]
        },
        {
          "id": "OC",
          "refs": [
            "O",
            "C"
          ]
        }
      ],
      "planeMarks": {
        "circles": [
          {
            "id": "c1",
            "center": "O",
            "through": "A"
          }
        ]
      },
      "caption": "원 x^2+y^2=20에 내접하는 직사각형 ABCD"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "발문 그림에서 직사각형 꼭짓점 A(-4,2), C(4,-2)의 좌표를 읽어 삼각함수 값을 대입하는 풀이이므로 별도 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원 x^2+y^2=20에 내접한 직사각형 꼭짓점 A(-4,2), C(4,-2)의 좌표에서 α, β의 사인·코사인을 구해 대입하는 2단계 문항이다.",
    "primaryMethod": "A(-4,2), C(4,-2)에서 sinα, cosα, sinβ, cosβ를 각각 구해 sinαcosβ+cosαsinβ=8/20+8/20=4/5를 계산한다.",
    "decisiveStep": "직사각형의 대칭성과 변의 길이로부터 두 꼭짓점 A(-4,2), C(4,-2)의 좌표를 확정하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_DEFINITION",
    "templateKey": "TPL_H22A_04_TRIG_DEFINITION_098",
    "rpmPrimaryRecordId": "H2-M1-RPM-098"
  },
  {
    "id": 18,
    "sourceQid": "P132-Q08",
    "sourceLocation": "P132 #08",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "category": "삼각함수",
    "tags": [
      "삼각함수부호",
      "제곱근"
    ],
    "content": "$\\sin\\theta\\cos\\theta > 0$, $\\cos\\theta\\tan\\theta < 0$이 성립할 때, $|\\cos\\theta| - \\sqrt{9\\sin^2\\theta} + \\sqrt{(\\cos\\theta + 3\\sin\\theta)^2}$을 간단히 하면?",
    "choices": [
      "$-2\\cos\\theta$",
      "$2\\cos\\theta$",
      "$-2\\sin\\theta$",
      "$2\\sin\\theta$",
      "$\\sin\\theta + \\cos\\theta$"
    ],
    "answer": "①",
    "solution": "$\\cos\\theta\\tan\\theta = \\cos\\theta \\cdot \\dfrac{\\sin\\theta}{\\cos\\theta} = \\sin\\theta < 0$이고, $\\sin\\theta\\cos\\theta > 0$이므로 $\\cos\\theta < 0$이다.\n따라서 $\\theta$는 제$3$사분면의 각이므로 $\\sin\\theta < 0$, $\\cos\\theta < 0$이고 $\\cos\\theta + 3\\sin\\theta < 0$이다.\n그러므로\n$$\\begin{aligned}\n|\\cos\\theta| - \\sqrt{9\\sin^2\\theta} + \\sqrt{(\\cos\\theta + 3\\sin\\theta)^2}\n&= |\\cos\\theta| - |3\\sin\\theta| + |\\cos\\theta + 3\\sin\\theta| \\\\\n&= (-\\cos\\theta) - (-3\\sin\\theta) - (\\cos\\theta + 3\\sin\\theta) \\\\\n&= -2\\cos\\theta\n\\end{aligned}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각함수 부호 조건으로 사분면을 판별해 절댓값과 제곱근을 간단히 하는 순수 수식 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "제3사분면에서 sinθ<0, cosθ<0임을 이용해 각 절댓값을 풀어 -2cosθ로 정리하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부호 조건으로 θ가 제3사분면 각임을 판별하고 세 제곱근·절댓값 항을 부호에 맞게 정리하는 2단계 문항이다.",
    "primaryMethod": "cosθtanθ=sinθ<0과 sinθcosθ>0에서 제3사분면(sinθ<0, cosθ<0)임을 구해 절댓값을 풀어 -2cosθ를 얻는다.",
    "decisiveStep": "cosθtanθ=sinθ<0으로 단순화해 sinθ<0과 cosθ<0(제3사분면)을 즉시 판별하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_DEFINITION",
    "templateKey": "TPL_H22A_04_TRIG_DEFINITION_098",
    "rpmPrimaryRecordId": "H2-M1-RPM-098"
  },
  {
    "id": 19,
    "sourceQid": "P132-Q09",
    "sourceLocation": "P132 #09",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "category": "삼각함수",
    "tags": [
      "삼각함수사이의관계"
    ],
    "content": "$\\dfrac{\\sin^2\\theta - \\cos^2\\theta}{1 + 2\\sin\\theta\\cos\\theta} - \\dfrac{\\tan\\theta - 1}{\\tan\\theta + 1} + 1$을 간단히 하면?",
    "choices": [
      "$-1$",
      "$0$",
      "$1$",
      "$2$",
      "$\\sin\\theta$"
    ],
    "answer": "③",
    "solution": "$1 + 2\\sin\\theta\\cos\\theta = \\sin^2\\theta + 2\\sin\\theta\\cos\\theta + \\cos^2\\theta = (\\sin\\theta + \\cos\\theta)^2$이고, $\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}$이므로\n$$\\begin{aligned}\n\\dfrac{\\sin^2\\theta - \\cos^2\\theta}{1 + 2\\sin\\theta\\cos\\theta} - \\dfrac{\\tan\\theta - 1}{\\tan\\theta + 1} + 1\n&= \\dfrac{(\\sin\\theta - \\cos\\theta)(\\sin\\theta + \\cos\\theta)}{(\\sin\\theta + \\cos\\theta)^2} - \\dfrac{\\dfrac{\\sin\\theta}{\\cos\\theta} - 1}{\\dfrac{\\sin\\theta}{\\cos\\theta} + 1} + 1 \\\\\n&= \\dfrac{\\sin\\theta - \\cos\\theta}{\\sin\\theta + \\cos\\theta} - \\dfrac{\\sin\\theta - \\cos\\theta}{\\sin\\theta + \\cos\\theta} + 1 = 1\n\\end{aligned}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "1=sin^2θ+cos^2θ와 tanθ=sinθ/cosθ를 이용해 유리식을 간단히 하는 순수 대수 문항이므로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "분모를 (sinθ+cosθ)^2으로 인수분해하고 tanθ 식의 분자·분모에 cosθ를 곱해 약분하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분모 1+2sinθcosθ를 완전제곱식 (sinθ+cosθ)^2으로 인수분해하고 tanθ를 sinθ/cosθ로 바꾸어 소거하는 2단계 문항이다.",
    "primaryMethod": "앞 항을 (sinθ-cosθ)/(sinθ+cosθ)로 약분하고 뒤 항의 분자·분모에 cosθ를 곱해 같은 분수식으로 소거해 1을 얻는다.",
    "decisiveStep": "1=sin^2θ+cos^2θ를 대입해 1+2sinθcosθ=(sinθ+cosθ)^2으로 인수분해하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_PROPERTIES",
    "templateKey": "TPL_H22A_04_TRIG_PROPERTIES_100",
    "rpmPrimaryRecordId": "H2-M1-RPM-100"
  },
  {
    "id": 20,
    "sourceQid": "P132-Q10",
    "sourceLocation": "P132 #10",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "category": "삼각함수",
    "tags": [
      "삼각함수사이의관계"
    ],
    "content": "$\\dfrac{1 + \\tan\\theta}{1 - \\tan\\theta} = 3$일 때, $\\cos\\theta$의 값은? (단, $\\pi < \\theta < \\dfrac{3}{2}\\pi$)",
    "choices": [
      "$-\\dfrac{\\sqrt{5}}{5}$",
      "$-\\dfrac{2\\sqrt{5}}{5}$",
      "$-\\dfrac{3\\sqrt{5}}{5}$",
      "$\\dfrac{2\\sqrt{5}}{5}$",
      "$-\\dfrac{\\sqrt{10}}{5}$"
    ],
    "answer": "②",
    "solution": "$\\dfrac{1 + \\tan\\theta}{1 - \\tan\\theta} = 3$에서 $1 + \\tan\\theta = 3(1 - \\tan\\theta)$이므로\n$$1 + \\tan\\theta = 3 - 3\\tan\\theta \\implies 4\\tan\\theta = 2 \\implies \\tan\\theta = \\dfrac{1}{2}$$\n$\\tan^2\\theta = \\dfrac{\\sin^2\\theta}{\\cos^2\\theta} = \\dfrac{1 - \\cos^2\\theta}{\\cos^2\\theta} = \\left(\\dfrac{1}{2}\\right)^2 = \\dfrac{1}{4}$이므로\n$$4(1 - \\cos^2\\theta) = \\cos^2\\theta \\implies 5\\cos^2\\theta = 4 \\implies \\cos^2\\theta = \\dfrac{4}{5}$$\n이때 $\\pi < \\theta < \\dfrac{3}{2}\\pi$에서 $\\cos\\theta < 0$이므로\n$$\\cos\\theta = -\\dfrac{2}{\\sqrt{5}} = -\\dfrac{2\\sqrt{5}}{5}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "tanθ의 분수 방정식을 풀어 tanθ=1/2을 구하고 제3사분면 cosθ 값을 구하는 문항이므로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "tanθ=1/2에서 cos^2θ=4/5를 구하고 π<θ<3π/2 범위로 음의 제곱근을 선택하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분수 방정식에서 tanθ=1/2을 구한 뒤 상호관계와 제3사분면 부호로 cosθ=-2√5/5를 구하는 2단계 문항이다.",
    "primaryMethod": "1+tanθ=3(1-tanθ)에서 tanθ=1/2을 얻고 (1-cos^2θ)/cos^2θ=1/4과 제3사분면 부호로 -2√5/5를 구한다.",
    "decisiveStep": "방정식에서 tanθ=1/2을 먼저 구한 뒤 제3사분면 조건 π<θ<3π/2로 cosθ<0을 선택하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_PROPERTIES",
    "templateKey": "TPL_H22A_04_TRIG_PROPERTIES_100",
    "rpmPrimaryRecordId": "H2-M1-RPM-100"
  },
  {
    "id": 21,
    "sourceQid": "P132-Q11",
    "sourceLocation": "P132 #11",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "category": "삼각함수",
    "tags": [
      "이차방정식",
      "삼각함수사이의관계"
    ],
    "content": "이차방정식 $6x^2 - 7x + a = 0$의 두 근이 $\\sin\\theta$, $\\cos\\theta$일 때, $\\tan\\theta$, $\\dfrac{1}{\\tan\\theta}$를 두 근으로 갖는 이차방정식은 $x^2 + bx + 1 = 0$이다. 상수 $a$, $b$에 대하여 $ab$의 값은?",
    "choices": [
      "$-12$",
      "$-9$",
      "$-8$",
      "$6$",
      "$-6$"
    ],
    "answer": "⑤",
    "solution": "이차방정식 $6x^2 - 7x + a = 0$의 두 근이 $\\sin\\theta$, $\\cos\\theta$이므로 근과 계수의 관계에 의하여\n$$\\sin\\theta + \\cos\\theta = \\dfrac{7}{6} \\quad \\cdots\\cdots\\,\\text{㉠}, \\qquad \\sin\\theta\\cos\\theta = \\dfrac{a}{6} \\quad \\cdots\\cdots\\,\\text{㉡}$$\n㉠의 양변을 제곱하면\n$$\\sin^2\\theta + 2\\sin\\theta\\cos\\theta + \\cos^2\\theta = \\dfrac{49}{36} \\implies 1 + 2\\sin\\theta\\cos\\theta = \\dfrac{49}{36} \\implies \\sin\\theta\\cos\\theta = \\dfrac{13}{72}$$\n따라서 ㉡에서 $\\dfrac{a}{6} = \\dfrac{13}{72}$이므로 $a = \\dfrac{13}{12}$이다.\n한편, 이차방정식 $x^2 + bx + 1 = 0$의 두 근이 $\\tan\\theta$, $\\dfrac{1}{\\tan\\theta}$이므로 근과 계수의 관계에 의하여\n$$-b = \\tan\\theta + \\dfrac{1}{\\tan\\theta} = \\dfrac{\\sin\\theta}{\\cos\\theta} + \\dfrac{\\cos\\theta}{\\sin\\theta} = \\dfrac{\\sin^2\\theta + \\cos^2\\theta}{\\sin\\theta\\cos\\theta} = \\dfrac{1}{\\dfrac{13}{72}} = \\dfrac{72}{13}$$\n즉, $b = -\\dfrac{72}{13}$이므로\n$$ab = \\dfrac{13}{12} \\times \\left(-\\dfrac{72}{13}\\right) = -6$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 이차방정식의 근과 계수의 관계를 연결해 상수 a, b의 곱을 구하는 순수 대수 문항이므로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "sinθ+cosθ=7/6 제곱으로 sinθcosθ=13/72를 구하고 tanθ+1/tanθ=1/(sinθcosθ)로 b를 구하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "첫째 이차방정식에서 sinθcosθ=13/72와 a=13/12를 구하고 tanθ+1/tanθ=1/(sinθcosθ)로 b=-72/13을 구하는 2단계 문항이다.",
    "primaryMethod": "sinθcosθ=13/72에서 a=13/12를 구하고 -b=1/(sinθcosθ)=72/13에서 b=-72/13, ab=-6을 구한다.",
    "decisiveStep": "tanθ+1/tanθ를 (sin^2θ+cos^2θ)/(sinθcosθ)=1/(sinθcosθ)로 변형해 두 번째 이차방정식의 계수 b와 연결하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_PROPERTIES",
    "templateKey": "TPL_H22A_04_TRIG_PROPERTIES_100",
    "rpmPrimaryRecordId": "H2-M1-RPM-100"
  },
  {
    "id": 22,
    "sourceQid": "P133-Q12",
    "sourceLocation": "P133 #12",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "category": "삼각함수",
    "tags": [
      "부채꼴"
    ],
    "content": "반지름의 길이가 $r$, 중심각의 크기가 $\\theta$인 부채꼴에서 넓이의 변화 없이 반지름의 길이를 $25\\%$ 늘렸을 때, 부채꼴의 중심각의 크기는 처음 중심각의 크기의 몇 배가 되는가?",
    "choices": [
      "$\\dfrac{4}{5}$배",
      "$\\dfrac{9}{16}$배",
      "$\\dfrac{3}{5}$배",
      "$\\dfrac{16}{25}$배",
      "$\\dfrac{25}{16}$배"
    ],
    "answer": "④",
    "solution": "처음 부채꼴의 넓이는 $\\dfrac{1}{2}r^2\\theta$이다.\n반지름의 길이를 $25\\%$ 늘린 반지름의 길이는 $1.25r = \\dfrac{5}{4}r$이고, 이때의 중심각의 크기를 $\\theta'$이라 하면 바뀐 부채꼴의 넓이는\n$$\\dfrac{1}{2}\\left(\\dfrac{5}{4}r\\right)^2 \\theta'$$\n두 부채꼴의 넓이가 같으므로\n$$\\dfrac{1}{2}r^2\\theta = \\dfrac{1}{2} \\times \\dfrac{25}{16}r^2\\theta' \\implies \\theta = \\dfrac{25}{16}\\theta' \\implies \\theta' = \\dfrac{16}{25}\\theta$$\n따라서 중심각의 크기는 처음 중심각의 크기의 $\\dfrac{16}{25}$배가 된다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "부채꼴 넓이 불변 조건에서 반지름 비율 변화에 따른 중심각 비율을 구하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "(1/2)r^2θ=(1/2)(5r/4)^2θ'을 정리해 θ'=(16/25)θ를 구하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반지름을 25% 늘린 5r/4에 대하여 넓이 불변 등식을 세워 새 중심각의 비율 16/25를 구하는 1단계 문항이다.",
    "primaryMethod": "(1/2)r^2θ=(1/2)(5r/4)^2θ'에서 θ'=(16/25)θ를 구한다.",
    "decisiveStep": "반지름이 5/4배가 되면 r^2이 25/16배가 되므로 넓이 유지를 위해 θ'=(16/25)θ가 됨을 확인하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_ANGLE_RADIAN",
    "templateKey": "TPL_H22A_04_ANGLE_RADIAN_096",
    "rpmPrimaryRecordId": "H2-M1-RPM-096"
  },
  {
    "id": 23,
    "sourceQid": "P133-Q13",
    "sourceLocation": "P133 #13",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "category": "삼각함수",
    "tags": [
      "부채꼴",
      "실생활"
    ],
    "content": "어느 자동차에 장착된 와이퍼에서 유리창을 닦는 고무판의 길이는 $40\\,\\mathrm{cm}$이다. 와이퍼가 작동하면서 고무판의 양끝이 움직인 길이가 각각 $36\\pi\\,\\mathrm{cm}$, $12\\pi\\,\\mathrm{cm}$일 때, 고무판이 회전하면서 닦은 부분의 넓이는? (단, 유리창은 평평한 평면으로 되어 있다.)",
    "choices": [
      "$720\\pi\\,\\mathrm{cm}^2$",
      "$800\\pi\\,\\mathrm{cm}^2$",
      "$840\\pi\\,\\mathrm{cm}^2$",
      "$900\\pi\\,\\mathrm{cm}^2$",
      "$960\\pi\\,\\mathrm{cm}^2$"
    ],
    "answer": "⑤",
    "solution": "고무판이 회전한 중심을 $\\mathrm{O}$, 안쪽 끝이 그리는 호를 $\\mathrm{CD}$, 바깥쪽 끝이 그리는 호를 $\\mathrm{AB}$라 하고 $\\overline{\\mathrm{OC}} = \\overline{\\mathrm{OD}} = x\\,\\mathrm{cm}$, $\\angle\\mathrm{AOB} = \\theta$라 하면 $\\overline{\\mathrm{OA}} = \\overline{\\mathrm{OB}} = (x + 40)\\,\\mathrm{cm}$이다.\n호 $\\mathrm{CD}$의 길이가 $12\\pi\\,\\mathrm{cm}$이므로\n$$12\\pi = x\\theta \\quad \\cdots\\cdots\\,\\text{㉠}$$\n호 $\\mathrm{AB}$의 길이가 $36\\pi\\,\\mathrm{cm}$이므로\n$$36\\pi = (x + 40)\\theta = x\\theta + 40\\theta \\quad \\cdots\\cdots\\,\\text{㉡}$$\n㉡ $-$ ㉠을 하면 $24\\pi = 40\\theta \\implies \\theta = \\dfrac{3}{5}\\pi$이다.\n$\\theta = \\dfrac{3}{5}\\pi$를 ㉠에 대입하면 $12\\pi = \\dfrac{3}{5}\\pi x \\implies x = 20$이므로 $\\overline{\\mathrm{OC}} = 20\\,\\mathrm{cm}$, $\\overline{\\mathrm{OA}} = 60\\,\\mathrm{cm}$이다.\n따라서 고무판이 회전하면서 닦은 부분의 넓이는\n$$\\begin{aligned}\n(\\text{부채꼴 }\\mathrm{AOB}\\text{의 넓이}) - (\\text{부채꼴 }\\mathrm{COD}\\text{의 넓이})\n&= \\dfrac{1}{2} \\times 60 \\times 36\\pi - \\dfrac{1}{2} \\times 20 \\times 12\\pi \\\\\n&= 1080\\pi - 120\\pi = 960\\pi\\,(\\mathrm{cm}^2)\n\\end{aligned}$$",
    "questionPlan": {
      "capability": "construction-spike-v1",
      "mathPlan": {
        "schemaVersion": "construction-spike-v1",
        "nodes": [
          {
            "id": "O",
            "op": "SOURCE_POINT",
            "inputs": [],
            "args": {
              "coordinates": [
                {
                  "kind": "integer",
                  "value": "0"
                },
                {
                  "kind": "integer",
                  "value": "0"
                }
              ]
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "B",
            "op": "SOURCE_POINT",
            "inputs": [],
            "args": {
              "coordinates": [
                {
                  "kind": "rational",
                  "numerator": "243",
                  "denominator": "5"
                },
                {
                  "kind": "rational",
                  "numerator": "176",
                  "denominator": "5"
                }
              ]
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "A",
            "op": "SOURCE_POINT",
            "inputs": [],
            "args": {
              "coordinates": [
                {
                  "kind": "rational",
                  "numerator": "-243",
                  "denominator": "5"
                },
                {
                  "kind": "rational",
                  "numerator": "176",
                  "denominator": "5"
                }
              ]
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "D",
            "op": "SOURCE_POINT",
            "inputs": [],
            "args": {
              "coordinates": [
                {
                  "kind": "rational",
                  "numerator": "81",
                  "denominator": "5"
                },
                {
                  "kind": "rational",
                  "numerator": "59",
                  "denominator": "5"
                }
              ]
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "C",
            "op": "SOURCE_POINT",
            "inputs": [],
            "args": {
              "coordinates": [
                {
                  "kind": "rational",
                  "numerator": "-81",
                  "denominator": "5"
                },
                {
                  "kind": "rational",
                  "numerator": "59",
                  "denominator": "5"
                }
              ]
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          }
        ]
      },
      "displayPoints": [
        "O",
        "A",
        "B",
        "C",
        "D"
      ],
      "displaySegments": [
        {
          "id": "OA",
          "refs": [
            "O",
            "A"
          ]
        },
        {
          "id": "OB",
          "refs": [
            "O",
            "B"
          ]
        }
      ],
      "planeMarks": {
        "arcs": [
          {
            "id": "arcAB",
            "center": "O",
            "from": "B",
            "to": "A"
          },
          {
            "id": "arcCD",
            "center": "O",
            "from": "D",
            "to": "C"
          }
        ],
        "regions": [
          {
            "id": "wiper",
            "fill": "LIGHT",
            "shapes": [
              {
                "sector": {
                  "center": "O",
                  "from": "B",
                  "to": "A"
                }
              }
            ],
            "holes": [
              {
                "sector": {
                  "center": "O",
                  "from": "D",
                  "to": "C"
                }
              }
            ]
          }
        ]
      },
      "caption": "와이퍼 고무판이 회전하면서 닦은 부분"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "xθ=12π와 (x+40)θ=36π를 연립해 x=20, θ=3π/5를 구하고 두 부채꼴의 넓이 차 960π를 계산하는 풀이이므로 별도 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "와이퍼 양끝이 그리는 두 동심 호의 길이 식 xθ=12π, (x+40)θ=36π를 연립해 반지름 x=20과 넓이 차 960π를 구하는 2단계 문항이다.",
    "primaryMethod": "40θ=24π에서 θ=3π/5, x=20을 얻고 (1/2)×60×36π-(1/2)×20×12π=960π를 계산한다.",
    "decisiveStep": "두 호의 길이 식의 차 40θ=24π로부터 중심각 θ=3π/5와 안쪽 반지름 x=20을 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_ANGLE_RADIAN",
    "templateKey": "TPL_H22A_04_ANGLE_RADIAN_096",
    "rpmPrimaryRecordId": "H2-M1-RPM-096"
  },
  {
    "id": 24,
    "sourceQid": "P133-Q14",
    "sourceLocation": "P133 #14",
    "displayNo": "24",
    "sourceOrdinal": 24,
    "questionType": "서답형",
    "layoutTag": "short",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "category": "삼각함수",
    "tags": [
      "부채꼴",
      "접선"
    ],
    "content": "반지름의 길이가 $9$이고 중심각의 크기가 $\\dfrac{\\pi}{6}$인 부채꼴 $\\mathrm{AOB}$가 있다. 선분 $\\mathrm{OA}$ 위의 점 $\\mathrm{P}$에 대하여 선분 $\\mathrm{PA}$를 지름으로 하는 반원이 선분 $\\mathrm{OB}$에 접할 때, 호 $AB$, 선분 $OB$ 위의 접점 $H$에서 $B$까지의 선분, 반원의 호 $HA$로 둘러싸인 부분의 넓이는 $m\\pi + n\\sqrt{3}$이다. 유리수 $m$, $n$에 대하여 $8mn$의 값을 구하고, 그 풀이 과정을 서술하시오.",
    "choices": [],
    "answer": "$-135$",
    "solution": "선분 $\\mathrm{PA}$의 중점을 $\\mathrm{M}$, 점 $\\mathrm{M}$에서 선분 $\\mathrm{OB}$에 내린 수선의 발을 $\\mathrm{H}$라 하고, 반원의 반지름의 길이를 $r$라 하면 $\\overline{\\mathrm{OM}} = \\overline{\\mathrm{OA}} - \\overline{\\mathrm{MA}} = 9 - r$이다.\n직각삼각형 $\\mathrm{HOM}$에서 $\\angle\\mathrm{HOM} = \\dfrac{\\pi}{6}$이므로\n$$\\overline{\\mathrm{OM}} = \\dfrac{\\overline{\\mathrm{HM}}}{\\sin\\dfrac{\\pi}{6}} = 2r, \\qquad \\overline{\\mathrm{OH}} = \\dfrac{\\overline{\\mathrm{HM}}}{\\tan\\dfrac{\\pi}{6}} = \\sqrt{3}\\,r$$\n따라서 $\\overline{\\mathrm{OM}} = 9 - r = 2r$이므로 $3r = 9 \\implies r = 3$이고, $\\overline{\\mathrm{OM}} = 6$, $\\overline{\\mathrm{OH}} = 3\\sqrt{3}$이다.\n이때\n$$(\\text{부채꼴 }\\mathrm{AOB}\\text{의 넓이}) = \\dfrac{1}{2} \\times 9^2 \\times \\dfrac{\\pi}{6} = \\dfrac{27}{4}\\pi$$\n$$\\triangle\\mathrm{HOM} = \\dfrac{1}{2} \\times 3\\sqrt{3} \\times 3 = \\dfrac{9\\sqrt{3}}{2}$$\n또, $\\angle\\mathrm{HMA} = \\angle\\mathrm{HOM} + \\angle\\mathrm{OHM} = \\dfrac{\\pi}{6} + \\dfrac{\\pi}{2} = \\dfrac{2}{3}\\pi$이므로\n$$(\\text{부채꼴 }\\mathrm{AMH}\\text{의 넓이}) = \\dfrac{1}{2} \\times 3^2 \\times \\dfrac{2}{3}\\pi = 3\\pi$$\n따라서 색칠한 부분의 넓이는\n$$\\begin{aligned}\n(\\text{부채꼴 }\\mathrm{AOB}\\text{의 넓이}) - \\triangle\\mathrm{HOM} - (\\text{부채꼴 }\\mathrm{AMH}\\text{의 넓이})\n&= \\dfrac{27}{4}\\pi - \\dfrac{9\\sqrt{3}}{2} - 3\\pi \\\\\n&= \\dfrac{15}{4}\\pi - \\dfrac{9}{2}\\sqrt{3}\n\\end{aligned}$$\n즉, $m = \\dfrac{15}{4}$, $n = -\\dfrac{9}{2}$이므로 $8mn = 8 \\times \\dfrac{15}{4} \\times \\left(-\\dfrac{9}{2}\\right) = -135$",
    "questionPlan": {
      "capability": "construction-spike-v1",
      "mathPlan": {
        "schemaVersion": "construction-spike-v1",
        "nodes": [
          {
            "id": "O",
            "op": "SOURCE_POINT",
            "inputs": [],
            "args": {
              "coordinates": [
                {
                  "kind": "integer",
                  "value": "0"
                },
                {
                  "kind": "integer",
                  "value": "0"
                }
              ]
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "A",
            "op": "SOURCE_POINT",
            "inputs": [],
            "args": {
              "coordinates": [
                {
                  "kind": "integer",
                  "value": "9"
                },
                {
                  "kind": "integer",
                  "value": "0"
                }
              ]
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "B",
            "op": "SOURCE_POINT",
            "inputs": [],
            "args": {
              "coordinates": [
                {
                  "kind": "rational",
                  "numerator": "39",
                  "denominator": "5"
                },
                {
                  "kind": "rational",
                  "numerator": "9",
                  "denominator": "2"
                }
              ]
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "P",
            "op": "SOURCE_POINT",
            "inputs": [],
            "args": {
              "coordinates": [
                {
                  "kind": "integer",
                  "value": "3"
                },
                {
                  "kind": "integer",
                  "value": "0"
                }
              ]
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "M",
            "op": "SOURCE_POINT",
            "inputs": [],
            "args": {
              "coordinates": [
                {
                  "kind": "integer",
                  "value": "6"
                },
                {
                  "kind": "integer",
                  "value": "0"
                }
              ]
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "H",
            "op": "SOURCE_POINT",
            "inputs": [],
            "args": {
              "coordinates": [
                {
                  "kind": "rational",
                  "numerator": "9",
                  "denominator": "2"
                },
                {
                  "kind": "rational",
                  "numerator": "26",
                  "denominator": "10"
                }
              ]
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          }
        ]
      },
      "displayPoints": [
        "O",
        "A",
        "B",
        "P",
        "H"
      ],
      "displaySegments": [
        {
          "id": "OA",
          "refs": [
            "O",
            "A"
          ]
        },
        {
          "id": "OB",
          "refs": [
            "O",
            "B"
          ]
        },
        {
          "id": "MH",
          "refs": [
            "M",
            "H"
          ]
        }
      ],
      "planeMarks": {
        "arcs": [
          {
            "id": "arcAB",
            "center": "O",
            "from": "A",
            "to": "B"
          },
          {
            "id": "semiPA",
            "center": "M",
            "from": "A",
            "to": "P"
          }
        ],
        "regions": [
          {
            "id": "shaded",
            "fill": "LIGHT",
            "shapes": [
              {
                "sector": {
                  "center": "O",
                  "from": "A",
                  "to": "B"
                }
              }
            ],
            "holes": [
              {
                "polygon": [
                  "O",
                  "M",
                  "H"
                ]
              },
              {
                "sector": {
                  "center": "M",
                  "from": "A",
                  "to": "H"
                }
              }
            ]
          }
        ]
      },
      "caption": "부채꼴 AOB와 선분 OB에 접하는 반원"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "발문 그림에서 보조선 MH를 내려 OM=9-r=2r로 반지름 r=3을 구하고 세 도형의 넓이를 가감하는 풀이이므로 별도 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부채꼴 AOB 내부에 OB와 접하는 반원의 반지름 r=3을 구한 뒤 부채꼴 AOB에서 △HOM과 부채꼴 AMH를 빼는 3단계 서답형 문항이다.",
    "primaryMethod": "OM=9-r=2r에서 r=3을 구하고 (부채꼴 AOB)-△HOM-(부채꼴 AMH)=15π/4-9√3/2를 계산해 8mn=-135를 얻는다.",
    "decisiveStep": "반원 중심 M에서 접선 OB에 수선 MH를 내려 OM=2r와 9-r을 등치시켜 r=3을 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_ANGLE_RADIAN",
    "templateKey": "TPL_H22A_04_ANGLE_RADIAN_096",
    "rpmPrimaryRecordId": "H2-M1-RPM-096"
  },
  {
    "id": 25,
    "sourceQid": "P133-Q15",
    "sourceLocation": "P133 #15",
    "displayNo": "25",
    "sourceOrdinal": 25,
    "questionType": "서답형",
    "layoutTag": "short",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "category": "삼각함수",
    "tags": [
      "이차방정식",
      "곱셈공식"
    ],
    "content": "이차방정식 $9x^2 + 6(a + 1)x + 8a = 0$의 두 근이 $\\sin\\theta$, $\\cos\\theta$일 때, $27(\\sin^3\\theta + \\cos^3\\theta)$의 값을 구하고, 그 풀이 과정을 서술하시오. (단, $a < 0$)",
    "choices": [],
    "answer": "$-13$",
    "solution": "이차방정식 $9x^2 + 6(a + 1)x + 8a = 0$의 두 근이 $\\sin\\theta$, $\\cos\\theta$이므로 근과 계수의 관계에 의하여\n$$\\sin\\theta + \\cos\\theta = -\\dfrac{2(a + 1)}{3} \\quad \\cdots\\cdots\\,\\text{㉠}, \\qquad \\sin\\theta\\cos\\theta = \\dfrac{8}{9}a \\quad \\cdots\\cdots\\,\\text{㉡}$$\n㉠의 양변을 제곱하면\n$$\\sin^2\\theta + 2\\sin\\theta\\cos\\theta + \\cos^2\\theta = \\dfrac{4(a + 1)^2}{9} \\implies 1 + 2\\sin\\theta\\cos\\theta = \\dfrac{4a^2 + 8a + 4}{9}$$\n여기에 ㉡을 대입하면\n$$1 + \\dfrac{16}{9}a = \\dfrac{4a^2 + 8a + 4}{9} \\implies 9 + 16a = 4a^2 + 8a + 4$$\n$$4a^2 - 8a - 5 = 0 \\implies (2a - 5)(2a + 1) = 0$$\n이때 $a < 0$이므로 $a = -\\dfrac{1}{2}$이다.\n따라서 ㉠, ㉡에서 $\\sin\\theta + \\cos\\theta = -\\dfrac{1}{3}$, $\\sin\\theta\\cos\\theta = -\\dfrac{4}{9}$이므로\n$$\\begin{aligned}\n\\sin^3\\theta + \\cos^3\\theta\n&= (\\sin\\theta + \\cos\\theta)(\\sin^2\\theta - \\sin\\theta\\cos\\theta + \\cos^2\\theta) \\\\\n&= -\\dfrac{1}{3} \\times \\left\\{1 - \\left(-\\dfrac{4}{9}\\right)\\right\\} = -\\dfrac{1}{3} \\times \\dfrac{13}{9} = -\\dfrac{13}{27}\n\\end{aligned}$$\n그러므로 $27(\\sin^3\\theta + \\cos^3\\theta) = 27 \\times \\left(-\\dfrac{13}{27}\\right) = -13$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식의 두 근 sinθ, cosθ에서 미정계수 a를 구한 뒤 세제곱의 합을 계산하는 서답형 문항이므로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계와 sin^2θ+cos^2θ=1을 연립해 음수 a=-1/2을 구하고 곱셈공식으로 -13을 계산하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근과 계수의 관계로 a에 대한 이차방정식을 세워 음수 a=-1/2을 구하고 sin^3θ+cos^3θ를 계산하는 3단계 서답형 문항이다.",
    "primaryMethod": "1+16a/9=4(a+1)^2/9에서 a=-1/2을 구해 sinθ+cosθ=-1/3, sinθcosθ=-4/9를 얻고 27(sin^3θ+cos^3θ)=-13을 계산한다.",
    "decisiveStep": "두 근의 합 제곱식과 곱의 관계를 연립한 4a^2-8a-5=0에서 조건 a<0으로 a=-1/2을 확정하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_PROPERTIES",
    "templateKey": "TPL_H22A_04_TRIG_PROPERTIES_100",
    "rpmPrimaryRecordId": "H2-M1-RPM-100"
  }
];
