window.examTitle = "26_제일고_1학기_중간_고2_대수_유사3";
window.examDisplayTitle = "26_제일고_1학기_중간_고2_대수_유사2";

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
    "content": "다음 식의 값을 간단히 하면 $a\\sqrt[3]{3}$이다. 정수 $a$의 값은? $$\\sqrt[3]{3}\\times\\sqrt[3]{27}-2\\sqrt{\\sqrt[3]{9}}$$",
    "choices": [
      "$-2$",
      "$-1$",
      "$0$",
      "$1$",
      "$2$"
    ],
    "answer": "④",
    "solution": "$\\begin{aligned} \\sqrt[3]{3}\\times\\sqrt[3]{27} - 2\\sqrt{\\sqrt[3]{9}} &= \\sqrt[3]{3\\times 3^3} - 2\\sqrt[6]{3^2} \\\\ &= \\sqrt[3]{3^4} - 2\\sqrt[3]{3} \\\\ &= 3\\sqrt[3]{3} - 2\\sqrt[3]{3} = \\sqrt[3]{3} \\end{aligned}$ 따라서 $a=1$이므로 정답은 ④이다.",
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
    "difficultyReason": "거듭제곱근의 기본 성질과 지수 약분을 바로 적용하는 1단계 계산 문항이다.",
    "level": "하",
    "primaryMethod": "거듭제곱근의 성질로 $\\sqrt[3]{9}\\times\\sqrt[3]{27}=3\\sqrt[3]{3}$과 $\\sqrt{\\sqrt[3]{9}}=\\sqrt[3]{3}$을 동류항으로 정리한다.",
    "decisiveStep": "$\\sqrt[6]{3^2}=\\sqrt[3]{3}$으로 근호 지수를 통일해 $3\\sqrt[3]{3}-2\\sqrt[3]{3}$을 계산한다.",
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
            "quote": "정수 a의 값은?"
          }
        ],
        "method": [
          {
            "term": "거듭제곱근",
            "src": "solution",
            "quote": "\\sqrt[6]{3^2}=\\sqrt[3]{3}"
          }
        ],
        "given": [
          {
            "term": "거듭제곱근",
            "src": "stem",
            "quote": "\\sqrt[3]{9}\\times\\sqrt[3]{27}"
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
    "content": "다음 식의 값을 간단히 하면 $\\log n$이다. 자연수 $n$의 값은? $$2\\log 5 + \\log 12 - \\log 15$$",
    "choices": [
      "$10$",
      "$12$",
      "$15$",
      "$18$",
      "$20$"
    ],
    "answer": "⑤",
    "solution": "$\\begin{aligned} 2\\log 5 + \\log 12 - \\log 15 &= \\log 5^2 + \\log 12 - \\log 15 \\\\ &= \\log\\frac{25\\times 12}{15} \\\\ &= \\log 20 \\end{aligned}$ 따라서 $n=20$이므로 정답은 ⑤이다.",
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
    "difficultyReason": "상용로그의 기본 덧셈·뺄셈 성질을 바로 적용하는 1단계 계산 문항이다.",
    "level": "하",
    "primaryMethod": "로그의 계수를 진수의 지수로 올린 뒤 덧셈·뺄셈 성질로 하나의 상용로그 $\\log 20$으로 합친다.",
    "decisiveStep": "$\\frac{25\\times 12}{15}=20$으로 진수를 약분하여 $n=20$을 구한다.",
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
            "quote": "자연수 n의 값은?"
          }
        ],
        "method": [
          {
            "term": "로그",
            "src": "solution",
            "quote": "\\log\\frac{25\\times 12}{15}"
          }
        ],
        "given": [
          {
            "term": "상용로그",
            "src": "stem",
            "quote": "2\\log 5+\\log 12-\\log 15"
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
    "content": "다음 계산에서 잘못된 부분은? $$\\begin{matrix} 4 = (4^2)^{\\frac{1}{2}} & = (2^4)^{\\frac{1}{2}} & = 2^{4\\times\\frac{1}{2}} & = 4 \\\\ \\uparrow & \\uparrow & \\uparrow & \\uparrow \\\\ \\text{①} & \\text{②} & \\text{③} & \\text{④} \\end{matrix}$$",
    "choices": [
      "$4 = (4^2)^{\\frac{1}{2}}$",
      "$(4^2)^{\\frac{1}{2}} = (2^4)^{\\frac{1}{2}}$",
      "$(2^4)^{\\frac{1}{2}} = 2^{4\\times\\frac{1}{2}}$",
      "$2^{4\\times\\frac{1}{2}} = 4$",
      "잘못된 부분이 없다."
    ],
    "answer": "⑤",
    "solution": "$\\begin{aligned} 4 &= 16^{\\frac{1}{2}} = (4^2)^{\\frac{1}{2}} && \\text{(① 참, 밑이 양수 }4>0\\text{)} \\\\ &= (2^4)^{\\frac{1}{2}} && \\text{(② 참, }4^2=2^4\\text{)} \\\\ &= 2^{4\\times\\frac{1}{2}} && \\text{(③ 참, 양수 밑의 지수법칙 성립)} \\\\ &= 2^2 = 4 && \\text{(④ 참)} \\end{aligned}$ 따라서 모든 등식이 옳으므로 정답은 ⑤이다.",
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
    "difficultyReason": "유리수 지수법칙의 밑 조건(양수)을 점검하는 기본 판별 문항이다.",
    "level": "하",
    "primaryMethod": "유리수 지수법칙이 밑이 양수일 때 항상 성립함을 확인하여 각 등식의 참·거짓을 판별한다.",
    "decisiveStep": "밑이 모두 양수($4>0$, $2>0$)이므로 ①~④의 등식이 모두 성립함을 확인한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수의 확장",
      "l4": "유리수 지수"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-069은 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "판별형",
      "slots": {
        "goal": [
          {
            "term": "등식의성질",
            "src": "stem",
            "quote": "잘못된 부분은?"
          }
        ],
        "method": [
          {
            "term": "지수법칙",
            "src": "solution",
            "quote": "양수 밑의 지수법칙 성립"
          }
        ],
        "given": [
          {
            "term": "유리수",
            "src": "stem",
            "quote": "4=(4^2)^{1/2}=(2^4)^{1/2}=2^{4\\times 1/2}=4"
          }
        ],
        "condition": [
          {
            "term": "양수",
            "src": "stem",
            "quote": "밑이 양수"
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
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "category": "삼각함수",
    "tags": [
      "H22-A-04",
      "H22-A-04-TRIGONOMETRIC_BASIC",
      "H22-A-04-TRIGONOMETRIC_BASIC"
    ],
    "content": "호의 길이가 $8\\pi$, 넓이가 $48\\pi$인 부채꼴의 중심각의 크기는?",
    "choices": [
      "$\\dfrac{\\pi}{3}$",
      "$\\dfrac{\\pi}{2}$",
      "$\\dfrac{3}{5}\\pi$",
      "$\\dfrac{2}{3}\\pi$",
      "$\\dfrac{3}{4}\\pi$"
    ],
    "answer": "④",
    "solution": "부채꼴의 반지름의 길이를 $r$, 호의 길이를 $l=8\\pi$, 중심각의 크기를 $\\theta$라 하면 $\\begin{aligned} S &= \\frac{1}{2}rl = 48\\pi \\\\ \\frac{1}{2}\\cdot r \\cdot 8\\pi &= 48\\pi \\implies r = 12 \\\\ \\theta &= \\frac{l}{r} = \\frac{8\\pi}{12} = \\frac{2}{3}\\pi \\end{aligned}$ 따라서 중심각의 크기는 $\\dfrac{2}{3}\\pi$이므로 정답은 ④이다.",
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
    "difficultyReason": "호도법과 부채꼴의 호의 길이·넓이 공식을 직접 대입하는 1단계 문항이다.",
    "level": "하",
    "primaryMethod": "부채꼴의 넓이 공식 $S=\\frac{1}{2}rl$로 반지름 $r$을 구한 뒤 $\\theta=\\frac{l}{r}$로 중심각을 계산한다.",
    "decisiveStep": "$48\\pi=\\frac{1}{2}r(8\\pi)$에서 $r=12$를 얻고 $\\theta=\\frac{8\\pi}{12}=\\frac{2}{3}\\pi$를 구한다.",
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
            "term": "중심각",
            "src": "stem",
            "quote": "중심각의 크기는?"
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
            "quote": "호의 길이가 8\\pi"
          },
          {
            "term": "넓이",
            "src": "stem",
            "quote": "넓이가 48\\pi"
          }
        ],
        "condition": [
          {
            "term": "부채꼴",
            "src": "stem",
            "quote": "부채꼴의 중심각"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/26_제일고_1학기_중간_고2_대수_유사3/q04-solution.svg",
    "solutionImageAlt": "반지름 12인 부채꼴에서 호의 길이는 8π이고 호에 대응하는 중심각은 2π/3이다.",
    "solutionImageCaption": "호 길이와 반지름에서 중심각을 읽기"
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
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_LOG",
    "category": "로그",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "$\\log_{(x-3)}(-x^2+8x-7)$이 정의되기 위한 정수 $x$의 개수는?",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "①",
    "solution": "$\\begin{aligned} \\text{밑 조건: } & x-3>0,\\quad x-3\\ne1 \\end{aligned}$\n따라서 $x>3$이고 $x\\ne4$이다.\n진수 조건에서 $-x^2+8x-7>0$이어야 한다.\n$(x-1)(x-7)<0$이므로 $1<x<7$이다.\n두 조건의 공통 범위는 $3<x<7$, $x\\ne4$이다.\n이를 만족하는 정수는 $5,\\,6$의 두 개이므로 정답은 ①이다.",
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
    "difficultyReason": "로그의 정의 조건과 이차부등식을 결합해 정수 개수를 세는 2단계 문항이다.",
    "level": "하",
    "primaryMethod": "로그의 밑 조건($a>0, a\\ne 1$)과 진수 조건($N>0$)을 연립부등식으로 풀어 정수 $x$를 센다.",
    "decisiveStep": "$x>3, x\\ne 4$와 $1<x<7$의 공통범위에서 정수 $5, 6$만 남김을 확인한다.",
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
      "format": "개수형",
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
            "term": "로그",
            "src": "solution",
            "quote": "밑 조건, 진수 조건"
          }
        ],
        "given": [
          {
            "term": "로그",
            "src": "stem",
            "quote": "\\log_{(x-3)}(-x^2+8x-7)"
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
    "solutionImage": "assets/images/26_제일고_1학기_중간_고2_대수_유사3/q05-solution.svg",
    "solutionImageAlt": "밑 조건 x>3에서 4를 제외하며, 진수 조건은 1과 7 사이이다. 공통의 정수 점은 5와 6이다.",
    "solutionImageCaption": "밑과 진수 조건의 공통 정수"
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
    "content": "$\\dfrac{\\pi}{2} < \\theta < \\pi$이고 $\\sin\\theta + \\cos\\theta = -\\dfrac{7}{17}$일 때, $\\tan\\theta$의 값은?",
    "choices": [
      "$-\\dfrac{15}{8}$",
      "$-\\dfrac{12}{5}$",
      "$-\\dfrac{8}{15}$",
      "$\\dfrac{8}{15}$",
      "$\\dfrac{15}{8}$"
    ],
    "answer": "③",
    "solution": "$\\begin{aligned} (\\sin\\theta+\\cos\\theta)^2 &= 1 + 2\\sin\\theta\\cos\\theta = \\frac{49}{289} \\\\ \\sin\\theta\\cos\\theta &= -\\frac{120}{289} \\end{aligned}$ $\\dfrac{\\pi}{2}<\\theta<\\pi$에서 $\\sin\\theta>0$, $\\cos\\theta<0$이고 $\\sin\\theta+\\cos\\theta=-\\dfrac{7}{17}$이므로 $\\begin{aligned} (\\sin\\theta-\\cos\\theta)^2 &= 1 - 2\\sin\\theta\\cos\\theta = 1 + \\frac{240}{289} = \\frac{529}{289} \\\\ \\sin\\theta-\\cos\\theta &= \\frac{23}{17}\\quad(\\because\\\\ \\sin\\theta-\\cos\\theta>0) \\end{aligned}$ 연립하면 $\\sin\\theta=\\dfrac{8}{17}$, $\\cos\\theta=-\\dfrac{15}{17}$이므로 $$\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta} = -\\frac{8}{15}$$ 따라서 정답은 ③이다.",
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
    "difficultyReason": "삼각함수 상호관계와 사분면 부호 판별을 결합하는 기본 연산 문항이다.",
    "level": "중",
    "primaryMethod": "$(\\sin\\theta+\\cos\\theta)^2=1+2\\sin\\theta\\cos\\theta$로 곱을 구한 뒤 $\\sin\\theta-\\cos\\theta>0$을 이용해 두 값을 연립한다.",
    "decisiveStep": "제2사분면 부호($\\sin\\theta>0, \\cos\\theta<0$)로 $\\sin\\theta-\\cos\\theta=\\frac{23}{17}$을 확정해 $\\tan\\theta=-\\frac{8}{15}$를 얻는다.",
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
            "quote": "\\tan\\theta의 값은?"
          }
        ],
        "method": [
          {
            "term": "삼각함수의상호관계",
            "src": "solution",
            "quote": "(\\sin\\theta+\\cos\\theta)^2=1+2\\sin\\theta\\cos\\theta"
          }
        ],
        "given": [
          {
            "term": "삼각함수",
            "src": "stem",
            "quote": "\\sin\\theta+\\cos\\theta=-\\frac{7}{17}"
          }
        ],
        "condition": [
          {
            "term": "사분면",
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
    "content": "$xyz \\neq 0$인 세 실수 $x$, $y$, $z$에 대하여 $$3^x = 4^y = 6^z = k,\\qquad 2yz + xz - xy = xyz$$ 를 만족시킬 때, 양수 $k$의 값은?",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "⑤",
    "solution": "$3^x = 4^y = 6^z = k$ ($k>0$)에서 $3 = k^{\\frac{1}{x}}$, $4 = k^{\\frac{1}{y}}$, $6 = k^{\\frac{1}{z}}$이다. $2yz+xz-xy = xyz$의 양변을 $xyz\\neq 0$으로 나누면 $$\\frac{2}{x} + \\frac{1}{y} - \\frac{1}{z} = 1$$ 따라서 $$k = k^{\\frac{2}{x}+\\frac{1}{y}-\\frac{1}{z}} = \\frac{\\left(k^{\\frac{1}{x}}\\right)^2\\cdot k^{\\frac{1}{y}}}{k^{\\frac{1}{z}}} = \\frac{3^2 \\times 4}{6} = 6$$ 이므로 정답은 ⑤이다.",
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
    "difficultyReason": "연비형 지수 조건식과 분수식 변형을 연결하는 대표적인 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "$3^x=4^y=6^z=k$를 $k^{\\frac{1}{x}}=3, k^{\\frac{1}{y}}=4, k^{\\frac{1}{z}}=6$으로 바꾸고 관계식을 $xyz$로 나눈다.",
    "decisiveStep": "$\\frac{2}{x}+\\frac{1}{y}-\\frac{1}{z}=1$을 지수법칙 $k^{\\frac{2}{x}+\\frac{1}{y}-\\frac{1}{z}}$에 대입해 $k=6$을 얻는다.",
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
            "quote": "양수 k의 값은?"
          }
        ],
        "method": [
          {
            "term": "지수법칙",
            "src": "solution",
            "quote": "k^{\\frac{2}{x}+\\frac{1}{y}-\\frac{1}{z}}=6"
          }
        ],
        "given": [
          {
            "term": "지수",
            "src": "stem",
            "quote": "3^x=4^y=6^z=k"
          }
        ],
        "condition": [
          {
            "term": "양수",
            "src": "stem",
            "quote": "양수 k"
          },
          {
            "term": "실수",
            "src": "stem",
            "quote": "xyz\\neq 0인 세 실수"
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
    "content": "다음은 로그함수 $f(x) = \\log_c(x-a)+b$ ($c>0,\\ c\\neq 1$)와 그 그래프에 대한 설명이다. 다음 설명 중 틀린 것은?",
    "choices": [
      "정의역은 ${x \\mid x > a}$이고 치역은 실수 전체의 집합이다.",
      "$0 < c < 1$일 때, $x$의 값이 증가하면 $f(x)$의 값은 감소한다.",
      "$f(x_1) = f(x_2)$이면 $x_1 \\neq x_2$인 경우가 존재한다.",
      "곡선 $y = f(x)$의 점근선은 직선 $x = a$이다.",
      "곡선 $y = f(x)$는 $a$, $b$의 값에 관계없이 항상 점 $(a+1,\\ b)$를 지난다."
    ],
    "answer": "③",
    "solution": "$\\begin{aligned} \\text{① } & x-a>0 \\end{aligned}$이므로 정의역은 $\\{x\\mid x>a\\}$이고, 치역은 실수 전체이다.\n② $0<c<1$이면 로그함수는 감소한다.\n3번 보기: 로그함수는 일대일함수이므로 $f(x_1)=f(x_2)$이면 반드시 $x_1=x_2$이다. 따라서 3번 보기는 틀리다.\n④ 점근선의 방정식은 $x=a$이다.\n⑤ $f(a+1)=\\log_c 1+b=b$이므로 항상 $(a+1,b)$를 지난다.\n따라서 틀린 설명은 3번이다.",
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
    "difficultyReason": "로그함수의 기본 성질 5가지를 한 번에 점검하는 개념 판별 문항이다.",
    "level": "중",
    "primaryMethod": "평행이동된 로그함수 $y=\\log_c(x-a)+b$의 정의역·치역·단조성·점근선·정점을 하나씩 검증한다.",
    "decisiveStep": "로그함수가 일대일함수이므로 $f(x_1)=f(x_2)\\implies x_1=x_2$임을 근거로 ③이 거짓임을 판별한다.",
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
      "format": "판별형",
      "slots": {
        "goal": [
          {
            "term": "성질",
            "src": "stem",
            "quote": "틀린 것은?"
          }
        ],
        "method": [
          {
            "term": "로그함수",
            "src": "solution",
            "quote": "일대일함수"
          }
        ],
        "given": [
          {
            "term": "로그함수",
            "src": "stem",
            "quote": "f(x)=\\log_c(x-a)+b"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "c>0, c\\neq 1"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/26_제일고_1학기_중간_고2_대수_유사3/q08-solution.svg",
    "solutionImageAlt": "a=2, b=1의 예에서 밑 2인 곡선은 증가하고 밑 1/2인 곡선은 감소한다. 높이 2는 각각의 곡선과 딱 한 점에서 만난다.",
    "solutionImageCaption": "각 로그 곡선의 수평선 교점은 하나"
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
    "content": "어느 수용액의 수소 이온 농도가 $C\\text{ mol/L}$일 때, 이 수용액의 산성도 $\\text{pH}$는 다음과 같은 관계가 성립한다고 한다. $$\\text{pH} = -\\log C$$ 수소 이온 농도가 $10^{-4}\\text{ mol/L}$일 때의 산성도를 $A$, 수소 이온 농도가 $10^{-10}\\text{ mol/L}$일 때의 산성도를 $B$라 하자. $A$는 $B$의 몇 배인가?",
    "choices": [
      "$\\dfrac{1}{5}$",
      "$\\dfrac{2}{5}$",
      "$\\dfrac{3}{5}$",
      "$\\dfrac{4}{5}$",
      "$\\dfrac{5}{2}$"
    ],
    "answer": "②",
    "solution": "$\\begin{aligned} A &= -\\log 10^{-4} = 4 \\\\ B &= -\\log 10^{-10} = 10 \\\\ \\frac{A}{B} &= \\frac{4}{10} = \\frac{2}{5} \\end{aligned}$ 따라서 $A$는 $B$의 $\\dfrac{2}{5}$배이므로 정답은 ②이다.",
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
    "difficultyReason": "상용로그 실생활 식에 지수 꼴의 수치를 직접 대입해 비율을 구하는 문항이다.",
    "level": "하",
    "primaryMethod": "주어진 상용로그 관계식 $\\text{pH}=-\\log C$에 두 농도 값을 대입하여 $A$와 $B$의 비를 구한다.",
    "decisiveStep": "$A=4, B=10$을 구한 뒤 $\\frac{A}{B}=\\frac{2}{5}$를 계산한다.",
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
            "quote": "A는 B의 몇 배인가?"
          }
        ],
        "method": [
          {
            "term": "상용로그",
            "src": "solution",
            "quote": "A=-\\log 10^{-4}=4"
          }
        ],
        "given": [
          {
            "term": "상용로그",
            "src": "stem",
            "quote": "\\text{pH}=-\\log C"
          }
        ],
        "condition": [
          {
            "term": "조건",
            "src": "stem",
            "quote": "C=10^{-4}, 10^{-10}"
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
    "content": "두 양수 $a$, $b$가 모두 $1$보다 크고 $\\log_a b - \\log_b a = 4$일 때, $\\log_{ab}(a^5 b)$의 값은?",
    "choices": [
      "$2-\\sqrt{5}$",
      "$3-\\sqrt{5}$",
      "$4-\\sqrt{3}$",
      "$5-\\sqrt{5}$",
      "$4-\\sqrt{5}$"
    ],
    "answer": "⑤",
    "solution": "$t = \\log_a b$라 하면 $a>1,\\ b>1$이므로 $t>0$이고 $\\log_b a = \\dfrac{1}{t}$이다. $\\begin{aligned} t - \\frac{1}{t} &= 4 \\implies t^2 - 4t - 1 = 0 \\\\ t &= 2 + \\sqrt{5}\\quad(\\because\\\\ t>0) \\end{aligned}$ 밑변환에 의하여 $\\begin{aligned} \\log_{ab}(a^5 b) &= \\frac{\\log_a(a^5 b)}{\\log_a(ab)} = \\frac{5+t}{1+t} \\\\ &= \\frac{7+\\sqrt{5}}{3+\\sqrt{5}} = \\frac{(7+\\sqrt{5})(3-\\sqrt{5})}{9-5} \\\\ &= \\frac{16-4\\sqrt{5}}{4} = 4-\\sqrt{5} \\end{aligned}$ 따라서 정답은 ⑤이다.",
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
    "difficultyReason": "로그 역수 관계 치환과 밑변환, 무리식 유리화를 연속 수행하는 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "$t=\\log_a b>0$으로 치환해 이차방정식에서 $t$를 구하고, 구하는 식을 밑 $a$로 밑변환한다.",
    "decisiveStep": "$t=2+\\sqrt{5}$를 $\\frac{5+t}{1+t}$에 대입해 유리화하여 $4-\\sqrt{5}$를 얻는다.",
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
            "quote": "\\log_{ab}(a^5b)의 값은?"
          }
        ],
        "method": [
          {
            "term": "밑변환",
            "src": "solution",
            "quote": "\\frac{\\log_a(a^5b)}{\\log_a(ab)}"
          },
          {
            "term": "치환",
            "src": "solution",
            "quote": "t=\\log_a b"
          }
        ],
        "given": [
          {
            "term": "로그",
            "src": "stem",
            "quote": "\\log_a b-\\log_b a=4"
          }
        ],
        "condition": [
          {
            "term": "양수",
            "src": "stem",
            "quote": "a>1, b>1"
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
    "content": "함수 $f(x) = (5^{2x}+5^{-2x}) - 2(5^x+5^{-x}) + 4$는 $x=p$일 때 최솟값 $m$을 갖는다. 이때 $m + 5^p$의 값은?",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "②",
    "solution": "$t = 5^x + 5^{-x}$라 하면 산술평균과 기하평균의 관계에 의해 $t \\ge 2\\sqrt{5^x \\cdot 5^{-x}} = 2$ (등호는 $x=0$일 때 성립)이고, $5^{2x}+5^{-2x} = t^2-2$이다. $\\begin{aligned} f(x) &= (t^2-2) - 2t + 4 \\\\ &= t^2 - 2t + 2 \\\\ &= (t-1)^2 + 1 \\end{aligned}$ $t \\ge 2$에서 $(t-1)^2+1$은 $t=2$일 때 최솟값 $m = (2-1)^2+1 = 2$를 갖는다. 이때 $5^x = 5^{-x}$에서 $x=p=0$이므로 $5^p = 5^0 = 1$이다. 따라서 $m + 5^p = 2 + 1 = 3$이므로 정답은 ②이다.",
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
    "difficultyReason": "지수 대칭식 치환 시 산술·기하평균으로 범위($t\\ge 2$)를 제한해야 하는 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "$t=5^x+5^{-x}\\ge 2$로 치환해 이차함수의 제한된 범위 최솟값을 구한다.",
    "decisiveStep": "축 $t=1$이 범위 $t\\ge 2$ 밖에 있으므로 경계 $t=2$($p=0$)에서 최솟값 $m=2$가 됨을 판별한다.",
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
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "m+5^p의 값은?"
          }
        ],
        "method": [
          {
            "term": "치환",
            "src": "solution",
            "quote": "t=5^x+5^{-x}\\ge 2"
          },
          {
            "term": "산술기하평균",
            "src": "solution",
            "quote": "t\\ge 2\\sqrt{5^x\\cdot 5^{-x}}"
          }
        ],
        "given": [
          {
            "term": "지수함수",
            "src": "stem",
            "quote": "f(x)=(5^{2x}+5^{-2x})-2(5^x+5^{-x})+4"
          }
        ],
        "condition": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "x=p일 때 최솟값 m"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/26_제일고_1학기_중간_고2_대수_유사3/q11-solution.svg",
    "solutionImageAlt": "가로축 t에서 유효 범위는 t가 2 이상인 부분이다. t가 2일 때의 점 (2,2)가 가장 낮고, 그래프는 오른쪽으로 증가한다. 오른쪽 끝은 그림에 나타내는 범위의 경계일 뿐이다.",
    "solutionImageCaption": "t≥2인 곡선의 왼쪽 끝에서 최솟값"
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
    "subUnitKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "conceptClusterKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "category": "로그함수",
    "tags": [
      "H22-A-03",
      "H22-A-03-LOGARITHMIC_FUNCTION",
      "H22-A-03-LOGARITHMIC_FUNCTION"
    ],
    "content": "함수 $f(x) = k\\log_4 x + p$의 역함수 $g(x)$에 대하여 $g(2)=4$, $g(6)=16$일 때, $\\dfrac{p}{k}$의 값은? (단, $k \\neq 0$이고, $k$, $p$는 상수이다.)",
    "choices": [
      "$-\\dfrac{1}{2}$",
      "$-\\dfrac{1}{4}$",
      "$\\dfrac{1}{4}$",
      "$\\dfrac{1}{2}$",
      "$1$"
    ],
    "answer": "①",
    "solution": "역함수의 성질에 의해 $g(2)=4 \\iff f(4)=2$, $g(6)=16 \\iff f(16)=6$이다. $\\begin{cases} f(4) = k\\log_4 4 + p = k + p = 2 \\\\ f(16) = k\\log_4 16 + p = 2k + p = 6 \\end{cases}$ 두 식을 빼면 $k=4$, $p=-2$이므로 $$\\frac{p}{k} = \\frac{-2}{4} = -\\frac{1}{2}$$ 따라서 정답은 ①이다.",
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
    "difficultyReason": "역함수 정의를 직접 활용해 로그함수의 미정계수를 구하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "역함수의 함숫값 조건 $g(a)=b\\iff f(b)=a$로 바꾸어 $k, p$에 대한 일차연립방정식을 푼다.",
    "decisiveStep": "$f(4)=2, f(16)=6$으로부터 $k=4, p=-2$를 구해 $\\frac{p}{k}=-\\frac{1}{2}$을 얻는다.",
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
            "quote": "\\frac{p}{k}의 값은?"
          }
        ],
        "method": [
          {
            "term": "역함수",
            "src": "solution",
            "quote": "g(2)=4 \\iff f(4)=2"
          }
        ],
        "given": [
          {
            "term": "로그함수",
            "src": "stem",
            "quote": "f(x)=k\\log_4 x+p"
          }
        ],
        "condition": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "k\\neq 0"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/26_제일고_1학기_중간_고2_대수_유사3/q12-solution.svg",
    "solutionImageAlt": "y=x에 대한 대칭으로 (2,4)는 (4,2)로, (6,16)은 (16,6)으로 대응한다.",
    "solutionImageCaption": "역함수에서 x와 y를 서로 바꾸기"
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
    "content": "삼각함수와 그 그래프에 대한 설명으로 옳지 않은 것은?",
    "choices": [
      "함수 $y = 4\\sin(3x-1)$의 주기는 $\\dfrac{2}{3}\\pi$이다.",
      "함수 $y = -3\\cos x + 2$의 최댓값과 최솟값의 차는 $6$이다.",
      "두 함수 $f(x) = \\sin x$, $g(x) = \\cos\\left(x+\\dfrac{\\pi}{2}\\right)$는 같은 함수이다.",
      "$a>0$일 때, 함수 $h(x) = \\tan\\left\\{a\\left(x-\\dfrac{\\pi}{4}\\right)\\right\\}$의 주기가 $\\dfrac{\\pi}{2}$이면 $h\\left(\\dfrac{5\\pi}{12}\\right) = \\sqrt{3}$이다.",
      "함수 $y = 3\\tan 5x - 1$의 점근선의 방정식이 $x = k\\pi$ ($k$는 실수)일 때, 가장 작은 양수 $k$의 값은 $\\dfrac{1}{10}$이다."
    ],
    "answer": "③",
    "solution": "$\\begin{aligned} \\text{① } & \\text{주기: }\\frac{2\\pi}{3}\\text{ (참)} \\\\ \\text{② } & \\text{최댓값 }5\\text{, 최솟값 }-1\\text{이므로 차는 }5-(-1)=6\\text{ (참)} \\\\ \\text{③ } & g(x)=\\cos\\left(x+\\frac{\\pi}{2}\\right)=-\\sin x \\neq f(x)\\text{ (거짓)} \\\\ \\text{④ } & \\frac{\\pi}{a}=\\frac{\\pi}{2}\\implies a=2\\text{, }h\\left(\\frac{5\\pi}{12}\\right)=\\tan\\left\\{2\\left(\\frac{5\\pi}{12}-\\frac{\\pi}{4}\\right)\\right\\}=\\tan\\frac{\\pi}{3}=\\sqrt{3}\\text{ (참)} \\\\ \\text{⑤ } & 5x=m\\pi+\\frac{\\pi}{2}\\\\ (m\\in\\mathbb{Z})\\text{에서 가장 작은 양수 }x=\\frac{\\pi}{10}\\text{이므로 }k=\\frac{1}{10}\\text{ (참)} \\end{aligned}$ 따라서 옳지 않은 것은 ③이다.",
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
    "difficultyReason": "삼각함수의 주기, 최댓값·최솟값, 각 변환, 탄젠트 점근선을 종합 점검하는 문항이다.",
    "level": "중",
    "primaryMethod": "삼각함수의 주기·진폭·각 변환·점근선 공식을 5개 선지에 각각 적용해 참·거짓을 판별한다.",
    "decisiveStep": "$\\cos\\left(x+\\frac{\\pi}{2}\\right)=-\\sin x\\ne\\sin x$임을 확인해 ③이 거짓임을 판별한다.",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "그래프 변환",
      "l4": "주기·진폭"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-105은 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [
      "H22-A-04-TRIGONOMETRIC_BASIC"
    ],
    "conditionKeys": [],
    "integrationPattern": "CONCEPT_EMBEDDED",
    "item4slot": {
      "format": "판별형",
      "slots": {
        "goal": [
          {
            "term": "성질",
            "src": "stem",
            "quote": "옳지 않은 것은?"
          }
        ],
        "method": [
          {
            "term": "삼각함수의성질",
            "src": "solution",
            "quote": "\\cos(x+\\frac{\\pi}{2})=-\\sin x"
          },
          {
            "term": "주기",
            "src": "solution",
            "quote": "\\frac{2\\pi}{3}"
          }
        ],
        "given": [
          {
            "term": "삼각함수",
            "src": "stem",
            "quote": "y=4\\sin(3x-1), y=-3\\cos x+2"
          }
        ],
        "condition": [
          {
            "term": "양수",
            "src": "stem",
            "quote": "a>0"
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
    "content": "$0 \\le x \\le 4$에서 정의된 함수 $f(x) = x^2 - 2x + 4$와 두 로그함수 $g_1(x) = \\log_2(x+4)$, $g_2(x) = \\log_{\\frac{1}{5}}(x+12)$가 있다. 함수 $(g_1\\circ f)(x)$의 최댓값을 $M$, $(g_2\\circ f)(x)$의 최솟값을 $m$이라 할 때, $Mm = k\\log_5 24$를 만족한다. 정수 $k$의 값은?",
    "choices": [
      "$-5$",
      "$-4$",
      "$-3$",
      "$3$",
      "$4$"
    ],
    "answer": "②",
    "solution": "$0 \\le x \\le 4$에서 $f(x) = (x-1)^2 + 3$이므로 $f(x)$의 최댓값은 $f(4) = 12$, 최솟값은 $f(1) = 3$이다. $g_1(x) = \\log_2(x+4)$는 증가함수이므로 $(g_1\\circ f)(x)$의 최댓값은 $f(x)$가 최대일 때이다. $$M = \\log_2(12+4) = \\log_2 16 = 4$$ $g_2(x) = \\log_{\\frac{1}{5}}(x+12)$는 감소함수이므로 $(g_2\\circ f)(x)$의 최솟값도 $f(x)$가 최대일 때이다. $$m = \\log_{\\frac{1}{5}}(12+12) = -\\log_5 24$$ 따라서 $Mm = -4\\log_5 24 = k\\log_5 24$에서 $k = -4$이므로 정답은 ②이다.",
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
    "difficultyReason": "합성함수에서 겉함수 밑($2>1$, $0<1/5<1$)에 따른 최대·최소 방향을 구별하는 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "내부 이차함수 $f(x)$의 치역 $[3, 12]$를 구한 뒤 $g_1$(증가), $g_2$(감소)의 단조성으로 $M, m$을 결정한다.",
    "decisiveStep": "$f(4)=12$에서 $M=\\log_2 16=4$, $m=-\\log_5 24$를 동시에 얻어 $k=-4$를 구한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 활용",
      "l4": "최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-093은 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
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
            "quote": "정수 k의 값은?"
          }
        ],
        "method": [
          {
            "term": "합성함수",
            "src": "solution",
            "quote": "(g_1\\circ f)(x), (g_2\\circ f)(x)"
          },
          {
            "term": "최댓값",
            "src": "solution",
            "quote": "f(4)=12"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "f(x)=x^2-2x+4"
          },
          {
            "term": "로그함수",
            "src": "stem",
            "quote": "g_1(x), g_2(x)"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "0\\le x\\le 4"
          },
          {
            "term": "정수",
            "src": "stem",
            "quote": "정수 k"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/26_제일고_1학기_중간_고2_대수_유사3/q14-solution.svg",
    "solutionImageAlt": "f의 최댓값은 x=4에서 12이다. 두 로그 중 증가하는 함수에서 최대를, 감소하는 함수에서 최소를 주는 입력이 모두 12이다.",
    "solutionImageCaption": "두 합성함수에 넣는 가장 큰 f 값"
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
    "content": "직선 $y = -\\dfrac{3}{4}x$와 원 $x^2 + y^2 = 25$가 만나는 점 중 제$2$사분면 위의 점을 $\\text{P}$, 제$4$사분면 위의 점을 $\\text{Q}$라 하자. 동경 $\\text{OP}$가 나타내는 각의 크기를 $\\theta_1$, 동경 $\\text{OQ}$가 나타내는 각의 크기를 $\\theta_2$라 할 때, $\\sin\\theta_1 + \\cos\\theta_2$의 값은? (단, $\\text{O}$는 원점이고, $x$축의 양의 방향을 시초선으로 한다.)",
    "choices": [
      "$\\dfrac{7}{5}$",
      "$\\dfrac{6}{5}$",
      "$1$",
      "$\\dfrac{1}{5}$",
      "$-\\dfrac{1}{5}$"
    ],
    "answer": "①",
    "solution": "$y = -\\dfrac{3}{4}x$를 $x^2+y^2=25$에 대입하면 $$x^2 + \\frac{9}{16}x^2 = \\frac{25}{16}x^2 = 25 \\implies x = \\pm 4$$ 제$2$사분면 위의 점은 $\\text{P}(-4,\\ 3)$, 제$4$사분면 위의 점은 $\\text{Q}(4,\\ -3)$이고 원의 반지름의 길이는 $r=5$이다. $$\\sin\\theta_1 = \\frac{3}{5},\\qquad \\cos\\theta_2 = \\frac{4}{5}$$ 따라서 $\\sin\\theta_1 + \\cos\\theta_2 = \\dfrac{3}{5} + \\dfrac{4}{5} = \\dfrac{7}{5}$이므로 정답은 ①이다.",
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
    "difficultyReason": "원 위의 동경 좌표와 삼각함수 정의($\\sin\\theta=y/r, \\cos\\theta=x/r$)를 결합한 문항이다.",
    "level": "중",
    "primaryMethod": "직선과 원의 교점 좌표를 구해 사분면에 따라 $\\text{P}, \\text{Q}$를 정한 뒤 삼각함수의 정의로 값을 구한다.",
    "decisiveStep": "$\\text{P}(-4,3), \\text{Q}(4,-3)$에서 $\\sin\\theta_1=\\frac{3}{5}, \\cos\\theta_2=\\frac{4}{5}$를 바로 읽어 더한다.",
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
            "quote": "\\sin\\theta_1+\\cos\\theta_2의 값은?"
          }
        ],
        "method": [
          {
            "term": "삼각함수",
            "src": "solution",
            "quote": "\\sin\\theta_1=\\frac{3}{5}, \\cos\\theta_2=\\frac{4}{5}"
          }
        ],
        "given": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "y=-\\frac{3}{4}x"
          },
          {
            "term": "원",
            "src": "stem",
            "quote": "x^2+y^2=25"
          }
        ],
        "condition": [
          {
            "term": "사분면",
            "src": "stem",
            "quote": "제2사분면, 제4사분면"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "image": "assets/images/26_제일고_1학기_중간_고2_대수_유사3/q15-problem.svg",
    "imageAlt": "좌표축이 만나는 중심 O를 지나는 직선이 원과 만나 제2사분면에서 P, 제4사분면에서 Q를 이룬다. 교점의 수치 좌표와 삼각비는 표시하지 않았다.",
    "solutionImage": "assets/images/26_제일고_1학기_중간_고2_대수_유사3/q15-solution.svg",
    "solutionImageAlt": "왼쪽 위 P의 좌표는 (−4,3), 오른쪽 아래 Q의 좌표는 (4,−3)이다. 두 점은 같은 직선과 반지름 5인 원 위에 있다.",
    "solutionImageCaption": "P의 세로 성분과 Q의 가로 성분"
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
    "content": "원 $C:\\ x^2 + y^2 + 8x + 6y + 16 = 0$이 있다. 원점 $\\text{O}$와 원 $C$ 위의 점 $\\text{P}$에 대하여 $2^{\\frac{\\overline{\\text{OP}}}{2}}$이 $2$의 양의 정수 거듭제곱이 되게 하는 점 $\\text{P}$의 개수는?",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "④",
    "solution": "원 $C$의 방정식을 표준형으로 변형하면 $$(x+4)^2 + (y+3)^2 = 9$$ 이므로 중심은 $\\text{A}(-4,\\ -3)$, 반지름의 길이는 $r=3$이다. $\\overline{\\text{OA}} = \\sqrt{(-4)^2 + (-3)^2} = 5$이므로 원 $C$ 위의 점 $\\text{P}$에 대하여 $$5 - 3 \\le \\overline{\\text{OP}} \\le 5 + 3 \\implies 2 \\le \\overline{\\text{OP}} \\le 8$$ $2^{\\frac{\\overline{\\text{OP}}}{2}}$이 $2$의 양의 정수 거듭제곱이 되려면 $\\dfrac{\\overline{\\text{OP}}}{2}$가 양의 정수, 즉 $\\overline{\\text{OP}}$가 $2$ 이상 $8$ 이하의 짝수여야 한다. $\\begin{aligned} \\overline{\\text{OP}} = 2 &: \\text{최솟값 위치 } 1\\text{개} \\\\ \\overline{\\text{OP}} = 4 &: \\text{대칭성으로 } 2\\text{개} \\\\ \\overline{\\text{OP}} = 6 &: \\text{대칭성으로 } 2\\text{개} \\\\ \\overline{\\text{OP}} = 8 &: \\text{최댓값 위치 } 1\\text{개} \\end{aligned}$ 따라서 점 $\\text{P}$의 개수는 $1+2+2+1 = 6$이므로 정답은 ④이다.",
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
    "difficultyReason": "지수가 자연수가 되는 조건과 원 위 점까지의 거리 최댓값·최솟값·대칭성을 결합한 문항이다.",
    "level": "상",
    "primaryMethod": "원점과 원 위의 점 거리 $\\overline{\\text{OP}}$의 범위를 구한 뒤 지수가 음이 아닌 정수가 되는 거리별 교점 개수를 센다.",
    "decisiveStep": "$2\\le\\overline{\\text{OP}}\\le 8$에서 $\\overline{\\text{OP}}\\in\\{2,4,6,8\\}$이고 최솟값·최댓값 $1$개씩, 내부 값 $2$개씩 총 $6$개임을 센다.",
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
      "format": "개수형",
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
            "term": "원",
            "src": "solution",
            "quote": "(x+4)^2+(y+3)^2=9"
          },
          {
            "term": "대칭성",
            "src": "solution",
            "quote": "1+2+2+1=6"
          }
        ],
        "given": [
          {
            "term": "원",
            "src": "stem",
            "quote": "x^2+y^2+8x+6y+16=0"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "2^{\\overline{OP}/2}이 자연수"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/26_제일고_1학기_중간_고2_대수_유사3/q16-solution.svg",
    "solutionImageAlt": "원점 중심의 네 동심원과 주어진 원의 공통점 여섯 개를 점으로 표시했다. 반지름 2와 8인 원은 각각 한 점, 4와 6인 원은 각각 두 점에서 만난다.",
    "solutionImageCaption": "주어진 원 위의 여섯 교점"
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
    "content": "함수 $y=a\\sin(bx-c)+1$의 그래프는 중심선 $y=1$을 점 $\\left(\\dfrac{\\pi}{6},1\\right)$에서 감소하며 지나고, 그 오른쪽에서 처음 만나는 최솟점은 $\\left(\\dfrac{5\\pi}{12},-2\\right)$이다. 이때 $abc$의 값은? (단, $a<0$, $b>0$, $0<c<\\pi$이다.)",
    "choices": [
      "$-3\\pi$",
      "$-2\\pi$",
      "$-\\pi$",
      "$-\\dfrac{\\pi}{2}$",
      "$-\\dfrac{\\pi}{3}$"
    ],
    "answer": "②",
    "solution": "$y=1$에서 최솟값 $-2$까지의 거리가 $3$이고 $a<0$이므로 $a=-3$이다. 중심선 $y=1$을 감소하며 지나는 점 $\\left(\\dfrac{\\pi}{6},\\ 1\\right)$에서 최솟점 $\\left(\\dfrac{5\\pi}{12},\\ -2\\right)$까지의 가로 거리는 주기의 $\\dfrac{1}{4}$이므로 $$\\frac{T}{4} = \\frac{5\\pi}{12} - \\frac{\\pi}{6} = \\frac{\\pi}{4} \\implies T = \\pi$$ $b>0$이므로 $\\dfrac{2\\pi}{b} = \\pi \\implies b = 2$이다. $x = \\dfrac{\\pi}{6}$일 때 $y = -3\\sin\\left(2\\cdot\\dfrac{\\pi}{6}-c\\right)+1 = 1$이고 감소 구간이므로 $\\dfrac{\\pi}{3}-c = 2m\\pi$ ($m\\in\\mathbb{Z}$)이다. $0<c<\\pi$이므로 $c = \\dfrac{\\pi}{3}$이다. 따라서 $abc = (-3)\\times 2\\times\\dfrac{\\pi}{3} = -2\\pi$이므로 정답은 ②이다.",
    "questionPlan": {
      "status": "UNSUPPORTED",
      "reason": "삼각함수 y=-3sin(2x-pi/3)+1의 사인파 곡선과 중심선·극값 좌표를 나타낸 그래프 이미지가 필요함",
      "target": "함수 y=a sin(bx-c)+1의 그래프 일부: 중심선 y=1, 최댓값 4, 최솟값 -2를 점선으로 표시하고, 곡선이 중심선과 만나는 점 (pi/6, 1)(감소 방향)과 최솟점 (5pi/12, -2), 최댓점 (11pi/12, 4)의 좌표를 x축·y축 눈금과 점선 보조선으로 나타낸 그래프"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "해설은 대수적 식과 그래프 특징의 명시만으로 완결됨"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각함수 그래프에서 진폭·주기·평행이동을 역추적하되 $a<0$ 부호와 위상 조건을 함께 확인해야 하는 문항이다.",
    "level": "중",
    "primaryMethod": "그래프의 최댓값·최솟값에서 $|a|$를, 중심선 통과점과 최솟점 사이 거리에서 주기 $T$와 $b$를 구한 뒤 대입으로 $c$를 확정한다.",
    "decisiveStep": "감소 방향 중심선 교점 $(\\frac{\\pi}{6}, 1)$과 $0<c<\\pi$ 조건으로 위상 $c=\\frac{\\pi}{3}$을 유일하게 결정한다.",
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
            "quote": "abc의 값은?"
          }
        ],
        "method": [
          {
            "term": "최댓값",
            "src": "solution",
            "quote": "a=-3"
          },
          {
            "term": "주기",
            "src": "solution",
            "quote": "T=\\pi \\implies b=2"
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
            "term": "부등식",
            "src": "stem",
            "quote": "a<0, b>0, 0<c<\\pi"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/26_제일고_1학기_중간_고2_대수_유사3/q17-solution.svg",
    "solutionImageAlt": "감소하며 중심선을 지나는 x=π/6에서 오른쪽 첫 최솟점 x=5π/12까지 가로 거리는 π/4, 세로 차는 3이다.",
    "solutionImageCaption": "중심선에서 최솟점까지는 1/4주기"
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
    "content": "함수 $f(x) = \\log_2 |x-3|$의 그래프와 $x$축과의 교점을 $\\text{A}$, $\\text{B}$, 곡선 $y=f(x)$와 직선 $y=3$의 교점을 $\\text{C}$, $\\text{D}$라 하자. 네 점 $\\text{A}$, $\\text{B}$, $\\text{C}$, $\\text{D}$로 이루어진 사각형의 넓이는?",
    "choices": [
      "$21$",
      "$24$",
      "$27$",
      "$30$",
      "$33$"
    ],
    "answer": "③",
    "solution": "$f(x)=0$에서 $\\log_2|x-3|=0 \\implies |x-3|=1 \\implies x=2$ 또는 $x=4$이므로 $\\overline{\\text{AB}} = 4-2 = 2$이다. $f(x)=3$에서 $\\log_2|x-3|=3 \\implies |x-3|=8 \\implies x=-5$ 또는 $x=11$이므로 $\\overline{\\text{CD}} = 11-(-5) = 16$이다. 두 선분 $\\text{AB}$, $\\text{CD}$는 모두 $x$축과 평행하고 거리가 $3$이므로 구하는 사다리꼴의 넓이는 $$S = \\frac{1}{2}\\times(2+16)\\times 3 = 27$$ 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그함수 y=log_2|x-3|과 x축 및 y=3의 교점으로 이루어진 사다리꼴의 넓이를 구하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "절댓값 로그곡선 y=log_2|x-3|과 x축·y=3 교점 A, B, C, D 사다리꼴 작도 지원",
      "spec": "x=3 대칭 절댓값 로그곡선 y=log_2|x-3|을 그리고 x축 교점 A(2,0), B(4,0) 및 직선 y=3 교점 C(-5,3), D(11,3)로 이루어진 사다리꼴 ACDB를 표기한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대칭적인 절댓값 로그함수의 교점 좌표를 구해 도형 넓이로 연결하는 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "절댓값 로그함수의 $x$절편 두 점과 $y=3$ 교점 두 점을 구하여 등변사다리꼴의 넓이를 계산한다.",
    "decisiveStep": "$|x-3|=1$에서 윗변 $2$, $|x-3|=8$에서 아랫변 $16$, 높이 $3$인 사다리꼴 넓이 $27$을 구한다.",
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
            "term": "넓이",
            "src": "stem",
            "quote": "사각형의 넓이는?"
          }
        ],
        "method": [
          {
            "term": "로그방정식",
            "src": "solution",
            "quote": "|x-3|=1, |x-3|=8"
          },
          {
            "term": "넓이",
            "src": "solution",
            "quote": "\\frac{1}{2}(2+16)\\times 3"
          }
        ],
        "given": [
          {
            "term": "로그함수",
            "src": "stem",
            "quote": "f(x)=\\log_2|x-3|"
          },
          {
            "term": "직선",
            "src": "stem",
            "quote": "y=3"
          }
        ],
        "condition": [
          {
            "term": "교점",
            "src": "stem",
            "quote": "A, B, C, D"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/26_제일고_1학기_중간_고2_대수_유사3/q18-solution.svg",
    "solutionImageAlt": "아래 밑변은 (2,0)에서 (4,0)까지, 위 밑변은 (−5,3)에서 (11,3)까지이다. 두 밑변 사이의 높이는 3이다.",
    "solutionImageCaption": "높이 0과 3에서의 두 평행한 밑변"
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
    "content": "직선 $y = -\\dfrac{3}{n}x + 1$과 함수 $y = \\sin\\left(\\dfrac{\\pi x}{2}\\right)$의 그래프가 제$4$사분면에서 만나는 서로 다른 점이 $3$개가 되도록 하는 모든 자연수 $n$의 값의 합은?",
    "choices": [
      "$105$",
      "$107$",
      "$109$",
      "$111$",
      "$113$"
    ],
    "answer": "④",
    "solution": "$t=\\dfrac32x$로 치환하면 두 그래프는 $y=\\sin(\\pi t/3)$과 $y=1-2t/n$이 되고 제$4$사분면 조건은 그대로이다. 아래에서는 $t$를 다시 $x$라 쓰자.\n교점은 $n/2<x\\le n$이고 사인함수가 음수인 구간 $(L,L+3)$ ($L=3,9,15,\\dots$)에 있다. 이 구간에서 $F(x)=\\sin(\\pi x/3)-1+2x/n$은 아래로 볼록하다.\n- $n\\le L+1$: 교점이 없다. $n\\le L$이면 구간이 비고, $n=L+1$이면 $0<t=x-L\\le1$에서 직선의 절댓값은 $1-2(1-t)/n\\ge(1+t)/2$이다. $t\\le3/4$이면 $\\sin(\\pi t/3)\\le\\pi t/3<(1+t)/2$, $t>3/4$이면 $\\sin(\\pi t/3)\\le\\sqrt3/2<7/8<(1+t)/2$이다.\n- $L+2\\le n\\le2L-1$: 양 끝에서 $F$가 양수, 가운데 $x=L+3/2$에서 음수이므로 교점이 $2$개이다.\n- $2L\\le n\\le2L+5$: $F(n/2)\\le0<F(L+3)$이므로 교점이 $1$개이다. $n=2L$에서 왼쪽 끝의 교점은 $x$축 위이므로 제외한다.\n- $n\\ge2L+6$: 이 구간은 $x>n/2$에 들어가지 않는다.\n$n=1$부터 $29$까지 위 규칙을 적용하면 교점이 $3$개인 것은 $11,18,19,20,21,22$이다. $n\\ge30$이면 $n/2$를 넘는 첫 $L$에 대해 $L\\le n/2+6$, $L+9\\le n$이므로 $(L,L+3)$과 $(L+6,L+9)$에서 각각 두 교점이 생긴다. 구하는 합은 $111$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각함수 y=sin(pi*x/2)와 직선의 제4사분면 교점 개수를 판별하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "주기 4인 사인곡선 y=sin(pi*x/2)와 기울기가 음수인 직선 y=-(3/n)x+1의 제4사분면 교점 작도 지원",
      "spec": "주기 4인 사인곡선 y=sin(pi*x/2)와 (0,1)을 지나고 x절편이 n/3인 직선을 제1·4사분면에 그려 y<0 구간에서의 교점 개수 변화를 표시한다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선의 $x$절편과 사인함수의 주기적 음수 구간·극솟점 경계를 정밀하게 대조해야 하는 최고난도 문항이다.",
    "level": "상",
    "primaryMethod": "직선이 $y=0$과 $y=-1$을 지나는 $x$좌표 $\\frac{n}{3}, \\frac{2n}{3}$을 사인 곡선의 음수 아치 구간과 비교해 교점 개수를 경우분류한다.",
    "decisiveStep": "$n=11$과 $18\\le n\\le 22$일 때만 제4사분면($y<0$) 교점이 정확히 $3$개임을 극솟점 $x=3,7,11,15$의 함숫값 비교로 판별한다.",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "그래프 활용",
      "l4": "교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-107은 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "개수형",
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
            "term": "경우분류",
            "src": "solution",
            "quote": "n=11, 18\\le n\\le 22"
          },
          {
            "term": "교점",
            "src": "solution",
            "quote": "(-1\\le y<0)"
          }
        ],
        "given": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "y=-\\frac{3}{n}x+1"
          },
          {
            "term": "삼각함수",
            "src": "stem",
            "quote": "y=\\sin(\\frac{\\pi x}{2})"
          }
        ],
        "condition": [
          {
            "term": "사분면",
            "src": "stem",
            "quote": "제4사분면"
          },
          {
            "term": "개수",
            "src": "stem",
            "quote": "서로 다른 점이 3개"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/26_제일고_1학기_중간_고2_대수_유사3/q19-solution.svg",
    "solutionImageAlt": "치환한 변수에서 n=11일 때 왼쪽 음의 반파의 남은 부분에서 한 번, 오른쪽 음의 반파에서 두 번 만나는 예이다.",
    "solutionImageCaption": "n=11에서는 두 음의 반파에서 세 번 만남"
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
    "content": "다음 각을 일반각 표현으로 나타내고, 제 몇 사분면의 각인지 서술하시오. $$-\\dfrac{13}{6}\\pi$$",
    "choices": [],
    "answer": "$\\dfrac{11}{6}\\pi + 2n\\pi$ ($n$은 정수), 제$4$사분면",
    "solution": "$\\begin{aligned} -\\frac{13}{6}\\pi &= -4\\pi + \\frac{11}{6}\\pi \\end{aligned}$ $0 \\le \\dfrac{11}{6}\\pi < 2\\pi$이므로 일반각 표현은 $\\dfrac{11}{6}\\pi + 2n\\pi$ ($n$은 정수)이다. 또한 $\\dfrac{3}{2}\\pi < \\dfrac{11}{6}\\pi < 2\\pi$이므로 제$4$사분면의 각이다.",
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
    "difficultyReason": "음의 호도법 각을 일반각으로 고치고 사분면을 판정하는 기초 서술형 문항이다.",
    "level": "하",
    "primaryMethod": "주어진 음의 각에 $2\\pi$의 정수배를 더해 $[0, 2\\pi)$ 범위의 동경 각을 찾고 사분면을 판별한다.",
    "decisiveStep": "$-\\frac{13}{6}\\pi=-4\\pi+\\frac{11}{6}\\pi$에서 일반각과 제4사분면을 바로 결정한다.",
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
      "format": "서술형",
      "slots": {
        "goal": [
          {
            "term": "일반각",
            "src": "stem",
            "quote": "일반각 표현으로 나타내고"
          },
          {
            "term": "사분면",
            "src": "stem",
            "quote": "제 몇 사분면의 각인지"
          }
        ],
        "method": [
          {
            "term": "일반각",
            "src": "solution",
            "quote": "\\frac{11}{6}\\pi+2n\\pi"
          }
        ],
        "given": [
          {
            "term": "호도법",
            "src": "stem",
            "quote": "-\\frac{13}{6}\\pi"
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
    "category": "삼각함수",
    "tags": [
      "H22-A-04",
      "H22-A-04-TRIGONOMETRIC_EQUATION",
      "H22-A-04-TRIGONOMETRIC_EQUATION"
    ],
    "content": "모든 실수 $x$에 대하여 부등식 $$x^2 - 2\\sqrt{2}\\,x\\sin(\\pi-\\theta) + 3\\cos\\left(\\dfrac{\\pi}{2}-\\theta\\right) - 1 > 0$$ 이 성립하도록 하는 $\\theta$의 범위에 대하여 $\\tan\\theta$ 값의 범위를 구하고 그 풀이 과정을 함께 서술하시오. (단, $\\theta \\neq \\dfrac{\\pi}{2},\\ \\dfrac{3\\pi}{2}$이고 $0 < \\theta < 2\\pi$이다.)",
    "choices": [],
    "answer": "$\\tan\\theta < -\\dfrac{1}{\\sqrt{3}}$ 또는 $\\tan\\theta > \\dfrac{1}{\\sqrt{3}}$",
    "solution": "$\\sin(\\pi-\\theta) = \\sin\\theta$, $\\cos\\left(\\dfrac{\\pi}{2}-\\theta\\right) = \\sin\\theta$이므로 주어진 부등식은 $$x^2 - 2\\sqrt{2}\\,(\\sin\\theta)x + 3\\sin\\theta - 1 > 0$$ 모든 실수 $x$에 대하여 이 이차부등식이 성립하려면 판별식 $D < 0$이어야 한다. $\\begin{aligned} \\frac{D}{4} &= (-\\sqrt{2}\\sin\\theta)^2 - (3\\sin\\theta - 1) \\\\ &= 2\\sin^2\\theta - 3\\sin\\theta + 1 < 0 \\\\ (2\\sin\\theta - 1)(\\sin\\theta - 1) &< 0 \\implies \\frac{1}{2} < \\sin\\theta < 1 \\end{aligned}$ $0 < \\theta < 2\\pi$이고 $\\theta \\neq \\dfrac{\\pi}{2}$이므로 $\\theta$의 범위는 $$\\frac{\\pi}{6} < \\theta < \\frac{\\pi}{2}\\quad\\text{또는}\\quad\\frac{\\pi}{2} < \\theta < \\frac{5\\pi}{6}$$ $\\frac{\\pi}{6}<\\theta<\\frac{\\pi}{2}$일 때 $\\tan\\theta > \\tan\\frac{\\pi}{6} = \\frac{1}{\\sqrt{3}}$이고, $\\frac{\\pi}{2}<\\theta<\\frac{5\\pi}{6}$일 때 $\\tan\\theta < \\tan\\frac{5\\pi}{6} = -\\frac{1}{\\sqrt{3}}$이다. 따라서 $\\tan\\theta$ 값의 범위는 $\\tan\\theta < -\\dfrac{1}{\\sqrt{3}}$ 또는 $\\tan\\theta > \\dfrac{1}{\\sqrt{3}}$이다.",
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
    "difficultyReason": "각 변환, 절대부등식 판별식, 삼각부등식과 탄젠트 치역 변환을 결합한 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "각 변환 후 이차부등식의 판별식 $D<0$을 풀어 $\\sin\\theta$ 범위를 구하고 $\\tan\\theta$의 치역을 결정한다.",
    "decisiveStep": "$2\\sin^2\\theta-3\\sin\\theta+1<0\\implies \\frac{1}{2}<\\sin\\theta<1$에서 제1·2사분면 구간을 나누어 $\\tan\\theta$ 범위를 구한다.",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각방정식·부등식",
      "l4": "주기 구간의 해"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-102은 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [
      "H22-A-04-TRIGONOMETRIC_BASIC"
    ],
    "conditionKeys": [],
    "integrationPattern": "CONCEPT_EMBEDDED",
    "item4slot": {
      "format": "서술형",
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
            "quote": "\\frac{D}{4}=2\\sin^2\\theta-3\\sin\\theta+1<0"
          },
          {
            "term": "삼각함수의성질",
            "src": "solution",
            "quote": "\\sin(\\pi-\\theta)=\\sin\\theta"
          }
        ],
        "given": [
          {
            "term": "부등식",
            "src": "stem",
            "quote": "x^2-2\\sqrt{2}x\\sin(\\pi-\\theta)+3\\cos(\\frac{\\pi}{2}-\\theta)-1>0"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "0<\\theta<2\\pi, \\theta\\neq\\frac{\\pi}{2},\\frac{3\\pi}{2}"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/26_제일고_1학기_중간_고2_대수_유사3/q21-solution.svg",
    "solutionImageAlt": "u=6θ/π에 대하여 1<u<3 또는 3<u<5이다. 양쪽 범위에 u=3은 포함되지 않으며 탄젠트의 두 범위를 가른다.",
    "solutionImageCaption": "u=6θ/π에서 두 각의 범위"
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
    "content": "$1$보다 큰 자연수 $n$에 대하여 $n^2 - 14n + 40$의 $n$제곱근 중 서로 다른 실수인 것의 개수를 $f(n)$이라 할 때, $$f(2) + f(3) + f(4) + \\cdots + f(12) + f(13)$$ 의 값을 구하고 그 풀이 과정을 함께 서술하시오.",
    "choices": [],
    "answer": "$12$",
    "solution": "$g(n) = n^2 - 14n + 40 = (n-4)(n-10)$이라 하면 $n$의 홀짝성과 $g(n)$의 부호에 따라 $f(n)$이 결정된다.\n1. $n$이 홀수일 때 ($n = 3, 5, 7, 9, 11, 13$, 총 $6$개): $g(n)$의 값에 관계없이 항상 $f(n) = 1$이므로 합은 $6\\times 1 = 6$이다.\n2. $n$이 짝수일 때 ($n = 2, 4, 6, 8, 10, 12$): $\\begin{aligned} n=2 &: g(2) = (-2)(-8) = 16 > 0 \\implies f(2) = 2 \\\\ n=4 &: g(4) = 0 \\implies f(4) = 1 \\\\ n=6 &: g(6) = 2(-4) = -8 < 0 \\implies f(6) = 0 \\\\ n=8 &: g(8) = 4(-2) = -8 < 0 \\implies f(8) = 0 \\\\ n=10 &: g(10) = 0 \\implies f(10) = 1 \\\\ n=12 &: g(12) = 8\\cdot 2 = 16 > 0 \\implies f(12) = 2 \\end{aligned}$ 따라서 구하는 합은 $6 + (2 + 1 + 0 + 0 + 1 + 2) = 12$이다.",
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
    "difficultyReason": "거듭제곱근의 실수 개수 규칙을 이차식의 부호 및 홀짝성으로 분류하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$n$의 홀짝성과 $n^2-14n+40=(n-4)(n-10)$의 부호에 따라 실수인 $n$제곱근 개수 $f(n)$을 분류해 합산한다.",
    "decisiveStep": "홀수 $6$개는 모두 $1$이고 짝수 $2,4,6,8,10,12$는 각각 $2,1,0,0,1,2$임을 확인해 총합 $12$를 구한다.",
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
      "format": "서술형",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "f(2)+f(3)+\\cdots+f(13)의 값을 구하고"
          }
        ],
        "method": [
          {
            "term": "거듭제곱근",
            "src": "solution",
            "quote": "n의 홀짝성과 g(n)의 부호"
          }
        ],
        "given": [
          {
            "term": "이차식",
            "src": "stem",
            "quote": "n^2-14n+40"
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
    "standardUnitKey": "H22-A-02",
    "subUnitKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "conceptClusterKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "category": "지수함수",
    "tags": [
      "H22-A-02",
      "H22-A-02-EXPONENTIAL_FUNCTION",
      "H22-A-02-EXPONENTIAL_FUNCTION"
    ],
    "content": "함수 $f(x)$를 $$f(x) = \\begin{cases} x+10 & (x < -2) \\\\ \\left|2^{2-x}-8\\right| & (x \\ge -2) \\end{cases}$$ 라 하자. $|n| \\le 11$인 정수 $n$에 대하여 직선 $y=n$과 함수 $y=f(x)$의 그래프가 만나는 서로 다른 교점의 개수를 $g(n)$이라 하자. $g(n_1) + g(n_2) = 3$이 되는 순서쌍 $(n_1,\\ n_2)$의 개수를 풀이 과정과 함께 서술하시오.",
    "choices": [],
    "answer": "$66$",
    "solution": "$x < -2$일 때 $f(x) = x+10$은 기울기가 $1$인 반직선으로 치역은 $(-\\infty,\\ 8)$이다. $x \\ge -2$일 때 $2^{2-x}-8$은 $x=-2$에서 $8$이고 감소하여 $x=-1$에서 $0$이 되며 $x\\to\\infty$일 때 $-8$에 한없이 가까워진다. 따라서 $f(x) = |2^{2-x}-8|$ ($x\\ge -2$)는 $(-2, 8)$에서 $(-1, 0)$까지 감소한 뒤 $x>-1$에서 증가하여 점근선 $y=8$에 가까워진다. $|n|\\le 11$인 정수 $n$에 대하여 직선 $y=n$과 $y=f(x)$의 교점 개수 $g(n)$은 다음과 같다. $\\begin{aligned} n \\in \\{9, 10, 11\\}\\ (3\\text{개}) &: g(n) = 0 + 0 = 0 \\\\ n = 8\\ (1\\text{개}) &: g(8) = 0 + 1 = 1 \\\\ 1 \\le n \\le 7\\ (7\\text{개}) &: g(n) = 1 + 2 = 3 \\\\ n = 0\\ (1\\text{개}) &: g(0) = 1 + 1 = 2 \\\\ -11 \\le n \\le -1\\ (11\\text{개}) &: g(n) = 1 + 0 = 1 \\end{aligned}$ 정리하면 $g(n)=0$인 정수 $3$개, $g(n)=1$인 정수 $1+11=12$개, $g(n)=2$인 정수 $1$개, $g(n)=3$인 정수 $7$개다. $g(n_1)+g(n_2)=3$이 되는 경우는 $(g(n_1), g(n_2))$가 $(0,3),\\ (3,0),\\ (1,2),\\ (2,1)$일 때이므로 순서쌍의 개수는 $$2\\times(3\\times 7) + 2\\times(12\\times 1) = 42 + 24 = 66$$ 이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "구간별 함수와 수평선 y=n의 교점 개수를 세는 서술형 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "구간별 직선 y=x+10 (x<-2) 및 절댓값 지수곡선 y=|2^{2-x}-8| (x>=-2)과 점근선 y=8, 수평선 y=n 작도 지원",
      "spec": "x<-2에서 반직선 y=x+10을, x>=-2에서 (-2,8)에서 (-1,0)까지 감소 후 점근선 y=8(점선)에 수렴하는 곡선 y=|2^{2-x}-8|을 그리고 수평선 y=n과의 교점을 표시한다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값 지수함수의 점근선과 구간별 직선의 교점 개수를 조합 계수로 연결하는 최고난도 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "구간별 함수 $f(x)$의 그래프와 점근선 $y=8$을 분석해 정수 $n$별 교점 개수 $g(n)$을 표로 구한 뒤 순서쌍을 센다.",
    "decisiveStep": "$g(n)\\in\\{0,1,2,3\\}$의 빈도 $(3, 12, 1, 7)$을 구하고 $(0,3),(3,0),(1,2),(2,1)$ 경우를 합산해 $66$을 얻는다.",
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
      "format": "서술형",
      "slots": {
        "goal": [
          {
            "term": "개수",
            "src": "stem",
            "quote": "순서쌍 (n_1, n_2)의 개수를"
          }
        ],
        "method": [
          {
            "term": "점근선",
            "src": "solution",
            "quote": "점근선 y=8"
          },
          {
            "term": "교점",
            "src": "solution",
            "quote": "g(n)\\in\\{0,1,2,3\\}"
          }
        ],
        "given": [
          {
            "term": "지수함수",
            "src": "stem",
            "quote": "f(x)=\\begin{cases} x+10 \\\\ |2^{2-x}-8| \\end{cases}"
          }
        ],
        "condition": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "|n|\\le 11인 정수 n"
          },
          {
            "term": "합",
            "src": "stem",
            "quote": "g(n_1)+g(n_2)=3"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/26_제일고_1학기_중간_고2_대수_유사3/q23-solution.svg",
    "solutionImageAlt": "직선은 음의 높이에서도 이어진다. 두 그래프의 결합점 (−2,8)은 지수 구간에 포함되어 높이 8과 한 번 만난다. 예시 높이 4는 세 점에서 만난다.",
    "solutionImageCaption": "높이에 따라 교점 개수가 바뀌는 조각 함수"
  }
];
