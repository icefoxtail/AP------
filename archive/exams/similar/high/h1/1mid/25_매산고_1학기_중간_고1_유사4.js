window.examTitle = "25_매산고_1학기_중간_고1_유사4";
window.examDisplayTitle = "2025 매산고 1학기 중간고사 고1 수학 유사4";
window.examMeta = {
  "stem": "25_매산고_1학기_중간_고1_유사4",
  "sourceArchiveFile": "original/high/h1/1mid/25_매산고_1학기_중간_고1_기출.js",
  "examFolder": "1mid",
  "grade": "고1",
  "curriculum": "2022",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 4,
  "questionCount": 20,
  "totalScore": 100.0,
  "ans_seq": [
    5,
    2,
    3,
    1,
    3,
    5,
    3,
    2,
    4,
    4,
    2,
    1,
    1,
    5,
    4
  ]
};
window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-01",
    "subUnitKey": "H22-C-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H22-C-01-POLYNOMIAL_BASIC",
    "category": "다항식의 전개",
    "tags": [
      "곱셈 공식",
      "다항식의 계수"
    ],
    "content": "다항식 $(ax+3y-2z)^2$의 전개식에서 $xz$의 계수가 $-16$일 때, $xy$의 계수와 $yz$의 계수의 합은? (단, $a$는 상수) [3.8점]",
    "choices": [
      "$-12$",
      "$-6$",
      "$0$",
      "$6$",
      "$12$"
    ],
    "answer": "⑤",
    "solution": "$(ax+3y-2z)^2=a^2x^2+9y^2+4z^2+6axy-12yz-4axz$\n전개식에서 $xz$의 계수는 $-4a$이므로 $-4a=-16 \\implies a=4$이다.\n따라서 $xy$의 계수는 $6a=24$, $yz$의 계수는 $-12$이므로 구하는 합은 $24+(-12)=12$이다.",
    "questionPlan": {
      "reason": "삼항 완전제곱식의 전개에서 xz 계수로 a를 정한 뒤 xy와 yz 계수의 합을 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$-4a=-16$에서 $a=4$를 구하고 $6a+(-12)=12$를 계산하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "미정계수 $a$를 $xz$ 계수에서 먼저 구한 뒤 $xy$와 $yz$ 계수의 합 $12$를 구하게 했다.",
    "primaryMethod": "$xz$의 계수 $-4a=-16$에서 $a=4$를 구한다.",
    "decisiveStep": "$xy$의 계수 $24$와 $yz$의 계수 $-12$를 더해 $12$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-136",
    "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
    "templateKey": "TPL_H1_FORMULA_SYMMETRIC"
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_EQUATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_EQUATION",
    "category": "근과 계수의 관계",
    "tags": [
      "근과 계수의 관계",
      "곱셈 공식의 변형"
    ],
    "content": "이차방정식 $3x^2-6x+2=0$의 두 근을 $\\alpha, \\beta$라 할 때, $\\dfrac{1}{\\alpha^3}+\\dfrac{1}{\\beta^3}$의 값은? [3.9점]",
    "choices": [
      "$9$",
      "$\\dfrac{27}{2}$",
      "$18$",
      "$\\dfrac{45}{2}$",
      "$27$"
    ],
    "answer": "②",
    "solution": "근과 계수의 관계에 의하여 $\\alpha+\\beta=2$, $\\alpha\\beta=\\dfrac{2}{3}$이다.\n따라서 $\\dfrac{1}{\\alpha}+\\dfrac{1}{\\beta}=\\dfrac{\\alpha+\\beta}{\\alpha\\beta}=\\dfrac{2}{\\frac{2}{3}}=3$이고 $\\dfrac{1}{\\alpha\\beta}=\\dfrac{3}{2}$이므로\n$$\\dfrac{1}{\\alpha^3}+\\dfrac{1}{\\beta^3}=\\left(\\dfrac{1}{\\alpha}+\\dfrac{1}{\\beta}\\right)^3-3\\cdot\\dfrac{1}{\\alpha\\beta}\\left(\\dfrac{1}{\\alpha}+\\dfrac{1}{\\beta}\\right)=3^3-3\\cdot\\dfrac{3}{2}\\cdot 3=27-\\dfrac{27}{2}=\\dfrac{27}{2}$$",
    "questionPlan": {
      "reason": "이차방정식의 두 근의 역수의 세제곱 합을 근과 계수의 관계로 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$\\frac{1}{\\alpha}+\\frac{1}{\\beta}=3$, $\\frac{1}{\\alpha\\beta}=\\frac{3}{2}$을 세제곱 합 공식에 대입하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "역수의 1차·2차 합에서 역수의 세제곱 합 $\\frac{1}{\\alpha^3}+\\frac{1}{\\beta^3}$으로 차수를 높였다.",
    "primaryMethod": "$\\frac{1}{\\alpha}+\\frac{1}{\\beta}=3$과 $\\frac{1}{\\alpha\\beta}=\\frac{3}{2}$를 구한다.",
    "decisiveStep": "세제곱 합 공식으로 $27-\\frac{27}{2}=\\frac{27}{2}$를 계산한다.",
    "crossConceptKeys": [
      "CC_MULTIPLICATION_FORMULA"
    ],
    "conditionKeys": [],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-162",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-04",
    "subUnitKey": "H22-C-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H22-C-04-COMPLEX_OPERATION",
    "category": "복소수의 거듭제곱",
    "tags": [
      "분모의 실수화",
      "복소수의 연산"
    ],
    "content": "$\\left(\\dfrac{1+i}{1-i}\\right)^5+3\\left(\\dfrac{1-i}{1+i}\\right)^4=a+bi$일 때, 실수 $a, b$에 대하여 $a+2b$의 값은? (단, $i=\\sqrt{-1}$) [4.0점]",
    "choices": [
      "$1$",
      "$3$",
      "$5$",
      "$7$",
      "$9$"
    ],
    "answer": "③",
    "solution": "$\\dfrac{1+i}{1-i}=\\dfrac{(1+i)^2}{2}=i$, $\\dfrac{1-i}{1+i}=\\dfrac{(1-i)^2}{2}=-i$이므로\n$$\\left(\\dfrac{1+i}{1-i}\\right)^5+3\\left(\\dfrac{1-i}{1+i}\\right)^4=i^5+3(-i)^4=i+3\\cdot 1=3+i$$\n$a, b$가 실수이므로 $a=3, b=1$이고 $a+2b=3+2\\cdot 1=5$이다.",
    "questionPlan": {
      "reason": "복소수 분수식의 거듭제곱을 실수화 후 계산하여 실수부와 허수부 일차결합을 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$i^5+3(-i)^4=3+i$에서 $a=3, b=1$을 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "거듭제곱 지수를 $5, 4$로 바꾸고 덧셈 결합 $a+2b=5$를 구하게 했다.",
    "primaryMethod": "$\\frac{1+i}{1-i}=i$와 $\\frac{1-i}{1+i}=-i$를 간단히 한다.",
    "decisiveStep": "$i^5+3(-i)^4=3+i$에서 $a=3, b=1$을 구해 $a+2b=5$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_NUMBER"
    ],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-156",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "category": "이차함수의 그래프와 x축",
    "tags": [
      "이차함수와 x축",
      "판별식"
    ],
    "content": "이차함수 $y=x^2-2(a-1)x+a^2-3a+1$의 그래프가 $x$축과 만나지 않도록 하는 정수 $a$의 최댓값은? [4.0점]",
    "choices": [
      "$-1$",
      "$0$",
      "$1$",
      "$2$",
      "$3$"
    ],
    "answer": "①",
    "solution": "이차함수의 그래프가 $x$축과 만나지 않으려면 이차방정식 $x^2-2(a-1)x+a^2-3a+1=0$의 판별식 $D<0$이어야 한다.\n$$\\dfrac{D}{4}=(a-1)^2-(a^2-3a+1)=a^2-2a+1-a^2+3a-1=a<0$$\n따라서 $a<0$을 만족시키는 정수 $a$의 최댓값은 $-1$이다.",
    "questionPlan": {
      "reason": "이차함수의 그래프가 x축과 만나지 않을 조건 D<0을 풀어 정수 a의 최댓값을 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$D/4=(a-1)^2-(a^2-3a+1)=a<0$에서 정수 최댓값 $-1$을 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x$축 접점 조건 대신 만나지 않을 조건 $D<0$과 정수 최댓값 $-1$을 묻도록 했다.",
    "primaryMethod": "$D/4=(a-1)^2-(a^2-3a+1)<0$을 세운다.",
    "decisiveStep": "$a<0$에서 정수 $a$의 최댓값 $-1$을 구한다.",
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-166",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-02",
    "subUnitKey": "H22-C-02-CORE",
    "conceptClusterKey": "H22-C-02-CORE",
    "category": "인수정리와 몫의 값",
    "tags": [
      "인수정리",
      "나머지정리"
    ],
    "content": "다항식 $P(x)=ax^3-2x^2+5ax-10$이 $x-2$로 나누어떨어질 때, $P(x)$를 $x+1$로 나누었을 때의 몫을 $Q(x)$라 하자. $Q(3)$의 값은? (단, $a$는 상수) [4.1점]",
    "choices": [
      "$4$",
      "$6$",
      "$8$",
      "$10$",
      "$12$"
    ],
    "answer": "③",
    "solution": "인수정리에 의하여 $P(2)=0$이므로\n$$P(2)=8a-8+10a-10=18a-18=0 \\implies a=1$$\n따라서 $P(x)=x^3-2x^2+5x-10$이다.\n$P(x)$를 $x+1$로 나누었을 때의 나머지는 $P(-1)=-1-2-5-10=-18$이므로 나눗셈의 관계식에 의하여\n$$P(x)=(x+1)Q(x)-18$$\n양변에 $x=3$을 대입하면 $P(3)=4Q(3)-18$이다.\n$P(3)=27-18+15-10=14$이므로\n$$4Q(3)-18=14 \\implies 4Q(3)=32 \\implies Q(3)=8$$",
    "questionPlan": {
      "reason": "인수정리로 a를 구한 뒤 나눗셈 항등식에 x=3을 대입해 몫의 함숫값 Q(3)을 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$P(2)=0$에서 $a=1$을 구하고 $P(3)=4Q(3)+P(-1)$로 $Q(3)=8$을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "나누는 식을 $x-2$와 $x+1$로 바꾸고 $Q(3)=8$을 나눗셈 항등식으로 구하게 했다.",
    "primaryMethod": "$P(2)=0$에서 $a=1$을 구한다.",
    "decisiveStep": "$P(3)=4Q(3)+P(-1)$에 $P(3)=14, P(-1)=-18$을 대입해 $Q(3)=8$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-142",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-04",
    "subUnitKey": "H22-C-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H22-C-04-COMPLEX_OPERATION",
    "category": "음수의 제곱근 계산",
    "tags": [
      "음수의 제곱근",
      "복소수의 연산"
    ],
    "content": "$\\sqrt{-3}\\sqrt{-12}-\\dfrac{\\sqrt{-27}}{\\sqrt{3}}+\\dfrac{\\sqrt{-32}}{\\sqrt{-2}}-\\dfrac{\\sqrt{48}}{\\sqrt{-3}}=a+bi$일 때, 실수 $a, b$에 대하여 $a^2+b^2$의 값은? (단, $i=\\sqrt{-1}$) [4.1점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "⑤",
    "solution": "음수의 제곱근 성질을 이용하여 각 항을 계산하면\n$$\\sqrt{-3}\\sqrt{-12}=-\\sqrt{36}=-6$$\n$$-\\dfrac{\\sqrt{-27}}{\\sqrt{3}}=-\\sqrt{9}i=-3i$$\n$$\\dfrac{\\sqrt{-32}}{\\sqrt{-2}}=\\dfrac{\\sqrt{32}i}{\\sqrt{2}i}=\\sqrt{16}=4$$\n$$-\\dfrac{\\sqrt{48}}{\\sqrt{-3}}=-\\left(-\\sqrt{\\dfrac{48}{3}}i\\right)=4i$$\n따라서 주어진 식의 값은 $(-6+4)+(-3+4)i=-2+i$이므로 $a=-2, b=1$이다.\n그러므로 $a^2+b^2=(-2)^2+1^2=5$이다.",
    "questionPlan": {
      "reason": "음수의 제곱근 곱셈과 나눗셈 부호 성질을 정확히 적용해 a^2+b^2을 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "네 항을 각각 $-6, -3i, 4, 4i$로 계산해 $-2+i$를 얻는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "네 가지 음수의 제곱근 부호 유형을 모두 포함해 $-2+i$에서 $a^2+b^2=5$를 구하게 했다.",
    "primaryMethod": "음수의 제곱근 성질로 네 항을 각각 $-6, -3i, 4, 4i$로 정리한다.",
    "decisiveStep": "$-2+i=a+bi$에서 $a=-2, b=1$을 얻어 $a^2+b^2=5$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_NUMBER"
    ],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-156",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_EQUATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_EQUATION",
    "category": "이차방정식 f(ax+b)=0의 근",
    "tags": [
      "근과 계수의 관계",
      "일차변환 방정식"
    ],
    "content": "$x$에 대한 이차방정식 $f(x)=0$의 두 근의 합이 $11$, 두 근의 곱이 $10$일 때, $x$에 대한 이차방정식 $f(2x-3)=0$의 두 근의 곱은? [4.2점]",
    "choices": [
      "$11$",
      "$12$",
      "$13$",
      "$14$",
      "$15$"
    ],
    "answer": "③",
    "solution": "이차방정식 $f(x)=0$의 두 근을 $\\alpha, \\beta$라 하면 $\\alpha+\\beta=11$, $\\alpha\\beta=10$이다.\n이차방정식 $f(2x-3)=0$의 두 근을 $x_1, x_2$라 하면 $2x_1-3=\\alpha$, $2x_2-3=\\beta$이므로\n$$x_1=\\dfrac{\\alpha+3}{2}, \\quad x_2=\\dfrac{\\beta+3}{2}$$\n따라서 두 근의 곱은\n$$x_1 x_2=\\dfrac{(\\alpha+3)(\\beta+3)}{4}=\\dfrac{\\alpha\\beta+3(\\alpha+\\beta)+9}{4}=\\dfrac{10+3\\cdot 11+9}{4}=\\dfrac{52}{4}=13$$",
    "questionPlan": {
      "reason": "f(x)=0의 두 근의 합과 곱으로부터 f(2x-3)=0의 두 근의 곱을 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "두 근 $\\frac{\\alpha+3}{2}, \\frac{\\beta+3}{2}$의 곱을 $\\alpha+\\beta=11, \\alpha\\beta=10$으로 계산하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 두 근의 합 대신 두 근의 곱을 묻도록 목표를 전환해 $\\frac{(\\alpha+3)(\\beta+3)}{4}=13$을 구하게 했다.",
    "primaryMethod": "$f(2x-3)=0$의 두 근을 $\\frac{\\alpha+3}{2}, \\frac{\\beta+3}{2}$로 나타낸다.",
    "decisiveStep": "$\\frac{\\alpha\\beta+3(\\alpha+\\beta)+9}{4}=\\frac{52}{4}=13$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-162",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_APPLICATION",
    "category": "제한된 범위에서 이차함수의 최솟값",
    "tags": [
      "이차함수의 최솟값",
      "축의 위치 분류"
    ],
    "content": "$-1\\le x\\le 3$에서 이차함수 $f(x)=x^2-2ax+a^2-2$의 최솟값을 $g(a)$라 할 때, $g(-2)+g(1)+g(5)$의 값은? [4.3점]",
    "choices": [
      "$-3$",
      "$-1$",
      "$1$",
      "$3$",
      "$5$"
    ],
    "answer": "②",
    "solution": "$f(x)=(x-a)^2-2$는 아래로 볼록하고 축이 $x=a$이다.\n(1) $a=-2$일 때: 축 $x=-2<-1$이므로 구간 $[-1, 3]$에서 최솟값은 $g(-2)=f(-1)=(-1+2)^2-2=-1$\n(2) $a=1$일 때: 축 $x=1$이 구간 $[-1, 3]$에 포함되므로 최솟값은 $g(1)=f(1)=-2$\n(3) $a=5$일 때: 축 $x=5>3$이므로 구간 $[-1, 3]$에서 최솟값은 $g(5)=f(3)=(3-5)^2-2=2$\n따라서 $g(-2)+g(1)+g(5)=-1+(-2)+2=-1$이다.",
    "questionPlan": {
      "reason": "구간 [-1, 3]에서 축 x=a의 위치에 따른 아래로 볼록 이차함수의 최솟값 g(a)를 계산하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$a=-2, 1, 5$일 때 각각 $x=-1, 1, 3$에서 최솟값을 구해 더하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "위로 볼록 최댓값 대신 아래로 볼록 이차함수의 최솟값 함수 $g(a)$로 바꾸어 $-1$을 구하게 했다.",
    "primaryMethod": "$f(x)=(x-a)^2-2$의 축 $x=a$와 구간 $[-1, 3]$의 위치 관계를 확인한다.",
    "decisiveStep": "$g(-2)=-1, g(1)=-2, g(5)=2$를 구해 합 $-1$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASEWORK",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-170",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-03",
    "subUnitKey": "H22-C-03-FACTORIZATION",
    "conceptClusterKey": "H22-C-03-FACTORIZATION",
    "category": "인수분해의 활용",
    "tags": [
      "세제곱의 차 인수분해",
      "수의 계산"
    ],
    "content": "인수분해를 이용하여 $\\dfrac{2025^3-8}{2025\\times 2027+4}$의 값을 구하면? [4.4점]",
    "choices": [
      "$2020$",
      "$2021$",
      "$2022$",
      "$2023$",
      "$2024$"
    ],
    "answer": "④",
    "solution": "$x=2025$라 두면 $2027=x+2$이므로\n$$\\dfrac{2025^3-8}{2025\\times 2027+4}=\\dfrac{x^3-2^3}{x(x+2)+4}=\\dfrac{(x-2)(x^2+2x+4)}{x^2+2x+4}=x-2$$\n따라서 구하는 값은 $2025-2=2023$이다.",
    "questionPlan": {
      "reason": "큰 수의 세제곱 차 분수식을 치환과 인수분해로 약분하여 계산하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$x=2025$ 치환 후 $\\frac{(x-2)(x^2+2x+4)}{x^2+2x+4}=x-2$로 약분하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세제곱의 차 $x^3-8$과 분모 $x(x+2)+4$를 치환해 $2023$으로 약분되게 했다.",
    "primaryMethod": "$x=2025$로 치환해 분자 $x^3-8=(x-2)(x^2+2x+4)$를 인수분해한다.",
    "decisiveStep": "분모 $x^2+2x+4$를 약분해 $2025-2=2023$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-151",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_APPLICATION"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "category": "이차함수와 직선의 교점",
    "tags": [
      "이차함수와 직선",
      "근과 계수의 관계"
    ],
    "content": "이차함수 $y=x^2-5x$의 그래프와 직선 $y=-x+k$가 서로 다른 두 점에서 만날 때, 두 교점의 $x$좌표의 차의 제곱을 $f(k)$, 곱을 $g(k)$라 하자. $\\{g(k)\\}^2=f(-3)\\times f(5)$를 만족시키는 양수 $k$의 값은? [4.5점]",
    "choices": [
      "$6$",
      "$8$",
      "$10$",
      "$12$",
      "$14$"
    ],
    "answer": "④",
    "solution": "이차함수 $y=x^2-5x$와 직선 $y=-x+k$의 교점의 $x$좌표는 방정식 $x^2-4x-k=0$의 두 근 $\\alpha, \\beta$이다.\n서로 다른 두 점에서 만나므로 판별식 $\\dfrac{D}{4}=4+k>0 \\implies k>-4$이다.\n근과 계수의 관계에 의하여 $\\alpha+\\beta=4$, $\\alpha\\beta=-k$이므로\n$$f(k)=(\\alpha-\\beta)^2=(\\alpha+\\beta)^2-4\\alpha\\beta=16+4k, \\quad g(k)=\\alpha\\beta=-k$$\n따라서 $f(-3)=16-12=4$, $f(5)=16+20=36$이므로\n$$\\{g(k)\\}^2=(-k)^2=k^2=4\\times 36=144$$\n$k>0$이므로 구하는 양수 $k$의 값은 $12$이다.",
    "questionPlan": {
      "reason": "이차함수와 직선의 두 교점 x좌표의 차의 제곱 f(k)와 곱 g(k)를 k의 식으로 나타내고 방정식을 푸는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$x^2-4x-k=0$에서 $f(k)=16+4k, g(k)=-k$를 구해 $k^2=144$를 푸는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차항을 $x^2-5x$와 $-x+k$로 바꾸고 $f(-3)\\times f(5)=144$에서 $k=12$를 구하게 했다.",
    "primaryMethod": "$x^2-4x-k=0$에서 $f(k)=16+4k, g(k)=-k$를 구한다.",
    "decisiveStep": "$k^2=f(-3)f(5)=4\\times 36=144$에서 양수 $k=12$를 구한다.",
    "crossConceptKeys": [
      "CC_ROOT_COEFFICIENT"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-168",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_APPLICATION",
    "category": "이차함수의 최대·최소 활용",
    "tags": [
      "이차함수의 최대·최소",
      "실생활 활용"
    ],
    "content": "어느 공원에서 수직으로 세운 높이 $h\\text{ m}$인 분수대의 물줄기가 바닥에 닿을 때까지의 수평거리 $d\\text{ m}$와 분사 노즐의 높이 $a\\text{ m}$ ($0<a<h$) 사이에는 $d^2=4a(h-a)$인 관계가 성립한다. $h=10$일 때, $1\\le a\\le 6$의 범위에서 수평거리 $d$의 최댓값과 최솟값의 곱은? [4.6점]",
    "choices": [
      "$48$",
      "$60$",
      "$72$",
      "$80$",
      "$96$"
    ],
    "answer": "②",
    "solution": "$h=10$을 대입하면\n$$d^2=4a(10-a)=-4a^2+40a=-4(a-5)^2+100$$\n$1\\le a\\le 6$에서 $d^2$은 축 $a=5$를 포함하므로\n- $a=5$일 때 $d^2$의 최댓값은 $100$이므로 $d$의 최댓값은 $\\sqrt{100}=10$\n- 축 $a=5$에서 가장 먼 $a=1$일 때 $d^2$의 최솟값은 $4\\cdot 1\\cdot 9=36$이므로 $d$의 최솟값은 $\\sqrt{36}=6$\n따라서 수평거리 $d$의 최댓값과 최솟값의 곱은 $10\\times 6=60$이다.",
    "questionPlan": {
      "reason": "제한된 범위 1<=a<=6에서 d^2=-4(a-5)^2+100의 최댓값과 최솟값을 구해 d의 곱을 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$1\\le a\\le 6$에서 $a=5$일 때 $d=10$, $a=1$일 때 $d=6$임을 구해 곱 $60$을 계산하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "전 구간 최댓값 대신 제한된 구간 $1\\le a\\le 6$에서 수평거리 $d$의 최댓값과 최솟값의 곱 $60$을 구하게 했다.",
    "primaryMethod": "$d^2=-4(a-5)^2+100$에서 $1\\le a\\le 6$의 최댓값과 최솟값을 찾는다.",
    "decisiveStep": "$d_{\\max}=10, d_{\\min}=6$에서 곱 $60$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-170",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_APPLICATION",
    "category": "이차함수의 대칭성과 최대·최소",
    "tags": [
      "이차함수의 축",
      "제한된 범위 최대·최소"
    ],
    "content": "이차함수 $f(x)=-x^2+ax+b$가 다음 조건을 만족시킬 때, $a\\le x\\le b$에서 함수 $f(x)$의 최댓값과 최솟값의 합은? (단, $a, b$는 상수) [4.7점]<br>(가) $f(-2)=f(6)$<br>(나) 함수 $f(x)$의 최댓값은 $11$이다.",
    "choices": [
      "$-7$",
      "$-3$",
      "$0$",
      "$7$",
      "$14$"
    ],
    "answer": "①",
    "solution": "조건 (가)에서 $f(-2)=f(6)$이므로 이차함수 $y=f(x)$의 그래프의 축은 $x=\\dfrac{-2+6}{2}=2$이다.\n즉, $\\dfrac{a}{2}=2$에서 $a=4$이다.\n조건 (나)에서 $f(x)=-(x-2)^2+4+b$의 최댓값이 $11$이므로 $4+b=11 \\implies b=7$이다.\n따라서 구간 $4\\le x\\le 7$은 축 $x=2$의 오른쪽에 있으므로 $f(x)=-(x-2)^2+11$은 이 구간에서 감소한다.\n최댓값은 $f(4)=-(4-2)^2+11=7$, 최솟값은 $f(7)=-(7-2)^2+11=-14$이므로\n구하는 합은 $7+(-14)=-7$이다.",
    "questionPlan": {
      "reason": "f(-2)=f(6)으로 축 x=2를 구하고 최댓값 11로 b=7을 정한 뒤 [4, 7]에서 최대·최소 합을 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "축 $x=2$에서 $a=4, b=7$을 구해 $[4, 7]$의 최댓값 $7$과 최솟값 $-14$를 더하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "축 $x=2$, $b=7$을 구해 $[4, 7]$에서의 최댓값과 최솟값의 합 $-7$을 구하게 했다.",
    "primaryMethod": "$f(-2)=f(6)$에서 축 $x=2$, 즉 $a=4$를 구하고 최댓값 $11$에서 $b=7$을 구한다.",
    "decisiveStep": "$4\\le x\\le 7$에서 $f(4)=7, f(7)=-14$를 더해 $-7$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-170",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL"
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-04",
    "subUnitKey": "H22-C-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H22-C-04-COMPLEX_OPERATION",
    "category": "복소수와 이차방정식",
    "tags": [
      "삼차방정식의 허근",
      "주기성"
    ],
    "content": "복소수 $z$와 그 켤레복소수 $\\overline{z}$에 대하여 $z+\\overline{z}=-1$, $z\\overline{z}=1$이 성립할 때, $z^2+z^4+z^6+\\cdots+z^{2026}$의 값은? [4.7점]",
    "choices": [
      "$-1$",
      "$0$",
      "$1$",
      "$z$",
      "$-z$"
    ],
    "answer": "①",
    "solution": "$z+\\overline{z}=-1$, $z\\overline{z}=1$이므로 $z$는 이차방정식 $t^2+t+1=0$의 한 근이다.\n따라서 $z^2+z+1=0$이고 양변에 $z-1$을 곱하면 $z^3-1=0 \\implies z^3=1$이다.\n주어진 합에서 $k=1, 2, \\dots, 1013$에 대하여 $z^{2k}$는 $z^2, z^4=z, z^6=1$이 순서대로 반복되므로 연속한 $3$개 항의 합은 $z^2+z+1=0$이다.\n$1013=3\\times 337+2$이므로 처음 $1011$개 항의 합은 $0$이고 남는 두 항은\n$$z^{2024}+z^{2026}=z^2+z=-1$$",
    "questionPlan": {
      "reason": "z+z_bar=-1, zz_bar=1에서 z^2+z+1=0, z^3=1을 유도해 짝수 제곱 1013항의 합을 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "짝수 제곱 $z^{2k}$의 $3$주기 합 $z^2+z+1=0$을 이용해 남는 두 항 $z^2+z=-1$을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "연속 지수 합 대신 짝수 제곱만 모은 $z^2+z^4+\\cdots+z^{2026}$의 합 $-1$을 구하게 했다.",
    "primaryMethod": "$z^2+z+1=0, z^3=1$을 구하고 $z^{2k}$의 $3$주기 합이 $0$임을 보인다.",
    "decisiveStep": "$1013=3\\times 337+2$에서 남는 $z^2+z=-1$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-158",
    "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
    "templateKey": "TPL_H1_COMPLEX_I_PERIOD"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-02",
    "subUnitKey": "H22-C-02-CORE",
    "conceptClusterKey": "H22-C-02-CORE",
    "category": "인수정리와 다항식 결정",
    "tags": [
      "인수정리",
      "다항식의 나눗셈"
    ],
    "content": "최고차항의 계수가 $1$인 삼차다항식 $p(x)$가 최고차항의 계수가 $1$인 서로 다른 두 이차다항식 $A(x), B(x)$로 각각 나누어떨어진다. $A(x)+B(x)$가 $(x-1)^2$으로 나누어떨어지고 $A(3)=0$일 때, $p(4)$의 값은? [4.8점]",
    "choices": [
      "$3$",
      "$6$",
      "$9$",
      "$12$",
      "$15$"
    ],
    "answer": "⑤",
    "solution": "삼차다항식 $p(x)$가 서로 다른 두 이차다항식 $A(x), B(x)$로 각각 나누어떨어지므로 $A(x)$와 $B(x)$는 하나의 일차식을 공통인수로 갖는다.\n따라서 $A(x)=(x-k)(x-a)$, $B(x)=(x-k)(x-b)$ ($a\\neq b$)라 둘 수 있다.\n$$A(x)+B(x)=(x-k)(2x-a-b)=2(x-k)\\left(x-\\dfrac{a+b}{2}\\right)$$\n$A(x)+B(x)$가 $(x-1)^2$으로 나누어떨어지므로 $k=1$이고 $\\dfrac{a+b}{2}=1 \\implies a+b=2$이다.\n$A(3)=0$이고 $k=1\\neq 3$이므로 $a=3$이고 $b=2-3=-1$이다.\n그러므로 $p(x)=(x-1)(x-3)(x+1)$이고, $p(4)=3\\cdot 1\\cdot 5=15$이다.",
    "questionPlan": {
      "reason": "삼차다항식이 서로 다른 두 이차다항식으로 나누어떨어질 때 공통 일차인수와 (x-1)^2 조건으로 p(x)를 결정하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$A(x)+B(x)=(x-k)(2x-a-b)$가 $(x-1)^2$의 배수임을 이용해 $k=1, a=3, b=-1$을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공통인수 설정과 $A(x)+B(x)$의 $(x-1)^2$ 나눗셈 조건으로 $p(x)=(x-1)(x-3)(x+1)$을 결정하게 했다.",
    "primaryMethod": "$A(x)=(x-k)(x-a), B(x)=(x-k)(x-b)$에서 $k=1, a+b=2$를 구한다.",
    "decisiveStep": "$A(3)=0$에서 $a=3, b=-1$을 얻어 $p(4)=15$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-144",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "category": "조각 이차함수와 직선의 교점",
    "tags": [
      "이차함수와 직선",
      "판별식",
      "경우 분류"
    ],
    "content": "두 실수 $a, b$ ($b>0$)에 대하여 함수<br>$f(x)=\\begin{cases} x^2+ax+b & (x\\le 0) \\\\ -x^2+ax-b & (x>0) \\end{cases}$<br>가 다음 조건을 만족시킬 때, $a+b$의 값은? [4.9점]<br>(가) $x$에 대한 방정식 $f(x)=2x+t$의 서로 다른 실근의 개수가 $3$이 되도록 하는 실수 $t$의 개수는 $1$이다.<br>(나) (가)의 방정식의 서로 다른 실근의 합은 $-2$이다.",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "④",
    "solution": "$f(x)=2x+t$의 교점을 $x\\le 0$과 $x>0$으로 나누어 살펴보자.\n(i) $x\\le 0$에서 $x^2+(a-2)x+b-t=0$의 판별식은 $D_1=(a-2)^2-4(b-t)$이므로 접할 때의 $t$값은 $t_1=b-\\dfrac{(a-2)^2}{4}$이다.\n(ii) $x>0$에서 $x^2-(a-2)x+b+t=0$의 판별식은 $D_2=(a-2)^2-4(b+t)$이므로 접할 때의 $t$값은 $t_2=-b+\\dfrac{(a-2)^2}{4}=-t_1$이다.\n$a\\le 2$이면 각 구간에서 실근이 최대 $1$개씩만 나와 전체 실근 개수가 $3$이 될 수 없으므로 $a>2$이다.\n이때 $t_1<b$이고 $t_2>-b$이며, 서로 다른 실근의 개수가 $3$이 되는 $t$가 유일하려면 두 접선 조건과 경계점 $(0, b), (0, -b)$ 통과 조건이 일치하여 $t_1=-b$, 즉 $t_2=b$여야 한다.\n따라서 $b-\\dfrac{(a-2)^2}{4}=-b \\implies (a-2)^2=8b$이다.\n$t=b$일 때 $x\\le 0$에서는 $x^2+(a-2)x=0$의 두 실근 $0, -(a-2)$가 나오고, $x>0$에서는 중근 $x=\\dfrac{a-2}{2}$가 나온다.\n조건 (나)에서 세 실근의 합이 $-2$이므로\n$$0-(a-2)+\\dfrac{a-2}{2}=-\\dfrac{a-2}{2}=-2 \\implies a-2=4 \\implies a=6$$\n이를 $(a-2)^2=8b$에 대입하면 $16=8b \\implies b=2$이다.\n따라서 $a+b=6+2=8$이다.",
    "questionPlan": {
      "reason": "구간별로 정의된 두 포물선과 기울기 2인 직선의 교점이 정확히 3개인 t가 유일할 조건으로 a, b를 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "접선 조건 $t_1=-b, t_2=b$ 일치로 $(a-2)^2=8b$를 얻고 세 실근 합 $-\\frac{a-2}{2}=-2$에서 $a=6, b=2$를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선 기울기를 $2$로 바꾸어 $t_1=-b$ 경계 일치 조건과 세 실근 합 $-2$로 $a=6, b=2$를 구하게 했다.",
    "primaryMethod": "기울기 $2$인 직선과 두 포물선의 접선·경계 일치 조건 $(a-2)^2=8b$를 도출한다.",
    "decisiveStep": "세 실근의 합 $-\\frac{a-2}{2}=-2$에서 $a=6, b=2$를 구해 $a+b=8$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-168",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 5.0,
    "questionType": "단답형",
    "layoutTag": "single",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-02",
    "subUnitKey": "H22-C-02-CORE",
    "conceptClusterKey": "H22-C-02-CORE",
    "category": "이차식으로 나눈 나머지",
    "tags": [
      "단답형",
      "나머지정리"
    ],
    "content": "[단답형 1] 다항식 $P(x)=2x^3-5x^2+3x+4$를 $x^2-3x+2$로 나누었을 때의 나머지를 $R(x)$라 할 때, $R(5)$의 값을 구하시오. [5.0점]",
    "choices": [],
    "answer": "$12$",
    "solution": "$P(x)$를 이차식 $x^2-3x+2=(x-1)(x-2)$로 나누었을 때의 몫을 $Q(x)$, 나머지를 $R(x)=ax+b$ ($a, b$는 상수)라 하면\n$$P(x)=(x-1)(x-2)Q(x)+ax+b$$\n양변에 $x=1, x=2$를 각각 대입하면\n$P(1)=2-5+3+4=4 \\implies a+b=4$\n$P(2)=16-20+6+4=6 \\implies 2a+b=6$\n두 식을 연립하면 $a=2, b=2$이므로 $R(x)=2x+2$이다.\n따라서 $R(5)=2\\cdot 5+2=12$이다.",
    "questionPlan": {
      "reason": "삼차다항식을 인수분해되는 이차식으로 나눈 나머지 R(x)를 나머지정리로 구하는 단답형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$P(1)=4, P(2)=6$을 연립해 $R(x)=2x+2$를 구하고 $R(5)=12$를 계산하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "최고차 계수 $2$인 삼차식을 $(x-1)(x-2)$로 나눈 나머지 $R(5)=12$를 구하게 했다.",
    "primaryMethod": "$P(1)=4, P(2)=6$을 이용해 $a+b=4, 2a+b=6$을 세운다.",
    "decisiveStep": "$R(x)=2x+2$를 구해 $R(5)=12$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-143",
    "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
    "templateKey": null
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 5.0,
    "questionType": "단답형",
    "layoutTag": "single",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_EQUATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_EQUATION",
    "category": "판별식과 자연수 순서쌍",
    "tags": [
      "단답형",
      "판별식",
      "순서쌍 개수"
    ],
    "content": "[단답형 2] 이차방정식 $x^2+2ax+b=0$은 중근을 갖고, 이차방정식 $x^2-12x+b=0$은 서로 다른 두 실근을 갖도록 하는 두 자연수 $a, b$의 순서쌍 $(a, b)$의 개수를 $m$, 가능한 모든 $b$의 값의 합을 $n$이라 할 때, $m+n$의 값을 구하시오. [5.0점]",
    "choices": [],
    "answer": "$60$",
    "solution": "이차방정식 $x^2+2ax+b=0$이 중근을 가지므로 $\\dfrac{D_1}{4}=a^2-b=0 \\implies b=a^2$이다.\n이차방정식 $x^2-12x+b=0$이 서로 다른 두 실근을 가지므로 $\\dfrac{D_2}{4}=36-b>0 \\implies b<36$이다.\n따라서 $a^2<36$을 만족시키는 자연수 $a$는 $1, 2, 3, 4, 5$이므로 순서쌍 $(a, b)$의 개수는 $m=5$이다.\n이때 가능한 $b$의 값은 $1, 4, 9, 16, 25$이므로\n$$n=1+4+9+16+25=55$$\n그러므로 $m+n=5+55=60$이다.",
    "questionPlan": {
      "reason": "중근 조건 b=a^2과 서로 다른 두 실근 조건 b<36을 만족하는 자연수 순서쌍 개수와 합을 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$b=a^2<36$에서 $a=1,2,3,4,5$를 구해 $m=5, n=55$를 계산하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 번째 방정식 계수를 $-12$로 바꾸어 $a=1..5$의 $5$쌍과 $b$의 합 $55$로 $60$을 구하게 했다.",
    "primaryMethod": "$b=a^2$과 $36-b>0$에서 $a^2<36$인 자연수 $a\\in\\{1,2,3,4,5\\}$를 찾는다.",
    "decisiveStep": "$m=5$, $n=1+4+9+16+25=55$에서 $m+n=60$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-161",
    "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
    "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 5.0,
    "questionType": "단답형",
    "layoutTag": "single",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "category": "이차함수와 직선의 넓이 활용",
    "tags": [
      "단답형",
      "이차함수와 직선",
      "근과 계수의 관계"
    ],
    "content": "[단답형 3] 양수 $m$에 대하여 그림과 같이 이차함수 $y=-x^2+m$의 그래프와 직선 $y=4x$가 서로 다른 두 점 $A, B$에서 만난다. 두 점 $A, B$에서 $x$축에 내린 수선의 발을 각각 $C, D$라 하자. 두 삼각형 $AOC$와 $BOD$의 넓이의 합이 $52$일 때, 상수 $m$의 값을 구하시오. (단, $O$는 원점이다.)<br><div style=\"text-align:center;margin:10px 0;\"><svg width=\"260\" height=\"220\" viewBox=\"0 0 260 220\" xmlns=\"http://www.w3.org/2000/svg\"><g stroke=\"#64748b\" stroke-width=\"1\"><line x1=\"20\" y1=\"90\" x2=\"245\" y2=\"90\"/><line x1=\"150\" y1=\"15\" x2=\"150\" y2=\"205\"/></g><polygon points=\"150,90 65,90 65,175\" fill=\"#e2e8f0\" fill-opacity=\"0.55\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><polygon points=\"150,90 185,90 185,68\" fill=\"#e2e8f0\" fill-opacity=\"0.55\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><path d=\"M 45 200 Q 150 -20 235 160\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"1.8\"/><line x1=\"40\" y1=\"200\" x2=\"225\" y2=\"28\" stroke=\"#1e293b\" stroke-width=\"1.6\"/><g fill=\"#0f172a\"><circle cx=\"65\" cy=\"175\" r=\"2.6\"/><circle cx=\"185\" cy=\"68\" r=\"2.6\"/><circle cx=\"65\" cy=\"90\" r=\"2.2\"/><circle cx=\"185\" cy=\"90\" r=\"2.2\"/></g><g font-family=\"serif\" font-size=\"12\" fill=\"#0f172a\"><text x=\"155\" y=\"103\">O</text><text x=\"236\" y=\"84\">x</text><text x=\"155\" y=\"24\">y</text><text x=\"50\" y=\"178\">A</text><text x=\"190\" y=\"64\">B</text><text x=\"60\" y=\"83\">C</text><text x=\"182\" y=\"104\">D</text></g></svg></div> [5.0점]",
    "choices": [],
    "answer": "$5$",
    "solution": "두 교점 $A, B$의 $x$좌표를 각각 $\\alpha, \\beta$라 하면 $\\alpha, \\beta$는 이차방정식 $-x^2+m=4x$, 즉 $x^2+4x-m=0$의 두 근이다.\n근과 계수의 관계에 의하여 $\\alpha+\\beta=-4$, $\\alpha\\beta=-m$이다.\n두 점 $A(\\alpha, 4\\alpha)$, $B(\\beta, 4\\beta)$에서 $x$축에 내린 수선의 발이 $C(\\alpha, 0)$, $D(\\beta, 0)$이므로 두 삼각형 $AOC$와 $BOD$의 넓이의 합은\n$$\\dfrac{1}{2}|\\alpha|\\cdot|4\\alpha|+\\dfrac{1}{2}|\\beta|\\cdot|4\\beta|=2(\\alpha^2+\\beta^2)$$\n$\\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta=(-4)^2-2(-m)=16+2m$이므로\n$$2(16+2m)=32+4m=52 \\implies 4m=20 \\implies m=5$$",
    "questionPlan": {
      "diagramType": "PARABOLA_LINE_TWO_ORIGIN_TRIANGLES",
      "parabola": "y = -x^2 + m",
      "line": "y = 4x",
      "points": [
        "A",
        "B",
        "C",
        "D",
        "O"
      ],
      "mode": "READY"
    },
    "solutionPlan": {
      "reason": "두 삼각형 넓이 합 $2(\\alpha^2+\\beta^2)=32+4m=52$를 풀어 $m=5$를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선을 $y=4x$, 넓이 합을 $52$로 설정하고 직관적 도형 SVG를 함께 제시해 $m=5$를 구하게 했다.",
    "primaryMethod": "$x^2+4x-m=0$에서 두 삼각형 넓이의 합을 $2(\\alpha^2+\\beta^2)$로 나타낸다.",
    "decisiveStep": "$2(16+2m)=52$에서 $m=5$를 구한다.",
    "crossConceptKeys": [
      "CC_ROOT_COEFFICIENT"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-168",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 10.0,
    "questionType": "서술형",
    "layoutTag": "single",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_EQUATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_EQUATION",
    "category": "복소수 근과 거듭제곱 합 추론",
    "tags": [
      "서술형",
      "복소수의 거듭제곱",
      "근과 계수의 관계"
    ],
    "content": "[서·논술형 1] 서로 다른 두 복소수 $\\alpha, \\beta$가 다음 조건을 만족시킨다. [10.0점]<br>(가) $\\alpha^2+\\beta^2+\\sqrt{2}(\\alpha+\\beta)+2=0$<br>(나) $2$ 이상의 모든 자연수 $n$에 대하여 $\\alpha^{n+1}+\\beta^{n+1}+\\sqrt{2}(\\alpha^n+\\beta^n)+(\\alpha^{n-1}+\\beta^{n-1})=0$<br>이때 $\\alpha, \\beta$의 값과 $(\\alpha+\\alpha^2+\\cdots+\\alpha^{2025})+(\\beta+\\beta^2+\\cdots+\\beta^{2025})$의 값을 구하는 과정을 서술하시오.",
    "choices": [],
    "answer": "$\\alpha, \\beta$는 $\\dfrac{-1\\pm i}{\\sqrt{2}}$, 식의 값은 $-\\sqrt{2}$",
    "solution": "$p=\\alpha+\\beta$, $q=\\alpha\\beta$, $S_n=\\alpha^n+\\beta^n$이라 하자.\n조건 (가)에서 $S_2+\\sqrt{2}S_1+2=0$이고 $S_2=p^2-2q$, $S_1=p$이므로\n$$p^2-2q+\\sqrt{2}p+2=0 \\quad \\cdots\\text{ ①}$$\n한편 $\\alpha, \\beta$가 $t^2-pt+q=0$의 두 근이므로 $n\\ge 2$에 대하여 $S_{n+1}-pS_n+qS_{n-1}=0$이 성립한다.\n이를 조건 (나) $S_{n+1}+\\sqrt{2}S_n+S_{n-1}=0$과 비교하기 위해 $n=2$를 대입하면\n$$S_3=pS_2-qS_1=-\\sqrt{2}S_2-S_1 \\implies (p+\\sqrt{2})S_2-(q-1)S_1=0$$\n$n=3$을 대입하면 $(p+\\sqrt{2})S_3-(q-1)S_2=0$이다. 만약 $p\\neq -\\sqrt{2}$ 또는 $q\\neq 1$이면 $S_2, S_3$의 비로부터 $S_2^2=S_1S_3$이 되어 $\\alpha\\beta(\\alpha-\\beta)^2=0$이 되는데, $\\alpha\\neq\\beta$이고 $q\\neq 0$ (①에서 확인 가능)이므로 모순이다.\n따라서 $p=-\\sqrt{2}, q=1$이며 ①도 만족시킨다. 즉 $\\alpha, \\beta$는 $t^2+\\sqrt{2}t+1=0$의 두 근이므로\n$$\\alpha, \\beta=\\dfrac{-1+i}{\\sqrt{2}}, \\dfrac{-1-i}{\\sqrt{2}}$$\n이제 $S_{n+1}=-\\sqrt{2}S_n-S_{n-1}$에 따라 $S_1$부터 차례로 구하면\n$S_1=-\\sqrt{2}$, $S_2=0$, $S_3=\\sqrt{2}$, $S_4=-2$, $S_5=\\sqrt{2}$, $S_6=0$, $S_7=-\\sqrt{2}$, $S_8=2$, $S_9=-\\sqrt{2}=S_1$, $\\dots$\n이므로 $S_n$은 주기 $8$을 가지며 연속한 $8$개 항의 합은 $0$이다.\n$2025=8\\times 253+1$이므로 구하는 값은 $S_1=-\\sqrt{2}$이다.",
    "questionPlan": {
      "reason": "점화식과 대칭식 조건으로부터 두 복소수가 t^2+sqrt(2)t+1=0의 근임을 밝히고 8주기 합을 구하는 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$\\alpha+\\beta=-\\sqrt{2}, \\alpha\\beta=1$을 유도해 주기 $8$의 합 $S_1+\\cdots+S_{2025}=-\\sqrt{2}$를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식을 $t^2+\\sqrt{2}t+1=0$으로 전환해 주기 $8$의 순환 합 $-\\sqrt{2}$를 서술하게 했다.",
    "primaryMethod": "조건 (가), (나)에서 $\\alpha+\\beta=-\\sqrt{2}, \\alpha\\beta=1$임을 보여 $\\alpha, \\beta=\\frac{-1\\pm i}{\\sqrt{2}}$를 구한다.",
    "decisiveStep": "$S_n=\\alpha^n+\\beta^n$의 주기 $8$과 8개 항 합 $0$을 이용해 $2025$항 합 $-\\sqrt{2}$를 구한다.",
    "crossConceptKeys": [
      "CC_COMPLEX_POWER"
    ],
    "conditionKeys": [
      "COND_DISTINCT"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-164",
    "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
    "templateKey": "TPL_H1_COMPLEX_CONJUGATE_ROOT_EQUATION"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 10.0,
    "questionType": "서술형",
    "layoutTag": "single",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "category": "이차함수와 직선의 항등 접선",
    "tags": [
      "서술형",
      "판별식",
      "항등식"
    ],
    "content": "[서·논술형 2] 이차함수 $y=ax^2+bx+c$의 그래프와 직선 $y=8mx-4m^2+4m-2$가 실수 $m$의 값에 관계없이 항상 접할 때, 상수 $a, b, c$의 값을 구하는 과정을 서술하시오. [10.0점]",
    "choices": [],
    "answer": "$a=4, b=4, c=-1$",
    "solution": "이차함수 $y=ax^2+bx+c$ ($a\\neq 0$)의 그래프와 직선 $y=8mx-4m^2+4m-2$가 항상 접하므로 방정식\n$$ax^2+bx+c=8mx-4m^2+4m-2 \\implies ax^2+(b-8m)x+(c+4m^2-4m+2)=0$$\n이 실수 $m$의 값에 관계없이 항상 중근을 가져야 한다.\n판별식을 $D$라 하면\n$$D=(b-8m)^2-4a(c+4m^2-4m+2)$$\n$$=(64-16a)m^2+(-16b+16a)m+(b^2-4ac-8a)=0$$\n이 식이 $m$에 대한 항등식이므로 각 항의 계수가 모두 $0$이어야 한다.\n(1) $64-16a=0 \\implies a=4$\n(2) $-16b+16a=0 \\implies b=a=4$\n(3) $b^2-4ac-8a=16-16c-32=-16c-16=0 \\implies c=-1$\n따라서 $a=4, b=4, c=-1$이다.",
    "questionPlan": {
      "reason": "이차함수와 직선이 실수 m에 관계없이 항상 접할 조건을 판별식 D=0의 m 항등식으로 푸는 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$D=(64-16a)m^2+(-16b+16a)m+(b^2-4ac-8a)=0$의 계수를 $0$으로 두어 $a=4, b=4, c=-1$을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선 식을 $y=8mx-4m^2+4m-2$로 확장해 판별식 항등식에서 $a=4, b=4, c=-1$을 서술하게 했다.",
    "primaryMethod": "연립방정식의 판별식 $D$를 $m$에 대한 내림차순 이차식으로 정리한다.",
    "decisiveStep": "모든 계수가 $0$임을 이용해 $a=4, b=4, c=-1$을 구한다.",
    "crossConceptKeys": [
      "CC_IDENTITY"
    ],
    "conditionKeys": [
      "COND_REAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-169",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY"
  }
];
