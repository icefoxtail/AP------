window.examTitle = "26_효천고_1학기_중간_고2_대수_유사5";
window.examDisplayTitle = "26_효천고_1학기_중간_고2_대수_유사3";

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
    "content": "$7^3\\times 7^{-\\frac{5}{2}}\\times 7^{\\frac{1}{2}}=7^x$일 때, $x$의 값은?",
    "choices": [
      "$-3$",
      "$-2$",
      "$-1$",
      "$0$",
      "$1$"
    ],
    "answer": "⑤",
    "solution": "$\\begin{aligned}7^3\\times 7^{-\\frac{5}{2}}\\times 7^{\\frac{1}{2}} &= 7^{3-\\frac{5}{2}+\\frac{1}{2}} = 7^1\\end{aligned}$\n따라서 $x=1$이므로 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수법칙 단순 계산 문항으로 도형이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "지수의 덧셈 계산으로 풀이가 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "같은 밑의 지수 곱셈에서 지수를 바로 더하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "밑이 $7$로 같으므로 지수법칙을 적용해 지수끼리 합산한다.",
    "decisiveStep": "$3-\\frac{5}{2}+\\frac{1}{2}=1$을 계산한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수법칙",
      "l4": "유리수 지수 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "미지수 구하기",
      "slots": {
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "x의 값은?"
          }
        ],
        "method": [
          {
            "term": "지수법칙",
            "src": "solution",
            "quote": "7^{3-\\frac{5}{2}+\\frac{1}{2}}=7^1"
          }
        ],
        "given": [
          {
            "term": "지수",
            "src": "stem",
            "quote": "7^3\\times 7^{-\\frac{5}{2}}\\times 7^{\\frac{1}{2}}=7^x"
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
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_LOG",
    "category": "지수",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "다음 중 식을 간단히 한 것으로 옳지 않은 것은?",
    "choices": [
      "$(16^{0.25})^3=8$",
      "$5^{\\sqrt{3}+2}\\div 5^{\\sqrt{3}-1}=125$",
      "$(3^2\\times 2)^{\\frac{2}{3}}\\times\\sqrt[3]{3^2\\times 2^{-2}}=9$",
      "$\\log_{\\sqrt{3}}\\dfrac{1}{27}=-\\dfrac{3}{2}$",
      "$\\log_3 7\\times\\log_7 81=4$"
    ],
    "answer": "④",
    "solution": "$\\begin{aligned}\\text{① } &(16^{0.25})^3 = (2^4)^{\\frac{1}{4}\\times 3} = 2^3 = 8 \\quad (\\text{참}) \\\\\\text{② } &5^{\\sqrt{3}+2}\\div 5^{\\sqrt{3}-1} = 5^{(\\sqrt{3}+2)-(\\sqrt{3}-1)} = 5^3 = 125 \\quad (\\text{참}) \\\\\\text{③ } &(3^2\\times 2)^{\\frac{2}{3}}\\times(3^2\\times 2^{-2})^{\\frac{1}{3}} = 3^{\\frac{4}{3}+\\frac{2}{3}}\\times 2^{\\frac{2}{3}-\\frac{2}{3}} = 3^2 = 9 \\quad (\\text{참}) \\\\\\text{④ } &\\log_{\\sqrt{3}}\\frac{1}{27} = \\log_{3^{\\frac{1}{2}}} 3^{-3} = \\frac{-3}{\\frac{1}{2}} = -6 \\neq -\\frac{3}{2} \\quad (\\text{거짓}) \\\\\\text{⑤ } &\\log_3 7\\times\\log_7 3^4 = 4(\\log_3 7\\times\\log_7 3) = 4 \\quad (\\text{참})\\end{aligned}$\n따라서 옳지 않은 것은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수와 로그 기본 연산 판별 문항으로 도형이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "지수법칙과 로그 성질 계산으로 풀이가 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수법칙과 로그의 성질을 각 보기마다 정확히 계산하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "각 보기의 지수·로그 식을 지수법칙과 밑의 거듭제곱 성질로 계산해 거짓을 찾는다.",
    "decisiveStep": "④에서 $\\log_{3^{1/2}}3^{-3}=\\frac{-3}{1/2}=-6$임을 확인한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수·로그의 계산",
      "l4": "계산 진위 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "옳지 않은 것 고르기",
      "slots": {
        "goal": [
          {
            "term": "판정",
            "src": "stem",
            "quote": "옳지 않은 것은?"
          }
        ],
        "method": [
          {
            "term": "밑변환",
            "src": "solution",
            "quote": "\\log_{3^{\\frac{1}{2}}}3^{-3}=-6"
          }
        ],
        "given": [
          {
            "term": "로그",
            "src": "stem",
            "quote": "\\log_{\\sqrt{3}}\\frac{1}{27}=-\\frac{3}{2}"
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
    "score": 3.5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "대수",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-LOGARITHMIC_FUNCTION",
    "conceptClusterKey": "H22-A-01-LOGARITHMIC_FUNCTION",
    "category": "로그",
    "tags": [
      "H22-A-01",
      "H22-A-01-LOGARITHMIC_FUNCTION",
      "H22-A-01-LOGARITHMIC_FUNCTION"
    ],
    "content": "$\\log 8.42=0.9253$일 때, $\\log x=3.9253$을 만족시키는 $x$의 값은?",
    "choices": [
      "$0.0842$",
      "$0.842$",
      "$84.2$",
      "$842$",
      "$8420$"
    ],
    "answer": "⑤",
    "solution": "$\\begin{aligned}\\log x &= 3.9253 = 3 + 0.9253 = \\log 10^3 + \\log 8.42 = \\log(8.42\\times 10^3) = \\log 8420\\end{aligned}$\n따라서 $x=8420$이므로 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "상용로그의 정수부분으로 자릿수를 구하는 문항으로 도형이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$3+\\log 8.42=\\log 8420$ 변환으로 풀이가 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상용로그의 정수부분과 소수부분에서 진수를 바로 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "상용로그의 정수부분 $3$과 소수부분 $0.9253$을 분리해 $x=8.42\\times 10^3$을 구한다.",
    "decisiveStep": "$3+\\log 8.42=\\log 8420$임을 계산한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "상용로그",
      "l4": "상용로그의 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단답 계산형",
      "slots": {
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "x의 값은?"
          }
        ],
        "method": [
          {
            "term": "상용로그",
            "src": "solution",
            "quote": "3+\\log 8.42=\\log 8420"
          }
        ],
        "given": [
          {
            "term": "상용로그",
            "src": "stem",
            "quote": "\\log 8.42=0.9253,\\; \\log x=3.9253"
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
    "score": 3.6,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "대수",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_LOG",
    "category": "삼각함수",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "두 상수 $a,b$에 대하여 $150^\\circ=a\\pi$, $b^\\circ=\\dfrac{2}{15}\\pi$일 때, $ab$의 값은?",
    "choices": [
      "$15$",
      "$20$",
      "$25$",
      "$30$",
      "$35$"
    ],
    "answer": "②",
    "solution": "$\\begin{aligned}150^\\circ &= 150\\times\\frac{\\pi}{180} = \\frac{5}{6}\\pi \\implies a = \\frac{5}{6} \\\\\\frac{2}{15}\\pi &= \\frac{2}{15}\\times 180^\\circ = 24^\\circ \\implies b = 24 \\\\ab &= \\frac{5}{6}\\times 24 = 20\\end{aligned}$\n따라서 구하는 값은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "육십분법과 호도법 상호 변환 문항으로 도형이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$\\pi=180^\\circ$ 비례 계산으로 풀이가 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "호도법과 육십분법의 기본 변환을 수행하는 문항이다.",
    "level": "하",
    "primaryMethod": "육십분법과 호도법 관계 $\\pi=180^\\circ$를 이용해 $a$와 $b$를 각각 구한 뒤 곱한다.",
    "decisiveStep": "$a=\\frac{5}{6}, b=24$를 구한다.",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "호도법",
      "l4": "호도법과 육십분법 변환"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단답 계산형",
      "slots": {
        "goal": [
          {
            "term": "곱",
            "src": "stem",
            "quote": "ab의 값은?"
          }
        ],
        "method": [
          {
            "term": "비례",
            "src": "solution",
            "quote": "150\\times\\frac{\\pi}{180}"
          }
        ],
        "given": [
          {
            "term": "각",
            "src": "stem",
            "quote": "150^\\circ=a\\pi, b^\\circ=\\frac{2}{15}\\pi"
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
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_FUNCTION",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_FUNCTION",
    "category": "삼각함수",
    "tags": [
      "H22-A-04",
      "H22-A-04-TRIGONOMETRIC_FUNCTION",
      "H22-A-04-TRIGONOMETRIC_FUNCTION"
    ],
    "content": "$\\cos\\theta=\\dfrac{8}{17}$일 때, $\\tan\\theta$의 값은? (단, $\\dfrac{3}{2}\\pi<\\theta<2\\pi$)",
    "choices": [
      "$-\\dfrac{8}{15}$",
      "$-\\dfrac{15}{8}$",
      "$0$",
      "$\\dfrac{8}{15}$",
      "$\\dfrac{15}{8}$"
    ],
    "answer": "②",
    "solution": "$\\dfrac{3}{2}\\pi<\\theta<2\\pi$이므로 $\\theta$는 제$4$사분면의 각이고 $\\sin\\theta<0$이다.\n$\\begin{aligned}\\sin\\theta &= -\\sqrt{1-\\cos^2\\theta} = -\\sqrt{1-\\left(\\frac{8}{17}\\right)^2} = -\\sqrt{\\frac{225}{289}} = -\\frac{15}{17} \\\\\\tan\\theta &= \\frac{\\sin\\theta}{\\cos\\theta} = \\frac{-\\frac{15}{17}}{\\frac{8}{17}} = -\\frac{15}{8}\\end{aligned}$\n따라서 구하는 값은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각함수 값과 사분면 조건으로 탄젠트를 구하는 문항으로 도형이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$\\sin^2\\theta+\\cos^2\\theta=1$과 제4사분면 부호 판정으로 풀이가 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "코사인 값과 사분면 조건에서 탄젠트 값을 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$\\sin^2\\theta+\\cos^2\\theta=1$에서 제4사분면 부호로 $\\sin\\theta=-\\frac{15}{17}$을 구해 $\\tan\\theta$를 계산한다.",
    "decisiveStep": "제4사분면에서 $\\sin\\theta<0$임을 반영한다.",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수 사이의 관계",
      "l4": "부호와 삼각함수 값"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단답 계산형",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "\\tan\\theta의 값은?"
          }
        ],
        "method": [
          {
            "term": "삼각함수의상호관계",
            "src": "solution",
            "quote": "\\tan\\theta=\\frac{\\sin\\theta}{\\cos\\theta}"
          }
        ],
        "given": [
          {
            "term": "등식",
            "src": "stem",
            "quote": "\\cos\\theta=\\frac{8}{17}"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "stem",
            "quote": "\\frac{3}{2}\\pi<\\theta<2\\pi"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/26_효천고_1학기_중간_고2_대수_유사5/q05-solution.svg",
    "solutionImageAlt": "양의 가로 방향으로 8, 아래로 15만큼 떨어진 점 P와 원점을 잇는다. 세로변의 길이는 15이지만 세로좌표 방향은 음수이다.",
    "solutionImageCaption": "제4사분면의 8–15–17 직각삼각형"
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
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_LOG",
    "category": "지수",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "겉넓이가 $500\\pi$인 구의 반지름의 길이가 $\\sqrt[n]{5^m}$일 때, 서로소인 두 자연수 $m,n$에 대하여 $m-n$의 값은?",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "①",
    "solution": "구의 반지름의 길이를 $r$이라 하면 겉넓이가 $500\\pi$이므로\n$\\begin{aligned}4\\pi r^2 &= 500\\pi \\implies r^2 = 125 = 5^3 \\\\r &= 5^{\\frac{3}{2}} = \\sqrt[2]{5^3} \\quad (r>0)\\end{aligned}$\n$m,n$은 서로소인 자연수이므로 $m=3, n=2$이다. 따라서 $m-n=3-2=1$이므로 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "구의 겉넓이 공식으로 반지름을 거듭제곱근으로 나타내는 문항으로 도형이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$4\\pi r^2=500\\pi$ 방정식 풀이로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "구의 겉넓이 공식과 거듭제곱근 표현을 연결하는 중 난이도 문항이다.",
    "level": "중",
    "primaryMethod": "구의 겉넓이 $4\\pi r^2=500\\pi$에서 $r=5^{\\frac{3}{2}}=\\sqrt[2]{5^3}$을 구해 $m,n$을 정한다.",
    "decisiveStep": "$r^2=5^3$에서 $r=5^{\\frac{3}{2}}$으로 유리수 지수 변환을 수행한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "거듭제곱근",
      "l4": "도형 공식과의 결합"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단답 계산형",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "m-n의 값은?"
          }
        ],
        "method": [
          {
            "term": "겉넓이",
            "src": "stem",
            "quote": "겉넓이가 500\\pi인 구"
          }
        ],
        "given": [
          {
            "term": "거듭제곱근",
            "src": "stem",
            "quote": "\\sqrt[n]{5^m}"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "서로소인 두 자연수 m,n"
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
    "content": "두 수 $64^{\\frac{2}{n}}$, $49^{\\frac{3}{n+2}}$이 모두 자연수가 되도록 하는 모든 정수 $n$의 값의 합은?",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "②",
    "solution": "$\\begin{aligned}64^{\\frac{2}{n}} &= (2^6)^{\\frac{2}{n}} = 2^{\\frac{12}{n}}, \\quad 49^{\\frac{3}{n+2}} = (7^2)^{\\frac{3}{n+2}} = 7^{\\frac{6}{n+2}}\\end{aligned}$\n두 수가 모두 자연수가 되려면 $\\dfrac{12}{n}$과 $\\dfrac{6}{n+2}$이 모두 자연수이어야 한다.\n$n$은 $12$의 양의 약수이므로 $n\\in\\{1, 2, 3, 4, 6, 12\\}$이고,\n$n+2$는 $6$의 양의 약수이므로 $n+2\\in\\{1, 2, 3, 6\\} \\implies n\\in\\{-1, 0, 1, 4\\}$이다.\n두 조건을 동시에 만족하는 정수 $n$은 $1, 4$이므로 합은 $1+4=5$이다. 따라서 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "유리수 지수가 자연수가 되는 약수 조건 문항으로 도형이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "소인수의 지수 약수 집합 교집합으로 풀이가 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 거듭제곱이 동시에 자연수가 되도록 약수 조건을 연립하는 중 난이도 문항이다.",
    "level": "중",
    "primaryMethod": "밑을 $2, 7$로 고친 뒤 지수 $\\frac{12}{n}, \\frac{6}{n+2}$가 모두 자연수가 되는 공통 정수 $n$을 구한다.",
    "decisiveStep": "$12$의 양의 약수와 $6$의 양의 약수에서 $2$를 뺀 집합의 교집합 $\\{1, 4\\}$를 찾는다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수의 확장",
      "l4": "자연수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "합 구하기",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "모든 정수 n의 값의 합은?"
          }
        ],
        "method": [
          {
            "term": "약수",
            "src": "solution",
            "quote": "12의 양의 약수"
          }
        ],
        "given": [
          {
            "term": "지수",
            "src": "stem",
            "quote": "64^{\\frac{2}{n}}, 49^{\\frac{3}{n+2}}"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "모두 자연수가 되도록"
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
    "score": 3.9,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "대수",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-LOGARITHMIC_FUNCTION",
    "conceptClusterKey": "H22-A-01-LOGARITHMIC_FUNCTION",
    "category": "로그",
    "tags": [
      "H22-A-01",
      "H22-A-01-LOGARITHMIC_FUNCTION",
      "H22-A-01-LOGARITHMIC_FUNCTION"
    ],
    "content": "$\\log_2 5=a$, $\\log_5 3=b$, $\\log_5 7=c$일 때, $\\log_3 70$을 $a,b,c$에 대한 식으로 나타낸 것은?",
    "choices": [
      "$\\dfrac{1+a+ac}{ab}$",
      "$\\dfrac{1+b+bc}{ab}$",
      "$\\dfrac{1+ab+ac}{ab}$",
      "$\\dfrac{a+b+c}{ab}$",
      "$\\dfrac{1+ac}{ab}$"
    ],
    "answer": "①",
    "solution": "$\\log_2 5=a$에서 $\\log_5 2=\\dfrac{1}{a}$이다.\n밑변환 공식에 의해 밑을 $5$로 바꾸면\n$\\begin{aligned}\\log_3 70 &= \\frac{\\log_5(2\\times 5\\times 7)}{\\log_5 3} = \\frac{\\log_5 2 + \\log_5 5 + \\log_5 7}{\\log_5 3} \\\\&= \\frac{\\frac{1}{a}+1+c}{b} = \\frac{1+a+ac}{ab}\\end{aligned}$\n따라서 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그의 밑변환 문항으로 도형이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "밑을 $5$로 통일한 분수식 정리로 풀이가 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 로그 조건을 공통 밑 $5$로 변환해 소인수분해된 진수를 전개하는 중 난이도 문항이다.",
    "level": "중",
    "primaryMethod": "밑을 $5$로 통일하고 $70=2\\times 5\\times 7$을 분해해 $a,b,c$로 표현한다.",
    "decisiveStep": "$\\log_5 2=\\frac{1}{a}$와 $\\log_5 5=1$을 대입해 번분수식을 정리한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "밑변환 공식",
      "l4": "문자로 나타내기"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "식 나타내기",
      "slots": {
        "goal": [
          {
            "term": "변환",
            "src": "stem",
            "quote": "a,b,c에 대한 식으로 나타낸 것은?"
          }
        ],
        "method": [
          {
            "term": "밑변환",
            "src": "solution",
            "quote": "\\frac{\\log_5(2\\times 5\\times 7)}{\\log_5 3}"
          }
        ],
        "given": [
          {
            "term": "로그",
            "src": "stem",
            "quote": "\\log_2 5=a, \\log_5 3=b, \\log_5 7=c"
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
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "대수",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-LOGARITHMIC_FUNCTION",
    "conceptClusterKey": "H22-A-01-LOGARITHMIC_FUNCTION",
    "category": "로그",
    "tags": [
      "H22-A-01",
      "H22-A-01-LOGARITHMIC_FUNCTION",
      "H22-A-01-LOGARITHMIC_FUNCTION"
    ],
    "content": "어느 약을 복용하면 몸속에 남아 있는 약의 성분은 $5$시간마다 $25\\%$씩 감소한다고 한다. 이 약을 복용한 후 몸속에 남아 있는 약의 성분이 처음의 $\\dfrac{1}{4}$ 이하가 되는 것은 최소 $x$시간 후부터이다. 이때 자연수 $x$의 값은? (단, $\\log 2=0.30$, $\\log 3=0.48$로 계산한다.)",
    "choices": [
      "$25$시간",
      "$20$시간",
      "$15$시간",
      "$10$시간",
      "$5$시간"
    ],
    "answer": "①",
    "solution": "처음 약의 성분을 $A$라 하면 $x$시간 후 남아 있는 약의 성분은 $A(0.75)^{\\frac{x}{5}}$이므로\n$\\begin{aligned}A\\left(\\frac{3}{4}\\right)^{\\frac{x}{5}} &\\le \\frac{1}{4}A \\implies \\left(\\frac{3}{4}\\right)^{\\frac{x}{5}} \\le \\frac{1}{4}\\end{aligned}$\n양변에 상용로그를 취하면\n$\\begin{aligned}\\frac{x}{5}(\\log 3 - 2\\log 2) &\\le -2\\log 2 \\\\\\frac{x}{5}(0.48 - 0.60) &\\le -0.60 \\\\-0.12\\times\\frac{x}{5} &\\le -0.60 \\implies \\frac{x}{5} \\ge 5 \\implies x \\ge 25\\end{aligned}$\n따라서 최소 $25$시간 후부터이므로 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "상용로그를 이용한 지수감쇠 실생활 문장제 문항으로 도형이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "양변에 상용로그를 취한 일차부등식 풀이로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주기적 감소 비율을 지수부등식으로 세우고 상용로그 근사값으로 푸는 중 난이도 문항이다.",
    "level": "중",
    "primaryMethod": "$5$시간마다 $0.75$배가 되는 부등식 $(3/4)^{x/5}\\le 1/4$의 양변에 상용로그를 취해 푼다.",
    "decisiveStep": "$\\log\\frac{3}{4}=-0.12<0$으로 나눌 때 부등호 방향이 바뀜에 유의한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "상용로그",
      "l4": "지수감쇠 실생활"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "실생활 활용형",
      "slots": {
        "goal": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "최소 x시간 후부터"
          }
        ],
        "method": [
          {
            "term": "상용로그",
            "src": "solution",
            "quote": "\\log 3-2\\log 2=-0.12"
          }
        ],
        "given": [
          {
            "term": "지수감쇠",
            "src": "stem",
            "quote": "5시간마다 25\\%씩 감소"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/26_효천고_1학기_중간_고2_대수_유사5/q09-solution.svg",
    "solutionImageAlt": "가로축 n은 5시간 경과 횟수다. 20시간(n=4)과 25시간(n=5)의 비율을 1/4과 비교한다.",
    "solutionImageCaption": "지수 감소 곡선과 남은 비율 1/4"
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
    "courseKey": "대수",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_FUNCTION",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_FUNCTION",
    "category": "삼각함수",
    "tags": [
      "H22-A-04",
      "H22-A-04-TRIGONOMETRIC_FUNCTION",
      "H22-A-04-TRIGONOMETRIC_FUNCTION"
    ],
    "content": "$\\dfrac{\\pi}{2}<\\theta<\\pi$이고 $\\sin\\theta+\\cos\\theta=\\dfrac{1}{5}$일 때, $\\sin\\theta-\\cos\\theta$의 값은?",
    "choices": [
      "$-\\dfrac{7}{5}$",
      "$-\\dfrac{1}{5}$",
      "$\\dfrac{1}{5}$",
      "$\\dfrac{7}{5}$",
      "$\\dfrac{12}{5}$"
    ],
    "answer": "④",
    "solution": "$\\sin\\theta+\\cos\\theta=\\dfrac{1}{5}$의 양변을 제곱하면\n$\\begin{aligned}1 + 2\\sin\\theta\\cos\\theta &= \\frac{1}{25} \\implies 2\\sin\\theta\\cos\\theta = -\\frac{24}{25} \\\\(\\sin\\theta-\\cos\\theta)^2 &= 1 - 2\\sin\\theta\\cos\\theta = 1 + \\frac{24}{25} = \\frac{49}{25}\\end{aligned}$\n$\\dfrac{\\pi}{2}<\\theta<\\pi$에서 $\\sin\\theta>0$, $\\cos\\theta<0$이므로 $\\sin\\theta-\\cos\\theta>0$이다.\n따라서 $\\sin\\theta-\\cos\\theta=\\dfrac{7}{5}$이므로 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각함수의 합과 차 관계식 문항으로 도형이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "제곱 전개와 제2사분면 부호 판정으로 풀이가 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각함수의 합·차 제곱 변형과 사분면 부호 판별을 결합한 중 난이도 문항이다.",
    "level": "중",
    "primaryMethod": "주어진 합을 제곱해 $2\\sin\\theta\\cos\\theta$를 구한 뒤 $(\\sin\\theta-\\cos\\theta)^2$을 계산해 부호를 정한다.",
    "decisiveStep": "제2사분면에서 $\\sin\\theta>0, \\cos\\theta<0$이므로 $\\sin\\theta-\\cos\\theta>0$임을 확인한다.",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수 사이의 관계",
      "l4": "합과 차의 변형"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단답 계산형",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "\\sin\\theta-\\cos\\theta의 값은?"
          }
        ],
        "method": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "(\\sin\\theta-\\cos\\theta)^2=\\frac{49}{25}"
          }
        ],
        "given": [
          {
            "term": "등식",
            "src": "stem",
            "quote": "\\sin\\theta+\\cos\\theta=\\frac{1}{5}"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "stem",
            "quote": "\\frac{\\pi}{2}<\\theta<\\pi"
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
    "category": "지수",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "세 양수 $a,b,c$와 $0$이 아닌 세 실수 $x,y,z$가 $a^x=b^y=c^z=81$, $abc=27$을 만족시킬 때, $\\dfrac{1}{x}+\\dfrac{1}{y}+\\dfrac{1}{z}$의 값은?",
    "choices": [
      "$\\dfrac{1}{4}$",
      "$\\dfrac{1}{3}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{2}{3}$",
      "$\\dfrac{3}{4}$"
    ],
    "answer": "⑤",
    "solution": "$a^x=b^y=c^z=81$에서 $a=81^{\\frac{1}{x}}$, $b=81^{\\frac{1}{y}}$, $c=81^{\\frac{1}{z}}$이다.\n세 식을 변끼리 곱하면\n$\\begin{aligned}abc &= 81^{\\frac{1}{x}+\\frac{1}{y}+\\frac{1}{z}} = 27 \\\\3^{4\\left(\\frac{1}{x}+\\frac{1}{y}+\\frac{1}{z}\\right)} &= 3^3 \\implies 4\\left(\\frac{1}{x}+\\frac{1}{y}+\\frac{1}{z}\\right) = 3 \\\\\\frac{1}{x}+\\frac{1}{y}+\\frac{1}{z} &= \\frac{3}{4}\\end{aligned}$\n따라서 구하는 값은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연비 지수 식에서 역수 합을 구하는 문항으로 도형이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$a,b,c$를 $81$의 거듭제곱으로 바꾼 지수법칙으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 지수 등식의 역수 지수 변환과 밑 통일을 연결하는 중 난이도 문항이다.",
    "level": "중",
    "primaryMethod": "$a=81^{1/x}, b=81^{1/y}, c=81^{1/z}$로 표현해 $abc=27$에 대입하고 밑을 $3$으로 통일한다.",
    "decisiveStep": "$81^{1/x+1/y+1/z}=27$에서 $4(\\frac{1}{x}+\\frac{1}{y}+\\frac{1}{z})=3$을 얻는다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수법칙",
      "l4": "지수의 역수 합"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "합 구하기",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "\\frac{1}{x}+\\frac{1}{y}+\\frac{1}{z}의 값은?"
          }
        ],
        "method": [
          {
            "term": "지수법칙",
            "src": "solution",
            "quote": "81^{\\frac{1}{x}+\\frac{1}{y}+\\frac{1}{z}}=27"
          }
        ],
        "given": [
          {
            "term": "등식",
            "src": "stem",
            "quote": "a^x=b^y=c^z=81, abc=27"
          }
        ],
        "condition": [
          {
            "term": "양수",
            "src": "stem",
            "quote": "세 양수 a,b,c"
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
    "score": 4.5,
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
    "content": "상수 $a$ ($a>1$)에 대하여 곡선 $y=a^x-4$ 위의 점 중 제$1$사분면에 있는 점 $A$를 지나고 $y$축에 평행한 직선이 $x$축과 만나는 점을 $B$, 곡선 $y=a^x-4$의 점근선과 만나는 점을 $C$라 하자. $\\overline{AB}=\\overline{BC}$이고 삼각형 $AOC$의 넓이가 $16$일 때, $a\\times\\overline{OB}$의 값은? (단, $O$는 원점이다.)",
    "choices": [
      "$2^{\\frac{7}{4}}$",
      "$2^{\\frac{9}{4}}$",
      "$2^{\\frac{11}{4}}$",
      "$2^{\\frac{13}{4}}$",
      "$2^{\\frac{15}{4}}$"
    ],
    "answer": "③",
    "solution": "점 $B$의 좌표를 $(k,0)$ ($k>0$)이라 하면 곡선 $y=a^x-4$의 점근선은 $y=-4$이므로 $C(k,-4)$, $\\overline{BC}=4$이다.\n$\\overline{AB}=\\overline{BC}=4$이고 $A$는 제$1$사분면의 점이므로 $A(k,4)$, $\\overline{AC}=8$이다.\n삼각형 $AOC$의 밑변을 $\\overline{AC}=8$, 높이를 $\\overline{OB}=k$라 하면 넓이가 $16$이므로\n$\\begin{aligned}\\frac{1}{2}\\times 8\\times k &= 16 \\implies k = 4\\end{aligned}$\n점 $A(4,4)$가 곡선 $y=a^x-4$ 위의 점이므로 $a^4-4=4 \\implies a^4=8=2^3 \\implies a=2^{\\frac{3}{4}}$이다.\n따라서 $a\\times\\overline{OB}=2^{\\frac{3}{4}}\\times 4 = 2^{\\frac{3}{4}}\\times 2^2 = 2^{\\frac{11}{4}}$이므로 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수함수 곡선과 점근선 위 삼각형 넓이 문항으로 발문에 도형이 없다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "좌표 설정 $A(k,4), C(k,-4)$와 삼각형 넓이 공식으로 풀이가 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수함수 평행이동과 점근선, 삼각형 넓이를 결합해 밑 $a$를 구하는 중 난이도 문항이다.",
    "level": "중",
    "primaryMethod": "점근선 $y=-4$에서 $\\overline{BC}=4, A(k,4)$를 얻고 $\\triangle AOC$ 넓이로 $k=4$와 밑 $a$를 구한다.",
    "decisiveStep": "$A(4,4)$를 $y=a^x-4$에 대입해 $a^4=8$을 얻는다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 그래프",
      "l4": "점근선과 도형의 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "곱 구하기",
      "slots": {
        "goal": [
          {
            "term": "곱",
            "src": "stem",
            "quote": "a\\times\\overline{OB}의 값은?"
          }
        ],
        "method": [
          {
            "term": "넓이",
            "src": "solution",
            "quote": "\\frac{1}{2}\\times 8\\times k=16"
          }
        ],
        "given": [
          {
            "term": "지수함수",
            "src": "stem",
            "quote": "곡선 y=a^x-4"
          }
        ],
        "condition": [
          {
            "term": "점근선",
            "src": "stem",
            "quote": "점근선과 만나는 점을 C"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/26_효천고_1학기_중간_고2_대수_유사5/q12-solution.svg",
    "solutionImageAlt": "A는 (4,4), B는 (4,0), C는 (4,−4)에 있다. 삼각형의 수직 밑변 AC 길이는 8이고, O에서 이 밑변까지 수평 높이 OB의 길이는 4이다.",
    "solutionImageCaption": "수직 밑변 AC와 수평 높이 OB",
    "image": "assets/images/26_효천고_1학기_중간_고2_대수_유사5/q12-problem.svg",
    "imageAlt": "곡선 위 A에서 내려오는 수직선이 x축에서 B, 아래쪽 점근선에서 C를 만난다. A, O, C를 이은 대표 개형이며 가로 수치나 밑 a는 표시하지 않았다."
  },
  {
    "id": 13,
    "sourceQid": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "questionType": "객관식",
    "score": 4.7,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "대수",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-03",
    "subUnitKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "conceptClusterKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "category": "로그",
    "tags": [
      "H22-A-03",
      "H22-A-03-LOGARITHMIC_FUNCTION",
      "H22-A-03-LOGARITHMIC_FUNCTION"
    ],
    "content": "자연수 $n$에 대하여 $\\dfrac{2\\log_2 n+1}{5}$의 값이 $3$ 이하의 자연수가 되도록 하는 모든 $n$의 값의 합은?",
    "choices": [
      "$128$",
      "$132$",
      "$136$",
      "$140$",
      "$144$"
    ],
    "answer": "②",
    "solution": "$\\dfrac{2\\log_2 n+1}{5}=k$ ($k\\in\\{1,2,3\\}$)이라 하면\n$\\begin{aligned}\\log_2 n &= \\frac{5k-1}{2} \\implies n = 2^{\\frac{5k-1}{2}}\\end{aligned}$\n$n$이 자연수가 되려면 $5k-1$이 짝수여야 하므로 $k$는 홀수($k=1, 3$)이다.\n$\\begin{aligned}k=1 &\\implies n = 2^2 = 4 \\\\k=3 &\\implies n = 2^7 = 128\\end{aligned}$\n따라서 모든 $n$의 값의 합은 $4+128=132$이므로 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그 식의 자연수 조건 문항으로 도형이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$k\\in\\{1,2,3\\}$ 대입과 지수 정수 판별로 풀이가 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그식의 값이 자연수가 되는 $n$ 중 자연수 조건을 만족하는 값만 선별하는 문항이다.",
    "level": "하",
    "primaryMethod": "주어진 식을 $k\\in\\{1,2,3\\}$으로 두고 $n=2^{\\frac{5k-1}{2}}$이 자연수가 되는 홀수 $k$만 고른다.",
    "decisiveStep": "$k=2$일 때 $n=2^{\\frac{9}{2}}$가 자연수가 아님을 제외한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 정의",
      "l4": "자연수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "합 구하기",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "모든 n의 값의 합은?"
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "k=1, k=3"
          }
        ],
        "given": [
          {
            "term": "로그",
            "src": "stem",
            "quote": "\\frac{2\\log_2 n+1}{5}"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "3 이하의 자연수"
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
    "category": "지수",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "$11$ 이하의 자연수 $n$과 실수 $k$에 대하여 방정식 $(x^n-2)(x^{2n}-2)=0$을 만족시키는 모든 실근의 곱을 $k$라 하자. $n+k$의 최댓값과 최솟값을 더하면 $a+b\\cdot 2^c$꼴로 나타낼 수 있을 때, $a+b+c$의 값은? (단, $a$는 자연수, $b=1$, $0<c<1$)",
    "choices": [
      "$\\dfrac{73}{10}$",
      "$\\dfrac{79}{10}$",
      "$\\dfrac{83}{10}$",
      "$\\dfrac{87}{10}$",
      "$\\dfrac{91}{10}$"
    ],
    "answer": "③",
    "solution": "$1\\le n\\le 11$인 자연수 $n$에 대하여 방정식 $(x^n-2)(x^{2n}-2)=0$의 실근의 곱 $k$는 $n$의 홀짝에 따라 달라진다.\n(i) $n$이 홀수일 때: $x^n=2$의 실근은 $2^{\\frac{1}{n}}$, $x^{2n}=2$의 실근은 $\\pm 2^{\\frac{1}{2n}}$이므로 $k=-2^{\\frac{1}{n}+\\frac{1}{2n}+\\frac{1}{2n}}=-2^{\\frac{2}{n}}$이다.\n(ii) $n$이 짝수일 때: $x^n=2$의 실근은 $\\pm 2^{\\frac{1}{n}}$, $x^{2n}=2$의 실근은 $\\pm 2^{\\frac{1}{2n}}$이므로 $k=(-2^{\\frac{2}{n}})(-2^{\\frac{1}{n}})=2^{\\frac{3}{n}}$이다.\n$1\\le n\\le 11$에서 $n+k$의 최댓값은 $n=10$ (짝수)일 때 $10+2^{\\frac{3}{10}}$, 최솟값은 $n=1$ (홀수)일 때 $1-2^2=-3$이다.\n(참고: $n=11$일 때 $11-2^{\\frac{2}{11}}<10<10+2^{\\frac{3}{10}}$이고, $n=3$일 때 $3-2^{\\frac{2}{3}}>-3$이다.)\n따라서 최댓값과 최솟값의 합은 $7+2^{\\frac{3}{10}}$이므로 $a=7, b=1, c=\\dfrac{3}{10}$이고, $a+b+c=7+1+\\dfrac{3}{10}=\\dfrac{83}{10}$이다. 즉, ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "고차방정식의 실근의 곱과 거듭제곱근 대소 비교 문항으로 도형이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$n$의 홀짝 분류 후 $n+k$ 값 비교로 풀이가 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "홀짝에 따른 실근의 곱 부호 변화와 $n=10, 11$ 대소 비교를 모두 수행하는 중상 난이도 문항이다.",
    "level": "상",
    "primaryMethod": "$n$이 홀수·짝수일 때 실근의 개수와 부호로부터 곱 $k$를 구하고 $n+k$의 최대·최소를 비교한다.",
    "decisiveStep": "$n=10$일 때 $10+2^{3/10}$이 $n=11$일 때 $11-2^{2/11}$보다 큼을 비교한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "거듭제곱근",
      "l4": "실근의 곱과 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "최대·최소 합 구하기",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "a+b+c의 값은?"
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "n이 홀수일 때, n이 짝수일 때"
          }
        ],
        "given": [
          {
            "term": "방정식",
            "src": "stem",
            "quote": "(x^n-2)(x^{2n}-2)=0"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "11 이하의 자연수 n"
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
    "score": 4.8,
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
    "content": "$a>0$인 실수 $a$에 대하여 두 곡선 $y=\\log_2\\left(-\\dfrac{8}{x}\\right)$, $y=\\log_2(x+6a)$가 만나는 두 점을 $A,B$라 하자. 선분 $AB$의 중점이 직선 $2x+2y+7=0$ 위에 있을 때, $a$의 값은?",
    "choices": [
      "$\\dfrac{2}{3}$",
      "$1$",
      "$\\dfrac{4}{3}$",
      "$\\dfrac{5}{3}$",
      "$2$"
    ],
    "answer": "④",
    "solution": "진수 조건에서 $-6a<x<0$이다. 두 곡선의 교점의 $x$좌표는\n$\\begin{aligned}-\\frac{8}{x} &= x+6a \\implies x^2+6ax+8 = 0\\end{aligned}$\n두 교점 $A(x_1,y_1)$, $B(x_2,y_2)$에 대하여 근과 계수의 관계에서 $x_1+x_2=-6a$, $x_1 x_2=8$이다.\n또한 $y_1+y_2=\\log_2\\left(-\\dfrac{8}{x_1}\\right)+\\log_2\\left(-\\dfrac{8}{x_2}\\right)=\\log_2\\left(\\dfrac{64}{x_1 x_2}\\right)=\\log_2 8=3$이다.\n따라서 선분 $AB$의 중점의 좌표는 $\\left(-3a,\\dfrac{3}{2}\\right)$이고, 이 점이 직선 $2x+2y+7=0$ 위에 있으므로\n$\\begin{aligned}2(-3a) + 2\\left(\\frac{3}{2}\\right) + 7 &= 0 \\implies -6a + 10 = 0 \\implies a = \\frac{5}{3}\\end{aligned}$\n($a=\\frac{5}{3}$일 때 판별식 $\\frac{D}{4}=9a^2-8=17>0$이고 두 근이 모두 $(-10,0)$에 속한다.) 따라서 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 로그곡선 교점의 중점 조건을 근과 계수의 관계로 푸는 문항으로 발문에 도형이 없다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식의 근과 계수의 관계 및 판별식 확인으로 풀이가 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그곡선 교점의 중점을 근과 계수의 관계로 구해 직선 위 조건에 대입하는 중상 난이도 문항이다.",
    "level": "중상",
    "primaryMethod": "교점 방정식 $x^2+6ax+8=0$에서 중점의 좌표를 $(-3a, \\frac{3}{2})$로 구해 직선에 대입한다.",
    "decisiveStep": "$y_1+y_2=\\log_2\\frac{64}{x_1 x_2}=3$으로 $y$좌표 중점이 상수임을 이용한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그방정식",
      "l4": "근과 계수의 관계와 중점"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "미지수 구하기",
      "slots": {
        "goal": [
          {
            "term": "양수",
            "src": "stem",
            "quote": "a의 값은?"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "x_1+x_2=-6a, x_1x_2=8"
          }
        ],
        "given": [
          {
            "term": "로그함수",
            "src": "stem",
            "quote": "y=\\log_2\\left(-\\frac{8}{x}\\right)"
          }
        ],
        "condition": [
          {
            "term": "중점",
            "src": "stem",
            "quote": "선분 AB의 중점이 직선 2x+2y+7=0 위에"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/26_효천고_1학기_중간_고2_대수_유사5/q15-solution.svg",
    "solutionImageAlt": "두 로그곡선의 교점 x좌표는 이차방정식 x²+10x+8=0의 두 근이다. 그림에서 두 영점의 가운데가 −5이므로 원래 두 교점 사이 중점의 x좌표도 −5이다. 이것은 원래 로그곡선이 아닌 치환 이후의 이차함수 그림이다.",
    "solutionImageCaption": "교점의 x좌표를 모은 이차방정식"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "questionType": "객관식",
    "score": 4.9,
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
    "content": "함수 $f(x)=\\begin{cases} 2^x & (x>3) \\\\ -2^x+16 & (x\\le 3) \\end{cases}$에 대하여 방정식 $4^{f(x)}-10\\times 2^{n+f(x)}+2^{2n+4}=0$의 서로 다른 실근의 개수가 $3$개가 되도록 하는 모든 자연수 $n$의 값의 합은?",
    "choices": [
      "$21$",
      "$27$",
      "$34$",
      "$40$",
      "$47$"
    ],
    "answer": "③",
    "solution": "주어진 방정식을 인수분해하면\n$\\begin{aligned}(2^{f(x)} - 2^{n+1})(2^{f(x)} - 2^{n+3}) &= 0 \\implies f(x) = n+1 \\text{ 또는 } f(x) = n+3\\end{aligned}$\n$y=f(x)$의 그래프에서 $x\\le 3$일 때 치역은 $[8,16)$, $x>3$일 때 치역은 $(8,\\infty)$이므로 방정식 $f(x)=c$의 실근의 개수는 $c<8$일 때 $0$개, $c=8$일 때 $1$개, $8<c<16$일 때 $2$개, $c\\ge 16$일 때 $1$개이다.\n총 실근이 $3$개가 되려면 한 식이 $1$개, 다른 식이 $2$개의 실근을 가져야 한다.\n$\\begin{aligned}\\text{(i) } &n+1=8,\\; 8<n+3<16 \\implies n=7 \\\\\\text{(ii) } &8<n+1<16,\\; n+3\\ge 16 \\implies 13\\le n\\le 14 \\implies n=13,\\; 14\\end{aligned}$\n따라서 모든 자연수 $n$의 값의 합은 $7+13+14=34$이므로 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "구간별 지수함수와 치환된 지수방정식의 실근 개수 문항으로 발문에 도형이 없다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해 후 구간별 치역과 교점 개수 분류로 풀이가 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수방정식 인수분해와 구간별 지수함수의 실근 개수 경계 조건을 결합한 중상 난이도 문항이다.",
    "level": "상",
    "primaryMethod": "방정식을 $f(x)=n+1, n+3$으로 인수분해한 뒤 구간별 치역에서 실근 합이 $3$개인 $n$을 구한다.",
    "decisiveStep": "$f(x)=c$의 실근이 $1$개($c=8$ 또는 $c\\ge 16$)와 $2$개($8<c<16$)로 나뉨을 파악한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수방정식",
      "l4": "구간별 함수와 실근의 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "합 구하기",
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
            "term": "인수분해",
            "src": "solution",
            "quote": "(2^{f(x)}-2^{n+1})(2^{f(x)}-2^{n+3})=0"
          }
        ],
        "given": [
          {
            "term": "지수함수",
            "src": "stem",
            "quote": "f(x)=\\begin{cases}2^x&(x>3)\\\\-2^x+16&(x\\le 3)\\end{cases}"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "자연수 n"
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
    "score": 5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "대수",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-02",
    "subUnitKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "conceptClusterKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "category": "지수함수와 로그함수",
    "tags": [
      "H22-A-02",
      "H22-A-02-EXPONENTIAL_FUNCTION",
      "H22-A-02-EXPONENTIAL_FUNCTION"
    ],
    "content": "상수 $k$에 대하여 정의역과 공역이 각각 실수 전체의 집합인 함수 $f(x)=\\begin{cases} 2^{-x-1} & (x<k) \\\\ -\\log_2(x+2)+1 & (x\\ge k) \\end{cases}$가 일대일대응이다. 함수 $g(x)=\\begin{cases} \\log_2(2-x)+3 & (x<-k) \\\\ -2^{x-1}+4 & (x\\ge -k) \\end{cases}$라 할 때, $f(a)\\le b\\le g(a)$를 만족시키는 정수 $a,b$의 모든 순서쌍 $(a,b)$의 개수는? (단, $-2\\le a\\le 1$)",
    "choices": [
      "$13$",
      "$14$",
      "$15$",
      "$16$",
      "$17$"
    ],
    "answer": "⑤",
    "solution": "그림의 점선 양 끝은 각 열에서 조건을 만족하는 가장 작은 정수 $b$와 가장 큰 정수 $b$를 나타낸다.\n일대일 대응이 되려면 두 구간에서 얻는 치역이 겹치지도 비지도 않아야 한다. 따라서 $t=k+2>0$에 대해 $2^{1-t}=1-\\log_2t$이다.\n볼록한 함수 $2^{1-t}$는 $0<t<1$에서 $(0,2),(1,1)$을 잇는 직선 $2-t$보다 작고, $t>1$에서 그 직선의 연장보다 크다. 한편 $2^{t-1}$도 볼록하므로 $0<t<1$에서 $2^{t-1}>t$, $1<t<2$에서 $2^{t-1}<t$이다. 로그를 취하면 $1-\\log_2t$는 $0<t<1$에서 $2-t$보다 크고, $1<t<2$에서 $2-t$보다 작다. $t\\ge2$이면 우변은 $0$ 이하이다. 따라서 $t=1$, 즉 $k=-1$에서만 두 값이 같다.\n이제 $a\\in\\{-2,-1,0,1\\}$에 대하여 $f(a)\\le b\\le g(a)$인 정수 $b$의 개수를 세면\n$\\begin{aligned}a=-2 &: \\; f(-2)=2 \\le b \\le g(-2)=5 \\implies 2,3,4,5 \\quad (4\\text{개}) \\\\a=-1 &: \\; f(-1)=1 \\le b \\le g(-1)=\\log_2 3+3\\approx 4.58 \\implies 1,2,3,4 \\quad (4\\text{개}) \\\\a=0 &: \\; f(0)=0 \\le b \\le g(0)=4 \\implies 0,1,2,3,4 \\quad (5\\text{개}) \\\\a=1 &: \\; f(1)=-\\log_2 3+1\\approx -0.58 \\le b \\le g(1)=3 \\implies 0,1,2,3 \\quad (4\\text{개})\\end{aligned}$\n따라서 모든 순서쌍 $(a,b)$의 개수는 $4+4+5+4=17$이므로 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "구간별 함수의 일대일대응 조건과 격자점 개수 문항으로 도형이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "연속 조건 $k=-1$ 결정과 $a$별 부등식 정수 $b$ 개수로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "구간별 지수·로그함수의 일대일대응 경계를 결정하고 영역 내 정수 격자점을 세는 중상 난이도 문항이다.",
    "level": "상",
    "primaryMethod": "일대일대응 조건으로 경계값 $k=-1$을 정한 뒤 $a=-2,-1,0,1$마다 $f(a)\\le b\\le g(a)$인 정수 $b$를 센다.",
    "decisiveStep": "$k=-1$에서 양쪽 함숫값이 $1$로 일치함을 확인하고 $\\log_2 3\\approx 1.58$을 근사해 정수 범위를 구한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수와 로그함수",
      "l3": "일대일대응",
      "l4": "격자점의 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "개수 세기",
      "slots": {
        "goal": [
          {
            "term": "원소의개수",
            "src": "stem",
            "quote": "모든 순서쌍 (a,b)의 개수"
          }
        ],
        "method": [
          {
            "term": "일대일대응",
            "src": "stem",
            "quote": "일대일대응이다"
          }
        ],
        "given": [
          {
            "term": "지수함수",
            "src": "stem",
            "quote": "f(x)=\\begin{cases}2^{-x-1}&(x<k)\\\\-\\log_2(x+2)+1&(x\\ge k)\\end{cases}"
          }
        ],
        "condition": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "정수 a,b"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/26_효천고_1학기_중간_고2_대수_유사5/q17-solution.svg",
    "solutionImageAlt": "k=−1일 때 f와 g를 그렸다. x가 −2, −1, 0, 1인 열마다 조건을 만족하는 첫 정수부터 마지막 정수까지 점선으로 표시한다. 해당 정수의 수는 각각 4, 4, 5, 4이다.",
    "solutionImageCaption": "f와 g 사이에서 세는 네 정수 열"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "questionType": "서답형",
    "score": 3,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONDITION",
    "standardCourse": "대수",
    "courseKey": "대수",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_FUNCTION",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_FUNCTION",
    "category": "삼각함수",
    "tags": [
      "H22-A-04",
      "H22-A-04-TRIGONOMETRIC_FUNCTION",
      "H22-A-04-TRIGONOMETRIC_FUNCTION"
    ],
    "content": "[단답형 1] 다음을 만족시키는 각 $\\theta$는 제 몇 사분면의 각인지 쓰시오.\n$\\sin\\theta<0$, $\\tan\\theta>0$",
    "choices": [],
    "answer": "제3사분면",
    "solution": "$\\sin\\theta<0$이므로 $\\theta$는 제$3$사분면 또는 제$4$사분면의 각이다.\n$\\tan\\theta>0$이므로 $\\theta$는 제$1$사분면 또는 제$3$사분면의 각이다.\n따라서 두 조건을 동시에 만족시키는 $\\theta$는 제$3$사분면의 각이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각함수의 부호로 사분면을 판별하는 단답형 문항으로 도형이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 부호 조건의 공통 사분면 판별로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각함수 부호 조건 두 개로 사분면을 바로 결정하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$\\sin\\theta<0$과 $\\tan\\theta>0$이 동시에 성립하는 제3사분면을 판별한다.",
    "decisiveStep": "두 조건의 공통 사분면이 제3사분면임을 확인한다.",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 부호",
      "l4": "사분면 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단답 판별형",
      "slots": {
        "goal": [
          {
            "term": "각",
            "src": "stem",
            "quote": "제 몇 사분면의 각인지"
          }
        ],
        "method": [
          {
            "term": "부호",
            "src": "stem",
            "quote": "\\sin\\theta<0, \\tan\\theta>0"
          }
        ],
        "given": [
          {
            "term": "삼각함수",
            "src": "stem",
            "quote": "\\sin\\theta<0, \\tan\\theta>0"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/26_효천고_1학기_중간_고2_대수_유사5/q18-solution.svg",
    "solutionImageAlt": "제3사분면에 예시 점 (−3,−2)을 잡으면 세로좌표가 음수이고, 원점부터의 기울기는 두 음수의 비이므로 양수이다.",
    "solutionImageCaption": "세로좌표도 가로좌표도 음수인 동경"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "questionType": "서답형",
    "score": 3,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "대수",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-03",
    "subUnitKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "conceptClusterKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "category": "로그",
    "tags": [
      "H22-A-03",
      "H22-A-03-LOGARITHMIC_FUNCTION",
      "H22-A-03-LOGARITHMIC_FUNCTION"
    ],
    "content": "[단답형 2] $\\log_a b$, $\\log_b a$, $\\log_b\\dfrac{b}{a}$, $\\log_{\\frac{1}{b}} a$의 대소를 다음 물음에 맞게 비교하시오. $a=\\dfrac{1}{4}$, $b=\\dfrac{1}{2}$일 때, 대소를 비교하시오.",
    "choices": [],
    "answer": "$\\log_b a>\\log_a b>\\log_b\\dfrac{b}{a}>\\log_{\\frac{1}{b}} a$",
    "solution": "$a=\\dfrac{1}{4}$, $b=\\dfrac{1}{2}$을 각각 대입하면\n$\\begin{aligned}\\log_a b &= \\log_{\\frac{1}{4}}\\frac{1}{2} = \\frac{1}{2} \\\\\\log_b a &= \\log_{\\frac{1}{2}}\\frac{1}{4} = 2 \\\\\\log_b\\frac{b}{a} &= 1 - \\log_b a = 1 - 2 = -1 \\\\\\log_{\\frac{1}{b}} a &= -\\log_b a = -2\\end{aligned}$\n따라서 $\\log_b a>\\log_a b>\\log_b\\dfrac{b}{a}>\\log_{\\frac{1}{b}} a$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수치가 주어진 네 로그 값의 대소 비교 문항으로 도형이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "각 식을 유리수로 계산해 비교함으로써 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "네 개의 로그 값을 직접 계산하여 크기 순서로 배열하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "네 로그식에 $a=\\frac{1}{4}, b=\\frac{1}{2}$을 대입해 각각의 유리수 값을 구한 뒤 대소를 비교한다.",
    "decisiveStep": "$2>\\frac{1}{2}>-1>-2$의 순서를 확인한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "로그의 대소 비교"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "대소 비교",
      "slots": {
        "goal": [
          {
            "term": "대소비교",
            "src": "stem",
            "quote": "대소를 비교하시오"
          }
        ],
        "method": [
          {
            "term": "대입",
            "src": "solution",
            "quote": "\\log_{\\frac{1}{2}}\\frac{1}{4}=2"
          }
        ],
        "given": [
          {
            "term": "로그",
            "src": "stem",
            "quote": "\\log_a b, \\log_b a, \\log_b\\frac{b}{a}, \\log_{\\frac{1}{b}} a"
          }
        ],
        "condition": []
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
    "content": "[서술형 1] 다음 부등식 $\\log_3(2x-3)<2$를 만족하는 $x$의 범위를 구하고 그 과정을 서술하시오.",
    "choices": [],
    "answer": "$\\dfrac{3}{2}<x<6$",
    "solution": "진수 조건에 의하여 $2x-3>0 \\implies x>\\dfrac{3}{2}$이다.\n밑이 $3>1$이므로\n$\\begin{aligned}\\log_3(2x-3) < \\log_3 3^2 &\\implies 2x-3 < 9 \\implies 2x < 12 \\implies x < 6\\end{aligned}$\n따라서 구하는 $x$의 범위는 $\\dfrac{3}{2}<x<6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "일차 로그부등식 풀이 문항으로 도형이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "진수 조건과 밑 $3>1$ 부등호 유지로 풀이가 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "진수 조건을 포함해 기본 로그부등식을 푸는 서술형 문항이다.",
    "level": "하",
    "primaryMethod": "진수 조건 $2x-3>0$과 밑 $3>1$일 때의 부등식 $2x-3<9$를 연립한다.",
    "decisiveStep": "진수 조건 $x>\\frac{3}{2}$을 반드시 포함해 답을 작성한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그부등식",
      "l4": "기본 로그부등식"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "범위 구하기",
      "slots": {
        "goal": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "x의 범위를 구하고"
          }
        ],
        "method": [
          {
            "term": "진수조건",
            "src": "solution",
            "quote": "2x-3>0"
          }
        ],
        "given": [
          {
            "term": "로그부등식",
            "src": "stem",
            "quote": "\\log_3(2x-3)<2"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/26_효천고_1학기_중간_고2_대수_유사5/q20-solution.svg",
    "solutionImageAlt": "증가하는 로그곡선은 수직 점근선 x=3/2의 오른쪽에서만 정의된다. 수평선 y=2와는 x=6에서 만나고, 두 경계 사이에서만 원래 곡선이 y=2보다 낮다.",
    "solutionImageCaption": "로그곡선에서 정의역과 엄격한 위쪽 경계"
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
    "content": "[서술형 2] 다음 방정식 $3^{2x}-k\\cdot 3^{x+1}+3k+15=0$의 두 실근의 비가 $1:2$일 때, 실수 $k$의 값을 구하고 그 과정을 서술하시오.",
    "choices": [],
    "answer": "4",
    "solution": "주어진 방정식의 두 실근의 비가 $1:2$이므로 두 실근을 $\\alpha, 2\\alpha$ ($\\alpha\\ne 0$)라 하자.\n$t=3^x$ ($t>0$)로 치환하면 방정식 $t^2-3kt+3k+15=0$의 두 양의 실근은 $t_1=3^\\alpha$, $t_2=3^{2\\alpha}=t_1^2$ ($t_1\\ne 1$)이다.\n근과 계수의 관계에 의하여\n$\\begin{aligned}t_1 + t_1^2 &= 3k, \\quad t_1^3 = 3k + 15\\end{aligned}$\n두 식을 연립해 $3k$를 소거하면\n$\\begin{aligned}t_1^3 - t_1^2 - t_1 - 15 &= 0 \\\\(t_1 - 3)(t_1^2 + 2t_1 + 5) &= 0\\end{aligned}$\n$t_1^2+2t_1+5=(t_1+1)^2+4>0$이므로 실근은 $t_1=3$뿐이다.\n따라서 $3k=3+3^2=12$에서 $k=4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "치환된 지수방정식의 두 근의 비 조건 문항으로 도형이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$t_1, t_1^2$ 근과 계수의 관계 및 삼차방정식 인수정리로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수방정식의 두 근의 비 조건을 치환 방정식의 $t_1, t_1^2$ 관계와 삼차방정식 풀이로 연결하는 중상 난이도 서술형 문항이다.",
    "level": "중상",
    "primaryMethod": "두 근 $\\alpha, 2\\alpha$에 대해 $t_1=3^\\alpha, t_2=t_1^2$을 근과 계수의 관계에 대입해 삼차방정식을 푼다.",
    "decisiveStep": "$t_1^3-t_1^2-t_1-15=(t_1-3)(t_1^2+2t_1+5)=0$으로 인수분해한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수방정식",
      "l4": "근의 비와 근과 계수의 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "미지수 구하기",
      "slots": {
        "goal": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 k의 값"
          }
        ],
        "method": [
          {
            "term": "인수정리",
            "src": "solution",
            "quote": "(t_1-3)(t_1^2+2t_1+5)=0"
          }
        ],
        "given": [
          {
            "term": "지수방정식",
            "src": "stem",
            "quote": "3^{2x}-k\\cdot 3^{x+1}+3k+15=0"
          }
        ],
        "condition": [
          {
            "term": "비례",
            "src": "stem",
            "quote": "두 실근의 비가 1:2"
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
    "score": 6,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONDITION",
    "standardCourse": "대수",
    "courseKey": "대수",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-03",
    "subUnitKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "conceptClusterKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "category": "로그",
    "tags": [
      "H22-A-03",
      "H22-A-03-LOGARITHMIC_FUNCTION",
      "H22-A-03-LOGARITHMIC_FUNCTION"
    ],
    "content": "[서술형 3] $\\log_a b$, $\\log_b a$, $\\log_b\\dfrac{b}{a}$, $\\log_{\\frac{1}{b}} a$의 대소를 다음 물음에 맞게 비교하시오. $0<b^2<a<b<1$을 만족하는 실수 $a,b$에 대하여 대소를 비교하고 그 과정을 서술하시오.",
    "choices": [],
    "answer": "$\\log_b a>\\log_a b>\\log_b\\dfrac{b}{a}>\\log_{\\frac{1}{b}} a$",
    "solution": "$0<b^2<a<b<1$의 각 변에 밑이 $b$ ($0<b<1$)인 로그를 취하면 부등호 방향이 바뀌므로\n$\\begin{aligned}\\log_b b^2 > \\log_b a > \\log_b b \\implies 1 < \\log_b a < 2\\end{aligned}$\n이를 이용해 나머지 세 수의 범위를 구하면 다음과 같다.\n$\\begin{aligned}&0 < \\log_a b = \\frac{1}{\\log_b a} < 1 \\\\&-1 < \\log_b\\frac{b}{a} = 1 - \\log_b a < 0 \\\\&-2 < \\log_{\\frac{1}{b}} a = -\\log_b a < -1\\end{aligned}$\n따라서 네 수의 대소 관계는 $\\log_b a>\\log_a b>\\log_b\\dfrac{b}{a}>\\log_{\\frac{1}{b}} a$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "부등식 조건이 주어진 문자로 된 로그의 대소 비교 문항으로 도형이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$1<\\log_b a<2$ 범위 유도와 각 식의 구간 분리로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "문자로 주어진 부등식 조건에서 $\\log_b a$의 범위를 구해 네 로그식의 구간을 분리하는 중상 난이도 서술형 문항이다.",
    "level": "중상",
    "primaryMethod": "$0<b^2<a<b<1$에서 $1<\\log_b a<2$를 유도한 뒤 네 식이 서로 겹치지 않는 정수 구간에 속함을 보인다.",
    "decisiveStep": "밑 $0<b<1$인 로그를 취할 때 부등호 방향이 반대로 바뀜을 정확히 적용한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "부등식을 이용한 대소 비교"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "대소 비교",
      "slots": {
        "goal": [
          {
            "term": "대소비교",
            "src": "stem",
            "quote": "대소를 비교하고"
          }
        ],
        "method": [
          {
            "term": "부등식의성질",
            "src": "solution",
            "quote": "1<\\log_b a<2"
          }
        ],
        "given": [
          {
            "term": "로그",
            "src": "stem",
            "quote": "\\log_a b, \\log_b a, \\log_b\\frac{b}{a}, \\log_{\\frac{1}{b}} a"
          }
        ],
        "condition": [
          {
            "term": "부등식",
            "src": "stem",
            "quote": "0<b^2<a<b<1"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/26_효천고_1학기_중간_고2_대수_유사5/q22-solution.svg",
    "solutionImageAlt": "왼쪽부터 넷째 식은 −2와 −1 사이, 셋째 식은 −1과 0 사이, 첫째 식은 0과 1 사이, 둘째 식은 1과 2 사이이다. 각 구간의 양 끝은 포함하지 않는다.",
    "solutionImageCaption": "네 로그 값이 포함되는 서로 다른 열린 구간"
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
    "standardUnitKey": "H22-A-02",
    "subUnitKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "conceptClusterKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "category": "지수함수와 로그함수",
    "tags": [
      "H22-A-02",
      "H22-A-02-EXPONENTIAL_FUNCTION",
      "H22-A-02-EXPONENTIAL_FUNCTION"
    ],
    "content": "[서술형 4] 기울기가 $-1$인 직선이 두 곡선 $y=4^x$, $y=\\log_4 x$와 만나는 두 점을 각각 $A,B$라 하고, 점 $B$를 지나고 $x$축과 평행한 직선이 곡선 $y=4^x$와 만나는 점을 $C$라 하자. 선분 $AB$의 길이가 $3\\sqrt{2}$, 삼각형 $ABC$의 넓이가 $6$이다. 점 $A$의 $x$좌표를 $\\alpha$라 할 때, $\\alpha-\\log_4\\alpha$의 값을 구하고 그 과정을 서술하시오. (단, $\\alpha>0$이다.)",
    "choices": [],
    "answer": "1",
    "solution": "두 곡선은 직선 $y=x$에 대하여 대칭이고, 기울기 $-1$인 직선은 이 대칭으로 자기 자신에 대응한다. 따라서 $A(\\alpha,4^\\alpha)$이면 $B(4^\\alpha,\\alpha)$이다. $C(\\log_4\\alpha,\\alpha)$이므로 $\\overline{AB}=\\sqrt2(4^\\alpha-\\alpha)=3\\sqrt2$에서 $4^\\alpha-\\alpha=3$이다.\n삼각형의 높이는 $3$, 밑변은 $4^\\alpha-\\log_4\\alpha$이고 넓이는 $6$이므로 $4^\\alpha-\\log_4\\alpha=4$이다. 두 식의 차에서 $\\alpha-\\log_4\\alpha=1$이다. 실제로 $\\alpha=1$이면 $A(1,4)$, $B(4,1)$, $C(0,1)$이어서 두 조건을 모두 만족한다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "지수곡선 y=4^x, 로그곡선 y=log_4 x 및 기울기 -1 직선·수평선 교점 삼각형 ABC 작도 지원",
      "spec": "제1사분면 위에 증가하는 지수곡선 y=4^x와 역함수 로그곡선 y=log_4 x, 직선 y=x(점선)를 그리고 기울기가 -1인 직선과 두 곡선의 교점 A, B 및 B를 지나는 x축 평행선과 y=4^x의 교점 C를 이어 삼각형 ABC를 표기한다."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "지수곡선 y=4^x, 로그곡선 y=log_4 x 및 기울기 -1 직선·수평선 교점 삼각형 ABC 작도 지원",
      "spec": "제1사분면 위에 증가하는 지수곡선 y=4^x와 역함수 로그곡선 y=log_4 x, 직선 y=x(점선)를 그리고 기울기가 -1인 직선과 두 곡선의 교점 A, B 및 B를 지나는 x축 평행선과 y=4^x의 교점 C를 이어 삼각형 ABC를 표기한다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수·로그 역함수 대칭과 삼각형 넓이에서 두 초월방정식의 차로 값을 구하는 중상 난이도 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "역함수 대칭성으로 $B(4^\\alpha,\\alpha)$, $C(\\log_4\\alpha,\\alpha)$를 잡고 선분 길이와 삼각형 넓이 식의 차로 $\\alpha-\\log_4\\alpha$를 구한다.",
    "decisiveStep": "$4^\\alpha-\\alpha=6$과 $4^\\alpha-\\log_4\\alpha=10$을 연립해 $\\alpha$를 직접 구하지 않고 차로 소거한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수와 로그함수",
      "l3": "역함수 관계",
      "l4": "역함수 대칭과 도형의 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "식의값 구하기",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "\\alpha-\\log_4\\alpha의 값"
          }
        ],
        "method": [
          {
            "term": "역함수",
            "src": "solution",
            "quote": "직선 y=x에 대하여 대칭"
          }
        ],
        "given": [
          {
            "term": "지수함수",
            "src": "stem",
            "quote": "두 곡선 y=4^x, y=\\log_4 x"
          }
        ],
        "condition": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "삼각형 ABC의 넓이가 30"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/26_효천고_1학기_중간_고2_대수_유사5/q23-solution.svg",
    "solutionImageAlt": "A=(1,4)와 B=(4,1)은 y=x를 기준으로 서로 대칭이다. B와 C=(0,1)가 만드는 수평 밑변에서 A까지 내려 그은 높이 AH는 3이다.",
    "solutionImageCaption": "수평 밑변 BC와 높이 AH"
  }
];
