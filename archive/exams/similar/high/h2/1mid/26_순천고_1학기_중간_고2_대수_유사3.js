window.examTitle = "26_순천고_1학기_중간_고2_대수_유사3";
window.examDisplayTitle = "26_순천고_1학기_중간_고2_대수_유사2";

window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "questionType": "객관식",
    "score": 3.2,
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
    "content": "$5^{-2}\\times 125^{\\frac{4}{3}}$의 값은?",
    "choices": [
      "$25$",
      "$5$",
      "$1$",
      "$\\dfrac{1}{5}$",
      "$125$"
    ],
    "answer": "①",
    "solution": "$\\begin{aligned} 5^{-2}\\times 125^{\\frac{4}{3}} &= 5^{-2}\\times\\left(5^3\\right)^{\\frac{4}{3}} \\\\ &= 5^{-2}\\times 5^4 \\\\ &= 5^{-2+4} = 5^2 = 25 \\end{aligned}$ 따라서 정답은 ①이다.",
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
    "difficultyReason": "유리수 지수법칙을 바로 적용하는 1단계 계산 문항이다.",
    "level": "하",
    "primaryMethod": "$125=5^3$으로 밑을 $5$로 통일한 뒤 지수법칙으로 $5^{-2+4}$를 계산한다.",
    "decisiveStep": "$(5^3)^{\\frac{4}{3}}=5^4$로 정리해 지수를 더한다.",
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
            "quote": "값은?"
          }
        ],
        "method": [
          {
            "term": "지수법칙",
            "src": "solution",
            "quote": "5^{-2}\\times 5^4=5^2"
          }
        ],
        "given": [
          {
            "term": "지수",
            "src": "stem",
            "quote": "5^{-2}\\times 125^{\\frac{4}{3}}"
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
    "score": 3.2,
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
    "content": "$\\sqrt[3]{\\sqrt{19}+3}\\times\\sqrt[3]{\\sqrt{19}-3}\\div\\sqrt[6]{25}$의 값은?",
    "choices": [
      "$\\sqrt[3]{10}$",
      "$\\sqrt[3]{5}$",
      "$\\sqrt[3]{2}$",
      "$2$",
      "$5$"
    ],
    "answer": "③",
    "solution": "$\\begin{aligned} \\sqrt[3]{\\sqrt{19}+3}\\times\\sqrt[3]{\\sqrt{19}-3}\\div\\sqrt[6]{25} &= \\sqrt[3]{(\\sqrt{19}+3)(\\sqrt{19}-3)}\\div\\sqrt[6]{5^2} \\\\ &= \\sqrt[3]{19-9}\\div\\sqrt[3]{5} \\\\ &= \\sqrt[3]{10}\\div\\sqrt[3]{5} = \\sqrt[3]{\\frac{10}{5}} = \\sqrt[3]{2} \\end{aligned}$ 따라서 정답은 ③이다.",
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
    "difficultyReason": "거듭제곱근의 곱셈·나눗셈 성질과 합차 공식을 함께 적용하는 문항이다.",
    "level": "하",
    "primaryMethod": "합차 공식으로 세제곱근 안의 곱을 $10$으로 정리하고 $\\sqrt[6]{5^2}=\\sqrt[3]{5}$와 나눗셈한다.",
    "decisiveStep": "$\\sqrt[6]{25}=\\sqrt[3]{5}$로 지수를 맞춘 뒤 $\\sqrt[3]{10}\\div\\sqrt[3]{5}=\\sqrt[3]{2}$를 구한다.",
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
            "quote": "값은?"
          }
        ],
        "method": [
          {
            "term": "거듭제곱근",
            "src": "solution",
            "quote": "\\sqrt[3]{10}\\div\\sqrt[3]{5}"
          },
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "(\\sqrt{19}+3)(\\sqrt{19}-3)"
          }
        ],
        "given": [
          {
            "term": "거듭제곱근",
            "src": "stem",
            "quote": "\\sqrt[3]{\\sqrt{19}+3}"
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
    "category": "로그",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "$\\log_3 16\\times\\log_2(3\\sqrt{3})$의 값은?",
    "choices": [
      "$4$",
      "$5$",
      "$\\dfrac{11}{2}$",
      "$\\dfrac{13}{2}$",
      "$6$"
    ],
    "answer": "⑤",
    "solution": "$16=2^4$, $3\\sqrt{3}=3^{\\frac{3}{2}}$이므로 밑의 변환 공식에 의하여 $\\begin{aligned} \\log_3 16\\times\\log_2(3\\sqrt{3}) &= \\log_3 2^4 \\times \\log_2 3^{\\frac{3}{2}} \\\\ &= 4\\log_3 2 \\times \\frac{3}{2}\\log_2 3 \\\\ &= 6\\times(\\log_3 2\\times\\log_2 3) = 6\\times 1 = 6 \\end{aligned}$ 따라서 정답은 ⑤이다.",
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
    "difficultyReason": "로그의 거듭제곱 성질과 밑변환 역수 공식을 바로 적용하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "진수를 $2^4, 3^{\\frac{3}{2}}$로 정리한 뒤 $\\log_3 2\\times\\log_2 3=1$ 역수 관계를 적용한다.",
    "decisiveStep": "밑변환 공식으로 $\\log_3 2\\times\\log_2 3=1$임을 이용해 $4\\times\\frac{3}{2}=6$을 구한다.",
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
            "quote": "값은?"
          }
        ],
        "method": [
          {
            "term": "밑변환",
            "src": "solution",
            "quote": "\\log_3 2\\times\\log_2 3=1"
          },
          {
            "term": "로그",
            "src": "solution",
            "quote": "4\\log_3 2\\times\\frac{3}{2}\\log_2 3"
          }
        ],
        "given": [
          {
            "term": "로그",
            "src": "stem",
            "quote": "\\log_3 16\\times\\log_2(3\\sqrt{3})"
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
    "category": "로그",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "$\\log 4.82=0.6830$임을 이용하여 $\\log x=-2.3170$을 만족시키는 양수 $x$의 값은?",
    "choices": [
      "$0.000482$",
      "$0.0482$",
      "$0.482$",
      "$0.00482$",
      "$48.2$"
    ],
    "answer": "④",
    "solution": "$-2.3170 = -3 + 0.6830$이므로 $\\begin{aligned} \\log x &= -3 + 0.6830 \\\\ &= -3 + \\log 4.82 \\\\ &= \\log 10^{-3} + \\log 4.82 = \\log(4.82\\times 10^{-3}) = \\log 0.00482 \\end{aligned}$ 따라서 $x = 0.00482$이므로 정답은 ④이다.",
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
    "difficultyReason": "음의 상용로그 값을 정수 부분과 양의 소수 부분으로 분리해야 하는 문항이다.",
    "level": "하",
    "primaryMethod": "$-2.3170=-3+0.6830$으로 소수 부분을 양수로 분리한 뒤 진수의 소수점 위치를 결정한다.",
    "decisiveStep": "정수 부분이 $-3$이므로 소수점 아래 셋째 자리에서 처음 $0$이 아닌 숫자가 나타남을 판별한다.",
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
            "quote": "양수 x의 값은?"
          }
        ],
        "method": [
          {
            "term": "상용로그",
            "src": "solution",
            "quote": "-3+0.6830=\\log(4.82\\times 10^{-3})"
          }
        ],
        "given": [
          {
            "term": "상용로그",
            "src": "stem",
            "quote": "\\log 4.82=0.6830"
          },
          {
            "term": "로그",
            "src": "stem",
            "quote": "\\log x=-2.3170"
          }
        ],
        "condition": [
          {
            "term": "양수",
            "src": "stem",
            "quote": "양수 x"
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
    "content": "다음 그림은 함수 $y=\\log_4(x+a)+b$의 그래프이다. 이 그래프는 점근선의 방정식이 $x=3$이고, 점 $(7, 2)$를 지날 때, 두 상수 $a, b$에 대하여 $ab$의 값은?",
    "choices": [
      "$-6$",
      "$-4$",
      "$0$",
      "$3$",
      "$-3$"
    ],
    "answer": "⑤",
    "solution": "점근선의 방정식이 $x=-a=3$이므로 $a=-3$이다. 함수 $y=\\log_4(x-3)+b$의 그래프가 점 $(7, 2)$를 지나므로 $\\begin{aligned} 2 &= \\log_4(7-3) + b = \\log_4 4 + b = 1 + b \\implies b = 1 \\end{aligned}$ 따라서 $ab = (-3)\\times 1 = -3$이므로 정답은 ⑤이다.",
    "questionPlan": {
      "status": "UNSUPPORTED",
      "reason": "좌표평면 위에 점근선 x=3(점선)을 기준으로 오른쪽에 그려진 증가하는 로그함수 y=log_4(x-3)+1 그래프와 그래프 위의 점 (7, 2)를 표시한 그래프"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "발문에 명시된 점근선 x=3과 점 (7, 2) 대입으로 풀이가 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점근선 방정식과 한 점의 좌표를 차례로 대입해 두 상수를 구하는 문항이다.",
    "level": "하",
    "primaryMethod": "점근선 $x=-a=3$으로 $a=-3$을 구하고 지나는 점 $(7, 2)$를 대입해 $b=1$을 구한다.",
    "decisiveStep": "점근선에서 $a$를 먼저 확정하고 $\\log_4 4=1$을 이용해 $b$를 계산한다.",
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
            "term": "점근선",
            "src": "solution",
            "quote": "x=-a=3"
          },
          {
            "term": "로그",
            "src": "solution",
            "quote": "2=\\log_4(7-3)+b"
          }
        ],
        "given": [
          {
            "term": "로그함수",
            "src": "stem",
            "quote": "y=\\log_4(x+a)+b"
          },
          {
            "term": "점",
            "src": "stem",
            "quote": "(7, 2)"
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
    "hold": "",
    "solutionImage": "assets/images/26_순천고_1학기_중간_고2_대수_유사3/q05-solution.svg",
    "solutionImageAlt": "점근선 x=3과 (7,2)를 이용해 로그 그래프의 수평 및 수직 이동량을 확인한다.",
    "solutionImageCaption": "점근선 x=3과 (7,2)를 이용해 로그 그래프의 수평 및 수직 이동량을 확인한다.",
    "image": "assets/images/26_순천고_1학기_중간_고2_대수_유사3/q05-problem.svg",
    "imageAlt": "수직 점근선 x=3과 주어진 점 (7,2)를 표시한 로그 그래프이다."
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
    "content": "다음 보기 중 옳은 것만을 있는 대로 고른 것은? [보기] ㄱ. $60^\\circ=\\dfrac{\\pi}{3}$(라디안) ㄴ. $240^\\circ$를 나타내는 동경은 $\\dfrac{2\\pi}{3}$를 나타내는 동경과 $x$축에 대하여 대칭이다. ㄷ. $-\\dfrac{7}{6}\\pi$는 제3사분면의 각이다.",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "③",
    "solution": "$\\begin{aligned} \\text{ㄱ. } & 60^\\circ = 60\\times\\frac{\\pi}{180} = \\frac{\\pi}{3} \\quad (\\text{참}) \\\\ \\text{ㄴ. } & \\frac{2\\pi}{3} = 120^\\circ\\text{이고, } 240^\\circ + 120^\\circ = 360^\\circ\\text{이므로 두 동경은 } x\\text{축에 대하여 대칭이다.} \\quad (\\text{참}) \\\\ \\text{ㄷ. } & -\\frac{7}{6}\\pi = -2\\pi + \\frac{5}{6}\\pi\\text{이고 } \\frac{\\pi}{2} < \\frac{5}{6}\\pi < \\pi\\text{이므로 제2사분면의 각이다.} \\quad (\\text{거짓}) \\end{aligned}$ 따라서 옳은 것은 ㄱ, ㄴ이므로 정답은 ③이다.",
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
    "difficultyReason": "호도법 변환, 대칭 동경 관계, 음각의 사분면 판별을 모두 검증해야 하는 보기(ㄱㄴㄷ) 문항이다.",
    "level": "하",
    "primaryMethod": "호도법 변환, 두 동경의 $x$축 대칭 조건($\\alpha+\\beta=2n\\pi$), 일반각의 사분면을 각 보기별로 판별한다.",
    "decisiveStep": "$-\\frac{7}{6}\\pi=-2\\pi+\\frac{5}{6}\\pi$가 제2사분면의 각임을 확인해 ㄷ이 거짓임을 가른다.",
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
      "format": "보기(ㄱㄴㄷ) 판정",
      "slots": {
        "goal": [
          {
            "term": "판정",
            "src": "stem",
            "quote": "옳은 것만을 있는 대로 고른 것은?"
          }
        ],
        "method": [
          {
            "term": "호도법",
            "src": "solution",
            "quote": "60\\times\\frac{\\pi}{180}"
          },
          {
            "term": "일반각",
            "src": "solution",
            "quote": "-2\\pi+\\frac{5}{6}\\pi"
          }
        ],
        "given": [
          {
            "term": "각",
            "src": "stem",
            "quote": "60^\\circ, 240^\\circ, -\\dfrac{7}{6}\\pi"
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
    "score": 3.6,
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
    "content": "$\\sin\\theta\\tan\\theta<0$이고 $\\sin\\theta+\\tan\\theta>0$이 성립할 때, 각 $\\theta$의 크기가 될 수 있는 것은?",
    "choices": [
      "$-\\dfrac{\\pi}{6}$",
      "$\\dfrac{3\\pi}{4}$",
      "$\\dfrac{13\\pi}{6}$",
      "$\\dfrac{10\\pi}{3}$",
      "$\\dfrac{11\\pi}{6}$"
    ],
    "answer": "④",
    "solution": "$\\sin\\theta\\tan\\theta = \\dfrac{\\sin^2\\theta}{\\cos\\theta} < 0$이므로 $\\cos\\theta < 0$이다. 즉 $\\theta$는 제2사분면 또는 제3사분면의 각이다. 이때 $0 < |\\cos\\theta| < 1$이므로 $|\\tan\\theta| = \\dfrac{|\\sin\\theta|}{|\\cos\\theta|} > |\\sin\\theta|$이다.\n\n\n* 제2사분면: $\\sin\\theta>0$, $\\tan\\theta<0$이고 $|\\tan\\theta|>|\\sin\\theta|$이므로 $\\sin\\theta+\\tan\\theta<0$\n* 제3사분면: $\\sin\\theta<0$, $\\tan\\theta>0$이고 $|\\tan\\theta|>|\\sin\\theta|$이므로 $\\sin\\theta+\\tan\\theta>0$ 따라서 $\\theta$는 제3사분면의 각이다. 보기 중 제3사분면의 각은 $\\dfrac{10\\pi}{3} = 2\\pi + \\dfrac{4\\pi}{3}$뿐이므로 정답은 ④이다.",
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
    "difficultyReason": "사분면 부호 판별과 $|\\tan\\theta|>|\\sin\\theta|$ 크기 비교를 결합한 문항이다.",
    "level": "중",
    "primaryMethod": "$\\sin\\theta\\tan\\theta<0$에서 $\\cos\\theta<0$을 얻고, $|\\tan\\theta|>|\\sin\\theta|$ 비교로 제3사분면 각임을 확정한다.",
    "decisiveStep": "$0<|\\cos\\theta|<1$이므로 $|\\tan\\theta|>|\\sin\\theta|$가 성립해 $\\sin\\theta+\\tan\\theta>0$이 제3사분면에서만 성립함을 밝힌다.",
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
            "quote": "\\cos\\theta<0"
          },
          {
            "term": "대소비교",
            "src": "solution",
            "quote": "|\\tan\\theta|>|\\sin\\theta|"
          }
        ],
        "given": [
          {
            "term": "부등식",
            "src": "stem",
            "quote": "\\sin\\theta\\tan\\theta<0"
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
    "category": "로그",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "$\\log_{|x-3|}(-x^2+2x+15)$가 정의되도록 하는 정수 $x$의 값의 합은? (단, ‘$| \\ |$’은 절댓값 기호이다.)",
    "choices": [
      "$-3$",
      "$-2$",
      "$0$",
      "$2$",
      "$3$"
    ],
    "answer": "②",
    "solution": "로그의 밑 조건에 의하여 $|x-3|>0$이고 $|x-3|\\neq 1$이므로 $x\\neq 3, \\quad x\\neq 2, \\quad x\\neq 4$ 로그의 진수 조건에 의하여 $-x^2+2x+15 > 0 \\implies x^2-2x-15 < 0 \\implies (x-5)(x+3) < 0 \\implies -3 < x < 5$ 따라서 구하는 정수 $x$는 $-2, -1, 0, 1$이고 그 합은 $(-2)+(-1)+0+1 = -2$ 이므로 정답은 ②이다.",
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
    "difficultyReason": "절댓값 밑 조건과 이차부등식 진수 조건을 동시에 만족하는 정수를 찾는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "로그의 밑 조건($|x-3|>0, |x-3|\\neq 1$)과 진수 조건($-x^2+2x+15>0$)의 교집합에서 정수를 합산한다.",
    "decisiveStep": "밑이 $1$이 아닌 양수 조건에서 $x=2, 3, 4$ 세 값을 제외한다.",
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
            "term": "합",
            "src": "stem",
            "quote": "정수 x의 값의 합은?"
          }
        ],
        "method": [
          {
            "term": "이차부등식",
            "src": "solution",
            "quote": "(x-5)(x+3)<0"
          },
          {
            "term": "절댓값",
            "src": "solution",
            "quote": "|x-3|\\neq 1"
          }
        ],
        "given": [
          {
            "term": "로그",
            "src": "stem",
            "quote": "\\log_{|x-3|}(-x^2+2x+15)"
          }
        ],
        "condition": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "정수 x"
          },
          {
            "term": "밑",
            "src": "stem",
            "quote": "|x-3|"
          },
          {
            "term": "진수",
            "src": "stem",
            "quote": "-x^2+2x+15"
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
    "score": 3.9,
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
    "content": "정수 $a$에 대하여 함수 $f(x)=\\left(\\dfrac{a^2-6a+11}{3}\\right)^x$이라 하자. 함수 $f(x)$가 모든 음의 실수 $x$에 대하여 $f(x)>1$을 만족시키는 $a$의 값은?",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "③",
    "solution": "모든 음의 실수 $x$에 대하여 $f(x)>1$이 성립하려면 지수함수의 밑이 $0$보다 크고 $1$보다 작아야 한다. $0 < \\frac{a^2-6a+11}{3} < 1$ $a^2-6a+11 = (a-3)^2+2 > 0$이므로 오른쪽 부등식만 풀면 $\\begin{aligned} a^2-6a+11 &< 3 \\\\ a^2-6a+8 &< 0 \\\\ (a-2)(a-4) &< 0 \\implies 2 < a < 4 \\end{aligned}$ $a$는 정수이므로 $a=3$이다. 따라서 정답은 ③이다.",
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
    "difficultyReason": "지수함수의 감소 조건을 밑의 범위 부등식으로 번역해 정수를 찾는 문항이다.",
    "level": "중",
    "primaryMethod": "음의 실수 전체에서 $f(x)>1$인 조건을 지수함수의 밑 범위 $0<\\text{밑}<1$로 해석해 이차부등식을 푼다.",
    "decisiveStep": "$x<0$일 때 $b^x>1 \\iff 0<b<1$임을 적용해 $(a-2)(a-4)<0$에서 정수 $a=3$을 구한다.",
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
            "quote": "a의 값은?"
          }
        ],
        "method": [
          {
            "term": "이차부등식",
            "src": "solution",
            "quote": "(a-2)(a-4)<0"
          },
          {
            "term": "지수함수",
            "src": "solution",
            "quote": "0<\\frac{a^2-6a+11}{3}<1"
          }
        ],
        "given": [
          {
            "term": "지수함수",
            "src": "stem",
            "quote": "f(x)=\\left(\\dfrac{a^2-6a+11}{3}\\right)^x"
          }
        ],
        "condition": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "정수 a"
          },
          {
            "term": "음수",
            "src": "stem",
            "quote": "모든 음의 실수 x"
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
    "content": "부등식 $\\log_2(8-x)+\\log_2(x+2)\\le 4$를 만족시키는 모든 정수 $x$의 값의 합은?",
    "choices": [
      "$10$",
      "$12$",
      "$13$",
      "$14$",
      "$15$"
    ],
    "answer": "②",
    "solution": "진수 조건에 의하여 $8-x>0$이고 $x+2>0$이므로 $-2 < x < 8$이다. 주어진 부등식을 정리하면 $\\begin{aligned} \\log_2(8-x)(x+2) &\\le \\log_2 16 \\\\ (8-x)(x+2) &\\le 16 \\\\ -x^2+6x+16 &\\le 16 \\\\ x^2-6x &\\ge 0 \\implies x\\le 0 \\text{ 또는 } x\\ge 6 \\end{aligned}$ 진수 조건 $-2<x<8$과의 공통범위는 $-2<x\\le 0$ 또는 $6\\le x<8$이다. 정수 $x$는 $-1, 0, 6, 7$이므로 그 합은 $(-1)+0+6+7 = 12$이다. 따라서 정답은 ②이다.",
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
    "difficultyReason": "로그부등식에서 진수 조건과 이차부등식 해의 공통범위를 구하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "진수 조건 $-2<x<8$을 먼저 구한 뒤 밑 $2>1$을 이용해 이차부등식을 풀어 정수 해를 합산한다.",
    "decisiveStep": "진수 조건 $-2<x<8$과 $x\\le 0$ 또는 $x\\ge 6$의 교집합에서 $-1, 0, 6, 7$을 정확히 뽑는다.",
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
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "모든 정수 x의 값의 합은?"
          }
        ],
        "method": [
          {
            "term": "진수",
            "src": "solution",
            "quote": "-2<x<8"
          },
          {
            "term": "이차부등식",
            "src": "solution",
            "quote": "x^2-6x\\ge 0"
          }
        ],
        "given": [
          {
            "term": "로그부등식",
            "src": "stem",
            "quote": "\\log_2(8-x)+\\log_2(x+2)\\le 4"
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
    "solutionImage": "assets/images/26_순천고_1학기_중간_고2_대수_유사3/q10-solution.svg",
    "solutionImageAlt": "진수의 정의역과 로그부등식에서 얻은 두 범위의 교집합을 수직선으로 확인한다.",
    "solutionImageCaption": "진수의 정의역과 로그부등식에서 얻은 두 범위의 교집합을 수직선으로 확인한다."
  },
  {
    "id": 11,
    "sourceQid": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "questionType": "객관식",
    "score": 4.1,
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
    "content": "세 상수 $a, b, c$에 대하여 함수 $y=\\dfrac{a}{9^x}+b$의 그래프는 함수 $y=\\dfrac{4}{9^x}+c$의 그래프를 $x$축의 방향으로 $\\dfrac{1}{2}\\log_3 2$만큼, $y$축의 방향으로 $5$만큼 평행이동한 것이고, 함수 $y=\\dfrac{4}{9^x}+c$의 그래프는 점 $\\left(-\\dfrac{1}{2}, 15\\right)$을 지난다. $a+b+c$의 값은?",
    "choices": [
      "$11$",
      "$13$",
      "$15$",
      "$17$",
      "$19$"
    ],
    "answer": "⑤",
    "solution": "$y=\\dfrac{4}{9^x}+c$의 그래프를 $x$축의 방향으로 $\\dfrac{1}{2}\\log_3 2$만큼, $y$축의 방향으로 $5$만큼 평행이동하면 $\\begin{aligned} y &= \\frac{4}{9^{x-\\frac{1}{2}\\log_3 2}} + c + 5 \\\\ &= \\frac{4\\times 9^{\\frac{1}{2}\\log_3 2}}{9^x} + c + 5 \\\\ &= \\frac{4\\times 3^{\\log_3 2}}{9^x} + c + 5 = \\frac{8}{9^x} + c + 5 \\end{aligned}$ 따라서 $a=8$, $b=c+5$이다. 한편 $y=\\dfrac{4}{9^x}+c$가 점 $\\left(-\\dfrac{1}{2}, 15\\right)$을 지나므로 $15 = \\frac{4}{9^{-\\frac{1}{2}}} + c = 4\\times 3 + c = 12 + c \\implies c = 3$ 따라서 $b = 3+5 = 8$이고 $a+b+c = 8 + 8 + 3 = 19$이다. 그러므로 정답은 ⑤이다.",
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
    "difficultyReason": "지수함수의 평행이동, 로그 지수 성질 $3^{\\log_3 2}=2$, 점 대입을 연쇄 결합하는 문항이다.",
    "level": "중",
    "primaryMethod": "평행이동한 지수함수 식에서 $9^{\\frac{1}{2}\\log_3 2}=2$로 계수 $a$를 구하고 지나는 점 대입으로 $c, b$를 결정한다.",
    "decisiveStep": "$9^{\\frac{1}{2}\\log_3 2}=3^{\\log_3 2}=2$를 계산해 $a=8$을 얻는다.",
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
            "term": "합",
            "src": "stem",
            "quote": "a+b+c의 값은?"
          }
        ],
        "method": [
          {
            "term": "평행이동",
            "src": "solution",
            "quote": "\\frac{4}{9^{x-\\frac12\\log_3 2}}+c+5"
          },
          {
            "term": "로그",
            "src": "solution",
            "quote": "3^{\\log_3 2}=2"
          }
        ],
        "given": [
          {
            "term": "지수함수",
            "src": "stem",
            "quote": "y=\\dfrac{4}{9^x}+c"
          },
          {
            "term": "점",
            "src": "stem",
            "quote": "\\left(-\\dfrac{1}{2}, 15\\right)"
          }
        ],
        "condition": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "세 상수 a, b, c"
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
    "content": "고속철도의 최고소음도 $L(\\mathrm{dB})$을 예측하는 모형에 따르면 한 지점에서 열차가 가까운 선로 중앙 지점을 통과할 때의 속력을 $v(\\mathrm{km/h})$라 할 때, 다음과 같은 관계식이 성립한다고 한다. $$L = 75 + 20\\log\\frac{v}{80}$$ 한 지점에서 속력이 서로 다른 두 열차 $A, B$의 최고소음도를 예측할 때, 열차 $A$가 지점 $P$를 통과할 때의 속력이 열차 $B$가 지점 $P$를 통과할 때의 속력의 $1.5$배라고 하자. 두 열차 $A, B$의 예측 최고소음도를 각각 $L_A, L_B$라 할 때, $L_A-L_B$의 값은?",
    "choices": [
      "$10(\\log 3-\\log 2)$",
      "$20(\\log 3-\\log 2)$",
      "$20(\\log 2-\\log 3)$",
      "$20\\log 3$",
      "$40(\\log 3-\\log 2)$"
    ],
    "answer": "②",
    "solution": "열차 $B$의 속력을 $v_B$라 하면 열차 $A$의 속력은 $v_A = \\dfrac{3}{2}v_B$이다. $\\begin{aligned} L_A - L_B &= \\left(75+20\\log\\frac{v_A}{80}\\right) - \\left(75+20\\log\\frac{v_B}{80}\\right) \\\\ &= 20\\left(\\log\\frac{v_A}{80} - \\log\\frac{v_B}{80}\\right) \\\\ &= 20\\log\\frac{v_A}{v_B} = 20\\log\\frac{3}{2} = 20(\\log 3-\\log 2) \\end{aligned}$ 따라서 정답은 ②이다.",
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
    "difficultyReason": "실생활 문장에서 두 식의 차를 세우고 로그의 나눗셈 성질을 적용하는 문항이다.",
    "level": "하",
    "primaryMethod": "두 예측식 $L_A, L_B$의 차를 로그의 뺄셈 성질로 정리해 속력 비 $\\frac{v_A}{v_B}=\\frac{3}{2}$을 대입한다.",
    "decisiveStep": "$20\\log\\frac{v_A}{v_B}=20\\log\\frac{3}{2}=20(\\log 3-\\log 2)$로 전개한다.",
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
            "quote": "L_A-L_B의 값은?"
          }
        ],
        "method": [
          {
            "term": "로그",
            "src": "solution",
            "quote": "20\\log\\frac{v_A}{v_B}=20(\\log 3-\\log 2)"
          }
        ],
        "given": [
          {
            "term": "상용로그",
            "src": "stem",
            "quote": "L=75+20\\log\\frac{v}{80}"
          }
        ],
        "condition": []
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
    "content": "$\\dfrac{\\pi}{2}<\\theta<\\pi$에서 $$\\frac{\\sin\\theta+2\\sin\\theta\\cos\\theta}{1+\\cos\\theta+\\cos^2\\theta-\\sin^2\\theta} = -3$$ 일 때, $\\sin\\theta-\\cos\\theta$의 값은?",
    "choices": [
      "$\\dfrac{2\\sqrt{10}}{5}$",
      "$\\dfrac{\\sqrt{10}}{5}$",
      "$-\\dfrac{\\sqrt{10}}{5}$",
      "$-\\dfrac{2\\sqrt{10}}{5}$",
      "$\\dfrac{3\\sqrt{10}}{10}$"
    ],
    "answer": "①",
    "solution": "분모에서 $1-\\sin^2\\theta = \\cos^2\\theta$이므로 $\\begin{aligned} \\frac{\\sin\\theta+2\\sin\\theta\\cos\\theta}{1+\\cos\\theta+\\cos^2\\theta-\\sin^2\\theta} &= \\frac{\\sin\\theta(1+2\\cos\\theta)}{\\cos\\theta+2\\cos^2\\theta} \\\\ &= \\frac{\\sin\\theta(1+2\\cos\\theta)}{\\cos\\theta(1+2\\cos\\theta)} = \\tan\\theta \\end{aligned}$ 즉 $\\tan\\theta = -3$이다. ($\\because 1+2\\cos\\theta=0$이면 분자·분모가 $0$이 되어 $-3$이 될 수 없다.) $\\dfrac{\\pi}{2}<\\theta<\\pi$이므로 $\\sin\\theta>0$, $\\cos\\theta<0$이다. 직각삼각형에서 $\\sin\\theta = \\dfrac{3}{\\sqrt{10}}$, $\\cos\\theta = -\\dfrac{1}{\\sqrt{10}}$이므로 $\\sin\\theta - \\cos\\theta = \\frac{3}{\\sqrt{10}} - \\left(-\\frac{1}{\\sqrt{10}}\\right) = \\frac{4}{\\sqrt{10}} = \\frac{2\\sqrt{10}}{5}$ 따라서 정답은 ①이다.",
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
    "difficultyReason": "삼각함수 분수식의 변형과 인수분해 약분, 사분면별 삼각함수 값 구하기를 결합한 문항이다.",
    "level": "중",
    "primaryMethod": "$1-\\sin^2\\theta=\\cos^2\\theta$로 분모를 인수분해해 약분한 뒤 $\\tan\\theta=-3$과 제2사분면 부호로 $\\sin\\theta-\\cos\\theta$를 구한다.",
    "decisiveStep": "분자·분모에서 공통인수 $(1+2\\cos\\theta)$를 약분해 $\\tan\\theta=-3$을 이끌어낸다.",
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
            "quote": "1-\\sin^2\\theta=\\cos^2\\theta"
          },
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "\\frac{\\sin\\theta(1+2\\cos\\theta)}{\\cos\\theta(1+2\\cos\\theta)}"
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
            "quote": "\\frac{\\sin\\theta+2\\sin\\theta\\cos\\theta}{1+\\cos\\theta+\\cos^2\\theta-\\sin^2\\theta}=-3"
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
    "hold": "",
    "solutionImage": "assets/images/26_순천고_1학기_중간_고2_대수_유사3/q13-solution.svg",
    "solutionImageAlt": "제2사분면의 동경을 밑변 1, 높이 3인 직각삼각형과 연결한다.",
    "solutionImageCaption": "제2사분면의 동경을 밑변 1, 높이 3인 직각삼각형과 연결한다."
  },
  {
    "id": 14,
    "sourceQid": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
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
    "content": "탄소 중립 정책에 따라 한 국가의 자동차 시장이 내연기관차에서 친환경 전기차 중심으로 빠르게 바뀌고 있다. 현재부터 $t$년 후, 그 해에 운행되는 총 내연기관차의 수 $N_I(t)$와 총 전기차의 수 $N_E(t)$는 다음과 같이 예측된다고 한다. $$N_I(t) = 2048\\times\\left(\\frac{1}{2}\\right)^{\\frac{t}{3}}$$ $$N_E(t) = 8\\times(\\sqrt{2})^t$$ 정부는 총 전기차의 수가 총 내연기관차의 수보다 많아지는 시점부터 관련 충전소 예산을 크게 늘릴 계획이라고 할 때, 최소 몇 년 후에 예산을 늘려야 하는가? (단, $t$는 자연수이다.)",
    "choices": [
      "$9$년 후",
      "$10$년 후",
      "$11$년 후",
      "$12$년 후",
      "$13$년 후"
    ],
    "answer": "②",
    "solution": "$N_E(t) > N_I(t)$이어야 하므로 $\\begin{aligned} 8\\times(\\sqrt{2})^t &> 2048\\times\\left(\\frac{1}{2}\\right)^{\\frac{t}{3}} \\\\ 2^3 \\times 2^{\\frac{t}{2}} &> 2^{11} \\times 2^{-\\frac{t}{3}} \\\\ 2^{3+\\frac{t}{2}} &> 2^{11-\\frac{t}{3}} \\end{aligned}$\n\n밑 $2>1$이므로 지수끼리 비교하면\n$\\begin{aligned} 3 + \\frac{t}{2} &> 11 - \\frac{t}{3} \\\\ \\frac{5}{6}t &> 8 \\implies t > \\frac{48}{5} = 9.6 \\end{aligned}$\n\n$t$는 자연수이므로 최솟값은 $10$이다. 따라서 최소 $10$년 후이므로 정답은 ②이다.",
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
    "difficultyReason": "실생활 조건을 지수부등식으로 세워 밑 통일로 푸는 문항이다.",
    "level": "중",
    "primaryMethod": "두 식의 밑을 $2$로 통일하여 지수부등식 $3+\\frac{t}{2}>11-\\frac{t}{3}$을 풀고 최소 자연수 $t$를 구한다.",
    "decisiveStep": "$2^{3+\\frac{t}{2}}>2^{11-\\frac{t}{3}}$에서 $t>9.6$을 얻어 최소 자연수 $10$을 구한다.",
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
            "term": "최솟값",
            "src": "stem",
            "quote": "최소 몇 년 후에"
          }
        ],
        "method": [
          {
            "term": "지수부등식",
            "src": "solution",
            "quote": "3+\\frac{t}{2}>11-\\frac{t}{3}"
          }
        ],
        "given": [
          {
            "term": "지수함수",
            "src": "stem",
            "quote": "N_I(t)=2048\\times(\\frac12)^{\\frac{t}{3}}"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "t는 자연수"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/26_순천고_1학기_중간_고2_대수_유사3/q14-solution.svg",
    "solutionImageAlt": "세로축은 차량 100대 단위이고 가로축은 경과 연수 t이다. 감소하는 내연기관차와 증가하는 전기차 곡선이 9년과 10년 사이에서 만난다.",
    "solutionImageCaption": "운행 대수를 100대 단위로 보면 감소 곡선과 증가 곡선이 9년과 10년 사이에서 만난다."
  },
  {
    "id": 15,
    "sourceQid": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "questionType": "객관식",
    "score": 4.4,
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
    "content": "직선 $y=x$ 위의 한 점 $P$를 지나고 $x$축에 평행한 직선이 곡선 $y=\\left(\\dfrac{1}{16}\\right)^x$과 만나는 점을 $Q$, 점 $P$를 지나고 $y$축에 평행한 직선이 곡선 $y=-\\log_4\\left(x+\\dfrac{1}{4}\\right)$과 만나는 점을 $R$라 하자. 점 $Q$는 점 $P$의 오른쪽에, 점 $R$는 점 $P$의 위쪽에 있고 삼각형 $PQR$가 $\\overline{PQ}=\\overline{PR}$인 이등변삼각형일 때, $\\overline{QR}$의 길이는?",
    "choices": [
      "$\\dfrac{\\sqrt{2}}{4}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{\\sqrt{2}}{2}$",
      "$1$",
      "$\\sqrt{2}$"
    ],
    "answer": "①",
    "solution": "점 $P$의 좌표를 $(k, k)$라 하면 점 $Q$의 $y$좌표는 $k$이므로 $\\left(\\frac{1}{16}\\right)^{x_Q} = k \\implies x_Q = \\log_{\\frac{1}{16}}k = -\\frac{1}{2}\\log_4 k$ 점 $R$의 $x$좌표는 $k$이므로 $y_R = -\\log_4\\left(k+\\frac{1}{4}\\right)$ 점 $Q$가 $P$의 오른쪽에, 점 $R$가 $P$의 위쪽에 있으므로 $\\overline{PQ}=x_Q-k$, $\\overline{PR}=y_R-k$이다. $\\overline{PQ}=\\overline{PR}$이므로 $x_Q=y_R$, 즉 $\\begin{aligned} -\\frac{1}{2}\\log_4 k &= -\\log_4\\left(k+\\frac{1}{4}\\right) \\\\ \\log_4\\left(k^{\\frac{1}{2}}\\right) &= \\log_4\\left(k+\\frac{1}{4}\\right) \\\\ \\sqrt{k} &= k + \\frac{1}{4} \\\\ \\left(\\sqrt{k}-\\frac{1}{2}\\right)^2 &= 0 \\implies \\sqrt{k}=\\frac{1}{2} \\implies k = \\frac{1}{4} \\end{aligned}$ 따라서 $x_Q = -\\dfrac{1}{2}\\log_4\\dfrac{1}{4} = \\dfrac{1}{2}$이므로 $\\overline{PQ} = \\overline{PR} = \\dfrac{1}{2}-\\dfrac{1}{4} = \\dfrac{1}{4}$이다. $\\angle QPR = 90^\\circ$인 직각이등변삼각형이므로 $\\overline{QR} = \\dfrac{1}{4}\\sqrt{2} = \\dfrac{\\sqrt{2}}{4}$이다. 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "UNSUPPORTED",
      "reason": "좌표평면 위에 y=x, y=(1/16)^x, y=-log_4(x+1/4) 세 그래프와 교점 P(1/4,1/4), Q(1/2,1/4), R(1/4,1/2)로 이루어진 직각이등변삼각형 PQR을 그린 도형"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "방정식 풀이로 좌표가 확정되므로 발문 그림으로 충분하다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수·로그 그래프의 좌표를 미지수 $k$로 설정하고 직각이등변삼각형 조건을 로그방정식으로 푸는 문항이다.",
    "level": "중",
    "primaryMethod": "점 $P(k,k)$에서 $x_Q, y_R$을 $k$로 나타낸 뒤 $\\overline{PQ}=\\overline{PR}$에서 로그방정식을 풀어 $k=\\frac14$을 구한다.",
    "decisiveStep": "$x_Q=y_R$에서 $\\sqrt{k}=k+\\frac14$의 완전제곱식을 얻어 $k=\\frac14$을 확정한다.",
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
            "term": "길이",
            "src": "stem",
            "quote": "\\overline{QR}의 길이는?"
          }
        ],
        "method": [
          {
            "term": "로그방정식",
            "src": "solution",
            "quote": "\\sqrt{k}=k+\\frac14"
          },
          {
            "term": "이등변삼각형",
            "src": "solution",
            "quote": "\\overline{PQ}=\\overline{PR}"
          }
        ],
        "given": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "y=x"
          },
          {
            "term": "지수함수",
            "src": "stem",
            "quote": "y=\\left(\\dfrac{1}{16}\\right)^x"
          },
          {
            "term": "로그함수",
            "src": "stem",
            "quote": "y=-\\log_4\\left(x+\\dfrac{1}{4}\\right)"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/26_순천고_1학기_중간_고2_대수_유사3/q15-solution.svg",
    "solutionImageAlt": "P, Q, R을 좌표로 표시하면 두 직각변의 길이가 각각 4분의 1이다.",
    "solutionImageCaption": "P, Q, R을 좌표로 표시하면 두 직각변의 길이가 각각 4분의 1이다.",
    "image": "assets/images/26_순천고_1학기_중간_고2_대수_유사3/q15-problem.svg",
    "imageAlt": "두 곡선과 직선 y=x에 놓인 점 P, Q, R 및 두 평행 방향을 보여 준다."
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
    "variationType": "CONDITION",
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
    "content": "부등식 $\\left(\\dfrac{1}{9}\\right)^x - 4k\\times\\left(\\dfrac{1}{3}\\right)^{x-1} + 24k \\le 0$을 만족시키는 실수 $x$가 존재하지 않도록 하는 실수 $k$의 값의 범위는?",
    "choices": [
      "$k<0$",
      "$0<k<\\dfrac{2}{3}$",
      "$k\\le \\dfrac{2}{3}$",
      "$k\\le 0$ 또는 $k\\ge \\dfrac{2}{3}$",
      "$0\\le k<\\dfrac{2}{3}$"
    ],
    "answer": "⑤",
    "solution": "$u = \\left(\\dfrac{1}{3}\\right)^x > 0$이라 치환하면 주어진 부등식은 $u^2 - 12ku + 24k \\le 0$ 이 부등식을 만족시키는 양수 $u$가 존재하지 않으려면 모든 $u>0$에 대하여 $g(u)=u^2-12ku+24k>0$이어야 한다. $g(u) = (u-6k)^2 - 36k^2 + 24k$의 대칭축 $u=6k$의 위치에 따라 나누면\n\n\n* $k<0$일 때: $g(0)=24k<0$이므로 $u>0$에서 $g(u)\\le 0$인 해가 존재한다. (불가)\n* $k=0$일 때: $g(u)=u^2>0$ ($u>0$)이므로 해가 존재하지 않는다. (성립)\n* $k>0$일 때: 대칭축 $u=6k>0$이므로 최솟값 $g(6k) = -36k^2+24k > 0$이어야 한다. $36k^2-24k < 0 \\implies 12k(3k-2) < 0 \\implies 0 < k < \\dfrac{2}{3}$ 따라서 구하는 범위는 $0 \\le k < \\dfrac{2}{3}$이므로 정답은 ⑤이다.",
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
    "difficultyReason": "지수 치환 후 $u>0$ 제한에서의 이차부등식 해 부재 조건을 대칭축 위치별로 분류해야 하는 문항이다.",
    "level": "상",
    "primaryMethod": "$u=(\\frac13)^x>0$ 치환 후 $u>0$ 구간에서 이차함수 $g(u)>0$이 항상 성립하도록 대칭축 $u=6k$의 부호별로 판별한다.",
    "decisiveStep": "$k=0$ 경계에서 성립하고 $k>0$일 때 꼭짓점 최솟값 $-36k^2+24k>0$에서 $0<k<\\frac23$을 얻는다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수부등식",
      "l4": "치환"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-084은 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "실수 k의 값의 범위는?"
          }
        ],
        "method": [
          {
            "term": "치환",
            "src": "solution",
            "quote": "u=\\left(\\frac{1}{3}\\right)^x>0"
          },
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "k<0, k=0, k>0"
          },
          {
            "term": "이차부등식",
            "src": "solution",
            "quote": "-36k^2+24k>0"
          }
        ],
        "given": [
          {
            "term": "지수부등식",
            "src": "stem",
            "quote": "\\left(\\dfrac{1}{9}\\right)^x-4k\\times\\left(\\dfrac{1}{3}\\right)^{x-1}+24k\\le 0"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 x, k"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/26_순천고_1학기_중간_고2_대수_유사3/q16-solution.svg",
    "solutionImageAlt": "가로축 u는 3의 −x제곱이며 0보다 크다. k가 3분의 2일 때 허용점 (4,0)에서 포물선이 가로축에 닿으므로 그 k는 제외한다.",
    "solutionImageCaption": "k가 3분의 2일 때 양의 u=4에서 포물선이 축에 접하므로 그 값은 제외한다."
  },
  {
    "id": 17,
    "sourceQid": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "questionType": "객관식",
    "score": 4.6,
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
    "content": "세 변의 길이가 모두 자연수인 삼각형 $ABC$가 있다. 점 $O$를 중심으로 하고 세 선분 $AC, BC, AB$의 길이를 각각 반지름으로 하는 세 부채꼴 $S_1, S_2, S_3$을 그린다고 하자. 세 부채꼴의 중심각의 크기는 모두 $\\theta$ $(0<\\theta<\\pi)$로 같다. 다음 조건을 만족시킬 때 부채꼴 $S_3$의 넓이는? (가) 두 부채꼴 $S_1$과 $S_2$의 넓이의 합은 부채꼴 $S_3$의 넓이와 같다. (나) 삼각형 $ABC$의 넓이는 $54$이다. (다) 세 부채꼴 $S_1, S_2, S_3$의 호의 길이의 합은 $16\\pi$이다.",
    "choices": [
      "$36\\pi$",
      "$40\\pi$",
      "$45\\pi$",
      "$50\\pi$",
      "$54\\pi$"
    ],
    "answer": "④",
    "solution": "$\\overline{AC}=b$, $\\overline{BC}=a$, $\\overline{AB}=c$ ($a, b, c$는 자연수)라 하자. 조건 (가)에서 $\\dfrac{1}{2}b^2\\theta + \\dfrac{1}{2}a^2\\theta = \\dfrac{1}{2}c^2\\theta$이므로 $a^2+b^2=c^2$이다. 즉 삼각형 $ABC$는 $\\angle C = 90^\\circ$인 직각삼각형이다. 조건 (나)에서 $\\dfrac{1}{2}ab = 54 \\implies ab = 108$이다. $a^2+b^2=c^2$과 $ab=108$을 만족시키는 자연수 쌍 $(a, b, c)$를 구하면 $108 = 9\\times 12$일 때 $9^2+12^2 = 81+144 = 225 = 15^2$이므로 $(a, b, c) = (9, 12, 15)$ (또는 $(12, 9, 15)$)이다. (참고: 다른 약수 쌍 $(1,108), (2,54), (3,36), (4,27), (6,18)$은 $a^2+b^2$이 제곱수가 아니다.) 따라서 $c = 15$이고, 조건 (다)에서 $(a+b+c)\\theta = (9+12+15)\\theta = 36\\theta = 16\\pi \\implies \\theta = \\frac{4}{9}\\pi$ 그러므로 부채꼴 $S_3$의 넓이는 $\\frac{1}{2}c^2\\theta = \\frac{1}{2}\\times 15^2\\times\\frac{4}{9}\\pi = \\frac{1}{2}\\times 225\\times\\frac{4}{9}\\pi = 50\\pi$ 이다. 따라서 정답은 ④이다.",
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
    "difficultyReason": "부채꼴 넓이·호의 길이 공식과 피타고라스 직각삼각형 자연수 조건을 통합하는 문항이다.",
    "level": "상",
    "primaryMethod": "부채꼴 넓이 합 조건에서 피타고라스 관계 $a^2+b^2=c^2$을 이끌어내고 넓이 $ab=108$의 자연수 직각삼각형 $(9,12,15)$와 호의 합으로 $S_3$을 구한다.",
    "decisiveStep": "$S_1+S_2=S_3$에서 직각삼각형임을 파악하고 $ab=108$의 약수 중 피타고라스 수 $(9,12,15)$를 확정한다.",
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
            "term": "넓이",
            "src": "stem",
            "quote": "부채꼴 S_3의 넓이는?"
          }
        ],
        "method": [
          {
            "term": "직각삼각형",
            "src": "solution",
            "quote": "a^2+b^2=c^2"
          },
          {
            "term": "부채꼴",
            "src": "solution",
            "quote": "\\frac12 c^2\\theta"
          }
        ],
        "given": [
          {
            "term": "부채꼴",
            "src": "stem",
            "quote": "세 부채꼴 S_1, S_2, S_3"
          },
          {
            "term": "삼각형",
            "src": "stem",
            "quote": "삼각형 ABC"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "세 변의 길이가 모두 자연수"
          },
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
    "solutionImage": "assets/images/26_순천고_1학기_중간_고2_대수_유사3/q17-solution.svg",
    "solutionImageAlt": "부채꼴 넓이의 합 관계에서 얻은 직각삼각형의 세 변을 표시한다.",
    "solutionImageCaption": "부채꼴 넓이의 합 관계에서 얻은 직각삼각형의 세 변을 표시한다."
  },
  {
    "id": 18,
    "sourceQid": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "questionType": "객관식",
    "score": 4.7,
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
    "content": "$2$ 이상의 자연수 $n$에 대하여 원 $x^2+y^2=125^{\\frac{1}{n}}$ 위의 점 $P(x_1, y_1)$에서의 접선이 $x$축, $y$축과 만나는 점을 각각 $Q, R$이라 하자. 삼각형 $OQR$의 넓이를 $S_n$이라 할 때, $S_n$은 다음 조건을 만족한다. (가) $x_1 y_1 = 5^{3-2n}$이다. (나) $S_n$은 $n=k$일 때, 최솟값 $m$을 갖는다. 이때 자연수 $k$와 상수 $m$에 대하여 $k+m$의 값은? (단, $O$는 원점이다.)",
    "choices": [
      "$\\dfrac{629}{2}$",
      "$\\dfrac{625}{2}$",
      "$\\dfrac{315}{2}$",
      "$313$",
      "$627$"
    ],
    "answer": "①",
    "solution": "원 $x^2+y^2 = r^2$ ($r^2 = 125^{\\frac{1}{n}} = 5^{\\frac{3}{n}}$) 위의 점 $P(x_1, y_1)$에서의 접선의 방정식은 $x_1 x + y_1 y = 5^{\\frac{3}{n}}$ $x$절편은 $Q\\left(\\dfrac{5^{\\frac{3}{n}}}{x_1}, 0\\right)$, $y$절편은 $R\\left(0, \\dfrac{5^{\\frac{3}{n}}}{y_1}\\right)$이므로 삼각형 $OQR$의 넓이 $S_n$은 $\\begin{aligned} S_n &= \\frac{1}{2}\\left|\\frac{5^{\\frac{3}{n}}}{x_1}\\right|\\left|\\frac{5^{\\frac{3}{n}}}{y_1}\\right| = \\frac{5^{\\frac{6}{n}}}{2|x_1 y_1|} \\\\ &= \\frac{5^{\\frac{6}{n}}}{2\\cdot 5^{3-2n}} = \\frac{1}{2}\\cdot 5^{\\frac{6}{n}+2n-3} \\end{aligned}$ 지수 $E(n) = \\dfrac{6}{n}+2n-3$은 자연수 $n$에 대하여\n\n\n* $n=2$: $3+4-3 = 4$\n* $n=3$: $2+6-3 = 5$\n* $n\\ge 4$: $\\frac{6}{n}+2n-3 > 5$ 따라서 $n=2$일 때 최솟값 $m = \\dfrac{1}{2}\\cdot 5^4 = \\dfrac{625}{2}$를 갖는다. ($k=2$) 그러므로 $k+m = 2 + \\dfrac{625}{2} = \\dfrac{629}{2}$이고 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원 위의 점에서의 접선과 좌표축이 이루는 삼각형 넓이 최솟값을 구하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "원 x^2+y^2=r^2과 제1사분면 접점 P(x1,y1)에서의 접선 및 x·y절편 삼각형 OQR 작도 지원",
      "spec": "원점 중심 원과 제1사분면 위 접점 P에서의 접선이 x축·y축과 만나는 점 Q, R을 표시하고 직각삼각형 OQR을 표기한다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원의 접선 넓이 공식과 지수함수 단조성, 자연수 $n$에서의 $\\frac{6}{n}+2n$ 최솟값 판정을 결합한 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "원의 접선 방정식 $x_1x+y_1y=r^2$으로 넓이 $S_n$을 $5$의 거듭제곱으로 나타낸 뒤 자연수 $n$에서 지수 $\\frac{6}{n}+2n-3$의 최솟값을 구한다.",
    "decisiveStep": "$S_n=\\frac12\\cdot 5^{\\frac{6}{n}+2n-3}$에서 자연수 $n=2$일 때 지수가 최소 $4$임을 판정한다.",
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
            "term": "합",
            "src": "stem",
            "quote": "k+m의 값은?"
          }
        ],
        "method": [
          {
            "term": "접선",
            "src": "solution",
            "quote": "x_1x+y_1y=5^{\\frac{3}{n}}"
          },
          {
            "term": "지수",
            "src": "solution",
            "quote": "\\frac12\\cdot 5^{\\frac{6}{n}+2n-3}"
          },
          {
            "term": "최솟값",
            "src": "solution",
            "quote": "n=2일 때 최소"
          }
        ],
        "given": [
          {
            "term": "원",
            "src": "stem",
            "quote": "x^2+y^2=125^{\\frac{1}{n}}"
          },
          {
            "term": "삼각형",
            "src": "stem",
            "quote": "삼각형 OQR"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "자연수 n, k"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/26_순천고_1학기_중간_고2_대수_유사3/q18-solution.svg",
    "solutionImageAlt": "접점과 두 절편의 관계만 나타낸 개형이다. 눈금이 없어 반지름과 절편의 실제 수치를 뜻하지 않는다.",
    "solutionImageCaption": "원점과 접선의 두 절편으로 이루어진 삼각형을 보인다."
  },
  {
    "id": 19,
    "sourceQid": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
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
    "content": "세 양수 $a, b, c$에 대하여 좌표평면 위의 세 점 $A(1, \\log_2 a)$, $B(4, \\log_2 b)$, $C(5, \\log_2 c)$가 원점 $O$를 지나는 한 직선 위에 있다. $b-a=252$일 때, $1$보다 큰 두 실수 $p, q$가 다음을 만족시킨다. $$\\log_p a + \\log_q b = \\log_2\\left(\\frac{c}{4}\\right)$$ 이때 $\\log_2(pq)$의 최솟값은?",
    "choices": [
      "$\\dfrac{3}{2}$",
      "$2$",
      "$\\dfrac{9}{4}$",
      "$\\dfrac{5}{2}$",
      "$3$"
    ],
    "answer": "③",
    "solution": "세 점 $A, B, C$가 원점 $O$를 지나는 직선 위에 있으므로 기울기가 모두 같다. $\\frac{\\log_2 a}{1} = \\frac{\\log_2 b}{4} = \\frac{\\log_2 c}{5} \\implies b=a^4,\\quad c=a^5$ $b-a = a^4-a = 252$에서 $a=4$이면 $4^4-4 = 256-4 = 252$이다. ($a>1$에서 $a^4-a$는 증가함수이므로 $a=4$로 유일하다.) 따라서 $a=4$, $b=256$, $c=1024$이다. 주어진 등식은 $\\log_p 4 + \\log_q 256 = \\log_2\\left(\\frac{1024}{4}\\right) = \\log_2 256 = 8$ $x = \\log_2 p > 0$, $y = \\log_2 q > 0$이라 하면 $\\dfrac{2}{x} + \\dfrac{8}{y} = 8$, 즉 $\\dfrac{1}{x} + \\dfrac{4}{y} = 4$이다. 구하는 값은 $\\log_2(pq) = x+y$이므로 산술·기하 평균의 관계에 의하여 $\\begin{aligned} x+y &= \\frac{1}{4}(x+y)\\left(\\frac{1}{x}+\\frac{4}{y}\\right) \\\\ &= \\frac{1}{4}\\left(1 + \\frac{4x}{y} + \\frac{y}{x} + 4\\right) \\\\ &\\ge \\frac{1}{4}\\left(5 + 2\\sqrt{\\frac{4x}{y}\\cdot\\frac{y}{x}}\\right) = \\frac{5+4}{4} = \\frac{9}{4} \\end{aligned}$ (등호는 $y=2x$일 때 성립) 따라서 최솟값은 $\\dfrac{9}{4}$이므로 정답은 ③이다.",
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
    "difficultyReason": "로그 좌표 직선 기울기, 고차방정식 $a^4-a=252$, 밑변환, 산술기하평균을 모두 통합하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "원점과 세 점의 일직선 조건으로 $b=a^4, c=a^5$를 구해 $a=4$를 확정한 뒤 역수 관계와 산술기하평균으로 $\\log_2(pq)$의 최솟값을 구한다.",
    "decisiveStep": "$\\frac{1}{\\log_2 p}+\\frac{4}{\\log_2 q}=4$에 $(x+y)(\\frac1x+\\frac4y)$를 곱해 산술기하평균을 적용한다.",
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
            "term": "최솟값",
            "src": "stem",
            "quote": "\\log_2(pq)의 최솟값은?"
          }
        ],
        "method": [
          {
            "term": "기울기",
            "src": "solution",
            "quote": "\\frac{\\log_2 b}{4}=\\frac{\\log_2 a}{1}"
          },
          {
            "term": "밑변환",
            "src": "solution",
            "quote": "\\frac{2}{\\log_2 p}+\\frac{8}{\\log_2 q}=8"
          },
          {
            "term": "산술기하평균",
            "src": "solution",
            "quote": "\\frac{4x}{y}+\\frac{y}{x}\\ge 4"
          }
        ],
        "given": [
          {
            "term": "점",
            "src": "stem",
            "quote": "A(1,\\log_2 a), B(4,\\log_2 b), C(5,\\log_2 c)"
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
            "quote": "1보다 큰 두 실수 p, q"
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
    "content": "자연수 $n$에 대하여 함수 $y=f_n(x)$를 다음과 같이 정의한다. $$f_n(x) = -2|x-5| + 2n + 1 \\quad (5-n\\le x\\le 5+n)$$ 네 개의 함수 $y=f_1(x)$, $y=f_2(x)$, $y=f_3(x)$, $y=f_4(x)$의 그래프에 대하여 함수 $g(x)=\\log_3(x-2)+4$의 그래프와 만나는 점의 개수를 $a$, 함수 $h(x)=\\log_{\\frac{1}{2}}(x-3)+1$의 그래프와 만나는 점의 개수를 $b$라 하자. 이때 $a+b$의 값은?",
    "choices": [
      "$7$",
      "$8$",
      "$10$",
      "$9$",
      "$11$"
    ],
    "answer": "④",
    "solution": "$y=f_n(x)$의 그래프는 양 끝점 $(5-n, 1)$, $(5+n, 1)$과 꼭짓점 $(5, 2n+1)$을 잇는 산 모양의 꺾은선이다. (1) $g(x) = \\log_3(x-2)+4$ ($x>2$, 증가함수)와의 교점 개수 $a$:\n- $n=1,2$: $[3,5]$에서 $g$의 그래프는 $(3,4)$와 $(5,5)$를 잇는 선분보다 아래에 있지 않다. 그 선분은 $x<5$에서 $f_2(x)=2x-5$보다 위에 있다. 따라서 왼쪽에서 $f_2$는 $x=5$에서만 만나고 $f_1$은 만나지 않는다. $x>5$에서도 교점이 없다.\n- $n=3$: $(2,5)$에서 $f_3-g$는 아래로 볼록하고 $x\\to2+$, $x=3$, $x=5$에서 부호가 양, 음, 양이므로 왼쪽에 교점이 $2$개이다. 오른쪽은 $f_3$은 감소하고 $g$는 증가하며 시작과 끝에서 대소가 바뀌므로 교점이 $1$개이다.\n- $n=4$: 왼쪽에서 $t=x-2\\in(0,3]$로 두면 $f_4>g$는 $3^{2t}>3t$와 같다. 범위를 $(0,1/3]$, $(1/3,2/3]$, $(2/3,1]$, $(1,3]$로 나누면 각 구간에서 $3^{2t}$는 각각 $1,2,3,9$보다 크고 $3t$는 각각 그 값 이하이다. 따라서 왼쪽 교점은 없고 오른쪽에서만 $1$개이다.\n따라서 $a=0+1+3+1=5$이다.\n\n(2) $h(x) = \\log_{\\frac{1}{2}}(x-3)+1$ ($x>3$, 감소함수)와의 교점 개수 $b$: $h(4) = 1$, $h(3.5) = 2$, $h(5) = 0$이다.\n\n\n* $n=1$ ($4\\le x\\le 6$): 왼쪽 끝점 $(4, 1)$에서 만나고 $x>4$에서 $h(x)<1\\le f_1(x)$이므로 $1$개\n* $n=2$ ($3\\le x\\le 7$): $x=3.5$에서 $h(3.5)=2=f_2(3.5)$로 만나며 $x>3.5$에서 $f_2>h$이므로 $1$개\n* $n=3, 4$: $x\\to 3+$일 때 $h(x)\\to+\\infty > f_n(3)$이고 $h(5)=0 < f_n(5)$이므로 각각 $1$개씩 따라서 $b = 1+1+1+1 = 4$이다. 그러므로 $a+b = 5 + 4 = 9$이고 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "꺾은선 함수와 로그함수의 교점 개수를 구하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "산 모양 꺾은선 f_n(x)와 증가/감소 로그곡선 g(x)=log_3(x-2)+4, h(x)=log_{1/2}(x-3)+1 교점 작도 지원",
      "spec": "좌표축 위에 x=5 대칭 산 모양 꺾은선 f_1~f_4와 점근선 x=2, x=3을 갖는 두 로그곡선 g(x), h(x)의 교점을 표시한다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "매개변수 $n$에 따라 변하는 꺾은선 그래프와 증가/감소 로그함수의 교점 개수를 경계 좌표별로 정밀 판별하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "절댓값 꺾은선 $f_n(x)$의 꼭짓점 $(5, 2n+1)$ 및 양 끝점과 두 로그함수 $g(x), h(x)$의 함숫값·점근선 위치를 비교해 교점 개수를 센다.",
    "decisiveStep": "$g(5)=5=f_2(5)$에서 접점 수준의 단일 교점을 확인하고 $h(x)$의 점근선 $x=3$ 위치를 비교해 교점 수를 확정한다.",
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
            "term": "합",
            "src": "stem",
            "quote": "a+b의 값은?"
          },
          {
            "term": "개수",
            "src": "stem",
            "quote": "만나는 점의 개수"
          }
        ],
        "method": [
          {
            "term": "그래프",
            "src": "solution",
            "quote": "꼭짓점 (5, 2n+1)"
          },
          {
            "term": "교점",
            "src": "solution",
            "quote": "g(5)=5=f_2(5)"
          },
          {
            "term": "점근선",
            "src": "solution",
            "quote": "x=2, x=3"
          }
        ],
        "given": [
          {
            "term": "로그함수",
            "src": "stem",
            "quote": "g(x)=\\log_3(x-2)+4"
          },
          {
            "term": "절댓값",
            "src": "stem",
            "quote": "f_n(x)=-2|x-5|+2n+1"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "자연수 n"
          },
          {
            "term": "범위",
            "src": "stem",
            "quote": "5-n\\le x\\le 5+n"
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
    "content": "[서술형 1] 세 양수 $a, b, c$에 대하여 $a^2=5$, $b^3=7$, $c^4=11$이라 하자. 이때 $(abc)^n$이 자연수가 되도록 하는 자연수 $n$의 최솟값을 구하는 과정을 풀이 과정과 함께 서술하시오.",
    "choices": [],
    "answer": "12",
    "solution": "$a, b, c$가 양수이므로 $a = 5^{\\frac{1}{2}}, \\quad b = 7^{\\frac{1}{3}}, \\quad c = 11^{\\frac{1}{4}}$ 따라서 $(abc)^n = 5^{\\frac{n}{2}} \\times 7^{\\frac{n}{3}} \\times 11^{\\frac{n}{4}}$ $5, 7, 11$이 서로 다른 소수이므로 $(abc)^n$이 자연수가 되려면 $\\dfrac{n}{2}$, $\\dfrac{n}{3}$, $\\dfrac{n}{4}$이 모두 음이 아닌 정수이어야 한다. $n$이 자연수이므로 $n$은 $2, 3, 4$의 공배수이어야 하고, 최솟값은 최소공배수 $\\operatorname{lcm}(2, 3, 4) = 12$ 이다.",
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
    "difficultyReason": "유리수 지수 변환과 최소공배수 조건을 연결하는 서술형 기본 문항이다.",
    "level": "하",
    "primaryMethod": "유리수 지수로 $(abc)^n$을 표현한 뒤 세 지수가 모두 정수가 되는 최소공배수 $\\operatorname{lcm}(2,3,4)=12$를 구한다.",
    "decisiveStep": "서로 다른 소수 $5, 7, 11$의 지수 분모 $2, 3, 4$의 최소공배수를 구한다.",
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
      "format": "서술",
      "slots": {
        "goal": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "자연수 n의 최솟값을 구하는"
          }
        ],
        "method": [
          {
            "term": "지수",
            "src": "solution",
            "quote": "5^{\\frac{n}{2}}\\times 7^{\\frac{n}{3}}\\times 11^{\\frac{n}{4}}"
          },
          {
            "term": "최소공배수",
            "src": "solution",
            "quote": "\\operatorname{lcm}(2,3,4)=12"
          }
        ],
        "given": [
          {
            "term": "거듭제곱",
            "src": "stem",
            "quote": "a^2=5, b^3=7, c^4=11"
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
            "quote": "자연수 n"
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
    "content": "[서술형 2] 정의역이 $\\{x\\mid -2\\le x\\le 4\\}$인 함수 $y=\\log_a(-x^2+2x+17)$이 최댓값 $-2$를 가진다고 하자. 이때 상수 $a$의 값을 구하는 과정을 풀이 과정과 함께 서술하시오. (단, $a>0$, $a\\ne 1$이다.)",
    "choices": [],
    "answer": "$\\dfrac{1}{3}$",
    "solution": "진수 $t = -x^2+2x+17 = -(x-1)^2+18$이라 하자. 정의역 $-2\\le x\\le 4$에서 $t$는\n\n\n* $x=1$일 때 최댓값 $18$\n* $x=-2$ 또는 $x=4$일 때 최솟값 $9$ 를 가지므로 $9 \\le t \\le 18$이다. (i) $a>1$일 때: $y=\\log_a t$는 증가함수이므로 최댓값은 $\\log_a 18 > 0$이 되어 최댓값이 $-2$라는 조건에 모순이다. (ii) $0<a<1$일 때: $y=\\log_a t$는 감소함수이므로 $t=9$일 때 최댓값 $\\log_a 9 = -2$를 가진다. $a^{-2} = 9 \\implies a^2 = \\frac{1}{9} \\implies a = \\frac{1}{3} \\quad (\\because 0<a<1)$ 따라서 $a = \\dfrac{1}{3}$이다.",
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
    "difficultyReason": "이차함수 진수의 제한 범위 최대·최소와 밑의 범위에 따른 로그함수 단조성 분류를 결합한 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "정의역 $[-2,4]$에서 진수 $t=-(x-1)^2+18$의 범위 $[9,18]$을 구한 뒤 밑 $a$의 범위를 $a>1$과 $0<a<1$로 나누어 $a=\\frac13$을 확정한다.",
    "decisiveStep": "$0<a<1$일 때 진수의 최솟값 $t=9$에서 로그함수가 최댓값 $\\log_a 9=-2$를 가짐을 판별한다.",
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
      "format": "서술",
      "slots": {
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "상수 a의 값을 구하는"
          }
        ],
        "method": [
          {
            "term": "이차함수",
            "src": "solution",
            "quote": "-(x-1)^2+18"
          },
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "a>1과 0<a<1"
          },
          {
            "term": "최댓값",
            "src": "solution",
            "quote": "\\log_a 9=-2"
          }
        ],
        "given": [
          {
            "term": "로그함수",
            "src": "stem",
            "quote": "y=\\log_a(-x^2+2x+17)"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "-2\\le x\\le 4"
          },
          {
            "term": "양수",
            "src": "stem",
            "quote": "a>0, a\\ne 1"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/26_순천고_1학기_중간_고2_대수_유사3/q22-solution.svg",
    "solutionImageAlt": "밑이 1보다 작으므로 진수가 가장 작은 두 끝점에서 로그의 최댓값이 나온다.",
    "solutionImageCaption": "밑이 1보다 작으므로 진수가 가장 작은 두 끝점에서 로그의 최댓값이 나온다."
  },
  {
    "id": 23,
    "sourceQid": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "questionType": "서답형",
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
    "content": "[서술형 3] $3\\le n\\le 12$인 자연수 $n$에 대하여 $n^2-12n+32$의 $n$제곱근 중 실수인 것의 개수를 $f(n)$이라 하자. $3\\le n\\le 11$인 자연수 $n$ 중 $f(n)<f(n+1)$을 만족시키는 $n$의 값의 합을 구하는 과정을 풀이 과정과 함께 서술하시오.",
    "choices": [],
    "answer": "26",
    "solution": "$A(n) = n^2-12n+32 = (n-4)(n-8)$이라 하자. $n$이 홀수이면 $f(n)=1$이고, $n$이 짝수이면 $A(n)>0$일 때 $2$, $A(n)=0$일 때 $1$, $A(n)<0$일 때 $0$이다. $3\\le n\\le 12$에 대해 $f(n)$을 구하면:\n\n$n=3$ (홀): $1$\n$n=4$ (짝, $A=0$): $1$\n$n=5$ (홀): $1$\n$n=6$ (짝, $A<0$): $0$\n$n=7$ (홀): $1$\n$n=8$ (짝, $A=0$): $1$\n$n=9$ (홀): $1$\n$n=10$ (짝, $A>0$): $2$\n$n=11$ (홀): $1$\n$n=12$ (짝, $A>0$): $2$\n\n따라서 $2<n\\le 11$에서 $f(n)<f(n+1)$을 만족시키는 $n$은\n$n=6$: $f(6)=0 < f(7)=1$\n$n=9$: $f(9)=1 < f(10)=2$\n$n=11$: $f(11)=1 < f(12)=2$\n\n이므로 구하는 합은 $6+9+11 = 26$이다.",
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
    "difficultyReason": "이차식의 부호 변화와 $n$의 홀짝성에 따른 실근 개수 함수 $f(n)$의 증감을 판별하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$n^2-12n+32=(n-4)(n-8)$의 부호와 $n$의 홀짝으로 $f(3)\\sim f(12)$를 구해 $f(n)<f(n+1)$인 $n$을 합산한다.",
    "decisiveStep": "짝수이면서 $A(n)<0$인 $n=6$에서 $f(6)=0<f(7)=1$이 됨을 포함해 $6, 9, 11$을 모두 찾는다.",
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
      "format": "서술",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "n의 값의 합을 구하는"
          }
        ],
        "method": [
          {
            "term": "거듭제곱근",
            "src": "solution",
            "quote": "A(n)>0일 때 2, A(n)=0일 때 1"
          },
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "n=3,4,\\dots,12"
          }
        ],
        "given": [
          {
            "term": "이차식",
            "src": "stem",
            "quote": "n^2-12n+32"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "2<n\\le 11인 자연수 n"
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
    "content": "[서술형 4] $10$ 이하의 두 자연수 $a, b$에 대하여 함수 $f(x)$를 $f(x)=\\left|\\left(\\dfrac{1}{2}\\right)^x-a\\right|+b$라 하자. $x$에 대한 방정식 $f(x)+\\dfrac{24}{f(x)}=11$이 서로 다른 세 실근을 갖도록 하는 모든 순서쌍 $(a, b)$의 개수를 구하는 과정을 풀이 과정과 함께 서술하시오. (단, $x$는 실수, $| \\ |$는 절댓값 기호이다.)",
    "choices": [],
    "answer": "15",
    "solution": "그림은 $t=\\left(\\dfrac12\\right)^x>0$로 놓고 $a=6$, $b=3$인 경우의 $F(t)=|t-6|+3$을 나타낸 예이다.\n$f(x)>0$이므로 방정식 $f(x)+\\dfrac{24}{f(x)}=11$의 양변에 $f(x)$를 곱하면 $(f(x))^2 - 11f(x) + 24 = 0 \\implies (f(x)-3)(f(x)-8) = 0$ 즉 $f(x)=3$ 또는 $f(x)=8$이다. 한편 $y=f(x)=\\left|\\left(\\dfrac{1}{2}\\right)^x-a\\right|+b$의 그래프는\n\n\n* $x\\to +\\infty$일 때 $\\left(\\frac{1}{2}\\right)^x\\to 0$이므로 점근선 $y=a+b$에 아래에서 가까워지고,\n* $\\left(\\frac{1}{2}\\right)^x = a$일 때 최솟값 $b$를 가지며,\n* $x\\to -\\infty$일 때 $+\\infty$로 발산한다. 따라서 직선 $y=k$와의 교점의 개수는\n* $k<b$: $0$개, $\\quad k=b$: $1$개, $\\quad b<k<a+b$: $2$개, $\\quad k\\ge a+b$: $1$개 이다. $f(x)=3$과 $f(x)=8$의 실근 개수의 합이 $3$이 되려면 ($f(x)=3$에서 $1$개, $f(x)=8$에서 $2$개) 또는 ($f(x)=3$에서 $2$개, $f(x)=8$에서 $1$개)이어야 한다. (i) $f(x)=3$이 $1$개, $f(x)=8$이 $2$개인 경우:\n* $b=3$이고 $3<8<a+3 \\implies a>5 \\implies a\\in\\{6,7,8,9,10\\}$ ($5$개)\n* 또는 $a+b\\le 3$이면서 $b<8<a+b$: $a+b\\le 3$이면 $a+b<8$이므로 불가. (ii) $f(x)=3$이 $2$개, $f(x)=8$이 $1$개인 경우: $b<3<a+b$이면서 $8\\ge a+b$이어야 한다. ($b<8$은 자동 성립)\n* $b=1$: $3<a+1\\le 8 \\implies 2<a\\le 7 \\implies a\\in\\{3,4,5,6,7\\}$ ($5$개)\n* $b=2$: $3<a+2\\le 8 \\implies 1<a\\le 6 \\implies a\\in\\{2,3,4,5,6\\}$ ($5$개) 따라서 모든 순서쌍 $(a, b)$의 개수는 $5+5+5 = 15$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "절댓값 지수함수의 방정식 실근 개수를 판별하는 서술형 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "절댓값 지수함수 y=|(1/2)^x-a|+b 그래프와 점근선 y=a+b, 최솟값 y=b 및 수평선 y=3, y=8 교점 작도 지원",
      "spec": "최솟값 b에서 V자형으로 꺾이고 x->∞에서 점근선 y=a+b(점선)에 수렴하는 곡선 y=|(1/2)^x-a|+b와 수평선 y=3, y=8의 교점을 표시한다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "방정식 분해와 절댓값 지수함수의 점근선·최솟값에 따른 실근 개수 분류를 결합한 최고난도 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "분수방정식을 풀어 $f(x)=3$ 또는 $f(x)=8$로 나눈 뒤, 절댓값 지수함수 $f(x)$의 점근선 $y=a+b$와 최솟값 $b$에 따른 교점 개수 합이 $3$이 되는 $(a,b)$를 센다.",
    "decisiveStep": "점근선 $y=a+b$ 위쪽은 $1$개, $(b, a+b)$ 사이는 $2$개, $y=b$는 $1$개임을 파악해 $(1+2)$와 $(2+1)$ 경우를 누락 없이 센다.",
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
            "quote": "순서쌍 (a, b)"
          }
        ],
        "method": [
          {
            "term": "이차방정식",
            "src": "solution",
            "quote": "(f(x)-3)(f(x)-8)=0"
          },
          {
            "term": "그래프",
            "src": "solution",
            "quote": "점근선 y=a+b"
          },
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "교점 개수 합이 3"
          }
        ],
        "given": [
          {
            "term": "지수함수",
            "src": "stem",
            "quote": "f(x)=\\left|\\left(\\dfrac{1}{2}\\right)^x-a\\right|+b"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "10 이하의 두 자연수 a, b"
          },
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 x"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/26_순천고_1학기_중간_고2_대수_유사3/q24-solution.svg",
    "solutionImageAlt": "a=6, b=3인 예에서 가로축 t=(1/2)^x가 양수이다. F(t)=|t−6|+3이고, 높이 3에는 한 점, 8에는 두 점이 있다.",
    "solutionImageCaption": "치환한 t가 양수일 때 a=6, b=3인 예는 높이 3과 8에서 각각 한 점과 두 점을 갖는다."
  }
];
