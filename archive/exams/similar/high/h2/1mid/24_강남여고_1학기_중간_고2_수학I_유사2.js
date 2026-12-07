window.examTitle = "24_강남여고_1학기_중간_고2_수학I_유사2";
window.examDisplayTitle = "24_강남여고_1학기_중간_고2_수학I_유사2";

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
    "content": "$16^{\\frac{3}{4}} \\times 2^{-1}$의 값은?",
    "choices": [
      "$1$",
      "$2$",
      "$4$",
      "$8$",
      "$16$"
    ],
    "answer": "③",
    "solution": "$\\begin{aligned} 16^{\\frac{3}{4}} \\times 2^{-1} &= (2^4)^{\\frac{3}{4}} \\times 2^{-1} \\\\ &= 2^3 \\times 2^{-1} = 2^{3 - 1} = 2^2 = 4 \\end{aligned}$ 따라서 정답은 ③이다.",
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
    "difficultyReason": "밑을 $2$로 통일해 유리수 지수와 음의 지수를 바로 계산하는 1단계 문항이다.",
    "primaryMethod": "밑을 $2$로 통일한 뒤 유리수 지수와 음의 지수의 지수법칙을 적용해 곱셈을 계산한다.",
    "decisiveStep": "$16^{3/4}=2^3$과 $2^{-1}$의 지수를 더해 $2^2=4$를 얻는다.",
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
            "quote": "2^3\\times 2^{-1}=4"
          }
        ],
        "given": [
          {
            "term": "지수",
            "src": "stem",
            "quote": "16^{3/4}\\times 2^{-1}"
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
    "content": "$\\log_5 a = 3$일 때, 양수 $a$의 값은?",
    "choices": [
      "$15$",
      "$25$",
      "$75$",
      "$100$",
      "$125$"
    ],
    "answer": "⑤",
    "solution": "로그의 정의 $\\log_5 a = 3 \\iff a = 5^3$에 의하여 $$a = 5^3 = 125$$ 따라서 정답은 ⑤이다.",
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
    "difficultyReason": "로그의 정의를 한 번만 적용해 진수를 구하는 가장 기초적인 문항이다.",
    "primaryMethod": "로그의 정의 $\\log_b a = c \\iff a = b^c$를 이용해 진수 $a$를 거듭제곱으로 바꾼다.",
    "decisiveStep": "$a=5^3=125$를 계산한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 뜻",
      "l4": "로그와 지수 관계"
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
            "quote": "양수 a의 값은?"
          }
        ],
        "method": [
          {
            "term": "로그",
            "src": "solution",
            "quote": "a=5^3"
          }
        ],
        "given": [
          {
            "term": "로그",
            "src": "stem",
            "quote": "\\log_5 a=3"
          }
        ],
        "condition": [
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
      "$60^\\circ = \\dfrac{\\pi}{3}$",
      "$\\dfrac{5}{6}\\pi = 150^\\circ$",
      "$-210^\\circ = -\\dfrac{7}{6}\\pi$",
      "$\\dfrac{7}{4}\\pi = 305^\\circ$",
      "$240^\\circ = \\dfrac{4}{3}\\pi$"
    ],
    "answer": "④",
    "solution": "$180^\\circ = \\pi$를 이용해 각 선지를 환산하면:\n\n\n* ① $60^\\circ = 60 \\times \\dfrac{\\pi}{180} = \\dfrac{\\pi}{3}$ (참)\n* ② $\\dfrac{5}{6}\\pi = \\dfrac{5}{6} \\times 180^\\circ = 150^\\circ$ (참)\n* ③ $-210^\\circ = -210 \\times \\dfrac{\\pi}{180} = -\\dfrac{7}{6}\\pi$ (참)\n* ④ $\\dfrac{7}{4}\\pi = \\dfrac{7}{4} \\times 180^\\circ = 315^\\circ \\neq 305^\\circ$ (거짓)\n* ⑤ $240^\\circ = 240 \\times \\dfrac{\\pi}{180} = \\dfrac{4}{3}\\pi$ (참) 따라서 옳지 않은 것은 ④이다.",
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
    "difficultyReason": "육십분법과 호도법 변환 공식 $180^\\circ=\\pi$의 단순 계산을 확인하는 문항이다.",
    "primaryMethod": "육십분법과 호도법의 비례 관계 $\\pi=180^\\circ$를 이용해 다섯 등식의 참·거짓을 판별한다.",
    "decisiveStep": "$\\frac{7}{4}\\pi=315^\\circ$이므로 $305^\\circ$로 적힌 ④가 거짓임을 확인한다.",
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
        "goal": [
          {
            "term": "성질",
            "src": "stem",
            "quote": "옳지 않은 것은?"
          }
        ],
        "method": [
          {
            "term": "호도법",
            "src": "solution",
            "quote": "\\frac{7}{4}\\pi=315^\\circ"
          }
        ],
        "given": [
          {
            "term": "호도법",
            "src": "stem",
            "quote": "60^\\circ, \\frac{5}{6}\\pi, -210^\\circ, \\frac{7}{4}\\pi, 240^\\circ"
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
    "content": "중심각의 크기가 $\\dfrac{\\pi}{6}$이고 호의 길이가 $2\\pi$인 부채꼴의 넓이는?",
    "choices": [
      "$4\\pi$",
      "$6\\pi$",
      "$8\\pi$",
      "$10\\pi$",
      "$12\\pi$"
    ],
    "answer": "⑤",
    "solution": "부채꼴의 반지름의 길이를 $r$, 호의 길이를 $l$, 중심각의 크기를 $\\theta$라 하면 $l = r\\theta$이므로 $$2\\pi = r \\cdot \\frac{\\pi}{6} \\implies r = 12$$ 따라서 부채꼴의 넓이 $S$는 $$S = \\frac{1}{2}rl = \\frac{1}{2} \\times 12 \\times 2\\pi = 12\\pi$$ 따라서 정답은 ⑤이다.",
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
    "difficultyReason": "호도법의 호의 길이와 부채꼴 넓이 공식을 순서대로 적용하는 2단계 기본 문항이다.",
    "primaryMethod": "호의 길이 공식 $l=r\\theta$로 반지름 $r=12$를 구한 뒤 부채꼴 넓이 $S=\\frac{1}{2}rl$에 대입한다.",
    "decisiveStep": "$r=12$를 구해 $S=\\frac{1}{2}\\times 12\\times 2\\pi=12\\pi$를 얻는다.",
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
            "term": "넓이",
            "src": "stem",
            "quote": "부채꼴의 넓이는?"
          }
        ],
        "method": [
          {
            "term": "부채꼴",
            "src": "solution",
            "quote": "l=r\\theta, S=\\frac{1}{2}rl"
          }
        ],
        "given": [
          {
            "term": "부채꼴",
            "src": "stem",
            "quote": "중심각 \\frac{\\pi}{6}, 호의 길이 2\\pi"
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
      "H15-M1-03",
      "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION"
    ],
    "content": "방정식 $25^x = \\left(\\dfrac{1}{5}\\right)^{x - 9}$을 만족시키는 실수 $x$의 값은?",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "③",
    "solution": "양변의 밑을 $5$로 통일하면 $$5^{2x} = 5^{-(x - 9)} = 5^{-x + 9}$$ 지수끼리 같아야 하므로 $$2x = -x + 9 \\implies 3x = 9 \\implies x = 3$$ 따라서 정답은 ③이다.",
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
    "difficultyReason": "밑 통일로 지수방정식을 일차방정식으로 환원하는 1단계 문항이다.",
    "primaryMethod": "양변의 밑을 $5$로 통일한 뒤 지수 비교 일차방정식 $2x=-x+9$를 푼다.",
    "decisiveStep": "$3x=9$에서 $x=3$을 구한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수방정식",
      "l4": "밑 통일"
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
            "quote": "실수 x의 값은?"
          }
        ],
        "method": [
          {
            "term": "지수방정식",
            "src": "solution",
            "quote": "5^{2x}=5^{-x+9}"
          }
        ],
        "given": [
          {
            "term": "지수방정식",
            "src": "stem",
            "quote": "25^x=(1/5)^{x-9}"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "high2-math1-algebra.json에서 H2-M1-RPM-015의 subUnitKey가 null로 미지정됨",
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
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
      "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION"
    ],
    "content": "방정식 $\\log_5(2x - 3) = 2$를 만족시키는 실수 $x$의 값은?",
    "choices": [
      "$14$",
      "$13$",
      "$12$",
      "$11$",
      "$10$"
    ],
    "answer": "①",
    "solution": "진수 조건에서 $2x - 3 > 0$, 즉 $x > \\dfrac{3}{2}$이다. 로그의 정의에 의하여 $$2x - 3 = 5^2 = 25 \\implies 2x = 28 \\implies x = 14$$ $x = 14 > \\dfrac{3}{2}$이므로 진수 조건을 만족시킨다. 따라서 정답은 ①이다.",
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
    "difficultyReason": "로그방정식의 정의 변환과 진수 조건 확인을 묻는 1단계 기본 문항이다.",
    "primaryMethod": "진수 조건 $2x-3>0$을 확인하고 로그의 정의 $2x-3=5^2$로 일차방정식을 푼다.",
    "decisiveStep": "$2x=28\\implies x=14$가 진수 조건을 만족함을 확인한다.",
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
            "quote": "실수 x의 값은?"
          }
        ],
        "method": [
          {
            "term": "로그방정식",
            "src": "solution",
            "quote": "2x-3=5^2"
          }
        ],
        "given": [
          {
            "term": "로그방정식",
            "src": "stem",
            "quote": "\\log_5(2x-3)=2"
          }
        ],
        "condition": []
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
    "content": "다음 계산 과정에서 처음으로 등호가 성립하지 않는 곳은? $$128 = 2^7 \\underset{\\text{①}}{=} {(-2)^2}^{\\frac{7}{2}} \\underset{\\text{②}}{=} (-2)^7 \\underset{\\text{③}}{=} (-1)^7 \\times 2^7 \\underset{\\text{④}}{=} -2^7 \\underset{\\text{⑤}}{=} -128$$",
    "choices": [
      "①",
      "②",
      "③",
      "④",
      "⑤"
    ],
    "answer": "②",
    "solution": "* ① $2^7 = 4^{\\frac{7}{2}} = {(-2)^2}^{\\frac{7}{2}}$ (성립)\n* ② 유리수 지수에서 지수법칙 $(a^m)^n = a^{mn}$은 밑 $a > 0$일 때만 성립한다. ${(-2)^2}^{\\frac{7}{2}} = 4^{\\frac{7}{2}} = 128$인 반면 $(-2)^7 = -128$이므로 등호가 성립하지 않는다. 따라서 처음으로 등호가 성립하지 않는 곳은 ②이다.",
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
    "difficultyReason": "밑이 음수일 때 유리수 지수법칙을 잘못 적용하는 대표 오류 지점을 판별하는 문항이다.",
    "primaryMethod": "유리수 지수법칙 $(a^m)^n=a^{mn}$의 적용 조건(밑 $a>0$)을 각 등호 단계마다 점검한다.",
    "decisiveStep": "밑이 음수 $-2$인 상태에서 유리수 지수법칙을 쓴 ②에서 $128\\neq -128$ 오류가 발생함을 찾는다.",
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
      "format": "판별형",
      "slots": {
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
            "quote": "밑이 양수일 때만 유리수 지수법칙 성립"
          }
        ],
        "given": [
          {
            "term": "지수",
            "src": "stem",
            "quote": "2^7=\\{(-2)^2\\}^{7/2}=(-2)^7"
          }
        ],
        "condition": []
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
    "content": "$\\sin(-\\theta) = \\dfrac{\\sqrt{11}}{6}$이고 $\\tan\\theta > 0$일 때, $\\cos(\\pi + \\theta)$의 값은?",
    "choices": [
      "$-\\dfrac{5}{6}$",
      "$-\\dfrac{\\sqrt{11}}{6}$",
      "$0$",
      "$\\dfrac{\\sqrt{11}}{6}$",
      "$\\dfrac{5}{6}$"
    ],
    "answer": "⑤",
    "solution": "$\\sin(-\\theta) = -\\sin\\theta = \\dfrac{\\sqrt{11}}{6}$이므로 $\\sin\\theta = -\\dfrac{\\sqrt{11}}{6} < 0$이다. $\\sin\\theta < 0$이고 $\\tan\\theta > 0$이므로 $\\theta$는 제$3$사분면의 각이다. 따라서 $\\cos\\theta < 0$이고 $$\\cos\\theta = -\\sqrt{1 - \\sin^2\\theta} = -\\sqrt{1 - \\frac{11}{36}} = -\\frac{5}{6}$$ 이므로 $$\\cos(\\pi + \\theta) = -\\cos\\theta = \\frac{5}{6}$$ 따라서 정답은 ⑤이다.",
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
    "difficultyReason": "음각·보각 변환과 사분면 부호 판정, 피타고라스 항등식을 결합한 2단계 문항이다.",
    "primaryMethod": "$\\sin(-\\theta)=-\\sin\\theta$와 $\\tan\\theta>0$으로 $\\theta$의 사분면을 결정한 뒤 $\\cos(\\pi+\\theta)=-\\cos\\theta$를 계산한다.",
    "decisiveStep": "제3사분면에서 $\\cos\\theta=-\\frac{5}{6}$임을 구해 $-\\cos\\theta=\\frac{5}{6}$을 얻는다.",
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
            "quote": "\\cos(\\pi+\\theta)의 값은?"
          }
        ],
        "method": [
          {
            "term": "사분면",
            "src": "solution",
            "quote": "제3사분면"
          },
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
            "quote": "\\sin(-\\theta)=\\frac{\\sqrt{11}}{6}"
          }
        ],
        "condition": [
          {
            "term": "부등식",
            "src": "stem",
            "quote": "\\tan\\theta>0"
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
      "H15-M1-03-EXPONENTIAL_FUNCTION_GRAPH"
    ],
    "content": "곡선 $y = 5^{x - 3} + a$의 점근선과 곡선 $y = \\log_4(2x - b)$의 점근선의 교점의 좌표가 $(5,\\ 4)$일 때, 두 상수 $a$, $b$에 대하여 $a + b$의 값은?",
    "choices": [
      "$12$",
      "$14$",
      "$15$",
      "$16$",
      "$18$"
    ],
    "answer": "②",
    "solution": "곡선 $y = 5^{x - 3} + a$의 점근선은 $y = a$이고, 곡선 $y = \\log_4(2x - b)$의 점근선은 진수가 $0$이 되는 직선 $x = \\dfrac{b}{2}$이다. 두 점근선의 교점의 좌표가 $\\left(\\dfrac{b}{2},\\ a\\right) = (5,\\ 4)$이므로 $$a = 4,\\quad \\frac{b}{2} = 5 \\implies b = 10$$ 따라서 $a + b = 4 + 10 = 14$이므로 정답은 ②이다.",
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
    "difficultyReason": "지수함수의 수평 점근선과 로그함수의 수직 점근선을 함께 읽어 연립하는 2단계 문항이다.",
    "primaryMethod": "지수함수의 수평 점근선 $y=a$와 로그함수의 수직 점근선 $x=\\frac{b}{2}$의 교점 좌표를 $(5,4)$와 일치시킨다.",
    "decisiveStep": "$a=4$, $\\frac{b}{2}=5\\implies b=10$을 구해 $a+b=14$를 얻는다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 그래프",
      "l4": "평행이동"
    },
    "crossConceptKeys": [
      "CC_LOGARITHMIC_FUNCTION_GRAPH"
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
            "quote": "a+b의 값은?"
          }
        ],
        "method": [
          {
            "term": "점근선",
            "src": "solution",
            "quote": "y=a, x=\\frac{b}{2}"
          }
        ],
        "given": [
          {
            "term": "지수함수",
            "src": "stem",
            "quote": "y=5^{x-3}+a"
          },
          {
            "term": "로그함수",
            "src": "stem",
            "quote": "y=\\log_4(2x-b)"
          },
          {
            "term": "교점",
            "src": "stem",
            "quote": "(5, 4)"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "high2-math1-algebra.json에서 H2-M1-RPM-014의 subUnitKey가 null로 미지정됨",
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
    "category": "삼각함수",
    "tags": [
      "H15-M1-07",
      "H15-M1-07-TRIGONOMETRIC_EQUATION",
      "H15-M1-07-TRIGONOMETRIC_INEQUALITY"
    ],
    "content": "$0 \\le x < 2\\pi$에서 부등식 $$\\sin x + \\cos\\left(\\frac{\\pi}{2} - x\\right) < \\sqrt{2}$$ 의 해가 $0 \\le x < a$, $b < x < 2\\pi$일 때, $a + b$의 값은?",
    "choices": [
      "$\\dfrac{\\pi}{2}$",
      "$\\dfrac{2}{3}\\pi$",
      "$\\dfrac{3}{4}\\pi$",
      "$\\pi$",
      "$\\dfrac{5}{4}\\pi$"
    ],
    "answer": "④",
    "solution": "$\\cos\\left(\\dfrac{\\pi}{2} - x\\right) = \\sin x$이므로 주어진 부등식은 $$2\\sin x < \\sqrt{2} \\iff \\sin x < \\frac{\\sqrt{2}}{2}$$ $0 \\le x < 2\\pi$에서 $\\sin x = \\dfrac{\\sqrt{2}}{2}$의 해는 $x = \\dfrac{\\pi}{4},\\ \\dfrac{3}{4}\\pi$이므로, $\\sin x < \\dfrac{\\sqrt{2}}{2}$의 해는 $$0 \\le x < \\frac{\\pi}{4} \\text{ 또는 } \\frac{3}{4}\\pi < x < 2\\pi$$ 따라서 $a = \\dfrac{\\pi}{4}$, $b = \\dfrac{3}{4}\\pi$이므로 $$a + b = \\frac{\\pi}{4} + \\frac{3}{4}\\pi = \\pi$$ 따라서 정답은 ④이다.",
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
    "difficultyReason": "여각 변환 후 일차 삼각부등식의 해 구간 경계를 구하는 2단계 문항이다.",
    "primaryMethod": "여각 공식 $\\cos(\\frac{\\pi}{2}-x)=\\sin x$로 식을 $2\\sin x<\\sqrt{2}$로 정리한 뒤 $[0, 2\\pi)$에서 삼각부등식을 푼다.",
    "decisiveStep": "$\\sin x<\\frac{\\sqrt{2}}{2}$의 경계각 $\\frac{\\pi}{4}, \\frac{3}{4}\\pi$를 구해 합 $\\pi$를 얻는다.",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각방정식·부등식",
      "l4": "그래프를 이용한 해"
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
            "term": "합",
            "src": "stem",
            "quote": "a+b의 값은?"
          }
        ],
        "method": [
          {
            "term": "여각",
            "src": "solution",
            "quote": "\\cos(\\frac{\\pi}{2}-x)=\\sin x"
          },
          {
            "term": "삼각부등식",
            "src": "solution",
            "quote": "\\sin x<\\frac{\\sqrt{2}}{2}"
          }
        ],
        "given": [
          {
            "term": "삼각부등식",
            "src": "stem",
            "quote": "\\sin x+\\cos(\\frac{\\pi}{2}-x)<\\sqrt{2}"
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
    "content": "$$\\frac{\\cos(\\pi + \\theta)\\tan^2(\\pi - \\theta)}{\\sin(\\pi - \\theta)} + \\frac{\\cos^3(2\\pi - \\theta)}{\\sin\\left(\\frac{\\pi}{2} - \\theta\\right)\\cos^2\\theta} - \\frac{\\sin(\\pi - \\theta)}{\\cos(\\pi - \\theta)}$$ 의 값은? (단, 분모가 $0$이 되지 않는 실수 $\\theta$에 대하여 계산한다.)",
    "choices": [
      "$-1$",
      "$0$",
      "$1$",
      "$2$",
      "$3$"
    ],
    "answer": "③",
    "solution": "삼각함수의 성질을 이용하여 각 항을 간단히 하면:\n\n\n* $\\cos(\\pi + \\theta) = -\\cos\\theta$, $\\tan(\\pi - \\theta) = -\\tan\\theta$, $\\sin(\\pi - \\theta) = \\sin\\theta$이므로 $$\\frac{\\cos(\\pi + \\theta)\\tan^2(\\pi - \\theta)}{\\sin(\\pi - \\theta)} = \\frac{-\\cos\\theta \\cdot \\tan^2\\theta}{\\sin\\theta} = \\frac{-\\cos\\theta \\cdot \\frac{\\sin^2\\theta}{\\cos^2\\theta}}{\\sin\\theta} = -\\frac{\\sin\\theta}{\\cos\\theta} = -\\tan\\theta$$\n* $\\cos(2\\pi - \\theta) = \\cos\\theta$, $\\sin\\left(\\dfrac{\\pi}{2} - \\theta\\right) = \\cos\\theta$이므로 $$\\frac{\\cos^3(2\\pi - \\theta)}{\\sin\\left(\\frac{\\pi}{2} - \\theta\\right)\\cos^2\\theta} = \\frac{\\cos^3\\theta}{\\cos\\theta \\cdot \\cos^2\\theta} = 1$$\n* $\\dfrac{\\sin(\\pi - \\theta)}{\\cos(\\pi - \\theta)} = \\dfrac{\\sin\\theta}{-\\cos\\theta} = -\\tan\\theta$ 따라서 구하는 식의 값은 $$-\\tan\\theta + 1 - (-\\tan\\theta) = 1$$ 따라서 정답은 ③이다.",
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
    "difficultyReason": "여러 각 변환 공식을 정확히 적용해 세 분수 항을 정리·소거하는 문항이다.",
    "primaryMethod": "각 변환 공식으로 세 분수 항을 모두 $\\sin\\theta, \\cos\\theta$로 바꾼 뒤 동류항을 상쇄한다.",
    "decisiveStep": "첫째 항 $-\\tan\\theta$와 셋째 항 $-(-\\tan\\theta)$가 상쇄되어 가운데 항 $1$만 남음을 확인한다.",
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
            "quote": "값은?"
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
            "quote": "\\cos(\\pi+\\theta), \\tan^2(\\pi-\\theta), \\cos^3(2\\pi-\\theta)"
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
    "content": "$-8^5$의 $n$제곱근 중에서 정수인 것이 존재하도록 하는 $2$ 이상의 모든 자연수 $n$의 값의 합은?",
    "choices": [
      "$8$",
      "$15$",
      "$18$",
      "$20$",
      "$23$"
    ],
    "answer": "⑤",
    "solution": "$-8^5 = -(2^3)^5 = -2^{15}$이다. $-2^{15}$의 $n$제곱근 $x$는 방정식 $x^n = -2^{15}$을 만족시킨다.\n\n\n* $n$이 짝수이면 $x^n \\ge 0$이므로 $-2^{15} < 0$과 같아지는 실수 $x$가 존재하지 않는다.\n* $n$이 홀수이면 실수 $x = -\\left(2^{15}\\right)^{\\frac{1}{n}} = -2^{\\frac{15}{n}}$이 유일하게 존재하며, 이 값이 정수가 되려면 $\\dfrac{15}{n}$이 자연수, 즉 $n$이 $15$의 양의 약수이어야 한다. $2$ 이상의 $15$의 약수는 $3,\\ 5,\\ 15$ (모두 홀수)이므로 구하는 모든 자연수 $n$의 값의 합은 $$3 + 5 + 15 = 23$$ 따라서 정답은 ⑤이다.",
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
    "difficultyReason": "음수의 $n$제곱근 실존 조건($n$ 홀수)과 정수 조건($n\\mid 15$)을 동시에 판별하는 문항이다.",
    "primaryMethod": "$-8^5=-2^{15}$의 $n$제곱근이 정수이려면 $n$이 홀수이고 지수 $15$의 약수여야 함을 이용한다.",
    "decisiveStep": "$2$ 이상인 $15$의 홀수 약수 $3, 5, 15$를 모두 찾아 합 $23$을 구한다.",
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
            "quote": "n은 홀수이고 15의 약수"
          }
        ],
        "given": [
          {
            "term": "지수",
            "src": "stem",
            "quote": "-8^5=-2^{15}"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "2 이상의 모든 자연수 n"
          },
          {
            "term": "정수",
            "src": "stem",
            "quote": "정수인 것이 존재"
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
    "content": "실수 $x$와 $2$ 이상의 자연수 $n$에 대하여 $x$의 $n$제곱근 중에서 실수인 것의 개수를 $f_n(x)$라 할 때, $$f_3\\left(\\cos\\frac{5}{6}\\pi\\right) + f_4\\left(\\sin\\frac{5}{6}\\pi\\right) + f_5\\left(\\tan\\frac{3}{4}\\pi\\right) + f_6\\left(\\cos\\frac{7}{6}\\pi\\right)$$ 의 값은?",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "④",
    "solution": "각 삼각함수의 값의 부호를 구하면:\n\n\n* $\\cos\\dfrac{5}{6}\\pi = -\\dfrac{\\sqrt{3}}{2} < 0$이고 $n = 3$은 홀수이므로 $f_3\\left(\\cos\\dfrac{5}{6}\\pi\\right) = 1$\n* $\\sin\\dfrac{5}{6}\\pi = \\dfrac{1}{2} > 0$이고 $n = 4$는 짝수이므로 $f_4\\left(\\sin\\dfrac{5}{6}\\pi\\right) = 2$\n* $\\tan\\dfrac{3}{4}\\pi = -1 < 0$이고 $n = 5$는 홀수이므로 $f_5\\left(\\tan\\dfrac{3}{4}\\pi\\right) = 1$\n* $\\cos\\dfrac{7}{6}\\pi = -\\dfrac{\\sqrt{3}}{2} < 0$이고 $n = 6$은 짝수이므로 $f_6\\left(\\cos\\dfrac{7}{6}\\pi\\right) = 0$ 따라서 구하는 합은 $$1 + 2 + 1 + 0 = 4$$ 따라서 정답은 ④이다.",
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
    "difficultyReason": "특수각 삼각함수의 부호 판정과 실수 $n$제곱근 개수 규칙을 결합한 2단계 문항이다.",
    "primaryMethod": "네 삼각함수 값의 부호와 $n$의 홀짝성을 짝지어 실수 $n$제곱근 개수 $f_n(x)$를 각각 구해 더한다.",
    "decisiveStep": "$1+2+1+0=4$를 계산한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "거듭제곱근",
      "l4": "실수 조건"
    },
    "crossConceptKeys": [
      "CC_QUADRANT_CONDITION"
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
            "quote": "값은?"
          }
        ],
        "method": [
          {
            "term": "거듭제곱근",
            "src": "solution",
            "quote": "n 홀수이면 1개, n 짝수이고 음수이면 0개, 양수이면 2개"
          }
        ],
        "given": [
          {
            "term": "삼각함수",
            "src": "stem",
            "quote": "\\cos\\frac{5}{6}\\pi, \\sin\\frac{5}{6}\\pi, \\tan\\frac{3}{4}\\pi, \\cos\\frac{7}{6}\\pi"
          }
        ],
        "condition": [
          {
            "term": "자연수",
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
    "content": "$x$에 대한 이차방정식 $x^2 - 5x + 6a\\sin\\theta = 0$의 두 근이 $\\cos\\theta$, $\\tan\\theta$일 때, $\\dfrac{1 + \\sin\\theta - \\sin^2\\theta}{a\\cos\\theta}$의 값은? (단, $0 < \\theta < \\dfrac{\\pi}{2}$)",
    "choices": [
      "$6$",
      "$12$",
      "$18$",
      "$24$",
      "$30$"
    ],
    "answer": "⑤",
    "solution": "이차방정식의 근과 계수의 관계에 의하여 $$\\cos\\theta + \\tan\\theta = 5,\\quad \\cos\\theta \\cdot \\tan\\theta = 6a\\sin\\theta$$ $0 < \\theta < \\dfrac{\\pi}{2}$이므로 $\\sin\\theta > 0$, $\\cos\\theta > 0$이다. 두 번째 식에서 $\\cos\\theta \\cdot \\dfrac{\\sin\\theta}{\\cos\\theta} = \\sin\\theta = 6a\\sin\\theta$이므로 $a = \\dfrac{1}{6}$이다. 첫 번째 식의 양변에 $\\cos\\theta$를 곱하면 $$\\cos^2\\theta + \\sin\\theta = 5\\cos\\theta$$ $\\cos^2\\theta = 1 - \\sin^2\\theta$이므로 $$1 + \\sin\\theta - \\sin^2\\theta = 5\\cos\\theta$$ 따라서 $$\\frac{1 + \\sin\\theta - \\sin^2\\theta}{a\\cos\\theta} = \\frac{5\\cos\\theta}{\\frac{1}{6}\\cos\\theta} = 30$$ 따라서 정답은 ⑤이다.",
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
    "difficultyReason": "근과 계수의 관계와 $\\cos^2\\theta=1-\\sin^2\\theta$ 변형을 연결해 $\\cos\\theta$를 약분하는 문항이다.",
    "primaryMethod": "이차방정식의 근과 계수의 관계로 $a=\\frac{1}{6}$과 $\\cos^2\\theta+\\sin\\theta=5\\cos\\theta$를 얻어 분자에 대입한다.",
    "decisiveStep": "$1+\\sin\\theta-\\sin^2\\theta=\\cos^2\\theta+\\sin\\theta=5\\cos\\theta$로 치환해 $\\cos\\theta$를 약분한다.",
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
            "quote": "값은?"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "\\cos\\theta+\\tan\\theta=5, \\cos\\theta\\tan\\theta=6a\\sin\\theta"
          },
          {
            "term": "삼각함수의상호관계",
            "src": "solution",
            "quote": "\\cos^2\\theta=1-\\sin^2\\theta"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "x^2-5x+6a\\sin\\theta=0"
          },
          {
            "term": "삼각함수",
            "src": "stem",
            "quote": "\\cos\\theta, \\tan\\theta"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "0<\\theta<\\frac{\\pi}{2}"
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
    "category": "삼각함수",
    "tags": [
      "H15-M1-07",
      "H15-M1-07-TRIGONOMETRIC_EQUATION",
      "H15-M1-07-TRIGONOMETRIC_EQUATION"
    ],
    "content": "조류 발전은 빠른 유속을 이용하여 전기를 생산하는 방식으로 어느 조류 발전기는 유속이 $2\\sqrt{3}\\text{ m/s}$ 이상일 때 발전이 가능하다고 한다. 이 조류 발전기가 설치된 어느 지역에서 시각이 $x$시일 때, 유속을 $f(x)\\text{ m/s}$라고 하면 $$f(x) = 4\\sin\\frac{\\pi}{12}x \\quad (0 \\le x \\le 12)$$ 라고 한다. $0$시부터 $12$시까지 조류 발전이 가능한 시간은 몇 시간 동안인가?",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "①",
    "solution": "조류 발전이 가능하려면 $f(x) \\ge 2\\sqrt{3}$이어야 하므로 $$4\\sin\\frac{\\pi}{12}x \\ge 2\\sqrt{3} \\iff \\sin\\frac{\\pi}{12}x \\ge \\frac{\\sqrt{3}}{2}$$ $0 \\le x \\le 12$에서 $0 \\le \\dfrac{\\pi}{12}x \\le \\pi$이므로 $$\\frac{\\pi}{3} \\le \\frac{\\pi}{12}x \\le \\frac{2}{3}\\pi \\implies 4 \\le x \\le 8$$ 따라서 $4$시부터 $8$시까지 발전이 가능하므로 발전 가능한 시간은 $8 - 4 = 4$시간 동안이다. 따라서 정답은 ①이다.",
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
    "difficultyReason": "주기 $\\frac{2\\pi}{\\pi/12}=24$인 사인 함수에서 주어진 유속 이상의 시간 구간 길이를 구하는 활용 문항이다.",
    "primaryMethod": "삼각부등식 $4\\sin\\frac{\\pi}{12}x\\ge 2\\sqrt{3}$을 $[0, 12]$ 구간에서 풀어 시간 구간의 길이를 구한다.",
    "decisiveStep": "$\\frac{\\pi}{3}\\le\\frac{\\pi}{12}x\\le\\frac{2}{3}\\pi\\implies 4\\le x\\le 8$에서 $4$시간을 얻는다.",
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
            "term": "길이",
            "src": "stem",
            "quote": "조류 발전이 가능한 시간은 몇 시간 동안인가?"
          }
        ],
        "method": [
          {
            "term": "삼각부등식",
            "src": "solution",
            "quote": "\\sin\\frac{\\pi}{12}x\\ge\\frac{\\sqrt{3}}{2}"
          }
        ],
        "given": [
          {
            "term": "삼각함수",
            "src": "stem",
            "quote": "f(x)=4\\sin\\frac{\\pi}{12}x"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "0\\le x\\le 12"
          },
          {
            "term": "부등식",
            "src": "stem",
            "quote": "2\\sqrt{3}\\text{ m/s} 이상"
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
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
      "H15-M1-02-LOGARITHM"
    ],
    "content": "이차함수 $y=f(x)$의 그래프는 꼭짓점이 $(0,-9)$이고 $x$절편이 $-6$과 $6$이다. 일차함수 $y=g(x)$의 그래프는 점 $(-2,0)$과 $(10,16)$를 지난다. 부등식 $$\\log_{\\frac{1}{3}} |f(x)| > \\log_{\\frac{1}{3}} |g(x)|$$ 를 만족시키는 정수 $x$의 개수는?",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "③",
    "solution": "이차함수 $y = f(x)$의 그래프는 꼭짓점이 $(0,\\ -9)$이고 $x$절편이 $-6,\\ 6$이므로 $$f(x) = \\frac{1}{4}x^2 - 9$$ 이고, 직선 $y = g(x)$는 $x$절편이 $-2$이고 포물선 위의 점 $(10,\\ 16)$을 지나므로 $$g(x) = \\frac{4}{3}x + \\frac{8}{3}$$ 이다. 밑이 $\\dfrac{1}{3} < 1$이므로 로그부등식은 진수 조건을 포함하여 $$0 < |f(x)| < |g(x)|$$ 와 같다. 즉, $|f(x)| < |g(x)|$이고 $f(x) \\neq 0$이어야 한다. $|f(x)| < |g(x)| \\iff (f(x) - g(x))(f(x) + g(x)) < 0$이므로 경계 방정식을 풀면:\n\n\n* $f(x) = g(x)$: $\\dfrac{1}{4}x^2 - \\dfrac{4}{3}x - \\dfrac{35}{3} = 0 \\implies 3x^2 - 16x - 140 = 0 \\implies (3x + 14)(x - 10) = 0$ $\\implies x = -\\dfrac{14}{3},\\ 10$\n* $f(x) = -g(x)$: $\\dfrac{1}{4}x^2 + \\dfrac{4}{3}x - \\dfrac{19}{3} = 0 \\implies 3x^2 + 16x - 76 = 0$ $\\implies x = \\dfrac{-8 \\pm 2\\sqrt{73}}{3}$ $r_1 = \\dfrac{-8 - 2\\sqrt{73}}{3} \\approx -8.36$, $r_2 = -\\dfrac{14}{3} \\approx -4.67$, $r_3 = \\dfrac{-8 + 2\\sqrt{73}}{3} \\approx 3.03$, $r_4 = 10$이라 하면 $r_1 < r_2 < r_3 < r_4$이고 두 이차식 모두 최고차항 계수가 양수이므로 해는 $$r_1 < x < r_2 \\text{ 또는 } r_3 < x < r_4$$ 각 구간에 속하는 정수 $x$ 중 $f(x) = 0$인 $x = \\pm 6$을 제외하면:\n* $(r_1,\\ r_2)$에서 정수: $-8,\\ -7,\\ -5$ ($-6$ 제외) $\\implies 3$개\n* $(r_3,\\ r_4)$에서 정수: $4,\\ 5,\\ 7,\\ 8,\\ 9$ ($6$ 제외) $\\implies 5$개 따라서 만족시키는 정수 $x$는 총 $3 + 5 = 8$개이므로 정답은 ③이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "CUSTOM_DIAGRAM_Q16",
      "spec": "꼭짓점 (0, -9), x절편 (-6, 0), (6, 0)인 포물선 y=f(x)와 x절편 (-2, 0), 교점 (10, 16)을 지나는 직선 y=g(x)의 그래프"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "f=±g 이차방정식 근의 근삿값과 f(x)≠0 제외로 완결됨"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "그래프에서 두 식을 복원하고 절댓값 로그부등식과 진수 조건 $f(x)\\neq 0$을 모두 챙겨야 하는 고난도 문항이다.",
    "primaryMethod": "그림에서 $f(x)=\\frac{1}{4}x^2-9$, $g(x)=\\frac{4}{3}x+\\frac{8}{3}$을 세운 뒤 $0<|f(x)|<|g(x)|$를 $(f-g)(f+g)<0$과 $f(x)\\neq 0$으로 푼다.",
    "decisiveStep": "$f=\\pm g$의 네 근 $r_1<r_2<r_3<r_4$ 사이 구간에서 진수 영점 $x=\\pm 6$을 제외해 정수 $8$개를 센다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그부등식",
      "l4": "정의역·밑 조건"
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_FUNCTION",
      "CC_INEQUALITY_ABSOLUTE_VALUE"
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
            "quote": "만족시키는 정수 x의 개수는?"
          }
        ],
        "method": [
          {
            "term": "로그부등식",
            "src": "solution",
            "quote": "0<|f(x)|<|g(x)|"
          },
          {
            "term": "진수",
            "src": "solution",
            "quote": "f(x)\\neq 0"
          }
        ],
        "given": [
          {
            "term": "로그부등식",
            "src": "stem",
            "quote": "\\log_{1/3}|f(x)|>\\log_{1/3}|g(x)|"
          },
          {
            "term": "그래프",
            "src": "stem",
            "quote": "이차함수 y=f(x), 일차함수 y=g(x)"
          }
        ],
        "condition": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "정수 x의 개수"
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
      "H15-M1-03-EXPONENTIAL_FUNCTION_GRAPH"
    ],
    "content": "함수 $f(x) = -2^{|x - a|} + a$의 그래프가 $x$축과 두 점 $\\text{A}$, $\\text{B}$에서 만나고 $\\overline{\\text{AB}} = 10$이다. 함수 $f(x)$가 $x = p$에서 최댓값 $q$를 가질 때, $p + q$의 값은? (단, $a$는 상수이다.)",
    "choices": [
      "$63$",
      "$62$",
      "$61$",
      "$60$",
      "$59$"
    ],
    "answer": "①",
    "solution": "$f(x) = 0$에서 $2^{|x - a|} = a$이다. 그래프가 $x$축과 두 점에서 만나므로 $a > 1$이고, $$|x - a| = \\log_2 a \\implies x = a \\pm \\log_2 a$$ 두 교점 사이의 거리가 $\\overline{\\text{AB}} = 10$이므로 $$(a + \\log_2 a) - (a - \\log_2 a) = 2\\log_2 a = 10 \\implies \\log_2 a = 5 \\implies a = 2^5 = 32$$ 한편 $|x - 32| \\ge 0$이므로 $2^{|x - 32|} \\ge 1$이고, 따라서 $$f(x) = -2^{|x - 32|} + 32 \\le -1 + 32 = 31$$ 즉, $x = p = 32$일 때 최댓값 $q = 31$을 갖는다. 따라서 $p + q = 32 + 31 = 63$이므로 정답은 ①이다.",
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
    "difficultyReason": "절댓값 지수함수의 대칭성으로 $x$절편 간 거리를 $a$와 연결하고 최댓값을 구하는 문항이다.",
    "primaryMethod": "$f(x)=0$의 두 근 $a\\pm\\log_2 a$ 사이의 거리 $2\\log_2 a=10$에서 $a=32$를 구한 뒤 최댓값 $q=a-1$을 구한다.",
    "decisiveStep": "$\\log_2 a=5\\implies a=32$와 $x=32$일 때 최댓값 $31$을 구해 $p+q=63$을 얻는다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 활용",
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
            "quote": "p+q의 값은?"
          }
        ],
        "method": [
          {
            "term": "대칭성",
            "src": "solution",
            "quote": "x=a\\pm\\log_2 a"
          },
          {
            "term": "최댓값",
            "src": "solution",
            "quote": "f(32)=-1+32=31"
          }
        ],
        "given": [
          {
            "term": "지수함수",
            "src": "stem",
            "quote": "f(x)=-2^{|x-a|}+a"
          },
          {
            "term": "거리",
            "src": "stem",
            "quote": "\\overline{AB}=10"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "high2-math1-algebra.json에서 H2-M1-RPM-019의 subUnitKey가 null로 미지정됨",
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
    "content": "상수 $k$에 대하여 함수 $f(x) = \\log_4(x - 3) + k$의 그래프의 점근선이 함수 $g(x) = \\log_4(x + 13) + 6$의 그래프와 만나는 점을 $\\text{A}$, 점 $\\text{A}$를 지나고 기울기가 $-1$인 직선이 함수 $y = f(x)$의 그래프와 만나는 점을 $\\text{B}$라 하자. 선분 $\\text{AB}$의 길이가 $4\\sqrt{2}$일 때, $k$의 값은? (단, $\\text{O}$는 원점이다.)",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "②",
    "solution": "함수 $f(x) = \\log_4(x - 3) + k$의 그래프의 점근선은 직선 $x = 3$이다. $x = 3$을 $g(x) = \\log_4(x + 13) + 6$에 대입하면 $$g(3) = \\log_4 16 + 6 = 2 + 6 = 8 \\implies \\text{A}(3,\\ 8)$$ 점 $\\text{B}$는 점 $\\text{A}(3,\\ 8)$을 지나고 기울기가 $-1$인 직선 위에 있으며 $x > 3$인 곡선 $y = f(x)$ 위의 점이므로, $\\overline{\\text{AB}} = 4\\sqrt{2}$에서 $$\\text{B}(3 + 4,\\ 8 - 4) = (7,\\ 4)$$ 점 $\\text{B}(7,\\ 4)$가 $y = \\log_4(x - 3) + k$ 위의 점이므로 $$4 = \\log_4(7 - 3) + k = \\log_4 4 + k = 1 + k \\implies k = 3$$ 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "CUSTOM_DIAGRAM_Q18",
      "spec": "점근선 x=3과 g(x)=log_4(x+13)+6의 교점 A, 기울기 -1인 직선과 f(x)=log_4(x-3)+k의 교점 B를 잇는 선분 AB의 그래프"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "점근선 x=3 대입과 기울기 -1 거리 4sqrt(2) 좌표 이동으로 완결됨"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그함수 점근선과 기울기 $-1$ 직선의 거리 조건을 좌표 이동으로 연결하는 문항이다.",
    "primaryMethod": "$f(x)$의 점근선 $x=3$과 $g(x)$의 교점 $A(3,8)$을 구한 뒤, 기울기 $-1$과 길이 $4\\sqrt{2}$로 $B(7,4)$를 찾아 $f(x)$에 대입한다.",
    "decisiveStep": "$B(7,4)$를 $y=\\log_4(x-3)+k$에 대입해 $k=3$을 얻는다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 활용",
      "l4": "그래프 교점"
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
            "quote": "k의 값은?"
          }
        ],
        "method": [
          {
            "term": "점근선",
            "src": "solution",
            "quote": "x=3"
          },
          {
            "term": "좌표",
            "src": "solution",
            "quote": "A(3,8), B(7,4)"
          }
        ],
        "given": [
          {
            "term": "로그함수",
            "src": "stem",
            "quote": "f(x)=\\log_4(x-3)+k, g(x)=\\log_4(x+13)+6"
          },
          {
            "term": "직선",
            "src": "stem",
            "quote": "기울기가 -1인 직선"
          }
        ],
        "condition": [
          {
            "term": "거리",
            "src": "stem",
            "quote": "\\overline{AB}=4\\sqrt{2}"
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
      "H15-M1-03-EXPONENTIAL_FUNCTION_GRAPH"
    ],
    "content": "두 함수 $f(x) = -a^x + \\log_3 a$, $g(x) = a^x - \\log_3 a$에 대하여 다음 조건을 만족시킬 때, 양수 $a$의 값은? (단, $a \\neq 1$)\n\n\n* (가) 두 곡선 $y = f(x)$, $y = g(x)$는 만나지 않는다.\n* (나) 두 곡선 $y = f(x)$, $y = g(x)$의 두 점근선 사이의 거리는 $6$이다.",
    "choices": [
      "$\\dfrac{1}{81}$",
      "$\\dfrac{1}{27}$",
      "$\\dfrac{1}{9}$",
      "$9$",
      "$27$"
    ],
    "answer": "②",
    "solution": "두 곡선 $y = f(x)$, $y = g(x)$의 점근선은 각각 $y = \\log_3 a$, $y = -\\log_3 a$이다. 조건 (나)에서 두 점근선 사이의 거리가 $6$이므로 $$|\\log_3 a - (-\\log_3 a)| = 2|\\log_3 a| = 6 \\implies |\\log_3 a| = 3$$ 따라서 $\\log_3 a = 3$ 또는 $\\log_3 a = -3$, 즉 $a = 27$ 또는 $a = \\dfrac{1}{27}$이다. 한편 조건 (가)에서 방정식 $f(x) = g(x)$는 $$-a^x + \\log_3 a = a^x - \\log_3 a \\iff a^x = \\log_3 a$$ $a > 0$, $a \\neq 1$일 때 $a^x > 0$이므로 이 방정식이 실근을 갖지 않으려면 $\\log_3 a \\le 0$, 즉 $0 < a < 1$이어야 한다. 따라서 $a = \\dfrac{1}{27}$이므로 정답은 ②이다.",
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
    "difficultyReason": "두 점근선 거리 조건과 지수방정식 해 없음($\\log_3 a\\le 0$) 조건을 연립하는 문항이다.",
    "primaryMethod": "두 점근선 $y=\\pm\\log_3 a$의 거리 $2|\\log_3 a|=6$에서 $a$ 후보를 구하고, 교점 부재 조건 $a^x=\\log_3 a$ 불능으로 $0<a<1$을 택한다.",
    "decisiveStep": "$a^x>0$이므로 $\\log_3 a\\le 0$이어야 해 $a=\\frac{1}{27}$만 남음을 확인한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 활용",
      "l4": "그래프 교점"
    },
    "crossConceptKeys": [
      "CC_LOG_RULES"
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
            "quote": "양수 a의 값은?"
          }
        ],
        "method": [
          {
            "term": "점근선",
            "src": "solution",
            "quote": "2|\\log_3 a|=6"
          },
          {
            "term": "지수방정식",
            "src": "solution",
            "quote": "a^x=\\log_3 a"
          }
        ],
        "given": [
          {
            "term": "지수함수",
            "src": "stem",
            "quote": "f(x)=-a^x+\\log_3 a, g(x)=a^x-\\log_3 a"
          }
        ],
        "condition": [
          {
            "term": "교점",
            "src": "stem",
            "quote": "만나지 않는다"
          },
          {
            "term": "거리",
            "src": "stem",
            "quote": "두 점근선 사이의 거리는 6"
          }
        ]
      },
      "steps": []
    },
    "hold": "high2-math1-algebra.json에서 H2-M1-RPM-020의 subUnitKey가 null로 미지정됨",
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
    "content": "곡선 $y = \\sin 2x$가 $x$축과 만나는 점과 곡선 $y = \\sin 3x$가 $x$축과 만나는 점의 $x$좌표 중 음이 아닌 수를 중복 없이 작은 것부터 차례대로 나열한 것을 $x_1,\\ x_2,\\ x_3,\\ \\cdots$이라 하자. $x_5 \\le x \\le x_8$에서 함수 $y = \\cos\\dfrac{2}{3}x$가 $x = a$에서 최댓값을 갖고 $x = b$에서 최솟값을 가질 때, $a + b$의 값은?",
    "choices": [
      "$\\dfrac{5}{2}\\pi$",
      "$\\dfrac{7}{3}\\pi$",
      "$\\dfrac{13}{6}\\pi$",
      "$2\\pi$",
      "$\\dfrac{11}{6}\\pi$"
    ],
    "answer": "①",
    "solution": "$y = \\sin 2x$의 $x$절편은 $\\dfrac{k\\pi}{2}$ ($k \\ge 0$인 정수), $y = \\sin 3x$의 $x$절편은 $\\dfrac{m\\pi}{3}$ ($m \\ge 0$인 정수)이다. 이 수들을 중복을 제외하고 작은 것부터 차례대로 나열하면 $$x_1 = 0,\\ x_2 = \\frac{\\pi}{3},\\ x_3 = \\frac{\\pi}{2},\\ x_4 = \\frac{2}{3}\\pi,\\ x_5 = \\pi,\\ x_6 = \\frac{4}{3}\\pi,\\ x_7 = \\frac{3}{2}\\pi,\\ x_8 = \\frac{5}{3}\\pi$$ 이다. 따라서 $\\pi \\le x \\le \\dfrac{5}{3}\\pi$이고, $t = \\dfrac{2}{3}x$라 두면 $$\\frac{2}{3}\\pi \\le t \\le \\frac{10}{9}\\pi$$ 이 구간에서 $y = \\cos t$는:\n\n\n* $t = \\pi$, 즉 $x = \\dfrac{3}{2}\\pi$일 때 최솟값 $-1$을 가지므로 $b = \\dfrac{3}{2}\\pi$\n* $\\cos\\dfrac{2}{3}\\pi = -\\dfrac{1}{2}$이고 $\\cos\\dfrac{10}{9}\\pi = -\\cos\\dfrac{\\pi}{9} < -\\cos\\dfrac{\\pi}{3} = -\\dfrac{1}{2}$이므로 $t = \\dfrac{2}{3}\\pi$, 즉 $x = \\pi$일 때 최댓값 $-\\dfrac{1}{2}$을 갖는다. 따라서 $a = \\pi$ 그러므로 $a + b = \\pi + \\dfrac{3}{2}\\pi = \\dfrac{5}{2}\\pi$이고 정답은 ①이다.",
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
    "difficultyReason": "두 삼각함수의 영점 나열로 닫힌구간을 정하고 코사인 비대칭 구간에서 최대·최소 위치를 비교하는 문항이다.",
    "primaryMethod": "두 사인 곡선의 $x$절편 수열에서 $x_5=\\pi, x_8=\\frac{5}{3}\\pi$를 구한 뒤, $t=\\frac{2}{3}x$ 구간 $[\\frac{2}{3}\\pi, \\frac{10}{9}\\pi]$에서 $\\cos t$의 최대·최소 지점을 찾는다.",
    "decisiveStep": "$\\cos\\frac{2}{3}\\pi=-\\frac{1}{2}>\\cos\\frac{10}{9}\\pi$를 비교해 $a=\\pi$, $b=\\frac{3}{2}\\pi$를 확정한다.",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "그래프 활용",
      "l4": "최대·최소"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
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
            "term": "최댓값",
            "src": "solution",
            "quote": "\\cos\\frac{2}{3}\\pi=-\\frac{1}{2}"
          },
          {
            "term": "최솟값",
            "src": "solution",
            "quote": "\\cos\\pi=-1"
          }
        ],
        "given": [
          {
            "term": "삼각함수",
            "src": "stem",
            "quote": "y=\\sin 2x, y=\\sin 3x, y=\\cos\\frac{2}{3}x"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "x_5\\le x\\le x_8"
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
    "content": "두 양수 $a$, $b$에 대하여 $0 \\le x \\le 2\\pi$에서 정의된 함수 $f(x) = a\\sin 2x + b$가 있다. $-a + b \\le t \\le a + b$인 실수 $t$에 대하여 함수 $y = f(x)$의 그래프와 직선 $y = t$가 만나는 서로 다른 모든 점의 $x$좌표의 합을 $g(t)$라 하자. 함수 $g(t)$가 다음 조건을 만족시킬 때, $ab$의 값은?\n\n\n* (가) $g(3) + g(4) = \\dfrac{15}{2}\\pi$\n* (나) 함수 $g(t)$는 $t = 13$일 때 최솟값을 갖는다.",
    "choices": [
      "$24$",
      "$30$",
      "$36$",
      "$40$",
      "$45$"
    ],
    "answer": "④",
    "solution": "$0 \\le x \\le 2\\pi$에서 함수 $f(x) = a\\sin 2x + b$ ($a > 0$)는 주기가 $\\pi$이므로 $2$주기가 그려진다. $t$의 값에 따라 $f(x) = t$의 모든 실근의 합 $g(t)$를 구하면 다음과 같다.\n\n\n* $t = a + b$: $x = \\dfrac{\\pi}{4},\\ \\dfrac{5}{4}\\pi$의 $2$개이므로 $g(a + b) = \\dfrac{3}{2}\\pi$\n* $b < t < a + b$: 각 봉우리마다 대칭축 $\\dfrac{\\pi}{4}$, $\\dfrac{5}{4}\\pi$에 대칭인 $2$개씩 총 $4$개이므로 $$g(t) = 2\\cdot\\frac{\\pi}{4} + 2\\cdot\\frac{5}{4}\\pi = 3\\pi$$\n* $t = b$: $x = 0,\\ \\dfrac{\\pi}{2},\\ \\pi,\\ \\dfrac{3}{2}\\pi,\\ 2\\pi$의 $5$개이므로 $g(b) = 5\\pi$\n* $-a + b < t < b$: 각 골짜기마다 대칭축 $\\dfrac{3}{4}\\pi$, $\\dfrac{7}{4}\\pi$에 대칭인 $2$개씩 총 $4$개이므로 $$g(t) = 2\\cdot\\frac{3}{4}\\pi + 2\\cdot\\frac{7}{4}\\pi = 5\\pi$$\n* $t = -a + b$: $x = \\dfrac{3}{4}\\pi,\\ \\dfrac{7}{4}\\pi$의 $2$개이므로 $g(-a + b) = \\dfrac{5}{2}\\pi$\n\n\n조건 (나)에서 $g(t)$의 최솟값은 $\\dfrac{3}{2}\\pi$이고 이는 $t = a + b$일 때이므로 $$a + b = 13$$ 조건 (가)에서 $g(3) + g(4) = \\dfrac{15}{2}\\pi = \\dfrac{5}{2}\\pi + 5\\pi$이므로 $t = 3$일 때 $g(3) = \\dfrac{5}{2}\\pi$, 즉 $$-a + b = 3$$ (이때 $a = 5$, $b = 8$이고 $3 < 4 < 8$이므로 $g(4) = 5\\pi$가 성립한다.) 따라서 $ab = 5 \\times 8 = 40$이므로 정답은 ④이다.",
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
    "difficultyReason": "주기 $2$회전 사인 그래프에서 수평선 높이별 근의 개수와 대칭 합 함수를 분류해 연립하는 최고난도 문항이다.",
    "primaryMethod": "$0\\le x\\le 2\\pi$에서 $f(x)=a\\sin 2x+b$와 $y=t$의 교점 합 $g(t)$를 5개 높이 구간별로 구한 뒤 조건 (가), (나)와 연립한다.",
    "decisiveStep": "최솟값 $\\frac{3}{2}\\pi$에서 $a+b=13$, 합 $\\frac{15}{2}\\pi=\\frac{5}{2}\\pi+5\\pi$에서 $-a+b=3$을 얻어 $a=5, b=8$을 구한다.",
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
            "term": "값",
            "src": "stem",
            "quote": "ab의 값은?"
          }
        ],
        "method": [
          {
            "term": "대칭성",
            "src": "solution",
            "quote": "g(a+b)=\\frac{3}{2}\\pi, g(-a+b)=\\frac{5}{2}\\pi"
          },
          {
            "term": "최솟값",
            "src": "solution",
            "quote": "a+b=13"
          }
        ],
        "given": [
          {
            "term": "삼각함수",
            "src": "stem",
            "quote": "f(x)=a\\sin 2x+b"
          },
          {
            "term": "교점",
            "src": "stem",
            "quote": "모든 점의 x좌표의 합을 g(t)"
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
            "quote": "0\\le x\\le 2\\pi"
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
      "H15-M1-05-TRIGONOMETRIC_DEFINITION",
      "H15-M1-05-TRIGONOMETRIC_DEFINITION"
    ],
    "content": "서술형1. 원점 $\\text{O}$와 점 $\\text{P}(-8,\\ 15)$를 지나는 동경 $\\text{OP}$가 나타내는 각을 $\\theta$라 할 때, $\\sin\\theta + \\cos\\theta + \\tan\\theta = -\\dfrac{q}{p}$이다. 이때 $p + q$의 값을 구하시오. (단, $p$와 $q$는 서로소인 자연수이다.)",
    "choices": [],
    "answer": "$335$",
    "solution": "원점 $\\text{O}$와 점 $\\text{P}(-8,\\ 15)$ 사이의 거리는 $$r = \\overline{\\text{OP}} = \\sqrt{(-8)^2 + 15^2} = \\sqrt{64 + 225} = \\sqrt{289} = 17$$ 삼각함수의 정의에 의하여 $$\\sin\\theta = \\frac{15}{17},\\quad \\cos\\theta = -\\frac{8}{17},\\quad \\tan\\theta = -\\frac{15}{8}$$ 따라서 $$\\sin\\theta + \\cos\\theta + \\tan\\theta = \\frac{15}{17} - \\frac{8}{17} - \\frac{15}{8} = \\frac{7}{17} - \\frac{15}{8} = \\frac{56 - 255}{136} = -\\frac{199}{136}$$ $136$과 $199$는 서로소이므로 $p = 136$, $q = 199$이다. 따라서 $p + q = 136 + 199 = 335$이다.",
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
    "difficultyReason": "좌표평면 위의 동경에 대한 삼각함수의 정의와 통분 계산을 확인하는 서술형 문항이다.",
    "primaryMethod": "점 $P(-8,15)$에서 $r=\\sqrt{(-8)^2+15^2}=17$을 구하고 삼각함수의 정의로 $\\sin\\theta, \\cos\\theta, \\tan\\theta$를 계산해 통분한다.",
    "decisiveStep": "$-\\frac{199}{136}$이 기약분수임을 확인해 $p+q=335$를 구한다.",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 뜻",
      "l4": "삼각함수 값"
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
            "quote": "p+q의 값을 구하시오."
          }
        ],
        "method": [
          {
            "term": "삼각함수",
            "src": "solution",
            "quote": "\\sin\\theta=\\frac{15}{17}, \\cos\\theta=-\\frac{8}{17}, \\tan\\theta=-\\frac{15}{8}"
          }
        ],
        "given": [
          {
            "term": "좌표",
            "src": "stem",
            "quote": "P(-8, 15)"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "p와 q는 서로소인 자연수"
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
      "H15-M1-03",
      "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
      "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION"
    ],
    "content": "서술형2. 두 부등식 $\\left(\\dfrac{1}{5}\\right)^{2x} > \\dfrac{1}{625}$, $27^{x^2 + x - 4} \\le 9^{x^2 + x - 3}$을 모두 만족시키는 정수 $x$의 개수를 구하시오.",
    "choices": [],
    "answer": "$5$",
    "solution": "1. 첫 번째 부등식에서 $\\left(\\dfrac{1}{5}\\right)^{2x} > \\left(\\dfrac{1}{5}\\right)^4$이고 밑이 $\\dfrac{1}{5} < 1$이므로 $$2x < 4 \\implies x < 2$$\n2. 두 번째 부등식에서 양변의 밑을 $3$으로 통일하면 $$3^{3(x^2 + x - 4)} \\le 3^{2(x^2 + x - 3)}$$ 밑이 $3 > 1$이므로 $$3x^2 + 3x - 12 \\le 2x^2 + 2x - 6 \\implies x^2 + x - 6 \\le 0$$ $$(x + 3)(x - 2) \\le 0 \\implies -3 \\le x \\le 2$$ 1), 2)의 공통 범위는 $-3 \\le x < 2$이므로 만족시키는 정수 $x$는 $-3,\\ -2,\\ -1,\\ 0,\\ 1$의 $5$개이다.",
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
    "difficultyReason": "밑의 범위에 따른 지수부등식 부등호 방향과 열린·닫힌 경계 교집합을 확인하는 서술형 문항이다.",
    "primaryMethod": "두 지수부등식의 밑($\\frac{1}{5}<1$, $3>1$)에 따라 부등호 방향을 판정해 연립부등식 $-3\\le x<2$의 정수 개수를 센다.",
    "decisiveStep": "경계 $x=2$가 첫 번째 부등식에서 제외되어 정수가 $5$개임을 확인한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수부등식",
      "l4": "밑의 범위에 따른 부등호"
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
            "quote": "정수 x의 개수를 구하시오."
          }
        ],
        "method": [
          {
            "term": "지수부등식",
            "src": "solution",
            "quote": "2x<4, x^2+x-6\\le 0"
          }
        ],
        "given": [
          {
            "term": "지수부등식",
            "src": "stem",
            "quote": "(1/5)^{2x}>1/625, 27^{x^2+x-4}\\le 9^{x^2+x-3}"
          }
        ],
        "condition": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "정수 x의 개수"
          }
        ]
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
    "content": "서술형3. 함수 $f(x) = a\\cos b(x - \\pi) + c$의 최댓값은 $7$, 최솟값은 $-1$이며, 연속한 두 최솟값을 갖는 점의 $x$좌표는 $0$과 $2\\pi$이다. $f\\left(\\dfrac{7}{6}\\pi\\right)$의 값을 구하시오. (단, $a > 0$, $b > 0$)",
    "choices": [],
    "answer": "$2\\sqrt{3} + 3$",
    "solution": "함수 $f(x)$의 최댓값은 $7$, 최솟값은 $-1$이고 $a > 0$이므로 $$a = \\frac{7 - (-1)}{2} = 4,\\quad c = \\frac{7 + (-1)}{2} = 3$$ 또한 연속한 두 최솟값이 $x = 0$과 $x = 2\\pi$에서 나타나므로 주기는 $2\\pi$이고 $b > 0$이므로 $$\\frac{2\\pi}{b} = 2\\pi \\implies b = 1$$ 따라서 $f(x) = 4\\cos(x - \\pi) + 3$이므로 $$f\\left(\\frac{7}{6}\\pi\\right) = 4\\cos\\left(\\frac{7}{6}\\pi - \\pi\\right) + 3 = 4\\cos\\frac{\\pi}{6} + 3 = 4 \\times \\frac{\\sqrt{3}}{2} + 3 = 2\\sqrt{3} + 3$$",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "CUSTOM_DIAGRAM_Q24",
      "spec": "x=0과 x=2pi에서 최솟값 -1, x=pi에서 최댓값 7을 갖는 코사인 함수 f(x)=4cos(x-pi)+3의 그래프"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "그래프의 최대·최소와 주기로 a, b, c를 구한 뒤 대입하여 완결됨"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "코사인 그래프에서 진폭·평행이동·주기를 읽어 함숫값을 계산하는 서술형 문항이다.",
    "primaryMethod": "그래프의 최댓값 $7$, 최솟값 $-1$과 연속 두 최솟값 간격 $2\\pi$로 $a, b, c$를 결정한 뒤 $x=\\frac{7}{6}\\pi$를 대입한다.",
    "decisiveStep": "$a=4, c=3, b=1$을 구해 $f(\\frac{7}{6}\\pi)=4\\cos\\frac{\\pi}{6}+3=2\\sqrt{3}+3$을 얻는다.",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "그래프 변환",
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
            "quote": "f(\\frac{7}{6}\\pi)의 값을 구하시오."
          }
        ],
        "method": [
          {
            "term": "최댓값",
            "src": "solution",
            "quote": "a=4"
          },
          {
            "term": "주기",
            "src": "solution",
            "quote": "\\frac{2\\pi}{b}=2\\pi"
          }
        ],
        "given": [
          {
            "term": "삼각함수",
            "src": "stem",
            "quote": "f(x)=a\\cos b(x-\\pi)+c"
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
    "content": "서술형4. $\\log_{x - 2}(5 - x)$의 값이 정의되도록 하는 정수 $x$의 값을 $\\alpha$라 할 때, $\\log_2(\\alpha^2 + 16) - \\log_2 \\alpha$의 값을 구하시오.",
    "choices": [],
    "answer": "$3$",
    "solution": "$\\log_{x - 2}(5 - x)$가 정의되려면 밑 조건과 진수 조건을 모두 만족해야 한다.\n\n\n1. 밑 조건: $x - 2 > 0$이고 $x - 2 \\neq 1 \\implies x > 2,\\ x \\neq 3$\n2. 진수 조건: $5 - x > 0 \\implies x < 5$ 1), 2)에서 $2 < x < 5$이고 $x \\neq 3$이므로 이를 만족시키는 정수 $x$는 $\\alpha = 4$이다. 따라서 구하는 값은 $$\\log_2(4^2 + 16) - \\log_2 4 = \\log_2 32 - \\log_2 4 = 5 - 2 = 3$$",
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
    "difficultyReason": "로그의 밑·진수 조건으로 정수 $\\alpha$를 확정한 뒤 로그 성질로 값을 구하는 서술형 문항이다.",
    "primaryMethod": "로그의 밑 조건($x-2>0, x-2\\neq 1$)과 진수 조건($5-x>0$)으로 유일한 정수 $\\alpha=4$를 구해 로그식을 계산한다.",
    "decisiveStep": "$\\alpha=4$를 대입해 $\\log_2 32-\\log_2 4=3$을 얻는다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 뜻",
      "l4": "밑과 진수 조건"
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
            "quote": "\\log_2(\\alpha^2+16)-\\log_2\\alpha의 값을 구하시오."
          }
        ],
        "method": [
          {
            "term": "밑",
            "src": "solution",
            "quote": "x-2>0, x-2\\neq 1"
          },
          {
            "term": "진수",
            "src": "solution",
            "quote": "5-x>0"
          }
        ],
        "given": [
          {
            "term": "로그",
            "src": "stem",
            "quote": "\\log_{x-2}(5-x)"
          }
        ],
        "condition": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "정수 x의 값을 \\alpha"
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
