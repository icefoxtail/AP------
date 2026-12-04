/* 24_순천여고_1학기_중간_고1_유사 */
window.examTitle = "24_순천여고_1학기_중간_고1_유사";
window.examDisplayTitle = "24_순천여고_1학기_중간_고1_유사";
window.examMeta = {
  "stem": "24_순천여고_1학기_중간_고1_유사",
  "sourceArchiveFile": "original/high/h1/1mid/24_순천여고_1학기_중간_고1_기출.js",
  "examFolder": "1mid",
  "grade": "고1",
  "curriculum": "2015",
  "questionCount": 23,
  "totalScore": 100,
  "generatedAt": "2026-11-18",
  "generationMode": "STRICT_VARIANT",
  "subject": "공통수학1"
};

window.questionBank = [
  {
    "id": 1,
    "sourceQid": "Q01",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "questionType": "객관식",
    "score": 3.2,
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
    "content": "$(3x-4y+5z)^2$의 전개식에서 $yz$의 계수는?",
    "choices": [
      "$40$",
      "$-40$",
      "$-20$",
      "$20$",
      "$-24$"
    ],
    "answer": "②",
    "solution": "$(3x-4y+5z)^2$의 전개식에서 $yz$항은 $(-4y)$와 $5z$를 한 번씩 곱하는 두 경우에서 나오므로 $$2\\cdot(-4y)\\cdot(5z)=-40yz$$ 따라서 $yz$의 계수는 $-40$이고, 정답은 ②이다.",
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
    "difficultyReason": "세 항의 제곱 공식에서 특정 항의 계수만 바로 읽는 1단계 기초 문항이다.",
    "level": "하",
    "primaryMethod": "세 항의 제곱 전개식에서 yz항이 나오는 2(-4y)(5z) 부분만 선택해 계수를 계산한다.",
    "decisiveStep": "2*(-4)*5=-40을 계산해 yz의 계수를 바로 구한다.",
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
    "integrationPattern": "NONE",
    "item4slot": {
      "topic": "다항식의전개",
      "task": "계수구하기",
      "given": "삼항완전제곱식",
      "condition": "NONE"
    },
    "hold": ""
  },
  {
    "id": 2,
    "sourceQid": "Q02",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "questionType": "객관식",
    "score": 3.3,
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
    "content": "이차함수 $y=x^2-6x+k$의 최솟값이 $-5$일 때, 상수 $k$의 값은?",
    "choices": [
      "$-14$",
      "$-4$",
      "$0$",
      "$2$",
      "$4$"
    ],
    "answer": "⑤",
    "solution": "이차함수를 표준형으로 변형하면 $$y=x^2-6x+k=(x-3)^2+k-9$$ 실수 $x$에 대하여 $(x-3)^2\\ge 0$이므로 최솟값은 $k-9$이다. $$k-9=-5 \\implies k=4$$ 따라서 정답은 ⑤이다.",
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
    "difficultyReason": "일반형 이차함수를 표준형으로 바꾸어 최솟값 조건을 바로 적용하는 1단계 문항이다.",
    "level": "하",
    "primaryMethod": "이차함수를 완전제곱식 (x-3)^2+k-9로 고쳐 최솟값 k-9=-5를 푼다.",
    "decisiveStep": "k-9=-5에서 k=4를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "조건식 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_MODEL",
      "why": "high1.json H1-RPM-038(DIRECT_ACTIVE): 최대·최소/조건식 활용"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "topic": "이차함수의최솟값",
      "task": "계수구하기",
      "given": "일반형이차함수",
      "condition": "최솟값조건"
    },
    "hold": ""
  },
  {
    "id": 3,
    "sourceQid": "Q03",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "questionType": "객관식",
    "score": 3.4,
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
    "content": "이차함수 $y=-x^2+7x+2$의 그래프와 직선 $y=x+k$가 접할 때, 상수 $k$의 값은?",
    "choices": [
      "$11$",
      "$9$",
      "$7$",
      "$5$",
      "$3$"
    ],
    "answer": "①",
    "solution": "이차함수와 직선이 접하므로 방정식 $$-x^2+7x+2=x+k \\implies x^2-6x+(k-2)=0$$ 이 중근을 가져야 한다. 판별식 $D=0$에서 $$\\dfrac{D}{4}=(-3)^2-(k-2)=11-k=0 \\implies k=11$$ 따라서 정답은 ①이다.",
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
    "difficultyReason": "이차함수와 직선을 연립한 뒤 접선 조건 판별식 D=0을 푸는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "포물선과 직선을 연립한 이차방정식 x^2-6x+k-2=0의 판별식 D/4=0을 푼다.",
    "decisiveStep": "9-(k-2)=0에서 k=11을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "접선 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "high1.json H1-RPM-036(DIRECT_ACTIVE): 직선과 포물선/접선 조건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "topic": "이차함수와직선의위치관계",
      "task": "계수구하기",
      "given": "이차함수와직선",
      "condition": "접선조건"
    },
    "hold": ""
  },
  {
    "id": 4,
    "sourceQid": "Q04",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "questionType": "객관식",
    "score": 3.4,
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
    "content": "등식 $ax^2+b(x+2)+(2c-1)=3x^2+2x+7$이 $x$의 값에 관계없이 항상 성립하도록 상수 $a$, $b$, $c$의 값을 정할 때, $a+b+c$의 값은?",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "④",
    "solution": "좌변을 $x$에 대하여 내림차순으로 정리하면 $$ax^2+bx+(2b+2c-1)=3x^2+2x+7$$ 양변의 동류항의 계수를 비교하면 $a=3$, $b=2$이고, $$2b+2c-1=7 \\implies 4+2c-1=7 \\implies 2c=4 \\implies c=2$$ 따라서 $a+b+c=3+2+2=7$이므로 정답은 ④이다.",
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
    "difficultyReason": "일차식 전개를 포함한 항등식 계수비교로 세 미정계수를 차례로 구하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "좌변을 전개하여 내림차순 정리한 뒤 항등식 계수비교법으로 a, b, c를 구한다.",
    "decisiveStep": "a=3, b=2를 상수항 2b+2c-1=7에 대입해 c=2를 얻는다.",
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
      "task": "계수합구하기",
      "given": "이차항등식",
      "condition": "항등식조건"
    },
    "hold": ""
  },
  {
    "id": 5,
    "sourceQid": "Q05",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "questionType": "객관식",
    "score": 3.5,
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
    "content": "다음 <보기>에서 옳은 것만을 있는 대로 고른 것은? (단, $i=\\sqrt{-1}$) <보기> ㄱ. $\\sqrt{-2}\\times\\sqrt{-7}=-\\sqrt{14}$ ㄴ. $\\dfrac{\\sqrt{18}}{\\sqrt{-2}}=3i$ ㄷ. $\\sqrt{(-4)^2}+(\\sqrt{-6})^2=-2$ ㄹ. $\\sqrt{-2}-\\sqrt{-8}=\\sqrt{2}i$",
    "choices": [
      "ㄱ, ㄴ",
      "ㄱ, ㄹ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄷ, ㄹ"
    ],
    "answer": "③",
    "solution": "ㄱ. $\\sqrt{-2}\\times\\sqrt{-7}=(\\sqrt{2}i)(\\sqrt{7}i)=\\sqrt{14}i^2=-\\sqrt{14}$ (참) ㄴ. $\\dfrac{\\sqrt{18}}{\\sqrt{-2}}=\\dfrac{3\\sqrt{2}}{\\sqrt{2}i}=\\dfrac{3}{i}=-3i$ (거짓) ㄷ. $\\sqrt{(-4)^2}+(\\sqrt{-6})^2=4+(\\sqrt{6}i)^2=4-6=-2$ (참) ㄹ. $\\sqrt{-2}-\\sqrt{-8}=\\sqrt{2}i-2\\sqrt{2}i=-\\sqrt{2}i$ (거짓) 따라서 옳은 것은 ㄱ, ㄷ이므로 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "medium",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수의 제곱근 계산 규칙을 네 가지 연산 형태에 각각 적용해 참·거짓을 판별하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "음수의 제곱근을 허수단위 i로 고쳐 네 개 보기의 사칙연산과 부호를 각각 검산한다.",
    "decisiveStep": "ㄴ의 분모 실수화 부호(-3i)와 ㄷ의 4+(-6)=-2를 정확히 구분한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 연산",
      "l4": "사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION",
      "why": "high1.json H1-RPM-023(DIRECT_ACTIVE): 복소수의 연산/사칙연산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "topic": "음수의제곱근",
      "task": "참거짓판별",
      "given": "음수의제곱근보기",
      "condition": "NONE"
    },
    "hold": ""
  },
  {
    "id": 6,
    "sourceQid": "Q06",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "questionType": "객관식",
    "score": 3.6,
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
    "content": "$x^4-7x^3+17x^2-17x+6$을 바르게 인수분해한 것은?",
    "choices": [
      "$(x-1)^2(x-2)(x-3)$",
      "$(x-1)(x-2)^2(x-3)$",
      "$(x-1)(x-2)(x-3)^2$",
      "$(x-1)(x-2)(x-3)(x-4)$",
      "$(x-1)^2(x-3)^2$"
    ],
    "answer": "①",
    "solution": "$P(x)=x^4-7x^3+17x^2-17x+6$이라 하면 $P(1)=1-7+17-17+6=0$이므로 $x-1$을 인수로 갖는다. 조립제법으로 나누면 $$P(x)=(x-1)(x^3-6x^2+11x-6)$$ 다시 $x=1$을 대입하면 $1-6+11-6=0$이므로 $x-1$을 한 번 더 인수로 갖는다. $$P(x)=(x-1)^2(x^2-5x+6)=(x-1)^2(x-2)(x-3)$$ 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "medium",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사차다항식에 인수정리와 조립제법을 두 번 적용해 완전 인수분해하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "인수정리로 x=1이 두 번 근임을 확인하고 조립제법으로 몫 이차식을 인수분해한다.",
    "decisiveStep": "(x-1)^2(x^2-5x+6)까지 내린 뒤 이차식을 (x-2)(x-3)으로 분해한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "이차식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
      "why": "high1.json H1-RPM-017(DIRECT_ACTIVE): 인수분해 공식/이차식"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "topic": "인수분해",
      "task": "식인수분해",
      "given": "사차다항식",
      "condition": "NONE"
    },
    "hold": ""
  },
  {
    "id": 7,
    "sourceQid": "Q07",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "questionType": "객관식",
    "score": 3.7,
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
    "content": "이차방정식 $x^2-5x+2=0$의 두 근을 $\\alpha$, $\\beta$라 할 때, $\\alpha+\\beta$와 $\\alpha\\beta$를 두 근으로 하고 $x^2$의 계수가 $1$인 이차방정식은 $x^2-bx+c=0$이다. $b+c$의 값은? (단, $b$, $c$는 상수)",
    "choices": [
      "$7$",
      "$10$",
      "$14$",
      "$17$",
      "$21$"
    ],
    "answer": "④",
    "solution": "이차방정식 $x^2-5x+2=0$에서 근과 계수의 관계에 의하여 $$\\alpha+\\beta=5, \\quad \\alpha\\beta=2$$ 따라서 $5$와 $2$를 두 근으로 하고 $x^2$의 계수가 $1$인 이차방정식은 $$x^2-(5+2)x+(5\\times 2)=0 \\implies x^2-7x+10=0$$ 그러므로 $b=7$, $c=10$이고 $b+c=17$이다. 정답은 ④이다.",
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
    "difficultyReason": "근과 계수의 관계로 두 수를 구하고 역으로 이차방정식을 작성하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "근과 계수의 관계로 alpha+beta=5, alpha*beta=2를 구한 뒤 이를 두 근으로 하는 새 이차방정식을 작성한다.",
    "decisiveStep": "두 근 5, 2의 합 7과 곱 10으로 x^2-7x+10=0을 세워 b+c=17을 얻는다.",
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
      "task": "이차방정식작성",
      "given": "이차방정식의두근합과곱",
      "condition": "NONE"
    },
    "hold": "BINDING_GAP"
  },
  {
    "id": 8,
    "sourceQid": "Q08",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "questionType": "객관식",
    "score": 3.7,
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
    "content": "이차함수 $y=3x^2-12x-15$에 대한 <보기>의 설명 중 옳은 것만을 있는 대로 고른 것은? <보기> ㄱ. 아래로 볼록한 포물선이다. ㄴ. $x=2$일 때 최댓값 $-27$을 가진다. ㄷ. 그래프의 꼭짓점을 $A$, $x$축과의 두 교점을 각각 $B$, $C$라 할 때, 삼각형 $ABC$의 넓이는 $81$이다.",
    "choices": [
      "ㄱ",
      "ㄱ, ㄷ",
      "ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "②",
    "solution": "$$y=3x^2-12x-15=3(x-2)^2-27=3(x+1)(x-5)$$ ㄱ. 이차항의 계수 $3>0$이므로 아래로 볼록한 포물선이다. (참) ㄴ. 꼭짓점이 $(2, -27)$이고 아래로 볼록하므로 $x=2$일 때 최솟값 $-27$을 가지며 최댓값은 존재하지 않는다. (거짓) ㄷ. 꼭짓점은 $A(2, -27)$이고 $x$축과의 교점은 $B(-1, 0)$, $C(5, 0)$이다. 밑변의 길이는 $\\overline{BC}=5-(-1)=6$, 높이는 $27$이므로 $$\\triangle ABC=\\dfrac{1}{2}\\times 6\\times 27=81$$ (참) 따라서 옳은 것은 ㄱ, ㄷ이므로 정답은 ②이다.",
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
    "difficultyReason": "이차함수의 표준형·x절편·삼각형 넓이 계산을 종합해 합답형 선지를 판별하는 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "표준형과 인수분해형을 모두 구해 볼록 방향, 최솟값·최댓값 구분, 꼭짓점·x절편 삼각형 넓이를 판별한다.",
    "decisiveStep": "밑변 BC=6과 높이 27로 넓이 81을 계산하고 ㄴ의 최댓값 표현 오류를 가려낸다.",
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
      "topic": "이차함수의그래프",
      "task": "참거짓판별",
      "given": "일반형이차함수",
      "condition": "NONE"
    },
    "hold": ""
  },
  {
    "id": 9,
    "sourceQid": "Q09",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "questionType": "객관식",
    "score": 3.8,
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
    "content": "$0$이 아닌 두 실수 $x$, $y$에 대하여 $\\dfrac{\\sqrt{y}}{\\sqrt{x}}=-\\sqrt{\\dfrac{y}{x}}$가 성립하고 등식 $x^2-x-(y-6)i=12+4i$를 만족시킨다. 이때, $x+y$의 값은? (단, $i=\\sqrt{-1}$)",
    "choices": [
      "$6$",
      "$4$",
      "$2$",
      "$0$",
      "$-1$"
    ],
    "answer": "⑤",
    "solution": "복소수가 서로 같을 조건에 의하여 $$x^2-x=12, \\quad -(y-6)=4$$ $x^2-x-12=(x-4)(x+3)=0$에서 $x=4$ 또는 $x=-3$이고, $-(y-6)=4$에서 $y=2$이다. 한편, $0$이 아닌 실수 $x$, $y$에 대하여 $\\dfrac{\\sqrt{y}}{\\sqrt{x}}=-\\sqrt{\\dfrac{y}{x}}$가 성립하려면 분자 $y>0$, 분모 $x<0$이어야 한다. $y=2>0$이므로 $x<0$인 $x=-3$을 택한다. 따라서 $x+y=-3+2=-1$이므로 정답은 ⑤이다.",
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
    "difficultyReason": "복소수 상등 방정식과 음수의 제곱근 나눗셈 부호 조건을 결합해 해를 확정하는 4단계 문항이다.",
    "level": "상",
    "primaryMethod": "복소수 상등으로 x^2-x=12, y=2를 구한 뒤 음수의 제곱근 나눗셈 부호 조건 x<0으로 x=-3을 택한다.",
    "decisiveStep": "분수 제곱근 부호 조건에서 x<0을 적용해 x=4를 버리고 x=-3을 선택한다.",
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
    "conditionKeys": [
      "COND_NONZERO"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "topic": "복소수상등과음수제곱근",
      "task": "두수합구하기",
      "given": "복소수등식과제곱근부호",
      "condition": "0이아닌실수"
    },
    "hold": ""
  },
  {
    "id": 10,
    "sourceQid": "Q10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "questionType": "객관식",
    "score": 3.9,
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
    "content": "복소수 $\\alpha=\\dfrac{1+\\sqrt{5}i}{2}$에 대하여 $z=1+\\alpha$일 때, $\\dfrac{z}{\\bar{z}}=\\dfrac{a+b\\sqrt{5}i}{7}$이라고 한다. 이때, $a+b$의 값은? (단, $\\bar{z}$는 $z$의 켤레복소수이며 $a$, $b$는 상수, $i=\\sqrt{-1}$)",
    "choices": [
      "$1$",
      "$3$",
      "$5$",
      "$7$",
      "$9$"
    ],
    "answer": "③",
    "solution": "$z=1+\\dfrac{1+\\sqrt{5}i}{2}=\\dfrac{3+\\sqrt{5}i}{2}$이므로 $\\bar{z}=\\dfrac{3-\\sqrt{5}i}{2}$이다. 따라서 $$\\dfrac{z}{\\bar{z}}=\\dfrac{3+\\sqrt{5}i}{3-\\sqrt{5}i}=\\dfrac{(3+\\sqrt{5}i)^2}{3^2+(\\sqrt{5})^2}=\\dfrac{9+6\\sqrt{5}i-5}{14}=\\dfrac{4+6\\sqrt{5}i}{14}=\\dfrac{2+3\\sqrt{5}i}{7}$$ 그러므로 $a=2$, $b=3$이고 $a+b=5$이다. 정답은 ③이다.",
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
    "difficultyReason": "복소수 나눗셈을 켤레곱으로 실수화한 뒤 약분하여 계수를 읽는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "z=(3+sqrt(5)i)/2와 bar(z)의 비를 분모 실수화하고 약분해 a, b를 비교한다.",
    "decisiveStep": "(4+6sqrt(5)i)/14를 약분해 (2+3sqrt(5)i)/7을 얻어 a=2, b=3을 확정한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 뜻",
      "l4": "서로 같은 복소수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION",
      "why": "high1.json H1-RPM-022(DIRECT_ACTIVE): 복소수의 뜻/서로 같은 복소수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "topic": "복소수의나눗셈",
      "task": "계수합구하기",
      "given": "복소수z와켤레비",
      "condition": "NONE"
    },
    "hold": ""
  },
  {
    "id": 11,
    "sourceQid": "Q11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "questionType": "객관식",
    "score": 4,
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
    "content": "$z_n=i^n+i^{n+1}$ (단, $i=\\sqrt{-1}$, $n=1, 2, 3, \\cdots$)이라 할 때, $z_1+z_2+\\cdots+z_{101}+z_{102}$의 값은?",
    "choices": [
      "$-2$",
      "$-1$",
      "$0$",
      "$2i$",
      "$-2-2i$"
    ],
    "answer": "①",
    "solution": "$z_n=i^n+i^{n+1}$에 $n=1, 2, 3, 4$를 대입하면 $$z_1=i-1, \\quad z_2=-1-i, \\quad z_3=-i+1, \\quad z_4=1+i$$ 이므로 $z_1+z_2+z_3+z_4=0$이고, $i$의 거듭제곱은 주기가 $4$이므로 연속한 $4$개 항의 합은 항상 $0$이다. $102=4\\times 25+2$이므로 처음 $100$개 항의 합은 $0$이고 남는 항은 $z_{101}+z_{102}=z_1+z_2$이다. 따라서 $$(i-1)+(-1-i)=-2$$ 정답은 ①이다.",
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
    "difficultyReason": "허수단위 i의 4주기를 파악하고 나머지 항만 계산하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "z_n의 4주기성과 연속 4항 합=0을 이용해 102를 4로 나눈 나머지 2개 항만 합산한다.",
    "decisiveStep": "102=4*25+2에서 z_1+z_2=(i-1)+(-1-i)=-2를 계산한다.",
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
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "topic": "복소수의거듭제곱",
      "task": "급수합구하기",
      "given": "주기수열복소수합",
      "condition": "NONE"
    },
    "hold": ""
  },
  {
    "id": 12,
    "sourceQid": "Q12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "questionType": "객관식",
    "score": 4.1,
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
    "content": "실수 $k$에 대하여 $x$에 대한 이차함수 $y=-x^2+2kx+k^2-4k+3$의 최댓값을 $f(k)$라 할 때, $f(k)$의 최솟값은?",
    "choices": [
      "$-3$",
      "$-1$",
      "$0$",
      "$1$",
      "$3$"
    ],
    "answer": "④",
    "solution": "주어진 이차함수를 $x$에 대하여 완전제곱식으로 정리하면 $$y=-(x-k)^2+2k^2-4k+3$$ 이므로 최댓값은 $f(k)=2k^2-4k+3$이다. 이를 다시 $k$에 대하여 완전제곱식으로 정리하면 $$f(k)=2(k-1)^2+1$$ 따라서 $k=1$일 때 $f(k)$의 최솟값은 $1$이다. 정답은 ④이다.",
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
    "difficultyReason": "매개변수 k에 의존하는 최댓값 함수 f(k)를 도출하고 다시 그 함수의 최솟값을 구하는 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "x에 대한 표준형으로 최댓값 f(k)=2k^2-4k+3을 구한 뒤 다시 k에 대한 표준형으로 최솟값을 찾는다.",
    "decisiveStep": "f(k)=2(k-1)^2+1에서 최솟값 1을 구한다.",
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
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "topic": "이차함수의최대최소",
      "task": "최댓값의최솟값",
      "given": "매개변수포함이차함수",
      "condition": "NONE"
    },
    "hold": ""
  },
  {
    "id": 13,
    "sourceQid": "Q13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "questionType": "객관식",
    "score": 4.2,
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
    "content": "두 다항식 $f(x)$, $g(x)$가 다음 조건을 만족시킨다. (가) 모든 실수 $x$에 대하여 $f(2x)=g(x)(x-4)+48$이다. (나) 다항식 $f(x)g(x-4)$를 $x-8$로 나누었을 때, 나머지가 $240$이다. $g(x)+2x^2$을 $x-4$로 나누었을 때의 나머지는?",
    "choices": [
      "$32$",
      "$37$",
      "$41$",
      "$45$",
      "$53$"
    ],
    "answer": "②",
    "solution": "조건 (가)에 $x=4$를 대입하면 $$f(8)=g(4)(4-4)+48=48$$ 조건 (나)에서 나머지정리에 의하여 $f(8)g(8-4)=f(8)g(4)=240$이므로 $$48g(4)=240 \\implies g(4)=5$$ 구하는 나머지는 $g(x)+2x^2$에 $x=4$를 대입한 값이므로 $$g(4)+2(4)^2=5+32=37$$ 정답은 ②이다.",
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
    "difficultyReason": "두 함수의 합성·곱 조건에서 필요한 함숫값 f(8)과 g(4)를 연쇄 추론하는 4단계 문항이다.",
    "level": "상",
    "primaryMethod": "조건 (가)에 x=4를 대입해 f(8)=48을 구하고 조건 (나)의 f(8)g(4)=240과 연립해 g(4)를 구한다.",
    "decisiveStep": "g(4)=5를 구해 목표 나머지 g(4)+2*4^2=37을 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "고차식 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "high1.json H1-RPM-010(FAMILY_ACTIVE): 나머지정리/고차식 조건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "topic": "나머지정리",
      "task": "나머지구하기",
      "given": "두다항식항등식과나머지",
      "condition": "NONE"
    },
    "hold": ""
  },
  {
    "id": 14,
    "sourceQid": "Q14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "questionType": "객관식",
    "score": 4.3,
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
    "content": "두 실수 $x$, $y$에 대하여 $x-y=2$, $x^2+xy+y^2=28$일 때, $x^3+y^3$의 값은? (단, $x>y>0$)",
    "choices": [
      "$48$",
      "$56$",
      "$60$",
      "$64$",
      "$72$"
    ],
    "answer": "⑤",
    "solution": "$s=x+y$, $p=xy$라 하면 $x-y=2$에서 $$(x-y)^2=s^2-4p=4$$ 또한 $x^2+xy+y^2=s^2-p=28$이다. 두 식을 빼면 $3p=24 \\implies p=8$이고, $s^2=28+8=36$이다. $x>y>0$이므로 $s=x+y>0$, 즉 $s=6$이다. 따라서 $$x^3+y^3=(x+y)^3-3xy(x+y)=6^3-3(8)(6)=216-144=72$$ 정답은 ⑤이다.",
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
    "difficultyReason": "주어진 식을 합·곱으로 변환해 연립방정식을 푼 뒤 세제곱 합을 구하는 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "주어진 식을 s=x+y, p=xy로 바꾸어 연립방정식을 풀고 x^3+y^3=s^3-3ps에 대입한다.",
    "decisiveStep": "s^2-4p=4와 s^2-p=28을 연립해 p=8, s=6을 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
      "templateKey": "TPL_H1_FORMULA_SYMMETRIC",
      "why": "high1.json H1-RPM-003(DIRECT_ACTIVE): 다항식의 곱셈/곱셈공식"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "topic": "곱셈공식의변형",
      "task": "세제곱합구하기",
      "given": "차와이차대칭식",
      "condition": "양수조건"
    },
    "hold": ""
  },
  {
    "id": 15,
    "sourceQid": "Q15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "questionType": "객관식",
    "score": 4.4,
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
    "content": "$-1\\le x\\le 4$에서 함수 $y=(x^2-2x)^2-4(x^2-2x)+7$의 최댓값은?",
    "choices": [
      "$28$",
      "$35$",
      "$39$",
      "$43$",
      "$47$"
    ],
    "answer": "③",
    "solution": "$t=x^2-2x=(x-1)^2-1$이라 치환하면 $-1\\le x\\le 4$에서\n\n\n* $x=1$일 때 $t$의 최솟값은 $-1$\n* $x=4$일 때 $t$의 최댓값은 $(4-1)^2-1=8$ (참고: $x=-1$일 때 $t=3$)\n\n\n따라서 $-1\\le t\\le 8$이다. 이제 $y=t^2-4t+7=(t-2)^2+3$에서 꼭짓점 $t=2$가 구간에 포함되므로 최댓값은 양 끝점 중 대칭축에서 더 먼 $t=8$에서 나온다. $$t=8 \\implies y=(8-2)^2+3=39$$ 정답은 ③이다.",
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
    "difficultyReason": "사차함수를 공통부분 치환으로 이차함수의 중첩 최대·최소 문제로 전환하는 4단계 문항이다.",
    "level": "상",
    "primaryMethod": "t=x^2-2x의 치역 [-1, 8]을 먼저 구한 뒤 치환된 이차함수 y=(t-2)^2+3의 최댓값을 끝점에서 구한다.",
    "decisiveStep": "-1<=t<=8 범위에서 대칭축 t=2로부터 가장 먼 t=8을 대입해 최댓값 39를 얻는다.",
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
    "conditionKeys": [
      "COND_RANGE"
    ],
    "integrationPattern": "REINTERPRETATION",
    "item4slot": {
      "topic": "치환이차함수최대최소",
      "task": "최댓값구하기",
      "given": "사차합성식과닫힌구간",
      "condition": "제한된범위"
    },
    "hold": ""
  },
  {
    "id": 16,
    "sourceQid": "Q16",
    "displayNo": "16",
    "sourceOrdinal": 16,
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
    "content": "한 변의 길이가 $8$인 정삼각형 $ABC$에 내접하는 직사각형 $PQRS$의 두 꼭짓점 $P$, $Q$가 변 $BC$ 위에 있고, 두 꼭짓점 $R$, $S$가 각각 변 $AC$, $AB$ 위에 있을 때, 직사각형 $PQRS$의 넓이의 최댓값은?",
    "choices": [
      "$4\\sqrt{3}$",
      "$6\\sqrt{3}$",
      "$6$",
      "$8\\sqrt{3}$",
      "$16\\sqrt{3}$"
    ],
    "answer": "④",
    "solution": "한 변의 길이가 $8$인 정삼각형 $ABC$의 높이는 $h=\\dfrac{\\sqrt{3}}{2}\\times 8=4\\sqrt{3}$이다. 직사각형 $PQRS$의 높이 $\\overline{QR}=y$ ($0<y<4\\sqrt{3}$)라 하면, 닮음에 의하여 가로의 길이 $\\overline{PQ}$는 $$\\overline{PQ}=8\\left(1-\\dfrac{y}{4\\sqrt{3}}\\right)$$ 따라서 직사각형 $PQRS$의 넓이 $S$는 $$S=8y\\left(1-\\dfrac{y}{4\\sqrt{3}}\\right)=-\\dfrac{2}{\\sqrt{3}}y^2+8y=-\\dfrac{2}{\\sqrt{3}}(y-2\\sqrt{3})^2+8\\sqrt{3}$$ 그러므로 $y=2\\sqrt{3}$일 때 넓이의 최댓값은 $8\\sqrt{3}$이다. 정답은 ④이다.",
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
    "difficultyReason": "정삼각형의 높이와 도형 닮음을 결합해 이차함수 넓이 최댓값을 유도하는 4단계 문항이다.",
    "level": "상",
    "primaryMethod": "정삼각형 높이 4sqrt(3)과 닮음을 이용해 내접 직사각형 넓이를 높이 y의 이차식으로 나타내고 최댓값을 구한다.",
    "decisiveStep": "가로 길이를 8(1-y/(4sqrt(3)))로 세워 넓이 이차식의 꼭짓점 8sqrt(3)을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "조건식 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_MODEL",
      "why": "high1.json H1-RPM-038(DIRECT_ACTIVE): 최대·최소/조건식 활용"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "topic": "이차함수의활용",
      "task": "넓이최댓값",
      "given": "정삼각형내접직사각형",
      "condition": "NONE"
    },
    "hold": ""
  },
  {
    "id": 17,
    "sourceQid": "Q17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "questionType": "객관식",
    "score": 4.6,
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
    "content": "다항식 $f(x)$를 $(x-2)^2$으로 나누었을 때의 나머지가 $3x-1$일 때, $xf(x)$를 $(x-2)^2$으로 나누었을 때의 나머지는?",
    "choices": [
      "$9x-12$",
      "$11x-12$",
      "$11x+12$",
      "$13x-12$",
      "$11x-10$"
    ],
    "answer": "②",
    "solution": "$f(x)=(x-2)^2Q(x)+3x-1$이라 하면 양변에 $x$를 곱하여 $$xf(x)=x(x-2)^2Q(x)+3x^2-x$$ 따라서 구하는 나머지는 $3x^2-x$를 $(x-2)^2$으로 나눈 나머지와 같다. $h=x-2$라 두면 $x=h+2$이므로 $$3x^2-x=3(h+2)^2-(h+2)=3h^2+11h+10=3(x-2)^2+11(x-2)+10$$ 그러므로 나머지는 $11(x-2)+10=11x-12$이고, 정답은 ②이다.",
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
    "difficultyReason": "다항식에 x를 곱한 뒤 (x-2)^2으로 나눈 나머지를 차수 낮추기로 구하는 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "f(x) 나눗셈 항등식에 x를 곱한 뒤 나머지 후보 3x^2-x를 (x-2)의 거듭제곱으로 전개해 일차 나머지를 분리한다.",
    "decisiveStep": "x=h+2 치환으로 3x^2-x=3h^2+11h+10에서 일차 이하 항 11(x-2)+10=11x-12를 얻는다.",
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
    "integrationPattern": "REINTERPRETATION",
    "item4slot": {
      "topic": "나머지정리",
      "task": "나머지구하기",
      "given": "완전제곱식나눗셈식",
      "condition": "NONE"
    },
    "hold": "RPM_ONLY"
  },
  {
    "id": 18,
    "sourceQid": "Q18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "questionType": "객관식",
    "score": 4.7,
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
    "content": "함수 $f(x)=|x^2-2x-8|$의 그래프와 직선 $y=2x+k$가 서로 다른 네 점에서 만나도록 하는 정수 $k$의 개수는?",
    "choices": [
      "$7$",
      "$6$",
      "$5$",
      "$4$",
      "$3$"
    ],
    "answer": "⑤",
    "solution": "$x^2-2x-8=(x-4)(x+2)$이므로 $x=-2, 4$를 기준으로 구간을 나눈다.\n\n\n1. $-2\\le x\\le 4$ 구간: $f(x)=-x^2+2x+8$이므로 교점 방정식은 $$-x^2+2x+8=2x+k \\implies x^2=8-k$$ 이 구간 내부 $(-2, 4)$에서 서로 다른 두 실근을 가지려면 $0<8-k<4$여야 한다. (만약 $8-k\\ge 4$이면 왼쪽 근이 $-2$ 이하가 되어 구간 내부 교점이 $2$개가 되지 못한다.) 따라서 $4<k<8$이다.\n2. $x<-2$ 또는 $x>4$ 구간: $f(x)=x^2-2x-8$이므로 교점 방정식은 $$x^2-2x-8=2x+k \\implies x^2-4x-(8+k)=0$$ 두 근은 $x=2\\pm\\sqrt{12+k}$이다. $4<k<8$일 때 $\\sqrt{12+k}>4$이므로 $2-\\sqrt{12+k}<-2$이고 $2+\\sqrt{12+k}>6>4$여서 바깥 구간에서도 항상 서로 다른 두 교점이 생긴다.\n\n\n따라서 조건을 만족시키는 정수 $k$는 $5, 6, 7$의 $3$개이다. 정답은 ⑤이다.",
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
    "difficultyReason": "절댓값 이차함수의 접힘 구간과 바깥 구간에서 동시에 두 근이 존재할 경계 조건을 모두 검증하는 5단계 문항이다.",
    "level": "상",
    "primaryMethod": "절댓값 경계 x=-2, 4를 기준으로 안쪽과 바깥쪽 구간의 교점 방정식을 나누어 4교점 조건을 판별한다.",
    "decisiveStep": "안쪽 (-2, 4)에서 x^2=8-k의 두 근이 모두 들어갈 조건 0<8-k<4로부터 4<k<8을 구한다.",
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
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "topic": "절댓값이차함수와직선",
      "task": "정수개수구하기",
      "given": "절댓값이차함수와직선",
      "condition": "서로다른네교점"
    },
    "hold": ""
  },
  {
    "id": 19,
    "sourceQid": "Q19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "questionType": "객관식",
    "score": 4.8,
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
    "content": "$1\\le x\\le 2$에서 이차함수 $y=-(x-a)^2+b$의 최댓값이 $5$일 때, 두 실수 $a$, $b$에 대하여 $a+b$의 최솟값은?",
    "choices": [
      "$\\dfrac{23}{4}$",
      "$\\dfrac{21}{4}$",
      "$6$",
      "$\\dfrac{25}{4}$",
      "$7$"
    ],
    "answer": "①",
    "solution": "대칭축 $x=a$의 위치에 따라 경우를 나눈다.\n\n\n1. $a<1$일 때: 구간 $[1, 2]$에서 $x=1$일 때 최댓값을 가지므로 $$-(1-a)^2+b=5 \\implies b=5+(a-1)^2$$ 따라서 $a+b=a^2-a+6=\\left(a-\\dfrac{1}{2}\\right)^2+\\dfrac{23}{4}$이고, $a=\\dfrac{1}{2}<1$에서 최솟값 $\\dfrac{23}{4}$을 갖는다.\n2. $1\\le a\\le 2$일 때: 꼭짓점이 구간에 속하므로 최댓값은 $b=5$이고, $a+b=a+5\\ge 6$이다.\n3. $a>2$일 때: $x=2$일 때 최댓값을 가지므로 $b=5+(a-2)^2$이고, $a+b>2+5=7$이다.\n\n\n세 경우를 비교하면 $a+b$의 최솟값은 $\\dfrac{23}{4}$이다. 정답은 ①이다.",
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
    "difficultyReason": "미정 축 위치 3분류 후 각 구간에서 두 문자 합의 최솟값을 구해 전체 최솟값을 비교하는 4단계 문항이다.",
    "level": "상",
    "primaryMethod": "대칭축 a의 위치를 [1, 2] 기준 세 구간으로 나누어 b를 a의 식으로 나타낸 뒤 a+b의 최솟값을 비교한다.",
    "decisiveStep": "a<1 구간에서 a+b=(a-1/2)^2+23/4의 최솟값 23/4가 다른 구간 최솟값 6보다 작음을 확인한다.",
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
    "conditionKeys": [
      "COND_RANGE"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "topic": "이차함수의최대최소",
      "task": "매개변수합최솟값",
      "given": "미정꼭짓점이차함수",
      "condition": "구간최댓값조건"
    },
    "hold": ""
  },
  {
    "id": 20,
    "sourceQid": "Q20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "questionType": "객관식",
    "score": 4.9,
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
    "content": "삼차다항식 $P(x)$, 일차다항식 $Q(x)$가 다음 조건을 만족시킬 때, $P(3)+Q(1)$의 값은? (단, $Q(0)<0$) <조건> (가) $P(x)Q(x)$는 $(x^2-3x+4)(x-1)$로 나누어떨어진다. (나) 모든 실수 $x$에 대하여 $x^3-5x+5=P(x)+{Q(x)}^2$이다.",
    "choices": [
      "$3$",
      "$5$",
      "$7$",
      "$9$",
      "$11$"
    ],
    "answer": "③",
    "solution": "$R(x)=x^2-3x+4$라 하면 판별식 $D=9-16=-7<0$이므로 $R(x)$는 실수 계수 일차식의 곱으로 인수분해되지 않는다. 따라서 조건 (가)에서 일차다항식 $Q(x)$는 $R(x)$를 인수로 가질 수 없으므로 $P(x)$가 $R(x)$로 나누어떨어진다. 조건 (나)에서 ${Q(x)}^2$이 이차식이므로 삼차다항식 $P(x)$의 최고차항 계수는 $1$이다. 그러므로 상수 $r$에 대하여 $$P(x)=(x^2-3x+4)(x-r)=x^3-(r+3)x^2+(3r+4)x-4r$$ 조건 (나)에 대입하면 $${Q(x)}^2=(x^3-5x+5)-P(x)=(r+3)x^2-(3r+9)x+(4r+5)$$ 우변이 일차식 $Q(x)=ax+b$의 완전제곱식이므로 이차방정식으로 보았을 때 판별식이 $0$이고 $r+3>0$이어야 한다. $${-(3r+9)}^2-4(r+3)(4r+5)=(r+3){9(r+3)-4(4r+5)}=(r+3)(-7r+7)=0$$ $r=-3$이면 이차항 계수 $r+3=0$이 되어 일차식 $Q(x)$ 조건에 모순이므로 $r=1$이다. 이때 ${Q(x)}^2=4x^2-12x+9=(2x-3)^2$이고, $Q(0)<0$이므로 $Q(x)=2x-3$이다. 또한 $P(x)=(x^2-3x+4)(x-1)$이므로 $$P(3)=(9-9+4)(3-1)=8, \\quad Q(1)=2(1)-3=-1$$ 따라서 $P(3)+Q(1)=8+(-1)=7$이므로 정답은 ③이다.",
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
    "difficultyReason": "실수 범위 기약이차식 인수의 귀속 추론과 완전제곱식 판별식, 부호 조건까지 결합한 5단계 최고난도 문항이다.",
    "level": "상",
    "primaryMethod": "기약이차식 x^2-3x+4가 P(x)의 인수임을 판별해 P(x)=(x^2-3x+4)(x-r)로 두고 {Q(x)}^2의 완전제곱 조건을 푼다.",
    "decisiveStep": "(r+3)(-7r+7)=0에서 r=-3을 모순으로 배제하고 r=1, Q(x)=2x-3을 확정한다.",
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
    "conditionKeys": [
      "COND_NEGATIVE"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "topic": "인수분해와항등식",
      "task": "함숫값합구하기",
      "given": "삼차일차다항식조건",
      "condition": "상수항음수조건"
    },
    "hold": ""
  },
  {
    "id": 21,
    "sourceQid": "Q21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "questionType": "서술형",
    "score": 6,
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
    "content": "이차방정식 $x^2+(m-2)x+(m+1)=0$이 중근을 갖도록 하는 모든 실수 $m$의 값과 이때의 중근을 구하는 과정 및 정답을 바르게 서술하시오.",
    "choices": [],
    "answer": "$m=0$일 때 중근 $1$, $m=8$일 때 중근 $-3$",
    "solution": "이차방정식 $x^2+(m-2)x+(m+1)=0$이 중근을 가지므로 판별식 $D=0$이다. $$D=(m-2)^2-4(m+1)=m^2-8m=m(m-8)=0 \\implies m=0 \\text{ 또는 } m=8$$\n\n\n1. $m=0$일 때: $x^2-2x+1=(x-1)^2=0$이므로 중근은 $1$이다.\n2. $m=8$일 때: $x^2+6x+9=(x+3)^2=0$이므로 중근은 $-3$이다.",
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
    "difficultyReason": "판별식 D=0으로 m을 구하고 대입해 중근까지 구하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "판별식 D=(m-2)^2-4(m+1)=0을 풀어 m을 구하고 각 m을 방정식에 대입해 중근을 구한다.",
    "decisiveStep": "m(m-8)=0에서 m=0, 8을 구하고 각각 (x-1)^2=0, (x+3)^2=0의 중근을 적는다.",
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
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "topic": "판별식",
      "task": "매개변수와중근구하기",
      "given": "중근을갖는이차방정식",
      "condition": "NONE"
    },
    "hold": ""
  },
  {
    "id": 22,
    "sourceQid": "Q22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "questionType": "서술형",
    "score": 7,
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
    "content": "이차함수 $y=x^2-kx-2$의 그래프가 $x$축과 서로 다른 두 점에서 만나고, 그 두 점 사이의 거리가 $6$일 때, 모든 실수 $k$의 값을 구하는 과정과 정답을 바르게 서술하시오.",
    "choices": [],
    "answer": "$k=\\pm 2\\sqrt{7}$",
    "solution": "$x$축과의 두 교점의 $x$좌표를 $\\alpha$, $\\beta$라 하면 $\\alpha$, $\\beta$는 이차방정식 $x^2-kx-2=0$의 두 실근이다. 근과 계수의 관계에 의하여 $\\alpha+\\beta=k$, $\\alpha\\beta=-2$이다. 두 점 사이의 거리가 $6$이므로 $|\\alpha-\\beta|=6$이고, 양변을 제곱하면 $$(\\alpha-\\beta)^2=(\\alpha+\\beta)^2-4\\alpha\\beta=k^2-4(-2)=k^2+8=36$$ 따라서 $k^2=28 \\implies k=\\pm 2\\sqrt{7}$이다. (이때 $D=k^2+8>0$이므로 서로 다른 두 점에서 만난다.)",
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
    "difficultyReason": "x절편 거리 조건을 두 근의 차 제곱과 근과 계수의 관계로 변환하는 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "x절편 두 근의 차 |alpha-beta|=6을 제곱해 근과 계수의 관계 (alpha+beta)^2-4alpha*beta=36에 대입한다.",
    "decisiveStep": "k^2+8=36에서 k=±2sqrt(7)을 구한다.",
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
      "topic": "이차함수와x축교점거리",
      "task": "매개변수구하기",
      "given": "두교점사이거리",
      "condition": "NONE"
    },
    "hold": "BINDING_GAP"
  },
  {
    "id": 23,
    "sourceQid": "Q23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "questionType": "서술형",
    "score": 7,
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
    "content": "이차함수 $f(x)$가 다음 조건을 만족시킨다. (가) $f(7)=0$ (나) 모든 실수 $x$에 대하여 $f(x)\\le f(3)$이다. $f(4)=k$라 할 때, $x$에 대한 방정식 $f(x)=kx+3$의 두 실근의 곱이 $-1$일 때, $k$의 값을 구하는 과정과 정답을 바르게 서술하시오.",
    "choices": [],
    "answer": "$\\dfrac{15}{2}$",
    "solution": "조건 (나)에서 $f(x)$는 $x=3$에서 최댓값을 가지므로 위로 볼록하고 대칭축이 $x=3$이다. 조건 (가)에서 $f(7)=0$이므로 대칭성에 의해 $f(-1)=0$이다. 따라서 최고차항의 계수를 $a$ ($a<0$)라 하면 $$f(x)=a(x+1)(x-7)=a{(x-3)^2-16}$$ $f(4)=k$이므로 $k=a(1-16)=-15a \\implies a=-\\dfrac{k}{15}$ ($k>0$)이다. 이제 방정식 $f(x)=kx+3$에 대입하면 $$-\\dfrac{k}{15}(x^2-6x-7)=kx+3$$ 양변에 $-15$를 곱하여 정리하면 $$kx^2+9kx+(45-7k)=0$$ 두 실근의 곱이 $-1$이므로 근과 계수의 관계에 의하여 $$\\dfrac{45-7k}{k}=-1 \\implies 45-7k=-k \\implies 6k=45 \\implies k=\\dfrac{15}{2}$$ (검산: $k=\\dfrac{15}{2}$일 때 $a=-\\dfrac{1}{2}<0$이고 방정식은 $x^2+9x-1=0$으로 판별식 $D=85>0$이므로 조건을 모두 만족시킨다.)",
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
    "difficultyReason": "대칭성과 함숫값으로 이차함수를 매개변수화하고 직선과의 교점 방정식 근의 곱 조건까지 결합한 5단계 문항이다.",
    "level": "상",
    "primaryMethod": "대칭축 x=3과 f(7)=0에서 f(x)=a{(x-3)^2-16}을 세우고 f(4)=k로 a를 소거한 뒤 두 실근의 곱 조건을 푼다.",
    "decisiveStep": "kx^2+9kx+(45-7k)=0의 두 근의 곱 (45-7k)/k=-1에서 k=15/2를 구한다.",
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
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "topic": "이차함수와직선의교점",
      "task": "매개변수구하기",
      "given": "대칭축과함숫값조건",
      "condition": "두실근의곱"
    },
    "hold": "BINDING_GAP"
  }
];
