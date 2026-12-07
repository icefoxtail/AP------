/* 25_매산고_1학기_중간_고2_대수_유사3 */
window.examTitle = "25_매산고_1학기_중간_고2_대수_유사6";
window.examDisplayTitle = "25_매산고_1학기_중간_고2_대수_유사6";
window.examMeta = {
  "stem": "25_매산고_1학기_중간_고2_대수_유사6",
  "sourceArchiveFile": "original/high/h2/1mid/25_매산고_1학기_중간_고2_대수.js",
  "examFolder": "1mid",
  "grade": "고2",
  "subject": "대수",
  "curriculum": "2022",
  "questionCount": 21,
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
    "content": "어떤 부채꼴의 호의 길이가 $4\\pi$이고 넓이가 $24\\pi$일 때, 반지름의 길이는?",
    "choices": [
      "$12$",
      "$10$",
      "$8$",
      "$6$",
      "$4$"
    ],
    "answer": "①",
    "solution": "부채꼴의 반지름의 길이를 $r$, 호의 길이를 $l = 4\\pi$, 넓이를 $S = 24\\pi$라 하면\n$$\\begin{aligned}\nS &= \\frac{1}{2}rl \\\\\n24\\pi &= \\frac{1}{2} \\cdot r \\cdot 4\\pi \\\\\n2\\pi r &= 24\\pi \\\\\nr &= 12\n\\end{aligned}$$\n따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "호의 길이와 넓이가 주어진 부채꼴의 반지름을 공식으로 구하는 순수 문장제이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "넓이 공식 $S=\\frac{1}{2}rl$에 대입해 일차방정식을 푸는 순수 계산 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부채꼴의 넓이 공식에 두 수치를 바로 대입하는 1단계 계산 문항이다.",
    "level": "하",
    "primaryMethod": "부채꼴 넓이 공식 $S=\\frac{1}{2}rl$에 $l=4\\pi$, $S=24\\pi$를 대입해 $r=12$를 구한다.",
    "decisiveStep": "$24\\pi=\\frac{1}{2}r(4\\pi)$에서 $r=12$를 얻는 단계",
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
      "format": "단일 정답",
      "slots": {
        "given": [
          {
            "term": "부채꼴",
            "src": "stem",
            "quote": "호의 길이가 4\\pi이고 넓이가 24\\pi"
          }
        ],
        "goal": [
          {
            "term": "길이",
            "src": "stem",
            "quote": "반지름의 길이는?"
          }
        ],
        "method": [
          {
            "term": "넓이",
            "src": "solution",
            "quote": "S=\\frac{1}{2}rl"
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
    "content": "$-125$의 세제곱근 중에서 실수인 것을 $a$, $625$의 네제곱근 중에서 음의 실수인 것을 $b$라 할 때, $ab$의 값은?",
    "choices": [
      "$20$",
      "$25$",
      "$30$",
      "$35$",
      "$40$"
    ],
    "answer": "②",
    "solution": "$-125$의 세제곱근 중 실수인 것은 방정식 $x^3 = -125$의 실근이므로\n$$a = \\sqrt[3]{-125} = -5$$\n$625$의 네제곱근 중 음의 실수인 것은 방정식 $x^4 = 625$의 음의 실근이므로\n$$b = -\\sqrt[4]{625} = -5$$\n따라서 $ab = (-5) \\times (-5) = 25$이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "거듭제곱근 중 실수인 값을 구해 곱하는 순수 수식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "홀수제곱근과 짝수제곱근의 실수 근을 직접 계산하는 순수 대수 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실수인 거듭제곱근의 정의와 부호를 확인하는 기본 1단계 문항이다.",
    "level": "하",
    "primaryMethod": "$-125$의 실수 세제곱근 $a=-5$와 $625$의 음의 실수 네제곱근 $b=-5$를 구해 곱한다.",
    "decisiveStep": "$a=-5, b=-5$의 부호를 정확히 정해 $ab=25$를 계산하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "거듭제곱근",
      "l4": "n제곱근"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-067은 ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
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
            "quote": "-125의 세제곱근, 625의 네제곱근"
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
            "term": "거듭제곱근",
            "src": "solution",
            "quote": "a=-5, b=-5"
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
    "courseKey": "H22-A",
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
    "content": "$0 \\le x < 2\\pi$일 때, 방정식 $\\sin x = -\\dfrac{1}{2}$의 모든 근의 합은?",
    "choices": [
      "$2\\pi$",
      "$\\dfrac{5}{2}\\pi$",
      "$3\\pi$",
      "$\\dfrac{7}{2}\\pi$",
      "$4\\pi$"
    ],
    "answer": "③",
    "solution": "$0 \\le x < 2\\pi$에서 $\\sin x = -\\dfrac{1}{2}$을 만족하는 $x$는 제3사분면과 제4사분면의 각이므로\n$$x = \\pi + \\frac{\\pi}{6} = \\frac{7}{6}\\pi \\quad\\text{또는}\\quad x = 2\\pi - \\frac{\\pi}{6} = \\frac{11}{6}\\pi$$\n따라서 모든 근의 합은\n$$\\frac{7}{6}\\pi + \\frac{11}{6}\\pi = \\frac{18}{6}\\pi = 3\\pi$$\n따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "기본 삼각방정식의 모든 근의 합을 구하는 순수 수식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "capability": "trigonometric-spike-v1",
      "graphPlan": {
        "family": "trigonometric",
        "function": "SIN",
        "coefficients": [
          "1",
          "1",
          "0"
        ],
        "phasePi": "0",
        "sourceDomain": {
          "kind": "INTERVAL_PI",
          "rangePi": [
            "0",
            "2"
          ],
          "states": [
            "CLOSED",
            "OPEN"
          ]
        },
        "domain": [
          0,
          6.283185307179586
        ],
        "viewport": [
          -0.5,
          6.8,
          -1.5,
          1.5
        ],
        "referenceLines": [
          {
            "id": "h1",
            "y": "-1/2",
            "intersectionCount": 2
          }
        ],
        "axisTickValues": {
          "x": [],
          "y": [
            -1,
            1
          ]
        }
      },
      "caption": "0<=x<2π에서 y=sin x와 직선 y=-1/2의 두 교점 x=7π/6, 11π/6"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "특수각에 대한 기본 삼각방정식의 두 해를 찾아 더하는 1단계 문항이다.",
    "level": "하",
    "primaryMethod": "$[0, 2\\pi)$에서 $\\sin x=-\\frac{1}{2}$의 두 해 $\\frac{7}{6}\\pi, \\frac{11}{6}\\pi$를 구해 합한다.",
    "decisiveStep": "제3·4사분면에서 $\\frac{7}{6}\\pi$와 $\\frac{11}{6}\\pi$를 구해 $3\\pi$를 얻는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각방정식·부등식",
      "l4": "그래프를 이용한 해"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-101은 ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "given": [
          {
            "term": "삼각방정식",
            "src": "stem",
            "quote": "\\sin x = -\\frac{1}{2}"
          }
        ],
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
            "quote": "\\frac{7}{6}\\pi + \\frac{11}{6}\\pi"
          }
        ],
        "condition": [
          {
            "term": "범위",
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
    "content": "양수 $N = a \\times 10^n$ ($n$은 정수, $1 \\le a < 10$)에 대하여 $\\log N = 4.5132$일 때, $a + n$의 값은? (단, $\\log 3.26 = 0.5132$로 계산한다.)",
    "choices": [
      "$7.26$",
      "$8.26$",
      "$9.26$",
      "$10.26$",
      "$11.26$"
    ],
    "answer": "①",
    "solution": "$\\log N = 4.5132 = 4 + 0.5132$이고 $\\log 3.26 = 0.5132$이므로\n$$\\begin{aligned}\n\\log N &= \\log 10^4 + \\log 3.26 \\\\\n&= \\log(3.26 \\times 10^4)\n\\end{aligned}$$\n따라서 $N = 3.26 \\times 10^4$이므로 $a = 3.26$, $n = 4$이다.\n그러므로 $a + n = 3.26 + 4 = 7.26$이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "상용로그의 정수 부분과 소수 부분으로 수의 표현을 구하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "상용로그 값을 $4+0.5132$로 분리해 진수를 구하는 순수 계산 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상용로그의 정수 부분과 소수 부분을 진수의 유효숫자와 자릿수로 바로 연결하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$\\log N=4+0.5132$에서 정수 부분 $n=4$와 소수 부분 $\\log 3.26$으로 $a=3.26$을 구해 더한다.",
    "decisiveStep": "$4.5132=\\log(3.26\\times 10^4)$로 분리해 $a=3.26, n=4$를 읽는 단계",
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
            "quote": "\\log N = 4.5132, \\log 3.26 = 0.5132"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "a + n의 값은?"
          }
        ],
        "method": [
          {
            "term": "상용로그",
            "src": "solution",
            "quote": "\\log(3.26 \\times 10^4)"
          }
        ],
        "condition": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "n은 정수, 1 \\le a < 10"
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
    "content": "직선 $\\sqrt{3}x + y - 2 = 0$이 $x$축의 양의 방향과 이루는 각의 크기를 $\\theta$라 할 때, $\\cos\\theta - \\tan\\theta\\sin\\theta$의 값은? (단, $0 < \\theta < \\pi$)",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "①",
    "solution": "주어진 직선의 방정식을 정리하면 $y = -\\sqrt{3}x + 2$이므로 기울기는 $-\\sqrt{3}$이다.\n직선이 $x$축의 양의 방향과 이루는 각이 $\\theta$ ($0 < \\theta < \\pi$)이므로\n$$\\tan\\theta = -\\sqrt{3} \\implies \\theta = \\frac{2}{3}\\pi$$\n따라서 $\\cos\\theta = -\\dfrac{1}{2}$, $\\sin\\theta = \\dfrac{\\sqrt{3}}{2}$이므로\n$$\\begin{aligned}\n\\cos\\theta - \\tan\\theta\\sin\\theta &= -\\frac{1}{2} - (-\\sqrt{3})\\cdot\\frac{\\sqrt{3}}{2} \\\\\n&= -\\frac{1}{2} + \\frac{3}{2} \\\\\n&= 1\n\\end{aligned}$$\n따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "직선의 기울기로 각 $\\theta$를 구해 삼각함수 식의 값을 계산하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$\\tan\\theta=-\\sqrt{3}$에서 $\\theta=\\frac{2}{3}\\pi$를 구해 대입하는 순수 계산 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선의 기울기와 $\\tan\\theta$의 관계를 이용해 둔각 $\\theta$의 삼각함수 값을 구하는 2단계 문항이다.",
    "level": "하",
    "primaryMethod": "직선의 기울기 $\\tan\\theta=-\\sqrt{3}$과 $0<\\theta<\\pi$ 조건으로 $\\theta=\\frac{2}{3}\\pi$를 구해 삼각함수 식에 대입한다.",
    "decisiveStep": "$\\theta=\\frac{2}{3}\\pi$에서 $\\cos\\theta=-\\frac{1}{2}, \\sin\\theta=\\frac{\\sqrt{3}}{2}$을 구하는 단계",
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
            "term": "직선",
            "src": "stem",
            "quote": "\\sqrt{3}x + y - 2 = 0"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "\\cos\\theta - \\tan\\theta\\sin\\theta의 값은?"
          }
        ],
        "method": [
          {
            "term": "기울기",
            "src": "solution",
            "quote": "\\tan\\theta = -\\sqrt{3}"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "0 < \\theta < \\pi"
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
    "category": "지수",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "$x > 1$이고 $x + x^{-1} = 6$일 때, $x^3 - x^{-3}$의 값은?",
    "choices": [
      "$100\\sqrt{2}$",
      "$110\\sqrt{2}$",
      "$120\\sqrt{2}$",
      "$130\\sqrt{2}$",
      "$140\\sqrt{2}$"
    ],
    "answer": "⑤",
    "solution": "$x > 1$이므로 $x - x^{-1} > 0$이다. 곱셈 공식의 변형에 의하여\n$$\\begin{aligned}\n(x - x^{-1})^2 &= (x + x^{-1})^2 - 4 \\\\\n&= 6^2 - 4 = 32\n\\end{aligned}$$\n따라서 $x - x^{-1} = \\sqrt{32} = 4\\sqrt{2}$이다.\n이를 이용하여 $x^3 - x^{-3}$을 구하면\n$$\\begin{aligned}\nx^3 - x^{-3} &= (x - x^{-1})^3 + 3(x - x^{-1}) \\\\\n&= (4\\sqrt{2})^3 + 3(4\\sqrt{2}) \\\\\n&= 128\\sqrt{2} + 12\\sqrt{2} \\\\\n&= 140\\sqrt{2}\n\\end{aligned}$$\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수식의 합에서 차의 세제곱 식을 구하는 순수 수식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈 공식의 변형 두 번으로 완결되는 순수 대수 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x>1$ 조건으로 차의 부호를 결정한 뒤 곱셈 공식 변형을 두 번 적용하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "$x>1$ 조건으로 $x-x^{-1}=\\sqrt{6^2-4}=4\\sqrt{2}$를 구한 뒤 세제곱 변형 공식에 대입한다.",
    "decisiveStep": "$x>1$에서 $x-x^{-1}>0$임을 판정해 $x-x^{-1}=4\\sqrt{2}$를 택하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수법칙",
      "l4": "조건식"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-072는 ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "given": [
          {
            "term": "역수",
            "src": "stem",
            "quote": "x + x^{-1} = 6"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "x^3 - x^{-3}의 값은?"
          }
        ],
        "method": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "(x-x^{-1})^3 + 3(x-x^{-1})"
          }
        ],
        "condition": [
          {
            "term": "부등식",
            "src": "stem",
            "quote": "x > 1"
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
    "content": "다음 중 함수 $f(x) = 2\\log_5 x$에 대한 설명으로 옳은 것은?",
    "choices": [
      "정의역은 실수 전체의 집합이다.",
      "$x_1 > x_2 > 0$이면 $f(x_1) < f(x_2)$이다.",
      "함수 $y = (\\sqrt{5})^x$의 그래프와 직선 $y = x$에 대하여 대칭이다.",
      "함수 $y = f(x)$의 그래프는 점 $(1,\\ 2)$를 지난다.",
      "함수 $y = f(x)$의 그래프는 함수 $y = \\log_5 x^2$의 그래프와 일치한다."
    ],
    "answer": "③",
    "solution": "$$\\begin{aligned}\n\\text{① } & \\text{진수 조건 } x > 0\\text{이므로 정의역은 양의 실수 전체의 집합이다. (거짓)} \\\\\n\\text{② } & \\text{밑 } 5 > 1\\text{이므로 증가함수이다. 즉 } x_1 > x_2 > 0\\text{이면 } f(x_1) > f(x_2)\\text{이다. (거짓)} \\\\\n\\text{③ } & y = 2\\log_5 x = \\log_{\\sqrt{5}} x\\text{의 역함수는 } y = (\\sqrt{5})^x\\text{이므로 직선 } y = x\\text{에 대칭이다. (참)} \\\\\n\\text{④ } & f(1) = 2\\log_5 1 = 0\\text{이므로 점 } (1,\\ 0)\\text{을 지난다. (거짓)} \\\\\n\\text{⑤ } & y = \\log_5 x^2\\text{의 정의역은 } x \\neq 0\\text{이므로 } x > 0\\text{인 } f(x)\\text{와 일치하지 않는다. (거짓)}\n\\end{aligned}$$\n따라서 옳은 것은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그함수의 정의역·단조성·역함수·정점을 판별하는 순수 개념 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "각 선지의 성질을 수식과 정의역 비교로 검증하는 순수 판별 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그함수의 정의역($x>0$ vs $x\\neq 0$)과 역함수 밑 변환($\\sqrt{5}$)을 정확히 구별해야 하는 개념 판별 문항이다.",
    "level": "중",
    "primaryMethod": "$2\\log_5 x=\\log_{\\sqrt{5}} x$의 역함수가 $(\\sqrt{5})^x$임을 보이고, 나머지 선지의 정의역과 단조성 오류를 가려낸다.",
    "decisiveStep": "$2\\log_5 x = \\log_{5^{1/2}} x = \\log_{\\sqrt{5}} x$로 밑을 변환해 역함수를 확인하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 그래프",
      "l4": "증가·감소"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-087은 ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "판별형",
      "slots": {
        "given": [
          {
            "term": "로그함수",
            "src": "stem",
            "quote": "f(x) = 2\\log_5 x"
          }
        ],
        "goal": [
          {
            "term": "성질",
            "src": "stem",
            "quote": "설명으로 옳은 것은?"
          }
        ],
        "method": [
          {
            "term": "역함수",
            "src": "solution",
            "quote": "y = 2\\log_5 x = \\log_{\\sqrt{5}} x"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/25_매산고_1학기_중간_고2_대수_유사6/q07-solution.svg",
    "solutionImageCaption": "로그함수와 역함수는 대각선 y=x를 기준으로 서로 대칭이다."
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
    "content": "모든 실수 $x$에 대하여 $\\log_{a-2}(ax^2 - 2ax + 5)$가 정의되기 위한 자연수 $a$의 값은?",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$5$",
      "$4$"
    ],
    "answer": "⑤",
    "solution": "로그가 모든 실수 $x$에 대하여 정의되려면 밑 조건과 진수 조건을 모두 만족해야 한다.\n1) 밑 조건: $a - 2 > 0$이고 $a - 2 \\neq 1$이므로\n$$a > 2 \\quad\\text{이고}\\quad a \\neq 3$$\n2) 진수 조건: 모든 실수 $x$에 대하여 $ax^2 - 2ax + 5 > 0$이어야 한다.\n$a$가 자연수이므로 $a > 0$이고, 이차방정식 $ax^2 - 2ax + 5 = 0$의 판별식을 $D$라 하면\n$$\\frac{D}{4} = (-a)^2 - 5a = a(a - 5) < 0 \\implies 0 < a < 5$$\n1), 2)의 공통 범위를 만족하는 자연수 $a$는 $4$뿐이다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그의 밑 조건과 이차부등식의 절대부등식 조건을 결합하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 $D/4<0$과 밑 조건의 교집합으로 자연수를 찾는 순수 대수 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그의 밑 조건($a-2\\neq 1$)과 모든 실수에서 양수인 이차식의 판별식 조건을 동시에 적용하는 문항이다.",
    "level": "중",
    "primaryMethod": "밑 조건 $a>2, a\\neq 3$과 이차식 $ax^2-2ax+5>0$의 판별식 조건 $a^2-5a<0$을 연립해 자연수 $a=4$를 구한다.",
    "decisiveStep": "밑 $a-2\\neq 1$에서 $a=3$을 제외하고 $0<a<5$와 연립해 $a=4$만 남기는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 뜻",
      "l4": "밑과 진수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-074는 ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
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
            "quote": "\\log_{a-2}(ax^2 - 2ax + 5)"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "자연수 a의 값은?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "\\frac{D}{4} = a(a-5) < 0"
          },
          {
            "term": "진수조건",
            "src": "solution",
            "quote": "ax^2 - 2ax + 5 > 0"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "자연수 a"
          },
          {
            "term": "실수",
            "src": "stem",
            "quote": "모든 실수 x"
          }
        ]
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
    "score": 4.6,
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
    "content": "진앙에서 $100\\text{ km}$ 떨어진 지점에서 지진계로 측정한 지진파의 최대 진폭이 $A\\,\\mu\\text{m}$일 때, 지진의 규모 $M$은 $M = \\log A$이다. 또 규모가 $M$인 지진의 에너지의 크기를 $E$라 하면 $\\log E = 11.8 + 1.5M$이다. 지진의 규모가 $1$만큼 증가할 때, 지진의 최대 진폭과 지진의 에너지는 각각 몇 배 증가하는지 차례대로 나열한 것은? (단, $\\sqrt{10} = 3.16$으로 계산한다.)",
    "choices": [
      "$3.16$배, $15$배",
      "$10$배, $15$배",
      "$10$배, $31.6$배",
      "$100$배, $31.6$배",
      "$100$배, $316$배"
    ],
    "answer": "③",
    "solution": "규모가 $M$일 때의 최대 진폭과 에너지를 $A_1, E_1$, 규모가 $M+1$일 때를 $A_2, E_2$라 하자.\n1) 최대 진폭의 비:\n$$\\begin{aligned}\n\\log A_2 - \\log A_1 &= (M + 1) - M = 1 \\\\\n\\log\\frac{A_2}{A_1} &= 1 \\implies \\frac{A_2}{A_1} = 10\n\\end{aligned}$$\n2) 에너지 크기의 비:\n$$\\begin{aligned}\n\\log E_2 - \\log E_1 &= \\{11.8 + 1.5(M+1)\\} - (11.8 + 1.5M) = 1.5 \\\\\n\\log\\frac{E_2}{E_1} &= \\frac{3}{2} \\implies \\frac{E_2}{E_1} = 10^{\\frac{3}{2}} = 10\\sqrt{10} = 10 \\times 3.16 = 31.6\n\\end{aligned}$$\n따라서 각각 $10$배, $31.6$배이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "상용로그 관계식에서 변화량의 비를 구하는 실생활 문장제이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 식의 차를 이용해 진수의 비를 지수로 환산하는 순수 수식 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상용로그의 차를 진수의 비로 바꾸고 분수 지수 $10^{1.5}$를 근삿값으로 환산하는 응용 문항이다.",
    "level": "중",
    "primaryMethod": "규모 변화량 $\\Delta M=1$에 따른 $\\log(A_2/A_1)=1$과 $\\log(E_2/E_1)=1.5$를 각각 지수로 고쳐 배율을 구한다.",
    "decisiveStep": "$10^{1.5}=10\\sqrt{10}=31.6$으로 에너지 증가 배율을 계산하는 단계",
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
            "quote": "M = \\log A, \\log E = 11.8 + 1.5M"
          }
        ],
        "goal": [
          {
            "term": "비율",
            "src": "stem",
            "quote": "각각 몇 배 증가하는지"
          }
        ],
        "method": [
          {
            "term": "로그",
            "src": "solution",
            "quote": "\\log\\frac{E_2}{E_1} = 1.5"
          }
        ],
        "condition": [
          {
            "term": "근삿값",
            "src": "stem",
            "quote": "\\sqrt{10} = 3.16"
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
    "content": "$a = \\left(1 + \\dfrac{1}{5}\\right)\\left(1 + \\dfrac{1}{5^2}\\right)\\left(1 + \\dfrac{1}{5^4}\\right)$일 때, $\\log_5(5 - 4a)$의 값은?",
    "choices": [
      "$-8$",
      "$-7$",
      "$-6$",
      "$-5$",
      "$-4$"
    ],
    "answer": "②",
    "solution": "주어진 식의 양변에 $1 - \\dfrac{1}{5} = \\dfrac{4}{5}$를 곱하고 합차 공식을 연쇄적으로 적용하면\n$$\\begin{aligned}\n\\frac{4}{5}a &= \\left(1 - \\frac{1}{5}\\right)\\left(1 + \\frac{1}{5}\\right)\\left(1 + \\frac{1}{5^2}\\right)\\left(1 + \\frac{1}{5^4}\\right) \\\\\n&= \\left(1 - \\frac{1}{5^2}\\right)\\left(1 + \\frac{1}{5^2}\\right)\\left(1 + \\frac{1}{5^4}\\right) \\\\\n&= \\left(1 - \\frac{1}{5^4}\\right)\\left(1 + \\frac{1}{5^4}\\right) \\\\\n&= 1 - \\frac{1}{5^8}\n\\end{aligned}$$\n양변에 $5$를 곱하면 $4a = 5 - 5^{-7}$이므로 $5 - 4a = 5^{-7}$이다.\n따라서 구하는 값은\n$$\\log_5(5 - 4a) = \\log_5 5^{-7} = -7$$\n따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "곱으로 주어진 식을 합차 공식으로 간단히 하여 로그값을 구하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$(1-1/5)$를 곱해 연쇄 합차 공식을 적용하는 순수 대수 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합차 공식을 유도하기 위해 $1-\\frac{1}{5}$을 스스로 곱하는 발상과 음의 지수 로그 계산이 결합된 문항이다.",
    "level": "중",
    "primaryMethod": "양변에 $1-\\frac{1}{5}$을 곱해 합차 공식을 연쇄 적용하여 $4a=5-5^{-7}$을 얻은 뒤 $\\log_5(5-4a)$를 계산한다.",
    "decisiveStep": "$\\frac{4}{5}a = 1 - 5^{-8}$에서 $5 - 4a = 5^{-7}$을 이끌어내는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "곱·몫·거듭제곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-075은 ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "\\left(1+\\frac{1}{5}\\right)\\left(1+\\frac{1}{5^2}\\right)\\left(1+\\frac{1}{5^4}\\right)"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "\\log_5(5-4a)의 값은?"
          }
        ],
        "method": [
          {
            "term": "합차공식",
            "src": "solution",
            "quote": "\\left(1-\\frac{1}{5}\\right)\\left(1+\\frac{1}{5}\\right)"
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
    "content": "함수 $y=a\\sin(bx+c)+d$의 최댓값은 $4$, 최솟값은 $0$이며, 서로 이웃한 두 최댓점의 $x$좌표는 $\\dfrac{\\pi}{4}$와 $\\dfrac{3\\pi}{4}$이다. $\\dfrac{abcd}{2\\pi}$의 값은? (단, $a>0$, $b>0$, $\\pi<c<2\\pi$)",
    "choices": [
      "$6$",
      "$8$",
      "$10$",
      "$12$",
      "$14$"
    ],
    "answer": "④",
    "solution": "그래프에서 함수의 최댓값은 $4$, 최솟값은 $0$이고 $a > 0$이므로\n$$\\begin{aligned}\na &= \\frac{4 - 0}{2} = 2, \\\\\nd &= \\frac{4 + 0}{2} = 2\n\\end{aligned}$$\n이웃한 두 최댓값의 $x$좌표가 각각 $\\dfrac{\\pi}{4}$과 $\\dfrac{3}{4}\\pi$이므로 주기 $P$는\n$$P = \\frac{3}{4}\\pi - \\frac{\\pi}{4} = \\frac{\\pi}{2}$$\n$b > 0$이므로 $\\dfrac{2\\pi}{b} = \\dfrac{\\pi}{2}$에서 $b = 4$이다.\n따라서 $y = 2\\sin(4x + c) + 2$가 $x = \\dfrac{\\pi}{4}$에서 최댓값 $4$를 가지므로\n$$\\sin\\left(4\\cdot\\frac{\\pi}{4} + c\\right) = \\sin(\\pi + c) = 1$$\n$\\pi < c < 2\\pi$에서 $2\\pi < \\pi + c < 3\\pi$이므로 $\\pi + c = \\dfrac{5}{2}\\pi$, 즉 $c = \\dfrac{3}{2}\\pi$이다.\n그러므로 구하는 값은\n$$\\frac{abcd}{2\\pi} = \\frac{2 \\times 4 \\times \\frac{3}{2}\\pi \\times 2}{2\\pi} = \\frac{24\\pi}{2\\pi} = 12$$\n따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "trigonometric-spike-v1 일반 위상 이동(phasePi != 0) 및 최댓값 점선·좌표 눈금 지원",
      "spec": "0<=x<=π 구간에서 y=2sin(4x+3π/2)+2의 그래프를 그린다. 최댓값 y=4 점선과 만나는 두 점 x=π/4, x=3π/4에 점선 및 x좌표 라벨을 표시하고, 최솟값 y=0(x축)과 y축 최댓값 4를 표기한다."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "trigonometric-spike-v1 일반 위상 이동(phasePi != 0) 및 주기·중심선 보조선 지원",
      "spec": "발문 그래프 위에 중심선 y=2(점선)와 두 최댓값 사이의 주기 P=3π/4-π/4=π/2 구간을 화살표로 표시한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각함수 그래프에서 네 미정계수를 진폭·중심선·주기·위상 순서로 역산하는 문항이다.",
    "level": "중",
    "primaryMethod": "그래프의 최댓값 $4$·최솟값 $0$으로 $a=2, d=2$를, 최댓값 간격 $\\frac{\\pi}{2}$로 $b=4$를, $x=\\frac{\\pi}{4}$ 최댓값 조건으로 $c=\\frac{3}{2}\\pi$를 결정한다.",
    "decisiveStep": "$\\pi+c=\\frac{5}{2}\\pi$와 $\\pi < c < 2\\pi$에서 $c=\\frac{3}{2}\\pi$를 확정하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "그래프 변환",
      "l4": "평행이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-106은 ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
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
            "quote": "y = a\\sin(bx+c)+d"
          },
          {
            "term": "주기",
            "src": "solution",
            "quote": "P = \\frac{3}{4}\\pi - \\frac{\\pi}{4} = \\frac{\\pi}{2}"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "\\frac{abcd}{2\\pi}의 값은?"
          }
        ],
        "method": [
          {
            "term": "평행이동",
            "src": "solution",
            "quote": "\\sin(\\pi + c) = 1"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "stem",
            "quote": "a > 0, b > 0, \\pi < c < 2\\pi"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "image": "assets/images/25_매산고_1학기_중간_고2_대수_유사6/q11-problem.svg",
    "imageAlt": "사인 곡선은 높이 0과 4 사이에 있다. 서로 이웃한 두 꼭대기의 가로좌표는 π/4와 3π/4이다.",
    "solutionImage": "assets/images/25_매산고_1학기_중간_고2_대수_유사6/q11-solution.svg",
    "solutionImageCaption": "높이 2를 중심으로 위아래로 각각 2만큼 움직인다. 이웃한 두 꼭대기 사이의 주기는 π/2이다."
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
    "content": "실수 $a$에 대하여 함수 $f(t) = \\sin^2 t + 2a\\cos t$ ($0 \\le t \\le 2\\pi$)의 최댓값을 $M(a)$라 할 때, $M(-3) + M(0) + M(2)$의 값은?",
    "choices": [
      "$8$",
      "$9$",
      "$10$",
      "$11$",
      "$12$"
    ],
    "answer": "④",
    "solution": "$\\sin^2 t = 1 - \\cos^2 t$이고 $\\cos t = s$라 하면 $0 \\le t \\le 2\\pi$에서 $-1 \\le s \\le 1$이다.\n$$g(s) = 1 - s^2 + 2as = -(s - a)^2 + a^2 + 1 \\quad (-1 \\le s \\le 1)$$\n1) $a = -3$일 때: 대칭축 $s = -3$이 구간 $[-1,\\ 1]$의 왼쪽에 있으므로 $s = -1$에서 최댓값을 갖는다.\n$$M(-3) = g(-1) = 1 - (-1)^2 + 2(-3)(-1) = 6$$\n2) $a = 0$일 때: 대칭축 $s = 0$이 구간 $[-1,\\ 1]$ 안에 있으므로 $s = 0$에서 최댓값을 갖는다.\n$$M(0) = g(0) = 1$$\n3) $a = 2$일 때: 대칭축 $s = 2$가 구간 $[-1,\\ 1]$의 오른쪽에 있으므로 $s = 1$에서 최댓값을 갖는다.\n$$M(2) = g(1) = 1 - 1^2 + 2(2)(1) = 4$$\n따라서 $M(-3) + M(0) + M(2) = 6 + 1 + 4 = 11$이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "매개변수 $a$에 따른 삼각함수의 최댓값 합을 구하는 순수 수식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "치환 후 위로 볼록한 이차함수의 대칭축 위치별로 최댓값을 구하는 순수 대수 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "치환된 이차함수의 대칭축 위치가 구간 $[-1,1]$의 좌·내·우로 달라지는 3가지 경우를 모두 판별해야 한다.",
    "level": "중",
    "primaryMethod": "$s=\\cos t\\in[-1,1]$로 치환해 $-(s-a)^2+a^2+1$의 대칭축 $s=a$와 구간 $[-1,1]$의 위치 관계에 따라 $M(-3), M(0), M(2)$를 구한다.",
    "decisiveStep": "대칭축이 구간 왼쪽($a=-3$), 내부($a=0$), 오른쪽($a=2$)인 세 경우의 최댓값을 각각 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "그래프 활용",
      "l4": "최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-108은 ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "최대최소",
      "slots": {
        "given": [
          {
            "term": "삼각함수",
            "src": "stem",
            "quote": "f(t) = \\sin^2 t + 2a\\cos t"
          }
        ],
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "M(-3) + M(0) + M(2)의 값은?"
          }
        ],
        "method": [
          {
            "term": "치환",
            "src": "solution",
            "quote": "\\cos t = s"
          },
          {
            "term": "이차함수",
            "src": "solution",
            "quote": "-(s-a)^2 + a^2 + 1"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "0 \\le t \\le 2\\pi"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/25_매산고_1학기_중간_고2_대수_유사6/q12-solution.svg",
    "solutionImageCaption": "같은 구간에서 세 포물선의 최고점은 왼쪽 끝, 안쪽 꼭짓점, 오른쪽 끝에 각각 놓인다."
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
    "content": "방정식 $9^x + a \\cdot 3^x + 9 = 0$이 실근을 갖지 않도록 하는 정수 $a$의 최솟값은?",
    "choices": [
      "$-9$",
      "$-8$",
      "$-7$",
      "$-6$",
      "$-5$"
    ],
    "answer": "⑤",
    "solution": "$3^x = t$라 하면 모든 실수 $x$에 대하여 $t > 0$이다.\n주어진 지수방정식이 실근을 갖지 않으려면 $t$에 대한 이차방정식\n$$t^2 + at + 9 = 0$$\n이 양의 실근을 갖지 않아야 한다.\n1) 실근 자체가 없는 경우: 판별식 $D = a^2 - 36 < 0 \\implies -6 < a < 6$\n2) 실근을 갖더라도 모두 $0$ 이하인 경우: 두 근의 곱이 $9 > 0$이므로 두 근이 모두 음수이어야 한다.\n   $D = a^2 - 36 \\ge 0$이고 두 근의 합 $-a < 0 \\implies a \\ge 6$\n1), 2)에서 구하는 실수 $a$의 범위는 $a > -6$이다.\n따라서 정수 $a$의 최솟값은 $-5$이다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "치환된 지수방정식이 실근을 갖지 않을 조건을 구하는 순수 수식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$t>0$ 범위에서 이차방정식의 근의 분리(허근 또는 음근)를 판별하는 순수 대수 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수방정식의 치환 범위 $t>0$ 때문에 허근 조건과 음의 실근 조건을 함께 다뤄야 하는 근의 분리 문항이다.",
    "level": "중",
    "primaryMethod": "$t=3^x>0$으로 치환한 $t^2+at+9=0$이 허근을 갖거나($-6<a<6$) 두 근이 모두 음수($a\\ge 6$)일 조건을 합쳐 $a>-6$을 얻는다.",
    "decisiveStep": "허근 조건 $-6<a<6$뿐 아니라 두 근이 모두 음수인 $a\\ge 6$까지 포함해 $a>-6$을 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수방정식",
      "l4": "치환"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-082는 ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "최대최소",
      "slots": {
        "given": [
          {
            "term": "지수방정식",
            "src": "stem",
            "quote": "9^x + a\\cdot 3^x + 9 = 0"
          }
        ],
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
            "quote": "3^x = t"
          },
          {
            "term": "판별식",
            "src": "solution",
            "quote": "D = a^2 - 36 < 0"
          }
        ],
        "condition": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "정수 a"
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
    "score": 5.4,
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
    "content": "$n \\ge 2$인 자연수 $n$에 대하여 함수 $f(x) = 2^x - n$의 그래프가 $y = f^{-1}(x)$의 그래프와 만나는 두 점의 $x$좌표 중 큰 값을 $g(n)$이라 하자. $k \\le g(n) < k+1$을 만족시키는 자연수 $k$를 $h(n)$이라 할 때, $h(n) < h(n+1)$을 만족시키는 $100$ 이하의 자연수 $n$의 값 중 최댓값은?",
    "choices": [
      "$56$",
      "$57$",
      "$58$",
      "$59$",
      "$60$"
    ],
    "answer": "②",
    "solution": "함수 $y = f(x) = 2^x - n$은 증가함수이므로 역함수 $y = f^{-1}(x)$와의 교점은 직선 $y = x$ 위에 있다.\n즉, $g(n)$은 방정식 $2^x - n = x$, 즉 $2^x - x = n$의 두 실근 중 큰 값이다.\n$x > 1$에서 함수 $p(x) = 2^x - x$는 증가함수이므로 $h(n) = k$일 조건은\n$$k \\le g(n) < k+1 \\iff p(k) \\le n < p(k+1) \\iff 2^k - k \\le n < 2^{k+1} - (k+1)$$\n$h(n) < h(n+1)$이 성립하려면 $n+1 = 2^{k+1} - (k+1)$, 즉 $n = 2^{k+1} - k - 2$이어야 한다.\n$k = 1, 2, 3, \\cdots$을 대입해 $100$ 이하의 $n$을 구하면\n$$\\begin{aligned}\nk = 4 &\\implies n = 2^5 - 4 - 2 = 26, \\\\\nk = 5 &\\implies n = 2^6 - 5 - 2 = 57, \\\\\nk = 6 &\\implies n = 2^7 - 6 - 2 = 120 > 100\n\\end{aligned}$$\n따라서 $100$ 이하의 자연수 $n$의 최댓값은 $57$이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "역함수와의 교점 좌표의 정수 부분이 바뀌는 경계 자연수를 구하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "증가함수의 $y=x$ 대칭성과 $2^x-x=n$ 부등식 경계 계산으로 완결되는 풀이이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "역함수 교점을 $y=x$로 환원하고 단조성으로 가우스 함수형 $h(n)$의 불연속 경계값을 역산해야 하는 준킬러 문항이다.",
    "level": "상",
    "primaryMethod": "증가함수 $f$와 $f^{-1}$의 교점이 $y=x$ 위임 이용해 $2^x-x=n$으로 바꾸고, $h(n)<h(n+1)$ 경계 $n=2^{k+1}-k-2$를 구한다.",
    "decisiveStep": "$k\\le g(n)<k+1$을 $2^k-k \\le n < 2^{k+1}-(k+1)$로 변환해 도약점 $n=2^{k+1}-k-2$를 찾는 단계",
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
      "format": "최대최소",
      "slots": {
        "given": [
          {
            "term": "지수함수",
            "src": "stem",
            "quote": "f(x) = 2^x - n"
          }
        ],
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
            "quote": "교점은 직선 y=x 위에 있다"
          },
          {
            "term": "부등식",
            "src": "solution",
            "quote": "2^k-k \\le n < 2^{k+1}-(k+1)"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "n \\ge 2인 자연수 n"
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
    "content": "$\\log 2 = a$, $\\log 3 = b$일 때, 다음을 $a$와 $b$에 대한 식으로 나타내시오. (1) $\\log_3 5$",
    "choices": [],
    "answer": "$\\dfrac{1-a}{b}$",
    "solution": "밑의 변환 공식과 $\\log 5 = \\log\\dfrac{10}{2} = 1 - \\log 2$를 이용하면\n$$\\begin{aligned}\n\\log_3 5 &= \\frac{\\log 5}{\\log 3} \\\\\n&= \\frac{1 - \\log 2}{\\log 3} \\\\\n&= \\frac{1 - a}{b}\n\\end{aligned}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "밑변환 공식으로 로그를 문자로 표현하는 순수 수식 서답형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "상용로그 밑변환과 $\\log 5 = 1 - \\log 2$ 변형만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑변환 공식과 상용로그 $\\log 5 = 1-\\log 2$ 변환을 적용하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "밑변환 공식으로 $\\frac{\\log 5}{\\log 3}$으로 바꾼 뒤 $\\log 5 = 1 - \\log 2$를 대입해 $a, b$로 나타낸다.",
    "decisiveStep": "$\\log 5 = \\log(10/2) = 1 - a$로 치환하는 단계",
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
      "format": "표현",
      "slots": {
        "given": [
          {
            "term": "상용로그",
            "src": "stem",
            "quote": "\\log 2 = a, \\log 3 = b"
          }
        ],
        "goal": [
          {
            "term": "관계",
            "src": "stem",
            "quote": "a와 b에 대한 식으로 나타내시오"
          }
        ],
        "method": [
          {
            "term": "밑변환",
            "src": "solution",
            "quote": "\\frac{\\log 5}{\\log 3}"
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
    "content": "$\\log 2 = a$, $\\log 3 = b$일 때, 다음을 $a$와 $b$에 대한 식으로 나타내시오. (2) $\\log 12$",
    "choices": [],
    "answer": "$2a+b$",
    "solution": "$12 = 2^2 \\times 3$이므로 로그의 성질에 의하여\n$$\\begin{aligned}\n\\log 12 &= \\log(2^2 \\times 3) \\\\\n&= 2\\log 2 + \\log 3 \\\\\n&= 2a + b\n\\end{aligned}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "진수를 소인수분해해 로그를 문자로 표현하는 순수 수식 서답형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "곱과 거듭제곱의 로그 성질만으로 완결되는 순수 계산 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그의 기본 성질로 소인수분해된 진수를 분리하는 1단계 문항이다.",
    "level": "하",
    "primaryMethod": "$12=2^2\\times 3$으로 소인수분해한 뒤 로그의 덧셈·거듭제곱 성질로 $2a+b$를 구한다.",
    "decisiveStep": "$\\log(2^2\\times 3) = 2\\log 2 + \\log 3$으로 분해하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "곱·몫·거듭제곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-075은 ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "표현",
      "slots": {
        "given": [
          {
            "term": "상용로그",
            "src": "stem",
            "quote": "\\log 2 = a, \\log 3 = b"
          }
        ],
        "goal": [
          {
            "term": "관계",
            "src": "stem",
            "quote": "a와 b에 대한 식으로 나타내시오"
          }
        ],
        "method": [
          {
            "term": "로그",
            "src": "solution",
            "quote": "2\\log 2 + \\log 3"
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
    "content": "연립방정식 $\\begin{cases} x y^2 = 1 \\\\ \\log_3 x + (\\log_3 y)^2 = 8 \\end{cases}$을 만족하는 실수 $x, y$의 순서쌍 $(x, y)$를 모두 구하시오.",
    "choices": [],
    "answer": "$\\left(\\dfrac{1}{6561},\\ 81\\right)$, $\\left(81,\\ \\dfrac{1}{9}\\right)$",
    "solution": "진수 조건에 의하여 $x > 0$, $y > 0$이다.\n첫 번째 식 $xy^2 = 1$의 양변에 밑이 $3$인 로그를 취하면\n$$\\log_3 x + 2\\log_3 y = 0 \\implies \\log_3 x = -2\\log_3 y$$\n$\\log_3 y = t$라 하고 두 번째 식에 대입하면\n$$\\begin{aligned}\n-2t + t^2 &= 8 \\\\\nt^2 - 2t - 8 &= 0 \\\\\n(t - 4)(t + 2) &= 0\n\\end{aligned}$$\n따라서 $t = 4$ 또는 $t = -2$이다.\n1) $t = 4$일 때: $\\log_3 y = 4 \\implies y = 3^4 = 81$, $\\log_3 x = -8 \\implies x = 3^{-8} = \\dfrac{1}{6561}$\n2) $t = -2$일 때: $\\log_3 y = -2 \\implies y = 3^{-2} = \\dfrac{1}{9}$, $\\log_3 x = 4 \\implies x = 3^4 = 81$\n두 경우 모두 $x > 0, y > 0$을 만족하므로 구하는 순서쌍은 $\\left(\\dfrac{1}{6561},\\ 81\\right)$, $\\left(81,\\ \\dfrac{1}{9}\\right)$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수와 로그가 섞인 연립방정식의 해를 구하는 순수 수식 서답형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "첫째 식에 로그를 취해 이차방정식으로 치환해 푸는 순수 대수 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "곱의 식에 로그를 취해 연립로그방정식으로 환원한 뒤 이차방정식과 지수 복원을 수행하는 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "$xy^2=1$에 밑이 $3$인 로그를 취해 $\\log_3 x = -2\\log_3 y$로 소거한 뒤 $\\log_3 y=t$에 대한 이차방정식을 푼다.",
    "decisiveStep": "$t^2-2t-8=0$에서 $t=4, -2$를 얻어 두 순서쌍 $(x, y)$를 복원하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그방정식",
      "l4": "치환"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-090은 ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "given": [
          {
            "term": "연립방정식",
            "src": "stem",
            "quote": "xy^2=1, \\log_3 x + (\\log_3 y)^2 = 8"
          }
        ],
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
            "quote": "\\log_3 y = t"
          }
        ],
        "condition": [
          {
            "term": "진수조건",
            "src": "solution",
            "quote": "x > 0, y > 0"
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
    "questionType": "서답형",
    "score": 6,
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
    "content": "중심각을 공유하는 두 부채꼴 $\\mathrm{OAB}$, $\\mathrm{OCD}$에서 점 $\\mathrm{C}$와 $\\mathrm{D}$는 각각 선분 $\\mathrm{OA}$와 $\\mathrm{OB}$의 내부에 있다. 두 호 $\\mathrm{AB}$, $\\mathrm{CD}$와 두 선분 $\\mathrm{AC}$, $\\mathrm{BD}$로 둘러싸인 부분의 둘레는 $64$이다. 이 부분의 넓이가 최대가 될 때 $\\overline{\\mathrm{AC}}$의 길이를 구하시오.",
    "choices": [],
    "answer": "16",
    "solution": "두 부채꼴의 공통 중심각의 크기를 $\\theta$ ($\\theta > 0$), 작은 부채꼴 $\\mathrm{OCD}$의 반지름을 $r_1$, 큰 부채꼴 $\\mathrm{OAB}$의 반지름을 $r_2$ ($r_2 > r_1$)라 하자.\n구하는 선분 $\\mathrm{AC}$의 길이를 $x = r_2 - r_1$ ($x > 0$)이라 하면 도형 $\\mathrm{ABDC}$의 둘레의 길이는\n$$r_1\\theta + r_2\\theta + 2(r_2 - r_1) = (r_1 + r_2)\\theta + 2x = 64$$\n이므로 $(r_1 + r_2)\\theta = 64 - 2x$이다. (단, $0 < x < 32$)\n한편 도형 $\\mathrm{ABDC}$의 넓이 $S$는\n$$\\begin{aligned}\nS &= \\frac{1}{2}r_2^2\\theta - \\frac{1}{2}r_1^2\\theta \\\\\n&= \\frac{1}{2}(r_2 - r_1)(r_1 + r_2)\\theta \\\\\n&= \\frac{1}{2}x(64 - 2x) \\\\\n&= -x^2 + 32x \\\\\n&= -(x - 16)^2 + 256\n\\end{aligned}$$\n따라서 $x = 16$일 때 넓이 $S$가 최대가 되므로 선분 $\\mathrm{AC}$의 길이는 $16$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "중심각을 공유하는 동심 두 부채꼴의 띠 도형 ABDC 작도(PLANE_FIGURE_v1 호 2개)",
      "spec": "중심 O를 공유하고 중심각 θ를 갖는 작은 부채꼴 OCD(반지름 r1)와 큰 부채꼴 OAB(반지름 r2)를 그린다. 점 C는 선분 OA 위에, 점 D는 선분 OB 위에 놓이며 호 CD와 호 AB가 그려진다. 면 채움은 하지 않는다."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "동심 두 부채꼴 도형에 반지름 r1, r2 및 선분 AC=x 라벨·중심각 θ 표기",
      "spec": "발문 도형에 중심각 θ 표식과 반지름 OC=r1, OA=r2, 그리고 선분 AC=x, BD=x의 길이 라벨을 추가한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 변수 $r_1, r_2, \\theta$를 $x=r_2-r_1$과 $(r_1+r_2)\\theta$로 묶어 일변수 이차함수의 최대 문제로 환원하는 문항이다.",
    "level": "중",
    "primaryMethod": "$x=r_2-r_1$로 두고 둘레 $64=(r_1+r_2)\\theta+2x$를 넓이 $S=\\frac{1}{2}x(r_1+r_2)\\theta$에 대입해 이차함수의 최댓값 조건 $x=16$을 구한다.",
    "decisiveStep": "넓이 식 $\\frac{1}{2}(r_2^2-r_1^2)\\theta$를 합차 인수분해해 $(r_1+r_2)\\theta=64-2x$를 한 번에 대입하는 단계",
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
            "quote": "도형 ABDC의 둘레의 길이가 64"
          }
        ],
        "goal": [
          {
            "term": "길이",
            "src": "stem",
            "quote": "선분 AC의 길이를 구하시오"
          }
        ],
        "method": [
          {
            "term": "합차공식",
            "src": "solution",
            "quote": "\\frac{1}{2}(r_2-r_1)(r_1+r_2)\\theta"
          },
          {
            "term": "이차함수",
            "src": "solution",
            "quote": "-(x-16)^2 + 256"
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
    "image": "assets/images/25_매산고_1학기_중간_고2_대수_유사6/q18-problem.svg",
    "imageAlt": "안쪽 호 CD와 바깥쪽 호 AB, 두 호를 잇는 AC와 BD가 둘러싼 부분의 개략도다. 길이와 각의 수치를 적지 않았다.",
    "solutionImage": "assets/images/25_매산고_1학기_중간_고2_대수_유사6/q18-solution.svg",
    "solutionImageCaption": "안쪽과 바깥쪽 반지름의 차가 AC와 BD의 공통 길이 x이다."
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
    "content": "함수 $f(x) = a^x + a^{-x}$ ($a > 0$, $a \\neq 1$)과 실수 $k$에 대하여 $f(2k) = 14$일 때, $f(3k)$의 값을 구하시오.",
    "choices": [],
    "answer": "52",
    "solution": "$f(2k) = a^{2k} + a^{-2k} = 14$이므로\n$$\\begin{aligned}\n(a^k + a^{-k})^2 &= a^{2k} + a^{-2k} + 2 \\\\\n&= 14 + 2 = 16\n\\end{aligned}$$\n$a > 0$이므로 $a^k + a^{-k} > 0$이고, 따라서 $a^k + a^{-k} = 4$이다.\n이를 이용하여 $f(3k)$를 구하면\n$$\\begin{aligned}\nf(3k) &= a^{3k} + a^{-3k} \\\\\n&= (a^k + a^{-k})^3 - 3(a^k + a^{-k}) \\\\\n&= 4^3 - 3 \\times 4 \\\\\n&= 64 - 12 = 52\n\\end{aligned}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수함수의 대칭 합 식에서 곱셈 공식 변형으로 값을 구하는 순수 수식 서답형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "제곱식과 세제곱식 변형만으로 완결되는 순수 대수 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱식에서 $a^k+a^{-k}$의 값을 구한 뒤 세제곱 항등식으로 연결하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "$a^{2k}+a^{-2k}=14$에서 양수 조건으로 $a^k+a^{-k}=4$를 먼저 구한 뒤 세제곱 변형으로 $f(3k)=52$를 계산한다.",
    "decisiveStep": "$(a^k+a^{-k})^2=16$에서 $a^k+a^{-k}>0$을 근거로 $4$를 취하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수법칙",
      "l4": "조건식"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-072는 ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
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
            "quote": "f(x)=a^x+a^{-x}, f(2k)=14"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "f(3k)의 값을 구하시오"
          }
        ],
        "method": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "(a^k+a^{-k})^3 - 3(a^k+a^{-k})"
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
    "content": "이차방정식 $x^2 - 2ax + a = 0$의 두 근이 $\\sin\\theta$, $\\cos\\theta$이다. 이때 실수 $a$의 값과 $\\sin^3\\theta + \\cos^3\\theta$의 값을 구하시오.",
    "choices": [],
    "answer": "$a = \\dfrac{1-\\sqrt{5}}{4}$, $\\sin^3\\theta + \\cos^3\\theta = \\dfrac{-1-\\sqrt{5}}{4}$",
    "solution": "이차방정식 $x^2 - 2ax + a = 0$의 두 근이 $\\sin\\theta$, $\\cos\\theta$이므로 근과 계수의 관계에 의하여\n$$\\sin\\theta + \\cos\\theta = 2a, \\qquad \\sin\\theta\\cos\\theta = a$$\n$\\sin^2\\theta + \\cos^2\\theta = 1$을 이용하면\n$$\\begin{aligned}\n(\\sin\\theta + \\cos\\theta)^2 - 2\\sin\\theta\\cos\\theta &= 1 \\\\\n4a^2 - 2a - 1 &= 0 \\\\\na &= \\frac{1 \\pm \\sqrt{5}}{4}\n\\end{aligned}$$\n한편 $\\sin\\theta$, $\\cos\\theta$가 실수이므로 판별식 $D \\ge 0$이어야 한다.\n$$\\frac{D}{4} = a^2 - a = a(a - 1) \\ge 0 \\implies a \\le 0 \\;\\text{또는}\\; a \\ge 1$$\n$0 < \\dfrac{1+\\sqrt{5}}{4} < 1$이므로 $a = \\dfrac{1 - \\sqrt{5}}{4}$이다.\n이제 $\\sin^3\\theta + \\cos^3\\theta$의 값을 구하면 ($4a^2 = 2a + 1$이므로 $2a^2 = a + \\dfrac{1}{2}$)\n$$\\begin{aligned}\n\\sin^3\\theta + \\cos^3\\theta &= (\\sin\\theta + \\cos\\theta)^3 - 3\\sin\\theta\\cos\\theta(\\sin\\theta + \\cos\\theta) \\\\\n&= (2a)^3 - 3a(2a) \\\\\n&= 2a(4a^2 - 3a) \\\\\n&= 2a(1 - a) = 2a - 2a^2 \\\\\n&= 2a - \\left(a + \\frac{1}{2}\\right) = a - \\frac{1}{2} \\\\\n&= \\frac{1 - \\sqrt{5}}{4} - \\frac{2}{4} = \\frac{-1 - \\sqrt{5}}{4}\n\\end{aligned}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계 및 삼각함수 항등식을 결합하는 순수 수식 서답형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 실근 조건으로 $a$를 좁힌 뒤 차수 낮춤으로 세제곱 합을 구하는 순수 대수 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각함수 제곱관계와 이차방정식 실근 판별식을 동시에 체크해야 정확한 $a$가 결정되는 문항이다.",
    "level": "중",
    "primaryMethod": "근과 계수의 관계 $\\sin\\theta+\\cos\\theta=2a, \\sin\\theta\\cos\\theta=a$를 $\\sin^2\\theta+\\cos^2\\theta=1$에 대입하고 판별식 $D\\ge 0$으로 $a$를 확정해 세제곱 합을 구한다.",
    "decisiveStep": "실근 조건 $a(a-1)\\ge 0$을 통해 $0<\\frac{1+\\sqrt{5}}{4}<1$을 탈락시키고 $a=\\frac{1-\\sqrt{5}}{4}$만 남기는 단계",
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
            "term": "이차방정식",
            "src": "stem",
            "quote": "x^2 - 2ax + a = 0"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "실수 a의 값과 \\sin^3\\theta + \\cos^3\\theta의 값"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "\\sin\\theta+\\cos\\theta=2a, \\sin\\theta\\cos\\theta=a"
          },
          {
            "term": "판별식",
            "src": "solution",
            "quote": "a(a-1) \\ge 0"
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
    "content": "[서답형 6번] 방정식 $\\log_2\\{x^2 + (a+1)x - 2a + 5\\} - \\log_2 x = 0$이 오직 한 개의 근을 갖기 위한 실수 $a$의 조건을 구하시오.",
    "choices": [],
    "answer": "$a = -10$ 또는 $a > \\dfrac{5}{2}$",
    "solution": "진수 조건에 의하여 $x > 0$이고 $x^2 + (a+1)x - 2a + 5 > 0$이다.\n주어진 방정식을 정리하면\n$$\\begin{aligned}\n\\log_2\\{x^2 + (a+1)x - 2a + 5\\} &= \\log_2 x \\\\\nx^2 + (a+1)x - 2a + 5 &= x \\\\\nx^2 + ax - 2a + 5 &= 0 \\quad \\cdots \\text{㉠}\n\\end{aligned}$$\n이차방정식 ㉠의 근이 $x > 0$이면 $x^2 + (a+1)x - 2a + 5 = x > 0$이므로 두 번째 진수 조건도 자동으로 성립한다.\n따라서 ㉠이 오직 한 개의 양의 실근을 가질 조건을 구하면 다음과 같다.\n1) ㉠이 양의 중근을 갖는 경우:\n   판별식 $D = a^2 - 4(-2a + 5) = a^2 + 8a - 20 = (a + 10)(a - 2) = 0$에서 $a = -10$ 또는 $a = 2$이다.\n   - $a = -10$일 때: $x^2 - 10x + 25 = (x-5)^2 = 0 \\implies x = 5 > 0$ (성립)\n   - $a = 2$일 때: $x^2 + 2x + 1 = (x+1)^2 = 0 \\implies x = -1 \\le 0$ (성립하지 않음)\n2) ㉠이 한 개의 양의 실근과 한 개의 $0$ 이하의 실근을 갖는 경우:\n   - 두 근의 곱이 음수일 때: $-2a + 5 < 0 \\implies a > \\dfrac{5}{2}$\n   - $x = 0$이 근일 때: $-2a + 5 = 0 \\implies a = \\dfrac{5}{2}$이면 $x^2 + \\dfrac{5}{2}x = 0$으로 다른 근 $x = -\\dfrac{5}{2} < 0$이므로 양의 실근이 없다.\n1), 2)에 의하여 구하는 실수 $a$의 조건은 $a = -10$ 또는 $a > \\dfrac{5}{2}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그방정식이 양의 실근을 오직 하나 가질 매개변수 조건을 분류하는 순수 수식 서답형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "중근의 부호 판별과 근의 곱 부호($-2a+5<0$ 및 $x=0$ 경계)로 완결되는 순수 대수 풀이이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "진수 조건 $x>0$에 따라 이차방정식의 중근 부호 판별과 두 근의 부호 분류($x=0$ 경계 포함)를 모두 수행해야 하는 고난도 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "로그방정식을 $x>0$ 조건의 $x^2+ax-2a+5=0$으로 고친 뒤 양의 중근($a=-10$)과 서로 다른 부호의 두 근($a>5/2$)으로 경우를 나눈다.",
    "decisiveStep": "중근 $a=2$가 음근 $x=-1$이어서 탈락하고 $a=5/2$에서도 양근이 없음을 경계 검증하는 단계",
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
      "format": "조건",
      "slots": {
        "given": [
          {
            "term": "로그방정식",
            "src": "stem",
            "quote": "\\log_2\\{x^2+(a+1)x-2a+5\\}-\\log_2 x=0"
          }
        ],
        "goal": [
          {
            "term": "조건",
            "src": "stem",
            "quote": "실수 a의 조건을 구하시오"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "D = (a+10)(a-2) = 0"
          },
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "양의 중근 / 한 양근과 0 이하 근"
          }
        ],
        "condition": [
          {
            "term": "진수조건",
            "src": "solution",
            "quote": "x > 0"
          },
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 a"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/25_매산고_1학기_중간_고2_대수_유사6/q21-solution.svg",
    "solutionImageCaption": "가로축 오른쪽에 놓인 근만 로그방정식의 해가 된다."
  }
];
