window.examTitle = "23_팔마고_1학기_중간_고2_수학I_유사2";

window.examDisplayTitle = "23_팔마고_1학기_중간_고2_수학I_유사2";

window.examMeta = {
  "stem": "23_팔마고_1학기_중간_고2_수학I_유사2",
  "sourceArchiveFile": "original/high/h2/1mid/23_팔마고_1학기_중간_고2_수학I.js",
  "examFolder": "1mid",
  "grade": "고2",
  "subject": "수학I",
  "curriculum": "2015",
  "questionCount": 22,
  "totalScore": 100,
  "generatedAt": "2026-11-25",
  "round": 2
};

window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-01",
    "subUnitKey": "H15-M1-01-EXPONENT",
    "conceptClusterKey": "H15-M1-01-EXP-CALC",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-01-EXP-CALC"
    ],
    "content": "$25^{-1} \\div \\left(\\frac{1}{5} \\times \\sqrt[3]{25}\\right)^3$의 값은?",
    "choices": [
      "$\\frac{1}{125}$",
      "$\\frac{1}{25}$",
      "$\\frac{1}{5}$",
      "$1$",
      "$5$"
    ],
    "answer": "③",
    "solution": "지수법칙을 적용하여 차례로 계산하면 $$\\begin{aligned} 25^{-1} \\div \\left(\\frac{1}{5} \\times \\sqrt[3]{25}\\right)^3 &= \\frac{1}{25} \\div \\left\\{\\left(\\frac{1}{5}\\right)^3 \\times (\\sqrt[3]{25})^3\\right\\} \\\\ &= \\frac{1}{25} \\div \\left(\\frac{1}{125} \\times 25\\right) \\\\ &= \\frac{1}{25} \\div \\frac{1}{5} \\\\ &= \\frac{1}{25} \\times 5 = \\frac{1}{5} \\end{aligned}$$ 이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도형이나 그래프 없이 수식 전개로 해결되는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식 변형 및 대수적 계산으로 완결되는 해설이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수법칙을 괄호 안에 분배해 나눗셈을 수행하면 바로 답이 나오는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "괄호 전체의 세제곱을 분배해 (1/5)^3 * 25 = 1/5을 구한 뒤 25^(-1)=1/25에서 나눈다.",
    "decisiveStep": "(1/5 * sqrt[3](25))^3 = 1/5이므로 (1/25) ÷ (1/5) = 1/5을 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수법칙",
      "l4": "지수식 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-005 (FAMILY_ACTIVE): 음의 지수와 세제곱근의 거듭제곱 나눗셈을 계산하는 기초 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "거듭제곱",
        "거듭제곱근"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "지수법칙"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-01",
    "subUnitKey": "H15-M1-01-EXPONENT",
    "conceptClusterKey": "H15-M1-01-EXP-RATIO",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-01-EXP-RATIO"
    ],
    "content": "실수 $a$에 대하여 $25^a = 9$일 때, $\\frac{5^a - 5^{-a}}{5^a + 5^{-a}}$의 값을 $\\frac{q}{p}$라 하자. $p + q$의 값은? (단, $p$와 $q$는 서로소인 자연수이다.)",
    "choices": [
      "$5$",
      "$7$",
      "$9$",
      "$11$",
      "$13$"
    ],
    "answer": "③",
    "solution": "분모와 분자에 각각 $5^a$을 곱하면 $$\\frac{5^a - 5^{-a}}{5^a + 5^{-a}} = \\frac{5^{2a} - 1}{5^{2a} + 1} = \\frac{25^a - 1}{25^a + 1}$$ 이다. $25^a = 9$를 대입하면 $$\\frac{9 - 1}{9 + 1} = \\frac{8}{10} = \\frac{4}{5}$$ 이므로 $p = 5$, $q = 4$ (서로소)이다. 따라서 $p + q = 5 + 4 = 9$이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도형이나 그래프 없이 수식 전개로 해결되는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식 변형 및 대수적 계산으로 완결되는 해설이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분자·분모에 5^a을 곱해 25^a 꼴로 정리한 뒤 기약분수로 약분하는 기본 문항이다.",
    "level": "중",
    "primaryMethod": "분모·분자에 5^a을 곱해 25^a = 9를 대입하고 기약분수 4/5로 약분해 p+q를 구한다.",
    "decisiveStep": "(25^a - 1)/(25^a + 1) = 8/10 = 4/5로 기약분수를 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수법칙",
      "l4": "조건식"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-006 (FAMILY_ACTIVE): 역수 지수 분수식에 5^a을 곱해 조건식 값을 대입하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "거듭제곱",
        "등식"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "지수법칙"
      ],
      "condition": [
        "서로소",
        "실수"
      ]
    },
    "hold": ""
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "conceptClusterKey": "H15-M1-05-RADIAN-ARC",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_DEFINITION",
      "H15-M1-05-RADIAN-ARC"
    ],
    "content": "반지름의 길이가 $8$이고 호의 길이가 $10\\pi$인 부채꼴의 중심각의 크기는?",
    "choices": [
      "$\\frac{3}{2}\\pi$",
      "$\\frac{5}{4}\\pi$",
      "$\\pi$",
      "$\\frac{3}{4}\\pi$",
      "$\\frac{1}{2}\\pi$"
    ],
    "answer": "②",
    "solution": "호의 길이 공식 $l = r\\theta$에 $r = 8$, $l = 10\\pi$를 대입하면 $$10\\pi = 8\\theta \\implies \\theta = \\frac{10\\pi}{8} = \\frac{5}{4}\\pi$$ 이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "부채꼴의 반지름과 호의 길이로 중심각을 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "SECTOR",
      "elements": [
        "반지름 r=8",
        "호의 길이 l=10π",
        "중심각 θ=5π/4 표기"
      ],
      "reason": "호의 길이 공식 l=rθ의 기하학적 대응을 확인한다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "호의 길이 공식에 주어진 두 수치를 바로 대입하면 풀리는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "부채꼴의 호의 길이 공식 l = r*theta에 r=8, l=10pi를 대입해 중심각 theta를 구한다.",
    "decisiveStep": "theta = 10pi / 8 = 5pi / 4를 계산하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "일반각과 호도법",
      "l4": "호도법"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-030 (DIRECT_ACTIVE): 호도법에서 호의 길이 공식으로 중심각을 구하는 기초 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "부채꼴",
        "반지름",
        "호"
      ],
      "goal": [
        "각"
      ],
      "method": [
        "호도법"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-02",
    "subUnitKey": "H15-M1-02-LOGARITHM",
    "conceptClusterKey": "H15-M1-02-COMMON-LOG-INT",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-COMMON-LOG-INT"
    ],
    "content": "$\\frac{1}{5}\\log 2^n + \\frac{1}{10}\\log 25^n$이 정수가 되도록 하는 $70$ 이하의 자연수 $n$의 개수는?",
    "choices": [
      "$10$",
      "$11$",
      "$12$",
      "$13$",
      "$14$"
    ],
    "answer": "⑤",
    "solution": "로그의 성질을 이용하여 주어진 식을 간단히 하면 $$\\begin{aligned} \\frac{1}{5}\\log 2^n + \\frac{1}{10}\\log 25^n &= \\frac{n}{5}\\log 2 + \\frac{2n}{10}\\log 5 \\\\ &= \\frac{n}{5}(\\log 2 + \\log 5) \\\\ &= \\frac{n}{5}\\log 10 = \\frac{n}{5} \\end{aligned}$$ 이다. $\\frac{n}{5}$이 정수가 되려면 $n$은 $5$의 배수여야 한다. $70$ 이하의 자연수 중 $5$의 배수는 $5, 10, 15, \\dots, 70$으로 $\\frac{70}{5} = 14$개이다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도형이나 그래프 없이 수식 전개로 해결되는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식 변형 및 대수적 계산으로 완결되는 해설이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "25=5^2으로 지수를 내려 log 2 + log 5 = 1로 묶어내면 바로 배수 개수가 구해진다.",
    "level": "하",
    "primaryMethod": "log 2 + log 5 = 1을 이용해 식을 n/5로 정리하고 70 이하의 5의 배수 개수를 센다.",
    "decisiveStep": "(n/5)(log 2 + log 5) = n/5임을 도출해 70 이하 5의 배수 14개를 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "곱·몫·거듭제곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-009 (DIRECT_ACTIVE): 상용로그의 합 성질 log 2 + log 5 = 1을 이용해 배수 개수를 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "상용로그",
        "자연수"
      ],
      "goal": [
        "개수"
      ],
      "method": [
        "로그",
        "배수"
      ],
      "condition": [
        "정수"
      ]
    },
    "hold": ""
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-02",
    "subUnitKey": "H15-M1-02-LOGARITHM",
    "conceptClusterKey": "H15-M1-02-COMMON-LOG-WORD",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-COMMON-LOG-WORD"
    ],
    "content": "외부 자극의 세기를 $I$, 감각의 세기를 $S$라고 하면 $$S = k\\log I \\quad (k\\text{는 상수})$$ 인 관계가 성립한다고 한다. 어느 자극의 세기가 $320$일 때 감각의 세기가 $1.5$라고 하면, 이 자극의 세기가 $32$일 때 감각의 세기는 얼마인가? (단, $\\log 3.2 = 0.5$로 계산한다.)",
    "choices": [
      "$0.75$",
      "$0.8$",
      "$0.85$",
      "$0.9$",
      "$0.95$"
    ],
    "answer": "④",
    "solution": "$I = 320$일 때 $S = 1.5$이므로 $$1.5 = k\\log 320 = k(\\log 3.2 + 2) = k(0.5 + 2) = 2.5k \\implies k = \\frac{1.5}{2.5} = 0.6$$ 이다. 따라서 $I = 32$일 때 감각의 세기 $S$는 $$S = 0.6\\log 32 = 0.6(\\log 3.2 + 1) = 0.6(0.5 + 1) = 0.6 \\times 1.5 = 0.9$$ 이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도형이나 그래프 없이 수식 전개로 해결되는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식 변형 및 대수적 계산으로 완결되는 해설이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상용로그 값을 이용해 상수 k를 결정하고 다른 입력값의 결과를 구하는 표준 문장제이다.",
    "level": "하",
    "primaryMethod": "S = k log I에 I=320, S=1.5를 대입해 k=0.6을 구한 뒤 I=32일 때의 S를 계산한다.",
    "decisiveStep": "log 320 = 2.5에서 k = 0.6을 구하고 S = 0.6 * 1.5 = 0.9를 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "상용로그",
      "l4": "상용로그표·자릿수"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-011 (RPM_ONLY): 상용로그 실생활 관계식에서 상수 k를 구해 함숫값을 계산하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "상용로그",
        "등식"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "로그"
      ],
      "condition": []
    },
    "hold": "RPM_ONLY (H2-M1-RPM-011: NO_ACTIVE_MAPPING)"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "conceptClusterKey": "H15-M1-05-SPECIAL-ANGLE",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_RELATION",
      "H15-M1-05-SPECIAL-ANGLE"
    ],
    "content": "$\\sin\\left(-\\frac{\\pi}{3}\\right) + \\cos\\frac{11}{6}\\pi + \\tan\\frac{7}{4}\\pi$의 값은?",
    "choices": [
      "$-2$",
      "$-\\frac{3}{2}$",
      "$-1$",
      "$0$",
      "$1$"
    ],
    "answer": "③",
    "solution": "일반각과 삼각함수의 성질에 의해 $$\\begin{aligned} \\sin\\left(-\\frac{\\pi}{3}\\right) &= -\\sin\\frac{\\pi}{3} = -\\frac{\\sqrt{3}}{2} \\\\ \\cos\\frac{11}{6}\\pi &= \\cos\\left(2\\pi - \\frac{\\pi}{6}\\right) = \\cos\\frac{\\pi}{6} = \\frac{\\sqrt{3}}{2} \\\\ \\tan\\frac{7}{4}\\pi &= \\tan\\left(2\\pi - \\frac{\\pi}{4}\\right) = -\\tan\\frac{\\pi}{4} = -1 \\end{aligned}$$ 이다. 따라서 구하는 값은 $$-\\frac{\\sqrt{3}}{2} + \\frac{\\sqrt{3}}{2} + (-1) = -1$$ 이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도형이나 그래프 없이 수식 전개로 해결되는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식 변형 및 대수적 계산으로 완결되는 해설이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "호도법 특수각의 삼각함수 값과 부호를 각각 구해 더하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "음각·주기 성질로 세 특수각의 삼각함수 값을 각각 구해 합산한다.",
    "decisiveStep": "-sqrt(3)/2 + sqrt(3)/2 - 1 = -1을 계산하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 성질",
      "l4": "주기·대칭"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-033 (RPM_ONLY): 특수각의 삼각함수 값을 구해 더하는 기초 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각함수",
        "각"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "삼각함수의성질",
        "일반각"
      ],
      "condition": []
    },
    "hold": "RPM_ONLY (H2-M1-RPM-033: NO_ACTIVE_MAPPING)"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": "H15-M1-03-EXPONENTIAL_FUNCTION_GRAPH",
    "conceptClusterKey": "H15-M1-03-EXP-MAXMIN",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXP-MAXMIN"
    ],
    "content": "$a > 0$, $a \\neq 1$인 상수 $a$에 대하여 정의역이 $\\{x \\mid 1 \\le x \\le 2\\}$인 함수 $y = a^x + 3$의 최댓값이 $\\frac{16}{5}$일 때, 최솟값은?",
    "choices": [
      "$\\frac{61}{25}$",
      "$\\frac{66}{25}$",
      "$\\frac{71}{25}$",
      "$3$",
      "$\\frac{76}{25}$"
    ],
    "answer": "⑤",
    "solution": "만약 $a > 1$이면 $x = 2$일 때 최댓값 $a^2 + 3 = \\frac{16}{5}$에서 $a^2 = \\frac{1}{5} < 1$이 되어 모순이다. 따라서 $0 < a < 1$이고, 함수 $y = a^x + 3$은 감소함수이므로 $x = 1$일 때 최댓값, $x = 2$일 때 최솟값을 갖는다. $$a^1 + 3 = \\frac{16}{5} \\implies a = \\frac{1}{5}$$ 그러므로 구하는 최솟값은 $x = 2$일 때 $$\\left(\\frac{1}{5}\\right)^2 + 3 = \\frac{1}{25} + 3 = \\frac{76}{25}$$ 이다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도형이나 그래프 없이 수식 전개로 해결되는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식 변형 및 대수적 계산으로 완결되는 해설이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "a>1인 경우 모순이 발생함을 판별해 0<a<1로 확정하는 과정이 포함된 표준 문항이다.",
    "level": "중",
    "primaryMethod": "a>1 경우의 모순을 확인해 0<a<1을 확정하고 a+3=16/5에서 a=1/5을 구해 x=2에서의 최솟값을 구한다.",
    "decisiveStep": "0<a<1이므로 x=1에서 최댓값, x=2에서 최솟값 76/25가 됨을 결정하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 활용",
      "l4": "최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-019 (FAMILY_BINDING_GAP): 미지 밑의 범위를 최댓값 조건으로 판정해 최솟값을 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "지수함수",
        "범위",
        "최댓값"
      ],
      "goal": [
        "최솟값"
      ],
      "method": [
        "증가감소",
        "분류"
      ],
      "condition": [
        "양수"
      ]
    },
    "hold": "FAMILY_BINDING_GAP (H2-M1-RPM-019)"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
    "conceptClusterKey": "H15-M1-03-INV-EXP-EQ",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
      "H15-M1-03-INV-EXP-EQ"
    ],
    "content": "$y = \\log_2(x + 2)$의 역함수를 $g(x)$라 할 때, 방정식 $g(2x) + g(x + 3) - 101 = 0$의 실수해를 $\\beta$라 하자. $g(\\beta)$의 값은?",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "③",
    "solution": "$y = \\log_2(x + 2)$에서 $x + 2 = 2^y \\implies x = 2^y - 2$이므로 역함수는 $$g(x) = 2^x - 2$$ 이다. 주어진 방정식에 대입하면 $$\\begin{aligned} (2^{2x} - 2) + (2^{x+3} - 2) - 101 &= 0 \\\\ (2^x)^2 + 8 \\cdot 2^x - 105 &= 0 \\\\ (2^x + 15)(2^x - 7) &= 0 \\end{aligned}$$ 이다. $2^x > 0$이므로 실수해 $\\beta$에 대하여 $2^\\beta = 7$이다. 따라서 구하는 값은 $$g(\\beta) = 2^\\beta - 2 = 7 - 2 = 5$$ 이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도형이나 그래프 없이 수식 전개로 해결되는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식 변형 및 대수적 계산으로 완결되는 해설이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "역함수를 직접 구한 뒤 지수방정식으로 전환해 2^beta 값을 대입해야 하는 문항이다.",
    "level": "중",
    "primaryMethod": "역함수 g(x)=2^x-2를 구한 뒤 대입해 2^x에 대한 이차방정식 (2^x+15)(2^x-7)=0으로 2^beta=7을 구한다.",
    "decisiveStep": "2^beta = 7로부터 g(beta) = 7 - 2 = 5를 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수방정식",
      "l4": "치환"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-016 (DIRECT_ACTIVE): 로그함수의 역함수를 구해 지수방정식을 치환으로 푸는 문항"
    },
    "crossConceptKeys": [
      "H15-M1-04"
    ],
    "conditionKeys": [],
    "integrationPattern": "CONCEPT_BLEND",
    "item4slot": {
      "given": [
        "로그함수",
        "역함수",
        "방정식"
      ],
      "goal": [
        "함숫값"
      ],
      "method": [
        "역함수",
        "치환",
        "지수방정식"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONDITION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
    "conceptClusterKey": "H15-M1-04-LOGFUNC-PROP",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGFUNC-PROP"
    ],
    "content": "다음 중 로그함수 $y = -\\log_5(6 - x) + 2$에 대한 설명으로 옳지 않은 것은?",
    "choices": [
      "정의역은 $\\{x \\mid x < 6\\}$이다.",
      "그래프는 점 $(5, 2)$를 지난다.",
      "그래프의 점근선의 방정식은 $x = 6$이다.",
      "그래프는 $y = \\log_5 x$의 그래프를 평행이동하면 겹쳐진다.",
      "$x$의 값이 증가하면 $y$의 값도 증가한다."
    ],
    "answer": "④",
    "solution": "함수 $y = -\\log_5(6 - x) + 2 = -\\log_5{-(x - 6)} + 2$의 성질을 확인한다. ① 진수 조건 $6 - x > 0$이므로 정의역은 $\\{x \\mid x < 6\\}$이다. (참) ② $x = 5$를 대입하면 $y = -\\log_5 1 + 2 = 2$이므로 점 $(5, 2)$를 지난다. (참) ③ 진수가 $0$이 되는 $x = 6$이 점근선의 방정식이다. (참) ④ $y = \\log_5 x$의 그래프를 원점에 대하여 대칭이동($y = -\\log_5(-x)$)한 후 평행이동해야 겹쳐지므로, 평행이동만으로는 겹쳐지지 않는다. (거짓) ⑤ $x$의 값이 증가하면 $6 - x$가 감소하고 $\\log_5(6 - x)$가 감소하므로 $-\\log_5(6 - x) + 2$의 값은 증가한다. (참) 따라서 옳지 않은 것은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도형이나 그래프 없이 수식 전개로 해결되는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식 변형 및 대수적 계산으로 완결되는 해설이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "진수 내 음수 부호와 로그 앞 음수 부호가 평행이동 여부와 증감 방향에 미치는 영향을 판별해야 한다.",
    "level": "중",
    "primaryMethod": "y = -log_5(-(x-6))+2의 정의역, 정점, 점근선, 대칭·평행이동, 증감을 선지별로 판별한다.",
    "decisiveStep": "부호가 두 번 반전(-x와 -log)되어 원점 대칭이동이 필요함을 가려내는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 그래프",
      "l4": "평행이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-022 (DIRECT_BINDING_GAP): 대칭이동이 포함된 로그함수의 그래프 성질을 판별하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "로그함수"
      ],
      "goal": [
        "판정"
      ],
      "method": [
        "평행이동",
        "점근선",
        "증가감소"
      ],
      "condition": []
    },
    "hold": "DIRECT_BINDING_GAP (H2-M1-RPM-022)"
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
    "variationType": "CONDITION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "conceptClusterKey": "H15-M1-05-COTERMINAL-SYM",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_DEFINITION",
      "H15-M1-05-COTERMINAL-SYM"
    ],
    "content": "양수 $\\theta$가 다음 조건을 만족시킨다.\n\n\n(가) $\\sin\\theta\\cos\\theta > 0$, $\\cos\\theta\\tan\\theta < 0$ (나) 좌표평면에서 각 $\\theta$를 나타내는 동경과 $5\\theta$를 나타내는 동경이 서로 $y$축에 대하여 대칭이다.\n\n\n$\\theta$의 최솟값을 $\\alpha$라 할 때, $\\sin\\alpha \\times \\cos\\alpha$의 값은? (단, 좌표평면에서 시초선은 원점에서 $x$축의 양의 방향으로 정한다.)",
    "choices": [
      "$-\\frac{\\sqrt{3}}{4}$",
      "$-\\frac{1}{4}$",
      "$\\frac{1}{4}$",
      "$\\frac{\\sqrt{3}}{4}$",
      "$\\frac{\\sqrt{3}}{2}$"
    ],
    "answer": "④",
    "solution": "조건 (가)에서 $\\sin\\theta\\cos\\theta > 0$이므로 $\\theta$는 제$1$사분면 또는 제$3$사분면의 각이다. 또 $\\cos\\theta\\tan\\theta = \\sin\\theta < 0$이므로 $\\theta$는 제$3$사분면의 각이다. 조건 (나)에서 두 동경 $\\theta$와 $5\\theta$가 $y$축에 대하여 대칭이므로 $$\\theta + 5\\theta = (2n + 1)\\pi \\quad (n\\text{은 정수}) \\implies 6\\theta = (2n + 1)\\pi \\implies \\theta = \\frac{2n + 1}{6}\\pi$$ 이다. $\\theta > 0$인 제$3$사분면의 각 중 최솟값 $\\alpha$를 찾으면 $\\pi < \\frac{2n + 1}{6}\\pi < \\frac{3}{2}\\pi$, 즉 $6 < 2n + 1 < 9$에서 홀수 $2n + 1 = 7$ ($n = 3$)일 때 $$\\alpha = \\frac{7}{6}\\pi$$ 이다. 따라서 $$\\sin\\alpha \\times \\cos\\alpha = \\sin\\frac{7}{6}\\pi \\times \\cos\\frac{7}{6}\\pi = \\left(-\\frac{1}{2}\\right) \\times \\left(-\\frac{\\sqrt{3}}{2}\\right) = \\frac{\\sqrt{3}}{4}$$ 이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각함수 부호와 두 동경의 y축 대칭 조건으로 각을 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "UNIT_CIRCLE",
      "elements": [
        "제3사분면 각 θ 동경",
        "y축 대칭 제4사분면 각 5θ 동경",
        "y축 대칭 표기"
      ],
      "reason": "제3사분면 동경 θ와 y축 대칭인 동경 5θ의 위치 관계를 확인한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각함수 부호로 사분면을 특정한 뒤 두 동경의 y축 대칭 일반각 방정식에서 최소 각을 구해야 한다.",
    "level": "중",
    "primaryMethod": "부호 조건으로 제3사분면을 결정하고 y축 대칭 조건 6theta=(2n+1)pi에서 최소 각 alpha=7pi/6을 찾는다.",
    "decisiveStep": "pi < (2n+1)pi/6 < 3pi/2에서 alpha = 7pi/6을 확정해 sin*cos = sqrt(3)/4를 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "일반각과 호도법",
      "l4": "일반각"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-029 (DIRECT_ACTIVE): 사분면 부호 판정과 두 동경의 y축 대칭 일반각 조건을 결합한 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각함수",
        "일반각"
      ],
      "goal": [
        "곱"
      ],
      "method": [
        "사분면",
        "일반각",
        "대칭성"
      ],
      "condition": [
        "양수",
        "최솟값"
      ]
    },
    "hold": ""
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-06",
    "subUnitKey": "H15-M1-06-TRIGONOMETRIC_GRAPH",
    "conceptClusterKey": "H15-M1-06-TAN-INTERSECT",
    "category": "삼각함수의 그래프",
    "tags": [
      "H15-M1-06",
      "H15-M1-06-TRIGONOMETRIC_GRAPH",
      "H15-M1-06-TAN-INTERSECT"
    ],
    "content": "$0 \\le x \\le 2$에서 함수 $y = \\tan\\pi x$의 그래프와 직선 $y = -\\frac{17}{4}x + n$이 서로 다른 세 점에서 만나도록 하는 자연수 $n$의 최댓값은?",
    "choices": [
      "$9$",
      "$8$",
      "$7$",
      "$6$",
      "$5$"
    ],
    "answer": "②",
    "solution": "$0 \\le x \\le 2$에서 함수 $y = \\tan\\pi x$의 주기는 $1$이고 점근선은 $x = \\frac{1}{2}, \\frac{3}{2}$이다. 직선 $y = -\\frac{17}{4}x + n$은 기울기가 음수이고, $n$이 자연수이므로 $y$절편 $n > 0$이다.\n\n\n* 구간 $\\left[0, \\frac{1}{2}\\right)$에서는 $n > 0$이므로 항상 $1$개의 교점이 존재한다.\n* 구간 $\\left(\\frac{1}{2}, \\frac{3}{2}\\right)$에서는 치역이 실수 전체이므로 항상 $1$개의 교점이 존재한다.\n* 구간 $\\left(\\frac{3}{2}, 2\\right]$에서 $\\tan\\pi x \\le 0$이고 $x = 2$일 때 $\\tan 2\\pi = 0$이므로, 직선이 이 구간에서 곡선과 만나려면 $x = 2$에서의 직선의 $y$좌표가 $0$ 이하이어야 한다. $$-\\frac{17}{4}(2) + n \\le 0 \\implies n \\le \\frac{17}{2} = 8.5$$ 따라서 조건을 만족시키는 자연수 $n$의 최댓값은 $8$이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "탄젠트 그래프와 직선의 교점 개수로 기울기·절편 조건을 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "TRIG_GRAPH",
      "elements": [
        "곡선 y=tan(πx) (0<=x<=2)",
        "점근선 x=1/2, x=3/2 점선",
        "직선 y=-(17/4)x+n 서로 다른 세 교점 배치"
      ],
      "reason": "구간 [0, 2]에서 탄젠트 곡선과 직선이 세 점에서 만나는 조건을 확인한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점근선으로 나뉜 세 구간별 교점 유무를 판단하고 x=2 경계 조건을 세워야 하는 문항이다.",
    "level": "중",
    "primaryMethod": "y=tan(pi x)의 점근선 x=1/2, 3/2 기준 세 구간 중 마지막 구간 (3/2, 2]에서 교점이 생길 조건 y(2)<=0을 세운다.",
    "decisiveStep": "x=2에서 -(17/4)*2 + n <= 0으로부터 n <= 8.5를 구해 최댓값 8을 얻는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "그래프 활용",
      "l4": "교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-041 (DIRECT_BINDING_GAP): 탄젠트 함수 그래프와 음의 기울기 직선의 교점 개수 조건을 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각함수",
        "직선",
        "범위"
      ],
      "goal": [
        "최댓값"
      ],
      "method": [
        "교점",
        "주기",
        "점근선"
      ],
      "condition": [
        "자연수"
      ]
    },
    "hold": "DIRECT_BINDING_GAP (H2-M1-RPM-041)"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-06",
    "subUnitKey": "H15-M1-06-TRIGONOMETRIC_GRAPH",
    "conceptClusterKey": "H15-M1-06-PERIOD-AMP",
    "category": "삼각함수의 그래프",
    "tags": [
      "H15-M1-06",
      "H15-M1-06-TRIGONOMETRIC_GRAPH",
      "H15-M1-06-PERIOD-AMP"
    ],
    "content": "함수 $y = a\\sin bx + c$의 최댓값이 $7$, 최솟값이 $-3$이고, 주기가 $\\frac{\\pi}{2}$일 때, 세 상수 $a, b, c$에 대하여 $a + b + c$의 값은? (단, $a > 0$, $b > 0$)",
    "choices": [
      "$10$",
      "$11$",
      "$12$",
      "$13$",
      "$14$"
    ],
    "answer": "②",
    "solution": "$a > 0$이므로 최댓값과 최솟값 조건에 의해 $$a + c = 7, \\qquad -a + c = -3$$ 이다. 두 식을 연립하면 $2c = 4 \\implies c = 2$, $a = 5$이다. 또 $b > 0$이고 주기가 $\\frac{\\pi}{2}$이므로 $$\\frac{2\\pi}{b} = \\frac{\\pi}{2} \\implies b = 4$$ 이다. 따라서 $a + b + c = 5 + 4 + 2 = 11$이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도형이나 그래프 없이 수식 전개로 해결되는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식 변형 및 대수적 계산으로 완결되는 해설이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "최대·최소 연립방정식과 주기 공식만으로 계수 a, b, c가 바로 구해지는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "최댓값 7, 최솟값 -3 연립으로 a=5, c=2를 구하고 주기 pi/2에서 b=4를 구한다.",
    "decisiveStep": "a=5, b=4, c=2를 구하여 합 11을 계산하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "그래프 변환",
      "l4": "주기·진폭"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-039 (DIRECT_BINDING_GAP): 사인함수의 최대·최소·주기 조건에서 미정계수 합을 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각함수",
        "최댓값",
        "최솟값",
        "주기"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "최댓값",
        "최솟값",
        "주기"
      ],
      "condition": [
        "양수"
      ]
    },
    "hold": "DIRECT_BINDING_GAP (H2-M1-RPM-039)"
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "H15-M1-04-LOG-INEQ",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
      "H15-M1-04-LOG-INEQ"
    ],
    "content": "이차함수 $f(x) = x^2 - 16$과 일차함수 $g(x) = 4x - 4$에 대하여 부등식 $$\\log_5 f\\left(\\frac{x}{3}\\right) \\le \\log_5 g\\left(\\frac{x}{3}\\right)$$ 을 만족시키는 정수 $x$의 개수는?",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "④",
    "solution": "$t = \\frac{x}{3}$이라 치환하자. 먼저 로그의 진수 조건에 의해 $$f(t) = t^2 - 16 > 0 \\implies t < -4 \\text{ 또는 } t > 4, \\qquad g(t) = 4t - 4 > 0 \\implies t > 1$$ 이므로 공통 진수 조건은 $t > 4$이다. 밑이 $5 > 1$이므로 주어진 부등식은 $f(t) \\le g(t)$와 같다. $$t^2 - 16 \\le 4t - 4 \\implies t^2 - 4t - 12 \\le 0 \\implies (t + 2)(t - 6) \\le 0 \\implies -2 \\le t \\le 6$$ 진수 조건 $t > 4$와 연립하면 $4 < t \\le 6$, 즉 $4 < \\frac{x}{3} \\le 6$이므로 $$12 < x \\le 18$$ 이다. 이를 만족시키는 정수 $x$는 $13, 14, 15, 16, 17, 18$의 $6$개이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도형이나 그래프 없이 수식 전개로 해결되는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식 변형 및 대수적 계산으로 완결되는 해설이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 진수의 양수 조건을 모두 구한 뒤 이차부등식 해와 교집합을 구해 x/3을 환원해야 한다.",
    "level": "중",
    "primaryMethod": "t=x/3 치환 후 진수 조건 f(t)>0, g(t)>0과 부등식 f(t)<=g(t)를 연립해 12 < x <= 18을 구한다.",
    "decisiveStep": "진수 조건 t > 4와 이차부등식 해 -2 <= t <= 6을 연립해 12 < x <= 18을 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그부등식",
      "l4": "정의역·밑 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-025 (DIRECT_ACTIVE): 이차함수와 일차함수를 진수로 갖는 로그부등식의 정수 해 개수를 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "로그부등식",
        "이차함수",
        "일차함수"
      ],
      "goal": [
        "개수"
      ],
      "method": [
        "치환",
        "진수조건",
        "로그부등식"
      ],
      "condition": [
        "정수"
      ]
    },
    "hold": ""
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-02",
    "subUnitKey": "H15-M1-02-LOGARITHM",
    "conceptClusterKey": "H15-M1-02-LOG-AMGM",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-LOG-AMGM"
    ],
    "content": "세 양수 $a, b, c$가 다음 조건을 만족시킨다.\n\n\n(가) $\\sqrt{a} = \\sqrt[3]{b} = \\sqrt[4]{c}$ (나) $\\log_5 \\frac{ab}{c} = 3$\n\n\n$1$보다 큰 실수 $m, n$이 $\\log_5 a \\times \\log_m b \\times \\log_n c = 2$를 만족시킬 때, $\\log_5(mn)$의 최솟값은?",
    "choices": [
      "$72$",
      "$36$",
      "$24\\sqrt{2}$",
      "$18\\sqrt{2}$",
      "$18$"
    ],
    "answer": "②",
    "solution": "조건 (가)에서 $\\sqrt{a} = \\sqrt[3]{b} = \\sqrt[4]{c} = 5^t$ ($t$는 실수)라 두면 $$a = 5^{2t}, \\qquad b = 5^{3t}, \\qquad c = 5^{4t}$$ 이다. 조건 (나)에 대입하면 $$\\log_5 \\frac{5^{2t} \\cdot 5^{3t}}{5^{4t}} = \\log_5 5^t = t = 3$$ 이므로 $a = 5^6$, $b = 5^9$, $c = 5^{12}$이다. 이제 주어진 등식에 밑의 변환 공식을 적용하면 $$\\log_5 a \\times \\frac{\\log_5 b}{\\log_5 m} \\times \\frac{\\log_5 c}{\\log_5 n} = 6 \\times \\frac{9}{\\log_5 m} \\times \\frac{12}{\\log_5 n} = 2$$ 이므로 $$(\\log_5 m)(\\log_5 n) = \\frac{6 \\times 9 \\times 12}{2} = 324$$ 이다. $m > 1$, $n > 1$이므로 $\\log_5 m > 0$, $\\log_5 n > 0$이고, 산술·기하 평균의 관계에 의해 $$\\log_5(mn) = \\log_5 m + \\log_5 n \\ge 2\\sqrt{(\\log_5 m)(\\log_5 n)} = 2\\sqrt{324} = 36$$ (등호는 $\\log_5 m = \\log_5 n = 18$, 즉 $m = n = 5^{18}$일 때 성립)이다. 따라서 $\\log_5(mn)$의 최솟값은 $36$이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도형이나 그래프 없이 수식 전개로 해결되는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식 변형 및 대수적 계산으로 완결되는 해설이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "매개변수 t로 a,b,c를 구하고 밑 변환을 통해 두 로그 곱을 고정한 뒤 산술·기하 평균으로 최솟값을 구해야 한다.",
    "level": "상",
    "primaryMethod": "a^(1/2)=b^(1/3)=c^(1/4)=5^t로 두고 (나)에서 t=3을 구한 뒤 밑 변환으로 (log_5 m)(log_5 n)=324에 산술·기하 평균을 적용한다.",
    "decisiveStep": "(log_5 m)(log_5 n) = 324로부터 log_5 m + log_5 n >= 2sqrt(324) = 36을 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "밑의 변환"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-010 (FAMILY_ACTIVE): 거듭제곱근 비례식과 로그 밑 변환, 산술·기하 평균을 결합한 심화 문항"
    },
    "crossConceptKeys": [
      "H15-M1-01"
    ],
    "conditionKeys": [],
    "integrationPattern": "CONCEPT_BLEND",
    "item4slot": {
      "given": [
        "거듭제곱근",
        "로그",
        "등식"
      ],
      "goal": [
        "최솟값"
      ],
      "method": [
        "밑변환",
        "산술기하평균"
      ],
      "condition": [
        "양수"
      ]
    },
    "hold": ""
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "H15-M1-04-LOG-MAXMIN",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
      "H15-M1-04-LOG-MAXMIN"
    ],
    "content": "정의역이 $\\{x \\mid 1 \\le x \\le 64\\}$인 함수 $y = (\\log_2 x)\\left(\\log_{\\frac{1}{2}} x\\right) + 4\\log_2 x + 7$의 최댓값을 $M$, 최솟값을 $m$이라 할 때, $M - m$의 값은?",
    "choices": [
      "$12$",
      "$14$",
      "$16$",
      "$18$",
      "$20$"
    ],
    "answer": "③",
    "solution": "$t = \\log_2 x$라 치환하면 $1 \\le x \\le 64$에서 $0 \\le t \\le 6$이다. $\\log_{\\frac{1}{2}} x = -\\log_2 x = -t$이므로 주어진 함수는 $$y = t(-t) + 4t + 7 = -t^2 + 4t + 7 = -(t - 2)^2 + 11$$ 이다. $0 \\le t \\le 6$에서\n\n\n* $t = 2$일 때 최댓값 $M = 11$,\n* $t = 6$일 때 최솟값 $m = -(6 - 2)^2 + 11 = -16 + 11 = -5$ 를 갖는다. 따라서 $M - m = 11 - (-5) = 16$이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도형이나 그래프 없이 수식 전개로 해결되는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식 변형 및 대수적 계산으로 완결되는 해설이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "log_(1/2) x = -log_2 x로 변환하고 치환 범위 [0, 6]에서 이차함수의 최대·최소를 구하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "t=log_2 x (0<=t<=6)로 치환해 이차함수 -(t-2)^2+11의 최댓값 11과 최솟값 -5의 차를 구한다.",
    "decisiveStep": "0<=t<=6 범위에서 t=2일 때 최대, t=6일 때 최소가 됨을 판별하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 활용",
      "l4": "최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-027 (FAMILY_ACTIVE): 로그함수를 t로 치환해 닫힌구간 이차함수의 최대·최소 차를 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "로그함수",
        "범위"
      ],
      "goal": [
        "차"
      ],
      "method": [
        "치환",
        "최댓값",
        "최솟값"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
    "conceptClusterKey": "H15-M1-03-EXP-ABS-GRAPH",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXP-ABS-GRAPH"
    ],
    "content": "함수 $y = \\log_{\\frac{1}{5}}(2x - t)$의 그래프와 직선 $x = 5$가 한 점에서 만나고, 함수 $y = |5^{-x} - t|$의 그래프와 직선 $y = 5$가 두 점에서 만나도록 하는 모든 정수 $t$의 값의 합은?",
    "choices": [
      "$30$",
      "$28$",
      "$27$",
      "$26$",
      "$24$"
    ],
    "answer": "①",
    "solution": "첫째, 함수 $y = \\log_{\\frac{1}{5}}(2x - t)$의 그래프와 직선 $x = 5$가 만나려면 $x = 5$가 정의역에 속해야 하므로 $$2(5) - t > 0 \\implies t < 10$$ 이다. 둘째, 함수 $y = |5^{-x} - t|$의 그래프를 생각한다. $5^{-x} > 0$이므로\n\n\n* $t \\le 0$이면 $5^{-x} - t > 0$이므로 $y = 5^{-x} - t$는 순감소하고 직선 $y = 5$와 많아야 한 점에서 만난다.\n* $t > 0$이면 $x \\to +\\infty$일 때 점근선이 $y = t$이고 $x = -\\log_5 t$에서 $y = 0$을 지나므로, 직선 $y = 5$와 서로 다른 두 점에서 만나려면 점근선 $t$가 $5$보다 커야 한다. 즉 $t > 5$이다. 두 조건을 연립하면 $5 < t < 10$이므로 정수 $t$는 $6, 7, 8, 9$이다. 따라서 그 합은 $6 + 7 + 8 + 9 = 30$이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수·로그함수의 정의역과 직선 교점 개수로 정수 t를 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "COORD_GRAPH",
      "elements": [
        "함수 y=|5^(-x)-t| 그래프 개형",
        "점근선 y=|t| 또는 y=t 점선",
        "수평선 y=5와 두 교점 조건"
      ],
      "reason": "절댓값 지수함수의 꺾인 개형과 y=5의 교점 2개 조건을 확인한다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값 지수함수 |5^(-x)-t|의 그래프 개형과 점근선 y=t의 위치에 따른 교점 개수 변화를 추론해야 한다.",
    "level": "상",
    "primaryMethod": "로그 정의역 조건 10-t>0에서 t<10을, 절댓값 지수함수의 점근선 조건에서 t>5를 각각 구해 정수를 합산한다.",
    "decisiveStep": "y=|5^(-x)-t|가 y=5와 두 점에서 만나는 조건이 점근선 t > 5임을 파악하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 활용",
      "l4": "그래프 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-020 (DIRECT_BINDING_GAP): 로그 정의역과 절댓값 지수함수 교점 조건을 연립해 정수 합을 구하는 문항"
    },
    "crossConceptKeys": [
      "H15-M1-04"
    ],
    "conditionKeys": [],
    "integrationPattern": "CONCEPT_BLEND",
    "item4slot": {
      "given": [
        "로그함수",
        "지수함수",
        "직선"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "진수조건",
        "교점",
        "점근선"
      ],
      "condition": [
        "정수"
      ]
    },
    "hold": "DIRECT_BINDING_GAP (H2-M1-RPM-020)"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
    "conceptClusterKey": "H15-M1-04-TRANS-RATIO",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
      "H15-M1-04-TRANS-RATIO"
    ],
    "content": "직선 $y = -\\frac{1}{2}x + 13$이 $y$축, $x$축과 만나는 점을 각각 $\\mathrm{A}$, $\\mathrm{B}$라 하고, 직선 $y = -\\frac{1}{2}x + 13$이 두 함수 $y = \\log_a(x - 1)$, $y = \\log_a(x - 3) - 1$의 그래프와 만나는 점을 각각 $\\mathrm{P}$, $\\mathrm{Q}$라 하자. $\\overline{\\mathrm{AP}} = 2\\overline{\\mathrm{QB}}$일 때, 상수 $a^5$의 값은? (단, $a > 1$)",
    "choices": [
      "$13$",
      "$15$",
      "$17$",
      "$19$",
      "$21$"
    ],
    "answer": "②",
    "solution": "함수 $y = \\log_a(x - 1)$의 그래프를 $x$축의 방향으로 $2$만큼, $y$축의 방향으로 $-1$만큼 평행이동하면 함수 $y = \\log_a(x - 3) - 1$의 그래프와 일치한다. 한편 직선 $y = -\\frac{1}{2}x + 13$의 기울기는 $-\\frac{1}{2} = \\frac{-1}{2}$로 이 평행이동의 방향과 같으므로, 점 $\\mathrm{P}$를 $x$축 방향으로 $2$, $y$축 방향으로 $-1$만큼 평행이동한 점이 $\\mathrm{Q}$이다. 즉 $x_Q - x_P = 2$이다. 직선 $y = -\\frac{1}{2}x + 13$의 $y$절편과 $x$절편은 각각 $\\mathrm{A}(0, 13)$, $\\mathrm{B}(26, 0)$이다. $\\overline{\\mathrm{AP}}=2\\overline{\\mathrm{QB}}$에서 $x_P=2|26-x_Q|=2|24-x_P|$이다. 따라서 $x_P=16$ 또는 $48$이다. $48$이면 직선의 $y$값은 음수이지만 $\\log_a(48-1)>0$이므로 불가능하다. 즉 $x_P=16$이다. 점 $\\mathrm{P}$의 $y$좌표는 $y_P = -\\frac{1}{2}(16) + 13 = 5$이므로 $\\mathrm{P}(16, 5)$가 곡선 $y = \\log_a(x - 1)$ 위의 점이다. $$\\log_a(16 - 1) = 5 \\implies a^5 = 15$$ 이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "평행이동된 두 로그곡선과 직선의 교점 간 거리를 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "COORD_GRAPH",
      "elements": [
        "곡선 y=log_a(x-1)",
        "곡선 y=log_a(x-3)-1",
        "직선 y=-x/2+13과 절편 A, B 및 교점 P, Q",
        "평행이동 벡터 (2, -1) 표시"
      ],
      "reason": "직선의 기울기 -1/2와 로그곡선의 평행이동 (2, -1) 방향이 일치함을 확인한다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동 벡터 (2,-1)과 직선 기울기 -1/2의 일치를 포착해 x좌표 비로 P의 좌표를 구해야 하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "두 로그함수의 평행이동 (2, -1)이 직선 기울기 -1/2와 같음을 이용해 x_Q - x_P = 2와 선분 비 AP = 2QB를 연립한다.",
    "decisiveStep": "x_P = 16, y_P = 5를 구하여 log_a 15 = 5에서 a^5 = 15를 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 활용",
      "l4": "그래프 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-028 (DIRECT_ACTIVE): 기울기와 평행이동 방향이 일치하는 직선 위의 선분 비로 로그 밑의 거듭제곱을 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "로그함수",
        "직선",
        "교점",
        "비율"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "평행이동",
        "교점"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 5,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-06",
    "subUnitKey": "H15-M1-06-TRIGONOMETRIC_GRAPH",
    "conceptClusterKey": "H15-M1-06-TRIG-QUAD-MAXMIN",
    "category": "삼각함수의 그래프",
    "tags": [
      "H15-M1-06",
      "H15-M1-06-TRIGONOMETRIC_GRAPH",
      "H15-M1-06-TRIG-QUAD-MAXMIN"
    ],
    "content": "[서답형 1(단답형 1)] 함수 $f(x) = \\cos^2\\left(x - \\frac{2}{3}\\pi\\right) - \\cos\\left(x - \\frac{\\pi}{6}\\right) + \\frac{15}{4}$의 최댓값을 $M$이라 할 때, $M$의 값을 구하시오.",
    "choices": [],
    "answer": "$5$",
    "solution": "$x - \\frac{2}{3}\\pi = \\left(x - \\frac{\\pi}{6}\\right) - \\frac{\\pi}{2}$이므로 $\\cos\\left(x - \\frac{2}{3}\\pi\\right) = \\sin\\left(x - \\frac{\\pi}{6}\\right)$이다. $t = \\cos\\left(x - \\frac{\\pi}{6}\\right)$ ($-1 \\le t \\le 1$)라 치환하면 $\\sin^2\\left(x - \\frac{\\pi}{6}\\right) = 1 - t^2$이므로 $$\\begin{aligned} f(x) &= (1 - t^2) - t + \\frac{15}{4} \\\\ &= -t^2 - t + \\frac{19}{4} \\\\ &= -\\left(t + \\frac{1}{2}\\right)^2 + 5 \\end{aligned}$$ 이다. $-1 \\le t \\le 1$에서 $t = -\\frac{1}{2}$일 때 최댓값 $M = 5$를 갖는다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도형이나 그래프 없이 수식 전개로 해결되는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식 변형 및 대수적 계산으로 완결되는 해설이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 각의 차 pi/2를 이용해 함수를 통일한 뒤 치환 이차함수의 최댓값을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "cos(x-2pi/3)=sin(x-pi/6)으로 각을 통일하고 t=cos(x-pi/6)으로 치환해 이차함수의 최댓값을 구한다.",
    "decisiveStep": "-(t + 1/2)^2 + 5의 꼭짓점 t=-1/2가 [-1, 1]에 속하므로 M=5가 됨을 확인하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "그래프 활용",
      "l4": "최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-042 (DIRECT_BINDING_GAP): 각 변환과 치환으로 삼각 이차함수의 최댓값을 구하는 단답형 문항"
    },
    "crossConceptKeys": [
      "H15-M1-05"
    ],
    "conditionKeys": [],
    "integrationPattern": "CONCEPT_BLEND",
    "item4slot": {
      "given": [
        "삼각함수"
      ],
      "goal": [
        "최댓값"
      ],
      "method": [
        "삼각함수의성질",
        "치환",
        "최댓값"
      ],
      "condition": []
    },
    "hold": "DIRECT_BINDING_GAP (H2-M1-RPM-042)"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 5,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
    "conceptClusterKey": "H15-M1-04-CIRCLE-LOG",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
      "H15-M1-04-CIRCLE-LOG"
    ],
    "content": "[서답형 2(단답형 2)] $1$보다 큰 두 양수 $a, b$ ($a > b$)에 대하여 점 $\\mathrm{A}(4, 0)$을 지나고 기울기가 $1$인 직선이 두 함수 $y = \\log_a x$, $y = \\log_b x$의 그래프와 제$1$사분면에서 만나는 점을 각각 $\\mathrm{P}$, $\\mathrm{Q}$라 하자. 점 $\\mathrm{P}$를 중심으로 하는 원을 $\\mathrm{C}$라 할 때, 원 $\\mathrm{C}$는 두 점 $\\mathrm{A}$, $\\mathrm{Q}$를 지난다. 이 원 $\\mathrm{C}$와 $x$축이 만나는 점 중 $\\mathrm{A}$가 아닌 점 $\\mathrm{R}$에 대하여 $\\overline{\\mathrm{AR}} = 2$ ($x_R > 4$)이다. $a^2 + b^2$의 값을 구하시오.",
    "choices": [],
    "answer": "$31$",
    "solution": "원 $\\mathrm{C}$의 중심이 $\\mathrm{P}$이고, 현 $\\mathrm{AR}$의 양 끝점 $\\mathrm{A}(4, 0)$, $\\mathrm{R}(6, 0)$이 $x$축 위에 있으므로 점 $\\mathrm{P}$의 $x$좌표는 $\\overline{\\mathrm{AR}}$의 중점의 $x$좌표인 $5$이다. 직선 $\\mathrm{AQ}$는 점 $\\mathrm{A}(4, 0)$을 지나고 기울기가 $1$이므로 방정식이 $y = x - 4$이다. 따라서 점 $\\mathrm{P}$의 좌표는 $(5, 5 - 4) = (5, 1)$이다. 원 $\\mathrm{C}$가 두 점 $\\mathrm{A}$, $\\mathrm{Q}$를 지나므로 $\\overline{\\mathrm{PA}} = \\overline{\\mathrm{PQ}}$이고, 세 점 $\\mathrm{A}, \\mathrm{P}, \\mathrm{Q}$는 한 직선 위에 있으므로 점 $\\mathrm{P}$는 선분 $\\mathrm{AQ}$의 중점이다. 그러므로 점 $\\mathrm{Q}$의 좌표는 $$(2 \\times 5 - 4, \\; 2 \\times 1 - 0) = (6, 2)$$ 이다. 점 $\\mathrm{P}(5, 1)$이 $y = \\log_a x$ 위의 점이므로 $\\log_a 5 = 1 \\implies a = 5$이고, 점 $\\mathrm{Q}(6, 2)$가 $y = \\log_b x$ 위의 점이므로 $\\log_b 6 = 2 \\implies b^2 = 6$이다. ($a > b > 1$ 만족) 따라서 $a^2 + b^2 = 25 + 6 = 31$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "기울기 1인 직선과 두 로그곡선의 교점 및 원의 성질을 푸는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "COORD_GRAPH",
      "elements": [
        "곡선 y=log_a(x), y=log_b(x)",
        "점 A(4,0) 지나고 기울기 1인 직선과 교점 P, Q",
        "P 중심 원과 x축 교점 A(4,0), R(6,0)",
        "중점 x좌표 5 수선 표기"
      ],
      "reason": "원 C의 현 AR의 수직이등분선 x=5 위에 중심 P가 놓임을 확인한다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원의 현 AR의 중점과 지름 AQ의 중점이 모두 P임을 기하적으로 파악해 좌표를 결정해야 한다.",
    "level": "상",
    "primaryMethod": "현 AR의 수직이등분선 성질로 P의 x좌표 5를 구해 P(5,1)과 중점 성질로 Q(6,2)를 구하여 a, b^2을 계산한다.",
    "decisiveStep": "P가 AR의 수직이등분선 위 (5,1)이고 동시에 AQ의 중점임을 이용해 Q(6,2)를 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 활용",
      "l4": "그래프 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-028 (DIRECT_ACTIVE): 원의 현의 성질과 로그함수의 교점을 결합해 밑의 제곱합을 구하는 단답형 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CONCEPT_BLEND",
    "item4slot": {
      "given": [
        "원",
        "로그함수",
        "직선",
        "교점"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "중점",
        "수직이등분선",
        "로그"
      ],
      "condition": [
        "사분면"
      ]
    },
    "hold": ""
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 6,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-02",
    "subUnitKey": "H15-M1-02-LOGARITHM",
    "conceptClusterKey": "H15-M1-02-LOG-DOMAIN",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-LOG-DOMAIN"
    ],
    "content": "[서답형 3(서술형 1)] 모든 실수 $x$에 대하여 $\\log_{|a-3|}(x^2 + 2ax + 7a)$가 정의되기 위한 모든 정수 $a$의 값의 합을 구하시오.",
    "choices": [],
    "answer": "$12$",
    "solution": "로그가 정의되기 위한 밑 조건과 진수 조건을 각각 구한다. (1) 밑 조건: $|a - 3| > 0$이고 $|a - 3| \\neq 1$이어야 하므로 $$a \\neq 3, \\quad a \\neq 2, \\quad a \\neq 4$$ 이다. (2) 진수 조건: 모든 실수 $x$에 대하여 $x^2 + 2ax + 7a > 0$이 성립해야 하므로 이차방정식 $x^2 + 2ax + 7a = 0$의 판별식 $D < 0$이어야 한다. $$\\frac{D}{4} = a^2 - 7a < 0 \\implies a(a - 7) < 0 \\implies 0 < a < 7$$ (1), (2)를 모두 만족시키는 정수 $a$는 $1, 5, 6$이므로 그 합은 $$1 + 5 + 6 = 12$$ 이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도형이나 그래프 없이 수식 전개로 해결되는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식 변형 및 대수적 계산으로 완결되는 해설이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑이 1이 아니고 양수인 조건과 모든 실수에 대한 이차부등식 판별식을 빠짐없이 연립해야 한다.",
    "level": "중",
    "primaryMethod": "밑 조건 |a-3|>0, |a-3|!=1과 모든 실수 x에 대한 진수 조건 판별식 D/4 = a^2-7a < 0을 연립한다.",
    "decisiveStep": "0 < a < 7에서 밑 조건으로 2, 3, 4를 제외해 정수 1, 5, 6의 합 12를 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 뜻",
      "l4": "밑과 진수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-008 (DIRECT_ACTIVE): 절댓값 밑 조건과 이차식 진수의 절대부등식 조건을 연립하는 서술형 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "로그",
        "이차식"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "로그",
        "진수조건",
        "판별식"
      ],
      "condition": [
        "정수",
        "실수"
      ]
    },
    "hold": ""
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 7,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "conceptClusterKey": "H15-M1-05-TRIG-SUM-SQ",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_RELATION",
      "H15-M1-05-TRIG-SUM-SQ"
    ],
    "content": "[서답형 4(서술형 2)] 크기가 $\\frac{\\pi}{2}$인 각을 $14$등분한 한 각의 크기를 $\\theta$라 하자. $$\\sin^2\\theta + \\sin^2 2\\theta + \\sin^2 3\\theta + \\cdots + \\sin^2 14\\theta$$ 의 값을 $k$라 할 때, $2k$의 값을 구하시오.",
    "choices": [],
    "answer": "$15$",
    "solution": "$14\\theta = \\frac{\\pi}{2}$이므로 $1 \\le m \\le 6$인 자연수 $m$에 대하여 $(14 - m)\\theta = \\frac{\\pi}{2} - m\\theta$이고 $$\\sin(14 - m)\\theta = \\sin\\left(\\frac{\\pi}{2} - m\\theta\\right) = \\cos m\\theta$$ 이다. 따라서 $\\sin^2 m\\theta + \\sin^2(14 - m)\\theta = \\sin^2 m\\theta + \\cos^2 m\\theta = 1$이다. 주어진 합을 짝지어 정리하면 $$\\begin{aligned} k &= \\sum_{m=1}^{6} {\\sin^2 m\\theta + \\sin^2(14 - m)\\theta} + \\sin^2 7\\theta + \\sin^2 14\\theta \\\\ &= 6 \\times 1 + \\sin^2\\frac{\\pi}{4} + \\sin^2\\frac{\\pi}{2} \\\\ &= 6 + \\left(\\frac{\\sqrt{2}}{2}\\right)^2 + 1^2 \\\\ &= 6 + \\frac{1}{2} + 1 = \\frac{15}{2} \\end{aligned}$$ 이다. 그러므로 $2k = 2 \\times \\frac{15}{2} = 15$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도형이나 그래프 없이 수식 전개로 해결되는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식 변형 및 대수적 계산으로 완결되는 해설이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "짝짓기에서 남는 중앙 항 7theta와 마지막 항 14theta를 누락 없이 처리해야 하는 문항이다.",
    "level": "중",
    "primaryMethod": "14theta=pi/2에서 sin(14-m)theta = cos m*theta임을 이용해 6쌍의 합을 1로 묶고 가운데 7theta와 끝 14theta를 더한다.",
    "decisiveStep": "6쌍의 합 6에 sin^2(pi/4)=1/2과 sin^2(pi/2)=1을 더해 k=15/2를 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 성질",
      "l4": "삼각함수 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-034 (FAMILY_ACTIVE): 여각 공식과 sin^2+cos^2=1을 이용해 제곱합을 계산하는 서술형 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각함수",
        "등식"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "삼각함수의성질",
        "삼각함수의상호관계"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 7,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "H15-M1-04-ABS-LOG-INEQ",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
      "H15-M1-04-ABS-LOG-INEQ"
    ],
    "content": "[서답형 5(서술형 3)] 로그부등식 $$|\\log_2 a - \\log_2 14| + \\log_2 b \\le 1$$ 을 만족시키는 두 자연수 $a, b$에 대하여 $a + b$의 최솟값을 구하시오.",
    "choices": [],
    "answer": "$8$",
    "solution": "$b$가 자연수이므로 $\\log_2 b \\ge 0$이다. (i) $b = 1$일 때: $\\log_2 1 = 0$이므로 주어진 부등식은 $$|\\log_2 a - \\log_2 14| \\le 1 \\implies -1 \\le \\log_2 \\frac{a}{14} \\le 1 \\implies \\frac{1}{2} \\le \\frac{a}{14} \\le 2 \\implies 7 \\le a \\le 28$$ 이다. 이때 $a + b$의 최솟값은 $a = 7, b = 1$일 때 $7 + 1 = 8$이다. (ii) $b = 2$일 때: $\\log_2 2 = 1$이므로 $|\\log_2 a - \\log_2 14| \\le 0 \\implies a = 14$이고 $a + b = 14 + 2 = 16$이다. (iii) $b \\ge 3$일 때: $\\log_2 b > 1$이므로 $|\\log_2 a - \\log_2 14| \\le 1 - \\log_2 b < 0$이 되어 해가 존재하지 않는다. (i)~(iii)에서 구하는 $a + b$의 최솟값은 $8$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도형이나 그래프 없이 수식 전개로 해결되는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식 변형 및 대수적 계산으로 완결되는 해설이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값이 0 이상임을 이용해 b의 범위를 b=1, 2로 압축하고 각 경우의 최솟값을 비교해야 하는 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "자연수 b를 b=1, b=2, b>=3으로 나누어 절댓값 로그부등식 |log_2(a/14)| <= 1-log_2 b의 최소 합을 구한다.",
    "decisiveStep": "b=1일 때 7 <= a <= 28에서 a+b의 최솟값 8이 나오고 b>=3에서는 해가 없음을 보이는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그부등식",
      "l4": "정의역·밑 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-025 (DIRECT_ACTIVE): 두 자연수 변수를 포함한 절댓값 로그부등식에서 합의 최솟값을 구하는 서술형 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "로그부등식",
        "자연수"
      ],
      "goal": [
        "최솟값"
      ],
      "method": [
        "분류",
        "로그부등식"
      ],
      "condition": [
        "자연수"
      ]
    },
    "hold": ""
  }
];
