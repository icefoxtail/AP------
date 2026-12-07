/* 25_제일고_1학기_중간_고2_대수_유사3 */
window.examTitle = "25_제일고_1학기_중간_고2_대수_유사3";
window.examDisplayTitle = "25_제일고_1학기_중간_고2_대수_유사3";
window.examMeta = {
  "stem": "25_제일고_1학기_중간_고2_대수_유사3",
  "sourceArchiveFile": "original/high/h2/1mid/25_제일고_1학기_중간_고2_대수.js",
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
    "score": 3,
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
    "content": "지수함수 $y = a^x$ ($a > 0$, $a \\neq 1$)의 그래프의 성질로 옳지 않은 것은?",
    "choices": [
      "그래프는 점 $(1,\\ 0)$을 지나고, $y$축을 점근선으로 갖는다.",
      "정의역은 실수 전체의 집합이다.",
      "치역은 양의 실수 전체의 집합이다.",
      "$a > 1$일 때, $x$의 값이 증가하면 $y$의 값도 증가한다.",
      "$0 < a < 1$일 때, $x$의 값이 증가하면 $y$의 값은 감소한다."
    ],
    "answer": "①",
    "solution": "지수함수 $y = a^x$ ($a > 0, a \\neq 1$)의 그래프는 점 $(0,\\ 1)$을 지나고, $x$축(직선 $y = 0$)을 점근선으로 갖는다.\n①은 로그함수 $y = \\log_a x$의 성질이므로 옳지 않다. 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "기본 지수함수의 그래프 성질을 판별하는 순수 개념 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "정점과 점근선의 개념 대조만으로 판별이 완결되는 순수 개념 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기본 지수함수의 정점과 점근선을 바로 확인하는 1단계 개념 문항이다.",
    "level": "하",
    "primaryMethod": "지수함수 $y=a^x$의 정의역·치역·단조성·정점·점근선을 다섯 선지에서 점검해 거짓인 ①을 고른다.",
    "decisiveStep": "정점 $(0,1)$과 점근선 $y=0$($x$축)을 로그함수 성질과 바꿔 적은 ①을 가려내는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 그래프",
      "l4": "증가·감소"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-079은 ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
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
            "quote": "y = a^x"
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
            "term": "점근선",
            "src": "solution",
            "quote": "x축(직선 y=0)"
          }
        ],
        "condition": [
          {
            "term": "양수",
            "src": "stem",
            "quote": "a > 0, a \\neq 1"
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
    "standardUnitKey": "H22-A-03",
    "subUnitKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "conceptClusterKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "category": "로그함수",
    "tags": [
      "H22-A-03",
      "H22-A-03-LOGARITHMIC_FUNCTION",
      "H22-A-03-LOGARITHMIC_FUNCTION"
    ],
    "content": "함수 $y = \\log_7(x + 4) - 2$의 그래프는 $y = \\log_7 x$의 그래프를 $x$축의 방향으로 $a$만큼, $y$축의 방향으로 $b$만큼 평행이동한 것이다. $a + b$의 값은?",
    "choices": [
      "$-2$",
      "$-3$",
      "$-4$",
      "$-5$",
      "$-6$"
    ],
    "answer": "⑤",
    "solution": "$y = \\log_7 x$의 그래프를 $x$축의 방향으로 $a$만큼, $y$축의 방향으로 $b$만큼 평행이동하면\n$$y = \\log_7(x - a) + b$$\n주어진 식 $y = \\log_7(x + 4) - 2$와 비교하면 $a = -4$, $b = -2$이다.\n따라서 $a + b = -4 + (-2) = -6$이다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그함수의 평행이동 식에서 이동량을 읽는 순수 수식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "평행이동 공식 비교만으로 완결되는 순수 대수 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동 공식에서 부호에 유의해 $a, b$를 바로 읽는 1단계 문항이다.",
    "level": "하",
    "primaryMethod": "평행이동 식 $y=\\log_7(x-a)+b$와 $y=\\log_7(x+4)-2$를 비교해 $a=-4, b=-2$를 구해 더한다.",
    "decisiveStep": "$x+4=x-(-4)$에서 $a=-4$, 상수항 $-2$에서 $b=-2$를 읽는 단계",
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
      "format": "단일 정답",
      "slots": {
        "given": [
          {
            "term": "로그함수",
            "src": "stem",
            "quote": "y = \\log_7(x+4)-2"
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
            "term": "평행이동",
            "src": "solution",
            "quote": "y = \\log_7(x-a)+b"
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
    "standardUnitKey": "H22-A-03",
    "subUnitKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "conceptClusterKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "category": "로그함수",
    "tags": [
      "H22-A-03",
      "H22-A-03-LOGARITHMIC_FUNCTION",
      "H22-A-03-LOGARITHMIC_FUNCTION"
    ],
    "content": "방정식 $\\log_5(2x + 35) = 2\\log_5 x$의 해는?",
    "choices": [
      "$-5$",
      "$1$",
      "$3$",
      "$5$",
      "$7$"
    ],
    "answer": "⑤",
    "solution": "진수 조건에 의하여 $2x + 35 > 0$이고 $x > 0$이므로 $x > 0$이다.\n주어진 방정식을 정리하면\n$$\\begin{aligned}\n\\log_5(2x + 35) &= \\log_5 x^2 \\\\\nx^2 - 2x - 35 &= 0 \\\\\n(x - 7)(x + 5) &= 0\n\\end{aligned}$$\n진수 조건 $x > 0$을 만족시키는 해는 $x = 7$이다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "기본 로그방정식의 해를 구하는 순수 수식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "진수 조건 확인과 이차방정식 인수분해만으로 완결되는 순수 대수 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그방정식을 이차방정식으로 바꾼 뒤 진수 조건으로 무연근을 걸러내는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "진수 조건 $x>0$을 확인하고 $2\\log_5 x=\\log_5 x^2$으로 고쳐 이차방정식 $x^2-2x-35=0$을 푼다.",
    "decisiveStep": "두 근 $7, -5$ 중 진수 조건 $x>0$으로 $x=7$만 남기는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그방정식",
      "l4": "진수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-089은 ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "given": [
          {
            "term": "로그방정식",
            "src": "stem",
            "quote": "\\log_5(2x+35)=2\\log_5 x"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "해는?"
          }
        ],
        "method": [
          {
            "term": "진수조건",
            "src": "solution",
            "quote": "x > 0"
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
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_LOG",
    "category": "지수",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "$\\dfrac{\\sqrt[4]{243}}{\\sqrt[4]{\\sqrt{9}}}$의 값은?",
    "choices": [
      "$\\sqrt{3}$",
      "$3$",
      "$3\\sqrt{3}$",
      "$9$",
      "$9\\sqrt{3}$"
    ],
    "answer": "②",
    "solution": "$243 = 3^5$, $\\sqrt{9} = 3$이므로\n$$\\begin{aligned}\n\\frac{\\sqrt[4]{243}}{\\sqrt[4]{\\sqrt{9}}} &= \\frac{\\sqrt[4]{3^5}}{\\sqrt[4]{3}} \\\\\n&= \\sqrt[4]{\\frac{3^5}{3}} = \\sqrt[4]{3^4} = 3\n\\end{aligned}$$\n따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "거듭제곱근의 나눗셈을 계산하는 순수 수식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "거듭제곱근의 성질과 소인수분해만으로 완결되는 순수 계산 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "같은 거듭제곱근의 나눗셈 성질을 1회 적용하는 단순 계산 문항이다.",
    "level": "하",
    "primaryMethod": "$\\sqrt{9}=3$과 $243=3^5$을 대입해 같은 $4$제곱근 $\\sqrt[4]{3^5/3}=\\sqrt[4]{3^4}$으로 합쳐 계산한다.",
    "decisiveStep": "$\\sqrt[4]{3^5/3}=\\sqrt[4]{3^4}=3$으로 약분하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "거듭제곱근",
      "l4": "n제곱근"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-067은 ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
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
            "quote": "\\frac{\\sqrt[4]{243}}{\\sqrt[4]{\\sqrt{9}}}"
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
            "term": "거듭제곱근",
            "src": "solution",
            "quote": "\\sqrt[4]{\\frac{3^5}{3}}"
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
    "content": "$\\log 2 = a$, $\\log 3 = b$일 때, $\\log_{18} 25$를 $a, b$에 대한 식으로 나타내면?",
    "choices": [
      "$\\dfrac{1-a}{a+2b}$",
      "$\\dfrac{2-a}{a+2b}$",
      "$\\dfrac{2-2a}{2a+b}$",
      "$\\dfrac{2+2a}{a+2b}$",
      "$\\dfrac{2-2a}{a+2b}$"
    ],
    "answer": "⑤",
    "solution": "밑의 변환 공식과 $\\log 5 = 1 - \\log 2$를 이용하면\n$$\\begin{aligned}\n\\log_{18} 25 &= \\frac{\\log 25}{\\log 18} \\\\\n&= \\frac{2\\log 5}{\\log(2 \\times 3^2)} \\\\\n&= \\frac{2(1 - \\log 2)}{\\log 2 + 2\\log 3} \\\\\n&= \\frac{2 - 2a}{a + 2b}\n\\end{aligned}$$\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "밑변환 공식으로 로그를 문자로 표현하는 순수 수식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "상용로그 밑변환과 소인수분해만으로 완결되는 순수 대수 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상용로그 밑변환과 $\\log 5=1-\\log 2$ 변형을 결합한 기본 문항이다.",
    "level": "하",
    "primaryMethod": "밑변환 공식으로 $\\frac{\\log 25}{\\log 18}$로 바꾼 뒤 $\\log 5=1-a$, $\\log 18=a+2b$를 대입한다.",
    "decisiveStep": "$2\\log 5 = 2(1-\\log 2) = 2-2a$로 분자를 정리하는 단계",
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
      "format": "관계",
      "slots": {
        "given": [
          {
            "term": "상용로그",
            "src": "stem",
            "quote": "\\log 2 = a, \\log 3 = b"
          }
        ],
        "goal": [
          {
            "term": "관계",
            "src": "stem",
            "quote": "\\log_{18} 25를 a, b에 대한 식으로"
          }
        ],
        "method": [
          {
            "term": "밑변환",
            "src": "solution",
            "quote": "\\frac{\\log 25}{\\log 18}"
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
    "content": "다음을 만족시키는 $\\theta$와 같은 사분면에 속하는 각은? $\\sin\\theta\\cos\\theta < 0$, $\\sin\\theta\\tan\\theta > 0$",
    "choices": [
      "$\\dfrac{2}{3}\\pi$",
      "$-\\dfrac{2}{3}\\pi$",
      "$\\dfrac{5}{4}\\pi$",
      "$-\\dfrac{\\pi}{6}$",
      "$\\dfrac{7}{6}\\pi$"
    ],
    "answer": "④",
    "solution": "$\\sin\\theta\\tan\\theta = \\sin\\theta \\cdot \\dfrac{\\sin\\theta}{\\cos\\theta} = \\dfrac{\\sin^2\\theta}{\\cos\\theta} > 0$이므로 $\\cos\\theta > 0$이다.\n또 $\\sin\\theta\\cos\\theta < 0$이고 $\\cos\\theta > 0$이므로 $\\sin\\theta < 0$이다.\n따라서 $\\theta$는 제$4$사분면의 각이다.\n각 선지의 사분면을 판정하면 ① 제2사분면, ② 제3사분면, ③ 제3사분면, ④ 제4사분면, ⑤ 제3사분면이므로 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각함수의 부호 조건으로 사분면을 판별하는 순수 수식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$\\tan\\theta=\\sin\\theta/\\cos\\theta$ 대입과 부호 판별만으로 완결되는 순수 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각함수의 부호 조건으로 사분면을 결정하고 호도법 각의 사분면을 찾는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$\\sin\\theta\\tan\\theta=\\frac{\\sin^2\\theta}{\\cos\\theta}>0$에서 $\\cos\\theta>0$, $\\sin\\theta\\cos\\theta<0$에서 $\\sin\\theta<0$을 얻어 제4사분면 각을 고른다.",
    "decisiveStep": "$\\sin\\theta\\tan\\theta>0$에서 $\\sin^2\\theta>0$이므로 $\\cos\\theta>0$임을 바로 읽는 단계",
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
      "format": "판별형",
      "slots": {
        "given": [
          {
            "term": "삼각함수",
            "src": "stem",
            "quote": "\\sin\\theta\\cos\\theta<0, \\sin\\theta\\tan\\theta>0"
          }
        ],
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
            "quote": "\\cos\\theta>0, \\sin\\theta<0"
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
    "content": "함수 $y = \\log_2(x - 3)$의 점근선과 함수 $y = 2^{-x} + t$의 그래프가 만나는 점이 $x$축 위에 있을 때, 상수 $t$의 값은?",
    "choices": [
      "$\\dfrac{1}{8}$",
      "$-\\dfrac{1}{4}$",
      "$-\\dfrac{1}{8}$",
      "$-1$",
      "$-8$"
    ],
    "answer": "③",
    "solution": "함수 $y = \\log_2(x - 3)$의 그래프의 점근선은 직선 $x = 3$이다.\n직선 $x = 3$과 함수 $y = 2^{-x} + t$의 그래프가 만나는 점이 $x$축 위에 있으므로 그 교점의 좌표는 $(3,\\ 0)$이다.\n따라서 $(3,\\ 0)$을 $y = 2^{-x} + t$에 대입하면\n$$0 = 2^{-3} + t \\implies t = -\\frac{1}{8}$$\n따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그함수의 점근선과 지수함수의 교점 조건을 푸는 순수 수식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "점근선 $x=3$과 $x$축 교점 $(3,0)$을 대입해 푸는 순수 대수 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그함수의 수직 점근선과 지수함수의 $x$절편 조건을 연결해 미정계수를 구하는 2단계 문항이다.",
    "level": "하",
    "primaryMethod": "로그함수의 점근선 $x=3$과 $x$축의 교점 $(3,0)$을 $y=2^{-x}+t$에 대입해 $t=-\\frac{1}{8}$을 구한다.",
    "decisiveStep": "교점이 $(3, 0)$임을 파악해 $2^{-3}+t=0$을 세우는 단계",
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
            "term": "로그함수",
            "src": "stem",
            "quote": "y = \\log_2(x-3)"
          },
          {
            "term": "지수함수",
            "src": "stem",
            "quote": "y = 2^{-x}+t"
          }
        ],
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
            "quote": "직선 x = 3"
          }
        ],
        "condition": [
          {
            "term": "교점",
            "src": "stem",
            "quote": "만나는 점이 x축 위에 있을 때"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/25_제일고_1학기_중간_고2_대수_유사3/q07-solution.svg",
    "solutionImageCaption": "로그의 수직 점근선 x=3과 가로축이 만나는 (3,0)을 지수함수가 지난다."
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
    "content": "$8^{\\frac{1}{a}} = 125^{\\frac{1}{b}} = k$이고 $a + b = \\dfrac{2}{3}$일 때, $\\log k$의 값은?",
    "choices": [
      "$\\dfrac{9}{2}$",
      "$3$",
      "$4$",
      "$\\dfrac{7}{2}$",
      "$5$"
    ],
    "answer": "①",
    "solution": "$8^{\\frac{1}{a}} = k$에서 $8 = k^a$, 즉 $2^3 = k^a$이므로 $2 = k^{\\frac{a}{3}}$이다.\n$125^{\\frac{1}{b}} = k$에서 $125 = k^b$, 즉 $5^3 = k^b$이므로 $5 = k^{\\frac{b}{3}}$이다.\n두 식을 변변 곱하면\n$$2 \\times 5 = k^{\\frac{a}{3}} \\times k^{\\frac{b}{3}} \\implies 10 = k^{\\frac{a+b}{3}}$$\n$a + b = \\dfrac{2}{3}$을 대입하면\n$$10 = k^{\\frac{2}{9}} \\implies k = 10^{\\frac{9}{2}}$$\n따라서 $\\log k = \\dfrac{9}{2}$이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연립지수식에서 상용로그 값을 구하는 순수 수식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "지수를 $k^a, k^b$ 꼴로 고쳐 $2\\times 5=10$을 만드는 순수 대수 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$8=2^3$, $125=5^3$을 이용해 밑이 $10$인 상용로그를 만드는 지수 조건식 문항이다.",
    "level": "중",
    "primaryMethod": "$2=k^{a/3}$, $5=k^{b/3}$을 변변 곱해 $10=k^{(a+b)/3}=k^{2/9}$를 얻고 $\\log k=\\frac{9}{2}$를 구한다.",
    "decisiveStep": "$2^3=k^a, 5^3=k^b$에서 $2\\times 5=k^{(a+b)/3}$을 이끌어내는 단계",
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
            "quote": "8^{\\frac{1}{a}}=125^{\\frac{1}{b}}=k"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "\\log k의 값은?"
          }
        ],
        "method": [
          {
            "term": "지수법칙",
            "src": "solution",
            "quote": "10 = k^{\\frac{a+b}{3}}"
          }
        ],
        "condition": [
          {
            "term": "합",
            "src": "stem",
            "quote": "a + b = \\frac{2}{3}"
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
    "score": 4.1,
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
    "content": "다음 중 함수 $y = \\log_4 x$의 그래프를 평행이동과 직선에 대한 대칭이동을 필요한 만큼 적용해도 겹쳐지지 않는 것은?",
    "choices": [
      "$y = 4^{x-1} + 2$",
      "$y = \\left(\\dfrac{1}{4}\\right)^{x+1}$",
      "$y = \\log_4 16x$",
      "$y = \\log_2 x$",
      "$y = \\log_{\\frac{1}{4}}(x - 2)$"
    ],
    "answer": "④",
    "solution": "$$\\begin{aligned}\n\\text{① } & y = 4^x\\text{는 } y = \\log_4 x\\text{의 직선 } y=x\\text{ 대칭이므로 } (1, 2)\\text{ 평행이동으로 겹쳐진다.} \\\\\n\\text{② } & y = 4^{-(x+1)}\\text{이므로 } y = 4^x\\text{를 } y\\text{축 대칭 및 평행이동해 겹쳐진다.} \\\\\n\\text{③ } & y = \\log_4 x + 2\\text{이므로 } y\\text{축 방향으로 } 2\\text{만큼 평행이동해 겹쳐진다.} \\\\\n\\text{④ } & y = \\log_2 x = 2\\log_4 x\\text{는 } y\\text{축 방향으로 } 2\\text{배 확대한 것이므로 겹쳐지지 않는다.} \\\\\n\\text{⑤ } & y = -\\log_4(x - 2)\\text{이므로 } x\\text{축 대칭 및 평행이동해 겹쳐진다.}\n\\end{aligned}$$\n따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그함수의 평행이동·대칭이동으로 겹칠 수 있는 그래프를 판별하는 순수 개념 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "밑 변환과 역함수 대칭 확인만으로 판별이 완결되는 순수 대수 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그 진수의 상수배($\\log_4 16x$)는 평행이동이지만 밑의 제곱($\\log_2 x = 2\\log_4 x$)은 실수배임을 구별해야 한다.",
    "level": "중",
    "primaryMethod": "평행·대칭이동은 밑의 크기($4$ 또는 $1/4$)를 바꾸지 못하므로 $y=2\\log_4 x$로 실수배된 ④를 가려낸다.",
    "decisiveStep": "$y=\\log_2 x = 2\\log_4 x$가 앞의 계수 $2$ 때문에 평행·대칭이동으로 겹치지 않음을 확인하는 단계",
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
            "quote": "y = \\log_4 x"
          }
        ],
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
            "src": "stem",
            "quote": "평행이동 또는 대칭이동"
          },
          {
            "term": "밑변환",
            "src": "solution",
            "quote": "\\log_2 x = 2\\log_4 x"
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
    "content": "모든 실수 $x$에 대하여 $\\log_a(x^2 + ax + 4a)$의 값이 존재하도록 하는 모든 정수 $a$의 개수는?",
    "choices": [
      "$12$개",
      "$13$개",
      "$14$개",
      "$15$개",
      "$16$개"
    ],
    "answer": "③",
    "solution": "로그의 값이 모든 실수 $x$에 대하여 존재하려면 밑 조건과 진수 조건을 만족해야 한다.\n1) 밑 조건: $a > 0$이고 $a \\neq 1$\n2) 진수 조건: 모든 실수 $x$에 대하여 $x^2 + ax + 4a > 0$이어야 하므로 판별식 $D < 0$이어야 한다.\n$$D = a^2 - 16a = a(a - 16) < 0 \\implies 0 < a < 16$$\n1), 2)에서 $0 < a < 16$ ($a \\neq 1$)이므로 정수 $a$는 $2, 3, 4, \\dots, 15$의 $14$개이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그의 밑·진수 조건을 만족하는 정수 개수를 구하는 순수 수식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 $D<0$과 밑 조건 $a\\neq 1$의 교집합만으로 완결되는 순수 대수 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차식의 절대부등식 판별식 조건에 로그 밑 조건($a\\neq 1$)을 잊지 않고 결합해야 하는 문항이다.",
    "level": "중",
    "primaryMethod": "밑 조건 $a>0, a\\neq 1$과 $x^2+ax+4a>0$의 판별식 조건 $a(a-16)<0$을 연립해 정수 개수를 센다.",
    "decisiveStep": "$0<a<16$에서 밑 $a\\neq 1$ 조건으로 $a=1$을 제외해 $14$개를 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 뜻",
      "l4": "밑과 진수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-074은 ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "개수",
      "slots": {
        "given": [
          {
            "term": "로그",
            "src": "stem",
            "quote": "\\log_a(x^2+ax+4a)"
          }
        ],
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
            "quote": "a^2 - 16a < 0"
          },
          {
            "term": "진수조건",
            "src": "solution",
            "quote": "x^2+ax+4a > 0"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "모든 실수 x"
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
    "content": "다음 수 중 가장 큰 수를 $A$, 가장 작은 수를 $B$라 할 때, $\\log_2 \\dfrac{A}{B}$의 값으로 옳은 것은? $\\dfrac{1}{\\sqrt[3]{4}}$, $\\dfrac{1}{\\sqrt[4]{8}}$, $0.125^{\\frac{1}{2}}$, $\\left(\\dfrac{1}{16}\\right)^{0.3}$, $\\sqrt[5]{0.5^3}$",
    "choices": [
      "$\\dfrac{7}{10}$",
      "$\\dfrac{4}{5}$",
      "$\\dfrac{17}{20}$",
      "$\\dfrac{11}{12}$",
      "$\\dfrac{9}{10}$"
    ],
    "answer": "⑤",
    "solution": "다섯 수를 모두 밑이 $2$인 거듭제곱으로 나타내면\n$$\\begin{aligned}\n&\\frac{1}{\\sqrt[3]{4}} = 2^{-\\frac{2}{3}}, \\qquad \\frac{1}{\\sqrt[4]{8}} = 2^{-\\frac{3}{4}}, \\qquad 0.125^{\\frac{1}{2}} = \\left(2^{-3}\\right)^{\\frac{1}{2}} = 2^{-\\frac{3}{2}}, \\\\\n&\\left(\\frac{1}{16}\\right)^{0.3} = \\left(2^{-4}\\right)^{\\frac{3}{10}} = 2^{-\\frac{6}{5}}, \\qquad \\sqrt[5]{0.5^3} = 2^{-\\frac{3}{5}}\n\\end{aligned}$$\n밑 $2 > 1$이므로 지수가 가장 클 때 최대이고 가장 작을 때 최소이다.\n$-\\dfrac{3}{2} < -\\dfrac{6}{5} < -\\dfrac{3}{4} < -\\dfrac{2}{3} < -\\dfrac{3}{5}$이므로 $A = 2^{-\\frac{3}{5}}$, $B = 2^{-\\frac{3}{2}}$이다.\n따라서 구하는 값은\n$$\\log_2 \\frac{A}{B} = \\log_2 2^{-\\frac{3}{5} - (-\\frac{3}{2})} = -\\frac{3}{5} + \\frac{3}{2} = \\frac{9}{10}$$\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "거듭제곱근 수들의 대소를 비교해 로그를 계산하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "밑 $2$의 유리수 지수로 통일한 뒤 지수 비교와 차 계산으로 완결되는 순수 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "소수와 거듭제곱근이 섞인 다섯 수를 밑 $2$의 지수로 변환해 대소 비교 후 로그를 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "다섯 수를 모두 밑 $2$의 유리수 지수로 고쳐 최대 지수 $-\\frac{3}{5}$과 최소 지수 $-\\frac{3}{2}$의 차 $\\frac{9}{10}$를 구한다.",
    "decisiveStep": "음수 지수들의 대소를 비교해 $A=2^{-3/5}, B=2^{-3/2}$를 가려내는 단계",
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
      "format": "단일 정답",
      "slots": {
        "given": [
          {
            "term": "거듭제곱근",
            "src": "stem",
            "quote": "\\frac{1}{\\sqrt[3]{4}}, \\frac{1}{\\sqrt[4]{8}}, 0.125^{1/2}"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "\\log_2 \\frac{A}{B}의 값"
          }
        ],
        "method": [
          {
            "term": "대소비교",
            "src": "solution",
            "quote": "-\\frac{3}{2} < -\\frac{6}{5} < -\\frac{3}{4} < -\\frac{2}{3} < -\\frac{3}{5}"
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
    "content": "둘레의 길이가 $24$인 부채꼴 중에서 그 넓이가 최대인 부채꼴의 반지름의 길이는?",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "②",
    "solution": "부채꼴의 반지름을 $r$, 호의 길이를 $l$이라 하면 $2r + l = 24 \\implies l = 24 - 2r$이다.\n부채꼴의 넓이 $S$는\n$$S = \\frac{1}{2}rl = \\frac{1}{2}r(24 - 2r) = -r^2 + 12r = -(r - 6)^2 + 36$$\n따라서 $r = 6$일 때 넓이가 최대이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "둘레가 주어진 부채꼴의 최대 넓이 조건을 구하는 순수 문장제이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수 완전제곱식만으로 완결되는 순수 대수 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부채꼴 둘레에서 호의 길이를 소거해 이차함수의 최댓값 위치를 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "둘레 $2r+l=24$를 $S=\\frac{1}{2}rl$에 대입해 이차함수 $-(r-6)^2+36$의 꼭짓점 $r=6$을 구한다.",
    "decisiveStep": "$S=-(r-6)^2+36$에서 최댓값을 만드는 $r=6$을 읽는 단계",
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
      "format": "최대최소",
      "slots": {
        "given": [
          {
            "term": "부채꼴",
            "src": "stem",
            "quote": "둘레의 길이가 24인 부채꼴"
          }
        ],
        "goal": [
          {
            "term": "길이",
            "src": "stem",
            "quote": "반지름의 길이는?"
          }
        ],
        "method": [
          {
            "term": "이차함수",
            "src": "solution",
            "quote": "-(r-6)^2 + 36"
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
    "hold": ""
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
    "content": "$1$이 아닌 두 양수 $a, b$에 대하여 두 함수 $y = \\log_a x$와 $y = \\log_b x$가 모두 증가함수이고 $x>1$에서 $\\log_a x>\\log_b x$일 때, 함수 $y = \\left(\\dfrac{a}{b}\\right)^x - b^a$의 그래프의 개형으로 가장 알맞은 것은?",
    "choices": [
      "증가하고 $y$축을 원점 위에서 지나는 그래프",
      "증가하고 $y$축을 원점 아래에서 지나는 그래프",
      "감소하고 $y$축을 원점 아래에서 지나는 그래프",
      "감소하고 원점을 지나는 그래프",
      "감소하고 $y$축을 원점 위에서 지나는 그래프"
    ],
    "answer": "③",
    "solution": "두 로그함수 $y = \\log_a x$, $y = \\log_b x$가 모두 증가하므로 $a > 1$, $b > 1$이다.\n$x > 1$인 구간에서 $\\log_a x > \\log_b x$이므로 수평선 $y = 1$과의 교점 $x = a$, $x = b$를 비교하면 $1 < a < b$이다.\n1) $0 < \\dfrac{a}{b} < 1$이므로 지수함수 $y = \\left(\\dfrac{a}{b}\\right)^x - b^a$는 감소함수이다.\n2) $b > 1, a > 1$이므로 $b^a > 1$이고, 따라서 $y$절편은 $1 - b^a < 0$이며 점근선은 $y = -b^a < -1$이다.\n그러므로 감소하면서 $y$축을 원점 아래에서 지나는 그래프는 ③이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "로그함수 y=log_a(x), y=log_b(x) 비교 그래프 및 지수함수 개형 5지선다 그래프 작도",
      "spec": "(1,0)에서 만나는 두 증가 로그함수 y=log_a(x), y=log_b(x) (x>1에서 log_a(x)가 log_b(x)보다 위쪽에 위치)의 그래프를 그리고, 선지 ①~⑤에 대응하는 지수함수 개형 그래프 5개를 제시한다."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "수평선 y=1 보조선과 교점 x=a, x=b 비교 표기 작도",
      "spec": "발문 두 로그함수 그래프 위에 수평선 y=1(점선)을 추가해 교점의 x좌표 1 < a < b를 x축 위에 표시한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 로그함수 그래프에서 밑의 대소 $1<a<b$를 역판독하고 지수함수의 감소성과 $y$절편 부호까지 동시에 판정해야 한다.",
    "level": "중",
    "primaryMethod": "증가 로그함수 그래프 위치로 $1<a<b$를 판정한 뒤 지수함수 $y=(a/b)^x-b^a$의 밑($0<a/b<1$)과 $y$절편($1-b^a<0$) 부호를 결정한다.",
    "decisiveStep": "$x>1$에서 $\\log_a x > \\log_b x$로부터 $1<a<b$를 얻어 $y$절편 $1-b^a<0$을 판정하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 그래프",
      "l4": "증가·감소"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-087은 ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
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
            "quote": "y=\\log_a x, y=\\log_b x"
          }
        ],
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
            "quote": "1 < a < b"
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
    "image": "assets/images/25_제일고_1학기_중간_고2_대수_유사3/q13-problem.svg",
    "imageAlt": "f는 밑 a인 로그함수, g는 밑 b인 로그함수다. 둘 다 증가하고 x가 1보다 클 때 f가 g보다 위에 있다. 수치 밑과 정답 지수함수는 나타내지 않는다.",
    "solutionImage": "assets/images/25_제일고_1학기_중간_고2_대수_유사3/q13-solution.svg",
    "solutionImageCaption": "같은 높이 1에 먼저 도달하는 로그함수의 밑이 작다."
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
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_LOG",
    "category": "로그",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "소리의 세기가 $I\\text{ W/m}^2$일 때, 소리의 크기 $D\\text{ dB}$는 $D = 10\\log\\dfrac{I}{10^{-12}}$이라 한다. 스피커 음악 소리의 크기는 $75\\text{ dB}$이고 망치질 소리의 크기는 $50\\text{ dB}$일 때, 스피커 음악의 소리의 세기는 망치질 소리의 세기의 몇 배인가?",
    "choices": [
      "$10$",
      "$10\\sqrt{10}$",
      "$100\\sqrt{10}$",
      "$100$",
      "$1000$"
    ],
    "answer": "③",
    "solution": "스피커 음악 소리의 세기를 $I_1$, 망치질 소리의 세기를 $I_2$라 하면\n$$75 = 10\\log\\frac{I_1}{10^{-12}}, \\qquad 50 = 10\\log\\frac{I_2}{10^{-12}}$$\n두 식을 변변 빼면\n$$\\begin{aligned}\n75 - 50 &= 10\\left(\\log\\frac{I_1}{10^{-12}} - \\log\\frac{I_2}{10^{-12}}\\right) \\\\\n25 &= 10\\log\\frac{I_1}{I_2} \\\\\n\\log\\frac{I_1}{I_2} &= \\frac{5}{2} \\implies \\frac{I_1}{I_2} = 10^{\\frac{5}{2}} = 100\\sqrt{10}\n\\end{aligned}$$\n따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "소리의 크기 로그 공식에서 세기의 비를 구하는 실생활 문장제이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 로그 식의 차를 진수의 비로 합쳐 $10^{5/2}$을 계산하는 순수 수식 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 상용로그 식의 차를 진수의 비로 바꾸고 유리수 지수 $10^{5/2}$을 계산하는 응용 문항이다.",
    "level": "중",
    "primaryMethod": "두 데시벨 식을 빼서 $10\\log(I_1/I_2)=25$를 얻고 지수로 고쳐 $10^{5/2}=100\\sqrt{10}$을 구한다.",
    "decisiveStep": "$\\log(I_1/I_2)=\\frac{5}{2}$에서 $10^{2+1/2}=100\\sqrt{10}$으로 환산하는 단계",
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
            "quote": "D = 10\\log\\frac{I}{10^{-12}}"
          }
        ],
        "goal": [
          {
            "term": "비율",
            "src": "stem",
            "quote": "몇 배인가?"
          }
        ],
        "method": [
          {
            "term": "로그",
            "src": "solution",
            "quote": "\\log\\frac{I_1}{I_2} = \\frac{5}{2}"
          }
        ],
        "condition": []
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
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_LOG",
    "category": "로그",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "$a > 2$인 상수 $a$에 대하여 두 수 $\\log_2 a$, $\\log_a 16$이 $x$에 대한 이차방정식 $x^2 - 5x + k = 0$의 두 실근일 때, $a + k$의 값은?",
    "choices": [
      "$20$",
      "$16$",
      "$18$",
      "$22$",
      "$24$"
    ],
    "answer": "①",
    "solution": "이차방정식 $x^2 - 5x + k = 0$의 근과 계수의 관계에 의하여\n$$\\log_2 a + \\log_a 16 = 5, \\qquad (\\log_2 a)(\\log_a 16) = k$$\n$t = \\log_2 a$라 하면 $a > 2$이므로 $t > 1$이고, $\\log_a 16 = \\dfrac{4}{\\log_2 a} = \\dfrac{4}{t}$이다.\n$$t + \\frac{4}{t} = 5 \\implies t^2 - 5t + 4 = 0 \\implies (t - 1)(t - 4) = 0$$\n$t > 1$이므로 $t = 4$, 즉 $\\log_2 a = 4 \\implies a = 2^4 = 16$이다.\n또한 $k = (\\log_2 a)(\\log_a 16) = 4 \\times \\dfrac{4}{4} = 4$이다.\n따라서 $a + k = 16 + 4 = 20$이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그가 두 근인 이차방정식에서 근과 계수의 관계를 쓰는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$t=\\log_2 a > 1$ 치환 후 근과 계수의 관계만으로 완결되는 순수 대수 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근과 계수의 관계와 로그의 역수 관계를 결합하고 $a>2$ 조건으로 유일해를 선택해야 하는 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "근과 계수의 관계로 $t+\\frac{4}{t}=5$ ($t=\\log_2 a>1$)를 풀어 $a=16$을 구하고 두 근의 곱 $k=4$를 더한다.",
    "decisiveStep": "$a>2$ 조건으로 $t=1$을 탈락시키고 $t=4$, 즉 $a=16$을 확정하는 단계",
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
            "term": "이차방정식",
            "src": "stem",
            "quote": "x^2 - 5x + k = 0"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "a + k의 값은?"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "\\log_2 a + \\log_a 16 = 5"
          },
          {
            "term": "밑변환",
            "src": "solution",
            "quote": "\\log_a 16 = \\frac{4}{\\log_2 a}"
          }
        ],
        "condition": [
          {
            "term": "부등식",
            "src": "stem",
            "quote": "a > 2"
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
    "content": "$\\theta$가 제$1$사분면의 각이고 $\\sin\\theta - \\cos\\theta = \\dfrac{2}{\\sqrt{5}}$일 때, $\\tan\\theta + \\dfrac{1}{\\tan\\theta}$의 값은?",
    "choices": [
      "$8$",
      "$10$",
      "$12$",
      "$6$",
      "$5$"
    ],
    "answer": "②",
    "solution": "$\\sin\\theta - \\cos\\theta = \\dfrac{2}{\\sqrt{5}}$의 양변을 제곱하면\n$$1 - 2\\sin\\theta\\cos\\theta = \\frac{4}{5} \\implies 2\\sin\\theta\\cos\\theta = \\frac{1}{5} \\implies \\sin\\theta\\cos\\theta = \\frac{1}{10}$$\n따라서 구하는 값은\n$$\\tan\\theta + \\frac{1}{\\tan\\theta} = \\frac{\\sin\\theta}{\\cos\\theta} + \\frac{\\cos\\theta}{\\sin\\theta} = \\frac{\\sin^2\\theta + \\cos^2\\theta}{\\sin\\theta\\cos\\theta} = \\frac{1}{\\frac{1}{10}} = 10$$\n따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각함수의 차에서 탄젠트와 역수의 합을 구하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "양변 제곱과 $\\tan\\theta+1/\\tan\\theta=1/(\\sin\\theta\\cos\\theta)$ 변형만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱관계 두 번으로 $\\sin\\theta\\cos\\theta$와 $\\tan\\theta+\\cot\\theta$를 연결하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "주어진 식을 제곱해 $\\sin\\theta\\cos\\theta=\\frac{1}{10}$을 구하고 $\\tan\\theta+\\frac{1}{\\tan\\theta}=\\frac{1}{\\sin\\theta\\cos\\theta}$에 대입한다.",
    "decisiveStep": "$\\frac{\\sin\\theta}{\\cos\\theta}+\\frac{\\cos\\theta}{\\sin\\theta}=\\frac{1}{\\sin\\theta\\cos\\theta}$로 통분해 $10$을 구하는 단계",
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
            "quote": "\\sin\\theta - \\cos\\theta = \\frac{2}{\\sqrt{5}}"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "\\tan\\theta + \\frac{1}{\\tan\\theta}의 값은?"
          }
        ],
        "method": [
          {
            "term": "통분",
            "src": "solution",
            "quote": "\\frac{\\sin^2\\theta+\\cos^2\\theta}{\\sin\\theta\\cos\\theta}"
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
    "content": "자연수 $n$ ($n \\ge 2$)에 대하여 $n^2 - 4n$의 $n$제곱근 중 실수인 것의 개수를 $f(n)$이라 하자. $f(2) + f(3) + f(4) + f(5) + f(6)$의 값은?",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "④",
    "solution": "$n = 2, 3, 4, 5, 6$에 대하여 $n^2 - 4n$의 부호와 $n$의 홀짝성을 조사하면\n- $n = 2$: $2^2 - 8 = -4 < 0$, $n$이 짝수 $\\implies f(2) = 0$\n- $n = 3$: $3^2 - 12 = -3 < 0$, $n$이 홀수 $\\implies f(3) = 1$\n- $n = 4$: $4^2 - 16 = 0 \\implies f(4) = 1$\n- $n = 5$: $5^2 - 20 = 5 > 0$, $n$이 홀수 $\\implies f(5) = 1$\n- $n = 6$: $6^2 - 24 = 12 > 0$, $n$이 짝수 $\\implies f(6) = 2$\n따라서 $f(2) + f(3) + f(4) + f(5) + f(6) = 0 + 1 + 1 + 1 + 2 = 5$이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "실수인 $n$제곱근의 개수를 합하는 순수 수식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "각 $n$에 대한 부호와 홀짝성 분류만으로 완결되는 순수 판별 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실수인 거듭제곱근의 개수를 음수·$0$·양수 및 홀짝성에 따라 판정해 합산하는 문항이다.",
    "level": "중",
    "primaryMethod": "$n=2,3,4,5,6$에 대해 $n^2-4n$의 부호와 $n$의 홀짝성으로 $f(n)$을 각각 구해 더한다.",
    "decisiveStep": "$n=2$에서 음수의 짝수제곱근이므로 $0$개, $n=4$에서 $0$의 제곱근이므로 $1$개임을 정확히 세는 단계",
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
      "format": "합",
      "slots": {
        "given": [
          {
            "term": "거듭제곱근",
            "src": "stem",
            "quote": "n^2 - 4n의 n제곱근 중 실수인 것의 개수"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "f(2)+f(3)+f(4)+f(5)+f(6)의 값은?"
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "n^2-4n의 부호와 n의 홀짝성"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "자연수 n (n \\ge 2)"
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
    "content": "함수 $y = t \\cdot 2^x$ ($0 < t < 1$)의 그래프가 두 함수 $y = 2^{-x}$, $y = -2^x + 6$의 그래프와 만나는 점을 각각 $\\mathrm{P}, \\mathrm{Q}$라 하자. 점 $\\mathrm{P}$와 점 $\\mathrm{Q}$의 $x$좌표의 비가 $1 : 2$일 때, $t$의 값은?",
    "choices": [
      "$\\dfrac{1}{6}$",
      "$\\dfrac{1}{5}$",
      "$\\dfrac{1}{4}$",
      "$\\dfrac{1}{3}$",
      "$\\dfrac{1}{2}$"
    ],
    "answer": "②",
    "solution": "점 $\\mathrm{P}$의 $x$좌표를 $k$ ($k > 0$)라 하면 점 $\\mathrm{Q}$의 $x$좌표는 $2k$이다.\n1) 점 $\\mathrm{P}$는 $y = t \\cdot 2^x$와 $y = 2^{-x}$의 교점이므로\n$$t \\cdot 2^k = 2^{-k} \\implies 2^{2k} = \\frac{1}{t}$$\n2) 점 $\\mathrm{Q}$는 $y = t \\cdot 2^x$와 $y = -2^x + 6$의 교점이므로\n$$t \\cdot 2^{2k} = -2^{2k} + 6$$\n$2^{2k} = \\dfrac{1}{t}$을 대입하면\n$$t \\cdot \\frac{1}{t} = -\\frac{1}{t} + 6 \\implies 1 = -\\frac{1}{t} + 6 \\implies \\frac{1}{t} = 5 \\implies t = \\frac{1}{5}$$\n따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "세 지수함수 y=t·2^x, y=2^{-x}, y=-2^x+6의 교점 P, Q 그래프 작도",
      "spec": "좌표평면 위에 y=(1/5)·2^x, y=2^{-x}, y=-2^x+6의 그래프를 그리고, 교점 P(x=k)와 Q(x=2k)를 점과 라벨 P, Q로 표시한다."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "교점 P, Q에서 x축으로 내린 점선 k, 2k 라벨 보조선 작도",
      "spec": "발문 그래프에 점 P와 Q에서 x축에 내린 수선(점선)을 추가하고 x좌표 비율 k, 2k를 표기한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 지수함수의 두 교점 좌표를 $k, 2k$로 놓고 $2^{2k}$를 매개로 연립방정식을 푸는 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "$\\mathrm{P}, \\mathrm{Q}$의 $x$좌표를 $k, 2k$로 두고 두 교점 식에서 $2^{2k}=1/t$을 소거해 $t=1/5$을 구한다.",
    "decisiveStep": "$t\\cdot 2^k=2^{-k}$에서 $2^{2k}=\\frac{1}{t}$을 얻어 $\\mathrm{Q}$의 식 $t\\cdot 2^{2k}=-2^{2k}+6$에 대입하는 단계",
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
            "quote": "y=t\\cdot 2^x, y=2^{-x}, y=-2^x+6"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "t의 값은?"
          }
        ],
        "method": [
          {
            "term": "연립방정식",
            "src": "solution",
            "quote": "2^{2k} = \\frac{1}{t}"
          }
        ],
        "condition": [
          {
            "term": "비율",
            "src": "stem",
            "quote": "x좌표의 비가 1:2"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "image": "assets/images/25_제일고_1학기_중간_고2_대수_유사3/q18-problem.svg",
    "imageAlt": "증가하는 곡선이 감소하는 두 곡선을 각각 P와 Q에서 만난다. t 값과 교점 좌표는 숫자로 적지 않았다."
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
    "content": "이차함수 $y = f(x)$의 그래프가 다음 그림과 같이 세 점 $(2,\\ 0)$, $(6,\\ 0)$, $(0,\\ 12)$를 지난다. 부등식 $\\log_2 f(x) \\le 4$를 만족시키는 정수 $x$의 개수는?",
    "choices": [
      "$4$",
      "$3$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "①",
    "solution": "$y = f(x)$는 $x$절편이 $2, 6$이므로 $f(x) = a(x - 2)(x - 6)$이라 둘 수 있다.\n점 $(0,\\ 12)$를 지나므로 $12 = a(-2)(-6) = 12a \\implies a = 1$이다.\n즉 $f(x) = (x - 2)(x - 6) = x^2 - 8x + 12$이다.\n1) 진수 조건: $f(x) > 0 \\implies x < 2$ 또는 $x > 6$\n2) 부등식 $\\log_2 f(x) \\le 4$에서 밑 $2 > 1$이므로\n$$x^2 - 8x + 12 \\le 16 \\implies x^2 - 8x - 4 \\le 0$$\n이차방정식 $x^2 - 8x - 4 = 0$의 근은 $x = 4 \\pm 2\\sqrt{5}$이므로\n$$4 - 2\\sqrt{5} \\le x \\le 4 + 2\\sqrt{5}$$\n$4 < 2\\sqrt{5} = \\sqrt{20} < 5$이므로 $-1 < 4 - 2\\sqrt{5} < 0$, $8 < 4 + 2\\sqrt{5} < 9$이다.\n진수 조건 $x < 2$ 또는 $x > 6$과 연립하면 만족하는 정수 $x$는 $0,\\ 1,\\ 7,\\ 8$의 $4$개이다. 정답은 ①이다.",
    "questionPlan": {
      "capability": "polynomial-spike-v1",
      "graphPlan": {
        "family": "polynomial",
        "coefficients": [
          "1",
          "-8",
          "12"
        ],
        "domain": [
          -1,
          9
        ],
        "viewport": [
          -1,
          9,
          -6,
          15
        ],
        "highlightPoints": [
          {
            "x": 2,
            "y": 0,
            "label": "2"
          },
          {
            "x": 6,
            "y": 0,
            "label": "6"
          },
          {
            "x": 0,
            "y": 12,
            "label": "12"
          }
        ]
      },
      "caption": "세 점 (2, 0), (6, 0), (0, 12)를 지나는 이차함수 y=f(x)의 그래프"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "그래프에서 구한 이차식에 진수 조건과 로그부등식을 연립해 정수 개수를 세는 대수 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수 식 복원, 로그 진수 조건 $f(x)>0$, 무리수 경계 어림을 모두 정확히 결합해야 하는 문항이다.",
    "level": "중",
    "primaryMethod": "세 점으로 $f(x)=(x-2)(x-6)$을 구하고 진수 조건 $f(x)>0$과 부등식 $f(x)\\le 16$을 연립해 정수해 $4$개를 구한다.",
    "decisiveStep": "무리수 근 $4\\pm 2\\sqrt{5}$의 정수 범위를 어림하고 진수 조건 $x<2$ 또는 $x>6$으로 $0,1,7,8$만 남기는 단계",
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
      "format": "개수",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "세 점 (2, 0), (6, 0), (0, 12)"
          }
        ],
        "goal": [
          {
            "term": "개수",
            "src": "stem",
            "quote": "정수 x의 개수는?"
          }
        ],
        "method": [
          {
            "term": "진수조건",
            "src": "solution",
            "quote": "f(x) > 0"
          },
          {
            "term": "이차부등식",
            "src": "solution",
            "quote": "x^2 - 8x - 4 \\le 0"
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
    "image": "assets/images/25_제일고_1학기_중간_고2_대수_유사3/q19-problem.svg",
    "imageAlt": "포물선은 주어진 (2,0), (6,0), (0,12)를 지난다. 다른 유도 좌표나 식은 표시하지 않았다.",
    "solutionImage": "assets/images/25_제일고_1학기_중간_고2_대수_유사3/q19-solution.svg",
    "solutionImageCaption": "가로축보다 높고 높이 16의 가로선 이하인 부분을 찾는다."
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
    "content": "함수 $y = 2^{x-4} + 2$의 그래프 위의 두 점 $\\mathrm{A}, \\mathrm{B}$와 함수 $y = -\\dfrac{16}{2^x} + 2$의 그래프 위의 두 점 $\\mathrm{C}, \\mathrm{D}$가 다음 조건을 만족시킨다.\n(가) 사각형 $\\mathrm{ABCD}$는 평행사변형이다.\n(나) 삼각형 $\\mathrm{ABD}$의 무게중심의 $x$좌표는 $5$이고, 삼각형 $\\mathrm{ABC}$의 무게중심의 $x$좌표는 $4$이다.\n사각형 $\\mathrm{ABCD}$의 넓이로 옳은 것은? (단, 선분 $\\mathrm{AC}$는 평행사변형 $\\mathrm{ABCD}$의 대각선이다.)",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$8$"
    ],
    "answer": "④",
    "solution": "두 함수 $f(x) = 2^{x-4} + 2$와 $g(x) = -2^{4-x} + 2$는 점 $(4,\\ 2)$에 대하여 서로 대칭이다.\n조건 (나)에서\n$$\\frac{x_{\\mathrm{A}} + x_{\\mathrm{B}} + x_{\\mathrm{D}}}{3} = 5, \\qquad \\frac{x_{\\mathrm{A}} + x_{\\mathrm{B}} + x_{\\mathrm{C}}}{3} = 4$$\n이므로 $x_{\\mathrm{D}} - x_{\\mathrm{C}} = 3$이다.\n평행사변형 $\\mathrm{ABCD}$의 대각선이 $\\mathrm{AC}$이므로 $x_{\\mathrm{A}} + x_{\\mathrm{C}} = x_{\\mathrm{B}} + x_{\\mathrm{D}}$, 즉 $x_{\\mathrm{A}} - x_{\\mathrm{B}} = x_{\\mathrm{D}} - x_{\\mathrm{C}} = 3$이다.\n또 $\\overrightarrow{\\mathrm{BA}} = \\overrightarrow{\\mathrm{CD}}$이므로 $y_{\\mathrm{A}} - y_{\\mathrm{B}} = y_{\\mathrm{D}} - y_{\\mathrm{C}}$이다.\n$$\\begin{aligned}\n\\left(2^{x_{\\mathrm{A}}-4} - 2^{x_{\\mathrm{A}}-7}\\right) &= \\left(-2^{4-(x_{\\mathrm{C}}+3)} + 2^{4-x_{\\mathrm{C}}}\\right) \\\\\n\\frac{7}{8}\\cdot 2^{x_{\\mathrm{A}}-4} &= \\frac{7}{8}\\cdot 2^{4-x_{\\mathrm{C}}} \\implies x_{\\mathrm{A}} - 4 = 4 - x_{\\mathrm{C}} \\implies x_{\\mathrm{A}} + x_{\\mathrm{C}} = 8\n\\end{aligned}$$\n$x_{\\mathrm{A}} + x_{\\mathrm{B}} + x_{\\mathrm{C}} = 12$와 연립하면 $x_{\\mathrm{B}} = 4$, 따라서 $x_{\\mathrm{A}} = 7$, $x_{\\mathrm{C}} = 1$, $x_{\\mathrm{D}} = 4$이다.\n네 점의 좌표는 $\\mathrm{A}(7,\\ 10)$, $\\mathrm{B}(4,\\ 3)$, $\\mathrm{C}(1,\\ -6)$, $\\mathrm{D}(4,\\ 1)$이다.\n$\\overrightarrow{\\mathrm{AB}} = (-3,\\ -7)$, $\\overrightarrow{\\mathrm{AD}} = (-3,\\ -9)$이므로 평행사변형 $\\mathrm{ABCD}$의 넓이는\n$$|(-3)(-9) - (-7)(-3)| = |27 - 21| = 6$$\n따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "무게중심과 평행사변형 조건으로 두 지수함수 위 네 점의 넓이를 구하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "좌표 차 연립과 사선 공식으로 네 점 좌표와 넓이가 완결되는 순수 대수 풀이이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "무게중심과 평행사변형의 성질을 결합해 지수방정식으로 네 꼭짓점 좌표를 모두 역산해야 하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "두 무게중심 차로 $x_{\\mathrm{D}}-x_{\\mathrm{C}}=3$을 구하고 평행사변형 벡터 조건과 $y$좌표 차 등식을 연립해 네 점 좌표를 확정한다.",
    "decisiveStep": "$y_{\\mathrm{A}}-y_{\\mathrm{B}}=y_{\\mathrm{D}}-y_{\\mathrm{C}}$에서 $x_{\\mathrm{A}}+x_{\\mathrm{C}}=8$을 이끌어내어 $x_{\\mathrm{B}}=4$를 구하는 단계",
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
            "quote": "y=2^{x-4}+2, y=-\\frac{16}{2^x}+2"
          },
          {
            "term": "평행사변형",
            "src": "stem",
            "quote": "사각형 ABCD는 평행사변형"
          }
        ],
        "goal": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "사각형 ABCD의 넓이"
          }
        ],
        "method": [
          {
            "term": "무게중심",
            "src": "stem",
            "quote": "무게중심의 x좌표"
          }
        ],
        "condition": [
          {
            "term": "대각선",
            "src": "stem",
            "quote": "선분 AC는 대각선"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/25_제일고_1학기_중간_고2_대수_유사3/q20-solution.svg",
    "solutionImageCaption": "두 지수곡선 위의 네 점과 세로 대각선 BD를 표시했다."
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
    "content": "[서술형 1] $1$보다 큰 양수 $a$에 대하여 $a^{\\frac{1}{2}} + a^{-\\frac{1}{2}} = \\sqrt{11}$일 때, $a^2 + a^{-2}$의 값을 구하시오.",
    "choices": [],
    "answer": "79",
    "solution": "$a^{\\frac{1}{2}} + a^{-\\frac{1}{2}} = \\sqrt{11}$의 양변을 제곱하면\n$$a + 2 + a^{-1} = 11 \\implies a + a^{-1} = 9$$\n다시 양변을 제곱하면\n$$a^2 + 2 + a^{-2} = 81 \\implies a^2 + a^{-2} = 79$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "유리수 지수 합의 제곱으로 거듭제곱 합을 구하는 순수 수식 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "양변 제곱을 두 번 적용하는 순수 대수 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "곱셈 공식 $(x+x^{-1})^2 = x^2+x^{-2}+2$를 두 번 적용하는 기본 서술형 문항이다.",
    "level": "하",
    "primaryMethod": "주어진 식을 두 번 연속 제곱하여 $a+a^{-1}=9$, $a^2+a^{-2}=79$를 순차적으로 구한다.",
    "decisiveStep": "첫 번째 제곱에서 $a+a^{-1}=9$를 구해 두 번째 제곱에 대입하는 단계",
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
            "quote": "a^{\\frac{1}{2}} + a^{-\\frac{1}{2}} = \\sqrt{11}"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "a^2 + a^{-2}의 값"
          }
        ],
        "method": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "a + 2 + a^{-1} = 11"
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
    "content": "[서술형 2] $1$보다 큰 양수 $a$에 대하여 $a^{\\frac{1}{2}} + a^{-\\frac{1}{2}} = \\sqrt{11}$일 때, $a - a^{-1}$의 값을 구하시오.",
    "choices": [],
    "answer": "$\\sqrt{77}$",
    "solution": "$a^{\\frac{1}{2}} + a^{-\\frac{1}{2}} = \\sqrt{11}$의 양변을 제곱하면 $a + a^{-1} = 9$이다.\n곱셈 공식의 변형에 의하여\n$$(a - a^{-1})^2 = (a + a^{-1})^2 - 4 = 9^2 - 4 = 77$$\n$a > 1$이므로 $a - a^{-1} > 0$이고, 따라서 $a - a^{-1} = \\sqrt{77}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "유리수 지수 합에서 차를 구하는 순수 수식 서술형 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈 공식 변형과 $a>1$ 부호 판별만으로 완결되는 순수 대수 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱 변형 후 $a>1$ 조건으로 차의 부호를 결정하는 2단계 문항이다.",
    "level": "하",
    "primaryMethod": "$a+a^{-1}=9$와 곱셈 공식 변형 $(a-a^{-1})^2=(a+a^{-1})^2-4=77$ 및 $a>1$ 조건으로 $\\sqrt{77}$을 구한다.",
    "decisiveStep": "$a>1$이므로 $a-a^{-1}>0$임을 확인해 양의 제곱근 $\\sqrt{77}$을 선택하는 단계",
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
            "quote": "a^{\\frac{1}{2}} + a^{-\\frac{1}{2}} = \\sqrt{11}"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "a - a^{-1}의 값"
          }
        ],
        "method": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "(a+a^{-1})^2 - 4 = 77"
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
    "content": "[서술형 3] 함수 $y = \\log_2(x - 3)$의 역함수를 $f(x)$라 할 때, 방정식 $f(2x) + f(x + 2) - 38 = 0$의 실수해를 $\\alpha$라 하자. $f(\\alpha)$의 값을 구하고 그 과정을 서술하시오.",
    "choices": [],
    "answer": "7",
    "solution": "$y = \\log_2(x - 3)$에서 $x - 3 = 2^y$, 즉 $x = 2^y + 3$이므로 역함수는\n$$f(x) = 2^x + 3$$\n이를 방정식 $f(2x) + f(x + 2) - 38 = 0$에 대입하면\n$$\\begin{aligned}\n(2^{2x} + 3) + (2^{x+2} + 3) - 38 &= 0 \\\\\n2^{2x} + 4 \\cdot 2^x - 32 &= 0 \\\\\n(2^x + 8)(2^x - 4) &= 0\n\\end{aligned}$$\n$2^x > 0$이므로 $2^x = 4$, 즉 실수해는 $\\alpha = 2$이다.\n따라서 구하는 값은 $f(\\alpha) = f(2) = 2^2 + 3 = 7$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그함수의 역함수를 구해 지수방정식을 푸는 순수 수식 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "역함수 식 유도 및 $2^x$ 이차방정식 인수분해만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그함수의 역함수를 구해 지수방정식 치환 풀이와 연결하는 2단계 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "역함수 $f(x)=2^x+3$을 구해 대입한 $2^{2x}+4\\cdot 2^x-32=0$에서 $2^\\alpha=4$를 얻어 $f(\\alpha)=7$을 구한다.",
    "decisiveStep": "치환된 이차방정식 $(2^x+8)(2^x-4)=0$에서 $2^x>0$으로 $2^\\alpha=4$를 택하는 단계",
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
      "format": "단일 정답",
      "slots": {
        "given": [
          {
            "term": "로그함수",
            "src": "stem",
            "quote": "y = \\log_2(x-3)"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "f(\\alpha)의 값"
          }
        ],
        "method": [
          {
            "term": "역함수",
            "src": "solution",
            "quote": "f(x) = 2^x + 3"
          },
          {
            "term": "치환",
            "src": "solution",
            "quote": "(2^x+8)(2^x-4)=0"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수해를 \\alpha"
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
    "content": "[서술형 4] $x$에 대한 이차방정식 $(\\log a + 12)x^2 - 2(\\log a)x + 1 = 0$이 실근을 갖도록 하는 실수 $a$의 값의 범위를 구하고 그 과정을 서술하시오.",
    "choices": [],
    "answer": "$0 < a \\le \\dfrac{1}{1000}$ (단, $a \\neq 10^{-12}$) 또는 $a \\ge 10000$",
    "solution": "진수 조건에 의하여 $a > 0$이고, 주어진 방정식이 $x$에 대한 이차방정식이므로 최고차항의 계수가 $0$이 아니어야 한다.\n$$\\log a + 12 \\neq 0 \\implies a \\neq 10^{-12}$$\n이차방정식이 실근을 가지려면 판별식 $D \\ge 0$이어야 하므로\n$$\\begin{aligned}\n\\frac{D}{4} = (-\\log a)^2 - (\\log a + 12) &\\ge 0 \\\\\n(\\log a)^2 - \\log a - 12 &\\ge 0 \\\\\n(\\log a - 4)(\\log a + 3) &\\ge 0\n\\end{aligned}$$\n따라서 $\\log a \\le -3$ 또는 $\\log a \\ge 4$이다.\n진수 조건 $a > 0$과 이차항 계수 조건 $a \\neq 10^{-12}$을 모두 반영하면\n$$0 < a \\le \\frac{1}{1000} \\;(\\text{단, } a \\neq 10^{-12}) \\quad\\text{또는}\\quad a \\ge 10000$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "상용로그가 계수에 포함된 이차방정식의 실근 조건을 구하는 순수 수식 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "이차항 계수 $\\neq 0$ 조건과 판별식 $D/4\\ge 0$ 풀이만으로 완결되는 순수 대수 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그 진수 조건($a>0$), 이차방정식 최고차항 0 제외 조건($a\\neq 10^{-12}$), 판별식 로그부등식을 모두 챙겨야 한다.",
    "level": "중",
    "primaryMethod": "진수 조건 $a>0$과 최고차항 계수 조건 $a\\neq 10^{-12}$를 확인한 뒤 판별식 $(\\log a-4)(\\log a+3)\\ge 0$을 푼다.",
    "decisiveStep": "문제에 '이차방정식'이라 명시되어 있으므로 $\\log a+12\\neq 0$($a\\neq 10^{-12}$)을 빠뜨리지 않는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그부등식",
      "l4": "치환"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-092은 ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "범위",
      "slots": {
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "(\\log a+12)x^2-2(\\log a)x+1=0"
          }
        ],
        "goal": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "실수 a의 값의 범위"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "(\\log a-4)(\\log a+3)\\ge 0"
          },
          {
            "term": "진수조건",
            "src": "solution",
            "quote": "a > 0"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실근을 갖도록"
          }
        ]
      },
      "steps": []
    },
    "hold": ""
  }
];
