window.examTitle = "26_강남여고_1학기_중간_고2_대수_유사4";
window.examDisplayTitle = "26_강남여고_1학기_중간_고2_대수_유사3";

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
      "$\\sqrt[3]{-125}=-5$",
      "$\\sqrt[5]{32}=\\pm 2$",
      "$\\sqrt[4]{81}=-3$",
      "$\\sqrt[3]{-27}=3$",
      "$\\sqrt{(-6)^2}=-6$"
    ],
    "answer": "①",
    "solution": "$\\begin{aligned}\\text{① } \\sqrt[3]{-125} &= \\sqrt[3]{(-5)^3} = -5 \\quad (\\text{참}) \\\\\\text{② } \\sqrt[5]{32} &= \\sqrt[5]{2^5} = 2 \\neq \\pm 2 \\\\\\text{③ } \\sqrt[4]{81} &= \\sqrt[4]{3^4} = 3 \\neq -3 \\\\\\text{④ } \\sqrt[3]{-27} &= \\sqrt[3]{(-3)^3} = -3 \\neq 3 \\\\\\text{⑤ } \\sqrt{(-6)^2} &= |-6| = 6 \\neq -6\\end{aligned}$\n따라서 옳은 것은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "거듭제곱근의 실수 부호 판별 문항으로 도형이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "거듭제곱근 성질에 의한 대수적 계산으로 풀이가 완결된다."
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
      "why": "high2-math1-algebra.json에서 별도 PT/TPL 키가 매핑되어 있지 않음"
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
            "quote": "\\sqrt[3]{(-5)^3}=-5"
          },
          {
            "term": "절댓값",
            "src": "solution",
            "quote": "\\sqrt{(-6)^2}=|-6|"
          }
        ],
        "given": [
          {
            "term": "거듭제곱근",
            "src": "stem",
            "quote": "\\sqrt[3]{-125}"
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
      "$\\left(\\dfrac{2}{7}\\right)^0=1$",
      "$(-2)^{-5}=-\\dfrac{1}{32}$",
      "$(3\\times 5)^{-2}=\\dfrac{1}{225}$",
      "$\\sqrt[3]{343}+16^{\\frac{1}{2}}=11$",
      "$(5\\times 6)^{\\frac{1}{4}}\\div 10^{\\frac{1}{4}}=3$"
    ],
    "answer": "⑤",
    "solution": "$\\begin{aligned}\\text{① } \\left(\\frac{2}{7}\\right)^0 &= 1 \\quad (\\text{참}) \\\\\\text{② } (-2)^{-5} &= \\frac{1}{(-2)^5} = -\\frac{1}{32} \\quad (\\text{참}) \\\\\\text{③ } (3\\times 5)^{-2} &= \\frac{1}{15^2} = \\frac{1}{225} \\quad (\\text{참}) \\\\\\text{④ } \\sqrt[3]{343}+16^{\\frac{1}{2}} &= \\sqrt[3]{7^3}+(4^2)^{\\frac{1}{2}} = 7+4 = 11 \\quad (\\text{참}) \\\\\\text{⑤ } (5\\times 6)^{\\frac{1}{4}}\\div 10^{\\frac{1}{4}} &= \\left(\\frac{30}{10}\\right)^{\\frac{1}{4}} = 3^{\\frac{1}{4}} \\neq 3 \\quad (\\text{거짓})\\end{aligned}$\n따라서 옳지 않은 것은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수법칙 계산 판별 문항으로 도형이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "지수법칙을 적용한 식의 계산으로 풀이가 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "여러 지수법칙을 정확히 구분하여 계산 오류를 찾는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "0지수, 음의 정수 지수, 유리수 지수의 지수법칙을 각 선택지에 적용하여 등식의 성립 여부를 확인한다.",
    "decisiveStep": "⑤에서 $(5\\times 6)^{\\frac{1}{4}}\\div 10^{\\frac{1}{4}}=3^{\\frac{1}{4}}$임을 계산해 $3$과 다름을 확인한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수법칙",
      "l4": "지수식 계산"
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
            "quote": "다음 중 옳지 않은 것은?"
          }
        ],
        "method": [
          {
            "term": "지수법칙",
            "src": "solution",
            "quote": "\\left(\\frac{30}{10}\\right)^{\\frac{1}{4}}=3^{\\frac{1}{4}}"
          }
        ],
        "given": [
          {
            "term": "지수법칙",
            "src": "stem",
            "quote": "(5\\times 6)^{\\frac{1}{4}}\\div 10^{\\frac{1}{4}}=3"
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
    "content": "$\\log_a 32=5$, $\\log_{\\frac{1}{4}}64=b$일 때, $a^b$의 값은?",
    "choices": [
      "$-8$",
      "$-\\dfrac{1}{8}$",
      "$1$",
      "$\\dfrac{1}{8}$",
      "$8$"
    ],
    "answer": "④",
    "solution": "$\\begin{aligned}\\log_a 32 &= 5 \\implies a^5 = 32 = 2^5 \\implies a = 2 \\quad (a>0,\\; a\\neq 1) \\\\\\log_{\\frac{1}{4}} 64 &= b \\implies \\left(\\frac{1}{4}\\right)^b = 64 \\implies 2^{-2b} = 2^6 \\implies -2b = 6 \\implies b = -3 \\\\a^b &= 2^{-3} = \\frac{1}{8}\\end{aligned}$\n따라서 $a^b$의 값은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그의 정의를 이용한 단순 계산 문항으로 도형이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "로그를 지수 꼴로 바꾸어 계산하는 대수 풀이로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그의 정의를 두 번 적용해 $a^b$를 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "로그의 정의 $\\log_a N=x \\iff a^x=N$을 이용하여 $a$와 $b$를 각각 구한 뒤 $a^b$를 계산한다.",
    "decisiveStep": "$a^5=32$에서 $a=2$, $\\left(\\frac{1}{4}\\right)^b=64$에서 $b=-3$을 구한다.",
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
      "format": "단답 계산형",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "a^b의 값은?"
          }
        ],
        "method": [
          {
            "term": "로그",
            "src": "solution",
            "quote": "a^5=32"
          }
        ],
        "given": [
          {
            "term": "로그",
            "src": "stem",
            "quote": "\\log_a 32=5,\\; \\log_{\\frac{1}{4}}64=b"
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
      "$\\dfrac{13\\pi}{3}$",
      "$\\dfrac{23\\pi}{6}$",
      "$\\dfrac{47\\pi}{9}$",
      "$-\\dfrac{19\\pi}{12}$",
      "$-\\dfrac{32\\pi}{15}$"
    ],
    "answer": "③",
    "solution": "$\\begin{aligned}\\text{① } \\frac{13\\pi}{3} &= 2\\pi \\times 2 + \\frac{\\pi}{3} \\quad (\\text{제1사분면}) \\\\\\text{② } \\frac{23\\pi}{6} &= 2\\pi \\times 1 + \\frac{11\\pi}{6} \\quad (\\text{제4사분면}) \\\\\\text{③ } \\frac{47\\pi}{9} &= 2\\pi \\times 2 + \\frac{11\\pi}{9} \\quad \\left(\\pi < \\frac{11\\pi}{9} < \\frac{3\\pi}{2},\\; \\text{제3사분면}\\right) \\\\\\text{④ } -\\frac{19\\pi}{12} &= 2\\pi \\times (-1) + \\frac{5\\pi}{12} \\quad (\\text{제1사분면}) \\\\\\text{⑤ } -\\frac{32\\pi}{15} &= 2\\pi \\times (-2) + \\frac{28\\pi}{15} \\quad (\\text{제4사분면})\\end{aligned}$\n따라서 동경이 제3사분면에 존재하는 것은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "일반각의 사분면 판별 문항으로 도형이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "각을 $2n\\pi+\\alpha$ 꼴로 변형하여 판별하므로 도형이 불필요하다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "호도법 각을 일반각으로 변환해 사분면을 찾는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "주어진 호도법 각을 $2n\\pi+\\alpha$ ($0\\le \\alpha < 2\\pi$) 꼴로 고쳐 $\\alpha$가 속한 사분면을 판별한다.",
    "decisiveStep": "$\\frac{47\\pi}{9}=4\\pi+\\frac{11\\pi}{9}$에서 $\\pi < \\frac{11\\pi}{9} < \\frac{3\\pi}{2}$임을 확인한다.",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "일반각과 호도법",
      "l4": "동경의 위치"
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
      "format": "객관식 선별형",
      "slots": {
        "goal": [
          {
            "term": "사분면",
            "src": "stem",
            "quote": "동경이 제3사분면에 존재하는 것은?"
          }
        ],
        "method": [
          {
            "term": "일반각",
            "src": "solution",
            "quote": "2\\pi\\times 2 + \\frac{11\\pi}{9}"
          }
        ],
        "given": [
          {
            "term": "호도법",
            "src": "stem",
            "quote": "\\frac{47\\pi}{9}"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/26_강남여고_1학기_중간_고2_대수_유사4/q04-solution.svg",
    "solutionImageCaption": "한 바퀴를 빼도 동경의 방향은 같다."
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
    "content": "원점 $O$와 점 $P(-8,-15)$를 지나는 동경 $OP$가 나타내는 각의 크기를 $\\theta$라고 할 때, $\\tan\\theta\\times(\\sin\\theta+\\cos\\theta)$의 값은?",
    "choices": [
      "$-\\dfrac{255}{136}$",
      "$-\\dfrac{345}{136}$",
      "$-\\dfrac{105}{136}$",
      "$\\dfrac{105}{136}$",
      "$\\dfrac{345}{136}$"
    ],
    "answer": "②",
    "solution": "$r = \\overline{OP} = \\sqrt{(-8)^2+(-15)^2}$\n$=\\sqrt{64+225}=\\sqrt{289}=17$\n$\\sin\\theta=-\\dfrac{15}{17}$, $\\cos\\theta=-\\dfrac{8}{17}$\n$\\tan\\theta=\\dfrac{-15}{-8}=\\dfrac{15}{8}$\n$\\sin\\theta+\\cos\\theta=-\\dfrac{23}{17}$\n따라서 $\\tan\\theta\\times(\\sin\\theta+\\cos\\theta)=-\\dfrac{345}{136}$이므로 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "좌표가 주어진 동경의 삼각함수 값 계산 문항으로 도형이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "삼각함수의 정의에 좌표 값을 대입하여 계산하므로 도형이 불필요하다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "동경 위의 점의 좌표로부터 삼각함수의 값을 계산하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "점 $P(x,y)$에 대해 $r=\\sqrt{x^2+y^2}$을 구하고 $\\sin\\theta=\\frac{y}{r}$, $\\cos\\theta=\\frac{x}{r}$, $\\tan\\theta=\\frac{y}{x}$를 대입한다.",
    "decisiveStep": "$r=17$을 구해 세 삼각함수의 부호와 값을 정확히 구한다.",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 정의",
      "l4": "좌표와 삼각비"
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
            "quote": "\\tan\\theta\\times(\\sin\\theta+\\cos\\theta)의 값은?"
          }
        ],
        "method": [
          {
            "term": "삼각함수",
            "src": "solution",
            "quote": "\\sin\\theta=-\\frac{15}{17}"
          }
        ],
        "given": [
          {
            "term": "좌표",
            "src": "stem",
            "quote": "점 P(-8,-15)를 지나는 동경 OP"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/26_강남여고_1학기_중간_고2_대수_유사4/q05-solution.svg",
    "solutionImageCaption": "왼쪽과 아래의 성분으로 만든 직각삼각형"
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
    "content": "$\\log 5.27=0.7218$일 때, $\\log 5270=a$, $\\log 0.00527=b$이다. $a-b$의 값은?",
    "choices": [
      "$6$",
      "$3$",
      "$1$",
      "$-3$",
      "$-6$"
    ],
    "answer": "①",
    "solution": "$\\begin{aligned}a &= \\log 5270 = \\log(5.27\\times 10^3) = 3 + \\log 5.27 = 3 + 0.7218 \\\\b &= \\log 0.00527 = \\log(5.27\\times 10^{-3}) = -3 + \\log 5.27 = -3 + 0.7218 \\\\a - b &= (3 + 0.7218) - (-3 + 0.7218) = 6\\end{aligned}$\n따라서 $a-b$의 값은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "상용로그의 자릿수 계산 문항으로 도형이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "상용로그의 정수부분과 소수부분 분해로 풀이가 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상용로그의 정수부분 변화를 이용해 차를 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "진수를 $5.27\\times 10^k$ 꼴로 나타내어 상용로그의 정수부분과 소수부분을 구한 뒤 차를 계산한다.",
    "decisiveStep": "$a=3+0.7218$, $b=-3+0.7218$에서 소수부분이 상쇄됨을 확인한다.",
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
            "term": "식의값",
            "src": "stem",
            "quote": "a-b의 값은?"
          }
        ],
        "method": [
          {
            "term": "상용로그",
            "src": "solution",
            "quote": "\\log(5.27\\times 10^3)=3+\\log 5.27"
          }
        ],
        "given": [
          {
            "term": "상용로그",
            "src": "stem",
            "quote": "\\log 5.27=0.7218"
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
    "variationType": "CONCEPT_REWRITE",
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
    "content": "다음 중 옳지 않은 것은?",
    "choices": [
      "함수 $y=2\\sin x$의 정의역은 실수 전체의 집합이고 치역은 $\\{y\\mid -2\\le y\\le 2\\}$이다.",
      "함수 $y=\\tan x$의 치역은 $\\{y\\mid -1\\le y\\le 1\\}$이다.",
      "함수 $y=\\cos x$의 주기는 $2\\pi$이다.",
      "함수 $y=\\tan x$의 그래프는 원점에 대하여 대칭이다.",
      "함수 $y=\\cos x$의 그래프는 $y$축에 대하여 대칭이다."
    ],
    "answer": "②",
    "solution": "$\\begin{aligned}\\text{① } &\\text{함수 } y=2\\sin x\\text{의 정의역은 실수 전체의 집합이고 치역은 } \\{y\\mid -2\\le y\\le 2\\}\\text{이다. (참)} \\\\\\text{② } &\\text{함수 } y=\\tan x\\text{의 치역은 실수 전체의 집합이므로 } \\{y\\mid -1\\le y\\le 1\\}\\text{이 아니다. (거짓)} \\\\\\text{③ } &\\text{함수 } y=\\cos x\\text{의 주기는 } 2\\pi\\text{이다. (참)} \\\\\\text{④ } &\\tan(-x)=-\\tan x\\text{이므로 } y=\\tan x\\text{의 그래프는 원점에 대하여 대칭이다. (참)} \\\\\\text{⑤ } &\\cos(-x)=\\cos x\\text{이므로 } y=\\cos x\\text{의 그래프는 } y\\text{축에 대하여 대칭이다. (참)}\\end{aligned}$\n따라서 옳지 않은 것은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각함수의 기본 성질 판별 문항으로 도형이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "삼각함수의 정의역·치역·주기·대칭성 개념 확인으로 풀이가 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각함수의 기본 성질을 확인하는 개념 문항이다.",
    "level": "하",
    "primaryMethod": "사인, 코사인, 탄젠트 함수의 정의역, 치역, 주기, 대칭성을 비교하여 거짓인 보기를 찾는다.",
    "decisiveStep": "$y=\\tan x$의 치역은 실수 전체의 집합임을 확인한다.",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "삼각함수의 성질",
      "l4": "정의역·치역·주기·대칭"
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
            "quote": "다음 중 옳지 않은 것은?"
          }
        ],
        "method": [
          {
            "term": "치역",
            "src": "solution",
            "quote": "치역은 실수 전체의 집합"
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
    "solutionImage": "assets/images/26_강남여고_1학기_중간_고2_대수_유사4/q07-solution.svg",
    "solutionImageAlt": "탄젠트의 한 가지가 양쪽 세로 점근선 근처에서 제한 없이 위아래로 뻗으므로 치역은 실수 전체이다.",
    "solutionImageCaption": "탄젠트의 가지는 점근선 가까이에서 끝없이 위아래로 뻗는다."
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
    "content": "두 함수 $y=2^x$, $y=16\\times 2^x$의 그래프와 두 직선 $y=1$, $y=8$로 둘러싸인 도형의 넓이는?",
    "choices": [
      "$7$",
      "$14$",
      "$21$",
      "$28$",
      "$35$"
    ],
    "answer": "④",
    "solution": "$\\begin{aligned}y &= 16\\times 2^x = 2^{x+4}\\end{aligned}$\n이므로 함수 $y=16\\times 2^x$의 그래프는 함수 $y=2^x$의 그래프를 $x$축의 방향으로 $-4$만큼 평행이동한 것이다.\n따라서 같은 $y$값에 대하여 두 곡선 사이의 가로 길이가 항상 $4$로 일정하므로, 두 직선 $y=1$, $y=8$로 둘러싸인 도형의 넓이는 밑변의 길이가 $4$, 높이가 $8-1=7$인 직사각형의 넓이와 같다.\n$\\begin{aligned}\\text{넓이} &= 4\\times(8-1) = 4\\times 7 = 28\\end{aligned}$\n따라서 도형의 넓이는 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "평행이동된 두 지수함수 그래프 사이의 넓이를 식으로 구하는 문항으로 발문에 도형이 없다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "평행이동량 $4$와 높이 $7$의 곱으로 넓이가 바로 구해진다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수함수의 평행이동을 이용해 곡선으로 둘러싸인 넓이를 구하는 중 난이도 문항이다.",
    "level": "중",
    "primaryMethod": "$16\\times 2^x=2^{x+4}$로 변형하여 $x$축 방향 평행이동량을 구하고 직사각형 넓이로 치환한다.",
    "decisiveStep": "모든 $y\\in[1,8]$에서 두 곡선의 $x$좌표 차가 $4$로 일정함을 이용한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "평행이동",
      "l4": "도형의 넓이"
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
            "quote": "둘러싸인 도형의 넓이는?"
          }
        ],
        "method": [
          {
            "term": "평행이동",
            "src": "solution",
            "quote": "x축의 방향으로 -4만큼 평행이동"
          }
        ],
        "given": [
          {
            "term": "지수함수",
            "src": "stem",
            "quote": "y=2^x,\\; y=16\\times 2^x"
          }
        ],
        "condition": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "두 직선 y=1, y=8"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "image": "assets/images/26_강남여고_1학기_중간_고2_대수_유사4/q08-problem.svg",
    "imageAlt": "두 지수곡선은 수평으로 어긋나 있으며 높이 1과 높이 8의 수평선이 두 곡선 사이의 부분을 닫는다.",
    "solutionImage": "assets/images/26_강남여고_1학기_중간_고2_대수_유사4/q08-solution.svg",
    "solutionImageAlt": "중간 높이에서도 두 곡선 사이의 가로 폭은 4로 같고, 높이 범위는 1에서 8이다.",
    "solutionImageCaption": "중간 높이에서도 두 곡선 사이의 가로 폭은 4로 같고, 높이 범위는 1에서 8이다."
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
    "content": "함수 $y=4^x$의 그래프를 직선 $y=x$에 대하여 대칭이동한 후, $x$축의 방향으로 $a$만큼, $y$축의 방향으로 $-5$만큼 평행이동한 그래프는 점 $(20,-3)$을 지나고, 이 그래프의 점근선은 직선 $x=b$이다. $ab$의 값은? (단, $a,b$는 상수이다.)",
    "choices": [
      "$-16$",
      "$-8$",
      "$4$",
      "$8$",
      "$16$"
    ],
    "answer": "⑤",
    "solution": "함수 $y=4^x$의 그래프를 직선 $y=x$에 대하여 대칭이동하면 $y=\\log_4 x$이다.\n이를 $x$축의 방향으로 $a$만큼, $y$축의 방향으로 $-5$만큼 평행이동한 함수의 식은\n$\\begin{aligned}y &= \\log_4(x-a) - 5\\end{aligned}$\n이 그래프가 점 $(20,-3)$을 지나므로\n$\\begin{aligned}-3 &= \\log_4(20-a) - 5 \\\\\\log_4(20-a) &= 2 \\implies 20-a = 4^2 = 16 \\implies a = 4\\end{aligned}$\n또한 $y=\\log_4(x-4)-5$의 점근선은 $x=4$이므로 $b=4$이다.\n$\\begin{aligned}ab &= 4\\times 4 = 16\\end{aligned}$\n따라서 $ab$의 값은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그함수의 대칭·평행이동과 점근선을 식으로 다루는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형과 점 대입으로 미지수 $a,b$가 결정된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수함수의 역함수와 평행이동, 점근선을 함께 묻는 중 난이도 문항이다.",
    "level": "중",
    "primaryMethod": "역함수 대칭이동으로 $y=\\log_4 x$를 얻고 평행이동 식에 점 $(20,-3)$과 점근선 조건을 적용한다.",
    "decisiveStep": "$\\log_4(20-a)=2$에서 $a=4$를 구하고 점근선 $x=a$에서 $b=4$를 구한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "평행이동과 대칭이동",
      "l4": "점근선"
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
            "quote": "ab의 값은?"
          }
        ],
        "method": [
          {
            "term": "대칭이동",
            "src": "stem",
            "quote": "직선 y=x에 대하여 대칭이동"
          },
          {
            "term": "평행이동",
            "src": "stem",
            "quote": "x축의 방향으로 a만큼, y축의 방향으로 -5만큼 평행이동"
          }
        ],
        "given": [
          {
            "term": "지수함수",
            "src": "stem",
            "quote": "함수 y=4^x의 그래프"
          }
        ],
        "condition": [
          {
            "term": "점근선",
            "src": "stem",
            "quote": "점근선은 직선 x=b"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/26_강남여고_1학기_중간_고2_대수_유사4/q09-solution.svg",
    "solutionImageCaption": "옮긴 로그 곡선의 지정점과 세로 점근선"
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
    "content": "$1$이 아닌 양수 $a$와 자연수 $n$에 대하여 $f(n)=\\sqrt{\\sqrt[3]{a^2\\sqrt{a^{n+1}}}}$일 때, $\\dfrac{f(1)\\times f(3)}{f(5)}$의 값은?",
    "choices": [
      "$\\sqrt[3]{a}$",
      "$\\sqrt[4]{a^3}$",
      "$\\sqrt[3]{a^2}$",
      "$\\sqrt[6]{a^5}$",
      "$\\sqrt[12]{a^{11}}$"
    ],
    "answer": "①",
    "solution": "$\\begin{aligned}f(n) &= \\sqrt{\\sqrt[3]{a^2\\cdot a^{\\frac{n+1}{2}}}} = \\left(a^{2+\\frac{n+1}{2}}\\right)^{\\frac{1}{6}} = a^{\\frac{n+5}{12}} \\\\\\frac{f(1)\\times f(3)}{f(5)} &= \\frac{a^{\\frac{6}{12}}\\times a^{\\frac{8}{12}}}{a^{\\frac{10}{12}}} = a^{\\frac{6+8-10}{12}} = a^{\\frac{4}{12}} = a^{\\frac{1}{3}} = \\sqrt[3]{a}\\end{aligned}$\n따라서 구하는 값은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "거듭제곱근 식을 유리수 지수로 고쳐 계산하는 문항으로 도형이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "유리수 지수법칙으로 풀이가 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다중 근호를 유리수 지수로 정리하는 기본~중 난이도 문항이다.",
    "level": "중",
    "primaryMethod": "다중 거듭제곱근으로 표현된 $f(n)$을 $a$의 유리수 지수 꼴로 정리한 뒤 지수법칙을 적용한다.",
    "decisiveStep": "$f(n)=a^{\\frac{n+5}{12}}$임을 정리한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "거듭제곱근의 성질",
      "l4": "유리수 지수 변환"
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
            "quote": "\\frac{f(1)\\times f(3)}{f(5)}의 값은?"
          }
        ],
        "method": [
          {
            "term": "지수법칙",
            "src": "solution",
            "quote": "a^{\\frac{n+5}{12}}"
          }
        ],
        "given": [
          {
            "term": "거듭제곱근",
            "src": "stem",
            "quote": "f(n)=\\sqrt{\\sqrt[3]{a^2\\sqrt{a^{n+1}}}}"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "1이 아닌 양수 a와 자연수 n"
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
    "content": "자연수 $n$에 대하여 $\\sqrt[3]{\\dfrac{54}{n}}$이 자연수가 되도록 하는 모든 $n$의 값의 합은?",
    "choices": [
      "$27$",
      "$29$",
      "$54$",
      "$56$",
      "$60$"
    ],
    "answer": "④",
    "solution": "$54=2\\times 3^3$이고 $\\sqrt[3]{\\dfrac{54}{n}}$이 자연수가 되려면 $\\dfrac{54}{n}$이 자연수의 세제곱이어야 한다.\n$\\begin{aligned}\\frac{54}{n} &= 1^3 \\implies n = 54 \\\\\\frac{54}{n} &= 3^3 \\implies n = 2\\end{aligned}$\n따라서 모든 자연수 $n$의 값의 합은 $54+2=56$이므로 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "정수론적 세제곱수 조건 판별 문항으로 도형이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "소인수분해와 약수 나열로 풀이가 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "소인수분해를 이용해 세제곱근이 자연수가 되는 조건을 찾는 중 난이도 문항이다.",
    "level": "중",
    "primaryMethod": "$54$를 소인수분해하여 $\\frac{54}{n}$이 세제곱수가 되도록 하는 $n$을 모두 찾는다.",
    "decisiveStep": "$54=2\\times 3^3$의 약수 중 세제곱수는 $1$과 $27$뿐임을 파악한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "거듭제곱근",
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
            "term": "소인수분해",
            "src": "solution",
            "quote": "54=2\\times 3^3"
          }
        ],
        "given": [
          {
            "term": "거듭제곱근",
            "src": "stem",
            "quote": "\\sqrt[3]{\\frac{54}{n}}"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "자연수 n에 대하여"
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
    "content": "$1$이 아닌 두 양수 $a,b$에 대하여 $\\dfrac{\\log_7 a}{\\log_7 b}=\\dfrac{5}{3}$일 때, $b^{\\log_a \\frac{1}{32}}$의 값은?",
    "choices": [
      "$\\dfrac{1}{4}$",
      "$\\dfrac{1}{8}$",
      "$\\dfrac{1}{16}$",
      "$4$",
      "$8$"
    ],
    "answer": "②",
    "solution": "$\\begin{aligned}\\frac{\\log_7 a}{\\log_7 b} &= \\log_b a = \\frac{5}{3} \\implies \\log_a b = \\frac{3}{5} \\\\b^{\\log_a \\frac{1}{32}} &= \\left(\\frac{1}{32}\\right)^{\\log_a b} = (2^{-5})^{\\frac{3}{5}} = 2^{-3} = \\frac{1}{8}\\end{aligned}$\n따라서 구하는 값은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "밑변환 공식과 로그의 성질을 이용한 계산 문항으로 도형이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "밑변환과 지수-로그 교환 성질로 풀이가 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑변환 공식과 $a^{\\log_c b}=b^{\\log_c a}$ 성질을 결합한 중 난이도 문항이다.",
    "level": "중",
    "primaryMethod": "로그의 밑변환 공식으로 $\\log_a b$의 값을 구한 뒤 $b^{\\log_a c}=c^{\\log_a b}$ 성질을 적용한다.",
    "decisiveStep": "$\\log_a b=\\frac{3}{5}$을 구해 $b^{\\log_a \\frac{1}{32}}=\\left(\\frac{1}{32}\\right)^{\\frac{3}{5}}$로 변환한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "밑변환 공식"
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
            "quote": "b^{\\log_a \\frac{1}{32}}의 값은?"
          }
        ],
        "method": [
          {
            "term": "밑변환",
            "src": "solution",
            "quote": "\\frac{\\log_7 a}{\\log_7 b}=\\log_b a"
          }
        ],
        "given": [
          {
            "term": "로그",
            "src": "stem",
            "quote": "\\frac{\\log_7 a}{\\log_7 b}=\\frac{5}{3}"
          }
        ],
        "condition": [
          {
            "term": "양수",
            "src": "stem",
            "quote": "1이 아닌 두 양수 a,b"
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
    "content": "부등식 $n\\le \\log 18^{12}<n+1$을 만족시키는 자연수 $n$의 값은? (단, $\\log 2=0.3010$, $\\log 3=0.4771$로 계산한다.)",
    "choices": [
      "$13$",
      "$14$",
      "$15$",
      "$16$",
      "$17$"
    ],
    "answer": "③",
    "solution": "$\\begin{aligned}\\log 18^{12} &= 12\\log(2\\times 3^2) = 12(\\log 2 + 2\\log 3) \\\\&= 12(0.3010 + 2\\times 0.4771) \\\\&= 12\\times 1.2552 = 15.0624\\end{aligned}$\n$15\\le 15.0624 < 16$이므로 $n=15$이다. 따라서 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "상용로그 값 근사 계산 문항으로 도형이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "로그의 성질을 이용한 수치 곱셈으로 풀이가 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그 성질을 이용해 상용로그의 정수부분을 구하는 중 난이도 문항이다.",
    "level": "중",
    "primaryMethod": "$\\log 18^{12}=12(\\log 2+2\\log 3)$으로 전개해 정수부분 $n$을 구한다.",
    "decisiveStep": "$12\\times 1.2552=15.0624$에서 정수부분이 $15$임을 확인한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "상용로그",
      "l4": "상용로그의 정수부분"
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
            "term": "자연수",
            "src": "stem",
            "quote": "자연수 n의 값은?"
          }
        ],
        "method": [
          {
            "term": "상용로그",
            "src": "solution",
            "quote": "12(\\log 2+2\\log 3)"
          }
        ],
        "given": [
          {
            "term": "부등식",
            "src": "stem",
            "quote": "n\\le \\log 18^{12}<n+1"
          }
        ],
        "condition": []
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
    "content": "$\\pi<\\theta<\\dfrac{3}{2}\\pi$이고 $\\sin\\theta-\\cos\\theta=\\dfrac{1}{3}$일 때, $\\sin\\theta+\\cos\\theta$의 값은?",
    "choices": [
      "$-\\dfrac{17}{9}$",
      "$-\\dfrac{\\sqrt{17}}{3}$",
      "$\\dfrac{\\sqrt{17}}{3}$",
      "$\\dfrac{17}{9}$",
      "$\\sqrt{17}$"
    ],
    "answer": "②",
    "solution": "$\\sin\\theta-\\cos\\theta=\\dfrac13$의 양변을 제곱한다.\n$1-2\\sin\\theta\\cos\\theta=\\dfrac19$\n따라서 $2\\sin\\theta\\cos\\theta=\\dfrac89$이다.\n$(\\sin\\theta+\\cos\\theta)^2=1+2\\sin\\theta\\cos\\theta=\\dfrac{17}{9}$\n$\\pi<\\theta<\\dfrac32\\pi$이므로 $\\sin\\theta<0$, $\\cos\\theta<0$이다.\n따라서 $\\sin\\theta+\\cos\\theta=-\\dfrac{\\sqrt{17}}3$이므로 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각함수 사이의 관계를 이용한 식의 값 계산 문항으로 도형이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈공식 변형과 사분면 부호 판정으로 풀이가 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합·차 관계식과 사분면 부호 조건을 함께 적용하는 중 난이도 문항이다.",
    "level": "중",
    "primaryMethod": "$\\sin^2\\theta+\\cos^2\\theta=1$과 곱셈공식을 이용해 $(\\sin\\theta+\\cos\\theta)^2$을 구하고 제3사분면 부호 조건으로 부호를 결정한다.",
    "decisiveStep": "$\\pi<\\theta<\\frac{3}{2}\\pi$에서 $\\sin\\theta+\\cos\\theta<0$임을 판단한다.",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수 사이의 관계",
      "l4": "부호 판정"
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
            "quote": "\\sin\\theta+\\cos\\theta의 값은?"
          }
        ],
        "method": [
          {
            "term": "삼각함수의상호관계",
            "src": "solution",
            "quote": "\\sin^2\\theta+2\\sin\\theta\\cos\\theta+\\cos^2\\theta"
          }
        ],
        "given": [
          {
            "term": "등식",
            "src": "stem",
            "quote": "\\sin\\theta-\\cos\\theta=\\frac{1}{3}"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "stem",
            "quote": "\\pi<\\theta<\\frac{3}{2}\\pi"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/26_강남여고_1학기_중간_고2_대수_유사4/q14-solution.svg",
    "solutionImageCaption": "제3사분면에서 가로 성분과 세로 성분은 모두 음수이다."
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
    "content": "함수 $y=-4\\tan\\dfrac{x}{3}$에 대한 설명으로 옳은 것만을 <보기>에서 있는 대로 고른 것은?\n[보기]\nㄱ. 함수 $y=-4\\tan\\dfrac{x}{3}$의 그래프를 $x$축의 방향으로 $\\dfrac{\\pi}{2}$만큼 평행이동하면 $y=-4\\tan\\left(\\dfrac{x}{3}-\\dfrac{\\pi}{2}\\right)$이다.\nㄴ. 함수 $y=-4\\tan\\dfrac{x}{3}$의 주기는 $3\\pi$이다.\nㄷ. 함수 $y=-4\\tan\\dfrac{x}{3}$의 점근선의 방정식은 $x=3n\\pi+\\dfrac{\\pi}{2}$ ($n$은 정수)이다.\nㄹ. 함수 $y=-4\\tan\\dfrac{x}{3}$의 최댓값은 $4$, 최솟값은 $-4$이다.",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "②",
    "solution": "$\\begin{aligned}\\text{ㄱ. } &x\\text{ 대신 } x-\\frac{\\pi}{2}\\text{를 대입하면 } y=-4\\tan\\frac{1}{3}\\left(x-\\frac{\\pi}{2}\\right)=-4\\tan\\left(\\frac{x}{3}-\\frac{\\pi}{6}\\right)\\text{이므로 거짓이다.} \\\\\\text{ㄴ. } &\\text{주기는 } \\frac{\\pi}{\\left|\\frac{1}{3}\\right|} = 3\\pi\\text{이므로 참이다.} \\\\\\text{ㄷ. } &\\frac{x}{3} = n\\pi + \\frac{\\pi}{2}\\text{에서 점근선의 방정식은 } x=3n\\pi+\\frac{3\\pi}{2}\\; (n\\text{은 정수})\\text{이므로 거짓이다.} \\\\\\text{ㄹ. } &\\text{탄젠트함수는 최댓값과 최솟값이 존재하지 않으므로 거짓이다.}\\end{aligned}$\n따라서 옳은 것은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "탄젠트함수의 평행이동·주기·점근선·치역을 판별하는 문항으로 도형이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "탄젠트함수의 대수적 성질 적용으로 풀이가 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "탄젠트함수의 여러 성질을 합답형으로 정확히 판별해야 하는 중 난이도 문항이다.",
    "level": "중",
    "primaryMethod": "탄젠트함수 $y=a\\tan(bx)$의 평행이동, 주기 $\\frac{\\pi}{|b|}$, 점근선, 최댓값·최솟값 유무를 각각 검증한다.",
    "decisiveStep": "$x$축 평행이동 시 계수 $\\frac{1}{3}$이 곱해짐과 점근선 $\\frac{x}{3}=n\\pi+\\frac{\\pi}{2}$를 정확히 계산한다.",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "탄젠트함수의 그래프",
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
      "format": "합답형(ㄱㄴㄷ)",
      "slots": {
        "goal": [
          {
            "term": "판정",
            "src": "stem",
            "quote": "옳은 것만을 <보기>에서 있는 대로 고른 것은?"
          }
        ],
        "method": [
          {
            "term": "주기",
            "src": "solution",
            "quote": "\\frac{\\pi}{|\\frac{1}{3}|}=3\\pi"
          },
          {
            "term": "점근선",
            "src": "solution",
            "quote": "\\frac{x}{3}=n\\pi+\\frac{\\pi}{2}"
          }
        ],
        "given": [
          {
            "term": "삼각함수",
            "src": "stem",
            "quote": "y=-4\\tan\\frac{x}{3}"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/26_강남여고_1학기_중간_고2_대수_유사4/q15-solution.svg",
    "solutionImageAlt": "인접한 두 점근선 x=−3π/2, x=3π/2 사이의 하강 가지, 그 간격은 3π이다.",
    "solutionImageCaption": "인접한 두 점근선 x=−3π/2, x=3π/2 사이의 하강 가지, 그 간격은 3π이다."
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
    "content": "지수함수 $y=3^{\\frac{x}{2}}$의 그래프와 $x$축, $y$축 및 직선 $x=4$로 둘러싸인 도형과 그 내부에 있는 점 중 $x$좌표와 $y$좌표가 모두 정수인 점의 개수는?",
    "choices": [
      "$20$",
      "$21$",
      "$22$",
      "$23$",
      "$24$"
    ],
    "answer": "⑤",
    "solution": "$0\\le x\\le 4$인 정수 $x$에 대하여 $0\\le y\\le 3^{\\frac{x}{2}}$을 만족시키는 정수 $y$의 개수를 세면 다음과 같다.\n$\\begin{aligned}x=0 &: \\; 0\\le y\\le 1 \\implies 0,\\; 1 \\quad (2\\text{개}) \\\\x=1 &: \\; 0\\le y\\le \\sqrt{3}\\approx 1.732 \\implies 0,\\; 1 \\quad (2\\text{개}) \\\\x=2 &: \\; 0\\le y\\le 3 \\implies 0,\\; 1,\\; 2,\\; 3 \\quad (4\\text{개}) \\\\x=3 &: \\; 0\\le y\\le 3\\sqrt{3}\\approx 5.196 \\implies 0,\\; 1,\\; 2,\\; 3,\\; 4,\\; 5 \\quad (6\\text{개}) \\\\x=4 &: \\; 0\\le y\\le 9 \\implies 0,\\; 1,\\; \\dots,\\; 9 \\quad (10\\text{개})\\end{aligned}$\n따라서 구하는 격자점의 개수는 $2+2+4+6+10=24$이므로 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "정수 좌표 점의 개수를 세는 문항으로 발문에 도형이 없다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "정수 $x$별로 $y$의 범위를 직접 세는 대수적 풀이로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수함수의 함숫값 범위를 이용해 격자점 개수를 세는 중 난이도 문항이다.",
    "level": "중",
    "primaryMethod": "경계 포함 영역 $0\\le x\\le 4$, $0\\le y\\le 3^{\\frac{x}{2}}$에서 각 정수 $x$에 대응하는 정수 $y$의 개수를 합산한다.",
    "decisiveStep": "$x=1,3$일 때 $\\sqrt{3}\\approx 1.732$, $3\\sqrt{3}\\approx 5.196$의 정수부분을 정확히 구한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 그래프",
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
            "term": "개수",
            "src": "stem",
            "quote": "정수인 점의 개수는?"
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "2+2+4+6+10=24"
          }
        ],
        "given": [
          {
            "term": "지수함수",
            "src": "stem",
            "quote": "지수함수 y=3^{\\frac{x}{2}}의 그래프"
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
    "image": "assets/images/26_강남여고_1학기_중간_고2_대수_유사4/q16-problem.svg",
    "imageAlt": "지수곡선은 높이 1에서 세로축과 만난다. 곡선의 아래쪽과 가로축 사이에서 오른쪽 경계는 x=4이다.",
    "solutionImage": "assets/images/26_강남여고_1학기_중간_고2_대수_유사4/q16-solution.svg",
    "solutionImageAlt": "정수 좌표인 점을 x=0,1,2,3,4 다섯 열로 세면 각각 2,2,4,6,10개이다.",
    "solutionImageCaption": "정수 좌표인 점을 x=0,1,2,3,4 다섯 열로 세면 각각 2,2,4,6,10개이다."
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
    "content": "곡선 $y=\\log_a x$ $(a>1)$이 $x$축, 직선 $y=4$와 만나는 점을 각각 $A,B$라 하고, 점 $B$에서 $x$축, $y$축에 내린 수선의 발을 각각 $C,D$라 하자. 사각형 $ACBD$의 넓이가 $62$일 때, 사각형 $ACBD$의 둘레의 길이는 $b+\\sqrt{c}$이다. $\\dfrac{b+c}{a^2}$의 값은? (단, $b,c$는 유리수이다.)",
    "choices": [
      "$11$",
      "$13$",
      "$15$",
      "$17$",
      "$19$"
    ],
    "answer": "②",
    "solution": "곡선 $y=\\log_a x$의 $x$절편은 $A(1,0)$이고, $y=4$일 때 $x=a^4$이므로 $B(a^4,4)$, $C(a^4,0)$, $D(0,4)$이다.\n사각형 $ACBD$는 $\\overline{BD}\\parallel\\overline{AC}$인 사다리꼴이므로\n$\\begin{aligned}\\text{넓이} &= \\frac{1}{2}\\{(a^4-1)+a^4\\}\\times 4 = 2(2a^4-1) = 62 \\\\2a^4 - 1 &= 31 \\implies a^4 = 16 \\implies a = 2 \\quad (a>1)\\end{aligned}$\n각 변의 길이는 $\\overline{AC}=15$, $\\overline{BC}=4$, $\\overline{BD}=16$, $\\overline{DA}=\\sqrt{1^2+4^2}=\\sqrt{17}$이므로 둘레의 길이는\n$\\begin{aligned}15+4+16+\\sqrt{17} &= 35+\\sqrt{17}\\end{aligned}$\n따라서 $b=35$, $c=17$이므로\n$\\begin{aligned}\\frac{b+c}{a^2} &= \\frac{35+17}{2^2} = \\frac{52}{4} = 13\\end{aligned}$\n따라서 구하는 값은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "좌표평면 위의 점으로 이루어진 사다리꼴의 넓이와 둘레를 구하는 문항으로 발문에 도형이 없다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "네 꼭짓점의 좌표를 구해 사다리꼴 넓이와 피타고라스 정리로 둘레를 계산하므로 도형이 불필요하다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그함수 그래프 위의 점으로 사다리꼴의 넓이와 둘레를 구하는 중 난이도 문항이다.",
    "level": "중",
    "primaryMethod": "네 점 $A,B,C,D$의 좌표를 $a$로 나타낸 뒤 사다리꼴의 넓이 조건으로 $a$를 구하고 둘레를 계산한다.",
    "decisiveStep": "사다리꼴 $ACBD$의 넓이 $2(2a^4-1)=62$에서 $a=2$를 구한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 그래프",
      "l4": "도형의 넓이와 둘레"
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
            "quote": "\\frac{b+c}{a^2}의 값은?"
          }
        ],
        "method": [
          {
            "term": "사다리꼴",
            "src": "solution",
            "quote": "\\frac{1}{2}\\{(a^4-1)+a^4\\}\\times 4=62"
          }
        ],
        "given": [
          {
            "term": "로그함수",
            "src": "stem",
            "quote": "곡선 y=\\log_a x (a>1)"
          }
        ],
        "condition": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "사각형 ACBD의 넓이가 62"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/26_강남여고_1학기_중간_고2_대수_유사4/q17-solution.svg",
    "solutionImageCaption": "로그 곡선의 기준점과 사다리꼴 ACBD"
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
    "content": "배양기에 들어있는 어느 미생물을 관찰하기 시작한 지 $x$시간 후의 미생물의 수를 $f(x)$라 하면 $f(x)=k\\times 2^{\\frac{x}{a}}$ ($a,k$는 실수)인 관계가 성립한다고 한다. 미생물의 수가 $16$배로 증가하는 데 $12$시간이 걸린다고 할 때, 미생물의 수가 $128$배로 증가하는 데 걸리는 시간은?",
    "choices": [
      "$15$시간",
      "$18$시간",
      "$21$시간",
      "$24$시간",
      "$27$시간"
    ],
    "answer": "③",
    "solution": "초기 미생물의 수는 $f(0)=k$이다. $12$시간 후 $16$배가 되므로\n$\\begin{aligned}f(12) &= k\\times 2^{\\frac{12}{a}} = 16k \\implies 2^{\\frac{12}{a}} = 2^4 \\implies \\frac{12}{a} = 4 \\implies a = 3\\end{aligned}$\n미생물의 수가 $128$배가 되는 시간을 $t$시간이라 하면\n$\\begin{aligned}f(t) &= k\\times 2^{\\frac{t}{3}} = 128k \\implies 2^{\\frac{t}{3}} = 2^7 \\implies \\frac{t}{3} = 7 \\implies t = 21\\end{aligned}$\n따라서 걸리는 시간은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수함수 실생활 문장제 문항으로 도형이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "지수방정식 풀이로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수함수 관계식에서 상수 $a$를 구해 목표 시간을 계산하는 중 난이도 문항이다.",
    "level": "중",
    "primaryMethod": "초기값 $f(0)=k$를 기준으로 $f(12)=16k$에서 $a$를 구한 뒤 $f(t)=128k$를 푼다.",
    "decisiveStep": "$2^{\\frac{12}{a}}=2^4$에서 $a=3$을 구한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 활용",
      "l4": "실생활 문제"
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
            "term": "미지수",
            "src": "stem",
            "quote": "증가하는 데 걸리는 시간은?"
          }
        ],
        "method": [
          {
            "term": "지수방정식",
            "src": "solution",
            "quote": "2^{\\frac{12}{a}}=2^4"
          }
        ],
        "given": [
          {
            "term": "지수함수",
            "src": "stem",
            "quote": "f(x)=k\\times 2^{\\frac{x}{a}}"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "a,k는 실수"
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
    "content": "그림과 같이 중심이 $O$이고 반지름의 길이가 $r$인 부채꼴 $OAB$에 대하여 선분 $OA$를 $3:1$로 내분하는 점을 $P$라 하고, 중심이 $O$이고 반지름의 길이가 $\\overline{OP}$인 원이 선분 $OB$와 만나는 점을 $Q$라 하자. 호 $AB$, 호 $PQ$와 두 선분 $AP, BQ$로 둘러싸인 부분의 둘레의 길이가 $10$, 넓이가 $\\dfrac{21}{4}$일 때, 모든 $r$의 값의 곱은?",
    "choices": [
      "$84$",
      "$88$",
      "$92$",
      "$96$",
      "$100$"
    ],
    "answer": "①",
    "solution": "부채꼴 $OAB$의 중심각의 크기를 $\\theta$라 하면, $\\overline{OP}=\\overline{OQ}=\\dfrac{3}{4}r$, $\\overline{AP}=\\overline{BQ}=\\dfrac{1}{4}r$이다.\n둘레의 길이가 $10$이므로\n$\\begin{aligned}r\\theta + \\frac{3}{4}r\\theta + \\frac{1}{4}r + \\frac{1}{4}r &= 10 \\\\\\frac{7}{4}r\\theta + \\frac{1}{2}r &= 10 \\quad \\cdots \\text{㉠}\\end{aligned}$\n넓이가 $\\dfrac{21}{4}$이므로\n$\\begin{aligned}\\frac{1}{2}r^2\\theta - \\frac{1}{2}\\left(\\frac{3}{4}r\\right)^2\\theta &= \\frac{21}{4} \\\\\\frac{7}{32}r^2\\theta &= \\frac{21}{4} \\implies \\frac{7}{4}r\\theta = \\frac{42}{r} \\quad \\cdots \\text{㉡}\\end{aligned}$\n㉡을 ㉠에 대입하면\n$\\begin{aligned}\\frac{42}{r} + \\frac{1}{2}r &= 10 \\\\r^2 - 20r + 84 &= 0 \\\\(r-6)(r-14) &= 0 \\implies r = 6 \\text{ 또는 } r = 14\\end{aligned}$\n($r=6$일 때 $\\theta=\\frac{2}{3}$, $r=14$일 때 $\\theta=\\frac{6}{49}$로 모두 $0<\\theta<2\\pi$를 만족한다.)\n따라서 모든 $r$의 값의 곱은 $6\\times 14=84$이므로 ①이다.",
    "questionPlan": {
      "engine": "construction-spike-v1",
      "kind": "PLANE_FIGURE_v1",
      "width": 320,
      "height": 220,
      "viewBox": [
        -1,
        -1,
        7.2,
        5.2
      ],
      "points": [
        {
          "id": "O",
          "x": 0,
          "y": 0,
          "label": "O",
          "labelOffset": [
            -0.35,
            -0.35
          ]
        },
        {
          "id": "A",
          "x": 6,
          "y": 0,
          "label": "A",
          "labelOffset": [
            0.25,
            -0.25
          ]
        },
        {
          "id": "B",
          "x": 4.715,
          "y": 3.71,
          "label": "B",
          "labelOffset": [
            0.25,
            0.25
          ]
        },
        {
          "id": "P",
          "x": 4.5,
          "y": 0,
          "label": "P",
          "labelOffset": [
            0,
            -0.35
          ]
        },
        {
          "id": "Q",
          "x": 3.536,
          "y": 2.783,
          "label": "Q",
          "labelOffset": [
            -0.25,
            0.25
          ]
        }
      ],
      "segments": [
        {
          "from": "O",
          "to": "A"
        },
        {
          "from": "O",
          "to": "B"
        }
      ],
      "arcs": [
        {
          "center": "O",
          "radius": 6,
          "startAngleDeg": 0,
          "endAngleDeg": 38.2
        },
        {
          "center": "O",
          "radius": 4.5,
          "startAngleDeg": 0,
          "endAngleDeg": 38.2
        }
      ],
      "labels": [
        {
          "x": 2.25,
          "y": -0.45,
          "text": "r"
        }
      ]
    },
    "solutionPlan": {
      "engine": "construction-spike-v1",
      "kind": "PLANE_FIGURE_v1",
      "width": 320,
      "height": 220,
      "viewBox": [
        -1,
        -1,
        7.2,
        5.2
      ],
      "points": [
        {
          "id": "O",
          "x": 0,
          "y": 0,
          "label": "O",
          "labelOffset": [
            -0.35,
            -0.35
          ]
        },
        {
          "id": "A",
          "x": 6,
          "y": 0,
          "label": "A",
          "labelOffset": [
            0.25,
            -0.25
          ]
        },
        {
          "id": "B",
          "x": 4.715,
          "y": 3.71,
          "label": "B",
          "labelOffset": [
            0.25,
            0.25
          ]
        },
        {
          "id": "P",
          "x": 4.5,
          "y": 0,
          "label": "P",
          "labelOffset": [
            0,
            -0.35
          ]
        },
        {
          "id": "Q",
          "x": 3.536,
          "y": 2.783,
          "label": "Q",
          "labelOffset": [
            -0.25,
            0.25
          ]
        }
      ],
      "segments": [
        {
          "from": "O",
          "to": "A"
        },
        {
          "from": "O",
          "to": "B"
        }
      ],
      "arcs": [
        {
          "center": "O",
          "radius": 6,
          "startAngleDeg": 0,
          "endAngleDeg": 38.2
        },
        {
          "center": "O",
          "radius": 4.5,
          "startAngleDeg": 0,
          "endAngleDeg": 38.2
        }
      ],
      "labels": [
        {
          "x": 2.25,
          "y": -0.45,
          "text": "r"
        }
      ]
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "내분점과 동심원 호의 둘레·넓이를 연립방정식으로 풀어 두 근을 검증하는 중상 난이도 문항이다.",
    "level": "중상",
    "primaryMethod": "부채꼴의 호의 길이 $l=r\\theta$와 넓이 $S=\\frac{1}{2}r^2\\theta$를 연립하여 $r$에 대한 이차방정식을 세운다.",
    "decisiveStep": "넓이 식 $\\frac{7}{32}r^2\\theta=\\frac{21}{4}$에서 $\\frac{7}{4}r\\theta=\\frac{42}{r}$를 얻어 둘레 식에 대입한다.",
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
      "format": "곱 구하기",
      "slots": {
        "goal": [
          {
            "term": "곱",
            "src": "stem",
            "quote": "모든 r의 값의 곱은?"
          }
        ],
        "method": [
          {
            "term": "연립방정식",
            "src": "solution",
            "quote": "\\frac{42}{r}+\\frac{1}{2}r=10"
          }
        ],
        "given": [
          {
            "term": "부채꼴",
            "src": "stem",
            "quote": "반지름의 길이가 r인 부채꼴 OAB"
          }
        ],
        "condition": [
          {
            "term": "비례",
            "src": "stem",
            "quote": "선분 OA를 3:1로 내분하는 점 P"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/26_강남여고_1학기_중간_고2_대수_유사4/q19-solution.svg",
    "solutionImageAlt": "바깥 호의 길이 rθ, 안쪽 호의 길이 3rθ/4이며 직선 부분 AP와 BQ의 길이는 각각 r/4이다.",
    "solutionImageCaption": "바깥 호의 길이 rθ, 안쪽 호의 길이 3rθ/4이며 직선 부분 AP와 BQ의 길이는 각각 r/4이다."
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
    "content": "직선 $y=-\\dfrac{2}{3}x+\\dfrac{4}{3}$를 $l$이라 하자. 직선 $l$이 $x$축의 양의 방향과 이루는 둔각의 크기를 $\\theta$라 할 때, $\\sin(\\pi+\\theta)\\times\\sin\\left(\\theta-\\dfrac{3}{2}\\pi\\right)=\\dfrac{q}{p}$이다. $pq$의 값은? (단, $p$와 $q$는 서로소인 자연수이다.)",
    "choices": [
      "$-78$",
      "$-39$",
      "$39$",
      "$52$",
      "$78$"
    ],
    "answer": "⑤",
    "solution": "직선 $l$의 기울기가 $-\\dfrac{2}{3}$이므로 $\\tan\\theta=-\\dfrac{2}{3}$이고, $\\dfrac{\\pi}{2}<\\theta<\\pi$이다.\n제2사분면의 각 $\\theta$에 대하여 $\\sin\\theta=\\dfrac{2}{\\sqrt{13}}$, $\\cos\\theta=-\\dfrac{3}{\\sqrt{13}}$이다.\n$\\begin{aligned}\\sin(\\pi+\\theta)\\times\\sin\\left(\\theta-\\frac{3}{2}\\pi\\right) &= (-\\sin\\theta)\\times(\\cos\\theta) = -\\sin\\theta\\cos\\theta \\\\&= -\\left(\\frac{2}{\\sqrt{13}}\\right)\\left(-\\frac{3}{\\sqrt{13}}\\right) = \\frac{6}{13}\\end{aligned}$\n따라서 $p=13$, $q=6$이므로 $pq=13\\times 6=78$이다. 즉, ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "직선의 기울기와 각변환 공식을 이용한 계산 문항으로 도형이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "각변환과 탄젠트 값에서 사인·코사인 계산으로 풀이가 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선의 기울기와 각변환 공식을 결합한 중상 난이도 문항이다.",
    "level": "중상",
    "primaryMethod": "직선의 기울기에서 $\\tan\\theta$와 사분면을 구하고 각변환 공식으로 식을 간단히 한 뒤 대입한다.",
    "decisiveStep": "$\\sin(\\pi+\\theta)=-\\sin\\theta$, $\\sin(\\theta-\\frac{3}{2}\\pi)=\\cos\\theta$로 변환한다.",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 성질",
      "l4": "직선의 기울기와 각변환"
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
            "quote": "pq의 값은?"
          }
        ],
        "method": [
          {
            "term": "삼각함수의성질",
            "src": "solution",
            "quote": "\\sin(\\pi+\\theta)=-\\sin\\theta"
          }
        ],
        "given": [
          {
            "term": "기울기",
            "src": "stem",
            "quote": "직선 y=-\\frac{2}{3}x+\\frac{4}{3}"
          }
        ],
        "condition": [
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
    "solutionImage": "assets/images/26_강남여고_1학기_중간_고2_대수_유사4/q20-solution.svg",
    "solutionImageAlt": "수직선분 HP의 길이는 2이고, 원점을 가로지르는 수평선분 HV 전체의 길이는 3이다. 직선과 x축의 양의 방향 사이의 둔각을 θ로 표시한다.",
    "solutionImageCaption": "양의 x방향과 이 직선이 이루는 둔각"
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
    "category": "삼각함수의 그래프",
    "tags": [
      "H22-A-04",
      "H22-A-04-TRIGONOMETRIC_EQUATION",
      "H22-A-04-TRIGONOMETRIC_EQUATION"
    ],
    "content": "$0\\le x<2\\pi$일 때, 방정식 $|6\\sin 2x-1|=2$의 모든 해의 합은?",
    "choices": [
      "$7\\pi$",
      "$8\\pi$",
      "$9\\pi$",
      "$10\\pi$",
      "$11\\pi$"
    ],
    "answer": "②",
    "solution": "$|6\\sin 2x-1|=2$에서 $\\sin 2x=\\dfrac{1}{2}$ 또는 $\\sin 2x=-\\dfrac{1}{6}$이다.\n$0\\le x<2\\pi$에서 $y=\\sin 2x$의 주기는 $\\pi$이므로 $0\\le x<\\pi$와 $\\pi\\le x<2\\pi$에서 각각 대칭성이 성립한다.\n$\\begin{aligned}\\text{(i) } \\sin 2x = \\frac{1}{2} &: \\; x = \\frac{\\pi}{12},\\; \\frac{5\\pi}{12},\\; \\frac{13\\pi}{12},\\; \\frac{17\\pi}{12} \\implies \\text{합} = 3\\pi \\\\\\text{(ii) } \\sin 2x = -\\frac{1}{6} &: \\; (\\pi/2,\\pi)\\text{에서 } \\frac{3\\pi}{4}\\text{에 대칭인 두 근의 합} = \\frac{3\\pi}{2}, \\\\&\\quad\\;\\; (3\\pi/2,2\\pi)\\text{에서 } \\frac{7\\pi}{4}\\text{에 대칭인 두 근의 합} = \\frac{7\\pi}{2} \\implies \\text{합} = 5\\pi\\end{aligned}$\n따라서 모든 해의 합은 $3\\pi+5\\pi=8\\pi$이므로 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각방정식의 해의 합을 대칭성으로 구하는 문항으로 발문에 도형이 없다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "주기 $\\pi$와 직선 $x=\\frac{3\\pi}{4},\\frac{7\\pi}{4}$에 대한 대칭성으로 해의 합이 계산된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값 삼각방정식의 모든 해를 대칭성으로 합산하는 중상 난이도 문항이다.",
    "level": "중상",
    "primaryMethod": "절댓값 방정식을 두 삼각방정식으로 분리한 뒤 사인함수 그래프의 대칭성을 이용해 모든 실근의 합을 구한다.",
    "decisiveStep": "$\\sin 2x=-\\frac{1}{6}$의 네 근이 각각 $x=\\frac{3\\pi}{4}$와 $x=\\frac{7\\pi}{4}$에 대하여 대칭임을 이용한다.",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "삼각방정식",
      "l4": "그래프의 대칭성"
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
            "quote": "모든 해의 합은?"
          }
        ],
        "method": [
          {
            "term": "대칭성",
            "src": "solution",
            "quote": "대칭인 두 근의 합"
          }
        ],
        "given": [
          {
            "term": "삼각방정식",
            "src": "stem",
            "quote": "|6\\sin 2x-1|=2"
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
    "solutionImage": "assets/images/26_강남여고_1학기_중간_고2_대수_유사4/q21-solution.svg",
    "solutionImageAlt": "0≤x<2π에서 y=1/2와 y=−1/6은 각각 네 점에서 만나며 같은 반주기 안의 해끼리 짝을 이룬다.",
    "solutionImageCaption": "0≤x<2π에서 y=1/2와 y=−1/6은 각각 네 점에서 만나며 같은 반주기 안의 해끼리 짝을 이룬다."
  },
  {
    "id": 22,
    "sourceQid": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "questionType": "서술형",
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
    "content": "[서술형 1] 각 $\\theta$가 제3사분면의 각일 때, 각 $\\dfrac{\\theta}{3}$를 나타내는 동경이 존재할 수 있는 사분면을 모두 구하시오.",
    "choices": [],
    "answer": "제1사분면, 제3사분면, 제4사분면",
    "solution": "각 $\\theta$가 제3사분면의 각이므로 정수 $n$에 대하여\n$\\begin{aligned}2n\\pi + \\pi < \\theta < 2n\\pi + \\frac{3\\pi}{2} \\implies \\frac{2n\\pi}{3} + \\frac{\\pi}{3} < \\frac{\\theta}{3} < \\frac{2n\\pi}{3} + \\frac{\\pi}{2}\\end{aligned}$\n$n=3k,\\; 3k+1,\\; 3k+2$ ($k$는 정수)로 나누면 다음과 같다.\n$\\begin{aligned}\\text{(i) } n=3k &: \\; 2k\\pi + \\frac{\\pi}{3} < \\frac{\\theta}{3} < 2k\\pi + \\frac{\\pi}{2} \\quad (\\text{제1사분면}) \\\\\\text{(ii) } n=3k+1 &: \\; 2k\\pi + \\pi < \\frac{\\theta}{3} < 2k\\pi + \\frac{7\\pi}{6} \\quad (\\text{제3사분면}) \\\\\\text{(iii) } n=3k+2 &: \\; 2k\\pi + \\frac{5\\pi}{3} < \\frac{\\theta}{3} < 2k\\pi + \\frac{11\\pi}{6} \\quad (\\text{제4사분면})\\end{aligned}$\n따라서 각 $\\dfrac{\\theta}{3}$를 나타내는 동경이 존재할 수 있는 사분면은 제1사분면, 제3사분면, 제4사분면이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "일반각의 등분각이 속하는 사분면을 부등식으로 판별하는 문항으로 도형이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$n=3k, 3k+1, 3k+2$의 경우 나누기 부등식으로 풀이가 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일반각 표현을 이용해 $\\frac{\\theta}{3}$의 사분면을 빠짐없이 구하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "일반각 부등식을 $3$으로 나눈 뒤 $n$을 $3$으로 나눈 나머지에 따라 세 경우로 분류해 사분면을 판별한다.",
    "decisiveStep": "$n=3k, 3k+1, 3k+2$로 나누어 각각의 각 범위를 구한다.",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "일반각",
      "l4": "n등분각의 사분면"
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
      "format": "사분면 구하기",
      "slots": {
        "goal": [
          {
            "term": "사분면",
            "src": "stem",
            "quote": "동경이 존재할 수 있는 사분면을 모두 구하시오."
          }
        ],
        "method": [
          {
            "term": "일반각",
            "src": "solution",
            "quote": "2n\\pi+\\pi<\\theta<2n\\pi+\\frac{3\\pi}{2}"
          }
        ],
        "given": [
          {
            "term": "사분면",
            "src": "stem",
            "quote": "각 \\theta가 제3사분면의 각"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/26_강남여고_1학기_중간_고2_대수_유사4/q22-solution.svg",
    "solutionImageCaption": "u=2θ/π이다. 12씩 반복되는 열린 구간 (2,3), (6,7), (10,11)은 θ/3의 제1, 제3, 제4사분면에 대응한다."
  },
  {
    "id": 23,
    "sourceQid": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "questionType": "서술형",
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
    "content": "[서술형 2] 두 자연수 $a,b$에 대하여 $\\log a-2=\\log 6-\\log b$를 만족시키는 $a,b$의 모든 순서쌍 $(a,b)$의 개수를 구하시오.",
    "choices": [],
    "answer": "24",
    "solution": "주어진 식을 정리하면\n$\\begin{aligned}\\log a + \\log b &= 2 + \\log 6 \\\\\\log(ab) &= \\log 100 + \\log 6 = \\log 600 \\\\ab &= 600\\end{aligned}$\n$600=2^3\\times 3^1\\times 5^2$이므로, $a$는 $600$의 양의 약수이고 그때마다 $b=\\dfrac{600}{a}$가 자연수로 유일하게 정해진다.\n$\\begin{aligned}\\text{순서쌍의 개수} &= (3+1)(1+1)(2+1) = 4\\times 2\\times 3 = 24\\end{aligned}$\n따라서 구하는 순서쌍 $(a,b)$의 개수는 $24$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그 방정식과 약수의 개수를 구하는 문항으로 도형이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "로그 성질로 $ab=600$을 얻고 약수의 개수 공식으로 풀이가 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상용로그 등식을 부정방정식 $ab=600$으로 변환하는 중 난이도 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "로그의 성질로 $ab=600$을 도출한 뒤 소인수분해를 이용해 양의 약수의 개수를 구한다.",
    "decisiveStep": "$2+\\log 6=\\log 600$에서 $ab=600$을 얻는다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "순서쌍의 개수"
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
            "quote": "모든 순서쌍 (a,b)의 개수를 구하시오."
          }
        ],
        "method": [
          {
            "term": "약수",
            "src": "solution",
            "quote": "(3+1)(1+1)(2+1)=24"
          }
        ],
        "given": [
          {
            "term": "상용로그",
            "src": "stem",
            "quote": "\\log a-2=\\log 6-\\log b"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "두 자연수 a,b에 대하여"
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
    "questionType": "서술형",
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
    "content": "[서술형 3] 세 양수 $a,b,c$에 대하여 $a^4=3$, $b^5=7$, $c^6=5$일 때, $(abc)^n$이 자연수가 되도록 하는 $200$ 이하의 자연수 $n$의 값을 모두 구하시오.",
    "choices": [],
    "answer": "60, 120, 180",
    "solution": "$a,b,c$가 양수이므로 $a=3^{\\frac{1}{4}}$, $b=7^{\\frac{1}{5}}$, $c=5^{\\frac{1}{6}}$이다.\n$\\begin{aligned}(abc)^n &= 3^{\\frac{n}{4}}\\times 7^{\\frac{n}{5}}\\times 5^{\\frac{n}{6}}\\end{aligned}$\n$3, 7, 5$는 서로 다른 소수이므로 $(abc)^n$이 자연수가 되려면 지수 $\\dfrac{n}{4}$, $\\dfrac{n}{5}$, $\\dfrac{n}{6}$이 모두 자연수이어야 한다.\n즉, $n$은 $4, 5, 6$의 공배수이고, $\\text{lcm}(4, 5, 6)=60$이므로 $n$은 $60$의 배수이다.\n$200$ 이하의 자연수 중 $60$의 배수는 $60, 120, 180$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "유리수 지수가 자연수가 되는 공배수 조건 문항으로 도형이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "지수 표현과 최소공배수 계산으로 풀이가 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 유리수 지수를 동시에 자연수로 만드는 최소공배수 조건을 논증하는 중상 난이도 서술형 문항이다.",
    "level": "중상",
    "primaryMethod": "세 수를 유리수 지수로 나타낸 뒤 $(abc)^n$의 각 지수가 자연수가 되도록 하는 공배수 조건을 세운다.",
    "decisiveStep": "$\\text{lcm}(4,5,6)=60$을 구해 $200$ 이하의 배수를 나열한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "거듭제곱근",
      "l4": "유리수 지수의 자연수 조건"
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
      "format": "모두 구하기",
      "slots": {
        "goal": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "200 이하의 자연수 n의 값을 모두 구하시오."
          }
        ],
        "method": [
          {
            "term": "최소공배수",
            "src": "solution",
            "quote": "\\text{lcm}(4,5,6)=60"
          }
        ],
        "given": [
          {
            "term": "지수법칙",
            "src": "solution",
            "quote": "3^{\\frac{n}{4}}\\times 7^{\\frac{n}{5}}\\times 5^{\\frac{n}{6}}"
          }
        ],
        "condition": [
          {
            "term": "양수",
            "src": "stem",
            "quote": "세 양수 a,b,c에 대하여"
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
    "questionType": "서술형",
    "score": 6,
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
    "content": "[서술형 4] $0\\le x<2\\pi$일 때, 두 부등식 $\\cos^2 x-\\sin^2 x-\\sin x>0$, $\\cos x>\\sin x$를 동시에 만족시키는 $x$의 값의 범위를 구하시오.",
    "choices": [],
    "answer": "$0\\le x<\\dfrac{\\pi}{6}$ 또는 $\\dfrac{5}{4}\\pi<x<\\dfrac{3}{2}\\pi$ 또는 $\\dfrac{3}{2}\\pi<x<2\\pi$",
    "solution": "첫 번째 부등식에 $\\cos^2 x=1-\\sin^2 x$를 대입하면\n$\\begin{aligned}(1-\\sin^2 x) - \\sin^2 x - \\sin x &> 0 \\\\2\\sin^2 x + \\sin x - 1 &< 0 \\\\(2\\sin x - 1)(\\sin x + 1) &< 0 \\implies -1 < \\sin x < \\frac{1}{2}\\end{aligned}$\n$0\\le x<2\\pi$에서 이를 만족시키는 $x$의 범위는\n$\\begin{aligned}0\\le x<\\frac{\\pi}{6} \\;\\text{ 또는 }\\; \\frac{5}{6}\\pi < x < \\frac{3}{2}\\pi \\;\\text{ 또는 }\\; \\frac{3}{2}\\pi < x < 2\\pi \\quad \\cdots \\text{㉠}\\end{aligned}$\n두 번째 부등식 $\\cos x > \\sin x$를 $0\\le x<2\\pi$에서 풀면\n$\\begin{aligned}0\\le x<\\frac{\\pi}{4} \\;\\text{ 또는 }\\; \\frac{5}{4}\\pi < x < 2\\pi \\quad \\cdots \\text{㉡}\\end{aligned}$\n㉠과 ㉡의 공통 범위를 구하면\n$\\begin{aligned}0\\le x<\\frac{\\pi}{6} \\;\\text{ 또는 }\\; \\frac{5}{4}\\pi < x < \\frac{3}{2}\\pi \\;\\text{ 또는 }\\; \\frac{3}{2}\\pi < x < 2\\pi\\end{aligned}$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각부등식 연립 해법 문항으로 발문에 도형이 없다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "이차부등식 인수분해와 단위원 각 범위 교집합으로 풀이가 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차 삼각부등식과 일차 삼각부등식의 교집합 및 제외점 처리를 요구하는 중상 난이도 서술형 문항이다.",
    "level": "중상",
    "primaryMethod": "$\\cos^2 x=1-\\sin^2 x$로 통일해 $\\sin x$의 이차부등식을 풀고 $\\cos x>\\sin x$의 해와 교집합을 구한다.",
    "decisiveStep": "$\\sin x=-1$이 되는 $x=\\frac{3}{2}\\pi$를 제외하는 경계 처리를 정확히 수행한다.",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "삼각부등식",
      "l4": "연립 삼각부등식"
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
            "quote": "x의 값의 범위를 구하시오."
          }
        ],
        "method": [
          {
            "term": "이차부등식",
            "src": "solution",
            "quote": "(2\\sin x-1)(\\sin x+1)<0"
          }
        ],
        "given": [
          {
            "term": "삼각부등식",
            "src": "stem",
            "quote": "\\cos^2 x-\\sin^2 x-\\sin x>0"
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
    "solutionImage": "assets/images/26_강남여고_1학기_중간_고2_대수_유사4/q25-solution.svg",
    "solutionImageCaption": "u=12x/π이다. 공통 해는 [0,2), (15,18), (18,24)이고, 18은 포함되지 않는다."
  }
];
