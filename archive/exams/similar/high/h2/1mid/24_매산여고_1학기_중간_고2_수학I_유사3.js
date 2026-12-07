window.examTitle = "24_매산여고_1학기_중간_고2_수학I_유사3";
window.examDisplayTitle = "24_매산여고_1학기_중간_고2_수학I_유사2";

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
    "content": "$a = \\sqrt[6]{2}$, $b^4 = 5$일 때, $(ab)^{12}$의 값은? (단, $b$는 실수이다.)",
    "choices": [
      "$20$",
      "$50$",
      "$100$",
      "$250$",
      "$500$"
    ],
    "answer": "⑤",
    "solution": "$a = 2^{\\frac{1}{6}}$이므로 $a^{12} = \\left(2^{\\frac{1}{6}}\\right)^{12} = 2^2 = 4$이고, $b^4 = 5$이므로 $b^{12} = (b^4)^3 = 5^3 = 125$이다. 따라서 $$(ab)^{12} = a^{12}b^{12} = 4 \\times 125 = 500$$ 따라서 정답은 ⑤이다.",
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
    "difficultyReason": "거듭제곱근을 유리수 지수로 바꾸고 지수법칙으로 $12$제곱을 계산하는 1단계 문항이다.",
    "primaryMethod": "$a=2^{1/6}$과 $b^4=5$를 각각 $12$제곱해 $a^{12}=4, b^{12}=125$를 구하고 곱한다.",
    "decisiveStep": "$b^{12}=(b^4)^3=125$를 이용해 $(ab)^{12}=4\\times 125=500$을 얻는다.",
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
            "quote": "(ab)^{12}의 값은?"
          }
        ],
        "method": [
          {
            "term": "지수법칙",
            "src": "solution",
            "quote": "a^{12}=4, b^{12}=(b^4)^3=125"
          }
        ],
        "given": [
          {
            "term": "거듭제곱근",
            "src": "stem",
            "quote": "a=\\sqrt[6]{2}"
          },
          {
            "term": "지수",
            "src": "stem",
            "quote": "b^4=5"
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
    "content": "$\\log_{(a - 3)}(a^2 - 6a - 16)$이 정의되기 위한 실수 $a$의 값의 범위는?",
    "choices": [
      "$a < -2$",
      "$-2 < a < 3$",
      "$3 < a < 4$",
      "$4 < a < 8$",
      "$a > 8$"
    ],
    "answer": "⑤",
    "solution": "로그 $\\log_{(a - 3)}(a^2 - 6a - 16)$이 정의되려면 밑 조건과 진수 조건을 모두 만족해야 한다.\n\n\n1. 밑 조건: $a - 3 > 0$이고 $a - 3 \\neq 1 \\implies a > 3,\\ a \\neq 4$\n2. 진수 조건: $a^2 - 6a - 16 > 0 \\implies (a + 2)(a - 8) > 0 \\implies a < -2 \\text{ 또는 } a > 8$ 1), 2)의 공통 범위는 $a > 8$이다. 따라서 정답은 ⑤이다.",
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
    "difficultyReason": "로그의 밑 조건과 이차식 진수 조건의 교집합을 구하는 기본 문항이다.",
    "primaryMethod": "로그의 밑 조건($a-3>0, a-3\\neq 1$)과 진수 이차부등식($(a+2)(a-8)>0$)의 공통 범위를 구한다.",
    "decisiveStep": "$a>3, a\\neq 4$와 $a<-2$ 또는 $a>8$의 교집합이 $a>8$임을 확인한다.",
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
            "term": "범위",
            "src": "stem",
            "quote": "실수 a의 값의 범위는?"
          }
        ],
        "method": [
          {
            "term": "밑",
            "src": "solution",
            "quote": "a>3, a\\neq 4"
          },
          {
            "term": "진수",
            "src": "solution",
            "quote": "(a+2)(a-8)>0"
          }
        ],
        "given": [
          {
            "term": "로그",
            "src": "stem",
            "quote": "\\log_{(a-3)}(a^2-6a-16)"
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
    "content": "실수 $x$에 대하여 $\\dfrac{5^x - 5^{-x}}{5^x + 5^{-x}} = \\dfrac{1}{2}$일 때, $25^x - 25^{-x}$의 값은?",
    "choices": [
      "$\\dfrac{8}{3}$",
      "$\\dfrac{7}{3}$",
      "$\\dfrac{5}{3}$",
      "$\\dfrac{2}{3}$",
      "$\\dfrac{1}{3}$"
    ],
    "answer": "①",
    "solution": "주어진 등식의 분모·분자에 $5^x$를 곱하면 $$\\frac{5^{2x} - 1}{5^{2x} + 1} = \\frac{1}{2}$$ 양변을 대각선으로 곱하면 $$2(5^{2x} - 1) = 5^{2x} + 1 \\implies 2 \\cdot 5^{2x} - 2 = 5^{2x} + 1 \\implies 5^{2x} = 3$$ 즉, $25^x = 3$이므로 $25^{-x} = \\dfrac{1}{3}$이다. 따라서 $$25^x - 25^{-x} = 3 - \\frac{1}{3} = \\frac{8}{3}$$ 따라서 정답은 ①이다.",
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
    "difficultyReason": "지수 분수식의 분모·분자에 $5^x$를 곱해 $25^x$ 값을 바로 구하는 2단계 문항이다.",
    "primaryMethod": "분모·분자에 $5^x$를 곱해 $25^x=5^{2x}=3$을 구한 뒤 $25^x-25^{-x}$를 계산한다.",
    "decisiveStep": "$2(25^x-1)=25^x+1\\implies 25^x=3$에서 $3-\\frac{1}{3}=\\frac{8}{3}$을 얻는다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수법칙",
      "l4": "조건식"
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
            "quote": "25^x-25^{-x}의 값은?"
          }
        ],
        "method": [
          {
            "term": "지수법칙",
            "src": "solution",
            "quote": "25^x=5^{2x}=3"
          }
        ],
        "given": [
          {
            "term": "지수",
            "src": "stem",
            "quote": "\\frac{5^x-5^{-x}}{5^x+5^{-x}}=\\frac{1}{2}"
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
      "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH"
    ],
    "content": "다음 중 함수 $y = \\log_{\\frac{1}{4}}(x + 5) + 2$에 대한 설명으로 옳은 것은?",
    "choices": [
      "정의역은 ${x \\mid x < -5}$이다.",
      "치역은 ${y \\mid y > 0}$이다.",
      "그래프의 점근선은 직선 $x = -5$이다.",
      "그래프는 점 $(-5,\\ 2)$를 지난다.",
      "$x$의 값이 증가하면 $y$의 값도 증가한다."
    ],
    "answer": "③",
    "solution": "함수 $y = \\log_{\\frac{1}{4}}(x + 5) + 2$에 대하여:\n\n\n* ① 진수 조건 $x + 5 > 0$이므로 정의역은 ${x \\mid x > -5}$이다. (거짓)\n* ② 로그함수의 치역은 실수 전체의 집합이다. (거짓)\n* ③ 진수가 $0$이 되는 직선 $x = -5$가 그래프의 점근선이다. (참)\n* ④ $x = -5$는 정의역에 속하지 않는다. (거짓)\n* ⑤ 밑이 $\\dfrac{1}{4}$ ($0 < \\dfrac{1}{4} < 1$)이므로 $x$의 값이 증가하면 $y$의 값은 감소한다. (거짓) 따라서 옳은 것은 ③이다.",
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
    "difficultyReason": "밑이 $1$보다 작은 로그함수의 정의역·치역·점근선·감소성을 판별하는 기본 문항이다.",
    "primaryMethod": "평행이동된 로그함수 $y=\\log_{\\frac{1}{4}}(x+5)+2$의 정의역·치역·점근선·단조성을 차례로 판별한다.",
    "decisiveStep": "점근선이 진수 $x+5=0$인 직선 $x=-5$임을 확인해 ③을 고른다.",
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
      "format": "판별형",
      "slots": {
        "goal": [
          {
            "term": "성질",
            "src": "stem",
            "quote": "옳은 것은?"
          }
        ],
        "method": [
          {
            "term": "점근선",
            "src": "solution",
            "quote": "x=-5"
          }
        ],
        "given": [
          {
            "term": "로그함수",
            "src": "stem",
            "quote": "y=\\log_{1/4}(x+5)+2"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "high2-math1-algebra.json에서 H2-M1-RPM-022의 subUnitKey가 null로 미지정됨",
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
      "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION"
    ],
    "content": "함수 $y = \\left(\\dfrac{1}{3}\\right)^{x - 2} + k$의 그래프가 제$3$사분면을 지나지 않도록 하는 상수 $k$의 최솟값은?",
    "choices": [
      "$-18$",
      "$-12$",
      "$-10$",
      "$-9$",
      "$-3$"
    ],
    "answer": "④",
    "solution": "밑이 $\\dfrac{1}{3}$ ($0 < \\dfrac{1}{3} < 1$)이므로 함수 $y = \\left(\\dfrac{1}{3}\\right)^{x - 2} + k$는 감소함수이다. 이 그래프가 제$3$사분면을 지나지 않으려면 $y$절편이 $0$ 이상이어야 한다. 즉, $x = 0$일 때의 함숫값이 $0$ 이상이므로 $$\\left(\\frac{1}{3}\\right)^{-2} + k \\ge 0 \\implies 9 + k \\ge 0 \\implies k \\ge -9$$ 따라서 상수 $k$의 최솟값은 $-9$이므로 정답은 ④이다.",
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
    "difficultyReason": "감소 지수함수의 사분면 통과 조건을 $y$절편 부호로 판정하는 2단계 문항이다.",
    "primaryMethod": "감소 지수함수가 제3사분면을 지나지 않을 조건인 $y$절편 $\\ge 0$을 세워 $k$의 최솟값을 구한다.",
    "decisiveStep": "$x=0$ 대입값 $9+k\\ge 0$에서 $k\\ge -9$를 얻는다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 그래프",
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
            "term": "최솟값",
            "src": "stem",
            "quote": "상수 k의 최솟값은?"
          }
        ],
        "method": [
          {
            "term": "지수부등식",
            "src": "solution",
            "quote": "9+k\\ge 0"
          }
        ],
        "given": [
          {
            "term": "지수함수",
            "src": "stem",
            "quote": "y=(1/3)^{x-2}+k"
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
    "hold": "high2-math1-algebra.json에서 H2-M1-RPM-014의 subUnitKey가 null로 미지정됨",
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
    "content": "두 함수가 $f(x)=(x-4)^2-4$, $g(x)=-x+6$일 때, 부등식 $\\left(\\dfrac{3}{5}\\right)^{f(x)} > \\left(\\dfrac{3}{5}\\right)^{g(x)}$를 만족시키는 모든 자연수 $x$의 값의 합은?",
    "choices": [
      "$10$",
      "$12$",
      "$14$",
      "$15$",
      "$18$"
    ],
    "answer": "③",
    "solution": "밑이 $\\dfrac{3}{5}$ ($0 < \\dfrac{3}{5} < 1$)이므로 주어진 지수부등식은 $$f(x) < g(x)$$ 와 같다. $f(x)-g(x)=x^2-7x+6=(x-1)(x-6)$이다. 포물선 $y = f(x)$가 직선 $y = g(x)$보다 아래쪽에 있는 범위는 두 교점의 $x$좌표 사이인 $$1 < x < 6$$ 이다. 따라서 만족시키는 자연수 $x$는 $2,\\ 3,\\ 4,\\ 5$이므로 모든 자연수 $x$의 값의 합은 $$2 + 3 + 4 + 5 = 14$$ 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "CUSTOM_DIAGRAM_Q6",
      "spec": "꼭짓점 (4, -4), x절편 2, 6인 포물선 y=f(x)와 교점 (1, 5), (6, 0)을 지나는 직선 y=g(x)의 그래프"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "밑 3/5<1로 f(x)<g(x) 전환 후 교점 (1, 5), (6, 0) 사이 자연수 합산으로 완결됨"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑이 $1$보다 작은 지수부등식을 그래프의 상하 위치 비교로 푸는 문항이다.",
    "primaryMethod": "밑 $\\frac{3}{5}<1$이므로 $f(x)<g(x)$로 바꾼 뒤 그래프의 두 교점 $x=1, 6$ 사이 자연수를 더한다.",
    "decisiveStep": "$1<x<6$에 속하는 자연수 $2,3,4,5$의 합 $14$를 구한다.",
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
            "term": "합",
            "src": "stem",
            "quote": "모든 자연수 x의 값의 합은?"
          }
        ],
        "method": [
          {
            "term": "지수부등식",
            "src": "solution",
            "quote": "f(x)<g(x)"
          }
        ],
        "given": [
          {
            "term": "지수부등식",
            "src": "stem",
            "quote": "(3/5)^{f(x)}>(3/5)^{g(x)}"
          },
          {
            "term": "그래프",
            "src": "stem",
            "quote": "이차함수 y=f(x), 일차함수 y=g(x)"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "모든 자연수 x"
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
    "content": "다음 중 옳은 것만을 있는 대로 모두 고른 것은?\n\n\n* ㄱ. $150^\\circ = \\dfrac{5}{6}\\pi$\n* ㄴ. $-960^\\circ$는 제$3$사분면의 각이다.\n* ㄷ. $820^\\circ$와 $-260^\\circ$의 동경이 나타내는 일반각은 같다.",
    "choices": [
      "ㄱ",
      "ㄱ, ㄷ",
      "ㄴ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ"
    ],
    "answer": "②",
    "solution": "* ㄱ. $150^\\circ = 150 \\times \\dfrac{\\pi}{180} = \\dfrac{5}{6}\\pi$ (참)\n* ㄴ. $-960^\\circ = 360^\\circ \\times (-3) + 120^\\circ$이므로 제$2$사분면의 각이다. (거짓)\n* ㄷ. $820^\\circ - (-260^\\circ) = 1080^\\circ = 360^\\circ \\times 3$이므로 두 각의 동경이 나타내는 일반각은 같다. (참) 따라서 옳은 것은 ㄱ, ㄷ이므로 정답은 ②이다.",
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
    "difficultyReason": "호도법 환산과 음의 일반각 사분면 판정, 동경 일치 조건을 함께 점검하는 진위 판별 문항이다.",
    "primaryMethod": "호도법 환산, $360^\\circ$ 주기 분해에 의한 사분면 판정, 두 각의 차가 $360^\\circ$의 배수인지 여부로 ㄱ, ㄴ, ㄷ을 판별한다.",
    "decisiveStep": "$-960^\\circ=360^\\circ(-3)+120^\\circ$가 제2사분면임을 밝혀 ㄴ을 거짓으로 가려낸다.",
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
            "term": "성질",
            "src": "stem",
            "quote": "옳은 것만을 있는 대로 모두 고른 것은?"
          }
        ],
        "method": [
          {
            "term": "호도법",
            "src": "solution",
            "quote": "150^\\circ=\\frac{5}{6}\\pi"
          },
          {
            "term": "일반각",
            "src": "solution",
            "quote": "820^\\circ-(-260^\\circ)=1080^\\circ"
          }
        ],
        "given": [
          {
            "term": "일반각",
            "src": "stem",
            "quote": "-960^\\circ, 820^\\circ, -260^\\circ"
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
    "category": "삼각함수",
    "tags": [
      "H15-M1-07",
      "H15-M1-07-TRIGONOMETRIC_EQUATION",
      "H15-M1-07-TRIGONOMETRIC_EQUATION"
    ],
    "content": "$0 \\le x < 2\\pi$일 때, 방정식 $\\sqrt{3}\\sin x + \\cos x = 0$의 모든 근의 합은?",
    "choices": [
      "$\\dfrac{4}{3}\\pi$",
      "$\\dfrac{5}{3}\\pi$",
      "$2\\pi$",
      "$\\dfrac{7}{3}\\pi$",
      "$\\dfrac{8}{3}\\pi$"
    ],
    "answer": "⑤",
    "solution": "$\\cos x = 0$이면 $\\sin x = \\pm 1$이므로 $\\sqrt{3}\\sin x + \\cos x \\neq 0$이다. 따라서 $\\cos x \\neq 0$이고 양변을 $\\cos x$로 나누면 $$\\sqrt{3}\\tan x + 1 = 0 \\implies \\tan x = -\\frac{1}{\\sqrt{3}} = -\\frac{\\sqrt{3}}{3}$$ $0 \\le x < 2\\pi$에서 $\\tan x = -\\dfrac{\\sqrt{3}}{3}$의 해는 $$x = \\frac{5}{6}\\pi,\\ \\frac{11}{6}\\pi$$ 따라서 모든 근의 합은 $$\\frac{5}{6}\\pi + \\frac{11}{6}\\pi = \\frac{16}{6}\\pi = \\frac{8}{3}\\pi$$ 따라서 정답은 ⑤이다.",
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
    "difficultyReason": "일차 동차 삼각방정식을 $\\tan x$ 방정식으로 변환해 $[0, 2\\pi)$ 근의 합을 구하는 문항이다.",
    "primaryMethod": "$\\cos x\\neq 0$임을 확인한 뒤 양변을 $\\cos x$로 나누어 $\\tan x=-\\frac{\\sqrt{3}}{3}$의 두 근을 구해 합한다.",
    "decisiveStep": "$\\frac{5}{6}\\pi+\\frac{11}{6}\\pi=\\frac{8}{3}\\pi$를 계산한다.",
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
            "quote": "모든 근의 합은?"
          }
        ],
        "method": [
          {
            "term": "삼각방정식",
            "src": "solution",
            "quote": "\\tan x=-\\frac{\\sqrt{3}}{3}"
          }
        ],
        "given": [
          {
            "term": "삼각방정식",
            "src": "stem",
            "quote": "\\sqrt{3}\\sin x+\\cos x=0"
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
    "category": "삼각함수",
    "tags": [
      "H15-M1-07",
      "H15-M1-07-TRIGONOMETRIC_EQUATION",
      "H15-M1-07-TRIGONOMETRIC_INEQUALITY"
    ],
    "content": "$0 \\le x < \\pi$일 때, 부등식 $-\\dfrac{\\sqrt{3}}{2} \\le \\cos x < \\dfrac{1}{2}$의 해는?",
    "choices": [
      "$\\dfrac{\\pi}{6} < x \\le \\dfrac{2}{3}\\pi$",
      "$\\dfrac{\\pi}{4} < x \\le \\dfrac{3}{4}\\pi$",
      "$\\dfrac{\\pi}{3} < x \\le \\dfrac{5}{6}\\pi$",
      "$\\dfrac{\\pi}{3} \\le x < \\dfrac{5}{6}\\pi$",
      "$\\dfrac{\\pi}{6} < x \\le \\dfrac{5}{6}\\pi$"
    ],
    "answer": "③",
    "solution": "$0 \\le x < \\pi$에서 $y = \\cos x$는 감소함수이며:\n\n\n* $\\cos x = \\dfrac{1}{2}$일 때 $x = \\dfrac{\\pi}{3}$\n* $\\cos x = -\\dfrac{\\sqrt{3}}{2}$일 때 $x = \\dfrac{5}{6}\\pi$ 따라서 $-\\dfrac{\\sqrt{3}}{2} \\le \\cos x < \\dfrac{1}{2}$을 만족시키는 $x$의 범위는 $$\\frac{\\pi}{3} < x \\le \\frac{5}{6}\\pi$$ 따라서 정답은 ③이다.",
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
    "difficultyReason": "코사인 함수의 단조 감소 구간 $[0, \\pi)$에서 양쪽 경계의 등호 포함 여부를 구분하는 문항이다.",
    "primaryMethod": "$[0, \\pi)$에서 $\\cos x$의 감소성과 경계값 $\\cos\\frac{\\pi}{3}=\\frac{1}{2}$, $\\cos\\frac{5}{6}\\pi=-\\frac{\\sqrt{3}}{2}$을 이용해 부등식을 푼다.",
    "decisiveStep": "등호 포함 여부를 구분해 $\\frac{\\pi}{3}<x\\le\\frac{5}{6}\\pi$를 선택한다.",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각방정식·부등식",
      "l4": "그래프를 이용한 해"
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
            "quote": "부등식의 해는?"
          }
        ],
        "method": [
          {
            "term": "삼각부등식",
            "src": "solution",
            "quote": "\\frac{\\pi}{3}<x\\le\\frac{5}{6}\\pi"
          }
        ],
        "given": [
          {
            "term": "삼각부등식",
            "src": "stem",
            "quote": "-\\frac{\\sqrt{3}}{2}\\le\\cos x<\\frac{1}{2}"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "0\\le x<\\pi"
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
    "content": "$x$, $y$가 양수이고, $a$가 $1$이 아닌 양수일 때, 다음 중 옳은 것만을 있는 대로 모두 고른 것은?\n\n\n* ㄱ. $\\log_a x \\log_a y = \\log_a x + \\log_a y$\n* ㄴ. $\\log_a(x + y) = \\log_a x + \\log_a y$\n* ㄷ. $\\dfrac{\\log_a y}{\\log_a x} = \\log_x y$ (단, $x \\neq 1$)\n* ㄹ. $(\\log_a x)^n = n\\log_a x$ (단, $n$은 실수이다.)",
    "choices": [
      "ㄱ",
      "ㄴ, ㄷ",
      "ㄷ",
      "ㄱ, ㄷ",
      "ㄷ, ㄹ"
    ],
    "answer": "③",
    "solution": "* ㄱ. $\\log_a(xy) = \\log_a x + \\log_a y$이다. (거짓)\n* ㄴ. 덧셈에 대한 로그의 분배는 성립하지 않는다. (거짓)\n* ㄷ. 로그의 밑변환 공식에 의하여 $\\dfrac{\\log_a y}{\\log_a x} = \\log_x y$이다. (참)\n* ㄹ. $\\log_a x^n = n\\log_a x$이며, $(\\log_a x)^n$과 다르다. (거짓) 따라서 옳은 것은 ㄷ뿐이므로 정답은 ③이다.",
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
    "difficultyReason": "로그 연산에서 자주 범하는 오개념과 밑변환 공식을 구별하는 개념 판별 문항이다.",
    "primaryMethod": "로그의 기본 성질과 밑변환 공식 $\\frac{\\log_a y}{\\log_a x}=\\log_x y$를 이용해 ㄱ~ㄹ의 참·거짓을 판별한다.",
    "decisiveStep": "밑변환 공식인 ㄷ만 참이고 나머지 오개념 식은 거짓임을 확인한다.",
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
      "format": "판별형",
      "slots": {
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
            "quote": "\\frac{\\log_a y}{\\log_a x}=\\log_x y"
          }
        ],
        "given": [
          {
            "term": "로그",
            "src": "stem",
            "quote": "\\log_a x, \\log_a y"
          }
        ],
        "condition": [
          {
            "term": "양수",
            "src": "stem",
            "quote": "x, y는 양수, a는 1이 아닌 양수"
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
    "content": "이차방정식 $x^2 - 5x - 3 = 0$의 두 근을 $\\alpha$, $\\beta$라 할 때, $$2^{\\frac{1}{\\alpha^2 - 3}} \\times 2^{\\frac{1}{\\beta^2 - 3}}$$ 의 값은?",
    "choices": [
      "$\\dfrac{1}{\\sqrt[6]{2}}$",
      "$\\dfrac{1}{\\sqrt[3]{2}}$",
      "$\\dfrac{1}{\\sqrt[5]{2}}$",
      "$\\sqrt[3]{2}$",
      "$\\dfrac{1}{\\sqrt[3]{2^2}}$"
    ],
    "answer": "②",
    "solution": "$\\alpha$, $\\beta$가 이차방정식 $x^2 - 5x - 3 = 0$의 두 근이므로 $$\\alpha^2 - 3 = 5\\alpha,\\quad \\beta^2 - 3 = 5\\beta$$ 이고, 근과 계수의 관계에 의하여 $\\alpha + \\beta = 5$, $\\alpha\\beta = -3$이다. 따라서 지수의 합은 $$\\frac{1}{\\alpha^2 - 3} + \\frac{1}{\\beta^2 - 3} = \\frac{1}{5\\alpha} + \\frac{1}{5\\beta} = \\frac{\\alpha + \\beta}{5\\alpha\\beta} = \\frac{5}{5 \\times (-3)} = -\\frac{1}{3}$$ 그러므로 구하는 값은 $$2^{-\\frac{1}{3}} = \\frac{1}{\\sqrt[3]{2}}$$ 따라서 정답은 ②이다.",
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
    "difficultyReason": "이차방정식의 차수 낮춤($\\alpha^2-3=5\\alpha$)과 근과 계수의 관계를 지수법칙과 결합한 문항이다.",
    "primaryMethod": "이차방정식 근의 정의로 $\\alpha^2-3=5\\alpha, \\beta^2-3=5\\beta$를 대입한 뒤 근과 계수의 관계로 지수 합을 구한다.",
    "decisiveStep": "$\\frac{1}{5\\alpha}+\\frac{1}{5\\beta}=-\\frac{1}{3}$을 얻어 $2^{-1/3}=\\frac{1}{\\sqrt[3]{2}}$를 계산한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수법칙",
      "l4": "지수식 계산"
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
            "quote": "\\alpha+\\beta=5, \\alpha\\beta=-3"
          },
          {
            "term": "지수법칙",
            "src": "solution",
            "quote": "2^{-1/3}=\\frac{1}{\\sqrt[3]{2}}"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "x^2-5x-3=0"
          },
          {
            "term": "지수",
            "src": "stem",
            "quote": "2^{\\frac{1}{\\alpha^2-3}}\\times 2^{\\frac{1}{\\beta^2-3}}"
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
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-EXPONENT_LOG_APPLICATION"
    ],
    "content": "어느 도시의 미세 먼지 농도는 매년 $8\\%$씩 증가한다고 한다. 이와 같은 비율로 미세 먼지 농도가 계속 증가한다고 할 때, 미세 먼지 농도가 현재의 $2$배 이상이 되는 것은 최소 몇 년 후인가? (단, $\\log 2 = 0.3010$, $\\log 1.08 = 0.0334$로 계산한다.)",
    "choices": [
      "$7$",
      "$8$",
      "$9$",
      "$10$",
      "$11$"
    ],
    "answer": "④",
    "solution": "현재의 미세 먼지 농도를 $A$, $n$년 후의 농도를 $A(1.08)^n$이라 하면 $$A(1.08)^n \\ge 2A \\iff (1.08)^n \\ge 2$$ 양변에 상용로그를 취하면 $$n\\log 1.08 \\ge \\log 2 \\implies 0.0334n \\ge 0.3010$$ $$n \\ge \\frac{0.3010}{0.0334} \\approx 9.0119$$ 따라서 구하는 최소 자연수 $n$은 $10$년이므로 정답은 ④이다.",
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
    "difficultyReason": "복리 증가 부등식에 상용로그 근삿값을 적용해 최소 연수를 구하는 실생활 문항이다.",
    "primaryMethod": "연 $8\\%$ 증가 부등식 $1.08^n\\ge 2$의 양변에 상용로그를 취해 $n$의 하한을 구한다.",
    "decisiveStep": "$n\\ge\\frac{0.3010}{0.0334}\\approx 9.01$에서 최소 자연수 $10$을 구한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "상용로그",
      "l4": "상용로그표·자릿수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "최소 몇 년 후인가?"
          }
        ],
        "method": [
          {
            "term": "상용로그",
            "src": "solution",
            "quote": "n\\log 1.08\\ge\\log 2"
          }
        ],
        "given": [
          {
            "term": "상용로그",
            "src": "stem",
            "quote": "\\log 2=0.3010, \\log 1.08=0.0334"
          }
        ],
        "condition": [
          {
            "term": "부등식",
            "src": "stem",
            "quote": "2배 이상"
          }
        ]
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
    "content": "$x$에 대한 방정식 $4^x - k \\times 2^{x + 1} + 49 = 0$이 오직 하나의 실근 $\\alpha$를 가질 때, $k + 2^\\alpha$의 값은? (단, $k$는 상수이다.)",
    "choices": [
      "$7$",
      "$10$",
      "$12$",
      "$14$",
      "$16$"
    ],
    "answer": "④",
    "solution": "$t = 2^x$ ($t > 0$)로 치환하면 주어진 방정식은 $$t^2 - 2kt + 49 = 0$$ 이 방정식이 오직 하나의 실근 $\\alpha$를 가지려면 $t > 0$인 중근을 가져야 하므로 판별식 $D/4 = k^2 - 49 = 0$이고 두 근의 합 $2k > 0$이어야 한다. 따라서 $k = 7$이고, 이때 $(t - 7)^2 = 0$에서 $t = 2^\\alpha = 7$이다. 그러므로 $k + 2^\\alpha = 7 + 7 = 14$이므로 정답은 ④이다.",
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
    "difficultyReason": "지수방정식 치환 후 양수 범위($t>0$)에서 중근 조건으로 $k$의 부호를 확정하는 문항이다.",
    "primaryMethod": "$t=2^x>0$으로 치환해 이차방정식 $t^2-2kt+49=0$이 양의 중근을 가질 조건($D=0, k>0$)을 적용한다.",
    "decisiveStep": "$k=7$과 중근 $t=2^\\alpha=7$을 구해 $k+2^\\alpha=14$를 얻는다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수방정식",
      "l4": "치환"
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
            "quote": "k+2^\\alpha의 값은?"
          }
        ],
        "method": [
          {
            "term": "치환",
            "src": "solution",
            "quote": "t=2^x>0"
          },
          {
            "term": "지수방정식",
            "src": "solution",
            "quote": "t^2-2kt+49=0"
          }
        ],
        "given": [
          {
            "term": "지수방정식",
            "src": "stem",
            "quote": "4^x-k\\cdot 2^{x+1}+49=0"
          }
        ],
        "condition": [
          {
            "term": "실근",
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
    "content": "$4$보다 큰 실수 $a$에 대하여 $a < x < a^2$일 때, $\\log_a x$, $(\\log_a x)^2$, $x$, $\\log_a(\\log_a x)$의 대소를 옳게 비교한 것은?",
    "choices": [
      "$\\log_a x < (\\log_a x)^2 < x < \\log_a(\\log_a x)$",
      "$\\log_a(\\log_a x) < \\log_a x < (\\log_a x)^2 < x$",
      "$\\log_a(\\log_a x) < (\\log_a x)^2 < \\log_a x < x$",
      "$x < \\log_a(\\log_a x) < \\log_a x < (\\log_a x)^2$",
      "$\\log_a x < x < (\\log_a x)^2 < \\log_a(\\log_a x)$"
    ],
    "answer": "②",
    "solution": "$t = \\log_a x$라 하면 $a > 4 > 1$이고 $a < x < a^2$이므로 $1 < t < 2$이고 $x = a^t$이다.\n\n\n1. $1 < t < 2 < a$이므로 $0 = \\log_a 1 < \\log_a t < \\log_a a = 1 < t$, 즉 $\\log_a(\\log_a x) < \\log_a x$이다.\n2. $t > 1$이므로 $t < t^2$, 즉 $\\log_a x < (\\log_a x)^2$이다.\n3. $a > 4$이고 $1 < t < 2$이므로 $x = a^t > 4^1 = 4$, 반면 $(\\log_a x)^2 = t^2 < 4$이므로 $(\\log_a x)^2 < x$이다. 따라서 $\\log_a(\\log_a x) < \\log_a x < (\\log_a x)^2 < x$이므로 정답은 ②이다.",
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
    "difficultyReason": "네 식의 대소 비교에서 $a>4$ 조건을 $t^2<4<a^t$ 경계 비교에 활용하는 문항이다.",
    "primaryMethod": "$t=\\log_a x$($1<t<2$)로 치환해 $\\log_a t<1<t<t^2<4<a^t$ 부등식 사슬을 세운다.",
    "decisiveStep": "$t^2<4<a^t$를 비교해 $(\\log_a x)^2<x$를 확인한다.",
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
            "term": "대소비교",
            "src": "stem",
            "quote": "대소를 옳게 비교한 것은?"
          }
        ],
        "method": [
          {
            "term": "치환",
            "src": "solution",
            "quote": "t=\\log_a x"
          },
          {
            "term": "대소비교",
            "src": "solution",
            "quote": "\\log_a t<t<t^2<a^t"
          }
        ],
        "given": [
          {
            "term": "로그",
            "src": "stem",
            "quote": "\\log_a x, (\\log_a x)^2, x, \\log_a(\\log_a x)"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "a>4, a<x<a^2"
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
    "content": "함수 $y = \\dfrac{1}{3}\\sin\\left(4x + \\dfrac{\\pi}{5}\\right) - 1$의 최댓값을 $a$, 주기를 $b\\pi$라 할 때, $a + b$의 값은? (단, $a$, $b$는 상수이다.)",
    "choices": [
      "$-\\dfrac{1}{6}$",
      "$0$",
      "$\\dfrac{1}{6}$",
      "$\\dfrac{1}{3}$",
      "$\\dfrac{1}{2}$"
    ],
    "answer": "①",
    "solution": "$-1 \\le \\sin\\left(4x + \\dfrac{\\pi}{5}\\right) \\le 1$이므로 최댓값은 $$a = \\frac{1}{3} \\cdot 1 - 1 = -\\frac{2}{3}$$ 주기는 $\\dfrac{2\\pi}{4} = \\dfrac{1}{2}\\pi$이므로 $b = \\dfrac{1}{2}$이다. 따라서 $$a + b = -\\frac{2}{3} + \\frac{1}{2} = -\\frac{1}{6}$$ 따라서 정답은 ①이다.",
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
    "difficultyReason": "사인 함수의 최댓값과 주기 공식을 바로 적용하는 1단계 문항이다.",
    "primaryMethod": "사인 함수의 진폭과 수직 평행이동으로 최댓값 $a=-\\frac{2}{3}$을, $x$의 계수 $4$로 주기 $b\\pi=\\frac{\\pi}{2}$를 구해 더한다.",
    "decisiveStep": "$a=-\\frac{2}{3}, b=\\frac{1}{2}$에서 $a+b=-\\frac{1}{6}$을 계산한다.",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "그래프 변환",
      "l4": "주기·진폭"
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
            "term": "최댓값",
            "src": "solution",
            "quote": "a=\\frac{1}{3}-1=-\\frac{2}{3}"
          },
          {
            "term": "주기",
            "src": "solution",
            "quote": "\\frac{2\\pi}{4}=\\frac{1}{2}\\pi"
          }
        ],
        "given": [
          {
            "term": "삼각함수",
            "src": "stem",
            "quote": "y=\\frac{1}{3}\\sin(4x+\\frac{\\pi}{5})-1"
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
    "category": "삼각함수",
    "tags": [
      "H15-M1-07",
      "H15-M1-07-TRIGONOMETRIC_EQUATION",
      "H15-M1-07-TRIGONOMETRIC_EQUATION"
    ],
    "content": "$0 \\le x < \\pi$일 때, 방정식 $\\sin\\left(2x - \\dfrac{\\pi}{4}\\right) = -\\dfrac{\\sqrt{3}}{2}$의 모든 근의 합은?",
    "choices": [
      "$\\pi$",
      "$\\dfrac{5}{4}\\pi$",
      "$\\dfrac{3}{2}\\pi$",
      "$\\dfrac{7}{4}\\pi$",
      "$2\\pi$"
    ],
    "answer": "④",
    "solution": "$t = 2x - \\dfrac{\\pi}{4}$라 하면 $0 \\le x < \\pi$에서 $$-\\frac{\\pi}{4} \\le t < \\frac{7}{4}\\pi$$ 이 범위에서 $\\sin t = -\\dfrac{\\sqrt{3}}{2}$의 해는 $$t = \\frac{4}{3}\\pi,\\quad \\frac{5}{3}\\pi$$ 따라서 $2x - \\dfrac{\\pi}{4} = \\dfrac{4}{3}\\pi$ 또는 $2x - \\dfrac{\\pi}{4} = \\dfrac{5}{3}\\pi$이므로 두 근의 합은 $$\\frac{1}{2}\\left(\\frac{4}{3}\\pi + \\frac{\\pi}{4}\\right) + \\frac{1}{2}\\left(\\frac{5}{3}\\pi + \\frac{\\pi}{4}\\right) = \\frac{1}{2}\\left(3\\pi + \\frac{\\pi}{2}\\right) = \\frac{7}{4}\\pi$$ 따라서 정답은 ④이다.",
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
    "difficultyReason": "평행이동된 사인 방정식의 치환 구간에서 모든 근을 빠짐없이 찾아 합하는 문항이다.",
    "primaryMethod": "$t=2x-\\frac{\\pi}{4}$ 치환 구간 $[-\\frac{\\pi}{4}, \\frac{7}{4}\\pi)$에서 $\\sin t=-\\frac{\\sqrt{3}}{2}$의 두 해를 구해 $x$의 합을 계산한다.",
    "decisiveStep": "$t=\\frac{4}{3}\\pi, \\frac{5}{3}\\pi$가 모두 치환 구간에 속함을 확인해 합 $\\frac{7}{4}\\pi$를 얻는다.",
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
            "quote": "모든 근의 합은?"
          }
        ],
        "method": [
          {
            "term": "치환",
            "src": "solution",
            "quote": "t=2x-\\frac{\\pi}{4}"
          },
          {
            "term": "삼각방정식",
            "src": "solution",
            "quote": "\\sin t=-\\frac{\\sqrt{3}}{2}"
          }
        ],
        "given": [
          {
            "term": "삼각방정식",
            "src": "stem",
            "quote": "\\sin(2x-\\frac{\\pi}{4})=-\\frac{\\sqrt{3}}{2}"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "0\\le x<\\pi"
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
      "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION"
    ],
    "content": "반감기가 $250$년인 방사능 물질의 처음의 양을 $m_0$이라 할 때, $t$년 후 이 물질의 양 $m(t)$는 $$m(t) = m_0 \\times \\left(\\frac{1}{2}\\right)^{\\frac{t}{250}}$$ 인 관계가 성립한다. 현재 양이 $m$일 때, 이 물질의 양이 $\\dfrac{m}{8}$이 되는 것은 지금으로부터 몇 년 후인가?",
    "choices": [
      "$750$년 후",
      "$1000$년 후",
      "$1250$년 후",
      "$1500$년 후",
      "$1750$년 후"
    ],
    "answer": "①",
    "solution": "$m(t) = \\dfrac{m}{8}$을 대입하면 $$m \\times \\left(\\frac{1}{2}\\right)^{\\frac{t}{250}} = \\frac{m}{8} = m \\times \\left(\\frac{1}{2}\\right)^3$$ 따라서 $$\\frac{t}{250} = 3 \\implies t = 750$$ 즉, 지금으로부터 $750$년 후이므로 정답은 ①이다.",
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
    "difficultyReason": "반감기 지수 모형에서 $\\frac{1}{8}=(\\frac{1}{2})^3$을 비교해 시간을 구하는 실생활 문항이다.",
    "primaryMethod": "반감기 지수식 $m(1/2)^{t/250}=m/8$에서 밑을 $\\frac{1}{2}$로 통일해 $t$를 구한다.",
    "decisiveStep": "$\\frac{t}{250}=3\\implies t=750$을 계산한다.",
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
            "term": "값",
            "src": "stem",
            "quote": "몇 년 후인가?"
          }
        ],
        "method": [
          {
            "term": "지수방정식",
            "src": "solution",
            "quote": "(1/2)^{t/250}=(1/2)^3"
          }
        ],
        "given": [
          {
            "term": "지수",
            "src": "stem",
            "quote": "m(t)=m_0(1/2)^{t/250}"
          }
        ],
        "condition": [
          {
            "term": "조건",
            "src": "stem",
            "quote": "\\frac{m}{8}"
          }
        ]
      },
      "steps": []
    },
    "hold": "high2-math1-algebra.json에서 H2-M1-RPM-015의 subUnitKey가 null로 미지정됨",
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
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
    "conceptClusterKey": "LOGARITHMIC_FUNCTION_GRAPH",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
      "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION"
    ],
    "content": "정의역이 ${x \\mid 1 \\le x < 1000}$이고, 함숫값이 $\\log x$의 소수 부분인 함수를 $f(x)$라 하자. 함수 $y = f(x)$의 그래프와 직선 $y = 2 - \\dfrac{x}{2n}$가 서로 다른 두 점에서 만나도록 하는 자연수 $n$의 개수는?",
    "choices": [
      "$25$",
      "$27$",
      "$29$",
      "$31$",
      "$33$"
    ],
    "answer": "②",
    "solution": "$10^k \\le x < 10^{k+1}$ ($k = 0,\\ 1,\\ 2$)인 각 구간에서 $\\log x$의 소수 부분은 $f(x) = \\log x - k$이다. 각 구간에서 $f(x)$는 $0$에서 $1$ 미만까지 증가하고 직선 $y = 2 - \\dfrac{x}{2n}$은 감소하므로 교점은 많아야 $1$개이다. 구간 $[10^k,\\ 10^{k+1})$에서 교점이 생길 조건은 왼쪽 끝 $x = 10^k$에서 $2 - \\dfrac{10^k}{2n} \\ge 0$이고 오른쪽 끝 $x \\to 10^{k+1}$에서 $2 - \\dfrac{10^{k+1}}{2n} < 1$이어야 하므로 $$\\frac{10^k}{4} \\le n < \\frac{10^{k+1}}{2}$$ 각 구간별 자연수 $n$의 범위는:\n\n\n* $k = 0$ ($[1,\\ 10)$): $\\dfrac{1}{4} \\le n < 5 \\implies 1 \\le n \\le 4$\n* $k = 1$ ($[10,\\ 100)$): $\\dfrac{5}{2} \\le n < 50 \\implies 3 \\le n \\le 49$\n* $k = 2$ ($[100,\\ 1000)$): $25 \\le n < 500 \\implies 25 \\le n \\le 499$ 따라서 세 구간 중 정확히 두 구간에 속하는 자연수 $n$은:\n* $k = 0, 1$만 만족: $3 \\le n \\le 4$ ($2$개)\n* $k = 1, 2$만 만족: $25 \\le n \\le 49$ ($25$개) 총 $2 + 25 = 27$개이므로 정답은 ②이다.",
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
    "difficultyReason": "상용로그 소수 부분의 톱니형 그래프와 감쇄 직선이 정확히 두 구간에서만 교차하는 자연수 $n$을 세는 최고난도 문항이다.",
    "primaryMethod": "세 구간 $[10^k, 10^{k+1})$마다 $f(x)=\\log x-k$와 직선 $2-\\frac{x}{2n}$이 만날 조건 $\\frac{10^k}{4}\\le n<\\frac{10^{k+1}}{2}$을 구해 두 구간만 겹치는 $n$을 센다.",
    "decisiveStep": "$k=0,1$ 교집합 $\\{3,4\\}$($2$개)와 $k=1,2$ 교집합 $[25,49]$($25$개)를 더해 $27$개를 구한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 활용",
      "l4": "그래프 교점"
    },
    "crossConceptKeys": [
      "CC_LOG_DECIMAL_PART"
    ],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "개수",
            "src": "stem",
            "quote": "자연수 n의 개수는?"
          }
        ],
        "method": [
          {
            "term": "상용로그",
            "src": "solution",
            "quote": "f(x)=\\log x-k"
          },
          {
            "term": "교점",
            "src": "solution",
            "quote": "\\frac{10^k}{4}\\le n<\\frac{10^{k+1}}{2}"
          }
        ],
        "given": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "y=2-\\frac{x}{2n}"
          },
          {
            "term": "로그함수",
            "src": "stem",
            "quote": "함숫값이 \\log x의 소수 부분"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "1\\le x<1000"
          },
          {
            "term": "개수",
            "src": "stem",
            "quote": "서로 다른 두 점"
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
    "subUnit": "로그함수의 그래프"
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
      "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION"
    ],
    "content": "함수 $f(x)$를 $$f(x) = \\begin{cases} \\log_2(2x - 2) & (1 < x < 9) \\ (\\sqrt{2})^{13 - x} & (x \\ge 9) \\end{cases}$$ 라 하자. $t \\le x \\le t + 2$에서 함수 $f(x)$의 최댓값이 $4$가 되도록 하는 모든 자연수 $t$의 개수를 $a$, $s \\le x \\le s + 1$에서 함수 $f(x)$의 최솟값이 $1$이 되도록 하는 모든 실수 $s$의 값의 합을 $b$라 할 때, $a + b$의 값은? (단, $t > 1$, $s > 1$)",
    "choices": [
      "$13$",
      "$14$",
      "$15$",
      "$16$",
      "$17$"
    ],
    "answer": "⑤",
    "solution": "* $1 < x < 9$에서 $f(x) = \\log_2(2x - 2)$는 증가함수이고 $\\lim_{x \\to 9^-} f(x) = \\log_2 16 = 4$이다.\n* $x \\ge 9$에서 $f(x) = 2^{\\frac{13 - x}{2}}$은 감소함수이고 $f(9) = 2^2 = 4$이다. 따라서 $f(x)$는 $x = 9$에서 전체 최댓값 $4$를 갖는다.\n1. 구간 $[t,\\ t + 2]$에서 최댓값이 $4$이려면 $t \\le 9 \\le t + 2$, 즉 $7 \\le t \\le 9$이어야 하므로 자연수 $t$는 $7,\\ 8,\\ 9$의 $a = 3$개이다.\n2. $f(x) \\ge 1$인 범위를 구하면:\n   * $1 < x < 9$: $\\log_2(2x - 2) \\ge 1 \\iff 2x - 2 \\ge 2 \\iff x \\ge 2$\n   * $x \\ge 9$: $2^{\\frac{13 - x}{2}} \\ge 1 \\iff x \\le 13$ 즉, $f(x) \\ge 1$인 범위는 $[2,\\ 13]$이다. 구간 $[s,\\ s + 1]$에서 최솟값이 $1$이 되려면 구간이 $[2,\\ 13]$에 포함되면서 한쪽 끝점이 경계 $2$ 또는 $13$에 닿아야 하므로 $s = 2$ 또는 $s + 1 = 13$ ($s = 12$)이다. 따라서 $b = 2 + 12 = 14$이다. 그러므로 $a + b = 3 + 14 = 17$이므로 정답은 ⑤이다.",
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
    "difficultyReason": "로그 증가 구간과 지수 감소 구간이 만나는 봉우리 함수에서 이동 구간의 최대·최소 조건을 모두 해석하는 문항이다.",
    "primaryMethod": "구간별 단조성으로 $x=9$가 최댓값 $4$의 봉우리임을 확인해 $a=3$을 구하고, $f(x)\\ge 1$ 구간 $[2,13]$의 양 끝에서 $s=2, 12$를 찾는다.",
    "decisiveStep": "$7\\le t\\le 9$($a=3$)와 $s\\in\\{2,12\\}$($b=14$)를 더해 $17$을 얻는다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 활용",
      "l4": "최대·최소"
    },
    "crossConceptKeys": [
      "CC_LOGARITHMIC_FUNCTION_GRAPH"
    ],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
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
            "quote": "f(9)=4"
          },
          {
            "term": "최솟값",
            "src": "solution",
            "quote": "f(x)\\ge 1\\iff 2\\le x\\le 13"
          }
        ],
        "given": [
          {
            "term": "로그함수",
            "src": "stem",
            "quote": "\\log_2(2x-2)"
          },
          {
            "term": "지수함수",
            "src": "stem",
            "quote": "(\\sqrt{2})^{13-x}"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "t>1, s>1"
          }
        ]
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
    "content": "각 $\\theta$를 나타내는 동경과 각 $2\\theta$를 나타내는 동경이 $y$축에 대하여 대칭이고, 각 $\\theta$를 나타내는 동경과 각 $11\\theta$를 나타내는 동경이 $x$축에 대하여 대칭이다. 이 두 조건을 모두 만족시키는 $\\theta$의 값이 $\\dfrac{b}{a}\\pi$일 때, $a + b$의 값은? (단, $0 < \\theta < \\pi$이고, $a$, $b$는 서로소인 자연수이다.)",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "①",
    "solution": "1. $\\theta$와 $2\\theta$의 동경이 $y$축에 대하여 대칭이므로 ($k$는 정수) $$\\theta + 2\\theta = (2k + 1)\\pi \\implies \\theta = \\frac{2k + 1}{3}\\pi$$ $0 < \\theta < \\pi$이므로 가능한 $\\theta$는 $\\theta = \\dfrac{\\pi}{3}$뿐이다.\n2. $\\theta$와 $11\\theta$의 동경이 $x$축에 대하여 대칭이므로 ($m$은 정수) $$\\theta + 11\\theta = 2m\\pi \\implies \\theta = \\frac{m}{6}\\pi$$ $\\theta = \\dfrac{\\pi}{3} = \\dfrac{2}{6}\\pi$는 $m = 2$일 때 성립한다. 따라서 $\\theta = \\dfrac{\\pi}{3}$이므로 $a = 3$, $b = 1$이고 $a + b = 3 + 1 = 4$이다. 따라서 정답은 ①이다.",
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
    "difficultyReason": "두 동경의 $y$축·$x$축 대칭 관계식을 연립해 $(0, \\pi)$의 각을 확정하는 문항이다.",
    "primaryMethod": "$y$축 대칭 조건 $\\theta+2\\theta=(2k+1)\\pi$와 $x$축 대칭 조건 $\\theta+11\\theta=2m\\pi$를 $(0,\\pi)$에서 연립한다.",
    "decisiveStep": "$3\\theta=(2k+1)\\pi$에서 유일 후보 $\\theta=\\frac{\\pi}{3}$을 찾고 $12\\theta=4\\pi$ 성립을 확인한다.",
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
            "term": "일반각",
            "src": "solution",
            "quote": "\\theta+2\\theta=(2k+1)\\pi, \\theta+11\\theta=2m\\pi"
          }
        ],
        "given": [
          {
            "term": "일반각",
            "src": "stem",
            "quote": "\\theta, 2\\theta, 11\\theta"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "0<\\theta<\\pi"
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
    "content": "함수 $h(x) = 4 + 2\\cos\\left(\\dfrac{\\pi}{2}(x - 3)\\right)$에 대하여 $5 \\le x \\le 8$일 때, $h(x)$는 $x = a$에서 최댓값 $b$, $x = c$에서 최솟값 $d$를 갖는다. 이때 $ad + bc$의 값은? (단, $a$, $b$, $c$, $d$는 상수이다.)",
    "choices": [
      "$36$",
      "$40$",
      "$44$",
      "$48$",
      "$52$"
    ],
    "answer": "③",
    "solution": "$t = \\dfrac{\\pi}{2}(x - 3)$이라 하면 $5 \\le x \\le 8$에서 $$\\pi \\le t \\le \\frac{5}{2}\\pi$$ 이 구간에서 $\\cos t$는:\n\n\n* $t = 2\\pi$, 즉 $\\dfrac{\\pi}{2}(x - 3) = 2\\pi \\implies x = 7$일 때 최댓값 $1$을 가지므로 $a = 7$, $b = 4 + 2(1) = 6$\n* $t = \\pi$, 즉 $\\dfrac{\\pi}{2}(x - 3) = \\pi \\implies x = 5$일 때 최솟값 $-1$을 가지므로 $c = 5$, $d = 4 + 2(-1) = 2$ 따라서 $$ad + bc = 7 \\times 2 + 6 \\times 5 = 14 + 30 = 44$$ 따라서 정답은 ③이다.",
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
    "difficultyReason": "평행이동된 코사인 함수의 닫힌구간 최대·최소 위치와 값을 모두 구해 식을 계산하는 문항이다.",
    "primaryMethod": "$t=\\frac{\\pi}{2}(x-3)$ 치환 구간 $[\\pi, \\frac{5}{2}\\pi]$에서 $\\cos t$가 $1$과 $-1$이 되는 $x$와 함숫값을 구한다.",
    "decisiveStep": "$t=2\\pi$($a=7, b=6$)와 $t=\\pi$($c=5, d=2$)를 구해 $ad+bc=44$를 계산한다.",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "그래프 활용",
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
            "quote": "ad+bc의 값은?"
          }
        ],
        "method": [
          {
            "term": "치환",
            "src": "solution",
            "quote": "t=\\frac{\\pi}{2}(x-3)"
          },
          {
            "term": "최댓값",
            "src": "solution",
            "quote": "a=7, b=6"
          },
          {
            "term": "최솟값",
            "src": "solution",
            "quote": "c=5, d=2"
          }
        ],
        "given": [
          {
            "term": "삼각함수",
            "src": "stem",
            "quote": "h(x)=4+2\\cos(\\frac{\\pi}{2}(x-3))"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "5\\le x\\le 8"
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
    "content": "[주관식1 (서술형)] 각 $\\theta$가 $\\sin\\theta + \\cos\\theta = \\dfrac{\\sqrt{5}}{3}$을 만족시킬 때, $\\sin^6\\theta - \\cos^6\\theta$의 값을 구하고, 그 과정을 서술하시오. (단, $\\dfrac{3}{2}\\pi < \\theta < 2\\pi$이다.)",
    "choices": [],
    "answer": "$-\\dfrac{77\\sqrt{65}}{729}$",
    "solution": "$\\sin\\theta + \\cos\\theta = \\dfrac{\\sqrt{5}}{3}$의 양변을 제곱하면 $$\\sin^2\\theta + 2\\sin\\theta\\cos\\theta + \\cos^2\\theta = \\frac{5}{9} \\implies 1 + 2\\sin\\theta\\cos\\theta = \\frac{5}{9}$$ 따라서 $\\sin\\theta\\cos\\theta = -\\dfrac{2}{9}$이다. 이제 $(\\sin\\theta - \\cos\\theta)^2$을 구하면 $$(\\sin\\theta - \\cos\\theta)^2 = 1 - 2\\sin\\theta\\cos\\theta = 1 + \\frac{4}{9} = \\frac{13}{9}$$ $\\dfrac{3}{2}\\pi < \\theta < 2\\pi$는 제$4$사분면이므로 $\\sin\\theta < 0$, $\\cos\\theta > 0$이고 따라서 $\\sin\\theta - \\cos\\theta < 0$이다. 즉, $$\\sin\\theta - \\cos\\theta = -\\frac{\\sqrt{13}}{3}$$ 따라서 $\\sin^2\\theta - \\cos^2\\theta = (\\sin\\theta + \\cos\\theta)(\\sin\\theta - \\cos\\theta) = \\dfrac{\\sqrt{5}}{3}\\left(-\\dfrac{\\sqrt{13}}{3}\\right) = -\\dfrac{\\sqrt{65}}{9}$이다. 한편 $$\\sin^4\\theta + \\sin^2\\theta\\cos^2\\theta + \\cos^4\\theta = (\\sin^2\\theta + \\cos^2\\theta)^2 - \\sin^2\\theta\\cos^2\\theta = 1 - \\left(-\\frac{2}{9}\\right)^2 = 1 - \\frac{4}{81} = \\frac{77}{81}$$ 이므로 구하는 값은 $$\\begin{aligned} \\sin^6\\theta - \\cos^6\\theta &= (\\sin^2\\theta - \\cos^2\\theta)(\\sin^4\\theta + \\sin^2\\theta\\cos^2\\theta + \\cos^4\\theta) \\\\ &= -\\frac{\\sqrt{65}}{9} \\times \\frac{77}{81} = -\\frac{77\\sqrt{65}}{729} \\end{aligned}$$",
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
    "difficultyReason": "합에서 곱·차를 역산하고 제4사분면 부호 판정 후 $6$제곱 차 인수분해 공식까지 연결하는 서술형 문항이다.",
    "primaryMethod": "$\\sin\\theta\\cos\\theta=-\\frac{2}{9}$와 제4사분면 부호로 $\\sin\\theta-\\cos\\theta=-\\frac{\\sqrt{13}}{3}$을 구한 뒤 세제곱 차 공식으로 $\\sin^6\\theta-\\cos^6\\theta$를 전개한다.",
    "decisiveStep": "$(\\sin^2\\theta-\\cos^2\\theta)(1-\\sin^2\\theta\\cos^2\\theta)$에 값을 대입해 $-\\frac{77\\sqrt{65}}{729}$를 구한다.",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 성질",
      "l4": "삼각함수 관계"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "\\sin^6\\theta-\\cos^6\\theta의 값을 구하고"
          }
        ],
        "method": [
          {
            "term": "삼각함수의상호관계",
            "src": "solution",
            "quote": "\\sin^2\\theta+\\cos^2\\theta=1"
          },
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "(\\sin^2\\theta-\\cos^2\\theta)(1-\\sin^2\\theta\\cos^2\\theta)"
          }
        ],
        "given": [
          {
            "term": "삼각함수",
            "src": "stem",
            "quote": "\\sin\\theta+\\cos\\theta=\\frac{\\sqrt{5}}{3}"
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
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-EXPONENT_LOG_APPLICATION"
    ],
    "content": "[주관식2 (서술형)] 네 양수 $x$, $y$, $z$, $a$가 다음 조건을 만족시킬 때, $a^2$의 값을 구하고, 그 과정을 서술하시오.\n\n\n* (가) $2^x = 5^y = a^z$\n* (나) $\\log 2 + \\log xy - \\log(2x - y) = \\log z$",
    "choices": [],
    "answer": "$\\dfrac{25}{2}$",
    "solution": "조건 (나)를 로그의 성질로 정리하면 ($2x - y > 0$) $$\\log\\frac{2xy}{2x - y} = \\log z \\implies z = \\frac{2xy}{2x - y}$$ 양변의 역수를 취하면 $$\\frac{1}{z} = \\frac{2x - y}{2xy} = \\frac{1}{y} - \\frac{1}{2x}$$ 한편 조건 (가)에서 $2^x = 5^y = a^z = K$ ($K > 0$, $K \\neq 1$)라 두면 $$2 = K^{\\frac{1}{x}},\\quad 5 = K^{\\frac{1}{y}},\\quad a = K^{\\frac{1}{z}}$$ 따라서 $$a = K^{\\frac{1}{z}} = K^{\\frac{1}{y} - \\frac{1}{2x}} = \\frac{K^{\\frac{1}{y}}}{\\left(K^{\\frac{1}{x}}\\right)^{\\frac{1}{2}}} = \\frac{5}{\\sqrt{2}}$$ 그러므로 $$a^2 = \\left(\\frac{5}{\\sqrt{2}}\\right)^2 = \\frac{25}{2}$$",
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
    "difficultyReason": "로그 성질로 만든 역수 관계식을 연립 지수 조건 $2^x=5^y=a^z=K$에 연결하는 서술형 문항이다.",
    "primaryMethod": "로그식에서 $\\frac{1}{z}=\\frac{1}{y}-\\frac{1}{2x}$를 끌어낸 뒤, $2^x=5^y=a^z=K$의 지수 역수로 $a=\\frac{5}{\\sqrt{2}}$를 구한다.",
    "decisiveStep": "$\\frac{1}{z}=\\frac{1}{y}-\\frac{1}{2x}$를 지수 $K^{1/z}$에 대입해 $a^2=\\frac{25}{2}$를 얻는다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "밑의 변환"
    },
    "crossConceptKeys": [
      "CC_EXPONENT_RULES"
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
            "quote": "a^2의 값을 구하고"
          }
        ],
        "method": [
          {
            "term": "로그",
            "src": "solution",
            "quote": "\\frac{1}{z}=\\frac{1}{y}-\\frac{1}{2x}"
          },
          {
            "term": "지수법칙",
            "src": "solution",
            "quote": "a=\\frac{5}{\\sqrt{2}}"
          }
        ],
        "given": [
          {
            "term": "지수",
            "src": "stem",
            "quote": "2^x=5^y=a^z"
          },
          {
            "term": "로그",
            "src": "stem",
            "quote": "\\log 2+\\log xy-\\log(2x-y)=\\log z"
          }
        ],
        "condition": [
          {
            "term": "양수",
            "src": "stem",
            "quote": "네 양수 x, y, z, a"
          }
        ]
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
      "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION"
    ],
    "content": "[주관식3 (서술형)] 두 정수 $a$, $n$에 대하여 직선 $y = n$이 두 함수 $f(x) = 2^{x - 1} + a$, $g(x) = -2^x - \\dfrac{a}{2} + 12$의 그래프와 모두 만나도록 하는 정수 $n$의 개수가 $4$일 때, $n$의 최솟값을 $b$, 최댓값을 $c$라 하자. 좌표평면에서 두 곡선 $y = f(x)$, $y = g(x)$와 두 직선 $x = b$, $x = c$로 둘러싸인 영역의 내부 또는 그 경계에 포함되고 $x$좌표와 $y$좌표가 모두 정수인 점의 개수를 구하고, 그 과정을 서술하시오. (단, $a$, $b$, $c$는 상수이다.)",
    "choices": [],
    "answer": "$1424$",
    "solution": "직선 $y = n$이 $f(x) = 2^{x - 1} + a$의 그래프와 만나려면 $n > a$여야 하고, $g(x) = -2^x - \\dfrac{a}{2} + 12$의 그래프와 만나려면 $n < 12 - \\dfrac{a}{2}$여야 한다. 즉, 정수 $n$의 범위는 $$a < n < 12 - \\frac{a}{2}$$ 이 범위를 만족시키는 정수 $n$의 개수가 $4$개이려면:\n\n\n* $a = 4$일 때: $4 < n < 10$에서 $5,\\ 6,\\ 7,\\ 8,\\ 9$의 $5$개\n* $a = 5$일 때: $5 < n < 9.5$에서 $6,\\ 7,\\ 8,\\ 9$의 $4$개 (성립)\n* $a = 6$일 때: $6 < n < 9$에서 $7,\\ 8$의 $2$개 따라서 $a = 5$이고, $n \\in {6,\\ 7,\\ 8,\\ 9}$이므로 최솟값 $b = 6$, 최댓값 $c = 9$이다. 이제 $6 \\le x \\le 9$에서 두 곡선 $y = f(x) = 2^{x - 1} + 5$와 $y = g(x) = -2^x + 9.5$로 둘러싸인 영역의 정수점 $(x,\\ y)$의 개수를 각 정수 $x$별로 세면:\n* $x = 6$: $g(6) = -64 + 9.5 = -54.5$, $f(6) = 32 + 5 = 37 \\implies -54 \\le y \\le 37$ ($92$개)\n* $x = 7$: $g(7) = -128 + 9.5 = -118.5$, $f(7) = 64 + 5 = 69 \\implies -118 \\le y \\le 69$ ($188$개)\n* $x = 8$: $g(8) = -256 + 9.5 = -246.5$, $f(8) = 128 + 5 = 133 \\implies -246 \\le y \\le 133$ ($380$개)\n* $x = 9$: $g(9) = -512 + 9.5 = -502.5$, $f(9) = 256 + 5 = 261 \\implies -502 \\le y \\le 261$ ($764$개) 따라서 구하는 점의 총 개수는 $$92 + 188 + 380 + 764 = 1424$$",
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
    "difficultyReason": "두 지수함수 점근선으로 정수 파라미터 $a$를 결정한 뒤 경계 포함 격자점 개수를 $x$좌표별로 정확히 합산하는 최고난도 서술형이다.",
    "primaryMethod": "두 지수함수의 치역 교집합 $a<n<12-\\frac{a}{2}$에서 정수 $4$개가 되는 $a=5, b=6, c=9$를 확정한 뒤 $x=6\\sim 9$별 정수 $y$ 개수를 합산한다.",
    "decisiveStep": "$x=6,7,8,9$ 각각의 경계 $g(x)\\le y\\le f(x)$ 속 정수 $92, 188, 380, 764$개를 더해 $1424$를 구한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 그래프",
      "l4": "평행이동"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "개수",
            "src": "stem",
            "quote": "점의 개수를 구하고"
          }
        ],
        "method": [
          {
            "term": "점근선",
            "src": "solution",
            "quote": "a<n<12-\\frac{a}{2}"
          },
          {
            "term": "개수",
            "src": "solution",
            "quote": "92+188+380+764=1424"
          }
        ],
        "given": [
          {
            "term": "지수함수",
            "src": "stem",
            "quote": "f(x)=2^{x-1}+a, g(x)=-2^x-\\frac{a}{2}+12"
          },
          {
            "term": "직선",
            "src": "stem",
            "quote": "y=n, x=b, x=c"
          }
        ],
        "condition": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "두 정수 a, n"
          },
          {
            "term": "개수",
            "src": "stem",
            "quote": "정수 n의 개수가 4"
          }
        ]
      },
      "steps": []
    },
    "hold": "high2-math1-algebra.json에서 H2-M1-RPM-014의 subUnitKey가 null로 미지정됨",
    "rpmPrimaryRecordId": "H2-M1-RPM-020",
    "problemTypeKey": "PT_FUNCTION_GRAPH_GEOMETRY",
    "templateKey": "TPL_FUNCTION_GRAPH_GEOMETRY_LATTICE",
    "standardUnit": "지수함수",
    "standardUnitOrder": 3,
    "subUnit": "지수함수의 활용"
  }
];
