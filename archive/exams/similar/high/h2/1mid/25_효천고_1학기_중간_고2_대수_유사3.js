/* 25_효천고_1학기_중간_고2_대수_유사2 */
window.examTitle = "25_효천고_1학기_중간_고2_대수_유사3";
window.examDisplayTitle = "25_효천고_1학기_중간_고2_대수_유사3";
window.examMeta = {
  "stem": "25_효천고_1학기_중간_고2_대수_유사3",
  "sourceArchiveFile": "original/high/h2/1mid/25_효천고_1학기_중간_고2_대수.js",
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
    "content": "각 행의 주어진 식을 $a^x=N\\iff x=\\log_a N$을 이용해 바꿀 때, 같은 번호의 보기가 빈칸에 들어갈 것으로 옳은 것은? (단, $a>0$, $a\\ne1$, $N>0$)\n\n① $4^3=64$ ↔ 빈칸\n② $3=\\log_5 125$ ↔ 빈칸\n③ $3^{-2}=\\dfrac19$ ↔ 빈칸\n④ $\\left(\\dfrac15\\right)^{-2}=25$ ↔ 빈칸\n⑤ $27^{1/3}=3$ ↔ 빈칸",
    "choices": [
      "$4 = \\log_3 64$",
      "$3^5 = 125$",
      "$3 = \\log_{-2}\\dfrac{1}{9}$",
      "$-2 = \\log_{\\frac{1}{5}} 25$",
      "$\\dfrac{1}{3} = \\log_3 27$"
    ],
    "answer": "④",
    "solution": "$a^x = N \\iff x = \\log_a N$을 각 행에 적용하면: - ① $4^3 = 64 \\iff 3 = \\log_4 64$ (거짓) - ② $3 = \\log_5 125 \\iff 5^3 = 125$ (거짓) - ③ $3^{-2} = \\frac{1}{9} \\iff -2 = \\log_3\\frac{1}{9}$ (거짓) - ④ $\\left(\\frac{1}{5}\\right)^{-2} = 25 \\iff -2 = \\log_{\\frac{1}{5}} 25$ (참) - ⑤ $27^{\\frac{1}{3}} = 3 \\iff \\frac{1}{3} = \\log_{27} 3$ (거짓) 따라서 옳은 것은 ④이다.",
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
    "difficultyReason": "지수와 로그의 정의 변환에서 밑과 지수·진수 위치를 정확히 구별하는 1단계 문항이다.",
    "level": "하",
    "primaryMethod": "지수와 로그의 상호 변환 정의 $a^x=N\\iff x=\\log_a N$을 표의 5개 행에 각각 대조해 옳은 것을 고른다.",
    "decisiveStep": "밑 $\\frac{1}{5}$, 지수 $-2$, 진수 $25$의 위치가 정확히 대응된 ④만 참임을 확인한다.",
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
      "format": "판별형",
      "slots": {
        "goal": [
          {
            "term": "성질",
            "src": "stem",
            "quote": "빈칸에 들어갈 것으로 옳은 것은?"
          }
        ],
        "method": [
          {
            "term": "로그",
            "src": "solution",
            "quote": "a^x=N\\iff x=\\log_a N"
          }
        ],
        "given": [
          {
            "term": "지수",
            "src": "stem",
            "quote": "4^3=64, (1/5)^{-2}=25"
          }
        ],
        "condition": [
          {
            "term": "양수",
            "src": "stem",
            "quote": "a>0, a\\neq 1, N>0"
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
    "content": "다음 선지 중 나머지 넷과 다른 값을 갖는 것은? (단, $a$, $b$, $c > 0$, $a$, $b$, $c \\neq 1$)",
    "choices": [
      "$19^0$",
      "$\\log_9 1$",
      "$\\sqrt{5} \\times 5^{-\\frac{1}{2}}$",
      "$\\dfrac{1}{\\log_3 3}$",
      "$\\log_a b \\times \\log_b c \\times \\log_c a$"
    ],
    "answer": "②",
    "solution": "$\\begin{aligned} \\text{① } & 19^0 = 1 \\ \\text{② } & \\log_9 1 = 0 \\ \\text{③ } & \\sqrt{5}\\times 5^{-\\frac{1}{2}} = 5^{\\frac{1}{2}-\\frac{1}{2}} = 5^0 = 1 \\ \\text{④ } & \\frac{1}{\\log_3 3} = \\frac{1}{1} = 1 \\ \\text{⑤ } & \\log_a b \\times \\log_b c \\times \\log_c a = 1 \\end{aligned}$ 따라서 나머지 넷과 다른 값을 갖는 것은 ②이다.",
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
    "difficultyReason": "지수와 로그에서 값이 $0$ 또는 $1$이 되는 기본 항등식을 비교하는 1단계 문항이다.",
    "level": "하",
    "primaryMethod": "0제곱·로그의 기본 성질·밑변환 순환 곱으로 다섯 선지의 값을 $1$과 $0$으로 계산해 비교한다.",
    "decisiveStep": "$\\log_9 1=0$만 $0$이고 나머지 네 식은 모두 $1$임을 확인한다.",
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
            "term": "값",
            "src": "stem",
            "quote": "나머지 넷과 다른 값을 갖는 것은?"
          }
        ],
        "method": [
          {
            "term": "로그",
            "src": "solution",
            "quote": "\\log_9 1=0"
          }
        ],
        "given": [
          {
            "term": "지수",
            "src": "stem",
            "quote": "19^0, \\sqrt{5}\\times 5^{-1/2}"
          },
          {
            "term": "로그",
            "src": "stem",
            "quote": "\\log_9 1, \\log_a b\\log_b c\\log_c a"
          }
        ],
        "condition": [
          {
            "term": "양수",
            "src": "stem",
            "quote": "a,b,c>0, a,b,c\\neq 1"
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
    "content": "다음 상용로그표를 보고 구한 $\\log 2.12$의 값은?\n\n\n\n\n\t0\n\t1\n\t2\n\t3\n\t2.0\n\t0.3010\n\t0.3032\n\t0.3054\n\t0.3075\n\t2.1\n\t0.3222\n\t0.3243\n\t0.3263\n\t0.3284\n\t2.2\n\t0.3424\n\t0.3444\n\t0.3464\n\t0.3483\n\t2.3\n\t0.3617\n\t0.3636\n\t0.3655\n\t0.3674",
    "choices": [
      "$0.3243$",
      "$0.3263$",
      "$0.3284$",
      "$0.3464$",
      "$0.3054$"
    ],
    "answer": "②",
    "solution": "상용로그표에서 왼쪽 열 $2.1$과 위쪽 행 $2$가 만나는 칸의 값을 읽으면 $$\\log 2.12 = 0.3263$$ 따라서 정답은 ②이다.",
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
    "difficultyReason": "상용로그표의 행·열을 직접 읽어 함숫값을 찾는 단순 확인 문항이다.",
    "level": "하",
    "primaryMethod": "상용로그표에서 행 $2.1$과 열 $2$의 교차 값을 읽는다.",
    "decisiveStep": "$2.1$행 $2$열의 값 $0.3263$을 읽는다.",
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
            "quote": "\\log 2.12의 값은?"
          }
        ],
        "method": [
          {
            "term": "상용로그",
            "src": "solution",
            "quote": "0.3263"
          }
        ],
        "given": [
          {
            "term": "상용로그",
            "src": "stem",
            "quote": "\\log 2.12"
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
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_LOG",
    "category": "로그",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "어느 지역의 해저에서 일어난 지진의 규모를 $M$, 지진으로 발생하는 해일의 최고 높이를 $H\\text{ m}$라고 하면 $$M = \\log H + 6.2$$ 인 관계가 성립한다고 한다. 해일의 최고 높이가 $100\\text{ m}$일 때, 지진 규모 $M$은?",
    "choices": [
      "$6.2$",
      "$7.2$",
      "$7.8$",
      "$8.0$",
      "$8.2$"
    ],
    "answer": "⑤",
    "solution": "$H = 100$을 대입하면 $$M = \\log 100 + 6.2 = 2 + 6.2 = 8.2$$ 따라서 정답은 ⑤이다.",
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
    "difficultyReason": "실생활 상용로그 식에 $10^2$ 수치를 직접 대입하는 1단계 문항이다.",
    "level": "하",
    "primaryMethod": "주어진 상용로그 관계식 $M=\\log H+6.2$에 $H=100$을 대입해 $M$을 계산한다.",
    "decisiveStep": "$\\log 100=2$를 더해 $8.2$를 얻는다.",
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
            "quote": "지진 규모 M은?"
          }
        ],
        "method": [
          {
            "term": "상용로그",
            "src": "solution",
            "quote": "\\log 100+6.2=8.2"
          }
        ],
        "given": [
          {
            "term": "상용로그",
            "src": "stem",
            "quote": "M=\\log H+6.2"
          }
        ],
        "condition": [
          {
            "term": "조건",
            "src": "stem",
            "quote": "H=100"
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
    "standardUnitKey": "H22-A-02",
    "subUnitKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "conceptClusterKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "category": "지수함수",
    "tags": [
      "H22-A-02",
      "H22-A-02-EXPONENTIAL_FUNCTION",
      "H22-A-02-EXPONENTIAL_FUNCTION"
    ],
    "content": "점근선이 직선 $y = 4$이고 점 $\\left(0,\\ \\dfrac{13}{3}\\right)$을 지나며, $x$의 값이 증가할 때 $y$의 값도 증가하는 그래프의 식으로 옳은 것은?\n\n\n[그림]",
    "choices": [
      "$y = 3^{x-1} + 4$",
      "$y = x^2 - 3x + 4$",
      "$y = \\left(\\dfrac{1}{3}\\right)^{x-1} + 4$",
      "$y = \\log_3(x - 4)$",
      "$y = \\log_{\\frac{1}{3}}(x - 4)$"
    ],
    "answer": "①",
    "solution": "점근선이 직선 $y = 4$이고 증가하는 지수함수는 $y = a^{x-p} + 4$ ($a > 1$) 꼴이다. ① $y = 3^{x-1} + 4$는 밑이 $3 > 1$이므로 증가함수이고 점근선이 $y = 4$이며, $x = 0$일 때 $y = 3^{-1} + 4 = \\dfrac{13}{3}$을 지난다. 따라서 옳은 것은 ①이다.",
    "questionPlan": {
      "status": "UNSUPPORTED",
      "reason": "점근선 y=4와 y절편 (0, 13/3)을 지나는 증가하는 지수함수 그래프가 필요함",
      "target": "수평 점근선 y=4(점선) 위쪽에서 (0, 13/3)을 지나며 증가하는 지수함수 y=3^{x-1}+4의 그래프"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "점근선과 단조성, y절편 대입만으로 완결됨"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수함수 그래프의 점근선·증가성·$y$절편을 확인해 식을 찾는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "수평 점근선 $y=4$, 증가 단조성, $y$절편 $(0, \\frac{13}{3})$ 조건으로 5개 식을 검증한다.",
    "decisiveStep": "$3^{-1}+4=\\frac{13}{3}$과 밑 $3>1$을 동시에 만족하는 ①을 선택한다.",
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
      "format": "판별형",
      "slots": {
        "goal": [
          {
            "term": "지수함수",
            "src": "stem",
            "quote": "그래프의 식으로 옳은 것은?"
          }
        ],
        "method": [
          {
            "term": "점근선",
            "src": "solution",
            "quote": "y=4"
          },
          {
            "term": "지수함수",
            "src": "solution",
            "quote": "3^{-1}+4=\\frac{13}{3}"
          }
        ],
        "given": [
          {
            "term": "점근선",
            "src": "stem",
            "quote": "y=4"
          },
          {
            "term": "점",
            "src": "stem",
            "quote": "(0, \\frac{13}{3})"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "",
    "image": "assets/images/25_효천고_1학기_중간_고2_대수_유사3/q05-problem.svg",
    "imageAlt": "증가하는 곡선이 점 (0,13/3)을 지나고 수평 점근선 y=4에 접근한다. 선택지의 식이나 밑은 적지 않았다."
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
    "content": "다음 표에서 같은 번호의 보기가 빈칸에 들어갈 값으로 옳은 것은?\n\n\n60분법\n\t$0^\\circ$\n\t$30^\\circ$\n\t$45^\\circ$\n\t$90^\\circ$\n\t$120^\\circ$\n\t$135^\\circ$\n\t$180^\\circ$\n\t호도법\n\t0\n\t①\n\t②\n\t③\n\t④\n\t⑤\n\t$\\pi$",
    "choices": [
      "$\\dfrac{\\pi}{5}$",
      "$\\dfrac{\\pi}{3}$",
      "$\\dfrac{2}{3}\\pi$",
      "$\\dfrac{5}{6}\\pi$",
      "$\\dfrac{3}{4}\\pi$"
    ],
    "answer": "⑤",
    "solution": "육십분법 각도를 호도법으로 환산하면: - ① $30^\\circ = \\frac{\\pi}{6}$ - ② $45^\\circ = \\frac{\\pi}{4}$ - ③ $90^\\circ = \\frac{\\pi}{2}$ - ④ $120^\\circ = \\frac{2}{3}\\pi$ - ⑤ $135^\\circ = 135 \\times \\frac{\\pi}{180} = \\frac{3}{4}\\pi$ 따라서 빈칸에 들어갈 값으로 옳은 것은 ⑤이다.",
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
    "difficultyReason": "주요 특수각의 육십분법과 호도법 대응을 확인하는 1단계 문항이다.",
    "level": "하",
    "primaryMethod": "육십분법 특수각을 호도법($180^\\circ=\\pi$)으로 환산해 표의 빈칸 ①~⑤ 중 일치하는 것을 고른다.",
    "decisiveStep": "$135^\\circ=\\frac{3}{4}\\pi$인 ⑤만 정확히 대응됨을 확인한다.",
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
      "format": "판별형",
      "slots": {
        "goal": [
          {
            "term": "호도법",
            "src": "stem",
            "quote": "빈칸에 들어갈 값으로 옳은 것은?"
          }
        ],
        "method": [
          {
            "term": "호도법",
            "src": "solution",
            "quote": "135^\\circ=\\frac{3}{4}\\pi"
          }
        ],
        "given": [
          {
            "term": "호도법",
            "src": "stem",
            "quote": "30^\\circ, 45^\\circ, 90^\\circ, 120^\\circ, 135^\\circ"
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
    "content": "다음 중 함수 $y = 5^{-x} - 4$에 대한 설명으로 옳지 않은 것은?",
    "choices": [
      "그래프는 점 $(0,\\ -3)$을 지난다.",
      "정의역은 실수 전체의 집합이다.",
      "그래프는 함수 $y = 5^x$의 그래프를 $x$축에 대하여 대칭이동한 후 $y$축의 방향으로 $-4$만큼 평행이동한 것과 같다.",
      "$x$의 값이 증가하면 $y$의 값은 감소한다.",
      "그래프의 점근선은 직선 $y = -4$이다."
    ],
    "answer": "③",
    "solution": "$y = 5^x$의 그래프를 $x$축에 대하여 대칭이동하면 $y = -5^x$이고, 이를 $y$축의 방향으로 $-4$만큼 평행이동하면 $y = -5^x - 4$가 된다. 주어진 함수 $y = 5^{-x} - 4$는 $y = 5^x$을 $y$축에 대하여 대칭이동한 후 $y$축의 방향으로 $-4$만큼 평행이동한 그래프이다. 따라서 옳지 않은 설명은 ③이다.",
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
    "difficultyReason": "지수함수의 $y$축 대칭이동과 $x$축 대칭이동 구분을 묻는 개념 판별 문항이다.",
    "level": "하",
    "primaryMethod": "$y=5^{-x}-4$의 정점·정의역·대칭이동·감소성·점근선을 차례로 검증한다.",
    "decisiveStep": "$x\\mapsto -x$ 변환은 $x$축 대칭이 아니라 $y$축 대칭이므로 ③이 거짓임을 가려낸다.",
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
            "term": "대칭이동",
            "src": "solution",
            "quote": "y축 대칭이동"
          }
        ],
        "given": [
          {
            "term": "지수함수",
            "src": "stem",
            "quote": "y=5^{-x}-4"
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
    "content": "$16^{\\frac{3}{4}} \\times \\left(\\dfrac{1}{3}\\right)^{-1} \\times \\left(\\log_{25} 5 + 5^{\\log_5 1}\\right) \\times 2\\cos\\dfrac{\\pi}{3}$의 값은?",
    "choices": [
      "$24$",
      "$30$",
      "$36$",
      "$42$",
      "$48$"
    ],
    "answer": "③",
    "solution": "$\\begin{aligned} 16^{\\frac{3}{4}} &= (2^4)^{\\frac{3}{4}} = 2^3 = 8 \\ \\left(\\frac{1}{3}\\right)^{-1} &= 3 \\ \\log_{25} 5 + 5^{\\log_5 1} &= \\frac{1}{2} + 1 = \\frac{3}{2} \\ 2\\cos\\frac{\\pi}{3} &= 2 \\times \\frac{1}{2} = 1 \\end{aligned}$ 따라서 구하는 값은 $8 \\times 3 \\times \\dfrac{3}{2} \\times 1 = 36$이므로 정답은 ③이다.",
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
    "difficultyReason": "지수·로그·삼각함수 특수각의 기본 값을 복합 곱셈으로 계산하는 2단계 문항이다.",
    "level": "하",
    "primaryMethod": "유리수 지수·음의 지수·로그 성질·특수각 삼각비 네 항을 각각 계산해 곱한다.",
    "decisiveStep": "$8\\times 3\\times \\frac{3}{2}\\times 1=36$을 계산한다.",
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
    "crossConceptKeys": [
      "H22-A-04-TRIGONOMETRIC_BASIC"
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
            "quote": "값은?"
          }
        ],
        "method": [
          {
            "term": "지수법칙",
            "src": "solution",
            "quote": "16^{3/4}=8"
          },
          {
            "term": "로그",
            "src": "solution",
            "quote": "\\log_{25}5=\\frac{1}{2}"
          }
        ],
        "given": [
          {
            "term": "지수",
            "src": "stem",
            "quote": "16^{3/4}\\times (1/3)^{-1}"
          },
          {
            "term": "삼각함수",
            "src": "stem",
            "quote": "2\\cos\\frac{\\pi}{3}"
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
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "category": "삼각함수",
    "tags": [
      "H22-A-04",
      "H22-A-04-TRIGONOMETRIC_BASIC",
      "H22-A-04-TRIGONOMETRIC_BASIC"
    ],
    "content": "중심이 $\\text{O}$이고 중심각의 크기가 $\\dfrac{2}{3}\\pi$인 두 부채꼴 $\\text{OAB}$, $\\text{OCD}$에서 점 $\\text{A}$는 선분 $\\text{OC}$ 위에, 점 $\\text{B}$는 선분 $\\text{OD}$ 위에 있다. 두 부채꼴 $\\text{OAB}$, $\\text{OCD}$의 반지름의 길이가 각각 $3\\text{ cm}$, $9\\text{ cm}$일 때, 색칠한 부분(도형 $\\text{ABDC}$)의 넓이는?\n\n\n[그림]",
    "choices": [
      "$21\\pi$",
      "$24\\pi$",
      "$27\\pi$",
      "$30\\pi$",
      "$36\\pi$"
    ],
    "answer": "②",
    "solution": "큰 부채꼴 $\\text{OCD}$의 넓이에서 작은 부채꼴 $\\text{OAB}$의 넓이를 빼면 $$\\begin{aligned} S &= \\frac{1}{2} \\times 9^2 \\times \\frac{2}{3}\\pi - \\frac{1}{2} \\times 3^2 \\times \\frac{2}{3}\\pi \\ &= \\frac{1}{2} \\times (81 - 9) \\times \\frac{2}{3}\\pi = 72 \\times \\frac{\\pi}{3} = 24\\pi \\end{aligned}$$ 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "UNSUPPORTED",
      "reason": "중심각 2pi/3을 공유하고 반지름이 각각 3, 9인 두 부채꼴 OAB, OCD 사이의 부채 모양 도형 그림이 필요함",
      "target": "중심 O, 중심각 2pi/3을 공유하는 반지름 3인 부채꼴 OAB와 반지름 9인 부채꼴 OCD 사이의 색칠된 부채꼴 환형 도형"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 부채꼴 넓이 차 공식 대입만으로 완결됨"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "동심 두 부채꼴의 넓이 차를 호도법 공식으로 계산하는 기본 도형 문항이다.",
    "level": "하",
    "primaryMethod": "큰 부채꼴 넓이에서 작은 부채꼴 넓이를 빼는 식 $\\frac{1}{2}(R^2-r^2)\\theta$에 반지름 $9, 3$과 각 $\\frac{2}{3}\\pi$를 대입한다.",
    "decisiveStep": "$\\frac{1}{2}(81-9)\\cdot\\frac{2}{3}\\pi=24\\pi$를 계산한다.",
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
            "quote": "색칠한 부분의 넓이는?"
          }
        ],
        "method": [
          {
            "term": "부채꼴",
            "src": "solution",
            "quote": "\\frac{1}{2}(9^2-3^2)\\cdot\\frac{2}{3}\\pi"
          }
        ],
        "given": [
          {
            "term": "부채꼴",
            "src": "stem",
            "quote": "반지름 3, 9, 중심각 \\frac{2}{3}\\pi"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "",
    "image": "assets/images/25_효천고_1학기_중간_고2_대수_유사3/q09-problem.svg",
    "imageAlt": "반지름 3과 9이고 중심각 2π/3을 공유하는 두 부채꼴이다. 두 원호 사이를 칠하고 넓이는 쓰지 않았다."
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
    "standardUnitKey": "H22-A-02",
    "subUnitKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "conceptClusterKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "category": "지수함수",
    "tags": [
      "H22-A-02",
      "H22-A-02-EXPONENTIAL_FUNCTION",
      "H22-A-02-EXPONENTIAL_FUNCTION"
    ],
    "content": "정의역이 ${x \\mid -1 \\le x \\le 1}$일 때, 두 함수 $y = 4^{-x} + 3$의 최댓값을 $a$, $y = \\log_2(3x + 5) + 4$의 최댓값을 $b$라 하자. $a + b$의 값은?",
    "choices": [
      "$14$",
      "$12$",
      "$11$",
      "$10$",
      "$9$"
    ],
    "answer": "①",
    "solution": "$-1 \\le x \\le 1$에서:\n\n\n1. $y = 4^{-x} + 3$은 감소함수이므로 $x = -1$일 때 최댓값 $a = 4^1 + 3 = 7$을 갖는다.\n2. $y = \\log_2(3x + 5) + 4$는 증가함수이므로 $x = 1$일 때 최댓값 $b = \\log_2 8 + 4 = 3 + 4 = 7$을 갖는다. 따라서 $a + b = 7 + 7 = 14$이므로 정답은 ①이다.",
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
    "difficultyReason": "감소 지수함수와 증가 로그함수의 닫힌구간 최댓값을 각각 구해 더하는 2단계 문항이다.",
    "level": "하",
    "primaryMethod": "감소 지수함수는 왼쪽 끝점 $x=-1$, 증가 로그함수는 오른쪽 끝점 $x=1$에서 최댓값을 가짐을 이용해 $a, b$를 구한다.",
    "decisiveStep": "$a=4^1+3=7$과 $b=\\log_2 8+4=7$을 구해 합 $14$를 얻는다.",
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
    "crossConceptKeys": [
      "H22-A-03-LOGARITHMIC_FUNCTION"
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
            "quote": "a+b의 값은?"
          }
        ],
        "method": [
          {
            "term": "최댓값",
            "src": "solution",
            "quote": "a=7, b=7"
          }
        ],
        "given": [
          {
            "term": "지수함수",
            "src": "stem",
            "quote": "y=4^{-x}+3"
          },
          {
            "term": "로그함수",
            "src": "stem",
            "quote": "y=\\log_2(3x+5)+4"
          }
        ],
        "condition": [
          {
            "term": "정의역",
            "src": "stem",
            "quote": "-1\\le x\\le 1"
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
    "standardUnitKey": "H22-A-02",
    "subUnitKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "conceptClusterKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "category": "지수함수",
    "tags": [
      "H22-A-02",
      "H22-A-02-EXPONENTIAL_FUNCTION",
      "H22-A-02-EXPONENTIAL_FUNCTION"
    ],
    "content": "함수 $y = 5^{|x - 3|} + 2$의 그래프와 직선 $y = k$가 만나지 않을 때, 실수 $k$의 값의 범위로 옳은 것은?",
    "choices": [
      "$k < 3$",
      "$k \\le 3$",
      "$k < 2$",
      "$k \\le 2$",
      "$k = 3$"
    ],
    "answer": "①",
    "solution": "$|x - 3| \\ge 0$이므로 모든 실수 $x$에 대하여 $5^{|x-3|} \\ge 5^0 = 1$이다. 따라서 함수 $y = 5^{|x-3|} + 2$의 치역은 ${y \\mid y \\ge 3}$이다. 직선 $y = k$가 이 그래프와 만나지 않으려면 $k < 3$이어야 한다. 따라서 정답은 ①이다.",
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
    "difficultyReason": "절댓값 지수함수의 최솟값 경계($y=3$)에서 등호 포함 여부를 정확히 판별하는 문항이다.",
    "level": "중",
    "primaryMethod": "$|x-3|\\ge 0$으로부터 함수의 최솟값 $3$과 치역 $y\\ge 3$을 구해 교점이 없는 $k$ 범위를 정한다.",
    "decisiveStep": "$k=3$일 때는 $(3, 3)$에서 만나므로 등호가 빠진 $k<3$을 선택한다.",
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
            "term": "범위",
            "src": "stem",
            "quote": "실수 k의 값의 범위로 옳은 것은?"
          }
        ],
        "method": [
          {
            "term": "최솟값",
            "src": "solution",
            "quote": "5^{|x-3|}+2\\ge 3"
          }
        ],
        "given": [
          {
            "term": "지수함수",
            "src": "stem",
            "quote": "y=5^{|x-3|}+2"
          },
          {
            "term": "직선",
            "src": "stem",
            "quote": "y=k"
          }
        ],
        "condition": [
          {
            "term": "교점",
            "src": "stem",
            "quote": "만나지 않을 때"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/25_효천고_1학기_중간_고2_대수_유사3/q11-solution.svg",
    "solutionImageCaption": "두 지수 가지가 만나는 최저 높이"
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
    "content": "$\\dfrac{\\pi}{2} < \\theta < \\pi$인 $\\theta$에 대하여 $\\sin\\theta = \\dfrac{\\sqrt{5}}{4}$일 때, $\\cos\\theta$의 값은?",
    "choices": [
      "$\\dfrac{\\sqrt{11}}{4}$",
      "$\\dfrac{\\sqrt{5}}{4}$",
      "$-\\dfrac{\\sqrt{5}}{4}$",
      "$-\\dfrac{\\sqrt{11}}{4}$",
      "$-\\dfrac{3}{4}$"
    ],
    "answer": "④",
    "solution": "$\\dfrac{\\pi}{2} < \\theta < \\pi$는 제$2$사분면이므로 $\\cos\\theta < 0$이다. $$\\cos\\theta = -\\sqrt{1 - \\sin^2\\theta} = -\\sqrt{1 - \\frac{5}{16}} = -\\frac{\\sqrt{11}}{4}$$ 따라서 정답은 ④이다.",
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
    "difficultyReason": "피타고라스 항등식과 제2사분면 부호 판정을 바로 적용하는 1단계 문항이다.",
    "level": "하",
    "primaryMethod": "$\\sin^2\\theta+\\cos^2\\theta=1$과 제2사분면 음수 부호로 $\\cos\\theta$를 계산한다.",
    "decisiveStep": "제2사분면에서 $\\cos\\theta<0$임을 적용해 $-\\frac{\\sqrt{11}}{4}$을 얻는다.",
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
            "quote": "\\cos\\theta의 값은?"
          }
        ],
        "method": [
          {
            "term": "삼각함수의상호관계",
            "src": "solution",
            "quote": "\\cos\\theta=-\\sqrt{1-\\sin^2\\theta}"
          }
        ],
        "given": [
          {
            "term": "삼각함수",
            "src": "stem",
            "quote": "\\sin\\theta=\\frac{\\sqrt{5}}{4}"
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
    "hold": "",
    "solutionImage": "assets/images/25_효천고_1학기_중간_고2_대수_유사3/q12-solution.svg",
    "solutionImageCaption": "제2사분면에서는 코사인이 음수"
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
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "category": "삼각함수의 그래프",
    "tags": [
      "H22-A-04",
      "H22-A-04-TRIGONOMETRIC_GRAPH",
      "H22-A-04-TRIGONOMETRIC_GRAPH"
    ],
    "content": "함수 $y = a\\sin\\dfrac{\\pi}{4b}x$의 최댓값은 $5$이고 주기는 $8$이다. 두 양수 $a$, $b$의 합 $a + b$의 값은?",
    "choices": [
      "$4$",
      "$5$",
      "$5.5$",
      "$6.5$",
      "$6$"
    ],
    "answer": "⑤",
    "solution": "$a > 0$, $b > 0$이므로 최댓값은 $a = 5$이고, 주기는 $$\\frac{2\\pi}{\\frac{\\pi}{4b}} = 8b = 8 \\implies b = 1$$ 따라서 $a + b = 5 + 1 = 6$이므로 정답은 ⑤이다.",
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
    "difficultyReason": "사인 함수의 최댓값과 주기 공식을 바로 적용하는 1단계 문항이다.",
    "level": "하",
    "primaryMethod": "사인 함수의 진폭 $a=5$와 주기 공식 $\\frac{2\\pi}{\\pi/(4b)}=8$에서 $a, b$를 각각 구한다.",
    "decisiveStep": "$8b=8\\implies b=1$과 $a=5$를 더해 $6$을 얻는다.",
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
            "quote": "a+b의 값은?"
          }
        ],
        "method": [
          {
            "term": "주기",
            "src": "solution",
            "quote": "\\frac{2\\pi}{\\pi/(4b)}=8"
          },
          {
            "term": "최댓값",
            "src": "solution",
            "quote": "a=5"
          }
        ],
        "given": [
          {
            "term": "삼각함수",
            "src": "stem",
            "quote": "y=a\\sin\\frac{\\pi}{4b}x"
          }
        ],
        "condition": [
          {
            "term": "양수",
            "src": "stem",
            "quote": "두 양수 a, b"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/25_효천고_1학기_중간_고2_대수_유사3/q13-solution.svg",
    "solutionImageCaption": "높이 5이고 가로로 8마다 되풀이되는 파형"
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
    "content": "$\\sin\\theta + \\cos\\theta = \\dfrac{1}{4}$일 때, $\\sin\\theta - \\cos\\theta$의 값은? (단, $\\sin\\theta < \\cos\\theta$)",
    "choices": [
      "$-\\dfrac{7}{4}$",
      "$-\\dfrac{\\sqrt{15}}{4}$",
      "$\\dfrac{\\sqrt{15}}{4}$",
      "$-\\dfrac{\\sqrt{31}}{4}$",
      "$\\dfrac{\\sqrt{31}}{4}$"
    ],
    "answer": "④",
    "solution": "$\\sin\\theta + \\cos\\theta = \\dfrac{1}{4}$의 양변을 제곱하면 $$\\sin^2\\theta + 2\\sin\\theta\\cos\\theta + \\cos^2\\theta = \\frac{1}{16}$$ $1 + 2\\sin\\theta\\cos\\theta = \\dfrac{1}{16}$이므로 $2\\sin\\theta\\cos\\theta = -\\dfrac{15}{16}$이다. 따라서 $$(\\sin\\theta - \\cos\\theta)^2 = 1 - 2\\sin\\theta\\cos\\theta = 1 - \\left(-\\frac{15}{16}\\right) = \\frac{31}{16}$$ $\\sin\\theta < \\cos\\theta$에서 $\\sin\\theta - \\cos\\theta < 0$이므로 $$\\sin\\theta - \\cos\\theta = -\\frac{\\sqrt{31}}{4}$$ 따라서 정답은 ④이다.",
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
    "difficultyReason": "삼각함수의 합과 곱 관계로 차의 값과 부호를 결정하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "합의 제곱에서 $2\\sin\\theta\\cos\\theta$를 구한 뒤 차의 제곱과 부호 조건 $\\sin\\theta<\\cos\\theta$를 적용한다.",
    "decisiveStep": "$(\\sin\\theta-\\cos\\theta)^2=\\frac{31}{16}$에서 음수 부호를 택해 $-\\frac{\\sqrt{31}}{4}$을 얻는다.",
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
            "term": "곱셈공식",
            "src": "solution",
            "quote": "(\\sin\\theta-\\cos\\theta)^2=1-2\\sin\\theta\\cos\\theta"
          }
        ],
        "given": [
          {
            "term": "삼각함수",
            "src": "stem",
            "quote": "\\sin\\theta+\\cos\\theta=\\frac{1}{4}"
          }
        ],
        "condition": [
          {
            "term": "부등식",
            "src": "stem",
            "quote": "\\sin\\theta<\\cos\\theta"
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
    "score": 4.5,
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
    "content": "다음 함수 중 주기가 나머지 넷과 다른 것은?",
    "choices": [
      "$y = \\sin 3x + 1$",
      "$y = \\left|\\cos\\dfrac{3}{2}x\\right|$",
      "$y = 2\\cos x - 1$",
      "$y = \\sqrt{2}\\tan\\dfrac{3}{2}x$",
      "$y = \\cos 3x + 2$"
    ],
    "answer": "③",
    "solution": "각 함수의 주기를 구하면 다음과 같다.\n\n\n* ① $y = \\sin 3x + 1$의 주기: $\\dfrac{2\\pi}{3}$\n* ② $y = \\left|\\cos\\dfrac{3}{2}x\\right|$의 주기: $\\dfrac{1}{2} \\times \\dfrac{2\\pi}{\\frac{3}{2}} = \\dfrac{2\\pi}{3}$\n* ③ $y = 2\\cos x - 1$의 주기: $2\\pi$\n* ④ $y = \\sqrt{2}\\tan\\dfrac{3}{2}x$의 주기: $\\dfrac{\\pi}{\\frac{3}{2}} = \\dfrac{2\\pi}{3}$\n* ⑤ $y = \\cos 3x + 2$의 주기: $\\dfrac{2\\pi}{3}$ 따라서 주기가 나머지 넷과 다른 것은 ③이다.",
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
    "difficultyReason": "절댓값이 포함된 삼각함수와 탄젠트 함수의 주기를 함께 비교하는 판별 문항이다.",
    "level": "중",
    "primaryMethod": "사인·코사인·절댓값 코사인·탄젠트 5개 함수의 주기를 각각 계산해 비교한다.",
    "decisiveStep": "①, ②, ④, ⑤의 주기는 모두 $\\frac{2\\pi}{3}$이고 ③만 $2\\pi$임을 확인한다.",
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
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "판별형",
      "slots": {
        "goal": [
          {
            "term": "주기",
            "src": "stem",
            "quote": "주기가 나머지 넷과 다른 것은?"
          }
        ],
        "method": [
          {
            "term": "주기",
            "src": "solution",
            "quote": "\\frac{2\\pi}{3}, 2\\pi"
          }
        ],
        "given": [
          {
            "term": "삼각함수",
            "src": "stem",
            "quote": "y=\\sin 3x+1, y=|\\cos\\frac{3}{2}x|, y=2\\cos x-1"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": ""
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
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "category": "삼각함수",
    "tags": [
      "H22-A-04",
      "H22-A-04-TRIGONOMETRIC_BASIC",
      "H22-A-04-TRIGONOMETRIC_BASIC"
    ],
    "content": "그림과 같이 반지름의 길이가 $1$이고 중심각의 크기가 $\\dfrac{\\pi}{2}$인 부채꼴 $\\text{OPQ}$에서 호 $\\text{PQ}$를 $11$등분하는 각 점을 점 $\\text{P}$에서 가까운 순서대로 $\\text{P}_1$, $\\text{P}_2$, $\\cdots$, $\\text{P}_{10}$이라 하자. 각 점 $\\text{P}_k$ ($k = 1,\\ 2,\\ \\cdots,\\ 10$)에서 선분 $\\text{OP}$에 내린 수선의 발을 $\\text{Q}_k$라 할 때, $$\\overline{\\text{OQ}_1}^2 + \\overline{\\text{OQ}_2}^2 + \\cdots + \\overline{\\text{OQ}_{10}}^2$$ 의 값은?\n\n\n[그림]",
    "choices": [
      "$4$",
      "$\\dfrac{9}{2}$",
      "$\\dfrac{11}{2}$",
      "$5$",
      "$6$"
    ],
    "answer": "④",
    "solution": "$\\angle \\text{POQ} = \\dfrac{\\pi}{2}$를 $11$등분한 한 각을 $\\theta = \\dfrac{\\pi}{22}$라 하면, $$\\overline{\\text{OQ}_k} = \\cos(k\\theta) \\quad (k = 1,\\ 2,\\ \\cdots,\\ 10)$$ 이고 $11\\theta = \\dfrac{\\pi}{2}$이므로 $\\cos\\left(\\dfrac{\\pi}{2} - k\\theta\\right) = \\sin(k\\theta)$이다. 즉, $k$와 $11 - k$를 짝지으면 $$\\overline{\\text{OQ}_k}^2 + \\overline{\\text{OQ}_{11-k}}^2 = \\cos^2(k\\theta) + \\sin^2(k\\theta) = 1$$ 따라서 $$\\sum_{k=1}^{10} \\overline{\\text{OQ}_k}^2 = \\sum_{k=1}^{5} \\left(\\overline{\\text{OQ}_k}^2 + \\overline{\\text{OQ}_{11-k}}^2\\right) = 5 \\times 1 = 5$$ 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "UNSUPPORTED",
      "reason": "반지름 1인 사분원 OPQ의 호 PQ를 11등분한 점 P_k와 수선의 발 Q_k를 나타낸 그림이 필요함",
      "target": "반지름 1인 사분원 OPQ에서 호 PQ를 11등분한 점 P_1~P_10과 선분 OP에 내린 수선의 발 Q_1~Q_10 도형"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "여각 대칭과 제곱합 항등식으로 완결됨"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사분원 호 등분점의 정사영 길이를 여각 공식과 피타고라스 항등식으로 짝지어 합산하는 문항이다.",
    "level": "중",
    "primaryMethod": "각 $\\theta=\\frac{\\pi}{22}$에 대해 $\\overline{\\text{OQ}_k}=\\cos(k\\theta)$로 나타낸 뒤 여각 대칭 $\\cos((11-k)\\theta)=\\sin(k\\theta)$로 짝지어 합한다.",
    "decisiveStep": "$k$와 $11-k$ 쌍마다 $\\cos^2(k\\theta)+\\sin^2(k\\theta)=1$이 되어 총 $5$쌍의 합 $5$를 얻는다.",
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
            "term": "합",
            "src": "stem",
            "quote": "\\overline{OQ_1}^2+\\cdots+\\overline{OQ_{10}}^2의 값은?"
          }
        ],
        "method": [
          {
            "term": "여각",
            "src": "solution",
            "quote": "\\cos(\\frac{\\pi}{2}-k\\theta)=\\sin(k\\theta)"
          },
          {
            "term": "삼각함수의상호관계",
            "src": "solution",
            "quote": "\\cos^2(k\\theta)+\\sin^2(k\\theta)=1"
          }
        ],
        "given": [
          {
            "term": "사분원",
            "src": "stem",
            "quote": "반지름 1, 중심각 \\frac{\\pi}{2}"
          },
          {
            "term": "호",
            "src": "stem",
            "quote": "호 PQ를 11등분"
          }
        ],
        "condition": [
          {
            "term": "선분",
            "src": "stem",
            "quote": "수선의 발 Q_k"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/25_효천고_1학기_중간_고2_대수_유사3/q16-solution.svg",
    "solutionImageCaption": "서로 여각인 두 등분점의 한 쌍"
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
    "content": "$a > 3$인 실수 $a$와 $a \\le x < a^2$인 실수 $x$에 대하여 세 수 $$A = (\\log_a x)^2,\\quad B = \\log_a(x^2),\\quad C = \\log_a(\\log_a x)$$ 의 대소 관계로 옳은 것은?",
    "choices": [
      "$A < B < C$",
      "$C < A < B$",
      "$C < B < A$",
      "$B < A < C$",
      "$A < C < B$"
    ],
    "answer": "②",
    "solution": "$t = \\log_a x$라 하면 $a > 3 > 1$이고 $a \\le x < a^2$이므로 $1 \\le t < 2$이다. 세 수를 $t$로 나타내면 $$A = t^2,\\quad B = 2t,\\quad C = \\log_a t$$\n\n\n1. $1 \\le t < 2$에서 $t(t - 2) < 0$이므로 $t^2 < 2t$, 즉 $A < B$이다.\n2. $a > 3$이고 $1 \\le t < 2 < a$이므로 $0 = \\log_a 1 \\le \\log_a t < \\log_a a = 1$이다. 반면 $A = t^2 \\ge 1$이므로 $C < 1 \\le A$이다. 따라서 $C < A < B$이므로 정답은 ②이다.",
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
    "difficultyReason": "치환 범위 $1\\le t<2$와 밑 $a>3$ 조건을 결합해 세 로그식의 대소를 비교하는 문항이다.",
    "level": "중",
    "primaryMethod": "$t=\\log_a x$($1\\le t<2$)로 치환해 $A=t^2$, $B=2t$, $C=\\log_a t$의 범위를 비교한다.",
    "decisiveStep": "$0\\le C<1\\le A=t^2<2t=B$ 부등식 사슬을 세워 $C<A<B$를 얻는다.",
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
            "term": "대소비교",
            "src": "stem",
            "quote": "대소 관계로 옳은 것은?"
          }
        ],
        "method": [
          {
            "term": "치환",
            "src": "solution",
            "quote": "t=\\log_a x"
          },
          {
            "term": "로그함수",
            "src": "solution",
            "quote": "0\\le\\log_a t<1"
          }
        ],
        "given": [
          {
            "term": "로그",
            "src": "stem",
            "quote": "(\\log_a x)^2, \\log_a(x^2), \\log_a(\\log_a x)"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "a>3, a\\le x<a^2"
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
    "content": "두 집합 $$A_{25} = {\\log_{25} 1,\\ \\log_{25} 2,\\ \\log_{25} 3,\\ \\cdots,\\ \\log_{25} 200},$$ $$A_{5^k} = {\\log_{5^k} 1,\\ \\log_{5^k} 2,\\ \\log_{5^k} 3,\\ \\cdots,\\ \\log_{5^k} 200}$$ 에 대하여 $n(A_{25} \\cap A_{5^k}) = 5$를 만족시키는 $5$ 이하의 자연수 $k$의 값은?",
    "choices": [
      "$3$",
      "$1$",
      "$2$",
      "$4$",
      "$5$"
    ],
    "answer": "①",
    "solution": "$1 \\le n \\le 200$, $1 \\le m \\le 200$인 두 자연수 $n$, $m$에 대하여 $\\log_{25} n = \\log_{5^k} m$이라 하면 $$\\frac{1}{2}\\log_5 n = \\frac{1}{k}\\log_5 m \\iff n^k = m^2$$\n\n\n* $k = 1$일 때: $n = m^2 \\le 200$인 $m$은 $1 \\sim 14$로 $14$개\n* $k = 2$일 때: $n = m$이므로 $200$개\n* $k = 3$일 때: $n^3 = m^2 \\le 200^2$이려면 $n = t^2$, $m = t^3$ ($t$는 자연수)이고 $t^3 \\le 200$이어야 한다. $5^3 = 125 \\le 200 < 216 = 6^3$이므로 $t \\in {1,\\ 2,\\ 3,\\ 4,\\ 5}$로 $5$개\n* $k = 4$일 때: $n^2 = m \\le 200$인 $n$은 $1 \\sim 14$로 $14$개\n* $k = 5$일 때: $n^5 = m^2$에서 $n = t^2$, $m = t^5 \\le 200$이므로 $t \\in {1,\\ 2}$로 $2$개 따라서 $n(A_{25} \\cap A_{5^k}) = 5$를 만족시키는 $k$는 $3$이므로 정답은 ①이다.",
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
    "difficultyReason": "로그 밑변환과 거듭제곱 지수 비교로 두 로그 집합의 교집합 원소 개수를 판별하는 문항이다.",
    "level": "상",
    "primaryMethod": "밑변환 공식으로 $\\log_{25} n = \\log_{5^k} m$을 $n^k = m^2$으로 바꾼 뒤 각 $k$별 순서쌍 개수를 센다.",
    "decisiveStep": "$k=3$일 때 $n=t^2, m=t^3\\le 200$인 자연수 $t$가 $1\\sim 5$의 $5$개임을 확인한다.",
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
            "term": "자연수",
            "src": "stem",
            "quote": "만족시키는 5 이하의 자연수 k의 값은?"
          }
        ],
        "method": [
          {
            "term": "로그",
            "src": "solution",
            "quote": "\\frac{1}{2}\\log_5 n=\\frac{1}{k}\\log_5 m"
          },
          {
            "term": "지수",
            "src": "solution",
            "quote": "n^k=m^2"
          }
        ],
        "given": [
          {
            "term": "집합",
            "src": "stem",
            "quote": "A_{25}, A_{5^k}"
          },
          {
            "term": "교집합",
            "src": "stem",
            "quote": "n(A_{25}\\cap A_{5^k})=5"
          }
        ],
        "condition": [
          {
            "term": "원소의개수",
            "src": "stem",
            "quote": "n(A_{25}\\cap A_{5^k})=5"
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
    "content": "그림과 같이 두 함수 $f(x) = \\log(x - k)$, $g(x) = 10^{x+1} + k + 1$의 그래프가 직선 $y = -x + 2k$와 만나는 점을 각각 $\\text{A}$, $\\text{B}$라 하자. $\\overline{\\text{AB}} = 7\\sqrt{2}$일 때, 실수 $k$의 값은? (단, $\\log 3 = 0.4771$로 계산한다.)\n\n\n[그림]",
    "choices": [
      "$2.4771$",
      "$2.9771$",
      "$3.0477$",
      "$3.3010$",
      "$3.4771$"
    ],
    "answer": "⑤",
    "solution": "$y = \\log(x - k)$에서 $x - k = 10^y \\iff x = 10^y + k$이므로, $y = f(x)$와 $y = g(x)$는 직선 $y = x + 1$에 대하여 서로 대칭이다. 직선 $y = -x + 2k$는 직선 $y = x + 1$과 수직이므로, 두 교점 $\\text{A}$, $\\text{B}$는 직선 $y = x + 1$에 대하여 대칭이다. 두 직선 $y = x + 1$과 $y = -x + 2k$의 교점 $\\text{M}$의 좌표는 $$x + 1 = -x + 2k \\implies x = k - \\frac{1}{2},\\quad y = k + \\frac{1}{2}$$ 즉, $\\text{M}\\left(k - \\dfrac{1}{2},\\ k + \\dfrac{1}{2}\\right)$이다. $\\overline{\\text{AB}} = 7\\sqrt{2}$이므로 $\\overline{\\text{MA}} = \\dfrac{7}{2}\\sqrt{2}$이고, 직선 $y = -x + 2k$의 기울기가 $-1$이며 점 $\\text{A}$는 직선 $y = x + 1$의 오른쪽 아래에 있으므로 $$\\text{A}\\left(k - \\frac{1}{2} + \\frac{7}{2},\\ k + \\frac{1}{2} - \\frac{7}{2}\\right) = (k + 3,\\ k - 3)$$ 점 $\\text{A}$는 $y = \\log(x - k)$ 위의 점이므로 $$k - 3 = \\log((k + 3) - k) = \\log 3 = 0.4771$$ 따라서 $k = 3 + 0.4771 = 3.4771$이므로 정답은 ⑤이다.",
    "questionPlan": {
      "status": "UNSUPPORTED",
      "reason": "f(x)=log(x-k)와 g(x)=10^{x+1}+k+1의 그래프 및 직선 y=-x+2k와의 두 교점 A, B를 나타낸 좌표평면 그림이 필요함",
      "target": "직선 y=x+1에 대칭인 지수함수 g(x)와 로그함수 f(x)가 직선 y=-x+2k와 만나는 두 점 A, B의 그래프"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대칭축 교점 M과 기울기 -1 선분 길이 분할로 완결됨"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동된 지수·로그함수의 대칭축 $y=x+1$을 찾아 교점 좌표를 역산하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "두 함수 $f(x), g(x)$가 직선 $y=x+1$ 대칭임을 밝히고, 수직선 $y=-x+2k$ 위의 중점 $M$에서 $\\overline{MA}=\\frac{7}{2}\\sqrt{2}$를 이용해 점 $A$ 좌표를 구한다.",
    "decisiveStep": "$A=(k+3, k-3)$을 $y=\\log(x-k)$에 대입해 $k=3+\\log 3=3.4771$을 얻는다.",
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
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "실수 k의 값은?"
          }
        ],
        "method": [
          {
            "term": "역함수",
            "src": "solution",
            "quote": "직선 y=x+1에 대하여 대칭"
          },
          {
            "term": "상용로그",
            "src": "solution",
            "quote": "\\log 3=0.4771"
          }
        ],
        "given": [
          {
            "term": "로그함수",
            "src": "stem",
            "quote": "f(x)=\\log(x-k)"
          },
          {
            "term": "직선",
            "src": "stem",
            "quote": "y=-x+2k"
          },
          {
            "term": "교점",
            "src": "stem",
            "quote": "A, B"
          }
        ],
        "condition": [
          {
            "term": "거리",
            "src": "stem",
            "quote": "\\overline{AB}=7\\sqrt{2}"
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
    "questionType": "단답형",
    "score": 5,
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
    "content": "다음 조건을 모두 만족시키는 실수 $x$의 값을 구하시오.\n\n\n(가) $\\log_2(x - 1) < 2$ (나) $\\left(\\dfrac{1}{27}\\right)^x \\le \\left(\\dfrac{1}{9}\\right)^{x+1}$ (다) $0 \\le x < 2\\pi$이고 $2\\cos^2 x + \\cos x - 1 = 0$",
    "choices": [],
    "answer": "$\\pi$",
    "solution": "조건 (가)에서 진수 조건 $x - 1 > 0$과 $\\log_2(x - 1) < \\log_2 4$에 의해 $$1 < x < 5 \\quad \\cdots\\text{ ①}$$ 조건 (나)에서 $\\left(\\dfrac{1}{3}\\right)^{3x} \\le \\left(\\dfrac{1}{3}\\right)^{2x+2}$이고 밑 $\\dfrac{1}{3} < 1$이므로 $$3x \\ge 2x + 2 \\implies x \\ge 2 \\quad \\cdots\\text{ ②}$$ ①, ②의 공통 범위는 $2 \\le x < 5$이다. 조건 (다)의 삼각방정식을 인수분해하면 $$(2\\cos x - 1)(\\cos x + 1) = 0 \\implies \\cos x = \\frac{1}{2} \\text{ 또는 } \\cos x = -1$$ $0 \\le x < 2\\pi$에서 해는 $x = \\dfrac{\\pi}{3},\\ \\pi,\\ \\dfrac{5}{3}\\pi$이다. 이 중 $2 \\le x < 5$에 속하는 값은 $\\pi \\approx 3.14$뿐이다. ($\\dfrac{\\pi}{3} \\approx 1.05 < 2$, $\\dfrac{5}{3}\\pi \\approx 5.24 > 5$) 따라서 구하는 실수 $x$의 값은 $\\pi$이다.",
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
    "difficultyReason": "로그·지수 연립부등식의 해 구간과 삼각방정식 근의 근삿값 대소를 결합해 걸러내는 문항이다.",
    "level": "중",
    "primaryMethod": "로그부등식과 지수부등식으로 $x$의 범위 $2\\le x<5$를 구한 뒤, 삼각방정식의 해 중 이 구간에 들어가는 근을 고른다.",
    "decisiveStep": "$\\frac{\\pi}{3}<2$, $\\frac{5}{3}\\pi>5$이므로 유일한 해가 $x=\\pi$임을 확정한다.",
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
    "crossConceptKeys": [
      "H22-A-02-EXPONENTIAL_FUNCTION",
      "H22-A-03-LOGARITHMIC_FUNCTION"
    ],
    "conditionKeys": [],
    "integrationPattern": "MULTI_STEP",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "실수 x의 값을 구하시오."
          }
        ],
        "method": [
          {
            "term": "연립부등식",
            "src": "solution",
            "quote": "2\\le x<5"
          },
          {
            "term": "삼각방정식",
            "src": "solution",
            "quote": "(2\\cos x-1)(\\cos x+1)=0"
          }
        ],
        "given": [
          {
            "term": "로그부등식",
            "src": "stem",
            "quote": "\\log_2(x-1)<2"
          },
          {
            "term": "지수부등식",
            "src": "stem",
            "quote": "(1/27)^x\\le(1/9)^{x+1}"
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
    "solutionImage": "assets/images/25_효천고_1학기_중간_고2_대수_유사3/q20-solution.svg",
    "solutionImageCaption": "두 부등식의 공통 범위"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "questionType": "객관식",
    "score": 5,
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
    "content": "재학이는 다음 문제를 주어진 시간 안에 해결하지 못하고 답안을 제출하였다. 재학이의 미완성된 풀이를 이용하여 다음 문제의 답을 옳게 구한 것은?\n\n\n문제) 세 함수 $f(x) = \\cos \\pi x$, $g(x) = \\sin \\pi x$, $h(x) = ax + b$가 다음 조건을 만족시킨다. 홀수인 자연수 $b$의 값은? (단, $a$는 자연수)\n\n\n* (가) $0 \\le x \\le 4$일 때, 방정식 $(f \\circ h)(x) = (h \\circ g)\\left(\\dfrac{3}{2}\\right)$의 서로 다른 실근의 개수는 홀수이다.\n* (나) $0 \\le x \\le 4$일 때, 방정식 $(f \\circ h)(x) = (h \\circ g)(t)$의 서로 다른 모든 실근의 합이 $72$가 되도록 하는 실수 $t$가 존재한다.\n\n\n재학이의 풀이 과정) $(f \\circ h)(x) = \\cos(a\\pi x + b\\pi)$이고 $b$가 홀수이므로 $(f \\circ h)(x) = -\\cos a\\pi x$이다. $(h \\circ g)\\left(\\dfrac{3}{2}\\right) = -a + b$이므로 서로 다른 실근의 개수가 홀수가 되기 위해서는 $-a + b = -1$이 되어야 한다. 즉, $b = a - 1$이다.\n\n\n[그림]\n\n\n$0 \\le x \\le 4$일 때, 방정식 $(f \\circ h)(x) = -\\cos a\\pi x$는 주기 $\\dfrac{2}{a}$에 맞춰 $2a$번 반복되고, $x = 2$에 대하여 대칭이므로 대칭인 두 해의 합은 $4$를 만족한다. 방정식 $(f \\circ h)(x) = (h \\circ g)(t)$의 서로 다른 모든 실근의 합이 $72$가 되도록 하는 실수 $t$가 존재한다.",
    "choices": [
      "$11$",
      "$13$",
      "$17$",
      "$19$",
      "$21$"
    ],
    "answer": "③",
    "solution": "$b = a - 1$이 홀수인 자연수이므로 $a$는 짝수인 자연수이다. $0 \\le x \\le 4$에서 함수 $y = -\\cos a\\pi x$의 그래프와 직선 $y = c$ ($c = (h \\circ g)(t)$)의 교점의 $x$좌표의 합을 $c$의 값에 따라 나누어 살펴보자.\n\n\n1. $-1 < c < 1$일 때: 한 주기 $\\left[0,\\ \\dfrac{2}{a}\\right]$마다 교점이 $2$개씩 생기므로 $2a$주기 동안 총 $4a$개의 교점이 생기고, $x = 2$ 대칭인 $2a$쌍의 합은 $4 \\times 2a = 8a$이다. 그러나 $8a = 72$이면 $a = 9$가 되어 $b = 8$이 홀수라는 조건에 모순이다.\n2. $c = -1$일 때: $-\\cos a\\pi x = -1 \\iff \\cos a\\pi x = 1$의 해는 $x = \\dfrac{2m}{a}$ ($m = 0,\\ 1,\\ \\cdots,\\ 2a$)로 $2a + 1$개이며, 합은 $2(2a + 1) = 4a + 2$이다. $4a + 2 = 72$는 자연수 해가 없다.\n3. $c = 1$일 때: $-\\cos a\\pi x = 1 \\iff \\cos a\\pi x = -1$의 해는 $x = \\dfrac{2m - 1}{a}$ ($m = 1,\\ 2,\\ \\cdots,\\ 2a$)로 총 $2a$개이며, $x = 2$ 대칭인 $a$쌍의 합은 $4a$이다. $4a = 72$에서 $a = 18$ (짝수)이므로 $b = a - 1 = 17$ (홀수)로 조건을 모두 만족시킨다. (이때 $g(t) = \\sin\\pi t$의 치역이 $[-1,\\ 1]$이므로 $h(g(t)) = 18\\sin\\pi t + 17$은 $1$을 값으로 가질 수 있다.) 따라서 구하는 $b$의 값은 $17$이므로 정답은 ③이다.",
    "questionPlan": {
      "status": "UNSUPPORTED",
      "reason": "재학이의 풀이 과정 중에 포함된 y=-cos(a*pi*x)의 [0, 4] 구간 개형과 점선(-a+b, 1) 그림이 필요함",
      "target": "0<=x<=4에서 y=-cos(a*pi*x)의 주기적 진동과 직선 y=1, y=-a+b를 생략 기호(...)와 함께 나타낸 개형"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "삼각방정식 극값/중간값별 실근 개수와 대칭 합 분류로 완결됨"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "함수의 대칭성과 홀짝성 조건으로 실근의 합 $4a=72$ 케이스를 가려내는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "$b=a-1$이 홀수이므로 $a$가 짝수임을 잡고, $c=(h\\circ g)(t)$의 값($-1<c<1$, $c=-1$, $c=1$)에 따른 실근의 합을 $72$와 대조한다.",
    "decisiveStep": "$8a=72$($a=9$, 홀수)는 모순이고, $c=1$일 때 $4a=72\\implies a=18, b=17$이 유일하게 성립함을 확인한다.",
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
      "H22-A-04-TRIGONOMETRIC_GRAPH"
    ],
    "conditionKeys": [],
    "integrationPattern": "MULTI_STEP",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "홀수",
            "src": "stem",
            "quote": "홀수인 자연수 b의 값은?"
          }
        ],
        "method": [
          {
            "term": "대칭성",
            "src": "solution",
            "quote": "x=2 대칭, 4a=72"
          },
          {
            "term": "짝수",
            "src": "solution",
            "quote": "a=18"
          }
        ],
        "given": [
          {
            "term": "삼각함수",
            "src": "stem",
            "quote": "f(x)=\\cos\\pi x, g(x)=\\sin\\pi x"
          },
          {
            "term": "일차함수",
            "src": "stem",
            "quote": "h(x)=ax+b"
          }
        ],
        "condition": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "모든 실근의 합이 72"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "image": "assets/images/25_효천고_1학기_중간_고2_대수_유사3/q21-problem.svg",
    "imageAlt": "구간 0부터 4에서 위아래로 반복되는 곡선의 정성적 예이다. 그린 물결의 수는 문제에서 실제로 몇 번 반복되는지 뜻하지 않는다."
  },
  {
    "id": 22,
    "sourceQid": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "questionType": "서술형",
    "score": 5,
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
    "content": "방정식 $$(4^x + 4^{-x})^2 - 3(4^x + 4^{-x}) = 4$$ 을 만족시키는 실수 $x$에 대하여 $64^x + 64^{-x}$의 값을 구하는 과정을 서술하시오.",
    "choices": [],
    "answer": "$52$",
    "solution": "$t = 4^x + 4^{-x}$로 치환하면, $4^x > 0$, $4^{-x} > 0$이므로 산술·기하 평균의 관계에 의해 $$t = 4^x + 4^{-x} \\ge 2\\sqrt{4^x \\cdot 4^{-x}} = 2$$ 주어진 방정식은 $$t^2 - 3t - 4 = 0 \\implies (t - 4)(t + 1) = 0$$ $t \\ge 2$이므로 $t = 4$, 즉 $4^x + 4^{-x} = 4$이다. 한편 $64^x + 64^{-x} = (4^x)^3 + (4^{-x})^3$이므로 곱셈 공식의 변형을 이용하면 $$\\begin{aligned} 64^x + 64^{-x} &= (4^x + 4^{-x})^3 - 3 \\cdot 4^x \\cdot 4^{-x}(4^x + 4^{-x}) \\ &= 4^3 - 3 \\cdot 1 \\cdot 4 = 64 - 12 = 52 \\end{aligned}$$ 따라서 구하는 값은 $52$이다.",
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
    "difficultyReason": "지수방정식 치환 범위($t\\ge 2$) 확인과 세제곱 대칭식 계산을 결합한 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$t=4^x+4^{-x}$($t\\ge 2$)로 치환해 $t=4$를 구한 뒤 세제곱 합 공식에 대입한다.",
    "decisiveStep": "$t=4$에서 $64^x+64^{-x}=4^3-3\\cdot 4=52$를 계산한다.",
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
            "quote": "64^x+64^{-x}의 값을 구하는 과정을 서술하시오."
          }
        ],
        "method": [
          {
            "term": "치환",
            "src": "solution",
            "quote": "t=4^x+4^{-x}\\ge 2"
          },
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "t^3-3t"
          }
        ],
        "given": [
          {
            "term": "지수방정식",
            "src": "stem",
            "quote": "(4^x+4^{-x})^2-3(4^x+4^{-x})=4"
          }
        ],
        "condition": []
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
    "questionType": "서술형",
    "score": 5,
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
    "content": "두 함수 $f(x) = 3\\sin x + a$, $g(x) = -3\\cos x + b$의 그래프가 $x=\\dfrac{3\\pi}{4}$에서 만난다. $0 \\le x < 2\\pi$에서 $f(x)$와 $g(x)$에 대하여 정의된 함수 $$h(x) = \\frac{|f(x) - g(x)| + f(x) + g(x)}{2}$$ 의 최솟값은 $0$이다. $h(x) = k$ ($k > 3$)가 서로 다른 세 실근을 가질 때, $a$, $b$, $k$의 값과 $h(x)$의 최댓값 $m$의 곱 $a \\times b \\times k \\times m$의 값을 구하는 과정을 서술하시오.",
    "choices": [],
    "answer": "$\\dfrac{81(1 + \\sqrt{2})}{2}$",
    "solution": "$h(x) = \\dfrac{|f(x) - g(x)| + f(x) + g(x)}{2} = \\max\\{f(x),\\ g(x)\\}$이다. $0 \\le x < 2\\pi$에서 $f(x)$와 $g(x)$의 그래프가 만나는 점은 $3\\sin x + a = -3\\cos x + b$, 즉 $3(\\sin x + \\cos x) = b - a$에서 결정된다. $x=\\dfrac{3\\pi}{4}$가 교점이라는 조건을 대입하면 $\\sin x+\\cos x=0$이므로 $a=b$이다. $a = b$일 때 $3\\sin x = -3\\cos x \\iff \\tan x = -1$이므로 두 그래프의 교점은 $x = \\dfrac{3}{4}\\pi$, $\\dfrac{7}{4}\\pi$이다.\n\n\n* $0 \\le x \\le \\dfrac{3}{4}\\pi$ 및 $\\dfrac{7}{4}\\pi \\le x < 2\\pi$에서는 $f(x) \\ge g(x)$이므로 $h(x) = 3\\sin x + a$\n* $\\dfrac{3}{4}\\pi \\le x \\le \\dfrac{7}{4}\\pi$에서는 $g(x) \\ge f(x)$이므로 $h(x) = -3\\cos x + a$\n\n\n$\\sin x$와 $-\\cos x$가 동시에 $-1/\\sqrt2$보다 작을 수는 없으므로, 두 값이 모두 $-1/\\sqrt2$인  $x=\\dfrac{7}{4}\\pi$에서 $h(x)$가 최솟값을 갖는다. 따라서 $$h\\left(\\frac{7}{4}\\pi\\right) = 3\\left(-\\frac{\\sqrt{2}}{2}\\right) + a = 0 \\implies a = b = \\frac{3\\sqrt{2}}{2}$$ 또한 $h(x)$의 최댓값은 $x = \\dfrac{\\pi}{2}$ 또는 $x = \\pi$에서 $$m = 3 + a = 3 + \\frac{3\\sqrt{2}}{2}$$ 이제 $h(x) = k$ ($k > 3$)가 서로 다른 세 실근을 가지려면 $y = k$가 두 곡선의 위쪽 교점 $\\left(\\dfrac{3}{4}\\pi,\\ h\\left(\\dfrac{3}{4}\\pi\\right)\\right)$를 지나야 하므로 $$k = h\\left(\\frac{3}{4}\\pi\\right) = 3\\cdot\\frac{\\sqrt{2}}{2} + \\frac{3\\sqrt{2}}{2} = 3\\sqrt{2}$$ ($k > 3$을 만족하며, 이때 실근은 구간 $\\left[0,\\ \\frac{\\pi}{2}\\right)$, $x = \\frac{3}{4}\\pi$, 구간 $\\left(\\pi,\\ \\frac{7}{4}\\pi\\right]$에서 총 $3$개이다.) 따라서 구하는 곱은 $$\\begin{aligned} a \\times b \\times k \\times m &= \\left(\\frac{3\\sqrt{2}}{2}\\right)^2 \\times 3\\sqrt{2} \\times \\left(3 + \\frac{3\\sqrt{2}}{2}\\right) \\ &= \\frac{9}{2} \\times 3\\sqrt{2} \\times \\frac{3(2 + \\sqrt{2})}{2} \\ &= \\frac{81\\sqrt{2}(2 + \\sqrt{2})}{4} = \\frac{81(2\\sqrt{2} + 2)}{4} = \\frac{81(1 + \\sqrt{2})}{2} \\end{aligned}$$",
    "questionPlan": {
      "status": "UNSUPPORTED",
      "reason": "0<=x<2pi 구간에서 두 삼각함수 f(x)=3sin x+a와 g(x)=-3cos x+b의 교점과 상한 포락선 구조를 보여주는 그래프가 필요함",
      "target": "0<=x<2pi에서 두 사인·코사인 함수 f(x)=3sin x+a, g(x)=-3cos x+b의 교차 그래프"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "max(f,g) 해석과 두 교점 x=3pi/4, 7pi/4 계산으로 완결됨"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\max(f,g)$ 함수의 최솟값과 수평선 교점 $3$개 조건을 결합해 네 미지수를 모두 결정하는 최고난도 서술형이다.",
    "level": "상",
    "primaryMethod": "$h(x)=\\max\\{f(x), g(x)\\}$로 해석하고 두 그래프의 교점 $x=\\frac{3}{4}\\pi, \\frac{7}{4}\\pi$에서 최솟값 $0$과 교점 수 $3$ 조건을 연립한다.",
    "decisiveStep": "$h(\\frac{7}{4}\\pi)=0\\implies a=b=\\frac{3\\sqrt{2}}{2}$, $k=h(\\frac{3}{4}\\pi)=3\\sqrt{2}$, $m=3+\\frac{3\\sqrt{2}}{2}$를 차례로 구해 곱한다.",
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
    "crossConceptKeys": [
      "H22-A-04-TRIGONOMETRIC_EQUATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "MULTI_STEP",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "a\\times b\\times k\\times m의 값을 구하는 과정을 서술하시오."
          }
        ],
        "method": [
          {
            "term": "최솟값",
            "src": "solution",
            "quote": "h(\\frac{7}{4}\\pi)=0"
          },
          {
            "term": "최댓값",
            "src": "solution",
            "quote": "m=3+\\frac{3\\sqrt{2}}{2}"
          }
        ],
        "given": [
          {
            "term": "삼각함수",
            "src": "stem",
            "quote": "f(x)=3\\sin x+a, g(x)=-3\\cos x+b"
          },
          {
            "term": "절댓값",
            "src": "stem",
            "quote": "h(x)=\\frac{|f-g|+f+g}{2}"
          }
        ],
        "condition": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "h(x)=k가 서로 다른 세 실근"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/25_효천고_1학기_중간_고2_대수_유사3/q23-solution.svg",
    "solutionImageCaption": "두 함수 중 큰 값을 취한 그래프와 세 교점"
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
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "category": "삼각함수의 그래프",
    "tags": [
      "H22-A-04",
      "H22-A-04-TRIGONOMETRIC_GRAPH",
      "H22-A-04-TRIGONOMETRIC_GRAPH"
    ],
    "content": "함수 $f(x) = \\left|\\cos 2\\left(x + \\dfrac{\\pi}{6}\\right)\\right| + \\dfrac{1}{2}$ ($-\\pi \\le x \\le \\pi$)의 그래프가 두 직선 $y = k$, $y = 1$과 만나는 서로 다른 점의 개수를 각각 $m$, $n$이라 할 때, $m - n = -1$이면 $k$의 범위와 방정식 $f(x) = k$의 모든 실근의 합을 구하는 과정을 각각 서술하시오. (단, $k$는 양의 실수)",
    "choices": [],
    "answer": "$\\dfrac{1}{2} < k < 1$ 또는 $1 < k < \\dfrac{3}{2}$, 합은 $\\dfrac{1}{2} < k < 1$이면 $-\\dfrac{4}{3}\\pi$, $1 < k < \\dfrac{3}{2}$이면 $\\dfrac{2}{3}\\pi$",
    "solution": "$u = 2\\left(x + \\dfrac{\\pi}{6}\\right)$로 치환하면 $-\\pi \\le x \\le \\pi$에서 $$-\\frac{5}{3}\\pi \\le u \\le \\frac{7}{3}\\pi$$ 이고, $f(x) = |\\cos u| + \\dfrac{1}{2}$이다.\n\n\n1. $n$의 값 구하기 ($y = 1$과의 교점): $|\\cos u| + \\dfrac{1}{2} = 1 \\iff |\\cos u| = \\dfrac{1}{2}$이다. $-\\dfrac{5}{3}\\pi \\le u \\le \\dfrac{7}{3}\\pi$에서 $|\\cos u| = \\dfrac{1}{2}$의 해는 $$u \\in \\left\\{-\\frac{5}{3}\\pi,\\ -\\frac{4}{3}\\pi,\\ -\\frac{2}{3}\\pi,\\ -\\frac{\\pi}{3},\\ \\frac{\\pi}{3},\\ \\frac{2}{3}\\pi,\\ \\frac{4}{3}\\pi,\\ \\frac{5}{3}\\pi,\\ \\frac{7}{3}\\pi\\right\\}$$ 로 총 $n = 9$개이다.\n2. $m = n - 1 = 8$이 되는 $k$의 범위: 양의 실수 $k$에 대하여 $|\\cos u| = k - \\dfrac{1}{2}$의 실근의 개수를 조사하면:\n   * $0 < k < \\dfrac{1}{2}$ 또는 $k > \\dfrac{3}{2}$: $m = 0$\n   * $k = \\dfrac{1}{2}$ ($\\cos u = 0$): $m = 4$\n   * $k = \\dfrac{3}{2}$ ($|\\cos u| = 1$): $u \\in {-\\pi,\\ 0,\\ \\pi,\\ 2\\pi}$로 $m = 4$\n   * $\\dfrac{1}{2} < k < 1$ ($0 < |\\cos u| < \\dfrac{1}{2}$): 구간 $\\left(-\\frac{5}{3}\\pi,\\ -\\frac{4}{3}\\pi\\right)$, $\\left(-\\frac{2}{3}\\pi,\\ -\\frac{\\pi}{3}\\right)$, $\\left(\\frac{\\pi}{3},\\ \\frac{2}{3}\\pi\\right)$, $\\left(\\frac{4}{3}\\pi,\\ \\frac{5}{3}\\pi\\right)$에서 각각 $2$개씩 총 $m = 8$개\n   * $1 < k < \\dfrac{3}{2}$ ($\\dfrac{1}{2} < |\\cos u| < 1$): 구간 $\\left(-\\frac{4}{3}\\pi,\\ -\\frac{2}{3}\\pi\\right)$, $\\left(-\\frac{\\pi}{3},\\ \\frac{\\pi}{3}\\right)$, $\\left(\\frac{2}{3}\\pi,\\ \\frac{4}{3}\\pi\\right)$, $\\left(\\frac{5}{3}\\pi,\\ \\frac{7}{3}\\pi\\right)$에서 각각 $2$개씩 총 $m = 8$개 따라서 $k$의 범위는 $\\dfrac{1}{2} < k < 1$ 또는 $1 < k < \\dfrac{3}{2}$이다.\n3. 모든 실근 $x$의 합: $x = \\dfrac{u}{2} - \\dfrac{\\pi}{6}$이므로 $\\sum_{i=1}^{8} x_i = \\dfrac{1}{2}\\sum_{i=1}^{8} u_i - 8 \\cdot \\dfrac{\\pi}{6} = \\dfrac{1}{2}\\sum_{i=1}^{8} u_i - \\dfrac{4}{3}\\pi$이다.\n   * $\\dfrac{1}{2} < k < 1$일 때: 네 구간의 대칭축이 각각 $-\\dfrac{3}{2}\\pi$, $-\\dfrac{\\pi}{2}$, $\\dfrac{\\pi}{2}$, $\\dfrac{3}{2}\\pi$이므로 $$\\sum u_i = 2\\left(-\\frac{3}{2}\\pi - \\frac{\\pi}{2} + \\frac{\\pi}{2} + \\frac{3}{2}\\pi\\right) = 0 \\implies \\sum x_i = -\\frac{4}{3}\\pi$$\n   * $1 < k < \\dfrac{3}{2}$일 때: 네 구간의 대칭축이 각각 $-\\pi$, $0$, $\\pi$, $2\\pi$이므로 $$\\sum u_i = 2(-\\pi + 0 + \\pi + 2\\pi) = 4\\pi \\implies \\sum x_i = 2\\pi - \\frac{4}{3}\\pi = \\frac{2}{3}\\pi$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "절댓값 삼각함수와 두 수평선의 교점 x좌표 합을 구하는 서술형 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "절댓값 코사인 곡선 y=|cos 2(x+pi/6)|+1/2 (-pi<=x<=pi)와 수평선 y=k, y=k+1/2 교점 대칭 작도 지원",
      "spec": "[-pi, pi] 구간에서 최솟값 1/2, 최댓값 3/2을 갖는 주기 pi/2 절댓값 코사인 곡선과 두 수평선 y=k, y=k+1/2의 교점 및 대칭축을 표시한다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값 코사인 평행이동 그래프의 양 끝점 교점 개수를 정확히 세고 두 구간별 실근 합을 모두 구하는 최고난도 서술형이다.",
    "level": "상",
    "primaryMethod": "$u=2(x+\\frac{\\pi}{6})$ 치환으로 구간 $[-\\frac{5}{3}\\pi, \\frac{7}{3}\\pi]$에서 $y=1$ 교점 수 $n=9$를 구한 뒤, $m=8$이 되는 $k$ 구간별로 $u$의 대칭 합을 $x$로 환원한다.",
    "decisiveStep": "양 끝점 포함으로 $n=9$가 됨을 밝히고, $\\frac{1}{2}<k<1$일 때 $\\sum u_i=0\\implies -\\frac{4}{3}\\pi$, $1<k<\\frac{3}{2}$일 때 $\\sum u_i=4\\pi\\implies \\frac{2}{3}\\pi$를 구한다.",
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
    "crossConceptKeys": [
      "H22-A-04-TRIGONOMETRIC_EQUATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "MULTI_STEP",
    "item4slot": {
      "format": "다중 질문",
      "slots": {
        "goal": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "k의 범위"
          },
          {
            "term": "합",
            "src": "stem",
            "quote": "모든 실근의 합을 구하는 과정을 각각 서술하시오."
          }
        ],
        "method": [
          {
            "term": "치환",
            "src": "solution",
            "quote": "u=2(x+\\frac{\\pi}{6})"
          },
          {
            "term": "대칭성",
            "src": "solution",
            "quote": "구간별 대칭축 합"
          }
        ],
        "given": [
          {
            "term": "삼각함수",
            "src": "stem",
            "quote": "f(x)=|\\cos 2(x+\\frac{\\pi}{6})|+\\frac{1}{2}"
          },
          {
            "term": "직선",
            "src": "stem",
            "quote": "y=k, y=1"
          }
        ],
        "condition": [
          {
            "term": "개수",
            "src": "stem",
            "quote": "m-n=-1"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/25_효천고_1학기_중간_고2_대수_유사3/q24-solution.svg",
    "solutionImageCaption": "닫힌 양 끝과 두 높이 범위의 교점"
  }
];
