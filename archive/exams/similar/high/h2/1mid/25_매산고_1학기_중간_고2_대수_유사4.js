/* 25_매산고_1학기_중간_고2_대수_유사2 */
window.examTitle = "25_매산고_1학기_중간_고2_대수_유사4";
window.examDisplayTitle = "25_매산고_1학기_중간_고2_대수_유사4";
window.examMeta = {
  "stem": "25_매산고_1학기_중간_고2_대수_유사4",
  "sourceArchiveFile": "original/high/h2/1mid/25_매산고_1학기_중간_고2_대수.js",
  "examFolder": "1mid",
  "grade": "고2",
  "subject": "대수",
  "curriculum": "2022",
  "questionCount": 21,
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
    "score": 4,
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
    "content": "어떤 부채꼴의 호의 길이가 $3\\pi$이고 넓이가 $15\\pi$일 때, 반지름의 길이는?",
    "choices": [
      "$4$",
      "$6$",
      "$8$",
      "$10$",
      "$12$"
    ],
    "answer": "④",
    "solution": "부채꼴의 반지름의 길이를 $r$, 호의 길이를 $l = 3\\pi$, 넓이를 $S = 15\\pi$라 하면 $$S = \\frac{1}{2}rl \\implies 15\\pi = \\frac{1}{2} \\cdot r \\cdot 3\\pi \\implies r = 10$$ 따라서 정답은 ④이다.",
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
    "difficultyReason": "부채꼴의 호의 길이와 넓이 공식을 직접 적용하는 1단계 계산 문항이다.",
    "level": "하",
    "primaryMethod": "부채꼴의 넓이 공식 $S=\\frac{1}{2}rl$에 $l=3\\pi, S=15\\pi$를 대입해 반지름 $r$을 구한다.",
    "decisiveStep": "$15\\pi=\\frac{1}{2}r(3\\pi)$에서 $r=10$을 바로 얻는다.",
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
            "term": "길이",
            "src": "stem",
            "quote": "반지름의 길이는?"
          }
        ],
        "method": [
          {
            "term": "부채꼴",
            "src": "solution",
            "quote": "S=\\frac{1}{2}rl"
          }
        ],
        "given": [
          {
            "term": "호",
            "src": "stem",
            "quote": "호의 길이가 3\\pi"
          },
          {
            "term": "넓이",
            "src": "stem",
            "quote": "넓이가 15\\pi"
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
    "content": "$-64$의 세제곱근 중에서 실수인 것을 $a$, $256$의 네제곱근 중에서 음의 실수인 것을 $b$라 할 때, $ab$의 값은?",
    "choices": [
      "$4$",
      "$8$",
      "$12$",
      "$16$",
      "$20$"
    ],
    "answer": "④",
    "solution": "$-64$의 세제곱근 중 실수인 것은 $\\sqrt[3]{-64} = -4$이므로 $a = -4$이다. $256$의 네제곱근 중 음의 실수인 것은 $-\\sqrt[4]{256} = -4$이므로 $b = -4$이다. 따라서 $ab = (-4) \\times (-4) = 16$이므로 정답은 ④이다.",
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
    "difficultyReason": "실수인 $n$제곱근의 부호와 값을 구하는 기본 정의 문항이다.",
    "level": "하",
    "primaryMethod": "홀수제곱근과 짝수제곱근 중 음의 실수인 것을 각각 구해 곱 $ab$를 계산한다.",
    "decisiveStep": "$a=-4, b=-4$를 부호 실수 없이 구해 $ab=16$을 얻는다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "거듭제곱근",
      "l4": "n제곱근"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-067은 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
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
            "term": "거듭제곱근",
            "src": "solution",
            "quote": "a=-4, b=-4"
          }
        ],
        "given": [
          {
            "term": "거듭제곱근",
            "src": "stem",
            "quote": "-64의 세제곱근, 256의 네제곱근"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수인 것, 음의 실수인 것"
          }
        ]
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
    "score": 4.2,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "대수",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_EQUATION",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_EQUATION",
    "category": "삼각함수",
    "tags": [
      "H22-A-04",
      "H22-A-04-TRIGONOMETRIC_EQUATION",
      "H22-A-04-TRIGONOMETRIC_EQUATION"
    ],
    "content": "$0 \\le x < 2\\pi$일 때, 방정식 $\\cos x = -\\dfrac{\\sqrt{3}}{2}$의 모든 근의 합은?",
    "choices": [
      "$2\\pi$",
      "$\\dfrac{5}{2}\\pi$",
      "$3\\pi$",
      "$\\dfrac{7}{2}\\pi$",
      "$4\\pi$"
    ],
    "answer": "①",
    "solution": "$0 \\le x < 2\\pi$에서 방정식 $\\cos x = -\\dfrac{\\sqrt{3}}{2}$의 두 근은 $$x = \\frac{5}{6}\\pi,\\qquad x = \\frac{7}{6}\\pi$$ 이므로 모든 근의 합은 $\\dfrac{5}{6}\\pi + \\dfrac{7}{6}\\pi = 2\\pi$이다. 따라서 정답은 ①이다.",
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
    "difficultyReason": "기본 삼각방정식의 두 근을 구해 더하는 1단계 문항이다.",
    "level": "하",
    "primaryMethod": "$[0, 2\\pi)$에서 $\\cos x=-\\frac{\\sqrt{3}}{2}$의 두 근을 구하거나 직선 $x=\\pi$ 대칭성을 이용해 합을 구한다.",
    "decisiveStep": "두 근 $\\frac{5}{6}\\pi, \\frac{7}{6}\\pi$의 합이 $2\\pi$임을 바로 구한다.",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각방정식·부등식",
      "l4": "그래프를 이용한 해"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-101은 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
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
            "quote": "모든 근의 합은?"
          }
        ],
        "method": [
          {
            "term": "삼각방정식",
            "src": "solution",
            "quote": "x=\\frac{5}{6}\\pi, \\frac{7}{6}\\pi"
          }
        ],
        "given": [
          {
            "term": "삼각방정식",
            "src": "stem",
            "quote": "\\cos x=-\\frac{\\sqrt{3}}{2}"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "0\\le x<2\\pi"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/25_매산고_1학기_중간_고2_대수_유사4/q03-solution.svg",
    "solutionImageCaption": "코사인 그래프가 높이 −√3/2의 수평선과 만나는 두 점의 x좌표를 나타낸다."
  },
  {
    "id": 4,
    "sourceQid": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "questionType": "객관식",
    "score": 4.3,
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
    "content": "양수 $N = a \\times 10^n$ ($n$은 정수, $1 \\le a < 10$)에 대하여 $\\log N = 4.5391$일 때, $a + n$의 값은? (단, $\\log 3.46 = 0.5391$로 계산한다.)",
    "choices": [
      "$4.46$",
      "$5.46$",
      "$6.46$",
      "$6.54$",
      "$7.46$"
    ],
    "answer": "⑤",
    "solution": "$\\begin{aligned} \\log N &= 4 + 0.5391 \\ &= \\log 10^4 + \\log 3.46 = \\log(3.46 \\times 10^4) \\end{aligned}$ 따라서 $a = 3.46$, $n = 4$이므로 $a + n = 3.46 + 4 = 7.46$이다. 따라서 정답은 ⑤이다.",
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
    "difficultyReason": "상용로그의 정수부분과 소수부분 의미를 직접 적용하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "상용로그 $\\log N=4.5391$을 정수부분 $4$와 소수부분 $0.5391$로 나누어 $n=4, a=3.46$을 구한다.",
    "decisiveStep": "$0.5391=\\log 3.46$에서 $a=3.46, n=4$를 분리해 더한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "상용로그",
      "l4": "상용로그표·자릿수"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-077은 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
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
            "quote": "a+n의 값은?"
          }
        ],
        "method": [
          {
            "term": "상용로그",
            "src": "solution",
            "quote": "4+0.5391=\\log(3.46\\times 10^4)"
          }
        ],
        "given": [
          {
            "term": "상용로그",
            "src": "stem",
            "quote": "\\log N=4.5391, \\log 3.46=0.5391"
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
            "quote": "1\\le a<10"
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
    "score": 4.3,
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
    "content": "직선 $\\sqrt{3}\\,x + y - 2 = 0$이 $x$축의 양의 방향과 이루는 각의 크기를 $\\theta$라 할 때, $\\cos\\theta - \\tan\\theta\\sin\\theta$의 값은? (단, $0 < \\theta < \\pi$)",
    "choices": [
      "$1$",
      "$\\dfrac{1}{2}$",
      "$0$",
      "$-\\dfrac{1}{2}$",
      "$-1$"
    ],
    "answer": "①",
    "solution": "직선 $y = -\\sqrt{3}\\,x + 2$의 기울기가 $-\\sqrt{3}$이므로 $\\tan\\theta = -\\sqrt{3}$이다. $0 < \\theta < \\pi$이므로 $\\theta = \\dfrac{2}{3}\\pi$이고, $$\\cos\\frac{2}{3}\\pi = -\\frac{1}{2},\\qquad \\sin\\frac{2}{3}\\pi = \\frac{\\sqrt{3}}{2}$$ 따라서 $$\\cos\\theta - \\tan\\theta\\sin\\theta = -\\frac{1}{2} - (-\\sqrt{3})\\left(\\frac{\\sqrt{3}}{2}\\right) = -\\frac{1}{2} + \\frac{3}{2} = 1$$ 이므로 정답은 ①이다.",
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
    "difficultyReason": "직선의 기울기와 $\\tan\\theta$의 연결 및 둔각 삼각함수 값 계산을 결합한 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "직선의 기울기 $-\\sqrt{3}$으로부터 $\\theta=\\frac{2}{3}\\pi$를 구해 $\\cos\\theta-\\tan\\theta\\sin\\theta$ 값을 계산한다.",
    "decisiveStep": "$\\tan\\theta=-\\sqrt{3}$ ($0<\\theta<\\pi$)에서 제2사분면 각 $\\frac{2}{3}\\pi$를 정해 대입한다.",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 뜻",
      "l4": "삼각함수 값"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-098은 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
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
            "quote": "\\cos\\theta-\\tan\\theta\\sin\\theta의 값은?"
          }
        ],
        "method": [
          {
            "term": "삼각함수",
            "src": "solution",
            "quote": "\\tan\\theta=-\\sqrt{3} \\implies \\theta=\\frac{2}{3}\\pi"
          }
        ],
        "given": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "\\sqrt{3}x+y-2=0"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "0<\\theta<\\pi"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/25_매산고_1학기_중간_고2_대수_유사4/q05-solution.svg",
    "solutionImageCaption": "직선이 x축과 만나는 점에서 양의 x축 방향과 왼쪽 위로 향하는 반직선 사이의 각은 2π/3이다."
  },
  {
    "id": 6,
    "sourceQid": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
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
    "category": "지수",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "$x > 1$이고 $x + x^{-1} = \\sqrt{13}$일 때, $x^3 - x^{-3}$의 값은?",
    "choices": [
      "$27$",
      "$30$",
      "$36$",
      "$42$",
      "$45$"
    ],
    "answer": "③",
    "solution": "$x > 1$이므로 $x - x^{-1} > 0$이다. $\\begin{aligned} (x - x^{-1})^2 &= (x + x^{-1})^2 - 4 = 13 - 4 = 9 \\ \\implies x - x^{-1} &= 3 \\end{aligned}$ 따라서 $$\\begin{aligned} x^3 - x^{-3} &= (x - x^{-1})^3 + 3(x - x^{-1}) \\ &= 3^3 + 3\\times 3 = 27 + 9 = 36 \\end{aligned}$$ 이므로 정답은 ③이다.",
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
    "difficultyReason": "음수 지수식의 합·차 곱셈공식 변형을 2단계로 적용하는 문항이다.",
    "level": "중",
    "primaryMethod": "$(x-x^{-1})^2=(x+x^{-1})^2-4$로 차를 구한 뒤 $x>1$ 부호 조건으로 양수를 택해 세제곱 공식을 적용한다.",
    "decisiveStep": "$x-x^{-1}=3$을 구해 $3^3+3(3)=36$을 계산한다.",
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
            "quote": "x^3-x^{-3}의 값은?"
          }
        ],
        "method": [
          {
            "term": "지수법칙",
            "src": "solution",
            "quote": "(x-x^{-1})^2=9"
          },
          {
            "term": "지수",
            "src": "solution",
            "quote": "x^3-x^{-3}=(x-x^{-1})^3+3(x-x^{-1})"
          }
        ],
        "given": [
          {
            "term": "지수",
            "src": "stem",
            "quote": "x+x^{-1}=\\sqrt{13}"
          }
        ],
        "condition": [
          {
            "term": "부등식",
            "src": "stem",
            "quote": "x>1"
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
    "score": 4.5,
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
    "content": "다음 중 함수 $f(x) = 2\\log_5 x$에 대한 설명으로 옳은 것은?",
    "choices": [
      "정의역은 실수 전체의 집합이다.",
      "$x_1 > x_2$이면 $f(x_1) < f(x_2)$이다.",
      "함수 $y = f(x)$의 역함수는 $y = (\\sqrt{5})^x$이다.",
      "함수 $y = f(x)$는 점 $(1,\\ 2)$를 지난다.",
      "함수 $y = f(x)$의 그래프는 함수 $y = \\log_5 x^2$의 그래프와 같다."
    ],
    "answer": "③",
    "solution": "$\\begin{aligned} \\text{① } & \\text{진수 조건 }x>0\\text{이므로 정의역은 양의 실수 전체의 집합이다. (거짓)} \\ \\text{② } & \\text{밑 }5>1\\text{이므로 증가함수이다. }x_1>x_2\\implies f(x_1)>f(x_2)\\text{ (거짓)} \\ \\text{③ } & y = 2\\log_5 x \\iff \\log_5 x = \\frac{y}{2} \\iff x = 5^{\\frac{y}{2}} = (\\sqrt{5})^y \\text{이므로 역함수는 }y=(\\sqrt{5})^x\\text{이다. (참)} \\ \\text{④ } & f(1) = 2\\log_5 1 = 0 \\neq 2\\text{ (거짓)} \\ \\text{⑤ } & y = \\log_5 x^2\\text{은 정의역이 }x\\neq 0\\text{이므로 }x>0\\text{인 }f(x)\\text{와 다르다. (거짓)} \\end{aligned}$ 따라서 옳은 것은 ③이다.",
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
    "difficultyReason": "로그함수의 기본 성질과 $\\log_5 x^2$의 정의역 함정을 함께 묻는 개념 판별 문항이다.",
    "level": "중",
    "primaryMethod": "로그함수 $f(x)=2\\log_5 x$의 정의역·단조성·정점·역함수·$\\log_5 x^2$와의 정의역 차이를 판별한다.",
    "decisiveStep": "$y=2\\log_5 x=\\log_{\\sqrt{5}}x$의 역함수가 $y=(\\sqrt{5})^x$임을 구해 ③이 참임을 확인한다.",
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
      "format": "판별형",
      "slots": {
        "goal": [
          {
            "term": "성질",
            "src": "stem",
            "quote": "옳은 것은?"
          }
        ],
        "method": [
          {
            "term": "역함수",
            "src": "solution",
            "quote": "y=(\\sqrt{5})^x"
          },
          {
            "term": "로그함수",
            "src": "solution",
            "quote": "정의역 x>0"
          }
        ],
        "given": [
          {
            "term": "로그함수",
            "src": "stem",
            "quote": "f(x)=2\\log_5 x"
          }
        ],
        "condition": []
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
    "score": 4.6,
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
    "content": "모든 실수 $x$에 대하여 $\\log_{a-3}\\bigl((a-3)x^2 - 2(a-3)x + 3\\bigr)$이 정의되기 위한 자연수 $a$의 값은?",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$6$",
      "$5$"
    ],
    "answer": "⑤",
    "solution": "밑 조건에 의하여 $a - 3 > 0$, $a - 3 \\neq 1$, 즉 $a > 3$이고 $a \\neq 4$이다. 진수 조건에 의하여 모든 실수 $x$에 대하여 $(a-3)x^2 - 2(a-3)x + 3 > 0$이어야 한다. $a - 3 > 0$이므로 이차부등식의 판별식 $D < 0$이어야 한다. $$\\frac{D}{4} = (a-3)^2 - 3(a-3) = (a-3)(a-6) < 0 \\implies 3 < a < 6$$ $3 < a < 6$이고 $a \\neq 4$인 자연수 $a$는 $5$뿐이다. 따라서 정답은 ⑤이다.",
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
    "difficultyReason": "로그 정의 조건과 이차절대부등식 판별식을 결합한 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "로그의 밑 조건($a-3>0, a-3\\ne 1$)과 모든 실수 $x$에 대한 이차식 양수 조건($D<0$)을 연립한다.",
    "decisiveStep": "$(a-3)(a-6)<0$에서 $3<a<6$을 구하고 밑 $1$ 제외 조건 $a\\ne 4$로 자연수 $a=5$를 확정한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 뜻",
      "l4": "밑과 진수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-074은 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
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
            "quote": "자연수 a의 값은?"
          }
        ],
        "method": [
          {
            "term": "로그",
            "src": "solution",
            "quote": "밑 조건, 진수 조건"
          },
          {
            "term": "판별식",
            "src": "solution",
            "quote": "\\frac{D}{4}<0"
          }
        ],
        "given": [
          {
            "term": "로그",
            "src": "stem",
            "quote": "\\log_{a-3}\\{(a-3)x^2-2(a-3)x+3\\}"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "모든 실수 x"
          },
          {
            "term": "자연수",
            "src": "stem",
            "quote": "자연수 a"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/25_매산고_1학기_중간_고2_대수_유사4/q08-solution.svg",
    "solutionImageCaption": "진수의 이차식은 a=5일 때 꼭짓점이 x축 위에 있고 a=6일 때 x축에 닿아, 엄격한 양수 조건을 구분할 수 있다."
  },
  {
    "id": 9,
    "sourceQid": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "questionType": "객관식",
    "score": 4.6,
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
    "content": "진앙에서 $100\\text{ km}$ 떨어진 지점에서 지진계로 측정한 지진파의 최대 진폭이 $A\\ \\mu\\text{m}$일 때 지진의 규모 $M$은 $M = \\log A$이고, 규모가 $M$인 지진의 에너지 $E$는 $\\log E = 11.8 + 1.5M$을 만족시킨다고 한다. 지진의 규모가 $2$만큼 증가할 때, 지진의 최대 진폭과 지진의 에너지는 각각 몇 배가 되는가?",
    "choices": [
      "$10$배, $100$배",
      "$100$배, $1000$배",
      "$100$배, $320$배",
      "$20$배, $1000$배",
      "$1000$배, $10000$배"
    ],
    "answer": "②",
    "solution": "규모가 $M$에서 $M+2$로 $2$만큼 증가할 때의 최대 진폭을 각각 $A_1, A_2$, 에너지를 각각 $E_1, E_2$라 하면 $\\begin{aligned} \\log A_2 - \\log A_1 &= (M+2) - M = 2 \\implies \\frac{A_2}{A_1} = 10^2 = 100 \\ \\log E_2 - \\log E_1 &= 1.5(M+2) - 1.5M = 3 \\implies \\frac{E_2}{E_1} = 10^3 = 1000 \\end{aligned}$ 따라서 최대 진폭은 $100$배, 에너지는 $1000$배가 되므로 정답은 ②이다.",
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
    "difficultyReason": "실생활 상용로그 식에서 변수의 차이를 비율로 환산하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "두 상태의 규모 차이 $M_2-M_1=2$를 상용로그의 차 $\\log(A_2/A_1)$과 $\\log(E_2/E_1)$에 대입해 비율을 구한다.",
    "decisiveStep": "$\\log(A_2/A_1)=2\\implies 100$배, $\\log(E_2/E_1)=3\\implies 1000$배를 각각 구한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "상용로그",
      "l4": "상용로그표·자릿수"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-077은 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "비율",
            "src": "stem",
            "quote": "각각 몇 배가 되는가?"
          }
        ],
        "method": [
          {
            "term": "상용로그",
            "src": "solution",
            "quote": "\\log(A_2/A_1)=2, \\log(E_2/E_1)=3"
          }
        ],
        "given": [
          {
            "term": "상용로그",
            "src": "stem",
            "quote": "M=\\log A, \\log E=11.8+1.5M"
          }
        ],
        "condition": [
          {
            "term": "조건",
            "src": "stem",
            "quote": "규모가 2만큼 증가"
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
    "score": 4.8,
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
    "content": "$a = \\left(1 + \\dfrac{1}{5}\\right)\\left(1 + \\dfrac{1}{5^2}\\right)\\left(1 + \\dfrac{1}{5^4}\\right)$일 때, $\\log_5(5 - 4a)$의 값은?",
    "choices": [
      "$-8$",
      "$-7$",
      "$-6$",
      "$-5$",
      "$-4$"
    ],
    "answer": "②",
    "solution": "$a$의 양변에 $1 - \\dfrac{1}{5} = \\dfrac{4}{5}$를 곱하고 합차 공식을 연속으로 적용하면 $\\begin{aligned} \\frac{4}{5}a &= \\left(1 - \\frac{1}{5}\\right)\\left(1 + \\frac{1}{5}\\right)\\left(1 + \\frac{1}{5^2}\\right)\\left(1 + \\frac{1}{5^4}\\right) \\ &= \\left(1 - \\frac{1}{5^2}\\right)\\left(1 + \\frac{1}{5^2}\\right)\\left(1 + \\frac{1}{5^4}\\right) \\ &= \\left(1 - \\frac{1}{5^4}\\right)\\left(1 + \\frac{1}{5^4}\\right) = 1 - \\frac{1}{5^8} \\end{aligned}$ 양변에 $5$를 곱하면 $4a = 5 - 5^{-7}$이므로 $5 - 4a = 5^{-7}$이다. 따라서 $\\log_5(5 - 4a) = \\log_5 5^{-7} = -7$이므로 정답은 ②이다.",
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
    "difficultyReason": "합차 공식의 연쇄 전개로 $4a$를 단순화한 뒤 지수 로그 정의를 적용하는 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "양변에 $(1-\\frac{1}{5})$을 곱해 합차 공식을 연쇄 적용한 뒤 $5-4a=5^{-7}$ 꼴을 만들어 로그 값을 구한다.",
    "decisiveStep": "$\\frac{4}{5}a=1-5^{-8}$에서 $5-4a=5^{-7}$을 도출해 $\\log_5(5^{-7})=-7$을 구한다.",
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
            "term": "값",
            "src": "stem",
            "quote": "\\log_5(5-4a)의 값은?"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "(1-\\frac{1}{5})a=1-\\frac{1}{5^8}"
          }
        ],
        "given": [
          {
            "term": "로그",
            "src": "stem",
            "quote": "\\log_5(5-4a)"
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
    "score": 5.1,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "대수",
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
    "content": "함수 $y=a\\sin(bx+c)+d$의 최댓값은 $5$, 최솟값은 $-3$이며, 서로 이웃한 두 최댓점의 $x$좌표는 $\\dfrac{\\pi}{3}$과 $\\pi$이다. $\\dfrac{abcd}{2\\pi}$의 값은? (단, $a>0$, $b>0$, $\\pi<c<2\\pi$)",
    "choices": [
      "$3$",
      "$5$",
      "$7$",
      "$9$",
      "$11$"
    ],
    "answer": "④",
    "solution": "그래프에서 최댓값이 $5$, 최솟값이 $-3$이고 $a > 0$이므로 $$a = \\frac{5 - (-3)}{2} = 4,\\qquad d = \\frac{5 + (-3)}{2} = 1$$ 인접한 두 최댓점의 $x$좌표가 $\\dfrac{\\pi}{3}$, $\\pi$이므로 주기 $T$는 $$T = \\pi - \\frac{\\pi}{3} = \\frac{2\\pi}{3} \\implies \\frac{2\\pi}{b} = \\frac{2\\pi}{3} \\implies b = 3$$ 함수식 $y = 4\\sin(3x + c) + 1$이 $x = \\dfrac{\\pi}{3}$에서 최댓값 $5$를 가지므로 $$\\sin(\\pi + c) = 1 \\implies \\pi + c = \\frac{\\pi}{2} + 2m\\pi\\ (m \\in \\mathbb{Z})$$ $$c = -\\frac{\\pi}{2} + 2m\\pi$$ $\\pi < c < 2\\pi$이므로 $m = 1$일 때 $c = \\dfrac{3\\pi}{2}$이다. 따라서 $\\dfrac{abcd}{2\\pi} = \\dfrac{4 \\times 3 \\times \\frac{3\\pi}{2} \\times 1}{2\\pi} = 9$이므로 정답은 ④이다.",
    "questionPlan": {
      "status": "UNSUPPORTED",
      "reason": "함수 y=4sin(3x+3pi/2)+1의 최댓값 5, 최솟값 -3 및 인접한 두 최댓점 x=pi/3, x=pi가 표시된 그래프가 필요함",
      "target": "최댓값이 5이고 최솟값이 -3이며 인접한 두 최댓점의 x좌표가 pi/3과 pi인 y=a sin(bx+c)+d의 사인 그래프"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "그래프에서 읽은 극값과 주기, 대입만으로 완결됨"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사인 함수 그래프의 진폭·중심선·주기·위상을 역추적해 네 상수의 곱을 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "그래프의 최댓값·최솟값에서 $a, d$를, 인접 두 최댓점 간격으로 주기 $b$를 구한 뒤 대입과 범위로 $c$를 확정한다.",
    "decisiveStep": "$x=\\frac{\\pi}{3}$에서 $\\sin(\\pi+c)=1$과 $\\pi<c<2\\pi$로 $c=\\frac{3\\pi}{2}$를 결정한다.",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "그래프 변환",
      "l4": "평행이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-106은 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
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
            "quote": "\\frac{abcd}{2\\pi}의 값은?"
          }
        ],
        "method": [
          {
            "term": "주기",
            "src": "solution",
            "quote": "T=\\frac{2\\pi}{3}"
          },
          {
            "term": "최댓값",
            "src": "solution",
            "quote": "a=4, d=1"
          }
        ],
        "given": [
          {
            "term": "삼각함수",
            "src": "stem",
            "quote": "y=a\\sin(bx+c)+d"
          }
        ],
        "condition": [
          {
            "term": "부등식",
            "src": "stem",
            "quote": "a>0, b>0, \\pi<c<2\\pi"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "image": "assets/images/25_매산고_1학기_중간_고2_대수_유사4/q11-problem.svg",
    "imageAlt": "높이 5와 −3 사이의 사인형 곡선이며, 잇따른 두 최댓점의 가로좌표를 π/3과 π로 표시한다.",
    "solutionImage": "assets/images/25_매산고_1학기_중간_고2_대수_유사4/q11-solution.svg",
    "solutionImageCaption": "중심선 높이 1에서 최댓값까지의 높이 차는 4이고, 연속한 최댓점의 가로 간격은 2π/3이다."
  },
  {
    "id": 12,
    "sourceQid": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "questionType": "객관식",
    "score": 5.3,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "대수",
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
    "content": "실수 $a$에 대하여 함수 $f(t) = \\cos^2 t + 2a\\sin t$ ($0 \\le t \\le 2\\pi$)의 최댓값을 $M(a)$라 할 때, $M(-4) + M(0) + M(5)$의 값은?",
    "choices": [
      "$15$",
      "$17$",
      "$19$",
      "$21$",
      "$23$"
    ],
    "answer": "③",
    "solution": "$s = \\sin t$라 하면 $0 \\le t \\le 2\\pi$에서 $-1 \\le s \\le 1$이고 $\\cos^2 t = 1 - s^2$이므로 $$f(t) = 1 - s^2 + 2as = -(s - a)^2 + a^2 + 1$$ $-1 \\le s \\le 1$에서 이 이차함수의 최댓값 $M(a)$는 다음과 같다.\n\n\n* $a \\le -1$일 때: $s = -1$에서 $M(a) = 1 - 1 - 2a = -2a$\n* $-1 < a < 1$일 때: $s = a$에서 $M(a) = a^2 + 1$\n* $a \\ge 1$일 때: $s = 1$에서 $M(a) = 1 - 1 + 2a = 2a$ 따라서 $M(-4) = 8$, $M(0) = 1$, $M(5) = 10$이므로 $$M(-4) + M(0) + M(5) = 8 + 1 + 10 = 19$$ 이므로 정답은 ③이다.",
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
    "difficultyReason": "삼각함수를 이차함수로 치환한 뒤 매개변수 축의 위치에 따라 최댓값 함수를 구간 정의하는 문항이다.",
    "level": "상",
    "primaryMethod": "$s=\\sin t\\in[-1,1]$로 치환해 축 $s=a$의 위치에 따라 최댓값 함수 $M(a)$를 구간별로 정의한다.",
    "decisiveStep": "$a\\le -1$이면 $-2a$, $|a|<1$이면 $a^2+1$, $a\\ge 1$이면 $2a$임을 분류해 세 값을 합산한다.",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "그래프 활용",
      "l4": "최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-108은 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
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
            "quote": "M(-4)+M(0)+M(5)의 값은?"
          }
        ],
        "method": [
          {
            "term": "치환",
            "src": "solution",
            "quote": "s=\\sin t\\in[-1,1]"
          },
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "a\\le -1, |a|<1, a\\ge 1"
          }
        ],
        "given": [
          {
            "term": "삼각함수",
            "src": "stem",
            "quote": "f(t)=\\cos^2 t+2a\\sin t"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "0\\le t\\le 2\\pi"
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
    "score": 5.4,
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
    "content": "방정식 $4^x + a \\cdot 2^x + 5 = 0$이 실근을 갖지 않도록 하는 정수 $a$의 최솟값은?",
    "choices": [
      "$-4$",
      "$-3$",
      "$-2$",
      "$-1$",
      "$0$"
    ],
    "answer": "①",
    "solution": "$t = 2^x$ ($t > 0$)이라 치환하면 주어진 방정식은 $$t^2 + at + 5 = 0$$ 이 방정식이 양의 실근을 갖지 않아야 한다.\n\n\n1. 실근 자체가 없는 경우: 판별식 $D = a^2 - 20 < 0 \\implies -2\\sqrt{5} < a < 2\\sqrt{5}$\n2. 실근을 갖더라도 모두 $0$ 이하인 경우 ($D \\ge 0$): 두 근의 곱이 $5 > 0$이므로 두 근의 합 $-a \\le 0 \\implies a \\ge 0$ 1), 2)에 의하여 $a > -2\\sqrt{5}$이다. $4 < 2\\sqrt{5} = \\sqrt{20} < 5$이므로 $-5 < -2\\sqrt{5} < -4$이다. 따라서 정수 $a$의 최솟값은 $-4$이므로 정답은 ①이다.",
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
    "difficultyReason": "지수방정식이 실근을 갖지 않을 조건을 이차방정식 근의 부호 분리로 푸는 4단계 문항이다.",
    "level": "상",
    "primaryMethod": "$t=2^x>0$으로 치환한 이차방정식이 양의 실근을 갖지 않을 조건을 허근($D<0$)과 두 근 음수($D\\ge 0$)로 나눈다.",
    "decisiveStep": "두 근의 곱 $5>0$ 덕분에 $D<0$ 또는 $a\\ge 0$을 합쳐 $a>-\\sqrt{20}$을 얻고 정수 최솟값 $-4$를 구한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수방정식",
      "l4": "치환"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-082은 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "정수 a의 최솟값은?"
          }
        ],
        "method": [
          {
            "term": "치환",
            "src": "solution",
            "quote": "t=2^x>0"
          },
          {
            "term": "판별식",
            "src": "solution",
            "quote": "D=a^2-20<0"
          }
        ],
        "given": [
          {
            "term": "지수방정식",
            "src": "stem",
            "quote": "4^x+a\\cdot 2^x+5=0"
          }
        ],
        "condition": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "실근을 갖지 않도록"
          },
          {
            "term": "정수",
            "src": "stem",
            "quote": "정수 a"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/25_매산고_1학기_중간_고2_대수_유사4/q13-solution.svg",
    "solutionImageCaption": "t>0에서 a=−5인 포물선은 x축과 두 번 만나고 a=−4인 포물선은 x축에 닿지 않는다."
  },
  {
    "id": 14,
    "sourceQid": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "questionType": "객관식",
    "score": 5.4,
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
    "content": "$n \\ge 2$인 자연수 $n$에 대하여 함수 $f(x) = 4^x - n$의 그래프가 $y = f^{-1}(x)$의 그래프와 만나는 두 점의 $x$좌표 중 큰 값을 $g(n)$이라 하자. $k \\le g(n) < k+1$을 만족시키는 자연수 $k$를 $h(n)$이라 할 때, $h(n) < h(n+1)$을 만족시키는 $100$ 이하의 자연수 $n$의 값 중 최댓값은?",
    "choices": [
      "$58$",
      "$59$",
      "$61$",
      "$62$",
      "$60$"
    ],
    "answer": "⑤",
    "solution": "$f(x) = 4^x - n$은 증가함수이므로 $y = f(x)$와 $y = f^{-1}(x)$의 교점은 직선 $y = x$ 위에 있다. 따라서 $g(n)$은 방정식 $4^x - n = x$, 즉 $4^x = x + n$의 두 실근 중 큰 값이다. $x > 0$에서 $y = 4^x$은 아래로 볼록하며 증가하므로 큰 근 $g(n)$은 $n$이 커질수록 증가한다. 자연수 $k$에 대하여 $g(n) = k$가 되는 경계값은 $n = 4^k - k$이다.\n\n\n* $k = 1$: $n = 4^1 - 1 = 3$\n* $k = 2$: $n = 4^2 - 2 = 14$\n* $k = 3$: $n = 4^3 - 3 = 61$\n* $k = 4$: $n = 4^4 - 4 = 252$ 즉, $n = 60$일 때 $4^3 = 64 > 3 + 60 = 63$이므로 $2 < g(60) < 3$, 즉 $h(60) = 2$이다. $n = 61$일 때 $g(61) = 3$이므로 $h(61) = 3$이다. $61 \\le n \\le 100$에서는 $3 \\le g(n) < 4$이므로 $h(n) = 3$으로 일정하다. 따라서 $h(n) < h(n+1)$을 만족시키는 $100$ 이하의 자연수 $n$의 최댓값은 $60$이다. 따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수함수 y=4^x-n과 그 역함수 그래프의 교점 x좌표의 정수 부분을 판별하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "증가 지수함수 y=4^x-n과 직선 y=x의 두 교점 및 y=4^x-n과의 부호 판정 작도 지원",
      "spec": "좌표축 위에 직선 y=x와 증가하는 지수곡선 y=4^x-n이 두 점에서 만나는 모습을 그리고 큰 교점의 x좌표 g(n)의 위치를 표시한다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "초월방정식 $4^x=x+n$의 근을 풀지 않고 정수 경계값 $4^k-k$를 역추적해 도약점을 찾는 최고난도 문항이다.",
    "level": "상",
    "primaryMethod": "증가함수와 역함수의 교점이 $y=x$ 위에 있음을 이용해 $4^x=x+n$의 큰 근 $g(n)$의 정수부분 경계 $n=4^k-k$를 찾는다.",
    "decisiveStep": "$k=3$ 경계인 $n=4^3-3=61$에서 $h(60)=2<h(61)=3$으로 도약함을 찾아 최댓값 $60$을 확정한다.",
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
            "term": "최댓값",
            "src": "stem",
            "quote": "100 이하의 자연수 n의 값 중 최댓값은?"
          }
        ],
        "method": [
          {
            "term": "역함수",
            "src": "solution",
            "quote": "y=x 위의 교점"
          },
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "n=4^k-k"
          }
        ],
        "given": [
          {
            "term": "지수함수",
            "src": "stem",
            "quote": "f(x)=4^x-n"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "n\\ge 2, n\\le 100"
          },
          {
            "term": "부등식",
            "src": "stem",
            "quote": "h(n)<h(n+1)"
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
    "questionType": "서답형",
    "score": 2,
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
    "content": "$\\log 2 = a$, $\\log 3 = b$일 때, 다음을 $a$와 $b$에 대한 식으로 나타내시오. (1) $\\log_3 5$",
    "choices": [],
    "answer": "$\\dfrac{1-a}{b}$",
    "solution": "밑이 $10$인 상용로그로 밑변환하면 $\\log 5 = \\log\\dfrac{10}{2} = 1 - \\log 2 = 1 - a$이므로 $$\\log_3 5 = \\frac{\\log 5}{\\log 3} = \\frac{1 - a}{b}$$ 이다.",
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
    "difficultyReason": "상용로그 밑변환과 $\\log 5=1-\\log 2$ 관계를 적용하는 기초 서술형 문항이다.",
    "level": "하",
    "primaryMethod": "밑이 $10$인 상용로그로 밑변환한 뒤 $\\log 5=1-\\log 2$를 대입한다.",
    "decisiveStep": "$\\log 5=1-a$와 밑변환 $\\frac{\\log 5}{\\log 3}$을 결합한다.",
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
      "format": "단답형",
      "slots": {
        "goal": [
          {
            "term": "로그",
            "src": "stem",
            "quote": "a와 b에 대한 식으로 나타내시오"
          }
        ],
        "method": [
          {
            "term": "밑변환",
            "src": "solution",
            "quote": "\\frac{\\log 5}{\\log 3}"
          },
          {
            "term": "상용로그",
            "src": "solution",
            "quote": "\\log 5=1-a"
          }
        ],
        "given": [
          {
            "term": "상용로그",
            "src": "stem",
            "quote": "\\log 2=a, \\log 3=b"
          }
        ],
        "condition": []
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
    "questionType": "서답형",
    "score": 2,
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
    "content": "$\\log 2 = a$, $\\log 3 = b$일 때, 다음을 $a$와 $b$에 대한 식으로 나타내시오. (2) $\\log 18$",
    "choices": [],
    "answer": "$a + 2b$",
    "solution": "$18 = 2 \\times 3^2$이므로 로그의 성질에 의하여 $$\\log 18 = \\log(2 \\times 3^2) = \\log 2 + 2\\log 3 = a + 2b$$ 이다.",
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
    "difficultyReason": "진수 소인수분해와 로그 덧셈 성질을 바로 적용하는 기초 서술형 문항이다.",
    "level": "하",
    "primaryMethod": "$18=2\\times 3^2$으로 소인수분해해 상용로그의 합으로 분리한다.",
    "decisiveStep": "$\\log 2+2\\log 3=a+2b$를 바로 얻는다.",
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
      "format": "단답형",
      "slots": {
        "goal": [
          {
            "term": "로그",
            "src": "stem",
            "quote": "a와 b에 대한 식으로 나타내시오"
          }
        ],
        "method": [
          {
            "term": "상용로그",
            "src": "solution",
            "quote": "\\log 2+2\\log 3"
          }
        ],
        "given": [
          {
            "term": "상용로그",
            "src": "stem",
            "quote": "\\log 2=a, \\log 3=b"
          }
        ],
        "condition": []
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
    "questionType": "서답형",
    "score": 5,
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
    "content": "연립방정식 $$\\begin{cases} x^2 y^6 = 1 \\\\ \\log_3 x + (\\log_3 y)^2 = 4 \\end{cases}$$ 을 만족하는 실수 $x$, $y$의 순서쌍 $(x,\\ y)$를 모두 구하시오.",
    "choices": [],
    "answer": "$\\left(27,\\ \\dfrac{1}{3}\\right),\\ \\left(3^{-12},\\ 81\\right)$",
    "solution": "진수 조건에 의하여 $x > 0$, $y > 0$이다. $u = \\log_3 x$, $v = \\log_3 y$라 치환하면 첫째 식 $x^2 y^6 = 1$의 양변에 밑이 $3$인 로그를 취하여 $$2\\log_3 x + 6\\log_3 y = 0 \\implies 2u + 6v = 0 \\implies u = -3v$$ 이를 둘째 식 $u + v^2 = 4$에 대입하면 $$v^2 - 3v - 4 = 0 \\implies (v - 4)(v + 1) = 0 \\implies v = 4 \\text{ 또는 } v = -1$$\n\n\n1. $v = 4$일 때: $u = -12$이므로 $x = 3^{-12}$, $y = 3^4 = 81$\n2. $v = -1$일 때: $u = 3$이므로 $x = 3^3 = 27$, $y = 3^{-1} = \\dfrac{1}{3}$ 따라서 구하는 순서쌍 $(x,\\ y)$는 $\\left(27,\\ \\dfrac{1}{3}\\right)$, $\\left(3^{-12},\\ 81\\right)$이다.",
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
    "difficultyReason": "지수 곱 관계식과 로그 이차식을 동시 치환으로 연립하는 3단계 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$u=\\log_3 x, v=\\log_3 y$로 치환해 첫째 식을 일차관계 $u=-3v$로 바꾼 뒤 둘째 이차방정식에 대입한다.",
    "decisiveStep": "$v^2-3v-4=0$에서 $v=4, -1$을 구해 $x, y$를 지수로 복원한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그방정식",
      "l4": "치환"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-090은 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "서술형",
      "slots": {
        "goal": [
          {
            "term": "순서쌍",
            "src": "stem",
            "quote": "순서쌍 (x, y)를 모두 구하시오"
          }
        ],
        "method": [
          {
            "term": "치환",
            "src": "solution",
            "quote": "u=\\log_3 x, v=\\log_3 y"
          },
          {
            "term": "방정식",
            "src": "solution",
            "quote": "v^2-3v-4=0"
          }
        ],
        "given": [
          {
            "term": "연립방정식",
            "src": "stem",
            "quote": "x^2y^6=1, \\log_3 x+(\\log_3 y)^2=4"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 x, y"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/25_매산고_1학기_중간_고2_대수_유사4/q17-solution.svg",
    "solutionImageCaption": "가로축을 v, 세로축을 u로 놓으면 포물선 u=4−v²와 직선 u=−3v가 v=−1,4에서 만난다."
  },
  {
    "id": 18,
    "sourceQid": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "questionType": "서답형",
    "score": 6,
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
    "content": "다음 그림과 같이 중심각을 공유하는 두 부채꼴 $\\text{OAB}$, $\\text{OCD}$에 대하여 도형 $\\text{ABDC}$의 둘레의 길이가 $60$이다. 도형 $\\text{ABDC}$의 넓이가 최대가 될 때, 선분 $\\text{AC}$의 길이를 구하시오. (단, 점 $\\text{A}$는 선분 $\\text{OC}$ 위에, 점 $\\text{B}$는 선분 $\\text{OD}$ 위에 있다.)\n\n\n[그림]",
    "choices": [],
    "answer": "$15$",
    "solution": "두 부채꼴의 중심각의 크기를 $\\theta$ ($\\theta > 0$), 반지름의 길이를 각각 $\\overline{\\text{OA}} = r_1$, $\\overline{\\text{OC}} = r_2$ ($r_1 < r_2$)라 하고 선분 $\\text{AC}$의 길이를 $x = r_2 - r_1$ ($x > 0$)이라 하자. 도형 $\\text{ABDC}$의 둘레의 길이가 $60$이므로 $$r_1\\theta + r_2\\theta + 2(r_2 - r_1) = 60 \\implies (r_1 + r_2)\\theta + 2x = 60$$ $$(r_1 + r_2)\\theta = 60 - 2x$$ 도형 $\\text{ABDC}$의 넓이 $S$는 $$\\begin{aligned} S &= \\frac{1}{2}r_2^2\\theta - \\frac{1}{2}r_1^2\\theta = \\frac{1}{2}\\theta(r_2 - r_1)(r_1 + r_2) \\ &= \\frac{1}{2}x(60 - 2x) = -x^2 + 30x = -(x - 15)^2 + 225 \\end{aligned}$$ $0 < x < 30$이므로 $x = 15$일 때 넓이 $S$가 최대가 된다. 따라서 선분 $\\text{AC}$의 길이는 $15$이다.",
    "questionPlan": {
      "status": "UNSUPPORTED",
      "reason": "중심각을 공유하는 동심 두 부채꼴 OAB, OCD 사이의 환형 부분 도형 ABDC 그림이 필요함",
      "target": "중심 O와 중심각을 공유하는 작은 부채꼴 OAB와 큰 부채꼴 OCD (A는 OC 위, B는 OD 위) 및 둘레가 60인 도형 ABDC를 나타낸 그림"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "반지름 차 x에 대한 이차함수 표준형 변형만으로 완결됨"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "동심 부채꼴 사이 도형의 둘레 고정 조건에서 이차함수 최댓값을 구하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "선분 $\\text{AC}$의 길이 $x=r_2-r_1$에 대해 $(r_1+r_2)\\theta=60-2x$를 소거해 넓이를 $x$의 이차함수로 만든다.",
    "decisiveStep": "$S=\\frac{1}{2}x(60-2x)=-(x-15)^2+225$에서 $x=15$일 때 최대임을 확정한다.",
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
      "format": "서술형",
      "slots": {
        "goal": [
          {
            "term": "길이",
            "src": "stem",
            "quote": "선분 AC의 길이를 구하시오"
          }
        ],
        "method": [
          {
            "term": "부채꼴",
            "src": "solution",
            "quote": "(r_1+r_2)\\theta=60-2x"
          },
          {
            "term": "최댓값",
            "src": "solution",
            "quote": "-(x-15)^2+225"
          }
        ],
        "given": [
          {
            "term": "부채꼴",
            "src": "stem",
            "quote": "도형 ABDC의 둘레의 길이가 60"
          }
        ],
        "condition": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "넓이가 최대가 될 때"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/25_매산고_1학기_중간_고2_대수_유사4/q18-solution.svg",
    "solutionImageCaption": "반지름의 차를 x라 하면 넓이 그래프는 0<x<30에서 정점 (15,225)에 이른다."
  },
  {
    "id": 19,
    "sourceQid": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "questionType": "서답형",
    "score": 6,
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
    "content": "함수 $f(x) = a^x + a^{-x}$ ($a > 0$, $a \\neq 1$)과 실수 $k$에 대하여 $f(2k) = 23$일 때, $f(3k)$의 값을 구하시오.",
    "choices": [],
    "answer": "$110$",
    "solution": "$f(2k) = a^{2k} + a^{-2k} = 23$이므로 $$(a^k + a^{-k})^2 = a^{2k} + 2 + a^{-2k} = 23 + 2 = 25$$ $a^k > 0$, $a^{-k} > 0$이므로 $a^k + a^{-k} = 5$이다. 따라서 세제곱의 합 곱셈공식 변형에 의하여 $$\\begin{aligned} f(3k) &= a^{3k} + a^{-3k} = (a^k + a^{-k})^3 - 3(a^k + a^{-k}) \\ &= 5^3 - 3 \\times 5 = 125 - 15 = 110 \\end{aligned}$$ 이다.",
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
    "difficultyReason": "대칭 지수식 $a^x+a^{-x}$의 제곱·세제곱 곱셈공식 변형을 적용하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$(a^k+a^{-k})^2=a^{2k}+a^{-2k}+2$로 $a^k+a^{-k}=5$를 먼저 구한 뒤 세제곱 합 공식에 대입한다.",
    "decisiveStep": "$a^k+a^{-k}>0$으로 $5$를 확정하고 $5^3-3(5)=110$을 계산한다.",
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
      "format": "서술형",
      "slots": {
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "f(3k)의 값을 구하시오"
          }
        ],
        "method": [
          {
            "term": "지수법칙",
            "src": "solution",
            "quote": "(a^k+a^{-k})^2=25"
          }
        ],
        "given": [
          {
            "term": "지수함수",
            "src": "stem",
            "quote": "f(x)=a^x+a^{-x}, f(2k)=23"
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
    "id": 20,
    "sourceQid": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "questionType": "서답형",
    "score": 7,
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
    "content": "이차방정식 $x^2 - ax + 2a = 0$의 두 근이 $\\sin\\theta$, $\\cos\\theta$이다. 이때 실수 $a$의 값과 $\\sin^3\\theta + \\cos^3\\theta$의 값을 구하시오.",
    "choices": [],
    "answer": "$a = 2 - \\sqrt{5}$, $\\sin^3\\theta + \\cos^3\\theta = 7\\sqrt{5} - 16$",
    "solution": "이차방정식의 근과 계수의 관계에 의하여 $$\\sin\\theta + \\cos\\theta = a,\\qquad \\sin\\theta\\cos\\theta = 2a$$ 첫째 식의 양변을 제곱하면 $\\sin^2\\theta + \\cos^2\\theta = 1$이므로 $$1 + 2\\sin\\theta\\cos\\theta = a^2 \\implies 1 + 4a = a^2 \\implies a^2 - 4a - 1 = 0$$ 따라서 $a = 2 \\pm \\sqrt{5}$이다. 한편 이차방정식이 실근을 가져야 하므로 판별식 $D = a^2 - 8a \\ge 0$, 즉 $a \\le 0$ 또는 $a \\ge 8$이어야 한다. $2 + \\sqrt{5} \\in (4, 5)$이므로 조건을 만족하는 실수 $a$는 $a = 2 - \\sqrt{5}$이다. 또한 세제곱의 합 공식에 의하여 $$\\begin{aligned} \\sin^3\\theta + \\cos^3\\theta &= (\\sin\\theta + \\cos\\theta)(\\sin^2\\theta - \\sin\\theta\\cos\\theta + \\cos^2\\theta) \\ &= a(1 - 2a) \\ &= (2 - \\sqrt{5})(1 - 4 + 2\\sqrt{5}) \\ &= (2 - \\sqrt{5})(2\\sqrt{5} - 3) \\ &= 4\\sqrt{5} - 6 - 10 + 3\\sqrt{5} = 7\\sqrt{5} - 16 \\end{aligned}$$ 이다.",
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
    "difficultyReason": "이차방정식 근과 계수의 관계, 실근 판별식, 삼각함수 항등식을 결합한 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "근과 계수의 관계와 $\\sin^2\\theta+\\cos^2\\theta=1$로 $a$의 이차방정식을 풀고 실근 판별식 $D\\ge 0$으로 $a$를 고른 뒤 세제곱 합을 계산한다.",
    "decisiveStep": "판별식 $a^2-8a\\ge 0$으로 $a=2+\\sqrt{5}$를 탈락시키고 $a=2-\\sqrt{5}$를 확정하는 것이 핵심이다.",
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
      "format": "서술형",
      "slots": {
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "a의 값과 \\sin^3\\theta+\\cos^3\\theta의 값을 구하시오"
          }
        ],
        "method": [
          {
            "term": "삼각함수의상호관계",
            "src": "solution",
            "quote": "1+2\\sin\\theta\\cos\\theta=a^2"
          },
          {
            "term": "판별식",
            "src": "solution",
            "quote": "D=a^2-8a\\ge 0"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "x^2-ax+2a=0"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 a"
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
    "score": 7,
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
    "content": "[서답형 6번] 방정식 $\\log_5\\bigl(x^2 + (a+1)x - a + 15\\bigr) - \\log_5 x = 0$이 오직 한 개의 근을 갖기 위한 실수 $a$의 조건을 구하시오.",
    "choices": [],
    "answer": "$a = -10$ 또는 $a > 15$",
    "solution": "진수 조건에 의하여 $x > 0$이고 $x^2 + (a+1)x - a + 15 > 0$이다. 주어진 방정식은 $\\log_5\\bigl(x^2 + (a+1)x - a + 15\\bigr) = \\log_5 x$이므로 $$x^2 + (a+1)x - a + 15 = x \\implies x^2 + ax + 15 - a = 0 \\quad \\cdots\\ \\text{①}$$ (방정식 ①을 만족하는 양수 $x$는 자동으로 $x^2 + (a+1)x - a + 15 = x > 0$을 만족한다.) 따라서 이차방정식 ①이 오직 한 개의 양의 실근을 갖도록 하는 실수 $a$의 조건을 구하면 된다.\n\n\n1. ①이 양의 중근을 갖는 경우: 판별식 $D = a^2 - 4(15 - a) = a^2 + 4a - 60 = (a+10)(a-6) = 0$에서 $a = -10$ 또는 $a = 6$이다.\n* $a = -10$일 때: $x^2 - 10x + 25 = (x-5)^2 = 0 \\implies x = 5 > 0$ (성립)\n* $a = 6$일 때: $x^2 + 6x + 9 = (x+3)^2 = 0 \\implies x = -3 < 0$ (성립하지 않음)\n2. ①이 서로 다른 두 실근을 갖고, 한 근은 양수, 다른 한 근은 $0$ 이하인 경우:\n* 한 근이 양수, 한 근이 음수일 때: 두 근의 곱 $15 - a < 0 \\implies a > 15$ (이때 $D = a^2 + 4a - 60 > 0$ 자동 성립)\n* 한 근이 $0$이고 다른 한 근이 양수일 때: $15 - a = 0 \\implies a = 15$를 대입하면 $x^2 + 15x = 0 \\implies x = 0$ 또는 $x = -15$이므로 양의 실근이 없다. 1), 2)에 의하여 구하는 실수 $a$의 조건은 $a = -10$ 또는 $a > 15$이다.",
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
    "difficultyReason": "로그방정식의 진수 조건과 이차방정식 양의 실근 개수 조건(중근·부호 분리·0 근 경계)을 모두 점검해야 하는 고난도 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "진수 조건 $x>0$ 하에서 $x^2+ax+15-a=0$이 양의 실근을 오직 $1$개 가질 조건을 중근($D=0$)과 부호가 다른 두 근으로 분류한다.",
    "decisiveStep": "$D=0$ 중 $x>0$인 $a=-10$만 취하고, 곱 $15-a<0$ ($a>15$) 및 $a=15$ 경계($x=0,-15$)를 빠짐없이 판별한다.",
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
      "format": "서술형",
      "slots": {
        "goal": [
          {
            "term": "조건",
            "src": "stem",
            "quote": "실수 a의 조건을 구하시오"
          }
        ],
        "method": [
          {
            "term": "로그방정식",
            "src": "solution",
            "quote": "x^2+ax+15-a=0"
          },
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "양의 중근, 부호가 다른 두 근"
          }
        ],
        "given": [
          {
            "term": "로그방정식",
            "src": "stem",
            "quote": "\\log_5\\{x^2+(a+1)x-a+15\\}-\\log_5 x=0"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 a"
          },
          {
            "term": "해",
            "src": "stem",
            "quote": "오직 한 개의 근"
          }
        ]
      },
      "steps": []
    },
    "hold": ""
  }
];
