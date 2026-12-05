/* 24_순천여고_1학기_중간_고2_수학I_유사3 */
window.examTitle = "24_순천여고_1학기_중간_고2_수학I_유사3";
window.examDisplayTitle = "24_순천여고_1학기_중간_고2_수학I_유사3";
window.examMeta = {
  "stem": "24_순천여고_1학기_중간_고2_수학I_유사3",
  "sourceArchiveFile": "original/high/h2/1mid/24_순천여고_1학기_중간_고2_수학I.js",
  "examFolder": "1mid",
  "grade": "고2",
  "subject": "수학I",
  "curriculum": "2015",
  "questionCount": 22,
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
    "score": 3.5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-01",
    "subUnitKey": "H15-M1-01-EXPONENT",
    "conceptClusterKey": "H15-M1-01-EXPONENT",
    "category": "지수함수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-01-EXPONENT"
    ],
    "content": "방정식 $4^{x + 2} = \\sqrt{64}$의 근은?",
    "choices": [
      "$-2$",
      "$-\\dfrac{3}{2}$",
      "$-1$",
      "$0$",
      "$-\\dfrac{1}{2}$"
    ],
    "answer": "⑤",
    "solution": "양변의 밑을 $2$로 통일하면 다음과 같다.\n$$\\begin{aligned}\n(2^2)^{x + 2} &= (2^6)^{\\frac{1}{2}} \\\\\n2^{2x + 4} &= 2^3\n\\end{aligned}$$\n지수를 비교하면 $2x + 4 = 3 \\implies 2x = -1 \\implies x = -\\dfrac{1}{2}$이므로 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "밑을 통일해 푸는 기본 지수방정식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "밑을 $2$로 맞추어 지수의 일차방정식을 푸는 수식 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑을 $2$로 맞추면 일차방정식으로 바로 풀리는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "양변의 밑을 $2$로 통일한 뒤 지수 비교로 $2x + 4 = 3$을 푼다.",
    "decisiveStep": "$4^{x+2}=2^{2x+4}$, $\\sqrt{64}=2^3$으로 바꾸어 $x = -\\frac{1}{2}$을 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수방정식",
      "l4": "밑을 같게 할 수 있는 지수방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "기본 지수방정식 문항으로 별도 PT/TPL 키가 매핑되어 있지 않음"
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
            "quote": "4^{x + 2} = \\sqrt{64}"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "근은?"
          }
        ],
        "method": [
          {
            "term": "지수법칙",
            "src": "solution",
            "quote": "2x + 4 = 3"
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
    "score": 3.5,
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
    "content": "다음은 상용로그표의 일부이다. 이 표를 이용하여 구한 $\\log 616$의 값은?\n\n<div class=\"question-table-wrap\"><table class=\"question-table\"><thead><tr><th>수</th><th>4</th><th>5</th><th>6</th></tr></thead><tbody><tr><td>5.9</td><td>.7738</td><td>.7745</td><td>.7752</td></tr><tr><td>6.0</td><td>.7810</td><td>.7818</td><td>.7825</td></tr><tr><td>6.1</td><td>.7882</td><td>.7889</td><td>.7896</td></tr></tbody></table></div>",
    "choices": [
      "$0.7896$",
      "$1.7896$",
      "$2.7896$",
      "$3.7896$",
      "$0.2104$"
    ],
    "answer": "③",
    "solution": "상용로그표에서 $\\log 6.16 = 0.7896$이므로\n$$\\log 616 = \\log(6.16 \\times 10^2) = 2 + 0.7896 = 2.7896$$\n따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "상용로그표의 소수 부분을 읽어 값을 구하는 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "유효숫자 자리이동으로 정수 부분 $2$를 더하는 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "표에서 소수 부분을 찾고 세 자리 수의 정수 부분 $2$를 더하는 기초 문항이다.",
    "level": "중",
    "primaryMethod": "상용로그표에서 $\\log 6.16 = 0.7896$을 읽고 자릿수 $10^2$의 지수 $2$를 더한다.",
    "decisiveStep": "$\\log(6.16 \\times 10^2) = 2 + 0.7896 = 2.7896$을 계산하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "상용로그",
      "l4": "상용로그표 이용하기"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "상용로그표 판독 기초 문항으로 별도 PT/TPL 키가 매핑되어 있지 않음"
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
            "quote": "\\log 616"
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
            "quote": "2 + 0.7896"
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
    "content": "$\\sqrt[4]{\\sqrt{a^5 b^7}} \\times \\sqrt{\\sqrt[4]{a^7 b^5}} = a^x b^y$가 모든 양수 $a,b$에 대하여 성립하도록 하는 상수 $x,y$에 대하여, $x+y$의 값은?",
    "choices": [
      "$1$",
      "$\\dfrac{3}{2}$",
      "$2$",
      "$\\dfrac{5}{2}$",
      "$3$"
    ],
    "answer": "⑤",
    "solution": "거듭제곱근을 유리수 지수로 고쳐 지수법칙을 적용하면 다음과 같다.\n$$\\begin{aligned}\n\\sqrt[4]{\\sqrt{a^5 b^7}} \\times \\sqrt{\\sqrt[4]{a^7 b^5}} &= (a^5 b^7)^{\\frac{1}{8}} \\times (a^7 b^5)^{\\frac{1}{8}} \\\\\n&= a^{\\frac{5}{8} + \\frac{7}{8}} b^{\\frac{7}{8} + \\frac{5}{8}} \\\\\n&= a^{\\frac{12}{8}} b^{\\frac{12}{8}} = a^{\\frac{3}{2}} b^{\\frac{3}{2}}\n\\end{aligned}$$\n따라서 $x = \\dfrac{3}{2}$, $y = \\dfrac{3}{2}$이므로 $x + y = 3$이다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이중 거듭제곱근을 유리수 지수로 바꾸어 계산하는 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "8제곱근으로 통일해 지수법칙으로 지수를 더하는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 개의 이중 근호를 유리수 지수로 고쳐 동류항 지수를 합산해야 하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "이중 거듭제곱근을 $\\frac{1}{8}$제곱으로 바꾼 뒤 밑 $a, b$별 지수를 더한다.",
    "decisiveStep": "$a^{\\frac{5+7}{8}} b^{\\frac{7+5}{8}} = a^{\\frac{3}{2}} b^{\\frac{3}{2}}$에서 $x+y=3$을 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수의 확장",
      "l4": "거듭제곱근의 곱셈과 나눗셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "이중 거듭제곱근 지수법칙 문항으로 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "계산형",
      "slots": {
        "given": [
          {
            "term": "거듭제곱근",
            "src": "stem",
            "quote": "\\sqrt[4]{\\sqrt{a^5 b^7}} \\times \\sqrt{\\sqrt[4]{a^7 b^5}} = a^x b^y"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "x + y의 값은?"
          }
        ],
        "method": [
          {
            "term": "지수법칙",
            "src": "solution",
            "quote": "a^{\\frac{12}{8}} b^{\\frac{12}{8}}"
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
    "score": 3.7,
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
    "content": "$\\log_x(9 - x)$의 값이 존재하도록 하는 모든 정수 $x$의 값의 합은?",
    "choices": [
      "$20$",
      "$24$",
      "$28$",
      "$32$",
      "$35$"
    ],
    "answer": "⑤",
    "solution": "로그가 정의되려면 밑 조건과 진수 조건을 모두 만족시켜야 한다.\n(i) 밑 조건: $x > 0$, $x \\neq 1$\n(ii) 진수 조건: $9 - x > 0 \\implies x < 9$\n따라서 $0 < x < 9$ ($x \\neq 1$)를 만족시키는 정수 $x$는 $2,\\ 3,\\ 4,\\ 5,\\ 6,\\ 7,\\ 8$이므로 그 합은\n$$2 + 3 + 4 + 5 + 6 + 7 + 8 = 35$$\n이다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그의 밑 조건과 진수 조건을 만족하는 정수를 찾는 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "밑·진수 조건 부등식에서 정수 $2\\sim 8$을 합산하는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑 조건에서 $x \\neq 1$을 빠뜨리지 않고 정수의 합을 구해야 하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "밑 조건($x>0, x\\neq 1$)과 진수 조건($9-x>0$)을 연립해 정수 $x$의 합을 구한다.",
    "decisiveStep": "$0 < x < 9$에서 $x = 1$을 제외해 $2 + 3 + \\cdots + 8 = 35$를 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 뜻",
      "l4": "로그가 정의될 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "로그 정의 조건 정수합 문항으로 별도 PT/TPL 키가 매핑되어 있지 않음"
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
            "quote": "\\log_x(9 - x)"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "모든 정수 $x$의 값의 합은?"
          }
        ],
        "method": [
          {
            "term": "밑",
            "src": "solution",
            "quote": "x > 0, x \\neq 1"
          },
          {
            "term": "진수",
            "src": "solution",
            "quote": "9 - x > 0"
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
    "score": 3.9,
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
    "content": "다음 중 함수 $y = 6^{x - 1} + 2$에 대한 설명으로 옳지 않은 것은?",
    "choices": [
      "정의역은 실수 전체의 집합이다.",
      "그래프는 점 $(1,\\ 3)$을 지난다.",
      "$x$의 값이 증가하면 $y$의 값도 증가한다.",
      "그래프의 점근선은 $x = 1$이다.",
      "그래프는 $y = \\log_6(x - 2) + 1$의 그래프와 직선 $y = x$에 대하여 대칭이다."
    ],
    "answer": "④",
    "solution": "함수 $y = 6^{x - 1} + 2$의 성질을 확인하면 다음과 같다.\n- ① 지수함수의 정의역은 실수 전체의 집합이다. (참)\n- ② $x = 1$일 때 $y = 6^0 + 2 = 3$이므로 점 $(1,\\ 3)$을 지난다. (참)\n- ③ 밑이 $6 > 1$이므로 증가함수이다. (참)\n- ④ $6^{x - 1} > 0$이므로 $y > 2$이고, 그래프의 점근선은 직선 $y = 2$이다. (거짓)\n- ⑤ $y = 6^{x - 1} + 2$의 역함수는 $x = 6^{y - 1} + 2 \\iff y = \\log_6(x - 2) + 1$이므로 직선 $y = x$에 대하여 대칭이다. (참)\n\n\n따라서 옳지 않은 것은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수함수의 정의역·점근선·역함수 성질을 판별하는 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "각 선지의 지수함수 성질과 역함수 식을 대조하는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점근선 방정식과 역함수 변환까지 함께 점검해야 하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$y = 6^{x-1}+2$의 점근선 $y=2$, 지나는 점, 역함수 $y=\\log_6(x-2)+1$을 각각 점검한다.",
    "decisiveStep": "점근선이 $x=1$이 아니라 $y=2$임을 확인해 ④를 가려내는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 뜻과 그래프",
      "l4": "지수함수의 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
      "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT",
      "why": "지수함수의 그래프 성질과 역함수 대칭을 판별하는 문항"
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
            "quote": "y = 6^{x - 1} + 2"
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
            "term": "점근선",
            "src": "solution",
            "quote": "점근선은 직선 y = 2"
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
    "score": 3.9,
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
    "content": "$\\theta$가 제$2$사분면의 각이고 $\\tan\\theta = -\\dfrac{4}{3}$일 때, $\\sin\\theta + \\cos\\theta$의 값은?",
    "choices": [
      "$-\\dfrac{1}{5}$",
      "$0$",
      "$\\dfrac{1}{5}$",
      "$\\dfrac{2}{5}$",
      "$\\dfrac{7}{5}$"
    ],
    "answer": "③",
    "solution": "$\\theta$가 제$2$사분면의 각이므로 $\\sin\\theta > 0$, $\\cos\\theta < 0$이다.\n$\\tan\\theta = -\\dfrac{4}{3}$에서 직각삼각형의 빗변의 길이가 $\\sqrt{3^2 + 4^2} = 5$이므로\n$$\\sin\\theta = \\frac{4}{5}, \\quad \\cos\\theta = -\\frac{3}{5}$$\n따라서 $\\sin\\theta + \\cos\\theta = \\dfrac{4}{5} + \\left(-\\dfrac{3}{5}\\right) = \\dfrac{1}{5}$이므로 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제2사분면 탄젠트 값에서 사인과 코사인을 구하는 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "피타고라스 수 $(3, 4, 5)$와 사분면 부호로 $\\sin\\theta, \\cos\\theta$를 구해 더하는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "탄젠트 값에서 피타고라스 수와 사분면 부호로 사인·코사인을 구해 더하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "제$2$사분면 부호($\\sin\\theta > 0, \\cos\\theta < 0$)와 $\\tan\\theta = -\\frac{4}{3}$로 $\\sin\\theta, \\cos\\theta$를 구해 더한다.",
    "decisiveStep": "$\\sin\\theta = \\frac{4}{5}$, $\\cos\\theta = -\\frac{3}{5}$을 구해 합 $\\frac{1}{5}$을 얻는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수 사이의 관계",
      "l4": "삼각함수의 값 구하기"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "탄젠트 값으로 사인·코사인 합 구하기 문항으로 별도 PT/TPL 키가 매핑되어 있지 않음"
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
            "quote": "\\tan\\theta = -\\dfrac{4}{3}"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "\\sin\\theta + \\cos\\theta의 값은?"
          }
        ],
        "method": [
          {
            "term": "사분면",
            "src": "solution",
            "quote": "\\sin\\theta = \\frac{4}{5}, \\cos\\theta = -\\frac{3}{5}"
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
    "content": "함수 $y = \\log_5(x + a) + b$의 그래프의 수직 점근선이 $x=-5$이고 점 $(0,3)$을 지날 때, 상수 $a,\\ b$에 대하여 $a + b$의 값은?",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "⑤",
    "solution": "주어진 조건에서 로그함수 $y = \\log_5(x + a) + b$의 그래프의 점근선이 직선 $x = -5$이므로 $a = 5$이다.\n또한 그래프가 점 $(0,\\ 3)$을 지나므로 대입하면\n$$3 = \\log_5(0 + 5) + b = 1 + b \\implies b = 2$$\n따라서 $a + b = 5 + 2 = 7$이므로 정답은 ⑤이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "LOG_CURVE_VERTICAL_ASYMPTOTE_INTERCEPT",
      "spec": "좌표평면 위에 점근선 x = -5(세로 점선)와 y절편 (0, 3)을 지나는 증가 로그함수 y = log_5(x+5)+2의 그래프를 그리고 눈금 -5(x축), 3(y축)을 표시한다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "그림에서 점근선과 y절편을 읽어 미정계수를 구하는 수식 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점근선과 한 점의 좌표를 그래프에서 읽어 로그함수의 미정계수를 구하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "그래프의 점근선 $x = -5$에서 $a = 5$를 구하고 $y$절편 $(0, 3)$을 대입해 $b = 2$를 구한다.",
    "decisiveStep": "점근선 $x=-a=-5$와 점 $(0,3)$ 대입 $3 = \\log_5 5 + b$를 연립하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 그래프",
      "l4": "그래프를 보고 로그함수의 식 구하기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
      "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT",
      "why": "로그함수 그래프의 점근선과 지나는 점으로 식을 결정하는 문항"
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
            "quote": "y = \\log_5(x + a) + b"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "a + b의 값은?"
          }
        ],
        "method": [
          {
            "term": "점근선",
            "src": "solution",
            "quote": "x = -5"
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
    "content": "다음 중 <보기>에서 옳은 것을 모두 고른 것은?\n\n\n<보기>\nㄱ. $-36$의 네제곱근 중에서 실수인 것은 없다.\nㄴ. $-11$의 세제곱근 중 실수인 것은 $-\\sqrt[3]{11}$이다.\nㄷ. $\\sqrt[4]{(-9)^4}$은 $-9$이다.\nㄹ. $n$이 짝수일 때, $-15$의 $n$제곱근 중에서 실수인 것은 $2$개이다.",
    "choices": [
      "ㄱ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄹ",
      "ㄱ, ㄷ, ㄹ"
    ],
    "answer": "②",
    "solution": "실수의 거듭제곱근의 성질에 의하여\n- ㄱ. 짝수 제곱근에서 음수 $-36$의 실수인 네제곱근은 없다. (참)\n- ㄴ. 홀수 제곱근에서 $-11$의 실수인 세제곱근은 $-\\sqrt[3]{11}$ 하나뿐이다. (참)\n- ㄷ. $\\sqrt[4]{(-9)^4} = |-9| = 9 \\neq -9$이다. (거짓)\n- ㄹ. $n$이 짝수일 때 음수 $-15$의 $n$제곱근 중 실수인 것은 $0$개이다. (거짓)\n\n\n따라서 옳은 것은 ㄱ, ㄴ이므로 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "실수 거듭제곱근의 개수와 부호를 판별하는 개념 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "홀짝성과 음수의 거듭제곱근 성질로 네 보기의 참·거짓을 판별하는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실수 거듭제곱근의 개수와 짝수 제곱근의 양수 부호 성질을 정확히 구분해야 하는 문항이다.",
    "level": "중",
    "primaryMethod": "음수의 홀수·짝수 거듭제곱근 존재 여부와 $\\sqrt[2k]{a^{2k}} = |a|$ 성질로 옳은 명제를 고른다.",
    "decisiveStep": "ㄷ에서 $\\sqrt[4]{(-9)^4}=9$임을, ㄹ에서 짝수 차수 음수의 실근이 없음을 확인하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "거듭제곱근",
      "l4": "거듭제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "거듭제곱근 개념 진위 판별 문항으로 별도 PT/TPL 키가 매핑되어 있지 않음"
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
            "quote": "-36의 네제곱근"
          },
          {
            "term": "거듭제곱근",
            "src": "stem",
            "quote": "-11의 세제곱근"
          }
        ],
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
            "quote": "\\sqrt[4]{(-9)^4} = |-9| = 9"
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
    "content": "$1$이 아닌 두 양수 $a,\\ b$에 대하여 $\\log_{\\sqrt{7}} a = 4$, $\\log_b \\dfrac{1}{49} = -2$일 때, $\\log_{b^2} a + \\log_{a^2} b$의 값은?",
    "choices": [
      "$\\dfrac{1}{2}$",
      "$1$",
      "$\\dfrac{5}{4}$",
      "$\\dfrac{5}{2}$",
      "$5$"
    ],
    "answer": "③",
    "solution": "로그의 정의에 의하여 $a,\\ b$의 값을 각각 구하면\n$$a = (\\sqrt{7})^4 = 49, \\quad b^{-2} = \\frac{1}{49} \\implies b = 7 \\quad (b > 0)$$\n따라서 $a = b^2 = 49$이므로 구하는 값은\n$$\\log_{b^2} a + \\log_{a^2} b = \\log_{49} 49 + \\log_{49^2} 7 = 1 + \\frac{1}{4} = \\frac{5}{4}$$\n이므로 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그의 정의로 $a, b$를 구한 뒤 밑과 진수의 거듭제곱 성질을 적용하는 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$a=49, b=7$을 구해 대입하고 밑의 지수 분수 처리를 하는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그 정의로 두 문자의 값을 구한 뒤 밑의 지수를 밖으로 빼서 합산하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "로그의 정의로 $a=49, b=7$을 구하고 $\\log_{b^2} a + \\log_{a^2} b$를 계산한다.",
    "decisiveStep": "$a = 7^2$, $b = 7$을 구해 $\\log_{7^2} 7^2 + \\log_{7^4} 7 = 1 + \\frac{1}{4} = \\frac{5}{4}$를 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "밑과 진수의 거듭제곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "로그 정의와 밑·진수 거듭제곱 계산 문항으로 별도 PT/TPL 키가 매핑되어 있지 않음"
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
            "quote": "\\log_{\\sqrt{7}} a = 4, \\log_b \\dfrac{1}{49} = -2"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "\\log_{b^2} a + \\log_{a^2} b의 값은?"
          }
        ],
        "method": [
          {
            "term": "로그",
            "src": "solution",
            "quote": "a = 49, b = 7"
          }
        ],
        "condition": [
          {
            "term": "밑",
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
    "variationType": "CONDITION",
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
    "content": "$1 < a < b$일 때, 세 수 $A = \\log_a b$, $B = \\log_b a$, $C = \\log_a \\dfrac{a}{b}$의 대소 관계를 바르게 나타낸 것은?",
    "choices": [
      "$A < B < C$",
      "$A < C < B$",
      "$B < C < A$",
      "$C < B < A$",
      "$C < A < B$"
    ],
    "answer": "④",
    "solution": "$1 < a < b$이므로 밑이 $a > 1$인 로그함수 $y = \\log_a x$는 증가함수이다. 따라서\n$$A = \\log_a b > \\log_a a = 1$$\n또한 $B = \\log_b a = \\dfrac{1}{\\log_a b} = \\dfrac{1}{A}$이고 $A > 1$이므로\n$$0 < B < 1$$\n한편 $C = \\log_a \\dfrac{a}{b} = 1 - \\log_a b = 1 - A$이고 $A > 1$이므로\n$$C < 0$$\n따라서 $C < 0 < B < 1 < A$, 즉 $C < B < A$이므로 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그의 밑과 진수 크기에 따른 대소 비교 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$A > 1$, $0 < B < 1$, $C < 0$으로 구간을 분리해 대소를 판별하는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "역수 관계 $B=1/A$와 몫의 로그 $C=1-A$를 이용해 $0$과 $1$ 기준으로 대소를 가리는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$1 < a < b$ 조건에서 $A > 1$, $B = \\frac{1}{A} \\in (0, 1)$, $C = 1 - A < 0$으로 구간을 분리해 비교한다.",
    "decisiveStep": "$C < 0 < B < 1 < A$로 부등호 순서를 확정하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "문자를 포함한 로그의 대소 비교"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "문자 포함 로그 대소 비교 문항으로 별도 PT/TPL 키가 매핑되어 있지 않음"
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
            "quote": "A = \\log_a b, B = \\log_b a, C = \\log_a \\dfrac{a}{b}"
          }
        ],
        "goal": [
          {
            "term": "부등식",
            "src": "stem",
            "quote": "대소 관계를 바르게 나타낸 것은?"
          }
        ],
        "method": [
          {
            "term": "로그",
            "src": "solution",
            "quote": "C < 0 < B < 1 < A"
          }
        ],
        "condition": [
          {
            "term": "부등식",
            "src": "stem",
            "quote": "1 < a < b"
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
    "content": "정의역이 $\\{x \\mid -1 \\le x \\le 2\\}$일 때, 함수 $y = 5^{x^2 - 2x - 1}$의 최댓값을 $M$, 최솟값을 $m$이라 하자. $M - m$의 값은?",
    "choices": [
      "$\\dfrac{624}{25}$",
      "$\\dfrac{124}{5}$",
      "$\\dfrac{626}{25}$",
      "$25$",
      "$\\dfrac{629}{25}$"
    ],
    "answer": "①",
    "solution": "$t = x^2 - 2x - 1 = (x - 1)^2 - 2$라 하면 $-1 \\le x \\le 2$에서\n- $x = -1$일 때 $t$의 최댓값은 $(-1 - 1)^2 - 2 = 2$\n- $x = 1$일 때 $t$의 최솟값은 $-2$\n\n\n밑이 $5 > 1$이므로 $y = 5^t$은 증가함수이고, 따라서\n$$M = 5^2 = 25, \\quad m = 5^{-2} = \\frac{1}{25}$$\n구하는 값은 $M - m = 25 - \\dfrac{1}{25} = \\dfrac{624}{25}$이므로 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수와 지수함수의 합성 최대·최소 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "지수 $t=(x-1)^2-2$의 범위 $[-2, 2]$를 먼저 구한 뒤 $5^t$에 대입하는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수의 꼭짓점과 양 끝값을 비교해 합성 지수함수의 최대·최소를 구하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "지수의 이차식 $t=(x-1)^2-2$의 치역 $[-2, 2]$를 구하고 증가함수 $5^t$의 양 끝값을 뺀다.",
    "decisiveStep": "$M = 5^2 = 25$, $m = 5^{-2} = \\frac{1}{25}$를 구해 $M-m=\\frac{624}{25}$를 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 최대·최소",
      "l4": "합성된 지수함수의 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_EXTREMUM",
      "templateKey": "TPL_FUNCTION_EXTREMUM_INTERVAL_ENDPOINT",
      "why": "이차식 지수를 갖는 지수함수의 제한된 구간 최대·최소 문항"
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
            "quote": "y = 5^{x^2 - 2x - 1}"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "M - m의 값은?"
          }
        ],
        "method": [
          {
            "term": "최댓값",
            "src": "solution",
            "quote": "M = 5^2"
          },
          {
            "term": "최솟값",
            "src": "solution",
            "quote": "m = 5^{-2}"
          }
        ],
        "condition": [
          {
            "term": "부등식",
            "src": "stem",
            "quote": "-1 \\le x \\le 2"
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
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-02",
    "subUnitKey": "H15-M1-02-EXPONENT_LOG_APPLICATION",
    "conceptClusterKey": "H15-M1-02-EXPONENT_LOG_APPLICATION",
    "category": "로그함수",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-EXPONENT_LOG_APPLICATION",
      "H15-M1-02-EXPONENT_LOG_APPLICATION"
    ],
    "content": "양의 정수 $x,\\ y$가 $\\log(5x - 3) - \\log x = 1 - \\log y$를 만족시킬 때, $x + y$의 값은?",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "②",
    "solution": "주어진 식을 로그의 성질로 정리하면\n$$\\log\\frac{5x - 3}{x} = \\log\\frac{10}{y} \\implies \\frac{5x - 3}{x} = \\frac{10}{y}$$\n양변에 $xy$를 곱하여 정리하면\n$$(5x - 3)y = 10x \\implies y = \\frac{10x}{5x - 3} = 2 + \\frac{6}{5x - 3}$$\n$x,\\ y$가 양의 정수이므로 $5x - 3$은 $6$의 양의 약수($1,\\ 2,\\ 3,\\ 6$)여야 한다.\n- $5x - 3 = 1 \\implies 5x = 4$ (정수 아님)\n- $5x - 3 = 2 \\implies x = 1,\\ y = 2 + 3 = 5$ (가능)\n- $5x - 3 = 3 \\implies 5x = 6$ (정수 아님)\n- $5x - 3 = 6 \\implies 5x = 9$ (정수 아님)\n\n\n따라서 $x = 1$, $y = 5$이므로 $x + y = 6$이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그방정식을 유리식의 정수해 부정방정식으로 바꾸어 푸는 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대분수 분리 $y = 2 + \\frac{6}{5x-3}$에서 약수 조건을 따지는 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그 식을 부정방정식으로 변환하고 대분수 분리로 유일한 자연수 쌍을 찾아야 하는 중상급 문항이다.",
    "level": "중",
    "primaryMethod": "로그방정식을 $(5x-3)y = 10x$로 고친 뒤 $y = 2 + \\frac{6}{5x-3}$의 약수 조건으로 양의 정수해를 찾는다.",
    "decisiveStep": "$5x - 3$이 $6$의 약수 중 $5x-3=2$만 자연수 $x=1$을 줌을 확인하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그방정식",
      "l4": "로그방정식과 부정방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "로그방정식과 부정방정식 결합 문항으로 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CONCEPT_MIX",
    "item4slot": {
      "format": "계산형",
      "slots": {
        "given": [
          {
            "term": "로그방정식",
            "src": "stem",
            "quote": "\\log(5x - 3) - \\log x = 1 - \\log y"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "x + y의 값은?"
          }
        ],
        "method": [
          {
            "term": "로그",
            "src": "solution",
            "quote": "y = 2 + \\frac{6}{5x - 3}"
          }
        ],
        "condition": [
          {
            "term": "방정식",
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
    "content": "세 양수 $a,\\ b,\\ c$에 대하여 $5^a = 25^b = k^{\\frac{1}{c}}$, $a + b = 2abc$일 때, 실수 $k$의 값은?",
    "choices": [
      "$5$",
      "$5\\sqrt{5}$",
      "$25$",
      "$25\\sqrt{5}$",
      "$125$"
    ],
    "answer": "②",
    "solution": "$5^a = 25^b = 5^{2b}$이므로 $a = 2b$이다. 또한 $5^{2b} = k^{\\frac{1}{c}}$에서 양변에 $c$제곱을 하면\n$$k = 5^{2bc}$$\n한편 $a + b = 2abc$에 $a = 2b$를 대입하면\n$$2b + b = 2(2b)bc \\implies 3b = 4b^2 c$$\n$b > 0$이므로 양변을 $b$로 나누면 $4bc = 3 \\implies 2bc = \\dfrac{3}{2}$이다.\n따라서 $k = 5^{2bc} = 5^{\\frac{3}{2}} = 5\\sqrt{5}$이므로 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수 연비식과 대수적 조건식을 연립해 $k$를 구하는 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$a=2b$로 문자를 줄여 $2bc = \\frac{3}{2}$을 얻는 수식 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 양수의 지수 관계에서 문자를 소거해 지수 $2bc$의 값을 직접 구하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$5^a = 5^{2b}$에서 $a=2b$를 얻고 $a+b=2abc$에 대입해 $2bc = \\frac{3}{2}$을 구한 뒤 $k = 5^{2bc}$를 계산한다.",
    "decisiveStep": "$3b = 4b^2 c$에서 $2bc = \\frac{3}{2}$을 구해 $k = 5^{\\frac{3}{2}} = 5\\sqrt{5}$를 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수의 확장",
      "l4": "a^x = b^y = c^z 꼴의 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "지수 연비식 계산 문항으로 별도 PT/TPL 키가 매핑되어 있지 않음"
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
            "quote": "5^a = 25^b = k^{\\frac{1}{c}}, a + b = 2abc"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "실수 $k$의 값은?"
          }
        ],
        "method": [
          {
            "term": "지수법칙",
            "src": "solution",
            "quote": "2bc = \\frac{3}{2}"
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
    "score": 4.5,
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
    "content": "$\\left(2^{\\log_{\\sqrt{2}} 3} + 5^{\\log_5 4}\\right)^2 - \\left(2^{\\log_{\\sqrt{2}} 3} - 5^{\\log_5 4}\\right)^2$의 값은?",
    "choices": [
      "$36$",
      "$72$",
      "$108$",
      "$144$",
      "$180$"
    ],
    "answer": "④",
    "solution": "$A = 2^{\\log_{\\sqrt{2}} 3}$, $B = 5^{\\log_5 4}$라 하면\n$$A = 2^{\\log_{2^{1/2}} 3} = 2^{2\\log_2 3} = 2^{\\log_2 9} = 9, \\quad B = 5^{\\log_5 4} = 4$$\n또한 곱셈공식 $(A + B)^2 - (A - B)^2 = 4AB$에 의하여\n$$4AB = 4 \\times 9 \\times 4 = 144$$\n따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그 항등식 $a^{\\log_a b}=b$와 곱셈공식을 결합한 수식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "밑을 일치시켜 $A=9, B=4$를 구한 뒤 $4AB$를 계산하는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑이 $\\sqrt{2}$인 로그 지수를 $2$로 변환하고 곱셈공식으로 계산을 단축하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$2^{\\log_{\\sqrt{2}} 3} = 9$와 $5^{\\log_5 4} = 4$를 구한 뒤 $(A+B)^2 - (A-B)^2 = 4AB$를 적용한다.",
    "decisiveStep": "$2^{\\log_{\\sqrt{2}} 3} = 2^{2\\log_2 3} = 9$를 계산해 $4 \\times 9 \\times 4 = 144$를 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "a^{log_a b} = b의 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "로그 지수 항등식과 곱셈공식 결합 문항으로 별도 PT/TPL 키가 매핑되어 있지 않음"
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
            "quote": "2^{\\log_{\\sqrt{2}} 3} + 5^{\\log_5 4}"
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
            "quote": "2^{2\\log_2 3} = 9"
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
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
    "conceptClusterKey": "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
      "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH"
    ],
    "content": "두 함수 $y = \\log_5 x$, $y = \\log_7(x + 2)$에 대하여 다음 <보기>에서 옳은 것만을 있는 대로 모두 고른 것은?\n\n\n<보기>\nㄱ. 두 함수의 교점의 $y$좌표는 $1$이다.\nㄴ. $\\log_5 2 < \\log_7 4$\nㄷ. $\\log_5 6 < \\log_7 8$",
    "choices": [
      "ㄱ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "②",
    "solution": "$x = 5$일 때 $\\log_5 5 = 1$이고 $\\log_7(5 + 2) = \\log_7 7 = 1$이므로 두 그래프는 점 $(5,\\ 1)$에서 만난다.\n- ㄱ. 교점의 $y$좌표는 $1$이다. (참)\n- ㄴ. $1 < x < 5$일 때 밑이 더 큰 $\\log_7(x + 2)$의 그래프가 $\\log_5 x$보다 위쪽에 있고, 실제로 $x = 2$에서 $\\log_5 2 < \\log_5 \\sqrt{5} = \\frac{1}{2}$이고 $\\log_7 4 > \\log_7 \\sqrt{7} = \\frac{1}{2}$이므로 $\\log_5 2 < \\log_7 4$이다. (참)\n- ㄷ. $x > 5$일 때는 $\\log_5 x$의 증가율이 더 커서 $\\log_5 x > \\log_7(x + 2)$이다. ($x=6$: $\\log_5 6 = 1 + \\log_5 \\frac{6}{5} > 1 + \\log_7 \\frac{8}{7} = \\log_7 8$이므로 거짓)\n\n\n따라서 옳은 것은 ㄱ, ㄴ이므로 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 로그함수의 교점을 기준으로 함숫값의 대소를 비교하는 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "교점 $(5,1)$과 $\\frac{1}{2}$ 기준값 비교로 대소를 판별하는 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "교점 $(5,1)$을 찾고 교점 좌우에서 밑의 크기에 따른 두 로그함수의 대소 역전을 판별해야 하는 중상급 문항이다.",
    "level": "중",
    "primaryMethod": "두 로그함수의 교점 $(5, 1)$을 찾은 뒤 $x < 5$와 $x > 5$에서의 그래프 상하 관계 및 기준값 $\\frac{1}{2}$ 비교로 판별한다.",
    "decisiveStep": "교점 $(5, 1)$을 경계로 $x=2$에서는 $\\log_5 2 < \\frac{1}{2} < \\log_7 4$, $x=6$에서는 $\\log_5 6 > \\log_7 8$임을 확인하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 그래프",
      "l4": "두 로그함수의 교점과 대소 비교"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
      "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
      "why": "두 로그함수의 교점을 기준으로 함숫값의 대소를 판별하는 문항"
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
            "quote": "y = \\log_5 x, y = \\log_7(x + 2)"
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
            "term": "교점",
            "src": "solution",
            "quote": "점 (5, 1)에서 만난다"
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
    "content": "이차방정식 $2x^2 - x + a = 0$의 두 근이 $\\sin\\theta,\\ \\cos\\theta$일 때, $\\tan\\theta$와 $\\dfrac{1}{\\tan\\theta}$을 두 근으로 하고 $x^2$의 계수가 $3$인 이차방정식은? (단, $a$는 상수이다.)",
    "choices": [
      "$3x^2 + 8x + 3 = 0$",
      "$3x^2 + 6x + 3 = 0$",
      "$3x^2 + 4x + 3 = 0$",
      "$3x^2 - 8x + 3 = 0$",
      "$3x^2 + 10x + 3 = 0$"
    ],
    "answer": "①",
    "solution": "근과 계수의 관계에 의하여 $\\sin\\theta + \\cos\\theta = \\dfrac{1}{2}$, $\\sin\\theta\\cos\\theta = \\dfrac{a}{2}$이다.\n$(\\sin\\theta + \\cos\\theta)^2 = 1 + 2\\sin\\theta\\cos\\theta$이므로\n$$\\frac{1}{4} = 1 + a \\implies a = -\\frac{3}{4} \\implies \\sin\\theta\\cos\\theta = -\\frac{3}{8}$$\n이제 두 근 $\\tan\\theta,\\ \\dfrac{1}{\\tan\\theta}$의 합과 곱을 구하면\n$$\\tan\\theta + \\frac{1}{\\tan\\theta} = \\frac{1}{\\sin\\theta\\cos\\theta} = -\\frac{8}{3}, \\quad \\tan\\theta \\cdot \\frac{1}{\\tan\\theta} = 1$$\n따라서 $x^2$의 계수가 $3$인 이차방정식은 $3\\left(x^2 + \\dfrac{8}{3}x + 1\\right) = 0$, 즉\n$$3x^2 + 8x + 3 = 0$$\n이므로 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계와 삼각함수의 관계를 연달아 적용하는 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$\\sin\\theta\\cos\\theta=-\\frac{3}{8}$을 구한 뒤 역수로 새 이차방정식을 작성하는 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱관계로 $\\sin\\theta\\cos\\theta$를 먼저 구한 뒤 $\\tan\\theta+\\cot\\theta$를 역수로 연결해야 하는 중상급 문항이다.",
    "level": "상",
    "primaryMethod": "근과 계수의 관계로 $\\sin\\theta\\cos\\theta = -\\frac{3}{8}$을 구하고 두 근 $\\tan\\theta, \\frac{1}{\\tan\\theta}$의 합 $-\\frac{8}{3}$과 곱 $1$로 이차방정식을 작성한다.",
    "decisiveStep": "$\\tan\\theta + \\frac{1}{\\tan\\theta} = \\frac{1}{\\sin\\theta\\cos\\theta} = -\\frac{8}{3}$을 구해 $3x^2+8x+3=0$을 세우는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수 사이의 관계",
      "l4": "삼각함수와 이차방정식의 작성"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "삼각함수 근과 계수의 관계 및 이차방정식 작성 문항"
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
            "quote": "2x^2 - x + a = 0의 두 근이 \\sin\\theta, \\cos\\theta"
          }
        ],
        "goal": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "x^2의 계수가 3인 이차방정식은?"
          }
        ],
        "method": [
          {
            "term": "삼각함수",
            "src": "solution",
            "quote": "\\tan\\theta + \\frac{1}{\\tan\\theta} = -\\frac{8}{3}"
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
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
    "conceptClusterKey": "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
    "category": "지수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
      "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION"
    ],
    "content": "어떤 원통형 펌프의 반지름을 $R$, $1$분 동안의 유체 배출량을 $Q$, 흡입구의 유속을 $V$라 하면 $R = k\\left(\\dfrac{Q}{V}\\right)^{\\frac{1}{3}}$ (단, $V > 0$, $k$는 양의 상수)가 성립한다고 한다. 두 펌프 $\\text{A},\\ \\text{B}$의 반지름을 각각 $R_A,\\ R_B$, $1$분 동안의 유체 배출량을 각각 $Q_A,\\ Q_B$, 흡입구의 유속을 각각 $V_A,\\ V_B$라 하자. $Q_A$가 $Q_B$의 $\\dfrac{9}{2}$배, $V_A$가 $V_B$의 $\\dfrac{4}{3}$배, $R_A - R_B = 20$일 때, $R_B$의 값은?",
    "choices": [
      "$40$",
      "$20$",
      "$30$",
      "$50$",
      "$60$"
    ],
    "answer": "①",
    "solution": "조건에서 $Q_A = \\dfrac{9}{2}Q_B$, $V_A = \\dfrac{4}{3}V_B$이므로 반지름의 비를 구하면\n$$\\frac{R_A}{R_B} = \\left(\\frac{Q_A / V_A}{Q_B / V_B}\\right)^{\\frac{1}{3}} = \\left(\\frac{\\frac{9}{2}}{\\frac{4}{3}}\\right)^{\\frac{1}{3}} = \\left(\\frac{27}{8}\\right)^{\\frac{1}{3}} = \\frac{3}{2}$$\n즉, $R_A = \\dfrac{3}{2}R_B$이므로 $R_A - R_B = 20$에 대입하면\n$$\\frac{3}{2}R_B - R_B = \\frac{1}{2}R_B = 20 \\implies R_B = 40$$\n따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "실생활 비례 관계식에 비율을 대입하는 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "세제곱근 비례식 $\\frac{R_A}{R_B}=\\frac{3}{2}$을 구한 뒤 차 조건에 대입하는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "문장제에서 두 변수의 비를 세제곱근으로 묶어 반지름의 비를 구하는 표준 중급 문항이다.",
    "level": "중",
    "primaryMethod": "주어진 관계식에서 $\\frac{R_A}{R_B} = \\left(\\frac{27}{8}\\right)^{\\frac{1}{3}} = \\frac{3}{2}$을 구한 뒤 $R_A - R_B = 20$에 대입한다.",
    "decisiveStep": "$\\left(\\frac{9/2}{4/3}\\right)^{\\frac{1}{3}} = \\left(\\frac{27}{8}\\right)^{\\frac{1}{3}} = \\frac{3}{2}$을 계산하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수의 확장",
      "l4": "유리수 지수의 실생활 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "유리수 지수 실생활 비례식 문항으로 별도 PT/TPL 키가 매핑되어 있지 않음"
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
            "quote": "R = k\\left(\\dfrac{Q}{V}\\right)^{\\frac{1}{3}}"
          }
        ],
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
            "quote": "\\frac{R_A}{R_B} = \\frac{3}{2}"
          }
        ],
        "condition": [
          {
            "term": "거리",
            "src": "stem",
            "quote": "R_A - R_B = 20"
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
    "content": "$1$보다 큰 양수 $a$에 대하여 함수 $y = a^x + b$의 그래프와 함수 $y = \\log_a(x - b)$의 그래프가 서로 다른 두 점 $\\text{A},\\ \\text{B}$에서 만나고, 다음 <조건>을 만족시킨다.\n\n\n<조건>\n(가) 두 점 $\\text{A},\\ \\text{B}$ 사이의 거리는 $4\\sqrt{2}$이다.\n(나) 선분 $\\text{AB}$의 수직이등분선은 $x + y - 4 = 0$이다.\n\n\n$a + b$의 값은? (단, $b$는 상수이다.)",
    "choices": [
      "$\\sqrt[4]{5} + 1$",
      "$\\sqrt[4]{3} - 1$",
      "$\\sqrt[4]{5}$",
      "$\\sqrt[4]{5} - 1$",
      "$\\sqrt[4]{3} + 1$"
    ],
    "answer": "④",
    "solution": "두 함수 $y = a^x + b$와 $y = \\log_a(x - b)$는 서로 역함수 관계이므로 직선 $y = x$에 대하여 대칭이다.\n수직이등분선 $x + y - 4 = 0$의 기울기가 $-1$이므로 선분 $\\text{AB}$는 직선 $y = x$ 위에 놓이며, 두 직선 $y = x$와 $x + y - 4 = 0$의 교점인 $\\text{M}(2,\\ 2)$가 선분 $\\text{AB}$의 중점이다.\n$\\overline{\\text{AB}} = 4\\sqrt{2}$이므로 중점 $\\text{M}(2,\\ 2)$로부터 $y = x$를 따라 양쪽으로 $x, y$좌표가 각각 $2$씩 떨어진 두 점은\n$$\\text{A}(0,\\ 0), \\quad \\text{B}(4,\\ 4)$$\n이다. 두 점이 모두 곡선 $y = a^x + b$ 위에 있으므로\n$$0 = a^0 + b \\implies b = -1$$\n$$4 = a^4 - 1 \\implies a^4 = 5 \\implies a = \\sqrt[4]{5} \\quad (a > 1)$$\n따라서 $a + b = \\sqrt[4]{5} - 1$이므로 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "역함수의 교점이 y=x 위에 있음을 이용하는 해석기하 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "중점 $(2,2)$와 거리 $4\\sqrt{2}$로 두 교점 $(0,0), (4,4)$를 구해 대입하는 풀이이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "역함수 대칭축 $y=x$ 위 교점의 중점·거리 기하 조건을 좌표로 환원해야 하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "역함수 대칭성으로 두 교점이 $y=x$ 위에 있음을 파악해 중점 $(2,2)$와 거리 $4\\sqrt{2}$로 $\\text{A}(0,0), \\text{B}(4,4)$를 구한다.",
    "decisiveStep": "$y=x$와 $x+y-4=0$의 교점 $(2,2)$에서 좌우로 $2$씩 이동해 $(0,0), (4,4)$를 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "지수함수와 로그함수의 역함수",
      "l4": "역함수의 교점의 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
      "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
      "why": "지수함수와 역함수 로그함수의 교점 거리·중점 조건 고난도 문항"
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
            "term": "지수함수",
            "src": "stem",
            "quote": "y = a^x + b"
          },
          {
            "term": "로그함수",
            "src": "stem",
            "quote": "y = \\log_a(x - b)"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "a + b의 값은?"
          }
        ],
        "method": [
          {
            "term": "대칭성",
            "src": "solution",
            "quote": "\\text{A}(0, 0), \\text{B}(4, 4)"
          }
        ],
        "condition": [
          {
            "term": "거리",
            "src": "stem",
            "quote": "두 점 \\text{A}, \\text{B} 사이의 거리는 4\\sqrt{2}"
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
    "content": "$10$보다 작은 자연수 $m$ ($m \\ge 2$)에 대하여 $m^{24}$의 $n$제곱근 중에서 정수가 존재하도록 하는 $2$ 이상의 자연수 $n$의 개수가 $7$이 되도록 하는 모든 $m$의 값의 합은?",
    "choices": [
      "$19$",
      "$21$",
      "$23$",
      "$25$",
      "$27$"
    ],
    "answer": "③",
    "solution": "$m^{24}$의 $n$제곱근 중 정수인 것이 존재하려면 $m^{\\frac{24}{n}}$이 정수여야 한다.\n$m$이 어떤 자연수의 거듭제곱인지에 따라 나누면 다음과 같다.\n- $m \\in \\{2,\\ 3,\\ 5,\\ 6,\\ 7\\}$ ($m = r^1$ 꼴): $\\dfrac{24}{n}$이 자연수여야 하므로 $n$은 $24$의 약수($n \\ge 2$)이다. $24 = 2^3 \\times 3$의 약수는 $8$개이므로 $n$의 개수는 $8 - 1 = 7$개이다.\n- $m \\in \\{4,\\ 9\\}$ ($m = r^2$ 꼴): $m^{24} = r^{48}$이므로 $n$은 $48 = 2^4 \\times 3$의 약수($n \\ge 2$)이고 개수는 $10 - 1 = 9$개이다.\n- $m = 8$ ($m = 2^3$ 꼴): $m^{24} = 2^{72}$이므로 $n$은 $72 = 2^3 \\times 3^2$의 약수($n \\ge 2$)이고 개수는 $12 - 1 = 11$개이다.\n\n\n따라서 조건을 만족시키는 $m$은 $2,\\ 3,\\ 5,\\ 6,\\ 7$이므로 그 합은 $2 + 3 + 5 + 6 + 7 = 23$이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "소인수분해와 약수 개수 공식을 결합한 거듭제곱근 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$m$의 거듭제곱 꼴($1, 2, 3$제곱)에 따라 $24k$의 약수 개수를 비교하는 풀이이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑 $m$이 $4, 8, 9$처럼 거듭제곱수일 때 지수가 늘어남을 빠뜨리지 않고 분류해야 하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "$m$을 거듭제곱 형태 $r^k$로 분류해 $n$이 $24k$의 약수($n \\ge 2$)가 되는 개수가 $7$인 $k=1$을 찾는다.",
    "decisiveStep": "$24$의 $2$ 이상 약수 개수가 $7$개임을 확인해 $m \\in \\{2,3,5,6,7\\}$을 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "거듭제곱근",
      "l4": "거듭제곱근의 정수 조건과 약수의 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "거듭제곱근 정수 조건 및 약수 개수 분류 고난도 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "계산형",
      "slots": {
        "given": [
          {
            "term": "거듭제곱근",
            "src": "stem",
            "quote": "m^{24}의 n제곱근 중에서 정수가 존재"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "모든 $m$의 값의 합은?"
          }
        ],
        "method": [
          {
            "term": "지수법칙",
            "src": "solution",
            "quote": "24의 약수"
          }
        ],
        "condition": [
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
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-02",
    "subUnitKey": "H15-M1-02-EXPONENT_LOG_APPLICATION",
    "conceptClusterKey": "H15-M1-02-EXPONENT_LOG_APPLICATION",
    "category": "로그함수",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-EXPONENT_LOG_APPLICATION",
      "H15-M1-02-EXPONENT_LOG_APPLICATION"
    ],
    "content": "[서술형 1] 연립부등식\n$$\\begin{cases} \\left(\\dfrac{4}{5}\\right)^{2x - 1} \\ge \\left(\\dfrac{5}{4}\\right)^{x - 5} \\\\[6pt] \\log_2 x + \\log_2(x + 6) \\le 4 \\end{cases}$$\n을 만족시키는 $x$의 범위를 구하는 과정을 서술하시오.",
    "choices": [],
    "answer": "$0 < x \\le 2$",
    "solution": "(1) 첫 번째 지수부등식의 밑을 $\\dfrac{4}{5}$로 통일하면\n$$\\left(\\frac{4}{5}\\right)^{2x - 1} \\ge \\left(\\frac{4}{5}\\right)^{-x + 5}$$\n밑이 $\\dfrac{4}{5} < 1$이므로 부등호 방향이 반대로 바뀌어\n$$2x - 1 \\le -x + 5 \\implies 3x \\le 6 \\implies x \\le 2$$\n(2) 두 번째 로그부등식의 진수 조건은 $x > 0$이고 $x + 6 > 0$이므로 $x > 0$이다.\n로그의 성질을 적용하면 $\\log_2\\{x(x + 6)\\} \\le \\log_2 16$이고 밑이 $2 > 1$이므로\n$$x^2 + 6x - 16 \\le 0 \\implies (x + 8)(x - 2) \\le 0 \\implies -8 \\le x \\le 2$$\n진수 조건 $x > 0$을 적용하면 $0 < x \\le 2$이다.\n\n\n따라서 (1)과 (2)의 공통 범위는 $0 < x \\le 2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수부등식과 로그부등식의 연립 서술형 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "각 부등식의 밑 조건과 진수 조건을 순서대로 풀어 교집합을 구하는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "감소 지수부등식, 이차 로그부등식, 진수 조건 $x>0$을 모두 챙겨 연립하는 표준 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "지수부등식의 감소 밑 방향 전환으로 $x \\le 2$를 얻고, 로그부등식의 진수 조건 $x > 0$과 $x^2+6x-16 \\le 0$을 연립한다.",
    "decisiveStep": "두 부등식과 진수 조건 $x > 0$의 공통 범위 $0 < x \\le 2$를 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그부등식",
      "l4": "지수부등식과 로그부등식의 연립"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "지수·로그 연립부등식 서술형 문항으로 별도 PT/TPL 키가 매핑되어 있지 않음"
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
            "term": "지수부등식",
            "src": "stem",
            "quote": "\\left(\\dfrac{4}{5}\\right)^{2x - 1} \\ge \\left(\\dfrac{5}{4}\\right)^{x - 5}"
          },
          {
            "term": "로그부등식",
            "src": "stem",
            "quote": "\\log_2 x + \\log_2(x + 6) \\le 4"
          }
        ],
        "goal": [
          {
            "term": "부등식",
            "src": "stem",
            "quote": "x의 범위를 구하는 과정을 서술하시오."
          }
        ],
        "method": [
          {
            "term": "진수",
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
    "content": "[서술형 2] 방정식\n$$4^x - k \\cdot 2^x + k \\cdot \\dfrac{1}{2^x} + 4k + 7 + \\dfrac{1}{4^x} = 0$$\n이 실근을 갖기 위한 실수 $k$의 값의 범위는 $k \\ge \\alpha$ 또는 $k \\le \\beta$이다. $|\\beta - \\alpha|$의 값을 구하는 과정을 서술하시오.",
    "choices": [],
    "answer": "$20$",
    "solution": "$t = 2^x - 2^{-x}$로 치환하면 실수 $x$ 전체에 대하여 $t$는 모든 실수 값을 가질 수 있고, $4^x + 4^{-x} = t^2 + 2$이다.\n주어진 방정식을 $t$에 대한 식으로 나타내면\n$$(t^2 + 2) - kt + 4k + 7 = 0 \\implies t^2 - kt + 4k + 9 = 0$$\n원래 방정식이 실근 $x$를 가지려면 이 $t$에 대한 이차방정식이 실근을 가져야 하므로 판별식 $D \\ge 0$이어야 한다.\n$$\\begin{aligned}\nD &= (-k)^2 - 4(4k + 9) \\ge 0 \\\\\nk^2 - 16k - 36 &\\ge 0 \\\\\n(k - 18)(k + 2) &\\ge 0\n\\end{aligned}$$\n따라서 $k \\ge 18$ 또는 $k \\le -2$이므로 $\\alpha = 18$, $\\beta = -2$이고, $|\\beta - \\alpha| = |-2 - 18| = 20$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "대칭 지수방정식의 치환 $2^x - 2^{-x}=t$와 판별식을 결합한 서술형 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$t$의 치역이 실수 전체임을 밝힌 뒤 판별식 $D \\ge 0$을 푸는 풀이이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "치환 $t=2^x-2^{-x}$의 치역이 실수 전체임을 파악하고 이차방정식 판별식으로 연결해야 하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "$t = 2^x - 2^{-x}$의 치역이 실수 전체임을 확인한 뒤 $t^2 - kt + 4k + 9 = 0$의 판별식 $D \\ge 0$을 푼다.",
    "decisiveStep": "$4^x + 4^{-x} = t^2 + 2$로 치환해 $k^2 - 16k - 36 \\ge 0$에서 $\\alpha=18, \\beta=-2$를 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수방정식",
      "l4": "2^x - 2^-x 꼴의 치환과 실근 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "상반 지수방정식 치환 및 판별식 고난도 서술형 문항"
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
            "quote": "4^x - k \\cdot 2^x + k \\cdot \\dfrac{1}{2^x} + 4k + 7 + \\dfrac{1}{4^x} = 0"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "|\\beta - \\alpha|의 값을 구하는 과정을 서술하시오."
          }
        ],
        "method": [
          {
            "term": "이차방정식",
            "src": "solution",
            "quote": "t^2 - kt + 4k + 9 = 0"
          }
        ],
        "condition": [
          {
            "term": "방정식",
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
    "content": "[서술형 3] 로그방정식\n$$\\log_{(x^2 + 4x)}(2x - 1) = \\log_{21}(2x - 1)$$\n을 만족시키는 모든 근을 구하는 과정을 서술하시오. (단, 로그가 성립하기 위한 모든 조건을 반드시 포함하여 서술할 것)",
    "choices": [],
    "answer": "$1,\\ 3$",
    "solution": "로그가 정의되기 위한 조건을 먼저 구하면 다음과 같다.\n(1) 진수 조건: $2x - 1 > 0 \\implies x > \\dfrac{1}{2}$\n(2) 밑 조건: $x^2 + 4x > 0$이고 $x^2 + 4x \\neq 1$이어야 하므로 $x < -4$ 또는 $x > 0$ ($x \\neq -2 \\pm \\sqrt{5}$).\n따라서 공통 조건은 $x > \\dfrac{1}{2}$ ($x \\neq -2 + \\sqrt{5}$)이다.\n\n\n이제 주어진 방정식이 성립하려면 진수가 $1$이거나 두 밑이 같아야 한다.\n(i) 진수가 $1$일 때: $2x - 1 = 1 \\implies x = 1$. ($x = 1$은 공통 조건을 만족시키므로 근이다.)\n(ii) 두 밑이 같을 때: $x^2 + 4x = 21 \\implies (x + 7)(x - 3) = 0 \\implies x = -7$ 또는 $x = 3$.\n공통 조건 $x > \\dfrac{1}{2}$에 의해 $x = 3$만 근이다.\n\n\n따라서 구하는 모든 근은 $x = 1,\\ 3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "진수가 같은 로그방정식의 두 해법(진수=1 또는 밑 일치)과 로그 정의 조건을 묻는 서술형 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "밑·진수 조건 확인 후 진수=1과 밑=21 경우를 분리해 푸는 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "진수가 $1$이 되는 근을 놓치지 않고 밑과 진수의 성립 조건까지 엄밀하게 서술해야 하는 문항이다.",
    "level": "상",
    "primaryMethod": "밑·진수 조건을 먼저 세운 뒤 진수가 $1$인 경우($x=1$)와 밑이 같은 경우($x^2+4x=21$)로 나누어 근을 구한다.",
    "decisiveStep": "진수 $=1$($x=1$)과 밑 $=21$($x=3$)을 모두 챙기고 $x=-7$을 진수·밑 조건으로 제외하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그방정식",
      "l4": "진수가 같은 로그방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "진수가 같은 로그방정식 서술형 문항으로 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "계산형",
      "slots": {
        "given": [
          {
            "term": "로그방정식",
            "src": "stem",
            "quote": "\\log_{(x^2 + 4x)}(2x - 1) = \\log_{21}(2x - 1)"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "모든 근을 구하는 과정을 서술하시오."
          }
        ],
        "method": [
          {
            "term": "밑",
            "src": "solution",
            "quote": "x^2 + 4x = 21"
          },
          {
            "term": "진수",
            "src": "solution",
            "quote": "2x - 1 = 1"
          }
        ],
        "condition": [
          {
            "term": "진수",
            "src": "solution",
            "quote": "2x - 1 > 0"
          }
        ]
      },
      "steps": []
    },
    "hold": ""
  }
];
