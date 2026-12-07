/* 25_순천고_1학기_중간_고2_대수_유사2 */
window.examTitle = "25_순천고_1학기_중간_고2_대수_유사3";
window.examDisplayTitle = "25_순천고_1학기_중간_고2_대수_유사3";
window.examMeta = {
  "stem": "25_순천고_1학기_중간_고2_대수_유사3",
  "sourceArchiveFile": "original/high/h2/1mid/25_순천고_1학기_중간_고2_대수.js",
  "examFolder": "1mid",
  "grade": "고2",
  "subject": "대수",
  "curriculum": "2022",
  "questionCount": 24,
  "totalScore": 100,
  "generatedAt": "2026-11-24",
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
    "content": "다음 중 옳은 것은?",
    "choices": [
      "$9^{\\frac{1}{2}} = \\sqrt{3}$",
      "$5^{\\frac{2}{3}} = \\sqrt[3]{25}$",
      "$3^{-2} = -\\dfrac{1}{9}$",
      "$4^{-\\frac{3}{2}} = 8$",
      "$(-2)^{-4} = -\\dfrac{1}{16}$"
    ],
    "answer": "②",
    "solution": "$\\begin{aligned} \\text{① } & 9^{\\frac{1}{2}} = \\sqrt{9} = 3 \\neq \\sqrt{3} \\text{ (거짓)} \\ \\text{② } & 5^{\\frac{2}{3}} = \\sqrt[3]{5^2} = \\sqrt[3]{25} \\text{ (참)} \\ \\text{③ } & 3^{-2} = \\frac{1}{3^2} = \\frac{1}{9} \\neq -\\frac{1}{9} \\text{ (거짓)} \\ \\text{④ } & 4^{-\\frac{3}{2}} = \\frac{1}{4^{\\frac{3}{2}}} = \\frac{1}{8} \\neq 8 \\text{ (거짓)} \\ \\text{⑤ } & (-2)^{-4} = \\frac{1}{(-2)^4} = \\frac{1}{16} \\neq -\\frac{1}{16} \\text{ (거짓)} \\end{aligned}$ 따라서 옳은 것은 ②이다.",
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
    "difficultyReason": "음의 정수 지수와 유리수 지수의 기본 정의를 확인하는 1단계 판별 문항이다.",
    "level": "하",
    "primaryMethod": "음의 지수와 유리수 지수의 정의를 5개 선지에 각각 적용해 옳은 등식을 찾는다.",
    "decisiveStep": "$5^{2/3}=\\sqrt[3]{5^2}=\\sqrt[3]{25}$만 정의와 일치함을 확인한다.",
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
            "term": "성질",
            "src": "stem",
            "quote": "옳은 것은?"
          }
        ],
        "method": [
          {
            "term": "지수법칙",
            "src": "solution",
            "quote": "5^{2/3}=\\sqrt[3]{25}"
          }
        ],
        "given": [
          {
            "term": "유리수",
            "src": "stem",
            "quote": "9^{1/2}, 5^{2/3}, 3^{-2}"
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
    "category": "로그",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "$\\log_4 8 + \\log_4 32$의 값은?",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "③",
    "solution": "$\\begin{aligned} \\log_4 8 + \\log_4 32 &= \\log_4(8 \\times 32) \\ &= \\log_4 256 = \\log_4 4^4 = 4 \\end{aligned}$ 따라서 정답은 ③이다.",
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
    "difficultyReason": "밑이 같은 로그의 덧셈 성질을 바로 적용하는 1단계 문항이다.",
    "level": "하",
    "primaryMethod": "밑이 $4$로 같은 두 로그의 합을 진수의 곱 $\\log_4 256$으로 합쳐 계산한다.",
    "decisiveStep": "$8\\times 32=256=4^4$임을 확인해 값 $4$를 얻는다.",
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
            "term": "로그",
            "src": "solution",
            "quote": "\\log_4(8\\times 32)=4"
          }
        ],
        "given": [
          {
            "term": "로그",
            "src": "stem",
            "quote": "\\log_4 8+\\log_4 32"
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
    "content": "아래 상용로그표에서 $\\log 240$의 값은?\n\n\n수\n\t0\n\t1\n\t2\n\t3\n\t2.0\n\t0.3010\n\t0.3032\n\t0.3054\n\t0.3075\n\t2.1\n\t0.3222\n\t0.3243\n\t0.3263\n\t0.3284\n\t2.2\n\t0.3424\n\t0.3444\n\t0.3464\n\t0.3483\n\t2.3\n\t0.3617\n\t0.3636\n\t0.3655\n\t0.3674\n\t2.4\n\t0.3802\n\t0.3820\n\t0.3838\n\t0.3856",
    "choices": [
      "$2.3802$",
      "$1.3802$",
      "$0.3802$",
      "$2.3617$",
      "$3.3802$"
    ],
    "answer": "①",
    "solution": "상용로그표에서 $\\log 2.40 = 0.3802$이므로 $$\\log 240 = \\log(2.40 \\times 10^2) = 2 + \\log 2.40 = 2 + 0.3802 = 2.3802$$ 따라서 정답은 ①이다.",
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
    "difficultyReason": "상용로그표 읽기 및 $10^2$ 자리 이동을 적용하는 1단계 문항이다.",
    "level": "하",
    "primaryMethod": "표에서 $\\log 2.40$을 읽은 뒤 $240=2.40\\times 10^2$으로 정수부분 $2$를 더한다.",
    "decisiveStep": "$\\log 2.40=0.3802$에 정수부분 $2$를 더해 $2.3802$를 얻는다.",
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
            "quote": "\\log 240의 값은?"
          }
        ],
        "method": [
          {
            "term": "상용로그",
            "src": "solution",
            "quote": "2+\\log 2.40=2.3802"
          }
        ],
        "given": [
          {
            "term": "상용로그",
            "src": "stem",
            "quote": "\\log 2.40=0.3802"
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
      "$210^\\circ$",
      "$-\\dfrac{2}{3}\\pi$",
      "$585^\\circ$",
      "$\\dfrac{11}{3}\\pi$",
      "$-510^\\circ$"
    ],
    "answer": "④",
    "solution": "각 각을 $0^\\circ \\le \\alpha < 360^\\circ$ 또는 $0 \\le \\alpha < 2\\pi$ 범위로 고치면: $\\begin{aligned} \\text{① } & 210^\\circ \\to \\text{제}3\\text{사분면} \\ \\text{② } & -\\frac{2}{3}\\pi = -2\\pi + \\frac{4}{3}\\pi \\to \\text{제}3\\text{사분면} \\ \\text{③ } & 585^\\circ = 360^\\circ + 225^\\circ \\to \\text{제}3\\text{사분면} \\ \\text{④ } & \\frac{11}{3}\\pi = 2\\pi + \\frac{5}{3}\\pi \\to \\text{제}4\\text{사분면} \\ \\text{⑤ } & -510^\\circ = -720^\\circ + 210^\\circ \\to \\text{제}3\\text{사분면} \\end{aligned}$ 따라서 나머지 넷과 다른 하나는 ④이다.",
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
    "difficultyReason": "일반각 변환을 통해 다섯 각의 사분면 위치를 비교하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "육십분법과 호도법 각에서 $360^\\circ$ 또는 $2\\pi$의 정수배를 빼어 $[0, 2\\pi)$ 동경의 사분면을 비교한다.",
    "decisiveStep": "④ $\\frac{11}{3}\\pi$만 제4사분면이고 나머지는 모두 제3사분면임을 확인한다.",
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
      "format": "판별형",
      "slots": {
        "goal": [
          {
            "term": "사분면",
            "src": "stem",
            "quote": "속하는 사분면이 나머지 넷과 다른 하나는?"
          }
        ],
        "method": [
          {
            "term": "일반각",
            "src": "solution",
            "quote": "\\frac{11}{3}\\pi=2\\pi+\\frac{5}{3}\\pi"
          }
        ],
        "given": [
          {
            "term": "일반각",
            "src": "stem",
            "quote": "210^\\circ, -\\frac{2}{3}\\pi, 585^\\circ, \\frac{11}{3}\\pi, -510^\\circ"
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
    "standardUnitKey": "H22-A-02",
    "subUnitKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "conceptClusterKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "category": "지수함수",
    "tags": [
      "H22-A-02",
      "H22-A-02-EXPONENTIAL_FUNCTION",
      "H22-A-02-EXPONENTIAL_FUNCTION"
    ],
    "content": "함수 $y = 2^{x-a} + b$의 그래프가 다음 그림과 같을 때, $ab$의 값은? (단, $a$, $b$는 상수이고 점선은 그래프의 점근선 $y = -3$이며, 곡선은 점 $(0,\\ 5)$를 지난다.)\n\n\n[그림]",
    "choices": [
      "$-9$",
      "$-6$",
      "$-3$",
      "$3$",
      "$9$"
    ],
    "answer": "⑤",
    "solution": "그래프의 점근선이 직선 $y = -3$이므로 $b = -3$이다. 곡선 $y = 2^{x-a} - 3$이 점 $(0,\\ 5)$를 지나므로 $$5 = 2^{-a} - 3 \\implies 2^{-a} = 8 = 2^3 \\implies -a = 3 \\implies a = -3$$ 따라서 $ab = (-3) \\times (-3) = 9$이므로 정답은 ⑤이다.",
    "questionPlan": {
      "status": "UNSUPPORTED",
      "reason": "지수함수 y=2^{x+3}-3의 그래프와 점근선 y=-3(점선), y절편 (0, 5)를 나타낸 좌표평면 그림이 필요함",
      "target": "점근선 y=-3(점선)을 갖고 y축과 점 (0, 5)에서 만나는 증가하는 지수함수 y=2^{x-a}+b의 그래프"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "점근선과 y절편 대입만으로 완결됨"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수함수 그래프에서 점근선과 한 점을 읽어 미정계수를 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "그림의 점근선 $y=-3$으로 $b=-3$을 구하고 $y$절편 $(0, 5)$를 대입해 $a$를 구한다.",
    "decisiveStep": "$2^{-a}-3=5\\implies a=-3$을 구해 $ab=9$를 계산한다.",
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
            "term": "값",
            "src": "stem",
            "quote": "ab의 값은?"
          }
        ],
        "method": [
          {
            "term": "점근선",
            "src": "solution",
            "quote": "b=-3"
          },
          {
            "term": "지수방정식",
            "src": "solution",
            "quote": "2^{-a}=8"
          }
        ],
        "given": [
          {
            "term": "지수함수",
            "src": "stem",
            "quote": "y=2^{x-a}+b"
          }
        ],
        "condition": [
          {
            "term": "점",
            "src": "stem",
            "quote": "(0, 5)를 지난다"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/25_순천고_1학기_중간_고2_대수_유사3/q05-solution.svg",
    "solutionImageCaption": "점근선과 통과점으로 확인한 지수함수"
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
    "content": "$\\log_{x+4}(-x^2 + 3x + 28)$의 값이 존재하기 위한 모든 정수 $x$의 값의 합은?",
    "choices": [
      "$14$",
      "$15$",
      "$16$",
      "$18$",
      "$21$"
    ],
    "answer": "④",
    "solution": "$\\begin{aligned} \\text{밑 조건: } & x+4 > 0,\\ x+4 \\neq 1 \\implies x > -4,\\ x \\neq -3 \\ \\text{진수 조건: } & -x^2 + 3x + 28 > 0 \\implies (x-7)(x+4) < 0 \\implies -4 < x < 7 \\end{aligned}$ 두 조건을 모두 만족시키는 정수 $x$는 $-2, -1, 0, 1, 2, 3, 4, 5, 6$이므로 모든 정수 $x$의 값의 합은 $$(-2) + (-1) + 0 + 1 + 2 + 3 + 4 + 5 + 6 = 18$$ 이므로 정답은 ④이다.",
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
    "difficultyReason": "로그 정의 조건과 이차부등식을 결합해 정수 해의 합을 구하는 2단계 문항이다.",
    "level": "하",
    "primaryMethod": "로그의 밑 조건($x+4>0, x+4\\ne 1$)과 진수 조건($-x^2+3x+28>0$)을 연립해 정수 $x$를 합산한다.",
    "decisiveStep": "$-4<x<7$에서 $x\\ne -3$을 제외하고 정수 $-2$부터 $6$까지의 합 $18$을 구한다.",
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
            "quote": "모든 정수 x의 값의 합은?"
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
            "quote": "\\log_{x+4}(-x^2+3x+28)"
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
    "solutionImage": "assets/images/25_순천고_1학기_중간_고2_대수_유사3/q06-solution.svg",
    "solutionImageCaption": "밑이 1인 곳을 제외한 로그 정의 범위"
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
    "content": "부등식 $\\log_{\\frac{1}{4}}(-x + 5) > 1$의 해는?",
    "choices": [
      "$x > \\dfrac{19}{4}$",
      "$x < \\dfrac{19}{4}$",
      "$\\dfrac{19}{4} < x < 5$",
      "$\\dfrac{1}{4} < x < 5$",
      "$-5 < x < \\dfrac{19}{4}$"
    ],
    "answer": "③",
    "solution": "진수 조건에 의하여 $-x + 5 > 0 \\implies x < 5$이다. 밑 $\\dfrac{1}{4}$이 $0 < \\dfrac{1}{4} < 1$이므로 부등호 방향이 바뀌어 $$\\log_{\\frac{1}{4}}(-x + 5) > \\log_{\\frac{1}{4}}\\frac{1}{4} \\implies -x + 5 < \\frac{1}{4} \\implies x > \\frac{19}{4}$$ 진수 조건과 연립하면 $\\dfrac{19}{4} < x < 5$이므로 정답은 ③이다.",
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
    "difficultyReason": "감소 로그부등식에서 진수 조건과 부등호 반전을 동시에 적용하는 2단계 문항이다.",
    "level": "하",
    "primaryMethod": "진수 조건 $-x+5>0$과 밑 $\\frac{1}{4}<1$에 따른 부등호 방향 반전을 함께 적용해 연립한다.",
    "decisiveStep": "$-x+5<\\frac{1}{4}$에서 $x>\\frac{19}{4}$를 얻고 $x<5$와 교집합을 구한다.",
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
            "term": "해",
            "src": "stem",
            "quote": "부등식의 해는?"
          }
        ],
        "method": [
          {
            "term": "로그부등식",
            "src": "solution",
            "quote": "-x+5<\\frac{1}{4}"
          },
          {
            "term": "로그",
            "src": "solution",
            "quote": "진수 조건 x<5"
          }
        ],
        "given": [
          {
            "term": "로그부등식",
            "src": "stem",
            "quote": "\\log_{1/4}(-x+5)>1"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/25_순천고_1학기_중간_고2_대수_유사3/q07-solution.svg",
    "solutionImageCaption": "감소하는 로그의 부등식 해"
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
    "content": "정의역이 ${x \\mid x \\le 0}$인 함수 $y = \\dfrac{\\sqrt{3}}{3}x$의 그래프 위의 원점이 아닌 한 점 $\\text{P}$에 대하여 동경 $\\text{OP}$가 나타내는 각의 크기를 $\\theta$라 할 때, $\\sin\\theta$의 값은? (단, $\\text{O}$는 원점이고 시초선은 $x$축의 양의 방향이다.)",
    "choices": [
      "$-\\dfrac{\\sqrt{3}}{2}$",
      "$-\\dfrac{\\sqrt{2}}{2}$",
      "$\\dfrac{1}{2}$",
      "$-\\dfrac{1}{2}$",
      "$\\dfrac{\\sqrt{3}}{2}$"
    ],
    "answer": "④",
    "solution": "$x \\le 0$이고 원점이 아니므로 $x < 0$이다. $y = \\dfrac{\\sqrt{3}}{3}x < 0$이므로 점 $\\text{P}$는 제$3$사분면 위에 있다. 예로 $\\text{P}(-\\sqrt{3},\\ -1)$을 잡으면 $\\overline{\\text{OP}} = \\sqrt{(-\\sqrt{3})^2 + (-1)^2} = 2$이므로 $$\\sin\\theta = \\frac{-1}{2} = -\\frac{1}{2}$$ 따라서 정답은 ④이다.",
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
    "difficultyReason": "제한된 정의역 직선 위 동경의 사분면과 삼각함수 정의를 적용하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "$x<0$ 반직선 위의 점 $\\text{P}(-\\sqrt{3}, -1)$을 잡아 원점 거리 $r=2$와 삼각함수 정의로 $\\sin\\theta$를 구한다.",
    "decisiveStep": "제3사분면 위의 점 $\\text{P}(-\\sqrt{3},-1)$에서 $\\sin\\theta=\\frac{y}{r}=-\\frac{1}{2}$을 구한다.",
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
            "quote": "\\sin\\theta의 값은?"
          }
        ],
        "method": [
          {
            "term": "삼각함수",
            "src": "solution",
            "quote": "\\sin\\theta=\\frac{y}{r}=-\\frac{1}{2}"
          }
        ],
        "given": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "y=\\frac{\\sqrt{3}}{3}x"
          }
        ],
        "condition": [
          {
            "term": "정의역",
            "src": "stem",
            "quote": "x\\le 0"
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
    "category": "로그함수",
    "tags": [
      "H22-A-03",
      "H22-A-03-LOGARITHMIC_FUNCTION",
      "H22-A-03-LOGARITHMIC_FUNCTION"
    ],
    "content": "함수 $y = \\log_5(x - 3)$의 그래프의 특징에 대한 설명으로 옳은 것은?",
    "choices": [
      "점 $(3,\\ 0)$을 지난다.",
      "함수 $y = 5^x + 3$의 그래프를 직선 $y = x$에 대하여 대칭이동한 그래프이다.",
      "점근선의 방정식은 $y = 3$이다.",
      "정의역은 실수 전체의 집합이다.",
      "$x$의 값이 증가할수록 $y$의 값은 감소한다."
    ],
    "answer": "②",
    "solution": "$\\begin{aligned} \\text{① } & x=4\\text{일 때 }y=0\\text{이므로 점 }(4,0)\\text{을 지난다. (거짓)} \\ \\text{② } & y=\\log_5(x-3)\\iff x-3=5^y\\iff x=5^y+3\\text{이므로 }y=5^x+3\\text{의 }y=x\\text{ 대칭이동이다. (참)} \\ \\text{③ } & \\text{점근선은 }x=3\\text{이다. (거짓)} \\ \\text{④ } & \\text{정의역은 }{x\\mid x>3}\\text{이다. (거짓)} \\ \\text{⑤ } & \\text{밑 }5>1\\text{이므로 증가함수이다. (거짓)} \\end{aligned}$ 따라서 옳은 것은 ②이다.",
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
    "difficultyReason": "평행이동된 로그함수의 그래프 성질과 역함수 관계를 점검하는 개념 문항이다.",
    "level": "하",
    "primaryMethod": "평행이동된 로그함수 $y=\\log_5(x-3)$의 정점·역함수·점근선·정의역·단조성을 검증한다.",
    "decisiveStep": "$y=\\log_5(x-3)$의 역함수가 $y=5^x+3$임을 확인해 ②가 참임을 판별한다.",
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
            "quote": "옳은 것은?"
          }
        ],
        "method": [
          {
            "term": "역함수",
            "src": "solution",
            "quote": "y=5^x+3의 y=x 대칭"
          }
        ],
        "given": [
          {
            "term": "로그함수",
            "src": "stem",
            "quote": "y=\\log_5(x-3)"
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
    "content": "$\\sqrt[3]{25\\sqrt{5}} \\times \\sqrt[3]{25} \\div \\sqrt{\\sqrt{3125}}$를 간단히 한 값을 $a$라 할 때, $a$가 $b$의 $12$제곱근 중 하나이면 $b$의 값은?",
    "choices": [
      "$\\sqrt{5}$",
      "$5$",
      "$25$",
      "$125$",
      "$625$"
    ],
    "answer": "④",
    "solution": "$\\begin{aligned} a &= \\sqrt[3]{5^2 \\cdot 5^{\\frac{1}{2}}} \\times \\sqrt[3]{5^2} \\div \\sqrt[4]{5^5} \\ &= 5^{\\frac{5}{6}} \\times 5^{\\frac{2}{3}} \\div 5^{\\frac{5}{4}} \\ &= 5^{\\frac{5}{6} + \\frac{4}{6} - \\frac{5}{4}} = 5^{\\frac{3}{2} - \\frac{5}{4}} = 5^{\\frac{1}{4}} \\end{aligned}$ $a$가 $b$의 $12$제곱근 중 하나이므로 $b = a^{12} = \\left(5^{\\frac{1}{4}}\\right)^{12} = 5^3 = 125$이다. 따라서 정답은 ④이다.",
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
    "difficultyReason": "복합 거듭제곱근을 유리수 지수로 변환해 계산한 뒤 $n$제곱근 정의로 역산하는 문항이다.",
    "level": "중",
    "primaryMethod": "모든 거듭제곱근을 밑 $5$의 유리수 지수로 고쳐 $a=5^{1/4}$을 구한 뒤 $b=a^{12}$을 계산한다.",
    "decisiveStep": "유리수 지수 통분으로 $a=5^{1/4}$을 얻고 $12$제곱하여 $b=125$를 구한다.",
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
            "quote": "b의 값은?"
          }
        ],
        "method": [
          {
            "term": "지수법칙",
            "src": "solution",
            "quote": "a=5^{1/4}"
          },
          {
            "term": "거듭제곱근",
            "src": "solution",
            "quote": "b=a^{12}=125"
          }
        ],
        "given": [
          {
            "term": "거듭제곱근",
            "src": "stem",
            "quote": "\\sqrt[3]{25\\sqrt{5}}\\times\\sqrt[3]{25}\\div\\sqrt{\\sqrt{3125}}"
          }
        ],
        "condition": [
          {
            "term": "거듭제곱근",
            "src": "stem",
            "quote": "b의 12제곱근"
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
      "$a < 0$일 때, $(\\sqrt[3]{-a})^3 = -a$",
      "$\\sqrt{64}$의 세제곱근은 $2$뿐이다.",
      "$n$이 짝수이고 $a > 0$일 때, $x^n = a$를 만족시키는 실수 $x$는 $2$개다.",
      "$(-4)^2$의 제곱근은 $\\pm 4$이다.",
      "$n$이 홀수일 때, $-5$의 $n$제곱근 중 실수인 것은 $-\\sqrt[n]{5}$이다."
    ],
    "answer": "②",
    "solution": "$\\begin{aligned} \\text{① } & (\\sqrt[3]{-a})^3 = -a \\text{ (참)} \\ \\text{② } & \\sqrt{64}=8\\text{의 세제곱근은 }x^3=8\\text{의 근이므로 실근 }2\\text{ 외에 허근 }2\\text{개도 존재해 총 }3\\text{개다. (거짓)} \\ \\text{③ } & n\\text{이 짝수이고 }a>0\\text{이면 실근은 }\\pm\\sqrt[n]{a}\\text{의 }2\\text{개다. (참)} \\ \\text{④ } & (-4)^2=16\\text{의 제곱근은 }\\pm 4\\text{이다. (참)} \\ \\text{⑤ } & n\\text{이 홀수일 때 }-5\\text{의 실수인 }n\\text{제곱근은 }\\sqrt[n]{-5}=-\\sqrt[n]{5}\\text{이다. (참)} \\end{aligned}$ 따라서 옳지 않은 것은 ②이다.",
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
    "difficultyReason": "'$n$제곱근'과 '$n$제곱근 중 실수인 것'의 개념 구분을 점검하는 함정 판별 문항이다.",
    "level": "중",
    "primaryMethod": "실수 $n$제곱근의 개수와 복소수 범위 $n$제곱근(허근 포함)의 차이를 5개 선지에서 판별한다.",
    "decisiveStep": "$\\sqrt{64}=8$의 세제곱근 중 '실수인 것'이 아닌 전체 세제곱근은 $3$개이므로 ②가 거짓임을 가려낸다.",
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
            "term": "거듭제곱근",
            "src": "solution",
            "quote": "세제곱근은 실근 1개와 허근 2개"
          }
        ],
        "given": [
          {
            "term": "거듭제곱근",
            "src": "stem",
            "quote": "\\sqrt{64}의 세제곱근"
          }
        ],
        "condition": []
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
    "content": "정의역이 $\\left\\{x\\,\\middle|\\, \\dfrac{1}{8} \\le x \\le 16\\right\\}$인 함수 $y = \\left|\\log_{\\frac{1}{2}} x\\right| + 3$의 최댓값과 최솟값의 합은?",
    "choices": [
      "$10$",
      "$11$",
      "$12$",
      "$13$",
      "$14$"
    ],
    "answer": "①",
    "solution": "$\\dfrac{1}{8} \\le x \\le 16$에서 $\\log_{\\frac{1}{2}} x$의 값의 범위는 $$\\log_{\\frac{1}{2}} 16 \\le \\log_{\\frac{1}{2}} x \\le \\log_{\\frac{1}{2}} \\frac{1}{8} \\implies -4 \\le \\log_{\\frac{1}{2}} x \\le 3$$ 따라서 $0 \\le \\left|\\log_{\\frac{1}{2}} x\\right| \\le 4$이므로 $$3 \\le \\left|\\log_{\\frac{1}{2}} x\\right| + 3 \\le 7$$ 최댓값은 $7$, 최솟값은 $3$이므로 합은 $7 + 3 = 10$이다. 따라서 정답은 ①이다.",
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
    "difficultyReason": "절댓값이 포함된 로그함수의 제한된 정의역에서의 최대·최소 합을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "주어진 정의역에서 $\\log_{1/2}x$의 치역 $[-4, 3]$을 먼저 구한 뒤 절댓값을 씌워 최대·최소를 구한다.",
    "decisiveStep": "$0\\le|\\log_{1/2}x|\\le 4$에서 최댓값 $7$($x=16$)과 최솟값 $3$($x=1$)을 구해 더한다.",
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
            "term": "합",
            "src": "stem",
            "quote": "최댓값과 최솟값의 합은?"
          }
        ],
        "method": [
          {
            "term": "최댓값",
            "src": "solution",
            "quote": "|\\log_{1/2}x|\\in[0,4]"
          }
        ],
        "given": [
          {
            "term": "로그함수",
            "src": "stem",
            "quote": "y=|\\log_{1/2}x|+3"
          }
        ],
        "condition": [
          {
            "term": "정의역",
            "src": "stem",
            "quote": "\\frac{1}{8}\\le x\\le 16"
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
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "category": "삼각함수",
    "tags": [
      "H22-A-04",
      "H22-A-04-TRIGONOMETRIC_BASIC",
      "H22-A-04-TRIGONOMETRIC_BASIC"
    ],
    "content": "중심각의 크기가 같고 중심이 $\\text{O}$인 두 부채꼴 $\\text{OAB}$, $\\text{OCD}$가 있다. 점 $\\text{C}$는 선분 $\\text{OA}$ 위에, 점 $\\text{D}$는 선분 $\\text{OB}$ 위에 있고 $\\overset{\\frown}{\\text{AB}} = 4\\pi$, $\\overset{\\frown}{\\text{CD}} = \\dfrac{8}{3}\\pi$이다. 두 호 $\\text{AB}$, $\\text{CD}$와 두 선분 $\\text{AC}$, $\\text{BD}$로 둘러싸인 색칠한 부분의 넓이가 $10\\pi$일 때, $\\angle\\text{AOB}$의 크기는?\n\n\n[그림]",
    "choices": [
      "$\\dfrac{\\pi}{3}$",
      "$\\dfrac{4}{9}\\pi$",
      "$\\dfrac{\\pi}{2}$",
      "$\\dfrac{5}{9}\\pi$",
      "$\\dfrac{2}{3}\\pi$"
    ],
    "answer": "②",
    "solution": "$\\angle\\text{AOB} = \\theta$, $\\overline{\\text{OA}} = R$, $\\overline{\\text{OC}} = r$이라 하면 $R\\theta = 4\\pi$, $r\\theta = \\dfrac{8}{3}\\pi$이므로 $$R = \\frac{4\\pi}{\\theta},\\qquad r = \\frac{8\\pi}{3\\theta}$$ 색칠한 부분의 넓이는 큰 부채꼴에서 작은 부채꼴의 넓이를 뺀 값이므로 $$\\frac{1}{2}(R^2 - r^2)\\theta = \\frac{1}{2}\\left(\\frac{16\\pi^2}{\\theta^2} - \\frac{64\\pi^2}{9\\theta^2}\\right)\\theta = \\frac{40\\pi^2}{9\\theta} = 10\\pi$$ 따라서 $\\theta = \\dfrac{40\\pi^2}{90\\pi} = \\dfrac{4}{9}\\pi$이므로 정답은 ②이다.",
    "questionPlan": {
      "status": "UNSUPPORTED",
      "reason": "동심 두 부채꼴 OAB, OCD 사이의 색칠된 환형 도형 그림이 필요함",
      "target": "중심 O를 공유하고 점 C는 OA 위, 점 D는 OB 위에 있으며 호 AB=4pi, 호 CD=8pi/3 사이가 색칠된 부채꼴 도형"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "호의 길이와 부채꼴 넓이 식 연립만으로 완결됨"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 호의 길이로 반지름을 소거해 중심각을 역산하는 3단계 부채꼴 도형 문항이다.",
    "level": "중",
    "primaryMethod": "두 반지름 $R, r$을 $\\theta$로 나타낸 뒤 부채꼴 넓이 차 공식 $\\frac{1}{2}(R^2-r^2)\\theta=10\\pi$에서 $\\theta$를 푼다.",
    "decisiveStep": "$\\frac{40\\pi^2}{9\\theta}=10\\pi$에서 중심각 $\\theta=\\frac{4}{9}\\pi$를 구한다.",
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
            "quote": "\\angle AOB의 크기는?"
          }
        ],
        "method": [
          {
            "term": "부채꼴",
            "src": "solution",
            "quote": "\\frac{1}{2}(R^2-r^2)\\theta=10\\pi"
          }
        ],
        "given": [
          {
            "term": "호",
            "src": "stem",
            "quote": "\\overset{\\frown}{AB}=4\\pi, \\overset{\\frown}{CD}=\\frac{8}{3}\\pi"
          }
        ],
        "condition": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "넓이가 10\\pi"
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
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "category": "삼각함수",
    "tags": [
      "H22-A-04",
      "H22-A-04-TRIGONOMETRIC_BASIC",
      "H22-A-04-TRIGONOMETRIC_BASIC"
    ],
    "content": "$0 < \\theta < \\dfrac{\\pi}{2}$일 때, $4\\tan\\theta\\cos^2\\theta$의 최댓값은?",
    "choices": [
      "$2$",
      "$1$",
      "$\\sqrt{2}$",
      "$\\sqrt{3}$",
      "$4$"
    ],
    "answer": "①",
    "solution": "$0 < \\theta < \\dfrac{\\pi}{2}$에서 $\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}$이므로 $$4\\tan\\theta\\cos^2\\theta = 4\\sin\\theta\\cos\\theta$$ 산술평균과 기하평균의 관계에 의하여 ($\\sin\\theta > 0$, $\\cos\\theta > 0$) $$4\\sin\\theta\\cos\\theta \\le 2(\\sin^2\\theta + \\cos^2\\theta) = 2$$ (등호는 $\\sin\\theta = \\cos\\theta$, 즉 $\\theta = \\dfrac{\\pi}{4}$일 때 성립) 따라서 최댓값은 $2$이므로 정답은 ①이다.",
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
    "difficultyReason": "삼각함수 상호관계로 식을 단순화한 뒤 산술·기하평균 부등식을 적용하는 문항이다.",
    "level": "중",
    "primaryMethod": "$\\tan\\theta=\\frac{\\sin\\theta}{\\cos\\theta}$로 정리해 $4\\sin\\theta\\cos\\theta$를 만든 뒤 $\\sin^2\\theta+\\cos^2\\theta=1$과 산술·기하평균으로 최댓값을 구한다.",
    "decisiveStep": "$2\\sin\\theta\\cos\\theta\\le \\sin^2\\theta+\\cos^2\\theta=1$을 이용해 최댓값 $2$를 얻는다.",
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
            "term": "최댓값",
            "src": "stem",
            "quote": "최댓값은?"
          }
        ],
        "method": [
          {
            "term": "삼각함수의상호관계",
            "src": "solution",
            "quote": "4\\tan\\theta\\cos^2\\theta=4\\sin\\theta\\cos\\theta"
          },
          {
            "term": "산술기하평균",
            "src": "solution",
            "quote": "4\\sin\\theta\\cos\\theta\\le 2(\\sin^2\\theta+\\cos^2\\theta)"
          }
        ],
        "given": [
          {
            "term": "삼각함수",
            "src": "stem",
            "quote": "4\\tan\\theta\\cos^2\\theta"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "0<\\theta<\\frac{\\pi}{2}"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/25_순천고_1학기_중간_고2_대수_유사3/q14-solution.svg",
    "solutionImageCaption": "제1사분면에서 두 배 각의 사인"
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
    "category": "지수함수",
    "tags": [
      "H22-A-02",
      "H22-A-02-EXPONENTIAL_FUNCTION",
      "H22-A-02-EXPONENTIAL_FUNCTION"
    ],
    "content": "$0 < a < 1$일 때, 함수 $y = a^{x^2 - 6x + 7}$의 최댓값이 $25$이다. 이때 $1 \\le x \\le 4$에서 이 함수의 최솟값을 $m$이라 할 때, $a + m$의 값은?",
    "choices": [
      "$\\dfrac{6}{25}$",
      "$\\dfrac{7}{25}$",
      "$\\dfrac{8}{25}$",
      "$\\dfrac{2}{5}$",
      "$\\dfrac{11}{25}$"
    ],
    "answer": "①",
    "solution": "지수 $g(x) = x^2 - 6x + 7 = (x - 3)^2 - 2$는 $x = 3$에서 최솟값 $-2$를 갖는다. $0 < a < 1$이므로 $y = a^{g(x)}$는 $g(x)$가 최소일 때 최대가 되어 $$a^{-2} = 25 \\implies a = \\frac{1}{5}\\quad(\\because\\ 0<a<1)$$ $1 \\le x \\le 4$에서 $g(x) = (x-3)^2 - 2$는 $x=1$일 때 최댓값 $g(1) = 1 - 6 + 7 = 2$를 갖는다. 따라서 최솟값 $m$은 $$m = \\left(\\frac{1}{5}\\right)^2 = \\frac{1}{25}$$ 이므로 $a + m = \\dfrac{1}{5} + \\dfrac{1}{25} = \\dfrac{6}{25}$이다. 따라서 정답은 ①이다.",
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
    "difficultyReason": "감소 지수함수의 합성 이차식 최대·최소가 반대로 대응되는 성질을 두 번 적용하는 문항이다.",
    "level": "중",
    "primaryMethod": "감소 지수함수($0<a<1$)의 최댓값은 지수 이차식의 최솟값 $-2$에서 나오므로 $a=\\frac{1}{5}$을 구한 뒤 $[1, 4]$에서 지수 최댓값으로 $m$을 구한다.",
    "decisiveStep": "$a^{-2}=25$에서 $a=\\frac{1}{5}$을 구하고, $[1, 4]$에서 $g(1)=2$로 최솟값 $m=\\frac{1}{25}$을 얻는다.",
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
            "quote": "a+m의 값은?"
          }
        ],
        "method": [
          {
            "term": "최댓값",
            "src": "solution",
            "quote": "a^{-2}=25"
          },
          {
            "term": "최솟값",
            "src": "solution",
            "quote": "g(1)=2 \\implies m=\\frac{1}{25}"
          }
        ],
        "given": [
          {
            "term": "지수함수",
            "src": "stem",
            "quote": "y=a^{x^2-6x+7}"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "0<a<1, 1\\le x\\le 4"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/25_순천고_1학기_중간_고2_대수_유사3/q15-solution.svg",
    "solutionImageCaption": "지수의 크기와 지수함수의 크기가 반대로 변한다"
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
    "content": "모든 정수 $m$, $n$과 모든 유리수 $p$, $q$에 대하여 두 집합 $$A = {a \\mid a\\text{는 } a^m \\div a^n = a^{m-n},\\ (a^m)^n = a^{mn}\\text{을 만족하는 실수}}$$ $$B = {a \\mid a\\text{는 } a^p \\div a^q = a^{p-q},\\ (a^p)^q = a^{pq}\\text{를 만족하는 실수}}$$ 에 관한 설명으로 옳지 않은 것은?",
    "choices": [
      "$0 \\notin A$",
      "$\\dfrac{1}{9} \\in B$",
      "$-5 \\notin B$",
      "$-\\sqrt{2} \\in A$",
      "$B \\subset A$는 거짓이다."
    ],
    "answer": "⑤",
    "solution": "정수 지수의 지수법칙이 성립하는 밑의 조건은 $a \\neq 0$이므로 $A = {a \\mid a \\neq 0\\text{인 실수}}$이다. 유리수 지수의 지수법칙이 성립하는 밑의 조건은 $a > 0$이므로 $B = {a \\mid a > 0\\text{인 실수}}$이다. 따라서 $B \\subset A$는 참이므로 옳지 않은 설명은 ⑤이다.",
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
    "difficultyReason": "지수의 확장에 따른 밑 조건 변화($0$ 제외 $\\to$ 양수)를 집합 포함 관계로 묻는 문항이다.",
    "level": "중",
    "primaryMethod": "정수 지수법칙의 밑 조건($a\\neq 0$)과 유리수 지수법칙의 밑 조건($a>0$)을 집합으로 비교한다.",
    "decisiveStep": "$A=\\mathbb{R}\\setminus\\{0\\}$, $B=(0,\\infty)$이므로 $B\\subset A$가 참임을 근거로 ⑤가 틀렸음을 판별한다.",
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
            "term": "성질",
            "src": "stem",
            "quote": "옳지 않은 것은?"
          }
        ],
        "method": [
          {
            "term": "지수법칙",
            "src": "solution",
            "quote": "A=\\{a\\ne 0\\}, B=\\{a>0\\}"
          }
        ],
        "given": [
          {
            "term": "집합",
            "src": "stem",
            "quote": "집합 A, B"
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
    "hold": ""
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
    "standardUnitKey": "H22-A-02",
    "subUnitKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "conceptClusterKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "category": "지수함수",
    "tags": [
      "H22-A-02",
      "H22-A-02-EXPONENTIAL_FUNCTION",
      "H22-A-02-EXPONENTIAL_FUNCTION"
    ],
    "content": "$2005$년부터 $2025$년까지 운영된 어떤 회사의 매출액은 이 기간 동안 매년 $20%$씩 증가했다고 한다. $2005$년에 이 회사의 매출액이 $100$억 원이었을 때, 이 회사의 매출액이 처음으로 $1000$억 원 이상이 되었던 해는? (단, $\\log 2 = 0.30$, $\\log 3 = 0.48$로 계산한다.)",
    "choices": [
      "$2016$년",
      "$2017$년",
      "$2018$년",
      "$2019$년",
      "$2020$년"
    ],
    "answer": "③",
    "solution": "$2005$년으로부터 $n$년 후의 매출액은 $100 \\times (1.2)^n$억 원이므로 $$100 \\times (1.2)^n \\ge 1000 \\implies (1.2)^n \\ge 10$$ 양변에 상용로그를 취하면 $$n \\log\\frac{12}{10} \\ge 1 \\implies n(2\\log 2 + \\log 3 - 1) \\ge 1$$ $$n(0.60 + 0.48 - 1) = 0.08n \\ge 1 \\implies n \\ge \\frac{100}{8} = 12.5$$ 따라서 최소 자연수는 $n = 13$이므로 처음으로 $1000$억 원 이상이 된 해는 $2005 + 13 = 2018$년이다. 따라서 정답은 ③이다.",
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
    "difficultyReason": "지수 증가 실생활 식에 상용로그 근삿값을 대입해 연도를 구하는 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "매년 $20\\%$ 증가 모델 $100(1.2)^n\\ge 1000$을 세워 상용로그로 최소 자연수 $n$을 구한다.",
    "decisiveStep": "$\\log(1.2)=2\\log 2+\\log 3-1=0.08$로 나누어 $n\\ge 12.5\\implies n=13$을 구한다.",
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
    "crossConceptKeys": [
      "H22-A-01-EXPONENT_LOG"
    ],
    "conditionKeys": [],
    "integrationPattern": "CONCEPT_EMBEDDED",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "처음으로 1000억 원 이상이 되었던 해는?"
          }
        ],
        "method": [
          {
            "term": "지수부등식",
            "src": "solution",
            "quote": "(1.2)^n\\ge 10"
          },
          {
            "term": "상용로그",
            "src": "solution",
            "quote": "\\log 1.2=0.08"
          }
        ],
        "given": [
          {
            "term": "비율",
            "src": "stem",
            "quote": "매년 20%씩 증가"
          }
        ],
        "condition": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "\\log 2=0.30, \\log 3=0.48"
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
    "standardUnitKey": "H22-A-02",
    "subUnitKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "conceptClusterKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "category": "지수함수",
    "tags": [
      "H22-A-02",
      "H22-A-02-EXPONENTIAL_FUNCTION",
      "H22-A-02-EXPONENTIAL_FUNCTION"
    ],
    "content": "$x > 0$에서 부등식 $$x^{x^2 + 3} \\le x^{8x - 9}$$ 을 만족하는 모든 정수 $x$들의 집합을 $A$라 하고, 연립부등식 $$\\begin{cases} 2^{3x-3} \\ge 4^x \\\\ 3^2(\\sqrt{3})^x \\ge (\\sqrt{9})^{x-1} \\end{cases}$$ 을 만족하는 모든 정수 $x$들의 집합을 $B$라 하자. 이때 $A \\cap B$의 모든 원소의 합은?",
    "choices": [
      "$12$",
      "$14$",
      "$15$",
      "$16$",
      "$18$"
    ],
    "answer": "⑤",
    "solution": "1. 집합 $A$ 구하기 ($x > 0$인 정수 $x$):\n* $x = 1$일 때: $1^4 \\le 1^{-1}$ ($1 \\le 1$, 성립)\n* $x > 1$일 때 ($x \\ge 2$): 밑이 $1$보다 크므로 지수 부등호 방향이 유지되어 $$x^2 + 3 \\le 8x - 9 \\implies x^2 - 8x + 12 = (x - 2)(x - 6) \\le 0 \\implies 2 \\le x \\le 6$$ 따라서 $A = {1, 2, 3, 4, 5, 6}$이다.\n2. 집합 $B$ 구하기:\n* $2^{3x-3} \\ge 2^{2x} \\implies 3x - 3 \\ge 2x \\implies x \\ge 3$\n* $3^{2 + \\frac{x}{2}} \\ge 3^{x-1} \\implies 2 + \\frac{x}{2} \\ge x - 1 \\implies \\frac{x}{2} \\le 3 \\implies x \\le 6$ 따라서 $B = {3, 4, 5, 6}$이다. 그러므로 $A \\cap B = {3, 4, 5, 6}$이고, 모든 원소의 합은 $3 + 4 + 5 + 6 = 18$이다. 따라서 정답은 ⑤이다.",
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
    "difficultyReason": "밑에 변수가 포함된 지수부등식의 케이스 분류와 연립 지수부등식을 결합한 문항이다.",
    "level": "중",
    "primaryMethod": "밑에 미지수가 있는 지수부등식을 $x=1$과 $x>1$로 나누어 집합 $A$를 구하고 연립 지수부등식으로 $B$를 구해 교집합을 합산한다.",
    "decisiveStep": "$x=1$ 성립과 $x>1$에서 $2\\le x\\le 6$을 구하고, $B=\\{3,4,5,6\\}$과의 교집합 합 $18$을 얻는다.",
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
            "term": "합",
            "src": "stem",
            "quote": "A\\cap B의 모든 원소의 합은?"
          }
        ],
        "method": [
          {
            "term": "지수부등식",
            "src": "solution",
            "quote": "x=1, x>1 경우분류"
          },
          {
            "term": "교집합",
            "src": "solution",
            "quote": "A\\cap B=\\{3,4,5,6\\}"
          }
        ],
        "given": [
          {
            "term": "지수부등식",
            "src": "stem",
            "quote": "x^{x^2+3}\\le x^{8x-9}"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "x>0"
          },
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
    "solutionImage": "assets/images/25_순천고_1학기_중간_고2_대수_유사3/q18-solution.svg",
    "solutionImageCaption": "두 집합에 함께 속하는 정수"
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
    "standardUnitKey": "H22-A-02",
    "subUnitKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "conceptClusterKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "category": "지수함수",
    "tags": [
      "H22-A-02",
      "H22-A-02-EXPONENTIAL_FUNCTION",
      "H22-A-02-EXPONENTIAL_FUNCTION"
    ],
    "content": "방정식 $(4^x + 4^{-x}) - k(2^x + 2^{-x}) + 15 = 0$이 실근을 갖지 않고, 아래 <조건>을 만족시키는 모든 자연수 $k$의 값의 합은? <조건> $x^2 - 2(2^k - 1)x + 2(2^k + 7) \\le 0$을 만족하는 실수 $x$가 존재한다.",
    "choices": [
      "$18$",
      "$20$",
      "$22$",
      "$24$",
      "$25$"
    ],
    "answer": "⑤",
    "solution": "1. $t = 2^x + 2^{-x}$라 하면 산술평균과 기하평균의 관계에 의해 $t \\ge 2$이고 $4^x + 4^{-x} = t^2 - 2$이다. 주어진 방정식은 $t^2 - kt + 13 = 0$이 $t \\ge 2$인 실근을 갖지 않아야 한다. $t \\ge 2$에서 $k = t + \\dfrac{13}{t}$의 최솟값은 산술평균과 기하평균의 관계에 의해 $t = \\sqrt{13}$ ($>2$)일 때 $2\\sqrt{13}$이다. 따라서 방정식이 실근을 갖지 않으려면 $k < 2\\sqrt{13} = \\sqrt{52}$여야 하므로 자연수 $k \\le 7$이다.\n2. <조건>의 이차부등식이 해를 가지려면 판별식 $D \\ge 0$이어야 한다. $$\\frac{D}{4} = (2^k - 1)^2 - 2(2^k + 7) = (2^k)^2 - 4 \\cdot 2^k - 13 \\ge 0$$ $u = 2^k$ ($u > 0$)이라 하면 $u^2 - 4u - 13 \\ge 0 \\implies u \\ge 2 + \\sqrt{17} \\approx 6.123$이다. $2^2 = 4 < 6.123 < 8 = 2^3$이므로 $k \\ge 3$이다. 1), 2)를 모두 만족시키는 자연수 $k$는 $3, 4, 5, 6, 7$이고, 그 합은 $3 + 4 + 5 + 6 + 7 = 25$이다. 따라서 정답은 ⑤이다.",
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
    "difficultyReason": "치환 범위 $t\\ge 2$에서의 유리함수 최솟값과 지수 이차부등식 판별식을 결합한 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "$t=2^x+2^{-x}\\ge 2$로 치환해 $k<t+\\frac{13}{t}$의 최솟값 조건을 구하고, 이차부등식 해 존재 조건 $D\\ge 0$과 연립한다.",
    "decisiveStep": "$t=\\sqrt{13}>2$에서 최솟값 $2\\sqrt{13}$($k\\le 7$)과 $2^k\\ge 2+\\sqrt{17}$($k\\ge 3$)을 결합해 합 $25$를 구한다.",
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
            "quote": "모든 자연수 k의 값의 합은?"
          }
        ],
        "method": [
          {
            "term": "산술기하평균",
            "src": "solution",
            "quote": "t+\\frac{13}{t}\\ge 2\\sqrt{13}"
          },
          {
            "term": "판별식",
            "src": "solution",
            "quote": "\\frac{D}{4}\\ge 0"
          }
        ],
        "given": [
          {
            "term": "지수방정식",
            "src": "stem",
            "quote": "(4^x+4^{-x})-k(2^x+2^{-x})+15=0"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "자연수 k"
          },
          {
            "term": "실근",
            "src": "stem",
            "quote": "실근을 갖지 않고"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/25_순천고_1학기_중간_고2_대수_유사3/q19-solution.svg",
    "solutionImageCaption": "두 조건을 동시에 만족하는 자연수"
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
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_LOG",
    "category": "로그",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "지구에서의 거리가 $d$파섹인 별의 절대 등급을 $M$, 겉보기 등급을 $m$이라 하면 다음과 같은 식이 성립한다. $$M = m - 5(\\log d - 1)$$ 지구와의 거리가 $\\dfrac{25}{4}$파섹이고 겉보기 등급이 $5$인 별의 절대 등급을 $M_A$, 지구와의 거리가 $\\dfrac{1}{16}$파섹이고 겉보기 등급이 $2$인 별의 절대 등급을 $M_B$라 할 때, $M_B - M_A$의 값은?",
    "choices": [
      "$-7$",
      "$-3$",
      "$7$",
      "$10$",
      "$13$"
    ],
    "answer": "③",
    "solution": "$\\begin{aligned} M_A &= 5 - 5\\left(\\log\\frac{25}{4} - 1\\right) \\ M_B &= 2 - 5\\left(\\log\\frac{1}{16} - 1\\right) \\end{aligned}$ 두 식을 변끼리 빼면 $$\\begin{aligned} M_B - M_A &= (2 - 5) - 5\\left(\\log\\frac{1}{16} - \\log\\frac{25}{4}\\right) \\ &= -3 + 5\\log\\left(\\frac{25}{4} \\times 16\\right) \\ &= -3 + 5\\log 100 = -3 + 5 \\times 2 = 7 \\end{aligned}$$ 따라서 정답은 ③이다.",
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
    "difficultyReason": "상용로그 실생활 공식에서 두 조건의 차를 로그 나눗셈으로 간단히 처리하는 문항이다.",
    "level": "중",
    "primaryMethod": "두 별의 등급 식을 직접 빼어 $\\log(d_A/d_B)=\\log 100=2$로 소거 계산한다.",
    "decisiveStep": "$\\frac{25}{4}\\div\\frac{1}{16}=100$을 로그 뺄셈으로 묶어 $-3+5(2)=7$을 구한다.",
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
            "quote": "M_B-M_A의 값은?"
          }
        ],
        "method": [
          {
            "term": "상용로그",
            "src": "solution",
            "quote": "5\\log(\\frac{25}{4}\\times 16)=5\\log 100"
          }
        ],
        "given": [
          {
            "term": "상용로그",
            "src": "stem",
            "quote": "M=m-5(\\log d-1)"
          }
        ],
        "condition": [
          {
            "term": "조건",
            "src": "stem",
            "quote": "d_A=\\frac{25}{4}, d_B=\\frac{1}{16}"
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
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "category": "삼각함수",
    "tags": [
      "H22-A-04",
      "H22-A-04-TRIGONOMETRIC_BASIC",
      "H22-A-04-TRIGONOMETRIC_BASIC"
    ],
    "content": "각 $\\theta$를 나타내는 동경과 각 $3\\theta$를 나타내는 동경이 $y$축에 대하여 대칭이고 $\\sin\\theta > 0$, $\\cos\\theta < 0$일 때, $\\tan\\left(\\theta + \\dfrac{7}{12}\\pi\\right)$의 값을 구하는 과정을 풀이 과정과 함께 서술하시오. (단, $0 < \\theta < 2\\pi$이다.)",
    "choices": [],
    "answer": "$\\sqrt{3}$",
    "solution": "두 동경 $\\theta$와 $3\\theta$가 $y$축에 대하여 대칭이므로 $$\\theta + 3\\theta = (2n + 1)\\pi\\quad(n\\text{은 정수}) \\implies \\theta = \\frac{2n + 1}{4}\\pi$$ $0 < \\theta < 2\\pi$이므로 가능한 $\\theta$는 $\\dfrac{\\pi}{4},\\ \\dfrac{3}{4}\\pi,\\ \\dfrac{5}{4}\\pi,\\ \\dfrac{7}{4}\\pi$이다. 이 중 $\\sin\\theta > 0$, $\\cos\\theta < 0$인 각은 제$2$사분면의 각 $\\theta = \\dfrac{3}{4}\\pi$이다. 따라서 $$\\tan\\left(\\theta + \\frac{7}{12}\\pi\\right) = \\tan\\left(\\frac{3}{4}\\pi + \\frac{7}{12}\\pi\\right) = \\tan\\frac{4}{3}\\pi = \\tan\\left(\\pi + \\frac{\\pi}{3}\\right) = \\tan\\frac{\\pi}{3} = \\sqrt{3}$$ 이다.",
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
    "difficultyReason": "두 동경의 $y$축 대칭 일반각 식과 사분면 부호·각 변환을 결합한 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$y$축 대칭 동경 관계식 $4\\theta=(2n+1)\\pi$와 제2사분면 조건으로 $\\theta=\\frac{3}{4}\\pi$를 확정한 뒤 탄젠트 값을 구한다.",
    "decisiveStep": "$\\sin\\theta>0, \\cos\\theta<0$에서 $\\theta=\\frac{3}{4}\\pi$를 고르고 $\\tan\\frac{4}{3}\\pi=\\sqrt{3}$을 계산한다.",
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
            "term": "값",
            "src": "stem",
            "quote": "\\tan(\\theta+\\frac{7}{12}\\pi)의 값을"
          }
        ],
        "method": [
          {
            "term": "대칭성",
            "src": "solution",
            "quote": "\\theta+3\\theta=(2n+1)\\pi"
          },
          {
            "term": "삼각함수의성질",
            "src": "solution",
            "quote": "\\tan(\\pi+\\frac{\\pi}{3})=\\sqrt{3}"
          }
        ],
        "given": [
          {
            "term": "일반각",
            "src": "stem",
            "quote": "\\theta와 3\\theta가 y축 대칭"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "stem",
            "quote": "\\sin\\theta>0, \\cos\\theta<0"
          },
          {
            "term": "범위",
            "src": "stem",
            "quote": "0<\\theta<2\\pi"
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
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_LOG",
    "category": "로그",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "$1$이 아닌 서로 다른 $14$개의 자연수들의 집합 $$S = {a_1,\\ a_2,\\ a_3,\\ \\dots,\\ a_{14}}$$ 이 다음 조건을 만족시킨다고 하자. ($a_1 < a_2 < \\dots < a_{14}$) <조건> 모든 $i = 2, 3, 4, \\dots, 14$에 대하여 $\\dfrac{a_i}{a_1} \\in S$ 이때 $\\log_{a_1} a_2 + \\log_{a_1} a_3 + \\cdots + \\log_{a_1} a_{14}$의 값을 구하는 과정을 풀이 과정과 함께 서술하시오.",
    "choices": [],
    "answer": "$104$",
    "solution": "$a_1 > 1$이고 $a_1 < a_2 < a_3 < \\cdots < a_{14}$이므로 $$1 < \\frac{a_2}{a_1} < \\frac{a_3}{a_1} < \\cdots < \\frac{a_{14}}{a_1} < a_{14}$$ 이다. 따라서 서로 다른 $13$개의 수 $\\dfrac{a_2}{a_1},\\ \\dfrac{a_3}{a_1},\\ \\dots,\\ \\dfrac{a_{14}}{a_1}$은 모두 집합 $S$의 원소이면서 $a_{14}$보다 작으므로, 집합 ${a_1,\\ a_2,\\ \\dots,\\ a_{13}}$과 일치해야 한다. 크기 순서대로 비교하면 $$\\frac{a_2}{a_1} = a_1,\\quad \\frac{a_3}{a_1} = a_2,\\quad \\dots,\\quad \\frac{a_{14}}{a_1} = a_{13}$$ 즉, 모든 $k = 1, 2, \\dots, 14$에 대하여 $a_k = a_1^k$이다. 따라서 $$\\sum_{i=2}^{14} \\log_{a_1} a_i = \\sum_{i=2}^{14} i = 2 + 3 + \\cdots + 14 = \\frac{13 \\times (2 + 14)}{2} = 104$$ 이다.",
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
    "difficultyReason": "집합의 원소 크기 순서를 이용해 등비수열 $a_k=a_1^k$ 구조를 논증해야 하는 고난도 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "$a_i/a_1$이 $a_{14}$보다 작은 $13$개의 서로 다른 $S$의 원소임을 이용해 $a_k=a_1^k$을 귀납적으로 도출한다.",
    "decisiveStep": "$a_2/a_1<\\dots<a_{14}/a_1<a_{14}$가 $\\{a_1,\\dots,a_{13}\\}$과 같아짐을 보여 $\\sum_{i=2}^{14}i=104$를 구한다.",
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
      "format": "서술형",
      "slots": {
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "\\log_{a_1}a_2+\\cdots+\\log_{a_1}a_{14}의 값을"
          }
        ],
        "method": [
          {
            "term": "비율",
            "src": "solution",
            "quote": "\\frac{a_i}{a_1}=a_{i-1}\\implies a_k=a_1^k"
          }
        ],
        "given": [
          {
            "term": "집합",
            "src": "stem",
            "quote": "S=\\{a_1, a_2, \\dots, a_{14}\\}"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "1이 아닌 서로 다른 14개의 자연수"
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
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_LOG",
    "category": "지수",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "$1$이 아닌 양의 실수 $a$, $b$와 자연수 $m$, $n$이 아래의 조건을 만족할 때, 순서쌍 $(m,\\ n)$의 개수를 구하는 과정을 풀이 과정과 함께 서술하시오. (가) $a^m = b^n$ (나) $a^{12}b = a^m$",
    "choices": [],
    "answer": "$6$",
    "solution": "조건 (나)에서 $b = a^{m-12}$이다. 이를 조건 (가)에 대입하면 $$a^m = \\left(a^{m-12}\\right)^n = a^{(m-12)n}$$ $a > 0$, $a \\neq 1$이므로 지수가 같아야 한다. $$\\begin{aligned} m &= (m - 12)n \\ mn - 12n - m &= 0 \\ (m - 12)(n - 1) &= 12 \\end{aligned}$$ $m$, $n$이 자연수이고 $n - 1 \\ge 0$이므로 $n - 1$은 $12$의 양의 약수여야 한다. $$n - 1 \\in {1,\\ 2,\\ 3,\\ 4,\\ 6,\\ 12}$$ 각각에 대하여 $m = 12 + \\dfrac{12}{n-1}$은 모두 자연수이다. ($b = a^{m-12} \\neq 1$ 자동 성립) 따라서 순서쌍 $(m,\\ n)$의 개수는 $6$개다.",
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
    "difficultyReason": "지수 등식에서 문자를 소거해 자연수 부정방정식 약수 개수로 연결하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "(나)에서 $b=a^{m-12}$를 구해 (가)에 대입하고 지수 등식을 부정방정식 $(m-12)(n-1)=12$로 변형한다.",
    "decisiveStep": "$a\\neq 1$ 조건으로 지수를 같게 두고 $(m-12)(n-1)=12$의 양의 약수 $6$개를 센다.",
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
      "format": "서술형",
      "slots": {
        "goal": [
          {
            "term": "개수",
            "src": "stem",
            "quote": "순서쌍 (m, n)의 개수를"
          }
        ],
        "method": [
          {
            "term": "지수법칙",
            "src": "solution",
            "quote": "b=a^{m-12}"
          },
          {
            "term": "약수",
            "src": "solution",
            "quote": "(m-12)(n-1)=12"
          }
        ],
        "given": [
          {
            "term": "지수",
            "src": "stem",
            "quote": "a^m=b^n, a^{12}b=a^m"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "자연수 m, n"
          },
          {
            "term": "실수",
            "src": "stem",
            "quote": "1이 아닌 양의 실수 a, b"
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
    "standardUnitKey": "H22-A-03",
    "subUnitKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "conceptClusterKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "category": "로그함수",
    "tags": [
      "H22-A-03",
      "H22-A-03-LOGARITHMIC_FUNCTION",
      "H22-A-03-LOGARITHMIC_FUNCTION"
    ],
    "content": "두 함수 $y = a^{x-3}$, $y = \\log_a(x-3)$의 그래프와 직선 $y = -x + 9$의 교점을 각각 $\\text{A}$, $\\text{B}$라 하고, 직선 $y = -x + 9$와 $y$축의 교점을 $\\text{C}$라 하자. 세 점 $\\text{C},\\text{A},\\text{B}$가 이 순서로 놓이고 $\\overline{\\text{AB}} : \\overline{\\text{AC}} = 2 : 5$이다. 이때 $a$의 값을 구하는 과정을 풀이 과정과 함께 서술하시오. (단, $a > 1$)",
    "choices": [],
    "answer": "$2$",
    "solution": "점 $\\text{A}$의 좌표를 $(t,\\ 9 - t)$ ($t > 0$)이라 하면 $\\text{A}$는 곡선 $y = a^{x-3}$ 위의 점이므로 $$9 - t = a^{t-3} \\implies t - 3 = \\log_a(9 - t)$$ 따라서 점 $\\text{B}'(12 - t,\\ t - 3)$은 $(12 - t) - 3 = 9 - t$이므로 $y = \\log_a(x-3)$ 위의 점이고, 동시에 $(12 - t) + (t - 3) = 9$이므로 직선 $y = -x + 9$ 위의 점이다. 즉, $\\text{B}(12 - t,\\ t - 3)$이다. (두 곡선은 직선 $y = x - 3$에 대하여 대칭이고 직선 $y = -x + 9$는 이에 수직이다.) 직선 $y = -x + 9$와 $y$축의 교점은 $\\text{C}(0,\\ 9)$이다. 세 점 $\\text{C}(0, 9)$, $\\text{A}(t, 9-t)$, $\\text{B}(12-t, t-3)$은 모두 기울기가 $-1$인 직선 위에 있으므로 길이의 비는 $x$좌표의 차의 비와 같다. 주어진 순서에서 $12-t>t>0$이므로 $12-2t>0$이다. $$\\overline{\\text{AB}} : \\overline{\\text{AC}} = (12 - 2t) : t = 2 : 5$$ $$2t = 5(12 - 2t) \\implies 12t = 60 \\implies t = 5$$ 따라서 $\\text{A}(5,\\ 4)$이고, 이를 $y = a^{x-3}$에 대입하면 $$4 = a^{5-3} = a^2 \\implies a = 2\\quad(\\because\\ a > 1)$$ 이다.",
    "questionPlan": {
      "status": "UNSUPPORTED",
      "reason": "직선 y=x-3에 대하여 대칭인 지수함수 y=a^{x-3}과 로그함수 y=log_a(x-3)이 직선 y=-x+9와 만나는 점 A, B 및 y절편 C를 나타낸 좌표평면 그림이 필요함",
      "target": "제1사분면에서 y=a^{x-3}과 y=log_a(x-3)(a>1)의 그래프, 직선 y=-x+9와의 교점 A, B 및 y축 교점 C(0, 9)를 표시한 좌표평면 그림"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "직선 y=x-3 대칭성과 x좌표 비례식만으로 완결됨"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "동일 평행이동된 지수·로그 곡선의 대칭선 $y=x-3$을 찾아 내분비로 좌표를 결정하는 고난도 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "$y=a^{x-3}$과 $y=\\log_a(x-3)$의 직선 $y=x-3$ 대칭성으로 $\\text{B}(12-t, t-3)$을 구하고 $x$좌표 길이 비 $2:5$로 $t$와 $a$를 구한다.",
    "decisiveStep": "$A(t, 9-t)$에서 $B(12-t, t-3)$을 도출해 $(12-2t):t=2:5\\implies t=5$를 구하는 것이 핵심이다.",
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
            "quote": "a의 값을"
          }
        ],
        "method": [
          {
            "term": "대칭성",
            "src": "solution",
            "quote": "y=x-3 대칭"
          },
          {
            "term": "비율",
            "src": "solution",
            "quote": "(12-2t):t=2:5"
          }
        ],
        "given": [
          {
            "term": "지수함수",
            "src": "stem",
            "quote": "y=a^{x-3}"
          },
          {
            "term": "로그함수",
            "src": "stem",
            "quote": "y=\\log_a(x-3)"
          },
          {
            "term": "직선",
            "src": "stem",
            "quote": "y=-x+9"
          }
        ],
        "condition": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "a>1"
          },
          {
            "term": "비율",
            "src": "stem",
            "quote": "\\overline{AB}:\\overline{AC}=2:5"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "image": "assets/images/25_순천고_1학기_중간_고2_대수_유사3/q24-problem.svg",
    "imageAlt": "감소하는 직선 위에 y절편 C, 지수곡선 교점 A, 로그곡선 교점 B가 차례로 놓인다. 두 곡선의 밑과 세 점의 좌표는 표시하지 않는다.",
    "solutionImage": "assets/images/25_순천고_1학기_중간_고2_대수_유사3/q24-solution.svg",
    "solutionImageCaption": "이동된 대칭축과 현의 중점"
  }
];
