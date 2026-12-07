/* 25_효천고_1학기_중간_고2_대수_유사3 */
window.examTitle = "25_효천고_1학기_중간_고2_대수_유사4";
window.examDisplayTitle = "25_효천고_1학기_중간_고2_대수_유사4";
window.examMeta = {
  "stem": "25_효천고_1학기_중간_고2_대수_유사4",
  "sourceArchiveFile": "original/high/h2/1mid/25_효천고_1학기_중간_고2_대수.js",
  "examFolder": "1mid",
  "grade": "고2",
  "subject": "대수",
  "curriculum": "2022",
  "questionCount": 24,
  "totalScore": 100,
  "generatedAt": "2026-12-01",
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
    "content": "다음 표의 빈칸 ①~⑤에 들어갈 것으로 옳은 것은? (단, $a > 0$, $a \\neq 1$, $N > 0$)\n\n\n| $a^x = N$ | $\\iff$ | $x = \\log_a N$ |\n| :-: | :-: | :-: |\n| $\\left(\\dfrac{1}{3}\\right)^{-3} = 27$ | $\\iff$ | ① |\n| ② | $\\iff$ | $2 = \\log_5 32$ |\n| $5^{-2} = \\dfrac{1}{25}$ | $\\iff$ | ③ |\n| $64^{\\frac{1}{3}} = 4$ | $\\iff$ | ④ |\n| $3^4 = 81$ | $\\iff$ | ⑤ |",
    "choices": [
      "$-3 = \\log_{\\frac{1}{3}} 27$",
      "$2^5 = 32$",
      "$5 = \\log_{-2} \\dfrac{1}{25}$",
      "$\\dfrac{1}{3} = \\log_4 64$",
      "$3 = \\log_4 81$"
    ],
    "answer": "①",
    "solution": "$a^x = N \\iff x = \\log_a N$의 정의를 각 행에 적용하면\n$$\\begin{aligned}\n\\text{① } & \\left(\\frac{1}{3}\\right)^{-3} = 27 \\iff -3 = \\log_{\\frac{1}{3}} 27 \\text{ (참)} \\\\\n\\text{② } & 2 = \\log_5 32 \\iff 5^2 = 32 \\neq 2^5 \\text{ (거짓)} \\\\\n\\text{③ } & 5^{-2} = \\frac{1}{25} \\iff -2 = \\log_5 \\frac{1}{25} \\text{ (거짓)} \\\\\n\\text{④ } & 64^{\\frac{1}{3}} = 4 \\iff \\frac{1}{3} = \\log_{64} 4 \\text{ (거짓)} \\\\\n\\text{⑤ } & 3^4 = 81 \\iff 4 = \\log_3 81 \\text{ (거짓)}\n\\end{aligned}$$\n따라서 옳은 것은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수와 로그의 정의 변환을 표로 판별하는 순수 수식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "각 행의 밑·지수·진수 위치 대조만으로 판별이 완결되는 순수 계산 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수와 로그의 상호 변환에서 밑과 지수·진수의 위치를 확인하는 1단계 문항이다.",
    "level": "하",
    "primaryMethod": "지수와 로그의 정의 $a^x=N\\iff x=\\log_a N$을 표의 각 행에 적용해 옳은 변환 ①을 찾는다.",
    "decisiveStep": "밑 $\\frac{1}{3}$, 지수 $-3$, 진수 $27$이 정확히 대응된 ①만 참임을 확인하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 뜻",
      "l4": "로그와 지수 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-073은 ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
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
            "quote": "\\left(\\frac{1}{3}\\right)^{-3}=27"
          }
        ],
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
            "quote": "a^x=N \\iff x=\\log_a N"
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
    "content": "다음 선지 중 나머지 넷과 다른 값을 갖는 것은? (단, $a, b, c > 0$, $a, b, c \\neq 1$)",
    "choices": [
      "$23^0$",
      "$\\sqrt{7} \\times 7^{-\\frac{1}{2}}$",
      "$\\log_{11} 1$",
      "$\\dfrac{1}{\\log_5 5}$",
      "$\\log_a b \\times \\log_b c \\times \\log_c a$"
    ],
    "answer": "③",
    "solution": "$$\\begin{aligned}\n\\text{① } & 23^0 = 1 \\\\\n\\text{② } & \\sqrt{7} \\times 7^{-\\frac{1}{2}} = 7^{\\frac{1}{2}-\\frac{1}{2}} = 7^0 = 1 \\\\\n\\text{③ } & \\log_{11} 1 = 0 \\\\\n\\text{④ } & \\frac{1}{\\log_5 5} = \\frac{1}{1} = 1 \\\\\n\\text{⑤ } & \\log_a b \\times \\log_b c \\times \\log_c a = 1\n\\end{aligned}$$\n따라서 나머지 넷과 다른 값을 갖는 것은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수·로그 항등식의 값을 비교하는 순수 수식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "다섯 식을 각각 $1$과 $0$으로 계산하는 순수 계산 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$0$제곱과 로그의 기본 값($0, 1$)을 바로 판별하는 1단계 문항이다.",
    "level": "하",
    "primaryMethod": "지수와 로그의 기본 성질 및 밑변환 순환 곱으로 다섯 선지의 값을 계산해 $0$인 ③을 찾는다.",
    "decisiveStep": "$\\log_{11} 1=0$만 $0$이고 나머지는 모두 $1$임을 확인하는 단계",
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
      "format": "판별형",
      "slots": {
        "given": [
          {
            "term": "로그",
            "src": "stem",
            "quote": "\\log_{11} 1, \\log_a b\\times\\log_b c\\times\\log_c a"
          }
        ],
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
            "quote": "\\log_{11} 1 = 0"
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
    "content": "다음 상용로그표를 보고 구한 $\\log 2.42$의 값은?\n\n\n| 수 | 0 | 1 | 2 | 3 |\n| :-: | :-: | :-: | :-: | :-: |\n| 2.0 | 0.3010 | 0.3032 | 0.3054 | 0.3075 |\n| 2.1 | 0.3222 | 0.3243 | 0.3263 | 0.3284 |\n| 2.2 | 0.3424 | 0.3444 | 0.3464 | 0.3483 |\n| 2.3 | 0.3617 | 0.3636 | 0.3655 | 0.3674 |\n| 2.4 | 0.3802 | 0.3820 | 0.3838 | 0.3856 |",
    "choices": [
      "$0.3838$",
      "$0.3820$",
      "$0.3856$",
      "$0.3655$",
      "$0.3464$"
    ],
    "answer": "①",
    "solution": "상용로그표에서 $2.4$의 행과 $2$의 열이 만나는 값은 $0.3838$이다. 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "상용로그표를 읽어 값을 구하는 표 기반 문항이므로 도형 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "상용로그표의 행과 열을 읽어 바로 답을 구하는 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상용로그표에서 지정된 수의 로그값을 직접 읽는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "상용로그표에서 $2.4$ 행과 $2$ 열이 만나는 값 $0.3838$을 읽는다.",
    "decisiveStep": "행 $2.4$와 열 $2$의 교차값 $0.3838$을 정확히 읽는 단계",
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
            "quote": "\\log 2.42"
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
            "quote": "2.4의 행과 2의 열"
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
    "content": "어느 지역의 해저에서 일어난 지진의 규모를 $M$, 지진으로 발생하는 해일의 최고 높이를 $H\\text{ m}$라고 하면\n$$M = \\log H + 5.8$$\n인 관계가 성립한다고 한다. 해일의 최고 높이가 $100\\text{ m}$일 때, 지진 규모는?",
    "choices": [
      "$6.8$",
      "$7.2$",
      "$7.5$",
      "$7.8$",
      "$8.8$"
    ],
    "answer": "④",
    "solution": "$H = 100$을 $M = \\log H + 5.8$에 대입하면\n$$M = \\log 100 + 5.8 = 2 + 5.8 = 7.8$$\n따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "주어진 상용로그 관계식에 수치를 대입해 지진 규모를 구하는 문장제이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$\\log 100=2$ 대입만으로 완결되는 순수 계산 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실생활 상용로그 공식에 $H=100$을 바로 대입하는 1단계 문항이다.",
    "level": "하",
    "primaryMethod": "관계식 $M=\\log H+5.8$에 $H=100$을 대입해 $\\log 100=2$를 더한다.",
    "decisiveStep": "$\\log 100=2$를 계산해 $M=7.8$을 얻는 단계",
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
            "quote": "M = \\log H + 5.8"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "지진 규모는?"
          }
        ],
        "method": [
          {
            "term": "대입",
            "src": "solution",
            "quote": "M = \\log 100 + 5.8"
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
    "content": "다음 그래프의 식으로 옳은 것은? (단, 점근선은 직선 $y = 3$이고, 그래프는 점 $\\left(0,\\ \\dfrac{13}{4}\\right)$을 지나며 증가한다.)",
    "choices": [
      "$y = x^2 - 2x + 3$",
      "$y = \\left(\\dfrac{1}{4}\\right)^{x-1} + 3$",
      "$y = \\log_4(x - 3)$",
      "$y = \\log_{\\frac{1}{4}}(x - 3)$",
      "$y = 4^{x-1} + 3$"
    ],
    "answer": "⑤",
    "solution": "그래프가 수평점근선 $y = 3$을 갖고 증가하므로 지수함수 $y = a^{x-p} + 3$ ($a > 1$) 꼴이다.\n⑤ $y = 4^{x-1} + 3$은 밑이 $4 > 1$이므로 증가하고, 점근선이 $y = 3$이며, $x = 0$일 때 $y = 4^{-1} + 3 = \\dfrac{13}{4}$이다.\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "지수함수 y=4^{x-1}+3 그래프, 수평 점근선 y=3(점선), y절편 13/4 라벨 작도",
      "spec": "좌표평면 위에 점근선 y=3(수평 점선)과 y절편 (0, 13/4)을 지나며 증가하는 지수함수 y=4^{x-1}+3의 그래프를 그린다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "그래프의 점근선·단조성·y절편을 선지 식에 대입해 판별하는 풀이이므로 추가 도형이 불필요하다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점근선과 증가성, $y$절편을 대조해 지수함수 식을 찾는 기본 판별 문항이다.",
    "level": "하",
    "primaryMethod": "수평점근선 $y=3$, 증가 성질($a>1$), $y$절편 $(0, \\frac{13}{4})$ 조건을 만족하는 지수함수 식 ⑤를 고른다.",
    "decisiveStep": "증가하는 지수함수 중 $x=0$에서 $4^{-1}+3=\\frac{13}{4}$이 되는 ⑤를 확인하는 단계",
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
      "format": "판별형",
      "slots": {
        "given": [
          {
            "term": "점근선",
            "src": "stem",
            "quote": "점근선은 직선 y = 3"
          }
        ],
        "goal": [
          {
            "term": "함수식",
            "src": "stem",
            "quote": "그래프의 식으로 옳은 것은?"
          }
        ],
        "method": [
          {
            "term": "지수함수",
            "src": "solution",
            "quote": "y = 4^{x-1} + 3"
          }
        ],
        "condition": [
          {
            "term": "좌표",
            "src": "stem",
            "quote": "점 (0, 13/4)을 지나며"
          }
        ]
      },
      "steps": []
    },
    "hold": ""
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
    "content": "다음 표의 빈칸에 들어갈 값으로 옳은 것은?\n\n\n| 60분법 | $0^\\circ$ | $30^\\circ$ | $60^\\circ$ | $90^\\circ$ | $120^\\circ$ | $150^\\circ$ | $180^\\circ$ |\n| :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: |\n| 호도법 | $0$ | $\\dfrac{\\pi}{6}$ | $\\dfrac{\\pi}{3}$ | (빈칸) | $\\dfrac{2}{3}\\pi$ | $\\dfrac{5}{6}\\pi$ | $\\pi$ |",
    "choices": [
      "$\\dfrac{\\pi}{6}$",
      "$\\dfrac{\\pi}{3}$",
      "$\\dfrac{\\pi}{2}$",
      "$\\dfrac{2}{3}\\pi$",
      "$\\dfrac{5}{6}\\pi$"
    ],
    "answer": "③",
    "solution": "호도법에서 $180^\\circ = \\pi$이므로\n$$90^\\circ = 90 \\times \\frac{\\pi}{180} = \\frac{\\pi}{2}$$\n따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "육십분법 각도를 호도법으로 환산하는 표 문항이므로 도형 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$180^\\circ=\\pi$ 비례식 계산만으로 완결되는 순수 계산 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "육십분법 $90^\\circ$를 호도법 $\\frac{\\pi}{2}$로 바꾸는 기초 변환 문항이다.",
    "level": "하",
    "primaryMethod": "표의 $90^\\circ$에 호도법 환산 비율 $\\frac{\\pi}{180}$을 곱해 $\\frac{\\pi}{2}$를 구한다.",
    "decisiveStep": "$90\\times\\frac{\\pi}{180}=\\frac{\\pi}{2}$를 계산하는 단계",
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
            "term": "호도법",
            "src": "stem",
            "quote": "90^\\circ"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "빈칸에 들어갈 값으로 옳은 것은?"
          }
        ],
        "method": [
          {
            "term": "호도법",
            "src": "solution",
            "quote": "90 \\times \\frac{\\pi}{180}"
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
    "content": "다음 중 함수 $y = 3^{-x} - 5$에 대한 설명으로 옳지 않은 것은?",
    "choices": [
      "그래프는 함수 $y = 3^x$의 그래프를 $x$축에 대하여 대칭이동한 후 $y$축의 방향으로 $5$만큼 평행이동한 것과 같다.",
      "그래프는 점 $(0,\\ -4)$를 지난다.",
      "정의역은 실수 전체의 집합이다.",
      "$x$의 값이 증가하면 $y$의 값은 감소한다.",
      "그래프의 점근선은 직선 $y = -5$이다."
    ],
    "answer": "①",
    "solution": "$y = 3^{-x} - 5$의 그래프는 함수 $y = 3^x$의 그래프를 $y$축에 대하여 대칭이동한 후 $y$축의 방향으로 $-5$만큼 평행이동한 것이다.\n따라서 옳지 않은 설명은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수함수의 대칭·평행이동과 성질을 판별하는 순수 개념 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대칭이동 축($y$축)과 평행이동 방향($-5$) 대조만으로 완결되는 개념 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수함수의 대칭이동 축과 평행이동 부호를 확인하는 기본 개념 문항이다.",
    "level": "하",
    "primaryMethod": "$y=3^{-x}-5$가 $y=3^x$을 $y$축 대칭이동 후 $y$축 방향으로 $-5$만큼 평행이동한 것임을 확인해 ①의 오류를 찾는다.",
    "decisiveStep": "$x$축 대칭이 아닌 $y$축 대칭이고 $+5$가 아닌 $-5$ 평행이동임을 구별하는 단계",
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
      "format": "판별형",
      "slots": {
        "given": [
          {
            "term": "지수함수",
            "src": "stem",
            "quote": "y = 3^{-x} - 5"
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
            "term": "대칭이동",
            "src": "solution",
            "quote": "y축에 대하여 대칭이동"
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
    "content": "$27^{\\frac{2}{3}} \\times \\left(\\dfrac{1}{4}\\right)^{-1} \\times \\left(\\log_{16} 4 + 4^{\\log_4 1}\\right) \\times 2\\sin\\dfrac{\\pi}{6}$의 값은?",
    "choices": [
      "$36$",
      "$54$",
      "$45$",
      "$60$",
      "$72$"
    ],
    "answer": "②",
    "solution": "각 인자를 차례로 계산하면\n$$\\begin{aligned}\n& 27^{\\frac{2}{3}} = (3^3)^{\\frac{2}{3}} = 3^2 = 9, \\qquad \\left(\\frac{1}{4}\\right)^{-1} = 4, \\\\\n& \\log_{16} 4 + 4^{\\log_4 1} = \\frac{1}{2} + 4^0 = \\frac{1}{2} + 1 = \\frac{3}{2}, \\\\\n& 2\\sin\\frac{\\pi}{6} = 2 \\times \\frac{1}{2} = 1\n\\end{aligned}$$\n따라서 구하는 값은 $9 \\times 4 \\times \\dfrac{3}{2} \\times 1 = 54$이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수·로그·특수각 삼각비의 곱을 계산하는 순수 수식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "각 항의 값을 구해 곱셈을 수행하는 순수 계산 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수·로그·특수각 삼각비의 기초 계산을 한 식에 묶어 계산하는 문항이다.",
    "level": "하",
    "primaryMethod": "유리수 지수, 음수 지수, 로그값, $\\sin\\frac{\\pi}{6}$을 각각 계산해 모두 곱한다.",
    "decisiveStep": "$9 \\times 4 \\times \\frac{3}{2} \\times 1 = 54$를 정확히 계산하는 단계",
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
            "term": "지수",
            "src": "stem",
            "quote": "27^{\\frac{2}{3}}\\times(1/4)^{-1}"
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
            "term": "지수법칙",
            "src": "solution",
            "quote": "(3^3)^{\\frac{2}{3}}=9"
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
    "content": "중심 $\\mathrm O$와 두 경계 반직선을 공유하는 두 부채꼴 $\\mathrm{OAB}$, $\\mathrm{OCD}$에 대하여 $\\angle\\mathrm{BOA}=\\dfrac{3\\pi}{4}$이고 반지름의 길이는 각각 $4\\,\\mathrm{cm}$, $8\\,\\mathrm{cm}$이다. 큰 부채꼴에서 작은 부채꼴을 제외한 종이의 넓이는?",
    "choices": [
      "$12\\pi$",
      "$14\\pi$",
      "$15\\pi$",
      "$16\\pi$",
      "$18\\pi$"
    ],
    "answer": "⑤",
    "solution": "종이의 넓이는 큰 부채꼴 $\\mathrm{OCD}$의 넓이에서 작은 부채꼴 $\\mathrm{OAB}$의 넓이를 뺀 값이다.\n$$\\begin{aligned}\nS &= \\frac{1}{2} \\times 8^2 \\times \\frac{3}{4}\\pi - \\frac{1}{2} \\times 4^2 \\times \\frac{3}{4}\\pi \\\\\n&= \\frac{3}{8}\\pi (64 - 16) \\\\\n&= \\frac{3}{8}\\pi \\times 48 = 18\\pi\n\\end{aligned}$$\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "중심 O와 중심각 3π/4를 공유하는 두 부채꼴 사이 부채 종이 띠 영역 색칠(fill) 작도",
      "spec": "중심 O, 중심각 3π/4인 작은 부채꼴 OAB(반지름 4)와 큰 부채꼴 OCD(반지름 8)를 그리고, 두 호 사이의 부채꼴 띠 영역 ABDC를 색칠한다(종이의 넓이를 구하는 문항이므로 해당 영역만 제한적 채움 허용)."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "큰 부채꼴과 작은 부채꼴 넓이의 차 공식에 수치 대입만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "호도법 부채꼴 넓이 공식 $\\frac{1}{2}r^2\\theta$를 두 번 적용해 차를 구하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "큰 부채꼴 넓이에서 작은 부채꼴 넓이를 빼는 식 $\\frac{1}{2}\\theta(R^2-r^2)$에 $R=8, r=4, \\theta=\\frac{3}{4}\\pi$를 대입한다.",
    "decisiveStep": "$\\frac{3}{8}\\pi(64-16)=18\\pi$를 계산하는 단계",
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
            "quote": "반지름의 길이가 각각 4cm, 8cm"
          }
        ],
        "goal": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "종이의 넓이는?"
          }
        ],
        "method": [
          {
            "term": "넓이",
            "src": "solution",
            "quote": "\\frac{3}{8}\\pi(64-16)"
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
    "standardUnitKey": "H22-A-03",
    "subUnitKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "conceptClusterKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "category": "로그함수",
    "tags": [
      "H22-A-03",
      "H22-A-03-LOGARITHMIC_FUNCTION",
      "H22-A-03-LOGARITHMIC_FUNCTION"
    ],
    "content": "정의역이 $\\{x \\mid -1 \\le x \\le 2\\}$일 때, 두 함수 $y = 3^{-x} + 4$의 최댓값을 $a$, $y = \\log_2(3x + 10) + 2$의 최댓값을 $b$라 하자. $a + b$의 값은?",
    "choices": [
      "$10$",
      "$11$",
      "$12$",
      "$13$",
      "$14$"
    ],
    "answer": "④",
    "solution": "1) $y = 3^{-x} + 4 = \\left(\\dfrac{1}{3}\\right)^x + 4$는 감소함수이므로 $x = -1$일 때 최댓값 $a = 3^1 + 4 = 7$을 갖는다.\n2) $y = \\log_2(3x + 10) + 2$는 증가함수이므로 $x = 2$일 때 최댓값 $b = \\log_2 16 + 2 = 4 + 2 = 6$을 갖는다.\n따라서 $a + b = 7 + 6 = 13$이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "닫힌구간에서 지수·로그함수의 최댓값을 각각 구하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "증가·감소 판정과 양 끝점 대입만으로 완결되는 순수 대수 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수함수의 감소성과 로그함수의 증가성을 구별해 구간 끝점을 대입하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "감소 지수함수는 $x=-1$에서 최댓값 $7$, 증가 로그함수는 $x=2$에서 최댓값 $6$을 가짐을 이용해 합 $13$을 구한다.",
    "decisiveStep": "$a=3^1+4=7$과 $b=\\log_2 16+2=6$을 각각 양 끝점에서 구해 더하는 단계",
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
      "format": "단일 정답",
      "slots": {
        "given": [
          {
            "term": "지수함수",
            "src": "stem",
            "quote": "y = 3^{-x}+4"
          },
          {
            "term": "로그함수",
            "src": "stem",
            "quote": "y = \\log_2(3x+10)+2"
          }
        ],
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "a + b의 값은?"
          }
        ],
        "method": [
          {
            "term": "증가감소",
            "src": "solution",
            "quote": "감소함수이므로 x=-1일 때 최댓값"
          }
        ],
        "condition": [
          {
            "term": "정의역",
            "src": "stem",
            "quote": "-1 \\le x \\le 2"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/25_효천고_1학기_중간_고2_대수_유사4/q10-solution.svg",
    "solutionImageCaption": "같은 닫힌 구간에서 감소함수의 최댓값은 왼쪽, 증가함수의 최댓값은 오른쪽 끝이다."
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
    "content": "함수 $y = 3^{|x - 4|} + 5$의 그래프와 직선 $y = k$가 만나지 않을 때, 실수 $k$의 값의 범위로 옳은 것은?",
    "choices": [
      "$k < 5$",
      "$k \\le 5$",
      "$k = 5$",
      "$k < 6$",
      "$k \\le 6$"
    ],
    "answer": "④",
    "solution": "모든 실수 $x$에 대하여 $|x - 4| \\ge 0$이므로 $3^{|x - 4|} \\ge 3^0 = 1$이다.\n따라서 $y = 3^{|x - 4|} + 5 \\ge 6$이고 치역은 $\\{y \\mid y \\ge 6\\}$이다.\n직선 $y = k$와 만나지 않으려면 $k < 6$이어야 한다. 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "절댓값이 지수에 들어간 지수함수의 치역을 구하는 순수 수식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$|x-4|\\ge 0$에서 최솟값 $6$을 얻는 순수 대수 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값 지수함수의 최솟값이 $3^0+5=6$임을 이용해 만나지 않는 범위를 찾는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$|x-4|\\ge 0$이므로 $y=3^{|x-4|}+5\\ge 6$임을 보여 교점이 없을 조건 $k<6$을 구한다.",
    "decisiveStep": "$x=4$에서 $3^0+5=6$이 최솟값이므로 $k=6$에서는 만남을 확인해 $k<6$을 선택하는 단계",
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
      "format": "범위",
      "slots": {
        "given": [
          {
            "term": "지수함수",
            "src": "stem",
            "quote": "y = 3^{|x-4|} + 5"
          }
        ],
        "goal": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "실수 k의 값의 범위로 옳은 것은?"
          }
        ],
        "method": [
          {
            "term": "절댓값",
            "src": "solution",
            "quote": "|x-4| \\ge 0"
          }
        ],
        "condition": [
          {
            "term": "교점",
            "src": "stem",
            "quote": "직선 y=k가 만나지 않을 때"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/25_효천고_1학기_중간_고2_대수_유사4/q11-solution.svg",
    "solutionImageCaption": "절댓값 지수로 좌우가 대칭인 두 가지의 최저점과 만나는 기준 높이를 표시한다."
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
    "content": "$\\dfrac{\\pi}{2} < \\theta < \\pi$인 $\\theta$에 대하여 $\\sin\\theta = \\dfrac{\\sqrt{15}}{4}$일 때, $\\cos\\theta$의 값은?",
    "choices": [
      "$\\dfrac{1}{4}$",
      "$\\dfrac{1}{2}$",
      "$-\\dfrac{1}{4}$",
      "$-\\dfrac{1}{2}$",
      "$-\\dfrac{\\sqrt{15}}{4}$"
    ],
    "answer": "③",
    "solution": "$\\dfrac{\\pi}{2} < \\theta < \\pi$이므로 $\\theta$는 제$2$사분면의 각이고 $\\cos\\theta < 0$이다.\n$$\\cos\\theta = -\\sqrt{1 - \\sin^2\\theta} = -\\sqrt{1 - \\frac{15}{16}} = -\\frac{1}{4}$$\n따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "사분면과 $\\sin\\theta$ 값으로 $\\cos\\theta$를 구하는 순수 수식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "제곱관계와 제2사분면 부호 판별만으로 완결되는 순수 계산 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱관계와 사분면 부호 판별을 1회 적용하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "제2사분면 부호 $\\cos\\theta<0$과 $\\sin^2\\theta+\\cos^2\\theta=1$을 이용해 $-\\frac{1}{4}$을 구한다.",
    "decisiveStep": "$\\frac{\\pi}{2}<\\theta<\\pi$에서 음의 부호를 선택해 $-\\frac{1}{4}$을 얻는 단계",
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
      "format": "단일 정답",
      "slots": {
        "given": [
          {
            "term": "삼각함수",
            "src": "stem",
            "quote": "\\sin\\theta = \\frac{\\sqrt{15}}{4}"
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
            "term": "부호",
            "src": "solution",
            "quote": "\\cos\\theta < 0"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "\\frac{\\pi}{2} < \\theta < \\pi"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/25_효천고_1학기_중간_고2_대수_유사4/q12-solution.svg",
    "solutionImageCaption": "제2사분면의 동경에서 x성분이 음수라는 점을 보여 준다."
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
    "courseKey": "H22-A",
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
    "content": "함수 $y = a\\sin\\dfrac{\\pi}{3b}x$의 최댓값은 $4$이고 주기는 $12$이다. 두 양수 $a, b$의 합 $a + b$의 값은?",
    "choices": [
      "$6$",
      "$5$",
      "$7$",
      "$8$",
      "$4$"
    ],
    "answer": "①",
    "solution": "$a > 0$이므로 함수 $y = a\\sin\\dfrac{\\pi}{3b}x$의 최댓값은 $a = 4$이다.\n또 $b > 0$이므로 주기는\n$$\\frac{2\\pi}{\\frac{\\pi}{3b}} = 6b = 12 \\implies b = 2$$\n따라서 $a + b = 4 + 2 = 6$이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "사인함수의 최댓값과 주기로 미정계수를 구하는 순수 수식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "진폭 $a$와 주기 공식 $\\frac{2\\pi}{|\\omega|}$ 계산만으로 완결되는 순수 대수 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사인함수의 진폭과 주기 공식에 수치를 바로 대입하는 1단계 문항이다.",
    "level": "하",
    "primaryMethod": "최댓값 $a=4$와 주기 공식 $6b=12$에서 $b=2$를 구해 합 $6$을 계산한다.",
    "decisiveStep": "$\\frac{2\\pi}{\\pi/(3b)}=6b=12$에서 $b=2$를 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "그래프 변환",
      "l4": "주기·진폭"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-105은 ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "given": [
          {
            "term": "삼각함수",
            "src": "stem",
            "quote": "y = a\\sin\\frac{\\pi}{3b}x"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "a + b의 값은?"
          }
        ],
        "method": [
          {
            "term": "주기",
            "src": "solution",
            "quote": "6b = 12"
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
    "content": "$\\sin\\theta + \\cos\\theta = \\dfrac{1}{3}$일 때, $\\sin\\theta - \\cos\\theta$의 값은? (단, $\\sin\\theta < \\cos\\theta$)",
    "choices": [
      "$\\dfrac{\\sqrt{17}}{3}$",
      "$-\\dfrac{\\sqrt{15}}{3}$",
      "$-\\dfrac{4}{3}$",
      "$-\\dfrac{\\sqrt{19}}{3}$",
      "$-\\dfrac{\\sqrt{17}}{3}$"
    ],
    "answer": "⑤",
    "solution": "$\\sin\\theta + \\cos\\theta = \\dfrac{1}{3}$의 양변을 제곱하면\n$$1 + 2\\sin\\theta\\cos\\theta = \\frac{1}{9} \\implies 2\\sin\\theta\\cos\\theta = -\\frac{8}{9}$$\n따라서\n$$(\\sin\\theta - \\cos\\theta)^2 = 1 - 2\\sin\\theta\\cos\\theta = 1 - \\left(-\\frac{8}{9}\\right) = \\frac{17}{9}$$\n$\\sin\\theta < \\cos\\theta$이므로 $\\sin\\theta - \\cos\\theta < 0$이고, 따라서 $\\sin\\theta - \\cos\\theta = -\\dfrac{\\sqrt{17}}{3}$이다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각함수의 합에서 차를 구하는 순수 수식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "제곱관계와 $\\sin\\theta<\\cos\\theta$ 부호 판별만으로 완결되는 순수 대수 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱식을 이용해 차의 제곱을 구한 뒤 대소 조건으로 부호를 결정하는 2단계 문항이다.",
    "level": "하",
    "primaryMethod": "$\\sin\\theta+\\cos\\theta=\\frac{1}{3}$을 제곱해 $2\\sin\\theta\\cos\\theta=-\\frac{8}{9}$를 구한 뒤 $(\\sin\\theta-\\cos\\theta)^2=\\frac{17}{9}$과 부호 조건을 적용한다.",
    "decisiveStep": "$\\sin\\theta<\\cos\\theta$ 조건으로 음의 제곱근 $-\\frac{\\sqrt{17}}{3}$을 선택하는 단계",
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
      "format": "단일 정답",
      "slots": {
        "given": [
          {
            "term": "삼각함수",
            "src": "stem",
            "quote": "\\sin\\theta + \\cos\\theta = \\frac{1}{3}"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "\\sin\\theta - \\cos\\theta의 값은?"
          }
        ],
        "method": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "(\\sin\\theta-\\cos\\theta)^2 = 1 - 2\\sin\\theta\\cos\\theta"
          }
        ],
        "condition": [
          {
            "term": "부등식",
            "src": "stem",
            "quote": "\\sin\\theta < \\cos\\theta"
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
    "courseKey": "H22-A",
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
      "$y = \\sin 2x + 3$",
      "$y = \\sqrt{2}\\tan x - 1$",
      "$y = |3\\sin x|$",
      "$y = 2\\cos\\dfrac{x}{2} + 1$",
      "$y = \\cos(-2x) + 4$"
    ],
    "answer": "④",
    "solution": "각 함수의 주기를 구하면 다음과 같다.\n- ① $\\dfrac{2\\pi}{2} = \\pi$\n- ② $\\dfrac{\\pi}{1} = \\pi$\n- ③ $|\\sin x|$의 주기는 $\\pi$\n- ④ $\\dfrac{2\\pi}{1/2} = 4\\pi$\n- ⑤ $\\dfrac{2\\pi}{|-2|} = \\pi$\n따라서 주기가 나머지 넷과 다른 것은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다섯 삼각함수의 주기를 비교하는 순수 수식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "각 삼각함수의 주기 공식 적용만으로 완결되는 순수 판별 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사인·코사인·탄젠트 및 절댓값 함수의 주기를 종합 비교하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$\\sin, \\cos, \tan$과 절댓값 삼각함수의 주기를 각각 구해 $4\\pi$인 ④를 가려낸다.",
    "decisiveStep": "$|\\sin x|$의 주기가 $\\pi$이고 $\\cos(x/2)$의 주기가 $4\\pi$임을 구별하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "그래프 변환",
      "l4": "주기·진폭"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-105은 ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "판별형",
      "slots": {
        "given": [
          {
            "term": "삼각함수",
            "src": "stem",
            "quote": "y=\\sin 2x+3, y=|3\\sin x|"
          }
        ],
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
            "quote": "\\frac{2\\pi}{1/2} = 4\\pi"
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
    "content": "다음 그림과 같이 중심이 $\\mathrm{O}$, 반지름의 길이가 $1$인 사분원의 호 $\\mathrm{PQ}$를 $13$등분하는 점을 차례로 $\\mathrm{P}_1,\\ \\mathrm{P}_2,\\ \\cdots,\\ \\mathrm{P}_{12}$라 하자. 점 $\\mathrm{P}_1,\\ \\mathrm{P}_2,\\ \\cdots,\\ \\mathrm{P}_{12}$에서 선분 $\\mathrm{OP}$에 내린 수선의 발을 각각 $\\mathrm{Q}_1,\\ \\mathrm{Q}_2,\\ \\cdots,\\ \\mathrm{Q}_{12}$라 할 때, $\\overline{\\mathrm{OQ}_1}^{\\,2} + \\overline{\\mathrm{OQ}_2}^{\\,2} + \\cdots + \\overline{\\mathrm{OQ}_{12}}^{\\,2}$의 값은?",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$12$"
    ],
    "answer": "②",
    "solution": "호 $\\mathrm{PQ}$를 $13$등분하였으므로 $\\angle\\mathrm{P}_i\\mathrm{OP} = \\theta_i = \\dfrac{i\\pi}{26}$ ($i = 1, 2, \\dots, 12$)이다.\n반지름의 길이가 $1$이므로 $\\overline{\\mathrm{OQ}_i} = \\cos\\theta_i$이다.\n$\\theta_i + \\theta_{13-i} = \\dfrac{\\pi}{2}$이므로 $\\cos\\theta_{13-i} = \\sin\\theta_i$이고, 따라서\n$$\\cos^2\\theta_i + \\cos^2\\theta_{13-i} = \\cos^2\\theta_i + \\sin^2\\theta_i = 1$$\n구하는 합을 양 끝에서부터 $6$쌍으로 묶으면\n$$\\sum_{i=1}^{12} \\cos^2\\theta_i = \\sum_{i=1}^{6} (\\cos^2\\theta_i + \\cos^2\\theta_{13-i}) = 6 \\times 1 = 6$$\n따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "사분원 호 13등분점 P_1..P_12 및 수선의 발 Q_1..Q_12 직각표식 작도",
      "spec": "O(0,0), P(1,0), Q(0,1)인 반지름 1의 사분원을 그리고 호 PQ를 13등분한 점 P_1..P_12와 선분 OP 위의 수선의 발 Q_1..Q_12(수선 점선 및 직각표식 포함)를 표시한다. 면 채움은 하지 않는다."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "사분원 호 등분점 대칭각 θ_i와 π/2-θ_i 보조선 작도",
      "spec": "발문 도형에 반지름 OP_1, OP_{12} 보조선과 중심각 θ_1, π/2-θ_1 라벨을 추가한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사분원의 등분점을 코사인 좌표로 표현한 뒤 여각 공식과 제곱관계를 결합해 급수를 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "$\\overline{\\mathrm{OQ}_i}=\\cos\\frac{i\\pi}{26}$으로 두고 보각 관계 $\\cos^2\\theta_i+\\cos^2(\\frac{\\pi}{2}-\\theta_i)=1$로 $6$쌍을 묶어 $6$을 구한다.",
    "decisiveStep": "$12$개의 제곱항을 대칭인 $6$쌍으로 묶어 각 쌍의 합이 $1$임을 이용하는 단계",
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
      "format": "합",
      "slots": {
        "given": [
          {
            "term": "사분원",
            "src": "stem",
            "quote": "반지름의 길이가 1인 사분원의 호 PQ를 13등분"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "\\overline{OQ_1}^2+\\cdots+\\overline{OQ_{12}}^2의 값"
          }
        ],
        "method": [
          {
            "term": "삼각함수의성질",
            "src": "solution",
            "quote": "\\cos\\theta_{13-i}=\\sin\\theta_i"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "",
    "image": "assets/images/25_효천고_1학기_중간_고2_대수_유사4/q16-problem.svg",
    "imageAlt": "단위 사분원의 13등분점과 OP 위의 12개 수선발을 나타낸다.",
    "solutionImage": "assets/images/25_효천고_1학기_중간_고2_대수_유사4/q16-solution.svg",
    "solutionImageCaption": "서로 여각인 두 동경의 수선발을 비교한다."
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
    "content": "$2$보다 큰 실수 $a$에 대하여 $a \\le x < a^2$일 때, $(\\log_a x)^2$, $\\log_a x^2$, $\\log_a(\\log_a x)$를 크기순으로 옳게 나열한 것은?",
    "choices": [
      "$(\\log_a x)^2 < \\log_a(\\log_a x) < \\log_a x^2$",
      "$\\log_a(\\log_a x) < (\\log_a x)^2 < \\log_a x^2$",
      "$\\log_a(\\log_a x) < \\log_a x^2 < (\\log_a x)^2$",
      "$\\log_a x^2 < \\log_a(\\log_a x) < (\\log_a x)^2$",
      "$\\log_a x^2 < (\\log_a x)^2 < \\log_a(\\log_a x)$"
    ],
    "answer": "②",
    "solution": "$t = \\log_a x$라 하면 $a > 2$이고 $a \\le x < a^2$이므로 $1 \\le t < 2$이다.\n세 식을 $t$로 나타내면\n- $(\\log_a x)^2 = t^2$ ($1 \\le t^2 < 4$)\n- $\\log_a x^2 = 2\\log_a x = 2t$ ($2 \\le 2t < 4$)\n- $\\log_a(\\log_a x) = \\log_a t$: $1 \\le t < 2 < a$이므로 $0 \\le \\log_a t < \\log_a 2 < 1$\n또한 $1 \\le t < 2$에서 $t^2 - 2t = t(t - 2) < 0$이므로 $t^2 < 2t$이다.\n따라서 $\\log_a(\\log_a x) < (\\log_a x)^2 < \\log_a x^2$이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "세 로그 식의 대소를 비교하는 순수 수식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$t=\\log_a x \\in [1, 2)$ 치환 후 부등식 비교만으로 완결되는 순수 대수 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "문자로 주어진 범위 $a\\le x < a^2$와 $a>2$ 조건을 모두 활용해 세 로그 식의 대소를 비교하는 문항이다.",
    "level": "중",
    "primaryMethod": "$t=\\log_a x\\in[1,2)$로 치환해 $\\log_a t < 1 \\le t^2 < 2t$를 부등식 차로 증명한다.",
    "decisiveStep": "$1\\le t < 2 < a$에서 $\\log_a t < 1$이고 $t(t-2)<0$이므로 $t^2 < 2t$임을 밝히는 단계",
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
      "format": "대소비교",
      "slots": {
        "given": [
          {
            "term": "로그",
            "src": "stem",
            "quote": "(\\log_a x)^2, \\log_a x^2, \\log_a(\\log_a x)"
          }
        ],
        "goal": [
          {
            "term": "대소비교",
            "src": "stem",
            "quote": "크기순으로 옳게 나열한 것은?"
          }
        ],
        "method": [
          {
            "term": "치환",
            "src": "solution",
            "quote": "t = \\log_a x"
          }
        ],
        "condition": [
          {
            "term": "부등식",
            "src": "stem",
            "quote": "a > 2, a \\le x < a^2"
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
    "content": "두 집합 $A_9 = \\{\\log_9 1,\\ \\log_9 2,\\ \\log_9 3,\\ \\cdots,\\ \\log_9 150\\}$, $A_{3^k} = \\{\\log_{3^k} 1,\\ \\log_{3^k} 2,\\ \\log_{3^k} 3,\\ \\cdots,\\ \\log_{3^k} 150\\}$에 대하여 $n(A_9 \\cap A_{3^k}) = 5$를 만족시키는 홀수인 자연수 $k$의 값은?",
    "choices": [
      "$1$",
      "$2$",
      "$4$",
      "$5$",
      "$3$"
    ],
    "answer": "⑤",
    "solution": "$1 \\le m, n \\le 150$인 자연수 $m, n$에 대하여 $\\log_9 n = \\log_{3^k} m$이면\n$$\\frac{1}{2}\\log_3 n = \\frac{1}{k}\\log_3 m \\implies n^k = m^2$$\n$k$가 홀수이므로 $n=t^2$, $m=t^k$ ($t$는 자연수)이다. 서로 다른 $t$는 서로 다른 공통 원소를 준다. $k=1$이면 $t^2\\le150$을 만족하는 $t$가 $12$개이다. $k=3$이면 $t^3\\le150$을 만족하는 $t=1,2,3,4,5$가 가능해 정확히 $5$개이다. $k\\ge5$이면 $3^5>150$이므로 $t$는 최대 $2$이고 조건을 만족시키지 못한다. 따라서 $k=3$이고 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그 집합 교집합의 원소 개수를 부정방정식으로 세는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "밑변환으로 $n^k=m^2$을 세워 자연수 $k$별로 개수를 세는 순수 대수 풀이이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그 등식에서 자연수 부정방정식 $n^k=m^2$을 유도해 범위 $150$ 이하의 해 개수를 분류하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "$\\log_9 n=\\log_{3^k} m$을 $n^k=m^2$으로 바꾼 뒤 $k=3$일 때 $m=t^3\\le 150$의 해가 $5$개임을 보인다.",
    "decisiveStep": "$n^3=m^2$이 $n=t^2, m=t^3$ 매개변수 해를 가짐을 파악해 $t^3\\le 150$의 개수를 세는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "밑의 변환"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-076은 ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "given": [
          {
            "term": "집합",
            "src": "stem",
            "quote": "A_9, A_{3^k}"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "자연수 k의 값은?"
          }
        ],
        "method": [
          {
            "term": "밑변환",
            "src": "solution",
            "quote": "n^k = m^2"
          }
        ],
        "condition": [
          {
            "term": "원소의개수",
            "src": "stem",
            "quote": "n(A_9 \\cap A_{3^k}) = 5"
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
    "content": "상수 $k$ ($k > 0$)에 대하여 직선 $y = -x + 2k$가 두 함수 $f(x) = \\log(x - k)$, $g(x) = 10^{x+2} + k + 2$의 그래프와 만나는 점을 각각 $\\mathrm{A}, \\mathrm{B}$라 하자. $\\overline{\\mathrm{AB}} = 8\\sqrt{2}$일 때, $k$의 값은? (단, $\\log 3 = 0.4771$)",
    "choices": [
      "$2.3010$",
      "$2.4771$",
      "$3.4771$",
      "$3.6990$",
      "$4.4771$"
    ],
    "answer": "③",
    "solution": "직선 $y = -x + 2k$의 기울기가 $-1$이고 $\\overline{\\mathrm{AB}} = 8\\sqrt{2}$이므로 $|x_{\\mathrm{A}} - x_{\\mathrm{B}}| = 8$이다.\n$\\mathrm{B}(t,\\ 2k - t)$, $\\mathrm{A}(t + 8,\\ 2k - t - 8)$로 두자.\n- $\\mathrm{A}$가 $f(x) = \\log(x - k)$ 위: $10^{2k - t - 8} = t + 8 - k$\n- $\\mathrm{B}$가 $g(x) = 10^{x+2} + k + 2$ 위: $10^{t + 2} = k - t - 2$\n$u = t + 2$, $v = 2k - t - 8$로 두면 $u + v = 2k - 6$이므로\n$$10^v = u + 6 - k, \\qquad 10^u = v + 6 - k$$\n즉 $10^v + v = 10^u + u$이고 함수 $y = 10^z + z$는 일대일증가하므로 $u = v$이다.\n$2u = 2k - 6 \\implies u = k - 3$이고 $t = u - 2 = k - 5$이므로 $\\mathrm{A}(k + 3,\\ k - 3)$이다.\n$\\mathrm{A}$를 $f(x)$에 대입하면\n$$k - 3 = \\log((k + 3) - k) = \\log 3 = 0.4771 \\implies k = 3.4771$$\n따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "상용로그·지수함수와 기울기 -1 직선 y=-x+2k 교점 A, B 및 선분 AB 작도",
      "spec": "좌표평면 위에 f(x)=log(x-k), g(x)=10^{x+2}+k+2의 그래프와 직선 y=-x+2k를 그리고, 두 교점 A, B와 선분 AB를 표시한다."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "교점 A, B의 x좌표 차 8을 나타내는 직각삼각형 점선 보조선 작도",
      "spec": "발문 그래프 위에 점 A, B를 빗변으로 하는 가로 8, 세로 8인 직각삼각형 점선 보조선을 추가한다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동된 상용로그·지수 곡선과 직선의 교점 거리에서 대칭 변수 $u, v$를 잡아 단조성으로 $u=v$를 도출하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "기울기 $-1$과 $\\overline{\\mathrm{AB}}=8\\sqrt{2}$로 좌표를 두고 $10^u+u=10^v+v$의 단조성으로 $u=v$를 얻어 $\\mathrm{A}(k+3,k-3)$에서 $k=3.4771$을 구한다.",
    "decisiveStep": "$10^v+v=10^u+u$에서 증가함수의 일대일성으로 $u=v$, 즉 $x_{\\mathrm{A}}=k+3$을 이끌어내는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 활용",
      "l4": "그래프 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-094은 ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "given": [
          {
            "term": "로그함수",
            "src": "stem",
            "quote": "f(x)=\\log(x-k)"
          },
          {
            "term": "지수함수",
            "src": "stem",
            "quote": "g(x)=10^{x+2}+k+2"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "k의 값은?"
          }
        ],
        "method": [
          {
            "term": "증가감소",
            "src": "solution",
            "quote": "10^v+v=10^u+u"
          }
        ],
        "condition": [
          {
            "term": "길이",
            "src": "stem",
            "quote": "\\overline{\\mathrm{AB}}=8\\sqrt{2}"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/25_효천고_1학기_중간_고2_대수_유사4/q19-solution.svg",
    "solutionImageCaption": "원점을 (k,k)로 옮긴 좌표에서 교점의 가로 차 8과 세로 차 8이 같은 것을 확인한다."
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
    "courseKey": "H22-A",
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
    "content": "서술형 1. 두 부등식 $\\log_2(x - 1) < 3$과 $\\left(\\dfrac{1}{16}\\right)^x \\le \\left(\\dfrac{1}{8}\\right)^{x+1}$과 방정식 $2\\sin^2 x + \\sin x - 1 = 0$을 동시에 만족하는 $x$의 값을 구하는 과정을 서술하시오. (단, $0 \\le x < 2\\pi$)",
    "choices": [],
    "answer": "$\\dfrac{3}{2}\\pi$",
    "solution": "1) 로그부등식 $\\log_2(x - 1) < 3$에서 진수 조건 $x - 1 > 0 \\implies x > 1$이고, $x - 1 < 2^3 = 8 \\implies x < 9$이므로 $1 < x < 9$이다.\n2) 지수부등식 $\\left(\\dfrac{1}{16}\\right)^x \\le \\left(\\dfrac{1}{8}\\right)^{x+1}$에서\n$$2^{-4x} \\le 2^{-3x-3} \\implies -4x \\le -3x - 3 \\implies x \\ge 3$$\n1), 2)의 공통 범위는 $3 \\le x < 9$이다.\n3) 삼각방정식 $2\\sin^2 x + \\sin x - 1 = 0$에서 $(2\\sin x - 1)(\\sin x + 1) = 0$이므로 $\\sin x = \\dfrac{1}{2}$ 또는 $\\sin x = -1$이다.\n$0 \\le x < 2\\pi$에서 해는 $x = \\dfrac{\\pi}{6},\\ \\dfrac{5}{6}\\pi,\\ \\dfrac{3}{2}\\pi$이다.\n이 중 $\\dfrac{\\pi}{6} < 1$, $\\dfrac{5}{6}\\pi < 3$, $3 < \\dfrac{3}{2}\\pi < 9$이므로 조건을 동시에 만족하는 $x$의 값은 $\\dfrac{3}{2}\\pi$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그부등식, 지수부등식, 삼각방정식의 연립해를 구하는 순수 수식 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "각 부등식·방정식 풀이와 무리수 $\\pi$ 근사 비교로 완결되는 순수 대수 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그·지수부등식의 정수 구간과 삼각방정식의 호도법 해를 대소 비교해 연립해야 하는 문항이다.",
    "level": "중",
    "primaryMethod": "로그부등식($1<x<9$)과 지수부등식($x\\ge 3$)의 교집합 $[3, 9)$에 속하는 삼각방정식의 해 $\\frac{3}{2}\\pi$를 고른다.",
    "decisiveStep": "$\\frac{5}{6}\\pi \\approx 2.62 < 3$과 $3 < \\frac{3}{2}\\pi \\approx 4.71 < 9$를 비교해 유일해를 택하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각방정식·부등식",
      "l4": "주기 구간의 해"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-102은 ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "given": [
          {
            "term": "로그부등식",
            "src": "stem",
            "quote": "\\log_2(x-1) < 3"
          },
          {
            "term": "삼각방정식",
            "src": "stem",
            "quote": "2\\sin^2 x + \\sin x - 1 = 0"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "x의 값을 구하는 과정"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "(2\\sin x-1)(\\sin x+1)=0"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "0 \\le x < 2\\pi"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/25_효천고_1학기_중간_고2_대수_유사4/q20-solution.svg",
    "solutionImageCaption": "세 사인 후보 중 앞의 두 후보는 x≥3 조건을 넘지 못하고 마지막이 남는다."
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
    "courseKey": "H22-A",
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
    "content": "재학이는 다음 문제를 주어진 시간 안에 해결하지 못하고 답안을 제출하였다. 재학이의 미완성된 풀이를 이용하여 다음 문제의 답을 옳게 구한 것은?\n\n\n[문제] 세 함수 $f(x) = \\cos\\pi x$, $g(x) = \\sin\\pi x$, $h(x) = ax + b$가 다음 조건을 만족시킬 때, 홀수인 자연수 $b$의 값은? (단, $a$는 자연수)\n(가) $0 \\le x \\le 4$일 때, 방정식 $(f \\circ h)(x) = (h \\circ g)\\left(\\dfrac{3}{2}\\right)$의 서로 다른 실근의 개수는 홀수이다.\n(나) $0 \\le x \\le 4$일 때, 방정식 $(f \\circ h)(x) = (h \\circ g)(t)$의 서로 다른 모든 실근의 합이 $72$가 되도록 하는 실수 $t$가 존재한다.\n\n\n[재학이의 풀이 과정] $(f \\circ h)(x) = \\cos(a\\pi x + b\\pi) = -\\cos(a\\pi x)$이고, $(h \\circ g)\\left(\\dfrac{3}{2}\\right) = -a + b = -1$에서 $b = a - 1$이다. $0 \\le x \\le 4$에서 $y = -\\cos(a\\pi x)$는 직선 $x = 2$에 대하여 대칭이다.",
    "choices": [
      "$15$",
      "$17$",
      "$19$",
      "$21$",
      "$23$"
    ],
    "answer": "②",
    "solution": "$b = a - 1$이 홀수이므로 $a$는 짝수이다.\n$0 \\le x \\le 4$에서 방정식 $-\\cos(a\\pi x) = c$ (단, $c = a\\sin\\pi t + b$)의 해는 직선 $x = 2$에 대하여 대칭이므로,\n서로 다른 실근의 개수를 $N$이라 하면 모든 실근의 합은 $2N$이다.\n($x = 2$ 자체가 근인 경우에도 $N$이 홀수이고 합은 $2N$이다.)\n조건 (나)에서 $2N = 72 \\implies N = 36$이다.\n$y = -\\cos(a\\pi x)$는 $0 \\le x \\le 4$에서 주기 $\\dfrac{2}{a}$가 $2a$번 반복되므로 수평선 $y = c$와의 교점 개수 $N$은\n- $-1 < c < 1$일 때: $4a$개\n- $c = 1$일 때: $2a$개\n- $c = -1$일 때: $2a + 1$개\n$N = 36$은 짝수이므로 $4a = 36$ 또는 $2a = 36$이다.\n- $4a = 36 \\implies a = 9$ (홀수이므로 $b = 8$이 되어 모순)\n- $2a = 36 \\implies a = 18$ ($b = 17$, 홀수이므로 성립!)\n따라서 $b = 17$이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "주기 삼각함수의 대칭성과 교점 개수로 미정계수를 구하는 풀이 완성형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대칭합 $2N=72$에서 $N=36$을 구하고 $4a=36$과 $2a=36$의 홀짝성 판별만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합성 삼각방정식의 대칭성($x=2$)으로 근의 개수 $N$을 역산한 뒤 홀짝성 조건으로 $2a=N$을 가려내는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "대칭성으로 실근 개수 $N=72/2=36$을 구하고, 수평선 높이별 교점 수 $4a, 2a$ 중 $b$가 홀수인 $2a=36$($a=18, b=17$)을 확정한다.",
    "decisiveStep": "$4a=36$에서 나오는 $a=9$가 $b=a-1$의 홀수 조건에 모순됨을 가려내 $2a=36$을 선택하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각방정식·부등식",
      "l4": "그래프를 이용한 해"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-101은 ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "given": [
          {
            "term": "삼각방정식",
            "src": "stem",
            "quote": "(f\\circ h)(x)=(h\\circ g)(t)"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "홀수인 자연수 b의 값은?"
          }
        ],
        "method": [
          {
            "term": "대칭성",
            "src": "stem",
            "quote": "직선 x=2에 대하여 대칭"
          },
          {
            "term": "주기",
            "src": "solution",
            "quote": "2a = 36"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "홀수인 자연수 b"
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
    "score": 5,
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
    "content": "서술형 2. 등식 $(3^x + 3^{-x})^2 - 2(3^x + 3^{-x}) = 8$을 만족시키는 실수 $x$에 대하여 $27^x + 27^{-x}$의 값을 구하는 과정을 서술하시오.",
    "choices": [],
    "answer": "52",
    "solution": "$t = 3^x + 3^{-x}$이라 하면 산술·기하 평균의 관계에 의하여 $t \\ge 2$이다.\n주어진 등식은 $t^2 - 2t - 8 = 0$이므로\n$$(t - 4)(t + 2) = 0 \\implies t = 4 \\quad (\\because t \\ge 2)$$\n따라서 구하는 값은\n$$\\begin{aligned}\n27^x + 27^{-x} &= (3^x)^3 + (3^{-x})^3 \\\\\n&= t^3 - 3t = 4^3 - 3 \\times 4 = 64 - 12 = 52\n\\end{aligned}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수식의 치환과 세제곱 곱셈 공식 변형을 묻는 순수 수식 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$t=3^x+3^{-x}\\ge 2$ 치환과 이차방정식·세제곱 공식만으로 완결되는 순수 대수 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "치환 후 $t\\ge 2$ 범위로 해를 좁히고 세제곱 곱셈 공식으로 연결하는 2단계 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$t=3^x+3^{-x}\\ge 2$ 치환으로 $t=4$를 구하고 세제곱 항등식 $t^3-3t$에 대입해 $52$를 구한다.",
    "decisiveStep": "$t^2-2t-8=0$에서 $t\\ge 2$ 조건으로 $t=4$만 선택하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수법칙",
      "l4": "조건식"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-072은 ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "given": [
          {
            "term": "지수",
            "src": "stem",
            "quote": "(3^x+3^{-x})^2-2(3^x+3^{-x})=8"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "27^x+27^{-x}의 값"
          }
        ],
        "method": [
          {
            "term": "치환",
            "src": "solution",
            "quote": "t = 3^x + 3^{-x}"
          },
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "t^3 - 3t"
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
    "courseKey": "H22-A",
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
    "content": "서술형 3. 두 함수 $f(x) = 2\\sin x + a$, $g(x) = -2\\cos x + b$의 그래프는 $x=\\dfrac{7\\pi}{4}$에서 만난다. $0 \\le x < 2\\pi$에서 정의된 함수 $h(x) = \\dfrac{|f(x) - g(x)| + f(x) + g(x)}{2}$에 대하여 $h(x)$의 최솟값은 $0$이다. $h(x) = k$ ($k > 2$)가 서로 다른 세 실근을 가질 때, $a, b, k$의 값과 $h(x)$의 최댓값 $m$의 곱 $a \\times b \\times k \\times m$의 값을 구하는 과정을 서술하시오.",
    "choices": [],
    "answer": "$8 + 8\\sqrt{2}$",
    "solution": "$h(x) = \\max\\{f(x),\\ g(x)\\}$이다. 주어진 교점에서 $2\\sin x=-2\\cos x$이므로 $a=b$이다.\n$0 \\le x < 2\\pi$에서 두 그래프가 만나는 점은 $2\\sin x + a = -2\\cos x + b$가 되는 두 교점 $x = \\dfrac{3}{4}\\pi$와 $x = \\dfrac{7}{4}\\pi$이다.\n$h(x)$의 최솟값은 낮은 쪽 교점 $x = \\dfrac{7}{4}\\pi$에서 나타나므로\n$$f\\left(\\frac{7}{4}\\pi\\right) = 2\\left(-\\frac{\\sqrt{2}}{2}\\right) + a = 0 \\implies a = \\sqrt{2}, \\qquad g\\left(\\frac{7}{4}\\pi\\right) = -2\\left(\\frac{\\sqrt{2}}{2}\\right) + b = 0 \\implies b = \\sqrt{2}$$\n이제 $h(x)$의 그래프는 $0 \\le x < \\frac{3}{4}\\pi$와 $\\frac{7}{4}\\pi \\le x < 2\\pi$에서 $f(x) = 2\\sin x + \\sqrt{2}$, $\\frac{3}{4}\\pi \\le x < \\frac{7}{4}\\pi$에서 $g(x) = -2\\cos x + \\sqrt{2}$이다.\n따라서 $h(x) = k$ ($k > 2$)가 서로 다른 세 실근을 가지려면 직선 $y = k$가 두 곡선의 위쪽 교점 $\\left(\\dfrac{3}{4}\\pi,\\ 2\\sqrt{2}\\right)$를 지나야 하므로 $k = 2\\sqrt{2}$이다.\n또한 $h(x)$의 최댓값 $m$은 $x = \\dfrac{\\pi}{2}$ 또는 $x = \\pi$에서 $m = 2 + \\sqrt{2}$이다.\n그러므로 구하는 곱은\n$$a \\times b \\times k \\times m = \\sqrt{2} \\times \\sqrt{2} \\times 2\\sqrt{2} \\times (2 + \\sqrt{2}) = 4\\sqrt{2}(2 + \\sqrt{2}) = 8 + 8\\sqrt{2}$$",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "0<=x<2π에서 두 삼각함수 f(x)=2sin(x)+√2, g(x)=-2cos(x)+√2의 교점 그래프 작도",
      "spec": "0<=x<2π 구간에서 f(x)=2sin x + √2와 g(x)=-2cos x + √2의 두 그래프를 그리고, 낮은 교점 (7π/4, 0)이 x축에 접함을 표시한다."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "h(x)=max(f,g) 굵은 곡선 강조 및 세 실근 수평선 y=2√2 작도",
      "spec": "발문 그래프 위에 h(x)=max(f(x), g(x))의 상부 곡선을 강조하고, 수평선 y=2√2와의 교점 3개 및 최댓값 y=2+√2를 표기한다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값 최대 함수 $\\max(f,g)$의 그래프를 해석해 최솟값, 최댓값, 교점 수평선 높이를 모두 찾아야 하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "$h(x)=\\max(f,g)$의 최솟값 $0$을 교점 $x=\\frac{7}{4}\\pi$에 대응시켜 $a=b=\\sqrt{2}$를 구하고 세 실근 조건으로 $k=2\\sqrt{2}$를 찾는다.",
    "decisiveStep": "$h(x)=k$ ($k>2$)의 실근이 $3$개가 되는 높이가 두 그래프의 위쪽 교점 $y=2\\sqrt{2}$임을 파악하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "그래프 활용",
      "l4": "최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-108은 ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "given": [
          {
            "term": "삼각함수",
            "src": "stem",
            "quote": "f(x)=2\\sin x+a, g(x)=-2\\cos x+b"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "a \\times b \\times k \\times m의 값"
          }
        ],
        "method": [
          {
            "term": "교점",
            "src": "solution",
            "quote": "h(x) = \\max\\{f(x), g(x)\\}"
          }
        ],
        "condition": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "h(x)의 최솟값은 0"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/25_효천고_1학기_중간_고2_대수_유사4/q23-solution.svg",
    "solutionImageCaption": "두 곡선 중 큰 값을 택한 h에서, 두 봉우리 사이의 접합 높이가 세 교점을 만든다."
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
    "courseKey": "H22-A",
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
    "content": "서술형 4. 함수 $f(x) = \\left|\\cos 2\\left(x - \\dfrac{\\pi}{3}\\right)\\right| + \\dfrac{1}{2}$ ($-\\pi \\le x \\le \\pi$)의 그래프가 두 직선 $y = k$, $y = 1$과 만나는 서로 다른 점의 개수를 각각 $m, n$이라 할 때, $m - n = -1$이면 $k$의 범위와 $f(x) = k$의 모든 실근의 합을 구하는 과정을 각각 서술하시오. (단, $k$는 양의 실수)",
    "choices": [],
    "answer": "$\\dfrac{1}{2} < k < 1$이면 $-\\dfrac{4}{3}\\pi$, $1 < k < \\dfrac{3}{2}$이면 $\\dfrac{2}{3}\\pi$",
    "solution": "함수 $f(x)$의 최솟값은 $\\dfrac{1}{2}$, 최댓값은 $\\dfrac{3}{2}$이고 주기는 $\\dfrac{\\pi}{2}$이므로 $[-\\pi,\\ \\pi]$에 $4$주기가 들어간다.\n1) $y = 1$과의 교점 개수 $n$: $\\left|\\cos 2\\left(x - \\dfrac{\\pi}{3}\\right)\\right| = \\dfrac{1}{2}$을 풀면 각 주기마다 $2$개씩 $8$개의 교점이 있고,\n   양 끝점 $x = \\pm\\pi$에서도 $\\left|\\cos\\left(\\pm 2\\pi - \\dfrac{2}{3}\\pi\\right)\\right| = \\dfrac{1}{2}$이므로 총 $n = 9$개이다.\n2) $m - n = -1$에서 $m = 8$이므로 $k$의 범위는 $\\dfrac{1}{2} < k < 1$ 또는 $1 < k < \\dfrac{3}{2}$이다.\n3) $u = 2\\left(x - \\dfrac{\\pi}{3}\\right)$라 하면 $-\\dfrac{8}{3}\\pi \\le u \\le \\dfrac{4}{3}\\pi$이고 $x = \\dfrac{u}{2} + \\dfrac{\\pi}{3}$이다.\n   - $\\dfrac{1}{2} < k < 1$일 때: $|\\cos u| = k - \\dfrac{1}{2} \\in \\left(0, \\dfrac{1}{2}\\right)$의 $8$개 근은 $\\cos u = 0$인 네 점 $u = -\\dfrac{5}{2}\\pi, -\\dfrac{3}{2}\\pi, -\\dfrac{1}{2}\\pi, \\dfrac{1}{2}\\pi$ 주위에 $2$개씩 대칭이므로\n     $$\\sum u = 2\\left(-\\frac{5}{2}\\pi - \\frac{3}{2}\\pi - \\frac{1}{2}\\pi + \\frac{1}{2}\\pi\\right) = -8\\pi \\implies \\sum x = \\frac{-8\\pi}{2} + 8\\cdot\\frac{\\pi}{3} = -\\frac{4}{3}\\pi$$\n   - $1 < k < \\dfrac{3}{2}$일 때: $|\\cos u| = k - \\dfrac{1}{2} \\in \\left(\\dfrac{1}{2}, 1\\right)$의 $8$개 근은 $|\\cos u| = 1$인 네 점 $u = -2\\pi, -\\pi, 0, \\pi$ 주위에 $2$개씩 대칭이므로\n     $$\\sum u = 2(-2\\pi - \\pi + 0 + \\pi) = -4\\pi \\implies \\sum x = \\frac{-4\\pi}{2} + 8\\cdot\\frac{\\pi}{3} = \\frac{2}{3}\\pi$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "절댓값 코사인 함수와 수평선의 교점 개수를 분석하는 순수 수식 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "절댓값 위상이동 코사인 함수 f(x)=|cos(2(x-π/3))|+1/2 그래프와 y=1, y=k 교점 작도",
      "spec": "-π<=x<=π 구간에서 f(x)=|cos(2(x-π/3))|+1/2의 그래프와 수평선 y=1(양 끝점 포함 9개 교점) 및 y=k(8개 교점)를 그려 대칭성을 시각화한다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "B45",
    "difficultyReason": "주기·위상 이동된 절댓값 코사인의 경계점 교점 개수($n=9$)와 두 $k$ 구간에서의 대칭 중심 차이를 모두 구분해야 하는 최고난도 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "$y=1$이 양 끝점 $x=\\pm\\pi$를 지나 $n=9$임을 구해 $m=8$이 되는 $k$의 두 구간에서 대칭축 합으로 실근 합을 계산한다.",
    "decisiveStep": "양 끝점 $x=\\pm\\pi$에서 $f(\\pm\\pi)=1$이므로 $n=9$가 되고, $\\frac{1}{2}<k<1$과 $1<k<\\frac{3}{2}$의 대칭 중심이 달라짐을 구분하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각방정식·부등식",
      "l4": "그래프를 이용한 해"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-101은 ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "합",
      "slots": {
        "given": [
          {
            "term": "삼각함수",
            "src": "stem",
            "quote": "f(x)=\\left|\\cos 2\\left(x-\\frac{\\pi}{3}\\right)\\right|+\\frac{1}{2}"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "k의 범위와 모든 실근의 합"
          }
        ],
        "method": [
          {
            "term": "대칭성",
            "src": "solution",
            "quote": "네 점 주위에 2개씩 대칭"
          },
          {
            "term": "주기",
            "src": "solution",
            "quote": "주기는 \\frac{\\pi}{2}"
          }
        ],
        "condition": [
          {
            "term": "원소의개수",
            "src": "stem",
            "quote": "m - n = -1"
          }
        ]
      },
      "steps": []
    },
    "hold": ""
  }
];
