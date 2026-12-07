/* 24_순천여고_1학기_중간_고2_수학I_유사2 */
window.examTitle = "24_순천여고_1학기_중간_고2_수학I_유사2";
window.examDisplayTitle = "24_순천여고_1학기_중간_고2_수학I_유사2";
window.examMeta = {
  "stem": "24_순천여고_1학기_중간_고2_수학I_유사2",
  "sourceArchiveFile": "original/high/h2/1mid/24_순천여고_1학기_중간_고2_수학I.js",
  "examFolder": "1mid",
  "grade": "고2",
  "subject": "수학I",
  "curriculum": "2015",
  "questionCount": 22,
  "totalScore": 100,
  "generatedAt": "2026-11-25",
  "generationMode": "STRICT_VARIANT"
};

window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "questionType": "객관식",
    "score": 3.5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "수학I",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": null,
    "conceptClusterKey": "H15-M1-01-EXPONENT",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-01-EXPONENT"
    ],
    "content": "방정식 $2^{x + 3} = \\sqrt{32}$의 근은?",
    "choices": [
      "$-1$",
      "$-\\dfrac{3}{2}$",
      "$0$",
      "$\\dfrac{1}{2}$",
      "$-\\dfrac{1}{2}$"
    ],
    "answer": "⑤",
    "solution": "$\\sqrt{32} = \\sqrt{2^5} = 2^{\\frac{5}{2}}$이므로 $$2^{x + 3} = 2^{\\frac{5}{2}} \\implies x + 3 = \\frac{5}{2} \\implies x = -\\frac{1}{2}$$ 따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·논증 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "거듭제곱근을 유리수 지수로 바꾸고 밑을 통일해 푸는 1단계 지수방정식이다.",
    "level": "하",
    "primaryMethod": "우변 $\\sqrt{32}$를 $2^{5/2}$로 고쳐 밑을 $2$로 통일한 뒤 지수를 비교한다.",
    "decisiveStep": "$x+3=\\frac{5}{2}$에서 $x=-\\frac{1}{2}$을 구한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수방정식",
      "l4": "밑 통일"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-015은 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "근은?"
          }
        ],
        "method": [
          {
            "term": "지수방정식",
            "src": "solution",
            "quote": "x+3=\\frac{5}{2}"
          }
        ],
        "given": [
          {
            "term": "지수방정식",
            "src": "stem",
            "quote": "2^{x+3}=\\sqrt{32}"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "high2-math1-algebra.json에서 H2-M1-RPM-015의 subUnitKey가 null로 미지정됨"
  },
  {
    "id": 2,
    "sourceQid": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "questionType": "객관식",
    "score": 3.5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "수학I",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-02",
    "subUnitKey": "H15-M1-02-LOGARITHM",
    "conceptClusterKey": "H15-M1-02-LOGARITHM",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-LOGARITHM"
    ],
    "content": "다음은 상용로그표의 일부이다.\n\n<div class=\"question-table-wrap\"><table class=\"question-table\"><thead><tr><th>수</th><th>4</th><th>5</th><th>6</th></tr></thead><tbody><tr><td>5.9</td><td>.7738</td><td>.7745</td><td>.7752</td></tr><tr><td>6.0</td><td>.7810</td><td>.7818</td><td>.7825</td></tr><tr><td>6.1</td><td>.7882</td><td>.7889</td><td>.7896</td></tr></tbody></table></div>\n\n이 표를 이용하여 구한 $\\log 61.6$의 값은?",
    "choices": [
      "$0.7896$",
      "$2.7896$",
      "$1.7896$",
      "$0.2104$",
      "$1.7889$"
    ],
    "answer": "③",
    "solution": "상용로그표에서 $\\log 6.16 = 0.7896$이므로 $$\\log 61.6 = \\log(6.16 \\times 10) = 1 + \\log 6.16 = 1 + 0.7896 = 1.7896$$ 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·논증 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상용로그표에서 가수 $0.7896$을 읽고 두 자리 수의 지표 $1$을 더하는 1단계 문항이다.",
    "level": "하",
    "primaryMethod": "상용로그표에서 $\\log 6.16=0.7896$을 읽고 자릿수 $10^1$에 해당하는 $1$을 더한다.",
    "decisiveStep": "$1+0.7896=1.7896$을 계산한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "상용로그",
      "l4": "상용로그표·자릿수"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-011은 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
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
            "quote": "\\log 61.6의 값은?"
          }
        ],
        "method": [
          {
            "term": "상용로그",
            "src": "solution",
            "quote": "1+0.7896=1.7896"
          }
        ],
        "given": [
          {
            "term": "상용로그",
            "src": "stem",
            "quote": "\\log 61.6"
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
    "score": 3.7,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "수학I",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-01",
    "subUnitKey": "H15-M1-01-EXPONENT",
    "conceptClusterKey": "H15-M1-01-EXPONENT",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-01-EXPONENT"
    ],
    "content": "$\\sqrt[4]{\\sqrt{a^3 b^5}} \\times \\sqrt{\\sqrt[4]{a^5 b^3}} = a^x b^y$가 모든 양수 $a,b$에 대하여 성립하도록 하는 상수 $x,y$에 대하여, $x+y$의 값은?",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "②",
    "solution": "거듭제곱근을 유리수 지수로 고쳐 지수법칙을 적용하면 $$\\begin{aligned} \\sqrt[4]{\\sqrt{a^3 b^5}} \\times \\sqrt{\\sqrt[4]{a^5 b^3}} &= \\left(a^3 b^5\\right)^{\\frac{1}{8}} \\times \\left(a^5 b^3\\right)^{\\frac{1}{8}} \\ &= a^{\\frac{3}{8} + \\frac{5}{8}} b^{\\frac{5}{8} + \\frac{3}{8}} = a^1 b^1 \\end{aligned}$$ 따라서 $x = 1$, $y = 1$이므로 $x + y = 2$이다. 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·논증 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이중 근호를 유리수 지수로 변환해 밑별로 지수를 더하는 1단계 문항이다.",
    "level": "하",
    "primaryMethod": "이중 거듭제곱근을 $1/8$제곱 유리수 지수로 바꾼 뒤 $a, b$ 각각의 지수를 합한다.",
    "decisiveStep": "$a^{\\frac{3+5}{8}}b^{\\frac{5+3}{8}}=ab$에서 $x=1, y=1$을 얻는다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수의 확장",
      "l4": "유리수 지수"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-003은 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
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
            "quote": "x+y의 값은?"
          }
        ],
        "method": [
          {
            "term": "지수법칙",
            "src": "solution",
            "quote": "a^{\\frac{3}{8}+\\frac{5}{8}}b^{\\frac{5}{8}+\\frac{3}{8}}"
          }
        ],
        "given": [
          {
            "term": "거듭제곱근",
            "src": "stem",
            "quote": "\\sqrt[4]{\\sqrt{a^3 b^5}}\\times\\sqrt{\\sqrt[4]{a^5 b^3}}"
          }
        ],
        "condition": [
          {
            "term": "양수",
            "src": "stem",
            "quote": "a>0, b>0"
          }
        ]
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
    "score": 3.7,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "수학I",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-02",
    "subUnitKey": "H15-M1-02-LOGARITHM",
    "conceptClusterKey": "H15-M1-02-LOGARITHM",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-LOGARITHM"
    ],
    "content": "$\\log_x(8 - x)$의 값이 존재하도록 하는 모든 정수 $x$의 값의 합은?",
    "choices": [
      "$20$",
      "$27$",
      "$26$",
      "$21$",
      "$28$"
    ],
    "answer": "②",
    "solution": "$\\log_x(8 - x)$가 정의되려면 밑 조건과 진수 조건을 모두 만족해야 한다.\n\n\n1. 밑 조건: $x > 0$, $x \\neq 1$\n2. 진수 조건: $8 - x > 0 \\implies x < 8$ 따라서 $0 < x < 8$이고 $x \\neq 1$인 정수 $x$는 $2,\\ 3,\\ 4,\\ 5,\\ 6,\\ 7$이다. 구하는 합은 $$2 + 3 + 4 + 5 + 6 + 7 = 27$$ 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·논증 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그의 밑 $x\\neq 1$ 조건을 빠뜨리지 않고 정수 해를 합하는 1단계 문항이다.",
    "level": "하",
    "primaryMethod": "밑 조건($x>0, x\\neq 1$)과 진수 조건($8-x>0$)을 만족하는 정수를 나열해 합한다.",
    "decisiveStep": "$x=1$을 제외한 정수 $2\\sim 7$의 합 $27$을 계산한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 뜻",
      "l4": "밑과 진수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-008은 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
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
            "term": "밑",
            "src": "solution",
            "quote": "x>0, x\\neq 1"
          },
          {
            "term": "진수",
            "src": "solution",
            "quote": "8-x>0"
          }
        ],
        "given": [
          {
            "term": "로그",
            "src": "stem",
            "quote": "\\log_x(8-x)"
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
    "hold": ""
  },
  {
    "id": 5,
    "sourceQid": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "questionType": "객관식",
    "score": 3.9,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "수학I",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": null,
    "conceptClusterKey": "H15-M1-03-EXPONENTIAL_FUNCTION_GRAPH",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPONENTIAL_FUNCTION_GRAPH"
    ],
    "content": "다음 중 함수 $y = 3^{x - 2} + 4$에 대한 설명으로 옳지 않은 것은?",
    "choices": [
      "그래프는 점 $(2,\\ 5)$를 지난다.",
      "정의역은 실수 전체의 집합이다.",
      "그래프의 점근선은 직선 $x = 2$이다.",
      "$x$의 값이 증가하면 $y$의 값도 증가한다.",
      "그래프는 함수 $y = \\log_3(x - 4) + 2$의 그래프와 직선 $y = x$에 대하여 대칭이다."
    ],
    "answer": "③",
    "solution": "지수함수 $y = 3^{x - 2} + 4$는 $3^{x - 2} > 0$이므로 $y > 4$이다. 따라서 그래프의 점근선은 직선 $x = 2$가 아니라 직선 **$y = 4$**이다. (참고로 ⑤에서 $y = 3^{x - 2} + 4 \\iff x - 2 = \\log_3(y - 4) \\iff x = \\log_3(y - 4) + 2$이므로 역함수는 $y = \\log_3(x - 4) + 2$로 참이다.) 따라서 옳지 않은 것은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·논증 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동된 지수함수의 수평 점근선 $y=4$와 역함수 식을 구별하는 기본 개념 문항이다.",
    "level": "하",
    "primaryMethod": "지수함수 $y=3^{x-2}+4$의 정점·정의역·점근선·증가성·역함수를 차례로 검증한다.",
    "decisiveStep": "지수함수의 점근선은 수직선 $x=2$가 아닌 수평선 $y=4$이므로 ③이 거짓임을 확인한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 그래프",
      "l4": "평행이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-014은 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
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
            "quote": "y=4"
          }
        ],
        "given": [
          {
            "term": "지수함수",
            "src": "stem",
            "quote": "y=3^{x-2}+4"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "high2-math1-algebra.json에서 H2-M1-RPM-014의 subUnitKey가 null로 미지정됨"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "questionType": "객관식",
    "score": 3.9,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "수학I",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "conceptClusterKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_RELATION",
      "H15-M1-05-TRIGONOMETRIC_RELATION"
    ],
    "content": "$\\theta$가 제$2$사분면의 각이고 $\\tan\\theta = -\\dfrac{3}{4}$일 때, $\\sin\\theta + \\cos\\theta$의 값은?",
    "choices": [
      "$-\\dfrac{1}{5}$",
      "$\\dfrac{1}{5}$",
      "$-\\dfrac{7}{5}$",
      "$\\dfrac{7}{5}$",
      "$0$"
    ],
    "answer": "①",
    "solution": "$\\theta$가 제$2$사분면의 각이므로 $\\sin\\theta > 0$, $\\cos\\theta < 0$이다. $\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta} = -\\dfrac{3}{4}$과 $\\sin^2\\theta + \\cos^2\\theta = 1$을 연립하면 $$\\sin\\theta = \\frac{3}{5},\\quad \\cos\\theta = -\\frac{4}{5}$$ 따라서 $$\\sin\\theta + \\cos\\theta = \\frac{3}{5} + \\left(-\\frac{4}{5}\\right) = -\\frac{1}{5}$$ 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·논증 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "탄젠트 값과 사분면 조건으로 사인·코사인 값을 결정해 더하는 1단계 문항이다.",
    "level": "하",
    "primaryMethod": "제2사분면 부호($\\sin\\theta>0, \\cos\\theta<0$)와 $\\tan\\theta=-\\frac{3}{4}$로 $\\sin\\theta, \\cos\\theta$를 구해 더한다.",
    "decisiveStep": "$3$-$4$-$5$ 직각삼각형 비에서 $\\sin\\theta=\\frac{3}{5}, \\cos\\theta=-\\frac{4}{5}$를 얻어 합 $-\\frac{1}{5}$을 계산한다.",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 성질",
      "l4": "삼각함수 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-034은 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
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
            "quote": "\\sin\\theta+\\cos\\theta의 값은?"
          }
        ],
        "method": [
          {
            "term": "삼각함수의상호관계",
            "src": "solution",
            "quote": "\\sin\\theta=\\frac{3}{5}, \\cos\\theta=-\\frac{4}{5}"
          }
        ],
        "given": [
          {
            "term": "삼각함수",
            "src": "stem",
            "quote": "\\tan\\theta=-\\frac{3}{4}"
          }
        ],
        "condition": [
          {
            "term": "사분면",
            "src": "stem",
            "quote": "제2사분면의 각"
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
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "수학I",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": null,
    "conceptClusterKey": "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH"
    ],
    "content": "함수 $y = \\log_4(x + a) + b$의 그래프의 수직 점근선이 $x=-5$이고 점 $(-1,3)$을 지날 때, 상수 $a$, $b$에 대하여 $a + b$의 값은?",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "④",
    "solution": "주어진 조건에서 함수 $y = \\log_4(x + a) + b$의 그래프의 점근선이 직선 $x = -5$이고 점 $(-1,\\ 3)$을 지난다.\n\n\n1. 점근선이 $x = -a = -5$이므로 $a = 5$\n2. 점 $(-1,\\ 3)$을 지나므로 $$3 = \\log_4(-1 + 5) + b = \\log_4 4 + b = 1 + b \\implies b = 2$$ 따라서 $a + b = 5 + 2 = 7$이므로 정답은 ④이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "CUSTOM_DIAGRAM_Q7",
      "spec": "수직 점근선 x=-5(점선) 오른쪽에서 점 (-1, 3)을 지나며 증가하는 로그함수 y=log_4(x+5)+2의 그래프"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "점근선 x=-5와 지나가는 점 (-1, 3) 대입만으로 완결됨"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그함수 그래프의 수직 점근선과 한 점을 읽어 미정계수를 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "그림의 점근선 $x=-5$에서 $a=5$를 구하고 지나는 점 $(-1, 3)$을 대입해 $b=2$를 찾는다.",
    "decisiveStep": "$3=\\log_4 4+b\\implies b=2$에서 $a+b=7$을 얻는다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 그래프",
      "l4": "평행이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-022은 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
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
            "term": "점근선",
            "src": "solution",
            "quote": "x=-5\\implies a=5"
          }
        ],
        "given": [
          {
            "term": "로그함수",
            "src": "stem",
            "quote": "y=\\log_4(x+a)+b"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "high2-math1-algebra.json에서 H2-M1-RPM-022의 subUnitKey가 null로 미지정됨"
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
    "standardCourse": "수학I",
    "courseKey": "수학I",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-01",
    "subUnitKey": "H15-M1-01-EXPONENT",
    "conceptClusterKey": "H15-M1-01-EXPONENT",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-01-EXPONENT"
    ],
    "content": "다음 중 옳은 것을 모두 고른 것은?\n\n\n* ㄱ. $-25$의 네제곱근 중에서 실수인 것은 없다.\n* ㄴ. $-9$의 세제곱근 중 실수인 것은 $-\\sqrt[3]{9}$이다.\n* ㄷ. $\\sqrt[4]{(-8)^4}$은 $-8$이다.\n* ㄹ. $n$이 짝수일 때, $-16$의 $n$제곱근 중에서 실수인 것은 $2$개이다.",
    "choices": [
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ",
      "ㄱ, ㄴ, ㄹ",
      "ㄱ, ㄷ, ㄹ"
    ],
    "answer": "③",
    "solution": "* ㄱ. $x^4 = -25$를 만족시키는 실수 $x$는 없다. (참)\n* ㄴ. $3$은 홀수이므로 $-9$의 세제곱근 중 실수인 것은 $\\sqrt[3]{-9} = -\\sqrt[3]{9}$ 하나뿐이다. (참)\n* ㄷ. $\\sqrt[4]{(-8)^4} = |-8| = 8 \\neq -8$이다. (거짓)\n* ㄹ. $n$이 짝수일 때 음수 $-16$의 $n$제곱근 중 실수인 것은 $0$개이다. (거짓) 따라서 옳은 것은 ㄱ, ㄴ이므로 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·논증 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "거듭제곱근의 실수 존재성과 $\\sqrt[n]{a^n}=|a|$($n$ 짝수) 개념을 확인하는 진위 판별 문항이다.",
    "level": "하",
    "primaryMethod": "음수의 짝수·홀수 제곱근 실수 개수와 짝수 제곱근의 절댓값 성질로 ㄱ~ㄹ을 판별한다.",
    "decisiveStep": "$\\sqrt[4]{(-8)^4}=8$과 짝수 제곱근 $0$개 성질로 ㄷ, ㄹ을 거짓으로 가려낸다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "거듭제곱근",
      "l4": "n제곱근"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-001은 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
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
            "quote": "옳은 것을 모두 고른 것은?"
          }
        ],
        "method": [
          {
            "term": "거듭제곱근",
            "src": "solution",
            "quote": "\\sqrt[4]{(-8)^4}=8"
          }
        ],
        "given": [
          {
            "term": "거듭제곱근",
            "src": "stem",
            "quote": "-25의 네제곱근, -9의 세제곱근"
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
    "standardCourse": "수학I",
    "courseKey": "수학I",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-02",
    "subUnitKey": "H15-M1-02-LOGARITHM",
    "conceptClusterKey": "H15-M1-02-LOGARITHM",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-LOGARITHM"
    ],
    "content": "$1$이 아닌 두 양수 $a$, $b$에 대하여 $\\log_{\\sqrt{2}} a = 6$, $\\log_b \\dfrac{1}{8} = -3$일 때, $\\log_{b^2} a + \\log_{a^2} b$의 값은?",
    "choices": [
      "$\\dfrac{1}{2}$",
      "$1$",
      "$\\dfrac{5}{4}$",
      "$\\dfrac{5}{3}$",
      "$\\dfrac{5}{2}$"
    ],
    "answer": "④",
    "solution": "주어진 조건에서:\n\n\n* $\\log_{\\sqrt{2}} a = 6 \\implies a = (\\sqrt{2})^6 = 2^3 = 8$\n* $\\log_b \\dfrac{1}{8} = -3 \\implies b^{-3} = \\dfrac{1}{8} = 2^{-3} \\implies b = 2$ 따라서 구하는 값은 $$\\log_{b^2} a + \\log_{a^2} b = \\log_{2^2} 8 + \\log_{8^2} 2 = \\log_{2^2} 2^3 + \\log_{2^6} 2 = \\frac{3}{2} + \\frac{1}{6} = \\frac{10}{6} = \\frac{5}{3}$$ 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·논증 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그 정의로 두 밑 $a, b$를 구하고 거듭제곱 지수 비로 합을 계산하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "로그의 정의로 $a=8, b=2$를 구한 뒤 밑과 진수의 거듭제곱 지수 비 성질로 식을 계산한다.",
    "decisiveStep": "$\\log_{2^2} 2^3+\\log_{2^6} 2=\\frac{3}{2}+\\frac{1}{6}=\\frac{5}{3}$을 계산한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "곱·몫·거듭제곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-009은 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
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
            "quote": "\\log_{b^2} a+\\log_{a^2} b의 값은?"
          }
        ],
        "method": [
          {
            "term": "로그",
            "src": "solution",
            "quote": "\\log_{a^m} b^n=\\frac{n}{m}\\log_a b"
          }
        ],
        "given": [
          {
            "term": "로그",
            "src": "stem",
            "quote": "\\log_{\\sqrt{2}} a=6, \\log_b\\frac{1}{8}=-3"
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
    "hold": ""
  },
  {
    "id": 10,
    "sourceQid": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "questionType": "객관식",
    "score": 4.3,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "수학I",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-02",
    "subUnitKey": "H15-M1-02-LOGARITHM",
    "conceptClusterKey": "H15-M1-02-LOGARITHM",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-LOGARITHM"
    ],
    "content": "$1 < a < b$일 때, 세 수 $A = \\log_a b$, $B = \\log_b a$, $C = \\log_b \\dfrac{a}{b}$의 대소 관계를 바르게 나타낸 것은?",
    "choices": [
      "$A < B < C$",
      "$C < B < A$",
      "$B < C < A$",
      "$C < A < B$",
      "$A < C < B$"
    ],
    "answer": "②",
    "solution": "$1 < a < b$이므로 밑이 $a$ 또는 $b$인 로그는 증가함수이다.\n\n\n1. $a < b$의 양변에 밑이 $a$ ($a > 1$)인 로그를 취하면 $$\\log_a a < \\log_a b \\implies A = \\log_a b > 1$$\n2. $B = \\log_b a = \\dfrac{1}{\\log_a b} = \\dfrac{1}{A}$이고 $A > 1$이므로 $0 < B < 1$이다.\n3. $C = \\log_b \\dfrac{a}{b} = \\log_b a - \\log_b b = B - 1$이고 $0 < B < 1$이므로 $C < 0$이다. 따라서 $C < 0 < B < 1 < A$이므로 $C < B < A$이다. 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·논증 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑과 진수 조건 $1<a<b$에서 세 로그식의 값을 $0$과 $1$ 기준으로 분류해 대소를 비교하는 문항이다.",
    "level": "중",
    "primaryMethod": "$1<a<b$에서 $A>1$, $0<B=\\frac{1}{A}<1$, $C=B-1<0$의 범위를 $0$과 $1$ 경계로 비교한다.",
    "decisiveStep": "$C<0<B<1<A$ 부등식 사슬을 세워 $C<B<A$를 얻는다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "곱·몫·거듭제곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-009은 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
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
            "quote": "대소 관계를 바르게 나타낸 것은?"
          }
        ],
        "method": [
          {
            "term": "로그",
            "src": "solution",
            "quote": "B=\\frac{1}{A}, C=B-1"
          }
        ],
        "given": [
          {
            "term": "로그",
            "src": "stem",
            "quote": "A=\\log_a b, B=\\log_b a, C=\\log_b\\frac{a}{b}"
          }
        ],
        "condition": [
          {
            "term": "부등식",
            "src": "stem",
            "quote": "1<a<b"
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
    "standardCourse": "수학I",
    "courseKey": "수학I",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": null,
    "conceptClusterKey": "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION"
    ],
    "content": "정의역이 ${x \\mid -1 \\le x \\le 2}$일 때, 함수 $y = 4^{x^2 - 2x - 1}$의 최댓값을 $M$, 최솟값을 $m$이라 하자. $M - m$의 값은?",
    "choices": [
      "$\\dfrac{63}{16}$",
      "$\\dfrac{127}{16}$",
      "$\\dfrac{255}{8}$",
      "$\\dfrac{257}{16}$",
      "$\\dfrac{255}{16}$"
    ],
    "answer": "⑤",
    "solution": "지수를 $f(x) = x^2 - 2x - 1 = (x - 1)^2 - 2$라 하면 $-1 \\le x \\le 2$에서:\n\n\n* $x = 1$일 때 $f(x)$의 최솟값은 $-2$\n* $x = -1$일 때 $f(x)$의 최댓값은 $(-1 - 1)^2 - 2 = 2$ 밑이 $4 > 1$이므로 $$M = 4^2 = 16,\\quad m = 4^{-2} = \\frac{1}{16}$$ 따라서 $$M - m = 16 - \\frac{1}{16} = \\frac{255}{16}$$ 따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·논증 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수 합성 지수함수의 닫힌구간 최댓값과 최솟값 차이를 구하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "지수 $x^2-2x-1=(x-1)^2-2$의 닫힌구간 $[-1, 2]$ 최대·최솟값 $2, -2$를 구해 밑 $4>1$ 지수함수에 대입한다.",
    "decisiveStep": "$M=4^2=16, m=4^{-2}=\\frac{1}{16}$에서 차 $\\frac{255}{16}$을 계산한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 활용",
      "l4": "최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-019은 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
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
            "quote": "M-m의 값은?"
          }
        ],
        "method": [
          {
            "term": "최댓값",
            "src": "solution",
            "quote": "M=4^2=16"
          },
          {
            "term": "최솟값",
            "src": "solution",
            "quote": "m=4^{-2}=\\frac{1}{16}"
          }
        ],
        "given": [
          {
            "term": "지수함수",
            "src": "stem",
            "quote": "y=4^{x^2-2x-1}"
          }
        ],
        "condition": [
          {
            "term": "정의역",
            "src": "stem",
            "quote": "-1\\le x\\le 2"
          }
        ]
      },
      "steps": []
    },
    "hold": "high2-math1-algebra.json에서 H2-M1-RPM-019의 subUnitKey가 null로 미지정됨"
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
    "standardCourse": "수학I",
    "courseKey": "수학I",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-02",
    "subUnitKey": "H15-M1-02-LOGARITHM",
    "conceptClusterKey": "H15-M1-02-EXPONENT_LOG_APPLICATION",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-EXPONENT_LOG_APPLICATION"
    ],
    "content": "양의 정수 $x$, $y$가 $\\log(7x - 4) - \\log x = 1 - \\log y$를 만족시킬 때, $x + y$의 값은?",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "①",
    "solution": "$x, y$가 양의 정수이므로 $7x - 4 > 0$, $x > 0$, $y > 0$이다. 주어진 식을 로그의 성질로 정리하면 $$\\log\\frac{7x - 4}{x} = \\log\\frac{10}{y} \\implies \\frac{7x - 4}{x} = \\frac{10}{y} \\implies y = \\frac{10x}{7x - 4}$$ 양의 정수 $x$에 대하여 $y$가 양의 정수가 되는 경우를 조사하면:\n\n\n* $x = 1$: $y = \\dfrac{10}{3}$ (정수 아님)\n* $x = 2$: $y = \\dfrac{20}{10} = 2$ (성립)\n* $x \\ge 3$: $7x - 4 \\ge 17$이고 $1 < \\dfrac{10x}{7x - 4} < 2$이므로 정수 $y$가 존재하지 않는다. ($\\because 10x > 7x - 4$, 그리고 $10x < 14x - 8 \\iff 4x > 8 \\iff x > 2$) 따라서 $x = 2$, $y = 2$이므로 $x + y = 4$이고 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·논증 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그 등식을 유리식 부정방정식으로 바꾸고 부등식 범위로 양의 정수해를 유일하게 결정하는 문항이다.",
    "level": "중",
    "primaryMethod": "로그 방정식을 $y=\\frac{10x}{7x-4}$로 정리한 뒤 $x\\ge 3$에서 $1<y<2$ 부등식으로 양의 정수해 $(2,2)$의 유일성을 보인다.",
    "decisiveStep": "$x\\ge 3$이면 $7x-4<10x<2(7x-4)$가 되어 정수 $y$가 없음을 확인한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "상용로그",
      "l4": "소수점 위치"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-012은 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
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
            "quote": "x+y의 값은?"
          }
        ],
        "method": [
          {
            "term": "로그",
            "src": "solution",
            "quote": "y=\\frac{10x}{7x-4}"
          }
        ],
        "given": [
          {
            "term": "로그",
            "src": "stem",
            "quote": "\\log(7x-4)-\\log x=1-\\log y"
          }
        ],
        "condition": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "양의 정수 x, y"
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
    "score": 4.5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "수학I",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-01",
    "subUnitKey": "H15-M1-01-EXPONENT",
    "conceptClusterKey": "H15-M1-01-EXPONENT",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-01-EXPONENT"
    ],
    "content": "세 양수 $a$, $b$, $c$에 대하여 $3^a = 27^b = k^{\\frac{1}{c}}$, $a + b = 2abc$일 때, 실수 $k$의 값은?",
    "choices": [
      "$3$",
      "$3\\sqrt{3}$",
      "$6$",
      "$6\\sqrt{3}$",
      "$9$"
    ],
    "answer": "⑤",
    "solution": "$3^a = 27^b = 3^{3b}$이므로 $a = 3b$이다. 이를 $a + b = 2abc$에 대입하면 ($b > 0$) $$3b + b = 2(3b)bc \\implies 4b = 6b^2 c \\implies bc = \\frac{2}{3}$$ 한편 $27^b = k^{\\frac{1}{c}}$의 양변을 $c$제곱하면 $$k = 27^{bc} = 27^{\\frac{2}{3}} = (3^3)^{\\frac{2}{3}} = 3^2 = 9$$ 따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·논증 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수 등식에서 $a=3b$를 끌어내 대수 조건식의 곱 $bc$를 구하고 $k$를 역산하는 문항이다.",
    "level": "중",
    "primaryMethod": "$3^a=3^{3b}$에서 $a=3b$를 얻어 조건식에 대입해 $bc=\\frac{2}{3}$을 구하고 $k=27^{bc}$를 계산한다.",
    "decisiveStep": "$4b=6b^2 c\\implies bc=\\frac{2}{3}$에서 $k=27^{2/3}=9$를 구한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수법칙",
      "l4": "조건식"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-006은 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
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
            "quote": "실수 k의 값은?"
          }
        ],
        "method": [
          {
            "term": "지수법칙",
            "src": "solution",
            "quote": "a=3b, k=27^{bc}"
          }
        ],
        "given": [
          {
            "term": "지수",
            "src": "stem",
            "quote": "3^a=27^b=k^{1/c}, a+b=2abc"
          }
        ],
        "condition": [
          {
            "term": "양수",
            "src": "stem",
            "quote": "세 양수 a, b, c"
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
    "score": 4.5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "수학I",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-02",
    "subUnitKey": "H15-M1-02-LOGARITHM",
    "conceptClusterKey": "H15-M1-02-LOGARITHM",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-LOGARITHM"
    ],
    "content": "$\\left(3^{\\log_{\\sqrt{3}} 4} + 5^{\\log_5 2}\\right)^2 - \\left(3^{\\log_{\\sqrt{3}} 4} - 5^{\\log_5 2}\\right)^2$의 값은?",
    "choices": [
      "$64$",
      "$128$",
      "$32$",
      "$96$",
      "$256$"
    ],
    "answer": "②",
    "solution": "$A = 3^{\\log_{\\sqrt{3}} 4}$, $B = 5^{\\log_5 2}$라 하면 $(A + B)^2 - (A - B)^2 = 4AB$이다. 각 값을 계산하면 $$A = 3^{\\log_{3^{1/2}} 4} = 3^{2\\log_3 4} = 3^{\\log_3 4^2} = 16,\\quad B = 5^{\\log_5 2} = 2$$ 따라서 구하는 값은 $$4AB = 4 \\times 16 \\times 2 = 128$$ 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·논증 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "곱셈 공식 $(A+B)^2-(A-B)^2=4AB$와 로그 지수 항등식을 결합한 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "$(A+B)^2-(A-B)^2=4AB$ 항등식과 지수 위 로그 성질 $a^{\\log_a b}=b$를 적용한다.",
    "decisiveStep": "$3^{\\log_{\\sqrt{3}}4}=3^{2\\log_3 4}=16$을 구해 $4\\times 16\\times 2=128$을 얻는다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "곱·몫·거듭제곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-009은 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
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
            "term": "곱셈공식",
            "src": "solution",
            "quote": "4AB"
          },
          {
            "term": "로그",
            "src": "solution",
            "quote": "3^{2\\log_3 4}=16"
          }
        ],
        "given": [
          {
            "term": "로그",
            "src": "stem",
            "quote": "3^{\\log_{\\sqrt{3}}4}, 5^{\\log_5 2}"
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
    "score": 4.5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "수학I",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
    "conceptClusterKey": "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
      "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH"
    ],
    "content": "두 함수 $y = \\log_4 x$, $y = \\log_8(x + 4)$에 대하여 다음 중 옳은 것만을 있는 대로 고른 것은?\n\n\n* ㄱ. 두 함수의 교점의 $y$좌표는 $1$이다.\n* ㄴ. $\\log_4 2.5 < \\log_8 6.5$\n* ㄷ. $\\log_4 5 > \\log_8 9$",
    "choices": [
      "ㄱ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "⑤",
    "solution": "* ㄱ. 두 함수의 교점의 좌표를 $(x,\\ y)$라 하면 $\\log_4 x = \\log_8(x + 4) = y$이므로 $x = 4^y$, $x + 4 = 8^y$, 즉 $8^y - 4^y = 4$이다. $8^y - 4^y = 4^y(2^y - 1) = 4 > 0$이므로 $y > 0$이고, $y > 0$에서 $4^y(2^y - 1)$은 순증가함수이므로 $y = 1$이 유일한 해이다. (참)\n* ㄴ. $\\log_4 2.5 < \\log_4 4 = 1$은 아니지만, $x = 2.5$를 두 함수에 대입하면 $1 < 2.5 < 4$이다. $1 \\le x < 4$에서 $x = 1$일 때 $\\log_4 1 = 0 < \\log_8 5$이고 교점이 $x = 4$ 하나뿐이므로 $1 \\le x < 4$에서 항상 $\\log_4 x < \\log_8(x + 4)$이다. 따라서 $x = 2.5$에서 $\\log_4 2.5 < \\log_8 6.5$이다. (참)\n* ㄷ. $x > 4$에서는 두 곡선의 상하 위치가 바뀌므로 $\\log_4 x > \\log_8(x + 4)$이다. (실제로 $\\log_4 5 > 1 > \\log_8 8$이 아니라 $\\log_4 5 > \\log_4 4 = 1$과 $\\log_8 9$: $\\log_4 5 = \\frac{\\ln 5}{\\ln 4}$ 대신 $5^3 = 125 > 8^3$? 정확히 비교하면: $\\log_4 5$와 $\\log_8 9$는 각각 $\\frac{1}{2}\\log_2 5 = \\log_2 \\sqrt{5} = \\frac{1}{6}\\log_2 125$이고 $\\frac{1}{3}\\log_2 9 = \\frac{1}{6}\\log_2 81$이므로 $125 > 81 \\implies \\log_4 5 > \\log_8 9$!) (참) 따라서 옳은 것은 ㄱ, ㄴ, ㄷ이므로 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·논증 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑이 다른 두 로그함수의 유일 교점을 구하고 교점 좌우의 함수값 대소를 판정하는 문항이다.",
    "level": "상",
    "primaryMethod": "두 로그곡선의 유일 교점 $(4, 1)$을 지수방정식 $8^y-4^y=4$로 찾은 뒤 교점 좌우의 상하 대소 관계를 판별한다.",
    "decisiveStep": "$x=4$를 경계로 좌측($x=2.5$)과 우측($x=5$)의 대소 역전과 거듭제곱 비교($5^3>9^2$)를 확인한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 활용",
      "l4": "그래프 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-028은 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [
      "H15-M1-02-LOGARITHM"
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
            "quote": "옳은 것만을 있는 대로 고른 것은?"
          }
        ],
        "method": [
          {
            "term": "교점",
            "src": "solution",
            "quote": "8^y-4^y=4\\implies y=1"
          },
          {
            "term": "대소비교",
            "src": "solution",
            "quote": "5^3=125>81=9^2"
          }
        ],
        "given": [
          {
            "term": "로그함수",
            "src": "stem",
            "quote": "y=\\log_4 x, y=\\log_8(x+4)"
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
    "score": 4.7,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "수학I",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "conceptClusterKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_RELATION",
      "H15-M1-05-TRIGONOMETRIC_RELATION"
    ],
    "content": "이차방정식 $5x^2 - x + a = 0$의 두 근이 $\\sin\\theta$, $\\cos\\theta$일 때, $\\tan\\theta$와 $\\dfrac{1}{\\tan\\theta}$을 두 근으로 하고 $x^2$의 계수가 $12$인 이차방정식은? (단, $a$는 상수이다.)",
    "choices": [
      "$12x^2 + 5x + 12 = 0$",
      "$12x^2 - 25x + 12 = 0$",
      "$12x^2 + 25x + 12 = 0$",
      "$12x^2 + 13x + 12 = 0$",
      "$12x^2 + 7x + 12 = 0$"
    ],
    "answer": "③",
    "solution": "이차방정식 $5x^2 - x + a = 0$의 두 근이 $\\sin\\theta$, $\\cos\\theta$이므로 근과 계수의 관계에 의하여 $$\\sin\\theta + \\cos\\theta = \\frac{1}{5},\\quad \\sin\\theta\\cos\\theta = \\frac{a}{5}$$ 양변을 제곱하면 $$(\\sin\\theta + \\cos\\theta)^2 = 1 + 2\\sin\\theta\\cos\\theta = \\frac{1}{25} \\implies \\sin\\theta\\cos\\theta = -\\frac{12}{25}$$ 이제 두 근 $\\tan\\theta$, $\\dfrac{1}{\\tan\\theta}$의 합과 곱을 구하면:\n\n\n* 합: $\\tan\\theta + \\dfrac{1}{\\tan\\theta} = \\dfrac{\\sin\\theta}{\\cos\\theta} + \\dfrac{\\cos\\theta}{\\sin\\theta} = \\dfrac{1}{\\sin\\theta\\cos\\theta} = -\\dfrac{25}{12}$\n* 곱: $\\tan\\theta \\cdot \\dfrac{1}{\\tan\\theta} = 1$ 따라서 $x^2$의 계수가 $12$인 이차방정식은 $$12\\left(x^2 + \\frac{25}{12}x + 1\\right) = 0 \\implies 12x^2 + 25x + 12 = 0$$ 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·논증 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각함수 근과 계수의 관계에서 곱 $\\sin\\theta\\cos\\theta$를 구하고 역수 합을 계수로 이차방정식을 구성하는 문항이다.",
    "level": "중",
    "primaryMethod": "근과 계수의 관계로 $\\sin\\theta\\cos\\theta=-\\frac{12}{25}$를 구한 뒤 $\\tan\\theta+\\frac{1}{\\tan\\theta}=\\frac{1}{\\sin\\theta\\cos\\theta}$를 이용해 새 이차방정식을 세운다.",
    "decisiveStep": "두 근의 합 $-\\frac{25}{12}$과 곱 $1$을 계수 $12$ 방정식 $12x^2+25x+12=0$으로 작성한다.",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 성질",
      "l4": "삼각함수 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-034은 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "x^2의 계수가 12인 이차방정식은?"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "\\sin\\theta\\cos\\theta=-\\frac{12}{25}"
          },
          {
            "term": "삼각함수의상호관계",
            "src": "solution",
            "quote": "\\tan\\theta+\\frac{1}{\\tan\\theta}=\\frac{1}{\\sin\\theta\\cos\\theta}"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "5x^2-x+a=0"
          },
          {
            "term": "삼각함수",
            "src": "stem",
            "quote": "\\sin\\theta, \\cos\\theta, \\tan\\theta"
          }
        ],
        "condition": []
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
    "score": 4.7,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "수학I",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-01",
    "subUnitKey": "H15-M1-01-EXPONENT",
    "conceptClusterKey": "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION"
    ],
    "content": "어떤 원통형 펌프의 반지름을 $R$, $1$분 동안의 유체 배출량을 $Q$, 흡입구의 유속을 $V$라 하면 $$R = k\\left(\\frac{Q}{V}\\right)^{\\frac{1}{3}}$$ (단, $V > 0$, $k$는 양의 상수)가 성립한다고 한다. 두 펌프 $\\text{A}$, $\\text{B}$의 반지름을 각각 $R_A$, $R_B$, $1$분 동안의 유체 배출량을 각각 $Q_A$, $Q_B$, 흡입구의 유속을 각각 $V_A$, $V_B$라 하자. $Q_A$가 $Q_B$의 $\\dfrac{9}{2}$배, $V_A$가 $V_B$의 $\\dfrac{1}{6}$배이고 $R_A - R_B = 40$일 때, $R_B$의 값은?",
    "choices": [
      "$10$",
      "$15$",
      "$30$",
      "$20$",
      "$40$"
    ],
    "answer": "④",
    "solution": "$Q_A = \\dfrac{9}{2}Q_B$, $V_A = \\dfrac{1}{6}V_B$이므로 $$\\frac{R_A}{R_B} = \\left(\\frac{Q_A / V_A}{Q_B / V_B}\\right)^{\\frac{1}{3}} = \\left(\\frac{\\frac{9}{2}}{\\frac{1}{6}}\\right)^{\\frac{1}{3}} = 27^{\\frac{1}{3}} = 3$$ 따라서 $R_A = 3R_B$이다. $R_A - R_B = 40$에 대입하면 $$3R_B - R_B = 40 \\implies 2R_B = 40 \\implies R_B = 20$$ 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·논증 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "물리 실생활 지수 비례식에서 변수 비를 대입해 반지름을 역산하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "주어진 분수 지수 관계식에서 두 펌프의 반지름 비 $\\frac{R_A}{R_B}=27^{1/3}=3$을 구해 $R_A-R_B=40$과 연립한다.",
    "decisiveStep": "$\\frac{9/2}{1/6}=27$의 세제곱근 $3$을 구해 $2R_B=40\\implies R_B=20$을 얻는다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수의 확장",
      "l4": "실수 지수"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-004은 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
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
            "quote": "R_B의 값은?"
          }
        ],
        "method": [
          {
            "term": "지수법칙",
            "src": "solution",
            "quote": "\\frac{R_A}{R_B}=27^{1/3}=3"
          }
        ],
        "given": [
          {
            "term": "지수",
            "src": "stem",
            "quote": "R=k(Q/V)^{1/3}"
          }
        ],
        "condition": [
          {
            "term": "조건",
            "src": "stem",
            "quote": "R_A-R_B=40"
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
    "score": 4.9,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "수학I",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
    "conceptClusterKey": "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
      "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH"
    ],
    "content": "$1$보다 큰 양수 $a$에 대하여 함수 $y = a^x + b$의 그래프와 함수 $y = \\log_a(x - b)$의 그래프가 서로 다른 두 점 $\\text{A}$, $\\text{B}$에서 만나고, 다음 조건을 만족시킨다.\n\n\n* (가) 두 점 $\\text{A}$, $\\text{B}$ 사이의 거리는 $2\\sqrt{2}$이다.\n* (나) 선분 $\\text{AB}$의 수직이등분선은 $x + y = 0$이다.\n\n\n$a + b$의 값은? (단, $b$는 상수이다.)",
    "choices": [
      "$1$",
      "$\\sqrt{2} - 1$",
      "$\\sqrt{2}$",
      "$2$",
      "$1 + \\sqrt{2}$"
    ],
    "answer": "①",
    "solution": "$a > 1$이므로 두 함수 $y = a^x + b$와 $y = \\log_a(x - b)$는 서로 역함수 관계이고 모두 증가함수이므로 두 교점 $\\text{A}$, $\\text{B}$는 직선 $y = x$ 위에 있다. 선분 $\\text{AB}$의 중점 $\\text{M}$은 직선 $y = x$와 수직이등분선 $x + y = 0$의 교점이므로 $\\text{M}(0,\\ 0)$이다. 두 점 $\\text{A}$, $\\text{B}$가 직선 $y = x$ 위에 있고 $\\overline{\\text{AB}} = 2\\sqrt{2}$이므로 $$\\text{A}(-1,\\ -1),\\quad \\text{B}(1,\\ 1)$$ 두 점이 곡선 $y = a^x + b$ 위의 점이므로 $$a^{-1} + b = -1,\\quad a^1 + b = 1$$ 두 식을 변끼리 빼면 ($a > 1$) $$a - \\frac{1}{a} = 2 \\implies a^2 - 2a - 1 = 0 \\implies a = 1 + \\sqrt{2}$$ $b = 1 - a = -\\sqrt{2}$이므로 구하는 값은 $$a + b = (1 + \\sqrt{2}) + (-\\sqrt{2}) = 1$$ 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·논증 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "증가 역함수 쌍의 교점이 $y=x$ 위에 놓인다는 성질과 수직이등분선 조건을 결합한 문항이다.",
    "level": "상",
    "primaryMethod": "역함수 교점 $\\text{A}, \\text{B}$가 $y=x$ 위에 있음을 이용해 중점 $(0,0)$과 거리 $2\\sqrt{2}$로 $(-1,-1), (1,1)$을 구한 뒤 대입한다.",
    "decisiveStep": "$a-\\frac{1}{a}=2$에서 $a=1+\\sqrt{2}, b=-\\sqrt{2}$를 구해 $a+b=1$을 얻는다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 활용",
      "l4": "그래프 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-028은 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [
      "H15-M1-03-EXPONENTIAL_FUNCTION_GRAPH"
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
            "term": "역함수",
            "src": "solution",
            "quote": "A(-1,-1), B(1,1)"
          },
          {
            "term": "지수방정식",
            "src": "solution",
            "quote": "a-\\frac{1}{a}=2"
          }
        ],
        "given": [
          {
            "term": "지수함수",
            "src": "stem",
            "quote": "y=a^x+b"
          },
          {
            "term": "로그함수",
            "src": "stem",
            "quote": "y=\\log_a(x-b)"
          }
        ],
        "condition": [
          {
            "term": "거리",
            "src": "stem",
            "quote": "\\overline{AB}=2\\sqrt{2}"
          },
          {
            "term": "직선",
            "src": "stem",
            "quote": "x+y=0"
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
    "standardCourse": "수학I",
    "courseKey": "수학I",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-01",
    "subUnitKey": "H15-M1-01-EXPONENT",
    "conceptClusterKey": "H15-M1-01-EXPONENT",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-01-EXPONENT"
    ],
    "content": "$10$보다 작은 자연수 $m$ ($m \\ge 2$)에 대하여 $m^{20}$의 $n$제곱근 중에서 정수가 존재하도록 하는 $2$ 이상의 자연수 $n$의 개수가 $7$이 되도록 하는 모든 $m$의 값의 합은?",
    "choices": [
      "$13$",
      "$11$",
      "$15$",
      "$17$",
      "$23$"
    ],
    "answer": "①",
    "solution": "$m^{20}$의 $n$제곱근 중에서 정수가 존재하려면 $m^{\\frac{20}{n}}$이 정수여야 한다. $2 \\le m \\le 9$인 자연수 $m$을 분류하면:\n\n\n* $m \\in {2,\\ 3,\\ 5,\\ 6,\\ 7}$ ($m = p_1^{1}\\cdots$ 꼴): $\\dfrac{20}{n}$이 자연수, 즉 $n$이 $20$의 $2$ 이상인 약수 ${2,\\ 4,\\ 5,\\ 10,\\ 20}$로 $5$개\n* $m \\in {4,\\ 9}$ ($m = 2^2,\\ 3^2$): $m^{20} = p^{40}$이므로 $n$이 $40$의 $2$ 이상인 약수 ${2,\\ 4,\\ 5,\\ 8,\\ 10,\\ 20,\\ 40}$로 $7$개\n* $m = 8$ ($m = 2^3$): $m^{20} = 2^{60}$이므로 $n$이 $60$의 $2$ 이상인 약수로 $11$개 따라서 조건을 만족시키는 $m$은 $4,\\ 9$이므로 구하는 합은 $$4 + 9 = 13$$ 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·논증 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$m$의 소인수분해 지수에 따라 $m^{20}$의 정수 $n$제곱근이 존재하는 $n$의 약수 개수를 분류하는 문항이다.",
    "level": "상",
    "primaryMethod": "$2\\le m\\le 9$를 소인수 지수($1, 2, 3$)별로 분류해 $m^{20}$의 지수 약수 개수가 $7$인 $m$을 찾는다.",
    "decisiveStep": "$m=4, 9$일 때 $p^{40}$이 되어 $2$ 이상 약수가 $7$개임을 확인해 합 $13$을 얻는다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "거듭제곱근",
      "l4": "실수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-002은 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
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
            "quote": "모든 m의 값의 합은?"
          }
        ],
        "method": [
          {
            "term": "거듭제곱근",
            "src": "solution",
            "quote": "p^{40}의 2 이상 약수 7개"
          }
        ],
        "given": [
          {
            "term": "지수",
            "src": "stem",
            "quote": "m^{20}"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "10보다 작은 자연수 m(m\\ge 2)"
          },
          {
            "term": "개수",
            "src": "stem",
            "quote": "자연수 n의 개수가 7"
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
    "questionType": "서술형",
    "score": 6,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "수학I",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "H15-M1-02-EXPONENT_LOG_APPLICATION",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
      "H15-M1-02-EXPONENT_LOG_APPLICATION"
    ],
    "content": "[서술형 1] 연립부등식 $$\\begin{cases} \\left(\\dfrac{2}{5}\\right)^{2x - 4} \\ge \\left(\\dfrac{5}{2}\\right)^{x - 11} \\\\ \\log_3 x + \\log_3(x + 6) \\le 3 \\end{cases}$$ 을 만족시키는 $x$의 범위를 구하는 과정을 서술하시오.",
    "choices": [],
    "answer": "$0 < x \\le 3$",
    "solution": "1. 첫 번째 지수부등식에서 $\\left(\\dfrac{5}{2}\\right)^{x - 11} = \\left(\\dfrac{2}{5}\\right)^{11 - x}$이고 밑이 $\\dfrac{2}{5} < 1$이므로 $$2x - 4 \\le 11 - x \\implies 3x \\le 15 \\implies x \\le 5$$\n2. 두 번째 로그부등식에서 진수 조건은 $x > 0$이고 $x + 6 > 0$, 즉 $x > 0$이다. 로그의 성질에 의하여 $$\\log_3\\big(x(x + 6)\\big) \\le \\log_3 27 \\implies x^2 + 6x - 27 \\le 0$$ $$(x + 9)(x - 3) \\le 0 \\implies -9 \\le x \\le 3$$ 진수 조건 $x > 0$과 결합하면 $0 < x \\le 3$이다. 1), 2)의 공통 범위는 $$0 < x \\le 3$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·논증 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수부등식과 로그부등식의 진수 조건을 결합해 연립해 범위를 구하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "밑 $\\frac{2}{5}<1$ 지수부등식과 밑 $3>1$ 로그부등식(진수 조건 $x>0$ 포함)을 각각 풀어 교집합을 구한다.",
    "decisiveStep": "$x\\le 5$와 $0<x\\le 3$의 공통 범위 $0<x\\le 3$을 얻는다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그부등식",
      "l4": "정의역·밑 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-025은 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [
      "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "CONCEPT_EMBEDDED",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "x의 범위를 구하는 과정을 서술하시오."
          }
        ],
        "method": [
          {
            "term": "지수부등식",
            "src": "solution",
            "quote": "x\\le 5"
          },
          {
            "term": "로그부등식",
            "src": "solution",
            "quote": "0<x\\le 3"
          }
        ],
        "given": [
          {
            "term": "연립부등식",
            "src": "stem",
            "quote": "(2/5)^{2x-4}\\ge(5/2)^{x-11}, \\log_3 x+\\log_3(x+6)\\le 3"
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
    "questionType": "서술형",
    "score": 7,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "수학I",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
    "conceptClusterKey": "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
      "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION"
    ],
    "content": "[서술형 2] 방정식 $$4^x - k \\cdot 2^x + k \\cdot \\frac{1}{2^x} + 2k + 3 + \\frac{1}{4^x} = 0$$ 이 실근을 갖기 위한 실수 $k$의 값의 범위는 $k \\ge \\alpha$ 또는 $k \\le \\beta$이다. $|\\beta - \\alpha|$의 값을 구하는 과정을 서술하시오.",
    "choices": [],
    "answer": "$12$",
    "solution": "$t = 2^x$ ($t > 0$)로 치환하면 주어진 방정식은 $$t^2 + \\frac{1}{t^2} - k\\left(t - \\frac{1}{t}\\right) + 2k + 3 = 0$$ 여기서 $u = t - \\dfrac{1}{t} = 2^x - 2^{-x}$라 두면 $u$는 모든 실수 값을 가질 수 있고, $t^2 + \\dfrac{1}{t^2} = u^2 + 2$이므로 $$(u^2 + 2) - ku + 2k + 3 = 0 \\implies u^2 - ku + 2k + 5 = 0$$ 이 $u$에 대한 이차방정식이 실근을 가져야 하므로 판별식 $D \\ge 0$이어야 한다. $$D = (-k)^2 - 4(2k + 5) = k^2 - 8k - 20 \\ge 0$$ $$(k - 10)(k + 2) \\ge 0 \\implies k \\ge 10 \\text{ 또는 } k \\le -2$$ 따라서 $\\alpha = 10$, $\\beta = -2$이므로 $$|\\beta - \\alpha| = |-2 - 10| = 12$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·논증 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대칭 지수식을 $u=2^x-2^{-x}$(치역 실수 전체)로 치환한 뒤 판별식 $D\\ge 0$을 적용하는 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "$u=2^x-2^{-x}$($u\\in\\mathbb{R}$) 치환으로 $u^2-ku+2k+5=0$을 얻고 실근 조건 $D\\ge 0$을 푼다.",
    "decisiveStep": "$D=k^2-8k-20\\ge 0$에서 $\\alpha=10, \\beta=-2$를 구해 $|\\beta-\\alpha|=12$를 얻는다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수방정식",
      "l4": "치환"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-016은 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "MULTI_STEP",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "|\\beta-\\alpha|의 값을 구하는 과정을 서술하시오."
          }
        ],
        "method": [
          {
            "term": "치환",
            "src": "solution",
            "quote": "u=2^x-2^{-x}\\in\\mathbb{R}"
          },
          {
            "term": "지수방정식",
            "src": "solution",
            "quote": "u^2-ku+2k+5=0"
          }
        ],
        "given": [
          {
            "term": "지수방정식",
            "src": "stem",
            "quote": "4^x-k\\cdot 2^x+k\\cdot 2^{-x}+2k+3+4^{-x}=0"
          }
        ],
        "condition": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "실근을 갖기 위한"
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
    "questionType": "서술형",
    "score": 7,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "수학I",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
      "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION"
    ],
    "content": "[서술형 3] 로그방정식 $$\\log_{(x^2 + 2x)}(2x - 1) = \\log_{24}(2x - 1)$$ 을 만족시키는 모든 근을 구하는 과정을 서술하시오. (단, 로그가 성립하기 위한 모든 조건을 반드시 포함하여 서술할 것)",
    "choices": [],
    "answer": "$1,\\ 4$",
    "solution": "1. 로그의 정의 조건:\n   * 진수 조건: $2x - 1 > 0 \\implies x > \\dfrac{1}{2}$\n   * 밑 조건: $x^2 + 2x > 0$이고 $x^2 + 2x \\neq 1$ ($x > \\dfrac{1}{2}$이므로 $x^2 + 2x > \\dfrac{5}{4} > 1$이 되어 밑 조건은 자동으로 모두 만족된다.)\n2. 방정식 풀이: $\\log_{(x^2 + 2x)}(2x - 1) = \\log_{24}(2x - 1)$이 성립하는 경우는:\n   * (i) 진수가 $1$일 때: $2x - 1 = 1 \\implies x = 1$ (조건 $x > \\dfrac{1}{2}$ 만족)\n   * (ii) 밑이 같을 때: $x^2 + 2x = 24 \\implies x^2 + 2x - 24 = 0 \\implies (x + 6)(x - 4) = 0$ $x > \\dfrac{1}{2}$이므로 $x = 4$이다. 따라서 구하는 모든 근은 $x = 1,\\ 4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·논증 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "미지수 밑 로그방정식에서 정의 조건 명시와 진수 $=1$ 특수근 처리를 묻는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "로그의 밑·진수 조건($x>\\frac{1}{2}$)을 확인한 뒤 진수가 $1$인 경우($x=1$)와 밑이 같은 경우($x^2+2x=24$)를 나누어 푼다.",
    "decisiveStep": "진수 $=1$($x=1$)과 밑 등치($x=4$) 두 경우를 모두 구한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그방정식",
      "l4": "진수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-023은 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "모든 근을 구하는 과정을 서술하시오."
          }
        ],
        "method": [
          {
            "term": "밑",
            "src": "solution",
            "quote": "x^2+2x>0, x^2+2x\\neq 1"
          },
          {
            "term": "진수",
            "src": "solution",
            "quote": "2x-1=1"
          },
          {
            "term": "로그방정식",
            "src": "solution",
            "quote": "x^2+2x=24"
          }
        ],
        "given": [
          {
            "term": "로그방정식",
            "src": "stem",
            "quote": "\\log_{(x^2+2x)}(2x-1)=\\log_{24}(2x-1)"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": ""
  }
];
