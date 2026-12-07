window.examTitle = "16_오성중_1학기_기말_중3_유사";
window.examDisplayTitle = "16년 오성중 중3 1학기 기말 유사문제";

window.questionBank = [
  {
    "id": 1,
    "category": "근호를 포함한 식의 계산",
    "standardCourse": "중3",
    "curriculum": "2009",
    "curriculumKey": "2009",
    "courseKey": "M3",
    "standardUnitKey": "M3-01",
    "standardUnit": "실수와 그 계산",
    "standardUnitOrder": 1,
    "subUnitKey": "M3-01-RADICAL_OPERATION",
    "subUnit": "근호를 포함한 식의 계산",
    "subUnitConfidence": "candidate_evidence",
    "subUnitClassificationDepth": "complete_candidate",
    "conceptClusterKey": "제곱근의 성질과 사칙연산 혼합",
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [
      "객관식",
      "근호를 포함한 식의 계산"
    ],
    "wide": false,
    "content": "$\\sqrt{(-3)^2} \\times (-\\sqrt{4^2}) + \\sqrt{98} \\div \\sqrt{2}$의 값은? [4.3점]",
    "choices": [
      "$-19$",
      "$-12$",
      "$-5$",
      "$5$",
      "$19$"
    ],
    "answer": "③",
    "solution": "$\\sqrt{(-3)^2} = |-3| = 3$, $-\\sqrt{4^2} = -4$, $\\sqrt{98} \\div \\sqrt{2} = \\sqrt{\\frac{98}{2}} = \\sqrt{49} = 7$이므로 $$(\\text{준식}) = 3 \\times (-4) + 7 = -12 + 7 = -5$$ 따라서 정답은 ③이다.",
    "score": 4.3,
    "points": 4.3,
    "difficultyBucket": 1,
    "problemTypeKey": "PT_M3_RADICAL_CALCULATION",
    "templateKey": "",
    "crossConceptKeys": [
      "CC_RADICAL_SQUARE_ABSOLUTE_VALUE",
      "CC_RADICAL_DIVISION_SIMPLIFICATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "sourceQid": 1,
    "variationType": "NUMERIC"
  },
  {
    "id": 2,
    "category": "인수분해",
    "standardCourse": "중3",
    "curriculum": "2009",
    "curriculumKey": "2009",
    "courseKey": "M3",
    "standardUnitKey": "M3-02",
    "standardUnit": "다항식의 곱셈과 인수분해",
    "standardUnitOrder": 2,
    "subUnitKey": "M3-02-FACTORIZATION",
    "subUnit": "인수분해",
    "subUnitConfidence": "candidate_evidence",
    "subUnitClassificationDepth": "complete_candidate",
    "conceptClusterKey": "인수분해를 이용한 두 수의 차 계산",
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [
      "객관식",
      "인수분해"
    ],
    "wide": false,
    "content": "$a + b = -3$이고 $a(a + 2) - b(b - 2) = 12$일 때, $a - b$의 값은? [4.3점]",
    "choices": [
      "$-6$",
      "$-4$",
      "$-2$",
      "$2$",
      "$6$"
    ],
    "answer": "①",
    "solution": "주어진 식의 좌변을 전개하여 인수분해하면 $$a(a + 2) - b(b - 2) = a^2 + 2a - b^2 + 2b = (a^2 - b^2) + 2(a + b)$$ $$= (a - b)(a + b) + 2(a + b) = (a + b)(a - b + 2)$$ $a + b = -3$을 대입하면 $$-3(a - b + 2) = 12 \\implies a - b + 2 = -4 \\implies a - b = -6$$ 따라서 정답은 ①이다.",
    "score": 4.3,
    "points": 4.3,
    "difficultyBucket": 2,
    "problemTypeKey": "PT_M3_POLY_FACTORIZATION",
    "templateKey": "",
    "crossConceptKeys": [
      "CC_DIFFERENCE_OF_SQUARES_FACTORIZATION",
      "CC_COMMON_FACTOR_EXTRACTION"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "sourceQid": 2,
    "variationType": "NUMERIC"
  },
  {
    "id": 3,
    "category": "실수와 무리수의 대소 비교",
    "standardCourse": "중3",
    "curriculum": "2009",
    "curriculumKey": "2009",
    "courseKey": "M3",
    "standardUnitKey": "M3-01",
    "standardUnit": "실수와 그 계산",
    "standardUnitOrder": 1,
    "subUnitKey": "M3-01-REAL_NUMBER_COMPARISON",
    "subUnit": "실수와 무리수의 대소 비교",
    "subUnitConfidence": "candidate_evidence",
    "subUnitClassificationDepth": "complete_candidate",
    "conceptClusterKey": "무리수와 실수의 대소 비교",
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [
      "객관식",
      "실수와 무리수의 대소 비교"
    ],
    "wide": false,
    "content": "다음 두 실수의 대소 관계가 옳은 것은? [4.5점]",
    "choices": [
      "$-\\sqrt{18}-1 < -\\sqrt{50}$",
      "$(\\sqrt{6} - \\sqrt{5})^2 > 1$",
      "$2 + \\sqrt{13} > \\sqrt{52} - 1$",
      "$-3 - 4\\sqrt{7} > -3 - 5\\sqrt{5}$",
      "$\\sqrt{12} + \\sqrt{7} > \\sqrt{108} - \\sqrt{7}$"
    ],
    "answer": "④",
    "solution": "각 부등식의 양변을 비교하면\n\n- ① 양변에 $-1$을 곱하고 부등호를 뒤집으면 $\\sqrt{18} + 1 > \\sqrt{50}$과 같다. $\\sqrt{18} + 1 = 3\\sqrt{2} + 1$, $\\sqrt{50} = 5\\sqrt{2}$이므로 $1 - 2\\sqrt{2} = 1 - \\sqrt{8} < 0$ (거짓)  \n- ② $(\\sqrt{6} - \\sqrt{5})^2 = 11 - 2\\sqrt{30} = 11 - \\sqrt{120} < 11 - 10 = 1$ (거짓)  \n- ③ $2 + \\sqrt{13} - (2\\sqrt{13} - 1) = 3 - \\sqrt{13} = \\sqrt{9} - \\sqrt{13} < 0$ (거짓)  \n- ④ $4\\sqrt{7} = \\sqrt{112} < \\sqrt{125} = 5\\sqrt{5}$이므로 $-4\\sqrt{7} > -5\\sqrt{5} \\implies -3 - 4\\sqrt{7} > -3 - 5\\sqrt{5}$ (참)  \n- ⑤ $2\\sqrt{3} + \\sqrt{7} - (6\\sqrt{3} - \\sqrt{7}) = 2\\sqrt{7} - 4\\sqrt{3} = \\sqrt{28} - \\sqrt{48} < 0$ (거짓) 따라서 정답은 ④이다.",
    "score": 4.5,
    "points": 4.5,
    "difficultyBucket": 2,
    "problemTypeKey": "PT_M3_REAL_NUMBER_COMPARISON",
    "templateKey": "",
    "crossConceptKeys": [
      "CC_RADICAL_SIMPLIFICATION",
      "CC_REAL_NUMBER_INEQUALITY"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "sourceQid": 3,
    "variationType": "NUMERIC"
  },
  {
    "id": 4,
    "category": "제곱근과 그 활용",
    "standardCourse": "중3",
    "curriculum": "2009",
    "curriculumKey": "2009",
    "courseKey": "M3",
    "standardUnitKey": "M3-01",
    "standardUnit": "실수와 그 계산",
    "standardUnitOrder": 1,
    "subUnitKey": "M3-01-SQUARE_ROOT",
    "subUnit": "제곱근과 그 활용",
    "subUnitConfidence": "candidate_evidence",
    "subUnitClassificationDepth": "complete_candidate",
    "conceptClusterKey": "반복 중점 연결 정사각형의 한 변의 길이",
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [
      "객관식",
      "제곱근과 그 활용"
    ],
    "wide": false,
    "content": "정사각형 모양의 색종이를 각 변의 중점을 연결한 선분을 자르는 선으로 하여 작은 정사각형을 만든다. 처음 정사각형의 각 변의 중점을 한 번 연결해 작은 정사각형을 만드는 것을 1단계라 하고, 같은 과정을 반복한다. 처음 정사각형의 넓이가 $3$일 때, [4단계]에서 만들어지는 정사각형의 한 변의 길이는? [4.4점]",
    "choices": [
      "$\\frac{\\sqrt{3}}{2}$",
      "$\\frac{\\sqrt{3}}{4}$",
      "$\\frac{3}{8}$",
      "$\\frac{\\sqrt{3}}{8}$",
      "$\\frac{3}{16}$"
    ],
    "answer": "②",
    "solution": "정사각형의 각 변의 중점을 연결하여 만든 정사각형의 넓이는 직전 정사각형 넓이의 $\\frac{1}{2}$배이다.\n\n- [1단계] 넓이: $3 \\times \\frac{1}{2} = \\frac{3}{2}$  \n- [2단계] 넓이: $\\frac{3}{2} \\times \\frac{1}{2} = \\frac{3}{4}$  \n- [3단계] 넓이: $\\frac{3}{4} \\times \\frac{1}{2} = \\frac{3}{8}$  \n- [4단계] 넓이: $\\frac{3}{8} \\times \\frac{1}{2} = \\frac{3}{16}$ 따라서 [4단계] 정사각형의 한 변의 길이는 $\\sqrt{\\frac{3}{16}} = \\frac{\\sqrt{3}}{4}$이다. 정답은 ②이다.",
    "score": 4.4,
    "points": 4.4,
    "difficultyBucket": 2,
    "problemTypeKey": "PT_M3_SQUARE_ROOT_APPLICATION",
    "templateKey": "",
    "crossConceptKeys": [
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA"
    ],
    "conditionKeys": [
      "COND_ITERATION_COUNT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "sourceQid": 4,
    "variationType": "NUMERIC",
    "questionPlan": {
      "status": "COMPOSED",
      "capability": "construction-spike-v1",
      "planPath": "archive/tools/geometry-equation/production/plans/16_오성중_1학기_기말_중3_유사2/q4-problem.plan.json"
    },
    "image": "assets/images/16_오성중_1학기_기말_중3_유사2/q4-problem.svg",
    "imageAlt": "바깥 정사각형에서 네 변의 중점을 잇는 선분이 안쪽 정사각형을 이룬다. 이 그림은 한 번 연결한 단계만 보여 준다.",
    "imageSize": "large",
    "imageSizeOverride": "full"
  },
  {
    "id": 5,
    "category": "인수분해",
    "standardCourse": "중3",
    "curriculum": "2009",
    "curriculumKey": "2009",
    "courseKey": "M3",
    "standardUnitKey": "M3-02",
    "standardUnit": "다항식의 곱셈과 인수분해",
    "standardUnitOrder": 2,
    "subUnitKey": "M3-02-FACTORIZATION",
    "subUnit": "인수분해",
    "subUnitConfidence": "candidate_evidence",
    "subUnitClassificationDepth": "complete_candidate",
    "conceptClusterKey": "수 계산에 알맞은 인수분해 공식 선택",
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [
      "객관식",
      "인수분해"
    ],
    "wide": false,
    "content": "<보기> 중 $42.5^2 - 2 \\times 42.5 \\times 12.5 + 12.5^2$을 계산하는 가장 알맞은 인수분해 공식은? (단, $a \\ne b$) [4.2점]\n\n<보기> ㄱ. $a^2 + 2ab + b^2 = (a + b)^2$ ㄴ. $a^2 - b^2 = (a + b)(a - b)$ ㄷ. $x^2 + (a + b)x + ab = (x + a)(x + b)$ ㄹ. $acx^2 + (ad + bc)x + bd = (ax + b)(cx + d)$ ㅁ. $a^2 - 2ab + b^2 = (a - b)^2$",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄷ",
      "ㄹ",
      "ㅁ"
    ],
    "answer": "⑤",
    "solution": "$a = 42.5$, $b = 12.5$로 놓으면 $$42.5^2 - 2 \\times 42.5 \\times 12.5 + 12.5^2 = a^2 - 2ab + b^2 = (a - b)^2 = (42.5 - 12.5)^2 = 30^2 = 900$$ 따라서 가장 알맞은 공식은 ㅁ이다. 정답은 ⑤이다.",
    "score": 4.2,
    "points": 4.2,
    "difficultyBucket": 1,
    "problemTypeKey": "PT_M3_POLY_FACTORIZATION",
    "templateKey": "",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "sourceQid": 5,
    "variationType": "NUMERIC"
  },
  {
    "id": 6,
    "category": "제곱근과 그 활용",
    "standardCourse": "중3",
    "curriculum": "2009",
    "curriculumKey": "2009",
    "courseKey": "M3",
    "standardUnitKey": "M3-01",
    "standardUnit": "실수와 그 계산",
    "standardUnitOrder": 1,
    "subUnitKey": "M3-01-SQUARE_ROOT",
    "subUnit": "제곱근과 그 활용",
    "subUnitConfidence": "candidate_evidence",
    "subUnitClassificationDepth": "complete_candidate",
    "conceptClusterKey": "두 제곱근이 모두 자연수가 되는 조건",
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [
      "객관식",
      "제곱근과 그 활용"
    ],
    "wide": false,
    "content": "자연수 $k$에 대하여 두 정사각형의 넓이는 각각 $68 - k$, $2k$이고 각 변의 길이는 모두 자연수라고 한다. 두 정사각형의 넓이의 차는? [4.7점]",
    "choices": [
      "$28$",
      "$32$",
      "$36$",
      "$64$",
      "$100$"
    ],
    "answer": "①",
    "solution": "각 변의 길이가 자연수이므로 $68 - k$와 $2k$는 모두 자연수의 제곱이고 $k < 68$이다. $2k$가 제곱수이므로 $k = 2n^2$ ($n$은 자연수) 꼴이다.\n\n- $n = 1$: $k = 2 \\implies 68 - 2 = 66$ (제곱수 아님)  \n- $n = 2$: $k = 8 \\implies 68 - 8 = 60$ (제곱수 아님)  \n- $n = 3$: $k = 18 \\implies 68 - 18 = 50$ (제곱수 아님)  \n- $n = 4$: $k = 32 \\implies 68 - 32 = 36 = 6^2$, $2k = 64 = 8^2$ (성립)  \n- $n = 5$: $k = 50 \\implies 68 - 50 = 18$ (제곱수 아님) 따라서 두 정사각형의 넓이는 $36$과 $64$이므로 넓이의 차는 $64 - 36 = 28$이다. 정답은 ①이다.",
    "score": 4.7,
    "points": 4.7,
    "difficultyBucket": 3,
    "problemTypeKey": "PT_M3_SQUARE_ROOT_APPLICATION",
    "templateKey": "",
    "crossConceptKeys": [
      "CC_PRIME_FACTORIZATION_SQUARE",
      "CC_PERFECT_SQUARE_ENUMERATION"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "sourceQid": 6,
    "variationType": "NUMERIC"
  },
  {
    "id": 7,
    "category": "이차방정식의 활용",
    "standardCourse": "중3",
    "curriculum": "2009",
    "curriculumKey": "2009",
    "courseKey": "M3",
    "standardUnitKey": "M3-03",
    "standardUnit": "이차방정식",
    "standardUnitOrder": 3,
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "subUnit": "이차방정식의 활용",
    "subUnitConfidence": "candidate_evidence",
    "subUnitClassificationDepth": "complete_candidate",
    "conceptClusterKey": "연속한 배수의 제곱의 합과 차",
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [
      "객관식",
      "이차방정식의 활용"
    ],
    "wide": false,
    "content": "양의 연속한 두 $4$의 배수 각각의 제곱의 합이 $656$일 때, 각각의 제곱의 차는? [4.7점]",
    "choices": [
      "$80$",
      "$112$",
      "$144$",
      "$160$",
      "$192$"
    ],
    "answer": "③",
    "solution": "연속한 두 $4$의 배수를 $4n$, $4(n + 1)$ ($n$은 자연수)이라 하면 $$(4n)^2 + {4(n + 1)}^2 = 656$$ $$16n^2 + 16(n^2 + 2n + 1) = 656$$ 양변을 $16$으로 나누면 $$n^2 + n^2 + 2n + 1 = 41 \\implies 2n^2 + 2n - 40 = 0 \\implies n^2 + n - 20 = 0$$ $$(n - 4)(n + 5) = 0 \\implies n = 4\\ (n > 0)$$ 두 $4$의 배수는 $16$과 $20$이므로 각각의 제곱의 차는 $$20^2 - 16^2 = 400 - 256 = 144$$ 따라서 정답은 ③이다.",
    "score": 4.7,
    "points": 4.7,
    "difficultyBucket": 2,
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_WORD_PROBLEM",
    "templateKey": "",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "sourceQid": 7,
    "variationType": "NUMERIC"
  },
  {
    "id": 8,
    "category": "이차방정식",
    "standardCourse": "중3",
    "curriculum": "2009",
    "curriculumKey": "2009",
    "courseKey": "M3",
    "standardUnitKey": "M3-03",
    "standardUnit": "이차방정식",
    "standardUnitOrder": 3,
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "subUnit": "이차방정식",
    "subUnitConfidence": "candidate_evidence",
    "subUnitClassificationDepth": "complete_candidate",
    "conceptClusterKey": "범위 제한이 있는 이차방정식 풀이",
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [
      "객관식",
      "이차방정식"
    ],
    "wide": false,
    "content": "$x$가 $-4$ 이상 $4$ 이하의 정수일 때, $x^2 - 3(x - 2) - 10 = 14$를 만족하는 $x$의 값은? [4.5점]",
    "choices": [
      "$-4$",
      "$-3$",
      "$3$",
      "$-3$ 또는 $6$",
      "$3$ 또는 $-6$"
    ],
    "answer": "②",
    "solution": "주어진 이차방정식을 전개하여 정리하면 $$x^2 - 3x + 6 - 10 - 14 = 0 \\implies x^2 - 3x - 18 = 0$$ $$(x + 3)(x - 6) = 0 \\implies x = -3 \\text{ 또는 } x = 6$$ 이때 $x$는 $-4$ 이상 $4$ 이하의 정수이므로 $x = -3$이다. 정답은 ②이다.",
    "score": 4.5,
    "points": 4.5,
    "difficultyBucket": 1,
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ZERO_PRODUCT",
    "templateKey": "",
    "crossConceptKeys": [
      "CC_QUADRATIC_TRINOMIAL_FACTORIZATION"
    ],
    "conditionKeys": [
      "COND_INTEGER",
      "COND_RANGE"
    ],
    "integrationPattern": "NONE",
    "sourceQid": 8,
    "variationType": "NUMERIC"
  },
  {
    "id": 9,
    "category": "이차방정식",
    "standardCourse": "중3",
    "curriculum": "2009",
    "curriculumKey": "2009",
    "courseKey": "M3",
    "standardUnitKey": "M3-03",
    "standardUnit": "이차방정식",
    "standardUnitOrder": 3,
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "subUnit": "이차방정식",
    "subUnitConfidence": "candidate_evidence",
    "subUnitClassificationDepth": "complete_candidate",
    "conceptClusterKey": "두 이차방정식의 공통근과 나머지 근의 연산",
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [
      "객관식",
      "이차방정식"
    ],
    "wide": false,
    "content": "두 이차방정식 $x^2 - 3x - 10 = 0$과 $(2x + 1)(x + 2) = (2 - x)(x + 2)$의 공통인 근을 $a$, 나머지 두 근을 각각 $b, c$ ($b < c$)라 할 때, $a^2 - b + c$의 값은? [4.5점]",
    "choices": [
      "$\\frac{10}{3}$",
      "$\\frac{14}{3}$",
      "$\\frac{22}{3}$",
      "$\\frac{26}{3}$",
      "$\\frac{28}{3}$"
    ],
    "answer": "④",
    "solution": "첫 번째 방정식을 풀면 $$(x + 2)(x - 5) = 0 \\implies x = -2 \\text{ 또는 } x = 5$$ 두 번째 방정식을 전개하여 정리하면 $$2x^2 + 5x + 2 = 4 - x^2 \\implies 3x^2 + 5x - 2 = 0$$ $$(3x - 1)(x + 2) = 0 \\implies x = -2 \\text{ 또는 } x = \\frac{1}{3}$$ 공통인 근은 $a = -2$이고, $b < c$이므로 $b = \\frac{1}{3},\\ c = 5$이다. 따라서 $a^2 - b + c = (-2)^2 - \\frac{1}{3} + 5 = 9 - \\frac{1}{3} = \\frac{26}{3}$이다. 정답은 ④이다.",
    "score": 4.5,
    "points": 4.5,
    "difficultyBucket": 2,
    "problemTypeKey": "",
    "templateKey": "",
    "crossConceptKeys": [
      "CC_CROSS_MULTIPLICATION_FACTORIZATION"
    ],
    "conditionKeys": [
      "COND_INEQUALITY_CONSTRAINT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "sourceQid": 9,
    "variationType": "NUMERIC"
  },
  {
    "id": 10,
    "category": "이차방정식",
    "standardCourse": "중3",
    "curriculum": "2009",
    "curriculumKey": "2009",
    "courseKey": "M3",
    "standardUnitKey": "M3-03",
    "standardUnit": "이차방정식",
    "standardUnitOrder": 3,
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "subUnit": "이차방정식",
    "subUnitConfidence": "candidate_evidence",
    "subUnitClassificationDepth": "complete_candidate",
    "conceptClusterKey": "문자 계수 이차방정식과 두 근의 비",
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [
      "객관식",
      "이차방정식"
    ],
    "wide": false,
    "content": "이차방정식 $x^2 - (4 - m)x - 4m = 0$의 두 근의 비가 $1 : 3$일 때, 상수 $m$의 값 중 큰 수는? [4.7점]",
    "choices": [
      "$-3 < m < 0$",
      "$1 < m < 3$",
      "$4 < m < 7$",
      "$8 < m < 11$",
      "$-15 < m < -10$"
    ],
    "answer": "①",
    "solution": "주어진 방정식을 인수분해하면 $$(x - 4)(x + m) = 0 \\implies x = 4 \\text{ 또는 } x = -m$$ 두 근의 비가 $1 : 3$이므로\n\n- $4 : (-m) = 1 : 3$일 때: $-m = 12 \\implies m = -12$  \n- $(-m) : 4 = 1 : 3$일 때: $-3m = 4 \\implies m = -\\frac{4}{3}$ 따라서 $m$의 값 중 큰 수는 $-\\frac{4}{3}$이고, $-3 < -\\frac{4}{3} < 0$이므로 정답은 ①이다.",
    "score": 4.7,
    "points": 4.7,
    "difficultyBucket": 3,
    "problemTypeKey": "",
    "templateKey": "",
    "crossConceptKeys": [
      "CC_RATIO",
      "CC_LOGICAL_OR_CASE_SPLIT"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "sourceQid": 10,
    "variationType": "NUMERIC"
  },
  {
    "id": 11,
    "category": "이차방정식",
    "standardCourse": "중3",
    "curriculum": "2009",
    "curriculumKey": "2009",
    "courseKey": "M3",
    "standardUnitKey": "M3-03",
    "standardUnit": "이차방정식",
    "standardUnitOrder": 3,
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "subUnit": "이차방정식",
    "subUnitConfidence": "candidate_evidence",
    "subUnitClassificationDepth": "complete_candidate",
    "conceptClusterKey": "주사위 눈과 이차방정식의 중근 확률",
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [
      "객관식",
      "이차방정식"
    ],
    "wide": false,
    "content": "서로 다른 두 개의 주사위를 동시에 던져서 나온 눈의 수를 각각 $a, b$라 할 때, 이차방정식 $x^2 + 2ax + a + 2b = 0$이 중근을 가질 확률은? [4.4점]",
    "choices": [
      "$\\frac{1}{42}$",
      "$\\frac{1}{36}$",
      "$\\frac{1}{24}$",
      "$\\frac{1}{18}$",
      "$\\frac{1}{12}$"
    ],
    "answer": "⑤",
    "solution": "이차방정식 $x^2 + 2ax + a + 2b = 0$이 중근을 가지려면 $$a^2 - (a + 2b) = 0 \\implies a(a - 1) = 2b$$ $1 \\le a \\le 6$, $1 \\le b \\le 6$인 자연수 순서쌍 $(a, b)$를 구하면\n\n- $a = 1 \\implies b = 0$ (불가능)  \n- $a = 2 \\implies 2 = 2b \\implies b = 1$  \n- $a = 3 \\implies 6 = 2b \\implies b = 3$  \n- $a = 4 \\implies 12 = 2b \\implies b = 6$  \n- $a = 5 \\implies 20 = 2b \\implies b = 10$ (불가능)  \n- $a = 6 \\implies 30 = 2b \\implies b = 15$ (불가능) 만족하는 순서쌍은 $(2, 1), (3, 3), (4, 6)$의 $3$가지이므로 확률은 $\\frac{3}{36} = \\frac{1}{12}$이다. 정답은 ⑤이다.",
    "score": 4.4,
    "points": 4.4,
    "difficultyBucket": 2,
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_DOUBLE_ROOT",
    "templateKey": "",
    "crossConceptKeys": [
      "CC_DIOPHANTINE_NATURAL_BOUND"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER",
      "COND_RANGE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "sourceQid": 11,
    "variationType": "NUMERIC"
  },
  {
    "id": 12,
    "category": "이차함수의 그래프",
    "standardCourse": "중3",
    "curriculum": "2009",
    "curriculumKey": "2009",
    "courseKey": "M3",
    "standardUnitKey": "M3-04",
    "standardUnit": "이차함수와 그래프",
    "standardUnitOrder": 4,
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "subUnit": "이차함수의 그래프",
    "subUnitConfidence": "candidate_evidence",
    "subUnitClassificationDepth": "complete_candidate",
    "conceptClusterKey": "축과 한 점으로 y=a(x-p)^2 계수 구하기",
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [
      "객관식",
      "이차함수의 그래프"
    ],
    "wide": false,
    "content": "이차함수 $y = a(x - p)^2$의 그래프는 축이 $x = 2$이고, 점 $(4, -12)$를 지난다. 이때 $a - p$의 값은? (단, $a, p$는 상수) [4.4점]",
    "choices": [
      "$-7$",
      "$-5$",
      "$-1$",
      "$1$",
      "$5$"
    ],
    "answer": "②",
    "solution": "축의 방정식이 $x = 2$이므로 $p = 2$이다. $y = a(x - 2)^2$의 그래프가 점 $(4, -12)$를 지나므로 대입하면 $$-12 = a(4 - 2)^2 \\implies 4a = -12 \\implies a = -3$$ 따라서 $a - p = -3 - 2 = -5$이다. 정답은 ②이다.",
    "score": 4.4,
    "points": 4.4,
    "difficultyBucket": 1,
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_VERTEX_FORM",
    "templateKey": "",
    "crossConceptKeys": [
      "CC_POINT_ON_CURVE_SUBSTITUTION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "sourceQid": 12,
    "variationType": "NUMERIC"
  },
  {
    "id": 13,
    "category": "이차함수의 그래프",
    "standardCourse": "중3",
    "curriculum": "2009",
    "curriculumKey": "2009",
    "courseKey": "M3",
    "standardUnitKey": "M3-04",
    "standardUnit": "이차함수와 그래프",
    "standardUnitOrder": 4,
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "subUnit": "이차함수의 그래프",
    "subUnitConfidence": "candidate_evidence",
    "subUnitClassificationDepth": "complete_candidate",
    "conceptClusterKey": "일차함수와 이차함수 판별 미로",
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [
      "객관식",
      "이차함수의 그래프"
    ],
    "wide": false,
    "content": "동원이는 A에서 출발한다. 각 갈림길의 식을 정리해 일차함수이면 ‘일차함수’ 열, 이차함수이면 ‘이차함수’ 열의 장소로 이동한다. 동원이가 도착하는 여행지는? [4.2점]\n\n| 갈림길 | 식 | 일차함수 | 이차함수 |\n|---|---|---|---|\n| A | $y=3x-1$ | B | 경주 |\n| B | $y=x^2-2x$ | 남산 | C |\n| C | $y=(x+1)^2-x^2$ | D | 지리산 |\n| D | $y=-2x^2+5$ | 독도 | 설악산 |",
    "choices": [
      "경주",
      "남산",
      "독도",
      "설악산",
      "지리산"
    ],
    "answer": "④",
    "solution": "A의 $3x-1$은 일차함수여서 B로 간다. B의 $x^2-2x$는 이차함수여서 C로 간다. C의 $(x+1)^2-x^2=2x+1$은 일차함수여서 D로 간다. D의 $-2x^2+5$는 이차함수이므로 설악산에 도착한다. 정답은 ④이다.",
    "score": 4.2,
    "points": 4.2,
    "difficultyBucket": 1,
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_DEFINITION",
    "templateKey": "",
    "crossConceptKeys": [
      "CC_FUNCTION_DEGREE_CLASSIFICATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "sourceQid": 13,
    "variationType": "NUMERIC"
  },
  {
    "id": 14,
    "category": "이차함수의 그래프",
    "standardCourse": "중3",
    "curriculum": "2009",
    "curriculumKey": "2009",
    "courseKey": "M3",
    "standardUnitKey": "M3-04",
    "standardUnit": "이차함수와 그래프",
    "standardUnitOrder": 4,
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "subUnit": "이차함수의 그래프",
    "subUnitConfidence": "candidate_evidence",
    "subUnitClassificationDepth": "complete_candidate",
    "conceptClusterKey": "일차함수 그래프로 계수 결정 후 이차함수 감소 구간",
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [
      "객관식",
      "이차함수의 그래프"
    ],
    "wide": false,
    "content": "일차함수 $y = ax + b$의 그래프는 두 점 $(2,0)$, $(0,-6)$을 지난다. 이차함수 $y = b(x - a)^2 + c$의 그래프에서 $x$의 값이 증가할 때 $y$의 값은 감소하는 $x$의 값의 범위는? (단, $a, b, c$는 상수) [4.6점]",
    "choices": [
      "$x < -3$",
      "$x > -3$",
      "$x > 3$",
      "$x < 3$",
      "$x > 0$"
    ],
    "answer": "③",
    "solution": "주어진 직선의 그래프는 $x$절편이 $2$, $y$절편이 $-6$이므로 두 점 $(2, 0)$, $(0, -6)$을 지난다. 따라서 $b = -6$이고, $0 = 2a - 6$에서 $a = 3$이다. 이차함수 $y = -6(x - 3)^2 + c$는 $b = -6 < 0$이므로 위로 볼록하고 축이 $x = 3$이다. 따라서 $x$의 값이 증가할 때 $y$의 값이 감소하는 범위는 $x > 3$이다. 정답은 ③이다.",
    "score": 4.6,
    "points": 4.6,
    "difficultyBucket": 2,
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_AXIS_AND_MONOTONICITY",
    "templateKey": "",
    "crossConceptKeys": [
      "CC_AXIS_OF_SYMMETRY",
      "CC_LEADING_COEFFICIENT_SIGN_EFFECT"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "sourceQid": 14,
    "variationType": "NUMERIC",
    "solutionPlan": {
      "status": "ARCHIVE_BOUND",
      "capability": "multi-curve-figure-v1",
      "planPath": "archive/tools/geometry-equation/production/plans/16_오성중_1학기_기말_중3_유사2/q14-solution.plan.json"
    },
    "solutionImage": "assets/images/16_오성중_1학기_기말_중3_유사2/q14-solution.svg",
    "solutionImageAlt": "세로축을 y에서 c를 뺀 값으로 생각하면 포물선의 꼭짓점은 x가 3인 위치에 있다. 꼭짓점 오른쪽에서 포물선이 내려간다."
  },
  {
    "id": 15,
    "category": "이차함수의 활용",
    "standardCourse": "중3",
    "curriculum": "2009",
    "curriculumKey": "2009",
    "courseKey": "M3",
    "standardUnitKey": "M3-04",
    "standardUnit": "이차함수와 그래프",
    "standardUnitOrder": 4,
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_APPLICATION",
    "subUnit": "이차함수의 활용",
    "subUnitConfidence": "candidate_evidence",
    "subUnitClassificationDepth": "complete_candidate",
    "conceptClusterKey": "이차함수 위 x=y인 점의 좌표와 제곱근 어림",
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [
      "객관식",
      "이차함수의 활용"
    ],
    "wide": false,
    "content": "이차함수 $y = -2x^2 - x + 5$의 그래프 위에는 $x$좌표와 $y$좌표가 같은 점이 있다. $x < 0$일 때, $x$의 값은? [4.6점]",
    "choices": [
      "$-3 < x < -2$",
      "$-2 < x < -1$",
      "$-1 < x < 0$",
      "$-4 < x < -3$",
      "$-5 < x < -4$"
    ],
    "answer": "①",
    "solution": "$x$좌표와 $y$좌표가 같으므로 $y = x$를 대입하면 $$x = -2x^2 - x + 5 \\implies 2x^2 + 2x - 5 = 0$$ 근의 공식에 의해 $$x = \\frac{-1 \\pm \\sqrt{1 - 2(-5)}}{2} = \\frac{-1 \\pm \\sqrt{11}}{2}$$ $x < 0$이므로 $x = \\frac{-1 - \\sqrt{11}}{2}$이다. $3 < \\sqrt{11} < 4$이므로 $-5 < -1 - \\sqrt{11} < -4$에서 $$-\\frac{5}{2} < x < -2$$ 따라서 $-3 < x < -2$이다. 정답은 ①이다.",
    "score": 4.6,
    "points": 4.6,
    "difficultyBucket": 2,
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_PROPERTIES",
    "templateKey": "",
    "crossConceptKeys": [
      "CC_QUADRATIC_FORMULA",
      "CC_SQUARE_ROOT_APPROXIMATION"
    ],
    "conditionKeys": [
      "COND_NEGATIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "sourceQid": 15,
    "variationType": "NUMERIC"
  },
  {
    "id": 16,
    "category": "이차함수의 활용",
    "standardCourse": "중3",
    "curriculum": "2009",
    "curriculumKey": "2009",
    "courseKey": "M3",
    "standardUnitKey": "M3-04",
    "standardUnit": "이차함수와 그래프",
    "standardUnitOrder": 4,
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_APPLICATION",
    "subUnit": "이차함수의 활용",
    "subUnitConfidence": "candidate_evidence",
    "subUnitClassificationDepth": "complete_candidate",
    "conceptClusterKey": "일차함수의 곱으로 만든 이차함수의 최댓값",
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [
      "객관식",
      "이차함수의 활용"
    ],
    "wide": false,
    "content": "일차함수 $f(x)$에 대하여 $f(x) = 3x - 4$일 때, $f(x)f\\left(-\\frac{1}{3}x\\right)$의 최댓값 $M$은? [4.6점]",
    "choices": [
      "$13 < M < 15$",
      "$16 < M < 18$",
      "$18 < M < 20$",
      "$23 < M < 25$",
      "$20 < M < 22$"
    ],
    "answer": "⑤",
    "solution": "$f\\left(-\\frac{1}{3}x\\right) = 3\\left(-\\frac{1}{3}x\\right) - 4 = -x - 4$이므로 $$f(x)f\\left(-\\frac{1}{3}x\\right) = (3x - 4)(-x - 4) = -3x^2 - 8x + 16$$ 표준형으로 변형하면 $$-3\\left(x^2 + \\frac{8}{3}x + \\frac{16}{9} - \\frac{16}{9}\\right) + 16 = -3\\left(x + \\frac{4}{3}\\right)^2 + \\frac{16}{3} + 16 = -3\\left(x + \\frac{4}{3}\\right)^2 + \\frac{64}{3}$$ 따라서 최댓값 $M = \\frac{64}{3} = 21\\frac{1}{3}$이므로 $20 < M < 22$이다. 정답은 ⑤이다.",
    "score": 4.6,
    "points": 4.6,
    "difficultyBucket": 2,
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_EXTREMA",
    "templateKey": "",
    "crossConceptKeys": [
      "CC_QUADRATIC_GENERAL_FORM"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "sourceQid": 16,
    "variationType": "NUMERIC"
  },
  {
    "id": 17,
    "category": "이차방정식의 활용",
    "standardCourse": "중3",
    "curriculum": "2009",
    "curriculumKey": "2009",
    "courseKey": "M3",
    "standardUnitKey": "M3-03",
    "standardUnit": "이차방정식",
    "standardUnitOrder": 3,
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "subUnit": "이차방정식의 활용",
    "subUnitConfidence": "candidate_evidence",
    "subUnitClassificationDepth": "complete_candidate",
    "conceptClusterKey": "정오각형 대각선 닮음과 내부 정오각형 변의 길이",
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [
      "객관식",
      "이차방정식의 활용"
    ],
    "wide": false,
    "content": "한 변의 길이가 $6$인 정오각형의 대각선을 모두 작도하면 내부에 정오각형이 생긴다. 내부에 생긴 정오각형의 한 변의 길이는? [4.8점]",
    "choices": [
      "$2$",
      "$9 - 3\\sqrt{5}$",
      "$9 - 3\\sqrt{3}$",
      "$\\frac{9 - 3\\sqrt{5}}{2}$",
      "$6 - 2\\sqrt{5}$"
    ],
    "answer": "②",
    "solution": "정오각형의 한 대각선의 길이를 $d$라 하면 대각선이 이루는 삼각형의 닮음에 의해 $$d : 6 = 6 : (d - 6) \\implies d^2 - 6d - 36 = 0$$ $d > 0$이므로 $d = 3 + \\sqrt{9 + 36} = 3 + 3\\sqrt{5}$이다. 대각선 하나를 양쪽에서 자르는 두 선분의 길이는 각각 $d - 6$이므로 내부 정오각형의 한 변의 길이는 $$d - 2(d - 6) = 12 - d = 12 - (3 + 3\\sqrt{5}) = 9 - 3\\sqrt{5}$$ 따라서 정답은 ②이다.",
    "score": 4.8,
    "points": 4.8,
    "difficultyBucket": 4,
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_WORD_PROBLEM",
    "templateKey": "",
    "crossConceptKeys": [
      "CC_TRIANGLE_SIMILARITY",
      "CC_QUADRATIC_FORMULA"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "sourceQid": 17,
    "variationType": "NUMERIC",
    "questionPlan": {
      "status": "COMPOSED",
      "capability": "construction-spike-v1",
      "planPath": "archive/tools/geometry-equation/production/plans/16_오성중_1학기_기말_중3_유사2/q17-problem.plan.json"
    },
    "image": "assets/images/16_오성중_1학기_기말_중3_유사2/q17-problem.svg",
    "imageAlt": "정오각형의 모든 대각선이 서로 만나 가운데에 작은 정오각형을 만든다. 바깥 정오각형의 한 변의 길이는 6이다.",
    "imageSize": "large",
    "imageSizeOverride": "full"
  },
  {
    "id": 18,
    "category": "이차방정식의 활용",
    "standardCourse": "중3",
    "curriculum": "2009",
    "curriculumKey": "2009",
    "courseKey": "M3",
    "standardUnitKey": "M3-03",
    "standardUnit": "이차방정식",
    "standardUnitOrder": 3,
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "subUnit": "이차방정식의 활용",
    "subUnitConfidence": "candidate_evidence",
    "subUnitClassificationDepth": "complete_candidate",
    "conceptClusterKey": "원뿔의 겉넓이 조건과 이차방정식",
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [
      "객관식",
      "이차방정식의 활용"
    ],
    "wide": false,
    "content": "밑면의 반지름의 길이가 $3$, 모선의 길이가 $8$인 원뿔이 있다. 모선의 길이는 $8$로 유지하고 밑면의 반지름만 $x$만큼 늘여서 겉넓이가 $95\\pi$가 되도록 할 때, 늘인 양 $x$가 속하는 범위는? [4.8점]",
    "choices": [
      "$0 < x < 1$",
      "$1 < x < 2$",
      "$2 < x < 3$",
      "$3 < x < 4$",
      "$4 < x < 5$"
    ],
    "answer": "④",
    "solution": "늘인 밑면의 반지름의 길이는 $(x + 3)$이므로 겉넓이 식을 세우면 $$\\pi(x + 3)^2 + \\pi(x + 3) \\cdot 8 = 95\\pi$$ 양변을 $\\pi$로 나누어 정리하면 $$x^2 + 6x + 9 + 8x + 24 = 95 \\implies x^2 + 14x - 62 = 0$$ 근의 공식에 의해 ($x > 0$) $$x = -7 + \\sqrt{49 + 62} = -7 + \\sqrt{111}$$ $10 < \\sqrt{111} < 11$이므로 $3 < -7 + \\sqrt{111} < 4$이다. 정답은 ④이다.",
    "score": 4.8,
    "points": 4.8,
    "difficultyBucket": 3,
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_WORD_PROBLEM",
    "templateKey": "",
    "crossConceptKeys": [
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA",
      "CC_SQUARE_ROOT_APPROXIMATION"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "sourceQid": 18,
    "variationType": "NUMERIC"
  },
  {
    "id": 19,
    "category": "이차방정식의 활용",
    "standardCourse": "중3",
    "curriculum": "2009",
    "curriculumKey": "2009",
    "courseKey": "M3",
    "standardUnitKey": "M3-03",
    "standardUnit": "이차방정식",
    "standardUnitOrder": 3,
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "subUnit": "이차방정식의 활용",
    "subUnitConfidence": "candidate_evidence",
    "subUnitClassificationDepth": "complete_candidate",
    "conceptClusterKey": "이등변삼각형 각이등분선 닮음과 이차방정식",
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [
      "객관식",
      "이차방정식의 활용"
    ],
    "wide": false,
    "content": "$\\angle\\text{B} = \\angle\\text{C}$, $\\overline{\\text{AB}} = 6$인 이등변삼각형 $\\text{ABC}$에서 $\\angle\\text{B}$의 이등분선이 $\\overline{\\text{AC}}$와 만나는 점을 $\\text{D}$라 하고, $\\angle\\text{A} = \\angle\\text{ABD}$일 때, $\\overline{\\text{CD}}$의 길이 $x$는? [4.6점]",
    "choices": [
      "$2 < x < 3$",
      "$1 < x < 2$",
      "$3 < x < 4$",
      "$4 < x < 5$",
      "$5 < x < 6$"
    ],
    "answer": "①",
    "solution": "$\\angle\\text{A} = \\angle\\text{ABD} = \\angle\\text{DBC} = \\alpha$라 하면 $\\angle\\text{B} = \\angle\\text{C} = 2\\alpha$이므로 $5\\alpha = 180^\\circ \\implies \\alpha = 36^\\circ$이다. 따라서 $\\triangle\\text{ABD}$와 $\\triangle\\text{BCD}$는 모두 이등변삼각형이므로 $\\overline{\\text{AD}} = \\overline{\\text{BD}} = \\overline{\\text{BC}} = 6 - x$이다. $\\triangle\\text{ABC} \\sim \\triangle\\text{BCD}$ (AA 닮음)이므로 $$6 : (6 - x) = (6 - x) : x$$ $$(6 - x)^2 = 6x \\implies x^2 - 18x + 36 = 0$$ $0 < x < 6$이므로 $x = 9 - \\sqrt{81 - 36} = 9 - 3\\sqrt{5} = 9 - \\sqrt{45}$이다. $6 < \\sqrt{45} < 7$이므로 $2 < 9 - \\sqrt{45} < 3$이다. 정답은 ①이다.",
    "score": 4.6,
    "points": 4.6,
    "difficultyBucket": 3,
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_WORD_PROBLEM",
    "templateKey": "",
    "crossConceptKeys": [
      "CC_TRIANGLE_SIMILARITY",
      "CC_SQUARE_ROOT_APPROXIMATION"
    ],
    "conditionKeys": [
      "COND_RANGE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "sourceQid": 19,
    "variationType": "NUMERIC",
    "solutionPlan": {
      "status": "ARCHIVE_BOUND",
      "capability": "construction-spike-v1",
      "planPath": "archive/tools/geometry-equation/production/plans/16_오성중_1학기_기말_중3_유사2/q19-solution.plan.json"
    },
    "solutionImage": "assets/images/16_오성중_1학기_기말_중3_유사2/q19-solution.svg",
    "solutionImageAlt": "이등변삼각형 ABC에서 점 D는 변 AC 위에 있고 선분 BD는 B의 각을 반으로 나눈다. 전체 삼각형과 삼각형 BCD는 닮음이다."
  },
  {
    "id": 20,
    "category": "이차방정식의 활용",
    "standardCourse": "중3",
    "curriculum": "2009",
    "curriculumKey": "2009",
    "courseKey": "M3",
    "standardUnitKey": "M3-03",
    "standardUnit": "이차방정식",
    "standardUnitOrder": 3,
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "subUnit": "이차방정식의 활용",
    "subUnitConfidence": "candidate_evidence",
    "subUnitClassificationDepth": "complete_candidate",
    "conceptClusterKey": "직사각형 배열 좌석 수 이차방정식",
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [
      "객관식",
      "이차방정식의 활용"
    ],
    "wide": false,
    "content": "학교에서 공연을 준비하기 위해 강당에 직사각형 형태로 좌석을 배치하려고 한다. 세로줄의 수와 가로줄의 수의 합이 $39$가 되도록 $378$명을 배치할 때, 가로줄의 수와 세로줄의 수의 차는? [4.5점]",
    "choices": [
      "$1$",
      "$3$",
      "$5$",
      "$7$",
      "$9$"
    ],
    "answer": "②",
    "solution": "가로줄의 수를 $x$라 하면 세로줄의 수는 $39 - x$이므로 $$x(39 - x) = 378$$ $$x^2 - 39x + 378 = 0$$ $$(x - 18)(x - 21) = 0 \\implies x = 18 \\text{ 또는 } x = 21$$ 따라서 두 줄의 수는 $18$과 $21$이므로 차는 $21 - 18 = 3$이다. 정답은 ②이다.",
    "score": 4.5,
    "points": 4.5,
    "difficultyBucket": 2,
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_WORD_PROBLEM",
    "templateKey": "",
    "crossConceptKeys": [
      "CC_INTEGER_FACTOR_PAIRS"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "NONE",
    "sourceQid": 20,
    "variationType": "NUMERIC"
  },
  {
    "id": 21,
    "category": "이차방정식의 활용",
    "standardCourse": "중3",
    "curriculum": "2009",
    "curriculumKey": "2009",
    "courseKey": "M3",
    "standardUnitKey": "M3-03",
    "standardUnit": "이차방정식",
    "standardUnitOrder": 3,
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "subUnit": "이차방정식의 활용",
    "subUnitConfidence": "candidate_evidence",
    "subUnitClassificationDepth": "complete_candidate",
    "conceptClusterKey": "두 이동 물체의 추월 시간 이차방정식",
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [
      "객관식",
      "이차방정식의 활용"
    ],
    "wide": false,
    "content": "자동차 $\\text{A}$가 자동차 $\\text{B}$보다 $8\\text{ m}$ 앞서 고속도로를 달리고 있다. $x$초 후 $\\text{A}$의 이동거리는 $(10x + 2x^2)\\text{ m}$이고, $\\text{B}$의 이동거리는 $(2x + 3x^2)\\text{ m}$이다. $\\text{B}$가 $\\text{A}$를 처음으로 따라잡는 데 걸리는 시간 $x$는? [4.8점]",
    "choices": [
      "$2 < x < 3$",
      "$5 < x < 6$",
      "$8 < x < 9$",
      "$10 < x < 11$",
      "$12 < x < 13$"
    ],
    "answer": "③",
    "solution": "$\\text{B}$가 $\\text{A}$를 따라잡을 때 $\\text{B}$의 이동거리는 $\\text{A}$의 이동거리보다 $8\\text{ m}$ 더 길므로 $$2x + 3x^2 = (10x + 2x^2) + 8$$ $$x^2 - 8x - 8 = 0$$ 근의 공식에 의해 ($x > 0$) $$x = 4 + \\sqrt{16 + 8} = 4 + \\sqrt{24}$$ $4 < \\sqrt{24} < 5$이므로 $8 < 4 + \\sqrt{24} < 9$이다. 정답은 ③이다.",
    "score": 4.8,
    "points": 4.8,
    "difficultyBucket": 3,
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_WORD_PROBLEM",
    "templateKey": "",
    "crossConceptKeys": [
      "CC_QUADRATIC_FORMULA",
      "CC_SQUARE_ROOT_APPROXIMATION"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "sourceQid": 21,
    "variationType": "NUMERIC"
  },
  {
    "id": 22,
    "category": "이차함수의 활용",
    "standardCourse": "중3",
    "curriculum": "2009",
    "curriculumKey": "2009",
    "courseKey": "M3",
    "standardUnitKey": "M3-04",
    "standardUnit": "이차함수와 그래프",
    "standardUnitOrder": 4,
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_APPLICATION",
    "subUnit": "이차함수의 활용",
    "subUnitConfidence": "candidate_evidence",
    "subUnitClassificationDepth": "complete_candidate",
    "conceptClusterKey": "포물선 위 두 점과 삼각형 넓이 조건으로 x좌표 구하기",
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [
      "객관식",
      "이차함수의 활용"
    ],
    "wide": false,
    "content": "이차함수 $y = x^2 - 2x + 3$의 그래프 위의 두 점 $\\text{B}, \\text{C}$에 대하여 점 $\\text{B}(x, y)$는 점 $\\text{C}$보다 꼭짓점과의 거리가 더 가깝고, 점 $\\text{C}$보다 왼쪽에 있다. 양수 $x$에 대하여 점 $\\text{B}$를 지나고 $x$축과 평행한 직선이 $y$축과 만나는 점을 $\\text{A}$라 하자. $\\triangle\\text{ABC} = 12$, $\\overline{\\text{AB}} = 4$라 할 때, 점 $\\text{C}$의 $x$좌표 $k$의 값은? [4.9점]",
    "choices": [
      "$1 < k < 2$",
      "$2 < k < 3$",
      "$5 < k < 6$",
      "$6 < k < 7$",
      "$4 < k < 5$"
    ],
    "answer": "⑤",
    "solution": "$y = x^2 - 2x + 3 = (x - 1)^2 + 2$의 꼭짓점은 $(1, 2)$이다. $x > 0$이고 $\\overline{\\text{AB}} = 4$이므로 점 $\\text{B}$의 $x$좌표는 $4$이고, $y$좌표는 $4^2 - 2(4) + 3 = 11$이다. 점 $\\text{C}$의 좌표를 $(k, k^2 - 2k + 3)$이라 하면 $\\text{C}$는 $\\text{B}(4, 11)$보다 오른쪽에 있으므로 $k > 4$이고 $y_C > 11$이다. $\\triangle\\text{ABC}$의 밑변 $\\overline{\\text{AB}} = 4$, 높이가 $y_C - 11$이므로 $$\\frac{1}{2} \\times 4 \\times (y_C - 11) = 12 \\implies y_C - 11 = 6 \\implies y_C = 17$$ $$k^2 - 2k + 3 = 17 \\implies k^2 - 2k - 14 = 0$$ $k > 4$이므로 $k = 1 + \\sqrt{1 + 14} = 1 + \\sqrt{15}$이다. $3 < \\sqrt{15} < 4$이므로 $4 < 1 + \\sqrt{15} < 5$이다. 정답은 ⑤이다.",
    "score": 4.9,
    "points": 4.9,
    "difficultyBucket": 4,
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_GRAPH_GEOMETRY",
    "templateKey": "",
    "crossConceptKeys": [
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA",
      "CC_QUADRATIC_FORMULA",
      "CC_SQUARE_ROOT_APPROXIMATION"
    ],
    "conditionKeys": [
      "COND_POSITIVE",
      "COND_INEQUALITY_CONSTRAINT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "sourceQid": 22,
    "variationType": "NUMERIC",
    "solutionPlan": {
      "status": "ARCHIVE_BOUND",
      "capability": "multi-curve-figure-v1",
      "planPath": "archive/tools/geometry-equation/production/plans/16_오성중_1학기_기말_중3_유사2/q22-solution.plan.json"
    },
    "solutionImage": "assets/images/16_오성중_1학기_기말_중3_유사2/q22-solution.svg",
    "solutionImageAlt": "점 A와 B를 잇는 수평선에 밑변이 놓인다. 포물선 위에서 B보다 오른쪽에 있는 점 C의 높이와 밑변 높이의 차가 삼각형의 높이다."
  }
];
