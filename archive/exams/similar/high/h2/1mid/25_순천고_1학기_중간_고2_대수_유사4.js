/* 25_순천고_1학기_중간_고2_대수_유사3 */
window.examTitle = "25_순천고_1학기_중간_고2_대수_유사4";
window.examDisplayTitle = "25_순천고_1학기_중간_고2_대수_유사4";
window.examMeta = {
  "stem": "25_순천고_1학기_중간_고2_대수_유사4",
  "sourceArchiveFile": "original/high/h2/1mid/25_순천고_1학기_중간_고2_대수.js",
  "examFolder": "1mid",
  "grade": "고2",
  "subject": "대수",
  "curriculum": "2022",
  "questionCount": 24,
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
    "score": 3.2,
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
    "content": "다음 중 옳은 것은?",
    "choices": [
      "$16^{\\frac{1}{2}} = \\sqrt{4}$",
      "$6^{\\frac{2}{3}} = \\sqrt[3]{36}$",
      "$5^{-1} = -\\dfrac{1}{5}$",
      "$25^{-\\frac{3}{2}} = 125$",
      "$(-2)^{-6} = -\\dfrac{1}{64}$"
    ],
    "answer": "②",
    "solution": "$$\\begin{aligned}\n\\text{① } & 16^{\\frac{1}{2}} = \\sqrt{16} = 4 \\neq \\sqrt{4} \\text{ (거짓)} \\\\\n\\text{② } & 6^{\\frac{2}{3}} = \\sqrt[3]{6^2} = \\sqrt[3]{36} \\text{ (참)} \\\\\n\\text{③ } & 5^{-1} = \\frac{1}{5} \\neq -\\frac{1}{5} \\text{ (거짓)} \\\\\n\\text{④ } & 25^{-\\frac{3}{2}} = (5^2)^{-\\frac{3}{2}} = 5^{-3} = \\frac{1}{125} \\neq 125 \\text{ (거짓)} \\\\\n\\text{⑤ } & (-2)^{-6} = \\frac{1}{(-2)^6} = \\frac{1}{64} \\neq -\\frac{1}{64} \\text{ (거짓)}\n\\end{aligned}$$\n따라서 옳은 것은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "유리수 지수와 음의 정수 지수의 정의를 판별하는 순수 수식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "각 선지의 지수 계산만으로 참·거짓이 판별되는 순수 계산 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음의 정수 지수와 유리수 지수의 기본 정의를 확인하는 1단계 판별 문항이다.",
    "level": "하",
    "primaryMethod": "음의 지수와 유리수 지수의 정의를 다섯 선지에 적용해 참인 등식 $6^{2/3}=\\sqrt[3]{36}$을 찾는다.",
    "decisiveStep": "$6^{\\frac{2}{3}}=\\sqrt[3]{6^2}=\\sqrt[3]{36}$만 정의와 일치함을 확인하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수의 확장",
      "l4": "유리수 지수"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-069은 ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "판별형",
      "slots": {
        "given": [
          {
            "term": "지수",
            "src": "stem",
            "quote": "6^{\\frac{2}{3}}=\\sqrt[3]{36}"
          }
        ],
        "goal": [
          {
            "term": "성질",
            "src": "stem",
            "quote": "옳은 것은?"
          }
        ],
        "method": [
          {
            "term": "지수법칙",
            "src": "solution",
            "quote": "\\sqrt[3]{6^2}=\\sqrt[3]{36}"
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
    "content": "$\\log_9 27 + \\log_9 243$의 값은?",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$5$",
      "$4$"
    ],
    "answer": "⑤",
    "solution": "로그의 성질에 의하여\n$$\\begin{aligned}\n\\log_9 27 + \\log_9 243 &= \\log_9(27 \\times 243) \\\\\n&= \\log_9(3^3 \\times 3^5) \\\\\n&= \\log_9 3^8 = \\log_9 9^4 = 4\n\\end{aligned}$$\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "밑이 같은 두 로그의 합을 계산하는 순수 수식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "로그의 덧셈 성질과 거듭제곱 정리만으로 완결되는 순수 계산 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑이 같은 로그의 덧셈 성질을 한 번 적용하는 1단계 계산 문항이다.",
    "level": "하",
    "primaryMethod": "밑이 $9$로 같은 두 로그의 합을 진수의 곱 $\\log_9(3^3\\times 3^5)=\\log_9 9^4$로 합쳐 계산한다.",
    "decisiveStep": "$27\\times 243 = 3^8 = 9^4$임을 확인해 $4$를 구하는 단계",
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
            "term": "로그",
            "src": "stem",
            "quote": "\\log_9 27 + \\log_9 243"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "값은?"
          }
        ],
        "method": [
          {
            "term": "로그",
            "src": "solution",
            "quote": "\\log_9(27\\times 243)"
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
    "content": "아래 상용로그표에서 $\\log 2200$의 값은?\n\n\n| 수 | 0 | 1 | 2 | 3 |\n| :-: | :-: | :-: | :-: | :-: |\n| 2.0 | 0.3010 | 0.3032 | 0.3054 | 0.3075 |\n| 2.1 | 0.3222 | 0.3243 | 0.3263 | 0.3284 |\n| 2.2 | 0.3424 | 0.3444 | 0.3464 | 0.3483 |\n| 2.3 | 0.3617 | 0.3636 | 0.3655 | 0.3674 |\n| 2.4 | 0.3802 | 0.3820 | 0.3838 | 0.3856 |",
    "choices": [
      "$2.3424$",
      "$3.3424$",
      "$0.3424$",
      "$3.3222$",
      "$1.3424$"
    ],
    "answer": "②",
    "solution": "상용로그표에서 $\\log 2.20 = 0.3424$이므로\n$$\\begin{aligned}\n\\log 2200 &= \\log(2.20 \\times 10^3) \\\\\n&= 3 + \\log 2.20 \\\\\n&= 3 + 0.3424 = 3.3424\n\\end{aligned}$$\n따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "상용로그표를 읽어 상용로그 값을 구하는 표 기반 문항이므로 도형 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "표에서 소수 부분을 읽고 $10^3$의 지수 $3$을 더하는 순수 계산 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상용로그표에서 $\\log 2.20$을 읽고 자릿수에 맞는 정수 부분을 더하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "표에서 $\\log 2.20=0.3424$를 읽고 $2200=2.20\\times 10^3$을 이용해 정수 부분 $3$을 더한다.",
    "decisiveStep": "$\\log(2.20\\times 10^3)=3+0.3424=3.3424$를 계산하는 단계",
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
            "quote": "\\log 2200"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "값은?"
          }
        ],
        "method": [
          {
            "term": "상용로그",
            "src": "solution",
            "quote": "3 + \\log 2.20"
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
    "content": "다음 각을 나타내는 동경이 속하는 사분면이 나머지 넷과 다른 하나는?",
    "choices": [
      "$\\dfrac{2}{3}\\pi$",
      "$420^\\circ$",
      "$-\\dfrac{7}{4}\\pi$",
      "$\\dfrac{13}{6}\\pi$",
      "$-675^\\circ$"
    ],
    "answer": "①",
    "solution": "각 각의 일반각을 구해 속하는 사분면을 판정하면 다음과 같다.\n$$\\begin{aligned}\n\\text{① } & \\frac{2}{3}\\pi = 120^\\circ \\;(\\text{제2사분면}) \\\\\n\\text{② } & 420^\\circ = 360^\\circ \\times 1 + 60^\\circ \\;(\\text{제1사분면}) \\\\\n\\text{③ } & -\\frac{7}{4}\\pi = 2\\pi \\times (-1) + \\frac{\\pi}{4} \\;(\\text{제1사분면}) \\\\\n\\text{④ } & \\frac{13}{6}\\pi = 2\\pi \\times 1 + \\frac{\\pi}{6} \\;(\\text{제1사분면}) \\\\\n\\text{⑤ } & -675^\\circ = 360^\\circ \\times (-2) + 45^\\circ \\;(\\text{제1사분면})\n\\end{aligned}$$\n따라서 동경이 속하는 사분면이 다른 하나는 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다섯 각의 동경이 속한 사분면을 판별하는 순수 수식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$360^\\circ n + \\alpha$ 또는 $2n\\pi + \\theta$ 꼴로 고쳐 사분면을 판정하는 순수 계산 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "육십분법과 호도법 각을 일반각으로 고쳐 동경의 사분면을 구별하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "다섯 각을 $2n\\pi+\\theta$ ($0\\le\\theta<2\\pi$) 형태로 환산하여 제2사분면에 속하는 $\\frac{2}{3}\\pi$를 찾는다.",
    "decisiveStep": "②~⑤가 모두 제1사분면이고 ① $\\frac{2}{3}\\pi$만 제2사분면임을 확인하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "일반각과 호도법",
      "l4": "일반각"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-095은 ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "판별형",
      "slots": {
        "given": [
          {
            "term": "일반각",
            "src": "stem",
            "quote": "\\frac{2}{3}\\pi, 420^\\circ, -\\frac{7}{4}\\pi"
          }
        ],
        "goal": [
          {
            "term": "사분면",
            "src": "stem",
            "quote": "속하는 사분면이 나머지 넷과 다른 하나"
          }
        ],
        "method": [
          {
            "term": "일반각",
            "src": "solution",
            "quote": "360^\\circ\\times 1 + 60^\\circ"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/25_순천고_1학기_중간_고2_대수_유사4/q04-solution.svg",
    "solutionImageCaption": "120°의 동경만 제2사분면에 있고, 30°, 45°, 60°의 동경은 제1사분면에 있다."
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
    "content": "함수 $y=2^{x-a}+b$의 그래프가 점 $(0,4)$를 지나고 직선 $y=-4$를 점근선으로 가질 때, $ab$의 값은? (단, $a,b$는 상수이다.)",
    "choices": [
      "$-12$",
      "$-6$",
      "$6$",
      "$12$",
      "$16$"
    ],
    "answer": "④",
    "solution": "함수 $y = 2^{x-a} + b$의 그래프의 점근선은 직선 $y = b$이다.\n그림에서 점근선이 직선 $y = -4$이므로 $b = -4$이다.\n또한 그래프가 점 $(0,\\ 4)$를 지나므로 식에 대입하면\n$$\\begin{aligned}\n4 &= 2^{0-a} - 4 \\\\\n2^{-a} &= 8 = 2^3 \\\\\n-a &= 3 \\implies a = -3\n\\end{aligned}$$\n따라서 $ab = (-3) \\times (-4) = 12$이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "지수함수 y=2^{x-a}+b 그래프, 점근선(점선), y절편 눈금 라벨 지원",
      "spec": "좌표평면 위에 점근선 y=-4(수평 점선)를 갖고 점 (0, 4)를 지나며 증가하는 지수함수 y=2^{x+3}-4의 그래프를 그린다. y축 위에 y절편 4와 점근선 위치 -4를 표기한다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "그림에서 읽은 점근선 $y=-4$와 점 $(0, 4)$를 식에 대입해 푸는 계산 풀이이므로 추가 도형이 불필요하다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수함수 그래프에서 점근선과 $y$절편 두 정보를 읽어 평행이동 미지수를 구하는 문항이다.",
    "level": "하",
    "primaryMethod": "그래프의 점근선 $y=-4$에서 $b=-4$를 읽고 $y$절편 $(0, 4)$를 대입해 $a=-3$을 구한다.",
    "decisiveStep": "$2^{-a}-4=4$에서 $2^{-a}=2^3$, 즉 $a=-3$을 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 그래프",
      "l4": "평행이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-080은 ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "given": [
          {
            "term": "지수함수",
            "src": "stem",
            "quote": "y = 2^{x-a} + b"
          },
          {
            "term": "점근선",
            "src": "solution",
            "quote": "y = -4"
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
            "term": "평행이동",
            "src": "solution",
            "quote": "4 = 2^{0-a} - 4"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/25_순천고_1학기_중간_고2_대수_유사4/q05-solution.svg",
    "solutionImageCaption": "높이 −4의 점근선과 주어진 점 (0,4)의 간격 8을 보여 준다."
  },
  {
    "id": 6,
    "sourceQid": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "questionType": "객관식",
    "score": 3.6,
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
    "content": "$\\log_{x+2}(-x^2 + 5x + 36)$의 값이 존재하기 위한 모든 정수 $x$의 값의 합은?",
    "choices": [
      "$34$",
      "$35$",
      "$36$",
      "$37$",
      "$45$"
    ],
    "answer": "③",
    "solution": "로그의 값이 존재하려면 밑 조건과 진수 조건을 모두 만족해야 한다.\n1) 밑 조건: $x + 2 > 0$이고 $x + 2 \\neq 1$이므로\n$$x > -2 \\quad\\text{이고}\\quad x \\neq -1$$\n2) 진수 조건: $-x^2 + 5x + 36 > 0$이므로\n$$x^2 - 5x - 36 < 0 \\implies (x - 9)(x + 4) < 0 \\implies -4 < x < 9$$\n1), 2)를 모두 만족하는 정수 $x$는 $0,\\ 1,\\ 2,\\ 3,\\ 4,\\ 5,\\ 6,\\ 7,\\ 8$이므로 그 합은\n$$0 + 1 + 2 + 3 + 4 + 5 + 6 + 7 + 8 = 36$$\n따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그의 밑 조건과 진수 조건을 만족하는 정수의 합을 구하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "일차부등식과 이차부등식의 공통 정수해를 나열해 더하는 순수 대수 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그의 밑 조건($\\neq 1$ 포함)과 이차부등식 진수 조건을 동시에 만족하는 정수를 세어 합하는 문항이다.",
    "level": "중",
    "primaryMethod": "밑 조건 $x>-2, x\\neq -1$과 진수 조건 $-4<x<9$의 공통 정수 $0,1,\\dots,8$을 모두 더한다.",
    "decisiveStep": "밑 $x+2\\neq 1$ 조건으로 $x=-1$을 제외하고 $0$부터 $8$까지의 합 $36$을 구하는 단계",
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
      "format": "합",
      "slots": {
        "given": [
          {
            "term": "로그",
            "src": "stem",
            "quote": "\\log_{x+2}(-x^2 + 5x + 36)"
          }
        ],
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
            "quote": "x > -2, x \\neq -1, -4 < x < 9"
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
    "solutionImage": "assets/images/25_순천고_1학기_중간_고2_대수_유사4/q06-solution.svg",
    "solutionImageCaption": "밑의 1을 빼는 조건과 진수 양수 조건을 한 수직선에서 겹친다."
  },
  {
    "id": 7,
    "sourceQid": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "questionType": "객관식",
    "score": 3.7,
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
    "content": "부등식 $\\log_{\\frac{1}{2}}(-x + 4) > 1$의 해는?",
    "choices": [
      "$x > \\dfrac{7}{2}$",
      "$x < 4$",
      "$-\\dfrac{7}{2} < x < 4$",
      "$\\dfrac{7}{2} < x < 4$",
      "$\\dfrac{5}{2} < x < 4$"
    ],
    "answer": "④",
    "solution": "진수 조건에 의하여 $-x + 4 > 0 \\implies x < 4$이다.\n주어진 부등식에서 $1 = \\log_{\\frac{1}{2}}\\dfrac{1}{2}$이고 밑이 $0 < \\dfrac{1}{2} < 1$이므로 부등호의 방향이 바뀐다.\n$$-x + 4 < \\frac{1}{2} \\implies x > \\frac{7}{2}$$\n진수 조건 $x < 4$와의 공통 범위는 $\\dfrac{7}{2} < x < 4$이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "일차식이 진수인 로그부등식의 해를 구하는 순수 수식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "진수 조건과 밑 $\\frac{1}{2}<1$에 따른 부등호 반전만으로 완결되는 순수 대수 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑이 $1$보다 작은 로그부등식에서 부등호 반전과 진수 조건을 확인하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "진수 조건 $x<4$를 구하고, 밑 $\\frac{1}{2}<1$에 의해 부등호를 뒤집어 $-x+4<\\frac{1}{2}$을 푼다.",
    "decisiveStep": "부등호 방향 반전으로 $x>\\frac{7}{2}$을 얻고 진수 조건 $x<4$와 연립하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그부등식",
      "l4": "정의역·밑 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-091은 ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "범위",
      "slots": {
        "given": [
          {
            "term": "로그부등식",
            "src": "stem",
            "quote": "\\log_{\\frac{1}{2}}(-x+4) > 1"
          }
        ],
        "goal": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "해는?"
          }
        ],
        "method": [
          {
            "term": "진수조건",
            "src": "solution",
            "quote": "-x+4 > 0"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/25_순천고_1학기_중간_고2_대수_유사4/q07-solution.svg",
    "solutionImageCaption": "진수 범위와 밑이 1 미만이라 뒤집힌 부등식의 교집합을 표시한다."
  },
  {
    "id": 8,
    "sourceQid": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "questionType": "객관식",
    "score": 3.7,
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
    "content": "정의역이 $\\{x \\mid x \\le 0\\}$인 함수 $y = -\\sqrt{3}\\,x$의 그래프 위의 원점이 아닌 한 점 $\\mathrm{P}$에 대하여 동경 $\\mathrm{OP}$가 나타내는 각의 크기를 $\\theta$라 할 때, $\\cos\\theta$의 값은? (단, $\\mathrm{O}$는 원점이고 시초선은 $x$축의 양의 부분이다.)",
    "choices": [
      "$\\dfrac{\\sqrt{3}}{2}$",
      "$\\dfrac{1}{2}$",
      "$-\\dfrac{\\sqrt{3}}{2}$",
      "$-\\dfrac{\\sqrt{2}}{2}$",
      "$-\\dfrac{1}{2}$"
    ],
    "answer": "⑤",
    "solution": "$x \\le 0$이고 원점이 아닌 점 $\\mathrm{P}$를 택하기 위해 $x = -1$을 대입하면 $y = \\sqrt{3}$이므로 $\\mathrm{P}(-1,\\ \\sqrt{3})$이다.\n원점 $\\mathrm{O}$에서 점 $\\mathrm{P}$까지의 거리는\n$$r = \\sqrt{(-1)^2 + (\\sqrt{3})^2} = 2$$\n따라서 삼각함수의 정의에 의하여\n$$\\cos\\theta = \\frac{x}{r} = -\\frac{1}{2}$$\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "정의역이 제한된 반직선 위의 점으로 삼각함수의 값을 구하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "좌표 $\\mathrm{P}(-1, \\sqrt{3})$와 거리 $r=2$를 정의 $\\cos\\theta=x/r$에 대입하는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "동경이 놓인 사분면을 정의역 $x\\le 0$으로 결정해 삼각함수의 정의를 적용하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "반직선 $y=-\\sqrt{3}x$ ($x<0$) 위의 점 $\\mathrm{P}(-1, \\sqrt{3})$을 잡아 $r=2$를 구하고 $\\cos\\theta=x/r$을 계산한다.",
    "decisiveStep": "$x<0$ 조건에서 $\\mathrm{P}(-1, \\sqrt{3})$을 선택해 $\\cos\\theta=-\\frac{1}{2}$을 얻는 단계",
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
            "quote": "y = -\\sqrt{3}x"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "\\cos\\theta의 값은?"
          }
        ],
        "method": [
          {
            "term": "삼각함수",
            "src": "solution",
            "quote": "\\cos\\theta = \\frac{x}{r}"
          }
        ],
        "condition": [
          {
            "term": "정의역",
            "src": "stem",
            "quote": "x \\le 0"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/25_순천고_1학기_중간_고2_대수_유사4/q08-solution.svg",
    "solutionImageCaption": "음의 x좌표를 갖는 P의 원점 거리와 밑변을 직각삼각형에서 비교한다."
  },
  {
    "id": 9,
    "sourceQid": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "questionType": "객관식",
    "score": 3.8,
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
    "content": "함수 $y = \\log_4(x - 2)$의 그래프의 특징에 대한 설명으로 옳은 것은?",
    "choices": [
      "점 $(2,\\ 0)$을 지난다.",
      "점근선은 직선 $y = 2$이다.",
      "함수 $y = 4^x + 2$의 그래프를 직선 $y = x$에 대하여 대칭이동한 그래프이다.",
      "정의역은 실수 전체의 집합이다.",
      "$x$의 값이 증가할수록 $y$의 값은 감소한다."
    ],
    "answer": "③",
    "solution": "$$\\begin{aligned}\n\\text{① } & x = 3\\text{일 때 } y = \\log_4 1 = 0\\text{이므로 점 } (3,\\ 0)\\text{을 지난다. (거짓)} \\\\\n\\text{② } & \\text{점근선은 직선 } x = 2\\text{이다. (거짓)} \\\\\n\\text{③ } & y = \\log_4(x-2) \\iff x - 2 = 4^y \\iff x = 4^y + 2\\text{이므로 } y = 4^x + 2\\text{와 } y = x\\text{ 대칭이다. (참)} \\\\\n\\text{④ } & \\text{진수 조건 } x - 2 > 0\\text{이므로 정의역은 } \\{x \\mid x > 2\\}\\text{이다. (거짓)} \\\\\n\\text{⑤ } & \\text{밑 } 4 > 1\\text{이므로 } x\\text{가 증가할수록 } y\\text{도 증가한다. (거짓)}\n\\end{aligned}$$\n따라서 옳은 것은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "평행이동된 로그함수의 그래프 성질을 판별하는 순수 개념 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "정점, 점근선, 역함수, 정의역, 단조성을 각각 확인하는 순수 판별 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동된 로그함수의 정의역·점근선·역함수를 점검하는 기본 개념 문항이다.",
    "level": "하",
    "primaryMethod": "로그함수 $y=\\log_4(x-2)$의 역함수가 $y=4^x+2$임을 구해 직선 $y=x$ 대칭인 ③을 고른다.",
    "decisiveStep": "$y=\\log_4(x-2)$의 역함수를 구해 $y=4^x+2$와 일치함을 확인하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 그래프",
      "l4": "평행이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-088은 ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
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
            "quote": "y = \\log_4(x - 2)"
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
            "quote": "x = 4^y + 2"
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
    "content": "$\\sqrt[3]{4\\sqrt{2}} \\times \\sqrt[3]{4} \\div \\sqrt{\\sqrt{32}}$를 간단히 한 값을 $a$라 할 때, $a$가 $b$의 $12$제곱근 중 하나이면 $b$의 값은?",
    "choices": [
      "$\\sqrt{2}$",
      "$2$",
      "$4$",
      "$4\\sqrt{2}$",
      "$8$"
    ],
    "answer": "⑤",
    "solution": "주어진 식을 밑이 $2$인 유리수 지수로 고쳐 계산하면\n$$\\begin{aligned}\na &= \\left(2^2 \\cdot 2^{\\frac{1}{2}}\\right)^{\\frac{1}{3}} \\times (2^2)^{\\frac{1}{3}} \\div (2^5)^{\\frac{1}{4}} \\\\\n&= 2^{\\frac{5}{6}} \\times 2^{\\frac{2}{3}} \\div 2^{\\frac{5}{4}} \\\\\n&= 2^{\\frac{5}{6} + \\frac{2}{3} - \\frac{5}{4}} \\\\\n&= 2^{\\frac{10 + 8 - 15}{12}} = 2^{\\frac{3}{12}} = 2^{\\frac{1}{4}}\n\\end{aligned}$$\n$a$가 $b$의 $12$제곱근 중 하나이므로 $b = a^{12}$이다.\n$$b = \\left(2^{\\frac{1}{4}}\\right)^{12} = 2^3 = 8$$\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "거듭제곱근 식을 유리수 지수로 간단히 한 뒤 거듭제곱을 구하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "밑 $2$의 유리수 지수 법칙 계산만으로 완결되는 순수 대수 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이중 근호와 거듭제곱근의 곱·나눗셈을 유리수 지수로 통분해 정리하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "모든 거듭제곱근을 $2$의 유리수 지수로 고쳐 $a=2^{1/4}$을 구한 뒤 $b=a^{12}=8$을 계산한다.",
    "decisiveStep": "지수 합 $\\frac{5}{6}+\\frac{2}{3}-\\frac{5}{4}=\\frac{1}{4}$을 구해 $a^{12}=2^3=8$을 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수법칙",
      "l4": "지수식 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-071은 ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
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
            "quote": "\\sqrt[3]{4\\sqrt{2}}\\times\\sqrt[3]{4}\\div\\sqrt{\\sqrt{32}}"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "b의 값은?"
          }
        ],
        "method": [
          {
            "term": "지수법칙",
            "src": "solution",
            "quote": "2^{\\frac{5}{6}+\\frac{2}{3}-\\frac{5}{4}}"
          }
        ],
        "condition": [
          {
            "term": "거듭제곱근",
            "src": "stem",
            "quote": "b의 12제곱근 중 하나"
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
    "score": 4.2,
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
    "content": "다음 중 옳지 않은 것은?",
    "choices": [
      "방정식 $x^3=\\sqrt{64}$의 복소수 해는 $2$뿐이다.",
      "$a < 0$일 때, $(\\sqrt[3]{-a})^3 = -a$이다.",
      "$n$이 짝수이고 $a > 0$일 때, $x^n = a$를 만족시키는 실수 $x$의 값은 $2$개이다.",
      "$(-4)^2$의 제곱근은 $\\pm 4$이다.",
      "$n$이 홀수일 때, $-5$의 $n$제곱근 중 실수인 것은 $-\\sqrt[n]{5}$이다."
    ],
    "answer": "①",
    "solution": "$$\\begin{aligned}\n\\text{① } & \\sqrt{64}=8\\text{의 세제곱근은 } x^3=8\\text{의 근이므로 실수 } 2\\text{ 외에 허수 } -1\\pm\\sqrt{3}i\\text{도 포함해 } 3\\text{개다. (거짓)} \\\\\n\\text{② } & \\text{세제곱근의 정의에 따라 } (\\sqrt[3]{-a})^3 = -a\\text{이다. (참)} \\\\\n\\text{③ } & n\\text{이 짝수이고 } a>0\\text{이면 실수인 } n\\text{제곱근은 } \\pm\\sqrt[n]{a}\\text{로 } 2\\text{개다. (참)} \\\\\n\\text{④ } & (-4)^2=16\\text{의 제곱근은 } \\pm 4\\text{이다. (참)} \\\\\n\\text{⑤ } & n\\text{이 홀수일 때 음수의 } n\\text{제곱근 중 실수인 것은 } -\\sqrt[n]{5}\\text{이다. (참)}\n\\end{aligned}$$\n따라서 옳지 않은 것은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "거듭제곱근의 정의와 실수인 근의 개수를 판별하는 순수 개념 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 범위의 제곱근과 실수인 제곱근의 차이를 판별하는 순수 개념 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실수인 $n$제곱근과 복소수 범위의 $n$제곱근을 정확히 구별해야 하는 개념 판별 문항이다.",
    "level": "중",
    "primaryMethod": "'실수인 것'이라는 조건이 없을 때 거듭제곱근은 허근까지 포함해 $n$개임을 이용해 ①의 오류를 찾는다.",
    "decisiveStep": "$\\sqrt{64}=8$의 세제곱근은 실근 $2$뿐만 아니라 허근 $2$개도 포함함을 짚어내는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "거듭제곱근",
      "l4": "실수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-068은 ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "판별형",
      "slots": {
        "given": [
          {
            "term": "거듭제곱근",
            "src": "stem",
            "quote": "\\sqrt{64}의 세제곱근"
          }
        ],
        "goal": [
          {
            "term": "성질",
            "src": "stem",
            "quote": "옳지 않은 것은?"
          }
        ],
        "method": [
          {
            "term": "거듭제곱근",
            "src": "solution",
            "quote": "x^3 = 8의 근"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 x"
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
    "score": 4.3,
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
    "content": "정의역이 $\\left\\{x \\;\\middle|\\; \\dfrac{1}{16} \\le x \\le 4\\right\\}$인 함수 $y = \\left|\\log_{\\frac{1}{2}} x\\right| + 4$의 최댓값과 최솟값의 합은?",
    "choices": [
      "$12$",
      "$11$",
      "$10$",
      "$9$",
      "$8$"
    ],
    "answer": "①",
    "solution": "$\\frac{1}{16} \\le x \\le 4$에서 $t = \\log_{\\frac{1}{2}} x$로 치환하면 $\\log_{\\frac{1}{2}} x$는 감소함수이므로\n$$\\log_{\\frac{1}{2}} 4 \\le t \\le \\log_{\\frac{1}{2}}\\frac{1}{16} \\implies -2 \\le t \\le 4$$\n따라서 함수 $y = |t| + 4$ ($-2 \\le t \\le 4$)의 최댓값과 최솟값은\n- 최댓값: $t = 4$일 때 $|4| + 4 = 8$\n- 최솟값: $t = 0$ ($x = 1$)일 때 $|0| + 4 = 4$\n그러므로 최댓값과 최솟값의 합은 $8 + 4 = 12$이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "절댓값이 포함된 로그함수의 최대·최소 합을 구하는 순수 수식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$t=\\log_{1/2} x$ 치환 후 구간 $[-2, 4]$에서 $|t|+4$의 최대·최소를 구하는 순수 대수 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값 안의 로그식이 $0$을 지나는 구간에서 양 끝점뿐만 아니라 $t=0$에서 최솟값이 나옴을 확인하는 문항이다.",
    "level": "중",
    "primaryMethod": "$t=\\log_{1/2} x$로 치환해 범위 $[-2, 4]$를 구한 뒤 $y=|t|+4$의 최댓값 $8$과 최솟값 $4$를 더한다.",
    "decisiveStep": "$t=0$이 구간 $[-2, 4]$ 안에 포함되므로 최솟값이 $4$가 됨을 파악하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 활용",
      "l4": "최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-093은 ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "최대최소",
      "slots": {
        "given": [
          {
            "term": "로그함수",
            "src": "stem",
            "quote": "y = \\left|\\log_{\\frac{1}{2}} x\\right| + 4"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "최댓값과 최솟값의 합은?"
          }
        ],
        "method": [
          {
            "term": "치환",
            "src": "solution",
            "quote": "t = \\log_{\\frac{1}{2}} x"
          },
          {
            "term": "절댓값",
            "src": "solution",
            "quote": "|t| + 4"
          }
        ],
        "condition": [
          {
            "term": "정의역",
            "src": "stem",
            "quote": "\\frac{1}{16} \\le x \\le 4"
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
    "content": "중심 $\\mathrm{O}$와 중심각을 공유하는 두 부채꼴 $\\mathrm{AOB}$, $\\mathrm{COD}$가 있다. 작은 부채꼴 $\\mathrm{COD}$는 큰 부채꼴 $\\mathrm{AOB}$ 안에 있으며, 두 호의 길이는 각각 $\\overset{\\frown}{\\mathrm{AB}}=3\\pi$, $\\overset{\\frown}{\\mathrm{CD}}=2\\pi$이다. 두 부채꼴의 넓이 차가 $10\\pi$일 때 $\\angle\\mathrm{AOB}$의 크기는?",
    "choices": [
      "$\\dfrac{\\pi}{6}$",
      "$\\dfrac{\\pi}{4}$",
      "$\\dfrac{\\pi}{3}$",
      "$\\dfrac{5}{12}\\pi$",
      "$\\dfrac{\\pi}{2}$"
    ],
    "answer": "②",
    "solution": "큰 부채꼴 $\\mathrm{AOB}$의 반지름을 $R$, 작은 부채꼴 $\\mathrm{COD}$의 반지름을 $r$, 중심각 $\\angle\\mathrm{AOB}$의 크기를 $\\theta$라 하자.\n호의 길이 공식에 의하여\n$$R\\theta = 3\\pi, \\qquad r\\theta = 2\\pi$$\n두 식을 변변 빼고 더하면\n$$(R - r)\\theta = \\pi, \\qquad (R + r)\\theta = 5\\pi$$\n두 부채꼴의 넓이 차가 $10\\pi$이므로\n$$\\begin{aligned}\n\\frac{1}{2}(R^2 - r^2)\\theta &= 10\\pi \\\\\n\\frac{1}{2}(R - r)\\theta (R + r) &= 10\\pi \\\\\n\\frac{1}{2}\\pi (R + r) &= 10\\pi \\implies R + r = 20\n\\end{aligned}$$\n이를 $(R + r)\\theta = 5\\pi$에 대입하면 $20\\theta = 5\\pi$, 즉 $\\theta = \\dfrac{\\pi}{4}$이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "중심 O를 공유하는 두 부채꼴 OAB, OCD 사이 띠 영역 색칠(fill) 및 호 라벨 작도",
      "spec": "중심 O를 공유하고 중심각이 π/4인 큰 부채꼴 OAB(호 AB=3π)와 작은 부채꼴 OCD(호 CD=2π)를 그린다. 두 호 사이의 띠 영역 ABDC만 옅은 회색으로 색칠한다(발문이 '색칠한 부분의 넓이'를 직접 가리키므로 제한적 채움 허용)."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "동심 두 부채꼴에 반지름 R, r 및 중심각 θ 라벨 추가",
      "spec": "발문 도형에 반지름 OA=R, OC=r과 중심각 ∠AOB=θ 라벨을 추가한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "호의 길이 두 식의 차와 합을 넓이 식의 합차 인수분해에 대입해 중심각을 역산하는 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "$R\\theta=3\\pi, r\\theta=2\\pi$에서 $(R-r)\\theta=\\pi$와 $(R+r)\\theta=5\\pi$를 구해 넓이 식 $\\frac{1}{2}(R-r)(R+r)\\theta=10\\pi$에 대입한다.",
    "decisiveStep": "$\\frac{1}{2}\\pi(R+r)=10\\pi$에서 $R+r=20$을 얻어 $20\\theta=5\\pi$로 $\\theta$를 구하는 단계",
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
            "quote": "두 부채꼴 AOB, COD"
          },
          {
            "term": "호",
            "src": "stem",
            "quote": "\\overset{\\frown}{\\mathrm{AB}}=3\\pi, \\overset{\\frown}{\\mathrm{CD}}=2\\pi"
          }
        ],
        "goal": [
          {
            "term": "각",
            "src": "stem",
            "quote": "\\angle\\mathrm{AOB}의 크기는?"
          }
        ],
        "method": [
          {
            "term": "합차공식",
            "src": "solution",
            "quote": "\\frac{1}{2}(R-r)(R+r)\\theta"
          }
        ],
        "condition": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "색칠한 부분의 넓이가 10\\pi"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/25_순천고_1학기_중간_고2_대수_유사4/q13-solution.svg",
    "solutionImageCaption": "중심과 중심각을 공유하는 두 부채꼴의 넓이 차가 호 사이의 띠에 해당한다."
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
    "content": "$0 < \\theta < \\dfrac{\\pi}{2}$일 때, $6\\tan\\theta\\cos^2\\theta$의 최댓값은?",
    "choices": [
      "$1$",
      "$\\dfrac{3}{2}$",
      "$2$",
      "$3$",
      "$6$"
    ],
    "answer": "④",
    "solution": "$\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}$이므로\n$$6\\tan\\theta\\cos^2\\theta = 6\\cdot\\frac{\\sin\\theta}{\\cos\\theta}\\cdot\\cos^2\\theta = 6\\sin\\theta\\cos\\theta$$\n$0 < \\theta < \\dfrac{\\pi}{2}$에서 $\\sin\\theta > 0$, $\\cos\\theta > 0$이므로 산술평균과 기하평균의 관계에 의하여\n$$\\begin{aligned}\n1 &= \\sin^2\\theta + \\cos^2\\theta \\\\\n&\\ge 2\\sqrt{\\sin^2\\theta\\cos^2\\theta} = 2\\sin\\theta\\cos\\theta\n\\end{aligned}$$\n(단, 등호는 $\\sin\\theta = \\cos\\theta$, 즉 $\\theta = \\dfrac{\\pi}{4}$일 때 성립한다.)\n따라서 $\\sin\\theta\\cos\\theta \\le \\dfrac{1}{2}$이므로\n$$6\\sin\\theta\\cos\\theta \\le 6 \\times \\frac{1}{2} = 3$$\n따라서 구하는 최댓값은 $3$이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각함수 식의 최댓값을 구하는 순수 수식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$\\tan\\theta=\\sin\\theta/\\cos\\theta$ 정리 후 산술·기하 평균을 적용하는 순수 대수 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각함수의 상호관계로 식을 $\\sin\\theta\\cos\\theta$로 단순화한 뒤 산술·기하 평균 부등식을 연결해야 한다.",
    "level": "중",
    "primaryMethod": "$\\tan\\theta\\cos^2\\theta=\\sin\\theta\\cos\\theta$로 고친 뒤 $\\sin^2\\theta+\\cos^2\\theta=1$에 산술·기하 평균을 적용해 최댓값 $3$을 구한다.",
    "decisiveStep": "$1=\\sin^2\\theta+\\cos^2\\theta\\ge 2\\sin\\theta\\cos\\theta$에서 $\\sin\\theta\\cos\\theta\\le\\frac{1}{2}$을 얻는 단계",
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
      "format": "최대최소",
      "slots": {
        "given": [
          {
            "term": "삼각함수",
            "src": "stem",
            "quote": "6\\tan\\theta\\cos^2\\theta"
          }
        ],
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "최댓값은?"
          }
        ],
        "method": [
          {
            "term": "삼각함수",
            "src": "solution",
            "quote": "\\tan\\theta=\\frac{\\sin\\theta}{\\cos\\theta}"
          },
          {
            "term": "산술기하평균",
            "src": "solution",
            "quote": "\\sin^2\\theta+\\cos^2\\theta\\ge 2\\sin\\theta\\cos\\theta"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "0 < \\theta < \\frac{\\pi}{2}"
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
    "score": 4.4,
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
    "content": "$0 < a < 1$일 때, 함수 $y = a^{x^2 - 4x + 2}$의 최댓값이 $16$이다. 이때 $1 \\le x \\le 4$에서 이 함수의 최솟값을 $m$이라 할 때, $a + m$의 값은?",
    "choices": [
      "$\\dfrac{3}{16}$",
      "$\\dfrac{1}{4}$",
      "$\\dfrac{5}{16}$",
      "$\\dfrac{3}{8}$",
      "$\\dfrac{1}{2}$"
    ],
    "answer": "③",
    "solution": "$g(x) = x^2 - 4x + 2 = (x - 2)^2 - 2$라 하면 실수 전체에서 $g(x)$의 최솟값은 $x = 2$일 때 $-2$이다.\n$0 < a < 1$이므로 지수함수 $y = a^{g(x)}$의 최댓값은 $g(x)$가 최소일 때 나온다.\n$$a^{-2} = 16 \\implies \\frac{1}{a^2} = 16 \\implies a = \\frac{1}{4} \\quad (\\because 0 < a < 1)$$\n이제 $1 \\le x \\le 4$에서 $g(x) = (x - 2)^2 - 2$의 최댓값은 대칭축 $x = 2$에서 가장 먼 $x = 4$일 때\n$$g(4) = (4 - 2)^2 - 2 = 2$$\n따라서 $1 \\le x \\le 4$에서 함수 $y = \\left(\\dfrac{1}{4}\\right)^{g(x)}$의 최솟값 $m$은\n$$m = \\left(\\frac{1}{4}\\right)^2 = \\frac{1}{16}$$\n그러므로 $a + m = \\dfrac{1}{4} + \\dfrac{1}{16} = \\dfrac{5}{16}$이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수에 이차식이 들어간 합성함수의 최대·최소 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "밑 $0<a<1$의 감소성과 이차함수의 완전제곱식만으로 완결되는 순수 대수 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$0<a<1$의 감소성 때문에 이차함수의 최소·최대가 지수함수의 최대·최소로 반전되는 2단계 합성 문항이다.",
    "level": "중",
    "primaryMethod": "밑 $0<a<1$에 의해 지수 $x^2-4x+2$의 최솟값 $-2$에서 $a^{-2}=16$으로 $a=\\frac{1}{4}$을 구한 뒤 $[1,4]$에서 지수 최댓값 $2$로 $m=\\frac{1}{16}$을 구한다.",
    "decisiveStep": "$0<a<1$이므로 지수의 최솟값이 함수의 최댓값($a=\\frac{1}{4}$)을, 지수의 최댓값이 함수의 최솟값($m=\\frac{1}{16}$)을 줌을 구별하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 활용",
      "l4": "최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-085은 ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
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
            "quote": "y = a^{x^2 - 4x + 2}"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "a + m의 값은?"
          }
        ],
        "method": [
          {
            "term": "이차함수",
            "src": "solution",
            "quote": "(x-2)^2 - 2"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "0 < a < 1"
          },
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "최댓값이 16"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/25_순천고_1학기_중간_고2_대수_유사4/q15-solution.svg",
    "solutionImageCaption": "지수의 최솟값은 꼭짓점에서, 주어진 구간의 최댓값은 먼 끝점에서 나온다."
  },
  {
    "id": 16,
    "sourceQid": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "questionType": "객관식",
    "score": 4.4,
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
    "content": "모든 정수 $m, n$과 모든 유리수 $p, q$에 대하여 두 집합\n$A = \\{a \\mid a\\text{는 } a^m \\div a^n = a^{m-n},\\ (a^m)^n = a^{mn}\\text{을 만족하는 실수}\\}$\n$B = \\{a \\mid a\\text{는 } a^p \\div a^q = a^{p-q},\\ (a^p)^q = a^{pq}\\text{를 만족하는 실수}\\}$\n에 관한 설명으로 옳지 않은 것은?",
    "choices": [
      "$0 \\notin A$",
      "$A \\subset B$",
      "$\\dfrac{1}{9} \\in B$",
      "$-3 \\notin B$",
      "$-\\sqrt{5} \\in A$"
    ],
    "answer": "②",
    "solution": "정수 지수법칙이 모든 정수 $m, n$에 대해 성립하려면 $0$의 음수·$0$제곱이 정의되지 않으므로 $a \\neq 0$이어야 한다.\n즉, $A = \\{a \\mid a \\neq 0\\text{인 실수}\\}$이다.\n유리수 지수법칙이 모든 유리수 $p, q$에 대해 성립하려면 밑이 양수이어야 하므로 $B = \\{a \\mid a > 0\\text{인 실수}\\}$이다.\n따라서 $B \\subset A$이며 $A \\subset B$는 거짓이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수법칙 성립 조건에 따른 밑의 집합을 판별하는 순수 개념 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "정수 지수($a\\neq 0$)와 유리수 지수($a>0$)의 밑 조건 비교만으로 완결되는 개념 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수의 확장에 따라 밑의 허용 범위가 $a\\neq 0$에서 $a>0$으로 좁아짐을 집합으로 묻는 개념 문항이다.",
    "level": "중",
    "primaryMethod": "정수 지수법칙의 밑 조건 $a\\neq 0$($A$)과 유리수 지수법칙의 밑 조건 $a>0$($B$)을 구해 포함관계 $B\\subset A$를 판정한다.",
    "decisiveStep": "음의 실수가 $A$에는 속하나 $B$에는 속하지 않으므로 $A\\subset B$가 거짓임을 가려내는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수의 확장",
      "l4": "유리수 지수"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-069은 ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "판별형",
      "slots": {
        "given": [
          {
            "term": "지수법칙",
            "src": "stem",
            "quote": "a^m\\div a^n=a^{m-n}, a^p\\div a^q=a^{p-q}"
          }
        ],
        "goal": [
          {
            "term": "성질",
            "src": "stem",
            "quote": "설명으로 옳지 않은 것은?"
          }
        ],
        "method": [
          {
            "term": "집합",
            "src": "solution",
            "quote": "A=\\{a\\mid a\\neq 0\\}, B=\\{a\\mid a>0\\}"
          }
        ],
        "condition": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "모든 정수 m, n"
          },
          {
            "term": "유리수",
            "src": "stem",
            "quote": "모든 유리수 p, q"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/25_순천고_1학기_중간_고2_대수_유사4/q16-solution.svg",
    "solutionImageCaption": "유리수 지수에서 허용되는 밑은 양수 쪽뿐이고 정수 지수에서는 음수도 허용된다."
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
    "content": "$2010$년부터 $2030$년까지 운영되는 어떤 회사의 매출액은 이 기간 동안 매년 $25\\%$씩 증가한다고 한다. $2010$년에 이 회사의 매출액이 $200$억 원이었을 때, 이 회사의 매출액이 처음으로 $2000$억 원 이상이 되는 해는? (단, $\\log 2 = 0.3010$으로 계산한다.)",
    "choices": [
      "$2017$년",
      "$2018$년",
      "$2019$년",
      "$2020$년",
      "$2021$년"
    ],
    "answer": "⑤",
    "solution": "$2010$년부터 $n$년 후인 $(2010+n)$년의 매출액은 $200(1 + 0.25)^n = 200\\left(\\dfrac{5}{4}\\right)^n$억 원이다.\n매출액이 $2000$억 원 이상이 되어야 하므로\n$$200\\left(\\frac{5}{4}\\right)^n \\ge 2000 \\implies \\left(\\frac{5}{4}\\right)^n \\ge 10$$\n$\\log(5/4)=1-3\\log 2$이므로 주어진 근삿값을 대입하면 $\\log(5/4)\\approx0.0970$이다. 따라서 $n$은 $1/0.0970\\approx10.31$ 이상인 가장 작은 자연수인 $11$이다. 실제로 $(5/4)^{10}<10<(5/4)^{11}$이므로 처음 기준을 넘는 해는 $2021$년이고, 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "매년 일정 비율로 증가하는 매출액의 연도를 상용로그로 구하는 문장제이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "등비 증가 부등식에 상용로그를 취해 일차부등식을 푸는 순수 계산 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실생활 등비 성장 식을 세우고 상용로그 성질 $\\log 5 = 1 - \\log 2$로 부등식을 푸는 문항이다.",
    "level": "중",
    "primaryMethod": "부등식 $(5/4)^n\\ge 10$에 상용로그를 취하고 $\\log(5/4)=1-3\\log 2=0.1$을 대입해 $n\\ge 10$을 구한다.",
    "decisiveStep": "$\\log\\frac{5}{4}=\\log\\frac{10}{8}=1-3\\log 2=0.1$을 계산해 $n\\ge 10$을 얻는 단계",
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
      "format": "최소",
      "slots": {
        "given": [
          {
            "term": "상용로그",
            "src": "stem",
            "quote": "\\log 2 = 0.30"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "처음으로 2000억 원 이상이 되는 해는?"
          }
        ],
        "method": [
          {
            "term": "상용로그",
            "src": "solution",
            "quote": "n(1 - 3\\log 2) \\ge 1"
          }
        ],
        "condition": [
          {
            "term": "비율",
            "src": "stem",
            "quote": "매년 25\\%씩 증가"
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
    "content": "$x > 0$에서 부등식\n$$x^{x^2 + 4} \\le x^{7x - 6}$$\n을 만족하는 모든 정수 $x$들의 집합을 $A$라 하고, 연립부등식\n$$\\begin{cases} 3^{3x-2} \\ge 9^x \\\\ 2(\\sqrt{2})^x \\ge (\\sqrt{4})^{x-3} \\end{cases}$$\n을 만족하는 모든 정수 $x$들의 집합을 $B$라 하자. 이때 $A \\cap B$의 모든 원소의 합은?",
    "choices": [
      "$14$",
      "$15$",
      "$18$",
      "$20$",
      "$21$"
    ],
    "answer": "①",
    "solution": "1) 집합 $A$ 구하기 ($x > 0$인 정수이므로 $x \\ge 1$):\n   - $x = 1$일 때: $1^5 \\le 1^1$ ($1 \\le 1$, 참) $\\implies 1 \\in A$\n   - $x > 1$일 때: 밑이 $1$보다 크므로 지수 부등호가 유지된다.\n     $$x^2 + 4 \\le 7x - 6 \\implies x^2 - 7x + 10 \\le 0 \\implies (x - 2)(x - 5) \\le 0 \\implies 2 \\le x \\le 5$$\n   따라서 $A = \\{1,\\ 2,\\ 3,\\ 4,\\ 5\\}$이다.\n2) 집합 $B$ 구하기:\n   - 첫 번째 부등식: $3^{3x-2} \\ge 3^{2x} \\implies 3x - 2 \\ge 2x \\implies x \\ge 2$\n   - 두 번째 부등식: $2^{1 + \\frac{x}{2}} \\ge 2^{x-3} \\implies 1 + \\frac{x}{2} \\ge x - 3 \\implies \\frac{x}{2} \\le 4 \\implies x \\le 8$\n   따라서 $B = \\{2,\\ 3,\\ 4,\\ 5,\\ 6,\\ 7,\\ 8\\}$이다.\n그러므로 $A \\cap B = \\{2,\\ 3,\\ 4,\\ 5\\}$이고, 모든 원소의 합은 $2 + 3 + 4 + 5 = 14$이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "밑에 미지수가 있는 지수부등식과 연립지수부등식의 정수해 교집합을 구하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "밑 $x=1$과 $x>1$ 분리 및 지수 통일 부등식 풀이로 완결되는 순수 대수 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑에 변수 $x$가 있는 지수부등식($x=1$ 분리)과 두 개의 연립지수부등식을 모두 풀어 교집합을 구해야 한다.",
    "level": "중",
    "primaryMethod": "밑이 미지수인 부등식을 $x=1$과 $x>1$로 나누어 $A=\\{1,2,3,4,5\\}$를 구하고 연립지수부등식 해 $B=\\{2,\\dots,8\\}$과 교집합을 구한다.",
    "decisiveStep": "$x=1$ 확인 후 $x>1$에서 $2\\le x\\le 5$를 얻고 $B$의 범위 $2\\le x\\le 8$과 겹치는 $2,3,4,5$를 합하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수부등식",
      "l4": "밑의 범위에 따른 부등호"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-083은 ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "합",
      "slots": {
        "given": [
          {
            "term": "지수부등식",
            "src": "stem",
            "quote": "x^{x^2+4} \\le x^{7x-6}"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "A \\cap B의 모든 원소의 합은?"
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "x=1일 때 / x>1일 때"
          },
          {
            "term": "연립부등식",
            "src": "stem",
            "quote": "3^{3x-2} \\ge 9^x"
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
    "solutionImage": "assets/images/25_순천고_1학기_중간_고2_대수_유사4/q18-solution.svg",
    "solutionImageCaption": "두 집합의 정수점을 겹쳐 공통 원소를 찾는다."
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
    "content": "방정식 $(4^x + 4^{-x}) - k(2^x + 2^{-x}) + 18 = 0$이 실근을 갖지 않고, 아래 &lt;조건&gt;을 만족하는 자연수 $k$의 합은?\n&lt;조건&gt; $x^2 - 2(2^k - 1)x + 2(2^k + 14) \\le 0$을 만족하는 실수 $x$가 존재한다.",
    "choices": [
      "$15$",
      "$18$",
      "$20$",
      "$22$",
      "$25$"
    ],
    "answer": "⑤",
    "solution": "1) $t = 2^x + 2^{-x}$라 하면 산술·기하 평균의 관계에 의하여 $t \\ge 2$이고, $4^x + 4^{-x} = t^2 - 2$이다.\n   주어진 방정식은 $t^2 - kt + 16 = 0$, 즉 $k = t + \\dfrac{16}{t}$ ($t \\ge 2$)이다.\n   $t \\ge 2$에서 $t + \\dfrac{16}{t} \\ge 2\\sqrt{t \\cdot \\dfrac{16}{t}} = 8$ (등호는 $t = 4$일 때 성립)이므로\n   방정식이 실근을 갖지 않으려면 $k < 8$이어야 한다.\n2) &lt;조건&gt;의 이차부등식을 만족하는 실수 $x$가 존재하려면 판별식 $D \\ge 0$이어야 한다.\n   $$\\begin{aligned}\n   \\frac{D}{4} &= (2^k - 1)^2 - 2(2^k + 14) \\ge 0 \\\\\n   2^{2k} - 4 \\cdot 2^k - 27 &\\ge 0 \\\\\n   (2^k - 2)^2 &\\ge 31\n   \\end{aligned}$$\n   $2^k \\ge 2$이므로 $2^k - 2 \\ge \\sqrt{31} > 5$, 즉 $2^k > 7$이어야 하므로 자연수 $k \\ge 3$이다.\n1), 2)에서 $3 \\le k \\le 7$인 자연수 $k$는 $3, 4, 5, 6, 7$이므로 그 합은\n$$3 + 4 + 5 + 6 + 7 = 25$$\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수방정식의 실근 부재 조건과 이차부등식의 실근 존재 조건을 결합하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "산술·기하 평균으로 치환 함수의 최솟값을 구하고 이차부등식 판별식을 푸는 순수 대수 풀이이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$t=2^x+2^{-x}\\ge 2$ 치환에서 실근 부재 조건을 최솟값 비교($k<8$)로 판정하고 지수 이차부등식 판별식을 결합하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "$t=2^x+2^{-x}\\ge 2$ 치환 후 $k=t+\\frac{16}{t}$의 최솟값 $8$로 $k<8$을 구하고, 조건 이차부등식의 판별식 $D/4\\ge 0$으로 $k\\ge 3$을 구한다.",
    "decisiveStep": "방정식이 실근을 갖지 않을 조건이 $k < \\min(t+\\frac{16}{t}) = 8$임을 산술·기하 평균으로 판별하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수방정식",
      "l4": "치환"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-082은 ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "합",
      "slots": {
        "given": [
          {
            "term": "지수방정식",
            "src": "stem",
            "quote": "(4^x+4^{-x})-k(2^x+2^{-x})+18=0"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "자연수 k의 합은?"
          }
        ],
        "method": [
          {
            "term": "산술기하평균",
            "src": "solution",
            "quote": "t + \\frac{16}{t} \\ge 8"
          },
          {
            "term": "판별식",
            "src": "solution",
            "quote": "(2^k - 2)^2 \\ge 31"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "자연수 k"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/25_순천고_1학기_중간_고2_대수_유사4/q19-solution.svg",
    "solutionImageCaption": "치환 조건 t≥2에서 t+16/t가 8에 닿고 오른쪽 가지에서 8 이상의 모든 값을 갖는다."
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
    "content": "지구에서의 거리가 $d$파섹인 별의 절대 등급을 $M$, 겉보기 등급을 $m$이라 하면 다음과 같은 식이 성립한다.\n$$M = m - 5(\\log d - 1)$$\n지구와의 거리가 $\\dfrac{20}{3}$파섹이고 겉보기 등급이 $3$인 별의 절대 등급을 $M_A$, 지구와의 거리가 $\\dfrac{1}{15}$파섹이고 겉보기 등급이 $2$인 별의 절대 등급을 $M_B$라 할 때, $M_B - M_A$의 값은?",
    "choices": [
      "$5$",
      "$7$",
      "$9$",
      "$11$",
      "$13$"
    ],
    "answer": "③",
    "solution": "두 별의 조건을 주어진 식에 대입하면\n$$M_A = 3 - 5\\left(\\log\\frac{20}{3} - 1\\right), \\qquad M_B = 2 - 5\\left(\\log\\frac{1}{15} - 1\\right)$$\n따라서 $M_B - M_A$를 계산하면\n$$\\begin{aligned}\nM_B - M_A &= \\left\\{2 - 5\\left(\\log\\frac{1}{15} - 1\\right)\\right\\} - \\left\\{3 - 5\\left(\\log\\frac{20}{3} - 1\\right)\\right\\} \\\\\n&= -1 - 5\\left(\\log\\frac{1}{15} - \\log\\frac{20}{3}\\right) \\\\\n&= -1 - 5\\log\\left(\\frac{1}{15} \\times \\frac{3}{20}\\right) \\\\\n&= -1 - 5\\log\\frac{1}{100} \\\\\n&= -1 - 5(-2) = 9\n\\end{aligned}$$\n따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "천문 공식에 두 별의 거리와 등급을 대입해 차를 구하는 문장제이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "로그의 차를 진수의 나눗셈으로 합쳐 $\\log(1/100)=-2$를 계산하는 순수 수식 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 상용로그식의 차에서 진수의 나눗셈이 $10^{-2}$으로 간단히 정리되는 실생활 응용 문항이다.",
    "level": "중",
    "primaryMethod": "두 별의 $M_B, M_A$ 식을 세운 뒤 빼서 로그의 차 $\\log(1/15)-\\log(20/3)=\\log(1/100)=-2$를 계산한다.",
    "decisiveStep": "$\\frac{1}{15}\\div\\frac{20}{3}=\\frac{1}{100}$으로 약분되어 상용로그값이 $-2$가 됨을 구하는 단계",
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
            "term": "상용로그",
            "src": "stem",
            "quote": "M = m - 5(\\log d - 1)"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "M_B - M_A의 값은?"
          }
        ],
        "method": [
          {
            "term": "로그",
            "src": "solution",
            "quote": "\\log\\left(\\frac{1}{15}\\times\\frac{3}{20}\\right)=\\log\\frac{1}{100}"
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
    "content": "각 $\\theta$를 나타내는 동경과 각 $3\\theta$를 나타내는 동경이 $y$축에 대하여 대칭이라고 하자. $\\sin\\theta + \\cos\\theta < 0$일 때, $\\tan\\left(\\theta + \\dfrac{\\pi}{12}\\right)$의 값을 구하는 과정을 풀이 과정과 함께 서술하시오. (단, $0 < \\theta < 2\\pi$이다.)",
    "choices": [],
    "answer": "$\\sqrt{3}$",
    "solution": "각 $\\theta$와 각 $3\\theta$의 동경이 $y$축에 대하여 대칭이므로 두 각의 합은 $(2n+1)\\pi$ ($n$은 정수)이다.\n$$\\theta + 3\\theta = (2n + 1)\\pi \\implies 4\\theta = (2n + 1)\\pi \\implies \\theta = \\frac{2n + 1}{4}\\pi$$\n$0 < \\theta < 2\\pi$이므로 $n = 0, 1, 2, 3$일 때 가능한 $\\theta$의 값은\n$$\\theta = \\frac{\\pi}{4},\\quad \\frac{3}{4}\\pi,\\quad \\frac{5}{4}\\pi,\\quad \\frac{7}{4}\\pi$$\n이 중 $\\sin\\theta + \\cos\\theta < 0$을 만족하는 각을 조사하면\n- $\\theta = \\dfrac{\\pi}{4}$: $\\dfrac{\\sqrt{2}}{2} + \\dfrac{\\sqrt{2}}{2} > 0$\n- $\\theta = \\dfrac{3}{4}\\pi$: $\\dfrac{\\sqrt{2}}{2} - \\dfrac{\\sqrt{2}}{2} = 0$\n- $\\theta = \\dfrac{5}{4}\\pi$: $-\\dfrac{\\sqrt{2}}{2} - \\dfrac{\\sqrt{2}}{2} = -\\sqrt{2} < 0$\n- $\\theta = \\dfrac{7}{4}\\pi$: $-\\dfrac{\\sqrt{2}}{2} + \\dfrac{\\sqrt{2}}{2} = 0$\n따라서 $\\theta = \\dfrac{5}{4}\\pi$이고, 구하는 값은\n$$\\tan\\left(\\frac{5}{4}\\pi + \\frac{\\pi}{12}\\right) = \\tan\\frac{16}{12}\\pi = \\tan\\frac{4}{3}\\pi = \\tan\\left(\\pi + \\frac{\\pi}{3}\\right) = \\tan\\frac{\\pi}{3} = \\sqrt{3}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 동경의 대칭성으로 각을 결정하고 삼각함수 값을 구하는 순수 수식 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$y$축 대칭 조건식 $4\\theta=(2n+1)\\pi$와 부등호 판별만으로 완결되는 순수 대수 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "동경의 $y$축 대칭 일반각 공식에서 가능한 해를 모두 구한 뒤 부등식 조건으로 유일해를 좁혀야 한다.",
    "level": "중",
    "primaryMethod": "$y$축 대칭 조건 $\\theta+3\\theta=(2n+1)\\pi$로 후보 네 각을 구하고 $\\sin\\theta+\\cos\\theta<0$으로 $\\theta=\\frac{5}{4}\\pi$를 확정한 뒤 $\\tan\\frac{4}{3}\\pi$를 계산한다.",
    "decisiveStep": "후보 네 각 중 $\\sin\\theta+\\cos\\theta<0$을 만족하는 유일한 각이 $\\frac{5}{4}\\pi$임을 가려내는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "일반각과 호도법",
      "l4": "일반각"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-095은 ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "given": [
          {
            "term": "일반각",
            "src": "stem",
            "quote": "\\theta와 3\\theta의 동경이 y축에 대하여 대칭"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "\\tan(\\theta + \\frac{\\pi}{12})의 값"
          }
        ],
        "method": [
          {
            "term": "대칭성",
            "src": "solution",
            "quote": "\\theta + 3\\theta = (2n+1)\\pi"
          }
        ],
        "condition": [
          {
            "term": "부등식",
            "src": "stem",
            "quote": "\\sin\\theta + \\cos\\theta < 0"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/25_순천고_1학기_중간_고2_대수_유사4/q21-solution.svg",
    "solutionImageCaption": "네 후보 동경 중 제3사분면의 동경만 sinθ+cosθ가 음수다."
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
    "content": "$1$이 아닌 서로 다른 $10$개의 자연수들의 집합 $S = \\{a_1,\\ a_2,\\ a_3,\\ \\dots,\\ a_{10}\\}$ ($a_1 < a_2 < \\dots < a_{10}$)이 다음 조건을 만족시킨다고 하자.\n&lt;조건&gt; 모든 $i = 2,\\ 3,\\ \\dots,\\ 10$에 대하여 $\\dfrac{a_i}{a_1} \\in S$\n이때 $\\log_{a_1} a_2 + \\log_{a_1} a_3 + \\dots + \\log_{a_1} a_{10}$의 값을 구하는 과정을 풀이 과정과 함께 서술하시오.",
    "choices": [],
    "answer": "54",
    "solution": "집합 $S$의 원소는 모두 $1$이 아닌 자연수이고 $a_1 < a_2 < \\dots < a_{10}$이므로 $a_1 \\ge 2$이다.\n$i = 2, 3, \\dots, 10$에 대하여 $\\dfrac{a_i}{a_1} \\in S$이고 $a_1 < a_2 < \\dots < a_{10}$이므로\n$$1 < \\frac{a_2}{a_1} < \\frac{a_3}{a_1} < \\dots < \\frac{a_{10}}{a_1} < a_{10}$$\n위 $9$개의 수는 모두 집합 $S$의 서로 다른 원소이면서 $a_{10}$보다 작으므로, 반드시 $\\{a_1,\\ a_2,\\ \\dots,\\ a_9\\}$와 일치해야 한다.\n따라서 차례대로 대응시키면\n$$\\frac{a_2}{a_1} = a_1,\\quad \\frac{a_3}{a_1} = a_2,\\quad \\dots,\\quad \\frac{a_{10}}{a_1} = a_9$$\n즉 $a_k = a_1^k$ ($k = 1, 2, \\dots, 10$)이다.\n그러므로 구하는 값은\n$$\\begin{aligned}\n\\log_{a_1} a_2 + \\log_{a_1} a_3 + \\dots + \\log_{a_1} a_{10} &= \\log_{a_1} a_1^2 + \\log_{a_1} a_1^3 + \\dots + \\log_{a_1} a_1^{10} \\\\\n&= 2 + 3 + \\dots + 10 \\\\\n&= \\frac{9 \\times (2 + 10)}{2} = 54\n\\end{aligned}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "자연수 집합의 나눗셈 닫힘 조건으로 로그의 합을 구하는 순수 수식 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "크기 순서 비교를 통해 $a_k=a_1^k$를 유도하는 순수 논증 풀이이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부등식 순서와 집합의 원소 개수 대응으로 등비수열 구조 $a_k=a_1^k$를 스스로 증명해야 하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "크기 순서 $1<\\frac{a_2}{a_1}<\\dots<\\frac{a_{10}}{a_1}<a_{10}$과 집합 포함 조건을 이용해 $a_k=a_1^k$를 도출하고 로그 합을 계산한다.",
    "decisiveStep": "서로 다른 $9$개의 몫 $\\frac{a_i}{a_1}$이 $a_{10}$보다 작은 $S$의 $9$개 원소 $a_1,\\dots,a_9$와 순서대로 같음을 밝히는 단계",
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
      "format": "합",
      "slots": {
        "given": [
          {
            "term": "집합",
            "src": "stem",
            "quote": "S = \\{a_1, a_2, \\dots, a_{10}\\}"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "\\log_{a_1}a_2 + \\dots + \\log_{a_1}a_{10}의 값"
          }
        ],
        "method": [
          {
            "term": "부등식",
            "src": "solution",
            "quote": "1 < \\frac{a_2}{a_1} < \\dots < \\frac{a_{10}}{a_1} < a_{10}"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "1이 아닌 서로 다른 10개의 자연수"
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
    "content": "$1$이 아닌 양의 실수 $a, b$와 자연수 $m, n$이 아래의 조건을 만족할 때, 순서쌍 $(m, n)$의 개수를 구하는 과정을 풀이 과정과 함께 서술하시오.\n(가) $a^m = b^n$  (나) $a^{12}b = a^m$",
    "choices": [],
    "answer": "6",
    "solution": "조건 (나)에서 $b = a^{m - 12}$이다.\n이를 조건 (가) $a^m = b^n$에 대입하면\n$$a^m = (a^{m - 12})^n = a^{n(m - 12)}$$\n$a > 0$이고 $a \\neq 1$이므로 지수가 같아야 한다.\n$$\\begin{aligned}\nm &= nm - 12n \\\\\nm(n - 1) &= 12n \\\\\nm &= \\frac{12n}{n - 1} = 12 + \\frac{12}{n - 1} \\quad (\\because n \\neq 1)\n\\end{aligned}$$\n($n = 1$이면 $0 = 12$가 되어 모순이다.)\n$m$이 자연수가 되려면 $\\dfrac{12}{n - 1}$이 자연수이어야 하므로 $n - 1$은 $12$의 양의 약수이다.\n따라서 $n - 1 \\in \\{1, 2, 3, 4, 6, 12\\}$, 즉 $n \\in \\{2, 3, 4, 5, 7, 13\\}$이다.\n각 $n$에 대하여 $m > 12$인 자연수 $m$이 하나씩 정해지고 $b = a^{m-12} \\neq 1$이므로 조건을 모두 만족한다.\n따라서 구하는 순서쌍 $(m, n)$의 개수는 $6$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수 등식에서 자연수 순서쌍 개수를 부정방정식으로 구하는 순수 수식 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$m = 12 + \\frac{12}{n-1}$로 변형해 약수 개수를 세는 순수 대수 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 지수 조건식에서 밑을 소거한 뒤 자연수 부정방정식의 약수 조건으로 연결하는 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "(나)에서 $b=a^{m-12}$를 (가)에 대입해 지수 등식 $m=12+\\frac{12}{n-1}$을 얻고 $12$의 양의 약수 개수를 센다.",
    "decisiveStep": "$m(n-1)=12n$을 $m=12+\\frac{12}{n-1}$로 분리해 $n-1$이 $12$의 양의 약수임을 보이는 단계",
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
      "format": "개수",
      "slots": {
        "given": [
          {
            "term": "지수",
            "src": "stem",
            "quote": "a^m=b^n, a^{12}b=a^m"
          }
        ],
        "goal": [
          {
            "term": "개수",
            "src": "stem",
            "quote": "순서쌍 (m, n)의 개수"
          }
        ],
        "method": [
          {
            "term": "약수",
            "src": "solution",
            "quote": "n-1은 12의 양의 약수"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "자연수 m, n"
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
    "content": "아래 그림과 같이 두 함수 $y = a^{x-4}$, $y = \\log_a(x-4)$의 그래프와 직선 $y = -x + 14$의 그래프의 교점을 각각 $\\mathrm{A}$, $\\mathrm{B}$라 하고, $y = -x + 14$와 $y$축의 교점을 $\\mathrm{C}$라 하면 $\\overline{\\mathrm{AB}} : \\overline{\\mathrm{AC}} = 8 : 5$이다. 이때 $a$의 값을 구하는 과정을 풀이 과정과 함께 서술하시오. (단, $a > 1$)",
    "choices": [],
    "answer": "9",
    "solution": "두 함수 $y = a^{x-4}$과 $y = \\log_a(x-4)$는 각각 역함수 관계인 $y = a^x$과 $y = \\log_a x$의 그래프를 $x$축의 방향으로 $4$만큼 평행이동한 것이므로, 두 그래프는 직선 $y = x - 4$에 대하여 서로 대칭이다.\n직선 $y = -x + 14$와 대칭축 $y = x - 4$는 수직으로 만나므로 두 직선의 교점 $\\mathrm{M}$은 선분 $\\mathrm{AB}$의 중점이다.\n$$-x + 14 = x - 4 \\implies 2x = 18 \\implies x = 9,\\; y = 5 \\implies \\mathrm{M}(9,\\ 5)$$\n직선 $y = -x + 14$와 $y$축의 교점은 $\\mathrm{C}(0,\\ 14)$이다.\n$\\mathrm{M}$이 $\\overline{\\mathrm{AB}}$의 중점이므로 $\\overline{\\mathrm{AB}} : \\overline{\\mathrm{AC}} = 8 : 5$에서 $\\overline{\\mathrm{AM}} : \\overline{\\mathrm{AC}} = 4 : 5$이다.\n직선 위의 세 점 $\\mathrm{C}, \\mathrm{A}, \\mathrm{M}$의 $x$좌표의 비를 이용하면\n$$\\overline{\\mathrm{CM}} = \\overline{\\mathrm{CA}} + \\overline{\\mathrm{AM}} \\implies (x_{\\mathrm{A}} - 0) : (9 - x_{\\mathrm{A}}) = 5 : 4$$\n$$4x_{\\mathrm{A}} = 5(9 - x_{\\mathrm{A}}) \\implies 9x_{\\mathrm{A}} = 45 \\implies x_{\\mathrm{A}} = 5$$\n점 $\\mathrm{A}$는 직선 $y = -x + 14$ 위의 점이므로 $y_{\\mathrm{A}} = -5 + 14 = 9$, 즉 $\\mathrm{A}(5,\\ 9)$이다.\n점 $\\mathrm{A}(5,\\ 9)$가 곡선 $y = a^{x-4}$ 위의 점이므로\n$$9 = a^{5 - 4} = a \\implies a = 9$$",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "평행이동된 지수함수 y=a^{x-4}·로그함수 y=log_a(x-4)와 직선 y=-x+14 교점 작도",
      "spec": "좌표평면 위에 y=9^{x-4}, y=log_9(x-4)의 그래프와 직선 y=-x+14를 그리고, y축 교점 C(0,14)와 두 곡선과의 교점 A(5,9), B(13,1)에 점과 라벨 C, A, B를 표시한다."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "대칭축 직선 y=x-4(점선)와 교점 M(9,5) 및 선분 비 보조선 작도",
      "spec": "발문 그래프 위에 대칭축 y=x-4(점선)를 추가하고 직선 y=-x+14와의 교점 M(9,5)에 직각표식과 라벨 M을 표시한다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동으로 이동한 대칭축 $y=x-4$를 찾아 선분 비를 $x$좌표 비례식으로 환원해야 하는 고난도 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "$y=a^{x-4}$과 $y=\\log_a(x-4)$의 대칭축 $y=x-4$와 직선 $y=-x+14$의 교점 $\\mathrm{M}(9,5)$를 구하고 선분 비 $\\overline{\\mathrm{AM}}:\\overline{\\mathrm{AC}}=4:5$로 $\\mathrm{A}(5,9)$를 찾아 $a=9$를 구한다.",
    "decisiveStep": "두 곡선이 $(4,0)$만큼 평행이동된 역함수 쌍이므로 대칭축이 $y=x-4$임을 파악해 중점 $\\mathrm{M}(9,5)$를 구하는 단계",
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
      "format": "단일 정답",
      "slots": {
        "given": [
          {
            "term": "지수함수",
            "src": "stem",
            "quote": "y = a^{x-4}"
          },
          {
            "term": "로그함수",
            "src": "stem",
            "quote": "y = \\log_a(x-4)"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "a의 값"
          }
        ],
        "method": [
          {
            "term": "대칭성",
            "src": "solution",
            "quote": "직선 y = x - 4에 대하여 서로 대칭"
          },
          {
            "term": "비례식",
            "src": "solution",
            "quote": "(x_{\\mathrm{A}}-0):(9-x_{\\mathrm{A}})=5:4"
          }
        ],
        "condition": [
          {
            "term": "비율",
            "src": "stem",
            "quote": "\\overline{\\mathrm{AB}} : \\overline{\\mathrm{AC}} = 8 : 5"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "image": "assets/images/25_순천고_1학기_중간_고2_대수_유사4/q24-problem.svg",
    "imageAlt": "증가하는 지수·로그 곡선이 내리막 직선을 만나고 교점 A, B 및 y축 교점 C가 표시된다.",
    "solutionImage": "assets/images/25_순천고_1학기_중간_고2_대수_유사4/q24-solution.svg",
    "solutionImageCaption": "두 직교 직선의 교점 M이 AB의 중점이고, 거리비 5:4에 따라 A를 정한다."
  }
];
