window.examTitle = "26_금당고_1학기_중간_고2_대수_유사3";
window.examDisplayTitle = "26_금당고_1학기_중간_고2_대수_유사2";

window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "questionType": "객관식",
    "score": 3,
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
    "content": "$\\left(\\dfrac{b^4}{a^3}\\right)^2\\times\\left(\\sqrt[5]{a^3}\\right)^{10}$을 간단히 하면? (단, $a>0$, $b\\ne 0$)",
    "choices": [
      "$a^6$",
      "$b^4$",
      "$a^8$",
      "$b^8$",
      "$b^{10}$"
    ],
    "answer": "④",
    "solution": "$a>0$이므로 $\\sqrt[5]{a^3}=a^{\\frac{3}{5}}$이다. 지수법칙에 의하여 $\\begin{aligned} \\left(\\frac{b^4}{a^3}\\right)^2\\times\\left(\\sqrt[5]{a^3}\\right)^{10} &= \\frac{b^8}{a^6}\\times\\left(a^{\\frac{3}{5}}\\right)^{10} \\\\ &= \\frac{b^8}{a^6}\\times a^6 = b^8 \\end{aligned}$ 따라서 정답은 ④이다.",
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
    "difficultyReason": "유리수 지수 변환과 기본 지수법칙을 바로 적용하는 1단계 계산 문항이다.",
    "level": "하",
    "primaryMethod": "거듭제곱근을 유리수 지수 $a^{\\frac{3}{5}}$로 바꾼 뒤 지수법칙으로 $a^6$을 약분하여 간단히 한다.",
    "decisiveStep": "$(\\sqrt[5]{a^3})^{10}=a^6$으로 정리해 분모의 $a^6$과 약분한다.",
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
            "quote": "간단히 하면?"
          }
        ],
        "method": [
          {
            "term": "지수법칙",
            "src": "solution",
            "quote": "\\frac{b^8}{a^6}\\times a^6"
          },
          {
            "term": "거듭제곱근",
            "src": "solution",
            "quote": "\\sqrt[5]{a^3}=a^{\\frac{3}{5}}"
          }
        ],
        "given": [
          {
            "term": "지수",
            "src": "stem",
            "quote": "\\left(\\dfrac{b^4}{a^3}\\right)^2"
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
    "id": 2,
    "sourceQid": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "questionType": "객관식",
    "score": 3,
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
    "content": "$\\log_2 6+\\log_2 4-\\dfrac{1}{\\log_3 2}$의 값은?",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$\\log_2 3$"
    ],
    "answer": "④",
    "solution": "밑의 변환 공식에 의하여 $\\dfrac{1}{\\log_3 2}=\\log_2 3$이므로 $\\begin{aligned} \\log_2 6+\\log_2 4-\\frac{1}{\\log_3 2} &= \\log_2(6\\times 4) - \\log_2 3 \\\\ &= \\log_2 24 - \\log_2 3 \\\\ &= \\log_2\\frac{24}{3} = \\log_2 8 = 3 \\end{aligned}$ 따라서 정답은 ④이다.",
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
    "difficultyReason": "밑변환 역수 성질과 로그의 기본 연산을 결합하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$\\frac{1}{\\log_3 2}=\\log_2 3$으로 밑을 $2$로 통일한 뒤 로그의 덧셈·뺄셈 성질로 진수를 계산한다.",
    "decisiveStep": "밑변환 공식으로 $\\frac{1}{\\log_3 2}=\\log_2 3$을 얻어 $\\log_2\\frac{24}{3}$으로 묶는다.",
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
            "quote": "값은?"
          }
        ],
        "method": [
          {
            "term": "밑변환",
            "src": "solution",
            "quote": "\\frac{1}{\\log_3 2}=\\log_2 3"
          },
          {
            "term": "로그",
            "src": "solution",
            "quote": "\\log_2\\frac{24}{3}"
          }
        ],
        "given": [
          {
            "term": "로그",
            "src": "stem",
            "quote": "\\log_2 6+\\log_2 4"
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
    "category": "로그함수",
    "tags": [
      "H22-A-03",
      "H22-A-03-LOGARITHMIC_FUNCTION",
      "H22-A-03-LOGARITHMIC_FUNCTION"
    ],
    "content": "함수 $y=\\left(\\dfrac{1}{5}\\right)^x$의 역함수를 $y=\\log_a x$라 하자. $a$의 값은?",
    "choices": [
      "$-5$",
      "$\\dfrac{1}{25}$",
      "$\\dfrac{1}{5}$",
      "$1$",
      "$5$"
    ],
    "answer": "③",
    "solution": "$y=\\left(\\dfrac{1}{5}\\right)^x$에서 $x$와 $y$를 바꾸면 $x=\\left(\\dfrac{1}{5}\\right)^y$이다. 로그의 정의에 의하여 $y=\\log_{\\frac{1}{5}}x$이므로 $a=\\dfrac{1}{5}$이다. 따라서 정답은 ③이다.",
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
    "difficultyReason": "지수함수와 로그함수의 역함수 관계를 정의만으로 바로 판정하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "지수함수 $y=(\\frac15)^x$의 $x, y$를 바꾸어 로그의 정의로 역함수의 밑 $a=\\frac15$를 구한다.",
    "decisiveStep": "역함수의 밑이 원래 지수함수의 밑 $\\frac{1}{5}$과 같음을 확인한다.",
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
            "quote": "y=\\log_{\\frac{1}{5}}x"
          }
        ],
        "given": [
          {
            "term": "지수함수",
            "src": "stem",
            "quote": "y=\\left(\\dfrac{1}{5}\\right)^x"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/26_금당고_1학기_중간_고2_대수_유사3/q03-solution.svg",
    "solutionImageAlt": "y=(1/5)^x와 y=log_(1/5)x는 x·y를 바꾼 관계이므로 y=x에 대하여 대칭이다.",
    "solutionImageCaption": "y=(1/5)^x와 y=log_(1/5)x는 x·y를 바꾼 관계이므로 y=x에 대하여 대칭이다."
  },
  {
    "id": 4,
    "sourceQid": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "questionType": "객관식",
    "score": 3.2,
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
    "content": "$\\cos\\dfrac{17\\pi}{6}$의 값으로 올바른 것은?",
    "choices": [
      "$-\\dfrac{1}{2}$",
      "$\\dfrac{1}{2}$",
      "$-\\dfrac{\\sqrt{3}}{2}$",
      "$\\dfrac{\\sqrt{3}}{2}$",
      "$-1$"
    ],
    "answer": "③",
    "solution": "$\\begin{aligned} \\cos\\frac{17\\pi}{6} &= \\cos\\left(2\\pi+\\frac{5\\pi}{6}\\right) = \\cos\\frac{5\\pi}{6} \\\\ &= \\cos\\left(\\pi-\\frac{\\pi}{6}\\right) = -\\cos\\frac{\\pi}{6} = -\\frac{\\sqrt{3}}{2} \\end{aligned}$ 따라서 정답은 ③이다.",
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
    "difficultyReason": "삼각함수의 주기와 각 변환을 적용해 특수각 값을 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "주기 $2\\pi$를 빼고 $\\cos(\\pi-\\frac{\\pi}{6})=-\\cos\\frac{\\pi}{6}$ 변환으로 특수각의 코사인 값을 구한다.",
    "decisiveStep": "$\\frac{17\\pi}{6}=2\\pi+\\frac{5\\pi}{6}$에서 제2사분면 코사인 부호가 음수임을 적용한다.",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 성질",
      "l4": "주기·대칭"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-099은 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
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
            "quote": "올바른 것은?"
          }
        ],
        "method": [
          {
            "term": "주기",
            "src": "solution",
            "quote": "2\\pi+\\frac{5\\pi}{6}"
          },
          {
            "term": "삼각함수의성질",
            "src": "solution",
            "quote": "-\\cos\\frac{\\pi}{6}"
          }
        ],
        "given": [
          {
            "term": "삼각함수",
            "src": "stem",
            "quote": "\\cos\\dfrac{17\\pi}{6}"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/26_금당고_1학기_중간_고2_대수_유사3/q04-solution.svg",
    "solutionImageAlt": "한 바퀴를 빼면 동경의 방향은 5π/6이다. 기준각은 30°이고, 코사인은 이 점의 음의 가로 성분이다.",
    "solutionImageCaption": "한 바퀴를 빼면 동경의 방향은 5π/6이다. 기준각은 30°이고, 코사인은 이 점의 음의 가로 성분이다."
  },
  {
    "id": 5,
    "sourceQid": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "questionType": "객관식",
    "score": 3.3,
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
    "content": "$y=\\sin 4x-2$의 치역으로 올바른 것은?",
    "choices": [
      "$\\{y\\mid -1\\le y\\le 1\\}$",
      "$\\{y\\mid -2\\le y\\le 0\\}$",
      "$\\{y\\mid 1\\le y\\le 3\\}$",
      "$\\{y\\mid 2\\le y\\le 4\\}$",
      "$\\{y\\mid -3\\le y\\le -1\\}$"
    ],
    "answer": "⑤",
    "solution": "모든 실수 $x$에 대하여 $-1\\le \\sin 4x\\le 1$이므로 각 변에서 $2$를 빼면 $-1-2 \\le \\sin 4x-2 \\le 1-2 \\implies -3 \\le y \\le -1$ 따라서 치역은 $\\{y\\mid -3\\le y\\le -1\\}$이므로 정답은 ⑤이다.",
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
    "difficultyReason": "사인함수의 기본 치역에 상수항 평행이동을 바로 적용하는 1단계 문항이다.",
    "level": "하",
    "primaryMethod": "$-1\\le \\sin 4x\\le 1$의 범위를 $y$축 방향으로 $-2$만큼 평행이동하여 치역을 구한다.",
    "decisiveStep": "$x$의 계수 $4$는 주기에만 영향을 주고 치역의 폭은 변하지 않음을 이용한다.",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "기본 그래프",
      "l4": "sin·cos"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-103은 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "치역",
            "src": "stem",
            "quote": "치역으로 올바른 것은?"
          }
        ],
        "method": [
          {
            "term": "치역",
            "src": "solution",
            "quote": "-1\\le\\sin 4x\\le 1"
          },
          {
            "term": "평행이동",
            "src": "solution",
            "quote": "-3\\le y\\le -1"
          }
        ],
        "given": [
          {
            "term": "삼각함수",
            "src": "stem",
            "quote": "y=\\sin 4x-2"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/26_금당고_1학기_중간_고2_대수_유사3/q05-solution.svg",
    "solutionImageAlt": "한 주기에서 가장 높은 y값은 −1, 가장 낮은 y값은 −3이며 두 경계 모두 실제 곡선에서 얻어진다.",
    "solutionImageCaption": "그림은 정의역 전체 중 일부이다. 치역은 −3≤y≤−1이다."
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
    "content": "$1150^\\circ$의 동경이 나타내는 일반각을 $360^\\circ\\times n+\\alpha^\\circ$로 올바르게 나타낸 것은? (단, $n$은 정수, $0\\le\\alpha<360$)",
    "choices": [
      "$360^\\circ\\times n+70^\\circ$",
      "$360^\\circ\\times n+110^\\circ$",
      "$360^\\circ\\times n+170^\\circ$",
      "$360^\\circ\\times n+250^\\circ$",
      "$360^\\circ\\times n+290^\\circ$"
    ],
    "answer": "①",
    "solution": "$1150^\\circ = 360^\\circ\\times 3 + 70^\\circ$이고 $0\\le 70 < 360$이므로 $1150^\\circ$의 동경이 나타내는 일반각은 $360^\\circ\\times n + 70^\\circ$ ($n$은 정수)이다. 따라서 정답은 ①이다.",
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
    "difficultyReason": "육십분법 각도를 $360^\\circ$로 나누어 일반각으로 표현하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$1150$을 $360$으로 나눈 나머지 $70$을 구해 $360^\\circ\\times n+\\alpha^\\circ$ 꼴로 나타낸다.",
    "decisiveStep": "$1150=360\\times 3+70$에서 $0\\le \\alpha<360$을 만족하는 $\\alpha=70$을 구한다.",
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
            "term": "일반각",
            "src": "stem",
            "quote": "일반각을 360^\\circ\\times n+\\alpha^\\circ로"
          }
        ],
        "method": [
          {
            "term": "일반각",
            "src": "solution",
            "quote": "360^\\circ\\times 3+70^\\circ"
          }
        ],
        "given": [
          {
            "term": "각",
            "src": "stem",
            "quote": "1150^\\circ"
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
            "quote": "0\\le\\alpha<360"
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
    "content": "$n\\ge 2$인 자연수 $n$에 대하여 $-n^2+7n-6$의 $n$제곱근 중에서 실수인 것의 개수를 $f(n)$이라 할 때, $f(2)+f(3)+f(4)+f(5)+f(6)+f(7)$의 값은?",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "④",
    "solution": "$A(n) = -n^2+7n-6 = -(n-1)(n-6)$이라 두자. $n$이 홀수이면 $A(n)$의 부호에 관계없이 $f(n)=1$이고, $n$이 짝수이면 $A(n)>0$일 때 $2$, $A(n)=0$일 때 $1$, $A(n)<0$일 때 $0$이다. $\\begin{aligned} n=2 &: A(2) = -4+14-6 = 4 > 0 \\text{ (짝수)} \\implies f(2)=2 \\\\ n=3 &: \\text{홀수} \\implies f(3)=1 \\\\ n=4 &: A(4) = -16+28-6 = 6 > 0 \\text{ (짝수)} \\implies f(4)=2 \\\\ n=5 &: \\text{홀수} \\implies f(5)=1 \\\\ n=6 &: A(6) = -36+42-6 = 0 \\text{ (짝수)} \\implies f(6)=1 \\\\ n=7 &: \\text{홀수} \\implies f(7)=1 \\end{aligned}$ 따라서 $f(2)+f(3)+f(4)+f(5)+f(6)+f(7) = 2+1+2+1+1+1 = 8$이므로 정답은 ④이다.",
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
    "difficultyReason": "$n$의 홀짝과 식의 부호 조건을 여섯 값에 반복 적용하고 $0$의 경계를 확인하는 문항이다.",
    "level": "중",
    "primaryMethod": "각 $n$의 홀짝성과 $-n^2+7n-6$의 부호(양·0·음)를 판별하여 실수인 $n$제곱근의 개수를 합산한다.",
    "decisiveStep": "$n=6$일 때 $-n^2+7n-6=0$이므로 짝수 제곱근이어도 실수 개수가 $1$개임을 정확히 판정한다.",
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
            "quote": "f(2)+f(3)+f(4)+f(5)+f(6)+f(7)의 값은?"
          }
        ],
        "method": [
          {
            "term": "거듭제곱근",
            "src": "solution",
            "quote": "n이 짝수이면 A(n)>0일 때 2"
          },
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "n=2,3,4,5,6,7"
          }
        ],
        "given": [
          {
            "term": "이차식",
            "src": "stem",
            "quote": "-n^2+7n-6"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "n\\ge 2인 자연수 n"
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
    "score": 4,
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
    "content": "함수 $y=3^x$의 그래프가 오른쪽 그림과 같을 때, 이 그래프 위의 두 점 $P(a, 27)$, $Q(2, b)$에 대하여 $b-a$의 값은?",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "③",
    "solution": "점 $P(a, 27)$과 점 $Q(2, b)$가 모두 함수 $y=3^x$의 그래프 위의 점이므로 $\\begin{aligned} 3^a &= 27 = 3^3 \\implies a = 3 \\\\ b &= 3^2 = 9 \\\\ b - a &= 9 - 3 = 6 \\end{aligned}$ 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "UNSUPPORTED",
      "reason": "좌표평면 위에 y=3^x 지수함수 그래프를 그리고, 그래프 위의 점 (a, 27)과 (2, b)에서 x축과 y축으로 내린 점선 및 좌표 눈금 a, 2, b, 27을 표시한 그래프"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "발문 그래프에서 읽은 두 점의 좌표를 지수함수 식에 대입하는 단순 계산이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "그림에서 점의 좌표를 읽어 지수함수 식에 대입하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "지수함수 $y=3^x$의 그래프 위 두 점의 좌표를 식에 대입해 $a=3, b=9$를 구하고 $b-a$를 계산한다.",
    "decisiveStep": "$3^a=27$에서 $a=3$, $b=3^2=9$를 각각 구한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 그래프",
      "l4": "증가·감소"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-079은 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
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
            "quote": "b-a의 값은?"
          }
        ],
        "method": [
          {
            "term": "지수방정식",
            "src": "solution",
            "quote": "3^a=27"
          }
        ],
        "given": [
          {
            "term": "지수함수",
            "src": "stem",
            "quote": "y=3^x"
          },
          {
            "term": "점",
            "src": "stem",
            "quote": "P(a, 27), Q(2, b)"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "",
    "image": "assets/images/26_금당고_1학기_중간_고2_대수_유사3/q08-problem.svg",
    "imageAlt": "증가하는 그래프 y=3^x 위의 P(a,27), Q(2,b)에서 각 좌표축에 점선을 내렸다. a와 b의 수치는 표시하지 않았다."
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
    "standardUnitKey": "H22-A-03",
    "subUnitKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "conceptClusterKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "category": "로그함수",
    "tags": [
      "H22-A-03",
      "H22-A-03-LOGARITHMIC_FUNCTION",
      "H22-A-03-LOGARITHMIC_FUNCTION"
    ],
    "content": "함수 $y=\\log_2(x+a)+b$의 그래프가 점 $(4, 1)$을 지나고 점근선이 직선 $x=-4$일 때, $a+b$의 값은?",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "②",
    "solution": "함수 $y=\\log_2(x+a)+b$의 점근선은 진수가 $0$이 되는 직선 $x=-a$이므로 $-a = -4 \\implies a = 4$ 이 그래프가 점 $(4, 1)$을 지나므로 $x=4$, $y=1$을 대입하면 $\\begin{aligned} 1 &= \\log_2(4+4) + b \\\\ 1 &= \\log_2 8 + b = 3 + b \\implies b = -2 \\end{aligned}$ 따라서 $a+b = 4 + (-2) = 2$이므로 정답은 ②이다.",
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
    "difficultyReason": "점근선 조건과 함숫값 조건을 순서대로 결합해 두 미정계수를 구하는 문항이다.",
    "level": "하",
    "primaryMethod": "로그함수의 점근선 $x=-a$에서 $a=4$를 확정한 뒤, 지나는 점 $(4,1)$을 대입해 $b=-2$를 구한다.",
    "decisiveStep": "점근선 $x=-a=-4$로 $a$를 먼저 정하고 $1=\\log_2 8+b$에서 $b$를 계산한다.",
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
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "a+b의 값은?"
          }
        ],
        "method": [
          {
            "term": "점근선",
            "src": "solution",
            "quote": "x=-a=-4"
          },
          {
            "term": "로그",
            "src": "solution",
            "quote": "1=\\log_2(4+4)+b"
          }
        ],
        "given": [
          {
            "term": "로그함수",
            "src": "stem",
            "quote": "y=\\log_2(x+a)+b"
          },
          {
            "term": "점",
            "src": "stem",
            "quote": "(4, 1)"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/26_금당고_1학기_중간_고2_대수_유사3/q09-solution.svg",
    "solutionImageAlt": "로그곡선의 수직 점근선은 x=−4이고, 곡선이 주어진 점 (4,1)을 지나므로 세로 이동까지 정해진다.",
    "solutionImageCaption": "로그곡선의 수직 점근선은 x=−4이고, 곡선이 주어진 점 (4,1)을 지나므로 세로 이동까지 정해진다."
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
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "category": "삼각함수",
    "tags": [
      "H22-A-04",
      "H22-A-04-TRIGONOMETRIC_BASIC",
      "H22-A-04-TRIGONOMETRIC_BASIC"
    ],
    "content": "$\\theta$가 제3사분면의 각이고 $\\sin\\theta\\cos\\theta=\\dfrac{1}{3}$일 때, $\\sin^4\\theta+\\cos^4\\theta$의 값은?",
    "choices": [
      "$\\dfrac{2}{3}$",
      "$\\dfrac{7}{9}$",
      "$\\dfrac{8}{9}$",
      "$\\dfrac{11}{9}$",
      "$\\dfrac{4}{3}$"
    ],
    "answer": "②",
    "solution": "$\\sin^2\\theta+\\cos^2\\theta=1$이므로 곱셈 공식의 변형에 의하여 $\\begin{aligned} \\sin^4\\theta+\\cos^4\\theta &= (\\sin^2\\theta+\\cos^2\\theta)^2 - 2\\sin^2\\theta\\cos^2\\theta \\\\ &= 1^2 - 2(\\sin\\theta\\cos\\theta)^2 \\\\ &= 1 - 2\\times\\left(\\frac{1}{3}\\right)^2 = 1 - \\frac{2}{9} = \\frac{7}{9} \\end{aligned}$ 따라서 정답은 ②이다.",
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
    "difficultyReason": "삼각함수 제곱 항등식과 대칭식 변형을 결합해 값을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$\\sin^4\\theta+\\cos^4\\theta=(\\sin^2\\theta+\\cos^2\\theta)^2-2(\\sin\\theta\\cos\\theta)^2$ 항등식에 값을 대입해 계산한다.",
    "decisiveStep": "$\\sin^2\\theta+\\cos^2\\theta=1$을 이용해 네제곱의 합을 $\\sin\\theta\\cos\\theta$만으로 표현한다.",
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
            "quote": "\\sin^4\\theta+\\cos^4\\theta의 값은?"
          }
        ],
        "method": [
          {
            "term": "삼각함수의상호관계",
            "src": "solution",
            "quote": "\\sin^2\\theta+\\cos^2\\theta=1"
          },
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "(\\sin^2\\theta+\\cos^2\\theta)^2-2\\sin^2\\theta\\cos^2\\theta"
          }
        ],
        "given": [
          {
            "term": "삼각함수",
            "src": "stem",
            "quote": "\\sin\\theta\\cos\\theta=\\dfrac{1}{3}"
          }
        ],
        "condition": [
          {
            "term": "사분면",
            "src": "stem",
            "quote": "\\theta가 제3사분면의 각"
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
    "variationType": "CONDITION",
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
    "content": "다음 중 $\\sin\\theta+\\cos\\theta>0$이고 $\\sin\\theta\\cos\\theta<0$을 동시에 만족시키는 각 $\\theta$의 크기가 될 수 있는 것은?",
    "choices": [
      "$\\dfrac{\\pi}{5}$",
      "$\\dfrac{4\\pi}{5}$",
      "$\\dfrac{6\\pi}{5}$",
      "$\\dfrac{3\\pi}{5}$",
      "$\\dfrac{8\\pi}{5}$"
    ],
    "answer": "④",
    "solution": "$\\sin\\theta\\cos\\theta<0$이므로 $\\theta$는 제2사분면 또는 제4사분면의 각이다. $\\begin{aligned} \\text{① } \\frac{\\pi}{5} &: \\text{제1사분면 } (\\sin\\theta\\cos\\theta>0) \\\\ \\text{② } \\frac{4\\pi}{5} &: \\text{제2사분면}, \\frac{3\\pi}{4}<\\frac{4\\pi}{5}<\\pi \\implies |\\sin\\theta|<|\\cos\\theta| \\implies \\sin\\theta+\\cos\\theta<0 \\\\ \\text{③ } \\frac{6\\pi}{5} &: \\text{제3사분면 } (\\sin\\theta\\cos\\theta>0) \\\\ \\text{④ } \\frac{3\\pi}{5} &: \\text{제2사분면}, \\frac{\\pi}{2}<\\frac{3\\pi}{5}<\\frac{3\\pi}{4} \\implies |\\sin\\theta|>|\\cos\\theta| \\implies \\sin\\theta+\\cos\\theta>0 \\\\ \\text{⑤ } \\frac{8\\pi}{5} &: \\text{제4사분면}, \\frac{3\\pi}{2}<\\frac{8\\pi}{5}<\\frac{7\\pi}{4} \\implies |\\sin\\theta|>|\\cos\\theta| \\implies \\sin\\theta+\\cos\\theta<0 \\end{aligned}$ 따라서 조건을 만족시키는 각은 ④이다.",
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
    "difficultyReason": "삼각함수의 사분면 부호뿐만 아니라 $\\sin\\theta$와 $\\cos\\theta$의 절댓값 대소까지 비교해야 하는 문항이다.",
    "level": "중",
    "primaryMethod": "$\\sin\\theta\\cos\\theta<0$에서 제2·4사분면으로 좁힌 뒤 $\\frac{3\\pi}{4}, \\frac{7\\pi}{4}$를 기준으로 $|\\sin\\theta|$와 $|\\cos\\theta|$의 대소를 비교한다.",
    "decisiveStep": "제2사분면에서 $\\sin\\theta+\\cos\\theta>0$이려면 $\\frac{\\pi}{2}<\\theta<\\frac{3\\pi}{4}$이어야 함을 판별한다.",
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
            "term": "각",
            "src": "stem",
            "quote": "\\theta의 크기가 될 수 있는 것은?"
          }
        ],
        "method": [
          {
            "term": "사분면",
            "src": "solution",
            "quote": "제2사분면 또는 제4사분면"
          },
          {
            "term": "대소비교",
            "src": "solution",
            "quote": "|\\sin\\theta|>|\\cos\\theta|"
          }
        ],
        "given": [
          {
            "term": "부등식",
            "src": "stem",
            "quote": "\\sin\\theta+\\cos\\theta>0"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/26_금당고_1학기_중간_고2_대수_유사3/q11-solution.svg",
    "solutionImageAlt": "단위원과 같은 방향의 원에서 가로좌표와 세로좌표가 반대 부호인 사분면만 본다. 점선 y=−x 위쪽에서 두 좌표 합이 양수이며, A가 보기에 주어진 각 3π/5의 위치이다. B, C는 4π/5, 8π/5의 위치이다.",
    "solutionImageCaption": "단위원과 같은 방향의 원에서 가로좌표와 세로좌표가 반대 부호인 사분면만 본다. 점선 y=−x 위쪽에서 두 좌표 합이 양수이며, A가 보기에 주어진 각 3π/5의 위치이다. B, C는 4π/5, 8π/5의 위치이다."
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
    "content": "둘레의 길이가 $20$으로 일정한 부채꼴의 넓이가 최대가 될 때, 이 부채꼴의 반지름의 길이 $r$와 중심각의 크기 $\\theta$(호도법)에 대하여 $r+\\theta$의 값은?",
    "choices": [
      "$7$",
      "$8$",
      "$9$",
      "$10$",
      "$11$"
    ],
    "answer": "①",
    "solution": "부채꼴의 호의 길이를 $l$이라 하면 둘레의 길이가 $20$이므로 $2r + l = 20 \\implies l = 20 - 2r \\quad (0<r<10)$ 부채꼴의 넓이 $S$는 $\\begin{aligned} S &= \\frac{1}{2}rl = \\frac{1}{2}r(20-2r) = r(10-r) = -(r-5)^2 + 25 \\end{aligned}$ 따라서 $r=5$일 때 넓이 $S$가 최대이고, 이때 $l = 20 - 2\\times 5 = 10$이다. $l = r\\theta$이므로 $10 = 5\\theta \\implies \\theta = 2$이다. 그러므로 $r+\\theta = 5 + 2 = 7$이고 정답은 ①이다.",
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
    "difficultyReason": "부채꼴 둘레·넓이 관계와 이차함수의 최대를 결합한 대표 유형 문항이다.",
    "level": "중",
    "primaryMethod": "$2r+l=20$을 넓이 공식 $S=\\frac12 rl$에 대입해 이차함수의 최댓값에서 $r=5$와 $\\theta=2$를 구한다.",
    "decisiveStep": "$S=-(r-5)^2+25$에서 $r=5$일 때 최대가 됨을 구하고 $l=r\\theta$로 $\\theta=2$를 얻는다.",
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
            "term": "합",
            "src": "stem",
            "quote": "r+\\theta의 값은?"
          }
        ],
        "method": [
          {
            "term": "이차함수",
            "src": "solution",
            "quote": "-(r-5)^2+25"
          },
          {
            "term": "최댓값",
            "src": "solution",
            "quote": "r=5일 때 최대"
          }
        ],
        "given": [
          {
            "term": "부채꼴",
            "src": "stem",
            "quote": "부채꼴의 넓이"
          },
          {
            "term": "둘레",
            "src": "stem",
            "quote": "둘레의 길이가 20"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/26_금당고_1학기_중간_고2_대수_유사3/q12-solution.svg",
    "solutionImageAlt": "허용되는 반지름 안에서 S=r(10−r)의 포물선 일부를 그리면 꼭짓점 (5,25)가 보인다. 이 점에서 부채꼴의 넓이가 최대이다.",
    "solutionImageCaption": "허용되는 반지름 안에서 S=r(10−r)의 포물선 일부를 그리면 꼭짓점 (5,25)가 보인다. 이 점에서 부채꼴의 넓이가 최대이다."
  },
  {
    "id": 13,
    "sourceQid": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "questionType": "객관식",
    "score": 5,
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
    "content": "$\\sqrt[3]{\\dfrac{n}{5}}$, $\\sqrt[4]{\\dfrac{n}{2}}$이 모두 자연수가 되도록 하는 자연수 $n$의 최솟값이 $n=2^a\\times 5^b$이다. 이때 $a+b$의 값은?",
    "choices": [
      "$13$",
      "$14$",
      "$15$",
      "$16$",
      "$17$"
    ],
    "answer": "①",
    "solution": "두 수가 모두 자연수가 되려면 $n$은 $2$와 $5$만을 소인수로 가지는 최솟값 형태 $n=2^a\\times 5^b$ ($a, b$는 자연수)이어야 한다. $\\begin{aligned} \\sqrt[3]{\\frac{n}{5}} &= \\left(2^a\\times 5^{b-1}\\right)^{\\frac{1}{3}} = 2^{\\frac{a}{3}}\\times 5^{\\frac{b-1}{3}} \\\\ \\sqrt[4]{\\frac{n}{2}} &= \\left(2^{a-1}\\times 5^b\\right)^{\\frac{1}{4}} = 2^{\\frac{a-1}{4}}\\times 5^{\\frac{b}{4}} \\end{aligned}$ 지수가 모두 $0$ 이상의 정수이어야 하므로\n\n\n* $a$는 $3$의 배수이고 $a-1$은 $4$의 배수 $\\implies$ 최소 자연수 $a = 9$\n* $b-1$은 $3$의 배수이고 $b$는 $4$의 배수 $\\implies$ 최소 자연수 $b = 4$ 따라서 $a+b = 9 + 4 = 13$이므로 정답은 ①이다.",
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
    "difficultyReason": "두 거듭제곱근의 자연수 조건을 소인수 지수의 배수 연립 조건으로 풀어내야 하는 문항이다.",
    "level": "중",
    "primaryMethod": "$n=2^a\\times 5^b$로 두고 두 거듭제곱근의 지수가 모두 음이 아닌 정수가 되는 최소 자연수 $a, b$를 찾는다.",
    "decisiveStep": "$a$는 $3$의 배수이면서 $a-1$이 $4$의 배수인 최소 $a=9$, $b$는 $4$의 배수이면서 $b-1$이 $3$의 배수인 최소 $b=4$를 찾는다.",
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
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "a+b의 값은?"
          }
        ],
        "method": [
          {
            "term": "소인수분해",
            "src": "solution",
            "quote": "n=2^a\\times 5^b"
          },
          {
            "term": "지수",
            "src": "solution",
            "quote": "2^{\\frac{a}{3}}\\times 5^{\\frac{b-1}{3}}"
          }
        ],
        "given": [
          {
            "term": "거듭제곱근",
            "src": "stem",
            "quote": "\\sqrt[3]{\\dfrac{n}{5}}"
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
    "id": 14,
    "sourceQid": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "questionType": "객관식",
    "score": 5,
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
    "content": "자연수 $a, b$에 대하여 $a^4$이 $9$자리의 수이고, $ab^3$이 $13$자리의 수이다. 이때 $b$는 몇 자리의 수인가?",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "②",
    "solution": "$a^4$이 $9$자리의 수이므로 $8 \\le \\log a^4 < 9 \\implies 8 \\le 4\\log a < 9 \\implies 2 \\le \\log a < \\frac{9}{4}$ 또한 $ab^3$이 $13$자리의 수이므로 $12 \\le \\log(ab^3) < 13 \\implies 12 \\le \\log a + 3\\log b < 13$ 부등식에서 $3\\log b$의 범위를 구하면 $\\begin{aligned} 12 - \\frac{9}{4} &< 3\\log b < 13 - 2 \\\\ \\frac{39}{4} &< 3\\log b < 11 \\\\ \\frac{13}{4} &< \\log b < \\frac{11}{3} \\end{aligned}$ 즉 $3.25 < \\log b < 3.66\\dots$이므로 $\\log b$의 정수 부분은 $3$이다. 따라서 $b$는 $3+1 = 4$자리의 수이므로 정답은 ②이다.",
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
    "difficultyReason": "자릿수 정보를 상용로그 부등식으로 번역하고 부등식의 사칙연산으로 범위를 좁혀야 하는 문항이다.",
    "level": "중",
    "primaryMethod": "자릿수 조건을 상용로그의 부등식으로 바꾼 뒤 부등식의 뺄셈으로 $\\log b$의 정수 부분을 확정한다.",
    "decisiveStep": "$2\\le\\log a<\\frac94$와 $12\\le\\log a+3\\log b<13$에서 $\\frac{13}{4}<\\log b<\\frac{11}{3}$을 얻어 정수 부분 $3$을 확정한다.",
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
            "term": "자릿수",
            "src": "stem",
            "quote": "b는 몇 자리의 수인가?"
          }
        ],
        "method": [
          {
            "term": "상용로그",
            "src": "solution",
            "quote": "8\\le 4\\log a<9"
          },
          {
            "term": "부등식",
            "src": "solution",
            "quote": "\\frac{13}{4}<\\log b<\\frac{11}{3}"
          }
        ],
        "given": [
          {
            "term": "거듭제곱",
            "src": "stem",
            "quote": "a^4"
          },
          {
            "term": "곱",
            "src": "stem",
            "quote": "ab^3"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "자연수 a, b"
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
    "content": "$x$에 대한 로그부등식 $\\left(\\log_2\\dfrac{x}{a}\\right)\\left(\\log_2\\dfrac{x^3}{a}\\right)+3\\ge 0$이 모든 양의 실수 $x$에 대하여 성립할 때, 양의 실수 $a$의 최솟값을 $m$이라 하자. 이때 $m$의 값은?",
    "choices": [
      "$\\dfrac{1}{2}$",
      "$\\dfrac{1}{3}$",
      "$\\dfrac{1}{4}$",
      "$\\dfrac{1}{6}$",
      "$\\dfrac{1}{8}$"
    ],
    "answer": "⑤",
    "solution": "$\\log_2 x = t$, $\\log_2 a = k$라 하면 $x>0$이 모든 양의 실수를 움직일 때 $t$는 모든 실수 값을 가진다. 주어진 부등식은 $\\begin{aligned} (t-k)(3t-k) + 3 &\\ge 0 \\\\ 3t^2 - 4kt + k^2 + 3 &\\ge 0 \\end{aligned}$ 이 이차부등식이 모든 실수 $t$에 대하여 성립해야 하므로 판별식 $D$에 대하여 $\\begin{aligned} \\frac{D}{4} = (-2k)^2 - 3(k^2+3) &\\le 0 \\\\ 4k^2 - 3k^2 - 9 &\\le 0 \\\\ k^2 - 9 &\\le 0 \\implies -3 \\le k \\le 3 \\end{aligned}$ 따라서 $-3 \\le \\log_2 a \\le 3$이므로 $\\dfrac{1}{8} \\le a \\le 8$이다. 그러므로 $a$의 최솟값 $m = \\dfrac{1}{8}$이고 정답은 ⑤이다.",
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
    "difficultyReason": "로그부등식의 치환과 절대부등식 판별식 조건을 결합하는 표준 심화 문항이다.",
    "level": "중",
    "primaryMethod": "$t=\\log_2 x$ 치환으로 모든 실수 $t$에 대한 이차부등식으로 바꾼 뒤 판별식 $D\\le 0$으로 $a$의 범위를 구한다.",
    "decisiveStep": "$3t^2-4kt+k^2+3\\ge 0$의 판별식 $k^2-9\\le 0$에서 $\\log_2 a\\ge -3$을 얻는다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그부등식",
      "l4": "치환"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-092은 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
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
            "quote": "양의 실수 a의 최솟값"
          }
        ],
        "method": [
          {
            "term": "치환",
            "src": "solution",
            "quote": "t=\\log_2 x"
          },
          {
            "term": "판별식",
            "src": "solution",
            "quote": "\\frac{D}{4}=k^2-9\\le 0"
          }
        ],
        "given": [
          {
            "term": "로그부등식",
            "src": "stem",
            "quote": "\\left(\\log_2\\dfrac{x}{a}\\right)\\left(\\log_2\\dfrac{x^3}{a}\\right)+3\\ge 0"
          }
        ],
        "condition": [
          {
            "term": "양수",
            "src": "stem",
            "quote": "모든 양의 실수 x"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/26_금당고_1학기_중간_고2_대수_유사3/q15-solution.svg",
    "solutionImageAlt": "경계 k=−3의 이차식은 x축에 접하지만, 더 작은 예 k=−4의 이차식은 음수가 되는 부분이 있다. 변수 t는 가로축에서 모든 실수 값을 갖는다.",
    "solutionImageCaption": "경계 k=−3의 이차식은 x축에 접하지만, 더 작은 예 k=−4의 이차식은 음수가 되는 부분이 있다. 변수 t는 가로축에서 모든 실수 값을 갖는다."
  },
  {
    "id": 16,
    "sourceQid": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "questionType": "객관식",
    "score": 5.2,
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
    "content": "좌표평면에서 곡선 $y=\\sqrt{x}\\ (x>0)$ 위의 점 $P$에 대하여 동경 $OP$가 나타내는 각의 크기를 $\\theta$라 하자. $4\\cos^2\\theta-\\sin^2\\theta=3$일 때, 점 $P$의 $y$좌표의 값은? (단, $O$는 원점이고, $x$축의 양의 방향을 시초선으로 한다.)",
    "choices": [
      "$\\dfrac{1}{2}$",
      "$1$",
      "$2$",
      "$4$",
      "$8$"
    ],
    "answer": "③",
    "solution": "$\\sin^2\\theta = 1 - \\cos^2\\theta$를 $4\\cos^2\\theta - \\sin^2\\theta = 3$에 대입하면 $\\begin{aligned} 4\\cos^2\\theta - (1 - \\cos^2\\theta) &= 3 \\\\ 5\\cos^2\\theta &= 4 \\implies \\cos^2\\theta = \\frac{4}{5} \\end{aligned}$ 따라서 $\\sin^2\\theta = 1 - \\dfrac{4}{5} = \\dfrac{1}{5}$이고, $\\tan^2\\theta = \\dfrac{\\sin^2\\theta}{\\cos^2\\theta} = \\dfrac{1}{4}$이다. 점 $P(x, \\sqrt{x})$가 제1사분면($x>0, y>0$) 위에 있으므로 $\\tan\\theta > 0$이고 $\\tan\\theta = \\frac{1}{2}$ 한편 동경 $OP$의 기울기는 $\\tan\\theta = \\dfrac{y}{x} = \\dfrac{\\sqrt{x}}{x} = \\dfrac{1}{\\sqrt{x}}$이므로 $\\frac{1}{\\sqrt{x}} = \\frac{1}{2} \\implies \\sqrt{x} = 2$ 즉 점 $P$의 $y$좌표는 $\\sqrt{x} = 2$이므로 정답은 ③이다.",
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
    "difficultyReason": "삼각함수 관계식에서 $\\tan\\theta$를 도출하고 무리함수 위 점의 좌표와 연결하는 문항이다.",
    "level": "중",
    "primaryMethod": "삼각함수의 상호관계로 $\\tan\\theta=\\frac12$을 구한 뒤 곡선 위 점 $P(x,\\sqrt{x})$의 동경 기울기 $\\frac{\\sqrt{x}}{x}$와 같음을 이용한다.",
    "decisiveStep": "$\\tan\\theta=\\frac{1}{2}$과 $\\tan\\theta=\\frac{\\sqrt{x}}{x}=\\frac{1}{\\sqrt{x}}$를 연결해 $y=\\sqrt{x}=2$를 구한다.",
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
            "term": "좌표",
            "src": "stem",
            "quote": "점 P의 y좌표의 값은?"
          }
        ],
        "method": [
          {
            "term": "삼각함수의상호관계",
            "src": "solution",
            "quote": "\\sin^2\\theta=1-\\cos^2\\theta"
          },
          {
            "term": "기울기",
            "src": "solution",
            "quote": "\\tan\\theta=\\frac{\\sqrt{x}}{x}"
          }
        ],
        "given": [
          {
            "term": "무리함수",
            "src": "stem",
            "quote": "y=\\sqrt{x}"
          },
          {
            "term": "방정식",
            "src": "stem",
            "quote": "4\\cos^2\\theta-\\sin^2\\theta=3"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "x>0"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/26_금당고_1학기_중간_고2_대수_유사3/q16-solution.svg",
    "solutionImageAlt": "동경 OP의 기울기는 1/2이다. 원점을 지나는 직선 y=x/2와 y=√x의 양의 x 쪽 교점은 (4,2)이다.",
    "solutionImageCaption": "동경 OP의 기울기는 1/2이다. 원점을 지나는 직선 y=x/2와 y=√x의 양의 x 쪽 교점은 (4,2)이다."
  },
  {
    "id": 17,
    "sourceQid": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "questionType": "객관식",
    "score": 5.5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONDITION",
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
    "content": "$2$ 이상의 자연수 $m$에 대하여 집합 $A_m$을 $A_m=\\{x\\mid 0<x\\le 150\\text{이고 }\\log_m x\\text{는 자연수}\\}$라 할 때, 다음 중 옳은 것만을 있는 대로 고른 것은? [보기] ㄱ. $n(A_3)=4$ ㄴ. $2$ 이상의 자연수 $p$가 $2$의 배수이면 $n(A_p)$도 $2$의 배수이다. ㄷ. $n(A_m)=2$를 만족시키는 모든 자연수 $m$의 개수는 $7$개다.",
    "choices": [
      "ㄱ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "②",
    "solution": "$\\log_m x=k$ ($k$는 자연수)이면 $x=m^k$이다.\n$m>150$이면 $A_m$은 공집합이다.\n$2\\le m\\le150$일 때는 $m,m^2,\\ldots$ 중 150 이하의 거듭제곱만 센다.\nㄱ. $3^4=81\\le150<3^5=243$이므로 $n(A_3)=4$이다. (참)\nㄴ. 짝수 $p=2$에서 $2^7=128\\le150<2^8=256$이므로 $n(A_2)=7$이다. (거짓)\nㄷ. $n(A_m)=2$일 조건은 $m^2\\le150<m^3$이다.\n$5^3=125\\le150<6^3=216$, $12^2=144\\le150<13^2=169$이다.\n따라서 $m=6,7,8,9,10,11,12$의 7개이다. (참)\n옳은 것은 ㄱ, ㄷ이므로 정답은 ②이다.",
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
    "difficultyReason": "로그의 자연수 조건을 $m^k\\le 150$ 부등식으로 번역해 반례와 개수를 모두 검증해야 하는 문항이다.",
    "level": "상",
    "primaryMethod": "집합 $A_m$의 원소가 $m^k\\le 150$을 만족하는 자연수 거듭제곱임을 파악해 ㄱ, ㄴ, ㄷ을 판별한다.",
    "decisiveStep": "ㄷ에서 $n(A_m)=2 \\iff m^2\\le 150<m^3$ 부등식으로 $6\\le m\\le 12$인 $7$개를 정확히 찾는다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 뜻",
      "l4": "로그와 지수 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-073은 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "보기(ㄱㄴㄷ) 판정",
      "slots": {
        "goal": [
          {
            "term": "판정",
            "src": "stem",
            "quote": "옳은 것만을 있는 대로 고른 것은?"
          },
          {
            "term": "개수",
            "src": "stem",
            "quote": "원소의 개수"
          }
        ],
        "method": [
          {
            "term": "부등식",
            "src": "solution",
            "quote": "m^2\\le 150<m^3"
          },
          {
            "term": "반례",
            "src": "solution",
            "quote": "p=2일 때 n(A_2)=7"
          }
        ],
        "given": [
          {
            "term": "집합",
            "src": "stem",
            "quote": "A_m=\\{x\\mid 0<x\\le 150\\text{이고 }\\log_m x\\text{는 자연수}\\}"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "2 이상의 자연수 m"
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
    "score": 5.5,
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
    "content": "서로 다른 두 함수 $f(x)=\\log_3(2x-6)$, $g(x)=-\\log_a(bx+c)$와 직선 $l$이 다음 조건을 만족시킬 때, $abc$의 값은? (단, $a, b, c$는 상수이다.) (가) 두 곡선 $y=f(x)$, $y=g(x)$의 점근선은 모두 직선 $l$이다. (나) 실수 $t$에 대하여 직선 $y=t$가 두 곡선 $y=f(x)$, $y=g(x)$ 및 직선 $l$과 만나는 점을 각각 $P, Q, R$라 하면 모든 실수 $t$에 대하여 $\\overline{PR}=\\overline{QR}$이다.",
    "choices": [
      "$-12$",
      "$-9$",
      "$-8$",
      "$-6$",
      "$-4$"
    ],
    "answer": "⑤",
    "solution": "조건 (가)에서 $f(x)=\\log_3(2x-6)$의 점근선은 $2x-6=0$, 즉 $x=3$이므로 직선 $l$은 $x=3$이다. $g(x)=-\\log_a(bx+c)$의 점근선도 $x=3$이므로 $3b+c=0 \\implies c=-3b$이다. 직선 $y=t$와 $y=f(x)$의 교점 $P$의 $x$좌표는 $2x_P - 6 = 3^t \\implies x_P = 3 + \\frac{1}{2}\\cdot 3^t$ 이므로 $\\overline{PR} = x_P - 3 = \\dfrac{1}{2}\\cdot 3^t > 0$이다. 조건 (나)에서 모든 실수 $t$에 대하여 $\\overline{PR}=\\overline{QR}$이고 $f(x)$와 $g(x)$는 서로 다른 함수이므로 점 $Q$는 직선 $x=3$의 왼쪽에 있어야 한다. 즉 $x_Q = 3 - \\dfrac{1}{2}\\cdot 3^t$이다. 이를 $g(x_Q)=t$에 대입하면 $\\begin{aligned} -\\log_a(bx_Q - 3b) &= t \\\\ b(x_Q - 3) &= a^{-t} \\\\ b\\left(-\\frac{1}{2}\\cdot 3^t\\right) &= \\left(\\frac{1}{a}\\right)^t \\end{aligned}$ 이 등식이 모든 실수 $t$에 대하여 성립하므로 $-\\frac{b}{2} = 1 \\implies b = -2, \\qquad \\frac{1}{a} = 3 \\implies a = \\frac{1}{3}$ $c = -3b = 6$이므로 $abc = \\dfrac{1}{3}\\times(-2)\\times 6 = -4$이다. 따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 로그함수의 공통 점근선과 수평선 교점 대칭 조건으로 미정계수를 구하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "두 로그곡선 f(x)=log_3(2x-6), g(x)=-log_a(bx+c)와 공통 점근선 x=3, 수평선 y=t 교점 P, Q, R 작도 지원",
      "spec": "세로 점근선 x=3을 기준으로 오른쪽에 증가 로그곡선 y=f(x), 왼쪽에 대칭 로그곡선 y=g(x)를 그리고 수평선 y=t와의 교점 P, Q, R 및 PR=QR을 표시한다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점근선 일치와 수평선 교점의 대칭 거리 조건을 모든 실수 $t$에 대한 지수 항등식으로 연결하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "두 로그함수의 공통 점근선 $x=3$과 $y=t$ 위에서의 대칭 거리 조건을 지수 항등식으로 풀어 $a, b, c$를 결정한다.",
    "decisiveStep": "$f\\neq g$이므로 $x_Q=3-\\frac12\\cdot 3^t$임을 잡고 $-\\frac{b}{2}\\cdot 3^t=(a^{-1})^t$ 계수 비교로 $a, b$를 구한다.",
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
      "format": "단일 정답",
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
            "term": "점근선",
            "src": "solution",
            "quote": "x=3"
          },
          {
            "term": "대칭성",
            "src": "solution",
            "quote": "x_Q=3-\\frac12\\cdot 3^t"
          },
          {
            "term": "항등식",
            "src": "solution",
            "quote": "-\\frac{b}{2}\\cdot 3^t=a^{-t}"
          }
        ],
        "given": [
          {
            "term": "로그함수",
            "src": "stem",
            "quote": "f(x)=\\log_3(2x-6)"
          },
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 y=t"
          }
        ],
        "condition": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "a, b, c는 상수"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/26_금당고_1학기_중간_고2_대수_유사3/q18-solution.svg",
    "solutionImageAlt": "공통 점근선 x=3 양쪽의 로그곡선을 그렸다. 예를 들어 t=1에서 수평선의 P와 Q는 R을 가운데 두고 같은 거리만큼 떨어져 있다.",
    "solutionImageCaption": "공통 점근선 x=3 양쪽의 로그곡선을 그렸다. 예를 들어 t=1에서 수평선의 P와 Q는 R을 가운데 두고 같은 거리만큼 떨어져 있다."
  },
  {
    "id": 19,
    "sourceQid": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "questionType": "객관식",
    "score": 5.8,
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
    "content": "함수 $f(x)=|x-k|-2$ ($k$는 실수)와 양의 실수 $a$ ($a\\ne 1$)에 대하여 함수 $g(x)$를 $g(x)=\\begin{cases}a^{-f(x)}&(f(x)<0)\\\\ a^{f(x)}&(f(x)\\ge 0)\\end{cases}$ 이라 하자. 함수 $y=g(x)$의 그래프와 직선 $y=25$의 교점의 개수가 $3$이고 $g(2)=25$일 때, 모든 $k$의 값의 합은?",
    "choices": [
      "$6$",
      "$4$",
      "$2$",
      "$0$",
      "$-2$"
    ],
    "answer": "①",
    "solution": "$g(x) = a^{|f(x)|}$이다. (i) $0<a<1$일 때: $|f(x)|\\ge 0$이므로 모든 실수 $x$에 대하여 $g(x)\\le a^0=1<25$가 되어 $y=25$와 교점이 없다. (ii) $a>1$일 때: $f(x)=|x-k|-2\\ge -2$이므로\n\n\n* $|x-k|>2$ ($f(x)>0$)이면 $g(x)=a^{|x-k|-2}$은 $x$가 $k\\pm 2$에서 멀어질수록 증가한다.\n* $|x-k|\\le 2$ ($f(x)\\le 0$)이면 $|f(x)|=2-|x-k|$는 $x=k$에서 최댓값 $2$를 가지므로 $g(x)$는 $x=k$에서 극댓값 $a^2$을 가진다. 직선 $y=25$와의 교점의 개수가 $3$이 되려면 극댓값이 $25$이어야 하므로 $a^2 = 25 \\implies a = 5 \\quad (\\because a>1)$ 이때 $g(x)=25 \\iff |f(x)|=2 \\iff ||x-k|-2|=2$이므로\n* $|x-k|-2 = -2 \\implies x = k$\n* $|x-k|-2 = 2 \\implies |x-k| = 4 \\implies x = k-4$ 또는 $x = k+4$ $g(2)=25$이므로 $2$는 $\\{k, k-4, k+4\\}$ 중 하나이다. $k=2$ 또는 $k=6$ 또는 $k=-2$ 따라서 모든 $k$의 값의 합은 $2 + 6 + (-2) = 6$이므로 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "합성 지수함수와 수평선 y=25의 교점 개수로 상수 k의 합을 구하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "좌우 대칭 지수형 그래프 y=a^{||x-k|-2|}와 수평선 y=25의 3개 교점 작도 지원",
      "spec": "x=k에서 극댓값 a^2=25를 갖고 x=k±2에서 최솟값 1을 찍은 뒤 양옆으로 발산하는 대칭 곡선 y=g(x)와 수평선 y=25가 세 점 (k-4,25), (k,25), (k+4,25)에서 만나는 모습을 표시한다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값 합성 지수함수의 그래프 개형을 밑의 범위별로 분류하고 교점 $3$개 조건으로 $a$와 $k$를 결정하는 킬러급 문항이다.",
    "level": "상",
    "primaryMethod": "$g(x)=a^{|f(x)|}$의 그래프 개형에서 $a>1$일 때 $x=k$의 극댓값 $a^2=25$를 구하고, 교점 $3$개의 $x$좌표가 $2$가 되는 $k$를 모두 합산한다.",
    "decisiveStep": "교점 $3$개 조건에서 극댓값 $a^2=25$($a=5$)를 확정하고 $||x-k|-2|=2$의 세 근을 구한다.",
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
            "term": "합",
            "src": "stem",
            "quote": "모든 k의 값의 합은?"
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "0<a<1과 a>1"
          },
          {
            "term": "극값",
            "src": "solution",
            "quote": "g(k)=a^2=25"
          },
          {
            "term": "절댓값",
            "src": "solution",
            "quote": "||x-k|-2|=2"
          }
        ],
        "given": [
          {
            "term": "함수",
            "src": "stem",
            "quote": "f(x)=|x-k|-2"
          },
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 y=25"
          }
        ],
        "condition": [
          {
            "term": "양수",
            "src": "stem",
            "quote": "양의 실수 a (a\\ne 1)"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/26_금당고_1학기_중간_고2_대수_유사3/q19-solution.svg",
    "solutionImageAlt": "a=5 및 가능한 k 중 하나인 k=2에서, 수평선 y=25가 가운데 극대점 (2,25)와 양쪽 바깥 가지 (−2,25), (6,25)를 지난다.",
    "solutionImageCaption": "a=5 및 가능한 k 중 하나인 k=2에서, 수평선 y=25가 가운데 극대점 (2,25)와 양쪽 바깥 가지 (−2,25), (6,25)를 지난다."
  },
  {
    "id": 20,
    "sourceQid": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "questionType": "서답형",
    "score": 8,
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
    "content": "$60$ 이하의 두 자연수 $a, b$에 대하여 $\\dfrac{1}{\\log_{a+1}12}+\\dfrac{2}{\\log_{b+1}144}$의 값이 자연수가 되도록 하는 $a, b$의 모든 순서쌍 $(a, b)$의 개수를 구하는 과정을 서술하시오.",
    "choices": [],
    "answer": "19",
    "solution": "밑의 변환 공식에 의하여 $\\begin{aligned} \\frac{1}{\\log_{a+1}12} + \\frac{2}{\\log_{b+1}144} &= \\log_{12}(a+1) + 2\\log_{144}(b+1) \\\\ &= \\log_{12}(a+1) + 2\\cdot\\frac{1}{2}\\log_{12}(b+1) \\\\ &= \\log_{12}\\bigl((a+1)(b+1)\\bigr) \\end{aligned}$ $1\\le a\\le 60$, $1\\le b\\le 60$이므로 $2\\le a+1\\le 61$, $2\\le b+1\\le 61$이고 $4 \\le (a+1)(b+1) \\le 3721$ $\\log_{12}\\bigl((a+1)(b+1)\\bigr) = k$ ($k$는 자연수)라 하면 $(a+1)(b+1) = 12^k$이다. $4 \\le 12^k \\le 3721$을 만족시키는 자연수 $k$는 $12^1=12$, $12^2=144$, $12^3=1728$ ($12^4=20736>3721$)의 세 경우이다. $\\begin{aligned} \\text{(i) } (a+1)(b+1)=12 &: 12\\text{의 약수 중 } 2\\le d\\le 61\\implies (2,6),(3,4),(4,3),(6,2)\\text{ 의 } 4\\text{개} \\\\ \\text{(ii) } (a+1)(b+1)=144 &: 144=2^4\\times 3^2\\text{의 약수 } 15\\text{개 중 } 1, 144, 2, 72\\text{ (}4\\text{개) 제외}\\implies 15-4=11\\text{개} \\\\ \\text{(iii) } (a+1)(b+1)=1728 &: 1728=2^6\\times 3^3\\text{에서 } 2\\le a+1, b+1\\le 61\\implies (32,54),(36,48),(48,36),(54,32)\\text{ 의 } 4\\text{개} \\end{aligned}$ 따라서 모든 순서쌍 $(a, b)$의 개수는 $4 + 11 + 4 = 19$이다.",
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
    "difficultyReason": "밑변환 후 범위 제한이 걸린 두 수의 곱의 순서쌍 개수를 세 가지 거듭제곱에 대해 빠짐없이 세어야 하는 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "밑변환 공식으로 식을 $\\log_{12}(a+1)(b+1)$로 정리한 뒤 $12, 144, 1728$의 약수 중 $[2,61]$ 범위에 들어오는 순서쌍을 센다.",
    "decisiveStep": "$2\\le a+1, b+1\\le 61$ 범위 제한으로 $12^k$의 약수 중 범위를 벗어나는 쌍을 정확히 제외한다.",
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
      "format": "서술",
      "slots": {
        "goal": [
          {
            "term": "개수",
            "src": "stem",
            "quote": "모든 순서쌍 (a,b)의 개수를 구하는"
          },
          {
            "term": "순서쌍",
            "src": "stem",
            "quote": "순서쌍 (a,b)"
          }
        ],
        "method": [
          {
            "term": "밑변환",
            "src": "solution",
            "quote": "\\log_{12}(a+1)(b+1)"
          },
          {
            "term": "약수",
            "src": "solution",
            "quote": "12, 144, 1728의 약수"
          },
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "k=1, 2, 3"
          }
        ],
        "given": [
          {
            "term": "로그",
            "src": "stem",
            "quote": "\\dfrac{1}{\\log_{a+1}12}+\\dfrac{2}{\\log_{b+1}144}"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "60 이하의 두 자연수 a, b"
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
    "score": 12,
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
    "content": "자연수 $k$에 대하여 두 함수 $f(x)=2^x$, $g(x)=4\\times 4^x+\\left(\\dfrac{1}{2}\\right)^k$이 있다. 실수 $t$에 대하여 직선 $x=t$가 두 곡선 $y=f(x)$, $y=g(x)$와 만나는 점을 각각 $A, B$라 하자. 두 점 $A, B$ 사이의 거리가 $\\dfrac{5}{64}$이 되도록 하는 실수 $t$의 개수가 $2$이고 이 두 실수의 합을 $p$라 할 때, $k+\\left(\\dfrac{1}{2}\\right)^p$의 값을 구하는 과정을 서술하시오.",
    "choices": [],
    "answer": "$\\dfrac{265}{3}$",
    "solution": "$u = 2^t > 0$이라 두면 두 점 $A, B$ 사이의 거리는 $\\overline{AB} = |g(t)-f(t)| = \\left|4u^2 - u + \\left(\\frac{1}{2}\\right)^k\\right| = \\frac{5}{64}$ $h(u) = 4u^2 - u + \\left(\\dfrac{1}{2}\\right)^k = 4\\left(u-\\dfrac{1}{8}\\right)^2 - \\dfrac{1}{16} + \\left(\\dfrac{1}{2}\\right)^k$ ($u>0$)이라 하면 $h(u)$는 $u=\\dfrac{1}{8}$에서 최솟값 $\\left(\\dfrac{1}{2}\\right)^k - \\dfrac{1}{16}$을 갖고 $h(0)=\\left(\\dfrac{1}{2}\\right)^k$이다. $\\begin{aligned} \\text{(i) } k\\le 2\\text{일 때: } & \\left(\\frac{1}{2}\\right)^k - \\frac{1}{16} \\ge \\frac{1}{4}-\\frac{1}{16} = \\frac{3}{16} > \\frac{5}{64} \\implies \\text{교점 } 0\\text{개} \\\\ \\text{(ii) } k=3\\text{일 때: } & \\left(\\frac{1}{2}\\right)^3 = \\frac{8}{64},\\quad \\text{최솟값 } \\frac{8}{64}-\\frac{4}{64}=\\frac{4}{64} < \\frac{5}{64} \\\\ & h(u)=\\frac{5}{64}\\text{의 두 근이 모두 양수이고, } h(u)=-\\frac{5}{64}\\text{는 해가 없으므로 교점 } 2\\text{개 (성립)} \\\\ \\text{(iii) } k\\ge 4\\text{일 때: } & h(0)=\\left(\\frac{1}{2}\\right)^k \\le \\frac{4}{64} < \\frac{5}{64}\\text{이므로 } h(u)=\\frac{5}{64}\\text{는 양근 } 1\\text{개,} \\\\ & \\text{최솟값 } \\left(\\frac{1}{2}\\right)^k - \\frac{4}{64} > -\\frac{5}{64}\\text{이므로 } h(u)=-\\frac{5}{64}\\text{는 해가 없어 총 } 1\\text{개} \\end{aligned}$ 따라서 $k=3$이고, $4u^2 - u + \\dfrac{1}{8} = \\dfrac{5}{64}$, 즉 $4u^2 - u + \\dfrac{3}{64} = 0$의 두 양근을 $u_1=2^{t_1}$, $u_2=2^{t_2}$라 하면 근과 계수의 관계에 의하여 $u_1 u_2 = 2^{t_1+t_2} = 2^p = \\frac{3/64}{4} = \\frac{3}{256}$ 이므로 $\\left(\\dfrac{1}{2}\\right)^p = 2^{-p} = \\dfrac{256}{3}$이다. 그러므로 구하는 값은 $k + \\left(\\frac{1}{2}\\right)^p = 3 + \\frac{256}{3} = \\frac{265}{3}$ 이다.",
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
    "difficultyReason": "지수 치환 후 $u>0$ 제한에서의 절댓값 이차방정식 실근 개수를 $k$에 따라 분류해 $k$를 확정하고 근과 계수의 관계로 마무리하는 최고난도 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "$u=2^t>0$ 치환 후 이차함수 $h(u)=4u^2-u+(\\frac12)^k$의 최솟값과 $y$절편을 $\\pm\\frac{5}{64}$와 비교해 유일한 $k=3$을 구하고 근과 계수의 관계로 $2^p$를 구한다.",
    "decisiveStep": "$k=3$일 때만 $h(0)>\\frac{5}{64}>\\min h(u)>-\\frac{5}{64}$가 되어 양근이 정확히 $2$개임을 판별한다.",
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
      "format": "서술",
      "slots": {
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "k+\\left(\\dfrac{1}{2}\\right)^p의 값을 구하는"
          }
        ],
        "method": [
          {
            "term": "치환",
            "src": "solution",
            "quote": "u=2^t>0"
          },
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "k\\le 2, k=3, k\\ge 4"
          },
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "u_1u_2=\\frac{3}{256}"
          }
        ],
        "given": [
          {
            "term": "지수함수",
            "src": "stem",
            "quote": "f(x)=2^x"
          },
          {
            "term": "직선",
            "src": "stem",
            "quote": "x=t"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "자연수 k"
          },
          {
            "term": "양수",
            "src": "stem",
            "quote": "u=2^t>0"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/26_금당고_1학기_중간_고2_대수_유사3/q21-solution.svg",
    "solutionImageAlt": "k=3,4인 예에서 양의 부분만 그린 두 포물선을 높이 5 및 −5와 대조한다.",
    "solutionImageCaption": "가로축 v=8u, 세로축 w=64h(u)로 바꾸었다. k=3일 때 w=5는 v>0에서 두 점을 만나고, k=4의 예는 한 점만 만난다. 두 경우 모두 w=−5에 도달하지 않는다."
  }
];
