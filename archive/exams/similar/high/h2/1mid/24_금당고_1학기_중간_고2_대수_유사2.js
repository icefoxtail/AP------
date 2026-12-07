/* 24_금당고_1학기_중간_고2_대수_유사3 */
window.examTitle = "24_금당고_1학기_중간_고2_대수_유사2";
window.examDisplayTitle = "24_금당고_1학기_중간_고2_대수_유사2";
window.examMeta = {
  "stem": "24_금당고_1학기_중간_고2_대수_유사3",
  "sourceArchiveFile": "original/high/h2/1mid/24_금당고_1학기_중간_고2_대수.js",
  "examFolder": "1mid",
  "grade": "고2",
  "subject": "대수",
  "curriculum": "2022",
  "questionCount": 21,
  "totalScore": 100,
  "generatedAt": "2026-12-01",
  "generationMode": "STRICT_VARIANT"
};

window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "questionType": "객관식",
    "score": 3.8,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_LOG",
    "category": "지수",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "$\\sqrt[3]{-125}$의 값은?",
    "choices": [
      "$-25$",
      "$-15$",
      "$-10$",
      "$-5$",
      "$5$"
    ],
    "answer": "④",
    "solution": "$-125 = (-5)^3$이므로 세제곱근의 정의에 의하여\n$$\\sqrt[3]{-125} = \\sqrt[3]{(-5)^3} = -5$$\n따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "세제곱근의 값을 구하는 단순 수식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "거듭제곱근의 정의로 즉시 값이 구해지는 수식 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수의 세제곱근을 소인수분해 한 번으로 구하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "$-125 = (-5)^3$임을 이용해 홀수 차수 거듭제곱근 $\\sqrt[3]{-125}$의 실수 값을 구한다.",
    "decisiveStep": "$-125 = (-5)^3$으로 바꾸어 $\\sqrt[3]{(-5)^3} = -5$를 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "거듭제곱근",
      "l4": "거듭제곱근의 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "거듭제곱근 기본 계산 문항으로 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "계산형",
      "slots": {
        "given": [
          {
            "term": "거듭제곱근",
            "src": "stem",
            "quote": "\\sqrt[3]{-125}"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "값은?"
          }
        ],
        "method": [
          {
            "term": "거듭제곱근",
            "src": "solution",
            "quote": "\\sqrt[3]{(-5)^3} = -5"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": ""
  },
  {
    "id": 2,
    "sourceQid": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "questionType": "객관식",
    "score": 3.8,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_LOG",
    "category": "지수",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "$5^{\\frac{7}{4}} \\times 5^{\\frac{5}{4}}$의 값은?",
    "choices": [
      "$25$",
      "$125$",
      "$625$",
      "$3125$",
      "$15625$"
    ],
    "answer": "②",
    "solution": "밑이 같으므로 지수법칙을 적용하면 다음과 같다.\n$$\\begin{aligned}\n5^{\\frac{7}{4}} \\times 5^{\\frac{5}{4}} &= 5^{\\frac{7}{4} + \\frac{5}{4}} \\\\\n&= 5^{\\frac{12}{4}} = 5^3 = 125\n\\end{aligned}$$\n따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "유리수 지수의 곱셈을 계산하는 순수 수식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "지수법칙으로 지수를 더하여 바로 값을 구하는 수식 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "동일 밑의 유리수 지수 덧셈 한 번으로 답이 나오는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "밑이 $5$로 같은 두 거듭제곱의 곱에서 지수법칙으로 지수를 더한다.",
    "decisiveStep": "$\\frac{7}{4} + \\frac{5}{4} = 3$을 계산해 $5^3 = 125$를 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수의 확장",
      "l4": "유리수 지수"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "유리수 지수 기본 계산 문항으로 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "계산형",
      "slots": {
        "given": [
          {
            "term": "지수",
            "src": "stem",
            "quote": "5^{\\frac{7}{4}} \\times 5^{\\frac{5}{4}}"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "값은?"
          }
        ],
        "method": [
          {
            "term": "지수법칙",
            "src": "solution",
            "quote": "5^{\\frac{7}{4} + \\frac{5}{4}} = 5^3"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": ""
  },
  {
    "id": 3,
    "sourceQid": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "questionType": "객관식",
    "score": 3.8,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_LOG",
    "category": "로그",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "$1$이 아닌 세 양수 $u,\\ v,\\ w$에 대하여 $\\log_u v \\times \\log_v w \\times \\log_w u$의 값은?",
    "choices": [
      "$0$",
      "$\\log_u w$",
      "$\\log_w v$",
      "$1$",
      "$\\log_v u$"
    ],
    "answer": "④",
    "solution": "로그의 밑 변환 공식에 의하여 상용로그로 바꾸면 다음과 같다.\n$$\\begin{aligned}\n\\log_u v \\times \\log_v w \\times \\log_w u &= \\frac{\\log v}{\\log u} \\times \\frac{\\log w}{\\log v} \\times \\frac{\\log u}{\\log w} \\\\\n&= 1\n\\end{aligned}$$\n따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그의 밑 변환 공식으로 연쇄 약분되는 순수 수식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "밑 변환 공식 적용 후 분자·분모를 약분하는 수식 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑 변환 공식 한 번으로 모든 항이 약분되는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "로그의 밑 변환 공식을 적용해 세 로그의 곱을 연쇄 약분한다.",
    "decisiveStep": "$\\frac{\\log v}{\\log u} \\times \\frac{\\log w}{\\log v} \\times \\frac{\\log u}{\\log w} = 1$로 약분하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "밑의 변환 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "로그 밑 변환 공식 기본 문항으로 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "계산형",
      "slots": {
        "given": [
          {
            "term": "로그",
            "src": "stem",
            "quote": "\\log_u v \\times \\log_v w \\times \\log_w u"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "값은?"
          }
        ],
        "method": [
          {
            "term": "밑",
            "src": "solution",
            "quote": "\\frac{\\log v}{\\log u} \\times \\frac{\\log w}{\\log v} \\times \\frac{\\log u}{\\log w}"
          }
        ],
        "condition": [
          {
            "term": "밑",
            "src": "stem",
            "quote": "1이 아닌 세 양수 u, v, w"
          }
        ]
      },
      "steps": []
    },
    "hold": ""
  },
  {
    "id": 4,
    "sourceQid": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "questionType": "객관식",
    "score": 3.8,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_LOG",
    "category": "로그함수",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "방정식 $\\log_5(x + 11) = \\log_5(3x - 1)$의 해는?",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "③",
    "solution": "진수 조건에서 $x + 11 > 0$이고 $3x - 1 > 0$이므로 $x > \\dfrac{1}{3}$이다.\n양변의 밑이 $5$로 같으므로 진수를 비교하면\n$$\\begin{aligned}\nx + 11 &= 3x - 1 \\\\\n2x &= 12 \\implies x = 6\n\\end{aligned}$$\n$x = 6$은 진수 조건 $x > \\dfrac{1}{3}$을 만족시키므로 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "밑이 같은 기본 로그방정식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "진수 조건 확인 후 일차방정식을 푸는 순수 수식 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "진수를 비교한 일차방정식 한 번으로 해가 구해지는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "진수 조건 $x > \\frac{1}{3}$을 확인한 뒤 밑이 $5$인 두 로그의 진수를 같다고 놓고 푼다.",
    "decisiveStep": "$x + 11 = 3x - 1$에서 $x = 6$을 구해 진수 조건을 검증하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그방정식",
      "l4": "밑을 같게 할 수 있는 로그방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "기본 로그방정식 문항으로 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "계산형",
      "slots": {
        "given": [
          {
            "term": "로그방정식",
            "src": "stem",
            "quote": "\\log_5(x + 11) = \\log_5(3x - 1)"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "해는?"
          }
        ],
        "method": [
          {
            "term": "진수",
            "src": "solution",
            "quote": "x + 11 = 3x - 1"
          }
        ],
        "condition": [
          {
            "term": "진수",
            "src": "solution",
            "quote": "x > \\frac{1}{3}"
          }
        ]
      },
      "steps": []
    },
    "hold": ""
  },
  {
    "id": 5,
    "sourceQid": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "questionType": "객관식",
    "score": 4,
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
      "H22-A-04",
      "H22-A-04-TRIGONOMETRIC_BASIC",
      "H22-A-04-TRIGONOMETRIC_BASIC"
    ],
    "content": "다음 중 제$2$사분면의 각은?",
    "choices": [
      "$480^\\circ$",
      "$400^\\circ$",
      "$315^\\circ$",
      "$210^\\circ$",
      "$65^\\circ$"
    ],
    "answer": "①",
    "solution": "각 선지의 각을 $360^\\circ \\times n + \\alpha$ ($0^\\circ \\le \\alpha < 360^\\circ$, $n$은 정수) 꼴로 나타내면 다음과 같다.\n$$\\begin{aligned}\n\\text{① } & 480^\\circ = 360^\\circ \\times 1 + 120^\\circ \\quad (\\text{제}2\\text{사분면})  \\\\\n\\text{② } & 400^\\circ = 360^\\circ \\times 1 + 40^\\circ \\quad (\\text{제}1\\text{사분면}) \\\\\n\\text{③ } & 315^\\circ \\quad (\\text{제}4\\text{사분면})  \\\\\n\\text{④ } & 210^\\circ \\quad (\\text{제}3\\text{사분면})  \\\\\n\\text{⑤ } & 65^\\circ \\quad (\\text{제}1\\text{사분면}) \n\\end{aligned}$$\n따라서 제$2$사분면의 각은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "일반각의 사분면 판별 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$360^\\circ$의 배수를 뺀 양의 각의 범위로 사분면을 판별하는 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일반각에서 $360^\\circ$을 빼고 사분면만 판별하면 되는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "각 선지의 일반각을 $360^\\circ \\times n + \\alpha$ ($0^\\circ \\le \\alpha < 360^\\circ$) 꼴로 고쳐 $\\alpha$의 사분면을 판별한다.",
    "decisiveStep": "$480^\\circ = 360^\\circ + 120^\\circ$에서 $90^\\circ < 120^\\circ < 180^\\circ$임을 확인하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "일반각과 호도법",
      "l4": "사분면의 각"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "사분면의 각 판별 기본 문항으로 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "판별형",
      "slots": {
        "given": [
          {
            "term": "사분면",
            "src": "stem",
            "quote": "480^\\circ"
          }
        ],
        "goal": [
          {
            "term": "사분면",
            "src": "stem",
            "quote": "제2사분면의 각은?"
          }
        ],
        "method": [
          {
            "term": "사분면",
            "src": "solution",
            "quote": "480^\\circ = 360^\\circ \\times 1 + 120^\\circ"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": ""
  },
  {
    "id": 6,
    "sourceQid": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "questionType": "객관식",
    "score": 4,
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
      "H22-A-04",
      "H22-A-04-TRIGONOMETRIC_BASIC",
      "H22-A-04-TRIGONOMETRIC_BASIC"
    ],
    "content": "각 $\\theta$가 제$3$사분면의 각이고 $\\sin\\theta = -\\dfrac{2}{5}$일 때, $\\cos\\theta$의 값은?",
    "choices": [
      "$-1$",
      "$-\\dfrac{\\sqrt{23}}{5}$",
      "$-\\dfrac{\\sqrt{21}}{5}$",
      "$-\\dfrac{\\sqrt{19}}{5}$",
      "$\\dfrac{\\sqrt{21}}{5}$"
    ],
    "answer": "③",
    "solution": "$\\theta$가 제$3$사분면의 각이므로 $\\cos\\theta < 0$이다.\n$\\sin^2\\theta + \\cos^2\\theta = 1$에서\n$$\\begin{aligned}\n\\cos\\theta &= -\\sqrt{1 - \\sin^2\\theta} \\\\\n&= -\\sqrt{1 - \\left(-\\frac{2}{5}\\right)^2} \\\\\n&= -\\sqrt{1 - \\frac{4}{25}} = -\\sqrt{\\frac{21}{25}} = -\\frac{\\sqrt{21}}{5}\n\\end{aligned}$$\n따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "사분면 부호와 삼각함수 제곱관계를 이용하는 순수 수식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$\\cos\\theta < 0$ 부호 결정 후 $\\sin^2\\theta+\\cos^2\\theta=1$에 대입하는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱관계 계산과 사분면에 따른 부호 결정을 함께 수행해야 하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "제$3$사분면에서 $\\cos\\theta < 0$임을 확인하고 $\\sin^2\\theta + \\cos^2\\theta = 1$을 이용해 $\\cos\\theta$를 구한다.",
    "decisiveStep": "$\\cos\\theta = -\\sqrt{1 - (-\\frac{2}{5})^2} = -\\frac{\\sqrt{21}}{5}$로 음의 부호를 선택하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수 사이의 관계",
      "l4": "삼각함수의 값 구하기"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "삼각함수 제곱관계 기본 문항으로 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "계산형",
      "slots": {
        "given": [
          {
            "term": "삼각함수",
            "src": "stem",
            "quote": "\\sin\\theta = -\\dfrac{2}{5}"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "\\cos\\theta의 값은?"
          }
        ],
        "method": [
          {
            "term": "삼각함수",
            "src": "solution",
            "quote": "-\\sqrt{1 - \\sin^2\\theta}"
          }
        ],
        "condition": [
          {
            "term": "사분면",
            "src": "stem",
            "quote": "제3사분면의 각"
          }
        ]
      },
      "steps": []
    },
    "hold": ""
  },
  {
    "id": 7,
    "sourceQid": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "questionType": "객관식",
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_LOG",
    "category": "로그함수",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "부등식 $(\\log_2 x)^2 - \\log_2 x^5 + 6 < 0$을 만족시키는 자연수 $x$의 개수는?",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "③",
    "solution": "진수 조건에 의하여 $x > 0$이다. $\\log_2 x^5 = 5\\log_2 x$이므로 $\\log_2 x = t$로 치환하면 주어진 부등식은\n$$\\begin{aligned}\nt^2 - 5t + 6 &< 0 \\\\\n(t - 2)(t - 3) &< 0 \\\\\n2 &< t < 3\n\\end{aligned}$$\n즉, $2 < \\log_2 x < 3$이고 밑이 $2 > 1$이므로\n$$2^2 < x < 2^3 \\iff 4 < x < 8$$\n이를 만족시키는 자연수 $x$는 $5,\\ 6,\\ 7$의 $3$개이므로 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "치환을 이용한 이차 로그부등식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$t=\\log_2 x$로 치환해 이차부등식을 푼 뒤 지수 꼴로 되돌리는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그 성질 변형, 치환 이차부등식, 부등식 환원의 3단계를 거치는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$t = \\log_2 x$로 치환해 이차부등식 $t^2 - 5t + 6 < 0$을 풀고 $x$의 범위로 환원해 자연수 개수를 센다.",
    "decisiveStep": "$2 < \\log_2 x < 3$으로부터 $4 < x < 8$을 얻어 자연수 $5, 6, 7$의 $3$개를 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그부등식",
      "l4": "log_a x 꼴이 반복되는 로그부등식"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "치환형 로그부등식 문항으로 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "계산형",
      "slots": {
        "given": [
          {
            "term": "로그부등식",
            "src": "stem",
            "quote": "(\\log_2 x)^2 - \\log_2 x^5 + 6 < 0"
          }
        ],
        "goal": [
          {
            "term": "개수",
            "src": "stem",
            "quote": "자연수 $x$의 개수는?"
          }
        ],
        "method": [
          {
            "term": "이차방정식",
            "src": "solution",
            "quote": "(t - 2)(t - 3) < 0"
          }
        ],
        "condition": [
          {
            "term": "진수",
            "src": "solution",
            "quote": "x > 0"
          }
        ]
      },
      "steps": []
    },
    "hold": ""
  },
  {
    "id": 8,
    "sourceQid": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "questionType": "객관식",
    "score": 4.2,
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
      "H22-A-04",
      "H22-A-04-TRIGONOMETRIC_BASIC",
      "H22-A-04-TRIGONOMETRIC_BASIC"
    ],
    "content": "호의 길이가 $4\\pi$, 넓이가 $12\\pi$인 부채꼴의 반지름의 길이를 $r$, 중심각의 크기를 $\\theta$라 할 때, $\\dfrac{\\theta}{r}$의 값은?",
    "choices": [
      "$\\dfrac{\\pi}{18}$",
      "$\\dfrac{\\pi}{9}$",
      "$\\dfrac{\\pi}{6}$",
      "$\\dfrac{2\\pi}{9}$",
      "$\\dfrac{\\pi}{3}$"
    ],
    "answer": "②",
    "solution": "부채꼴의 넓이 공식 $S = \\dfrac{1}{2}rl$에 $l = 4\\pi$, $S = 12\\pi$를 대입하면\n$$12\\pi = \\frac{1}{2} \\cdot r \\cdot 4\\pi = 2\\pi r \\implies r = 6$$\n또한 호의 길이 공식 $l = r\\theta$에서\n$$4\\pi = 6\\theta \\implies \\theta = \\frac{2}{3}\\pi$$\n따라서 구하는 값은\n$$\\frac{\\theta}{r} = \\frac{\\frac{2}{3}\\pi}{6} = \\frac{\\pi}{9}$$\n이므로 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "부채꼴의 호의 길이와 넓이 공식을 연립하는 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$S=\\frac{1}{2}rl$과 $l=r\\theta$를 차례로 적용하는 수식 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 공식으로부터 $r$과 $\\theta$를 순차적으로 구해 비를 계산하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "넓이 공식 $S=\\frac{1}{2}rl$로 반지름 $r$을 구하고 $l=r\\theta$로 중심각 $\\theta$를 구해 $\\frac{\\theta}{r}$을 계산한다.",
    "decisiveStep": "$r=6$과 $\\theta=\\frac{2}{3}\\pi$를 차례로 구해 $\\frac{\\theta}{r}=\\frac{\\pi}{9}$를 얻는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "일반각과 호도법",
      "l4": "부채꼴의 호의 길이와 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "부채꼴 공식 연립 문항으로 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "계산형",
      "slots": {
        "given": [
          {
            "term": "부채꼴",
            "src": "stem",
            "quote": "호의 길이가 4\\pi, 넓이가 12\\pi인 부채꼴"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "\\dfrac{\\theta}{r}의 값은?"
          }
        ],
        "method": [
          {
            "term": "넓이",
            "src": "solution",
            "quote": "12\\pi = \\frac{1}{2} \\cdot r \\cdot 4\\pi"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": ""
  },
  {
    "id": 9,
    "sourceQid": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "questionType": "객관식",
    "score": 4.2,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_EQUATION",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_EQUATION",
    "category": "삼각함수의 그래프",
    "tags": [
      "H22-A-04",
      "H22-A-04-TRIGONOMETRIC_EQUATION",
      "H22-A-04-TRIGONOMETRIC_EQUATION"
    ],
    "content": "$0 \\le x < 2\\pi$에서 방정식 $2\\cos^2 x + \\cos x - 1 = 0$의 모든 해의 합은?",
    "choices": [
      "$2\\pi$",
      "$3\\pi$",
      "$\\dfrac{7}{2}\\pi$",
      "$4\\pi$",
      "$\\dfrac{9}{2}\\pi$"
    ],
    "answer": "②",
    "solution": "주어진 방정식의 좌변을 인수분해하면\n$$\\begin{aligned}\n(2\\cos x - 1)(\\cos x + 1) &= 0 \\\\\n\\cos x = \\frac{1}{2} \\quad &\\text{또는} \\quad \\cos x = -1\n\\end{aligned}$$\n$0 \\le x < 2\\pi$에서 각 방정식의 해를 구하면\n- $\\cos x = \\dfrac{1}{2}$일 때: $x = \\dfrac{\\pi}{3},\\ \\dfrac{5}{3}\\pi$\n- $\\cos x = -1$일 때: $x = \\pi$\n따라서 모든 해의 합은 $\\dfrac{\\pi}{3} + \\dfrac{5}{3}\\pi + \\pi = 3\\pi$이므로 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해로 풀리는 이차 삼각방정식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해 후 $[0, 2\\pi)$ 내 특수각 해를 모두 구해 더하는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "코사인에 관한 이차식을 인수분해하여 모든 특수각 해의 합을 구하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "방정식을 $(2\\cos x - 1)(\\cos x + 1) = 0$으로 인수분해해 $[0, 2\\pi)$의 모든 근을 합산한다.",
    "decisiveStep": "$\\cos x = \\frac{1}{2}$의 해 $\\frac{\\pi}{3}, \\frac{5}{3}\\pi$와 $\\cos x = -1$의 해 $\\pi$를 모두 구해 더하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "삼각방정식",
      "l4": "이차식의 꼴의 삼각방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "이차 삼각방정식 문항으로 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "계산형",
      "slots": {
        "given": [
          {
            "term": "삼각방정식",
            "src": "stem",
            "quote": "2\\cos^2 x + \\cos x - 1 = 0"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "모든 해의 합은?"
          }
        ],
        "method": [
          {
            "term": "삼각방정식",
            "src": "solution",
            "quote": "(2\\cos x - 1)(\\cos x + 1) = 0"
          }
        ],
        "condition": [
          {
            "term": "방정식",
            "src": "stem",
            "quote": "0 \\le x < 2\\pi"
          }
        ]
      },
      "steps": []
    },
    "hold": ""
  },
  {
    "id": 10,
    "sourceQid": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "questionType": "객관식",
    "score": 4.2,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_EQUATION",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_EQUATION",
    "category": "삼각함수의 그래프",
    "tags": [
      "H22-A-04",
      "H22-A-04-TRIGONOMETRIC_EQUATION",
      "H22-A-04-TRIGONOMETRIC_EQUATION"
    ],
    "content": "$0 \\le x \\le \\dfrac{\\pi}{2}$에서 부등식 $\\tan\\left(x + \\dfrac{\\pi}{4}\\right) \\ge \\sqrt{3}$의 해가 $\\alpha \\le x < \\beta$일 때, $\\tan(\\beta - \\alpha)$의 값은?",
    "choices": [
      "$\\dfrac{\\sqrt{3}}{3}$",
      "$\\dfrac{\\sqrt{2}}{2}$",
      "$1$",
      "$\\sqrt{3}$",
      "$2$"
    ],
    "answer": "①",
    "solution": "$t = x + \\dfrac{\\pi}{4}$로 놓으면 $0 \\le x \\le \\dfrac{\\pi}{2}$에서 $\\dfrac{\\pi}{4} \\le t \\le \\dfrac{3}{4}\\pi$이다.\n이 범위에서 $\\tan t \\ge \\sqrt{3}$을 만족시키는 $t$의 범위는\n$$\\frac{\\pi}{3} \\le t < \\frac{\\pi}{2}$$\n즉, $\\dfrac{\\pi}{3} \\le x + \\dfrac{\\pi}{4} < \\dfrac{\\pi}{2}$이므로\n$$\\frac{\\pi}{12} \\le x < \\frac{\\pi}{4}$$\n따라서 $\\alpha = \\dfrac{\\pi}{12}$, $\\beta = \\dfrac{\\pi}{4}$이므로\n$$\\tan(\\beta - \\alpha) = \\tan\\left(\\frac{\\pi}{4} - \\frac{\\pi}{12}\\right) = \\tan\\frac{\\pi}{6} = \\frac{\\sqrt{3}}{3}$$\n이므로 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "치환을 이용한 일차 탄젠트 삼각부등식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "치환 구간 $[\\frac{\\pi}{4}, \\frac{3}{4}\\pi]$에서 점근선 $\\frac{\\pi}{2}$를 경계로 해를 구하는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "탄젠트함수의 점근선 경계($\\frac{\\pi}{2}$ 제외)를 정확히 처리해야 하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$t = x + \\frac{\\pi}{4}$로 치환한 범위에서 점근선 $t = \\frac{\\pi}{2}$를 주의하며 $\\tan t \\ge \\sqrt{3}$의 해를 구한다.",
    "decisiveStep": "$\\frac{\\pi}{3} \\le x + \\frac{\\pi}{4} < \\frac{\\pi}{2}$로부터 $\\beta - \\alpha = \\frac{\\pi}{6}$을 얻는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "삼각부등식",
      "l4": "탄젠트함수의 부등식"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "탄젠트 삼각부등식 문항으로 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "계산형",
      "slots": {
        "given": [
          {
            "term": "삼각부등식",
            "src": "stem",
            "quote": "\\tan\\left(x + \\dfrac{\\pi}{4}\\right) \\ge \\sqrt{3}"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "\\tan(\\beta - \\alpha)의 값은?"
          }
        ],
        "method": [
          {
            "term": "삼각부등식",
            "src": "solution",
            "quote": "\\frac{\\pi}{3} \\le t < \\frac{\\pi}{2}"
          }
        ],
        "condition": [
          {
            "term": "부등식",
            "src": "stem",
            "quote": "0 \\le x \\le \\dfrac{\\pi}{2}"
          }
        ]
      },
      "steps": []
    },
    "hold": ""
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
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_LOG",
    "category": "지수",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "자연수 $n$ ($n \\ge 2$)에 대하여 $-n^2 + 13n - 36$의 $n$제곱근 중에서 실수인 것의 개수를 $f(n)$이라 할 때, $f(n) + f(n + 1) = 3$을 만족시키는 모든 자연수 $n$의 값의 합은?",
    "choices": [
      "$18$",
      "$21$",
      "$24$",
      "$26$",
      "$29$"
    ],
    "answer": "④",
    "solution": "$-n^2 + 13n - 36 = -(n - 4)(n - 9)$의 부호와 $n$의 홀짝성에 따라 $f(n)$을 구하면 다음과 같다.\n- $n = 2$: 음수, 짝수 $\\implies f(2) = 0$\n- $n = 3$: 음수, 홀수 $\\implies f(3) = 1$\n- $n = 4$: $0$ $\\implies f(4) = 1$\n- $n = 5,\\ 7$: 양수, 홀수 $\\implies f(5) = f(7) = 1$\n- $n = 6,\\ 8$: 양수, 짝수 $\\implies f(6) = f(8) = 2$\n- $n = 9$: $0$ $\\implies f(9) = 1$\n- $n \\ge 10$: 음수이므로 $n$이 짝수일 때 $f(n) = 0$, 홀수일 때 $f(n) = 1$\n\n\n$f(n) + f(n + 1) = 3$이 되려면 두 값 중 하나가 $2$, 다른 하나가 $1$이어야 한다. 따라서 가능한 $n$은\n$$n = 5,\\ 6,\\ 7,\\ 8$$\n이므로 모든 자연수 $n$의 값의 합은 $5 + 6 + 7 + 8 = 26$이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차식의 부호와 n의 홀짝성에 따른 실수 거듭제곱근 개수 판별 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "구간별 $f(n)$ 값을 나열해 $f(n)+f(n+1)=3$인 $n$을 찾는 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차식의 부호 변화와 $n$의 홀짝성을 동시에 분류해 이웃항 합 조건을 따져야 하는 중상급 문항이다.",
    "level": "중",
    "primaryMethod": "$-(n-4)(n-9)$의 부호와 $n$의 홀짝성으로 $f(n)$을 구하고 $f(n)+f(n+1)=3$을 만족하는 $n$을 모두 찾는다.",
    "decisiveStep": "$f(n)=2$인 $n=6, 8$의 이웃 $n=5, 6, 7, 8$에서 합이 $3$이 됨을 확인하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "거듭제곱근",
      "l4": "실수인 거듭제곱근의 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "거듭제곱근 실수 개수 함수 문항으로 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "계산형",
      "slots": {
        "given": [
          {
            "term": "거듭제곱근",
            "src": "stem",
            "quote": "-n^2 + 13n - 36의 n제곱근 중에서 실수인 것의 개수"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "모든 자연수 $n$의 값의 합은?"
          }
        ],
        "method": [
          {
            "term": "거듭제곱근",
            "src": "solution",
            "quote": "f(6) = f(8) = 2"
          }
        ],
        "condition": [
          {
            "term": "거듭제곱근",
            "src": "stem",
            "quote": "f(n) + f(n + 1) = 3"
          }
        ]
      },
      "steps": []
    },
    "hold": ""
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
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_LOG",
    "category": "지수",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "두 자연수 $n,\\ m$에 대하여 $n \\times \\left(\\dfrac{\\sqrt[6]{7}}{\\sqrt[6]{3}}\\right)^m$이 자연수일 때, $m + n$의 최솟값은?",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "⑤",
    "solution": "주어진 식을 유리수 지수로 나타내면 다음과 같다.\n$$n \\times \\left(\\frac{\\sqrt[6]{7}}{\\sqrt[6]{3}}\\right)^m = n \\times \\frac{7^{\\frac{m}{6}}}{3^{\\frac{m}{6}}}$$\n이 값이 자연수가 되려면 $n$이 자연수이고 $3$과 $7$이 서로소이므로, 먼저 $7^{\\frac{m}{6}}$이 자연수가 되어야 한다. 즉, $m$은 $6$의 배수이므로\n$$m = 6k \\quad (k\\text{는 자연수})$$\n이때 주어진 식은 $n \\times \\dfrac{7^k}{3^k}$이 되므로 $n$은 $3^k$의 배수여야 한다.\n따라서 $m + n \\ge 6k + 3^k$이고, $k = 1$일 때 $m = 6$, $n = 3$으로 $m + n$의 최솟값은 $6 + 3 = 9$이다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "거듭제곱근 식의 자연수 조건을 구하는 정수론적 지수 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "서로소 조건으로 $m$과 $n$의 배수 조건을 분리해 최솟값을 구하는 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분자·분모의 서로소 소인수에 대해 각각의 자연수 조건을 동시에 만족시키는 최솟값을 찾아야 하는 문항이다.",
    "level": "중",
    "primaryMethod": "유리수 지수로 고친 뒤 서로소 조건으로부터 $6 \\mid m$과 $3^k \\mid n$을 끌어내어 $m+n$의 최솟값을 구한다.",
    "decisiveStep": "$m=6k$일 때 $n$이 $3^k$의 배수여야 함을 파악해 $k=1$에서 최솟값 $6+3=9$를 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수의 확장",
      "l4": "거듭제곱근이 자연수가 될 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "거듭제곱근 자연수 조건 문항으로 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "계산형",
      "slots": {
        "given": [
          {
            "term": "지수",
            "src": "stem",
            "quote": "n \\times \\left(\\dfrac{\\sqrt[6]{7}}{\\sqrt[6]{3}}\\right)^m"
          }
        ],
        "goal": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "m + n의 최솟값은?"
          }
        ],
        "method": [
          {
            "term": "지수법칙",
            "src": "solution",
            "quote": "n \\times \\frac{7^{\\frac{m}{6}}}{3^{\\frac{m}{6}}}"
          }
        ],
        "condition": [
          {
            "term": "지수",
            "src": "stem",
            "quote": "자연수일 때"
          }
        ]
      },
      "steps": []
    },
    "hold": ""
  },
  {
    "id": 13,
    "sourceQid": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "questionType": "객관식",
    "score": 4.6,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-03",
    "subUnitKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "conceptClusterKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "category": "로그함수",
    "tags": [
      "H22-A-03",
      "H22-A-03-LOGARITHMIC_FUNCTION",
      "H22-A-03-LOGARITHMIC_FUNCTION"
    ],
    "content": "양수 $k$에 대하여 $1 \\le x \\le 3$에서 함수 $y = \\log_2(x^2 - 2kx + k^2 + 7) + 1$의 최솟값은 $5$, 최댓값은 $M$일 때, $k + 2^M$의 값은?",
    "choices": [
      "$38$",
      "$46$",
      "$54$",
      "$62$",
      "$70$"
    ],
    "answer": "⑤",
    "solution": "$g(x) = x^2 - 2kx + k^2 + 7 = (x - k)^2 + 7$이라 하자. 밑이 $2 > 1$이므로 $y = \\log_2 g(x) + 1$은 $g(x)$가 최소일 때 최솟값 $5$를 갖는다.\n즉, $g(x)$의 최솟값이 $\\log_2 g(x) + 1 = 5 \\implies \\log_2 g(x) = 4 \\implies 2^4 = 16$이므로 $(x - k)^2$의 최솟값이 $16 - 7 = 9$여야 한다.\n- $0 < k < 1$이면 $1 \\le x \\le 3$에서 최솟값은 $(1 - k)^2 < 1$이므로 조건에 맞지 않는다.\n- $1 \\le k \\le 3$이면 $x = k$에서 최솟값 $0$이므로 조건에 맞지 않는다.\n- $k > 3$이면 $x = 3$에서 최솟값 $(3 - k)^2 = 9$를 가지므로 $k - 3 = 3 \\implies k = 6$이다.\n\n\n$k = 6$일 때 $g(x) = (x - 6)^2 + 7$은 $1 \\le x \\le 3$에서 $x = 1$일 때 최댓값 $(1 - 6)^2 + 7 = 32$를 갖는다.\n따라서 $M = \\log_2 32 + 1 = 5 + 1 = 6$이므로\n$$k + 2^M = 6 + 2^6 = 6 + 64 = 70$$\n이다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차식과 로그함수의 합성함수 최대·최소 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "축 $x=k$의 위치에 따라 최솟값 구간을 분류해 $k$를 정하는 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그 진수의 이차함수 대칭축 위치 분류를 통해 미정계수 $k$를 역산해야 하는 중상급 문항이다.",
    "level": "중",
    "primaryMethod": "진수 $g(x)=(x-k)^2+7$의 대칭축 $k$의 위치를 구간 $[1, 3]$과 비교해 $k=6$을 결정한 뒤 최댓값 $M$을 구한다.",
    "decisiveStep": "최솟값이 $16$이 되려면 $k > 3$이어야 함을 판단해 $(3-k)^2=9$에서 $k=6$을 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 최대·최소",
      "l4": "합성된 로그함수의 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_EXTREMUM",
      "templateKey": "TPL_FUNCTION_EXTREMUM_PARAMETER_MODEL",
      "why": "구간 내 미정계수 대칭축을 포함한 합성 로그함수의 최대·최소 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "계산형",
      "slots": {
        "given": [
          {
            "term": "로그함수",
            "src": "stem",
            "quote": "y = \\log_2(x^2 - 2kx + k^2 + 7) + 1"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "k + 2^M의 값은?"
          }
        ],
        "method": [
          {
            "term": "이차함수",
            "src": "solution",
            "quote": "(x - k)^2 + 7"
          }
        ],
        "condition": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "1 \\le x \\le 3에서 최솟값은 5"
          }
        ]
      },
      "steps": []
    },
    "hold": ""
  },
  {
    "id": 14,
    "sourceQid": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "questionType": "객관식",
    "score": 4.6,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "category": "삼각함수의 그래프",
    "tags": [
      "H22-A-04",
      "H22-A-04-TRIGONOMETRIC_GRAPH",
      "H22-A-04-TRIGONOMETRIC_GRAPH"
    ],
    "content": "두 양수 $a,\\ b$에 대하여 곡선 $y = a\\sin\\dfrac{\\pi}{b}x$ ($0 \\le x \\le 3b$)이 직선 $y = a$와 만나는 서로 다른 두 점을 $\\text{A},\\ \\text{B}$라 하자.\n\n삼각형 $\\text{OAB}$의 넓이가 $9$이고 직선 $\\text{OA}$의 기울기와 직선 $\\text{OB}$의 기울기의 곱이 $\\dfrac{9}{5}$일 때, $a + b$의 값은? (단, $\\text{O}$는 원점이다.)",
    "choices": [
      "$\\dfrac{3\\sqrt{6}}{2}$",
      "$2\\sqrt{6}$",
      "$\\dfrac{5\\sqrt{6}}{2}$",
      "$3\\sqrt{6}$",
      "$\\dfrac{7\\sqrt{6}}{2}$"
    ],
    "answer": "③",
    "solution": "곡선 $y = a\\sin\\dfrac{\\pi}{b}x$의 주기는 $\\dfrac{2\\pi}{\\frac{\\pi}{b}} = 2b$이므로 $0 \\le x \\le 3b$에서 직선 $y = a$와 만나는 두 점의 좌표는\n$$\\text{A}\\left(\\frac{b}{2},\\ a\\right), \\quad \\text{B}\\left(\\frac{5b}{2},\\ a\\right)$$\n선분 $\\text{AB}$의 길이는 $\\dfrac{5b}{2} - \\dfrac{b}{2} = 2b$이고 삼각형 $\\text{OAB}$의 높이는 $a$이므로 넓이 조건에서\n$$\\frac{1}{2} \\cdot 2b \\cdot a = ab = 9 \\qquad \\cdots\\text{①}$$\n두 직선 $\\text{OA},\\ \\text{OB}$의 기울기의 곱이 $\\dfrac{9}{5}$이므로\n$$\\frac{a}{\\frac{b}{2}} \\cdot \\frac{a}{\\frac{5b}{2}} = \\frac{4a^2}{5b^2} = \\frac{9}{5} \\implies \\frac{a^2}{b^2} = \\frac{9}{4} \\implies a = \\frac{3}{2}b \\qquad \\cdots\\text{②}$$\n②를 ①에 대입하면 $\\dfrac{3}{2}b^2 = 9 \\implies b^2 = 6$이므로 $b = \\sqrt{6}$ ($b > 0$), $a = \\dfrac{3\\sqrt{6}}{2}$이다.\n따라서 $a + b = \\dfrac{3\\sqrt{6}}{2} + \\sqrt{6} = \\dfrac{5\\sqrt{6}}{2}$이므로 정답은 ③이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "TRIG_CURVE_TANGENT_TRIANGLE_OAB",
      "spec": "좌표평면 위에 y = a sin(pi*x/b) (0 <= x <= 3b) 그래프와 수평선 y = a를 그리고, 두 접점 A(b/2, a), B(5b/2, a) 및 원점 O를 점선 OA, OB로 연결하여 삼각형 OAB와 라벨 O, A, B, y=a, y=a sin(pi*x/b)를 표시한다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "주기 공식으로 A, B 좌표를 구한 뒤 넓이와 기울기 곱을 연립하는 수식 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주기성을 이용해 접점 좌표를 문자로 두고 넓이와 기울기 조건을 연립하는 중상급 문항이다.",
    "level": "중",
    "primaryMethod": "사인함수의 주기 $2b$로 두 점 $\\text{A}(\\frac{b}{2}, a), \\text{B}(\\frac{5b}{2}, a)$를 구한 뒤 삼각형 넓이 $ab=9$와 기울기 곱 식을 연립한다.",
    "decisiveStep": "$ab = 9$와 $\\frac{4a^2}{5b^2} = \\frac{9}{5}$를 연립하여 $b = \\sqrt{6}, a = \\frac{3\\sqrt{6}}{2}$를 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "삼각함수의 그래프",
      "l4": "삼각함수의 그래프와 도형의 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
      "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
      "why": "사인함수 그래프와 직선의 교점으로 만든 삼각형 넓이·기울기 연립 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "계산형",
      "slots": {
        "given": [
          {
            "term": "삼각함수",
            "src": "stem",
            "quote": "y = a\\sin\\dfrac{\\pi}{b}x"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "a + b의 값은?"
          }
        ],
        "method": [
          {
            "term": "주기",
            "src": "solution",
            "quote": "2b"
          }
        ],
        "condition": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "삼각형 \\text{OAB}의 넓이가 9"
          }
        ]
      },
      "steps": []
    },
    "hold": ""
  },
  {
    "id": 15,
    "sourceQid": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "questionType": "객관식",
    "score": 4.6,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_EQUATION",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_EQUATION",
    "category": "삼각함수의 그래프",
    "tags": [
      "H22-A-04",
      "H22-A-04-TRIGONOMETRIC_EQUATION",
      "H22-A-04-TRIGONOMETRIC_EQUATION"
    ],
    "content": "$-a \\le x \\le a$에서 방정식 $\\sin^2\\left(x + \\dfrac{\\pi}{2}\\right) - \\sin^2 x = 0$이 서로 다른 $6$개의 근을 갖도록 하는 양수 $a$의 최솟값은 $\\dfrac{q}{p}\\pi$이다. $p + q$의 값은? (단, $p$와 $q$는 서로소인 자연수이다.)",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "⑤",
    "solution": "$\\sin\\left(x + \\dfrac{\\pi}{2}\\right) = \\cos x$이므로 주어진 방정식은\n$$\\cos^2 x - \\sin^2 x = 0 \\iff \\tan^2 x = 1 \\iff \\tan x = \\pm 1$$\n양수인 해를 작은 것부터 차례대로 나열하면 $\\dfrac{\\pi}{4},\\ \\dfrac{3}{4}\\pi,\\ \\dfrac{5}{4}\\pi,\\ \\cdots$이고, 음수인 해는 원점 대칭에 의해 $-\\dfrac{\\pi}{4},\\ -\\dfrac{3}{4}\\pi,\\ -\\dfrac{5}{4}\\pi,\\ \\cdots$이다.\n구간 $[-a,\\ a]$에서 서로 다른 $6$개의 근을 가지려면 $\\pm\\dfrac{\\pi}{4},\\ \\pm\\dfrac{3}{4}\\pi,\\ \\pm\\dfrac{5}{4}\\pi$를 포함해야 하므로 양수 $a$의 최솟값은 $\\dfrac{5}{4}\\pi$이다.\n따라서 $p = 4$, $q = 5$이므로 $p + q = 4 + 5 = 9$이다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "각 변환과 탄젠트 방정식의 대칭 근 개수 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대칭 구간 $[-a, a]$에서 양·음의 근이 쌍으로 나타남을 이용하는 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각 변환 후 대칭 구간에서 6개의 근이 포함되는 최소 구간 끝값을 정확히 잡아야 하는 중상급 문항이다.",
    "level": "중",
    "primaryMethod": "각 변환으로 $\\tan^2 x = 1$을 유도하고 대칭 구간 $[-a, a]$에 $6$개의 근이 들어가는 최소 경계 $a = \\frac{5}{4}\\pi$를 찾는다.",
    "decisiveStep": "양의 근 $\\frac{\\pi}{4}, \\frac{3}{4}\\pi, \\frac{5}{4}\\pi$와 음의 근 $3$쌍이 포함되는 최소 $a = \\frac{5}{4}\\pi$를 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "삼각방정식",
      "l4": "삼각방정식의 실근의 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "대칭 구간 내 삼각방정식 실근 개수 문항으로 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "계산형",
      "slots": {
        "given": [
          {
            "term": "삼각방정식",
            "src": "stem",
            "quote": "\\sin^2\\left(x + \\dfrac{\\pi}{2}\\right) - \\sin^2 x = 0"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "p + q의 값은?"
          }
        ],
        "method": [
          {
            "term": "대칭성",
            "src": "solution",
            "quote": "\\tan x = \\pm 1"
          }
        ],
        "condition": [
          {
            "term": "개수",
            "src": "stem",
            "quote": "서로 다른 6개의 근"
          }
        ]
      },
      "steps": []
    },
    "hold": ""
  },
  {
    "id": 16,
    "sourceQid": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "questionType": "객관식",
    "score": 4.6,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-02",
    "subUnitKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "conceptClusterKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "category": "지수함수",
    "tags": [
      "H22-A-02",
      "H22-A-02-EXPONENTIAL_FUNCTION",
      "H22-A-02-EXPONENTIAL_FUNCTION"
    ],
    "content": "점 $\\text{A}(10,\\ 0)$을 지나는 직선 $y = -x + 10$이 두 곡선 $y = a^x$, $y = \\log_a x$와 만나는 점을 각각 $\\text{B},\\ \\text{C}$라 하고, 점 $\\text{B}$를 지나고 $y$축에 수직인 직선이 곡선 $y = \\log_a x$와 만나는 점을 $\\text{D}$라 하자. $\\overline{\\text{BC}} : \\overline{\\text{CA}} = 3 : 1$일 때, 삼각형 $\\text{BCD}$의 넓이는? (단, $a > 1$)",
    "choices": [
      "$12282$",
      "$12285$",
      "$12288$",
      "$12291$",
      "$12294$"
    ],
    "answer": "①",
    "solution": "두 함수 $y = a^x$와 $y = \\log_a x$는 직선 $y = x$에 대하여 대칭이고, 직선 $y = -x + 10$은 직선 $y = x$와 수직이므로 두 점 $\\text{B},\\ \\text{C}$는 직선 $y = x$에 대하여 대칭이다.\n점 $\\text{B}$의 좌표를 $(t,\\ 10 - t)$ ($t < 5$)라 하면 $\\text{C}(10 - t,\\ t)$이고 $\\text{A}(10,\\ 0)$이다.\n$\\overline{\\text{BC}} : \\overline{\\text{CA}} = 3 : 1$이므로 $x$좌표의 차의 비에서\n$$\\{(10 - t) - t\\} : \\{10 - (10 - t)\\} = (10 - 2t) : t = 3 : 1 \\implies 10 - 2t = 3t \\implies t = 2$$\n따라서 $\\text{B}(2,\\ 8)$, $\\text{C}(8,\\ 2)$이다. 점 $\\text{B}(2,\\ 8)$이 $y = a^x$ 위의 점이므로 $a^2 = 8$이다.\n점 $\\text{D}$는 $y$좌표가 $8$이고 곡선 $y = \\log_a x$ 위의 점이므로 $8 = \\log_a x \\implies x = a^8 = (a^2)^4 = 8^4 = 4096$이다.\n즉, $\\text{D}(4096,\\ 8)$이므로 선분 $\\text{BD}$의 길이는 $4096 - 2 = 4094$, 점 $\\text{C}(8,\\ 2)$에서 직선 $\\text{BD}$($y = 8$)까지의 높이는 $8 - 2 = 6$이다.\n따라서 삼각형 $\\text{BCD}$의 넓이는\n$$\\frac{1}{2} \\times 4094 \\times 6 = 12282$$\n이므로 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "역함수 대칭성과 좌표 관계가 식만으로 명확히 주어져 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "y=x 대칭으로 B, C 좌표를 구한 뒤 D의 x좌표 8^4을 계산하는 해석기하 풀이이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "역함수 대칭성, 직선 위 내분 비율, 지수 거듭제곱 계산을 결합한 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "$y=a^x$와 $y=\\log_a x$의 $y=x$ 대칭성을 이용해 선분 비 $3:1$로부터 $\\text{B}(2,8), \\text{C}(8,2)$를 구하고 $\\text{D}$의 좌표를 역산한다.",
    "decisiveStep": "$(10-2t):t = 3:1$에서 $t=2$를 구하고 $a^2=8$을 이용해 $x_D = a^8 = 4096$을 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수와 로그함수의 역함수",
      "l4": "역함수 관계와 도형의 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
      "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
      "why": "지수·로그 역함수 대칭성과 직선 교점 비율을 활용한 고난도 문항"
    },
    "crossConceptKeys": [
      "H22-A-03-LOGARITHMIC_FUNCTION"
    ],
    "conditionKeys": [],
    "integrationPattern": "CONCEPT_MIX",
    "item4slot": {
      "format": "계산형",
      "slots": {
        "given": [
          {
            "term": "지수함수",
            "src": "stem",
            "quote": "y = a^x"
          },
          {
            "term": "로그함수",
            "src": "stem",
            "quote": "y = \\log_a x"
          }
        ],
        "goal": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "삼각형 \\text{BCD}의 넓이는?"
          }
        ],
        "method": [
          {
            "term": "대칭성",
            "src": "solution",
            "quote": "\\text{B}(2, 8), \\text{C}(8, 2)"
          }
        ],
        "condition": [
          {
            "term": "거리",
            "src": "stem",
            "quote": "\\overline{\\text{BC}} : \\overline{\\text{CA}} = 3 : 1"
          }
        ]
      },
      "steps": []
    },
    "hold": ""
  },
  {
    "id": 17,
    "sourceQid": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "questionType": "객관식",
    "score": 4.8,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "category": "삼각함수의 그래프",
    "tags": [
      "H22-A-04",
      "H22-A-04-TRIGONOMETRIC_GRAPH",
      "H22-A-04-TRIGONOMETRIC_GRAPH"
    ],
    "content": "닫힌구간 $[0,\\ 2\\pi]$에서 정의된 함수 $f(x)$는\n$$f(x) = \\begin{cases} \\cos x & \\left(0 \\le x \\le \\dfrac{k}{6}\\pi\\right) \\\\[6pt] 2\\cos\\left(\\dfrac{k}{6}\\pi\\right) - \\cos x & \\left(\\dfrac{k}{6}\\pi < x \\le 2\\pi\\right) \\end{cases}$$\n이다. 곡선 $y = f(x)$와 직선 $y = \\cos\\left(\\dfrac{k}{6}\\pi\\right)$의 교점의 개수를 $a_k$라 할 때, $a_1 + a_2 + a_3 + a_4 + a_5$의 값은?",
    "choices": [
      "$10$",
      "$9$",
      "$8$",
      "$7$",
      "$6$"
    ],
    "answer": "①",
    "solution": "방정식 $f(x) = \\cos\\left(\\dfrac{k}{6}\\pi\\right)$는 구간에 관계없이 다음과 같이 정리된다.\n- $0 \\le x \\le \\dfrac{k}{6}\\pi$일 때: $\\cos x = \\cos\\left(\\dfrac{k}{6}\\pi\\right)$\n- $\\dfrac{k}{6}\\pi < x \\le 2\\pi$일 때: $2\\cos\\left(\\dfrac{k}{6}\\pi\\right) - \\cos x = \\cos\\left(\\dfrac{k}{6}\\pi\\right) \\iff \\cos x = \\cos\\left(\\dfrac{k}{6}\\pi\\right)$\n\n\n따라서 $a_k$는 닫힌구간 $[0,\\ 2\\pi]$에서 방정식 $\\cos x = \\cos\\left(\\dfrac{k}{6}\\pi\\right)$의 서로 다른 실근의 개수와 같다.\n$k = 1,\\ 2,\\ 3,\\ 4,\\ 5$에 대하여 $0 < \\dfrac{k}{6}\\pi < \\pi$이므로 $-1 < \\cos\\left(\\dfrac{k}{6}\\pi\\right) < 1$이다.\n그러므로 모든 $k \\in \\{1,\\ 2,\\ 3,\\ 4,\\ 5\\}$에 대하여 $a_k = 2$이고, 구하는 합은 $2 \\times 5 = 10$이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "구간별 대칭 변환된 코사인함수의 교점 개수 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 구간 모두 $\\cos x = \\cos(\\frac{k}{6}\\pi)$로 환원됨을 보여 실근 개수를 세는 풀이이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "함수 대칭식의 구조적 동치성을 파악하고 $k=1\\sim 5$의 치역 경계($\\pm 1$ 제외)를 검증해야 하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "상하 대칭 구간 $2\\cos(\\frac{k}{6}\\pi) - \\cos x$에서도 교점 방정식이 $\\cos x = \\cos(\\frac{k}{6}\\pi)$로 동일함을 이용해 각 $a_k$를 구한다.",
    "decisiveStep": "두 번째 구간 방정식이 $\\cos x = \\cos(\\frac{k}{6}\\pi)$와 동치임을 파악해 $a_k=2$를 얻는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "삼각방정식",
      "l4": "대칭 이동된 삼각함수와 교점의 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
      "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
      "why": "구간별 대칭 변환 삼각함수의 교점 개수 합을 구하는 고난도 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "계산형",
      "slots": {
        "given": [
          {
            "term": "삼각함수",
            "src": "stem",
            "quote": "y = f(x)와 직선 y = \\cos\\left(\\dfrac{k}{6}\\pi\\right)"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "a_1 + a_2 + a_3 + a_4 + a_5의 값은?"
          }
        ],
        "method": [
          {
            "term": "삼각방정식",
            "src": "solution",
            "quote": "\\cos x = \\cos\\left(\\frac{k}{6}\\pi\\right)"
          }
        ],
        "condition": [
          {
            "term": "교점",
            "src": "stem",
            "quote": "교점의 개수를 a_k"
          }
        ]
      },
      "steps": []
    },
    "hold": ""
  },
  {
    "id": 18,
    "sourceQid": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "questionType": "단답형",
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-03",
    "subUnitKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "conceptClusterKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "category": "로그함수",
    "tags": [
      "H22-A-03",
      "H22-A-03-LOGARITHMIC_FUNCTION",
      "H22-A-03-LOGARITHMIC_FUNCTION"
    ],
    "content": "함수 $y = \\log_4 x$의 그래프를 $y$축의 방향으로 $-2$만큼 평행이동한 후 $x$축에 대하여 대칭이동한 그래프가 함수 $y = \\log_a bx$의 그래프와 일치할 때, $a + b$의 값을 구하시오. (단, $a \\neq 1$, $a > 0$, $b > 0$이고, $a,\\ b$는 상수이다.)",
    "choices": [],
    "answer": "$\\dfrac{5}{16}$",
    "solution": "$y = \\log_4 x$의 그래프를 $y$축의 방향으로 $-2$만큼 평행이동하면 $y = \\log_4 x - 2$이다.\n이를 $x$축에 대하여 대칭이동하면 $y$ 대신 $-y$를 대입하므로\n$$\\begin{aligned}\n-y &= \\log_4 x - 2 \\\\\ny &= -\\log_4 x + 2 \\\\\n&= \\log_{\\frac{1}{4}} x + \\log_{\\frac{1}{4}} \\frac{1}{16} \\\\\n&= \\log_{\\frac{1}{4}} \\left(\\frac{1}{16}x\\right)\n\\end{aligned}$$\n이 식이 $y = \\log_a bx$와 일치하므로 $a = \\dfrac{1}{4}$, $b = \\dfrac{1}{16}$이다.\n따라서 $a + b = \\dfrac{1}{4} + \\dfrac{1}{16} = \\dfrac{5}{16}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그함수의 평행이동과 대칭이동 식 변형 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "밑 변환과 상수의 로그 합병으로 $y=\\log_a bx$ 꼴을 맞추는 수식 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행·대칭이동과 로그의 밑 변환을 결합해 계수를 비교하는 표준 단답형 문항이다.",
    "level": "중",
    "primaryMethod": "평행이동 및 $x$축 대칭이동 후 $-\\log_4 x + 2$를 $\\log_{\\frac{1}{4}}(\\frac{1}{16}x)$ 꼴로 변형해 $a, b$를 구한다.",
    "decisiveStep": "$-\\log_4 x + 2 = \\log_{\\frac{1}{4}}(\\frac{1}{16}x)$로 정리해 $a=\\frac{1}{4}, b=\\frac{1}{16}$을 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 그래프",
      "l4": "로그함수의 평행이동과 대칭이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "로그함수 그래프 이동 단답형 문항으로 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "계산형",
      "slots": {
        "given": [
          {
            "term": "로그함수",
            "src": "stem",
            "quote": "y = \\log_4 x의 그래프를 y축의 방향으로 -2만큼 평행이동"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "a + b의 값을 구하시오."
          }
        ],
        "method": [
          {
            "term": "대칭성",
            "src": "solution",
            "quote": "y = \\log_{\\frac{1}{4}}\\left(\\frac{1}{16}x\\right)"
          }
        ],
        "condition": [
          {
            "term": "밑",
            "src": "stem",
            "quote": "a \\neq 1, a > 0, b > 0"
          }
        ]
      },
      "steps": []
    },
    "hold": ""
  },
  {
    "id": 19,
    "sourceQid": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "questionType": "단답형",
    "score": 5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "category": "삼각함수의 그래프",
    "tags": [
      "H22-A-04",
      "H22-A-04-TRIGONOMETRIC_GRAPH",
      "H22-A-04-TRIGONOMETRIC_GRAPH"
    ],
    "content": "실수 $t$에 대하여 직선 $y = t$와 함수 $y = |a\\sin 2x + b|$ ($0 \\le x \\le 2\\pi$)의 그래프가 만나는 서로 다른 교점의 개수를 $f(t)$라 하자. $f(5) = 7$일 때, $f(t) = 4$를 만족시키는 모든 양수 $t$의 범위를 구하시오. (단, $a > 0,\\ b > 0$)",
    "choices": [],
    "answer": "$5 < t < 15$",
    "solution": "$0 \\le x \\le 2\\pi$에서 $y = a\\sin 2x + b$는 주기가 $\\pi$이므로 $2$주기가 그려지고 최댓값은 $a + b$, 최솟값은 $b - a$이다.\n만약 $b \\ge a$이면 $a\\sin 2x + b \\ge 0$이므로 $f(t)$의 값은 최대 $5$($t = b$)가 되어 $f(5) = 7$이 될 수 없다. 따라서 $a > b$이다.\n$a > b$일 때 $x$축 아래 부분($y < 0$)이 접혀 올라가 높이 $a - b$의 극댓값을 $2$개 추가로 만든다.\n- $a - b \\neq b$이면 접힌 극댓값 높이 $t = a - b$에서 교점 개수는 $4 + 2 = 6$개이다. $t=b$에서 양의 쪽 교점은 $5$개이고, 음의 쪽 교점은 $a>2b$이면 $4$개, $b<a<2b$이면 $0$개이므로, 전체는 각각 $9$개와 $5$개이다. 그 밖의 양수 $t$에서는 두 수평선이 만드는 교점 수가 각각 짝수이므로 $f(t)=7$이 될 수 없다.\n- $a - b = b$, 즉 $a = 2b$이면 $t = b$에서 $a\\sin 2x + b = b$의 근 $5$개($0, \\frac{\\pi}{2}, \\pi, \\frac{3}{2}\\pi, 2\\pi$)와 $a\\sin 2x + b = -b$의 근 $2$개($\\frac{3}{4}\\pi, \\frac{7}{4}\\pi$)가 합쳐져 $f(b) = 7$이 된다.\n\n\n따라서 $b = 5$, $a = 10$이고 $a + b = 15$이다.\n직선 $y = t$와 $y = |10\\sin 2x + 5|$의 교점이 $4$개가 되는 양수 $t$의 범위는 $5 < t < 15$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "절댓값 삼각함수의 교점 개수 함수 $f(t)$ 조건을 해석하는 문항이므로 그림이 불필요하다."
    },
    "solutionImage": "assets/images/24_금당고_1학기_중간_고2_대수_유사2/q19-solution.svg",
    "solutionImageAlt": "0 이상 2π 이하에서 두 주기의 절댓값 사인 그래프를 나타낸다. 가로축은 π 단위로 배율만 조정했다. 주황 점선 높이 5의 교점에는 양 끝점과 두 접점을 포함한다.",
    "solutionImageCaption": "가로축 0부터 2π까지: 높이 5에서 양 끝을 포함해 7점, 최고 높이 15",
    "solutionPlan": {
      "status": "ATTACHED",
      "capability": "multi-curve-figure-v1",
      "path": "archive/tools/geometry-equation/production/plans/24_금당고_1학기_중간_고2_대수_유사2/q19-solution.plan.json",
      "reason": "0 이상 2π 이하에서 두 주기의 절댓값 사인 그래프를 나타낸다. 가로축은 π 단위로 배율만 조정했다. 주황 점선 높이 5의 교점에는 양 끝점과 두 접점을 포함한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "교점 개수 $7$이 나오는 유일한 대칭 접힘 조건($a=2b$)을 스스로 추론해야 하는 중상급 문항이다.",
    "level": "중",
    "primaryMethod": "접어 올린 사인함수 $y=|a\\sin 2x + b|$에서 $f(5)=7$이 성립하려면 $a-b=b=5$여야 함을 밝혀 $f(t)=4$ 구간을 구한다.",
    "decisiveStep": "$f(5)=7$로부터 $b=5, a=10$($a-b=b$)을 결정해 $5 < t < 15$를 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "삼각함수의 그래프",
      "l4": "절댓값 기호를 포함한 삼각함수의 그래프"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
      "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
      "why": "절댓값 삼각함수의 수평선 교점 개수를 역산하는 단답형 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "계산형",
      "slots": {
        "given": [
          {
            "term": "삼각함수",
            "src": "stem",
            "quote": "y = |a\\sin 2x + b|"
          }
        ],
        "goal": [
          {
            "term": "부등식",
            "src": "stem",
            "quote": "모든 양수 $t$의 범위를 구하시오."
          }
        ],
        "method": [
          {
            "term": "교점",
            "src": "solution",
            "quote": "a - b = b"
          }
        ],
        "condition": [
          {
            "term": "교점",
            "src": "stem",
            "quote": "f(5) = 7"
          }
        ]
      },
      "steps": []
    },
    "hold": ""
  },
  {
    "id": 20,
    "sourceQid": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "questionType": "단답형",
    "score": 10,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_LOG",
    "category": "로그",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "두 실수 $a,\\ b$에 대하여 $5^{a + b} = 27$, $5^{a - b} = 9$일 때, $\\log_5 243^{\\frac{a + b}{ab}}$의 값을 구하시오.",
    "choices": [],
    "answer": "$12$",
    "solution": "주어진 지수 식을 로그로 나타내면\n$$a + b = \\log_5 27 = 3\\log_5 3, \\quad a - b = \\log_5 9 = 2\\log_5 3$$\n두 식을 연립하여 $a,\\ b$를 구하면\n$$a = \\frac{5}{2}\\log_5 3, \\quad b = \\frac{1}{2}\\log_5 3$$\n따라서 $ab = \\dfrac{5}{4}(\\log_5 3)^2$이고\n$$\\frac{a + b}{ab} = \\frac{3\\log_5 3}{\\frac{5}{4}(\\log_5 3)^2} = \\frac{12}{5\\log_5 3}$$\n이므로 구하는 식의 값은\n$$\\log_5 243^{\\frac{a + b}{ab}} = \\frac{a + b}{ab}\\log_5 3^5 = \\frac{12}{5\\log_5 3} \\cdot 5\\log_5 3 = 12$$\n이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수와 로그의 변환 및 연립방정식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$a, b$를 $\\log_5 3$의 상수배로 표현하여 약분하는 수식 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 지수 조건을 로그로 바꿔 연립한 뒤 분수 지수를 약분하는 중급 단답형 문항이다.",
    "level": "중",
    "primaryMethod": "$a+b=3\\log_5 3$, $a-b=2\\log_5 3$에서 $a, b$를 구해 지수 $\\frac{a+b}{ab}$에 대입하고 로그 성질로 약분한다.",
    "decisiveStep": "$\\frac{a+b}{ab} = \\frac{12}{5\\log_5 3}$을 구해 $5\\log_5 3$과 약분하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "로그의 성질의 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "지수·로그 연립 계산 단답형 문항으로 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "계산형",
      "slots": {
        "given": [
          {
            "term": "지수",
            "src": "stem",
            "quote": "5^{a + b} = 27, 5^{a - b} = 9"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "\\log_5 243^{\\frac{a + b}{ab}}의 값을 구하시오."
          }
        ],
        "method": [
          {
            "term": "로그",
            "src": "solution",
            "quote": "a = \\frac{5}{2}\\log_5 3, b = \\frac{1}{2}\\log_5 3"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": ""
  },
  {
    "id": 21,
    "sourceQid": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "questionType": "단답형",
    "score": 10,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-02",
    "subUnitKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "conceptClusterKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "category": "지수함수",
    "tags": [
      "H22-A-02",
      "H22-A-02-EXPONENTIAL_FUNCTION",
      "H22-A-02-EXPONENTIAL_FUNCTION"
    ],
    "content": "$a > 2$인 실수 $a$에 대하여 기울기가 $-1$인 직선이 두 곡선 $y = a^{x - 2}$, $y = \\log_a(x - 2)$와 만나는 점을 각각 $\\text{A},\\ \\text{B}$라 하자. 점 $\\text{C}(2,\\ 0)$에 대하여 삼각형 $\\text{ABC}$의 넓이가 $12$이고 선분 $\\text{AB}$의 중점의 $x$좌표가 $5$일 때, $a$의 값을 구하시오.",
    "choices": [],
    "answer": "$5$",
    "solution": "두 곡선 $y = a^{x - 2}$과 $y = \\log_a(x - 2)$는 각각 $y = a^x$와 $y = \\log_a x$를 $x$축의 방향으로 $2$만큼 평행이동한 것이므로 직선 $y = x - 2$에 대하여 대칭이다.\n직선 $\\text{AB}$의 기울기가 $-1$이므로 직선 $y = x - 2$와 수직이고, 점 $\\text{A}$의 좌표를 $(p,\\ q)$ ($q > p - 2$)라 하면 점 $\\text{B}$의 좌표는 $(q + 2,\\ p - 2)$이다.\n선분 $\\text{AB}$의 중점 $\\text{M}$의 $x$좌표가 $5$이므로\n$$\\frac{p + q + 2}{2} = 5 \\implies p + q = 8$$\n이때 $\\text{M}$의 $y$좌표는 $\\dfrac{q + p - 2}{2} = \\dfrac{6}{2} = 3$이므로 $\\text{M}(5,\\ 3)$이다.\n점 $\\text{C}(2,\\ 0)$과 점 $\\text{M}(5,\\ 3)$은 모두 대칭축 $y = x - 2$ 위의 점이므로 $\\overline{\\text{CM}}$이 삼각형 $\\text{ABC}$의 높이이다.\n$$\\overline{\\text{CM}} = \\sqrt{(5 - 2)^2 + (3 - 0)^2} = 3\\sqrt{2}$$\n삼각형 $\\text{ABC}$의 넓이가 $12$이므로\n$$\\frac{1}{2} \\cdot \\overline{\\text{AB}} \\cdot 3\\sqrt{2} = 12 \\implies \\overline{\\text{AB}} = 4\\sqrt{2}$$\n기울기가 $-1$인 직선 위에서 두 점 사이의 거리가 $4\\sqrt{2}$이므로 $(q + 2) - p = 4$, 즉 $q - p = 2$이다.\n$p + q = 8$, $q - p = 2$를 연립하면 $p = 3$, $q = 5$이다. 점 $\\text{A}(3,\\ 5)$가 곡선 $y = a^{x - 2}$ 위의 점이므로\n$$5 = a^{3 - 2} = a$$\n따라서 $a = 5$이다. ($a > 2$ 만족)",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "평행이동된 역함수 관계와 좌표·넓이 조건이 수식으로 완결되어 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대칭축 $y=x-2$ 위의 중점 $\\text{M}$과 $\\text{C}(2,0)$을 이용해 좌표를 역산하는 해석기하 풀이이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동으로 옮겨진 대칭축 $y=x-2$와 수직 이등분 성질을 스스로 포착해 좌표를 역산해야 하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "평행이동된 대칭축 $y=x-2$를 이용해 $\\text{A}, \\text{B}$의 중점 $\\text{M}(5,3)$과 높이 $\\overline{\\text{CM}}$으로 $\\text{A}(3,5)$를 구해 $a$를 결정한다.",
    "decisiveStep": "대칭축 $y=x-2$ 위의 $\\overline{\\text{CM}}=3\\sqrt{2}$로 $\\overline{\\text{AB}}=4\\sqrt{2}$를 구해 $p=3, q=5$를 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수와 로그함수의 역함수",
      "l4": "평행이동된 역함수 관계와 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
      "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
      "why": "평행이동된 지수·로그함수의 대칭축과 삼각형 넓이 조건을 결합한 킬러 단답형 문항"
    },
    "crossConceptKeys": [
      "H22-A-03-LOGARITHMIC_FUNCTION"
    ],
    "conditionKeys": [],
    "integrationPattern": "CONCEPT_MIX",
    "item4slot": {
      "format": "계산형",
      "slots": {
        "given": [
          {
            "term": "지수함수",
            "src": "stem",
            "quote": "y = a^{x - 2}"
          },
          {
            "term": "로그함수",
            "src": "stem",
            "quote": "y = \\log_a(x - 2)"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "a의 값을 구하시오."
          }
        ],
        "method": [
          {
            "term": "대칭성",
            "src": "solution",
            "quote": "직선 y = x - 2에 대하여 대칭"
          }
        ],
        "condition": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "삼각형 \\text{ABC}의 넓이가 12"
          }
        ]
      },
      "steps": []
    },
    "hold": ""
  }
];
