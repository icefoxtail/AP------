window.examTitle = "26_순천고_1학기_중간_고2_대수_유사5";
window.examDisplayTitle = "26_순천고_1학기_중간_고2_대수_유사3";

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
    "subUnitKey": "H22-A-01-CORE",
    "conceptClusterKey": "H22-A-01-CORE",
    "category": "지수",
    "tags": [
      "H22-A-01",
      "H22-A-01-CORE",
      "H22-A-01-CORE"
    ],
    "content": "$7^{-2}\\times 49^{\\frac{3}{2}}$의 값은?",
    "choices": [
      "$1$",
      "$\\dfrac{1}{7}$",
      "$7$",
      "$49$",
      "$343$"
    ],
    "answer": "③",
    "solution": "$\\begin{aligned}7^{-2}\\times 49^{\\frac{3}{2}} &= 7^{-2}\\times (7^2)^{\\frac{3}{2}} \\\\&= 7^{-2}\\times 7^3 = 7^{-2+3} = 7\\end{aligned}$\n따라서 구하는 값은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수법칙 단순 계산 문항으로 도형이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "밑을 $7$로 통일한 지수법칙 계산으로 풀이가 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑을 통일해 지수법칙을 한 번 적용하는 기본 계산 문항이다.",
    "level": "하",
    "primaryMethod": "$49=7^2$으로 밑을 $7$로 통일한 뒤 지수법칙으로 지수를 합산한다.",
    "decisiveStep": "$(7^2)^{\\frac{3}{2}}=7^3$으로 정리한다.",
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
      "format": "단답 계산형",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "값은?"
          }
        ],
        "method": [
          {
            "term": "지수법칙",
            "src": "solution",
            "quote": "7^{-2}\\times 7^3=7"
          }
        ],
        "given": [
          {
            "term": "지수",
            "src": "stem",
            "quote": "7^{-2}\\times 49^{\\frac{3}{2}}"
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
    "content": "$\\sqrt[3]{\\sqrt{30}+3}\\times\\sqrt[3]{\\sqrt{30}-3}\\div\\sqrt[9]{27}$의 값은?",
    "choices": [
      "$\\sqrt[3]{2}$",
      "$\\sqrt[3]{3}$",
      "$3$",
      "$\\sqrt[3]{5}$",
      "$\\sqrt[3]{7}$"
    ],
    "answer": "⑤",
    "solution": "$\\begin{aligned}\\sqrt[3]{\\sqrt{30}+3}\\times\\sqrt[3]{\\sqrt{30}-3}\\div\\sqrt[9]{27} &= \\sqrt[3]{(\\sqrt{30})^2-3^2}\\div\\sqrt[9]{3^3} \\\\&= \\sqrt[3]{30-9}\\div\\sqrt[3]{3} \\\\&= \\sqrt[3]{21}\\div\\sqrt[3]{3} = \\sqrt[3]{\\frac{21}{3}} = \\sqrt[3]{7}\\end{aligned}$\n따라서 구하는 값은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "거듭제곱근의 곱셈·나눗셈 계산 문항으로 도형이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "합차공식과 거듭제곱근 성질로 풀이가 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합차공식과 거듭제곱근 차수 약분을 함께 적용하는 중 난이도 문항이다.",
    "level": "중",
    "primaryMethod": "합차공식으로 $\\sqrt[3]{21}$을 구하고 $\\sqrt[9]{27}=\\sqrt[3]{3}$으로 약분해 나눈다.",
    "decisiveStep": "$\\sqrt[9]{3^3}=\\sqrt[3]{3}$으로 제곱근 차수를 맞춘다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "거듭제곱근의 성질",
      "l4": "합차공식과 계산"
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
            "quote": "값은?"
          }
        ],
        "method": [
          {
            "term": "합차공식",
            "src": "solution",
            "quote": "\\sqrt[3]{(\\sqrt{30})^2-3^2}"
          }
        ],
        "given": [
          {
            "term": "거듭제곱근",
            "src": "stem",
            "quote": "\\sqrt[3]{\\sqrt{30}+3}\\times\\sqrt[3]{\\sqrt{30}-3}\\div\\sqrt[9]{27}"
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
    "content": "$\\log_2 25\\times\\log_5(2\\sqrt[3]{2})$의 값은?",
    "choices": [
      "$2$",
      "$\\dfrac{7}{3}$",
      "$\\dfrac{8}{3}$",
      "$3$",
      "$\\dfrac{10}{3}$"
    ],
    "answer": "③",
    "solution": "$\\begin{aligned}\\log_2 25\\times\\log_5(2\\sqrt[3]{2}) &= \\log_2 5^2\\times\\log_5 2^{\\frac{4}{3}} \\\\&= (2\\log_2 5)\\times\\left(\\frac{4}{3}\\log_5 2\\right) \\\\&= \\frac{8}{3}\\times(\\log_2 5\\times\\log_5 2) = \\frac{8}{3}\\end{aligned}$\n따라서 구하는 값은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그의 성질과 밑변환 공식 계산 문항으로 도형이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "지수를 앞으로 내리고 $\\log_2 5\\cdot\\log_5 2=1$을 적용해 풀이가 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그 진수의 거듭제곱 처리와 밑변환 곱셈을 결합한 기본 문항이다.",
    "level": "하",
    "primaryMethod": "진수를 $5^2, 2^{\\frac{4}{3}}$로 고쳐 계수를 꺼내고 역수 관계 $\\log_2 5\\cdot\\log_5 2=1$을 적용한다.",
    "decisiveStep": "$2\\sqrt[3]{2}=2^{\\frac{4}{3}}$로 변환한다.",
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
            "quote": "값은?"
          }
        ],
        "method": [
          {
            "term": "밑변환",
            "src": "solution",
            "quote": "\\log_2 5\\times\\log_5 2=1"
          }
        ],
        "given": [
          {
            "term": "로그",
            "src": "stem",
            "quote": "\\log_2 25\\times\\log_5(2\\sqrt[3]{2})"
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
    "content": "$\\log 7.24=0.8597$임을 이용하여 $\\log x=-3.1403$을 만족시키는 양수 $x$의 값은?",
    "choices": [
      "$0.000724$",
      "$0.00724$",
      "$0.0724$",
      "$724$",
      "$7240$"
    ],
    "answer": "①",
    "solution": "$\\begin{aligned}\\log x &= -3.1403 = -4 + 0.8597 \\\\&= \\log 10^{-4} + \\log 7.24 \\\\&= \\log(7.24\\times 10^{-4}) = \\log 0.000724\\end{aligned}$\n따라서 $x=0.000724$이므로 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "상용로그의 정수·소수부분을 이용한 진수 역산 문항으로 도형이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "음의 소수를 $-4+0.8597$로 분해하여 풀이가 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음의 상용로그 값에서 양의 소수부분을 복원하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$-3.1403=-4+0.8597$로 정수부분과 양의 소수부분을 분리해 $x=7.24\\times 10^{-4}$을 구한다.",
    "decisiveStep": "$-3.1403$을 $-4+0.8597$로 정확히 변형한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "상용로그",
      "l4": "상용로그의 정수부분과 소수부분"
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
            "term": "양수",
            "src": "stem",
            "quote": "양수 x의 값은?"
          }
        ],
        "method": [
          {
            "term": "상용로그",
            "src": "solution",
            "quote": "-4+0.8597"
          }
        ],
        "given": [
          {
            "term": "상용로그",
            "src": "stem",
            "quote": "\\log 7.24=0.8597,\\; \\log x=-3.1403"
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
    "content": "다음 그림은 함수 $y=\\log_5(x+a)+b$의 그래프이다. 이 그래프는 점근선의 방정식이 $x=4$이고, 점 $(9,3)$을 지날 때, 두 상수 $a,b$에 대하여 $ab$의 값은?",
    "choices": [
      "$-8$",
      "$-4$",
      "$2$",
      "$4$",
      "$8$"
    ],
    "answer": "①",
    "solution": "함수 $y=\\log_5(x+a)+b$의 점근선의 방정식은 $x=-a$이므로 $-a=4$에서 $a=-4$이다.\n또 이 그래프가 점 $(9,3)$을 지나므로\n$\\begin{aligned}3 &= \\log_5(9-4)+b = \\log_5 5 + b = 1 + b \\implies b = 2\\end{aligned}$\n따라서 $ab=(-4)\\times 2=-8$이므로 ①이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "로그함수 y=log_5(x-4)+2 곡선과 점근선 x=4, 지나는 점 (9,3) 작도 지원",
      "spec": "좌표축 위에 x=4를 세로 점선 점근선으로 두고 x>4에서 증가하는 로그곡선 y=log_5(x-4)+2를 그린 뒤 점 (9,3)과 점선 보조선 x=9, y=3을 표시한다."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "로그함수 y=log_5(x-4)+2 곡선과 점근선 x=4, 지나는 점 (9,3) 작도 지원",
      "spec": "좌표축 위에 x=4를 세로 점선 점근선으로 두고 x>4에서 증가하는 로그곡선 y=log_5(x-4)+2를 그린 뒤 점 (9,3)과 점선 보조선 x=9, y=3을 표시한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그함수의 점근선과 지나는 점의 좌표로 두 상수를 구하는 중 난이도 문항이다.",
    "level": "중",
    "primaryMethod": "점근선 $x=-a=4$에서 $a=-4$를 구하고 점 $(9,3)$을 대입해 $b=2$를 구한다.",
    "decisiveStep": "$\\log_5(9-4)=1$을 이용해 $b=2$를 얻는다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 그래프",
      "l4": "점근선과 평행이동"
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
            "term": "곱",
            "src": "stem",
            "quote": "ab의 값은?"
          }
        ],
        "method": [
          {
            "term": "대입",
            "src": "solution",
            "quote": "3=\\log_5(9-4)+b"
          }
        ],
        "given": [
          {
            "term": "로그함수",
            "src": "stem",
            "quote": "y=\\log_5(x+a)+b"
          }
        ],
        "condition": [
          {
            "term": "점근선",
            "src": "stem",
            "quote": "점근선의 방정식이 x=4"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/26_순천고_1학기_중간_고2_대수_유사5/q05-solution.svg",
    "solutionImageAlt": "x=4는 수직 점근선이다. (5,2)는 로그 안의 값이 1인 기준점이고, (9,3)은 로그 안의 값이 5인 주어진 점이다.",
    "solutionImageCaption": "점근선의 오른쪽 한 단위에 있는 로그 기준점과 주어진 점을 함께 표시한다.",
    "image": "assets/images/26_순천고_1학기_중간_고2_대수_유사5/q05-problem.svg",
    "imageAlt": "로그 곡선은 x=4 오른쪽에 그려져 있다. 점 (9,3)이 표시되어 있다."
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
    "content": "다음 <보기> 중 옳은 것만을 있는 대로 고른 것은?\n[보기]\nㄱ. $120^\\circ=\\dfrac{2\\pi}{3}$(라디안)\nㄴ. $210^\\circ$를 나타내는 동경은 $\\dfrac{\\pi}{6}$을 나타내는 동경과 원점 대칭이다.\nㄷ. $-\\dfrac{7}{4}\\pi$는 제1사분면의 각이다.",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "⑤",
    "solution": "$\\begin{aligned}\\text{ㄱ. } &120^\\circ = 120\\times\\frac{\\pi}{180} = \\frac{2\\pi}{3}\\text{이므로 참이다.} \\\\\\text{ㄴ. } &\\frac{\\pi}{6}=30^\\circ\\text{이고 } 210^\\circ = 180^\\circ+30^\\circ\\text{이므로 두 동경은 원점에 대하여 대칭이다. (참)} \\\\\\text{ㄷ. } &-\\frac{7}{4}\\pi = -2\\pi + \\frac{\\pi}{4}\\text{이므로 제1사분면의 각이다. (참)}\\end{aligned}$\n따라서 옳은 것은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "호도법 변환과 동경의 대칭·사분면 판별 문항으로 도형이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "각도의 라디안 변환과 일반각 표현으로 풀이가 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "호도법과 동경의 대칭 및 사분면을 확인하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "육십분법과 호도법 변환, 원점 대칭 동경의 $180^\\circ$ 차이, 일반각의 사분면을 각각 판별한다.",
    "decisiveStep": "$-\\frac{7}{4}\\pi=-2\\pi+\\frac{\\pi}{4}$가 제1사분면 각임을 확인한다.",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "호도법과 일반각",
      "l4": "동경의 대칭"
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
            "quote": "옳은 것만을 있는 대로 고른 것은?"
          }
        ],
        "method": [
          {
            "term": "원점대칭",
            "src": "stem",
            "quote": "원점 대칭"
          }
        ],
        "given": [
          {
            "term": "일반각",
            "src": "solution",
            "quote": "-2\\pi+\\frac{\\pi}{4}"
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
    "content": "$\\cos\\theta\\tan\\theta<0$이고 $\\sin\\theta\\cos\\theta>0$이 성립할 때, 각 $\\theta$의 크기가 될 수 있는 것은?",
    "choices": [
      "$-\\dfrac{5}{3}\\pi$",
      "$-\\dfrac{2}{3}\\pi$",
      "$\\dfrac{3}{4}\\pi$",
      "$\\dfrac{11}{6}\\pi$",
      "$\\dfrac{7}{3}\\pi$"
    ],
    "answer": "②",
    "solution": "$\\cos\\theta\\tan\\theta = \\cos\\theta\\cdot\\dfrac{\\sin\\theta}{\\cos\\theta} = \\sin\\theta < 0$이다.\n또 $\\sin\\theta\\cos\\theta>0$이고 $\\sin\\theta<0$이므로 $\\cos\\theta<0$이다.\n따라서 $\\theta$는 제3사분면의 각이다.\n선택지 중 $-\\dfrac{2}{3}\\pi = -2\\pi + \\dfrac{4}{3}\\pi$ ($\\pi<\\dfrac{4}{3}\\pi<\\dfrac{3}{2}\\pi$)만 제3사분면의 각이므로 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각함수의 부호 조건으로 사분면을 찾는 문항으로 도형이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$\\cos\\theta\\tan\\theta=\\sin\\theta$ 정리와 부호 판정으로 풀이가 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각함수의 상호관계와 부호 조건을 결합해 사분면 각을 선별하는 중 난이도 문항이다.",
    "level": "중",
    "primaryMethod": "$\\cos\\theta\\tan\\theta=\\sin\\theta<0$과 $\\sin\\theta\\cos\\theta>0$에서 $\\sin\\theta<0, \\cos\\theta<0$인 제3사분면 각을 찾는다.",
    "decisiveStep": "$-\\frac{2}{3}\\pi=-2\\pi+\\frac{4}{3}\\pi$가 제3사분면의 각임을 확인한다.",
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
      "format": "객관식 선별형",
      "slots": {
        "goal": [
          {
            "term": "각",
            "src": "stem",
            "quote": "각 \\theta의 크기가 될 수 있는 것은?"
          }
        ],
        "method": [
          {
            "term": "삼각함수의상호관계",
            "src": "solution",
            "quote": "\\cos\\theta\\tan\\theta=\\sin\\theta"
          }
        ],
        "given": [
          {
            "term": "부등식",
            "src": "stem",
            "quote": "\\cos\\theta\\tan\\theta<0이고 \\sin\\theta\\cos\\theta>0"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "\\sin\\theta<0, \\cos\\theta<0"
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
    "score": 3.8,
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
    "content": "$\\log_{|x-4|}(-x^2+4x+12)$가 정의되도록 하는 정수 $x$의 값의 합은? (단, '$|\\ |$'은 절댓값 기호이다.)",
    "choices": [
      "$-1$",
      "$0$",
      "$1$",
      "$2$",
      "$3$"
    ],
    "answer": "④",
    "solution": "로그가 정의되려면 밑 조건과 진수 조건을 모두 만족해야 한다.\n$\\begin{aligned}\\text{밑 조건} &: \\; |x-4|>0,\\; |x-4|\\ne 1 \\implies x\\ne 3,\\; 4,\\; 5 \\\\\\text{진수 조건} &: \\; -x^2+4x+12>0 \\implies x^2-4x-12<0 \\implies (x-6)(x+2)<0 \\\\&\\implies -2 < x < 6\\end{aligned}$\n따라서 만족하는 정수 $x$는 $-1, 0, 1, 2$이고, 그 합은 $(-1)+0+1+2=2$이므로 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그의 밑과 진수 조건 부등식 문항으로 도형이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "이차부등식 해와 밑 제외값 판별로 풀이가 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값 밑 조건과 이차식 진수 조건을 동시에 만족하는 정수를 찾는 중 난이도 문항이다.",
    "level": "중",
    "primaryMethod": "밑 $|x-4|>0, |x-4|\\ne 1$ 조건과 진수 $-x^2+4x+12>0$ 조건을 연립하여 정수해를 합산한다.",
    "decisiveStep": "$|x-4|\\ne 1$에서 $x=3, 5$를 제외하는 것을 빠뜨리지 않는다.",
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
      "format": "합 구하기",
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
            "term": "진수조건",
            "src": "solution",
            "quote": "-x^2+4x+12>0"
          }
        ],
        "given": [
          {
            "term": "로그",
            "src": "stem",
            "quote": "\\log_{|x-4|}(-x^2+4x+12)"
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
    "content": "정수 $a$에 대하여 함수 $f(x)=\\left(\\dfrac{a^2-4a+5}{2}\\right)^x$이라 하자. 함수 $f(x)$가 모든 음의 실수 $x$에 대하여 $f(x)>1$을 만족시키는 $a$의 값은?",
    "choices": [
      "$-2$",
      "$-1$",
      "$0$",
      "$1$",
      "$2$"
    ],
    "answer": "⑤",
    "solution": "모든 음의 실수 $x$에 대하여 $f(x)>1$이 성립하려면 지수함수의 밑이 $0$보다 크고 $1$보다 작아야 한다.\n$\\begin{aligned}0 < \\frac{a^2-4a+5}{2} < 1 &\\implies 0 < a^2-4a+5 < 2 \\\\&\\implies a^2-4a+3 < 0 \\implies (a-1)(a-3) < 0 \\implies 1 < a < 3\\end{aligned}$\n$a$는 정수이므로 $a=2$이다. 따라서 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수함수의 감소 조건을 부등식으로 푸는 문항으로 도형이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "밑의 범위 $0<\\text{밑}<1$ 이차부등식 풀이로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수함수의 단조감소 성질과 이차부등식 정수해를 결합한 중 난이도 문항이다.",
    "level": "중",
    "primaryMethod": "음의 실수에서 $f(x)>1$인 지수함수의 밑 조건 $0<\\frac{a^2-4a+5}{2}<1$을 이차부등식으로 푼다.",
    "decisiveStep": "$(a-1)(a-3)<0$에서 유일한 정수 $a=2$를 구한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 성질",
      "l4": "밑의 조건"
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
            "term": "정수",
            "src": "stem",
            "quote": "정수 a의 값"
          }
        ],
        "method": [
          {
            "term": "이차부등식",
            "src": "solution",
            "quote": "(a-1)(a-3)<0"
          }
        ],
        "given": [
          {
            "term": "지수함수",
            "src": "stem",
            "quote": "f(x)=\\left(\\frac{a^2-4a+5}{2}\\right)^x"
          }
        ],
        "condition": [
          {
            "term": "부등식",
            "src": "stem",
            "quote": "모든 음의 실수 x에 대하여 f(x)>1"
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
    "content": "부등식 $\\log_3(10-x)+\\log_3(x+2)\\le 3$을 만족시키는 모든 정수 $x$의 값의 합은?",
    "choices": [
      "$22$",
      "$24$",
      "$26$",
      "$28$",
      "$30$"
    ],
    "answer": "②",
    "solution": "진수 조건에서 $10-x>0$이고 $x+2>0$이므로 $-2<x<10$이다.\n밑이 $3>1$이므로 주어진 부등식은\n$\\begin{aligned}\\log_3\\{(10-x)(x+2)\\} &\\le \\log_3 27 \\\\(10-x)(x+2) &\\le 27 \\\\-x^2+8x+20 &\\le 27 \\implies x^2-8x+7 \\ge 0 \\\\(x-1)(x-7) &\\ge 0 \\implies x\\le 1 \\text{ 또는 } x\\ge 7\\end{aligned}$\n진수 조건 $-2<x<10$과의 공통 범위는 $-2<x\\le 1$ 또는 $7\\le x<10$이다.\n만족하는 정수 $x$는 $-1, 0, 1, 7, 8, 9$이므로 그 합은 $(-1+0+1)+(7+8+9)=24$이다. 따라서 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그부등식의 정수해를 구하는 문항으로 도형이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "진수 조건과 이차부등식 교집합으로 풀이가 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그부등식에서 진수 조건과 이차부등식 해를 연립하는 중 난이도 문항이다.",
    "level": "중",
    "primaryMethod": "진수 조건 $-2<x<10$과 $\\log_3$ 부등식에서 나온 이차부등식 해의 공통 정수해를 합한다.",
    "decisiveStep": "진수 조건 $-2<x<10$을 반드시 적용해 $-1, 0, 1, 7, 8, 9$만 취한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그부등식",
      "l4": "진수 조건과 정수해"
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
            "quote": "모든 정수 x의 값의 합은?"
          }
        ],
        "method": [
          {
            "term": "진수조건",
            "src": "solution",
            "quote": "-2<x<10"
          }
        ],
        "given": [
          {
            "term": "로그부등식",
            "src": "stem",
            "quote": "\\log_3(10-x)+\\log_3(x+2)\\le 3"
          }
        ],
        "condition": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "모든 정수 x"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/26_순천고_1학기_중간_고2_대수_유사5/q10-solution.svg",
    "solutionImageAlt": "포물선은 가로좌표 1과 7에서 높이 27의 직선과 만난다. 로그 정의역은 -2와 10 사이이고 양끝은 제외한다.",
    "solutionImageCaption": "두 로그의 진수 조건을 적용한 뒤, 곱의 그래프가 높이 27보다 높지 않은 곳을 읽는다."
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
    "content": "세 상수 $a,b,c$에 대하여 함수 $y=\\dfrac{a}{4^x}+b$의 그래프는 함수 $y=\\dfrac{3}{4^x}+c$의 그래프를 $x$축의 방향으로 $\\dfrac{1}{2}\\log_2 5$만큼, $y$축의 방향으로 $4$만큼 평행이동한 것이고, 함수 $y=\\dfrac{3}{4^x}+c$의 그래프는 점 $\\left(-\\dfrac{1}{2},8\\right)$을 지난다. $a+b+c$의 값은?",
    "choices": [
      "$17$",
      "$19$",
      "$21$",
      "$23$",
      "$25$"
    ],
    "answer": "④",
    "solution": "함수 $y=\\dfrac{3}{4^x}+c$의 그래프가 점 $\\left(-\\dfrac{1}{2},8\\right)$을 지나므로\n$\\begin{aligned}8 &= \\frac{3}{4^{-\\frac{1}{2}}} + c = 3\\times 2 + c = 6 + c \\implies c = 2\\end{aligned}$\n$y=\\dfrac{3}{4^x}+2$의 그래프를 $x$축의 방향으로 $\\dfrac{1}{2}\\log_2 5$만큼, $y$축의 방향으로 $4$만큼 평행이동하면\n$\\begin{aligned}y &= \\frac{3}{4^{x-\\frac{1}{2}\\log_2 5}} + 2 + 4 = \\frac{3}{4^x\\cdot 2^{-\\log_2 5}} + 6 = \\frac{3}{4^x\\cdot \\frac{1}{5}} + 6 = \\frac{15}{4^x} + 6\\end{aligned}$\n따라서 $a=15$, $b=6$, $c=2$이므로 $a+b+c=15+6+2=23$이다. 즉, ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수함수의 평행이동과 상수 계수 비교 문항으로 도형이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "점 대입과 $4^{\\frac{1}{2}\\log_2 5}=5$ 변형으로 풀이가 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그로 주어진 평행이동량을 지수함수의 실수배로 해석하는 중 난이도 문항이다.",
    "level": "중",
    "primaryMethod": "지나는 점에서 $c$를 구하고, $x$축 평행이동량 $\\frac{1}{2}\\log_2 5$가 계수 $5$배로 바뀜을 이용해 $a, b$를 구한다.",
    "decisiveStep": "$4^{-\\frac{1}{2}\\log_2 5}=2^{-\\log_2 5}=\\frac{1}{5}$임을 계산한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "평행이동",
      "l4": "로그 형태 평행이동"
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
            "quote": "a+b+c의 값은?"
          }
        ],
        "method": [
          {
            "term": "평행이동",
            "src": "stem",
            "quote": "x축의 방향으로 \\frac{1}{2}\\log_2 5만큼, y축의 방향으로 4만큼 평행이동"
          }
        ],
        "given": [
          {
            "term": "지수함수",
            "src": "stem",
            "quote": "y=\\frac{3}{4^x}+c"
          }
        ],
        "condition": [
          {
            "term": "좌표",
            "src": "stem",
            "quote": "점 \\left(-\\frac{1}{2},8\\right)을 지난다"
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
    "content": "고속철도의 최고소음도 $L(\\mathrm{dB})$을 예측하는 모형에 따르면 한 지점에서 열차가 가까운 선로 중앙 지점을 통과할 때의 속력을 $v(\\mathrm{km/h})$라 할 때, 다음과 같은 관계식이 성립한다고 한다.\n$$L=75+24\\log\\frac{v}{100}$$\n한 지점에서 속력이 서로 다른 두 열차 $A, B$의 최고소음도를 예측할 때, 열차 $A$가 지점 $P$를 통과할 때의 속력이 열차 $B$가 지점 $P$를 통과할 때의 속력의 $\\dfrac{5}{3}$배라고 하자. 두 열차 $A, B$의 예측 최고소음도를 각각 $L_A, L_B$라 할 때, $L_A-L_B$의 값은?",
    "choices": [
      "$12(\\log 3-\\log 2)$",
      "$12(1-\\log 2-\\log 3)$",
      "$24(1-\\log 2-\\log 3)$",
      "$24(\\log 3-\\log 2)$",
      "$24(\\log 2+\\log 3)$"
    ],
    "answer": "③",
    "solution": "열차 $B$의 속력을 $v_B$라 하면 열차 $A$의 속력은 $v_A=\\dfrac{5}{3}v_B$이다.\n$\\begin{aligned}L_A - L_B &= \\left(75+24\\log\\frac{v_A}{100}\\right) - \\left(75+24\\log\\frac{v_B}{100}\\right) \\\\&= 24\\log\\frac{v_A}{v_B} = 24\\log\\frac{5}{3} \\\\&= 24(\\log 5 - \\log 3) = 24(1 - \\log 2 - \\log 3)\\end{aligned}$\n따라서 구하는 값은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "상용로그 실생활 문장제 문항으로 도형이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 식의 차와 $\\log 5=1-\\log 2$ 변환으로 풀이가 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실생활 로그 식에서 두 경우의 차를 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$L_A-L_B=24\\log\\frac{v_A}{v_B}$로 정리한 뒤 $\\log 5=1-\\log 2$를 적용한다.",
    "decisiveStep": "$\\log\\frac{5}{3}=1-\\log 2-\\log 3$으로 변환한다.",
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
            "term": "식의값",
            "src": "stem",
            "quote": "L_A-L_B의 값은?"
          }
        ],
        "method": [
          {
            "term": "상용로그",
            "src": "solution",
            "quote": "24(1-\\log 2-\\log 3)"
          }
        ],
        "given": [
          {
            "term": "등식",
            "src": "stem",
            "quote": "L=75+24\\log\\frac{v}{100}"
          }
        ],
        "condition": [
          {
            "term": "비례",
            "src": "stem",
            "quote": "속력의 \\frac{5}{3}배"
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
    "score": 4.3,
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
    "content": "$\\pi<\\theta<\\dfrac{3}{2}\\pi$에서 $\\dfrac{\\sin\\theta+4\\sin\\theta\\cos\\theta}{1+\\cos\\theta+3\\cos^2\\theta-\\sin^2\\theta}=2$일 때, $\\sin\\theta-\\cos\\theta$의 값은?",
    "choices": [
      "$-\\dfrac{\\sqrt{5}}{5}$",
      "$-\\dfrac{\\sqrt{5}}{10}$",
      "$\\dfrac{\\sqrt{5}}{10}$",
      "$\\dfrac{\\sqrt{5}}{5}$",
      "$\\dfrac{3\\sqrt{5}}{5}$"
    ],
    "answer": "①",
    "solution": "분모에 $\\sin^2\\theta=1-\\cos^2\\theta$를 대입해 정리하면\n$\\begin{aligned}1+\\cos\\theta+3\\cos^2\\theta-(1-\\cos^2\\theta) &= \\cos\\theta + 4\\cos^2\\theta = \\cos\\theta(1+4\\cos\\theta)\\end{aligned}$\n이므로 주어진 식은\n$\\begin{aligned}\\frac{\\sin\\theta(1+4\\cos\\theta)}{\\cos\\theta(1+4\\cos\\theta)} &= \\tan\\theta = 2 \\quad \\left(\\pi<\\theta<\\frac{3}{2}\\pi\\text{이므로 } \\cos\\theta<0,\\; 1+4\\cos\\theta\\ne 0\\right)\\end{aligned}$\n($\\cos\\theta=-\\frac{1}{4}$이면 $1+4\\cos\\theta=0$으로 분모가 $0$이 되어 모순이므로 $\\tan\\theta=2$이다.)\n제3사분면의 각 $\\theta$에 대하여 $\\tan\\theta=2$이므로 $\\sin\\theta=-\\dfrac{2}{\\sqrt{5}}$, $\\cos\\theta=-\\dfrac{1}{\\sqrt{5}}$이다.\n$\\begin{aligned}\\sin\\theta-\\cos\\theta &= -\\frac{2}{\\sqrt{5}} - \\left(-\\frac{1}{\\sqrt{5}}\\right) = -\\frac{1}{\\sqrt{5}} = -\\frac{\\sqrt{5}}{5}\\end{aligned}$\n따라서 구하는 값은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각함수 유리식 약분과 사분면 부호 판별 문항으로 도형이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해 약분으로 $\\tan\\theta=2$를 구해 풀이가 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각함수 항등식으로 분모를 인수분해해 약분하는 중 난이도 문항이다.",
    "level": "중",
    "primaryMethod": "분모를 $\\cos\\theta$에 대한 식으로 통일해 공통인수 $1+4\\cos\\theta$를 약분하고 $\\tan\\theta=2$를 얻는다.",
    "decisiveStep": "$1+\\cos\\theta+3\\cos^2\\theta-\\sin^2\\theta=\\cos\\theta(1+4\\cos\\theta)$로 인수분해한다.",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수 사이의 관계",
      "l4": "유리식 약분과 사분면"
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
            "term": "인수분해",
            "src": "solution",
            "quote": "\\cos\\theta(1+4\\cos\\theta)"
          }
        ],
        "given": [
          {
            "term": "등식",
            "src": "stem",
            "quote": "\\frac{\\sin\\theta+4\\sin\\theta\\cos\\theta}{1+\\cos\\theta+3\\cos^2\\theta-\\sin^2\\theta}=2"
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
    "hold": ""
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
    "content": "탄소 중립 정책에 따라 한 국가의 자동차 시장이 내연기관차에서 친환경 전기차 중심으로 빠르게 바뀌고 있다. 현재부터 $t$년 후, 그 해에 운행되는 총 내연기관차의 수 $N_I(t)$와 총 전기차 수 $N_E(t)$는 다음과 같이 예측된다고 한다.\n$$N_I(t)=3^{10}\\times\\left(\\frac{1}{3}\\right)^{\\frac{t}{2}}, \\quad N_E(t)=9\\times(\\sqrt{3})^t$$\n정부는 총 전기차의 수가 총 내연기관차의 수보다 많아지는 시점부터 관련 충전소 예산을 크게 늘릴 계획이라고 할 때, 최소 몇 년 후에 예산을 늘려야 하는가? (단, $t$는 자연수이다.)",
    "choices": [
      "$9$년 후",
      "$10$년 후",
      "$11$년 후",
      "$12$년 후",
      "$13$년 후"
    ],
    "answer": "①",
    "solution": "총 전기차의 수가 총 내연기관차의 수보다 많아지려면 $N_E(t)>N_I(t)$이어야 하므로\n$\\begin{aligned}9\\times (\\sqrt{3})^t &> 3^{10}\\times\\left(\\frac{1}{3}\\right)^{\\frac{t}{2}} \\\\3^{2+\\frac{t}{2}} &> 3^{10-\\frac{t}{2}} \\\\2+\\frac{t}{2} &> 10-\\frac{t}{2} \\implies t > 8\\end{aligned}$\n$t$는 자연수이므로 최소 $t=9$년 후이다. 따라서 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수부등식 실생활 문장제 문항으로 도형이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "밑을 $3$으로 통일한 지수부등식 풀이로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실생활 지수부등식에서 밑을 통일해 최소 자연수를 찾는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "두 식을 밑 $3$의 거듭제곱으로 통일해 지수부등식 $2+\\frac{t}{2}>10-\\frac{t}{2}$을 푼다.",
    "decisiveStep": "$t>8$에서 최소 자연수 $t=9$를 구한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수부등식",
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
            "term": "최솟값",
            "src": "stem",
            "quote": "최소 몇 년 후에 예산을 늘려야 하는가?"
          }
        ],
        "method": [
          {
            "term": "지수부등식",
            "src": "solution",
            "quote": "3^{2+\\frac{t}{2}}>3^{10-\\frac{t}{2}}"
          }
        ],
        "given": [
          {
            "term": "지수함수",
            "src": "stem",
            "quote": "N_I(t)=3^{10}\\times\\left(\\frac{1}{3}\\right)^{\\frac{t}{2}}"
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
    "solutionImage": "assets/images/26_순천고_1학기_중간_고2_대수_유사5/q14-solution.svg",
    "solutionImageAlt": "가로축은 시간이다. 세로좌표는 자동차 대수가 아니라 밑 3의 지수이다. 감소하는 지수와 증가하는 지수가 t=8에 만난다.",
    "solutionImageCaption": "대수 비교에 쓰는 두 지수는 8년 후에 같고, 9년 후에는 전기차 쪽 지수가 더 높다."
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
    "standardUnitKey": "H22-A-02",
    "subUnitKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "conceptClusterKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "category": "지수함수와 로그함수",
    "tags": [
      "H22-A-02",
      "H22-A-02-EXPONENTIAL_FUNCTION",
      "H22-A-02-EXPONENTIAL_FUNCTION"
    ],
    "content": "직선 $y=x$ 위에서 $x$좌표가 $0$보다 크고 $\\dfrac14$보다 작은 점 $P$를 지나고 $x$축에 평행한 직선이 곡선 $y=\\left(\\dfrac{1}{8}\\right)^x$과 만나는 점을 $Q$, 점 $P$를 지나고 $y$축에 평행한 직선이 곡선 $y=-\\log_2\\left(x+\\dfrac{3}{8}\\right)$과 만나는 점을 $R$라 하자. 삼각형 $PQR$가 $\\overline{PQ}=\\overline{PR}$인 이등변삼각형일 때, $\\overline{QR}$의 길이는?",
    "choices": [
      "$\\dfrac{7}{4}$",
      "$\\dfrac{7\\sqrt{2}}{4}$",
      "$\\dfrac{7}{8}$",
      "$\\dfrac{7\\sqrt{2}}{8}$",
      "$\\dfrac{7}{16}$"
    ],
    "answer": "④",
    "solution": "점 $P$를 $(k,k)$ ($0<k<1/4$)라 하면 $Q=(-\\log_8k,k)$, $R=(k,-\\log_2(k+3/8))$이다. 이 범위에서 $-\\log_8 k>2/3>k$이고, $-\\log_2(k+3/8)>-\\log_2(5/8)>1/4>k$이다. 따라서 $\\overline{PQ}=\\overline{PR}$이면 $-\\log_8k=-\\log_2(k+3/8)$이다.\n$u=k+3/8$로 두면 $k=u^3$이므로 $(u-1/2)(u^2+u/2-3/4)=0$이다. 이차식은 $3/8<u<5/8$에서 증가하지만 $u=5/8$에서도 음수이므로 이 범위에서 가능한 근은 $u=1/2$뿐이다. 따라서 $k=1/8$, $Q=(1,1/8)$, $R=(1/8,1)$이고 직각이등변삼각형의 빗변 길이는 $\\dfrac{7\\sqrt2}8$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "지수함수 y=(1/8)^x 및 로그함수 y=-log_2(x+3/8) 곡선과 교점 삼각형 PQR 작도 지원",
      "spec": "제1사분면 위 직선 y=x, 감소하는 지수곡선 y=(1/8)^x, 감소하는 로그곡선 y=-log_2(x+3/8)을 그리고 y=x 위의 점 P에서 x축에 평행한 직선과 y=(1/8)^x의 교점 Q, y축에 평행한 직선과 y=-log_2(x+3/8)의 교점 R을 이어 삼각형 PQR를 표시한다."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "지수함수 y=(1/8)^x 및 로그함수 y=-log_2(x+3/8) 곡선과 교점 삼각형 PQR 작도 지원",
      "spec": "제1사분면 위 직선 y=x, 감소하는 지수곡선 y=(1/8)^x, 감소하는 로그곡선 y=-log_2(x+3/8)을 그리고 y=x 위의 점 P에서 x축에 평행한 직선과 y=(1/8)^x의 교점 Q, y축에 평행한 직선과 y=-log_2(x+3/8)의 교점 R을 이어 삼각형 PQR를 표시한다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수곡선과 로그곡선 위 두 점의 좌표를 직각이등변삼각형 조건과 연립하는 중상 난이도 문항이다.",
    "level": "중상",
    "primaryMethod": "$P(k,k)$에 대해 $Q$와 $R$의 좌표를 구하고 $\\overline{PQ}=\\overline{PR}$이 되는 $k=\\frac{1}{8}$을 찾아 직각이등변삼각형 빗변을 구한다.",
    "decisiveStep": "$k=\\frac{1}{8}$에서 $x_Q=y_R=1$로 두 변의 길이가 $\\frac{7}{8}$로 같아짐을 확인한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수와 로그함수",
      "l3": "그래프의 교점",
      "l4": "직각이등변삼각형"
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
      "format": "길이 구하기",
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
            "term": "직각이등변삼각형",
            "src": "solution",
            "quote": "\\overline{QR}=\\sqrt{2}\\,\\overline{PQ}"
          }
        ],
        "given": [
          {
            "term": "지수함수",
            "src": "stem",
            "quote": "곡선 y=\\left(\\frac{1}{8}\\right)^x"
          }
        ],
        "condition": [
          {
            "term": "이등변삼각형",
            "src": "stem",
            "quote": "\\overline{PQ}=\\overline{PR}인 이등변삼각형"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/26_순천고_1학기_중간_고2_대수_유사5/q15-solution.svg",
    "solutionImageAlt": "P=(1/8,1/8), Q=(1,1/8), R=(1/8,1)이다. 두 직각변은 각각 7/8이며 구하는 QR이 빗변이다.",
    "solutionImageCaption": "계산한 세 점으로 등변인 두 직각변과 구하는 빗변을 구분한다.",
    "image": "assets/images/26_순천고_1학기_중간_고2_대수_유사5/q15-problem.svg",
    "imageAlt": "P는 y=x 위에 있다. P에서 오른쪽 수평선은 지수곡선에 Q로, 위쪽 수직선은 로그곡선에 R로 이어진다. 점의 좌표나 변의 길이는 표기하지 않는다."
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
    "content": "부등식 $\\left(\\dfrac{1}{16}\\right)^x-2k\\times\\left(\\dfrac{1}{4}\\right)^{x-1}+24k\\le 0$을 만족시키는 실수 $x$가 존재하지 않도록 하는 실수 $k$의 값의 범위는?",
    "choices": [
      "$k>0$",
      "$0\\le k<\\dfrac{3}{2}$",
      "$0<k<\\dfrac{3}{2}$",
      "$k\\le \\dfrac{3}{2}$",
      "$k\\le 0$ 또는 $k\\ge \\dfrac{3}{2}$"
    ],
    "answer": "②",
    "solution": "$t=\\left(\\dfrac{1}{4}\\right)^x$ ($t>0$)이라 하면 모든 양의 실수 $t$에 대하여 다음 부등식이 성립해야 한다.\n$\\begin{aligned}t^2 - 8kt + 24k > 0\\end{aligned}$\n$g(t)=t^2-8kt+24k=(t-4k)^2-16k^2+24k$라 하자.\n$\\begin{aligned}\\text{(i) } &4k \\le 0 \\;(k\\le 0)\\text{일 때: } t>0\\text{에서 } g(t)>g(0)=24k \\ge 0 \\implies k=0 \\\\\\text{(ii) } &4k > 0 \\;(k>0)\\text{일 때: 최솟값 } g(4k)=-16k^2+24k>0 \\implies 0 < k < \\frac{3}{2}\\end{aligned}$\n따라서 구하는 실수 $k$의 값의 범위는 $0\\le k<\\dfrac{3}{2}$이므로 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "치환 후 양의 실수 영역에서의 이차부등식 절대부등식 문항으로 도형이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "축의 위치 $4k$의 부호 분류로 풀이가 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "치환된 이차함수의 양수 범위 최솟값 조건을 대칭축 위치별로 분류하는 중상 난이도 문항이다.",
    "level": "중상",
    "primaryMethod": "$t=\\left(\\frac{1}{4}\\right)^x>0$ 치환 후 대칭축 $4k$의 부호에 따라 $t>0$에서 $t^2-8kt+24k>0$ 조건을 푼다.",
    "decisiveStep": "$k\\le 0$일 때 경계값 $g(0)=24k\\ge 0$에서 $k=0$이 포함됨을 놓치지 않는다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수부등식",
      "l4": "해가 존재하지 않을 조건"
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
            "quote": "실수 k의 값의 범위는?"
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "4k\\le 0\\text{일 때}, 4k>0\\text{일 때}"
          }
        ],
        "given": [
          {
            "term": "지수부등식",
            "src": "stem",
            "quote": "\\left(\\frac{1}{16}\\right)^x-2k\\times\\left(\\frac{1}{4}\\right)^{x-1}+24k\\le 0"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 x가 존재하지 않도록"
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
    "content": "세 변의 길이가 모두 자연수인 삼각형 $ABC$가 있다. 점 $O$를 중심으로 하고 세 선분 $AC, BC, AB$의 길이를 각각 반지름으로 하는 세 부채꼴 $S_1, S_2, S_3$을 그린다고 하자. 세 부채꼴의 중심각의 크기는 모두 $\\theta$ ($0<\\theta<\\pi$)로 같다. 다음 조건을 만족시킬 때 부채꼴 $S_3$의 넓이는?\n<조건>\n(가) 두 부채꼴 $S_1$과 $S_2$의 넓이의 합은 부채꼴 $S_3$의 넓이와 같다.\n(나) 삼각형 $ABC$의 넓이는 $24$이다.\n(다) 세 부채꼴 $S_1, S_2, S_3$의 호의 길이의 합은 $8\\pi$이다.",
    "choices": [
      "$15\\pi$",
      "$16\\pi$",
      "$\\dfrac{50}{3}\\pi$",
      "$18\\pi$",
      "$\\dfrac{55}{3}\\pi$"
    ],
    "answer": "③",
    "solution": "$\\overline{AC}=b$, $\\overline{BC}=a$, $\\overline{AB}=c$ ($a,b,c$는 자연수)라 하자.\n조건 (가)에서 $\\dfrac{1}{2}b^2\\theta+\\dfrac{1}{2}a^2\\theta=\\dfrac{1}{2}c^2\\theta$이므로 $a^2+b^2=c^2$이다. 즉 $\\triangle ABC$는 $\\angle C=90^\\circ$인 직각삼각형이다.\n조건 (나)에서 $\\dfrac{1}{2}ab=24 \\implies ab=48$이다.\n자연수 직각삼각형 $(a,b,c)$ 중 $ab=48$을 만족하는 쌍은 $\\{a,b\\}=\\{6,8\\}$, $c=10$뿐이다.\n조건 (다)에서 $(a+b+c)\\theta = (6+8+10)\\theta = 24\\theta = 8\\pi \\implies \\theta = \\dfrac{\\pi}{3}$이다.\n따라서 부채꼴 $S_3$의 넓이는 $\\dfrac{1}{2}c^2\\theta=\\dfrac{1}{2}\\times 10^2\\times\\dfrac{\\pi}{3}=\\dfrac{50}{3}\\pi$이므로 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각형 세 변을 반지름으로 하는 세 부채꼴의 조건 해석 문항으로 발문에 도형이 없다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "피타고라스 정리와 자연수 직각삼각형 쌍 판별로 풀이가 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부채꼴 넓이·호의 길이와 자연수 피타고라스 삼각형을 결합한 중상 난이도 문항이다.",
    "level": "중상",
    "primaryMethod": "부채꼴 넓이 합 조건에서 $a^2+b^2=c^2$을 도출하고 넓이 $24$인 자연수 직각삼각형 $(6,8,10)$을 찾아 $\\theta$를 구한다.",
    "decisiveStep": "$ab=48$인 자연수 피타고라스 쌍이 $(6,8,10)$으로 유일함을 확인한다.",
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
      "format": "조건 해석형",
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
            "term": "피타고라스정리",
            "src": "solution",
            "quote": "a^2+b^2=c^2"
          }
        ],
        "given": [
          {
            "term": "부채꼴",
            "src": "stem",
            "quote": "세 부채꼴 S_1, S_2, S_3"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "세 변의 길이가 모두 자연수"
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
    "category": "지수",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "자연수 $n$에 대하여 원 $x^2+y^2=16^{\\frac{1}{n}}$ 위의 점 $P(x_1,y_1)$에서의 접선이 $x$축, $y$축과 만나는 점을 각각 $Q,R$이라 하자. 삼각형 $OQR$의 넓이를 $S_n$이라 할 때, $S_n$은 다음 조건을 만족한다.\n<조건>\n(가) $x_1 y_1 = 2^{3-2n}$이다.\n(나) $S_n$은 $n=k$일 때 최솟값 $m$을 갖는다.\n이때 자연수 $k$와 상수 $m$에 대하여 $k+m$의 값은? (단, $O$는 원점이다.)",
    "choices": [
      "$16$",
      "$18$",
      "$20$",
      "$22$",
      "$24$"
    ],
    "answer": "②",
    "solution": "점 $P(x_1,y_1)$에서의 접선의 방정식은 $x_1 x + y_1 y = 16^{\\frac{1}{n}} = 2^{\\frac{4}{n}}$이다.\n$x$절편은 $Q\\left(\\dfrac{2^{\\frac{4}{n}}}{x_1},0\\right)$, $y$절편은 $R\\left(0,\\dfrac{2^{\\frac{4}{n}}}{y_1}\\right)$이므로 삼각형 $OQR$의 넓이 $S_n$은\n$\\begin{aligned}S_n &= \\frac{1}{2}\\cdot\\left|\\frac{2^{\\frac{4}{n}}}{x_1}\\right|\\cdot\\left|\\frac{2^{\\frac{4}{n}}}{y_1}\\right| = \\frac{2^{\\frac{8}{n}-1}}{|x_1 y_1|} = \\frac{2^{\\frac{8}{n}-1}}{2^{3-2n}} = 2^{2n+\\frac{8}{n}-4}\\end{aligned}$\n산술·기하 평균의 관계에 의하여 $2n+\\dfrac{8}{n}\\ge 2\\sqrt{2n\\cdot\\dfrac{8}{n}}=8$ (등호는 $2n=\\dfrac{8}{n}$, 즉 $n=2$일 때 성립)이다.\n따라서 $n=k=2$일 때 최솟값 $m=2^{8-4}=16$을 가지므로 $k+m=2+16=18$이다. 즉, ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원의 접선 절편 삼각형 넓이의 최솟값 문항으로 발문에 도형이 없다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "접선 절편 식과 산술·기하 평균 부등식으로 풀이가 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원의 접선 삼각형 넓이를 지수식으로 정리해 산술·기하 평균을 적용하는 중상 난이도 문항이다.",
    "level": "중상",
    "primaryMethod": "접선 절편으로 넓이 $S_n=2^{2n+\\frac{8}{n}-4}$를 구한 뒤 산술·기하 평균으로 최소가 되는 $n$을 구한다.",
    "decisiveStep": "지수 $2n+\\frac{8}{n}-4$에서 $2n=\\frac{8}{n}$일 때 $n=2$가 자연수임을 확인한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수법칙",
      "l4": "산술·기하 평균과의 결합"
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
      "format": "최솟값 조건 구하기",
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
            "term": "산술기하평균",
            "src": "solution",
            "quote": "2n+\\frac{8}{n}\\ge 8"
          }
        ],
        "given": [
          {
            "term": "접선의방정식",
            "src": "solution",
            "quote": "x_1 x+y_1 y=16^{\\frac{1}{n}}"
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
    "content": "세 양수 $a,b,c$에 대하여 좌표평면 위의 세 점 $A(1,\\log_3 a)$, $B(4,\\log_3 b)$, $C(5,\\log_3 c)$가 원점 $O$를 지나는 한 직선 위에 있다. $b-a=78$일 때, $1$보다 큰 두 실수 $p,q$가 다음을 만족시킨다.\n$$\\log_p a + \\log_q b = \\log_3\\left(\\frac{c}{27}\\right)$$\n이때 $\\log_3(pq)$의 최솟값은?",
    "choices": [
      "$3$",
      "$\\dfrac{7}{2}$",
      "$4$",
      "$\\dfrac{9}{2}$",
      "$5$"
    ],
    "answer": "④",
    "solution": "세 점 $A,B,C$가 원점을 지나는 한 직선 위에 있으므로 기울기가 같다.\n$\\begin{aligned}\\frac{\\log_3 a}{1} &= \\frac{\\log_3 b}{4} = \\frac{\\log_3 c}{5} \\implies b = a^4,\\; c = a^5\\end{aligned}$\n$b-a=a^4-a=78$이고 $a>0$이므로 $a=3$, $b=81$, $c=243$이다.\n($f(a)=a^4-a$는 $a\\ge 1$에서 순증가하고 $0<a<1$에서 음수이므로 $a=3$이 유일하다.)\n주어진 로그 등식에 대입하면\n$\\begin{aligned}\\log_p 3 + \\log_q 81 &= \\log_3\\frac{243}{27} = \\log_3 9 = 2 \\\\\\frac{1}{\\log_3 p} + \\frac{4}{\\log_3 q} &= 2\\end{aligned}$\n$u=\\log_3 p>0$, $v=\\log_3 q>0$이라 하면 $\\dfrac{1}{u}+\\dfrac{4}{v}=2$이므로\n$\\begin{aligned}\\log_3(pq) &= u + v = \\frac{1}{2}(u+v)\\left(\\frac{1}{u}+\\frac{4}{v}\\right) \\\\&= \\frac{1}{2}\\left(5 + \\frac{v}{u} + \\frac{4u}{v}\\right) \\ge \\frac{1}{2}\\left(5 + 2\\sqrt{\\frac{v}{u}\\cdot\\frac{4u}{v}}\\right) = \\frac{9}{2}\\end{aligned}$\n(등호는 $v=2u$, 즉 $u=\\frac{3}{2}, v=3$일 때 성립) 따라서 최솟값은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "세 점의 일직선 조건과 로그 부등식 최솟값 문항으로 도형이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "기울기 비례식과 코시·슈바르츠(산술·기하) 부등식으로 풀이가 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일직선 조건에서 거듭제곱 관계를 도출하고 역수 합 산술·기하 평균을 적용하는 중상 난이도 문항이다.",
    "level": "중상",
    "primaryMethod": "원점 일직선 조건에서 $b=a^4, c=a^5$를 얻어 $a=3$을 구하고 산술·기하 평균으로 $\\log_3(pq)$의 최솟값을 구한다.",
    "decisiveStep": "$\\frac{1}{u}+\\frac{4}{v}=2$에서 $(u+v)\\left(\\frac{1}{u}+\\frac{4}{v}\\right)$를 전개한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "산술·기하 평균과의 결합"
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
            "quote": "\\log_3(pq)의 최솟값은?"
          }
        ],
        "method": [
          {
            "term": "산술기하평균",
            "src": "solution",
            "quote": "5+2\\sqrt{\\frac{v}{u}\\cdot\\frac{4u}{v}}"
          }
        ],
        "given": [
          {
            "term": "로그",
            "src": "stem",
            "quote": "\\log_p a+\\log_q b=\\log_3\\left(\\frac{c}{27}\\right)"
          }
        ],
        "condition": [
          {
            "term": "기울기",
            "src": "stem",
            "quote": "원점 O를 지나는 한 직선 위에 있다"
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
    "content": "자연수 $n$에 대하여 함수 $y=f_n(x)$를 다음과 같이 정의한다.\n$$f_n(x)=-2|x-6|+2n+1 \\quad (6-n\\le x\\le 6+n)$$\n네 개의 함수 $y=f_1(x)$, $y=f_2(x)$, $y=f_3(x)$, $y=f_4(x)$의 그래프에 대하여 함수 $g(x)=\\log_3(x-3)+4$의 그래프와 만나는 점의 개수를 $a$, 함수 $h(x)=\\log_{\\frac{1}{2}}(x-4)+1$과 만나는 점의 개수를 $b$라고 하자. 이때 $a+b$의 값은?",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "⑤",
    "solution": "$f_n$은 $x=6$까지 기울기 $2$, 이후 기울기 $-2$이고, 양 끝에서 $1$이다.\n\n$g$와의 교점부터 센다. $n=1$이면 $f_1\\le3<g(5)$로 교점이 없다. $n=2$이면 $[4,6]$에서 $f_2-g$가 엄격히 증가해 $x=6$에서만 $0$이고 오른쪽에서는 엄격히 감소한다. 따라서 한 개이다.\n\n$n=3$일 때 $3<x\\le6$에서 $u=x-3$으로 쓰면 $f_3-g=2u-3-\\log_3u$이다. 이 차는 엄격히 볼록이고 $u\\to0^+$에서 양의 무한대, $u=1$에서 음수, $u=3$에서 양수이므로 왼쪽에 두 교점이 있다. 오른쪽에서는 $f_3-g$가 엄격히 감소하며 부호가 바뀌어 한 개가 더 있다.\n\n$n=4$일 때 $3<x\\le6$의 차는 $2u-1-\\log_3u$이다. $0<u\\le1/3$이면 $-\\log_3u\\ge1$이므로 양수이고, $1/3<u\\le1/2$이면 $2u-1>-1/3$, $-\\log_3u\\ge\\log_3 2>1/3$이므로 역시 양수이다. $u\\ge1/2$에서는 차의 도함수 $2-1/(u\\ln3)>0$이므로 여전히 양수이다. 오른쪽은 엄격히 감소하며 부호가 바뀌어 한 개만 있다. 따라서 $a=0+1+3+1=5$이다.\n\n$h$는 $x>4$에서 감소한다. $n=1$은 $x=5$에서 한 번 만나고 그 이후 왼쪽 가지에서는 $f_1$이 증가하며 $h$가 감소한다. $n=2,3,4$에서는 $x\\to4^+$에서 $h>f_n$, $x=5$에서 $h<f_n$이므로 왼쪽 가지마다 한 번 만난다. $x\\ge6$에서는 $h(x)\\le0<1\\le f_n(x)$이므로 더 만나지 않는다. 따라서 $b=4$, $a+b=9$이고 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "꺾은선 함수와 로그함수의 교점 개수를 함숫값 비교로 세는 문항으로 발문에 도형이 없다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "주요 정수점에서의 대소 비교로 교점 개수가 엄밀히 결정된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "4개의 구간 제한 절댓값 함수와 두 로그함수의 교점 개수를 경계점 대소 비교로 모두 세야 하는 고난이도 문항이다.",
    "level": "상",
    "primaryMethod": "$f_n(x)$의 꼭짓점과 양 끝점에서의 함숫값을 $g(x), h(x)$와 비교하여 $n=1,2,3,4$별 교점 개수를 센다.",
    "decisiveStep": "$n=2$에서 $g(6)=f_2(6)=5$, $n=1$에서 $h(5)=f_1(5)=1$로 접점·끝점 교점을 정확히 판별한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 그래프",
      "l4": "절댓값 그래프와의 교점 개수"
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
            "term": "합",
            "src": "stem",
            "quote": "a+b의 값은?"
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "a=0+1+2+2=5"
          }
        ],
        "given": [
          {
            "term": "로그함수",
            "src": "stem",
            "quote": "g(x)=\\log_3(x-3)+4"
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
    "hold": "",
    "solutionImage": "assets/images/26_순천고_1학기_중간_고2_대수_유사5/q20-solution.svg",
    "solutionImageAlt": "위 패널은 g, 아래 패널은 h의 개형이다. 점근선 바로 옆의 교점은 이 축척에서 구별하기 어렵다. 해설로 확인한 g 교점 수는 0,1,3,1개이며 h는 각각 한 개다.",
    "solutionImageCaption": "네 절댓값 그래프에 두 로그함수를 겹쳐 개형을 비교한다. 점근선 바로 옆 교점 수는 해설의 부호로 확인한다."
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
    "content": "[서답형 1] 세 양수 $a,b,c$에 대하여 $a^3=5$, $b^4=7$, $c^6=13$이라고 하자. 이때 $(abc)^n$이 자연수가 되도록 하는 자연수 $n$의 최솟값을 구하는 과정을 풀이 과정과 함께 서술하시오.",
    "choices": [],
    "answer": "12",
    "solution": "$a,b,c$가 양수이므로 $a=5^{\\frac{1}{3}}$, $b=7^{\\frac{1}{4}}$, $c=13^{\\frac{1}{6}}$이다.\n$\\begin{aligned}(abc)^n &= 5^{\\frac{n}{3}}\\times 7^{\\frac{n}{4}}\\times 13^{\\frac{n}{6}}\\end{aligned}$\n$5, 7, 13$은 서로 다른 소수이므로 $(abc)^n$이 자연수가 되려면 지수 $\\dfrac{n}{3}$, $\\dfrac{n}{4}$, $\\dfrac{n}{6}$이 모두 자연수이어야 한다.\n따라서 $n$은 $3, 4, 6$의 공배수이므로 최솟값은 $\\text{lcm}(3, 4, 6)=12$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "유리수 지수의 자연수 조건 문항으로 도형이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "최소공배수 계산으로 풀이가 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 유리수 지수를 자연수로 만드는 최소공배수를 구하는 기본 서술형 문항이다.",
    "level": "하",
    "primaryMethod": "$a,b,c$를 유리수 지수로 나타낸 뒤 $(abc)^n$의 각 지수가 자연수가 되는 최소공배수를 구한다.",
    "decisiveStep": "$\\text{lcm}(3,4,6)=12$를 구한다.",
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
      "format": "최솟값 구하기",
      "slots": {
        "goal": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "자연수 n의 최솟값"
          }
        ],
        "method": [
          {
            "term": "최소공배수",
            "src": "solution",
            "quote": "\\text{lcm}(3,4,6)=12"
          }
        ],
        "given": [
          {
            "term": "지수",
            "src": "solution",
            "quote": "5^{\\frac{n}{3}}\\times 7^{\\frac{n}{4}}\\times 13^{\\frac{n}{6}}"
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
    "content": "[서답형 2] 정의역이 $\\{x\\mid -2\\le x\\le 3\\}$인 함수 $y=\\log_a(-x^2+2x+24)$가 최댓값 $-2$를 가진다고 하자. 이때 상수 $a$의 값을 구하는 과정을 풀이 과정과 함께 서술하시오. (단, $a>0$, $a\\ne 1$이다.)",
    "choices": [],
    "answer": "$\\dfrac{1}{4}$",
    "solution": "$t=-x^2+2x+24=-(x-1)^2+25$라 하자.\n$-2\\le x\\le 3$에서 $t$는 $x=1$일 때 최댓값 $25$, $x=-2$일 때 최솟값 $16$을 가진다. 즉, $16\\le t\\le 25$이다.\n$a>1$이면 $y=\\log_a t$의 최댓값은 $\\log_a 25>0$이므로 최댓값이 $-2$가 될 수 없다.\n따라서 $0<a<1$이고, $y=\\log_a t$는 $t=16$일 때 최댓값 $\\log_a 16=-2$를 갖는다.\n$\\begin{aligned}a^{-2} &= 16 \\implies a = \\frac{1}{4} \\quad (0<a<1)\\end{aligned}$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "합성 로그함수의 최대·최소 문항으로 도형이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "진수 이차함수의 최솟값 $16$과 $0<a<1$ 판별로 풀이가 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "진수 이차식의 범위와 음수 최댓값 조건으로 밑의 범위 $0<a<1$을 결정하는 중 난이도 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "진수 이차식의 범위 $16\\le t\\le 25$를 구하고 최댓값이 음수 $-2$이므로 $0<a<1$임을 밝혀 $a$를 구한다.",
    "decisiveStep": "최댓값이 $-2<0$이므로 $a>1$이 불가능함을 보이고 $\\log_a 16=-2$를 푼다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 최대·최소",
      "l4": "합성함수와 밑의 범위"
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
            "quote": "상수 a의 값을 구하는 과정"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "-(x-1)^2+25"
          }
        ],
        "given": [
          {
            "term": "로그함수",
            "src": "stem",
            "quote": "y=\\log_a(-x^2+2x+24)"
          }
        ],
        "condition": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "최댓값 -2를 가진다"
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
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "대수",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-CORE",
    "conceptClusterKey": "H22-A-01-CORE",
    "category": "지수",
    "tags": [
      "H22-A-01",
      "H22-A-01-CORE",
      "H22-A-01-CORE"
    ],
    "content": "[서답형 3] $2<n\\le12$인 자연수 $n$에 대하여 $n^2-13n+40$의 $n$제곱근 중 실수인 것의 개수를 $f(n)$이라 할 때, $2<n\\le11$인 자연수 중 $f(n)<f(n+1)$을 만족하는 $n$의 값의 합을 구하는 과정을 풀이 과정과 함께 서술하시오.",
    "choices": [],
    "answer": "29",
    "solution": "$A(n)=n^2-13n+40=(n-5)(n-8)$이라 두고 $3\\le n\\le 12$에서 $f(n)$의 값을 구하면 다음과 같다.\n$\\begin{aligned}n=3 &: \\; A(3)=10>0,\\; n\\text{ 홀수} \\implies f(3)=1 \\\\n=4 &: \\; A(4)=4>0,\\; n\\text{ 짝수} \\implies f(4)=2 \\\\n=5 &: \\; A(5)=0,\\; n\\text{ 홀수} \\implies f(5)=1 \\\\n=6 &: \\; A(6)=-2<0,\\; n\\text{ 짝수} \\implies f(6)=0 \\\\n=7 &: \\; A(7)=-2<0,\\; n\\text{ 홀수} \\implies f(7)=1 \\\\n=8 &: \\; A(8)=0,\\; n\\text{ 짝수} \\implies f(8)=1 \\\\n=9 &: \\; A(9)=4>0,\\; n\\text{ 홀수} \\implies f(9)=1 \\\\n=10 &: \\; A(10)=10>0,\\; n\\text{ 짝수} \\implies f(10)=2 \\\\n=11 &: \\; A(11)=18>0,\\; n\\text{ 홀수} \\implies f(11)=1 \\\\n=12 &: \\; A(12)=28>0,\\; n\\text{ 짝수} \\implies f(12)=2\\end{aligned}$\n따라서 $f(n)<f(n+1)$을 만족하는 $n$은 $3, 6, 9, 11$이므로 그 합은 $3+6+9+11=29$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "실수인 거듭제곱근의 개수 비교 문항으로 도형이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "이차식의 부호와 홀짝 표 작성으로 풀이가 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실수인 거듭제곱근의 개수를 연속한 자연수에서 비교하는 중 난이도 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$n=3$부터 $12$까지 $(n-5)(n-8)$의 부호와 $n$의 홀짝으로 $f(n)$을 구해 $f(n)<f(n+1)$인 $n$을 합한다.",
    "decisiveStep": "음수의 짝수제곱근 $f(6)=0$, $0$의 제곱근 $f(8)=1$, 양수의 짝수제곱근 $2$개를 정확히 구분한다.",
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
            "quote": "n의 값의 합"
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "f(3)=1, f(4)=2"
          }
        ],
        "given": [
          {
            "term": "거듭제곱근",
            "src": "stem",
            "quote": "n^2-13n+40의 n제곱근"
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
    "content": "[서답형 4] $10$ 이하의 두 자연수 $a,b$에 대하여 함수 $f(x)$를 $f(x)=\\left|\\left(\\dfrac{1}{2}\\right)^x-a\\right|+b$라 하자. $x$에 대한 방정식 $f(x)+\\dfrac{18}{f(x)}=9$가 서로 다른 세 실근을 갖도록 하는 모든 순서쌍 $(a,b)$의 개수를 구하는 과정을 풀이 과정과 함께 서술하시오. (단, $x$는 실수, '$|\\ |$'은 절댓값 기호이다.)",
    "choices": [],
    "answer": "13",
    "solution": "$t=f(x)>0$이라 두면 $t+\\dfrac{18}{t}=9 \\implies t^2-9t+18=0 \\implies t=3$ 또는 $t=6$이다.\n한편 $y=f(x)=\\left|\\left(\\dfrac{1}{2}\\right)^x-a\\right|+b$의 그래프는 $x=-\\log_2 a$에서 최솟값 $b$를 갖고, $x\\to\\infty$일 때 점근선 $y=a+b$에 가까워지며, $x\\to -\\infty$일 때 한없이 커진다.\n따라서 방정식 $f(x)=c$의 실근의 개수는 $c<b$일 때 $0$개, $c=b$일 때 $1$개, $b<c<a+b$일 때 $2$개, $c\\ge a+b$일 때 $1$개이다.\n$f(x)=3$과 $f(x)=6$의 실근의 합이 $3$개가 되려면 한 방정식이 $1$개, 다른 방정식이 $2$개의 실근을 가져야 한다.\n$\\begin{aligned}\\text{(i) } &f(x)=3\\text{이 } 1\\text{개, } f(x)=6\\text{이 } 2\\text{개}: \\\\&\\quad b=3\\text{이고 } 3<6<a+3 \\implies a>3 \\implies a\\in\\{4,5,6,7,8,9,10\\} \\quad (7\\text{개}) \\\\\\text{(ii) } &f(x)=3\\text{이 } 2\\text{개, } f(x)=6\\text{이 } 1\\text{개}: \\\\&\\quad b<3<a+b\\text{이고 } 6\\ge a+b \\quad (b\\in\\{1,2\\}) \\\\&\\quad b=1\\text{일 때 } 2<a\\le 5 \\implies a\\in\\{3,4,5\\} \\quad (3\\text{개}) \\\\&\\quad b=2\\text{일 때 } 1<a\\le 4 \\implies a\\in\\{2,3,4\\} \\quad (3\\text{개})\\end{aligned}$\n따라서 모든 순서쌍 $(a,b)$의 개수는 $7+3+3=13$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "절댓값 지수함수의 방정식 실근 개수 조건 문항으로 발문에 도형이 없다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "치역·점근선 $y=a+b$에 따른 실근 개수 분류로 풀이가 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값 지수함수의 점근선과 최솟값에 따른 실근 개수를 조합하여 순서쌍을 세는 중상 난이도 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "$f(x)=3, 6$으로 분해한 뒤 최솟값 $b$와 점근선 $a+b$의 위치에 따른 실근 개수($1+2=3$)를 만족하는 $(a,b)$를 센다.",
    "decisiveStep": "$b<c<a+b$일 때 $2$개, $c=b$ 또는 $c\\ge a+b$일 때 $1$개의 실근을 가짐을 정확히 분류한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 그래프",
      "l4": "절댓값 그래프와 실근의 개수"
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
            "term": "경우분류",
            "src": "solution",
            "quote": "f(x)=3\\text{이 } 1\\text{개, } f(x)=6\\text{이 } 2\\text{개}"
          }
        ],
        "given": [
          {
            "term": "지수함수",
            "src": "stem",
            "quote": "f(x)=\\left|\\left(\\frac{1}{2}\\right)^x-a\\right|+b"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "10 이하의 두 자연수 a,b"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/26_순천고_1학기_중간_고2_대수_유사5/q24-solution.svg",
    "solutionImageAlt": "가로축은 양수 u=(1/2)^x이다. 위는 a=4,b=3으로 높이 3에서 한 번, 6에서 두 번 만난다. 아래는 a=5,b=1로 높이 3에서 두 번 만나고, 높이 6에서는 u=0은 제외되고 오른쪽 u=10에서만 만난다.",
    "solutionImageCaption": "치환한 변수의 값이 양수일 때 높이 3, 6과 만나는 점을 두 사례에서 비교한다."
  }
];
