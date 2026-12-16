window.examTitle = "25_효천고_1학기_중간_고1_유사3";
window.examDisplayTitle = "2025 효천고 1학기 중간고사 고1 수학 유사3";
window.examMeta = {
  "stem": "25_효천고_1학기_중간_고1_유사3",
  "sourceArchiveFile": "original/high/h1/1mid/25_효천고_1학기_중간_고1_기출.js",
  "examFolder": "1mid",
  "grade": "고1",
  "curriculum": "2022",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 3,
  "questionCount": 23,
  "totalScore": 100.0,
  "ans_seq": [
    4,
    1,
    3,
    3,
    2,
    5,
    4,
    2,
    1,
    5,
    5,
    3,
    3,
    2,
    1,
    1,
    2,
    4,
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
    "points": 4.0,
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
    "category": "다항식의 전개와 계수",
    "tags": [
      "다항식의 곱셈",
      "계수"
    ],
    "content": "다항식 $(x^2+ax-2)(x^2-3x+b)$의 전개식에서 $x^3$의 계수가 $1$이고 $x^2$의 계수가 $-11$일 때, 두 상수 $a, b$에 대하여 $a+b$의 값은? [4.0점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "④",
    "solution": "전개식에서 $x^3$의 계수는 $-3+a=1 \\implies a=4$이다.\n$x^2$의 계수는 $b-3a-2=-11$이므로 $a=4$를 대입하면\n$$b-12-2=-11 \\implies b=3$$\n따라서 $a+b=4+3=7$이다.",
    "questionPlan": {
      "reason": "두 이차식의 곱에서 x^3과 x^2의 계수만 추출하여 a, b를 구하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "-3+a=1에서 a=4, b-3a-2=-11에서 b=3을 구해 합 7을 계산하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부호와 상수항을 바꾼 두 이차식의 전개에서 $a=4, b=3$의 합 $7$을 구하게 했다.",
    "primaryMethod": "전개식에서 $x^3$ 항의 계수 $-3+a=1$과 $x^2$ 항의 계수 $b-3a-2=-11$을 세운다.",
    "decisiveStep": "$a=4, b=3$을 구해 $a+b=7$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-137",
    "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
    "templateKey": "TPL_H1_POLY_OPERATION_DIRECT"
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 4.0,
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
    "category": "나머지정리",
    "tags": [
      "나머지정리"
    ],
    "content": "다항식 $(x^2+x-1)f(x)$를 $x+2$로 나누었을 때의 나머지가 $5$일 때, 다항식 $(x^3+2)f(x)$를 $x+2$로 나누었을 때의 나머지는? [4.0점]",
    "choices": [
      "$-30$",
      "$-25$",
      "$-20$",
      "$-15$",
      "$-10$"
    ],
    "answer": "①",
    "solution": "나머지정리에 의하여 $x=-2$를 대입하면\n$$\\{(-2)^2+(-2)-1\\}f(-2)=1\\cdot f(-2)=5 \\implies f(-2)=5$$\n따라서 $(x^3+2)f(x)$를 $x+2$로 나누었을 때의 나머지는\n$$\\{(-2)^3+2\\}f(-2)=(-6)\\cdot 5=-30$$",
    "questionPlan": {
      "reason": "나머지정리로 f(-2)=5를 구한 뒤 (x^3+2)f(x)의 나머지를 구하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "f(-2)=5를 얻어 (-8+2)f(-2)=-30을 계산하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "곱해진 다항식을 $x^2+x-1$과 $x^3+2$로 바꾸어 $f(-2)=5$에서 $-30$을 구하게 했다.",
    "primaryMethod": "나머지정리로 $x=-2$를 대입해 $f(-2)=5$를 구한다.",
    "decisiveStep": "$(-8+2)f(-2)=-6\\cdot 5=-30$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-142",
    "problemTypeKey": null,
    "templateKey": null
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
    "standardUnitKey": "H22-C-02",
    "subUnitKey": "H22-C-02-CORE",
    "conceptClusterKey": "H22-C-02-CORE",
    "category": "항등식과 미정계수",
    "tags": [
      "항등식",
      "계수비교법"
    ],
    "content": "임의의 실수 $k$에 대하여 등식 $(2a-b)k+(a+b-9)=3k$가 성립할 때, 두 상수 $a, b$에 대하여 $a^2+b^2$의 값은? [4.0점]",
    "choices": [
      "$25$",
      "$34$",
      "$41$",
      "$50$",
      "$61$"
    ],
    "answer": "③",
    "solution": "주어진 등식이 $k$에 대한 항등식이므로 양변의 계수와 상수항을 비교하면\n$2a-b=3$, $a+b-9=0 \\implies a+b=9$\n두 식을 더하면 $3a=12 \\implies a=4$, $b=5$이다.\n따라서 $a^2+b^2=4^2+5^2=16+25=41$이다.",
    "questionPlan": {
      "reason": "k에 대한 항등식의 계수비교로 a, b를 연립해 구하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "2a-b=3, a+b=9를 연립해 a=4, b=5를 구하고 a^2+b^2=41을 계산하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "연립식 $2a-b=3, a+b=9$에서 $a=4, b=5$를 구해 $a^2+b^2=41$을 계산하게 했다.",
    "primaryMethod": "$k$에 대한 항등식이므로 $2a-b=3, a+b-9=0$을 세운다.",
    "decisiveStep": "$a=4, b=5$를 구해 $a^2+b^2=41$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_NUMBER"
    ],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-140",
    "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
    "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE"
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
    "standardUnitKey": "H22-C-03",
    "subUnitKey": "H22-C-03-FACTORIZATION",
    "conceptClusterKey": "H22-C-03-FACTORIZATION",
    "category": "인수분해 공식 판별",
    "tags": [
      "인수분해",
      "곱셈공식"
    ],
    "content": "다음 중 인수분해가 옳지 않은 것은? [4.0점]",
    "choices": [
      "$x^3-27=(x-3)(x^2+3x+9)$",
      "$x^4-16=(x-2)(x+2)(x^2+4)$",
      "$x^3+6x^2+12x+8=(x+2)(x^2+2x+4)$",
      "$a^2-b^2+4b-4=(a-b+2)(a+b-2)$",
      "$x^2-5x+6-(x-2)y=(x-2)(x-y-3)$"
    ],
    "answer": "③",
    "solution": "③ $x^3+6x^2+12x+8=(x+2)^3=(x+2)(x^2+4x+4)$이므로 $(x+2)(x^2+2x+4)$는 옳지 않다.\n나머지 ①, ②, ④, ⑤는 모두 옳은 인수분해이다.",
    "questionPlan": {
      "reason": "5개 다항식의 인수분해 결과 중 공식이 잘못된 하나를 고르는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "3번 좌변이 (x+2)^3=(x+2)(x^2+4x+4)임을 밝혀 오답을 고르는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "완전세제곱식 $(x+2)^3$과 세제곱 합 공식을 혼동한 오답 선지 ③을 판별하게 했다.",
    "primaryMethod": "각 선지의 우변을 전개하거나 공식을 대조해 옳지 않은 식을 찾는다.",
    "decisiveStep": "③은 $(x+2)^3=(x+2)(x^2+4x+4)$이므로 $2x$가 $4x$여야 함을 확인한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-147",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_STANDARD"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-04",
    "subUnitKey": "H22-C-04-COMPLEX_BASIC",
    "conceptClusterKey": "H22-C-04-COMPLEX_BASIC",
    "category": "복소수의 실수부분과 허수부분",
    "tags": [
      "복소수",
      "켤레복소수"
    ],
    "content": "복소수 $z=(3a-2)+(a+5)i$의 실수부분과 허수부분의 합이 $11$일 때, $z\\overline{z}$의 값은? (단, $a$는 실수, $i=\\sqrt{-1}$이고 $\\overline{z}$는 $z$의 켤레복소수이다.) [4.0점]",
    "choices": [
      "$53$",
      "$65$",
      "$74$",
      "$85$",
      "$97$"
    ],
    "answer": "②",
    "solution": "복소수 $z=(3a-2)+(a+5)i$에서 $a$가 실수이므로 실수부분은 $3a-2$, 허수부분은 $a+5$이다.\n두 부분의 합이 $11$이므로\n$$(3a-2)+(a+5)=4a+3=11 \\implies 4a=8 \\implies a=2$$\n따라서 $z=4+7i$, $\\overline{z}=4-7i$이므로\n$$z\\overline{z}=(4+7i)(4-7i)=4^2+7^2=16+49=65$$",
    "questionPlan": {
      "reason": "실수부분과 허수부분의 합 조건으로 a를 구한 뒤 z*z바를 계산하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "4a+3=11에서 a=2를 구하고 z=4+7i에 대해 z*z바=65를 계산하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실수부분과 허수부분의 합 조건에서 $a=2$를 구한 뒤 $z\\overline{z}=65$를 계산하게 했다.",
    "primaryMethod": "$(3a-2)+(a+5)=11$에서 $a=2$를 구한다.",
    "decisiveStep": "$z=4+7i$에서 $z\\overline{z}=4^2+7^2=65$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-154",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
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
    "category": "켤레복소수의 사칙연산",
    "tags": [
      "복소수",
      "켤레복소수"
    ],
    "content": "복소수 $z=2+5i$에 대하여 $(z-\\overline{z})i+(z+\\overline{z})$를 간단히 하면? (단, $i=\\sqrt{-1}$이고, $\\overline{z}$는 $z$의 켤레복소수이다.) [4.0점]",
    "choices": [
      "$-14$",
      "$-12$",
      "$-10$",
      "$-8$",
      "$-6$"
    ],
    "answer": "⑤",
    "solution": "$z=2+5i$에서 $\\overline{z}=2-5i$이므로\n$z-\\overline{z}=(2+5i)-(2-5i)=10i$, $z+\\overline{z}=(2+5i)+(2-5i)=4$이다.\n따라서\n$$(z-\\overline{z})i+(z+\\overline{z})=10i\\cdot i+4=-10+4=-6$$",
    "questionPlan": {
      "reason": "z=2+5i에 대해 z-z바와 z+z바를 구해 식을 간단히 하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "z-z바=10i, z+z바=4를 대입해 10i^2+4=-6을 계산하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$(z-\\overline{z})i+(z+\\overline{z})$ 형태로 순서를 바꾸어 실수 $-6$을 구하게 했다.",
    "primaryMethod": "$z-\\overline{z}=10i$, $z+\\overline{z}=4$를 각각 구한다.",
    "decisiveStep": "$10i^2+4=-10+4=-6$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-157",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "templateKey": "TPL_H1_COMPLEX_CONJUGATE_NORM"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 4.0,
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
    "category": "직육면체와 곱셈 공식의 변형",
    "tags": [
      "곱셈 공식의 변형",
      "직육면체"
    ],
    "content": "오른쪽 직육면체에서 모든 모서리의 길이의 합이 $52$이고 대각선의 길이가 $11$일 때, 이 직육면체의 겉넓이는? [4.0점]<br><div style=\"text-align:center;margin:10px 0;\"><svg width=\"220\" height=\"160\" viewBox=\"0 0 220 160\" xmlns=\"http://www.w3.org/2000/svg\"><g stroke=\"#64748b\" stroke-width=\"1.2\" stroke-dasharray=\"4,3\"><line x1=\"70\" y1=\"25\" x2=\"70\" y2=\"105\"/><line x1=\"70\" y1=\"105\" x2=\"185\" y2=\"105\"/><line x1=\"70\" y1=\"105\" x2=\"35\" y2=\"135\"/></g><g stroke=\"#1e293b\" stroke-width=\"1.6\" fill=\"none\"><rect x=\"35\" y=\"55\" width=\"115\" height=\"80\"/><polyline points=\"35,55 70,25 185,25 185,105 150,135\"/><line x1=\"150\" y1=\"55\" x2=\"185\" y2=\"25\"/></g></svg></div>",
    "choices": [
      "$36$",
      "$40$",
      "$44$",
      "$48$",
      "$52$"
    ],
    "answer": "④",
    "solution": "직육면체의 가로, 세로, 높이를 각각 $a, b, c$라 하면\n모든 모서리의 길이의 합이 $52$이므로 $4(a+b+c)=52 \\implies a+b+c=13$이다.\n대각선의 길이가 $11$이므로 $\\sqrt{a^2+b^2+c^2}=11 \\implies a^2+b^2+c^2=121$이다.\n따라서 구하는 직육면체의 겉넓이는\n$$2(ab+bc+ca)=(a+b+c)^2-(a^2+b^2+c^2)=13^2-121=169-121=48$$",
    "questionPlan": {
      "diagramType": "RECTANGULAR_PRISM_WIREFRAME",
      "edges": [
        "a",
        "b",
        "c"
      ],
      "mode": "READY"
    },
    "solutionPlan": {
      "reason": "a+b+c=13과 a^2+b^2+c^2=121에서 겉넓이 2(ab+bc+ca)=48을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직육면체 도형 SVG와 함께 모서리 합 $52$, 대각선 $11$ 조건으로 겉넓이 $48$을 구하게 했다.",
    "primaryMethod": "$a+b+c=13$과 $a^2+b^2+c^2=121$의 관계식을 세운다.",
    "decisiveStep": "$(a+b+c)^2-(a^2+b^2+c^2)=169-121=48$로 겉넓이를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_GEOMETRIC_LENGTH"
    ],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-136",
    "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
    "templateKey": "TPL_H1_FORMULA_SYMMETRIC"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4.0,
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
    "category": "제곱식으로 나눈 나머지정리",
    "tags": [
      "나머지정리",
      "인수정리"
    ],
    "content": "다항식 $f(x)=x^3+ax^2+bx-4$가 $(x-2)^2$으로 나누어떨어질 때, $f(x)$를 $x+1$로 나누었을 때의 나머지는? (단, $a, b$는 상수) [4.0점]",
    "choices": [
      "$-24$",
      "$-18$",
      "$-12$",
      "$-6$",
      "$0$"
    ],
    "answer": "②",
    "solution": "$f(x)$가 최고차항의 계수가 $1$인 삼차식이고 $(x-2)^2$으로 나누어떨어지므로 상수 $c$에 대하여\n$$f(x)=(x-2)^2(x+c)=(x^2-4x+4)(x+c)=x^3+(c-4)x^2+(4-4c)x+4c$$\n상수항을 비교하면 $4c=-4 \\implies c=-1$이다.\n따라서 $f(x)=(x-2)^2(x-1)$이므로 $x+1$로 나누었을 때의 나머지는\n$$f(-1)=(-1-2)^2(-1-1)=9\\cdot(-2)=-18$$",
    "questionPlan": {
      "reason": "(x-2)^2으로 나누어떨어지는 삼차식 f(x)의 상수항 비교로 식을 결정하고 f(-1)을 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "f(x)=(x-2)^2(x+c)의 상수항 4c=-4에서 c=-1을 구하고 f(-1)=-18을 계산하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인수 $(x-2)^2$과 상수항 $-4$로 $f(x)=(x-2)^2(x-1)$을 결정해 $f(-1)=-18$을 구하게 했다.",
    "primaryMethod": "$f(x)=(x-2)^2(x+c)$로 두고 상수항 $4c=-4$에서 $c=-1$을 구한다.",
    "decisiveStep": "$f(-1)=(-3)^2(-2)=-18$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-143",
    "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
    "templateKey": null
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.0,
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
    "category": "인수분해와 정삼각형의 넓이",
    "tags": [
      "인수분해",
      "정삼각형"
    ],
    "content": "삼각형의 세 변의 길이 $a, b, c$에 대하여 $a^3+b^3+c^3-3abc=0$이 성립하고 이 삼각형의 넓이가 $16\\sqrt{3}$일 때, 이 삼각형의 둘레의 길이는? [4.0점]",
    "choices": [
      "$24$",
      "$27$",
      "$30$",
      "$33$",
      "$36$"
    ],
    "answer": "①",
    "solution": "$a^3+b^3+c^3-3abc=(a+b+c)(a^2+b^2+c^2-ab-bc-ca)=0$이다.\n세 변의 길이 $a, b, c$는 양수이므로 $a+b+c>0$이고,\n$$a^2+b^2+c^2-ab-bc-ca=\\dfrac{1}{2}\\{(a-b)^2+(b-c)^2+(c-a)^2\\}=0$$\n따라서 $a=b=c$인 정삼각형이다.\n한 변의 길이가 $a$인 정삼각형의 넓이가 $16\\sqrt{3}$이므로\n$$\\dfrac{\\sqrt{3}}{4}a^2=16\\sqrt{3} \\implies a^2=64 \\implies a=8$$\n그러므로 이 삼각형의 둘레의 길이는 $3\\times 8=24$이다.",
    "questionPlan": {
      "reason": "a^3+b^3+c^3-3abc=0에서 정삼각형임을 보이고 넓이 16sqrt(3)으로 둘레를 구하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "인수분해로 a=b=c를 유도하고 넓이 식에서 한 변 8, 둘레 24를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a^3+b^3+c^3-3abc=0$ 조건과 넓이 $16\\sqrt{3}$을 결합해 정삼각형 둘레 $24$를 구하게 했다.",
    "primaryMethod": "$a^3+b^3+c^3-3abc=0$과 $a+b+c>0$에서 $a=b=c$임을 보인다.",
    "decisiveStep": "정삼각형 넓이 $\\dfrac{\\sqrt{3}}{4}a^2=16\\sqrt{3}$에서 $a=8$, 둘레 $24$를 구한다.",
    "crossConceptKeys": [
      "CC_GEOMETRY_TRIANGLE"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-147",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_STANDARD"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.0,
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
    "category": "이차다항식의 인수분해",
    "tags": [
      "인수분해",
      "내림차순 정리"
    ],
    "content": "다항식 $x^2+xy-6y^2+x+13y-6$이 $(x+ay+b)(x+cy+d)$로 인수분해될 때, 네 상수 $a, b, c, d$에 대하여 $a+b+c+d$의 값은? [4.0점]",
    "choices": [
      "$-2$",
      "$-1$",
      "$0$",
      "$1$",
      "$2$"
    ],
    "answer": "⑤",
    "solution": "주어진 식을 $x$에 대하여 내림차순으로 정리하면\n$$x^2+(y+1)x-(6y^2-13y+6)$$\n상수항을 인수분해하면 $6y^2-13y+6=(2y-3)(3y-2)$이므로\n$$x^2+(y+1)x-(2y-3)(3y-2)=(x-2y+3)(x+3y-2)$$\n따라서 $\\{(a, b), (c, d)\\}=\\{(-2, 3), (3, -2)\\}$이므로 $a+b+c+d=-2+3+3+(-2)=2$이다.",
    "questionPlan": {
      "reason": "두 문자 이차식을 x에 대해 내림차순으로 정리하여 두 일차식의 곱으로 인수분해하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "6y^2-13y+6=(2y-3)(3y-2)로 분해해 (x-2y+3)(x+3y-2)를 얻고 합 2를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수항 $6y^2-13y+6$이 분해되는 이차식을 $(x-2y+3)(x+3y-2)$로 구성해 합 $2$를 구하게 했다.",
    "primaryMethod": "$x$에 대한 내림차순으로 정리하고 $6y^2-13y+6=(2y-3)(3y-2)$로 인수분해한다.",
    "decisiveStep": "$(x-2y+3)(x+3y-2)$에서 $a+b+c+d=2$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-150",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_STANDARD"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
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
    "category": "복소수의 나눗셈과 실수·허수부분",
    "tags": [
      "복소수",
      "분모의 실수화"
    ],
    "content": "복소수 $z=\\dfrac{a-3i}{1+2i}$의 실수부분과 허수부분이 서로 같을 때, 실수 $a$의 값은? (단, $i=\\sqrt{-1}$) [4.0점]",
    "choices": [
      "$-3$",
      "$-2$",
      "$-1$",
      "$0$",
      "$1$"
    ],
    "answer": "⑤",
    "solution": "분모의 실수화를 이용하면\n$$z=\\dfrac{(a-3i)(1-2i)}{(1+2i)(1-2i)}=\\dfrac{(a-6)+(-2a-3)i}{5}=\\dfrac{a-6}{5}+\\dfrac{-2a-3}{5}i$$\n실수부분과 허수부분이 서로 같으므로\n$$\\dfrac{a-6}{5}=\\dfrac{-2a-3}{5} \\implies a-6=-2a-3 \\implies 3a=3 \\implies a=1$$",
    "questionPlan": {
      "reason": "분수 꼴 복소수를 실수화하여 실수부분과 허수부분이 같을 조건으로 a를 구하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "z=(a-6)/5 + (-2a-3)/5 i에서 a-6=-2a-3을 풀어 a=1을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실수부분과 허수부분이 모두 $-1$로 같아지도록 $a=1$을 설계했다.",
    "primaryMethod": "분자·분모에 $1-2i$를 곱해 실수부분과 허수부분을 각각 구한다.",
    "decisiveStep": "$\\dfrac{a-6}{5}=\\dfrac{-2a-3}{5}$를 풀어 $a=1$을 구한다.",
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
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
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
      "복소수",
      "허수단위 i의 거듭제곱"
    ],
    "content": "$\\left(\\dfrac{1-i}{\\sqrt{2}}\\right)^{12}+\\left(\\dfrac{\\sqrt{2}}{1-i}\\right)^{18}$의 값은? (단, $i=\\sqrt{-1}$) [4.0점]",
    "choices": [
      "$-1-i$",
      "$1-i$",
      "$-1+i$",
      "$1+i$",
      "$0$"
    ],
    "answer": "③",
    "solution": "$\\left(\\dfrac{1-i}{\\sqrt{2}}\\right)^2=\\dfrac{1-2i+i^2}{2}=-i$이므로\n$$\\left(\\dfrac{1-i}{\\sqrt{2}}\\right)^{12}=(-i)^6=(-1)^6 i^6=i^2=-1$$\n한편 $\\dfrac{\\sqrt{2}}{1-i}=\\dfrac{\\sqrt{2}(1+i)}{2}=\\dfrac{1+i}{\\sqrt{2}}$이고 $\\left(\\dfrac{1+i}{\\sqrt{2}}\\right)^2=i$이므로\n$$\\left(\\dfrac{\\sqrt{2}}{1-i}\\right)^{18}=i^9=(i^4)^2\\cdot i=i$$\n따라서 구하는 값은 $-1+i$이다.",
    "questionPlan": {
      "reason": "(1-i)/sqrt(2)의 12제곱과 그 역수의 18제곱 합을 제곱 성질로 계산하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "제곱이 각각 -i, i임을 이용해 (-i)^6+i^9=-1+i를 계산하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "서로 역수인 두 복소수의 $12$제곱과 $18$제곱 합이 $-1+i$가 되도록 구성했다.",
    "primaryMethod": "$\\left(\\dfrac{1-i}{\\sqrt{2}}\\right)^2=-i$와 $\\left(\\dfrac{\\sqrt{2}}{1-i}\\right)^2=i$를 이용한다.",
    "decisiveStep": "$(-i)^6+i^9=-1+i$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-158",
    "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
    "templateKey": "TPL_H1_COMPLEX_I_PERIOD"
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.0,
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
    "category": "근과 계수의 관계와 이차방정식 작성",
    "tags": [
      "이차방정식",
      "근과 계수의 관계"
    ],
    "content": "이차방정식 $2x^2+6x+5=0$의 두 근을 $\\alpha, \\beta$라 하자. 두 수 $\\dfrac{1}{\\alpha^2}, \\dfrac{1}{\\beta^2}$을 두 근으로 하고 $x^2$의 계수가 $25$인 이차방정식이 $25x^2+ax+b=0$일 때, $a+b$의 값은? (단, $a, b$는 실수) [4.0점]",
    "choices": [
      "$-20$",
      "$-16$",
      "$-12$",
      "$-8$",
      "$-4$"
    ],
    "answer": "③",
    "solution": "이차방정식 $2x^2+6x+5=0$에서 근과 계수의 관계에 의하여 $\\alpha+\\beta=-3$, $\\alpha\\beta=\\dfrac{5}{2}$이다.\n새로운 두 근 $\\dfrac{1}{\\alpha^2}, \\dfrac{1}{\\beta^2}$의 합과 곱은\n$$\\dfrac{1}{\\alpha^2}+\\dfrac{1}{\\beta^2}=\\dfrac{\\alpha^2+\\beta^2}{(\\alpha\\beta)^2}=\\dfrac{(\\alpha+\\beta)^2-2\\alpha\\beta}{(\\alpha\\beta)^2}=\\dfrac{(-3)^2-5}{\\left(\\dfrac{5}{2}\\right)^2}=\\dfrac{4}{\\dfrac{25}{4}}=\\dfrac{16}{25}$$\n$$\\dfrac{1}{\\alpha^2}\\cdot\\dfrac{1}{\\beta^2}=\\dfrac{1}{(\\alpha\\beta)^2}=\\dfrac{4}{25}$$\n따라서 $x^2$의 계수가 $25$인 이차방정식은\n$$25\\left(x^2-\\dfrac{16}{25}x+\\dfrac{4}{25}\\right)=25x^2-16x+4=0$$\n그러므로 $a=-16, b=4$이므로 $a+b=-16+4=-12$이다.",
    "questionPlan": {
      "reason": "근의 역수 제곱을 두 근으로 하는 이차방정식의 계수 합을 구하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "새 두 근의 합 16/25, 곱 4/25에서 25x^2-16x+4=0을 세우고 a+b=-12를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "최고차항 계수를 $25$로 맞추어 정수 계수 $a=-16, b=4$의 합 $-12$를 구하게 했다.",
    "primaryMethod": "$\\alpha+\\beta=-3, \\alpha\\beta=\\dfrac{5}{2}$에서 $\\dfrac{1}{\\alpha^2}+\\dfrac{1}{\\beta^2}=\\dfrac{16}{25}$, $\\dfrac{1}{\\alpha^2\\beta^2}=\\dfrac{4}{25}$를 구한다.",
    "decisiveStep": "$25x^2-16x+4=0$에서 $a=-16, b=4$를 더해 $-12$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-163",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_VIETA_TRANSFORMED_ROOT"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.0,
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
    "category": "두 근의 차와 근과 계수의 관계",
    "tags": [
      "이차방정식",
      "근과 계수의 관계"
    ],
    "content": "$x$에 대한 이차방정식 $x^2-2kx+3k+4=0$의 두 근의 차가 $4$가 되도록 하는 모든 실수 $k$의 값의 합은? [4.0점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "②",
    "solution": "이차방정식 $x^2-2kx+3k+4=0$의 두 근을 $\\alpha, \\beta$라 하면 근과 계수의 관계에 의하여\n$\\alpha+\\beta=2k$, $\\alpha\\beta=3k+4$\n두 근의 차가 $4$이므로 $(\\alpha-\\beta)^2=16$이다.\n$$(\\alpha-\\beta)^2=(\\alpha+\\beta)^2-4\\alpha\\beta=(2k)^2-4(3k+4)=4k^2-12k-16=16$$\n$$4k^2-12k-32=0 \\implies k^2-3k-8=0$$\n이 이차방정식의 판별식은 $(-3)^2-4(-8)=41>0$이고 $(\\alpha-\\beta)^2=16>0$이므로 두 근은 모두 서로 다른 실근을 주는 실수 $k$이다.\n따라서 근과 계수의 관계에 의하여 모든 실수 $k$의 값의 합은 $3$이다.",
    "questionPlan": {
      "reason": "이차방정식 두 근의 차 조건으로 k에 대한 이차방정식을 세워 합을 구하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "4k^2-12k-16=16에서 k^2-3k-8=0을 얻고 두 실근 합 3을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 근의 차가 $4$일 조건으로 $k^2-3k-8=0$의 두 실근 합 $3$을 구하게 했다.",
    "primaryMethod": "$(\\alpha-\\beta)^2=(\\alpha+\\beta)^2-4\\alpha\\beta=16$에 $\\alpha+\\beta=2k, \\alpha\\beta=3k+4$를 대입한다.",
    "decisiveStep": "$k^2-3k-8=0$의 판별식이 양수임을 확인하고 합 $3$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-162",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.0,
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
    "category": "고차식의 나눗셈과 몫의 값",
    "tags": [
      "나머지정리",
      "수치대입법"
    ],
    "content": "다항식 $x^{2025}+2x+5$를 $x+1$로 나누었을 때의 몫을 $Q(x)$, 나머지를 $R$이라 하자. $Q(1)+R$의 값은? [4.0점]",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "①",
    "solution": "나눗셈 관계식을 세우면\n$$x^{2025}+2x+5=(x+1)Q(x)+R$$\n양변에 $x=-1$을 대입하면\n$$(-1)^{2025}+2(-1)+5=R \\implies -1-2+5=2 \\implies R=2$$\n양변에 $x=1$을 대입하면\n$$1^{2025}+2\\cdot 1+5=2Q(1)+R \\implies 8=2Q(1)+2 \\implies Q(1)=3$$\n따라서 $Q(1)+R=3+2=5$이다.",
    "questionPlan": {
      "reason": "2025차 다항식을 x+1로 나눈 몫 Q(x)와 나머지 R에 대해 Q(1)+R을 수치대입법으로 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "x=-1 대입으로 R=2, x=1 대입으로 Q(1)=3을 구해 합 5를 계산하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x+1$로 나눌 때 $x=-1$과 $x=1$을 차례로 대입해 $Q(1)+R=5$를 구하게 했다.",
    "primaryMethod": "$x=-1$을 대입해 나머지 $R=2$를 구한다.",
    "decisiveStep": "$x=1$을 대입해 $2Q(1)+2=8$에서 $Q(1)=3$을 구하고 합 $5$를 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-142",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.0,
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
    "category": "켤레근과 판별식",
    "tags": [
      "이차방정식",
      "켤레근",
      "판별식"
    ],
    "content": "계수가 실수인 이차방정식 $x^2+ax+b=0$의 한 근이 $2-3i$일 때, 이차방정식 $x^2-2ax+b+k=0$이 서로 다른 두 실근을 갖도록 하는 자연수 $k$의 개수는? (단, $i=\\sqrt{-1}$) [4.0점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "①",
    "solution": "계수가 실수인 이차방정식 $x^2+ax+b=0$의 한 근이 $2-3i$이므로 다른 한 근은 $2+3i$이다.\n근과 계수의 관계에 의하여\n$a=-\\{(2-3i)+(2+3i)\\}=-4$, $b=(2-3i)(2+3i)=4+9=13$\n이를 $x^2-2ax+b+k=0$에 대입하면 $x^2+8x+13+k=0$이다.\n이 이차방정식이 서로 다른 두 실근을 가지므로 판별식을 $D$라 하면\n$$\\dfrac{D}{4}=4^2-(13+k)=3-k>0 \\implies k<3$$\n따라서 자연수 $k$는 $1, 2$의 $2$개이다.",
    "questionPlan": {
      "reason": "켤레근 성질로 a, b를 구한 뒤 다른 이차방정식의 판별식 조건으로 자연수 k의 개수를 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "a=-4, b=13을 구하고 x^2+8x+13+k=0의 판별식 D/4=3-k>0으로 k=1, 2의 2개를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "한 근 $2-3i$에서 $a=-4, b=13$을 구하고 $k<3$인 자연수 $2$개를 찾게 했다.",
    "primaryMethod": "켤레근 $2+3i$를 이용해 $a=-4, b=13$을 구한다.",
    "decisiveStep": "$x^2+8x+13+k=0$의 판별식 $\\dfrac{D}{4}=3-k>0$에서 자연수 $1, 2$의 $2$개를 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_COEFF",
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-161",
    "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
    "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-01",
    "subUnitKey": "H22-C-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H22-C-01-POLYNOMIAL_BASIC",
    "category": "다항식의 전개와 항의 개수",
    "tags": [
      "다항식의 곱셈",
      "차수 추론"
    ],
    "content": "$5$ 이상의 자연수 $n$에 대하여 다항식 $\\{(n-3)x^n+2x^{n-4}-4\\}^2$의 전개식에서 서로 다른 항의 개수가 $5$일 때, 이 다항식의 상수항을 포함한 모든 계수의 합은? [4.0점]",
    "choices": [
      "$4$",
      "$9$",
      "$16$",
      "$25$",
      "$36$"
    ],
    "answer": "②",
    "solution": "$n\\ge 5$이므로 $n-3>0$이고 세 항의 계수는 모두 $0$이 아니다.\n주어진 다항식을 전개할 때 나올 수 있는 $x$의 차수는\n$2n$, $2n-4$, $2n-8$, $n$, $n-4$, $0$이다.\n$n\\ge 5$이므로 $2n>2n-4>n>n-4>0$이고 $2n-4>2n-8>n-4>0$이 항상 성립한다.\n따라서 서로 다른 항의 개수가 $5$개가 되려면 $2n-8$과 $n$이 같아야 한다.\n$$2n-8=n \\implies n=8$$\n이때 $x^8$의 계수는 $2^2-8(8-3)=-36\\ne0$이므로 합쳐진 항은 사라지지 않는다.\n주어진 다항식의 상수항을 포함한 모든 계수의 합은 $x=1$을 대입한 값과 같으므로\n$$\\{(8-3)\\cdot 1^8+2\\cdot 1^4-4\\}^2=(5+2-4)^2=3^2=9$$",
    "questionPlan": {
      "reason": "차수가 n과 n-4인 삼항식의 제곱 전개에서 동류항 일치 조건으로 n을 결정하고 계수 합을 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "차수 대소 비교로 2n-8=n에서 n=8을 구하고 x=1을 대입해 9를 계산하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$n\\ge 5$, $x^{n-4}$ 구조로 확장해 유일해 $n=8$과 계수 합 $9$를 구하게 했다.",
    "primaryMethod": "전개식의 차수 $2n, 2n-4, 2n-8, n, n-4, 0$ 중 $2n-8=n$일 때만 항이 $5$개임을 밝힌다.",
    "decisiveStep": "$n=8$을 대입한 식에 $x=1$을 넣어 모든 계수의 합 $9$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-137",
    "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
    "templateKey": "TPL_H1_POLY_OPERATION_DIRECT"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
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
    "category": "복소수와 부정방정식",
    "tags": [
      "복소수",
      "켤레복소수",
      "부정방정식"
    ],
    "content": "두 자연수 $a, b$에 대하여 복소수 $z=a+bi$가 $(z-2)(\\overline{z}-2)=10$을 만족시킬 때, $(z+i)(\\overline{z}-i)$의 최댓값은? (단, $i=\\sqrt{-1}$이고, $\\overline{z}$는 $z$의 켤레복소수이다.) [4.0점]",
    "choices": [
      "$17$",
      "$21$",
      "$25$",
      "$29$",
      "$33$"
    ],
    "answer": "④",
    "solution": "$z=a+bi$에서 $z-2=(a-2)+bi$, $\\overline{z}-2=(a-2)-bi$이므로\n$$(z-2)(\\overline{z}-2)=(a-2)^2+b^2=10$$\n$a, b$가 자연수이므로 $b\\ge 1$이고 $(a-2)^2+b^2=10$을 만족시키는 제곱수의 합은 $1+9=10$ 또는 $9+1=10$이다.\n(i) $(a-2)^2=1, b^2=9$: $a=1$ 또는 $a=3$, $b=3$\n(ii) $(a-2)^2=9, b^2=1$: $a-2=3$에서 $a=5$ ($a-2=-3$이면 $a=-1$로 자연수가 아님), $b=1$\n한편 $(z+i)(\\overline{z}-i)=\\{a+(b+1)i\\}\\{a-(b+1)i\\}=a^2+(b+1)^2$이므로\n- $(a, b)=(1, 3)$일 때: $1^2+4^2=17$\n- $(a, b)=(3, 3)$일 때: $3^2+4^2=25$\n- $(a, b)=(5, 1)$일 때: $5^2+2^2=29$\n따라서 구하는 최댓값은 $29$이다.",
    "questionPlan": {
      "reason": "(z-2)(z바-2)=10을 자연수 a, b의 제곱합으로 풀어 (z+i)(z바-i)의 최댓값을 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "가능한 자연수 쌍 (1,3), (3,3), (5,1) 중 a^2+(b+1)^2의 최댓값 29를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "자연수 조건으로 $a=-1$을 배제하고 세 후보 쌍 $(1,3), (3,3), (5,1)$ 중 최댓값 $29$를 찾게 했다.",
    "primaryMethod": "$(a-2)^2+b^2=10$을 만족시키는 자연수 쌍 $(1,3), (3,3), (5,1)$을 모두 구한다.",
    "decisiveStep": "$a^2+(b+1)^2$의 값을 비교해 최댓값 $29$를 구한다.",
    "crossConceptKeys": [
      "CC_DIOPHANTINE"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-159",
    "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
    "templateKey": "TPL_H1_COMPLEX_REAL_IMAG_CONSTRAINT"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-02",
    "subUnitKey": "H22-C-02-CORE",
    "conceptClusterKey": "H22-C-02-CORE",
    "category": "인수정리와 다항식 추론",
    "tags": [
      "인수정리",
      "나머지정리",
      "다항식 추론"
    ],
    "content": "최고차항의 계수가 $1$인 삼차다항식 $f(x)$에 대하여 $f(1)=2$, $f(2)=5$, $f(3)=10$이 성립할 때, $f(x)$를 $x-4$로 나누었을 때의 나머지는? [4.0점]",
    "choices": [
      "$17$",
      "$19$",
      "$21$",
      "$23$",
      "$25$"
    ],
    "answer": "④",
    "solution": "주어진 조건에서\n$f(1)=1^2+1$, $f(2)=2^2+1$, $f(3)=3^2+1$\n이므로 다항식 $g(x)=f(x)-(x^2+1)$에 대하여 $g(1)=g(2)=g(3)=0$이다.\n$f(x)$는 최고차항의 계수가 $1$인 삼차다항식이므로 $g(x)$도 최고차항의 계수가 $1$인 삼차다항식이다.\n인수정리에 의하여\n$$g(x)=f(x)-(x^2+1)=(x-1)(x-2)(x-3)$$\n따라서 $f(x)=(x-1)(x-2)(x-3)+x^2+1$이므로 $x-4$로 나누었을 때의 나머지는\n$$f(4)=(4-1)(4-2)(4-3)+4^2+1=3\\cdot 2\\cdot 1+17=23$$",
    "questionPlan": {
      "reason": "f(k)=k^2+1 (k=1,2,3) 규칙을 발견해 인수정리로 f(x)를 세우고 f(4)를 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "f(x)-(x^2+1)=(x-1)(x-2)(x-3)을 세워 f(4)=6+17=23을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "함숫값 규칙을 $x^2+1$로 전환해 인수정리로 $f(x)$를 세우고 $f(4)=23$을 구하게 했다.",
    "primaryMethod": "$f(k)=k^2+1$ ($k=1, 2, 3$)에서 $f(x)-(x^2+1)=(x-1)(x-2)(x-3)$을 세운다.",
    "decisiveStep": "$x=4$를 대입해 $f(4)=6+17=23$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_LEADING_COEFF_1"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-142",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 5.0,
    "questionType": "서술형",
    "layoutTag": "single",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_EQUATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_EQUATION",
    "category": "이차방정식의 판별식",
    "tags": [
      "서술형",
      "이차방정식",
      "판별식"
    ],
    "content": "[서술형 1] $x$에 대한 이차방정식 $(k+2)x^2-6x+3=0$이 서로 다른 두 실근을 갖도록 하는 정수 $k$의 최댓값을 구하고 그 과정을 서술하시오. [5.0점]",
    "choices": [],
    "answer": "$0$",
    "solution": "주어진 식이 $x$에 대한 이차방정식이므로 $x^2$의 계수는 $0$이 아니다.\n즉, $k+2\\neq 0 \\implies k\\neq -2$\n또한 서로 다른 두 실근을 가지므로 판별식을 $D$라 하면\n$$\\dfrac{D}{4}=(-3)^2-3(k+2)=9-3k-6=3-3k>0 \\implies k<1$$\n따라서 $k<1$이고 $k\\neq -2$인 정수 $k$의 최댓값은 $0$이다.",
    "questionPlan": {
      "reason": "이차항 계수 k+2!=0과 판별식 D/4>0을 모두 확인해 정수 k의 최댓값을 구하는 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "k!=-2와 D/4=3-3k>0에서 k<1을 얻어 정수 최댓값 0을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "서로 다른 두 실근 조건과 $k+2\\neq 0$ 확인을 통해 정수 최댓값 $0$을 서술하게 했다.",
    "primaryMethod": "이차방정식 조건 $k+2\\neq 0$과 판별식 $\\dfrac{D}{4}=3-3k>0$을 세운다.",
    "decisiveStep": "$k<1$ ($k\\neq -2$)인 가장 큰 정수 $0$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-161",
    "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
    "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 5.0,
    "questionType": "서술형",
    "layoutTag": "single",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_EQUATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_EQUATION",
    "category": "근과 계수의 관계와 이차식 결정",
    "tags": [
      "서술형",
      "이차방정식",
      "인수정리"
    ],
    "content": "[서술형 2] 이차방정식 $x^2+ax+b=0$의 서로 다른 두 근을 $\\alpha, \\beta$라 하자. $x^2$의 계수가 $2$인 이차다항식 $f(x)$에 대하여 $f(\\alpha)=\\alpha+2$, $f(\\beta)=\\beta+2$이고 $f(0)=6$, $f(1)=13$일 때, $a^2+b^2$의 값을 구하고 그 과정을 서술하시오. (단, $a, b$는 실수이다.) [5.0점]",
    "choices": [],
    "answer": "$8$",
    "solution": "$f(\\alpha)-(\\alpha+2)=0$, $f(\\beta)-(\\beta+2)=0$이므로 이차다항식 $f(x)-(x+2)$는 $x-\\alpha$와 $x-\\beta$를 인수로 가진다.\n$f(x)$의 $x^2$의 계수가 $2$이고 $\\alpha, \\beta$가 $x^2+ax+b=0$의 두 근이므로\n$$f(x)-(x+2)=2(x^2+ax+b) \\implies f(x)=2(x^2+ax+b)+x+2$$\n$f(0)=6$을 대입하면 $2b+2=6 \\implies b=2$이다.\n$f(1)=13$을 대입하면 $2(1+a+2)+3=13 \\implies 2(a+3)=10 \\implies a=2$이다.\n($x^2+2x+2=0$은 판별식 $1-2=-1\\neq 0$이므로 서로 다른 두 근을 가진다.)\n따라서 $a^2+b^2=2^2+2^2=8$이다.",
    "questionPlan": {
      "reason": "f(알파)=알파+2 조건을 인수정리로 식을 세운 뒤 f(0), f(1) 값으로 a, b를 구하는 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "f(x)=2(x^2+ax+b)+x+2에 f(0)=6, f(1)=13을 대입해 a=2, b=2를 구하고 a^2+b^2=8을 계산하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$f(\\alpha)=\\alpha+2$와 두 함숫값 $f(0)=6, f(1)=13$으로 $a=2, b=2$를 구해 $a^2+b^2=8$을 서술하게 했다.",
    "primaryMethod": "$f(x)-(x+2)=2(x^2+ax+b)$로 이차식을 세운다.",
    "decisiveStep": "$f(0)=6, f(1)=13$에서 $a=2, b=2$를 구하고 $a^2+b^2=8$을 계산한다.",
    "crossConceptKeys": [
      "CC_FACTOR_THM"
    ],
    "conditionKeys": [
      "COND_REAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-165",
    "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
    "templateKey": null
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 7.0,
    "questionType": "서술형",
    "layoutTag": "single",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-04",
    "subUnitKey": "H22-C-04-COMPLEX_ROOT",
    "conceptClusterKey": "H22-C-04-COMPLEX_ROOT",
    "category": "오메가 거듭제곱의 급수 합",
    "tags": [
      "서술형",
      "복소수",
      "삼차방정식의 허근"
    ],
    "content": "[서술형 3] 복소수 $z=\\dfrac{-1+\\sqrt{3}i}{2}$에 대하여 등식 $z+2z^2+3z^3+\\cdots+36z^{36}=a+bi$가 성립할 때, $a-b\\sqrt{3}$의 값을 구하고 그 과정을 서술하시오. (단, $a, b$는 실수이고, $i=\\sqrt{-1}$이다.) [7.0점]",
    "choices": [],
    "answer": "$36$",
    "solution": "$z=\\dfrac{-1+\\sqrt{3}i}{2}$에서 $2z+1=\\sqrt{3}i$이므로 양변을 제곱하면\n$$4z^2+4z+1=-3 \\implies z^2+z+1=0$$\n양변에 $z-1$을 곱하면 $z^3-1=0 \\implies z^3=1$이다.\n연속한 $3$개 항씩 묶어서 계산하면 정수 $m\\ge 0$에 대하여\n$$(3m+1)z^{3m+1}+(3m+2)z^{3m+2}+(3m+3)z^{3m+3}=(3m+1)z+(3m+2)z^2+(3m+3)$$\n$z^2=-1-z$를 대입하면\n$$(3m+1)z+(3m+2)(-1-z)+(3m+3)=1-z$$\n$36=3\\times 12$이므로 $1-z$가 $12$번 더해진다.\n$$a+bi=12(1-z)=12\\left(1-\\dfrac{-1+\\sqrt{3}i}{2}\\right)=12\\cdot\\dfrac{3-\\sqrt{3}i}{2}=18-6\\sqrt{3}i$$\n$a, b$가 실수이므로 $a=18, b=-6\\sqrt{3}$이다.\n따라서 $a-b\\sqrt{3}=18-(-6\\sqrt{3})\\sqrt{3}=18+18=36$이다.",
    "questionPlan": {
      "reason": "z=(-1+sqrt(3)i)/2에 대해 z^3=1, z^2+z+1=0을 유도해 36항 급수를 계산하는 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "3개 항의 합이 항상 1-z임을 보여 12(1-z)=18-6sqrt(3)i를 얻고 a-b*sqrt(3)=36을 계산하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부호 교대 대신 $36$항 정합 급수로 바꾸어 $a=18, b=-6\\sqrt{3}$에서 $a-b\\sqrt{3}=36$을 서술하게 했다.",
    "primaryMethod": "$z^2+z+1=0$, $z^3=1$을 유도해 연속 $3$개 항의 합이 항상 $1-z$임을 보인다.",
    "decisiveStep": "$12(1-z)=18-6\\sqrt{3}i$에서 $a=18, b=-6\\sqrt{3}$을 구해 $a-b\\sqrt{3}=36$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_NUMBER"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-301",
    "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
    "templateKey": "TPL_H1_COMPLEX_ROOT_OF_UNITY_PERIOD"
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 7.0,
    "questionType": "서술형",
    "layoutTag": "single",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-03",
    "subUnitKey": "H22-C-03-FACTORIZATION",
    "conceptClusterKey": "H22-C-03-FACTORIZATION",
    "category": "인수분해와 소수 조건",
    "tags": [
      "서술형",
      "인수분해",
      "소수"
    ],
    "content": "[서술형 4] 자연수 $n$에 대하여 $n^4+4n^3+6n^2+4n-8$이 소수일 때, 다항식 $f(x)=x^2-4x+7$을 $x-n$으로 나누었을 때의 나머지를 구하고 그 과정을 서술하시오. [7.0점]",
    "choices": [],
    "answer": "$4$",
    "solution": "주어진 식을 완전네제곱식과 합차 공식을 이용해 인수분해하면\n$$n^4+4n^3+6n^2+4n-8=(n^4+4n^3+6n^2+4n+1)-9=(n+1)^4-3^2$$\n$$=\\{(n+1)^2-3\\}\\{(n+1)^2+3\\}=(n^2+2n-2)(n^2+2n+4)$$\n$n$이 자연수이므로 $n^2+2n+4\\ge 1+2+4=7>1$이고, $n^2+2n-2<n^2+2n+4$이다.\n두 자연수(또는 정수)의 곱이 소수가 되려면 작은 인수가 $1$이어야 하므로\n$$n^2+2n-2=1 \\implies n^2+2n-3=(n+3)(n-1)=0$$\n$n$은 자연수이므로 $n=1$이다. (이때 주어진 식의 값은 $1\\cdot 7=7$로 소수이다.)\n따라서 $f(x)=x^2-4x+7$을 $x-1$로 나누었을 때의 나머지는\n$$f(1)=1^2-4\\cdot 1+7=4$$",
    "questionPlan": {
      "reason": "n^4+4n^3+6n^2+4n-8을 (n+1)^4-9로 변형해 합차 인수분해하고 소수 조건으로 n을 결정하는 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "(n^2+2n-2)(n^2+2n+4)가 소수이므로 n^2+2n-2=1에서 n=1을 구하고 f(1)=4를 계산하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$(n+1)^4-3^2$ 구조의 합차 인수분해를 유도해 소수 조건으로 $n=1$과 나머지 $4$를 서술하게 했다.",
    "primaryMethod": "$n^4+4n^3+6n^2+4n-8=(n+1)^4-9=(n^2+2n-2)(n^2+2n+4)$로 인수분해한다.",
    "decisiveStep": "소수 조건에서 $n^2+2n-2=1$을 풀어 $n=1$을 구하고 $f(1)=4$를 계산한다.",
    "crossConceptKeys": [
      "CC_PRIME_FACTOR"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER",
      "COND_PRIME"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-149",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_STANDARD"
  }
];
