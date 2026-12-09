window.examTitle = "24_팔마고_1학기_중간_고1_유사";
window.examDisplayTitle = "24_팔마고_1학기_중간_고1_유사";

window.questionBank = [
  {
    "id": 1,
    "sourceQid": "Q01",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "questionType": "객관식",
    "score": 3.5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-01",
    "subUnitKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "",
    "category": "다항식의 연산",
    "tags": [
      "H15-SA-01",
      "H15-SA-01-POLYNOMIAL_BASIC"
    ],
    "content": "두 다항식 $A=2x^2-5x+3$, $B=-4x^2+4x-1$에 대하여 $2A+B$의 $x$의 계수를 구하시오.",
    "choices": [
      "$-3$",
      "$-4$",
      "$-5$",
      "$-6$",
      "$-7$"
    ],
    "answer": "④",
    "solution": "$$2A+B=2(2x^2-5x+3)+(-4x^2+4x-1)=(4x^2-10x+6)+(-4x^2+4x-1)=-6x+5$$ 따라서 $x$의 계수는 $-6$이고, 정답은 ④이다.",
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
    "difficultyReason": "이차다항식의 일차결합 2A+B를 전개·정리해 x의 계수를 읽는 1단계 기초 문항이다.",
    "level": "하",
    "primaryMethod": "다항식 A에 2를 곱한 뒤 B와 동류항끼리 더하여 x의 계수를 읽는다.",
    "decisiveStep": "2A+B=-6x+5에서 x의 계수 -6을 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 덧셈과 뺄셈",
      "l4": "다항식의 덧셈·뺄셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
      "templateKey": "TPL_H1_POLY_OPERATION_DIRECT",
      "why": "high1.json H1-RPM-002(DIRECT_ACTIVE): 다항식의 덧셈과 뺄셈/다항식의 덧셈·뺄셈"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "topic": "다항식의덧셈",
      "task": "계수구하기",
      "given": "두이차다항식",
      "condition": "NONE"
    },
    "hold": "",
    "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
    "templateKey": "TPL_H1_POLY_OPERATION_DIRECT",
    "rpmPrimaryRecordId": "H1-RPM-002",
    "subUnit": "다항식의 기본 연산",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "다항식의 연산",
    "standardUnitOrder": 1
  },
  {
    "id": 2,
    "sourceQid": "Q02",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "questionType": "객관식",
    "score": 3.5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "",
    "category": "이차방정식과 이차함수",
    "tags": [
      "H15-SA-05",
      "H15-SA-05-EQUATION_FUNCTION_RELATION"
    ],
    "content": "다음 중 이차함수 $y=x^2-6x+9$의 그래프와 $x$축의 위치 관계, 그리고 직선 $y=-2x+6$과의 위치 관계가 바르게 짝지어진 것을 고르시오.",
    "choices": [
      "접한다. / 접한다.",
      "접한다. / 서로 다른 두 점에서 만난다.",
      "접한다. / 만나지 않는다.",
      "서로 다른 두 점에서 만난다. / 접한다.",
      "만나지 않는다. / 서로 다른 두 점에서 만난다."
    ],
    "answer": "②",
    "solution": "1. $x$축과의 위치 관계: $y=x^2-6x+9=(x-3)^2$이므로 $x=3$에서 중근을 갖고, $x$축에 접한다.\n2. 직선 $y=-2x+6$과의 위치 관계: $$x^2-6x+9=-2x+6 \\implies x^2-4x+3=(x-1)(x-3)=0$$ 서로 다른 두 실근 $x=1, 3$을 가지므로 서로 다른 두 점에서 만난다. 따라서 정답은 ②이다.",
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
    "difficultyReason": "이차함수와 x축·직선의 위치관계를 각각 방정식의 근 개수로 판별하는 2단계 문항이다.",
    "level": "하",
    "primaryMethod": "x축과의 교점 방정식 (x-3)^2=0과 직선과의 연립방정식 x^2-4x+3=0의 실근 개수를 각각 판별한다.",
    "decisiveStep": "x축과는 중근(접한다), 직선과는 두 실근(서로 다른 두 점에서 만난다)임을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "교점 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "high1.json H1-RPM-035(DIRECT_ACTIVE): 직선과 포물선/교점 개수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "topic": "이차함수와직선의위치관계",
      "task": "위치관계짝짓기",
      "given": "이차함수와직선",
      "condition": "NONE"
    },
    "hold": "",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
    "rpmPrimaryRecordId": "H1-RPM-035",
    "subUnit": "이차방정식과 이차함수의 관계",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "이차방정식",
    "standardUnitOrder": 5
  },
  {
    "id": 3,
    "sourceQid": "Q03",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "questionType": "객관식",
    "score": 3.5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-IDENTITY",
    "conceptClusterKey": "",
    "category": "항등식과 나머지정리",
    "tags": [
      "H15-SA-02",
      "H15-SA-02-IDENTITY"
    ],
    "content": "등식 $a(x-3y)+b(x+y)=8x+2y$가 임의의 실수 $x$, $y$에 대하여 성립할 때, $a+5b$의 값을 구하시오. (단, $a$, $b$는 실수)",
    "choices": [
      "$34$",
      "$32$",
      "$30$",
      "$28$",
      "$26$"
    ],
    "answer": "①",
    "solution": "좌변을 $x$, $y$에 대하여 정리하면 $$(a+b)x+(-3a+b)y=8x+2y$$ 임의의 실수 $x, y$에 대하여 성립하므로 계수를 비교하면 $$a+b=8, \\quad -3a+b=2$$ 두 식을 빼면 $4a=6 \\implies a=\\dfrac{3}{2}$이고, $b=8-\\dfrac{3}{2}=\\dfrac{13}{2}$이다. 따라서 $$a+5b=\\dfrac{3}{2}+5\\cdot\\dfrac{13}{2}=\\dfrac{68}{2}=34$$ 정답은 ①이다.",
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
    "difficultyReason": "이변수 항등식의 계수비교로 일차연립방정식을 풀어 식의 값을 구하는 2단계 문항이다.",
    "level": "하",
    "primaryMethod": "좌변을 x, y로 묶어 이변수 항등식 계수비교법으로 a+b=8, -3a+b=2를 연립한다.",
    "decisiveStep": "a=3/2, b=13/2를 구해 a+5b=34를 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "항등식",
      "l4": "미정계수법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
      "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE",
      "why": "high1.json H1-RPM-007(DIRECT_ACTIVE): 항등식/미정계수법"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "topic": "항등식",
      "task": "식의값구하기",
      "given": "이변수일차항등식",
      "condition": "항등식조건"
    },
    "hold": "",
    "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
    "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE",
    "rpmPrimaryRecordId": "H1-RPM-007",
    "subUnit": "항등식과 계수비교",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "항등식과 나머지정리",
    "standardUnitOrder": 2
  },
  {
    "id": 4,
    "sourceQid": "Q04",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "questionType": "객관식",
    "score": 3.7,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_ROOT",
    "conceptClusterKey": "",
    "category": "이차방정식",
    "tags": [
      "H15-SA-04",
      "H15-SA-04-COMPLEX_ROOT"
    ],
    "content": "복소수 $2-i$를 한 근으로 하고 $x^2$의 계수가 $1$인 이차방정식을 구하시오. (단, 이차방정식의 모든 계수는 실수이고, $i=\\sqrt{-1}$이다.)",
    "choices": [
      "$x^2+4x+5=0$",
      "$x^2-4x+3=0$",
      "$x^2-2x+5=0$",
      "$x^2+4x-5=0$",
      "$x^2-4x+5=0$"
    ],
    "answer": "⑤",
    "solution": "이차방정식의 모든 계수가 실수이고 한 허근이 $2-i$이므로 다른 한 근은 켤레복소수 $2+i$이다. 두 근의 합은 $(2-i)+(2+i)=4$, 두 근의 곱은 $(2-i)(2+i)=4+1=5$이므로 구하는 이차방정식은 $$x^2-4x+5=0$$ 따라서 정답은 ⑤이다.",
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
    "difficultyReason": "켤레근 성질과 근과 계수의 관계를 연결해 이차방정식을 세우는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "실수 계수 이차방정식의 켤레근 2+i를 구하고 두 근의 합 4와 곱 5로 방정식을 작성한다.",
    "decisiveStep": "합 4, 곱 5에서 x^2-4x+5=0을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "복소수 근",
      "l4": "계수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
      "templateKey": null,
      "why": "high1.json H1-RPM-032(FAMILY_BINDING_GAP): 복소수 근/계수 조건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "topic": "이차방정식의켤레근",
      "task": "이차방정식작성",
      "given": "한허근과실계수조건",
      "condition": "실수계수"
    },
    "hold": "BINDING_GAP",
    "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
    "templateKey": "TPL_H1_COMPLEX_CONJUGATE_ROOT_EQUATION",
    "rpmPrimaryRecordId": "H1-RPM-032",
    "subUnit": "복소수와 이차방정식",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "복소수",
    "standardUnitOrder": 4
  },
  {
    "id": 5,
    "sourceQid": "Q05",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "questionType": "객관식",
    "score": 3.7,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": "",
    "category": "복소수",
    "tags": [
      "H15-SA-04",
      "H15-SA-04-COMPLEX_OPERATION"
    ],
    "content": "$\\sqrt{3}\\div\\sqrt{-3}+\\sqrt{-3}\\sqrt{-3}+\\dfrac{\\sqrt{-27}}{\\sqrt{-3}}=a+bi$일 때, 실수 $a$, $b$에 대하여 $a-b$의 값을 구하시오. (단, $i=\\sqrt{-1}$)",
    "choices": [
      "$-1$",
      "$0$",
      "$1$",
      "$2$",
      "$3$"
    ],
    "answer": "③",
    "solution": "$\\sqrt{-3}=\\sqrt{3}i$, $\\sqrt{-27}=3\\sqrt{3}i$이므로 $$\\begin{aligned} \\sqrt{3}\\div\\sqrt{-3} &= \\dfrac{\\sqrt{3}}{\\sqrt{3}i}=\\dfrac{1}{i}=-i \\\\ \\sqrt{-3}\\sqrt{-3} &= (\\sqrt{3}i)^2=-3 \\\\ \\dfrac{\\sqrt{-27}}{\\sqrt{-3}} &= \\dfrac{3\\sqrt{3}i}{\\sqrt{3}i}=3 \\end{aligned}$$ 따라서 좌변은 $-i-3+3=-i$이므로 $a=0$, $b=-1$이고, $a-b=0-(-1)=1$이다. 정답은 ③이다.",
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
    "difficultyReason": "음수의 제곱근 사칙연산 부호 규칙을 적용하고 복소수 상등으로 값을 구하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "음수의 제곱근을 i로 표현하여 나눗셈·곱셈을 계산한 뒤 실수부와 허수부를 비교한다.",
    "decisiveStep": "-i-3+3=-i에서 a=0, b=-1을 얻어 a-b=1을 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "복소수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
      "templateKey": "TPL_H1_COMPLEX_REAL_IMAG_CONSTRAINT",
      "why": "high1.json H1-RPM-026(DIRECT_ACTIVE): i의 거듭제곱/복소수 조건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "topic": "음수의제곱근",
      "task": "식의값구하기",
      "given": "음수의제곱근사칙식",
      "condition": "실수조건"
    },
    "hold": "",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "templateKey": "TPL_H1_COMPLEX_OPERATION_NEGATIVE_ROOT",
    "rpmPrimaryRecordId": "H1-RPM-023",
    "subUnit": "복소수의 계산",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "복소수",
    "standardUnitOrder": 4
  },
  {
    "id": 6,
    "sourceQid": "Q06",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "questionType": "객관식",
    "score": 3.7,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-01",
    "subUnitKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "",
    "category": "다항식의 연산",
    "tags": [
      "H15-SA-01",
      "H15-SA-01-POLYNOMIAL_BASIC"
    ],
    "content": "$(x-1)^3(3x+2)$를 전개한 식에서 $x^2$의 계수를 구하시오.",
    "choices": [
      "$0$",
      "$3$",
      "$6$",
      "$9$",
      "$12$"
    ],
    "answer": "②",
    "solution": "$(x-1)^3=x^3-3x^2+3x-1$이므로 $(x^3-3x^2+3x-1)(3x+2)$에서 $x^2$항은 $$(-3x^2)\\cdot 2+(3x)\\cdot(3x)=-6x^2+9x^2=3x^2$$ 따라서 $x^2$의 계수는 $3$이고, 정답은 ②이다.",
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
    "difficultyReason": "삼차 전개식과 일차식의 곱에서 특정 차수 항만 선택해 계산하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "(x-1)^3을 전개한 뒤 (3x+2)와 곱했을 때 x^2항이 되는 항쌍만 추려 계수를 합산한다.",
    "decisiveStep": "(-3)*2+3*3=3으로 x^2의 계수를 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 덧셈과 뺄셈",
      "l4": "차수·계수 정리"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
      "templateKey": "TPL_H1_POLY_OPERATION_DIRECT",
      "why": "high1.json H1-RPM-001(DIRECT_ACTIVE): 다항식의 덧셈과 뺄셈/차수·계수 정리"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "topic": "다항식의전개",
      "task": "계수구하기",
      "given": "다항식곱",
      "condition": "NONE"
    },
    "hold": "",
    "rpmPrimaryRecordId": "H1-RPM-004",
    "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
    "templateKey": "TPL_H1_POLY_OPERATION_DIRECT",
    "subUnit": "다항식의 기본 연산",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "다항식의 연산",
    "standardUnitOrder": 1
  },
  {
    "id": 7,
    "sourceQid": "Q07",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "questionType": "객관식",
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-06",
    "subUnitKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "conceptClusterKey": "",
    "category": "이차방정식",
    "tags": [
      "H15-SA-06",
      "H15-SA-06-ROOT_COEFFICIENT_RELATION"
    ],
    "content": "이차방정식 $2x^2-5x+4=0$의 두 근을 $\\alpha$, $\\beta$라 할 때, $\\alpha^3+\\beta^3$의 값을 구하시오.",
    "choices": [
      "$-\\dfrac{5}{8}$",
      "$\\dfrac{1}{8}$",
      "$\\dfrac{3}{8}$",
      "$\\dfrac{5}{8}$",
      "$\\dfrac{15}{8}$"
    ],
    "answer": "④",
    "solution": "근과 계수의 관계에 의하여 $\\alpha+\\beta=\\dfrac{5}{2}$, $\\alpha\\beta=2$이다. 곱셈 공식의 변형을 이용하면 $$\\alpha^3+\\beta^3=(\\alpha+\\beta)^3-3\\alpha\\beta(\\alpha+\\beta)=\\left(\\dfrac{5}{2}\\right)^3-3(2)\\left(\\dfrac{5}{2}\\right)=\\dfrac{125}{8}-15=\\dfrac{5}{8}$$ 따라서 정답은 ④이다.",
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
    "difficultyReason": "분수 형태의 근과 계수를 세제곱 합 변형식에 대입해 통분 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "근과 계수의 관계로 합 5/2와 곱 2를 구한 뒤 세제곱 합 변형식 (alpha+beta)^3-3alpha*beta(alpha+beta)에 대입한다.",
    "decisiveStep": "125/8-15=5/8을 정확히 통분해 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근으로 방정식 구성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_TRANSFORMED_ROOT",
      "why": "high1.json H1-RPM-030(DIRECT_BINDING_GAP): 근과 계수의 관계/근으로 방정식 구성"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "topic": "근과계수의관계",
      "task": "세제곱합구하기",
      "given": "이차방정식과두근",
      "condition": "NONE"
    },
    "hold": "BINDING_GAP",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE",
    "rpmPrimaryRecordId": "H1-RPM-029",
    "subUnit": "근과 계수의 관계",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "이차방정식의 근과 계수",
    "standardUnitOrder": 6
  },
  {
    "id": 8,
    "sourceQid": "Q08",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "questionType": "객관식",
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONDITION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-01",
    "subUnitKey": "H15-SA-01-POLYNOMIAL_DIVISION",
    "conceptClusterKey": "",
    "category": "복소수",
    "tags": [
      "H15-SA-04",
      "H15-SA-04-COMPLEX_OPERATION"
    ],
    "content": "다음 중 항상 옳은 것은?",
    "choices": [
      "다항식 $P(x)$를 $(x-2)^2$으로 나눈 나머지가 $5$이면 $P(x)$를 $x-2$로 나눈 나머지도 $5$이다.",
      "다항식 $P(x)$를 $x^2+x+1$로 나눈 몫이 $x-2$, 나머지가 $x+1$일 때, $P(x)$를 $x-2$로 나눈 나머지는 $x+1$이다.",
      "허수단위 $i$에 대하여 $i^{2026}=1$이다.",
      "복소수 $z$와 그 켤레복소수 $\\bar{z}$에 대하여 $z=-\\bar{z}$이면 $z$는 순허수이다.",
      "어떤 이차함수가 $x=2$일 때 최댓값 $5$를 가지면 이 이차함수의 식은 $y=(x-2)^2+5$이다."
    ],
    "answer": "①",
    "solution": "① $P(x)=(x-2)^2Q(x)+5$이므로 $x=2$를 대입하면 $P(2)=5$이고, $x-2$로 나눈 나머지도 $5$이다. (참)\n\n② $P(x)=(x^2+x+1)(x-2)+x+1=(x-2)(x^2+x+2)+3$이므로 $x-2$로 나눈 나머지는 상수 $3$이다. (거짓)\n\n③ $2026=4\\times 506+2$이므로 $i^{2026}=i^2=-1$이다. (거짓)\n\n④ $z=0$이면 $z=-\\bar{z}$를 만족하지만 순허수가 아니다. (거짓)\n\n⑤ 최댓값이 존재하려면 위로 볼록해야 하므로 이차항의 계수가 음수여야 한다. (거짓)\n\n따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "medium",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다항식 나눗셈·복소수·이차함수의 핵심 개념 함정들을 5개 선지에서 모두 판별하는 3단계 문항이다.",
    "level": "상",
    "primaryMethod": "나머지정리, i의 거듭제곱 주기, 복소수 0 반례, 이차함수의 볼록성을 5개 선지에 각각 적용해 판별한다.",
    "decisiveStep": "P(x)=(x-2)^2Q(x)+5에서 P(2)=5임을 확인하고 나머지 4개 선지의 오류를 가려낸다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "주기성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
      "templateKey": "TPL_H1_COMPLEX_I_PERIOD",
      "why": "high1.json H1-RPM-025(DIRECT_ACTIVE): i의 거듭제곱/주기성"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "topic": "나머지정리와복소수",
      "task": "참인명제고르기",
      "given": "개념명제5개",
      "condition": "NONE"
    },
    "hold": "",
    "problemTypeKey": "PT_H1_POLY_DIVISION",
    "templateKey": "TPL_H1_POLY_DIVISION_IDENTITY",
    "rpmPrimaryRecordId": "H1-RPM-006",
    "subUnit": "다항식의 나눗셈",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "다항식의 연산",
    "standardUnitOrder": 1
  },
  {
    "id": 9,
    "sourceQid": "Q09",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "questionType": "객관식",
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": "",
    "category": "항등식과 나머지정리",
    "tags": [
      "H15-SA-02",
      "H15-SA-02-REMAINDER_FACTOR"
    ],
    "content": "다항식 $P(x)$를 $x-2$로 나누었을 때의 나머지가 $3$일 때, 다항식 $xP(x)+5$를 $3x-6$으로 나누었을 때의 나머지를 구하시오.",
    "choices": [
      "$6$",
      "$8$",
      "$9$",
      "$10$",
      "$11$"
    ],
    "answer": "⑤",
    "solution": "나머지정리에 의하여 $P(2)=3$이다. $3x-6=3(x-2)$이므로 $xP(x)+5$를 $3x-6$으로 나누었을 때의 나머지는 $x=2$를 대입한 값과 같다. $$2P(2)+5=2(3)+5=11$$ 따라서 정답은 ⑤이다.",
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
    "difficultyReason": "일차식 3x-6의 근 x=2를 나머지정리에 바로 대입해 구하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "P(2)=3을 구한 뒤 3x-6=3(x-2)로 나눈 나머지가 x=2를 대입한 값과 같음을 이용한다.",
    "decisiveStep": "2P(2)+5=11을 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "일차식으로 나눈 나머지"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json H1-RPM-009(RPM_ONLY): 나머지정리/일차식으로 나눈 나머지"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "topic": "나머지정리",
      "task": "나머지구하기",
      "given": "변형다항식과일차식",
      "condition": "NONE"
    },
    "hold": "RPM_ONLY",
    "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
    "templateKey": "TPL_H1_REMAINDER_DIRECT_SUBSTITUTION",
    "rpmPrimaryRecordId": "H1-RPM-009",
    "subUnit": "나머지정리와 인수정리",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "항등식과 나머지정리",
    "standardUnitOrder": 2
  },
  {
    "id": 10,
    "sourceQid": "Q10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "questionType": "객관식",
    "score": 4.3,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": "",
    "category": "복소수",
    "tags": [
      "H15-SA-04",
      "H15-SA-04-COMPLEX_OPERATION"
    ],
    "content": "$i+2i^2+3i^3+\\cdots+22i^{22}$의 값을 구하시오. (단, $i=\\sqrt{-1}$)",
    "choices": [
      "$12-11i$",
      "$-12-11i$",
      "$-12+11i$",
      "$10+11i$",
      "$-10+11i$"
    ],
    "answer": "③",
    "solution": "연속한 $4$개 항씩 묶으면 임의의 정수 $m\\ge 0$에 대하여 $$(4m+1)i^{4m+1}+(4m+2)i^{4m+2}+(4m+3)i^{4m+3}+(4m+4)i^{4m+4}=(4m+1)i-(4m+2)-(4m+3)i+(4m+4)=2-2i$$ $1$번째 항부터 $20$번째 항까지는 $5$묶음이므로 그 합은 $5(2-2i)=10-10i$이다. 남은 두 항은 $21i^{21}+22i^{22}=21i-22$이므로 전체 합은 $$(10-10i)+(21i-22)=-12+11i$$ 정답은 ③이다.",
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
    "difficultyReason": "계수가 등차로 증가하는 복소수 급수에서 4항 묶음 불변량 2-2i를 찾아 합산하는 3단계 문항이다.",
    "level": "상",
    "primaryMethod": "4개 항씩 묶어 매 묶음의 합이 2-2i로 일정함을 확인한 뒤 5묶음과 잔여 2항을 합산한다.",
    "decisiveStep": "5(2-2i)+(21i-22)=-12+11i를 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "복소수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
      "templateKey": "TPL_H1_COMPLEX_REAL_IMAG_CONSTRAINT",
      "why": "high1.json H1-RPM-026(DIRECT_ACTIVE): i의 거듭제곱/복소수 조건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "topic": "복소수의거듭제곱",
      "task": "급수합구하기",
      "given": "등차계수복소수급수",
      "condition": "NONE"
    },
    "hold": "",
    "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
    "templateKey": "TPL_H1_COMPLEX_I_PERIOD",
    "rpmPrimaryRecordId": "H1-RPM-025",
    "subUnit": "복소수의 계산",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "복소수",
    "standardUnitOrder": 4
  },
  {
    "id": 11,
    "sourceQid": "Q11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "questionType": "객관식",
    "score": 4.3,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": "",
    "category": "이차방정식",
    "tags": [
      "H15-SA-06",
      "H15-SA-06-ROOT_COEFFICIENT_RELATION"
    ],
    "content": "삼차방정식 $x^3=1$의 한 허근을 $\\omega$라 할 때, $(\\bar{\\omega}^2-\\omega+1)(3+\\omega)(3+\\bar{\\omega})$의 값을 구하시오. (단, $\\bar{\\omega}$는 $\\omega$의 켤레복소수이다.)",
    "choices": [
      "$1$",
      "$3$",
      "$5$",
      "$7$",
      "$9$"
    ],
    "answer": "④",
    "solution": "$\\omega$는 $x^3-1=(x-1)(x^2+x+1)=0$의 한 허근이므로 $\\omega^3=1$, $\\omega^2+\\omega+1=0$이고, 다른 한 허근은 $\\bar{\\omega}$이므로 $$\\omega+\\bar{\\omega}=-1, \\quad \\omega\\bar{\\omega}=1, \\quad \\bar{\\omega}^2=\\omega$$ 따라서 $$\\bar{\\omega}^2-\\omega+1=\\omega-\\omega+1=1$$ $$(3+\\omega)(3+\\bar{\\omega})=9+3(\\omega+\\bar{\\omega})+\\omega\\bar{\\omega}=9+3(-1)+1=7$$ 그러므로 구하는 값은 $1\\times 7=7$이고, 정답은 ④이다.",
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
    "difficultyReason": "단위근 omega의 켤레 대칭성과 차수 내림을 함께 사용해 식을 계산하는 3단계 문항이다.",
    "level": "상",
    "primaryMethod": "x^3=1의 허근 성질 bar(omega)^2=omega와 근과 계수 omega+bar(omega)=-1, omega*bar(omega)=1을 적용한다.",
    "decisiveStep": "bar(omega)^2-omega+1=1과 (3+omega)(3+bar(omega))=7을 곱해 7을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근으로 방정식 구성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_TRANSFORMED_ROOT",
      "why": "high1.json H1-RPM-030(DIRECT_BINDING_GAP): 근과 계수의 관계/근으로 방정식 구성"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "topic": "삼차방정식의허근",
      "task": "식의값구하기",
      "given": "단위근omega와켤레식",
      "condition": "NONE"
    },
    "hold": "BINDING_GAP",
    "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
    "templateKey": "TPL_H1_COMPLEX_ROOT_OF_UNITY_PERIOD",
    "rpmPrimaryRecordId": "H1-RPM-025",
    "subUnit": "복소수의 계산",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "복소수",
    "standardUnitOrder": 4
  },
  {
    "id": 12,
    "sourceQid": "Q12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "questionType": "객관식",
    "score": 4.3,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-DISCRIMINANT",
    "conceptClusterKey": "",
    "category": "이차방정식",
    "tags": [
      "H15-SA-05",
      "H15-SA-05-DISCRIMINANT"
    ],
    "content": "이차방정식 $x^2-2ax+(18-2b^2)=0$이 허근을 가지도록 하는 자연수 $a$, $b$의 순서쌍 $(a, b)$의 개수를 구하시오.",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "②",
    "solution": "이차방정식이 허근을 가지려면 판별식 $D<0$이어야 하므로 $$\\dfrac{D}{4}=a^2-(18-2b^2)<0 \\implies a^2+2b^2<18$$ 자연수 $b$의 값에 따라 가능한 자연수 $a$를 세면\n\n\n* $b=1$일 때: $a^2<16 \\implies a=1, 2, 3$ ($3$개)\n* $b=2$일 때: $a^2<10 \\implies a=1, 2, 3$ ($3$개)\n* $b\\ge 3$일 때: $2b^2\\ge 18$이므로 만족하는 자연수 $a$가 없다.\n\n\n따라서 순서쌍 $(a, b)$의 개수는 $3+3=6$이고, 정답은 ②이다.",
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
    "difficultyReason": "판별식 부등식을 부정방정식 영역으로 전환해 자연수 순서쌍을 분류해 세는 3단계 문항이다.",
    "level": "상",
    "primaryMethod": "허근 조건 D/4=a^2+2b^2-18<0을 세운 뒤 자연수 b=1, 2에 따라 가능한 자연수 a를 센다.",
    "decisiveStep": "a^2+2b^2<18을 만족시키는 자연수 순서쌍 6개를 빠짐없이 센다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 근",
      "l4": "판별식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
      "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE",
      "why": "high1.json H1-RPM-028(DIRECT_ACTIVE): 이차방정식의 근/판별식"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "topic": "판별식과부정방정식",
      "task": "순서쌍개수구하기",
      "given": "허근조건이차방정식",
      "condition": "자연수조건"
    },
    "hold": "",
    "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
    "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE",
    "rpmPrimaryRecordId": "H1-RPM-028",
    "subUnit": "판별식과 근의 조건",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "이차방정식",
    "standardUnitOrder": 5
  },
  {
    "id": 13,
    "sourceQid": "Q13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "questionType": "객관식",
    "score": 4.5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-03",
    "subUnitKey": "H15-SA-03-FACTORIZATION",
    "conceptClusterKey": "",
    "category": "인수분해",
    "tags": [
      "H15-SA-03",
      "H15-SA-03-FACTORIZATION"
    ],
    "content": "모든 항의 계수가 정수인 두 이차식 $A$, $B$에 대하여 $(x-2)^4+7(x-2)^2+16=A\\times B$일 때, $|A-B|$를 구하면?",
    "choices": [
      "$|2x-4|$",
      "$|x-2|$",
      "$|4x-8|$",
      "$|x^2-4x+8|$",
      "$|2x^2-8x+16|$"
    ],
    "answer": "①",
    "solution": "$u=x-2$라 치환하면 주어진 식은 $u^4+7u^2+16$이다. 완전제곱식의 차 형태로 변형하면 $$u^4+7u^2+16=(u^4+8u^2+16)-u^2=(u^2+4)^2-u^2=(u^2+u+4)(u^2-u+4)$$ 따라서 $A=u^2+u+4$, $B=u^2-u+4$ (또는 그 반대)로 둘 수 있으므로 $$|A-B|=|2u|=|2(x-2)|=|2x-4|$$ 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "medium",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "치환된 복이차식을 가감 변형(A^2-B^2)으로 인수분해해 두 인수의 차를 구하는 3단계 문항이다.",
    "level": "상",
    "primaryMethod": "u=x-2 치환 후 복이차식 u^4+7u^2+16을 (u^2+4)^2-u^2 꼴로 인수분해해 |A-B|를 구한다.",
    "decisiveStep": "(u^2+u+4)(u^2-u+4)로 분해한 뒤 |2u|=|2x-4|를 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해의 활용",
      "l4": "수의 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_APPLICATION",
      "why": "high1.json H1-RPM-018(DIRECT_ACTIVE): 인수분해의 활용/수의 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "topic": "복이차식인수분해",
      "task": "두인수의차",
      "given": "치환형복이차식",
      "condition": "정수계수이차식"
    },
    "hold": "",
    "rpmPrimaryRecordId": "H1-RPM-017",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_APPLICATION",
    "subUnit": "인수분해",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "인수분해",
    "standardUnitOrder": 3
  },
  {
    "id": 14,
    "sourceQid": "Q14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "questionType": "객관식",
    "score": 4.5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-03",
    "subUnitKey": "H15-SA-03-FACTORIZATION",
    "conceptClusterKey": "",
    "category": "인수분해",
    "tags": [
      "H15-SA-03",
      "H15-SA-03-FACTORIZATION"
    ],
    "content": "세 변의 길이가 각각 $a$, $b$, $c$인 삼각형 $ABC$가 다음 <조건>을 만족시킬 때, 삼각형 $ABC$의 둘레의 길이를 구하시오. <조건> ㄱ. $a^4+b^4-c^4+2a^2b^2=0$ ㄴ. 삼각형 $ABC$의 넓이는 $8\\sqrt{3}$ ㄷ. $\\angle B=30^\\circ$",
    "choices": [
      "$12$",
      "$12\\sqrt{2}$",
      "$12\\sqrt{3}$",
      "$12+2\\sqrt{3}$",
      "$12+4\\sqrt{3}$"
    ],
    "answer": "⑤",
    "solution": "조건 ㄱ을 인수분해하면 $$(a^2+b^2)^2-c^4=(a^2+b^2+c^2)(a^2+b^2-c^2)=0$$ $a, b, c>0$이므로 $a^2+b^2=c^2$이고 $\\angle C=90^\\circ$인 직각삼각형이다. 조건 ㄷ에서 $\\angle B=30^\\circ$이므로 $\\angle A=60^\\circ$이고, 세 변의 길이 비는 $b:a:c=1:\\sqrt{3}:2$이다. $b=t$, $a=\\sqrt{3}t$, $c=2t$ ($t>0$)라 하면 조건 ㄴ에서 $$\\dfrac{1}{2}ab=\\dfrac{1}{2}(\\sqrt{3}t)(t)=\\dfrac{\\sqrt{3}}{2}t^2=8\\sqrt{3} \\implies t^2=16 \\implies t=4$$ 따라서 $a=4\\sqrt{3}$, $b=4$, $c=8$이므로 둘레의 길이는 $4\\sqrt{3}+4+8=12+4\\sqrt{3}$이다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "medium",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사차식 인수분해를 통한 삼각형 꼴 판별, 특수각 변의 비, 넓이 방정식을 종합하는 4단계 문항이다.",
    "level": "상",
    "primaryMethod": "조건 ㄱ의 인수분해로 직각삼각형(C=90도)을 밝힌 뒤 30-60-90도 변의 비와 넓이 8sqrt(3)으로 세 변을 구한다.",
    "decisiveStep": "(a^2+b^2)^2=c^4에서 직각삼각형을 도출하고 넓이 sqrt(3)t^2/2=8sqrt(3)에서 t=4를 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "공통인수",
      "l4": "단계적 인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
      "why": "high1.json H1-RPM-014(DIRECT_ACTIVE): 공통인수/단계적 인수분해"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "topic": "인수분해와삼각형",
      "task": "둘레길이구하기",
      "given": "사차변길이식과넓이특수각",
      "condition": "NONE"
    },
    "hold": "",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_APPLICATION",
    "rpmPrimaryRecordId": "H1-RPM-020",
    "subUnit": "인수분해",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "인수분해",
    "standardUnitOrder": 3
  },
  {
    "id": 15,
    "sourceQid": "Q15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "questionType": "객관식",
    "score": 4.5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "",
    "category": "이차방정식과 이차함수",
    "tags": [
      "H15-SA-13",
      "H15-SA-13-QUADRATIC_APPLICATION"
    ],
    "content": "직각을 낀 두 변의 길이가 각각 $10\\text{ cm}$, $30\\text{ cm}$인 직각삼각형 모양의 천을 직각이 있는 꼭짓점을 한 꼭짓점으로 하는 직사각형 모양으로 자르려고 한다. 직사각형의 넓이가 최대가 되도록 자를 때, 그 직사각형의 둘레의 길이를 구하시오. (단, 단위는 생략하여 계산한다.)",
    "choices": [
      "$30$",
      "$35$",
      "$40$",
      "$45$",
      "$50$"
    ],
    "answer": "③",
    "solution": "직각삼각형에서 길이 $10$인 변 위의 직사각형 변의 길이를 $x$ ($0<x<10$), 길이 $30$인 변 위의 변의 길이를 $y$ ($0<y<30$)라 하면 닮음에 의하여 $$\\dfrac{10-x}{10}=\\dfrac{y}{30} \\implies y=30-3x$$ 직사각형의 넓이 $S$는 $$S=xy=x(30-3x)=-3x^2+30x=-3(x-5)^2+75$$ 따라서 $x=5$일 때 넓이가 최대이고, 이때 $y=30-3(5)=15$이다. 그러므로 직사각형의 둘레의 길이는 $2(5+15)=40$이고, 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "medium",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직각삼각형 내접 직사각형의 닮음 관계식 도출과 이차함수 최댓값 조건을 연결해 둘레를 구하는 4단계 문항이다.",
    "level": "상",
    "primaryMethod": "직각삼각형 닮음으로 y=30-3x를 세우고 넓이 S=x(30-3x)의 최댓값 위치에서 둘레를 구한다.",
    "decisiveStep": "x=5에서 넓이 최대일 때 y=15임을 구해 둘레 2(5+15)=40을 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "high1.json H1-RPM-037(DIRECT_ACTIVE): 최대·최소/구간 최대·최소"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "topic": "이차함수의최대최소",
      "task": "둘레길이구하기",
      "given": "직각삼각형내접직사각형",
      "condition": "넓이최대"
    },
    "hold": "",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_MODEL",
    "rpmPrimaryRecordId": "H1-RPM-038",
    "subUnit": "이차함수의 활용",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "이차함수",
    "standardUnitOrder": 13
  },
  {
    "id": 16,
    "sourceQid": "Q16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "questionType": "객관식",
    "score": 4.8,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-03",
    "subUnitKey": "H15-SA-03-FACTORIZATION",
    "conceptClusterKey": "",
    "category": "인수분해",
    "tags": [
      "H15-SA-03",
      "H15-SA-03-FACTORIZATION"
    ],
    "content": "$x$, $y$에 대한 이차식 $x^2+3xy+2y^2+(k+2)x+(k+4)y+k+3$이 $x$, $y$에 대한 두 일차식의 곱으로 인수분해되도록 하는 정수 $k$의 값을 구하시오.",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "②",
    "solution": "이차항 부분이 $x^2+3xy+2y^2=(x+y)(x+2y)$이므로 두 일차식의 곱을 $$(x+y+a)(x+2y+b)$$ 라 놓자. 이를 전개하여 $x$, $y$, 상수항의 계수를 비교하면 $$a+b=k+2, \\quad 2a+b=k+4, \\quad ab=k+3$$ 둘째 식에서 첫째 식을 빼면 $a=2$이고, $b=k$이다. 이를 $ab=k+3$에 대입하면 $$2k=k+3 \\implies k=3$$ 실제로 $k=3$일 때 $(x+y+2)(x+2y+3)$으로 인수분해된다. 정답은 ②이다.",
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
    "difficultyReason": "이변수 이차식의 두 일차식 인수분해 조건을 미정 상수항 설정과 계수비교로 푸는 3단계 문항이다.",
    "level": "상",
    "primaryMethod": "이차항 (x+y)(x+2y)를 바탕으로 (x+y+a)(x+2y+b)를 설정해 x, y, 상수항 계수를 연립한다.",
    "decisiveStep": "a+b=k+2, 2a+b=k+4에서 a=2, b=k를 얻고 ab=k+3으로 k=3을 확정한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해의 활용",
      "l4": "식의 값"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_APPLICATION",
      "why": "high1.json H1-RPM-019(DIRECT_ACTIVE): 인수분해의 활용/식의 값"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "topic": "이변수이차식인수분해",
      "task": "매개변수구하기",
      "given": "이변수이차식",
      "condition": "두일차식곱인수분해"
    },
    "hold": "",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_POLY_FACTORIZATION_COEFFICIENT",
    "rpmPrimaryRecordId": "H1-RPM-020",
    "subUnit": "인수분해",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "인수분해",
    "standardUnitOrder": 3
  },
  {
    "id": 17,
    "sourceQid": "Q17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "questionType": "객관식",
    "score": 4.8,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_ROOT",
    "conceptClusterKey": "",
    "category": "이차방정식",
    "tags": [
      "H15-SA-06",
      "H15-SA-06-ROOT_COEFFICIENT_RELATION"
    ],
    "content": "두 실수 $a$, $b$에 대하여 이차방정식 $x^2+ax+b=0$이 서로 다른 두 허근 $\\alpha$, $\\beta$를 갖는다. 두 허근 $\\alpha$, $\\beta$가 등식 $\\alpha^2+4\\beta=-2$를 만족시킬 때, $a\\times b$의 값을 구하시오.",
    "choices": [
      "$-36$",
      "$-48$",
      "$-60$",
      "$-72$",
      "$-84$"
    ],
    "answer": "④",
    "solution": "실수 계수 이차방정식의 서로 다른 두 허근은 서로 켤레복소수이므로 $\\alpha=u+vi$, $\\beta=u-vi$ ($u, v$는 실수, $v\\ne 0$)라 하자. $$\\alpha^2+4\\beta=(u^2-v^2+4u)+(2uv-4v)i=-2$$ 실수부와 허수부를 비교하면 $$2v(u-2)=0, \\quad u^2-v^2+4u=-2$$ $v\\ne 0$이므로 $u=2$이고, $4-v^2+8=-2 \\implies v^2=14$이다. 따라서 근과 계수의 관계에 의하여 $$a=-(\\alpha+\\beta)=-2u=-4, \\quad b=\\alpha\\beta=u^2+v^2=4+14=18$$ 그러므로 $a\\times b=(-4)\\times 18=-72$이고, 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "medium",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "켤레허근 설정, 복소수 상등 연립, 근과 계수의 관계를 차례로 연결하는 4단계 문항이다.",
    "level": "상",
    "primaryMethod": "켤레허근 alpha=u+vi, beta=u-vi를 조건식에 대입해 u=2, v^2=14를 구한 뒤 근과 계수로 a, b를 계산한다.",
    "decisiveStep": "허수부 2v(u-2)=0에서 u=2를, 실수부에서 v^2=14를 구해 ab=-72를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근으로 방정식 구성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_TRANSFORMED_ROOT",
      "why": "high1.json H1-RPM-030(DIRECT_BINDING_GAP): 근과 계수의 관계/근으로 방정식 구성"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "topic": "복소수와이차방정식",
      "task": "계수곱구하기",
      "given": "실계수이차방정식과두허근관계",
      "condition": "서로다른두허근"
    },
    "hold": "BINDING_GAP",
    "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
    "templateKey": "TPL_H1_COMPLEX_CONJUGATE_ROOT_EQUATION",
    "rpmPrimaryRecordId": "H1-RPM-032",
    "subUnit": "복소수와 이차방정식",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "복소수",
    "standardUnitOrder": 4
  },
  {
    "id": 18,
    "sourceQid": "Q18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "questionType": "객관식",
    "score": 5.2,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "",
    "category": "이차방정식과 이차함수",
    "tags": [
      "H15-SA-13",
      "H15-SA-13-QUADRATIC_APPLICATION"
    ],
    "content": "실수 $k$에 대하여 $k-2\\le x\\le k+2$에서 이차함수 $y=x^2-6x+10$의 최댓값과 최솟값의 합이 $18$일 때, 모든 실수 $k$의 값의 합을 구하시오.",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "①",
    "solution": "$$y=x^2-6x+10=(x-3)^2+1$$ $t=x-3$이라 치환하면 $y=t^2+1$이고 구간은 $k-5\\le t\\le k-1$ (길이 $4$)이다. 최댓값과 최솟값의 합이 $18$이므로 구간에서 $t^2$의 최댓값과 최솟값의 합은 $18-2=16$이다.\n\n\n1. 구간이 $0$을 포함하는 경우 ($1\\le k\\le 5$): $t^2$의 최솟값은 $0$이므로 $\\max{(k-5)^2, (k-1)^2}=16$이어야 한다.\n* $1\\le k\\le 3$이면 $|k-5|\\ge |k-1|$이므로 $(k-5)^2=16 \\implies k=1$\n* $3\\le k\\le 5$이면 $|k-1|\\ge |k-5|$이므로 $(k-1)^2=16 \\implies k=5$\n2. $k<1$ 또는 $k>5$인 경우: 구간이 $0$의 한쪽에만 놓이므로 $t^2$의 최솟값은 $0$보다 크고 최댓값은 $4^2=16$보다 커서 합이 항상 $16$보다 크다. 따라서 해가 없다.\n\n\n그러므로 가능한 모든 실수 $k$의 값의 합은 $1+5=6$이고, 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "medium",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이동 구간의 꼭짓점 포함 여부 분류 및 불능 구간 배제가 필요한 4단계 문항이다.",
    "level": "상",
    "primaryMethod": "표준형 (x-3)^2+1에서 t=x-3으로 치환해 길이 4인 구간의 꼭짓점 포함 여부에 따라 최대·최소 합=18을 푼다.",
    "decisiveStep": "구간이 t=0을 포함하지 않으면 t^2의 최대+최소가 16을 초과함을 확인하고 k=1, 5만 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "high1.json H1-RPM-037(DIRECT_ACTIVE): 최대·최소/구간 최대·최소"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "topic": "이차함수의최대최소",
      "task": "매개변수합구하기",
      "given": "길이고정이동구간이차함수",
      "condition": "최대최소합조건"
    },
    "hold": "",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
    "rpmPrimaryRecordId": "H1-RPM-037",
    "subUnit": "이차함수의 활용",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "이차함수",
    "standardUnitOrder": 13
  },
  {
    "id": 19,
    "sourceQid": "Q19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "questionType": "객관식",
    "score": 5.2,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": "",
    "category": "복소수",
    "tags": [
      "H15-SA-04",
      "H15-SA-04-COMPLEX_OPERATION"
    ],
    "content": "이차방정식 $x^2-x+1=0$의 두 근 $\\alpha$, $\\beta$에 대하여 이차함수 $f(x)=x^2+px+q$가 $f(\\alpha^2)=5\\alpha$와 $f(\\beta^2)=5\\beta$를 만족시킬 때, 이차함수 $f(x)$의 최솟값을 구하시오. (단, $p$, $q$는 실수이다.)",
    "choices": [
      "$-9$",
      "$-6$",
      "$-5$",
      "$-4$",
      "$-3$"
    ],
    "answer": "⑤",
    "solution": "$\\alpha$가 $x^2-x+1=0$의 근이므로 $\\alpha^2=\\alpha-1$, $\\alpha^3=-1$이고 $(\\alpha^2)^2=\\alpha^4=-\\alpha$이다. 이를 $f(\\alpha^2)=5\\alpha$에 대입하면 $$(\\alpha^2)^2+p\\alpha^2+q=-\\alpha+p(\\alpha-1)+q=(p-1)\\alpha+(q-p)=5\\alpha$$ $\\alpha$가 허수이고 $p, q$가 실수이므로 계수를 비교하면 $$p-1=5, \\quad q-p=0 \\implies p=6, \\quad q=6$$ 따라서 $f(x)=x^2+6x+6=(x+3)^2-3$이므로 최솟값은 $-3$이다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "medium",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식 허근의 차수 내림과 복소수 일차결합의 실계수 상등을 결합해 이차함수를 결정하는 4단계 문항이다.",
    "level": "상",
    "primaryMethod": "alpha^2=alpha-1과 alpha^4=-alpha 차수 내림을 f(alpha^2)=5alpha에 적용해 실계수 상등으로 p, q를 구한다.",
    "decisiveStep": "(p-1)alpha+(q-p)=5alpha에서 p=6, q=6을 결정하고 표준형 최솟값 -3을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "복소수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
      "templateKey": "TPL_H1_COMPLEX_REAL_IMAG_CONSTRAINT",
      "why": "high1.json H1-RPM-026(DIRECT_ACTIVE): i의 거듭제곱/복소수 조건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "REINTERPRETATION",
    "item4slot": {
      "topic": "이차방정식과이차함수",
      "task": "최솟값구하기",
      "given": "허근대입이차함수조건",
      "condition": "실수계수"
    },
    "hold": "",
    "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
    "templateKey": "TPL_H1_COMPLEX_REAL_IMAG_CONSTRAINT",
    "rpmPrimaryRecordId": "H1-RPM-026",
    "subUnit": "복소수의 계산",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "복소수",
    "standardUnitOrder": 4
  },
  {
    "id": 20,
    "sourceQid": "Q20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "questionType": "서술형",
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_BASIC",
    "conceptClusterKey": "",
    "category": "복소수",
    "tags": [
      "H15-SA-04",
      "H15-SA-04-COMPLEX_BASIC"
    ],
    "content": "$x$, $y$가 실수일 때, $(1+i)x+(1-i)y=\\dfrac{3+i}{1-i}$를 만족시키는 $x$, $y$의 값을 각각 구하고 풀이 과정을 서술하시오. (단, $i=\\sqrt{-1}$)",
    "choices": [],
    "answer": "$x=\\dfrac{3}{2}$, $y=-\\dfrac{1}{2}$",
    "solution": "우변의 분모를 실수화하면 $$\\dfrac{3+i}{1-i}=\\dfrac{(3+i)(1+i)}{(1-i)(1+i)}=\\dfrac{3+4i-1}{2}=1+2i$$ 좌변을 실수부와 허수부로 정리하면 $(x+y)+(x-y)i=1+2i$이다. $x, y$가 실수이므로 복소수가 서로 같을 조건에 의하여 $$x+y=1, \\quad x-y=2$$ 두 식을 더하면 $2x=3 \\implies x=\\dfrac{3}{2}$이고, $y=1-\\dfrac{3}{2}=-\\dfrac{1}{2}$이다.",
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
    "difficultyReason": "복소수 분수 실수화와 복소수 상등 연립방정식을 결합한 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "우변 분모를 켤레복소수로 실수화한 뒤 좌변 (x+y)+(x-y)i와 실수부·허수부를 비교해 연립한다.",
    "decisiveStep": "x+y=1과 x-y=2를 연립해 x=3/2, y=-1/2를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 뜻",
      "l4": "실수부·허수부"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION",
      "why": "high1.json H1-RPM-021(DIRECT_ACTIVE): 복소수의 뜻/실수부·허수부"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "topic": "복소수의상등",
      "task": "두실수구하기",
      "given": "복소수분수포함등식",
      "condition": "실수조건"
    },
    "hold": "",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION",
    "rpmPrimaryRecordId": "H1-RPM-021",
    "subUnit": "복소수의 뜻과 표현",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "복소수",
    "standardUnitOrder": 4
  },
  {
    "id": 21,
    "sourceQid": "Q21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "questionType": "서술형",
    "score": 5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-HIGHER_EQUATION",
    "conceptClusterKey": "",
    "category": "인수분해",
    "tags": [
      "H15-SA-03",
      "H15-SA-03-FACTORIZATION"
    ],
    "content": "다항식 $P(x)=x^3-3x^2+7x-k$가 $x-1$로 나누어떨어질 때, 다음 물음에 대해 풀이 과정과 함께 서술하시오. (1) 실수 $k$의 값을 구하시오. (1점) (2) 다항식 $P(x)$를 인수분해하시오. (2점) (3) 삼차방정식 $P(x)=0$을 푸시오. (2점)",
    "choices": [],
    "answer": "(1) $k=5$ (2) $(x-1)(x^2-2x+5)$ (3) $x=1, 1\\pm 2i$",
    "solution": "(1) $P(x)$가 $x-1$로 나누어떨어지므로 인수정리에 의하여 $P(1)=0$이다. $$1-3+7-k=0 \\implies k=5$$ (2) $P(x)=x^3-3x^2+7x-5$를 조립제법으로 $x-1$로 나누면 $$P(x)=(x-1)(x^2-2x+5)$$ (3) $(x-1)(x^2-2x+5)=0$에서 $x=1$ 또는 $x^2-2x+5=0$이다. 근의 공식을 이용하면 $x=1\\pm\\sqrt{1-5}=1\\pm 2i$이므로 해는 $x=1, 1\\pm 2i$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "medium",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인수정리, 삼차식 인수분해, 삼차방정식의 허근 구하기 세 소문항이 순차 연결된 3단계 문항이다.",
    "level": "상",
    "primaryMethod": "인수정리 P(1)=0으로 k를 구한 뒤 조립제법으로 인수분해하고 이차 인수에 근의 공식을 적용한다.",
    "decisiveStep": "(x-1)(x^2-2x+5)=0에서 복소수 근 1±2i를 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해의 활용",
      "l4": "식의 값"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_APPLICATION",
      "why": "high1.json H1-RPM-019(DIRECT_ACTIVE): 인수분해의 활용/식의 값"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "topic": "삼차방정식의풀이",
      "task": "인수분해와해구하기",
      "given": "삼차다항식과일차인수",
      "condition": "나누어떨어짐"
    },
    "hold": "",
    "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
    "templateKey": "TPL_H1_HIGHER_FACTOR_ROOT",
    "rpmPrimaryRecordId": "H1-RPM-039",
    "subUnit": "고차방정식의 풀이",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "여러 가지 방정식",
    "standardUnitOrder": 7
  },
  {
    "id": 22,
    "sourceQid": "Q22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "questionType": "서술형",
    "score": 5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": "",
    "category": "항등식과 나머지정리",
    "tags": [
      "H15-SA-02",
      "H15-SA-02-REMAINDER_FACTOR"
    ],
    "content": "삼차식 $f(x)$가 다음 <조건>을 만족시킨다. 다음 물음에 대해 풀이 과정과 함께 서술하시오. (가) $f(1)=5$ (나) $f(x+2)=f(x)+x^2-5$ (1) $a=f(-1)$, $b=f(-3)$의 값을 각각 구하시오. (단, $a$, $b$는 실수) (2점) (2) (1)을 이용하여 $f(x)$를 $x^2+4x+3$으로 나눈 나머지를 구하시오. (3점)",
    "choices": [],
    "answer": "(1) $a=9, b=5$ (2) $2x+11$",
    "solution": "(1) 조건 (나)에 $x=-1$을 대입하면 $$f(1)=f(-1)+(-1)^2-5 \\implies 5=a-4 \\implies a=9$$ 다시 조건 (나)에 $x=-3$을 대입하면 $$f(-1)=f(-3)+(-3)^2-5 \\implies 9=b+4 \\implies b=5$$ (2) $x^2+4x+3=(x+1)(x+3)$이므로 $f(x)$를 $x^2+4x+3$으로 나눈 나머지를 $R(x)=mx+n$ ($m, n$은 상수)이라 하자. $R(-1)=f(-1)=9$, $R(-3)=f(-3)=5$이므로 $$-m+n=9, \\quad -3m+n=5$$ 두 식을 빼면 $2m=4 \\implies m=2$이고, $n=9+2=11$이다. 따라서 구하는 나머지는 $2x+11$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "medium",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점화 함수 관계식에서 역방향으로 함숫값을 추적해 이차식 나눗셈 나머지정리에 연결하는 4단계 문항이다.",
    "level": "상",
    "primaryMethod": "관계식 f(x+2)=f(x)+x^2-5에 x=-1, -3을 순차 대입해 f(-1), f(-3)을 구한 뒤 이차식 나머지를 연립한다.",
    "decisiveStep": "-m+n=9, -3m+n=5를 연립해 나머지 2x+11을 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "일차식으로 나눈 나머지"
    },
    "ptTplCandidate": null,
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "topic": "나머지정리",
      "task": "이차식나머지구하기",
      "given": "함수점화관계식",
      "condition": "NONE"
    },
    "hold": "RPM_ONLY",
    "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
    "templateKey": "TPL_H1_REMAINDER_COMPOSITE_DIVISOR",
    "rpmPrimaryRecordId": "H1-RPM-010",
    "subUnit": "나머지정리와 인수정리",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "항등식과 나머지정리",
    "standardUnitOrder": 2
  },
  {
    "id": 23,
    "sourceQid": "Q23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "questionType": "서술형",
    "score": 6,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-TANGENT",
    "conceptClusterKey": "",
    "category": "원의 방정식",
    "tags": [
      "H15-SA-11",
      "H15-SA-11-TANGENT"
    ],
    "content": "$\\overline{AC}=12$, $\\angle C=90^\\circ$인 직각삼각형 $ABC$가 있다. 변 $BC$ 위의 한 점 $D$에 대하여 선분 $CD$를 지름으로 하는 반원이 변 $AB$ 위의 한 점 $E$에서 변 $AB$와 접한다. $\\overline{BD}=4$일 때, 다음 물음에 대해 풀이 과정과 함께 서술하시오. (단, $r$은 양의 실수) (1) 반원의 반지름의 길이를 $r$이라 할 때, $\\overline{BE}^2$을 $r$에 관한 다항식으로 나타내시오. (2점) (2) (1)을 이용하여 반지름의 길이 $r$의 값을 구하시오. (4점)",
    "choices": [],
    "answer": "(1) $8r+16$ (2) $r=6$",
    "solution": "(1) 반원의 지름이 $\\overline{CD}=2r$이고 $\\overline{BD}=4$이므로 $\\overline{BC}=\\overline{BD}+\\overline{CD}=4+2r$이다. 직각삼각형 $ABC$에서 $\\angle C=90^\\circ$이므로 변 $AC$도 점 $C$에서 반원에 접한다. 접선의 성질과 직각삼각형의 닮음을 이용하거나, 원 밖의 점 $B$에서 그은 접선 $BE$와 할선 $BDC$의 관계에 의하여 $$\\overline{BE}^2=\\overline{BD}\\cdot\\overline{BC}=4(4+2r)=8r+16$$ (2) 반원의 중심을 $O$라 하면 $\\overline{OE}=r$, $\\overline{OE}\\perp\\overline{AB}$이므로 직각삼각형 $BEO$와 $BCA$는 $\\angle B$를 공통으로 갖는 닮음이다 ($\\triangle BEO \\sim \\triangle BCA$). 따라서 $$\\dfrac{\\overline{BE}}{\\overline{BC}}=\\dfrac{\\overline{OE}}{\\overline{CA}}=\\dfrac{r}{12} \\implies \\overline{BE}=\\dfrac{r(4+2r)}{12}=\\dfrac{r(r+2)}{6}$$ 양변을 제곱하여 (1)의 $\\overline{BE}^2=8r+16=8(r+2)$와 같다고 놓으면 $$\\dfrac{r^2(r+2)^2}{36}=8(r+2)$$ $r>0$이므로 $r+2>0$으로 양변을 나누면 $$r^2(r+2)=288 \\implies r^3+2r^2-288=0 \\implies (r-6)(r^2+8r+48)=0$$ $r^2+8r+48=(r+4)^2+32>0$이므로 구하는 양의 실수 $r$의 값은 $r=6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "medium",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원의 접선·할선 성질, 직각삼각형 닮음, 삼차방정식 인수분해를 종합해 기하량을 구하는 5단계 최고난도 문항이다.",
    "level": "상",
    "primaryMethod": "접선·할선 성질 BE^2=BD*BC로 8r+16을 구하고 삼각형 BEO와 BCA의 닮음으로 BE를 r로 나타내 삼차방정식을 푼다.",
    "decisiveStep": "r^2(r+2)^2/36=8(r+2)에서 r+2를 약분한 뒤 (r-6)(r^2+8r+48)=0으로 r=6을 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 접선",
      "l4": "접점이 주어진 접선"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_TANGENT",
      "templateKey": "TM_TANGENT_AT_POINT",
      "why": "high1.json H1-RPM-070(DIRECT_ACTIVE): 원의 접선/접점이 주어진 접선"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "topic": "삼차방정식과도형",
      "task": "반지름구하기",
      "given": "직각삼각형내접반원",
      "condition": "양수조건"
    },
    "hold": "",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TPL_CIRCLE_TANGENT_POWER",
    "subUnit": "원과 접선",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "원의 방정식",
    "standardUnitOrder": 11
  }
];
