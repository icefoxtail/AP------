/* 24_금당고_1학기_중간_고1_유사 */
window.examTitle = "24_금당고_1학기_중간_고1_유사";
window.examDisplayTitle = "24_금당고_1학기_중간_고1_유사";
window.examMeta = {
  "stem": "24_금당고_1학기_중간_고1_유사",
  "sourceArchiveFile": "original/high/h1/1mid/24_금당고_1학기_중간_고1_기출.js",
  "examFolder": "1mid",
  "grade": "고1",
  "curriculum": "2015",
  "questionCount": 19,
  "totalScore": 100,
  "generatedAt": "2026-11-17",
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
    "score": 4,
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
    "content": "두 다항식 $A=2x^2-y^2$, $B=3x^2+y^2$에 대하여 $A+B$를 간단히 하면?",
    "choices": [
      "$x^2$",
      "$2y^2$",
      "$-5x^2$",
      "$5x^2$",
      "$5x^2+2y^2$"
    ],
    "answer": "④",
    "solution": "$$A+B=(2x^2-y^2)+(3x^2+y^2)=(2+3)x^2+(-1+1)y^2=5x^2$$ 따라서 정답은 ④이다.",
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
    "difficultyReason": "두 이차다항식의 덧셈에서 동류항을 한 번만 정리하면 바로 답이 나오는 정의·기본 연산 문항이다.",
    "level": "하",
    "primaryMethod": "두 다항식 A=2x^2-y^2, B=3x^2+y^2의 동류항끼리 계수를 더하여 정리한다.",
    "decisiveStep": "y^2항의 계수 -1과 1이 상쇄되어 5x^2만 남는 것을 확인한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 덧셈과 뺄셈",
      "l4": "다항식의 덧셈·뺄셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
      "templateKey": "TPL_H1_POLY_OPERATION_DIRECT",
      "why": "high1.json H1-RPM-002(DIRECT_ACTIVE): 이차다항식 A+B 동류항 덧셈"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "topic": "다항식의덧셈",
      "task": "식정리",
      "given": "두이차다항식",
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
    "content": "다항식 $P(x)=3x^3-5x^2+4x-1$을 $x-2$로 나눈 나머지는?",
    "choices": [
      "$9$",
      "$11$",
      "$13$",
      "$15$",
      "$17$"
    ],
    "answer": "②",
    "solution": "나머지정리에 의하여 $P(x)$를 $x-2$로 나눈 나머지는 $P(2)$이다. $$P(2)=3(2)^3-5(2)^2+4(2)-1=24-20+8-1=11$$ 따라서 정답은 ②이다.",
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
    "difficultyReason": "일차식으로 나눈 나머지를 나머지정리 P(2)에 바로 대입해 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "나머지정리에 따라 다항식 P(x)=3x^3-5x^2+4x-1에 x=2를 직접 대입하여 나머지를 구한다.",
    "decisiveStep": "일차식 x-2가 0이 되는 값 x=2를 P(x)에 대입해 24-20+8-1=11을 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "일차식으로 나눈 나머지"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json H1-RPM-009(RPM_ONLY): 나머지정리 P(2) 대입 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "topic": "나머지정리",
      "task": "나머지구하기",
      "given": "삼차다항식과일차식",
      "condition": "NONE"
    },
    "hold": "RPM_ONLY"
  },
  {
    "id": 3,
    "sourceQid": "Q03",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "questionType": "객관식",
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-QUADRATIC_SOLVING",
    "conceptClusterKey": "",
    "category": "이차방정식",
    "tags": [
      "H15-SA-05",
      "H15-SA-05-QUADRATIC_SOLVING"
    ],
    "content": "이차방정식 $x^2-5x+4=0$의 두 근을 $\\alpha$, $\\beta$ ($\\alpha<\\beta$)라고 할 때, $\\alpha-\\beta+\\alpha\\beta$의 값은?",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$5$",
      "$7$"
    ],
    "answer": "①",
    "solution": "$$x^2-5x+4=(x-1)(x-4)=0$$ 두 근은 $1, 4$이고 $\\alpha<\\beta$이므로 $\\alpha=1$, $\\beta=4$이다. 따라서 $$\\alpha-\\beta+\\alpha\\beta=1-4+1\\times 4=1$$ 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "medium",
    "difficultyBoundaryFlag": "B12",
    "difficultyReason": "인수분해로 두 근을 바로 구하고 대소 조건만 반영해 대입하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "이차방정식 x^2-5x+4=0을 인수분해하여 두 근을 구한 뒤 대소 조건 alpha<beta에 맞춰 값을 대입한다.",
    "decisiveStep": "(x-1)(x-4)=0에서 alpha=1, beta=4를 확정하고 alpha-beta+alpha*beta=1을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 근",
      "l4": "인수분해·근의 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json H1-RPM-027(RPM_ONLY): 이차방정식 인수분해로 두 근 구함"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "topic": "이차방정식",
      "task": "식의값구하기",
      "given": "이차방정식과두근대소",
      "condition": "부등식조건"
    },
    "hold": "RPM_ONLY"
  },
  {
    "id": 4,
    "sourceQid": "Q04",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "questionType": "객관식",
    "score": 4,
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
    "content": "이차함수 $y=(x+2)^2+5$의 최솟값은?",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "⑤",
    "solution": "실수 $x$에 대하여 $(x+2)^2\\ge 0$이므로 $$y=(x+2)^2+5\\ge 5$$ 따라서 $x=-2$일 때 최솟값은 $5$이다. 정답은 ⑤이다.",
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
    "difficultyReason": "이미 표준형으로 주어진 이차함수의 꼭짓점에서 최솟값을 바로 읽는 1단계 문항이다.",
    "level": "하",
    "primaryMethod": "표준형 y=(x+2)^2+5에서 완전제곱식 (x+2)^2>=0의 성질을 이용해 최솟값을 읽는다.",
    "decisiveStep": "x=-2일 때 제곱항이 0이 되어 꼭짓점의 y좌표 5가 최솟값임을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "high1.json H1-RPM-037(DIRECT_ACTIVE): 표준형 이차함수 최솟값 읽기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "topic": "이차함수",
      "task": "최솟값구하기",
      "given": "표준형이차함수",
      "condition": "NONE"
    },
    "hold": ""
  },
  {
    "id": 5,
    "sourceQid": "Q05",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "questionType": "객관식",
    "score": 4.2,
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
    "content": "다음 중 옳지 않은 것은? (단, $i=\\sqrt{-1}$)",
    "choices": [
      "$3-4i$의 허수부분은 $-4$이다.",
      "$5$의 허수부분은 $0$이다.",
      "$\\sqrt{-9}\\times\\sqrt{-9}=9$이다.",
      "제곱하여 $-4$가 되는 수는 $\\pm 2i$이다.",
      "$\\sqrt{-25}=5i$이다."
    ],
    "answer": "③",
    "solution": "① $3-4i$의 허수부분은 $-4$이므로 옳다. ② $5=5+0i$이므로 허수부분은 $0$이어서 옳다. ③ $\\sqrt{-9}=3i$이므로 $\\sqrt{-9}\\times\\sqrt{-9}=(3i)^2=9i^2=-9$이다. (거짓) ④ $(\\pm 2i)^2=4i^2=-4$이므로 옳다. ⑤ $\\sqrt{-25}=\\sqrt{25}i=5i$이므로 옳다. 따라서 옳지 않은 것은 ③이다.",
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
    "difficultyReason": "복소수의 기본 정의와 음수의 제곱근 계산 규칙을 직접 확인하는 문항이다.",
    "level": "하",
    "primaryMethod": "복소수의 실수부분·허수부분 정의와 음수의 제곱근 성질 sqrt(-a)=sqrt(a)i를 각 선지에 적용한다.",
    "decisiveStep": "sqrt(-9)*sqrt(-9)=(3i)^2=-9임을 계산하여 ③이 거짓임을 판별한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 뜻",
      "l4": "실수부·허수부"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION",
      "why": "high1.json H1-RPM-021(DIRECT_ACTIVE): 복소수 실수부·허수부 정의와 음수 제곱근 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "topic": "복소수",
      "task": "참거짓판별",
      "given": "복소수와음수의제곱근",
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
    "score": 4.2,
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
    "content": "이차방정식 $x^2+kx+19=0$의 한 허근이 $4-\\sqrt{3}i$일 때, 실수 $k$의 값은? (단, $i=\\sqrt{-1}$)",
    "choices": [
      "$-10$",
      "$-8$",
      "$-6$",
      "$-4$",
      "$8$"
    ],
    "answer": "②",
    "solution": "실수 계수 이차방정식의 한 허근이 $4-\\sqrt{3}i$이므로 다른 한 근은 켤레복소수인 $4+\\sqrt{3}i$이다. 근과 계수의 관계에 의하여 두 근의 합은 $$(4-\\sqrt{3}i)+(4+\\sqrt{3}i)=-k \\implies 8=-k \\implies k=-8$$ 따라서 정답은 ②이다.",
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
    "difficultyReason": "켤레근 성질과 근과 계수의 관계 두 개념을 순차로 연결해 미정계수를 구하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "실수 계수 이차방정식 x^2+kx+19=0의 켤레근 성질과 근과 계수의 관계를 이용한다.",
    "decisiveStep": "다른 한 근이 4+sqrt(3)i임을 잡고 두 근의 합 8=-k에서 k=-8을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "복소수 근",
      "l4": "허근"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
      "templateKey": "TPL_H1_COMPLEX_CONJUGATE_ROOT_EQUATION",
      "why": "high1.json H1-RPM-031(DIRECT_BINDING_GAP): 실계수 이차방정식 켤레근과 근과 계수의 관계"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "topic": "이차방정식의켤레근",
      "task": "계수구하기",
      "given": "실수계수이차방정식과한허근",
      "condition": "실수조건"
    },
    "hold": "BINDING_GAP"
  },
  {
    "id": 7,
    "sourceQid": "Q07",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "questionType": "객관식",
    "score": 4.2,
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
    "content": "임의의 실수 $x$에 대하여 등식 $x^3-ax^2-13x+b=(x-6)(x^2+2x-1)$이 성립할 때, 두 상수 $a$, $b$에 대하여 $a+b$의 값은?",
    "choices": [
      "$4$",
      "$6$",
      "$8$",
      "$10$",
      "$12$"
    ],
    "answer": "④",
    "solution": "우변을 전개하면 $$(x-6)(x^2+2x-1)=x^3+2x^2-x-6x^2-12x+6=x^3-4x^2-13x+6$$ 항등식이므로 양변의 동류항의 계수를 비교하면 $a=4$, $b=6$이다. 따라서 $a+b=4+6=10$이므로 정답은 ④이다.",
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
    "difficultyReason": "다항식을 전개하여 항등식의 계수를 바로 비교하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "우변 (x-6)(x^2+2x-1)을 전개한 뒤 항등식의 계수비교법으로 a, b를 결정한다.",
    "decisiveStep": "전개식 x^3-4x^2-13x+6과 좌변을 비교해 a=4, b=6을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "항등식",
      "l4": "미정계수법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
      "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE",
      "why": "high1.json H1-RPM-007(DIRECT_ACTIVE): 우변 전개 후 항등식 계수비교법"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "topic": "항등식",
      "task": "계수구하기",
      "given": "삼차항등식",
      "condition": "항등식조건"
    },
    "hold": ""
  },
  {
    "id": 8,
    "sourceQid": "Q08",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "questionType": "객관식",
    "score": 4.4,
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
    "content": "다항식 $f(x)$를 $x^2+x-6$으로 나누었을 때의 나머지가 $5$이고, $x^2-2x-3$으로 나누었을 때의 나머지는 $4x+1$이다. $f(x)$를 $x^2-5x+6$으로 나누었을 때의 나머지는?",
    "choices": [
      "$8x-11$",
      "$8x+11$",
      "$5x-5$",
      "$4x-3$",
      "$11x-8$"
    ],
    "answer": "①",
    "solution": "$f(x)$를 $x^2-5x+6=(x-2)(x-3)$으로 나누었을 때의 나머지를 $R(x)=mx+n$이라 하자. $x^2+x-6=(x-2)(x+3)$이므로 $f(2)=5$이고, $x^2-2x-3=(x+1)(x-3)$이므로 $f(3)=4(3)+1=13$이다. 따라서 $$R(2)=2m+n=5, \\quad R(3)=3m+n=13$$ 두 식을 빼면 $m=8$이고, $16+n=5$에서 $n=-11$이다. 그러므로 $R(x)=8x-11$이고, 정답은 ①이다.",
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
    "difficultyReason": "여러 이차식의 인수를 분해해 필요한 함숫값 두 개를 선별하고 연립방정식으로 나머지를 결정하는 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "각 이차 나누는 식을 인수분해하여 f(2)=5, f(3)=13을 추출한 뒤 일차 나머지 R(x)=mx+n에 연립한다.",
    "decisiveStep": "x^2+x-6과 x^2-2x-3의 인수에서 x=2, x=3의 함숫값을 뽑아 2m+n=5, 3m+n=13을 연립한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "고차식 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": "TPL_H1_REMAINDER_COMPOSITE_DIVISOR",
      "why": "high1.json H1-RPM-010(FAMILY_ACTIVE): 제수 인수분해 후 나머지정리 연립"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "topic": "나머지정리",
      "task": "나머지구하기",
      "given": "이차식으로나눈나머지조건",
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
    "score": 4.4,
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
    "content": "$\\sqrt{-2}\\sqrt{-3}+\\dfrac{\\sqrt{-18}}{\\sqrt{-3}}+\\dfrac{\\sqrt{12}}{\\sqrt{-3}}\\times\\sqrt{(-3)^2}$의 값은? (단, $i=\\sqrt{-1}$)",
    "choices": [
      "$-2\\sqrt{6}-6i$",
      "$-2\\sqrt{6}$",
      "$6i$",
      "$2\\sqrt{6}+6i$",
      "$-6i$"
    ],
    "answer": "⑤",
    "solution": "$$\\begin{aligned} \\sqrt{-2}\\sqrt{-3} &= (\\sqrt{2}i)(\\sqrt{3}i) = \\sqrt{6}i^2 = -\\sqrt{6} \\ \\dfrac{\\sqrt{-18}}{\\sqrt{-3}} &= \\dfrac{3\\sqrt{2}i}{\\sqrt{3}i} = \\sqrt{6} \\ \\dfrac{\\sqrt{12}}{\\sqrt{-3}}\\times\\sqrt{(-3)^2} &= \\dfrac{2\\sqrt{3}}{\\sqrt{3}i}\\times 3 = \\dfrac{6}{i} = -6i \\end{aligned}$$ 따라서 구하는 식의 값은 $$-\\sqrt{6}+\\sqrt{6}+(-6i)=-6i$$ 정답은 ⑤이다.",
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
    "difficultyReason": "음수의 제곱근 곱셈·나눗셈 부호 규칙을 각 항에 적용해 합산하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "음수의 제곱근을 허수단위 i로 고쳐 곱셈·나눗셈 부호를 처리하고 sqrt((-3)^2)=|-3|=3으로 계산한다.",
    "decisiveStep": "sqrt(-2)sqrt(-3)=-sqrt(6)과 sqrt(-18)/sqrt(-3)=sqrt(6)의 부호 차이를 정확히 처리해 상쇄시킨다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "주기성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
      "templateKey": "TPL_H1_COMPLEX_I_PERIOD",
      "why": "high1.json H1-RPM-025(DIRECT_ACTIVE): 음수의 제곱근 i 변환 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "topic": "음수의제곱근",
      "task": "식의값구하기",
      "given": "음수의제곱근사칙식",
      "condition": "NONE"
    },
    "hold": ""
  },
  {
    "id": 10,
    "sourceQid": "Q10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "questionType": "객관식",
    "score": 4.4,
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
    "content": "$2x-y=1$을 만족시키는 모든 실수 $x$, $y$에 대하여 $3ax+2by=12$가 항상 성립할 때, 두 상수 $a$, $b$에 대하여 $a+b$의 값은?",
    "choices": [
      "$-2$",
      "$0$",
      "$2$",
      "$4$",
      "$6$"
    ],
    "answer": "③",
    "solution": "$2x-y=1$에서 $y=2x-1$이다. 이를 $3ax+2by=12$에 대입하면 $$3ax+2b(2x-1)=12 \\implies (3a+4b)x-2b=12$$ 이 등식이 모든 실수 $x$에 대하여 성립하므로 $x$에 대한 항등식의 성질에 의하여 $$3a+4b=0, \\quad -2b=12$$ $-2b=12$에서 $b=-6$이고, $3a-24=0$에서 $a=8$이다. 따라서 $a+b=8+(-6)=2$이므로 정답은 ③이다.",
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
    "difficultyReason": "일차관계식을 소거해 일변수 항등식으로 바꾼 뒤 계수를 비교하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "관계식 2x-y=1을 y=2x-1로 정리하여 대입한 뒤 한 문자 x에 대한 항등식 계수비교를 적용한다.",
    "decisiveStep": "(3a+4b)x-2b=12에서 -2b=12, 3a+4b=0을 얻어 a=8, b=-6을 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "항등식",
      "l4": "미정계수법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
      "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE",
      "why": "high1.json H1-RPM-007(DIRECT_ACTIVE): 관계식 대입 후 한 문자 항등식 계수비교"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "topic": "항등식",
      "task": "계수구하기",
      "given": "관계식이주어진항등식",
      "condition": "항등식조건"
    },
    "hold": ""
  },
  {
    "id": 11,
    "sourceQid": "Q11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "questionType": "객관식",
    "score": 4.4,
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
    "content": "모든 실수 $x$에 대하여 등식 $x^8=a_0+a_1(x+1)+a_2(x+1)^2+\\cdots+a_8(x+1)^8$이 성립할 때, $a_1+a_3+a_5+a_7$의 값은? (단, $a_0$, $a_1$, $\\cdots$, $a_8$은 상수이다.)",
    "choices": [
      "$-128$",
      "$128$",
      "$-256$",
      "$256$",
      "$-64$"
    ],
    "answer": "①",
    "solution": "$t=x+1$이라 두면 $x=t-1$이므로 주어진 항등식은 $$(t-1)^8=a_0+a_1t+a_2t^2+\\cdots+a_8t^8$$ $P(t)=(t-1)^8$이라 하면 $$\\begin{aligned} P(1) &= 0^8 = 0 = a_0+a_1+a_2+\\cdots+a_8 \\ P(-1) &= (-2)^8 = 256 = a_0-a_1+a_2-\\cdots+a_8 \\end{aligned}$$ 두 식을 빼면 $$P(1)-P(-1)=-256=2(a_1+a_3+a_5+a_7)$$ 따라서 $a_1+a_3+a_5+a_7=-128$이므로 정답은 ①이다.",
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
    "difficultyReason": "x+1=t 치환과 수치대입(t=±1)을 결합해 홀수 번째 계수합만 분리하는 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "x+1=t로 치환하여 P(t)=(t-1)^8으로 나타낸 뒤 t=1과 t=-1을 대입한 값의 차로 홀수 차수 계수의 합을 구한다.",
    "decisiveStep": "x=0(t=1)과 x=-2(t=-1)를 대입해 P(1)-P(-1)=2(a_1+a_3+a_5+a_7)=-256을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "항등식",
      "l4": "수치대입법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
      "templateKey": "TPL_H1_IDENTITY_SPECIAL_VALUE",
      "why": "high1.json H1-RPM-008(DIRECT_ACTIVE): 치환 후 수치대입 t=1, -1로 홀수 차수 계수 합 구함"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "REINTERPRETATION",
    "item4slot": {
      "topic": "항등식과계수의합",
      "task": "계수합구하기",
      "given": "거듭제곱다항식전개항등식",
      "condition": "항등식조건"
    },
    "hold": ""
  },
  {
    "id": 12,
    "sourceQid": "Q12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "questionType": "객관식",
    "score": 4.6,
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
    "content": "두 실수 $a$, $b$에 대하여 등식 $(i+i^2)+(i^2+i^3)+(i^3+i^4)+\\cdots+(i^{17}+i^{18})=a+bi$가 성립할 때, $a+b$의 값은? (단, $i=\\sqrt{-1}$)",
    "choices": [
      "$-4$",
      "$-2$",
      "$-1$",
      "$0$",
      "$2$"
    ],
    "answer": "④",
    "solution": "주어진 식의 좌변을 앞의 항과 뒤의 항으로 나누어 정리하면 $$(i+i^2+\\cdots+i^{17})+(i^2+i^3+\\cdots+i^{18})$$ $i$의 거듭제곱은 연속한 $4$개 항의 합이 $0$이므로 $$\\begin{aligned} i+i^2+\\cdots+i^{17} &= i+(i^2+i^3+\\cdots+i^{17}) = i+0 = i \\ i^2+i^3+\\cdots+i^{18} &= (i^2+i^3+\\cdots+i^{17})+i^{18} = 0+i^2 = -1 \\end{aligned}$$ 따라서 좌변은 $-1+i$이고, $a=-1$, $b=1$이므로 $a+b=0$이다. 정답은 ④이다.",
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
    "difficultyReason": "항을 재배열한 뒤 i 거듭제곱의 주기성(연속 4항 합=0)을 적용하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "각 괄호의 첫째 항과 둘째 항을 분리하여 i의 거듭제곱의 4주기 성질을 적용한다.",
    "decisiveStep": "i^2부터 i^17까지 16개 항의 합이 0임을 이용해 좌변이 i+i^18=-1+i로 간단히 됨을 찾는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "주기성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
      "templateKey": "TPL_H1_COMPLEX_I_PERIOD",
      "why": "high1.json H1-RPM-025(DIRECT_ACTIVE): i 거듭제곱 4주기성 적용"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "topic": "복소수의거듭제곱",
      "task": "식의값구하기",
      "given": "복소수거듭제곱합등식",
      "condition": "실수조건"
    },
    "hold": ""
  },
  {
    "id": 13,
    "sourceQid": "Q13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "questionType": "객관식",
    "score": 4.6,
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
    "content": "최고차항의 계수가 $-1$인 이차함수 $y=f(x)$의 그래프와 직선 $y=g(x)$가 만나는 두 점의 $x$좌표는 $-a-1$과 $3a+5$이다. $h(x)=f(x)-g(x)$라 할 때, 함수 $y=h(x)$의 최댓값을 $P(a)$라 하자. $P(1)$의 값은?",
    "choices": [
      "$16$",
      "$25$",
      "$36$",
      "$49$",
      "$64$"
    ],
    "answer": "②",
    "solution": "$h(x)=f(x)-g(x)$는 최고차항의 계수가 $-1$이고 $h(-a-1)=0$, $h(3a+5)=0$인 이차함수이므로 $$h(x)=-(x+a+1)(x-3a-5)$$ 이다. 두 근의 중점은 $\\dfrac{(-a-1)+(3a+5)}{2}=a+2$이므로 $x=a+2$에서 최댓값을 갖는다. $x=a+2$를 대입하면 두 근과의 거리가 각각 $\\dfrac{(3a+5)-(-a-1)}{2}=2a+3$이므로 $$P(a)=h(a+2)=-(2a+3)(-(2a+3))=(2a+3)^2$$ 따라서 $P(1)=(2\\times 1+3)^2=25$이므로 정답은 ②이다.",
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
    "difficultyReason": "이차함수와 직선의 교점을 차함수 h(x)의 인수로 재해석하여 최댓값을 매개변수 식으로 구하는 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "두 교점의 x좌표를 근으로 갖는 차함수 h(x)=f(x)-g(x)=-(x+a+1)(x-3a-5)를 세우고 대칭축에서 최댓값 P(a)를 구한다.",
    "decisiveStep": "대칭축 x=a+2를 대입해 P(a)=(2a+3)^2임을 얻고 a=1을 대입해 25를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "high1.json H1-RPM-037(DIRECT_ACTIVE): 차함수 인수식 설정 후 대칭축 최댓값 구함"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "REINTERPRETATION",
    "item4slot": {
      "topic": "이차함수와직선",
      "task": "최댓값구하기",
      "given": "교점의x좌표와최고차항계수",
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
    "content": "세 실수 $a$, $b$, $c$에 대하여 $a+b+c=3\\sqrt{2}$, $a^2+b^2+c^2=6$일 때, $abc$의 값은?",
    "choices": [
      "$\\sqrt{2}$",
      "$\\dfrac{3\\sqrt{2}}{2}$",
      "$2\\sqrt{2}$",
      "$3\\sqrt{2}$",
      "$4\\sqrt{2}$"
    ],
    "answer": "③",
    "solution": "곱셈 공식의 변형에 의하여 $$(a+b+c)^2=a^2+b^2+c^2+2(ab+bc+ca)$$ 이므로 $$18=6+2(ab+bc+ca) \\implies ab+bc+ca=6$$ 따라서 $a^2+b^2+c^2-(ab+bc+ca)=6-6=0$이고, $$\\dfrac{1}{2}\\left{(a-b)^2+(b-c)^2+(c-a)^2\\right}=0$$ $a$, $b$, $c$는 실수이므로 $a=b=c$이다. $a+b+c=3\\sqrt{2}$에서 $a=b=c=\\sqrt{2}$이므로 $$abc=(\\sqrt{2})^3=2\\sqrt{2}$$ 정답은 ③이다.",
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
    "difficultyReason": "대칭식 변형과 제곱합 0 조건을 순차로 연결해 세 문자의 값을 결정하는 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "곱셈공식의 변형으로 ab+bc+ca=6을 구한 뒤 (a-b)^2+(b-c)^2+(c-a)^2=0으로 a=b=c를 도출한다.",
    "decisiveStep": "a^2+b^2+c^2=ab+bc+ca=6에서 실수 조건에 의해 a=b=c=sqrt(2)임을 확정한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해의 활용",
      "l4": "조건식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_APPLICATION",
      "why": "high1.json H1-RPM-020(DIRECT_ACTIVE): 곱셈공식 변형과 완전제곱합=0으로 정삼각형 도출"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "topic": "곱셈공식의변형",
      "task": "식의값구하기",
      "given": "세수의합과제곱합",
      "condition": "실수조건"
    },
    "hold": ""
  },
  {
    "id": 15,
    "sourceQid": "Q15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "questionType": "객관식",
    "score": 4.8,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONDITION",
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
    "content": "$a$, $b$가 $0$이 아닌 실수일 때, 두 이차함수 $f(x)=x^2+2ax+b^2$과 $g(x)=x^2+2bx+a^2$에 대하여 <보기>에서 항상 옳은 것만을 있는 대로 고른 것은? <보기> ㄱ. $|a|>|b|$이면 방정식 $f(x)=0$은 서로 다른 두 실근을 갖는다. ㄴ. 두 방정식 $f(x)=0$, $g(x)=0$ 중 적어도 하나는 실근을 갖는다. ㄷ. $a\\ne b$일 때, 두 이차함수 $y=f(x)$와 $y=g(x)$의 그래프가 만나는 점의 $x$좌표는 $\\dfrac{a+b}{2}$이다.",
    "choices": [
      "ㄱ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "⑤",
    "solution": "ㄱ. $f(x)=0$의 판별식 $\\dfrac{D_f}{4}=a^2-b^2$에서 $|a|>|b|$이면 $a^2>b^2$이므로 $\\dfrac{D_f}{4}>0$이다. 따라서 서로 다른 두 실근을 갖는다. (참) ㄴ. $\\dfrac{D_f}{4}=a^2-b^2$, $\\dfrac{D_g}{4}=b^2-a^2=-\\dfrac{D_f}{4}$이므로 두 값 중 적어도 하나는 $0$ 이상이다. 따라서 두 방정식 중 적어도 하나는 실근(중근 포함)을 갖는다. (참) ㄷ. $f(x)=g(x)$에서 $2ax+b^2=2bx+a^2 \\implies 2(a-b)x=a^2-b^2=(a-b)(a+b)$이다. $a\\ne b$이므로 양변을 $2(a-b)$로 나누면 $x=\\dfrac{a+b}{2}$이다. (참) 따라서 옳은 것은 ㄱ, ㄴ, ㄷ이므로 정답은 ⑤이다.",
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
    "difficultyReason": "매개변수 부호·대소 경우를 나누어 ㄱ·ㄴ·ㄷ 명제를 각각 판별해야 하는 4단계 문항이다.",
    "level": "상",
    "primaryMethod": "두 이차방정식의 판별식 a^2-b^2, b^2-a^2의 부호 관계와 교점 방정식 f(x)=g(x)의 0 나누기 가능 조건을 따진다.",
    "decisiveStep": "D_f/4 + D_g/4 = 0 관계로 실근 존재성을 판별하고 a!=b 조건 하에서 교점 x좌표 (a+b)/2를 확정한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "그래프와 근",
      "l4": "판별식과 위치"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY",
      "why": "high1.json H1-RPM-034(DIRECT_ACTIVE): 두 이차방정식 판별식 부호와 교점 조건 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONZERO"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "topic": "이차방정식의판별식",
      "task": "참거짓판별",
      "given": "두이차함수와매개변수",
      "condition": "0이아닌실수"
    },
    "hold": ""
  },
  {
    "id": 16,
    "sourceQid": "Q16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "questionType": "객관식",
    "score": 5,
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
    "content": "이차함수 $f(x)$가 다음 조건을 만족시킨다. (가) $f(8)=0$ (나) 모든 실수 $x$에 대하여 $f(x)\\le f(4)$이다. (다) 실수 $p$에 대하여 $p\\le x\\le p+2$에서 함수 $f(x)$의 최솟값을 $g(p)$라 할 때, 함수 $g(p)$의 최댓값이 $5$이다. 이때, $f(4)$의 값은?",
    "choices": [
      "$\\dfrac{10}{3}$",
      "$\\dfrac{13}{3}$",
      "$\\dfrac{16}{3}$",
      "$\\dfrac{19}{3}$",
      "$\\dfrac{22}{3}$"
    ],
    "answer": "③",
    "solution": "조건 (나)에서 $f(x)$는 $x=4$에서 최댓값을 가지므로 위로 볼록하고 대칭축은 $x=4$이다. 조건 (가)에서 $f(8)=0$이므로 대칭성에 의해 $f(0)=0$이고, 최고차항의 계수를 $-k$ ($k>0$)라 하면 $$f(x)=-kx(x-8)=k{16-(x-4)^2}$$ 길이 $2$인 구간 $[p, p+2]$에서 위로 볼록한 이차함수의 최솟값 $g(p)$는 대칭축 $x=4$에서 더 멀리 떨어진 끝점에서 결정된다. 따라서 $g(p)$가 최대가 되려면 구간의 중심이 $x=4$인 구간 $[3, 5]$를 잡아야 하며, 이때 $p=3$이고 최댓값은 $$g(3)=f(3)=f(5)=k(16-1)=15k$$ 조건 (다)에 의하여 $15k=5$이므로 $k=\\dfrac{1}{3}$이다. 따라서 $$f(4)=16k=\\dfrac{16}{3}$$ 정답은 ③이다.",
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
    "difficultyReason": "함수식 작성과 동적 구간 최솟값 함수 g(p)의 최댓값 조건을 결합한 4단계 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "대칭축 x=4와 근 x=8에서 f(x)=k{16-(x-4)^2}을 세운 뒤 이동 구간 [p, p+2] 최솟값의 최댓값이 구간 [3, 5]에서 발생함을 이용한다.",
    "decisiveStep": "위로 볼록한 함수의 길이 2 구간 최솟값이 최대가 되는 위치가 대칭구간 [3, 5]임을 파악해 15k=5를 푼다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "high1.json H1-RPM-037(DIRECT_ACTIVE): 대칭축과 근으로 식 설정 후 이동 구간 최솟값의 최댓값"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RANGE"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "topic": "이차함수의최대최소",
      "task": "함숫값구하기",
      "given": "대칭축과이동구간최솟값",
      "condition": "구간최솟값의최댓값"
    },
    "hold": ""
  },
  {
    "id": 17,
    "sourceQid": "Q17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "questionType": "서술형",
    "score": 6,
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
    "content": "다항식 $f(x)$를 $x^2+3$으로 나누었을 때의 나머지가 $2x-1$이고, $x+1$로 나누었을 때의 나머지가 $9$이다. $f(x)$를 $(x^2+3)(x+1)$로 나누었을 때의 나머지 $R(x)$를 구하는 과정을 서술하시오.",
    "choices": [],
    "answer": "$3x^2+2x+8$",
    "solution": "$f(x)$를 삼차식 $(x^2+3)(x+1)$로 나누었을 때의 몫을 $Q(x)$, 나머지를 $R(x)$라 하면 $R(x)$는 이차 이하의 다항식이고 $$f(x)=(x^2+3)(x+1)Q(x)+R(x)$$ $f(x)$를 $x^2+3$으로 나누었을 때의 나머지가 $2x-1$이므로 $R(x)$를 $x^2+3$으로 나눈 나머지도 $2x-1$이다. 따라서 상수 $c$에 대하여 $$R(x)=c(x^2+3)+2x-1$$ 로 놓을 수 있다. 한편 $f(x)$를 $x+1$로 나누었을 때의 나머지가 $9$이므로 나머지정리에 의하여 $f(-1)=9$이고, $$R(-1)=f(-1)=c((-1)^2+3)+2(-1)-1=4c-3=9$$ $$4c=12 \\implies c=3$$ 따라서 구하는 나머지는 $$R(x)=3(x^2+3)+2x-1=3x^2+2x+8$$",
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
    "difficultyReason": "인수분해되지 않는 이차 인수를 포함한 삼차식 나눗셈의 나머지 설정법을 적용하는 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "삼차식으로 나눈 나머지 R(x)를 c(x^2+3)+2x-1 형태로 설정한 뒤 f(-1)=9를 대입해 c를 결정한다.",
    "decisiveStep": "R(x)를 x^2+3으로 나눈 몫을 상수 c로 두어 R(-1)=4c-3=9에서 c=3을 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "고차식 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": "TPL_H1_REMAINDER_COMPOSITE_DIVISOR",
      "why": "high1.json H1-RPM-010(FAMILY_ACTIVE): 삼차식 나눗셈 나머지 R(x) 설정 후 수치대입"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "topic": "나머지정리",
      "task": "나머지구하기",
      "given": "삼차식으로나눈나머지조건",
      "condition": "NONE"
    },
    "hold": ""
  },
  {
    "id": 18,
    "sourceQid": "Q18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "questionType": "서술형",
    "score": 12,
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
    "content": "홀수인 모든 자연수 $n$에 대하여 다항식 $x^n(x^2+ax+b)$를 $(x+2)^2$으로 나누었을 때의 나머지가 $2^{n+1}(x+2)$일 때, $a^2+b^2$의 값을 구하는 과정을 서술하시오.",
    "choices": [],
    "answer": "$4$",
    "solution": "조건이 홀수인 모든 자연수 $n$에 대하여 성립하므로 $n=1$일 때도 성립한다. $n=1$을 대입하면 $$x(x^2+ax+b)=(x+2)^2Q(x)+4(x+2)$$ 양변에 $x=-2$를 대입하면 $$-2(4-2a+b)=0 \\implies b=2a-4$$ 이를 $x^2+ax+b$에 대입하여 인수분해하면 $$x^2+ax+2a-4=(x+2)(x+a-2)$$ 이므로 위 항등식은 $$x(x+2)(x+a-2)=(x+2)^2Q(x)+4(x+2)$$ 양변을 $x+2$로 나누면 항등식 $$x(x+a-2)=(x+2)Q(x)+4$$ 가 성립한다. 여기에 $x=-2$를 대입하면 $$-2(-2+a-2)=4 \\implies -2(a-4)=4 \\implies a-4=-2 \\implies a=2$$ 따라서 $b=2(2)-4=0$이다. (검산: $a=2, b=0$이면 $x^n(x^2+2x)=x^{n+1}(x+2)$이고, $n$이 홀수이므로 $n+1$은 짝수이다. $x^{n+1}=(x+2-2)^{n+1}$을 $x+2$로 나눈 나머지는 $(-2)^{n+1}=2^{n+1}$이므로 $x^{n+1}(x+2)$를 $(x+2)^2$으로 나눈 나머지는 $2^{n+1}(x+2)$가 되어 모든 홀수 $n$에 대해 성립한다.) 그러므로 구하는 값은 $$a^2+b^2=2^2+0^2=4$$",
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
    "difficultyReason": "완전제곱식 (x+2)^2 나눗셈에서 인수 약분 후 재대입 및 홀수 n 일반화 검증까지 필요한 5단계 최고난도 문항이다.",
    "level": "상",
    "primaryMethod": "n=1을 대입한 항등식에서 x=-2를 대입해 b=2a-4를 얻고 (x+2)를 약분한 뒤 다시 x=-2를 대입해 a, b를 구한다.",
    "decisiveStep": "(x+2)를 인수로 뽑아 양변에서 약분한 식 x(x+a-2)=(x+2)Q(x)+4에 x=-2를 재대입한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "고차식 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": "TPL_H1_REMAINDER_COMPOSITE_DIVISOR",
      "why": "high1.json H1-RPM-010(FAMILY_ACTIVE): n=1 대입 후 인수정리 약분·재대입"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "topic": "나머지정리",
      "task": "식의값구하기",
      "given": "완전제곱식나눗셈항등식",
      "condition": "홀수자연수조건"
    },
    "hold": ""
  },
  {
    "id": 19,
    "sourceQid": "Q19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "questionType": "서술형",
    "score": 12,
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
    "content": "두 이차함수 $y=f(x)$, $y=g(x)$와 일차함수 $y=h(x)$에 대하여 두 함수 $y=f(x)$, $y=h(x)$의 그래프가 접하는 점의 $x$좌표를 $\\alpha$, 두 함수 $y=g(x)$, $y=h(x)$의 그래프가 접하는 점의 $x$좌표를 $\\beta$라 할 때, 다음 조건을 만족시킨다. (가) 두 함수 $y=f(x)$와 $y=g(x)$의 최고차항의 계수는 각각 $4$와 $1$이다. (나) 두 양수 $\\alpha$, $\\beta$에 대하여 $\\alpha:\\beta=1:3$이다. 두 이차함수 $y=f(x)$와 $y=g(x)$의 그래프가 만나는 점의 $x$좌표가 $p$, $q$일 때, $\\dfrac{|p-q|}{\\alpha}$의 값을 구하는 과정을 서술하시오.",
    "choices": [],
    "answer": "$\\dfrac{8}{3}$",
    "solution": "직선 $y=h(x)$가 $y=f(x)$와 $x=\\alpha$에서 접하고 $y=g(x)$와 $x=\\beta$에서 접하므로 조건 (가)에 의하여 $$f(x)-h(x)=4(x-\\alpha)^2, \\quad g(x)-h(x)=(x-\\beta)^2$$ 두 이차함수 $y=f(x)$와 $y=g(x)$의 교점의 $x$좌표 $p, q$는 방정식 $f(x)=g(x)$, 즉 $f(x)-h(x)=g(x)-h(x)$의 두 실근이므로 $$4(x-\\alpha)^2=(x-\\beta)^2$$ 조건 (나)에서 $\\beta=3\\alpha$ ($\\alpha>0$)이므로 대입하면 $$4(x-\\alpha)^2=(x-3\\alpha)^2$$ $t=\\dfrac{x}{\\alpha}$라 두면 $$4(t-1)^2=(t-3)^2 \\implies 4t^2-8t+4=t^2-6t+9 \\implies 3t^2-2t-5=0$$ 인수분해하면 $(3t-5)(t+1)=0$이므로 $t=\\dfrac{5}{3}$ 또는 $t=-1$이다. 따라서 두 교점의 $x$좌표는 $\\dfrac{5}{3}\\alpha$, $-\\alpha$이고, 구하는 값은 $$\\dfrac{|p-q|}{\\alpha}=\\left|\\dfrac{5}{3}-(-1)\\right|=\\dfrac{8}{3}$$",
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
    "difficultyReason": "접선식 작성과 h(x) 소거, 비율 치환 t=x/alpha를 결합해 두 교점의 거리비를 구하는 4단계 문항이다.",
    "level": "상",
    "primaryMethod": "접선 조건으로 f(x)-h(x)=4(x-alpha)^2, g(x)-h(x)=(x-beta)^2를 세우고 h(x)를 소거한 방정식에서 비율 t=x/alpha로 치환해 푼다.",
    "decisiveStep": "4(x-alpha)^2=(x-3alpha)^2을 t=x/alpha로 치환해 3t^2-2t-5=0의 두 근 차 8/3을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "접선 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "high1.json H1-RPM-036(DIRECT_ACTIVE): 접선 조건 차함수 설정 후 비율 치환 풀이"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "REINTERPRETATION",
    "item4slot": {
      "topic": "이차함수와직선",
      "task": "선분길이비구하기",
      "given": "공통접선과접점비율",
      "condition": "양수조건"
    },
    "hold": ""
  }
];
