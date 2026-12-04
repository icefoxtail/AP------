/* 24_순천고_1학기_중간_고2_수학I_유사2 */
window.examTitle = "24_순천고_1학기_중간_고2_수학I_유사2";
window.examDisplayTitle = "24_순천고_1학기_중간_고2_수학I_유사2";
window.examMeta = {
  "stem": "24_순천고_1학기_중간_고2_수학I_유사2",
  "sourceArchiveFile": "original/high/h2/1mid/24_순천고_1학기_중간_고2_수학I.js",
  "examFolder": "1mid",
  "grade": "고2",
  "subject": "수학I",
  "curriculum": "2015",
  "questionCount": 24,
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
    "score": 3.4,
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
    "content": "다음 중 옳지 않은 것은?",
    "choices": [
      "$2^3 \\times 8^{\\frac{2}{3}} = 32$",
      "$\\sqrt[3]{(-4)^3} + \\sqrt[4]{(-4)^4} = -8$",
      "$\\left(\\sqrt{3}^{1 + \\sqrt{3}}\\right)^{1 - \\sqrt{3}} = \\dfrac{1}{3}$",
      "$\\sqrt{\\sqrt[3]{64}} = 2$",
      "$(9^{\\frac{1}{4}})^6 = 27$"
    ],
    "answer": "②",
    "solution": "각 선지를 계산하면 다음과 같다.\n\n\n* ① $2^3 \\times 8^{\\frac{2}{3}} = 2^3 \\times 2^2 = 2^5 = 32$ (참)\n* ② $\\sqrt[3]{(-4)^3} = -4$, $\\sqrt[4]{(-4)^4} = |-4| = 4$이므로 $\\sqrt[3]{(-4)^3} + \\sqrt[4]{(-4)^4} = -4 + 4 = 0 \\neq -8$ (거짓)\n* ③ $\\left(3^{\\frac{1 + \\sqrt{3}}{2}}\\right)^{1 - \\sqrt{3}} = 3^{\\frac{1 - 3}{2}} = 3^{-1} = \\dfrac{1}{3}$ (참)\n* ④ $\\sqrt{\\sqrt[3]{64}} = \\sqrt[6]{2^6} = 2$ (참)\n* ⑤ $\\left(3^{\\frac{2}{4}}\\right)^6 = 3^3 = 27$ (참) 따라서 옳지 않은 것은 ②이다.",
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
    "difficultyReason": "짝수 제곱근의 절댓값 처리($\\sqrt[4]{(-4)^4}=4$)와 지수법칙을 함께 확인하는 판별 문항이다.",
    "level": "하",
    "primaryMethod": "거듭제곱근의 부호 규칙과 지수법칙으로 5개 등식의 참·거짓을 각각 계산해 판별한다.",
    "decisiveStep": "$\\sqrt[4]{(-4)^4}=|-4|=4$이므로 합이 $0$이 되어 $-8$이라 적힌 ②가 거짓임을 확인한다.",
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
            "quote": "\\sqrt[4]{(-4)^4}=4"
          }
        ],
        "given": [
          {
            "term": "거듭제곱근",
            "src": "stem",
            "quote": "\\sqrt[3]{(-4)^3}+\\sqrt[4]{(-4)^4}"
          },
          {
            "term": "지수",
            "src": "stem",
            "quote": "2^3\\times 8^{2/3}"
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
    "content": "$a^{2x} = 7$일 때, $\\dfrac{a^{3x} - a^{-3x}}{a^x - a^{-x}}$의 값은? (단, $a > 0$)",
    "choices": [
      "$7$",
      "$\\dfrac{50}{7}$",
      "$\\dfrac{57}{7}$",
      "$8$",
      "$\\dfrac{58}{7}$"
    ],
    "answer": "③",
    "solution": "곱셈 공식 $A^3 - B^3 = (A - B)(A^2 + AB + B^2)$을 이용하면 $$\\frac{a^{3x} - a^{-3x}}{a^x - a^{-x}} = a^{2x} + 1 + a^{-2x}$$ $a^{2x} = 7$이므로 $a^{-2x} = \\dfrac{1}{7}$이다. 따라서 구하는 값은 $$7 + 1 + \\frac{1}{7} = 8 + \\frac{1}{7} = \\frac{57}{7}$$ 따라서 정답은 ③이다.",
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
    "difficultyReason": "지수 분수식을 세제곱 차 공식으로 약분해 주어진 $a^{2x}$ 값을 대입하는 2단계 문항이다.",
    "level": "하",
    "primaryMethod": "세제곱 차 인수분해 공식으로 식을 $a^{2x}+1+a^{-2x}$로 약분한 뒤 $a^{2x}=7$을 대입한다.",
    "decisiveStep": "$7+1+\\frac{1}{7}=\\frac{57}{7}$을 계산한다.",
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
            "quote": "값은?"
          }
        ],
        "method": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "a^{2x}+1+a^{-2x}"
          }
        ],
        "given": [
          {
            "term": "지수",
            "src": "stem",
            "quote": "a^{2x}=7, \\frac{a^{3x}-a^{-3x}}{a^x-a^{-x}}"
          }
        ],
        "condition": [
          {
            "term": "양수",
            "src": "stem",
            "quote": "a>0"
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
    "score": 3.4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "수학I",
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
      "$-900^\\circ$",
      "$510^\\circ$",
      "$-210^\\circ$",
      "$1230^\\circ$"
    ],
    "answer": "②",
    "solution": "각 각을 $360^\\circ \\times n + \\theta$ ($0^\\circ \\le \\theta < 360^\\circ$) 꼴로 나타내면:\n\n\n* ① $150^\\circ$\n* ② $-900^\\circ = 360^\\circ \\times (-3) + 180^\\circ$\n* ③ $510^\\circ = 360^\\circ \\times 1 + 150^\\circ$\n* ④ $-210^\\circ = 360^\\circ \\times (-1) + 150^\\circ$\n* ⑤ $1230^\\circ = 360^\\circ \\times 3 + 150^\\circ$ 따라서 동경의 위치가 다른 것은 ②이다.",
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
    "difficultyReason": "일반각의 $360^\\circ$ 배수 제거를 통해 같은 동경 여부를 판별하는 1단계 문항이다.",
    "level": "하",
    "primaryMethod": "다섯 각을 $360^\\circ n+\\theta$($0^\\circ\\le\\theta<360^\\circ$) 꼴로 고쳐 주각 $\\theta$를 비교한다.",
    "decisiveStep": "$-900^\\circ=360^\\circ(-3)+180^\\circ$만 주각이 $180^\\circ$이고 나머지는 모두 $150^\\circ$임을 확인한다.",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "일반각과 호도법",
      "l4": "일반각"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-029은 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "판별형",
      "slots": {
        "goal": [
          {
            "term": "일반각",
            "src": "stem",
            "quote": "동경의 위치가 나머지 넷과 다른 것은?"
          }
        ],
        "method": [
          {
            "term": "일반각",
            "src": "solution",
            "quote": "-900^\\circ=360^\\circ(-3)+180^\\circ"
          }
        ],
        "given": [
          {
            "term": "일반각",
            "src": "stem",
            "quote": "150^\\circ, -900^\\circ, 510^\\circ, -210^\\circ, 1230^\\circ"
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
    "content": "$\\dfrac{3}{2}\\pi < \\theta < 2\\pi$에서 $\\cos\\theta = \\dfrac{8}{17}$일 때, $\\tan\\theta$의 값은?",
    "choices": [
      "$-\\dfrac{15}{8}$",
      "$-\\dfrac{15}{17}$",
      "$-\\dfrac{8}{15}$",
      "$\\dfrac{15}{8}$",
      "$\\dfrac{8}{15}$"
    ],
    "answer": "①",
    "solution": "$\\dfrac{3}{2}\\pi < \\theta < 2\\pi$는 제$4$사분면이므로 $\\sin\\theta < 0$, $\\tan\\theta < 0$이다. $\\sin^2\\theta + \\cos^2\\theta = 1$에서 $$\\sin\\theta = -\\sqrt{1 - \\left(\\frac{8}{17}\\right)^2} = -\\sqrt{\\frac{225}{289}} = -\\frac{15}{17}$$ 따라서 $$\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta} = \\frac{-\\frac{15}{17}}{\\frac{8}{17}} = -\\frac{15}{8}$$ 따라서 정답은 ①이다.",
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
    "difficultyReason": "피타고라스 항등식과 제4사분면 부호 판정으로 탄젠트 값을 구하는 1단계 문항이다.",
    "level": "하",
    "primaryMethod": "제4사분면 부호 판정으로 $\\sin\\theta=-\\frac{15}{17}$을 구한 뒤 $\\tan\\theta=\\frac{\\sin\\theta}{\\cos\\theta}$를 계산한다.",
    "decisiveStep": "$8$-$15$-$17$ 직각삼각형 비와 제4사분면 음수 부호로 $-\\frac{15}{8}$을 얻는다.",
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
            "quote": "\\tan\\theta의 값은?"
          }
        ],
        "method": [
          {
            "term": "삼각함수의상호관계",
            "src": "solution",
            "quote": "\\tan\\theta=\\frac{\\sin\\theta}{\\cos\\theta}"
          }
        ],
        "given": [
          {
            "term": "삼각함수",
            "src": "stem",
            "quote": "\\cos\\theta=\\frac{8}{17}"
          }
        ],
        "condition": [
          {
            "term": "사분면",
            "src": "stem",
            "quote": "\\frac{3}{2}\\pi<\\theta<2\\pi"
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
    "content": "다음 상용로그표를 이용하여 $\\log 3840 + \\log 0.365$의 값을 구하면?\n\n\n수\n\t0\n\t1\n\t2\n\t3\n\t4\n\t5\n\t3.5\n\t.5441\n\t.5453\n\t.5465\n\t.5478\n\t.5490\n\t.5502\n\t3.6\n\t.5563\n\t.5575\n\t.5587\n\t.5599\n\t.5611\n\t.5623\n\t3.7\n\t.5682\n\t.5694\n\t.5705\n\t.5717\n\t.5729\n\t.5740\n\t3.8\n\t.5798\n\t.5809\n\t.5821\n\t.5832\n\t.5843\n\t.5855\n\t3.9\n\t.5911\n\t.5922\n\t.5933\n\t.5944\n\t.5955\n\t.5966",
    "choices": [
      "$2.1466$",
      "$3.1244$",
      "$4.1466$",
      "$3.1466$",
      "$2.1695$"
    ],
    "answer": "④",
    "solution": "상용로그표에서 $\\log 3.84 = 0.5843$, $\\log 3.65 = 0.5623$이다. 따라서 $$\\begin{aligned} \\log 3840 &= \\log(3.84 \\times 10^3) = 3 + 0.5843 = 3.5843 \\\\ \\log 0.365 &= \\log(3.65 \\times 10^{-1}) = -1 + 0.5623 = -0.4377 \\end{aligned}$$ 이므로 구하는 합은 $$\\log 3840 + \\log 0.365 = 3.5843 - 0.4377 = 3.1466$$ 따라서 정답은 ④이다.",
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
    "difficultyReason": "상용로그표의 소수 부분과 $10$의 거듭제곱의 정수 부분을 결합해 계산하는 문항이다.",
    "level": "하",
    "primaryMethod": "상용로그표에서 $\\log 3.84, \\log 3.65$를 읽고 $10$의 거듭제곱 지수 $3, -1$을 각각 더해 합한다.",
    "decisiveStep": "$3+0.5843-1+0.5623=3.1466$을 계산한다.",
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
            "quote": "\\log 3840+\\log 0.365의 값을 구하면?"
          }
        ],
        "method": [
          {
            "term": "상용로그",
            "src": "solution",
            "quote": "\\log 3.84=0.5843, \\log 3.65=0.5623"
          }
        ],
        "given": [
          {
            "term": "상용로그",
            "src": "stem",
            "quote": "\\log 3840+\\log 0.365"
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
    "content": "이차방정식 $x^2 - 4\\sqrt{2}x - 24 = 0$의 두 근을 $\\alpha$, $\\beta$라 할 때, $\\log_2(\\alpha + \\beta) + \\log_2(\\alpha - \\beta)$의 값은? (단, $\\alpha + \\beta > 0$, $\\alpha - \\beta > 0$)",
    "choices": [
      "$4$",
      "$6$",
      "$5$",
      "$\\dfrac{9}{2}$",
      "$\\dfrac{11}{2}$"
    ],
    "answer": "②",
    "solution": "이차방정식의 근과 계수의 관계에 의하여 $$\\alpha + \\beta = 4\\sqrt{2},\\quad \\alpha\\beta = -24$$ $(\\alpha - \\beta)^2 = (\\alpha + \\beta)^2 - 4\\alpha\\beta = (4\\sqrt{2})^2 - 4(-24) = 32 + 96 = 128$이고 $\\alpha - \\beta > 0$이므로 $$\\alpha - \\beta = \\sqrt{128} = 8\\sqrt{2}$$ 따라서 구하는 값은 $$\\begin{aligned} \\log_2(\\alpha + \\beta) + \\log_2(\\alpha - \\beta) &= \\log_2\\big((\\alpha + \\beta)(\\alpha - \\beta)\\big) \\ &= \\log_2(4\\sqrt{2} \\times 8\\sqrt{2}) = \\log_2 64 = 6 \\end{aligned}$$ 따라서 정답은 ②이다.",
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
    "difficultyReason": "근과 계수의 관계·곱셈 공식 변형·로그 합 성질을 순서대로 결합하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "근과 계수의 관계로 $\\alpha+\\beta=4\\sqrt{2}$와 $\\alpha-\\beta=8\\sqrt{2}$를 구한 뒤 로그의 덧셈 성질로 곱의 로그를 계산한다.",
    "decisiveStep": "$(\\alpha+\\beta)(\\alpha-\\beta)=64$에서 $\\log_2 64=6$을 얻는다.",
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
            "quote": "\\log_2(\\alpha+\\beta)+\\log_2(\\alpha-\\beta)의 값은?"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "\\alpha+\\beta=4\\sqrt{2}, \\alpha\\beta=-24"
          },
          {
            "term": "로그",
            "src": "solution",
            "quote": "\\log_2 64=6"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "x^2-4\\sqrt{2}x-24=0"
          }
        ],
        "condition": [
          {
            "term": "양수",
            "src": "stem",
            "quote": "\\alpha+\\beta>0, \\alpha-\\beta>0"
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
    "content": "다음 로그 값이 정의되기 위한 실수 $x$의 범위는? $$\\log_{4 - x}(2x^2 - 14x + 20)$$",
    "choices": [
      "$x > 5$ 또는 $x < 2$",
      "$2 < x < 4$",
      "$4 < x < 5$",
      "$x < 2$",
      "$x > 5$"
    ],
    "answer": "④",
    "solution": "로그 $\\log_{4 - x}(2x^2 - 14x + 20)$이 정의되려면 밑 조건과 진수 조건을 모두 만족해야 한다.\n\n\n1. 밑 조건: $4 - x > 0$이고 $4 - x \\neq 1 \\implies x < 4,\\ x \\neq 3$\n2. 진수 조건: $2x^2 - 14x + 20 > 0 \\implies 2(x - 2)(x - 5) > 0 \\implies x < 2 \\text{ 또는 } x > 5$ 1), 2)의 공통 범위는 $x < 2$이다. 따라서 정답은 ④이다.",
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
    "difficultyReason": "로그의 밑과 이차식 진수의 정의 조건을 연립하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "밑 조건 $x<4, x\\neq 3$과 진수 이차부등식 $(x-2)(x-5)>0$의 교집합을 구한다.",
    "decisiveStep": "$x<2$ 또는 $x>5$와 $x<4$의 공통 범위가 $x<2$임을 확인한다.",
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
            "term": "범위",
            "src": "stem",
            "quote": "실수 x의 범위는?"
          }
        ],
        "method": [
          {
            "term": "밑",
            "src": "solution",
            "quote": "x<4, x\\neq 3"
          },
          {
            "term": "진수",
            "src": "solution",
            "quote": "(x-2)(x-5)>0"
          }
        ],
        "given": [
          {
            "term": "로그",
            "src": "stem",
            "quote": "\\log_{4-x}(2x^2-14x+20)"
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
    "content": "다음 중 함수 $y = \\log_5 x$의 그래프를 $x$축 또는 $y$축에 대하여 대칭이동하거나 평행이동하여 겹쳐지는 것을 모두 고르면?\n\n\n* ㄱ. $y = \\log_5(x + 4)$\n* ㄴ. $y = \\log_{\\frac{1}{5}}(-x + 2) - 1$\n* ㄷ. $y = \\log_5(3x)$\n* ㄹ. $y = 2\\log_5 x$",
    "choices": [
      "ㄱ",
      "ㄱ, ㄴ, ㄷ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄹ"
    ],
    "answer": "②",
    "solution": "* ㄱ. $y = \\log_5 x$의 그래프를 $x$축의 방향으로 $-4$만큼 평행이동하면 $y = \\log_5(x + 4)$이다. (겹쳐짐)\n* ㄴ. $y = \\log_{\\frac{1}{5}}(-x + 2) - 1 = -\\log_5\\big(-(x - 2)\\big) - 1$이므로, $y = \\log_5 x$의 그래프를 원점 대칭($x$축 대칭 후 $y$축 대칭)하고 $x$축 방향으로 $2$, $y$축 방향으로 $-1$만큼 평행이동한 것이다. (겹쳐짐)\n* ㄷ. $y = \\log_5(3x) = \\log_5 x + \\log_5 3$이므로, $y = \\log_5 x$의 그래프를 $y$축의 방향으로 $\\log_5 3$만큼 평행이동한 것이다. (겹쳐짐)\n* ㄹ. $y = 2\\log_5 x = \\log_{\\sqrt{5}} x$이므로 밑이 달라져 겹쳐지지 않는다. (겹쳐지지 않음) 따라서 겹쳐지는 것은 ㄱ, ㄴ, ㄷ이므로 정답은 ②이다.",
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
    "difficultyReason": "진수의 상수배($\\log_5 3x$)와 로그 앞 계수($2\\log_5 x$)의 그래프 이동 가능 여부를 구별하는 문항이다.",
    "level": "중",
    "primaryMethod": "로그의 성질로 네 식의 밑과 계수를 정리해 $y=\\log_5 x$의 평행·대칭이동으로 얻어지는지 판별한다.",
    "decisiveStep": "$\\log_5(3x)=\\log_5 x+\\log_5 3$은 평행이동이고 $2\\log_5 x$만 밑이 다름을 확인한다.",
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
      "format": "판별형",
      "slots": {
        "goal": [
          {
            "term": "성질",
            "src": "stem",
            "quote": "겹쳐지는 것을 모두 고르면?"
          }
        ],
        "method": [
          {
            "term": "평행이동",
            "src": "solution",
            "quote": "\\log_5(3x)=\\log_5 x+\\log_5 3"
          },
          {
            "term": "대칭이동",
            "src": "solution",
            "quote": "\\log_{1/5}(-x+2)-1"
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
    "hold": "high2-math1-algebra.json에서 H2-M1-RPM-022의 subUnitKey가 null로 미지정됨"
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
    "content": "$100^x = 2$, $25^y = 4$일 때, $\\dfrac{1}{x} - \\dfrac{2}{y}$의 값은?",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$-1$",
      "$-2$"
    ],
    "answer": "③",
    "solution": "$100^x = 2$에서 $100 = 2^{\\frac{1}{x}}$이고, $25^y = 4 = 2^2$에서 $25 = 2^{\\frac{2}{y}}$이다. 두 식을 변끼리 나누면 $$\\frac{100}{25} = \\frac{2^{\\frac{1}{x}}}{2^{\\frac{2}{y}}} \\implies 4 = 2^{\\frac{1}{x} - \\frac{2}{y}} \\implies 2^2 = 2^{\\frac{1}{x} - \\frac{2}{y}}$$ 따라서 $$\\frac{1}{x} - \\frac{2}{y} = 2$$ 따라서 정답은 ③이다.",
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
    "difficultyReason": "지수 등식의 역수 지수 변형과 나눗셈으로 지수의 차를 구하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "$100=2^{1/x}$, $25=2^{2/y}$로 변형한 뒤 두 식을 나누어 $4=2^{1/x-2/y}$에서 지수 차를 구한다.",
    "decisiveStep": "$100\\div 25=4=2^2$로부터 $\\frac{1}{x}-\\frac{2}{y}=2$를 얻는다.",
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
            "quote": "\\frac{1}{x}-\\frac{2}{y}의 값은?"
          }
        ],
        "method": [
          {
            "term": "지수법칙",
            "src": "solution",
            "quote": "100=2^{1/x}, 25=2^{2/y}"
          }
        ],
        "given": [
          {
            "term": "지수",
            "src": "stem",
            "quote": "100^x=2, 25^y=4"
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
    "content": "$0 \\le x \\le 3$에서 함수 $y = \\log_{\\frac{1}{2}}(x^2 - 4x + a)$는 최솟값 $-4$를 갖는다. 이때 상수 $a$의 값은? (단, $a > 4$이다.)",
    "choices": [
      "$16$",
      "$10$",
      "$14$",
      "$12$",
      "$8$"
    ],
    "answer": "①",
    "solution": "$f(x) = x^2 - 4x + a = (x - 2)^2 + a - 4$라 하자. ($a > 4$이므로 $0 \\le x \\le 3$에서 항상 $f(x) > 0$이다.) 밑이 $\\dfrac{1}{2} < 1$이므로 $y = \\log_{\\frac{1}{2}} f(x)$가 최솟값 $-4$를 가지려면 $f(x)$가 최댓값 $\\left(\\dfrac{1}{2}\\right)^{-4} = 16$을 가져야 한다. $0 \\le x \\le 3$에서 꼭짓점 $x = 2$로부터 가장 먼 $x = 0$일 때 $f(x)$가 최대이므로 $$f(0) = a = 16$$ 따라서 정답은 ①이다.",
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
    "difficultyReason": "감소 로그함수와 이차함수 진수의 닫힌구간 최대·최소 반전을 다루는 문항이다.",
    "level": "중",
    "primaryMethod": "밑 $\\frac{1}{2}<1$인 로그함수의 최솟값 $-4$는 진수 $(x-2)^2+a-4$의 최댓값 $16$에서 나옴을 이용해 $x=0$ 대입값 $a=16$을 구한다.",
    "decisiveStep": "$[0,3]$에서 꼭짓점 $x=2$와 가장 먼 $x=0$에서 진수가 최대임을 확인한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 활용",
      "l4": "최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-027은 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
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
            "quote": "상수 a의 값은?"
          }
        ],
        "method": [
          {
            "term": "최댓값",
            "src": "solution",
            "quote": "f(0)=16"
          },
          {
            "term": "최솟값",
            "src": "solution",
            "quote": "\\log_{1/2} 16=-4"
          }
        ],
        "given": [
          {
            "term": "로그함수",
            "src": "stem",
            "quote": "y=\\log_{1/2}(x^2-4x+a)"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "0\\le x\\le 3, a>4"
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
    "content": "다음은 함수 $y = -5^{-x - 3} + 6$에 대한 설명이다.\n\n\n* 지수함수 $y = -5^{-x - 3} + 6$의 정의역은 실수 전체의 집합이며, 치역은 ${y \\mid y < \\text{(ㄱ)}}$이다.\n* 그래프의 점근선은 $y = \\text{(ㄴ)}$이다.\n* 함수 $y = -5^{-x - 3} + 6$은 함수 $y = 5^{-x}$의 그래프를 $x$축의 방향으로 $\\text{(ㄷ)}$만큼 평행이동한 뒤, $x$축에 대하여 대칭이동하고 $y$축의 방향으로 $\\text{(ㄹ)}$만큼 평행이동한 그래프이다.\n\n\n$(\\text{ㄱ}) + (\\text{ㄴ}) + (\\text{ㄷ}) + (\\text{ㄹ})$의 값은?",
    "choices": [
      "$15$",
      "$12$",
      "$18$",
      "$21$",
      "$9$"
    ],
    "answer": "①",
    "solution": "$y = -5^{-x - 3} + 6 = -5^{-(x + 3)} + 6$에 대하여:\n\n\n* $5^{-x - 3} > 0$이므로 $-5^{-x - 3} + 6 < 6$, 즉 치역은 ${y \\mid y < 6}$이므로 $\\text{(ㄱ)} = 6$\n* 점근선은 직선 $y = 6$이므로 $\\text{(ㄴ)} = 6$\n* $y = 5^{-x}$을 $x$축 방향으로 $-3$만큼 평행이동하면 $y = 5^{-(x + 3)} = 5^{-x - 3}$, $x$축 대칭이동하면 $y = -5^{-x - 3}$, $y$축 방향으로 $6$만큼 평행이동하면 $y = -5^{-x - 3} + 6$이므로 $\\text{(ㄷ)} = -3$, $\\text{(ㄹ)} = 6$ 따라서 $\\text{(ㄱ)} + \\text{(ㄴ)} + \\text{(ㄷ)} + \\text{(ㄹ)} = 6 + 6 + (-3) + 6 = 15$이므로 정답은 ①이다.",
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
    "difficultyReason": "음의 지수 계수를 갖는 지수함수의 평행이동 부호($x+3\\implies -3$)와 치역을 확인하는 문항이다.",
    "level": "하",
    "primaryMethod": "$-5^{-(x+3)}+6$의 치역·점근선과 $y=5^{-x}$에서의 평행·대칭이동량을 읽어 네 수를 더한다.",
    "decisiveStep": "$-x-3=-(x+3)$에서 $x$축 평행이동이 $-3$임을 정확히 판별한다.",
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
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "(ㄱ)+(ㄴ)+(ㄷ)+(ㄹ)의 값은?"
          }
        ],
        "method": [
          {
            "term": "평행이동",
            "src": "solution",
            "quote": "x축 방향으로 -3, y축 방향으로 6"
          },
          {
            "term": "점근선",
            "src": "solution",
            "quote": "y=6"
          }
        ],
        "given": [
          {
            "term": "지수함수",
            "src": "stem",
            "quote": "y=-5^{-x-3}+6, y=5^{-x}"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "high2-math1-algebra.json에서 H2-M1-RPM-014의 subUnitKey가 null로 미지정됨"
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
    "content": "방정식 $x^{x^2 + x} = x^{12}$의 모든 해의 합은? (단, $x > 0$)",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "④",
    "solution": "$x > 0$일 때 방정식 $x^{x^2 + x} = x^{12}$이 성립하는 경우는:\n\n\n1. 밑 $x = 1$일 때: $1^2 = 1^{12} = 1$이므로 해이다.\n2. $x \\neq 1$일 때: 지수가 같아야 하므로 $$x^2 + x = 12 \\implies x^2 + x - 12 = 0 \\implies (x + 4)(x - 3) = 0$$ $x > 0$이므로 $x = 3$이다. 따라서 모든 해는 $x = 1,\\ 3$이고 그 합은 $1 + 3 = 4$이므로 정답은 ④이다.",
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
    "difficultyReason": "밑이 미지수인 지수방정식에서 $x=1$ 특수해를 빠뜨리지 않아야 하는 문항이다.",
    "level": "중",
    "primaryMethod": "밑에도 미지수 $x$가 있으므로 지수가 같은 경우($x^2+x=12$)와 밑이 $1$인 경우($x=1$)를 나누어 푼다.",
    "decisiveStep": "밑 $x=1$을 놓치지 않고 $x=3$과 함께 더해 합 $4$를 구한다.",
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
            "term": "합",
            "src": "stem",
            "quote": "모든 해의 합은?"
          }
        ],
        "method": [
          {
            "term": "지수방정식",
            "src": "solution",
            "quote": "x=1 또는 x^2+x=12"
          }
        ],
        "given": [
          {
            "term": "지수방정식",
            "src": "stem",
            "quote": "x^{x^2+x}=x^{12}"
          }
        ],
        "condition": [
          {
            "term": "양수",
            "src": "stem",
            "quote": "x>0"
          }
        ]
      },
      "steps": []
    },
    "hold": "high2-math1-algebra.json에서 H2-M1-RPM-015의 subUnitKey가 null로 미지정됨"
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
    "courseKey": "수학I",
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
    "content": "그림과 같이 반지름의 길이가 $12$이고 중심각의 크기가 $\\dfrac{\\pi}{6}$인 부채꼴 $\\text{OAB}$가 있다. 선분 $\\text{OA}$ 위의 점 $\\text{E}$에 대하여 선분 $\\text{EA}$를 지름으로 하고 선분 $\\text{OB}$에 접하는 반원을 $\\text{C}$라 하고, 부채꼴 $\\text{OAB}$의 넓이를 $T_1$, 반원 $\\text{C}$의 넓이를 $T_2$라 할 때, $T_1 - T_2$의 값은?\n\n\n[그림]",
    "choices": [
      "$\\pi$",
      "$2\\pi$",
      "$3\\pi$",
      "$\\dfrac{7}{2}\\pi$",
      "$4\\pi$"
    ],
    "answer": "⑤",
    "solution": "부채꼴 $\\text{OAB}$의 넓이는 $$T_1 = \\frac{1}{2} \\times 12^2 \\times \\frac{\\pi}{6} = 12\\pi$$ 반원 $\\text{C}$의 반지름의 길이를 $r$, 중심을 $\\text{M}$이라 하면 $\\overline{\\text{OM}} = 12 - r$이다. 반원 $\\text{C}$가 선분 $\\text{OB}$에 접하고 $\\angle \\text{AOB} = \\dfrac{\\pi}{6}$이므로 중심 $\\text{M}$에서 선분 $\\text{OB}$까지의 거리가 $r$이다. $$\\overline{\\text{OM}}\\sin\\frac{\\pi}{6} = r \\implies \\frac{12 - r}{2} = r \\implies 12 - r = 2r \\implies r = 4$$ 따라서 반원 $\\text{C}$의 넓이는 $$T_2 = \\frac{1}{2}\\pi r^2 = \\frac{1}{2}\\pi \\times 4^2 = 8\\pi$$ 그러므로 $T_1 - T_2 = 12\\pi - 8\\pi = 4\\pi$이므로 정답은 ⑤이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "CUSTOM_DIAGRAM_Q13",
      "spec": "반지름 12, 중심각 pi/6인 부채꼴 OAB와 선분 OA 위 점 E에 대해 EA를 지름으로 하고 OB에 접하는 색칠된 반원 C의 도형"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "부채꼴 넓이 공식과 접선 직각삼각형 r=(12-r)sin(pi/6)으로 완결됨"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부채꼴 내부에 접하는 반원의 반지름을 중심각의 사인값으로 구해 넓이 차를 계산하는 도형 문항이다.",
    "level": "중",
    "primaryMethod": "부채꼴 넓이 $T_1=12\\pi$를 구한 뒤, 반원 중심 $M$에서 $OB$까지 거리 $(12-r)\\sin\\frac{\\pi}{6}=r$로 반지름 $r=4$를 구해 $T_2$를 뺀다.",
    "decisiveStep": "$\\frac{12-r}{2}=r\\implies r=4$에서 $T_2=8\\pi$, $T_1-T_2=4\\pi$를 얻는다.",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "일반각과 호도법",
      "l4": "호도법"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-030은 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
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
            "quote": "T_1-T_2의 값은?"
          }
        ],
        "method": [
          {
            "term": "부채꼴",
            "src": "solution",
            "quote": "T_1=\\frac{1}{2}\\cdot 12^2\\cdot\\frac{\\pi}{6}"
          },
          {
            "term": "삼각함수",
            "src": "solution",
            "quote": "(12-r)\\sin\\frac{\\pi}{6}=r"
          }
        ],
        "given": [
          {
            "term": "부채꼴",
            "src": "stem",
            "quote": "반지름 12, 중심각 \\frac{\\pi}{6}"
          },
          {
            "term": "호",
            "src": "stem",
            "quote": "반원 C"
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
    "content": "$x$에 대한 이차방정식 $x^2 - ax - 3a^2 = 0$의 두 근이 $\\sin\\theta$, $\\cos\\theta$일 때, 모든 실수 $a$의 값의 곱은? (단, $a$는 상수이다.)",
    "choices": [
      "$-\\dfrac{1}{7}$",
      "$-\\dfrac{1}{5}$",
      "$-\\dfrac{1}{3}$",
      "$\\dfrac{1}{7}$",
      "$\\dfrac{1}{5}$"
    ],
    "answer": "①",
    "solution": "이차방정식의 근과 계수의 관계에 의하여 $$\\sin\\theta + \\cos\\theta = a,\\quad \\sin\\theta\\cos\\theta = -3a^2$$ $(\\sin\\theta + \\cos\\theta)^2 = 1 + 2\\sin\\theta\\cos\\theta$에 대입하면 $$a^2 = 1 + 2(-3a^2) = 1 - 6a^2 \\implies 7a^2 = 1 \\implies a^2 = \\frac{1}{7}$$ 따라서 $a = \\pm\\dfrac{1}{\\sqrt{7}}$ (실수이며 판별식 $D = a^2 + 12a^2 = 13a^2 > 0$을 만족)이므로 모든 $a$의 값의 곱은 $$\\left(\\frac{1}{\\sqrt{7}}\\right) \\times \\left(-\\frac{1}{\\sqrt{7}}\\right) = -\\frac{1}{7}$$ 따라서 정답은 ①이다.",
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
    "difficultyReason": "이차방정식의 두 근을 삼각함수로 주고 피타고라스 항등식으로 계수 $a$를 결정하는 문항이다.",
    "level": "중",
    "primaryMethod": "근과 계수의 관계로 $\\sin\\theta+\\cos\\theta=a$, $\\sin\\theta\\cos\\theta=-3a^2$을 세우고 항등식 $(\\sin\\theta+\\cos\\theta)^2=1+2\\sin\\theta\\cos\\theta$에 대입한다.",
    "decisiveStep": "$7a^2=1$에서 두 실수 $a=\\pm\\frac{1}{\\sqrt{7}}$의 곱 $-\\frac{1}{7}$을 구한다.",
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
            "quote": "모든 실수 a의 값의 곱은?"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "\\sin\\theta+\\cos\\theta=a, \\sin\\theta\\cos\\theta=-3a^2"
          },
          {
            "term": "삼각함수의상호관계",
            "src": "solution",
            "quote": "a^2=1-6a^2"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "x^2-ax-3a^2=0"
          },
          {
            "term": "삼각함수",
            "src": "stem",
            "quote": "\\sin\\theta, \\cos\\theta"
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
    "standardUnitKey": "H15-M1-01",
    "subUnitKey": "H15-M1-01-EXPONENT",
    "conceptClusterKey": "H15-M1-01-EXPONENT",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-01-EXPONENT"
    ],
    "content": "두 집합 $A = {4,\\ 8,\\ 9}$, $B = {-13,\\ 5,\\ 11,\\ 15}$에 대하여 집합 $C$를 $$C = {x \\mid x^a = b,\\ a \\in A,\\ b \\in B,\\ x\\text{는 실수}}$$ 라 할 때, 다음 중 옳은 것만을 있는 대로 고른 것은?\n\n\n* ㄱ. $\\sqrt[8]{-13} \\in C$\n* ㄴ. 집합 $C$의 원소의 개수는 $16$이다.\n* ㄷ. 집합 $C$의 원소 중 가장 큰 값은 $\\sqrt[4]{15}$이다.",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "④",
    "solution": "* ㄱ. $8$은 짝수이고 $-13 < 0$이므로 $x^8 = -13$을 만족시키는 실수 $x$는 존재하지 않는다. (거짓)\n* ㄴ. $x^a = b$를 만족시키는 실수 $x$의 개수는:\n   * $a = 4$ (짝수): $b \\in {5,\\ 11,\\ 15}$ 각각 $2$개씩 총 $6$개 ($\\pm\\sqrt[4]{5},\\ \\pm\\sqrt[4]{11},\\ \\pm\\sqrt[4]{15}$)\n   * $a = 8$ (짝수): $b \\in {5,\\ 11,\\ 15}$ 각각 $2$개씩 총 $6$개 ($\\pm\\sqrt[8]{5},\\ \\pm\\sqrt[8]{11},\\ \\pm\\sqrt[8]{15}$)\n   * $a = 9$ (홀수): $b \\in {-13,\\ 5,\\ 11,\\ 15}$ 각각 $1$개씩 총 $4$개 ($\\sqrt[9]{-13},\\ \\sqrt[9]{5},\\ \\sqrt[9]{11},\\ \\sqrt[9]{15}$) $5,\\ 11,\\ 15$가 서로 다른 소수·합성수(모두 거듭제곱수 아님)이므로 중복되는 원소가 없어 원소의 개수는 $6 + 6 + 4 = 16$이다. (참)\n* ㄷ. 양수 원소 중 밑이 클수록, 지수 $\\dfrac{1}{a}$이 클수록 크므로 가장 큰 값은 $15^{\\frac{1}{4}} = \\sqrt[4]{15}$이다. (참) 따라서 옳은 것은 ㄴ, ㄷ이므로 정답은 ④이다.",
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
    "difficultyReason": "집합 조건제시법으로 정의된 거듭제곱근 실수 집합의 원소 개수와 최댓값을 판별하는 문항이다.",
    "level": "중",
    "primaryMethod": "실수 $a$제곱근 조건으로 집합 $C$의 원소를 $a=4,8,9$별로 나열해 존재성·개수·최댓값을 판별한다.",
    "decisiveStep": "$a=4,8$에서 양수 $3$개씩 $\\pm 2$개($12$개), $a=9$에서 $4$개 모두 실수이므로 총 $16$개임을 확인한다.",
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
            "term": "거듭제곱근",
            "src": "solution",
            "quote": "짝수 제곱근 2개/0개, 홀수 제곱근 1개"
          }
        ],
        "given": [
          {
            "term": "집합",
            "src": "stem",
            "quote": "A=\\{4,8,9\\}, B=\\{-13,5,11,15\\}"
          }
        ],
        "condition": [
          {
            "term": "원소의개수",
            "src": "stem",
            "quote": "원소의 개수"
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
    "score": 4.5,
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
    "content": "$\\pi < \\theta < \\dfrac{3}{2}\\pi$이고 $\\tan\\theta + \\dfrac{1}{\\tan\\theta} = 3$일 때, $\\sin^3\\theta + \\cos^3\\theta$의 값은?",
    "choices": [
      "$\\dfrac{2\\sqrt{15}}{9}$",
      "$-\\dfrac{\\sqrt{15}}{9}$",
      "$-\\dfrac{2\\sqrt{15}}{9}$",
      "$-\\dfrac{4\\sqrt{15}}{9}$",
      "$\\dfrac{4\\sqrt{15}}{9}$"
    ],
    "answer": "③",
    "solution": "$\\tan\\theta + \\dfrac{1}{\\tan\\theta} = \\dfrac{\\sin\\theta}{\\cos\\theta} + \\dfrac{\\cos\\theta}{\\sin\\theta} = \\dfrac{\\sin^2\\theta + \\cos^2\\theta}{\\sin\\theta\\cos\\theta} = \\dfrac{1}{\\sin\\theta\\cos\\theta} = 3$이므로 $$\\sin\\theta\\cos\\theta = \\frac{1}{3}$$ 한편 $(\\sin\\theta + \\cos\\theta)^2 = 1 + 2\\sin\\theta\\cos\\theta = 1 + \\dfrac{2}{3} = \\dfrac{5}{3}$이고, $\\pi < \\theta < \\dfrac{3}{2}\\pi$는 제$3$사분면이므로 $\\sin\\theta < 0$, $\\cos\\theta < 0$, 즉 $\\sin\\theta + \\cos\\theta < 0$이다. 따라서 $$\\sin\\theta + \\cos\\theta = -\\sqrt{\\frac{5}{3}} = -\\frac{\\sqrt{15}}{3}$$ 그러므로 구하는 값은 $$\\begin{aligned} \\sin^3\\theta + \\cos^3\\theta &= (\\sin\\theta + \\cos\\theta)^3 - 3\\sin\\theta\\cos\\theta(\\sin\\theta + \\cos\\theta) \\ &= (\\sin\\theta + \\cos\\theta)\\big((\\sin\\theta + \\cos\\theta)^2 - 3\\sin\\theta\\cos\\theta\\big) \\ &= -\\frac{\\sqrt{15}}{3} \\left(\\frac{5}{3} - 3 \\cdot \\frac{1}{3}\\right) = -\\frac{\\sqrt{15}}{3} \\cdot \\frac{2}{3} = -\\frac{2\\sqrt{15}}{9} \\end{aligned}$$ 따라서 정답은 ③이다.",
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
    "difficultyReason": "$\\tan\\theta+\\cot\\theta$를 $\\sin\\theta\\cos\\theta$로 바꾸고 제3사분면 부호 판정 후 세제곱 합을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$\\tan\\theta+\\frac{1}{\\tan\\theta}=\\frac{1}{\\sin\\theta\\cos\\theta}=3$에서 $\\sin\\theta\\cos\\theta=\\frac{1}{3}$과 제3사분면 음수 합 $\\sin\\theta+\\cos\\theta=-\\frac{\\sqrt{15}}{3}$을 구해 세제곱 합 공식에 대입한다.",
    "decisiveStep": "$\\sin\\theta+\\cos\\theta<0$ 부호를 택해 $-\\frac{\\sqrt{15}}{3}\\cdot(1-\\frac{1}{3})=-\\frac{2\\sqrt{15}}{9}$를 얻는다.",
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
            "quote": "\\sin^3\\theta+\\cos^3\\theta의 값은?"
          }
        ],
        "method": [
          {
            "term": "삼각함수의상호관계",
            "src": "solution",
            "quote": "\\tan\\theta+\\frac{1}{\\tan\\theta}=\\frac{1}{\\sin\\theta\\cos\\theta}"
          },
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "(\\sin\\theta+\\cos\\theta)(1-\\sin\\theta\\cos\\theta)"
          }
        ],
        "given": [
          {
            "term": "삼각함수",
            "src": "stem",
            "quote": "\\tan\\theta+\\frac{1}{\\tan\\theta}=3"
          }
        ],
        "condition": [
          {
            "term": "사분면",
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
    "conceptClusterKey": "H15-M1-01-EXPONENT",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-01-EXPONENT"
    ],
    "content": "다음 그림과 같은 정육면체 $\\text{ABCD-EFGH}$의 부피가 $2^8$일 때, 삼각형 $\\text{AFC}$의 넓이가 $\\sqrt{3} \\times 2^{\\frac{p}{q}}$이다. 이때 서로소인 두 자연수 $p$, $q$에 대하여 $10p + q$의 값은?\n\n\n[그림]",
    "choices": [
      "$43$",
      "$73$",
      "$103$",
      "$123$",
      "$133$"
    ],
    "answer": "⑤",
    "solution": "정육면체 $\\text{ABCD-EFGH}$의 한 모서리의 길이를 $a$라 하면 부피가 $a^3 = 2^8$이므로 $$a = 2^{\\frac{8}{3}}$$ 삼각형 $\\text{AFC}$의 세 변 $\\overline{\\text{AF}}$, $\\overline{\\text{FC}}$, $\\overline{\\text{CA}}$는 모두 정육면체의 한 면의 대각선이므로 길이가 $\\sqrt{2}a$인 정삼각형이다. 따라서 정삼각형 $\\text{AFC}$의 넓이 $S$는 $$\\begin{aligned} S &= \\frac{\\sqrt{3}}{4}(\\sqrt{2}a)^2 = \\frac{\\sqrt{3}}{4} \\cdot 2a^2 = \\frac{\\sqrt{3}}{2} a^2 \\ &= \\sqrt{3} \\times 2^{-1} \\times \\left(2^{\\frac{8}{3}}\\right)^2 = \\sqrt{3} \\times 2^{-1 + \\frac{16}{3}} = \\sqrt{3} \\times 2^{\\frac{13}{3}} \\end{aligned}$$ $p = 13$, $q = 3$은 서로소인 자연수이므로 $$10p + q = 10 \\times 13 + 3 = 133$$ 따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "CUSTOM_DIAGRAM_Q17",
      "spec": "꼭짓점 A, B, C, D(윗면)와 E, F, G, H(아랫면)로 이루어진 정육면체에서 세 면의 대각선 AF, FC, CA로 이루어진 삼각형 AFC"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "부피 2^8에서 모서리 2^{8/3}과 정삼각형 넓이 공식으로 완결됨"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정육면체의 대각선 정삼각형 넓이를 유리수 지수 계산으로 정리하는 입체도형 문항이다.",
    "level": "중",
    "primaryMethod": "정육면체 부피 $a^3=2^8$에서 모서리 $a=2^{8/3}$을 구하고, 정삼각형 $\\text{AFC}$의 넓이 $\\frac{\\sqrt{3}}{2}a^2$을 지수법칙으로 정리한다.",
    "decisiveStep": "$\\frac{\\sqrt{3}}{2}(2^{8/3})^2=\\sqrt{3}\\cdot 2^{13/3}$에서 $p=13, q=3$을 얻는다.",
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
            "quote": "10p+q의 값은?"
          }
        ],
        "method": [
          {
            "term": "지수법칙",
            "src": "solution",
            "quote": "2^{-1}\\cdot(2^{8/3})^2=2^{13/3}"
          }
        ],
        "given": [
          {
            "term": "지수",
            "src": "stem",
            "quote": "2^8"
          },
          {
            "term": "넓이",
            "src": "stem",
            "quote": "\\sqrt{3}\\times 2^{p/q}"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "서로소인 두 자연수 p, q"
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
    "content": "$-7 \\le x \\le 7$에서 정의된 함수 $f$가 다음 조건을 만족시킨다.\n\n\n* (가) $f(x) = \\begin{cases} -x + 1 & (0 \\le x \\le 1) \\ -|x - 3| + 2 & (1 < x < 5) \\ 2x - 10 & (5 \\le x \\le 7) \\end{cases}$\n* (나) 모든 실수 $x$에 대하여 $f(-x) = f(x)$\n\n\n두 함수 $y = f(x)$와 $y = 2^{-\\frac{x}{4}}$의 그래프의 교점의 개수는?",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "③",
    "solution": "$f$는 우함수($f(-x) = f(x)$)이므로 $x \\ge 0$과 $x < 0$으로 나누어 $y = 2^{-\\frac{x}{4}}$와의 교점을 세자.\n\n\n1. $x \\ge 0$일 때 ($y = 2^{-\\frac{x}{4}}$는 $1$에서 $2^{-\\frac{7}{4}}$까지 감소):\n   * $x = 0$: $f(0) = 1 = 2^0$이므로 교점 $1$개\n   * $0 < x \\le 1$: $f(x) = 1 - x < 2^{-\\frac{1}{4}} \\le 2^{-\\frac{x}{4}}$이므로 교점 $0$개\n   * $1 < x < 3$: $f(x) = x - 1$은 $0$에서 $2$로 증가, $2^{-\\frac{x}{4}}$는 $2^{-\\frac{1}{4}}$에서 $2^{-\\frac{3}{4}}$로 감소하므로 교점 $1$개\n   * $3 \\le x < 5$: $f(3) = 2 > 2^{-\\frac{3}{4}}$, $f(5^-) = 0 < 2^{-\\frac{5}{4}}$이고 $f(x) = 5 - x$와 $2^{-\\frac{x}{4}}$의 기울기를 비교하면 선분과 지수곡선이 $1$번 만남 (실제로 $f'(x)=-1$ 대 지수곡선 감소 기울기 $|\\text{기울기}| < 1$) $\\implies$ 교점 $1$개\n   * $5 \\le x \\le 7$: $f(x) = 2x - 10$은 $0$에서 $4$로 증가, $2^{-\\frac{x}{4}}$는 감소하므로 교점 $1$개\n2. $x < 0$일 때 ($f(x) = f(-x)$, $y = 2^{-\\frac{x}{4}}$는 증가):\n   * $-1 \\le x < 0$: $f(x) = 1 + x < 1 < 2^{-\\frac{x}{4}}$이므로 교점 $0$개\n   * $-3 < x < -1$: $f(-1) = 0 < 2^{\\frac{1}{4}}$, $f(-3) = 2 > 2^{\\frac{3}{4}}$ ($2^4 = 16 > 8 = 2^3$)이고 $f$는 감소, 지수함수는 증가하므로 교점 $1$개\n   * $-5 < x \\le -3$: $f(-3) = 2 > 2^{\\frac{3}{4}}$, $f(-5^+) = 0 < 2^{\\frac{5}{4}}$이고 $f$와 지수함수 모두 증가하나 끝점 대소가 바뀌며 직선과 볼록 지수함수가 $1$번 만남 $\\implies$ 교점 $1$개\n   * $-7 \\le x \\le -5$: $f(-5) = 0 < 2^{\\frac{5}{4}}$, $f(-7) = 4 > 2^{\\frac{7}{4}}$ ($4^4 = 256 > 128 = 2^7$)이고 $f$는 감소, 지수함수는 증가하므로 교점 $1$개 따라서 전체 교점의 개수는 $1 + 3 + 3 = 7$개이므로 정답은 ③이다.",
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
    "difficultyReason": "우함수 구간별 일차함수와 완만하게 감소하는 지수함수 $2^{-x/4}$의 교점을 전 구간 양 끝 함숫값 비교로 세는 문항이다.",
    "level": "상",
    "primaryMethod": "우함수 $f(x)$의 구간별 꺾은선 그래프와 감소 지수함수 $y=2^{-x/4}$의 양 끝 함숫값($2^{3/4}<2, 2^{7/4}<4$)을 대조해 교점 개수를 센다.",
    "decisiveStep": "음의 쪽 $x=-3, -7$에서 $f(-3)=2>2^{3/4}$, $f(-7)=4>2^{7/4}$임을 비교해 음수 구간 교점 $3$개를 확정한다.",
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
            "term": "개수",
            "src": "stem",
            "quote": "교점의 개수는?"
          }
        ],
        "method": [
          {
            "term": "대칭성",
            "src": "solution",
            "quote": "f(-x)=f(x)"
          },
          {
            "term": "교점",
            "src": "solution",
            "quote": "2^{3/4}<2, 2^{7/4}<4"
          }
        ],
        "given": [
          {
            "term": "지수함수",
            "src": "stem",
            "quote": "y=2^{-x/4}"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "-7\\le x\\le 7"
          }
        ]
      },
      "steps": []
    },
    "hold": "high2-math1-algebra.json에서 H2-M1-RPM-015의 subUnitKey가 null로 미지정됨"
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
    "content": "다음 그림과 같이 함수 $y = 4\\log_2 x$의 그래프 위의 한 점 $\\text{A}$를 지나고 $x$축에 평행한 직선이 함수 $y = 2^{x - 2}$의 그래프와 만나는 점을 $\\text{B}$, 점 $\\text{B}$를 지나고 $y$축에 평행한 직선이 함수 $y = 4\\log_2 x$의 그래프와 만나는 점을 $\\text{D}$, 점 $\\text{D}$를 지나고 $x$축에 평행한 직선이 함수 $y = 2^{x - 2}$의 그래프와 만나는 점을 $\\text{C}$라 하자. $\\overline{\\text{AB}} = 2$, $\\overline{\\text{BD}} = 4$일 때, 사각형 $\\text{ABCD}$의 넓이는?\n\n\n[그림]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$\\dfrac{11}{2}$",
      "$6$"
    ],
    "answer": "⑤",
    "solution": "점 $\\text{A}(a,\\ 4\\log_2 a)$, $\\text{B}(b,\\ 4\\log_2 a)$라 두면 $\\overline{\\text{AB}} = b - a = 2$이다. 점 $\\text{D}$는 $x = b$에서 곡선 $y = 4\\log_2 x$ 위의 점이므로 $\\text{D}(b,\\ 4\\log_2 b)$이다. $\\overline{\\text{BD}} = 4$이므로 $$4\\log_2 b - 4\\log_2 a = 4 \\implies \\log_2\\frac{b}{a} = 1 \\implies b = 2a$$ $b - a = 2$에 대입하면 $2a - a = 2 \\implies a = 2$, $b = 4$이다. 따라서 $\\text{A}(2,\\ 4)$, $\\text{B}(4,\\ 4)$, $\\text{D}(4,\\ 8)$이다. (점 $\\text{B}(4,\\ 4)$는 $y = 2^{4 - 2} = 4$로 지수곡선 위에 있다.) 점 $\\text{C}$는 $y = 2^{x - 2}$ 위에서 $y = 8$인 점이므로 $2^{x - 2} = 8 = 2^3 \\implies x = 5$, 즉 $\\text{C}(5,\\ 8)$이다. 사다리꼴 $\\text{ABCD}$에서 $\\overline{\\text{AB}} = 2$, $\\overline{\\text{DC}} = 5 - 4 = 1$, 높이 $\\overline{\\text{BD}} = 4$이므로 넓이는 $$\\frac{2 + 1}{2} \\times 4 = 6$$ 따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "CUSTOM_DIAGRAM_Q19",
      "spec": "y=4log_2 x 위의 점 A, D와 y=2^{x-2} 위의 점 B, C가 AB//x축, BD//y축, DC//x축으로 연결된 사다리꼴 ABCD"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "좌표 차이 b-a=2와 로그값 차이 4log_2(b/a)=4 연립으로 완결됨"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수·로그 그래프 위의 수평·수직 이동 점들의 좌표를 길이 조건으로 연립해 사다리꼴 넓이를 구하는 문항이다.",
    "level": "상",
    "primaryMethod": "$b-a=2$와 $4\\log_2(b/a)=4$를 연립해 $A(2,4), B(4,4), D(4,8)$을 구한 뒤 $C(5,8)$을 찾아 사다리꼴 넓이를 구한다.",
    "decisiveStep": "$\\frac{b}{a}=2$와 $b-a=2$에서 $a=2, b=4$를 얻어 사다리꼴 넓이 $\\frac{2+1}{2}\\times 4=6$을 계산한다.",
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
            "term": "넓이",
            "src": "stem",
            "quote": "사각형 ABCD의 넓이는?"
          }
        ],
        "method": [
          {
            "term": "좌표",
            "src": "solution",
            "quote": "A(2,4), B(4,4), D(4,8), C(5,8)"
          },
          {
            "term": "넓이",
            "src": "solution",
            "quote": "\\frac{2+1}{2}\\times 4=6"
          }
        ],
        "given": [
          {
            "term": "로그함수",
            "src": "stem",
            "quote": "y=4\\log_2 x"
          },
          {
            "term": "지수함수",
            "src": "stem",
            "quote": "y=2^{x-2}"
          }
        ],
        "condition": [
          {
            "term": "거리",
            "src": "stem",
            "quote": "\\overline{AB}=2, \\overline{BD}=4"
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
    "courseKey": "수학I",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
    "conceptClusterKey": "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
      "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION"
    ],
    "content": "세 곡선 $y = 4^{x - 1}$, $y = \\log_4(x - 1)$, $y = \\log_{\\frac{1}{2}}(x - 2)$와 $x$축, $y$축으로 둘러싸인 영역의 내부 또는 그 경계에 포함되고 $x$좌표와 $y$좌표가 모두 정수인 점의 개수는?",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$9$",
      "$8$"
    ],
    "answer": "⑤",
    "solution": "세 곡선의 주요 절편과 교점을 조사하면:\n\n\n* $y = 4^{x - 1}$: $x = 0$일 때 $y = \\dfrac{1}{4}$, $x = 1$일 때 $y = 1$, $x = 2$일 때 $y = 4$\n* $y = \\log_4(x - 1)$: $x = 2$일 때 $y = 0$ (증가)\n* $y = \\log_{\\frac{1}{2}}(x - 2)$: $x = 3$일 때 $y = 0$ (감소, $x = 2$가 점근선) 두 로그 곡선 $y = \\log_4(x - 1)$과 $y = \\log_{\\frac{1}{2}}(x - 2)$는 $2 < x < 3$에서 만나므로 영역에 포함되는 정수 $x$좌표는 $x = 0,\\ 1,\\ 2$뿐이다. 각 $x$좌표별 영역의 정수 $y$좌표를 세면:\n* $x = 0$: $0 \\le y \\le \\dfrac{1}{4} \\implies y = 0$ ($1$개)\n* $x = 1$: $0 \\le y \\le 1 \\implies y = 0,\\ 1$ ($2$개)\n* $x = 2$: $0 \\le y \\le 4 \\implies y = 0,\\ 1,\\ 2,\\ 3,\\ 4$ ($5$개) 따라서 구하는 정수 점의 개수는 $1 + 2 + 5 = 8$개이므로 정답은 ⑤이다.",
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
    "difficultyReason": "지수·증가로그·감소로그 세 곡선이 둘러싼 영역의 정수 격자점을 $x$좌표별로 분류해 세는 문항이다.",
    "level": "상",
    "primaryMethod": "세 곡선의 절편과 교점 범위($2<x<3$)로 가능한 정수 $x=0,1,2$를 확정한 뒤 각 $x$별 정수 $y$ 개수를 센다.",
    "decisiveStep": "$x=0$($1$개), $x=1$($2$개), $x=2$($5$개)를 합해 $8$개를 구한다.",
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
      "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "MULTI_STEP",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "개수",
            "src": "stem",
            "quote": "점의 개수는?"
          }
        ],
        "method": [
          {
            "term": "교점",
            "src": "solution",
            "quote": "2<x<3"
          },
          {
            "term": "개수",
            "src": "solution",
            "quote": "1+2+5=8"
          }
        ],
        "given": [
          {
            "term": "지수함수",
            "src": "stem",
            "quote": "y=4^{x-1}"
          },
          {
            "term": "로그함수",
            "src": "stem",
            "quote": "y=\\log_4(x-1), y=\\log_{1/2}(x-2)"
          }
        ],
        "condition": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "x좌표와 y좌표가 모두 정수"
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
    "questionType": "서술형",
    "score": 4,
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
    "content": "서답형 1. (서술형) 다음 부등식을 푸시오. $$(x + 3)^{x^2 - 12} < (x + 3)^{-x^2 + 2x} \\quad (\\text{단, } x > -3)$$",
    "choices": [],
    "answer": "$-3 < x < -2$ 또는 $-2 < x < 3$",
    "solution": "$x > -3$이므로 밑 $x + 3 > 0$이다. 밑의 범위에 따라 세 경우로 나눈다.\n\n\n1. $0 < x + 3 < 1$, 즉 $-3 < x < -2$일 때: 부등호 방향이 바뀌므로 $$x^2 - 12 > -x^2 + 2x \\iff 2x^2 - 2x - 12 > 0 \\iff (x + 2)(x - 3) > 0$$ $x < -2$ 또는 $x > 3$이므로 공통 범위는 $-3 < x < -2$이다.\n2. $x + 3 = 1$, 즉 $x = -2$일 때: $1^{-8} < 1^{-8}$ ($1 < 1$)이 되어 성립하지 않는다.\n3. $x + 3 > 1$, 즉 $x > -2$일 때: 부등호 방향이 유지되므로 $$x^2 - 12 < -x^2 + 2x \\iff (x + 2)(x - 3) < 0 \\iff -2 < x < 3$$ 공통 범위는 $-2 < x < 3$이다. 따라서 구하는 부등식의 해는 $$-3 < x < -2 \\text{ 또는 } -2 < x < 3$$",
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
    "difficultyReason": "밑에 미지수가 포함된 지수부등식의 밑 범위 분류 풀이를 묻는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "미지수 밑 $x+3$의 범위($0<x+3<1$, $x+3=1$, $x+3>1$)를 나누어 지수부등식을 각각 푼다.",
    "decisiveStep": "$-3<x<-2$와 $-2<x<3$ 모두 해가 되고 $x=-2$만 제외됨을 확인한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수부등식",
      "l4": "밑의 범위에 따른 부등호"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-017은 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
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
            "quote": "부등식을 푸시오."
          }
        ],
        "method": [
          {
            "term": "지수부등식",
            "src": "solution",
            "quote": "0<x+3<1, x+3=1, x+3>1"
          }
        ],
        "given": [
          {
            "term": "지수부등식",
            "src": "stem",
            "quote": "(x+3)^{x^2-12}<(x+3)^{-x^2+2x}"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "x>-3"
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
    "content": "서답형 2. (서술형) $-10 \\le x \\le 10$에서 다음 부등식 $$\\log_{x - 3}(2x^2 - 15x + 27) > 2$$ 를 만족시키는 정수 $x$의 개수를 풀이 과정과 함께 서술하시오.",
    "choices": [],
    "answer": "$4$",
    "solution": "1. 밑 조건과 진수 조건:\n   * 밑 조건: $x - 3 > 0$이고 $x - 3 \\neq 1 \\implies x > 3,\\ x \\neq 4$\n   * 진수 조건: $2x^2 - 15x + 27 = (2x - 9)(x - 3) > 0$ $x > 3$이므로 $x - 3 > 0$이고, 따라서 $2x - 9 > 0 \\implies x > \\dfrac{9}{2}$이다.\n2. 부등식 풀이: $x > \\dfrac{9}{2}$에서 밑 $x - 3 > \\dfrac{3}{2} > 1$이므로 로그부등식은 부등호 방향이 유지되어 $$2x^2 - 15x + 27 > (x - 3)^2$$ $$2x^2 - 15x + 27 > x^2 - 6x + 9 \\implies x^2 - 9x + 18 > 0$$ $$(x - 3)(x - 6) > 0 \\implies x < 3 \\text{ 또는 } x > 6$$ 1), 2)와 $-10 \\le x \\le 10$의 공통 범위는 $6 < x \\le 10$이다. 따라서 만족시키는 정수 $x$는 $7,\\ 8,\\ 9,\\ 10$의 $4$개이다.",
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
    "difficultyReason": "미지수 밑 로그부등식에서 정의역·밑 조건과 이차부등식 해의 교집합 정수를 구하는 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "밑 조건($x>3, x\\neq 4$)과 진수 조건($x>\\frac{9}{2}$)으로 밑이 $1$보다 큼을 확정하고 이차부등식을 풀어 정수 개수를 센다.",
    "decisiveStep": "$x>\\frac{9}{2}$에서 $x-3>1$이 자동 성립해 $x^2-9x+18>0\\implies 6<x\\le 10$을 얻는다.",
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
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "개수",
            "src": "stem",
            "quote": "정수 x의 개수를 풀이 과정과 함께 서술하시오."
          }
        ],
        "method": [
          {
            "term": "밑",
            "src": "solution",
            "quote": "x-3>1"
          },
          {
            "term": "로그부등식",
            "src": "solution",
            "quote": "2x^2-15x+27>(x-3)^2"
          }
        ],
        "given": [
          {
            "term": "로그부등식",
            "src": "stem",
            "quote": "\\log_{x-3}(2x^2-15x+27)>2"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "-10\\le x\\le 10"
          },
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
    "content": "서답형 3. (서술형) 방사성 물질을 보관하는 곳에는 외부로 방사선 입자가 누출되는 것을 방지하기 위하여 특수 보호막을 설치한다. 어떤 방사선 입자의 $10%$를 막아주는 보호막을 $10$장 설치하였을 때, $10$장째 보호막을 통과한 방사선 입자의 양은 처음 양의 약 몇 $%$인지 풀이 과정과 함께 서술하시오. (단, $\\log 2 = 0.3010$, $\\log 3 = 0.4771$, $\\log 3.48 = 0.5416$으로 계산한다.)",
    "choices": [],
    "answer": "약 $34.8%$",
    "solution": "보호막 $1$장을 통과할 때마다 방사선 입자의 $10%$가 차단되므로 $90%$, 즉 $\\dfrac{9}{10}$가 통과한다. 처음 양을 $A$라 하면 $10$장의 보호막을 통과한 후의 양은 $$A \\times (0.9)^{10}$$ $k = (0.9)^{10}$이라 두고 양변에 상용로그를 취하면 $$\\begin{aligned} \\log k &= 10\\log\\frac{9}{10} = 10(\\log 3^2 - 1) \\ &= 10(2\\log 3 - 1) = 10(2 \\times 0.4771 - 1) \\ &= 10(-0.0458) = -0.458 = -1 + 0.542 \\end{aligned}$$ $\\log 3.48 = 0.5416 \\approx 0.542$이므로 $$\\log k \\approx -1 + \\log 3.48 = \\log 0.348 \\implies k \\approx 0.348$$ 따라서 $10$장째 보호막을 통과한 방사선 입자의 양은 처음 양의 약 $34.8%$이다.",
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
    "difficultyReason": "거듭제곱 감쇠 비율을 상용로그의 지표·가수 분해로 근사 백분율로 환산하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "통과량 비율 $0.9^{10}$에 상용로그를 취해 정수 부분 $-1$과 소수 부분 $0.542$를 구하고 $\\log 3.48=0.5416$과 비교한다.",
    "decisiveStep": "$\\log(0.9^{10})=-0.458=-1+0.542\\approx\\log 0.348$에서 약 $34.8\\%$를 구한다.",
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
            "quote": "처음 양의 약 몇 %인지"
          }
        ],
        "method": [
          {
            "term": "상용로그",
            "src": "solution",
            "quote": "\\log(0.9^{10})=-1+0.542"
          }
        ],
        "given": [
          {
            "term": "상용로그",
            "src": "stem",
            "quote": "\\log 3=0.4771, \\log 3.48=0.5416"
          }
        ],
        "condition": [
          {
            "term": "조건",
            "src": "stem",
            "quote": "10%를 막아주는 보호막 10장"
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
    "questionType": "서술형",
    "score": 6,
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
    "content": "서답형 4. (서술형) 두 함수 $y = \\left(\\dfrac{5}{4}\\right)^{x + 1} + 2$, $y = \\left(\\dfrac{5}{4}\\right)^{x - 2} - 1$의 그래프가 기울기가 $-1$인 직선과 만나는 점을 각각 $\\text{A}$, $\\text{B}$라 하자. 두 점 $\\text{A}$, $\\text{B}$의 중점의 좌표가 $\\left(\\dfrac{5}{2},\\ a\\right)$이고, 원점 $\\text{O}$에 대하여 삼각형 $\\text{OAB}$의 넓이를 $S$라 할 때, $\\dfrac{2S}{a}$의 값을 구하시오.",
    "choices": [],
    "answer": "$\\dfrac{73}{11}$",
    "solution": "점 $\\text{A}$, $\\text{B}$의 $x$좌표를 각각 $x_A$, $x_B$라 하면 중점의 $x$좌표가 $\\dfrac{5}{2}$이므로 $x_A + x_B = 5$, 즉 $x_B = 5 - x_A$이다. 직선 $\\text{AB}$의 기울기가 $-1$이므로 두 점의 좌표 차가 $$\\frac{y_B - y_A}{x_B - x_A} = -1 \\iff x_A + y_A = x_B + y_B$$ 여기에 $x_A = u$, $x_B = 5 - u$와 각 함수식을 대입하면 $$u + \\left(\\frac{5}{4}\\right)^{u + 1} + 2 = (5 - u) + \\left(\\frac{5}{4}\\right)^{3 - u} - 1$$ $$\\left(\\frac{5}{4}\\right)^{u + 1} - \\left(\\frac{5}{4}\\right)^{3 - u} + 2u - 2 = 0$$ 좌변을 $g(u)$라 하면 $u$가 증가할 때 $\\left(\\frac{5}{4}\\right)^{u+1}$, $-\\left(\\frac{5}{4}\\right)^{3-u}$, $2u - 2$가 모두 증가하므로 $g(u)$는 순증가함수이다. $u = 1$일 때 $\\left(\\frac{5}{4}\\right)^2 - \\left(\\frac{5}{4}\\right)^2 + 2 - 2 = 0$이므로 유일한 해는 $u = 1$이다. 따라서 $x_A = 1$, $x_B = 4$이고 $$y_A = \\left(\\frac{5}{4}\\right)^2 + 2 = \\frac{25}{16} + 2 = \\frac{57}{16},\\quad y_B = \\left(\\frac{5}{4}\\right)^2 - 1 = \\frac{25}{16} - 1 = \\frac{9}{16}$$ 중점의 $y$좌표 $a$는 $$a = \\frac{y_A + y_B}{2} = \\frac{\\frac{57}{16} + \\frac{9}{16}}{2} = \\frac{33}{16}$$ 직선 $\\text{AB}$의 방정식은 $y = -(x - 1) + \\dfrac{57}{16} = -x + \\dfrac{73}{16}$, 즉 $16x + 16y - 73 = 0$이다. $\\overline{\\text{AB}} = \\sqrt{3^2 + (-3)^2} = 3\\sqrt{2}$이고 원점 $\\text{O}$에서 직선 $\\text{AB}$까지의 거리는 $d = \\dfrac{73}{16\\sqrt{2}}$이므로 $$S = \\frac{1}{2} \\times 3\\sqrt{2} \\times \\frac{73}{16\\sqrt{2}} = \\frac{219}{32}$$ 따라서 구하는 값은 $$\\frac{2S}{a} = \\frac{\\frac{219}{16}}{\\frac{33}{16}} = \\frac{219}{33} = \\frac{73}{11}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·논증 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동 관계인 두 지수함수와 기울기 $-1$ 직선의 교점 방정식에서 단조성으로 유일해를 찾고 넓이 비를 구하는 최고난도 서술형이다.",
    "level": "상",
    "primaryMethod": "기울기 $-1$ 직선과 중점 조건 $x_A+x_B=5$로 단조증가 방정식 $g(u)=0$의 유일해 $u=1$을 찾아 $A, B$ 좌표를 구하고 넓이 $S$와 중점 $a$를 계산한다.",
    "decisiveStep": "$g(1)=0$ 유일해를 확인해 $A(1,\\frac{57}{16}), B(4,\\frac{9}{16})$을 얻고 $\\frac{2S}{a}=\\frac{73}{11}$을 구한다.",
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
    "integrationPattern": "MULTI_STEP",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "\\frac{2S}{a}의 값을 구하시오."
          }
        ],
        "method": [
          {
            "term": "평행이동",
            "src": "solution",
            "quote": "x축 방향으로 3, y축 방향으로 3"
          },
          {
            "term": "거리",
            "src": "solution",
            "quote": "d=\\frac{73}{16\\sqrt{2}}"
          }
        ],
        "given": [
          {
            "term": "지수함수",
            "src": "stem",
            "quote": "y=(5/4)^{x+1}+2, y=(5/4)^{x-2}-1"
          },
          {
            "term": "직선",
            "src": "stem",
            "quote": "기울기가 -1인 직선"
          }
        ],
        "condition": [
          {
            "term": "좌표",
            "src": "stem",
            "quote": "중점 (\\frac{5}{2}, a)"
          }
        ]
      },
      "steps": []
    },
    "hold": "high2-math1-algebra.json에서 H2-M1-RPM-014의 subUnitKey가 null로 미지정됨"
  }
];
