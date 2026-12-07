/* 25_제일고_1학기_중간_고2_대수_유사2 */
window.examTitle = "25_제일고_1학기_중간_고2_대수_유사";
window.examDisplayTitle = "25_제일고_1학기_중간_고2_대수_유사";
window.examMeta = {
  "stem": "25_제일고_1학기_중간_고2_대수_유사",
  "sourceArchiveFile": "original/high/h2/1mid/25_제일고_1학기_중간_고2_대수.js",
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
    "standardUnitKey": "H22-A-03",
    "subUnitKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "conceptClusterKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "category": "로그함수",
    "tags": [
      "H22-A-03",
      "H22-A-03-LOGARITHMIC_FUNCTION",
      "H22-A-03-LOGARITHMIC_FUNCTION"
    ],
    "content": "로그함수 $y = \\log_a x$ ($a > 0$, $a \\neq 1$)의 그래프의 성질로 옳지 않은 것은?",
    "choices": [
      "그래프는 점 $(0,\\ 1)$을 지나고 $x$축을 점근선으로 갖는다.",
      "정의역은 양의 실수 전체의 집합이다.",
      "치역은 실수 전체의 집합이다.",
      "$a > 1$일 때, $x$의 값이 증가하면 $y$의 값도 증가한다.",
      "$0 < a < 1$일 때, $x$의 값이 증가하면 $y$의 값은 감소한다."
    ],
    "answer": "①",
    "solution": "로그함수 $y = \\log_a x$ ($a>0, a\\neq 1$)의 그래프는 점 $(1,\\ 0)$을 지나고, $y$축(직선 $x = 0$)을 점근선으로 갖는다. 따라서 옳지 않은 설명은 ①이다.",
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
    "difficultyReason": "기본 로그함수의 정점과 점근선을 점검하는 1단계 개념 문항이다.",
    "level": "하",
    "primaryMethod": "로그함수 $y=\\log_a x$의 정의역·치역·단조성·정점·점근선을 5개 선지에서 확인한다.",
    "decisiveStep": "정점 $(1, 0)$과 점근선 $x=0$($y$축)을 거꾸로 적은 ①을 가려낸다.",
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
            "term": "점근선",
            "src": "solution",
            "quote": "y축(x=0)"
          },
          {
            "term": "로그함수",
            "src": "solution",
            "quote": "점 (1, 0)을 지남"
          }
        ],
        "given": [
          {
            "term": "로그함수",
            "src": "stem",
            "quote": "y=\\log_a x"
          }
        ],
        "condition": [
          {
            "term": "양수",
            "src": "stem",
            "quote": "a>0, a\\neq 1"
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
    "standardUnitKey": "H22-A-03",
    "subUnitKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "conceptClusterKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "category": "로그함수",
    "tags": [
      "H22-A-03",
      "H22-A-03-LOGARITHMIC_FUNCTION",
      "H22-A-03-LOGARITHMIC_FUNCTION"
    ],
    "content": "함수 $y = \\log_5(x - 3) + 2$의 그래프는 $y = \\log_5 x$의 그래프를 $x$축의 방향으로 $a$만큼, $y$축의 방향으로 $b$만큼 평행이동한 것이다. $a + b$의 값은?",
    "choices": [
      "$-5$",
      "$-1$",
      "$1$",
      "$5$",
      "$6$"
    ],
    "answer": "④",
    "solution": "$y = \\log_5 x$의 그래프를 $x$축의 방향으로 $a$만큼, $y$축의 방향으로 $b$만큼 평행이동하면 $$y = \\log_5(x - a) + b$$ 이므로 $a = 3$, $b = 2$이다. 따라서 $a + b = 3 + 2 = 5$이므로 정답은 ④이다.",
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
    "difficultyReason": "로그함수의 평행이동 식에서 이동량을 바로 읽는 1단계 문항이다.",
    "level": "하",
    "primaryMethod": "평행이동 공식 $y=\\log_5(x-a)+b$와 주어진 식을 직접 비교해 $a, b$를 구한다.",
    "decisiveStep": "$x-3$에서 $a=3$, 상수항 $+2$에서 $b=2$를 읽어 더한다.",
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
            "term": "값",
            "src": "stem",
            "quote": "a+b의 값은?"
          }
        ],
        "method": [
          {
            "term": "평행이동",
            "src": "solution",
            "quote": "a=3, b=2"
          }
        ],
        "given": [
          {
            "term": "로그함수",
            "src": "stem",
            "quote": "y=\\log_5(x-3)+2"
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
    "standardUnitKey": "H22-A-03",
    "subUnitKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "conceptClusterKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "category": "로그함수",
    "tags": [
      "H22-A-03",
      "H22-A-03-LOGARITHMIC_FUNCTION",
      "H22-A-03-LOGARITHMIC_FUNCTION"
    ],
    "content": "방정식 $\\log_3(2x + 15) = 2\\log_3 x$의 해는?",
    "choices": [
      "$-3$",
      "$1$",
      "$3$",
      "$5$",
      "$9$"
    ],
    "answer": "④",
    "solution": "진수 조건에 의하여 $2x + 15 > 0$이고 $x > 0 \\implies x > 0$이다. 주어진 방정식을 정리하면 $$\\log_3(2x + 15) = \\log_3 x^2 \\implies x^2 - 2x - 15 = 0 \\implies (x - 5)(x + 3) = 0$$ 진수 조건 $x > 0$을 만족시키는 해는 $x = 5$이다. 따라서 정답은 ④이다.",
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
    "difficultyReason": "로그방정식의 기본 풀이와 진수 조건 확인을 결합한 1단계 문항이다.",
    "level": "하",
    "primaryMethod": "진수 조건 $x>0$을 확인하고 계수 $2$를 진수의 지수로 올려 이차방정식 $x^2-2x-15=0$을 푼다.",
    "decisiveStep": "두 근 $5, -3$ 중 진수 조건 $x>0$으로 $x=5$만 선택한다.",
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
            "term": "해",
            "src": "stem",
            "quote": "해는?"
          }
        ],
        "method": [
          {
            "term": "로그방정식",
            "src": "solution",
            "quote": "x^2-2x-15=0"
          },
          {
            "term": "로그",
            "src": "solution",
            "quote": "진수 조건 x>0"
          }
        ],
        "given": [
          {
            "term": "로그방정식",
            "src": "stem",
            "quote": "\\log_3(2x+15)=2\\log_3 x"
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
    "category": "지수",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "$\\dfrac{\\sqrt[4]{81}}{\\sqrt[4]{\\sqrt{81}}}$의 값은?",
    "choices": [
      "$\\sqrt{3}$",
      "$3$",
      "$3\\sqrt{3}$",
      "$9$",
      "$9\\sqrt{3}$"
    ],
    "answer": "①",
    "solution": "$\\begin{aligned} \\frac{\\sqrt[4]{81}}{\\sqrt[4]{\\sqrt{81}}} &= \\frac{\\sqrt[4]{3^4}}{\\sqrt[8]{3^4}} = \\frac{3}{3^{\\frac{1}{2}}} = \\frac{3}{\\sqrt{3}} = \\sqrt{3} \\end{aligned}$ 따라서 정답은 ①이다.",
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
    "difficultyReason": "거듭제곱근의 성질과 유리화·지수 나눗셈을 바로 적용하는 1단계 문항이다.",
    "level": "하",
    "primaryMethod": "분자·분모의 거듭제곱근을 밑 $3$의 지수로 정리하여 나눗셈을 계산한다.",
    "decisiveStep": "$\\sqrt[4]{81}=3$과 $\\sqrt[8]{81}=\\sqrt{3}$을 나누어 $\\sqrt{3}$을 얻는다.",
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
            "quote": "\\frac{3}{\\sqrt{3}}=\\sqrt{3}"
          }
        ],
        "given": [
          {
            "term": "거듭제곱근",
            "src": "stem",
            "quote": "\\frac{\\sqrt[4]{81}}{\\sqrt[4]{\\sqrt{81}}}"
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
    "content": "$\\log 2 = a$, $\\log 3 = b$일 때, $\\log_{12} 45$를 $a$, $b$에 대한 식으로 나타내면?",
    "choices": [
      "$\\dfrac{1 - a + 2b}{a + 2b}$",
      "$\\dfrac{1 + a + 2b}{2a + b}$",
      "$\\dfrac{1 - a + 2b}{2a + b}$",
      "$\\dfrac{2 - a + b}{2a + b}$",
      "$\\dfrac{1 - a + b}{2a + b}$"
    ],
    "answer": "③",
    "solution": "밑이 $10$인 상용로그로 밑변환하고 $45 = \\dfrac{10 \\times 3^2}{2}$, $12 = 2^2 \\times 3$으로 분해하면 $$\\log_{12} 45 = \\frac{\\log 45}{\\log 12} = \\frac{\\log 10 + 2\\log 3 - \\log 2}{2\\log 2 + \\log 3} = \\frac{1 - a + 2b}{2a + b}$$ 따라서 정답은 ③이다.",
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
    "difficultyReason": "상용로그 밑변환과 $\\log 5=1-\\log 2$ 변형을 결합한 기본 문항이다.",
    "level": "하",
    "primaryMethod": "상용로그로 밑변환한 뒤 $\\log 45=1-\\log 2+2\\log 3$과 $\\log 12=2\\log 2+\\log 3$을 대입한다.",
    "decisiveStep": "$45=\\frac{90}{2}$를 이용해 $\\log 5=1-a$로 바꾸어 $\\frac{1-a+2b}{2a+b}$를 얻는다.",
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
            "quote": "a, b에 대한 식으로 나타내면?"
          }
        ],
        "method": [
          {
            "term": "밑변환",
            "src": "solution",
            "quote": "\\frac{\\log 45}{\\log 12}"
          },
          {
            "term": "상용로그",
            "src": "solution",
            "quote": "\\log 5=1-a"
          }
        ],
        "given": [
          {
            "term": "상용로그",
            "src": "stem",
            "quote": "\\log 2=a, \\log 3=b"
          }
        ],
        "condition": []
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
    "content": "다음을 만족시키는 $\\theta$와 같은 사분면에 속하는 각은? $$\\sin\\theta \\cos\\theta < 0,\\qquad \\cos\\theta \\tan\\theta > 0$$",
    "choices": [
      "$-\\dfrac{9}{5}\\pi$",
      "$\\dfrac{2}{3}\\pi$",
      "$-\\dfrac{1}{4}\\pi$",
      "$\\dfrac{4}{3}\\pi$",
      "$\\dfrac{7}{4}\\pi$"
    ],
    "answer": "②",
    "solution": "$\\cos\\theta \\tan\\theta = \\sin\\theta > 0$이고 $\\sin\\theta \\cos\\theta < 0$이므로 $\\cos\\theta < 0$이다. 따라서 $\\theta$는 제$2$사분면의 각이다. 각 선지의 사분면을 판별하면:\n\n\n* ① $-\\frac{9}{5}\\pi = -2\\pi + \\frac{1}{5}\\pi$ (제$1$사분면)\n* ② $\\frac{2}{3}\\pi$ (제$2$사분면)\n* ③ $-\\frac{1}{4}\\pi$ (제$4$사분면)\n* ④ $\\frac{4}{3}\\pi$ (제$3$사분면)\n* ⑤ $\\frac{7}{4}\\pi$ (제$4$사분면) 따라서 제$2$사분면에 속하는 각은 ②이다.",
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
    "difficultyReason": "삼각함수 부호 조건으로 사분면을 결정하고 호도법 각의 위치를 확인하는 2단계 문항이다.",
    "level": "하",
    "primaryMethod": "$\\cos\\theta\\tan\\theta=\\sin\\theta>0$과 $\\sin\\theta\\cos\\theta<0$으로 제2사분면을 판별해 같은 사분면 각을 찾는다.",
    "decisiveStep": "$\\sin\\theta>0, \\cos\\theta<0$에서 제2사분면 각 $\\frac{2}{3}\\pi$를 선택한다.",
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
            "term": "사분면",
            "src": "stem",
            "quote": "같은 사분면에 속하는 각은?"
          }
        ],
        "method": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "\\sin\\theta>0, \\cos\\theta<0"
          }
        ],
        "given": [
          {
            "term": "삼각함수",
            "src": "stem",
            "quote": "\\sin\\theta\\cos\\theta<0, \\cos\\theta\\tan\\theta>0"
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
    "content": "함수 $y = \\log_4(x + 2)$의 점근선과 함수 $y = 3^{-x} + t$의 그래프가 만나는 점이 $x$축 위에 있을 때, 상수 $t$의 값은?",
    "choices": [
      "$9$",
      "$3$",
      "$-1$",
      "$-3$",
      "$-9$"
    ],
    "answer": "⑤",
    "solution": "함수 $y = \\log_4(x + 2)$의 점근선은 직선 $x = -2$이다. 직선 $x = -2$와 함수 $y = 3^{-x} + t$의 그래프가 만나는 점의 좌표는 $(-2,\\ 3^2 + t) = (-2,\\ 9 + t)$이다. 이 점이 $x$축 위에 있으므로 $y$좌표가 $0$이어야 한다. $$9 + t = 0 \\implies t = -9$$ 따라서 정답은 ⑤이다.",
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
    "difficultyReason": "로그함수 점근선과 지수함수 $x$절편 조건을 결합한 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "로그함수의 점근선 $x=-2$를 지수함수에 대입한 교점의 $y$좌표가 $0$이 되도록 $t$를 구한다.",
    "decisiveStep": "$x=-2$에서 $3^2+t=0\\implies t=-9$를 계산한다.",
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
            "quote": "상수 t의 값은?"
          }
        ],
        "method": [
          {
            "term": "점근선",
            "src": "solution",
            "quote": "x=-2"
          }
        ],
        "given": [
          {
            "term": "로그함수",
            "src": "stem",
            "quote": "y=\\log_4(x+2)"
          },
          {
            "term": "지수함수",
            "src": "stem",
            "quote": "y=3^{-x}+t"
          }
        ],
        "condition": [
          {
            "term": "조건",
            "src": "stem",
            "quote": "x축 위에 있을 때"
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
    "score": 4.1,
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
    "content": "$4^{\\frac{1}{a}} = 9^{\\frac{1}{b}} = k$이고 $a + b = \\dfrac{1}{3}$일 때, $\\log_6 k$의 값은?",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "⑤",
    "solution": "$4^{\\frac{1}{a}} = k$에서 $4 = k^a$, $9^{\\frac{1}{b}} = k$에서 $9 = k^b$이다. 두 식을 변끼리 곱하면 $$k^{a+b} = 4 \\times 9 = 36 = 6^2$$ $a + b = \\dfrac{1}{3}$이므로 $k^{\\frac{1}{3}} = 6^2 \\implies k = 6^6$이다. 따라서 $\\log_6 k = \\log_6 6^6 = 6$이므로 정답은 ⑤이다.",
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
    "difficultyReason": "지수 조건식의 역변환과 밑 $6$ 로그 계산을 결합한 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "$4=k^a, 9=k^b$로 변형해 곱한 $k^{a+b}=36$에 $a+b=\\frac{1}{3}$을 대입해 $k$를 구한다.",
    "decisiveStep": "$k^{1/3}=6^2\\implies k=6^6$을 얻어 $\\log_6 k=6$을 구한다.",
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
            "quote": "\\log_6 k의 값은?"
          }
        ],
        "method": [
          {
            "term": "지수법칙",
            "src": "solution",
            "quote": "k^{a+b}=36"
          }
        ],
        "given": [
          {
            "term": "지수",
            "src": "stem",
            "quote": "4^{1/a}=9^{1/b}=k, a+b=\\frac{1}{3}"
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
    "score": 4.1,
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
    "content": "다음 중 함수 $y = \\log_5 x$의 그래프를 평행이동 또는 대칭이동하여 겹쳐지지 않는 것은?",
    "choices": [
      "$y = 5^{x+1} - 2$",
      "$y = \\left(\\dfrac{1}{5}\\right)^{x-2}$",
      "$y = 5^{2x} - 1$",
      "$y = \\log_5(25x)$",
      "$y = \\log_{\\frac{1}{5}}(x + 3)$"
    ],
    "answer": "③",
    "solution": "$\\begin{aligned} \\text{① } & y=5^{x+1}-2\\text{는 }y=5^x\\text{(즉, }y=\\log_5 x\\text{의 }y=x\\text{ 대칭)을 평행이동한 것이므로 겹쳐진다.} \\\\ \\text{② } & y=\\left(\\frac{1}{5}\\right)^{x-2}=5^{-(x-2)}\\text{는 }y=5^x\\text{을 }y\\text{축 대칭 및 평행이동한 것이므로 겹쳐진다.} \\\\ \\text{③ } & y=5^{2x}-1=25^x-1\\text{은 밑이 }25\\text{로 다르므로 평행·대칭이동으로 겹쳐질 수 없다.} \\\\ \\text{④ } & y=\\log_5(25x)=\\log_5 x+2\\text{는 }y\\text{축 평행이동이므로 겹쳐진다.} \\\\ \\text{⑤ } & y=\\log_{\\frac{1}{5}}(x+3)=-\\log_5(x+3)\\text{은 }x\\text{축 대칭 및 평행이동이므로 겹쳐진다.} \\end{aligned}$ 따라서 겹쳐지지 않는 것은 ③이다.",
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
    "difficultyReason": "지수·로그함수의 평행이동·대칭이동(역함수 포함) 불변량인 밑을 판별하는 문항이다.",
    "level": "중",
    "primaryMethod": "평행·대칭이동 시 밑의 크기($5$ 또는 $1/5$)와 $x$ 앞 계수 절댓값 $1$이 보존됨을 이용해 5개 식을 판별한다.",
    "decisiveStep": "$y=5^{2x}-1=25^x-1$은 밑이 $25$로 달라져 겹쳐지지 않음을 가려낸다.",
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
      "format": "판별형",
      "slots": {
        "goal": [
          {
            "term": "성질",
            "src": "stem",
            "quote": "겹쳐지지 않는 것은?"
          }
        ],
        "method": [
          {
            "term": "평행이동",
            "src": "solution",
            "quote": "밑이 25로 다름"
          }
        ],
        "given": [
          {
            "term": "로그함수",
            "src": "stem",
            "quote": "y=\\log_5 x"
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
    "content": "모든 실수 $x$에 대하여 $\\log_a(x^2 + ax + 3a)$의 값이 존재하도록 하는 모든 정수 $a$의 개수는?",
    "choices": [
      "$6$개",
      "$7$개",
      "$8$개",
      "$9$개",
      "$10$개"
    ],
    "answer": "⑤",
    "solution": "밑 조건에 의하여 $a > 0$, $a \\neq 1$이다. 진수 조건에 의하여 모든 실수 $x$에 대하여 $x^2 + ax + 3a > 0$이어야 하므로 판별식 $D < 0$이어야 한다. $$D = a^2 - 4(3a) = a(a - 12) < 0 \\implies 0 < a < 12$$ $0 < a < 12$이고 $a \\neq 1$인 정수 $a$는 $2, 3, 4, \\dots, 11$의 $10$개다. 따라서 정답은 ⑤이다.",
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
    "difficultyReason": "로그 정의 조건과 이차절대부등식 판별식을 결합해 정수 개수를 세는 문항이다.",
    "level": "중",
    "primaryMethod": "로그 밑 조건($a>0, a\\ne 1$)과 이차식 항상 양수 조건($D<0$)을 연립해 정수 $a$를 센다.",
    "decisiveStep": "$a(a-12)<0$에서 $0<a<12$를 구하고 $a=1$을 제외해 $10$개를 얻는다.",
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
      "format": "개수형",
      "slots": {
        "goal": [
          {
            "term": "개수",
            "src": "stem",
            "quote": "모든 정수 a의 개수는?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "D=a^2-12a<0"
          },
          {
            "term": "로그",
            "src": "solution",
            "quote": "밑 조건 a>0, a\\ne 1"
          }
        ],
        "given": [
          {
            "term": "로그",
            "src": "stem",
            "quote": "\\log_a(x^2+ax+3a)"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "모든 실수 x"
          },
          {
            "term": "정수",
            "src": "stem",
            "quote": "정수 a"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/25_제일고_1학기_중간_고2_대수_유사/q10-solution.svg",
    "solutionImageCaption": "0과 12는 경계로 제외하고, 밑이 될 수 없는 1도 제외하면 정수 2부터 11까지 남는다."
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
    "content": "다음 수 중 가장 큰 수를 $A$, 가장 작은 수를 $B$라 할 때, $\\log_2 \\dfrac{A}{B}$의 값은? $$\\frac{1}{\\sqrt[3]{4}},\\quad \\frac{1}{\\sqrt[4]{32}},\\quad 0.125^{\\frac{1}{2}},\\quad \\left(\\frac{1}{16}\\right)^{0.3},\\quad \\sqrt[5]{0.5^4}$$",
    "choices": [
      "$\\dfrac{3}{4}$",
      "$\\dfrac{5}{6}$",
      "$\\dfrac{7}{6}$",
      "$\\dfrac{4}{3}$",
      "$\\dfrac{3}{2}$"
    ],
    "answer": "②",
    "solution": "다섯 수를 모두 밑이 $2$인 거듭제곱으로 나타내면: $$\\begin{aligned} \\frac{1}{\\sqrt[3]{4}} &= 2^{-\\frac{2}{3}} \\ \\frac{1}{\\sqrt[4]{32}} &= 2^{-\\frac{5}{4}} \\ 0.125^{\\frac{1}{2}} &= (2^{-3})^{\\frac{1}{2}} = 2^{-\\frac{3}{2}} \\ \\left(\\frac{1}{16}\\right)^{0.3} &= (2^{-4})^{\\frac{3}{10}} = 2^{-\\frac{6}{5}} \\ \\sqrt[5]{0.5^4} &= 2^{-\\frac{4}{5}} \\end{aligned}$$ 지수를 비교하면 $-\\dfrac{3}{2} < -\\dfrac{5}{4} < -\\dfrac{6}{5} < -\\dfrac{4}{5} < -\\dfrac{2}{3}$이므로 $$A = 2^{-\\frac{2}{3}},\\qquad B = 2^{-\\frac{3}{2}}$$ 따라서 $$\\log_2 \\frac{A}{B} = \\log_2 2^{-\\frac{2}{3} - \\left(-\\frac{3}{2}\\right)} = -\\frac{2}{3} + \\frac{3}{2} = \\frac{5}{6}$$ 이므로 정답은 ②이다.",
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
    "difficultyReason": "분수·소수·거듭제곱근을 밑 $2$의 유리수 지수로 통일해 대소비교하는 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "다섯 수를 모두 밑 $2$의 음의 유리수 지수로 통일한 뒤 지수 크기로 최대 $A$와 최소 $B$를 구한다.",
    "decisiveStep": "$-\\frac{2}{3}$(최대)와 $-\\frac{3}{2}$(최소)의 차 $\\frac{5}{6}$을 계산한다.",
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
            "quote": "\\log_2 \\frac{A}{B}의 값은?"
          }
        ],
        "method": [
          {
            "term": "대소비교",
            "src": "solution",
            "quote": "A=2^{-2/3}, B=2^{-3/2}"
          }
        ],
        "given": [
          {
            "term": "유리수",
            "src": "stem",
            "quote": "1/\\sqrt[3]{4}, 1/\\sqrt[4]{32}, 0.125^{1/2}"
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
    "content": "둘레의 길이가 $28$인 부채꼴 중에서 그 넓이가 최대인 부채꼴의 반지름의 길이는?",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$14$"
    ],
    "answer": "③",
    "solution": "부채꼴의 반지름의 길이를 $r$, 호의 길이를 $l$이라 하면 $2r + l = 28 \\implies l = 28 - 2r$이다. ($0<r<14$) 부채꼴의 넓이 $S$는 $$S = \\frac{1}{2}rl = \\frac{1}{2}r(28 - 2r) = -r^2 + 14r = -(r - 7)^2 + 49$$ 따라서 넓이가 최대일 때의 반지름의 길이는 $7$이므로 정답은 ③이다.",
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
    "difficultyReason": "둘레 고정 부채꼴의 최대 넓이 조건을 이차함수 완전제곱식으로 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "둘레 $2r+l=28$로 호의 길이 $l$을 소거해 넓이를 $r$의 이차함수로 만들고 꼭짓점을 구한다.",
    "decisiveStep": "$S=-(r-7)^2+49$에서 $r=7$일 때 최대임을 확인한다.",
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
            "term": "길이",
            "src": "stem",
            "quote": "반지름의 길이는?"
          }
        ],
        "method": [
          {
            "term": "부채꼴",
            "src": "solution",
            "quote": "S=-(r-7)^2+49"
          }
        ],
        "given": [
          {
            "term": "부채꼴",
            "src": "stem",
            "quote": "둘레의 길이가 28인 부채꼴"
          }
        ],
        "condition": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "넓이가 최대인 부채꼴"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/25_제일고_1학기_중간_고2_대수_유사/q12-solution.svg",
    "solutionImageCaption": "둘레 28인 부채꼴의 넓이는 0<r<14에서 반지름 7일 때 최댓값 49를 갖는다."
  },
  {
    "id": 13,
    "sourceQid": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "questionType": "객관식",
    "score": 4.2,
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
    "content": "$1$이 아닌 두 양수 $a$, $b$에 대하여 두 함수 $y = \\log_a x$와 $y = \\log_b x$의 그래프가 점 $(1,\\ 0)$에서 만나며 모두 감소하고, $x > 1$인 구간에서 $y = \\log_a x$의 그래프가 $y = \\log_b x$의 그래프보다 아래쪽에 있을 때, 함수 $y = \\left(\\dfrac{a}{b}\\right)^x - b^a$의 그래프의 개형으로 가장 알맞은 것은?\n\n\n[그림]",
    "choices": [
      "증가하고 $y$축을 원점 아래에서 지나는 그래프",
      "증가하고 $y$축을 원점 위에서 지나는 그래프",
      "감소하고 원점을 지나는 그래프",
      "감소하고 $y$축을 원점 아래에서 지나는 그래프",
      "감소하고 $y$축을 원점 위에서 지나는 그래프"
    ],
    "answer": "②",
    "solution": "두 로그함수가 모두 감소하므로 $0 < a < 1$, $0 < b < 1$이다. $x > 1$에서 $\\log_a x < \\log_b x < 0$이므로 $0 < b < a < 1$이다. (예: $a=\\frac{1}{2}, b=\\frac{1}{4}$일 때 $\\log_{1/2}4 = -2 < \\log_{1/4}4 = -1$) 따라서 $\\dfrac{a}{b} > 1$이므로 함수 $y = \\left(\\dfrac{a}{b}\\right)^x - b^a$는 증가하는 지수함수이다. 또한 $x = 0$일 때 $y$절편은 $1 - b^a$이고, $0 < b < 1$, $a > 0$에서 $0 < b^a < 1$이므로 $y$절편 $1 - b^a > 0$이다. 따라서 증가하고 $y$축을 원점 위에서 지나는 그래프인 ②가 가장 알맞다.",
    "questionPlan": {
      "status": "UNSUPPORTED",
      "reason": "발문의 두 감소 로그함수 비교 그림과 5개 지수함수 개형 선지 그림이 필요함",
      "target": "(1, 0)에서 만나는 두 감소 로그함수 y=log_a x, y=log_b x (x>1에서 y=log_a x가 y=log_b x보다 아래에 위치) 그래프 및 지수함수 개형 5지선다 그래프"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "밑 대소 판정과 y절편 부호 판정만으로 완결됨"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그함수 그래프의 밑 대소 비교를 지수함수의 단조성 및 $y$절편 부호 판정으로 연결하는 문항이다.",
    "level": "중",
    "primaryMethod": "감소 로그함수의 상하 위치로 $0<b<a<1$을 판별한 뒤 지수함수 밑 $\\frac{a}{b}>1$과 $y$절편 $1-b^a>0$의 부호를 결정한다.",
    "decisiveStep": "$x>1$에서 $\\log_a x<\\log_b x$이면 $0<b<a<1$이므로 $\\frac{a}{b}>1$이고 $1-b^a>0$임을 확정한다.",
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
    "crossConceptKeys": [
      "H22-A-02-EXPONENTIAL_FUNCTION"
    ],
    "conditionKeys": [],
    "integrationPattern": "CONCEPT_EMBEDDED",
    "item4slot": {
      "format": "판별형",
      "slots": {
        "goal": [
          {
            "term": "그래프",
            "src": "stem",
            "quote": "그래프의 개형으로 가장 알맞은 것은?"
          }
        ],
        "method": [
          {
            "term": "대소비교",
            "src": "solution",
            "quote": "0<b<a<1"
          },
          {
            "term": "부호",
            "src": "solution",
            "quote": "y절편 1-b^a>0"
          }
        ],
        "given": [
          {
            "term": "로그함수",
            "src": "stem",
            "quote": "y=\\log_a x, y=\\log_b x"
          },
          {
            "term": "지수함수",
            "src": "stem",
            "quote": "y=(a/b)^x-b^a"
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
    "hold": "",
    "image": "assets/images/25_제일고_1학기_중간_고2_대수_유사/q13-problem.svg",
    "imageAlt": "두 감소 로그 곡선은 (1,0)에서 만난다. 밑이 a인 곡선은 a, 밑이 b인 곡선은 b로 표시했다. x가 1보다 큰 곳에서 a 곡선이 아래쪽에 있다.",
    "solutionImage": "assets/images/25_제일고_1학기_중간_고2_대수_유사/q13-solution.svg",
    "solutionImageCaption": "조건을 만족하는 한 예에서 지수곡선은 오른쪽 위로 올라가며 y축을 원점보다 위에서 지난다."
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
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_LOG",
    "category": "로그",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "소리의 세기가 $I\\text{ W/m}^2$일 때, 소리의 크기 $D\\text{ dB}$은 $D = 10\\log\\dfrac{I}{10^{-12}}$이라 한다. 스피커 음악 소리의 크기는 $90\\text{ dB}$이고 망치질 소리의 크기는 $55\\text{ dB}$일 때, 스피커 음악의 소리의 세기는 망치질 소리의 세기의 몇 배인가?",
    "choices": [
      "$100$",
      "$100\\sqrt{10}$",
      "$1000\\sqrt{10}$",
      "$1000$",
      "$10000$"
    ],
    "answer": "③",
    "solution": "스피커 음악 소리의 세기를 $I_1$, 망치질 소리의 세기를 $I_2$라 하면 $$90 = 10\\log\\frac{I_1}{10^{-12}},\\qquad 55 = 10\\log\\frac{I_2}{10^{-12}}$$ 두 식을 변끼리 빼면 $$35 = 10\\log\\frac{I_1}{I_2} \\implies \\log\\frac{I_1}{I_2} = 3.5 = \\frac{7}{2}$$ 따라서 $\\dfrac{I_1}{I_2} = 10^{\\frac{7}{2}} = 10^3 \\sqrt{10} = 1000\\sqrt{10}$배이므로 정답은 ③이다.",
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
    "difficultyReason": "실생활 데시벨 공식에서 두 값의 차를 로그 나눗셈으로 처리하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "두 소리의 크기 차 $90-55=35$를 상용로그의 뺄셈으로 정리해 세기 비 $I_1/I_2$를 구한다.",
    "decisiveStep": "$\\log(I_1/I_2)=3.5$에서 $10^{7/2}=1000\\sqrt{10}$을 얻는다.",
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
            "term": "비율",
            "src": "stem",
            "quote": "몇 배인가?"
          }
        ],
        "method": [
          {
            "term": "상용로그",
            "src": "solution",
            "quote": "\\log(I_1/I_2)=3.5"
          }
        ],
        "given": [
          {
            "term": "상용로그",
            "src": "stem",
            "quote": "D=10\\log(I/10^{-12})"
          }
        ],
        "condition": [
          {
            "term": "조건",
            "src": "stem",
            "quote": "90 dB, 55 dB"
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
    "content": "$a > 3$인 상수 $a$에 대하여 두 수 $\\log_3 a$, $\\log_a 27$이 $x$에 대한 이차방정식 $x^2 - 4x + k = 0$의 두 실근일 때, $a + k$의 값은?",
    "choices": [
      "$30$",
      "$27$",
      "$24$",
      "$15$",
      "$12$"
    ],
    "answer": "①",
    "solution": "이차방정식의 근과 계수의 관계에 의하여 $$k = (\\log_3 a)(\\log_a 27) = \\log_3 a \\cdot \\frac{3}{\\log_3 a} = 3$$ 또한 두 근의 합에서 $$\\log_3 a + \\frac{3}{\\log_3 a} = 4$$ $t = \\log_3 a$라 하면 $a > 3$이므로 $t > 1$이고, $t^2 - 4t + 3 = (t - 1)(t - 3) = 0$에서 $t = 3$이다. 따라서 $\\log_3 a = 3 \\implies a = 27$이므로 $a + k = 27 + 3 = 30$이다. 따라서 정답은 ①이다.",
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
    "difficultyReason": "이차방정식 근과 계수의 관계에 로그 밑변환 역수 곱과 범위 조건을 결합한 문항이다.",
    "level": "중",
    "primaryMethod": "근과 계수의 관계로 두 근의 곱 $k=3$을 먼저 구하고, 합 식을 치환해 $a>3$ 조건으로 $a=27$을 확정한다.",
    "decisiveStep": "$\\log_3 a\\cdot\\log_a 27=3$으로 $k=3$을 얻고, $t>1$ 조건으로 $t=3$($a=27$)을 택한다.",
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
            "quote": "a+k의 값은?"
          }
        ],
        "method": [
          {
            "term": "밑변환",
            "src": "solution",
            "quote": "\\log_3 a\\cdot\\log_a 27=3"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "x^2-4x+k=0"
          }
        ],
        "condition": [
          {
            "term": "부등식",
            "src": "stem",
            "quote": "a>3"
          },
          {
            "term": "실근",
            "src": "stem",
            "quote": "두 실근"
          }
        ]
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
    "score": 4.4,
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
    "content": "$\\theta$가 제$1$사분면의 각이고 $\\sin\\theta - \\cos\\theta = \\dfrac{\\sqrt{2}}{2}$일 때, $\\tan\\theta + \\dfrac{1}{\\tan\\theta}$의 값은?",
    "choices": [
      "$2$",
      "$3$",
      "$\\dfrac{7}{2}$",
      "$4$",
      "$5$"
    ],
    "answer": "④",
    "solution": "$\\sin\\theta - \\cos\\theta = \\dfrac{\\sqrt{2}}{2}$의 양변을 제곱하면 $$1 - 2\\sin\\theta\\cos\\theta = \\frac{1}{2} \\implies \\sin\\theta\\cos\\theta = \\frac{1}{4}$$ 한편 $\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}$이므로 $$\\tan\\theta + \\frac{1}{\\tan\\theta} = \\frac{\\sin\\theta}{\\cos\\theta} + \\frac{\\cos\\theta}{\\sin\\theta} = \\frac{\\sin^2\\theta + \\cos^2\\theta}{\\sin\\theta\\cos\\theta} = \\frac{1}{\\sin\\theta\\cos\\theta} = 4$$ 따라서 정답은 ④이다.",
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
    "difficultyReason": "삼각함수 상호관계 두 가지를 연달아 적용해 식의 값을 구하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "$(\\sin\\theta-\\cos\\theta)^2$에서 $\\sin\\theta\\cos\\theta$를 구하고 $\\tan\\theta+\\frac{1}{\\tan\\theta}=\\frac{1}{\\sin\\theta\\cos\\theta}$에 대입한다.",
    "decisiveStep": "$\\frac{\\sin\\theta}{\\cos\\theta}+\\frac{\\cos\\theta}{\\sin\\theta}=\\frac{1}{\\sin\\theta\\cos\\theta}=4$를 계산한다.",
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
            "quote": "\\tan\\theta+\\frac{1}{\\tan\\theta}의 값은?"
          }
        ],
        "method": [
          {
            "term": "삼각함수의상호관계",
            "src": "solution",
            "quote": "\\frac{1}{\\sin\\theta\\cos\\theta}=4"
          }
        ],
        "given": [
          {
            "term": "삼각함수",
            "src": "stem",
            "quote": "\\sin\\theta-\\cos\\theta=\\frac{\\sqrt{2}}{2}"
          }
        ],
        "condition": [
          {
            "term": "사분면",
            "src": "stem",
            "quote": "제1사분면의 각"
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
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_LOG",
    "category": "지수",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "자연수 $n$ ($n \\ge 2$)에 대하여 $n^2 - 5n$의 $n$제곱근 중 실수인 것의 개수를 $f(n)$이라 하자. $f(2) + f(3) + f(4) + f(5) + f(6)$의 값은?",
    "choices": [
      "$4$",
      "$3$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "①",
    "solution": "$g(n) = n^2 - 5n = n(n - 5)$이라 하면 각 $n$에 대하여: $\\begin{aligned} n=2\\text{ (짝수)} &: g(2) = -6 < 0 \\implies f(2) = 0 \\ n=3\\text{ (홀수)} &: g(3) = -6 \\implies f(3) = 1 \\ n=4\\text{ (짝수)} &: g(4) = -4 < 0 \\implies f(4) = 0 \\ n=5\\text{ (홀수)} &: g(5) = 0 \\implies f(5) = 1 \\ n=6\\text{ (짝수)} &: g(6) = 6 > 0 \\implies f(6) = 2 \\end{aligned}$ 따라서 $f(2) + f(3) + f(4) + f(5) + f(6) = 0 + 1 + 0 + 1 + 2 = 4$이므로 정답은 ①이다.",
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
    "difficultyReason": "실수인 $n$제곱근의 개수 규칙을 부호 및 홀짝성으로 직접 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "$n=2,3,4,5,6$에 대해 $n$의 홀짝성과 $n^2-5n$의 부호를 각각 판정하여 $f(n)$을 합산한다.",
    "decisiveStep": "$f(2)=0, f(3)=1, f(4)=0, f(5)=1, f(6)=2$를 모두 더해 $4$를 얻는다.",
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
            "term": "값",
            "src": "stem",
            "quote": "f(2)+f(3)+f(4)+f(5)+f(6)의 값은?"
          }
        ],
        "method": [
          {
            "term": "거듭제곱근",
            "src": "solution",
            "quote": "n의 홀짝성과 n^2-5n의 부호"
          }
        ],
        "given": [
          {
            "term": "이차식",
            "src": "stem",
            "quote": "n^2-5n"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "n\\ge 2인 자연수"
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
    "score": 4.6,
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
    "content": "함수 $y = t \\cdot 2^x$ ($0 < t < 1$)의 그래프가 두 함수 $y = 2^{-x}$, $y = -2^x + 5$의 그래프와 만나는 점을 각각 $\\text{P}$, $\\text{Q}$라 하자. 점 $\\text{P}$와 점 $\\text{Q}$의 $x$좌표의 비가 $1 : 2$일 때, $t$의 값은?\n\n\n[그림]",
    "choices": [
      "$\\dfrac{1}{8}$",
      "$\\dfrac{1}{6}$",
      "$\\dfrac{1}{5}$",
      "$\\dfrac{1}{4}$",
      "$\\dfrac{1}{2}$"
    ],
    "answer": "④",
    "solution": "점 $\\text{P}$의 $x$좌표를 $p$라 하면 점 $\\text{Q}$의 $x$좌표는 $2p$이다.\n\n\n1. 점 $\\text{P}$는 $y = t \\cdot 2^x$과 $y = 2^{-x}$의 교점이므로 $$t \\cdot 2^p = 2^{-p} \\implies t = 2^{-2p}$$\n2. 점 $\\text{Q}$는 $y = t \\cdot 2^x$과 $y = -2^x + 5$의 교점이므로 $$t \\cdot 2^{2p} = -2^{2p} + 5$$ 여기에 $t = 2^{-2p}$를 대입하면 $$2^{-2p} \\cdot 2^{2p} = -2^{2p} + 5 \\implies 1 = -2^{2p} + 5 \\implies 2^{2p} = 4$$ 따라서 $t = 2^{-2p} = \\dfrac{1}{4}$이므로 정답은 ④이다.",
    "questionPlan": {
      "status": "UNSUPPORTED",
      "reason": "세 지수함수 y=t*2^x, y=2^{-x}, y=-2^x+5와 교점 P, Q가 표시된 그래프가 필요함",
      "target": "세 지수함수 y=t*2^x (0<t<1), y=2^{-x}, y=-2^x+5의 그래프와 교점 P, Q를 나타낸 좌표평면 그림"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "교점 방정식 t=2^{-2p} 대입만으로 완결됨"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 지수함수의 교점 $x$좌표 비 $1:2$를 지수방정식 연립으로 풀어 $t$를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "두 교점의 $x$좌표를 $p, 2p$로 두고 $\\text{P}$에서 $t=2^{-2p}$를 얻어 $\\text{Q}$의 방정식에 대입해 소거한다.",
    "decisiveStep": "$t\\cdot 2^{2p}=1$이 됨을 이용해 $1=-2^{2p}+5\\implies 2^{2p}=4\\implies t=\\frac{1}{4}$을 구한다.",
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
            "quote": "t의 값은?"
          }
        ],
        "method": [
          {
            "term": "지수방정식",
            "src": "solution",
            "quote": "t=2^{-2p}"
          },
          {
            "term": "교점",
            "src": "solution",
            "quote": "t\\cdot 2^{2p}=-2^{2p}+5"
          }
        ],
        "given": [
          {
            "term": "지수함수",
            "src": "stem",
            "quote": "y=t\\cdot 2^x, y=2^{-x}, y=-2^x+5"
          }
        ],
        "condition": [
          {
            "term": "비율",
            "src": "stem",
            "quote": "x좌표의 비가 1:2"
          },
          {
            "term": "범위",
            "src": "stem",
            "quote": "0<t<1"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "image": "assets/images/25_제일고_1학기_중간_고2_대수_유사/q18-problem.svg",
    "imageAlt": "한 증가 지수곡선은 각각의 감소 지수곡선과 점 P와 점 Q에서 만난다.",
    "solutionImage": "assets/images/25_제일고_1학기_중간_고2_대수_유사/q18-solution.svg",
    "solutionImageCaption": "구한 교점 P(1,1/2), Q(2,1)에서 x좌표의 비는 1 대 2이고, 증가곡선의 계수는 1/4이다."
  },
  {
    "id": 19,
    "sourceQid": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "questionType": "객관식",
    "score": 4.6,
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
    "content": "이차함수 $y = f(x)$의 그래프가 다음 그림과 같이 세 점 $(1,\\ 0)$, $(7,\\ 0)$, $(0,\\ 7)$을 지난다. 부등식 $\\log_2 f(x) \\le 4$를 만족시키는 정수 $x$의 개수는?\n\n\n[그림]",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "⑤",
    "solution": "이차함수 $f(x)$는 $(1, 0)$, $(7, 0)$을 지나므로 $f(x) = a(x - 1)(x - 7)$이라 둘 수 있다. $(0, 7)$을 지나므로 $7 = a(-1)(-7) = 7a \\implies a = 1$, 즉 $f(x) = (x - 1)(x - 7)$이다. 부등식 $\\log_2 f(x) \\le 4$에서 진수 조건 $f(x) > 0$과 밑 $2 > 1$에 의하여 $$0 < (x - 1)(x - 7) \\le 16$$\n\n\n1. $(x - 1)(x - 7) > 0 \\implies x < 1$ 또는 $x > 7$\n2. $x^2 - 8x + 7 \\le 16 \\implies x^2 - 8x - 9 = (x - 9)(x + 1) \\le 0 \\implies -1 \\le x \\le 9$ 따라서 $-1 \\le x < 1$ 또는 $7 < x \\le 9$이므로 만족하는 정수 $x$는 $-1, 0, 8, 9$의 $4$개다. 따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "UNSUPPORTED",
      "reason": "세 점 (1, 0), (7, 0), (0, 7)을 지나는 아래로 볼록한 이차함수 포물선 그림이 필요함",
      "target": "x축과 (1, 0), (7, 0)에서 만나고 y축과 (0, 7)에서 만나는 이차함수 y=f(x)의 그래프"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수 식 결정과 연립이차부등식 풀이로 완결됨"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수 그래프 식 세우기와 로그부등식의 진수 조건·이차부등식을 결합한 문항이다.",
    "level": "중",
    "primaryMethod": "그래프의 세 점으로 $f(x)=(x-1)(x-7)$을 구한 뒤 진수 조건을 포함한 연립이차부등식 $0<f(x)\\le 16$을 푼다.",
    "decisiveStep": "$-1\\le x<1$ 또는 $7<x\\le 9$에서 정수 $-1, 0, 8, 9$의 $4$개를 센다.",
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
      "format": "개수형",
      "slots": {
        "goal": [
          {
            "term": "개수",
            "src": "stem",
            "quote": "정수 x의 개수는?"
          }
        ],
        "method": [
          {
            "term": "이차함수",
            "src": "solution",
            "quote": "f(x)=(x-1)(x-7)"
          },
          {
            "term": "로그부등식",
            "src": "solution",
            "quote": "0<f(x)\\le 16"
          }
        ],
        "given": [
          {
            "term": "로그부등식",
            "src": "stem",
            "quote": "\\log_2 f(x)\\le 4"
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
    "image": "assets/images/25_제일고_1학기_중간_고2_대수_유사/q19-problem.svg",
    "imageAlt": "위로 열린 포물선은 x축과 x가 1, 7인 두 점에서 만나고 y축과 높이 7에서 만난다."
  },
  {
    "id": 20,
    "sourceQid": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "questionType": "객관식",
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
    "content": "함수 $y = 2^{x-2} + 1$의 그래프 위의 두 점 $\\text{A}$, $\\text{B}$와 함수 $y = -\\dfrac{4}{2^x} + 1$의 그래프 위의 두 점 $\\text{C}$, $\\text{D}$가 다음 조건을 만족시킨다. (가) 사각형 $\\text{ABCD}$는 평행사변형이다. (나) 삼각형 $\\text{ABD}$의 무게중심의 $x$좌표는 $\\dfrac{10}{3}$이고, 삼각형 $\\text{ABC}$의 무게중심의 $x$좌표는 $\\dfrac{8}{3}$이다. 사각형 $\\text{ABCD}$의 넓이는? (단, 선분 $\\text{AC}$는 평행사변형 $\\text{ABCD}$의 대각선이다.)",
    "choices": [
      "$24$",
      "$32$",
      "$36$",
      "$40$",
      "$48$"
    ],
    "answer": "②",
    "solution": "조건 (나)에 의하여 $$\\frac{x_A + x_B + x_D}{3} = \\frac{10}{3} \\implies x_A + x_B + x_D = 10$$ $$\\frac{x_A + x_B + x_C}{3} = \\frac{8}{3} \\implies x_A + x_B + x_C = 8$$ 두 식을 빼면 $x_D - x_C = 2$, 즉 $x_D = x_C + 2$이다. 선분 $\\text{AC}$가 평행사변형 $\\text{ABCD}$의 대각선이므로 $\\overrightarrow{\\text{AB}} = \\overrightarrow{\\text{DC}}$이다. 따라서 $x_B - x_A = x_C - x_D = -2$, 즉 $x_B = x_A - 2$이다. 이를 $x_A + x_B + x_C = 8$에 대입하면 $2x_A + x_C = 10$ $\\cdots$ ① 또한 $y_A - y_B = y_D - y_C$이므로 $$\\left(2^{x_A-2} + 1\\right) - \\left(2^{x_A-4} + 1\\right) = \\left(-2^{2-(x_C+2)} + 1\\right) - \\left(-2^{2-x_C} + 1\\right)$$ $$\\frac{3}{4}\\cdot 2^{x_A-2} = 3 \\cdot 2^{-x_C} \\implies 2^{x_A-4} = 2^{-x_C} \\implies x_A + x_C = 4 \\quad \\cdots\\ \\text{②}$$ ①, ②를 연립하면 $x_A = 6$, $x_C = -2$, $x_B = 4$, $x_D = 0$이다. 네 점의 좌표는 $\\text{A}(6,\\ 17)$, $\\text{B}(4,\\ 5)$, $\\text{C}(-2,\\ -15)$, $\\text{D}(0,\\ -3)$이므로 $\\overrightarrow{\\text{AB}} = (-2,\\ -12)$, $\\overrightarrow{\\text{AD}} = (-6,\\ -20)$이다. 평행사변형 $\\text{ABCD}$의 넓이는 $$S = |(-2)(-20) - (-12)(-6)| = |40 - 72| = 32$$ 이므로 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 지수곡선 위의 네 점이 이루는 도형 조건으로 좌표를 구하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "두 지수곡선 y=2^{x-2}+1, y=-4/2^x+1 및 네 점 A, B, C, D 사각형 작도 지원",
      "spec": "점근선 y=1을 기준으로 위쪽에 증가 지수곡선 y=2^{x-2}+1, 아래쪽에 증가 곡선 y=-2^{2-x}+1을 그리고 네 점 A, B, C, D의 좌표 관계를 표시한다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행사변형 대각선 성질과 무게중심 좌표 차, 지수 곡선의 $y$차 일치를 연립해 넓이를 구하는 최고난도 문항이다.",
    "level": "상",
    "primaryMethod": "무게중심 차로 $x_D-x_C=2$를 구하고 평행사변형 벡터 일치($\\overrightarrow{\\text{AB}}=\\overrightarrow{\\text{DC}}$)로 $x_A+x_C=4$를 얻어 네 좌표를 확정한다.",
    "decisiveStep": "$y_A-y_B=y_D-y_C$에서 $2^{x_A-4}=2^{-x_C}\\implies x_A+x_C=4$를 끌어내어 네 좌표를 모두 정수로 구한다.",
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
            "term": "넓이",
            "src": "stem",
            "quote": "사각형 ABCD의 넓이는?"
          }
        ],
        "method": [
          {
            "term": "무게중심",
            "src": "solution",
            "quote": "x_D-x_C=2"
          },
          {
            "term": "지수방정식",
            "src": "solution",
            "quote": "x_A+x_C=4"
          }
        ],
        "given": [
          {
            "term": "지수함수",
            "src": "stem",
            "quote": "y=2^{x-2}+1, y=-4/2^x+1"
          },
          {
            "term": "사각형",
            "src": "stem",
            "quote": "평행사변형 ABCD"
          }
        ],
        "condition": [
          {
            "term": "무게중심",
            "src": "stem",
            "quote": "x좌표 \\frac{10}{3}, \\frac{8}{3}"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/25_제일고_1학기_중간_고2_대수_유사/q20-solution.svg",
    "solutionImageCaption": "A와 B는 위쪽 지수곡선, C와 D는 아래쪽 지수곡선에 놓인다. 네 점의 좌표와 평행사변형의 대각선 AC를 표시한다."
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
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_LOG",
    "category": "지수",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "[서술형 1] $1$보다 큰 양수 $a$에 대하여 $a^{\\frac{1}{2}} + a^{-\\frac{1}{2}} = 3$일 때, $a^2 + a^{-2}$의 값을 구하시오.",
    "choices": [],
    "answer": "$47$",
    "solution": "$a^{\\frac{1}{2}} + a^{-\\frac{1}{2}} = 3$의 양변을 제곱하면 $$a + 2 + a^{-1} = 9 \\implies a + a^{-1} = 7$$ 다시 양변을 제곱하면 $$a^2 + 2 + a^{-2} = 49 \\implies a^2 + a^{-2} = 47$$ 이다.",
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
    "difficultyReason": "대칭 지수식의 연속 제곱 곱셈공식 변형을 적용하는 기초 서술형 문항이다.",
    "level": "하",
    "primaryMethod": "주어진 식의 양변을 두 번 연속 제곱해 $a+a^{-1}=7$을 거쳐 $a^2+a^{-2}=47$을 구한다.",
    "decisiveStep": "$3^2-2=7$, $7^2-2=47$로 단계별 제곱을 적용한다.",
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
            "term": "값",
            "src": "stem",
            "quote": "a^2+a^{-2}의 값을 구하시오"
          }
        ],
        "method": [
          {
            "term": "지수법칙",
            "src": "solution",
            "quote": "a+a^{-1}=7"
          }
        ],
        "given": [
          {
            "term": "지수",
            "src": "stem",
            "quote": "a^{1/2}+a^{-1/2}=3"
          }
        ],
        "condition": [
          {
            "term": "양수",
            "src": "stem",
            "quote": "1보다 큰 양수 a"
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
    "content": "[서술형 2] $1$보다 큰 양수 $a$에 대하여 $a^{\\frac{1}{2}} + a^{-\\frac{1}{2}} = 3$일 때, $a - a^{-1}$의 값을 구하시오.",
    "choices": [],
    "answer": "$3\\sqrt{5}$",
    "solution": "$a^{\\frac{1}{2}} + a^{-\\frac{1}{2}} = 3$의 양변을 제곱하면 $a + a^{-1} = 7$이다. 따라서 $$(a - a^{-1})^2 = (a + a^{-1})^2 - 4 = 7^2 - 4 = 45$$ $a > 1$이므로 $a - a^{-1} > 0$이다. 따라서 $a - a^{-1} = \\sqrt{45} = 3\\sqrt{5}$이다.",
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
    "difficultyReason": "지수 합에서 차의 제곱과 부호 조건($a>1$)을 결합하는 서술형 문항이다.",
    "level": "하",
    "primaryMethod": "$a+a^{-1}=7$에서 $(a-a^{-1})^2=(a+a^{-1})^2-4$를 구하고 $a>1$ 부호로 양의 제곱근을 택한다.",
    "decisiveStep": "$a>1$이므로 $a-a^{-1}>0$임을 명시해 $3\\sqrt{5}$를 확정한다.",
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
            "term": "값",
            "src": "stem",
            "quote": "a-a^{-1}의 값을 구하시오"
          }
        ],
        "method": [
          {
            "term": "지수법칙",
            "src": "solution",
            "quote": "(a-a^{-1})^2=45"
          }
        ],
        "given": [
          {
            "term": "지수",
            "src": "stem",
            "quote": "a^{1/2}+a^{-1/2}=3"
          }
        ],
        "condition": [
          {
            "term": "양수",
            "src": "stem",
            "quote": "1보다 큰 양수 a"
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
    "content": "[서술형 3] 함수 $y = \\log_3(x - 2)$의 역함수를 $f(x)$라 할 때, 방정식 $f(2x) + f(x + 2) - 94 = 0$의 실수해를 $\\alpha$라 하자. $f(\\alpha)$의 값을 구하고 그 과정을 서술하시오.",
    "choices": [],
    "answer": "$8$",
    "solution": "$y = \\log_3(x - 2) \\iff x - 2 = 3^y \\iff x = 3^y + 2$이므로 역함수 $f(x)$는 $$f(x) = 3^x + 2$$ 주어진 방정식에 대입하면 $$(3^{2x} + 2) + (3^{x+2} + 2) - 94 = 0 \\implies (3^x)^2 + 9 \\cdot 3^x - 90 = 0$$ $$(3^x + 15)(3^x - 6) = 0$$ $3^x > 0$이므로 $3^\\alpha = 6$이다. 따라서 $f(\\alpha) = 3^\\alpha + 2 = 6 + 2 = 8$이다.",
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
    "difficultyReason": "로그함수의 역함수를 지수함수로 구해 치환 이차방정식과 함숫값으로 연결하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "역함수 $f(x)=3^x+2$를 직접 구해 방정식에 대입하고 $3^x$에 대한 이차방정식을 풀어 $3^\\alpha=6$을 얻는다.",
    "decisiveStep": "$\\alpha$를 로그로 풀지 않고 $3^\\alpha=6$을 $f(\\alpha)=3^\\alpha+2$에 바로 대입해 $8$을 구한다.",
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
    "crossConceptKeys": [
      "H22-A-03-LOGARITHMIC_FUNCTION"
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
            "quote": "f(\\alpha)의 값을 구하고"
          }
        ],
        "method": [
          {
            "term": "역함수",
            "src": "solution",
            "quote": "f(x)=3^x+2"
          },
          {
            "term": "지수방정식",
            "src": "solution",
            "quote": "(3^x+15)(3^x-6)=0"
          }
        ],
        "given": [
          {
            "term": "로그함수",
            "src": "stem",
            "quote": "y=\\log_3(x-2)"
          }
        ],
        "condition": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "실수해를 \\alpha라 하자"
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
    "standardUnitKey": "H22-A-03",
    "subUnitKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "conceptClusterKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "category": "로그함수",
    "tags": [
      "H22-A-03",
      "H22-A-03-LOGARITHMIC_FUNCTION",
      "H22-A-03-LOGARITHMIC_FUNCTION"
    ],
    "content": "[서술형 4] $x$에 대한 이차방정식 $(\\log a + 6)x^2 - 2(\\log a)x + 1 = 0$이 실근을 갖도록 하는 실수 $a$의 값의 범위를 구하고 그 과정을 서술하시오.",
    "choices": [],
    "answer": "$0 < a \\le \\dfrac{1}{100}$ (단, $a \\neq 10^{-6}$) 또는 $a \\ge 1000$",
    "solution": "로그의 진수 조건에 의하여 $a > 0$이다. 주어진 방정식이 $x$에 대한 이차방정식이므로 최고차항의 계수가 $0$이 아니어야 한다. $$\\log a + 6 \\neq 0 \\implies \\log a \\neq -6 \\implies a \\neq 10^{-6}$$ 이차방정식이 실근을 가지려면 판별식 $D \\ge 0$이어야 하므로 $$\\frac{D}{4} = (\\log a)^2 - (\\log a + 6) \\ge 0 \\implies (\\log a - 3)(\\log a + 2) \\ge 0$$ 따라서 $\\log a \\le -2$ 또는 $\\log a \\ge 3$, 즉 $0 < a \\le \\dfrac{1}{100}$ 또는 $a \\ge 1000$이다. 이차항 계수 조건 $a \\neq 10^{-6}$을 함께 반영하면 구하는 실수 $a$의 값의 범위는 $$0 < a \\le \\frac{1}{100}\\ (\\text{단, } a \\neq 10^{-6}) \\quad\\text{또는}\\quad a \\ge 1000$$ 이다.",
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
    "difficultyReason": "이차방정식 최고차항 계수 $0$ 제외 조건과 진수 조건, 로그부등식을 모두 챙겨야 하는 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "진수 조건($a>0$), 이차방정식 최고차항 0 제외 조건($a\\ne 10^{-6}$), 판별식 $D\\ge 0$을 모두 연립한다.",
    "decisiveStep": "$\\log a\\le -2$ 범위에 $\\log a=-6$이 포함되므로 $a\\ne 10^{-6}$ 예외를 반드시 명시하는 것이 핵심이다.",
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
            "quote": "실수 a의 값의 범위를 구하고"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "\\frac{D}{4}\\ge 0"
          },
          {
            "term": "로그부등식",
            "src": "solution",
            "quote": "\\log a\\ne -6"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "(\\log a+6)x^2-2(\\log a)x+1=0"
          }
        ],
        "condition": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "실근을 갖도록"
          },
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 a"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/25_제일고_1학기_중간_고2_대수_유사/q24-solution.svg",
    "solutionImageCaption": "로그 변수 t에서는 −2 이하와 3 이상을 남기되, 이차항이 사라지는 −6만 제외한다."
  }
];
