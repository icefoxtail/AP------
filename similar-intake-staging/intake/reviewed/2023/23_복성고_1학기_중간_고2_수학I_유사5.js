/* 23_복성고_1학기_중간_고2_수학I_유사3 */
window.examTitle = "23_복성고_1학기_중간_고2_수학I_유사3";
window.examDisplayTitle = "23_복성고_1학기_중간_고2_수학I_유사3";
window.examMeta = {
  "stem": "23_복성고_1학기_중간_고2_수학I_유사3",
  "sourceArchiveFile": "original/high/h2/1mid/23_복성고_1학기_중간_고2_수학I.js",
  "examFolder": "1mid",
  "grade": "고2",
  "subject": "수학I",
  "curriculum": "2015",
  "questionCount": 22,
  "totalScore": 100,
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
    "content": "$10\\sin\\frac{\\pi}{6} - 2\\tan\\frac{\\pi}{4}$의 값은?",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "③",
    "solution": "특수각의 삼각함숫값을 대입하면 $\\sin\\frac{\\pi}{6} = \\frac{1}{2}$, $\\tan\\frac{\\pi}{4} = 1$이므로\n$$\n\\begin{aligned}\n10\\sin\\frac{\\pi}{6} - 2\\tan\\frac{\\pi}{4} &= 10 \\times \\frac{1}{2} - 2 \\times 1 \\\\\n&= 5 - 2 = 3\n\\end{aligned}\n$$\n따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "특수각의 삼각함숫값을 대입해 산술 계산하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "삼각비 값 대입과 사칙연산으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "특수각의 삼각함숫값을 그대로 대입하는 단단계 계산 문항이다.",
    "level": "하",
    "primaryMethod": "특수각 π/6, π/4의 사인과 탄젠트 값을 대입해 일차식을 계산한다.",
    "decisiveStep": "sin(π/6) = 1/2, tan(π/4) = 1을 대입하여 5 - 2 = 3을 얻는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 뜻",
      "l4": "삼각함수 값"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "특수각의 삼각비 값을 대입해 계산하는 기본 문항"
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
    "content": "$\\log_3 108 - \\log_3 \\frac{4}{3}$의 값은?",
    "choices": [
      "$4$",
      "$3$",
      "$2$",
      "$1$",
      "$5$"
    ],
    "answer": "①",
    "solution": "밑이 $3$으로 같은 로그의 차는 진수의 나눗셈으로 정리한다.\n$$\n\\begin{aligned}\n\\log_3 108 - \\log_3 \\frac{4}{3} &= \\log_3 \\left(108 \\div \\frac{4}{3}\\right) \\\\\n&= \\log_3 \\left(108 \\times \\frac{3}{4}\\right) \\\\\n&= \\log_3 81 = \\log_3 3^4 = 4\n\\end{aligned}\n$$\n따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "밑이 같은 로그의 뺄셈 계산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "진수 나눗셈과 3의 거듭제곱 정리만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분수 진수의 나눗셈을 곱셈으로 바꾸어 log_3 81을 구하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "밑이 3으로 같은 두 로그의 차를 진수의 몫 108 ÷ (4/3) = 81의 로그로 계산한다.",
    "decisiveStep": "108 × 3/4 = 81 = 3^4으로 정리해 4를 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "곱·몫·거듭제곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "밑이 같은 로그의 차를 진수의 나눗셈으로 계산하는 기초 문항"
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
    "content": "$(\\sqrt[3]{9})^3 \\div \\sqrt{\\sqrt{3^8}} \\times 9^{0.25}$을 간단히 한 것은?",
    "choices": [
      "$1$",
      "$3^{-\\frac{1}{2}}$",
      "$3^{-1}$",
      "$3^{\\frac{1}{2}}$",
      "$3^{\\frac{3}{2}}$"
    ],
    "answer": "④",
    "solution": "각 항을 밑이 $3$인 거듭제곱으로 나타낸다.\n$$\n\\begin{aligned}\n(\\sqrt[3]{9})^3 &= 9 = 3^2 \\\\\n\\sqrt{\\sqrt{3^8}} &= \\left(3^8\\right)^{\\frac{1}{4}} = 3^2 \\\\\n9^{0.25} &= (3^2)^{\\frac{1}{4}} = 3^{\\frac{1}{2}}\n\\end{aligned}\n$$\n따라서 구하는 식은 다음과 같다.\n$$3^2 \\div 3^2 \\times 3^{\\frac{1}{2}} = 3^{2 - 2 + \\frac{1}{2}} = 3^{\\frac{1}{2}}$$\n따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "거듭제곱근과 소수 지수의 곱셈·나눗셈 계산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "밑 3의 유리수 지수 통일 및 지수법칙 전개로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 가지 지수 표기를 밑 3으로 일관되게 변환해야 한다.",
    "level": "중",
    "primaryMethod": "세제곱근, 중첩 제곱근, 소수 지수 0.25를 모두 밑 3의 유리수 지수로 고쳐 지수법칙으로 계산한다.",
    "decisiveStep": "중첩 근호와 9^0.25를 각각 3^2, 3^(1/2)로 변환해 지수를 더하고 빼는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수법칙",
      "l4": "지수식 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "거듭제곱근과 유리수 지수를 동일 밑으로 통일해 계산하는 문항"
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
    "conceptClusterKey": "H15-M1-05-TRIG-IDENTITY",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_RELATION",
      "H15-M1-05-TRIG-IDENTITY"
    ],
    "content": "$\\tan\\theta = 7$일 때, $\\frac{1}{\\cos^2\\theta}$의 값은?",
    "choices": [
      "$50$",
      "$49$",
      "$48$",
      "$\\frac{1}{50}$",
      "$\\frac{1}{49}$"
    ],
    "answer": "①",
    "solution": "$\\sin^2\\theta + \\cos^2\\theta = 1$의 양변을 $\\cos^2\\theta$로 나누면\n$$\\tan^2\\theta + 1 = \\frac{1}{\\cos^2\\theta}$$\n여기에 $\\tan\\theta = 7$을 대입하면 다음과 같다.\n$$\\frac{1}{\\cos^2\\theta} = 7^2 + 1 = 49 + 1 = 50$$\n따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각함수 상호관계 항등식 1+tan^2θ = 1/cos^2θ 계산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "항등식 유도와 값 대입으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "1 + tan^2θ = 1/cos^2θ 관계를 유도하거나 적용하면 즉시 답이 나온다.",
    "level": "하",
    "primaryMethod": "sin^2θ + cos^2θ = 1에서 유도한 tan^2θ + 1 = 1/cos^2θ에 tanθ = 7을 대입한다.",
    "decisiveStep": "1/cos^2θ = tan^2θ + 1 = 7^2 + 1 = 50을 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수 사이의 관계",
      "l4": "탄젠트와 코사인 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "tanθ 값에서 1/cos^2θ의 값을 구하는 기본 항등식 문항"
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
    "variationType": "CONCEPT_REWRITE",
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
    "content": "다음 중 옳지 않은 것은? (단, 거듭제곱근은 복소수 범위에서 모두 구하며, 서로 다른 근만 센다.)",
    "choices": [
      "$-8$의 세제곱근 중 실수인 것은 $-2$이다.",
      "$16$의 네제곱근은 모두 $4$개이다.",
      "$0$의 세제곱근은 $0$뿐이다.",
      "$-1$의 네제곱근 중 실수인 것은 없다.",
      "$-9$의 제곱근 중 허수인 것은 $3i$뿐이다."
    ],
    "answer": "⑤",
    "solution": "각 선지의 참·거짓을 확인한다.\n$$\n\\begin{aligned}\n&\\text{① } x^3 = -8\\text{의 실근은 } x = -2\\text{이므로 옳다.} \\\\\n&\\text{② } x^4 = 16\\text{은 복소수 범위에서 서로 다른 } 4\\text{개의 근 } \\pm 2, \\pm 2i\\text{를 가지므로 옳다.} \\\\\n&\\text{③ } x^3 = 0\\text{의 근은 } x = 0\\text{뿐이므로 옳다.} \\\\\n&\\text{④ } x^4 = -1\\text{을 만족시키는 실수 } x\\text{는 없으므로 옳다.} \\\\\n&\\text{⑤ } x^2 = -9\\text{의 근은 } x = \\pm 3i\\text{로 } 2\\text{개이므로 옳지 않다.}\n\\end{aligned}\n$$\n따라서 옳지 않은 것은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "거듭제곱근의 개수와 실수·허수 근 개념을 판별하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "각 방정식의 근을 직접 확인하는 것으로 충분하다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실수인 거듭제곱근과 복소수 범위 거듭제곱근의 개수를 정확히 구분해야 한다.",
    "level": "중",
    "primaryMethod": "거듭제곱근 방정식 x^n = a의 실근과 복소수 근의 개수를 선지별로 판별한다.",
    "decisiveStep": "-9의 제곱근이 3i와 -3i 두 개임을 확인해 ⑤가 거짓임을 판별하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "거듭제곱근",
      "l4": "거듭제곱근의 뜻과 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "복소수 범위 거듭제곱근과 실수 거듭제곱근의 개념을 구분하는 진위 판별 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "거듭제곱근"
      ],
      "goal": [
        "등식"
      ],
      "method": [
        "방정식"
      ],
      "condition": [
        "복소수",
        "실수"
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
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": "H15-M1-03-EXPONENTIAL_FUNCTION_GRAPH",
    "conceptClusterKey": "H15-M1-03-EXP-TRANS",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPONENTIAL_FUNCTION_GRAPH",
      "H15-M1-03-EXP-TRANS"
    ],
    "content": "함수 $y = 3^x$의 그래프를 $x$축의 방향으로 $-2$만큼, $y$축의 방향으로 $3$만큼 평행이동한 그래프가 점 $(1, a)$를 지날 때, 상수 $a$의 값은?",
    "choices": [
      "$12$",
      "$24$",
      "$27$",
      "$30$",
      "$33$"
    ],
    "answer": "④",
    "solution": "함수 $y = 3^x$의 그래프를 $x$축의 방향으로 $-2$만큼, $y$축의 방향으로 $3$만큼 평행이동한 함수의 식은 다음과 같다.\n$$y = 3^{x+2} + 3$$\n이 그래프가 점 $(1, a)$를 지나므로 $x = 1$, $y = a$를 대입하면\n$$\n\\begin{aligned}\na &= 3^{1+2} + 3 \\\\\n&= 3^3 + 3 \\\\\n&= 27 + 3 = 30\n\\end{aligned}\n$$\n따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수함수의 평행이동 식을 세우고 한 점을 대입하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "평행이동 식 작성과 대입 계산만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동 부호를 정확히 적용해 함숫값을 계산하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "평행이동한 지수함수 식 y = 3^(x+2) + 3에 점 (1, a)를 대입해 a를 구한다.",
    "decisiveStep": "x축 방향 -2 이동이 x+2임을 확인하고 x=1을 대입해 3^3+3=30을 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 그래프",
      "l4": "평행이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "지수함수의 평행이동 후 지나는 점의 좌표를 구하는 기본 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "지수함수",
        "좌표"
      ],
      "goal": [
        "상수"
      ],
      "method": [
        "평행이동",
        "대입"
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
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONCEPT_REWRITE",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
    "conceptClusterKey": "H15-M1-04-LOG-PROP",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
      "H15-M1-04-LOG-PROP"
    ],
    "content": "로그함수 $y = \\log_5(x - 4) + 1$에 대한 설명으로 옳은 것은?",
    "choices": [
      "정의역은 실수 전체의 집합이다.",
      "점근선의 방정식은 $y = 1$이다.",
      "그래프는 점 $(5, 0)$을 지난다.",
      "$x$의 값이 증가하면 $y$의 값은 감소한다.",
      "함수 $y = 5^{x-1} + 4$의 역함수이다."
    ],
    "answer": "⑤",
    "solution": "각 선지를 차례로 확인한다.\n$$\n\\begin{aligned}\n&\\text{① 진수 조건 } x - 4 > 0\\text{에서 정의역은 } \\{x \\mid x > 4\\}\\text{이므로 거짓이다.} \\\\\n&\\text{② 점근선의 방정식은 } x = 4\\text{이므로 거짓이다.} \\\\\n&\\text{③ } x = 5\\text{일 때 } y = \\log_5 1 + 1 = 1\\text{이므로 점 } (5, 1)\\text{을 지난다. (거짓)} \\\\\n&\\text{④ 밑 } 5 > 1\\text{이므로 } x\\text{가 증가하면 } y\\text{도 증가한다. (거짓)} \\\\\n&\\text{⑤ } y = \\log_5(x-4)+1 \\iff \\log_5(x-4) = y-1 \\iff x = 5^{y-1}+4\\text{이므로 역함수는 } y = 5^{x-1}+4\\text{이다. (참)}\n\\end{aligned}\n$$\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그함수의 정의역, 점근선, 지나는 점, 증감, 역함수를 판별하는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "LOG_GRAPH",
      "domain": "(4, 15]",
      "elements": [
        "y = log_5(x-4) + 1 증가 곡선",
        "점근선 x = 4 점선",
        "점 (5, 1) 표시"
      ],
      "reason": "정의역 x > 4, 점근선 x = 4, 증가 성질을 그래프 개형으로 한눈에 확인한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점근선 x=4와 y=1 혼동, 역함수 변환 등 기본 성질을 정확히 구분해야 한다.",
    "level": "중",
    "primaryMethod": "로그함수 y = log_5(x-4)+1의 정의역, 점근선, 증감, 역함수를 구해 옳은 선지를 찾는다.",
    "decisiveStep": "x와 y를 바꾸어 역함수가 y = 5^(x-1) + 4임을 확인하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 그래프",
      "l4": "로그함수의 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "평행이동된 로그함수의 그래프 성질과 역함수를 종합 판별하는 문항"
    },
    "crossConceptKeys": [
      "H15-M1-03"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "로그함수"
      ],
      "goal": [
        "역함수"
      ],
      "method": [
        "그래프",
        "역함수"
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
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-02",
    "subUnitKey": "H15-M1-02-EXPONENT_LOG_APPLICATION",
    "conceptClusterKey": "H15-M1-01-EXP-RECIP",
    "category": "지수",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-EXPONENT_LOG_APPLICATION",
      "H15-M1-01-EXP-RECIP"
    ],
    "content": "실수 $x, y$에 대하여 $6^x = 8$, $48^y = 32$일 때, $\\frac{3}{x} - \\frac{5}{y}$의 값은?",
    "choices": [
      "$3$",
      "$1$",
      "$-1$",
      "$-2$",
      "$-3$"
    ],
    "answer": "⑤",
    "solution": "$8 = 2^3$, $32 = 2^5$이므로 주어진 식을 지수의 역수 꼴로 변형한다.\n$$\n\\begin{aligned}\n6^x = 2^3 &\\implies 6 = 2^{\\frac{3}{x}} \\\\\n48^y = 2^5 &\\implies 48 = 2^{\\frac{5}{y}}\n\\end{aligned}\n$$\n두 식을 변변 나누면 다음과 같다.\n$$\n\\begin{aligned}\n2^{\\frac{3}{x} - \\frac{5}{y}} &= \\frac{6}{48} \\\\\n&= \\frac{1}{8} = 2^{-3}\n\\end{aligned}\n$$\n따라서 $\\frac{3}{x} - \\frac{5}{y} = -3$이므로 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수 조건에서 역수 지수의 차를 구하는 대수 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "양변에 1/x, 1/y 제곱을 취해 나눗셈하는 식 변형만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "8=2^3과 32=2^5을 공통 밑 2로 보고 양변에 1/x, 1/y제곱을 적용해야 한다.",
    "level": "중",
    "primaryMethod": "6 = 2^(3/x), 48 = 2^(5/y)로 변형한 뒤 양변을 나누어 2^(3/x - 5/y) = 1/8을 구한다.",
    "decisiveStep": "6/48 = 1/8 = 2^(-3)으로부터 지수 차가 -3임을 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수법칙",
      "l4": "지수의 역수 꼴 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "a^x=k^p, b^y=k^q 조건에서 p/x - q/y의 값을 구하는 문항"
    },
    "crossConceptKeys": [
      "H15-M1-01"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "거듭제곱",
        "실수"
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
    "conceptClusterKey": "H15-M1-05-SECTOR",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_DEFINITION",
      "H15-M1-05-SECTOR"
    ],
    "content": "호의 길이가 $8\\pi\\,\\mathrm{cm}$이고 넓이가 $32\\pi\\,\\mathrm{cm}^2$인 부채꼴의 중심각의 크기는?",
    "choices": [
      "$\\frac{\\pi}{2}$",
      "$\\pi$",
      "$\\frac{2}{3}\\pi$",
      "$\\frac{3}{4}\\pi$",
      "$2\\pi$"
    ],
    "answer": "②",
    "solution": "부채꼴의 반지름의 길이를 $r\\,\\mathrm{cm}$, 호의 길이를 $l\\,\\mathrm{cm}$, 중심각의 크기를 $\\theta$라 하면 넓이 $S$는 $S = \\frac{1}{2}rl$이다.\n$$\n\\begin{aligned}\n32\\pi &= \\frac{1}{2} \\times r \\times 8\\pi \\\\\n32\\pi &= 4\\pi r \\\\\nr &= 8\n\\end{aligned}\n$$\n또한 $l = r\\theta$이므로\n$$8\\pi = 8\\theta \\implies \\theta = \\pi$$\n따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "부채꼴의 호의 길이와 넓이 공식으로 중심각을 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "SECTOR",
      "elements": [
        "반지름 r=8",
        "호의 길이 l=8pi",
        "중심각 theta=pi (반원 형태)"
      ],
      "reason": "넓이 공식으로 반지름 r=8을 먼저 찾은 뒤 호도법 관계 l=rθ로 중심각 π를 확인한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "넓이 공식 S=(1/2)rl과 호의 길이 공식 l=rθ를 순차적으로 적용해야 한다.",
    "level": "중",
    "primaryMethod": "부채꼴 넓이 공식 S = (1/2)rl로 반지름 r=8을 구한 뒤 l = rθ로 중심각 θ를 구한다.",
    "decisiveStep": "32π = (1/2)r(8π)에서 r=8을 먼저 구하고 8π = 8θ로 θ=π를 얻는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "호도법",
      "l4": "부채꼴의 호의 길이와 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "부채꼴의 호의 길이와 넓이가 주어졌을 때 중심각의 크기를 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "부채꼴",
        "호",
        "넓이"
      ],
      "goal": [
        "각"
      ],
      "method": [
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
    "conceptClusterKey": "H15-M1-02-LOG-VIETA",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-LOG-VIETA"
    ],
    "content": "이차방정식 $x^2 - 14x + 5 = 0$의 두 근이 각각 $\\log_7 a$, $\\log_7 b$일 때, $\\log_a b + \\log_b a$의 값은? (단, $a, b$는 $1$이 아닌 양수이다.)",
    "choices": [
      "$\\frac{182}{5}$",
      "$\\frac{186}{5}$",
      "$\\frac{190}{5}$",
      "$\\frac{194}{5}$",
      "$\\frac{196}{5}$"
    ],
    "answer": "②",
    "solution": "$\\alpha = \\log_7 a$, $\\beta = \\log_7 b$라 하면 근과 계수의 관계에 의하여\n$$\\alpha + \\beta = 14, \\quad \\alpha\\beta = 5$$\n밑이 $7$인 로그로 밑의 변환 공식을 적용하면 다음과 같다.\n$$\n\\begin{aligned}\n\\log_a b + \\log_b a &= \\frac{\\log_7 b}{\\log_7 a} + \\frac{\\log_7 a}{\\log_7 b} \\\\\n&= \\frac{\\beta}{\\alpha} + \\frac{\\alpha}{\\beta} \\\\\n&= \\frac{\\alpha^2 + \\beta^2}{\\alpha\\beta} \\\\\n&= \\frac{(\\alpha + \\beta)^2 - 2\\alpha\\beta}{\\alpha\\beta} \\\\\n&= \\frac{14^2 - 2 \\times 5}{5} \\\\\n&= \\frac{196 - 10}{5} = \\frac{186}{5}\n\\end{aligned}\n$$\n따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식의 두 근인 로그와 밑의 변환 공식을 결합한 계산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계 및 곱셈공식 변형으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑이 a, b로 다른 두 로그를 이차방정식 근의 밑 7로 통일한 뒤 대칭식 변형까지 정확히 계산해야 한다.",
    "level": "상",
    "primaryMethod": "근과 계수의 관계로 α+β=14, αβ=5를 구한 뒤 밑변환 공식으로 (α^2+β^2)/(αβ)를 계산한다.",
    "decisiveStep": "log_a b + log_b a를 β/α + α/β로 바꾸어 곱셈공식 변형을 적용하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "밑의 변환과 근과 계수의 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "이차방정식의 두 근이 로그인 상황에서 역수 로그의 합을 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "VIETA_LOG",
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
        "대칭식"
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
    "variationType": "CONDITION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "conceptClusterKey": "H15-M1-05-TRIG-SIGN",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_RELATION",
      "H15-M1-05-TRIG-SIGN"
    ],
    "content": "$\\frac{3}{2}\\pi < \\theta < 2\\pi$일 때, <보기>에서 옳은 것만을 있는 대로 고른 것은?\n\n\n<보기>\nㄱ. $\\cos\\theta > \\sin\\theta$\nㄴ. $\\cos\\frac{\\theta}{2} < 0$\nㄷ. $\\sin\\theta + \\tan\\theta > 0$",
    "choices": [
      "ㄱ, ㄴ",
      "ㄱ",
      "ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "①",
    "solution": "$\\frac{3}{2}\\pi < \\theta < 2\\pi$이므로 각 $\\theta$는 제$4$사분면의 각이다. 따라서\n$$\\sin\\theta < 0, \\quad \\cos\\theta > 0, \\quad \\tan\\theta < 0$$\n각 보기의 참·거짓을 판별한다.\n$$\n\\begin{aligned}\n\\text{ㄱ. } & \\cos\\theta > 0 > \\sin\\theta\\text{이므로 } \\cos\\theta > \\sin\\theta \\quad (\\text{참}) \\\\\n\\text{ㄴ. } & \\frac{3}{4}\\pi < \\frac{\\theta}{2} < \\pi\\text{이므로 } \\frac{\\theta}{2}\\text{는 제}2\\text{사분면의 각이고, } \\cos\\frac{\\theta}{2} < 0 \\quad (\\text{참}) \\\\\n\\text{ㄷ. } & \\sin\\theta < 0,\\\\ \\tan\\theta < 0\\text{이므로 } \\sin\\theta + \\tan\\theta < 0 \\quad (\\text{거짓})\n\\end{aligned}\n$$\n따라서 옳은 것은 ㄱ, ㄴ이므로 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제4사분면 각 θ와 반각 θ/2의 삼각함수 부호 판별 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "UNIT_CIRCLE_QUADRANT",
      "elements": [
        "단위원",
        "제4사분면 각 theta 표시",
        "제2사분면 각 theta/2 (3pi/4, pi) 구간 표시"
      ],
      "reason": "θ와 θ/2의 사분면 위치를 단위원 위에 함께 표시해 부호 판정 근거를 시각화한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "θ와 θ/2의 사분면이 서로 다름을 정확히 구분해 부호를 판별해야 한다.",
    "level": "중",
    "primaryMethod": "θ가 제4사분면, θ/2가 제2사분면의 각임을 이용해 각 사분면의 삼각함수 부호를 판별한다.",
    "decisiveStep": "3π/2 < θ < 2π에서 3π/4 < θ/2 < π(제2사분면)를 도출해 cos(θ/2) < 0을 판별하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 부호",
      "l4": "각의 범위에 따른 삼각함수의 부호"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "제4사분면 각 θ와 반각 θ/2에 대한 삼각함수의 부호 및 대소를 판별하는 문항"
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
        "부등식"
      ],
      "method": [
        "삼각함수의성질",
        "부등식"
      ],
      "condition": []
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
    "conceptClusterKey": "H15-M1-01-EXP-SYM",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-01-EXP-SYM"
    ],
    "content": "실수 $x, y$에 대하여 $3^x + 3^y = 82$, $3^{\\frac{x}{2}} + 3^{\\frac{y}{2}} = 10$일 때, $x + y$의 값은?",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$6$",
      "$4$"
    ],
    "answer": "⑤",
    "solution": "$a = 3^{\\frac{x}{2}}$, $b = 3^{\\frac{y}{2}}$ ($a > 0, b > 0$)이라 치환하면 주어진 조건은 다음과 같다.\n$$a^2 + b^2 = 82, \\quad a + b = 10$$\n곱셈공식 $(a + b)^2 = a^2 + b^2 + 2ab$에 대입하면\n$$\n\\begin{aligned}\n10^2 &= 82 + 2ab \\\\\n2ab &= 18 \\\\\nab &= 9\n\\end{aligned}\n$$\n즉 $3^{\\frac{x}{2}} \\cdot 3^{\\frac{y}{2}} = 3^{\\frac{x+y}{2}} = 3^2$이므로\n$$\\frac{x+y}{2} = 2 \\implies x + y = 4$$\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수 치환과 곱셈공식 변형으로 지수 합을 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "a, b 치환 후 (a+b)^2 공식 적용으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "3^x = (3^(x/2))^2 구조를 파악하면 곱셈공식으로 바로 풀린다.",
    "level": "중",
    "primaryMethod": "3^(x/2)=a, 3^(y/2)=b로 치환해 곱셈공식 (a+b)^2 = a^2+b^2+2ab로 ab=9를 구한다.",
    "decisiveStep": "3^((x+y)/2) = 9 = 3^2에서 x+y = 4를 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수법칙",
      "l4": "곱셈공식과 지수"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "반지수 치환과 곱셈공식을 이용해 지수의 합을 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "거듭제곱",
        "실수"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "치환",
        "곱셈공식"
      ],
      "condition": []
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
    "subUnitKey": "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
    "conceptClusterKey": "H15-M1-03-EXP-SHIFT-AREA",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
      "H15-M1-03-EXP-SHIFT-AREA"
    ],
    "content": "두 함수 $y = 3^x$, $y = 81 \\times 3^x$의 그래프와 두 직선 $y = 3$, $y = 9$로 둘러싸인 부분의 넓이는?",
    "choices": [
      "$18$",
      "$20$",
      "$24$",
      "$27$",
      "$32$"
    ],
    "answer": "③",
    "solution": "$81 \\times 3^x = 3^4 \\times 3^x = 3^{x+4}$이므로 곡선 $y = 81 \\times 3^x$은 곡선 $y = 3^x$을 $x$축의 방향으로 $-4$만큼 평행이동한 것이다.\n따라서 임의의 수평선 $y = t$ ($t > 0$)가 두 곡선과 만나는 두 교점 사이의 거리는 항상 $4$로 일정하다.\n구하는 도형의 영역을 수평으로 잘라 평행이동하면 가로의 길이가 $4$, 세로의 길이가 $9 - 3 = 6$인 직사각형의 넓이와 같다.\n$$S = 4 \\times (9 - 3) = 4 \\times 6 = 24$$\n따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "평행이동한 두 지수곡선과 두 수평선으로 둘러싸인 넓이 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "EXP_SHIFT_AREA",
      "domain": "[-4, 3]",
      "elements": [
        "y = 3^x 곡선",
        "y = 3^(x+4) 곡선",
        "직선 y=3, y=9",
        "둘러싸인 영역(연한 음영)",
        "가로 길이 4 화살표 및 세로 높이 6 표시"
      ],
      "reason": "x축 방향 -4 평행이동에 의해 수평 단면 폭이 항상 4이므로 직사각형 넓이 4×6과 같음을 시각화한다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "적분 없이 평행이동의 불변 폭 4를 직사각형 넓이로 환원하는 발상이 필요하다.",
    "level": "상",
    "primaryMethod": "81×3^x = 3^(x+4)임을 파악해 두 곡선의 x축 평행이동 거리 4와 높이 차 6의 곱으로 넓이를 구한다.",
    "decisiveStep": "두 곡선 사이의 수평 거리가 y값에 관계없이 항상 4로 일정함을 이용하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 그래프",
      "l4": "평행이동과 도형의 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "x축 평행이동 관계인 두 지수함수와 두 수평선으로 둘러싸인 넓이를 평행이동 등적변형으로 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SHIFT_AREA",
    "item4slot": {
      "given": [
        "지수함수",
        "직선"
      ],
      "goal": [
        "넓이"
      ],
      "method": [
        "평행이동"
      ],
      "condition": []
    },
    "hold": ""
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
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "H15-M1-02-LOG-WORD",
    "category": "로그",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
      "H15-M1-02-LOG-WORD"
    ],
    "content": "음원에서 떨어진 거리가 $d_1\\,\\mathrm{m}$, $d_2\\,\\mathrm{m}$인 두 지점에서 소리의 크기를 각각 $S_1\\,\\mathrm{dB}$, $S_2\\,\\mathrm{dB}$이라 하면\n$$S_2 = S_1 + 20\\log\\frac{d_1}{d_2}$$\n인 관계가 성립한다고 한다. 스피커에서 $2\\,\\mathrm{m}$ 떨어진 곳의 소리의 크기가 $92\\,\\mathrm{dB}$일 때, 이 스피커에서 $50\\,\\mathrm{m}$ 떨어진 곳의 소리의 크기는? (단, $\\log 5 = 0.7$로 계산한다.)",
    "choices": [
      "$64\\,\\mathrm{dB}$",
      "$62\\,\\mathrm{dB}$",
      "$66\\,\\mathrm{dB}$",
      "$68\\,\\mathrm{dB}$",
      "$72\\,\\mathrm{dB}$"
    ],
    "answer": "①",
    "solution": "$d_1 = 2$, $S_1 = 92$, $d_2 = 50$을 주어진 관계식에 대입한다.\n$$\n\\begin{aligned}\nS_2 &= 92 + 20\\log\\frac{2}{50} \\\\\n&= 92 + 20\\log\\frac{1}{25} \\\\\n&= 92 + 20\\log 5^{-2} \\\\\n&= 92 - 40\\log 5 \\\\\n&= 92 - 40 \\times 0.7 \\\\\n&= 92 - 28 = 64\n\\end{aligned}\n$$\n따라서 구하는 소리의 크기는 $64\\,\\mathrm{dB}$이므로 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "상용로그 실생활 활용 공식에 값을 대입해 계산하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "지수 정리와 상용로그 값 대입만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "문장 속 변수를 정확히 대응시킨 뒤 2/50 = 5^(-2)의 로그 계산을 수행해야 한다.",
    "level": "중",
    "primaryMethod": "주어진 소리의 크기 관계식에 d1=2, S1=92, d2=50을 대입하고 1/25 = 5^(-2)을 정리한다.",
    "decisiveStep": "20log(2/50) = -40log 5 = -28을 계산해 92 - 28 = 64를 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "상용로그",
      "l4": "상용로그의 실생활 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "음원 거리와 데시벨 관계식에 조건을 대입해 상용로그 값을 계산하는 실생활 문항"
    },
    "crossConceptKeys": [
      "H15-M1-02"
    ],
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
        "대입",
        "로그"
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
    "conceptClusterKey": "H15-M1-03-EXP-WORD-DECAY",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
      "H15-M1-03-EXP-WORD-DECAY"
    ],
    "content": "어떤 태블릿의 가격은 매년 전년에 비해 $20\\%$씩 떨어진다고 한다. $2026$년에 $100$만 원인 태블릿의 가격이 처음으로 $15$만 원 이하가 되는 해는? (단, $\\log 2 = 0.30$, $\\log 3 = 0.48$로 계산한다.)",
    "choices": [
      "$2034$년",
      "$2035$년",
      "$2036$년",
      "$2037$년",
      "$2038$년"
    ],
    "answer": "②",
    "solution": "$n$년 후 태블릿의 가격은 $100 \\times (1 - 0.2)^n = 100 \\times (0.8)^n$만 원이다.\n가격이 처음으로 $15$만 원 이하가 되는 조건은\n$$100 \\times (0.8)^n \\le 15 \\implies (0.8)^n \\le 0.15$$\n양변에 상용로그를 취하면 $\\log 0.8 = \\log\\frac{8}{10} = 3\\log 2 - 1 = 3(0.30) - 1 = -0.10$이고,\n$\\log 0.15 = \\log\\frac{15}{100} = \\log 3 + \\log 5 - 2 = \\log 3 + (1 - \\log 2) - 2 = 0.48 + 0.70 - 2 = -0.82$이므로\n$$\n\\begin{aligned}\nn\\log 0.8 &\\le \\log 0.15 \\\\\n-0.10n &\\le -0.82 \\\\\nn &\\ge 8.2\n\\end{aligned}\n$$\n따라서 자연수 $n$의 최솟값은 $9$이므로 처음으로 $15$만 원 이하가 되는 해는 $2026 + 9 = 2035$년이다.\n따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수 감가상각 부등식에 상용로그를 취해 연도를 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "상용로그 변환 및 일차부등식 풀이로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "log 5 = 1 - log 2 변환, 음수 계수 나눗셈 부등호 반전, 기준 연도 2026 합산을 모두 실수 없이 해야 한다.",
    "level": "상",
    "primaryMethod": "100×(0.8)^n <= 15의 양변에 상용로그를 취해 log 0.8 = -0.10, log 0.15 = -0.82로 n >= 8.2를 구한다.",
    "decisiveStep": "음수 -0.10으로 나눌 때 부등호 방향이 바뀌어 n >= 8.2, 최소 자연수 n=9를 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수부등식",
      "l4": "지수부등식의 실생활 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "매년 일정 비율로 감소하는 가격의 상용로그 부등식을 풀어 연도를 구하는 문항"
    },
    "crossConceptKeys": [
      "H15-M1-02"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "상용로그",
        "지수부등식"
      ],
      "goal": [
        "자연수"
      ],
      "method": [
        "로그",
        "부등식"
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
    "conceptClusterKey": "H15-M1-02-LOG-INT-COND",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-LOG-INT-COND"
    ],
    "content": "$\\log_3 32 \\times \\log_2 \\frac{a}{\\sqrt[5]{3}}$의 값이 $7$의 배수인 자연수가 되도록 하는 가장 작은 자연수 $a$의 값은?",
    "choices": [
      "$9$",
      "$18$",
      "$24$",
      "$27$",
      "$81$"
    ],
    "answer": "④",
    "solution": "밑의 변환 공식을 적용하여 주어진 식을 간단히 정리한다.\n$$\n\\begin{aligned}\n\\log_3 32 \\times \\log_2 \\frac{a}{\\sqrt[5]{3}} &= 5\\log_3 2 \\times \\frac{\\log_3 \\frac{a}{3^{\\frac{1}{5}}}}{\\log_3 2} \\\\\n&= 5\\left(\\log_3 a - \\frac{1}{5}\\right) \\\\\n&= 5\\log_3 a - 1\n\\end{aligned}\n$$\n이 값이 $7$의 배수인 자연수 $7m$ ($m$은 자연수)이 되어야 하므로\n$$5\\log_3 a - 1 = 7m \\implies \\log_3 a = \\frac{7m + 1}{5}$$\n즉 $a = 3^{\\frac{7m+1}{5}}$이고, $a$가 자연수가 되려면 $\\frac{7m+1}{5}$이 음이 아닌 정수여야 한다.\n$m = 1$일 때 $\\frac{8}{5}$(정수 아님), $m = 2$일 때 $\\frac{15}{5} = 3$이므로 가장 작은 자연수 $a$는 $m = 2$일 때\n$$a = 3^3 = 27$$\n따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "밑의 변환으로 정리한 로그식이 배수인 자연수가 될 조건 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "밑 통일 약분과 배수 조건 정수 대입으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑의 변환 약분 후 5log_3 a - 1 = 7m에서 a가 자연수일 조건(5의 배수)까지 연계해야 한다.",
    "level": "상",
    "primaryMethod": "밑변환 공식으로 식을 5log_3 a - 1로 정리한 뒤 7m+1이 5의 배수가 되는 최소 자연수 m=2를 찾는다.",
    "decisiveStep": "a = 3^((7m+1)/5)이 자연수가 되도록 하는 최소 자연수 m=2, a=27을 결정하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "로그가 자연수가 될 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "두 로그의 곱이 특정 자연수의 배수가 되도록 하는 최소 자연수 a를 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "INTEGER_CONDITION",
    "item4slot": {
      "given": [
        "로그",
        "자연수"
      ],
      "goal": [
        "최솟값"
      ],
      "method": [
        "밑변환",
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
    "subUnitKey": "H15-M1-02-EXPONENT_LOG_APPLICATION",
    "conceptClusterKey": "H15-M1-02-LOG-OPT",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-EXPONENT_LOG_APPLICATION",
      "H15-M1-02-LOG-OPT"
    ],
    "content": "$x > 1$, $y > 1$이고 $5\\log_x y - \\log_y x + 4 = 0$일 때, $10y^5 - x^2$의 최댓값은?",
    "choices": [
      "$16$",
      "$20$",
      "$25$",
      "$30$",
      "$36$"
    ],
    "answer": "③",
    "solution": "$x > 1$, $y > 1$이므로 $t = \\log_x y > 0$이라 치환하면 $\\log_y x = \\frac{1}{t}$이다.\n주어진 방정식에 대입하면\n$$\n\\begin{aligned}\n5t - \\frac{1}{t} + 4 &= 0 \\\\\n5t^2 + 4t - 1 &= 0 \\\\\n(5t - 1)(t + 1) &= 0\n\\end{aligned}\n$$\n$t > 0$이므로 $t = \\frac{1}{5}$, 즉 $\\log_x y = \\frac{1}{5}$에서 $y = x^{\\frac{1}{5}}$, 그러므로 $x = y^5$이다.\n이를 $10y^5 - x^2$에 대입하면 $x^2 = y^{10}$이므로\n$$\n\\begin{aligned}\n10y^5 - x^2 &= 10y^5 - y^{10} \\\\\n&= -\\left(y^5 - 5\\right)^2 + 25\n\\end{aligned}\n$$\n$y > 1$이므로 $y^5 > 1$이고, 따라서 $y^5 = 5$ (즉 $x = 5 > 1$, $y = \\sqrt[5]{5} > 1$)일 때 최댓값 $25$를 갖는다.\n따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그 방정식으로 두 변수 관계를 찾은 뒤 이차식 최댓값을 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "역수 로그 치환과 완전제곱식 변형으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑이 다른 로그의 역수 방정식 풀이(x, y > 1로 양수 근 선택)와 이차식 최댓값 범위 확인을 모두 거쳐야 한다.",
    "level": "상",
    "primaryMethod": "log_x y = t(>0)로 치환해 x = y^5 관계를 구한 뒤 10y^5 - y^10의 이차식 최댓값을 구한다.",
    "decisiveStep": "t=1/5에서 x=y^5를 얻고 y^5 > 1 범위에서 -(y^5-5)^2+25의 최댓값 25를 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "로그 관계식과 이차식의 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "서로 역수인 로그 방정식으로 x, y 관계식을 유도한 뒤 다항식의 최댓값을 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SUBSTITUTION_OPT",
    "item4slot": {
      "given": [
        "로그",
        "등식"
      ],
      "goal": [
        "최댓값"
      ],
      "method": [
        "치환",
        "이차함수"
      ],
      "condition": [
        "부등식"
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
    "subUnitKey": "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
    "conceptClusterKey": "H15-M1-03-COMP-MAXMIN",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
      "H15-M1-03-COMP-MAXMIN"
    ],
    "content": "두 함수 $f(x) = 2^x + 1$과 $g(x) = 4^{-x+k} - 3$에 대하여 정의역이 $\\{x \\mid -1 \\le x \\le 1\\}$일 때, 함수 $(g \\circ f)(x)$의 최솟값이 $1$이다. 이때 함수 $(g \\circ f)(x)$의 최댓값은?",
    "choices": [
      "$13$",
      "$29$",
      "$31$",
      "$45$",
      "$61$"
    ],
    "answer": "②",
    "solution": "$-1 \\le x \\le 1$에서 $f(x) = 2^x + 1$은 증가함수이므로 $t = f(x)$의 치역은 다음과 같다.\n$$2^{-1} + 1 \\le f(x) \\le 2^1 + 1 \\implies \\frac{3}{2} \\le t \\le 3$$\n이제 합성함수 $(g \\circ f)(x) = g(t) = 4^{-t+k} - 3$은 밑이 $4 > 1$이고 지수의 계수가 $-1 < 0$이므로 $t$가 증가할수록 감소하는 함수이다.\n따라서 $t = 3$일 때 최솟값 $1$을 가지므로\n$$4^{-3+k} - 3 = 1 \\implies 4^{k-3} = 4^1 \\implies k = 4$$\n그러므로 $(g \\circ f)(x)$의 최댓값은 $t = \\frac{3}{2}$일 때 나타난다.\n$$\n\\begin{aligned}\ng\\left(\\frac{3}{2}\\right) &= 4^{-\\frac{3}{2} + 4} - 3 \\\\\n&= 4^{\\frac{5}{2}} - 3 \\\\\n&= (2^2)^{\\frac{5}{2}} - 3 \\\\\n&= 2^5 - 3 = 32 - 3 = 29\n\\end{aligned}\n$$\n따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "합성된 지수함수의 정의역에 따른 치역과 최대·최소를 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "내부 함수 치역 구하기와 외부 감소 지수함수의 양 끝점 대입으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "내부 함수의 치역을 구하고 외부 함수의 단조감소 성질을 적용해 미정계수 k와 최댓값을 순차적으로 구해야 한다.",
    "level": "상",
    "primaryMethod": "t=f(x)의 범위 [3/2, 3]에서 감소함수 g(t)의 최솟값(t=3)으로 k=4를 구한 뒤 t=3/2에서 최댓값을 구한다.",
    "decisiveStep": "g(t)가 감소함수임을 파악해 t=3에서 최솟값 1 -> k=4를 얻고 t=3/2을 대입해 29를 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 최대·최소",
      "l4": "합성지수함수의 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "지수함수의 합성함수가 주어진 구간에서 갖는 최솟값 조건으로 상수를 정하고 최댓값을 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "COMPOSITE_OPT",
    "item4slot": {
      "given": [
        "지수함수",
        "합성함수",
        "정의역",
        "최솟값"
      ],
      "goal": [
        "최댓값"
      ],
      "method": [
        "치환",
        "증가감소"
      ],
      "condition": []
    },
    "hold": ""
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
    "variationType": "CONDITION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-01",
    "subUnitKey": "H15-M1-01-EXPONENT",
    "conceptClusterKey": "H15-M1-03-EXP-ORDER",
    "category": "지수함수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-03-EXP-ORDER"
    ],
    "content": "두 실수 $a, b$에 대하여 $a^2 < a < b$가 성립할 때, 세 수 $1$, $a^b$, $\\left(\\frac{1}{a}\\right)^a$의 대소 관계를 옳게 나타낸 것은?",
    "choices": [
      "$1 < a^b < \\left(\\frac{1}{a}\\right)^a$",
      "$a^b < \\left(\\frac{1}{a}\\right)^a < 1$",
      "$a^b < 1 < \\left(\\frac{1}{a}\\right)^a$",
      "$\\left(\\frac{1}{a}\\right)^a < 1 < a^b$",
      "$\\left(\\frac{1}{a}\\right)^a < a^b < 1$"
    ],
    "answer": "③",
    "solution": "$a^2 < a$에서 $a(a - 1) < 0$이므로 $0 < a < 1$이다.\n또한 $a < b$이고 $a > 0$이므로 $0 < a < b$이다.\n지수함수 $y = a^x$은 밑이 $0 < a < 1$이므로 감소함수이다. 따라서\n$$b > 0 \\implies a^b < a^0 = 1$$\n한편 $\\left(\\frac{1}{a}\\right)^a = a^{-a}$이고 $-a < 0$이므로 감소함수 $y = a^x$에서\n$$-a < 0 \\implies a^{-a} > a^0 = 1$$\n따라서 세 수의 대소 관계는 $a^b < 1 < \\left(\\frac{1}{a}\\right)^a$이다.\n따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수부등식 조건에서 밑의 범위를 찾고 세 지수의 대소를 비교하는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "EXP_GRAPH",
      "domain": "[-1, 2]",
      "elements": [
        "y = a^x (0 < a < 1) 감소 곡선",
        "점 (0, 1) 표시",
        "x = -a < 0 위치에서 y > 1",
        "x = b > 0 위치에서 y < 1"
      ],
      "reason": "0 < a < 1인 감소 지수함수 위에서 음수 지수(-a)와 양수 지수(b)의 함숫값을 1과 비교한다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "0 < a < 1을 먼저 끌어낸 뒤 (1/a)^a = a^(-a)로 밑을 통일해 1(=a^0)을 기준으로 대소를 비교해야 한다.",
    "level": "상",
    "primaryMethod": "a^2 < a에서 0 < a < 1을 도출한 뒤 감소함수 y = a^x에 x = b > 0과 x = -a < 0을 대입해 1과 비교한다.",
    "decisiveStep": "0 < a < 1과 b > 0, -a < 0의 부호로 a^b < 1 < a^(-a)를 결정하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 뜻과 그래프",
      "l4": "지수함수를 이용한 대소 비교"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "부등식 조건으로부터 밑의 범위를 추론하고 지수 표현 세 수의 대소를 비교하는 문항"
    },
    "crossConceptKeys": [
      "H15-M1-03"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "부등식",
        "거듭제곱"
      ],
      "goal": [
        "대소비교"
      ],
      "method": [
        "증가감소",
        "지수법칙"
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
    "points": 6,
    "questionType": "서술형",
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
    "content": "$\\theta$가 제$2$사분면의 각이고 $\\sin\\theta + \\cos\\theta = \\frac{7}{13}$일 때, $\\sin^3\\theta - \\cos^3\\theta$의 값을 구하고, 그 과정을 서술하시오.",
    "choices": [],
    "answer": "$\\frac{1853}{2197}$",
    "solution": "$\\sin\\theta + \\cos\\theta = \\frac{7}{13}$의 양변을 제곱하고 $\\sin^2\\theta + \\cos^2\\theta = 1$을 이용한다.\n$$\n\\begin{aligned}\n(\\sin\\theta + \\cos\\theta)^2 &= \\frac{49}{169} \\\\\n1 + 2\\sin\\theta\\cos\\theta &= \\frac{49}{169} \\\\\n2\\sin\\theta\\cos\\theta &= -\\frac{120}{169} \\\\\n\\sin\\theta\\cos\\theta &= -\\frac{60}{169}\n\\end{aligned}\n$$\n이제 $(\\sin\\theta - \\cos\\theta)^2$을 구하면\n$$\n\\begin{aligned}\n(\\sin\\theta - \\cos\\theta)^2 &= 1 - 2\\sin\\theta\\cos\\theta \\\\\n&= 1 - 2\\left(-\\frac{60}{169}\\right) = \\frac{289}{169} = \\left(\\frac{17}{13}\\right)^2\n\\end{aligned}\n$$\n$\\theta$가 제$2$사분면의 각이므로 $\\sin\\theta > 0$, $\\cos\\theta < 0$이고, 따라서 $\\sin\\theta - \\cos\\theta > 0$이다.\n$$\\sin\\theta - \\cos\\theta = \\frac{17}{13}$$\n그러므로 곱셈공식 $a^3 - b^3 = (a - b)(a^2 + ab + b^2)$에 의해 구하는 값은 다음과 같다.\n$$\n\\begin{aligned}\n\\sin^3\\theta - \\cos^3\\theta &= (\\sin\\theta - \\cos\\theta)(\\sin^2\\theta + \\sin\\theta\\cos\\theta + \\cos^2\\theta) \\\\\n&= \\frac{17}{13} \\times \\left(1 - \\frac{60}{169}\\right) \\\\\n&= \\frac{17}{13} \\times \\frac{109}{169} = \\frac{1853}{2197}\n\\end{aligned}\n$$\n따라서 구하는 값은 $\\frac{1853}{2197}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각함수 합의 조건으로 세제곱의 차를 구하는 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈공식 변형과 사분면 부호 판별 전개로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합에서 곱과 차를 구할 때 사분면 부호 판정 근거를 명확히 서술하고 세제곱 공식을 적용해야 한다.",
    "level": "중",
    "primaryMethod": "sinθ+cosθ=7/13을 제곱해 sinθcosθ=-60/169를 구하고 제2사분면 부호로 sinθ-cosθ=17/13을 얻어 세제곱 차를 계산한다.",
    "decisiveStep": "제2사분면에서 sinθ - cosθ > 0임을 근거로 17/13을 선택해 곱셈공식에 대입하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수 사이의 관계",
      "l4": "삼각함수의 합과 곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "사분면 조건과 sinθ+cosθ 값을 이용해 sin^3θ-cos^3θ를 구하는 서술형 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각함수",
        "사분면"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "곱셈공식",
        "삼각함수의상호관계"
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
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-02",
    "subUnitKey": "H15-M1-02-EXPONENT_LOG_APPLICATION",
    "conceptClusterKey": "H15-M1-02-LOG-INEQ-QUAD",
    "category": "로그함수",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-EXPONENT_LOG_APPLICATION",
      "H15-M1-02-LOG-INEQ-QUAD"
    ],
    "content": "직선 $y = x + 1$과 두 점 $(-4, 0)$, $(4, 0)$을 지나는 이차함수 $y = f(x)$의 그래프가 제$1$사분면에서 만나는 점의 $x$좌표가 $2$이다. 부등식\n$$\\log_2\\{f(x) - 1\\} \\ge \\log_2 x - 1$$\n을 만족시키는 모든 정수 $x$를 구하고, 그 과정을 서술하시오.",
    "choices": [],
    "answer": "$1, 2$",
    "solution": "이차함수 $y = f(x)$의 그래프가 두 점 $(-4, 0)$, $(4, 0)$을 지나므로 $f(x) = a(x + 4)(x - 4) = a(x^2 - 16)$ ($a \\ne 0$)이라 놓는다.\n직선 $y = x + 1$과 $x = 2$에서 만나므로 $f(2) = 2 + 1 = 3$이다.\n$$a(2^2 - 16) = -12a = 3 \\implies a = -\\frac{1}{4}$$\n따라서 $f(x) = -\\frac{1}{4}(x^2 - 16) = -\\frac{1}{4}x^2 + 4$이다.\n\n\n이제 부등식 $\\log_2\\{f(x) - 1\\} \\ge \\log_2 x - 1$의 진수 조건을 구한다.\n$$\n\\begin{aligned}\nf(x) - 1 > 0 &\\implies 3 - \\frac{1}{4}x^2 > 0 \\implies x^2 < 12 \\implies -2\\sqrt{3} < x < 2\\sqrt{3} \\\\\nx > 0\n\\end{aligned}\n$$\n따라서 진수 조건의 공통범위는 $0 < x < 2\\sqrt{3}$이다.\n\n\n다음으로 $\\log_2 x - 1 = \\log_2 \\frac{x}{2}$이고 밑이 $2 > 1$이므로 부등식은 다음과 같다.\n$$\n\\begin{aligned}\nf(x) - 1 &\\ge \\frac{x}{2} \\\\\n3 - \\frac{1}{4}x^2 &\\ge \\frac{x}{2} \\\\\nx^2 + 2x - 12 &\\le 0\n\\end{aligned}\n$$\n이차방정식 $x^2 + 2x - 12 = 0$의 근은 $x = -1 \\pm \\sqrt{13}$이므로 부등식의 해는\n$$-1 - \\sqrt{13} \\le x \\le -1 + \\sqrt{13}$$\n진수 조건 $0 < x < 2\\sqrt{3}$과 공통부분을 구하면 $3 < \\sqrt{13} < 4$에서 $2 < -1 + \\sqrt{13} < 3$이고 $2\\sqrt{3} = \\sqrt{12} > 3$이므로\n$$0 < x \\le -1 + \\sqrt{13}$$\n따라서 이를 만족시키는 모든 정수 $x$는 $1, 2$이다.",
    "questionPlan": {
      "status": "ADD",
      "kind": "QUAD_LINE_INTERSECT",
      "domain": "[-5, 5]",
      "elements": [
        "위로 볼록 이차함수 y=f(x) (x절편 -4, 4)",
        "직선 y=x+1",
        "제1사분면 교점 (2, 3) 표시"
      ],
      "reason": "원본에 그림이 포함된 문항으로 이차함수와 직선의 교점 조건을 그래프로 제시한다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "QUAD_LINE_INTERSECT",
      "domain": "[-5, 5]",
      "elements": [
        "y=-1/4(x^2-16) 포물선",
        "직선 y=x+1 및 수평선 y=1",
        "제1사분면 교점 (2, 3)",
        "진수 조건 0 < x < 2sqrt(3) 구간 표시"
      ],
      "reason": "f(x)-1 > 0의 범위와 부등식 f(x)-1 >= x/2의 해가 만나는 구간을 시각적으로 확인한다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수 식 결정, 진수 조건 도출, 무리근 범위 비교까지 세 단계를 모두 서술해야 한다.",
    "level": "상",
    "primaryMethod": "x절편과 교점 (2,3)으로 이차식 f(x)를 결정한 뒤 진수 조건 0<x<2√3과 로그부등식을 연립한다.",
    "decisiveStep": "진수 조건 0 < x < 2√3을 먼저 세우고 x^2 + 2x - 12 <= 0의 해와 교집합해 정수 1, 2를 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그부등식",
      "l4": "이차함수가 포함된 로그부등식"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "그래프 조건으로 이차함수를 결정한 뒤 진수 조건을 포함한 로그부등식의 정수 해를 구하는 서술형 문항"
    },
    "crossConceptKeys": [
      "H15-M1-04"
    ],
    "conditionKeys": [
      "DOMAIN_CONSTRAINT"
    ],
    "integrationPattern": "DOMAIN_INTERSECTION",
    "item4slot": {
      "given": [
        "이차함수",
        "직선",
        "로그부등식"
      ],
      "goal": [
        "정수"
      ],
      "method": [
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
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-02",
    "subUnitKey": "H15-M1-02-LOGARITHM",
    "conceptClusterKey": "H15-M1-02-LOG-INEQ-BASE",
    "category": "로그함수",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-LOG-INEQ-BASE"
    ],
    "content": "부등식 $\\log_{|x+5|}\\left(x + \\frac{23}{4}\\right) \\le 2$를 만족시키는 실수 $x$의 값의 범위를 구하고, 그 과정을 서술하시오.",
    "choices": [],
    "answer": "$-\\frac{11}{2} \\le x < -5$ 또는 $-5 < x < -4$ 또는 $x \\ge -\\frac{7}{2}$",
    "solution": "먼저 밑의 조건과 진수 조건을 구한다.\n$$\n\\begin{aligned}\n&\\text{밑의 조건: } |x + 5| > 0,\\\\ |x + 5| \\ne 1 \\implies x \\ne -5,\\\\ x \\ne -6,\\\\ x \\ne -4 \\\\\n&\\text{진수 조건: } x + \\frac{23}{4} > 0 \\implies x > -\\frac{23}{4}\n\\end{aligned}\n$$\n따라서 기본 조건은 $x > -\\frac{23}{4}$, $x \\ne -5$, $x \\ne -4$이다. (참고로 $-\\frac{23}{4} = -5.75 > -6$이다.)\n이제 밑 $|x+5|$의 범위에 따라 두 경우로 나눈다.\n\n\n(i) $0 < |x + 5| < 1$일 때, 즉 $-6 < x < -5$ 또는 $-5 < x < -4$일 때:\n밑이 $1$보다 작으므로 부등호 방향이 바뀐다.\n$$\n\\begin{aligned}\nx + \\frac{23}{4} &\\ge |x + 5|^2 = x^2 + 10x + 25 \\\\\nx^2 + 9x + \\frac{77}{4} &\\le 0 \\\\\n4x^2 + 36x + 77 &\\le 0 \\\\\n(2x + 7)(2x + 11) &\\le 0 \\\\\n-\\frac{11}{2} \\le x &\\le -\\frac{7}{2}\n\\end{aligned}\n$$\n기본 조건 및 $0 < |x+5| < 1$과의 공통부분을 구하면 $-\\frac{11}{2} \\le x < -5$ 또는 $-5 < x < -4$이다.\n\n\n(ii) $|x + 5| > 1$일 때, 즉 $x < -6$ 또는 $x > -4$일 때 (기본 조건 $x > -\\frac{23}{4}$에 의해 $x > -4$만 해당):\n밑이 $1$보다 크므로 부등호 방향이 유지된다.\n$$\n\\begin{aligned}\nx + \\frac{23}{4} &\\le (x + 5)^2 \\\\\n(2x + 7)(2x + 11) &\\ge 0 \\\\\nx \\le -\\frac{11}{2} \\quad\\text{또는}\\quad x &\\ge -\\frac{7}{2}\n\\end{aligned}\n$$\n이를 $x > -4$와 연립하면 $x \\ge -\\frac{7}{2}$이다.\n\n\n(i), (ii)에서 구하는 실수 $x$의 값의 범위는 다음과 같다.\n$$-\\frac{11}{2} \\le x < -5 \\quad\\text{또는}\\quad -5 < x < -4 \\quad\\text{또는}\\quad x \\ge -\\frac{7}{2}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "미지수 밑의 범위를 나누어 푸는 로그부등식 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "밑·진수 조건과 0<밑<1, 밑>1 경우 분류 전개로 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑 조건(|x+5|≠1), 진수 조건, 절댓값 밑의 두 구간 분류 및 이차부등식 교집합을 모두 빈틈없이 서술해야 하는 최고난도 문항이다.",
    "level": "상",
    "primaryMethod": "밑 |x+5|≠1, >0과 진수 조건 x > -23/4를 세운 뒤 0 < |x+5| < 1과 |x+5| > 1로 나누어 이차부등식을 푼다.",
    "decisiveStep": "-23/4 = -5.75 > -6임을 확인하고 0 < |x+5| < 1에서 -5 제외, |x+5| > 1에서 x >= -7/2를 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그부등식",
      "l4": "밑에 미지수가 있는 로그부등식"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "절댓값이 포함된 미지수 밑의 범위를 나누어 푸는 최고난도 로그부등식 서술형 문항"
    },
    "crossConceptKeys": [
      "H15-M1-04"
    ],
    "conditionKeys": [
      "DOMAIN_CONSTRAINT"
    ],
    "integrationPattern": "CASE_SPLIT",
    "item4slot": {
      "given": [
        "로그부등식",
        "절댓값"
      ],
      "goal": [
        "범위"
      ],
      "method": [
        "밑",
        "진수조건",
        "경우분류",
        "이차부등식"
      ],
      "condition": []
    },
    "hold": ""
  }
];
