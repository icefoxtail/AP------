/* 23_복성고_1학기_중간_고2_수학I_유사 */
window.examTitle = "23_복성고_1학기_중간_고2_수학I_유사";
window.examDisplayTitle = "23_복성고_1학기_중간_고2_수학I_유사";
window.examMeta = {
  "stem": "23_복성고_1학기_중간_고2_수학I_유사",
  "sourceArchiveFile": "original/high/h2/1mid/23_복성고_1학기_중간_고2_수학I.js",
  "examFolder": "1mid",
  "grade": "고2",
  "subject": "수학I",
  "curriculum": "2015",
  "questionCount": 22,
  "totalScore": 100,
  "generatedAt": "2026-11-19",
  "round": 1
};

window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "conceptClusterKey": "H15-M1-05-TRIG-SPECIAL",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_DEFINITION",
      "H15-M1-05-TRIG-SPECIAL"
    ],
    "content": "$6\\sin\\frac{\\pi}{6} - \\tan\\frac{\\pi}{4}$의 값은?",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "③",
    "solution": "특수각의 삼각함숫값을 대입하면 $\\sin\\frac{\\pi}{6} = \\frac{1}{2}$, $\\tan\\frac{\\pi}{4} = 1$이므로\n$$6\\sin\\frac{\\pi}{6} - \\tan\\frac{\\pi}{4} = 6 \\times \\frac{1}{2} - 1 = 3 - 1 = 2$$\n이다. 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도형이나 그래프 없이 수식 전개로 해결되는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식 변형 및 대수적 계산으로 완결되는 해설이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "특수각의 삼각비 값을 대입해 산술 계산만 수행하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "특수각 pi/6, pi/4의 사인·탄젠트 값을 대입해 일차식을 계산한다.",
    "decisiveStep": "sin(pi/6)=1/2과 tan(pi/4)=1을 정확히 대입하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 뜻",
      "l4": "삼각함수 값"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_QUADRANT_EVALUATION",
      "templateKey": "TPL_TRIG_SIGN_PYTHAGOREAN_RATIO",
      "why": "특수각의 삼각함숫값 계산 문항으로 삼각함수 값(H2-M1-RPM-032)에 매핑"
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
        "삼각비"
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
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-02",
    "subUnitKey": "H15-M1-02-LOGARITHM",
    "conceptClusterKey": "H15-M1-02-LOG-SUB",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-LOG-SUB"
    ],
    "content": "$\\log_2 24 - \\log_2 \\frac{3}{2}$의 값은?",
    "choices": [
      "$4$",
      "$3$",
      "$2$",
      "$1$",
      "$5$"
    ],
    "answer": "①",
    "solution": "밑이 $2$로 같은 두 로그의 차는 진수의 나눗셈으로 합칠 수 있다.\n$$\\log_2 24 - \\log_2 \\frac{3}{2} = \\log_2 \\left(24 \\div \\frac{3}{2}\\right) = \\log_2 \\left(24 \\times \\frac{2}{3}\\right) = \\log_2 16 = \\log_2 2^4 = 4$$\n따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도형이나 그래프 없이 수식 전개로 해결되는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식 변형 및 대수적 계산으로 완결되는 해설이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그의 뺄셈 공식 하나만 적용하면 즉시 계산되는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "밑이 같은 로그의 뺄셈 성질을 이용해 진수를 나누어 log_2 16을 계산한다.",
    "decisiveStep": "24 / (3/2) = 16으로 정리해 log_2 16=4를 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "곱·몫·거듭제곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LOG_IDENTITY_OPERATIONS",
      "templateKey": "TPL_LOG_INTEGER_DIFFERENCE_PRODUCT",
      "why": "밑이 같은 로그의 뺄셈 성질 적용 문항으로 H2-M1-RPM-009에 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "로그"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "로그"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-01",
    "subUnitKey": "H15-M1-01-EXPONENT",
    "conceptClusterKey": "H15-M1-01-RADICAL-EXP",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-01-RADICAL-EXP"
    ],
    "content": "$(\\sqrt[4]{25})^4 \\div \\sqrt{\\sqrt{5^8}} \\times 25^{0.25}$을 간단히 한 것은?",
    "choices": [
      "$1$",
      "$5^{-\\frac{1}{2}}$",
      "$5^{-1}$",
      "$5^{\\frac{1}{2}}$",
      "$5^{\\frac{3}{2}}$"
    ],
    "answer": "④",
    "solution": "각 항을 밑이 $5$인 거듭제곱으로 나타내면 다음과 같다.\n$$\\begin{aligned}\n(\\sqrt[4]{25})^4 &= 25 = 5^2 \\\\\n\\sqrt{\\sqrt{5^8}} &= \\left(5^8\\right)^{\\frac{1}{4}} = 5^2 \\\\\n25^{0.25} &= (5^2)^{\\frac{1}{4}} = 5^{\\frac{1}{2}}\n\\end{aligned}$$\n따라서 구하는 식의 값은\n$$5^2 \\div 5^2 \\times 5^{\\frac{1}{2}} = 5^{2 - 2 + \\frac{1}{2}} = 5^{\\frac{1}{2}}$$\n이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도형이나 그래프 없이 수식 전개로 해결되는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식 변형 및 대수적 계산으로 완결되는 해설이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 가지 지수·거듭제곱근 표기를 동일 밑으로 통일해 계산하는 기본 문항이다.",
    "level": "중",
    "primaryMethod": "거듭제곱근과 소수 지수를 모두 밑 5의 유리수 지수로 바꾼 뒤 지수법칙으로 계산한다.",
    "decisiveStep": "중첩 근호와 25^0.25를 각각 5^2, 5^(1/2)로 변환해 지수를 합산하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수법칙",
      "l4": "지수식 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EXPONENT_LAW_APPLICATION",
      "templateKey": "TPL_EXPONENT_LAW_EVALUATION",
      "why": "거듭제곱근과 유리수 지수를 밑 5로 통일해 식을 계산하는 문항으로 H2-M1-RPM-005에 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "거듭제곱근",
        "거듭제곱"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "지수법칙"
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
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "conceptClusterKey": "H15-M1-05-TRIG-REL",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_RELATION",
      "H15-M1-05-TRIG-REL"
    ],
    "content": "$\\tan\\theta = 4$일 때, $\\frac{1}{\\cos^2\\theta}$의 값은?",
    "choices": [
      "$\\frac{1}{17}$",
      "$17$",
      "$16$",
      "$\\frac{1}{16}$",
      "$15$"
    ],
    "answer": "②",
    "solution": "$\\sin^2\\theta + \\cos^2\\theta = 1$의 양변을 $\\cos^2\\theta$로 나누면 $\\tan^2\\theta + 1 = \\frac{1}{\\cos^2\\theta}$이다.\n$\\tan\\theta = 4$를 대입하면\n$$\\frac{1}{\\cos^2\\theta} = 1 + \\tan^2\\theta = 1 + 4^2 = 17$$\n이다. 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도형이나 그래프 없이 수식 전개로 해결되는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식 변형 및 대수적 계산으로 완결되는 해설이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각함수의 상호관계 항등식 하나에 수치를 바로 대입하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "항등식 1+tan^2 theta = 1/cos^2 theta에 tan theta=4를 대입한다.",
    "decisiveStep": "1/cos^2 theta = 1 + tan^2 theta 관계식을 바로 떠올려 대입하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 성질",
      "l4": "삼각함수 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_IDENTITY_RELATIONS",
      "templateKey": "TPL_TRIG_RATIONAL_IDENTITY_RECOVERY",
      "why": "tan theta로부터 1/cos^2 theta = 1+tan^2 theta를 구하는 삼각함수 관계 문항으로 H2-M1-RPM-034에 매핑"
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
        "삼각함수의상호관계"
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
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-01",
    "subUnitKey": "H15-M1-01-EXPONENT",
    "conceptClusterKey": "H15-M1-01-RADICAL-DEF",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-01-RADICAL-DEF"
    ],
    "content": "다음 중 옳지 않은 것은?",
    "choices": [
      "$36$의 제곱근은 $6, -6$이다.",
      "$-81$의 네제곱근 중 실수인 것은 없다.",
      "$(-2)^3$의 세제곱근 중 실수인 것은 $-2$이다.",
      "$\\sqrt{16}$의 네제곱근 중 실수인 것은 $\\pm\\sqrt{2}$이다.",
      "$-64$의 세제곱근은 $1$개다."
    ],
    "answer": "⑤",
    "solution": "각 선지를 거듭제곱근의 정의로 확인한다.\n\n\n① $x^2 = 36$의 근은 $x = 6, -6$이므로 옳다.\n\n\n② 실수의 네제곱은 항상 $0$ 이상이므로 $x^4 = -81$의 실근은 없다. 따라서 옳다.\n\n\n③ $(-2)^3 = -8$이고, $x^3 = -8$의 실근은 $-2$뿐이므로 옳다.\n\n\n④ $\\sqrt{16} = 4$이고, $x^4 = 4$의 실근은 $x = \\pm\\sqrt[4]{4} = \\pm\\sqrt{2}$이므로 옳다.\n\n\n⑤ $-64$의 세제곱근은 방정식 $x^3 = -64$, 즉 $(x+4)(x^2-4x+16) = 0$의 근이므로 실근 $-4$와 서로 다른 두 허근 $2 \\pm 2\\sqrt{3}i$까지 총 $3$개이다. 따라서 $1$개라고 한 ⑤가 옳지 않다.\n\n\n정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도형이나 그래프 없이 수식 전개로 해결되는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식 변형 및 대수적 계산으로 완결되는 해설이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "거듭제곱근의 실근 개수와 복소수 근 개수의 함정을 판별하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "거듭제곱근의 전체 개수(복소수 n개)와 실수인 거듭제곱근 개수를 구별해 옳지 않은 선지를 판별한다.",
    "decisiveStep": "-64의 세제곱근 중 실수인 것이 1개일 뿐 전체 세제곱근은 3개임을 구별하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "거듭제곱근",
      "l4": "n제곱근"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "거듭제곱근의 개수와 실근 판별 문항으로 H2-M1-RPM-001(RPM_ONLY)에 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "거듭제곱근"
      ],
      "goal": [
        "판정"
      ],
      "method": [
        "거듭제곱근"
      ],
      "condition": []
    },
    "hold": "RPM_ONLY: 현재 ACTIVE에 안전한 대응 machine key가 확정되지 않음"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": null,
    "conceptClusterKey": "H15-M1-03-EXPFUNC-SHIFT",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPFUNC-SHIFT"
    ],
    "content": "함수 $y = 3^x$의 그래프를 $x$축의 방향으로 $-1$만큼, $y$축의 방향으로 $4$만큼 평행이동한 그래프가 점 $(1, a)$를 지날 때, 상수 $a$의 값은?",
    "choices": [
      "$13$",
      "$7$",
      "$10$",
      "$11$",
      "$15$"
    ],
    "answer": "①",
    "solution": "함수 $y = 3^x$의 그래프를 $x$축의 방향으로 $-1$만큼, $y$축의 방향으로 $4$만큼 평행이동한 함수의 식은\n$$y = 3^{x - (-1)} + 4 = 3^{x+1} + 4$$\n이다. 이 그래프가 점 $(1, a)$를 지나므로 $x=1, y=a$를 대입하면\n$$a = 3^{1+1} + 4 = 3^2 + 4 = 9 + 4 = 13$$\n이다. 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도형이나 그래프 없이 수식 전개로 해결되는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식 변형 및 대수적 계산으로 완결되는 해설이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수함수의 평행이동 식에 한 점의 좌표를 대입하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "y=3^x를 평행이동한 식 y=3^(x+1)+4에 점 (1, a)를 대입해 상수 a를 구한다.",
    "decisiveStep": "x축 방향 -1 평행이동 시 x+1이 대입됨을 적용해 a=3^2+4를 계산하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 그래프",
      "l4": "평행이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
      "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION",
      "why": "지수함수 그래프의 평행이동 문항으로 H2-M1-RPM-014(DIRECT_BINDING_GAP)에 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "지수함수",
        "점"
      ],
      "goal": [
        "매개변수"
      ],
      "method": [
        "평행이동"
      ],
      "condition": []
    },
    "hold": "DIRECT_BINDING_GAP: PT/TPL은 ACTIVE지만 exact curriculum+L1+L2 binding이 없음"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": null,
    "conceptClusterKey": "H15-M1-04-LOGFUNC-PROP",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGFUNC-PROP"
    ],
    "content": "로그함수 $y = \\log_2(x-4) + 3$에 대한 설명으로 옳은 것은?",
    "choices": [
      "정의역은 $\\{x \\mid x < 4\\}$이다.",
      "그래프는 점 $(5, 4)$를 지난다.",
      "$x$의 값이 증가할 때, $y$의 값은 감소하는 함수이다.",
      "그래프의 점근선은 직선 $x = 4$이다.",
      "그래프는 $y = -\\log_2 x$의 그래프를 평행이동하여 겹칠 수 있다."
    ],
    "answer": "④",
    "solution": "함수 $y = \\log_2(x-4) + 3$의 성질을 확인한다.\n- 진수 조건 $x - 4 > 0$이므로 정의역은 $\\{x \\mid x > 4\\}$이고 점근선은 직선 $x = 4$이다. (① 거짓, ④ 참)\n- $x = 5$일 때 $y = \\log_2 1 + 3 = 3$이므로 점 $(5, 3)$을 지난다. (② 거짓)\n- 밑이 $2 > 1$이므로 $x$가 증가할 때 $y$도 증가한다. (③ 거짓)\n- $y = -\\log_2 x$는 감소함수이므로 평행이동만으로 증가함수인 $y = \\log_2(x-4)+3$과 겹칠 수 없다. (⑤ 거짓)\n\n\n따라서 옳은 것은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그함수의 정의역, 점근선, 단조성을 판별하는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "LOG_GRAPH",
      "elements": [
        "곡선 y=log_2(x-4)+3 증가 개형",
        "점근선 x=4 점선",
        "점 (5, 3) 표시"
      ],
      "reason": "점근선 x=4와 정점 (5, 3), 증가 개형을 그래프로 확인한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그함수의 기본 그래프 성질을 종합 판별하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "로그함수 y=log_2(x-4)+3의 정의역, 점근선, 지나는 점, 단조성을 각각 확인해 옳은 것을 고른다.",
    "decisiveStep": "진수 x-4=0에서 점근선 x=4를 확인하고 다른 선지의 오류를 배제하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 그래프",
      "l4": "증가·감소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
      "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT",
      "why": "로그함수의 정의역·점근선·증감 성질 판별 문항으로 H2-M1-RPM-021(DIRECT_BINDING_GAP)에 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "로그함수"
      ],
      "goal": [
        "판정"
      ],
      "method": [
        "로그함수",
        "정의역",
        "점근선",
        "평행이동"
      ],
      "condition": []
    },
    "hold": "DIRECT_BINDING_GAP: PT/TPL은 ACTIVE지만 exact curriculum+L1+L2 binding이 없음"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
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
    "conceptClusterKey": "H15-M1-01-EXP-DIV",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-01-EXP-DIV"
    ],
    "content": "실수 $x, y$에 대하여 $5^x = 16$, $40^y = 64$일 때, $\\frac{4}{x} - \\frac{6}{y}$의 값은?",
    "choices": [
      "$-5$",
      "$-3$",
      "$-1$",
      "$1$",
      "$3$"
    ],
    "answer": "②",
    "solution": "$16 = 2^4$, $64 = 2^6$이므로 주어진 두 등식을 지수의 역수로 정리하면\n$$\\begin{aligned}\n5^x = 2^4 &\\implies 5 = 2^{\\frac{4}{x}} \\\\\n40^y = 2^6 &\\implies 40 = 2^{\\frac{6}{y}}\n\\end{aligned}$$\n이다. 첫째 식을 둘째 식으로 변변 나누면\n$$\\frac{5}{40} = \\frac{2^{\\frac{4}{x}}}{2^{\\frac{6}{y}}} = 2^{\\frac{4}{x} - \\frac{6}{y}}$$\n이고 좌변은 $\\frac{1}{8} = 2^{-3}$이므로\n$$2^{\\frac{4}{x} - \\frac{6}{y}} = 2^{-3} \\implies \\frac{4}{x} - \\frac{6}{y} = -3$$\n이다. 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도형이나 그래프 없이 수식 전개로 해결되는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식 변형 및 대수적 계산으로 완결되는 해설이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수 등식을 역수 지수로 변환한 뒤 나눗셈으로 지수의 차를 구하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "5^x=2^4과 40^y=2^6을 각각 5=2^(4/x), 40=2^(6/y)로 고쳐 변변 나누어 4/x-6/y를 구한다.",
    "decisiveStep": "5/40 = 1/8 = 2^(-3)으로부터 지수 차 4/x - 6/y = -3을 바로 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수법칙",
      "l4": "조건식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EXPONENT_LAW_APPLICATION",
      "templateKey": "TPL_EXPONENT_LAW_RECIPROCAL_POWER",
      "why": "5=2^(4/x), 40=2^(6/y) 역수 지수 변환으로 4/x-6/y를 구하는 문항으로 H2-M1-RPM-006에 매핑"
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
        "실수"
      ]
    },
    "hold": ""
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "conceptClusterKey": "H15-M1-05-SECTOR-ANGLE",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_DEFINITION",
      "H15-M1-05-SECTOR-ANGLE"
    ],
    "content": "호의 길이가 $6\\pi\\,\\mathrm{cm}$이고 넓이가 $24\\pi\\,\\mathrm{cm}^2$인 부채꼴의 중심각의 크기는?",
    "choices": [
      "$\\frac{\\pi}{3}$",
      "$\\frac{\\pi}{2}$",
      "$\\frac{3}{4}\\pi$",
      "$\\frac{5}{6}\\pi$",
      "$\\pi$"
    ],
    "answer": "③",
    "solution": "부채꼴의 반지름의 길이를 $r\\,\\mathrm{cm}$, 중심각의 크기를 $\\theta$ (라디안)라 하면 호의 길이 $l = 6\\pi$, 넓이 $S = 24\\pi$이므로\n$$S = \\frac{1}{2} r l \\implies 24\\pi = \\frac{1}{2} \\times r \\times 6\\pi = 3\\pi r \\implies r = 8$$\n이다. 이를 $l = r\\theta$에 대입하면\n$$6\\pi = 8\\theta \\implies \\theta = \\frac{6\\pi}{8} = \\frac{3}{4}\\pi$$\n이다. 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "부채꼴의 호의 길이와 넓이로 중심각을 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "SECTOR",
      "elements": [
        "반지름 r=8",
        "호의 길이 l=6π",
        "중심각 θ=3π/4 표기"
      ],
      "reason": "부채꼴의 반지름 r=8과 중심각 θ=3π/4의 관계를 확인한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부채꼴의 호의 길이와 넓이 공식을 연립해 중심각을 구하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "부채꼴 넓이 공식 S=(1/2)rl에서 반지름 r=8을 구한 뒤 l=r*theta로 중심각 theta를 계산한다.",
    "decisiveStep": "S=(1/2)rl로부터 반지름 r=8을 먼저 구해 중심각으로 연결하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "일반각과 호도법",
      "l4": "호도법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_RADIAN_SECTOR_GEOMETRY",
      "templateKey": "TPL_SECTOR_RADIUS_FROM_AREA_ARC",
      "why": "호의 길이와 넓이로부터 부채꼴 반지름과 중심각을 구하는 문항으로 H2-M1-RPM-030에 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "부채꼴",
        "호",
        "길이",
        "넓이"
      ],
      "goal": [
        "각"
      ],
      "method": [
        "부채꼴",
        "호도법"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-02",
    "subUnitKey": "H15-M1-02-LOGARITHM",
    "conceptClusterKey": "H15-M1-02-LOG-VIETA-SUM",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-LOG-VIETA-SUM"
    ],
    "content": "이차방정식 $x^2 - 12x + 6 = 0$의 두 근이 각각 $\\log_2 a$, $\\log_2 b$일 때, $\\log_a b + \\log_b a$의 값은? (단, $a, b$는 $1$이 아닌 양수이다.)",
    "choices": [
      "$18$",
      "$19$",
      "$20$",
      "$21$",
      "$22$"
    ],
    "answer": "⑤",
    "solution": "$u = \\log_2 a$, $v = \\log_2 b$라 두면 근과 계수의 관계에 의해\n$$u + v = 12, \\quad uv = 6$$\n이다. 밑변환 공식을 적용하면\n$$\\log_a b + \\log_b a = \\frac{\\log_2 b}{\\log_2 a} + \\frac{\\log_2 a}{\\log_2 b} = \\frac{v}{u} + \\frac{u}{v} = \\frac{u^2 + v^2}{uv}$$\n이다. $u^2 + v^2 = (u+v)^2 - 2uv = 12^2 - 2 \\times 6 = 144 - 12 = 132$이므로\n$$\\log_a b + \\log_b a = \\frac{132}{6} = 22$$\n이다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도형이나 그래프 없이 수식 전개로 해결되는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식 변형 및 대수적 계산으로 완결되는 해설이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근과 계수의 관계, 로그 밑변환, 대칭식 변형을 연쇄 적용하는 중상위 문항이다.",
    "level": "상",
    "primaryMethod": "두 근 u=log_2 a, v=log_2 b의 합과 곱을 구한 뒤 밑변환으로 식을 (u^2+v^2)/(uv)로 바꾸어 계산한다.",
    "decisiveStep": "log_a b + log_b a를 밑 2로 변환해 대칭식 (u^2+v^2)/(uv)로 통분하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "밑의 변환"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LOG_IDENTITY_OPERATIONS",
      "templateKey": "TPL_LOG_BASE_CHANGE_PARAMETER",
      "why": "두 근을 매개변수로 두고 밑변환 공식으로 식의 값을 구하는 문항으로 H2-M1-RPM-010에 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "이차방정식",
        "로그"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "근과계수의관계",
        "밑변환",
        "곱셈공식"
      ],
      "condition": [
        "양수"
      ]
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
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "conceptClusterKey": "H15-M1-05-QUADRANT-HALF",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_DEFINITION",
      "H15-M1-05-QUADRANT-HALF"
    ],
    "content": "$\\frac{3}{2}\\pi < \\theta < 2\\pi$일 때, <보기>에서 옳은 것만을 있는 대로 고른 것은?\n\n\n<보기>\nㄱ. $\\sin\\theta < \\cos\\theta$\nㄴ. $\\sin\\frac{\\theta}{2} < 0$\nㄷ. $\\tan\\theta - \\cos\\theta < 0$",
    "choices": [
      "ㄱ",
      "ㄱ, ㄷ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "②",
    "solution": "$\\frac{3}{2}\\pi < \\theta < 2\\pi$이므로 $\\theta$는 제$4$사분면의 각이다. 따라서 $\\sin\\theta < 0$, $\\cos\\theta > 0$, $\\tan\\theta < 0$이다.\n\n\nㄱ. $\\sin\\theta < 0 < \\cos\\theta$이므로 $\\sin\\theta < \\cos\\theta$는 참이다.\n\n\nㄴ. $\\frac{3}{4}\\pi < \\frac{\\theta}{2} < \\pi$이므로 $\\frac{\\theta}{2}$는 제$2$사분면의 각이다. 제$2$사분면에서 사인값은 양수이므로 $\\sin\\frac{\\theta}{2} > 0$이다. 따라서 거짓이다.\n\n\nㄷ. $\\tan\\theta < 0$이고 $\\cos\\theta > 0$이므로 $\\tan\\theta - \\cos\\theta < 0$이다. 따라서 참이다.\n\n\n옳은 것은 ㄱ, ㄷ이므로 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도형이나 그래프 없이 수식 전개로 해결되는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식 변형 및 대수적 계산으로 완결되는 해설이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 각과 반각의 사분면 부호를 비교하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "제4사분면 각 theta와 반각 theta/2(제2사분면)의 사분면 위치를 파악해 삼각함수 부호를 판별한다.",
    "decisiveStep": "3pi/4 < theta/2 < pi가 제2사분면임을 확인해 sin(theta/2)>0으로 ㄴ을 거짓 판정하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 뜻",
      "l4": "삼각함수 값"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_QUADRANT_EVALUATION",
      "templateKey": "TPL_TRIG_SIGN_PYTHAGOREAN_RATIO",
      "why": "제4사분면 각과 반각의 사분면 부호 판별 문항으로 H2-M1-RPM-032에 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각함수"
      ],
      "goal": [
        "판정"
      ],
      "method": [
        "삼각함수",
        "부등식"
      ],
      "condition": [
        "범위"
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
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-01",
    "subUnitKey": "H15-M1-01-EXPONENT",
    "conceptClusterKey": "H15-M1-01-EXP-SYMMETRIC",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-01-EXP-SYMMETRIC"
    ],
    "content": "실수 $x, y$에 대하여 $3^x + 3^y = 90$, $3^{\\frac{x}{2}} + 3^{\\frac{y}{2}} = 12$일 때, $x+y$의 값은?",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "④",
    "solution": "$u = 3^{\\frac{x}{2}}$, $v = 3^{\\frac{y}{2}}$라 두면 $u > 0$, $v > 0$이고 주어진 조건은\n$$u^2 + v^2 = 90, \\quad u + v = 12$$\n이다. $(u+v)^2 = u^2 + v^2 + 2uv$이므로\n$$12^2 = 90 + 2uv \\implies 144 = 90 + 2uv \\implies 2uv = 54 \\implies uv = 27$$\n이다. (실제로 $u, v$는 $t^2 - 12t + 27 = (t-3)(t-9) = 0$의 두 양근 $3, 9$로 존재한다.)\n따라서\n$$uv = 3^{\\frac{x}{2}} \\cdot 3^{\\frac{y}{2}} = 3^{\\frac{x+y}{2}} = 27 = 3^3$$\n이므로 $\\frac{x+y}{2} = 3$, 즉 $x + y = 6$이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도형이나 그래프 없이 수식 전개로 해결되는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식 변형 및 대수적 계산으로 완결되는 해설이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수 식의 반각 치환과 대칭식 곱셈 공식을 연결하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "u=3^(x/2), v=3^(y/2)로 치환해 u^2+v^2=90, u+v=12로부터 uv=27을 구해 x+y를 계산한다.",
    "decisiveStep": "곱셈 공식 변형으로 uv=3^((x+y)/2)=27=3^3을 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수법칙",
      "l4": "지수식 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EXPONENT_LAW_APPLICATION",
      "templateKey": "TPL_EXPONENT_LAW_EVALUATION",
      "why": "지수 치환과 곱셈 공식으로 식의 값을 구하는 지수식 계산 문항으로 H2-M1-RPM-005에 매핑"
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
        "합"
      ],
      "method": [
        "치환",
        "곱셈공식",
        "지수법칙"
      ],
      "condition": [
        "실수"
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
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": null,
    "conceptClusterKey": "H15-M1-03-EXPFUNC-AREA",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPFUNC-AREA"
    ],
    "content": "두 함수 $y = 3^x$, $y = 27 \\times 3^x$의 그래프와 두 직선 $y = 1$, $y = 9$로 둘러싸인 부분의 넓이는?",
    "choices": [
      "$24$",
      "$18$",
      "$20$",
      "$27$",
      "$30$"
    ],
    "answer": "①",
    "solution": "$27 \\times 3^x = 3^{x+3}$이므로 곡선 $y = 27 \\times 3^x$는 곡선 $y = 3^x$의 그래프를 $x$축의 방향으로 $-3$만큼 평행이동한 그래프이다.\n따라서 같은 높이 $y = k$ ($1 \\le k \\le 9$)에서 두 곡선이 만나는 두 점의 $x$좌표는 각각 $\\log_3 k$와 $\\log_3 k - 3$이므로 가로 선분의 길이는 항상 $3$으로 일정하다.\n\n\n결국 둘러싸인 부분의 넓이는 가로의 길이가 $3$, 세로의 길이가 $9 - 1 = 8$인 직사각형의 넓이와 같으므로\n$$3 \\times 8 = 24$$\n이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "평행이동된 두 지수함수와 두 직선으로 둘러싸인 넓이를 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "COORD_GRAPH",
      "elements": [
        "곡선 y=3^x",
        "곡선 y=3^(x+3)",
        "수평선 y=1, y=9",
        "수평 거리 3 지시선",
        "둘러싸인 영역 빗금"
      ],
      "reason": "x축 방향 평행이동 폭 3과 높이 8로 직사각형 넓이와 같음을 확인한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수함수의 평행이동 대칭성을 이용해 곡선으로 둘러싸인 넓이를 구하는 중상위 문항이다.",
    "level": "상",
    "primaryMethod": "27*3^x=3^(x+3)이 3^x의 x축 방향 -3 평행이동임을 이용해 잘라 붙이기로 직사각형 넓이 3*(9-1)을 구한다.",
    "decisiveStep": "두 곡선의 수평 거리 차가 항상 3으로 일정함을 파악해 직사각형 넓이로 환원하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 그래프",
      "l4": "평행이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
      "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION",
      "why": "지수함수 평행이동으로 둘러싸인 영역의 넓이를 구하는 문항으로 H2-M1-RPM-014(DIRECT_BINDING_GAP)에 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "지수함수",
        "직선"
      ],
      "goal": [
        "넓이"
      ],
      "method": [
        "평행이동",
        "넓이"
      ],
      "condition": []
    },
    "hold": "DIRECT_BINDING_GAP: PT/TPL은 ACTIVE지만 exact curriculum+L1+L2 binding이 없음"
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
    "standardUnitKey": "H15-M1-02",
    "subUnitKey": "H15-M1-02-LOGARITHM",
    "conceptClusterKey": "H15-M1-02-COMMONLOG-SOUND",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-COMMONLOG-SOUND"
    ],
    "content": "음원에서 떨어진 거리가 $d_1\\,\\mathrm{m}$, $d_2\\,\\mathrm{m}$인 두 지점에서 소리의 크기를 각각 $S_1\\,\\mathrm{dB}$, $S_2\\,\\mathrm{dB}$이라 하면\n$$S_2 = S_1 + 20\\log\\frac{d_1}{d_2}$$\n인 관계가 성립한다고 한다. 스피커에서 $4\\,\\mathrm{m}$ 떨어진 곳의 소리의 크기가 $90\\,\\mathrm{dB}$일 때, 이 스피커에서 $200\\,\\mathrm{m}$ 떨어진 곳의 소리의 크기는? (단, $\\log 2 = 0.30$으로 계산한다.)",
    "choices": [
      "$52\\,\\mathrm{dB}$",
      "$54\\,\\mathrm{dB}$",
      "$56\\,\\mathrm{dB}$",
      "$58\\,\\mathrm{dB}$",
      "$60\\,\\mathrm{dB}$"
    ],
    "answer": "③",
    "solution": "$d_1 = 4$, $S_1 = 90$, $d_2 = 200$을 주어진 식에 대입하면\n$$\\begin{aligned}\nS_2 &= 90 + 20\\log\\frac{4}{200} = 90 + 20\\log\\frac{2}{100} \\\\\n&= 90 + 20(\\log 2 - 2) \\\\\n&= 90 + 20(0.30 - 2) \\\\\n&= 90 + 20(-1.70) = 90 - 34 = 56\n\\end{aligned}$$\n이다. 따라서 소리의 크기는 $56\\,\\mathrm{dB}$이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도형이나 그래프 없이 수식 전개로 해결되는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식 변형 및 대수적 계산으로 완결되는 해설이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 상용로그 실생활 공식에 수치를 대입해 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "주어진 공식에 d_1=4, S_1=90, d_2=200을 대입하고 log(2/100)=log 2 - 2로 정리해 계산한다.",
    "decisiveStep": "4/200 = 2/100으로 약분해 주어진 log 2 = 0.30 값을 대입하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "상용로그",
      "l4": "상용로그표·자릿수"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "상용로그 실생활 식 대입 계산 문항으로 H2-M1-RPM-011(RPM_ONLY)에 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "상용로그",
        "등식"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "상용로그",
        "로그"
      ],
      "condition": []
    },
    "hold": "RPM_ONLY: 현재 ACTIVE에 안전한 대응 machine key가 확정되지 않음"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
    "conceptClusterKey": "H15-M1-03-EXPINEQ-DECAY",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
      "H15-M1-03-EXPINEQ-DECAY"
    ],
    "content": "어떤 태블릿의 가격은 매년 전년에 비해 $10\\%$씩 떨어진다고 한다. $2024$년에 $100$만 원인 태블릿의 가격이 처음으로 $25$만 원 이하가 되는 해는? (단, $\\log 2 = 0.30$, $\\log 3 = 0.48$로 계산한다.)",
    "choices": [
      "$2035$년",
      "$2036$년",
      "$2037$년",
      "$2038$년",
      "$2039$년"
    ],
    "answer": "⑤",
    "solution": "$2024$년부터 $n$년 후의 태블릿 가격은 $100(1 - 0.1)^n = 100(0.9)^n$만 원이다. 처음으로 $25$만 원 이하가 되는 조건은\n$$100(0.9)^n \\le 25 \\implies (0.9)^n \\le 0.25 = \\frac{1}{4}$$\n이다. 양변에 상용로그를 취하면\n$$\\begin{aligned}\nn\\log 0.9 &\\le \\log \\frac{1}{4} \\\\\nn(2\\log 3 - 1) &\\le -2\\log 2 \\\\\nn(2 \\times 0.48 - 1) &\\le -2 \\times 0.30 \\\\\n-0.04n &\\le -0.60 \\\\\nn &\\ge 15\n\\end{aligned}$$\n이다. 따라서 최소의 자연수 $n$은 $15$이고, 구하는 해는 $2024 + 15 = 2039$년이다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도형이나 그래프 없이 수식 전개로 해결되는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식 변형 및 대수적 계산으로 완결되는 해설이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수적 감소 모델링과 상용로그 부등식의 음수 나눗셈 부호 처리를 함께 묻는 문항이다.",
    "level": "상",
    "primaryMethod": "매년 10% 감가 식 100*(0.9)^n <= 25에 상용로그를 취해 음수 계수 -0.04로 나누어 최소 정수 n을 구한다.",
    "decisiveStep": "log 0.9 = 2log 3 - 1 = -0.04가 음수이므로 부등호 방향을 뒤집어 n>=15를 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수부등식",
      "l4": "밑의 범위에 따른 부등호"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EXPONENTIAL_INEQUALITY",
      "templateKey": "TPL_EXPONENTIAL_DECAY_INVERSE_BOUND",
      "why": "매년 10% 감가 지수부등식에 상용로그를 적용하는 문항으로 H2-M1-RPM-017에 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "지수부등식"
      ],
      "goal": [
        "최솟값"
      ],
      "method": [
        "상용로그",
        "지수부등식"
      ],
      "condition": [
        "자연수"
      ]
    },
    "hold": ""
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-02",
    "subUnitKey": "H15-M1-02-LOGARITHM",
    "conceptClusterKey": "H15-M1-02-LOG-MULT",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-LOG-MULT"
    ],
    "content": "$\\log_2 27 \\times \\log_3 \\frac{a}{\\sqrt[3]{2}}$의 값이 $11$의 배수인 자연수가 되도록 하는 가장 작은 자연수 $a$의 값은?",
    "choices": [
      "$8$",
      "$16$",
      "$24$",
      "$32$",
      "$48$"
    ],
    "answer": "②",
    "solution": "밑변환 공식을 이용해 주어진 식을 정리하면\n$$\\begin{aligned}\n\\log_2 27 \\times \\log_3 \\frac{a}{\\sqrt[3]{2}} &= (3\\log_2 3) \\times \\left(\\log_3 a - \\frac{1}{3}\\log_3 2\\right) \\\\\n&= 3\\log_2 3 \\cdot \\log_3 a - \\log_2 3 \\cdot \\log_3 2 \\\\\n&= 3\\log_2 a - 1\n\\end{aligned}$$\n이다. 이 값이 $11$의 배수인 자연수 $11k$ ($k$는 자연수)가 되려면\n$$3\\log_2 a - 1 = 11k \\implies \\log_2 a = \\frac{11k + 1}{3}$$\n이어야 한다. $a$가 자연수이고 $3\\log_2 a$가 자연수이므로 $a = 2^m$ ($m$은 자연수) 꼴이거나 $11k+1$이 $3$의 배수인 경우를 확인한다. ($11k+1 = 3m$이면 $a = 2^m$)\n- $k = 1$일 때: $11(1) + 1 = 12 = 3 \\times 4 \\implies m = 4$, 즉 $a = 2^4 = 16$이다.\n(만약 $k \\ge 2$이면 $\\log_2 a \\ge \\frac{23}{3} > 4$이므로 $a > 16$이다.)\n\n\n따라서 가장 작은 자연수 $a$는 $16$이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도형이나 그래프 없이 수식 전개로 해결되는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식 변형 및 대수적 계산으로 완결되는 해설이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그 곱을 밑변환으로 단순화하고 배수 조건에서 최소 자연수를 찾는 중상위 문항이다.",
    "level": "상",
    "primaryMethod": "밑변환 공식으로 식을 3log_2 a - 1로 정리한 뒤 11k+1=3m을 만족하는 최소 자연수 a=16을 구한다.",
    "decisiveStep": "3log_2 a - 1 = 11k에서 k=1일 때 log_2 a=4를 얻어 최소 a=16을 결정하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "밑의 변환"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LOG_IDENTITY_OPERATIONS",
      "templateKey": "TPL_LOG_BASE_CHANGE_PARAMETER",
      "why": "밑변환으로 3log_2 a - 1을 정리해 조건을 만족하는 최소 자연수 a를 구하는 문항으로 H2-M1-RPM-010에 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "로그"
      ],
      "goal": [
        "최솟값"
      ],
      "method": [
        "밑변환",
        "로그",
        "배수"
      ],
      "condition": [
        "자연수"
      ]
    },
    "hold": ""
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-02",
    "subUnitKey": "H15-M1-02-LOGARITHM",
    "conceptClusterKey": "H15-M1-02-LOG-EXTREMUM",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-LOG-EXTREMUM"
    ],
    "content": "$x > 1$, $y > 1$이고 $2\\log_x y - \\log_y x + 1 = 0$일 때, $6y^2 - x^2$의 최댓값은?",
    "choices": [
      "$3$",
      "$5$",
      "$7$",
      "$9$",
      "$11$"
    ],
    "answer": "④",
    "solution": "$x > 1$, $y > 1$이므로 $t = \\log_x y > 0$이고 $\\log_y x = \\frac{1}{t}$이다. 주어진 방정식에 대입하면\n$$\\begin{aligned}\n2t - \\frac{1}{t} + 1 &= 0 \\\\\n2t^2 + t - 1 &= 0 \\\\\n(2t - 1)(t + 1) &= 0\n\\end{aligned}$$\n이다. $t > 0$이므로 $t = \\frac{1}{2}$, 즉 $\\log_x y = \\frac{1}{2}$에서 $y = x^{\\frac{1}{2}}$, $y^2 = x$이다.\n\n\n이를 구하는 식에 대입하면 ($x > 1$)\n$$6y^2 - x^2 = 6x - x^2 = -(x - 3)^2 + 9$$\n이다. $x = 3 > 1$ (이때 $y = \\sqrt{3} > 1$)이 범위에 포함되므로 최댓값은 $9$이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도형이나 그래프 없이 수식 전개로 해결되는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식 변형 및 대수적 계산으로 완결되는 해설이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "B34",
    "difficultyReason": "로그 역수 방정식으로 두 변수 관계식을 도출하고 제한 범위 이차식의 최댓값을 구하는 문항이다.",
    "level": "상",
    "primaryMethod": "t=log_x y(>0)로 치환해 2t^2+t-1=0에서 x=y^2을 얻고 6y^2-x^2=6x-x^2의 최댓값을 구한다.",
    "decisiveStep": "t=1/2로부터 y^2=x 관계를 끌어내어 일변수 이차식으로 바꾸는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "밑의 변환"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LOG_IDENTITY_OPERATIONS",
      "templateKey": "TPL_LOG_BASE_CHANGE_PARAMETER",
      "why": "t=log_x y 치환(밑변환 역수 관계)으로 이차식 최댓값을 구하는 문항으로 H2-M1-RPM-010에 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "로그",
        "등식"
      ],
      "goal": [
        "최댓값"
      ],
      "method": [
        "밑변환",
        "치환",
        "완전제곱식"
      ],
      "condition": [
        "범위"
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
    "points": 4.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": null,
    "conceptClusterKey": "H15-M1-03-EXPFUNC-COMP-MAXMIN",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPFUNC-COMP-MAXMIN"
    ],
    "content": "두 함수 $f(x) = 2^x - 2$와 $g(x) = 4^{-x+k} - 2$에 대하여 정의역이 $\\{x \\mid -1 \\le x \\le 1\\}$일 때, 함수 $(g \\circ f)(x)$의 최솟값이 $6$이다. 이때의 최댓값은?",
    "choices": [
      "$62$",
      "$60$",
      "$58$",
      "$56$",
      "$54$"
    ],
    "answer": "①",
    "solution": "합성함수 $(g \\circ f)(x)$의 식을 구하면\n$$(g \\circ f)(x) = g(f(x)) = 4^{-(2^x - 2) + k} - 2 = 4^{k + 2 - 2^x} - 2$$\n이다. 정의역 $-1 \\le x \\le 1$에서 $x$가 증가할수록 $2^x$는 증가하므로 지수 $k + 2 - 2^x$는 감소한다. 밑이 $4 > 1$이므로 $(g \\circ f)(x)$는 $[-1, 1]$에서 감소함수이다.\n\n\n따라서 $x = 1$일 때 최솟값을 가지므로\n$$4^{k + 2 - 2^1} - 2 = 4^k - 2 = 6 \\implies 4^k = 8$$\n이다. 한편 최댓값은 $x = -1$일 때 가지므로\n$$(g \\circ f)(-1) = 4^{k + 2 - 2^{-1}} - 2 = 4^{k + \\frac{3}{2}} - 2 = 4^{\\frac{3}{2}} \\cdot 4^k - 2 = 8 \\times 8 - 2 = 62$$\n이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도형이나 그래프 없이 수식 전개로 해결되는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식 변형 및 대수적 계산으로 완결되는 해설이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수함수의 합성과 합성함수의 단조성, 유리수 지수 계산을 결합한 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "합성함수 g(f(x))=4^(k+2-2^x)-2의 감소성을 확인해 x=1 최솟값에서 4^k=8을 구하고 x=-1에서 최댓값을 계산한다.",
    "decisiveStep": "합성 지수함수가 [-1, 1]에서 감소하므로 x=1 최소, x=-1 최대임을 판정하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 활용",
      "l4": "최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_EXTREMUM",
      "templateKey": "TPL_FUNCTION_EXTREMUM_INTERVAL_ENDPOINT",
      "why": "합성 지수함수의 닫힌구간 끝점 최댓값·최솟값 문항으로 H2-M1-RPM-019(FAMILY_BINDING_GAP)에 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "지수함수",
        "합성함수",
        "정의역"
      ],
      "goal": [
        "최댓값"
      ],
      "method": [
        "합성함수",
        "지수함수"
      ],
      "condition": [
        "닫힌구간"
      ]
    },
    "hold": "FAMILY_BINDING_GAP: PT는 ACTIVE지만 exact binding이 없음"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 4.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": null,
    "conceptClusterKey": "H15-M1-03-EXP-ORDER-INEQ",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXP-ORDER-INEQ"
    ],
    "content": "두 실수 $a, b$에 대하여 $b^2 < b < a$가 성립할 때, 세 수 $1$, $b^b$, $b^a$의 대소 관계를 옳게 나타낸 것은?",
    "choices": [
      "$b^b < b^a < 1$",
      "$b^b < 1 < b^a$",
      "$b^a < b^b < 1$",
      "$b^a < 1 < b^b$",
      "$1 < b^b < b^a$"
    ],
    "answer": "③",
    "solution": "$b^2 < b$에서 $b(b-1) < 0$이므로 $0 < b < 1$이다.\n밑 $b$가 $0 < b < 1$이므로 지수함수 $y = b^x$는 감소함수이다.\n또한 $0 < b < a$이므로 지수가 클수록 함숫값이 작아진다.\n$$b^a < b^b < b^0 = 1$$\n따라서 세 수의 대소 관계는 $b^a < b^b < 1$이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도형이나 그래프 없이 수식 전개로 해결되는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식 변형 및 대수적 계산으로 완결되는 해설이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "B23",
    "difficultyReason": "이차부등식으로 밑의 범위를 구하고 지수함수 감소성으로 대소를 비교하는 문항이다.",
    "level": "상",
    "primaryMethod": "b^2<b에서 0<b<1을 파악한 뒤 감소하는 지수함수 y=b^x에 0<b<a를 적용해 대소를 비교한다.",
    "decisiveStep": "0<b<1이므로 b^0=1 > b^b > b^a 순으로 부등호 방향이 반대가 됨을 판정하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 그래프",
      "l4": "증가·감소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
      "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT",
      "why": "밑 범위 0<b<1에 따른 지수함수 감소성 및 대소비교 문항으로 H2-M1-RPM-013(DIRECT_BINDING_GAP)에 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "거듭제곱",
        "부등식"
      ],
      "goal": [
        "대소비교"
      ],
      "method": [
        "이차부등식",
        "지수함수",
        "대소비교"
      ],
      "condition": [
        "실수"
      ]
    },
    "hold": "DIRECT_BINDING_GAP: PT/TPL은 ACTIVE지만 exact curriculum+L1+L2 binding이 없음"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 6,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "conceptClusterKey": "H15-M1-05-TRIG-CUBIC",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_RELATION",
      "H15-M1-05-TRIG-CUBIC"
    ],
    "content": "$\\theta$가 제$2$사분면의 각이고 $\\sin\\theta + \\cos\\theta = \\frac{1}{3}$일 때, $\\sin^3\\theta - \\cos^3\\theta$의 값을 구하고, 그 과정을 서술하시오.",
    "choices": [],
    "answer": "$\\frac{5\\sqrt{17}}{27}$",
    "solution": "$s = \\sin\\theta$, $c = \\cos\\theta$라 두면 $s + c = \\frac{1}{3}$이고 $s^2 + c^2 = 1$이다.\n양변을 제곱하면\n$$(s+c)^2 = s^2 + c^2 + 2sc = 1 + 2sc = \\frac{1}{9} \\implies 2sc = -\\frac{8}{9} \\implies sc = -\\frac{4}{9}$$\n이다. 이제 $(s-c)^2$을 구하면\n$$(s-c)^2 = s^2 + c^2 - 2sc = 1 - \\left(-\\frac{8}{9}\\right) = \\frac{17}{9}$$\n이고, $\\theta$가 제$2$사분면의 각이므로 $s = \\sin\\theta > 0$, $c = \\cos\\theta < 0$이다. 따라서 $s - c > 0$이므로\n$$s - c = \\frac{\\sqrt{17}}{3}$$\n이다. 곱셈 공식 $s^3 - c^3 = (s - c)(s^2 + sc + c^2)$에 대입하면\n$$\\sin^3\\theta - \\cos^3\\theta = \\frac{\\sqrt{17}}{3} \\left(1 - \\frac{4}{9}\\right) = \\frac{\\sqrt{17}}{3} \\times \\frac{5}{9} = \\frac{5\\sqrt{17}}{27}$$\n이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도형이나 그래프 없이 수식 전개로 해결되는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식 변형 및 대수적 계산으로 완결되는 해설이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각함수의 합으로부터 곱과 차를 순서대로 구해 세제곱 차를 계산하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "sin theta + cos theta = 1/3에서 곱 sin theta * cos theta = -4/9를 구하고 제2사분면 부호로 sin theta - cos theta를 정해 세제곱 차를 계산한다.",
    "decisiveStep": "제2사분면에서 sin theta - cos theta > 0임을 적용해 sqrt(17)/3을 선택하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 성질",
      "l4": "삼각함수 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_IDENTITY_RELATIONS",
      "templateKey": "TPL_TRIG_RATIONAL_IDENTITY_RECOVERY",
      "why": "sin theta + cos theta와 제2사분면 부호로 세제곱 차를 구하는 문항으로 H2-M1-RPM-034에 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "삼각함수",
        "등식"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "삼각함수의상호관계",
        "곱셈공식"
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
    "points": 6,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "H15-M1-04-LOGINEQ-QUADFUNC",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
      "H15-M1-04-LOGINEQ-QUADFUNC"
    ],
    "content": "직선 $y = \\frac{1}{2}x + 1$과 두 점 $(-3, 0)$, $(3, 0)$을 지나는 이차함수 $y = f(x)$의 그래프가 제$1$사분면에서 만나는 점의 $x$좌표가 $2$이다. 부등식\n$$\\log_2\\{f(x) - 1\\} \\ge \\log_2 x - 1$$\n을 만족시키는 모든 정수 $x$를 구하고, 그 과정을 서술하시오.",
    "choices": [],
    "answer": "$1, 2$",
    "solution": "이차함수 $y = f(x)$가 두 점 $(-3, 0)$, $(3, 0)$을 지나므로\n$$f(x) = a(x+3)(x-3) = a(x^2 - 9) \\quad (a \\ne 0)$$\n이라 둘 수 있다. $x = 2$에서 직선 $y = \\frac{1}{2}x + 1$과 만나므로 $f(2) = \\frac{1}{2}(2) + 1 = 2$이다.\n$$a(4 - 9) = 2 \\implies -5a = 2 \\implies a = -\\frac{2}{5}$$\n이므로 $f(x) = \\frac{2}{5}(9 - x^2)$이다.\n\n\n이제 로그부등식 $\\log_2\\{f(x)-1\\} \\ge \\log_2 x - 1$을 푼다.\n진수 조건은 $x > 0$이고 $f(x) - 1 > 0$이다. 우변은 $\\log_2 x - 1 = \\log_2 \\frac{x}{2}$이고 밑이 $2 > 1$이므로\n$$f(x) - 1 \\ge \\frac{x}{2}$$\n이다. ($x > 0$이면 $\\frac{x}{2} > 0$이므로 위 부등식이 성립할 때 $f(x) - 1 > 0$은 자동으로 만족된다.)\n$f(x) = \\frac{2}{5}(9 - x^2)$을 대입하고 양변에 $10$을 곱하면\n$$\\begin{aligned}\n4(9 - x^2) - 10 &\\ge 5x \\\\\n36 - 4x^2 - 10 &\\ge 5x \\\\\n4x^2 + 5x - 26 &\\le 0 \\\\\n(4x + 13)(x - 2) &\\le 0 \\\\\n-\\frac{13}{4} \\le x &\\le 2\n\\end{aligned}$$\n이다. 진수 조건 $x > 0$과 연립하면 $0 < x \\le 2$이므로 조건을 만족시키는 모든 정수 $x$는 $1, 2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수와 직선의 교점 조건으로 로그부등식을 푸는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "COORD_GRAPH",
      "elements": [
        "이차함수 y=f(x) x절편 (-3,0), (3,0)",
        "직선 y=(1/2)x+1",
        "제1사분면 교점 (2, 2) 표시"
      ],
      "reason": "직선과 이차함수의 교점 (2, 2)로부터 이차함수 식을 결정함을 확인한다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수 식 세우기와 로그부등식의 진수 조건, 이차부등식 풀이를 결합한 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "x절편과 교점 (2, 2)로 이차함수 f(x)를 결정한 뒤 진수 조건 x>0 아래 로그부등식을 이차부등식으로 푼다.",
    "decisiveStep": "f(x)=(2/5)(9-x^2)을 구해 4x^2+5x-26<=0과 x>0의 교집합에서 정수 1, 2를 찾는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그부등식",
      "l4": "정의역·밑 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LOG_INEQUALITY_DOMAIN",
      "templateKey": "TPL_LOG_QUADRATIC_INTERVAL_INTERSECTION",
      "why": "진수 조건과 이차부등식 해의 교집합에서 정수해를 구하는 로그부등식 문항으로 H2-M1-RPM-025에 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "직선",
        "이차함수",
        "로그부등식"
      ],
      "goal": [
        "정수해"
      ],
      "method": [
        "이차방정식",
        "로그부등식",
        "진수조건",
        "이차부등식"
      ],
      "condition": [
        "정수"
      ]
    },
    "hold": ""
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 8,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "H15-M1-04-LOGINEQ-VARBASE",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
      "H15-M1-04-LOGINEQ-VARBASE"
    ],
    "content": "부등식 $\\log_{|x+3|}\\left(x + \\frac{15}{4}\\right) \\le 2$를 만족시키는 실수 $x$의 값의 범위를 구하고, 그 과정을 서술하시오.",
    "choices": [],
    "answer": "$\\left[-\\frac{7}{2}, -3\\right) \\cup (-3, -2) \\cup \\left[-\\frac{3}{2}, \\infty\\right)$",
    "solution": "로그가 정의되기 위한 진수 조건과 밑 조건은 다음과 같다.\n$$\\begin{aligned}\n\\text{진수 조건: } & x + \\frac{15}{4} > 0 \\implies x > -\\frac{15}{4} \\\\\n\\text{밑 조건: } & |x+3| > 0, \\; |x+3| \\ne 1 \\implies x \\ne -3, \\; x \\ne -4, \\; x \\ne -2\n\\end{aligned}$$\n밑 $|x+3|$의 범위에 따라 경우를 나누어 부등식 $\\log_{|x+3|}\\left(x+\\frac{15}{4}\\right) \\le \\log_{|x+3|}|x+3|^2$을 푼다.\n\n\n**(i) $0 < |x+3| < 1$ (즉, $-\\frac{15}{4} < x < -3$ 또는 $-3 < x < -2$)일 때**\n밑이 $0$과 $1$ 사이이므로 진수 사이의 부등호 방향이 반대로 바뀐다.\n$$x + \\frac{15}{4} \\ge (x+3)^2 \\iff x^2 + 5x + \\frac{21}{4} \\le 0 \\iff \\left(x + \\frac{7}{2}\\right)\\left(x + \\frac{3}{2}\\right) \\le 0$$\n따라서 $-\\frac{7}{2} \\le x \\le -\\frac{3}{2}$이고, 조건 $-\\frac{15}{4} < x < -2$, $x \\ne -3$과 연립하면\n$$-\\frac{7}{2} \\le x < -3 \\text{ 또는 } -3 < x < -2$$\n이다.\n\n\n**(ii) $|x+3| > 1$ (즉, $x > -2$)일 때** (참고: $x < -4$는 진수 조건 $x > -\\frac{15}{4}$에 위배된다.)\n밑이 $1$보다 크므로 진수 사이의 부등호 방향이 유지된다.\n$$x + \\frac{15}{4} \\le (x+3)^2 \\iff \\left(x + \\frac{7}{2}\\right)\\left(x + \\frac{3}{2}\\right) \\ge 0$$\n따라서 $x \\le -\\frac{7}{2}$ 또는 $x \\ge -\\frac{3}{2}$이고, 조건 $x > -2$와 연립하면\n$$x \\ge -\\frac{3}{2}$$\n이다.\n\n\n(i), (ii)를 합치면 구하는 실수 $x$의 값의 범위는\n$$\\left[-\\frac{7}{2}, -3\\right) \\cup (-3, -2) \\cup \\left[-\\frac{3}{2}, \\infty\\right)$$\n이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도형이나 그래프 없이 수식 전개로 해결되는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식 변형 및 대수적 계산으로 완결되는 해설이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값 미지수 밑을 가진 로그부등식의 정의 조건과 밑 범위 경우 분류를 모두 요구하는 최고난도 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "진수·밑 조건을 먼저 구하고 0<|x+3|<1과 |x+3|>1 두 구간으로 나누어 이차부등식을 푼다.",
    "decisiveStep": "밑 |x+3|이 1보다 작은 구간과 큰 구간에서 부등호 방향을 반대로 적용해 해집합을 합치는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그부등식",
      "l4": "정의역·밑 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LOG_INEQUALITY_DOMAIN",
      "templateKey": "TPL_LOG_QUADRATIC_INTERVAL_INTERSECTION",
      "why": "진수·밑 조건과 밑 범위 경우분류로 이차부등식을 푸는 로그부등식 문항으로 H2-M1-RPM-025에 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "given": [
        "로그부등식",
        "절댓값"
      ],
      "goal": [
        "범위"
      ],
      "method": [
        "경우분류",
        "진수조건",
        "이차부등식"
      ],
      "condition": [
        "실수"
      ]
    },
    "hold": ""
  }
];
