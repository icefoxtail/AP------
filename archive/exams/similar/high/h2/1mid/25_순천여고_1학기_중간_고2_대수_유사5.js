/* 25_순천여고_1학기_중간_고2_대수_유사3 */
window.examTitle = "25_순천여고_1학기_중간_고2_대수_유사5";
window.examDisplayTitle = "25_순천여고_1학기_중간_고2_대수_유사5";
window.examMeta = {
  "stem": "25_순천여고_1학기_중간_고2_대수_유사5",
  "sourceArchiveFile": "original/high/h2/1mid/25_순천여고_1학기_중간_고2_대수.js",
  "examFolder": "1mid",
  "grade": "고2",
  "subject": "대수",
  "curriculum": "2022",
  "questionCount": 23,
  "totalScore": 100,
  "generatedAt": "2026-11-28",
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
    "content": "$7^{2\\sqrt{5}} \\times 7^{2 - 2\\sqrt{5}}$의 값은?",
    "choices": [
      "$7$",
      "$49$",
      "$343$",
      "$14$",
      "$21$"
    ],
    "answer": "②",
    "solution": "실수 지수법칙에 의하여\n$$\\begin{aligned}\n7^{2\\sqrt{5}} \\times 7^{2 - 2\\sqrt{5}} &= 7^{2\\sqrt{5} + (2 - 2\\sqrt{5})} \\\\\n&= 7^2 = 49\n\\end{aligned}$$\n따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "실수 지수의 곱을 계산하는 순수 수식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "지수법칙을 1회 적용해 무리수 지수를 소거하는 순수 계산 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실수 지수법칙을 1회 적용해 간단히 계산하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "밑이 $7$로 같은 두 거듭제곱의 곱에서 지수를 더해 무리수 항 $2\\sqrt{5}$를 소거한다.",
    "decisiveStep": "$2\\sqrt{5}+(2-2\\sqrt{5})=2$를 계산해 $7^2=49$를 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수의 확장",
      "l4": "실수 지수"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-070은 ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "given": [
          {
            "term": "지수",
            "src": "stem",
            "quote": "7^{2\\sqrt{5}} \\times 7^{2-2\\sqrt{5}}"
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
            "quote": "7^{2\\sqrt{5}+(2-2\\sqrt{5})}"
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
    "content": "다음 방정식 $\\log_2(x - 6) + \\log_2(x + 6) = 6$의 해를 구하면?",
    "choices": [
      "$10$",
      "$-10$",
      "$8$",
      "$12$",
      "$14$"
    ],
    "answer": "①",
    "solution": "진수 조건에 의하여 $x - 6 > 0$이고 $x + 6 > 0$이므로 $x > 6$이다.\n주어진 방정식을 정리하면\n$$\\begin{aligned}\n\\log_2\\{(x - 6)(x + 6)\\} &= 6 \\\\\nx^2 - 36 &= 2^6 = 64 \\\\\nx^2 &= 100 \\implies x = \\pm 10\n\\end{aligned}$$\n진수 조건 $x > 6$에 의하여 $x = 10$이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "기본 로그방정식의 해를 구하는 순수 수식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "진수 조건과 이차방정식 풀이만으로 완결되는 순수 대수 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그 덧셈 성질과 진수 조건 확인을 결합한 기본 1~2단계 문항이다.",
    "level": "하",
    "primaryMethod": "진수 조건 $x>6$을 확인하고 두 로그의 합을 진수의 곱으로 합쳐 $x^2-36=64$를 푼다.",
    "decisiveStep": "$x=\\pm 10$ 중 진수 조건 $x>6$으로 $x=10$만 선택하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그방정식",
      "l4": "진수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-089은 ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "given": [
          {
            "term": "로그방정식",
            "src": "stem",
            "quote": "\\log_2(x-6)+\\log_2(x+6)=6"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "해를 구하면?"
          }
        ],
        "method": [
          {
            "term": "진수조건",
            "src": "solution",
            "quote": "x > 6"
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
    "content": "함수 $y = \\left(\\dfrac{1}{5}\\right)^x + 2$의 그래프를 $y$축에 대하여 대칭이동한 후 $x$축의 방향으로 $a$만큼, $y$축의 방향으로 $b$만큼 평행이동하였더니 함수 $y = 5^{x-6} + 9$의 그래프와 일치하였다. 상수 $a, b$에 대하여 $ab$의 값은?",
    "choices": [
      "$13$",
      "$35$",
      "$42$",
      "$48$",
      "$54$"
    ],
    "answer": "③",
    "solution": "$y = \\left(\\dfrac{1}{5}\\right)^x + 2 = 5^{-x} + 2$의 그래프를 $y$축에 대하여 대칭이동하면\n$$y = 5^x + 2$$\n이를 $x$축의 방향으로 $a$만큼, $y$축의 방향으로 $b$만큼 평행이동하면\n$$y = 5^{x-a} + 2 + b$$\n이 식이 $y = 5^{x-6} + 9$와 일치하므로 $a = 6$, $2 + b = 9 \\implies b = 7$이다.\n따라서 $ab = 6 \\times 7 = 42$이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수함수의 대칭이동과 평행이동으로 미정계수를 구하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변환 후 계수를 직접 비교하는 순수 대수 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대칭이동과 평행이동을 순서대로 식에 적용해 상수를 비교하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$y=(1/5)^x+2$를 $y$축 대칭이동해 $y=5^x+2$로 고친 뒤 $(a,b)$ 평행이동하여 $a=6, b=7$을 구한다.",
    "decisiveStep": "$5^{x-a}+2+b=5^{x-6}+9$에서 $a=6, b=7$을 비교하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 그래프",
      "l4": "평행이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-080은 ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "given": [
          {
            "term": "지수함수",
            "src": "stem",
            "quote": "y = \\left(\\frac{1}{5}\\right)^x + 2"
          }
        ],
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
            "quote": "y = 5^x + 2"
          },
          {
            "term": "평행이동",
            "src": "solution",
            "quote": "y = 5^{x-a} + 2 + b"
          }
        ],
        "condition": []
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
    "content": "다음 중 그 값이 가장 큰 것은?",
    "choices": [
      "$\\log_{\\frac{1}{4}} 16$",
      "$\\log_3 \\sqrt{27}$",
      "$9^{\\log_3 4}$",
      "$\\log_8 32$",
      "$\\dfrac{1}{\\log_{32} 2}$"
    ],
    "answer": "③",
    "solution": "각 선지의 값을 계산하면 다음과 같다.\n$$\\begin{aligned}\n\\text{① } & \\log_{\\frac{1}{4}} 16 = \\log_{4^{-1}} 4^2 = -2 \\\\\n\\text{② } & \\log_3 \\sqrt{27} = \\log_3 3^{\\frac{3}{2}} = \\frac{3}{2} \\\\\n\\text{③ } & 9^{\\log_3 4} = 4^{\\log_3 9} = 4^2 = 16 \\\\\n\\text{④ } & \\log_8 32 = \\log_{2^3} 2^5 = \\frac{5}{3} \\\\\n\\text{⑤ } & \\frac{1}{\\log_{32} 2} = \\log_2 32 = 5\n\\end{aligned}$$\n따라서 가장 큰 값은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다섯 로그·지수 식의 대소를 비교하는 순수 수식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "각 선지의 값을 계산해 최댓값을 고르는 순수 계산 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그의 기본 성질과 지수-로그 교환 성질을 적용해 수치를 비교하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "다섯 선지의 로그·지수 식을 각각 유리수 또는 정수로 계산해 가장 큰 값인 $16$을 찾는다.",
    "decisiveStep": "$9^{\\log_3 4}=4^{\\log_3 9}=16$임을 계산해 다른 값들과 비교하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "밑의 변환"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-076은 ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "대소비교",
      "slots": {
        "given": [
          {
            "term": "로그",
            "src": "stem",
            "quote": "\\log_{\\frac{1}{4}}16, 9^{\\log_3 4}"
          }
        ],
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "값이 가장 큰 것은?"
          }
        ],
        "method": [
          {
            "term": "밑변환",
            "src": "solution",
            "quote": "\\frac{1}{\\log_{32} 2}=\\log_2 32"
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
    "content": "각을 $360^\\circ \\times n + \\alpha^\\circ$ ($n$은 정수, $0^\\circ \\le \\alpha^\\circ < 360^\\circ$)의 꼴로 나타낼 때, 다음 중 $\\alpha$의 값이 가장 큰 것은?",
    "choices": [
      "$-400^\\circ$",
      "$-750^\\circ$",
      "$600^\\circ$",
      "$1000^\\circ$",
      "$1900^\\circ$"
    ],
    "answer": "②",
    "solution": "각 선지를 $360^\\circ \\times n + \\alpha^\\circ$ ($0^\\circ \\le \\alpha^\\circ < 360^\\circ$) 꼴로 나타내면\n$$\\begin{aligned}\n\\text{① } & -400^\\circ = 360^\\circ \\times (-2) + 320^\\circ \\implies \\alpha = 320 \\\\\n\\text{② } & -750^\\circ = 360^\\circ \\times (-3) + 330^\\circ \\implies \\alpha = 330 \\\\\n\\text{③ } & 600^\\circ = 360^\\circ \\times 1 + 240^\\circ \\implies \\alpha = 240 \\\\\n\\text{④ } & 1000^\\circ = 360^\\circ \\times 2 + 280^\\circ \\implies \\alpha = 280 \\\\\n\\text{⑤ } & 1900^\\circ = 360^\\circ \\times 5 + 100^\\circ \\implies \\alpha = 100\n\\end{aligned}$$\n따라서 $\\alpha$의 값이 가장 큰 것은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "일반각 표현에서 양의 최소각 $\\alpha$의 크기를 비교하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "나눗셈으로 $360^\\circ n + \\alpha^\\circ$ 꼴을 구하는 순수 계산 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일반각의 정의에 따라 음의 각과 큰 각을 $[0^\\circ, 360^\\circ)$ 범위로 환원하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "다섯 각을 $360^\\circ n + \\alpha^\\circ$ ($0\\le\\alpha<360$) 형태로 고쳐 가장 큰 $\\alpha=330$을 찾는다.",
    "decisiveStep": "음의 각 $-750^\\circ = 360^\\circ(-3)+330^\\circ$에서 $\\alpha=330$을 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "일반각과 호도법",
      "l4": "일반각"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-095은 ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "대소비교",
      "slots": {
        "given": [
          {
            "term": "일반각",
            "src": "stem",
            "quote": "360^\\circ \\times n + \\alpha^\\circ"
          }
        ],
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "\\alpha의 값이 가장 큰 것은?"
          }
        ],
        "method": [
          {
            "term": "일반각",
            "src": "solution",
            "quote": "-750^\\circ = 360^\\circ\\times(-3)+330^\\circ"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "0^\\circ \\le \\alpha^\\circ < 360^\\circ"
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
    "content": "$\\sin\\theta + \\cos\\theta = \\dfrac{1}{3}$일 때, $\\sin\\theta\\cos\\theta$의 값은?",
    "choices": [
      "$\\dfrac{4}{9}$",
      "$-\\dfrac{8}{9}$",
      "$\\dfrac{8}{9}$",
      "$-\\dfrac{2}{9}$",
      "$-\\dfrac{4}{9}$"
    ],
    "answer": "⑤",
    "solution": "$\\sin        heta + \\cos        heta = \\dfrac{1}{3}$의 양변을 제곱하면\n$$\\begin{aligned}\n(\\sin\\theta + \\cos\\theta)^2 &= \\frac{1}{9} \\\\\n\\sin^2\\theta + 2\\sin\\theta\\cos\\theta + \\cos^2\\theta &= \\frac{1}{9} \\\\\n1 + 2\\sin\\theta\\cos\\theta &= \\frac{1}{9} \\\\\n2\\sin\\theta\\cos\\theta &= -\\frac{8}{9} \\\\\n\\sin\\theta\\cos\\theta &= -\\frac{4}{9}\n\\end{aligned}$$\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각함수의 합에서 곱을 구하는 순수 수식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "양변 제곱과 $\\sin^2\\theta+\\cos^2\\theta=1$ 적용만으로 완결되는 순수 대수 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱관계 $\\sin^2\\theta+\\cos^2\\theta=1$을 양변 제곱에 바로 적용하는 1단계 문항이다.",
    "level": "하",
    "primaryMethod": "$\\sin\\theta+\\cos\\theta=\\frac{1}{3}$의 양변을 제곱하고 $\\sin^2\\theta+\\cos^2\\theta=1$을 대입해 $\\sin\\theta\\cos\\theta=-\\frac{4}{9}$를 구한다.",
    "decisiveStep": "$1+2\\sin\\theta\\cos\\theta=\\frac{1}{9}$에서 $\\sin\\theta\\cos\\theta=-\\frac{4}{9}$를 얻는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 성질",
      "l4": "삼각함수 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-100은 ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "given": [
          {
            "term": "삼각함수",
            "src": "stem",
            "quote": "\\sin\\theta + \\cos\\theta = \\frac{1}{3}"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "\\sin\\theta\\cos\\theta의 값은?"
          }
        ],
        "method": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "1 + 2\\sin\\theta\\cos\\theta = \\frac{1}{9}"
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
    "content": "실수 $x$에 대하여 $\\dfrac{a^x - a^{-x}}{a^x + a^{-x}} = \\dfrac{1}{3}$일 때, $\\dfrac{a^{2x} + a^{-2x}}{a^{2x} - a^{-2x}}$의 값은? (단, $a > 0$, $a \\neq 1$)",
    "choices": [
      "$\\dfrac{3}{5}$",
      "$\\dfrac{4}{3}$",
      "$\\dfrac{3}{4}$",
      "$\\dfrac{5}{3}$",
      "$\\dfrac{7}{3}$"
    ],
    "answer": "④",
    "solution": "주어진 식의 분모와 분자에 각각 $a^x$을 곱하면\n$$\\begin{aligned}\n\\frac{a^{2x} - 1}{a^{2x} + 1} &= \\frac{1}{3} \\\\\n3(a^{2x} - 1) &= a^{2x} + 1 \\\\\n2a^{2x} &= 4 \\implies a^{2x} = 2\n\\end{aligned}$$\n따라서 $a^{-2x} = \\dfrac{1}{2}$이므로 구하는 식의 값은\n$$\\frac{a^{2x} + a^{-2x}}{a^{2x} - a^{-2x}} = \\frac{2 + \\frac{1}{2}}{2 - \\frac{1}{2}} = \\frac{\\frac{5}{2}}{\\frac{3}{2}} = \\frac{5}{3}$$\n따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수 분수식의 값을 구하는 순수 수식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "분모·분자에 $a^x$을 곱해 $a^{2x}=2$를 구하는 순수 대수 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분모·분자에 $a^x$을 곱해 $a^{2x}$의 값을 먼저 구한 뒤 번분수를 정리하는 2단계 문항이다.",
    "level": "하",
    "primaryMethod": "분모·분자에 $a^x$을 곱해 $a^{2x}=2$를 구한 뒤 대입해 $\\frac{5}{3}$을 계산한다.",
    "decisiveStep": "$\\frac{a^{2x}-1}{a^{2x}+1}=\\frac{1}{3}$에서 $a^{2x}=2$를 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수법칙",
      "l4": "조건식"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-072은 ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "given": [
          {
            "term": "분수식",
            "src": "stem",
            "quote": "\\frac{a^x-a^{-x}}{a^x+a^{-x}}=\\frac{1}{3}"
          }
        ],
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
            "quote": "\\frac{a^{2x}-1}{a^{2x}+1}=\\frac{1}{3}"
          }
        ],
        "condition": [
          {
            "term": "양수",
            "src": "stem",
            "quote": "a > 0, a \\neq 1"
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
    "content": "함수 $f(x) = \\log_3(x - a) + 2$의 역함수의 그래프가 점 $(a + 7,\\ a + 9)$를 지날 때, $a$의 값은? (단, $a$는 상수이다.)",
    "choices": [
      "$-3$",
      "$-4$",
      "$-2$",
      "$-1$",
      "$3$"
    ],
    "answer": "①",
    "solution": "함수 $y = f^{-1}(x)$의 그래프가 점 $(a + 7,\\ a + 9)$를 지나므로\n$$f(a + 9) = a + 7$$\n주어진 식 $f(x) = \\log_3(x - a) + 2$에 $x = a + 9$를 대입하면\n$$\\begin{aligned}\nf(a + 9) &= \\log_3\\{(a + 9) - a\\} + 2 \\\\\n&= \\log_3 9 + 2 \\\\\n&= 2 + 2 = 4\n\\end{aligned}$$\n따라서 $a + 7 = 4$이므로 $a = -3$이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "역함수의 함숫값 조건을 이용해 미정계수를 구하는 순수 수식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$f^{-1}(p)=q \\iff f(q)=p$ 성질로 대입해 푸는 순수 대수 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "역함수를 직접 구하지 않고 $f(a+9)=a+7$로 바꾸어 대입하는 역함수 성질 문항이다.",
    "level": "하",
    "primaryMethod": "역함수의 성질 $f^{-1}(a+7)=a+9 \\iff f(a+9)=a+7$을 이용해 $a$를 소거한 좌변 $\\log_3 9+2=4$에서 $a=-3$을 구한다.",
    "decisiveStep": "$f(a+9)=\\log_3 9 + 2 = 4$로 상수 값이 나옴을 확인해 $a+7=4$를 푸는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 활용",
      "l4": "그래프 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-094은 ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "given": [
          {
            "term": "로그함수",
            "src": "stem",
            "quote": "f(x) = \\log_3(x-a) + 2"
          }
        ],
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
            "quote": "f(a+9) = a+7"
          }
        ],
        "condition": [
          {
            "term": "좌표",
            "src": "stem",
            "quote": "점 (a+7, a+9)를 지날 때"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/25_순천여고_1학기_중간_고2_대수_유사5/q08-solution.svg",
    "solutionImageCaption": "역함수의 한 점을 반사해 원래 함수의 좌표를 찾음"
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
    "content": "$\\theta$가 제$2$사분면의 각이고 $|\\cos\\theta - \\sin\\theta| - \\sqrt{\\cos^2\\theta} = \\dfrac{3}{5}$일 때, $\\cos\\theta$의 값은?",
    "choices": [
      "$\\dfrac{4}{5}$",
      "$-\\dfrac{3}{5}$",
      "$\\dfrac{3}{5}$",
      "$-\\dfrac{\\sqrt{21}}{5}$",
      "$-\\dfrac{4}{5}$"
    ],
    "answer": "⑤",
    "solution": "$\\theta$가 제$2$사분면의 각이므로 $\\sin\\theta > 0$, $\\cos\\theta < 0$이다.\n따라서 $\\cos\\theta - \\sin\\theta < 0$이므로 절댓값과 근호를 정리하면\n$$\\begin{aligned}\n|\\cos\\theta - \\sin\\theta| - \\sqrt{\\cos^2\\theta} &= -(\\cos\\theta - \\sin\\theta) - (-\\cos\\theta) \\\\\n&= \\sin\\theta\n\\end{aligned}$$\n주어진 조건에서 $\\sin\\theta = \\dfrac{3}{5}$이고, $\\cos\\theta < 0$이므로\n$$\\cos\\theta = -\\sqrt{1 - \\sin^2\\theta} = -\\sqrt{1 - \\frac{9}{25}} = -\\frac{4}{5}$$\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "사분면 각의 부호로 절댓값과 제곱근을 벗겨 삼각함수 값을 구하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "부호 판별 후 $\\sin\\theta=3/5$에서 $\\cos\\theta$를 구하는 순수 대수 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제2사분면에서 $\\cos\\theta-\\sin\\theta<0$, $\\cos\\theta<0$의 부호를 동시에 판별해 식을 단순화하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "제2사분면 부호 $\\sin\\theta>0, \\cos\\theta<0$으로 절댓값을 벗겨 $\\sin\\theta=\\frac{3}{5}$을 얻고 $\\cos\\theta=-\\frac{4}{5}$를 구한다.",
    "decisiveStep": "$-(\\cos\\theta-\\sin\\theta)-(-\\cos\\theta)=\\sin\\theta$로 소거되는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 뜻",
      "l4": "삼각함수 값"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-098은 ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "given": [
          {
            "term": "삼각함수",
            "src": "stem",
            "quote": "|\\cos\\theta-\\sin\\theta|-\\sqrt{\\cos^2\\theta}=\\frac{3}{5}"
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
            "term": "절댓값",
            "src": "solution",
            "quote": "-(\\cos\\theta-\\sin\\theta)-(-\\cos\\theta)"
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
    "hold": ""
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
    "content": "함수 $y = 2\\log(x + 3) + 4$에 대한 설명으로 옳은 것만을 &lt;보기&gt;에서 있는 대로 모두 고른 것은?\n&lt;보기&gt;\nㄱ. 그래프는 점 $(-2,\\ 4)$를 지난다.\nㄴ. 그래프의 점근선은 직선 $y = 4$이다.\nㄷ. 그래프는 제$4$사분면을 지나지 않는다.\nㄹ. 그래프는 함수 $y = \\log\\bigl((x+3)^2\\bigr) + 4$의 그래프와 일치한다.",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄷ",
      "ㄱ, ㄷ, ㄹ",
      "ㄴ, ㄷ, ㄹ"
    ],
    "answer": "③",
    "solution": "$$\\begin{aligned}\n\\text{ㄱ. } & x = -2\\text{일 때 } y = 2\\log 1 + 4 = 4\\text{이므로 점 } (-2,\\ 4)\\text{를 지난다. (참)} \\\\\n\\text{ㄴ. } & \\text{진수 조건 } x + 3 > 0\\text{에서 점근선은 직선 } x = -3\\text{이다. (거짓)} \\\\\n\\text{ㄷ. } & x = 0\\text{일 때 } y = 2\\log 3 + 4 > 0\\text{이고 증가함수이므로 } x > 0\\text{에서 항상 } y > 0\\text{이다. 따라서 제4사분면을 지나지 않는다. (참)} \\\\\n\\text{ㄹ. } & y = \\log\\bigl((x+3)^2\\bigr) + 4\\text{의 정의역은 } x \\neq -3\\text{이므로 } x > -3\\text{인 주어진 함수와 일치하지 않는다. (거짓)}\n\\end{aligned}$$\n따라서 옳은 것은 ㄱ, ㄷ이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그함수의 정점·점근선·사분면·정의역을 판별하는 합답형 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "각 보기의 성질을 정의역과 $y$절편 부호 확인으로 판별하는 순수 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그함수의 점근선, 사분면 통과 여부, 제곱 진수의 정의역 차이를 모두 점검해야 하는 합답형 문항이다.",
    "level": "중",
    "primaryMethod": "정점 $(-2,4)$, 점근선 $x=-3$, $y$절편 부호($>0$), 정의역($x>-3$ vs $x\\neq -3$)을 차례로 점검한다.",
    "decisiveStep": "$x>0$에서 $y>2\\log 3+4>0$임을 확인해 제4사분면을 지나지 않음을 판별하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 그래프",
      "l4": "평행이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-088은 ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "합답형",
      "slots": {
        "given": [
          {
            "term": "로그함수",
            "src": "stem",
            "quote": "y = 2\\log(x+3) + 4"
          }
        ],
        "goal": [
          {
            "term": "성질",
            "src": "stem",
            "quote": "옳은 것만을 <보기>에서 있는 대로 모두 고른 것은?"
          }
        ],
        "method": [
          {
            "term": "점근선",
            "src": "solution",
            "quote": "x = -3"
          }
        ],
        "condition": []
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
    "content": "$\\sqrt[3]{\\dfrac{\\sqrt[4]{a^3}}{\\sqrt{a}}} \\times \\sqrt[6]{\\dfrac{\\sqrt[4]{a}}{a}}$를 간단히 하면 $\\sqrt[n]{\\dfrac{1}{a}}$이다. 자연수 $n$의 값은? (단, $a > 0$, $a \\neq 1$)",
    "choices": [
      "$12$",
      "$24$",
      "$18$",
      "$36$",
      "$48$"
    ],
    "answer": "②",
    "solution": "주어진 식을 유리수 지수로 고쳐 간단히 하면\n$$\\begin{aligned}\n\\sqrt[3]{\\frac{\\sqrt[4]{a^3}}{\\sqrt{a}}} \\times \\sqrt[6]{\\frac{\\sqrt[4]{a}}{a}} &= \\left(a^{\\frac{3}{4} - \\frac{1}{2}}\\right)^{\\frac{1}{3}} \\times \\left(a^{\\frac{1}{4} - 1}\\right)^{\\frac{1}{6}} \\\\\n&= \\left(a^{\\frac{1}{4}}\\right)^{\\frac{1}{3}} \\times \\left(a^{-\\frac{3}{4}}\\right)^{\\frac{1}{6}} \\\\\n&= a^{\\frac{1}{12}} \\times a^{-\\frac{1}{8}} \\\\\n&= a^{\\frac{2 - 3}{24}} = a^{-\\frac{1}{24}} = \\sqrt[24]{\\frac{1}{a}}\n\\end{aligned}$$\n따라서 $n = 24$이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "분수꼴 거듭제곱근을 유리수 지수로 정리하는 순수 수식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "유리수 지수의 나눗셈·거듭제곱·곱셈 법칙만으로 완결되는 순수 계산 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이중 거듭제곱근 분수식을 유리수 지수로 바꾸어 통분 계산하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "분수 안팎의 거듭제곱근을 모두 $a$의 유리수 지수로 고쳐 지수 $\\frac{1}{12}-\\frac{1}{8}=-\\frac{1}{24}$을 계산한다.",
    "decisiveStep": "$a^{-1/24}=\\sqrt[24]{1/a}$로 환원해 $n=24$를 읽는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수의 확장",
      "l4": "유리수 지수"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-069은 ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "given": [
          {
            "term": "거듭제곱근",
            "src": "stem",
            "quote": "\\sqrt[3]{\\frac{\\sqrt[4]{a^3}}{\\sqrt{a}}}\\times\\sqrt[6]{\\frac{\\sqrt[4]{a}}{a}}"
          }
        ],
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
            "quote": "a^{\\frac{1}{12}}\\times a^{-\\frac{1}{8}}"
          }
        ],
        "condition": [
          {
            "term": "양수",
            "src": "stem",
            "quote": "a > 0, a \\neq 1"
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
    "content": "$\\dfrac{\\pi}{2} < \\theta < \\pi$이고 각 $\\theta$를 나타내는 동경과 각 $6\\theta$를 나타내는 동경이 일치할 때, $\\theta = \\dfrac{q}{p}\\pi$이다. 서로소인 두 자연수 $p, q$에 대하여 $p - q$의 값은?",
    "choices": [
      "$-2$",
      "$-1$",
      "$0$",
      "$1$",
      "$2$"
    ],
    "answer": "④",
    "solution": "두 각 $\\theta$와 $6\\theta$의 동경이 일치하므로 두 각의 차는 $2n\\pi$ ($n$은 정수)이다.\n$$6\\theta - \\theta = 2n\\pi \\implies 5\\theta = 2n\\pi \\implies \\theta = \\frac{2n}{5}\\pi$$\n$\\dfrac{\\pi}{2} < \\theta < \\pi$이므로\n$$\\frac{1}{2} < \\frac{2n}{5} < 1 \\implies \\frac{5}{4} < n < \\frac{5}{2}$$\n정수 $n = 2$이므로 $\\theta = \\dfrac{4}{5}\\pi$이다.\n따라서 $p = 5$, $q = 4$이므로 $p - q = 5 - 4 = 1$이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 동경이 일치할 조건으로 각 $\\theta$를 구하는 순수 수식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$6\\theta-\\theta=2n\\pi$와 범위 부등식만으로 완결되는 순수 대수 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "동경 일치 일반각 공식과 주어진 사분면 범위로 유일한 각을 정하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "동경 일치 조건 $6\\theta-\\theta=2n\\pi$에 범위 $\\frac{\\pi}{2}<\\theta<\\pi$를 대입해 $\\theta=\\frac{4}{5}\\pi$를 구한다.",
    "decisiveStep": "$\\frac{5}{4}<n<\\frac{5}{2}$에서 정수 $n=2$를 찾아 $p=5, q=4$를 얻는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "일반각과 호도법",
      "l4": "일반각"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-095은 ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "given": [
          {
            "term": "일반각",
            "src": "stem",
            "quote": "\\theta와 6\\theta의 동경이 일치"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "p - q의 값은?"
          }
        ],
        "method": [
          {
            "term": "일반각",
            "src": "solution",
            "quote": "6\\theta - \\theta = 2n\\pi"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "\\frac{\\pi}{2} < \\theta < \\pi"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/25_순천여고_1학기_중간_고2_대수_유사5/q12-solution.svg",
    "solutionImageCaption": "두 첫 양의 후보 중 제2사분면의 동경만 선택"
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
    "content": "둘레의 길이가 $28$인 부채꼴 중에서 그 넓이가 최대인 부채꼴의 넓이를 $a$, 넓이가 최대인 부채꼴의 중심각의 크기를 $b$라 할 때, $a + b$의 값은?",
    "choices": [
      "$49$",
      "$51$",
      "$53$",
      "$55$",
      "$57$"
    ],
    "answer": "②",
    "solution": "부채꼴의 반지름의 길이를 $r$, 호의 길이를 $l$이라 하면 둘레의 길이가 $28$이므로\n$$2r + l = 28 \\implies l = 28 - 2r \\quad (0 < r < 14)$$\n부채꼴의 넓이 $S$는\n$$\\begin{aligned}\nS &= \\frac{1}{2}rl = \\frac{1}{2}r(28 - 2r) \\\\\n&= -r^2 + 14r = -(r - 7)^2 + 49\n\\end{aligned}$$\n따라서 $r = 7$일 때 넓이의 최댓값은 $a = 49$이고, 이때 호의 길이는 $l = 28 - 14 = 14$이므로 중심각의 크기 $b$는\n$$b = \\frac{l}{r} = \\frac{14}{7} = 2$$\n그러므로 $a + b = 49 + 2 = 51$이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "둘레가 일정한 부채꼴의 최대 넓이와 중심각을 구하는 순수 문장제이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수 완전제곱식과 $b=l/r$ 계산만으로 완결되는 순수 대수 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부채꼴 둘레 조건을 이차함수 최대 문제로 바꾸고 중심각 $l/r=2$까지 구하는 표준 문항이다.",
    "level": "하",
    "primaryMethod": "$2r+l=28$을 $S=\\frac{1}{2}rl$에 대입해 이차함수 $-(r-7)^2+49$에서 최대 넓이 $a=49$와 중심각 $b=2$를 구한다.",
    "decisiveStep": "$r=7$에서 최댓값 $49$가 되고 그때 중심각이 $b=\\frac{l}{r}=2$임을 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "일반각과 호도법",
      "l4": "호도법"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-096은 ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "최대최소",
      "slots": {
        "given": [
          {
            "term": "부채꼴",
            "src": "stem",
            "quote": "둘레의 길이가 28인 부채꼴"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "a + b의 값은?"
          }
        ],
        "method": [
          {
            "term": "이차함수",
            "src": "solution",
            "quote": "-(r-7)^2 + 49"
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
    "solutionImage": "assets/images/25_순천여고_1학기_중간_고2_대수_유사5/q13-solution.svg",
    "solutionImageCaption": "둘레 고정에서 반지름에 따른 넓이의 상한"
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
    "content": "함수 $f(x) = \\begin{cases} |5^x - 5| & (x \\ge 0) \\\\ |5^{-x} - 5| & (x < 0) \\end{cases}$와 직선 $y = k$ ($k$는 실수)에 대하여 방정식 $f(x) = k$가 서로 다른 세 실근을 가질 때, $k$의 값은?",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$5$",
      "$4$"
    ],
    "answer": "⑤",
    "solution": "$x < 0$일 때 $-x > 0$이므로 $f(-x) = f(x)$, 즉 함수 $y = f(x)$의 그래프는 $y$축에 대하여 대칭이다.\n$x \\ge 0$에서 $y = |5^x - 5|$의 그래프는\n- $0 \\le x < 1$일 때: $y = 5 - 5^x$ (감소, $f(0) = 4$, $f(1) = 0$)\n- $x \\ge 1$일 때: $y = 5^x - 5$ (증가, $f(1) = 0$)\n따라서 $y = f(x)$의 그래프는 $y$축 위에서 $(0,\\ 4)$를 뾰족한 극댓점으로 갖고, $x = \\pm 1$에서 $x$축과 접하듯 꺾여 올라간다.\n직선 $y = k$와의 교점 개수는\n- $k < 0$: $0$개\n- $k = 0$: $2$개 ($x = \\pm 1$)\n- $0 < k < 4$: $4$개\n- $k = 4$: $3$개 ($x = 0$ 및 $|x| > 1$인 두 근)\n- $k > 4$: $2$개\n따라서 서로 다른 세 실근을 가질 때의 $k$의 값은 $4$이다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "절댓값 지수함수의 방정식 실근 개수를 묻는 순수 수식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "절댓값 지수함수 f(x)=|5^|x|-5|의 W자형 그래프와 수평선 y=4 교점 3개 작도",
      "spec": "좌표평면 위에 y축 대칭인 f(x)=|5^|x|-5|의 그래프를 그리고, y절편 (0, 4)와 x축 교점 (-1, 0), (1, 0) 및 수평선 y=4와의 교점 3개를 표시한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "우함수 대칭과 절댓값 꺾임을 결합해 수평선 $y=k$와의 교점 개수를 $k$의 구간별로 분류해야 한다.",
    "level": "중",
    "primaryMethod": "$f(-x)=f(x)$의 $y$축 대칭성과 $x\\ge 0$에서의 감소·증가 개형을 파악해 직선 $y=k$와 교점이 $3$개인 $k=f(0)=4$를 구한다.",
    "decisiveStep": "우함수 대칭과 $x=0$에서의 값 $f(0)=4$에서 $y=k$의 교점이 $3$개가 됨을 판별하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 활용",
      "l4": "그래프 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-086은 ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "given": [
          {
            "term": "지수함수",
            "src": "stem",
            "quote": "f(x)=|5^x-5| (x\\ge 0)"
          }
        ],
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
            "quote": "y축에 대하여 대칭"
          },
          {
            "term": "절댓값",
            "src": "stem",
            "quote": "|5^x - 5|"
          }
        ],
        "condition": [
          {
            "term": "원소의개수",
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
    "content": "이차방정식 $x^2 - x\\log_3 k^2 + \\log_3 k + 2 = 0$이 실근을 갖도록 하는 실수 $k$의 범위는?",
    "choices": [
      "$k \\le \\dfrac{1}{3}$ 또는 $k \\ge 9$",
      "$0 < k < \\dfrac{1}{3}$ 또는 $k > 9$",
      "$0 < k \\le \\dfrac{1}{9}$ 또는 $k \\ge 3$",
      "$0 < k \\le \\dfrac{1}{3}$ 또는 $k \\ge 9$",
      "$\\dfrac{1}{3} \\le k \\le 9$"
    ],
    "answer": "④",
    "solution": "진수 조건에 의하여 $k > 0$이다.\n$\\log_3 k^2 = 2\\log_3 k$이므로 이차방정식 $x^2 - (2\\log_3 k)x + \\log_3 k + 2 = 0$이 실근을 가지려면 판별식 $D \\ge 0$이어야 한다.\n$$\\begin{aligned}\n\\frac{D}{4} = (\\log_3 k)^2 - (\\log_3 k + 2) &\\ge 0 \\\\\n(\\log_3 k - 2)(\\log_3 k + 1) &\\ge 0\n\\end{aligned}$$\n따라서 $\\log_3 k \\le -1$ 또는 $\\log_3 k \\ge 2$이다.\n진수 조건 $k > 0$과 밑 $3 > 1$을 적용하면\n$$0 < k \\le \\frac{1}{3} \\quad\\text{또는}\\quad k \\ge 9$$\n따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그가 계수인 이차방정식의 실근 조건을 구하는 순수 수식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 $D/4\\ge 0$으로 로그이차부등식을 푸는 순수 대수 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식의 판별식과 로그부등식을 결합하며 진수 조건 $k>0$을 확인하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "진수 조건 $k>0$과 판별식 $D/4=(\\log_3 k)^2-\\log_3 k-2\\ge 0$을 연립해 $0<k\\le\\frac{1}{3}$ 또는 $k\\ge 9$를 구한다.",
    "decisiveStep": "로그부등식 해에서 진수 조건 $k>0$을 빠뜨리지 않고 $0<k\\le\\frac{1}{3}$을 적는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그부등식",
      "l4": "치환"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-092은 ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "범위",
      "slots": {
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "x^2 - x\\log_3 k^2 + \\log_3 k + 2 = 0"
          }
        ],
        "goal": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "실수 k의 범위는?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "(\\log_3 k)^2 - (\\log_3 k + 2) \\ge 0"
          },
          {
            "term": "진수조건",
            "src": "solution",
            "quote": "k > 0"
          }
        ],
        "condition": [
          {
            "term": "실수",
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
    "content": "$4 \\le n \\le 13$인 자연수 $n$에 대하여 $n^2 - 13n + 36$의 $n$제곱근 중 실수인 것의 개수를 $f(n)$이라 하자. $4 \\le n \\le 12$에서 $2f(n) = f(n+1)$을 만족시키는 모든 자연수 $n$의 값의 합은?",
    "choices": [
      "$18$",
      "$19$",
      "$21$",
      "$20$",
      "$22$"
    ],
    "answer": "④",
    "solution": "$g(n) = n^2 - 13n + 36 = (n - 4)(n - 9)$라 하자.\n$4 \\le n \\le 13$에서 $g(n)$의 부호와 $n$의 홀짝성에 따른 $f(n)$의 값은 다음과 같다.\n- $n = 4$: $g(4) = 0 \\implies f(4) = 1$\n- $n = 5, 7$: $g(n) < 0$, $n$이 홀수 $\\implies f(5) = 1$, $f(7) = 1$\n- $n = 6, 8$: $g(n) < 0$, $n$이 짝수 $\\implies f(6) = 0$, $f(8) = 0$\n- $n = 9$: $g(9) = 0 \\implies f(9) = 1$\n- $n = 10, 12$: $g(n) > 0$, $n$이 짝수 $\\implies f(10) = 2$, $f(12) = 2$\n- $n = 11, 13$: $g(n) > 0$, $n$이 홀수 $\\implies f(11) = 1$, $f(13) = 1$\n$2f(n) = f(n+1)$이 성립하려면 $f(n) = 1$이고 $f(n+1) = 2$이어야 하거나 둘 다 $0$이어야 한다. $f(n)=0$인 $n=6,8$에서는 $f(n+1)=1$이므로 둘 다 $0$인 경우는 없다.\n따라서 이를 만족하는 $n$은 $9$와 $11$이므로 그 합은 $9 + 11 = 20$이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "거듭제곱근 중 실수인 것의 개수를 부호와 홀짝성으로 세는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "각 자연수 $n$에 대한 $f(n)$ 값을 나열해 비교하는 순수 판별 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실수인 $n$제곱근의 개수가 피제곱수의 부호와 $n$의 홀짝성 두 조건에 동시에 의존함을 표로 정리해야 한다.",
    "level": "중",
    "primaryMethod": "$(n-4)(n-9)$의 부호와 $n$의 홀짝성으로 $f(n)$을 구하고 $f(n)=1, f(n+1)=2$가 되는 $n=9, 11$을 합한다.",
    "decisiveStep": "$2f(n)=f(n+1)$이 $(1, 2)$일 때만 성립함을 파악해 $n=9, 11$을 찾는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "거듭제곱근",
      "l4": "실수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-068은 ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "합",
      "slots": {
        "given": [
          {
            "term": "거듭제곱근",
            "src": "stem",
            "quote": "n^2 - 13n + 36의 n제곱근 중 실수인 것의 개수"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "모든 자연수 n의 값의 합은?"
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "g(n)의 부호와 n의 홀짝성"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "4 \\le n \\le 13인 자연수 n"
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
    "content": "두 실수 $a, b$ ($a > 1, b > 1$)가 다음 &lt;조건&gt;을 만족시킬 때, $(\\log_a 2)^2 \\times \\log_2 b = \\dfrac{p}{q}$이다. $p + q$의 값은? (단, $p, q$는 서로소인 자연수이다.)\n&lt;조건&gt;\n(가) $\\log_{\\sqrt{2}} ab = 9$  (나) $\\log_a \\sqrt{b} = \\log_{\\sqrt{b}} a$",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "③",
    "solution": "조건 (나)에서 $\\dfrac{1}{2}\\log_a b = 2\\log_b a = \\dfrac{2}{\\log_a b}$이므로\n$$(\\log_a b)^2 = 4 \\implies \\log_a b = 2 \\quad (\\because a > 1, b > 1)$$\n따라서 $b = a^2$이다.\n이를 조건 (가)에 대입하면 $\\log_{\\sqrt{2}} a^3 = 9$이므로\n$$2\\log_2 a^3 = 9 \\implies 6\\log_2 a = 9 \\implies \\log_2 a = \\frac{3}{2}$$\n또 $\\log_2 b = \\log_2 a^2 = 2\\log_2 a = 3$이다.\n따라서 구하는 값은\n$$(\\log_a 2)^2 \\times \\log_2 b = \\left(\\frac{1}{\\log_2 a}\\right)^2 \\times \\log_2 b = \\left(\\frac{2}{3}\\right)^2 \\times 3 = \\frac{4}{3}$$\n$p = 4$, $q = 3$이므로 $p + q = 7$이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 로그 조건식에서 식의 값을 구하는 순수 수식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "역수 성질과 밑변환으로 $\\log_2 a$를 구하는 순수 대수 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그의 역수 관계와 밑변환 공식을 연립해 두 미지수 관계를 한 문자로 줄이는 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "조건 (나)에서 $b=a^2$을 구해 조건 (가)에 대입하여 $\\log_2 a=\\frac{3}{2}, \\log_2 b=3$을 얻고 대입한다.",
    "decisiveStep": "$\\frac{1}{2}\\log_a b=\\frac{2}{\\log_a b}$에서 $b=a^2$을 이끌어내는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "밑의 변환"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-076은 ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "given": [
          {
            "term": "로그",
            "src": "stem",
            "quote": "\\log_{\\sqrt{2}} ab = 9, \\log_a \\sqrt{b} = \\log_{\\sqrt{b}} a"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "p + q의 값은?"
          }
        ],
        "method": [
          {
            "term": "밑변환",
            "src": "solution",
            "quote": "\\frac{1}{2}\\log_a b = \\frac{2}{\\log_a b}"
          }
        ],
        "condition": [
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
    "content": "실수 전체의 집합에서 정의된 함수 $f(x)$가 다음 조건을 만족시킨다.\n(가) $f(x) = \\begin{cases} x & (0 \\le x < 1) \\\\ -x + 2 & (1 \\le x < 2) \\end{cases}$\n(나) 모든 실수 $x$에 대하여 $f(x + 2) = f(x)$이다.\n자연수 $n$에 대하여 함수 $y = f(x)$의 그래프가 함수 $y = \\log_{2n} x$의 그래프와 만나는 점의 개수가 $43$일 때, 자연수 $n$의 값은?",
    "choices": [
      "$18$",
      "$19$",
      "$20$",
      "$21$",
      "$22$"
    ],
    "answer": "⑤",
    "solution": "$f(x)$는 주기가 $2$인 주기함수로, 각 구간 $[2m,\\ 2m+2]$ ($m$은 정수)마다 $(2m, 0)$에서 $(2m+1, 1)$까지 올라갔다가 $(2m+2, 0)$으로 내려오는 톱니 모양 그래프이다.\n한편 $y = \\log_{2n} x$ ($2n \\ge 2$)는 점 $(1,\\ 0)$과 $(2n,\\ 1)$을 지나는 증가함수이고, $x > 2n$에서는 $y > 1$이므로 $f(x)$와 만나지 않는다.\n구간 $(0,\\ 2n]$에서 교점의 개수를 세면 다음과 같다.\n- $0 < x \\le 2$: $(1, 0)$에서 출발해 $x=1$과 $x=2$ 사이에서 $1$번 만난다.\n- $[2, 4], [4, 6], \\dots, [2n-2, 2n]$의 $(n - 1)$개 구간: 각 구간마다 올라가는 선분과 $1$번, 내려가는 선분과 $1$번씩 총 $2$번 만난다. (단, 끝점 $x = 2n$에서는 $\\log_{2n}(2n) = 1$, $f(2n) = 0$이므로 만나지 않는다.)\n따라서 총 교점의 개수는\n$$1 + 2(n - 1) = 2n - 1 = 43 \\implies 2n = 44 \\implies n = 22$$\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "주기 삼각파 함수와 로그함수의 교점 개수를 구하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "주기 2 톱니함수 f(x)와 로그함수 y=log_{2n} x의 교점 개수 표본 그래프 작도",
      "spec": "0<=x<=2n 구간에서 주기 2인 톱니함수 f(x)(높이 1)와 (1,0), (2n,1)을 지나는 로그함수 y=log_{2n}(x)를 그려 구간별 교점 규칙을 시각화한다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주기 $2$인 구간별 선형함수와 로그함수의 교점을 $y=1$ 경계점 $x=2n$ 기준으로 세어야 하는 준킬러 문항이다.",
    "level": "상",
    "primaryMethod": "$y=\\log_{2n} x$가 $(1,0)$과 $(2n,1)$을 지남을 이용해 구간 $(0,2n]$에서의 교점 개수 $1+2(n-1)=43$을 세어 $n=22$를 구한다.",
    "decisiveStep": "$y=\\log_{2n} x$가 $y=1$에 도달하는 $x=2n$까지 $n-1$개의 완전한 산을 지나므로 교점이 $2n-1$개임을 도출하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 활용",
      "l4": "그래프 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-094은 ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "given": [
          {
            "term": "주기함수",
            "src": "stem",
            "quote": "f(x+2) = f(x)"
          },
          {
            "term": "로그함수",
            "src": "stem",
            "quote": "y = \\log_{2n} x"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "자연수 n의 값은?"
          }
        ],
        "method": [
          {
            "term": "교점",
            "src": "solution",
            "quote": "1 + 2(n-1) = 43"
          }
        ],
        "condition": [
          {
            "term": "원소의개수",
            "src": "stem",
            "quote": "만나는 점의 개수가 43"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/25_순천여고_1학기_중간_고2_대수_유사5/q18-solution.svg",
    "solutionImageCaption": "주기의 내려가는 한 구간과 뒤 이은 두 짝에서 교점 수 비교"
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
    "content": "두 양수 $a, b$ ($a > 1$, $0 < b < 1$)에 대하여\n$$f(x) = \\begin{cases} \\log_2(x - 2) - a & (x \\ge 4) \\\\ b^{x - 4} - a & (x < 4) \\end{cases}$$\n이다. 함수 $y = f(x)$의 그래프가 $x$축과 만나는 두 점을 각각 $\\mathrm{A}, \\mathrm{B}$라 하자. $\\overline{\\mathrm{AB}} = 5$이고 $f(10) = \\dfrac{a}{2}$일 때, $(ab)^3$의 값은?",
    "choices": [
      "$4$",
      "$2$",
      "$8$",
      "$16$",
      "$\\dfrac{1}{2}$"
    ],
    "answer": "①",
    "solution": "$10 \\ge 4$이므로 $f(10) = \\log_2(10 - 2) - a = 3 - a$이다.\n$3 - a = \\dfrac{a}{2} \\implies \\dfrac{3}{2}a = 3 \\implies a = 2$이다.\n이제 $f(x) = 0$의 두 근을 구하면\n1) $x \\ge 4$일 때: $\\log_2(x - 2) - 2 = 0 \\implies x - 2 = 4 \\implies x = 6$이므로 $\\mathrm{A}(6,\\ 0)$이다.\n2) $x < 4$일 때: $0 < b < 1$이므로 $b^{x-4} - 2 = 0$의 근은 $x < 4$에 있고, $\\overline{\\mathrm{AB}} = 5$이므로 $\\mathrm{B}(1,\\ 0)$이다.\n   대입하면 $b^{1 - 4} - 2 = 0 \\implies b^{-3} = 2 \\implies b^3 = \\dfrac{1}{2}$이다.\n따라서 $(ab)^3 = a^3 b^3 = 2^3 \\times \\dfrac{1}{2} = 4$이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "구간별 지수·로그함수의 $x$절편 사이 거리 조건을 푸는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "함숫값 대입으로 $a=2$를 구하고 두 $x$절편의 차 $6-x_{\\mathrm{B}}=5$로 $b^3$을 구하는 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "구간별로 정의된 로그·지수함수의 $x$절편을 각각 구해 두 점 사이의 거리 조건을 연결하는 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "$f(10)=3-a=a/2$에서 $a=2$를 구하고 $x\\ge 4$의 $x$절편 $6$에서 거리 $5$만큼 왼쪽인 $x=1$을 $b^{x-4}-2=0$에 대입해 $(ab)^3=4$를 구한다.",
    "decisiveStep": "$\\mathrm{A}(6,0)$과 $\\overline{\\mathrm{AB}}=5$, $x<4$ 조건에서 $\\mathrm{B}(1,0)$을 확정해 $b^{-3}=2$를 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 활용",
      "l4": "그래프 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-094은 ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "given": [
          {
            "term": "로그함수",
            "src": "stem",
            "quote": "f(x)=\\log_2(x-2)-a (x\\ge 4)"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "(ab)^3의 값은?"
          }
        ],
        "method": [
          {
            "term": "방정식",
            "src": "solution",
            "quote": "\\log_2(x-2)-2=0"
          }
        ],
        "condition": [
          {
            "term": "길이",
            "src": "stem",
            "quote": "\\overline{\\mathrm{AB}}=5, f(10)=\\frac{a}{2}"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/25_순천여고_1학기_중간_고2_대수_유사5/q19-solution.svg",
    "solutionImageCaption": "서로 다른 두 조각의 x절편 간격과 경계에서의 연결"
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
    "content": "두 상수 $a, k$ ($1 < a < 4$, $0 < k < 1$)에 대하여 직선 $y = 4$가 두 곡선 $y = 4^{x+1}$, $y = a^{x+1}$과 만나는 두 점을 각각 $\\mathrm{A}, \\mathrm{B}$라 하고, 직선 $y = k$가 두 곡선 $y = 4^{x+1}$, $y = a^{x+1}$과 만나는 두 점을 각각 $\\mathrm{C}, \\mathrm{D}$라 하자. 사각형 $\\mathrm{ADCB}$가 넓이가 $\\dfrac{15}{4}$인 평행사변형일 때, $ak$의 값은?",
    "choices": [
      "$\\dfrac{1}{2}$",
      "$\\dfrac{1}{4}$",
      "$1$",
      "$2$",
      "$4$"
    ],
    "answer": "①",
    "solution": "네 점 $\\mathrm{A}, \\mathrm{B}, \\mathrm{C}, \\mathrm{D}$의 좌표를 구하면\n$$\\mathrm{A}(0,\\ 4), \\quad \\mathrm{B}(\\log_a 4 - 1,\\ 4), \\quad \\mathrm{C}(\\log_4 k - 1,\\ k), \\quad \\mathrm{D}(\\log_a k - 1,\\ k)$$\n사각형 $\\mathrm{ADCB}$가 평행사변형이므로 대각선 $\\mathrm{AC}$와 $\\mathrm{BD}$의 중점의 $x$좌표가 서로 같다.\n$$\\begin{aligned}\n0 + (\\log_4 k - 1) &= (\\log_a 4 - 1) + (\\log_a k - 1) \\\\\n\\log_4 k + 1 &= \\log_a(4k)\n\\end{aligned}$$\n$\\log_4(4k) = \\log_a(4k)$이고 $a \\neq 4$이므로 $4k = 1$, 즉 $k = \\dfrac{1}{4}$이다.\n이제 평행사변형 $\\mathrm{ADCB}$의 밑변 $\\overline{\\mathrm{AB}} = \\log_a 4 - 1$, 높이 $h = 4 - \\dfrac{1}{4} = \\dfrac{15}{4}$이므로\n$$(\\log_a 4 - 1) \\times \\frac{15}{4} = \\frac{15}{4} \\implies \\log_a 4 - 1 = 1 \\implies \\log_a 4 = 2 \\implies a = 2$$\n따라서 $ak = 2 \\times \\dfrac{1}{4} = \\dfrac{1}{2}$이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 지수함수와 두 수평선의 교점이 이루는 평행사변형 넓이 문항이므로 글만으로 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "네 점 좌표 계산 후 대각선 중점 일치와 넓이 공식으로 완결되는 순수 대수 풀이이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행사변형의 대각선 중점 일치 성질에서 밑이 다른 두 로그 등식의 해 $4k=1$을 찾아내야 하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "네 교점 좌표를 구한 뒤 평행사변형 대각선 중점 일치로 $\\log_4(4k)=\\log_a(4k)$에서 $k=\\frac{1}{4}$을 얻고 넓이 $\\frac{15}{4}$로 $a=2$를 구한다.",
    "decisiveStep": "$\\log_4(4k)=\\log_a(4k)$에서 $a\\neq 4$이므로 진수 $4k=1$, 즉 $k=\\frac{1}{4}$이 됨을 밝히는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 활용",
      "l4": "그래프 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-086은 ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "given": [
          {
            "term": "지수함수",
            "src": "stem",
            "quote": "y=4^{x+1}, y=a^{x+1}"
          },
          {
            "term": "평행사변형",
            "src": "stem",
            "quote": "사각형 ADCB가 넓이가 \\frac{15}{4}인 평행사변형"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "ak의 값은?"
          }
        ],
        "method": [
          {
            "term": "중점",
            "src": "solution",
            "quote": "\\log_4(4k)=\\log_a(4k)"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "1 < a < 4, 0 < k < 1"
          }
        ]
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
    "questionType": "서답형",
    "score": 6,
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
    "content": "정의역이 $\\{x \\mid x \\le 2\\}$인 함수 $y = 2^{2x} - 2^{x+1} - 5$는 $x = a$일 때 최댓값 $M$을 갖고 $x = b$일 때 최솟값 $m$을 갖는다. 실수 $a, b, M, m$을 구하는 과정과 정답을 서술하시오.",
    "choices": [],
    "answer": "$a = 2, b = 0, M = 3, m = -6$",
    "solution": "$t = 2^x$라 하면 $x \\le 2$이므로 $0 < t \\le 2^2 = 4$이다.\n주어진 함수를 $t$에 대한 식으로 나타내면\n$$y = t^2 - 2t - 5 = (t - 1)^2 - 6 \\quad (0 < t \\le 4)$$\n- $t = 1$ ($2^x = 1 \\implies x = 0$)일 때 최솟값 $m = -6$을 갖는다. 따라서 $b = 0$, $m = -6$이다.\n- 구간 $(0,\\ 4]$에서 $t = 1$로부터 가장 먼 $t = 4$ ($2^x = 4 \\implies x = 2$)일 때 최댓값 $M = (4 - 1)^2 - 6 = 3$을 갖는다. 따라서 $a = 2$, $M = 3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "치환을 이용해 지수함수의 최댓값과 최솟값을 구하는 순수 수식 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$t=2^x\\in(0, 4]$ 범위에서 이차함수 완전제곱식으로 완결되는 순수 대수 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수함수를 $t=2^x$로 치환해 열린 끝 $t>0$에 유의하며 최대·최소를 구하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "$t=2^x$로 치환해 $0<t\\le 4$에서 $(t-1)^2-6$의 최솟값($t=1$)과 최댓값($t=4$)을 구해 $x$값으로 환원한다.",
    "decisiveStep": "치환 범위 $(0, 4]$에서 꼭짓점 $t=1$과 양 끝점 $t=4$의 함숫값을 비교하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 활용",
      "l4": "최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-085은 ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "최대최소",
      "slots": {
        "given": [
          {
            "term": "지수함수",
            "src": "stem",
            "quote": "y = 2^{2x} - 2^{x+1} - 5"
          }
        ],
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "실수 a, b, M, m을 구하는 과정"
          }
        ],
        "method": [
          {
            "term": "치환",
            "src": "solution",
            "quote": "t = 2^x"
          },
          {
            "term": "이차함수",
            "src": "solution",
            "quote": "(t-1)^2 - 6"
          }
        ],
        "condition": [
          {
            "term": "정의역",
            "src": "stem",
            "quote": "x \\le 2"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/25_순천여고_1학기_중간_고2_대수_유사5/q21-solution.svg",
    "solutionImageCaption": "t=0은 비고 꼭짓점과 오른쪽 끝이 실제 최솟값·최댓값"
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
    "content": "빛이 어떤 유리판을 한 장 통과할 때마다 그 밝기가 $10\\%$씩 감소한다고 한다. 밝기가 $A$인 빛이 이 유리판을 $15$장 통과했을 때 그 밝기는 처음의 몇 배가 되는지 구하는 과정과 정답을 서술하시오. (단, $\\log 3 = 0.4771$, $\\log 2.056 = 0.3130$으로 계산한다.)",
    "choices": [],
    "answer": "0.2056",
    "solution": "유리판을 한 장 통과할 때마다 밝기가 $10\\%$씩 감소하므로 통과 후 밝기는 직전의 $0.9$배가 된다.\n유리판을 $15$장 통과한 후의 밝기는 $A \\times (0.9)^{15}$이므로 구하는 배율을 $k = (0.9)^{15}$이라 하자.\n양변에 상용로그를 취하면\n$$\\begin{aligned}\n\\log k &= 15\\log 0.9 = 15\\log\\frac{9}{10} \\\\\n&= 15(2\\log 3 - 1) \\\\\n&= 15(2 \\times 0.4771 - 1) \\\\\n&= 15 \\times (-0.0458) = -0.6870 \\\\\n&= -1 + 0.3130 \\\\\n&= \\log 10^{-1} + \\log 2.056 = \\log 0.2056\n\\end{aligned}$$\n따라서 구하는 밝기는 처음의 $0.2056$배이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "빛의 감쇠 비율을 상용로그로 계산하는 실생활 서술형 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "음의 상용로그 $-0.6870$을 정수·소수 부분으로 분리하는 순수 계산 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실생활 등비 감쇠 식에 상용로그를 취한 뒤 음수 로그의 지표·가수 변환을 정확히 서술해야 한다.",
    "level": "중",
    "primaryMethod": "$k=0.9^{15}$에 상용로그를 취해 $\\log k=-0.6870=-1+0.3130=\\log 0.2056$을 계산한다.",
    "decisiveStep": "$-0.6870 = -1 + 0.3130$으로 정수 부분과 소수 부분을 분리해 진수를 복원하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "상용로그",
      "l4": "상용로그표·자릿수"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-077은 ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "given": [
          {
            "term": "상용로그",
            "src": "stem",
            "quote": "\\log 3=0.4771, \\log 2.056=0.3130"
          }
        ],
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
            "quote": "\\log k = -1 + 0.3130"
          }
        ],
        "condition": [
          {
            "term": "비율",
            "src": "stem",
            "quote": "밝기가 10\\%씩 감소"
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
    "content": "$1$이 아닌 세 양수 $a, b, c$가 $-4\\log_a b = 16\\log_b c = \\log_c a$를 만족시킨다. $b \\times c$의 값이 $300$ 이하의 자연수가 되도록 하는 모든 자연수 $a$의 값의 합을 구하는 과정과 정답을 서술하시오.",
    "choices": [],
    "answer": "2274",
    "solution": "$-4\\log_a b = 16\\log_b c = \\log_c a = k$ ($k \\neq 0$)라 하면\n$$\\log_a b = -\\frac{k}{4}, \\qquad \\log_b c = \\frac{k}{16}, \\qquad \\log_c a = k$$\n로그의 밑의 변환 공식에 의하여 $\\log_a b \\times \\log_b c \\times \\log_c a = 1$이므로\n$$\\left(-\\frac{k}{4}\\right) \\times \\left(\\frac{k}{16}\\right) \\times k = 1 \\implies -\\frac{k^3}{64} = 1 \\implies k^3 = -64$$\n$k$는 실수이므로 $k = -4$이다. 이를 대입하면\n$$\\log_a b = 1 \\implies b = a, \\qquad \\log_b c = -\\frac{1}{4} \\implies c = b^{-\\frac{1}{4}} = a^{-\\frac{1}{4}}$$\n따라서 $b \\times c = a \\cdot a^{-\\frac{1}{4}} = a^{\\frac{3}{4}}$이다.\n$a^{\\frac{3}{4}}$이 $300$ 이하의 자연수가 되려면 $a = m^4$ ($m \\ge 2$인 자연수, $\\because a \\neq 1$) 꼴이어야 하고, $m^3 \\le 300$이어야 한다.\n$2^3=8, 3^3=27, 4^3=64, 5^3=125, 6^3=216 \\le 300 < 343=7^3$이므로 가능한 $m$은 $2, 3, 4, 5, 6$이다.\n따라서 구하는 모든 자연수 $a$의 값의 합은\n$$2^4 + 3^4 + 4^4 + 5^4 + 6^4 = 16 + 81 + 256 + 625 + 1296 = 2274$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "비례식 형태의 로그 방정식에서 자연수 조건을 만족하는 $a$의 합을 구하는 순수 수식 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "연쇄 곱 항등식으로 비례상수 $k=-4$를 구해 거듭제곱 조건을 푸는 순수 대수 풀이이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "비례상수 $k$와 순환 로그 곱 항등식으로 $b,c$를 $a$로 표현한 뒤 $a^{3/4}$의 자연수 조건을 풀어야 하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "연립식 값을 $k$로 두고 $\\log_a b\\log_b c\\log_c a=1$로 $k=-4$를 구해 $bc=a^{3/4}\\le 300$인 $a=m^4$을 합한다.",
    "decisiveStep": "세 로그의 곱이 $1$임을 이용해 $k^3=-64$, 즉 $k=-4$를 구하고 $bc=a^{3/4}$을 도출하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "밑의 변환"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-076은 ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "합",
      "slots": {
        "given": [
          {
            "term": "로그",
            "src": "stem",
            "quote": "-4\\log_a b = 16\\log_b c = \\log_c a"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "모든 자연수 a의 값의 합"
          }
        ],
        "method": [
          {
            "term": "밑변환",
            "src": "solution",
            "quote": "\\log_a b \\times \\log_b c \\times \\log_c a = 1"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "b \\times c의 값이 300 이하의 자연수"
          }
        ]
      },
      "steps": []
    },
    "hold": ""
  }
];
