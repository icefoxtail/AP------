/* 23_한영고_1학기_중간_고2_수학I_유사3 */
window.examTitle = "23_한영고_1학기_중간_고2_수학I_유사3";
window.examDisplayTitle = "23_한영고_1학기_중간_고2_수학I_유사3";
window.examMeta = {
  "stem": "23_한영고_1학기_중간_고2_수학I_유사3",
  "sourceArchiveFile": "original/high/h2/1mid/23_한영고_1학기_중간_고2_대수.js",
  "examFolder": "1mid",
  "grade": "고2",
  "subject": "수학I",
  "curriculum": "2015",
  "questionCount": 21,
  "totalScore": 98,
  "generatedAt": "2026-12-02",
  "round": 3
};

window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-01",
    "subUnitKey": "H15-M1-01-EXPONENT",
    "conceptClusterKey": "H15-M1-01-RADICAL-CALC",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-01-RADICAL-CALC"
    ],
    "content": "$\\sqrt[3]{216} \\times \\sqrt[4]{625}$의 값은?",
    "choices": [
      "$18$",
      "$24$",
      "$25$",
      "$30$",
      "$36$"
    ],
    "answer": "④",
    "solution": "각 거듭제곱근 안의 수를 소인수분해하면 $216 = 6^3$, $625 = 5^4$이므로\n$$\n\\begin{aligned}\n\\sqrt[3]{216} \\times \\sqrt[4]{625} &= \\sqrt[3]{6^3} \\times \\sqrt[4]{5^4} \\\\\n&= 6 \\times 5 = 30\n\\end{aligned}\n$$\n따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "거듭제곱근의 곱셈을 계산하는 단순 연산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "세제곱근과 네제곱근을 정수로 바꿔 곱하면 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "자연수의 거듭제곱을 근호 밖으로 꺼내 곱하는 기초 연산 문항이다.",
    "level": "하",
    "primaryMethod": "216=6^3, 625=5^4으로 나타내 세제곱근과 네제곱근을 각각 구해 곱한다.",
    "decisiveStep": "cbrt(6^3) = 6, fourth_root(5^4) = 5를 구해 6 × 5 = 30을 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "거듭제곱근",
      "l4": "n제곱근"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "세제곱근과 네제곱근의 곱을 계산하는 기초 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "거듭제곱근"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "거듭제곱근"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-02",
    "subUnitKey": "H15-M1-02-LOG",
    "conceptClusterKey": "H15-M1-02-LOG-BASIC",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOG",
      "H15-M1-02-LOG-BASIC"
    ],
    "content": "$\\log_a 16 = 2$, $\\log_5 b = -1$일 때, $\\frac{a}{b}$의 값은?",
    "choices": [
      "$4$",
      "$10$",
      "$20$",
      "$25$",
      "$40$"
    ],
    "answer": "③",
    "solution": "로그의 정의에 의하여\n$$\n\\begin{aligned}\n\\log_a 16 = 2 &\\implies a^2 = 16 \\implies a = 4 \\quad (a > 0, \\; a \\ne 1) \\\\\n\\log_5 b = -1 &\\implies b = 5^{-1} = \\frac{1}{5}\n\\end{aligned}\n$$\n이므로 $\\frac{a}{b} = \\frac{4}{\\frac{1}{5}} = 4 \\times 5 = 20$이다.\n따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그의 정의로 두 미지수의 값을 구하는 기초 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "지수 꼴로 바꾸어 a=4, b=1/5를 구하면 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그의 정의를 지수 형태로 변환하면 즉시 답을 얻는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "로그의 정의를 지수로 바꾸어 밑 조건 a>0으로 a=4, b=1/5를 구한 뒤 나눗셈을 계산한다.",
    "decisiveStep": "a = 4, b = 1/5를 구해 4 ÷ (1/5) = 20을 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 뜻",
      "l4": "로그와 지수 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "로그의 정의로 밑과 진수를 구해 비를 계산하는 기초 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "로그",
        "등식"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "로그"
      ],
      "condition": [
        "양수"
      ]
    },
    "hold": ""
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONDITION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION",
    "conceptClusterKey": "H15-M1-04-LOGFUNC-PROP",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION",
      "H15-M1-04-LOGFUNC-PROP"
    ],
    "content": "함수 $y = \\log_{\\frac{1}{4}}(x - 5) + 2$에 대한 설명으로 옳지 않은 것은?",
    "choices": [
      "정의역은 $\\{x \\mid x > 5\\}$이다.",
      "$y = \\log_4 x$의 그래프를 평행이동하면 겹쳐진다.",
      "그래프의 점근선은 직선 $x = 5$이다.",
      "그래프는 점 $(6, 2)$를 지난다.",
      "$x$의 값이 증가하면 $y$의 값은 감소한다."
    ],
    "answer": "②",
    "solution": "$y = \\log_{\\frac{1}{4}}(x - 5) + 2 = -\\log_4(x - 5) + 2$에서\n① 진수 조건 $x - 5 > 0$이므로 정의역은 $\\{x \\mid x > 5\\}$이다. (참)\n② $y = \\log_4 x$의 그래프를 $x$축에 대하여 대칭이동한 후 $x$축 방향으로 $5$, $y$축 방향으로 $2$만큼 평행이동해야 겹쳐진다. 평행이동만으로는 겹쳐지지 않는다. (거짓)\n③ 점근선의 방정식은 $x = 5$이다. (참)\n④ $x = 6$일 때 $y = \\log_{\\frac{1}{4}} 1 + 2 = 2$이므로 점 $(6, 2)$를 지난다. (참)\n⑤ 밑이 $\\frac{1}{4}$ ($0 < \\frac{1}{4} < 1$)이므로 $x$의 값이 증가하면 $y$의 값은 감소한다. (참)\n따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그함수의 기본 성질과 평행이동·대칭이동 판별 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "각 선지의 참·거짓을 식의 변환과 성질로 확인하면 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그함수의 기본 성질과 대칭이동 필요 여부를 확인하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "y = -log_4(x-5)+2로 변형해 밑이 역수 관계인 y = log_4 x와는 x축 대칭이동이 필요함을 판별한다.",
    "decisiveStep": "밑이 1/4과 4로 다르므로 평행이동만으로 겹쳐진다는 ②가 거짓임을 가리는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 그래프",
      "l4": "평행이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "로그함수의 정의역·점근선·증감과 평행이동 가능 여부를 판별하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "로그함수"
      ],
      "goal": [
        "성질"
      ],
      "method": [
        "평행이동",
        "점근선",
        "증가감소"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIG_DEF",
    "conceptClusterKey": "H15-M1-05-RADIAN-DEGREE",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIG_DEF",
      "H15-M1-05-RADIAN-DEGREE"
    ],
    "content": "다음 중 옳지 않은 것은?",
    "choices": [
      "$30^\\circ = \\frac{\\pi}{6}$",
      "$-225^\\circ = -\\frac{5}{4}\\pi$",
      "$-\\frac{4}{3}\\pi = -240^\\circ$",
      "$\\frac{5}{4}\\pi = 225^\\circ$",
      "$\\frac{7}{5}\\pi = 250^\\circ$"
    ],
    "answer": "⑤",
    "solution": "$180^\\circ = \\pi$를 이용하여 각 보기를 환산하면\n① $30^\\circ = 30 \\times \\frac{\\pi}{180} = \\frac{\\pi}{6}$ (참)\n② $-225^\\circ = -225 \\times \\frac{\\pi}{180} = -\\frac{5}{4}\\pi$ (참)\n③ $-\\frac{4}{3}\\pi = -\\frac{4}{3} \\times 180^\\circ = -240^\\circ$ (참)\n④ $\\frac{5}{4}\\pi = \\frac{5}{4} \\times 180^\\circ = 225^\\circ$ (참)\n⑤ $\\frac{7}{5}\\pi = \\frac{7}{5} \\times 180^\\circ = 252^\\circ \\ne 250^\\circ$ (거짓)\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "육십분법과 호도법 사이의 각 단위 환산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "π = 180° 비례식으로 각 선지를 환산하면 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단위 환산 비율만 대입하면 바로 판별되는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "180° = π 관계식을 이용해 다섯 개 각의 호도법과 육십분법 환산 오류를 찾는다.",
    "decisiveStep": "7π/5 = 252°이므로 250°가 거짓임을 확인하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "호도법",
      "l4": "호도법과 육십분법의 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "호도법과 육십분법 환산의 참·거짓을 판별하는 기초 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "각"
      ],
      "goal": [
        "성질"
      ],
      "method": [
        "호도법"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-01",
    "subUnitKey": "H15-M1-01-EXPONENT",
    "conceptClusterKey": "H15-M1-01-EXP-RATIO",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-01-EXP-RATIO"
    ],
    "content": "실수 $x$에 대하여 $\\frac{a^x - a^{-x}}{a^x + a^{-x}} = \\frac{2}{3}$일 때, $a^{4x}$의 값은? (단, $a > 0$)",
    "choices": [
      "$9$",
      "$16$",
      "$25$",
      "$36$",
      "$49$"
    ],
    "answer": "③",
    "solution": "좌변의 분모와 분자에 각각 $a^x$을 곱하면\n$$\n\\frac{a^{2x} - 1}{a^{2x} + 1} = \\frac{2}{3}\n$$\n이므로\n$$\n3(a^{2x} - 1) = 2(a^{2x} + 1) \\implies 3a^{2x} - 3 = 2a^{2x} + 2 \\implies a^{2x} = 5\n$$\n따라서 $a^{4x} = (a^{2x})^2 = 5^2 = 25$이다.\n따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수 분수식에서 a^{2x}를 구해 거듭제곱하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "분자·분모에 a^x을 곱해 a^{2x}=5를 얻고 제곱하면 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "a^x을 곱해 일차방정식으로 정리한 뒤 제곱하는 기본 문항이다.",
    "level": "중",
    "primaryMethod": "분자·분모에 a^x을 곱해 얻은 (a^{2x}-1)/(a^{2x}+1) = 2/3에서 a^{2x} = 5를 구한 뒤 제곱한다.",
    "decisiveStep": "a^{2x} = 5를 구해 a^{4x} = 25를 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수법칙",
      "l4": "조건식"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "지수 역수 분수식으로부터 a^{2x}를 구해 a^{4x}를 계산하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "거듭제곱",
        "등식"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "지수법칙"
      ],
      "condition": [
        "실수",
        "양수"
      ]
    },
    "hold": ""
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-02",
    "subUnitKey": "H15-M1-02-LOG",
    "conceptClusterKey": "H15-M1-02-BASE-CHANGE",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOG",
      "H15-M1-02-BASE-CHANGE"
    ],
    "content": "$\\log 2 = a$, $\\log 3 = b$일 때, $\\log_{15} 24$를 $a, b$에 대한 식으로 나타내면?",
    "choices": [
      "$\\frac{3a + b}{1 - a + b}$",
      "$\\frac{3a + b}{1 + a - b}$",
      "$\\frac{2a + 3b}{1 - a + b}$",
      "$\\frac{3a - b}{1 - a + b}$",
      "$\\frac{a + 3b}{1 + a + b}$"
    ],
    "answer": "①",
    "solution": "밑변환 공식에 의해 상용로그로 바꾸면\n$$\n\\begin{aligned}\n\\log_{15} 24 &= \\frac{\\log 24}{\\log 15} = \\frac{\\log(2^3 \\times 3)}{\\log(3 \\times 5)} \\\\\n&= \\frac{3\\log 2 + \\log 3}{\\log 3 + \\log \\frac{10}{2}} \\\\\n&= \\frac{3\\log 2 + \\log 3}{\\log 3 + 1 - \\log 2} = \\frac{3a + b}{1 - a + b}\n\\end{aligned}\n$$\n따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그의 밑변환 공식과 상용로그 표현 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "log 5 = 1 - log 2와 소인수분해 대입으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑변환 후 log 5 = 1 - log 2 변환만 적용하면 되는 기본 문항이다.",
    "level": "중",
    "primaryMethod": "밑을 10으로 변환한 뒤 log 24 = 3log 2 + log 3, log 15 = 1 - log 2 + log 3으로 정리한다.",
    "decisiveStep": "log 5 = 1 - log 2 = 1 - a를 이용해 분모 log 15를 1 - a + b로 나타내는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "밑변환 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "상용로그 두 값으로 다른 밑의 로그를 문자로 나타내는 문항"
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
        "밑변환"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONCEPT",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIG_DEF",
    "conceptClusterKey": "H15-M1-05-TRIG-VALUES",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIG_DEF",
      "H15-M1-05-TRIG-VALUES"
    ],
    "content": "다음 중 옳지 않은 것은?",
    "choices": [
      "$\\cos\\left(-\\frac{\\pi}{3}\\right) = -\\frac{1}{2}$",
      "$\\sin 210^\\circ = -\\frac{1}{2}$",
      "$\\tan \\frac{5}{4}\\pi = 1$",
      "$\\cos 120^\\circ = -\\frac{1}{2}$",
      "$\\sin \\frac{2}{3}\\pi = \\frac{\\sqrt{3}}{2}$"
    ],
    "answer": "①",
    "solution": "① $\\cos\\left(-\\frac{\\pi}{3}\\right) = \\cos\\frac{\\pi}{3} = \\frac{1}{2} \\ne -\\frac{1}{2}$ (거짓)\n② $\\sin 210^\\circ = \\sin(180^\\circ + 30^\\circ) = -\\sin 30^\\circ = -\\frac{1}{2}$ (참)\n③ $\\tan \\frac{5}{4}\\pi = \\tan\\left(\\pi + \\frac{\\pi}{4}\\right) = \\tan \\frac{\\pi}{4} = 1$ (참)\n④ $\\cos 120^\\circ = \\cos(180^\\circ - 60^\\circ) = -\\cos 60^\\circ = -\\frac{1}{2}$ (참)\n⑤ $\\sin \\frac{2}{3}\\pi = \\sin\\left(\\pi - \\frac{\\pi}{3}\\right) = \\sin \\frac{\\pi}{3} = \\frac{\\sqrt{3}}{2}$ (참)\n따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "특수각 삼각함수의 값 판별 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "음각 공식과 사분면 각 변환으로 다섯 보기를 확인하면 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음각·둔각 공식으로 특수각 값만 확인하면 풀리는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "음각 공식 cos(-θ)=cos θ와 π±θ 변환 공식을 적용해 옳지 않은 식을 찾는다.",
    "decisiveStep": "cos(-π/3) = cos(π/3) = 1/2이므로 부호가 틀린 ①을 가리는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 성질",
      "l4": "특수각의 삼각함수"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "음각 및 둔각 삼각함수 값의 참·거짓을 판별하는 기초 문항"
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
        "성질"
      ],
      "method": [
        "삼각함수의성질"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIG_DEF",
    "conceptClusterKey": "H15-M1-05-TRIG-IDENTITY",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIG_DEF",
      "H15-M1-05-TRIG-IDENTITY"
    ],
    "content": "$\\frac{\\pi}{2} < \\theta < \\pi$이고 $\\sin\\theta = \\frac{12}{13}$일 때, $\\sin\\left(\\frac{\\pi}{2} + \\theta\\right) + \\tan(\\pi - \\theta) - \\cos\\theta$의 값은?",
    "choices": [
      "$-\\frac{12}{5}$",
      "$-\\frac{5}{12}$",
      "$0$",
      "$\\frac{5}{12}$",
      "$\\frac{12}{5}$"
    ],
    "answer": "⑤",
    "solution": "삼각함수의 각 변환 성질에 의해\n$$\n\\sin\\left(\\frac{\\pi}{2} + \\theta\\right) = \\cos\\theta, \\quad \\tan(\\pi - \\theta) = -\\tan\\theta\n$$\n이므로 구하는 식은\n$$\n\\cos\\theta - \\tan\\theta - \\cos\\theta = -\\tan\\theta\n$$\n이다. $\\frac{\\pi}{2} < \\theta < \\pi$이므로 $\\cos\\theta < 0$이고\n$$\n\\cos\\theta = -\\sqrt{1 - \\sin^2\\theta} = -\\sqrt{1 - \\left(\\frac{12}{13}\\right)^2} = -\\frac{5}{13}\n$$\n따라서 $\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta} = \\frac{\\frac{12}{13}}{-\\frac{5}{13}} = -\\frac{12}{5}$이므로\n$$\n-\\tan\\theta = -\\left(-\\frac{12}{5}\\right) = \\frac{12}{5}\n$$\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각함수 각 변환과 사분면 부호 계산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "각 변환으로 -tan θ로 정리한 뒤 제2사분면 부호로 값을 구하면 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각 변환과 제2사분면 부호 판정 두 단계를 순서대로 적용하는 기본 문항이다.",
    "level": "중",
    "primaryMethod": "sin(π/2+θ)=cos θ, tan(π-θ)=-tan θ로 식을 -tan θ로 줄인 뒤 제2사분면 cos θ < 0을 이용해 계산한다.",
    "decisiveStep": "주어진 식이 -tan θ로 소거됨을 확인하고 cos θ = -5/13으로부터 12/5를 얻는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 성질",
      "l4": "삼각함수 사이의 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "각 변환으로 식을 단순화하고 사분면 부호로 삼각함수 값을 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각함수",
        "등식"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "삼각함수의성질",
        "삼각함수의상호관계"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": "H15-M1-03-EXPONENTIAL_FUNCTION",
    "conceptClusterKey": "H15-M1-03-EXP-INEQ-GRAPH",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPONENTIAL_FUNCTION",
      "H15-M1-03-EXP-INEQ-GRAPH"
    ],
    "content": "그림과 같이 최고차항의 계수가 양수인 삼차함수 $y = f(x)$의 그래프와 직선 $y = g(x)$의 그래프가 세 점 $(-4, f(-4))$, $(0, f(0))$, $(3, f(3))$에서 만날 때, 부등식 $3^{-f(x)} < \\left(\\frac{1}{3}\\right)^{g(x)}$의 해는?",
    "choices": [
      "$x < -4$ 또는 $x > 3$",
      "$-4 < x < 0$ 또는 $x > 3$",
      "$-4 < x < 0$",
      "$0 < x < 3$",
      "$x < -4$ 또는 $0 < x < 3$"
    ],
    "answer": "②",
    "solution": "$\\frac{1}{3} = 3^{-1}$이므로 주어진 지수부등식은\n$$\n3^{-f(x)} < 3^{-g(x)}\n$$\n밑이 $3 > 1$이므로 지수의 부등호 방향이 유지된다.\n$$\n-f(x) < -g(x) \\implies f(x) > g(x)\n$$\n세 교점의 $x$좌표가 $-4, 0, 3$이므로 $f(x)-g(x)=k(x+4)x(x-3)$ ($k>0$)으로 놓을 수 있다. 이 식의 부호를 살피면 $f(x)>g(x)$인 범위는 $-4<x<0$ 또는 $x>3$이다.\n따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "ADD",
      "kind": "CUBIC_LINE_EXP_INEQ",
      "domain": "[-5, 4]",
      "elements": [
        "삼차함수 y=f(x) 곡선",
        "직선 y=g(x)",
        "교점 x=-4, 0, 3 세로 점선"
      ],
      "reason": "원본에 그림이 포함된 문항으로 삼차곡선 f(x)와 직선 g(x)의 세 교점 -4, 0, 3을 제시한다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "CUBIC_LINE_EXP_INEQ",
      "domain": "[-5, 4]",
      "elements": [
        "f(x) > g(x) 구간 (-4, 0) 및 (3, +oo) 강조"
      ],
      "reason": "부등식 3^(-f(x)) < 3^(-g(x))가 f(x) > g(x)로 환원된 해 구간을 확인한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑 통일 후 양변에 -1을 곱해 그래프 상의 위치 관계로 해를 읽는 기본 문항이다.",
    "level": "중",
    "primaryMethod": "밑을 3으로 통일해 -f(x) < -g(x), 즉 f(x) > g(x)를 얻고 그래프 위쪽 구간을 읽는다.",
    "decisiveStep": "3^{-f(x)} < 3^{-g(x)}를 f(x) > g(x)로 부호 반전하여 해석하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수부등식",
      "l4": "그래프를 이용한 부등식"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "음의 지수부등식을 f(x) > g(x) 그래프로 해석하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼차함수",
        "직선",
        "지수부등식"
      ],
      "goal": [
        "해"
      ],
      "method": [
        "그래프",
        "증가감소"
      ],
      "condition": []
    },
    "hold": "",
    "image": "assets/images/23_한영고_1학기_중간_고2_수학I_유사3/q09-problem.svg",
    "imageAlt": "좌표축 위에서 삼차함수 f와 직선 g가 만나는 세 교점의 x좌표 −4, 0, 3을 나타낸 한 개형의 예."
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONDITION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIG_DEF",
    "conceptClusterKey": "H15-M1-05-QUADRANT-SIGN",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIG_DEF",
      "H15-M1-05-QUADRANT-SIGN"
    ],
    "content": "반지름의 길이가 $6$, 넓이 $S$가 $27\\pi < S < 33\\pi$인 부채꼴의 중심각의 크기 $\\theta$에 대하여 다음 중 옳지 않은 것은?",
    "choices": [
      "$\\cos\\theta > 0$",
      "$\\sin\\theta < 0$",
      "$\\tan\\theta < 0$",
      "$\\sin\\theta\\cos\\theta > 0$",
      "$\\cos\\theta - \\sin\\theta > 0$"
    ],
    "answer": "④",
    "solution": "반지름 $r = 6$, 중심각 $\\theta$인 부채꼴의 넓이 $S = \\frac{1}{2}r^2\\theta = \\frac{1}{2} \\cdot 36\\theta = 18\\theta$이므로\n$$\n27\\pi < 18\\theta < 33\\pi \\implies \\frac{3}{2}\\pi < \\theta < \\frac{11}{6}\\pi\n$$\n따라서 $\\theta$는 제$4$사분면의 각이므로 $\\cos\\theta > 0$, $\\sin\\theta < 0$, $\\tan\\theta < 0$이다.\n① $\\cos\\theta > 0$ (참)\n② $\\sin\\theta < 0$ (참)\n③ $\\tan\\theta < 0$ (참)\n④ $\\sin\\theta < 0$, $\\cos\\theta > 0$이므로 $\\sin\\theta\\cos\\theta < 0$이다. (거짓)\n⑤ $\\cos\\theta > 0$, $-\\sin\\theta > 0$이므로 $\\cos\\theta - \\sin\\theta > 0$이다. (참)\n따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "부채꼴 넓이 범위로 중심각의 사분면을 구해 삼각함수 부호를 판별하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "S = 1/2 r^2 θ로 제4사분면임을 판정한 뒤 각 보기의 부호를 확인하면 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부채꼴 넓이 공식으로 각의 범위를 구하고 제4사분면 부호를 확인하는 기본 문항이다.",
    "level": "중",
    "primaryMethod": "S = 18θ로부터 3π/2 < θ < 11π/6(제4사분면)임을 구해 각 삼각함수의 부호를 판별한다.",
    "decisiveStep": "제4사분면에서 cos θ > 0, sin θ < 0이므로 sin θ cos θ < 0임을 가리는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 값의 부호",
      "l4": "부채꼴의 넓이와 사분면"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "부채꼴 넓이 조건으로 중심각 사분면을 확정하고 삼각함수 부호를 판별하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "부채꼴",
        "부등식",
        "삼각함수"
      ],
      "goal": [
        "성질"
      ],
      "method": [
        "호도법",
        "부등식"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": "H15-M1-03-EXPONENTIAL_FUNCTION",
    "conceptClusterKey": "H15-M1-03-EXP-EQ-PARAM",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPONENTIAL_FUNCTION",
      "H15-M1-03-EXP-EQ-PARAM"
    ],
    "content": "지수방정식 $16^x - 2 \\cdot 4^{x+1} + k = 5$가 서로 다른 두 실근을 갖도록 하는 모든 자연수 $k$의 개수는?",
    "choices": [
      "$11$",
      "$12$",
      "$13$",
      "$14$",
      "$15$"
    ],
    "answer": "⑤",
    "solution": "$t = 4^x$ ($t > 0$)이라 놓으면 주어진 방정식은\n$$\nt^2 - 8t + (k - 5) = 0\n$$\n이다. 원래 지수방정식이 서로 다른 두 실근을 가지려면 $t$에 대한 이차방정식이 서로 다른 두 양의 실근을 가져야 한다.\n(i) 판별식: $\\frac{D}{4} = (-4)^2 - (k - 5) = 21 - k > 0 \\implies k < 21$\n(ii) 두 근의 합: $8 > 0$ (항상 성립)\n(iii) 두 근의 곱: $k - 5 > 0 \\implies k > 5$\n따라서 $5 < k < 21$이므로 자연수 $k$는 $6, 7, \\dots, 20$의 $15$개이다.\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "치환형 지수방정식의 서로 다른 두 양의 실근 조건 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "t=4^x > 0 치환 후 판별식과 두 근의 합·곱 부등식을 연립하면 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "t > 0 양근 조건(판별식과 두 근의 곱)을 빠뜨리지 않고 연립해야 하는 중상 문항이다.",
    "level": "중",
    "primaryMethod": "t = 4^x > 0 치환 후 이차방정식이 서로 다른 두 양근을 가질 조건(D > 0, 합 > 0, 곱 > 0)을 연립한다.",
    "decisiveStep": "t > 0 조건 때문에 두 근의 곱 k - 5 > 0을 반드시 포함해 5 < k < 21을 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수방정식",
      "l4": "근의 개수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "치환형 지수방정식이 서로 다른 두 실근을 가질 상수 k의 개수를 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "CONDITION_SUBSTITUTION_RANGE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "지수방정식"
      ],
      "goal": [
        "개수"
      ],
      "method": [
        "치환",
        "판별식",
        "근과계수의관계"
      ],
      "condition": [
        "실근",
        "자연수"
      ]
    },
    "hold": ""
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONDITION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": "H15-M1-03-EXPONENTIAL_FUNCTION",
    "conceptClusterKey": "H15-M1-03-EXP-BASE-COMP",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPONENTIAL_FUNCTION",
      "H15-M1-03-EXP-BASE-COMP"
    ],
    "content": "$x < 0$에서 함수 $f(x) = a^x$의 그래프가 함수 $g(x) = b^x$의 그래프보다 항상 위쪽에 있을 때, <보기>에서 옳은 것만을 있는 대로 고른 것은? (단, $a > 0$, $b > 0$, $a \\ne 1$, $b \\ne 1$)\n\n\n<보기>\nㄱ. $b > 1$이면 $a > 1$이다.\nㄴ. $0 < b < 1$이면 $0 < a < 1$이다.\nㄷ. $a > 1$이면 $ab > 1$이다.",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "③",
    "solution": "$x < 0$에서 $a^x > b^x$가 항상 성립하므로, 예를 들어 $x = -1$을 대입하면\n$$\na^{-1} > b^{-1} \\implies \\frac{1}{a} > \\frac{1}{b} \\implies a < b\n$$\n이다($a > 0$, $b > 0$).\nㄱ. $b > 1$일 때 예를 들어 $a = \\frac{1}{2}$, $b = 2$이면 $a < b$를 만족하지만 $a < 1$이다. (거짓)\nㄴ. $0 < b < 1$이면 $0 < a < b < 1$이므로 $0 < a < 1$이다. (참)\nㄷ. $a > 1$이면 $1 < a < b$이므로 $ab > 1 \\cdot 1 = 1$이다. (참)\n따라서 옳은 것은 ㄴ, ㄷ이다.\n따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "x < 0에서 두 지수함수 대소 관계로부터 밑의 부등식을 추론하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "x=-1 대입으로 a < b를 이끌어낸 뒤 반례와 부등식으로 ㄱ, ㄴ, ㄷ을 판별하면 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "x < 0에서 부등호 방향이 바뀌어 a < b임을 정확히 도출하고 반례를 들어야 하는 중상 문항이다.",
    "level": "중",
    "primaryMethod": "x < 0에서 a^x > b^x로부터 a < b를 도출한 뒤 반례(a=1/2, b=2)와 부등식으로 ㄱ, ㄴ, ㄷ을 판별한다.",
    "decisiveStep": "x = -1을 대입해 a^(-1) > b^(-1), 즉 0 < a < b를 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 그래프",
      "l4": "밑의 크기에 따른 그래프 위치"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "음의 영역에서 지수함수 그래프의 상하 관계로 밑의 대소 명제를 판별하는 합답형 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "CASES_BASE_LT1_GT1"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "지수함수",
        "그래프"
      ],
      "goal": [
        "성질"
      ],
      "method": [
        "대소비교",
        "반례"
      ],
      "condition": [
        "양수"
      ]
    },
    "hold": ""
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-06",
    "subUnitKey": "H15-M1-06-TRIG_GRAPH",
    "conceptClusterKey": "H15-M1-06-COS-COEFF",
    "category": "삼각함수의 그래프",
    "tags": [
      "H15-M1-06",
      "H15-M1-06-TRIG_GRAPH",
      "H15-M1-06-COS-COEFF"
    ],
    "content": "그림과 같이 함수 $y = a\\cos b(x - c\\pi) + d$ ($a > 0$, $b > 0$, $0 < c < 1$)의 그래프의 최댓값이 $5$, 최솟값이 $-3$, 주기가 $\\frac{4}{3}\\pi$이고, $x = \\frac{\\pi}{2}$에서 최댓값을 가질 때, $2ab + 4cd$의 값은?",
    "choices": [
      "$14$",
      "$15$",
      "$16$",
      "$17$",
      "$18$"
    ],
    "answer": "①",
    "solution": "$a > 0$이므로 최댓값과 최솟값 조건에서\n$$\n\\begin{cases} a + d = 5 \\\\ -a + d = -3 \\end{cases}\n$$\n두 식을 더하면 $2d = 2$에서 $d = 1$, $a = 4$이다.\n주기가 $\\frac{4}{3}\\pi$이고 $b > 0$이므로 $\\frac{2\\pi}{b} = \\frac{4}{3}\\pi$에서 $b = \\frac{3}{2}$이다.\n$x = \\frac{\\pi}{2}$에서 최댓값 $5$를 가지므로 $\\cos\\left(\\frac{3}{2}\\left(\\frac{\\pi}{2} - c\\pi\\right)\\right) = 1$이어야 한다.\n따라서 $\\frac{3}{2}\\left(\\frac{1}{2} - c\\right)\\pi = 2n\\pi$ ($n$은 정수)이고, $0 < c < 1$에서 $-\\frac{1}{2} < \\frac{1}{2} - c < \\frac{1}{2}$이므로 $-\\frac{3}{4} < \\frac{3}{2}\\left(\\frac{1}{2} - c\\right) < \\frac{3}{4}$이다.\n이 범위의 정수 $2n$은 $2n = 0$뿐이므로 $c = \\frac{1}{2}$이다.\n따라서\n$$\n2ab + 4cd = 2 \\cdot 4 \\cdot \\frac{3}{2} + 4 \\cdot \\frac{1}{2} \\cdot 1 = 12 + 2 = 14\n$$\n따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "ADD",
      "kind": "COS_GRAPH_PARAMS",
      "domain": "[0, 2pi]",
      "elements": [
        "곡선 y = 4cos(3/2(x - pi/2)) + 1",
        "최댓값 y=5 (x=pi/2), 최솟값 y=-3",
        "주기 4pi/3 표시"
      ],
      "reason": "원본에 그림이 포함된 문항으로 최댓값·최솟값·주기·마루의 x좌표가 표시된 코사인 그래프를 제시한다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "a, d 연립, 주기 공식으로 b 결정, 0<c<1 범위로 c=1/2 확정하면 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "0 < c < 1 범위 조건을 이용해 일반각 2nπ 중 유일한 평행이동 상수 c를 골라내야 하는 중상 문항이다.",
    "level": "중",
    "primaryMethod": "최댓값·최솟값 연립으로 a=4, d=1을 구하고 주기로 b=3/2를, 최댓값 위치 x=π/2와 0<c<1로 c=1/2를 확정한다.",
    "decisiveStep": "0 < c < 1 범위에서 cos 내부 각이 2nπ 중 0만 가능하므로 c = 1/2임을 확정하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "코사인함수의 그래프",
      "l4": "평행이동과 미정계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "코사인함수의 그래프 정보에서 진폭·주기·평행이동 계수를 모두 결정하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각함수",
        "그래프",
        "주기",
        "최댓값",
        "최솟값"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "연립방정식",
        "평행이동"
      ],
      "condition": [
        "양수"
      ]
    },
    "hold": "",
    "image": "assets/images/23_한영고_1학기_중간_고2_수학I_유사3/q13-problem.svg",
    "imageAlt": "0≤x≤2π의 코사인 그래프. π/2 위치의 눈금과 주어진 최댓값 5, 최솟값 −3을 표시한다."
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": "H15-M1-03-EXPONENTIAL_FUNCTION",
    "conceptClusterKey": "H15-M1-03-EXP-LOG-MAXMIN",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPONENTIAL_FUNCTION",
      "H15-M1-03-EXP-LOG-MAXMIN"
    ],
    "content": "$1 \\le x \\le 16$에서 함수 $y = 3^{\\log_2 x} x^{\\log_2 3} - 2 \\cdot 3^{\\log_2 8x}$의 최댓값을 $M$, 최솟값을 $m$이라 할 때, $\\sqrt{M - m}$의 값은?",
    "choices": [
      "$27$",
      "$36$",
      "$45$",
      "$54$",
      "$81$"
    ],
    "answer": "④",
    "solution": "로그의 성질 $x^{\\log_2 3} = 3^{\\log_2 x}$을 이용하고, $\\log_2 8x = 3 + \\log_2 x$이므로\n$$\n\\begin{aligned}\ny &= \\left(3^{\\log_2 x}\\right)^2 - 2 \\cdot 3^{3 + \\log_2 x} \\\\\n&= \\left(3^{\\log_2 x}\\right)^2 - 54 \\cdot 3^{\\log_2 x}\n\\end{aligned}\n$$\n$t = 3^{\\log_2 x}$이라 놓으면 $1 \\le x \\le 16$에서 $0 \\le \\log_2 x \\le 4$이므로 $1 \\le t \\le 81$이다.\n$$\ny = t^2 - 54t = (t - 27)^2 - 729\n$$\n$1 \\le t \\le 81$에서\n- 최솟값: $t = 27$일 때 $m = -729$\n- 최댓값: $t = 81$일 때 $M = (81 - 27)^2 - 729 = 54^2 - 729 = 2916 - 729 = 2187$\n따라서 $M - m = 2187 - (-729) = 2916 = 54^2$이므로\n$$\n\\sqrt{M - m} = \\sqrt{54^2} = 54\n$$\n따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수·로그 항등식 변환 후 치환 이차함수의 최대·최소 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "x^(log_2 3) = 3^(log_2 x) 변환과 t in [1, 81] 치환 이차함수로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그 지수 항등식 변환, 치환 변수의 범위 산정, 이차함수 최대·최소 계산이 결합된 준킬러 문항이다.",
    "level": "상",
    "primaryMethod": "x^{log_2 3} = 3^{log_2 x}로 식을 통일해 t = 3^{log_2 x} in [1, 81] 치환 이차함수의 최댓값과 최솟값을 구한다.",
    "decisiveStep": "y = t^2 - 54t (1 <= t <= 81)에서 m = -729, M = 2187을 구해 M - m = 54^2을 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 최대와 최소",
      "l4": "치환형 이차함수"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "a^{log_b c} = c^{log_b a} 항등식과 치환 이차함수의 최대·최소를 결합한 문항"
    },
    "crossConceptKeys": [
      "H15-M1-02"
    ],
    "conditionKeys": [
      "CONDITION_SUBSTITUTION_RANGE"
    ],
    "integrationPattern": "DOMAIN_INTEGRATION",
    "item4slot": {
      "given": [
        "정의역",
        "지수함수"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "로그",
        "치환",
        "완전제곱식"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-01",
    "subUnitKey": "H15-M1-01-EXPONENT",
    "conceptClusterKey": "H15-M1-01-RATIONAL-EXP",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-01-RATIONAL-EXP"
    ],
    "content": "[단답형 1] $3^{\\frac{7}{4}} \\div 9^{\\frac{1}{2}}$의 값을 $\\sqrt[n]{a}$ 기호를 사용하여 나타내시오.",
    "choices": [],
    "answer": "$\\sqrt[4]{27}$",
    "solution": "$9 = 3^2$이므로 지수법칙에 의하여\n$$\n\\begin{aligned}\n3^{\\frac{7}{4}} \\div 9^{\\frac{1}{2}} &= 3^{\\frac{7}{4}} \\div \\left(3^2\\right)^{\\frac{1}{2}} \\\\\n&= 3^{\\frac{7}{4}} \\div 3^1 = 3^{\\frac{7}{4} - 1} = 3^{\\frac{3}{4}} = \\sqrt[4]{3^3} = \\sqrt[4]{27}\n\\end{aligned}\n$$\n따라서 정답은 $\\sqrt[4]{27}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "유리수 지수의 나눗셈을 거듭제곱근으로 나타내는 단답형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "밑을 3으로 통일해 지수를 3/4로 정리하면 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑을 통일한 뒤 유리수 지수 뺄셈을 거듭제곱근으로 고치는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "밑을 3으로 통일해 지수법칙으로 3^{3/4}을 얻고 네제곱근 기호로 고친다.",
    "decisiveStep": "3^{7/4 - 1} = 3^{3/4} = fourth_root(27)을 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수의 확장",
      "l4": "유리수 지수와 거듭제곱근"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "유리수 지수 나눗셈 결과를 거듭제곱근 기호로 표현하는 기초 단답형 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "거듭제곱"
      ],
      "goal": [
        "거듭제곱근"
      ],
      "method": [
        "지수법칙"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 5,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-06",
    "subUnitKey": "H15-M1-06-TRIG_GRAPH",
    "conceptClusterKey": "H15-M1-06-TRIG-EQ",
    "category": "삼각함수의 그래프",
    "tags": [
      "H15-M1-06",
      "H15-M1-06-TRIG_GRAPH",
      "H15-M1-06-TRIG-EQ"
    ],
    "content": "[단답형 2] $0 \\le x < 2\\pi$일 때, 방정식 $\\tan x + 2\\sin x = 0$의 모든 해의 합을 구하시오.",
    "choices": [],
    "answer": "$3\\pi$",
    "solution": "$\\tan x = \\frac{\\sin x}{\\cos x}$ ($\\cos x \\ne 0$)이므로 방정식은\n$$\n\\frac{\\sin x}{\\cos x} + 2\\sin x = 0 \\implies \\sin x\\left(\\frac{1}{\\cos x} + 2\\right) = 0\n$$\n따라서 $\\sin x = 0$ 또는 $\\cos x = -\\frac{1}{2}$이다.\n$0 \\le x < 2\\pi$에서\n(i) $\\sin x = 0$: $x = 0$ 또는 $x = \\pi$\n(ii) $\\cos x = -\\frac{1}{2}$: $x = \\frac{2}{3}\\pi$ 또는 $x = \\frac{4}{3}\\pi$\n(두 경우 모두 $\\cos x \\ne 0$을 만족한다.)\n따라서 모든 해의 합은\n$$\n0 + \\pi + \\frac{2}{3}\\pi + \\frac{4}{3}\\pi = 3\\pi\n$$\n따라서 정답은 $3\\pi$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각방정식의 인수분해와 모든 해의 합 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "TRIG_EQ_UNIT_CIRCLE",
      "domain": "[0, 2pi)",
      "elements": [
        "sin x = 0의 해 (0, pi)",
        "cos x = -1/2의 해 (2pi/3, 4pi/3)",
        "y = cos x 그래프와 y = -1/2 교점"
      ],
      "reason": "단위원 또는 코사인·사인 그래프에서 0 <= x < 2pi 구간의 모든 해를 빠짐없이 확인한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "sin x = 0 해를 약분하지 않고 구간 [0, 2π) 경계 포함 여부를 확인해야 하는 중상 문항이다.",
    "level": "중",
    "primaryMethod": "tan x = sin x / cos x로 고쳐 sin x로 묶어낸 뒤 sin x = 0과 cos x = -1/2의 해를 모두 합한다.",
    "decisiveStep": "sin x = 0을 약분해 누락하지 않고 x=0, pi까지 모두 포함해 합산하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "삼각방정식",
      "l4": "삼각함수의 관계 이용"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "tan x + 2sin x = 0을 인수분해해 sin x = 0 누락 없이 모든 해를 합산하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각방정식"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "삼각함수의상호관계",
        "인수분해"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 5,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-02",
    "subUnitKey": "H15-M1-02-LOG",
    "conceptClusterKey": "H15-M1-02-COMMON-LOG-INT",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOG",
      "H15-M1-02-COMMON-LOG-INT"
    ],
    "content": "[단답형 3] 다음 조건을 만족시키는 양수 $x$에 대하여 $15\\log x$의 값을 구하시오.\n\n\n(가) $1 < \\log x < 2$\n(나) $\\log 50x^2 - \\log\\frac{\\sqrt{x}}{2}$의 값은 정수이다.",
    "choices": [],
    "answer": "20",
    "solution": "조건 (나)의 식을 상용로그의 성질로 정리하면\n$$\n\\begin{aligned}\n\\log 50x^2 - \\log\\frac{\\sqrt{x}}{2} &= (\\log 50 + 2\\log x) - \\left(\\frac{1}{2}\\log x - \\log 2\\right) \\\\\n&= (\\log 50 + \\log 2) + \\left(2 - \\frac{1}{2}\\right)\\log x \\\\\n&= \\log 100 + \\frac{3}{2}\\log x = 2 + \\frac{3}{2}\\log x\n\\end{aligned}\n$$\n조건 (가) $1 < \\log x < 2$에서 각 변에 $\\frac{3}{2}$을 곱하고 $2$를 더하면\n$$\n\\frac{3}{2} < \\frac{3}{2}\\log x < 3 \\implies 3.5 < 2 + \\frac{3}{2}\\log x < 5\n$$\n이 범위 안의 정수는 $4$뿐이므로\n$$\n2 + \\frac{3}{2}\\log x = 4 \\implies \\frac{3}{2}\\log x = 2 \\implies \\log x = \\frac{4}{3}\n$$\n따라서 $15\\log x = 15 \\times \\frac{4}{3} = 20$이다.\n따라서 정답은 $20$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "상용로그 지표·가수 범위와 정수 조건 결합 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식을 2 + 3/2 log x로 정리한 뒤 부등식 범위 안의 유일한 정수 4를 구하면 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수항 log 50 + log 2 = 2를 묶어 부등식에서 유일한 정수를 결정해야 하는 중상 문항이다.",
    "level": "중",
    "primaryMethod": "식을 2 + (3/2)log x로 간단히 하고 1 < log x < 2 범위에서 유일한 정수값 4를 확정한다.",
    "decisiveStep": "3.5 < 2 + (3/2)log x < 5에서 정수가 4뿐임을 이끌어내 log x = 4/3을 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "상용로그",
      "l4": "상용로그의 정수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "주어진 log x의 범위 안에서 상용로그 식이 정수가 되도록 값을 확정하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "상용로그",
        "부등식"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "상용로그",
        "부등식"
      ],
      "condition": [
        "양수",
        "정수"
      ]
    },
    "hold": ""
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 6,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-01",
    "subUnitKey": "H15-M1-01-EXPONENT",
    "conceptClusterKey": "H15-M1-01-EXP-RECIPROCAL",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-01-EXP-RECIPROCAL"
    ],
    "content": "[단답형 4] 다음 조건을 만족시키는 $1$이 아닌 양수 $k$에 대하여 $k^5$의 값을 구하시오. (단, $a, b, c$는 $0$이 아닌 실수이다.)\n\n\n(가) $3^a = k^b = 5^c$\n(나) $\\log b = \\log(5ac) - \\log(2a + 3c)$",
    "choices": [],
    "answer": "675",
    "solution": "조건 (나)에서 진수 조건에 의해 $b = \\frac{5ac}{2a + 3c}$이므로 양변의 역수를 취하면\n$$\n\\frac{1}{b} = \\frac{2a + 3c}{5ac} = \\frac{2}{5c} + \\frac{3}{5a}\n$$\n조건 (가)에서 $3^a = k^b = 5^c = T$ ($T > 0$, $T \\ne 1$)라 놓으면\n$$\n3 = T^{\\frac{1}{a}}, \\quad k = T^{\\frac{1}{b}}, \\quad 5 = T^{\\frac{1}{c}}\n$$\n이다. 지수법칙에 의하여\n$$\nk = T^{\\frac{1}{b}} = T^{\\frac{2}{5c} + \\frac{3}{5a}} = \\left(T^{\\frac{1}{c}}\\right)^{\\frac{2}{5}} \\cdot \\left(T^{\\frac{1}{a}}\\right)^{\\frac{3}{5}} = 5^{\\frac{2}{5}} \\cdot 3^{\\frac{3}{5}}\n$$\n따라서 양변을 $5$제곱하면\n$$\nk^5 = 5^2 \\times 3^3 = 25 \\times 27 = 675\n$$\n따라서 정답은 $675$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연비 지수식과 로그 역수 관계식 연립 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "b의 역수 관계 1/b = 2/(5c) + 3/(5a)와 3^a=k^b=5^c=T 치환으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그 조건을 역수 선형 결합으로 바꾼 뒤 매개변수 T의 지수로 연결해야 하는 준킬러 문항이다.",
    "level": "상",
    "primaryMethod": "조건 (나)를 역수로 변형해 1/b = 2/(5c) + 3/(5a)를 구하고 3^a = k^b = 5^c = T에 대입한다.",
    "decisiveStep": "1/b = 2/(5c) + 3/(5a)를 지수에 올려 k = 5^(2/5) · 3^(3/5)을 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수의 확장",
      "l4": "a^x = b^y = c^z 꼴"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "세 지수식의 등식을 매개변수 T로 놓고 역수 합 로그 조건과 연립하는 문항"
    },
    "crossConceptKeys": [
      "H15-M1-02"
    ],
    "conditionKeys": [],
    "integrationPattern": "DOMAIN_INTEGRATION",
    "item4slot": {
      "given": [
        "거듭제곱",
        "로그",
        "등식"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "지수법칙",
        "로그"
      ],
      "condition": [
        "양수",
        "실수"
      ]
    },
    "hold": ""
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 5,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONDITION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-06",
    "subUnitKey": "H15-M1-06-TRIG_GRAPH",
    "conceptClusterKey": "H15-M1-06-TRIG-INEQ",
    "category": "삼각함수의 그래프",
    "tags": [
      "H15-M1-06",
      "H15-M1-06-TRIG_GRAPH",
      "H15-M1-06-TRIG-INEQ"
    ],
    "content": "[서술형 1] $0 \\le x \\le 2\\pi$일 때, 부등식 $\\tan x \\le -1$의 해를 그래프를 활용하여 구하시오.",
    "choices": [],
    "answer": "$\\frac{\\pi}{2} < x \\le \\frac{3}{4}\\pi$ 또는 $\\frac{3}{2}\\pi < x \\le \\frac{7}{4}\\pi$",
    "solution": "$0 \\le x \\le 2\\pi$에서 함수 $y = \\tan x$의 그래프의 점근선은 $x = \\frac{\\pi}{2}$, $x = \\frac{3}{2}\\pi$이다.\n직선 $y = -1$과 곡선 $y = \\tan x$의 교점의 $x$좌표를 구하면\n$$\n\\tan x = -1 \\implies x = \\frac{3}{4}\\pi \\quad \\text{또는} \\quad x = \\frac{7}{4}\\pi\n$$\n이다. 그래프에서 $y = \\tan x$가 직선 $y = -1$보다 아래쪽에 있거나 만나는 구간을 점근선에 유의하여 읽으면\n$$\n\\frac{\\pi}{2} < x \\le \\frac{3}{4}\\pi \\quad \\text{또는} \\quad \\frac{3}{2}\\pi < x \\le \\frac{7}{4}\\pi\n$$\n따라서 정답은 $\\frac{\\pi}{2} < x \\le \\frac{3}{4}\\pi$ 또는 $\\frac{3}{2}\\pi < x \\le \\frac{7}{4}\\pi$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "발문에서 학생이 직접 탄젠트 그래프를 활용해 부등식을 풀도록 요구하는 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "TAN_INEQ_GRAPH",
      "domain": "[0, 2pi]",
      "elements": [
        "y = tan x 그래프 및 점근선 x=pi/2, x=3pi/2",
        "직선 y = -1",
        "교점 x=3pi/4, x=7pi/4",
        "해 구간 (pi/2, 3pi/4] 및 (3pi/2, 7pi/4] 표시"
      ],
      "reason": "점근선 경계의 등호 제외와 tan x <= -1 구간을 탄젠트 그래프 위에 직접 시각화한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "탄젠트 그래프의 점근선 불연속과 열린/닫힌 구간 구분을 정확히 서술해야 하는 중상 문항이다.",
    "level": "중",
    "primaryMethod": "y = tan x의 점근선 x = π/2, 3π/2와 직선 y = -1과의 교점 3π/4, 7π/4를 기준으로 그래프 아래 구간을 구한다.",
    "decisiveStep": "점근선 x = π/2, 3π/2에서는 정의되지 않으므로 등호를 빼고 열린 끝점으로 쓰는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "삼각부등식",
      "l4": "탄젠트부등식"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "유한구간에서 탄젠트함수의 점근선과 직선 y=-1의 교점을 이용해 삼각부등식을 푸는 서술형 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각부등식"
      ],
      "goal": [
        "해"
      ],
      "method": [
        "그래프",
        "점근선"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 5,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-02",
    "subUnitKey": "H15-M1-02-LOG",
    "conceptClusterKey": "H15-M1-02-COMMON-LOG-APP",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOG",
      "H15-M1-02-COMMON-LOG-APP"
    ],
    "content": "[서술형 2] 특수 유리판을 한 장 통과할 때마다 빛의 밝기가 $2\\%$씩 감소한다고 한다.\n(1) 처음 밝기가 $A\\,\\mathrm{lx}$일 때 $n$장을 통과한 후의 밝기 $I_n$을 구하는 식을 세우시오.\n(2) 처음 밝기가 $400\\,\\mathrm{lx}$인 빛이 이 유리판 $10$장을 통과했을 때의 밝기를 구하시오. (단, $\\log 2 = 0.3010$, $\\log 9.8 = 0.9912$, $\\log 3.266 = 0.5140$으로 계산하고, 밝기는 $1\\,\\mathrm{lx}$ 단위로 반올림하여 나타내시오.)",
    "choices": [],
    "answer": "(1) $I_n = A(0.98)^n$, (2) $327\\,\\mathrm{lx}$",
    "solution": "(1) 유리판을 한 장 통과할 때마다 밝기가 $2\\%$ 감소하므로 이전 밝기의 $1 - 0.02 = 0.98$배가 된다.\n따라서 $n$장을 통과한 후의 밝기 $I_n$은\n$$\nI_n = A(0.98)^n\n$$\n(2) $A = 400$, $n = 10$을 대입하면 $I_{10} = 400 \\times (0.98)^{10}$이다.\n양변에 상용로그를 취하면\n$$\n\\begin{aligned}\n\\log I_{10} &= \\log 400 + 10\\log 0.98 \\\\\n&= (\\log 4 + \\log 100) + 10(\\log 9.8 - 1) \\\\\n&= (2\\log 2 + 2) + 10(0.9912 - 1) \\\\\n&= (0.6020 + 2) - 0.0880 = 2.5140\n\\end{aligned}\n$$\n$\\log 3.266 = 0.5140$이므로 $2.5140 = 2 + \\log 3.266 = \\log 326.6$이다.\n따라서 $I_{10} = 326.6\\,\\mathrm{lx}$이고, $1\\,\\mathrm{lx}$ 단위로 반올림하면 $327\\,\\mathrm{lx}$이다.\n따라서 정답은 (1) $I_n = A(0.98)^n$, (2) $327\\,\\mathrm{lx}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수 감소 모델 수립과 상용로그 근사 계산 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "I_n = A(0.98)^n 식 수립 후 상용로그 값을 대입해 반올림하면 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실생활 비율 감소 식을 세운 뒤 상용로그 계산과 소수 반올림까지 정확히 처리해야 하는 중상 문항이다.",
    "level": "중",
    "primaryMethod": "매 장 0.98배가 되는 식 I_n = A(0.98)^n을 세우고 양변에 상용로그를 취해 값을 구한 뒤 반올림한다.",
    "decisiveStep": "log I_10 = 2.5140 = log 326.6으로부터 반올림 값 327을 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "상용로그",
      "l4": "실생활 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "일정 비율 감소 실생활 식을 세우고 상용로그 표 값으로 거듭제곱을 근사하는 서술형 문항"
    },
    "crossConceptKeys": [
      "H15-M1-01"
    ],
    "conditionKeys": [],
    "integrationPattern": "DOMAIN_INTEGRATION",
    "item4slot": {
      "given": [
        "상용로그"
      ],
      "goal": [
        "등식",
        "근삿값"
      ],
      "method": [
        "상용로그"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 8,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION",
    "conceptClusterKey": "H15-M1-04-EXP-LOG-SYM",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION",
      "H15-M1-04-EXP-LOG-SYM"
    ],
    "content": "[서술형 3] $a > 1$일 때, 두 곡선 $y = a^{x-1}$과 $y = \\log_a(x - 1)$이 직선 $y = -x + 7$과 만나는 점을 각각 $\\mathrm{A}, \\mathrm{B}$라 하자. 원점 $\\mathrm{O}(0, 0)$을 꼭짓점으로 하는 삼각형 $\\mathrm{OAB}$에서 $\\overline{\\mathrm{AB}} = 2\\sqrt{2}$일 때, 상수 $a$의 값과 삼각형 $\\mathrm{OAB}$의 넓이 $S$를 구하시오. (단, 점 $A$의 $x$좌표는 점 $B$의 $x$좌표보다 작다.)",
    "choices": [],
    "answer": "$a = 2$, $S = 7$",
    "solution": "두 함수 $y = a^{x-1}$과 $y = \\log_a(x - 1)$은 각각 $y = a^x$과 $y = \\log_a x$를 $x$축의 방향으로 $1$만큼 평행이동한 역함수 관계이므로 직선 $y = x - 1$에 대하여 대칭이다.\n직선 $y = -x + 7$은 기울기가 $-1$이므로 대칭축 $y = x - 1$과 수직이다. 두 직선의 교점 $\\mathrm{M}$을 구하면\n$$\nx - 1 = -x + 7 \\implies 2x = 8 \\implies x = 4, \\quad y = 3\n$$\n이므로 선분 $\\mathrm{AB}$의 중점은 $\\mathrm{M}(4, 3)$이다.\n직선 $\\mathrm{AB}$의 기울기가 $-1$이고 $\\overline{\\mathrm{AM}} = \\overline{\\mathrm{BM}} = \\frac{1}{2}\\overline{\\mathrm{AB}} = \\sqrt{2}$이므로, $\\mathrm{A}$는 $\\mathrm{M}$보다 왼쪽 위에($x$좌표 $-1$, $y$좌표 $+1$), $\\mathrm{B}$는 $\\mathrm{M}$보다 오른쪽 아래에($x$좌표 $+1$, $y$좌표 $-1$) 위치한다.\n$$\n\\mathrm{A}(3, 4), \\quad \\mathrm{B}(5, 2)\n$$\n점 $\\mathrm{A}(3, 4)$가 곡선 $y = a^{x-1}$ 위의 점이므로\n$$\na^{3-1} = 4 \\implies a^2 = 4 \\implies a = 2 \\quad (a > 1)\n$$\n삼각형 $\\mathrm{OAB}$의 넓이 $S$는 원점 $\\mathrm{O}(0, 0)$과 $\\mathrm{A}(3, 4)$, $\\mathrm{B}(5, 2)$를 꼭짓점으로 하므로\n$$\nS = \\frac{1}{2}|3 \\cdot 2 - 4 \\cdot 5| = \\frac{1}{2}|6 - 20| = 7\n$$\n따라서 $a = 2$, $S = 7$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "평행이동된 역함수 쌍과 수직인 직선의 교점·넓이를 구하는 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "EXP_LOG_SHIFT_SYM_TRIANGLE",
      "domain": "[-1, 8]",
      "elements": [
        "y = 2^(x-1) 및 y = log_2(x-1)",
        "대칭축 y = x - 1 점선",
        "직선 y = -x + 7",
        "교점 A(3, 4), B(5, 2), 중점 M(4, 3), 원점 O(0, 0)",
        "삼각형 OAB 변"
      ],
      "reason": "평행이동된 대칭축 y=x-1과 직선 y=-x+7의 수직 관계, 중점 M(4, 3)을 통해 A, B 좌표와 삼각형 OAB 넓이를 시각화한다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동된 대칭축 y = x - 1을 정확히 세우고 중점·거리 조건으로 두 좌표를 모두 구해야 하는 준킬러 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "두 곡선이 y = x - 1 대칭임을 이용해 직선 y = -x + 7과의 수직 중점 M(4, 3)을 찾고 AB = 2sqrt(2)로 A(3, 4), B(5, 2)를 구한다.",
    "decisiveStep": "대칭축이 y = x가 아니라 x축으로 1 평행이동한 y = x - 1임을 파악해 M(4, 3)을 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "역함수 관계",
      "l4": "지수함수와 로그함수의 대칭성"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "평행이동된 지수·로그 역함수 그래프와 수직 직선의 교점으로 삼각형 넓이를 구하는 서술형 문항"
    },
    "crossConceptKeys": [
      "H15-M1-03"
    ],
    "conditionKeys": [],
    "integrationPattern": "DOMAIN_INTEGRATION",
    "item4slot": {
      "given": [
        "지수함수",
        "로그함수",
        "직선",
        "삼각형",
        "길이"
      ],
      "goal": [
        "상수",
        "넓이"
      ],
      "method": [
        "대칭이동",
        "역함수",
        "중점"
      ],
      "condition": []
    },
    "hold": ""
  }
];
