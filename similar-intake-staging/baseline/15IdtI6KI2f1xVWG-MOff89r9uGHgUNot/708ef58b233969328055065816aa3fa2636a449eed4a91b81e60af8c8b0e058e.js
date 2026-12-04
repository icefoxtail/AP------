/* 24_순천고_1학기_중간_고2_수학I_유사3 */
window.examTitle = "24_순천고_1학기_중간_고2_수학I_유사3";
window.examDisplayTitle = "24_순천고_1학기_중간_고2_수학I_유사3";
window.examMeta = {
  "stem": "24_순천고_1학기_중간_고2_수학I_유사3",
  "sourceArchiveFile": "original/high/h2/1mid/24_순천고_1학기_중간_고2_수학I.js",
  "examFolder": "1mid",
  "grade": "고2",
  "subject": "수학I",
  "curriculum": "2015",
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
    "score": 3.4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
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
    "content": "다음 중 옳지 않은 것은?",
    "choices": [
      "$3^3 \\times 9^{\\frac{3}{2}} = 729$",
      "$\\sqrt[3]{(-4)^3} + \\sqrt[4]{(-4)^4} = -8$",
      "$(\\sqrt{3}^{1 + \\sqrt{3}})^{1 - \\sqrt{3}} = \\dfrac{1}{3}$",
      "$\\sqrt{\\sqrt[3]{16}} = 2^{\\frac{2}{3}}$",
      "$(8^{\\frac{1}{4}})^4 = 8$"
    ],
    "answer": "②",
    "solution": "각 선지를 지수법칙과 거듭제곱근의 성질로 계산하면 다음과 같다.\n- ① $3^3 \\times (3^2)^{\\frac{3}{2}} = 3^3 \\times 3^3 = 3^6 = 729$ (참)\n- ② $\\sqrt[3]{(-4)^3} + \\sqrt[4]{(-4)^4} = -4 + |-4| = -4 + 4 = 0 \\neq -8$ (거짓)\n- ③ $(\\sqrt{3})^{(1+\\sqrt{3})(1-\\sqrt{3})} = (\\sqrt{3})^{-2} = \\dfrac{1}{3}$ (참)\n- ④ $\\sqrt[6]{2^4} = 2^{\\frac{4}{6}} = 2^{\\frac{2}{3}}$ (참)\n- ⑤ $(8^{\\frac{1}{4}})^4 = 8^1 = 8$ (참)\n\n\n따라서 옳지 않은 것은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "거듭제곱근과 지수법칙의 계산 진위를 판별하는 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "다섯 선지의 지수 및 거듭제곱근 계산을 각각 검증하는 수식 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "짝수 거듭제곱근의 절댓값 성질과 무리수 지수법칙을 함께 확인해야 하는 문항이다.",
    "level": "중",
    "primaryMethod": "거듭제곱근의 부호 성질($\\sqrt[n]{a^n}$의 $n$ 홀짝 구분)과 지수법칙으로 각 선지를 판별한다.",
    "decisiveStep": "$\\sqrt[4]{(-4)^4} = |-4| = 4$이므로 ②의 좌변이 $-4+4=0$임을 확인하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "거듭제곱근",
      "l4": "거듭제곱근의 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "거듭제곱근 성질 진위 판별 문항으로 별도 PT/TPL 키가 매핑되어 있지 않음"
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
            "quote": "\\sqrt[3]{(-4)^3} + \\sqrt[4]{(-4)^4}"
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
            "quote": "-4 + |-4| = 0"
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
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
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
    "content": "$a^{2x} = 9$일 때, $\\dfrac{a^{3x} - a^{-3x}}{a^x - a^{-x}}$의 값은? (단, $a > 0$, $a \\neq 1$)",
    "choices": [
      "$\\dfrac{88}{9}$",
      "$\\dfrac{89}{9}$",
      "$10$",
      "$\\dfrac{91}{9}$",
      "$\\dfrac{92}{9}$"
    ],
    "answer": "④",
    "solution": "분모와 분자에 각각 $a^x$을 곱하거나 곱셈공식 $A^3 - B^3 = (A - B)(A^2 + AB + B^2)$을 적용하면\n$$\\begin{aligned}\n\\frac{a^{3x} - a^{-3x}}{a^x - a^{-x}} &= a^{2x} + 1 + a^{-2x} \\\\\n&= 9 + 1 + \\frac{1}{9} = \\frac{91}{9}\n\\end{aligned}$$\n따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈공식 인수분해와 지수 대입으로 풀리는 순수 수식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "약분 후 $a^{2x}=9$를 대입하는 수식 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세제곱 차 인수분해 후 역수 지수의 합을 구하는 표준 중급 문항이다.",
    "level": "중",
    "primaryMethod": "분자를 인수분해해 $a^x - a^{-x}$를 약분한 뒤 $a^{2x} = 9$를 대입한다.",
    "decisiveStep": "$\\frac{a^{3x}-a^{-3x}}{a^x-a^{-x}} = a^{2x} + 1 + a^{-2x}$로 간단히 하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수의 확장",
      "l4": "곱셈공식을 이용한 지수의 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "지수 곱셈공식 변형 문항으로 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "계산형",
      "slots": {
        "given": [
          {
            "term": "지수",
            "src": "stem",
            "quote": "a^{2x} = 9"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "\\dfrac{a^{3x} - a^{-3x}}{a^x - a^{-x}}의 값은?"
          }
        ],
        "method": [
          {
            "term": "지수법칙",
            "src": "solution",
            "quote": "a^{2x} + 1 + a^{-2x}"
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
    "score": 3.4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "conceptClusterKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_DEFINITION",
      "H15-M1-05-TRIGONOMETRIC_DEFINITION"
    ],
    "content": "다음 각이 나타내는 동경의 위치가 나머지 넷과 다른 것은?",
    "choices": [
      "$150^\\circ$",
      "$-960^\\circ$",
      "$510^\\circ$",
      "$-210^\\circ$",
      "$1230^\\circ$"
    ],
    "answer": "②",
    "solution": "각 선지의 각을 $360^\\circ \\times n + \\alpha$ ($0^\\circ \\le \\alpha < 360^\\circ$, $n$은 정수) 꼴로 나타내면 다음과 같다.\n- ① $150^\\circ$\n- ② $-960^\\circ = 360^\\circ \\times (-3) + 120^\\circ$\n- ③ $510^\\circ = 360^\\circ \\times 1 + 150^\\circ$\n- ④ $-210^\\circ = 360^\\circ \\times (-1) + 150^\\circ$\n- ⑤ $1230^\\circ = 360^\\circ \\times 3 + 150^\\circ$\n\n\n따라서 동경의 위치가 나머지 넷과 다른 것은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "일반각의 동경 위치가 같은 것을 판별하는 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$360^\\circ$의 배수를 더하거나 빼서 동경의 각도를 비교하는 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일반각에서 $360^\\circ$의 배수를 빼서 동경의 각을 비교하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "각 선지의 일반각을 $360^\\circ \\times n + \\alpha$ ($0^\\circ \\le \\alpha < 360^\\circ$) 꼴로 고쳐 $\\alpha$가 다른 하나를 찾는다.",
    "decisiveStep": "$-960^\\circ = 360^\\circ \\times (-3) + 120^\\circ$로 나머지 넷의 $150^\\circ$와 다름을 확인하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "일반각과 호도법",
      "l4": "동경의 위치"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "일반각 동경 일치 판별 기초 문항으로 별도 PT/TPL 키가 매핑되어 있지 않음"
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
            "quote": "-960^\\circ"
          }
        ],
        "goal": [
          {
            "term": "성질",
            "src": "stem",
            "quote": "동경의 위치가 나머지 넷과 다른 것은?"
          }
        ],
        "method": [
          {
            "term": "육십분법",
            "src": "solution",
            "quote": "360^\\circ \\times (-3) + 120^\\circ"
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
    "score": 3.2,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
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
    "content": "$\\dfrac{3}{2}\\pi < \\theta < 2\\pi$에서 $\\cos\\theta = \\dfrac{12}{13}$일 때, $\\tan\\theta$의 값은?",
    "choices": [
      "$\\dfrac{5}{12}$",
      "$\\dfrac{5}{13}$",
      "$\\dfrac{12}{5}$",
      "$-\\dfrac{5}{13}$",
      "$-\\dfrac{5}{12}$"
    ],
    "answer": "⑤",
    "solution": "$\\dfrac{3}{2}\\pi < \\theta < 2\\pi$이므로 $\\theta$는 제$4$사분면의 각이고 $\\sin\\theta < 0$이다.\n$\\sin^2\\theta + \\cos^2\\theta = 1$에서\n$$\\sin\\theta = -\\sqrt{1 - \\left(\\frac{12}{13}\\right)^2} = -\\frac{5}{13}$$\n따라서 구하는 값은\n$$\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta} = \\frac{-\\frac{5}{13}}{\\frac{12}{13}} = -\\frac{5}{12}$$\n이므로 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제4사분면에서 삼각함수 사이의 관계를 계산하는 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$\\sin\\theta < 0$ 부호를 정한 뒤 $\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta}$를 계산하는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "피타고라스 수 $(5, 12, 13)$과 제4사분면 부호 판별을 결합한 표준 중급 문항이다.",
    "level": "중",
    "primaryMethod": "제$4$사분면 부호($\\sin\\theta < 0$)와 제곱관계로 $\\sin\\theta = -\\frac{5}{13}$을 구한 뒤 $\\tan\\theta$를 계산한다.",
    "decisiveStep": "$\\sin\\theta = -\\frac{5}{13}$에서 $\\tan\\theta = -\\frac{5}{12}$를 얻는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수 사이의 관계",
      "l4": "삼각함수의 값 구하기"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "삼각함수 기본 관계 계산 문항으로 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "계산형",
      "slots": {
        "given": [
          {
            "term": "삼각함수",
            "src": "stem",
            "quote": "\\cos\\theta = \\dfrac{12}{13}"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "\\tan\\theta의 값은?"
          }
        ],
        "method": [
          {
            "term": "삼각함수",
            "src": "solution",
            "quote": "\\sin\\theta = -\\frac{5}{13}"
          }
        ],
        "condition": [
          {
            "term": "사분면",
            "src": "stem",
            "quote": "\\dfrac{3}{2}\\pi < \\theta < 2\\pi"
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
    "score": 3.4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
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
    "content": "다음 상용로그표를 이용하여 $\\log 4140 + \\log 0.435$의 값을 구하면?\n\n\n| 수 | 0 | 1 | 2 | 3 | 4 | 5 |\n|---|---|---|---|---|---|---|\n| **4.1** | .6128 | .6138 | .6149 | .6160 | .6170 | .6180 |\n| **4.2** | .6232 | .6243 | .6253 | .6263 | .6274 | .6284 |\n| **4.3** | .6335 | .6345 | .6355 | .6365 | .6375 | .6385 |",
    "choices": [
      "$2.2555$",
      "$3.2355$",
      "$4.2555$",
      "$3.2655$",
      "$3.2555$"
    ],
    "answer": "⑤",
    "solution": "주어진 상용로그표에서 $\\log 4.14 = 0.6170$, $\\log 4.35 = 0.6385$이므로\n$$\\begin{aligned}\n\\log 4140 &= \\log(4.14 \\times 10^3) = 3 + 0.6170 = 3.6170 \\\\\n\\log 0.435 &= \\log(4.35 \\times 10^{-1}) = -1 + 0.6385 = -0.3615\n\\end{aligned}$$\n따라서 구하는 값은 $3.6170 + (-0.3615) = 3.2555$이므로 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "상용로그표에서 가수 값을 읽어 지표와 합산하는 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "유효숫자 자리이동으로 정수 부분을 분리해 더하는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상용로그표 읽기 및 음의 정수 부분($-1$) 처리를 정확히 해야 하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "상용로그표에서 $\\log 4.14$와 $\\log 4.35$를 읽고 $10$의 거듭제곱 지수를 더해 합산한다.",
    "decisiveStep": "$\\log 4140 = 3 + 0.6170$, $\\log 0.435 = -1 + 0.6385$로 분리해 더하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "상용로그",
      "l4": "상용로그표 이용하기"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "상용로그표 판독 계산 문항으로 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "계산형",
      "slots": {
        "given": [
          {
            "term": "로그",
            "src": "stem",
            "quote": "\\log 4140 + \\log 0.435"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "값을 구하면?"
          }
        ],
        "method": [
          {
            "term": "로그",
            "src": "solution",
            "quote": "3 + 0.6170 + (-1 + 0.6385)"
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
    "score": 3.4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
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
    "content": "이차방정식 $x^2 - 8\\sqrt{2}x - 32 = 0$의 두 근을 $\\alpha,\\ \\beta$라 할 때, $\\log_2(\\alpha + \\beta) + \\log_2(\\alpha - \\beta)$의 값은? (단, $\\alpha + \\beta > 0$, $\\alpha - \\beta > 0$)",
    "choices": [
      "$\\dfrac{11}{2}$",
      "$6$",
      "$\\dfrac{15}{2}$",
      "$8$",
      "$\\dfrac{17}{2}$"
    ],
    "answer": "③",
    "solution": "근과 계수의 관계에 의하여 $\\alpha + \\beta = 8\\sqrt{2}$, $\\alpha\\beta = -32$이다.\n$$(\\alpha - \\beta)^2 = (\\alpha + \\beta)^2 - 4\\alpha\\beta = (8\\sqrt{2})^2 - 4(-32) = 128 + 128 = 256$$\n$\\alpha - \\beta > 0$이므로 $\\alpha - \\beta = 16$이다.\n따라서 구하는 값은\n$$\\log_2(\\alpha + \\beta) + \\log_2(\\alpha - \\beta) = \\log_2(8\\sqrt{2} \\times 16) = \\log_2(2^3 \\cdot 2^{\\frac{1}{2}} \\cdot 2^4) = \\log_2 2^{\\frac{15}{2}} = \\frac{15}{2}$$\n이므로 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계와 로그의 합 공식을 결합한 순수 수식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈공식 변형으로 $\\alpha-\\beta$를 구한 뒤 $2$의 거듭제곱으로 정리하는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근과 계수의 관계로 두 근의 차를 구해 로그의 합을 계산하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "근과 계수의 관계로 $\\alpha+\\beta=8\\sqrt{2}$와 $\\alpha-\\beta=16$을 구해 $\\log_2\\{(\\alpha+\\beta)(\\alpha-\\beta)\\}$를 계산한다.",
    "decisiveStep": "$(\\alpha-\\beta)^2 = 256$에서 $\\alpha-\\beta = 16$을 구하고 $2^{\\frac{15}{2}}$로 정리하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "로그와 이차방정식의 근과 계수의 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "로그와 근과 계수의 관계 융합 문항으로 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CONCEPT_MIX",
    "item4slot": {
      "format": "계산형",
      "slots": {
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "x^2 - 8\\sqrt{2}x - 32 = 0"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "\\log_2(\\alpha + \\beta) + \\log_2(\\alpha - \\beta)의 값은?"
          }
        ],
        "method": [
          {
            "term": "로그",
            "src": "solution",
            "quote": "\\log_2(8\\sqrt{2} \\times 16)"
          }
        ],
        "condition": [
          {
            "term": "부등식",
            "src": "stem",
            "quote": "\\alpha + \\beta > 0, \\alpha - \\beta > 0"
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
    "score": 3.4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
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
    "content": "다음 로그 값이 정의되기 위한 실수 $x$의 범위는?\n\n\n$$\\log_{5 - x}(2x^2 - 18x + 36)$$",
    "choices": [
      "$x > 6$ 또는 $x < 3$",
      "$3 < x < 4$",
      "$4 < x < 5$",
      "$x < 3$",
      "$x > 6$"
    ],
    "answer": "④",
    "solution": "로그가 정의되려면 밑 조건과 진수 조건을 모두 만족시켜야 한다.\n(i) 밑 조건: $5 - x > 0$이고 $5 - x \\neq 1$이므로 $x < 5$, $x \\neq 4$\n(ii) 진수 조건: $2x^2 - 18x + 36 > 0 \\implies 2(x - 3)(x - 6) > 0$이므로 $x < 3$ 또는 $x > 6$\n두 조건의 공통 범위는 $x < 3$이므로 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그의 밑·진수 조건을 연립부등식으로 푸는 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "일차부등식과 이차부등식의 공통 범위를 구하는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑 조건과 이차 진수 조건의 교집합을 정확히 구해야 하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "밑 조건($5-x>0, \\neq 1$)과 진수 조건($2x^2-18x+36>0$)의 공통 범위를 구한다.",
    "decisiveStep": "$x<5, x\\neq 4$와 $x<3$ 또는 $x>6$의 교집합으로 $x<3$을 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 뜻",
      "l4": "로그가 정의될 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "로그 정의 조건 문항으로 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "계산형",
      "slots": {
        "given": [
          {
            "term": "로그",
            "src": "stem",
            "quote": "\\log_{5 - x}(2x^2 - 18x + 36)"
          }
        ],
        "goal": [
          {
            "term": "부등식",
            "src": "stem",
            "quote": "실수 $x$의 범위는?"
          }
        ],
        "method": [
          {
            "term": "밑",
            "src": "solution",
            "quote": "x < 5, x \\neq 4"
          },
          {
            "term": "진수",
            "src": "solution",
            "quote": "2(x - 3)(x - 6) > 0"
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
    "score": 3.6,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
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
    "content": "다음 <보기>의 함수의 그래프 중 함수 $y = \\log_7 x$의 그래프를 $x$축 또는 $y$축에 대하여 대칭이동하거나 평행이동하여 겹쳐지는 것을 모두 고르면?\n\n\n<보기>\nㄱ. $y = \\log_7(x - 5)$\nㄴ. $y = \\log_{\\frac{1}{7}}(-x + 3) + 2$\nㄷ. $y = \\log_7 x^3$\nㄹ. $y = \\log_{49}(7x)$",
    "choices": [
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄹ"
    ],
    "answer": "①",
    "solution": "$y = \\log_7 x$를 평행이동 또는 대칭이동하여 얻을 수 있는 함수는 $y = \\pm \\log_7(\\pm x + p) + q$ 꼴이다.\n- ㄱ. $x$축 방향으로 $5$만큼 평행이동한 그래프이므로 겹쳐진다. (참)\n- ㄴ. $y = -\\log_7\\{-(x - 3)\\} + 2$이므로 원점 대칭이동 후 평행이동하여 겹쳐진다. (참)\n- ㄷ. $y = 3\\log_7 x$이므로 $y$축 방향으로 확대되어 겹쳐지지 않는다. (거짓)\n- ㄹ. $y = \\dfrac{1}{2}\\log_7 x + \\dfrac{1}{2}$이므로 $y$축 방향으로 축소되어 겹쳐지지 않는다. (거짓)\n\n\n따라서 겹쳐지는 것은 ㄱ, ㄴ이므로 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그함수의 평행·대칭이동 불변량을 판별하는 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "밑을 $7$로 통일했을 때 앞 계수가 $\\pm 1$인지 판별하는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑이 $\\frac{1}{7}, 49$이거나 진수 거듭제곱이 있는 식을 변형해 평행·대칭이동 여부를 가려내야 하는 문항이다.",
    "level": "중",
    "primaryMethod": "밑을 $7$로 통일해 로그 앞의 실수배 계수가 $\\pm 1$이고 진수가 $\\pm x + p$ 꼴인지 판별한다.",
    "decisiveStep": "ㄴ이 $-\\log_7(-(x-3))+2$로 원점대칭+평행이동임을 확인하고 ㄷ·ㄹ의 계수 $3, \\frac{1}{2}$을 배제하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 그래프",
      "l4": "로그함수의 평행이동과 대칭이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
      "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT",
      "why": "로그함수의 평행·대칭이동 일치 여부를 판별하는 문항"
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
            "quote": "y = \\log_7 x"
          }
        ],
        "goal": [
          {
            "term": "대칭성",
            "src": "stem",
            "quote": "대칭이동하거나 평행이동하여 겹쳐지는 것을 모두 고르면?"
          }
        ],
        "method": [
          {
            "term": "대칭성",
            "src": "solution",
            "quote": "y = -\\log_7\\{-(x - 3)\\} + 2"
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
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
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
    "content": "$144^x = 3$, $16^y = 27$일 때, $\\dfrac{1}{x} - \\dfrac{3}{y}$의 값은?",
    "choices": [
      "$1$",
      "$2$",
      "$0$",
      "$-1$",
      "$-2$"
    ],
    "answer": "②",
    "solution": "주어진 두 식을 각각 $3$의 거듭제곱으로 정리하면\n$$144 = 3^{\\frac{1}{x}}, \\quad 16 = 27^{\\frac{1}{y}} = 3^{\\frac{3}{y}}$$\n지수법칙에 의하여\n$$3^{\\frac{1}{x} - \\frac{3}{y}} = \\frac{3^{\\frac{1}{x}}}{3^{\\frac{3}{y}}} = \\frac{144}{16} = 9 = 3^2$$\n따라서 $\\dfrac{1}{x} - \\dfrac{3}{y} = 2$이므로 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수의 역수를 구해 지수법칙으로 나누는 순수 수식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$3^{1/x}$과 $3^{3/y}$의 비를 계산하는 수식 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑을 $3$으로 통일해 지수의 차를 나눗셈으로 구하는 표준 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$144 = 3^{\\frac{1}{x}}$과 $16 = 3^{\\frac{3}{y}}$을 나눈 뒤 $3^2 = 9$와 비교한다.",
    "decisiveStep": "$3^{\\frac{1}{x} - \\frac{3}{y}} = \\frac{144}{16} = 9 = 3^2$을 세우는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수의 확장",
      "l4": "조건을 이용한 지수의 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "지수 역수 차 계산 문항으로 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "계산형",
      "slots": {
        "given": [
          {
            "term": "지수",
            "src": "stem",
            "quote": "144^x = 3, 16^y = 27"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "\\dfrac{1}{x} - \\dfrac{3}{y}의 값은?"
          }
        ],
        "method": [
          {
            "term": "지수법칙",
            "src": "solution",
            "quote": "\\frac{144}{16} = 9 = 3^2"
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
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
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
    "content": "$0 \\le x \\le 4$에서 함수 $y = \\log_{\\frac{1}{2}}(x^2 - 4x + a)$는 최솟값 $-3$을 갖는다. 이때 상수 $a$의 값은? (단, $a > 4$이다.)",
    "choices": [
      "$8$",
      "$9$",
      "$10$",
      "$11$",
      "$12$"
    ],
    "answer": "①",
    "solution": "$g(x) = x^2 - 4x + a = (x - 2)^2 + a - 4$라 하면 $a > 4$이므로 모든 실수에서 $g(x) > 0$이다.\n$0 \\le x \\le 4$에서 $g(x)$는 $x = 0$ 또는 $x = 4$일 때 최댓값 $a$를 갖는다.\n밑이 $\\dfrac{1}{2}$ ($0 < \\dfrac{1}{2} < 1$)이므로 $y = \\log_{\\frac{1}{2}} g(x)$는 $g(x)$가 최대일 때 최솟값 $-3$을 갖는다.\n$$\\log_{\\frac{1}{2}} a = -3 \\implies a = \\left(\\frac{1}{2}\\right)^{-3} = 8$$\n따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "감소 로그함수와 이차함수의 합성 최대·최소 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "진수 이차함수의 최댓값이 $a$임을 구해 $\\log_{1/2} a = -3$을 푸는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "감소 밑 조건으로 진수의 최댓값과 전체의 최솟값을 연결하는 표준 중급 문항이다.",
    "level": "중",
    "primaryMethod": "밑이 $\\frac{1}{2}$인 감소 로그함수의 최솟값은 진수 $x^2-4x+a$의 최댓값에서 나옴을 이용해 $a$를 구한다.",
    "decisiveStep": "$[0, 4]$에서 진수의 최댓값이 $a$임을 파악해 $\\log_{\\frac{1}{2}} a = -3$을 푸는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 최대·최소",
      "l4": "합성된 로그함수의 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_EXTREMUM",
      "templateKey": "TPL_FUNCTION_EXTREMUM_PARAMETER_MODEL",
      "why": "합성 로그함수의 제한된 구간 최솟값에서 미정계수를 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "계산형",
      "slots": {
        "given": [
          {
            "term": "로그함수",
            "src": "stem",
            "quote": "y = \\log_{\\frac{1}{2}}(x^2 - 4x + a)"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "상수 $a$의 값은?"
          }
        ],
        "method": [
          {
            "term": "이차함수",
            "src": "solution",
            "quote": "(x - 2)^2 + a - 4"
          }
        ],
        "condition": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "0 \\le x \\le 4에서 최솟값 -3"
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
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": "H15-M1-03-EXPONENTIAL_FUNCTION_GRAPH",
    "conceptClusterKey": "H15-M1-03-EXPONENTIAL_FUNCTION_GRAPH",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPONENTIAL_FUNCTION_GRAPH",
      "H15-M1-03-EXPONENTIAL_FUNCTION_GRAPH"
    ],
    "content": "다음은 함수 $y = -2^{-x - 2} + 5$에 대한 설명이다.\n\n\n<보기>\n지수함수 $y = -2^{-x - 2} + 5$의 정의역은 실수 전체의 집합이며, 치역은 $\\{y \\mid y < \\text{(ㄱ)}\\}$이다. 그래프의 점근선은 $y = \\text{(ㄴ)}$이다. 함수 $y = -2^{-x - 2} + 5$는 함수 $y = 2^{-x}$의 그래프를 $x$축의 방향으로 $\\text{(ㄷ)}$만큼 평행이동한 뒤, $x$축에 대하여 대칭이동하고 $y$축의 방향으로 $\\text{(ㄹ)}$만큼 평행이동한 그래프이다.\n\n\n$\\text{(ㄱ)} + \\text{(ㄴ)} + \\text{(ㄷ)} + \\text{(ㄹ)}$의 값은?",
    "choices": [
      "$5$",
      "$7$",
      "$9$",
      "$11$",
      "$13$"
    ],
    "answer": "⑤",
    "solution": "$2^{-x - 2} > 0$이므로 $-2^{-x - 2} + 5 < 5$이다. 따라서 치역은 $\\{y \\mid y < 5\\}$이고 점근선은 $y = 5$이므로 $\\text{(ㄱ)} = 5$, $\\text{(ㄴ)} = 5$이다.\n또한 $y = 2^{-x}$를 $x$축의 방향으로 $-2$만큼 평행이동하면 $y = 2^{-(x + 2)} = 2^{-x - 2}$이고, 이를 $x$축에 대하여 대칭이동하면 $y = -2^{-x - 2}$이며, 다시 $y$축의 방향으로 $5$만큼 평행이동하면 $y = -2^{-x - 2} + 5$가 된다.\n따라서 $\\text{(ㄷ)} = -2$, $\\text{(ㄹ)} = 5$이므로\n$$\\text{(ㄱ)} + \\text{(ㄴ)} + \\text{(ㄷ)} + \\text{(ㄹ)} = 5 + 5 + (-2) + 5 = 13$$\n이므로 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수함수의 치역·점근선·평행이동량을 빈칸 추론하는 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 $y=-2^{-(x+2)}+5$의 변환 순서를 역추적하는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음의 지수 계수 $-x-2$를 $-(x+2)$로 묶어 평행이동 부호를 헷갈리지 않고 읽어야 하는 문항이다.",
    "level": "중",
    "primaryMethod": "식 $y=-2^{-(x+2)}+5$에서 치역 상한, 점근선, $x$축 및 $y$축 평행이동량을 각각 읽는다.",
    "decisiveStep": "$-x-2 = -(x+2)$로부터 $x$축 방향 평행이동량이 $-2$임을 정확히 읽는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 그래프",
      "l4": "지수함수의 평행이동과 대칭이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
      "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT",
      "why": "지수함수의 치역·점근선·이동량을 종합 판별하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "계산형",
      "slots": {
        "given": [
          {
            "term": "지수함수",
            "src": "stem",
            "quote": "y = -2^{-x - 2} + 5"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "\\text{(ㄱ)} + \\text{(ㄴ)} + \\text{(ㄷ)} + \\text{(ㄹ)}의 값은?"
          }
        ],
        "method": [
          {
            "term": "점근선",
            "src": "solution",
            "quote": "y = 5"
          },
          {
            "term": "대칭성",
            "src": "solution",
            "quote": "2^{-(x + 2)}"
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
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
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
    "content": "방정식 $x^{x^2 - 2x} = x^8$의 모든 해의 합은? (단, $x > 0$)",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "④",
    "solution": "밑이 미지수 $x$ ($x > 0$)이므로 $x = 1$인 경우와 $x \\neq 1$인 경우로 나누어 푼다.\n(i) $x = 1$일 때: $1^{1 - 2} = 1^8$, 즉 $1 = 1$이 성립하므로 $x = 1$은 해이다.\n(ii) $x \\neq 1$일 때: 지수가 같아야 하므로\n$$x^2 - 2x = 8 \\implies x^2 - 2x - 8 = 0 \\implies (x - 4)(x + 2) = 0$$\n$x > 0$이므로 $x = 4$이다.\n따라서 모든 해의 합은 $1 + 4 = 5$이므로 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "밑과 지수에 모두 미지수가 있는 지수방정식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$x=1$인 경우와 지수 일치 경우를 분리해 양수 해를 구하는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑이 $1$인 특수해와 $x>0$ 범위 제한을 모두 놓치지 않아야 하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "밑 $x=1$인 경우를 빠뜨리지 않고 챙긴 뒤 $x \\neq 1$에서 지수 방정식 $x^2-2x=8$의 양의 해를 구한다.",
    "decisiveStep": "$x=1$을 해로 포함하고 $x=-2$를 $x>0$ 조건으로 제외해 $1+4=5$를 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수방정식",
      "l4": "밑에도 미지수가 있는 지수방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "밑에 미지수가 포함된 지수방정식 문항으로 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "계산형",
      "slots": {
        "given": [
          {
            "term": "지수방정식",
            "src": "stem",
            "quote": "x^{x^2 - 2x} = x^8"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "모든 해의 합은?"
          }
        ],
        "method": [
          {
            "term": "이차방정식",
            "src": "solution",
            "quote": "(x - 4)(x + 2) = 0"
          }
        ],
        "condition": [
          {
            "term": "밑",
            "src": "stem",
            "quote": "x > 0"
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
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "conceptClusterKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_DEFINITION",
      "H15-M1-05-TRIGONOMETRIC_DEFINITION"
    ],
    "content": "그림과 같이 반지름의 길이가 $15$이고 중심각의 크기가 $\\dfrac{\\pi}{6}$인 부채꼴 $\\text{OAB}$가 있다. 선분 $\\text{OA}$ 위의 점 $\\text{E}$에 대하여 선분 $\\text{EA}$를 지름으로 하고 선분 $\\text{OB}$에 접하는 반원을 $\\text{C}$라 하자. 부채꼴 $\\text{OAB}$의 넓이를 $T_1$, 부채꼴 $\\text{OAB}$에서 반원 $\\text{C}$를 제외한 색칠된 부분의 넓이를 $T_2$라 할 때, $T_1 - T_2$의 값은?\n\n\n[그림]",
    "choices": [
      "$8\\pi$",
      "$9\\pi$",
      "$10\\pi$",
      "$\\dfrac{23}{2}\\pi$",
      "$\\dfrac{25}{2}\\pi$"
    ],
    "answer": "⑤",
    "solution": "$T_1 - T_2$는 반원 $\\text{C}$의 넓이와 같다. 반원 $\\text{C}$의 중심을 $\\text{M}$, 반지름의 길이를 $r$이라 하고, 중심 $\\text{M}$에서 선분 $\\text{OB}$에 내린 수선의 발을 $\\text{H}$라 하자.\n$\\overline{\\text{MA}} = r$이므로 $\\overline{\\text{OM}} = 15 - r$이다.\n직각삼각형 $\\text{OMH}$에서 $\\angle\\text{MOH} = \\dfrac{\\pi}{6}$이고 $\\overline{\\text{MH}} = r$이므로\n$$\\sin\\frac{\\pi}{6} = \\frac{\\overline{\\text{MH}}}{\\overline{\\text{OM}}} = \\frac{r}{15 - r} = \\frac{1}{2}$$\n따라서 $2r = 15 - r \\implies 3r = 15 \\implies r = 5$이다.\n그러므로 구하는 넓이 $T_1 - T_2$는\n$$T_1 - T_2 = \\frac{1}{2}\\pi r^2 = \\frac{1}{2}\\pi \\times 5^2 = \\frac{25}{2}\\pi$$\n이므로 정답은 ⑤이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "SECTOR_INSCRIBED_SEMICIRCLE_TANGENT",
      "spec": "중심이 O이고 반지름이 15, 중심각이 pi/6인 부채꼴 OAB를 그리고, 선분 OA 위의 점 E와 A를 지름으로 하며 선분 OB에 접하는 반원 C를 내부에 작도하여 부채꼴에서 반원을 뺀 영역을 연하게 채운 뒤 O, A, B, E, C, 15, pi/6을 표시한다."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "SECTOR_INSCRIBED_SEMICIRCLE_TANGENT",
      "spec": "해설용으로 반원 C의 중심 M에서 선분 OB에 내린 수선 MH(길이 r, 직각표식)와 OM(길이 15-r)을 점선으로 추가 표시한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "접점 수선 작도를 통해 반원의 반지름 $r$에 관한 방정식을 세워야 하는 중상급 도형 문항이다.",
    "level": "상",
    "primaryMethod": "$T_1 - T_2$가 반원 $\\text{C}$의 넓이임을 파악하고 중심 $\\text{M}$에서 접선 $\\text{OB}$에 수선을 내려 $\\sin\\frac{\\pi}{6} = \\frac{r}{15-r}$로 $r$을 구한다.",
    "decisiveStep": "$\\frac{r}{15 - r} = \\frac{1}{2}$에서 $r = 5$를 구해 반원의 넓이 $\\frac{25}{2}\\pi$를 계산하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "일반각과 호도법",
      "l4": "부채꼴과 접하는 원의 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "부채꼴 내부 접하는 반원의 넓이 도형 문항으로 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "계산형",
      "slots": {
        "given": [
          {
            "term": "부채꼴",
            "src": "stem",
            "quote": "반지름의 길이가 15이고 중심각의 크기가 \\dfrac{\\pi}{6}인 부채꼴"
          }
        ],
        "goal": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "T_1 - T_2의 값은?"
          }
        ],
        "method": [
          {
            "term": "삼각함수",
            "src": "solution",
            "quote": "\\sin\\frac{\\pi}{6} = \\frac{r}{15 - r} = \\frac{1}{2}"
          }
        ],
        "condition": []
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
    "score": 4.2,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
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
    "content": "$x$에 대한 이차방정식 $x^2 - ax - 4a^2 = 0$의 두 근이 $\\sin\\theta$, $\\cos\\theta$일 때, 모든 실수 $a$의 값의 곱은? (단, $a$는 상수이다.)",
    "choices": [
      "$-1$",
      "$-\\dfrac{1}{3}$",
      "$-\\dfrac{1}{9}$",
      "$\\dfrac{1}{9}$",
      "$1$"
    ],
    "answer": "③",
    "solution": "이차방정식의 근과 계수의 관계에 의하여\n$$\\sin\\theta + \\cos\\theta = a, \\quad \\sin\\theta\\cos\\theta = -4a^2$$\n$(\\sin\\theta + \\cos\\theta)^2 = 1 + 2\\sin\\theta\\cos\\theta$이므로\n$$a^2 = 1 + 2(-4a^2) = 1 - 8a^2 \\implies 9a^2 = 1 \\implies a = \\pm\\frac{1}{3}$$\n(판별식 $D = a^2 + 16a^2 = 17a^2 > 0$이므로 두 실근이 존재한다.)\n따라서 모든 실수 $a$의 값의 곱은 $\\dfrac{1}{3} \\times \\left(-\\dfrac{1}{3}\\right) = -\\dfrac{1}{9}$이므로 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식의 근과 계수의 관계와 삼각함수의 제곱관계를 결합한 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "합과 곱에 관한 항등식 $a^2 = 1 - 8a^2$을 푸는 수식 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근과 계수의 관계, 제곱 항등식, 실근 판별식 확인까지 연결되는 중상급 문항이다.",
    "level": "상",
    "primaryMethod": "근과 계수의 관계로 얻은 $\\sin\\theta+\\cos\\theta=a$, $\\sin\\theta\\cos\\theta=-4a^2$을 제곱 항등식에 대입한다.",
    "decisiveStep": "$a^2 = 1 - 8a^2$에서 $a = \\pm\\frac{1}{3}$을 구해 곱 $-\\frac{1}{9}$을 얻는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수 사이의 관계",
      "l4": "삼각함수와 이차방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "삼각함수와 이차방정식 근과 계수의 관계 문항으로 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CONCEPT_MIX",
    "item4slot": {
      "format": "계산형",
      "slots": {
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "x^2 - ax - 4a^2 = 0의 두 근이 \\sin\\theta, \\cos\\theta"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "모든 실수 $a$의 값의 곱은?"
          }
        ],
        "method": [
          {
            "term": "삼각함수",
            "src": "solution",
            "quote": "a^2 = 1 + 2(-4a^2)"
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
    "courseKey": "H15-M1",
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
    "content": "두 집합 $A = \\{4,\\ 6,\\ 7\\}$, $B = \\{-11,\\ 2,\\ 5,\\ 9\\}$에 대하여 집합 $C$를\n$$C = \\{x \\mid x^a = b,\\ a \\in A,\\ b \\in B,\\ x\\text{는 실수}\\}$$\n라 할 때, <보기>에서 옳은 것만을 있는 대로 모두 고른 것은?\n\n\n<보기>\nㄱ. $\\sqrt[6]{-11} \\in C$\nㄴ. 집합 $C$의 원소의 개수는 $16$개이다.\nㄷ. 집합 $C$의 원소 중 가장 큰 값은 $\\sqrt[4]{9}$이다.",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "③",
    "solution": "$x^a = b$를 만족시키는 실수 $x$를 $(a,\\ b)$의 쌍에 따라 구하면 다음과 같다.\n- $a = 4$ (짝수): $b = 2,\\ 5,\\ 9$일 때 각각 $\\pm\\sqrt[4]{2},\\ \\pm\\sqrt[4]{5},\\ \\pm\\sqrt[4]{9}$ ($6$개, $b=-11$은 실근 없음)\n- $a = 6$ (짝수): $b = 2,\\ 5,\\ 9$일 때 각각 $\\pm\\sqrt[6]{2},\\ \\pm\\sqrt[6]{5},\\ \\pm\\sqrt[6]{9}$ ($6$개, 단 $\\sqrt[6]{9} = \\sqrt[3]{3}$)\n- $a = 7$ (홀수): $b = -11,\\ 2,\\ 5,\\ 9$일 때 각각 $-\\sqrt[7]{11},\\ \\sqrt[7]{2},\\ \\sqrt[7]{5},\\ \\sqrt[7]{9}$ ($4$개)\n\n\n모두 서로 다른 실수이므로 집합 $C$의 원소의 개수는 $6 + 6 + 4 = 16$개이다.\n- ㄱ. $\\sqrt[6]{-11}$은 실수가 아니므로 $C$의 원소가 아니다. (거짓)\n- ㄴ. 원소의 개수는 $16$개이다. (참)\n- ㄷ. 양수 원소 중 밑이 가장 큰 $9$에 대해 $9^{\\frac{1}{4}} > 9^{\\frac{1}{6}} > 9^{\\frac{1}{7}}$이고 $\\sqrt[4]{9} = \\sqrt{3} > 5^{\\frac{1}{4}}$이므로 최댓값은 $\\sqrt[4]{9}$이다. (참)\n\n\n따라서 옳은 것은 ㄴ, ㄷ이므로 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "실수 거듭제곱근의 존재성과 중복 여부, 대소 비교를 결합한 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$a$의 홀짝성별로 실근을 나열해 개수와 최댓값을 판별하는 풀이이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실수 거듭제곱근의 개수, 중복 원소($\\sqrt[6]{9}$ 등) 확인, 지수 대소 비교를 모두 챙겨야 하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "$a \\in \\{4, 6, 7\\}$의 홀짝성에 따른 실수 거듭제곱근을 모두 구해 중복 여부를 확인하고 대소를 비교한다.",
    "decisiveStep": "실수 원소 $16$개가 모두 다름을 확인하고 $\\sqrt[4]{9}$가 최댓값임을 비교하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "거듭제곱근",
      "l4": "실수인 거듭제곱근의 집합"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "거듭제곱근 집합 원소 판별 고난도 문항으로 별도 PT/TPL 키가 매핑되어 있지 않음"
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
            "quote": "C = \\{x \\mid x^a = b, a \\in A, b \\in B, x\\text{는 실수}\\}"
          }
        ],
        "goal": [
          {
            "term": "성질",
            "src": "stem",
            "quote": "옳은 것만을 있는 대로 모두 고른 것은?"
          }
        ],
        "method": [
          {
            "term": "거듭제곱근",
            "src": "solution",
            "quote": "6 + 6 + 4 = 16"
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
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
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
    "content": "$\\pi < \\theta < \\dfrac{3}{2}\\pi$이고 $\\tan\\theta + \\dfrac{1}{\\tan\\theta} = 5$일 때, $\\sin^3\\theta + \\cos^3\\theta$의 값은?",
    "choices": [
      "$-\\dfrac{4\\sqrt{35}}{25}$",
      "$\\dfrac{4\\sqrt{35}}{25}$",
      "$-\\dfrac{3\\sqrt{35}}{25}$",
      "$\\dfrac{3\\sqrt{35}}{25}$",
      "$-\\dfrac{2\\sqrt{35}}{25}$"
    ],
    "answer": "①",
    "solution": "$\\tan\\theta + \\dfrac{1}{\\tan\\theta} = \\dfrac{\\sin\\theta}{\\cos\\theta} + \\dfrac{\\cos\\theta}{\\sin\\theta} = \\dfrac{\\sin^2\\theta + \\cos^2\\theta}{\\sin\\theta\\cos\\theta} = \\dfrac{1}{\\sin\\theta\\cos\\theta} = 5$이므로\n$$\\sin\\theta\\cos\\theta = \\frac{1}{5}$$\n$\\pi < \\theta < \\dfrac{3}{2}\\pi$에서 $\\sin\\theta < 0$, $\\cos\\theta < 0$이므로 $\\sin\\theta + \\cos\\theta < 0$이다.\n$$(\\sin\\theta + \\cos\\theta)^2 = 1 + 2\\sin\\theta\\cos\\theta = 1 + \\frac{2}{5} = \\frac{7}{5} \\implies \\sin\\theta + \\cos\\theta = -\\sqrt{\\frac{7}{5}} = -\\frac{\\sqrt{35}}{5}$$\n따라서 구하는 값은\n$$\\begin{aligned}\n\\sin^3\\theta + \\cos^3\\theta &= (\\sin\\theta + \\cos\\theta)(1 - \\sin\\theta\\cos\\theta) \\\\\n&= -\\frac{\\sqrt{35}}{5} \\left(1 - \\frac{1}{5}\\right) = -\\frac{4\\sqrt{35}}{25}\n\\end{aligned}$$\n이므로 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "탄젠트 역수의 합에서 사인·코사인의 곱과 합을 구하는 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$\\sin\\theta\\cos\\theta = \\frac{1}{5}$과 제3사분면 부호를 이용해 세제곱 합을 구하는 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "탄젠트 관계식을 곱으로 전환하고 사분면 부호를 반영해 세제곱 합을 계산해야 하는 중상급 문항이다.",
    "level": "상",
    "primaryMethod": "$\\tan\\theta + \\frac{1}{\\tan\\theta} = \\frac{1}{\\sin\\theta\\cos\\theta}$를 이용해 $\\sin\\theta+\\cos\\theta$의 부호·값을 구한 뒤 세제곱 합 공식에 대입한다.",
    "decisiveStep": "$\\sin\\theta\\cos\\theta = \\frac{1}{5}$과 제$3$사분면 부호로 $\\sin\\theta + \\cos\\theta = -\\frac{\\sqrt{35}}{5}$를 얻는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수 사이의 관계",
      "l4": "삼각함수의 합과 곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "탄젠트 역수합과 세제곱합 문항으로 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "계산형",
      "slots": {
        "given": [
          {
            "term": "삼각함수",
            "src": "stem",
            "quote": "\\tan\\theta + \\dfrac{1}{\\tan\\theta} = 5"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "\\sin^3\\theta + \\cos^3\\theta의 값은?"
          }
        ],
        "method": [
          {
            "term": "삼각함수",
            "src": "solution",
            "quote": "\\sin\\theta\\cos\\theta = \\frac{1}{5}"
          }
        ],
        "condition": [
          {
            "term": "사분면",
            "src": "stem",
            "quote": "\\pi < \\theta < \\dfrac{3}{2}\\pi"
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
    "score": 4.7,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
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
    "content": "다음 그림과 같은 정육면체 $\\text{ABCD-EFGH}$의 부피가 $2^{10}$일 때, 삼각형 $\\text{AFC}$의 넓이가 $\\sqrt{3} \\times 2^{\\frac{p}{q}}$이다. 이때 서로소인 두 자연수 $p,\\ q$에 대하여 $10p + q$의 값은?\n\n\n[그림]",
    "choices": [
      "$153$",
      "$173$",
      "$183$",
      "$193$",
      "$203$"
    ],
    "answer": "②",
    "solution": "정육면체의 한 모서리의 길이를 $s$라 하면 부피가 $s^3 = 2^{10}$이므로 $s = 2^{\\frac{10}{3}}$이다.\n삼각형 $\\text{AFC}$의 세 변 $\\text{AF},\\ \\text{FC},\\ \\text{CA}$는 모두 정사각형의 대각선이므로 길이가 $s\\sqrt{2}$인 정삼각형이다.\n따라서 삼각형 $\\text{AFC}$의 넓이는\n$$\\begin{aligned}\n\\frac{\\sqrt{3}}{4}(s\\sqrt{2})^2 &= \\frac{\\sqrt{3}}{2}s^2 \\\\\n&= \\sqrt{3} \\times 2^{-1} \\times \\left(2^{\\frac{10}{3}}\\right)^2 \\\\\n&= \\sqrt{3} \\times 2^{\\frac{17}{3}}\n\\end{aligned}$$\n이므로 $p = 17$, $q = 3$이고, $10p + q = 170 + 3 = 173$이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "CUBE_3D_FACE_DIAGONAL_TRIANGLE",
      "spec": "정육면체 ABCD-EFGH의 겨냥도를 그리고 꼭짓점 A, F, C를 연결한 삼각형 AFC의 변을 실선으로 강조하여 모든 꼭짓점 라벨 A~H를 표시한다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "정삼각형 넓이 공식에 한 변의 길이 $s\\sqrt{2}$를 대입해 지수법칙으로 정리하는 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "입체도형의 단면이 정삼각형임을 파악하고 유리수 지수로 넓이를 정리해야 하는 중상급 문항이다.",
    "level": "상",
    "primaryMethod": "부피 $s^3 = 2^{10}$에서 $s = 2^{\\frac{10}{3}}$을 구하고 정삼각형 $\\text{AFC}$의 넓이 $\\frac{\\sqrt{3}}{2}s^2$을 지수법칙으로 계산한다.",
    "decisiveStep": "$\\frac{\\sqrt{3}}{4}(s\\sqrt{2})^2 = \\sqrt{3} \\times 2^{\\frac{17}{3}}$을 얻어 $p=17, q=3$을 결정하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수의 확장",
      "l4": "유리수 지수의 도형 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "정육면체 부피·대각선 단면 넓이와 유리수 지수 융합 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "계산형",
      "slots": {
        "given": [
          {
            "term": "지수",
            "src": "stem",
            "quote": "부피가 2^{10}"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "10p + q의 값은?"
          }
        ],
        "method": [
          {
            "term": "넓이",
            "src": "solution",
            "quote": "\\frac{\\sqrt{3}}{2}s^2 = \\sqrt{3} \\times 2^{\\frac{17}{3}}"
          }
        ],
        "condition": []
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
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": "H15-M1-03-EXPONENTIAL_FUNCTION_GRAPH",
    "conceptClusterKey": "H15-M1-03-EXPONENTIAL_FUNCTION_GRAPH",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPONENTIAL_FUNCTION_GRAPH",
      "H15-M1-03-EXPONENTIAL_FUNCTION_GRAPH"
    ],
    "content": "$-7 \\le x \\le 7$에서 정의된 함수 $f$가 다음 <조건>을 만족시킨다.\n\n\n<조건>\n(가) $f(x) = \\begin{cases} -x + 1 & (0 \\le x \\le 1) \\\\ -|x - 3| + 2 & (1 < x < 5) \\\\ 2x - 10 & (5 \\le x \\le 7) \\end{cases}$\n(나) $-7 \\le x \\le 7$인 모든 실수 $x$에 대하여 $f(-x) = f(x)$\n\n\n두 함수 $y = f(x)$와 $y = 2^{-\\frac{3}{10}x}$의 그래프의 교점의 개수는?",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "④",
    "solution": "$f(-x) = f(x)$이므로 $y = f(x)$의 그래프는 $y$축에 대하여 대칭이고, 주요 꼭짓점은 $(-7,\\ 4)$, $(-5,\\ 0)$, $(-3,\\ 2)$, $(-1,\\ 0)$, $(0,\\ 1)$, $(1,\\ 0)$, $(3,\\ 2)$, $(5,\\ 0)$, $(7,\\ 4)$이다.\n$g(x) = 2^{-\\frac{3}{10}x}$의 주요 함숫값을 $f(x)$와 비교하면 다음과 같다.\n- $x = -7$: $g(-7) = 2^{2.1} > 4 = f(-7)$\n- $x = -3$: $g(-3) = 2^{0.9} < 2 = f(-3)$ (따라서 $(-7,\\ -5)$에서는 $g > f$이고 $(-5,\\ -3)$과 $(-3,\\ -1)$에서 각각 $1$개씩 교점 발생)\n- $x = 0$: $g(0) = 1 = f(0)$ (교점 $1$개)\n- $x > 0$: $g(1) = 2^{-0.3} > 0 = f(1)$, $g(3) = 2^{-0.9} < 2 = f(3)$, $g(5) = 2^{-1.5} > 0 = f(5)$, $g(7) = 2^{-2.1} < 4 = f(7)$이므로 $(1,\\ 3)$, $(3,\\ 5)$, $(5,\\ 7)$에서 각각 $1$개씩 총 $3$개의 교점이 발생한다.\n\n\n따라서 교점의 총개수는 $2 + 1 + 3 = 6$개이므로 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "우함수 조각선형 그래프와 지수함수의 교점 개수를 구하는 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "PIECEWISE_EVEN_GRAPH_EXP_INTERSECTIONS",
      "spec": "해설용으로 [-7, 7] 구간에 우함수 조각선형 y=f(x)의 꺾인선 그래프와 지수함수 y=2^(-3x/10)의 그래프를 함께 그리고, 6개의 교점 좌표를 점으로 표시한다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "꺾인 점마다 두 함수의 대소를 정밀하게 비교해 교점 개수를 세어야 하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "$y$-축 대칭인 $f(x)$의 꼭짓점 좌표 $(-7,4), (-3,2), (0,1), (3,2), (7,4)$와 지수함수의 함숫값 대소를 비교한다.",
    "decisiveStep": "$x=-7$에서 $2^{2.1} > 4$, $x=-3$에서 $2^{0.9} < 2$임을 비교해 음수 구간 교점 $2$개와 양수·원점 교점 $4$개를 합산하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 그래프",
      "l4": "지수함수와 대칭 그래프의 교점 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
      "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
      "why": "우함수 조각선형 그래프와 지수함수 그래프의 교점 개수를 판별하는 고난도 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "계산형",
      "slots": {
        "given": [
          {
            "term": "지수함수",
            "src": "stem",
            "quote": "y = 2^{-\\frac{3}{10}x}"
          }
        ],
        "goal": [
          {
            "term": "개수",
            "src": "stem",
            "quote": "교점의 개수는?"
          }
        ],
        "method": [
          {
            "term": "대칭성",
            "src": "solution",
            "quote": "f(-x) = f(x)"
          }
        ],
        "condition": [
          {
            "term": "교점",
            "src": "stem",
            "quote": "-7 \\le x \\le 7"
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
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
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
    "content": "다음 그림과 같이 함수 $y = 2\\log_2(x - 1)$의 그래프 위의 한 점 $\\text{A}$를 지나고 $x$축에 평행한 직선이 함수 $y = 2^{x - 4}$의 그래프와 만나는 점을 $\\text{B}$, 점 $\\text{B}$를 지나고 $y$축에 평행한 직선이 함수 $y = 2\\log_2(x - 1)$의 그래프와 만나는 점을 $\\text{D}$, 점 $\\text{D}$를 지나고 $x$축에 평행한 직선이 함수 $y = 2^{x - 4}$의 그래프와 만나는 점을 $\\text{C}$라 하자. $\\overline{\\text{AB}} = \\overline{\\text{BD}} = 2$일 때, 사각형 $\\text{ABDC}$의 넓이는?\n\n\n[그림]",
    "choices": [
      "$3$",
      "$\\dfrac{7}{2}$",
      "$\\dfrac{5}{2}$",
      "$2$",
      "$\\dfrac{3}{2}$"
    ],
    "answer": "①",
    "solution": "점 $\\text{A}$의 좌표를 $(t,\\ 2\\log_2(t - 1))$ ($t > 2$)라 하자. $\\overline{\\text{AB}} = 2$이고 직선 $\\text{AB}$가 $x$축에 평행하므로 점 $\\text{B}$의 좌표는 $(t + 2,\\ 2\\log_2(t - 1))$이다.\n점 $\\text{B}$가 곡선 $y = 2^{x - 4}$ 위의 점이므로\n$$2\\log_2(t - 1) = 2^{t - 2}$$\n이 방정식을 만족시키는 $t$는 $t = 3$이다($2\\log_2 2 = 2 = 2^{3-2}$, 좌변은 증가·오목, 우변은 증가·볼록이므로 $t=3$에서 $\\text{A}(3,\\ 2)$, $\\text{B}(5,\\ 2)$).\n점 $\\text{D}$는 $x$좌표가 $5$이고 $y = 2\\log_2(x - 1)$ 위의 점이므로 $\\text{D}(5,\\ 2\\log_2 4) = (5,\\ 4)$이다. (실제로 $\\overline{\\text{BD}} = 4 - 2 = 2$)\n점 $\\text{C}$는 $y$좌표가 $4$이고 $y = 2^{x - 4}$ 위의 점이므로 $2^{x - 4} = 4 \\implies x = 6$, 즉 $\\text{C}(6,\\ 4)$이다.\n따라서 사각형 $\\text{ABDC}$는 윗변 $\\overline{\\text{DC}} = 6 - 5 = 1$, 아랫변 $\\overline{\\text{AB}} = 2$, 높이 $\\overline{\\text{BD}} = 2$인 사다리꼴이므로 넓이는\n$$\\frac{1}{2}(1 + 2) \\times 2 = 3$$\n이므로 정답은 ①이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "EXP_LOG_STAIRCASE_QUADRILATERAL",
      "spec": "좌표평면 위에 y=2log_2(x-1)과 y=2^(x-4)의 그래프를 그리고, A(3,2), B(5,2), D(5,4), C(6,4)를 잇는 수평·수직 계단 선분 AB, BD, DC 및 사각형 ABDC를 표시한다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "좌표 대입으로 사다리꼴의 네 꼭짓점 좌표를 직접 구해 넓이를 계산하는 풀이이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "초월방정식 $2\\log_2(t-1)=2^{t-2}$의 해를 정수 대입으로 찾고 네 꼭짓점 좌표를 연결해 사다리꼴 넓이를 구해야 하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "점 $\\text{A}$의 좌표를 $(t, 2\\log_2(t-1))$로 두고 $\\overline{\\text{AB}}=2$ 조건으로 $t=3$을 구한 뒤 사다리꼴 $\\text{ABDC}$의 네 꼭짓점을 결정한다.",
    "decisiveStep": "$2\\log_2(t-1) = 2^{t-2}$에서 $t=3$을 찾아 $\\text{A}(3,2), \\text{B}(5,2), \\text{D}(5,4), \\text{C}(6,4)$를 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 그래프",
      "l4": "지수함수와 로그함수의 그래프와 도형의 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
      "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
      "why": "지수·로그함수 사이의 수직·수평 이동 사각형 넓이를 구하는 고난도 문항"
    },
    "crossConceptKeys": [
      "H15-M1-03-EXPONENTIAL_FUNCTION_GRAPH"
    ],
    "conditionKeys": [],
    "integrationPattern": "CONCEPT_MIX",
    "item4slot": {
      "format": "계산형",
      "slots": {
        "given": [
          {
            "term": "로그함수",
            "src": "stem",
            "quote": "y = 2\\log_2(x - 1)"
          },
          {
            "term": "지수함수",
            "src": "stem",
            "quote": "y = 2^{x - 4}"
          }
        ],
        "goal": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "사각형 \\text{ABDC}의 넓이는?"
          }
        ],
        "method": [
          {
            "term": "교점",
            "src": "solution",
            "quote": "\\text{A}(3, 2), \\text{B}(5, 2), \\text{D}(5, 4), \\text{C}(6, 4)"
          }
        ],
        "condition": [
          {
            "term": "거리",
            "src": "stem",
            "quote": "\\overline{\\text{AB}} = \\overline{\\text{BD}} = 2"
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
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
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
    "content": "세 곡선 $y = 6^{x - 1}$, $y = \\log_6(x - 1)$, $y = \\log_{\\frac{1}{4}}(x - 2)$와 $x$축, $y$축으로 둘러싸인 영역의 내부 또는 그 경계에 포함되고 $x$좌표와 $y$좌표가 모두 정수인 점의 개수는?",
    "choices": [
      "$8$개",
      "$9$개",
      "$10$개",
      "$11$개",
      "$12$개"
    ],
    "answer": "③",
    "solution": "영역의 경계를 이루는 세 곡선에서 정수 $x$별로 $y \\ge 0$인 정수 $y$의 범위를 조사하면 다음과 같다.\n- $x = 0$: $0 \\le y \\le 6^{-1} = \\frac{1}{6} \\implies y = 0$ ($1$개: $(0,\\ 0)$)\n- $x = 1$: $0 \\le y \\le 6^0 = 1 \\implies y = 0,\\ 1$ ($2$개: $(1,\\ 0),\\ (1,\\ 1)$)\n- $x = 2$: $y \\ge \\log_6 1 = 0$이고 $x=2$에서 $y = \\log_{\\frac{1}{4}}(x-2)$는 점근선이므로 $y \\le 6^1 = 6 \\implies y = 0,\\ 1,\\ 2,\\ 3,\\ 4,\\ 5,\\ 6$? 아니, $x > 2$에서 $\\log_{\\frac{1}{4}}(x-2)$는 $(3,\\ 0)$을 지나고 $x \\to 2^+$일 때 $+\\infty$이므로 $x=2$에서는 $0 \\le y \\le 6$ ($7$개: $(2,\\ 0)\\sim(2,\\ 6)$)\n- $x = 3$: $\\log_6 2 \\approx 0.38 < 1$, $\\log_{\\frac{1}{4}} 1 = 0$이므로 조건을 만족하는 정수 $y$가 없다.\n\n\n따라서 구하는 격자점은 총 $1 + 2 + 7 = 10$개이므로 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "세 지수·로그곡선과 좌표축으로 둘러싸인 영역의 격자점 개수를 구하는 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$x=0, 1, 2, 3$별로 경계 곡선의 함숫값 범위를 계산해 정수 점을 세는 풀이이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점근선 $x=2$와 감소 로그함수의 $x$절편 $(3,0)$을 정확히 해석해 열별 격자점을 세어야 하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "각 정수 $x = 0, 1, 2, 3$에 대해 세 곡선과 $x$축 사이의 $y$ 범위를 계산해 격자점을 직접 센다.",
    "decisiveStep": "$x=2$에서 $0 \\le y \\le 6$으로 $7$개, $x=3$에서는 $\\log_{\\frac{1}{4}}1 = 0 < \\log_6 2$로 $0$개임을 확인하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 그래프",
      "l4": "지수·로그함수 영역의 격자점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
      "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT",
      "why": "지수·로그곡선으로 둘러싸인 영역의 격자점 개수를 세는 고난도 문항"
    },
    "crossConceptKeys": [
      "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "CONCEPT_MIX",
    "item4slot": {
      "format": "계산형",
      "slots": {
        "given": [
          {
            "term": "지수함수",
            "src": "stem",
            "quote": "y = 6^{x - 1}"
          },
          {
            "term": "로그함수",
            "src": "stem",
            "quote": "y = \\log_6(x - 1)"
          }
        ],
        "goal": [
          {
            "term": "개수",
            "src": "stem",
            "quote": "정수인 점의 개수는?"
          }
        ],
        "method": [
          {
            "term": "개수",
            "src": "solution",
            "quote": "1 + 2 + 7 = 10"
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
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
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
    "content": "서답형 1. 다음 부등식을 푸시오.\n\n\n$$(x + 4)^{x^2 - 12} < (x + 4)^{-x^2 + 2x} \\quad (\\text{단, } x > -4)$$",
    "choices": [],
    "answer": "$-4 < x < -3$ 또는 $-2 < x < 3$",
    "solution": "밑 $x + 4$ ($x > -4$)의 값의 범위에 따라 경우를 나누어 푼다.\n(i) $-4 < x < -3$일 때: $0 < x + 4 < 1$이므로 부등호 방향이 반대로 바뀌어\n$$x^2 - 12 > -x^2 + 2x \\implies 2x^2 - 2x - 12 > 0 \\implies 2(x - 3)(x + 2) > 0$$\n따라서 $x < -2$ 또는 $x > 3$이고, 범위 $-4 < x < -3$과의 공통 부분은 $-4 < x < -3$이다.\n(ii) $x = -3$일 때: $1^{-3} < 1^{-15}$, 즉 $1 < 1$이 되어 성립하지 않는다.\n(iii) $x > -3$일 때: $x + 4 > 1$이므로 부등호 방향이 그대로 유지되어\n$$x^2 - 12 < -x^2 + 2x \\implies 2(x - 3)(x + 2) < 0 \\implies -2 < x < 3$$\n이는 $x > -3$을 모두 만족시킨다.\n\n\n따라서 구하는 해는 $-4 < x < -3$ 또는 $-2 < x < 3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "밑에 미지수가 있는 지수부등식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "밑이 $1$보다 큰 경우와 $0$과 $1$ 사이인 경우로 나누어 푸는 수식 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑의 범위를 $1$ 기준으로 $3$가지로 분류해 이차부등식을 풀어야 하는 중급 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "밑 $x+4$의 범위를 $0 < x+4 < 1$, $x+4 = 1$, $x+4 > 1$로 나누어 지수부등식을 푼다.",
    "decisiveStep": "$-4 < x < -3$에서 부등호 방향이 반전되어 해가 없고, $x > -3$에서 $-3 < x < 3$을 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수부등식",
      "l4": "밑에도 미지수가 있는 지수부등식"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "밑에 미지수가 있는 지수부등식 서술형 문항으로 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "계산형",
      "slots": {
        "given": [
          {
            "term": "지수부등식",
            "src": "stem",
            "quote": "(x + 4)^{x^2 - 12} < (x + 4)^{-x^2 + 2x}"
          }
        ],
        "goal": [
          {
            "term": "부등식",
            "src": "stem",
            "quote": "부등식을 푸시오."
          }
        ],
        "method": [
          {
            "term": "이차방정식",
            "src": "solution",
            "quote": "2x^2 - 2x - 12 < 0"
          }
        ],
        "condition": [
          {
            "term": "밑",
            "src": "stem",
            "quote": "x > -4"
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
    "score": 6,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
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
    "content": "서답형 2. $-10 \\le x \\le 10$에서 다음 부등식\n\n\n$$\\log_{x - 4}(2x^2 - 19x + 44) > 2$$\n\n\n을 만족시키는 정수 $x$의 개수를 풀이 과정과 함께 서술하시오.",
    "choices": [],
    "answer": "$3$",
    "solution": "밑 조건과 진수 조건을 먼저 구하면 다음과 같다.\n- 밑 조건: $x - 4 > 0$이고 $x - 4 \\neq 1$이므로 $x > 4$, $x \\neq 5$\n- 진수 조건: $2x^2 - 19x + 44 = (2x - 11)(x - 4) > 0$이므로 $x < 4$ 또는 $x > \\dfrac{11}{2}$\n\n\n따라서 공통 조건은 $x > \\dfrac{11}{2}$이다.\n$x > \\dfrac{11}{2}$이면 밑 $x - 4 > \\dfrac{3}{2} > 1$이므로 부등호 방향이 유지된다.\n$$\\begin{aligned}\n2x^2 - 19x + 44 &> (x - 4)^2 \\\\\n2x^2 - 19x + 44 &> x^2 - 8x + 16 \\\\\nx^2 - 11x + 28 &> 0 \\\\\n(x - 4)(x - 7) &> 0 \\implies x < 4 \\text{ 또는 } x > 7\n\\end{aligned}$$\n공통 범위 $x > \\dfrac{11}{2}$와 $-10 \\le x \\le 10$을 결합하면 $7 < x \\le 10$이다.\n따라서 이를 만족시키는 정수 $x$는 $8,\\ 9,\\ 10$의 $3$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "밑에 미지수가 있는 로그부등식의 정수해 개수를 구하는 서술형 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "밑·진수 조건으로 $x > \\frac{11}{2}$을 구한 뒤 이차부등식을 푸는 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑 조건, 진수 조건, 이차부등식을 모두 연립해 정수해 개수를 구하는 중상급 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "밑·진수 조건으로 $x > \\frac{11}{2}$를 먼저 확정하고 밑이 $1$보다 큼을 확인해 $2x^2-19x+44 > (x-4)^2$를 푼다.",
    "decisiveStep": "$x > \\frac{11}{2}$과 $(x-4)(x-7)>0$, $-10 \\le x \\le 10$을 연립해 $8, 9, 10$의 $3$개를 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그부등식",
      "l4": "밑에도 미지수가 있는 로그부등식"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "밑에 미지수가 있는 로그부등식 서술형 문항으로 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "계산형",
      "slots": {
        "given": [
          {
            "term": "로그부등식",
            "src": "stem",
            "quote": "\\log_{x - 4}(2x^2 - 19x + 44) > 2"
          }
        ],
        "goal": [
          {
            "term": "개수",
            "src": "stem",
            "quote": "정수 $x$의 개수를"
          }
        ],
        "method": [
          {
            "term": "이차방정식",
            "src": "solution",
            "quote": "(x - 4)(x - 7) > 0"
          }
        ],
        "condition": [
          {
            "term": "부등식",
            "src": "stem",
            "quote": "-10 \\le x \\le 10"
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
    "questionType": "서술형",
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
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
    "content": "서답형 3. 방사성 물질을 보관하는 곳에는 외부로 방사선 입자가 누출되는 것을 방지하기 위하여 특수 보호막을 설치한다. 어떤 방사선 입자의 $15\\%$를 막아주는 보호막을 $10$장 설치하였을 때, $10$장째 보호막을 통과한 방사선 입자의 양은 처음 양의 약 몇 $\\%$인지 풀이 과정과 함께 서술하시오. (단, $\\log 2 = 0.3010$, $\\log 17 = 1.2304$, $\\log 1.97 = 0.2940$으로 계산한다.)",
    "choices": [],
    "answer": "약 $19.7\\%$",
    "solution": "보호막을 $1$장 통과할 때마다 입자의 $85\\%$가 통과하므로 $10$장째 보호막을 통과한 입자의 양의 비율을 $k$라 하면\n$$k = (0.85)^{10}$$\n양변에 상용로그를 취하면\n$$\\begin{aligned}\n\\log k &= 10\\log 0.85 = 10\\log\\frac{17}{20} \\\\\n&= 10(\\log 17 - 1 - \\log 2) \\\\\n&= 10(1.2304 - 1 - 0.3010) \\\\\n&= 10(-0.0706) = -0.7060 = -1 + 0.2940\n\\end{aligned}$$\n$\\log 1.97 = 0.2940$이므로 $\\log k = \\log(1.97 \\times 10^{-1}) = \\log 0.197$이다.\n따라서 $k = 0.197$이므로 처음 양의 약 $19.7\\%$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "상용로그표를 이용한 실생활 감쇠율 계산 서술형 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "상용로그 값을 대입해 $-1 + 0.2940$으로 소수 부분을 맞추는 수식 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음의 상용로그를 $-1 + \\text{양의 소수}$ 꼴로 바꾸어 백분율로 환산하는 표준 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$(0.85)^{10}$에 상용로그를 취해 $\\log 17, \\log 2$로 계산한 뒤 정수 부분 $-1$과 소수 부분 $0.2940$으로 환산한다.",
    "decisiveStep": "$10(1.2304 - 1 - 0.3010) = -1 + 0.2940 = \\log 0.197$을 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "상용로그",
      "l4": "상용로그의 실생활 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "상용로그 감쇠율 계산 서술형 문항으로 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "계산형",
      "slots": {
        "given": [
          {
            "term": "로그",
            "src": "stem",
            "quote": "\\log 2 = 0.3010, \\log 17 = 1.2304"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "처음 양의 약 몇 \\%인지"
          }
        ],
        "method": [
          {
            "term": "로그",
            "src": "solution",
            "quote": "10\\log 0.85 = -1 + 0.2940"
          }
        ],
        "condition": []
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
    "questionType": "서술형",
    "score": 6,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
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
    "content": "서답형 4. 두 함수 $y = \\left(\\dfrac{6}{5}\\right)^{x + 1} + 2$, $y = \\left(\\dfrac{6}{5}\\right)^{x - 2} - 1$의 그래프가 기울기가 $-1$인 직선과 만나는 점을 각각 $\\text{A},\\ \\text{B}$라 하자. 이때 두 점 $\\text{A},\\ \\text{B}$의 중점이 $\\left(\\dfrac{5}{2},\\ a\\right)$이고 원점 $\\text{O}$에 대하여 삼각형 $\\text{OAB}$의 넓이를 $S$라 할 때, $\\dfrac{2S}{a}$의 값을 구하시오.",
    "choices": [],
    "answer": "$\\dfrac{666}{97}$",
    "solution": "함수 $y = \\left(\\dfrac{6}{5}\\right)^{x - 2} - 1$의 그래프는 함수 $y = \\left(\\dfrac{6}{5}\\right)^{x + 1} + 2$의 그래프를 $x$축의 방향으로 $3$만큼, $y$축의 방향으로 $-3$만큼 평행이동한 것이다.\n이 평행이동의 방향벡터 $(3,\\ -3)$이 기울기 $-1$인 직선 $\\text{AB}$와 평행하므로, 점 $\\text{B}$는 점 $\\text{A}$를 $x$축으로 $3$, $y$축으로 $-3$만큼 이동한 점이다. 즉,\n$$\\overline{\\text{AB}} = \\sqrt{3^2 + (-3)^2} = 3\\sqrt{2}$$\n또한 $\\text{A},\\ \\text{B}$의 중점 $\\text{M}\\left(\\dfrac{5}{2},\\ a\\right)$는 점 $\\text{A}$를 $x$축으로 $\\dfrac{3}{2}$, $y$축으로 $-\\dfrac{3}{2}$만큼 이동한 점이므로 $\\text{A}\\left(1,\\ a + \\dfrac{3}{2}\\right)$이다.\n점 $\\text{A}$가 $y = \\left(\\dfrac{6}{5}\\right)^{x + 1} + 2$ 위의 점이므로\n$$a + \\frac{3}{2} = \\left(\\frac{6}{5}\\right)^2 + 2 = \\frac{36}{25} + 2 = \\frac{86}{25} \\implies a = \\frac{86}{25} - \\frac{3}{2} = \\frac{97}{50}$$\n직선 $\\text{AB}$의 방정식은 $y - a = -\\left(x - \\dfrac{5}{2}\\right)$, 즉 $x + y - \\left(a + \\dfrac{5}{2}\\right) = 0$이므로 원점 $\\text{O}$에서 직선 $\\text{AB}$까지의 거리 $h$는\n$$h = \\frac{a + \\frac{5}{2}}{\\sqrt{2}}$$\n따라서 $2S = \\overline{\\text{AB}} \\cdot h = 3\\sqrt{2} \\cdot \\dfrac{a + \\frac{5}{2}}{\\sqrt{2}} = 3\\left(\\dfrac{97}{50} + \\dfrac{125}{50}\\right) = 3 \\cdot \\dfrac{222}{50} = \\dfrac{333}{25}$이므로\n$$\\frac{2S}{a} = \\frac{\\frac{333}{25}}{\\frac{97}{50}} = \\frac{666}{97}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "평행이동된 두 지수함수와 기울기 -1인 직선의 교점 넓이 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "평행이동 벡터 $(3,-3)$과 기울기 $-1$의 일치를 이용해 $\\overline{\\text{AB}}$와 중점 좌표를 구하는 풀이이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동 방향과 직선의 기울기가 일치하는 기하적 성질을 포착해 $\\text{A}$ 좌표를 역산해야 하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "두 지수함수의 평행이동 벡터 $(3, -3)$이 직선 $\\text{AB}$와 평행함을 이용해 $\\overline{\\text{AB}}=3\\sqrt{2}$와 $\\text{A}$의 $x$좌표 $1$을 구한다.",
    "decisiveStep": "중점 $\\left(\\frac{5}{2}, a\\right)$에서 역추적해 $\\text{A}\\left(1, a+\\frac{3}{2}\\right)$을 얻고 $a=\\frac{97}{50}$을 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 그래프",
      "l4": "평행이동된 지수함수와 직선"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
      "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
      "why": "평행이동된 지수함수와 기울기 -1 직선의 교점 삼각형 넓이 고난도 서술형 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "계산형",
      "slots": {
        "given": [
          {
            "term": "지수함수",
            "src": "stem",
            "quote": "y = \\left(\\dfrac{6}{5}\\right)^{x + 1} + 2, y = \\left(\\dfrac{6}{5}\\right)^{x - 2} - 1"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "\\dfrac{2S}{a}의 값을 구하시오."
          }
        ],
        "method": [
          {
            "term": "넓이",
            "src": "solution",
            "quote": "2S = \\overline{\\text{AB}} \\cdot h"
          }
        ],
        "condition": [
          {
            "term": "거리",
            "src": "solution",
            "quote": "\\overline{\\text{AB}} = 3\\sqrt{2}"
          }
        ]
      },
      "steps": []
    },
    "hold": ""
  }
];
