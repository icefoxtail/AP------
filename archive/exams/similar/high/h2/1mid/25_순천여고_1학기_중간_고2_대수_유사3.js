/* 25_순천여고_1학기_중간_고2_대수_유사2 */
window.examTitle = "25_순천여고_1학기_중간_고2_대수_유사3";
window.examDisplayTitle = "25_순천여고_1학기_중간_고2_대수_유사3";
window.examMeta = {
  "stem": "25_순천여고_1학기_중간_고2_대수_유사3",
  "sourceArchiveFile": "original/high/h2/1mid/25_순천여고_1학기_중간_고2_대수.js",
  "examFolder": "1mid",
  "grade": "고2",
  "subject": "대수",
  "curriculum": "2022",
  "questionCount": 23,
  "totalScore": 100,
  "generatedAt": "2026-11-24",
  "generationMode": "STRICT_VARIANT"
};

window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "questionType": "객관식",
    "score": 3.3,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "대수",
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
    "content": "$5^{3\\sqrt{2}} \\times 5^{2 - 3\\sqrt{2}}$의 값은?",
    "choices": [
      "$1$",
      "$5$",
      "$10$",
      "$15$",
      "$25$"
    ],
    "answer": "⑤",
    "solution": "$\\begin{aligned} 5^{3\\sqrt{2}} \\times 5^{2 - 3\\sqrt{2}} &= 5^{3\\sqrt{2} + (2 - 3\\sqrt{2})} = 5^2 = 25 \\end{aligned}$ 따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실수 지수법칙을 1회 적용하는 단순 계산 문항이다.",
    "level": "하",
    "primaryMethod": "밑이 $5$로 같은 실수 지수식의 곱셈을 지수법칙으로 합쳐 무리수 항을 소거한다.",
    "decisiveStep": "$3\\sqrt{2}$와 $-3\\sqrt{2}$가 상쇄되어 $5^2=25$를 바로 얻는다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수의 확장",
      "l4": "실수 지수"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-070은 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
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
            "quote": "5^{3\\sqrt{2}+(2-3\\sqrt{2})}"
          }
        ],
        "given": [
          {
            "term": "지수",
            "src": "stem",
            "quote": "5^{3\\sqrt{2}}\\times 5^{2-3\\sqrt{2}}"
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
    "score": 3.4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "대수",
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
    "content": "방정식 $\\log_5(x - 2) + \\log_5(x + 2) = 1$의 해는?",
    "choices": [
      "$-3$",
      "$3$",
      "$4$",
      "$5$",
      "$7$"
    ],
    "answer": "②",
    "solution": "진수 조건에 의하여 $x - 2 > 0$이고 $x + 2 > 0 \\implies x > 2$이다. 주어진 방정식을 정리하면 $$\\log_5{(x - 2)(x + 2)} = 1 \\implies x^2 - 4 = 5 \\implies x^2 = 9 \\implies x = \\pm 3$$ 진수 조건 $x > 2$를 만족시키는 해는 $x = 3$이다. 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그 덧셈 성질과 진수 조건 확인을 결합한 기본 로그방정식 문항이다.",
    "level": "하",
    "primaryMethod": "진수 조건 $x>2$를 확인한 뒤 두 로그의 합을 진수의 곱으로 합쳐 이차방정식을 푼다.",
    "decisiveStep": "$x^2=9$의 두 근 $\\pm 3$ 중 진수 조건 $x>2$로 $x=3$만 남긴다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그방정식",
      "l4": "진수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-089은 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "해",
            "src": "stem",
            "quote": "해는?"
          }
        ],
        "method": [
          {
            "term": "로그방정식",
            "src": "solution",
            "quote": "(x-2)(x+2)=5"
          },
          {
            "term": "로그",
            "src": "solution",
            "quote": "진수 조건 x>2"
          }
        ],
        "given": [
          {
            "term": "로그방정식",
            "src": "stem",
            "quote": "\\log_5(x-2)+\\log_5(x+2)=1"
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
    "score": 3.4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "대수",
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
    "content": "함수 $y = \\left(\\dfrac{1}{4}\\right)^x + 3$의 그래프를 $y$축에 대하여 대칭이동한 후 $x$축의 방향으로 $a$만큼, $y$축의 방향으로 $b$만큼 평행이동하였더니 함수 $y = 4^{x-2} + 8$의 그래프와 일치하였다. 상수 $a$, $b$에 대하여 $ab$의 값은?",
    "choices": [
      "$-10$",
      "$10$",
      "$8$",
      "$-8$",
      "$12$"
    ],
    "answer": "②",
    "solution": "$y = \\left(\\dfrac{1}{4}\\right)^x + 3 = 4^{-x} + 3$을 $y$축에 대하여 대칭이동하면 $$y = 4^x + 3$$ 이를 $x$축의 방향으로 $a$만큼, $y$축의 방향으로 $b$만큼 평행이동하면 $$y = 4^{x-a} + 3 + b$$ 이 식이 $y = 4^{x-2} + 8$과 일치하므로 $a = 2$, $3 + b = 8 \\implies b = 5$이다. 따라서 $ab = 2 \\times 5 = 10$이므로 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수함수의 대칭이동과 평행이동을 순서대로 적용해 미정계수를 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "지수함수식을 $y$축 대칭이동($x\\mapsto -x$) 후 평행이동($x\\mapsto x-a, y\\mapsto y-b$)하여 계수를 비교한다.",
    "decisiveStep": "$4^{x-a}+3+b=4^{x-2}+8$에서 $a=2, b=5$를 비교해 곱 $10$을 구한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 그래프",
      "l4": "평행이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-080은 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "ab의 값은?"
          }
        ],
        "method": [
          {
            "term": "대칭이동",
            "src": "solution",
            "quote": "y=4^x+3"
          },
          {
            "term": "평행이동",
            "src": "solution",
            "quote": "y=4^{x-a}+3+b"
          }
        ],
        "given": [
          {
            "term": "지수함수",
            "src": "stem",
            "quote": "y=(1/4)^x+3, y=4^{x-2}+8"
          }
        ],
        "condition": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "상수 a, b"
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
    "score": 3.5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "대수",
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
    "content": "다음 중 그 값이 가장 큰 것은?",
    "choices": [
      "$9^{\\log_3 4}$",
      "$\\log_{\\frac{1}{2}} 16$",
      "$\\log_3 \\sqrt{27}$",
      "$\\log_8 32$",
      "$\\dfrac{1}{\\log_{125} 5}$"
    ],
    "answer": "①",
    "solution": "$\\begin{aligned} \\text{① } & 9^{\\log_3 4} = 3^{2\\log_3 4} = 3^{\\log_3 16} = 16 \\ \\text{② } & \\log_{\\frac{1}{2}} 16 = \\log_{2^{-1}} 2^4 = -4 \\ \\text{③ } & \\log_3 \\sqrt{27} = \\log_3 3^{\\frac{3}{2}} = \\frac{3}{2} \\ \\text{④ } & \\log_8 32 = \\log_{2^3} 2^5 = \\frac{5}{3} \\ \\text{⑤ } & \\frac{1}{\\log_{125} 5} = \\log_5 125 = 3 \\end{aligned}$ 따라서 가장 큰 값은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그의 성질과 지수 로그 항등식 $a^{\\log_a b}=b$를 비교하는 1단계 문항이다.",
    "level": "하",
    "primaryMethod": "다섯 개의 로그·지수 식을 각각 유리수로 정리하여 대소를 비교한다.",
    "decisiveStep": "$9^{\\log_3 4}=16$임을 계산해 나머지 값($-4, 3/2, 5/3, 3$)보다 큼을 확인한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "곱·몫·거듭제곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-075은 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "대소비교",
            "src": "stem",
            "quote": "그 값이 가장 큰 것은?"
          }
        ],
        "method": [
          {
            "term": "로그",
            "src": "solution",
            "quote": "9^{\\log_3 4}=16"
          }
        ],
        "given": [
          {
            "term": "로그",
            "src": "stem",
            "quote": "9^{\\log_3 4}, \\log_{1/2}16, \\log_3\\sqrt{27}"
          }
        ],
        "condition": []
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
    "score": 3.6,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "대수",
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
    "content": "각을 $360^\\circ \\times n + \\alpha^\\circ$ ($n$은 정수, $0^\\circ \\le \\alpha^\\circ < 360^\\circ$)의 꼴로 나타낼 때, 다음 중 $\\alpha$의 값이 가장 큰 것은?",
    "choices": [
      "$-900^\\circ$",
      "$-400^\\circ$",
      "$450^\\circ$",
      "$1000^\\circ$",
      "$1900^\\circ$"
    ],
    "answer": "②",
    "solution": "$\\begin{aligned} \\text{① } & -900^\\circ = 360^\\circ \\times (-3) + 180^\\circ \\implies \\alpha = 180 \\ \\text{② } & -400^\\circ = 360^\\circ \\times (-2) + 320^\\circ \\implies \\alpha = 320 \\ \\text{③ } & 450^\\circ = 360^\\circ \\times 1 + 90^\\circ \\implies \\alpha = 90 \\ \\text{④ } & 1000^\\circ = 360^\\circ \\times 2 + 280^\\circ \\implies \\alpha = 280 \\ \\text{⑤ } & 1900^\\circ = 360^\\circ \\times 5 + 100^\\circ \\implies \\alpha = 100 \\end{aligned}$ 따라서 $\\alpha$의 값이 가장 큰 것은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음의 각과 큰 양의 각의 일반각 표현에서 양의 나머지 각을 비교하는 문항이다.",
    "level": "하",
    "primaryMethod": "다섯 개의 육십분법 각을 $360^\\circ n+\\alpha^\\circ$ ($0\\le\\alpha<360$) 형태로 고쳐 $\\alpha$를 비교한다.",
    "decisiveStep": "$-400^\\circ=-720^\\circ+320^\\circ$에서 $\\alpha=320$이 가장 큼을 확인한다.",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "일반각과 호도법",
      "l4": "일반각"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-095은 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "대소비교",
            "src": "stem",
            "quote": "\\alpha의 값이 가장 큰 것은?"
          }
        ],
        "method": [
          {
            "term": "일반각",
            "src": "solution",
            "quote": "-400^\\circ=360^\\circ\\times(-2)+320^\\circ"
          }
        ],
        "given": [
          {
            "term": "일반각",
            "src": "stem",
            "quote": "360^\\circ\\times n+\\alpha^\\circ"
          }
        ],
        "condition": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "n은 정수"
          },
          {
            "term": "범위",
            "src": "stem",
            "quote": "0^\\circ\\le\\alpha^\\circ<360^\\circ"
          }
        ]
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
    "score": 3.7,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "대수",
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
    "content": "$\\sin\\theta + \\cos\\theta = \\dfrac{1}{4}$일 때, $\\sin\\theta\\cos\\theta$의 값은?",
    "choices": [
      "$-\\dfrac{15}{16}$",
      "$-\\dfrac{15}{32}$",
      "$\\dfrac{15}{32}$",
      "$\\dfrac{15}{16}$",
      "$-\\dfrac{3}{16}$"
    ],
    "answer": "②",
    "solution": "$\\sin\\theta + \\cos\\theta = \\dfrac{1}{4}$의 양변을 제곱하면 $$\\sin^2\\theta + 2\\sin\\theta\\cos\\theta + \\cos^2\\theta = \\frac{1}{16}$$ $$1 + 2\\sin\\theta\\cos\\theta = \\frac{1}{16} \\implies 2\\sin\\theta\\cos\\theta = -\\frac{15}{16} \\implies \\sin\\theta\\cos\\theta = -\\frac{15}{32}$$ 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각함수의 제곱 항등식을 이용해 합에서 곱을 구하는 1단계 문항이다.",
    "level": "하",
    "primaryMethod": "$\\sin\\theta+\\cos\\theta=\\frac{1}{4}$의 양변을 제곱하고 $\\sin^2\\theta+\\cos^2\\theta=1$을 대입해 곱을 구한다.",
    "decisiveStep": "$1+2\\sin\\theta\\cos\\theta=\\frac{1}{16}$에서 $\\sin\\theta\\cos\\theta=-\\frac{15}{32}$를 얻는다.",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 성질",
      "l4": "삼각함수 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-100은 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "\\sin\\theta\\cos\\theta의 값은?"
          }
        ],
        "method": [
          {
            "term": "삼각함수의상호관계",
            "src": "solution",
            "quote": "1+2\\sin\\theta\\cos\\theta=\\frac{1}{16}"
          }
        ],
        "given": [
          {
            "term": "삼각함수",
            "src": "stem",
            "quote": "\\sin\\theta+\\cos\\theta=\\frac{1}{4}"
          }
        ],
        "condition": []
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
    "score": 3.8,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "대수",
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
    "content": "실수 $x$에 대하여 $\\dfrac{a^x - a^{-x}}{a^x + a^{-x}} = \\dfrac{1}{4}$일 때, $\\dfrac{a^{2x} + a^{-2x}}{a^{2x} - a^{-2x}}$의 값은? (단, $a > 0$, $a \\neq 1$)",
    "choices": [
      "$\\dfrac{15}{8}$",
      "$\\dfrac{17}{15}$",
      "$\\dfrac{17}{8}$",
      "$\\dfrac{8}{17}$",
      "$\\dfrac{8}{15}$"
    ],
    "answer": "③",
    "solution": "주어진 식의 분모·분자에 $a^x$을 곱하면 $$\\frac{a^{2x} - 1}{a^{2x} + 1} = \\frac{1}{4} \\implies 4a^{2x} - 4 = a^{2x} + 1 \\implies 3a^{2x} = 5 \\implies a^{2x} = \\frac{5}{3}$$ 따라서 $a^{-2x} = \\dfrac{3}{5}$이므로 $$\\frac{a^{2x} + a^{-2x}}{a^{2x} - a^{-2x}} = \\frac{\\frac{5}{3} + \\frac{3}{5}}{\\frac{5}{3} - \\frac{3}{5}} = \\frac{25 + 9}{25 - 9} = \\frac{34}{16} = \\frac{17}{8}$$ 이므로 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수 지수 분수식에서 $a^x$을 곱해 $a^{2x}$ 값을 직접 구하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "분모·분자에 $a^x$을 곱해 $a^{2x}=\\frac{5}{3}$을 먼저 구한 뒤 구하는 식에 대입한다.",
    "decisiveStep": "$a^{2x}=\\frac{5}{3}$과 역수 $a^{-2x}=\\frac{3}{5}$을 대입해 번분수 $\\frac{17}{8}$을 계산한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수법칙",
      "l4": "조건식"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-072은 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "\\frac{a^{2x}+a^{-2x}}{a^{2x}-a^{-2x}}의 값은?"
          }
        ],
        "method": [
          {
            "term": "지수법칙",
            "src": "solution",
            "quote": "a^{2x}=\\frac{5}{3}"
          }
        ],
        "given": [
          {
            "term": "지수",
            "src": "stem",
            "quote": "\\frac{a^x-a^{-x}}{a^x+a^{-x}}=\\frac{1}{4}"
          }
        ],
        "condition": [
          {
            "term": "양수",
            "src": "stem",
            "quote": "a>0, a\\neq 1"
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
    "score": 3.8,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "대수",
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
    "content": "함수 $f(x) = \\log_4(x - a) + 3$의 역함수의 그래프가 점 $(a + 6,\\ a + 4)$를 지날 때, $a$의 값은? (단, $a$는 상수이다.)",
    "choices": [
      "$-6$",
      "$-5$",
      "$-4$",
      "$-3$",
      "$-2$"
    ],
    "answer": "⑤",
    "solution": "$f$의 역함수의 그래프가 점 $(a + 6,\\ a + 4)$를 지나므로 $f(a + 4) = a + 6$이다. $$f(a + 4) = \\log_4(a + 4 - a) + 3 = \\log_4 4 + 3 = 1 + 3 = 4$$ 따라서 $a + 6 = 4$이므로 $a = -2$이다. 따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "역함수 함숫값 대칭 성질을 이용해 로그함수의 미정계수 $a$를 소거 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "역함수의 지나는 점 $(a+6, a+4)$를 $f(a+4)=a+6$으로 바꾸어 $a$를 구한다.",
    "decisiveStep": "$f(a+4)=\\log_4 4+3=4$에서 $a+6=4\\implies a=-2$를 얻는다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 그래프",
      "l4": "증가·감소"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-087은 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "a의 값은?"
          }
        ],
        "method": [
          {
            "term": "역함수",
            "src": "solution",
            "quote": "f(a+4)=a+6"
          }
        ],
        "given": [
          {
            "term": "로그함수",
            "src": "stem",
            "quote": "f(x)=\\log_4(x-a)+3"
          }
        ],
        "condition": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "a는 상수"
          },
          {
            "term": "점",
            "src": "stem",
            "quote": "(a+6, a+4)"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/25_순천여고_1학기_중간_고2_대수_유사3/q08-solution.svg",
    "solutionImageCaption": "a=−2에서 역함수 관계의 두 점은 (2,4), (4,2)이다."
  },
  {
    "id": 9,
    "sourceQid": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "questionType": "객관식",
    "score": 3.9,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "대수",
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
    "content": "$\\theta$가 제$2$사분면의 각이고 $|\\cos\\theta - \\sin\\theta| - \\sqrt{\\cos^2\\theta} = \\dfrac{5}{13}$일 때, $\\cos\\theta$의 값은?",
    "choices": [
      "$-\\dfrac{12}{13}$",
      "$\\dfrac{12}{13}$",
      "$-\\dfrac{5}{13}$",
      "$\\dfrac{5}{13}$",
      "$-\\dfrac{8}{13}$"
    ],
    "answer": "①",
    "solution": "$\\theta$가 제$2$사분면의 각이므로 $\\sin\\theta > 0$, $\\cos\\theta < 0$이다. 따라서 $\\cos\\theta - \\sin\\theta < 0$이고 $\\cos\\theta < 0$이므로 $$|\\cos\\theta - \\sin\\theta| - \\sqrt{\\cos^2\\theta} = -(\\cos\\theta - \\sin\\theta) - (-\\cos\\theta) = \\sin\\theta$$ 즉, $\\sin\\theta = \\dfrac{5}{13}$이다. 제$2$사분면에서 $\\cos\\theta < 0$이므로 $$\\cos\\theta = -\\sqrt{1 - \\sin^2\\theta} = -\\sqrt{1 - \\left(\\frac{5}{13}\\right)^2} = -\\frac{12}{13}$$ 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제2사분면 삼각함수 부호로 절댓값·근호를 정리하고 피타고라스 항등식을 적용하는 문항이다.",
    "level": "중",
    "primaryMethod": "제2사분면 부호($\\sin\\theta>0, \\cos\\theta<0$)로 절댓값과 제곱근을 벗겨 $\\sin\\theta=\\frac{5}{13}$을 얻은 뒤 $\\cos\\theta$를 구한다.",
    "decisiveStep": "$|\\cos\\theta-\\sin\\theta|-|\\cos\\theta|=\\sin\\theta$로 단순화해 $\\cos\\theta=-\\frac{12}{13}$을 얻는다.",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 성질",
      "l4": "삼각함수 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-100은 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "\\cos\\theta의 값은?"
          }
        ],
        "method": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "\\sin\\theta>0, \\cos\\theta<0"
          },
          {
            "term": "삼각함수의상호관계",
            "src": "solution",
            "quote": "\\cos\\theta=-\\sqrt{1-\\sin^2\\theta}"
          }
        ],
        "given": [
          {
            "term": "삼각함수",
            "src": "stem",
            "quote": "|\\cos\\theta-\\sin\\theta|-\\sqrt{\\cos^2\\theta}=\\frac{5}{13}"
          }
        ],
        "condition": [
          {
            "term": "사분면",
            "src": "stem",
            "quote": "제2사분면의 각"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/25_순천여고_1학기_중간_고2_대수_유사3/q09-solution.svg",
    "solutionImageCaption": "제2사분면 동경 OP의 수직·수평·빗변 길이는 5, 12, 13이다."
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
    "standardCourse": "대수",
    "courseKey": "대수",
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
    "content": "함수 $y = 3\\log(x + 2) + 2$에 대한 설명으로 옳은 것만을 <보기>에서 있는 대로 고른 것은? <보기> ㄱ. 그래프는 점 $(-1,\\ 2)$를 지난다. ㄴ. 그래프의 점근선은 직선 $y = 2$이다. ㄷ. 그래프는 제$4$사분면을 지나지 않는다. ㄹ. 그래프는 함수 $y = \\log(x + 2)^3$의 그래프를 $y$축의 방향으로 $2$만큼 평행이동한 것이다.",
    "choices": [
      "ㄱ",
      "ㄷ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ, ㄹ",
      "ㄱ, ㄷ, ㄹ"
    ],
    "answer": "⑤",
    "solution": "$\\begin{aligned} \\text{ㄱ. } & x=-1\\text{일 때 }y=3\\log 1+2=2\\text{이므로 점 }(-1,2)\\text{를 지난다. (참)} \\ \\text{ㄴ. } & \\text{점근선의 방정식은 }x=-2\\text{이다. (거짓)} \\ \\text{ㄷ. } & x>-2\\text{에서 }x=0\\text{일 때 }y=3\\log 2+2>0\\text{이고 증가함수이므로 }x>0\\text{일 때 항상 }y>0\\text{이다. 따라서 제}4\\text{사분면을 지나지 않는다. (참)} \\ \\text{ㄹ. } & y=\\log(x+2)^3\\text{의 정의역도 }(x+2)^3>0\\iff x>-2\\text{이므로 }3\\log(x+2)+2\\text{와 일치한다. (참)} \\end{aligned}$ 따라서 옳은 것은 ㄱ, ㄷ, ㄹ이므로 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그함수의 그래프 개형(사분면)과 진수의 홀수제곱 정의역 일치를 판별하는 문항이다.",
    "level": "중",
    "primaryMethod": "로그함수 $y=3\\log(x+2)+2$의 정점·점근선·지나는 사분면·홀수제곱 진수 $(x+2)^3$의 정의역 일치를 판별한다.",
    "decisiveStep": "짝수제곱과 달리 홀수제곱 $(x+2)^3>0$은 $x>-2$와 같아 ㄹ이 참임을 확인한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 그래프",
      "l4": "평행이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-088은 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "합답형",
      "slots": {
        "goal": [
          {
            "term": "성질",
            "src": "stem",
            "quote": "옳은 것만을 <보기>에서 있는 대로 고른 것은?"
          }
        ],
        "method": [
          {
            "term": "로그함수",
            "src": "solution",
            "quote": "정의역 x>-2"
          },
          {
            "term": "평행이동",
            "src": "solution",
            "quote": "y축 방향으로 2만큼"
          }
        ],
        "given": [
          {
            "term": "로그함수",
            "src": "stem",
            "quote": "y=3\\log(x+2)+2"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/25_순천여고_1학기_중간_고2_대수_유사3/q10-solution.svg",
    "solutionImageCaption": "증가 로그곡선은 (−1,2)를 지나고 수직점근선은 x=−2이다."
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
    "courseKey": "대수",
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
    "content": "$\\sqrt[5]{\\dfrac{\\sqrt{a}}{\\sqrt[3]{a^2}}} \\times \\sqrt[10]{\\dfrac{\\sqrt[3]{a}}{a}}$를 간단히 하면 $\\sqrt[n]{\\dfrac{1}{a}}$이다. 자연수 $n$의 값은? (단, $a > 0$, $a \\neq 1$)",
    "choices": [
      "$10$",
      "$12$",
      "$15$",
      "$20$",
      "$30$"
    ],
    "answer": "①",
    "solution": "$\\begin{aligned} \\sqrt[5]{\\frac{\\sqrt{a}}{\\sqrt[3]{a^2}}} \\times \\sqrt[10]{\\frac{\\sqrt[3]{a}}{a}} &= \\left(a^{\\frac{1}{2} - \\frac{2}{3}}\\right)^{\\frac{1}{5}} \\times \\left(a^{\\frac{1}{3} - 1}\\right)^{\\frac{1}{10}} \\ &= a^{-\\frac{1}{6}\\times\\frac{1}{5}} \\times a^{-\\frac{2}{3}\\times\\frac{1}{10}} \\ &= a^{-\\frac{1}{30} - \\frac{2}{30}} = a^{-\\frac{1}{10}} = \\sqrt[10]{\\frac{1}{a}} \\end{aligned}$ 따라서 $n = 10$이므로 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분수 꼴 거듭제곱근의 유리수 지수 변환과 통분 계산을 점검하는 문항이다.",
    "level": "중",
    "primaryMethod": "모든 거듭제곱근을 유리수 지수로 고쳐 지수법칙으로 합산해 $a^{-1/10}$을 얻는다.",
    "decisiveStep": "$-\\frac{1}{30}-\\frac{2}{30}=-\\frac{1}{10}$으로 약분해 $n=10$을 구한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수법칙",
      "l4": "지수식 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-071은 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "자연수 n의 값은?"
          }
        ],
        "method": [
          {
            "term": "지수법칙",
            "src": "solution",
            "quote": "a^{-1/30-2/30}=a^{-1/10}"
          }
        ],
        "given": [
          {
            "term": "거듭제곱근",
            "src": "stem",
            "quote": "\\sqrt[5]{\\frac{\\sqrt{a}}{\\sqrt[3]{a^2}}}\\times\\sqrt[10]{\\frac{\\sqrt[3]{a}}{a}}"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "자연수 n"
          },
          {
            "term": "양수",
            "src": "stem",
            "quote": "a>0, a\\neq 1"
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
    "score": 4.1,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "대수",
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
    "content": "$\\dfrac{\\pi}{2} < \\theta < \\pi$이고 각 $\\theta$를 나타내는 동경과 각 $7\\theta$를 나타내는 동경이 일치할 때, $\\theta = \\dfrac{q}{p}\\pi$이다. 서로소인 두 자연수 $p$, $q$에 대하여 $p - q$의 값은?",
    "choices": [
      "$-2$",
      "$-1$",
      "$0$",
      "$2$",
      "$1$"
    ],
    "answer": "⑤",
    "solution": "두 동경이 일치하므로 $$7\\theta - \\theta = 2n\\pi\\quad(n\\text{은 정수}) \\implies 6\\theta = 2n\\pi \\implies \\theta = \\frac{n}{3}\\pi$$ $\\dfrac{\\pi}{2} < \\theta < \\pi$에서 $\\dfrac{1}{2} < \\dfrac{n}{3} < 1 \\implies \\dfrac{3}{2} < n < 3$이므로 $n = 2$이다. 따라서 $\\theta = \\dfrac{2}{3}\\pi$이고 $p = 3$, $q = 2$이므로 $p - q = 3 - 2 = 1$이다. 따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 동경의 일치 조건과 범위 제한을 결합해 호도법 각을 구하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "두 동경 일치 조건 $7\\theta-\\theta=2n\\pi$를 풀고 주어진 각 범위에서 정수 $n$을 결정한다.",
    "decisiveStep": "$\\frac{\\pi}{2}<\\frac{n}{3}\\pi<\\pi$에서 $n=2$, $\\theta=\\frac{2}{3}\\pi$를 구한다.",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "일반각과 호도법",
      "l4": "일반각"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-095은 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "p-q의 값은?"
          }
        ],
        "method": [
          {
            "term": "일반각",
            "src": "solution",
            "quote": "7\\theta-\\theta=2n\\pi"
          }
        ],
        "given": [
          {
            "term": "일반각",
            "src": "stem",
            "quote": "\\theta와 7\\theta가 일치"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "\\frac{\\pi}{2}<\\theta<\\pi"
          },
          {
            "term": "서로소",
            "src": "stem",
            "quote": "서로소인 두 자연수 p, q"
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
    "score": 4.2,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "대수",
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
    "content": "둘레의 길이가 $24$인 부채꼴 중에서 그 넓이가 최대인 부채꼴의 넓이를 $a$, 넓이가 최대인 부채꼴의 중심각의 크기를 $b$라 할 때, $a + b$의 값은?",
    "choices": [
      "$26$",
      "$30$",
      "$34$",
      "$38$",
      "$42$"
    ],
    "answer": "④",
    "solution": "부채꼴의 반지름의 길이를 $r$, 호의 길이를 $l$이라 하면 둘레의 길이가 $24$이므로 $$2r + l = 24 \\implies l = 24 - 2r\\quad(0 < r < 12)$$ 부채꼴의 넓이 $S$는 $$S = \\frac{1}{2}rl = \\frac{1}{2}r(24 - 2r) = -r^2 + 12r = -(r - 6)^2 + 36$$ 따라서 $r = 6$일 때 넓이의 최댓값은 $a = 36$이다. 이때 호의 길이는 $l = 24 - 12 = 12$이므로 중심각의 크기는 $b = \\dfrac{l}{r} = \\dfrac{12}{6} = 2$이다. 그러므로 $a + b = 36 + 2 = 38$이므로 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "둘레가 일정한 부채꼴의 최대 넓이와 중심각(항상 $2\\text{ rad}$)을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "둘레 $2r+l=24$를 넓이 $S=\\frac{1}{2}rl$에 대입해 이차함수 최댓값과 그때의 중심각 $l/r=2$를 구한다.",
    "decisiveStep": "$S=-(r-6)^2+36$에서 최대 넓이 $a=36$과 중심각 $b=2$를 구해 합 $38$을 얻는다.",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "일반각과 호도법",
      "l4": "호도법"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-096은 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "a+b의 값은?"
          }
        ],
        "method": [
          {
            "term": "부채꼴",
            "src": "solution",
            "quote": "S=-(r-6)^2+36"
          },
          {
            "term": "중심각",
            "src": "solution",
            "quote": "b=\\frac{l}{r}=2"
          }
        ],
        "given": [
          {
            "term": "부채꼴",
            "src": "stem",
            "quote": "둘레의 길이가 24인 부채꼴"
          }
        ],
        "condition": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "넓이가 최대인 부채꼴"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/25_순천여고_1학기_중간_고2_대수_유사3/q13-solution.svg",
    "solutionImageCaption": "둘레가 24이면 S=−r²+12r이고, 가능한 반지름 r=6에서 꼭짓점의 넓이 36을 얻는다."
  },
  {
    "id": 14,
    "sourceQid": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "questionType": "객관식",
    "score": 4.2,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "대수",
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
    "content": "함수 $f(x) = \\begin{cases} |6^x - 6| & (x \\ge 0) \\\\ |6^{-x} - 6| & (x < 0) \\end{cases}$과 직선 $y = k$ ($k$는 실수)에 대하여 방정식 $f(x) = k$가 서로 다른 세 실근을 가질 때, $k$의 값은?",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "③",
    "solution": "$f(-x) = f(x)$이므로 $y = f(x)$의 그래프는 $y$축에 대하여 대칭이다. $x \\ge 0$일 때 $6^x \\ge 1$이므로 $y = |6^x - 6|$은:\n\n\n* $(0,\\ 5)$에서 시작하여 $x = 1$에서 $0$까지 감소한 뒤, $x > 1$에서 한없이 증가한다. $y$축 대칭이므로 $x < 0$에서는 $x = -1$에서 $0$이고 $x \\to -\\infty$일 때 한없이 증가한다. 따라서 직선 $y = k$와 $y = f(x)$의 교점의 개수는 $$k < 0:\\ 0\\text{개},\\quad k = 0:\\ 2\\text{개},\\quad 0 < k < 5:\\ 4\\text{개},\\quad k = 5:\\ 3\\text{개},\\quad k > 5:\\ 2\\text{개}$$ 그러므로 서로 다른 세 실근을 가질 때 $k = 5$이므로 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "좌우 대칭 절댓값 지수함수와 수평선 y=k의 교점 개수를 판별하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "우함수 절댓값 지수곡선 y=|6^{|x|}−6|과 수평선 y=k 교점 작도 지원",
      "spec": "y축 대칭으로 (0,5)에서 꺾이고 x=±1에서 x축에 닿고, 양 끝에서 위로 발산하는 y=f(x)와 수평선 y=k의 교점을 표시한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값 지수함수의 $y$축 대칭 그래프에서 교점 $3$개가 되는 경계값을 판별하는 문항이다.",
    "level": "중",
    "primaryMethod": "$y$축 대칭 우함수 $f(x)$의 그래프를 그려 $y=k$와의 교점이 $3$개가 되는 $y$절편 경계 $k=5$를 찾는다.",
    "decisiveStep": "$x=0$의 뾰족점 $(0, 5)$를 지날 때만 교점이 $3$개($-x_0, 0, x_0$)가 됨을 확인한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 활용",
      "l4": "그래프 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-086은 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "k의 값은?"
          }
        ],
        "method": [
          {
            "term": "대칭성",
            "src": "solution",
            "quote": "y축 대칭"
          },
          {
            "term": "교점",
            "src": "solution",
            "quote": "f(0)=5"
          }
        ],
        "given": [
          {
            "term": "지수함수",
            "src": "stem",
            "quote": "f(x)=|6^{|x|}-6|"
          },
          {
            "term": "직선",
            "src": "stem",
            "quote": "y=k"
          }
        ],
        "condition": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "서로 다른 세 실근"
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
    "score": 4.3,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "대수",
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
    "content": "이차방정식 $x^2 - x\\log_5 k^2 + \\log_5 k + 2 = 0$이 실근을 갖도록 하는 실수 $k$의 값의 범위는?",
    "choices": [
      "$k \\le \\dfrac{1}{5}$ 또는 $k \\ge 25$",
      "$0 < k < \\dfrac{1}{5}$ 또는 $k > 25$",
      "$0 < k \\le \\dfrac{1}{25}$ 또는 $k \\ge 5$",
      "$0 < k \\le \\dfrac{1}{5}$ 또는 $k \\ge 25$",
      "$k \\le \\dfrac{1}{25}$ 또는 $k \\ge 5$"
    ],
    "answer": "④",
    "solution": "로그의 진수 조건에 의하여 $k > 0$이다. $\\log_5 k^2 = 2\\log_5 k$이므로 주어진 $x$에 대한 이차방정식이 실근을 가지려면 판별식 $D \\ge 0$이어야 한다. $$\\frac{D}{4} = (\\log_5 k)^2 - (\\log_5 k + 2) \\ge 0$$ $(\\log_5 k - 2)(\\log_5 k + 1) \\ge 0$이므로 $$\\log_5 k \\le -1 \\quad\\text{또는}\\quad \\log_5 k \\ge 2$$ 진수 조건 $k > 0$과 결합하면 $$0 < k \\le \\frac{1}{5} \\quad\\text{또는}\\quad k \\ge 25$$ 이므로 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식 판별식과 로그부등식의 진수 조건($k>0$)을 함께 챙겨야 하는 문항이다.",
    "level": "중",
    "primaryMethod": "이차방정식의 판별식 $D\\ge 0$으로 로그부등식을 세운 뒤 진수 조건 $k>0$을 빠뜨리지 않고 푼다.",
    "decisiveStep": "$(\\log_5 k-2)(\\log_5 k+1)\\ge 0$과 $k>0$을 결합해 $0<k\\le\\frac{1}{5}$ 또는 $k\\ge 25$를 얻는다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그부등식",
      "l4": "정의역·밑 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-091은 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "실수 k의 값의 범위는?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "\\frac{D}{4}\\ge 0"
          },
          {
            "term": "로그부등식",
            "src": "solution",
            "quote": "k>0 진수 조건"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "x^2-x\\log_5 k^2+\\log_5 k+2=0"
          }
        ],
        "condition": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "실근을 갖도록"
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
    "score": 4.4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "대수",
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
    "content": "$3 \\le n \\le 12$인 자연수 $n$에 대하여 $n^2 - 11n + 24$의 $n$제곱근 중 실수인 것의 개수를 $f(n)$이라 하자. $2f(n) = f(n+1)$을 만족시키는 $3\\le n\\le11$인 모든 자연수 $n$의 값의 합은?",
    "choices": [
      "$16$",
      "$18$",
      "$19$",
      "$20$",
      "$22$"
    ],
    "answer": "④",
    "solution": "$g(n) = n^2 - 11n + 24 = (n - 3)(n - 8)$이라 하자. $2f(n) = f(n+1)$이 성립하려면 $f(n) \\in {0, 1, 2}$이므로 $f(n) = 1$이고 $f(n+1) = 2$여야 한다. $f(n+1) = 2$가 되려면 $n+1$이 짝수(즉 $n$이 홀수)이고 $g(n+1) > 0$이어야 한다. (이때 $n$이 홀수이므로 $f(n) = 1$도 자동으로 성립한다.) $3 \\le n \\le 12$인 홀수 $n$에 대하여 $g(n+1) = (n - 2)(n - 7) > 0$을 만족하는 값을 찾으면:\n\n\n* $n = 3$: $g(4) = 1 \\cdot (-4) < 0$ (불가능)\n* $n = 5$: $g(6) = 3 \\cdot (-2) < 0$ (불가능)\n* $n = 7$: $g(8) = 5 \\cdot 0 = 0 \\implies f(8) = 1 \\neq 2$ (불가능)\n* $n = 9$: $g(10) = 7 \\cdot 2 > 0 \\implies f(10) = 2$ (성립)\n* $n = 11$: $g(12) = 9 \\cdot 4 > 0 \\implies f(12) = 2$ (성립) 따라서 만족하는 자연수 $n$은 $9$, $11$이므로 그 합은 $9 + 11 = 20$이다. 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "거듭제곱근 실수 개수 함수 $f(n)$의 $2f(n)=f(n+1)$ 조건을 홀짝성과 부호로 해석하는 문항이다.",
    "level": "중",
    "primaryMethod": "$2f(n)=f(n+1)$이 되려면 $f(n)=1, f(n+1)=2$여야 하므로 $n$이 홀수이고 $g(n+1)>0$인 경우를 찾는다.",
    "decisiveStep": "$n+1$이 짝수이고 $(n-2)(n-7)>0$을 만족하는 홀수 $n=9, 11$만 남김을 확인한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "거듭제곱근",
      "l4": "실수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-068은 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "모든 자연수 n의 값의 합은?"
          }
        ],
        "method": [
          {
            "term": "거듭제곱근",
            "src": "solution",
            "quote": "f(n)=1, f(n+1)=2"
          }
        ],
        "given": [
          {
            "term": "이차식",
            "src": "stem",
            "quote": "n^2-11n+24"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "3\\le n\\le 12"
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
    "score": 4.5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "대수",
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
    "content": "두 실수 $a$, $b$가 다음 <조건>을 만족시킬 때, $(\\log_a 2)^2 \\times \\log_2 b = \\dfrac{p}{q}$이다. $p + q$의 값은? (단, $p$, $q$는 서로소인 자연수이다.) <조건> (가) $\\log_{\\sqrt{2}} ab = 14$ (나) $\\log_a \\sqrt{b} = \\log_{\\sqrt{b}} a$ (다) $1 < a < b$",
    "choices": [
      "$9$",
      "$11$",
      "$13$",
      "$15$",
      "$17$"
    ],
    "answer": "③",
    "solution": "조건 (나)에서 $$\\frac{1}{2}\\log_a b = 2\\log_b a = \\frac{2}{\\log_a b} \\implies (\\log_a b)^2 = 4$$ 조건 (다)에서 $1 < a < b$이므로 $\\log_a b > 1$, 즉 $\\log_a b = 2 \\implies b = a^2$이다. 조건 (가)에서 $\\log_{2^{\\frac{1}{2}}}(ab) = 2\\log_2(ab) = 14$이므로 $\\log_2 a + \\log_2 b = 7$이다. $b = a^2$을 대입하면 $$\\log_2 a + 2\\log_2 a = 3\\log_2 a = 7 \\implies \\log_2 a = \\frac{7}{3},\\qquad \\log_2 b = \\frac{14}{3}$$ 따라서 $\\log_a 2 = \\dfrac{3}{7}$이므로 $$(\\log_a 2)^2 \\times \\log_2 b = \\left(\\frac{3}{7}\\right)^2 \\times \\frac{14}{3} = \\frac{9}{49} \\times \\frac{14}{3} = \\frac{6}{7}$$ $p = 6$, $q = 7$이므로 $p + q = 6 + 7 = 13$이다. 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그의 밑변환과 역수 관계를 연립해 유리수 값의 기약분수를 구하는 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "조건 (나)에서 $b=a^2$을 구하고 조건 (가)에 대입해 $\\log_2 a, \\log_2 b$를 구한 뒤 식에 대입한다.",
    "decisiveStep": "$1<a<b$로 $\\log_a b=2$($b=a^2$)을 확정하고 $\\log_2 a=\\frac{7}{3}, \\log_2 b=\\frac{14}{3}$을 얻는다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "밑의 변환"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-076은 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "p+q의 값은?"
          }
        ],
        "method": [
          {
            "term": "밑변환",
            "src": "solution",
            "quote": "(\\log_a b)^2=4 \\implies b=a^2"
          }
        ],
        "given": [
          {
            "term": "로그",
            "src": "stem",
            "quote": "\\log_{\\sqrt{2}}ab=14, \\log_a\\sqrt{b}=\\log_{\\sqrt{b}}a"
          }
        ],
        "condition": [
          {
            "term": "부등식",
            "src": "stem",
            "quote": "1<a<b"
          },
          {
            "term": "서로소",
            "src": "stem",
            "quote": "p, q는 서로소인 자연수"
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
    "questionType": "객관식",
    "score": 4.6,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "대수",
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
    "content": "실수 전체의 집합에서 정의된 함수 $f(x)$가 다음 조건을 만족시킨다. (가) $f(x) = \\begin{cases} x & (0 \\le x < 1) \\\\ -x + 2 & (1 \\le x < 2) \\end{cases}$ (나) 모든 실수 $x$에 대하여 $f(x + 2) = f(x)$이다. 자연수 $n$에 대하여 함수 $y = f(x)$의 그래프가 함수 $y = \\log_{5n} x$의 그래프와 만나는 점의 개수가 $109$일 때, 자연수 $n$의 값은?",
    "choices": [
      "$20$",
      "$21$",
      "$23$",
      "$22$",
      "$24$"
    ],
    "answer": "④",
    "solution": "$y = f(x)$는 주기가 $2$이고 최솟값이 $0$, 최댓값이 $1$인 톱니 모양의 그래프이다. $y = \\log_{5n} x$는 $x = 1$에서 $0$, $x = 5n$에서 $1$을 지나는 증가함수이므로 교점은 $1 \\le x \\le 5n$에서만 발생한다. 상승 구간에서는 직선과 로그함수의 차가 아래로 볼록하고 왼쪽 끝에서 음수이므로 교점은 최대 하나이다. 하강 구간에서는 그 차가 감소하므로 역시 교점은 최대 하나이다.\n\n\n* 구간 $[1,\\ 2]$에서: $f(1)=1 > 0=\\log_{5n}1$이고 $f(2)=0 < \\log_{5n}2$이므로 교점이 $1$개 생긴다.\n* 구간 $[2,\\ 5n]$에서: $5n$은 정수이고 $5n \\ge 5$이다.\n   * $n$이 짝수이면 $5n$은 짝수이므로 $[2, 4], [4, 6], \\dots, [5n-2, 5n]$의 $\\dfrac{5n-2}{2}$개 주기마다 교점이 $2$개씩 생겨 $5n - 2$개다.\n   * $n$이 홀수이면 $5n$은 홀수이므로 $[2, 5n-1]$의 $\\dfrac{5n-3}{2}$개 주기에서 $5n - 3$개, $[5n-1, 5n]$의 끝점 $(5n, 1)$에서 $1$개가 생겨 총 $5n - 2$개다. 따라서 전체 교점의 개수는 항상 $1 + (5n - 2) = 5n - 1$이다. $$5n - 1 = 109 \\implies 5n = 110 \\implies n = 22$$ 이므로 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "주기 2인 톱니파 함수와 로그함수의 교점 개수를 구하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "주기 2 톱니파 함수 f(x)와 증가 로그곡선 y=log_{5n} x 교점 개수 작도 지원",
      "spec": "x>=0에서 주기 2, 높이 1의 삼각파 y=f(x)를 반복해 그리고 로그곡선 y=log_{5n} x가 (1,0)에서 (5n,1)까지 지나는 교점을 표시한다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주기 함수와 로그함수의 교점 개수를 $0\\le y\\le 1$ 구간 경계와 주기 수로 계산하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "주기 $2$인 톱니 함수 $f(x)$의 치역 $[0,1]$과 $y=\\log_{5n}x$가 $x\\in[1, 5n]$에서 만나는 점의 개수를 주기 단위로 센다.",
    "decisiveStep": "$[1, 2]$의 $1$개와 $[2, 5n]$의 $5n-2$개를 합해 총 교점 수가 $5n-1$임을 구한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 활용",
      "l4": "그래프 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-094은 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "자연수 n의 값은?"
          }
        ],
        "method": [
          {
            "term": "주기",
            "src": "solution",
            "quote": "f(x+2)=f(x)"
          },
          {
            "term": "교점",
            "src": "solution",
            "quote": "1+(5n-2)=5n-1"
          }
        ],
        "given": [
          {
            "term": "로그함수",
            "src": "stem",
            "quote": "y=\\log_{5n}x"
          }
        ],
        "condition": [
          {
            "term": "개수",
            "src": "stem",
            "quote": "만나는 점의 개수가 109"
          },
          {
            "term": "자연수",
            "src": "stem",
            "quote": "자연수 n"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/25_순천여고_1학기_중간_고2_대수_유사3/q18-solution.svg",
    "solutionImageCaption": "대표 구간 [1,5]에서 밑 110인 로그곡선과 삼각파를 비교한다. 끝점 110까지는 주기별로 교점을 센다."
  },
  {
    "id": 19,
    "sourceQid": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "questionType": "객관식",
    "score": 4.6,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "대수",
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
    "content": "두 양수 $a$, $b$ ($a > 1$, $0 < b < 1$)에 대하여 $$f(x) = \\begin{cases} \\log_2(x - 3) - a & (x \\ge 5) \\ b^{x - 5} - a & (x < 5) \\end{cases}$$ 이다. 함수 $y = f(x)$의 그래프와 $x$축이 만나는 두 점을 각각 $\\text{A}$, $\\text{B}$라 하자. $\\overline{\\text{AB}} = 6$이고 $f(11) = \\dfrac{a}{2}$일 때, $(ab)^4$의 값은?",
    "choices": [
      "$8$",
      "$4$",
      "$16$",
      "$32$",
      "$64$"
    ],
    "answer": "①",
    "solution": "$f(11) = \\dfrac{a}{2}$에서 $11 \\ge 5$이므로 $$\\log_2(11 - 3) - a = \\frac{a}{2} \\implies 3 = \\frac{3}{2}a \\implies a = 2$$ 이제 $f(x) = 0$의 두 근($x$절편)을 구하면:\n\n\n1. $x \\ge 5$일 때: $\\log_2(x - 3) - 2 = 0 \\implies x - 3 = 4 \\implies x = 7$\n2. $x < 5$일 때: $b^{x - 5} - 2 = 0 \\implies b^{x - 5} = 2 \\implies x = 5 + \\log_b 2$ ($0 < b < 1$이므로 $\\log_b 2 < 0$, 즉 $x < 5$ 성립) $\\overline{\\text{AB}} = 6$이므로 $$7 - (5 + \\log_b 2) = 6 \\implies 2 - \\log_b 2 = 6 \\implies \\log_b 2 = -4 \\implies b^{-4} = 2 \\implies b = 2^{-\\frac{1}{4}}$$ 따라서 $(ab)^4 = \\left(2 \\cdot 2^{-\\frac{1}{4}}\\right)^4 = 2^3 = 8$이므로 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "구간별 지수·로그함수의 치역 및 교점 조건으로 미정계수를 구하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "구간별 지수곡선 b^{x-5}-a (x<5)와 로그곡선 log_2(x-3)-a (x>=5) 연결 그래프 작도 지원",
      "spec": "x=5에서 (5, 1-a)로 연결되며 x<5에서 감소 지수곡선, x>=5에서 증가 로그곡선으로 이어지는 구간별 그래프를 표시한다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "구간별 지수·로그함수의 함숫값 조건과 두 $x$절편 사이 거리를 연립하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "$f(11)=\\frac{a}{2}$에서 $a=2$를 구한 뒤 두 구간 각각의 $x$절편 거리 $\\overline{\\text{AB}}=6$으로 $b$를 구한다.",
    "decisiveStep": "$7-(5+\\log_b 2)=6\\implies b^{-4}=2$에서 $b$를 직접 구하지 않고도 $(ab)^4=16b^4=8$을 얻는다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 활용",
      "l4": "그래프 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-094은 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [
      "H22-A-02-EXPONENTIAL_FUNCTION"
    ],
    "conditionKeys": [],
    "integrationPattern": "CONCEPT_EMBEDDED",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "(ab)^4의 값은?"
          }
        ],
        "method": [
          {
            "term": "로그방정식",
            "src": "solution",
            "quote": "x=7"
          },
          {
            "term": "지수방정식",
            "src": "solution",
            "quote": "b^{-4}=2"
          }
        ],
        "given": [
          {
            "term": "지수함수",
            "src": "stem",
            "quote": "b^{x-5}-a"
          },
          {
            "term": "로그함수",
            "src": "stem",
            "quote": "\\log_2(x-3)-a"
          }
        ],
        "condition": [
          {
            "term": "길이",
            "src": "stem",
            "quote": "\\overline{AB}=6"
          },
          {
            "term": "범위",
            "src": "stem",
            "quote": "a>1, 0<b<1"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/25_순천여고_1학기_중간_고2_대수_유사3/q19-solution.svg",
    "solutionImageCaption": "왼쪽 지수 가지는 x=1, 오른쪽 로그 가지는 x=7에서 x축과 만난다. x=5에서는 두 가지가 높이 −1에서 이어진다."
  },
  {
    "id": 20,
    "sourceQid": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "questionType": "객관식",
    "score": 4.7,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "대수",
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
    "content": "두 상수 $a$, $k$ ($1 < a < 4$, $0 < k < 1$)에 대하여 직선 $y = 4$가 두 곡선 $y = 4^{x+1}$, $y = a^{x+1}$과 만나는 두 점을 각각 $\\text{A}$, $\\text{B}$라 하고, 직선 $y = k$가 두 곡선 $y = 4^{x+1}$, $y = a^{x+1}$과 만나는 두 점을 각각 $\\text{C}$, $\\text{D}$라 하자. 사각형 $\\text{ADCB}$가 넓이가 $\\dfrac{15}{4}$인 평행사변형일 때, $ak$의 값은?\n\n\n[그림]",
    "choices": [
      "$2$",
      "$1$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{1}{4}$",
      "$\\dfrac{1}{8}$"
    ],
    "answer": "③",
    "solution": "네 점의 $x$좌표를 구하면:\n\n\n* $\\text{A}$: $4^{x+1} = 4 \\implies x = 0$이므로 $\\text{A}(0,\\ 4)$\n* $\\text{B}$: $a^{x+1} = 4 \\implies x = \\log_a 4 - 1$이므로 $\\text{B}(\\log_a 4 - 1,\\ 4)$ ($1<a<4$이므로 $\\log_a 4 - 1 > 0$)\n* $\\text{C}$: $4^{x+1} = k \\implies x = \\log_4 k - 1$이므로 $\\text{C}(\\log_4 k - 1,\\ k)$\n* $\\text{D}$: $a^{x+1} = k \\implies x = \\log_a k - 1$이므로 $\\text{D}(\\log_a k - 1,\\ k)$ ($0<k<1$이고 $1<a<4$이므로 $\\log_a k < \\log_4 k < 0$) 사각형 $\\text{ADCB}$가 평행사변형이므로 $\\overline{\\text{AB}} = \\overline{\\text{DC}}$이어야 한다. $$(\\log_a 4 - 1) - 0 = (\\log_4 k - 1) - (\\log_a k - 1)$$ $$\\log_a 4 - 1 = \\log_4 k - \\log_a k \\implies \\log_a(4k) = \\log_4(4k)$$ $a \\neq 4$이므로 $\\log_a(4k) = \\log_4(4k) \\iff 4k = 1 \\implies k = \\dfrac{1}{4}$이다. 또한 평행사변형 $\\text{ADCB}$의 넓이가 $\\dfrac{15}{4}$이고 높이가 $4 - \\dfrac{1}{4} = \\dfrac{15}{4}$이므로 밑변 $\\overline{\\text{AB}} = 1$이다. $$\\log_a 4 - 1 = 1 \\implies \\log_a 4 = 2 \\implies a = 2\\quad(\\because\\ 1<a<4)$$ 따라서 $ak = 2 \\times \\dfrac{1}{4} = \\dfrac{1}{2}$이므로 정답은 ③이다.",
    "questionPlan": {
      "status": "UNSUPPORTED",
      "reason": "두 지수함수 y=4^{x+1}, y=a^{x+1}과 두 수평선 y=4, y=k가 만나 이루는 평행사변형 ADCB 그림이 필요함",
      "target": "두 지수함수 y=4^{x+1}, y=a^{x+1}(1<a<4)의 그래프가 직선 y=4와 만나는 점 A, B, 직선 y=k(0<k<1)와 만나는 점 C, D를 꼭짓점으로 하는 평행사변형 ADCB 좌표평면 그림"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "밑변 길이 같음과 평행사변형 넓이 공식으로 완결됨"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 지수함수와 두 수평선이 만드는 평행사변형 조건에서 밑변 길이 일치로 $4k=1$을 이끌어내는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "평행사변형 조건 $\\overline{\\text{AB}}=\\overline{\\text{DC}}$로 $\\log_a(4k)=\\log_4(4k)$에서 $k=\\frac{1}{4}$을 먼저 구하고 넓이로 $a=2$를 구한다.",
    "decisiveStep": "$a\\ne 4$ 조건으로 $4k=1\\implies k=\\frac{1}{4}$을 도출하고, 높이 $\\frac{15}{4}$와 넓이 $\\frac{15}{4}$에서 $\\overline{\\text{AB}}=1$을 얻는다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 활용",
      "l4": "그래프 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-086은 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [
      "H22-A-01-EXPONENT_LOG"
    ],
    "conditionKeys": [],
    "integrationPattern": "CONCEPT_EMBEDDED",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "ak의 값은?"
          }
        ],
        "method": [
          {
            "term": "밑변환",
            "src": "solution",
            "quote": "\\log_a(4k)=\\log_4(4k)"
          },
          {
            "term": "넓이",
            "src": "solution",
            "quote": "\\overline{AB}\\times\\frac{15}{4}=\\frac{15}{4}"
          }
        ],
        "given": [
          {
            "term": "지수함수",
            "src": "stem",
            "quote": "y=4^{x+1}, y=a^{x+1}"
          },
          {
            "term": "사각형",
            "src": "stem",
            "quote": "평행사변형 ADCB"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "1<a<4, 0<k<1"
          },
          {
            "term": "넓이",
            "src": "stem",
            "quote": "넓이가 \\frac{15}{4}"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "image": "assets/images/25_순천여고_1학기_중간_고2_대수_유사3/q20-problem.svg",
    "imageAlt": "두 지수곡선과 y=4, y=k의 네 교점을 A, B, C, D로 표시한 모식도이다."
  },
  {
    "id": 21,
    "sourceQid": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "questionType": "서답형",
    "score": 6,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "대수",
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
    "content": "정의역이 ${x \\mid x \\le 1}$인 함수 $y = 3^{2x} - 2 \\cdot 3^x - 8$은 $x = a$일 때 최댓값 $M$을 갖고, $x = b$일 때 최솟값 $m$을 갖는다. 실수 $a$, $b$, $M$, $m$을 구하는 과정과 정답을 서술하시오.",
    "choices": [],
    "answer": "$a = 1$, $b = 0$, $M = -5$, $m = -9$",
    "solution": "$t = 3^x$이라 치환하면 $x \\le 1$에서 $0 < t \\le 3$이다. 주어진 함수는 $$y = t^2 - 2t - 8 = (t - 1)^2 - 9\\quad(0 < t \\le 3)$$ 이차함수 $(t-1)^2 - 9$는 $0 < t \\le 3$에서:\n\n\n* $t = 1$일 때 최솟값 $m = -9$를 가지며, 이때 $3^x = 1 \\implies x = b = 0$이다.\n* 축 $t = 1$로부터 가장 먼 경계 $t = 3$일 때 최댓값 $M = (3-1)^2 - 9 = -5$를 가지며, 이때 $3^x = 3 \\implies x = a = 1$이다. 따라서 $a = 1$, $b = 0$, $M = -5$, $m = -9$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수함수를 이차함수로 치환하여 제한된 범위에서 최대·최소와 $x$값을 모두 구하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$t=3^x\\in(0, 3]$으로 치환해 이차함수 $(t-1)^2-9$의 최댓값·최솟값과 그때의 $x$를 구한다.",
    "decisiveStep": "치환 범위 $(0, 3]$에서 꼭짓점 $t=1$($b=0, m=-9$)과 오른쪽 끝점 $t=3$($a=1, M=-5$)을 판별한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 활용",
      "l4": "최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-085은 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "서술형",
      "slots": {
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "a, b, M, m을 구하는 과정"
          }
        ],
        "method": [
          {
            "term": "치환",
            "src": "solution",
            "quote": "t=3^x\\in(0,3]"
          },
          {
            "term": "최솟값",
            "src": "solution",
            "quote": "(t-1)^2-9"
          }
        ],
        "given": [
          {
            "term": "지수함수",
            "src": "stem",
            "quote": "y=3^{2x}-2\\cdot 3^x-8"
          }
        ],
        "condition": [
          {
            "term": "정의역",
            "src": "stem",
            "quote": "x\\le 1"
          }
        ]
      },
      "steps": []
    },
    "hold": ""
  },
  {
    "id": 22,
    "sourceQid": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "questionType": "서답형",
    "score": 7,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "대수",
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
    "content": "빛이 어떤 유리판을 한 장 통과할 때마다 그 밝기가 $8%$씩 감소한다고 한다. 밝기가 $A$인 빛이 이 유리판을 $10$장 통과했을 때, 그 밝기는 처음의 몇 배가 되는지 구하는 과정과 정답을 서술하시오. (단, $\\log 9.2 = 0.9638$, $\\log 4.345 = 0.6380$으로 계산한다.)",
    "choices": [],
    "answer": "$0.4345$배",
    "solution": "유리판을 $1$장 통과할 때마다 밝기가 $1 - 0.08 = 0.92$배가 되므로 $10$장 통과한 후의 밝기는 $A(0.92)^{10}$이다. $k = (0.92)^{10}$이라 두고 양변에 상용로그를 취하면 $$\\begin{aligned} \\log k &= 10\\log 0.92 = 10\\log(9.2 \\times 10^{-1}) \\ &= 10(\\log 9.2 - 1) = 10(0.9638 - 1) \\ &= 10 \\times (-0.0362) = -0.3620 \\ &= -1 + 0.6380 \\ &= \\log 10^{-1} + \\log 4.345 = \\log 0.4345 \\end{aligned}$$ 따라서 $k = 0.4345$이므로 빛의 밝기는 처음의 $0.4345$배가 된다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실생활 감소 비율의 거듭제곱을 음의 상용로그 정수·소수부분 분리로 계산하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "거듭제곱 $(0.92)^{10}$에 상용로그를 취해 $-1+0.6380$으로 분리한 뒤 상용로그표 값으로 원래 수를 복원한다.",
    "decisiveStep": "음의 상용로그 $-0.3620=-1+0.6380$을 $\\log(4.345\\times 10^{-1})$로 고치는 것이 핵심이다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "상용로그",
      "l4": "소수점 위치"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-078은 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "서술형",
      "slots": {
        "goal": [
          {
            "term": "비율",
            "src": "stem",
            "quote": "처음의 몇 배가 되는지"
          }
        ],
        "method": [
          {
            "term": "상용로그",
            "src": "solution",
            "quote": "\\log k=-1+0.6380=\\log 0.4345"
          }
        ],
        "given": [
          {
            "term": "비율",
            "src": "stem",
            "quote": "한 장 통과할 때마다 8%씩 감소, 10장 통과"
          }
        ],
        "condition": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "\\log 9.2=0.9638, \\log 4.345=0.6380"
          }
        ]
      },
      "steps": []
    },
    "hold": ""
  },
  {
    "id": 23,
    "sourceQid": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "questionType": "서답형",
    "score": 7,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "대수",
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
    "content": "$1$이 아닌 세 양수 $a$, $b$, $c$가 $$-3\\log_a b = 24\\log_b c = 3\\log_c a$$ 를 만족시킨다. $b \\times c$의 값이 $100$ 이하의 자연수가 되도록 하는 모든 자연수 $a$의 값의 합을 구하는 과정과 정답을 서술하시오.",
    "choices": [],
    "answer": "$29$",
    "solution": "$-3\\log_a b = 24\\log_b c = 3\\log_c a = k$ ($k \\neq 0$)이라 하면 $$\\log_a b = -\\frac{k}{3},\\qquad \\log_b c = \\frac{k}{24},\\qquad \\log_c a = \\frac{k}{3}$$ 로그의 밑변환에 의하여 $\\log_a b \\cdot \\log_b c \\cdot \\log_c a = 1$이므로 $$\\left(-\\frac{k}{3}\\right)\\left(\\frac{k}{24}\\right)\\left(\\frac{k}{3}\\right) = 1 \\implies -k^3 = 216 \\implies k = -6$$ 따라서 $$\\log_a b = 2 \\implies b = a^2,\\qquad \\log_c a = -2 \\implies c = a^{-\\frac{1}{2}}$$ 그러므로 $b \\times c = a^2 \\cdot a^{-\\frac{1}{2}} = a^{\\frac{3}{2}}$이다. $a > 1$인 자연수 $a$에 대하여 $a^{\\frac{3}{2}}$이 $100$ 이하의 자연수가 되려면 $a = m^2$ ($m \\ge 2$인 자연수) 꼴이고 $m^3 \\le 100$이어야 한다. $2^3 = 8$, $3^3 = 27$, $4^3 = 64$, $5^3 = 125 > 100$이므로 가능한 $m$은 $2, 3, 4$이고, 자연수 $a$는 $4, 9, 16$이다. 따라서 모든 자연수 $a$의 값의 합은 $4 + 9 + 16 = 29$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그 순환 곱 항등식으로 비례상수를 확정하고 유리수 지수가 자연수가 되는 조건을 구하는 고난도 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "연비 값을 $k$로 두고 순환 곱 $\\log_a b\\cdot\\log_b c\\cdot\\log_c a=1$로 $k=-6$을 구해 $bc=a^{3/2}$이 자연수가 되는 제곱수 $a$를 찾는다.",
    "decisiveStep": "$-k^3=216\\implies k=-6$에서 $bc=a^{3/2}$을 얻고 $m^3\\le 100$인 $m=2,3,4$로 $a=4,9,16$을 구한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "밑의 변환"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-076은 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "서술형",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "모든 자연수 a의 값의 합을"
          }
        ],
        "method": [
          {
            "term": "밑변환",
            "src": "solution",
            "quote": "\\log_a b\\cdot\\log_b c\\cdot\\log_c a=1"
          },
          {
            "term": "지수",
            "src": "solution",
            "quote": "bc=a^{3/2}"
          }
        ],
        "given": [
          {
            "term": "로그",
            "src": "stem",
            "quote": "-3\\log_a b=24\\log_b c=3\\log_c a"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "100 이하의 자연수, 자연수 a"
          },
          {
            "term": "양수",
            "src": "stem",
            "quote": "1이 아닌 세 양수 a, b, c"
          }
        ]
      },
      "steps": []
    },
    "hold": ""
  }
];
