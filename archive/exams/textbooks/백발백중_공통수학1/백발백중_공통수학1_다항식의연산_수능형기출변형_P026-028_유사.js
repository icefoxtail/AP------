window.examTitle = "백발백중 공통수학1 다항식의연산 수능형기출변형 P026-028 유사";
window.examDisplayTitle = "백발백중 공통수학1(상) 01. 다항식의 연산 수능형 기출문제 & 변형문제 P026-028 유사 6문항";
window.examMeta = {
  "stem": "백발백중_공통수학1_다항식의연산_수능형기출변형_P026-028_유사",
  "sourceType": "TEXTBOOK",
  "generationMode": "STRICT_VARIANT",
  "bookName": "백발백중",
  "sourcePdfTitle": "백발백중_공통수학1(상) (2022개정) (2).pdf",
  "sourcePdfFileId": "1Jju2Ufa3TWsZsQuskKhpWYmPwYmCIssu",
  "pageRange": "P026-028",
  "grade": "고1",
  "subject": "공통수학1",
  "curriculum": "2022",
  "questionCount": 6,
  "generatedAt": "2026-12-06"
};
window.questionBank = [
  {
    "id": 1,
    "sourceQid": "P26-Q1",
    "sourceLocation": "P26 #01",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "questionType": "객관식",
    "layoutTag": "wide",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-01",
    "subUnitKey": "H22-C-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H22-C-01-POLYNOMIAL_BASIC",
    "category": "다항식의 연산",
    "tags": [
      "다항식의나눗셈",
      "나머지변형"
    ],
    "content": "다항식 $f(x)$를 $x^2+1$로 나눈 나머지가 $2x+1$이다. $\\{f(x)\\}^2$을 $x^2+1$로 나눈 나머지가 $R(x)$일 때, $R(2)$의 값은?",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "④",
    "solution": "$f(x)$를 $x^2+1$로 나눈 몫을 $Q(x)$라 하면 $f(x)=(x^2+1)Q(x)+2x+1$이다.\n양변을 제곱하면\n$\\{f(x)\\}^2=(x^2+1)^2\\{Q(x)\\}^2+2(x^2+1)(2x+1)Q(x)+(2x+1)^2$이다.\n이때 $(2x+1)^2=4x^2+4x+1=4(x^2+1)+4x-3$이므로\n$\\{f(x)\\}^2$을 $x^2+1$로 나눈 나머지 $R(x)=4x-3$이다.\n따라서 $R(2)=4\\cdot 2-3=5$이다.",
    "questionPlan": {
      "reason": "다항식 제곱의 나눗셈 나머지 수식 완결 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "(2x+1)^2을 x^2+1로 나누어 R(x)=4x-3, R(2)=5를 구하는 풀이",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다항식의 제곱을 이차식으로 나눈 나머지를 나눗셈 항등식과 차수 낮추기로 구하는 학력평가형 문항이다.",
    "primaryMethod": "f(x)=(x^2+1)Q(x)+2x+1을 제곱해 (x^2+1)로 묶이지 않는 (2x+1)^2만 x^2+1로 다시 나누어 R(x)를 구한다.",
    "decisiveStep": "(2x+1)^2=4x^2+4x+1을 4(x^2+1)+(4x-3)으로 분리하여 일차 나머지 R(x)를 확정하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-139",
    "problemTypeKey": "PT_H1_POLY_DIVISION",
    "templateKey": "TPL_H1_POLY_DIVISION_EXECUTION"
  },
  {
    "id": 2,
    "sourceQid": "P26-Q2",
    "sourceLocation": "P26 #02",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "questionType": "객관식",
    "layoutTag": "wide",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-01",
    "subUnitKey": "H22-C-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H22-C-01-POLYNOMIAL_BASIC",
    "category": "다항식의 연산",
    "tags": [
      "다항식의나눗셈",
      "나머지변형"
    ],
    "content": "다항식 $P(x)$를 $x^2+1$로 나누었을 때의 나머지가 $x-3$일 때, $x\\{P(x)\\}^2$을 $x^2+1$로 나누었을 때의 나머지를 $R(x)$라 하자. $R(-3)$의 값은?",
    "choices": [
      "$-18$",
      "$-16$",
      "$-14$",
      "$-12$",
      "$-10$"
    ],
    "answer": "①",
    "solution": "$P(x)=(x^2+1)Q(x)+x-3$이라 하면 $x\\{P(x)\\}^2$을 $x^2+1$로 나눈 나머지는 $x(x-3)^2$을 $x^2+1$로 나눈 나머지와 같다.\n$x(x-3)^2=x(x^2-6x+9)=x(x^2+1)-6x^2+8x=x(x^2+1)-6(x^2+1)+8x+6$이므로\n$R(x)=8x+6$이다.\n따라서 $R(-3)=8\\cdot(-3)+6=-18$이다.",
    "questionPlan": {
      "reason": "x{P(x)}^2 나눗셈 나머지 수식 완결 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "x(x-3)^2을 x^2+1로 나누어 R(-3)=-18을 구하는 풀이",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다항식 제곱에 x를 곱한 식을 이차식 x^2+1로 나눈 나머지를 항등식 변형으로 구하는 문항이다.",
    "primaryMethod": "나머지 항 x(x-3)^2을 x^2+1로 나누어 x^2+1의 배수 부분을 제외한 일차식 R(x)=8x+6을 구한다.",
    "decisiveStep": "x(x^2-6x+9)에서 x(x^2+1)-6(x^2+1)을 분리해 나머지 8x+6만 남기는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-139",
    "problemTypeKey": "PT_H1_POLY_DIVISION",
    "templateKey": "TPL_H1_POLY_DIVISION_EXECUTION"
  },
  {
    "id": 3,
    "sourceQid": "P27-Q3",
    "sourceLocation": "P27 #03",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "questionType": "객관식",
    "layoutTag": "wide",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-01",
    "subUnitKey": "H22-C-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H22-C-01-POLYNOMIAL_BASIC",
    "category": "다항식의 연산",
    "tags": [
      "도형과나눗셈",
      "직각삼각형닮음"
    ],
    "content": "선분 $\\mathrm{AB}$를 빗변으로 하는 직각삼각형 $\\mathrm{ABC}$가 있다. 점 $\\mathrm{C}$에서 선분 $\\mathrm{AB}$에 내린 수선의 발을 $\\mathrm{H}$라 할 때, $\\overline{\\mathrm{CH}}=1$이고 삼각형 $\\mathrm{ABC}$의 넓이는 $\\frac{3}{2}$이다. $\\overline{\\mathrm{BH}}=x$라 할 때, $2x^3-3x^2+x+4$의 값은? (단, $x<1$)",
    "choices": [
      "$9-4\\sqrt{5}$",
      "$10-4\\sqrt{5}$",
      "$11-4\\sqrt{5}$",
      "$12-4\\sqrt{5}$",
      "$13-4\\sqrt{5}$"
    ],
    "answer": "⑤",
    "solution": "삼각형 $\\mathrm{ABC}$의 넓이가 $\\frac{3}{2}$이고 $\\overline{\\mathrm{CH}}=1$이므로 $\\frac{1}{2}\\cdot\\overline{\\mathrm{AB}}\\cdot 1=\\frac{3}{2}$에서 $\\overline{\\mathrm{AB}}=3$이다.\n$\\overline{\\mathrm{BH}}=x$이므로 $\\overline{\\mathrm{AH}}=3-x$이고, 직각삼각형의 닮음에 의해 $\\overline{\\mathrm{CH}}^2=\\overline{\\mathrm{AH}}\\cdot\\overline{\\mathrm{BH}}$이므로\n$1=(3-x)x$, 즉 $x^2-3x+1=0$이다.\n이 이차방정식에서 $x=\\frac{3\\pm\\sqrt{5}}{2}$이고 $x<1$이므로 $x=\\frac{3-\\sqrt{5}}{2}$이다.\n이제 $2x^3-3x^2+x+4$를 $x^2-3x+1$로 나누면\n$2x^3-3x^2+x+4=(x^2-3x+1)(2x+3)+8x+1$이므로\n구하는 값은 $8x+1=8\\cdot\\frac{3-\\sqrt{5}}{2}+1=12-4\\sqrt{5}+1=13-4\\sqrt{5}$이다.",
    "questionPlan": {
      "mode": "EXEMPT",
      "reason": "길이와 점의 위치 또는 계산 과정에 필요한 식을 발문에 모두 명시했다."
    },
    "solutionPlan": {
      "reason": "x^2-3x+1=0과 나눗셈으로 13-4sqrt(5)를 구하는 풀이",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직각삼각형의 넓이·닮음 조건으로 이차식을 유도하고 다항식 나눗셈으로 삼차식의 값을 구하는 고난도 문항이다.",
    "primaryMethod": "삼각형 넓이로 AB=3을 구한 뒤 직각삼각형 닮음 CH^2=AH*BH로 x^2-3x+1=0을 세우고, 삼차식을 나누어 차수를 낮춘다.",
    "decisiveStep": "닮음식 1=(3-x)x에서 x^2-3x+1=0을 얻어 삼차식 2x^3-3x^2+x+4를 나눗셈하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-139",
    "problemTypeKey": "PT_H1_POLY_DIVISION",
    "templateKey": "TPL_H1_POLY_DIVISION_EXECUTION"
  },
  {
    "id": 4,
    "sourceQid": "P27-Q4",
    "sourceLocation": "P27 #04",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "questionType": "객관식",
    "layoutTag": "wide",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-01",
    "subUnitKey": "H22-C-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H22-C-01-POLYNOMIAL_BASIC",
    "category": "다항식의 연산",
    "tags": [
      "도형과나눗셈",
      "피타고라스정리"
    ],
    "content": "넓이가 $6$이고 빗변의 길이가 $5$인 직각삼각형에서 빗변이 아닌 한 변의 길이를 $x$라 할 때, $x^3-4x^2-9x+20$의 값은?",
    "choices": [
      "$-18$",
      "$-16$",
      "$-14$",
      "$-12$",
      "$-10$"
    ],
    "answer": "②",
    "solution": "빗변이 아닌 다른 한 변의 길이를 $y$라 하면 $\\frac{1}{2}xy=6$에서 $xy=12$이고, 피타고라스 정리에 의해 $x^2+y^2=25$이다.\n$(x+y)^2=x^2+y^2+2xy=25+24=49$이고 $x>0, y>0$이므로 $x+y=7$이다.\n따라서 $x$와 $y$는 $t^2-7t+12=0$의 두 근이므로 $x^2-7x+12=0$이 성립한다.\n이제 $x^3-4x^2-9x+20$을 $x^2-7x+12$로 나누면\n$x^3-4x^2-9x+20=(x^2-7x+12)(x+3)-16$이므로 구하는 값은 $-16$이다.",
    "questionPlan": {
      "reason": "직각삼각형 넓이·빗변 조건 수식 완결 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "x^2-7x+12=0으로 삼차식을 나누어 -16을 구하는 풀이",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직각삼각형의 넓이·피타고라스 정리와 곱셈 공식 변형, 다항식 나눗셈을 결합한 고난도 문항이다.",
    "primaryMethod": "넓이와 빗변 길이로 x+y=7, xy=12를 구해 x^2-7x+12=0을 세운 뒤 삼차식을 나누어 나머지를 구한다.",
    "decisiveStep": "x^2+y^2=25와 xy=12에서 x+y=7을 얻어 이차식 x^2-7x+12=0을 만드는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-139",
    "problemTypeKey": "PT_H1_POLY_DIVISION",
    "templateKey": "TPL_H1_POLY_DIVISION_EXECUTION"
  },
  {
    "id": 5,
    "sourceQid": "P28-Q5",
    "sourceLocation": "P28 #05",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "questionType": "객관식",
    "layoutTag": "wide",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-01",
    "subUnitKey": "H22-C-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H22-C-01-POLYNOMIAL_BASIC",
    "category": "다항식의 연산",
    "tags": [
      "실생활활용",
      "비례식계산"
    ],
    "content": "분자 사이에 인력이나 반발력이 작용하지 않고 분자의 크기를 무시할 수 있는 가상의 기체를 이상 기체라 한다. 강철 용기에 들어 있는 이상 기체의 부피를 $V(\\mathrm{L})$, 몰수를 $n(\\mathrm{mol})$, 절대 온도를 $T(\\mathrm{K})$, 압력을 $P(\\mathrm{atm})$이라 할 때, 다음과 같은 관계식이 성립한다.<br>$$V=R\\left(\\frac{nT}{P}\\right) \\text{ (단, } R\\text{는 기체 상수이다.)}$$<br>강철 용기 $A$와 강철 용기 $B$에 부피가 각각 $V_A, V_B$인 이상 기체가 들어 있다. 강철 용기 $A$에 담긴 이상 기체의 몰수는 강철 용기 $B$에 담긴 이상 기체의 몰수의 $\\frac{2}{3}$배이고, 강철 용기 $A$에 담긴 이상 기체의 압력은 강철 용기 $B$에 담긴 이상 기체의 압력의 $\\frac{4}{5}$배이다. 강철 용기 $A$와 강철 용기 $B$에 담긴 이상 기체의 절대 온도가 같을 때, $\\frac{V_A}{V_B}$의 값은?",
    "choices": [
      "$\\frac{1}{2}$",
      "$\\frac{2}{3}$",
      "$\\frac{5}{6}$",
      "$\\frac{7}{6}$",
      "$\\frac{4}{3}$"
    ],
    "answer": "③",
    "solution": "두 용기 $A, B$에 담긴 이상 기체의 몰수, 압력, 절대 온도를 각각 $n_A, P_A, T_A$와 $n_B, P_B, T_B$라 하면\n$n_A=\\frac{2}{3}n_B$, $P_A=\\frac{4}{5}P_B$, $T_A=T_B$이다.\n주어진 관계식에 대입하면\n$V_A=R\\left(\\frac{n_A T_A}{P_A}\\right)=R\\left(\\frac{\\frac{2}{3}n_B \\cdot T_B}{\\frac{4}{5}P_B}\\right)=\\frac{5}{6}R\\left(\\frac{n_B T_B}{P_B}\\right)=\\frac{5}{6}V_B$이다.\n따라서 $\\frac{V_A}{V_B}=\\frac{5}{6}$이다.",
    "questionPlan": {
      "reason": "이상 기체 관계식 비율 계산 수식 완결 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "관계식에 비율을 대입해 5/6을 구하는 풀이",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "과학 문장제 관계식에 비율 조건을 대입하여 두 양의 비를 구하는 학력평가형 문항이다.",
    "primaryMethod": "두 기체의 몰수와 압력 비율 조건을 관계식에 대입해 V_A와 V_B의 비를 계산한다.",
    "decisiveStep": "n_A=2/3 n_B, P_A=4/5 P_B, T_A=T_B를 V_A 식에 대입하여 상수 R과 B의 변수들을 소거하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-135",
    "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
    "templateKey": "TPL_H1_POLY_OPERATION_DIRECT"
  },
  {
    "id": 6,
    "sourceQid": "P28-Q6",
    "sourceLocation": "P28 #06",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "questionType": "객관식",
    "layoutTag": "wide",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-01",
    "subUnitKey": "H22-C-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H22-C-01-POLYNOMIAL_BASIC",
    "category": "다항식의 연산",
    "tags": [
      "실생활활용",
      "거듭제곱비례식"
    ],
    "content": "질량이 $M$인 행성 둘레를 도는 인공위성의 공전 주기를 $P$, 공전 궤도 반경을 $R$이라 할 때, 관계식<br>$$M=k\\left(\\frac{R^3}{GP^2}\\right) \\text{ (단, } G, k\\text{는 상수이다.)}$$<br>이 성립한다. 두 인공위성 $\\mathrm{A}, \\mathrm{B}$가 각각 해왕성과 지구의 둘레를 돌 때, 인공위성 $\\mathrm{A}$의 공전 주기는 인공위성 $\\mathrm{B}$의 공전 주기의 $3$배이고, 인공위성 $\\mathrm{A}$의 공전 궤도 반경이 인공위성 $\\mathrm{B}$의 공전 궤도 반경의 $6$배이다. 해왕성의 질량은 지구의 질량의 몇 배인가?",
    "choices": [
      "$12$배",
      "$16$배",
      "$20$배",
      "$24$배",
      "$28$배"
    ],
    "answer": "④",
    "solution": "인공위성 $\\mathrm{A}, \\mathrm{B}$의 공전 주기와 궤도 반경을 각각 $P_A, R_A$와 $P_B, R_B$라 하고 해왕성과 지구의 질량을 각각 $M_A, M_B$라 하면\n$P_A=3P_B$, $R_A=6R_B$이다.\n관계식에 대입하면\n$M_A=k\\left(\\frac{(6R_B)^3}{G(3P_B)^2}\\right)=\\frac{216}{9}k\\left(\\frac{R_B^3}{GP_B^2}\\right)=24M_B$이다.\n따라서 해왕성의 질량은 지구의 질량의 $24$배이다.",
    "questionPlan": {
      "reason": "인공위성 궤도 관계식 비율 수식 완결 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "6^3/3^2=24를 계산하는 풀이",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "거듭제곱이 포함된 물리 관계식에 배수 조건을 대입해 비율을 구하는 문항이다.",
    "primaryMethod": "공전 주기 3배와 궤도 반경 6배 조건을 M=k(R^3/GP^2)에 대입해 질량 비를 계산한다.",
    "decisiveStep": "R_A^3/P_A^2에 6^3/3^2=216/9=24를 적용해 상수를 소거하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-136",
    "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
    "templateKey": "TPL_H1_FORMULA_SYMMETRIC"
  }
];
