window.examTitle = "26_제일고_1학기_중간_고2_대수_유사4";
window.examDisplayTitle = "26_제일고_1학기_중간_고2_대수_유사3";

window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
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
    "category": "지수",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "다음 식의 값을 간단히 하면 $a\\sqrt[3]{5}$이다. 정수 $a$의 값은?\n$$\\sqrt[3]{45}\\times\\sqrt[3]{3}-\\sqrt{\\sqrt[3]{25}}$$",
    "choices": [
      "$-2$",
      "$-1$",
      "$2$",
      "$1$",
      "$3$"
    ],
    "answer": "③",
    "solution": "$\\begin{aligned}\\sqrt[3]{45}\\times\\sqrt[3]{3}-\\sqrt{\\sqrt[3]{25}} &= \\sqrt[3]{135}-\\sqrt[6]{5^2} \\\\&= \\sqrt[3]{3^3\\times 5}-\\sqrt[3]{5} \\\\&= 3\\sqrt[3]{5}-\\sqrt[3]{5} = 2\\sqrt[3]{5}\\end{aligned}$\n따라서 $a=2$이므로 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "거듭제곱근 식의 계산 문항으로 도형이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "거듭제곱근 성질과 동류근호 정리로 풀이가 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "거듭제곱근의 곱셈과 이중근호 차수 축소를 함께 적용하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "거듭제곱근의 곱셈과 차수 약분 $\\sqrt{\\sqrt[3]{25}}=\\sqrt[3]{5}$를 적용해 동류항을 정리한다.",
    "decisiveStep": "$\\sqrt[3]{135}=3\\sqrt[3]{5}$와 $\\sqrt[6]{25}=\\sqrt[3]{5}$를 각각 정리한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "거듭제곱근의 성질",
      "l4": "거듭제곱근 계산"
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
            "term": "정수",
            "src": "stem",
            "quote": "정수 a의 값은?"
          }
        ],
        "method": [
          {
            "term": "거듭제곱근",
            "src": "solution",
            "quote": "3\\sqrt[3]{5}-\\sqrt[3]{5}=2\\sqrt[3]{5}"
          }
        ],
        "given": [
          {
            "term": "거듭제곱근",
            "src": "stem",
            "quote": "\\sqrt[3]{45}\\times\\sqrt[3]{3}-\\sqrt{\\sqrt[3]{25}}"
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
    "content": "다음 식의 값을 간단히 하면 $\\log n$이다. 자연수 $n$의 값은?\n$$\\log 12-\\log 6+3\\log 2$$",
    "choices": [
      "$8$",
      "$12$",
      "$16$",
      "$20$",
      "$24$"
    ],
    "answer": "③",
    "solution": "$\\begin{aligned}\\log 12 - \\log 6 + 3\\log 2 &= \\log\\frac{12}{6} + \\log 2^3 \\\\&= \\log 2 + \\log 8 = \\log(2\\times 8) = \\log 16\\end{aligned}$\n따라서 $n=16$이므로 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "상용로그 덧셈·뺄셈 계산 문항으로 도형이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "로그의 성질 적용으로 풀이가 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그의 기본 성질을 순서대로 적용하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "로그의 차와 실수배 성질을 이용해 하나의 상용로그 $\\log 16$으로 합친다.",
    "decisiveStep": "$\\log\\frac{12}{6}+\\log 2^3=\\log 16$으로 계산한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "로그 식의 계산"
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
            "term": "자연수",
            "src": "stem",
            "quote": "자연수 n의 값은?"
          }
        ],
        "method": [
          {
            "term": "상용로그",
            "src": "solution",
            "quote": "\\log(2\\times 8)=\\log 16"
          }
        ],
        "given": [
          {
            "term": "상용로그",
            "src": "stem",
            "quote": "\\log 12-\\log 6+3\\log 2"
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
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_LOG",
    "category": "지수",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "다음 계산에서 잘못된 부분은?\n$$-4 = (-4)^1 \\underset{\\text{①}}{=} (-4)^{2\\times\\frac{1}{2}} \\underset{\\text{②}}{=} \\{(-4)^2\\}^{\\frac{1}{2}} \\underset{\\text{③}}{=} 16^{\\frac{1}{2}} \\underset{\\text{④}}{=} 4$$",
    "choices": [
      "$-4=(-4)^1$에서 $(-4)^{2\\times\\frac{1}{2}}$로 가는 과정",
      "$(-4)^{2\\times\\frac{1}{2}}=\\{(-4)^2\\}^{\\frac{1}{2}}$",
      "$\\{(-4)^2\\}^{\\frac{1}{2}}=16^{\\frac{1}{2}}$",
      "$16^{\\frac{1}{2}}=4$",
      "잘못된 부분이 없다."
    ],
    "answer": "②",
    "solution": "유리수 지수에 대한 지수법칙 $(a^m)^n=a^{mn}$은 밑 $a>0$일 때만 성립한다.\n②에서 밑이 음수인 $-4$에 대하여 $(-4)^{2\\times\\frac{1}{2}}=\\{(-4)^2\\}^{\\frac{1}{2}}$로 변형한 것이 잘못되었다.\n따라서 잘못된 부분은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "유리수 지수법칙의 밑 조건 오류 판별 문항으로 도형이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "음수 밑에 대한 지수법칙 적용 불가 원리 설명으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "유리수 지수법칙에서 밑의 양수 조건을 놓치는 전형적 오류를 판별하는 문항이다.",
    "level": "하",
    "primaryMethod": "유리수 지수법칙은 밑이 양수일 때만 적용 가능하므로 음수 밑 $-4$를 변형한 단계를 찾는다.",
    "decisiveStep": "②에서 $(-4)^{2\\times\\frac{1}{2}}=\\{(-4)^2\\}^{\\frac{1}{2}}$가 성립하지 않음을 지적한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수의 확장",
      "l4": "밑의 조건과 오류 찾기"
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
      "format": "오류 찾기",
      "slots": {
        "goal": [
          {
            "term": "판정",
            "src": "stem",
            "quote": "잘못된 부분은?"
          }
        ],
        "method": [
          {
            "term": "지수법칙",
            "src": "solution",
            "quote": "밑 a>0일 때만 성립"
          }
        ],
        "given": [
          {
            "term": "지수",
            "src": "stem",
            "quote": "(-4)^{2\\times\\frac{1}{2}}=\\{(-4)^2\\}^{\\frac{1}{2}}"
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
    "content": "호의 길이가 $6\\pi$, 넓이가 $45\\pi$인 부채꼴의 중심각의 크기는?",
    "choices": [
      "$\\dfrac{1}{5}\\pi$",
      "$\\dfrac{3}{10}\\pi$",
      "$\\dfrac{1}{3}\\pi$",
      "$\\dfrac{2}{5}\\pi$",
      "$\\dfrac{1}{2}\\pi$"
    ],
    "answer": "④",
    "solution": "부채꼴의 반지름의 길이를 $r$, 중심각의 크기를 $\\theta$라 하면\n$\\begin{aligned}S &= \\frac{1}{2}rl \\implies 45\\pi = \\frac{1}{2}r(6\\pi) \\implies r = 15 \\\\l &= r\\theta \\implies 6\\pi = 15\\theta \\implies \\theta = \\frac{6\\pi}{15} = \\frac{2}{5}\\pi\\end{aligned}$\n따라서 중심각의 크기는 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "부채꼴의 호의 길이와 넓이 공식 계산 문항으로 도형이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$S=\\frac{1}{2}rl$과 $l=r\\theta$ 공식 대입으로 풀이가 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부채꼴 공식 두 개를 순차 적용해 중심각을 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "넓이 공식 $S=\\frac{1}{2}rl$로 반지름 $r=15$를 구한 뒤 $l=r\\theta$로 중심각 $\\theta$를 계산한다.",
    "decisiveStep": "$45\\pi=3\\pi r$에서 $r=15$를 구한다.",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "호도법",
      "l4": "부채꼴의 호의 길이와 넓이"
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
            "term": "중심각",
            "src": "stem",
            "quote": "부채꼴의 중심각의 크기는?"
          }
        ],
        "method": [
          {
            "term": "넓이",
            "src": "solution",
            "quote": "S=\\frac{1}{2}rl"
          }
        ],
        "given": [
          {
            "term": "부채꼴",
            "src": "stem",
            "quote": "호의 길이가 6\\pi, 넓이가 45\\pi인 부채꼴"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/26_제일고_1학기_중간_고2_대수_유사4/q04-solution.svg",
    "solutionImageCaption": "반지름과 호가 만나는 부채꼴의 중심각"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "questionType": "객관식",
    "score": 3.5,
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
    "content": "$\\log_{(x-3)}(-x^2+7x+18)$이 정의되기 위한 정수 $x$의 개수는?",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "⑤",
    "solution": "로그가 정의되려면 밑 조건과 진수 조건을 모두 만족해야 한다.\n$\\begin{aligned}\\text{밑 조건} &: \\; x-3>0,\\; x-3\\ne 1 \\implies x>3,\\; x\\ne 4 \\\\\\text{진수 조건} &: \\; -x^2+7x+18>0 \\implies (x-9)(x+2)<0 \\implies -2<x<9\\end{aligned}$\n공통 범위는 $3<x<4$ 또는 $4<x<9$이므로 정수 $x$는 $5, 6, 7, 8$의 $4$개이다. 따라서 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그의 밑·진수 조건 부등식 문항으로 도형이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "이차부등식 해와 밑 조건 교집합으로 풀이가 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그의 밑 조건과 이차식 진수 조건을 동시에 만족하는 정수 개수를 구하는 중 난이도 문항이다.",
    "level": "중",
    "primaryMethod": "밑 $x-3>0, x-3\\ne 1$과 진수 $-x^2+7x+18>0$의 공통 범위에 속한 정수를 센다.",
    "decisiveStep": "$x=4$가 밑이 $1$이 되는 값이므로 제외한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 정의",
      "l4": "밑과 진수 조건"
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
            "term": "개수",
            "src": "stem",
            "quote": "정수 x의 개수는?"
          }
        ],
        "method": [
          {
            "term": "진수조건",
            "src": "solution",
            "quote": "-x^2+7x+18>0"
          }
        ],
        "given": [
          {
            "term": "로그",
            "src": "stem",
            "quote": "\\log_{(x-3)}(-x^2+7x+18)"
          }
        ],
        "condition": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "정수 x"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/26_제일고_1학기_중간_고2_대수_유사4/q05-solution.svg",
    "solutionImageCaption": "밑과 진수의 공통 범위에서 정수만 센다."
  },
  {
    "id": 6,
    "sourceQid": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "questionType": "객관식",
    "score": 3.5,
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
    "content": "$\\dfrac{\\pi}{2}<\\theta<\\pi$이고 $\\cos\\theta+\\sin\\theta=\\dfrac{7}{17}$일 때, $\\tan\\theta$의 값은?",
    "choices": [
      "$-\\dfrac{8}{15}$",
      "$-\\dfrac{17}{15}$",
      "$-\\dfrac{17}{8}$",
      "$-\\dfrac{15}{8}$",
      "$\\dfrac{15}{8}$"
    ],
    "answer": "④",
    "solution": "$\\sin\\theta+\\cos\\theta=\\dfrac{7}{17}$의 양변을 제곱하면\n$\\begin{aligned}1 + 2\\sin\\theta\\cos\\theta &= \\frac{49}{289} \\implies 2\\sin\\theta\\cos\\theta = -\\frac{240}{289} \\\\(\\sin\\theta-\\cos\\theta)^2 &= 1 - 2\\sin\\theta\\cos\\theta = 1 + \\frac{240}{289} = \\frac{529}{289} = \\left(\\frac{23}{17}\\right)^2\\end{aligned}$\n$\\dfrac{\\pi}{2}<\\theta<\\pi$에서 $\\sin\\theta>0$, $\\cos\\theta<0$이므로 $\\sin\\theta-\\cos\\theta=\\dfrac{23}{17}$이다.\n두 식을 연립하면 $\\sin\\theta=\\dfrac{15}{17}$, $\\cos\\theta=-\\dfrac{8}{17}$이므로 $\\tan\\theta=\\dfrac{\\sin\\theta}{\\cos\\theta}=-\\dfrac{15}{8}$이다. 따라서 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각함수의 합에서 탄젠트를 구하는 문항으로 도형이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈공식 변형과 제2사분면 부호 판정으로 풀이가 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합과 차의 곱셈공식 변형과 제2사분면 부호 조건을 결합한 중 난이도 문항이다.",
    "level": "중",
    "primaryMethod": "합을 제곱해 $2\\sin\\theta\\cos\\theta$를 구한 뒤 차 $\\sin\\theta-\\cos\\theta>0$을 구해 연립한다.",
    "decisiveStep": "제2사분면에서 $\\sin\\theta-\\cos\\theta=\\frac{23}{17}$임을 부호로 결정한다.",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수 사이의 관계",
      "l4": "사분면 부호와 연립"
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
            "term": "곱셈공식",
            "src": "solution",
            "quote": "(\\sin\\theta-\\cos\\theta)^2=\\frac{529}{289}"
          }
        ],
        "given": [
          {
            "term": "등식",
            "src": "stem",
            "quote": "\\cos\\theta+\\sin\\theta=\\frac{7}{17}"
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
    "hold": "",
    "solutionImage": "assets/images/26_제일고_1학기_중간_고2_대수_유사4/q06-solution.svg",
    "solutionImageCaption": "제2사분면의 동경은 왼쪽 위로 향한다."
  },
  {
    "id": 7,
    "sourceQid": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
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
    "content": "$xyz\\ne 0$인 세 실수 $x,y,z$에 대하여 $2^x=3^y=5^z=k$, $2yz+zx-2xy=xyz$를 만족할 때, 양수 $k$의 값은?",
    "choices": [
      "$\\dfrac{6}{25}$",
      "$\\dfrac{8}{25}$",
      "$\\dfrac{9}{25}$",
      "$\\dfrac{11}{25}$",
      "$\\dfrac{12}{25}$"
    ],
    "answer": "⑤",
    "solution": "$2^x=3^y=5^z=k$ ($k>0$)에서 $2=k^{\\frac{1}{x}}$, $3=k^{\\frac{1}{y}}$, $5=k^{\\frac{1}{z}}$이다.\n$2yz+zx-2xy=xyz$의 양변을 $xyz$ ($\\ne 0$)로 나누면\n$\\begin{aligned}\\frac{2}{x} + \\frac{1}{y} - \\frac{2}{z} &= 1 \\\\k^{\\frac{2}{x}+\\frac{1}{y}-\\frac{2}{z}} &= k^1 = k \\\\\\frac{(k^{\\frac{1}{x}})^2 \\cdot k^{\\frac{1}{y}}}{(k^{\\frac{1}{z}})^2} &= \\frac{2^2\\times 3}{5^2} = \\frac{12}{25}\\end{aligned}$\n따라서 $k=\\dfrac{12}{25}$이므로 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연비 지수 식과 역수 관계식 계산 문항으로 도형이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "양변을 $xyz$로 나누어 지수법칙으로 풀이가 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 지수 등식을 $k$의 역수 지수로 바꾸어 대수 관계식과 결합하는 중상 난이도 문항이다.",
    "level": "중상",
    "primaryMethod": "$2=k^{1/x}, 3=k^{1/y}, 5=k^{1/z}$로 나타내고 관계식을 $xyz$로 나누어 지수법칙으로 $k$를 구한다.",
    "decisiveStep": "$\\frac{2}{x}+\\frac{1}{y}-\\frac{2}{z}=1$을 지수법칙 $k^{\\frac{2}{x}+\\frac{1}{y}-\\frac{2}{z}}=k$에 대입한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수법칙",
      "l4": "지수의 역수 변형"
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
            "quote": "양수 k의 값은?"
          }
        ],
        "method": [
          {
            "term": "지수법칙",
            "src": "solution",
            "quote": "k^{\\frac{2}{x}+\\frac{1}{y}-\\frac{2}{z}}=k"
          }
        ],
        "given": [
          {
            "term": "등식",
            "src": "stem",
            "quote": "2^x=3^y=5^z=k"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "xyz\\ne 0인 세 실수 x,y,z"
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
    "score": 4.3,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONDITION",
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
    "content": "다음은 로그함수 $f(x)=\\log_c(x-a)+b$ ($c>0, c\\ne 1$)와 그 그래프에 대한 설명이다. 다음 설명 중 틀린 것은?",
    "choices": [
      "정의역은 $\\{x\\mid x>a\\text{인 실수}\\}$이고 치역은 실수 전체의 집합이다.",
      "$0<c<1$일 때, $x$의 값이 증가하면 $f(x)$의 값도 증가한다.",
      "$g(x)=c^{x-b}+a$이라 할 때, $(g\\circ f)(x)=x$이다.",
      "곡선 $y=f(x)$의 점근선의 방정식은 $x=a$이다.",
      "$x_1\\ne x_2$이면 $f(x_1)\\ne f(x_2)$이다."
    ],
    "answer": "②",
    "solution": "1번: 진수 조건은 $x-a>0$이다. 정의역은 $x>a$, 치역은 실수 전체이다.\n2번: $0<c<1$일 때 $f(x)$는 감소한다. 증가한다는 설명은 틀렸다.\n그림은 $a=1$, $c=\\frac12$인 예이다.\n3번: $g(x)=c^{x-b}+a$는 $f(x)$의 역함수이므로 $(g\\circ f)(x)=x$이다.\n4번: 점근선의 방정식은 $x=a$이다.\n5번: 로그함수는 일대일대응이므로 $x_1\\ne x_2$이면 $f(x_1)\\ne f(x_2)$이다.\n따라서 틀린 것은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그함수의 성질 판별 개념 문항으로 도형이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "로그함수의 정의역·증감·역함수·점근선 개념 판별로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그함수의 핵심 성질을 정확히 구분하는 기본 개념 문항이다.",
    "level": "하",
    "primaryMethod": "로그함수의 정의역, 밑에 따른 증감, 역함수, 점근선, 일대일대응 성질을 비교해 거짓을 찾는다.",
    "decisiveStep": "$0<c<1$일 때 감소함수임을 확인한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 성질",
      "l4": "정의역·증감·역함수·점근선"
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
            "quote": "다음 설명 중 틀린 것은?"
          }
        ],
        "method": [
          {
            "term": "치역",
            "src": "solution",
            "quote": "0<c<1일 때 f(x)는 감소함수"
          }
        ],
        "given": [
          {
            "term": "로그함수",
            "src": "stem",
            "quote": "f(x)=\\log_c(x-a)+b"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/26_제일고_1학기_중간_고2_대수_유사4/q08-solution.svg",
    "solutionImageCaption": "밑이 0과 1 사이인 로그함수의 예 (a=1, c=1/2, b=2)"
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
    "content": "공동 주택에 사는 사람들에게 층간 소음이 큰 문제가 되고 있다. 층간 소음은 소리의 세기에 따른 소리의 크기로 측정할 수 있는데, 소리의 세기가 $I\\text{ W/m}^2$일 때 소리의 크기 $D\\text{ dB}$은 다음과 같은 관계가 성립한다고 한다.\n$$D=10(\\log I+12)$$\n소리의 세기가 $10^{-4}\\text{ W/m}^2$일 때의 소리의 크기를 $A\\text{ dB}$, 소리의 세기가 $10^{-10}\\text{ W/m}^2$일 때의 소리의 크기를 $B\\text{ dB}$라 하자. $A$는 $B$의 몇 배인가?",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "①",
    "solution": "$\\begin{aligned}A &= 10(\\log 10^{-4} + 12) = 10(-4+12) = 80 \\\\B &= 10(\\log 10^{-10} + 12) = 10(-10+12) = 20 \\\\\\frac{A}{B} &= \\frac{80}{20} = 4\\end{aligned}$\n따라서 $A$는 $B$의 $4$배이므로 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "상용로그 실생활 문장제 문항으로 도형이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "주어진 식에 두 $I$ 값을 대입하여 비율을 구하므로 도형이 불필요하다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 로그 공식에 수치를 대입해 배수를 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "소리의 세기 $10^{-4}, 10^{-10}$을 공식 $D=10(\\log I+12)$에 대입해 $A=80, B=20$의 비를 구한다.",
    "decisiveStep": "$\\log 10^{-4}=-4$, $\\log 10^{-10}=-10$을 대입해 $A/B=4$를 계산한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "상용로그",
      "l4": "실생활 활용"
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
            "term": "비례",
            "src": "stem",
            "quote": "A는 B의 몇 배인가?"
          }
        ],
        "method": [
          {
            "term": "상용로그",
            "src": "solution",
            "quote": "\\log 10^{-4}=-4"
          }
        ],
        "given": [
          {
            "term": "등식",
            "src": "stem",
            "quote": "D=10(\\log I+12)"
          }
        ],
        "condition": []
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
    "content": "두 양수 $a,b$가 모두 $1$보다 크고 $\\log_a b-\\log_b a=4$일 때, $\\log_{ab}(a^2 b)$의 값은?",
    "choices": [
      "$\\dfrac{5-\\sqrt{5}}{4}$",
      "$\\dfrac{7-\\sqrt{5}}{4}$",
      "$\\dfrac{7+\\sqrt{5}}{4}$",
      "$\\dfrac{9-\\sqrt{5}}{4}$",
      "$\\dfrac{9+\\sqrt{5}}{4}$"
    ],
    "answer": "②",
    "solution": "$t=\\log_a b$라 하면 $a>1, b>1$이므로 $t>0$이고 $\\log_b a=\\dfrac{1}{t}$이다.\n$\\begin{aligned}t - \\frac{1}{t} &= 4 \\implies t^2 - 4t - 1 = 0 \\implies t = 2+\\sqrt{5} \\quad (t>0)\\end{aligned}$\n밑변환 공식에 의해\n$\\begin{aligned}\\log_{ab}(a^2 b) &= \\frac{\\log_a(a^2 b)}{\\log_a(ab)} = \\frac{2+t}{1+t} = \\frac{4+\\sqrt{5}}{3+\\sqrt{5}} \\\\&= \\frac{(4+\\sqrt{5})(3-\\sqrt{5})}{(3+\\sqrt{5})(3-\\sqrt{5})} = \\frac{12-4\\sqrt{5}+3\\sqrt{5}-5}{9-5} = \\frac{7-\\sqrt{5}}{4}\\end{aligned}$\n따라서 구하는 값은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그의 역수 관계와 밑변환 계산 문항으로 도형이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식 근의 공식과 유리화로 풀이가 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "역수 로그 방정식의 양근을 구해 밑변환 분수식을 유리화하는 중상 난이도 문항이다.",
    "level": "중상",
    "primaryMethod": "$t=\\log_a b>0$으로 두어 이차방정식에서 $t=2+\\sqrt{5}$를 구하고 $\\log_{ab}(a^2b)=\\frac{2+t}{1+t}$를 유리화한다.",
    "decisiveStep": "$t>0$ 조건으로 $t=2+\\sqrt{5}$를 택한 뒤 분모를 유리화한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "밑변환과 이차방정식"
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
            "quote": "\\log_{ab}(a^2 b)의 값은?"
          }
        ],
        "method": [
          {
            "term": "밑변환",
            "src": "solution",
            "quote": "\\frac{\\log_a(a^2b)}{\\log_a(ab)}=\\frac{2+t}{1+t}"
          }
        ],
        "given": [
          {
            "term": "등식",
            "src": "stem",
            "quote": "\\log_a b-\\log_b a=4"
          }
        ],
        "condition": [
          {
            "term": "양수",
            "src": "stem",
            "quote": "두 양수 a,b가 모두 1보다 크고"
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
    "standardUnitKey": "H22-A-02",
    "subUnitKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "conceptClusterKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "category": "지수함수",
    "tags": [
      "H22-A-02",
      "H22-A-02-EXPONENTIAL_FUNCTION",
      "H22-A-02-EXPONENTIAL_FUNCTION"
    ],
    "content": "함수 $f(x)=(5^{2x}+5^{-2x})-4(5^x+5^{-x})+3$은 $x=p$일 때 최솟값 $m$을 갖는다. 이때 $m+5^p$의 값은?",
    "choices": [
      "$-3$",
      "$-2$",
      "$-1$",
      "$0$",
      "$1$"
    ],
    "answer": "②",
    "solution": "$t=5^x+5^{-x}$라 하면 산술·기하 평균의 관계에 의해 $t\\ge 2\\sqrt{5^x\\cdot 5^{-x}}=2$ (등호는 $x=0$일 때 성립)이고, $5^{2x}+5^{-2x}=t^2-2$이다.\n$\\begin{aligned}f(x) &= (t^2-2)-4t+3 = t^2-4t+1 = (t-2)^2-3\\end{aligned}$\n$t\\ge 2$에서 $t=2$, 즉 $x=p=0$일 때 최솟값 $m=-3$을 갖는다.\n따라서 $m+5^p=-3+5^0=-3+1=-2$이므로 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수식의 대칭 치환 최솟값 문항으로 도형이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "산술·기하 평균 치역 $t\\ge 2$와 이차함수 꼭짓점으로 풀이가 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대칭 지수식 치환과 산술·기하 평균의 등호 조건을 결합한 중 난이도 문항이다.",
    "level": "중",
    "primaryMethod": "$t=5^x+5^{-x}\\ge 2$로 치환해 $t^2-4t+1$의 최솟값과 그때의 $x$를 구한다.",
    "decisiveStep": "산술·기하 평균에서 $t\\ge 2$와 등호 조건 $x=0$을 동시에 얻는다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 최대·최소",
      "l4": "치환과 산술·기하 평균"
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
      "format": "최솟값 구하기",
      "slots": {
        "goal": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "x=p일 때 최솟값 m을 갖는다"
          }
        ],
        "method": [
          {
            "term": "산술기하평균",
            "src": "solution",
            "quote": "t\\ge 2\\sqrt{5^x\\cdot 5^{-x}}=2"
          }
        ],
        "given": [
          {
            "term": "지수함수",
            "src": "stem",
            "quote": "f(x)=(5^{2x}+5^{-2x})-4(5^x+5^{-x})+3"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/26_제일고_1학기_중간_고2_대수_유사4/q11-solution.svg",
    "solutionImageCaption": "치환 변수의 정의역이 꼭짓점에서 시작한다."
  },
  {
    "id": 12,
    "sourceQid": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "questionType": "객관식",
    "score": 4.3,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "대수",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-03",
    "subUnitKey": "H22-A-03-FUNCTION_INVERSE",
    "conceptClusterKey": "H22-A-03-FUNCTION_INVERSE",
    "category": "로그함수",
    "tags": [
      "H22-A-03",
      "H22-A-03-FUNCTION_INVERSE",
      "H22-A-03-FUNCTION_INVERSE"
    ],
    "content": "함수 $f(x)=k\\log_3 x+p$의 역함수 $g(x)$에 대하여 $g(4)=4$, $g(6)=12$일 때, $\\dfrac{p}{k}$의 값은? (단, $k\\ne 0$이고 $k,p$는 상수이다.)",
    "choices": [
      "$\\log_3\\dfrac{3}{4}$",
      "$\\log_3\\dfrac{5}{4}$",
      "$\\log_3 2$",
      "$\\log_3\\dfrac{9}{4}$",
      "$\\log_3\\dfrac{11}{4}$"
    ],
    "answer": "④",
    "solution": "$g$가 $f$의 역함수이므로 $g(4)=4 \\implies f(4)=4$이다.\n같은 방법으로 $g(6)=12 \\implies f(12)=6$이다.\n$$k\\log_3 4+p=4 \\quad \\cdots \\text{㉠}$$\n$$k\\log_3 12+p=6 \\quad \\cdots \\text{㉡}$$\n㉡에서 ㉠을 빼고 로그의 성질을 적용한다.\n$$k\\log_3\\frac{12}{4}=2 \\implies k=2$$\n이를 ㉠에 대입하면 $p=4-2\\log_3 4$이다.\n$$\\frac{p}{k}=2-\\log_3 4$$\n$$2-\\log_3 4=\\log_3\\frac94$$\n따라서 구하는 값은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "역함수 함숫값 조건으로 미정계수를 구하는 문항으로 도형이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "역함수 성질 $f(4)=4, f(12)=6$ 연립으로 풀이가 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "역함수 정의와 로그의 차 성질을 연립해 계수 비를 구하는 중상 난이도 문항이다.",
    "level": "중상",
    "primaryMethod": "역함수 조건을 $f(4)=4, f(12)=6$으로 바꾸어 연립해 $k=2$와 $\\frac{p}{k}$를 구한다.",
    "decisiveStep": "두 식의 차에서 $k\\log_3 3=2$로 $k=2$를 구한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "역함수",
      "l4": "역함수의 함숫값"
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
            "term": "식의값",
            "src": "stem",
            "quote": "\\frac{p}{k}의 값은?"
          }
        ],
        "method": [
          {
            "term": "역함수",
            "src": "stem",
            "quote": "역함수 g(x)에 대하여"
          }
        ],
        "given": [
          {
            "term": "로그함수",
            "src": "stem",
            "quote": "f(x)=k\\log_3 x+p"
          }
        ],
        "condition": [
          {
            "term": "함숫값",
            "src": "stem",
            "quote": "g(4)=4, g(6)=12"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/26_제일고_1학기_중간_고2_대수_유사4/q12-solution.svg",
    "solutionImageCaption": "역함수에서는 점의 가로와 세로 좌표가 뒤바뀐다."
  },
  {
    "id": 13,
    "sourceQid": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "questionType": "객관식",
    "score": 4.3,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONDITION",
    "standardCourse": "대수",
    "courseKey": "대수",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_FUNCTION",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_FUNCTION",
    "category": "삼각함수의 그래프",
    "tags": [
      "H22-A-04",
      "H22-A-04-TRIGONOMETRIC_FUNCTION",
      "H22-A-04-TRIGONOMETRIC_FUNCTION"
    ],
    "content": "삼각함수와 그 그래프에 대한 설명으로 옳지 않은 것은?",
    "choices": [
      "함수 $y=2\\sin(3x-1)$의 주기는 $\\dfrac{\\pi}{3}$이다.",
      "함수 $y=-3\\cos x+2$의 최댓값과 최솟값의 차는 $6$이다.",
      "두 함수 $f(x)=\\cos x$, $g(x)=\\sin\\left(\\dfrac{\\pi}{2}-x\\right)$는 같은 함수이다.",
      "함수 $h(x)=\\tan\\left\\{a\\left(x+\\dfrac{\\pi}{4}\\right)\\right\\}$ ($a>0$)의 주기가 $\\dfrac{\\pi}{2}$일 때, $h\\left(\\dfrac{\\pi}{4}\\right)=0$이다.",
      "함수 $y=3\\tan 2x-1$의 점근선의 방정식이 $x=k\\pi$ ($k$는 실수)일 때, 가장 작은 양수 $k$의 값은 $\\dfrac{1}{4}$이다."
    ],
    "answer": "①",
    "solution": "$\\begin{aligned}\\text{① } &\\text{함수 } y=2\\sin(3x-1)\\text{의 주기는 } \\frac{2\\pi}{3}\\ne \\frac{\\pi}{3}\\text{이다. (거짓)} \\\\\\text{② } &\\text{최댓값 } 5,\\; \\text{최솟값 } -1\\text{이므로 차는 } 5-(-1)=6\\text{이다. (참)} \\\\\\text{③ } &\\sin\\left(\\frac{\\pi}{2}-x\\right)=\\cos x\\text{이므로 같은 함수이다. (참)} \\\\\\text{④ } &\\frac{\\pi}{a}=\\frac{\\pi}{2}\\text{에서 } a=2\\text{이므로 } h\\left(\\frac{\\pi}{4}\\right)=\\tan\\pi=0\\text{이다. (참)} \\\\\\text{⑤ } &2x=n\\pi+\\frac{\\pi}{2} \\implies x=\\left(\\frac{n}{2}+\\frac{1}{4}\\right)\\pi\\text{이므로 가장 작은 양수 } k\\text{는 } \\frac{1}{4}\\text{이다. (참)}\\end{aligned}$\n따라서 옳지 않은 것은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각함수 그래프의 주기·최대최소·점근선 판별 문항으로 도형이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "각 선택지의 주기·변환·점근선 공식 확인으로 풀이가 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 삼각함수의 주기·대칭·점근선 성질을 종합적으로 판별하는 중 난이도 문항이다.",
    "level": "중",
    "primaryMethod": "사인·코사인·탄젠트 함수의 주기, 진폭, 여각 공식, 점근선을 각각 계산하여 거짓을 찾는다.",
    "decisiveStep": "$y=2\\sin(3x-1)$의 주기가 $\\frac{2\\pi}{3}$임을 확인한다.",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "삼각함수의 성질",
      "l4": "주기와 점근선"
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
            "term": "주기",
            "src": "solution",
            "quote": "\\frac{2\\pi}{3}\\ne\\frac{\\pi}{3}"
          }
        ],
        "given": [
          {
            "term": "삼각함수",
            "src": "stem",
            "quote": "y=2\\sin(3x-1)"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/26_제일고_1학기_중간_고2_대수_유사4/q13-solution.svg",
    "solutionImageCaption": "가로로 이동한 뒤에도 한 주기의 길이는 바뀌지 않는다."
  },
  {
    "id": 14,
    "sourceQid": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "questionType": "객관식",
    "score": 4.5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "대수",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-03",
    "subUnitKey": "H22-A-03-FUNCTION_COMPOSITION",
    "conceptClusterKey": "H22-A-03-FUNCTION_COMPOSITION",
    "category": "로그함수",
    "tags": [
      "H22-A-03",
      "H22-A-03-FUNCTION_COMPOSITION",
      "H22-A-03-FUNCTION_COMPOSITION"
    ],
    "content": "$0\\le x\\le 4$에서 정의된 함수 $f(x)=x^2-4x+7$와 두 로그함수 $g_1(x)=\\log_3(x+2)$, $g_2(x)=\\log_{\\frac{1}{5}}(x+10)$이 있다. 함수 $(g_1\\circ f)(x)$의 최댓값을 $M$, $(g_2\\circ f)(x)$의 최솟값을 $m$이라 할 때, $Mm=k\\log_5 17$을 만족한다. 정수 $k$의 값은?",
    "choices": [
      "$-2$",
      "$-1$",
      "$1$",
      "$2$",
      "$3$"
    ],
    "answer": "①",
    "solution": "$0\\le x\\le 4$에서 $f(x)=(x-2)^2+3$의 최솟값은 $f(2)=3$, 최댓값은 $f(0)=f(4)=7$이므로 $3\\le f(x)\\le 7$이다.\n$g_1(t)=\\log_3(t+2)$는 증가함수이므로 $t=7$일 때 최댓값 $M=\\log_3(7+2)=\\log_3 9=2$를 갖는다.\n$g_2(t)=\\log_{\\frac{1}{5}}(t+10)$은 감소함수이므로 $t=7$일 때 최솟값 $m=\\log_{\\frac{1}{5}}(7+10)=-\\log_5 17$을 갖는다.\n$\\begin{aligned}Mm &= 2\\times(-\\log_5 17) = -2\\log_5 17 \\implies k = -2\\end{aligned}$\n따라서 정수 $k$의 값은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수와 로그함수의 합성 최대·최소 문항으로 도형이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "속함수 치역 $3\\le f(x)\\le 7$과 두 로그함수의 증감 판별로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제한된 정의역의 이차함수 치역을 두 로그함수의 증감에 동시에 대입하는 중상 난이도 문항이다.",
    "level": "중상",
    "primaryMethod": "$0\\le x\\le 4$에서 속함수 $f(x)$의 치역 $[3,7]$을 구하고 $g_1$의 증가와 $g_2$의 감소를 적용한다.",
    "decisiveStep": "$M=\\log_3 9=2$, $m=-\\log_5 17$ 모두 $f(x)=7$에서 결정됨을 확인한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 최대·최소",
      "l4": "합성함수의 최대·최소"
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
      "format": "합성함수 최대·최소",
      "slots": {
        "goal": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "정수 k의 값은?"
          }
        ],
        "method": [
          {
            "term": "합성함수",
            "src": "stem",
            "quote": "(g_1\\circ f)(x)"
          }
        ],
        "given": [
          {
            "term": "로그함수",
            "src": "stem",
            "quote": "g_1(x)=\\log_3(x+2)"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "0\\le x\\le 4"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/26_제일고_1학기_중간_고2_대수_유사4/q14-solution.svg",
    "solutionImageCaption": "두 로그에 입력되는 이차함수의 높이 범위"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "questionType": "객관식",
    "score": 4.9,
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
    "content": "직선 $y=-2x$와 원 $x^2+y^2=20$이 만나는 점 중 제$2$사분면 위의 점을 $P$, 제$4$사분면 위의 점을 $Q$라 하자. 동경 $OP$가 나타내는 각의 크기를 $\\theta_1$, 동경 $OQ$가 나타내는 각의 크기를 $\\theta_2$라 할 때, $\\sin\\theta_1+\\cos\\theta_2$의 값은? (단, $x$축의 양의 방향을 시초선으로 한다.)",
    "choices": [
      "$\\dfrac{\\sqrt{5}}{5}$",
      "$\\dfrac{2\\sqrt{5}}{5}$",
      "$\\dfrac{\\sqrt{5}}{2}$",
      "$\\dfrac{4\\sqrt{5}}{5}$",
      "$\\dfrac{3\\sqrt{5}}{5}$"
    ],
    "answer": "⑤",
    "solution": "$y=-2x$를 $x^2+y^2=20$에 대입하면 $5x^2=20 \\implies x=\\pm 2$이다.\n따라서 $P(-2,4)$, $Q(2,-4)$이고 반지름의 길이는 $r=\\sqrt{20}=2\\sqrt{5}$이다.\n$\\begin{aligned}\\sin\\theta_1 &= \\frac{4}{2\\sqrt{5}} = \\frac{2}{\\sqrt{5}}, \\quad \\cos\\theta_2 = \\frac{2}{2\\sqrt{5}} = \\frac{1}{\\sqrt{5}} \\\\\\sin\\theta_1+\\cos\\theta_2 &= \\frac{2}{\\sqrt{5}}+\\frac{1}{\\sqrt{5}} = \\frac{3}{\\sqrt{5}} = \\frac{3\\sqrt{5}}{5}\\end{aligned}$\n따라서 구하는 값은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "직선과 원의 교점 좌표에서 삼각함수 값을 구하는 문항으로 발문에 도형이 없다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "교점 $P(-2,4), Q(2,-4)$ 좌표와 삼각함수 정의로 풀이가 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원과 직선의 교점을 구해 동경별 삼각함수 값을 계산하는 중 난이도 문항이다.",
    "level": "중",
    "primaryMethod": "직선과 원의 연립방정식으로 $P(-2,4), Q(2,-4)$를 구한 뒤 정의에 따라 $\\sin\\theta_1+\\cos\\theta_2$를 계산한다.",
    "decisiveStep": "반지름 $r=2\\sqrt{5}$와 각 사분면 점의 좌표를 정확히 대입한다.",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 정의",
      "l4": "원과 직선의 교점"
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
            "term": "합",
            "src": "stem",
            "quote": "\\sin\\theta_1+\\cos\\theta_2의 값은?"
          }
        ],
        "method": [
          {
            "term": "연립방정식",
            "src": "solution",
            "quote": "5x^2=20"
          }
        ],
        "given": [
          {
            "term": "원의방정식",
            "src": "stem",
            "quote": "원 x^2+y^2=20"
          }
        ],
        "condition": [
          {
            "term": "좌표",
            "src": "solution",
            "quote": "P(-2,4), Q(2,-4)"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/26_제일고_1학기_중간_고2_대수_유사4/q15-solution.svg",
    "solutionImageCaption": "동경 P와 Q의 투영 길이로 삼각비를 읽는다.",
    "image": "assets/images/26_제일고_1학기_중간_고2_대수_유사4/q15-problem.svg",
    "imageAlt": "원점 중심의 원을 내려가는 직선이 가로지른다. 왼쪽 위의 교점은 P, 오른쪽 아래의 교점은 Q이다."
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
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_LOG",
    "category": "지수",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "원 $C: x^2+y^2-6x-8y+16=0$이 있다. 원점 $O$와 원 $C$ 위의 점 $P$에 대하여 $2^{\\frac{\\overline{OP}}{2}}$가 $2$의 양의 정수 거듭제곱이 되게 하는 점 $P$의 개수는?",
    "choices": [
      "$4$개",
      "$5$개",
      "$6$개",
      "$7$개",
      "$8$개"
    ],
    "answer": "③",
    "solution": "원 $C$의 방정식을 표준형으로 고치면 $(x-3)^2+(y-4)^2=3^2$이므로 중심은 $M(3,4)$, 반지름의 길이는 $3$이다.\n원점 $O(0,0)$과 중심 $M(3,4)$ 사이의 거리는 $\\overline{OM}=\\sqrt{3^2+4^2}=5$이므로\n$\\begin{aligned}5-3 \\le \\overline{OP} \\le 5+3 \\implies 2 \\le \\overline{OP} \\le 8\\end{aligned}$\n$2^{\\frac{\\overline{OP}}{2}}$가 $2$의 양의 정수 거듭제곱이 되려면 $\\dfrac{\\overline{OP}}{2}$가 양의 정수여야 하므로 $\\overline{OP}\\in\\{2, 4, 6, 8\\}$이다.\n$\\overline{OP}=2$ (최소)일 때 $1$개, $\\overline{OP}=8$ (최대)일 때 $1$개, $\\overline{OP}=4, 6$일 때 각각 $2$개씩이므로 점 $P$의 개수는 $1+2+2+1=6$개이다. 따라서 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원 위 점까지의 거리 범위와 지수 자연수 조건 문항으로 발문에 도형이 없다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "중심 거리 $\\overline{OM}=5$와 반지름 $3$으로 거리 범위 및 점 개수가 결정된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원 위의 점까지 거리의 최대·최소와 거듭제곱 자연수 조건을 결합해 대칭 개수를 세는 중상 난이도 문항이다.",
    "level": "중상",
    "primaryMethod": "원 위 점까지의 거리 범위 $2\\le\\overline{OP}\\le 8$에서 $\\frac{\\overline{OP}}{2}$가 정수가 되는 값별 점의 개수를 센다.",
    "decisiveStep": "양 끝값 $\\overline{OP}=2, 8$에서는 $1$개씩, 내부값 $4, 6$에서는 $2$개씩 존재함을 구분한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "거듭제곱근",
      "l4": "원의 거리와 자연수 조건"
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
            "term": "개수",
            "src": "stem",
            "quote": "점 P의 개수는?"
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "1+2+2+1=6"
          }
        ],
        "given": [
          {
            "term": "원의방정식",
            "src": "stem",
            "quote": "원 C: x^2+y^2-6x-8y+16=0"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "2^{\\frac{\\overline{OP}}{2}}가 자연수"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "image": "assets/images/26_제일고_1학기_중간_고2_대수_유사4/q16-problem.svg",
    "imageAlt": "좌표평면의 원점 O 오른쪽 위쪽에 주어진 원 C가 놓여 있다."
  },
  {
    "id": 17,
    "sourceQid": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "questionType": "객관식",
    "score": 4.9,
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
    "content": "함수 $y=a\\sin(bx-c)+1$의 그래프가 다음 그림과 같이 점 $\\left(\\dfrac{5\\pi}{12},-2\\right)$에서 최솟값 $-2$를 갖고 점 $\\left(\\dfrac{11\\pi}{12},4\\right)$에서 최댓값 $4$를 가지며 주기가 $\\pi$일 때, 상수 $a,b,c$에 대하여 $abc$의 값은? (단, $a<0$, $b>0$, $0<c<\\pi$이다.)",
    "choices": [
      "$-2\\pi$",
      "$-3\\pi$",
      "$-4\\pi$",
      "$-5\\pi$",
      "$-\\pi$"
    ],
    "answer": "①",
    "solution": "최댓값이 $4$, 최솟값이 $-2$이고 $a<0$이므로 $|a|=\\dfrac{4-(-2)}{2}=3$에서 $a=-3$이다.\n주기가 $\\pi$이고 $b>0$이므로 $\\dfrac{2\\pi}{b}=\\pi \\implies b=2$이다.\n따라서 $y=-3\\sin(2x-c)+1$이 점 $\\left(\\dfrac{5\\pi}{12},-2\\right)$를 지나므로\n$\\begin{aligned}-3\\sin\\left(\\frac{5\\pi}{6}-c\\right)+1 &= -2 \\implies \\sin\\left(\\frac{5\\pi}{6}-c\\right) = 1\\end{aligned}$\n$0<c<\\pi$이므로 $-\\dfrac{\\pi}{6}<\\dfrac{5\\pi}{6}-c<\\dfrac{5\\pi}{6}$이고, 이 범위에서 $\\sin$ 값이 $1$인 각은 $\\dfrac{\\pi}{2}$뿐이다.\n$\\begin{aligned}\\frac{5\\pi}{6}-c &= \\frac{\\pi}{2} \\implies c = \\frac{\\pi}{3}\\end{aligned}$\n따라서 $abc=(-3)\\times 2\\times\\dfrac{\\pi}{3}=-2\\pi$이므로 ①이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "일반 사인함수 y=-3sin(2x-pi/3)+1 곡선과 최댓값·최솟값 점선 보조선 작도 지원",
      "spec": "좌표평면 위에 y=-3sin(2x-pi/3)+1의 그래프를 그리고 중심선 y=1(점선), 최솟값 점 (5pi/12, -2), 최댓값 점 (11pi/12, 4), x절편 및 y절편 (0, 1+3sqrt(3)/2) 부근의 주기 구조를 점선 보조선과 라벨로 표기한다."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "일반 사인함수 y=-3sin(2x-pi/3)+1 곡선과 최댓값·최솟값 점선 보조선 작도 지원",
      "spec": "좌표평면 위에 y=-3sin(2x-pi/3)+1의 그래프를 그리고 중심선 y=1(점선), 최솟값 점 (5pi/12, -2), 최댓값 점 (11pi/12, 4), x절편 및 y절편 (0, 1+3sqrt(3)/2) 부근의 주기 구조를 점선 보조선과 라벨로 표기한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사인함수의 진폭·주기·위상이동을 그래프 정보에서 역산하는 중 난이도 문항이다.",
    "level": "중",
    "primaryMethod": "최대·최소에서 $a=-3$, 주기 $\\pi$에서 $b=2$를 구한 뒤 최솟값 점을 대입해 $c=\\frac{\\pi}{3}$을 결정한다.",
    "decisiveStep": "$0<c<\\pi$ 범위에서 $\\sin\\left(\\frac{5\\pi}{6}-c\\right)=1$의 유일한 해 $c=\\frac{\\pi}{3}$을 구한다.",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "삼각함수의 그래프",
      "l4": "미정계수 결정"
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
      "format": "그래프 해석형",
      "slots": {
        "goal": [
          {
            "term": "곱",
            "src": "stem",
            "quote": "abc의 값은?"
          }
        ],
        "method": [
          {
            "term": "주기",
            "src": "solution",
            "quote": "\\frac{2\\pi}{b}=\\pi"
          }
        ],
        "given": [
          {
            "term": "삼각함수",
            "src": "stem",
            "quote": "y=a\\sin(bx-c)+1"
          }
        ],
        "condition": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "최솟값 -2를 갖고"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "image": "assets/images/26_제일고_1학기_중간_고2_대수_유사4/q17-problem.svg",
    "imageAlt": "사인 곡선은 가로 좌표 5π/12에서 높이 -2의 최솟값, 가로 좌표 11π/12에서 높이 4의 최댓값을 갖는다.",
    "solutionImage": "assets/images/26_제일고_1학기_중간_고2_대수_유사4/q17-solution.svg",
    "solutionImageCaption": "최솟값과 최댓값으로 진폭 및 위상을 읽는다."
  },
  {
    "id": 18,
    "sourceQid": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "questionType": "객관식",
    "score": 4.9,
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
    "content": "함수 $f(x)=\\log_2|4x|$의 그래프와 $x$축과의 교점을 $A,B$, 곡선 $y=f(x)$와 직선 $y=4$의 교점을 $C,D$라 하자. 네 점 $A,B,C,D$로 이루어진 사각형의 넓이는?",
    "choices": [
      "$15$",
      "$16$",
      "$17$",
      "$18$",
      "$19$"
    ],
    "answer": "③",
    "solution": "$f(x)=\\log_2|4x|=0$에서 $|4x|=1 \\implies x=\\pm\\dfrac{1}{4}$이므로 두 점 $A,B$ 사이의 거리는 $\\overline{AB}=\\dfrac{1}{4}-\\left(-\\dfrac{1}{4}\\right)=\\dfrac{1}{2}$이다.\n$f(x)=\\log_2|4x|=4$에서 $|4x|=16 \\implies x=\\pm 4$이므로 두 점 $C,D$ 사이의 거리는 $\\overline{CD}=4-(-4)=8$이다.\n사각형 $ACDB$는 아랫변의 길이가 $\\dfrac{1}{2}$, 윗변의 길이가 $8$, 높이가 $4$인 등변사다리꼴이므로 넓이는\n$\\begin{aligned}\\frac{1}{2}\\times\\left(\\frac{1}{2}+8\\right)\\times 4 &= 2\\times\\frac{17}{2} = 17\\end{aligned}$\n따라서 구하는 넓이는 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "절댓값 로그함수 교점으로 이루어진 사다리꼴 넓이 문항으로 발문에 도형이 없다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$x$절편과 $y=4$ 교점 좌표를 구해 사다리꼴 넓이 공식으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값 로그함수의 대칭성과 사다리꼴 넓이를 결합한 중상 난이도 문항이다.",
    "level": "중상",
    "primaryMethod": "$y=0$과 $y=4$에서의 절댓값 로그방정식을 풀어 두 밑변 길이 $\\frac{1}{2}, 8$을 구하고 사다리꼴 넓이를 계산한다.",
    "decisiveStep": "$|4x|=1$과 $|4x|=16$에서 $x=\\pm\\frac{1}{4}, \\pm 4$를 구한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 그래프",
      "l4": "절댓값 그래프와 도형의 넓이"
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
      "format": "넓이 구하기",
      "slots": {
        "goal": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "사각형의 넓이는?"
          }
        ],
        "method": [
          {
            "term": "등변사다리꼴",
            "src": "solution",
            "quote": "\\frac{1}{2}\\times\\left(\\frac{1}{2}+8\\right)\\times 4=17"
          }
        ],
        "given": [
          {
            "term": "로그함수",
            "src": "stem",
            "quote": "f(x)=\\log_2|4x|"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "",
    "image": "assets/images/26_제일고_1학기_중간_고2_대수_유사4/q18-problem.svg",
    "imageAlt": "로그곡선은 세로축 양쪽에 한 가지씩 있으며, 가로축의 두 교점과 높이 4의 두 교점을 연결한 사각형을 표시한다.",
    "solutionImage": "assets/images/26_제일고_1학기_중간_고2_대수_유사4/q18-solution.svg",
    "solutionImageCaption": "등변사다리꼴의 두 밑변과 높이"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "questionType": "객관식",
    "score": 4.9,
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
    "content": "직선 $y=-\\dfrac{2}{n}x+1$과 함수 $y=\\sin\\left(\\dfrac{\\pi x}{3}\\right)$의 그래프가 제$4$사분면에서 만나는 서로 다른 점이 $3$개가 되도록 하는 모든 자연수 $n$의 값의 합은?",
    "choices": [
      "$98$",
      "$104$",
      "$108$",
      "$110$",
      "$111$"
    ],
    "answer": "⑤",
    "solution": "교점은 $n/2<x\\le n$이고 사인함수가 음수인 구간 $(L,L+3)$ ($L=3,9,15,\\dots$)에 있다. 이 구간에서 $F(x)=\\sin(\\pi x/3)-1+2x/n$은 아래로 볼록하다.\n- $n\\le L+1$: 교점이 없다. $n\\le L$이면 구간이 비고, $n=L+1$이면 $0<t=x-L\\le1$에서 직선의 절댓값은 $1-2(1-t)/n\\ge(1+t)/2$이다. $t\\le3/4$이면 $\\sin(\\pi t/3)\\le\\pi t/3<(1+t)/2$, $t>3/4$이면 $\\sin(\\pi t/3)\\le\\sqrt3/2<7/8<(1+t)/2$이다.\n- $L+2\\le n\\le2L-1$: 양 끝에서 $F$가 양수, 가운데 $x=L+3/2$에서 음수이므로 교점이 $2$개이다.\n- $2L\\le n\\le2L+5$: $F(n/2)\\le0<F(L+3)$이므로 교점이 $1$개이다. $n=2L$에서 왼쪽 끝의 교점은 $x$축 위이므로 제외한다.\n- $n\\ge2L+6$: 이 구간은 $x>n/2$에 들어가지 않는다.\n$n=1$부터 $29$까지 위 규칙을 적용하면 교점이 $3$개인 것은 $11,18,19,20,21,22$이다. $n\\ge30$이면 $n/2$를 넘는 첫 $L$에 대해 $L\\le n/2+6$, $L+9\\le n$이므로 $(L,L+3)$과 $(L+6,L+9)$에서 각각 두 교점이 생긴다. 구하는 합은 $111$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각함수와 직선의 제4사분면 교점 개수 문항으로 발문에 도형이 없다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "직선의 $y=-1$ 도달점 $x=n$과 주기 $6$의 극솟값 위치 비교로 풀이가 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주기 $6$ 사인곡선과 직선의 제4사분면 교점 개수 경계를 $n$별로 판별하는 중상 난이도 문항이다.",
    "level": "상",
    "primaryMethod": "주기 $6$인 사인곡선의 음수 구간 $(3,6), (9,12)$와 직선 $y=-\\frac{2}{n}x+1$의 $y=-1$ 절편 $x=n$을 비교해 교점이 $3$개인 $n$을 구한다.",
    "decisiveStep": "직선이 $y=-1$에 도달하는 $x=n$의 위치에 따라 두 번째 음수 구간의 교점 개수가 $0, 1, 2$개로 갈림을 판별한다.",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "삼각함수와 직선의 교점",
      "l4": "교점의 개수"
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
            "term": "주기",
            "src": "solution",
            "quote": "주기는 6"
          }
        ],
        "given": [
          {
            "term": "삼각함수",
            "src": "stem",
            "quote": "y=\\sin\\left(\\frac{\\pi x}{3}\\right)"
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
    "hold": "",
    "solutionImage": "assets/images/26_제일고_1학기_중간_고2_대수_유사4/q19-solution.svg",
    "solutionImageCaption": "n=11의 제4사분면 교점 하나와 두 개"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "questionType": "서답형",
    "score": 2,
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
    "content": "[서답형 1] 다음 각을 일반각 표현으로 나타내고, 제 몇 사분면의 각인지 서술하시오.\n$$-\\dfrac{13}{6}\\pi$$",
    "choices": [],
    "answer": "$\\dfrac{11}{6}\\pi + 2n\\pi$ ($n$은 정수), 제4사분면",
    "solution": "$\\begin{aligned}-\\frac{13}{6}\\pi &= -4\\pi + \\frac{11}{6}\\pi = 2\\pi\\times(-2) + \\frac{11}{6}\\pi\\end{aligned}$\n따라서 일반각 표현은 $\\dfrac{11}{6}\\pi + 2n\\pi$ ($n$은 정수)이고, $\\dfrac{3}{2}\\pi<\\dfrac{11}{6}\\pi<2\\pi$이므로 제$4$사분면의 각이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "호도법 각의 일반각 표현과 사분면 판별 문항으로 도형이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$-4\\pi+\\frac{11}{6}\\pi$ 변형으로 풀이가 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음의 호도법 각을 일반각으로 고치고 사분면을 판별하는 기본 서술형 문항이다.",
    "level": "하",
    "primaryMethod": "$-\\frac{13}{6}\\pi$에 $4\\pi$를 더해 $[0,2\\pi)$ 범위의 동경각 $\\frac{11}{6}\\pi$를 구한다.",
    "decisiveStep": "$\\frac{3}{2}\\pi<\\frac{11}{6}\\pi<2\\pi$에서 제4사분면임을 판정한다.",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "일반각과 호도법",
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
      "format": "표현 및 판별",
      "slots": {
        "goal": [
          {
            "term": "일반각",
            "src": "stem",
            "quote": "일반각 표현으로 나타내고"
          }
        ],
        "method": [
          {
            "term": "일반각",
            "src": "solution",
            "quote": "-4\\pi+\\frac{11}{6}\\pi"
          }
        ],
        "given": [
          {
            "term": "각",
            "src": "stem",
            "quote": "-\\frac{13}{6}\\pi"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/26_제일고_1학기_중간_고2_대수_유사4/q20-solution.svg",
    "solutionImageCaption": "정수 바퀴를 빼거나 더해도 같은 동경을 얻는다."
  },
  {
    "id": 21,
    "sourceQid": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "questionType": "서답형",
    "score": 5.5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "대수",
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
    "content": "[서답형 2] 모든 실수 $x$에 대하여 부등식 $x^2-2\\sqrt{2}\\,x\\sin\\left(\\dfrac{\\pi}{2}+\\theta\\right)+3\\cos(2\\pi-\\theta)-1>0$이 성립하도록 하는 $\\theta$의 범위에 대하여 $\\tan\\theta$ 값의 범위를 구하고 그 풀이 과정을 함께 서술하시오. (단, $\\theta\\ne\\dfrac{\\pi}{2}, \\dfrac{3\\pi}{2}$이고 $0<\\theta<2\\pi$이다.)",
    "choices": [],
    "answer": "$-\\sqrt{3}<\\tan\\theta<0$ 또는 $0<\\tan\\theta<\\sqrt{3}$",
    "solution": "$\\sin\\left(\\dfrac{\\pi}{2}+\\theta\\right)=\\cos\\theta$, $\\cos(2\\pi-\\theta)=\\cos\\theta$이므로 주어진 이차부등식은\n$\\begin{aligned}x^2 - 2\\sqrt{2}\\,(\\cos\\theta)x + 3\\cos\\theta - 1 > 0\\end{aligned}$\n모든 실수 $x$에 대하여 성립하려면 판별식 $D<0$이어야 하므로\n$\\begin{aligned}\\frac{D}{4} &= (\\sqrt{2}\\cos\\theta)^2 - (3\\cos\\theta - 1) < 0 \\\\2\\cos^2\\theta - 3\\cos\\theta + 1 &< 0 \\\\(2\\cos\\theta - 1)(\\cos\\theta - 1) &< 0 \\implies \\frac{1}{2} < \\cos\\theta < 1\\end{aligned}$\n$0<\\theta<2\\pi$에서 이를 만족시키는 $\\theta$의 범위는 $0<\\theta<\\dfrac{\\pi}{3}$ 또는 $\\dfrac{5\\pi}{3}<\\theta<2\\pi$이다.\n따라서 $\\tan\\theta$의 값의 범위는 $-\\sqrt{3}<\\tan\\theta<0$ 또는 $0<\\tan\\theta<\\sqrt{3}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차절대부등식 판별식과 삼각부등식 문항으로 도형이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 $D<0$ 인수분해와 $\\tan\\theta$ 치역 계산으로 풀이가 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각변환·절대부등식 판별식·삼각부등식·탄젠트 치역 변환을 모두 연결하는 고난이도 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "각변환 후 이차부등식의 판별식 $D<0$을 풀어 $\\frac{1}{2}<\\cos\\theta<1$을 얻고 $\\tan\\theta$의 범위를 구한다.",
    "decisiveStep": "$\\theta=0, 2\\pi$가 제외되므로 $\\tan\\theta=0$이 빠짐에 유의한다.",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "삼각부등식",
      "l4": "판별식과 탄젠트 범위"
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
            "quote": "\\tan\\theta 값의 범위를 구하고"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "(2\\cos\\theta-1)(\\cos\\theta-1)<0"
          }
        ],
        "given": [
          {
            "term": "절대부등식",
            "src": "stem",
            "quote": "모든 실수 x에 대하여 부등식"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "0<\\theta<2\\pi"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/26_제일고_1학기_중간_고2_대수_유사4/q21-solution.svg",
    "solutionImageCaption": "코사인 높이 1/2보다 크고 1보다 작은 양끝 구간"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "questionType": "서답형",
    "score": 5.5,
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
    "content": "[서답형 3] $1$보다 큰 자연수 $n$에 대하여 $n^2-12n+20$의 $n$제곱근 중 서로 다른 실수인 것의 개수를 $f(n)$이라 할 때, $f(2)+f(3)+f(4)+\\cdots+f(11)$의 값을 구하고 그 풀이 과정을 함께 서술하시오.",
    "choices": [],
    "answer": "7",
    "solution": "$A(n)=n^2-12n+20=(n-2)(n-10)$이라 두자.\n$\\begin{aligned}&n\\text{이 홀수}(3,5,7,9,11)\\text{이면 } A(n)\\text{의 부호에 관계없이 } f(n)=1 \\quad (\\text{합 } 5) \\\\&n=2, 10\\text{이면 } A(n)=0\\text{이므로 } f(2)=1,\\; f(10)=1 \\quad (\\text{합 } 2) \\\\&n=4, 6, 8\\text{이면 } A(n)<0\\text{이고 } n\\text{이 짝수이므로 } f(4)=f(6)=f(8)=0\\end{aligned}$\n따라서 $f(2)+f(3)+\\cdots+f(11)=5+2+0=7$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "실수인 거듭제곱근의 개수 합산 문항으로 도형이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$n$의 홀짝과 $(n-2)(n-10)$의 부호 분류로 풀이가 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "여러 자연수에 대해 이차식의 부호와 홀짝성을 체계적으로 분류해 합산하는 중상 난이도 서술형 문항이다.",
    "level": "중상",
    "primaryMethod": "$n=2$부터 $11$까지 홀수, 영점($2, 10$), 음수 짝수($4,6,8$)로 분류해 $f(n)$을 합한다.",
    "decisiveStep": "$n=4,6,8$일 때 $(n-2)(n-10)<0$이므로 짝수제곱근 중 실수가 $0$개임을 판별한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "거듭제곱근",
      "l4": "실수인 거듭제곱근의 개수"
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
            "quote": "f(2)+f(3)+\\cdots+f(11)의 값"
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "f(2)=1, f(4)=f(6)=f(8)=0"
          }
        ],
        "given": [
          {
            "term": "거듭제곱근",
            "src": "stem",
            "quote": "n^2-12n+20의 n제곱근"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "1보다 큰 자연수 n"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/26_제일고_1학기_중간_고2_대수_유사4/q22-solution.svg",
    "solutionImageCaption": "두 근 2와 10 사이에서 진수의 부호가 음수이다."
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
    "category": "지수함수",
    "tags": [
      "H22-A-02",
      "H22-A-02-EXPONENTIAL_FUNCTION",
      "H22-A-02-EXPONENTIAL_FUNCTION"
    ],
    "content": "[서답형 4] 함수 $f(x)$를\n$$f(x)=\\begin{cases} x+14 & (x<-2) \\\\ |2^{2-x}-4| & (x\\ge -2) \\end{cases}$$\n라 하자. $|n|\\le 10$인 정수 $n$에 대하여 직선 $y=n$과 함수 $y=f(x)$의 그래프가 만나는 서로 다른 교점의 개수를 $g(n)$이라 하자. $g(n_1)+g(n_2)=3$이 되는 순서쌍 $(n_1,n_2)$의 개수를 풀이 과정과 함께 서술하시오.",
    "choices": [],
    "answer": "160",
    "solution": "$x<-2$에서 $f(x)=x+14$는 직선으로 $(-\\infty, 12)$의 모든 값을 $1$번씩 갖는다.\n$x\\ge -2$에서 $2^{2-x}-4$는 $x=-2$일 때 $12$, $x=0$일 때 $0$이며 $x\\to\\infty$일 때 $-4$에 수렴한다.\n따라서 $x\\ge -2$에서 $|2^{2-x}-4|$는 $(0,4)$에서 $2$번, $0$과 $[4,12]$에서 $1$번씩 나타난다.\n이를 종합하면 정수 $n$ ($-10\\le n\\le 10$)에 대하여 $g(n)$은 다음과 같다.\n$\\begin{aligned}&n\\in\\{-10,\\dots,-1\\} \\;(10\\text{개}) \\implies g(n)=1 \\\\&n=0 \\;(1\\text{개}) \\implies g(0)=2 \\\\&n\\in\\{1, 2, 3\\} \\;(3\\text{개}) \\implies g(n)=3 \\\\&n\\in\\{4, 5, \\dots, 10\\} \\;(7\\text{개}) \\implies g(n)=2\\end{aligned}$\n$g(n_1)+g(n_2)=3$이 되려면 $\\{g(n_1), g(n_2)\\}=\\{1, 2\\}$ 또는 $\\{0, 3\\}$이어야 하는데, $-10\\le n\\le 10$에서 $g(n)=0$인 정수는 없다.\n따라서 $(g(n_1), g(n_2))=(1, 2)$인 경우 $10\\times 8=80$개, $(2, 1)$인 경우 $8\\times 10=80$개이므로 총 순서쌍의 개수는 $80+80=160$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "구간별 지수함수의 수평선 교점 개수 문항으로 발문에 도형이 없다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "구간별 치역과 점근선 $y=4$에 따른 교점 개수 분류로 풀이가 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "구간별 절댓값 지수함수의 교점 개수 함수를 구하고 순서쌍 경우의 수를 세는 고난이도 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "구간 $x<-2$와 $x\\ge -2$에서 치역·점근선 $y=4$를 구해 정수 $n$별 $g(n)$을 분류하고 합이 $3$인 순서쌍을 센다.",
    "decisiveStep": "$n\\in\\{4,\\dots,10\\}$에서는 $x<-2$에서 $1$개, $x\\ge -2$에서 $1$개씩 총 $2$개의 교점이 생김을 정확히 파악한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 그래프",
      "l4": "구간별 함수와 교점 개수"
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
            "quote": "순서쌍 (n_1,n_2)의 개수"
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "(1,2)인 경우 10\\times 8=80개"
          }
        ],
        "given": [
          {
            "term": "지수함수",
            "src": "stem",
            "quote": "|2^{2-x}-4|"
          }
        ],
        "condition": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "|n|\\le 10인 정수 n"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/26_제일고_1학기_중간_고2_대수_유사4/q23-solution.svg",
    "solutionImageCaption": "아래 점선 y=2에서는 3개, 위 점선 y=4에서는 2개의 교점이 생긴다. 오른쪽 가지는 y=4에 가까워질 뿐 닿지 않는다."
  }
];
