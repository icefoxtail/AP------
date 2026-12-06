window.examTitle = "26_강남여고_1학기_중간_고2_대수_유사3";
window.examDisplayTitle = "26_강남여고_1학기_중간_고2_대수_유사2";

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
    "content": "실수 범위에서 다음 중 옳은 것은?",
    "choices": [
      "$\\sqrt[3]{-64}=4$",
      "$\\sqrt[5]{-243}=-3$",
      "$\\sqrt[4]{625}=\\pm 5$",
      "$\\sqrt{(-7)^2}=-7$",
      "$\\sqrt[6]{729}=-3$"
    ],
    "answer": "②",
    "solution": "$\\begin{aligned} \\text{① } \\sqrt[3]{-64} &= \\sqrt[3]{(-4)^3} = -4 \\neq 4 \\\\ \\text{② } \\sqrt[5]{-243} &= \\sqrt[5]{(-3)^5} = -3 \\quad (\\text{참}) \\\\ \\text{③ } \\sqrt[4]{625} &= \\sqrt[4]{5^4} = 5 \\neq \\pm 5 \\\\ \\text{④ } \\sqrt{(-7)^2} &= |-7| = 7 \\neq -7 \\\\ \\text{⑤ } \\sqrt[6]{729} &= \\sqrt[6]{3^6} = 3 \\neq -3 \\end{aligned}$ 따라서 옳은 것은 ②이다.",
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
    "difficultyReason": "거듭제곱근의 정의와 부호 판별을 한 단계로 바로 적용하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "홀수 제곱근과 짝수 제곱근의 실수 부호 및 $\\sqrt[n]{a^n}$의 절댓값 성질로 각 보기의 참·거짓을 판별한다.",
    "decisiveStep": "$n$이 짝수일 때 $\\sqrt[n]{a^n}=|a|\\ge 0$이고 $n$이 홀수일 때 $\\sqrt[n]{a^n}=a$임을 구분한다.",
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
      "format": "옳은 것 고르기",
      "slots": {
        "goal": [
          {
            "term": "판정",
            "src": "stem",
            "quote": "다음 중 옳은 것은?"
          }
        ],
        "method": [
          {
            "term": "거듭제곱근",
            "src": "solution",
            "quote": "\\sqrt[5]{(-3)^5}=-3"
          },
          {
            "term": "절댓값",
            "src": "solution",
            "quote": "\\sqrt{(-7)^2}=|-7|"
          }
        ],
        "given": [
          {
            "term": "거듭제곱근",
            "src": "stem",
            "quote": "\\sqrt[5]{-243}"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 범위에서"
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
    "category": "지수",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "다음 중 옳지 않은 것은?",
    "choices": [
      "$\\left(\\dfrac{3}{5}\\right)^0=1$",
      "$(-5)^{-2}=\\dfrac{1}{25}$",
      "$(2\\times 7)^{-2}=\\dfrac{1}{196}$",
      "$(2\\times 9)^{\\frac{1}{3}}\\div 3^{\\frac{1}{3}}=2$",
      "$\\sqrt[3]{216}+25^{\\frac{1}{2}}=11$"
    ],
    "answer": "④",
    "solution": "$\\begin{aligned} \\text{① } \\left(\\frac{3}{5}\\right)^0 &= 1 \\quad (\\text{참}) \\\\ \\text{② } (-5)^{-2} &= \\frac{1}{(-5)^2} = \\frac{1}{25} \\quad (\\text{참}) \\\\ \\text{③ } (2\\times 7)^{-2} &= \\frac{1}{14^2} = \\frac{1}{196} \\quad (\\text{참}) \\\\ \\text{④ } (2\\times 9)^{\\frac{1}{3}}\\div 3^{\\frac{1}{3}} &= \\left(\\frac{18}{3}\\right)^{\\frac{1}{3}} = 6^{\\frac{1}{3}} \\neq 2 \\quad (\\text{거짓}) \\\\ \\text{⑤ } \\sqrt[3]{216}+25^{\\frac{1}{2}} &= \\sqrt[3]{6^3}+(5^2)^{\\frac{1}{2}} = 6+5 = 11 \\quad (\\text{참}) \\end{aligned}$ 따라서 옳지 않은 것은 ④이다.",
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
    "difficultyReason": "기본 지수법칙의 정의를 직접 확인하는 1단계 계산 문항이다.",
    "level": "하",
    "primaryMethod": "0지수, 음의 정수 지수, 유리수 지수의 지수법칙을 각 선택지에 적용하여 등식의 성립 여부를 확인한다.",
    "decisiveStep": "④에서 $(2\\times 9)^{\\frac13}\\div 3^{\\frac13}=6^{\\frac13}$임을 계산해 $2$와 다름을 확인한다.",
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
      "format": "옳지 않은 것 고르기",
      "slots": {
        "goal": [
          {
            "term": "판정",
            "src": "stem",
            "quote": "다음 중 옳지 않은 것은?"
          }
        ],
        "method": [
          {
            "term": "지수법칙",
            "src": "solution",
            "quote": "\\left(\\frac{18}{3}\\right)^{\\frac13}"
          },
          {
            "term": "거듭제곱근",
            "src": "solution",
            "quote": "\\sqrt[3]{216}"
          }
        ],
        "given": [
          {
            "term": "지수",
            "src": "stem",
            "quote": "\\left(\\dfrac{3}{5}\\right)^0"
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
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_LOG",
    "category": "로그",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "$\\log_a 81=4$, $\\log_{\\frac{1}{3}}27=b$일 때, $a^b$의 값은?",
    "choices": [
      "$-27$",
      "$-\\dfrac{1}{27}$",
      "$1$",
      "$\\dfrac{1}{27}$",
      "$27$"
    ],
    "answer": "④",
    "solution": "로그의 밑 조건에 의하여 $a>0$, $a\\neq 1$이므로 $\\begin{aligned} \\log_a 81 &= 4 \\implies a^4 = 81 = 3^4 \\implies a = 3 \\\\ \\log_{\\frac{1}{3}}27 &= b \\implies \\left(\\frac{1}{3}\\right)^b = 27 \\implies 3^{-b} = 3^3 \\implies b = -3 \\\\ a^b &= 3^{-3} = \\frac{1}{27} \\end{aligned}$ 따라서 $a^b = \\dfrac{1}{27}$이므로 정답은 ④이다.",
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
    "difficultyReason": "로그와 지수의 관계 정의를 두 번 적용하여 값을 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "로그의 정의 $\\log_a N=x \\iff a^x=N$으로 밑 $a=3$과 지수 $b=-3$을 각각 구한 뒤 $a^b$을 계산한다.",
    "decisiveStep": "로그의 밑 조건 $a>0, a\\neq 1$에서 $a=3$을 확정하고 $3^{-b}=3^3$에서 $b=-3$을 얻는다.",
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
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "a^b의 값은?"
          }
        ],
        "method": [
          {
            "term": "로그",
            "src": "solution",
            "quote": "\\log_a 81=4"
          },
          {
            "term": "지수",
            "src": "solution",
            "quote": "a^4=81"
          }
        ],
        "given": [
          {
            "term": "로그",
            "src": "stem",
            "quote": "\\log_a 81=4"
          }
        ],
        "condition": [
          {
            "term": "밑",
            "src": "stem",
            "quote": "\\log_a 81"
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
    "score": 3,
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
    "content": "다음 중 각을 나타내는 동경이 제3사분면에 존재하는 것은?",
    "choices": [
      "$\\dfrac{17\\pi}{3}$",
      "$-\\dfrac{17\\pi}{6}$",
      "$\\dfrac{29\\pi}{6}$",
      "$-\\dfrac{13\\pi}{4}$",
      "$\\dfrac{49\\pi}{12}$"
    ],
    "answer": "②",
    "solution": "각각을 $2n\\pi+\\alpha$ ($n$은 정수, $0\\le\\alpha<2\\pi$) 꼴로 나타내면 $\\begin{aligned} \\text{① } \\frac{17\\pi}{3} &= 4\\pi + \\frac{5\\pi}{3} \\quad (\\text{제4사분면}) \\\\ \\text{② } -\\frac{17\\pi}{6} &= -4\\pi + \\frac{7\\pi}{6} \\quad \\left(\\pi < \\frac{7\\pi}{6} < \\frac{3\\pi}{2},\\text{ 제3사분면}\\right) \\\\ \\text{③ } \\frac{29\\pi}{6} &= 4\\pi + \\frac{5\\pi}{6} \\quad (\\text{제2사분면}) \\\\ \\text{④ } -\\frac{13\\pi}{4} &= -4\\pi + \\frac{3\\pi}{4} \\quad (\\text{제2사분면}) \\\\ \\text{⑤ } \\frac{49\\pi}{12} &= 4\\pi + \\frac{\\pi}{12} \\quad (\\text{제1사분면}) \\end{aligned}$ 따라서 제3사분면에 존재하는 것은 ②이다.",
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
    "difficultyReason": "일반각의 표현으로 각 사분면의 범위를 확인하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "각 선택지의 호도법 각을 $2n\\pi+\\alpha$ ($0\\le\\alpha<2\\pi$) 꼴로 변환하여 $\\pi<\\alpha<\\frac{3}{2}\\pi$인 각을 찾는다.",
    "decisiveStep": "$-\\frac{17\\pi}{6}=-4\\pi+\\frac{7\\pi}{6}$으로 변형하여 $\\frac{7\\pi}{6}$이 제3사분면 각임을 판별한다.",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "일반각과 호도법",
      "l4": "일반각"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-095는 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "사분면",
            "src": "stem",
            "quote": "제3사분면에 존재하는 것은?"
          },
          {
            "term": "판정",
            "src": "stem",
            "quote": "존재하는 것은?"
          }
        ],
        "method": [
          {
            "term": "일반각",
            "src": "solution",
            "quote": "2n\\pi+\\alpha"
          },
          {
            "term": "호도법",
            "src": "solution",
            "quote": "\\frac{7\\pi}{6}"
          }
        ],
        "given": [
          {
            "term": "각",
            "src": "stem",
            "quote": "-\\dfrac{17\\pi}{6}"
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
    "score": 3,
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
    "content": "원점 $O$와 점 $P(-5,-12)$를 지나는 동경 $OP$가 나타내는 각의 크기를 $\\theta$라고 할 때, $\\tan\\theta\\times(\\sin\\theta-\\cos\\theta)$의 값은?",
    "choices": [
      "$-\\dfrac{204}{65}$",
      "$\\dfrac{60}{13}$",
      "$\\dfrac{84}{65}$",
      "$\\dfrac{204}{65}$",
      "$-\\dfrac{84}{65}$"
    ],
    "answer": "⑤",
    "solution": "점 $P(-5,-12)$에 대하여 $r = \\overline{OP}$이다.\n$r=\\sqrt{(-5)^2+(-12)^2}=13$이다.\n따라서 $\\sin\\theta=-\\dfrac{12}{13}$, $\\cos\\theta=-\\dfrac{5}{13}$이다.\n$\\tan\\theta=\\dfrac{-12}{-5}=\\dfrac{12}{5}$이다.\n$\\tan\\theta\\times(\\sin\\theta-\\cos\\theta)$\n$=\\dfrac{12}{5}\\times\\left(-\\dfrac{12}{13}+\\dfrac{5}{13}\\right)$\n$=\\dfrac{12}{5}\\times\\left(-\\dfrac{7}{13}\\right)=-\\dfrac{84}{65}$\n따라서 정답은 ⑤이다.",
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
    "difficultyReason": "삼각함수의 좌표 정의를 그대로 적용하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "좌표 $(-5,-12)$에서 거리 $r=13$을 구해 $\\sin\\theta, \\cos\\theta, \\tan\\theta$의 정의 값을 대입한다.",
    "decisiveStep": "$\\sin\\theta=-\\frac{12}{13}, \\cos\\theta=-\\frac{5}{13}, \\tan\\theta=\\frac{12}{5}$의 부호를 정확히 구해 식을 계산한다.",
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
            "quote": "\\tan\\theta\\times(\\sin\\theta-\\cos\\theta)의 값은?"
          }
        ],
        "method": [
          {
            "term": "삼각함수",
            "src": "solution",
            "quote": "\\sin\\theta=-\\frac{12}{13}"
          },
          {
            "term": "거리",
            "src": "solution",
            "quote": "r=\\sqrt{(-5)^2+(-12)^2}=13"
          }
        ],
        "given": [
          {
            "term": "좌표",
            "src": "stem",
            "quote": "P(-5,-12)"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/26_강남여고_1학기_중간_고2_대수_유사3/q05-solution.svg",
    "solutionImageAlt": "P는 원점에서 왼쪽으로 5, 아래로 12만큼 떨어져 있고 원점까지 거리는 13이다.",
    "solutionImageCaption": "제3사분면 점의 수평·수직 성분"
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
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_LOG",
    "category": "로그",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "$\\log 3.72=0.5705$일 때, $\\log 37200=a$, $\\log 0.372=b$이다. $a-b$의 값은?",
    "choices": [
      "$5$",
      "$4$",
      "$3$",
      "$-3$",
      "$-5$"
    ],
    "answer": "①",
    "solution": "$\\begin{aligned} a &= \\log 37200 = \\log(3.72\\times 10^4) = 4 + \\log 3.72 = 4.5705 \\\\ b &= \\log 0.372 = \\log(3.72\\times 10^{-1}) = -1 + \\log 3.72 = -1 + 0.5705 \\\\ a - b &= (4 + 0.5705) - (-1 + 0.5705) = 5 \\end{aligned}$ 따라서 정답은 ①이다.",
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
    "difficultyReason": "상용로그의 정수 부분과 소수 부분 성질을 두 수에 적용해 차를 구하는 문항이다.",
    "level": "하",
    "primaryMethod": "상용로그의 진수를 $3.72\\times 10^n$ 꼴로 분해하여 정수 부분의 차로 $a-b$를 구한다.",
    "decisiveStep": "$\\log 37200 = 4+\\log 3.72$와 $\\log 0.372 = -1+\\log 3.72$의 소수 부분이 소거됨을 이용한다.",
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
            "quote": "a-b의 값은?"
          }
        ],
        "method": [
          {
            "term": "상용로그",
            "src": "solution",
            "quote": "\\log(3.72\\times 10^4)"
          },
          {
            "term": "로그",
            "src": "solution",
            "quote": "4+\\log 3.72"
          }
        ],
        "given": [
          {
            "term": "상용로그",
            "src": "stem",
            "quote": "\\log 3.72=0.5705"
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
    "score": 3.5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONDITION",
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
    "content": "다음 중 옳지 않은 것은?",
    "choices": [
      "함수 $y=\\sin x$의 정의역은 실수 전체의 집합이고 주기는 $2\\pi$이다.",
      "함수 $y=\\cos x$의 치역은 $\\{y\\mid -1\\le y\\le 1\\}$이고 그래프는 $y$축에 대하여 대칭이다.",
      "함수 $y=\\tan x$의 정의역은 실수 전체의 집합이고 주기는 $\\pi$이다.",
      "함수 $y=\\sin x$의 그래프는 원점에 대하여 대칭이다.",
      "함수 $y=\\tan x$의 그래프의 점근선은 직선 $x=n\\pi+\\dfrac{\\pi}{2}$ ($n$은 정수)이다."
    ],
    "answer": "③",
    "solution": "$\\begin{aligned} \\text{① } & y=\\sin x \\text{의 정의역은 실수 전체, 주기는 } 2\\pi \\quad (\\text{참}) \\\\ \\text{② } & y=\\cos x \\text{의 치역은 } [-1,1]\\text{, } y\\text{축 대칭} \\quad (\\text{참}) \\\\ \\text{③ } & y=\\tan x \\text{의 정의역은 } x\\neq n\\pi+\\frac{\\pi}{2}\\text{ (}n\\text{은 정수)인 실수 전체의 집합} \\quad (\\text{거짓}) \\\\ \\text{④ } & y=\\sin x \\text{는 기함수이므로 원점 대칭} \\quad (\\text{참}) \\\\ \\text{⑤ } & y=\\tan x \\text{의 점근선은 } x=n\\pi+\\frac{\\pi}{2} \\quad (\\text{참}) \\end{aligned}$ 따라서 옳지 않은 것은 ③이다.",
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
    "difficultyReason": "기본 삼각함수 그래프의 성질을 직접 확인하는 개념 판별 문항이다.",
    "level": "하",
    "primaryMethod": "$\\sin x, \\cos x, \\tan x$의 정의역·치역·주기·대칭성·점근선을 각각 대조하여 거짓인 명제를 찾는다.",
    "decisiveStep": "$y=\\tan x$는 점근선 $x=n\\pi+\\frac{\\pi}{2}$에서 정의되지 않으므로 정의역이 실수 전체가 아님을 판별한다.",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "기본 그래프",
      "l4": "tan"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-104는 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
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
            "quote": "다음 중 옳지 않은 것은?"
          }
        ],
        "method": [
          {
            "term": "정의역",
            "src": "solution",
            "quote": "x\\neq n\\pi+\\frac{\\pi}{2}"
          },
          {
            "term": "점근선",
            "src": "solution",
            "quote": "x=n\\pi+\\frac{\\pi}{2}"
          }
        ],
        "given": [
          {
            "term": "삼각함수",
            "src": "stem",
            "quote": "y=\\tan x"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/26_강남여고_1학기_중간_고2_대수_유사3/q07-solution.svg",
    "solutionImageAlt": "탄젠트의 가지는 x=−π/2, π/2에서 끊어진다. 이 값들은 정의역에 포함되지 않는다.",
    "solutionImageCaption": "탄젠트가 정의되지 않는 x"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "questionType": "객관식",
    "score": 3.5,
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
    "content": "두 함수 $y=5^x$, $y=25\\times 5^x$의 그래프와 두 직선 $y=1$, $y=5$로 둘러싸인 도형의 넓이는?",
    "choices": [
      "$2$",
      "$4$",
      "$5$",
      "$6$",
      "$8$"
    ],
    "answer": "⑤",
    "solution": "$y = 25\\times 5^x = 5^{x+2}$이므로 함수 $y=5^{x+2}$의 그래프는 $y=5^x$의 그래프를 $x$축의 방향으로 $-2$만큼 평행이동한 것이다. 따라서 직선 $y=1$과 $y=5$ 사이에서 두 곡선 사이의 가로 길이는 항상 $2$로 일정하므로, 둘러싸인 도형의 넓이는 밑변의 길이가 $2$, 높이가 $5-1=4$인 직사각형의 넓이와 같다. $\\begin{aligned} (\\text{넓이}) &= 2 \\times (5 - 1) = 2 \\times 4 = 8 \\end{aligned}$ 따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "평행이동된 두 지수곡선과 두 수평선으로 둘러싸인 도형의 넓이를 구하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "두 지수곡선 y=5^x, y=5^{x+2}와 수평선 y=1, y=5로 둘러싸인 영역 및 가로 길이 2 등적변형 직사각형 작도 지원",
      "spec": "증가하는 두 지수곡선 y=5^x와 x축으로 -2만큼 평행이동된 y=5^{x+2}를 그리고, 직선 y=1과 y=5 사이의 둘러싸인 영역 및 가로 2·세로 4 등적 직사각형을 표시한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동 관계를 식 변형으로 파악한 뒤 등적변형으로 넓이를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$y=25\\times 5^x=5^{x+2}$가 $y=5^x$를 $x$축 방향으로 $-2$만큼 평행이동한 그래프임을 이용해 직사각형 넓이로 환산한다.",
    "decisiveStep": "두 곡선의 가로 간격이 $2$로 일정하므로 넓이를 $2\\times(5-1)$로 구한다.",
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
            "term": "넓이",
            "src": "stem",
            "quote": "둘러싸인 도형의 넓이는?"
          }
        ],
        "method": [
          {
            "term": "평행이동",
            "src": "solution",
            "quote": "y=5^{x+2}"
          },
          {
            "term": "넓이",
            "src": "solution",
            "quote": "2\\times(5-1)=8"
          }
        ],
        "given": [
          {
            "term": "지수함수",
            "src": "stem",
            "quote": "y=5^x"
          },
          {
            "term": "직선",
            "src": "stem",
            "quote": "y=1, y=5"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "",
    "image": "assets/images/26_강남여고_1학기_중간_고2_대수_유사3/q08-problem.svg",
    "imageAlt": "증가하는 두 지수곡선과 높이 1과 5의 두 수평선이 둘러싸는 부분을 칠했다. 가로 길이와 넓이의 값은 표시하지 않았다.",
    "solutionImage": "assets/images/26_강남여고_1학기_중간_고2_대수_유사3/q08-solution.svg",
    "solutionImageAlt": "높이 1에서는 x=−2와 0 사이, 높이 5에서는 x=−1과 1 사이다. 가운데 수평 단면도 길이 2로, 높이 차는 4이다.",
    "solutionImageCaption": "가로 단면의 길이가 항상 2"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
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
    "category": "로그함수",
    "tags": [
      "H22-A-03",
      "H22-A-03-LOGARITHMIC_FUNCTION",
      "H22-A-03-LOGARITHMIC_FUNCTION"
    ],
    "content": "함수 $y=2^x$의 그래프를 직선 $y=x$에 대하여 대칭이동한 후, $x$축의 방향으로 $a$만큼, $y$축의 방향으로 $-4$만큼 평행이동한 그래프는 점 $(19,-1)$을 지나고, 이 그래프의 점근선은 직선 $x=b$이다. $ab$의 값은? (단, $a, b$는 상수이다.)",
    "choices": [
      "$64$",
      "$81$",
      "$100$",
      "$121$",
      "$144$"
    ],
    "answer": "④",
    "solution": "함수 $y=2^x$의 그래프를 직선 $y=x$에 대하여 대칭이동하면 $y=\\log_2 x$이다. 이를 $x$축의 방향으로 $a$만큼, $y$축의 방향으로 $-4$만큼 평행이동하면 $y = \\log_2(x-a) - 4$ 이 그래프가 점 $(19,-1)$을 지나므로 $\\begin{aligned} -1 &= \\log_2(19-a) - 4 \\\\ \\log_2(19-a) &= 3 \\\\ 19 - a &= 2^3 = 8 \\implies a = 11 \\end{aligned}$ 한편 $y = \\log_2(x-11)-4$의 점근선은 $x-11=0$, 즉 $x=11$이므로 $b=11$이다. 따라서 $ab = 11 \\times 11 = 121$이므로 정답은 ④이다.",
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
    "difficultyReason": "대칭이동, 평행이동, 점 대입, 점근선 판별을 순차적으로 연결하는 문항이다.",
    "level": "중",
    "primaryMethod": "지수함수의 역함수인 로그함수의 평행이동 식을 세워 지나는 점으로 $a$를 구하고 점근선으로 $b$를 구한다.",
    "decisiveStep": "$-1=\\log_2(19-a)-4$에서 $19-a=8$을 얻고, 점근선 $x=a$에서 $b=11$을 확정한다.",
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
            "quote": "ab의 값은?"
          }
        ],
        "method": [
          {
            "term": "대칭이동",
            "src": "solution",
            "quote": "y=\\log_2 x"
          },
          {
            "term": "평행이동",
            "src": "solution",
            "quote": "y=\\log_2(x-a)-4"
          },
          {
            "term": "점근선",
            "src": "solution",
            "quote": "x=11"
          }
        ],
        "given": [
          {
            "term": "지수함수",
            "src": "stem",
            "quote": "y=2^x"
          },
          {
            "term": "점",
            "src": "stem",
            "quote": "(19,-1)"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/26_강남여고_1학기_중간_고2_대수_유사3/q09-solution.svg",
    "solutionImageAlt": "이동한 로그 곡선이 (19,−1)을 지나며, 정의역의 왼쪽 경계인 수직 점근선은 x=11이다.",
    "solutionImageCaption": "오른쪽으로 옮긴 로그와 점근선"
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
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_LOG",
    "category": "지수",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "$1$이 아닌 양수 $a$와 자연수 $n$에 대하여 $f(n)=\\sqrt{\\sqrt[3]{a^2\\sqrt{a^{n+3}}}}$일 때, $\\dfrac{f(1)\\times f(5)}{f(3)}$의 값은?",
    "choices": [
      "$\\sqrt[3]{a^2}$",
      "$\\sqrt[4]{a^3}$",
      "$\\sqrt[6]{a^5}$",
      "$\\sqrt[12]{a^{11}}$",
      "$\\sqrt[6]{a^7}$"
    ],
    "answer": "③",
    "solution": "$\\begin{aligned} f(n) &= \\sqrt{\\sqrt[3]{a^2\\cdot a^{\\frac{n+3}{2}}}} = \\left(a^{2+\\frac{n+3}{2}}\\right)^{\\frac{1}{6}} = a^{\\frac{n+7}{12}} \\\\ f(1) &= a^{\\frac{8}{12}}, \\quad f(5) = a^{\\frac{12}{12}}, \\quad f(3) = a^{\\frac{10}{12}} \\\\ \\frac{f(1)\\times f(5)}{f(3)} &= a^{\\frac{8}{12}+\\frac{12}{12}-\\frac{10}{12}} = a^{\\frac{10}{12}} = a^{\\frac{5}{6}} = \\sqrt[6]{a^5} \\end{aligned}$ 따라서 정답은 ③이다.",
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
    "difficultyReason": "다중 거듭제곱근을 유리수 지수로 변환하고 세 함숫값을 결합하는 문항이다.",
    "level": "중",
    "primaryMethod": "중첩된 거듭제곱근을 유리수 지수 $a^{\\frac{n+7}{12}}$로 정리한 뒤 지수법칙으로 계산한다.",
    "decisiveStep": "$f(n)=a^{\\frac{n+7}{12}}$로 일반화하여 지수의 덧셈·뺄셈으로 약분한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수의 확장",
      "l4": "유리수 지수"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-069는 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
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
            "quote": "\\dfrac{f(1)\\times f(5)}{f(3)}의 값은?"
          }
        ],
        "method": [
          {
            "term": "거듭제곱근",
            "src": "solution",
            "quote": "\\sqrt{\\sqrt[3]{a^2\\sqrt{a^{n+3}}}}"
          },
          {
            "term": "지수법칙",
            "src": "solution",
            "quote": "a^{\\frac{8+12-10}{12}}"
          }
        ],
        "given": [
          {
            "term": "함수",
            "src": "stem",
            "quote": "f(n)=\\sqrt{\\sqrt[3]{a^2\\sqrt{a^{n+3}}}}"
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
            "quote": "1이 아닌 양수 a"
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
    "content": "자연수 $n$에 대하여 $\\sqrt[3]{\\dfrac{40}{n}}$이 자연수가 되도록 하는 모든 $n$의 값의 합은?",
    "choices": [
      "$15$",
      "$25$",
      "$40$",
      "$45$",
      "$50$"
    ],
    "answer": "④",
    "solution": "$\\sqrt[3]{\\dfrac{40}{n}} = k$ ($k$는 자연수)라 하면 $\\frac{40}{n} = k^3 \\implies n = \\frac{40}{k^3} = \\frac{2^3\\times 5}{k^3}$ $n$이 자연수이려면 $k^3$이 $2^3\\times 5$의 약수이어야 하므로 $k=1$ 또는 $k=2$이다. $\\begin{aligned} k=1 &\\implies n = \\frac{40}{1} = 40 \\\\ k=2 &\\implies n = \\frac{40}{8} = 5 \\end{aligned}$ 따라서 구하는 모든 $n$의 값의 합은 $40 + 5 = 45$이므로 정답은 ④이다.",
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
    "difficultyReason": "거듭제곱근의 자연수 조건을 소인수분해와 약수의 세제곱수 판별로 해결하는 문항이다.",
    "level": "중",
    "primaryMethod": "$\\frac{40}{n}=k^3$으로 두고 $40=2^3\\times 5$의 소인수분해에서 가능한 세제곱수 약수 $k^3$을 찾는다.",
    "decisiveStep": "$k^3$이 $2^3\\times 5$의 약수인 경우는 $k=1, 2$뿐임을 소인수 지수 비교로 확정한다.",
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
            "term": "합",
            "src": "stem",
            "quote": "모든 n의 값의 합은?"
          }
        ],
        "method": [
          {
            "term": "소인수분해",
            "src": "solution",
            "quote": "40=2^3\\times 5"
          },
          {
            "term": "약수",
            "src": "solution",
            "quote": "k^3이 2^3\\times 5의 약수"
          }
        ],
        "given": [
          {
            "term": "거듭제곱근",
            "src": "stem",
            "quote": "\\sqrt[3]{\\dfrac{40}{n}}"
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
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_LOG",
    "category": "로그",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "$1$이 아닌 두 양수 $a, b$에 대하여 $\\dfrac{\\log_5 a}{\\log_5 b}=\\dfrac{4}{3}$일 때, $b^{\\log_a \\frac{1}{16}}$의 값은?",
    "choices": [
      "$\\dfrac{1}{64}$",
      "$\\dfrac{1}{32}$",
      "$\\dfrac{1}{16}$",
      "$\\dfrac{1}{8}$",
      "$\\dfrac{1}{4}$"
    ],
    "answer": "④",
    "solution": "밑의 변환 공식에 의하여 $\\begin{aligned} \\frac{\\log_5 a}{\\log_5 b} &= \\log_b a = \\frac{4}{3} \\implies \\log_a b = \\frac{3}{4} \\\\ b^{\\log_a \\frac{1}{16}} &= \\left(\\frac{1}{16}\\right)^{\\log_a b} = \\left(2^{-4}\\right)^{\\frac{3}{4}} = 2^{-3} = \\frac{1}{8} \\end{aligned}$ 따라서 정답은 ④이다.",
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
    "difficultyReason": "밑변환 공식과 $b^{\\log_a c}=c^{\\log_a b}$ 성질을 연결해 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "밑의 변환 공식으로 $\\log_a b=\\frac{3}{4}$을 구한 뒤 지수 로그 항등식 $b^{\\log_a c}=c^{\\log_a b}$를 적용한다.",
    "decisiveStep": "$b^{\\log_a \\frac{1}{16}} = (\\frac{1}{16})^{\\log_a b}$로 밑과 진수를 바꾸어 지수를 계산한다.",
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
            "quote": "b^{\\log_a \\frac{1}{16}}의 값은?"
          }
        ],
        "method": [
          {
            "term": "밑변환",
            "src": "solution",
            "quote": "\\frac{\\log_5 a}{\\log_5 b}=\\log_b a"
          },
          {
            "term": "로그",
            "src": "solution",
            "quote": "\\left(\\frac{1}{16}\\right)^{\\log_a b}"
          }
        ],
        "given": [
          {
            "term": "로그",
            "src": "stem",
            "quote": "\\dfrac{\\log_5 a}{\\log_5 b}=\\dfrac{4}{3}"
          }
        ],
        "condition": [
          {
            "term": "양수",
            "src": "stem",
            "quote": "1이 아닌 두 양수 a, b"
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
    "category": "로그",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "부등식 $n\\le \\log 36^{10}<n+1$을 만족시키는 자연수 $n$의 값은? (단, $\\log 2=0.3010$, $\\log 3=0.4771$로 계산한다.)",
    "choices": [
      "$11$",
      "$12$",
      "$13$",
      "$14$",
      "$15$"
    ],
    "answer": "⑤",
    "solution": "$\\begin{aligned} \\log 36^{10} &= 10\\log(2^2\\times 3^2) \\\\ &= 10(2\\log 2 + 2\\log 3) \\\\ &= 10(2\\times 0.3010 + 2\\times 0.4771) \\\\ &= 10(0.6020 + 0.9542) \\\\ &= 10\\times 1.5562 = 15.562 \\end{aligned}$ 따라서 $15 \\le 15.562 < 16$이므로 $n = 15$이고 정답은 ⑤이다.",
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
    "difficultyReason": "소인수분해와 상용로그 근삿값 대입으로 정수 부분을 구하는 표준 문항이다.",
    "level": "하",
    "primaryMethod": "로그의 성질로 $\\log 36^{10}$을 $\\log 2$와 $\\log 3$의 일차결합으로 나타낸 뒤 주어진 근삿값을 대입해 정수 부분을 구한다.",
    "decisiveStep": "$10(2\\log 2+2\\log 3)=15.562$를 계산하여 정수 부분 $n=15$를 결정한다.",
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
            "quote": "자연수 n의 값은?"
          }
        ],
        "method": [
          {
            "term": "소인수분해",
            "src": "solution",
            "quote": "36=2^2\\times 3^2"
          },
          {
            "term": "상용로그",
            "src": "solution",
            "quote": "10(2\\log 2+2\\log 3)"
          }
        ],
        "given": [
          {
            "term": "부등식",
            "src": "stem",
            "quote": "n\\le \\log 36^{10}<n+1"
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
    "content": "$\\dfrac{\\pi}{2}<\\theta<\\pi$이고 $\\sin\\theta+\\cos\\theta=\\dfrac{1}{4}$일 때, $\\sin\\theta-\\cos\\theta$의 값은?",
    "choices": [
      "$-\\dfrac{31}{16}$",
      "$-\\dfrac{\\sqrt{31}}{4}$",
      "$\\dfrac{\\sqrt{17}}{4}$",
      "$\\dfrac{31}{16}$",
      "$\\dfrac{\\sqrt{31}}{4}$"
    ],
    "answer": "⑤",
    "solution": "$\\sin\\theta+\\cos\\theta=\\dfrac{1}{4}$의 양변을 제곱하면 $\\begin{aligned} (\\sin\\theta+\\cos\\theta)^2 &= \\sin^2\\theta + 2\\sin\\theta\\cos\\theta + \\cos^2\\theta = 1 + 2\\sin\\theta\\cos\\theta = \\frac{1}{16} \\\\ 2\\sin\\theta\\cos\\theta &= -\\frac{15}{16} \\end{aligned}$ 따라서 $(\\sin\\theta-\\cos\\theta)^2 = 1 - 2\\sin\\theta\\cos\\theta = 1 - \\left(-\\frac{15}{16}\\right) = \\frac{31}{16}$ $\\dfrac{\\pi}{2}<\\theta<\\pi$에서 $\\sin\\theta>0$, $\\cos\\theta<0$이므로 $\\sin\\theta-\\cos\\theta>0$이다. 그러므로 $\\sin\\theta-\\cos\\theta = \\dfrac{\\sqrt{31}}{4}$이고 정답은 ⑤이다.",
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
    "difficultyReason": "삼각함수의 상호관계 항등식과 사분면 부호 판별을 결합하는 전형적 문항이다.",
    "level": "중",
    "primaryMethod": "$\\sin^2\\theta+\\cos^2\\theta=1$을 이용해 $2\\sin\\theta\\cos\\theta$를 구한 뒤 $(\\sin\\theta-\\cos\\theta)^2$의 값과 사분면 부호로 답을 정한다.",
    "decisiveStep": "제2사분면에서 $\\sin\\theta>0, \\cos\\theta<0$이므로 $\\sin\\theta-\\cos\\theta>0$임을 판별한다.",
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
            "quote": "\\sin\\theta-\\cos\\theta의 값은?"
          }
        ],
        "method": [
          {
            "term": "삼각함수의상호관계",
            "src": "solution",
            "quote": "\\sin^2\\theta+\\cos^2\\theta=1"
          },
          {
            "term": "사분면",
            "src": "solution",
            "quote": "\\sin\\theta>0, \\cos\\theta<0"
          }
        ],
        "given": [
          {
            "term": "삼각함수",
            "src": "stem",
            "quote": "\\sin\\theta+\\cos\\theta=\\dfrac{1}{4}"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "\\dfrac{\\pi}{2}<\\theta<\\pi"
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
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONDITION",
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
    "content": "함수 $y=-3\\tan\\dfrac{x}{4}$에 대한 설명으로 옳은 것만을 보기에서 있는 대로 고른 것은? [보기] ㄱ. 함수 $y=-3\\tan\\dfrac{x}{4}$의 주기는 $4\\pi$이다. ㄴ. 함수 $y=-3\\tan\\dfrac{x}{4}$를 $x$축의 방향으로 $\\dfrac{\\pi}{2}$만큼 평행이동하면 $y=-3\\tan\\left(\\dfrac{x}{4}-\\dfrac{\\pi}{2}\\right)$이다. ㄷ. 함수 $y=-3\\tan\\dfrac{x}{4}$의 그래프의 점근선은 직선 $x=4n\\pi+\\pi$ ($n$은 정수)이다. ㄹ. 함수 $y=-3\\tan\\dfrac{x}{4}$의 최댓값은 $3$, 최솟값은 $-3$이다.",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "①",
    "solution": "$\\begin{aligned} \\text{ㄱ. } & \\text{주기는 } \\dfrac{\\pi}{\\frac14}=4\\pi \\quad (\\text{참}) \\end{aligned}$\nㄴ. $x$축 방향으로 $\\dfrac{\\pi}{2}$만큼 옮기면\n$y=-3\\tan\\left(\\dfrac{x-\\pi/2}{4}\\right)=-3\\tan\\left(\\dfrac{x}{4}-\\dfrac{\\pi}{8}\\right)$이다. (거짓)\nㄷ. $\\dfrac{x}{4}=n\\pi+\\dfrac{\\pi}{2}$이므로 점근선은\n$x=4n\\pi+2\\pi$ ($n$은 정수)이다. (거짓)\nㄹ. 치역은 실수 전체이므로 최댓값과 최솟값은 없다. (거짓)\n따라서 옳은 것은 ㄱ뿐이므로 정답은 ①이다.",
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
    "difficultyReason": "탄젠트함수의 주기·평행이동·점근선·치역을 모두 검증해야 하는 보기(ㄱㄴㄷㄹ) 문항이다.",
    "level": "중",
    "primaryMethod": "탄젠트함수의 주기, 평행이동 식, 점근선 방정식, 치역(최대·최소 부재)을 각 보기별로 독립 판정한다.",
    "decisiveStep": "ㄴ에서 계수 $\\frac14$을 묶어 평행이동하고 ㄷ에서 $\\frac{x}{4}=n\\pi+\\frac{\\pi}{2}$를 풀어 거짓을 가른다.",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "그래프 변환",
      "l4": "주기·진폭"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-105는 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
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
            "quote": "옳은 것만을 보기에서 있는 대로 고른 것은?"
          }
        ],
        "method": [
          {
            "term": "주기",
            "src": "solution",
            "quote": "\\frac{\\pi}{1/4}=4\\pi"
          },
          {
            "term": "평행이동",
            "src": "solution",
            "quote": "-3\\tan\\frac{1}{4}(x-\\frac{\\pi}{2})"
          },
          {
            "term": "점근선",
            "src": "solution",
            "quote": "x=4n\\pi+2\\pi"
          }
        ],
        "given": [
          {
            "term": "삼각함수",
            "src": "stem",
            "quote": "y=-3\\tan\\dfrac{x}{4}"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/26_강남여고_1학기_중간_고2_대수_유사3/q15-solution.svg",
    "solutionImageAlt": "y=−3tan(x/4)는 감소하는 탄젠트 가지가 4π마다 반복된다. 중앙 가지의 양끝은 수직 점근선 x=−2π, x=2π이며 함수값은 위아래로 제한되지 않는다.",
    "solutionImageCaption": "탄젠트에서 4π 간격으로 반복되는 가지"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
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
    "content": "지수함수 $y=2^{\\frac{x}{3}}$의 그래프와 $x$축, $y$축 및 직선 $x=6$으로 둘러싸인 도형과 그 내부에 있는 점 중 $x$좌표와 $y$좌표가 모두 정수인 점의 개수는?",
    "choices": [
      "$19$",
      "$20$",
      "$21$",
      "$22$",
      "$23$"
    ],
    "answer": "③",
    "solution": "주어진 영역은 $0\\le x\\le 6$, $0\\le y\\le 2^{\\frac{x}{3}}$이므로 정수 $x$마다 $0\\le y\\le \\left\\lfloor 2^{\\frac{x}{3}}\\right\\rfloor$인 정수 $y$의 개수를 센다. $\\begin{aligned} x=0 &: 0\\le y\\le 1 \\implies 2\\text{개} \\\\ x=1 &: 1 < 2^{\\frac{1}{3}} < 2 \\implies 0\\le y\\le 1 \\implies 2\\text{개} \\\\ x=2 &: 1 < 2^{\\frac{2}{3}} < 2 \\implies 0\\le y\\le 1 \\implies 2\\text{개} \\\\ x=3 &: 0\\le y\\le 2 \\implies 3\\text{개} \\\\ x=4 &: 2 < 2^{\\frac{4}{3}} < 3 \\implies 0\\le y\\le 2 \\implies 3\\text{개} \\\\ x=5 &: 3 < 2^{\\frac{5}{3}} < 4 \\quad (\\because 3^3=27 < 2^5=32 < 4^3=64) \\implies 0\\le y\\le 3 \\implies 4\\text{개} \\\\ x=6 &: 0\\le y\\le 4 \\implies 5\\text{개} \\end{aligned}$ 총 개수는 $2+2+2+3+3+4+5 = 21$개이므로 정답은 ③이다.",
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
    "difficultyReason": "무리수 함숫값의 정수 부분을 거듭제곱 대소 비교로 판정해 빠짐없이 세어야 하는 문항이다.",
    "level": "중",
    "primaryMethod": "$0\\le x\\le 6$의 각 정수 $x$에 대해 $2^{\\frac{x}{3}}$의 정수 부분을 세제곱 비교로 판정하여 격자점 개수를 합산한다.",
    "decisiveStep": "$x=5$일 때 $2^5=32$와 $3^3=27, 4^3=64$를 비교해 $3<2^{\\frac{5}{3}}<4$임을 확인한다.",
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
            "term": "개수",
            "src": "stem",
            "quote": "정수인 점의 개수는?"
          },
          {
            "term": "격자점",
            "src": "stem",
            "quote": "x좌표와 y좌표가 모두 정수인 점"
          }
        ],
        "method": [
          {
            "term": "대소비교",
            "src": "solution",
            "quote": "27<32<64"
          },
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "x=0,1,\\dots,6"
          }
        ],
        "given": [
          {
            "term": "지수함수",
            "src": "stem",
            "quote": "y=2^{\\frac{x}{3}}"
          },
          {
            "term": "직선",
            "src": "stem",
            "quote": "x=6"
          }
        ],
        "condition": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "x좌표와 y좌표가 모두 정수"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "image": "assets/images/26_강남여고_1학기_중간_고2_대수_유사3/q16-problem.svg",
    "imageAlt": "주어진 지수함수의 그래프, 두 좌표축과 x=6으로 둘러싸인 부분이 칠해져 있다. 격자점과 그 개수는 표시하지 않았다.",
    "solutionImage": "assets/images/26_강남여고_1학기_중간_고2_대수_유사3/q16-solution.svg",
    "solutionImageAlt": "x=0부터 6까지 경계 포함 정수 좌표 점의 개수는 각 열에서 2, 2, 2, 3, 3, 4, 5개다.",
    "solutionImageCaption": "정수 좌표 점을 열별로 세기"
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
    "standardUnitKey": "H22-A-03",
    "subUnitKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "conceptClusterKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "category": "로그함수",
    "tags": [
      "H22-A-03",
      "H22-A-03-LOGARITHMIC_FUNCTION",
      "H22-A-03-LOGARITHMIC_FUNCTION"
    ],
    "content": "곡선 $y=\\log_a x$ $(a>1)$이 $x$축, 직선 $y=4$와 만나는 점을 각각 $A$, $B$라 하고, 점 $B$에서 $x$축, $y$축에 내린 수선의 발을 각각 $C$, $D$라 하자. 사각형 $ACBD$의 넓이가 $18$일 때, 사각형 $ACBD$의 둘레의 길이는 $b+\\sqrt{c}$이다. $\\dfrac{b+c}{a^4}$의 값은? (단, $b, c$는 자연수이다.)",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "②",
    "solution": "곡선 $y=\\log_a x$가 $x$축과 만나는 점은 $A(1,0)$이다.\n직선 $y=4$와 만나는 점은 $B(a^4,4)$이다.\n두 수선의 발은 $C(a^4,0)$, $D(0,4)$이다.\n사다리꼴 $ACBD$에서 두 밑변은 $a^4-1$, $a^4$이고 높이는 $4$이다.\n넓이가 $18$이므로 $\\dfrac12\\{(a^4-1)+a^4\\}\\times4=18$이다.\n$4a^4-2=18$에서 $a^4=5$이다.\n따라서 $\\overline{AC}=4$, $\\overline{CB}=4$, $\\overline{BD}=5$이다.\n$\\overline{DA}=\\sqrt{1^2+4^2}=\\sqrt{17}$이다.\n둘레는 $4+4+5+\\sqrt{17}=13+\\sqrt{17}$이다.\n따라서 $b=13$, $c=17$이고 $\\dfrac{b+c}{a^4}=\\dfrac{13+17}{5}=6$이다.\n따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그곡선과 수선의 발로 이루어진 사다리꼴의 넓이·둘레를 구하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "로그곡선 y=log_a x와 x축 교점 A(1,0), y=4 교점 B(a^4,4) 및 수선의 발 C, D 사다리꼴 ACBD 작도 지원",
      "spec": "증가하는 로그곡선 y=log_a x 위에 A(1,0)과 B(a^4,4)를 찍고 x축·y축에 내린 수선의 발 C(a^4,0), D(0,4)를 이어 사다리꼴 ACBD를 표기한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그함수 교점 좌표 설정, 사다리꼴 넓이 방정식, 두 점 사이의 거리를 연쇄 적용하는 문항이다.",
    "level": "중",
    "primaryMethod": "교점 $A(1,0), B(a^4,4)$와 수선의 발 $C, D$의 좌표를 구해 사다리꼴 넓이 식에서 $a^4=5$를 구한 뒤 둘레를 계산한다.",
    "decisiveStep": "사다리꼴 $ACBD$의 넓이 $4a^4-2=18$에서 $a^4=5$를 얻고 피타고라스 정리로 $\\overline{DA}=\\sqrt{17}$을 구한다.",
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
            "quote": "\\dfrac{b+c}{a^4}의 값은?"
          },
          {
            "term": "둘레",
            "src": "stem",
            "quote": "사각형 ACBD의 둘레의 길이"
          }
        ],
        "method": [
          {
            "term": "사다리꼴",
            "src": "solution",
            "quote": "\\frac{1}{2}\\{(a^4-1)+a^4\\}\\times 4=18"
          },
          {
            "term": "거리",
            "src": "solution",
            "quote": "\\sqrt{(1-0)^2+(0-4)^2}"
          }
        ],
        "given": [
          {
            "term": "로그함수",
            "src": "stem",
            "quote": "y=\\log_a x"
          },
          {
            "term": "사각형",
            "src": "stem",
            "quote": "사각형 ACBD"
          },
          {
            "term": "수선의발",
            "src": "stem",
            "quote": "수선의 발을 각각 C, D"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "b, c는 자연수"
          },
          {
            "term": "양수",
            "src": "stem",
            "quote": "a>1"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/26_강남여고_1학기_중간_고2_대수_유사3/q17-solution.svg",
    "solutionImageAlt": "사다리꼴은 A(1,0), C(5,0), B(5,4), D(0,4)를 차례로 잇는다. 평행한 두 밑변은 길이 4, 5이고 높이는 4이다.",
    "solutionImageCaption": "두 평행한 밑변과 빗변"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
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
    "content": "배양기에 들어있는 어느 미생물을 관찰하기 시작한 지 $x$시간 후의 미생물의 수를 $f(x)$라 하면 $f(x)=k\\times 5^{\\frac{x}{a}}$ $(a, k$는 양의 상수$)$인 관계가 성립한다고 한다. 미생물의 수가 $25$배로 증가하는 데 $4$시간이 걸린다고 할 때, 미생물의 수가 $625$배로 증가하는 데 걸리는 시간은? (단, 단위는 시간이다.)",
    "choices": [
      "$8$",
      "$10$",
      "$12$",
      "$14$",
      "$16$"
    ],
    "answer": "①",
    "solution": "관찰 시작 시점($x=0$)의 미생물 수는 $f(0) = k$이다. $4$시간 후 $25$배가 되므로 $\\begin{aligned} f(4) &= k\\times 5^{\\frac{4}{a}} = 25k \\implies 5^{\\frac{4}{a}} = 5^2 \\implies \\frac{4}{a} = 2 \\implies a = 2 \\end{aligned}$ 미생물의 수가 $625$배가 되는 시간을 $t$시간이라 하면 $\\begin{aligned} f(t) &= k\\times 5^{\\frac{t}{2}} = 625k \\implies 5^{\\frac{t}{2}} = 5^4 \\implies \\frac{t}{2} = 4 \\implies t = 8 \\end{aligned}$ 따라서 정답은 ①이다.",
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
    "difficultyReason": "실생활 문장에서 두 개의 지수방정식을 세워 밑 통일로 순서대로 푸는 문항이다.",
    "level": "중",
    "primaryMethod": "$f(4)=25f(0)$에서 상수 $a=2$를 구한 뒤 $f(t)=625f(0)$을 만족시키는 $t$를 지수방정식으로 푼다.",
    "decisiveStep": "밑을 $5$로 통일하여 $5^{\\frac{4}{a}}=5^2$에서 $a=2$를 구하고 $5^{\\frac{t}{2}}=5^4$에서 $t=8$을 얻는다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수방정식",
      "l4": "밑 통일"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-081은 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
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
            "quote": "걸리는 시간은?"
          }
        ],
        "method": [
          {
            "term": "지수방정식",
            "src": "solution",
            "quote": "5^{\\frac{4}{a}}=5^2"
          }
        ],
        "given": [
          {
            "term": "지수함수",
            "src": "stem",
            "quote": "f(x)=k\\times 5^{\\frac{x}{a}}"
          }
        ],
        "condition": [
          {
            "term": "양수",
            "src": "stem",
            "quote": "a, k는 양의 상수"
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
    "questionType": "객관식",
    "score": 4.5,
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
    "content": "그림과 같이 중심이 $O$이고 반지름의 길이가 $r$, 중심각의 크기가 $\\theta$인 부채꼴 $OAB$에 대하여 선분 $OA$를 $4:1$로 내분하는 점을 $P$라 하고, 중심이 $O$이고 반지름의 길이가 $\\overline{OP}$인 원이 선분 $OB$와 만나는 점을 $Q$라 하자. 호 $AB$, 호 $PQ$와 두 선분 $AP$, $BQ$로 둘러싸인 부분의 둘레의 길이가 $6$, 넓이가 $2$일 때, 가능한 모든 $r$의 값의 곱은? (단, $0<\\theta<2\\pi$)",
    "choices": [
      "$25$",
      "$50$",
      "$75$",
      "$100$",
      "$125$"
    ],
    "answer": "②",
    "solution": "$\\overline{OP}=\\overline{OQ}=\\dfrac{4}{5}r$이고, $\\overline{AP}=\\overline{BQ}=\\dfrac15r$이다.\n둘레가 $6$이므로 $r\\theta+\\dfrac45r\\theta+2\\times\\dfrac15r=6$이다.\n$\\dfrac95r\\theta+\\dfrac25r=6$에서 $r\\theta=\\dfrac{30-2r}{9}$이다.\n넓이가 $2$이므로 $\\dfrac12\\left\\{r^2-\\left(\\dfrac45r\\right)^2\\right\\}\\theta=2$이다.\n$\\dfrac{9}{50}r^2\\theta=2$에서 $r^2\\theta=\\dfrac{100}{9}$이다.\n앞에서 구한 $r\\theta$를 대입하면 $r\\cdot\\dfrac{30-2r}{9}=\\dfrac{100}{9}$이다.\n이를 정리하면 $r^2-15r+50=(r-5)(r-10)=0$이다.\n$r=5$일 때 $\\theta=\\dfrac49$, $r=10$일 때 $\\theta=\\dfrac19$이다.\n두 경우 모두 $0<\\theta<2\\pi$이므로 모든 $r$의 값의 곱은 $5\\times10=50$이다.\n따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "UNSUPPORTED",
      "reason": "중심 O, 반지름 r(5 또는 10 기준 비례 작도), 중심각 theta인 부채꼴 OAB와 선분 OA, OB 위의 4:1 내분점 P, Q 및 동심 호 AB, PQ로 둘러싸인 영역을 나타내는 기하 도형"
    },
    "solutionPlan": {
      "status": "UNSUPPORTED",
      "reason": "부채꼴 OAB에서 OP=OQ=4/5 r, AP=BQ=1/5 r 길이 표기와 호 AB(r*theta), 호 PQ(4/5 r*theta) 및 빗금 영역 넓이를 함께 표시한 도형"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 부채꼴의 차로 이루어진 도형에서 둘레와 넓이 두 조건을 연립해 $r$의 이차방정식을 도출하는 문항이다.",
    "level": "상",
    "primaryMethod": "부채꼴의 호의 길이 $r\\theta$와 넓이 $\\frac12 r^2\\theta$ 공식으로 둘레·넓이 연립방정식을 세워 $r$의 이차방정식으로 푼다.",
    "decisiveStep": "$r\\theta=\\frac{30-2r}{9}$와 $r^2\\theta=\\frac{100}{9}$를 연립해 $r^2-15r+50=0$을 얻고 $0<\\theta<2\\pi$를 확인한다.",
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
            "term": "곱",
            "src": "stem",
            "quote": "가능한 모든 r의 값의 곱은?"
          }
        ],
        "method": [
          {
            "term": "연립방정식",
            "src": "solution",
            "quote": "r\\cdot\\frac{30-2r}{9}=\\frac{100}{9}"
          },
          {
            "term": "이차방정식",
            "src": "solution",
            "quote": "r^2-15r+50=0"
          }
        ],
        "given": [
          {
            "term": "부채꼴",
            "src": "stem",
            "quote": "부채꼴 OAB"
          },
          {
            "term": "호",
            "src": "stem",
            "quote": "호 AB, 호 PQ"
          },
          {
            "term": "반지름",
            "src": "stem",
            "quote": "반지름의 길이가 r"
          },
          {
            "term": "중심각",
            "src": "stem",
            "quote": "중심각의 크기가 \\theta"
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
    "image": "assets/images/26_강남여고_1학기_중간_고2_대수_유사3/q19-problem.svg",
    "imageAlt": "중심 O인 바깥 호 AB와 안쪽 호 PQ 사이가 칠해져 있다. OA 위에 P, OB 위에 Q가 놓이며 OP와 PA의 비는 4 대 1이다. 중심각은 θ이고 OA의 길이는 r이다.",
    "solutionImage": "assets/images/26_강남여고_1학기_중간_고2_대수_유사3/q19-solution.svg",
    "solutionImageAlt": "같은 중심각의 두 부채꼴에서 안쪽 반지름은 4r/5이고 두 짧은 양 옆의 길이는 각각 r/5이다. 곡선 두 호와 두 짧은 변을 모두 둘레에 넣는다.",
    "solutionImageCaption": "큰 부채꼴에서 작은 부채꼴을 뺀 부분"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "questionType": "객관식",
    "score": 4.5,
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
    "content": "직선 $y=-\\dfrac{2}{5}x+2$를 $l$이라 하자. 직선 $l$이 $x$축의 양의 방향과 이루는 둔각의 크기를 $\\theta$라 할 때, $\\cos\\left(\\dfrac{\\pi}{2}-\\theta\\right)\\times\\cos(\\pi-\\theta)=\\dfrac{q}{p}$이다. $pq$의 값은? (단, $p$와 $q$는 서로소인 자연수이다.)",
    "choices": [
      "$-290$",
      "$-145$",
      "$290$",
      "$145$",
      "$580$"
    ],
    "answer": "③",
    "solution": "직선 $l$의 기울기가 $-\\dfrac{2}{5}$이고 $\\dfrac{\\pi}{2}<\\theta<\\pi$이다.\n따라서 $\\tan\\theta=-\\dfrac25$이고, 제2사분면이므로\n$\\sin\\theta=\\dfrac{2}{\\sqrt{29}}$, $\\cos\\theta=-\\dfrac{5}{\\sqrt{29}}$이다.\n$\\cos(\\dfrac{\\pi}{2}-\\theta)=\\sin\\theta$, $\\cos(\\pi-\\theta)=-\\cos\\theta$이다.\n따라서 두 코사인값의 곱은 $-\\sin\\theta\\cos\\theta$이다.\n$-\\sin\\theta\\cos\\theta=-\\dfrac{2}{\\sqrt{29}}\\times\\left(-\\dfrac{5}{\\sqrt{29}}\\right)=\\dfrac{10}{29}$\n$p=29$, $q=10$이 서로소이므로 $pq=29\\times10=290$이다.\n따라서 정답은 ③이다.",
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
    "difficultyReason": "직선 기울기와 삼각함수의 정의, 각 변환 부호 판별을 결합하는 문항이다.",
    "level": "중",
    "primaryMethod": "직선의 기울기를 $\\tan\\theta$로 연결하여 $\\sin\\theta, \\cos\\theta$ 값을 구한 뒤 삼각함수의 각 변환 공식을 적용한다.",
    "decisiveStep": "$\\cos(\\frac{\\pi}{2}-\\theta)=\\sin\\theta$, $\\cos(\\pi-\\theta)=-\\cos\\theta$로 변환해 $-\\sin\\theta\\cos\\theta$를 계산한다.",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 성질",
      "l4": "주기·대칭"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-099는 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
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
            "quote": "pq의 값은?"
          }
        ],
        "method": [
          {
            "term": "기울기",
            "src": "solution",
            "quote": "\\tan\\theta=-\\frac{2}{5}"
          },
          {
            "term": "삼각함수의성질",
            "src": "solution",
            "quote": "\\cos(\\frac{\\pi}{2}-\\theta)=\\sin\\theta"
          }
        ],
        "given": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "y=-\\dfrac{2}{5}x+2"
          }
        ],
        "condition": [
          {
            "term": "각",
            "src": "stem",
            "quote": "둔각의 크기 \\theta"
          },
          {
            "term": "서로소",
            "src": "stem",
            "quote": "p와 q는 서로소인 자연수"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/26_강남여고_1학기_중간_고2_대수_유사3/q20-solution.svg",
    "solutionImageAlt": "양의 x 방향을 기준으로 동경은 제2사분면을 향한다. 기준 직각삼각형의 가로 길이는 5, 세로 길이는 2이다.",
    "solutionImageCaption": "기울기와 제2사분면의 삼각비"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "questionType": "객관식",
    "score": 4.5,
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
    "content": "$0\\le x<2\\pi$일 때, 방정식 $|4\\cos 2x - 1|=3$의 모든 해의 합은?",
    "choices": [
      "$5\\pi$",
      "$\\dfrac{11}{2}\\pi$",
      "$6\\pi$",
      "$\\dfrac{13}{2}\\pi$",
      "$7\\pi$"
    ],
    "answer": "①",
    "solution": "$|4\\cos 2x - 1|=3$에서 $4\\cos 2x - 1 = 3$ 또는 $4\\cos 2x-1=-3$이다.\n따라서 $\\cos 2x=1$ 또는 $\\cos 2x=-\\dfrac12$이다.\n$0\\le x<2\\pi$이므로 $0\\le 2x<4\\pi$이다.\n(i) $\\cos 2x=1$이면 $2x=0,\\,2\\pi$에서 $x=0,\\,\\pi$이다.\n(ii) $\\cos 2x=-\\dfrac12$이면 $2x=\\dfrac{2\\pi}{3},\\,\\dfrac{4\\pi}{3},\\,\\dfrac{8\\pi}{3},\\,\\dfrac{10\\pi}{3}$이다.\n따라서 $x=\\dfrac{\\pi}{3},\\,\\dfrac{2\\pi}{3},\\,\\dfrac{4\\pi}{3},\\,\\dfrac{5\\pi}{3}$이다.\n모든 해의 합은 $\\pi+4\\pi=5\\pi$이다. 따라서 정답은 ①이다.",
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
    "difficultyReason": "절댓값 분기와 배각 $2x$의 주기 구간 확장을 함께 처리해야 하는 삼각방정식 문항이다.",
    "level": "중",
    "primaryMethod": "절댓값 방정식을 두 경우로 나누어 $0\\le 2x<4\\pi$ 범위에서 $\\cos 2x=1$과 $\\cos 2x=-\\frac12$의 해를 모두 구한다.",
    "decisiveStep": "$2x\\in[0,4\\pi)$ 범위에서 두 주기 구간의 해 $6$개를 누락 없이 구해 합산한다.",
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
            "quote": "모든 해의 합은?"
          }
        ],
        "method": [
          {
            "term": "삼각방정식",
            "src": "solution",
            "quote": "\\cos 2x=1\\text{ 또는 }\\cos 2x=-\\frac12"
          },
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "4\\cos 2x-1=\\pm 3"
          }
        ],
        "given": [
          {
            "term": "절댓값",
            "src": "stem",
            "quote": "|4\\cos 2x-1|=3"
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
    "solutionImage": "assets/images/26_강남여고_1학기_중간_고2_대수_유사3/q21-solution.svg",
    "solutionImageAlt": "코사인 곡선이 높이 1과 두 번, 높이 −1/2와 네 번 만난다. 왼쪽 끝 x=0은 포함하고 오른쪽 끝 2π는 제외한다.",
    "solutionImageCaption": "두 높이와 만나는 여섯 해"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "questionType": "서답형",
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
    "content": "[서술형 1] 각 $\\theta$가 제4사분면의 각일 때, 각 $\\dfrac{\\theta}{2}$를 나타내는 동경이 존재할 수 있는 사분면을 모두 구하시오.",
    "choices": [],
    "answer": "제2사분면 또는 제4사분면",
    "solution": "$\\theta$가 제4사분면의 각이므로 정수 $n$에 대하여 $2n\\pi + \\frac{3}{2}\\pi < \\theta < 2n\\pi + 2\\pi$ 양변을 $2$로 나누면 $n\\pi + \\frac{3}{4}\\pi < \\frac{\\theta}{2} < n\\pi + \\pi$ $\\begin{aligned} \\text{(i) } n=2k \\text{ (}k\\text{는 정수)일 때: } & 2k\\pi + \\frac{3}{4}\\pi < \\frac{\\theta}{2} < 2k\\pi + \\pi \\implies \\text{제2사분면} \\\\ \\text{(ii) } n=2k+1 \\text{ (}k\\text{는 정수)일 때: } & 2k\\pi + \\frac{7}{4}\\pi < \\frac{\\theta}{2} < 2k\\pi + 2\\pi \\implies \\text{제4사분면} \\end{aligned}$ 따라서 $\\dfrac{\\theta}{2}$를 나타내는 동경이 존재할 수 있는 사분면은 제2사분면 또는 제4사분면이다.",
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
    "difficultyReason": "일반각 부등식 설정과 $n$의 홀짝 분류를 통해 사분면을 구하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "제4사분면의 일반각 부등식을 $2$로 나눈 뒤 정수 $n$의 짝수·홀수 경우로 나누어 $\\frac{\\theta}{2}$의 사분면을 판별한다.",
    "decisiveStep": "$n=2k$와 $n=2k+1$로 경우를 나누어 각각의 동경 범위를 확정한다.",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "일반각과 호도법",
      "l4": "일반각"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-095는 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "서술",
      "slots": {
        "goal": [
          {
            "term": "사분면",
            "src": "stem",
            "quote": "존재할 수 있는 사분면을 모두 구하시오."
          }
        ],
        "method": [
          {
            "term": "일반각",
            "src": "solution",
            "quote": "2n\\pi+\\frac{3}{2}\\pi<\\theta<2n\\pi+2\\pi"
          },
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "n=2k, n=2k+1"
          }
        ],
        "given": [
          {
            "term": "각",
            "src": "stem",
            "quote": "\\dfrac{\\theta}{2}"
          }
        ],
        "condition": [
          {
            "term": "사분면",
            "src": "stem",
            "quote": "각 \\theta가 제4사분면의 각"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/26_강남여고_1학기_중간_고2_대수_유사3/q22-solution.svg",
    "solutionImageAlt": "한 바퀴로 줄이면 각을 π로 나눈 값이 3/4과 1 사이 또는 7/4과 2 사이다. 양쪽 끝은 포함하지 않아 제2 또는 제4사분면이다.",
    "solutionImageCaption": "반각을 π 단위로 나타낸 두 범위"
  },
  {
    "id": 23,
    "sourceQid": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "questionType": "서답형",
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
    "content": "[서술형 2] 두 자연수 $a, b$에 대하여 $\\log a - 2 = \\log 3 - \\log b$를 만족시키는 $a, b$의 모든 순서쌍 $(a, b)$의 개수를 구하시오.",
    "choices": [],
    "answer": "18",
    "solution": "주어진 식을 정리하면 $\\begin{aligned} \\log a + \\log b &= 2 + \\log 3 \\\\ \\log(ab) &= \\log 100 + \\log 3 = \\log 300 \\\\ ab &= 300 \\end{aligned}$ $300$을 소인수분해하면 $300 = 2^2 \\times 3^1 \\times 5^2$이다. $a, b$가 자연수이므로 $a$는 $300$의 양의 약수이고 각 $a$에 대하여 $b=\\dfrac{300}{a}$가 유일하게 정해진다. 따라서 순서쌍 $(a, b)$의 개수는 $300$의 양의 약수의 개수와 같으므로 $(2+1)(1+1)(2+1) = 3 \\times 2 \\times 3 = 18$ 이다.",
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
    "difficultyReason": "로그 방정식 변형과 자연수 약수 개수 공식을 연결하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "상용로그의 덧셈·뺄셈 성질로 $ab=300$을 얻은 뒤 $300$의 소인수분해로 양의 약수의 개수를 구한다.",
    "decisiveStep": "$2=\\log 100$으로 바꾸어 $ab=300=2^2\\times 3\\times 5^2$의 약수 개수로 순서쌍 수를 결정한다.",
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
      "format": "서술",
      "slots": {
        "goal": [
          {
            "term": "개수",
            "src": "stem",
            "quote": "모든 순서쌍 (a,b)의 개수를 구하시오."
          },
          {
            "term": "순서쌍",
            "src": "stem",
            "quote": "순서쌍 (a, b)"
          }
        ],
        "method": [
          {
            "term": "로그",
            "src": "solution",
            "quote": "\\log(ab)=\\log 300"
          },
          {
            "term": "소인수분해",
            "src": "solution",
            "quote": "300=2^2\\times 3\\times 5^2"
          },
          {
            "term": "약수",
            "src": "solution",
            "quote": "(2+1)(1+1)(2+1)"
          }
        ],
        "given": [
          {
            "term": "로그",
            "src": "stem",
            "quote": "\\log a - 2 = \\log 3 - \\log b"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "두 자연수 a, b"
          }
        ]
      },
      "steps": []
    },
    "hold": ""
  },
  {
    "id": 24,
    "sourceQid": "24",
    "displayNo": "24",
    "sourceOrdinal": 24,
    "questionType": "서답형",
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
    "content": "[서술형 3] 세 양수 $a, b, c$에 대하여 $a^2=5$, $b^3=7$, $c^7=3$일 때, $(abc)^n$이 자연수가 되도록 하는 $150$ 이하의 자연수 $n$의 값을 모두 구하시오.",
    "choices": [],
    "answer": "42, 84, 126",
    "solution": "$a, b, c$가 양수이므로 $a = 5^{\\frac{1}{2}}, \\quad b = 7^{\\frac{1}{3}}, \\quad c = 3^{\\frac{1}{7}}$ 따라서 $(abc)^n = \\left(5^{\\frac{1}{2}}\\cdot 7^{\\frac{1}{3}}\\cdot 3^{\\frac{1}{7}}\\right)^n = 5^{\\frac{n}{2}}\\cdot 7^{\\frac{n}{3}}\\cdot 3^{\\frac{n}{7}}$ $5, 7, 3$이 서로 다른 소수이므로 $(abc)^n$이 자연수가 되려면 $\\dfrac{n}{2}$, $\\dfrac{n}{3}$, $\\dfrac{n}{7}$이 모두 음이 아닌 정수이어야 하고, $n$이 자연수이므로 $n$은 $2, 3, 7$의 공배수이다. $\\operatorname{lcm}(2, 3, 7) = 42$이므로 $n$은 $42$의 배수이다. $150$ 이하의 $42$의 배수는 $42, 84, 126$이다.",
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
    "difficultyReason": "유리수 지수 변환과 최소공배수 조건을 결합하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$a, b, c$를 유리수 지수로 표현해 $(abc)^n$의 지수가 모두 정수가 되는 최소공배수 조건으로 $n$을 구한다.",
    "decisiveStep": "$2, 3, 7$의 최소공배수 $42$의 배수 중 $150$ 이하인 값을 나열한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수법칙",
      "l4": "조건식"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-072는 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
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
            "quote": "자연수 n의 값을 모두 구하시오."
          }
        ],
        "method": [
          {
            "term": "지수",
            "src": "solution",
            "quote": "5^{\\frac{n}{2}}\\cdot 7^{\\frac{n}{3}}\\cdot 3^{\\frac{n}{7}}"
          },
          {
            "term": "최소공배수",
            "src": "solution",
            "quote": "\\operatorname{lcm}(2,3,7)=42"
          }
        ],
        "given": [
          {
            "term": "거듭제곱",
            "src": "stem",
            "quote": "a^2=5, b^3=7, c^7=3"
          }
        ],
        "condition": [
          {
            "term": "양수",
            "src": "stem",
            "quote": "세 양수 a, b, c"
          },
          {
            "term": "자연수",
            "src": "stem",
            "quote": "150 이하의 자연수 n"
          }
        ]
      },
      "steps": []
    },
    "hold": ""
  },
  {
    "id": 25,
    "sourceQid": "25",
    "displayNo": "25",
    "sourceOrdinal": 25,
    "questionType": "서답형",
    "score": 6,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONDITION",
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
    "content": "[서술형 4] $0\\le x<2\\pi$일 때, 두 부등식 $\\cos^2 x-\\sin^2 x+\\sin x>0$, $\\sin x+\\cos x>0$을 동시에 만족시키는 $x$의 값의 범위를 구하시오.",
    "choices": [],
    "answer": "$0\\le x<\\dfrac{\\pi}{2}$ 또는 $\\dfrac{\\pi}{2}<x<\\dfrac{3}{4}\\pi$ 또는 $\\dfrac{11}{6}\\pi<x<2\\pi$",
    "solution": "첫 번째 부등식에 $\\cos^2 x = 1 - \\sin^2 x$를 대입하면 $\\begin{aligned} (1-\\sin^2 x) - \\sin^2 x + \\sin x &> 0 \\\\ 2\\sin^2 x - \\sin x - 1 &< 0 \\\\ (2\\sin x + 1)(\\sin x - 1) &< 0 \\\\ -\\frac{1}{2} < \\sin x &< 1 \\end{aligned}$ $0\\le x<2\\pi$에서 이를 만족시키는 범위는 $0\\le x<\\frac{\\pi}{2} \\quad \\text{또는} \\quad \\frac{\\pi}{2}<x<\\frac{7}{6}\\pi \\quad \\text{또는} \\quad \\frac{11}{6}\\pi<x<2\\pi$ 두 번째 부등식 $\\sin x+\\cos x>0$은 $\\sin x>-\\cos x$이다. $0\\le x<2\\pi$에서 $y=\\sin x$의 그래프가 $y=-\\cos x$의 그래프보다 위쪽에 있는 범위는 $0\\le x<\\frac{3}{4}\\pi \\quad \\text{또는} \\quad \\frac{7}{4}\\pi<x<2\\pi$ 두 범위의 공통부분을 구하면 $0\\le x<\\frac{\\pi}{2} \\quad \\text{또는} \\quad \\frac{\\pi}{2}<x<\\frac{3}{4}\\pi \\quad \\text{또는} \\quad \\frac{11}{6}\\pi<x<2\\pi$ 이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각부등식 연립 해의 범위를 구하는 서술형 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "0<=x<2pi에서 y=sin x와 y=-cos x 그래프 비교 및 교점 (3pi/4, 7pi/4) 표시 작도 지원",
      "spec": "0<=x<2pi 구간에서 y=sin x와 y=-cos x 곡선을 함께 그리고 sin x > -cos x 및 -1/2 < sin x < 1이 동시에 성립하는 구간을 표시한다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차 삼각부등식과 $\\sin x+\\cos x>0$의 해를 연립하고 구간 내부의 등호 제외점 $x=\\frac{\\pi}{2}$를 정확히 분리해야 하는 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "$\\cos^2 x=1-\\sin^2 x$로 이차 삼각부등식을 풀고, $\\sin x>-\\cos x$의 해집합과 교집합을 구해 경계점 $x=\\frac{\\pi}{2}$를 제외한다.",
    "decisiveStep": "$-\\frac{1}{2}<\\sin x<1$에서 $\\sin x=1$인 $x=\\frac{\\pi}{2}$가 제외됨을 놓치지 않고 공통 범위를 구한다.",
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
      "format": "서술",
      "slots": {
        "goal": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "x의 값의 범위를 구하시오."
          }
        ],
        "method": [
          {
            "term": "삼각함수의상호관계",
            "src": "solution",
            "quote": "\\cos^2 x=1-\\sin^2 x"
          },
          {
            "term": "삼각부등식",
            "src": "solution",
            "quote": "-\\frac{1}{2}<\\sin x<1"
          },
          {
            "term": "연립부등식",
            "src": "solution",
            "quote": "두 범위의 공통부분"
          }
        ],
        "given": [
          {
            "term": "부등식",
            "src": "stem",
            "quote": "\\cos^2 x-\\sin^2 x+\\sin x>0"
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
    "solutionImage": "assets/images/26_강남여고_1학기_중간_고2_대수_유사3/q25-solution.svg",
    "solutionImageAlt": "가로축 u=12x/π에서 공통 해는 0 이상 6 미만, 6 초과 9 미만, 22 초과 24 미만이다. 0만 포함되고 다른 끝점은 모두 제외된다.",
    "solutionImageCaption": "공통 해의 세 범위 (u=12x/π)"
  }
];
