window.examTitle = "24_강남여고_1학기_중간_고2_수학I_유사3";
window.examDisplayTitle = "24_강남여고_1학기_중간_고2_수학I_유사3";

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
    "content": "$32^{\\frac{3}{5}} \\times 2^{-2}$의 값은?",
    "choices": [
      "$1$",
      "$2$",
      "$4$",
      "$8$",
      "$16$"
    ],
    "answer": "②",
    "solution": "밑을 $2$로 통일하여 지수법칙을 적용하면 다음과 같다.\n$$\\begin{aligned}\n32^{\\frac{3}{5}} \\times 2^{-2} &= (2^5)^{\\frac{3}{5}} \\times 2^{-2} \\\\\n&= 2^3 \\times 2^{-2} \\\\\n&= 2^{3 - 2} = 2^1 = 2\n\\end{aligned}$$\n따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "단순 지수 계산 문항이므로 시각 자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "지수법칙으로 대수적으로 완결되는 순수 수식 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑을 $2$로 바꾸어 지수법칙 한 번으로 계산되는 기초 문항이다.",
    "primaryMethod": "밑을 $2$로 통일한 뒤 유리수 지수와 음의 지수의 지수법칙을 적용해 곱셈을 계산한다.",
    "decisiveStep": "$32^{\\frac{3}{5}} = (2^5)^{\\frac{3}{5}} = 2^3$으로 바꾸어 $2^{-2}$과 지수를 더하는 단계",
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
      "format": "계산형",
      "slots": {
        "given": [
          {
            "term": "지수",
            "src": "stem",
            "quote": "32^{\\frac{3}{5}} \\times 2^{-2}"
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
            "quote": "2^{3 - 2} = 2^1 = 2"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-003",
    "problemTypeKey": "PT_EXPONENT_CALCULATION",
    "templateKey": "TPL_EXPONENT_RATIONAL_POWER_OPERATION",
    "standardUnit": "지수의 뜻과 성질",
    "standardUnitOrder": 1,
    "subUnit": "지수의 뜻과 성질"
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
    "content": "$\\log_4 a = \\dfrac{5}{2}$일 때, 양수 $a$의 값은?",
    "choices": [
      "$8$",
      "$16$",
      "$24$",
      "$32$",
      "$64$"
    ],
    "answer": "④",
    "solution": "로그의 정의에 의하여 $a$를 거듭제곱으로 나타내면 다음과 같다.\n$$\\begin{aligned}\na &= 4^{\\frac{5}{2}} \\\\\n&= (2^2)^{\\frac{5}{2}} = 2^5 = 32\n\\end{aligned}$$\n따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그의 정의를 적용하는 순수 수식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "로그를 지수 꼴로 바꾸어 바로 값을 구하는 수식 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그의 정의 한 번만 적용하면 즉시 답이 나오는 기초 문항이다.",
    "primaryMethod": "로그의 정의 $\\log_b a = c \\iff a = b^c$를 이용하여 양수 $a$의 값을 구한다.",
    "decisiveStep": "$a = 4^{\\frac{5}{2}} = (2^2)^{\\frac{5}{2}} = 2^5 = 32$로 계산하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 뜻",
      "l4": "로그의 정의"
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
            "quote": "\\log_4 a = \\dfrac{5}{2}"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "양수 $a$의 값은?"
          }
        ],
        "method": [
          {
            "term": "지수법칙",
            "src": "solution",
            "quote": "a = 4^{\\frac{5}{2}} = 32"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-007",
    "problemTypeKey": "",
    "templateKey": "",
    "standardUnit": "로그의 뜻과 성질",
    "standardUnitOrder": 2,
    "subUnit": "로그의 뜻과 성질"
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
    "content": "다음 중 옳지 않은 것은?",
    "choices": [
      "$150^\\circ = \\dfrac{5}{6}\\pi$",
      "$\\dfrac{3}{5}\\pi = 108^\\circ$",
      "$225^\\circ = \\dfrac{5}{4}\\pi$",
      "$\\dfrac{7}{9}\\pi = 160^\\circ$",
      "$-135^\\circ = -\\dfrac{3}{4}\\pi$"
    ],
    "answer": "④",
    "solution": "$\\pi\\text{ rad} = 180^\\circ$을 이용하여 각 선지를 환산하면 다음과 같다.\n$$\\begin{aligned}\n\\text{① } & 150^\\circ = 150 \\times \\frac{\\pi}{180} = \\frac{5}{6}\\pi \\text{ (참)} \\\\\n\\text{② } & \\frac{3}{5}\\pi = \\frac{3}{5} \\times 180^\\circ = 108^\\circ \\text{ (참)} \\\\\n\\text{③ } & 225^\\circ = 225 \\times \\frac{\\pi}{180} = \\frac{5}{4}\\pi \\text{ (참)} \\\\\n\\text{④ } & \\frac{7}{9}\\pi = \\frac{7}{9} \\times 180^\\circ = 140^\\circ \\neq 160^\\circ \\text{ (거짓)} \\\\\n\\text{⑤ } & -135^\\circ = -135 \\times \\frac{\\pi}{180} = -\\frac{3}{4}\\pi \\text{ (참)}\n\\end{aligned}$$\n따라서 옳지 않은 것은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "육십분법과 호도법의 단위 변환을 판별하는 순수 수식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "비례식 환산으로 각 선지의 참·거짓을 판별하는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다섯 개의 각도 변환을 일일이 확인해야 하므로 기본 계산보다 한 단계 더 소요되는 문항이다.",
    "primaryMethod": "$\\pi = 180^\\circ$의 관계를 이용하여 다섯 선지의 육십분법과 호도법 변환을 각각 검증한다.",
    "decisiveStep": "$\\frac{7}{9}\\pi = \\frac{7}{9} \\times 180^\\circ = 140^\\circ \\neq 160^\\circ$임을 확인하는 단계",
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
      "format": "판별형",
      "slots": {
        "given": [
          {
            "term": "호도법",
            "src": "stem",
            "quote": "\\dfrac{7}{9}\\pi = 160^\\circ"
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
            "term": "육십분법",
            "src": "solution",
            "quote": "\\frac{7}{9} \\times 180^\\circ = 140^\\circ"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-030",
    "problemTypeKey": "PT_TRIGONOMETRIC_DEFINITION",
    "templateKey": "TPL_RADIAN_DEGREE_QUADRANT_JUDGMENT",
    "standardUnit": "삼각함수의 뜻과 값",
    "standardUnitOrder": 5,
    "subUnit": "삼각함수의 뜻과 값"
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
    "content": "중심각의 크기가 $\\dfrac{2}{3}\\pi$이고 호의 길이가 $4\\pi$인 부채꼴의 넓이는?",
    "choices": [
      "$4\\pi$",
      "$6\\pi$",
      "$8\\pi$",
      "$10\\pi$",
      "$12\\pi$"
    ],
    "answer": "⑤",
    "solution": "부채꼴의 반지름의 길이를 $r$라 하면 호의 길이 공식 $l = r\\theta$에 의하여\n$$\\begin{aligned}\n4\\pi &= r \\cdot \\frac{2}{3}\\pi \\\\\nr &= 6\n\\end{aligned}$$\n따라서 부채꼴의 넓이 $S$는\n$$S = \\frac{1}{2} r l = \\frac{1}{2} \\times 6 \\times 4\\pi = 12\\pi$$\n이므로 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "부채꼴의 호의 길이와 넓이 공식으로 바로 풀리는 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "공식 $l=r\\theta$와 $S=\\frac{1}{2}rl$을 순차 적용하는 수식 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "호의 길이로부터 반지름을 먼저 구한 뒤 넓이 공식에 대입하는 2단계 문항이다.",
    "primaryMethod": "부채꼴의 호의 길이 공식 $l=r\\theta$로 반지름 $r$을 구한 뒤 넓이 공식 $S=\\frac{1}{2}rl$을 적용한다.",
    "decisiveStep": "$4\\pi = r \\cdot \\frac{2}{3}\\pi$에서 $r=6$을 구해 $S = \\frac{1}{2} \\times 6 \\times 4\\pi = 12\\pi$를 얻는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "일반각과 호도법",
      "l4": "부채꼴의 호의 길이와 넓이"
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
            "quote": "중심각의 크기가 $\\dfrac{2}{3}\\pi$이고 호의 길이가 $4\\pi$"
          }
        ],
        "goal": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "부채꼴의 넓이는?"
          }
        ],
        "method": [
          {
            "term": "호도법",
            "src": "solution",
            "quote": "S = \\frac{1}{2} \\times 6 \\times 4\\pi = 12\\pi"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-030",
    "problemTypeKey": "PT_RADIAN_SECTOR_GEOMETRY",
    "templateKey": "TPL_RADIAN_SECTOR_GEOMETRY_FORMULA",
    "standardUnit": "삼각함수의 뜻과 값",
    "standardUnitOrder": 5,
    "subUnit": "삼각함수의 뜻과 값"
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
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
    "conceptClusterKey": "EXPONENTIAL_FUNCTION_APPLICATION",
    "category": "지수함수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-01-EXPONENT"
    ],
    "content": "방정식 $8^x = \\left(\\dfrac{1}{2}\\right)^{x - 16}$을 만족시키는 실수 $x$의 값은?",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "④",
    "solution": "양변의 밑을 $2$로 통일하면 다음과 같다.\n$$\\begin{aligned}\n(2^3)^x &= (2^{-1})^{x - 16} \\\\\n2^{3x} &= 2^{-x + 16}\n\\end{aligned}$$\n밑이 같으므로 지수를 비교하면 $3x = -x + 16$, 즉 $4x = 16$이므로 $x = 4$이다. 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수방정식의 기본 풀이 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "밑을 $2$로 통일하여 일차방정식을 푸는 순수 수식 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑을 $2$로 맞추면 바로 일차방정식으로 풀리는 기초 문항이다.",
    "primaryMethod": "양변의 밑을 $2$로 통일한 뒤 지수 비교를 통해 일차방정식을 푼다.",
    "decisiveStep": "$2^{3x} = 2^{-x+16}$에서 $3x = -x + 16$을 세워 $x = 4$를 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수방정식",
      "l4": "밑을 같게 할 수 있는 지수방정식"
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
            "quote": "8^x = \\left(\\dfrac{1}{2}\\right)^{x - 16}"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "실수 $x$의 값은?"
          }
        ],
        "method": [
          {
            "term": "지수법칙",
            "src": "solution",
            "quote": "3x = -x + 16"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-015",
    "problemTypeKey": "",
    "templateKey": "",
    "standardUnit": "지수함수",
    "standardUnitOrder": 3,
    "subUnit": "지수함수의 활용"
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
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "LOGARITHMIC_FUNCTION_APPLICATION",
    "category": "로그함수",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-LOGARITHM"
    ],
    "content": "방정식 $\\log_4(3x - 2) = 2$를 만족시키는 실수 $x$의 값은?",
    "choices": [
      "$6$",
      "$5$",
      "$4$",
      "$3$",
      "$2$"
    ],
    "answer": "①",
    "solution": "진수 조건에 의하여 $3x - 2 > 0$, 즉 $x > \\dfrac{2}{3}$이다.\n로그의 정의를 적용하면\n$$\\begin{aligned}\n3x - 2 &= 4^2 = 16 \\\\\n3x &= 18 \\\\\nx &= 6\n\\end{aligned}$$\n이는 진수 조건을 만족시키므로 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "기본 로그방정식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "진수 조건 확인 후 로그의 정의로 일차방정식을 푸는 수식 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그의 정의를 한 번 적용해 일차방정식을 푸는 기초 문항이다.",
    "primaryMethod": "진수 조건을 확인한 뒤 로그의 정의를 적용해 일차방정식을 푼다.",
    "decisiveStep": "$3x - 2 = 4^2 = 16$에서 $x = 6$을 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그방정식",
      "l4": "간단한 로그방정식"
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
            "quote": "\\log_4(3x - 2) = 2"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "실수 $x$의 값은?"
          }
        ],
        "method": [
          {
            "term": "로그",
            "src": "solution",
            "quote": "3x - 2 = 4^2 = 16"
          }
        ],
        "condition": [
          {
            "term": "진수",
            "src": "solution",
            "quote": "3x - 2 > 0"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-023",
    "problemTypeKey": "PT_LOG_EQUATION_DOMAIN",
    "templateKey": "TPL_LOG_EQUATION_ARGUMENT_FILTER",
    "standardUnit": "로그함수",
    "standardUnitOrder": 4,
    "subUnit": "로그함수의 활용"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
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
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-01-EXPONENT"
    ],
    "content": "다음 계산 과정에서 처음으로 등호가 성립하지 않는 곳은?\n$$343 = 7^3 \\underset{\\text{①}}{=} (\\sqrt{49})^3 \\underset{\\text{②}}{=} 49^{\\frac{3}{2}} \\underset{\\text{③}}{=} \\{(-7)^2\\}^{\\frac{3}{2}} \\underset{\\text{④}}{=} (-7)^3 \\underset{\\text{⑤}}{=} -343$$",
    "choices": [
      "①",
      "②",
      "③",
      "④",
      "⑤"
    ],
    "answer": "④",
    "solution": "각 등호의 성립 여부를 차례대로 확인하면 다음과 같다.\n$$\\begin{aligned}\n\\text{① } & \\sqrt{49} = 7 \\text{이므로 } 7^3 = (\\sqrt{49})^3 \\text{ (성립)} \\\\\n\\text{② } & \\sqrt{49} = 49^{\\frac{1}{2}} \\text{이므로 } (\\sqrt{49})^3 = 49^{\\frac{3}{2}} \\text{ (성립)} \\\\\n\\text{③ } & 49 = (-7)^2 \\text{이므로 } 49^{\\frac{3}{2}} = \\{(-7)^2\\}^{\\frac{3}{2}} \\text{ (성립)} \\\\\n\\text{④ } & \\text{지수가 유리수 } \\frac{3}{2}\\text{일 때 밑이 음수 } (-7 < 0)\\text{이면 지수법칙 } (a^m)^n = a^{mn}\\text{을} \\\\\n& \\text{적용할 수 없다. 실제로 } \\{(-7)^2\\}^{\\frac{3}{2}} = 49^{\\frac{3}{2}} = 343 \\neq (-7)^3 \\text{ (성립하지 않음)}\n\\end{aligned}$$\n따라서 처음으로 등호가 성립하지 않는 곳은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수법칙의 밑 조건 오류를 판별하는 순수 수식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "각 등호별 밑과 지수의 조건을 검증하는 논증 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "유리수 지수에서 밑이 양수여야 한다는 개념적 함정을 정확히 구분해야 하는 문항이다.",
    "primaryMethod": "지수가 유리수일 때 지수법칙은 밑이 양수인 경우에만 성립함을 이용하여 오류 지점을 판별한다.",
    "decisiveStep": "④에서 밑이 $-7 < 0$이므로 $\\{(-7)^2\\}^{\\frac{3}{2}} = (-7)^3$이 성립하지 않음을 짚는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수의 확장",
      "l4": "지수가 유리수일 때의 지수법칙"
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
            "quote": "\\{(-7)^2\\}^{\\frac{3}{2}} \\underset{\\text{④}}{=} (-7)^3"
          }
        ],
        "goal": [
          {
            "term": "성질",
            "src": "stem",
            "quote": "처음으로 등호가 성립하지 않는 곳은?"
          }
        ],
        "method": [
          {
            "term": "지수법칙",
            "src": "solution",
            "quote": "지수가 유리수 \\frac{3}{2}일 때 밑이 음수"
          }
        ],
        "condition": [
          {
            "term": "밑",
            "src": "solution",
            "quote": "밑이 음수 (-7 < 0)"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-003",
    "problemTypeKey": "PT_EXPONENT_LAW_APPLICATION",
    "templateKey": "TPL_EXPONENT_LAW_STATEMENT_AUDIT",
    "standardUnit": "지수의 뜻과 성질",
    "standardUnitOrder": 1,
    "subUnit": "지수의 뜻과 성질"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "questionType": "객관식",
    "score": 3.5,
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
      "H15-M1-05-TRIGONOMETRIC_RELATION",
      "H15-M1-05-TRIGONOMETRIC_RELATION"
    ],
    "content": "$\\sin(-\\theta) = \\dfrac{3}{5}$이고 $\\tan\\theta > 0$일 때, $\\cos(\\pi + \\theta)$의 값은?",
    "choices": [
      "$-\\dfrac{4}{5}$",
      "$-\\dfrac{3}{5}$",
      "$\\dfrac{1}{5}$",
      "$\\dfrac{3}{5}$",
      "$\\dfrac{4}{5}$"
    ],
    "answer": "⑤",
    "solution": "$\\sin(-\\theta) = -\\sin\\theta = \\dfrac{3}{5}$이므로 $\\sin\\theta = -\\dfrac{3}{5} < 0$이다.\n이때 $\\tan\\theta > 0$이므로 $\\theta$는 제$3$사분면의 각이고, 따라서 $\\cos\\theta < 0$이다.\n$\\sin^2\\theta + \\cos^2\\theta = 1$에서\n$$\\begin{aligned}\n\\cos\\theta &= -\\sqrt{1 - \\left(-\\frac{3}{5}\\right)^2} \\\\\n&= -\\sqrt{\\frac{16}{25}} = -\\frac{4}{5}\n\\end{aligned}$$\n따라서 구하는 값은\n$$\\cos(\\pi + \\theta) = -\\cos\\theta = -\\left(-\\frac{4}{5}\\right) = \\frac{4}{5}$$\n이므로 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각함수의 부호와 각 변환 공식을 적용하는 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "사분면 판별 후 제곱관계와 각 변환으로 값을 구하는 수식 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음각 변환, 사분면 부호 판별, 제곱관계, $\\pi+\\theta$ 변환이 함께 쓰이는 중급 문항이다.",
    "primaryMethod": "음각 공식으로 $\\sin\\theta$의 부호를 정하고 $\\tan\\theta > 0$과 결합해 사분면을 판별한 뒤 $\\cos\\theta$와 $\\cos(\\pi+\\theta)$를 계산한다.",
    "decisiveStep": "$\\sin\\theta = -\\frac{3}{5} < 0$, $\\tan\\theta > 0$으로부터 $\\theta$가 제$3$사분면의 각임을 판별해 $\\cos\\theta = -\\frac{4}{5}$를 얻는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수 사이의 관계",
      "l4": "삼각함수의 값의 부호"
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
            "quote": "\\sin(-\\theta) = \\dfrac{3}{5}"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "\\cos(\\pi + \\theta)의 값은?"
          }
        ],
        "method": [
          {
            "term": "사분면",
            "src": "solution",
            "quote": "\\theta는 제3사분면의 각"
          }
        ],
        "condition": [
          {
            "term": "삼각함수",
            "src": "stem",
            "quote": "\\tan\\theta > 0"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-032",
    "problemTypeKey": "PT_TRIG_QUADRANT_EVALUATION",
    "templateKey": "TPL_TRIG_SIGN_PYTHAGOREAN_RATIO",
    "standardUnit": "삼각함수의 뜻과 값",
    "standardUnitOrder": 5,
    "subUnit": "삼각함수의 뜻과 값"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "questionType": "객관식",
    "score": 3.5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": "H15-M1-03-EXPONENTIAL_FUNCTION_GRAPH",
    "conceptClusterKey": "EXPONENTIAL_FUNCTION_GRAPH",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPONENTIAL_FUNCTION_GRAPH",
      "H15-M1-03-EXPONENTIAL_FUNCTION_GRAPH"
    ],
    "content": "곡선 $y = 4^{x - 2} + a$의 점근선과 곡선 $y = \\log_5(3x - b)$의 점근선의 교점의 좌표가 $(2,\\ 7)$일 때, 두 상수 $a,\\ b$에 대하여 $a + b$의 값은?",
    "choices": [
      "$9$",
      "$11$",
      "$13$",
      "$15$",
      "$17$"
    ],
    "answer": "③",
    "solution": "지수함수 $y = 4^{x - 2} + a$의 그래프의 점근선의 방정식은 $y = a$이다.\n로그함수 $y = \\log_5(3x - b)$의 그래프의 점근선은 진수가 $0$이 되는 직선이므로\n$$3x - b = 0 \\iff x = \\frac{b}{3}$$\n두 점근선 $y = a$와 $x = \\dfrac{b}{3}$의 교점의 좌표가 $\\left(\\dfrac{b}{3},\\ a\\right) = (2,\\ 7)$이므로\n$$a = 7, \\quad \\frac{b}{3} = 2 \\implies b = 6$$\n따라서 $a + b = 7 + 6 = 13$이므로 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수함수와 로그함수의 점근선 방정식을 구하는 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 점근선의 방정식을 연립하여 미정계수를 결정하는 수식 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수함수와 로그함수의 점근선을 동시에 구해 미정계수를 결정하는 중급 문항이다.",
    "primaryMethod": "지수함수의 수평 점근선 $y=a$와 로그함수의 수직 점근선 $x=\\frac{b}{3}$를 각각 구해 교점 $(2, 7)$과 비교한다.",
    "decisiveStep": "로그함수의 점근선 $3x-b=0$, 즉 $x=\\frac{b}{3}=2$와 지수함수의 점근선 $y=a=7$을 연립하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 뜻과 그래프",
      "l4": "지수함수의 평행이동"
    },
    "crossConceptKeys": [
      "CC_LOGARITHMIC_FUNCTION_GRAPH"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "format": "계산형",
      "slots": {
        "given": [
          {
            "term": "지수함수",
            "src": "stem",
            "quote": "y = 4^{x - 2} + a"
          },
          {
            "term": "로그함수",
            "src": "stem",
            "quote": "y = \\log_5(3x - b)"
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
            "quote": "y = a와 x = \\frac{b}{3}"
          }
        ],
        "condition": [
          {
            "term": "교점",
            "src": "stem",
            "quote": "교점의 좌표가 (2, 7)"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-014",
    "problemTypeKey": "",
    "templateKey": "",
    "standardUnit": "지수함수",
    "standardUnitOrder": 3,
    "subUnit": "지수함수의 그래프"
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
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-07",
    "subUnitKey": "H15-M1-07-TRIGONOMETRIC_INEQUALITY",
    "conceptClusterKey": "H15-M1-07-TRIGONOMETRIC_INEQUALITY",
    "category": "삼각함수의 그래프",
    "tags": [
      "H15-M1-07",
      "H15-M1-07-TRIGONOMETRIC_INEQUALITY",
      "H15-M1-07-TRIGONOMETRIC_INEQUALITY"
    ],
    "content": "$0 \\le x < 2\\pi$에서 부등식\n$$\\sin x + \\cos\\left(\\dfrac{\\pi}{2} - x\\right) < -1$$\n의 해가 $a < x < b$일 때, $b - a$의 값은?",
    "choices": [
      "$\\dfrac{2}{3}\\pi$",
      "$\\dfrac{5}{6}\\pi$",
      "$\\pi$",
      "$\\dfrac{7}{6}\\pi$",
      "$\\dfrac{4}{3}\\pi$"
    ],
    "answer": "①",
    "solution": "$\\cos\\left(\\dfrac{\\pi}{2} - x\\right) = \\sin x$이므로 주어진 부등식은 다음과 같이 정리된다.\n$$\\begin{aligned}\n\\sin x + \\sin x &< -1 \\\\\n2\\sin x &< -1 \\\\\n\\sin x &< -\\frac{1}{2}\n\\end{aligned}$$\n$0 \\le x < 2\\pi$의 범위에서 $\\sin x = -\\dfrac{1}{2}$인 $x$의 값은 $x = \\dfrac{7}{6}\\pi,\\ \\dfrac{11}{6}\\pi$이므로 $\\sin x < -\\dfrac{1}{2}$의 해는\n$$\\frac{7}{6}\\pi < x < \\frac{11}{6}\\pi$$\n따라서 $a = \\dfrac{7}{6}\\pi$, $b = \\dfrac{11}{6}\\pi$이므로\n$$b - a = \\frac{11}{6}\\pi - \\frac{7}{6}\\pi = \\frac{2}{3}\\pi$$\n이므로 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "여각 공식으로 간단히 정리되는 기본 삼각부등식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$\\sin x < -\\frac{1}{2}$의 특수각 경계를 구하여 차를 계산하는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각 변환 후 특수각을 이용해 삼각부등식의 해의 구간을 구하는 중급 문항이다.",
    "primaryMethod": "여각 공식을 이용해 부등식을 $\\sin x < -\\frac{1}{2}$로 정리한 뒤 $[0, 2\\pi)$에서 해의 구간을 구한다.",
    "decisiveStep": "$2\\sin x < -1$에서 $\\frac{7}{6}\\pi < x < \\frac{11}{6}\\pi$를 구해 $b - a = \\frac{2}{3}\\pi$를 계산하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "삼각부등식",
      "l4": "일차식의 꼴의 삼각부등식"
    },
    "crossConceptKeys": [
      "CC_TRIGONOMETRIC_IDENTITY"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "format": "계산형",
      "slots": {
        "given": [
          {
            "term": "삼각부등식",
            "src": "stem",
            "quote": "\\sin x + \\cos\\left(\\dfrac{\\pi}{2} - x\\right) < -1"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "b - a의 값은?"
          }
        ],
        "method": [
          {
            "term": "삼각함수",
            "src": "solution",
            "quote": "\\sin x < -\\frac{1}{2}"
          }
        ],
        "condition": [
          {
            "term": "부등식",
            "src": "stem",
            "quote": "0 \\le x < 2\\pi"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-035",
    "problemTypeKey": "PT_TRIGONOMETRIC_INEQUALITY",
    "templateKey": "TPL_TRIGONOMETRIC_INEQUALITY_INTERVAL_SOLVE",
    "standardUnit": "삼각방정식과 삼각부등식",
    "standardUnitOrder": 7,
    "subUnit": "삼각부등식"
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
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "conceptClusterKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_RELATION",
      "H15-M1-05-TRIGONOMETRIC_RELATION"
    ],
    "content": "$$\\dfrac{\\cos\\left(\\dfrac{\\pi}{2} - \\theta\\right)}{\\sin(\\pi + \\theta)\\cos^2(\\pi - \\theta)} + \\dfrac{\\cos\\left(\\dfrac{3}{2}\\pi + \\theta\\right)\\tan^2(2\\pi - \\theta)}{\\sin(\\pi - \\theta)} - \\dfrac{\\cos\\left(\\dfrac{5}{2}\\pi + \\theta\\right)}{\\sin(\\pi + \\theta)}$$\n의 값은? (단, 분모가 $0$이 되지 않는 실수 $\\theta$에 대하여 구한다.)",
    "choices": [
      "$-3$",
      "$-2$",
      "$-1$",
      "$0$",
      "$1$"
    ],
    "answer": "②",
    "solution": "삼각함수의 각 변환 공식을 각 항에 적용하면 다음과 같다.\n$$\\begin{aligned}\n\\cos\\left(\\frac{\\pi}{2} - \\theta\\right) &= \\sin\\theta, & \\sin(\\pi + \\theta) &= -\\sin\\theta, & \\cos(\\pi - \\theta) &= -\\cos\\theta \\\\\n\\cos\\left(\\frac{3}{2}\\pi + \\theta\\right) &= \\sin\\theta, & \\tan(2\\pi - \\theta) &= -\\tan\\theta, & \\sin(\\pi - \\theta) &= \\sin\\theta \\\\\n\\cos\\left(\\frac{5}{2}\\pi + \\theta\\right) &= \\cos\\left(\\frac{\\pi}{2} + \\theta\\right) = -\\sin\\theta\n\\end{aligned}$$\n이를 주어진 식에 대입하여 정리하면\n$$\\begin{aligned}\n(\\text{주어진 식}) &= \\frac{\\sin\\theta}{(-\\sin\\theta)(-\\cos\\theta)^2} + \\frac{\\sin\\theta (-\\tan\\theta)^2}{\\sin\\theta} - \\frac{-\\sin\\theta}{-\\sin\\theta} \\\\\n&= -\\frac{1}{\\cos^2\\theta} + \\tan^2\\theta - 1 \\\\\n&= -\\frac{1}{\\cos^2\\theta} + \\frac{\\sin^2\\theta}{\\cos^2\\theta} - 1 \\\\\n&= \\frac{\\sin^2\\theta - 1}{\\cos^2\\theta} - 1 = \\frac{-\\cos^2\\theta}{\\cos^2\\theta} - 1 = -1 - 1 = -2\n\\end{aligned}$$\n따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각함수의 각 변환과 제곱관계를 이용하는 순수 식 정리 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "세 분수항을 $\\sin\\theta, \\cos\\theta$로 통일하여 상수로 약분하는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "여러 개의 각 변환 공식과 $\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta}$, $\\sin^2\\theta+\\cos^2\\theta=1$을 실수 없이 결합해야 하는 문항이다.",
    "primaryMethod": "주기성과 $\\frac{n\\pi}{2}\\pm\\theta$ 각 변환으로 각 항을 정리한 뒤 $1 - \\sin^2\\theta = \\cos^2\\theta$를 적용해 상수로 약분한다.",
    "decisiveStep": "$-\\frac{1}{\\cos^2\\theta} + \\tan^2\\theta = \\frac{\\sin^2\\theta - 1}{\\cos^2\\theta} = -1$로 정리하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 성질",
      "l4": "삼각함수의 성질의 활용"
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
            "quote": "\\frac{\\cos\\left(\\frac{\\pi}{2} - \\theta\\right)}{\\sin(\\pi + \\theta)\\cos^2(\\pi - \\theta)}"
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
            "term": "성질",
            "src": "solution",
            "quote": "\\frac{\\sin^2\\theta - 1}{\\cos^2\\theta} = -1"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-034",
    "problemTypeKey": "PT_TRIGONOMETRIC_RELATION",
    "templateKey": "TPL_TRIGONOMETRIC_SYMMETRIC_EXPRESSION_EVALUATION",
    "standardUnit": "삼각함수의 뜻과 값",
    "standardUnitOrder": 5,
    "subUnit": "삼각함수의 관계"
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
    "content": "$-8^7$의 $n$제곱근 중에서 정수인 것이 존재하도록 하는 $2$ 이상의 모든 자연수 $n$의 값의 합은?",
    "choices": [
      "$24$",
      "$31$",
      "$34$",
      "$38$",
      "$42$"
    ],
    "answer": "②",
    "solution": "$-8^7 = -(2^3)^7 = -2^{21}$이므로 $-8^7$의 $n$제곱근 중 정수인 것을 $k$라 하면\n$$k^n = -2^{21}$$\n$n$이 짝수이면 $k^n \\ge 0$이므로 음수 $-2^{21}$과 같아질 수 없다. 따라서 $n$은 홀수여야 하며, 이때 $k = -2^{\\frac{21}{n}}$이 정수이어야 한다.\n즉, $n$은 $21$의 홀수인 양의 약수 중 $2$ 이상인 수이므로\n$$n = 3,\\ 7,\\ 21$$\n따라서 구하는 모든 자연수 $n$의 값의 합은 $3 + 7 + 21 = 31$이므로 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "거듭제곱근의 정수 조건을 판별하는 정수론적 수식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "부호 조건(홀수)과 약수 조건을 결합해 $n$을 구하는 수식 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수의 거듭제곱근에서 $n$의 홀짝성 조건과 지수의 약수 조건을 동시에 따져야 하는 문항이다.",
    "primaryMethod": "$-8^7 = -2^{21}$로 소인수분해한 뒤 $k^n = -2^{21}$이 성립하려면 $n$이 $21$의 홀수 약수여야 함을 이용한다.",
    "decisiveStep": "$n$이 홀수이면서 $21$의 약수($n \\ge 2$)인 $3, 7, 21$을 모두 찾는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "거듭제곱근",
      "l4": "거듭제곱근의 성질"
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
            "quote": "-8^7의 n제곱근 중에서 정수인 것이 존재"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "모든 자연수 $n$의 값의 합은?"
          }
        ],
        "method": [
          {
            "term": "지수법칙",
            "src": "solution",
            "quote": "k = -2^{\\frac{21}{n}}"
          }
        ],
        "condition": [
          {
            "term": "거듭제곱근",
            "src": "stem",
            "quote": "2 이상의 모든 자연수 n"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-002",
    "problemTypeKey": "PT_ROOT_INTEGER_FEASIBILITY",
    "templateKey": "TPL_ROOT_INTEGER_EXPONENT_CASE_COUNT",
    "standardUnit": "지수의 뜻과 성질",
    "standardUnitOrder": 1,
    "subUnit": "지수의 뜻과 성질"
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
    "content": "실수 $x$와 $2$ 이상의 자연수 $n$에 대하여 $x$의 $n$제곱근 중에서 실수인 것의 개수를 $f_n(x)$라 할 때,\n$$f_3\\left(\\tan\\dfrac{4}{3}\\pi\\right) + f_4\\left(\\cos\\dfrac{4}{3}\\pi\\right) + f_5\\left(\\sin\\dfrac{5}{4}\\pi\\right) + f_6\\left(\\sin\\dfrac{2}{3}\\pi\\right)$$\n의 값은?",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "③",
    "solution": "각 삼각함수의 값의 부호를 구하면 다음과 같다.\n$$\\begin{aligned}\n\\tan\\frac{4}{3}\\pi &= \\tan\\left(\\pi + \\frac{\\pi}{3}\\right) = \\tan\\frac{\\pi}{3} = \\sqrt{3} > 0 \\\\\n\\cos\\frac{4}{3}\\pi &= \\cos\\left(\\pi + \\frac{\\pi}{3}\\right) = -\\cos\\frac{\\pi}{3} = -\\frac{1}{2} < 0 \\\\\n\\sin\\frac{5}{4}\\pi &= \\sin\\left(\\pi + \\frac{\\pi}{4}\\right) = -\\sin\\frac{\\pi}{4} = -\\frac{\\sqrt{2}}{2} < 0 \\\\\n\\sin\\frac{2}{3}\\pi &= \\sin\\left(\\pi - \\frac{\\pi}{3}\\right) = \\sin\\frac{\\pi}{3} = \\frac{\\sqrt{3}}{2} > 0\n\\end{aligned}$$\n실수 $x$의 $n$제곱근 중 실수인 것의 개수는 $n$이 홀수일 때 항상 $1$개이고, $n$이 짝수일 때 $x > 0$이면 $2$개, $x < 0$이면 $0$개이므로\n$$\\begin{aligned}\nf_3(\\sqrt{3}) &= 1, & f_4\\left(-\\frac{1}{2}\\right) &= 0, & f_5\\left(-\\frac{\\sqrt{2}}{2}\\right) &= 1, & f_6\\left(\\frac{\\sqrt{3}}{2}\\right) &= 2\n\\end{aligned}$$\n따라서 구하는 합은 $1 + 0 + 1 + 2 = 4$이므로 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각함수의 부호와 실수 거듭제곱근의 개수를 결합한 순수 수식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "네 항의 부호와 $n$의 홀짝성을 차례로 판별하는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각함수의 값과 실수 거듭제곱근 개수 개념을 결합한 중급 문항이다.",
    "primaryMethod": "각 삼각함수의 값의 부호를 먼저 구한 뒤 $n$의 홀짝성에 따른 실수 거듭제곱근의 개수 $f_n(x)$를 합산한다.",
    "decisiveStep": "네 삼각함수의 부호가 각각 $+, -, -, +$임을 확인하여 $1+0+1+2=4$를 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "거듭제곱근",
      "l4": "실수인 거듭제곱근의 개수"
    },
    "crossConceptKeys": [
      "CC_QUADRANT_CONDITION"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "format": "계산형",
      "slots": {
        "given": [
          {
            "term": "거듭제곱근",
            "src": "stem",
            "quote": "실수인 것의 개수를 f_n(x)"
          },
          {
            "term": "삼각함수",
            "src": "stem",
            "quote": "\\tan\\dfrac{4}{3}\\pi"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "값은?"
          }
        ],
        "method": [
          {
            "term": "거듭제곱근",
            "src": "solution",
            "quote": "f_3(\\sqrt{3}) = 1, f_4(-\\frac{1}{2}) = 0"
          }
        ],
        "condition": [
          {
            "term": "거듭제곱근",
            "src": "stem",
            "quote": "2 이상의 자연수 n"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-002",
    "problemTypeKey": "",
    "templateKey": "",
    "standardUnit": "지수의 뜻과 성질",
    "standardUnitOrder": 1,
    "subUnit": "지수의 뜻과 성질"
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
    "content": "$x$에 대한 이차방정식 $x^2 - 6x + 8a\\sin\\theta = 0$의 두 근이 $\\cos\\theta$, $\\tan\\theta$일 때, $\\dfrac{1 + \\sin\\theta - \\sin^2\\theta}{a\\cos\\theta}$의 값은? (단, $0 < \\theta < \\dfrac{\\pi}{2}$이다.)",
    "choices": [
      "$24$",
      "$32$",
      "$36$",
      "$42$",
      "$48$"
    ],
    "answer": "⑤",
    "solution": "이차방정식의 근과 계수의 관계에 의하여\n$$\\begin{aligned}\n\\cos\\theta + \\tan\\theta &= 6 \\qquad \\cdots\\text{①} \\\\\n\\cos\\theta \\tan\\theta &= 8a\\sin\\theta \\qquad \\cdots\\text{②}\n\\end{aligned}$$\n$0 < \\theta < \\dfrac{\\pi}{2}$이므로 $\\sin\\theta > 0$, $\\cos\\theta > 0$이다. ②의 좌변은 $\\cos\\theta \\cdot \\dfrac{\\sin\\theta}{\\cos\\theta} = \\sin\\theta$이므로\n$$\\sin\\theta = 8a\\sin\\theta \\implies a = \\frac{1}{8}$$\n또한 ①의 양변에 $\\cos\\theta$를 곱하면\n$$\\begin{aligned}\n\\cos^2\\theta + \\sin\\theta &= 6\\cos\\theta \\\\\n(1 - \\sin^2\\theta) + \\sin\\theta &= 6\\cos\\theta \\\\\n1 + \\sin\\theta - \\sin^2\\theta &= 6\\cos\\theta\n\\end{aligned}$$\n따라서 구하는 식의 값은\n$$\\frac{1 + \\sin\\theta - \\sin^2\\theta}{a\\cos\\theta} = \\frac{6\\cos\\theta}{\\frac{1}{8}\\cos\\theta} = 48$$\n이므로 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계와 삼각함수의 관계를 연립하는 순수 식 변형 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 근의 곱에서 $a$를 구하고 합에서 분자를 치환하는 수식 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근과 계수의 관계와 $\\sin^2\\theta+\\cos^2\\theta=1$ 변형을 결합해 식 전체를 통째로 약분해야 하는 문항이다.",
    "primaryMethod": "근과 계수의 관계로 두 근의 곱에서 $a=\\frac{1}{8}$을 구하고, 두 근의 합 식을 변형해 분자 $1+\\sin\\theta-\\sin^2\\theta$를 $6\\cos\\theta$로 바꾼다.",
    "decisiveStep": "$\\cos\\theta + \\frac{\\sin\\theta}{\\cos\\theta} = 6$에서 $1 + \\sin\\theta - \\sin^2\\theta = 6\\cos\\theta$를 도출하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수 사이의 관계",
      "l4": "삼각함수와 이차방정식"
    },
    "crossConceptKeys": [
      "CC_ROOTS_COEFFICIENTS"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "format": "계산형",
      "slots": {
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "x^2 - 6x + 8a\\sin\\theta = 0의 두 근이 \\cos\\theta, \\tan\\theta"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "\\dfrac{1 + \\sin\\theta - \\sin^2\\theta}{a\\cos\\theta}의 값은?"
          }
        ],
        "method": [
          {
            "term": "삼각함수",
            "src": "solution",
            "quote": "1 + \\sin\\theta - \\sin^2\\theta = 6\\cos\\theta"
          }
        ],
        "condition": [
          {
            "term": "부등식",
            "src": "stem",
            "quote": "0 < \\theta < \\dfrac{\\pi}{2}"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-034",
    "problemTypeKey": "PT_TRIG_IDENTITY_RELATIONS",
    "templateKey": "TPL_TRIG_RATIONAL_IDENTITY_RECOVERY",
    "standardUnit": "삼각함수의 뜻과 값",
    "standardUnitOrder": 5,
    "subUnit": "삼각함수의 관계"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "questionType": "객관식",
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-07",
    "subUnitKey": "H15-M1-07-TRIGONOMETRIC_INEQUALITY",
    "conceptClusterKey": "H15-M1-07-TRIGONOMETRIC_INEQUALITY",
    "category": "삼각함수의 그래프",
    "tags": [
      "H15-M1-06",
      "H15-M1-06-TRIGONOMETRIC_GRAPH",
      "H15-M1-06-TRIGONOMETRIC_GRAPH"
    ],
    "content": "조류 발전은 빠른 유속을 이용하여 전기를 생산하는 방식으로 어느 조류 발전기는 유속이 $2\\sqrt{2}\\text{ m/s}$ 이상일 때 발전이 가능하다고 한다. 이 조류 발전기가 설치된 어느 지역에서 시각이 $x$시일 때, 유속을 $f(x)\\text{ m/s}$라고 하면\n$$f(x) = 4\\sin\\dfrac{\\pi}{12}x \\quad (0 \\le x \\le 12)$$\n라고 한다. $0$시부터 $12$시까지 조류 발전이 가능한 시간은 몇 시간 동안인가?",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$8$"
    ],
    "answer": "④",
    "solution": "유속이 $2\\sqrt{2}\\text{ m/s}$ 이상인 시각 $x$의 범위를 구하면 다음과 같다.\n$$\\begin{aligned}\n4\\sin\\frac{\\pi}{12}x &\\ge 2\\sqrt{2} \\\\\n\\sin\\frac{\\pi}{12}x &\\ge \\frac{\\sqrt{2}}{2}\n\\end{aligned}$$\n$0 \\le x \\le 12$이므로 $0 \\le \\dfrac{\\pi}{12}x \\le \\pi$이다. 이 범위에서 $\\sin t \\ge \\dfrac{\\sqrt{2}}{2}$의 해는 $\\dfrac{\\pi}{4} \\le t \\le \\dfrac{3}{4}\\pi$이므로\n$$\\begin{aligned}\n\\frac{\\pi}{4} \\le \\frac{\\pi}{12}x \\le \\frac{3}{4}\\pi \\implies 3 \\le x \\le 9\n\\end{aligned}$$\n따라서 발전이 가능한 시간은 $9 - 3 = 6$시간이므로 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각함수의 실생활 활용 부등식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "치환 $t=\\frac{\\pi}{12}x$의 범위에서 삼각부등식을 푸는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 주기의 사인함수 모델에서 부등식을 세우고 시간 구간의 길이를 구하는 중급 문항이다.",
    "primaryMethod": "주어진 조건을 삼각부등식 $4\\sin\\frac{\\pi}{12}x \\ge 2\\sqrt{2}$로 세운 뒤 각의 범위를 제한하여 $x$의 구간 길이를 구한다.",
    "decisiveStep": "$\\frac{\\pi}{4} \\le \\frac{\\pi}{12}x \\le \\frac{3}{4}\\pi$에서 $3 \\le x \\le 9$를 얻어 $6$시간을 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "삼각부등식",
      "l4": "삼각부등식의 활용"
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
            "quote": "f(x) = 4\\sin\\dfrac{\\pi}{12}x"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "가능한 시간은 몇 시간 동안인가?"
          }
        ],
        "method": [
          {
            "term": "삼각부등식",
            "src": "solution",
            "quote": "\\sin\\frac{\\pi}{12}x \\ge \\frac{\\sqrt{2}}{2}"
          }
        ],
        "condition": [
          {
            "term": "부등식",
            "src": "stem",
            "quote": "0 \\le x \\le 12"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-035",
    "problemTypeKey": "PT_TRIGONOMETRIC_INEQUALITY",
    "templateKey": "TPL_TRIGONOMETRIC_INEQUALITY_INTERVAL_SOLVE",
    "standardUnit": "삼각방정식과 삼각부등식",
    "standardUnitOrder": 7,
    "subUnit": "삼각부등식"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "questionType": "객관식",
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "LOGARITHMIC_FUNCTION_APPLICATION",
    "category": "로그함수",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-LOGARITHM"
    ],
    "content": "이차함수 $y=f(x)$의 그래프는 꼭짓점이 $(0,-5)$이고 $x$절편이 $-10$과 $10$이다. 일차함수 $y=g(x)$의 그래프는 점 $(-5,0)$과 $(20,15)$를 지난다. 부등식\n$$\\log_{\\frac{1}{5}}|f(x)| > \\log_{\\frac{1}{5}}|g(x)|$$\n를 만족시키는 정수 $x$의 개수는?",
    "choices": [
      "$17$",
      "$19$",
      "$21$",
      "$23$",
      "$25$"
    ],
    "answer": "③",
    "solution": "이차함수 $y = f(x)$의 그래프는 꼭짓점이 $(0,\\ -5)$이고 $x$절편이 $-10,\\ 10$이므로\n$$f(x) = \\frac{1}{20}x^2 - 5$$\n이고, 일차함수 $y = g(x)$의 그래프는 $x$절편이 $-5$이고 $y = f(x)$의 그래프와 점 $(20,\\ 15)$에서 만나므로\n$$g(x) = \\frac{3}{5}x + 3$$\n이다. 밑이 $\\dfrac{1}{5}$인 로그함수는 감소함수이므로 주어진 부등식은\n$$0 < |f(x)| < |g(x)|$$\n와 동치이다. 먼저 진수 조건 $f(x) \\neq 0$에서 $x \\neq \\pm 10$이다. 이제 $|f(x)| < |g(x)|$의 양변을 제곱하여 정리하면\n$$\\begin{aligned}\n\\{f(x)\\}^2 - \\{g(x)\\}^2 &< 0 \\\\\n\\{f(x) - g(x)\\}\\{f(x) + g(x)\\} &< 0\n\\end{aligned}$$\n여기서\n$$\\begin{aligned}\nf(x) - g(x) &= \\frac{1}{20}x^2 - \\frac{3}{5}x - 8 = \\frac{1}{20}(x + 8)(x - 20) \\\\\nf(x) + g(x) &= \\frac{1}{20}x^2 + \\frac{3}{5}x - 2 = \\frac{1}{20}(x^2 + 12x - 40)\n\\end{aligned}$$\n이차방정식 $x^2 + 12x - 40 = 0$의 두 근은 $-6 \\pm 2\\sqrt{19}$($-6 - 2\\sqrt{19} \\approx -14.72$, $-6 + 2\\sqrt{19} \\approx 2.72$)이므로\n$(x + 8)(x - 20)(x^2 + 12x - 40) < 0$의 해는\n$$-6 - 2\\sqrt{19} < x < -8 \\quad \\text{또는} \\quad -6 + 2\\sqrt{19} < x < 20$$\n여기에 $x \\neq \\pm 10$을 함께 적용하면 만족시키는 정수 $x$는\n$$\\{-14,\\ -13,\\ -12,\\ -11,\\ -9\\} \\cup \\{3,\\ 4,\\ \\dots,\\ 9,\\ 11,\\ \\dots,\\ 19\\}$$\n이므로 개수는 $5 + 16 = 21$이다. 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "COORDINATE_MULTI_CURVE_INTERSECTION_LABEL",
      "spec": "좌표평면 위에 꼭짓점이 (0, -5)이고 x절편이 -10, 10인 아래로 볼록한 포물선 y=f(x)와, (-5, 0)과 (20, 15)를 지나는 직선 y=g(x)를 그리고 주요 좌표 -10, -5, 10, 20, -5(y축), 15(y축)를 표시한다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "사차부등식 인수분해와 근의 공식 부등호 영역 판별로 완결되는 풀이이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "그래프 식 작성, 감소 로그부등식 방향 전환, 절댓값 부등식의 인수분해 및 무리수 근 근사까지 필요한 고난도 문항이다.",
    "primaryMethod": "그래프로 $f(x), g(x)$의 식을 구한 뒤 밑이 $\\frac{1}{5}$인 로그부등식을 $0 < |f(x)| < |g(x)|$로 변환하고 인수분해로 정수해를 센다.",
    "decisiveStep": "$\\{f(x)-g(x)\\}\\{f(x)+g(x)\\} < 0$을 인수분해하고 진수 조건 $x \\neq \\pm 10$을 제외해 $21$개를 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그부등식",
      "l4": "로그부등식과 그래프"
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_FUNCTION",
      "CC_INEQUALITY_ABSOLUTE_VALUE"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "format": "계산형",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 y = f(x)의 그래프"
          },
          {
            "term": "일차함수",
            "src": "stem",
            "quote": "일차함수 y = g(x)의 그래프"
          }
        ],
        "goal": [
          {
            "term": "개수",
            "src": "stem",
            "quote": "정수 $x$의 개수는?"
          }
        ],
        "method": [
          {
            "term": "로그부등식",
            "src": "solution",
            "quote": "0 < |f(x)| < |g(x)|"
          }
        ],
        "condition": [
          {
            "term": "진수",
            "src": "solution",
            "quote": "f(x) \\neq 0"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-025",
    "problemTypeKey": "PT_LOG_INEQUALITY_DOMAIN",
    "templateKey": "TPL_LOG_QUADRATIC_INTERVAL_INTERSECTION",
    "standardUnit": "로그함수",
    "standardUnitOrder": 4,
    "subUnit": "로그함수의 활용"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "questionType": "객관식",
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
    "conceptClusterKey": "EXPONENTIAL_FUNCTION_APPLICATION",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPONENTIAL_FUNCTION_GRAPH",
      "H15-M1-03-EXPONENTIAL_FUNCTION_GRAPH"
    ],
    "content": "함수 $f(x) = -2^{|x - a|} + a$의 그래프가 $x$축과 두 점 $\\text{A},\\ \\text{B}$에서 만나고 $\\overline{\\text{AB}} = 12$이다. 함수 $f(x)$가 $x = p$에서 최댓값 $q$를 가질 때, $p + q$의 값은? (단, $a$는 상수이다.)",
    "choices": [
      "$119$",
      "$121$",
      "$123$",
      "$125$",
      "$127$"
    ],
    "answer": "⑤",
    "solution": "$f(x) = 0$에서 $2^{|x - a|} = a$이므로\n$$|x - a| = \\log_2 a \\implies x = a \\pm \\log_2 a$$\n두 교점 $\\text{A},\\ \\text{B}$ 사이의 거리가 $12$이므로\n$$\\overline{\\text{AB}} = 2\\log_2 a = 12 \\implies \\log_2 a = 6 \\implies a = 2^6 = 64$$\n한편 $|x - 64| \\ge 0$이므로 $2^{|x - 64|} \\ge 1$이고, 따라서\n$$f(x) = -2^{|x - 64|} + 64 \\le -1 + 64 = 63$$\n즉, $x = p = 64$일 때 최댓값 $q = 63$을 갖는다. 따라서 $p + q = 64 + 63 = 127$이므로 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "절댓값을 포함한 지수함수의 대칭성과 최댓값 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$x=a$ 대칭성으로 $a$를 구하고 지수의 최솟값에서 $f(x)$의 최댓값을 구하는 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값 지수함수의 대칭축과 $x$절편 간 거리 조건으로 미정계수를 결정한 뒤 최댓값을 구하는 문항이다.",
    "primaryMethod": "$x$절편의 대칭성을 이용해 $2\\log_2 a = 12$로부터 $a=64$를 구한 뒤 $x=a$에서 최댓값 $a-1$을 구한다.",
    "decisiveStep": "$2\\log_2 a = 12$에서 $a=64$를 구하고 $|x-64|=0$일 때 최댓값 $63$을 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 최대·최소",
      "l4": "절댓값 기호를 포함한 지수함수"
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
            "quote": "f(x) = -2^{|x - a|} + a"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "p + q의 값은?"
          }
        ],
        "method": [
          {
            "term": "대칭성",
            "src": "solution",
            "quote": "\\overline{\\text{AB}} = 2\\log_2 a = 12"
          }
        ],
        "condition": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "x = p에서 최댓값 q"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-019",
    "problemTypeKey": "PT_FUNCTION_EXTREMUM",
    "templateKey": "TPL_FUNCTION_EXTREMUM_PARAMETER_MODEL",
    "standardUnit": "지수함수",
    "standardUnitOrder": 3,
    "subUnit": "지수함수의 활용"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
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
    "conceptClusterKey": "LOGARITHMIC_FUNCTION_GRAPH",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
      "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH"
    ],
    "content": "상수 $k$에 대하여 함수 $f(x) = \\log_2(x - 2) + k$의 그래프의 점근선이 함수 $g(x) = \\log_2(x + 6) + 4$의 그래프와 만나는 점을 $\\text{A}$, 점 $\\text{A}$를 지나고 기울기가 $-1$인 직선이 함수 $y = f(x)$의 그래프와 만나는 점을 $\\text{B}$라 하자. 선분 $\\text{AB}$의 길이가 $2\\sqrt{2}$일 때, $k$의 값은? (단, $\\text{O}$는 원점이다.)",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "③",
    "solution": "함수 $f(x) = \\log_2(x - 2) + k$의 점근선은 직선 $x = 2$이다.\n이를 $g(x) = \\log_2(x + 6) + 4$에 대입하면 점 $\\text{A}$의 좌표는\n$$\\text{A}(2,\\ \\log_2 8 + 4) = (2,\\ 7)$$\n점 $\\text{A}$를 지나고 기울기가 $-1$인 직선 위의 점 $\\text{B}$는 $x > 2$ 영역에 있고 $\\overline{\\text{AB}} = 2\\sqrt{2}$이므로, $x$좌표의 차와 $y$좌표의 차가 각각 $2$이다. 즉,\n$$\\text{B}(2 + 2,\\ 7 - 2) = (4,\\ 5)$$\n점 $\\text{B}(4,\\ 5)$가 곡선 $y = f(x)$ 위의 점이므로 대입하면\n$$5 = \\log_2(4 - 2) + k = 1 + k \\implies k = 4$$\n따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "LOG_CURVES_ASYMPTOTE_SECANT_FIGURE",
      "spec": "좌표평면 위에 두 로그곡선 y=g(x)=log_2(x+6)+4, y=f(x)=log_2(x-2)+4와 점근선 x=2, 교점 A(2,7), 기울기 -1인 직선과 f(x)의 교점 B(4,5) 및 선분 AB를 표시한다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "좌표 대입과 기울기 $-1$ 직선의 거리 성질로 완결되는 해석기하 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점근선 교점과 기울기 $-1$ 직선의 거리 관계를 결합해 좌표를 역산하는 중상급 문항이다.",
    "primaryMethod": "점근선 $x=2$로 점 $\\text{A}$의 좌표를 구하고, 기울기 $-1$과 선분 길이 $2\\sqrt{2}$로 점 $\\text{B}$의 좌표를 구해 $f(x)$에 대입한다.",
    "decisiveStep": "$\\text{A}(2, 7)$에서 기울기 $-1$, 거리 $2\\sqrt{2}$를 이용해 $\\text{B}(4, 5)$를 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 그래프",
      "l4": "로그함수의 그래프와 직선"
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
            "quote": "f(x) = \\log_2(x - 2) + k"
          },
          {
            "term": "점근선",
            "src": "stem",
            "quote": "그래프의 점근선"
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
            "term": "교점",
            "src": "solution",
            "quote": "\\text{B}(4, 5)"
          }
        ],
        "condition": [
          {
            "term": "거리",
            "src": "stem",
            "quote": "선분 \\text{AB}의 길이가 2\\sqrt{2}"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-028",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_DISTANCE_RATIO",
    "standardUnit": "로그함수",
    "standardUnitOrder": 4,
    "subUnit": "로그함수의 그래프"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "questionType": "객관식",
    "score": 4.5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
    "conceptClusterKey": "EXPONENTIAL_FUNCTION_APPLICATION",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPONENTIAL_FUNCTION_GRAPH",
      "H15-M1-03-EXPONENTIAL_FUNCTION_GRAPH"
    ],
    "content": "두 함수 $f(x) = -a^x + \\log_4 a$, $g(x) = a^x - \\log_4 a$에 대하여 다음 <조건>을 만족시킬 때, 양수 $a$의 값은? (단, $a \\neq 1$)\n\n\n<조건>\n(가) 두 곡선 $y = f(x)$, $y = g(x)$는 만나지 않는다.\n(나) 두 곡선 $y = f(x)$, $y = g(x)$의 두 점근선 사이의 거리는 $6$이다.",
    "choices": [
      "$\\dfrac{1}{256}$",
      "$\\dfrac{1}{64}$",
      "$\\dfrac{1}{16}$",
      "$\\dfrac{1}{4}$",
      "$4$"
    ],
    "answer": "②",
    "solution": "두 곡선 $y = f(x)$와 $y = g(x)$의 점근선은 각각 $y = \\log_4 a$, $y = -\\log_4 a$이다.\n조건 (나)에서 두 점근선 사이의 거리가 $6$이므로\n$$|2\\log_4 a| = 6 \\implies \\log_4 a = 3 \\quad \\text{또는} \\quad \\log_4 a = -3$$\n(i) $\\log_4 a = 3$이면 $f(x) = -a^x + 3$, $g(x) = a^x - 3$이다. 이때 $f(x) = g(x)$에서 $2a^x = 6$, 즉 $a^x = 3$은 실근을 가지므로 두 곡선이 만나 조건 (가)에 모순이다.\n(ii) $\\log_4 a = -3$이면 $f(x) = -a^x - 3 < -3$이고 $g(x) = a^x + 3 > 3$이므로 두 곡선은 만나지 않아 조건 (가)를 만족시킨다.\n따라서 $\\log_4 a = -3$이므로 $a = 4^{-3} = \\dfrac{1}{64}$이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수함수의 치역과 점근선 거리 조건을 비교하는 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "교점 방정식 $a^x = \\log_4 a$의 실근 존재 여부로 부호를 결정하는 풀이이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점근선 거리에서 나오는 두 경우 중 교점이 존재하지 않는 경우를 치역 부등식으로 가려내야 하는 고난도 문항이다.",
    "primaryMethod": "두 점근선 사이의 거리로 $|\\log_4 a| = 3$을 구한 뒤, 두 곡선이 만나지 않는 치역 조건으로 $\\log_4 a = -3$을 선택한다.",
    "decisiveStep": "$\\log_4 a = 3$일 때 $a^x = 3$에 교점이 생김을 배제하고 $\\log_4 a = -3$을 택하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 그래프",
      "l4": "지수함수의 그래프의 교점과 점근선"
    },
    "crossConceptKeys": [
      "CC_LOG_RULES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "format": "계산형",
      "slots": {
        "given": [
          {
            "term": "지수함수",
            "src": "stem",
            "quote": "f(x) = -a^x + \\log_4 a"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "양수 $a$의 값은?"
          }
        ],
        "method": [
          {
            "term": "점근선",
            "src": "solution",
            "quote": "|2\\log_4 a| = 6"
          }
        ],
        "condition": [
          {
            "term": "교점",
            "src": "stem",
            "quote": "만나지 않는다"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-020",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
    "standardUnit": "지수함수",
    "standardUnitOrder": 3,
    "subUnit": "지수함수의 활용"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "questionType": "객관식",
    "score": 4.5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-06",
    "subUnitKey": "H15-M1-06-TRIGONOMETRIC_GRAPH",
    "conceptClusterKey": "H15-M1-06-TRIGONOMETRIC_GRAPH",
    "category": "삼각함수의 그래프",
    "tags": [
      "H15-M1-06",
      "H15-M1-06-TRIGONOMETRIC_GRAPH",
      "H15-M1-06-TRIGONOMETRIC_GRAPH"
    ],
    "content": "곡선 $y = \\sin 2x$가 $x$축과 만나는 점과 곡선 $y = \\sin 3x$가 $x$축과 만나는 점의 $x$좌표 중 음이 아닌 수를 중복 없이 작은 것부터 차례대로 나열한 것을 $x_1,\\ x_2,\\ x_3,\\ \\cdots$이라 하자. $x_6 \\le x \\le x_9$에서 함수 $y = \\cos\\dfrac{3}{4}x$가 $x = a$에서 최댓값을 갖고 $x = b$에서 최솟값을 가질 때, $a + b$의 값은?",
    "choices": [
      "$\\dfrac{19}{6}\\pi$",
      "$\\dfrac{10}{3}\\pi$",
      "$\\dfrac{7}{2}\\pi$",
      "$\\dfrac{11}{3}\\pi$",
      "$\\dfrac{23}{6}\\pi$"
    ],
    "answer": "②",
    "solution": "$\\sin 2x = 0$ ($x \\ge 0$)의 해는 $x = \\dfrac{k}{2}\\pi$ ($k = 0,\\ 1,\\ 2,\\ \\cdots$), $\\sin 3x = 0$ ($x \\ge 0$)의 해는 $x = \\dfrac{m}{3}\\pi$ ($m = 0,\\ 1,\\ 2,\\ \\cdots$)이다.\n이 수들을 중복 없이 작은 것부터 차례대로 나열하면\n$$x_1 = 0,\\ x_2 = \\frac{\\pi}{3},\\ x_3 = \\frac{\\pi}{2},\\ x_4 = \\frac{2}{3}\\pi,\\ x_5 = \\pi,\\ x_6 = \\frac{4}{3}\\pi,\\ x_7 = \\frac{3}{2}\\pi,\\ x_8 = \\frac{5}{3}\\pi,\\ x_9 = 2\\pi$$\n따라서 주어진 구간은 $\\dfrac{4}{3}\\pi \\le x \\le 2\\pi$이다. $t = \\dfrac{3}{4}x$로 놓으면\n$$\\pi \\le t \\le \\frac{3}{2}\\pi$$\n이 구간에서 $y = \\cos t$는 증가함수이므로 $t = \\frac{3}{2}\\pi$일 때 최댓값 $0$, $t = \\pi$일 때 최솟값 $-1$을 갖는다.\n즉, $a = 2\\pi$, $b = \\dfrac{4}{3}\\pi$이므로\n$$a + b = 2\\pi + \\frac{4}{3}\\pi = \\frac{10}{3}\\pi$$\n따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "사인함수의 x절편 나열과 코사인함수의 구간 최대·최소를 구하는 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 수열의 합집합을 정렬한 뒤 치환 구간에서 단조성을 판별하는 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 주기 함수의 $x$절편을 중복 없이 정렬한 뒤 구간 내 코사인함수의 단조성으로 극값을 판별하는 문항이다.",
    "primaryMethod": "두 사인곡선의 $x$절편을 크기순으로 나열해 $x_6, x_9$를 찾고, 치환된 구간 $[\\pi, \\frac{3}{2}\\pi]$에서 코사인함수의 단조성으로 $a, b$를 구한다.",
    "decisiveStep": "$x_6 = \\frac{4}{3}\\pi, x_9 = 2\\pi$를 정확히 나열해 $\\pi \\le \\frac{3}{4}x \\le \\frac{3}{2}\\pi$에서 최대·최소 지점을 찾는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "삼각함수의 그래프",
      "l4": "삼각함수의 최대·최소"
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
            "quote": "y = \\sin 2x"
          },
          {
            "term": "삼각함수",
            "src": "stem",
            "quote": "y = \\cos\\dfrac{3}{4}x"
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
            "term": "최댓값",
            "src": "solution",
            "quote": "t = \\frac{3}{2}\\pi일 때 최댓값"
          }
        ],
        "condition": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "x_6 \\le x \\le x_9"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-042",
    "problemTypeKey": "",
    "templateKey": "",
    "standardUnit": "삼각함수의 그래프",
    "standardUnitOrder": 6,
    "subUnit": "삼각함수의 그래프"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "questionType": "객관식",
    "score": 4.5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-06",
    "subUnitKey": "H15-M1-06-TRIGONOMETRIC_GRAPH",
    "conceptClusterKey": "H15-M1-06-TRIGONOMETRIC_GRAPH",
    "category": "삼각함수의 그래프",
    "tags": [
      "H15-M1-06",
      "H15-M1-06-TRIGONOMETRIC_GRAPH",
      "H15-M1-06-TRIGONOMETRIC_GRAPH"
    ],
    "content": "두 양수 $a,\\ b$에 대하여 $0 \\le x \\le 2\\pi$에서 정의된 함수 $f(x) = a\\sin 2x + b$가 있다. $-a + b \\le t \\le a + b$인 실수 $t$에 대하여 함수 $y = f(x)$의 그래프와 직선 $y = t$가 만나는 서로 다른 모든 점의 $x$좌표의 합을 $g(t)$라 하자. 함수 $g(t)$가 다음 <조건>을 만족시킬 때, $ab$의 값은?\n\n\n<조건>\n(가) $g(3) + g(5) = \\dfrac{15}{2}\\pi$\n(나) 함수 $g(t)$는 $t = 15$일 때, 최솟값을 갖는다.",
    "choices": [
      "$42$",
      "$48$",
      "$54$",
      "$60$",
      "$66$"
    ],
    "answer": "③",
    "solution": "$0 \\le x \\le 2\\pi$에서 $f(x) = a\\sin 2x + b$의 주기는 $\\pi$이므로 그래프는 $[0,\\ \\pi]$와 $[\\pi,\\ 2\\pi]$에 각각 한 주기씩 그려진다. $t$의 값에 따른 교점의 $x$좌표의 합 $g(t)$를 대칭성으로 구하면 다음과 같다.\n$$g(t) = \\begin{cases}\n\\dfrac{\\pi}{4} + \\dfrac{5}{4}\\pi = \\dfrac{3}{2}\\pi & (t = a + b) \\\\[4pt]\n2 \\cdot \\dfrac{\\pi}{4} + 2 \\cdot \\dfrac{5}{4}\\pi = 3\\pi & (b < t < a + b) \\\\[4pt]\n0 + \\dfrac{\\pi}{2} + \\pi + \\dfrac{3}{2}\\pi + 2\\pi = 5\\pi & (t = b) \\\\[4pt]\n2 \\cdot \\dfrac{3}{4}\\pi + 2 \\cdot \\dfrac{7}{4}\\pi = 5\\pi & (-a + b < t < b) \\\\[4pt]\n\\dfrac{3}{4}\\pi + \\dfrac{7}{4}\\pi = \\dfrac{5}{2}\\pi & (t = -a + b)\n\\end{cases}$$\n조건 (나)에서 $g(t)$의 최솟값은 $\\dfrac{3}{2}\\pi$이고 이는 $t = a + b$일 때이므로\n$$a + b = 15$$\n조건 (가)에서 $g(3) + g(5) = \\dfrac{15}{2}\\pi$가 되려면 $g(3) = \\dfrac{5}{2}\\pi$, $g(5) = 5\\pi$이어야 하므로\n$$-a + b = 3$$\n두 식 $a + b = 15$, $-a + b = 3$을 연립하면 $a = 6$, $b = 9$이다. (이때 $-a+b = 3 < 5 \\le 9 = b$이므로 $g(5) = 5\\pi$가 성립한다.)\n따라서 $ab = 6 \\times 9 = 54$이므로 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "사인함수의 대칭성을 이용해 교점의 x좌표 합 함수를 구하는 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "구간별 대칭축을 이용해 $g(t)$의 치역을 5가지 경우로 분류하는 풀이이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주기성과 대칭성으로 교점 합 함수 $g(t)$의 불연속 값을 정확히 분류해야 하는 킬러급 문항이다.",
    "primaryMethod": "사인함수의 선대칭성을 이용해 $t$의 구간별 $g(t)$ 값을 분류하고, 최솟값 조건과 합 조건을 연립해 $a, b$를 구한다.",
    "decisiveStep": "$g(t)$의 최솟값이 $t=a+b$에서 $\\frac{3}{2}\\pi$임을 파악해 $a+b=15$, $-a+b=3$을 세우는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "삼각함수의 그래프",
      "l4": "삼각함수의 그래프의 대칭성"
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
            "quote": "f(x) = a\\sin 2x + b"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "ab의 값은?"
          }
        ],
        "method": [
          {
            "term": "대칭성",
            "src": "solution",
            "quote": "a + b = 15, -a + b = 3"
          }
        ],
        "condition": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "t = 15일 때, 최솟값"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-041",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_SINE_HORIZONTAL_PHASE_INTERSECTION",
    "standardUnit": "삼각함수의 그래프",
    "standardUnitOrder": 6,
    "subUnit": "삼각함수의 그래프"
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
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "conceptClusterKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_RELATION",
      "H15-M1-05-TRIGONOMETRIC_RELATION"
    ],
    "content": "서술형1. 원점 $\\text{O}$와 점 $\\text{P}(-7,\\ 24)$를 지나는 동경 $\\text{OP}$가 나타내는 각을 $\\theta$라 할 때, $\\sin\\theta + \\cos\\theta + \\tan\\theta = -\\dfrac{q}{p}$이다. 이때 $p + q$의 값을 구하시오. (단, $p$와 $q$는 서로소인 자연수이다.)",
    "choices": [],
    "answer": "$656$",
    "solution": "점 $\\text{P}(-7,\\ 24)$와 원점 $\\text{O}$ 사이의 거리 $r$는\n$$r = \\sqrt{(-7)^2 + 24^2} = \\sqrt{49 + 576} = \\sqrt{625} = 25$$\n삼각함수의 정의에 의하여\n$$\\sin\\theta = \\frac{24}{25}, \\quad \\cos\\theta = -\\frac{7}{25}, \\quad \\tan\\theta = -\\frac{24}{7}$$\n따라서 세 값의 합을 계산하면\n$$\\begin{aligned}\n\\sin\\theta + \\cos\\theta + \\tan\\theta &= \\frac{24}{25} - \\frac{7}{25} - \\frac{24}{7} \\\\\n&= \\frac{17}{25} - \\frac{24}{7} \\\\\n&= \\frac{119 - 600}{175} = -\\frac{481}{175}\n\\end{aligned}$$\n$175 = 5^2 \\times 7$이고 $481 = 13 \\times 37$이므로 $p = 175$, $q = 481$은 서로소이다.\n따라서 $p + q = 175 + 481 = 656$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "좌표 평면 위 동경의 삼각함수 정의를 적용하는 기본 서술형 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "피타고라스 정리로 $r=25$를 구한 뒤 분수 통분으로 기약분수를 구하는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "동경의 좌표로부터 삼각함수의 값을 구해 통분하는 표준 서술형 문항이다.",
    "primaryMethod": "원점에서 점 $\\text{P}(-7, 24)$까지의 거리 $r=25$를 구해 $\\sin\\theta, \\cos\\theta, \\tan\\theta$를 각각 정의로 계산하고 통분한다.",
    "decisiveStep": "$r = 25$를 구하고 $\\frac{17}{25} - \\frac{24}{7} = -\\frac{481}{175}$를 기약분수로 얻는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 뜻",
      "l4": "삼각함수의 정의"
    },
    "crossConceptKeys": [
      "CC_PYTHAGOREAN"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "format": "계산형",
      "slots": {
        "given": [
          {
            "term": "삼각함수",
            "src": "stem",
            "quote": "점 \\text{P}(-7, 24)를 지나는 동경"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "p + q의 값을 구하시오."
          }
        ],
        "method": [
          {
            "term": "삼각함수",
            "src": "solution",
            "quote": "r = \\sqrt{(-7)^2 + 24^2} = 25"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-032",
    "problemTypeKey": "PT_TRIG_QUADRANT_EVALUATION",
    "templateKey": "TPL_TRIG_SIGN_PYTHAGOREAN_RATIO",
    "standardUnit": "삼각함수의 뜻과 값",
    "standardUnitOrder": 5,
    "subUnit": "삼각함수의 뜻과 값"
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
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
    "conceptClusterKey": "EXPONENTIAL_FUNCTION_APPLICATION",
    "category": "지수함수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-01-EXPONENT"
    ],
    "content": "서술형2. 두 부등식 $\\left(\\dfrac{1}{4}\\right)^{2x} > \\dfrac{1}{1024}$, $16^{x^2 + 2x - 6} \\le 4^{x^2 + 3x}$을 모두 만족시키는 정수 $x$의 개수를 구하시오.",
    "choices": [],
    "answer": "$7$",
    "solution": "첫 번째 부등식의 양변을 밑이 $4$인 거듭제곱으로 나타내면\n$$4^{-2x} > 4^{-5}$$\n밑이 $4 > 1$이므로 지수를 비교하면 $-2x > -5$, 즉 $x < \\dfrac{5}{2}$이다.\n두 번째 부등식의 양변도 밑을 $4$로 통일하면\n$$4^{2(x^2 + 2x - 6)} \\le 4^{x^2 + 3x}$$\n밑이 $4 > 1$이므로 지수를 비교하여 정리하면\n$$\\begin{aligned}\n2x^2 + 4x - 12 &\\le x^2 + 3x \\\\\nx^2 + x - 12 &\\le 0 \\\\\n(x + 4)(x - 3) &\\le 0 \\implies -4 \\le x \\le 3\n\\end{aligned}$$\n두 부등식의 공통 범위는 $-4 \\le x < \\dfrac{5}{2}$이므로, 이를 만족시키는 정수 $x$는 $-4,\\ -3,\\ -2,\\ -1,\\ 0,\\ 1,\\ 2$의 $7$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연립 지수부등식을 푸는 순수 수식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "밑을 $4$로 통일한 뒤 일차·이차부등식의 공통 범위를 구하는 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차·이차 지수부등식을 각각 풀어 공통 구간 내 정수의 개수를 구하는 중급 서술형 문항이다.",
    "primaryMethod": "두 지수부등식의 밑을 $4$로 통일해 각각 일차부등식과 이차부등식으로 바꾼 뒤 공통 범위의 정수를 센다.",
    "decisiveStep": "$x < \\frac{5}{2}$와 $-4 \\le x \\le 3$의 공통 범위 $-4 \\le x < \\frac{5}{2}$를 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수부등식",
      "l4": "연립 지수부등식"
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
            "quote": "\\left(\\dfrac{1}{4}\\right)^{2x} > \\dfrac{1}{1024}"
          }
        ],
        "goal": [
          {
            "term": "개수",
            "src": "stem",
            "quote": "정수 $x$의 개수를 구하시오."
          }
        ],
        "method": [
          {
            "term": "이차방정식",
            "src": "solution",
            "quote": "(x + 4)(x - 3) \\le 0"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-017",
    "problemTypeKey": "PT_EXPONENTIAL_MONOTONIC_INEQUALITY",
    "templateKey": "TPL_EXP_BASE_BELOW_ONE_COMPARISON",
    "standardUnit": "지수함수",
    "standardUnitOrder": 3,
    "subUnit": "지수함수의 활용"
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
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-06",
    "subUnitKey": "H15-M1-06-TRIGONOMETRIC_GRAPH",
    "conceptClusterKey": "H15-M1-06-TRIGONOMETRIC_GRAPH",
    "category": "삼각함수의 그래프",
    "tags": [
      "H15-M1-06",
      "H15-M1-06-TRIGONOMETRIC_GRAPH",
      "H15-M1-06-TRIGONOMETRIC_GRAPH"
    ],
    "content": "서술형3. 함수 $f(x) = a\\cos b(x - \\pi) + c$의 최댓값은 $7$, 최솟값은 $-1$이며, 연속한 두 최댓값을 갖는 점의 $x$좌표는 $0$과 $\\pi$이다. $f\\left(\\dfrac{5}{6}\\pi\\right)$의 값을 구하시오. (단, $a > 0,\\ b > 0$)",
    "choices": [],
    "answer": "$5$",
    "solution": "함수 $f(x)$의 최댓값은 $7$, 최솟값은 $-1$이고 $a > 0$이므로\n$$a = \\frac{7 - (-1)}{2} = 4, \\quad c = \\frac{7 + (-1)}{2} = 3$$\n또한 연속한 두 최댓값을 갖는 점의 $x$좌표가 각각 $0$과 $\\pi$이므로 주기 $T = \\pi$이다. $b > 0$이므로\n$$\\frac{2\\pi}{b} = \\pi \\implies b = 2$$\n따라서 $f(x) = 4\\cos 2(x - \\pi) + 3$이므로\n$$\\begin{aligned}\nf\\left(\\frac{5}{6}\\pi\\right) &= 4\\cos 2\\left(\\frac{5}{6}\\pi - \\pi\\right) + 3 \\\\\n&= 4\\cos\\left(-\\frac{\\pi}{3}\\right) + 3 \\\\\n&= 4 \\times \\frac{1}{2} + 3 = 5\n\\end{aligned}$$",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "TRIG_CURVE_EXTREMA_PERIOD_FIGURE",
      "spec": "좌표평면 위에 함수 y = 4cos(2(x-pi)) + 3의 그래프를 [0, 3pi/2] 구간에 그리고, 최댓값 7(x=0, x=pi)과 최솟값 -1(x=pi/2)의 좌표를 점선과 눈금으로 표시한다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "진폭·중심선·주기 공식을 적용해 함숫값을 계산하는 수식 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "코사인함수 그래프의 최댓값, 최솟값, 주기를 읽어 계수를 결정하는 표준 서술형 문항이다.",
    "primaryMethod": "그래프의 최댓값·최솟값으로 $a, c$를 구하고 주기로 $b$를 결정한 뒤 함숫값 $f(\\frac{5}{6}\\pi)$를 계산한다.",
    "decisiveStep": "최댓값 $7$, 최솟값 $-1$, 주기 $\\pi$로부터 $a=4, b=2, c=3$을 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "삼각함수의 그래프",
      "l4": "삼각함수의 그래프에서 미정계수 구하기"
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
            "quote": "f(x) = a\\cos b(x - \\pi) + c"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "f\\left(\\dfrac{5}{6}\\pi\\right)의 값을 구하시오."
          }
        ],
        "method": [
          {
            "term": "주기",
            "src": "solution",
            "quote": "\\frac{2\\pi}{b} = \\pi \\implies b = 2"
          }
        ],
        "condition": [
          {
            "term": "최댓값",
            "src": "solution",
            "quote": "최댓값은 7, 최솟값은 -1"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-039",
    "problemTypeKey": "PT_FUNCTION_RECOVERY",
    "templateKey": "TPL_FUNCTION_FORM_FROM_GRAPH",
    "standardUnit": "삼각함수의 그래프",
    "standardUnitOrder": 6,
    "subUnit": "삼각함수의 그래프"
  },
  {
    "id": 25,
    "sourceQid": "25",
    "displayNo": "25",
    "sourceOrdinal": 25,
    "questionType": "서술형",
    "score": 5,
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
    "content": "서술형4. $\\log_{x - 3}(6 - x)$의 값이 정의되도록 하는 정수 $x$의 값을 $\\alpha$라 할 때, $\\log_2(\\alpha^2 + 15) - \\log_2 \\alpha$의 값을 구하시오.",
    "choices": [],
    "answer": "$3$",
    "solution": "$\\log_{x - 3}(6 - x)$가 정의되려면 밑 조건과 진수 조건을 모두 만족시켜야 한다.\n(i) 밑 조건: $x - 3 > 0$이고 $x - 3 \\neq 1$이므로 $x > 3,\\ x \\neq 4$\n(ii) 진수 조건: $6 - x > 0$이므로 $x < 6$\n따라서 $3 < x < 6$ ($x \\neq 4$)을 만족시키는 정수 $x$는 $\\alpha = 5$뿐이다.\n이를 주어진 식에 대입하여 로그의 성질로 계산하면\n$$\\begin{aligned}\n\\log_2(5^2 + 15) - \\log_2 5 &= \\log_2 40 - \\log_2 5 \\\\\n&= \\log_2 \\frac{40}{5} = \\log_2 8 = 3\n\\end{aligned}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그의 정의 조건과 성질을 적용하는 순수 수식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "밑·진수 조건으로 $\\alpha=5$를 구한 뒤 로그의 차를 계산하는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑 조건과 진수 조건을 모두 챙겨 유일한 정수를 결정한 뒤 로그 계산으로 마무리하는 표준 서술형 문항이다.",
    "primaryMethod": "로그의 밑 조건($>0, \\neq 1$)과 진수 조건($>0$)으로 유일한 정수 $\\alpha=5$를 구한 뒤 로그의 성질로 값을 계산한다.",
    "decisiveStep": "$3 < x < 6$이면서 $x \\neq 4$인 정수 $\\alpha = 5$를 찾아 $\\log_2 \\frac{40}{5} = 3$을 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 뜻",
      "l4": "로그가 정의될 조건"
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
            "quote": "\\log_{x - 3}(6 - x)의 값이 정의"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "\\log_2(\\alpha^2 + 15) - \\log_2 \\alpha의 값을 구하시오."
          }
        ],
        "method": [
          {
            "term": "밑",
            "src": "solution",
            "quote": "x - 3 > 0이고 x - 3 \\neq 1"
          }
        ],
        "condition": [
          {
            "term": "진수",
            "src": "solution",
            "quote": "6 - x > 0"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-008",
    "problemTypeKey": "PT_LOG_DOMAIN_ELIGIBILITY",
    "templateKey": "TPL_LOG_BASE_ARGUMENT_INTEGER_DOMAIN",
    "standardUnit": "로그의 뜻과 성질",
    "standardUnitOrder": 2,
    "subUnit": "로그의 뜻과 성질"
  }
];
