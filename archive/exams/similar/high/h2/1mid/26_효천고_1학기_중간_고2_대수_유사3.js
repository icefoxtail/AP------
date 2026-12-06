window.examTitle = "26_효천고_1학기_중간_고2_대수_유사3";
window.examDisplayTitle = "26_효천고_1학기_중간_고2_대수_유사2";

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
    "content": "$3^4 \\times 3^{-\\frac{5}{4}} \\times 3^{-\\frac{3}{4}} = 3^x$일 때, $x$의 값은?",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "③",
    "solution": "$\\begin{aligned} 3^4 \\times 3^{-\\frac{5}{4}} \\times 3^{-\\frac{3}{4}} &= 3^{4 - \\frac{5}{4} - \\frac{3}{4}} \\\\ &= 3^{4 - 2} = 3^2 \\end{aligned}$ 따라서 $x = 2$이므로 정답은 ③이다.",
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
    "difficultyReason": "밑이 통일된 유리수 지수의 덧셈을 바로 적용하는 1단계 계산 문항이다.",
    "level": "하",
    "primaryMethod": "밑이 $3$으로 같은 지수식의 곱셈을 지수법칙으로 합쳐 지수 $4-\\frac{5}{4}-\\frac{3}{4}$을 계산한다.",
    "decisiveStep": "유리수 지수의 합 $4-2=2$를 구해 $x=2$를 얻는다.",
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
            "quote": "x의 값은?"
          }
        ],
        "method": [
          {
            "term": "지수법칙",
            "src": "solution",
            "quote": "3^{4-\\frac{5}{4}-\\frac{3}{4}}"
          }
        ],
        "given": [
          {
            "term": "지수",
            "src": "stem",
            "quote": "3^4\\times 3^{-5/4}\\times 3^{-3/4}=3^x"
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
    "category": "로그",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "다음 중 식을 간단히 한 것으로 옳지 않은 것은?",
    "choices": [
      "$(25^{0.75})^{\\frac{2}{3}} = 5$",
      "$\\log_{\\sqrt{3}}\\dfrac{1}{9} = -\\dfrac{1}{4}$",
      "$5^{\\sqrt{2}+1} \\div 5^{\\sqrt{2}-1} = 25$",
      "$\\sqrt[3]{3^4 \\times 2} \\times \\sqrt[3]{3^2 \\times 2^{-1}} = 9$",
      "$\\log_3 7 \\times \\log_7 81 = 4$"
    ],
    "answer": "②",
    "solution": "$\\begin{aligned} \\text{① } & (25^{\\frac{3}{4}})^{\\frac{2}{3}} = 25^{\\frac{1}{2}} = 5 \\text{ (참)} \\\\ \\text{② } & \\log_{\\sqrt{3}}\\frac{1}{9} = \\log_{3^{\\frac{1}{2}}} 3^{-2} = \\frac{-2}{\\frac{1}{2}} = -4 \\neq -\\frac{1}{4} \\text{ (거짓)} \\\\ \\text{③ } & 5^{(\\sqrt{2}+1)-(\\sqrt{2}-1)} = 5^2 = 25 \\text{ (참)} \\\\ \\text{④ } & \\sqrt[3]{3^6 \\times 2^0} = 3^2 = 9 \\text{ (참)} \\\\ \\text{⑤ } & \\log_3 7 \\times \\frac{\\log_3 3^4}{\\log_3 7} = 4 \\text{ (참)} \\end{aligned}$ 따라서 옳지 않은 것은 ②이다.",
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
    "difficultyReason": "지수·로그 기본 연산 공식의 정확성을 확인하는 판별 문항이다.",
    "level": "하",
    "primaryMethod": "거듭제곱근·실수 지수·로그의 성질을 5개 선지에 각각 적용해 등식의 정오를 판별한다.",
    "decisiveStep": "$\\log_{3^{1/2}}3^{-2}=-4$임을 계산해 $-\\frac{1}{4}$로 잘못 적힌 ②를 가려낸다.",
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
            "term": "로그",
            "src": "solution",
            "quote": "\\log_{3^{1/2}}3^{-2}=-4"
          },
          {
            "term": "지수법칙",
            "src": "solution",
            "quote": "25^{3/4\\times 2/3}=5"
          }
        ],
        "given": [
          {
            "term": "지수",
            "src": "stem",
            "quote": "(25^{0.75})^{2/3}"
          },
          {
            "term": "로그",
            "src": "stem",
            "quote": "\\log_{\\sqrt{3}}\\frac{1}{9}"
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
    "category": "로그",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "$\\log 6.18 = 0.7910$일 때, $\\log x = -2.2090$을 만족시키는 $x$의 값은?",
    "choices": [
      "$0.00618$",
      "$0.0618$",
      "$0.618$",
      "$61.8$",
      "$618$"
    ],
    "answer": "①",
    "solution": "$\\begin{aligned} \\log x &= -2.2090 = -3 + 0.7910 \\\\ &= \\log 10^{-3} + \\log 6.18 \\\\ &= \\log(6.18 \\times 10^{-3}) = \\log 0.00618 \\end{aligned}$ 따라서 $x = 0.00618$이므로 정답은 ①이다.",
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
    "difficultyReason": "음수 상용로그의 정수부분·소수부분 분리를 적용하는 1단계 문항이다.",
    "level": "하",
    "primaryMethod": "음의 상용로그 $-2.2090$을 정수부분 $-3$과 양의 소수부분 $0.7910$으로 분리하여 진수 $x$를 구한다.",
    "decisiveStep": "$-2.2090=-3+0.7910$에서 소수 셋째 자리부터 $0$이 아닌 숫자가 시작됨을 이용해 $x=0.00618$을 얻는다.",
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
      "format": "단일 정답",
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
            "quote": "-2.2090=-3+0.7910"
          }
        ],
        "given": [
          {
            "term": "상용로그",
            "src": "stem",
            "quote": "\\log 6.18=0.7910, \\log x=-2.2090"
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
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "category": "삼각함수",
    "tags": [
      "H22-A-04",
      "H22-A-04-TRIGONOMETRIC_BASIC",
      "H22-A-04-TRIGONOMETRIC_BASIC"
    ],
    "content": "두 상수 $a$, $b$에 대하여 $144^\\circ = a\\pi$, $b^\\circ = \\dfrac{5}{18}\\pi$일 때, $ab$의 값은?",
    "choices": [
      "$40$",
      "$45$",
      "$50$",
      "$55$",
      "$60$"
    ],
    "answer": "①",
    "solution": "$\\begin{aligned} 144^\\circ &= 144 \\times \\frac{\\pi}{180} = \\frac{4}{5}\\pi \\implies a = \\frac{4}{5} \\\\ \\frac{5}{18}\\pi &= \\frac{5}{18} \\times 180^\\circ = 50^\\circ \\implies b = 50 \\end{aligned}$ 따라서 $ab = \\dfrac{4}{5} \\times 50 = 40$이므로 정답은 ①이다.",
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
    "difficultyReason": "육십분법과 호도법 사이의 기본 단위 환산 공식을 적용하는 문항이다.",
    "level": "하",
    "primaryMethod": "$180^\\circ=\\pi$의 관계로 육십분법을 호도법으로, 호도법을 육십분법으로 환산해 $a, b$를 구한다.",
    "decisiveStep": "$a=\\frac{4}{5}$, $b=50$을 구해 곱 $ab=40$을 계산한다.",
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
            "quote": "ab의 값은?"
          }
        ],
        "method": [
          {
            "term": "호도법",
            "src": "solution",
            "quote": "144\\times\\frac{\\pi}{180}=\\frac{4}{5}\\pi"
          }
        ],
        "given": [
          {
            "term": "호도법",
            "src": "stem",
            "quote": "144^\\circ=a\\pi, b^\\circ=\\frac{5}{18}\\pi"
          }
        ],
        "condition": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "두 상수 a, b"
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
    "content": "$\\sin\\theta = -\\dfrac{5}{13}$일 때, $\\tan\\theta$의 값은? (단, $\\dfrac{3\\pi}{2} < \\theta < 2\\pi$)",
    "choices": [
      "$-\\dfrac{12}{5}$",
      "$-\\dfrac{5}{12}$",
      "$\\dfrac{5}{12}$",
      "$\\dfrac{12}{5}$",
      "$\\dfrac{13}{12}$"
    ],
    "answer": "②",
    "solution": "$\\dfrac{3\\pi}{2}<\\theta<2\\pi$는 제$4$사분면이므로 $\\cos\\theta > 0$이다.\n$$\\cos\\theta=\\sqrt{1-\\sin^2\\theta}=\\frac{12}{13}$$\n따라서 $\\sin\\theta=-\\dfrac{5}{13}$을 대입하면\n$$\\tan\\theta=\\frac{\\sin\\theta}{\\cos\\theta}=-\\frac{5}{12}$$\n정답은 ②이다.",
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
    "difficultyReason": "삼각함수 제곱 관계와 사분면 부호를 바로 적용하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$\\sin^2\\theta+\\cos^2\\theta=1$과 제4사분면 부호($\\cos\\theta>0$)를 이용해 $\\tan\\theta$를 구한다.",
    "decisiveStep": "$\\cos\\theta=\\frac{12}{13}$의 양수 부호를 확정한 뒤 $\\tan\\theta=-\\frac{5}{12}$를 계산한다.",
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
            "quote": "\\cos\\theta=\\sqrt{1-\\sin^2\\theta}"
          }
        ],
        "given": [
          {
            "term": "삼각함수",
            "src": "stem",
            "quote": "\\sin\\theta=-\\frac{5}{13}"
          }
        ],
        "condition": [
          {
            "term": "사분면",
            "src": "stem",
            "quote": "\\frac{3\\pi}{2}<\\theta<2\\pi"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/26_효천고_1학기_중간_고2_대수_유사3/q05-solution.svg",
    "solutionImageAlt": "반지름 13인 원의 제4사분면에서 P의 가로 성분은 +12, 세로 성분은 −5이다. 동경 기울기는 −5/12이다.",
    "solutionImageCaption": "반지름 13인 원의 제4사분면에서 P의 가로 성분은 +12, 세로 성분은 −5이다. 동경 기울기는 −5/12이다."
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
    "content": "겉넓이가 $128\\pi$인 구의 반지름의 길이가 $\\sqrt[n]{2^m}$일 때, 서로소인 두 자연수 $m$, $n$에 대하여 $m-n$의 값은?",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "①",
    "solution": "구의 반지름의 길이를 $r$이라 하면 겉넓이가 $128\\pi$이므로 $\\begin{aligned} 4\\pi r^2 &= 128\\pi \\\\ r^2 &= 32 = 2^5 \\\\ r &= 2^{\\frac{5}{2}} = \\sqrt[2]{2^5} \\end{aligned}$ $m=5$, $n=2$는 서로소인 자연수이므로 $m-n = 5-2 = 3$이다. 따라서 정답은 ①이다.",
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
    "difficultyReason": "구의 겉넓이 공식과 유리수 지수·거듭제곱근 표현 변환을 연결하는 2단계 문항이다.",
    "level": "하",
    "primaryMethod": "구의 겉넓이 공식 $4\\pi r^2=128\\pi$에서 $r^2=2^5$을 얻고 유리수 지수로 $r=\\sqrt[2]{2^5}$을 구한다.",
    "decisiveStep": "$r=2^{5/2}$에서 서로소인 자연수 $m=5, n=2$를 확정해 $m-n=3$을 구한다.",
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
            "term": "값",
            "src": "stem",
            "quote": "m-n의 값은?"
          }
        ],
        "method": [
          {
            "term": "거듭제곱근",
            "src": "solution",
            "quote": "r=2^{5/2}=\\sqrt[2]{2^5}"
          }
        ],
        "given": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "겉넓이가 128\\pi인 구"
          }
        ],
        "condition": [
          {
            "term": "서로소",
            "src": "stem",
            "quote": "서로소인 두 자연수 m, n"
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
    "content": "두 수 $16^{\\frac{3}{n}}$, $243^{\\frac{2}{n+1}}$이 모두 자연수가 되도록 하는 모든 정수 $n$의 값의 합은?",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "②",
    "solution": "$\\begin{aligned} 16^{\\frac{3}{n}} &= (2^4)^{\\frac{3}{n}} = 2^{\\frac{12}{n}} \\\\ 243^{\\frac{2}{n+1}} &= (3^5)^{\\frac{2}{n+1}} = 3^{\\frac{10}{n+1}} \\end{aligned}$ 두 수가 모두 자연수가 되려면 $\\dfrac{12}{n}$과 $\\dfrac{10}{n+1}$이 모두 음이 아닌 정수여야 하므로 $n$은 $12$의 양의 약수이고, $n+1$은 $10$의 양의 약수여야 한다. $\\begin{aligned} n &\\in \\{1, 2, 3, 4, 6, 12\\} \\\\ n+1 &\\in \\{1, 2, 5, 10\\} \\implies n \\in \\{0, 1, 4, 9\\} \\end{aligned}$ 공통인 정수 $n$은 $1$, $4$이므로 구하는 합은 $1 + 4 = 5$이다. 따라서 정답은 ②이다.",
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
    "difficultyReason": "지수가 음이 아닌 정수가 되는 약수 조건 두 개를 교집합으로 처리하는 문항이다.",
    "level": "중",
    "primaryMethod": "밑을 소인수분해해 $2^{12/n}, 3^{10/(n+1)}$이 자연수가 되는 양의 약수 조건의 교집합을 구한다.",
    "decisiveStep": "$n\\mid 12$와 $(n+1)\\mid 10$을 동시에 만족하는 양의 정수 $n=1, 4$를 찾아 더한다.",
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
            "term": "합",
            "src": "stem",
            "quote": "모든 정수 n의 값의 합은?"
          }
        ],
        "method": [
          {
            "term": "약수",
            "src": "solution",
            "quote": "n\\in\\{1,2,3,4,6,12\\}, n+1\\in\\{1,2,5,10\\}"
          }
        ],
        "given": [
          {
            "term": "지수",
            "src": "stem",
            "quote": "16^{3/n}, 243^{2/(n+1)}"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "모두 자연수가 되도록"
          },
          {
            "term": "정수",
            "src": "stem",
            "quote": "모든 정수 n"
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
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_LOG",
    "category": "로그",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "$\\log_2 5 = a$, $\\log_5 3 = b$, $\\log_3 7 = c$일 때, $\\log_6 35$를 $a$, $b$, $c$에 대한 식으로 나타낸 것은?",
    "choices": [
      "$\\dfrac{1+bc}{1+ab}$",
      "$\\dfrac{a(1+b)}{1+bc}$",
      "$\\dfrac{1+abc}{1+ab}$",
      "$\\dfrac{a(1+c)}{1+ab}$",
      "$\\dfrac{a(1+bc)}{1+ab}$"
    ],
    "answer": "⑤",
    "solution": "$\\log_5 2 = \\dfrac{1}{\\log_2 5} = \\dfrac{1}{a}$, $\\log_5 7 = \\log_5 3 \\cdot \\log_3 7 = bc$이다. 밑이 $5$인 로그로 밑변환하면 $\\begin{aligned} \\log_6 35 &= \\frac{\\log_5 35}{\\log_5 6} = \\frac{\\log_5(5\\times 7)}{\\log_5(2\\times 3)} \\\\ &= \\frac{1 + \\log_5 7}{\\log_5 2 + \\log_5 3} = \\frac{1 + bc}{\\frac{1}{a} + b} = \\frac{a(1+bc)}{1+ab} \\end{aligned}$ 따라서 정답은 ⑤이다.",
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
    "difficultyReason": "세 개의 로그 조건을 공통 밑 $5$로 통일해 밑변환과 번분수 정리를 수행하는 문항이다.",
    "level": "중",
    "primaryMethod": "연결고리가 되는 밑 $5$로 밑변환한 뒤 $\\log_5 2=\\frac{1}{a}$, $\\log_5 7=bc$를 대입해 번분수를 정리한다.",
    "decisiveStep": "$\\frac{1+bc}{\\frac{1}{a}+b}$의 분모·분자에 $a$를 곱해 $\\frac{a(1+bc)}{1+ab}$을 얻는다.",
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
            "term": "로그",
            "src": "stem",
            "quote": "\\log_6 35를 a, b, c에 대한 식으로"
          }
        ],
        "method": [
          {
            "term": "밑변환",
            "src": "solution",
            "quote": "\\frac{\\log_5 35}{\\log_5 6}"
          }
        ],
        "given": [
          {
            "term": "로그",
            "src": "stem",
            "quote": "\\log_2 5=a, \\log_5 3=b, \\log_3 7=c"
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
    "standardUnitKey": "H22-A-02",
    "subUnitKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "conceptClusterKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "category": "지수함수",
    "tags": [
      "H22-A-02",
      "H22-A-02-EXPONENTIAL_FUNCTION",
      "H22-A-02-EXPONENTIAL_FUNCTION"
    ],
    "content": "어느 정수 필터를 거치면 물속의 불순물 양은 $2$시간마다 $20\\%$씩 감소한다고 한다. 물속의 불순물 양은 시간에 따라 연속적으로 지수 감소한다고 가정한다. 이 필터를 가동한 후 물속의 불순물 양이 처음의 $\\dfrac{1}{5}$ 이하가 되는 것은 $x$시간 후부터이다. 주어진 근삿값 $\\log 2 = 0.3$을 사용하여 계산한 $x$의 값은?",
    "choices": [
      "$10$",
      "$11$",
      "$12$",
      "$13$",
      "$14$"
    ],
    "answer": "⑤",
    "solution": "처음 불순물 양을 $A$라 하자. 연속적인 지수 감소로 모델링하면 $x$시간 후의 양은 $A(0.8)^{\\frac{x}{2}}$이다.\n처음 양의 $\\frac15$ 이하가 되려면 다음을 만족해야 한다.\n$$\\left(\\frac8{10}\\right)^{\\frac{x}{2}}\\le\\frac2{10}$$\n양변에 상용로그를 취한다.\n$$\\frac{x}{2}(3\\log 2-1)\\le\\log 2-1$$\n문제에서 준 근삿값 $\\log 2=0.3$을 대입한다.\n$$-0.05x\\le-0.7$$\n음수로 나누면 부등호가 바뀐다.\n$$x\\ge14$$\n따라서 주어진 근삿값으로 계산하면 $14$시간 후부터이다.",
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
    "difficultyReason": "실생활 감소 비율을 지수부등식으로 모델링하고 상용로그로 해를 구하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "감소율 $20\\%$와 주기 $2$시간으로 지수부등식 $(0.8)^{x/2}\\le 0.2$를 세우고 상용로그를 취해 푼다.",
    "decisiveStep": "$\\log(0.8)=-0.1<0$으로 나눌 때 부등호 방향이 바뀌어 $x\\ge 14$가 됨을 계산한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수부등식",
      "l4": "밑의 범위에 따른 부등호"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-083은 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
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
            "quote": "x의 값은?"
          }
        ],
        "method": [
          {
            "term": "지수부등식",
            "src": "solution",
            "quote": "(0.8)^{x/2}\\le \\frac{1}{5}"
          },
          {
            "term": "상용로그",
            "src": "solution",
            "quote": "\\log 2=0.3"
          }
        ],
        "given": [
          {
            "term": "비율",
            "src": "stem",
            "quote": "2시간마다 20%씩 감소"
          }
        ],
        "condition": [
          {
            "term": "부등식",
            "src": "stem",
            "quote": "처음의 \\frac{1}{5} 이하"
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
    "content": "$\\dfrac{3\\pi}{2} < \\theta < 2\\pi$이고 $\\sin\\theta + \\cos\\theta = \\dfrac{1}{3}$일 때, $\\sin\\theta - \\cos\\theta$의 값은?",
    "choices": [
      "$\\dfrac{\\sqrt{17}}{3}$",
      "$\\dfrac{\\sqrt{7}}{3}$",
      "$-\\dfrac{\\sqrt{7}}{3}$",
      "$-\\dfrac{\\sqrt{17}}{3}$",
      "$-\\dfrac{4}{3}$"
    ],
    "answer": "④",
    "solution": "$\\begin{aligned} (\\sin\\theta + \\cos\\theta)^2 &= 1 + 2\\sin\\theta\\cos\\theta = \\frac{1}{9} \\\\ 2\\sin\\theta\\cos\\theta &= -\\frac{8}{9} \\end{aligned}$ 따라서 $$(\\sin\\theta - \\cos\\theta)^2 = 1 - 2\\sin\\theta\\cos\\theta = 1 + \\frac{8}{9} = \\frac{17}{9}$$ $\\dfrac{3\\pi}{2} < \\theta < 2\\pi$에서 $\\sin\\theta < 0$, $\\cos\\theta > 0$이므로 $\\sin\\theta - \\cos\\theta < 0$이다. 따라서 $\\sin\\theta - \\cos\\theta = -\\dfrac{\\sqrt{17}}{3}$이므로 정답은 ④이다.",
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
    "difficultyReason": "삼각함수 합과 차의 제곱 관계 및 제4사분면 부호 판정을 결합한 문항이다.",
    "level": "중",
    "primaryMethod": "$(\\sin\\theta+\\cos\\theta)^2$에서 $2\\sin\\theta\\cos\\theta$를 구해 $(\\sin\\theta-\\cos\\theta)^2$에 대입한 뒤 사분면으로 부호를 정한다.",
    "decisiveStep": "제4사분면에서 $\\sin\\theta<0<\\cos\\theta$이므로 $\\sin\\theta-\\cos\\theta=-\\frac{\\sqrt{17}}{3}$을 선택한다.",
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
            "quote": "(\\sin\\theta-\\cos\\theta)^2=1-2\\sin\\theta\\cos\\theta"
          }
        ],
        "given": [
          {
            "term": "삼각함수",
            "src": "stem",
            "quote": "\\sin\\theta+\\cos\\theta=\\frac{1}{3}"
          }
        ],
        "condition": [
          {
            "term": "사분면",
            "src": "stem",
            "quote": "\\frac{3\\pi}{2}<\\theta<2\\pi"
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
    "content": "세 양수 $a$, $b$, $c$와 $0$이 아닌 세 실수 $x$, $y$, $z$가 $a^x = b^y = c^z = 128$, $abc = 16$을 만족시킬 때, $\\dfrac{1}{x} + \\dfrac{1}{y} + \\dfrac{1}{z}$의 값은?",
    "choices": [
      "$\\dfrac{2}{7}$",
      "$\\dfrac{3}{7}$",
      "$\\dfrac{4}{7}$",
      "$\\dfrac{5}{7}$",
      "$\\dfrac{7}{4}$"
    ],
    "answer": "③",
    "solution": "$a^x = b^y = c^z = 128 = 2^7$에서 $a = 2^{\\frac{7}{x}}$, $b = 2^{\\frac{7}{y}}$, $c = 2^{\\frac{7}{z}}$이다. $abc = 16 = 2^4$이므로 $$2^{7\\left(\\frac{1}{x}+\\frac{1}{y}+\\frac{1}{z}\\right)} = 2^4$$ 따라서 $\\dfrac{1}{x} + \\dfrac{1}{y} + \\dfrac{1}{z} = \\dfrac{4}{7}$이므로 정답은 ③이다.",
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
    "difficultyReason": "연립 지수 방정식을 역수 지수 합으로 변환해 지수를 비교하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "세 등식 $a^x=b^y=c^z=2^7$을 밑 $2$의 역수 지수로 바꾸어 곱 $abc=2^4$에 대입한다.",
    "decisiveStep": "$7\\left(\\frac{1}{x}+\\frac{1}{y}+\\frac{1}{z}\\right)=4$에서 $\\frac{4}{7}$을 바로 얻는다.",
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
            "quote": "\\frac{1}{x}+\\frac{1}{y}+\\frac{1}{z}의 값은?"
          }
        ],
        "method": [
          {
            "term": "지수법칙",
            "src": "solution",
            "quote": "2^{7(\\frac{1}{x}+\\frac{1}{y}+\\frac{1}{z})}=2^4"
          }
        ],
        "given": [
          {
            "term": "지수",
            "src": "stem",
            "quote": "a^x=b^y=c^z=128, abc=16"
          }
        ],
        "condition": [
          {
            "term": "양수",
            "src": "stem",
            "quote": "세 양수 a, b, c"
          },
          {
            "term": "실수",
            "src": "stem",
            "quote": "0이 아닌 세 실수 x, y, z"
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
    "content": "상수 $a$ ($a>1$)에 대하여 곡선 $y = a^x - 2$ 위의 점 중 제$1$사분면에 있는 점 $\\text{A}$를 지나고 $y$축에 평행한 직선이 $x$축과 만나는 점을 $\\text{B}$, 곡선 $y = a^x - 2$의 점근선과 만나는 점을 $\\text{C}$라 하자. $\\overline{\\text{AB}} = \\overline{\\text{BC}}$이고 삼각형 $\\text{AOC}$의 넓이가 $12$일 때, $a \\times \\overline{\\text{OB}}$의 값은? (단, $\\text{O}$는 원점이다.)",
    "choices": [
      "$2^{\\frac{1}{3}}\\times 3$",
      "$2^{\\frac{2}{3}}\\times 3$",
      "$2\\times 3$",
      "$2^{\\frac{4}{3}}\\times 3$",
      "$2^{\\frac{5}{3}}\\times 3$"
    ],
    "answer": "④",
    "solution": "곡선 $y = a^x - 2$의 점근선은 $y = -2$이다. 점 $\\text{A}$의 $x$좌표를 $t$ ($t>0$)이라 하면 $\\text{A}(t,\\ a^t-2)$, $\\text{B}(t,\\ 0)$, $\\text{C}(t,\\ -2)$이다. $\\overline{\\text{AB}} = \\overline{\\text{BC}}$에서 $a^t - 2 = 2 \\implies a^t = 4$이고, $\\overline{\\text{AC}} = 2 + 2 = 4$이다. 삼각형 $\\text{AOC}$의 넓이가 $12$이므로 $$\\frac{1}{2} \\times \\overline{\\text{AC}} \\times \\overline{\\text{OB}} = \\frac{1}{2} \\times 4 \\times t = 2t = 12 \\implies t = 6$$ 따라서 $\\overline{\\text{OB}} = 6$이고 $a^6 = 4 = 2^2 \\implies a = 2^{\\frac{1}{3}}$이다. 그러므로 $a \\times \\overline{\\text{OB}} = 2^{\\frac{1}{3}} \\times 6 = 2^{\\frac{4}{3}} \\times 3$이므로 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "발문에 그림 제시 없이 좌표·넓이 조건으로 밑과 선분 길이를 구하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "지수함수 y=a^x-2 곡선과 점근선 y=-2, 수직선 x=t 위의 점 A, B, C 및 삼각형 AOC 작도 지원",
      "spec": "제1·4사분면 좌표축 위에 점근선 y=-2(가로 점선)와 증가하는 지수곡선 y=a^x-2를 그리고, x=t(t>0) 위의 세 점 A(t, a^t-2), B(t, 0), C(t, -2)와 삼각형 AOC를 표기한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수함수의 점근선과 좌표평면 삼각형 넓이 조건을 결합해 밑을 역산하는 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "점근선 $y=-2$와 $\\overline{\\text{AB}}=\\overline{\\text{BC}}$로 점 $\\text{A}$의 $y$좌표를 정하고 넓이 조건으로 $t=\\overline{\\text{OB}}$와 $a$를 연립한다.",
    "decisiveStep": "$\\overline{\\text{AC}}=4$와 넓이 $12$에서 $t=6$, $a^6=4\\implies a=2^{1/3}$을 구한다.",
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
            "quote": "a\\times \\overline{OB}의 값은?"
          }
        ],
        "method": [
          {
            "term": "점근선",
            "src": "solution",
            "quote": "y=-2"
          },
          {
            "term": "넓이",
            "src": "solution",
            "quote": "\\frac{1}{2}\\times 4\\times t=12"
          }
        ],
        "given": [
          {
            "term": "지수함수",
            "src": "stem",
            "quote": "y=a^x-2"
          }
        ],
        "condition": [
          {
            "term": "사분면",
            "src": "stem",
            "quote": "제1사분면"
          },
          {
            "term": "길이",
            "src": "stem",
            "quote": "\\overline{AB}=\\overline{BC}"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/26_효천고_1학기_중간_고2_대수_유사3/q12-solution.svg",
    "solutionImageAlt": "A, B, C는 x=6인 한 수직선에서 AB=BC=2를 만족한다. 삼각형 AOC의 세로 밑변은 AC=4, 그에 대한 가로 높이는 OB=6이다.",
    "solutionImageCaption": "A, B, C는 x=6인 한 수직선에서 AB=BC=2를 만족한다. 삼각형 AOC의 세로 밑변은 AC=4, 그에 대한 가로 높이는 OB=6이다."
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
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_LOG",
    "category": "로그",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "자연수 $n$에 대하여 $\\dfrac{2\\log_2 n - 1}{3}$의 값이 $6$ 이하의 자연수가 되도록 하는 모든 $n$의 값의 합은?",
    "choices": [
      "$292$",
      "$296$",
      "$300$",
      "$304$",
      "$308$"
    ],
    "answer": "①",
    "solution": "$\\dfrac{2\\log_2 n - 1}{3} = k$ ($k \\in {1, 2, 3, 4, 5, 6}$)이라 하면 $$\\log_2 n = \\frac{3k + 1}{2} \\implies n = 2^{\\frac{3k+1}{2}}$$ $n$이 자연수가 되려면 $3k+1$이 짝수여야 하므로 $k$는 홀수여야 한다. 가능한 $k$는 $1$, $3$, $5$이고 각각의 $n$은 $$k=1:\\ n = 2^2 = 4,\\qquad k=3:\\ n = 2^5 = 32,\\qquad k=5:\\ n = 2^8 = 256$$ 따라서 모든 $n$의 값의 합은 $4 + 32 + 256 = 292$이므로 정답은 ①이다.",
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
    "difficultyReason": "로그 값이 특정 자연수 집합에 속할 때 진수 $n$의 자연수 조건을 홀짝성으로 거르는 문항이다.",
    "level": "중",
    "primaryMethod": "식 전체를 $6$ 이하의 자연수 $k$로 두고 $n=2^{(3k+1)/2}$가 자연수가 되는 홀수 $k$만 추린다.",
    "decisiveStep": "$k\\in\\{1,3,5\\}$일 때만 지수가 정수가 되어 $n=4, 32, 256$이 됨을 확인한다.",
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
            "term": "합",
            "src": "stem",
            "quote": "모든 n의 값의 합은?"
          }
        ],
        "method": [
          {
            "term": "로그",
            "src": "solution",
            "quote": "n=2^{(3k+1)/2}"
          }
        ],
        "given": [
          {
            "term": "로그",
            "src": "stem",
            "quote": "\\frac{2\\log_2 n-1}{3}"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "6 이하의 자연수"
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
    "content": "$7$ 이하의 자연수 $n$과 실수 $k$에 대하여 방정식 $(x^n - 2)(x^{2n} - 2) = 0$을 만족시키는 모든 실근의 곱을 $k$라 하자. $n + k$의 최댓값과 최솟값의 차를 $a + b \\cdot 2^c$ 꼴로 나타낼 때, $a + b + c$의 값은? (단, $a$는 자연수, $b=1$, $0<c<1$)",
    "choices": [
      "$\\dfrac{17}{2}$",
      "$\\dfrac{19}{2}$",
      "$10$",
      "$\\dfrac{23}{2}$",
      "$\\dfrac{21}{2}$"
    ],
    "answer": "⑤",
    "solution": "1. $n$이 홀수일 때 ($n = 1, 3, 5, 7$): $x^n = 2$의 실근은 $2^{\\frac{1}{n}}$ ($1$개), $x^{2n} = 2$의 실근은 $\\pm 2^{\\frac{1}{2n}}$ ($2$개)이므로 $$k = 2^{\\frac{1}{n}} \\cdot 2^{\\frac{1}{2n}} \\cdot \\left(-2^{\\frac{1}{2n}}\\right) = -2^{\\frac{2}{n}}$$ $\\begin{aligned} n=1 &: n+k = 1 - 4 = -3 \\\\ n=3 &: n+k = 3 - 2^{\\frac{2}{3}} > 1 \\\\ n=5 &: n+k = 5 - 2^{\\frac{2}{5}} > 3 \\\\ n=7 &: n+k = 7 - 2^{\\frac{2}{7}} < 6 \\end{aligned}$\n2. $n$이 짝수일 때 ($n = 2, 4, 6$): $x^n = 2$의 실근은 $\\pm 2^{\\frac{1}{n}}$ ($2$개), $x^{2n} = 2$의 실근은 $\\pm 2^{\\frac{1}{2n}}$ ($2$개)이므로 $$k = \\left(-2^{\\frac{2}{n}}\\right)\\left(-2^{\\frac{1}{n}}\\right) = 2^{\\frac{3}{n}}$$ $\\begin{aligned} n=2 &: n+k = 2 + 2^{\\frac{3}{2}} = 2 + 2\\sqrt{2} \\approx 4.828 \\\\ n=4 &: n+k = 4 + 2^{\\frac{3}{4}} < 6 \\\\ n=6 &: n+k = 6 + 2^{\\frac{1}{2}} = 6 + \\sqrt{2} \\approx 7.414 \\end{aligned}$ 따라서 최댓값은 $6 + 2^{\\frac{1}{2}}$, 최솟값은 $-3$이므로 그 차는 $$(6 + 2^{\\frac{1}{2}}) - (-3) = 9 + 1 \\cdot 2^{\\frac{1}{2}}$$ $a = 9$, $b = 1$, $c = \\dfrac{1}{2}$이므로 $a + b + c = 9 + 1 + \\dfrac{1}{2} = \\dfrac{21}{2}$이다. 따라서 정답은 ⑤이다.",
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
    "difficultyReason": "홀짝성에 따른 거듭제곱근 실근 부호 판별과 지수 대소비교를 결합한 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "$n$의 홀짝성에 따라 $(x^n-2)(x^{2n}-2)=0$의 실근 개수와 곱 $k$의 부호를 나누고 $n\\le 7$에서 $n+k$의 최대·최소를 비교한다.",
    "decisiveStep": "홀수일 때 $k=-2^{2/n}$($n=1$ 최소 $-3$), 짝수일 때 $k=2^{3/n}$($n=6$ 최대 $6+2^{1/2}$)임을 대소비교로 확정한다.",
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
            "quote": "a+b+c의 값은?"
          }
        ],
        "method": [
          {
            "term": "거듭제곱근",
            "src": "solution",
            "quote": "k=-2^{2/n}, k=2^{3/n}"
          },
          {
            "term": "대소비교",
            "src": "solution",
            "quote": "n=6 최대, n=1 최소"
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
            "quote": "7 이하의 자연수 n"
          },
          {
            "term": "범위",
            "src": "stem",
            "quote": "0<c<1, |b|=1"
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
    "content": "$a>0$인 실수 $a$에 대하여 두 곡선 $y = \\log_2\\left(-\\dfrac{16}{x}\\right)$, $y = \\log_2(x + 10a)$가 서로 다른 두 점 $\\text{A}$, $\\text{B}$에서 만난다. 선분 $\\text{AB}$의 중점이 직선 $4x + 5y + 18 = 0$ 위에 있을 때, $a$의 값은?",
    "choices": [
      "$\\dfrac{4}{5}$",
      "$1$",
      "$\\dfrac{6}{5}$",
      "$\\dfrac{7}{5}$",
      "$\\dfrac{8}{5}$"
    ],
    "answer": "④",
    "solution": "진수 조건은 $x < 0$이고 $x > -10a$, 즉 $-10a < x < 0$이다. 두 곡선의 교점의 $x$좌표를 $\\alpha$, $\\beta$ ($\\alpha < \\beta$)라 하면 $$-\\frac{16}{x} = x + 10a \\implies x^2 + 10ax + 16 = 0$$ 근과 계수의 관계에 의해 $\\alpha + \\beta = -10a$, $\\alpha\\beta = 16$이다. (서로 다른 두 음근이 존재하려면 판별식 $25a^2-16>0$, 즉 $a>\\frac{4}{5}$이다.) 선분 $\\text{AB}$의 중점의 좌표는 $$\\left(\\frac{\\alpha+\\beta}{2},\\ \\frac{\\log_2\\left(-\\frac{16}{\\alpha}\\right)+\\log_2\\left(-\\frac{16}{\\beta}\\right)}{2}\\right) = \\left(-5a,\\ \\frac{1}{2}\\log_2\\frac{256}{\\alpha\\beta}\\right) = (-5a,\\ 2)$$ 이 중점이 직선 $4x + 5y + 18 = 0$ 위에 있으므로 $$4(-5a) + 5(2) + 18 = 0 \\implies 20a = 28 \\implies a = \\frac{7}{5}$$ ($a = \\frac{7}{5} > \\frac{4}{5}$이므로 조건을 만족한다.) 따라서 정답은 ④이다.",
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
    "difficultyReason": "로그방정식의 두 근의 합·곱을 중점의 로그 성질과 직선 대입으로 연결하는 4단계 문항이다.",
    "level": "상",
    "primaryMethod": "두 로그함수의 교점 방정식 $x^2+10ax+16=0$에서 근과 계수의 관계로 중점의 $x$좌표와 $y$좌표를 구해 직선에 대입한다.",
    "decisiveStep": "$\\alpha\\beta=16$으로 중점의 $y$좌표가 $\\frac{1}{2}\\log_2\\frac{256}{16}=2$로 상수가 됨을 이용해 $a=\\frac{7}{5}$를 구한다.",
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
            "term": "값",
            "src": "stem",
            "quote": "a의 값은?"
          }
        ],
        "method": [
          {
            "term": "로그방정식",
            "src": "solution",
            "quote": "x^2+10ax+16=0"
          },
          {
            "term": "중점",
            "src": "solution",
            "quote": "(-5a, 2)"
          }
        ],
        "given": [
          {
            "term": "로그함수",
            "src": "stem",
            "quote": "y=\\log_2(-\\frac{16}{x}), y=\\log_2(x+10a)"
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
    "hold": "",
    "solutionImage": "assets/images/26_효천고_1학기_중간_고2_대수_유사3/q15-solution.svg",
    "solutionImageAlt": "a=7/5일 때 로그를 취하기 전의 두 진수 y=−16/x와 y=x+14를 그렸다. 두 교점의 x좌표는 원래 두 로그곡선 교점의 x좌표와 같고 그 평균은 −7이다. 세로 좌표는 로그를 취하기 전의 값이다.",
    "solutionImageCaption": "a=7/5일 때 로그를 취하기 전의 두 진수 y=−16/x와 y=x+14를 그렸다. 두 교점의 x좌표는 원래 두 로그곡선 교점의 x좌표와 같고 그 평균은 −7이다. 세로 좌표는 로그를 취하기 전의 값이다."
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
    "content": "함수 $f(x) = \\begin{cases} 2^x & (x > 2) \\\\ -2^x + 8 & (x \\le 2) \\end{cases}$에 대하여 방정식 $4^{f(x)} - 17 \\times 2^{n + f(x)} + 2^{2n+4} = 0$의 서로 다른 실근의 개수가 $3$개가 되도록 하는 모든 자연수 $n$의 값의 합은?",
    "choices": [
      "$14$",
      "$16$",
      "$18$",
      "$20$",
      "$22$"
    ],
    "answer": "③",
    "solution": "$t = 2^{f(x)}$ ($t > 0$)이라 치환하면 $$t^2 - 17 \\cdot 2^n t + 16 \\cdot 2^{2n} = 0 \\implies (t - 2^n)(t - 16\\cdot 2^n) = 0$$ 따라서 $f(x) = n$ 또는 $f(x) = n + 4$이다. 한편 $y = f(x)$의 그래프를 조사하면:\n\n\n* $x \\le 2$일 때 $2^x \\in (0,\\ 4]$이므로 $f(x) = -2^x + 8$은 $[4,\\ 8)$에서 감소한다.\n* $x > 2$일 때 $f(x) = 2^x$는 $(4,\\ \\infty)$에서 증가한다. 따라서 직선 $y = k$와 $y = f(x)$의 교점의 개수는 $$k < 4:\\ 0\\text{개},\\quad k = 4:\\ 1\\text{개},\\quad 4 < k < 8:\\ 2\\text{개},\\quad k \\ge 8:\\ 1\\text{개}$$ $f(x)=n$과 $f(x)=n+4$의 실근 개수의 합이 $3$이 되려면, 둘 중 하나는 교점이 $2$개($4<k<8$), 나머지 하나는 교점이 $1$개($k=4$ 또는 $k\\ge 8$)여야 한다.\n1. $4 < n < 8$이고 $n+4 \\ge 8$인 경우: $n \\in \\{5, 6, 7\\}$ (모두 $n+4 \\ge 9 \\ge 8$ 성립)\n2. $n = 4$이고 $4 < n+4 < 8$인 경우: $n+4=8$이라 교점이 $1+1=2$개 (불가능)\n3. $n < 4$이면 $f(x)=n$의 교점이 $0$개라 합이 최대 $2$개 (불가능) 따라서 가능한 자연수 $n$은 $5$, $6$, $7$이고 그 합은 $5 + 6 + 7 = 18$이다. 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "구간별 지수함수의 방정식 실근 개수를 판별하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "구간별 지수함수 y=f(x) (x<=2에서 -2^x+8, x>2에서 2^x) 및 수평선 y=n, y=n+4 교점 작도 지원",
      "spec": "좌표축 위에 점근선 y=8(점선) 아래에서 감소하다가 (2,4)에서 꺾여 증가하는 구간별 지수곡선 y=f(x)를 그리고, 수평선 y=n 및 y=n+4와의 교점 개수를 표시한다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수 치환 방정식과 구간별 지수함수의 치역별 교점 개수 분류를 결합한 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "$t=2^{f(x)}$로 치환·인수분해해 $f(x)=n$ 또는 $f(x)=n+4$를 얻고 구간별 지수함수 그래프와 교점 개수를 경우분류한다.",
    "decisiveStep": "$y=k$의 교점 개수 표($4<k<8$이면 $2$개, $k=4$ 또는 $k\\ge 8$이면 $1$개)에서 $n\\in\\{5,6,7\\}$을 확정한다.",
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
            "term": "합",
            "src": "stem",
            "quote": "모든 자연수 n의 값의 합은?"
          }
        ],
        "method": [
          {
            "term": "치환",
            "src": "solution",
            "quote": "t=2^{f(x)}"
          },
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "4<n<8, n+4\\ge 8"
          }
        ],
        "given": [
          {
            "term": "지수방정식",
            "src": "stem",
            "quote": "4^{f(x)}-17\\times 2^{n+f(x)}+2^{2n+4}=0"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "자연수 n"
          },
          {
            "term": "개수",
            "src": "stem",
            "quote": "서로 다른 실근의 개수가 3개"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/26_효천고_1학기_중간_고2_대수_유사3/q16-solution.svg",
    "solutionImageAlt": "왼쪽 가지는 높이 8에 도달하지 않고 (2,4)에서 오른쪽 가지와 이어진다. n=6의 예에서 y=6은 두 가지에서, y=10은 오른쪽에서만 만나 모두 세 교점이다.",
    "solutionImageCaption": "왼쪽 가지는 높이 8에 도달하지 않고 (2,4)에서 오른쪽 가지와 이어진다. n=6의 예에서 y=6은 두 가지에서, y=10은 오른쪽에서만 만나 모두 세 교점이다."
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
    "standardUnitKey": "H22-A-03",
    "subUnitKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "conceptClusterKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "category": "로그함수",
    "tags": [
      "H22-A-03",
      "H22-A-03-LOGARITHMIC_FUNCTION",
      "H22-A-03-LOGARITHMIC_FUNCTION"
    ],
    "content": "상수 $k$에 대하여 정의역과 공역이 각각 실수 전체의 집합인 함수 $$f(x) = \\begin{cases} 2^{-x-3} & (x < k) \\\\ -\\log_2(x+3) - 3 & (x \\ge k) \\end{cases}$$ 가 일대일 대응이다. 함수 $$g(x) = \\begin{cases} \\log_2(3-x) + 3 & (x < -k) \\\\ -2^{x-3} + 3 & (x \\ge -k) \\end{cases}$$ 라 할 때, $f(a) \\le b \\le g(a)$를 만족시키는 정수 $a$, $b$의 모든 순서쌍 $(a,\\ b)$의 개수는? (단, $-3 \\le a \\le 0$)",
    "choices": [
      "$29$",
      "$31$",
      "$33$",
      "$35$",
      "$37$"
    ],
    "answer": "③",
    "solution": "$f$의 두 식은 모두 감소하므로 $f$가 일대일 대응이 되려면 경계 $x=k$에서 두 치역이 이어져야 한다. $$2^{-k-3} = -\\log_2(k+3) - 3$$ $k+3 > 0$이고 좌변 $2^{-k-3} > 0$이므로 $$-\\log_2(k+3) - 3 > 0 \\implies \\log_2(k+3) < -3 \\implies 0 < k+3 < \\frac{1}{8}$$ 따라서 $-3 < k < -\\dfrac{23}{8} < -2$이고, $\\dfrac{23}{8} < -k < 3$이다. 그러므로 $a = -3$은 $a < k$, $a = -2, -1, 0$은 $a \\ge k$이며, 모든 $a \\in \\{-3, -2, -1, 0\\}$은 $a < -k$이다. 각 $a$에 대하여 $f(a)$, $g(a)$와 정수 $b$의 개수는 다음과 같다. $\\begin{aligned} a = -3 &: f(-3) = 2^0 = 1,\\ g(-3) = \\log_2 6 + 3 \\in (5, 6) \\implies b \\in \\{1, 2, 3, 4, 5\\}\\ (5\\text{개}) \\\\ a = -2 &: f(-2) = -\\log_2 1 - 3 = -3,\\ g(-2) = \\log_2 5 + 3 \\in (5, 6) \\implies b \\in \\{-3, -2, \\dots, 5\\}\\ (9\\text{개}) \\\\ a = -1 &: f(-1) = -\\log_2 2 - 3 = -4,\\ g(-1) = \\log_2 4 + 3 = 5 \\implies b \\in \\{-4, -3, \\dots, 5\\}\\ (10\\text{개}) \\\\ a = 0 &: f(0) = -\\log_2 3 - 3 \\in (-5, -4),\\ g(0) = \\log_2 3 + 3 \\in (4, 5) \\implies b \\in \\{-4, -3, \\dots, 4\\}\\ (9\\text{개}) \\end{aligned}$ 따라서 순서쌍 $(a,\\ b)$의 개수는 $5 + 9 + 10 + 9 = 33$이므로 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "초월방정식의 근을 직접 풀지 않고 부등식으로 경계 $k$의 구간을 추정해 격자점을 세는 최고난도 문항이다.",
    "level": "상",
    "primaryMethod": "일대일 대응 조건 $2^{-k-3}=-\\log_2(k+3)-3>0$으로 $k\\in(-3, -23/8)$을 부등식으로 가두고 각 정수 $a$마다 정수 $b$의 개수를 센다.",
    "decisiveStep": "$k$의 정확한 값 대신 부등식 $-3<k<-\\frac{23}{8}$만으로 $a=-3,-2,-1,0$의 가지 선택과 대소비교를 확정한다.",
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
      "format": "개수형",
      "slots": {
        "goal": [
          {
            "term": "개수",
            "src": "stem",
            "quote": "모든 순서쌍 (a, b)의 개수는?"
          }
        ],
        "method": [
          {
            "term": "일대일대응",
            "src": "solution",
            "quote": "2^{-k-3}=-\\log_2(k+3)-3>0"
          },
          {
            "term": "부등식",
            "src": "solution",
            "quote": "-3<k<-\\frac{23}{8}"
          }
        ],
        "given": [
          {
            "term": "지수함수",
            "src": "stem",
            "quote": "f(x), g(x)"
          }
        ],
        "condition": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "정수 a, b"
          },
          {
            "term": "범위",
            "src": "stem",
            "quote": "-3\\le a\\le 0"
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
    "content": "다음을 만족시키는 각 $\\theta$는 제 몇 사분면의 각인지 쓰시오. $$\\cos\\theta > 0,\\qquad \\sin\\theta < 0$$",
    "choices": [],
    "answer": "제$4$사분면",
    "solution": "$\\cos\\theta > 0$인 사분면은 제$1$사분면과 제$4$사분면이고, $\\sin\\theta < 0$인 사분면은 제$3$사분면과 제$4$사분면이다. 따라서 두 조건을 모두 만족시키는 각 $\\theta$는 제$4$사분면의 각이다.",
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
    "difficultyReason": "삼각함수의 사분면별 부호를 바로 판별하는 기초 단답형 문항이다.",
    "level": "하",
    "primaryMethod": "$\\cos\\theta$와 $\\sin\\theta$의 사분면별 부호 표를 적용하여 공통 사분면을 찾는다.",
    "decisiveStep": "$\\cos\\theta>0$(1, 4사분면)과 $\\sin\\theta<0$(3, 4사분면)의 교집합인 제4사분면을 확정한다.",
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
      "format": "단답형",
      "slots": {
        "goal": [
          {
            "term": "사분면",
            "src": "stem",
            "quote": "제 몇 사분면의 각인지 쓰시오."
          }
        ],
        "method": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "\\cos\\theta>0, \\sin\\theta<0"
          }
        ],
        "given": [
          {
            "term": "삼각함수",
            "src": "stem",
            "quote": "\\cos\\theta>0, \\sin\\theta<0"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/26_효천고_1학기_중간_고2_대수_유사3/q18-solution.svg",
    "solutionImageAlt": "가로 성분이 양수이고 세로 성분이 음수인 한 동경의 예이다. 두 조건을 동시에 만족하는 부분은 제4사분면이다.",
    "solutionImageCaption": "가로 성분이 양수이고 세로 성분이 음수인 한 동경의 예이다. 두 조건을 동시에 만족하는 부분은 제4사분면이다."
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
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_LOG",
    "category": "로그",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "[단답형 2], [서술형 3]에 해당되는 문제입니다. $\\log_a(ab)$, $\\log_a b$, $\\log_b a$, $\\log_a\\dfrac{a}{b}$의 대소를 다음 물음에 맞게 비교하시오. $a = 2$, $b = 3$일 때, 대소를 비교하시오.",
    "choices": [],
    "answer": "$\\log_a(ab) > \\log_a b > \\log_b a > \\log_a\\dfrac{a}{b}$",
    "solution": "$a = 2$, $b = 3$을 대입하면 $\\begin{aligned} \\log_2(2\\times 3) &= 1 + \\log_2 3 > 2 \\\\ 1 < \\log_2 3 &< 2 \\\\ 0 < \\log_3 2 &< 1 \\\\ \\log_2\\frac{2}{3} &= 1 - \\log_2 3 < 0 \\end{aligned}$ 따라서 $\\log_a(ab) > \\log_a b > \\log_b a > \\log_a\\dfrac{a}{b}$이다.",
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
    "difficultyReason": "로그 성질로 식을 분해한 뒤 정수 경계 $0, 1, 2$를 기준으로 네 수의 대소를 비교하는 단답형 문항이다.",
    "level": "하",
    "primaryMethod": "주어진 $a=2, b=3$을 대입해 네 로그 식을 정수 경계 $2, 1, 0$과 비교한다.",
    "decisiveStep": "$\\log_2 6>2>\\log_2 3>1>\\log_3 2>0>\\log_2(2/3)$로 대소를 분리한다.",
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
            "term": "대소비교",
            "src": "stem",
            "quote": "대소를 비교하시오."
          }
        ],
        "method": [
          {
            "term": "대소비교",
            "src": "solution",
            "quote": "2>\\log_2 3>1>\\log_3 2>0"
          }
        ],
        "given": [
          {
            "term": "로그",
            "src": "stem",
            "quote": "\\log_a(ab), \\log_a b, \\log_b a, \\log_a(a/b)"
          }
        ],
        "condition": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "a=2, b=3"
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
    "content": "다음 부등식 $\\log_{\\frac{1}{3}}(4x - 3) > -2$를 만족하는 $x$의 범위를 구하고 그 과정을 서술하시오.",
    "choices": [],
    "answer": "$\\dfrac{3}{4} < x < 3$",
    "solution": "진수 조건에 의하여 $4x - 3 > 0 \\implies x > \\dfrac{3}{4}$이다. 부등식의 우변을 밑이 $\\dfrac{1}{3}$인 로그로 나타내면 $$\\log_{\\frac{1}{3}}(4x - 3) > \\log_{\\frac{1}{3}}\\left(\\frac{1}{3}\\right)^{-2} = \\log_{\\frac{1}{3}} 9$$ 밑 $\\dfrac{1}{3}$이 $0 < \\dfrac{1}{3} < 1$이므로 부등호 방향이 바뀌어 $$4x - 3 < 9 \\implies 4x < 12 \\implies x < 3$$ 진수 조건과 연립하면 $\\dfrac{3}{4} < x < 3$이다.",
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
    "difficultyReason": "감소 로그부등식에서 진수 조건과 부등호 방향 전환을 함께 서술해야 하는 문항이다.",
    "level": "중",
    "primaryMethod": "진수 조건 $4x-3>0$을 먼저 구하고 밑 $1/3<1$에 따른 부등호 반전을 적용해 연립한다.",
    "decisiveStep": "$-2=\\log_{1/3}9$로 바꾼 뒤 부등호 방향을 뒤집어 $4x-3<9$와 진수 조건 $x>3/4$를 결합한다.",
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
      "format": "서술형",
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
            "term": "로그부등식",
            "src": "solution",
            "quote": "4x-3<9"
          },
          {
            "term": "로그",
            "src": "solution",
            "quote": "진수 조건 4x-3>0"
          }
        ],
        "given": [
          {
            "term": "로그부등식",
            "src": "stem",
            "quote": "\\log_{1/3}(4x-3)>-2"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/26_효천고_1학기_중간_고2_대수_유사3/q20-solution.svg",
    "solutionImageAlt": "점근선 x=3/4는 정의역에 포함되지 않는다. 감소하는 로그곡선이 y=−2보다 위에 있는 쪽은 교점 x=3의 왼쪽이며, 교점 자체는 부등호가 엄격하므로 제외한다.",
    "solutionImageCaption": "점근선 x=3/4는 정의역에 포함되지 않는다. 감소하는 로그곡선이 y=−2보다 위에 있는 쪽은 교점 x=3의 왼쪽이며, 교점 자체는 부등호가 엄격하므로 제외한다."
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
    "content": "다음 방정식 $5^{2x} - 3k \\cdot 5^x + 6k + 3 = 0$의 두 실근의 비가 $1 : 2$일 때, 실수 $k$의 값을 구하고 그 과정을 서술하시오.",
    "choices": [],
    "answer": "$4$",
    "solution": "주어진 방정식의 두 실근을 $\\alpha$, $2\\alpha$ ($\\alpha \\neq 0$)라 하자. $t = 5^x$ ($t > 0$)이라 치환하면 이차방정식 $$t^2 - 3kt + 6k + 3 = 0$$ 의 두 양의 근은 $t_1 = 5^\\alpha$, $t_2 = 5^{2\\alpha} = t_1^2$이다. 근과 계수의 관계에 의하여 $$\\begin{cases} t_1 + t_1^2 = 3k \\\\ t_1^3 = 6k + 3 \\end{cases}$$ 첫째 식에서 $3k = t_1^2 + t_1$이므로 $6k = 2(t_1^2 + t_1)$을 둘째 식에 대입하면 $$\\begin{aligned} t_1^3 &= 2t_1^2 + 2t_1 + 3 \\\\ t_1^3 - 2t_1^2 - 2t_1 - 3 &= 0 \\\\ (t_1 - 3)(t_1^2 + t_1 + 1) &= 0 \\end{aligned}$$ 모든 실수 $t_1$에 대하여 $t_1^2 + t_1 + 1 = \\left(t_1+\\frac{1}{2}\\right)^2 + \\frac{3}{4} > 0$이므로 $t_1 = 3$이다. 따라서 $3k = 3 + 3^2 = 12$이므로 $k = 4$이다.",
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
    "difficultyReason": "지수방정식 치환과 근의 비 $1:2$ 조건을 근과 계수의 관계·삼차방정식 인수분해로 연결하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "두 근을 $\\alpha, 2\\alpha$로 두고 $t=5^x$ 치환 이차방정식의 두 근 $t_1, t_1^2$에 근과 계수의 관계를 적용해 $k$를 소거한다.",
    "decisiveStep": "삼차방정식 $t_1^3-2t_1^2-2t_1-3=(t_1-3)(t_1^2+t_1+1)=0$에서 유일한 실근 $t_1=3$을 구해 $k=4$를 얻는다.",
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
      "format": "서술형",
      "slots": {
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "실수 k의 값을 구하고"
          }
        ],
        "method": [
          {
            "term": "치환",
            "src": "solution",
            "quote": "t=5^x"
          },
          {
            "term": "방정식",
            "src": "solution",
            "quote": "(t_1-3)(t_1^2+t_1+1)=0"
          }
        ],
        "given": [
          {
            "term": "지수방정식",
            "src": "stem",
            "quote": "5^{2x}-3k\\cdot 5^x+6k+3=0"
          }
        ],
        "condition": [
          {
            "term": "비율",
            "src": "stem",
            "quote": "두 실근의 비가 1:2"
          },
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 k"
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
    "content": "[단답형 2], [서술형 3]에 해당되는 문제입니다. $\\log_a(ab)$, $\\log_a b$, $\\log_b a$, $\\log_a\\dfrac{a}{b}$의 대소를 다음 물음에 맞게 비교하시오. $1 < a < b < a^2$을 만족하는 실수 $a$, $b$에 대하여 대소를 비교하고 그 과정을 서술하시오.",
    "choices": [],
    "answer": "$\\log_a(ab) > \\log_a b > \\log_b a > \\log_a\\dfrac{a}{b}$",
    "solution": "$1 < a < b < a^2$의 각 변에 밑이 $a$ ($a>1$)인 로그를 취하면 $$\\log_a 1 < \\log_a a < \\log_a b < \\log_a a^2 \\implies 1 < \\log_a b < 2$$ 이제 네 식을 각각 평가하면:\n\n\n1. $\\log_a(ab) = 1 + \\log_a b$이므로 $2 < \\log_a(ab) < 3$이다.\n2. $1 < \\log_a b < 2$이다.\n3. $\\log_b a = \\dfrac{1}{\\log_a b}$이고 $1 < \\log_a b < 2$이므로 $\\dfrac{1}{2} < \\log_b a < 1$이다.\n4. $\\log_a\\dfrac{a}{b} = 1 - \\log_a b$이고 $1 < \\log_a b < 2$이므로 $-1 < \\log_a\\dfrac{a}{b} < 0$이다. 따라서 $\\log_a(ab) > \\log_a b > \\log_b a > \\log_a\\dfrac{a}{b}$이다.",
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
    "difficultyReason": "미지수 부등식 조건에서 로그함수의 단조성을 이용해 대소를 엄밀히 증명하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "부등식 $1<a<b<a^2$에 밑 $a>1$인 증가 로그를 취해 $1<\\log_a b<2$를 얻은 뒤 네 식의 범위를 각각 구한다.",
    "decisiveStep": "$\\log_a b\\in(1,2)$로부터 네 식이 각각 $(2,3), (1,2), (1/2,1), (-1,0)$에 속함을 보여 대소를 확정한다.",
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
      "format": "서술형",
      "slots": {
        "goal": [
          {
            "term": "대소비교",
            "src": "stem",
            "quote": "대소를 비교하고 그 과정을 서술하시오."
          }
        ],
        "method": [
          {
            "term": "대소비교",
            "src": "solution",
            "quote": "1<\\log_a b<2"
          }
        ],
        "given": [
          {
            "term": "로그",
            "src": "stem",
            "quote": "\\log_a(ab), \\log_a b, \\log_b a, \\log_a(a/b)"
          }
        ],
        "condition": [
          {
            "term": "부등식",
            "src": "stem",
            "quote": "1<a<b<a^2"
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
    "standardUnitKey": "H22-A-03",
    "subUnitKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "conceptClusterKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "category": "로그함수",
    "tags": [
      "H22-A-03",
      "H22-A-03-LOGARITHMIC_FUNCTION",
      "H22-A-03-LOGARITHMIC_FUNCTION"
    ],
    "content": "그림과 같이 기울기가 $-1$인 직선이 두 곡선 $y = 2^x$, $y = \\log_2 x$와 만나는 두 점을 각각 $\\text{A}$, $\\text{B}$라 하고, 점 $\\text{B}$를 지나고 $x$축과 평행한 직선이 곡선 $y = 2^x$와 만나는 점을 $\\text{C}$라 하자. 선분 $\\text{AB}$의 길이가 $12\\sqrt{2}$, 삼각형 $\\text{ABC}$의 넓이가 $84$이다. 점 $\\text{A}$의 $x$좌표를 $\\alpha$라 할 때, $\\alpha - \\log_2 \\alpha$의 값을 구하고 그 과정을 서술하시오. (단, $\\text{O}$는 원점이고 $\\alpha > 1$이다.)\n\n\n[그림]",
    "choices": [],
    "answer": "$2$",
    "solution": "두 함수 $y = 2^x$과 $y = \\log_2 x$는 직선 $y = x$에 대하여 대칭이고, 직선 $\\text{AB}$의 기울기가 $-1$이므로 두 점 $\\text{A}$, $\\text{B}$는 직선 $y = x$에 대하여 대칭이다. 점 $\\text{A}$의 좌표를 $\\text{A}(\\alpha,\\ 2^\\alpha)$라 하면 $\\text{B}(2^\\alpha,\\ \\alpha)$이다. ($\\alpha > 1$이므로 $2^\\alpha > \\alpha$) $\\overline{\\text{AB}} = \\sqrt{2}(2^\\alpha - \\alpha) = 12\\sqrt{2}$이므로 $$2^\\alpha - \\alpha = 12 \\quad \\cdots\\ \\text{①}$$ 점 $\\text{B}$를 지나고 $x$축과 평행한 직선은 $y = \\alpha$이므로 곡선 $y = 2^x$과의 교점 $\\text{C}$의 좌표는 $\\text{C}(\\log_2\\alpha,\\ \\alpha)$이다. 삼각형 $\\text{ABC}$에서 밑변 $\\overline{\\text{BC}} = 2^\\alpha - \\log_2\\alpha$, 높이 $h = 2^\\alpha - \\alpha = 12$이므로 넓이가 $84$라는 조건에서 $$\\frac{1}{2}(2^\\alpha - \\log_2\\alpha) \\times 12 = 84 \\implies 2^\\alpha - \\log_2\\alpha = 14 \\quad \\cdots\\ \\text{②}$$ ②에서 ①을 변끼리 빼면 $$\\alpha - \\log_2\\alpha = 14 - 12 = 2$$ 이다.",
    "questionPlan": {
      "status": "UNSUPPORTED",
      "reason": "서로 역함수 관계인 지수·로그함수와 기울기 -1인 직선, 평행선으로 이루어진 삼각형 ABC의 기하 배치를 보여주는 도식이 필요함",
      "target": "제1사분면에 곡선 y=2^x와 y=log_2 x, 대칭축 y=x(점선)를 그리고, 기울기가 -1인 직선이 두 곡선과 만나는 점 A(alpha, 2^alpha), B(2^alpha, alpha) 및 B를 지나고 x축에 평행한 직선이 y=2^x와 만나는 점 C(log_2 alpha, alpha)를 꼭짓점으로 하는 삼각형 ABC를 나타낸 좌표평면 그림"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "해설은 대칭성·좌표·넓이 식만으로 완결됨"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수·로그 역함수 대칭과 선분 길이·삼각형 넓이 연립식을 소거해 초월방정식을 우회하는 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "역함수 대칭성($y=x$)으로 $\\text{B}(2^\\alpha, \\alpha)$와 $\\text{C}(\\log_2\\alpha, \\alpha)$의 좌표를 세우고 선분 길이와 넓이 식을 연립해 소거한다.",
    "decisiveStep": "$2^\\alpha-\\alpha=12$와 $2^\\alpha-\\log_2\\alpha=14$를 변끼리 빼서 $\\alpha-\\log_2\\alpha=2$를 직접 구한다.",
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
      "format": "서술형",
      "slots": {
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "\\alpha-\\log_2\\alpha의 값을 구하고"
          }
        ],
        "method": [
          {
            "term": "역함수",
            "src": "solution",
            "quote": "y=x 대칭"
          },
          {
            "term": "넓이",
            "src": "solution",
            "quote": "\\frac{1}{2}(2^\\alpha-\\log_2\\alpha)\\times 12=84"
          }
        ],
        "given": [
          {
            "term": "지수함수",
            "src": "stem",
            "quote": "y=2^x"
          },
          {
            "term": "로그함수",
            "src": "stem",
            "quote": "y=\\log_2 x"
          }
        ],
        "condition": [
          {
            "term": "길이",
            "src": "stem",
            "quote": "\\overline{AB}=12\\sqrt{2}"
          },
          {
            "term": "넓이",
            "src": "stem",
            "quote": "넓이가 84"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/26_효천고_1학기_중간_고2_대수_유사3/q23-solution.svg",
    "solutionImageAlt": "역함수의 대칭축 y=x에 대해 A,B가 대칭이다. BC의 길이는 14이며, A에서 BC에 내린 수직 높이는 12이다. A, B, C의 실제 좌표에서 이 관계를 확인한다.",
    "solutionImageCaption": "역함수의 대칭축 y=x에 대해 A,B가 대칭이다. BC의 길이는 14이며, A에서 BC에 내린 수직 높이는 12이다. A, B, C의 실제 좌표에서 이 관계를 확인한다.",
    "image": "assets/images/26_효천고_1학기_중간_고2_대수_유사3/q23-problem.svg",
    "imageAlt": "지수곡선 위 A와 로그곡선 위 B를 잇는 직선 l, 그리고 B와 같은 높이의 지수곡선 위 C가 있다. A, B, C의 수치 좌표는 쓰지 않았다."
  }
];
