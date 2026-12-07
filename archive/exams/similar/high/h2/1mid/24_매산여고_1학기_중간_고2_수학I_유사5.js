window.examTitle = "24_매산여고_1학기_중간_고2_수학I_유사5";
window.examDisplayTitle = "24_매산여고_1학기_중간_고2_수학I_유사3";

window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "questionType": "객관식",
    "score": 3.2,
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
    "content": "$a = \\sqrt[4]{2}$, $b^3 = \\sqrt{7}$일 때, $(ab)^{12}$의 값은? (단, $b$는 실수이다.)",
    "choices": [
      "$196$",
      "$392$",
      "$448$",
      "$588$",
      "$784$"
    ],
    "answer": "②",
    "solution": "$a = 2^{\\frac{1}{4}}$이므로 $a^{12} = (2^{\\frac{1}{4}})^{12} = 2^3 = 8$이고, $b^3 = 7^{\\frac{1}{2}}$이므로 $b^{12} = (b^3)^4 = (7^{\\frac{1}{2}})^4 = 7^2 = 49$이다.\n따라서 구하는 값은\n$$(ab)^{12} = a^{12} b^{12} = 8 \\times 49 = 392$$\n이므로 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "거듭제곱근을 유리수 지수로 바꾸어 계산하는 순수 수식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "지수법칙으로 $a^{12}$과 $b^{12}$을 각각 계산해 곱하는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 거듭제곱근 조건에서 12제곱을 각각 구해 곱하는 중급 계산 문항이다.",
    "primaryMethod": "$a^{12} = 2^3$과 $b^{12} = (b^3)^4 = 7^2$을 각각 지수법칙으로 구해 곱한다.",
    "decisiveStep": "$b^{12} = (b^3)^4 = (\\sqrt{7})^4 = 49$를 구해 $8 \\times 49 = 392$를 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수의 확장",
      "l4": "거듭제곱근과 유리수 지수"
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
            "quote": "a = \\sqrt[4]{2}, b^3 = \\sqrt{7}"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "(ab)^{12}의 값은?"
          }
        ],
        "method": [
          {
            "term": "지수법칙",
            "src": "solution",
            "quote": "a^{12} b^{12} = 8 \\times 49"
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
    "score": 3.2,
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
    "content": "$\\log_{(a - 4)}(a^2 - 7a - 18)$이 정의되기 위한 실수 $a$의 값의 범위는?",
    "choices": [
      "$a < -2$",
      "$-2 < a < 4$",
      "$4 < a < 5$",
      "$a > 9$",
      "$5 < a < 9$"
    ],
    "answer": "④",
    "solution": "로그가 정의되려면 밑 조건과 진수 조건을 모두 만족시켜야 한다.\n(i) 밑 조건: $a - 4 > 0$이고 $a - 4 \\neq 1$이므로 $a > 4$, $a \\neq 5$\n(ii) 진수 조건: $a^2 - 7a - 18 > 0 \\implies (a - 9)(a + 2) > 0$이므로 $a < -2$ 또는 $a > 9$\n두 조건의 공통 범위는 $a > 9$이므로 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그의 밑 조건과 진수 조건을 연립하는 순수 수식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "일차부등식과 이차부등식의 공통 범위를 구하는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑 조건과 이차 진수 조건을 모두 연립해 공통 범위를 구해야 하는 중급 문항이다.",
    "primaryMethod": "밑 조건($a-4>0, a-4\\neq 1$)과 진수 조건($a^2-7a-18>0$)의 교집합을 구한다.",
    "decisiveStep": "$(a-9)(a+2)>0$과 $a>4, a\\neq 5$의 공통 범위로 $a>9$를 얻는 단계",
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
            "quote": "\\log_{(a - 4)}(a^2 - 7a - 18)"
          }
        ],
        "goal": [
          {
            "term": "부등식",
            "src": "stem",
            "quote": "실수 $a$의 값의 범위는?"
          }
        ],
        "method": [
          {
            "term": "밑",
            "src": "solution",
            "quote": "a > 4, a \\neq 5"
          },
          {
            "term": "진수",
            "src": "solution",
            "quote": "(a - 9)(a + 2) > 0"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-008",
    "problemTypeKey": "PT_LOG_DOMAIN_ELIGIBILITY",
    "templateKey": "TPL_LOG_REAL_DOMAIN_SPLIT",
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
    "content": "실수 $x$에 대하여 $\\dfrac{3^x - 3^{-x}}{3^x + 3^{-x}} = \\dfrac{1}{2}$일 때, $9^x - 9^{-x}$의 값은?",
    "choices": [
      "$\\dfrac{1}{3}$",
      "$\\dfrac{2}{3}$",
      "$\\dfrac{4}{3}$",
      "$\\dfrac{7}{3}$",
      "$\\dfrac{8}{3}$"
    ],
    "answer": "⑤",
    "solution": "주어진 식의 분모와 분자에 각각 $3^x$을 곱하면\n$$\\frac{3^{2x} - 1}{3^{2x} + 1} = \\frac{1}{2}$$\n양변에 $2(3^{2x} + 1)$을 곱하여 정리하면\n$$2(3^{2x} - 1) = 3^{2x} + 1 \\implies 3^{2x} = 3$$\n즉, $9^x = 3$이므로 구하는 값은\n$$9^x - 9^{-x} = 3 - \\frac{1}{3} = \\frac{8}{3}$$\n이므로 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "분모·분자에 $3^x$을 곱해 $9^x$의 값을 구하는 순수 수식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "분수식 변형으로 $3^{2x}=3$을 구한 뒤 대입하는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분수식에 $3^x$을 곱해 $9^x$을 구하고 역수 차를 계산하는 표준 중급 문항이다.",
    "primaryMethod": "분모·분자에 $3^x$을 곱해 $9^x = 3$을 구한 뒤 $9^x - 9^{-x}$에 대입한다.",
    "decisiveStep": "$\\frac{3^{2x}-1}{3^{2x}+1} = \\frac{1}{2}$에서 $9^x = 3$을 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수의 확장",
      "l4": "a^x + a^-x 꼴의 식의 값"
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
            "quote": "\\dfrac{3^x - 3^{-x}}{3^x + 3^{-x}} = \\dfrac{1}{2}"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "9^x - 9^{-x}의 값은?"
          }
        ],
        "method": [
          {
            "term": "지수법칙",
            "src": "solution",
            "quote": "3^{2x} = 3"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-006",
    "problemTypeKey": "PT_EXPONENT_LAW_APPLICATION",
    "templateKey": "TPL_EXPONENT_LAW_RECIPROCAL_POWER",
    "standardUnit": "지수의 뜻과 성질",
    "standardUnitOrder": 1,
    "subUnit": "지수의 뜻과 성질"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "questionType": "객관식",
    "score": 3.4,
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
    "content": "다음 중 함수 $y = \\log_{\\frac{1}{5}}(x + 4) + 3$에 대한 설명으로 옳은 것은?",
    "choices": [
      "정의역은 $\\{x \\mid x < -4\\}$이다.",
      "치역은 $\\{y \\mid y > 3\\}$이다.",
      "그래프는 점 $(-4,\\ 3)$을 지난다.",
      "그래프의 점근선은 직선 $x = -4$이다.",
      "$x$의 값이 증가하면 $y$의 값도 증가한다."
    ],
    "answer": "④",
    "solution": "함수 $y = \\log_{\\frac{1}{5}}(x + 4) + 3$의 성질을 각 선지별로 확인하면 다음과 같다.\n- ① 진수 조건 $x + 4 > 0$에서 정의역은 $\\{x \\mid x > -4\\}$이다. (거짓)\n- ② 치역은 실수 전체의 집합이다. (거짓)\n- ③ $x = -4$는 정의역에 속하지 않는다. (거짓)\n- ④ 진수가 $0$이 되는 직선 $x = -4$가 점근선이다. (참)\n- ⑤ 밑이 $\\dfrac{1}{5}$ ($0 < \\dfrac{1}{5} < 1$)이므로 $x$의 값이 증가하면 $y$의 값은 감소한다. (거짓)\n\n\n따라서 옳은 것은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그함수의 정의역·치역·점근선·단조성을 판별하는 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "로그함수의 기본 성질로 다섯 선지의 참·거짓을 가리는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그함수의 정의역·치역·점근선·단조성을 한꺼번에 정확히 판별해야 하는 문항이다.",
    "primaryMethod": "평행이동된 로그함수 $y=\\log_{\\frac{1}{5}}(x+4)+3$의 정의역, 치역, 점근선, 감소성을 점검한다.",
    "decisiveStep": "진수 $x+4=0$에서 점근선이 $x=-4$임을 확인하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 뜻과 그래프",
      "l4": "로그함수의 성질"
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
            "quote": "y = \\log_{\\frac{1}{5}}(x + 4) + 3"
          }
        ],
        "goal": [
          {
            "term": "성질",
            "src": "stem",
            "quote": "설명으로 옳은 것은?"
          }
        ],
        "method": [
          {
            "term": "점근선",
            "src": "solution",
            "quote": "x = -4가 점근선"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-021",
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT",
    "standardUnit": "로그함수",
    "standardUnitOrder": 4,
    "subUnit": "로그함수의 그래프"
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
      "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
      "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION"
    ],
    "content": "함수 $y = \\left(\\dfrac{1}{6}\\right)^{x - 1} + k$의 그래프가 제$3$사분면을 지나지 않도록 하는 상수 $k$의 최솟값은?",
    "choices": [
      "$-6$",
      "$-3$",
      "$0$",
      "$3$",
      "$6$"
    ],
    "answer": "①",
    "solution": "함수 $y = \\left(\\dfrac{1}{6}\\right)^{x - 1} + k$는 밑이 $\\dfrac{1}{6}$ ($0 < \\dfrac{1}{6} < 1$)인 감소함수이다.\n이 그래프가 제$3$사분면을 지나지 않으려면 $x = 0$일 때의 함숫값($y$절편)이 $0$ 이상이어야 한다.\n$$y(0) = \\left(\\frac{1}{6}\\right)^{-1} + k = 6 + k \\ge 0 \\implies k \\ge -6$$\n따라서 상수 $k$의 최솟값은 $-6$이므로 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "감소하는 지수함수의 y절편 부호 조건 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$x=0$에서의 함숫값 $6+k \\ge 0$ 조건을 세우는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "감소 지수함수의 개형에서 $x=0$의 함숫값 부호가 제3사분면 통과 여부를 결정함을 파악해야 하는 문항이다.",
    "primaryMethod": "감소하는 지수함수가 제$3$사분면을 지나지 않을 조건인 $y$절편 $\\ge 0$을 적용해 $k$의 최솟값을 구한다.",
    "decisiveStep": "$x=0$에서 $6+k \\ge 0$을 세워 $k \\ge -6$을 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 그래프",
      "l4": "지수함수의 그래프가 지나는 사분면"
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
            "quote": "y = \\left(\\dfrac{1}{6}\\right)^{x - 1} + k"
          }
        ],
        "goal": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "상수 $k$의 최솟값은?"
          }
        ],
        "method": [
          {
            "term": "사분면",
            "src": "solution",
            "quote": "y(0) = 6 + k \\ge 0"
          }
        ],
        "condition": [
          {
            "term": "사분면",
            "src": "stem",
            "quote": "제3사분면을 지나지 않도록"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-013",
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT",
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
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
    "conceptClusterKey": "EXPONENTIAL_FUNCTION_APPLICATION",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
      "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION"
    ],
    "content": "아래로 볼록한 이차함수 $y=f(x)$의 그래프와 일차함수 $y=g(x)$의 그래프가 두 점에서 만난다. 두 교점의 $x$좌표가 $2$, $7$일 때, 부등식\n$$\\left(\\dfrac{1}{4}\\right)^{f(x)} > \\left(\\dfrac{1}{4}\\right)^{g(x)}$$\n를 만족시키는 모든 자연수 $x$의 값의 합은?",
    "choices": [
      "$18$",
      "$15$",
      "$14$",
      "$12$",
      "$9$"
    ],
    "answer": "①",
    "solution": "밑이 $\\dfrac{1}{4}$ ($0 < \\dfrac{1}{4} < 1$)이므로 주어진 지수부등식은 지수의 부등호 방향이 반대로 바뀐다.\n$$f(x) < g(x)$$\n주어진 조건에서 아래로 볼록한 포물선 $y = f(x)$가 직선 $y = g(x)$보다 아래쪽에 있는 구간은 두 교점의 $x$좌표 $2$와 $7$ 사이이므로\n$$2 < x < 7$$\n이를 만족시키는 자연수 $x$는 $3,\\ 4,\\ 5,\\ 6$이므로 그 합은 $3 + 4 + 5 + 6 = 18$이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "PARABOLA_LINE_INTERSECTION_X_LABELS",
      "spec": "좌표평면 위에 아래로 볼록한 포물선 y=f(x)와 우상향하는 직선 y=g(x)가 두 점 (2, y1), (7, y2)에서 만나는 그래프를 그리고, 두 교점에서 x축으로 내린 점선과 눈금 2, 7 및 곡선 라벨 y=f(x), y=g(x)를 표시한다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "부등호 방향 전환 후 그림에서 두 교점 사이 구간을 읽어 자연수를 더하는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "감소 지수부등식의 부등호 반전과 그래프 상하 관계 판독을 결합한 중급 문항이다.",
    "primaryMethod": "밑이 $\\frac{1}{4} < 1$이므로 지수부등식을 $f(x) < g(x)$로 바꾸고 그래프에서 교점 사이 구간 $(2, 7)$을 읽는다.",
    "decisiveStep": "$f(x) < g(x)$의 해 $2 < x < 7$을 그래프에서 읽어 자연수 $3, 4, 5, 6$의 합 $18$을 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수부등식",
      "l4": "지수부등식과 그래프"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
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
            "term": "합",
            "src": "stem",
            "quote": "모든 자연수 $x$의 값의 합은?"
          }
        ],
        "method": [
          {
            "term": "지수부등식",
            "src": "solution",
            "quote": "f(x) < g(x)"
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
    "id": 7,
    "sourceQid": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "questionType": "객관식",
    "score": 3.6,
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
    "content": "다음 중 옳은 것만을 있는 대로 모두 고른 것은?\n\n\n<보기>\nㄱ. $120^\\circ = \\dfrac{2}{3}\\pi$\nㄴ. $-1020^\\circ$는 제$3$사분면의 각이다.\nㄷ. $750^\\circ$와 $-330^\\circ$의 동경이 나타내는 일반각은 같다.",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄷ"
    ],
    "answer": "⑤",
    "solution": "각 보기의 참·거짓을 판별하면 다음과 같다.\n- ㄱ. $120^\\circ = 120 \\times \\dfrac{\\pi}{180} = \\dfrac{2}{3}\\pi$ (참)\n- ㄴ. $-1020^\\circ = 360^\\circ \\times (-3) + 60^\\circ$이므로 제$1$사분면의 각이다. (거짓)\n- ㄷ. $750^\\circ - (-330^\\circ) = 1080^\\circ = 360^\\circ \\times 3$이므로 두 동경이 나타내는 일반각은 같다. (참)\n\n\n따라서 옳은 것은 ㄱ, ㄷ이므로 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "호도법 환산, 사분면 판별, 동경의 일치 여부를 묻는 순수 수식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "세 명제를 일반각과 호도법 변환으로 각각 검증하는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "호도법, 음의 일반각 사분면, 두 동경의 일치 조건을 함께 확인해야 하는 문항이다.",
    "primaryMethod": "호도법 환산과 $360^\\circ \\times n + \\alpha$ 표현을 이용해 세 보기의 참·거짓을 판별한다.",
    "decisiveStep": "$-1020^\\circ = 360^\\circ(-3) + 60^\\circ$가 제$1$사분면의 각임을 확인해 ㄴ을 거짓으로 가려내는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "일반각과 호도법",
      "l4": "일반각과 호도법의 성질"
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
            "quote": "120^\\circ = \\dfrac{2}{3}\\pi"
          },
          {
            "term": "사분면",
            "src": "stem",
            "quote": "-1020^\\circ"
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
            "term": "사분면",
            "src": "solution",
            "quote": "360^\\circ \\times (-3) + 60^\\circ"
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
    "standardUnitKey": "H15-M1-07",
    "subUnitKey": "H15-M1-07-TRIGONOMETRIC_EQUATION",
    "conceptClusterKey": "H15-M1-07-TRIGONOMETRIC_EQUATION",
    "category": "삼각함수의 그래프",
    "tags": [
      "H15-M1-07",
      "H15-M1-07-TRIGONOMETRIC_EQUATION",
      "H15-M1-07-TRIGONOMETRIC_EQUATION"
    ],
    "content": "$0 \\le x < 2\\pi$일 때, 방정식 $\\sqrt{3}\\sin x + 3\\cos x = 0$의 모든 근의 합은?",
    "choices": [
      "$\\dfrac{7}{3}\\pi$",
      "$\\dfrac{8}{3}\\pi$",
      "$3\\pi$",
      "$\\dfrac{10}{3}\\pi$",
      "$\\dfrac{11}{3}\\pi$"
    ],
    "answer": "①",
    "solution": "$\\cos x = 0$이면 $\\sin x = \\pm 1$이므로 주어진 방정식을 만족시키지 않는다. 따라서 $\\cos x \\neq 0$이고 양변을 $\\cos x$로 나누면\n$$\\sqrt{3}\\tan x + 3 = 0 \\implies \\tan x = -\\sqrt{3}$$\n$0 \\le x < 2\\pi$에서 $\\tan x = -\\sqrt{3}$의 해는\n$$x = \\frac{2}{3}\\pi,\\quad x = \\frac{5}{3}\\pi$$\n따라서 모든 근의 합은 $\\dfrac{2}{3}\\pi + \\dfrac{5}{3}\\pi = \\dfrac{7}{3}\\pi$이므로 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "일차 동차 삼각방정식을 탄젠트 방정식으로 고쳐 푸는 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$\\cos x$로 나누어 $\\tan x = -\\sqrt{3}$의 두 해를 합산하는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\sin x$와 $\\cos x$의 일차 결합을 $\\tan x$로 바꾸어 특수각을 찾는 중급 문항이다.",
    "primaryMethod": "양변을 $\\cos x$로 나누어 $\\tan x = -\\sqrt{3}$을 얻고 $[0, 2\\pi)$의 두 근을 합한다.",
    "decisiveStep": "$\\tan x = -\\sqrt{3}$의 해 $\\frac{2}{3}\\pi$와 $\\frac{5}{3}\\pi$를 구해 더하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "삼각방정식",
      "l4": "일차식의 꼴의 삼각방정식"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "계산형",
      "slots": {
        "given": [
          {
            "term": "삼각방정식",
            "src": "stem",
            "quote": "\\sqrt{3}\\sin x + 3\\cos x = 0"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "모든 근의 합은?"
          }
        ],
        "method": [
          {
            "term": "삼각방정식",
            "src": "solution",
            "quote": "\\tan x = -\\sqrt{3}"
          }
        ],
        "condition": [
          {
            "term": "방정식",
            "src": "stem",
            "quote": "0 \\le x < 2\\pi"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-035",
    "problemTypeKey": "PT_TRIGONOMETRIC_EQUATION",
    "templateKey": "TPL_TRIGONOMETRIC_EQUATION_BASIC_ROOTS",
    "standardUnit": "삼각방정식과 삼각부등식",
    "standardUnitOrder": 7,
    "subUnit": "삼각방정식"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "questionType": "객관식",
    "score": 3.7,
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
    "content": "$0 \\le x < \\pi$일 때, 부등식 $-\\dfrac{\\sqrt{2}}{2} \\le \\cos x < \\dfrac{\\sqrt{3}}{2}$의 해는?",
    "choices": [
      "$\\dfrac{\\pi}{6} \\le x < \\dfrac{2}{3}\\pi$",
      "$\\dfrac{\\pi}{6} < x \\le \\dfrac{3}{4}\\pi$",
      "$\\dfrac{\\pi}{4} < x \\le \\dfrac{5}{6}\\pi$",
      "$\\dfrac{\\pi}{3} < x \\le \\dfrac{3}{4}\\pi$",
      "$\\dfrac{\\pi}{6} \\le x < \\dfrac{3}{4}\\pi$"
    ],
    "answer": "②",
    "solution": "$0 \\le x < \\pi$에서 $y = \\cos x$는 감소함수이며\n$$\\cos\\frac{\\pi}{6} = \\frac{\\sqrt{3}}{2}, \\quad \\cos\\frac{3}{4}\\pi = -\\frac{\\sqrt{2}}{2}$$\n이므로 부등식 $-\\dfrac{\\sqrt{2}}{2} \\le \\cos x < \\dfrac{\\sqrt{3}}{2}$의 해는\n$$\\frac{\\pi}{6} < x \\le \\frac{3}{4}\\pi$$\n따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "단일 코사인 삼각부등식의 경계 등호를 판별하는 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$[0, \\pi)$에서 코사인함수의 감소성으로 양 끝 부등호 방향을 정하는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "코사인함수의 감소성 때문에 양 끝 등호 유무가 뒤바뀌는 점을 주의해야 하는 문항이다.",
    "primaryMethod": "$[0, \\pi)$에서 $\\cos x$가 감소함을 이용해 양 끝 경계각 $\\frac{\\pi}{6}, \\frac{3}{4}\\pi$와 등호 포함 여부를 결정한다.",
    "decisiveStep": "감소 구간이므로 부등호 방향이 반전되어 $\\frac{\\pi}{6} < x \\le \\frac{3}{4}\\pi$를 얻는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "삼각부등식",
      "l4": "일차식의 꼴의 삼각부등식"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "계산형",
      "slots": {
        "given": [
          {
            "term": "삼각부등식",
            "src": "stem",
            "quote": "-\\dfrac{\\sqrt{2}}{2} \\le \\cos x < \\dfrac{\\sqrt{3}}{2}"
          }
        ],
        "goal": [
          {
            "term": "부등식",
            "src": "stem",
            "quote": "해는?"
          }
        ],
        "method": [
          {
            "term": "삼각부등식",
            "src": "solution",
            "quote": "\\cos\\frac{\\pi}{6} = \\frac{\\sqrt{3}}{2}, \\cos\\frac{3}{4}\\pi = -\\frac{\\sqrt{2}}{2}"
          }
        ],
        "condition": [
          {
            "term": "부등식",
            "src": "stem",
            "quote": "0 \\le x < \\pi"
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
    "id": 10,
    "sourceQid": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "questionType": "객관식",
    "score": 3.8,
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
    "content": "$x,\\ y$가 양수이고, $a$가 $1$이 아닌 양수일 때, 다음 <보기>에서 옳은 것만을 있는 대로 모두 고른 것은?\n\n\n<보기>\nㄱ. $\\log_a x + \\log_a y = \\log_a(x + y)$\nㄴ. $\\log_a x^n = n\\log_a x$ (단, $n$은 실수이다.)\nㄷ. $\\dfrac{\\log_a x}{\\log_a y} = \\log_y x$ (단, $y \\neq 1$인 양수이다.)\nㄹ. $\\log_a \\dfrac{x}{y} = \\dfrac{\\log_a x}{\\log_a y}$ (단, $y \\neq 1$인 양수이다.)",
    "choices": [
      "ㄴ",
      "ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ, ㄹ"
    ],
    "answer": "③",
    "solution": "로그의 기본 성질을 각 보기별로 확인하면 다음과 같다.\n- ㄱ. $\\log_a x + \\log_a y = \\log_a(xy)$이므로 거짓이다.\n- ㄴ. $x > 0$이고 $n$이 실수일 때 $\\log_a x^n = n\\log_a x$가 성립한다. (참)\n- ㄷ. 밑 변환 공식에 의하여 $\\dfrac{\\log_a x}{\\log_a y} = \\log_y x$가 성립한다. (참)\n- ㄹ. $\\log_a \\dfrac{x}{y} = \\log_a x - \\log_a y$이므로 거짓이다.\n\n\n따라서 옳은 것은 ㄴ, ㄷ이므로 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그의 성질 참·거짓을 판별하는 개념 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "로그 연산 법칙과 밑 변환 공식을 대조하는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그 연산에서 자주 틀리는 공식 변형 4가지를 정확히 구분해야 하는 중급 문항이다.",
    "primaryMethod": "로그의 합·차·거듭제곱 성질과 밑 변환 공식을 정확히 대조해 참인 명제를 가려낸다.",
    "decisiveStep": "ㄴ(거듭제곱 성질)과 ㄷ(밑 변환 공식)이 참이고 ㄱ·ㄹ의 흔한 오개념이 거짓임을 판별하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "로그의 성질의 진위 판별"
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
            "quote": "\\log_a x^n = n\\log_a x"
          },
          {
            "term": "밑",
            "src": "stem",
            "quote": "\\dfrac{\\log_a x}{\\log_a y} = \\log_y x"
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
            "term": "로그",
            "src": "solution",
            "quote": "밑 변환 공식"
          }
        ],
        "condition": [
          {
            "term": "밑",
            "src": "stem",
            "quote": "a가 1이 아닌 양수"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-009",
    "problemTypeKey": "PT_LOG_DEFINITION_CONDITION",
    "templateKey": "TPL_LOG_PROPERTY_JUDGMENT",
    "standardUnit": "로그의 뜻과 성질",
    "standardUnitOrder": 2,
    "subUnit": "로그의 뜻과 성질"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "questionType": "객관식",
    "score": 3.8,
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
    "content": "이차방정식 $x^2 - 4x - 7 = 0$의 두 근을 $\\alpha,\\ \\beta$라 할 때,\n$$2^{\\frac{1}{\\alpha^2 - 7}} \\times 2^{\\frac{1}{\\beta^2 - 7}}$$\n의 값은?",
    "choices": [
      "$\\dfrac{1}{\\sqrt[7]{2}}$",
      "$\\dfrac{1}{\\sqrt[7]{2^3}}$",
      "$\\dfrac{1}{\\sqrt[4]{2}}$",
      "$\\dfrac{2}{\\sqrt[7]{2}}$",
      "$\\dfrac{4}{\\sqrt[7]{2}}$"
    ],
    "answer": "①",
    "solution": "$\\alpha,\\ \\beta$가 이차방정식 $x^2 - 4x - 7 = 0$의 두 근이므로\n$$\\alpha^2 - 7 = 4\\alpha, \\quad \\beta^2 - 7 = 4\\beta$$\n이고, 근과 계수의 관계에 의하여 $\\alpha + \\beta = 4$, $\\alpha\\beta = -7$이다.\n따라서 지수의 합을 구하면\n$$\\begin{aligned}\n\\frac{1}{\\alpha^2 - 7} + \\frac{1}{\\beta^2 - 7} &= \\frac{1}{4\\alpha} + \\frac{1}{4\\beta} \\\\\n&= \\frac{\\alpha + \\beta}{4\\alpha\\beta} = \\frac{4}{4 \\times (-7)} = -\\frac{1}{7}\n\\end{aligned}$$\n이므로 구하는 값은 $2^{-\\frac{1}{7}} = \\dfrac{1}{\\sqrt[7]{2}}$이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식의 차수 낮춤과 지수법칙을 결합한 수식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "근을 방정식에 대입해 분모를 일차식으로 낮춘 뒤 통분하는 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식의 근을 대입해 이차식을 일차식으로 치환한 뒤 근과 계수의 관계를 적용해야 하는 문항이다.",
    "primaryMethod": "$\\alpha^2 - 7 = 4\\alpha$로 차수를 낮춘 뒤 지수법칙과 근과 계수의 관계로 지수의 합을 구한다.",
    "decisiveStep": "$\\frac{1}{\\alpha^2-7} + \\frac{1}{\\beta^2-7} = \\frac{\\alpha+\\beta}{4\\alpha\\beta} = -\\frac{1}{7}$을 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수의 확장",
      "l4": "지수법칙과 이차방정식의 근"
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
            "quote": "x^2 - 4x - 7 = 0의 두 근을 \\alpha, \\beta"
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
            "quote": "\\frac{\\alpha + \\beta}{4\\alpha\\beta} = -\\frac{1}{7}"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-005",
    "problemTypeKey": "PT_EXPONENT_CALCULATION",
    "templateKey": "TPL_QUADRATIC_ROOTS_EXPONENT_EVALUATION",
    "standardUnit": "지수의 뜻과 성질",
    "standardUnitOrder": 1,
    "subUnit": "지수의 뜻과 성질"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "questionType": "객관식",
    "score": 3.9,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-02",
    "subUnitKey": "H15-M1-02-EXPONENT_LOG_APPLICATION",
    "conceptClusterKey": "H15_M1_02_EXPONENT_LOG_APPLICATION",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-EXPONENT_LOG_APPLICATION",
      "H15-M1-02-EXPONENT_LOG_APPLICATION"
    ],
    "content": "어느 도시의 미세 먼지 농도는 매년 $6\\%$씩 증가한다고 한다. 이와 같은 비율로 미세 먼지 농도가 계속 증가한다고 할 때, 미세 먼지 농도가 현재의 $3$배 이상이 되는 것은 최소 몇 년 후인가? (단, $\\log 3 = 0.4771$, $\\log 1.06 = 0.0253$으로 계산한다.)",
    "choices": [
      "$17$",
      "$18$",
      "$19$",
      "$20$",
      "$21$"
    ],
    "answer": "③",
    "solution": "현재 미세 먼지 농도를 $A$라 하면 $n$년 후의 농도는 $A(1.06)^n$이다.\n조건에서 $A(1.06)^n \\ge 3A$, 즉 $(1.06)^n \\ge 3$이어야 하므로 양변에 상용로그를 취하면\n$$\\begin{aligned}\nn\\log 1.06 &\\ge \\log 3 \\\\\n0.0253n &\\ge 0.4771 \\\\\nn &\\ge \\frac{4771}{253} = 18.85\\cdots\n\\end{aligned}$$\n따라서 자연수 $n$의 최솟값은 $19$이므로 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "상용로그를 이용한 실생활 증가율 부등식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "지수부등식 양변에 상용로그를 취해 나눗셈으로 최소 자연수를 구하는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "증가율 식을 세우고 상용로그 값을 대입해 소수 나눗셈을 정확히 처리해야 하는 중급 문항이다.",
    "primaryMethod": "$(1.06)^n \\ge 3$의 양변에 상용로그를 취해 $n \\ge \\frac{0.4771}{0.0253}$에서 최소 자연수를 구한다.",
    "decisiveStep": "$0.0253n \\ge 0.4771$을 계산해 $n \\ge 18.85\\cdots$로부터 $19$를 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "상용로그",
      "l4": "상용로그의 실생활 활용"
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
            "quote": "\\log 3 = 0.4771, \\log 1.06 = 0.0253"
          }
        ],
        "goal": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "최소 몇 년 후인가?"
          }
        ],
        "method": [
          {
            "term": "지수부등식",
            "src": "solution",
            "quote": "(1.06)^n \\ge 3"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-011",
    "problemTypeKey": "PT_LOG_APPLICATION",
    "templateKey": "TPL_LOG_EXPONENTIAL_GROWTH_MODEL",
    "standardUnit": "로그의 뜻과 성질",
    "standardUnitOrder": 2,
    "subUnit": "지수와 로그의 활용"
  },
  {
    "id": 13,
    "sourceQid": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "questionType": "객관식",
    "score": 3.9,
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
    "content": "$x$에 대한 방정식 $4^x - k \\times 2^{x + 1} + 36 = 0$이 오직 하나의 실근 $\\alpha$를 가질 때, $k + 2^\\alpha$의 값은? (단, $k$는 상수이다.)",
    "choices": [
      "$6$",
      "$8$",
      "$10$",
      "$12$",
      "$14$"
    ],
    "answer": "④",
    "solution": "$2^x = t$ ($t > 0$)로 치환하면 주어진 방정식은\n$$t^2 - 2kt + 36 = 0$$\n이다. 원래의 방정식이 오직 하나의 실근 $\\alpha$를 가지려면 $t$에 대한 이차방정식이 오직 하나의 양의 실근을 가져야 한다.\n두 근의 곱이 $36 > 0$이므로 두 실근을 가지면 부호가 같다. 따라서 오직 하나의 양의 실근을 가지려면 판별식 $D = 0$이고 그 중근이 양수여야 한다.\n$$\\frac{D}{4} = k^2 - 36 = 0 \\implies k = 6 \\quad (\\text{중근 } t = k > 0)$$\n이때 $2^\\alpha = t = 6$이므로 구하는 값은\n$$k + 2^\\alpha = 6 + 6 = 12$$\n이므로 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "치환한 이차방정식의 양의 실근 개수 조건을 판별하는 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 $D=0$과 양근 조건 $k>0$을 함께 확인하는 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "치환 후 $t>0$ 조건과 두 근의 곱 부호를 따져 유일근 조건을 판별식 $D=0$으로 연결해야 하는 문항이다.",
    "primaryMethod": "$t = 2^x > 0$으로 치환해 두 근의 곱이 양수임을 확인하고 판별식 $D=0$과 $k>0$으로 $k$와 $2^\\alpha$를 구한다.",
    "decisiveStep": "$k^2 - 36 = 0$에서 양의 중근 조건으로 $k = 6$과 $2^\\alpha = 6$을 결정하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수방정식",
      "l4": "지수방정식의 실근의 조건"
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
            "quote": "4^x - k \\times 2^{x + 1} + 36 = 0"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "k + 2^\\alpha의 값은?"
          }
        ],
        "method": [
          {
            "term": "이차방정식",
            "src": "solution",
            "quote": "t^2 - 2kt + 36 = 0"
          }
        ],
        "condition": [
          {
            "term": "방정식",
            "src": "stem",
            "quote": "오직 하나의 실근 \\alpha"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-016",
    "problemTypeKey": "PT_EXPONENTIAL_EQUATION",
    "templateKey": "TPL_EXPONENTIAL_EQUATION_QUADRATIC_FORM_ROOTS",
    "standardUnit": "지수함수",
    "standardUnitOrder": 3,
    "subUnit": "지수함수의 활용"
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
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "LOGARITHMIC_FUNCTION_APPLICATION",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
      "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION"
    ],
    "content": "$5$보다 큰 실수 $a$에 대하여 $a < x < a^2$일 때, $\\log_a x$, $(\\log_a x)^2$, $x$, $\\log_a(\\log_a x)$의 대소를 옳게 비교한 것은?",
    "choices": [
      "$\\log_a x < (\\log_a x)^2 < x < \\log_a(\\log_a x)$",
      "$\\log_a(\\log_a x) < \\log_a x < (\\log_a x)^2 < x$",
      "$\\log_a x < x < (\\log_a x)^2 < \\log_a(\\log_a x)$",
      "$x < \\log_a(\\log_a x) < \\log_a x < (\\log_a x)^2$",
      "$\\log_a(\\log_a x) < x < \\log_a x < (\\log_a x)^2$"
    ],
    "answer": "②",
    "solution": "$a > 5 > 1$이고 $a < x < a^2$이므로 각 항에 밑이 $a$인 로그를 취하면\n$$1 < \\log_a x < 2$$\n$t = \\log_a x$라 하면 $1 < t < 2$이다.\n- $\\log_a t$: $1 < t < 2 < a$이므로 $0 = \\log_a 1 < \\log_a t < \\log_a a = 1$\n- $t$: $1 < t < 2$\n- $t^2$: $1 < t < 2$이므로 $t < t^2 < 4$\n- $x$: $x > a > 5$이므로 $4 < 5 < a < x$\n\n\n따라서 네 수의 대소 관계는\n$$\\log_a(\\log_a x) < \\log_a x < (\\log_a x)^2 < x$$\n이므로 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그의 단조성과 부등식 범위를 이용한 대소 비교 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$t=\\log_a x \\in (1, 2)$로 치환하여 각 식의 구간 경계를 비교하는 풀이이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "문자로 주어진 범위 $a < x < a^2$와 $a > 5$를 이용해 네 식의 부등호 순서를 논리적으로 분리해야 하는 고난도 문항이다.",
    "primaryMethod": "$t = \\log_a x$의 범위 $1 < t < 2$와 $a > 5$ 조건을 이용해 네 식이 속한 수직선 구간을 분리한다.",
    "decisiveStep": "$0 < \\log_a t < 1 < t < t^2 < 4 < a < x$로 구간 경계를 분리하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 성질",
      "l4": "로그를 포함한 식의 대소 비교"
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
            "quote": "\\log_a x, (\\log_a x)^2, x, \\log_a(\\log_a x)"
          }
        ],
        "goal": [
          {
            "term": "부등식",
            "src": "stem",
            "quote": "대소를 옳게 비교한 것은?"
          }
        ],
        "method": [
          {
            "term": "로그함수",
            "src": "solution",
            "quote": "1 < \\log_a x < 2"
          }
        ],
        "condition": [
          {
            "term": "부등식",
            "src": "stem",
            "quote": "a < x < a^2"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-021",
    "problemTypeKey": "PT_LOG_FUNCTION_INEQUALITY",
    "templateKey": "TPL_LOG_VALUE_ORDER_COMPARISON",
    "standardUnit": "로그함수",
    "standardUnitOrder": 4,
    "subUnit": "로그함수의 활용"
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
    "standardUnitKey": "H15-M1-06",
    "subUnitKey": "H15-M1-06-TRIGONOMETRIC_GRAPH",
    "conceptClusterKey": "H15-M1-06-TRIGONOMETRIC_GRAPH",
    "category": "삼각함수의 그래프",
    "tags": [
      "H15-M1-06",
      "H15-M1-06-TRIGONOMETRIC_GRAPH",
      "H15-M1-06-TRIGONOMETRIC_GRAPH"
    ],
    "content": "함수 $y = \\dfrac{1}{5}\\sin\\left(6x + \\dfrac{\\pi}{3}\\right) - 1$의 최댓값을 $a$, 주기를 $b\\pi$라 할 때, $a + b$의 값은? (단, $a,\\ b$는 상수이다.)",
    "choices": [
      "$-\\dfrac{11}{15}$",
      "$-\\dfrac{3}{5}$",
      "$-\\dfrac{7}{15}$",
      "$-\\dfrac{1}{3}$",
      "$-\\dfrac{1}{5}$"
    ],
    "answer": "③",
    "solution": "$-1 \\le \\sin\\left(6x + \\dfrac{\\pi}{3}\\right) \\le 1$이므로 최댓값은\n$$a = \\frac{1}{5} \\cdot 1 - 1 = -\\frac{4}{5}$$\n주기는 $\\dfrac{2\\pi}{6} = \\dfrac{1}{3}\\pi$이므로 $b = \\dfrac{1}{3}$이다.\n따라서 구하는 값은\n$$a + b = -\\frac{4}{5} + \\frac{1}{3} = -\\frac{7}{15}$$\n이므로 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "사인함수의 최댓값과 주기 공식만 적용하는 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "진폭·평행이동과 주기 공식 $\\frac{2\\pi}{|k|}$를 바로 계산하는 수식 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "식에서 최댓값과 주기를 바로 읽어 통분하는 기초 문항이다.",
    "primaryMethod": "사인함수의 치역과 주기 공식을 이용해 최댓값 $a=-\\frac{4}{5}$와 주기 계수 $b=\\frac{1}{3}$을 구해 더한다.",
    "decisiveStep": "$a = \\frac{1}{5} - 1 = -\\frac{4}{5}$, $b = \\frac{2}{6} = \\frac{1}{3}$을 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "삼각함수의 그래프",
      "l4": "삼각함수의 최댓값·최솟값과 주기"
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
            "quote": "y = \\dfrac{1}{5}\\sin\\left(6x + \\dfrac{\\pi}{3}\\right) - 1"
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
            "quote": "a = \\frac{1}{5} - 1"
          },
          {
            "term": "주기",
            "src": "solution",
            "quote": "\\frac{2\\pi}{6} = \\frac{1}{3}\\pi"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-039",
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT",
    "standardUnit": "삼각함수의 그래프",
    "standardUnitOrder": 6,
    "subUnit": "삼각함수의 그래프"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "questionType": "객관식",
    "score": 4.1,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-07",
    "subUnitKey": "H15-M1-07-TRIGONOMETRIC_EQUATION",
    "conceptClusterKey": "H15-M1-07-TRIGONOMETRIC_EQUATION",
    "category": "삼각함수의 그래프",
    "tags": [
      "H15-M1-07",
      "H15-M1-07-TRIGONOMETRIC_EQUATION",
      "H15-M1-07-TRIGONOMETRIC_EQUATION"
    ],
    "content": "$0 \\le x < \\pi$일 때, 방정식 $\\sin\\left(2x + \\dfrac{\\pi}{6}\\right) = -\\dfrac{\\sqrt{3}}{2}$의 모든 근의 합은?",
    "choices": [
      "$\\pi$",
      "$\\dfrac{7}{6}\\pi$",
      "$\\dfrac{4}{3}\\pi$",
      "$\\dfrac{3}{2}\\pi$",
      "$\\dfrac{5}{3}\\pi$"
    ],
    "answer": "③",
    "solution": "$t = 2x + \\dfrac{\\pi}{6}$로 놓으면 $0 \\le x < \\pi$에서 $\\dfrac{\\pi}{6} \\le t < \\dfrac{13}{6}\\pi$이다.\n이 범위에서 $\\sin t = -\\dfrac{\\sqrt{3}}{2}$의 해는\n$$t = \\frac{4}{3}\\pi \\quad \\text{또는} \\quad t = \\frac{5}{3}\\pi$$\n각각 $x$를 구하면\n- $2x + \\dfrac{\\pi}{6} = \\dfrac{4}{3}\\pi \\implies 2x = \\dfrac{7}{6}\\pi \\implies x = \\dfrac{7}{12}\\pi$\n- $2x + \\dfrac{\\pi}{6} = \\dfrac{5}{3}\\pi \\implies 2x = \\dfrac{3}{2}\\pi \\implies x = \\dfrac{3}{4}\\pi$\n\n\n따라서 모든 근의 합은 $\\dfrac{7}{12}\\pi + \\dfrac{3}{4}\\pi = \\dfrac{16}{12}\\pi = \\dfrac{4}{3}\\pi$이므로 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "치환을 이용한 사인 삼각방정식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "치환 구간 $[\\frac{\\pi}{6}, \\frac{13}{6}\\pi)$에서 특수각 해를 구해 환원하는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동·배각이 포함된 치환 구간에서 모든 특수각 해를 찾아 합산해야 하는 중급 문항이다.",
    "primaryMethod": "$t = 2x + \\frac{\\pi}{6}$로 치환한 범위에서 $\\sin t = -\\frac{\\sqrt{3}}{2}$의 두 해를 구해 $x$로 되돌려 합한다.",
    "decisiveStep": "$t = \\frac{4}{3}\\pi, \\frac{5}{3}\\pi$에서 $x = \\frac{7}{12}\\pi, \\frac{3}{4}\\pi$를 구해 더하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "삼각방정식",
      "l4": "일차식의 꼴의 삼각방정식"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "계산형",
      "slots": {
        "given": [
          {
            "term": "삼각방정식",
            "src": "stem",
            "quote": "\\sin\\left(2x + \\dfrac{\\pi}{6}\\right) = -\\dfrac{\\sqrt{3}}{2}"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "모든 근의 합은?"
          }
        ],
        "method": [
          {
            "term": "삼각방정식",
            "src": "solution",
            "quote": "t = \\frac{4}{3}\\pi, \\frac{5}{3}\\pi"
          }
        ],
        "condition": [
          {
            "term": "방정식",
            "src": "stem",
            "quote": "0 \\le x < \\pi"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-035",
    "problemTypeKey": "PT_TRIGONOMETRIC_EQUATION",
    "templateKey": "TPL_TRIGONOMETRIC_EQUATION_BASIC_ROOTS",
    "standardUnit": "삼각방정식과 삼각부등식",
    "standardUnitOrder": 7,
    "subUnit": "삼각방정식"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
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
    "conceptClusterKey": "EXPONENTIAL_FUNCTION_APPLICATION",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
      "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION"
    ],
    "content": "반감기가 $400$년인 방사능 물질의 처음의 양을 $m_0$이라 할 때, $t$년 후 이 방사능 물질의 양 $m(t)$는\n$$m(t) = m_0 \\times \\left(\\dfrac{1}{2}\\right)^{\\frac{t}{400}}$$\n인 관계가 성립한다. 현재 양이 $m$일 때, 이 물질의 양이 $\\dfrac{m}{32}$이 되는 것은 지금으로부터 약 몇 년 후인가?",
    "choices": [
      "$1600$년 후",
      "$2000$년 후",
      "$2400$년 후",
      "$2800$년 후",
      "$3200$년 후"
    ],
    "answer": "②",
    "solution": "현재 양을 $m$이라 하면 $t$년 후의 양은 $m \\times \\left(\\dfrac{1}{2}\\right)^{\\frac{t}{400}}$이므로\n$$m \\times \\left(\\frac{1}{2}\\right)^{\\frac{t}{400}} = \\frac{m}{32} = m \\times \\left(\\frac{1}{2}\\right)^5$$\n지수를 비교하면 $\\dfrac{t}{400} = 5$, 즉 $t = 2000$이다.\n따라서 $2000$년 후이므로 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "주어진 반감기 지수 모델에 값을 대입해 푸는 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "밑을 $\\frac{1}{2}$로 맞추어 지수 비교로 $t$를 구하는 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "식과 변수가 모두 주어져 지수 비교 한 번으로 해결되는 기초 활용 문항이다.",
    "primaryMethod": "주어진 반감기 관계식에서 $\\left(\\frac{1}{2}\\right)^{\\frac{t}{400}} = \\left(\\frac{1}{2}\\right)^5$을 세워 $t$를 구한다.",
    "decisiveStep": "$\\frac{1}{32} = (\\frac{1}{2})^5$으로 바꾸어 $\\frac{t}{400} = 5$를 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 활용",
      "l4": "반감기 지수방정식"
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
            "quote": "m(t) = m_0 \\times \\left(\\dfrac{1}{2}\\right)^{\\frac{t}{400}}"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "약 몇 년 후인가?"
          }
        ],
        "method": [
          {
            "term": "지수방정식",
            "src": "solution",
            "quote": "\\frac{t}{400} = 5"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-015",
    "problemTypeKey": "PT_EXPONENTIAL_DECAY",
    "templateKey": "TPL_EXPONENTIAL_DECAY_HALF_LIFE",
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
    "score": 4.2,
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
    "content": "정의역이 $\\{x \\mid 1 \\le x < 1000\\}$이고, 함숫값이 $\\log x$의 소수 부분인 함수를 $f(x)$라 하자. 함수 $y = f(x)$의 그래프와 직선 $y = 1 - \\dfrac{x}{n}$이 서로 다른 두 점에서 만나도록 하는 자연수 $n$의 개수는?",
    "choices": [
      "$70$",
      "$75$",
      "$80$",
      "$85$",
      "$90$"
    ],
    "answer": "⑤",
    "solution": "$1 \\le x < 1000$에서 $f(x)$는 다음과 같이 $3$개의 구간으로 나뉜다.\n- $1 \\le x < 10$: $f(x) = \\log x$ ($0 \\le f(x) < 1$)\n- $10 \\le x < 100$: $f(x) = \\log x - 1$ ($0 \\le f(x) < 1$)\n- $100 \\le x < 1000$: $f(x) = \\log x - 2$ ($0 \\le f(x) < 1$)\n\n\n직선 $y = 1 - \\dfrac{x}{n}$은 점 $(0,\\ 1)$을 지나고 기울기가 $-\\dfrac{1}{n} < 0$이며 $x$절편이 $n$이다.\n- $n = 1$이면 $x \\ge 1$에서 $y \\le 0$이므로 $x=1$에서만 만난다(교점 $1$개).\n- $n \\ge 2$이면 $x = 1$에서 $y = 1 - \\dfrac{1}{n} > 0$이므로 $[1,\\ 10)$에서 반드시 $1$개의 교점을 갖는다.\n- $[10,\\ 100)$에서 만나려면 $x = 10$에서의 직선의 $y$좌표가 $0$ 이상이어야 하므로 $1 - \\dfrac{10}{n} \\ge 0 \\iff n \\ge 10$이다. ($n=10$일 때 $(10,\\ 0)$에서 만남)\n- $[100,\\ 1000)$에서 만나지 않으려면 $x = 100$에서의 직선의 $y$좌표가 $0$ 미만이어야 하므로 $1 - \\dfrac{100}{n} < 0 \\iff n < 100$이다.\n\n\n따라서 교점이 서로 다른 두 개가 되는 자연수 $n$의 범위는 $10 \\le n \\le 99$이므로 개수는 $99 - 10 + 1 = 90$이다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "상용로그 소수 부분 함수와 직선의 교점 개수 조건 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "MANTISSA_LOG_BRANCHES_SECANT_LINE",
      "spec": "해설용으로 [1, 1000) 구간에 3개의 로그 소수 부분 곡선([1,10), [10,100), [100,1000))을 그리고, (0,1)을 지나는 직선 y = 1 - x/n이 x=10과 x=100 사이에서 x축과 만나는 경계 직선 2개를 점선으로 표시한다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "불연속 경계 $x=10, 100$에서의 등호 포함 여부를 정확히 판별해 자연수 개수를 세어야 하는 고난도 문항이다.",
    "primaryMethod": "소수 부분 함수 $f(x)$의 $3$개 가지에서 직선 $y=1-\\frac{x}{n}$의 $x$절편 $n$이 $10 \\le n < 100$에 놓일 조건을 구한다.",
    "decisiveStep": "$1 - \\frac{10}{n} \\ge 0$과 $1 - \\frac{100}{n} < 0$을 연립해 $10 \\le n \\le 99$($90$개)를 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 그래프",
      "l4": "상용로그의 소수 부분 그래프와 직선의 교점"
    },
    "crossConceptKeys": [
      "CC_LOG_DECIMAL_PART"
    ],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "format": "계산형",
      "slots": {
        "given": [
          {
            "term": "로그함수",
            "src": "stem",
            "quote": "함숫값이 \\log x의 소수 부분인 함수 f(x)"
          },
          {
            "term": "일차함수",
            "src": "stem",
            "quote": "y = 1 - \\dfrac{x}{n}"
          }
        ],
        "goal": [
          {
            "term": "개수",
            "src": "stem",
            "quote": "자연수 $n$의 개수는?"
          }
        ],
        "method": [
          {
            "term": "교점",
            "src": "solution",
            "quote": "10 \\le n \\le 99"
          }
        ],
        "condition": [
          {
            "term": "교점",
            "src": "stem",
            "quote": "서로 다른 두 점에서 만나도록"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-028",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_ABSOLUTE_PIECEWISE",
    "standardUnit": "로그함수",
    "standardUnitOrder": 4,
    "subUnit": "로그함수의 활용"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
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
    "conceptClusterKey": "EXPONENTIAL_FUNCTION_APPLICATION",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
      "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION"
    ],
    "content": "함수 $f(x)$를\n$$f(x) = \\begin{cases} \\log_2(8x - 8) & (1 < x < 3) \\\\[6pt] (\\sqrt{2})^{7 - x} & (x \\ge 3) \\end{cases}$$\n라 하자. $t \\le x \\le t + 2$에서 함수 $f(x)$의 최댓값이 $4$가 되도록 하는 모든 자연수 $t$의 개수를 $a$, $s \\le x \\le s + 1$에서 함수 $f(x)$의 최솟값이 $1$이 되도록 하는 모든 실수 $s$의 값의 합을 $b$라 할 때, $a + 4b$의 값은? (단, $t > 1$, $s > 1$이고, $a,\\ b$는 상수이다.)",
    "choices": [
      "$23$",
      "$25$",
      "$27$",
      "$29$",
      "$31$"
    ],
    "answer": "⑤",
    "solution": "$1 < x < 3$에서 $f(x) = \\log_2(8x - 8)$은 증가하고 $\\lim_{x\\to 3^-} f(x) = \\log_2 16 = 4$이며, $x \\ge 3$에서 $f(x) = (\\sqrt{2})^{7 - x}$은 감소하고 $f(3) = (\\sqrt{2})^4 = 4$이다. 따라서 $f(x)$는 $x = 3$에서 유일한 최댓값 $4$를 갖는다.\n\n\n(1) $t \\le x \\le t + 2$에서 최댓값이 $4$이려면 $t \\le 3 \\le t + 2$, 즉 $1 \\le t \\le 3$이어야 한다. $t > 1$인 자연수이므로 $t = 2,\\ 3$으로 $a = 2$이다.\n\n\n(2) $s \\le x \\le s + 1$ ($s > 1$)에서 최솟값이 $1$이 되는 경우를 나누면\n- $1 < s \\le 2$ ($s + 1 \\le 3$): 구간 내에서 $f$가 증가하므로 최솟값 $f(s) = 1 \\implies \\log_2(8s - 8) = 1 \\implies 8s - 8 = 2 \\implies s = \\dfrac{5}{4}$ (조건 만족)\n- $2 < s < 3$: 최솟값은 $f(s)$ 또는 $f(s + 1)$인데, $s > 2$이므로 $f(s) > \\log_2 8 = 3 > 1$이고 $s + 1 < 4$이므로 $f(s + 1) > (\\sqrt{2})^3 > 1$이다. 따라서 불가능하다.\n- $s \\ge 3$: 구간 내에서 $f$가 감소하므로 최솟값 $f(s + 1) = 1 \\implies (\\sqrt{2})^{7 - (s + 1)} = 1 \\implies 6 - s = 0 \\implies s = 6$ (조건 만족)\n\n\n그러므로 $b = \\dfrac{5}{4} + 6 = \\dfrac{29}{4}$이고, $a + 4b = 2 + 29 = 31$이다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "구간별 로그·지수함수의 개형과 이동 구간의 최대·최소 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$x=3$을 기준으로 증가·감소 구간을 나누어 $t$와 $s$를 구하는 풀이이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "구간별 증가·감소 함수에서 이동 구간의 위치에 따라 경우를 나누어 최솟값 $1$을 만족하는 $s$를 모두 구해야 하는 고난도 문항이다.",
    "primaryMethod": "$x=3$에서 최댓값 $4$를 갖는 산봉우리형 함수임을 파악하고, 구간 $[t, t+2]$의 $3$ 포함 조건과 $[s, s+1]$의 양 끝 최솟값 조건을 푼다.",
    "decisiveStep": "$s \\le 2$에서 $f(s)=1$($s=\\frac{5}{4}$)과 $s \\ge 3$에서 $f(s+1)=1$($s=6$)을 모두 찾는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수와 로그함수의 최대·최소",
      "l4": "구간이 움직일 때의 최대·최소"
    },
    "crossConceptKeys": [
      "CC_LOGARITHMIC_FUNCTION_GRAPH"
    ],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "format": "계산형",
      "slots": {
        "given": [
          {
            "term": "지수함수",
            "src": "stem",
            "quote": "(\\sqrt{2})^{7 - x}"
          },
          {
            "term": "로그함수",
            "src": "stem",
            "quote": "\\log_2(8x - 8)"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "a + 4b의 값은?"
          }
        ],
        "method": [
          {
            "term": "최댓값",
            "src": "solution",
            "quote": "t \\le 3 \\le t + 2"
          },
          {
            "term": "최솟값",
            "src": "solution",
            "quote": "f(s) = 1, f(s+1) = 1"
          }
        ],
        "condition": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "최댓값이 4"
          },
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "최솟값이 1"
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
    "id": 20,
    "sourceQid": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "questionType": "객관식",
    "score": 4.3,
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
    "content": "각 $\\theta$를 나타내는 동경과 각 $9\\theta$를 나타내는 동경이 $y$축에 대하여 대칭이고, 각 $\\theta$를 나타내는 동경과 각 $3\\theta$를 나타내는 동경이 $x$축에 대하여 대칭이다. 이 두 조건을 모두 만족시키는 $\\theta$의 값이 $\\dfrac{b}{a}\\pi$일 때, $a + b$의 값은? (단, $0 < \\theta < \\pi$이고, $a,\\ b$는 서로소인 자연수이다.)",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "①",
    "solution": "두 동경이 $y$축에 대하여 대칭이면 두 각의 합이 $(2m + 1)\\pi$ ($m$은 정수)이므로\n$$\\theta + 9\\theta = 10\\theta = (2m + 1)\\pi \\implies \\theta = \\frac{2m + 1}{10}\\pi$$\n$0 < \\theta < \\pi$에서 가능한 $\\theta$는 $\\dfrac{\\pi}{10},\\ \\dfrac{3}{10}\\pi,\\ \\dfrac{\\pi}{2},\\ \\dfrac{7}{10}\\pi,\\ \\dfrac{9}{10}\\pi$이다.\n한편 두 동경이 $x$축에 대하여 대칭이면 두 각의 합이 $2n\\pi$ ($n$은 정수)이므로\n$$\\theta + 3\\theta = 4\\theta = 2n\\pi \\implies \\theta = \\frac{n}{2}\\pi$$\n$0 < \\theta < \\pi$에서 가능한 $\\theta$는 $\\dfrac{\\pi}{2}$뿐이다.\n두 조건을 모두 만족시키는 값은 $\\theta = \\dfrac{1}{2}\\pi$이므로 $a = 2$, $b = 1$이고, $a + b = 3$이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 동경의 대칭 위치 관계식을 연립하는 순수 수식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$y$축 대칭과 $x$축 대칭의 일반각 관계식을 연립해 공통 $\\theta$를 찾는 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 개의 대칭 동경 조건을 일반각으로 세워 주어진 구간 내 유일 교집합을 구하는 중상급 문항이다.",
    "primaryMethod": "$y$축 대칭 조건 $10\\theta = (2m+1)\\pi$와 $x$축 대칭 조건 $4\\theta = 2n\\pi$를 $(0, \\pi)$ 범위에서 연립한다.",
    "decisiveStep": "두 조건의 후보 집합 교집합에서 유일한 해 $\\theta = \\frac{\\pi}{2}$를 찾는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "일반각과 호도법",
      "l4": "두 동경의 위치 관계"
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
            "quote": "각 \\theta를 나타내는 동경과 각 9\\theta를 나타내는 동경"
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
            "quote": "10\\theta = (2m + 1)\\pi, 4\\theta = 2n\\pi"
          }
        ],
        "condition": [
          {
            "term": "부등식",
            "src": "stem",
            "quote": "0 < \\theta < \\pi"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-029",
    "problemTypeKey": "PT_TRIGONOMETRIC_DEFINITION",
    "templateKey": "TPL_COTERMINAL_ANGLES_SYMMETRY_SYSTEM",
    "standardUnit": "삼각함수의 뜻과 값",
    "standardUnitOrder": 5,
    "subUnit": "삼각함수의 뜻과 값"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "questionType": "객관식",
    "score": 4.4,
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
    "content": "함수 $h(x) = 5 + 3\\cos\\left(\\dfrac{\\pi}{2}(x - 1)\\right)$에 대하여 $2 \\le x \\le 5$일 때, $h(x)$는 $x = a$에서 최댓값 $b$, $x = c$에서 최솟값 $d$를 갖는다. 이때 $ad + bc$의 값은? (단, $a,\\ b,\\ c,\\ d$는 상수이다.)",
    "choices": [
      "$34$",
      "$32$",
      "$30$",
      "$28$",
      "$26$"
    ],
    "answer": "①",
    "solution": "$t = \\dfrac{\\pi}{2}(x - 1)$로 놓으면 $2 \\le x \\le 5$에서 $\\dfrac{\\pi}{2} \\le t \\le 2\\pi$이다.\n이 구간에서 $\\cos t$는\n- $t = 2\\pi$, 즉 $x = 5$일 때 최댓값 $1$을 가지므로 $a = 5$, $b = 5 + 3(1) = 8$\n- $t = \\pi$, 즉 $x = 3$일 때 최솟값 $-1$을 가지므로 $c = 3$, $d = 5 + 3(-1) = 2$\n\n\n따라서 구하는 값은 $ad + bc = 5 \\times 2 + 8 \\times 3 = 10 + 24 = 34$이므로 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제한된 구간에서 코사인함수의 최대·최소와 그 때의 x좌표를 구하는 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "치환 구간 $[\\frac{\\pi}{2}, 2\\pi]$에서 $\\cos t$의 최대·최소 지점을 구하는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "치환한 각의 범위 안에서 $\\cos t$가 $1$과 $-1$을 취하는 지점을 정확히 찾아야 하는 중급 문항이다.",
    "primaryMethod": "$t = \\frac{\\pi}{2}(x-1)$의 범위 $[\\frac{\\pi}{2}, 2\\pi]$에서 $\\cos t$의 최댓값과 최솟값 지점을 찾아 $ad+bc$를 계산한다.",
    "decisiveStep": "$t=2\\pi$($x=5$)에서 최대 $8$, $t=\\pi$($x=3$)에서 최소 $2$임을 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "삼각함수의 그래프",
      "l4": "제한된 범위에서 삼각함수의 최대·최소"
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
            "quote": "h(x) = 5 + 3\\cos\\left(\\dfrac{\\pi}{2}(x - 1)\\right)"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "ad + bc의 값은?"
          }
        ],
        "method": [
          {
            "term": "최댓값",
            "src": "solution",
            "quote": "a = 5, b = 8"
          },
          {
            "term": "최솟값",
            "src": "solution",
            "quote": "c = 3, d = 2"
          }
        ],
        "condition": [
          {
            "term": "부등식",
            "src": "stem",
            "quote": "2 \\le x \\le 5"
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
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "conceptClusterKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_RELATION",
      "H15-M1-05-TRIGONOMETRIC_RELATION"
    ],
    "content": "주관식1. 각 $\\theta$가 $\\sin\\theta + \\cos\\theta = \\dfrac{\\sqrt{2}}{3}$을 만족시킬 때, $\\sin^6\\theta - \\cos^6\\theta$의 값을 구하고, 그 과정을 서술하시오. (단, $\\dfrac{3}{2}\\pi < \\theta < 2\\pi$이다.)",
    "choices": [],
    "answer": "$-\\dfrac{275\\sqrt{2}}{729}$",
    "solution": "$\\sin\\theta + \\cos\\theta = \\dfrac{\\sqrt{2}}{3}$의 양변을 제곱하면\n$$1 + 2\\sin\\theta\\cos\\theta = \\frac{2}{9} \\implies \\sin\\theta\\cos\\theta = -\\frac{7}{18}$$\n$\\dfrac{3}{2}\\pi < \\theta < 2\\pi$에서 $\\sin\\theta < 0$, $\\cos\\theta > 0$이므로 $\\sin\\theta - \\cos\\theta < 0$이다. 따라서\n$$(\\sin\\theta - \\cos\\theta)^2 = 1 - 2\\sin\\theta\\cos\\theta = 1 + \\frac{7}{9} = \\frac{16}{9} \\implies \\sin\\theta - \\cos\\theta = -\\frac{4}{3}$$\n이제 $\\sin^6\\theta - \\cos^6\\theta$를 인수분해하면\n$$\\begin{aligned}\n\\sin^6\\theta - \\cos^6\\theta &= (\\sin^2\\theta - \\cos^2\\theta)(\\sin^4\\theta + \\sin^2\\theta\\cos^2\\theta + \\cos^4\\theta) \\\\\n&= (\\sin\\theta + \\cos\\theta)(\\sin\\theta - \\cos\\theta)(1 - \\sin^2\\theta\\cos^2\\theta)\n\\end{aligned}$$\n여기에 값을 대입하면\n$$\\begin{aligned}\n\\sin^6\\theta - \\cos^6\\theta &= \\frac{\\sqrt{2}}{3} \\cdot \\left(-\\frac{4}{3}\\right) \\cdot \\left\\{1 - \\left(-\\frac{7}{18}\\right)^2\\right\\} \\\\\n&= -\\frac{4\\sqrt{2}}{9} \\cdot \\frac{275}{324} = -\\frac{275\\sqrt{2}}{729}\n\\end{aligned}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각함수의 합·차·곱과 곱셈공식 변형을 결합한 서술형 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "제곱관계로 $\\sin\\theta\\cos\\theta$와 $\\sin\\theta-\\cos\\theta$를 구해 6제곱 차를 계산하는 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사분면 부호 판별과 6제곱 차 인수분해를 결합해야 하는 중상급 서술형 문항이다.",
    "primaryMethod": "$\\sin\\theta + \\cos\\theta$를 제곱해 $\\sin\\theta\\cos\\theta$와 $\\sin\\theta-\\cos\\theta$의 부호·값을 구한 뒤 $\\sin^6\\theta-\\cos^6\\theta$를 인수분해한다.",
    "decisiveStep": "제$4$사분면에서 $\\sin\\theta - \\cos\\theta < 0$임을 판별하고 $(\\sin^2\\theta - \\cos^2\\theta)(1 - \\sin^2\\theta\\cos^2\\theta)$로 전개하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수 사이의 관계",
      "l4": "삼각함수의 합과 곱"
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
            "quote": "\\sin\\theta + \\cos\\theta = \\dfrac{\\sqrt{2}}{3}"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "\\sin^6\\theta - \\cos^6\\theta의 값을 구하고"
          }
        ],
        "method": [
          {
            "term": "사분면",
            "src": "solution",
            "quote": "\\sin\\theta - \\cos\\theta = -\\frac{4}{3}"
          }
        ],
        "condition": [
          {
            "term": "부등식",
            "src": "stem",
            "quote": "\\dfrac{3}{2}\\pi < \\theta < 2\\pi"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-034",
    "problemTypeKey": "PT_TRIG_IDENTITY_RELATIONS",
    "templateKey": "TPL_TRIG_IDENTITY_ROOT_FEASIBILITY",
    "standardUnit": "삼각함수의 뜻과 값",
    "standardUnitOrder": 5,
    "subUnit": "삼각함수의 관계"
  },
  {
    "id": 23,
    "sourceQid": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "questionType": "서술형",
    "score": 7,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-02",
    "subUnitKey": "H15-M1-02-EXPONENT_LOG_APPLICATION",
    "conceptClusterKey": "H15_M1_02_EXPONENT_LOG_APPLICATION",
    "category": "지수",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-EXPONENT_LOG_APPLICATION",
      "H15-M1-02-EXPONENT_LOG_APPLICATION"
    ],
    "content": "주관식2. 네 양수 $x,\\ y,\\ z,\\ a$가 다음 <조건>을 만족시킬 때, $a^3$의 값을 구하고, 그 과정을 서술하시오.\n\n\n<조건>\n(가) $3^x = 5^y = a^z$\n(나) $\\log 3 + \\log xy - \\log(3x - y) = \\log z$",
    "choices": [],
    "answer": "$\\dfrac{125}{3}$",
    "solution": "조건 (나)를 로그의 성질로 정리하면\n$$\\log \\frac{3xy}{3x - y} = \\log z \\implies \\frac{3xy}{3x - y} = z$$\n양변의 역수를 취하면\n$$\\frac{1}{z} = \\frac{3x - y}{3xy} = \\frac{1}{y} - \\frac{1}{3x} \\implies \\frac{3}{z} = \\frac{3}{y} - \\frac{1}{x}$$\n한편 조건 (가)에서 $3^x = 5^y = a^z = k$ ($k > 0,\\ k \\neq 1$)라 하면\n$$3 = k^{\\frac{1}{x}}, \\quad 5 = k^{\\frac{1}{y}}, \\quad a = k^{\\frac{1}{z}}$$\n따라서 지수법칙에 의하여\n$$a^3 = k^{\\frac{3}{z}} = k^{\\frac{3}{y} - \\frac{1}{x}} = \\frac{\\left(k^{\\frac{1}{y}}\\right)^3}{k^{\\frac{1}{x}}} = \\frac{5^3}{3} = \\frac{125}{3}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수 비례식 $3^x=5^y=a^z=k$와 로그 방정식을 연립하는 서술형 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "역수 분해로 지수 차를 유도하여 $a^3$을 계산하는 수식 풀이이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그 조건을 역수 분해해 지수 연비식 $k^{1/x}, k^{1/y}, k^{1/z}$와 연결해야 하는 고난도 서술형 문항이다.",
    "primaryMethod": "조건 (나)에서 $\\frac{3}{z} = \\frac{3}{y} - \\frac{1}{x}$를 유도하고 $3^x = 5^y = a^z = k$에 지수법칙을 적용한다.",
    "decisiveStep": "$z = \\frac{3xy}{3x-y}$의 역수를 취해 $\\frac{3}{z} = \\frac{3}{y} - \\frac{1}{x}$를 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수의 확장",
      "l4": "a^x = b^y = c^z 꼴의 활용"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "format": "계산형",
      "slots": {
        "given": [
          {
            "term": "지수",
            "src": "stem",
            "quote": "3^x = 5^y = a^z"
          },
          {
            "term": "로그",
            "src": "stem",
            "quote": "\\log 3 + \\log xy - \\log(3x - y) = \\log z"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "a^3의 값을 구하고"
          }
        ],
        "method": [
          {
            "term": "지수법칙",
            "src": "solution",
            "quote": "\\frac{3}{z} = \\frac{3}{y} - \\frac{1}{x}"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-010",
    "problemTypeKey": "PT_LOG_APPLICATION",
    "templateKey": "TPL_LOG_EXPONENTIAL_EQUATION_SYSTEM_SOLVE",
    "standardUnit": "로그의 뜻과 성질",
    "standardUnitOrder": 2,
    "subUnit": "지수와 로그의 활용"
  },
  {
    "id": 24,
    "sourceQid": "24",
    "displayNo": "24",
    "sourceOrdinal": 24,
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
    "conceptClusterKey": "EXPONENTIAL_FUNCTION_APPLICATION",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
      "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION"
    ],
    "content": "주관식3. 두 정수 $a,\\ n$에 대하여 직선 $y = n$이 두 함수 $f(x) = 2^{x - 1} + a$, $g(x) = -2^x - \\dfrac{a}{2} + 15$의 그래프와 모두 만나도록 하는 정수 $n$의 개수가 $4$일 때, $n$의 최솟값을 $b$, 최댓값을 $c$라 하자. 좌표평면에서 두 곡선 $y = f(x)$, $y = g(x)$와 두 직선 $x = b$, $x = c$로 둘러싸인 영역의 내부 또는 그 경계에 포함되고 $x$좌표와 $y$좌표가 모두 정수인 점의 개수를 구하고, 그 과정을 서술하시오. (단, $a,\\ b,\\ c$는 상수이다.)",
    "choices": [],
    "answer": "$5744$",
    "solution": "함수 $f(x) = 2^{x - 1} + a$의 치역은 $\\{y \\mid y > a\\}$이고, 함수 $g(x) = -2^x - \\dfrac{a}{2} + 15$의 치역은 $\\left\\{y \\mid y < -\\dfrac{a}{2} + 15\\right\\}$이다.\n직선 $y = n$이 두 그래프와 모두 만나려면\n$$a < n < -\\frac{a}{2} + 15$$\n이를 만족시키는 정수 $n$의 개수가 $4$개이므로 그 정수들은 $a + 1,\\ a + 2,\\ a + 3,\\ a + 4$이다. 따라서\n$$a + 4 < -\\frac{a}{2} + 15 \\le a + 5 \\implies \\frac{20}{3} \\le a < \\frac{22}{3}$$\n$a$는 정수이므로 $a = 7$이다. 이때 $7 < n < \\dfrac{23}{2}$이므로 $n \\in \\{8,\\ 9,\\ 10,\\ 11\\}$이고, 최솟값 $b = 8$, 최댓값 $c = 11$이다.\n\n\n이제 $8 \\le x \\le 11$의 각 정수 $x$에 대하여 $g(x) \\le y \\le f(x)$를 만족시키는 정수 $y$의 개수를 세면 다음과 같다.\n- $x = 8$: $-244.5 \\le y \\le 135 \\implies 135 - (-244) + 1 = 380$개\n- $x = 9$: $-500.5 \\le y \\le 263 \\implies 263 - (-500) + 1 = 764$개\n- $x = 10$: $-1012.5 \\le y \\le 519 \\implies 519 - (-1012) + 1 = 1532$개\n- $x = 11$: $-2036.5 \\le y \\le 1031 \\implies 1031 - (-2036) + 1 = 3068$개\n\n\n따라서 구하는 격자점의 총개수는 $380 + 764 + 1532 + 3068 = 5744$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 지수함수의 치역 교집합과 영역 내 격자점 개수를 구하는 서술형 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "치역 부등식으로 $a, b, c$를 정한 뒤 각 정수 $x$열의 정수 $y$ 개수를 합산하는 풀이이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "치역의 공통 정수 개수 부등식으로 매개변수 $a$를 결정한 뒤 각 $x$열의 격자점 개수를 빠짐없이 합산해야 하는 고난도 문항이다.",
    "primaryMethod": "두 지수함수의 치역 공통 범위에서 정수 $n$이 $4$개인 $a=7$을 구하고 $x=8,9,10,11$별 격자점 수를 더한다.",
    "decisiveStep": "$a+4 < -\\frac{a}{2}+15 \\le a+5$에서 정수 $a=7$과 $b=8, c=11$을 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 그래프",
      "l4": "지수함수 그래프와 격자점의 개수"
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
            "quote": "f(x) = 2^{x - 1} + a, g(x) = -2^x - \\dfrac{a}{2} + 15"
          }
        ],
        "goal": [
          {
            "term": "개수",
            "src": "stem",
            "quote": "점의 개수를 구하고"
          }
        ],
        "method": [
          {
            "term": "부등식",
            "src": "solution",
            "quote": "a + 4 < -\\frac{a}{2} + 15 \\le a + 5"
          }
        ],
        "condition": [
          {
            "term": "개수",
            "src": "stem",
            "quote": "정수 n의 개수가 4"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-020",
    "problemTypeKey": "PT_FUNCTION_GRAPH_GEOMETRY",
    "templateKey": "TPL_FUNCTION_GRAPH_GEOMETRY_LATTICE",
    "standardUnit": "지수함수",
    "standardUnitOrder": 3,
    "subUnit": "지수함수의 활용"
  }
];
