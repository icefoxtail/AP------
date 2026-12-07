/* 23_팔마고_1학기_중간_고2_수학I_유사 */
window.examTitle = "23_팔마고_1학기_중간_고2_수학I_유사";
window.examDisplayTitle = "23_팔마고_1학기_중간_고2_수학I_유사";
window.examMeta = {
  "stem": "23_팔마고_1학기_중간_고2_수학I_유사",
  "sourceArchiveFile": "original/high/h2/1mid/23_팔마고_1학기_중간_고2_수학I.js",
  "examFolder": "1mid",
  "grade": "고2",
  "subject": "수학I",
  "curriculum": "2015",
  "questionCount": 22,
  "totalScore": 100,
  "generatedAt": "2026-11-20",
  "round": 1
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
    "conceptClusterKey": "",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT"
    ],
    "content": "$9^{-1} \\div \\left(\\frac{1}{3} \\times \\sqrt[3]{9}\\right)^3$의 값은? [3.7점]",
    "choices": [
      "$\\frac{1}{27}$",
      "$\\frac{1}{9}$",
      "$\\frac{1}{3}$",
      "$1$",
      "$3$"
    ],
    "answer": "③",
    "solution": "$$\\begin{aligned}\n9^{-1} \\div \\left(\\frac{1}{3} \\times \\sqrt[3]{9}\\right)^3\n&= \\frac{1}{9} \\div \\left(\\left(\\frac{1}{3}\\right)^3 \\times 9\\right) \\\\\n&= \\frac{1}{9} \\div \\left(\\frac{1}{27} \\times 9\\right) \\\\\n&= \\frac{1}{9} \\div \\frac{1}{3} \\\\\n&= \\frac{1}{9} \\times 3 = \\frac{1}{3}\n\\end{aligned}$$\n따라서 정답은 ③이다.",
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
    "difficultyReason": "음의 지수와 세제곱근의 거듭제곱을 순서대로 계산하는 기초 연산 문항이다.",
    "level": "하",
    "primaryMethod": "괄호 전체의 세제곱을 전개해 $\\left(\\frac{1}{3}\\right)^3\\cdot 9=\\frac{1}{3}$을 구한 뒤 $9^{-1}=\\frac{1}{9}$을 나눈다.",
    "decisiveStep": "$\\left(\\frac{1}{3}\\times\\sqrt[3]{9}\\right)^3=\\frac{1}{3}$이므로 $\\frac{1}{9}\\div\\frac{1}{3}=\\frac{1}{3}$이다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수법칙",
      "l4": "지수식 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EXPONENT_LAW_APPLICATION",
      "templateKey": "TPL_EXPONENT_LAW_EVALUATION",
      "why": "H2-M1-RPM-005 (FAMILY_ACTIVE): 지수법칙으로 지수·거듭제곱근 식을 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "subject": "수학I",
      "unit": [
        "지수",
        "지수법칙"
      ],
      "coreConcepts": [
        "지수법칙",
        "거듭제곱근"
      ],
      "skill": [
        "지수법칙",
        "대입"
      ],
      "conditions": [
        "실수"
      ]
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
    "conceptClusterKey": "",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT"
    ],
    "content": "실수 $a$에 대하여 $9^a = 7$일 때, $\\frac{3^a - 3^{-a}}{3^a + 3^{-a}}$의 값을 $\\frac{q}{p}$라 하자. $p + q$의 값은? (단, $p$와 $q$는 서로소인 자연수이다.) [3.7점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "④",
    "solution": "$t = 3^a$이라 두면 $t > 0$이고 $t^2 = (3^a)^2 = 9^a = 7$이다.\n분자·분모에 각각 $t$를 곱하면\n$$\\begin{aligned}\n\\frac{3^a - 3^{-a}}{3^a + 3^{-a}} &= \\frac{t - t^{-1}}{t + t^{-1}} \\\\\n&= \\frac{t^2 - 1}{t^2 + 1} \\\\\n&= \\frac{7 - 1}{7 + 1} = \\frac{6}{8} = \\frac{3}{4}\n\\end{aligned}$$\n$p = 4$, $q = 3$이므로 $p + q = 4 + 3 = 7$이다.\n따라서 정답은 ④이다.",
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
    "difficultyReason": "음의 지수 분수식의 분자·분모에 $3^a$을 곱해 기약분수로 정리하는 전형적 중위 문항이다.",
    "level": "중",
    "primaryMethod": "분자·분모에 $3^a$을 곱해 $9^a=7$을 바로 대입할 수 있는 $\\frac{9^a-1}{9^a+1}$ 꼴로 바꾼다.",
    "decisiveStep": "$\\frac{3^a-3^{-a}}{3^a+3^{-a}}=\\frac{9^a-1}{9^a+1}=\\frac{6}{8}=\\frac{3}{4}$",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수법칙",
      "l4": "조건식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EXPONENT_LAW_APPLICATION",
      "templateKey": "TPL_EXPONENT_LAW_RECIPROCAL_POWER",
      "why": "H2-M1-RPM-006 (FAMILY_ACTIVE): 역수 지수꼴 분수식에 3^a을 곱해 조건식 대입"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "subject": "수학I",
      "unit": [
        "지수",
        "지수법칙"
      ],
      "coreConcepts": [
        "지수법칙",
        "치환"
      ],
      "skill": [
        "지수법칙",
        "대입"
      ],
      "conditions": [
        "실수",
        "자연수"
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
    "conceptClusterKey": "",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_DEFINITION"
    ],
    "content": "반지름의 길이가 $9$이고 호의 길이가 $6\\pi$인 부채꼴의 중심각의 크기는? [3.7점]",
    "choices": [
      "$\\frac{\\pi}{3}$",
      "$\\frac{2}{3}\\pi$",
      "$\\frac{3}{4}\\pi$",
      "$\\pi$",
      "$\\frac{4}{3}\\pi$"
    ],
    "answer": "②",
    "solution": "호의 길이 공식 $l = r\\theta$에 $r = 9$, $l = 6\\pi$를 대입하면\n$$\\begin{aligned}\n6\\pi &= 9\\theta \\\\\n\\theta &= \\frac{6\\pi}{9} = \\frac{2}{3}\\pi\n\\end{aligned}$$\n따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "부채꼴의 반지름과 호의 길이로 중심각을 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "SECTOR",
      "elements": [
        "반지름 r=9",
        "호의 길이 l=6π",
        "중심각 θ=2π/3 표기"
      ],
      "reason": "호의 길이 공식 l=rθ의 기하학적 대응을 확인한다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "호의 길이 공식 $l=r\\theta$를 일차방정식으로 바로 푸는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "호도법에서 부채꼴의 호의 길이 공식 $l=r\\theta$에 $r=9, l=6\\pi$를 대입해 중심각 $\\theta=\\frac{2}{3}\\pi$를 구한다.",
    "decisiveStep": "$\\theta = \\frac{6\\pi}{9} = \\frac{2}{3}\\pi$",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "일반각과 호도법",
      "l4": "호도법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_RADIAN_SECTOR_GEOMETRY",
      "templateKey": "TPL_SECTOR_RADIUS_FROM_AREA_ARC",
      "why": "H2-M1-RPM-030 (DIRECT_ACTIVE): 호도법 부채꼴 호의 길이 공식"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "subject": "수학I",
      "unit": [
        "호도법",
        "부채꼴"
      ],
      "coreConcepts": [
        "호도법",
        "부채꼴"
      ],
      "skill": [
        "대입",
        "일차방정식"
      ],
      "conditions": [
        "양수"
      ]
    },
    "hold": "",
    "solutionImage": "assets/images/23_팔마고_1학기_중간_고2_수학I_유사/q03-solution.svg",
    "solutionImageAlt": "반지름 9, 호의 길이 6π인 부채꼴의 중심각을 나타낸 해설 그림이다.",
    "solutionImageCaption": "반지름 9, 호의 길이 6π인 부채꼴의 중심각을 나타낸 해설 그림이다.",
    "solutionImageSize": "full"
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
    "conceptClusterKey": "",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM"
    ],
    "content": "$\\frac{1}{4}\\log 2^n + \\frac{1}{8}\\log 25^n$이 정수가 되도록 하는 $60$ 이하의 자연수 $n$의 개수는? [3.8점]",
    "choices": [
      "$11$",
      "$12$",
      "$13$",
      "$14$",
      "$15$"
    ],
    "answer": "⑤",
    "solution": "$$\\begin{aligned}\n\\frac{1}{4}\\log 2^n + \\frac{1}{8}\\log 25^n\n&= \\frac{n}{4}\\log 2 + \\frac{2n}{8}\\log 5 \\\\\n&= \\frac{n}{4}(\\log 2 + \\log 5) \\\\\n&= \\frac{n}{4}\\log 10 = \\frac{n}{4}\n\\end{aligned}$$\n$\\frac{n}{4}$이 정수가 되려면 자연수 $n$은 $4$의 배수여야 한다.\n$60$ 이하의 $4$의 배수는 $4, 8, \\dots, 60$이므로 개수는 $\\frac{60}{4} = 15$이다.\n따라서 정답은 ⑤이다.",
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
    "difficultyReason": "$\\log 2 + \\log 5 = 1$을 이용해 로그식을 단순한 분수 $\\frac{n}{4}$로 줄이는 기본 문항이다.",
    "level": "중",
    "primaryMethod": "상용로그의 성질로 식을 $\\frac{n}{4}(\\log 2 + \\log 5) = \\frac{n}{4}$로 간단히 한 뒤 $60$ 이하 $4$의 배수 개수를 센다.",
    "decisiveStep": "주어진 식이 $\\frac{n}{4}$로 정리되어 $n$이 $4$의 배수인 $15$개가 된다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "곱·몫·거듭제곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LOG_IDENTITY_OPERATIONS",
      "templateKey": "TPL_LOG_INTEGER_DIFFERENCE_PRODUCT",
      "why": "H2-M1-RPM-009 (DIRECT_ACTIVE): 로그의 성질로 식을 간단히 하여 정수 조건 만족"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "subject": "수학I",
      "unit": [
        "로그",
        "상용로그"
      ],
      "coreConcepts": [
        "상용로그",
        "정수"
      ],
      "skill": [
        "대입",
        "개수"
      ],
      "conditions": [
        "자연수"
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
    "conceptClusterKey": "",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM"
    ],
    "content": "외부 자극의 세기를 $I$, 감각의 세기를 $S$라고 하면\n$$S = k \\log I \\quad (k\\text{는 상수})$$\n인 관계가 성립한다고 한다. 어느 자극의 세기가 $250$일 때 감각의 세기가 $1.2$라고 하면, 이 자극의 세기가 $25$일 때 감각의 세기는 얼마인가? (단, $\\log 2.5 = 0.4$로 계산한다.) [3.8점]",
    "choices": [
      "$0.7$",
      "$0.65$",
      "$0.6$",
      "$0.55$",
      "$0.5$"
    ],
    "answer": "①",
    "solution": "$$\\begin{aligned}\n\\log 250 &= \\log(2.5 \\times 10^2) = 0.4 + 2 = 2.4 \\\\\n1.2 &= k \\times 2.4 \\implies k = 0.5 \\\\\n\\log 25 &= \\log(2.5 \\times 10) = 0.4 + 1 = 1.4 \\\\\nS &= 0.5 \\times 1.4 = 0.7\n\\end{aligned}$$\n따라서 정답은 ①이다.",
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
    "difficultyReason": "상용로그의 자릿수 분리($\\log(2.5\\times 10^n)$)를 이용해 비례상수와 함숫값을 구하는 기본 실생활 문항이다.",
    "level": "중",
    "primaryMethod": "$\\log 250 = 2.4$로 상수 $k=0.5$를 먼저 구한 뒤 $\\log 25 = 1.4$를 대입해 감각의 세기 $S=0.7$을 계산한다.",
    "decisiveStep": "$k = \\frac{1.2}{2.4} = 0.5$를 구하고 $S = 0.5 \\times 1.4 = 0.7$을 얻는다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "상용로그",
      "l4": "상용로그표·자릿수"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-011 (RPM_ONLY): 상용로그 실생활 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "subject": "수학I",
      "unit": [
        "로그",
        "상용로그"
      ],
      "coreConcepts": [
        "상용로그",
        "비례식"
      ],
      "skill": [
        "대입",
        "일차방정식"
      ],
      "conditions": [
        "조건"
      ]
    },
    "hold": "RPM_ONLY"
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
    "conceptClusterKey": "",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_RELATION"
    ],
    "content": "$\\sin\\left(-\\frac{\\pi}{6}\\right) + \\cos\\frac{5}{3}\\pi + \\tan\\frac{9}{4}\\pi$의 값은? [3.8점]",
    "choices": [
      "$-2$",
      "$-1$",
      "$0$",
      "$1$",
      "$2$"
    ],
    "answer": "④",
    "solution": "$$\\begin{aligned}\n\\sin\\left(-\\frac{\\pi}{6}\\right) &= -\\sin\\frac{\\pi}{6} = -\\frac{1}{2} \\\\\n\\cos\\frac{5}{3}\\pi &= \\cos\\left(2\\pi - \\frac{\\pi}{3}\\right) = \\cos\\frac{\\pi}{3} = \\frac{1}{2} \\\\\n\\tan\\frac{9}{4}\\pi &= \\tan\\left(2\\pi + \\frac{\\pi}{4}\\right) = \\tan\\frac{\\pi}{4} = 1 \\\\\n\\text{주어진 식} &= -\\frac{1}{2} + \\frac{1}{2} + 1 = 1\n\\end{aligned}$$\n따라서 정답은 ④이다.",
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
    "difficultyReason": "음각과 $2\\pi$ 주기 변환을 통해 사인·코사인·탄젠트 특수각 값을 계산하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "삼각함수의 주기성과 음각 공식을 적용해 각 특수각의 값을 구하고 합산한다.",
    "decisiveStep": "$-\\frac{1}{2}+\\frac{1}{2}+1=1$",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 성질",
      "l4": "주기·대칭"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-033 (RPM_ONLY): 삼각함수의 주기성과 음각 성질"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "subject": "수학I",
      "unit": [
        "삼각함수",
        "삼각함수의성질"
      ],
      "coreConcepts": [
        "삼각함수의성질",
        "주기"
      ],
      "skill": [
        "대입",
        "사분면"
      ],
      "conditions": [
        "삼각비"
      ]
    },
    "hold": "RPM_ONLY"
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
    "subUnitKey": "",
    "conceptClusterKey": "",
    "category": "지수함수",
    "tags": [
      "H15-M1-03"
    ],
    "content": "$a > 0$, $a \\ne 1$인 상수 $a$에 대하여 정의역이 $\\{x \\mid 1 \\le x \\le 2\\}$인 함수 $y = a^x + 2$의 최댓값이 $\\frac{7}{3}$일 때, 최솟값은? [4점]",
    "choices": [
      "$\\frac{17}{9}$",
      "$\\frac{19}{9}$",
      "$\\frac{20}{9}$",
      "$\\frac{7}{3}$",
      "$\\frac{22}{9}$"
    ],
    "answer": "②",
    "solution": "만약 $a > 1$이면 $y = a^x + 2$는 증가함수이므로 $x = 2$에서 최댓값 $a^2 + 2 > 1 + 2 = 3$을 가져 최댓값이 $\\frac{7}{3}$이라는 조건에 모순이다.\n따라서 $0 < a < 1$이고 함수 $y = a^x + 2$는 감소함수이다.\n최댓값은 $x = 1$에서 가지므로\n$$a^1 + 2 = \\frac{7}{3} \\implies a = \\frac{1}{3}$$\n최솟값은 $x = 2$에서 가지므로\n$$a^2 + 2 = \\left(\\frac{1}{3}\\right)^2 + 2 = \\frac{1}{9} + 2 = \\frac{19}{9}$$\n따라서 정답은 ②이다.",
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
    "difficultyReason": "밑의 대소가 주어지지 않은 상태에서 최댓값의 크기 비교를 통해 증가·감소 여부를 스스로 추론해야 한다.",
    "level": "중",
    "primaryMethod": "최댓값 $\\frac{7}{3}<3$ 조건으로 밑의 범위 $0<a<1$을 판별한 뒤 $x=1$에서 $a=\\frac{1}{3}$을 구하고 $x=2$에서 최솟값을 계산한다.",
    "decisiveStep": "$a>1$ 모순으로 $0<a<1$을 확정해 $a=\\frac{1}{3}$을 얻고 최솟값 $\\frac{19}{9}$를 구한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 활용",
      "l4": "최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_EXTREMUM",
      "templateKey": "TPL_FUNCTION_EXTREMUM_INTERVAL_ENDPOINT",
      "why": "H2-M1-RPM-019 (FAMILY_BINDING_GAP): 닫힌구간 끝점에서 지수함수의 최대·최소"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "subject": "수학I",
      "unit": [
        "지수함수",
        "최댓값"
      ],
      "coreConcepts": [
        "지수함수",
        "증가감소"
      ],
      "skill": [
        "경우분류",
        "대입"
      ],
      "conditions": [
        "닫힌구간",
        "밑"
      ]
    },
    "hold": "BINDING_GAP"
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
    "conceptClusterKey": "",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION"
    ],
    "content": "$y = \\log_3(x+1)$의 역함수를 $g(x)$라 할 때, 방정식 $g(2x) + g(x+1) - 26 = 0$의 실수해를 $\\beta$라 하자. $g(\\beta)$의 값은? [4.2점]",
    "choices": [
      "$-1$",
      "$0$",
      "$1$",
      "$2$",
      "$3$"
    ],
    "answer": "⑤",
    "solution": "$y = \\log_3(x + 1)$에서 $x$와 $y$를 바꾸면 $x = \\log_3(y + 1)$, 즉 $y = 3^x - 1$이므로\n$$g(x) = 3^x - 1$$\n방정식 $g(2x) + g(x + 1) - 26 = 0$에 대입하면\n$$\\begin{aligned}\n(3^{2x} - 1) + (3^{x+1} - 1) - 26 &= 0 \\\\\n(3^x)^2 + 3 \\cdot 3^x - 28 &= 0\n\\end{aligned}$$\n$t = 3^x$ ($t > 0$)이라 두면\n$$(t - 4)(t + 7) = 0$$\n$t > 0$이므로 $t = 3^\\beta = 4$이다.\n따라서 $g(\\beta) = 3^\\beta - 1 = 4 - 1 = 3$이고 정답은 ⑤이다.",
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
    "difficultyReason": "역함수를 직접 구한 뒤 지수방정식의 치환과 양수 조건을 거쳐 함숫값까지 연결해야 한다.",
    "level": "중",
    "primaryMethod": "로그함수의 역함수 $g(x)=3^x-1$을 구해 대입한 뒤 $t=3^x>0$으로 치환해 이차방정식을 풀어 $3^\\beta=4$를 얻는다.",
    "decisiveStep": "$(3^\\beta-4)(3^\\beta+7)=0$에서 $3^\\beta=4$를 택해 $g(\\beta)=3$을 계산한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수방정식",
      "l4": "치환"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EXPONENTIAL_EQUATION_SUBSTITUTION",
      "templateKey": "TPL_NESTED_EXPONENTIAL_ROOT_COUNT",
      "why": "H2-M1-RPM-016 (DIRECT_ACTIVE): 역함수 대입 후 3^x 치환 지수방정식"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "subject": "수학I",
      "unit": [
        "로그함수",
        "지수방정식"
      ],
      "coreConcepts": [
        "역함수",
        "지수방정식"
      ],
      "skill": [
        "치환",
        "이차방정식"
      ],
      "conditions": [
        "실수",
        "양수"
      ]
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
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "",
    "conceptClusterKey": "",
    "category": "로그함수",
    "tags": [
      "H15-M1-04"
    ],
    "content": "다음 중 로그함수 $y = -\\log_2(7 - x) + 4$에 대한 설명으로 옳지 않은 것은? [4.1점]",
    "choices": [
      "정의역은 $\\{x \\mid x < 7\\}$이다.",
      "그래프는 점 $(6, 4)$를 지난다.",
      "그래프는 $y = \\log_2 x$의 그래프를 평행이동하면 겹쳐진다.",
      "그래프의 점근선의 방정식은 $x = 7$이다.",
      "$x$의 값이 증가하면 $y$의 값도 증가한다."
    ],
    "answer": "③",
    "solution": "$$\\begin{aligned}\n\\text{① } & 7 - x > 0 \\implies x < 7 \\quad (\\text{참}) \\\\\n\\text{② } & x = 6 \\implies y = -\\log_2 1 + 4 = 4 \\quad (\\text{참}) \\\\\n\\text{③ } & y = \\log_2 x \\xrightarrow{\\text{원점 대칭}} y = -\\log_2(-x) \\xrightarrow{\\text{평행이동}} y = -\\log_2(7 - x) + 4\n\\end{aligned}$$\n평행이동만으로는 $x$와 $y$의 부호가 모두 바뀌는 대칭이동을 만들 수 없으므로 겹쳐지지 않는다. (거짓)\n④ 점근선은 진수가 $0$이 되는 직선 $x = 7$이다. (참)\n⑤ $x$가 증가하면 $7-x$는 감소하고 $\\log_2(7-x)$도 감소하므로 $-\\log_2(7-x)+4$는 증가한다. (참)\n따라서 옳지 않은 것은 ③이다.",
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
    "difficultyReason": "로그함수의 대칭·평행이동 변환과 그래프의 기본 성질 다섯 가지를 빠짐없이 대조해야 한다.",
    "level": "중",
    "primaryMethod": "정의역·지나는 점·점근선·증가감소와 원점 대칭이동 포함 여부를 각각 검산해 거짓인 선지 ③을 판별한다.",
    "decisiveStep": "$y=-\\log_2(7-x)+4$는 $y=\\log_2 x$에 원점 대칭이동이 필요하므로 평행이동만으로 겹쳐질 수 없다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 그래프",
      "l4": "평행이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
      "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION",
      "why": "H2-M1-RPM-022 (DIRECT_BINDING_GAP): 로그함수 그래프의 평행·대칭이동 및 성질"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "subject": "수학I",
      "unit": [
        "로그함수",
        "그래프"
      ],
      "coreConcepts": [
        "로그함수",
        "점근선"
      ],
      "skill": [
        "평행이동",
        "대칭이동"
      ],
      "conditions": [
        "진수조건"
      ]
    },
    "hold": "BINDING_GAP"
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
    "conceptClusterKey": "",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_DEFINITION"
    ],
    "content": "양수 $\\theta$가 다음 조건을 만족시킨다.\n\n\n(가) $\\sin\\theta\\cos\\theta < 0$, $\\cos\\theta\\tan\\theta < 0$\n(나) 좌표평면에서 각 $\\theta$를 나타내는 동경과 $5\\theta$를 나타내는 동경이 서로 $x$축에 대하여 대칭이다.\n\n\n$\\theta$의 최솟값을 $\\alpha$라 할 때, $\\sin\\alpha \\times \\cos\\alpha$의 값은? [4.5점]\n(단, 좌표평면에서 시초선은 원점에서 $x$축의 양의 방향으로 정한다.)",
    "choices": [
      "$-\\frac{\\sqrt{3}}{4}$",
      "$-\\frac{1}{4}$",
      "$\\frac{1}{4}$",
      "$\\frac{\\sqrt{3}}{4}$",
      "$\\frac{1}{2}$"
    ],
    "answer": "①",
    "solution": "조건 (가)에서 $\\sin\\theta\\cos\\theta < 0$이므로 $\\theta$는 제$2$사분면 또는 제$4$사분면의 각이다.\n또한 $\\cos\\theta\\tan\\theta = \\cos\\theta \\cdot \\frac{\\sin\\theta}{\\cos\\theta} = \\sin\\theta < 0$이므로 $\\theta$는 제$4$사분면의 각이다.\n\n\n조건 (나)에서 $\\theta$와 $5\\theta$가 $x$축에 대하여 대칭이므로 두 각의 합은 $2k\\pi$ ($k$는 정수)이다.\n$$\\theta + 5\\theta = 2k\\pi \\implies 6\\theta = 2k\\pi \\implies \\theta = \\frac{k\\pi}{3}$$\n양수 $\\theta$ 중 처음으로 제$4$사분면($\\frac{3}{2}\\pi < \\theta < 2\\pi$)에 속하는 각은 $k = 5$일 때 $\\alpha = \\frac{5}{3}\\pi$이다.\n따라서\n$$\\sin\\alpha \\times \\cos\\alpha = \\sin\\frac{5}{3}\\pi \\times \\cos\\frac{5}{3}\\pi = \\left(-\\frac{\\sqrt{3}}{2}\\right) \\times \\frac{1}{2} = -\\frac{\\sqrt{3}}{4}$$\n따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각함수 부호와 두 동경의 x축 대칭 조건으로 각을 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "UNIT_CIRCLE",
      "elements": [
        "제4사분면 동경 θ",
        "x축 대칭 제1사분면 동경 5θ",
        "x축 대칭 표기"
      ],
      "reason": "제4사분면 동경 θ와 x축 대칭인 동경 5θ의 위치 관계를 확인한다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각함수 부호 조건으로 사분면을 좁히고 일반각 대칭 방정식에서 조건에 맞는 최소 양각을 선택해야 한다.",
    "level": "상",
    "primaryMethod": "조건 (가)로 $\\theta$가 제4사분면임을 확정한 뒤 $x$축 대칭 조건 $\\theta+5\\theta=2k\\pi$에서 최소 제4사분면 각 $\\alpha=\\frac{5}{3}\\pi$를 구한다.",
    "decisiveStep": "$6\\theta=2k\\pi$의 후보 중 제4사분면의 최소 양각 $\\alpha=\\frac{5}{3}\\pi$를 택해 $-\\frac{\\sqrt{3}}{4}$을 계산한다.",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "일반각과 호도법",
      "l4": "일반각"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_GENERAL_ANGLE_DIRECTION",
      "templateKey": "TPL_OPPOSITE_RAYS_GENERAL_ANGLE",
      "why": "H2-M1-RPM-029 (DIRECT_ACTIVE): 사분면 부호 판별 및 동경 대칭 일반각"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "subject": "수학I",
      "unit": [
        "삼각함수",
        "삼각함수의성질"
      ],
      "coreConcepts": [
        "사분면",
        "일반각"
      ],
      "skill": [
        "대칭이동",
        "분류"
      ],
      "conditions": [
        "양수",
        "사분면"
      ]
    },
    "hold": "",
    "solutionImage": "assets/images/23_팔마고_1학기_중간_고2_수학I_유사/q10-solution.svg",
    "solutionImageAlt": "제4사분면의 동경 θ와 x축에 대칭인 동경 5θ를 단위원 위에 나타냈다.",
    "solutionImageCaption": "제4사분면의 동경 θ와 x축에 대칭인 동경 5θ를 단위원 위에 나타냈다.",
    "solutionImageSize": "full"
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
    "conceptClusterKey": "",
    "category": "삼각함수의 그래프",
    "tags": [
      "H15-M1-06",
      "H15-M1-06-TRIGONOMETRIC_GRAPH"
    ],
    "content": "$0 \\le x \\le 2$에서 함수 $y = \\tan\\pi x$의 그래프와 직선 $y = -\\frac{13}{4}x + n$이 서로 다른 세 점에서 만나도록 하는 자연수 $n$의 최댓값은? [4.2점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "④",
    "solution": "교점의 $x$좌표는 방정식 $\\tan\\pi x = -\\frac{13}{4}x + n$, 즉\n$$h(x) = \\tan\\pi x + \\frac{13}{4}x = n$$\n의 실근과 같다. ($x \\ne \\frac{1}{2}, \\frac{3}{2}$)\n$h(x)$는 세 구간 $[0, \\frac{1}{2})$, $(\\frac{1}{2}, \\frac{3}{2})$, $(\\frac{3}{2}, 2]$에서 각각 연속이고 엄격히 증가한다.\n- $[0, \\frac{1}{2})$: $h(0) = 0$에서 $+\\infty$까지 증가하므로 자연수 $n \\ge 1$에 대해 항상 실근 $1$개.\n- $(\\frac{1}{2}, \\frac{3}{2})$: $-\\infty$에서 $+\\infty$까지 증가하므로 모든 $n$에 대해 항상 실근 $1$개.\n- $(\\frac{3}{2}, 2]$: $-\\infty$에서 $h(2) = \\tan 2\\pi + \\frac{13}{2} = \\frac{13}{2}$까지 증가하므로 실근이 존재하려면 $n \\le \\frac{13}{2} = 6.5$이어야 한다.\n\n\n따라서 자연수 $n$의 최댓값은 $6$이고 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "탄젠트 그래프와 직선의 교점 개수로 자연수 n의 최댓값을 구하는 문항이다."
    },
    "solutionPlan": {"status":"EXEMPT","reason":"세 구간에서 h(x)=tan(πx)+13x/4가 증가하고 각 구간의 치역으로 교점 수를 판정하므로 해설이 글과 식만으로 완결된다."},
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점근선으로 분리된 탄젠트의 각 구간별 치역과 직선의 교점 조건을 끝점 $x=2$ 함숫값으로 판정해야 한다.",
    "level": "상",
    "primaryMethod": "탄젠트 그래프의 점근선 $x=\\frac{1}{2}, \\frac{3}{2}$로 나뉜 세 단조 구간에서 직선 $y=-\\frac{13}{4}x+n$과의 교점이 각각 $1$개씩 생기도록 $x=2$ 함숫값을 비교한다.",
    "decisiveStep": "마지막 구간 $(\\frac{3}{2}, 2]$에서 교점이 생기려면 $n\\le \\frac{13}{2}$이어야 하므로 최대 자연수 $n=6$이다.",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "그래프 활용",
      "l4": "교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
      "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
      "why": "H2-M1-RPM-041 (DIRECT_BINDING_GAP): 탄젠트 그래프와 직선의 교점 개수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "subject": "수학I",
      "unit": [
        "삼각함수",
        "그래프"
      ],
      "coreConcepts": [
        "교점",
        "점근선"
      ],
      "skill": [
        "그래프",
        "부등식"
      ],
      "conditions": [
        "자연수",
        "닫힌구간"
      ]
    },
    "hold": "BINDING_GAP"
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
    "conceptClusterKey": "",
    "category": "삼각함수의 그래프",
    "tags": [
      "H15-M1-06",
      "H15-M1-06-TRIGONOMETRIC_GRAPH"
    ],
    "content": "함수 $y = a\\sin bx + c$의 최댓값이 $5$, 최솟값이 $-3$이고, 주기가 $\\frac{2}{3}\\pi$일 때, 세 상수 $a, b, c$에 대하여 $a + b + c$의 값은? (단, $a > 0$, $b > 0$) [4.1점]",
    "choices": [
      "$7$",
      "$8$",
      "$9$",
      "$10$",
      "$11$"
    ],
    "answer": "②",
    "solution": "$a > 0$, $b > 0$이므로\n$$\\begin{aligned}\n\\text{최댓값: } a + c &= 5 \\\\\n\\text{최솟값: } -a + c &= -3\n\\end{aligned}$$\n두 식을 더하면 $2c = 2 \\implies c = 1$이고, 따라서 $a = 4$이다.\n주기는 $\\frac{2\\pi}{b} = \\frac{2}{3}\\pi$이므로 $b = 3$이다.\n그러므로 $a + b + c = 4 + 3 + 1 = 8$이고 정답은 ②이다.",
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
    "difficultyReason": "사인함수의 최댓값·최솟값·주기 공식에 주어진 수치를 대입해 세 미지수를 구하는 기본 문항이다.",
    "level": "중",
    "primaryMethod": "$a>0, b>0$ 조건에서 최댓값 $a+c=5$, 최솟값 $-a+c=-3$, 주기 $\\frac{2\\pi}{b}=\\frac{2}{3}\\pi$를 연립해 $a, b, c$를 구한다.",
    "decisiveStep": "$a=4, b=3, c=1$을 구해 $a+b+c=8$을 얻는다.",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "그래프 변환",
      "l4": "주기·진폭"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
      "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION",
      "why": "H2-M1-RPM-039 (DIRECT_BINDING_GAP): 사인함수 그래프의 주기·진폭·평행이동"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "subject": "수학I",
      "unit": [
        "삼각함수",
        "그래프"
      ],
      "coreConcepts": [
        "최댓값",
        "주기"
      ],
      "skill": [
        "연립방정식",
        "대입"
      ],
      "conditions": [
        "양수"
      ]
    },
    "hold": "BINDING_GAP"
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
    "conceptClusterKey": "",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION"
    ],
    "content": "이차함수 $f(x) = x^2 - 9$와 일차함수 $g(x) = 4x - 4$에 대하여 부등식\n$$\\log_2 f\\left(\\frac{x}{2}\\right) \\le \\log_2 g\\left(\\frac{x}{2}\\right)$$\n을 만족시키는 정수 $x$의 개수는? [4.6점]",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "⑤",
    "solution": "$u = \\frac{x}{2}$라 두자.\n먼저 로그의 진수 조건에서 $f(u) > 0$이고 $g(u) > 0$이어야 한다.\n$$\\begin{aligned}\nf(u) = u^2 - 9 > 0 &\\implies u < -3 \\text{ 또는 } u > 3 \\\\\ng(u) = 4u - 4 > 0 &\\implies u > 1\n\\end{aligned}$$\n두 진수 조건의 교집합은 $u > 3$이다.\n한편 밑 $2 > 1$이므로 $\\log_2 f(u) \\le \\log_2 g(u)$는 $f(u) \\le g(u)$와 같다.\n$$\\begin{aligned}\nu^2 - 9 &\\le 4u - 4 \\\\\nu^2 - 4u - 5 &\\le 0 \\\\\n(u + 1)(u - 5) &\\le 0 \\implies -1 \\le u \\le 5\n\\end{aligned}$$\n진수 조건 $u > 3$과 연립하면 $3 < u \\le 5$, 즉 $3 < \\frac{x}{2} \\le 5$이므로\n$$6 < x \\le 10$$\n따라서 정수 $x$는 $7, 8, 9, 10$의 $4$개이고 정답은 ⑤이다.",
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
    "difficultyReason": "두 진수의 양수 조건 교집합, 이차부등식 해, 치환 변수 복원과 등호 경계 확인을 모두 요구한다.",
    "level": "상",
    "primaryMethod": "$u=\\frac{x}{2}$로 치환해 진수 양수 조건($u>3$)과 부등식 $f(u)\\le g(u)$($-1\\le u\\le 5$)의 교집합에서 정수 $x$를 센다.",
    "decisiveStep": "$3 < \\frac{x}{2} \\le 5$에서 $6 < x \\le 10$을 얻어 정수 $4$개를 구한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그부등식",
      "l4": "정의역·밑 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LOG_INEQUALITY_DOMAIN",
      "templateKey": "TPL_LOG_QUADRATIC_INTERVAL_INTERSECTION",
      "why": "H2-M1-RPM-025 (DIRECT_ACTIVE): 진수 조건과 이차부등식 해의 교집합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "subject": "수학I",
      "unit": [
        "로그부등식",
        "이차부등식"
      ],
      "coreConcepts": [
        "로그부등식",
        "진수조건"
      ],
      "skill": [
        "연립부등식",
        "개수"
      ],
      "conditions": [
        "정수",
        "진수조건"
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
    "conceptClusterKey": "",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM"
    ],
    "content": "세 양수 $a, b, c$가 다음 조건을 만족시킨다.\n\n\n(가) $\\sqrt{a} = \\sqrt[3]{b} = \\sqrt[4]{c}$\n(나) $\\log_2 \\frac{ab}{c} = 3$\n\n\n$1$보다 큰 실수 $m, n$이 $\\log_2 a \\times \\log_m b \\times \\log_n c = 2$를 만족시킬 때, $\\log_2 (mn)$의 최솟값은? [4.5점]",
    "choices": [
      "$36$",
      "$38$",
      "$40$",
      "$42$",
      "$44$"
    ],
    "answer": "①",
    "solution": "$\\sqrt{a} = \\sqrt[3]{b} = \\sqrt[4]{c} = t$ ($t > 0$)라 두면 $a = t^2$, $b = t^3$, $c = t^4$이다.\n조건 (나)에서\n$$\\log_2 \\frac{t^2 \\cdot t^3}{t^4} = \\log_2 t = 3 \\implies t = 2^3 = 8$$\n이므로 $a = 2^6$, $b = 2^9$, $c = 2^{12}$이다.\n$u = \\log_2 m > 0$, $v = \\log_2 n > 0$이라 두면 밑 변환 공식에 의하여\n$$\\begin{aligned}\n\\log_2 a \\times \\frac{\\log_2 b}{\\log_2 m} \\times \\frac{\\log_2 c}{\\log_2 n} &= 2 \\\\\n6 \\cdot \\frac{9}{u} \\cdot \\frac{12}{v} &= 2 \\\\\nuv &= 3 \\cdot 9 \\cdot 12 = 324\n\\end{aligned}$$\n$u > 0, v > 0$이므로 산술평균과 기하평균의 관계에 의하여\n$$\\log_2(mn) = u + v \\ge 2\\sqrt{uv} = 2\\sqrt{324} = 36$$\n(등호는 $u = v = 18$, 즉 $m = n = 2^{18} > 1$일 때 성립한다.)\n따라서 최솟값은 $36$이고 정답은 ①이다.",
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
    "difficultyReason": "거듭제곱근 비례식, 로그 밑 변환, 산술·기하평균 부등식과 등호 성립 조건($m, n>1$)까지 연계하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "공통 거듭제곱근을 $t$로 놓아 $a=2^6, b=2^9, c=2^{12}$을 구하고, 밑 변환 후 산술·기하평균 부등식으로 $\\log_2 m + \\log_2 n$의 최솟값을 구한다.",
    "decisiveStep": "$\\log_2 m \\cdot \\log_2 n = 324$를 얻어 $u+v\\ge 2\\sqrt{324}=36$을 계산한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "밑의 변환"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LOG_IDENTITY_OPERATIONS",
      "templateKey": "TPL_LOG_BASE_CHANGE_PARAMETER",
      "why": "H2-M1-RPM-010 (FAMILY_ACTIVE): 밑 변환 공식 및 산술·기하평균 부등식"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "subject": "수학I",
      "unit": [
        "로그",
        "부등식"
      ],
      "coreConcepts": [
        "밑변환",
        "산술기하평균"
      ],
      "skill": [
        "치환",
        "밑변환"
      ],
      "conditions": [
        "양수",
        "최솟값"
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
    "conceptClusterKey": "",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION"
    ],
    "content": "정의역이 $\\{x \\mid 1 \\le x \\le 27\\}$인 함수 $y = (\\log_3 x)\\left(\\log_{\\frac{1}{3}} x\\right) + 4\\log_3 x + 5$의 최댓값을 $M$, 최솟값을 $m$이라 할 때, $M - m$의 값은? [4.1점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "③",
    "solution": "$t = \\log_3 x$라 두면 $1 \\le x \\le 27$에서 $0 \\le t \\le 3$이다.\n$\\log_{\\frac{1}{3}} x = -\\log_3 x = -t$이므로\n$$y = -t^2 + 4t + 5 = -(t - 2)^2 + 9$$\n꼭짓점 $t = 2$가 구간 $[0, 3]$에 포함되므로\n- $t = 2$일 때 최댓값 $M = 9$\n- 구간 양 끝점에서 $y(0) = 5$, $y(3) = -9 + 12 + 5 = 8$이므로 최솟값 $m = 5$\n\n\n따라서 $M - m = 9 - 5 = 4$이고 정답은 ③이다.",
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
    "difficultyReason": "밑이 역수인 로그를 부호 변환해 치환한 뒤 제한된 구간의 이차함수 최대·최소를 구해야 한다.",
    "level": "중",
    "primaryMethod": "$t=\\log_3 x\\in[0,3]$ 치환으로 이차함수 $y=-(t-2)^2+9$를 만든 뒤 꼭짓점과 양 끝점 함숫값을 비교해 $M-m$을 구한다.",
    "decisiveStep": "$t\\in[0,3]$에서 최댓값 $M=y(2)=9$, 최솟값 $m=y(0)=5$를 얻는다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 활용",
      "l4": "최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_EXTREMUM",
      "templateKey": "TPL_FUNCTION_EXTREMUM_INTERVAL_ENDPOINT",
      "why": "H2-M1-RPM-027 (FAMILY_ACTIVE): 로그 치환 후 닫힌구간 이차함수 최대·최소"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "subject": "수학I",
      "unit": [
        "로그함수",
        "이차함수"
      ],
      "coreConcepts": [
        "최댓값",
        "최솟값"
      ],
      "skill": [
        "치환",
        "이차함수"
      ],
      "conditions": [
        "닫힌구간"
      ]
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
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
    "conceptClusterKey": "",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH"
    ],
    "content": "함수 $y = \\log_{\\frac{1}{2}}(2x - t)$의 그래프와 직선 $x = 4$가 한 점에서 만나고, 함수 $y = |2^{-x} - t|$의 그래프와 직선 $y = 3$이 두 점에서 만나도록 하는 모든 정수 $t$의 값의 합은? [4.6점]",
    "choices": [
      "$21$",
      "$22$",
      "$23$",
      "$24$",
      "$25$"
    ],
    "answer": "②",
    "solution": "첫째, 직선 $x = 4$가 함수 $y = \\log_{\\frac{1}{2}}(2x - t)$의 그래프와 한 점에서 만나려면 $x = 4$가 정의역에 포함되어야 하므로\n$$2 \\cdot 4 - t > 0 \\implies t < 8$$\n둘째, 함수 $y = |2^{-x} - t|$의 그래프와 직선 $y = 3$이 두 점에서 만나려면 방정식\n$$|2^{-x} - t| = 3 \\iff 2^{-x} = t + 3 \\text{ 또는 } 2^{-x} = t - 3$$\n이 서로 다른 두 실근을 가져야 한다. $2^{-x}$는 실수 전체에서 양수 전체를 일대일로 취하므로 $t + 3 > 0$이고 $t - 3 > 0$이어야 한다.\n따라서 $t > 3$이다.\n두 조건을 모두 만족하는 정수 $t$는 $4, 5, 6, 7$이므로 그 합은\n$$4 + 5 + 6 + 7 = 22$$\n따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그함수 정의역과 절댓값 지수함수의 수평선 교점 개수를 푸는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "COORD_GRAPH",
      "elements": [
        "함수 y=|2^(-x)-t| 그래프 개형",
        "점근선 y=|t| 점선",
        "수평선 y=3과 두 교점 조건"
      ],
      "reason": "절댓값 지수함수의 꺾인 개형과 y=3의 교점 2개 조건을 확인한다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "수직선 교점을 진수 조건으로, 절댓값 지수방정식의 교점 수를 양수 치역 조건으로 각각 해석해 연립해야 한다.",
    "level": "상",
    "primaryMethod": "로그함수의 $x=4$ 정의역 조건($t<8$)과 절댓값 지수방정식 $|2^{-x}-t|=3$의 두 실근 존재 조건($t-3>0$)을 연립한다.",
    "decisiveStep": "$3 < t < 8$인 정수 $t=4,5,6,7$의 합 $22$를 구한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 활용",
      "l4": "그래프 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
      "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
      "why": "H2-M1-RPM-028 (DIRECT_ACTIVE): 로그함수 정의역 및 절댓값 지수함수 그래프 교점"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "subject": "수학I",
      "unit": [
        "지수함수",
        "로그함수"
      ],
      "coreConcepts": [
        "절댓값",
        "교점"
      ],
      "skill": [
        "진수조건",
        "연립부등식"
      ],
      "conditions": [
        "정수",
        "치역"
      ]
    },
    "hold": "",
    "solutionImage": "assets/images/23_팔마고_1학기_중간_고2_수학I_유사/q16-solution.svg",
    "solutionImageAlt": "t=4인 경우 y=|2^{-x}−t|와 y=3의 서로 다른 두 교점을 보인다.",
    "solutionImageCaption": "t=4인 경우 y=|2^{-x}−t|와 y=3의 서로 다른 두 교점을 보인다.",
    "solutionImageSize": "full"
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
    "conceptClusterKey": "",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH"
    ],
    "content": "직선 $y = -\\frac{1}{2}x + 10$이 $y$축, $x$축과 만나는 점을 각각 $\\mathrm{A}, \\mathrm{B}$라 하고, 직선 $y = -\\frac{1}{2}x + 10$이 두 함수 $y = \\log_a(x - 2)$, $y = \\log_a(x - 4) - 1$의 그래프와 만나는 점을 각각 $\\mathrm{P}, \\mathrm{Q}$라 하자. $\\overline{\\mathrm{AP}} = 2\\overline{\\mathrm{QB}}$일 때, 상수 $a^4$의 값은? (단, $a > 1$) [4.6점]",
    "choices": [
      "$7$",
      "$8$",
      "$9$",
      "$10$",
      "$11$"
    ],
    "answer": "④",
    "solution": "직선 $y = -\\frac{1}{2}x + 10$의 절편은 $\\mathrm{A}(0, 10)$, $\\mathrm{B}(20, 0)$이다.\n$f(x) = \\log_a(x - 2)$라 두면 $g(x) = \\log_a(x - 4) - 1 = f(x - 2) - 1$이므로 $g$는 $f$를 $x$축 방향으로 $2$, $y$축 방향으로 $-1$만큼 평행이동한 것이다.\n직선 $y = -\\frac{1}{2}x + 10$도 $(+2, -1)$ 평행이동에 대하여 자기 자신이 되므로, 교점 $\\mathrm{Q}$는 $\\mathrm{P}$를 $(2, -1)$만큼 평행이동한 점이다. 즉 $x_Q = x_P + 2$이다.\n같은 직선 위의 길이의 비는 $x$좌표 차의 절댓값의 비와 같다. $x_P>2$이고 $x_Q=x_P+2$이므로 $x_P=2|20-x_Q|=2|18-x_P|$이다. 이 식의 양의 해는 $x_P=12$ 또는 $36$이다. $x_P\\ge20$이면 직선의 $y$값은 $0$ 이하이지만 $\\log_a(x_P-2)>0$이므로 $36$은 불가능하다.\n점 $\\mathrm{P}$는 직선 위의 점이므로 $y_P = -\\frac{1}{2}(12) + 10 = 4$이고, $\\mathrm{P}(12, 4)$가 곡선 $y = \\log_a(x - 2)$ 위의 점이므로\n$$4 = \\log_a(12 - 2) = \\log_a 10 \\implies a^4 = 10$$\n따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "평행이동된 두 로그곡선과 직선의 교점 거리를 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "COORD_GRAPH",
      "elements": [
        "곡선 y=log_a(x-2)",
        "곡선 y=log_a(x-4)-1",
        "직선 y=-x/2+10 절편 A(0,10), B(20,0)",
        "평행이동 벡터 (2,-1) 표시"
      ],
      "reason": "직선의 기울기 -1/2와 로그곡선의 평행이동 (2, -1) 방향이 일치함을 확인한다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동 벡터와 직선 기울기의 일치성을 파악해 두 교점의 좌표 차를 고정하고 선분 비로 방정식을 풀어야 하는 최고난도 문항이다.",
    "level": "상",
    "primaryMethod": "두 로그함수의 평행이동 벡터 $(2,-1)$이 직선 기울기 $-\\frac{1}{2}$과 일치함을 이용해 $x_Q=x_P+2$를 얻고 길이 비로 $\\mathrm{P}(12,4)$를 구한다.",
    "decisiveStep": "$x_P=2(20-x_P-2)$에서 $\\mathrm{P}(12,4)$를 구해 $a^4=10$을 얻는다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 활용",
      "l4": "그래프 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
      "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
      "why": "H2-M1-RPM-028 (DIRECT_ACTIVE): 평행이동된 두 로그함수와 직선의 교점"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "subject": "수학I",
      "unit": [
        "로그함수",
        "그래프"
      ],
      "coreConcepts": [
        "평행이동",
        "교점"
      ],
      "skill": [
        "평행이동",
        "비례식"
      ],
      "conditions": [
        "기울기",
        "밑"
      ]
    },
    "hold": "",
    "solutionImage": "assets/images/23_팔마고_1학기_중간_고2_수학I_유사/q17-solution.svg",
    "solutionImageAlt": "A(0,10), P(12,4), Q(14,3), B(20,0)는 같은 직선 위에 있고 AP:QB=2:1이다. 두 로그곡선은 (2,−1)만큼 평행이동된다.",
    "solutionImageCaption": "A(0,10), P(12,4), Q(14,3), B(20,0)는 같은 직선 위에 있고 AP:QB=2:1이다. 두 로그곡선은 (2,−1)만큼 평행이동된다.",
    "solutionImageSize": "full"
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
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "conceptClusterKey": "",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_RELATION"
    ],
    "content": "[서답형 1(단답형 1)] 함수 $f(x) = \\cos^2\\left(x - \\frac{5}{6}\\pi\\right) - \\cos\\left(x - \\frac{\\pi}{3}\\right) + \\frac{7}{4}$의 최댓값을 $M$이라 할 때, $M$의 값을 구하시오. [5점]",
    "choices": [],
    "answer": "$3$",
    "solution": "$u = x - \\frac{\\pi}{3}$이라 두면 $x - \\frac{5}{6}\\pi = u - \\frac{\\pi}{2}$이므로 $\\cos\\left(u - \\frac{\\pi}{2}\\right) = \\sin u$이다.\n$$\\begin{aligned}\nf(x) &= \\sin^2 u - \\cos u + \\frac{7}{4} \\\\\n&= (1 - \\cos^2 u) - \\cos u + \\frac{7}{4} \\\\\n&= -\\cos^2 u - \\cos u + \\frac{11}{4} \\\\\n&= -\\left(\\cos u + \\frac{1}{2}\\right)^2 + 3\n\\end{aligned}$$\n$-1 \\le \\cos u \\le 1$이고 $\\cos u = -\\frac{1}{2}$이 구간 $[-1, 1]$에 속하므로 최댓값은 $M = 3$이다.",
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
    "difficultyReason": "$\\frac{\\pi}{2}$ 위상차 각 변환, 제곱관계, 코사인 치환 후 완전제곱식 최댓값 판정을 순서대로 수행해야 한다.",
    "level": "중",
    "primaryMethod": "$u=x-\\frac{\\pi}{3}$ 치환으로 각을 통일하고 $\\sin^2 u=1-\\cos^2 u$로 이차식 $-(\\cos u+\\frac{1}{2})^2+3$을 만들어 최댓값을 구한다.",
    "decisiveStep": "$f(x)=-(\\cos u+\\frac{1}{2})^2+3$에서 $\\cos u=-\\frac{1}{2}\\in[-1,1]$이므로 최댓값 $3$이다.",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 성질",
      "l4": "삼각함수 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_IDENTITY_RELATIONS",
      "templateKey": "TPL_TRIG_RATIONAL_IDENTITY_RECOVERY",
      "why": "H2-M1-RPM-034 (FAMILY_ACTIVE): 각 변환 및 삼각함수 제곱관계 이차식 최대"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "subject": "수학I",
      "unit": [
        "삼각함수",
        "최댓값"
      ],
      "coreConcepts": [
        "삼각함수의성질",
        "이차함수"
      ],
      "skill": [
        "치환",
        "최댓값"
      ],
      "conditions": [
        "닫힌구간"
      ]
    },
    "hold": ""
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
    "conceptClusterKey": "",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH"
    ],
    "content": "[서답형 2(단답형 2)] $1$보다 큰 두 양수 $a, b$ ($a > b$)에 대하여 점 $\\mathrm{A}(3, 0)$을 지나고 기울기가 $1$인 직선이 두 함수 $y = \\log_a x$, $y = \\log_b x$의 그래프와 제$1$사분면에서 만나는 점을 각각 $\\mathrm{P}, \\mathrm{Q}$라 하자. 점 $\\mathrm{P}$를 중심으로 하는 원을 $\\mathrm{C}$라 할 때, 원 $\\mathrm{C}$는 두 점 $\\mathrm{A}, \\mathrm{Q}$를 지난다. 이 원 $\\mathrm{C}$와 $x$축이 만나는 점 중 $\\mathrm{A}$가 아닌 점 $\\mathrm{R}$에 대하여 $\\overline{\\mathrm{AR}} = 2$ ($x_R > 3$)이다. $a^2 + b^2$의 값을 구하시오. [5점]",
    "choices": [],
    "answer": "$21$",
    "solution": "$\\mathrm{A}(3, 0)$이고 $x_R > 3$, $\\overline{\\mathrm{AR}} = 2$이므로 $\\mathrm{R}(5, 0)$이다.\n원 $\\mathrm{C}$의 중심 $\\mathrm{P}$는 현 $\\mathrm{AR}$의 수직이등분선 $x = \\frac{3+5}{2} = 4$ 위에 있고, $\\mathrm{A}(3,0)$을 지나고 기울기가 $1$인 직선 $y = x - 3$ 위의 점이므로\n$$\\mathrm{P} = (4, 1)$$\n직선 $\\mathrm{AQ}$는 원 $\\mathrm{C}$의 중심 $\\mathrm{P}$를 지나므로 선분 $\\mathrm{AQ}$는 원 $\\mathrm{C}$의 지름이다. 따라서 $\\mathrm{P}$는 $\\overline{\\mathrm{AQ}}$의 중점이므로\n$$\\mathrm{Q} = 2\\mathrm{P} - \\mathrm{A} = (2\\cdot 4 - 3,\\; 2\\cdot 1 - 0) = (5, 2)$$\n$\\mathrm{P}(4, 1)$은 $y = \\log_a x$ 위의 점이므로 $1 = \\log_a 4 \\implies a = 4$.\n$\\mathrm{Q}(5, 2)$는 $y = \\log_b x$ 위의 점이므로 $2 = \\log_b 5 \\implies b^2 = 5$ ($b = \\sqrt{5} > 1$, $a > b$ 성립).\n따라서 $a^2 + b^2 = 4^2 + 5 = 21$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "직선과 두 로그곡선의 교점 및 원의 현 성질을 푸는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "COORD_GRAPH",
      "elements": [
        "곡선 y=log_a(x), y=log_b(x)",
        "점 A(3,0) 지나고 기울기 1인 직선과 교점 P, Q",
        "P 중심 원과 x축 교점 A(3,0), R(5,0)",
        "수직이등분선 x=4 표시"
      ],
      "reason": "원 C의 현 AR의 수직이등분선 x=4 위에 중심 P가 놓임을 확인한다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "현의 수직이등분선, 원의 지름 중점, 로그함수 위의 점 대입을 차례로 연결해야 하는 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "현 $\\mathrm{AR}$의 수직이등분선과 직선 $y=x-3$의 교점으로 원의 중심 $\\mathrm{P}(4,1)$을 찾고, 지름 중점 성질로 $\\mathrm{Q}(5,2)$를 구해 밑 $a, b$를 계산한다.",
    "decisiveStep": "$\\mathrm{P}(4,1), \\mathrm{Q}(5,2)$에서 $a=4, b^2=5$를 얻어 $a^2+b^2=21$을 구한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 활용",
      "l4": "그래프 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
      "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
      "why": "H2-M1-RPM-028 (DIRECT_ACTIVE): 원의 기하 성질과 두 로그함수 그래프의 교점"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "subject": "수학I",
      "unit": [
        "로그함수",
        "그래프"
      ],
      "coreConcepts": [
        "로그함수",
        "중점"
      ],
      "skill": [
        "교점",
        "대입"
      ],
      "conditions": [
        "기울기",
        "밑"
      ]
    },
    "hold": "",
    "solutionImage": "assets/images/23_팔마고_1학기_중간_고2_수학I_유사/q19-solution.svg",
    "solutionImageAlt": "원 C의 중심 P(4,1)은 현 AR의 수직이등분선 x=4에 놓이고, AQ는 원의 지름이다.",
    "solutionImageCaption": "원 C의 중심 P(4,1)은 현 AR의 수직이등분선 x=4에 놓이고, AQ는 원의 지름이다.",
    "solutionImageSize": "full"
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
    "conceptClusterKey": "",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM"
    ],
    "content": "[서답형 3(서술형 1)] 모든 실수 $x$에 대하여 $\\log_{|a-2|}(x^2 + 2ax + 6a)$가 정의되기 위한 모든 정수 $a$의 값의 합을 구하시오. [6점]",
    "choices": [],
    "answer": "$9$",
    "solution": "로그가 모든 실수 $x$에서 정의되려면 밑 조건과 진수 조건을 모두 만족해야 한다.\n1. 밑 조건: $|a - 2| > 0$이고 $|a - 2| \\ne 1$이므로\n$$a \\ne 2, \\quad a \\ne 1, \\quad a \\ne 3$$\n2. 진수 조건: 모든 실수 $x$에 대하여 $x^2 + 2ax + 6a > 0$이어야 하므로 이차방정식 $x^2 + 2ax + 6a = 0$의 판별식 $D < 0$이어야 한다.\n$$\\begin{aligned}\n\\frac{D}{4} = a^2 - 6a &< 0 \\\\\na(a - 6) &< 0 \\implies 0 < a < 6\n\\end{aligned}$$\n$0 < a < 6$인 정수 $1, 2, 3, 4, 5$ 중 밑 조건을 위반하는 $1, 2, 3$을 제외하면 $a = 4, 5$이다.\n따라서 모든 정수 $a$의 값의 합은 $4 + 5 = 9$이다.",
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
    "difficultyReason": "절댓값이 포함된 밑 조건 세 가지와 모든 실수 진수 판별식 조건을 빠짐없이 교집합 처리해야 한다.",
    "level": "상",
    "primaryMethod": "절댓값 밑 조건($a\\ne 1, 2, 3$)과 이차식 진수의 판별식 조건($0<a<6$)을 연립해 정수 $a=4, 5$의 합을 구한다.",
    "decisiveStep": "$0<a<6$에서 밑 조건 $a\\ne 1, 2, 3$을 제외해 $a=4, 5$를 얻는다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 뜻",
      "l4": "밑과 진수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LOG_DOMAIN_ELIGIBILITY",
      "templateKey": "TPL_LOG_BASE_ARGUMENT_INTEGER_DOMAIN",
      "why": "H2-M1-RPM-008 (DIRECT_ACTIVE): 로그의 밑 조건과 이차식 진수 판별식 조건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "subject": "수학I",
      "unit": [
        "로그",
        "이차부등식"
      ],
      "coreConcepts": [
        "진수조건",
        "판별식"
      ],
      "skill": [
        "절대부등식",
        "분류"
      ],
      "conditions": [
        "정수",
        "밑"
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
    "conceptClusterKey": "",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_RELATION"
    ],
    "content": "[서답형 4(서술형 2)] 크기가 $\\frac{\\pi}{2}$인 각을 $12$등분한 한 각의 크기를 $\\theta$라 하자.\n$$\\sin^2\\theta + \\sin^2 2\\theta + \\sin^2 3\\theta + \\cdots + \\sin^2 12\\theta$$\n의 값을 $k$라 할 때, $2k$의 값을 구하시오. [7점]",
    "choices": [],
    "answer": "$13$",
    "solution": "$12\\theta = \\frac{\\pi}{2}$이므로 임의의 $j = 1, 2, 3, 4, 5$에 대하여 $(12 - j)\\theta = \\frac{\\pi}{2} - j\\theta$이다.\n따라서 $\\sin((12 - j)\\theta) = \\cos(j\\theta)$이므로\n$$\\sin^2(j\\theta) + \\sin^2((12 - j)\\theta) = \\sin^2(j\\theta) + \\cos^2(j\\theta) = 1$$\n이 성립한다. 이러한 쌍이 $j = 1, 2, 3, 4, 5$의 $5$쌍 있고, 남은 두 항은\n$$\\sin^2(6\\theta) = \\sin^2\\frac{\\pi}{4} = \\frac{1}{2}, \\quad \\sin^2(12\\theta) = \\sin^2\\frac{\\pi}{2} = 1$$\n이므로\n$$k = 5 \\times 1 + \\frac{1}{2} + 1 = \\frac{13}{2}$$\n따라서 $2k = 13$이다.",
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
    "difficultyReason": "여각 공식을 이용해 제곱 사인 합의 대칭 쌍을 묶고 남는 두 항을 정확히 계산해야 하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$12\\theta=\\frac{\\pi}{2}$ 여각 관계로 $\\sin^2(j\\theta)+\\sin^2((12-j)\\theta)=1$ 쌍 $5$개를 묶고 가운데 $\\sin^2 6\\theta$와 끝항 $\\sin^2 12\\theta$를 더한다.",
    "decisiveStep": "$k = 5 + \\frac{1}{2} + 1 = \\frac{13}{2}$이므로 $2k = 13$이다.",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 성질",
      "l4": "삼각함수 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_IDENTITY_RELATIONS",
      "templateKey": "TPL_TRIG_RATIONAL_IDENTITY_RECOVERY",
      "why": "H2-M1-RPM-034 (FAMILY_ACTIVE): 여각 공식과 sin^2+cos^2=1 상호관계"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "subject": "수학I",
      "unit": [
        "삼각함수",
        "삼각함수의성질"
      ],
      "coreConcepts": [
        "삼각함수의성질",
        "삼각함수의상호관계"
      ],
      "skill": [
        "대칭성",
        "대입"
      ],
      "conditions": [
        "삼각비"
      ]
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
    "conceptClusterKey": "",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION"
    ],
    "content": "[서답형 5(서술형 3)] 로그부등식\n$$|\\log_3 a - \\log_3 12| + \\log_3 b \\le 1$$\n을 만족시키는 두 자연수 $a, b$에 대하여 $a + b$의 최솟값을 구하시오. [7점]",
    "choices": [],
    "answer": "$5$",
    "solution": "$b$가 자연수이므로 $b \\ge 1$, 따라서 $\\log_3 b \\ge 0$이다.\n주어진 부등식이 성립하려면 $|\\log_3 a - \\log_3 12| \\le 1 - \\log_3 b \\le 1$이어야 하므로\n$$\\begin{aligned}\n\\left|\\log_3 \\frac{a}{12}\\right| &\\le 1 \\\\\n-1 \\le \\log_3 \\frac{a}{12} &\\le 1\n\\end{aligned}$$\n밑 $3 > 1$이므로\n$$\\frac{1}{3} \\le \\frac{a}{12} \\le 3 \\implies 4 \\le a \\le 36$$\n따라서 $a \\ge 4$, $b \\ge 1$이므로 $a + b \\ge 4 + 1 = 5$이다.\n실제로 $a = 4$, $b = 1$을 대입하면\n$$|\\log_3 4 - \\log_3 12| + \\log_3 1 = \\left|\\log_3 \\frac{1}{3}\\right| + 0 = 1 \\le 1$$\n로 성립하므로 구하는 $a + b$의 최솟값은 $5$이다.",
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
    "difficultyReason": "자연수 조건으로 $\\log_3 b\\ge 0$ 하한을 끌어내어 절댓값 로그부등식 범위를 구하고 최솟값 달성 여부를 검증해야 한다.",
    "level": "중",
    "primaryMethod": "자연수 $b\\ge 1$에서 $\\log_3 b\\ge 0$임을 이용해 $|\\log_3\\frac{a}{12}|\\le 1$로 $a\\ge 4$를 얻고 $(4,1)$ 대입으로 최솟값 $5$를 확정한다.",
    "decisiveStep": "$4\\le a\\le 36, b\\ge 1$에서 하한 $(a,b)=(4,1)$이 등호를 달성해 최솟값 $5$가 된다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그부등식",
      "l4": "정의역·밑 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LOG_INEQUALITY_DOMAIN",
      "templateKey": "TPL_LOG_QUADRATIC_INTERVAL_INTERSECTION",
      "why": "H2-M1-RPM-025 (DIRECT_ACTIVE): 자연수 조건과 절댓값 로그부등식 범위"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "subject": "수학I",
      "unit": [
        "로그부등식",
        "절댓값"
      ],
      "coreConcepts": [
        "로그부등식",
        "절댓값"
      ],
      "skill": [
        "부등식",
        "대입"
      ],
      "conditions": [
        "자연수",
        "최솟값"
      ]
    },
    "hold": ""
  }
];
