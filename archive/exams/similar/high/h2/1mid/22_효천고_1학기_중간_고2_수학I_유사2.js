/* 22_효천고_1학기_중간_고2_수학I_유사2 */
window.examTitle = "22_효천고_1학기_중간_고2_수학I_유사2";
window.examDisplayTitle = "22_효천고_1학기_중간_고2_수학I_유사2";
window.examMeta = {
  "stem": "22_효천고_1학기_중간_고2_수학I_유사2",
  "sourceArchiveFile": "original/high/h2/1mid/22_효천고_1학기_중간_고2_수학I.js",
  "examFolder": "1mid",
  "grade": "고2",
  "subject": "수학I",
  "curriculum": "2015",
  "questionCount": 25,
  "totalScore": 100,
  "generatedAt": "2026-11-25",
  "generationMode": "STRICT_VARIANT"
};

window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "questionType": "객관식",
    "score": 2,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-01",
    "subUnitKey": "H15-M1-01-EXPONENT",
    "conceptClusterKey": "H15-M1-01-NTH-ROOT",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-01-NTH-ROOT"
    ],
    "content": "$-125$의 세제곱근 중에서 실수인 것은? [2.0점]",
    "choices": [
      "$-25$",
      "$-5$",
      "$-3$",
      "$-1$",
      "$5$"
    ],
    "answer": "②",
    "solution": "실수 $x$가 $-125$의 세제곱근이면 $x^3 = -125$이다.\n\n\n$$(-5)^3 = -125$$\n\n\n이므로 실수인 세제곱근은 $-5$이다. 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수의 세제곱근 중 실수인 것은 단일 연산으로 즉시 구해진다.",
    "level": "하",
    "primaryMethod": "세제곱근의 정의 x^3=-125를 만족하는 유일한 실수해를 구한다.",
    "decisiveStep": "(-5)^3=-125로부터 실수인 세제곱근 -5를 찾는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "거듭제곱근",
      "l4": "n제곱근"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "음수의 실수인 세제곱근을 구하는 기초 문항으로 RPM_ONLY에 해당한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "세제곱근"
      ],
      "goal": [
        "실근"
      ],
      "method": [
        "거듭제곱근"
      ],
      "condition": [
        "실수"
      ]
    },
    "hold": "RPM_ONLY"
  },
  {
    "id": 2,
    "sourceQid": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "questionType": "객관식",
    "score": 2,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONDITION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "conceptClusterKey": "H15-M1-05-QUAD-SIGN",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_DEFINITION",
      "H15-M1-05-QUAD-SIGN"
    ],
    "content": "$\\sin\\theta > 0$, $\\cos\\theta < 0$을 만족시키는 각 $\\theta$는 몇 사분면의 각인가? [2.0점]",
    "choices": [
      "제$1$사분면",
      "제$2$사분면",
      "제$3$사분면",
      "제$4$사분면",
      "어느 사분면에도 속하지 않는다."
    ],
    "answer": "②",
    "solution": "$\\sin\\theta > 0$이므로 $\\theta$는 제$1$사분면 또는 제$2$사분면의 각이고,\n\n\n$\\cos\\theta < 0$이므로 $\\theta$는 제$2$사분면 또는 제$3$사분면의 각이다.\n\n\n따라서 $\\theta$는 제$2$사분면의 각이므로 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각 사분면에서 사인·코사인의 부호만 확인하면 바로 답을 고를 수 있다.",
    "level": "하",
    "primaryMethod": "삼각함수의 사분면별 부호 조건 sin theta>0, cos theta<0의 공통 사분면을 찾는다.",
    "decisiveStep": "sin>0과 cos<0이 동시에 성립하는 제2사분면을 확정하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 뜻",
      "l4": "삼각함수 값"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_QUADRANT_EVALUATION",
      "templateKey": "TPL_TRIG_SIGN_PYTHAGOREAN_RATIO",
      "why": "삼각함수의 부호와 사분면 판정 기초 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각함수",
        "각"
      ],
      "goal": [
        "사분면"
      ],
      "method": [
        "사분면"
      ],
      "condition": []
    },
    "hold": "",
    "problemTypeKey": "PT_TRIG_QUADRANT_EVALUATION",
    "templateKey": "TPL_TRIG_SIGN_PYTHAGOREAN_RATIO"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "questionType": "객관식",
    "score": 3,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "conceptClusterKey": "H15-M1-05-RADIAN-CONV",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_DEFINITION",
      "H15-M1-05-RADIAN-CONV"
    ],
    "content": "다음 빈칸에 들어갈 수로 틀린 것은? [3.0점]\n\n$$\\begin{array}{c|rrrrrrr}\\text{60분법}&0^\\circ&30^\\circ&45^\\circ&90^\\circ&135^\\circ&180^\\circ&300^\\circ\\\\\\text{호도법}&0&\\text{①}&\\text{②}&\\text{③}&\\text{④}&\\pi&\\text{⑤}\\end{array}$$",
    "choices": [
      "$\\frac{\\pi}{5}$",
      "$\\frac{\\pi}{4}$",
      "$\\frac{\\pi}{2}$",
      "$\\frac{3\\pi}{4}$",
      "$\\frac{5\\pi}{3}$"
    ],
    "answer": "①",
    "solution": "육십분법의 각에 $\\frac{\\pi}{180^\\circ}$를 곱하여 호도법으로 고치면\n\n\n$$\\begin{aligned} 30^\\circ &= \\frac{\\pi}{6}, & 45^\\circ &= \\frac{\\pi}{4}, & 90^\\circ &= \\frac{\\pi}{2}, \\\\ 135^\\circ &= \\frac{3\\pi}{4}, & 300^\\circ &= \\frac{5\\pi}{3} \\end{aligned}$$\n\n\n이다. 따라서 ①에 들어갈 수는 $\\frac{\\pi}{6}$이므로 $\\frac{\\pi}{5}$는 틀렸다. 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기본 특수각의 호도법 변환 표에서 틀린 한 칸만 찾으면 되는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "특수각의 육십분법과 호도법 환산 공식 theta_rad = theta_deg * pi / 180을 표의 각 칸에 적용한다.",
    "decisiveStep": "30도 = pi/6임을 확인하여 ①의 pi/5가 오답임을 가려내는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "일반각과 호도법",
      "l4": "호도법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_RADIAN_SECTOR_GEOMETRY",
      "templateKey": "TPL_SECTOR_RADIUS_FROM_AREA_ARC",
      "why": "육십분법과 호도법 환산 표에서 잘못된 값을 찾는 기초 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "각"
      ],
      "goal": [
        "호도법"
      ],
      "method": [
        "대입"
      ],
      "condition": []
    },
    "hold": "",
    "problemTypeKey": "PT_TRIGONOMETRIC_DEFINITION",
    "templateKey": "TPL_RADIAN_DEGREE_QUADRANT_JUDGMENT"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "questionType": "객관식",
    "score": 3,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-02",
    "subUnitKey": "H15-M1-02-LOGARITHM",
    "conceptClusterKey": "H15-M1-02-COMMON-LOG-TABLE",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-COMMON-LOG-TABLE"
    ],
    "content": "다음 상용로그표를 보고 $\\log 4.12$의 값을 구한 것은? [3.0점]\n\n$$\\begin{array}{c|rrrr}\\text{수}&0&1&2&3\\\\4.0&0.6021&0.6031&0.6042&0.6053\\\\4.1&0.6128&0.6138&0.6149&0.6160\\\\4.2&0.6232&0.6243&0.6253&0.6263\\\\4.3&0.6335&0.6345&0.6355&0.6365\\end{array}$$",
    "choices": [
      "$0.6042$",
      "$0.6138$",
      "$0.6149$",
      "$0.6243$",
      "$0.6355$"
    ],
    "answer": "③",
    "solution": "상용로그표에서 $4.1$의 가로줄과 $2$의 세로줄이 만나는 곳의 값을 읽으면\n\n\n$$\\log 4.12 = 0.6149$$\n\n\n이다. 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상용로그표에서 행과 열을 맞추어 값을 읽기만 하면 되는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "상용로그표에서 정수·소수 첫째 자리 4.1 행과 소수 둘째 자리 2 열의 교차 값을 읽는다.",
    "decisiveStep": "4.1 행과 2 열이 만나는 0.6149를 읽어내는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "상용로그",
      "l4": "상용로그표"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "상용로그표를 읽는 기초 문항으로 RPM_ONLY에 해당한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "상용로그"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "대입"
      ],
      "condition": []
    },
    "hold": "RPM_ONLY"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "questionType": "객관식",
    "score": 3,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-01",
    "subUnitKey": "H15-M1-01-EXPONENT",
    "conceptClusterKey": "H15-M1-01-EXP-EVAL",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-01-EXP-EVAL"
    ],
    "content": "$7^0 \\times 16^{\\frac{3}{4}} \\times \\left(\\frac{1}{3}\\right)^{-1}$의 값은? [3.0점]",
    "choices": [
      "$12$",
      "$16$",
      "$18$",
      "$20$",
      "$24$"
    ],
    "answer": "⑤",
    "solution": "$7^0 = 1$, $16^{\\frac{3}{4}} = (2^4)^{\\frac{3}{4}} = 2^3 = 8$, $\\left(\\frac{1}{3}\\right)^{-1} = 3$이므로\n\n\n$$7^0 \\times 16^{\\frac{3}{4}} \\times \\left(\\frac{1}{3}\\right)^{-1} = 1 \\times 8 \\times 3 = 24$$\n\n\n이다. 따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "0, 유리수, 음수 지수의 정의를 순서대로 적용하는 기초 계산 문항이다.",
    "level": "하",
    "primaryMethod": "0제곱, 유리수 지수, 음의 정수 지수의 정의를 각각 적용해 곱셈을 계산한다.",
    "decisiveStep": "16^(3/4)=8과 (1/3)^(-1)=3을 구해 1*8*3=24를 계산하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수의 확장",
      "l4": "지수식 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EXPONENT_LAW_APPLICATION",
      "templateKey": "TPL_EXPONENT_LAW_EVALUATION",
      "why": "확장된 지수법칙으로 세 거듭제곱의 곱을 계산하는 기초 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "지수"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "지수법칙"
      ],
      "condition": []
    },
    "hold": "",
    "problemTypeKey": "PT_EXPONENT_LAW_APPLICATION",
    "templateKey": "TPL_EXPONENT_LAW_EVALUATION"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "questionType": "객관식",
    "score": 3,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-02",
    "subUnitKey": "H15-M1-02-LOGARITHM",
    "conceptClusterKey": "H15-M1-02-EXP-LOG-DEF",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-EXP-LOG-DEF"
    ],
    "content": "다음 빈칸에 들어갈 것으로 옳은 것은? (단, $a > 0$, $a \\ne 1$, $N > 0$) [3.0점]\n\n\n$$\\begin{array}{rcl} a^x = N & \\Leftrightarrow & x = \\log_a N \\\\ 6^2 = 36 & \\Leftrightarrow & \\text{①} \\\\ \\text{②} & \\Leftrightarrow & 3 = \\log_4 64 \\\\ 3^{-2} = \\frac{1}{9} & \\Leftrightarrow & \\text{③} \\\\ \\text{④} & \\Leftrightarrow & -2 = \\log_{\\frac{1}{5}} 25 \\\\ 8^{\\frac{1}{3}} = 2 & \\Leftrightarrow & \\text{⑤} \\end{array}$$",
    "choices": [
      "$6 = \\log_2 36$",
      "$4^3 = 64$",
      "$-2 = \\log_3 9$",
      "$\\left(\\frac{1}{5}\\right)^2 = 25$",
      "$2 = \\log_{\\frac{1}{3}} 8$"
    ],
    "answer": "②",
    "solution": "로그의 정의 $a^x = N \\iff x = \\log_a N$에 따라 각 빈칸에 들어갈 올바른 식을 구하면\n\n\n* ① $2 = \\log_6 36$\n* ② $4^3 = 64$\n* ③ $-2 = \\log_3 \\frac{1}{9}$\n* ④ $\\left(\\frac{1}{5}\\right)^{-2} = 25$\n* ⑤ $\\frac{1}{3} = \\log_8 2$\n\n\n이므로 옳은 것은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그의 정의에서 밑·지수·진수의 위치를 정확히 대응시키는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "지수와 로그의 상호 변환 정의 a^x=N <=> x=log_a N을 각 행에 적용해 옳은 식을 찾는다.",
    "decisiveStep": "3 = log_4 64와 동치인 지수식 4^3 = 64를 확인하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 뜻",
      "l4": "로그의 정의"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "지수와 로그의 정의 변환을 확인하는 기초 문항으로 RPM_ONLY에 해당한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "지수",
        "로그"
      ],
      "goal": [
        "지수"
      ],
      "method": [
        "로그"
      ],
      "condition": []
    },
    "hold": "RPM_ONLY"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "questionType": "객관식",
    "score": 3,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "conceptClusterKey": "H15-M1-05-GENERAL-ANGLE",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_DEFINITION",
      "H15-M1-05-GENERAL-ANGLE"
    ],
    "content": "다음 중 제$1$사분면의 각은 모두 몇 개인가? [3.0점]\n\n\n$$750^\\circ, \\quad -950^\\circ, \\quad \\frac{11}{6}\\pi, \\quad -\\frac{3}{4}\\pi, \\quad -500^\\circ$$",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "①",
    "solution": "각 각을 $0^\\circ$ 이상 $360^\\circ$ 미만 또는 $0$ 이상 $2\\pi$ 미만의 일반각으로 나타내면\n\n\n* $750^\\circ = 360^\\circ \\times 2 + 30^\\circ$: 제$1$사분면 (○)\n* $-950^\\circ = 360^\\circ \\times (-3) + 130^\\circ$: 제$2$사분면 (×)\n* $\\frac{11}{6}\\pi$: 제$4$사분면 (×)\n* $-\\frac{3}{4}\\pi = -2\\pi + \\frac{5}{4}\\pi$: 제$3$사분면 (×)\n* $-500^\\circ = 360^\\circ \\times (-2) + 220^\\circ$: 제$3$사분면 (×)\n\n\n따라서 제$1$사분면의 각은 $1$개이고 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "육십분법과 호도법의 양·음 각 5개를 모두 일반각으로 변환해 사분면을 판정해야 한다.",
    "level": "하",
    "primaryMethod": "주어진 다섯 각을 [0, 360도) 또는 [0, 2pi) 범위의 동경으로 환산해 제1사분면에 속하는 각을 센다.",
    "decisiveStep": "음의 각 -950도, -3pi/4, -500도를 양의 일반각 130도, 5pi/4, 220도로 고쳐 사분면을 판정하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "일반각",
      "l4": "사분면의 각"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "육십분법과 호도법 각의 일반각을 구해 특정 사분면 각의 개수를 세는 문항으로 RPM_ONLY에 해당한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "각"
      ],
      "goal": [
        "개수"
      ],
      "method": [
        "사분면"
      ],
      "condition": []
    },
    "hold": "RPM_ONLY"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "questionType": "객관식",
    "score": 3,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-02",
    "subUnitKey": "H15-M1-02-LOGARITHM",
    "conceptClusterKey": "H15-M1-02-LOG-RADICAL-CALC",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-LOG-RADICAL-CALC"
    ],
    "content": "$\\log 2 + \\log 25000 - \\log 0.005 - \\sqrt{\\sqrt[3]{729}}$의 값은? [3.0점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "③",
    "solution": "상용로그의 성질과 거듭제곱근의 성질을 적용하면\n\n\n$$\\begin{aligned} \\log 2 + \\log 25000 - \\log 0.005 &= \\log \\frac{2 \\times 25000}{0.005} = \\log 10^7 = 7 \\\\ \\sqrt{\\sqrt[3]{729}} &= \\sqrt[6]{3^6} = 3 \\end{aligned}$$\n\n\n이므로 주어진 식의 값은 $7 - 3 = 4$이다. 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상용로그의 덧셈·뺄셈과 이중 근호의 간단한 거듭제곱 계산을 합산하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "상용로그 항들을 진수 곱·나눗셈 log(10^7)=7로 묶고 sqrt(cbrt(729))=3을 빼서 4를 구한다.",
    "decisiveStep": "(2*25000)/0.005 = 10^7과 729 = 3^6을 각각 계산하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "곱·몫·거듭제곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LOG_IDENTITY_OPERATIONS",
      "templateKey": "TPL_LOG_INTEGER_DIFFERENCE_PRODUCT",
      "why": "상용로그의 합·차 연산과 이중 거듭제곱근을 결합해 계산하는 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "상용로그",
        "거듭제곱근"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "로그",
        "지수법칙"
      ],
      "condition": []
    },
    "hold": "",
    "problemTypeKey": "PT_LOG_IDENTITY_OPERATIONS",
    "templateKey": "TPL_LOG_INTEGER_DIFFERENCE_PRODUCT"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "questionType": "객관식",
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONDITION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
    "conceptClusterKey": "H15-M1-03-GRAPH-PROP",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPONENTIAL_FUNCTION_GRAPH",
      "H15-M1-03-GRAPH-PROP"
    ],
    "content": "다음 중 함수 $y = 5^{-x} + 4$에 대한 설명으로 옳지 않은 것은? [4.0점]",
    "choices": [
      "그래프는 점 $(0, 5)$를 지난다.",
      "정의역은 실수 전체의 집합이다.",
      "$x$의 값이 증가하면 $y$의 값은 감소한다.",
      "그래프는 함수 $y = 5^x$의 그래프를 $x$축에 대하여 대칭이동한 후 $y$축의 방향으로 $4$만큼 평행이동한 것과 같다.",
      "그래프의 점근선은 직선 $y = 4$이다."
    ],
    "answer": "④",
    "solution": "$y = 5^{-x} + 4$는 $y = 5^x$의 그래프를 $y$축에 대하여 대칭이동한 후 $y$축의 방향으로 $4$만큼 평행이동한 것이다.\n\n\n따라서 $x$축 대칭이동이라고 설명한 ④가 옳지 않다. 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수함수의 기본 성질과 x축·y축 대칭이동의 차이를 구별하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "y=5^(-x)+4의 지나는 점, 정의역, 감소성, 점근선, 대칭이동 축을 판별한다.",
    "decisiveStep": "5^(-x)은 x축 대칭이 아니라 y축 대칭임을 구분하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 그래프",
      "l4": "평행이동·대칭이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
      "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT",
      "why": "지수함수의 그래프 성질과 대칭이동 축을 판별하는 기초 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "지수함수"
      ],
      "goal": [
        "대칭이동"
      ],
      "method": [
        "대칭이동",
        "평행이동"
      ],
      "condition": []
    },
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "questionType": "객관식",
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "conceptClusterKey": "H15-M1-05-QUAD-EVAL",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_RELATION",
      "H15-M1-05-QUAD-EVAL"
    ],
    "content": "각 $\\theta$는 제$2$사분면의 각이고 $\\cos\\theta = -\\frac{3}{5}$일 때, $\\sin\\theta + \\tan\\theta$의 값은? [4.0점]",
    "choices": [
      "$-\\frac{16}{15}$",
      "$-\\frac{4}{5}$",
      "$-\\frac{2}{3}$",
      "$-\\frac{8}{15}$",
      "$\\frac{8}{15}$"
    ],
    "answer": "④",
    "solution": "$\\theta$가 제$2$사분면의 각이므로 $\\sin\\theta > 0$, $\\tan\\theta < 0$이다.\n\n\n$\\sin\\theta = \\sqrt{1 - \\cos^2\\theta} = \\sqrt{1 - \\left(-\\frac{3}{5}\\right)^2} = \\frac{4}{5}$이고,\n\n\n$\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta} = \\frac{4/5}{-3/5} = -\\frac{4}{3}$이다.\n\n\n따라서 $\\sin\\theta + \\tan\\theta = \\frac{4}{5} - \\frac{4}{3} = -\\frac{8}{15}$이고 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "코사인 값과 사분면 조건에서 사인과 탄젠트를 각각 구해 분수 덧셈을 하는 기본 문항이다.",
    "level": "중",
    "primaryMethod": "제2사분면 부호와 삼각함수 제곱 합 항등식으로 sin theta=4/5, tan theta=-4/3을 구해 더한다.",
    "decisiveStep": "sin theta > 0, tan theta < 0 부호를 정확히 붙여 4/5 - 4/3 = -8/15를 계산하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 뜻",
      "l4": "삼각함수 값"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_QUADRANT_EVALUATION",
      "templateKey": "TPL_TRIG_SIGN_PYTHAGOREAN_RATIO",
      "why": "사분면과 코사인 값에서 사인·탄젠트의 합을 구하는 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각함수",
        "각"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "사분면",
        "삼각함수의상호관계"
      ],
      "condition": [
        "사분면"
      ]
    },
    "hold": "",
    "problemTypeKey": "PT_TRIG_QUADRANT_EVALUATION",
    "templateKey": "TPL_TRIG_SIGN_PYTHAGOREAN_RATIO"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "questionType": "객관식",
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-02",
    "subUnitKey": "H15-M1-02-EXPONENT_LOG_APPLICATION",
    "conceptClusterKey": "H15-M1-02-REAL-LIFE-LOG",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-EXPONENT_LOG_APPLICATION",
      "H15-M1-02-REAL-LIFE-LOG"
    ],
    "content": "어느 지역의 해저에서 일어난 지진의 규모를 $M$, 지진으로 발생하는 해일의 최고 높이를 $H,\\mathrm{m}$라고 하면 $$M = \\log H + 5.8$$ 인 관계가 성립한다고 한다. 해일의 최고 높이가 $25,\\mathrm{m}$일 때, 지진의 규모는? (단, $\\log 2 = 0.3$으로 계산한다.) [4.0점]",
    "choices": [
      "$6.4$",
      "$6.6$",
      "$6.8$",
      "$7.0$",
      "$7.2$"
    ],
    "answer": "⑤",
    "solution": "$H = 25$를 관계식에 대입하면\n\n\n$$M = \\log 25 + 5.8 = 2\\log 5 + 5.8 = 2(1 - \\log 2) + 5.8 = 2(1 - 0.3) + 5.8 = 1.4 + 5.8 = 7.2$$\n\n\n이다. 따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실생활 식에 대입한 뒤 log 25를 log 2로 변환해 계산하는 기본 문항이다.",
    "level": "중",
    "primaryMethod": "관계식에 H=25를 대입하고 log 25 = 2(1 - log 2) = 1.4를 이용해 규모 M=7.2를 구한다.",
    "decisiveStep": "log 25 = 2 log 5 = 2(1 - 0.3) = 1.4로 계산하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "상용로그",
      "l4": "실생활 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "지진 규모 관계식에 해일 높이를 대입해 상용로그로 계산하는 문항으로 RPM_ONLY에 해당한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "상용로그"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "대입",
        "로그"
      ],
      "condition": []
    },
    "hold": "RPM_ONLY"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "questionType": "객관식",
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "H15-M1-04-MONOTONE-EXTREMUM",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
      "H15-M1-04-MONOTONE-EXTREMUM"
    ],
    "content": "정의역이 $\\{x \\mid -1 \\le x \\le 11\\}$일 때, $y = \\log_2(2x + 10) + 3$의 최댓값을 $a$, 최솟값을 $b$라 하자. $a + b$의 값은? [4.0점]",
    "choices": [
      "$12$",
      "$14$",
      "$16$",
      "$18$",
      "$20$"
    ],
    "answer": "②",
    "solution": "밑이 $2 > 1$이고 진수 $2x + 10$은 증가함수이므로 주어진 함수는 증가함수이다.\n\n\n* $x = 11$일 때 최댓값 $a = \\log_2 32 + 3 = 5 + 3 = 8$\n* $x = -1$일 때 최솟값 $b = \\log_2 8 + 3 = 3 + 3 = 6$\n\n\n따라서 $a + b = 8 + 6 = 14$이고 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단조증가 로그함수의 양 끝점 대입만으로 최대·최소가 바로 구해지는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "밑 2>1인 증가 로그함수의 양 끝점 x=11, x=-1에서 최댓값 a=8, 최솟값 b=6을 구해 더한다.",
    "decisiveStep": "양 끝점 대입으로 a=8, b=6을 구해 합 14를 계산하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 활용",
      "l4": "최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_EXTREMUM",
      "templateKey": "TPL_FUNCTION_EXTREMUM_INTERVAL_ENDPOINT",
      "why": "닫힌구간에서 증가하는 로그함수의 최대·최소 합을 구하는 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RANGE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "로그함수",
        "정의역"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "대입"
      ],
      "condition": [
        "닫힌구간"
      ]
    },
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_EXTREMUM",
    "templateKey": "TPL_FUNCTION_EXTREMUM_INTERVAL_ENDPOINT"
  },
  {
    "id": 13,
    "sourceQid": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "questionType": "객관식",
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
    "conceptClusterKey": "H15-M1-03-EXP-EQ-SUB",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
      "H15-M1-03-EXP-EQ-SUB"
    ],
    "content": "방정식 $4^x - 2^{x+2} - 5 = 0$을 만족시키는 실수 $x$의 값은? [4.0점]",
    "choices": [
      "$2$",
      "$\\log_2 5$",
      "$\\log_2 6$",
      "$3$",
      "$\\log_2 10$"
    ],
    "answer": "②",
    "solution": "$t = 2^x$ ($t > 0$)이라 치환하면 주어진 방정식은\n\n\n$$t^2 - 4t - 5 = 0 \\implies (t - 5)(t + 1) = 0$$\n\n\n이다. $t > 0$이므로 $t = 5$, 즉 $2^x = 5$에서 $x = \\log_2 5$이다. 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "2^x 치환 후 인수분해와 양수 조건 판별을 거치는 기본 지수방정식 문항이다.",
    "level": "중",
    "primaryMethod": "t=2^x>0으로 치환해 이차방정식 t^2-4t-5=0의 양수 근 t=5에서 x=log_2 5를 구한다.",
    "decisiveStep": "t>0 조건으로 t=-1을 제외하고 2^x=5에서 x=log_2 5를 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수방정식",
      "l4": "치환"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EXPONENTIAL_EQUATION_SUBSTITUTION",
      "templateKey": "TPL_NESTED_EXPONENTIAL_ROOT_COUNT",
      "why": "지수방정식을 치환해 이차방정식의 양수 근을 구하는 표준 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "지수방정식"
      ],
      "goal": [
        "실근"
      ],
      "method": [
        "치환",
        "인수분해"
      ],
      "condition": [
        "실수"
      ]
    },
    "hold": "",
    "problemTypeKey": "PT_EXPONENTIAL_EQUATION_SUBSTITUTION",
    "templateKey": "TPL_NESTED_EXPONENTIAL_ROOT_COUNT"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "questionType": "객관식",
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "conceptClusterKey": "H15-M1-05-SECTOR-AREA",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_DEFINITION",
      "H15-M1-05-SECTOR-AREA"
    ],
    "content": "중심이 $\\mathrm{O}$로 같고 중심각의 크기가 $\\frac{3}{5}\\pi$인 두 부채꼴 $\\mathrm{OAB, OCD}$의 반지름의 길이가 각각 $5,\\mathrm{cm}, 10,\\mathrm{cm}$이며 작은 부채꼴은 큰 부채꼴에 포함된다. 큰 부채꼴 $\\mathrm{OCD}$에서 작은 부채꼴 $\\mathrm{OAB}$를 제외한 부분의 넓이는? [4.0점]",
    "choices": [
      "$45\\pi$",
      "$\\frac{75}{2}\\pi$",
      "$30\\pi$",
      "$\\frac{45}{2}\\pi$",
      "$15\\pi$"
    ],
    "answer": "④",
    "solution": "중심각이 $\\theta = \\frac{3}{5}\\pi$인 두 부채꼴의 넓이의 차는\n\n\n$$\\frac{1}{2} \\cdot 10^2 \\cdot \\frac{3}{5}\\pi - \\frac{1}{2} \\cdot 5^2 \\cdot \\frac{3}{5}\\pi = \\frac{1}{2}(100 - 25)\\cdot\\frac{3}{5}\\pi = \\frac{45}{2}\\pi$$\n\n\n이다. 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "호도법 부채꼴 넓이 공식을 두 번 적용해 차를 구하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "부채꼴 넓이 공식 S = 1/2 r^2 theta를 두 반지름 10, 5에 적용해 차를 구한다.",
    "decisiveStep": "1/2 (10^2 - 5^2) * (3pi/5) = 45pi/2를 계산하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "호도법",
      "l4": "부채꼴의 호와 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_RADIAN_SECTOR_GEOMETRY",
      "templateKey": "TPL_SECTOR_RADIUS_FROM_AREA_ARC",
      "why": "동심 부채꼴 두 개의 넓이 차를 구하는 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "부채꼴",
        "각"
      ],
      "goal": [
        "넓이"
      ],
      "method": [
        "넓이"
      ],
      "condition": []
    },
    "hold": "",
    "problemTypeKey": "PT_RADIAN_SECTOR_GEOMETRY",
    "templateKey": "TPL_RADIAN_SECTOR_GEOMETRY_FORMULA"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "questionType": "객관식",
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "conceptClusterKey": "H15-M1-05-SIN-COS-ALG",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_RELATION",
      "H15-M1-05-SIN-COS-ALG"
    ],
    "content": "$\\sin\\theta + \\cos\\theta = \\frac{1}{4}$일 때, $\\sin\\theta - \\cos\\theta$의 값은? (단, $\\sin\\theta > \\cos\\theta$) [4.0점]",
    "choices": [
      "$-\\frac{\\sqrt{31}}{4}$",
      "$-\\frac{7}{8}$",
      "$0$",
      "$\\frac{7}{8}$",
      "$\\frac{\\sqrt{31}}{4}$"
    ],
    "answer": "⑤",
    "solution": "주어진 식의 양변을 제곱하면\n\n\n$$\\sin^2\\theta + 2\\sin\\theta\\cos\\theta + \\cos^2\\theta = \\frac{1}{16} \\implies 1 + 2\\sin\\theta\\cos\\theta = \\frac{1}{16} \\implies 2\\sin\\theta\\cos\\theta = -\\frac{15}{16}$$\n\n\n이다. 따라서\n\n\n$$(\\sin\\theta - \\cos\\theta)^2 = 1 - 2\\sin\\theta\\cos\\theta = 1 - \\left(-\\frac{15}{16}\\right) = \\frac{31}{16}$$\n\n\n이고 $\\sin\\theta > \\cos\\theta$이므로 $\\sin\\theta - \\cos\\theta = \\frac{\\sqrt{31}}{4}$이다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱 항등식과 부호 조건을 적용해 사인과 코사인의 차를 구하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "(sin+cos)^2=1+2sin*cos에서 2sin*cos=-15/16을 구하고 (sin-cos)^2=31/16의 양수 제곱근을 택한다.",
    "decisiveStep": "sin theta > cos theta 조건으로 양의 제곱근 sqrt(31)/4를 선택하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 관계",
      "l4": "삼각함수 식의 값"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "sin+cos 값에서 대칭식 변형으로 sin-cos 값을 구하는 문항으로 RPM_ONLY에 해당한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각함수"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "곱셈공식",
        "삼각함수의상호관계"
      ],
      "condition": [
        "부등식"
      ]
    },
    "hold": "RPM_ONLY"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "questionType": "객관식",
    "score": 5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
    "conceptClusterKey": "H15-M1-03-BASE-COMPARE",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPONENTIAL_FUNCTION_GRAPH",
      "H15-M1-03-BASE-COMPARE"
    ],
    "content": "양수 $a$에 대하여 함수 $y = \\left(\\frac{1}{a}\\right)^x$의 그래프가 직선 $x = 1$과 만나는 점의 $y$좌표가 다음과 같을 때, $a$의 값이 가장 큰 것은? [5.0점]",
    "choices": [
      "$\\frac{1}{4}$",
      "$\\frac{1}{2}$",
      "$1$",
      "$\\frac{5}{2}$",
      "$3$"
    ],
    "answer": "①",
    "solution": "$x = 1$일 때 함숫값은 $y = \\frac{1}{a}$이다.\n\n\n$a > 0$이므로 $\\frac{1}{a}$의 값이 가장 작을수록 $a$의 값이 가장 크다.\n\n\n보기 중 가장 작은 값은 ①의 $\\frac{1}{4}$ (이때 $a = 4$)이므로 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑이 1/a인 지수함수의 x=1 함숫값과 a의 반비례 관계를 이해하면 바로 풀리는 문항이다.",
    "level": "중",
    "primaryMethod": "x=1에서의 함숫값 1/a가 작을수록 밑 a가 커짐을 이용해 가장 작은 함숫값을 고른다.",
    "decisiveStep": "y=1/a의 역수 관계로 최소 y좌표 1/4가 최대 a=4임을 판별하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 그래프",
      "l4": "밑에 따른 그래프 변화"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
      "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT",
      "why": "x=1에서의 함숫값으로 지수함수의 밑 크기를 비교하는 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "지수함수"
      ],
      "goal": [
        "최댓값"
      ],
      "method": [
        "대입",
        "대소비교"
      ],
      "condition": [
        "양수"
      ]
    },
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "questionType": "객관식",
    "score": 5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
    "conceptClusterKey": "H15-M1-03-ABS-EXP-RANGE",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
      "H15-M1-03-ABS-EXP-RANGE"
    ],
    "content": "함수 $y = 4^{|x-3|} + 6$의 그래프와 직선 $y = k$가 만나지 않을 때, 실수 $k$의 값의 범위로 옳은 것은? [5.0점]",
    "choices": [
      "$k < 6$",
      "$k \\le 6$",
      "$k = 6$",
      "$k \\le 7$",
      "$k < 7$"
    ],
    "answer": "⑤",
    "solution": "모든 실수 $x$에 대하여 $|x - 3| \\ge 0$이므로 $4^{|x-3|} \\ge 4^0 = 1$이다.\n\n\n따라서 $y = 4^{|x-3|} + 6 \\ge 7$이며 $x = 3$일 때 최솟값 $7$을 갖고 치역은 ${y \\mid y \\ge 7}$이다.\n\n\n직선 $y = k$가 그래프와 만나지 않으려면 $k < 7$이어야 한다. 따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값 지수함수의 최솟값 7을 구하고 경계 등호 포함 여부를 정확히 판정해야 한다.",
    "level": "중",
    "primaryMethod": "|x-3|>=0에서 y=4^|x-3|+6의 치역이 y>=7임을 구해 y=k와 만나지 않을 조건 k<7을 찾는다.",
    "decisiveStep": "최솟값 y=7을 포함하므로 만나지 않을 조건에서 등호를 제외한 k<7을 고르는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 그래프",
      "l4": "절댓값 그래프와 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
      "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
      "why": "절댓값이 포함된 지수함수의 치역을 구해 수평선과 만나지 않을 조건을 찾는 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "지수함수"
      ],
      "goal": [
        "범위"
      ],
      "method": [
        "최솟값"
      ],
      "condition": [
        "실수"
      ]
    },
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "questionType": "객관식",
    "score": 5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONDITION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-02",
    "subUnitKey": "H15-M1-02-LOGARITHM",
    "conceptClusterKey": "H15-M1-02-LOG-FUNC-EQ",
    "category": "로그함수",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-LOG-FUNC-EQ"
    ],
    "content": "함수 $f(x) = \\log_5 x$에서 다음 중 옳지 않은 것은? (단, $a > 0, b > 0$) [5.0점]",
    "choices": [
      "$f(5^a) = a$",
      "$f(ab) = f(a) + f(b)$",
      "$f(a + b) = f(a)f(b)$",
      "$f\\left(\\frac{1}{a^3}\\right) = -3f(a)$",
      "$f\\left(\\frac{a}{5}\\right) = f(a) - 1$"
    ],
    "answer": "③",
    "solution": "로그의 성질에 의하여\n\n\n* ① $f(5^a) = \\log_5 5^a = a$ (참)\n* ② $f(ab) = \\log_5(ab) = \\log_5 a + \\log_5 b = f(a) + f(b)$ (참)\n* ③ $f(a + b) = \\log_5(a + b)$는 일반적으로 $\\log_5 a \\cdot \\log_5 b = f(a)f(b)$와 같지 않다. (거짓)\n* ④ $f\\left(\\frac{1}{a^3}\\right) = \\log_5 a^{-3} = -3\\log_5 a = -3f(a)$ (참)\n* ⑤ $f\\left(\\frac{a}{5}\\right) = \\log_5 a - \\log_5 5 = f(a) - 1$ (참)\n\n\n따라서 옳지 않은 것은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그의 기본 연산 성질을 함수 기호로 표현해 옳고 그름을 판별하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "로그함수의 성질 f(ab)=f(a)+f(b), f(a^k)=k f(a)를 각 선지에 대입해 잘못된 항등식을 고른다.",
    "decisiveStep": "f(a+b)=f(a)f(b)가 로그의 성질에 어긋남을 판별하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 성질",
      "l4": "함수 방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LOG_IDENTITY_OPERATIONS",
      "templateKey": "TPL_LOG_INTEGER_DIFFERENCE_PRODUCT",
      "why": "로그함수의 함수 방정식 성질 중 거짓인 것을 고르는 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "로그함수"
      ],
      "goal": [
        "성질"
      ],
      "method": [
        "로그"
      ],
      "condition": [
        "양수"
      ]
    },
    "hold": "",
    "problemTypeKey": "PT_LOG_IDENTITY_OPERATIONS",
    "templateKey": "TPL_LOG_INTEGER_DIFFERENCE_PRODUCT"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "questionType": "객관식",
    "score": 5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-02",
    "subUnitKey": "H15-M1-02-EXPONENT_LOG_APPLICATION",
    "conceptClusterKey": "H15-M1-02-LINE-YINT",
    "category": "로그함수",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-EXPONENT_LOG_APPLICATION",
      "H15-M1-02-LINE-YINT"
    ],
    "content": "두 상수 $a, b$ ($1 < a < b$)에 대하여 좌표평면 위의 두 점 $(a, \\log_2 a)$, $(b, \\log_2 b)$를 지나는 직선의 $y$절편과 두 점 $(a, \\log_8 a)$, $(b, \\log_8 b)$를 지나는 직선의 $y$절편이 같다. 함수 $f(x) = a^{bx} + b^{ax}$에 대하여 $f(1) = 32$일 때, $f(2)$의 값을 구하는 과정에서 옳지 않은 것은? [5.0점]\n\n\n두 점 $(a, \\log_2 a)$, $(b, \\log_2 b)$를 지나는 직선의 방정식은 $$y = \\frac{\\log_2 b - \\log_2 a}{b - a}(x - a) + \\log_2 a$$ 이므로 이 직선의 $y$절편은 ①이다.\n\n\n두 점 $(a, \\log_8 a)$, $(b, \\log_8 b)$를 지나는 직선의 방정식은 $$y = \\frac{\\log_8 b - \\log_8 a}{b - a}(x - a) + \\log_8 a$$ 이므로 이 직선의 $y$절편은 $-\\frac{a(\\log_8 b - \\log_8 a)}{b - a} + \\log_8 a$, 즉 ②이다.\n\n\n①과 ②가 같으므로 $$\\frac{2}{3}\\log_2 a = \\frac{2}{3}\\cdot\\frac{a(\\log_2 b - \\log_2 a)}{b - a}$$ $$(b - a)\\log_2 a = a\\log_2 \\frac{b}{a} \\implies a^{b-a} = \\frac{b^a}{a^a}$$ 이 식을 정리하면 ③이다.\n\n\n한편, $f(x) = a^{bx} + b^{ax}$이고 $f(1) = 32$이므로 $a^b + b^a = 32$이다. 이 식에 ③을 대입하면 $a^b + a^b = 32$, $a^b = 16$이므로 $b^a = \\text{④}$이고, 따라서 $f(2) = \\text{⑤}$이다.",
    "choices": [
      "$-\\frac{a(\\log_2 b - \\log_2 a)}{b - a} + \\log_2 a$",
      "$-\\frac{1}{3}\\cdot\\frac{a(\\log_2 b - \\log_2 a)}{b - a} + \\frac{1}{3}\\log_2 a$",
      "$a^b = b^a$",
      "$10$",
      "$512$"
    ],
    "answer": "④",
    "solution": "① 두 점 $(a, \\log_2 a), (b, \\log_2 b)$를 지나는 직선의 $y$절편은 $x = 0$을 대입해 $-\\frac{a(\\log_2 b - \\log_2 a)}{b - a} + \\log_2 a$이다. (참)\n\n\n② $\\log_8 x = \\frac{1}{3}\\log_2 x$이므로 $y$절편은 $-\\frac{1}{3}\\cdot\\frac{a(\\log_2 b - \\log_2 a)}{b - a} + \\frac{1}{3}\\log_2 a$이다. (참)\n\n\n③ $a^{b-a} = \\frac{b^a}{a^a}$의 양변에 $a^a$을 곱하면 $a^b = b^a$이다. (참)\n\n\n④ $a^b = b^a = 16$이므로 ④에 들어갈 수는 $16$이다. 따라서 $10$은 옳지 않다.\n\n\n⑤ $f(2) = a^{2b} + b^{2a} = (a^b)^2 + (b^a)^2 = 16^2 + 16^2 = 512$이다. (참)\n\n\n따라서 옳지 않은 것은 ④이다. 조건은 예를 들어 $a=2$, $b=4$에서 성립한다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그 밑변환과 직선의 y절편 추론 과정을 따라가며 틀린 빈칸을 찾아야 하는 중상 난도 문항이다.",
    "level": "상",
    "primaryMethod": "두 로그 직선의 y절편 등식을 정리해 a^b=b^a를 유도하고 f(1)=30에서 f(2)=450을 구하는 빈칸을 검증한다.",
    "decisiveStep": "a^b=b^a이고 a^b=15이므로 b^a=15임을 확인해 ④의 10이 오답임을 가려내는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 활용",
      "l4": "직선과 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "두 로그 직선의 y절편 일치 조건을 따라 빈칸 추론 오류를 찾는 문항으로 RPM_ONLY에 해당한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "로그함수",
        "직선"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "밑변환",
        "대입"
      ],
      "condition": [
        "상수"
      ]
    },
    "hold": "RPM_ONLY"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "questionType": "객관식",
    "score": 5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
    "conceptClusterKey": "H15-M1-03-Q2-INTERSECT",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
      "H15-M1-03-Q2-INTERSECT"
    ],
    "content": "두 함수 $y = 3^{x+2} - 2$, $y = 2^{x+1} + n$의 그래프가 제$2$사분면에서 만나도록 하는 모든 정수 $n$의 개수는? (단, $x$축, $y$축 위의 점은 포함하지 않는다.) [5.0점]",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "①",
    "solution": "$y_1 = 3^{x+2} - 2$, $y_2 = 2^{x+1} + n$이라 두자. $x < 0$에서 $3^{x+2} - 2 > 0$인 범위는 $x > \\log_3 2 - 2$이다.\n\n\n$x_0=\\log_3 2-2$라 하자. $x_0<x_1<x_2\\le0$ 및 $d=x_2-x_1$에 대해 $3^{x_1+2}>2\\ge2^{x_1+1}$이고 $3^d-1>2^d-1$이다. 따라서 $h(x)=3^{x+2}-2-2^{x+1}$의 증가량은 $3^{x_1+2}(3^d-1)-2^{x_1+1}(2^d-1)>0$이다. $h$가 연속이고 증가하므로 두 그래프가 제$2$사분면($x < 0, y > 0$)에서 만나려면 $x = 0$에서 $y_2(0) < y_1(0)$이어야 하고, $y_1(x_0) = 0$인 $x_0 = \\log_3 2 - 2$에서 $y_2(x_0) > 0$이어야 한다.\n\n\n1. $x = 0$: $2 + n < 9 - 2 = 7 \\implies n < 5$\n2. $x = x_0$: $2^{\\log_3 2 - 1} + n > 0$. 여기서 $0 < \\log_3 2 < 1$이므로 $\\frac{1}{2} < 2^{\\log_3 2 - 1} < 1$이고, 따라서 정수 $n \\ge 0$이다.\n\n\n$0 \\le n < 5$인 정수 $n$은 $0, 1, 2, 3, 4$의 $5$개이다. 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "y절편 조건뿐 아니라 x절편 x_0에서의 무리수 함숫값 범위를 평가해 하한 정수를 결정해야 한다.",
    "level": "상",
    "primaryMethod": "y절편 대소 조건 y_2(0)<y_1(0)과 x절편 x_0에서의 부호 조건 y_2(x_0)>0을 연립해 정수 n의 개수를 센다.",
    "decisiveStep": "1/2 < 2^(log_3 2 - 1) < 1임을 평가해 n >= 0 조건을 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 그래프",
      "l4": "교점의 위치"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
      "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
      "why": "두 지수함수가 제2사분면에서 만날 정수 매개변수 개수를 구하는 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "지수함수"
      ],
      "goal": [
        "개수"
      ],
      "method": [
        "사잇값정리",
        "대소비교"
      ],
      "condition": [
        "정수",
        "사분면"
      ]
    },
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "questionType": "객관식",
    "score": 5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONDITION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "H15-M1-04-LOG-INEQ-COMP",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
      "H15-M1-04-LOG-INEQ-COMP"
    ],
    "content": "실수 $a, b$에 대하여 $1 < a < b < 2$일 때, <보기>에서 옳은 것만을 있는 대로 고른 것은? [5.0점]\n\n\n<보기> ㄱ. $\\log_a b > 1$ ㄴ. $0 < \\log_{a-1}(b - 1) < 1$ ㄷ. $\\log_{a-1} a > \\log_{b-1} b$",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "⑤",
    "solution": "$1 < a < b < 2$에서 $0 < a - 1 < b - 1 < 1$이다.\n\n\n* ㄱ. 밑 $a > 1$이고 $b > a$이므로 $\\log_a b > \\log_a a = 1$이다. (참)\n* ㄴ. 밑 $a - 1$이 $0 < a - 1 < 1$이고 $0 < a - 1 < b - 1 < 1$이므로 $\\log_{a-1} 1 < \\log_{a-1}(b - 1) < \\log_{a-1}(a - 1)$, 즉 $0 < \\log_{a-1}(b - 1) < 1$이다. (참)\n* ㄷ. $\\log_{a-1} a < 0$, $\\log_{b-1} b < 0$이고, $0 < a - 1 < b - 1 < 1$에서 $|\\ln(a - 1)| > |\\ln(b - 1)|$이며 $0 < \\ln a < \\ln b$이므로\n\n\n$$|\\log_{a-1} a| = \\frac{\\ln a}{|\\ln(a - 1)|} < \\frac{\\ln b}{|\\ln(b - 1)|} = |\\log_{b-1} b|$$\n\n\n이다. 음수의 대소는 절댓값이 작을수록 크므로 $\\log_{a-1} a > \\log_{b-1} b$이다. (참)\n\n\n따라서 옳은 것은 ㄱ, ㄴ, ㄷ이고 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑과 진수가 모두 변하는 음수 로그의 대소 비교를 절댓값·부호 분석으로 판정해야 하는 상 난도 문항이다.",
    "level": "상",
    "primaryMethod": "1<a<b<2에서 0<a-1<b-1<1임을 이용해 밑이 1보다 큰 경우와 0,1 사이인 경우의 대소를 비교한다.",
    "decisiveStep": "음수 로그 log_{a-1} a와 log_{b-1} b의 절댓값 분수 비교로 대소를 판별하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 그래프",
      "l4": "대소 비교"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "1<a<b<2 범위에서 로그 대소 관계를 판별하는 문항으로 RPM_ONLY에 해당한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RANGE"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "given": [
        "로그",
        "실수"
      ],
      "goal": [
        "대소비교"
      ],
      "method": [
        "대소비교",
        "밑변환"
      ],
      "condition": [
        "부등식"
      ]
    },
    "hold": "RPM_ONLY"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "questionType": "서답형",
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "H15-M1-04-NESTED-LOG-INEQ",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
      "H15-M1-04-NESTED-LOG-INEQ"
    ],
    "content": "<서술형 1> 부등식 $\\log_{25}(\\log_2 x - 1) \\le \\frac{1}{2}$을 만족시키는 정수 $x$의 개수를 구하는 과정을 서술하시오. [4.0점]",
    "choices": [],
    "answer": "$62$",
    "solution": "로그의 진수 조건에 의하여\n\n\n$$\\log_2 x - 1 > 0 \\implies \\log_2 x > 1 \\implies x > 2$$\n\n\n이다. 밑 $25 > 1$이므로 주어진 부등식은\n\n\n$$\\log_2 x - 1 \\le 25^{\\frac{1}{2}} = 5 \\implies \\log_2 x \\le 6 \\implies x \\le 2^6 = 64$$\n\n\n이다. 따라서 $2 < x \\le 64$를 만족시키는 정수 $x$는 $3, 4, \\dots, 64$로 모두 $64 - 3 + 1 = 62$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이중 로그부등식에서 진수 조건과 부등식을 차례로 풀어 정수 개수를 구하는 기본 서술형이다.",
    "level": "중",
    "primaryMethod": "진수 조건 log_2 x - 1 > 0과 부등식 log_2 x - 1 <= 5를 연립해 2 < x <= 64의 정수 개수를 구한다.",
    "decisiveStep": "바깥 로그의 진수 조건 x>2를 놓치지 않고 2 < x <= 64의 정수를 세는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그부등식",
      "l4": "연립 로그부등식"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "중첩 로그부등식의 정수 해 개수를 구하는 서술형으로 RPM_ONLY에 해당한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER",
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "로그부등식"
      ],
      "goal": [
        "개수"
      ],
      "method": [
        "로그부등식"
      ],
      "condition": [
        "진수조건",
        "정수"
      ]
    },
    "hold": "RPM_ONLY"
  },
  {
    "id": 23,
    "sourceQid": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "questionType": "서답형",
    "score": 5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "H15-M1-04-QUAD-MAX",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
      "H15-M1-04-QUAD-MAX"
    ],
    "content": "<서술형 2> 함수 $y = \\log_2(x - 3) + \\log_2(11 - x)$의 최댓값을 구하는 과정을 서술하시오. [5.0점]",
    "choices": [],
    "answer": "$4$",
    "solution": "로그의 진수 조건에 의하여 $x - 3 > 0$, $11 - x > 0$이므로 $3 < x < 11$이다.\n\n\n로그의 성질에 의하여\n\n\n$$y = \\log_2{(x - 3)(11 - x)} = \\log_2{-(x - 7)^2 + 16}$$\n\n\n이다. $3 < x < 11$에서 진수 $-(x - 7)^2 + 16$은 $x = 7$일 때 최댓값 $16$을 갖고, 밑 $2 > 1$이므로 $y$의 최댓값은\n\n\n$$\\log_2 16 = \\log_2 2^4 = 4$$\n\n\n이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "진수 조건 확인 후 이차함수의 완전제곱식 변형으로 최댓값을 구하는 기본 서술형이다.",
    "level": "중",
    "primaryMethod": "진수 조건 3<x<11을 구하고 두 로그를 합쳐 이차식 -(x-7)^2+16의 최댓값 16에서 log_2 16=4를 구한다.",
    "decisiveStep": "정의역 (3, 11)에 꼭짓점 x=7이 포함됨을 확인해 최댓값 4를 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 활용",
      "l4": "최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_EXTREMUM",
      "templateKey": "TPL_FUNCTION_EXTREMUM_INTERVAL_ENDPOINT",
      "why": "두 로그의 합을 이차식 진수로 합쳐 최댓값을 구하는 서술형이다."
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_FUNCTION"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "로그함수"
      ],
      "goal": [
        "최댓값"
      ],
      "method": [
        "완전제곱식",
        "로그"
      ],
      "condition": [
        "진수조건"
      ]
    },
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_EXTREMUM",
    "templateKey": "TPL_FUNCTION_EXTREMUM_INTERVAL_ENDPOINT"
  },
  {
    "id": 24,
    "sourceQid": "24",
    "displayNo": "24",
    "sourceOrdinal": 24,
    "questionType": "서답형",
    "score": 5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
    "conceptClusterKey": "H15-M1-03-INV-TRI-AREA",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
      "H15-M1-03-INV-TRI-AREA"
    ],
    "content": "<서술형 3> 양의 실수 $a, b$에 대하여 함수 $y = a^x - b$의 그래프가 기울기가 $-1$인 직선과 만나는 점을 $\\mathrm{Q}(2, 22)$라 하자. 점 $\\mathrm{P}$는 $y = a^x - b$의 역함수의 그래프와 이 직선의 교점이고, 점 $\\mathrm{P}$를 지나며 $x$축에 평행한 직선이 함수 $y = a^x - b$의 그래프와 만나는 점을 $\\mathrm{R}$이라 하자. 삼각형 $\\mathrm{PQR}$의 넓이가 $210$일 때, $y = a^x - b$의 역함수와 $a + b$의 값을 구하는 과정을 서술하시오. [5.0점]",
    "choices": [],
    "answer": "역함수: $y = \\log_5(x + 3)$; $a + b = 8$",
    "solution": "$\\mathrm{Q}(2,22)$를 대입하면 $a^2=22+b>22$라서 $a>1$이다. 두 그래프는 증가함수이고 직선의 기울기는 $-1$이므로 각각 직선과 한 점에서만 만난다.\n두 곡선 $y = a^x - b$와 그 역함수는 직선 $y = x$에 대하여 대칭이고, 두 점 $\\mathrm{P, Q}$가 지나는 직선의 기울기가 $-1$이므로 $\\mathrm{P}$와 $\\mathrm{Q}(2, 22)$는 직선 $y = x$에 대하여 대칭이다.\n\n\n따라서 $\\mathrm{P}(22, 2)$이다. 점 $\\mathrm{R}$은 $y$좌표가 $2$이므로 $\\mathrm{R}(r, 2)$ ($r < 2$)라 두면 삼각형 $\\mathrm{PQR}$의 넓이는\n\n\n$$\\frac{1}{2}(22 - r)(22 - 2) = 10(22 - r) = 210 \\implies 22 - r = 21 \\implies r = 1$$\n\n\n이다. 즉 $\\mathrm{R}(1, 2)$이고, 두 점 $\\mathrm{R}(1, 2)$, $\\mathrm{Q}(2, 22)$가 $y = a^x - b$ 위의 점이므로\n\n\n$$a - b = 2, \\qquad a^2 - b = 22$$\n\n\n이다. 두 식을 빼면 $a^2 - a = 20 \\implies (a - 5)(a + 4) = 0$이고 $a > 0$이므로 $a = 5$, $b = 3$이다.\n\n\n따라서 $a + b = 8$이고, $y = 5^x - 3$의 역함수는 $y = \\log_5(x + 3)$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기울기 -1 직선과 역함수 그래프의 y=x 대칭성을 포착해 점 P, R 좌표를 연달아 결정해야 하는 상 난도 서술형이다.",
    "level": "상",
    "primaryMethod": "기울기 -1 직선 위 역함수 대칭점 P(22,2)를 구하고 넓이 210에서 R(1,2)를 찾아 a=5, b=3을 결정한다.",
    "decisiveStep": "Q(2,22)의 y=x 대칭점 P(22,2)를 찾고 넓이 식으로 R(1,2)를 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수와 역함수",
      "l4": "그래프와 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "지수함수와 역함수의 직선 대칭성 및 삼각형 넓이로 미지 계수를 구하는 서술형으로 RPM_ONLY에 해당한다."
    },
    "crossConceptKeys": [
      "CC_INVERSE_FUNCTION"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "지수함수",
        "역함수",
        "삼각형"
      ],
      "goal": [
        "역함수",
        "합"
      ],
      "method": [
        "대칭성",
        "넓이",
        "연립방정식"
      ],
      "condition": [
        "양수"
      ]
    },
    "hold": "RPM_ONLY"
  },
  {
    "id": 25,
    "sourceQid": "25",
    "displayNo": "25",
    "sourceOrdinal": 25,
    "questionType": "서답형",
    "score": 6,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
    "conceptClusterKey": "H15-M1-03-QUAD-AREA-EXP-LOG",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
      "H15-M1-03-QUAD-AREA-EXP-LOG"
    ],
    "content": "<서술형 4> 두 상수 $a, k$에 대하여 직선 $x = k$가 두 곡선 $y = 2^{x-5} + 1$, $y = \\log_2(x - a)$와 만나는 점을 각각 $\\mathrm{A, B}$라 하자. $\\overline{\\mathrm{AB}} = 14$이고 점 $\\mathrm{A}$가 점 $\\mathrm{B}$보다 위쪽에 있을 때, 점 $\\mathrm{B}$를 지나고 기울기가 $-1$인 직선이 곡선 $y = 2^{x-5} + 1$과 만나는 점을 $\\mathrm{C}$라 하자. $\\overline{\\mathrm{BC}} = 2\\sqrt{2}$일 때 점 $\\mathrm{C}$의 좌표를 $k$와 관련된 식으로 표현하시오. 또한 곡선 $y = \\log_2(x - a)$가 $x$축과 만나는 점 $\\mathrm{D}$에 대하여 사각형 $\\mathrm{ACDB}$의 넓이를 구하는 과정을 서술하시오. (단, $0 < a < k$) [6.0점]",
    "choices": [],
    "answer": "$\\mathrm{C}(k - 2, 2^{k-5} - 11)$; 넓이 $24$",
    "solution": "$\\mathrm{A}(k, 2^{k-5} + 1)$이고 $\\overline{\\mathrm{AB}} = 14$이므로 $\\mathrm{B}(k, 2^{k-5} - 13)$이다.\n\n\n$x\\ge k$에서는 직선의 높이가 점 $\\mathrm{B}$의 높이 이하이고 지수함수의 높이는 점 $\\mathrm{A}$ 이상이므로 교점이 없다. 점 $\\mathrm{C}$는 점 $\\mathrm{B}$를 지나고 기울기가 $-1$인 직선 위에서 $\\overline{\\mathrm{BC}} = 2\\sqrt{2}$만큼 왼쪽 위에 있으므로\n\n\n$$\\mathrm{C}(k - 2, (2^{k-5} - 13) + 2) = \\mathrm{C}(k - 2, 2^{k-5} - 11)$$\n\n\n이다. 점 $\\mathrm{C}$가 곡선 $y = 2^{x-5} + 1$ 위의 점이므로\n\n\n$$2^{k-7} + 1 = 2^{k-5} - 11 \\implies 3 \\cdot 2^{k-7} = 12 \\implies 2^{k-7} = 4 \\implies k = 9$$\n\n\n이다. 따라서 $\\mathrm{A}(9, 17)$, $\\mathrm{B}(9, 3)$, $\\mathrm{C}(7, 5)$이다.\n\n\n점 $\\mathrm{B}(9, 3)$이 $y = \\log_2(x - a)$ 위의 점이므로 $\\log_2(9 - a) = 3 \\implies a = 1$ ($0 < 1 < 9$)이다. $x$절편 $\\mathrm{D}$는 $\\log_2(x - 1) = 0 \\implies x = 2$이므로 $\\mathrm{D}(2, 0)$이다.\n\n\n사각형 $\\mathrm{ACDB}$의 넓이는 두 삼각형 $\\mathrm{ABC}$와 $\\mathrm{BCD}$의 넓이의 합과 같으므로\n\n\n$$\\begin{aligned} \\triangle\\mathrm{ABC} &= \\frac{1}{2} \\times 14 \\times (9 - 7) = 14 \\\\ \\triangle\\mathrm{BCD} &= \\frac{1}{2}\\left|(7 - 9)(0 - 3) - (2 - 9)(5 - 3)\\right| = \\frac{1}{2}|6 + 14| = 10 \\end{aligned}$$\n\n\n따라서 사각형 $\\mathrm{ACDB}$의 넓이는 $14 + 10 = 24$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기울기 -1 직선 거리 조건으로 지수방정식을 세워 k, a를 모두 구하고 좌표 평면 위 사각형 넓이를 계산해야 하는 최고난도 서술형이다.",
    "level": "상",
    "primaryMethod": "BC=2sqrt(2)로 C의 좌표를 k로 나타낸 뒤 지수곡선 대입으로 k=9, a=1을 구하고 사각형 ACDB의 넓이를 계산한다.",
    "decisiveStep": "기울기 -1과 거리 2sqrt(2)에서 C(k-2, 2^(k-5)-11)을 세워 k=9를 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수와 로그함수의 그래프",
      "l4": "도형의 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "지수곡선·로그곡선 위의 네 점으로 이루어진 사각형의 넓이를 구하는 서술형으로 RPM_ONLY에 해당한다."
    },
    "crossConceptKeys": [
      "CC_LOGARITHMIC_FUNCTION"
    ],
    "conditionKeys": [
      "COND_RANGE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "지수함수",
        "로그함수",
        "점"
      ],
      "goal": [
        "좌표",
        "넓이"
      ],
      "method": [
        "대입",
        "넓이"
      ],
      "condition": [
        "구간"
      ]
    },
    "hold": "RPM_ONLY",
    "solutionPlanRef": "archive/tools/geometry-equation/production/plans/22_효천고_1학기_중간_고2_수학I_유사2/q25-solution.plan.json",
    "solutionImage": "assets/images/22_효천고_1학기_중간_고2_수학I_유사2/q25-solution.svg"
  }
];
