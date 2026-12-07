window.examTitle = "24_금당고_1학기_중간_고2_대수_유사";
window.examDisplayTitle = "24_금당고_1학기_중간_고2_대수_유사2";

window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "questionType": "객관식",
    "score": 3.8,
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
    "content": "$\\sqrt[3]{-64}$의 값은?",
    "choices": [
      "$-4$",
      "$-2$",
      "$0$",
      "$2$",
      "$4$"
    ],
    "answer": "①",
    "solution": "$-64 = (-4)^3$이므로 $$\\sqrt[3]{-64} = \\sqrt[3]{(-4)^3} = -4$$ 따라서 정답은 ①이다.",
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
    "difficultyReason": "음수의 세제곱근을 직접 계산하는 1단계 기초 문항이다.",
    "primaryMethod": "음수 $-64$를 $(-4)^3$으로 고쳐 홀수 제곱근의 값을 계산한다.",
    "decisiveStep": "$(-4)^3=-64$에서 $\\sqrt[3]{-64}=-4$를 바로 구한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "거듭제곱근",
      "l4": "n제곱근"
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
            "quote": "\\sqrt[3]{(-4)^3}=-4"
          }
        ],
        "given": [
          {
            "term": "거듭제곱근",
            "src": "stem",
            "quote": "\\sqrt[3]{-64}"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-067",
    "problemTypeKey": "PT_H22A_01_ROOT_REAL",
    "templateKey": "TPL_H22A_01_ROOT_REAL_067",
    "standardUnit": "지수와 로그",
    "standardUnitOrder": 1,
    "subUnit": "지수와 로그"
  },
  {
    "id": 2,
    "sourceQid": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "questionType": "객관식",
    "score": 3.8,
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
    "content": "$2^{\\frac{11}{3}} \\times 2^{-\\frac{2}{3}}$의 값은?",
    "choices": [
      "$2$",
      "$4$",
      "$8$",
      "$16$",
      "$32$"
    ],
    "answer": "③",
    "solution": "지수법칙에 의하여 $$2^{\\frac{11}{3}} \\times 2^{-\\frac{2}{3}} = 2^{\\frac{11}{3} - \\frac{2}{3}} = 2^3 = 8$$ 따라서 정답은 ③이다.",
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
    "difficultyReason": "유리수 지수의 덧셈 법칙을 바로 적용하는 1단계 문항이다.",
    "primaryMethod": "밑이 $2$로 같은 거듭제곱의 곱셈에서 지수끼리 더해 계산한다.",
    "decisiveStep": "$\\frac{11}{3}-\\frac{2}{3}=3$으로부터 $2^3=8$을 얻는다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수의 확장",
      "l4": "유리수 지수"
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
            "term": "지수법칙",
            "src": "solution",
            "quote": "2^{\\frac{11}{3}-\\frac{2}{3}}=2^3"
          }
        ],
        "given": [
          {
            "term": "지수",
            "src": "stem",
            "quote": "2^{11/3}\\times 2^{-2/3}"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-069",
    "problemTypeKey": "PT_H22A_01_EXPONENT_EXTENSION",
    "templateKey": "TPL_H22A_01_EXPONENT_EXTENSION_069",
    "standardUnit": "지수와 로그",
    "standardUnitOrder": 1,
    "subUnit": "지수와 로그"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "questionType": "객관식",
    "score": 3.8,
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
    "content": "$\\log_p q \\times \\log_q r \\times \\log_r p$의 값은? (단, $p$, $q$, $r$은 $1$이 아닌 양수)",
    "choices": [
      "$0$",
      "$1$",
      "$\\log_p r$",
      "$\\log_r q$",
      "$\\log_q p$"
    ],
    "answer": "②",
    "solution": "밑변환 공식에 의하여 $$\\log_p q \\times \\log_q r \\times \\log_r p = \\frac{\\log q}{\\log p} \\times \\frac{\\log r}{\\log q} \\times \\frac{\\log p}{\\log r} = 1$$ 따라서 정답은 ②이다.",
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
    "difficultyReason": "로그의 밑변환 공식과 순환 곱 약분을 확인하는 1단계 문항이다.",
    "primaryMethod": "밑변환 공식으로 세 로그를 같은 밑의 분수로 고쳐 분자·분모를 순환 약분한다.",
    "decisiveStep": "$\\frac{\\log q}{\\log p}\\cdot\\frac{\\log r}{\\log q}\\cdot\\frac{\\log p}{\\log r}=1$로 약분한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "밑의 변환"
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
            "quote": "\\frac{\\log q}{\\log p}\\cdot\\frac{\\log r}{\\log q}\\cdot\\frac{\\log p}{\\log r}=1"
          }
        ],
        "given": [
          {
            "term": "로그",
            "src": "stem",
            "quote": "\\log_p q\\times\\log_q r\\times\\log_r p"
          }
        ],
        "condition": [
          {
            "term": "양수",
            "src": "stem",
            "quote": "1이 아닌 양수"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-076",
    "problemTypeKey": "PT_H22A_01_LOG_PROPERTIES",
    "templateKey": "TPL_H22A_01_LOG_PROPERTIES_076",
    "standardUnit": "지수와 로그",
    "standardUnitOrder": 1,
    "subUnit": "지수와 로그"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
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
    "content": "방정식 $\\log_3(x + 8) = \\log_3(2x + 3)$의 해는?",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "⑤",
    "solution": "진수 조건에서 $x + 8 > 0$, $2x + 3 > 0$이므로 $x > -\\dfrac{3}{2}$이다. 양변의 밑이 같으므로 진수끼리 같아야 한다. $$x + 8 = 2x + 3 \\implies x = 5$$ $x = 5 > -\\dfrac{3}{2}$이므로 진수 조건을 만족시킨다. 따라서 정답은 ⑤이다.",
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
    "difficultyReason": "밑이 같은 일차 로그방정식의 진수 비교와 조건 확인을 묻는 1단계 문항이다.",
    "primaryMethod": "진수 조건 $x>-\\frac{3}{2}$을 확인한 뒤 밑이 같은 두 로그의 진수를 등치시킨다.",
    "decisiveStep": "$x+8=2x+3$에서 $x=5$를 구하고 진수 조건을 확인한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그방정식",
      "l4": "진수 조건"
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
            "quote": "해는?"
          }
        ],
        "method": [
          {
            "term": "로그방정식",
            "src": "solution",
            "quote": "x+8=2x+3"
          }
        ],
        "given": [
          {
            "term": "로그방정식",
            "src": "stem",
            "quote": "\\log_3(x+8)=\\log_3(2x+3)"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-089",
    "problemTypeKey": "PT_H22A_03_LOG_EQUATION",
    "templateKey": "TPL_H22A_03_LOG_EQUATION_089",
    "standardUnit": "로그함수",
    "standardUnitOrder": 3,
    "subUnit": "로그함수"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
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
    "content": "다음 중 제$2$사분면의 각은?",
    "choices": [
      "$480^\\circ$",
      "$410^\\circ$",
      "$315^\\circ$",
      "$210^\\circ$",
      "$65^\\circ$"
    ],
    "answer": "①",
    "solution": "각 각을 $360^\\circ \\times n + \\theta$ ($0^\\circ \\le \\theta < 360^\\circ$) 꼴로 나타내면:\n\n\n* ① $480^\\circ = 360^\\circ \\times 1 + 120^\\circ$ ($90^\\circ < 120^\\circ < 180^\\circ \\implies$ 제$2$사분면)\n* ⑤ $65^\\circ$ (제$1$사분면)\n* ④ $210^\\circ$ (제$3$사분면)\n* ③ $315^\\circ$ (제$4$사분면)\n* ② $410^\\circ = 360^\\circ \\times 1 + 50^\\circ$ (제$1$사분면) 따라서 제$2$사분면의 각은 ①이다.",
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
    "difficultyReason": "일반각의 주기를 제거해 사분면을 판별하는 1단계 문항이다.",
    "primaryMethod": "주어진 각에서 $360^\\circ$의 정수배를 빼 동경의 위치가 $90^\\circ$와 $180^\\circ$ 사이인 각을 찾는다.",
    "decisiveStep": "$480^\\circ=360^\\circ+120^\\circ$이 제2사분면에 속함을 확인한다.",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "일반각과 호도법",
      "l4": "일반각"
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
            "quote": "제2사분면의 각은?"
          }
        ],
        "method": [
          {
            "term": "일반각",
            "src": "solution",
            "quote": "480^\\circ=360^\\circ+120^\\circ"
          }
        ],
        "given": [
          {
            "term": "일반각",
            "src": "stem",
            "quote": "480^\\circ, 65^\\circ, 210^\\circ, 315^\\circ, 410^\\circ"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-095",
    "problemTypeKey": "PT_H22A_04_ANGLE_RADIAN",
    "templateKey": "TPL_H22A_04_ANGLE_RADIAN_095",
    "standardUnit": "삼각함수",
    "standardUnitOrder": 4,
    "subUnit": "삼각함수의 기본"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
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
    "content": "각 $\\theta$가 제$3$사분면의 각이고 $\\sin\\theta = -\\dfrac{1}{5}$일 때, $\\cos\\theta$의 값은?",
    "choices": [
      "$-\\dfrac{2\\sqrt{6}}{5}$",
      "$-\\dfrac{\\sqrt{6}}{5}$",
      "$0$",
      "$\\dfrac{\\sqrt{6}}{5}$",
      "$\\dfrac{2\\sqrt{6}}{5}$"
    ],
    "answer": "①",
    "solution": "$\\theta$가 제$3$사분면의 각이므로 $\\cos\\theta < 0$이다. $\\sin^2\\theta + \\cos^2\\theta = 1$에 $\\sin\\theta = -\\dfrac{1}{5}$을 대입하면 $$\\cos\\theta = -\\sqrt{1 - \\left(-\\frac{1}{5}\\right)^2} = -\\sqrt{\\frac{24}{25}} = -\\frac{2\\sqrt{6}}{5}$$ 따라서 정답은 ①이다.",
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
    "difficultyReason": "삼각함수 제곱 관계와 사분면 부호를 바로 적용하는 1단계 문항이다.",
    "primaryMethod": "피타고라스 항등식 $\\sin^2\\theta+\\cos^2\\theta=1$과 제3사분면 음수 부호로 $\\cos\\theta$를 구한다.",
    "decisiveStep": "제3사분면에서 $\\cos\\theta<0$이므로 $-\\frac{2\\sqrt{6}}{5}$를 선택한다.",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 성질",
      "l4": "삼각함수 관계"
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
            "quote": "\\sin\\theta=-\\frac{1}{5}"
          }
        ],
        "condition": [
          {
            "term": "사분면",
            "src": "stem",
            "quote": "제3사분면의 각"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-098",
    "problemTypeKey": "PT_H22A_04_TRIG_DEFINITION",
    "templateKey": "TPL_H22A_04_TRIG_DEFINITION_098",
    "standardUnit": "삼각함수",
    "standardUnitOrder": 4,
    "subUnit": "삼각함수의 기본"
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
    "standardUnitKey": "H22-A-03",
    "subUnitKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "conceptClusterKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "category": "로그함수",
    "tags": [
      "H22-A-03",
      "H22-A-03-LOGARITHMIC_FUNCTION",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "부등식 $(\\log_2 x)^2 - \\log_2 x^5 + 4 < 0$을 만족시키는 자연수 $x$의 개수는?",
    "choices": [
      "$12$",
      "$13$",
      "$14$",
      "$15$",
      "$16$"
    ],
    "answer": "②",
    "solution": "진수 조건에서 $x > 0$이다. $t = \\log_2 x$로 치환하면 $\\log_2 x^5 = 5\\log_2 x = 5t$이므로 $$t^2 - 5t + 4 < 0 \\implies (t - 1)(t - 4) < 0 \\implies 1 < t < 4$$ 즉, $1 < \\log_2 x < 4$이므로 $$2 < x < 16$$ 따라서 만족시키는 자연수 $x$는 $3,\\ 4,\\ \\cdots,\\ 15$로 총 $15 - 3 + 1 = 13$개이므로 정답은 ②이다.",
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
    "difficultyReason": "로그 치환 이차부등식의 해 구간에서 양 끝 등호 제외 자연수 개수를 세는 문항이다.",
    "primaryMethod": "$t=\\log_2 x$로 치환해 이차부등식 $t^2-5t+4<0$을 푼 뒤 $2<x<16$의 자연수 개수를 센다.",
    "decisiveStep": "$1<\\log_2 x<4\\implies 2<x<16$에서 자연수 $3\\sim 15$의 $13$개를 구한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그부등식",
      "l4": "치환"
    },
    "crossConceptKeys": [
      "CC_INEQUALITY_QUADRATIC"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "개수",
            "src": "stem",
            "quote": "자연수 x의 개수는?"
          }
        ],
        "method": [
          {
            "term": "치환",
            "src": "solution",
            "quote": "t=\\log_2 x"
          },
          {
            "term": "로그부등식",
            "src": "solution",
            "quote": "2<x<16"
          }
        ],
        "given": [
          {
            "term": "로그부등식",
            "src": "stem",
            "quote": "(\\log_2 x)^2-\\log_2 x^5+4<0"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "자연수 x"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-092",
    "problemTypeKey": "PT_H22A_03_LOG_INEQUALITY",
    "templateKey": "TPL_H22A_03_LOG_INEQUALITY_092",
    "standardUnit": "로그함수",
    "standardUnitOrder": 3,
    "subUnit": "로그함수"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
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
    "content": "호의 길이가 $6\\pi$, 넓이가 $12\\pi$인 부채꼴의 반지름의 길이를 $r$, 중심각의 크기를 $\\theta$라 할 때, $\\dfrac{\\theta}{r}$의 값은?",
    "choices": [
      "$\\dfrac{3\\pi}{4}$",
      "$\\dfrac{3\\pi}{8}$",
      "$\\dfrac{\\pi}{4}$",
      "$\\dfrac{3\\pi}{16}$",
      "$\\dfrac{\\pi}{8}$"
    ],
    "answer": "②",
    "solution": "부채꼴의 넓이 공식 $S = \\dfrac{1}{2}rl$에 $l = 6\\pi$, $S = 12\\pi$를 대입하면 $$12\\pi = \\frac{1}{2} \\cdot r \\cdot 6\\pi = 3\\pi r \\implies r = 4$$ 호의 길이 공식 $l = r\\theta$에서 $$6\\pi = 4\\theta \\implies \\theta = \\frac{3}{2}\\pi$$ 따라서 $$\\frac{\\theta}{r} = \\frac{\\frac{3}{2}\\pi}{4} = \\frac{3\\pi}{8}$$ 따라서 정답은 ②이다.",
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
    "difficultyReason": "부채꼴의 호의 길이와 넓이 공식으로 반지름과 중심각을 역산하는 2단계 문항이다.",
    "primaryMethod": "넓이 $S=\\frac{1}{2}rl$로 반지름 $r=4$를 구하고 $l=r\\theta$로 중심각 $\\theta=\\frac{3}{2}\\pi$를 구해 나눈다.",
    "decisiveStep": "$r=4, \\theta=\\frac{3}{2}\\pi$에서 $\\frac{\\theta}{r}=\\frac{3\\pi}{8}$을 계산한다.",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "일반각과 호도법",
      "l4": "호도법"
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
            "quote": "\\frac{\\theta}{r}의 값은?"
          }
        ],
        "method": [
          {
            "term": "부채꼴",
            "src": "solution",
            "quote": "S=\\frac{1}{2}rl, l=r\\theta"
          }
        ],
        "given": [
          {
            "term": "부채꼴",
            "src": "stem",
            "quote": "호의 길이 6\\pi, 넓이 12\\pi"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-096",
    "problemTypeKey": "PT_H22A_04_ANGLE_RADIAN",
    "templateKey": "TPL_H22A_04_ANGLE_RADIAN_096",
    "standardUnit": "삼각함수",
    "standardUnitOrder": 4,
    "subUnit": "삼각함수의 기본"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "questionType": "객관식",
    "score": 4.2,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_EQUATION",
    "conceptClusterKey": "H22_A_04_TRIGONOMETRIC_EQUATION",
    "category": "삼각함수",
    "tags": [
      "H22-A-04",
      "H22-A-04-TRIGONOMETRIC_EQUATION",
      "H22-A-04-TRIGONOMETRIC_EQUATION"
    ],
    "content": "$0 \\le x < 2\\pi$에서 방정식 $2\\sin^2 x - 3\\sin x + 1 = 0$의 모든 해의 합은?",
    "choices": [
      "$\\dfrac{3}{2}\\pi$",
      "$2\\pi$",
      "$\\dfrac{5}{2}\\pi$",
      "$3\\pi$",
      "$\\dfrac{7}{2}\\pi$"
    ],
    "answer": "①",
    "solution": "주어진 방정식을 인수분해하면 $$(2\\sin x - 1)(\\sin x - 1) = 0 \\implies \\sin x = \\frac{1}{2} \\text{ 또는 } \\sin x = 1$$ $0 \\le x < 2\\pi$에서:\n\n\n* $\\sin x = \\dfrac{1}{2}$의 해: $x = \\dfrac{\\pi}{6},\\ \\dfrac{5}{6}\\pi$\n* $\\sin x = 1$의 해: $x = \\dfrac{\\pi}{2}$ 따라서 모든 해의 합은 $$\\frac{\\pi}{6} + \\frac{5}{6}\\pi + \\frac{\\pi}{2} = \\frac{3}{2}\\pi$$ 따라서 정답은 ①이다.",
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
    "difficultyReason": "사인 이차 삼각방정식의 세 근을 $[0, 2\\pi)$에서 구해 합산하는 2단계 문항이다.",
    "primaryMethod": "이차 삼각방정식 $2\\sin^2 x-3\\sin x+1=0$을 인수분해해 $[0, 2\\pi)$에서 $\\sin x=\\frac{1}{2}, 1$의 해를 모두 구해 더한다.",
    "decisiveStep": "$\\frac{\\pi}{6}+\\frac{5}{6}\\pi+\\frac{\\pi}{2}=\\frac{3}{2}\\pi$를 계산한다.",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각방정식·부등식",
      "l4": "주기 구간의 해"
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
            "term": "삼각방정식",
            "src": "solution",
            "quote": "(2\\sin x-1)(\\sin x-1)=0"
          }
        ],
        "given": [
          {
            "term": "삼각방정식",
            "src": "stem",
            "quote": "2\\sin^2 x-3\\sin x+1=0"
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
    "rpmPrimaryRecordId": "H2-M1-RPM-102",
    "problemTypeKey": "PT_H22A_04_TRIG_EQUATION",
    "templateKey": "TPL_H22A_04_TRIG_EQUATION_102",
    "standardUnit": "삼각함수",
    "standardUnitOrder": 4,
    "subUnit": "삼각방정식과 부등식"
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
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_EQUATION",
    "conceptClusterKey": "H22_A_04_TRIGONOMETRIC_EQUATION",
    "category": "삼각함수",
    "tags": [
      "H22-A-04",
      "H22-A-04-TRIGONOMETRIC_EQUATION",
      "H22-A-04-TRIGONOMETRIC_EQUATION"
    ],
    "content": "$0 \\le x \\le \\dfrac{\\pi}{2}$에서 부등식 $\\tan\\left(x + \\dfrac{\\pi}{6}\\right) \\ge \\dfrac{\\sqrt{3}}{3}$의 해가 $\\alpha \\le x < \\beta$일 때, $\\tan(\\beta - \\alpha)$의 값은?",
    "choices": [
      "$\\dfrac{\\sqrt{3}}{3}$",
      "$1$",
      "$\\sqrt{3}$",
      "$2$",
      "$2\\sqrt{3}$"
    ],
    "answer": "③",
    "solution": "$t = x + \\dfrac{\\pi}{6}$이라 하면 $0 \\le x \\le \\dfrac{\\pi}{2}$에서 $$\\frac{\\pi}{6} \\le t \\le \\frac{2}{3}\\pi$$ 이 범위에서 $\\tan t \\ge \\dfrac{\\sqrt{3}}{3}$을 만족시키는 $t$의 범위는 점근선 $t = \\dfrac{\\pi}{2}$를 경계로 $$\\frac{\\pi}{6} \\le t < \\frac{\\pi}{2}$$ 즉, $\\dfrac{\\pi}{6} \\le x + \\dfrac{\\pi}{6} < \\dfrac{\\pi}{2}$이므로 $0 \\le x < \\dfrac{\\pi}{3}$이다. 따라서 $\\alpha = 0$, $\\beta = \\dfrac{\\pi}{3}$이므로 $$\\tan(\\beta - \\alpha) = \\tan\\frac{\\pi}{3} = \\sqrt{3}$$ 따라서 정답은 ③이다.",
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
    "difficultyReason": "탄젠트 함수의 점근선 경계를 포함하지 않는 구간과 치환 범위를 정확히 처리하는 문항이다.",
    "primaryMethod": "$t=x+\\frac{\\pi}{6}$ 치환 구간 $[\\frac{\\pi}{6}, \\frac{2}{3}\\pi]$에서 탄젠트 점근선 $t=\\frac{\\pi}{2}$에 유의해 부등식을 푼다.",
    "decisiveStep": "$\\frac{\\pi}{6}\\le t<\\frac{\\pi}{2}\\implies 0\\le x<\\frac{\\pi}{3}$을 얻어 $\\tan\\frac{\\pi}{3}=\\sqrt{3}$을 구한다.",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각방정식·부등식",
      "l4": "주기 구간의 해"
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
            "quote": "\\tan(\\beta-\\alpha)의 값은?"
          }
        ],
        "method": [
          {
            "term": "치환",
            "src": "solution",
            "quote": "t=x+\\frac{\\pi}{6}"
          },
          {
            "term": "점근선",
            "src": "solution",
            "quote": "t=\\frac{\\pi}{2}"
          }
        ],
        "given": [
          {
            "term": "삼각부등식",
            "src": "stem",
            "quote": "\\tan(x+\\frac{\\pi}{6})\\ge\\frac{\\sqrt{3}}{3}"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "0\\le x\\le\\frac{\\pi}{2}"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-101",
    "problemTypeKey": "PT_H22A_04_TRIG_EQUATION",
    "templateKey": "TPL_H22A_04_TRIG_EQUATION_101",
    "standardUnit": "삼각함수",
    "standardUnitOrder": 4,
    "subUnit": "삼각방정식과 부등식"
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
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_LOG",
    "category": "지수",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "자연수 $n$ ($n \\ge 2$)에 대하여 $-n^2 + 11n - 18$의 $n$제곱근 중에서 실수인 것의 개수를 $f(n)$이라 할 때, $f(n) + f(n + 1) = 3$을 만족시키는 모든 자연수 $n$의 값의 합은?",
    "choices": [
      "$30$",
      "$33$",
      "$34$",
      "$35$",
      "$36$"
    ],
    "answer": "②",
    "solution": "$A(n) = -n^2 + 11n - 18 = -(n - 2)(n - 9)$라 하자.\n\n\n* $n$이 홀수이면 $A(n)$의 부호에 관계없이 $f(n) = 1$이다.\n* $n$이 짝수이면 $A(n) > 0$일 때 $f(n) = 2$, $A(n) = 0$일 때 $f(n) = 1$, $A(n) < 0$일 때 $f(n) = 0$이다. 따라서 $n \\ge 2$에 대하여 $f(n)$의 값을 구하면: $$f(2) = 1,\\ f(3) = 1,\\ f(4) = 2,\\ f(5) = 1,\\ f(6) = 2,\\ f(7) = 1,\\ f(8) = 2,\\ f(9) = 1$$ ($n \\ge 10$인 짝수는 $f(n) = 0$, 홀수는 $f(n) = 1$이므로 $f(n) + f(n+1) \\le 1$) 그러므로 $f(n) + f(n + 1) = 3$이 되려면 인접한 두 항이 $1$과 $2$여야 하므로 $$n \\in {3,\\ 4,\\ 5,\\ 6,\\ 7,\\ 8}$$ 따라서 구하는 모든 자연수 $n$의 값의 합은 $$3 + 4 + 5 + 6 + 7 + 8 = 33$$ 따라서 정답은 ②이다.",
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
    "difficultyReason": "이차식의 부호 변화와 $n$의 홀짝성에 따른 실수 $n$제곱근 개수 변화를 이웃 항 합 조건과 결합한 문항이다.",
    "primaryMethod": "$-n^2+11n-18=-(n-2)(n-9)$의 부호와 $n$의 홀짝성으로 $f(n)$을 표로 구한 뒤 $f(n)+f(n+1)=3$인 $n$을 찾는다.",
    "decisiveStep": "짝수 $n=4,6,8$에서 $f(n)=2$가 되어 $n=3,4,5,6,7,8$의 합 $33$을 얻는다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "거듭제곱근",
      "l4": "실수 조건"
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
            "quote": "모든 자연수 n의 값의 합은?"
          }
        ],
        "method": [
          {
            "term": "거듭제곱근",
            "src": "solution",
            "quote": "n 홀수이면 f(n)=1, 짝수이고 양수이면 f(n)=2"
          }
        ],
        "given": [
          {
            "term": "거듭제곱근",
            "src": "stem",
            "quote": "-n^2+11n-18의 n제곱근"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "n\\ge 2"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-068",
    "problemTypeKey": "PT_H22A_01_ROOT_REAL",
    "templateKey": "TPL_H22A_01_ROOT_REAL_068",
    "standardUnit": "지수와 로그",
    "standardUnitOrder": 1,
    "subUnit": "지수와 로그"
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
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_LOG",
    "category": "지수",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "두 자연수 $n$, $m$에 대하여 $n \\times \\left(\\dfrac{\\sqrt[5]{5}}{\\sqrt[5]{2}}\\right)^m$이 자연수일 때, $m + n$의 최솟값은?",
    "choices": [
      "$15$",
      "$13$",
      "$11$",
      "$9$",
      "$7$"
    ],
    "answer": "⑤",
    "solution": "주어진 식을 지수로 나타내면 $$n \\times \\left(\\frac{5}{2}\\right)^{\\frac{m}{5}}$$ $5$와 $2$는 서로소이고 $n$이 자연수이므로 이 식이 자연수가 되려면 $\\dfrac{m}{5}$이 자연수여야 한다. $m = 5k$ ($k$는 자연수)라 두면 $$n \\times \\left(\\frac{5}{2}\\right)^k = \\frac{n \\cdot 5^k}{2^k}$$ 이 값이 자연수가 되려면 $n$은 $2^k$의 배수여야 하므로 자연수 $n$의 최솟값은 $2^k$이다. 따라서 $m + n \\ge 5k + 2^k$이고, $k = 1$일 때 $m = 5$, $n = 2$로 최솟값 $$5 + 2 = 7$$ 을 갖는다. 따라서 정답은 ⑤이다.",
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
    "difficultyReason": "분수 거듭제곱이 자연수가 되는 지수 배수 조건과 분모 소인수 상쇄 조건을 함께 다루는 문항이다.",
    "primaryMethod": "$n(\\frac{5}{2})^{m/5}$이 자연수일 조건으로부터 $m=5k$, $n\\ge 2^k$를 도출해 $m+n$의 최솟값을 구한다.",
    "decisiveStep": "$k=1$일 때 $m=5, n=2$로 $m+n=7$이 최소임을 확인한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수의 확장",
      "l4": "유리수 지수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "m+n의 최솟값은?"
          }
        ],
        "method": [
          {
            "term": "유리수",
            "src": "solution",
            "quote": "\\frac{m}{5}이 자연수"
          },
          {
            "term": "지수",
            "src": "solution",
            "quote": "n은 2^k의 배수"
          }
        ],
        "given": [
          {
            "term": "거듭제곱근",
            "src": "stem",
            "quote": "n\\times(\\frac{\\sqrt[5]{5}}{\\sqrt[5]{2}})^m"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "두 자연수 n, m"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-068",
    "problemTypeKey": "",
    "templateKey": "",
    "standardUnit": "지수와 로그",
    "standardUnitOrder": 1,
    "subUnit": "지수와 로그"
  },
  {
    "id": 13,
    "sourceQid": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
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
    "content": "양수 $k$에 대하여 $2 \\le x \\le 4$에서 함수 $y = \\log_3(x^2 - 2kx + k^2 + 5) + 1$의 최솟값은 $3$, 최댓값은 $M$일 때, $k + 3^M$의 값은?",
    "choices": [
      "$57$",
      "$60$",
      "$63$",
      "$66$",
      "$69$"
    ],
    "answer": "⑤",
    "solution": "진수를 완전제곱식으로 정리하면 $$y = \\log_3\\big((x - k)^2 + 5\\big) + 1$$ 밑이 $3 > 1$이므로 $2 \\le x \\le 4$에서 $y$의 최솟값이 $3$이 되려면 진수 $(x - k)^2 + 5$의 최솟값이 $3^{3 - 1} = 9$, 즉 $(x - k)^2$의 최솟값이 $4$여야 한다. 구간 $[2,\\ 4]$에서 $|x - k|$의 최솟값이 $2$이고 $k > 0$이므로 $$k - 4 = 2 \\implies k = 6$$ ($k = 0$은 양수 조건에 맞지 않고, $2 \\le k \\le 4$이면 최솟값이 $0$이 된다.) $k = 6$일 때 $2 \\le x \\le 4$에서 진수의 최댓값은 $x = 2$에서 $(2 - 6)^2 + 5 = 21$이므로 $$M = \\log_3 21 + 1 \\implies 3^M = 3 \\times 21 = 63$$ 따라서 $k + 3^M = 6 + 63 = 69$이므로 정답은 ⑤이다.",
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
    "difficultyReason": "미지수 축 $k$를 포함하는 이차식 합성 로그함수의 닫힌구간 최대·최소를 역산하는 문항이다.",
    "primaryMethod": "진수를 $(x-k)^2+5$로 정리하고 구간 $[2,4]$에서의 최솟값 $9$로부터 $k=6$을 결정한 뒤 최댓값 $M$을 구한다.",
    "decisiveStep": "$|x-k|$의 최솟값이 $2$인 양수 $k=6$을 구해 $3^M=3\\times 21=63$을 얻는다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 활용",
      "l4": "최대·최소"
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
            "quote": "k+3^M의 값은?"
          }
        ],
        "method": [
          {
            "term": "최솟값",
            "src": "solution",
            "quote": "(x-k)^2+5\\ge 9"
          },
          {
            "term": "최댓값",
            "src": "solution",
            "quote": "M=\\log_3 21+1"
          }
        ],
        "given": [
          {
            "term": "로그함수",
            "src": "stem",
            "quote": "y=\\log_3(x^2-2kx+k^2+5)+1"
          }
        ],
        "condition": [
          {
            "term": "양수",
            "src": "stem",
            "quote": "양수 k"
          },
          {
            "term": "범위",
            "src": "stem",
            "quote": "2\\le x\\le 4"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-093",
    "problemTypeKey": "PT_FUNCTION_EXTREMUM",
    "templateKey": "TPL_FUNCTION_EXTREMUM_PARAMETER_MODEL",
    "standardUnit": "로그함수",
    "standardUnitOrder": 3,
    "subUnit": "로그함수"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "questionType": "객관식",
    "score": 4.6,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "conceptClusterKey": "H22_A_04_TRIGONOMETRIC_GRAPH",
    "category": "삼각함수의 그래프",
    "tags": [
      "H22-A-04",
      "H22-A-04-TRIGONOMETRIC_GRAPH",
      "H22-A-04-TRIGONOMETRIC_GRAPH"
    ],
    "content": "두 양수 $a$, $b$에 대하여 곡선 $y = a\\sin\\dfrac{\\pi}{b}x$ ($0 \\le x \\le 3b$)이 직선 $y = a$와 만나는 서로 다른 두 점을 $\\text{A}$, $\\text{B}$라 하자.\n\n삼각형 $\\text{OAB}$의 넓이가 $6$이고 직선 $\\text{OA}$의 기울기와 직선 $\\text{OB}$의 기울기의 곱이 $\\dfrac{9}{5}$일 때, $a + b$의 값은? (단, $\\text{O}$는 원점이다.)",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "①",
    "solution": "$y = a\\sin\\dfrac{\\pi}{b}x$ ($0 \\le x \\le 3b$)의 주기는 $2b$이고, 직선 $y = a$와 만나는 점은 $\\sin\\dfrac{\\pi}{b}x = 1$일 때이므로 $$\\frac{\\pi}{b}x = \\frac{\\pi}{2},\\ \\frac{5}{2}\\pi \\implies x = \\frac{b}{2},\\ \\frac{5}{2}b$$ 따라서 두 교점은 $\\text{A}\\left(\\dfrac{b}{2},\\ a\\right)$, $\\text{B}\\left(\\dfrac{5}{2}b,\\ a\\right)$이다. 삼각형 $\\text{OAB}$의 밑변 $\\overline{\\text{AB}} = \\dfrac{5}{2}b - \\dfrac{b}{2} = 2b$, 높이는 $a$이므로 넓이는 $$\\frac{1}{2} \\cdot 2b \\cdot a = ab = 6$$ 또한 두 직선 $\\text{OA}$, $\\text{OB}$의 기울기의 곱이 $\\dfrac{9}{5}$이므로 $$\\frac{a}{\\frac{b}{2}} \\cdot \\frac{a}{\\frac{5}{2}b} = \\frac{4a^2}{5b^2} = \\frac{9}{5} \\implies \\frac{a^2}{b^2} = \\frac{9}{4}$$ $a > 0$, $b > 0$이므로 $a = \\dfrac{3}{2}b$이다. 이를 $ab = 6$에 대입하면 $$\\frac{3}{2}b^2 = 6 \\implies b^2 = 4 \\implies b = 2,\\quad a = 3$$ 따라서 $a + b = 3 + 2 = 5$이므로 정답은 ①이다.",
    "questionPlan": {
      "status": "UNSUPPORTED",
      "reason": "0<=x<=3b에서 y=a*sin(pi*x/b)의 그래프와 직선 y=a의 두 접점 A, B 및 삼각형 OAB를 나타낸 그림이 필요함",
      "target": "0<=x<=3b 구간에서 사인 곡선 y=a*sin(pi*x/b)의 두 최댓값 점 A, B가 직선 y=a와 접하고 원점 O와 삼각형 OAB를 이루는 그래프"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "주기 2b로부터 A, B 좌표를 구해 넓이·기울기 곱 연립으로 완결됨"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사인 곡선과 최댓값 수평선의 두 교점 좌표를 미지수 $a,b$로 표현해 기하 조건과 연립하는 문항이다.",
    "primaryMethod": "사인 함수의 최댓값 지점 $A(\\frac{b}{2},a)$, $B(\\frac{5}{2}b,a)$ 좌표를 세우고 삼각형 넓이 $ab=6$과 기울기 곱 $\\frac{4a^2}{5b^2}=\\frac{9}{5}$를 연립한다.",
    "decisiveStep": "$\\frac{a}{b}=\\frac{3}{2}$과 $ab=6$을 연립해 $b=2, a=3$을 얻는다.",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "그래프 활용",
      "l4": "교점"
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
            "quote": "a+b의 값은?"
          }
        ],
        "method": [
          {
            "term": "교점",
            "src": "solution",
            "quote": "A(\\frac{b}{2}, a), B(\\frac{5}{2}b, a)"
          },
          {
            "term": "넓이",
            "src": "solution",
            "quote": "ab=6"
          }
        ],
        "given": [
          {
            "term": "삼각함수",
            "src": "stem",
            "quote": "y=a\\sin\\frac{\\pi}{b}x"
          },
          {
            "term": "직선",
            "src": "stem",
            "quote": "y=a"
          }
        ],
        "condition": [
          {
            "term": "양수",
            "src": "stem",
            "quote": "두 양수 a, b"
          },
          {
            "term": "범위",
            "src": "stem",
            "quote": "0\\le x\\le 3b"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-107",
    "problemTypeKey": "",
    "templateKey": "",
    "standardUnit": "삼각함수",
    "standardUnitOrder": 4,
    "subUnit": "삼각함수의 그래프"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "questionType": "객관식",
    "score": 4.6,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_EQUATION",
    "conceptClusterKey": "H22_A_04_TRIGONOMETRIC_EQUATION",
    "category": "삼각함수",
    "tags": [
      "H22-A-04",
      "H22-A-04-TRIGONOMETRIC_EQUATION",
      "H22-A-04-TRIGONOMETRIC_EQUATION"
    ],
    "content": "$-a \\le x \\le a$에서 방정식 $$\\sin^2\\left(x + \\frac{\\pi}{2}\\right) - 3\\sin^2 x = 0$$ 이 서로 다른 $6$개의 근을 갖도록 하는 양수 $a$의 최솟값은 $\\dfrac{q}{p}\\pi$이다. $p + q$의 값은? (단, $p$와 $q$는 서로소인 자연수이다.)",
    "choices": [
      "$9$",
      "$11$",
      "$13$",
      "$15$",
      "$17$"
    ],
    "answer": "③",
    "solution": "$\\sin\\left(x + \\dfrac{\\pi}{2}\\right) = \\cos x$이고 $\\sin^2 x = 1 - \\cos^2 x$이므로 주어진 방정식은 $$\\cos^2 x - 3(1 - \\cos^2 x) = 0 \\implies 4\\cos^2 x = 3 \\implies \\cos x = \\pm\\frac{\\sqrt{3}}{2}$$ $y = \\cos x$는 우함수이므로 방정식 $\\cos x = \\pm\\dfrac{\\sqrt{3}}{2}$의 해는 $x = 0$에 대하여 대칭이다. ($x = 0$은 해가 아니다.) $x > 0$인 해를 작은 것부터 차례로 나열하면 $$x = \\frac{\\pi}{6},\\ \\frac{5}{6}\\pi,\\ \\frac{7}{6}\\pi,\\ \\frac{11}{6}\\pi,\\ \\cdots$$ 따라서 $-a \\le x \\le a$에서 서로 다른 $6$개의 근을 가지려면 양수 근 $3$개($\\frac{\\pi}{6},\\ \\frac{5}{6}\\pi,\\ \\frac{7}{6}\\pi$)와 음수 근 $3$개($-\\frac{\\pi}{6},\\ -\\frac{5}{6}\\pi,\\ -\\frac{7}{6}\\pi$)가 포함되어야 하므로 $$\\frac{7}{6}\\pi \\le a < \\frac{11}{6}\\pi$$ 양수 $a$의 최솟값은 $\\dfrac{7}{6}\\pi$이므로 $p = 6$, $q = 7$이다. 따라서 $p + q = 6 + 7 = 13$이므로 정답은 ③이다.",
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
    "difficultyReason": "각 변환과 제곱 관계로 코사인 방정식을 얻고 대칭 구간 $[-a, a]$에서 근 $6$개 경계를 찾는 문항이다.",
    "primaryMethod": "$\\sin(x+\\frac{\\pi}{2})=\\cos x$와 $\\sin^2 x=1-\\cos^2 x$로 방정식을 $\\cos x=\\pm\\frac{\\sqrt{3}}{2}$로 바꾼 뒤 우함수 대칭성으로 $6$개 근의 경계를 정한다.",
    "decisiveStep": "양수 근 $3$개째인 $\\frac{7}{6}\\pi$가 구간 끝 $a$의 최솟값이 됨을 확인해 $p+q=13$을 얻는다.",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각방정식·부등식",
      "l4": "주기 구간의 해"
    },
    "crossConceptKeys": [
      "CC_TRIGONOMETRIC_IDENTITY"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "p+q의 값은?"
          }
        ],
        "method": [
          {
            "term": "삼각함수의상호관계",
            "src": "solution",
            "quote": "\\sin^2 x=1-\\cos^2 x"
          },
          {
            "term": "삼각방정식",
            "src": "solution",
            "quote": "\\cos x=\\pm\\frac{\\sqrt{3}}{2}"
          }
        ],
        "given": [
          {
            "term": "삼각방정식",
            "src": "stem",
            "quote": "\\sin^2(x+\\frac{\\pi}{2})-3\\sin^2 x=0"
          }
        ],
        "condition": [
          {
            "term": "개수",
            "src": "stem",
            "quote": "서로 다른 6개의 근"
          },
          {
            "term": "양수",
            "src": "stem",
            "quote": "양수 a"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-102",
    "problemTypeKey": "PT_H22A_04_TRIG_EQUATION",
    "templateKey": "TPL_H22A_04_TRIG_EQUATION_102",
    "standardUnit": "삼각함수",
    "standardUnitOrder": 4,
    "subUnit": "삼각방정식과 부등식"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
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
      "H22-A-02-EXPONENTIAL_FUNCTION"
    ],
    "content": "점 $\\text{A}(6,\\ 0)$을 지나는 직선 $y = -x + 6$이 두 곡선 $y = a^x$, $y = \\log_a x$와 만나는 점을 각각 $\\text{B}$, $\\text{C}$라 하고, 점 $\\text{B}$를 지나고 $y$축에 수직인 직선이 곡선 $y = \\log_a x$와 만나는 점을 $\\text{D}$라 하자. $\\overline{\\text{BC}} : \\overline{\\text{CA}} = 1 : 1$일 때, 삼각형 $\\text{BCD}$의 넓이는? (단, $a > 1$)",
    "choices": [
      "$7$",
      "$10$",
      "$12$",
      "$14$",
      "$16$"
    ],
    "answer": "④",
    "solution": "두 함수 $y = a^x$와 $y = \\log_a x$는 직선 $y = x$에 대하여 서로 대칭이고, 직선 $y = -x + 6$도 직선 $y = x$에 대하여 대칭이다. 따라서 점 $\\text{B}$의 좌표를 $(t,\\ 6 - t)$ ($t < 3$)라 하면 점 $\\text{C}$의 좌표는 $(6 - t,\\ t)$이다. 점 $\\text{A}(6,\\ 0)$과 $\\text{B}$, $\\text{C}$가 한 직선 위에 있고 $\\overline{\\text{BC}} : \\overline{\\text{CA}} = 1 : 1$이므로 $x$좌표의 차를 비교하면 $$(6 - t) - t = 6 - (6 - t) \\implies 6 - 2t = t \\implies t = 2$$ 즉, $\\text{B}(2,\\ 4)$, $\\text{C}(4,\\ 2)$이다. 점 $\\text{B}(2,\\ 4)$가 곡선 $y = a^x$ 위의 점이므로 $a^2 = 4$이고, $a > 1$이므로 $a = 2$이다. 점 $\\text{D}$는 직선 $y = 4$와 곡선 $y = \\log_2 x$의 교점이므로 $\\log_2 x = 4 \\implies x = 2^4 = 16$, 즉 $\\text{D}(16,\\ 4)$이다. 따라서 삼각형 $\\text{BCD}$의 넓이는 $$\\frac{1}{2} \\times (16 - 2) \\times (4 - 2) = \\frac{1}{2} \\times 14 \\times 2 = 14$$ 따라서 정답은 ④이다.",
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
    "difficultyReason": "지수·로그 역함수 대칭과 선분 내분비로 좌표를 구해 삼각형 넓이를 계산하는 문항이다.",
    "primaryMethod": "$y=x$ 대칭성으로 $B(t,6-t), C(6-t,t)$를 두고 $\\overline{BC}:\\overline{CA}=1:1$에서 $t=2, a=2$를 구한 뒤 $D(16,4)$를 찾아 삼각형 넓이를 계산한다.",
    "decisiveStep": "$B(2,4), C(4,2), D(16,4)$ 좌표를 모두 구해 넓이 $\\frac{1}{2}\\cdot 14\\cdot 2=14$를 얻는다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 활용",
      "l4": "그래프 교점"
    },
    "crossConceptKeys": [
      "CC_INVERSE_GRAPH_SYMMETRY",
      "CC_TRIANGLE_AREA"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "삼각형 BCD의 넓이는?"
          }
        ],
        "method": [
          {
            "term": "역함수",
            "src": "solution",
            "quote": "B(t,6-t), C(6-t,t)"
          },
          {
            "term": "넓이",
            "src": "solution",
            "quote": "\\frac{1}{2}(16-2)(4-2)=14"
          }
        ],
        "given": [
          {
            "term": "지수함수",
            "src": "stem",
            "quote": "y=a^x"
          },
          {
            "term": "로그함수",
            "src": "stem",
            "quote": "y=\\log_a x"
          },
          {
            "term": "직선",
            "src": "stem",
            "quote": "y=-x+6"
          }
        ],
        "condition": [
          {
            "term": "조건",
            "src": "stem",
            "quote": "\\overline{BC}:\\overline{CA}=1:1"
          },
          {
            "term": "범위",
            "src": "stem",
            "quote": "a>1"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-094",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_DISTANCE_RATIO",
    "standardUnit": "로그함수",
    "standardUnitOrder": 3,
    "subUnit": "로그함수"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "questionType": "객관식",
    "score": 4.8,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "conceptClusterKey": "H22_A_04_TRIGONOMETRIC_GRAPH",
    "category": "삼각함수의 그래프",
    "tags": [
      "H22-A-04",
      "H22-A-04-TRIGONOMETRIC_GRAPH",
      "H22-A-04-TRIGONOMETRIC_GRAPH"
    ],
    "content": "닫힌구간 $[0,\\ 2\\pi]$에서 정의된 함수 $f(x)$는 $$f(x) = \\begin{cases} \\cos x & \\left(0 \\le x \\le \\dfrac{k}{4}\\pi\\right) \\\\[6pt] 2\\cos\\left(\\dfrac{k}{4}\\pi\\right) - \\cos x & \\left(\\dfrac{k}{4}\\pi < x \\le 2\\pi\\right) \\end{cases}$$ 이다. 곡선 $y = f(x)$와 직선 $y = \\cos\\left(\\dfrac{k}{4}\\pi\\right)$의 교점의 개수를 $a_k$라 할 때, $a_1 + a_2 + a_3 + a_4 + a_5 + a_6 + a_7$의 값은?",
    "choices": [
      "$10$",
      "$11$",
      "$12$",
      "$13$",
      "$14$"
    ],
    "answer": "④",
    "solution": "직선 $y = \\cos\\left(\\dfrac{k}{4}\\pi\\right)$와 곡선 $y = f(x)$의 교점은:\n\n\n* $0 \\le x \\le \\dfrac{k}{4}\\pi$일 때: $\\cos x = \\cos\\left(\\dfrac{k}{4}\\pi\\right)$\n* $\\dfrac{k}{4}\\pi < x \\le 2\\pi$일 때: $2\\cos\\left(\\dfrac{k}{4}\\pi\\right) - \\cos x = \\cos\\left(\\dfrac{k}{4}\\pi\\right) \\iff \\cos x = \\cos\\left(\\dfrac{k}{4}\\pi\\right)$ 즉, 두 구간 모두에서 방정식 $\\cos x = \\cos\\left(\\dfrac{k}{4}\\pi\\right)$ ($0 \\le x \\le 2\\pi$)의 실근의 개수를 세면 된다. $k = 1,\\ 2,\\ \\cdots,\\ 7$에 대하여:\n* $k \\in {1,\\ 2,\\ 3,\\ 5,\\ 6,\\ 7}$일 때: $-1 < \\cos\\left(\\dfrac{k}{4}\\pi\\right) < 1$이므로 $[0,\\ 2\\pi]$에서 교점은 $2$개이다. ($a_k = 2$)\n* $k = 4$일 때: $\\cos\\pi = -1$이므로 $[0,\\ 2\\pi]$에서 $x = \\pi$ 하나뿐이다. ($a_4 = 1$) 따라서 구하는 합은 $$a_1 + a_2 + a_3 + a_4 + a_5 + a_6 + a_7 = 2 + 2 + 2 + 1 + 2 + 2 + 2 = 13$$ 따라서 정답은 ④이다.",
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
    "difficultyReason": "구간별 선대칭 변형 함수와 수평선의 교점 방정식이 원래 코사인 방정식으로 환원됨을 간파하는 문항이다.",
    "primaryMethod": "대칭 접힘 식 $2\\cos(\\frac{k}{4}\\pi)-\\cos x=\\cos(\\frac{k}{4}\\pi)$가 결국 $\\cos x=\\cos(\\frac{k}{4}\\pi)$와 동치임을 밝혀 $k=1\\sim 7$별 교점 수를 센다.",
    "decisiveStep": "$k=4$일 때만 $\\cos\\pi=-1$로 교점이 $1$개이고 나머지 $6$개 값은 모두 $2$개임을 확인해 합 $13$을 얻는다.",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "그래프 활용",
      "l4": "교점"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "a_1+\\cdots+a_7의 값은?"
          }
        ],
        "method": [
          {
            "term": "대칭성",
            "src": "solution",
            "quote": "2\\cos(\\frac{k}{4}\\pi)-\\cos x=\\cos(\\frac{k}{4}\\pi)\\iff\\cos x=\\cos(\\frac{k}{4}\\pi)"
          }
        ],
        "given": [
          {
            "term": "삼각함수",
            "src": "stem",
            "quote": "f(x)"
          },
          {
            "term": "직선",
            "src": "stem",
            "quote": "y=\\cos(\\frac{k}{4}\\pi)"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "0\\le x\\le 2\\pi"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-107",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_ABSOLUTE_PIECEWISE",
    "standardUnit": "삼각함수",
    "standardUnitOrder": 4,
    "subUnit": "삼각함수의 그래프"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "questionType": "단답형",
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
    "content": "함수 $y = \\log_3 x$의 그래프를 $y$축의 방향으로 $-2$만큼 평행이동한 후 $x$축에 대하여 대칭이동한 그래프가 함수 $y = \\log_a bx$의 그래프와 일치할 때, $a + b$의 값을 구하시오. (단, $a \\neq 1$, $a > 0$, $b > 0$이고 $a$, $b$는 상수이다.)",
    "choices": [],
    "answer": "$\\dfrac{4}{9}$",
    "solution": "함수 $y = \\log_3 x$의 그래프를 $y$축의 방향으로 $-2$만큼 평행이동하면 $$y = \\log_3 x - 2$$ 이를 $x$축에 대하여 대칭이동하면 $y$ 대신 $-y$를 대입하므로 $$-y = \\log_3 x - 2 \\iff y = -\\log_3 x + 2$$ 로그의 성질을 이용하여 식을 변형하면 $$\\begin{aligned} y &= \\log_{\\frac{1}{3}} x + 2\\log_{\\frac{1}{3}}\\frac{1}{3} \\\\ &= \\log_{\\frac{1}{3}} x + \\log_{\\frac{1}{3}} \\frac{1}{9} = \\log_{\\frac{1}{3}}\\left(\\frac{1}{9}x\\right) \\end{aligned}$$ 따라서 $a = \\dfrac{1}{3}$, $b = \\dfrac{1}{9}$이므로 $$a + b = \\frac{1}{3} + \\frac{1}{9} = \\frac{4}{9}$$",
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
    "difficultyReason": "로그함수의 평행이동·대칭이동 결과를 밑 변환 및 진수 곱으로 정리해 계수를 비교하는 단답형 문항이다.",
    "primaryMethod": "평행이동과 $x$축 대칭이동을 적용한 식 $y=-\\log_3 x+2$를 밑 $\\frac{1}{3}$인 하나의 로그 $\\log_{\\frac{1}{3}}(\\frac{1}{9}x)$로 합친다.",
    "decisiveStep": "$2=\\log_{\\frac{1}{3}}\\frac{1}{9}$로 변환해 $a=\\frac{1}{3}, b=\\frac{1}{9}$을 얻는다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 그래프",
      "l4": "평행이동"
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
            "quote": "a+b의 값을 구하시오."
          }
        ],
        "method": [
          {
            "term": "평행이동",
            "src": "solution",
            "quote": "y=\\log_3 x-2"
          },
          {
            "term": "대칭이동",
            "src": "solution",
            "quote": "y=-\\log_3 x+2"
          }
        ],
        "given": [
          {
            "term": "로그함수",
            "src": "stem",
            "quote": "y=\\log_3 x, y=\\log_a bx"
          }
        ],
        "condition": [
          {
            "term": "양수",
            "src": "stem",
            "quote": "a\\neq 1, a>0, b>0"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-088",
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION_REFLECTION",
    "standardUnit": "로그함수",
    "standardUnitOrder": 3,
    "subUnit": "로그함수"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "questionType": "단답형",
    "score": 5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "conceptClusterKey": "H22_A_04_TRIGONOMETRIC_GRAPH",
    "category": "삼각함수의 그래프",
    "tags": [
      "H22-A-04",
      "H22-A-04-TRIGONOMETRIC_GRAPH",
      "H22-A-04-TRIGONOMETRIC_GRAPH"
    ],
    "content": "실수 $t$에 대하여 직선 $y = t$와 함수 $y = |a\\sin 2x + b|$ ($0 \\le x \\le 2\\pi$)의 그래프가 만나는 서로 다른 교점의 개수를 $f(t)$라 하자. $f(4) = 7$일 때, $f(t) = 4$를 만족시키는 모든 양수 $t$의 범위를 구하시오. (단, $a > 0$, $b > 0$)",
    "choices": [],
    "answer": "$4 < t < 12$",
    "solution": "$0 \\le x \\le 2\\pi$에서 $y = a\\sin 2x + b$는 $2$주기이며, 절댓값 방정식 $|a\\sin 2x + b| = t$ ($t > 0$)는 $$\\sin 2x = \\frac{t - b}{a} \\quad\\text{또는}\\quad \\sin 2x = \\frac{-t - b}{a}$$ 와 같다.\n\n\n* $\\sin 2x = 0$이면 $x = 0,\\ \\frac{\\pi}{2},\\ \\pi,\\ \\frac{3}{2}\\pi,\\ 2\\pi$의 $5$개 실근을 갖는다.\n* $\\sin 2x = c$ ($0 < |c| < 1$)이면 $4$개, $|c| = 1$이면 $2$개, $|c| > 1$이면 $0$개 실근을 갖는다. $f(4) = 7$이 되려면 두 방정식이 각각 $5$개와 $2$개의 실근을 가져야 한다. ($a > 0, b > 0$이므로 $\\frac{-4 - b}{a} < 0$) 즉, $\\dfrac{4 - b}{a} = 0$이고 $\\dfrac{-4 - b}{a} = -1$이어야 하므로 $$b = 4,\\quad a = 8$$ 따라서 함수는 $y = |8\\sin 2x + 4|$이고, $|8\\sin 2x + 4| = t$ ($t > 0$)에서 $$\\sin 2x = \\frac{t - 4}{8} \\quad\\text{또는}\\quad \\sin 2x = \\frac{-t - 4}{8}$$ $f(t) = 4$가 되려면 첫 번째 식이 $4$개 실근을 갖고 두 번째 식이 실근을 갖지 않아야 하므로 ($0 < t < 4$이면 $4 + 4 = 8$개, $t = 4$이면 $7$개, $t = 12$이면 $2$개) $$-1 < \\frac{t - 4}{8} < 1 \\quad\\text{그리고}\\quad \\frac{-t - 4}{8} < -1$$ 이를 동시에 만족시키는 양수 $t$의 범위는 $$4 < t < 12$$",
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
    "difficultyReason": "절댓값 사인 그래프와 수평선의 교점 개수 $f(4)=7$로부터 미정계수 $a,b$를 역산하고 $f(t)=4$ 구간을 구하는 문항이다.",
    "primaryMethod": "$0\\le x\\le 2\\pi$에서 $\\sin 2x=c$의 근 개수($0\\to 5$, $(-1,1)\\setminus\\{0\\}\\to 4$, $\\pm 1\\to 2$)로 $f(4)=7$에서 $b=4, a=8$을 결정한 뒤 $f(t)=4$ 범위를 구한다.",
    "decisiveStep": "$\\frac{4-b}{a}=0, \\frac{-4-b}{a}=-1$에서 $b=4, a=8$을 찾고 $4<t<12$를 확정한다.",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "그래프 활용",
      "l4": "교점"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "모든 양수 t의 범위를 구하시오."
          }
        ],
        "method": [
          {
            "term": "개수",
            "src": "solution",
            "quote": "f(4)=7\\implies b=4, a=8"
          },
          {
            "term": "교점",
            "src": "solution",
            "quote": "f(t)=4\\iff 4<t<12"
          }
        ],
        "given": [
          {
            "term": "삼각함수",
            "src": "stem",
            "quote": "y=|a\\sin 2x+b|"
          },
          {
            "term": "직선",
            "src": "stem",
            "quote": "y=t"
          }
        ],
        "condition": [
          {
            "term": "양수",
            "src": "stem",
            "quote": "a>0, b>0"
          },
          {
            "term": "범위",
            "src": "stem",
            "quote": "0\\le x\\le 2\\pi"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-107",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_ABSOLUTE_PIECEWISE",
    "standardUnit": "삼각함수",
    "standardUnitOrder": 4,
    "subUnit": "삼각함수의 그래프"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "questionType": "단답형",
    "score": 10,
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
    "content": "두 실수 $a$, $b$에 대하여 $3^{a + b} = 32$, $3^{a - b} = 8$일 때, $\\log_3 16^{\\frac{a + b}{ab}}$의 값을 구하시오.",
    "choices": [],
    "answer": "$5$",
    "solution": "로그의 정의에 의하여 $$a + b = \\log_3 32 = 5\\log_3 2,\\quad a - b = \\log_3 8 = 3\\log_3 2$$ 두 식을 변끼리 더하고 빼면 $$2a = 8\\log_3 2 \\implies a = 4\\log_3 2$$ $$2b = 2\\log_3 2 \\implies b = \\log_3 2$$ 따라서 $$\\frac{a + b}{ab} = \\frac{5\\log_3 2}{(4\\log_3 2)(\\log_3 2)} = \\frac{5}{4\\log_3 2}$$ 이므로 구하는 값은 $$\\log_3 16^{\\frac{a + b}{ab}} = \\frac{a + b}{ab}\\log_3 2^4 = \\frac{5}{4\\log_3 2} \\cdot 4\\log_3 2 = 5$$",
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
    "difficultyReason": "지수 조건식을 로그로 변환해 $a, b$를 구하고 로그의 거듭제곱 성질로 약분하는 문항이다.",
    "primaryMethod": "$a+b=5\\log_3 2$, $a-b=3\\log_3 2$를 연립해 $a, b$를 $\\log_3 2$로 표현한 뒤 지수 유리식 $\\frac{a+b}{ab}\\log_3 16$을 약분한다.",
    "decisiveStep": "$a=4\\log_3 2, b=\\log_3 2$에서 $\\frac{a+b}{ab}\\cdot 4\\log_3 2=5$로 약분한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "곱·몫·거듭제곱"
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
            "quote": "\\log_3 16^{\\frac{a+b}{ab}}의 값을 구하시오."
          }
        ],
        "method": [
          {
            "term": "로그",
            "src": "solution",
            "quote": "a=4\\log_3 2, b=\\log_3 2"
          }
        ],
        "given": [
          {
            "term": "지수",
            "src": "stem",
            "quote": "3^{a+b}=32, 3^{a-b}=8"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-075",
    "problemTypeKey": "PT_H22A_01_LOG_PROPERTIES",
    "templateKey": "TPL_H22A_01_LOG_PROPERTIES_075",
    "standardUnit": "지수와 로그",
    "standardUnitOrder": 1,
    "subUnit": "지수와 로그"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "questionType": "단답형",
    "score": 10,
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
    "content": "$a > 2$인 실수 $a$에 대하여 기울기가 $-1$인 직선이 두 곡선 $y = a^{x - 4}$, $y = \\log_a(x - 4)$와 만나는 점을 각각 $\\text{A}$, $\\text{B}$라 하자. 점 $\\text{C}(4,\\ 0)$에 대하여 삼각형 $\\text{ABC}$의 넓이가 $40$이고 선분 $\\text{AB}$의 중점의 $x$좌표가 $9$일 때, $a$의 값을 구하시오.",
    "choices": [],
    "answer": "$9$",
    "solution": "$u = x - 4$라 놓고 좌표를 $x$축의 방향으로 $-4$만큼 평행이동하면, 두 곡선은 $y = a^u$과 $y = \\log_a u$가 되고 점 $\\text{C}(4,\\ 0)$은 원점 $\\text{O}(0,\\ 0)$으로 옮겨진다. $y = a^u$과 $y = \\log_a u$는 직선 $y = u$에 대하여 서로 대칭이고 기울기가 $-1$인 직선도 직선 $y = u$에 대하여 대칭이므로, 옮겨진 두 교점을 $\\text{A}'(u_1,\\ v_1)$, $\\text{B}'(v_1,\\ u_1)$ ($u_1 < v_1$)라 둘 수 있다. 선분 $\\text{AB}$의 중점의 $x$좌표가 $9$이므로 $\\text{A}'\\text{B}'$의 중점의 $u$좌표는 $9 - 4 = 5$이다. 즉, $$\\frac{u_1 + v_1}{2} = 5 \\implies u_1 + v_1 = 10$$ 따라서 직선 $\\text{A}'\\text{B}'$의 방정식은 $u + y = 10$ ($u + y - 10 = 0$)이다. 원점 $\\text{O}(0,\\ 0)$과 직선 $u + y - 10 = 0$ 사이의 거리는 $$d = \\frac{|0 + 0 - 10|}{\\sqrt{1^2 + 1^2}} = \\frac{10}{\\sqrt{2}} = 5\\sqrt{2}$$ 이고, $\\overline{\\text{A}'\\text{B}'} = \\sqrt{2}(v_1 - u_1)$이므로 삼각형 $\\text{OA}'\\text{B}'$의 넓이는 $$\\frac{1}{2} \\times \\sqrt{2}(v_1 - u_1) \\times 5\\sqrt{2} = 5(v_1 - u_1) = 40 \\implies v_1 - u_1 = 8$$ $u_1 + v_1 = 10$과 $v_1 - u_1 = 8$을 연립하면 $$u_1 = 1,\\quad v_1 = 9$$ 점 $\\text{A}'(1,\\ 9)$가 곡선 $y = a^u$ 위의 점이므로 $$a^1 = 9 \\implies a = 9$$ ($a = 9 > 2$이므로 조건을 만족시킨다.)",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동으로 대칭 기준점을 원점에 맞춘 뒤 역함수 대칭과 점과 직선 사이 거리로 밑 $a$를 결정하는 최고난도 서술형이다.",
    "primaryMethod": "$u=x-4$ 평행이동으로 $C(4,0)$을 원점으로 옮긴 뒤, 역함수 대칭 교점 $(u_1,v_1),(v_1,u_1)$에 중점 $u_1+v_1=10$과 삼각형 넓이 $40$을 적용해 $a$를 구한다.",
    "decisiveStep": "원점에서 직선 $u+y=10$까지 거리 $5\\sqrt{2}$와 넓이 $40$으로 $v_1-u_1=8$을 얻어 $(u_1,v_1)=(1,9)\\implies a=9$를 구한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 활용",
      "l4": "그래프 교점"
    },
    "crossConceptKeys": [
      "CC_INVERSE_GRAPH_SYMMETRY",
      "CC_TRIANGLE_AREA"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "a의 값을 구하시오."
          }
        ],
        "method": [
          {
            "term": "평행이동",
            "src": "solution",
            "quote": "u=x-4"
          },
          {
            "term": "역함수",
            "src": "solution",
            "quote": "(u_1,v_1), (v_1,u_1)"
          }
        ],
        "given": [
          {
            "term": "지수함수",
            "src": "stem",
            "quote": "y=a^{x-4}"
          },
          {
            "term": "로그함수",
            "src": "stem",
            "quote": "y=\\log_a(x-4)"
          },
          {
            "term": "직선",
            "src": "stem",
            "quote": "기울기가 -1인 직선"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "a>2"
          },
          {
            "term": "거리",
            "src": "stem",
            "quote": "삼각형 ABC의 넓이가 40"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-086",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_DISTANCE_RATIO",
    "standardUnit": "지수함수",
    "standardUnitOrder": 2,
    "subUnit": "지수함수"
  }
];
